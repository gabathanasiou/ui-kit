"use client";
var ao = Object.defineProperty;
var uo = (e, t, n) => t in e ? ao(e, t, { enumerable: !0, configurable: !0, writable: !0, value: n }) : e[t] = n;
var er = (e, t, n) => uo(e, typeof t != "symbol" ? t + "" : t, n);
import { jsx as a, jsxs as O, Fragment as st } from "react/jsx-runtime";
import Jt, { useState as te, useEffect as se, useRef as w, useContext as Zt, createContext as en, useCallback as W, useLayoutEffect as Ve, useMemo as Be, useId as xi, useImperativeHandle as lo } from "react";
import * as Ke from "@radix-ui/react-dropdown-menu";
import { Minus as fo, Check as ur, Search as rr, X as Kn, Pencil as ho, CopyPlus as po, Trash2 as ci, RotateCcw as mo, Plus as lr, ChevronRight as Tr, ChevronLeft as go, ChevronDown as Hn, Info as vo, Anchor as bo } from "lucide-react";
import { createPortal as ki, flushSync as yo } from "react-dom";
import { computePosition as wo, offset as xo, flip as ko, shift as So, size as $o } from "@floating-ui/react-dom";
const Tn = typeof window < "u", it = Tn && window.matchMedia("(pointer: coarse)").matches, gc = Tn && (window.matchMedia("(any-pointer: coarse)").matches || navigator.maxTouchPoints > 0);
function vc() {
  return Tn && window.matchMedia("(max-width: 600px)").matches;
}
let dr = 0.5;
const _n = /* @__PURE__ */ new Set();
function bc(e) {
  dr = Math.max(0, Math.min(1, e)), _n.forEach((t) => t());
}
function Si() {
  return dr;
}
function yc() {
  const [, e] = te(0);
  return se(() => {
    const t = () => e((n) => n + 1);
    return _n.add(t), () => {
      _n.delete(t);
    };
  }, []), it && dr > 0;
}
function mt() {
  const [, e] = te(0);
  return se(() => {
    const t = () => e((n) => n + 1);
    return _n.add(t), () => {
      _n.delete(t);
    };
  }, []), dr;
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
function Lr() {
  const e = mt(), t = it && e > 0;
  return {
    box: t ? de(28, 36, e) : 20,
    icon: t ? de(16, 20, e) : 14
  };
}
function wc(e) {
  return e === "touch" || e === "pen";
}
let Sn = null;
const Er = /* @__PURE__ */ new Set();
Tn && window.addEventListener("pointerdown", (e) => {
  Sn = e.pointerType, Er.forEach((t) => t());
}, !0);
function xc() {
  return Sn;
}
function kc() {
  const [, e] = te(0), t = w(Sn);
  return se(() => {
    const n = () => {
      t.current !== Sn && (t.current = Sn, e((r) => r + 1));
    };
    return Er.add(n), () => {
      Er.delete(n);
    };
  }, []), Sn;
}
const $i = ["(any-hover: hover)", "(any-pointer: fine)"];
function Ni() {
  return Tn ? $i.some((e) => window.matchMedia(e).matches) : !1;
}
let ir = Ni();
const Cr = /* @__PURE__ */ new Set();
function ai(e) {
  ir !== e && (ir = e, Cr.forEach((t) => t()));
}
var wi;
if (Tn) {
  const e = () => ai(Ni());
  for (const c of $i) {
    const u = window.matchMedia(c);
    (wi = u.addEventListener) == null || wi.call(u, "change", e);
  }
  window.addEventListener("focus", e), document.addEventListener("visibilitychange", e);
  const t = window.setInterval(() => {
    document.visibilityState === "visible" && e();
  }, 2e3);
  window.addEventListener("pagehide", () => window.clearInterval(t)), window.addEventListener("keydown", (c) => {
    c.isComposing || c.keyCode !== 229 && (c.key === "Enter" || c.key === "Backspace" || c.key === "Process" || c.key === "Unidentified" || ai(!0));
  });
  let n = null, r = null;
  const i = "__penClick", s = /* @__PURE__ */ new Set(["color", "file", "date", "datetime-local", "month", "time", "week"]);
  window.addEventListener("pointerdown", (c) => {
    c.pointerType !== "pen" || c.button !== 0 || (n = { x: c.clientX, y: c.clientY });
  }, !0), window.addEventListener("pointerup", (c) => {
    if (c.pointerType !== "pen") return;
    const u = n;
    if (n = null, !u || Math.hypot(c.clientX - u.x, c.clientY - u.y) > 8) return;
    const p = c.target;
    if (!p || !p.isConnected) return;
    if (p instanceof HTMLInputElement && s.has(p.type)) {
      try {
        p.showPicker();
      } catch {
      }
      return;
    }
    const y = new MouseEvent("click", { bubbles: !0, cancelable: !0, view: window });
    y[i] = !0, r = { x: c.clientX, y: c.clientY, time: Date.now() }, p.dispatchEvent(y);
  }, !0), window.addEventListener("click", (c) => {
    c[i] || r && Date.now() - r.time < 1e3 && Math.hypot(c.clientX - r.x, c.clientY - r.y) < 12 && (c.preventDefault(), c.stopPropagation());
  }, !0);
}
function Sc() {
  return ir;
}
function $c() {
  const [, e] = te(0);
  return se(() => {
    const t = () => e((n) => n + 1);
    return Cr.add(t), () => {
      Cr.delete(t);
    };
  }, []), ir;
}
const No = "[data-modal-stack]", Do = 'a[href], button, input, select, textarea, [tabindex], [contenteditable="true"], [role="button"], [role="link"], [role="menuitem"], [role="option"], [role="checkbox"], [role="radio"], [role="switch"], [role="tab"]', Ir = 'a[href], button:not(:disabled), input:not(:disabled), select:not(:disabled), textarea:not(:disabled), [tabindex]:not([tabindex="-1"]), [contenteditable="true"]', To = 2, Eo = 4, or = /* @__PURE__ */ new WeakMap();
function sr(e) {
  if (!e || typeof e != "object") return !1;
  const t = e;
  return t.nodeType === 1 && typeof t.closest == "function" && typeof t.querySelectorAll == "function" && !!t.ownerDocument;
}
function Ot(e) {
  if (!sr(e)) return !1;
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
  const t = e.ownerDocument, n = Array.from(t.querySelectorAll(Ir)).filter((s) => Ot(s) && s !== e && !e.contains(s) && Qt(s)), r = [], i = [];
  for (const s of n) {
    const c = e.compareDocumentPosition(s);
    c & Eo ? r.push(s) : c & To && i.unshift(s);
  }
  return { next: r, prev: i };
}
function Co(e) {
  let t = null;
  if (sr(e))
    t = e;
  else if (e && typeof e == "object") {
    const r = e.parentElement;
    sr(r) && (t = r);
  }
  if (!t) return null;
  const n = t.closest(Do);
  return Ot(n) ? n : Ot(t) ? t : null;
}
function Io(e) {
  return or.get(e);
}
function Po() {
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
  let t = e ? Io(e) : void 0;
  if (t || (t = Po(), e && or.set(e, t)), !e || typeof e.addEventListener != "function" || t.installed) return t;
  t.installed = !0;
  const n = (u) => ({
    el: u,
    seq: ++t.seq,
    ...qn(u)
  }), r = (u) => {
    t.lastRestore = null;
    const p = Co(u.target);
    t.pointer = p ? n(p) : null;
  }, i = (u) => {
    const p = u.target;
    Ot(p) && p !== e.body && (t.lastRestore = null, t.focused = n(p));
  }, s = () => Lo(e);
  e.addEventListener("pointerdown", r, !0), e.addEventListener("click", r, !0), e.addEventListener("focusin", i, !0);
  const c = e.defaultView;
  return c == null || c.addEventListener("pagehide", s), c == null || c.addEventListener("beforeunload", s), t.cleanup = () => {
    e.removeEventListener("pointerdown", r, !0), e.removeEventListener("click", r, !0), e.removeEventListener("focusin", i, !0), c == null || c.removeEventListener("pagehide", s), c == null || c.removeEventListener("beforeunload", s);
  }, t;
}
function Lo(e) {
  var n;
  if (!e) return;
  const t = or.get(e);
  if (t)
    try {
      (n = t.cleanup) == null || n.call(t);
    } finally {
      t.cleanup = null, t.installed = !1, t.pointer = null, t.focused = null, t.lastRestore = null, or.delete(e);
    }
}
typeof document < "u" && jn(document);
function Nc(e, t) {
  var m, l;
  const n = jn(e), r = (h) => Ot(h) && Ot(t) && t.contains(h), i = Ot(e.activeElement) && !r(e.activeElement) ? e.activeElement : null, s = i && Qt(i) ? i : null, c = i ? ((m = n.focused) == null ? void 0 : m.el) === i ? n.focused.seq : ((l = n.pointer) == null ? void 0 : l.el) === i ? n.pointer.seq : 0 : 0, u = [n.pointer, n.focused].filter((h) => !!h && !r(h.el)).sort((h, f) => f.seq - h.seq)[0];
  let p = null, y = [], d = [];
  return u && u.seq > c ? Qt(u.el) ? (p = u.el, { next: y, prev: d } = qn(p)) : (y = u.next, d = u.prev) : s ? (p = s, { next: y, prev: d } = qn(p)) : u && (y = u.next, d = u.prev), { doc: e, opener: p, next: y, prev: d, openSeq: ++n.openSeq };
}
function Dc(e, t) {
  const n = e.doc, r = jn(n), i = Ot(n.activeElement) ? n.activeElement : null, s = !!i && sr(t) && t.contains(i), c = i && !s && Qt(i) ? i : null;
  if (c) {
    const l = r.lastRestore;
    if (!(!!l && l.el === c && e.openSeq < l.openSeq)) return "kept";
  }
  const u = (l) => (r.lastRestore = { el: l, openSeq: e.openSeq }, "restored");
  if (pn(e.opener, n)) return u(e.opener);
  for (const l of e.next)
    if (pn(l, n)) return u(l);
  for (const l of e.prev)
    if (pn(l, n)) return u(l);
  const p = Array.from(n.querySelectorAll(No)).filter((l) => Ot(l) && l.getAttribute("data-state") === "open" && !!l.ownerDocument && l.ownerDocument === n), y = p[p.length - 1] ?? null;
  if (y) {
    const l = Array.from(y.querySelectorAll(Ir)).find(Qt) ?? null;
    if (pn(l, n)) return u(l);
    if (Qt(y) && pn(y, n)) return u(y);
  }
  const d = n.querySelector('main, [role="main"]');
  if (Ot(d) && Qt(d)) {
    if (pn(d, n)) return u(d);
    const l = d.hasAttribute("tabindex");
    l || d.setAttribute("tabindex", "-1");
    let h = !1;
    try {
      d.focus(), h = n.activeElement === d;
    } catch {
      h = !1;
    }
    if (h)
      return l || d.addEventListener("blur", () => d.removeAttribute("tabindex"), { once: !0 }), u(d);
    l || d.removeAttribute("tabindex");
  }
  const m = Array.from(n.querySelectorAll(Ir)).find(Qt) ?? null;
  return pn(m, n) ? u(m) : "none";
}
const Mr = en(null), Mo = Mr.Provider;
function Ao({ value: e, children: t }) {
  return e != null && e.document && jn(e.document), /* @__PURE__ */ a(Mo, { value: e, children: t });
}
const Tc = Object.assign(Mr, {
  Provider: Ao
});
function Ar() {
  const e = Zt(Mr);
  return e != null && e.document && jn(e.document), e;
}
function fr() {
  const e = Ar();
  return e ? e.document.body : null;
}
function hr() {
  const e = Ar();
  return e ? e.document : typeof document < "u" ? document : null;
}
function Di() {
  return Ar() ?? (typeof window < "u" ? window : null);
}
const jt = 220, pr = "cubic-bezier(0.32, 0.72, 0, 1)", Rr = 170, zr = 0.94;
function Ro(e, t) {
  return `translate(${t.left - e.left}px, ${t.top - e.top}px) scale(${t.width / e.width}, ${t.height / e.height})`;
}
function $n(e) {
  return e === !1 || typeof window > "u" ? !1 : !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
function ui(e, t, n, r) {
  const i = ++e.current, s = t.getBoundingClientRect();
  t.style.transition = "none", t.style.transform = Ro(s, n), t.style.transformOrigin = "0 0", t.getBoundingClientRect(), requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      e.current === i && (t.style.transition = `transform ${jt}ms ${pr}, opacity 180ms ease`, t.style.transform = "none", window.setTimeout(() => {
        e.current === i && (t.style.transition = "", t.style.transform = "", t.style.transformOrigin = "", r == null || r());
      }, jt + 80));
    });
  });
}
function Ti(e, t) {
  const n = t.left + t.width / 2, r = t.top + t.height / 2;
  return {
    x: n < e.left ? 0 : n > e.left + e.width ? 1 : 0.5,
    y: r < e.top ? 0 : r > e.top + e.height ? 1 : 0.5
  };
}
function Ei(e, t) {
  const n = (t == null ? void 0 : t()) ?? null;
  if (!n) return { x: 0.5, y: 0.5 };
  const r = e.getBoundingClientRect();
  return Ti({ left: r.left, top: r.top, width: r.width, height: r.height }, n);
}
function zo(e, t, n, r) {
  const i = ++e.current;
  t.style.visibility = "", t.style.pointerEvents = "", t.style.transition = "none", t.style.transformOrigin = "50% 50%", t.style.transform = `scale(${zr})`, t.style.opacity = "0", t.getBoundingClientRect(), requestAnimationFrame(() => {
    e.current === i && requestAnimationFrame(() => {
      if (e.current !== i) return;
      const s = Ei(t, n);
      t.style.transformOrigin = `${s.x * 100}% ${s.y * 100}%`, t.style.transition = `transform ${jt}ms ${pr}, opacity ${Rr}ms ease`, t.style.transform = "none", t.style.opacity = "", window.setTimeout(() => {
        e.current === i && (t.style.transition = "", t.style.transform = "", t.style.transformOrigin = "", t.style.opacity = "", r == null || r());
      }, jt + 60);
    });
  });
}
function Ho(e, t, n, r) {
  const i = ++e.current, s = { transition: t.style.transition, transform: t.style.transform, transformOrigin: t.style.transformOrigin, opacity: t.style.opacity, pointerEvents: t.style.pointerEvents, visibility: t.style.visibility }, c = Ei(t, n);
  t.style.transition = `transform ${jt}ms ${pr}, opacity ${Rr}ms ease`, t.style.transformOrigin = `${c.x * 100}% ${c.y * 100}%`, t.style.transform = `scale(${zr})`, t.style.opacity = "0", t.style.pointerEvents = "none", window.setTimeout(() => {
    e.current === i && (t.style.visibility = "hidden", r == null || r(), requestAnimationFrame(() => {
      e.current !== i || t.isConnected || (t.style.transition = s.transition, t.style.transform = s.transform, t.style.transformOrigin = s.transformOrigin, t.style.opacity = s.opacity, t.style.pointerEvents = s.pointerEvents, t.style.visibility = s.visibility);
    }));
  }, jt + 60);
}
function Oo(e, t, n) {
  const r = e.cloneNode(!0), i = e.getBoundingClientRect(), s = i.width > 0 || i.height > 0 ? i : n ?? i;
  r.setAttribute("data-morph-clone", ""), r.setAttribute("aria-hidden", "true"), r.style.pointerEvents = "none", r.style.position = "fixed", r.style.left = `${s.left}px`, r.style.top = `${s.top}px`, r.style.margin = "0", r.style.visibility = "visible", r.style.transition = "none";
  const c = (t == null ? void 0 : t()) ?? null, u = c ? Ti({ left: s.left, top: s.top, width: s.width, height: s.height }, c) : { x: 0.5, y: 0.5 };
  r.style.transformOrigin = `${u.x * 100}% ${u.y * 100}%`, e.ownerDocument.body.appendChild(r), r.getBoundingClientRect(), requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      r.isConnected && (r.style.transition = `transform ${jt}ms ${pr}, opacity ${Rr}ms ease`, r.style.transform = `scale(${zr})`, r.style.opacity = "0", window.setTimeout(() => {
        r.isConnected && r.remove();
      }, jt + 60));
    });
  });
}
function Wn(e) {
  const t = w(null), [n, r] = te(!1), i = w(null), s = w(0), c = W((f) => {
    if (e.ref && (e.ref.current = f), f) {
      s.current = 0, t.current = f;
      const E = f.getBoundingClientRect();
      (E.width > 0 || E.height > 0) && (i.current = { left: E.left, top: E.top, width: E.width, height: E.height }), r(!0);
      return;
    }
    const b = t.current, x = ++s.current;
    queueMicrotask(() => {
      x === s.current && t.current === b && (t.current = null, r(!1), !(!b || !e.cloneOnUnmount || !p.current) && b.style.visibility !== "hidden" && $n(l.current) && Oo(b, d.current, i.current));
    });
  }, []), u = W(() => {
    const f = t.current;
    if (!f || getComputedStyle(f).transform !== "none") return;
    const b = f.getBoundingClientRect();
    (b.width > 0 || b.height > 0) && (i.current = { left: b.left, top: b.top, width: b.width, height: b.height });
  }, []), p = w(e.visible);
  p.current = e.visible;
  const y = w(e.visible), d = w(e.anchor ?? null);
  d.current = e.anchor ?? null;
  const m = w(e.onClosed);
  m.current = e.onClosed;
  const l = w(e.morph !== !1);
  l.current = e.morph !== !1;
  const h = w(0);
  return Ve(() => {
    if (!n || !p.current || !$n(l.current)) return;
    const f = t.current;
    f && zo(h, f, d.current);
  }, [n, e.visible]), se(() => {
    if (!n || !p.current) return;
    let f = 0;
    const b = () => {
      f = 0, u(), f = requestAnimationFrame(b);
    };
    return f = requestAnimationFrame(b), () => {
      f && cancelAnimationFrame(f);
    };
  }, [n, u]), Ve(() => {
    var x;
    const f = y.current;
    if (y.current = e.visible, e.visible || !f) return;
    const b = t.current;
    if (!b || !$n(l.current)) {
      (x = m.current) == null || x.call(m);
      return;
    }
    Ho(h, b, d.current, () => {
      var E;
      return (E = m.current) == null ? void 0 : E.call(m);
    });
  }, [e.visible]), se(() => {
    if (!n || !p.current) return;
    const f = (b) => {
      const x = t.current;
      x && x.contains(b.target) && b.stopImmediatePropagation();
    };
    return document.addEventListener("wheel", f, { capture: !0 }), () => document.removeEventListener("wheel", f, { capture: !0 });
  }, [n]), se(() => {
    if (!n || !p.current) return;
    const f = (b) => {
      const x = t.current;
      x && x.contains(b.target) && b.stopImmediatePropagation();
    };
    return document.addEventListener("touchmove", f, { capture: !0 }), () => document.removeEventListener("touchmove", f, { capture: !0 });
  }, [n]), c;
}
let wn = null;
function Ci(e) {
  return wn == null || wn(), wn = e, () => {
    wn === e && (wn = null);
  };
}
function Fo(e) {
  const t = e.visualViewport;
  return t ? { x: t.offsetLeft, y: t.offsetTop, width: t.width, height: t.height } : { x: 0, y: 0, width: e.innerWidth, height: e.innerHeight };
}
function tr(e, t) {
  const n = getComputedStyle(e.documentElement).getPropertyValue(t).trim(), r = Number.parseFloat(n);
  return Number.isFinite(r) ? r : 0;
}
function _o(e) {
  return e ? {
    left: tr(e, "--ui-safe-area-left"),
    right: tr(e, "--ui-safe-area-right"),
    top: tr(e, "--ui-safe-area-top"),
    bottom: tr(e, "--ui-safe-area-bottom")
  } : { left: 0, right: 0, top: 0, bottom: 0 };
}
function qo(e, t, n, r = 1) {
  const i = {
    x: n.left,
    y: n.top,
    width: Math.max(0, t.width - n.left - n.right),
    height: Math.max(0, t.height - n.top - n.bottom)
  }, s = Math.max(e.x, i.x), c = Math.max(e.y, i.y), u = Math.min(e.x + e.width, i.x + i.width), p = Math.min(e.y + e.height, i.y + i.height), y = {
    x: s,
    y: c,
    width: Math.max(0, u - s),
    height: Math.max(0, p - c)
  };
  return { visual: e, layout: t, safe: n, usable: y, scale: r > 0 ? r : 1 };
}
function Nn(e) {
  var s;
  const t = Fo(e), n = { x: 0, y: 0, width: e.innerWidth, height: e.innerHeight }, r = _o(e.document), i = typeof ((s = e.visualViewport) == null ? void 0 : s.scale) == "number" && e.visualViewport.scale > 0 ? e.visualViewport.scale : 1;
  return qo(t, n, r, i);
}
function Ii(e) {
  const t = (u) => Math.round(u), n = (u) => Math.round(u * 100) / 100, { visual: r, layout: i, safe: s, usable: c } = e;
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
    t(c.x),
    t(c.y),
    t(c.width),
    t(c.height),
    n(e.scale)
  ].join("|");
}
const Fn = /* @__PURE__ */ new WeakMap();
function Bo(e, t) {
  const n = Fn.get(e);
  if (!n) return;
  n.raf = 0;
  const r = Nn(e), i = Ii(r);
  if (i !== n.lastKey) {
    n.lastKey = i;
    for (const s of [...t]) s(r);
  }
}
function Ko(e) {
  const t = /* @__PURE__ */ new Set(), n = Nn(e), r = {
    refs: 0,
    callbacks: t,
    lastKey: Ii(n),
    raf: 0,
    cleanup: () => {
    }
  }, i = () => {
    if (r.raf) return;
    const u = typeof e.requestAnimationFrame == "function" ? e.requestAnimationFrame.bind(e) : (p) => setTimeout(() => p(Date.now()), 0);
    r.raf = u(() => Bo(e, t));
  }, s = e.visualViewport, c = e.document;
  return s == null || s.addEventListener("resize", i), s == null || s.addEventListener("scroll", i), e.addEventListener("resize", i), e.addEventListener("orientationchange", i), e.addEventListener("pageshow", i), c == null || c.addEventListener("focusin", i, !0), c == null || c.addEventListener("focusout", i, !0), r.cleanup = () => {
    s == null || s.removeEventListener("resize", i), s == null || s.removeEventListener("scroll", i), e.removeEventListener("resize", i), e.removeEventListener("orientationchange", i), e.removeEventListener("pageshow", i), c == null || c.removeEventListener("focusin", i, !0), c == null || c.removeEventListener("focusout", i, !0), r.raf && (typeof e.cancelAnimationFrame == "function" ? e.cancelAnimationFrame(r.raf) : clearTimeout(r.raf));
  }, Fn.set(e, r), r;
}
function jo(e, t) {
  let n = Fn.get(e);
  return n || (n = Ko(e)), n.refs += 1, n.callbacks.add(t), t(Nn(e)), () => {
    const r = Fn.get(e);
    r && (r.callbacks.delete(t), r.refs = Math.max(0, r.refs - 1), !(r.refs > 0) && (r.cleanup(), Fn.delete(e)));
  };
}
const Wo = 384;
function Hr({
  anchorRef: e,
  panelRef: t,
  open: n,
  contentRef: r,
  anchorRectRef: i,
  gap: s = 4,
  padding: c = 8,
  maxHeight: u,
  minHeight: p = 32,
  onPosition: y
}) {
  const d = Di(), m = w(d);
  m.current = d;
  const l = w(y);
  l.current = y, Ve(() => {
    if (!n) return;
    let h = 0, f = !1;
    const b = () => {
      h || (h = requestAnimationFrame(x));
    }, x = () => {
      if (h = 0, f) return;
      const J = m.current, V = e.current, D = t.current;
      if (!J || !V || !D || !D.isConnected) return;
      const j = (r == null ? void 0 : r.current) ?? D, _ = Nn(J).usable, q = u ?? Number.POSITIVE_INFINITY, ue = Math.min(p, q), ae = Math.max(0, D.offsetHeight - j.offsetHeight), pe = Math.max(ue, Math.ceil(j.scrollHeight + ae)), ke = Math.min(pe, q);
      D.style.maxHeight = `${ke}px`;
      let he = ke;
      const fe = i == null ? void 0 : i.current;
      wo(fe ? {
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
      } : V, D, {
        strategy: "fixed",
        placement: "bottom-start",
        middleware: [
          xo(s),
          // Flip vertically only. Horizontal overflow should move the panel
          // just enough to fit, without switching to end alignment.
          ko({ boundary: _, padding: c, crossAxis: !1, flipAlignment: !1, fallbackStrategy: "bestFit" }),
          So({ boundary: _, padding: c }),
          $o({
            boundary: _,
            padding: c,
            apply({ availableHeight: G }) {
              he = Math.max(ue, Math.floor(Math.min(q, G))), D.style.maxHeight = `${he}px`;
            }
          })
        ]
      }).then(({ x: G, y: Se, placement: k }) => {
        f || !Number.isFinite(G) || !Number.isFinite(Se) || l.current({
          top: Math.round(Se),
          left: Math.round(G),
          maxH: he,
          side: k.startsWith("top") ? "top" : "bottom",
          ready: !0
        });
      });
    };
    x();
    const E = m.current, I = (E == null ? void 0 : E.document) ?? null, Z = (J) => {
      const V = J ?? (E ? Nn(E) : null);
      V && V.scale > 1 || b();
    }, L = (J) => {
      var D, j;
      const V = J.target;
      V && ((D = t.current) != null && D.contains(V) || (j = r == null ? void 0 : r.current) != null && j.contains(V)) || b();
    }, re = E ? jo(E, Z) : () => {
    };
    I == null || I.addEventListener("scroll", L, { capture: !0, passive: !0 });
    let R = null;
    return typeof ResizeObserver < "u" && (R = new ResizeObserver(() => b()), e.current && R.observe(e.current), t.current && R.observe(t.current), r != null && r.current && R.observe(r.current)), () => {
      f = !0, h && cancelAnimationFrame(h), re(), I == null || I.removeEventListener("scroll", L, { capture: !0 }), R == null || R.disconnect();
    };
  }, [n, e, t, r, i, s, c, u, p]);
}
const Go = 14, Yo = 900, Pi = 1e3;
let kn = { at: 0, target: null, x: 0, y: 0 };
typeof document < "u" && document.addEventListener("pointerdown", (e) => {
  kn = { at: Date.now(), target: e.target, x: e.clientX, y: e.clientY };
}, !0);
const Uo = 12;
function Li(e, t) {
  const n = Date.now() - kn.at < Pi, r = Math.hypot(t.clientX - kn.x, t.clientY - kn.y) <= Uo, i = !!kn.target && e.contains(kn.target);
  return it && n && r && !i;
}
function Mi() {
  const e = w(!1);
  return { onClick: (r) => {
    const i = r.currentTarget;
    e.current = !!i && Li(i, r);
  }, takeGhost: () => {
    const r = e.current;
    return e.current = !1, r;
  } };
}
function mr(e, t = !1) {
  const n = Mi(), r = w(null), i = w(0), s = (d, m, l) => {
    let h = 0;
    const f = () => {
      d.removeEventListener("click", b, !0), d.removeEventListener("pointerdown", x, !0), h && window.clearTimeout(h);
    }, b = (E) => {
      if (Math.hypot(E.clientX - m, E.clientY - l) > 14) {
        f();
        return;
      }
      E.preventDefault(), E.stopImmediatePropagation(), f();
    }, x = () => f();
    d.addEventListener("click", b, !0), d.addEventListener("pointerdown", x, !0), h = window.setTimeout(f, 600);
  }, c = (d) => {
    !it || t || d.pointerType !== "touch" || (r.current = { x: d.clientX, y: d.clientY, t: Date.now(), doc: d.currentTarget.ownerDocument });
  }, u = (d) => {
    if (!it || t || d.pointerType !== "touch") return;
    const m = r.current;
    if (r.current = null, !m) return;
    if (Math.hypot(d.clientX - m.x, d.clientY - m.y) > Go) {
      s(m.doc, d.clientX, d.clientY);
      return;
    }
    if (Date.now() - m.t > Yo) return;
    i.current = Date.now();
    const l = d.currentTarget;
    e(), l.click(), s(m.doc, d.clientX, d.clientY);
  }, p = () => {
    r.current = null;
  }, y = () => Date.now() - i.current < Pi;
  return {
    onPointerDown: c,
    onPointerUp: u,
    onPointerCancel: p,
    onClick: n.onClick,
    takeGhost: n.takeGhost,
    suppressSelect: y
  };
}
const Ai = en(null);
function Ri(e, t) {
  const n = e.mode ?? (t == null ? void 0 : t.mode) ?? "dark", r = e.surface ?? (t == null ? void 0 : t.surface) ?? "neutral", i = e.context ?? (t == null ? void 0 : t.context) ?? "surface", s = e.accent ?? (t == null ? void 0 : t.identityAccent) ?? "zinc", c = e.accent !== void 0 && e.surface === void 0 && e.context === void 0;
  return { mode: n, accent: i === "chrome" || r === "accent" || c ? s : "zinc", identityAccent: s, surface: r, context: i };
}
function zi({ theme: e, children: t }) {
  return /* @__PURE__ */ a(Ai.Provider, { value: e, children: t });
}
function Ec({ mode: e, accent: t, surface: n, context: r, children: i }) {
  const s = gn();
  return /* @__PURE__ */ a(zi, { theme: Ri({ mode: e, accent: t, surface: n, context: r }, s), children: i });
}
function Cc({ mode: e, accent: t, surface: n, context: r, children: i, className: s, style: c }) {
  const u = gn(), p = Ri({ mode: e, accent: t, surface: n, context: r }, u);
  return /* @__PURE__ */ a(zi, { theme: p, children: /* @__PURE__ */ a(
    "div",
    {
      "data-mode": p.mode,
      "data-accent": p.accent,
      "data-surface": p.surface,
      "data-context": p.context,
      className: s,
      style: c,
      children: i
    }
  ) });
}
function gn() {
  return Zt(Ai);
}
function Xo(e, t = "dark") {
  return e ? e.context === "surface" ? e.mode : e.mode === "light" ? "light" : e.accent === "emerald" ? "emerald" : e.accent === "blue" ? "blue" : "dark" : t;
}
function Hi(e, t) {
  if (e)
    return (e === "light" || e === "dark") && t ? {
      theme: e,
      attrs: { "data-theme": e, "data-mode": e, "data-accent": t.accent }
    } : { theme: e, attrs: { "data-theme": e } };
  if (!t) return { theme: "dark", attrs: { "data-theme": "dark" } };
  if (t.context === "chrome") {
    const n = Xo(t);
    return { theme: n, attrs: { "data-theme": n } };
  }
  return { theme: t.mode, attrs: { "data-mode": t.mode, "data-accent": t.accent } };
}
function Ic(e, t = "light") {
  return (e == null ? void 0 : e.mode) ?? t;
}
function Vo(e) {
  return !e || e.context !== "chrome" && e.surface !== "accent" ? !1 : e.accent === "emerald" ? "emerald" : e.accent === "blue";
}
function Qo(e) {
  const n = e.getBoundingClientRect().top + e.clientTop;
  return { top: n, bottom: n + e.clientHeight };
}
function Jo(e, t, n, r) {
  let i = t;
  const s = e.querySelectorAll("[data-sticky-header], [data-submenu-back]");
  for (const c of s) {
    if (c === r || c.contains(r) || r.contains(c) || getComputedStyle(c).position !== "sticky") continue;
    const u = c.getBoundingClientRect();
    u.width <= 0 || u.height <= 0 || u.top <= t + 1 && u.bottom > t && (i = Math.max(i, Math.min(u.bottom, n)));
  }
  return i;
}
function Zo(e, t) {
  const n = e.closest("[data-sticky-header]");
  return !n || !t.contains(n) ? null : getComputedStyle(n).position === "sticky" ? n : null;
}
function es(e) {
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
  var x;
  if (!e) return;
  const r = e.ownerDocument.defaultView;
  if (r && typeof ((x = r.visualViewport) == null ? void 0 : x.scale) == "number" && r.visualViewport.scale > 1) return;
  const i = n ?? es(e);
  if (!i || !i.contains(e)) return;
  const s = Qo(i), c = Zo(e, i), u = () => c ? s.top : Jo(i, s.top, s.bottom, e);
  if (t === "center") {
    const E = e.getBoundingClientRect();
    i.scrollTop += E.top + E.height / 2 - (s.top + (s.bottom - s.top) / 2);
    for (let I = 0; I < 3; I++) {
      const Z = e.getBoundingClientRect(), L = u();
      if (Z.top < L - 0.5) i.scrollTop -= L - Z.top;
      else if (Z.bottom > s.bottom + 0.5) i.scrollTop += Z.bottom - s.bottom;
      else break;
    }
    return;
  }
  const p = getComputedStyle(e), y = parseFloat(p.scrollMarginBlockStart || p.scrollMarginTop || "0") || 0, d = parseFloat(p.scrollMarginBlockEnd || p.scrollMarginBottom || "0") || 0, m = () => ({ r: e.getBoundingClientRect(), occluded: u() }), { r: l, occluded: h } = m(), f = !!c && l.top <= s.top + 1 && l.bottom > s.top;
  let b = 0;
  if (!f && l.top - y < h)
    b = l.top - (h + y);
  else if (l.bottom + d > s.bottom) {
    b = l.bottom + d - s.bottom;
    const E = l.height + y + d <= s.bottom - h, I = h + (E ? y : 0);
    l.top - b < I && (b = l.top - I);
  }
  if (b !== 0) {
    i.scrollTop += b;
    for (let E = 0; E < 2; E++) {
      const I = m();
      if (!(!!c && I.r.top <= s.top + 1 && I.r.bottom > s.top) && I.r.top < I.occluded - 0.5)
        i.scrollTop += I.r.top - I.occluded;
      else break;
    }
  }
}
function Oi({
  open: e,
  row: t,
  block: n = "nearest",
  scroller: r,
  ready: i
}) {
  const s = w(!1), c = w(!1), u = w(!1), p = w({ row: t, scroller: r, block: n });
  p.current = { row: t, scroller: r, block: n };
  const y = W(() => {
    s.current = !0;
  }, []);
  return Ve(() => {
    if (!e) {
      c.current = !1, u.current = !1, s.current = !1;
      return;
    }
    if (c.current) return;
    c.current = !0;
    const { row: d, scroller: m, block: l } = p.current, h = d();
    h && (ln(h, l, (m == null ? void 0 : m()) ?? null), u.current = !0);
  }, [e]), se(() => {
    if (!e || i !== !0 || !u.current) return;
    const d = requestAnimationFrame(() => {
      if (!u.current || (u.current = !1, s.current)) return;
      const { row: m, scroller: l } = p.current;
      ln(m(), "nearest", (l == null ? void 0 : l()) ?? null);
    });
    return () => cancelAnimationFrame(d);
  }, [e, i]), { engagedRef: s, engage: y };
}
const Fi = "[data-sticky-header]";
function ts(e) {
  const t = e.querySelectorAll(Fi);
  if (t.length === 0) return;
  const n = getComputedStyle(e), r = e.getBoundingClientRect().top + e.clientTop + (parseFloat(n.paddingTop) || 0), i = e.scrollTop > 0;
  let s = null;
  for (const c of t) {
    const u = getComputedStyle(c), p = r + (parseFloat(u.top) || 0), y = c.getBoundingClientRect();
    i && u.position === "sticky" && y.width > 0 && y.height > 0 && y.top <= p + 1 ? (s && s.removeAttribute("data-stuck"), s = c) : c.removeAttribute("data-stuck");
  }
  s && s.setAttribute("data-stuck", "");
}
function Or(e) {
  const t = () => ts(e);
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
    for (const c of e.querySelectorAll(`${Fi}[data-stuck]`))
      c.removeAttribute("data-stuck");
  };
}
const ns = [];
function It(e, t) {
  const n = /* @__PURE__ */ new Map();
  t.forEach((c, u) => n.set(c, u));
  const r = [], i = [], s = /* @__PURE__ */ new Set();
  for (const c of e)
    s.has(c) || (s.add(c), n.has(c) ? r.push(c) : i.push(c));
  return r.sort((c, u) => n.get(c) - n.get(u)), [...r, ...i];
}
function an(e, t) {
  if (e.length !== t.length) return !1;
  const n = new Set(e);
  return t.every((r) => n.has(r));
}
function rs(e, t, n, r = {}) {
  var s;
  const i = It(e, n);
  return (s = r.disabledIds) != null && s.includes(t) ? i : i.includes(t) ? i.filter((c) => c !== t) : r.max !== void 0 && i.length >= r.max ? i : It([...i, t], n);
}
function li(e, t, n, r, i = {}) {
  const s = It(e, r), c = new Set(t);
  if (!n) return s.filter((m) => !c.has(m));
  const u = new Set(r), p = new Set(i.disabledIds ?? []), y = i.max === void 0 ? 1 / 0 : Math.max(0, i.max - s.length), d = It([...c], r).filter((m) => u.has(m) && !s.includes(m) && !p.has(m)).slice(0, y);
  return d.length === 0 ? s : It([...s, ...d], r);
}
function di(e, t) {
  if (t.length === 0) return "none";
  const n = new Set(e), r = t.reduce((i, s) => i + (n.has(s) ? 1 : 0), 0);
  return r === 0 ? "none" : r === t.length ? "all" : "some";
}
function is(e, t, n) {
  if (!n) return 0;
  const r = new Set(t), i = new Set(n);
  return e.reduce((s, c) => s + (r.has(c) && !i.has(c) ? 1 : 0), 0);
}
function _i(e) {
  const {
    mode: t = "draft",
    selectedIds: n,
    itemIds: r,
    visibleIds: i,
    max: s,
    disabledIds: c,
    indicator: u = "box",
    onChange: p,
    onCommit: y,
    onToggle: d,
    onDraftChange: m
  } = e, [l, h] = te(() => It(n, r)), f = Be(() => new Set(c ?? []), [c]), b = Be(() => new Set(l), [l]), x = s !== void 0 && l.length >= s, E = !an(l, n), I = W((j) => {
    if (f.has(j)) return;
    const _ = b.has(j), q = rs(l, j, r, { max: s, disabledIds: c });
    an(q, l) || (h(q), m == null || m(q), d == null || d(j, !_));
  }, [l, b, f, r, s, c, d, m]), Z = W((j) => {
    const _ = j.filter((ae) => !f.has(ae)), q = di(l, _), ue = li(l, _, q !== "all", r, { max: s, disabledIds: c });
    an(ue, l) || (h(ue), m == null || m(ue));
  }, [l, f, r, s, c, m]), L = W((j, _ = i ?? r) => {
    const q = li(l, _, j, r, { max: s, disabledIds: c });
    an(q, l) || (h(q), m == null || m(q));
  }, [l, i, r, s, c, m]), re = W(() => {
    l.length !== 0 && (h([]), m == null || m([]));
  }, [l, m]), R = W((j) => {
    h(It(j ?? n, r));
  }, [n, r]), J = W(() => !y || an(l, n) ? !1 : (y(It(l, r)), !0), [y, l, n, r]), V = W(() => !p || an(l, n) ? !1 : (p(It(l, r)), !0), [p, l, n, r]), D = W((j) => di(l, j), [l]);
  return {
    mode: t,
    indicator: u,
    draft: l,
    count: l.length,
    max: s,
    atMax: x,
    dirty: E,
    hiddenCount: is(l, r, i),
    isSelected: (j) => b.has(j),
    isDisabled: (j) => f.has(j),
    canToggle: (j) => !f.has(j) && (b.has(j) || !x),
    toggle: I,
    toggleGroup: Z,
    setAll: L,
    clear: re,
    reset: R,
    commit: J,
    flush: V,
    cancel: R,
    groupState: D
  };
}
const qi = en(null), os = () => Zt(qi), Bi = ns;
function Ki({ checked: e, size: t, tone: n = "accent", indeterminate: r = !1 }) {
  return /* @__PURE__ */ a(
    "span",
    {
      className: `ui-check-indicator ${e || r ? "ui-check-indicator-checked" : ""} ${n === "danger" ? "ui-check-tone-danger" : ""}`,
      "aria-hidden": !0,
      children: r ? /* @__PURE__ */ O("svg", { viewBox: "0 0 16 16", style: { width: t, height: t }, "aria-hidden": !0, children: [
        /* @__PURE__ */ a("rect", { x: "1", y: "1", width: "14", height: "14", rx: "3.5", fill: "currentColor", stroke: "var(--ui-check-ring)", strokeWidth: 1 }),
        /* @__PURE__ */ a("path", { d: "M4.5 8 H11.5", stroke: "var(--ui-check-check)", strokeWidth: 2, strokeLinecap: "round", fill: "none" })
      ] }) : e ? /* @__PURE__ */ O("svg", { viewBox: "0 0 16 16", style: { width: t, height: t }, "aria-hidden": !0, children: [
        /* @__PURE__ */ a("rect", { x: "1", y: "1", width: "14", height: "14", rx: "3.5", fill: "currentColor", stroke: "var(--ui-check-ring)", strokeWidth: 1 }),
        /* @__PURE__ */ a("path", { d: "M4.5 8.2 L7 10.7 L11.5 5.8", stroke: "var(--ui-check-check)", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round", fill: "none" })
      ] }) : /* @__PURE__ */ a("svg", { viewBox: "0 0 16 16", style: { width: t, height: t }, "aria-hidden": !0, children: /* @__PURE__ */ a("rect", { x: "1", y: "1", width: "14", height: "14", rx: "3.5", fill: "none", stroke: "currentColor", strokeWidth: 1.5 }) })
    }
  );
}
function Pc({ checked: e, onChange: t, disabled: n = !1, label: r, id: i, className: s = "", labelClassName: c = "", theme: u, variant: p = "pill", tone: y = "accent", block: d = !1 }) {
  const m = p !== "plain", l = mt(), h = de(16, 20, l), f = de(12, 14, l), b = de(12, 14, l), x = de(12, 16, l), E = de(10, 12, l), I = de(8, 10, l);
  return /* @__PURE__ */ O(
    "label",
    {
      className: `ui-press ui-checkbox ${m ? "ui-checkbox-pill rounded-lg" : ""} ${y === "danger" ? "ui-checkbox-tone-danger" : ""} ${n ? "ui-disabled" : ""} ${s}`,
      style: { display: d ? "flex" : "inline-flex", alignItems: "center", gap: I, padding: m ? `${E}px ${x}px` : void 0 },
      onClick: (L) => L.stopPropagation(),
      ...u ? { "data-theme": u } : {},
      children: [
        /* @__PURE__ */ a(
          "input",
          {
            type: "checkbox",
            id: i,
            checked: e,
            disabled: n,
            onChange: (L) => t(L.target.checked),
            className: "sr-only"
          }
        ),
        m ? /* @__PURE__ */ a(Ki, { checked: e, size: h, tone: y }) : /* @__PURE__ */ a("span", { className: "ui-checkbox-box", style: { width: h, height: h }, "aria-hidden": !0, children: e && /* @__PURE__ */ a("svg", { viewBox: "0 0 12 12", fill: "none", style: { width: f, height: f }, "aria-hidden": !0, children: /* @__PURE__ */ a("path", { d: "M2 6.5 L5 9.5 L10 3", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" }) }) }),
        r != null && /* @__PURE__ */ a("span", { className: `ui-checkbox-label ${c}`, style: { fontSize: b }, children: r })
      ]
    }
  );
}
const fi = "transition-[grid-template-columns] ease-out duration-150 motion-reduce:transition-none", ss = "group-focus-visible:grid-cols-[1fr] group-data-[state=open]:grid-cols-[1fr] fine:group-hover:grid-cols-[1fr] fine:group-active:grid-cols-[1fr]", cs = "group-focus-visible:grid-cols-[0fr] group-data-[state=open]:grid-cols-[0fr] fine:group-hover:grid-cols-[0fr] fine:group-active:grid-cols-[0fr]", as = "group-focus-visible:opacity-100 group-data-[state=open]:opacity-100 fine:group-hover:opacity-100 fine:group-active:opacity-100", us = "group-hover:grid-cols-[1fr] group-focus-visible:grid-cols-[1fr] group-active:grid-cols-[1fr] group-data-[state=open]:grid-cols-[1fr]", ls = "group-hover:grid-cols-[0fr] group-focus-visible:grid-cols-[0fr] group-active:grid-cols-[0fr] group-data-[state=open]:grid-cols-[0fr]", ds = "group-hover:opacity-100 group-focus-visible:opacity-100 group-active:opacity-100 group-data-[state=open]:opacity-100";
function fs(e) {
  if (!Jt.isValidElement(e)) return String(e ?? "");
  const t = e.type, n = typeof t == "string" ? t : t.displayName || t.name || "icon", r = e.props;
  return `${n}|${r.className ?? ""}|${r.size ?? ""}`;
}
function hs({ icon: e, collapse: t = !1, iconWithLabel: n = !0, active: r = !1, gap: i = 6, reserve: s, roll: c = "up", coarseReveal: u = !1, children: p }) {
  const y = !!e, d = u && it, m = d ? " delay-200" : "", l = d ? us : ss, h = d ? ls : cs, f = d ? ds : as, b = y && !n, x = !!t, E = r || !x, I = !b || x && !r, Z = fs(e), [L, re] = te({ sig: Z, node: e }), [R, J] = te(null);
  Z !== L.sig && (re({ sig: Z, node: e }), J(L.node)), se(() => {
    if (R == null) return;
    const D = window.setTimeout(() => J(null), 200);
    return () => window.clearTimeout(D);
  }, [R]);
  const V = R == null ? e : /* @__PURE__ */ O("span", { className: "relative inline-flex items-center justify-center overflow-hidden", children: [
    /* @__PURE__ */ a("span", { "aria-hidden": !0, className: `ui-icon-roll-out${c === "down" ? "-down" : ""} absolute inset-0 inline-flex items-center justify-center`, children: R }, `out:${L.sig}`),
    /* @__PURE__ */ a("span", { className: `ui-icon-roll-in${c === "down" ? "-down" : ""} inline-flex items-center justify-center`, children: e }, `in:${Z}`)
  ] });
  return y ? /* @__PURE__ */ O(st, { children: [
    b ? /* @__PURE__ */ a("span", { "data-kit-icon": !0, className: `grid min-w-0 ${fi}${m} ${I ? `grid-cols-[1fr] ${h}` : "grid-cols-[0fr]"}`, children: /* @__PURE__ */ a("span", { className: "inline-flex min-w-0 items-center overflow-hidden", children: V }) }) : /* @__PURE__ */ a("span", { "data-kit-icon": !0, className: "shrink-0 inline-flex items-center justify-center", children: V }),
    /* @__PURE__ */ a("span", { "data-kit-label": !0, className: `grid min-w-0 ${fi}${m} ${E ? "grid-cols-[1fr]" : `grid-cols-[0fr] ${l}`}`, children: /* @__PURE__ */ a("span", { className: "min-w-0 overflow-hidden", children: /* @__PURE__ */ a(
      "span",
      {
        className: `flex min-w-0 items-center whitespace-nowrap transition-[opacity,padding-left] duration-100 group-hover:duration-150 motion-reduce:transition-none ${E ? "opacity-100" : `opacity-0 ${f}`} ${b ? `pl-[var(--kit-collapse-gap)] group-focus-visible:pl-0! group-data-[state=open]:pl-0! ${d ? "group-hover:pl-0! group-active:pl-0!" : "fine:group-hover:pl-0! fine:group-active:pl-0!"} ${E ? "pl-0!" : ""}` : ""}`,
        style: b ? { "--kit-collapse-gap": `${i}px` } : { paddingLeft: i },
        children: s ? /* @__PURE__ */ O("span", { className: "inline-grid min-w-0", children: [
          /* @__PURE__ */ a("span", { "aria-hidden": !0, className: "invisible col-start-1 row-start-1 whitespace-nowrap", children: s }),
          /* @__PURE__ */ a("span", { className: "col-start-1 row-start-1", children: p })
        ] }) : p
      }
    ) }) })
  ] }) : /* @__PURE__ */ a(st, { children: p });
}
const Lc = {
  light: { plain: "bg-zinc-950", blue: "bg-[var(--ui-tab-pill-accent)]", emerald: "bg-[var(--ui-tab-pill-accent)]" },
  dark: { plain: "bg-white", blue: "bg-[var(--ui-tab-pill-accent)]", emerald: "bg-[var(--ui-tab-pill-accent)]" }
};
function Bn({
  variant: e = "subtle",
  theme: t,
  cloud: n,
  active: r = !1,
  activeTone: i = "neutral",
  iconOnly: s = !1,
  size: c = "default",
  revealOnHover: u = !1,
  keepLabelOnActive: p = !1,
  reserveLabel: y,
  iconRoll: d = "up",
  icon: m,
  collapse: l = !1,
  iconWithLabel: h = !0,
  touchReveal: f = !0,
  className: b = "",
  type: x = "button",
  children: E,
  onClick: I,
  onPointerDown: Z,
  onPointerUp: L,
  onPointerCancel: re,
  disabled: R,
  ...J
}) {
  const V = gn(), D = t ?? (V == null ? void 0 : V.mode) ?? "light", j = n ?? Vo(V), _ = On({ px: 10, py: 6, fs: 12 }, { px: 14, py: 9, fs: 14 }), q = On({ px: 12, py: 6, fs: 12 }, { px: 16, py: 9, fs: 14 }), ue = On({ px: 12, py: 6, fs: 12 }, { px: 16, py: 10, fs: 14 }), ae = "", pe = "", ke = `${u ? "ui-reveal " : ""}ui-press inline-flex items-center font-semibold transition-colors cursor-pointer select-none whitespace-nowrap disabled:opacity-40 disabled:cursor-not-allowed`, he = "rounded", fe = "rounded-[var(--ui-radius-btn)]", ie = {
    light: {
      active: "text-white",
      inactive: "text-zinc-500 hover:text-zinc-900"
    },
    dark: {
      active: "text-zinc-900",
      inactive: "text-zinc-400 hover:text-zinc-200"
    }
  }, G = {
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
  }, k = {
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
  }, Ie = { base: `${pe} bg-[var(--ui-btn-solid-bg)] hover:bg-[var(--ui-btn-solid-hover-bg)] border border-[color:var(--ui-btn-solid-border)] hover:border-[color:var(--ui-btn-solid-hover-border)] text-[color:var(--ui-btn-solid-text)]`, open: "bg-[var(--ui-btn-solid-hover-bg)]!" }, Ee = {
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
  }, ce = J["data-state"] === "open", ve = Ee[D][e], je = e === "primary" || e === "solid" ? q : e.startsWith("tab") ? ue : _, et = it ? { padding: "8px 12px", fontSize: "14px", lineHeight: "20px", border: "1px solid transparent" } : { padding: "6px 8px", fontSize: "12px", lineHeight: "16px", border: "1px solid transparent" }, Qe = de(6, 8, mt()), $ = de(28, 40, mt()), U = j === "emerald" ? "emerald" : j ? "blue" : null, A = n === "emerald" ? "emerald" : n ? "blue" : (V == null ? void 0 : V.identityAccent) ?? "zinc", ee = "bg-[var(--ui-btn-active-bg)]! text-[color:var(--ui-btn-active-text)]!", le = {
    info: "bg-blue-600! hover:bg-blue-500! text-white!",
    success: "bg-emerald-600! hover:bg-emerald-500! text-white!",
    warning: "bg-amber-500! hover:bg-amber-400! text-zinc-950!",
    danger: "bg-rose-600! hover:bg-rose-500! text-white!"
  };
  let Pe;
  if (e === "tab") {
    const Y = ie[D];
    Pe = `${he} ${r ? U ? G[U].active : Y.active : U ? G[U][D === "light" ? "inactiveLight" : "inactiveDark"] : Y.inactive}`;
  } else if (e === "tab-header") {
    const Y = U ? r ? k[U].active : k[U].inactive : r ? Se.active : Se.inactive;
    Pe = `${he} ${Y} ${ce ? U ? k[U].open : Se.open : ""}`;
  } else
    Pe = `${fe} ${ve.base} ${ce ? ve.open : ""}`, r && (Pe = `${Pe} ${i === "neutral" ? ee : le[i]}`);
  const ge = !!m && !s, ut = s ? { width: $, height: $, padding: 0, gap: 0 } : c === "minimal" ? { ...et, gap: ge ? 0 : Qe } : { ...je, gap: ge ? 0 : Qe }, ze = mr(() => {
  }, R);
  return /* @__PURE__ */ a(
    "button",
    {
      type: x,
      "data-mode": D,
      "data-accent": V == null ? void 0 : V.accent,
      "data-surface": V == null ? void 0 : V.surface,
      "data-identity-accent": A,
      className: `${ke} ${s ? "justify-center" : ""} ${ge ? "group" : ""} ${Pe} ${b}`,
      "aria-pressed": r && !e.startsWith("tab") ? !0 : void 0,
      "data-active": r || void 0,
      style: ut,
      disabled: R,
      onPointerDown: (Y) => {
        ze.onPointerDown(Y), Z == null || Z(Y);
      },
      onPointerUp: (Y) => {
        ze.onPointerUp(Y), L == null || L(Y);
      },
      onPointerCancel: (Y) => {
        ze.onPointerCancel(), re == null || re(Y);
      },
      onClick: (Y) => I == null ? void 0 : I(Y),
      ...J,
      children: s ? E : /* @__PURE__ */ a(
        hs,
        {
          icon: m,
          collapse: l,
          iconWithLabel: h,
          coarseReveal: f,
          active: r && (e.startsWith("tab") || p),
          gap: Qe,
          reserve: y,
          roll: d,
          children: E
        }
      )
    }
  );
}
function cr({
  checked: e,
  indeterminate: t = !1,
  disabled: n = !1,
  indicator: r = "box",
  size: i,
  className: s = ""
}) {
  const c = mt(), u = i ?? de(14, 18, c);
  return r === "check" ? /* @__PURE__ */ a(
    "span",
    {
      "data-selection-check": "check",
      className: `inline-flex shrink-0 items-center justify-center ${n ? "opacity-40" : ""} ${s}`,
      style: { width: u, height: u },
      "aria-hidden": !0,
      children: t ? /* @__PURE__ */ a(fo, { size: u, strokeWidth: 2.5, className: "text-[color:var(--ui-check-accent)]" }) : e ? /* @__PURE__ */ a(ur, { size: u, strokeWidth: 2.5, className: "text-[color:var(--ui-check-accent)]" }) : null
    }
  ) : /* @__PURE__ */ a(
    "span",
    {
      "data-selection-check": "box",
      className: `inline-flex shrink-0 items-center justify-center ${n ? "opacity-40" : ""} ${s}`,
      "aria-hidden": !0,
      children: /* @__PURE__ */ a(Ki, { checked: e, indeterminate: t, size: u })
    }
  );
}
function ji({
  count: e,
  max: t,
  hiddenCount: n = 0,
  onClear: r,
  hero: i,
  clear: s = !0,
  theme: c,
  className: u = ""
}) {
  const p = mt(), y = de(10, 14, p), d = de(6, 9, p), m = de(11, 13, p), l = c === "light" ? "light" : "dark", h = c === "emerald" ? "emerald" : c === "blue" ? !0 : void 0, f = t !== void 0 ? `${e} of ${t} selected` : `${e} selected`;
  return /* @__PURE__ */ O(
    "div",
    {
      "data-selection-footer": !0,
      className: `shrink-0 flex items-center gap-2 border-t border-[color:var(--ui-menu-border)] ${u}`,
      style: {
        padding: `${d}px ${y}px`,
        background: "var(--ui-menu-bg)",
        backdropFilter: "blur(8px)"
      },
      children: [
        /* @__PURE__ */ O(
          "span",
          {
            "data-selection-count": !0,
            className: "min-w-0 flex-1 truncate tabular-nums text-[color:var(--ui-text-muted)]",
            style: { fontSize: m },
            children: [
              f,
              n > 0 && /* @__PURE__ */ O("span", { className: "text-[color:var(--ui-text-faint)]", children: [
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
            theme: l,
            cloud: h,
            onMouseDown: (b) => b.preventDefault(),
            onClick: r,
            disabled: e === 0,
            "data-selection-clear": !0,
            children: "Clear"
          }
        ),
        i && /* @__PURE__ */ a(
          Bn,
          {
            variant: "primary",
            size: "minimal",
            theme: l,
            cloud: h,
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
function Kt(e) {
  return !!e.isComposing || e.keyCode === 229;
}
function Dr(e) {
  return typeof e.pointerId == "number" ? e.pointerId : 0;
}
function Wi(e) {
  return e.pointerType !== "touch";
}
class ps {
  constructor() {
    er(this, "coords", /* @__PURE__ */ new Map());
    er(this, "seed", null);
    er(this, "decisions", /* @__PURE__ */ new WeakMap());
  }
  /** Seed the baseline with the point of a deliberate trigger/context open. */
  seedAt(t) {
    this.seed = { x: t.x, y: t.y, pointerId: t.pointerId };
  }
  /** Record a pointerdown coordinate (a deliberate press, never a hover). */
  handleDown(t) {
    this.coords.set(Dr(t), { x: t.clientX, y: t.clientY });
  }
  /** Forget a cancelled pointer's baseline. */
  handleCancel(t) {
    this.coords.delete(Dr(t));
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
    if (!Wi(t)) return !1;
    const n = Dr(t), r = { x: t.clientX, y: t.clientY }, i = this.coords.get(n) ?? (this.seed && (this.seed.pointerId === void 0 || this.seed.pointerId === n) ? this.seed : void 0);
    if (this.coords.set(n, r), i) return i.x !== r.x || i.y !== r.y;
    const s = typeof t.movementX == "number" ? t.movementX : 0, c = typeof t.movementY == "number" ? t.movementY : 0;
    return s !== 0 || c !== 0;
  }
}
const Dn = /* @__PURE__ */ new WeakMap(), Fr = /* @__PURE__ */ new WeakMap();
function ms(e) {
  const t = new ps(), n = Fr.get(e);
  n && t.seedAt(n);
  const r = (c) => {
    t.handleMove(c);
  }, i = (c) => {
    t.handleDown(c);
  }, s = (c) => {
    t.handleCancel(c);
  };
  return e.addEventListener("pointermove", r, { capture: !0, passive: !0 }), e.addEventListener("pointerdown", i, { capture: !0, passive: !0 }), e.addEventListener("pointercancel", s, { capture: !0, passive: !0 }), {
    refs: 1,
    guard: t,
    cleanup: () => {
      e.removeEventListener("pointermove", r, { capture: !0 }), e.removeEventListener("pointerdown", i, { capture: !0 }), e.removeEventListener("pointercancel", s, { capture: !0 });
    }
  };
}
function gs(e) {
  const t = Dn.get(e);
  if (t)
    return t.refs += 1, t;
  const n = ms(e);
  return Dn.set(e, n), n;
}
function vs(e) {
  const t = Dn.get(e);
  t && (t.refs -= 1, !(t.refs > 0) && (t.cleanup(), Dn.delete(e), Fr.delete(e)));
}
function Gi(e, t) {
  if (!e) return;
  const n = {
    x: t.clientX,
    y: t.clientY,
    ...typeof t.pointerId == "number" ? { pointerId: t.pointerId } : {}
  };
  Fr.set(e, n);
  const r = Dn.get(e);
  r && r.guard.seedAt(n);
}
function gr(e, t) {
  se(() => {
    if (e)
      return gs(e), () => vs(e);
  }, [e]);
  const n = t == null ? void 0 : t.x, r = t == null ? void 0 : t.y;
  se(() => {
    !e || n === void 0 || r === void 0 || Gi(e, { clientX: n, clientY: r });
  }, [e, n, r]);
}
function vr(e) {
  const t = e, n = e.target, r = (n == null ? void 0 : n.ownerDocument) ?? (typeof document < "u" ? document : null);
  if (!r || !Wi(t)) return !1;
  const i = Dn.get(r);
  if (i) return i.guard.acceptsMove(e);
  const s = typeof t.movementX == "number" ? t.movementX : 0, c = typeof t.movementY == "number" ? t.movementY : 0;
  return s !== 0 || c !== 0;
}
function bs(e) {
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
function ys(e) {
  const t = bs(e);
  if (!t) return !1;
  const r = t.getBoundingClientRect().top + t.clientTop, i = r + t.clientHeight, s = e.getBoundingClientRect();
  return s.top < r - 0.5 || s.bottom > i + 0.5;
}
function _r(e) {
  var r;
  if (e.pointerType === "touch") return;
  const t = e.target, n = (r = t == null ? void 0 : t.closest) == null ? void 0 : r.call(t, '[role="menuitem"]');
  n && ys(n) && e.preventDefault();
}
const qr = en("dark"), Yi = () => Zt(qr), Br = en({ "data-theme": "dark" }), ws = () => Zt(Br);
function Kr() {
  const e = mt();
  return {
    padding: `${de(8, 12, e)}px ${de(12, 16, e)}px`,
    fontSize: `${de(12, 14, e)}px`,
    lineHeight: `${de(18, 22, e)}px`
  };
}
function xs() {
  const e = mt();
  return {
    paddingLeft: `${de(12, 16, e) + de(10, 14, e)}px`
  };
}
function Ui() {
  const e = mt();
  return {
    padding: `${de(6, 9, e)}px ${de(12, 16, e)}px ${de(2, 3, e)}px`,
    fontSize: `${de(10, 11, e)}px`,
    lineHeight: `${de(14, 16, e)}px`
  };
}
const ks = (e) => e ? "px-4 py-3 text-sm" : "px-3 py-2 text-xs", hi = (e) => e ? "px-3 pt-3 pb-2" : "px-3 pt-2 pb-1", Ss = (e) => e ? "text-xs" : "text-[10px]";
function jr(e) {
  const t = it && Si() > 0;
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
    headerPad: hi(t),
    headerText: `${hi(t)} font-semibold uppercase tracking-wider ${Ss(t)} ui-label`,
    // Item padding
    itemPad: ks(t),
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
function Xi(e) {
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
const Wr = en({ chain: [], setChain: () => {
}, morph: !0, keyboardOpened: null, setKeyboardOpened: () => {
} }), br = en(null), Gr = () => Zt(br), Vi = en({ query: "", setQuery: () => {
} }), $s = () => Zt(Vi), Qi = en(null), Ns = () => Zt(Qi), Ds = () => !0;
function Yr(e) {
  const t = w([]), [n, r] = te(-1), [i, s] = te(!1), [c, u] = te(0), p = W((f) => (t.current = [...t.current, f], u((b) => b + 1), () => {
    t.current = t.current.filter((b) => b !== f), u((b) => b + 1);
  }), []), y = w(-1), d = w(!1), m = W((f, b) => {
    const x = b === "pointer";
    y.current === f && d.current === x || (y.current = f, d.current = x, r(f), s(x));
  }, []), l = W(() => {
    d.current && (d.current = !1, y.current = -1, s(!1), r(-1));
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
    register: p,
    setHighlighted: m,
    pointerLeave: l
  }), [n, i, c, p, m, l, e]);
}
function Ts(e) {
  const t = Gr(), n = w(t);
  n.current = t;
  const r = w(null);
  se(() => {
    var y, d;
    const p = { label: e.label(), activate: e.activate, group: ((y = e.group) == null ? void 0 : y.trim()) || void 0, itemId: e.itemId };
    return r.current = p, (d = n.current) == null ? void 0 : d.register(p);
  }, []);
  const i = t && r.current ? t.items.indexOf(r.current) : -1, s = !!t && !e.disabled && i >= 0 && i === t.highlightedIndex;
  return { api: t, myIndex: i, highlighted: s, setPointer: (p) => {
    !e.disabled && t && p >= 0 && t.setHighlighted(p, "pointer");
  }, pointerMove: (p) => {
    !e.disabled && t && i >= 0 && vr(p.nativeEvent) && t.setHighlighted(i, "pointer");
  } };
}
function Ur(e, t, n, r) {
  const i = w(-1);
  i.current = t.highlightedIndex;
  const s = w(t);
  s.current = t;
  const c = w(e);
  c.current = e;
  const u = w(r);
  u.current = r;
  const p = w({ text: "", time: 0 }), y = w(!1);
  y.current || (y.current = !0, n.current = (d) => {
    var b, x, E, I, Z, L;
    if (!c.current) return;
    const m = (b = u.current) == null ? void 0 : b.onSelectAll;
    if (m && (d.metaKey || d.ctrlKey) && d.key.toLowerCase() === "a") {
      d.preventDefault(), d.stopImmediatePropagation(), m();
      return;
    }
    const l = d.target;
    if (!!l && !!l.closest("input, textarea, [contenteditable]") && (d.key.length === 1 || d.key === "Enter" || d.key === "Escape")) {
      const re = (E = (x = u.current) == null ? void 0 : x.onFieldKey) == null ? void 0 : E.call(x, d);
      (!!((I = u.current) != null && I.onFieldKey) || s.current.items.length > 0) && (d.stopImmediatePropagation(), re && d.preventDefault());
      return;
    }
    const f = s.current.items;
    if (f.length !== 0) {
      if (d.key === "ArrowDown" || d.key === "ArrowUp") {
        d.preventDefault(), d.stopImmediatePropagation();
        const re = d.key === "ArrowDown" ? 1 : -1, R = (i.current + re + f.length) % f.length;
        s.current.setHighlighted(R, "keyboard");
      } else if (d.key === "ArrowRight") {
        d.preventDefault(), d.stopImmediatePropagation();
        const re = i.current;
        re >= 0 && re < f.length && f[re].submenu && f[re].activate();
      } else if (d.key === "ArrowLeft")
        d.preventDefault(), d.stopImmediatePropagation(), (L = (Z = u.current) == null ? void 0 : Z.onCloseSub) == null || L.call(Z);
      else if (d.key === "Enter" || d.key === " ") {
        d.preventDefault(), d.stopImmediatePropagation();
        const re = i.current;
        re >= 0 && re < f.length && f[re].activate();
      } else if (d.key.length === 1 && !d.ctrlKey && !d.metaKey && !d.altKey) {
        d.preventDefault(), d.stopImmediatePropagation();
        const re = Date.now(), R = (re - p.current.time > 500 ? "" : p.current.text) + d.key.toLowerCase();
        if (p.current = { text: R, time: re }, !R) return;
        const J = i.current + 1;
        for (let V = 0; V < f.length; V++) {
          const D = (J + V) % f.length;
          if (f[D].label.toLowerCase().startsWith(R)) {
            s.current.setHighlighted(D, "keyboard");
            return;
          }
        }
      }
    }
  });
}
function Xr(e, t, n, r, i, s, c) {
  const u = w(t);
  u.current = t;
  const p = w(e);
  p.current = e;
  const y = w(i);
  y.current = i;
  const d = w(c == null ? void 0 : c.ignoreFields);
  d.current = c == null ? void 0 : c.ignoreFields;
  const m = w(c == null ? void 0 : c.selectAll);
  m.current = c == null ? void 0 : c.selectAll;
  const l = w(!1);
  l.current || (l.current = !0, s.current = (h) => {
    if (!p.current || y.current) return;
    const f = r.current;
    if (f && f.contains(h.target)) return;
    if (m.current && (h.metaKey || h.ctrlKey) && h.key.toLowerCase() === "a") {
      h.preventDefault(), h.stopImmediatePropagation(), n.current(h);
      return;
    }
    if (d.current) {
      const x = h.target;
      if (x && x.closest("input, textarea, [contenteditable]")) return;
    }
    u.current.items.length === 0 || !(h.key === "ArrowDown" || h.key === "ArrowUp" || h.key === "ArrowLeft" || h.key === "ArrowRight" || h.key === "Enter" || h.key === " " || h.key.length === 1 && !h.ctrlKey && !h.metaKey && !h.altKey) || (h.preventDefault(), h.stopImmediatePropagation(), n.current(h));
  });
}
function Vr(e, t) {
  const n = w(e);
  n.current = e;
  const r = w(!1);
  r.current || (r.current = !0, t.current = (i) => {
    if (!n.current) return;
    const s = i.currentTarget, c = s.querySelector("[data-menu-items]") ?? s;
    c.scrollHeight > c.clientHeight && (i.preventDefault(), c.scrollTop += i.deltaY);
  });
}
function nr({ edge: e, show: t }) {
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
function Es({
  open: e,
  onClose: t,
  onOpenChange: n,
  trigger: r,
  align: i = "left",
  width: s,
  theme: c,
  children: u,
  morph: p = !0,
  contentClassName: y,
  maxMenuHeight: d,
  initialHighlightIndex: m,
  searchable: l = !1,
  searchPlaceholder: h,
  searchIcon: f,
  searchFilter: b,
  searchValue: x,
  onSearchValueChange: E,
  multiple: I
}) {
  const Z = gn(), L = Hi(c, Z), re = L.theme, [R, J] = te([]), [V, D] = te(null), j = fr(), _ = hr();
  gr(_);
  const q = w(null), ue = w(null), ae = w(e);
  ae.current = e;
  const [pe, ke] = te(e), [he, fe] = te(""), ie = l && x !== void 0, G = ie ? x : he, Se = ie ? E ?? (() => {
  }) : fe, k = w(x ?? "");
  se(() => {
    e || (k.current = x ?? "");
  }, [e, x]);
  const Ie = ie && G === k.current ? "" : G, Ee = xi(), ce = w(null), ve = mt(), je = {
    padding: `${de(8, 12, ve)}px ${de(12, 16, ve)}px`,
    fontSize: `${de(12, 14, ve)}px`
  }, [et, Qe] = te(0), $ = l && !ie;
  se(() => {
    var Ne;
    if (!$ || !e) return;
    const S = (Ne = ue.current) == null ? void 0 : Ne.querySelector("[data-menu-items]");
    if (!S) return;
    const M = () => Qe(S.offsetWidth - S.clientWidth);
    M();
    const X = new ResizeObserver(M);
    return X.observe(S), () => X.disconnect();
  }, [e, $, G]);
  const U = Be(() => {
    if (!l) return;
    const S = Ie.trim().toLowerCase();
    return S ? (M) => {
      var X;
      return b ? b(S, M.label, M.group) : M.label.toLowerCase().includes(S) || (((X = M.group) == null ? void 0 : X.toLowerCase().includes(S)) ?? !1);
    } : Ds;
  }, [Ie, l, b]), A = Yr(U), ee = l && Ie.trim() !== "" && A.items.length === 0, le = !!I, Pe = $ || le, ge = A.allItems.map((S) => S.itemId).filter((S) => !!S), ut = A.items.map((S) => S.itemId).filter((S) => !!S), ze = _i({
    mode: "draft",
    selectedIds: (I == null ? void 0 : I.selectedIds) ?? Bi,
    itemIds: ge,
    visibleIds: ut,
    max: I == null ? void 0 : I.max,
    disabledIds: I == null ? void 0 : I.disabledIds,
    indicator: I == null ? void 0 : I.indicator,
    onCommit: I == null ? void 0 : I.onCommit
  }), Y = w(ze.reset);
  Y.current = ze.reset;
  const He = typeof (I == null ? void 0 : I.commitLabel) == "function" ? I.commitLabel(ze.count) : (I == null ? void 0 : I.commitLabel) ?? `Select ${ze.count}`;
  se(() => {
    if (e)
      return ke(!0), ie || fe(""), A.setHighlighted(m ?? -1, "keyboard"), Y.current(), Ci(() => {
        n == null || n(!1), t == null || t();
      });
    J([]);
  }, [e, m, n, t]), se(() => {
    if (!e || !_) return;
    const S = (M) => {
      if (M.pointerType !== "touch") return;
      const X = M.target;
      X && (ue.current && ue.current.contains(X) || q.current && q.current.contains(X) || X instanceof Element && X.closest('[role="menu"], [data-radix-menu-content], [data-radix-popper-content-wrapper]') || (n == null || n(!1), t == null || t()));
    };
    return _.addEventListener("pointerdown", S, { capture: !0 }), () => _.removeEventListener("pointerdown", S, { capture: !0 });
  }, [e, _, n, t]);
  const N = W(() => {
    const S = q.current;
    if (!S) return null;
    const M = S.getBoundingClientRect();
    return { left: M.left, top: M.top, width: M.width, height: M.height };
  }, []), z = Wn({
    visible: e,
    morph: p,
    anchor: N,
    onClosed: () => ke(!1)
  }), Q = w(() => {
  }), B = w(() => {
  }), F = w(() => {
  }), me = W((S) => {
    if (S.key === "Enter") {
      if (Kt(S)) return !0;
      const M = A.highlightedIndex, X = A.items[M >= 0 ? M : 0];
      return X == null || X.activate(), !0;
    }
    return S.key === "Escape" ? (n == null || n(!1), t == null || t(), !0) : !1;
  }, [A, n, t]);
  Ur(e && R.length === 0, A, Q, {
    onFieldKey: me,
    onSelectAll: le ? () => ze.setAll(!0) : void 0
  }), Vr(e, B), Xr(e, A, Q, ue, R.length > 0, F, {
    ignoreFields: ie,
    selectAll: le
  });
  const ct = w(null), lt = W((S) => {
    var M;
    if (S) {
      S.addEventListener("keydown", Q.current, { capture: !0 }), S.addEventListener("wheel", B.current, { passive: !1 });
      const X = S.ownerDocument;
      ct.current = X, X.addEventListener("keydown", F.current, { capture: !0 }), xe(!0);
    } else
      (M = ct.current) == null || M.removeEventListener("keydown", F.current, { capture: !0 }), ct.current = null, xe(!1);
    ue.current = S, z(S);
  }, [z]), [Oe, at] = te({ top: 0, left: 0, maxH: Wo, side: "bottom", ready: !1 }), [Mt, St] = te(0), [gt, xe] = te(!1);
  se(() => {
    e && q.current && St(q.current.getBoundingClientRect().width);
  }, [e]), Hr({
    anchorRef: q,
    panelRef: ue,
    open: e && gt,
    maxHeight: d,
    onPosition: at
  });
  const [tn, Wt] = te({ top: !1, bottom: !1 });
  se(() => {
    if (!e || !gt) {
      Wt((Fe) => Fe.top || Fe.bottom ? { top: !1, bottom: !1 } : Fe);
      return;
    }
    const S = ue.current;
    if (!S) return;
    const M = Pe ? S.querySelector("[data-menu-items]") : S;
    if (!M) return;
    const X = (Fe, Ze) => {
      Wt((dt) => dt.top === Fe && dt.bottom === Ze ? dt : { top: Fe, bottom: Ze });
    }, Ne = () => {
      X(
        M.scrollTop > 1,
        M.scrollTop + M.clientHeight < M.scrollHeight - 1
      );
    };
    Ne(), M.addEventListener("scroll", Ne, { passive: !0 });
    const Xe = typeof ResizeObserver < "u" ? new ResizeObserver(Ne) : null;
    Xe == null || Xe.observe(M);
    const Je = typeof MutationObserver < "u" ? new MutationObserver(Ne) : null;
    Je == null || Je.observe(M, { childList: !0, subtree: !0, attributes: !0, attributeFilter: ["style", "hidden"] });
    const ye = M.ownerDocument.defaultView;
    return ye == null || ye.addEventListener("resize", Ne), () => {
      M.removeEventListener("scroll", Ne), Xe == null || Xe.disconnect(), Je == null || Je.disconnect(), ye == null || ye.removeEventListener("resize", Ne);
    };
  }, [e, gt, Pe, Oe.maxH, Oe.ready, Oe.top, Oe.left, he]), se(() => {
    var S;
    if (Oe.ready && e) {
      if (l) {
        (S = ce.current ?? q.current) == null || S.focus();
        return;
      }
      const M = ue.current;
      M && M.ownerDocument.activeElement !== M && !M.contains(M.ownerDocument.activeElement) && M.focus();
    }
  }, [Oe.ready, e, l]), se(() => {
    if (!e || !l) return;
    if (A.items.length === 0) {
      A.highlightedIndex !== -1 && A.setHighlighted(-1, "keyboard");
      return;
    }
    const S = A.highlightedIndex;
    (S < 0 || S >= A.items.length) && A.setHighlighted(0, "keyboard");
  }, [e, G, l, A.items.length]), Ve(() => {
    var M;
    if (!e || A.highlightedIndex < 0 || A.pointerDriven) return;
    const S = (M = ue.current) == null ? void 0 : M.querySelector(`[data-ei="${A.highlightedIndex}"]`);
    ln(S, "nearest");
  }, [e, A.highlightedIndex, A.pointerDriven]);
  const At = W((S) => {
    if (!(!S && !ae.current)) {
      if (!S && vt.current) {
        if (ie) return;
        Ae.current = !0;
      }
      n ? n(S) : S || t == null || t();
    }
  }, [n, t]), $t = w(pe);
  $t.current = pe;
  const vt = w(!1), Ae = w(!1), Nt = W(() => {
    if (!ae.current && $t.current) {
      if (Ae.current) {
        Ae.current = !1, vt.current = !1;
        return;
      }
      n == null || n(!0);
    }
  }, [n]), Re = Jt.isValidElement(r) ? r : null, Dt = w(!1), nn = W(() => {
    const S = q.current;
    S && (Dt.current = !0, S.focus(), setTimeout(() => {
      Dt.current = !1;
    }, 0));
  }, []), Ye = Re ? Jt.cloneElement(Re, {
    ref: (S) => {
      q.current = S;
      const M = Re.props.ref;
      typeof M == "function" ? M(S) : M && (M.current = S);
    },
    /* Radix's trigger primitive merges `type="button"` onto the child; a
       text field trigger-as-search must stay a text field. */
    ...ie ? { type: Re.props.type ?? "text" } : {},
    ...ie ? {
      /* A text field that opens a list IS a combobox, and the highlighted
         row must be announced — the field is outside the popup, so the
         only link screen readers get is `aria-activedescendant`. */
      role: "combobox",
      "aria-autocomplete": "list",
      "aria-controls": e ? `${Ee}-content` : void 0,
      "aria-activedescendant": e && A.highlightedIndex >= 0 ? `${Ee}-opt-${A.highlightedIndex}` : void 0
    } : {},
    onPointerDownCapture: (S) => {
      var M, X;
      (X = (M = Re.props).onPointerDownCapture) == null || X.call(M, S), vt.current = !0, Ae.current = !1, setTimeout(() => {
        vt.current = !1;
      }, 0);
    },
    onPointerDown: (S) => {
      var M, X, Ne;
      if ((X = (M = Re.props).onPointerDown) == null || X.call(M, S), Gi(((Ne = S.currentTarget) == null ? void 0 : Ne.ownerDocument) ?? _, S), ie) {
        S.preventDefault();
        const Xe = ae.current;
        Xe || n == null || n(!0);
        const Je = q.current;
        Je == null || Je.focus(), !Xe && Je instanceof HTMLInputElement && Je.select();
      } else !ae.current && $t.current && !Ae.current && (n == null || n(!0));
    },
    /* Space is a printable search character, but Radix treats it as the
       trigger's open/close key. Keep it in the field. */
    onKeyDownCapture: (S) => {
      var M, X;
      (X = (M = Re.props).onKeyDownCapture) == null || X.call(M, S), ie && S.key === " " && S.stopPropagation();
    },
    onClick: (S) => {
      var M, X;
      (X = (M = Re.props).onClick) == null || X.call(M, S), Nt();
    },
    /* A kit-driven focus restore is not a user focus (see above). */
    onFocus: (S) => {
      var M, X;
      if (Dt.current) {
        Dt.current = !1;
        return;
      }
      (X = (M = Re.props).onFocus) == null || X.call(M, S);
    },
    /* Focus leaving the field ends the search session: Tab (or any focus
       move that does not land in the panel) must close the list, not leave
       an orphan panel floating with the keyboard elsewhere. The panel's
       own focused row is legitimate — keep it open for the pending click. */
    onBlur: (S) => {
      var X, Ne, Xe, Je;
      if ((Ne = (X = Re.props).onBlur) == null || Ne.call(X, S), !ie || !ae.current) return;
      const M = S.relatedTarget;
      M && ((Xe = ue.current) != null && Xe.contains(M) || (Je = q.current) != null && Je.contains(M)) || setTimeout(() => {
        var Ze;
        const ye = q.current;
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
    onKeyDown: (S) => {
      var M, X;
      if ((X = (M = Re.props).onKeyDown) == null || X.call(M, S), !(!ie || !ae.current)) {
        if (S.key === "ArrowDown" || S.key === "ArrowUp") {
          S.preventDefault();
          const Ne = A.items;
          if (Ne.length === 0) return;
          const Xe = S.key === "ArrowDown" ? 1 : -1, Je = (A.highlightedIndex + Xe + Ne.length) % Ne.length;
          A.setHighlighted(Je, "keyboard");
        } else if (S.key === "Enter") {
          if (S.preventDefault(), Kt(S)) return;
          const Ne = A.highlightedIndex, Xe = A.items[Ne >= 0 ? Ne : 0];
          Xe == null || Xe.activate();
        }
      }
    }
  }) : r, Rt = /* @__PURE__ */ O("div", { "data-menu-search-empty": !0, className: "px-3 py-3 text-center", children: [
    /* @__PURE__ */ O("div", { className: "text-xs font-medium text-[color:var(--ui-text-muted)]", children: [
      "No matches for “",
      Ie.trim(),
      "”"
    ] }),
    /* @__PURE__ */ a("div", { className: "mt-0.5 text-[10px] text-[color:var(--ui-text-faint)]", children: "Try a different search." })
  ] }), Tt = `ui-menu rounded-lg shadow-xl z-[200] p-1 flex flex-col select-none max-h-[calc(100dvh-16px)] min-w-0 ${Pe ? "overflow-hidden" : "overflow-y-auto scrollbar-custom"}`;
  return se(() => {
    if (!e || !gt) return;
    const S = ue.current;
    if (!S) return;
    const M = S.querySelector("[data-menu-items]") ?? S;
    return Or(M);
  }, [e, gt, Pe]), /* @__PURE__ */ O(Ke.Root, { open: e || pe, onOpenChange: At, modal: !1, children: [
    /* @__PURE__ */ a(Ke.Trigger, { asChild: !0, children: Ye }),
    /* @__PURE__ */ a(Ke.Portal, { container: j ?? void 0, children: /* @__PURE__ */ a(qr.Provider, { value: re, children: /* @__PURE__ */ a(Br.Provider, { value: L.attrs, children: /* @__PURE__ */ a(Wr.Provider, { value: { chain: R, setChain: J, morph: p, keyboardOpened: V, setKeyboardOpened: D }, children: /* @__PURE__ */ a(br.Provider, { value: A, children: /* @__PURE__ */ a(Vi.Provider, { value: { query: G, setQuery: Se }, children: /* @__PURE__ */ a(qi.Provider, { value: le ? ze : null, children: /* @__PURE__ */ a(Qi.Provider, { value: Ee, children: /* @__PURE__ */ O(
      Ke.Content,
      {
        id: `${Ee}-content`,
        ref: lt,
        onPointerMoveCapture: _r,
        tabIndex: ie ? void 0 : -1,
        ...L.attrs,
        "data-ui-fixed": !0,
        className: `${Tt} ${s || ""} ${y || ""}`,
        style: {
          touchAction: "manipulation",
          position: "fixed",
          left: Oe.left,
          top: Oe.top,
          /* No width class: the menu sizes to its CONTENT (text must
             never clip) but never narrower than the trigger — the
             min-width floor keeps the trigger-matched look. */
          minWidth: s ? void 0 : Mt || void 0,
          maxHeight: Oe.maxH,
          visibility: Oe.ready ? "visible" : "hidden"
        },
        onPointerLeave: A.pointerLeave,
        onPointerDownOutside: (S) => {
          const M = S.target;
          M != null && M.closest('[role="menu"], [data-radix-menu-content]') && S.preventDefault(), M && q.current && q.current.contains(M) && S.preventDefault();
        },
        onInteractOutside: (S) => {
          S.type === "dismissableLayer.focusOutside" && R.length > 0 && S.preventDefault();
        },
        onFocusCapture: ie ? (S) => {
          S.target === S.currentTarget && (S.stopPropagation(), nn());
        } : void 0,
        onFocusOutside: ie ? (S) => {
          var X;
          const M = S.target;
          M && (M === q.current || (X = q.current) != null && X.contains(M)) && S.preventDefault();
        } : void 0,
        onCloseAutoFocus: ie ? (S) => {
          S.preventDefault(), nn();
        } : void 0,
        children: [
          $ && /* @__PURE__ */ a("div", { className: "shrink-0 px-0 pt-1 pb-1", style: { paddingRight: et }, children: /* @__PURE__ */ O("div", { "data-menu-search": !0, className: "ui-item ui-item-highlighted flex items-center gap-2 rounded", style: je, children: [
            f !== null && /* @__PURE__ */ a("span", { "data-menu-search-icon": !0, className: "ui-icon w-3.5 h-3.5 shrink-0 flex items-center justify-center [&>svg]:w-full [&>svg]:h-full", children: f === void 0 ? /* @__PURE__ */ a(rr, {}) : f }),
            /* @__PURE__ */ a(
              "input",
              {
                ref: ce,
                value: G,
                onChange: (S) => Se(S.target.value),
                placeholder: h ?? "Search…",
                className: "flex-1 min-w-0 bg-transparent outline-none text-current placeholder:text-current placeholder:opacity-50 cursor-text ui-touch-editable"
              }
            ),
            G ? /* @__PURE__ */ a(
              "button",
              {
                type: "button",
                tabIndex: -1,
                "aria-label": "Clear search",
                className: "shrink-0 ui-icon-btn rounded flex items-center justify-center p-1 -m-1",
                onPointerDown: (S) => S.stopPropagation(),
                onClick: () => {
                  var S;
                  Se(""), (S = ce.current) == null || S.focus();
                },
                children: /* @__PURE__ */ a(Kn, { className: "w-3.5 h-3.5" })
              }
            ) : /* @__PURE__ */ a("span", { className: "w-3.5 h-3.5 shrink-0" })
          ] }) }),
          Pe ? /* @__PURE__ */ O("div", { "data-menu-items": !0, className: "flex-1 min-h-0 overflow-y-auto scrollbar-custom flex flex-col", children: [
            /* @__PURE__ */ a(nr, { edge: "top", show: tn.top }),
            u,
            ee && Rt,
            /* @__PURE__ */ a(nr, { edge: "bottom", show: tn.bottom })
          ] }) : /* @__PURE__ */ O(st, { children: [
            /* @__PURE__ */ a(nr, { edge: "top", show: tn.top }),
            u,
            ee && Rt,
            /* @__PURE__ */ a(nr, { edge: "bottom", show: tn.bottom })
          ] }),
          le && (I == null ? void 0 : I.footer) !== !1 && /* @__PURE__ */ a(
            ji,
            {
              count: ze.count,
              max: I == null ? void 0 : I.max,
              hiddenCount: (I == null ? void 0 : I.hiddenNote) === !1 ? 0 : ze.hiddenCount,
              clear: (I == null ? void 0 : I.clear) !== !1,
              theme: re,
              onClear: ze.clear,
              hero: {
                label: He,
                onClick: () => {
                  ze.commit(), At(!1);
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
function Cs({
  item: e,
  isActive: t,
  itemSize: n,
  itemRender: r,
  closeOnSelect: i,
  onSelect: s,
  d: c
}) {
  const u = mr(() => s(e.id));
  return /* @__PURE__ */ a(
    Ke.Item,
    {
      style: n,
      className: `flex-1 min-w-0 rounded outline-none cursor-pointer flex items-center ${c.rowText} ${t ? "" : c.rowTextHover}`,
      onSelect: (p) => {
        if (u.takeGhost()) {
          p.preventDefault();
          return;
        }
        if (u.suppressSelect()) {
          i || p.preventDefault();
          return;
        }
        i || p.preventDefault(), s(e.id);
      },
      onClick: u.onClick,
      onPointerDown: u.onPointerDown,
      onPointerUp: u.onPointerUp,
      onPointerCancel: u.onPointerCancel,
      onTouchStart: () => {
      },
      children: /* @__PURE__ */ a("span", { className: `truncate ${t ? c.rowActiveText : ""}`, children: r ? r(e) : e.name })
    }
  );
}
function Mc({
  open: e,
  onClose: t,
  items: n,
  activeId: r,
  onSelect: i,
  onRename: s,
  onDuplicate: c,
  onDelete: u,
  onCreate: p,
  onImport: y,
  onExport: d,
  onReset: m,
  onTrash: l,
  closeOnSelect: h,
  readOnly: f = !1,
  theme: b,
  align: x,
  label: E,
  header: I,
  itemLabel: Z,
  trigger: L,
  minItems: re = 1,
  itemRender: R,
  morph: J = !0,
  contentClassName: V
}) {
  const D = jr(), j = Kr(), [_, q] = te(null), [ue, ae] = te(""), [pe, ke] = te(null), he = w(ue);
  he.current = ue;
  const fe = w(null), ie = w(null), [G, Se] = te(null), k = W(($) => {
    ie.current = $, Se($);
  }, []), Ie = Oi({
    open: e,
    scroller: () => ie.current,
    row: () => {
      var $;
      return (($ = ie.current) == null ? void 0 : $.querySelector('[data-active="1"]')) ?? null;
    }
  });
  se(() => {
    if (!e) return;
    const $ = (A) => {
      var Y, He;
      const ee = A.target;
      if (ee && ee.closest("input, textarea, [contenteditable]")) {
        if (_ && ee === fe.current)
          if (A.key === "Enter") {
            if (A.preventDefault(), A.stopImmediatePropagation(), Kt(A)) return;
            ce();
          } else A.key === "Escape" && (A.preventDefault(), A.stopImmediatePropagation(), ve());
        return;
      }
      const le = (Y = ie.current) == null ? void 0 : Y.closest(".ui-menu");
      if (!le || !le.contains(A.target)) return;
      const Pe = le.ownerDocument, ge = [...le.querySelectorAll('[data-im-row] > [role="menuitem"]:first-child')], ut = [...le.querySelectorAll(':scope > div:last-child > [role="menuitem"]')], ze = [...ge, ...ut];
      if (A.key === "ArrowDown" || A.key === "ArrowUp") {
        A.preventDefault(), A.stopImmediatePropagation();
        const N = Pe.activeElement;
        let z = N ? ze.indexOf(N) : -1;
        if (z < 0 && N) {
          const me = N.closest("[data-im-row]"), ct = me == null ? void 0 : me.querySelector('[role="menuitem"]:first-child');
          ct && (z = ge.indexOf(ct));
        }
        const Q = A.key === "ArrowDown" ? 1 : -1, B = z < 0 ? Q === 1 ? 0 : ze.length - 1 : (z + Q + ze.length) % ze.length, F = ze[B];
        F == null || F.focus({ preventScroll: !0 }), ln((F == null ? void 0 : F.closest("[data-im-row]")) ?? F, "nearest", ie.current);
        return;
      }
      if (A.key === "ArrowLeft" || A.key === "ArrowRight") {
        const N = Pe.activeElement, z = N == null ? void 0 : N.closest("[data-im-row]");
        if (!z) return;
        A.preventDefault(), A.stopImmediatePropagation();
        const Q = [...z.querySelectorAll('[role="menuitem"]')].slice(1);
        if (Q.length === 0) return;
        const B = N && z.contains(N) ? Q.indexOf(N) : -1, F = A.key === "ArrowRight" ? 1 : -1, me = B < 0 ? 0 : (B + F + Q.length) % Q.length;
        (He = Q[me]) == null || He.focus({ preventScroll: !0 });
        return;
      }
    }, U = (G == null ? void 0 : G.ownerDocument) ?? null;
    return U == null || U.addEventListener("keydown", $, { capture: !0 }), () => U == null ? void 0 : U.removeEventListener("keydown", $, { capture: !0 });
  }, [e, _, G]), se(() => {
    if (!_) return;
    const $ = n.find((le) => le.id === _);
    $ && !ue && ae($.name);
    const U = requestAnimationFrame(() => {
      const le = fe.current;
      le && (le.focus(), le.select());
    });
    let A = 0;
    const ee = window.setInterval(() => {
      const le = fe.current;
      if (A++, !le || A > 12) {
        clearInterval(ee);
        return;
      }
      le.ownerDocument.activeElement !== le && (le.focus(), le.select());
    }, 50);
    return () => {
      cancelAnimationFrame(U), clearInterval(ee);
    };
  }, [_]), se(() => {
    if (_) {
      const $ = n.find((U) => U.id === _);
      $ && !ue && ae($.name);
    }
  }, [_, n]);
  const Ee = ($, U) => {
    ke(null), q($), ae(U);
  }, ce = () => {
    if (!_) return;
    const $ = he.current.trim(), U = n.some((ee) => ee.id === _);
    if (!$) {
      if (!U) {
        const ee = s(_, $);
        if (typeof ee == "string" && ee) {
          ke(ee);
          return;
        }
      }
      q(null), ae(""), ke(null);
      return;
    }
    const A = s(_, $);
    if (typeof A == "string" && A) {
      ke(A);
      return;
    }
    ke(null), q(null), ae("");
  }, ve = () => {
    q(null), ae(""), ke(null);
  }, je = Z || I.replace(/S$/, "").replace(/s$/, ""), Qe = !!_ && !n.some(($) => $.id === _) && _ ? [...n, { id: _, name: "" }] : n;
  return /* @__PURE__ */ O(Es, { open: e, onOpenChange: ($) => {
    if ($)
      q(null), ae(""), ke(null);
    else {
      const U = !!_ && n.some((A) => A.id === _);
      _ && U && ue.trim() && s(_, ue.trim()), q(null), ae(""), ke(null);
    }
    (!$ || !f) && t($);
  }, width: "w-80", theme: b, align: x, trigger: L, morph: J, contentClassName: V, children: [
    /* @__PURE__ */ a("div", { className: `shrink-0 ${D.headerText}`, children: I }),
    /* @__PURE__ */ a("div", { ref: k, "data-im-list": !0, onPointerEnter: Ie.engage, onPointerDown: Ie.engage, className: "flex-1 min-h-0 overflow-y-auto scrollbar-custom flex flex-col", children: Qe.map(($) => {
      const U = $.id === r, A = _ === $.id, ee = A && !n.some((ge) => ge.id === $.id), le = $.name.trim() || (ee ? `new ${je}` : "item"), Pe = !!$.builtin;
      return /* @__PURE__ */ O(Jt.Fragment, { children: [
        /* @__PURE__ */ a("div", { "data-im-row": $.id, "data-active": U ? "1" : void 0, className: `scroll-my-4 flex items-center gap-1 rounded ${U || A ? D.rowActiveBg : D.rowHoverBg} ${_ && !A ? "opacity-40 pointer-events-none" : ""}`, children: A ? /* @__PURE__ */ O(st, { children: [
          /* @__PURE__ */ a("div", { className: "flex-1 min-w-0 flex items-center", children: /* @__PURE__ */ a(
            "input",
            {
              ref: fe,
              autoFocus: !0,
              value: ue,
              "aria-label": ee ? `Name new ${je}` : `Rename ${le}`,
              onChange: (ge) => {
                ae(ge.target.value), pe && ke(null);
              },
              onKeyDown: (ge) => {
                if (ge.key === "Enter") {
                  if (ge.preventDefault(), ge.stopPropagation(), Kt(ge)) return;
                  ce();
                }
                ge.key === "Escape" && (ge.preventDefault(), ge.stopPropagation(), ve());
              },
              className: "w-full outline-none bg-transparent placeholder:text-current placeholder:opacity-50 ui-touch-editable",
              style: it ? { ...j, fontSize: "max(16px, 1rem)" } : j
            }
          ) }),
          /* @__PURE__ */ a(
            Ke.Item,
            {
              "aria-label": ee ? `Create ${je}` : `Confirm rename ${le}`,
              title: ee ? `Create ${je}` : `Confirm rename ${le}`,
              className: `shrink-0 ${D.btnSize} rounded flex items-center justify-center outline-none cursor-pointer ${D.editConfirm}`,
              onSelect: (ge) => {
                ge.preventDefault(), ce();
              },
              onTouchStart: () => {
              },
              children: /* @__PURE__ */ a(ur, { className: D.btnIcon, "aria-hidden": !0 })
            }
          ),
          /* @__PURE__ */ a(
            Ke.Item,
            {
              "aria-label": ee ? `Cancel new ${je}` : `Cancel rename ${le}`,
              title: ee ? `Cancel new ${je}` : `Cancel rename ${le}`,
              className: `shrink-0 ${D.btnSize} rounded flex items-center justify-center outline-none cursor-pointer mr-1 ${D.editCancel}`,
              onSelect: (ge) => {
                ge.preventDefault(), ve();
              },
              onTouchStart: () => {
              },
              children: /* @__PURE__ */ a(Kn, { className: D.btnIcon, "aria-hidden": !0 })
            }
          )
        ] }) : /* @__PURE__ */ O(st, { children: [
          /* @__PURE__ */ a(
            Cs,
            {
              item: $,
              isActive: U,
              itemSize: j,
              itemRender: R,
              closeOnSelect: h,
              onSelect: i,
              d: D
            }
          ),
          !Pe && /* @__PURE__ */ O(st, { children: [
            /* @__PURE__ */ a(
              Ke.Item,
              {
                "aria-label": `Rename ${le}`,
                title: `Rename ${le}`,
                className: `shrink-0 ${D.btnSize} rounded flex items-center justify-center outline-none cursor-pointer ${U ? D.btnActive : D.btnBase}`,
                onSelect: (ge) => {
                  ge.preventDefault(), Ee($.id, $.name);
                },
                onTouchStart: () => {
                },
                disabled: f,
                children: /* @__PURE__ */ a(ho, { className: D.btnIcon, "aria-hidden": !0 })
              }
            ),
            c && /* @__PURE__ */ a(
              Ke.Item,
              {
                "aria-label": `Duplicate ${le}`,
                title: `Duplicate ${le}`,
                className: `shrink-0 ${D.btnSize} rounded flex items-center justify-center outline-none cursor-pointer ${U ? D.btnActive : D.btnBase}`,
                onSelect: (ge) => {
                  ge.preventDefault();
                  const ut = c($.id);
                  ut && Ee(ut, `${$.name} Copy`);
                },
                onTouchStart: () => {
                },
                disabled: f,
                children: /* @__PURE__ */ a(po, { className: D.btnIcon, "aria-hidden": !0 })
              }
            ),
            /* @__PURE__ */ a(
              Ke.Item,
              {
                "aria-label": `Delete ${le}`,
                title: `Delete ${le}`,
                className: `shrink-0 ${D.btnSize} rounded flex items-center justify-center outline-none cursor-pointer mr-1 ${n.length <= re ? D.btnDisabled : U ? D.btnDangerActive : D.btnDanger}`,
                onSelect: (ge) => {
                  ge.preventDefault(), u($.id);
                },
                onTouchStart: () => {
                },
                disabled: f || n.length <= re,
                children: /* @__PURE__ */ a(ci, { className: D.btnIcon, "aria-hidden": !0 })
              }
            )
          ] })
        ] }) }),
        A && pe && /* @__PURE__ */ a(
          "p",
          {
            role: "alert",
            "data-im-error": !0,
            className: "px-3 pb-1 text-[10px] leading-tight text-[color:var(--ui-danger-text)]",
            children: pe
          }
        )
      ] }, $.id);
    }) }),
    /* @__PURE__ */ O("div", { className: `shrink-0 ${_ ? "opacity-40 pointer-events-none" : ""}`, children: [
      m && /* @__PURE__ */ O(st, { children: [
        /* @__PURE__ */ a(Ke.Separator, { className: D.separator }),
        /* @__PURE__ */ O(
          Ke.Item,
          {
            className: `w-full text-left ${D.itemPad} rounded flex items-center gap-2 transition-colors outline-none cursor-pointer select-none ${D.itemDefault} ui-row`,
            onSelect: ($) => {
              $.preventDefault(), m();
            },
            onTouchStart: () => {
            },
            disabled: f,
            children: [
              /* @__PURE__ */ a(mo, { className: `${D.btnIcon} ${D.icon}` }),
              "Reset to Default"
            ]
          }
        )
      ] }),
      (p || y || d || l) && /* @__PURE__ */ a(Ke.Separator, { className: D.separator }),
      p && /* @__PURE__ */ O(
        Ke.Item,
        {
          className: `w-full text-left ${D.itemPad} rounded flex items-center gap-2 transition-colors outline-none cursor-pointer select-none ${D.itemDefault} ui-row`,
          onSelect: ($) => {
            $.preventDefault();
            const U = p();
            U && Ee(U, "");
          },
          onTouchStart: () => {
          },
          disabled: f,
          children: [
            /* @__PURE__ */ a(lr, { className: `${D.btnIcon} ${D.icon}` }),
            "New ",
            je
          ]
        }
      ),
      y && /* @__PURE__ */ O(
        Ke.Item,
        {
          className: `w-full text-left ${D.itemPad} rounded flex items-center gap-2 transition-colors outline-none cursor-pointer select-none ${D.itemDefault} ui-row`,
          onSelect: ($) => {
            $.preventDefault(), y();
          },
          onTouchStart: () => {
          },
          disabled: f,
          children: [
            /* @__PURE__ */ O("svg", { className: `${D.btnIcon} ${D.icon}`, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", children: [
              /* @__PURE__ */ a("path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" }),
              /* @__PURE__ */ a("polyline", { points: "7 10 12 15 17 10" }),
              /* @__PURE__ */ a("line", { x1: "12", y1: "15", x2: "12", y2: "3" })
            ] }),
            "Import"
          ]
        }
      ),
      d && /* @__PURE__ */ O(
        Ke.Item,
        {
          className: `w-full text-left ${D.itemPad} rounded flex items-center gap-2 transition-colors outline-none cursor-pointer select-none ${D.itemDefault} ui-row`,
          onSelect: ($) => {
            $.preventDefault(), d();
          },
          onTouchStart: () => {
          },
          disabled: f,
          children: [
            /* @__PURE__ */ O("svg", { className: `${D.btnIcon} ${D.icon}`, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", children: [
              /* @__PURE__ */ a("path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" }),
              /* @__PURE__ */ a("polyline", { points: "17 8 12 3 7 8" }),
              /* @__PURE__ */ a("line", { x1: "12", y1: "3", x2: "12", y2: "15" })
            ] }),
            "Export"
          ]
        }
      ),
      l && /* @__PURE__ */ O(
        Ke.Item,
        {
          className: `w-full text-left ${D.itemPad} rounded flex items-center gap-2 transition-colors outline-none cursor-pointer select-none ${D.itemDefault} ui-row`,
          onSelect: ($) => {
            $.preventDefault(), l();
          },
          onTouchStart: () => {
          },
          disabled: f,
          children: [
            /* @__PURE__ */ a(ci, { className: `${D.btnIcon} ${D.icon}` }),
            "Trash"
          ]
        }
      )
    ] })
  ] });
}
function Is({
  onClick: e,
  icon: t,
  disabled: n = !1,
  variant: r = "default",
  className: i = "",
  children: s,
  keepOpen: c = !1,
  selected: u = !1,
  rightAction: p,
  trailing: y,
  group: d,
  itemId: m
}) {
  var ie;
  Yi();
  const l = jr(), h = Kr(), f = Ui(), b = w(!1), x = w(null), E = os(), I = !!E && m !== void 0, Z = E && m !== void 0 ? E.isSelected(m) : u, L = n || (E && m !== void 0 ? !E.canToggle(m) : !1), re = () => {
    L || (E && m !== void 0 ? E.toggle(m) : e());
  }, R = mr(re, L), { myIndex: J, highlighted: V, pointerMove: D, api: j } = Ts({
    label: () => Xi(s),
    activate: re,
    disabled: L,
    group: d,
    itemId: m
  }), { query: _ } = $s(), q = _.trim() !== "" && J < 0, ue = Ns(), ae = d == null ? void 0 : d.trim(), pe = !!ae && J >= 0 && (J === 0 || ((ie = j == null ? void 0 : j.items[J - 1]) == null ? void 0 : ie.group) !== ae), ke = ae && E ? ((j == null ? void 0 : j.items) ?? []).filter((G) => G.group === ae && G.itemId).map((G) => G.itemId).filter((G) => !E.isDisabled(G)) : [], he = E && ke.length > 0 ? E.groupState(ke) : "none", fe = r === "danger" ? l.itemDanger : l.itemDefault;
  return /* @__PURE__ */ O(st, { children: [
    pe && /* Sticky wrapper: visual only — header keeps its exact look/hover and
    the Radix Item stays its sibling (keyboard order untouched). */
    /* @__PURE__ */ a("div", { "data-sticky-header": !0, children: /* @__PURE__ */ a(
      "div",
      {
        "data-menu-group": ae,
        role: "presentation",
        className: `ui-label shrink-0 select-none font-semibold uppercase tracking-wider ${E && ke.length > 0 ? "" : "pointer-events-none"}`,
        style: f,
        children: E && ke.length > 0 ? /* @__PURE__ */ O("span", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ a(
            "button",
            {
              type: "button",
              tabIndex: -1,
              "aria-label": `Select all ${ae}`,
              onMouseDown: (G) => G.preventDefault(),
              onClick: () => E.toggleGroup(ke),
              className: "flex shrink-0 cursor-pointer items-center justify-center rounded pointer-events-auto",
              children: /* @__PURE__ */ a(
                cr,
                {
                  checked: he === "all",
                  indeterminate: he === "some",
                  indicator: E.indicator
                }
              )
            }
          ),
          /* @__PURE__ */ a("span", { className: "flex-1 truncate", children: ae })
        ] }) : ae
      }
    ) }),
    /* @__PURE__ */ O(
      Ke.Item,
      {
        ref: x,
        id: ue && J >= 0 ? `${ue}-opt-${J}` : void 0,
        "data-ei": J >= 0 ? J : void 0,
        ...I ? { role: "menuitemcheckbox", "aria-checked": Z } : {},
        style: { ...h, display: q ? "none" : void 0 },
        className: `w-full text-left rounded flex items-center gap-2 outline-none cursor-pointer select-none ${fe} ${I ? "" : u ? "ui-item-selected" : ""} ${V ? "ui-item-highlighted" : ""} ${L ? "opacity-30 pointer-events-none" : ""} ${i}`,
        onSelect: (G) => {
          if (b.current) {
            b.current = !1;
            return;
          }
          if (R.takeGhost()) {
            G.preventDefault();
            return;
          }
          if (R.suppressSelect()) {
            (c || I) && G.preventDefault();
            return;
          }
          if (I) {
            G.preventDefault(), E && m !== void 0 && E.toggle(m);
            return;
          }
          c && G.preventDefault(), e();
        },
        onClick: R.onClick,
        onPointerDown: R.onPointerDown,
        onPointerUp: R.onPointerUp,
        onPointerCancel: R.onPointerCancel,
        onPointerMove: D,
        onTouchStart: () => {
        },
        disabled: L,
        children: [
          I && /* @__PURE__ */ a(cr, { checked: Z, disabled: L, indicator: E.indicator }),
          t && /* @__PURE__ */ a("span", { className: `${l.icon} shrink-0`, children: t }),
          /* @__PURE__ */ a("span", { className: "flex-1 truncate", children: s }),
          y && /* @__PURE__ */ a("span", { className: "shrink-0 ml-1 flex items-center", children: y }),
          p && /* @__PURE__ */ a(
            "span",
            {
              className: `shrink-0 ml-1 p-0.5 rounded ${l.rightAction}`,
              title: p.title,
              onPointerDown: (G) => {
                G.stopPropagation(), G.preventDefault(), b.current = !0, p.onClick();
              },
              onPointerUp: (G) => G.stopPropagation(),
              onClick: (G) => {
                G.stopPropagation(), G.preventDefault();
              },
              children: p.icon
            }
          )
        ]
      }
    )
  ] });
}
function Ps({ id: e, label: t, icon: n, width: r, side: i = "right", children: s, contentClassName: c, touchPresentation: u }) {
  const { chain: p, setChain: y, morph: d, keyboardOpened: m, setKeyboardOpened: l } = Zt(Wr), h = p.includes(e), f = u ?? "replace", b = it && f === "accordion", x = it && f === "replace", E = p[p.length - 1] === e;
  Yi();
  const I = ws(), Z = fr(), L = hr();
  gr((Z == null ? void 0 : Z.ownerDocument) ?? L);
  const re = w(null), R = w(null), J = w(null), V = w(null), D = w(0), j = w(0), _ = w(null), q = w(null), [ue, ae] = te(h), [pe, ke] = te(!1), he = !h && ue;
  se(() => {
    h && ae(!0);
  }, [h]), se(() => () => {
    q.current != null && window.clearTimeout(q.current), q.current = null;
  }, []);
  const fe = () => y((N) => {
    const z = N.indexOf(e);
    return z >= 0 ? N.slice(0, z) : N;
  }), ie = (N, z) => {
    var lt;
    const Q = (lt = re.current) == null ? void 0 : lt.ownerDocument;
    if (!Q) return;
    let B = 0;
    const F = () => {
      Q.removeEventListener("click", me, !0), Q.removeEventListener("pointerdown", ct, !0), B && window.clearTimeout(B);
    }, me = (Oe) => {
      if (Math.hypot(Oe.clientX - N, Oe.clientY - z) > 14) {
        F();
        return;
      }
      const at = Oe.target;
      if (at != null && at.closest('[role="menuitem"]')) {
        F();
        return;
      }
      Oe.preventDefault(), Oe.stopImmediatePropagation(), F();
    }, ct = () => F();
    Q.addEventListener("click", me, !0), Q.addEventListener("pointerdown", ct, !0), B = window.setTimeout(F, 600);
  }, G = () => {
    if (x && $n(d)) {
      const N = R.current, z = V.current;
      if (N && z && N.isConnected && z.isConnected) {
        const Q = N.getBoundingClientRect();
        delete z.dataset.submenuOpen, delete z.dataset.submenuInert, N.style.visibility = "hidden", ui(j, z, Q);
      }
    }
    fe();
  }, Se = Yr(), k = Gr(), Ie = w(k);
  Ie.current = k;
  const Ee = w(null);
  se(() => {
    var z;
    const N = {
      label: t,
      activate: () => {
        l(e), y((Q) => Q.includes(e) ? Q : [...Q, e]);
      },
      submenu: !0
    };
    return Ee.current = N, (z = Ie.current) == null ? void 0 : z.register(N);
  }, []);
  const ce = k && Ee.current ? k.items.indexOf(Ee.current) : -1, ve = ce >= 0 && ce === k.highlightedIndex, je = W(() => {
    const N = re.current;
    if (!N) return null;
    const z = N.getBoundingClientRect();
    return { left: z.left, top: z.top, width: z.width, height: z.height };
  }, []), et = Wn({
    visible: h,
    /* Replace owns the transition (FLIP via playRectMorph on both edges);
       the generic scale/fade would fight it. Desktop side flyouts keep it. */
    morph: d && !x,
    anchor: je,
    onClosed: () => ae(!1)
  }), Qe = w(() => {
  }), $ = w(() => {
  }), U = w(() => {
  });
  Ur(h && E, Se, Qe, {
    onCloseSub: () => {
      G(), k && ce >= 0 && k.setHighlighted(ce, "keyboard");
    }
  });
  const A = w(m);
  A.current = m, se(() => {
    h && (A.current === e ? (Se.setHighlighted(0, "keyboard"), requestAnimationFrame(() => {
      var N;
      return (N = R.current) == null ? void 0 : N.focus();
    }), l(null)) : Se.setHighlighted(-1, "keyboard"));
  }, [h]), Vr(h, $), Xr(h, Se, Qe, R, !E, U), se(() => {
    if (!b || !h) return;
    const N = re.current, z = (N == null ? void 0 : N.closest("[data-submenu-panel]")) ?? (N == null ? void 0 : N.closest('[role="menu"]'));
    if (z)
      return z.dataset.submenuOpen = "accordion", () => {
        delete z.dataset.submenuOpen;
      };
  }, [b, h]);
  const [ee, le] = te(null);
  Ve(() => {
    const N = R.current;
    if (!N) return;
    const z = () => {
      const F = J.current;
      if (!F) {
        N.style.removeProperty("--ui-submenu-sticky-top");
        return;
      }
      const me = getComputedStyle(F), ct = (parseFloat(me.top) || 0) + F.getBoundingClientRect().height + (parseFloat(me.marginBottom) || 0);
      N.style.setProperty("--ui-submenu-sticky-top", `${Math.max(0, ct)}px`);
    };
    z();
    const Q = J.current;
    if (!Q) return () => {
      N.style.removeProperty("--ui-submenu-sticky-top");
    };
    const B = new ResizeObserver(z);
    return B.observe(Q), () => {
      B.disconnect(), N.style.removeProperty("--ui-submenu-sticky-top");
    };
  }, [h, ee, pe]), se(() => {
    if (!h || !pe) return;
    const N = R.current;
    if (N)
      return Or(N);
  }, [h, pe, ee]), Ve(() => {
    if (!h || !it || b) {
      le(null);
      return;
    }
    const N = re.current, z = N == null ? void 0 : N.closest('[role="menu"]');
    if (!N || !z) return;
    V.current = z;
    const Q = N.getBoundingClientRect(), B = z.getBoundingClientRect(), F = parseInt(getComputedStyle(z).zIndex, 10) || 0;
    le({
      presentation: "replace",
      sideOffset: B.left - Q.right,
      alignOffset: B.top - Q.top,
      width: B.width,
      childZ: F + 2
    }), z.dataset.submenuOpen = "replace", R.current && $n(d) && (R.current.style.visibility = "hidden");
    const me = window.setTimeout(() => {
      z.isConnected && (z.dataset.submenuInert = "replace");
    }, 320);
    return () => {
      window.clearTimeout(me), delete z.dataset.submenuOpen, delete z.dataset.submenuInert, V.current === z && (V.current = null);
    };
  }, [h, f]), Ve(() => {
    if (!h || !x || !ee || !pe || !$n(d)) return;
    const N = R.current, z = V.current;
    if (!N || !z) return;
    N.style.visibility = "hidden";
    let Q = 0, B = 0;
    return Q = requestAnimationFrame(() => {
      B = requestAnimationFrame(() => {
        if (!N.isConnected || !z.isConnected) return;
        const F = z.getBoundingClientRect();
        !F.width || !F.height || (N.style.visibility = "visible", ui(D, N, F));
      });
    }), () => {
      cancelAnimationFrame(Q), cancelAnimationFrame(B);
    };
  }, [h, x, ee, pe]), Jt.useLayoutEffect(() => {
    var z;
    if (!h || Se.highlightedIndex < 0 || Se.pointerDriven) return;
    const N = (z = R.current) == null ? void 0 : z.querySelector(`[data-ei="${Se.highlightedIndex}"]`);
    ln(N, "nearest", R.current);
  }, [h, Se.highlightedIndex, Se.pointerDriven]);
  const Pe = w(null), ge = W((N) => {
    var z;
    if (N) {
      N.addEventListener("keydown", Qe.current, { capture: !0 }), N.addEventListener("wheel", $.current, { passive: !1 });
      const Q = N.ownerDocument;
      Pe.current = Q, Q.addEventListener("keydown", U.current, { capture: !0 });
    } else
      (z = Pe.current) == null || z.removeEventListener("keydown", U.current, { capture: !0 }), Pe.current = null;
    R.current = N, ke(!!N), et(N);
  }, [et]), ut = mt(), ze = { padding: `${de(8, 12, ut)}px ${de(12, 16, ut)}px`, fontSize: de(12, 14, ut) }, Y = `w-full text-left rounded flex items-center gap-2 outline-none cursor-pointer select-none justify-between ui-item${ve ? " ui-item-highlighted" : ""}${he ? " ui-sub-closing" : ""}`, He = `ui-menu rounded-lg shadow-xl z-[210] p-1 flex flex-col select-none max-h-[min(85vh,calc(100dvh-16px))] overflow-y-auto min-w-0 scrollbar-custom ${r || "w-48"} ${c || ""}`;
  return /* @__PURE__ */ O(Ke.Sub, { open: h || ue, onOpenChange: (N) => y((z) => {
    if (!N) {
      const Q = z.indexOf(e);
      return Q >= 0 ? z.slice(0, Q) : z;
    }
    return z.includes(e) ? z : [...z, e];
  }), children: [
    /* @__PURE__ */ O(
      Ke.SubTrigger,
      {
        ref: re,
        "data-ei": ce >= 0 ? ce : void 0,
        "data-submenu-header": it ? "true" : void 0,
        style: ze,
        className: Y,
        onTouchStart: () => {
        },
        onPointerMove: (N) => {
          const z = vr(N.nativeEvent);
          k && ce >= 0 && z && k.setHighlighted(ce, "pointer"), z && N.defaultPrevented && N.pointerType !== "touch" && !h && !b && q.current == null && (q.current = window.setTimeout(() => {
            q.current = null, l(null), y((Q) => Q.includes(e) ? Q : [...Q, e]);
          }, 100));
        },
        onPointerLeave: () => {
          q.current != null && (window.clearTimeout(q.current), q.current = null);
        },
        onPointerDown: (N) => {
          N.pointerType === "pen" ? (N.preventDefault(), y((z) => h ? z.slice(0, z.indexOf(e)) : [...z, e])) : x && N.pointerType === "touch" && (_.current = { x: N.clientX, y: N.clientY });
        },
        onPointerUp: (N) => {
          if (!x || N.pointerType !== "touch") return;
          const z = _.current;
          _.current = null, !(!z || h) && (Math.hypot(N.clientX - z.x, N.clientY - z.y) > 8 || (l(null), ie(N.clientX, N.clientY), y((Q) => Q.includes(e) ? Q : [...Q, e])));
        },
        onPointerCancel: () => {
          _.current = null;
        },
        onClick: (N) => {
          if (Li(N.currentTarget, N)) {
            N.preventDefault();
            return;
          }
          !b || !h || (N.preventDefault(), N.stopPropagation(), G());
        },
        children: [
          i === "left" && /* @__PURE__ */ a(Tr, { className: "w-3 h-3 ui-icon rotate-180 order-first" }),
          /* @__PURE__ */ O("span", { className: "flex items-center gap-2", children: [
            n && /* @__PURE__ */ a("span", { className: "ui-icon shrink-0", children: n }),
            t
          ] }),
          i === "right" && /* @__PURE__ */ a(Tr, { className: "w-3 h-3 ui-icon" })
        ]
      }
    ),
    b && h && /* The accordion body: rendered INLINE in the parent card, below the
    reordered header row. No portal, no positioning — the card simply
    grows and the panel fades/slides in. */
    /* @__PURE__ */ a("div", { "data-submenu-panel": !0, className: "ui-submenu-panel", children: s }),
    !b && /* @__PURE__ */ a(Ke.Portal, { container: Z ?? void 0, children: /* @__PURE__ */ a(
      Ke.SubContent,
      {
        ref: ge,
        ...I,
        onPointerMoveCapture: _r,
        "data-submenu-content": !0,
        "data-submenu-presentation": ee == null ? void 0 : ee.presentation,
        className: He,
        align: ee ? "start" : void 0,
        sideOffset: ee ? ee.sideOffset : 8,
        alignOffset: ee ? ee.alignOffset : -4,
        collisionPadding: 8,
        style: ee ? { width: ee.width, zIndex: ee.childZ } : void 0,
        onPointerLeave: Se.pointerLeave,
        onFocusOutside: (N) => {
          const z = N.target, Q = R.current;
          if (!z || !Q) return;
          const B = z.closest('[role="menu"], [data-radix-menu-content], [data-radix-popper-content-wrapper]');
          if (!B) return;
          if (Q.contains(z) || Q.contains(B)) {
            N.preventDefault();
            return;
          }
          const F = B.getAttribute("aria-labelledby"), me = F ? z.ownerDocument.getElementById(F) : null;
          me && Q.contains(me) && N.preventDefault();
        },
        children: /* @__PURE__ */ O(br.Provider, { value: Se, children: [
          ee && /* Back is a NORMAL menu item (same row height/padding as every
          other row), pinned above the scrolling list with the standard
          divider beneath it. It names the immediate parent. */
          /* @__PURE__ */ a(
            "div",
            {
              ref: J,
              "data-submenu-back": !0,
              className: "sticky -top-1 z-10 -mx-1 -mt-1 mb-1 shrink-0 border-b border-[color:var(--ui-sep)] bg-[var(--ui-menu-bg)]",
              children: /* @__PURE__ */ a(
                Is,
                {
                  keepOpen: !0,
                  onClick: G,
                  icon: /* @__PURE__ */ a(go, { className: "h-3.5 w-3.5 shrink-0" }),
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
const xn = 8, Ac = ({ open: e, x: t, y: n, onClose: r, children: i, containerRef: s, label: c = "Context menu", theme: u, morph: p = !0 }) => {
  const y = gn(), d = u ? { theme: u, attrs: { "data-theme": u } } : y ? Hi(void 0, y) : { theme: "light", attrs: { "data-theme": "light" } }, { theme: m } = d, l = mt(), h = de(12, 14, l), f = w(null), b = Di(), [x, E] = te(!1), [I, Z] = te([]), [L, re] = te(null), R = Yr();
  gr((b == null ? void 0 : b.document) ?? null, e ? { x: t, y: n } : null), se(() => {
    if (e)
      return R.setHighlighted(-1, "keyboard"), Ci(r);
  }, [e, r]);
  const J = w({ left: t, top: n });
  e && (J.current = { left: t, top: n });
  const V = W(() => ({ left: J.current.left, top: J.current.top, width: 0, height: 0 }), []), D = Wn({
    visible: !0,
    morph: p,
    anchor: V,
    cloneOnUnmount: !0
  }), j = w(() => {
  }), _ = w(() => {
  }), q = w(() => {
  });
  Ur(e, R, j), Ve(() => {
    if (!e || R.highlightedIndex < 0 || R.pointerDriven) return;
    const he = f.current;
    ln(
      he == null ? void 0 : he.querySelector(`[data-ei="${R.highlightedIndex}"]`),
      "nearest",
      he
    );
  }, [e, R.highlightedIndex, R.pointerDriven]), Vr(e, _), Xr(e, R, j, f, I.length > 0, q);
  const ue = w(null), ae = W((he) => {
    var fe;
    if (he) {
      he.addEventListener("keydown", j.current, { capture: !0 }), he.addEventListener("wheel", _.current, { passive: !1 });
      const ie = he.ownerDocument;
      ue.current = ie, ie.addEventListener("keydown", q.current, { capture: !0 });
    } else
      (fe = ue.current) == null || fe.removeEventListener("keydown", q.current, { capture: !0 }), ue.current = null;
    f.current = he, E(!!he), D(he);
  }, [D]), [pe, ke] = te(null);
  return Ve(() => {
    var $;
    if (!e || !x || !f.current) return;
    const he = f.current, fe = he.offsetWidth, ie = he.offsetHeight, G = b ?? null, k = (G ? Nn(G) : { usable: { x: 0, y: 0, width: 0, height: 0 } }).usable, Ie = ($ = s == null ? void 0 : s.current) == null ? void 0 : $.getBoundingClientRect(), Ee = Ie ? Math.min(Ie.right, k.x + k.width) : k.x + k.width, ce = Ie ? Math.min(Ie.bottom, k.y + k.height) : k.y + k.height, ve = Ie ? Math.max(Ie.left, k.x) : k.x, je = Ie ? Math.max(Ie.top, k.y) : k.y;
    let et = Math.max(je + xn, J.current.top), Qe = Math.max(ve + xn, J.current.left);
    Qe + fe > Ee && (Qe = Math.max(ve + xn, Ee - fe - xn)), et + ie > ce && (et = Math.max(je + xn, ce - ie - xn)), ke({ left: Qe, top: et });
  }, [e, x, t, n, s]), e ? /* @__PURE__ */ O(Ke.Root, { open: e, onOpenChange: (he) => {
    he || r();
  }, modal: !1, children: [
    /* @__PURE__ */ a(Ke.Trigger, { asChild: !0, children: /* @__PURE__ */ a("span", { style: { position: "fixed", inset: 0 }, "aria-hidden": "true" }) }),
    /* @__PURE__ */ a(Ke.Portal, { children: /* @__PURE__ */ a(qr.Provider, { value: m, children: /* @__PURE__ */ a(Br.Provider, { value: d.attrs, children: /* @__PURE__ */ a(Wr.Provider, { value: { chain: I, setChain: Z, morph: p, keyboardOpened: L, setKeyboardOpened: re }, children: /* @__PURE__ */ a(br.Provider, { value: R, children: /* @__PURE__ */ a(
      Ke.Content,
      {
        ref: ae,
        onPointerMoveCapture: _r,
        ...d.attrs,
        "aria-label": c,
        "aria-labelledby": void 0,
        "data-ui-fixed": !0,
        className: "fixed ui-menu rounded-lg shadow-xl p-1 z-[9999] min-w-[180px] max-h-[85vh] overflow-y-auto scrollbar-custom",
        style: {
          fontSize: h,
          left: (pe == null ? void 0 : pe.left) ?? J.current.left,
          top: (pe == null ? void 0 : pe.top) ?? J.current.top,
          touchAction: "manipulation"
        },
        onPointerLeave: R.pointerLeave,
        children: i
      }
    ) }) }) }) }) })
  ] }) : null;
}, Rc = ({ onClick: e, variant: t = "default", icon: n, disabled: r = !1, selected: i = !1, trailing: s, children: c }) => {
  const u = mt(), p = { padding: `${de(8, 12, u)}px ${de(12, 16, u)}px`, fontSize: de(12, 14, u) }, y = Gr(), d = w(y);
  d.current = y;
  const m = w(null), l = Mi();
  se(() => {
    var x;
    const b = { label: Xi(c), activate: () => {
      r || e();
    } };
    return m.current = b, (x = d.current) == null ? void 0 : x.register(b);
  }, []);
  const h = y && m.current ? y.items.indexOf(m.current) : -1, f = !r && h >= 0 && h === y.highlightedIndex;
  return /* @__PURE__ */ O(
    Ke.Item,
    {
      "data-ei": h >= 0 ? h : void 0,
      onClick: (b) => {
        if (!r) {
          if (l.takeGhost()) {
            b.preventDefault();
            return;
          }
          e();
        }
      },
      onPointerMove: (b) => {
        !r && y && h >= 0 && vr(b.nativeEvent) && y.setHighlighted(h, "pointer");
      },
      onTouchStart: () => {
      },
      disabled: r,
      style: p,
      className: `w-full text-left flex items-center gap-2 rounded cursor-pointer ${r ? "opacity-40 cursor-default" : t === "danger" ? "ui-item ui-item-danger" : "ui-item"} ${i ? "ui-item-selected" : ""} ${f ? "ui-item-highlighted" : ""}`,
      children: [
        n,
        /* @__PURE__ */ a("span", { className: "flex-1 truncate", children: c }),
        s && /* @__PURE__ */ a("span", { className: "shrink-0 ml-1 flex items-center", children: s })
      ]
    }
  );
}, zc = () => /* @__PURE__ */ a(Ke.Separator, { className: "ui-sep my-1" }), Hc = (e) => /* @__PURE__ */ a(Ps, { ...e, width: e.width || "min-w-[180px]!", contentClassName: "z-[10000]" }), Ls = ["validation", "override", "link", "note"], Ms = ["error", "warning", "info"], As = 26, Rs = 8, zs = {
  validation: "error",
  override: "warning",
  link: "info",
  note: "info"
}, pi = { error: 3, warning: 2, info: 1 }, mi = { validation: 4, override: 3, link: 2, note: 1 };
function Hs(e) {
  return e.severity && Ms.includes(e.severity) ? e.severity : zs[e.kind] ?? "info";
}
function Ji(e) {
  if (e == null || !Number.isFinite(e)) return 1;
  const t = Math.floor(e);
  return t <= 0 ? 0 : t;
}
function Os(e) {
  const t = [], n = /* @__PURE__ */ new Map();
  for (const h of e ?? []) {
    if (!h) continue;
    const f = String(h.label ?? "").trim(), b = Ji(h.count);
    if (!f || b <= 0) continue;
    const x = Ls.includes(h.kind) ? h.kind : "note", E = Hs({ kind: x, severity: h.severity }), I = h.detail == null ? void 0 : String(h.detail).trim() || void 0, Z = `${x}\0${E}\0${f}\0${I ?? ""}`, L = n.get(Z);
    if (L !== void 0) {
      t[L] = { ...t[L], count: t[L].count + b };
      continue;
    }
    n.set(Z, t.length), t.push({ kind: x, severity: E, label: f, count: b, ...I ? { detail: I } : {} });
  }
  t.sort((h, f) => pi[f.severity] - pi[h.severity] || mi[f.kind] - mi[h.kind] || h.label.localeCompare(f.label));
  let r = 0, i = 0, s = 0, c = 0;
  for (const h of t)
    c += h.count, h.severity === "error" ? r += h.count : h.severity === "warning" ? i += h.count : s += h.count;
  const u = t[0] ?? null, p = [];
  r > 0 && p.push(`${r} ${r === 1 ? "error" : "errors"}`), i > 0 && p.push(`${i} ${i === 1 ? "warning" : "warnings"}`), s > 0 && p.push(`${s} ${s === 1 ? "note" : "notes"}`);
  const y = t.map((h) => {
    const f = h.count > 1 ? ` (×${h.count})` : "", b = h.detail ? ` — ${h.detail}` : "";
    return `${h.label}${f}${b}`;
  }).join("; "), d = p.length > 0 ? `${p.join(", ")}${y ? ` · ${y}` : ""}` : "", m = u ? `${u.label}${u.count > 1 ? ` ×${u.count}` : ""}` : "", l = t.length > 1 ? ` +${t.length - 1} more` : "";
  return {
    items: t,
    primary: u,
    errorCount: r,
    warningCount: i,
    infoCount: s,
    totalCount: c,
    hasErrors: r > 0,
    text: d,
    shortText: `${m}${l}`.trim()
  };
}
function Fs(e) {
  const t = Ji(e);
  return t > 9 ? "9+" : String(t);
}
function _s(e, t = "light") {
  return e === "error" ? t === "dark" ? "#fca5a5" : "#b91c1c" : e === "warning" ? t === "dark" ? "#fbbf24" : "#b45309" : t === "dark" ? "#93c5fd" : "#1d4ed8";
}
function qs(e, t = As) {
  const n = Math.max(0, e.width), r = Math.max(0, e.height), i = Math.min(n, Math.max(0, t)), s = Math.min(Rs, Math.max(0, r * 0.35)), c = Math.max(0, r - s), u = Math.max(8, Math.min(12, c - 4)), y = i >= u + 11 ? n - i + 2 : n - i + Math.max(0, (i - u) / 2), d = Math.max(0, (c - u) / 2);
  return {
    laneX: n - i,
    laneWidth: i,
    markerX: y,
    markerY: d,
    markerSize: u,
    bottomGuard: s
  };
}
function gi(e, t, n, r, i, s) {
  const c = Math.min(s, r / 2, i / 2);
  e.beginPath(), e.moveTo(t + c, n), e.lineTo(t + r - c, n), e.quadraticCurveTo(t + r, n, t + r, n + c), e.lineTo(t + r, n + i - c), e.quadraticCurveTo(t + r, n + i, t + r - c, n + i), e.lineTo(t + c, n + i), e.quadraticCurveTo(t, n + i, t, n + i - c), e.lineTo(t, n + c), e.quadraticCurveTo(t, n, t + c, n), e.closePath();
}
function Oc(e, t, n, r = "light") {
  const i = n.primary;
  if (!i) return;
  const { rect: s, theme: c } = t, u = qs(s);
  if (u.laneWidth < 12) return;
  const p = _s(i.severity, r), y = s.x + u.laneX, d = s.x + u.markerX, m = s.y + u.markerY, l = u.markerSize, h = !!t.highlighted || (t.hoverAmount ?? 0) > 0.05;
  e.save(), e.globalAlpha = 1, h && (e.fillStyle = p, e.globalAlpha = 0.13, gi(e, y + 1, s.y + 2, u.laneWidth - 2, s.height - u.bottomGuard - 4, 4), e.fill(), e.globalAlpha = 1), e.strokeStyle = p, e.fillStyle = p, e.lineWidth = 1.25, e.lineCap = "round", e.lineJoin = "round";
  const f = d + l / 2, b = m + l / 2, x = l * 0.42;
  if (i.kind === "validation" ? (i.severity === "error" ? (e.beginPath(), e.arc(f, b, x, 0, Math.PI * 2), e.stroke()) : (e.beginPath(), e.moveTo(f, b - x), e.lineTo(f + x, b + x * 0.86), e.lineTo(f - x, b + x * 0.86), e.closePath(), e.stroke()), e.beginPath(), e.moveTo(f, b - x * 0.46), e.lineTo(f, b + x * 0.12), e.stroke(), e.beginPath(), e.arc(f, b + x * 0.52, 0.75, 0, Math.PI * 2), e.fill()) : i.kind === "override" ? (e.beginPath(), e.moveTo(f, b - x), e.lineTo(f + x, b), e.lineTo(f, b + x), e.lineTo(f - x, b), e.closePath(), e.stroke(), e.beginPath(), e.arc(f, b, 1.25, 0, Math.PI * 2), e.fill()) : i.kind === "link" ? (e.beginPath(), e.arc(f - x * 0.38, b, x * 0.56, 0, Math.PI * 2), e.stroke(), e.beginPath(), e.arc(f + x * 0.38, b, x * 0.56, 0, Math.PI * 2), e.stroke()) : (e.beginPath(), gi(e, f - x, b - x * 0.86, x * 2, x * 1.72, 2), e.stroke(), e.beginPath(), e.moveTo(f - x * 0.48, b - x * 0.34), e.lineTo(f + x * 0.48, b - x * 0.34), e.moveTo(f - x * 0.48, b + x * 0.16), e.lineTo(f + x * 0.22, b + x * 0.16), e.stroke()), i.count > 1) {
    const E = Fs(i.count);
    e.font = `600 9px ${c.fontFamily}`, e.textAlign = "left", e.textBaseline = "middle", e.fillText(E, d + u.markerSize + 1, b + 0.5);
  }
  e.restore();
}
const Bs = {
  light: "rgba(24, 24, 27, 0.03)",
  dark: "rgba(0, 0, 0, 0.22)"
};
function Fc(e, t) {
  return e !== void 0 ? e ?? null : t ?? null;
}
function _c(e) {
  return !(!e.focusMode || e.focusRow == null || e.row === e.focusRow || e.highlighted || e.priority);
}
function qc(e = "light") {
  return Bs[e];
}
const Ks = {
  validation: "Validation",
  override: "Override",
  link: "Link",
  note: "Note"
};
function js(e) {
  return e === "error" ? "text-[color:var(--ui-danger-text)]" : e === "warning" ? "text-[color:var(--ui-warning-text,var(--ui-text-strong))]" : "text-[color:var(--ui-text-muted)]";
}
function Ws({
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
  return e === "validation" ? /* @__PURE__ */ O("svg", { ...r, children: [
    t === "error" ? /* @__PURE__ */ a("circle", { cx: "12", cy: "12", r: "8.5" }) : /* @__PURE__ */ a("path", { d: "M12 4 20.5 19H3.5Z" }),
    /* @__PURE__ */ a("path", { d: "M12 8.2v4.4" }),
    /* @__PURE__ */ a("path", { d: "M12 15.7h.01" })
  ] }) : e === "override" ? /* @__PURE__ */ O("svg", { ...r, children: [
    /* @__PURE__ */ a("path", { d: "M12 3.5 20.5 12 12 20.5 3.5 12Z" }),
    /* @__PURE__ */ a("path", { d: "M12 12h.01" })
  ] }) : e === "link" ? /* @__PURE__ */ O("svg", { ...r, children: [
    /* @__PURE__ */ a("circle", { cx: "9", cy: "12", r: "4.2" }),
    /* @__PURE__ */ a("circle", { cx: "15", cy: "12", r: "4.2" })
  ] }) : /* @__PURE__ */ O("svg", { ...r, children: [
    /* @__PURE__ */ a("rect", { x: "4", y: "5", width: "16", height: "12", rx: "2" }),
    /* @__PURE__ */ a("path", { d: "M7.5 9h9M7.5 12.5h6" })
  ] });
}
function Bc({
  annotations: e,
  summary: t,
  compact: n = !1,
  className: r = "",
  testId: i
}) {
  const s = Be(() => t ?? Os(e), [t, e]);
  return s.items.length === 0 ? null : /* @__PURE__ */ a(
    "ul",
    {
      "data-glide-annotation-summary": "",
      "data-testid": i,
      "aria-label": s.text,
      className: `flex min-w-0 flex-col ${n ? "gap-1" : "gap-1.5"} ${r}`,
      children: s.items.map((c, u) => /* @__PURE__ */ O(
        "li",
        {
          "data-annotation-kind": c.kind,
          "data-annotation-severity": c.severity,
          className: "flex min-w-0 items-start gap-1.5",
          children: [
            /* @__PURE__ */ a("span", { className: `mt-[1px] shrink-0 ${js(c.severity)}`, children: /* @__PURE__ */ a(Ws, { kind: c.kind, severity: c.severity, size: n ? 13 : 14 }) }),
            /* @__PURE__ */ O("span", { className: "min-w-0 flex-1", children: [
              /* @__PURE__ */ O("span", { className: `flex flex-wrap items-baseline gap-x-1.5 gap-y-0 ${n ? "text-[11px]" : "text-xs"}`, children: [
                /* @__PURE__ */ a("span", { className: "shrink-0 text-[10px] font-medium uppercase tracking-wide text-[color:var(--ui-text-faint)]", children: Ks[c.kind] ?? c.kind }),
                /* @__PURE__ */ a("span", { className: "min-w-0 break-words font-medium leading-snug text-[color:var(--ui-text-strong)]", children: c.label }),
                c.count > 1 && /* @__PURE__ */ O(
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
              c.detail && /* @__PURE__ */ a("span", { className: "mt-0.5 block break-words text-[11px] leading-4 text-[color:var(--ui-text-muted)]", children: c.detail })
            ] })
          ]
        },
        `${c.kind}:${c.severity}:${c.label}:${u}`
      ))
    }
  );
}
function Kc({
  open: e,
  anchorRect: t,
  anchorRef: n,
  label: r,
  interactive: i = !1,
  onClose: s,
  children: c,
  dataAttr: u = "data-glide-peek",
  panelRef: p,
  role: y,
  testId: d,
  mode: m
}) {
  const [l, h] = te(null), f = w(null), b = p ?? f, x = w(null), E = hr(), Z = fr() ?? (E == null ? void 0 : E.body) ?? null, L = gn(), re = t ? `${t.left},${t.top},${t.width},${t.height}` : "", R = Be(
    () => ({ current: t }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [re]
  );
  R.current = t, se(() => {
    e || h(null);
  }, [e]), Hr({
    anchorRef: n,
    panelRef: b,
    open: e,
    anchorRectRef: R,
    gap: 6,
    maxHeight: 320,
    minHeight: 40,
    onPosition: h
  });
  const J = Wn({
    visible: e,
    anchor: () => t,
    ref: b,
    cloneOnUnmount: !1
  });
  if (se(() => {
    if (!e || !i) return;
    const j = requestAnimationFrame(() => {
      var _;
      return (_ = x.current) == null ? void 0 : _.focus();
    });
    return () => cancelAnimationFrame(j);
  }, [e, i]), !e || !t || !Z) return null;
  const V = y ?? (i ? "region" : "tooltip"), D = Math.min(360, Math.max(180, t.width));
  return ki(
    /* @__PURE__ */ O(
      "div",
      {
        ref: J,
        "data-mode": m ?? (L == null ? void 0 : L.mode),
        "data-accent": L == null ? void 0 : L.accent,
        "data-surface": L == null ? void 0 : L.surface,
        "data-context": L == null ? void 0 : L.context,
        "data-testid": d,
        [u]: "",
        role: V,
        "aria-label": r,
        style: {
          position: "fixed",
          top: (l == null ? void 0 : l.top) ?? 0,
          left: Math.max(8, (l == null ? void 0 : l.left) ?? 8),
          width: "max-content",
          minWidth: Math.min(D, 320),
          maxWidth: "min(360px, calc(100vw - 16px))",
          maxHeight: (l == null ? void 0 : l.maxH) ?? 320,
          zIndex: 10001,
          pointerEvents: i ? "auto" : "none",
          visibility: l != null && l.ready ? "visible" : "hidden"
        },
        className: "click-outside-ignore flex flex-col overflow-hidden rounded-lg border border-[color:var(--ui-border)] bg-[var(--ui-panel-bg)] text-[color:var(--ui-text)] shadow-2xl",
        onPointerDown: (j) => j.stopPropagation(),
        onMouseDown: (j) => {
          i && j.preventDefault(), j.stopPropagation();
        },
        onClick: (j) => j.stopPropagation(),
        children: [
          i && /* @__PURE__ */ O("div", { className: "flex shrink-0 items-center justify-between gap-2 border-b border-[color:var(--ui-border)] px-2.5 py-1.5", children: [
            /* @__PURE__ */ a("span", { className: "min-w-0 truncate text-[11px] font-semibold text-[color:var(--ui-text-strong)]", children: r }),
            /* @__PURE__ */ a(
              "button",
              {
                ref: x,
                type: "button",
                "aria-label": "Close preview",
                "data-glide-peek-close": "",
                onClick: () => s == null ? void 0 : s(),
                className: "inline-flex h-6 w-6 shrink-0 items-center justify-center rounded text-[color:var(--ui-text-muted)] transition-colors hover:bg-[var(--ui-card-hover)] hover:text-[color:var(--ui-text-strong)] active:bg-[var(--ui-card-hover)] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[color:var(--ui-accent-solid)]",
                children: /* @__PURE__ */ a("svg", { width: "13", height: "13", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", "aria-hidden": "true", children: /* @__PURE__ */ a("path", { d: "M6 6l12 12M18 6 6 18" }) })
              }
            )
          ] }),
          /* @__PURE__ */ a("div", { className: "scrollbar-custom min-h-0 flex-1 overflow-y-auto px-2.5 py-2", children: c })
        ]
      }
    ),
    Z
  );
}
function ar(e = "md") {
  const t = it && Si() > 0;
  return e === "sm" ? `${t ? "px-3 py-2 text-sm" : "px-2 py-1.5 text-xs"} ui-input ui-touch-editable` : `${t ? "px-4 py-3 text-sm" : "px-3 py-1.5 text-xs"} ui-input ui-touch-editable`;
}
const Gs = "max(16px, 1rem)";
function jc(e = "md") {
  const t = e === "sm" ? On({ px: 8, py: 6, fs: 12 }, { px: 12, py: 8, fs: 14 }) : On({ px: 10, py: 5, fs: 12 }, { px: 14, py: 9, fs: 14 });
  return it ? { ...t, fontSize: Gs } : t;
}
const Ys = "a[href], area[href], button, input, select, textarea, [tabindex]";
function vi(e) {
  const t = e.ownerDocument.defaultView;
  if (!t || !(e instanceof t.HTMLElement) || e.matches(":disabled") || e.getAttribute("aria-disabled") === "true" || e.closest("[inert]") || e.hidden) return !1;
  const n = e.getAttribute("tabindex");
  if (n !== null && Number(n) < 0) return !1;
  const r = t.getComputedStyle(e);
  return r.display === "none" || r.visibility === "hidden" ? !1 : e.getClientRects().length > 0;
}
function Zi(e) {
  if (!e) return !0;
  const t = e.ownerDocument, n = t.activeElement;
  return !n || n === t.body || n === t.documentElement ? !0 : e.contains(n);
}
function eo(e, t) {
  if (t && vi(t)) {
    t.focus();
    return;
  }
  const n = e == null ? void 0 : e.firstElementChild;
  if (n) {
    for (const r of n.querySelectorAll(Ys))
      if (vi(r)) {
        r.focus();
        return;
      }
  }
}
function Qr({
  expanded: e,
  collapsedWidth: t,
  expandedWidth: n,
  trigger: r,
  field: i,
  rootRef: s,
  shrink: c = !1,
  stretch: u = !1,
  className: p = "",
  style: y,
  ...d
}) {
  const m = w(null), l = w(null), [h, f] = te(null), b = (R) => {
    m.current = R, typeof s == "function" ? s(R) : s && (s.current = R);
  };
  Ve(() => {
    if (e) return;
    const R = m.current;
    if (!R || (l.current = R.getBoundingClientRect().width, typeof ResizeObserver > "u")) return;
    const J = new ResizeObserver(() => {
      l.current = R.getBoundingClientRect().width;
    });
    return J.observe(R), () => J.disconnect();
  }, [e]), Ve(() => {
    if (!e || t !== "auto") {
      f(null);
      return;
    }
    f(l.current);
    const R = requestAnimationFrame(() => f(null));
    return () => cancelAnimationFrame(R);
  }, [e, t]);
  const [x, E] = te(!1), [I, Z] = te(null), L = w(!1);
  Ve(() => {
    if (e) {
      L.current = !0, E(!1), Z(null);
      return;
    }
    if (!L.current || t !== "auto") return;
    L.current = !1, E(!0);
    let R = 0, J = 0;
    return (() => {
      var _;
      const D = (_ = m.current) == null ? void 0 : _.firstElementChild, j = (D == null ? void 0 : D.getBoundingClientRect().width) ?? 0;
      j > 0 ? (R = requestAnimationFrame(() => Z(j)), J = window.setTimeout(() => {
        E(!1), Z(null);
      }, jt + 30)) : E(!1);
    })(), () => {
      cancelAnimationFrame(R), window.clearTimeout(J);
    };
  }, [e, t]);
  const re = e ? h ?? n : x ? I ?? n : t === "auto" ? "auto" : t;
  return /* @__PURE__ */ O(
    "div",
    {
      ...d,
      ref: b,
      className: `relative ${u ? "flex" : "inline-flex"} ${c ? "shrink-0" : ""} ${p}`,
      style: {
        ...y,
        width: u ? "100%" : re,
        transition: "width 220ms cubic-bezier(0.32, 0.72, 0, 1)"
      },
      children: [
        /* @__PURE__ */ a(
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
            children: i
          }
        )
      ]
    }
  );
}
function Us(e) {
  return !(e.disabled || e.tone === "create" || e.checkable === !1);
}
function Xs(e, t) {
  if (t)
    try {
      const n = t(e);
      return !n || typeof n.label != "string" || !n.label.trim() || typeof n.open != "function" ? void 0 : n;
    } catch {
      return;
    }
}
function Vs(e, t, n = !1) {
  const r = t.trim();
  return r ? e ? e.endsWith(", ") ? `${e}${r}` : e.endsWith(",") ? `${e} ${r}` : `${e}${n ? ", " : ""}${r}` : r : e;
}
function Qs(e) {
  return e.split(",").map((t) => t.trim().toLowerCase()).filter(Boolean);
}
function Js(e, t, n) {
  if (n.length === 0) return { matched: !1 };
  const r = e.label.toLowerCase(), i = (e.detail || "").toLowerCase(), s = ((t == null ? void 0 : t.label) || "").toLowerCase(), c = e.fields || [], u = [
    r,
    i,
    s,
    e.keywords || "",
    ...c.map((p) => p.value.toLowerCase())
  ].join(`
`);
  if (!n.every((p) => u.includes(p))) return { matched: !1 };
  if (n.every((p) => r.includes(p) || s.includes(p))) return { matched: !0 };
  for (const p of n) {
    const y = c.find((d) => d.value.toLowerCase().includes(p));
    if (y) {
      const d = y.value.trim();
      return { matched: !0, detail: `${y.label}: ${d.length > 48 ? `${d.slice(0, 47)}…` : d}` };
    }
    if (i.includes(p)) return { matched: !0, detail: e.detail };
  }
  return { matched: !0 };
}
function to(e, t, n) {
  const r = Qs(n), i = r.length > 0, s = new Map(t.map((y) => [y.key, y])), c = [];
  for (const y of e) {
    const { matched: d, detail: m } = Js(y, y.group ? s.get(y.group) : void 0, r);
    d && c.push({ item: y, detail: m });
  }
  const u = new Set(c.map((y) => y.item.group).filter(Boolean)), p = i ? t.filter((y) => u.has(y.key) || y.label.toLowerCase().includes(n.trim().toLowerCase())) : t;
  return { hits: c, visibleGroups: p, hasQuery: i };
}
function Zs(e) {
  var d;
  const { hits: t, visibleGroups: n, hasQuery: r } = to(e.items, e.groups, e.query), i = [];
  e.query.trim();
  const s = e.items.filter((m) => m.pinned), c = e.items.filter((m) => !m.pinned), u = t.filter((m) => m.item.pinned), p = t.filter((m) => !m.item.pinned);
  if (!r) {
    for (const m of s) i.push({ kind: "item", hit: { item: m } });
    if (e.browseAll) {
      for (const m of c) i.push({ kind: "item", hit: { item: m } });
      return i;
    }
    if (e.browseGroups !== !1)
      for (const m of n) {
        i.push({ kind: "group", group: m });
        const l = ((d = e.expandedGroups) == null ? void 0 : d.has(m.key)) ?? !1;
        if (e.includeGroupItems)
          for (const h of c)
            h.group === m.key && i.push({ kind: "item", hit: { item: h }, hidden: !l });
        else if (l)
          for (const h of c)
            h.group === m.key && i.push({ kind: "item", hit: { item: h } });
      }
    return i;
  }
  for (const m of u) i.push({ kind: "item", hit: m });
  const y = /* @__PURE__ */ new Set();
  for (const m of n) {
    i.push({ kind: "group", group: m }), y.add(m.key);
    for (const l of p)
      l.item.group === m.key && i.push({ kind: "item", hit: l });
  }
  for (const m of p)
    (!m.item.group || !y.has(m.item.group)) && i.push({ kind: "item", hit: m });
  return i.length === 0 && (i.push({ kind: "empty" }), (e.emptyActionLabels || []).forEach((m, l) => {
    i.push({ kind: "action", label: m, actionIndex: l });
  })), i;
}
const ec = Jt.forwardRef(function({ itemId: t, label: n, box: r, iconSize: i, tabIndex: s, style: c, buttonRef: u, onActivate: p, onEscape: y, onTab: d }, m) {
  const l = mr(() => {
  }, !1), h = W((f) => {
    u == null || u(f), typeof m == "function" ? m(f) : m && (m.current = f);
  }, [u, m]);
  return /* @__PURE__ */ a(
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
      style: { width: r, height: r, ...c },
      onMouseDown: (f) => {
        f.preventDefault(), f.stopPropagation();
      },
      onPointerDown: (f) => {
        f.stopPropagation(), l.onPointerDown(f);
      },
      onPointerUp: (f) => {
        f.stopPropagation(), l.onPointerUp(f);
      },
      onPointerCancel: (f) => {
        f.stopPropagation(), l.onPointerCancel();
      },
      onClick: (f) => {
        f.preventDefault(), f.stopPropagation(), l.onClick(f), !l.takeGhost() && p();
      },
      onKeyDown: (f) => {
        f.key === "Escape" ? (f.preventDefault(), f.stopPropagation(), y()) : f.key === "Tab" && (f.preventDefault(), f.stopPropagation(), d(f.shiftKey));
      },
      children: /* @__PURE__ */ a(vo, { size: i, "aria-hidden": "true" })
    }
  );
});
function tc({
  items: e,
  groups: t = [],
  mode: n = "expandable",
  triggerLabel: r = "Search",
  triggerIcon: i,
  leadingIcon: s,
  triggerVariant: c = "primary",
  triggerClassName: u,
  placeholder: p = "Search…",
  query: y,
  onQueryChange: d,
  onSelect: m,
  onSelectGroup: l,
  onClose: h,
  closeOnSelect: f = !0,
  openOnFocus: b = !0,
  expandableGroups: x = !1,
  browseExpanded: E = !1,
  groupExpandMode: I = "multiple",
  browseAll: Z = !1,
  selectedId: L,
  autoFocus: re = !0,
  collapsedWidth: R = 128,
  expandedWidth: J = 288,
  panelWidth: V,
  panelMinWidth: D,
  keepAllRows: j = !1,
  maxMenuHeight: _ = 420,
  theme: q = "light",
  morph: ue = !0,
  emptyTitle: ae,
  emptyHint: pe,
  renderEmpty: ke,
  emptyActions: he,
  leadingActions: fe,
  hideLeadingOnEmpty: ie = !1,
  footerActions: G,
  fieldActions: Se,
  multiple: k,
  open: Ie,
  onOpenChange: Ee,
  hideTrigger: ce = !1,
  anchorRef: ve,
  portalTarget: je,
  renderTrigger: et,
  renderItem: Qe,
  editRecord: $,
  onEditPendingChange: U,
  onEditExitTab: A,
  highlightOnOpen: ee = !0,
  ref: le
}) {
  const Pe = y !== void 0, ge = xi(), [ut, ze] = te(""), Y = Pe ? y : ut, He = W((o) => {
    Pe || ze(o), d == null || d(o);
  }, [Pe, d]), N = Ie !== void 0, [z, Q] = te(!1), B = N ? Ie : z, F = W((o) => {
    N || Q(o), Ee == null || Ee(o);
  }, [N, Ee]), [me, ct] = te(n === "inline"), lt = Be(() => t.map((o) => o.key).join("\0"), [t]), Oe = Be(() => new Set(lt ? lt.split("\0") : []), [lt]), [at, Mt] = te(() => E ? Oe : /* @__PURE__ */ new Set()), [St, gt] = te(!1), [xe, tn] = te(0), Wt = w(0), At = w(!1), $t = w(null), vt = w(null), Ae = W((o, g = "keyboard") => {
    const T = g === "pointer";
    Wt.current === o && At.current === T || (Wt.current = o, At.current = T, tn(o));
  }, []), Nt = W((o, g) => {
    vr(g.nativeEvent) && Ae(o, "pointer");
  }, [Ae]), Re = w(null), Dt = w(null), nn = w(null), Ye = w(null), Rt = w(null), Tt = w(0), S = hr();
  gr(S);
  const M = fr(), X = jr(), Ne = Kr(), Xe = xs(), Je = Ui(), ye = Lr(), Fe = mt(), Ze = it ? Math.max(32, de(32, 44, Fe)) : 20, dt = it ? Math.max(16, de(16, 20, Fe)) : 14, xt = 8 + (((Se == null ? void 0 : Se.length) || 0) + (Y ? 1 : 0)) * (ye.box + 2), [We, Pt] = te({ top: 0, left: 0, maxH: 288, ready: !1 }), [Gn, yr] = te(0), wr = ce && V == null;
  Hr({
    anchorRef: ve ?? Re,
    panelRef: Ye,
    open: B && (!wr || Gn > 0),
    maxHeight: _,
    anchorRectRef: Rt,
    onPosition: (o) => Pt({ top: o.top, left: o.left, maxH: o.maxH, ready: o.ready })
  }), Ve(() => {
    const o = (ve == null ? void 0 : ve.current) ?? Re.current;
    !B || !o || yr(o.getBoundingClientRect().width);
  }, [B, me, ve]);
  const [vn, En] = te(!1);
  se(() => {
    B && En(!0);
  }, [B]);
  const Yn = Wn({
    visible: B,
    morph: ue,
    anchor: () => {
      var o;
      return ((o = (ve == null ? void 0 : ve.current) ?? Re.current) == null ? void 0 : o.getBoundingClientRect()) ?? null;
    },
    ref: Ye,
    cloneOnUnmount: !0,
    onClosed: () => En(!1)
  });
  se(() => {
    var g;
    if (!vn) return;
    const o = (g = Ye.current) == null ? void 0 : g.querySelector("[data-search-scroller]");
    if (o)
      return Or(o);
  }, [vn]);
  const dn = (he || []).map(
    (o) => typeof o.label == "function" ? o.label(Y) : o.label
  ), Ce = Be(
    () => Zs({
      items: e,
      groups: t,
      /* show-all mode: the query only moves the highlight, every option stays
         in the list (the old I/E + D/N autocomplete contract). */
      query: j ? "" : Y,
      browseGroups: b || E || x,
      browseAll: Z,
      expandedGroups: at,
      emptyActionLabels: dn
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [e, t, Y, j, b, E, x, Z, at, dn.join("\0")]
  ), _t = Be(
    () => (fe || []).map((o, g) => ({
      kind: "action",
      label: typeof o.label == "function" ? o.label(Y) : o.label,
      actionIndex: g,
      source: "leading"
    })),
    [fe, Y]
  ), rn = Be(
    () => (G || []).map((o, g) => ({
      kind: "action",
      label: typeof o.label == "function" ? o.label(Y) : o.label,
      actionIndex: g,
      source: "footer"
    })),
    [G, Y]
  ), Gt = Ce.some((o) => o.kind === "empty"), ft = _t.length > 0 && !(ie && Gt), tt = ft ? _t.length : 0, bt = Be(
    () => [...ft ? _t : [], ...Ce, ...rn],
    [ft, _t, Ce, rn]
  ), yt = !!l || x && !Y.trim(), ht = Be(
    () => bt.map((o, g) => ({ row: o, index: g })).filter((o) => !(o.row.kind === "empty" || o.row.kind === "item" && o.row.hidden || o.row.kind === "group" && !yt)),
    [bt, yt]
  ), fn = (x || E) && !Y.trim(), Cn = B && xe >= 0 && ht.some((o) => o.index === xe) ? `${ge}-opt-${xe}` : void 0, Ge = !!k, bn = Be(
    () => e.filter((o) => o.checkable !== !1).map((o) => o.id),
    [e]
  ), In = Be(() => Y.trim() ? to(e, t, Y).hits.filter((o) => o.item.checkable !== !1).map((o) => o.item.id) : bn, [e, t, Y, bn]), on = Be(() => new Set(In), [In]), xr = Be(() => {
    const o = new Set((k == null ? void 0 : k.disabledIds) ?? []);
    for (const g of e) g.disabled && o.add(g.id);
    return Array.from(o);
  }, [e, k == null ? void 0 : k.disabledIds]), we = _i({
    mode: (k == null ? void 0 : k.mode) ?? "draft",
    selectedIds: (k == null ? void 0 : k.selectedIds) ?? Bi,
    itemIds: bn,
    visibleIds: In,
    max: k == null ? void 0 : k.max,
    disabledIds: xr,
    indicator: k == null ? void 0 : k.indicator,
    onCommit: k == null ? void 0 : k.onCommit,
    onDraftChange: k == null ? void 0 : k.onDraftChange,
    onToggle: k == null ? void 0 : k.onToggle
  }), Pn = w(we.reset);
  Pn.current = we.reset;
  const Ln = typeof (k == null ? void 0 : k.commitLabel) == "function" ? k.commitLabel(we.count) : (k == null ? void 0 : k.commitLabel) ?? `Select ${we.count}`, [pt, Un] = te(null), wt = w(null), Mn = w(!0), zt = w(U);
  zt.current = U, se(() => (Mn.current = !0, () => {
    var o;
    Mn.current = !1, wt.current && (wt.current = null, (o = zt.current) == null || o.call(zt, !1));
  }), []);
  const An = w(/* @__PURE__ */ new Map()), Xn = w(null), [Rn, kt] = te({}), [qt, Vn] = te(null), yn = Be(
    () => new Set((k == null ? void 0 : k.disabledIds) ?? []),
    [k == null ? void 0 : k.disabledIds]
  ), Yt = W((o) => !!o.disabled || Ge && yn.has(o.id), [Ge, yn]), Et = W((o) => {
    if (!o || o.kind !== "item" || o.hidden) return null;
    const g = o.hit.item;
    if (!Us(g) || Yt(g)) return null;
    const T = Xs(g, $);
    return T ? { item: g, action: T } : null;
  }, [$, Yt]), sn = Be(() => {
    if (!$ || pt) return [];
    const o = [];
    return Ce.forEach((g, T) => {
      const P = Et(g);
      P && o.push({ item: P.item, rowIndex: tt + T, action: P.action });
    }), o;
  }, [$, pt, Ce, tt, Et]), zn = Be(
    () => it ? sn : sn.filter((o) => o.rowIndex === xe),
    [sn, xe]
  ), cn = W(() => {
    const o = Ye.current;
    if (!o) return;
    const g = o.getBoundingClientRect(), T = o.querySelector("[data-search-scroller]"), P = (T == null ? void 0 : T.getBoundingClientRect()) ?? g;
    let H = P.top;
    for (const Me of o.querySelectorAll("[data-sticky-header]"))
      for (const qe of Array.from(Me.children)) {
        const rt = qe.getBoundingClientRect();
        rt.height > 0 && rt.top <= P.top + 1 && rt.bottom > H && rt.bottom < P.bottom && (H = Math.min(rt.bottom, P.bottom));
      }
    const ne = {
      top: Math.round(Math.max(0, H - g.top)),
      right: Math.round(Math.max(0, g.right - P.right)),
      bottom: Math.round(Math.max(0, g.bottom - P.bottom)),
      left: Math.round(Math.max(0, P.left - g.left))
    };
    Vn((Me) => JSON.stringify(Me) === JSON.stringify(ne) ? Me : ne);
    const Le = new Set(zn.map((Me) => Me.item.id)), Te = {};
    for (const Me of sn) {
      if (!Le.has(Me.item.id)) continue;
      const qe = o.querySelector(`[data-search-row="${Me.rowIndex}"]`);
      if (!qe) continue;
      const rt = qe.querySelector("[data-search-edit-slot]"), ot = qe.getBoundingClientRect(), Vt = rt ? rt.getBoundingClientRect() : null, Ht = Vt ?? {
        top: ot.top + (ot.height - Ze) / 2,
        bottom: ot.top + (ot.height + Ze) / 2,
        left: ot.right - Ze - 4,
        width: Ze,
        height: Ze
      };
      Ht.bottom <= H || Ht.top >= P.bottom || (Te[Me.item.id] = {
        top: Math.round(Ht.top - g.top),
        left: Math.round(Ht.left - g.left),
        width: Math.round(Vt ? Ht.width : Ze),
        height: Math.round(Vt ? Ht.height : Ze)
      });
    }
    kt((Me) => JSON.stringify(Me) === JSON.stringify(Te) ? Me : Te);
  }, [sn, zn, Ze]);
  Ve(() => {
    !B || pt || !$ || cn();
  }, [B, pt, $, cn, Ce, at, xe, Y, We.ready, We.left, We.top, e, we.count]), se(() => {
    var H, ne;
    if (!B || pt || !$) return;
    const o = (H = Ye.current) == null ? void 0 : H.querySelector("[data-search-scroller]");
    if (!o) return;
    let g = 0;
    const T = () => {
      g || (g = requestAnimationFrame(() => {
        g = 0, cn();
      }));
    };
    o.addEventListener("scroll", T, { passive: !0 }), window.addEventListener("resize", T);
    let P = null;
    if (typeof ResizeObserver < "u") {
      P = new ResizeObserver(T), P.observe(o);
      for (const Le of ((ne = Ye.current) == null ? void 0 : ne.querySelectorAll("[data-search-group-items]")) ?? [])
        P.observe(Le);
    }
    return () => {
      o.removeEventListener("scroll", T), window.removeEventListener("resize", T), P == null || P.disconnect(), g && cancelAnimationFrame(g);
    };
  }, [B, pt, $, cn, at]);
  const hn = W(() => {
    const o = (ve == null ? void 0 : ve.current) ?? Re.current;
    if (!o) return null;
    const g = [];
    Dt.current && g.push(Dt.current), g.push(...Array.from(o.querySelectorAll("[data-search-input], input, textarea, [data-search-trigger]")));
    for (const T of g) {
      if (!T.isConnected || T.getAttribute("tabindex") === "-1" || T.closest('[inert], [hidden], [aria-hidden="true"]')) continue;
      const P = T.ownerDocument.defaultView;
      if (P) {
        const H = P.getComputedStyle(T);
        if (H.display === "none" || H.visibility === "hidden") continue;
      }
      return T;
    }
    return null;
  }, [ve]), Ut = W(() => {
    var o;
    (o = hn()) == null || o.focus({ preventScroll: !0 });
  }, [hn]), v = W((o) => {
    var Le;
    if (wt.current) return;
    const g = Ce.find((Te) => Te.kind === "item" && !Te.hidden && Te.hit.item.id === o), T = Et(g);
    if (!T) return;
    const { item: P, action: H } = T;
    wt.current = o, Un(o), (Le = zt.current) == null || Le.call(zt, !0);
    let ne;
    try {
      ne = Promise.resolve(H.open());
    } catch {
      ne = Promise.resolve("unavailable");
    }
    ne.catch(() => "unavailable").then(() => {
      var ot, Vt, Ht;
      if (!Mn.current) return;
      wt.current = null, Un(null), (ot = zt.current) == null || ot.call(zt, !1);
      const Te = ((Vt = (ve == null ? void 0 : ve.current) ?? Re.current) == null ? void 0 : Vt.ownerDocument) ?? document, Me = Te.activeElement, qe = Me instanceof Element ? Me : null;
      (!qe || qe === Te.body || qe === Te.documentElement || !!((Ht = qe.closest) != null && Ht.call(qe, '[role="dialog"], [data-search-panel], [data-search-edit-layer]'))) && Ut();
    });
  }, [Ce, Et, Ut, ve]), C = W((o) => {
    const g = An.current.get(o);
    return !g || !g.isConnected ? !1 : (g.focus({ preventScroll: !0 }), !0);
  }, []), K = W(() => {
    Ut();
  }, [Ut]), be = W((o) => {
    if (A) {
      A(o);
      return;
    }
    const g = hn();
    if (g) {
      const T = qn(g), P = o ? T.prev[0] : T.next[0];
      P ? P.focus() : g.blur();
    }
  }, [A, hn]), oe = W((o = !0) => {
    var g;
    wt.current || (F(!1), n === "expandable" && ((g = Dt.current) == null || g.blur(), ct(!1), o && requestAnimationFrame(() => {
      Zi(Re.current) && eo(Re.current, nn.current);
    })), N || He(""), Ae(0), Mt(E ? Oe : /* @__PURE__ */ new Set()), h == null || h());
  }, [n, h, He, E, Oe, N, F]);
  se(() => {
    if (Y.trim() || !E) {
      Mt((o) => o.size ? /* @__PURE__ */ new Set() : o);
      return;
    }
    Mt((o) => o.size === Oe.size && [...Oe].every((g) => o.has(g)) ? o : Oe);
  }, [Y, E, Oe]);
  const $e = w(!1), _e = w(!1);
  Ve(() => {
    if (!B) {
      $e.current = !1, _e.current = !1, gt(!1), E || Mt((H) => H.size ? /* @__PURE__ */ new Set() : H);
      return;
    }
    if ($e.current || !x || Y.trim()) return;
    const o = L ? [L] : [...(k == null ? void 0 : k.selectedIds) ?? []], g = new Set(o), T = g.size ? t.filter((H) => e.some((ne) => ne.group === H.key && g.has(ne.id))).map((H) => H.key) : [];
    if (T.length === 0) {
      $e.current = !0;
      return;
    }
    const P = I === "single" ? T.slice(0, 1) : T;
    if (!P.every((H) => at.has(H))) {
      _e.current = !0, gt(!0), Mt(new Set(P));
      return;
    }
    if (ee && L) {
      const H = bt.findIndex((ne) => ne.kind === "item" && ne.hit.item.id === L);
      H >= 0 && Ae(H);
    }
    $e.current = !0;
  }, [B, x, Y, t, e, L, k == null ? void 0 : k.selectedIds, I, at, bt, ee, Ae, E]);
  const De = W((o) => {
    Mt((g) => {
      const T = new Set(g);
      return T.has(o) ? T.delete(o) : (I === "single" && T.clear(), T.add(o)), T;
    });
  }, [I]), nt = W(() => {
    var g;
    if (B) {
      (g = Dt.current) == null || g.focus();
      return;
    }
    if (Pn.current(), n === "expandable" && !me) {
      const T = Re.current;
      if (T) {
        const P = T.style.transition, H = T.style.width;
        T.style.transition = "none", T.style.width = `${J}px`;
        const ne = T.getBoundingClientRect();
        Rt.current = { left: ne.left, top: ne.top, width: ne.width, height: ne.height }, T.style.width = H, T.offsetWidth, T.style.transition = P, window.clearTimeout(Tt.current), Tt.current = window.setTimeout(() => {
          Rt.current = null;
        }, jt + 80);
      }
    }
    ct(!0), F(!0);
    const o = L ? Ce.findIndex((T) => T.kind === "item" && T.hit.item.id === L) : -1;
    Ae(o >= 0 ? tt + o : ee ? tt : -1);
  }, [B, n, me, J, tt, Ce, L, ee]);
  se(() => () => {
    window.clearTimeout(Tt.current), Rt.current = null;
  }, []), se(() => {
    B || ($t.current = null), vt.current = null;
  }, [B, Y]), Ve(() => {
    var o;
    n !== "expandable" || !me || !B || !re || (o = Dt.current) == null || o.focus({ preventScroll: !0 });
  }, [n, me, B, re]);
  const Ct = w(oe);
  Ct.current = oe;
  const Lt = B && !ce && (n === "inline" || me);
  se(() => {
    var P;
    if (!Lt) return;
    const o = ((P = Re.current) == null ? void 0 : P.ownerDocument) ?? document, g = o.defaultView;
    if (!g) return;
    const T = (H) => {
      if (H.key !== "Escape" || H.defaultPrevented || wt.current) return;
      const ne = H.target, Le = o.activeElement, Te = (qe) => {
        var rt, ot;
        return !!qe && (qe instanceof Element || qe.nodeType === 1) && (((rt = qe.closest) == null ? void 0 : rt.call(qe, "[data-search-edit]")) || ((ot = Xn.current) == null ? void 0 : ot.contains(qe)));
      };
      if (Te(Le) || Te(ne)) return;
      const Me = (qe) => {
        var rt, ot;
        return !!qe && (((rt = Re.current) == null ? void 0 : rt.contains(qe)) || ((ot = Ye.current) == null ? void 0 : ot.contains(qe)));
      };
      !Me(Le) && !Me(ne) || (H.preventDefault(), H.stopImmediatePropagation(), Ct.current());
    };
    return g.addEventListener("keydown", T, !0), () => g.removeEventListener("keydown", T, !0);
  }, [Lt]), se(() => {
    var T;
    if (!B) return;
    const o = ((T = Re.current) == null ? void 0 : T.ownerDocument) ?? S;
    if (!o) return;
    const g = (P) => {
      var ne, Le, Te, Me;
      if (wt.current) return;
      const H = ((ne = P.composedPath) == null ? void 0 : ne.call(P)[0]) ?? P.target;
      !H || typeof H.nodeType != "number" || (Le = Re.current) != null && Le.contains(H) || (Te = Ye.current) != null && Te.contains(H) || (Me = ve == null ? void 0 : ve.current) != null && Me.contains(H) || oe(!1);
    };
    return o.addEventListener("pointerdown", g, !0), () => o.removeEventListener("pointerdown", g, !0);
  }, [B, oe, S, ve]);
  const Bt = W((o) => {
    var g;
    if (!wt.current && !(o.kind === "item" && Yt(o.hit.item))) {
      if (o.kind === "item" ? $t.current = o.hit.item.id : (o.kind === "group" || o.kind === "action") && ($t.current = null), o.kind === "group") {
        if (Ge) {
          const T = (g = k == null ? void 0 : k.groupToken) == null ? void 0 : g.call(k, o.group.key);
          if (T) {
            we.canToggle(T) && we.toggle(T);
            return;
          }
          const P = e.filter((H) => H.group === o.group.key && H.checkable !== !1 && on.has(H.id) && !we.isDisabled(H.id)).map((H) => H.id);
          P.length && we.toggleGroup(P);
          return;
        }
        l ? (l(o.group), f && oe()) : yt && De(o.group.key);
        return;
      }
      if (o.kind === "item") {
        if (Ge) {
          if (we.canToggle(o.hit.item.id)) {
            const T = ht.findIndex((H) => H.row === o), P = (H) => {
              const ne = ht[H];
              return (ne == null ? void 0 : ne.row.kind) === "item" ? ne.row.hit.item.id : null;
            };
            vt.current = T < 0 ? null : { up: P(T - 1), down: P(T + 1) }, we.toggle(o.hit.item.id), Ae(-1, "keyboard");
          }
          return;
        }
        m(o.hit.item), f && oe();
        return;
      }
      if (o.kind === "action") {
        const T = o.source === "leading" ? fe : o.source === "footer" ? G : he, P = T == null ? void 0 : T[o.actionIndex];
        P && P.onClick(Y), f && oe();
      }
    }
  }, [oe, f, he, G, yt, Yt, e, fe, k, Ge, ht, m, l, Y, we, Ae, De, on]), Xt = (o) => {
    if (ht.length === 0) return;
    const g = vt.current, T = o === 1 ? g == null ? void 0 : g.down : g == null ? void 0 : g.up;
    if (T != null) {
      const Le = ht.find(
        (Te) => Te.row.kind === "item" && Te.row.hit.item.id === T
      );
      if (Le) {
        vt.current = null, Ae(Le.index);
        return;
      }
    }
    let P = xe;
    if (P < 0 && $t.current) {
      const Le = ht.find(
        (Te) => Te.row.kind === "item" && Te.row.hit.item.id === $t.current
      );
      Le && (P = Le.index);
    }
    const H = ht.findIndex((Le) => Le.index === P), ne = H < 0 ? 0 : (H + o + ht.length) % ht.length;
    Ae(ht[ne].index);
  };
  lo(le, () => ({
    moveHighlight: Xt,
    activateHighlighted: () => {
      if (At.current) return !1;
      const o = xe >= 0 ? bt[xe] : void 0;
      return o ? (Bt(o), Ae(-1, "keyboard"), !0) : !1;
    },
    close: oe,
    selectAll: () => {
      Ge && we.setAll(!0);
    },
    setSelection: (o) => {
      we.reset(o);
    },
    editHighlighted: () => {
      if (wt.current) return !1;
      const o = Et(xe >= 0 ? bt[xe] : void 0);
      return o ? (v(o.item.id), !0) : !1;
    },
    focusEditHighlighted: () => {
      const o = Et(xe >= 0 ? bt[xe] : void 0);
      return o ? C(o.item.id) : !1;
    },
    isEditing: () => !!wt.current
  }), [bt, xe, Bt, oe, Et, v, C]);
  const Qn = (o) => {
    if (!wt.current) {
      if ($ && o.key === "F2" && B) {
        if (Kt(o)) return;
        o.preventDefault(), o.stopPropagation();
        const g = Et(xe >= 0 ? bt[xe] : void 0);
        g && C(g.item.id);
        return;
      }
      if ($ && o.key === "Enter" && o.altKey && B) {
        if (Kt(o)) return;
        o.preventDefault(), o.stopPropagation();
        const g = Et(xe >= 0 ? bt[xe] : void 0);
        g && v(g.item.id);
        return;
      }
      if (Ge && (o.metaKey || o.ctrlKey) && o.key.toLowerCase() === "a") {
        o.preventDefault(), o.stopPropagation(), we.setAll(!0);
        return;
      }
      if (o.key === "ArrowDown")
        o.preventDefault(), B ? Xt(1) : nt();
      else if (o.key === "ArrowUp")
        o.preventDefault(), Xt(-1);
      else if ((o.key === "ArrowRight" || o.key === "ArrowLeft") && x && B && !Y.trim()) {
        const g = bt[xe];
        if ((g == null ? void 0 : g.kind) === "group") {
          const T = at.has(g.group.key);
          (o.key === "ArrowRight" || T) && (o.preventDefault(), De(g.group.key));
        } else if ((g == null ? void 0 : g.kind) === "item" && o.key === "ArrowLeft" && g.hit.item.group) {
          o.preventDefault();
          const T = g.hit.item.group;
          at.has(T) && De(T);
          const P = bt.findIndex((H) => H.kind === "group" && H.group.key === T);
          P >= 0 && Ae(P);
        }
      } else if (o.key === "Enter") {
        if (o.preventDefault(), Kt(o)) return;
        const g = bt[xe] ?? bt[0];
        g && Bt(g);
      } else o.key === "Escape" && (o.preventDefault(), oe());
    }
  }, Jr = (o) => {
    wt.current || n === "expandable" && !me || (He(o), B || F(!0));
  };
  se(() => {
    if (j) {
      const g = Y.trim().toLowerCase();
      if (!g) {
        const P = L ? Ce.findIndex((H) => H.kind === "item" && H.hit.item.id === L) : -1;
        Ae(P >= 0 ? tt + P : -1);
        return;
      }
      const T = Ce.findIndex((P) => P.kind === "item" && P.hit.item.label.toLowerCase().includes(g));
      Ae(T >= 0 ? tt + T : -1);
      return;
    }
    if (N) {
      const g = Y.trim().toLowerCase();
      if (!!g && e.some((H) => (
        // Multi pickers ignore the synthetic create row so a typed prefix
        // lights the first real record; single free-text fields keep the
        // create row as the exact "commit what I typed" match.
        (H.tone !== "create" || !Ge) && (H.id.toLowerCase() === g || H.label.toLowerCase() === g)
      ))) {
        Ae(-1);
        return;
      }
      const P = Ce.findIndex((H) => H.kind === "item" && H.hit.item.tone !== "create");
      if (P >= 0) {
        Ae(tt + P);
        return;
      }
    }
    const o = Ce.findIndex((g) => g.kind === "item");
    Ae(o >= 0 ? tt + o : tt);
  }, [Y]), se(() => {
    if (!B || Y.trim()) return;
    const o = L ? Ce.findIndex((g) => g.kind === "item" && g.hit.item.id === L) : -1;
    Ae(o >= 0 ? tt + o : ee ? tt : -1);
  }, [B]), Ve(() => {
    B && Pn.current();
  }, [B]);
  const Zr = (o) => /* @__PURE__ */ O("span", { className: "absolute right-1 top-1/2 -translate-y-1/2 flex items-center gap-0.5", children: [
    Se == null ? void 0 : Se.map((g) => /* @__PURE__ */ a(
      "button",
      {
        type: "button",
        "aria-label": g.label,
        title: g.label,
        tabIndex: me ? 0 : -1,
        onMouseDown: (T) => T.preventDefault(),
        onClick: () => {
          g.onClick(Y, { close: oe }), g.keepOpen || oe();
        },
        style: { width: ye.box, height: ye.box },
        className: "flex items-center justify-center rounded text-zinc-400 hover:text-zinc-700",
        "data-search-field-action": g.key,
        children: /* @__PURE__ */ a(
          "span",
          {
            style: { width: ye.icon, height: ye.icon },
            className: "flex items-center justify-center [&>svg]:w-full [&>svg]:h-full",
            children: g.icon
          }
        )
      },
      g.key
    )),
    Y && /* @__PURE__ */ a(
      "button",
      {
        type: "button",
        "aria-label": "Clear search",
        tabIndex: me ? 0 : -1,
        onMouseDown: (g) => g.preventDefault(),
        onClick: o,
        style: { width: ye.box, height: ye.box },
        className: "ui-icon-btn flex items-center justify-center rounded",
        children: /* @__PURE__ */ a(Kn, { size: ye.icon })
      }
    )
  ] }), ei = i === void 0 ? /* @__PURE__ */ a(rr, { className: "w-3.5 h-3.5" }) : i, ti = s === void 0 ? ei : s, Jn = ti ? /* @__PURE__ */ a(
    "span",
    {
      "data-search-field-icon": !0,
      className: "ui-icon absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none flex items-center justify-center [&>svg]:w-full [&>svg]:h-full",
      style: { width: ye.icon, height: ye.icon },
      children: ti
    }
  ) : null, ro = /* @__PURE__ */ O("div", { className: "relative w-full", children: [
    Jn,
    /* @__PURE__ */ a(
      "input",
      {
        ref: Dt,
        value: Y,
        "data-search-input": !0,
        role: "combobox",
        "aria-expanded": B && !pt,
        "aria-controls": `${ge}-listbox`,
        "aria-activedescendant": pt ? void 0 : Cn,
        "aria-autocomplete": "list",
        "aria-keyshortcuts": $ ? "Alt+Enter F2" : void 0,
        onChange: (o) => Jr(o.target.value),
        onFocus: () => {
          b && nt();
        },
        onClick: () => {
          b && nt();
        },
        onKeyDown: Qn,
        placeholder: p,
        style: { paddingRight: xt },
        className: `${ar("sm")} w-full ${Jn ? "pl-8" : ""}`
      }
    ),
    Zr(() => {
      He(""), B || nt();
    })
  ] }), io = /* @__PURE__ */ O("div", { className: "absolute inset-0", children: [
    Jn,
    /* @__PURE__ */ a(
      "input",
      {
        ref: Dt,
        value: Y,
        "data-search-input": !0,
        role: "combobox",
        "aria-expanded": B && !pt,
        "aria-controls": `${ge}-listbox`,
        "aria-activedescendant": pt ? void 0 : Cn,
        "aria-autocomplete": "list",
        "aria-keyshortcuts": $ ? "Alt+Enter F2" : void 0,
        onChange: (o) => Jr(o.target.value),
        onFocus: () => {
          b && me && nt();
        },
        onClick: () => {
          b && me && nt();
        },
        onKeyDown: Qn,
        placeholder: p,
        tabIndex: me ? 0 : -1,
        style: { paddingRight: xt },
        className: `${ar("sm")} h-full w-full ${Jn ? "pl-8" : ""}`
      }
    ),
    Zr(() => {
      He(""), !B && me && nt();
    })
  ] });
  se(() => {
    if (!B || At.current) return;
    const o = Ye.current;
    ln(
      o == null ? void 0 : o.querySelector(`[data-search-row="${xe}"]`),
      "nearest",
      (o == null ? void 0 : o.querySelector("[data-search-scroller]")) ?? null
    );
  }, [B, xe]);
  const kr = w(Ce);
  kr.current = Ce;
  const ni = w(L);
  ni.current = L;
  const ri = w(k == null ? void 0 : k.selectedIds);
  ri.current = k == null ? void 0 : k.selectedIds, Ve(() => {
    if (!B || !_e.current || !St) return;
    const o = Ye.current;
    if (!o) return;
    const g = L ? [L] : [...(k == null ? void 0 : k.selectedIds) ?? []];
    if (!g.length) {
      _e.current = !1;
      return;
    }
    const T = new Set(g), P = Ce.findIndex((ne) => ne.kind === "item" && T.has(ne.hit.item.id));
    if (P < 0) {
      _e.current = !1;
      return;
    }
    const H = o.querySelector(`[data-search-row="${tt + P}"]`);
    H && (ln(H, "center", o.querySelector("[data-search-scroller]") ?? null), _e.current = !1);
  }, [B, at, Ce, L, k == null ? void 0 : k.selectedIds, St, tt]), Ve(() => {
    St && gt(!1);
  }, [St]);
  const ii = Oi({
    open: B,
    block: "center",
    ready: We.ready,
    scroller: () => {
      var o;
      return ((o = Ye.current) == null ? void 0 : o.querySelector("[data-search-scroller]")) ?? null;
    },
    row: () => {
      var T;
      let o = -1;
      const g = ni.current;
      if (g)
        o = kr.current.findIndex((P) => P.kind === "item" && P.hit.item.id === g);
      else {
        const P = ri.current;
        if (P && P.length) {
          const H = new Set(P);
          o = kr.current.findIndex((ne) => ne.kind === "item" && H.has(ne.hit.item.id));
        }
      }
      return o < 0 ? null : ((T = Ye.current) == null ? void 0 : T.querySelector(`[data-search-row="${o}"]`)) ?? null;
    }
  }), Sr = (o, g, T = !1) => {
    const P = xe === g, H = !Ge && L !== void 0 && o.hit.item.id === L, ne = Ge ? we.isSelected(o.hit.item.id) : H, Le = Yt(o.hit.item), Te = Ge && !we.canToggle(o.hit.item.id), Me = o.hit.item.tone === "create" ? q === "light" ? { background: P ? "#d1fae5" : "#ecfdf5", color: P ? "#065f46" : "#047857" } : { background: P ? "rgba(6, 95, 70, 0.7)" : "rgba(6, 78, 59, 0.4)", color: P ? "#d1fae5" : "#6ee7b7" } : void 0, rt = !!$ && o.hit.item.tone !== "create" && o.hit.item.checkable !== !1 && !Le ? /* @__PURE__ */ a(
      "span",
      {
        "data-search-edit-slot": !0,
        "aria-hidden": "true",
        className: "pointer-events-none inline-flex shrink-0",
        style: { width: Ze, height: Ze }
      }
    ) : void 0;
    return /* @__PURE__ */ O(
      "button",
      {
        type: "button",
        role: "option",
        id: `${ge}-opt-${g}`,
        "aria-selected": ne,
        "aria-disabled": Le || Te ? !0 : void 0,
        tabIndex: -1,
        "data-search-item": o.hit.item.id,
        "data-search-row": g,
        "data-search-create": o.hit.item.tone === "create" ? "" : void 0,
        onMouseDown: (ot) => ot.preventDefault(),
        onPointerMove: (ot) => Nt(g, ot),
        onClick: () => Bt(o),
        style: { ...Ne, ...T ? Xe : null, ...o.hit.item.rowStyle, ...Me },
        className: `w-full text-left rounded flex items-center gap-2 outline-none cursor-pointer select-none ${X.itemDefault} ${o.hit.item.rowClassName ?? ""} ${H ? "ui-item-selected" : ""} ${P ? "ui-item-highlighted" : ""} ${Le ? "opacity-30 pointer-events-none" : Te ? "opacity-50" : ""}`,
        children: [
          Ge && o.hit.item.checkable !== !1 && /* @__PURE__ */ a(cr, { checked: ne, disabled: Le || Te, indicator: k == null ? void 0 : k.indicator }),
          Qe ? /* @__PURE__ */ O(st, { children: [
            /* @__PURE__ */ a("span", { className: "flex min-w-0 flex-1 items-center gap-2", children: Qe(o.hit.item, { checked: ne, disabled: Le }) }),
            rt
          ] }) : /* @__PURE__ */ O(st, { children: [
            o.hit.item.icon && /* @__PURE__ */ a("span", { className: `${X.icon} shrink-0`, children: o.hit.item.icon }),
            /* @__PURE__ */ a("span", { className: "flex-1 truncate", children: o.hit.item.label }),
            rt,
            (o.hit.detail || o.hit.item.detail) && /* @__PURE__ */ a("span", { className: "shrink-0 max-w-[55%] truncate text-[10px] text-zinc-400", children: o.hit.detail || o.hit.item.detail }),
            H && /* @__PURE__ */ a(ur, { className: "ui-icon w-3.5 h-3.5 shrink-0", "aria-hidden": !0 })
          ] })
        ]
      },
      `item:${o.hit.item.id}`
    );
  }, oo = (o, g) => {
    var si;
    const T = at.has(o.group.key), P = x && !Y.trim(), H = yt, ne = H && xe === g, Le = Ge ? e.filter((Ue) => Ue.group === o.group.key && on.has(Ue.id) && Ue.checkable !== !1) : [], Te = Le.filter((Ue) => !we.isDisabled(Ue.id)).map((Ue) => Ue.id), Me = Ge ? (si = k == null ? void 0 : k.groupToken) == null ? void 0 : si.call(k, o.group.key) : void 0, qe = !!Me && we.isSelected(Me), rt = qe ? "all" : Te.length > 0 ? we.groupState(Te) : "none", ot = qe ? Le.length : Le.reduce((Ue, co) => Ue + (we.isSelected(co.id) ? 1 : 0), 0), Vt = Ge && /* @__PURE__ */ a(
      "button",
      {
        type: "button",
        tabIndex: -1,
        "aria-label": `Select all ${o.group.label}`,
        onMouseDown: (Ue) => Ue.preventDefault(),
        onClick: (Ue) => {
          Ue.stopPropagation(), Me ? we.toggle(Me) : Te.length && we.toggleGroup(Te);
        },
        className: `shrink-0 flex items-center justify-center rounded ${Me || Te.length ? "cursor-pointer" : "cursor-not-allowed"}`,
        children: /* @__PURE__ */ a(
          cr,
          {
            checked: rt === "all",
            indeterminate: rt === "some",
            disabled: !Me && Te.length === 0,
            indicator: k == null ? void 0 : k.indicator
          }
        )
      }
    ), Ht = Ge ? /* @__PURE__ */ O("span", { className: `shrink-0 tabular-nums text-[10px] ${H ? "text-[color:var(--ui-text-faint)]" : "opacity-70"}`, children: [
      ot,
      "/",
      Le.length
    ] }) : o.group.count !== void 0 && /* @__PURE__ */ a("span", { className: `shrink-0 tabular-nums ${H ? "text-[10px] text-[color:var(--ui-text-faint)]" : "opacity-70"}`, children: o.group.count });
    return H ? /* @__PURE__ */ a("div", { "data-sticky-header": !0, children: /* @__PURE__ */ O(
      "div",
      {
        role: "option",
        id: `${ge}-opt-${g}`,
        "aria-selected": !1,
        "aria-expanded": P ? T : void 0,
        "data-search-group": o.group.key,
        "data-search-row": g,
        onMouseDown: (Ue) => Ue.preventDefault(),
        onPointerMove: (Ue) => Nt(g, Ue),
        onClick: () => {
          P && De(o.group.key);
        },
        style: Ne,
        className: `w-full rounded flex items-center gap-1 outline-none select-none font-medium ${X.itemDefault} ${ne ? "ui-item-highlighted" : ""}`,
        children: [
          Vt,
          /* @__PURE__ */ O(
            "button",
            {
              type: "button",
              tabIndex: -1,
              onMouseDown: (Ue) => Ue.preventDefault(),
              onClick: (Ue) => {
                Ue.stopPropagation(), Bt(o);
              },
              className: "flex w-auto min-w-0 max-w-full cursor-pointer items-center gap-2 text-left",
              children: [
                o.group.icon && /* @__PURE__ */ a("span", { className: `${X.icon} shrink-0`, children: o.group.icon }),
                /* @__PURE__ */ a("span", { className: "truncate", children: o.group.label })
              ]
            }
          ),
          /* @__PURE__ */ a("span", { className: "min-w-0 flex-1" }),
          Ht,
          P && /* @__PURE__ */ a(
            "button",
            {
              type: "button",
              tabIndex: -1,
              "aria-label": `${T ? "Collapse" : "Expand"} ${o.group.label}`,
              "aria-expanded": T,
              onMouseDown: (Ue) => Ue.preventDefault(),
              onClick: (Ue) => {
                Ue.stopPropagation(), De(o.group.key);
              },
              style: { width: ye.box, height: ye.box },
              className: "shrink-0 flex cursor-pointer items-center justify-center rounded text-[color:var(--ui-text-muted)] hover:text-[color:var(--ui-text)]",
              children: /* @__PURE__ */ a(
                Hn,
                {
                  size: ye.icon,
                  className: `transition-transform duration-200 ${T ? "rotate-180" : ""}`
                }
              )
            }
          )
        ]
      }
    ) }, `group:${o.group.key}`) : /* @__PURE__ */ a("div", { "data-sticky-header": !0, children: /* @__PURE__ */ O(
      "div",
      {
        role: "presentation",
        "data-search-group": o.group.key,
        "data-search-row": g,
        style: Je,
        className: "w-full flex items-center gap-2 select-none font-semibold uppercase tracking-wider ui-label",
        children: [
          Vt,
          o.group.icon && /* @__PURE__ */ a("span", { className: `${X.icon} shrink-0`, children: o.group.icon }),
          /* @__PURE__ */ a("span", { className: "flex-1 truncate", children: o.group.label }),
          Ht
        ]
      }
    ) }, `group:${o.group.key}`);
  }, $r = (o, g) => {
    var H;
    const T = xe === g, P = o.source === "leading" ? fe : o.source === "footer" ? G : he;
    return /* @__PURE__ */ O(
      "button",
      {
        type: "button",
        role: "option",
        id: `${ge}-opt-${g}`,
        "aria-selected": !1,
        tabIndex: -1,
        "data-search-action": o.source || "empty",
        "data-search-row": g,
        onMouseDown: (ne) => ne.preventDefault(),
        onPointerMove: (ne) => Nt(g, ne),
        onClick: () => Bt(o),
        style: Ne,
        className: `w-full text-left rounded flex items-center gap-2 outline-none cursor-pointer select-none ${X.itemDefault} ${T ? "ui-item-highlighted" : ""}`,
        children: [
          /* @__PURE__ */ a("span", { className: `${X.icon} shrink-0`, children: ((H = P == null ? void 0 : P[o.actionIndex]) == null ? void 0 : H.icon) || /* @__PURE__ */ a(lr, { className: "w-3.5 h-3.5" }) }),
          /* @__PURE__ */ a("span", { className: "flex-1 truncate", children: o.label })
        ]
      },
      `${o.source || "empty"}:${o.actionIndex}`
    );
  }, so = () => /* @__PURE__ */ a("div", { className: "px-3 py-3 text-center", "data-search-empty": !0, children: ke ? ke({ query: Y, close: oe }) : /* @__PURE__ */ O(st, { children: [
    /* @__PURE__ */ a("div", { className: "mx-auto mb-1.5 flex h-7 w-7 items-center justify-center rounded-full bg-zinc-100 text-zinc-400", children: /* @__PURE__ */ a(rr, { className: "w-3.5 h-3.5" }) }),
    /* @__PURE__ */ a("div", { className: "text-xs font-medium text-zinc-500", children: ae || `No matches for “${Y.trim()}”` }),
    /* @__PURE__ */ a("div", { className: "mt-0.5 text-[10px] text-zinc-400", children: pe || "Try a name, phone number, board ID or category." })
  ] }) }, "__empty"), Zn = [];
  for (let o = 0; o < Ce.length; o++) {
    const g = Ce[o];
    if (g.kind === "group") {
      const T = [];
      let P = o + 1;
      for (; P < Ce.length && Ce[P].kind === "item" && Ce[P].hit.item.group === g.group.key; )
        T.push({ row: Ce[P], index: P }), P++;
      Zn.push({ group: g, index: o, items: T }), o = P - 1;
    } else g.kind === "item" ? Zn.push({ row: g, index: o }) : Zn.push({ row: g, index: o });
  }
  const oi = $ && !pt && sn.length > 0, Nr = B || vn ? ki(
    /* @__PURE__ */ O(
      "div",
      {
        ref: Yn,
        id: `${ge}-panel`,
        "data-search-panel": !0,
        "data-theme": q,
        "data-search-editing": pt ? "" : void 0,
        "aria-hidden": pt ? !0 : void 0,
        inert: pt ? !0 : void 0,
        onPointerEnter: ii.engage,
        onPointerDown: (o) => {
          o.stopPropagation(), ii.engage();
        },
        onMouseDown: (o) => o.stopPropagation(),
        onClick: (o) => o.stopPropagation(),
        onTransitionEnd: (o) => {
          o.target instanceof Element && o.target.matches("[data-search-group-items]") && cn();
        },
        onPointerLeave: () => {
          At.current && Ae(-1, "pointer");
        },
        className: "click-outside-ignore ui-menu rounded-lg shadow-xl z-[200] p-1 flex flex-col select-none min-w-0 overflow-hidden pointer-events-auto",
        style: {
          position: "fixed",
          left: We.left,
          top: We.top,
          width: V ?? (n === "expandable" ? J : Gn || void 0),
          minWidth: D,
          maxHeight: We.maxH,
          visibility: We.ready && !pt ? "visible" : "hidden"
        },
        children: [
          /* @__PURE__ */ O(
            "div",
            {
              id: `${ge}-listbox`,
              role: "listbox",
              "aria-label": p,
              "aria-multiselectable": Ge ? !0 : void 0,
              className: "flex min-h-0 flex-1 flex-col overflow-hidden",
              children: [
                ft && /* @__PURE__ */ O("div", { className: "shrink-0 pb-1", children: [
                  _t.map((o, g) => $r(o, g)),
                  Ce.length > 0 && /* @__PURE__ */ a("div", { className: X.separator })
                ] }),
                /* @__PURE__ */ O("div", { "data-search-scroller": !0, className: "overflow-y-auto scrollbar-custom flex flex-col min-h-0", children: [
                  Ce.length === 0 && /* @__PURE__ */ a("div", { className: "px-3 py-3 text-xs text-zinc-400", "data-search-empty": !0, children: ke ? ke({ query: Y, close: oe }) : /* @__PURE__ */ a(st, { children: "Type to search…" }) }),
                  Zn.map((o) => {
                    if (o.group) {
                      const P = at.has(o.group.group.key), H = o.items || [];
                      return /* @__PURE__ */ O(Jt.Fragment, { children: [
                        oo(o.group, tt + o.index),
                        fn && /* @__PURE__ */ a(
                          "div",
                          {
                            "data-search-group-items": o.group.group.key,
                            "aria-hidden": !P,
                            className: "motion-reduce:transition-none",
                            style: {
                              display: "grid",
                              gridTemplateRows: P ? "1fr" : "0fr",
                              opacity: P ? 1 : 0,
                              transition: St ? "none" : "grid-template-rows 220ms cubic-bezier(0.32, 0.72, 0, 1), opacity 150ms ease"
                            },
                            children: /* @__PURE__ */ a("div", { className: "overflow-hidden flex flex-col", children: H.map((ne) => Sr(ne.row, tt + ne.index, !0)) })
                          }
                        ),
                        !fn && H.map((ne) => Sr(ne.row, tt + ne.index, !0))
                      ] }, `group:${o.group.group.key}`);
                    }
                    const g = o.row, T = tt + o.index;
                    return g.kind === "empty" ? so() : g.kind === "action" ? $r(g, T) : g.kind === "item" ? Sr(g, T) : null;
                  })
                ] }),
                rn.length > 0 && /* @__PURE__ */ O("div", { className: "shrink-0", children: [
                  /* @__PURE__ */ a("div", { className: X.separator }),
                  rn.map((o, g) => $r(o, tt + Ce.length + g))
                ] }),
                Ge && (k == null ? void 0 : k.footer) !== !1 && /* @__PURE__ */ a(
                  ji,
                  {
                    count: we.count,
                    max: k == null ? void 0 : k.max,
                    hiddenCount: (k == null ? void 0 : k.hiddenNote) === !1 ? 0 : we.hiddenCount,
                    clear: (k == null ? void 0 : k.clear) !== !1,
                    theme: q,
                    onClear: we.clear,
                    hero: (k == null ? void 0 : k.mode) === "live" ? void 0 : {
                      label: Ln,
                      onClick: () => {
                        we.commit(), oe();
                      },
                      disabled: we.count === 0
                    }
                  }
                )
              ]
            }
          ),
          oi && /* @__PURE__ */ a(
            "div",
            {
              "data-search-edit-hint": !0,
              className: "shrink-0 border-t border-[color:var(--ui-border)] px-2 pt-1 pb-0.5 text-[10px] text-[color:var(--ui-text-muted)]",
              children: "Alt+Enter edit · F2 actions"
            }
          ),
          oi && /* @__PURE__ */ a(
            "div",
            {
              ref: Xn,
              "data-search-edit-layer": !0,
              className: "pointer-events-none absolute inset-0 z-10",
              style: qt ? { clipPath: `inset(${qt.top}px ${qt.right}px ${qt.bottom}px ${qt.left}px)` } : void 0,
              children: zn.map(({ item: o, action: g }) => {
                const T = Rn[o.id];
                return T ? /* @__PURE__ */ a(
                  ec,
                  {
                    itemId: o.id,
                    label: g.label,
                    box: Ze,
                    iconSize: dt,
                    tabIndex: it ? 0 : -1,
                    buttonRef: (P) => {
                      P ? An.current.set(o.id, P) : An.current.delete(o.id);
                    },
                    style: { position: "absolute", top: T.top, left: T.left, width: Math.max(T.width, Ze), height: Math.max(T.height, Ze) },
                    onActivate: () => v(o.id),
                    onEscape: K,
                    onTab: be
                  },
                  o.id
                ) : null;
              })
            }
          )
        ]
      }
    ),
    je ?? M ?? (S == null ? void 0 : S.body) ?? document.body
  ) : null;
  return ce ? /* @__PURE__ */ O(st, { children: [
    /* @__PURE__ */ a("div", { ref: Re, "data-search-menu": !0, "data-mode": "hidden", className: "hidden", "aria-hidden": !0 }),
    Nr
  ] }) : n === "inline" ? /* @__PURE__ */ O("div", { ref: Re, "data-search-menu": !0, "data-mode": n, className: "relative inline-flex", style: { width: "100%" }, children: [
    ro,
    Nr
  ] }) : /* @__PURE__ */ a(
    Qr,
    {
      expanded: me,
      collapsedWidth: R,
      expandedWidth: J,
      rootRef: Re,
      "data-search-menu": !0,
      "data-mode": n,
      trigger: et ? et({ open: B, expanded: me, toggle: nt }) : /* @__PURE__ */ a(
        Bn,
        {
          ref: nn,
          type: "button",
          variant: c,
          size: "minimal",
          theme: q === "dark" ? "dark" : "light",
          icon: ei,
          onClick: nt,
          className: `w-full justify-start ${me ? "pointer-events-none" : ""} ${u ?? ""}`,
          tabIndex: me ? -1 : 0,
          "data-search-trigger": !0,
          children: /* @__PURE__ */ a("span", { className: "min-w-0 truncate", children: r })
        }
      ),
      field: /* @__PURE__ */ O(st, { children: [
        io,
        Nr
      ] })
    }
  );
}
function un(e, t = "id") {
  return t === "label" ? e.label : e.id;
}
function no(e, t, n = "id") {
  const r = t.find((i) => un(i, n) === e);
  return (r == null ? void 0 : r.label) || e;
}
function nc(e) {
  return e.split(",").map((t) => t.trim()).filter(Boolean);
}
function Pr(e) {
  const t = e.split(",");
  return (t[t.length - 1] || "").trim();
}
function mn(e, t, n = "id") {
  const r = e.trim();
  if (!r) return "";
  const i = t.find((u) => un(u, n) === r);
  if (i) return un(i, n);
  const s = r.toLowerCase(), c = t.find((u) => u.label.toLowerCase() === s);
  return c ? un(c, n) : r;
}
function bi(e, t, n = "id") {
  const r = /* @__PURE__ */ new Set(), i = [];
  for (const s of nc(e)) {
    const c = mn(s, t, n);
    !c || r.has(c) || (r.add(c), i.push(c));
  }
  return i;
}
function rc(e, t, n, r, i) {
  if (i) return bi(e, t, n);
  const s = new Set(t.map((u) => un(u, n))), c = bi(e, t, n).filter((u) => s.has(u));
  return c.length === 0 && e.trim() !== "" ? [...r] : c;
}
function ic(e, t, n = "id") {
  const r = e.split(",").map((u) => u.trim()).filter(Boolean), i = e.trimEnd().endsWith(",") ? r : r.slice(0, -1), s = /* @__PURE__ */ new Set(), c = [];
  for (const u of i) {
    const p = mn(u, t, n);
    !p || s.has(p) || (s.add(p), c.push(p));
  }
  return c;
}
function oc(e, t, n, r) {
  const i = t.split(",").map((l) => l.trim());
  if (i.filter(Boolean).length !== n.length)
    return { keys: [], query: Pr(e), usable: !1 };
  const c = e.split(",").map((l) => l.trim()), u = e.trimEnd().endsWith(",");
  let p = -1;
  for (let l = 0; l < c.length; l += 1)
    c[l] && (p = l);
  const y = [], d = /* @__PURE__ */ new Set();
  let m = "";
  for (let l = 0; l < c.length; l += 1) {
    const h = c[l];
    if (!h) continue;
    const f = l === p && !u, b = l < i.length && i[l] === h && l < n.length;
    if (f && !b) {
      m = h;
      continue;
    }
    const x = b ? n[l] : r(h);
    x && !d.has(x) && (d.add(x), y.push(x));
  }
  return { keys: y, query: m, usable: !0 };
}
function sc(e, t, n = "id") {
  const r = e.trim();
  if (!r) return !0;
  const i = r.toLowerCase();
  return t.some((s) => un(s, n).toLowerCase() === i || s.label.toLowerCase() === i);
}
function cc(e, t, n = "id") {
  const r = new Set(t.map((i) => un(i, n)));
  return e.filter((i) => !r.has(i));
}
function yi(e, t, n, r, i) {
  return i ? i([...e], [...t]) : r === "count" ? e.length ? `${e.length} selected` : "" : r === "chips" ? "" : e.map((s) => no(s, t, n)).join(", ");
}
const ac = () => {
};
function Wc({
  values: e,
  onChange: t,
  items: n,
  groups: r = [],
  resolveBy: i = "id",
  mode: s = "multiple",
  appearance: c = "inline",
  display: u = "names",
  formatDisplay: p,
  formatEditing: y,
  renderTrigger: d,
  renderItem: m,
  editRecord: l,
  badge: h,
  trailing: f,
  anchoredKeys: b,
  anchoredLabel: x = "Element link anchor",
  placeholder: E = "Select…",
  readOnly: I = !1,
  inputReadOnly: Z = !1,
  disabled: L = !1,
  autoFocus: re = !1,
  defaultOpen: R = !1,
  selectAllOnOpen: J = !0,
  uppercase: V = !1,
  allowFreeText: D = !0,
  theme: j,
  className: _ = "",
  style: q,
  panelWidth: ue,
  panelMinWidth: ae,
  initialQuery: pe,
  keepAllRows: ke = !1,
  maxMenuHeight: he,
  portalTarget: fe,
  autoGrow: ie = !1,
  skipComma: G = !1,
  collapsedWidth: Se = 140,
  expandedWidth: k = 280,
  createLabel: Ie,
  onCreateItem: Ee,
  onExit: ce,
  onEscape: ve,
  onTabExit: je,
  loadItems: et,
  emptyTitle: Qe,
  emptyHint: $,
  sortItems: U,
  max: A,
  disabledIds: ee,
  indicator: le,
  browse: Pe,
  groupToken: ge
}) {
  const ut = gn(), ze = j ?? (ut == null ? void 0 : ut.mode) ?? "light", Y = mt(), He = W((v) => un(v, i), [i]), N = Be(() => n.map(He), [n, He]), z = Be(() => new Map(n.map((v) => [He(v), v])), [n, He]), Q = W((v) => no(v, n, i), [n, i]), B = Be(() => new Set([...b ?? []].map((v) => v.toLowerCase())), [b]), [F, me] = te(!1), [ct, lt] = te(""), [Oe, at] = te(() => pe ?? ""), [Mt, St] = te(Oe), [gt, xe] = te(() => [...e]), [tn, Wt] = te(null), [At, $t] = te(!1), vt = w(null), Ae = w(null), Nt = w(null), Re = w(null), Dt = W((v) => {
    if (vt.current = v, !ie) return;
    const C = v == null ? void 0 : v.closest(".gdg-pad");
    if (Re.current = C ?? (v == null ? void 0 : v.closest("[data-picker-field]")) ?? null, C && v) {
      const K = C.getBoundingClientRect().left, be = v.getBoundingClientRect().left - K;
      v.style.maxWidth = `min(400px, calc(100vw - ${K + 2 * be + 8}px))`;
    }
  }, [ie]), nn = w(null), Ye = w(null), Rt = w(e.join("\0")), Tt = w(!1), S = w(/* @__PURE__ */ new Set()), M = w(!1), X = w(!1), Ne = w(!1), Xe = w(!1), Je = w(0), ye = w(""), Fe = w([...e]), Ze = e.join("\0"), dt = w(!1), Ft = w(null), xt = w(null), We = w(null), Pt = w(""), [Gn, yr] = te(0), [wr, vn] = te(!1), En = w(n);
  En.current = n;
  const Yn = w(Mt);
  Yn.current = Mt;
  const dn = !!l && i === "id", Ce = Be(() => /* @__PURE__ */ new Set([
    ...ee ?? [],
    ...n.filter((v) => v.disabled).map((v) => He(v))
  ]), [ee, n, He]), _t = W((v, C) => {
    const K = new Set(C), be = [], oe = /* @__PURE__ */ new Set();
    for (const De of v)
      !De || oe.has(De) || (oe.add(De), be.push(De));
    let $e = A === void 0 ? 1 / 0 : Math.max(0, A - be.filter((De) => K.has(De)).length);
    const _e = [];
    for (const De of be) {
      if (K.has(De)) {
        _e.push(De);
        continue;
      }
      Ce.has(De) || $e <= 0 || ($e -= 1, _e.push(De));
    }
    return _e;
  }, [A, Ce]), rn = W((v) => v ? e.includes(v) ? !0 : !(Ce.has(v) || A !== void 0 && e.length >= A) : !1, [e, Ce, A]), Gt = Be(
    () => yi(e, n, i, u, p),
    [e, n, i, u, p]
  ), ft = W((v) => {
    if (y) return y([...v], n);
    if (s === "single") return v[0] ? Q(v[0]) : "";
    const C = v.map(Q).join(", ");
    return G ? C : v.length ? `${C}, ` : "";
  }, [y, n, s, Q, G]), tt = W((v) => {
    if (v) {
      dt.current = !0;
      const C = ye.current;
      let K = "";
      if (s === "multiple") {
        if (xt.current === C && We.current)
          K = Pt.current.trim();
        else if (C.trim() && !C.trimEnd().endsWith(",")) {
          const oe = Pr(C), $e = mn(oe, En.current, i);
          Fe.current.includes($e) || (K = oe);
        }
      }
      const be = s === "single" && Fe.current[0] ? ft([Fe.current[0]]) : null;
      Ft.current = {
        liveQuery: K,
        previousText: C,
        previousSingleDisplay: be,
        previousSingleQuery: s === "single" ? Yn.current : ""
      };
    } else
      dt.current = !1, vn(!1), yr((C) => C + 1);
    v && vn(!0);
  }, [s, i, ft]), bt = Be(
    () => n.map((v) => `${He(v)}${v.label}`).join("\0"),
    [n, He]
  );
  se(() => {
    const v = Ft.current;
    if (!(!v || dt.current || !F))
      if (s === "multiple") {
        const C = It(Fe.current, N), K = C.length ? ft(C) : "", be = Vs(K, v.liveQuery, G);
        be !== ye.current && (ye.current = be, lt(be)), be === ye.current && (xt.current = be, We.current = C, Pt.current = v.liveQuery), be !== v.previousText && (Ft.current = null);
      } else {
        const C = Fe.current[0];
        if (!C || v.previousSingleDisplay === null) return;
        const K = ft([C]);
        ye.current === v.previousSingleDisplay && (K !== ye.current && (ye.current = K, lt(K), v.previousSingleQuery.trim() && St(K), Ft.current = null), xt.current = K, We.current = [C], Pt.current = "");
      }
  }, [bt, Gn, F, s, N, ft, G]), se(() => {
    F || (xe([...e]), Fe.current = [...e], Rt.current = Ze);
  }, [Ze, F]);
  const yt = W(() => {
    if (F || I || L) return;
    Tt.current = !1, Ft.current = null, M.current = !0;
    const v = ft(e);
    ye.current = v, Fe.current = [...e], xe([...e]), lt(v), xt.current = v, We.current = [...e], Pt.current = "", St(Oe), at(""), me(!0);
  }, [F, I, L, e, ft, Oe]);
  Ve(() => {
    if (!F) return;
    const v = vt.current ?? Ae.current;
    v && (v.focus(), (v instanceof HTMLInputElement || v instanceof HTMLTextAreaElement) && (s === "single" && J ? v.setSelectionRange(0, v.value.length) : v.setSelectionRange(v.value.length, v.value.length)));
  }, [F]), Ve(() => {
    if (!Xe.current) return;
    Xe.current = !1;
    const v = vt.current;
    v && (v.focus(), v.setSelectionRange(v.value.length, v.value.length));
  }, [ct]), Ve(() => {
    if (F) {
      Ne.current = !1;
      return;
    }
    Ne.current && (Ne.current = !1, c === "morph" && Zi(Nt.current) && eo(Nt.current, Ae.current));
  }, [F, c]), se(() => {
    (R || re) && yt();
  }, []);
  const ht = s === "single" ? Mt : Pr(ct), fn = et ? tn ?? [] : n, Cn = Be(
    () => U ? U(fn, gt) : fn,
    [fn, U, gt]
  ), Ge = V ? ht.trim().toUpperCase() : ht.trim(), bn = !!Ee && D && !At && !!Ge && !sc(Ge, fn, i);
  se(() => {
    if (!et || !F) return;
    const v = ht.trim();
    if (!v) {
      Wt(null), $t(!1);
      return;
    }
    $t(!0);
    const C = ++Je.current, K = setTimeout(() => {
      et(v).then((be) => {
        Je.current === C && (Wt(be), $t(!1));
      }).catch(() => {
        Je.current === C && (Wt([]), $t(!1));
      });
    }, 400);
    return () => clearTimeout(K);
  }, [et, F, ht]);
  const In = Be(() => {
    const v = Cn.filter((C) => !C.hidden).map((C) => ({
      id: He(C),
      label: C.label,
      group: C.group,
      detail: C.detail,
      icon: C.icon,
      disabled: !!C.disabled || !!(ee != null && ee.includes(He(C))),
      fields: C.fields,
      keywords: C.keywords,
      rowClassName: C.rowClassName,
      rowStyle: C.rowStyle
    }));
    return bn && v.unshift({
      id: Ge,
      label: Ie ? Ie(Ge) : `Add “${Ge}”…`,
      keywords: Ge,
      checkable: !1,
      tone: "create",
      pinned: !0
    }), v;
  }, [Cn, He, ee, bn, Ge, Ie]), on = W((v) => {
    const C = v.join("\0");
    if (C !== Rt.current) {
      if (an(v, e)) {
        Rt.current = C;
        return;
      }
      if (Rt.current = C, t(v), Ee)
        for (const K of cc(v, n, i))
          S.current.has(K) || (S.current.add(K), Ee(K));
    }
  }, [e, t, Ee, n, i]), xr = W((v, C) => {
    !C || !Ee || !D || n.some((K) => He(K) === v) || S.current.has(v) || (S.current.add(v), Ee(v));
  }, [Ee, D, n, He]), we = W((v = !0, C = !1) => {
    if (dt.current || !M.current || (Ft.current = null, C && c === "morph" && (Ne.current = !0), M.current = !1, I || L)) return;
    if (Tt.current) {
      Tt.current = !1;
      return;
    }
    const K = ye.current, be = V ? K.toUpperCase() : K, oe = new Set(N), $e = xt.current === K && !!We.current, _e = s === "single" ? (() => {
      if ($e && We.current) {
        const Ct = We.current[0] ?? "";
        return Ct ? !D && !oe.has(Ct) || !rn(Ct) ? e : [Ct] : D ? [] : e;
      }
      const De = be.trim();
      if (!De) return D ? [] : e;
      const nt = mn(De, n, i);
      return !D && !oe.has(nt) || !rn(nt) ? e : [nt];
    })() : (() => {
      if ($e && We.current) {
        const De = We.current, nt = [...De], Ct = Pt.current.trim();
        if (Ct) {
          const Xt = mn(Ct, n, i);
          Xt && nt.push(Xt);
        }
        const Lt = Array.from(new Set(nt.filter(Boolean)));
        let Bt = It(Lt, N);
        if (!D) {
          const Xt = Bt.filter((Qn) => oe.has(Qn));
          if (Xt.length === 0 && be.trim() !== "" && Lt.length > 0) return [...e];
          Bt = Xt;
        }
        return _t(Bt, De);
      }
      return _t(
        It(
          rc(be, n, i, e, D),
          N
        ),
        e
      );
    })();
    xt.current = null, We.current = null, Pt.current = "", Fe.current = _e, xe(_e), St(""), me(!1), on(_e), v && !X.current && (ce == null || ce());
  }, [I, L, s, n, i, N, D, e, on, ce, c, _t, rn, V]), Pn = W((v) => {
    dt.current || (me(v), v || we());
  }, [we]), Ln = W(() => {
    if (dt.current) return;
    Ft.current = null, c === "morph" && F && (Ne.current = !0), Tt.current = !0, M.current = !1;
    const v = ft(e);
    ye.current = v, Fe.current = [...e], xe([...e]), lt(v), xt.current = v, We.current = [...e], Pt.current = "", St(""), me(!1), ve == null || ve();
  }, [e, ft, ve, c, F]);
  se(() => {
    var be;
    if (!F) return;
    const v = ((be = Nt.current) == null ? void 0 : be.ownerDocument) ?? document, C = v.defaultView;
    if (!C) return;
    const K = (oe) => {
      var De, nt;
      if (oe.key !== "Escape" || dt.current) return;
      const $e = v.activeElement, _e = oe.target;
      (De = $e == null ? void 0 : $e.closest) != null && De.call($e, "[data-search-edit]") || (nt = _e == null ? void 0 : _e.closest) != null && nt.call(_e, "[data-search-edit]") || (oe.preventDefault(), oe.stopImmediatePropagation(), Ln());
    };
    return C.addEventListener("keydown", K, !0), () => C.removeEventListener("keydown", K, !0);
  }, [F, Ln]);
  const pt = W((v) => {
    Ft.current = null;
    const C = It(v, N), K = ft(C);
    Fe.current = C, ye.current = K, xt.current = K, We.current = C, Pt.current = "", xe(C), Xe.current = !0, lt(K);
  }, [N, ft]), Un = W((v) => {
    if (dt.current) return;
    Ft.current = null;
    const C = v.id;
    c === "morph" && (Ne.current = !0), M.current = !1;
    const K = Q(C);
    Fe.current = [C], ye.current = K, xt.current = K, We.current = [C], Pt.current = "", xe([C]), lt(K), St(""), me(!1), on([C]), X.current || ce == null || ce();
  }, [Q, on, ce, c]), wt = (v) => {
    var C, K, be, oe, $e, _e;
    if (!dt.current) {
      if (v.key === "Escape") {
        v.preventDefault(), Ln();
        return;
      }
      if (v.key === "Tab") {
        if (je) {
          if (v.preventDefault(), s === "single" && F) {
            X.current = !0;
            const De = (C = Ye.current) == null ? void 0 : C.activateHighlighted();
            if (X.current = !1, De) {
              je(vt.current ?? void 0);
              return;
            }
          }
          F && we(!1, !0), je(vt.current ?? void 0);
          return;
        }
        if (s === "single" && F) {
          X.current = !0;
          const De = (K = Ye.current) == null ? void 0 : K.activateHighlighted();
          if (X.current = !1, De) {
            ce == null || ce();
            return;
          }
        }
        F && we(!1, !0), ce == null || ce();
        return;
      }
      if (dn && v.key === "F2" && F) {
        v.preventDefault(), v.stopPropagation(), (be = Ye.current) == null || be.focusEditHighlighted();
        return;
      }
      if (dn && v.key === "Enter" && v.altKey) {
        if (Kt(v)) {
          v.preventDefault();
          return;
        }
        if (F) {
          v.preventDefault(), v.stopPropagation(), (oe = Ye.current) == null || oe.editHighlighted();
          return;
        }
      }
      if (v.key === "ArrowDown" || v.key === "ArrowUp") {
        if (v.preventDefault(), !F) {
          yt();
          return;
        }
        ($e = Ye.current) == null || $e.moveHighlight(v.key === "ArrowDown" ? 1 : -1);
        return;
      }
      if (v.key === "Enter") {
        if (v.preventDefault(), v.stopPropagation(), Kt(v) || F && ((_e = Ye.current) != null && _e.activateHighlighted())) return;
        we(!0, !0);
        return;
      }
    }
  }, Mn = (v) => {
    var be, oe;
    if (dt.current) return;
    Ft.current = null;
    const C = v.target.value, K = ye.current;
    if (s === "multiple" && We.current && xt.current === K) {
      const $e = We.current, _e = ft($e), De = V ? _e.toUpperCase() : _e, nt = V ? C.toUpperCase() : C, Ct = oc(nt, De, $e, (Lt) => mn(Lt, n, i));
      if (Ct.usable) {
        const Lt = _t(Ct.keys, $e);
        ye.current = C, lt(C), xt.current = C, We.current = Lt, Pt.current = Ct.query, F || (M.current = !0, Tt.current = !1, me(!0)), an(Lt, Fe.current) || (Fe.current = Lt, xe(Lt), (be = Ye.current) == null || be.setSelection(Lt));
        return;
      }
    }
    if (xt.current = null, We.current = null, Pt.current = "", ye.current = C, lt(C), s === "single" && St(C), F || (M.current = !0, Tt.current = !1, me(!0)), s === "multiple") {
      const $e = _t(
        It(ic(V ? C.toUpperCase() : C, n, i), N),
        e
      );
      Fe.current = $e, xe($e), (oe = Ye.current) == null || oe.setSelection($e);
    }
  }, zt = (v) => {
    var K, be;
    if (dt.current) return;
    const C = v == null ? void 0 : v.relatedTarget;
    if (!((K = C == null ? void 0 : C.closest) != null && K.call(C, "[data-search-edit]") || (be = C == null ? void 0 : C.closest) != null && be.call(C, "[data-search-edit-layer]")) && M.current) {
      if (Tt.current) {
        Tt.current = !1;
        return;
      }
      we();
    }
  }, An = W((v) => {
    const C = vt.current ?? Ae.current, K = C ? qn(C) : { next: [], prev: [] }, be = () => {
      var $e;
      if (s === "single" && F) {
        X.current = !0;
        const _e = ($e = Ye.current) == null ? void 0 : $e.activateHighlighted();
        return X.current = !1, !!_e;
      }
      return !1;
    };
    if (je) {
      if (be()) {
        je(C ?? void 0);
        return;
      }
      F && we(!1, !0), je(C ?? void 0);
      return;
    }
    if (be()) {
      ce == null || ce();
      const $e = v ? K.prev[0] : K.next[0];
      $e == null || $e.focus();
      return;
    }
    F && we(!1, !0), ce == null || ce();
    const oe = v ? K.prev[0] : K.next[0];
    oe == null || oe.focus();
  }, [s, F, je, we, ce]), Xn = W((v, C) => {
    const K = z.get(v.id);
    if (!K)
      return /* @__PURE__ */ O(st, { children: [
        /* @__PURE__ */ a(lr, { className: "h-3.5 w-3.5 shrink-0" }),
        /* @__PURE__ */ a("span", { className: "flex-1 truncate", children: v.label })
      ] });
    const be = !!b && (i === "label" ? B.has(K.label.toLowerCase()) : b.has(He(K))), oe = (h == null ? void 0 : h(K)) ?? K.badge ?? null;
    return /* @__PURE__ */ O(st, { children: [
      m ? /* @__PURE__ */ a(st, { children: m(K, C.checked) }) : /* @__PURE__ */ O(st, { children: [
        K.icon && /* @__PURE__ */ a("span", { className: "shrink-0 [&>svg]:h-3.5 [&>svg]:w-3.5", children: K.icon }),
        /* @__PURE__ */ a("span", { className: "flex-1 truncate", children: K.label }),
        oe && /* @__PURE__ */ a("span", { className: "shrink-0 text-[10px] text-[color:var(--ui-text-faint)]", children: oe }),
        f == null ? void 0 : f(K)
      ] }),
      be && /* @__PURE__ */ a("span", { className: "shrink-0 inline-flex", title: x, "aria-label": x, children: /* @__PURE__ */ a(bo, { className: "h-3.5 w-3.5 text-amber-500" }) })
    ] });
  }, [z, b, B, i, He, h, m, f, x]), Rn = /* @__PURE__ */ a(
    tc,
    {
      ref: Ye,
      mode: "inline",
      hideTrigger: !0,
      open: F,
      onOpenChange: Pn,
      anchorRef: c === "morph" ? nn : ie ? Re : Nt,
      items: In,
      groups: r,
      query: ht,
      onSelect: Un,
      closeOnSelect: s === "single",
      selectedId: s === "single" && gt[0] !== void 0 ? mn(gt[0], n, i) : void 0,
      multiple: s === "multiple" ? {
        selectedIds: gt,
        mode: "live",
        onDraftChange: pt,
        onToggle: xr,
        onCommit: ac,
        max: A,
        disabledIds: ee,
        indicator: le,
        groupToken: ge
      } : void 0,
      openOnFocus: !1,
      autoFocus: !1,
      highlightOnOpen: s === "single",
      browseAll: r.length === 0,
      browseExpanded: r.length > 0 && (Pe ?? "open") === "open",
      expandableGroups: r.length > 0 && Pe === "accordion",
      groupExpandMode: "single",
      renderItem: Xn,
      editRecord: dn ? (v) => {
        const C = z.get(v.id);
        return C ? l(C) : void 0;
      } : void 0,
      onEditPendingChange: tt,
      onEditExitTab: An,
      emptyTitle: At ? "Searching…" : Qe,
      emptyHint: At ? "Fetching matching records." : $,
      theme: ze,
      panelWidth: ue,
      panelMinWidth: ae,
      keepAllRows: ke,
      maxMenuHeight: he,
      portalTarget: fe
    }
  ), kt = c === "chip", qt = c === "wrap", Vn = !kt && !qt && ie, yn = !F && !Gt, Yt = F ? ct : Gt, Et = {
    ref: Dt,
    /* Chip: the INPUT holds the committed keys (cast reads "1") while the
       overlay renders the resolved face ("1. GEORGE") — the old
       EntityDropdown's transparent-input contract. */
    value: F ? ct : kt ? e.join(", ") : Gt,
    disabled: L,
    readOnly: Z,
    placeholder: "",
    onFocus: yt,
    onClick: yt,
    onChange: Mn,
    onBlur: zt,
    onKeyDown: wt,
    autoComplete: "off",
    spellCheck: !1,
    ...dn ? { "aria-keyshortcuts": "Alt+Enter F2" } : {}
  }, sn = de(5, 7, Y), zn = de(9, 12, Y), cn = de(12, 14, Y);
  if (c === "button") {
    const v = (oe) => wt(oe), C = F ? gt : e, K = yi(C, n, i, u, p), be = !K;
    return /* @__PURE__ */ O(
      "div",
      {
        ref: Nt,
        "data-picker-field": !0,
        className: `relative ${_}`,
        style: q,
        onMouseDown: (oe) => oe.stopPropagation(),
        onContextMenu: (oe) => {
          oe.preventDefault(), oe.stopPropagation();
        },
        children: [
          d ? /* @__PURE__ */ a("span", { className: "pointer-events-none flex w-full min-w-0 items-center", children: d({ values: [...C], items: n, display: K, open: F, toggle: yt }) }) : /* @__PURE__ */ O(
            Bn,
            {
              ref: Ae,
              variant: "outline",
              theme: ze === "dark" ? "dark" : "light",
              disabled: L,
              onClick: I ? void 0 : () => F ? we() : yt(),
              onKeyDown: v,
              "data-search-trigger": !0,
              "data-state": F ? "open" : "closed",
              "aria-haspopup": "listbox",
              "aria-expanded": F && !wr,
              className: "w-full justify-between gap-2",
              children: [
                u === "chips" && C.length > 0 ? /* @__PURE__ */ a("span", { className: "flex min-w-0 flex-1 flex-wrap items-center gap-1 overflow-hidden", children: C.map((oe) => /* @__PURE__ */ a(
                  "span",
                  {
                    className: "inline-flex items-center rounded border border-[color:var(--ui-border)] bg-[var(--ui-card-bg)] px-1.5 py-0.5 text-[10px] text-[color:var(--ui-text)]",
                    children: Q(oe)
                  },
                  oe
                )) }) : /* @__PURE__ */ a("span", { className: `min-w-0 flex-1 truncate text-left ${be ? "italic text-[color:var(--ui-text-faint)]" : ""}`, children: K || E }),
                /* @__PURE__ */ a(Hn, { className: "h-3 w-3 shrink-0 text-[color:var(--ui-text-faint)]" })
              ]
            }
          ),
          Rn
        ]
      }
    );
  }
  if (c === "morph")
    return /* @__PURE__ */ a(
      Qr,
      {
        expanded: F,
        collapsedWidth: Se,
        expandedWidth: k,
        rootRef: Nt,
        "data-picker-field": !0,
        className: _,
        style: q,
        trigger: d ? d({ values: [...e], items: n, display: Gt, open: F, toggle: yt }) : (
          /* The collapsed face IS the chip: one trigger recipe for both
             faces, so a morph picker matches every other value field. */
          /* @__PURE__ */ O(
            "button",
            {
              type: "button",
              disabled: L,
              tabIndex: F ? -1 : 0,
              onClick: yt,
              className: "ui-press flex w-full cursor-pointer select-none items-center justify-between gap-2 rounded-[var(--ui-radius-btn)] border border-[color:var(--ui-border-strong)] bg-[var(--ui-panel-bg)] text-left outline-none transition-colors hover:border-[color:var(--ui-input-focus-border)] disabled:cursor-default disabled:opacity-50",
              style: { padding: `${sn}px ${zn}px`, fontSize: cn },
              children: [
                /* @__PURE__ */ a("span", { className: `min-w-0 flex-1 truncate ${yn ? "italic text-[color:var(--ui-text-muted)]" : ""}`, children: Gt || E }),
                /* @__PURE__ */ a(Hn, { className: "pointer-events-none h-3 w-3 shrink-0 text-[color:var(--ui-text-faint)]" })
              ]
            }
          )
        ),
        field: /* @__PURE__ */ O("div", { ref: nn, className: "relative h-full", children: [
          /* @__PURE__ */ a(
            "input",
            {
              ...Et,
              tabIndex: F ? 0 : -1,
              className: `${ar("sm")} h-full w-full`
            }
          ),
          Rn
        ] })
      }
    );
  const hn = kt ? de(5, 7, Y) : 0, Ut = kt ? de(9, 12, Y) : 0;
  return I ? /* @__PURE__ */ a(
    "div",
    {
      ref: Nt,
      "data-picker-field": !0,
      className: `relative ${kt ? "flex w-full items-center gap-1.5 rounded border border-[color:var(--ui-border-strong)] bg-[var(--ui-panel-bg)] text-left" : qt ? "min-h-[1lh] w-full pb-[1lh]" : "h-[1lh] w-full"} ${_}`,
      style: kt ? { padding: `${hn}px ${Ut}px`, fontSize: de(12, 14, Y), ...q } : q,
      children: /* @__PURE__ */ a(
        "input",
        {
          readOnly: !0,
          tabIndex: -1,
          value: Gt,
          className: kt ? "w-full min-w-0 bg-transparent outline-none" : "absolute inset-0 h-full w-full bg-transparent text-inherit outline-none",
          style: { color: "inherit", caretColor: "transparent" }
        }
      )
    }
  ) : /* @__PURE__ */ O(
    "div",
    {
      ref: Nt,
      "data-picker-field": !0,
      className: `relative ${kt ? "ui-press flex w-full items-center gap-1.5 rounded-[var(--ui-radius-btn)] border border-[color:var(--ui-border-strong)] bg-[var(--ui-panel-bg)] text-left outline-none focus-within:border-[color:var(--ui-input-focus-border)]" : qt ? "flex min-h-[1lh] w-full" : Vn ? "w-max max-w-[400px] min-w-[72px]" : "h-[1lh] w-full"} ${_}`,
      style: kt ? { padding: `${hn}px ${Ut}px`, fontSize: cn, ...q } : q,
      onMouseDown: (v) => v.stopPropagation(),
      onContextMenu: (v) => {
        v.preventDefault(), v.stopPropagation();
      },
      onAuxClick: yt,
      children: [
        kt && d ? /* @__PURE__ */ a("span", { className: "pointer-events-none flex min-w-0 flex-1 items-center", children: d({ values: [...e], items: n, display: Gt, open: F, toggle: yt }) }) : qt ? (
          /* Wrapped cell editor (RM-454): the visible text, hidden sizing mirror
             and transparent textarea share ONE grid cell / content box, font,
             line-height, padding and wrapping. The old absolute textarea used the
             root's padding box with default textarea metrics, so the painted
             text and caret sat in different boxes and clicked lines missed. */
          /* @__PURE__ */ O("span", { className: "relative grid min-h-[1lh] w-full flex-1 ui-touch-editable leading-relaxed", children: [
            /* @__PURE__ */ a("span", { "aria-hidden": "true", className: "invisible col-start-1 row-start-1 block whitespace-pre-wrap break-words pb-[1lh]", children: `${Yt || E}​` }),
            /* @__PURE__ */ a(
              "span",
              {
                className: `pointer-events-none col-start-1 row-start-1 block whitespace-pre-wrap break-words pb-[1lh] ${yn ? "italic text-[color:var(--ui-text-muted)]" : ""}`,
                children: Yt || E
              }
            ),
            /* @__PURE__ */ a(
              "textarea",
              {
                ...Et,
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
            ...Et,
            placeholder: E,
            className: "block min-w-[72px] max-w-[400px] bg-transparent outline-none ui-touch-editable",
            style: { fieldSizing: "content", width: "auto", caretColor: "#2563eb" }
          }
        ) : /* @__PURE__ */ O(st, { children: [
          u === "chips" && !F ? /* @__PURE__ */ O("span", { className: "flex min-w-0 flex-1 flex-wrap items-center gap-1", children: [
            e.map((v) => /* @__PURE__ */ a(
              "span",
              {
                className: "inline-flex items-center rounded border border-[color:var(--ui-border)] bg-[var(--ui-card-bg)] px-1.5 py-0.5 text-[10px] text-[color:var(--ui-text)]",
                children: Q(v)
              },
              v
            )),
            e.length === 0 && /* @__PURE__ */ a("span", { className: "italic text-[color:var(--ui-text-muted)]", children: E })
          ] }) : /* @__PURE__ */ a(
            "span",
            {
              className: `pointer-events-none text-left ui-touch-editable ${kt ? "min-w-0 flex-1 truncate" : "absolute inset-y-0 inset-x-0 flex items-center truncate whitespace-nowrap"} ${yn ? "italic text-[color:var(--ui-text-muted)]" : ""}`,
              children: Yt || E
            }
          ),
          /* @__PURE__ */ a(
            "input",
            {
              ...Et,
              className: "absolute inset-0 h-full w-full bg-transparent text-transparent outline-none ui-touch-editable",
              style: kt ? { caretColor: "#2563eb", color: "transparent", paddingLeft: Ut, paddingRight: Ut + 16 } : { caretColor: "#2563eb", color: "transparent" }
            }
          )
        ] }),
        kt && /* @__PURE__ */ a(Hn, { className: "pointer-events-none h-3 w-3 shrink-0 text-[color:var(--ui-text-faint)]" }),
        Rn
      ]
    }
  );
}
function uc({
  value: e,
  onChange: t,
  triggerLabel: n = "Filter",
  triggerIcon: r,
  placeholder: i = "Filter…",
  collapsedWidth: s = 88,
  expandedWidth: c = 200,
  variant: u = "subtle",
  triggerCollapse: p = !1,
  iconWithLabel: y = !0,
  triggerReveal: d = !1,
  theme: m,
  active: l = !1,
  autoFocus: h = !1,
  onExpandedChange: f,
  stretch: b = !1,
  actions: x,
  leadingIcon: E,
  showClear: I = !0,
  onSubmit: Z,
  onCancel: L,
  cancelOnEscape: re = !1,
  cancelOnOutside: R = !1,
  className: J = "",
  "aria-label": V
}) {
  const [D, j] = te(h), _ = w(D);
  _.current = D;
  const q = w(null), ue = w(null), ae = w(null), pe = Lr(), ke = mt(), he = de(9, 13, ke), fe = W(($) => {
    _.current !== $ && (_.current = $, j($), f == null || f($));
  }, [f]), ie = W(($ = !1) => {
    var U;
    fe(!1), (U = ue.current) == null || U.blur(), $ && requestAnimationFrame(() => {
      var A;
      return (A = ae.current) == null ? void 0 : A.focus();
    });
  }, [fe]), G = W(() => {
    const $ = ue.current;
    if (!$) return;
    $.focus({ preventScroll: !0 });
    const U = $.value.length;
    $.setSelectionRange(U, U);
  }, []), Se = W(() => {
    _.current || yo(() => fe(!0)), G();
  }, [fe, G]);
  se(() => {
    h && !_.current && fe(!0);
  }, [h, fe]), Ve(() => {
    h && D && G();
  }, [h, D, G]), se(() => {
    var A;
    if (!D) return;
    const $ = ((A = q.current) == null ? void 0 : A.ownerDocument) ?? document, U = (ee) => {
      var Pe;
      const le = ee.target;
      le && ((Pe = q.current) != null && Pe.contains(le) || (R && (L == null || L()), ie()));
    };
    return $.addEventListener("pointerdown", U, !0), () => $.removeEventListener("pointerdown", U, !0);
  }, [D, ie, R, L]);
  const k = W(($) => {
    var A;
    if (!D) return;
    const U = $.relatedTarget;
    U && ((A = q.current) != null && A.contains(U)) || (R && (L == null || L()), ie());
  }, [D, ie, R, L]), Ie = W(($) => {
    if ($.key === "Enter") {
      if ($.preventDefault(), Kt($)) return;
      Z == null || Z(e), ie(!0);
      return;
    }
    $.key === "Escape" && ($.preventDefault(), $.stopPropagation(), re ? L == null || L() : t(""), ie(!0));
  }, [t, ie, re, L, Z, e]), Ee = r === void 0 ? /* @__PURE__ */ a(rr, { className: "w-3.5 h-3.5" }) : r, ce = E === void 0 ? Ee : E, et = 8 + (((x == null ? void 0 : x.length) || 0) + (I && e ? 1 : 0)) * (pe.box + 2), Qe = ($) => /* @__PURE__ */ a(
    "span",
    {
      style: { width: pe.icon, height: pe.icon },
      className: "flex items-center justify-center [&>svg]:w-full [&>svg]:h-full",
      children: $
    }
  );
  return /* @__PURE__ */ a(
    Qr,
    {
      expanded: D,
      collapsedWidth: s,
      expandedWidth: c,
      rootRef: q,
      shrink: !0,
      stretch: b,
      "data-morph-search": !0,
      "data-theme": m,
      "data-expanded": D ? "true" : "false",
      className: J,
      onBlur: k,
      trigger: /* @__PURE__ */ a(
        Bn,
        {
          ref: ae,
          type: "button",
          variant: u,
          size: "minimal",
          theme: m,
          icon: Ee,
          collapse: p,
          iconWithLabel: y,
          revealOnHover: d,
          active: l,
          keepLabelOnActive: !0,
          onClick: Se,
          className: `${p ? "w-auto" : "w-full"} ${b ? "justify-center" : "justify-start"} ${D ? "pointer-events-none" : ""}`,
          tabIndex: D ? -1 : 0,
          "aria-expanded": D,
          "aria-label": V || n,
          "data-morph-search-trigger": !0,
          children: /* @__PURE__ */ a("span", { className: `min-w-0 ${p ? "" : "truncate"}`, children: n })
        }
      ),
      field: /* @__PURE__ */ O(st, { children: [
        ce && /* @__PURE__ */ a(
          "span",
          {
            className: "ui-icon absolute top-1/2 -translate-y-1/2 pointer-events-none",
            style: { left: he, width: pe.icon, height: pe.icon },
            children: Qe(ce)
          }
        ),
        /* @__PURE__ */ a(
          "input",
          {
            ref: ue,
            value: e,
            onChange: ($) => t($.target.value),
            onKeyDown: Ie,
            placeholder: i,
            "aria-label": V || i,
            tabIndex: D ? 0 : -1,
            "data-morph-search-input": !0,
            style: { paddingLeft: ce ? he + pe.icon + 6 : 10, paddingRight: et },
            className: `${ar("sm")} w-full`
          }
        ),
        /* @__PURE__ */ O("span", { className: "absolute right-1 top-1/2 -translate-y-1/2 flex items-center gap-0.5", children: [
          x == null ? void 0 : x.map(($) => /* @__PURE__ */ a(
            "button",
            {
              type: "button",
              "aria-label": $.label,
              title: $.label,
              tabIndex: D ? 0 : -1,
              onMouseDown: (U) => U.preventDefault(),
              onClick: () => {
                $.onClick(e, { close: () => ie(!0) }), $.keepOpen || ie(!0);
              },
              style: { width: pe.box, height: pe.box },
              className: "flex items-center justify-center rounded text-zinc-400 hover:text-zinc-700",
              "data-morph-search-action": $.key,
              children: Qe($.icon)
            },
            $.key
          )),
          I && e && /* @__PURE__ */ a(
            "button",
            {
              type: "button",
              "aria-label": "Clear",
              tabIndex: D ? 0 : -1,
              onClick: () => {
                var $;
                t(""), ($ = ue.current) == null || $.focus({ preventScroll: !0 });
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
function Gc({
  triggerLabel: e,
  triggerIcon: t = /* @__PURE__ */ a(lr, { className: "w-3.5 h-3.5" }),
  fieldIcon: n = null,
  actions: r = [],
  onSubmit: i,
  onCancel: s,
  clearOnSubmit: c = !0,
  clearOnCancel: u = !0,
  onChange: p,
  value: y,
  variant: d = "primary",
  triggerCollapse: m = !1,
  iconWithLabel: l = !0,
  ...h
}) {
  const f = (E) => {
    i == null || i(E), c && p("");
  }, b = () => {
    s == null || s(), u && p("");
  }, x = [
    ...r,
    ...i ? [{
      key: "submit",
      label: "Submit",
      icon: /* @__PURE__ */ a(ur, { className: "w-3.5 h-3.5" }),
      onClick: f
    }] : [],
    ...s ? [{
      key: "cancel",
      label: "Cancel",
      icon: /* @__PURE__ */ a(Kn, { className: "w-3.5 h-3.5" }),
      onClick: b
    }] : []
  ];
  return /* @__PURE__ */ a(
    uc,
    {
      ...h,
      value: y,
      onChange: p,
      triggerLabel: e,
      triggerIcon: t,
      triggerCollapse: m,
      iconWithLabel: l,
      leadingIcon: n,
      actions: x,
      showClear: !1,
      variant: d,
      onSubmit: i ? f : void 0,
      onCancel: s ? b : void 0,
      cancelOnEscape: !!s,
      cancelOnOutside: !!s
    }
  );
}
const Yc = ({
  expanded: e,
  controlsId: t,
  label: n,
  onToggle: r,
  testId: i,
  id: s,
  buttonRef: c,
  className: u = ""
}) => {
  const { box: p, icon: y } = Lr();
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
      "data-testid": i,
      onClick: (d) => {
        d.stopPropagation(), r();
      },
      style: { width: p, height: p },
      className: `pointer-events-auto inline-flex shrink-0 items-center justify-center rounded text-[color:var(--ui-text-muted)] transition-colors hover:bg-[var(--ui-card-hover)] hover:text-[color:var(--ui-text-strong)] active:bg-[var(--ui-card-hover)] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[color:var(--ui-accent-solid)] ${u}`,
      children: e ? /* @__PURE__ */ a(Hn, { width: y, height: y, "aria-hidden": "true" }) : /* @__PURE__ */ a(Tr, { width: y, height: y, "aria-hidden": "true" })
    }
  );
};
export {
  jc as $,
  Kt as A,
  it as B,
  Ac as C,
  Lr as D,
  mt as E,
  Di as F,
  As as G,
  de as H,
  gc as I,
  ar as J,
  Xo as K,
  Ri as L,
  uc as M,
  Nc as N,
  Dc as O,
  Wc as P,
  ui as Q,
  Yc as R,
  tc as S,
  jt as T,
  pr as U,
  jo as V,
  Nn as W,
  zi as X,
  Ot as Y,
  Ro as Z,
  On as _,
  hr as a,
  an as a$,
  Pc as a0,
  wc as a1,
  kc as a2,
  Ki as a3,
  Ic as a4,
  hs as a5,
  Yr as a6,
  gr as a7,
  ln as a8,
  br as a9,
  Oo as aA,
  Vs as aB,
  is as aC,
  yi as aD,
  qo as aE,
  Si as aF,
  Sc as aG,
  di as aH,
  sc as aI,
  vc as aJ,
  Pr as aK,
  Js as aL,
  Hi as aM,
  Ti as aN,
  It as aO,
  $n as aP,
  Qs as aQ,
  ic as aR,
  un as aS,
  no as aT,
  nc as aU,
  Ho as aV,
  zo as aW,
  mn as aX,
  bi as aY,
  Xs as aZ,
  _o as a_,
  Ts as aa,
  jr as ab,
  Es as ac,
  Is as ad,
  Bn as ae,
  Mc as af,
  Ps as ag,
  Yi as ah,
  Hc as ai,
  Wo as aj,
  qr as ak,
  Rr as al,
  Vi as am,
  Bi as an,
  Tc as ao,
  cr as ap,
  qi as aq,
  ji as ar,
  Wr as as,
  Lc as at,
  Ec as au,
  Cc as av,
  zr as aw,
  Zs as ax,
  Vo as ay,
  Us as az,
  Gc as b,
  to as b0,
  bc as b1,
  li as b2,
  rs as b3,
  cc as b4,
  yc as b5,
  mr as b6,
  $c as b7,
  Kr as b8,
  Gr as b9,
  $s as ba,
  Ar as bb,
  Oi as bc,
  _i as bd,
  os as be,
  Fo as bf,
  fr as c,
  Oc as d,
  Kc as e,
  Bc as f,
  qc as g,
  Rc as h,
  _c as i,
  zc as j,
  xc as k,
  Rs as l,
  Ls as m,
  Ms as n,
  Bs as o,
  Ws as p,
  Fs as q,
  Fc as r,
  Os as s,
  _s as t,
  gn as u,
  qs as v,
  Hs as w,
  Ji as x,
  Hr as y,
  Wn as z
};
