"use client";
var ao = Object.defineProperty;
var lo = (e, t, n) => t in e ? ao(e, t, { enumerable: !0, configurable: !0, writable: !0, value: n }) : e[t] = n;
var ir = (e, t, n) => lo(e, typeof t != "symbol" ? t + "" : t, n);
import { jsx as m, jsxs as ee, Fragment as Ht } from "react/jsx-runtime";
import Vn, { useState as se, useEffect as ue, useContext as Lr, createContext as hn, useRef as $, useCallback as D, useLayoutEffect as lt, useMemo as be, useId as uo, useImperativeHandle as fo } from "react";
import { getDefaultTheme as ho, GridCellKind as Tt, TextCellEntry as go, drawTextCell as Mi, CompactSelection as sr, DataEditorWithDomCells as po } from "@glideapps/glide-data-grid";
import { GridCellKind as Ma } from "@glideapps/glide-data-grid";
import { Minus as mo, Check as Rr, X as Dr, Plus as Ir, ChevronDown as Yn, Search as Tr, Info as bo, Anchor as vo, Copy as yo, ClipboardPaste as wo, Trash2 as xo, Scissors as ko, ChevronRight as So } from "lucide-react";
import * as An from "@radix-ui/react-dropdown-menu";
import { createPortal as Co, flushSync as To } from "react-dom";
import { computePosition as Eo, offset as Mo, flip as $o, shift as No, size as Ao } from "@floating-ui/react-dom";
const Jn = typeof window < "u", Ft = Jn && window.matchMedia("(pointer: coarse)").matches;
Jn && (window.matchMedia("(any-pointer: coarse)").matches || navigator.maxTouchPoints > 0);
let $i = 0.5;
const ii = /* @__PURE__ */ new Set();
function Ni() {
  return $i;
}
function Bt() {
  const [, e] = se(0);
  return ue(() => {
    const t = () => e((n) => n + 1);
    return ii.add(t), () => {
      ii.delete(t);
    };
  }, []), $i;
}
function ve(e, t, n) {
  return Ft ? Math.round(e + (t - e) * n) : e;
}
function wr(e, t) {
  const n = Bt();
  return Ft && n > 0 ? {
    padding: `${ve(e.py, t.py, n)}px ${ve(e.px, t.px, n)}px`,
    fontSize: `${ve(e.fs, t.fs, n)}px`
  } : { padding: `${e.py}px ${e.px}px`, fontSize: `${e.fs}px` };
}
function Pr() {
  const e = Bt(), t = Ft && e > 0;
  return {
    box: t ? ve(28, 36, e) : 20,
    icon: t ? ve(16, 20, e) : 14
  };
}
const Lo = /* @__PURE__ */ new Set();
Jn && window.addEventListener("pointerdown", (e) => {
  e.pointerType, Lo.forEach((t) => t());
}, !0);
const Ai = ["(any-hover: hover)", "(any-pointer: fine)"];
function Li() {
  return Jn ? Ai.some((e) => window.matchMedia(e).matches) : !1;
}
let oi = Li();
const Ro = /* @__PURE__ */ new Set();
function ci(e) {
  oi !== e && (oi = e, Ro.forEach((t) => t()));
}
var Ei;
if (Jn) {
  const e = () => ci(Li());
  for (const c of Ai) {
    const a = window.matchMedia(c);
    (Ei = a.addEventListener) == null || Ei.call(a, "change", e);
  }
  window.addEventListener("focus", e), document.addEventListener("visibilitychange", e);
  const t = window.setInterval(() => {
    document.visibilityState === "visible" && e();
  }, 2e3);
  window.addEventListener("pagehide", () => window.clearInterval(t)), window.addEventListener("keydown", (c) => {
    c.isComposing || c.keyCode !== 229 && (c.key === "Enter" || c.key === "Backspace" || c.key === "Process" || c.key === "Unidentified" || ci(!0));
  });
  let n = null, r = null;
  const i = "__penClick", o = /* @__PURE__ */ new Set(["color", "file", "date", "datetime-local", "month", "time", "week"]);
  window.addEventListener("pointerdown", (c) => {
    c.pointerType !== "pen" || c.button !== 0 || (n = { x: c.clientX, y: c.clientY });
  }, !0), window.addEventListener("pointerup", (c) => {
    if (c.pointerType !== "pen") return;
    const a = n;
    if (n = null, !a || Math.hypot(c.clientX - a.x, c.clientY - a.y) > 8) return;
    const d = c.target;
    if (!d || !d.isConnected) return;
    if (d instanceof HTMLInputElement && o.has(d.type)) {
      try {
        d.showPicker();
      } catch {
      }
      return;
    }
    const u = new MouseEvent("click", { bubbles: !0, cancelable: !0, view: window });
    u[i] = !0, r = { x: c.clientX, y: c.clientY, time: Date.now() }, d.dispatchEvent(u);
  }, !0), window.addEventListener("click", (c) => {
    c[i] || r && Date.now() - r.time < 1e3 && Math.hypot(c.clientX - r.x, c.clientY - r.y) < 12 && (c.preventDefault(), c.stopPropagation());
  }, !0);
}
const Do = 'a[href], button, input, select, textarea, [tabindex], [contenteditable="true"], [role="button"], [role="link"], [role="menuitem"], [role="option"], [role="checkbox"], [role="radio"], [role="switch"], [role="tab"]', Io = 'a[href], button:not(:disabled), input:not(:disabled), select:not(:disabled), textarea:not(:disabled), [tabindex]:not([tabindex="-1"]), [contenteditable="true"]', Po = 2, Ho = 4, ar = /* @__PURE__ */ new WeakMap();
function Er(e) {
  if (!e || typeof e != "object") return !1;
  const t = e;
  return t.nodeType === 1 && typeof t.closest == "function" && typeof t.querySelectorAll == "function" && !!t.ownerDocument;
}
function Dn(e) {
  if (!Er(e)) return !1;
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
function Oo(e) {
  var r;
  if (!Dn(e) || !e.isConnected) return !1;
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
function Hr(e) {
  if (!Dn(e) || !e.isConnected) return { next: [], prev: [] };
  const t = e.ownerDocument, n = Array.from(t.querySelectorAll(Io)).filter((o) => Dn(o) && o !== e && !e.contains(o) && Oo(o)), r = [], i = [];
  for (const o of n) {
    const c = e.compareDocumentPosition(o);
    c & Ho ? r.push(o) : c & Po && i.unshift(o);
  }
  return { next: r, prev: i };
}
function Fo(e) {
  let t = null;
  if (Er(e))
    t = e;
  else if (e && typeof e == "object") {
    const r = e.parentElement;
    Er(r) && (t = r);
  }
  if (!t) return null;
  const n = t.closest(Do);
  return Dn(n) ? n : Dn(t) ? t : null;
}
function Bo(e) {
  return ar.get(e);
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
function Or(e) {
  let t = e ? Bo(e) : void 0;
  if (t || (t = _o(), e && ar.set(e, t)), !e || typeof e.addEventListener != "function" || t.installed) return t;
  t.installed = !0;
  const n = (a) => ({
    el: a,
    seq: ++t.seq,
    ...Hr(a)
  }), r = (a) => {
    t.lastRestore = null;
    const d = Fo(a.target);
    t.pointer = d ? n(d) : null;
  }, i = (a) => {
    const d = a.target;
    Dn(d) && d !== e.body && (t.lastRestore = null, t.focused = n(d));
  }, o = () => Ko(e);
  e.addEventListener("pointerdown", r, !0), e.addEventListener("click", r, !0), e.addEventListener("focusin", i, !0);
  const c = e.defaultView;
  return c == null || c.addEventListener("pagehide", o), c == null || c.addEventListener("beforeunload", o), t.cleanup = () => {
    e.removeEventListener("pointerdown", r, !0), e.removeEventListener("click", r, !0), e.removeEventListener("focusin", i, !0), c == null || c.removeEventListener("pagehide", o), c == null || c.removeEventListener("beforeunload", o);
  }, t;
}
function Ko(e) {
  var n;
  if (!e) return;
  const t = ar.get(e);
  if (t)
    try {
      (n = t.cleanup) == null || n.call(t);
    } finally {
      t.cleanup = null, t.installed = !1, t.pointer = null, t.focused = null, t.lastRestore = null, ar.delete(e);
    }
}
typeof document < "u" && Or(document);
const Fr = hn(null), Wo = Fr.Provider;
function qo({ value: e, children: t }) {
  return e != null && e.document && Or(e.document), /* @__PURE__ */ m(Wo, { value: e, children: t });
}
Object.assign(Fr, {
  Provider: qo
});
function Br() {
  const e = Lr(Fr);
  return e != null && e.document && Or(e.document), e;
}
function Ri() {
  const e = Br();
  return e ? e.document.body : null;
}
function _r() {
  const e = Br();
  return e ? e.document : typeof document < "u" ? document : null;
}
function Di() {
  return Br() ?? (typeof window < "u" ? window : null);
}
const yn = 220, Kr = "cubic-bezier(0.32, 0.72, 0, 1)", Wr = 170, qr = 0.94;
function xr(e) {
  return e === !1 || typeof window > "u" ? !1 : !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
function Ii(e, t) {
  const n = t.left + t.width / 2, r = t.top + t.height / 2;
  return {
    x: n < e.left ? 0 : n > e.left + e.width ? 1 : 0.5,
    y: r < e.top ? 0 : r > e.top + e.height ? 1 : 0.5
  };
}
function Pi(e, t) {
  const n = (t == null ? void 0 : t()) ?? null;
  if (!n) return { x: 0.5, y: 0.5 };
  const r = e.getBoundingClientRect();
  return Ii({ left: r.left, top: r.top, width: r.width, height: r.height }, n);
}
function Go(e, t, n, r) {
  const i = ++e.current;
  t.style.visibility = "", t.style.pointerEvents = "", t.style.transition = "none", t.style.transformOrigin = "50% 50%", t.style.transform = `scale(${qr})`, t.style.opacity = "0", t.getBoundingClientRect(), requestAnimationFrame(() => {
    e.current === i && requestAnimationFrame(() => {
      if (e.current !== i) return;
      const o = Pi(t, n);
      t.style.transformOrigin = `${o.x * 100}% ${o.y * 100}%`, t.style.transition = `transform ${yn}ms ${Kr}, opacity ${Wr}ms ease`, t.style.transform = "none", t.style.opacity = "", window.setTimeout(() => {
        e.current === i && (t.style.transition = "", t.style.transform = "", t.style.transformOrigin = "", t.style.opacity = "");
      }, yn + 60);
    });
  });
}
function zo(e, t, n, r) {
  const i = ++e.current, o = { transition: t.style.transition, transform: t.style.transform, transformOrigin: t.style.transformOrigin, opacity: t.style.opacity, pointerEvents: t.style.pointerEvents, visibility: t.style.visibility }, c = Pi(t, n);
  t.style.transition = `transform ${yn}ms ${Kr}, opacity ${Wr}ms ease`, t.style.transformOrigin = `${c.x * 100}% ${c.y * 100}%`, t.style.transform = `scale(${qr})`, t.style.opacity = "0", t.style.pointerEvents = "none", window.setTimeout(() => {
    e.current === i && (t.style.visibility = "hidden", r == null || r(), requestAnimationFrame(() => {
      e.current !== i || t.isConnected || (t.style.transition = o.transition, t.style.transform = o.transform, t.style.transformOrigin = o.transformOrigin, t.style.opacity = o.opacity, t.style.pointerEvents = o.pointerEvents, t.style.visibility = o.visibility);
    }));
  }, yn + 60);
}
function jo(e, t, n) {
  const r = e.cloneNode(!0), i = e.getBoundingClientRect(), o = i.width > 0 || i.height > 0 ? i : n ?? i;
  r.setAttribute("data-morph-clone", ""), r.setAttribute("aria-hidden", "true"), r.style.pointerEvents = "none", r.style.position = "fixed", r.style.left = `${o.left}px`, r.style.top = `${o.top}px`, r.style.margin = "0", r.style.visibility = "visible", r.style.transition = "none";
  const c = (t == null ? void 0 : t()) ?? null, a = c ? Ii({ left: o.left, top: o.top, width: o.width, height: o.height }, c) : { x: 0.5, y: 0.5 };
  r.style.transformOrigin = `${a.x * 100}% ${a.y * 100}%`, e.ownerDocument.body.appendChild(r), r.getBoundingClientRect(), requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      r.isConnected && (r.style.transition = `transform ${yn}ms ${Kr}, opacity ${Wr}ms ease`, r.style.transform = `scale(${qr})`, r.style.opacity = "0", window.setTimeout(() => {
        r.isConnected && r.remove();
      }, yn + 60));
    });
  });
}
function Hi(e) {
  const t = $(null), [n, r] = se(!1), i = $(null), o = $(0), c = D((p) => {
    if (e.ref && (e.ref.current = p), p) {
      o.current = 0, t.current = p;
      const N = p.getBoundingClientRect();
      (N.width > 0 || N.height > 0) && (i.current = { left: N.left, top: N.top, width: N.width, height: N.height }), r(!0);
      return;
    }
    const x = t.current, T = ++o.current;
    queueMicrotask(() => {
      T === o.current && t.current === x && (t.current = null, r(!1), !(!x || !e.cloneOnUnmount || !d.current) && x.style.visibility !== "hidden" && xr(y.current) && jo(x, l.current, i.current));
    });
  }, []), a = D(() => {
    const p = t.current;
    if (!p || getComputedStyle(p).transform !== "none") return;
    const x = p.getBoundingClientRect();
    (x.width > 0 || x.height > 0) && (i.current = { left: x.left, top: x.top, width: x.width, height: x.height });
  }, []), d = $(e.visible);
  d.current = e.visible;
  const u = $(e.visible), l = $(e.anchor ?? null);
  l.current = e.anchor ?? null;
  const f = $(e.onClosed);
  f.current = e.onClosed;
  const y = $(e.morph !== !1);
  y.current = e.morph !== !1;
  const k = $(0);
  return lt(() => {
    if (!n || !d.current || !xr(y.current)) return;
    const p = t.current;
    p && Go(k, p, l.current);
  }, [n, e.visible]), ue(() => {
    if (!n || !d.current) return;
    let p = 0;
    const x = () => {
      p = 0, a(), p = requestAnimationFrame(x);
    };
    return p = requestAnimationFrame(x), () => {
      p && cancelAnimationFrame(p);
    };
  }, [n, a]), lt(() => {
    var T;
    const p = u.current;
    if (u.current = e.visible, e.visible || !p) return;
    const x = t.current;
    if (!x || !xr(y.current)) {
      (T = f.current) == null || T.call(f);
      return;
    }
    zo(k, x, l.current, () => {
      var N;
      return (N = f.current) == null ? void 0 : N.call(f);
    });
  }, [e.visible]), ue(() => {
    if (!n || !d.current) return;
    const p = (x) => {
      const T = t.current;
      T && T.contains(x.target) && x.stopImmediatePropagation();
    };
    return document.addEventListener("wheel", p, { capture: !0 }), () => document.removeEventListener("wheel", p, { capture: !0 });
  }, [n]), ue(() => {
    if (!n || !d.current) return;
    const p = (x) => {
      const T = t.current;
      T && T.contains(x.target) && x.stopImmediatePropagation();
    };
    return document.addEventListener("touchmove", p, { capture: !0 }), () => document.removeEventListener("touchmove", p, { capture: !0 });
  }, [n]), c;
}
let Mn = null;
function Yo(e) {
  return Mn == null || Mn(), Mn = e, () => {
    Mn === e && (Mn = null);
  };
}
function Uo(e) {
  const t = e.visualViewport;
  return t ? { x: t.offsetLeft, y: t.offsetTop, width: t.width, height: t.height } : { x: 0, y: 0, width: e.innerWidth, height: e.innerHeight };
}
function or(e, t) {
  const n = getComputedStyle(e.documentElement).getPropertyValue(t).trim(), r = Number.parseFloat(n);
  return Number.isFinite(r) ? r : 0;
}
function Vo(e) {
  return e ? {
    left: or(e, "--ui-safe-area-left"),
    right: or(e, "--ui-safe-area-right"),
    top: or(e, "--ui-safe-area-top"),
    bottom: or(e, "--ui-safe-area-bottom")
  } : { left: 0, right: 0, top: 0, bottom: 0 };
}
function Xo(e, t, n, r = 1) {
  const i = {
    x: n.left,
    y: n.top,
    width: Math.max(0, t.width - n.left - n.right),
    height: Math.max(0, t.height - n.top - n.bottom)
  }, o = Math.max(e.x, i.x), c = Math.max(e.y, i.y), a = Math.min(e.x + e.width, i.x + i.width), d = Math.min(e.y + e.height, i.y + i.height), u = {
    x: o,
    y: c,
    width: Math.max(0, a - o),
    height: Math.max(0, d - c)
  };
  return { visual: e, layout: t, safe: n, usable: u, scale: r > 0 ? r : 1 };
}
function In(e) {
  var o;
  const t = Uo(e), n = { x: 0, y: 0, width: e.innerWidth, height: e.innerHeight }, r = Vo(e.document), i = typeof ((o = e.visualViewport) == null ? void 0 : o.scale) == "number" && e.visualViewport.scale > 0 ? e.visualViewport.scale : 1;
  return Xo(t, n, r, i);
}
function Oi(e) {
  const t = (a) => Math.round(a), n = (a) => Math.round(a * 100) / 100, { visual: r, layout: i, safe: o, usable: c } = e;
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
const Un = /* @__PURE__ */ new WeakMap();
function Qo(e, t) {
  const n = Un.get(e);
  if (!n) return;
  n.raf = 0;
  const r = In(e), i = Oi(r);
  if (i !== n.lastKey) {
    n.lastKey = i;
    for (const o of [...t]) o(r);
  }
}
function Jo(e) {
  const t = /* @__PURE__ */ new Set(), n = In(e), r = {
    refs: 0,
    callbacks: t,
    lastKey: Oi(n),
    raf: 0,
    cleanup: () => {
    }
  }, i = () => {
    if (r.raf) return;
    const a = typeof e.requestAnimationFrame == "function" ? e.requestAnimationFrame.bind(e) : (d) => setTimeout(() => d(Date.now()), 0);
    r.raf = a(() => Qo(e, t));
  }, o = e.visualViewport, c = e.document;
  return o == null || o.addEventListener("resize", i), o == null || o.addEventListener("scroll", i), e.addEventListener("resize", i), e.addEventListener("orientationchange", i), e.addEventListener("pageshow", i), c == null || c.addEventListener("focusin", i, !0), c == null || c.addEventListener("focusout", i, !0), r.cleanup = () => {
    o == null || o.removeEventListener("resize", i), o == null || o.removeEventListener("scroll", i), e.removeEventListener("resize", i), e.removeEventListener("orientationchange", i), e.removeEventListener("pageshow", i), c == null || c.removeEventListener("focusin", i, !0), c == null || c.removeEventListener("focusout", i, !0), r.raf && (typeof e.cancelAnimationFrame == "function" ? e.cancelAnimationFrame(r.raf) : clearTimeout(r.raf));
  }, Un.set(e, r), r;
}
function Zo(e, t) {
  let n = Un.get(e);
  return n || (n = Jo(e)), n.refs += 1, n.callbacks.add(t), t(In(e)), () => {
    const r = Un.get(e);
    r && (r.callbacks.delete(t), r.refs = Math.max(0, r.refs - 1), !(r.refs > 0) && (r.cleanup(), Un.delete(e)));
  };
}
function ec({
  anchorRef: e,
  panelRef: t,
  open: n,
  contentRef: r,
  anchorRectRef: i,
  gap: o = 4,
  padding: c = 8,
  maxHeight: a,
  minHeight: d = 32,
  onPosition: u
}) {
  const l = Di(), f = $(l);
  f.current = l;
  const y = $(u);
  y.current = u, lt(() => {
    if (!n) return;
    let k = 0, p = !1;
    const x = () => {
      k || (k = requestAnimationFrame(T));
    }, T = () => {
      if (k = 0, p) return;
      const Q = f.current, K = e.current, B = t.current;
      if (!Q || !K || !B || !B.isConnected) return;
      const U = (r == null ? void 0 : r.current) ?? B, ne = In(Q).usable, ie = a ?? Number.POSITIVE_INFINITY, Le = Math.min(d, ie), Ie = Math.max(0, B.offsetHeight - U.offsetHeight), me = Math.max(Le, Math.ceil(U.scrollHeight + Ie)), Ze = Math.min(me, ie);
      B.style.maxHeight = `${Ze}px`;
      let de = Ze;
      const j = i == null ? void 0 : i.current;
      Eo(j ? {
        getBoundingClientRect: () => ({
          left: j.left,
          top: j.top,
          width: j.width,
          height: j.height,
          right: j.left + j.width,
          bottom: j.top + j.height,
          x: j.left,
          y: j.top,
          toJSON: () => {
          }
        })
      } : K, B, {
        strategy: "fixed",
        placement: "bottom-start",
        middleware: [
          Mo(o),
          // Flip vertically only. Horizontal overflow should move the panel
          // just enough to fit, without switching to end alignment.
          $o({ boundary: ne, padding: c, crossAxis: !1, flipAlignment: !1, fallbackStrategy: "bestFit" }),
          No({ boundary: ne, padding: c }),
          Ao({
            boundary: ne,
            padding: c,
            apply({ availableHeight: ke }) {
              de = Math.max(Le, Math.floor(Math.min(ie, ke))), B.style.maxHeight = `${de}px`;
            }
          })
        ]
      }).then(({ x: ke, y: Ge, placement: S }) => {
        p || !Number.isFinite(ke) || !Number.isFinite(Ge) || y.current({
          top: Math.round(Ge),
          left: Math.round(ke),
          maxH: de,
          side: S.startsWith("top") ? "top" : "bottom",
          ready: !0
        });
      });
    };
    T();
    const N = f.current, H = (N == null ? void 0 : N.document) ?? null, Y = (Q) => {
      const K = Q ?? (N ? In(N) : null);
      K && K.scale > 1 || x();
    }, R = (Q) => {
      var B, U;
      const K = Q.target;
      K && ((B = t.current) != null && B.contains(K) || (U = r == null ? void 0 : r.current) != null && U.contains(K)) || x();
    }, z = N ? Zo(N, Y) : () => {
    };
    H == null || H.addEventListener("scroll", R, { capture: !0, passive: !0 });
    let P = null;
    return typeof ResizeObserver < "u" && (P = new ResizeObserver(() => x()), e.current && P.observe(e.current), t.current && P.observe(t.current), r != null && r.current && P.observe(r.current)), () => {
      p = !0, k && cancelAnimationFrame(k), z(), H == null || H.removeEventListener("scroll", R, { capture: !0 }), P == null || P.disconnect();
    };
  }, [n, e, t, r, i, o, c, a, d]);
}
const tc = 14, nc = 900, Fi = 1e3;
let Nn = { at: 0, target: null, x: 0, y: 0 };
typeof document < "u" && document.addEventListener("pointerdown", (e) => {
  Nn = { at: Date.now(), target: e.target, x: e.clientX, y: e.clientY };
}, !0);
const rc = 12;
function ic(e, t) {
  const n = Date.now() - Nn.at < Fi, r = Math.hypot(t.clientX - Nn.x, t.clientY - Nn.y) <= rc, i = !!Nn.target && e.contains(Nn.target);
  return Ft && n && r && !i;
}
function Bi() {
  const e = $(!1);
  return { onClick: (r) => {
    const i = r.currentTarget;
    e.current = !!i && ic(i, r);
  }, takeGhost: () => {
    const r = e.current;
    return e.current = !1, r;
  } };
}
function _i(e, t = !1) {
  const n = Bi(), r = $(null), i = $(0), o = (l, f, y) => {
    let k = 0;
    const p = () => {
      l.removeEventListener("click", x, !0), l.removeEventListener("pointerdown", T, !0), k && window.clearTimeout(k);
    }, x = (N) => {
      if (Math.hypot(N.clientX - f, N.clientY - y) > 14) {
        p();
        return;
      }
      N.preventDefault(), N.stopImmediatePropagation(), p();
    }, T = () => p();
    l.addEventListener("click", x, !0), l.addEventListener("pointerdown", T, !0), k = window.setTimeout(p, 600);
  }, c = (l) => {
    !Ft || t || l.pointerType !== "touch" || (r.current = { x: l.clientX, y: l.clientY, t: Date.now(), doc: l.currentTarget.ownerDocument });
  }, a = (l) => {
    if (!Ft || t || l.pointerType !== "touch") return;
    const f = r.current;
    if (r.current = null, !f) return;
    if (Math.hypot(l.clientX - f.x, l.clientY - f.y) > tc) {
      o(f.doc, l.clientX, l.clientY);
      return;
    }
    if (Date.now() - f.t > nc) return;
    i.current = Date.now();
    const y = l.currentTarget;
    e(), y.click(), o(f.doc, l.clientX, l.clientY);
  }, d = () => {
    r.current = null;
  }, u = () => Date.now() - i.current < Fi;
  return {
    onPointerDown: c,
    onPointerUp: a,
    onPointerCancel: d,
    onClick: n.onClick,
    takeGhost: n.takeGhost,
    suppressSelect: u
  };
}
const oc = hn(null);
function On() {
  return Lr(oc);
}
function cc(e, t = "dark") {
  return e ? e.context === "surface" ? e.mode : e.mode === "light" ? "light" : e.accent === "emerald" ? "emerald" : e.accent === "blue" ? "blue" : "dark" : t;
}
function sc(e, t) {
  if (!t) return { theme: "dark", attrs: { "data-theme": "dark" } };
  if (t.context === "chrome") {
    const n = cc(t);
    return { theme: n, attrs: { "data-theme": n } };
  }
  return { theme: t.mode, attrs: { "data-mode": t.mode, "data-accent": t.accent } };
}
function ac(e) {
  return !e || e.context !== "chrome" && e.surface !== "accent" ? !1 : e.accent === "emerald" ? "emerald" : e.accent === "blue";
}
function lc(e) {
  const n = e.getBoundingClientRect().top + e.clientTop;
  return { top: n, bottom: n + e.clientHeight };
}
function uc(e, t, n, r) {
  let i = t;
  const o = e.querySelectorAll("[data-sticky-header], [data-submenu-back]");
  for (const c of o) {
    if (c === r || c.contains(r) || r.contains(c) || getComputedStyle(c).position !== "sticky") continue;
    const a = c.getBoundingClientRect();
    a.width <= 0 || a.height <= 0 || a.top <= t + 1 && a.bottom > t && (i = Math.max(i, Math.min(a.bottom, n)));
  }
  return i;
}
function dc(e, t) {
  const n = e.closest("[data-sticky-header]");
  return !n || !t.contains(n) ? null : getComputedStyle(n).position === "sticky" ? n : null;
}
function fc(e) {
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
function Xn(e, t = "nearest", n) {
  var T;
  if (!e) return;
  const r = e.ownerDocument.defaultView;
  if (r && typeof ((T = r.visualViewport) == null ? void 0 : T.scale) == "number" && r.visualViewport.scale > 1) return;
  const i = n ?? fc(e);
  if (!i || !i.contains(e)) return;
  const o = lc(i), c = dc(e, i), a = () => c ? o.top : uc(i, o.top, o.bottom, e);
  if (t === "center") {
    const N = e.getBoundingClientRect();
    i.scrollTop += N.top + N.height / 2 - (o.top + (o.bottom - o.top) / 2);
    for (let H = 0; H < 3; H++) {
      const Y = e.getBoundingClientRect(), R = a();
      if (Y.top < R - 0.5) i.scrollTop -= R - Y.top;
      else if (Y.bottom > o.bottom + 0.5) i.scrollTop += Y.bottom - o.bottom;
      else break;
    }
    return;
  }
  const d = getComputedStyle(e), u = parseFloat(d.scrollMarginBlockStart || d.scrollMarginTop || "0") || 0, l = parseFloat(d.scrollMarginBlockEnd || d.scrollMarginBottom || "0") || 0, f = () => ({ r: e.getBoundingClientRect(), occluded: a() }), { r: y, occluded: k } = f(), p = !!c && y.top <= o.top + 1 && y.bottom > o.top;
  let x = 0;
  if (!p && y.top - u < k)
    x = y.top - (k + u);
  else if (y.bottom + l > o.bottom) {
    x = y.bottom + l - o.bottom;
    const N = y.height + u + l <= o.bottom - k, H = k + (N ? u : 0);
    y.top - x < H && (x = y.top - H);
  }
  if (x !== 0) {
    i.scrollTop += x;
    for (let N = 0; N < 2; N++) {
      const H = f();
      if (!(!!c && H.r.top <= o.top + 1 && H.r.bottom > o.top) && H.r.top < H.occluded - 0.5)
        i.scrollTop += H.r.top - H.occluded;
      else break;
    }
  }
}
function hc({
  open: e,
  row: t,
  block: n = "nearest",
  scroller: r,
  ready: i
}) {
  const o = $(!1), c = $(!1), a = $(!1), d = $({ row: t, scroller: r, block: n });
  d.current = { row: t, scroller: r, block: n };
  const u = D(() => {
    o.current = !0;
  }, []);
  return lt(() => {
    if (!e) {
      c.current = !1, a.current = !1, o.current = !1;
      return;
    }
    if (c.current) return;
    c.current = !0;
    const { row: l, scroller: f, block: y } = d.current, k = l();
    k && (Xn(k, y, (f == null ? void 0 : f()) ?? null), a.current = !0);
  }, [e]), ue(() => {
    if (!e || i !== !0 || !a.current) return;
    const l = requestAnimationFrame(() => {
      if (!a.current || (a.current = !1, o.current)) return;
      const { row: f, scroller: y } = d.current;
      Xn(f(), "nearest", (y == null ? void 0 : y()) ?? null);
    });
    return () => cancelAnimationFrame(l);
  }, [e, i]), { engagedRef: o, engage: u };
}
const Ki = "[data-sticky-header]";
function gc(e) {
  const t = e.querySelectorAll(Ki);
  if (t.length === 0) return;
  const n = getComputedStyle(e), r = e.getBoundingClientRect().top + e.clientTop + (parseFloat(n.paddingTop) || 0), i = e.scrollTop > 0;
  let o = null;
  for (const c of t) {
    const a = getComputedStyle(c), d = r + (parseFloat(a.top) || 0), u = c.getBoundingClientRect();
    i && a.position === "sticky" && u.width > 0 && u.height > 0 && u.top <= d + 1 ? (o && o.removeAttribute("data-stuck"), o = c) : c.removeAttribute("data-stuck");
  }
  o && o.setAttribute("data-stuck", "");
}
function pc(e) {
  const t = () => gc(e);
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
    for (const c of e.querySelectorAll(`${Ki}[data-stuck]`))
      c.removeAttribute("data-stuck");
  };
}
const mc = [];
function Ot(e, t) {
  const n = /* @__PURE__ */ new Map();
  t.forEach((c, a) => n.set(c, a));
  const r = [], i = [], o = /* @__PURE__ */ new Set();
  for (const c of e)
    o.has(c) || (o.add(c), n.has(c) ? r.push(c) : i.push(c));
  return r.sort((c, a) => n.get(c) - n.get(a)), [...r, ...i];
}
function bn(e, t) {
  if (e.length !== t.length) return !1;
  const n = new Set(e);
  return t.every((r) => n.has(r));
}
function bc(e, t, n, r = {}) {
  var o;
  const i = Ot(e, n);
  return (o = r.disabledIds) != null && o.includes(t) ? i : i.includes(t) ? i.filter((c) => c !== t) : r.max !== void 0 && i.length >= r.max ? i : Ot([...i, t], n);
}
function si(e, t, n, r, i = {}) {
  const o = Ot(e, r), c = new Set(t);
  if (!n) return o.filter((f) => !c.has(f));
  const a = new Set(r), d = new Set(i.disabledIds ?? []), u = i.max === void 0 ? 1 / 0 : Math.max(0, i.max - o.length), l = Ot([...c], r).filter((f) => a.has(f) && !o.includes(f) && !d.has(f)).slice(0, u);
  return l.length === 0 ? o : Ot([...o, ...l], r);
}
function ai(e, t) {
  if (t.length === 0) return "none";
  const n = new Set(e), r = t.reduce((i, o) => i + (n.has(o) ? 1 : 0), 0);
  return r === 0 ? "none" : r === t.length ? "all" : "some";
}
function vc(e, t, n) {
  if (!n) return 0;
  const r = new Set(t), i = new Set(n);
  return e.reduce((o, c) => o + (r.has(c) && !i.has(c) ? 1 : 0), 0);
}
function yc(e) {
  const {
    mode: t = "draft",
    selectedIds: n,
    itemIds: r,
    visibleIds: i,
    max: o,
    disabledIds: c,
    indicator: a = "box",
    onChange: d,
    onCommit: u,
    onToggle: l,
    onDraftChange: f
  } = e, [y, k] = se(() => Ot(n, r)), p = be(() => new Set(c ?? []), [c]), x = be(() => new Set(y), [y]), T = o !== void 0 && y.length >= o, N = !bn(y, n), H = D((U) => {
    if (p.has(U)) return;
    const ne = x.has(U), ie = bc(y, U, r, { max: o, disabledIds: c });
    bn(ie, y) || (k(ie), f == null || f(ie), l == null || l(U, !ne));
  }, [y, x, p, r, o, c, l, f]), Y = D((U) => {
    const ne = U.filter((Ie) => !p.has(Ie)), ie = ai(y, ne), Le = si(y, ne, ie !== "all", r, { max: o, disabledIds: c });
    bn(Le, y) || (k(Le), f == null || f(Le));
  }, [y, p, r, o, c, f]), R = D((U, ne = i ?? r) => {
    const ie = si(y, ne, U, r, { max: o, disabledIds: c });
    bn(ie, y) || (k(ie), f == null || f(ie));
  }, [y, i, r, o, c, f]), z = D(() => {
    y.length !== 0 && (k([]), f == null || f([]));
  }, [y, f]), P = D((U) => {
    k(Ot(U ?? n, r));
  }, [n, r]), Q = D(() => !u || bn(y, n) ? !1 : (u(Ot(y, r)), !0), [u, y, n, r]), K = D(() => !d || bn(y, n) ? !1 : (d(Ot(y, r)), !0), [d, y, n, r]), B = D((U) => ai(y, U), [y]);
  return {
    mode: t,
    indicator: a,
    draft: y,
    count: y.length,
    max: o,
    atMax: T,
    dirty: N,
    hiddenCount: vc(y, r, i),
    isSelected: (U) => x.has(U),
    isDisabled: (U) => p.has(U),
    canToggle: (U) => !p.has(U) && (x.has(U) || !T),
    toggle: H,
    toggleGroup: Y,
    setAll: R,
    clear: z,
    reset: P,
    commit: Q,
    flush: K,
    cancel: P,
    groupState: B
  };
}
hn(null);
const wc = mc;
function xc({ checked: e, size: t, tone: n = "accent", indeterminate: r = !1 }) {
  return /* @__PURE__ */ m(
    "span",
    {
      className: `ui-check-indicator ${e || r ? "ui-check-indicator-checked" : ""} ${n === "danger" ? "ui-check-tone-danger" : ""}`,
      "aria-hidden": !0,
      children: r ? /* @__PURE__ */ ee("svg", { viewBox: "0 0 16 16", style: { width: t, height: t }, "aria-hidden": !0, children: [
        /* @__PURE__ */ m("rect", { x: "1", y: "1", width: "14", height: "14", rx: "3.5", fill: "currentColor", stroke: "var(--ui-check-ring)", strokeWidth: 1 }),
        /* @__PURE__ */ m("path", { d: "M4.5 8 H11.5", stroke: "var(--ui-check-check)", strokeWidth: 2, strokeLinecap: "round", fill: "none" })
      ] }) : e ? /* @__PURE__ */ ee("svg", { viewBox: "0 0 16 16", style: { width: t, height: t }, "aria-hidden": !0, children: [
        /* @__PURE__ */ m("rect", { x: "1", y: "1", width: "14", height: "14", rx: "3.5", fill: "currentColor", stroke: "var(--ui-check-ring)", strokeWidth: 1 }),
        /* @__PURE__ */ m("path", { d: "M4.5 8.2 L7 10.7 L11.5 5.8", stroke: "var(--ui-check-check)", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round", fill: "none" })
      ] }) : /* @__PURE__ */ m("svg", { viewBox: "0 0 16 16", style: { width: t, height: t }, "aria-hidden": !0, children: /* @__PURE__ */ m("rect", { x: "1", y: "1", width: "14", height: "14", rx: "3.5", fill: "none", stroke: "currentColor", strokeWidth: 1.5 }) })
    }
  );
}
const li = "transition-[grid-template-columns] ease-out duration-150 motion-reduce:transition-none", kc = "group-focus-visible:grid-cols-[1fr] group-data-[state=open]:grid-cols-[1fr] fine:group-hover:grid-cols-[1fr] fine:group-active:grid-cols-[1fr]", Sc = "group-focus-visible:grid-cols-[0fr] group-data-[state=open]:grid-cols-[0fr] fine:group-hover:grid-cols-[0fr] fine:group-active:grid-cols-[0fr]", Cc = "group-focus-visible:opacity-100 group-data-[state=open]:opacity-100 fine:group-hover:opacity-100 fine:group-active:opacity-100", Tc = "group-hover:grid-cols-[1fr] group-focus-visible:grid-cols-[1fr] group-active:grid-cols-[1fr] group-data-[state=open]:grid-cols-[1fr]", Ec = "group-hover:grid-cols-[0fr] group-focus-visible:grid-cols-[0fr] group-active:grid-cols-[0fr] group-data-[state=open]:grid-cols-[0fr]", Mc = "group-hover:opacity-100 group-focus-visible:opacity-100 group-active:opacity-100 group-data-[state=open]:opacity-100";
function $c(e) {
  if (!Vn.isValidElement(e)) return String(e ?? "");
  const t = e.type, n = typeof t == "string" ? t : t.displayName || t.name || "icon", r = e.props;
  return `${n}|${r.className ?? ""}|${r.size ?? ""}`;
}
function Nc({ icon: e, collapse: t = !1, iconWithLabel: n = !0, active: r = !1, gap: i = 6, reserve: o, roll: c = "up", coarseReveal: a = !1, children: d }) {
  const u = !!e, l = a && Ft, f = l ? " delay-200" : "", y = l ? Tc : kc, k = l ? Ec : Sc, p = l ? Mc : Cc, x = u && !n, T = !!t, N = r || !T, H = !x || T && !r, Y = $c(e), [R, z] = se({ sig: Y, node: e }), [P, Q] = se(null);
  Y !== R.sig && (z({ sig: Y, node: e }), Q(R.node)), ue(() => {
    if (P == null) return;
    const B = window.setTimeout(() => Q(null), 200);
    return () => window.clearTimeout(B);
  }, [P]);
  const K = P == null ? e : /* @__PURE__ */ ee("span", { className: "relative inline-flex items-center justify-center overflow-hidden", children: [
    /* @__PURE__ */ m("span", { "aria-hidden": !0, className: `ui-icon-roll-out${c === "down" ? "-down" : ""} absolute inset-0 inline-flex items-center justify-center`, children: P }, `out:${R.sig}`),
    /* @__PURE__ */ m("span", { className: `ui-icon-roll-in${c === "down" ? "-down" : ""} inline-flex items-center justify-center`, children: e }, `in:${Y}`)
  ] });
  return u ? /* @__PURE__ */ ee(Ht, { children: [
    x ? /* @__PURE__ */ m("span", { "data-kit-icon": !0, className: `grid min-w-0 ${li}${f} ${H ? `grid-cols-[1fr] ${k}` : "grid-cols-[0fr]"}`, children: /* @__PURE__ */ m("span", { className: "inline-flex min-w-0 items-center overflow-hidden", children: K }) }) : /* @__PURE__ */ m("span", { "data-kit-icon": !0, className: "shrink-0 inline-flex items-center justify-center", children: K }),
    /* @__PURE__ */ m("span", { "data-kit-label": !0, className: `grid min-w-0 ${li}${f} ${N ? "grid-cols-[1fr]" : `grid-cols-[0fr] ${y}`}`, children: /* @__PURE__ */ m("span", { className: "min-w-0 overflow-hidden", children: /* @__PURE__ */ m(
      "span",
      {
        className: `flex min-w-0 items-center whitespace-nowrap transition-[opacity,padding-left] duration-100 group-hover:duration-150 motion-reduce:transition-none ${N ? "opacity-100" : `opacity-0 ${p}`} ${x ? `pl-[var(--kit-collapse-gap)] group-focus-visible:pl-0! group-data-[state=open]:pl-0! ${l ? "group-hover:pl-0! group-active:pl-0!" : "fine:group-hover:pl-0! fine:group-active:pl-0!"} ${N ? "pl-0!" : ""}` : ""}`,
        style: x ? { "--kit-collapse-gap": `${i}px` } : { paddingLeft: i },
        children: o ? /* @__PURE__ */ ee("span", { className: "inline-grid min-w-0", children: [
          /* @__PURE__ */ m("span", { "aria-hidden": !0, className: "invisible col-start-1 row-start-1 whitespace-nowrap", children: o }),
          /* @__PURE__ */ m("span", { className: "col-start-1 row-start-1", children: d })
        ] }) : d
      }
    ) }) })
  ] }) : /* @__PURE__ */ m(Ht, { children: d });
}
function Qn({
  variant: e = "subtle",
  theme: t,
  cloud: n,
  active: r = !1,
  activeTone: i = "neutral",
  iconOnly: o = !1,
  size: c = "default",
  revealOnHover: a = !1,
  keepLabelOnActive: d = !1,
  reserveLabel: u,
  iconRoll: l = "up",
  icon: f,
  collapse: y = !1,
  iconWithLabel: k = !0,
  touchReveal: p = !0,
  className: x = "",
  type: T = "button",
  children: N,
  onClick: H,
  onPointerDown: Y,
  onPointerUp: R,
  onPointerCancel: z,
  disabled: P,
  ...Q
}) {
  const K = On(), B = t ?? (K == null ? void 0 : K.mode) ?? "light", U = n ?? ac(K), ne = wr({ px: 10, py: 6, fs: 12 }, { px: 14, py: 9, fs: 14 }), ie = wr({ px: 12, py: 6, fs: 12 }, { px: 16, py: 9, fs: 14 }), Le = wr({ px: 12, py: 6, fs: 12 }, { px: 16, py: 10, fs: 14 }), Ie = "", me = "", Ze = `${a ? "ui-reveal " : ""}ui-press inline-flex items-center font-semibold transition-colors cursor-pointer select-none whitespace-nowrap disabled:opacity-40 disabled:cursor-not-allowed`, de = "rounded", j = "rounded-[var(--ui-radius-btn)]", te = {
    light: {
      active: "text-white",
      inactive: "text-zinc-500 hover:text-zinc-900"
    },
    dark: {
      active: "text-zinc-900",
      inactive: "text-zinc-400 hover:text-zinc-200"
    }
  }, ke = {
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
  }, Ge = {
    active: "text-zinc-900",
    inactive: "text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800",
    open: "bg-zinc-800! text-white"
  }, S = {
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
  }, Be = { base: `${me} bg-[var(--ui-btn-solid-bg)] hover:bg-[var(--ui-btn-solid-hover-bg)] border border-[color:var(--ui-btn-solid-border)] hover:border-[color:var(--ui-btn-solid-hover-border)] text-[color:var(--ui-btn-solid-text)]`, open: "bg-[var(--ui-btn-solid-hover-bg)]!" }, Qe = {
    light: {
      subtle: { base: `${Ie} text-zinc-600 hover:bg-[var(--ui-btn-hover-bg)]`, open: "bg-[var(--ui-btn-hover-bg)]! text-zinc-900" },
      /* The primary fill is the identity header step, mode-independent (the
         app header is always dark chrome). Read from the `data-identity-accent`
         block the button carries, so a neutral modal keeps its project CTA. */
      primary: { base: `${me} bg-[var(--ui-btn-primary-bg)] hover:bg-[var(--ui-btn-primary-hover-bg)] text-white`, open: "bg-[var(--ui-btn-primary-hover-bg)]!" },
      solid: Be,
      /* The outline is painted as an INSET SHADOW, not a border: the button
         keeps `subtle`'s exact box (same padding + height), so the two can sit
         side by side in a toolbar without a 2px step. */
      outline: {
        base: `${Ie} text-zinc-700 shadow-[inset_0_0_0_1px_var(--ui-border-strong)] hover:bg-[var(--ui-btn-hover-bg)] hover:text-zinc-900`,
        open: "bg-[var(--ui-btn-hover-bg)]! text-zinc-900"
      },
      "danger-ghost": { base: `${Ie} text-rose-600 hover:bg-rose-50`, open: "bg-rose-50!" }
    },
    dark: {
      subtle: { base: `${Ie} text-zinc-400 hover:text-zinc-200 hover:bg-[var(--ui-btn-hover-bg)]`, open: "bg-[var(--ui-btn-hover-bg)]! text-zinc-200" },
      primary: { base: `${me} bg-[var(--ui-btn-primary-bg)] hover:bg-[var(--ui-btn-primary-hover-bg)] text-white`, open: "bg-[var(--ui-btn-primary-hover-bg)]!" },
      solid: Be,
      outline: {
        base: `${Ie} text-zinc-300 shadow-[inset_0_0_0_1px_var(--ui-border-strong)] hover:bg-[var(--ui-btn-hover-bg)] hover:text-zinc-100`,
        open: "bg-[var(--ui-btn-hover-bg)]! text-zinc-100"
      },
      "danger-ghost": { base: `${Ie} text-red-400 hover:bg-rose-950/40`, open: "bg-rose-950/40!" }
    }
  }, le = Q["data-state"] === "open", fe = Qe[B][e], ut = e === "primary" || e === "solid" ? ie : e.startsWith("tab") ? Le : ne, vt = Ft ? { padding: "8px 12px", fontSize: "14px", lineHeight: "20px", border: "1px solid transparent" } : { padding: "6px 8px", fontSize: "12px", lineHeight: "16px", border: "1px solid transparent" }, Ue = ve(6, 8, Bt()), F = ve(28, 40, Bt()), oe = U === "emerald" ? "emerald" : U ? "blue" : null, He = n === "emerald" ? "emerald" : n ? "blue" : (K == null ? void 0 : K.identityAccent) ?? "zinc", Oe = "bg-[var(--ui-btn-active-bg)]! text-[color:var(--ui-btn-active-text)]!", yt = {
    info: "bg-blue-600! hover:bg-blue-500! text-white!",
    success: "bg-emerald-600! hover:bg-emerald-500! text-white!",
    warning: "bg-amber-500! hover:bg-amber-400! text-zinc-950!",
    danger: "bg-rose-600! hover:bg-rose-500! text-white!"
  };
  let dt;
  if (e === "tab") {
    const W = te[B];
    dt = `${de} ${r ? oe ? ke[oe].active : W.active : oe ? ke[oe][B === "light" ? "inactiveLight" : "inactiveDark"] : W.inactive}`;
  } else if (e === "tab-header") {
    const W = oe ? r ? S[oe].active : S[oe].inactive : r ? Ge.active : Ge.inactive;
    dt = `${de} ${W} ${le ? oe ? S[oe].open : Ge.open : ""}`;
  } else
    dt = `${j} ${fe.base} ${le ? fe.open : ""}`, r && (dt = `${dt} ${i === "neutral" ? Oe : yt[i]}`);
  const _e = !!f && !o, on = o ? { width: F, height: F, padding: 0, gap: 0 } : c === "minimal" ? { ...vt, gap: _e ? 0 : Ue } : { ...ut, gap: _e ? 0 : Ue }, jt = _i(() => {
  }, P);
  return /* @__PURE__ */ m(
    "button",
    {
      type: T,
      "data-mode": B,
      "data-accent": K == null ? void 0 : K.accent,
      "data-surface": K == null ? void 0 : K.surface,
      "data-identity-accent": He,
      className: `${Ze} ${o ? "justify-center" : ""} ${_e ? "group" : ""} ${dt} ${x}`,
      "aria-pressed": r && !e.startsWith("tab") ? !0 : void 0,
      "data-active": r || void 0,
      style: on,
      disabled: P,
      onPointerDown: (W) => {
        jt.onPointerDown(W), Y == null || Y(W);
      },
      onPointerUp: (W) => {
        jt.onPointerUp(W), R == null || R(W);
      },
      onPointerCancel: (W) => {
        jt.onPointerCancel(), z == null || z(W);
      },
      onClick: (W) => H == null ? void 0 : H(W),
      ...Q,
      children: o ? N : /* @__PURE__ */ m(
        Nc,
        {
          icon: f,
          collapse: y,
          iconWithLabel: k,
          coarseReveal: p,
          active: r && (e.startsWith("tab") || d),
          gap: Ue,
          reserve: u,
          roll: l,
          children: N
        }
      )
    }
  );
}
function ui({
  checked: e,
  indeterminate: t = !1,
  disabled: n = !1,
  indicator: r = "box",
  size: i,
  className: o = ""
}) {
  const c = Bt(), a = i ?? ve(14, 18, c);
  return r === "check" ? /* @__PURE__ */ m(
    "span",
    {
      "data-selection-check": "check",
      className: `inline-flex shrink-0 items-center justify-center ${n ? "opacity-40" : ""} ${o}`,
      style: { width: a, height: a },
      "aria-hidden": !0,
      children: t ? /* @__PURE__ */ m(mo, { size: a, strokeWidth: 2.5, className: "text-[color:var(--ui-check-accent)]" }) : e ? /* @__PURE__ */ m(Rr, { size: a, strokeWidth: 2.5, className: "text-[color:var(--ui-check-accent)]" }) : null
    }
  ) : /* @__PURE__ */ m(
    "span",
    {
      "data-selection-check": "box",
      className: `inline-flex shrink-0 items-center justify-center ${n ? "opacity-40" : ""} ${o}`,
      "aria-hidden": !0,
      children: /* @__PURE__ */ m(xc, { checked: e, indeterminate: t, size: a })
    }
  );
}
function Ac({
  count: e,
  max: t,
  hiddenCount: n = 0,
  onClear: r,
  hero: i,
  clear: o = !0,
  theme: c,
  className: a = ""
}) {
  const d = Bt(), u = ve(10, 14, d), l = ve(6, 9, d), f = ve(11, 13, d), y = c === "light" ? "light" : "dark", k = c === "emerald" ? "emerald" : c === "blue" ? !0 : void 0, p = t !== void 0 ? `${e} of ${t} selected` : `${e} selected`;
  return /* @__PURE__ */ ee(
    "div",
    {
      "data-selection-footer": !0,
      className: `shrink-0 flex items-center gap-2 border-t border-[color:var(--ui-menu-border)] ${a}`,
      style: {
        padding: `${l}px ${u}px`,
        background: "var(--ui-menu-bg)",
        backdropFilter: "blur(8px)"
      },
      children: [
        /* @__PURE__ */ ee(
          "span",
          {
            "data-selection-count": !0,
            className: "min-w-0 flex-1 truncate tabular-nums text-[color:var(--ui-text-muted)]",
            style: { fontSize: f },
            children: [
              p,
              n > 0 && /* @__PURE__ */ ee("span", { className: "text-[color:var(--ui-text-faint)]", children: [
                " · ",
                n,
                " hidden by filter"
              ] })
            ]
          }
        ),
        o && /* @__PURE__ */ m(
          Qn,
          {
            variant: "subtle",
            size: "minimal",
            theme: y,
            cloud: k,
            onMouseDown: (x) => x.preventDefault(),
            onClick: r,
            disabled: e === 0,
            "data-selection-clear": !0,
            children: "Clear"
          }
        ),
        i && /* @__PURE__ */ m(
          Qn,
          {
            variant: "primary",
            size: "minimal",
            theme: y,
            cloud: k,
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
function Rn(e) {
  return !!e.isComposing || e.keyCode === 229;
}
function kr(e) {
  return typeof e.pointerId == "number" ? e.pointerId : 0;
}
function Wi(e) {
  return e.pointerType !== "touch";
}
class Lc {
  constructor() {
    ir(this, "coords", /* @__PURE__ */ new Map());
    ir(this, "seed", null);
    ir(this, "decisions", /* @__PURE__ */ new WeakMap());
  }
  /** Seed the baseline with the point of a deliberate trigger/context open. */
  seedAt(t) {
    this.seed = { x: t.x, y: t.y, pointerId: t.pointerId };
  }
  /** Record a pointerdown coordinate (a deliberate press, never a hover). */
  handleDown(t) {
    this.coords.set(kr(t), { x: t.clientX, y: t.clientY });
  }
  /** Forget a cancelled pointer's baseline. */
  handleCancel(t) {
    this.coords.delete(kr(t));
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
    const n = kr(t), r = { x: t.clientX, y: t.clientY }, i = this.coords.get(n) ?? (this.seed && (this.seed.pointerId === void 0 || this.seed.pointerId === n) ? this.seed : void 0);
    if (this.coords.set(n, r), i) return i.x !== r.x || i.y !== r.y;
    const o = typeof t.movementX == "number" ? t.movementX : 0, c = typeof t.movementY == "number" ? t.movementY : 0;
    return o !== 0 || c !== 0;
  }
}
const Pn = /* @__PURE__ */ new WeakMap(), Gr = /* @__PURE__ */ new WeakMap();
function Rc(e) {
  const t = new Lc(), n = Gr.get(e);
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
function Dc(e) {
  const t = Pn.get(e);
  if (t)
    return t.refs += 1, t;
  const n = Rc(e);
  return Pn.set(e, n), n;
}
function Ic(e) {
  const t = Pn.get(e);
  t && (t.refs -= 1, !(t.refs > 0) && (t.cleanup(), Pn.delete(e), Gr.delete(e)));
}
function Pc(e, t) {
  if (!e) return;
  const n = {
    x: t.clientX,
    y: t.clientY,
    ...typeof t.pointerId == "number" ? { pointerId: t.pointerId } : {}
  };
  Gr.set(e, n);
  const r = Pn.get(e);
  r && r.guard.seedAt(n);
}
function qi(e, t) {
  ue(() => {
    if (e)
      return Dc(e), () => Ic(e);
  }, [e]);
  const n = t == null ? void 0 : t.x, r = t == null ? void 0 : t.y;
  ue(() => {
    !e || n === void 0 || r === void 0 || Pc(e, { clientX: n, clientY: r });
  }, [e, n, r]);
}
function Gi(e) {
  const t = e, n = e.target, r = (n == null ? void 0 : n.ownerDocument) ?? (typeof document < "u" ? document : null);
  if (!r || !Wi(t)) return !1;
  const i = Pn.get(r);
  if (i) return i.guard.acceptsMove(e);
  const o = typeof t.movementX == "number" ? t.movementX : 0, c = typeof t.movementY == "number" ? t.movementY : 0;
  return o !== 0 || c !== 0;
}
function Hc(e) {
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
function Oc(e) {
  const t = Hc(e);
  if (!t) return !1;
  const r = t.getBoundingClientRect().top + t.clientTop, i = r + t.clientHeight, o = e.getBoundingClientRect();
  return o.top < r - 0.5 || o.bottom > i + 0.5;
}
function Fc(e) {
  var r;
  if (e.pointerType === "touch") return;
  const t = e.target, n = (r = t == null ? void 0 : t.closest) == null ? void 0 : r.call(t, '[role="menuitem"]');
  n && Oc(n) && e.preventDefault();
}
const Bc = hn("dark"), _c = hn({ "data-theme": "dark" });
function Kc() {
  const e = Bt();
  return {
    padding: `${ve(8, 12, e)}px ${ve(12, 16, e)}px`,
    fontSize: `${ve(12, 14, e)}px`,
    lineHeight: `${ve(18, 22, e)}px`
  };
}
function Wc() {
  const e = Bt();
  return {
    paddingLeft: `${ve(12, 16, e) + ve(10, 14, e)}px`
  };
}
function qc() {
  const e = Bt();
  return {
    padding: `${ve(6, 9, e)}px ${ve(12, 16, e)}px ${ve(2, 3, e)}px`,
    fontSize: `${ve(10, 11, e)}px`,
    lineHeight: `${ve(14, 16, e)}px`
  };
}
const Gc = (e) => e ? "px-4 py-3 text-sm" : "px-3 py-2 text-xs", di = (e) => e ? "px-3 pt-3 pb-2" : "px-3 pt-2 pb-1", zc = (e) => e ? "text-xs" : "text-[10px]";
function jc(e) {
  const t = Ft && Ni() > 0;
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
    headerPad: di(t),
    headerText: `${di(t)} font-semibold uppercase tracking-wider ${zc(t)} ui-label`,
    // Item padding
    itemPad: Gc(t),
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
function Yc(e) {
  const t = [];
  return Vn.Children.forEach(e, (n) => {
    if (typeof n == "string" || typeof n == "number")
      t.push(String(n));
    else if (Vn.isValidElement(n)) {
      const r = n.props.children;
      (typeof r == "string" || typeof r == "number") && t.push(String(r));
    }
  }), t.join(" ").trim();
}
const Uc = hn({ chain: [], setChain: () => {
}, morph: !0, keyboardOpened: null, setKeyboardOpened: () => {
} }), zi = hn(null), Vc = () => Lr(zi);
hn({ query: "", setQuery: () => {
} });
hn(null);
function Xc(e) {
  const t = $([]), [n, r] = se(-1), [i, o] = se(!1), [c, a] = se(0), d = D((p) => (t.current = [...t.current, p], a((x) => x + 1), () => {
    t.current = t.current.filter((x) => x !== p), a((x) => x + 1);
  }), []), u = $(-1), l = $(!1), f = D((p, x) => {
    const T = x === "pointer";
    u.current === p && l.current === T || (u.current = p, l.current = T, r(p), o(T));
  }, []), y = D(() => {
    l.current && (l.current = !1, u.current = -1, o(!1), r(-1));
  }, []);
  return be(() => ({
    /* A `filter` (the searchable query) narrows the exposed items — hidden
       rows drop out of indexing entirely, so the single highlight, the
       arrows and the typeahead all operate on the VISIBLE set only. */
    items: t.current,
    /* The unfiltered registration order — multi-select commits in catalogue
       order even when the query hides some selected rows. */
    allItems: t.current,
    highlightedIndex: n,
    pointerDriven: i,
    register: d,
    setHighlighted: f,
    pointerLeave: y
  }), [n, i, c, d, f, y, e]);
}
function Qc(e, t, n, r) {
  const i = $(-1);
  i.current = t.highlightedIndex;
  const o = $(t);
  o.current = t;
  const c = $(e);
  c.current = e;
  const a = $(r);
  a.current = r;
  const d = $({ text: "", time: 0 }), u = $(!1);
  u.current || (u.current = !0, n.current = (l) => {
    var x, T, N, H, Y, R;
    if (!c.current) return;
    const f = (x = a.current) == null ? void 0 : x.onSelectAll;
    if (f && (l.metaKey || l.ctrlKey) && l.key.toLowerCase() === "a") {
      l.preventDefault(), l.stopImmediatePropagation(), f();
      return;
    }
    const y = l.target;
    if (!!y && !!y.closest("input, textarea, [contenteditable]") && (l.key.length === 1 || l.key === "Enter" || l.key === "Escape")) {
      const z = (N = (T = a.current) == null ? void 0 : T.onFieldKey) == null ? void 0 : N.call(T, l);
      (!!((H = a.current) != null && H.onFieldKey) || o.current.items.length > 0) && (l.stopImmediatePropagation(), z && l.preventDefault());
      return;
    }
    const p = o.current.items;
    if (p.length !== 0) {
      if (l.key === "ArrowDown" || l.key === "ArrowUp") {
        l.preventDefault(), l.stopImmediatePropagation();
        const z = l.key === "ArrowDown" ? 1 : -1, P = (i.current + z + p.length) % p.length;
        o.current.setHighlighted(P, "keyboard");
      } else if (l.key === "ArrowRight") {
        l.preventDefault(), l.stopImmediatePropagation();
        const z = i.current;
        z >= 0 && z < p.length && p[z].submenu && p[z].activate();
      } else if (l.key === "ArrowLeft")
        l.preventDefault(), l.stopImmediatePropagation(), (R = (Y = a.current) == null ? void 0 : Y.onCloseSub) == null || R.call(Y);
      else if (l.key === "Enter" || l.key === " ") {
        l.preventDefault(), l.stopImmediatePropagation();
        const z = i.current;
        z >= 0 && z < p.length && p[z].activate();
      } else if (l.key.length === 1 && !l.ctrlKey && !l.metaKey && !l.altKey) {
        l.preventDefault(), l.stopImmediatePropagation();
        const z = Date.now(), P = (z - d.current.time > 500 ? "" : d.current.text) + l.key.toLowerCase();
        if (d.current = { text: P, time: z }, !P) return;
        const Q = i.current + 1;
        for (let K = 0; K < p.length; K++) {
          const B = (Q + K) % p.length;
          if (p[B].label.toLowerCase().startsWith(P)) {
            o.current.setHighlighted(B, "keyboard");
            return;
          }
        }
      }
    }
  });
}
function Jc(e, t, n, r, i, o, c) {
  const a = $(t);
  a.current = t;
  const d = $(e);
  d.current = e;
  const u = $(i);
  u.current = i;
  const l = $(c == null ? void 0 : c.ignoreFields);
  l.current = c == null ? void 0 : c.ignoreFields;
  const f = $(c == null ? void 0 : c.selectAll);
  f.current = c == null ? void 0 : c.selectAll;
  const y = $(!1);
  y.current || (y.current = !0, o.current = (k) => {
    if (!d.current || u.current) return;
    const p = r.current;
    if (p && p.contains(k.target)) return;
    if (f.current && (k.metaKey || k.ctrlKey) && k.key.toLowerCase() === "a") {
      k.preventDefault(), k.stopImmediatePropagation(), n.current(k);
      return;
    }
    if (l.current) {
      const T = k.target;
      if (T && T.closest("input, textarea, [contenteditable]")) return;
    }
    a.current.items.length === 0 || !(k.key === "ArrowDown" || k.key === "ArrowUp" || k.key === "ArrowLeft" || k.key === "ArrowRight" || k.key === "Enter" || k.key === " " || k.key.length === 1 && !k.ctrlKey && !k.metaKey && !k.altKey) || (k.preventDefault(), k.stopImmediatePropagation(), n.current(k));
  });
}
function Zc(e, t) {
  const n = $(e);
  n.current = e;
  const r = $(!1);
  r.current || (r.current = !0, t.current = (i) => {
    if (!n.current) return;
    const o = i.currentTarget, c = o.querySelector("[data-menu-items]") ?? o;
    c.scrollHeight > c.clientHeight && (i.preventDefault(), c.scrollTop += i.deltaY);
  });
}
const $n = 8, es = ({ open: e, x: t, y: n, onClose: r, children: i, containerRef: o, label: c = "Context menu", theme: a, morph: d = !0 }) => {
  const u = On(), l = a ? { theme: a, attrs: { "data-theme": a } } : u ? sc(void 0, u) : { theme: "light", attrs: { "data-theme": "light" } }, { theme: f } = l, y = Bt(), k = ve(12, 14, y), p = $(null), x = Di(), [T, N] = se(!1), [H, Y] = se([]), [R, z] = se(null), P = Xc();
  qi((x == null ? void 0 : x.document) ?? null, e ? { x: t, y: n } : null), ue(() => {
    if (e)
      return P.setHighlighted(-1, "keyboard"), Yo(r);
  }, [e, r]);
  const Q = $({ left: t, top: n });
  e && (Q.current = { left: t, top: n });
  const K = D(() => ({ left: Q.current.left, top: Q.current.top, width: 0, height: 0 }), []), B = Hi({
    visible: !0,
    morph: d,
    anchor: K,
    cloneOnUnmount: !0
  }), U = $(() => {
  }), ne = $(() => {
  }), ie = $(() => {
  });
  Qc(e, P, U), lt(() => {
    if (!e || P.highlightedIndex < 0 || P.pointerDriven) return;
    const de = p.current;
    Xn(
      de == null ? void 0 : de.querySelector(`[data-ei="${P.highlightedIndex}"]`),
      "nearest",
      de
    );
  }, [e, P.highlightedIndex, P.pointerDriven]), Zc(e, ne), Jc(e, P, U, p, H.length > 0, ie);
  const Le = $(null), Ie = D((de) => {
    var j;
    if (de) {
      de.addEventListener("keydown", U.current, { capture: !0 }), de.addEventListener("wheel", ne.current, { passive: !1 });
      const te = de.ownerDocument;
      Le.current = te, te.addEventListener("keydown", ie.current, { capture: !0 });
    } else
      (j = Le.current) == null || j.removeEventListener("keydown", ie.current, { capture: !0 }), Le.current = null;
    p.current = de, N(!!de), B(de);
  }, [B]), [me, Ze] = se(null);
  return lt(() => {
    var F;
    if (!e || !T || !p.current) return;
    const de = p.current, j = de.offsetWidth, te = de.offsetHeight, ke = x ?? null, S = (ke ? In(ke) : { usable: { x: 0, y: 0, width: 0, height: 0 } }).usable, Be = (F = o == null ? void 0 : o.current) == null ? void 0 : F.getBoundingClientRect(), Qe = Be ? Math.min(Be.right, S.x + S.width) : S.x + S.width, le = Be ? Math.min(Be.bottom, S.y + S.height) : S.y + S.height, fe = Be ? Math.max(Be.left, S.x) : S.x, ut = Be ? Math.max(Be.top, S.y) : S.y;
    let vt = Math.max(ut + $n, Q.current.top), Ue = Math.max(fe + $n, Q.current.left);
    Ue + j > Qe && (Ue = Math.max(fe + $n, Qe - j - $n)), vt + te > le && (vt = Math.max(ut + $n, le - te - $n)), Ze({ left: Ue, top: vt });
  }, [e, T, t, n, o]), e ? /* @__PURE__ */ ee(An.Root, { open: e, onOpenChange: (de) => {
    de || r();
  }, modal: !1, children: [
    /* @__PURE__ */ m(An.Trigger, { asChild: !0, children: /* @__PURE__ */ m("span", { style: { position: "fixed", inset: 0 }, "aria-hidden": "true" }) }),
    /* @__PURE__ */ m(An.Portal, { children: /* @__PURE__ */ m(Bc.Provider, { value: f, children: /* @__PURE__ */ m(_c.Provider, { value: l.attrs, children: /* @__PURE__ */ m(Uc.Provider, { value: { chain: H, setChain: Y, morph: d, keyboardOpened: R, setKeyboardOpened: z }, children: /* @__PURE__ */ m(zi.Provider, { value: P, children: /* @__PURE__ */ m(
      An.Content,
      {
        ref: Ie,
        onPointerMoveCapture: Fc,
        ...l.attrs,
        "aria-label": c,
        "aria-labelledby": void 0,
        "data-ui-fixed": !0,
        className: "fixed ui-menu rounded-lg shadow-xl p-1 z-[9999] min-w-[180px] max-h-[85vh] overflow-y-auto scrollbar-custom",
        style: {
          fontSize: k,
          left: (me == null ? void 0 : me.left) ?? Q.current.left,
          top: (me == null ? void 0 : me.top) ?? Q.current.top,
          touchAction: "manipulation"
        },
        onPointerLeave: P.pointerLeave,
        children: i
      }
    ) }) }) }) }) })
  ] }) : null;
}, cr = ({ onClick: e, variant: t = "default", icon: n, disabled: r = !1, selected: i = !1, trailing: o, children: c }) => {
  const a = Bt(), d = { padding: `${ve(8, 12, a)}px ${ve(12, 16, a)}px`, fontSize: ve(12, 14, a) }, u = Vc(), l = $(u);
  l.current = u;
  const f = $(null), y = Bi();
  ue(() => {
    var T;
    const x = { label: Yc(c), activate: () => {
      r || e();
    } };
    return f.current = x, (T = l.current) == null ? void 0 : T.register(x);
  }, []);
  const k = u && f.current ? u.items.indexOf(f.current) : -1, p = !r && k >= 0 && k === u.highlightedIndex;
  return /* @__PURE__ */ ee(
    An.Item,
    {
      "data-ei": k >= 0 ? k : void 0,
      onClick: (x) => {
        if (!r) {
          if (y.takeGhost()) {
            x.preventDefault();
            return;
          }
          e();
        }
      },
      onPointerMove: (x) => {
        !r && u && k >= 0 && Gi(x.nativeEvent) && u.setHighlighted(k, "pointer");
      },
      onTouchStart: () => {
      },
      disabled: r,
      style: d,
      className: `w-full text-left flex items-center gap-2 rounded cursor-pointer ${r ? "opacity-40 cursor-default" : t === "danger" ? "ui-item ui-item-danger" : "ui-item"} ${i ? "ui-item-selected" : ""} ${p ? "ui-item-highlighted" : ""}`,
      children: [
        n,
        /* @__PURE__ */ m("span", { className: "flex-1 truncate", children: c }),
        o && /* @__PURE__ */ m("span", { className: "shrink-0 ml-1 flex items-center", children: o })
      ]
    }
  );
}, ts = () => /* @__PURE__ */ m(An.Separator, { className: "ui-sep my-1" });
function ns(e = "light") {
  return e === "dark" ? {
    muted: "#a1a1aa",
    faint: "#71717a",
    override: "#fbbf24",
    editableBg: "#27272a",
    editableHoverBg: "#3f3f46",
    readonlyHoverBg: "#27272a",
    calculatedBg: "#1f2a36",
    calculatedHoverBg: "#283646"
  } : {
    muted: "#52525b",
    faint: "#71717a",
    override: "#b45309",
    editableBg: "#eff6ff",
    editableHoverBg: "#dbeafe",
    readonlyHoverBg: "#f4f4f5",
    calculatedBg: "#eef3f8",
    calculatedHoverBg: "#e3ebf3"
  };
}
function rs(e = "zinc") {
  switch (e) {
    case "blue":
      return "#2563eb";
    case "emerald":
      return "#059669";
    default:
      return "#52525b";
  }
}
function is(e = {}) {
  const { fontSize: t = 12, mode: n = "light", accent: r = "#2563eb", overrides: i } = e, o = ho(), c = n === "light";
  return {
    ...o,
    accentColor: r,
    accentFg: "#ffffff",
    accentLight: c ? "#dbeafe" : "#3f3f46",
    textDark: c ? "#18181b" : "#ffffff",
    textMedium: c ? "#71717a" : "#a1a1aa",
    textLight: c ? "#a1a1aa" : "#71717a",
    textBubble: c ? "#18181b" : "#ffffff",
    bgIconHeader: c ? "#ffffff" : "#27272a",
    fgIconHeader: c ? "#52525b" : "#a1a1aa",
    textHeader: c ? "#71717a" : "#a1a1aa",
    textHeaderSelected: "#ffffff",
    bgCell: c ? "#ffffff" : "#18181b",
    bgCellMedium: c ? "#fafafa" : "#1c1c1f",
    bgHeader: c ? "#ffffff" : "#27272a",
    bgHeaderHasFocus: c ? "#e4e4e7" : "#3f3f46",
    bgHeaderHovered: c ? "#f4f4f5" : "#3f3f46",
    bgBubble: c ? "#f4f4f5" : "#27272a",
    bgBubbleSelected: c ? "#dbeafe" : "#3f3f46",
    bgSearchResult: c ? "#fef08a" : "#713f12",
    borderColor: c ? "#e4e4e7" : "#3f3f46",
    drilldownBorder: c ? "#e4e4e7" : "#3f3f46",
    linkColor: r,
    cellHorizontalPadding: 8,
    cellVerticalPadding: 4,
    headerFontStyle: `600 ${Math.max(10, t - 1)}px`,
    baseFontStyle: `${t}px`,
    markerFontStyle: `500 ${t}px`,
    fontFamily: "Inter, Roboto, -apple-system, BlinkMacSystemFont, avenir next, avenir, segoe ui, helvetica neue, helvetica, Ubuntu, noto, arial, sans-serif",
    editorFontSize: `${t}px`,
    lineHeight: 1.4,
    /* fork: role-aware focus reads this; editable focus stays the accent. */
    glideMutedFocusColor: c ? "#71717a" : "#a1a1aa",
    ...i
  };
}
function os(e = 12, t) {
  const n = On(), r = (n == null ? void 0 : n.mode) ?? "light";
  return be(() => {
    const i = rs((n == null ? void 0 : n.accent) ?? "zinc");
    return {
      theme: is({ fontSize: e, mode: r, accent: i, overrides: t }),
      cellColors: ns(r),
      mode: r
    };
  }, [r, n == null ? void 0 : n.accent, e]);
}
function ji(e, t = {}) {
  return {
    kind: Tt.Text,
    data: e,
    displayData: t.displayData ?? e,
    allowOverlay: t.allowOverlay ?? !0,
    readonly: t.readonly ?? !1,
    contentAlign: t.align,
    cursor: t.cursor,
    themeOverride: t.themeOverride,
    selectionRange: t.selectionRange,
    ...t.span ? { span: t.span } : {},
    ...t.role ? { glideRole: t.role } : {},
    ...t.selectable !== void 0 ? { selectable: t.selectable } : {}
  };
}
function ya(e, t = {}) {
  return ji(e, {
    ...t,
    selectionRange: e.length > 0 ? [0, e.length] : void 0
  });
}
function wa(e, t = {}) {
  return ji(e, { ...t, allowOverlay: !1, readonly: !0, cursor: t.cursor ?? "default", role: t.role ?? "read-only" });
}
function cs(e = {}) {
  return {
    kind: Tt.Text,
    data: "",
    displayData: "",
    allowOverlay: !1,
    readonly: !0,
    glideRole: "action",
    cursor: e.readonly ? "default" : "pointer",
    themeOverride: e.hovered && e.hoverBg ? { bgCell: e.hoverBg, bgCellMedium: e.hoverBg } : void 0
  };
}
function ss(e, t, n, r) {
  var o, c;
  const i = [];
  for (let a = n.y; a < n.y + n.height; a++) {
    if (a >= e.length) continue;
    const d = [];
    for (let u = n.x; u < n.x + n.width; u++) {
      const l = (o = t[u]) == null ? void 0 : o.key;
      !l || l === "actions" || d.push(r && !r(a, u) ? "" : String(((c = e[a]) == null ? void 0 : c[l]) ?? ""));
    }
    i.push(d.join("	"));
  }
  return i.join(`
`);
}
function as(e, t, n, r) {
  var c, a;
  const i = [], o = [];
  for (let d = n.y; d < n.y + n.height; d++) {
    if (d >= e.length) continue;
    const u = [];
    for (let l = n.x; l < n.x + n.width; l++) {
      const f = (c = t[l]) == null ? void 0 : c.key;
      if (!f || f === "actions") continue;
      const y = r ? r(d, l) : !0;
      u.push(y ? String(((a = e[d]) == null ? void 0 : a[f]) ?? "") : ""), y && o.push({ row: d, colKey: f });
    }
    i.push(u.join("	"));
  }
  return { text: i.join(`
`), committers: o };
}
function xa(e, t) {
  const { bg: n, text: r } = typeof t == "string" ? { bg: t, text: void 0 } : t, i = e.themeOverride ?? {}, o = {
    ...e,
    themeOverride: {
      ...i,
      bgCell: n,
      bgCellMedium: n,
      ...r === void 0 ? {} : { textDark: r }
    }
  };
  return delete o.glideRoleBg, o;
}
function ls(e, t) {
  const n = e.themeOverride ?? {};
  return {
    ...e,
    themeOverride: {
      ...n,
      bgCell: t,
      bgCellMedium: t
    },
    glideRoleBg: !0
  };
}
function fi(e, t) {
  const n = [];
  for (const r of e)
    r >= 0 && r < t && n.push(r);
  return n;
}
function us(e, t, n) {
  var i;
  if (!e) return null;
  const r = (i = e.current) == null ? void 0 : i.range;
  if (r && r.width > 0 && r.height > 0)
    return { x: r.x, y: r.y, width: r.width, height: r.height };
  if (e.rows.length > 0) {
    const o = fi(e.rows, t);
    return o.length === 0 ? null : { x: 0, y: o[0], width: n, height: o[o.length - 1] - o[0] + 1 };
  }
  if (e.columns.length > 0) {
    const o = fi(e.columns, n);
    return o.length === 0 ? null : { x: o[0], y: 0, width: o[o.length - 1] - o[0] + 1, height: t };
  }
  return null;
}
function ds(e, t, n, r) {
  var a;
  const i = [], o = e.x, c = e.x + e.width;
  for (let d = e.y; d < e.y + e.height; d++)
    for (let u = o; u < c; u++) {
      const l = (a = t[u]) == null ? void 0 : a.key;
      l && l !== "actions" && i.push({ row: d, colKey: l, val: n });
    }
  return i;
}
function fs(e, t, n, r, i) {
  var u;
  const o = [];
  if (t.length === 0) return o;
  const c = i && i.height > t.length ? i.height : t.length, a = Math.max(...t.map((l) => l.length)), d = i && i.width > a ? i.width : a;
  for (let l = 0; l < c; l++) {
    const f = t[l % t.length], y = e[1] + l;
    if (y >= n) continue;
    const k = f.length || 1;
    for (let p = 0; p < d; p++) {
      const x = e[0] + p, T = (u = r[x]) == null ? void 0 : u.key;
      !T || T === "actions" || o.push({ row: y, colKey: T, val: f[p % k] ?? "" });
    }
  }
  return o;
}
function hs(e, t, n) {
  var i;
  const r = [];
  for (let o = e.y; o < e.y + e.height; o++)
    for (let c = e.x; c < e.x + e.width; c++) {
      const a = (i = t[c]) == null ? void 0 : i.key;
      a && n.has(a) && r.push({ row: o, colKey: a, val: "" });
    }
  return r;
}
function gs(e) {
  return e.split(/\r\n|\n|\r/).map((t) => t.split("	"));
}
function hi(e, t, n) {
  if (!Number.isInteger(t) || !Number.isInteger(n)) return null;
  const r = e[t], i = e[n];
  return !r || !i || r === i ? null : { fromKey: r, toKey: i };
}
function lr(e = "md") {
  const t = Ft && Ni() > 0;
  return e === "sm" ? `${t ? "px-3 py-2 text-sm" : "px-2 py-1.5 text-xs"} ui-input ui-touch-editable` : `${t ? "px-4 py-3 text-sm" : "px-3 py-1.5 text-xs"} ui-input ui-touch-editable`;
}
const ps = "a[href], area[href], button, input, select, textarea, [tabindex]";
function gi(e) {
  const t = e.ownerDocument.defaultView;
  if (!t || !(e instanceof t.HTMLElement) || e.matches(":disabled") || e.getAttribute("aria-disabled") === "true" || e.closest("[inert]") || e.hidden) return !1;
  const n = e.getAttribute("tabindex");
  if (n !== null && Number(n) < 0) return !1;
  const r = t.getComputedStyle(e);
  return r.display === "none" || r.visibility === "hidden" ? !1 : e.getClientRects().length > 0;
}
function Yi(e) {
  if (!e) return !0;
  const t = e.ownerDocument, n = t.activeElement;
  return !n || n === t.body || n === t.documentElement ? !0 : e.contains(n);
}
function Ui(e, t) {
  if (t && gi(t)) {
    t.focus();
    return;
  }
  const n = e == null ? void 0 : e.firstElementChild;
  if (n) {
    for (const r of n.querySelectorAll(ps))
      if (gi(r)) {
        r.focus();
        return;
      }
  }
}
function zr({
  expanded: e,
  collapsedWidth: t,
  expandedWidth: n,
  trigger: r,
  field: i,
  rootRef: o,
  shrink: c = !1,
  stretch: a = !1,
  className: d = "",
  style: u,
  ...l
}) {
  const f = $(null), y = $(null), [k, p] = se(null), x = (P) => {
    f.current = P, typeof o == "function" ? o(P) : o && (o.current = P);
  };
  lt(() => {
    if (e) return;
    const P = f.current;
    if (!P || (y.current = P.getBoundingClientRect().width, typeof ResizeObserver > "u")) return;
    const Q = new ResizeObserver(() => {
      y.current = P.getBoundingClientRect().width;
    });
    return Q.observe(P), () => Q.disconnect();
  }, [e]), lt(() => {
    if (!e || t !== "auto") {
      p(null);
      return;
    }
    p(y.current);
    const P = requestAnimationFrame(() => p(null));
    return () => cancelAnimationFrame(P);
  }, [e, t]);
  const [T, N] = se(!1), [H, Y] = se(null), R = $(!1);
  lt(() => {
    if (e) {
      R.current = !0, N(!1), Y(null);
      return;
    }
    if (!R.current || t !== "auto") return;
    R.current = !1, N(!0);
    let P = 0, Q = 0;
    return (() => {
      var ne;
      const B = (ne = f.current) == null ? void 0 : ne.firstElementChild, U = (B == null ? void 0 : B.getBoundingClientRect().width) ?? 0;
      U > 0 ? (P = requestAnimationFrame(() => Y(U)), Q = window.setTimeout(() => {
        N(!1), Y(null);
      }, yn + 30)) : N(!1);
    })(), () => {
      cancelAnimationFrame(P), window.clearTimeout(Q);
    };
  }, [e, t]);
  const z = e ? k ?? n : T ? H ?? n : t === "auto" ? "auto" : t;
  return /* @__PURE__ */ ee(
    "div",
    {
      ...l,
      ref: x,
      className: `relative ${a ? "flex" : "inline-flex"} ${c ? "shrink-0" : ""} ${d}`,
      style: {
        ...u,
        width: a ? "100%" : z,
        transition: "width 220ms cubic-bezier(0.32, 0.72, 0, 1)"
      },
      children: [
        /* @__PURE__ */ m(
          "div",
          {
            className: `${a ? "w-full" : t === "auto" ? "w-auto" : "w-full"} origin-left ${e ? "opacity-0 pointer-events-none" : "opacity-100"} motion-reduce:transition-none`,
            style: {
              transform: e ? "scaleX(0.98)" : "scaleX(1)",
              transition: "opacity 150ms ease, transform 220ms cubic-bezier(0.32, 0.72, 0, 1)"
            },
            "aria-hidden": e,
            inert: e,
            children: r
          }
        ),
        /* @__PURE__ */ m(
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
function ms(e) {
  return !(e.disabled || e.tone === "create" || e.checkable === !1);
}
function bs(e, t) {
  if (t)
    try {
      const n = t(e);
      return !n || typeof n.label != "string" || !n.label.trim() || typeof n.open != "function" ? void 0 : n;
    } catch {
      return;
    }
}
function vs(e, t, n = !1) {
  const r = t.trim();
  return r ? e ? e.endsWith(", ") ? `${e}${r}` : e.endsWith(",") ? `${e} ${r}` : `${e}${n ? ", " : ""}${r}` : r : e;
}
function ys(e) {
  return e.split(",").map((t) => t.trim().toLowerCase()).filter(Boolean);
}
function ws(e, t, n) {
  if (n.length === 0) return { matched: !1 };
  const r = e.label.toLowerCase(), i = (e.detail || "").toLowerCase(), o = ((t == null ? void 0 : t.label) || "").toLowerCase(), c = e.fields || [], a = [
    r,
    i,
    o,
    e.keywords || "",
    ...c.map((d) => d.value.toLowerCase())
  ].join(`
`);
  if (!n.every((d) => a.includes(d))) return { matched: !1 };
  if (n.every((d) => r.includes(d) || o.includes(d))) return { matched: !0 };
  for (const d of n) {
    const u = c.find((l) => l.value.toLowerCase().includes(d));
    if (u) {
      const l = u.value.trim();
      return { matched: !0, detail: `${u.label}: ${l.length > 48 ? `${l.slice(0, 47)}…` : l}` };
    }
    if (i.includes(d)) return { matched: !0, detail: e.detail };
  }
  return { matched: !0 };
}
function Vi(e, t, n) {
  const r = ys(n), i = r.length > 0, o = new Map(t.map((u) => [u.key, u])), c = [];
  for (const u of e) {
    const { matched: l, detail: f } = ws(u, u.group ? o.get(u.group) : void 0, r);
    l && c.push({ item: u, detail: f });
  }
  const a = new Set(c.map((u) => u.item.group).filter(Boolean)), d = i ? t.filter((u) => a.has(u.key) || u.label.toLowerCase().includes(n.trim().toLowerCase())) : t;
  return { hits: c, visibleGroups: d, hasQuery: i };
}
function xs(e) {
  var l;
  const { hits: t, visibleGroups: n, hasQuery: r } = Vi(e.items, e.groups, e.query), i = [];
  e.query.trim();
  const o = e.items.filter((f) => f.pinned), c = e.items.filter((f) => !f.pinned), a = t.filter((f) => f.item.pinned), d = t.filter((f) => !f.item.pinned);
  if (!r) {
    for (const f of o) i.push({ kind: "item", hit: { item: f } });
    if (e.browseAll) {
      for (const f of c) i.push({ kind: "item", hit: { item: f } });
      return i;
    }
    if (e.browseGroups !== !1)
      for (const f of n) {
        i.push({ kind: "group", group: f });
        const y = ((l = e.expandedGroups) == null ? void 0 : l.has(f.key)) ?? !1;
        if (e.includeGroupItems)
          for (const k of c)
            k.group === f.key && i.push({ kind: "item", hit: { item: k }, hidden: !y });
        else if (y)
          for (const k of c)
            k.group === f.key && i.push({ kind: "item", hit: { item: k } });
      }
    return i;
  }
  for (const f of a) i.push({ kind: "item", hit: f });
  const u = /* @__PURE__ */ new Set();
  for (const f of n) {
    i.push({ kind: "group", group: f }), u.add(f.key);
    for (const y of d)
      y.item.group === f.key && i.push({ kind: "item", hit: y });
  }
  for (const f of d)
    (!f.item.group || !u.has(f.item.group)) && i.push({ kind: "item", hit: f });
  return i.length === 0 && (i.push({ kind: "empty" }), (e.emptyActionLabels || []).forEach((f, y) => {
    i.push({ kind: "action", label: f, actionIndex: y });
  })), i;
}
const ks = Vn.forwardRef(function({ itemId: t, label: n, box: r, iconSize: i, tabIndex: o, style: c, buttonRef: a, onActivate: d, onEscape: u, onTab: l }, f) {
  const y = _i(() => {
  }, !1), k = D((p) => {
    a == null || a(p), typeof f == "function" ? f(p) : f && (f.current = p);
  }, [a, f]);
  return /* @__PURE__ */ m(
    "button",
    {
      ref: k,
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
        p.stopPropagation(), y.onPointerDown(p);
      },
      onPointerUp: (p) => {
        p.stopPropagation(), y.onPointerUp(p);
      },
      onPointerCancel: (p) => {
        p.stopPropagation(), y.onPointerCancel();
      },
      onClick: (p) => {
        p.preventDefault(), p.stopPropagation(), y.onClick(p), !y.takeGhost() && d();
      },
      onKeyDown: (p) => {
        p.key === "Escape" ? (p.preventDefault(), p.stopPropagation(), u()) : p.key === "Tab" && (p.preventDefault(), p.stopPropagation(), l(p.shiftKey));
      },
      children: /* @__PURE__ */ m(bo, { size: i, "aria-hidden": "true" })
    }
  );
});
function Ss({
  items: e,
  groups: t = [],
  mode: n = "expandable",
  triggerLabel: r = "Search",
  triggerIcon: i,
  leadingIcon: o,
  triggerVariant: c = "primary",
  triggerClassName: a,
  placeholder: d = "Search…",
  query: u,
  onQueryChange: l,
  onSelect: f,
  onSelectGroup: y,
  onClose: k,
  closeOnSelect: p = !0,
  openOnFocus: x = !0,
  expandableGroups: T = !1,
  browseExpanded: N = !1,
  groupExpandMode: H = "multiple",
  browseAll: Y = !1,
  selectedId: R,
  autoFocus: z = !0,
  collapsedWidth: P = 128,
  expandedWidth: Q = 288,
  panelWidth: K,
  panelMinWidth: B,
  keepAllRows: U = !1,
  maxMenuHeight: ne = 420,
  theme: ie = "light",
  morph: Le = !0,
  emptyTitle: Ie,
  emptyHint: me,
  renderEmpty: Ze,
  emptyActions: de,
  leadingActions: j,
  hideLeadingOnEmpty: te = !1,
  footerActions: ke,
  fieldActions: Ge,
  multiple: S,
  open: Be,
  onOpenChange: Qe,
  hideTrigger: le = !1,
  anchorRef: fe,
  portalTarget: ut,
  renderTrigger: vt,
  renderItem: Ue,
  editRecord: F,
  onEditPendingChange: oe,
  onEditExitTab: He,
  highlightOnOpen: Oe = !0,
  ref: yt
}) {
  const dt = u !== void 0, _e = uo(), [on, jt] = se(""), W = dt ? u : on, Ve = D((s) => {
    dt || jt(s), l == null || l(s);
  }, [dt, l]), wt = Be !== void 0, [ft, q] = se(!1), Z = wt ? Be : ft, G = D((s) => {
    wt || q(s), Qe == null || Qe(s);
  }, [wt, Qe]), [$e, cn] = se(n === "inline"), _t = be(() => t.map((s) => s.key).join("\0"), [t]), Dt = be(() => new Set(_t ? _t.split("\0") : []), [_t]), [Xe, Kt] = se(() => N ? Dt : /* @__PURE__ */ new Set()), [It, Yt] = se(!1), [he, _n] = se(0), sn = $(0), Ut = $(!1), Vt = $(null), Wt = $(null), Ne = D((s, g = "keyboard") => {
    const M = g === "pointer";
    sn.current === s && Ut.current === M || (sn.current = s, Ut.current = M, _n(s));
  }, []), $t = D((s, g) => {
    Gi(g.nativeEvent) && Ne(s, "pointer");
  }, [Ne]), ze = $(null), Xt = $(null), wn = $(null), Pe = $(null), Ke = $(null), ht = $(0), Nt = _r();
  qi(Nt);
  const xt = Ri(), Fe = jc(), gt = Kc(), Qt = Wc(), gn = qc(), Se = Pr(), je = Bt(), kt = Ft ? Math.max(32, ve(32, 44, je)) : 20, St = Ft ? Math.max(16, ve(16, 20, je)) : 14, Et = 8 + (((Ge == null ? void 0 : Ge.length) || 0) + (W ? 1 : 0)) * (Se.box + 2), [Ce, At] = se({ top: 0, left: 0, maxH: 288, ready: !1 }), [Cn, Kn] = se(0), Tn = le && K == null;
  ec({
    anchorRef: fe ?? ze,
    panelRef: Pe,
    open: Z && (!Tn || Cn > 0),
    maxHeight: ne,
    anchorRectRef: Ke,
    onPosition: (s) => At({ top: s.top, left: s.left, maxH: s.maxH, ready: s.ready })
  }), lt(() => {
    const s = (fe == null ? void 0 : fe.current) ?? ze.current;
    !Z || !s || Kn(s.getBoundingClientRect().width);
  }, [Z, $e, fe]);
  const [an, xn] = se(!1);
  ue(() => {
    Z && xn(!0);
  }, [Z]);
  const En = Hi({
    visible: Z,
    morph: Le,
    anchor: () => {
      var s;
      return ((s = (fe == null ? void 0 : fe.current) ?? ze.current) == null ? void 0 : s.getBoundingClientRect()) ?? null;
    },
    ref: Pe,
    cloneOnUnmount: !0,
    onClosed: () => xn(!1)
  });
  ue(() => {
    var g;
    if (!an) return;
    const s = (g = Pe.current) == null ? void 0 : g.querySelector("[data-search-scroller]");
    if (s)
      return pc(s);
  }, [an]);
  const ln = (de || []).map(
    (s) => typeof s.label == "function" ? s.label(W) : s.label
  ), re = be(
    () => xs({
      items: e,
      groups: t,
      /* show-all mode: the query only moves the highlight, every option stays
         in the list (the old I/E + D/N autocomplete contract). */
      query: U ? "" : W,
      browseGroups: x || N || T,
      browseAll: Y,
      expandedGroups: Xe,
      emptyActionLabels: ln
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [e, t, W, U, x, N, T, Y, Xe, ln.join("\0")]
  ), it = be(
    () => (j || []).map((s, g) => ({
      kind: "action",
      label: typeof s.label == "function" ? s.label(W) : s.label,
      actionIndex: g,
      source: "leading"
    })),
    [j, W]
  ), tn = be(
    () => (ke || []).map((s, g) => ({
      kind: "action",
      label: typeof s.label == "function" ? s.label(W) : s.label,
      actionIndex: g,
      source: "footer"
    })),
    [ke, W]
  ), Gt = re.some((s) => s.kind === "empty"), Je = it.length > 0 && !(te && Gt), Ye = Je ? it.length : 0, pt = be(
    () => [...Je ? it : [], ...re, ...tn],
    [Je, it, re, tn]
  ), Ct = !!y || T && !W.trim(), ot = be(
    () => pt.map((s, g) => ({ row: s, index: g })).filter((s) => !(s.row.kind === "empty" || s.row.kind === "item" && s.row.hidden || s.row.kind === "group" && !Ct)),
    [pt, Ct]
  ), Jt = (T || N) && !W.trim(), pn = Z && he >= 0 && ot.some((s) => s.index === he) ? `${_e}-opt-${he}` : void 0, Ae = !!S, mn = be(
    () => e.filter((s) => s.checkable !== !1).map((s) => s.id),
    [e]
  ), un = be(() => W.trim() ? Vi(e, t, W).hits.filter((s) => s.item.checkable !== !1).map((s) => s.item.id) : mn, [e, t, W, mn]), nn = be(() => new Set(un), [un]), Wn = be(() => {
    const s = new Set((S == null ? void 0 : S.disabledIds) ?? []);
    for (const g of e) g.disabled && s.add(g.id);
    return Array.from(s);
  }, [e, S == null ? void 0 : S.disabledIds]), ce = yc({
    mode: (S == null ? void 0 : S.mode) ?? "draft",
    selectedIds: (S == null ? void 0 : S.selectedIds) ?? wc,
    itemIds: mn,
    visibleIds: un,
    max: S == null ? void 0 : S.max,
    disabledIds: Wn,
    indicator: S == null ? void 0 : S.indicator,
    onCommit: S == null ? void 0 : S.onCommit,
    onDraftChange: S == null ? void 0 : S.onDraftChange,
    onToggle: S == null ? void 0 : S.onToggle
  }), h = $(ce.reset);
  h.current = ce.reset;
  const C = typeof (S == null ? void 0 : S.commitLabel) == "function" ? S.commitLabel(ce.count) : (S == null ? void 0 : S.commitLabel) ?? `Select ${ce.count}`, [v, w] = se(null), L = $(null), J = $(!0), _ = $(oe);
  _.current = oe, ue(() => (J.current = !0, () => {
    var s;
    J.current = !1, L.current && (L.current = null, (s = _.current) == null || s.call(_, !1));
  }), []);
  const ge = $(/* @__PURE__ */ new Map()), ye = $(null), [ct, Me] = se({}), [mt, et] = se(null), Lt = be(
    () => new Set((S == null ? void 0 : S.disabledIds) ?? []),
    [S == null ? void 0 : S.disabledIds]
  ), st = D((s) => !!s.disabled || Ae && Lt.has(s.id), [Ae, Lt]), We = D((s) => {
    if (!s || s.kind !== "item" || s.hidden) return null;
    const g = s.hit.item;
    if (!ms(g) || st(g)) return null;
    const M = bs(g, F);
    return M ? { item: g, action: M } : null;
  }, [F, st]), tt = be(() => {
    if (!F || v) return [];
    const s = [];
    return re.forEach((g, M) => {
      const A = We(g);
      A && s.push({ item: A.item, rowIndex: Ye + M, action: A.action });
    }), s;
  }, [F, v, re, Ye, We]), en = be(
    () => Ft ? tt : tt.filter((s) => s.rowIndex === he),
    [tt, he]
  ), Mt = D(() => {
    const s = Pe.current;
    if (!s) return;
    const g = s.getBoundingClientRect(), M = s.querySelector("[data-search-scroller]"), A = (M == null ? void 0 : M.getBoundingClientRect()) ?? g;
    let I = A.top;
    for (const Ee of s.querySelectorAll("[data-sticky-header]"))
      for (const De of Array.from(Ee.children)) {
        const rt = De.getBoundingClientRect();
        rt.height > 0 && rt.top <= A.top + 1 && rt.bottom > I && rt.bottom < A.bottom && (I = Math.min(rt.bottom, A.bottom));
      }
    const V = {
      top: Math.round(Math.max(0, I - g.top)),
      right: Math.round(Math.max(0, g.right - A.right)),
      bottom: Math.round(Math.max(0, g.bottom - A.bottom)),
      left: Math.round(Math.max(0, A.left - g.left))
    };
    et((Ee) => JSON.stringify(Ee) === JSON.stringify(V) ? Ee : V);
    const Te = new Set(en.map((Ee) => Ee.item.id)), xe = {};
    for (const Ee of tt) {
      if (!Te.has(Ee.item.id)) continue;
      const De = s.querySelector(`[data-search-row="${Ee.rowIndex}"]`);
      if (!De) continue;
      const rt = De.querySelector("[data-search-edit-slot]"), at = De.getBoundingClientRect(), fn = rt ? rt.getBoundingClientRect() : null, Zt = fn ?? {
        top: at.top + (at.height - kt) / 2,
        bottom: at.top + (at.height + kt) / 2,
        left: at.right - kt - 4,
        width: kt,
        height: kt
      };
      Zt.bottom <= I || Zt.top >= A.bottom || (xe[Ee.item.id] = {
        top: Math.round(Zt.top - g.top),
        left: Math.round(Zt.left - g.left),
        width: Math.round(fn ? Zt.width : kt),
        height: Math.round(fn ? Zt.height : kt)
      });
    }
    Me((Ee) => JSON.stringify(Ee) === JSON.stringify(xe) ? Ee : xe);
  }, [tt, en, kt]);
  lt(() => {
    !Z || v || !F || Mt();
  }, [Z, v, F, Mt, re, Xe, he, W, Ce.ready, Ce.left, Ce.top, e, ce.count]), ue(() => {
    var I, V;
    if (!Z || v || !F) return;
    const s = (I = Pe.current) == null ? void 0 : I.querySelector("[data-search-scroller]");
    if (!s) return;
    let g = 0;
    const M = () => {
      g || (g = requestAnimationFrame(() => {
        g = 0, Mt();
      }));
    };
    s.addEventListener("scroll", M, { passive: !0 }), window.addEventListener("resize", M);
    let A = null;
    if (typeof ResizeObserver < "u") {
      A = new ResizeObserver(M), A.observe(s);
      for (const Te of ((V = Pe.current) == null ? void 0 : V.querySelectorAll("[data-search-group-items]")) ?? [])
        A.observe(Te);
    }
    return () => {
      s.removeEventListener("scroll", M), window.removeEventListener("resize", M), A == null || A.disconnect(), g && cancelAnimationFrame(g);
    };
  }, [Z, v, F, Mt, Xe]);
  const bt = D(() => {
    const s = (fe == null ? void 0 : fe.current) ?? ze.current;
    if (!s) return null;
    const g = [];
    Xt.current && g.push(Xt.current), g.push(...Array.from(s.querySelectorAll("[data-search-input], input, textarea, [data-search-trigger]")));
    for (const M of g) {
      if (!M.isConnected || M.getAttribute("tabindex") === "-1" || M.closest('[inert], [hidden], [aria-hidden="true"]')) continue;
      const A = M.ownerDocument.defaultView;
      if (A) {
        const I = A.getComputedStyle(M);
        if (I.display === "none" || I.visibility === "hidden") continue;
      }
      return M;
    }
    return null;
  }, [fe]), Rt = D(() => {
    var s;
    (s = bt()) == null || s.focus({ preventScroll: !0 });
  }, [bt]), b = D((s) => {
    var Te;
    if (L.current) return;
    const g = re.find((xe) => xe.kind === "item" && !xe.hidden && xe.hit.item.id === s), M = We(g);
    if (!M) return;
    const { item: A, action: I } = M;
    L.current = s, w(s), (Te = _.current) == null || Te.call(_, !0);
    let V;
    try {
      V = Promise.resolve(I.open());
    } catch {
      V = Promise.resolve("unavailable");
    }
    V.catch(() => "unavailable").then(() => {
      var at, fn, Zt;
      if (!J.current) return;
      L.current = null, w(null), (at = _.current) == null || at.call(_, !1);
      const xe = ((fn = (fe == null ? void 0 : fe.current) ?? ze.current) == null ? void 0 : fn.ownerDocument) ?? document, Ee = xe.activeElement, De = Ee instanceof Element ? Ee : null;
      (!De || De === xe.body || De === xe.documentElement || !!((Zt = De.closest) != null && Zt.call(De, '[role="dialog"], [data-search-panel], [data-search-edit-layer]'))) && Rt();
    });
  }, [re, We, Rt, fe]), E = D((s) => {
    const g = ge.current.get(s);
    return !g || !g.isConnected ? !1 : (g.focus({ preventScroll: !0 }), !0);
  }, []), O = D(() => {
    Rt();
  }, [Rt]), ae = D((s) => {
    if (He) {
      He(s);
      return;
    }
    const g = bt();
    if (g) {
      const M = Hr(g), A = s ? M.prev[0] : M.next[0];
      A ? A.focus() : g.blur();
    }
  }, [He, bt]), X = D((s = !0) => {
    var g;
    L.current || (G(!1), n === "expandable" && ((g = Xt.current) == null || g.blur(), cn(!1), s && requestAnimationFrame(() => {
      Yi(ze.current) && Ui(ze.current, wn.current);
    })), wt || Ve(""), Ne(0), Kt(N ? Dt : /* @__PURE__ */ new Set()), k == null || k());
  }, [n, k, Ve, N, Dt, wt, G]);
  ue(() => {
    if (W.trim() || !N) {
      Kt((s) => s.size ? /* @__PURE__ */ new Set() : s);
      return;
    }
    Kt((s) => s.size === Dt.size && [...Dt].every((g) => s.has(g)) ? s : Dt);
  }, [W, N, Dt]);
  const pe = $(!1), Re = $(!1);
  lt(() => {
    if (!Z) {
      pe.current = !1, Re.current = !1, Yt(!1), N || Kt((I) => I.size ? /* @__PURE__ */ new Set() : I);
      return;
    }
    if (pe.current || !T || W.trim()) return;
    const s = R ? [R] : [...(S == null ? void 0 : S.selectedIds) ?? []], g = new Set(s), M = g.size ? t.filter((I) => e.some((V) => V.group === I.key && g.has(V.id))).map((I) => I.key) : [];
    if (M.length === 0) {
      pe.current = !0;
      return;
    }
    const A = H === "single" ? M.slice(0, 1) : M;
    if (!A.every((I) => Xe.has(I))) {
      Re.current = !0, Yt(!0), Kt(new Set(A));
      return;
    }
    if (Oe && R) {
      const I = pt.findIndex((V) => V.kind === "item" && V.hit.item.id === R);
      I >= 0 && Ne(I);
    }
    pe.current = !0;
  }, [Z, T, W, t, e, R, S == null ? void 0 : S.selectedIds, H, Xe, pt, Oe, Ne, N]);
  const we = D((s) => {
    Kt((g) => {
      const M = new Set(g);
      return M.has(s) ? M.delete(s) : (H === "single" && M.clear(), M.add(s)), M;
    });
  }, [H]), nt = D(() => {
    var g;
    if (Z) {
      (g = Xt.current) == null || g.focus();
      return;
    }
    if (h.current(), n === "expandable" && !$e) {
      const M = ze.current;
      if (M) {
        const A = M.style.transition, I = M.style.width;
        M.style.transition = "none", M.style.width = `${Q}px`;
        const V = M.getBoundingClientRect();
        Ke.current = { left: V.left, top: V.top, width: V.width, height: V.height }, M.style.width = I, M.offsetWidth, M.style.transition = A, window.clearTimeout(ht.current), ht.current = window.setTimeout(() => {
          Ke.current = null;
        }, yn + 80);
      }
    }
    cn(!0), G(!0);
    const s = R ? re.findIndex((M) => M.kind === "item" && M.hit.item.id === R) : -1;
    Ne(s >= 0 ? Ye + s : Oe ? Ye : -1);
  }, [Z, n, $e, Q, Ye, re, R, Oe]);
  ue(() => () => {
    window.clearTimeout(ht.current), Ke.current = null;
  }, []), ue(() => {
    Z || (Vt.current = null), Wt.current = null;
  }, [Z, W]), lt(() => {
    var s;
    n !== "expandable" || !$e || !Z || !z || (s = Xt.current) == null || s.focus({ preventScroll: !0 });
  }, [n, $e, Z, z]);
  const Pt = $(X);
  Pt.current = X;
  const zt = Z && !le && (n === "inline" || $e);
  ue(() => {
    var A;
    if (!zt) return;
    const s = ((A = ze.current) == null ? void 0 : A.ownerDocument) ?? document, g = s.defaultView;
    if (!g) return;
    const M = (I) => {
      if (I.key !== "Escape" || I.defaultPrevented || L.current) return;
      const V = I.target, Te = s.activeElement, xe = (De) => {
        var rt, at;
        return !!De && (De instanceof Element || De.nodeType === 1) && (((rt = De.closest) == null ? void 0 : rt.call(De, "[data-search-edit]")) || ((at = ye.current) == null ? void 0 : at.contains(De)));
      };
      if (xe(Te) || xe(V)) return;
      const Ee = (De) => {
        var rt, at;
        return !!De && (((rt = ze.current) == null ? void 0 : rt.contains(De)) || ((at = Pe.current) == null ? void 0 : at.contains(De)));
      };
      !Ee(Te) && !Ee(V) || (I.preventDefault(), I.stopImmediatePropagation(), Pt.current());
    };
    return g.addEventListener("keydown", M, !0), () => g.removeEventListener("keydown", M, !0);
  }, [zt]), ue(() => {
    var M;
    if (!Z) return;
    const s = ((M = ze.current) == null ? void 0 : M.ownerDocument) ?? Nt;
    if (!s) return;
    const g = (A) => {
      var V, Te, xe, Ee;
      if (L.current) return;
      const I = ((V = A.composedPath) == null ? void 0 : V.call(A)[0]) ?? A.target;
      !I || typeof I.nodeType != "number" || (Te = ze.current) != null && Te.contains(I) || (xe = Pe.current) != null && xe.contains(I) || (Ee = fe == null ? void 0 : fe.current) != null && Ee.contains(I) || X(!1);
    };
    return s.addEventListener("pointerdown", g, !0), () => s.removeEventListener("pointerdown", g, !0);
  }, [Z, X, Nt, fe]);
  const rn = D((s) => {
    var g;
    if (!L.current && !(s.kind === "item" && st(s.hit.item))) {
      if (s.kind === "item" ? Vt.current = s.hit.item.id : (s.kind === "group" || s.kind === "action") && (Vt.current = null), s.kind === "group") {
        if (Ae) {
          const M = (g = S == null ? void 0 : S.groupToken) == null ? void 0 : g.call(S, s.group.key);
          if (M) {
            ce.canToggle(M) && ce.toggle(M);
            return;
          }
          const A = e.filter((I) => I.group === s.group.key && I.checkable !== !1 && nn.has(I.id) && !ce.isDisabled(I.id)).map((I) => I.id);
          A.length && ce.toggleGroup(A);
          return;
        }
        y ? (y(s.group), p && X()) : Ct && we(s.group.key);
        return;
      }
      if (s.kind === "item") {
        if (Ae) {
          if (ce.canToggle(s.hit.item.id)) {
            const M = ot.findIndex((I) => I.row === s), A = (I) => {
              const V = ot[I];
              return (V == null ? void 0 : V.row.kind) === "item" ? V.row.hit.item.id : null;
            };
            Wt.current = M < 0 ? null : { up: A(M - 1), down: A(M + 1) }, ce.toggle(s.hit.item.id), Ne(-1, "keyboard");
          }
          return;
        }
        f(s.hit.item), p && X();
        return;
      }
      if (s.kind === "action") {
        const M = s.source === "leading" ? j : s.source === "footer" ? ke : de, A = M == null ? void 0 : M[s.actionIndex];
        A && A.onClick(W), p && X();
      }
    }
  }, [X, p, de, ke, Ct, st, e, j, S, Ae, ot, f, y, W, ce, Ne, we, nn]), dn = (s) => {
    if (ot.length === 0) return;
    const g = Wt.current, M = s === 1 ? g == null ? void 0 : g.down : g == null ? void 0 : g.up;
    if (M != null) {
      const Te = ot.find(
        (xe) => xe.row.kind === "item" && xe.row.hit.item.id === M
      );
      if (Te) {
        Wt.current = null, Ne(Te.index);
        return;
      }
    }
    let A = he;
    if (A < 0 && Vt.current) {
      const Te = ot.find(
        (xe) => xe.row.kind === "item" && xe.row.hit.item.id === Vt.current
      );
      Te && (A = Te.index);
    }
    const I = ot.findIndex((Te) => Te.index === A), V = I < 0 ? 0 : (I + s + ot.length) % ot.length;
    Ne(ot[V].index);
  };
  fo(yt, () => ({
    moveHighlight: dn,
    activateHighlighted: () => {
      if (Ut.current) return !1;
      const s = he >= 0 ? pt[he] : void 0;
      return s ? (rn(s), Ne(-1, "keyboard"), !0) : !1;
    },
    close: X,
    selectAll: () => {
      Ae && ce.setAll(!0);
    },
    setSelection: (s) => {
      ce.reset(s);
    },
    editHighlighted: () => {
      if (L.current) return !1;
      const s = We(he >= 0 ? pt[he] : void 0);
      return s ? (b(s.item.id), !0) : !1;
    },
    focusEditHighlighted: () => {
      const s = We(he >= 0 ? pt[he] : void 0);
      return s ? E(s.item.id) : !1;
    },
    isEditing: () => !!L.current
  }), [pt, he, rn, X, We, b, E]);
  const tr = (s) => {
    if (!L.current) {
      if (F && s.key === "F2" && Z) {
        if (Rn(s)) return;
        s.preventDefault(), s.stopPropagation();
        const g = We(he >= 0 ? pt[he] : void 0);
        g && E(g.item.id);
        return;
      }
      if (F && s.key === "Enter" && s.altKey && Z) {
        if (Rn(s)) return;
        s.preventDefault(), s.stopPropagation();
        const g = We(he >= 0 ? pt[he] : void 0);
        g && b(g.item.id);
        return;
      }
      if (Ae && (s.metaKey || s.ctrlKey) && s.key.toLowerCase() === "a") {
        s.preventDefault(), s.stopPropagation(), ce.setAll(!0);
        return;
      }
      if (s.key === "ArrowDown")
        s.preventDefault(), Z ? dn(1) : nt();
      else if (s.key === "ArrowUp")
        s.preventDefault(), dn(-1);
      else if ((s.key === "ArrowRight" || s.key === "ArrowLeft") && T && Z && !W.trim()) {
        const g = pt[he];
        if ((g == null ? void 0 : g.kind) === "group") {
          const M = Xe.has(g.group.key);
          (s.key === "ArrowRight" || M) && (s.preventDefault(), we(g.group.key));
        } else if ((g == null ? void 0 : g.kind) === "item" && s.key === "ArrowLeft" && g.hit.item.group) {
          s.preventDefault();
          const M = g.hit.item.group;
          Xe.has(M) && we(M);
          const A = pt.findIndex((I) => I.kind === "group" && I.group.key === M);
          A >= 0 && Ne(A);
        }
      } else if (s.key === "Enter") {
        if (s.preventDefault(), Rn(s)) return;
        const g = pt[he] ?? pt[0];
        g && rn(g);
      } else s.key === "Escape" && (s.preventDefault(), X());
    }
  }, Vr = (s) => {
    L.current || n === "expandable" && !$e || (Ve(s), Z || G(!0));
  };
  ue(() => {
    if (U) {
      const g = W.trim().toLowerCase();
      if (!g) {
        const A = R ? re.findIndex((I) => I.kind === "item" && I.hit.item.id === R) : -1;
        Ne(A >= 0 ? Ye + A : -1);
        return;
      }
      const M = re.findIndex((A) => A.kind === "item" && A.hit.item.label.toLowerCase().includes(g));
      Ne(M >= 0 ? Ye + M : -1);
      return;
    }
    if (wt) {
      const g = W.trim().toLowerCase();
      if (!!g && e.some((I) => (
        // Multi pickers ignore the synthetic create row so a typed prefix
        // lights the first real record; single free-text fields keep the
        // create row as the exact "commit what I typed" match.
        (I.tone !== "create" || !Ae) && (I.id.toLowerCase() === g || I.label.toLowerCase() === g)
      ))) {
        Ne(-1);
        return;
      }
      const A = re.findIndex((I) => I.kind === "item" && I.hit.item.tone !== "create");
      if (A >= 0) {
        Ne(Ye + A);
        return;
      }
    }
    const s = re.findIndex((g) => g.kind === "item");
    Ne(s >= 0 ? Ye + s : Ye);
  }, [W]), ue(() => {
    if (!Z || W.trim()) return;
    const s = R ? re.findIndex((g) => g.kind === "item" && g.hit.item.id === R) : -1;
    Ne(s >= 0 ? Ye + s : Oe ? Ye : -1);
  }, [Z]), lt(() => {
    Z && h.current();
  }, [Z]);
  const Xr = (s) => /* @__PURE__ */ ee("span", { className: "absolute right-1 top-1/2 -translate-y-1/2 flex items-center gap-0.5", children: [
    Ge == null ? void 0 : Ge.map((g) => /* @__PURE__ */ m(
      "button",
      {
        type: "button",
        "aria-label": g.label,
        title: g.label,
        tabIndex: $e ? 0 : -1,
        onMouseDown: (M) => M.preventDefault(),
        onClick: () => {
          g.onClick(W, { close: X }), g.keepOpen || X();
        },
        style: { width: Se.box, height: Se.box },
        className: "flex items-center justify-center rounded text-zinc-400 hover:text-zinc-700",
        "data-search-field-action": g.key,
        children: /* @__PURE__ */ m(
          "span",
          {
            style: { width: Se.icon, height: Se.icon },
            className: "flex items-center justify-center [&>svg]:w-full [&>svg]:h-full",
            children: g.icon
          }
        )
      },
      g.key
    )),
    W && /* @__PURE__ */ m(
      "button",
      {
        type: "button",
        "aria-label": "Clear search",
        tabIndex: $e ? 0 : -1,
        onMouseDown: (g) => g.preventDefault(),
        onClick: s,
        style: { width: Se.box, height: Se.box },
        className: "ui-icon-btn flex items-center justify-center rounded",
        children: /* @__PURE__ */ m(Dr, { size: Se.icon })
      }
    )
  ] }), Qr = i === void 0 ? /* @__PURE__ */ m(Tr, { className: "w-3.5 h-3.5" }) : i, Jr = o === void 0 ? Qr : o, nr = Jr ? /* @__PURE__ */ m(
    "span",
    {
      "data-search-field-icon": !0,
      className: "ui-icon absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none flex items-center justify-center [&>svg]:w-full [&>svg]:h-full",
      style: { width: Se.icon, height: Se.icon },
      children: Jr
    }
  ) : null, ro = /* @__PURE__ */ ee("div", { className: "relative w-full", children: [
    nr,
    /* @__PURE__ */ m(
      "input",
      {
        ref: Xt,
        value: W,
        "data-search-input": !0,
        role: "combobox",
        "aria-expanded": Z && !v,
        "aria-controls": `${_e}-listbox`,
        "aria-activedescendant": v ? void 0 : pn,
        "aria-autocomplete": "list",
        "aria-keyshortcuts": F ? "Alt+Enter F2" : void 0,
        onChange: (s) => Vr(s.target.value),
        onFocus: () => {
          x && nt();
        },
        onClick: () => {
          x && nt();
        },
        onKeyDown: tr,
        placeholder: d,
        style: { paddingRight: Et },
        className: `${lr("sm")} w-full ${nr ? "pl-8" : ""}`
      }
    ),
    Xr(() => {
      Ve(""), Z || nt();
    })
  ] }), io = /* @__PURE__ */ ee("div", { className: "absolute inset-0", children: [
    nr,
    /* @__PURE__ */ m(
      "input",
      {
        ref: Xt,
        value: W,
        "data-search-input": !0,
        role: "combobox",
        "aria-expanded": Z && !v,
        "aria-controls": `${_e}-listbox`,
        "aria-activedescendant": v ? void 0 : pn,
        "aria-autocomplete": "list",
        "aria-keyshortcuts": F ? "Alt+Enter F2" : void 0,
        onChange: (s) => Vr(s.target.value),
        onFocus: () => {
          x && $e && nt();
        },
        onClick: () => {
          x && $e && nt();
        },
        onKeyDown: tr,
        placeholder: d,
        tabIndex: $e ? 0 : -1,
        style: { paddingRight: Et },
        className: `${lr("sm")} h-full w-full ${nr ? "pl-8" : ""}`
      }
    ),
    Xr(() => {
      Ve(""), !Z && $e && nt();
    })
  ] });
  ue(() => {
    if (!Z || Ut.current) return;
    const s = Pe.current;
    Xn(
      s == null ? void 0 : s.querySelector(`[data-search-row="${he}"]`),
      "nearest",
      (s == null ? void 0 : s.querySelector("[data-search-scroller]")) ?? null
    );
  }, [Z, he]);
  const mr = $(re);
  mr.current = re;
  const Zr = $(R);
  Zr.current = R;
  const ei = $(S == null ? void 0 : S.selectedIds);
  ei.current = S == null ? void 0 : S.selectedIds, lt(() => {
    if (!Z || !Re.current || !It) return;
    const s = Pe.current;
    if (!s) return;
    const g = R ? [R] : [...(S == null ? void 0 : S.selectedIds) ?? []];
    if (!g.length) {
      Re.current = !1;
      return;
    }
    const M = new Set(g), A = re.findIndex((V) => V.kind === "item" && M.has(V.hit.item.id));
    if (A < 0) {
      Re.current = !1;
      return;
    }
    const I = s.querySelector(`[data-search-row="${Ye + A}"]`);
    I && (Xn(I, "center", s.querySelector("[data-search-scroller]") ?? null), Re.current = !1);
  }, [Z, Xe, re, R, S == null ? void 0 : S.selectedIds, It, Ye]), lt(() => {
    It && Yt(!1);
  }, [It]);
  const ti = hc({
    open: Z,
    block: "center",
    ready: Ce.ready,
    scroller: () => {
      var s;
      return ((s = Pe.current) == null ? void 0 : s.querySelector("[data-search-scroller]")) ?? null;
    },
    row: () => {
      var M;
      let s = -1;
      const g = Zr.current;
      if (g)
        s = mr.current.findIndex((A) => A.kind === "item" && A.hit.item.id === g);
      else {
        const A = ei.current;
        if (A && A.length) {
          const I = new Set(A);
          s = mr.current.findIndex((V) => V.kind === "item" && I.has(V.hit.item.id));
        }
      }
      return s < 0 ? null : ((M = Pe.current) == null ? void 0 : M.querySelector(`[data-search-row="${s}"]`)) ?? null;
    }
  }), br = (s, g, M = !1) => {
    const A = he === g, I = !Ae && R !== void 0 && s.hit.item.id === R, V = Ae ? ce.isSelected(s.hit.item.id) : I, Te = st(s.hit.item), xe = Ae && !ce.canToggle(s.hit.item.id), Ee = s.hit.item.tone === "create" ? ie === "light" ? { background: A ? "#d1fae5" : "#ecfdf5", color: A ? "#065f46" : "#047857" } : { background: A ? "rgba(6, 95, 70, 0.7)" : "rgba(6, 78, 59, 0.4)", color: A ? "#d1fae5" : "#6ee7b7" } : void 0, rt = !!F && s.hit.item.tone !== "create" && s.hit.item.checkable !== !1 && !Te ? /* @__PURE__ */ m(
      "span",
      {
        "data-search-edit-slot": !0,
        "aria-hidden": "true",
        className: "pointer-events-none inline-flex shrink-0",
        style: { width: kt, height: kt }
      }
    ) : void 0;
    return /* @__PURE__ */ ee(
      "button",
      {
        type: "button",
        role: "option",
        id: `${_e}-opt-${g}`,
        "aria-selected": V,
        "aria-disabled": Te || xe ? !0 : void 0,
        tabIndex: -1,
        "data-search-item": s.hit.item.id,
        "data-search-row": g,
        "data-search-create": s.hit.item.tone === "create" ? "" : void 0,
        onMouseDown: (at) => at.preventDefault(),
        onPointerMove: (at) => $t(g, at),
        onClick: () => rn(s),
        style: { ...gt, ...M ? Qt : null, ...s.hit.item.rowStyle, ...Ee },
        className: `w-full text-left rounded flex items-center gap-2 outline-none cursor-pointer select-none ${Fe.itemDefault} ${s.hit.item.rowClassName ?? ""} ${I ? "ui-item-selected" : ""} ${A ? "ui-item-highlighted" : ""} ${Te ? "opacity-30 pointer-events-none" : xe ? "opacity-50" : ""}`,
        children: [
          Ae && s.hit.item.checkable !== !1 && /* @__PURE__ */ m(ui, { checked: V, disabled: Te || xe, indicator: S == null ? void 0 : S.indicator }),
          Ue ? /* @__PURE__ */ ee(Ht, { children: [
            /* @__PURE__ */ m("span", { className: "flex min-w-0 flex-1 items-center gap-2", children: Ue(s.hit.item, { checked: V, disabled: Te }) }),
            rt
          ] }) : /* @__PURE__ */ ee(Ht, { children: [
            s.hit.item.icon && /* @__PURE__ */ m("span", { className: `${Fe.icon} shrink-0`, children: s.hit.item.icon }),
            /* @__PURE__ */ m("span", { className: "flex-1 truncate", children: s.hit.item.label }),
            rt,
            (s.hit.detail || s.hit.item.detail) && /* @__PURE__ */ m("span", { className: "shrink-0 max-w-[55%] truncate text-[10px] text-zinc-400", children: s.hit.detail || s.hit.item.detail }),
            I && /* @__PURE__ */ m(Rr, { className: "ui-icon w-3.5 h-3.5 shrink-0", "aria-hidden": !0 })
          ] })
        ]
      },
      `item:${s.hit.item.id}`
    );
  }, oo = (s, g) => {
    var ri;
    const M = Xe.has(s.group.key), A = T && !W.trim(), I = Ct, V = I && he === g, Te = Ae ? e.filter((qe) => qe.group === s.group.key && nn.has(qe.id) && qe.checkable !== !1) : [], xe = Te.filter((qe) => !ce.isDisabled(qe.id)).map((qe) => qe.id), Ee = Ae ? (ri = S == null ? void 0 : S.groupToken) == null ? void 0 : ri.call(S, s.group.key) : void 0, De = !!Ee && ce.isSelected(Ee), rt = De ? "all" : xe.length > 0 ? ce.groupState(xe) : "none", at = De ? Te.length : Te.reduce((qe, so) => qe + (ce.isSelected(so.id) ? 1 : 0), 0), fn = Ae && /* @__PURE__ */ m(
      "button",
      {
        type: "button",
        tabIndex: -1,
        "aria-label": `Select all ${s.group.label}`,
        onMouseDown: (qe) => qe.preventDefault(),
        onClick: (qe) => {
          qe.stopPropagation(), Ee ? ce.toggle(Ee) : xe.length && ce.toggleGroup(xe);
        },
        className: `shrink-0 flex items-center justify-center rounded ${Ee || xe.length ? "cursor-pointer" : "cursor-not-allowed"}`,
        children: /* @__PURE__ */ m(
          ui,
          {
            checked: rt === "all",
            indeterminate: rt === "some",
            disabled: !Ee && xe.length === 0,
            indicator: S == null ? void 0 : S.indicator
          }
        )
      }
    ), Zt = Ae ? /* @__PURE__ */ ee("span", { className: `shrink-0 tabular-nums text-[10px] ${I ? "text-[color:var(--ui-text-faint)]" : "opacity-70"}`, children: [
      at,
      "/",
      Te.length
    ] }) : s.group.count !== void 0 && /* @__PURE__ */ m("span", { className: `shrink-0 tabular-nums ${I ? "text-[10px] text-[color:var(--ui-text-faint)]" : "opacity-70"}`, children: s.group.count });
    return I ? /* @__PURE__ */ m("div", { "data-sticky-header": !0, children: /* @__PURE__ */ ee(
      "div",
      {
        role: "option",
        id: `${_e}-opt-${g}`,
        "aria-selected": !1,
        "aria-expanded": A ? M : void 0,
        "data-search-group": s.group.key,
        "data-search-row": g,
        onMouseDown: (qe) => qe.preventDefault(),
        onPointerMove: (qe) => $t(g, qe),
        onClick: () => {
          A && we(s.group.key);
        },
        style: gt,
        className: `w-full rounded flex items-center gap-1 outline-none select-none font-medium ${Fe.itemDefault} ${V ? "ui-item-highlighted" : ""}`,
        children: [
          fn,
          /* @__PURE__ */ ee(
            "button",
            {
              type: "button",
              tabIndex: -1,
              onMouseDown: (qe) => qe.preventDefault(),
              onClick: (qe) => {
                qe.stopPropagation(), rn(s);
              },
              className: "flex w-auto min-w-0 max-w-full cursor-pointer items-center gap-2 text-left",
              children: [
                s.group.icon && /* @__PURE__ */ m("span", { className: `${Fe.icon} shrink-0`, children: s.group.icon }),
                /* @__PURE__ */ m("span", { className: "truncate", children: s.group.label })
              ]
            }
          ),
          /* @__PURE__ */ m("span", { className: "min-w-0 flex-1" }),
          Zt,
          A && /* @__PURE__ */ m(
            "button",
            {
              type: "button",
              tabIndex: -1,
              "aria-label": `${M ? "Collapse" : "Expand"} ${s.group.label}`,
              "aria-expanded": M,
              onMouseDown: (qe) => qe.preventDefault(),
              onClick: (qe) => {
                qe.stopPropagation(), we(s.group.key);
              },
              style: { width: Se.box, height: Se.box },
              className: "shrink-0 flex cursor-pointer items-center justify-center rounded text-[color:var(--ui-text-muted)] hover:text-[color:var(--ui-text)]",
              children: /* @__PURE__ */ m(
                Yn,
                {
                  size: Se.icon,
                  className: `transition-transform duration-200 ${M ? "rotate-180" : ""}`
                }
              )
            }
          )
        ]
      }
    ) }, `group:${s.group.key}`) : /* @__PURE__ */ m("div", { "data-sticky-header": !0, children: /* @__PURE__ */ ee(
      "div",
      {
        role: "presentation",
        "data-search-group": s.group.key,
        "data-search-row": g,
        style: gn,
        className: "w-full flex items-center gap-2 select-none font-semibold uppercase tracking-wider ui-label",
        children: [
          fn,
          s.group.icon && /* @__PURE__ */ m("span", { className: `${Fe.icon} shrink-0`, children: s.group.icon }),
          /* @__PURE__ */ m("span", { className: "flex-1 truncate", children: s.group.label }),
          Zt
        ]
      }
    ) }, `group:${s.group.key}`);
  }, vr = (s, g) => {
    var I;
    const M = he === g, A = s.source === "leading" ? j : s.source === "footer" ? ke : de;
    return /* @__PURE__ */ ee(
      "button",
      {
        type: "button",
        role: "option",
        id: `${_e}-opt-${g}`,
        "aria-selected": !1,
        tabIndex: -1,
        "data-search-action": s.source || "empty",
        "data-search-row": g,
        onMouseDown: (V) => V.preventDefault(),
        onPointerMove: (V) => $t(g, V),
        onClick: () => rn(s),
        style: gt,
        className: `w-full text-left rounded flex items-center gap-2 outline-none cursor-pointer select-none ${Fe.itemDefault} ${M ? "ui-item-highlighted" : ""}`,
        children: [
          /* @__PURE__ */ m("span", { className: `${Fe.icon} shrink-0`, children: ((I = A == null ? void 0 : A[s.actionIndex]) == null ? void 0 : I.icon) || /* @__PURE__ */ m(Ir, { className: "w-3.5 h-3.5" }) }),
          /* @__PURE__ */ m("span", { className: "flex-1 truncate", children: s.label })
        ]
      },
      `${s.source || "empty"}:${s.actionIndex}`
    );
  }, co = () => /* @__PURE__ */ m("div", { className: "px-3 py-3 text-center", "data-search-empty": !0, children: Ze ? Ze({ query: W, close: X }) : /* @__PURE__ */ ee(Ht, { children: [
    /* @__PURE__ */ m("div", { className: "mx-auto mb-1.5 flex h-7 w-7 items-center justify-center rounded-full bg-zinc-100 text-zinc-400", children: /* @__PURE__ */ m(Tr, { className: "w-3.5 h-3.5" }) }),
    /* @__PURE__ */ m("div", { className: "text-xs font-medium text-zinc-500", children: Ie || `No matches for “${W.trim()}”` }),
    /* @__PURE__ */ m("div", { className: "mt-0.5 text-[10px] text-zinc-400", children: me || "Try a name, phone number, board ID or category." })
  ] }) }, "__empty"), rr = [];
  for (let s = 0; s < re.length; s++) {
    const g = re[s];
    if (g.kind === "group") {
      const M = [];
      let A = s + 1;
      for (; A < re.length && re[A].kind === "item" && re[A].hit.item.group === g.group.key; )
        M.push({ row: re[A], index: A }), A++;
      rr.push({ group: g, index: s, items: M }), s = A - 1;
    } else g.kind === "item" ? rr.push({ row: g, index: s }) : rr.push({ row: g, index: s });
  }
  const ni = F && !v && tt.length > 0, yr = Z || an ? Co(
    /* @__PURE__ */ ee(
      "div",
      {
        ref: En,
        id: `${_e}-panel`,
        "data-search-panel": !0,
        "data-theme": ie,
        "data-search-editing": v ? "" : void 0,
        "aria-hidden": v ? !0 : void 0,
        inert: v ? !0 : void 0,
        onPointerEnter: ti.engage,
        onPointerDown: (s) => {
          s.stopPropagation(), ti.engage();
        },
        onMouseDown: (s) => s.stopPropagation(),
        onClick: (s) => s.stopPropagation(),
        onTransitionEnd: (s) => {
          s.target instanceof Element && s.target.matches("[data-search-group-items]") && Mt();
        },
        onPointerLeave: () => {
          Ut.current && Ne(-1, "pointer");
        },
        className: "click-outside-ignore ui-menu rounded-lg shadow-xl z-[200] p-1 flex flex-col select-none min-w-0 overflow-hidden pointer-events-auto",
        style: {
          position: "fixed",
          left: Ce.left,
          top: Ce.top,
          width: K ?? (n === "expandable" ? Q : Cn || void 0),
          minWidth: B,
          maxHeight: Ce.maxH,
          visibility: Ce.ready && !v ? "visible" : "hidden"
        },
        children: [
          /* @__PURE__ */ ee(
            "div",
            {
              id: `${_e}-listbox`,
              role: "listbox",
              "aria-label": d,
              "aria-multiselectable": Ae ? !0 : void 0,
              className: "flex min-h-0 flex-1 flex-col overflow-hidden",
              children: [
                Je && /* @__PURE__ */ ee("div", { className: "shrink-0 pb-1", children: [
                  it.map((s, g) => vr(s, g)),
                  re.length > 0 && /* @__PURE__ */ m("div", { className: Fe.separator })
                ] }),
                /* @__PURE__ */ ee("div", { "data-search-scroller": !0, className: "overflow-y-auto scrollbar-custom flex flex-col min-h-0", children: [
                  re.length === 0 && /* @__PURE__ */ m("div", { className: "px-3 py-3 text-xs text-zinc-400", "data-search-empty": !0, children: Ze ? Ze({ query: W, close: X }) : /* @__PURE__ */ m(Ht, { children: "Type to search…" }) }),
                  rr.map((s) => {
                    if (s.group) {
                      const A = Xe.has(s.group.group.key), I = s.items || [];
                      return /* @__PURE__ */ ee(Vn.Fragment, { children: [
                        oo(s.group, Ye + s.index),
                        Jt && /* @__PURE__ */ m(
                          "div",
                          {
                            "data-search-group-items": s.group.group.key,
                            "aria-hidden": !A,
                            className: "motion-reduce:transition-none",
                            style: {
                              display: "grid",
                              gridTemplateRows: A ? "1fr" : "0fr",
                              opacity: A ? 1 : 0,
                              transition: It ? "none" : "grid-template-rows 220ms cubic-bezier(0.32, 0.72, 0, 1), opacity 150ms ease"
                            },
                            children: /* @__PURE__ */ m("div", { className: "overflow-hidden flex flex-col", children: I.map((V) => br(V.row, Ye + V.index, !0)) })
                          }
                        ),
                        !Jt && I.map((V) => br(V.row, Ye + V.index, !0))
                      ] }, `group:${s.group.group.key}`);
                    }
                    const g = s.row, M = Ye + s.index;
                    return g.kind === "empty" ? co() : g.kind === "action" ? vr(g, M) : g.kind === "item" ? br(g, M) : null;
                  })
                ] }),
                tn.length > 0 && /* @__PURE__ */ ee("div", { className: "shrink-0", children: [
                  /* @__PURE__ */ m("div", { className: Fe.separator }),
                  tn.map((s, g) => vr(s, Ye + re.length + g))
                ] }),
                Ae && (S == null ? void 0 : S.footer) !== !1 && /* @__PURE__ */ m(
                  Ac,
                  {
                    count: ce.count,
                    max: S == null ? void 0 : S.max,
                    hiddenCount: (S == null ? void 0 : S.hiddenNote) === !1 ? 0 : ce.hiddenCount,
                    clear: (S == null ? void 0 : S.clear) !== !1,
                    theme: ie,
                    onClear: ce.clear,
                    hero: (S == null ? void 0 : S.mode) === "live" ? void 0 : {
                      label: C,
                      onClick: () => {
                        ce.commit(), X();
                      },
                      disabled: ce.count === 0
                    }
                  }
                )
              ]
            }
          ),
          ni && /* @__PURE__ */ m(
            "div",
            {
              "data-search-edit-hint": !0,
              className: "shrink-0 border-t border-[color:var(--ui-border)] px-2 pt-1 pb-0.5 text-[10px] text-[color:var(--ui-text-muted)]",
              children: "Alt+Enter edit · F2 actions"
            }
          ),
          ni && /* @__PURE__ */ m(
            "div",
            {
              ref: ye,
              "data-search-edit-layer": !0,
              className: "pointer-events-none absolute inset-0 z-10",
              style: mt ? { clipPath: `inset(${mt.top}px ${mt.right}px ${mt.bottom}px ${mt.left}px)` } : void 0,
              children: en.map(({ item: s, action: g }) => {
                const M = ct[s.id];
                return M ? /* @__PURE__ */ m(
                  ks,
                  {
                    itemId: s.id,
                    label: g.label,
                    box: kt,
                    iconSize: St,
                    tabIndex: Ft ? 0 : -1,
                    buttonRef: (A) => {
                      A ? ge.current.set(s.id, A) : ge.current.delete(s.id);
                    },
                    style: { position: "absolute", top: M.top, left: M.left, width: Math.max(M.width, kt), height: Math.max(M.height, kt) },
                    onActivate: () => b(s.id),
                    onEscape: O,
                    onTab: ae
                  },
                  s.id
                ) : null;
              })
            }
          )
        ]
      }
    ),
    ut ?? xt ?? (Nt == null ? void 0 : Nt.body) ?? document.body
  ) : null;
  return le ? /* @__PURE__ */ ee(Ht, { children: [
    /* @__PURE__ */ m("div", { ref: ze, "data-search-menu": !0, "data-mode": "hidden", className: "hidden", "aria-hidden": !0 }),
    yr
  ] }) : n === "inline" ? /* @__PURE__ */ ee("div", { ref: ze, "data-search-menu": !0, "data-mode": n, className: "relative inline-flex", style: { width: "100%" }, children: [
    ro,
    yr
  ] }) : /* @__PURE__ */ m(
    zr,
    {
      expanded: $e,
      collapsedWidth: P,
      expandedWidth: Q,
      rootRef: ze,
      "data-search-menu": !0,
      "data-mode": n,
      trigger: vt ? vt({ open: Z, expanded: $e, toggle: nt }) : /* @__PURE__ */ m(
        Qn,
        {
          ref: wn,
          type: "button",
          variant: c,
          size: "minimal",
          theme: ie === "dark" ? "dark" : "light",
          icon: Qr,
          onClick: nt,
          className: `w-full justify-start ${$e ? "pointer-events-none" : ""} ${a ?? ""}`,
          tabIndex: $e ? -1 : 0,
          "data-search-trigger": !0,
          children: /* @__PURE__ */ m("span", { className: "min-w-0 truncate", children: r })
        }
      ),
      field: /* @__PURE__ */ ee(Ht, { children: [
        io,
        yr
      ] })
    }
  );
}
function vn(e, t = "id") {
  return t === "label" ? e.label : e.id;
}
function Xi(e, t, n = "id") {
  const r = t.find((i) => vn(i, n) === e);
  return (r == null ? void 0 : r.label) || e;
}
function Cs(e) {
  return e.split(",").map((t) => t.trim()).filter(Boolean);
}
function Mr(e) {
  const t = e.split(",");
  return (t[t.length - 1] || "").trim();
}
function kn(e, t, n = "id") {
  const r = e.trim();
  if (!r) return "";
  const i = t.find((a) => vn(a, n) === r);
  if (i) return vn(i, n);
  const o = r.toLowerCase(), c = t.find((a) => a.label.toLowerCase() === o);
  return c ? vn(c, n) : r;
}
function pi(e, t, n = "id") {
  const r = /* @__PURE__ */ new Set(), i = [];
  for (const o of Cs(e)) {
    const c = kn(o, t, n);
    !c || r.has(c) || (r.add(c), i.push(c));
  }
  return i;
}
function Ts(e, t, n, r, i) {
  if (i) return pi(e, t, n);
  const o = new Set(t.map((a) => vn(a, n))), c = pi(e, t, n).filter((a) => o.has(a));
  return c.length === 0 && e.trim() !== "" ? [...r] : c;
}
function Es(e, t, n = "id") {
  const r = e.split(",").map((a) => a.trim()).filter(Boolean), i = e.trimEnd().endsWith(",") ? r : r.slice(0, -1), o = /* @__PURE__ */ new Set(), c = [];
  for (const a of i) {
    const d = kn(a, t, n);
    !d || o.has(d) || (o.add(d), c.push(d));
  }
  return c;
}
function Ms(e, t, n, r) {
  const i = t.split(",").map((y) => y.trim());
  if (i.filter(Boolean).length !== n.length)
    return { keys: [], query: Mr(e), usable: !1 };
  const c = e.split(",").map((y) => y.trim()), a = e.trimEnd().endsWith(",");
  let d = -1;
  for (let y = 0; y < c.length; y += 1)
    c[y] && (d = y);
  const u = [], l = /* @__PURE__ */ new Set();
  let f = "";
  for (let y = 0; y < c.length; y += 1) {
    const k = c[y];
    if (!k) continue;
    const p = y === d && !a, x = y < i.length && i[y] === k && y < n.length;
    if (p && !x) {
      f = k;
      continue;
    }
    const T = x ? n[y] : r(k);
    T && !l.has(T) && (l.add(T), u.push(T));
  }
  return { keys: u, query: f, usable: !0 };
}
function $s(e, t, n = "id") {
  const r = e.trim();
  if (!r) return !0;
  const i = r.toLowerCase();
  return t.some((o) => vn(o, n).toLowerCase() === i || o.label.toLowerCase() === i);
}
function Ns(e, t, n = "id") {
  const r = new Set(t.map((i) => vn(i, n)));
  return e.filter((i) => !r.has(i));
}
function mi(e, t, n, r, i) {
  return i ? i([...e], [...t]) : r === "count" ? e.length ? `${e.length} selected` : "" : r === "chips" ? "" : e.map((o) => Xi(o, t, n)).join(", ");
}
const As = () => {
};
function Ls({
  values: e,
  onChange: t,
  items: n,
  groups: r = [],
  resolveBy: i = "id",
  mode: o = "multiple",
  appearance: c = "inline",
  display: a = "names",
  formatDisplay: d,
  formatEditing: u,
  renderTrigger: l,
  renderItem: f,
  editRecord: y,
  badge: k,
  trailing: p,
  anchoredKeys: x,
  anchoredLabel: T = "Element link anchor",
  placeholder: N = "Select…",
  readOnly: H = !1,
  inputReadOnly: Y = !1,
  disabled: R = !1,
  autoFocus: z = !1,
  defaultOpen: P = !1,
  selectAllOnOpen: Q = !0,
  uppercase: K = !1,
  allowFreeText: B = !0,
  theme: U,
  className: ne = "",
  style: ie,
  panelWidth: Le,
  panelMinWidth: Ie,
  initialQuery: me,
  keepAllRows: Ze = !1,
  maxMenuHeight: de,
  portalTarget: j,
  autoGrow: te = !1,
  skipComma: ke = !1,
  collapsedWidth: Ge = 140,
  expandedWidth: S = 280,
  createLabel: Be,
  onCreateItem: Qe,
  onExit: le,
  onEscape: fe,
  onTabExit: ut,
  loadItems: vt,
  emptyTitle: Ue,
  emptyHint: F,
  sortItems: oe,
  max: He,
  disabledIds: Oe,
  indicator: yt,
  browse: dt,
  groupToken: _e
}) {
  const on = On(), jt = U ?? (on == null ? void 0 : on.mode) ?? "light", W = Bt(), Ve = D((b) => vn(b, i), [i]), wt = be(() => n.map(Ve), [n, Ve]), ft = be(() => new Map(n.map((b) => [Ve(b), b])), [n, Ve]), q = D((b) => Xi(b, n, i), [n, i]), Z = be(() => new Set([...x ?? []].map((b) => b.toLowerCase())), [x]), [G, $e] = se(!1), [cn, _t] = se(""), [Dt, Xe] = se(() => me ?? ""), [Kt, It] = se(Dt), [Yt, he] = se(() => [...e]), [_n, sn] = se(null), [Ut, Vt] = se(!1), Wt = $(null), Ne = $(null), $t = $(null), ze = $(null), Xt = D((b) => {
    if (Wt.current = b, !te) return;
    const E = b == null ? void 0 : b.closest(".gdg-pad");
    if (ze.current = E ?? (b == null ? void 0 : b.closest("[data-picker-field]")) ?? null, E && b) {
      const O = E.getBoundingClientRect().left, ae = b.getBoundingClientRect().left - O;
      b.style.maxWidth = `min(400px, calc(100vw - ${O + 2 * ae + 8}px))`;
    }
  }, [te]), wn = $(null), Pe = $(null), Ke = $(e.join("\0")), ht = $(!1), Nt = $(/* @__PURE__ */ new Set()), xt = $(!1), Fe = $(!1), gt = $(!1), Qt = $(!1), gn = $(0), Se = $(""), je = $([...e]), kt = e.join("\0"), St = $(!1), qt = $(null), Et = $(null), Ce = $(null), At = $(""), [Cn, Kn] = se(0), [Tn, an] = se(!1), xn = $(n);
  xn.current = n;
  const En = $(Kt);
  En.current = Kt;
  const ln = !!y && i === "id", re = be(() => /* @__PURE__ */ new Set([
    ...Oe ?? [],
    ...n.filter((b) => b.disabled).map((b) => Ve(b))
  ]), [Oe, n, Ve]), it = D((b, E) => {
    const O = new Set(E), ae = [], X = /* @__PURE__ */ new Set();
    for (const we of b)
      !we || X.has(we) || (X.add(we), ae.push(we));
    let pe = He === void 0 ? 1 / 0 : Math.max(0, He - ae.filter((we) => O.has(we)).length);
    const Re = [];
    for (const we of ae) {
      if (O.has(we)) {
        Re.push(we);
        continue;
      }
      re.has(we) || pe <= 0 || (pe -= 1, Re.push(we));
    }
    return Re;
  }, [He, re]), tn = D((b) => b ? e.includes(b) ? !0 : !(re.has(b) || He !== void 0 && e.length >= He) : !1, [e, re, He]), Gt = be(
    () => mi(e, n, i, a, d),
    [e, n, i, a, d]
  ), Je = D((b) => {
    if (u) return u([...b], n);
    if (o === "single") return b[0] ? q(b[0]) : "";
    const E = b.map(q).join(", ");
    return ke ? E : b.length ? `${E}, ` : "";
  }, [u, n, o, q, ke]), Ye = D((b) => {
    if (b) {
      St.current = !0;
      const E = Se.current;
      let O = "";
      if (o === "multiple") {
        if (Et.current === E && Ce.current)
          O = At.current.trim();
        else if (E.trim() && !E.trimEnd().endsWith(",")) {
          const X = Mr(E), pe = kn(X, xn.current, i);
          je.current.includes(pe) || (O = X);
        }
      }
      const ae = o === "single" && je.current[0] ? Je([je.current[0]]) : null;
      qt.current = {
        liveQuery: O,
        previousText: E,
        previousSingleDisplay: ae,
        previousSingleQuery: o === "single" ? En.current : ""
      };
    } else
      St.current = !1, an(!1), Kn((E) => E + 1);
    b && an(!0);
  }, [o, i, Je]), pt = be(
    () => n.map((b) => `${Ve(b)}${b.label}`).join("\0"),
    [n, Ve]
  );
  ue(() => {
    const b = qt.current;
    if (!(!b || St.current || !G))
      if (o === "multiple") {
        const E = Ot(je.current, wt), O = E.length ? Je(E) : "", ae = vs(O, b.liveQuery, ke);
        ae !== Se.current && (Se.current = ae, _t(ae)), ae === Se.current && (Et.current = ae, Ce.current = E, At.current = b.liveQuery), ae !== b.previousText && (qt.current = null);
      } else {
        const E = je.current[0];
        if (!E || b.previousSingleDisplay === null) return;
        const O = Je([E]);
        Se.current === b.previousSingleDisplay && (O !== Se.current && (Se.current = O, _t(O), b.previousSingleQuery.trim() && It(O), qt.current = null), Et.current = O, Ce.current = [E], At.current = "");
      }
  }, [pt, Cn, G, o, wt, Je, ke]), ue(() => {
    G || (he([...e]), je.current = [...e], Ke.current = kt);
  }, [kt, G]);
  const Ct = D(() => {
    if (G || H || R) return;
    ht.current = !1, qt.current = null, xt.current = !0;
    const b = Je(e);
    Se.current = b, je.current = [...e], he([...e]), _t(b), Et.current = b, Ce.current = [...e], At.current = "", It(Dt), Xe(""), $e(!0);
  }, [G, H, R, e, Je, Dt]);
  lt(() => {
    if (!G) return;
    const b = Wt.current ?? Ne.current;
    b && (b.focus(), (b instanceof HTMLInputElement || b instanceof HTMLTextAreaElement) && (o === "single" && Q ? b.setSelectionRange(0, b.value.length) : b.setSelectionRange(b.value.length, b.value.length)));
  }, [G]), lt(() => {
    if (!Qt.current) return;
    Qt.current = !1;
    const b = Wt.current;
    b && (b.focus(), b.setSelectionRange(b.value.length, b.value.length));
  }, [cn]), lt(() => {
    if (G) {
      gt.current = !1;
      return;
    }
    gt.current && (gt.current = !1, c === "morph" && Yi($t.current) && Ui($t.current, Ne.current));
  }, [G, c]), ue(() => {
    (P || z) && Ct();
  }, []);
  const ot = o === "single" ? Kt : Mr(cn), Jt = vt ? _n ?? [] : n, pn = be(
    () => oe ? oe(Jt, Yt) : Jt,
    [Jt, oe, Yt]
  ), Ae = K ? ot.trim().toUpperCase() : ot.trim(), mn = !!Qe && B && !Ut && !!Ae && !$s(Ae, Jt, i);
  ue(() => {
    if (!vt || !G) return;
    const b = ot.trim();
    if (!b) {
      sn(null), Vt(!1);
      return;
    }
    Vt(!0);
    const E = ++gn.current, O = setTimeout(() => {
      vt(b).then((ae) => {
        gn.current === E && (sn(ae), Vt(!1));
      }).catch(() => {
        gn.current === E && (sn([]), Vt(!1));
      });
    }, 400);
    return () => clearTimeout(O);
  }, [vt, G, ot]);
  const un = be(() => {
    const b = pn.filter((E) => !E.hidden).map((E) => ({
      id: Ve(E),
      label: E.label,
      group: E.group,
      detail: E.detail,
      icon: E.icon,
      disabled: !!E.disabled || !!(Oe != null && Oe.includes(Ve(E))),
      fields: E.fields,
      keywords: E.keywords,
      rowClassName: E.rowClassName,
      rowStyle: E.rowStyle
    }));
    return mn && b.unshift({
      id: Ae,
      label: Be ? Be(Ae) : `Add “${Ae}”…`,
      keywords: Ae,
      checkable: !1,
      tone: "create",
      pinned: !0
    }), b;
  }, [pn, Ve, Oe, mn, Ae, Be]), nn = D((b) => {
    const E = b.join("\0");
    if (E !== Ke.current) {
      if (bn(b, e)) {
        Ke.current = E;
        return;
      }
      if (Ke.current = E, t(b), Qe)
        for (const O of Ns(b, n, i))
          Nt.current.has(O) || (Nt.current.add(O), Qe(O));
    }
  }, [e, t, Qe, n, i]), Wn = D((b, E) => {
    !E || !Qe || !B || n.some((O) => Ve(O) === b) || Nt.current.has(b) || (Nt.current.add(b), Qe(b));
  }, [Qe, B, n, Ve]), ce = D((b = !0, E = !1) => {
    if (St.current || !xt.current || (qt.current = null, E && c === "morph" && (gt.current = !0), xt.current = !1, H || R)) return;
    if (ht.current) {
      ht.current = !1;
      return;
    }
    const O = Se.current, ae = K ? O.toUpperCase() : O, X = new Set(wt), pe = Et.current === O && !!Ce.current, Re = o === "single" ? (() => {
      if (pe && Ce.current) {
        const Pt = Ce.current[0] ?? "";
        return Pt ? !B && !X.has(Pt) || !tn(Pt) ? e : [Pt] : B ? [] : e;
      }
      const we = ae.trim();
      if (!we) return B ? [] : e;
      const nt = kn(we, n, i);
      return !B && !X.has(nt) || !tn(nt) ? e : [nt];
    })() : (() => {
      if (pe && Ce.current) {
        const we = Ce.current, nt = [...we], Pt = At.current.trim();
        if (Pt) {
          const dn = kn(Pt, n, i);
          dn && nt.push(dn);
        }
        const zt = Array.from(new Set(nt.filter(Boolean)));
        let rn = Ot(zt, wt);
        if (!B) {
          const dn = rn.filter((tr) => X.has(tr));
          if (dn.length === 0 && ae.trim() !== "" && zt.length > 0) return [...e];
          rn = dn;
        }
        return it(rn, we);
      }
      return it(
        Ot(
          Ts(ae, n, i, e, B),
          wt
        ),
        e
      );
    })();
    Et.current = null, Ce.current = null, At.current = "", je.current = Re, he(Re), It(""), $e(!1), nn(Re), b && !Fe.current && (le == null || le());
  }, [H, R, o, n, i, wt, B, e, nn, le, c, it, tn, K]), h = D((b) => {
    St.current || ($e(b), b || ce());
  }, [ce]), C = D(() => {
    if (St.current) return;
    qt.current = null, c === "morph" && G && (gt.current = !0), ht.current = !0, xt.current = !1;
    const b = Je(e);
    Se.current = b, je.current = [...e], he([...e]), _t(b), Et.current = b, Ce.current = [...e], At.current = "", It(""), $e(!1), fe == null || fe();
  }, [e, Je, fe, c, G]);
  ue(() => {
    var ae;
    if (!G) return;
    const b = ((ae = $t.current) == null ? void 0 : ae.ownerDocument) ?? document, E = b.defaultView;
    if (!E) return;
    const O = (X) => {
      var we, nt;
      if (X.key !== "Escape" || St.current) return;
      const pe = b.activeElement, Re = X.target;
      (we = pe == null ? void 0 : pe.closest) != null && we.call(pe, "[data-search-edit]") || (nt = Re == null ? void 0 : Re.closest) != null && nt.call(Re, "[data-search-edit]") || (X.preventDefault(), X.stopImmediatePropagation(), C());
    };
    return E.addEventListener("keydown", O, !0), () => E.removeEventListener("keydown", O, !0);
  }, [G, C]);
  const v = D((b) => {
    qt.current = null;
    const E = Ot(b, wt), O = Je(E);
    je.current = E, Se.current = O, Et.current = O, Ce.current = E, At.current = "", he(E), Qt.current = !0, _t(O);
  }, [wt, Je]), w = D((b) => {
    if (St.current) return;
    qt.current = null;
    const E = b.id;
    c === "morph" && (gt.current = !0), xt.current = !1;
    const O = q(E);
    je.current = [E], Se.current = O, Et.current = O, Ce.current = [E], At.current = "", he([E]), _t(O), It(""), $e(!1), nn([E]), Fe.current || le == null || le();
  }, [q, nn, le, c]), L = (b) => {
    var E, O, ae, X, pe, Re;
    if (!St.current) {
      if (b.key === "Escape") {
        b.preventDefault(), C();
        return;
      }
      if (b.key === "Tab") {
        if (ut) {
          if (b.preventDefault(), o === "single" && G) {
            Fe.current = !0;
            const we = (E = Pe.current) == null ? void 0 : E.activateHighlighted();
            if (Fe.current = !1, we) {
              ut(Wt.current ?? void 0);
              return;
            }
          }
          G && ce(!1, !0), ut(Wt.current ?? void 0);
          return;
        }
        if (o === "single" && G) {
          Fe.current = !0;
          const we = (O = Pe.current) == null ? void 0 : O.activateHighlighted();
          if (Fe.current = !1, we) {
            le == null || le();
            return;
          }
        }
        G && ce(!1, !0), le == null || le();
        return;
      }
      if (ln && b.key === "F2" && G) {
        b.preventDefault(), b.stopPropagation(), (ae = Pe.current) == null || ae.focusEditHighlighted();
        return;
      }
      if (ln && b.key === "Enter" && b.altKey) {
        if (Rn(b)) {
          b.preventDefault();
          return;
        }
        if (G) {
          b.preventDefault(), b.stopPropagation(), (X = Pe.current) == null || X.editHighlighted();
          return;
        }
      }
      if (b.key === "ArrowDown" || b.key === "ArrowUp") {
        if (b.preventDefault(), !G) {
          Ct();
          return;
        }
        (pe = Pe.current) == null || pe.moveHighlight(b.key === "ArrowDown" ? 1 : -1);
        return;
      }
      if (b.key === "Enter") {
        if (b.preventDefault(), b.stopPropagation(), Rn(b) || G && ((Re = Pe.current) != null && Re.activateHighlighted())) return;
        ce(!0, !0);
        return;
      }
    }
  }, J = (b) => {
    var ae, X;
    if (St.current) return;
    qt.current = null;
    const E = b.target.value, O = Se.current;
    if (o === "multiple" && Ce.current && Et.current === O) {
      const pe = Ce.current, Re = Je(pe), we = K ? Re.toUpperCase() : Re, nt = K ? E.toUpperCase() : E, Pt = Ms(nt, we, pe, (zt) => kn(zt, n, i));
      if (Pt.usable) {
        const zt = it(Pt.keys, pe);
        Se.current = E, _t(E), Et.current = E, Ce.current = zt, At.current = Pt.query, G || (xt.current = !0, ht.current = !1, $e(!0)), bn(zt, je.current) || (je.current = zt, he(zt), (ae = Pe.current) == null || ae.setSelection(zt));
        return;
      }
    }
    if (Et.current = null, Ce.current = null, At.current = "", Se.current = E, _t(E), o === "single" && It(E), G || (xt.current = !0, ht.current = !1, $e(!0)), o === "multiple") {
      const pe = it(
        Ot(Es(K ? E.toUpperCase() : E, n, i), wt),
        e
      );
      je.current = pe, he(pe), (X = Pe.current) == null || X.setSelection(pe);
    }
  }, _ = (b) => {
    var O, ae;
    if (St.current) return;
    const E = b == null ? void 0 : b.relatedTarget;
    if (!((O = E == null ? void 0 : E.closest) != null && O.call(E, "[data-search-edit]") || (ae = E == null ? void 0 : E.closest) != null && ae.call(E, "[data-search-edit-layer]")) && xt.current) {
      if (ht.current) {
        ht.current = !1;
        return;
      }
      ce();
    }
  }, ge = D((b) => {
    const E = Wt.current ?? Ne.current, O = E ? Hr(E) : { next: [], prev: [] }, ae = () => {
      var pe;
      if (o === "single" && G) {
        Fe.current = !0;
        const Re = (pe = Pe.current) == null ? void 0 : pe.activateHighlighted();
        return Fe.current = !1, !!Re;
      }
      return !1;
    };
    if (ut) {
      if (ae()) {
        ut(E ?? void 0);
        return;
      }
      G && ce(!1, !0), ut(E ?? void 0);
      return;
    }
    if (ae()) {
      le == null || le();
      const pe = b ? O.prev[0] : O.next[0];
      pe == null || pe.focus();
      return;
    }
    G && ce(!1, !0), le == null || le();
    const X = b ? O.prev[0] : O.next[0];
    X == null || X.focus();
  }, [o, G, ut, ce, le]), ye = D((b, E) => {
    const O = ft.get(b.id);
    if (!O)
      return /* @__PURE__ */ ee(Ht, { children: [
        /* @__PURE__ */ m(Ir, { className: "h-3.5 w-3.5 shrink-0" }),
        /* @__PURE__ */ m("span", { className: "flex-1 truncate", children: b.label })
      ] });
    const ae = !!x && (i === "label" ? Z.has(O.label.toLowerCase()) : x.has(Ve(O))), X = (k == null ? void 0 : k(O)) ?? O.badge ?? null;
    return /* @__PURE__ */ ee(Ht, { children: [
      f ? /* @__PURE__ */ m(Ht, { children: f(O, E.checked) }) : /* @__PURE__ */ ee(Ht, { children: [
        O.icon && /* @__PURE__ */ m("span", { className: "shrink-0 [&>svg]:h-3.5 [&>svg]:w-3.5", children: O.icon }),
        /* @__PURE__ */ m("span", { className: "flex-1 truncate", children: O.label }),
        X && /* @__PURE__ */ m("span", { className: "shrink-0 text-[10px] text-[color:var(--ui-text-faint)]", children: X }),
        p == null ? void 0 : p(O)
      ] }),
      ae && /* @__PURE__ */ m("span", { className: "shrink-0 inline-flex", title: T, "aria-label": T, children: /* @__PURE__ */ m(vo, { className: "h-3.5 w-3.5 text-amber-500" }) })
    ] });
  }, [ft, x, Z, i, Ve, k, f, p, T]), ct = /* @__PURE__ */ m(
    Ss,
    {
      ref: Pe,
      mode: "inline",
      hideTrigger: !0,
      open: G,
      onOpenChange: h,
      anchorRef: c === "morph" ? wn : te ? ze : $t,
      items: un,
      groups: r,
      query: ot,
      onSelect: w,
      closeOnSelect: o === "single",
      selectedId: o === "single" && Yt[0] !== void 0 ? kn(Yt[0], n, i) : void 0,
      multiple: o === "multiple" ? {
        selectedIds: Yt,
        mode: "live",
        onDraftChange: v,
        onToggle: Wn,
        onCommit: As,
        max: He,
        disabledIds: Oe,
        indicator: yt,
        groupToken: _e
      } : void 0,
      openOnFocus: !1,
      autoFocus: !1,
      highlightOnOpen: o === "single",
      browseAll: r.length === 0,
      browseExpanded: r.length > 0 && (dt ?? "open") === "open",
      expandableGroups: r.length > 0 && dt === "accordion",
      groupExpandMode: "single",
      renderItem: ye,
      editRecord: ln ? (b) => {
        const E = ft.get(b.id);
        return E ? y(E) : void 0;
      } : void 0,
      onEditPendingChange: Ye,
      onEditExitTab: ge,
      emptyTitle: Ut ? "Searching…" : Ue,
      emptyHint: Ut ? "Fetching matching records." : F,
      theme: jt,
      panelWidth: Le,
      panelMinWidth: Ie,
      keepAllRows: Ze,
      maxMenuHeight: de,
      portalTarget: j
    }
  ), Me = c === "chip", mt = c === "wrap", et = !Me && !mt && te, Lt = !G && !Gt, st = G ? cn : Gt, We = {
    ref: Xt,
    /* Chip: the INPUT holds the committed keys (cast reads "1") while the
       overlay renders the resolved face ("1. GEORGE") — the old
       EntityDropdown's transparent-input contract. */
    value: G ? cn : Me ? e.join(", ") : Gt,
    disabled: R,
    readOnly: Y,
    placeholder: "",
    onFocus: Ct,
    onClick: Ct,
    onChange: J,
    onBlur: _,
    onKeyDown: L,
    autoComplete: "off",
    spellCheck: !1,
    ...ln ? { "aria-keyshortcuts": "Alt+Enter F2" } : {}
  }, tt = ve(5, 7, W), en = ve(9, 12, W), Mt = ve(12, 14, W);
  if (c === "button") {
    const b = (X) => L(X), E = G ? Yt : e, O = mi(E, n, i, a, d), ae = !O;
    return /* @__PURE__ */ ee(
      "div",
      {
        ref: $t,
        "data-picker-field": !0,
        className: `relative ${ne}`,
        style: ie,
        onMouseDown: (X) => X.stopPropagation(),
        onContextMenu: (X) => {
          X.preventDefault(), X.stopPropagation();
        },
        children: [
          l ? /* @__PURE__ */ m("span", { className: "pointer-events-none flex w-full min-w-0 items-center", children: l({ values: [...E], items: n, display: O, open: G, toggle: Ct }) }) : /* @__PURE__ */ ee(
            Qn,
            {
              ref: Ne,
              variant: "outline",
              theme: jt === "dark" ? "dark" : "light",
              disabled: R,
              onClick: H ? void 0 : () => G ? ce() : Ct(),
              onKeyDown: b,
              "data-search-trigger": !0,
              "data-state": G ? "open" : "closed",
              "aria-haspopup": "listbox",
              "aria-expanded": G && !Tn,
              className: "w-full justify-between gap-2",
              children: [
                a === "chips" && E.length > 0 ? /* @__PURE__ */ m("span", { className: "flex min-w-0 flex-1 flex-wrap items-center gap-1 overflow-hidden", children: E.map((X) => /* @__PURE__ */ m(
                  "span",
                  {
                    className: "inline-flex items-center rounded border border-[color:var(--ui-border)] bg-[var(--ui-card-bg)] px-1.5 py-0.5 text-[10px] text-[color:var(--ui-text)]",
                    children: q(X)
                  },
                  X
                )) }) : /* @__PURE__ */ m("span", { className: `min-w-0 flex-1 truncate text-left ${ae ? "italic text-[color:var(--ui-text-faint)]" : ""}`, children: O || N }),
                /* @__PURE__ */ m(Yn, { className: "h-3 w-3 shrink-0 text-[color:var(--ui-text-faint)]" })
              ]
            }
          ),
          ct
        ]
      }
    );
  }
  if (c === "morph")
    return /* @__PURE__ */ m(
      zr,
      {
        expanded: G,
        collapsedWidth: Ge,
        expandedWidth: S,
        rootRef: $t,
        "data-picker-field": !0,
        className: ne,
        style: ie,
        trigger: l ? l({ values: [...e], items: n, display: Gt, open: G, toggle: Ct }) : (
          /* The collapsed face IS the chip: one trigger recipe for both
             faces, so a morph picker matches every other value field. */
          /* @__PURE__ */ ee(
            "button",
            {
              type: "button",
              disabled: R,
              tabIndex: G ? -1 : 0,
              onClick: Ct,
              className: "ui-press flex w-full cursor-pointer select-none items-center justify-between gap-2 rounded-[var(--ui-radius-btn)] border border-[color:var(--ui-border-strong)] bg-[var(--ui-panel-bg)] text-left outline-none transition-colors hover:border-[color:var(--ui-input-focus-border)] disabled:cursor-default disabled:opacity-50",
              style: { padding: `${tt}px ${en}px`, fontSize: Mt },
              children: [
                /* @__PURE__ */ m("span", { className: `min-w-0 flex-1 truncate ${Lt ? "italic text-[color:var(--ui-text-muted)]" : ""}`, children: Gt || N }),
                /* @__PURE__ */ m(Yn, { className: "pointer-events-none h-3 w-3 shrink-0 text-[color:var(--ui-text-faint)]" })
              ]
            }
          )
        ),
        field: /* @__PURE__ */ ee("div", { ref: wn, className: "relative h-full", children: [
          /* @__PURE__ */ m(
            "input",
            {
              ...We,
              tabIndex: G ? 0 : -1,
              className: `${lr("sm")} h-full w-full`
            }
          ),
          ct
        ] })
      }
    );
  const bt = Me ? ve(5, 7, W) : 0, Rt = Me ? ve(9, 12, W) : 0;
  return H ? /* @__PURE__ */ m(
    "div",
    {
      ref: $t,
      "data-picker-field": !0,
      className: `relative ${Me ? "flex w-full items-center gap-1.5 rounded border border-[color:var(--ui-border-strong)] bg-[var(--ui-panel-bg)] text-left" : mt ? "min-h-[1lh] w-full pb-[1lh]" : "h-[1lh] w-full"} ${ne}`,
      style: Me ? { padding: `${bt}px ${Rt}px`, fontSize: ve(12, 14, W), ...ie } : ie,
      children: /* @__PURE__ */ m(
        "input",
        {
          readOnly: !0,
          tabIndex: -1,
          value: Gt,
          className: Me ? "w-full min-w-0 bg-transparent outline-none" : "absolute inset-0 h-full w-full bg-transparent text-inherit outline-none",
          style: { color: "inherit", caretColor: "transparent" }
        }
      )
    }
  ) : /* @__PURE__ */ ee(
    "div",
    {
      ref: $t,
      "data-picker-field": !0,
      className: `relative ${Me ? "ui-press flex w-full items-center gap-1.5 rounded-[var(--ui-radius-btn)] border border-[color:var(--ui-border-strong)] bg-[var(--ui-panel-bg)] text-left outline-none focus-within:border-[color:var(--ui-input-focus-border)]" : mt ? "flex min-h-[1lh] w-full" : et ? "w-max max-w-[400px] min-w-[72px]" : "h-[1lh] w-full"} ${ne}`,
      style: Me ? { padding: `${bt}px ${Rt}px`, fontSize: Mt, ...ie } : ie,
      onMouseDown: (b) => b.stopPropagation(),
      onContextMenu: (b) => {
        b.preventDefault(), b.stopPropagation();
      },
      onAuxClick: Ct,
      children: [
        Me && l ? /* @__PURE__ */ m("span", { className: "pointer-events-none flex min-w-0 flex-1 items-center", children: l({ values: [...e], items: n, display: Gt, open: G, toggle: Ct }) }) : mt ? (
          /* Wrapped cell editor (RM-454): the visible text, hidden sizing mirror
             and transparent textarea share ONE grid cell / content box, font,
             line-height, padding and wrapping. The old absolute textarea used the
             root's padding box with default textarea metrics, so the painted
             text and caret sat in different boxes and clicked lines missed. */
          /* @__PURE__ */ ee("span", { className: "relative grid min-h-[1lh] w-full flex-1 ui-touch-editable leading-relaxed", children: [
            /* @__PURE__ */ m("span", { "aria-hidden": "true", className: "invisible col-start-1 row-start-1 block whitespace-pre-wrap break-words pb-[1lh]", children: `${st || N}​` }),
            /* @__PURE__ */ m(
              "span",
              {
                className: `pointer-events-none col-start-1 row-start-1 block whitespace-pre-wrap break-words pb-[1lh] ${Lt ? "italic text-[color:var(--ui-text-muted)]" : ""}`,
                children: st || N
              }
            ),
            /* @__PURE__ */ m(
              "textarea",
              {
                ...We,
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
        ) : et ? /* @__PURE__ */ m(
          "input",
          {
            ...We,
            placeholder: N,
            className: "block min-w-[72px] max-w-[400px] bg-transparent outline-none ui-touch-editable",
            style: { fieldSizing: "content", width: "auto", caretColor: "#2563eb" }
          }
        ) : /* @__PURE__ */ ee(Ht, { children: [
          a === "chips" && !G ? /* @__PURE__ */ ee("span", { className: "flex min-w-0 flex-1 flex-wrap items-center gap-1", children: [
            e.map((b) => /* @__PURE__ */ m(
              "span",
              {
                className: "inline-flex items-center rounded border border-[color:var(--ui-border)] bg-[var(--ui-card-bg)] px-1.5 py-0.5 text-[10px] text-[color:var(--ui-text)]",
                children: q(b)
              },
              b
            )),
            e.length === 0 && /* @__PURE__ */ m("span", { className: "italic text-[color:var(--ui-text-muted)]", children: N })
          ] }) : /* @__PURE__ */ m(
            "span",
            {
              className: `pointer-events-none text-left ui-touch-editable ${Me ? "min-w-0 flex-1 truncate" : "absolute inset-y-0 inset-x-0 flex items-center truncate whitespace-nowrap"} ${Lt ? "italic text-[color:var(--ui-text-muted)]" : ""}`,
              children: st || N
            }
          ),
          /* @__PURE__ */ m(
            "input",
            {
              ...We,
              className: "absolute inset-0 h-full w-full bg-transparent text-transparent outline-none ui-touch-editable",
              style: Me ? { caretColor: "#2563eb", color: "transparent", paddingLeft: Rt, paddingRight: Rt + 16 } : { caretColor: "#2563eb", color: "transparent" }
            }
          )
        ] }),
        Me && /* @__PURE__ */ m(Yn, { className: "pointer-events-none h-3 w-3 shrink-0 text-[color:var(--ui-text-faint)]" }),
        ct
      ]
    }
  );
}
function Rs(e) {
  const t = /* @__PURE__ */ new Map(), n = /* @__PURE__ */ new Map();
  let r = 0;
  const i = (o) => {
    let c = t.get(o);
    c || (c = { current: null }, t.set(o, c));
    let a = n.get(o);
    return a || (a = (d) => {
      const { value: u, onChange: l, onFinishedEditing: f, isHighlighted: y, validatedSelection: k, initialValue: p } = d, x = c.current, { cfg: T, align: N, activation: H, selectAllOnOpen: Y, portal: R } = x, z = $(u), P = $(!1), Q = $(null), K = (u == null ? void 0 : u.kind) === Tt.Custom ? u.data : void 0, B = (K == null ? void 0 : K.kind) === "kit-action-field", U = String(B ? (K == null ? void 0 : K.value) ?? "" : (u == null ? void 0 : u.data) ?? ""), ne = (j) => {
        var Ge, S, Be;
        const te = ((Ge = z.current) == null ? void 0 : Ge.kind) === Tt.Custom && ((S = z.current.data) == null ? void 0 : S.kind) === "kit-action-field" ? z.current : (u == null ? void 0 : u.kind) === Tt.Custom && ((Be = u.data) == null ? void 0 : Be.kind) === "kit-action-field" ? u : null, ke = te ? { ...te, copyData: j, data: { ...te.data, value: j, displayValue: j } } : { kind: Tt.Text, data: j, displayData: j, allowOverlay: !0 };
        z.current = ke, l(ke);
      }, ie = () => f(z.current), Le = () => f(z.current, [1, 0]), Ie = () => f(void 0, [0, 0]);
      if (ue(() => {
        if (H < 0) return;
        B && p !== void 0 && ne(p);
        const j = Q.current;
        j && (j.focus(), Y ? j.select() : j.setSelectionRange(j.value.length, j.value.length));
      }, [H]), T === null)
        return /* @__PURE__ */ m(
          go,
          {
            style: N ? { textAlign: N } : void 0,
            highlight: y,
            autoFocus: (u == null ? void 0 : u.readonly) !== !0,
            disabled: (u == null ? void 0 : u.readonly) === !0,
            altNewline: !0,
            value: U,
            validatedSelection: k,
            onChange: (j) => ne(j.target.value)
          }
        );
      if (T.kind === "text") {
        const j = (te) => ne(T.uppercase ? te.toUpperCase() : te);
        return /* @__PURE__ */ m(
          "input",
          {
            ref: Q,
            className: "ui-input",
            value: U,
            style: {
              width: "100%",
              height: "100%",
              border: "none",
              borderRadius: 0,
              background: "transparent",
              textAlign: T.align ?? N,
              outline: "none"
            },
            placeholder: T.placeholder,
            onChange: (te) => j(te.target.value),
            onKeyDown: (te) => {
              if (te.key === "Enter" && !te.shiftKey) {
                te.preventDefault(), te.stopPropagation();
                const ke = z.current;
                window.setTimeout(() => f(ke), 0);
              }
            }
          }
        );
      }
      const me = (u == null ? void 0 : u.kind) === Tt.Custom ? u.data : void 0, Ze = T.seedValue ?? (me ? me.seedValue ?? me.value ?? "" : (u == null ? void 0 : u.data) ?? ""), de = (j) => {
        P.current = !0, ne(j[0] ?? "");
      };
      return /* @__PURE__ */ m("div", { style: { width: "100%", height: "100%" }, onKeyDown: (j) => j.stopPropagation(), children: /* @__PURE__ */ m(
        Ls,
        {
          appearance: "inline",
          mode: "single",
          values: Ze ? [Ze] : [],
          items: T.items,
          groups: T.groups,
          resolveBy: T.resolveBy ?? "id",
          onChange: de,
          onExit: () => {
            P.current ? ie() : Ie();
          },
          onTabExit: () => Le(),
          onEscape: () => {
            P.current = !1, Ie();
          },
          placeholder: T.placeholder,
          style: { height: "100%" },
          defaultOpen: !0,
          autoFocus: !0,
          initialQuery: p,
          selectAllOnOpen: Y,
          browse: T.browse,
          panelMinWidth: T.panelMinWidth,
          createLabel: T.createLabel,
          onCreateItem: T.onCreateItem,
          portalTarget: R,
          allowFreeText: !1
        }
      ) });
    }, n.set(o, a)), { Editor: a, box: c };
  };
  return (o) => {
    var Le;
    const c = e();
    if (!c) return;
    const { readOnlyRef: a, columns: d, getValue: u, editors: l, getEditor: f, portalRef: y } = c, k = c.columnOffset ?? 0;
    if (a.current) return;
    const p = o == null ? void 0 : o.location, x = (o == null ? void 0 : o.kind) === Tt.Custom ? (Le = o.data) == null ? void 0 : Le.kind : void 0, T = x === "kit-picker", N = x === "kit-action-field";
    if (!p || o.kind !== Tt.Text && !T && !N || o.readonly === !0) return;
    const [H, Y] = p, R = d[H - k];
    if (!R) return;
    const z = R.key;
    let P = f ? f(Y, z) : l == null ? void 0 : l[z];
    (P == null ? void 0 : P.kind) === "text" && P.align === void 0 && R.align && (P = { ...P, align: R.align });
    const Q = !P && (R.align === "center" || R.align === "right");
    if (!P && !Q && !N) return;
    const K = String(u(Y, z) ?? ""), B = String(T ? o.data.seedValue ?? o.data.value ?? "" : o.data ?? ""), U = K === B, { Editor: ne, box: ie } = i(z);
    return ie.current = {
      cfg: P ?? null,
      align: R.align,
      activation: ++r,
      selectAllOnOpen: U,
      portal: y.current
    }, !P || P.kind === "text" ? { editor: ne } : { editor: ne, disablePadding: !0, styleOverride: { overflow: "visible" } };
  };
}
function Ds() {
  const e = _r(), t = $(!1);
  return ue(() => {
    const n = e ?? (typeof document < "u" ? document : null), r = n == null ? void 0 : n.defaultView;
    if (!r) return;
    const i = (o) => {
      o.key === "Escape" && t.current && o.preventDefault();
    };
    return r.addEventListener("keydown", i, { capture: !0 }), () => r.removeEventListener("keydown", i, { capture: !0 });
  }, [e]), {
    onCellActivated: () => {
      t.current = !0;
    },
    onFinishedEditing: () => {
      t.current = !1;
    }
  };
}
function Qi({
  value: e,
  onChange: t,
  triggerLabel: n = "Filter",
  triggerIcon: r,
  placeholder: i = "Filter…",
  collapsedWidth: o = 88,
  expandedWidth: c = 200,
  variant: a = "subtle",
  triggerCollapse: d = !1,
  iconWithLabel: u = !0,
  triggerReveal: l = !1,
  theme: f,
  active: y = !1,
  autoFocus: k = !1,
  onExpandedChange: p,
  stretch: x = !1,
  actions: T,
  leadingIcon: N,
  showClear: H = !0,
  onSubmit: Y,
  onCancel: R,
  cancelOnEscape: z = !1,
  cancelOnOutside: P = !1,
  className: Q = "",
  "aria-label": K
}) {
  const [B, U] = se(k), ne = $(B);
  ne.current = B;
  const ie = $(null), Le = $(null), Ie = $(null), me = Pr(), Ze = Bt(), de = ve(9, 13, Ze), j = D((F) => {
    ne.current !== F && (ne.current = F, U(F), p == null || p(F));
  }, [p]), te = D((F = !1) => {
    var oe;
    j(!1), (oe = Le.current) == null || oe.blur(), F && requestAnimationFrame(() => {
      var He;
      return (He = Ie.current) == null ? void 0 : He.focus();
    });
  }, [j]), ke = D(() => {
    const F = Le.current;
    if (!F) return;
    F.focus({ preventScroll: !0 });
    const oe = F.value.length;
    F.setSelectionRange(oe, oe);
  }, []), Ge = D(() => {
    ne.current || To(() => j(!0)), ke();
  }, [j, ke]);
  ue(() => {
    k && !ne.current && j(!0);
  }, [k, j]), lt(() => {
    k && B && ke();
  }, [k, B, ke]), ue(() => {
    var He;
    if (!B) return;
    const F = ((He = ie.current) == null ? void 0 : He.ownerDocument) ?? document, oe = (Oe) => {
      var dt;
      const yt = Oe.target;
      yt && ((dt = ie.current) != null && dt.contains(yt) || (P && (R == null || R()), te()));
    };
    return F.addEventListener("pointerdown", oe, !0), () => F.removeEventListener("pointerdown", oe, !0);
  }, [B, te, P, R]);
  const S = D((F) => {
    var He;
    if (!B) return;
    const oe = F.relatedTarget;
    oe && ((He = ie.current) != null && He.contains(oe)) || (P && (R == null || R()), te());
  }, [B, te, P, R]), Be = D((F) => {
    if (F.key === "Enter") {
      if (F.preventDefault(), Rn(F)) return;
      Y == null || Y(e), te(!0);
      return;
    }
    F.key === "Escape" && (F.preventDefault(), F.stopPropagation(), z ? R == null || R() : t(""), te(!0));
  }, [t, te, z, R, Y, e]), Qe = r === void 0 ? /* @__PURE__ */ m(Tr, { className: "w-3.5 h-3.5" }) : r, le = N === void 0 ? Qe : N, vt = 8 + (((T == null ? void 0 : T.length) || 0) + (H && e ? 1 : 0)) * (me.box + 2), Ue = (F) => /* @__PURE__ */ m(
    "span",
    {
      style: { width: me.icon, height: me.icon },
      className: "flex items-center justify-center [&>svg]:w-full [&>svg]:h-full",
      children: F
    }
  );
  return /* @__PURE__ */ m(
    zr,
    {
      expanded: B,
      collapsedWidth: o,
      expandedWidth: c,
      rootRef: ie,
      shrink: !0,
      stretch: x,
      "data-morph-search": !0,
      "data-theme": f,
      "data-expanded": B ? "true" : "false",
      className: Q,
      onBlur: S,
      trigger: /* @__PURE__ */ m(
        Qn,
        {
          ref: Ie,
          type: "button",
          variant: a,
          size: "minimal",
          theme: f,
          icon: Qe,
          collapse: d,
          iconWithLabel: u,
          revealOnHover: l,
          active: y,
          keepLabelOnActive: !0,
          onClick: Ge,
          className: `${d ? "w-auto" : "w-full"} ${x ? "justify-center" : "justify-start"} ${B ? "pointer-events-none" : ""}`,
          tabIndex: B ? -1 : 0,
          "aria-expanded": B,
          "aria-label": K || n,
          "data-morph-search-trigger": !0,
          children: /* @__PURE__ */ m("span", { className: `min-w-0 ${d ? "" : "truncate"}`, children: n })
        }
      ),
      field: /* @__PURE__ */ ee(Ht, { children: [
        le && /* @__PURE__ */ m(
          "span",
          {
            className: "ui-icon absolute top-1/2 -translate-y-1/2 pointer-events-none",
            style: { left: de, width: me.icon, height: me.icon },
            children: Ue(le)
          }
        ),
        /* @__PURE__ */ m(
          "input",
          {
            ref: Le,
            value: e,
            onChange: (F) => t(F.target.value),
            onKeyDown: Be,
            placeholder: i,
            "aria-label": K || i,
            tabIndex: B ? 0 : -1,
            "data-morph-search-input": !0,
            style: { paddingLeft: le ? de + me.icon + 6 : 10, paddingRight: vt },
            className: `${lr("sm")} w-full`
          }
        ),
        /* @__PURE__ */ ee("span", { className: "absolute right-1 top-1/2 -translate-y-1/2 flex items-center gap-0.5", children: [
          T == null ? void 0 : T.map((F) => /* @__PURE__ */ m(
            "button",
            {
              type: "button",
              "aria-label": F.label,
              title: F.label,
              tabIndex: B ? 0 : -1,
              onMouseDown: (oe) => oe.preventDefault(),
              onClick: () => {
                F.onClick(e, { close: () => te(!0) }), F.keepOpen || te(!0);
              },
              style: { width: me.box, height: me.box },
              className: "flex items-center justify-center rounded text-zinc-400 hover:text-zinc-700",
              "data-morph-search-action": F.key,
              children: Ue(F.icon)
            },
            F.key
          )),
          H && e && /* @__PURE__ */ m(
            "button",
            {
              type: "button",
              "aria-label": "Clear",
              tabIndex: B ? 0 : -1,
              onClick: () => {
                var F;
                t(""), (F = Le.current) == null || F.focus({ preventScroll: !0 });
              },
              style: { width: me.box, height: me.box },
              className: "flex items-center justify-center rounded text-zinc-400 hover:text-zinc-700",
              "data-morph-search-clear": !0,
              children: /* @__PURE__ */ m(Dr, { size: me.icon })
            }
          )
        ] })
      ] })
    }
  );
}
function Is({
  triggerLabel: e,
  triggerIcon: t = /* @__PURE__ */ m(Ir, { className: "w-3.5 h-3.5" }),
  fieldIcon: n = null,
  actions: r = [],
  onSubmit: i,
  onCancel: o,
  clearOnSubmit: c = !0,
  clearOnCancel: a = !0,
  onChange: d,
  value: u,
  variant: l = "primary",
  triggerCollapse: f = !1,
  iconWithLabel: y = !0,
  ...k
}) {
  const p = (N) => {
    i == null || i(N), c && d("");
  }, x = () => {
    o == null || o(), a && d("");
  }, T = [
    ...r,
    ...i ? [{
      key: "submit",
      label: "Submit",
      icon: /* @__PURE__ */ m(Rr, { className: "w-3.5 h-3.5" }),
      onClick: p
    }] : [],
    ...o ? [{
      key: "cancel",
      label: "Cancel",
      icon: /* @__PURE__ */ m(Dr, { className: "w-3.5 h-3.5" }),
      onClick: x
    }] : []
  ];
  return /* @__PURE__ */ m(
    Qi,
    {
      ...k,
      value: u,
      onChange: d,
      triggerLabel: e,
      triggerIcon: t,
      triggerCollapse: f,
      iconWithLabel: y,
      leadingIcon: n,
      actions: T,
      showClear: !1,
      variant: l,
      onSubmit: i ? p : void 0,
      onCancel: o ? x : void 0,
      cancelOnEscape: !!o,
      cancelOnOutside: !!o
    }
  );
}
function Fn(e) {
  const t = e.bgCell.replace("#", "");
  if (t.length !== 6) return e.textDark === "#ffffff";
  const n = parseInt(t, 16);
  return (0.2126 * (n >> 16 & 255) + 0.7152 * (n >> 8 & 255) + 0.0722 * (n & 255)) / 255 < 0.5;
}
function Ji(e, t, n, r, i, o) {
  const c = Math.min(o, i / 2, r / 2);
  e.beginPath(), e.moveTo(t + c, n), e.lineTo(t + r - c, n), e.quadraticCurveTo(t + r, n, t + r, n + c), e.lineTo(t + r, n + i - c), e.quadraticCurveTo(t + r, n + i, t + r - c, n + i), e.lineTo(t + c, n + i), e.quadraticCurveTo(t, n + i, t, n + i - c), e.lineTo(t, n + c), e.quadraticCurveTo(t, n, t + c, n), e.closePath();
}
function Zn(e, t, n, r, i, o) {
  e.save(), e.strokeStyle = o, e.lineWidth = Math.max(1.25, i / 10), e.lineCap = "round", e.lineJoin = "round";
  const c = i / 2, a = n + c, d = r + c;
  if (e.beginPath(), t === "plus")
    e.moveTo(n + i * 0.15, d), e.lineTo(n + i * 0.85, d), e.moveTo(a, r + i * 0.15), e.lineTo(a, r + i * 0.85);
  else if (t === "trash") {
    const u = r + i * 0.28;
    e.moveTo(n + i * 0.16, u), e.lineTo(n + i * 0.84, u), e.moveTo(n + i * 0.3, u), e.lineTo(n + i * 0.34, r + i * 0.14), e.lineTo(n + i * 0.66, r + i * 0.14), e.lineTo(n + i * 0.7, u), e.moveTo(n + i * 0.26, u), e.lineTo(n + i * 0.32, r + i * 0.86), e.lineTo(n + i * 0.68, r + i * 0.86), e.lineTo(n + i * 0.74, u);
  } else if (t === "chevron")
    e.moveTo(n + i * 0.35, r + i * 0.24), e.lineTo(n + i * 0.62, d), e.lineTo(n + i * 0.35, r + i * 0.76);
  else if (t === "search") {
    const u = i * 0.28;
    e.arc(a - i * 0.06, d - i * 0.06, u, 0, Math.PI * 2), e.moveTo(a + u * 0.45, d + u * 0.45), e.lineTo(n + i * 0.86, r + i * 0.86);
  } else if (t === "info") {
    const u = i * 0.42;
    e.arc(a, d, u, 0, Math.PI * 2), e.stroke(), e.beginPath(), e.moveTo(a, d - u * 0.12), e.lineTo(a, d + u * 0.55), e.stroke(), e.beginPath(), e.moveTo(a, d - u * 0.52), e.lineTo(a, d - u * 0.46), e.stroke(), e.restore();
    return;
  } else if (t === "lock" || t === "unlock") {
    const u = r + i * 0.48;
    if (e.strokeRect(n + i * 0.22, u, i * 0.56, i * 0.36), e.beginPath(), t === "lock") {
      const l = r + i * 0.34, f = i * 0.16;
      e.moveTo(a - f, u), e.lineTo(a - f, l), e.arc(a, l, f, Math.PI, 0, !1), e.lineTo(a + f, u);
    } else {
      const l = r + i * 0.27, f = i * 0.15;
      e.moveTo(a - f, u), e.lineTo(a - f, l), e.arc(a, l, f, Math.PI, 0, !1), e.lineTo(a + f, l - i * 0.02);
    }
    e.stroke(), e.beginPath(), e.moveTo(a, u + i * 0.11), e.lineTo(a, u + i * 0.25), e.stroke(), e.restore();
    return;
  } else
    e.moveTo(n + i * 0.18, d), e.lineTo(n + i * 0.42, r + i * 0.74), e.lineTo(n + i * 0.84, r + i * 0.28);
  e.stroke(), e.restore();
}
const Ps = {
  neutral: { bg: "rgba(113, 113, 122, 0.16)", fg: "#52525b" },
  accent: { bg: "rgba(37, 99, 235, 0.14)", fg: "#1d4ed8" },
  success: { bg: "rgba(5, 150, 105, 0.14)", fg: "#047857" },
  warning: { bg: "rgba(217, 119, 6, 0.16)", fg: "#b45309" },
  danger: { bg: "rgba(220, 38, 38, 0.14)", fg: "#b91c1c" }
}, Hs = {
  neutral: { bg: "rgba(161, 161, 170, 0.18)", fg: "#d4d4d8" },
  accent: { bg: "rgba(96, 165, 250, 0.2)", fg: "#bfdbfe" },
  success: { bg: "rgba(52, 211, 153, 0.2)", fg: "#a7f3d0" },
  warning: { bg: "rgba(251, 191, 36, 0.2)", fg: "#fde68a" },
  danger: { bg: "rgba(248, 113, 113, 0.2)", fg: "#fecaca" }
};
function Os(e, t, n, r) {
  const i = Fn(n), o = r.variant ?? "subtle", a = Math.max(14, t.height - 4 * 2), d = t.y + (t.height - a) / 2, u = t.x + 4, l = t.width - 8;
  if (l <= 0) return;
  let f = null, y = null, k = n.textDark;
  o === "primary" ? (f = n.accentColor, k = n.accentFg) : o === "outline" ? y = n.borderColor : o === "danger" ? (k = i ? "#fca5a5" : "#b91c1c", y = i ? "rgba(248, 113, 113, 0.4)" : "rgba(220, 38, 38, 0.35)") : f = n.bgBubble, e.save(), e.globalAlpha = r.disabled ? 0.45 : 1, Ji(e, u, d, l, a, 6), f && (e.fillStyle = f, e.fill()), r.hoverAmount > 0 && !r.disabled && (e.fillStyle = o === "primary" ? "rgba(255,255,255,0.14)" : "rgba(0,0,0,0.06)", e.globalAlpha *= Math.min(1, r.hoverAmount), e.fill()), r.highlighted && !r.disabled && (e.strokeStyle = n.accentColor, e.globalAlpha = 0.55, e.lineWidth = 1.5, e.stroke(), e.globalAlpha = 1), y && (e.strokeStyle = y, e.lineWidth = 1, e.stroke());
  const p = Math.max(10, Math.min(12, a - 8));
  e.font = `600 ${p}px ${n.fontFamily}`, e.textBaseline = "middle";
  const x = Math.min(14, a - 6), T = 5, H = e.measureText(r.label).width + (r.icon ? x + T : 0);
  let Y = u + Math.max(6, (l - H) / 2);
  const R = d + a / 2;
  r.icon && (Zn(e, r.icon, Y, R - x / 2, x, k), Y += x + T), e.fillStyle = k, e.textAlign = "left", e.fillText(r.label, Y, R), e.restore();
}
const Fs = ({ value: e, onFinishedEditing: t }) => {
  const n = e == null ? void 0 : e.data, r = On(), [i, o] = se((n == null ? void 0 : n.value) ?? "");
  if (!n) return null;
  const c = (d) => {
    var u;
    d !== void 0 && ((u = n.onSubmit) == null || u.call(n, d)), t(d === void 0 ? void 0 : e);
  }, a = {
    value: i,
    onChange: o,
    triggerLabel: n.label,
    placeholder: n.placeholder ?? (n.mode === "search" ? "Search…" : "Type…"),
    autoFocus: !0,
    theme: (r == null ? void 0 : r.mode) ?? "light",
    onCancel: () => c(void 0),
    cancelOnEscape: !0,
    cancelOnOutside: !0
  };
  return /* @__PURE__ */ m("div", { style: { width: "100%", height: "100%", display: "flex", alignItems: "center" }, children: n.mode === "search" ? /* @__PURE__ */ m(Qi, { ...a, onSubmit: (d) => c(d), expandedWidth: 260 }) : /* @__PURE__ */ m(Is, { ...a, variant: n.variant === "danger" ? "outline" : n.variant ?? "primary", triggerIcon: void 0, clearOnSubmit: !1, onSubmit: (d) => c(d) }) });
};
function Bs(e, t) {
  return {
    kind: Tt.Custom,
    isMatch: (n) => {
      var r;
      return ((r = n.data) == null ? void 0 : r.kind) === e;
    },
    draw: t,
    needsHover: !0
  };
}
const _s = {
  kind: Tt.Custom,
  isMatch: (e) => {
    var t;
    return ((t = e.data) == null ? void 0 : t.kind) === "kit-badge";
  },
  draw: ({ ctx: e, rect: t, theme: n }, r) => {
    const i = r.data.tone ?? "neutral", o = Fn(n) ? Hs[i] : Ps[i], c = Math.max(10, Math.min(11, t.height - 10));
    e.save(), e.font = `600 ${c}px ${n.fontFamily}`;
    const a = e.measureText(r.data.label).width, u = Math.min(t.width - 8, a + 7 * 2), l = Math.min(t.height - 8, c + 8), f = t.x + (t.width - u) / 2, y = t.y + (t.height - l) / 2;
    Ji(e, f, y, u, l, l / 2), e.fillStyle = o.bg, e.fill(), e.fillStyle = o.fg, e.textAlign = "center", e.textBaseline = "middle", e.fillText(r.data.label, t.x + t.width / 2, y + l / 2), e.restore();
  }
}, Ks = {
  ...Bs("kit-field", (e, t) => {
    Os(e.ctx, e.rect, e.theme, {
      label: t.data.value ? `${t.data.label}: ${t.data.value}` : t.data.label,
      icon: t.data.icon ?? (t.data.mode === "search" ? "search" : "plus"),
      variant: t.data.variant ?? (t.data.mode === "action" ? "primary" : "subtle"),
      hoverAmount: e.hoverAmount,
      highlighted: e.highlighted
    });
  }),
  provideEditor: () => ({ editor: Fs, disablePadding: !0, styleOverride: { overflow: "visible" } })
}, Ws = [
  _s,
  Ks
], qs = Ws, Sr = 24, bi = 24, jn = 4;
function Zi(e, t, n, r, i = {}) {
  const o = Math.max(0, e);
  if (t === "full") return { laneStart: 0, laneWidth: o, bodyWidth: 0 };
  const c = Math.min(o, Math.max(0, t)), a = i.padding ?? 8, d = i.gap ?? jn, u = Math.max(0, o - c);
  if (n === "after-text") {
    const f = Math.min(u, Math.max(0, a + Math.max(0, r) + d));
    return { laneStart: f, laneWidth: c, bodyWidth: f };
  }
  const l = u;
  return { laneStart: l, laneWidth: c, bodyWidth: l };
}
function vi(e, t, n, r, i, o = {}) {
  if (!Number.isFinite(e) || t <= 0) return !1;
  const c = Zi(t, n, r, i, o);
  return e >= c.laneStart && e <= c.laneStart + c.laneWidth;
}
const yi = 90;
function Hn(e, t, n) {
  if (n === "full") return e >= 0 && e <= t;
  if (!Number.isFinite(e) || t <= 0) return !1;
  const r = t - Math.max(0, n);
  return e >= r && e <= t;
}
function Ln(e) {
  var t;
  return ((t = e == null ? void 0 : e.data) == null ? void 0 : t.kind) === "kit-action-field";
}
function wi(e, t) {
  const n = e.data.action;
  return n ? {
    ...e,
    data: {
      ...e.data,
      action: {
        ...n,
        onActivate: () => {
          var r;
          t(), (r = n.onActivate) == null || r.call(n);
        }
      }
    }
  } : e;
}
function Gs(e) {
  return Ln(e) ? e.data.value : void 0;
}
function zs(e) {
  return {
    ...e,
    copyData: "",
    data: {
      ...e.data,
      value: "",
      displayValue: ""
    }
  };
}
function dr(e) {
  var n;
  const t = (n = e == null ? void 0 : e.data) == null ? void 0 : n.kind;
  return t === "kit-picker" || t === "kit-glyph" || t === "kit-glyph-group" ? t : void 0;
}
function eo(e) {
  return dr(e) === "kit-picker";
}
function $r(e) {
  return dr(e) === "kit-glyph";
}
function Nr(e) {
  return dr(e) === "kit-glyph-group";
}
function js(e) {
  return dr(e) !== void 0;
}
const Sn = /* @__PURE__ */ new Map();
function Bn(e, t) {
  return `${t ?? ""}#${e}`;
}
function xi(e, t) {
  Sn.set(Bn(e[1], t), performance.now());
}
function fr(e, t, n, r) {
  const i = Bn(e, t), o = Sn.get(i);
  if (o === void 0) return 0;
  const c = n - o;
  return c >= yi || c < -1e3 ? (Sn.delete(i), 0) : (r(), 1 - Math.max(0, c) / yi);
}
function jr(e, t) {
  const n = t === "full" ? e.width : Math.min(e.width, Math.max(0, t));
  return { x: e.x + e.width - n, y: e.y, width: n, height: e.height };
}
function Ys(e, t) {
  return /^#[0-9a-f]{6}$/i.test(e) ? `${e}${Math.round(Math.max(0, Math.min(1, t)) * 255).toString(16).padStart(2, "0")}` : e;
}
function hr(e, t, n) {
  return e === "danger" ? n ? "rgba(248,113,113,0.24)" : "rgba(220,38,38,0.14)" : e === "accent" ? Ys(t.accentColor, 0.14) : n ? "rgba(255,255,255,0.10)" : "rgba(0,0,0,0.055)";
}
const gr = 1;
function er(e, t, n, r = 1, i = gr) {
  const o = t.width - i * 2, c = t.height - i * 2;
  o <= 0 || c <= 0 || (e.save(), e.globalAlpha = r, e.fillStyle = n, e.fillRect(t.x + i, t.y + i, o, c), e.restore());
}
function pr(e, t, n, r, i = gr) {
  r <= 0 || er(e, t, n ? "#ffffff" : "#000000", (n ? 0.16 : 0.1) * r, i);
}
function Yr(e, t, n, r) {
  return e === "danger" ? n ? r ? "#fca5a5" : "#f87171" : r ? "#b91c1c" : "#dc2626" : e === "accent" ? t.accentColor : r ? t.textDark : t.textMedium;
}
function ki(e, t, n, r) {
  if (r === void 0 || n <= 0 || t <= 0 || r < e || r > e + t) return -1;
  const i = t / n;
  return i <= 0 ? -1 : Math.min(n - 1, Math.max(0, Math.floor((r - e) / i)));
}
function Si(e, t) {
  return t === "full" ? 0 : e - Math.min(e, Math.max(0, t));
}
function Us(e, t, n) {
  const r = e.width / t;
  return { x: e.x + r * n, y: e.y, width: r, height: e.height };
}
const Vs = {
  kind: Tt.Custom,
  isMatch: eo,
  needsHover: !0,
  needsHoverPosition: !0,
  draw: (e, t) => {
    var N;
    const { ctx: n, rect: r, theme: i, hoverX: o } = e, c = t.data, a = Fn(i), d = jr(r, Sr), u = Math.max(0, r.width - d.width), l = o !== void 0 && Hn(o, r.width, Sr), f = i.glideHoverMode !== "none", y = l && f, k = fr(e.row, c.label, e.frameTime, e.requestAnimationFrame);
    if (u > 0) {
      n.save(), n.beginPath(), n.rect(r.x, r.y, u, r.height), n.clip();
      const H = c.value || c.placeholder || "";
      Mi(
        {
          ...e,
          rect: { ...r, width: u },
          // A placeholder is the grid's faint text, not the value colour.
          theme: c.value ? i : { ...i, textDark: i.textLight }
        },
        H,
        t.contentAlign
      ), n.restore();
    }
    y && er(n, d, c.hoverBg ?? hr("neutral", i, a)), pr(n, d, a, k);
    const p = Math.max(10, Math.min(14, r.height - 14)), x = d.x + d.width / 2, T = r.y + r.height / 2;
    n.save(), n.translate(x, T), n.rotate(Math.PI / 2), Zn(n, "chevron", -p / 2, -p / 2, p, y ? i.textDark : i.textMedium), n.restore(), o !== void 0 && ((N = e.overrideCursor) == null || N.call(e, l ? "pointer" : "default"));
  },
  onClick: ({ cell: e, posX: t, bounds: n, preventDefault: r, location: i }) => {
    var o, c;
    Hn(t, n.width, Sr) && (Sn.set(Bn(i[1], e.data.label), performance.now()), (c = (o = e.data).onOpen) == null || c.call(o), r());
  }
}, Xs = {
  kind: Tt.Custom,
  isMatch: $r,
  needsHover: !0,
  needsHoverPosition: !0,
  draw: (e, t) => {
    var T;
    const { ctx: n, rect: r, theme: i, hoverX: o } = e, c = t.data, a = Fn(i), d = c.lane ?? "full", u = jr(r, d), l = o !== void 0 && Hn(o, r.width, d), f = i.glideHoverMode !== "none", y = l && f || e.highlighted && f, k = fr(e.row, c.label, e.frameTime, e.requestAnimationFrame), p = d === "full" ? 0 : gr;
    y && er(n, u, c.hoverBg ?? hr(c.tone, i, a), 1, p), pr(n, u, a, k, p);
    const x = Math.max(12, Math.min(16, r.height - 12));
    Zn(
      n,
      c.icon,
      u.x + (u.width - x) / 2,
      r.y + (r.height - x) / 2,
      x,
      Yr(c.tone, i, a, y)
    ), o !== void 0 && ((T = e.overrideCursor) == null || T.call(e, l ? "pointer" : "default"));
  },
  onSelect: ({ preventDefault: e }) => {
    e();
  },
  onClick: ({ cell: e, posX: t, bounds: n, preventDefault: r, location: i }) => {
    var c, a;
    const o = e.data.lane ?? "full";
    Hn(t, n.width, o) && (Sn.set(Bn(i[1], e.data.label), performance.now()), (a = (c = e.data).onActivate) == null || a.call(c), r());
  }
};
let qn;
function Qs(e, t) {
  return !t || typeof document > "u" || (qn === void 0 && (qn = document.createElement("canvas").getContext("2d")), !qn) ? 0 : (qn.font = e.baseFontFull ?? `${e.baseFontStyle} ${e.fontFamily}`, qn.measureText(t).width);
}
function Ci(e) {
  return (e.displayValue !== void 0 ? e.displayValue : e.value) || e.placeholder || "";
}
function Js(e, t, n) {
  if (!t || n <= 0) return "";
  if (e.measureText(t).width <= n) return t;
  const r = "…";
  if (e.measureText(r).width > n) return "";
  let i = 0, o = t.length;
  for (; i < o; ) {
    const c = Math.ceil((i + o) / 2);
    e.measureText(`${t.slice(0, c)}${r}`).width <= n ? i = c : o = c - 1;
  }
  return i > 0 ? `${t.slice(0, i).replace(/\s+$/, "")}${r}` : r;
}
const Zs = {
  kind: Tt.Custom,
  isMatch: Ln,
  needsHover: !0,
  needsHoverPosition: !0,
  draw: (e, t) => {
    var B;
    const { ctx: n, rect: r, theme: i, hoverX: o } = e, c = t.data, a = Fn(i), d = c.action, u = c.lane ?? bi, l = c.actionPlacement ?? "trailing", f = i.cellHorizontalPadding ?? 8, y = c.displayValue !== void 0 ? c.displayValue : c.value, k = Ci(c), p = i.glideHoverMode !== "none";
    let x = 0;
    k && (n.save(), n.font = i.baseFontFull, x = n.measureText(k).width, n.restore());
    const T = d ? Zi(r.width, u, l, l === "after-text" ? x : 0, { padding: f, gap: jn }) : { laneStart: r.width, laneWidth: 0, bodyWidth: r.width }, N = T.bodyWidth, H = { x: r.x + T.laneStart, y: r.y, width: T.laneWidth, height: r.height }, Y = !!d && o !== void 0 && vi(o, r.width, u, l, l === "after-text" ? x : 0, { padding: f, gap: jn }), R = d ? fr(e.row, d.label, e.frameTime, e.requestAnimationFrame) : 0;
    if (N > 0) {
      const U = Math.max(0, N - f - jn);
      n.save(), n.font = i.baseFontFull;
      const ne = Js(n, k, U);
      n.restore(), n.save(), n.beginPath(), n.rect(r.x, r.y, N, r.height), n.clip(), Mi(
        {
          ...e,
          rect: { ...r, width: N },
          theme: y ? i : { ...i, textDark: i.textLight }
        },
        ne,
        t.contentAlign
      ), n.restore();
    }
    if (!d) return;
    const z = Y && p || e.highlighted && p;
    z && er(n, H, d.hoverBg ?? hr(d.tone, i, a)), pr(n, H, a, R);
    const P = Math.max(10, Math.min(14, r.height - 14)), Q = H.x + H.width / 2, K = r.y + r.height / 2;
    n.save(), n.translate(Q, K), d.icon === "chevron" && n.rotate(Math.PI / 2), Zn(
      n,
      d.icon,
      -P / 2,
      -P / 2,
      P,
      Yr(d.tone, i, a, z)
    ), n.restore(), o !== void 0 && ((B = e.overrideCursor) == null || B.call(e, Y ? "pointer" : "default"));
  },
  onClick: ({ cell: e, posX: t, bounds: n, preventDefault: r, location: i, theme: o }) => {
    var f;
    const c = e.data, a = c.action;
    if (!a) return;
    const d = c.lane ?? bi, u = c.actionPlacement ?? "trailing";
    (u === "after-text" ? vi(t, n.width, d, u, Qs(o, Ci(c)), {
      padding: o.cellHorizontalPadding ?? 8,
      gap: jn
    }) : Hn(t, n.width, d)) && (Sn.set(Bn(i[1], a.label), performance.now()), (f = a.onActivate) == null || f.call(a), r());
  },
  onDelete: (e) => zs(e)
}, ea = {
  kind: Tt.Custom,
  isMatch: Nr,
  needsHover: !0,
  needsHoverPosition: !0,
  draw: (e, t) => {
    var p;
    const { ctx: n, rect: r, theme: i, hoverX: o } = e, c = t.data, a = Fn(i), d = c.lane ?? "full", u = jr(r, d), l = Math.max(1, c.buttons.length), f = i.glideHoverMode !== "none", y = d === "full" ? 0 : gr, k = ki(Si(r.width, d), u.width, l, o);
    c.buttons.forEach((x, T) => {
      const N = Us(u, l, T), H = fr(e.row, x.label, e.frameTime, e.requestAnimationFrame), Y = f && (T === k || e.highlighted && T === 0);
      Y && er(n, N, x.hoverBg ?? hr(x.tone, i, a), 1, y), pr(n, N, a, H, y);
      const R = Math.max(10, Math.min(16, Math.min(N.width - 8, r.height - 12)));
      R <= 0 || Zn(
        n,
        x.icon,
        N.x + (N.width - R) / 2,
        r.y + (r.height - R) / 2,
        R,
        Yr(x.tone, i, a, Y)
      );
    }), o !== void 0 && ((p = e.overrideCursor) == null || p.call(e, k >= 0 ? "pointer" : "default"));
  },
  onSelect: ({ preventDefault: e }) => {
    e();
  },
  onClick: ({ cell: e, posX: t, bounds: n, preventDefault: r, location: i }) => {
    var f;
    const o = e.data, c = o.lane ?? "full";
    if (!Hn(t, n.width, c)) return;
    const a = Si(n.width, c), d = n.width - a, u = ki(a, d, Math.max(1, o.buttons.length), t);
    if (u < 0) return;
    const l = o.buttons[u];
    Sn.set(Bn(i[1], l.label), performance.now()), (f = l.onActivate) == null || f.call(l), r();
  }
}, ta = [
  Vs,
  Xs,
  ea,
  Zs
], to = "cell";
function Ur(e) {
  return e === "none" || e === "cell" || e === "row" ? e : to;
}
function na(e, t, n, r) {
  if (!t) return !1;
  const i = Ur(e);
  return i === "none" ? !1 : i === "cell" ? t[0] === n && t[1] === r : t[1] === r;
}
function Cr(e) {
  return (e == null ? void 0 : e.selectable) !== !1;
}
function ka(e, t) {
  return { ...e, selectable: t };
}
function Ar(e, t) {
  const n = e == null ? void 0 : e.glideRole;
  return n === "structural" || n === "action" || n === "calculated" || n === "read-only" ? n : !t.gridReadOnly && t.columnEditable && (e == null ? void 0 : e.readonly) !== !0 ? "editable" : "read-only";
}
function ra(e, t) {
  return Ar(e, t) === "editable";
}
function ia(e, t) {
  return { ...e, glideRole: t };
}
function oa(e, t) {
  return { ...e, glideHoverMode: Ur(t) };
}
const ca = 28, sa = 30, aa = /* @__PURE__ */ new Map(), Gn = {
  columns: sr.empty(),
  rows: sr.empty()
}, zn = /* @__PURE__ */ new Map();
let no = "";
async function Ti(e) {
  no = e;
  try {
    await navigator.clipboard.writeText(e);
  } catch {
    const t = document.createElement("textarea");
    t.value = e, t.style.position = "fixed", t.style.left = "-9999px", document.body.appendChild(t), t.select(), document.execCommand("copy"), document.body.removeChild(t);
  }
}
async function la() {
  try {
    const e = await navigator.clipboard.readText();
    if (e) return e;
  } catch {
  }
  return no;
}
const ur = /* @__PURE__ */ new Set();
typeof window < "u" && window.addEventListener("paste", (e) => {
  var r;
  if (ur.size === 0) return;
  const t = e.target;
  if (t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.isContentEditable)) return;
  const n = (r = e.clipboardData) == null ? void 0 : r.getData("text/plain");
  if (n) {
    e.preventDefault(), e.stopImmediatePropagation();
    for (const i of ur) i(n);
  }
}, !0);
function ua(e) {
  ue(() => (ur.add(e), () => {
    ur.delete(e);
  }), [e]);
}
function da() {
  const e = $(null), [t, n] = se(0);
  return ue(() => {
    const r = e.current;
    if (!r) return;
    const i = () => n((c) => c === r.offsetWidth ? c : r.offsetWidth);
    i();
    const o = new ResizeObserver(i);
    return o.observe(r), () => o.disconnect();
  }, []), { ref: e, width: t };
}
const Sa = ({
  columns: e,
  rows: t,
  getCellContent: n,
  onCommit: r,
  editableKeys: i,
  readOnly: o,
  emptyLabel: c,
  baseRowHeight: a = ca,
  baseHeaderHeight: d = sa,
  fontSize: u = 12,
  wrapHeaders: l,
  dataAttr: f,
  className: y = "",
  editors: k,
  getEditor: p,
  customRenderers: x,
  onCellClick: T,
  onCellActivated: N,
  selectionKey: H,
  themeOverrides: Y,
  fillHandle: R = !0,
  disableClipboard: z,
  domCells: P,
  headerCells: Q,
  onColumnMoved: K,
  onColumnProposeMove: B,
  onColumnResize: U,
  stickyRowAncestors: ne,
  stickyRowPush: ie,
  overscrollY: Le,
  apiRef: Ie,
  height: me,
  scrollable: Ze,
  freezeColumns: de = 0,
  rowMarkers: j,
  onAddRow: te,
  addRowHint: ke,
  addRowSticky: Ge = !1,
  smoothScroll: S,
  deselectOnBlur: Be = !1,
  hoverMode: Qe = to,
  getRowKey: le,
  expandedRowKeys: fe,
  renderRowDetail: ut,
  rowDetailEstimate: vt = 56,
  rowDetailRevision: Ue
}) => {
  var ce;
  const F = $(t);
  F.current = t;
  const oe = $(!!o);
  oe.current = !!o;
  const He = On(), { theme: Oe, cellColors: yt } = os(u, Y), dt = (He == null ? void 0 : He.mode) ?? "light", _e = Ur(Qe), on = be(() => oa(Oe, _e), [Oe, _e]), jt = a, W = d, Ve = W <= 0, { ref: wt, width: ft } = da(), q = be(() => {
    if (Ze) return e.map((L) => ({ ...L, width: Math.max(40, Math.round(L.width)) }));
    const h = e.reduce((L, J) => L + J.width, 0);
    if (!ft || ft <= 0 || h <= 0) return e;
    const C = Math.max(120, Math.floor(ft) - 1), v = Math.min(1, e.length - 1), w = e.map((L) => Math.max(40, Math.floor(L.width / h * C)));
    if (v >= 0) {
      const L = w.reduce((J, _) => J + _, 0);
      w[v] = Math.max(40, w[v] + (C - L));
    }
    return e.map((L, J) => ({ ...L, width: w[J] }));
  }, [e, ft, Ze]), Z = be(
    () => q.map((h) => ({
      title: h.label.toUpperCase(),
      width: h.width,
      ...h.role ? { glideRole: h.role } : {},
      ...h.trailingRowOptions ? { trailingRowOptions: h.trailingRowOptions } : {}
    })),
    [q]
  ), G = fe != null && ut != null, [$e, cn] = se(() => ({ width: -1, revision: void 0, heights: /* @__PURE__ */ new Map() })), Dt = $e.width === ft && $e.revision === Ue ? $e.heights : aa, Xe = D((h) => le ? le(h) : String(h), [le]), Kt = D((h) => !G || !fe.has(Xe(h)) ? 0 : Dt.get(Xe(h)) ?? vt, [G, fe, Dt, Xe, vt]), It = D((h) => {
    if (!G) return null;
    const C = Xe(h);
    return fe.has(C) ? ut(h, C) ?? null : null;
  }, [G, fe, ut, Xe]), Yt = D((h) => {
    !h || h.length === 0 || cn((C) => {
      const v = C.width === ft && C.revision === Ue ? C.heights : null;
      let w = v != null ? null : /* @__PURE__ */ new Map();
      for (const L of h) {
        const J = Xe(L.row), _ = v == null ? void 0 : v.get(J);
        _ != null && Math.abs(_ - L.height) < 0.5 || _ !== L.height && (w == null && (w = new Map(v ?? void 0)), w.set(J, L.height));
      }
      return w == null ? C.width === ft && C.revision === Ue ? C : { width: ft, revision: Ue, heights: v ?? /* @__PURE__ */ new Map() } : { width: ft, revision: Ue, heights: w };
    });
  }, [ft, Ue, Xe]), he = be(() => {
    if (!G) return "";
    const h = [];
    for (let C = 0; C < t.length; C++) h.push(Xe(C));
    return h.join("");
  }, [G, t, Xe]), _n = G ? `${Math.round(ft)}:${String(Ue ?? "")}:${he}` : void 0;
  let sn = 0;
  if (G)
    for (let h = 0; h < t.length; h++) sn += Kt(h);
  const Ut = W + Math.max(t.length + (te ? 1 : 0), 1) * jt + sn, Vt = me ?? Ut;
  ue(() => {
    if (!Ke.current) return;
    const h = [];
    for (let v = 0; v < t.length; v++)
      for (let w = 0; w < q.length; w++) h.push({ cell: [w, v] });
    const C = setTimeout(() => {
      var v;
      return (v = Ke.current) == null ? void 0 : v.updateCells(h);
    }, 0);
    return () => clearTimeout(C);
  }, [t, q]);
  const Wt = Ri(), Ne = _r(), $t = $(null), ze = $(null);
  ue(() => {
    var J;
    const h = Ne ?? (typeof document < "u" ? document : null);
    if (!h) return;
    const C = !!((J = $t.current) != null && J.closest('[role="dialog"]')), v = h.createElement("div");
    v.setAttribute("data-glide-overlay-layer", ""), v.style.cssText = C ? "position:fixed;left:0;top:0;z-index:10001;pointer-events:auto;width:0;height:0" : "position:fixed;left:0;top:0;z-index:9999;width:0;height:0";
    const w = (_) => _.stopPropagation();
    let L = null;
    return C && (v.addEventListener("focusin", w), v.addEventListener("focusout", w), L = (_) => {
      const ge = _.relatedTarget;
      ge && v.contains(ge) && _.stopPropagation();
    }, h.addEventListener("focusout", L, !0)), h.body.appendChild(v), ze.current = v, () => {
      L && h.removeEventListener("focusout", L, !0), v.remove(), ze.current = null;
    };
  }, [Wt, Ne]);
  const Xt = $(null);
  Xt.current = {
    readOnlyRef: oe,
    columns: q,
    getValue: (h, C) => {
      var v;
      return String(((v = F.current[h]) == null ? void 0 : v[C]) ?? "");
    },
    editors: k,
    getEditor: p,
    portalRef: ze,
    // `provideEditor` receives Glide's RAW column index; the row-marker gutter
    // is column 0 when it exists (roadmap: the classic Glide offset trap).
    columnOffset: j ? 1 : 0
  };
  const wn = be(() => Rs(() => Xt.current), []), Pe = Ds(), Ke = $(null), [ht, Nt] = se(() => (H ? zn.get(H) : void 0) ?? Gn);
  ue(() => {
    Nt(H ? zn.get(H) ?? Gn : Gn);
  }, [H]);
  const xt = $(ht);
  xt.current = ht;
  const [Fe, gt] = se(null), Qt = $(null), gn = be(() => {
    const h = /* @__PURE__ */ new Map();
    for (const C of P ?? []) {
      const v = q.findIndex((w) => w.key === C.colKey);
      v >= 0 && h.set(`${v}:${C.row}`, { node: C.node, passthrough: C.passthrough, bleed: C.bleed });
    }
    return h;
  }, [P, q]), Se = D(() => {
    xt.current = Gn, Nt(Gn), H && zn.delete(H);
  }, [H]), je = D((h, C) => {
    var J, _;
    const v = q.findIndex((ge) => ge.key === C);
    if (v < 0 || h < 0) return;
    const L = {
      current: { cell: [v, h], range: { x: v, y: h, width: 1, height: 1 }, rangeStack: [] },
      columns: sr.empty(),
      rows: sr.empty()
    };
    xt.current = L, Nt(L), H && zn.set(H, L), (J = Ke.current) == null || J.focus(), (_ = Ke.current) == null || _.scrollTo(v, h, "vertical");
  }, [q, H]);
  ue(() => {
    if (Ie)
      return Ie.current = {
        openCellEditor: (h, C) => {
          var w;
          const v = q.findIndex((L) => L.key === C);
          v >= 0 && ((w = Ke.current) == null || w.openCellEditor(v, h));
        },
        getCellBounds: (h, C) => {
          var w;
          const v = q.findIndex((L) => L.key === C);
          return v >= 0 ? (w = Ke.current) == null ? void 0 : w.getBounds(v, h) : void 0;
        },
        selectCell: je,
        clearSelection: Se
      }, () => {
        Ie.current = null;
      };
  }, [Ie, q, je, Se]);
  const kt = D(
    (h, C) => gn.get(`${h}:${C}`) ?? null,
    [gn]
  ), St = be(() => {
    const h = /* @__PURE__ */ new Map();
    for (const [C, v] of Object.entries(Q ?? {})) {
      const w = q.findIndex((L) => L.key === C);
      w >= 0 && h.set(w, v);
    }
    return h;
  }, [Q, q]), qt = D(
    (h) => St.get(h) ?? null,
    [St]
  ), Et = D((h, C, v) => {
    var L;
    const w = (L = q[v]) == null ? void 0 : L.key;
    w && Number.isFinite(C) && (U == null || U(w, Math.max(40, Math.round(C))));
  }, [q, U]), Ce = be(() => q.map((h) => h.key), [q]), At = D((h, C) => {
    const v = hi(Ce, h, C);
    v && (K == null || K(v.fromKey, v.toKey));
  }, [Ce, K]), Cn = D((h, C) => {
    const v = hi(Ce, h, C);
    return v ? B ? B(v.fromKey, v.toKey) !== !1 : !0 : !1;
  }, [Ce, B]), Kn = D((h) => {
    var _;
    const C = h == null ? void 0 : h.location, v = (h == null ? void 0 : h.kind) === "cell" && C && C[1] >= 0 && C[1] < F.current.length ? { col: C[0], row: C[1] } : null, w = Qt.current;
    if ((w == null ? void 0 : w.col) === (v == null ? void 0 : v.col) && (w == null ? void 0 : w.row) === (v == null ? void 0 : v.row) || (Qt.current = v, _e === "none")) return;
    const L = /* @__PURE__ */ new Map(), J = (ge, ye) => {
      ge >= 0 && ge < q.length && ye >= 0 && L.set(`${ge}:${ye}`, { cell: [ge, ye] });
    };
    if (_e === "cell")
      w && J(w.col, w.row), v && J(v.col, v.row);
    else {
      const ge = /* @__PURE__ */ new Set();
      w && ge.add(w.row), v && ge.add(v.row);
      for (const ye of ge) for (let ct = 0; ct < q.length; ct++) J(ct, ye);
    }
    L.size && ((_ = Ke.current) == null || _.updateCells([...L.values()]));
  }, [q.length, _e]);
  ue(() => {
    if (Qt.current = null, !Ke.current) return;
    const h = [];
    for (let C = 0; C < t.length; C++)
      for (let v = 0; v < q.length; v++) h.push({ cell: [v, C] });
    h.length && Ke.current.updateCells(h);
  }, [_e, t.length, q.length]);
  const Tn = $(n);
  Tn.current = n;
  const an = D(([h, C]) => {
    var en;
    const v = q[h], w = F.current[C];
    if (!v || !w) return cs({ readonly: !0 });
    const L = n(v, w, C), J = !!oe.current, _ = Ar(L, {
      columnEditable: i.has(v.key),
      gridReadOnly: J
    }), ge = J ? { ...L, readonly: !0, allowOverlay: !1 } : _ !== "editable" ? { ...L, allowOverlay: !1 } : L, ye = ia(ge, _), ct = Qt.current, Me = na(
      _e,
      ct ? [ct.col, ct.row] : null,
      h,
      C
    ), mt = ye.themeOverride ?? {}, et = mt.bgCell !== void 0 || mt.bgCellMedium !== void 0, Lt = (Mt, bt) => ls(Mt, bt), st = (Mt) => Lt(ye, Mt), We = Me ? yt.editableHoverBg : yt.editableBg, tt = Me ? yt.calculatedHoverBg : yt.calculatedBg;
    if (ye.kind === Tt.Custom) {
      if (eo(ye))
        return _ === "editable" && !et ? st(We) : ye;
      if ($r(ye) || Nr(ye))
        return Me && _ === "action" && !et ? st(yt.readonlyHoverBg) : ye;
      if (Ln(ye)) {
        const Mt = ((en = q[ye.span ? ye.span[0] : h]) == null ? void 0 : en.key) ?? v.key, bt = wi(ye, () => je(C, Mt));
        return _ === "editable" ? et ? bt : Lt(bt, We) : _ === "calculated" ? et ? bt : Lt(bt, tt) : _ === "read-only" && Me ? et ? bt : Lt(bt, yt.readonlyHoverBg) : bt;
      }
      return ye;
    }
    return _ === "editable" ? et ? ye : st(We) : _ === "calculated" ? et ? ye : st(tt) : _ === "read-only" && Me ? et ? ye : st(yt.readonlyHoverBg) : ye;
  }, [q, n, yt, i, _e, je]), xn = D((h, C) => {
    C();
    const { ctx: v, rect: w, column: L, columnIndex: J, theme: _ } = h, ge = q[J];
    if (!ge) return;
    const ye = ge.align ?? "left", ct = ye === "center", Me = ye === "right", mt = St.has(J);
    if (!ct && !Me && !l && !mt) return;
    const et = mt ? 18 : 0;
    v.save(), v.fillStyle = _.bgHeader, v.fillRect(w.x + 1, w.y, w.width - 2, w.height), (h.isSelected || h.hasSelectedCell) && (v.fillStyle = _.bgHeaderHasFocus, v.fillRect(w.x + 1, w.y, w.width - 2, w.height)), h.hoverAmount > 0 && (v.globalAlpha = h.hoverAmount, v.fillStyle = _.bgHeaderHovered, v.fillRect(w.x + 1, w.y, w.width - 2, w.height), v.globalAlpha = 1), v.fillStyle = h.isSelected || h.hasSelectedCell ? _.textDark : _.textHeader, v.textAlign = ct ? "center" : Me ? "right" : "left", v.textBaseline = "middle", v.beginPath(), v.rect(w.x, w.y, w.width - et, w.height), v.clip();
    const Lt = ct ? w.x + (w.width - et) / 2 : Me ? w.x + w.width - et - 6 : w.x + 6, st = String(L.title);
    if (!l)
      v.fillText(st, Lt, w.y + w.height / 2);
    else {
      const We = [];
      let tt = "";
      const en = w.width - 8 - et;
      for (const Rt of st.split(/\s+/)) {
        const b = tt ? `${tt} ${Rt}` : Rt;
        if (v.measureText(b).width <= en) {
          tt = b;
          continue;
        }
        tt && (We.push(tt), tt = "");
        let E = "";
        for (const O of Rt)
          E && v.measureText(E + O).width > en ? (We.push(E), E = O) : E += O;
        tt = E;
      }
      tt && We.push(tt);
      const Mt = Math.min(14, w.height / Math.max(1, We.length)), bt = w.y + w.height / 2 - (We.length - 1) * Mt / 2;
      We.forEach((Rt, b) => v.fillText(Rt, Lt, bt + b * Mt));
    }
    v.restore();
  }, [q, l, St]), En = D((h, C) => {
    T == null || T(h, C);
    const [v, w] = h, L = q[v], J = F.current[w];
    if (!L || !J) return;
    const _ = n(L, J, w);
    !js(_) && !Ln(_) || requestAnimationFrame(() => {
      var ge;
      return (ge = Ke.current) == null ? void 0 : ge.updateCells([{ cell: h }]);
    });
  }, [q, n, T]), ln = D((h, C) => {
    var ye, ct, Me, mt, et;
    const [v, w] = h, L = q[v], J = F.current[w], _ = L && J ? n(L, J, w) : null;
    if (!Cr(_)) return;
    const ge = _ && !oe.current ? Nr(_) ? _.data.buttons[0] : $r(_) ? _.data : void 0 : void 0;
    if (ge) {
      xi(h, ge.label), (ye = ge.onActivate) == null || ye.call(ge), (ct = Ke.current) == null || ct.updateCells([{ cell: h }]), N == null || N(h, C);
      return;
    }
    if (_ && Ln(_) && Ar(_, {
      columnEditable: i.has(L.key),
      gridReadOnly: !!oe.current
    }) !== "editable" && _.data.action) {
      const st = wi(_, () => je(w, L.key));
      xi(h, _.data.action.label), (mt = (Me = st.data.action) == null ? void 0 : Me.onActivate) == null || mt.call(Me), (et = Ke.current) == null || et.updateCells([{ cell: h }]), N == null || N(h, C);
      return;
    }
    Pe.onCellActivated(), N == null || N(h, C);
  }, [q, n, N, Pe, i, je]), re = D((h) => {
    if (oe.current) return;
    const C = [];
    for (const v of h) {
      if (!i.has(v.colKey)) continue;
      const w = F.current[v.row];
      if (!w) continue;
      const L = q.find((_) => _.key === v.colKey);
      if (!L) continue;
      const J = Tn.current(L, w, v.row);
      Cr(J) && ra(J, {
        columnEditable: !0,
        gridReadOnly: !1
      }) && C.push({ row: v.row, colKey: v.colKey, value: v.val });
    }
    C.length > 0 && r(C);
  }, [q, i, r]), it = D(
    () => us(xt.current, t.length, q.length),
    [t.length, q.length]
  ), tn = D((h) => {
    if (oe.current) return !1;
    const C = (w) => {
      if (w.kind === Tt.Text) return w.data;
      if (w.kind === Tt.Boolean) return String(w.data);
      const L = Gs(w);
      return L !== void 0 ? L : null;
    }, v = h.length === 1 ? C(h[0].value) : null;
    if (v !== null) {
      const w = it();
      if (w && w.width * w.height > 1) {
        const L = ds(w, q, v);
        if (L.length > 1)
          return re(L), !0;
      }
    }
    return re(h.map((w) => {
      var L;
      return {
        row: w.location[1],
        colKey: ((L = q[w.location[0]]) == null ? void 0 : L.key) ?? "",
        val: C(w.value) ?? ""
      };
    })), !0;
  }, [q, re, it]), Gt = D((h, C) => {
    var w, L;
    if (oe.current) return !1;
    const v = fs(
      [h[0], h[1]],
      C,
      F.current.length,
      q,
      (L = (w = xt.current) == null ? void 0 : w.current) == null ? void 0 : L.range
    );
    return re(v), !1;
  }, [q, re]), Je = D((h, C) => {
    const v = q[C], w = F.current[h];
    return !v || !w ? !0 : Cr(n(v, w, h));
  }, [q, n]), Ye = D(async () => {
    const h = it();
    if (!h) return;
    const C = ss(t, q, h, Je);
    C.length > 0 && await Ti(C), gt(null);
  }, [t, q, Je, it]), pt = D(async () => {
    if (oe.current) {
      gt(null);
      return;
    }
    const h = it();
    if (!h) return;
    const { text: C, committers: v } = as(t, q, h, Je);
    C.length > 0 && (await Ti(C), re(v.map((w) => ({ ...w, val: "" })))), gt(null);
  }, [t, q, re, Je, it]), Ct = D(() => {
    if (oe.current) {
      gt(null);
      return;
    }
    const h = it();
    h && (re(hs(h, q, i)), gt(null));
  }, [q, i, re, it]), ot = D(() => {
    var v;
    const h = xt.current;
    let C = (v = h.current) == null ? void 0 : v.cell;
    if (!C && h.rows.length > 0) {
      for (let w = 0; w < F.current.length; w++)
        if (h.rows.hasIndex(w)) {
          C = [0, w];
          break;
        }
    }
    return C ?? null;
  }, []), Jt = D((h) => {
    if (oe.current) return;
    const C = ot();
    C && Gt(C, gs(h));
  }, [ot, Gt]), pn = D(async () => {
    const h = await la();
    h && Jt(h), gt(null);
  }, [Jt]);
  ua(D((h) => {
    z || Jt(h);
  }, [z, Jt]));
  const Ae = $({ copy: () => {
  }, cut: () => {
  }, paste: () => {
  } });
  Ae.current = { copy: Ye, cut: pt, paste: pn }, ue(() => {
    if (z) return;
    const h = Ne ?? (typeof document < "u" ? document : null);
    if (!h) return;
    const C = (w) => w instanceof HTMLElement ? w.tagName === "INPUT" || w.tagName === "TEXTAREA" || w.isContentEditable : !1, v = (w) => {
      if (!(w.metaKey || w.ctrlKey) || w.shiftKey || w.altKey) return;
      const L = w.key.toLowerCase();
      if (L !== "c" && L !== "x" && L !== "v" || C(w.target)) return;
      w.preventDefault(), w.stopPropagation();
      const J = Ae.current;
      L === "c" ? J.copy() : L === "x" ? J.cut() : J.paste();
    };
    return h.addEventListener("keydown", v, !0), () => h.removeEventListener("keydown", v, !0);
  }, [Ne, z]);
  const mn = D((h, C) => {
    var L, J;
    C.preventDefault();
    const [v, w] = h;
    w < 0 || w >= F.current.length || gt({
      x: (((L = C.bounds) == null ? void 0 : L.x) ?? 0) + (C.localEventX ?? 0),
      y: (((J = C.bounds) == null ? void 0 : J.y) ?? 0) + (C.localEventY ?? 0),
      row: w,
      col: v
    });
  }, []), un = ((ce = ht.current) == null ? void 0 : ce.range) !== void 0 || ht.rows.length > 0 || ht.columns.length > 0, nn = D((h) => {
    Nt(h), H && zn.set(H, h);
  }, [H]), Wn = be(
    () => [
      ...qs,
      ...ta,
      ...x ?? []
    ],
    [x]
  );
  return /* @__PURE__ */ ee(
    "div",
    {
      ref: $t,
      className: `relative ${y}`,
      ...f ? { [f]: "" } : {},
      ...Ve ? { "data-glide-no-header": "" } : {},
      "data-glide-sheet": dt,
      ...me == null ? { "data-glide-fit": "" } : {},
      style: {
        "--glide-dom-hover-bg": yt.readonlyHoverBg,
        "--glide-dom-accent": Oe.accentColor,
        // The header face, for real DOM header controls (they cover the canvas).
        "--glide-header-bg": Oe.bgHeader,
        "--glide-header-fg": Oe.textHeader,
        "--glide-header-fg-selected": Oe.textHeaderSelected,
        "--glide-header-hover-bg": Oe.bgHeaderHovered,
        "--glide-header-focus-bg": Oe.bgHeaderHasFocus
      },
      onBlur: (h) => {
        var v, w;
        if (!Be) return;
        const C = h.relatedTarget;
        C && ((v = $t.current) != null && v.contains(C) || (w = ze.current) != null && w.contains(C)) || Se();
      },
      onKeyDownCapture: (h) => {
        var w, L, J, _;
        if (h.key !== "Enter" || !h.altKey || h.metaKey || h.ctrlKey || h.shiftKey) return;
        const C = (L = (w = xt.current) == null ? void 0 : w.current) == null ? void 0 : L.cell;
        if (!C) return;
        const v = an(C);
        !Ln(v) || !v.data.action || (h.preventDefault(), h.stopPropagation(), (_ = (J = v.data.action).onActivate) == null || _.call(J), requestAnimationFrame(() => {
          var ge;
          return (ge = Ke.current) == null ? void 0 : ge.updateCells([{ cell: C }]);
        }));
      },
      onPointerLeave: () => {
        var v;
        const h = Qt.current;
        if (h == null || (Qt.current = null, _e === "none")) return;
        const C = [];
        if (_e === "cell") C.push({ cell: [h.col, h.row] });
        else for (let w = 0; w < q.length; w++) C.push({ cell: [w, h.row] });
        (v = Ke.current) == null || v.updateCells(C);
      },
      children: [
        /* @__PURE__ */ m("div", { ref: wt, style: { touchAction: "none" }, children: t.length === 0 && c && !te ? /* @__PURE__ */ m("div", { className: "px-2.5 py-6 text-center text-xs text-[color:var(--ui-text-faint)]", children: c }) : ft > 0 ? /* @__PURE__ */ m(
          po,
          {
            ref: Ke,
            getDomCell: P && P.length > 0 ? kt : void 0,
            getDomHeaderCell: Q && Object.keys(Q).length > 0 ? qt : void 0,
            domCellBottomInset: te && Ge ? jt : 0,
            width: Math.max(120, Math.floor(ft) - 1),
            height: Vt,
            columns: Z,
            rows: t.length,
            getCellContent: an,
            onCellsEdited: tn,
            onPaste: Gt,
            provideEditor: wn,
            ...Pe,
            onCellActivated: ln,
            getCellsForSelection: !0,
            getStickyRowAncestors: ne,
            getStickyRowPush: ie,
            gridSelection: ht,
            onGridSelectionChange: nn,
            theme: on,
            rowHeight: jt,
            ...G ? {
              getRowDetailHeight: Kt,
              renderRowDetail: It,
              onRowDetailHeights: Yt,
              detailLayoutRevision: _n
            } : {},
            headerHeight: W,
            drawHeader: xn,
            ...K ? { onColumnMoved: At } : {},
            ...B ? { onColumnProposeMove: Cn } : {},
            ...U ? { onColumnResize: Et } : {},
            onCellClicked: En,
            onItemHovered: Kn,
            onCellContextMenu: mn,
            customRenderers: Wn,
            editOnType: !0,
            rangeSelect: "rect",
            cellActivationBehavior: "double-click",
            fillHandle: R && !o,
            portalElementRef: ze,
            minColumnWidth: 1,
            maxColumnWidth: 1e4,
            overscrollY: Le,
            freezeColumns: de,
            smoothScrollX: S,
            smoothScrollY: S,
            ...j ? { rowMarkers: j } : {},
            ...te ? {
              trailingRowOptions: { hint: ke ?? "Add row", sticky: Ge },
              onRowAppended: () => {
                te();
              }
            } : {}
          }
        ) : /* @__PURE__ */ m("div", { style: { height: Ut } }) }),
        /* @__PURE__ */ ee(
          es,
          {
            open: !!Fe,
            x: (Fe == null ? void 0 : Fe.x) ?? 0,
            y: (Fe == null ? void 0 : Fe.y) ?? 0,
            onClose: () => gt(null),
            theme: dt,
            children: [
              /* @__PURE__ */ m(cr, { onClick: () => void Ye(), icon: /* @__PURE__ */ m(yo, { className: "w-3.5 h-3.5" }), disabled: !un, children: "Copy" }),
              /* @__PURE__ */ m(cr, { onClick: () => void pn(), icon: /* @__PURE__ */ m(wo, { className: "w-3.5 h-3.5" }), disabled: o || z, children: "Paste" }),
              /* @__PURE__ */ m(cr, { onClick: Ct, icon: /* @__PURE__ */ m(xo, { className: "w-3.5 h-3.5 text-[color:var(--ui-text-faint)]" }), disabled: !un || o, children: "Clear" }),
              /* @__PURE__ */ m(ts, {}),
              /* @__PURE__ */ m(cr, { onClick: () => void pt(), icon: /* @__PURE__ */ m(ko, { className: "w-3.5 h-3.5 text-[color:var(--ui-text-faint)]" }), disabled: !un || o, children: "Cut" })
            ]
          }
        )
      ]
    }
  );
}, Ca = ({
  expanded: e,
  controlsId: t,
  label: n,
  onToggle: r,
  testId: i,
  id: o,
  buttonRef: c,
  className: a = ""
}) => {
  const { box: d, icon: u } = Pr();
  return /* @__PURE__ */ m(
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
      onClick: (l) => {
        l.stopPropagation(), r();
      },
      style: { width: d, height: d },
      className: `pointer-events-auto inline-flex shrink-0 items-center justify-center rounded text-[color:var(--ui-text-muted)] transition-colors hover:bg-[var(--ui-card-hover)] hover:text-[color:var(--ui-text-strong)] active:bg-[var(--ui-card-hover)] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[color:var(--ui-accent-solid)] ${a}`,
      children: e ? /* @__PURE__ */ m(Yn, { width: u, height: u, "aria-hidden": "true" }) : /* @__PURE__ */ m(So, { width: u, height: u, "aria-hidden": "true" })
    }
  );
};
export {
  Sa as GlideSheet,
  Ma as GridCellKind,
  Ca as RowDisclosureButton,
  ya as seededTextCell,
  wa as staticCell,
  ji as textCell,
  ka as withGlideCellSelectable,
  xa as withGlideCellTint
};
