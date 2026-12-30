"use client";
var ao = Object.defineProperty;
var lo = (e, t, n) => t in e ? ao(e, t, { enumerable: !0, configurable: !0, writable: !0, value: n }) : e[t] = n;
var ir = (e, t, n) => lo(e, typeof t != "symbol" ? t + "" : t, n);
import { jsx as b, jsxs as te, Fragment as Bt } from "react/jsx-runtime";
import Vn, { useState as oe, useEffect as le, useContext as Lr, createContext as fn, useRef as $, useCallback as R, useLayoutEffect as lt, useMemo as we, useId as uo, useImperativeHandle as fo } from "react";
import { getDefaultTheme as ho, GridCellKind as St, TextCellEntry as go, drawTextCell as Ei, CompactSelection as sr, DataEditorWithDomCells as po } from "@glideapps/glide-data-grid";
import { GridCellKind as Ea } from "@glideapps/glide-data-grid";
import { Minus as mo, Check as Dr, X as Rr, Plus as Ir, ChevronDown as Yn, Search as Tr, Info as bo, Anchor as vo, Copy as yo, ClipboardPaste as wo, Trash2 as xo, Scissors as ko, ChevronRight as So } from "lucide-react";
import * as Nn from "@radix-ui/react-dropdown-menu";
import { createPortal as Co, flushSync as To } from "react-dom";
import { computePosition as Mo, offset as Eo, flip as $o, shift as No, size as Ao } from "@floating-ui/react-dom";
const Jn = typeof window < "u", Kt = Jn && window.matchMedia("(pointer: coarse)").matches;
Jn && (window.matchMedia("(any-pointer: coarse)").matches || navigator.maxTouchPoints > 0);
let $i = 0.5;
const ii = /* @__PURE__ */ new Set();
function Ni() {
  return $i;
}
function Wt() {
  const [, e] = oe(0);
  return le(() => {
    const t = () => e((n) => n + 1);
    return ii.add(t), () => {
      ii.delete(t);
    };
  }, []), $i;
}
function xe(e, t, n) {
  return Kt ? Math.round(e + (t - e) * n) : e;
}
function wr(e, t) {
  const n = Wt();
  return Kt && n > 0 ? {
    padding: `${xe(e.py, t.py, n)}px ${xe(e.px, t.px, n)}px`,
    fontSize: `${xe(e.fs, t.fs, n)}px`
  } : { padding: `${e.py}px ${e.px}px`, fontSize: `${e.fs}px` };
}
function Pr() {
  const e = Wt(), t = Kt && e > 0;
  return {
    box: t ? xe(28, 36, e) : 20,
    icon: t ? xe(16, 20, e) : 14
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
const Do = /* @__PURE__ */ new Set();
function ci(e) {
  oi !== e && (oi = e, Do.forEach((t) => t()));
}
var Mi;
if (Jn) {
  const e = () => ci(Li());
  for (const c of Ai) {
    const a = window.matchMedia(c);
    (Mi = a.addEventListener) == null || Mi.call(a, "change", e);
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
const Ro = 'a[href], button, input, select, textarea, [tabindex], [contenteditable="true"], [role="button"], [role="link"], [role="menuitem"], [role="option"], [role="checkbox"], [role="radio"], [role="switch"], [role="tab"]', Io = 'a[href], button:not(:disabled), input:not(:disabled), select:not(:disabled), textarea:not(:disabled), [tabindex]:not([tabindex="-1"]), [contenteditable="true"]', Po = 2, Ho = 4, ar = /* @__PURE__ */ new WeakMap();
function Mr(e) {
  if (!e || typeof e != "object") return !1;
  const t = e;
  return t.nodeType === 1 && typeof t.closest == "function" && typeof t.querySelectorAll == "function" && !!t.ownerDocument;
}
function Dn(e) {
  if (!Mr(e)) return !1;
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
  if (Mr(e))
    t = e;
  else if (e && typeof e == "object") {
    const r = e.parentElement;
    Mr(r) && (t = r);
  }
  if (!t) return null;
  const n = t.closest(Ro);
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
const Fr = fn(null), Wo = Fr.Provider;
function qo({ value: e, children: t }) {
  return e != null && e.document && Or(e.document), /* @__PURE__ */ b(Wo, { value: e, children: t });
}
Object.assign(Fr, {
  Provider: qo
});
function Br() {
  const e = Lr(Fr);
  return e != null && e.document && Or(e.document), e;
}
function Di() {
  const e = Br();
  return e ? e.document.body : null;
}
function _r() {
  const e = Br();
  return e ? e.document : typeof document < "u" ? document : null;
}
function Ri() {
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
  const t = $(null), [n, r] = oe(!1), i = $(null), o = $(0), c = R((m) => {
    if (e.ref && (e.ref.current = m), m) {
      o.current = 0, t.current = m;
      const N = m.getBoundingClientRect();
      (N.width > 0 || N.height > 0) && (i.current = { left: N.left, top: N.top, width: N.width, height: N.height }), r(!0);
      return;
    }
    const x = t.current, M = ++o.current;
    queueMicrotask(() => {
      M === o.current && t.current === x && (t.current = null, r(!1), !(!x || !e.cloneOnUnmount || !d.current) && x.style.visibility !== "hidden" && xr(y.current) && jo(x, l.current, i.current));
    });
  }, []), a = R(() => {
    const m = t.current;
    if (!m || getComputedStyle(m).transform !== "none") return;
    const x = m.getBoundingClientRect();
    (x.width > 0 || x.height > 0) && (i.current = { left: x.left, top: x.top, width: x.width, height: x.height });
  }, []), d = $(e.visible);
  d.current = e.visible;
  const u = $(e.visible), l = $(e.anchor ?? null);
  l.current = e.anchor ?? null;
  const f = $(e.onClosed);
  f.current = e.onClosed;
  const y = $(e.morph !== !1);
  y.current = e.morph !== !1;
  const C = $(0);
  return lt(() => {
    if (!n || !d.current || !xr(y.current)) return;
    const m = t.current;
    m && Go(C, m, l.current);
  }, [n, e.visible]), le(() => {
    if (!n || !d.current) return;
    let m = 0;
    const x = () => {
      m = 0, a(), m = requestAnimationFrame(x);
    };
    return m = requestAnimationFrame(x), () => {
      m && cancelAnimationFrame(m);
    };
  }, [n, a]), lt(() => {
    var M;
    const m = u.current;
    if (u.current = e.visible, e.visible || !m) return;
    const x = t.current;
    if (!x || !xr(y.current)) {
      (M = f.current) == null || M.call(f);
      return;
    }
    zo(C, x, l.current, () => {
      var N;
      return (N = f.current) == null ? void 0 : N.call(f);
    });
  }, [e.visible]), le(() => {
    if (!n || !d.current) return;
    const m = (x) => {
      const M = t.current;
      M && M.contains(x.target) && x.stopImmediatePropagation();
    };
    return document.addEventListener("wheel", m, { capture: !0 }), () => document.removeEventListener("wheel", m, { capture: !0 });
  }, [n]), le(() => {
    if (!n || !d.current) return;
    const m = (x) => {
      const M = t.current;
      M && M.contains(x.target) && x.stopImmediatePropagation();
    };
    return document.addEventListener("touchmove", m, { capture: !0 }), () => document.removeEventListener("touchmove", m, { capture: !0 });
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
function Rn(e) {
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
  const r = Rn(e), i = Oi(r);
  if (i !== n.lastKey) {
    n.lastKey = i;
    for (const o of [...t]) o(r);
  }
}
function Jo(e) {
  const t = /* @__PURE__ */ new Set(), n = Rn(e), r = {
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
  return n || (n = Jo(e)), n.refs += 1, n.callbacks.add(t), t(Rn(e)), () => {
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
  const l = Ri(), f = $(l);
  f.current = l;
  const y = $(u);
  y.current = u, lt(() => {
    if (!n) return;
    let C = 0, m = !1;
    const x = () => {
      C || (C = requestAnimationFrame(M));
    }, M = () => {
      if (C = 0, m) return;
      const J = f.current, K = e.current, B = t.current;
      if (!J || !K || !B || !B.isConnected) return;
      const V = (r == null ? void 0 : r.current) ?? B, ee = Rn(J).usable, re = a ?? Number.POSITIVE_INFINITY, Ae = Math.min(d, re), Ge = Math.max(0, B.offsetHeight - V.offsetHeight), de = Math.max(Ae, Math.ceil(V.scrollHeight + Ge)), Ze = Math.min(de, re);
      B.style.maxHeight = `${Ze}px`;
      let se = Ze;
      const z = i == null ? void 0 : i.current;
      Mo(z ? {
        getBoundingClientRect: () => ({
          left: z.left,
          top: z.top,
          width: z.width,
          height: z.height,
          right: z.left + z.width,
          bottom: z.top + z.height,
          x: z.left,
          y: z.top,
          toJSON: () => {
          }
        })
      } : K, B, {
        strategy: "fixed",
        placement: "bottom-start",
        middleware: [
          Eo(o),
          // Flip vertically only. Horizontal overflow should move the panel
          // just enough to fit, without switching to end alignment.
          $o({ boundary: ee, padding: c, crossAxis: !1, flipAlignment: !1, fallbackStrategy: "bestFit" }),
          No({ boundary: ee, padding: c }),
          Ao({
            boundary: ee,
            padding: c,
            apply({ availableHeight: fe }) {
              se = Math.max(Ae, Math.floor(Math.min(re, fe))), B.style.maxHeight = `${se}px`;
            }
          })
        ]
      }).then(({ x: fe, y: Ye, placement: T }) => {
        m || !Number.isFinite(fe) || !Number.isFinite(Ye) || y.current({
          top: Math.round(Ye),
          left: Math.round(fe),
          maxH: se,
          side: T.startsWith("top") ? "top" : "bottom",
          ready: !0
        });
      });
    };
    M();
    const N = f.current, O = (N == null ? void 0 : N.document) ?? null, G = (J) => {
      const K = J ?? (N ? Rn(N) : null);
      K && K.scale > 1 || x();
    }, D = (J) => {
      var B, V;
      const K = J.target;
      K && ((B = t.current) != null && B.contains(K) || (V = r == null ? void 0 : r.current) != null && V.contains(K)) || x();
    }, U = N ? Zo(N, G) : () => {
    };
    O == null || O.addEventListener("scroll", D, { capture: !0, passive: !0 });
    let I = null;
    return typeof ResizeObserver < "u" && (I = new ResizeObserver(() => x()), e.current && I.observe(e.current), t.current && I.observe(t.current), r != null && r.current && I.observe(r.current)), () => {
      m = !0, C && cancelAnimationFrame(C), U(), O == null || O.removeEventListener("scroll", D, { capture: !0 }), I == null || I.disconnect();
    };
  }, [n, e, t, r, i, o, c, a, d]);
}
const tc = 14, nc = 900, Fi = 1e3;
let $n = { at: 0, target: null, x: 0, y: 0 };
typeof document < "u" && document.addEventListener("pointerdown", (e) => {
  $n = { at: Date.now(), target: e.target, x: e.clientX, y: e.clientY };
}, !0);
const rc = 12;
function ic(e, t) {
  const n = Date.now() - $n.at < Fi, r = Math.hypot(t.clientX - $n.x, t.clientY - $n.y) <= rc, i = !!$n.target && e.contains($n.target);
  return Kt && n && r && !i;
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
    let C = 0;
    const m = () => {
      l.removeEventListener("click", x, !0), l.removeEventListener("pointerdown", M, !0), C && window.clearTimeout(C);
    }, x = (N) => {
      if (Math.hypot(N.clientX - f, N.clientY - y) > 14) {
        m();
        return;
      }
      N.preventDefault(), N.stopImmediatePropagation(), m();
    }, M = () => m();
    l.addEventListener("click", x, !0), l.addEventListener("pointerdown", M, !0), C = window.setTimeout(m, 600);
  }, c = (l) => {
    !Kt || t || l.pointerType !== "touch" || (r.current = { x: l.clientX, y: l.clientY, t: Date.now(), doc: l.currentTarget.ownerDocument });
  }, a = (l) => {
    if (!Kt || t || l.pointerType !== "touch") return;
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
const oc = fn(null);
function Hn() {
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
  var M;
  if (!e) return;
  const r = e.ownerDocument.defaultView;
  if (r && typeof ((M = r.visualViewport) == null ? void 0 : M.scale) == "number" && r.visualViewport.scale > 1) return;
  const i = n ?? fc(e);
  if (!i || !i.contains(e)) return;
  const o = lc(i), c = dc(e, i), a = () => c ? o.top : uc(i, o.top, o.bottom, e);
  if (t === "center") {
    const N = e.getBoundingClientRect();
    i.scrollTop += N.top + N.height / 2 - (o.top + (o.bottom - o.top) / 2);
    for (let O = 0; O < 3; O++) {
      const G = e.getBoundingClientRect(), D = a();
      if (G.top < D - 0.5) i.scrollTop -= D - G.top;
      else if (G.bottom > o.bottom + 0.5) i.scrollTop += G.bottom - o.bottom;
      else break;
    }
    return;
  }
  const d = getComputedStyle(e), u = parseFloat(d.scrollMarginBlockStart || d.scrollMarginTop || "0") || 0, l = parseFloat(d.scrollMarginBlockEnd || d.scrollMarginBottom || "0") || 0, f = () => ({ r: e.getBoundingClientRect(), occluded: a() }), { r: y, occluded: C } = f(), m = !!c && y.top <= o.top + 1 && y.bottom > o.top;
  let x = 0;
  if (!m && y.top - u < C)
    x = y.top - (C + u);
  else if (y.bottom + l > o.bottom) {
    x = y.bottom + l - o.bottom;
    const N = y.height + u + l <= o.bottom - C, O = C + (N ? u : 0);
    y.top - x < O && (x = y.top - O);
  }
  if (x !== 0) {
    i.scrollTop += x;
    for (let N = 0; N < 2; N++) {
      const O = f();
      if (!(!!c && O.r.top <= o.top + 1 && O.r.bottom > o.top) && O.r.top < O.occluded - 0.5)
        i.scrollTop += O.r.top - O.occluded;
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
  const u = R(() => {
    o.current = !0;
  }, []);
  return lt(() => {
    if (!e) {
      c.current = !1, a.current = !1, o.current = !1;
      return;
    }
    if (c.current) return;
    c.current = !0;
    const { row: l, scroller: f, block: y } = d.current, C = l();
    C && (Xn(C, y, (f == null ? void 0 : f()) ?? null), a.current = !0);
  }, [e]), le(() => {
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
function _t(e, t) {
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
  const i = _t(e, n);
  return (o = r.disabledIds) != null && o.includes(t) ? i : i.includes(t) ? i.filter((c) => c !== t) : r.max !== void 0 && i.length >= r.max ? i : _t([...i, t], n);
}
function si(e, t, n, r, i = {}) {
  const o = _t(e, r), c = new Set(t);
  if (!n) return o.filter((f) => !c.has(f));
  const a = new Set(r), d = new Set(i.disabledIds ?? []), u = i.max === void 0 ? 1 / 0 : Math.max(0, i.max - o.length), l = _t([...c], r).filter((f) => a.has(f) && !o.includes(f) && !d.has(f)).slice(0, u);
  return l.length === 0 ? o : _t([...o, ...l], r);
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
  } = e, [y, C] = oe(() => _t(n, r)), m = we(() => new Set(c ?? []), [c]), x = we(() => new Set(y), [y]), M = o !== void 0 && y.length >= o, N = !bn(y, n), O = R((V) => {
    if (m.has(V)) return;
    const ee = x.has(V), re = bc(y, V, r, { max: o, disabledIds: c });
    bn(re, y) || (C(re), f == null || f(re), l == null || l(V, !ee));
  }, [y, x, m, r, o, c, l, f]), G = R((V) => {
    const ee = V.filter((Ge) => !m.has(Ge)), re = ai(y, ee), Ae = si(y, ee, re !== "all", r, { max: o, disabledIds: c });
    bn(Ae, y) || (C(Ae), f == null || f(Ae));
  }, [y, m, r, o, c, f]), D = R((V, ee = i ?? r) => {
    const re = si(y, ee, V, r, { max: o, disabledIds: c });
    bn(re, y) || (C(re), f == null || f(re));
  }, [y, i, r, o, c, f]), U = R(() => {
    y.length !== 0 && (C([]), f == null || f([]));
  }, [y, f]), I = R((V) => {
    C(_t(V ?? n, r));
  }, [n, r]), J = R(() => !u || bn(y, n) ? !1 : (u(_t(y, r)), !0), [u, y, n, r]), K = R(() => !d || bn(y, n) ? !1 : (d(_t(y, r)), !0), [d, y, n, r]), B = R((V) => ai(y, V), [y]);
  return {
    mode: t,
    indicator: a,
    draft: y,
    count: y.length,
    max: o,
    atMax: M,
    dirty: N,
    hiddenCount: vc(y, r, i),
    isSelected: (V) => x.has(V),
    isDisabled: (V) => m.has(V),
    canToggle: (V) => !m.has(V) && (x.has(V) || !M),
    toggle: O,
    toggleGroup: G,
    setAll: D,
    clear: U,
    reset: I,
    commit: J,
    flush: K,
    cancel: I,
    groupState: B
  };
}
fn(null);
const wc = mc;
function xc({ checked: e, size: t, tone: n = "accent", indeterminate: r = !1 }) {
  return /* @__PURE__ */ b(
    "span",
    {
      className: `ui-check-indicator ${e || r ? "ui-check-indicator-checked" : ""} ${n === "danger" ? "ui-check-tone-danger" : ""}`,
      "aria-hidden": !0,
      children: r ? /* @__PURE__ */ te("svg", { viewBox: "0 0 16 16", style: { width: t, height: t }, "aria-hidden": !0, children: [
        /* @__PURE__ */ b("rect", { x: "1", y: "1", width: "14", height: "14", rx: "3.5", fill: "currentColor", stroke: "var(--ui-check-ring)", strokeWidth: 1 }),
        /* @__PURE__ */ b("path", { d: "M4.5 8 H11.5", stroke: "var(--ui-check-check)", strokeWidth: 2, strokeLinecap: "round", fill: "none" })
      ] }) : e ? /* @__PURE__ */ te("svg", { viewBox: "0 0 16 16", style: { width: t, height: t }, "aria-hidden": !0, children: [
        /* @__PURE__ */ b("rect", { x: "1", y: "1", width: "14", height: "14", rx: "3.5", fill: "currentColor", stroke: "var(--ui-check-ring)", strokeWidth: 1 }),
        /* @__PURE__ */ b("path", { d: "M4.5 8.2 L7 10.7 L11.5 5.8", stroke: "var(--ui-check-check)", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round", fill: "none" })
      ] }) : /* @__PURE__ */ b("svg", { viewBox: "0 0 16 16", style: { width: t, height: t }, "aria-hidden": !0, children: /* @__PURE__ */ b("rect", { x: "1", y: "1", width: "14", height: "14", rx: "3.5", fill: "none", stroke: "currentColor", strokeWidth: 1.5 }) })
    }
  );
}
const li = "transition-[grid-template-columns] ease-out duration-150 motion-reduce:transition-none", kc = "group-focus-visible:grid-cols-[1fr] group-data-[state=open]:grid-cols-[1fr] fine:group-hover:grid-cols-[1fr] fine:group-active:grid-cols-[1fr]", Sc = "group-focus-visible:grid-cols-[0fr] group-data-[state=open]:grid-cols-[0fr] fine:group-hover:grid-cols-[0fr] fine:group-active:grid-cols-[0fr]", Cc = "group-focus-visible:opacity-100 group-data-[state=open]:opacity-100 fine:group-hover:opacity-100 fine:group-active:opacity-100", Tc = "group-hover:grid-cols-[1fr] group-focus-visible:grid-cols-[1fr] group-active:grid-cols-[1fr] group-data-[state=open]:grid-cols-[1fr]", Mc = "group-hover:grid-cols-[0fr] group-focus-visible:grid-cols-[0fr] group-active:grid-cols-[0fr] group-data-[state=open]:grid-cols-[0fr]", Ec = "group-hover:opacity-100 group-focus-visible:opacity-100 group-active:opacity-100 group-data-[state=open]:opacity-100";
function $c(e) {
  if (!Vn.isValidElement(e)) return String(e ?? "");
  const t = e.type, n = typeof t == "string" ? t : t.displayName || t.name || "icon", r = e.props;
  return `${n}|${r.className ?? ""}|${r.size ?? ""}`;
}
function Nc({ icon: e, collapse: t = !1, iconWithLabel: n = !0, active: r = !1, gap: i = 6, reserve: o, roll: c = "up", coarseReveal: a = !1, children: d }) {
  const u = !!e, l = a && Kt, f = l ? " delay-200" : "", y = l ? Tc : kc, C = l ? Mc : Sc, m = l ? Ec : Cc, x = u && !n, M = !!t, N = r || !M, O = !x || M && !r, G = $c(e), [D, U] = oe({ sig: G, node: e }), [I, J] = oe(null);
  G !== D.sig && (U({ sig: G, node: e }), J(D.node)), le(() => {
    if (I == null) return;
    const B = window.setTimeout(() => J(null), 200);
    return () => window.clearTimeout(B);
  }, [I]);
  const K = I == null ? e : /* @__PURE__ */ te("span", { className: "relative inline-flex items-center justify-center overflow-hidden", children: [
    /* @__PURE__ */ b("span", { "aria-hidden": !0, className: `ui-icon-roll-out${c === "down" ? "-down" : ""} absolute inset-0 inline-flex items-center justify-center`, children: I }, `out:${D.sig}`),
    /* @__PURE__ */ b("span", { className: `ui-icon-roll-in${c === "down" ? "-down" : ""} inline-flex items-center justify-center`, children: e }, `in:${G}`)
  ] });
  return u ? /* @__PURE__ */ te(Bt, { children: [
    x ? /* @__PURE__ */ b("span", { "data-kit-icon": !0, className: `grid min-w-0 ${li}${f} ${O ? `grid-cols-[1fr] ${C}` : "grid-cols-[0fr]"}`, children: /* @__PURE__ */ b("span", { className: "inline-flex min-w-0 items-center overflow-hidden", children: K }) }) : /* @__PURE__ */ b("span", { "data-kit-icon": !0, className: "shrink-0 inline-flex items-center justify-center", children: K }),
    /* @__PURE__ */ b("span", { "data-kit-label": !0, className: `grid min-w-0 ${li}${f} ${N ? "grid-cols-[1fr]" : `grid-cols-[0fr] ${y}`}`, children: /* @__PURE__ */ b("span", { className: "min-w-0 overflow-hidden", children: /* @__PURE__ */ b(
      "span",
      {
        className: `flex min-w-0 items-center whitespace-nowrap transition-[opacity,padding-left] duration-100 group-hover:duration-150 motion-reduce:transition-none ${N ? "opacity-100" : `opacity-0 ${m}`} ${x ? `pl-[var(--kit-collapse-gap)] group-focus-visible:pl-0! group-data-[state=open]:pl-0! ${l ? "group-hover:pl-0! group-active:pl-0!" : "fine:group-hover:pl-0! fine:group-active:pl-0!"} ${N ? "pl-0!" : ""}` : ""}`,
        style: x ? { "--kit-collapse-gap": `${i}px` } : { paddingLeft: i },
        children: o ? /* @__PURE__ */ te("span", { className: "inline-grid min-w-0", children: [
          /* @__PURE__ */ b("span", { "aria-hidden": !0, className: "invisible col-start-1 row-start-1 whitespace-nowrap", children: o }),
          /* @__PURE__ */ b("span", { className: "col-start-1 row-start-1", children: d })
        ] }) : d
      }
    ) }) })
  ] }) : /* @__PURE__ */ b(Bt, { children: d });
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
  iconWithLabel: C = !0,
  touchReveal: m = !0,
  className: x = "",
  type: M = "button",
  children: N,
  onClick: O,
  onPointerDown: G,
  onPointerUp: D,
  onPointerCancel: U,
  disabled: I,
  ...J
}) {
  const K = Hn(), B = t ?? (K == null ? void 0 : K.mode) ?? "light", V = n ?? ac(K), ee = wr({ px: 10, py: 6, fs: 12 }, { px: 14, py: 9, fs: 14 }), re = wr({ px: 12, py: 6, fs: 12 }, { px: 16, py: 9, fs: 14 }), Ae = wr({ px: 12, py: 6, fs: 12 }, { px: 16, py: 10, fs: 14 }), Ge = "", de = "", Ze = `${a ? "ui-reveal " : ""}ui-press inline-flex items-center font-semibold transition-colors cursor-pointer select-none whitespace-nowrap disabled:opacity-40 disabled:cursor-not-allowed`, se = "rounded", z = "rounded-[var(--ui-radius-btn)]", ne = {
    light: {
      active: "text-white",
      inactive: "text-zinc-500 hover:text-zinc-900"
    },
    dark: {
      active: "text-zinc-900",
      inactive: "text-zinc-400 hover:text-zinc-200"
    }
  }, fe = {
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
  }, Ye = {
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
  }, Ie = { base: `${de} bg-[var(--ui-btn-solid-bg)] hover:bg-[var(--ui-btn-solid-hover-bg)] border border-[color:var(--ui-btn-solid-border)] hover:border-[color:var(--ui-btn-solid-hover-border)] text-[color:var(--ui-btn-solid-text)]`, open: "bg-[var(--ui-btn-solid-hover-bg)]!" }, Xe = {
    light: {
      subtle: { base: `${Ge} text-zinc-600 hover:bg-[var(--ui-btn-hover-bg)]`, open: "bg-[var(--ui-btn-hover-bg)]! text-zinc-900" },
      /* The primary fill is the identity header step, mode-independent (the
         app header is always dark chrome). Read from the `data-identity-accent`
         block the button carries, so a neutral modal keeps its project CTA. */
      primary: { base: `${de} bg-[var(--ui-btn-primary-bg)] hover:bg-[var(--ui-btn-primary-hover-bg)] text-white`, open: "bg-[var(--ui-btn-primary-hover-bg)]!" },
      solid: Ie,
      /* The outline is painted as an INSET SHADOW, not a border: the button
         keeps `subtle`'s exact box (same padding + height), so the two can sit
         side by side in a toolbar without a 2px step. */
      outline: {
        base: `${Ge} text-zinc-700 shadow-[inset_0_0_0_1px_var(--ui-border-strong)] hover:bg-[var(--ui-btn-hover-bg)] hover:text-zinc-900`,
        open: "bg-[var(--ui-btn-hover-bg)]! text-zinc-900"
      },
      "danger-ghost": { base: `${Ge} text-rose-600 hover:bg-rose-50`, open: "bg-rose-50!" }
    },
    dark: {
      subtle: { base: `${Ge} text-zinc-400 hover:text-zinc-200 hover:bg-[var(--ui-btn-hover-bg)]`, open: "bg-[var(--ui-btn-hover-bg)]! text-zinc-200" },
      primary: { base: `${de} bg-[var(--ui-btn-primary-bg)] hover:bg-[var(--ui-btn-primary-hover-bg)] text-white`, open: "bg-[var(--ui-btn-primary-hover-bg)]!" },
      solid: Ie,
      outline: {
        base: `${Ge} text-zinc-300 shadow-[inset_0_0_0_1px_var(--ui-border-strong)] hover:bg-[var(--ui-btn-hover-bg)] hover:text-zinc-100`,
        open: "bg-[var(--ui-btn-hover-bg)]! text-zinc-100"
      },
      "danger-ghost": { base: `${Ge} text-red-400 hover:bg-rose-950/40`, open: "bg-rose-950/40!" }
    }
  }, he = J["data-state"] === "open", ge = Xe[B][e], et = e === "primary" || e === "solid" ? re : e.startsWith("tab") ? Ae : ee, ut = Kt ? { padding: "8px 12px", fontSize: "14px", lineHeight: "20px", border: "1px solid transparent" } : { padding: "6px 8px", fontSize: "12px", lineHeight: "16px", border: "1px solid transparent" }, pt = xe(6, 8, Wt()), _ = xe(28, 40, Wt()), ie = V === "emerald" ? "emerald" : V ? "blue" : null, ke = n === "emerald" ? "emerald" : n ? "blue" : (K == null ? void 0 : K.identityAccent) ?? "zinc", tt = "bg-[var(--ui-btn-active-bg)]! text-[color:var(--ui-btn-active-text)]!", Ct = {
    info: "bg-blue-600! hover:bg-blue-500! text-white!",
    success: "bg-emerald-600! hover:bg-emerald-500! text-white!",
    warning: "bg-amber-500! hover:bg-amber-400! text-zinc-950!",
    danger: "bg-rose-600! hover:bg-rose-500! text-white!"
  };
  let Pe;
  if (e === "tab") {
    const W = ne[B];
    Pe = `${se} ${r ? ie ? fe[ie].active : W.active : ie ? fe[ie][B === "light" ? "inactiveLight" : "inactiveDark"] : W.inactive}`;
  } else if (e === "tab-header") {
    const W = ie ? r ? T[ie].active : T[ie].inactive : r ? Ye.active : Ye.inactive;
    Pe = `${se} ${W} ${he ? ie ? T[ie].open : Ye.open : ""}`;
  } else
    Pe = `${z} ${ge.base} ${he ? ge.open : ""}`, r && (Pe = `${Pe} ${i === "neutral" ? tt : Ct[i]}`);
  const Tt = !!f && !o, mt = o ? { width: _, height: _, padding: 0, gap: 0 } : c === "minimal" ? { ...ut, gap: Tt ? 0 : pt } : { ...et, gap: Tt ? 0 : pt }, nn = _i(() => {
  }, I);
  return /* @__PURE__ */ b(
    "button",
    {
      type: M,
      "data-mode": B,
      "data-accent": K == null ? void 0 : K.accent,
      "data-surface": K == null ? void 0 : K.surface,
      "data-identity-accent": ke,
      className: `${Ze} ${o ? "justify-center" : ""} ${Tt ? "group" : ""} ${Pe} ${x}`,
      "aria-pressed": r && !e.startsWith("tab") ? !0 : void 0,
      "data-active": r || void 0,
      style: mt,
      disabled: I,
      onPointerDown: (W) => {
        nn.onPointerDown(W), G == null || G(W);
      },
      onPointerUp: (W) => {
        nn.onPointerUp(W), D == null || D(W);
      },
      onPointerCancel: (W) => {
        nn.onPointerCancel(), U == null || U(W);
      },
      onClick: (W) => O == null ? void 0 : O(W),
      ...J,
      children: o ? N : /* @__PURE__ */ b(
        Nc,
        {
          icon: f,
          collapse: y,
          iconWithLabel: C,
          coarseReveal: m,
          active: r && (e.startsWith("tab") || d),
          gap: pt,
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
  const c = Wt(), a = i ?? xe(14, 18, c);
  return r === "check" ? /* @__PURE__ */ b(
    "span",
    {
      "data-selection-check": "check",
      className: `inline-flex shrink-0 items-center justify-center ${n ? "opacity-40" : ""} ${o}`,
      style: { width: a, height: a },
      "aria-hidden": !0,
      children: t ? /* @__PURE__ */ b(mo, { size: a, strokeWidth: 2.5, className: "text-[color:var(--ui-check-accent)]" }) : e ? /* @__PURE__ */ b(Dr, { size: a, strokeWidth: 2.5, className: "text-[color:var(--ui-check-accent)]" }) : null
    }
  ) : /* @__PURE__ */ b(
    "span",
    {
      "data-selection-check": "box",
      className: `inline-flex shrink-0 items-center justify-center ${n ? "opacity-40" : ""} ${o}`,
      "aria-hidden": !0,
      children: /* @__PURE__ */ b(xc, { checked: e, indeterminate: t, size: a })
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
  const d = Wt(), u = xe(10, 14, d), l = xe(6, 9, d), f = xe(11, 13, d), y = c === "light" ? "light" : "dark", C = c === "emerald" ? "emerald" : c === "blue" ? !0 : void 0, m = t !== void 0 ? `${e} of ${t} selected` : `${e} selected`;
  return /* @__PURE__ */ te(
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
        /* @__PURE__ */ te(
          "span",
          {
            "data-selection-count": !0,
            className: "min-w-0 flex-1 truncate tabular-nums text-[color:var(--ui-text-muted)]",
            style: { fontSize: f },
            children: [
              m,
              n > 0 && /* @__PURE__ */ te("span", { className: "text-[color:var(--ui-text-faint)]", children: [
                " · ",
                n,
                " hidden by filter"
              ] })
            ]
          }
        ),
        o && /* @__PURE__ */ b(
          Qn,
          {
            variant: "subtle",
            size: "minimal",
            theme: y,
            cloud: C,
            onMouseDown: (x) => x.preventDefault(),
            onClick: r,
            disabled: e === 0,
            "data-selection-clear": !0,
            children: "Clear"
          }
        ),
        i && /* @__PURE__ */ b(
          Qn,
          {
            variant: "primary",
            size: "minimal",
            theme: y,
            cloud: C,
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
function Ln(e) {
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
const In = /* @__PURE__ */ new WeakMap(), Gr = /* @__PURE__ */ new WeakMap();
function Dc(e) {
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
function Rc(e) {
  const t = In.get(e);
  if (t)
    return t.refs += 1, t;
  const n = Dc(e);
  return In.set(e, n), n;
}
function Ic(e) {
  const t = In.get(e);
  t && (t.refs -= 1, !(t.refs > 0) && (t.cleanup(), In.delete(e), Gr.delete(e)));
}
function Pc(e, t) {
  if (!e) return;
  const n = {
    x: t.clientX,
    y: t.clientY,
    ...typeof t.pointerId == "number" ? { pointerId: t.pointerId } : {}
  };
  Gr.set(e, n);
  const r = In.get(e);
  r && r.guard.seedAt(n);
}
function qi(e, t) {
  le(() => {
    if (e)
      return Rc(e), () => Ic(e);
  }, [e]);
  const n = t == null ? void 0 : t.x, r = t == null ? void 0 : t.y;
  le(() => {
    !e || n === void 0 || r === void 0 || Pc(e, { clientX: n, clientY: r });
  }, [e, n, r]);
}
function Gi(e) {
  const t = e, n = e.target, r = (n == null ? void 0 : n.ownerDocument) ?? (typeof document < "u" ? document : null);
  if (!r || !Wi(t)) return !1;
  const i = In.get(r);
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
const Bc = fn("dark"), _c = fn({ "data-theme": "dark" });
function Kc() {
  const e = Wt();
  return {
    padding: `${xe(8, 12, e)}px ${xe(12, 16, e)}px`,
    fontSize: `${xe(12, 14, e)}px`,
    lineHeight: `${xe(18, 22, e)}px`
  };
}
function Wc() {
  const e = Wt();
  return {
    paddingLeft: `${xe(12, 16, e) + xe(10, 14, e)}px`
  };
}
function qc() {
  const e = Wt();
  return {
    padding: `${xe(6, 9, e)}px ${xe(12, 16, e)}px ${xe(2, 3, e)}px`,
    fontSize: `${xe(10, 11, e)}px`,
    lineHeight: `${xe(14, 16, e)}px`
  };
}
const Gc = (e) => e ? "px-4 py-3 text-sm" : "px-3 py-2 text-xs", di = (e) => e ? "px-3 pt-3 pb-2" : "px-3 pt-2 pb-1", zc = (e) => e ? "text-xs" : "text-[10px]";
function jc(e) {
  const t = Kt && Ni() > 0;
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
const Uc = fn({ chain: [], setChain: () => {
}, morph: !0, keyboardOpened: null, setKeyboardOpened: () => {
} }), zi = fn(null), Vc = () => Lr(zi);
fn({ query: "", setQuery: () => {
} });
fn(null);
function Xc(e) {
  const t = $([]), [n, r] = oe(-1), [i, o] = oe(!1), [c, a] = oe(0), d = R((m) => (t.current = [...t.current, m], a((x) => x + 1), () => {
    t.current = t.current.filter((x) => x !== m), a((x) => x + 1);
  }), []), u = $(-1), l = $(!1), f = R((m, x) => {
    const M = x === "pointer";
    u.current === m && l.current === M || (u.current = m, l.current = M, r(m), o(M));
  }, []), y = R(() => {
    l.current && (l.current = !1, u.current = -1, o(!1), r(-1));
  }, []);
  return we(() => ({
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
    var x, M, N, O, G, D;
    if (!c.current) return;
    const f = (x = a.current) == null ? void 0 : x.onSelectAll;
    if (f && (l.metaKey || l.ctrlKey) && l.key.toLowerCase() === "a") {
      l.preventDefault(), l.stopImmediatePropagation(), f();
      return;
    }
    const y = l.target;
    if (!!y && !!y.closest("input, textarea, [contenteditable]") && (l.key.length === 1 || l.key === "Enter" || l.key === "Escape")) {
      const U = (N = (M = a.current) == null ? void 0 : M.onFieldKey) == null ? void 0 : N.call(M, l);
      (!!((O = a.current) != null && O.onFieldKey) || o.current.items.length > 0) && (l.stopImmediatePropagation(), U && l.preventDefault());
      return;
    }
    const m = o.current.items;
    if (m.length !== 0) {
      if (l.key === "ArrowDown" || l.key === "ArrowUp") {
        l.preventDefault(), l.stopImmediatePropagation();
        const U = l.key === "ArrowDown" ? 1 : -1, I = (i.current + U + m.length) % m.length;
        o.current.setHighlighted(I, "keyboard");
      } else if (l.key === "ArrowRight") {
        l.preventDefault(), l.stopImmediatePropagation();
        const U = i.current;
        U >= 0 && U < m.length && m[U].submenu && m[U].activate();
      } else if (l.key === "ArrowLeft")
        l.preventDefault(), l.stopImmediatePropagation(), (D = (G = a.current) == null ? void 0 : G.onCloseSub) == null || D.call(G);
      else if (l.key === "Enter" || l.key === " ") {
        l.preventDefault(), l.stopImmediatePropagation();
        const U = i.current;
        U >= 0 && U < m.length && m[U].activate();
      } else if (l.key.length === 1 && !l.ctrlKey && !l.metaKey && !l.altKey) {
        l.preventDefault(), l.stopImmediatePropagation();
        const U = Date.now(), I = (U - d.current.time > 500 ? "" : d.current.text) + l.key.toLowerCase();
        if (d.current = { text: I, time: U }, !I) return;
        const J = i.current + 1;
        for (let K = 0; K < m.length; K++) {
          const B = (J + K) % m.length;
          if (m[B].label.toLowerCase().startsWith(I)) {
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
  y.current || (y.current = !0, o.current = (C) => {
    if (!d.current || u.current) return;
    const m = r.current;
    if (m && m.contains(C.target)) return;
    if (f.current && (C.metaKey || C.ctrlKey) && C.key.toLowerCase() === "a") {
      C.preventDefault(), C.stopImmediatePropagation(), n.current(C);
      return;
    }
    if (l.current) {
      const M = C.target;
      if (M && M.closest("input, textarea, [contenteditable]")) return;
    }
    a.current.items.length === 0 || !(C.key === "ArrowDown" || C.key === "ArrowUp" || C.key === "ArrowLeft" || C.key === "ArrowRight" || C.key === "Enter" || C.key === " " || C.key.length === 1 && !C.ctrlKey && !C.metaKey && !C.altKey) || (C.preventDefault(), C.stopImmediatePropagation(), n.current(C));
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
const En = 8, es = ({ open: e, x: t, y: n, onClose: r, children: i, containerRef: o, label: c = "Context menu", theme: a, morph: d = !0 }) => {
  const u = Hn(), l = a ? { theme: a, attrs: { "data-theme": a } } : u ? sc(void 0, u) : { theme: "light", attrs: { "data-theme": "light" } }, { theme: f } = l, y = Wt(), C = xe(12, 14, y), m = $(null), x = Ri(), [M, N] = oe(!1), [O, G] = oe([]), [D, U] = oe(null), I = Xc();
  qi((x == null ? void 0 : x.document) ?? null, e ? { x: t, y: n } : null), le(() => {
    if (e)
      return I.setHighlighted(-1, "keyboard"), Yo(r);
  }, [e, r]);
  const J = $({ left: t, top: n });
  e && (J.current = { left: t, top: n });
  const K = R(() => ({ left: J.current.left, top: J.current.top, width: 0, height: 0 }), []), B = Hi({
    visible: !0,
    morph: d,
    anchor: K,
    cloneOnUnmount: !0
  }), V = $(() => {
  }), ee = $(() => {
  }), re = $(() => {
  });
  Qc(e, I, V), lt(() => {
    if (!e || I.highlightedIndex < 0 || I.pointerDriven) return;
    const se = m.current;
    Xn(
      se == null ? void 0 : se.querySelector(`[data-ei="${I.highlightedIndex}"]`),
      "nearest",
      se
    );
  }, [e, I.highlightedIndex, I.pointerDriven]), Zc(e, ee), Jc(e, I, V, m, O.length > 0, re);
  const Ae = $(null), Ge = R((se) => {
    var z;
    if (se) {
      se.addEventListener("keydown", V.current, { capture: !0 }), se.addEventListener("wheel", ee.current, { passive: !1 });
      const ne = se.ownerDocument;
      Ae.current = ne, ne.addEventListener("keydown", re.current, { capture: !0 });
    } else
      (z = Ae.current) == null || z.removeEventListener("keydown", re.current, { capture: !0 }), Ae.current = null;
    m.current = se, N(!!se), B(se);
  }, [B]), [de, Ze] = oe(null);
  return lt(() => {
    var _;
    if (!e || !M || !m.current) return;
    const se = m.current, z = se.offsetWidth, ne = se.offsetHeight, fe = x ?? null, T = (fe ? Rn(fe) : { usable: { x: 0, y: 0, width: 0, height: 0 } }).usable, Ie = (_ = o == null ? void 0 : o.current) == null ? void 0 : _.getBoundingClientRect(), Xe = Ie ? Math.min(Ie.right, T.x + T.width) : T.x + T.width, he = Ie ? Math.min(Ie.bottom, T.y + T.height) : T.y + T.height, ge = Ie ? Math.max(Ie.left, T.x) : T.x, et = Ie ? Math.max(Ie.top, T.y) : T.y;
    let ut = Math.max(et + En, J.current.top), pt = Math.max(ge + En, J.current.left);
    pt + z > Xe && (pt = Math.max(ge + En, Xe - z - En)), ut + ne > he && (ut = Math.max(et + En, he - ne - En)), Ze({ left: pt, top: ut });
  }, [e, M, t, n, o]), e ? /* @__PURE__ */ te(Nn.Root, { open: e, onOpenChange: (se) => {
    se || r();
  }, modal: !1, children: [
    /* @__PURE__ */ b(Nn.Trigger, { asChild: !0, children: /* @__PURE__ */ b("span", { style: { position: "fixed", inset: 0 }, "aria-hidden": "true" }) }),
    /* @__PURE__ */ b(Nn.Portal, { children: /* @__PURE__ */ b(Bc.Provider, { value: f, children: /* @__PURE__ */ b(_c.Provider, { value: l.attrs, children: /* @__PURE__ */ b(Uc.Provider, { value: { chain: O, setChain: G, morph: d, keyboardOpened: D, setKeyboardOpened: U }, children: /* @__PURE__ */ b(zi.Provider, { value: I, children: /* @__PURE__ */ b(
      Nn.Content,
      {
        ref: Ge,
        onPointerMoveCapture: Fc,
        ...l.attrs,
        "aria-label": c,
        "aria-labelledby": void 0,
        "data-ui-fixed": !0,
        className: "fixed ui-menu rounded-lg shadow-xl p-1 z-[9999] min-w-[180px] max-h-[85vh] overflow-y-auto scrollbar-custom",
        style: {
          fontSize: C,
          left: (de == null ? void 0 : de.left) ?? J.current.left,
          top: (de == null ? void 0 : de.top) ?? J.current.top,
          touchAction: "manipulation"
        },
        onPointerLeave: I.pointerLeave,
        children: i
      }
    ) }) }) }) }) })
  ] }) : null;
}, cr = ({ onClick: e, variant: t = "default", icon: n, disabled: r = !1, selected: i = !1, trailing: o, children: c }) => {
  const a = Wt(), d = { padding: `${xe(8, 12, a)}px ${xe(12, 16, a)}px`, fontSize: xe(12, 14, a) }, u = Vc(), l = $(u);
  l.current = u;
  const f = $(null), y = Bi();
  le(() => {
    var M;
    const x = { label: Yc(c), activate: () => {
      r || e();
    } };
    return f.current = x, (M = l.current) == null ? void 0 : M.register(x);
  }, []);
  const C = u && f.current ? u.items.indexOf(f.current) : -1, m = !r && C >= 0 && C === u.highlightedIndex;
  return /* @__PURE__ */ te(
    Nn.Item,
    {
      "data-ei": C >= 0 ? C : void 0,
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
        !r && u && C >= 0 && Gi(x.nativeEvent) && u.setHighlighted(C, "pointer");
      },
      onTouchStart: () => {
      },
      disabled: r,
      style: d,
      className: `w-full text-left flex items-center gap-2 rounded cursor-pointer ${r ? "opacity-40 cursor-default" : t === "danger" ? "ui-item ui-item-danger" : "ui-item"} ${i ? "ui-item-selected" : ""} ${m ? "ui-item-highlighted" : ""}`,
      children: [
        n,
        /* @__PURE__ */ b("span", { className: "flex-1 truncate", children: c }),
        o && /* @__PURE__ */ b("span", { className: "shrink-0 ml-1 flex items-center", children: o })
      ]
    }
  );
}, ts = () => /* @__PURE__ */ b(Nn.Separator, { className: "ui-sep my-1" });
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
  const n = Hn(), r = (n == null ? void 0 : n.mode) ?? "light";
  return we(() => {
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
    kind: St.Text,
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
    kind: St.Text,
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
    const C = f.length || 1;
    for (let m = 0; m < d; m++) {
      const x = e[0] + m, M = (u = r[x]) == null ? void 0 : u.key;
      !M || M === "actions" || o.push({ row: y, colKey: M, val: f[m % C] ?? "" });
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
  const t = Kt && Ni() > 0;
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
  const f = $(null), y = $(null), [C, m] = oe(null), x = (I) => {
    f.current = I, typeof o == "function" ? o(I) : o && (o.current = I);
  };
  lt(() => {
    if (e) return;
    const I = f.current;
    if (!I || (y.current = I.getBoundingClientRect().width, typeof ResizeObserver > "u")) return;
    const J = new ResizeObserver(() => {
      y.current = I.getBoundingClientRect().width;
    });
    return J.observe(I), () => J.disconnect();
  }, [e]), lt(() => {
    if (!e || t !== "auto") {
      m(null);
      return;
    }
    m(y.current);
    const I = requestAnimationFrame(() => m(null));
    return () => cancelAnimationFrame(I);
  }, [e, t]);
  const [M, N] = oe(!1), [O, G] = oe(null), D = $(!1);
  lt(() => {
    if (e) {
      D.current = !0, N(!1), G(null);
      return;
    }
    if (!D.current || t !== "auto") return;
    D.current = !1, N(!0);
    let I = 0, J = 0;
    return (() => {
      var ee;
      const B = (ee = f.current) == null ? void 0 : ee.firstElementChild, V = (B == null ? void 0 : B.getBoundingClientRect().width) ?? 0;
      V > 0 ? (I = requestAnimationFrame(() => G(V)), J = window.setTimeout(() => {
        N(!1), G(null);
      }, yn + 30)) : N(!1);
    })(), () => {
      cancelAnimationFrame(I), window.clearTimeout(J);
    };
  }, [e, t]);
  const U = e ? C ?? n : M ? O ?? n : t === "auto" ? "auto" : t;
  return /* @__PURE__ */ te(
    "div",
    {
      ...l,
      ref: x,
      className: `relative ${a ? "flex" : "inline-flex"} ${c ? "shrink-0" : ""} ${d}`,
      style: {
        ...u,
        width: a ? "100%" : U,
        transition: "width 220ms cubic-bezier(0.32, 0.72, 0, 1)"
      },
      children: [
        /* @__PURE__ */ b(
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
        /* @__PURE__ */ b(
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
          for (const C of c)
            C.group === f.key && i.push({ kind: "item", hit: { item: C }, hidden: !y });
        else if (y)
          for (const C of c)
            C.group === f.key && i.push({ kind: "item", hit: { item: C } });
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
  }, !1), C = R((m) => {
    a == null || a(m), typeof f == "function" ? f(m) : f && (f.current = m);
  }, [a, f]);
  return /* @__PURE__ */ b(
    "button",
    {
      ref: C,
      type: "button",
      tabIndex: o,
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
        m.stopPropagation(), y.onPointerDown(m);
      },
      onPointerUp: (m) => {
        m.stopPropagation(), y.onPointerUp(m);
      },
      onPointerCancel: (m) => {
        m.stopPropagation(), y.onPointerCancel();
      },
      onClick: (m) => {
        m.preventDefault(), m.stopPropagation(), y.onClick(m), !y.takeGhost() && d();
      },
      onKeyDown: (m) => {
        m.key === "Escape" ? (m.preventDefault(), m.stopPropagation(), u()) : m.key === "Tab" && (m.preventDefault(), m.stopPropagation(), l(m.shiftKey));
      },
      children: /* @__PURE__ */ b(bo, { size: i, "aria-hidden": "true" })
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
  onClose: C,
  closeOnSelect: m = !0,
  openOnFocus: x = !0,
  expandableGroups: M = !1,
  browseExpanded: N = !1,
  groupExpandMode: O = "multiple",
  browseAll: G = !1,
  selectedId: D,
  autoFocus: U = !0,
  collapsedWidth: I = 128,
  expandedWidth: J = 288,
  panelWidth: K,
  panelMinWidth: B,
  keepAllRows: V = !1,
  maxMenuHeight: ee = 420,
  theme: re = "light",
  morph: Ae = !0,
  emptyTitle: Ge,
  emptyHint: de,
  renderEmpty: Ze,
  emptyActions: se,
  leadingActions: z,
  hideLeadingOnEmpty: ne = !1,
  footerActions: fe,
  fieldActions: Ye,
  multiple: T,
  open: Ie,
  onOpenChange: Xe,
  hideTrigger: he = !1,
  anchorRef: ge,
  portalTarget: et,
  renderTrigger: ut,
  renderItem: pt,
  editRecord: _,
  onEditPendingChange: ie,
  onEditExitTab: ke,
  highlightOnOpen: tt = !0,
  ref: Ct
}) {
  const Pe = u !== void 0, Tt = uo(), [mt, nn] = oe(""), W = Pe ? u : mt, _e = R((s) => {
    Pe || nn(s), l == null || l(s);
  }, [Pe, l]), bt = Ie !== void 0, [wn, Ue] = oe(!1), L = bt ? Ie : wn, Q = R((s) => {
    bt || Ue(s), Xe == null || Xe(s);
  }, [bt, Xe]), [me, en] = oe(n === "inline"), Pt = we(() => t.map((s) => s.key).join("\0"), [t]), Ut = we(() => new Set(Pt ? Pt.split("\0") : []), [Pt]), [Nt, ct] = oe(() => N ? Ut : /* @__PURE__ */ new Set()), [Lt, Vt] = oe(!1), [pe, Bn] = oe(0), hn = $(0), Xt = $(!1), qt = $(null), Gt = $(null), He = R((s, p = "keyboard") => {
    const E = p === "pointer";
    hn.current === s && Xt.current === E || (hn.current = s, Xt.current = E, Bn(s));
  }, []), Mt = R((s, p) => {
    Gi(p.nativeEvent) && He(s, "pointer");
  }, [He]), Qe = $(null), Dt = $(null), gn = $(null), Ke = $(null), zt = $(null), Le = $(0), vt = _r();
  qi(vt);
  const Rt = Di(), Oe = jc(), yt = Kc(), Ht = Wc(), Qt = qc(), Ce = Pr(), nt = Wt(), Ve = Kt ? Math.max(32, xe(32, 44, nt)) : 20, It = Kt ? Math.max(16, xe(16, 20, nt)) : 14, Et = 8 + (((Ye == null ? void 0 : Ye.length) || 0) + (W ? 1 : 0)) * (Ce.box + 2), [De, wt] = oe({ top: 0, left: 0, maxH: 288, ready: !1 }), [Cn, _n] = oe(0), Kn = he && K == null;
  ec({
    anchorRef: ge ?? Qe,
    panelRef: Ke,
    open: L && (!Kn || Cn > 0),
    maxHeight: ee,
    anchorRectRef: zt,
    onPosition: (s) => wt({ top: s.top, left: s.left, maxH: s.maxH, ready: s.ready })
  }), lt(() => {
    const s = (ge == null ? void 0 : ge.current) ?? Qe.current;
    !L || !s || _n(s.getBoundingClientRect().width);
  }, [L, me, ge]);
  const [sn, pn] = oe(!1);
  le(() => {
    L && pn(!0);
  }, [L]);
  const Tn = Hi({
    visible: L,
    morph: Ae,
    anchor: () => {
      var s;
      return ((s = (ge == null ? void 0 : ge.current) ?? Qe.current) == null ? void 0 : s.getBoundingClientRect()) ?? null;
    },
    ref: Ke,
    cloneOnUnmount: !0,
    onClosed: () => pn(!1)
  });
  le(() => {
    var p;
    if (!sn) return;
    const s = (p = Ke.current) == null ? void 0 : p.querySelector("[data-search-scroller]");
    if (s)
      return pc(s);
  }, [sn]);
  const an = (se || []).map(
    (s) => typeof s.label == "function" ? s.label(W) : s.label
  ), be = we(
    () => xs({
      items: e,
      groups: t,
      /* show-all mode: the query only moves the highlight, every option stays
         in the list (the old I/E + D/N autocomplete contract). */
      query: V ? "" : W,
      browseGroups: x || N || M,
      browseAll: G,
      expandedGroups: Nt,
      emptyActionLabels: an
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [e, t, W, V, x, N, M, G, Nt, an.join("\0")]
  ), rt = we(
    () => (z || []).map((s, p) => ({
      kind: "action",
      label: typeof s.label == "function" ? s.label(W) : s.label,
      actionIndex: p,
      source: "leading"
    })),
    [z, W]
  ), $t = we(
    () => (fe || []).map((s, p) => ({
      kind: "action",
      label: typeof s.label == "function" ? s.label(W) : s.label,
      actionIndex: p,
      source: "footer"
    })),
    [fe, W]
  ), tn = be.some((s) => s.kind === "empty"), it = rt.length > 0 && !(ne && tn), Fe = it ? rt.length : 0, dt = we(
    () => [...it ? rt : [], ...be, ...$t],
    [it, rt, be, $t]
  ), ft = !!y || M && !W.trim(), ht = we(
    () => dt.map((s, p) => ({ row: s, index: p })).filter((s) => !(s.row.kind === "empty" || s.row.kind === "item" && s.row.hidden || s.row.kind === "group" && !ft)),
    [dt, ft]
  ), rn = (M || N) && !W.trim(), on = L && pe >= 0 && ht.some((s) => s.index === pe) ? `${Tt}-opt-${pe}` : void 0, Ne = !!T, ln = we(
    () => e.filter((s) => s.checkable !== !1).map((s) => s.id),
    [e]
  ), xn = we(() => W.trim() ? Vi(e, t, W).hits.filter((s) => s.item.checkable !== !1).map((s) => s.item.id) : ln, [e, t, W, ln]), Jt = we(() => new Set(xn), [xn]), Wn = we(() => {
    const s = new Set((T == null ? void 0 : T.disabledIds) ?? []);
    for (const p of e) p.disabled && s.add(p.id);
    return Array.from(s);
  }, [e, T == null ? void 0 : T.disabledIds]), ce = yc({
    mode: (T == null ? void 0 : T.mode) ?? "draft",
    selectedIds: (T == null ? void 0 : T.selectedIds) ?? wc,
    itemIds: ln,
    visibleIds: xn,
    max: T == null ? void 0 : T.max,
    disabledIds: Wn,
    indicator: T == null ? void 0 : T.indicator,
    onCommit: T == null ? void 0 : T.onCommit,
    onDraftChange: T == null ? void 0 : T.onDraftChange,
    onToggle: T == null ? void 0 : T.onToggle
  }), mn = $(ce.reset);
  mn.current = ce.reset;
  const g = typeof (T == null ? void 0 : T.commitLabel) == "function" ? T.commitLabel(ce.count) : (T == null ? void 0 : T.commitLabel) ?? `Select ${ce.count}`, [k, w] = oe(null), v = $(null), P = $(!0), Y = $(ie);
  Y.current = ie, le(() => (P.current = !0, () => {
    var s;
    P.current = !1, v.current && (v.current = null, (s = Y.current) == null || s.call(Y, !1));
  }), []);
  const q = $(/* @__PURE__ */ new Map()), ve = $(null), [ye, $e] = oe({}), [Be, jt] = oe(null), ze = we(
    () => new Set((T == null ? void 0 : T.disabledIds) ?? []),
    [T == null ? void 0 : T.disabledIds]
  ), xt = R((s) => !!s.disabled || Ne && ze.has(s.id), [Ne, ze]), We = R((s) => {
    if (!s || s.kind !== "item" || s.hidden) return null;
    const p = s.hit.item;
    if (!ms(p) || xt(p)) return null;
    const E = bs(p, _);
    return E ? { item: p, action: E } : null;
  }, [_, xt]), gt = we(() => {
    if (!_ || k) return [];
    const s = [];
    return be.forEach((p, E) => {
      const A = We(p);
      A && s.push({ item: A.item, rowIndex: Fe + E, action: A.action });
    }), s;
  }, [_, k, be, Fe, We]), kt = we(
    () => Kt ? gt : gt.filter((s) => s.rowIndex === pe),
    [gt, pe]
  ), st = R(() => {
    const s = Ke.current;
    if (!s) return;
    const p = s.getBoundingClientRect(), E = s.querySelector("[data-search-scroller]"), A = (E == null ? void 0 : E.getBoundingClientRect()) ?? p;
    let H = A.top;
    for (const Ee of s.querySelectorAll("[data-sticky-header]"))
      for (const Re of Array.from(Ee.children)) {
        const ot = Re.getBoundingClientRect();
        ot.height > 0 && ot.top <= A.top + 1 && ot.bottom > H && ot.bottom < A.bottom && (H = Math.min(ot.bottom, A.bottom));
      }
    const X = {
      top: Math.round(Math.max(0, H - p.top)),
      right: Math.round(Math.max(0, p.right - A.right)),
      bottom: Math.round(Math.max(0, p.bottom - A.bottom)),
      left: Math.round(Math.max(0, A.left - p.left))
    };
    jt((Ee) => JSON.stringify(Ee) === JSON.stringify(X) ? Ee : X);
    const Me = new Set(kt.map((Ee) => Ee.item.id)), Se = {};
    for (const Ee of gt) {
      if (!Me.has(Ee.item.id)) continue;
      const Re = s.querySelector(`[data-search-row="${Ee.rowIndex}"]`);
      if (!Re) continue;
      const ot = Re.querySelector("[data-search-edit-slot]"), at = Re.getBoundingClientRect(), dn = ot ? ot.getBoundingClientRect() : null, Zt = dn ?? {
        top: at.top + (at.height - Ve) / 2,
        bottom: at.top + (at.height + Ve) / 2,
        left: at.right - Ve - 4,
        width: Ve,
        height: Ve
      };
      Zt.bottom <= H || Zt.top >= A.bottom || (Se[Ee.item.id] = {
        top: Math.round(Zt.top - p.top),
        left: Math.round(Zt.left - p.left),
        width: Math.round(dn ? Zt.width : Ve),
        height: Math.round(dn ? Zt.height : Ve)
      });
    }
    $e((Ee) => JSON.stringify(Ee) === JSON.stringify(Se) ? Ee : Se);
  }, [gt, kt, Ve]);
  lt(() => {
    !L || k || !_ || st();
  }, [L, k, _, st, be, Nt, pe, W, De.ready, De.left, De.top, e, ce.count]), le(() => {
    var H, X;
    if (!L || k || !_) return;
    const s = (H = Ke.current) == null ? void 0 : H.querySelector("[data-search-scroller]");
    if (!s) return;
    let p = 0;
    const E = () => {
      p || (p = requestAnimationFrame(() => {
        p = 0, st();
      }));
    };
    s.addEventListener("scroll", E, { passive: !0 }), window.addEventListener("resize", E);
    let A = null;
    if (typeof ResizeObserver < "u") {
      A = new ResizeObserver(E), A.observe(s);
      for (const Me of ((X = Ke.current) == null ? void 0 : X.querySelectorAll("[data-search-group-items]")) ?? [])
        A.observe(Me);
    }
    return () => {
      s.removeEventListener("scroll", E), window.removeEventListener("resize", E), A == null || A.disconnect(), p && cancelAnimationFrame(p);
    };
  }, [L, k, _, st, Nt]);
  const Je = R(() => {
    const s = (ge == null ? void 0 : ge.current) ?? Qe.current;
    if (!s) return null;
    const p = [];
    Dt.current && p.push(Dt.current), p.push(...Array.from(s.querySelectorAll("[data-search-input], input, textarea, [data-search-trigger]")));
    for (const E of p) {
      if (!E.isConnected || E.getAttribute("tabindex") === "-1" || E.closest('[inert], [hidden], [aria-hidden="true"]')) continue;
      const A = E.ownerDocument.defaultView;
      if (A) {
        const H = A.getComputedStyle(E);
        if (H.display === "none" || H.visibility === "hidden") continue;
      }
      return E;
    }
    return null;
  }, [ge]), Ot = R(() => {
    var s;
    (s = Je()) == null || s.focus({ preventScroll: !0 });
  }, [Je]), h = R((s) => {
    var Me;
    if (v.current) return;
    const p = be.find((Se) => Se.kind === "item" && !Se.hidden && Se.hit.item.id === s), E = We(p);
    if (!E) return;
    const { item: A, action: H } = E;
    v.current = s, w(s), (Me = Y.current) == null || Me.call(Y, !0);
    let X;
    try {
      X = Promise.resolve(H.open());
    } catch {
      X = Promise.resolve("unavailable");
    }
    X.catch(() => "unavailable").then(() => {
      var at, dn, Zt;
      if (!P.current) return;
      v.current = null, w(null), (at = Y.current) == null || at.call(Y, !1);
      const Se = ((dn = (ge == null ? void 0 : ge.current) ?? Qe.current) == null ? void 0 : dn.ownerDocument) ?? document, Ee = Se.activeElement, Re = Ee instanceof Element ? Ee : null;
      (!Re || Re === Se.body || Re === Se.documentElement || !!((Zt = Re.closest) != null && Zt.call(Re, '[role="dialog"], [data-search-panel], [data-search-edit-layer]'))) && Ot();
    });
  }, [be, We, Ot, ge]), S = R((s) => {
    const p = q.current.get(s);
    return !p || !p.isConnected ? !1 : (p.focus({ preventScroll: !0 }), !0);
  }, []), F = R(() => {
    Ot();
  }, [Ot]), Z = R((s) => {
    if (ke) {
      ke(s);
      return;
    }
    const p = Je();
    if (p) {
      const E = Hr(p), A = s ? E.prev[0] : E.next[0];
      A ? A.focus() : p.blur();
    }
  }, [ke, Je]), j = R((s = !0) => {
    var p;
    v.current || (Q(!1), n === "expandable" && ((p = Dt.current) == null || p.blur(), en(!1), s && requestAnimationFrame(() => {
      Yi(Qe.current) && Ui(Qe.current, gn.current);
    })), bt || _e(""), He(0), ct(N ? Ut : /* @__PURE__ */ new Set()), C == null || C());
  }, [n, C, _e, N, Ut, bt, Q]);
  le(() => {
    if (W.trim() || !N) {
      ct((s) => s.size ? /* @__PURE__ */ new Set() : s);
      return;
    }
    ct((s) => s.size === Ut.size && [...Ut].every((p) => s.has(p)) ? s : Ut);
  }, [W, N, Ut]);
  const ae = $(!1), Te = $(!1);
  lt(() => {
    if (!L) {
      ae.current = !1, Te.current = !1, Vt(!1), N || ct((H) => H.size ? /* @__PURE__ */ new Set() : H);
      return;
    }
    if (ae.current || !M || W.trim()) return;
    const s = D ? [D] : [...(T == null ? void 0 : T.selectedIds) ?? []], p = new Set(s), E = p.size ? t.filter((H) => e.some((X) => X.group === H.key && p.has(X.id))).map((H) => H.key) : [];
    if (E.length === 0) {
      ae.current = !0;
      return;
    }
    const A = O === "single" ? E.slice(0, 1) : E;
    if (!A.every((H) => Nt.has(H))) {
      Te.current = !0, Vt(!0), ct(new Set(A));
      return;
    }
    if (tt && D) {
      const H = dt.findIndex((X) => X.kind === "item" && X.hit.item.id === D);
      H >= 0 && He(H);
    }
    ae.current = !0;
  }, [L, M, W, t, e, D, T == null ? void 0 : T.selectedIds, O, Nt, dt, tt, He, N]);
  const ue = R((s) => {
    ct((p) => {
      const E = new Set(p);
      return E.has(s) ? E.delete(s) : (O === "single" && E.clear(), E.add(s)), E;
    });
  }, [O]), je = R(() => {
    var p;
    if (L) {
      (p = Dt.current) == null || p.focus();
      return;
    }
    if (mn.current(), n === "expandable" && !me) {
      const E = Qe.current;
      if (E) {
        const A = E.style.transition, H = E.style.width;
        E.style.transition = "none", E.style.width = `${J}px`;
        const X = E.getBoundingClientRect();
        zt.current = { left: X.left, top: X.top, width: X.width, height: X.height }, E.style.width = H, E.offsetWidth, E.style.transition = A, window.clearTimeout(Le.current), Le.current = window.setTimeout(() => {
          zt.current = null;
        }, yn + 80);
      }
    }
    en(!0), Q(!0);
    const s = D ? be.findIndex((E) => E.kind === "item" && E.hit.item.id === D) : -1;
    He(s >= 0 ? Fe + s : tt ? Fe : -1);
  }, [L, n, me, J, Fe, be, D, tt]);
  le(() => () => {
    window.clearTimeout(Le.current), zt.current = null;
  }, []), le(() => {
    L || (qt.current = null), Gt.current = null;
  }, [L, W]), lt(() => {
    var s;
    n !== "expandable" || !me || !L || !U || (s = Dt.current) == null || s.focus({ preventScroll: !0 });
  }, [n, me, L, U]);
  const Ft = $(j);
  Ft.current = j;
  const Yt = L && !he && (n === "inline" || me);
  le(() => {
    var A;
    if (!Yt) return;
    const s = ((A = Qe.current) == null ? void 0 : A.ownerDocument) ?? document, p = s.defaultView;
    if (!p) return;
    const E = (H) => {
      if (H.key !== "Escape" || H.defaultPrevented || v.current) return;
      const X = H.target, Me = s.activeElement, Se = (Re) => {
        var ot, at;
        return !!Re && (Re instanceof Element || Re.nodeType === 1) && (((ot = Re.closest) == null ? void 0 : ot.call(Re, "[data-search-edit]")) || ((at = ve.current) == null ? void 0 : at.contains(Re)));
      };
      if (Se(Me) || Se(X)) return;
      const Ee = (Re) => {
        var ot, at;
        return !!Re && (((ot = Qe.current) == null ? void 0 : ot.contains(Re)) || ((at = Ke.current) == null ? void 0 : at.contains(Re)));
      };
      !Ee(Me) && !Ee(X) || (H.preventDefault(), H.stopImmediatePropagation(), Ft.current());
    };
    return p.addEventListener("keydown", E, !0), () => p.removeEventListener("keydown", E, !0);
  }, [Yt]), le(() => {
    var E;
    if (!L) return;
    const s = ((E = Qe.current) == null ? void 0 : E.ownerDocument) ?? vt;
    if (!s) return;
    const p = (A) => {
      var X, Me, Se, Ee;
      if (v.current) return;
      const H = ((X = A.composedPath) == null ? void 0 : X.call(A)[0]) ?? A.target;
      !H || typeof H.nodeType != "number" || (Me = Qe.current) != null && Me.contains(H) || (Se = Ke.current) != null && Se.contains(H) || (Ee = ge == null ? void 0 : ge.current) != null && Ee.contains(H) || j(!1);
    };
    return s.addEventListener("pointerdown", p, !0), () => s.removeEventListener("pointerdown", p, !0);
  }, [L, j, vt, ge]);
  const cn = R((s) => {
    var p;
    if (!v.current && !(s.kind === "item" && xt(s.hit.item))) {
      if (s.kind === "item" ? qt.current = s.hit.item.id : (s.kind === "group" || s.kind === "action") && (qt.current = null), s.kind === "group") {
        if (Ne) {
          const E = (p = T == null ? void 0 : T.groupToken) == null ? void 0 : p.call(T, s.group.key);
          if (E) {
            ce.canToggle(E) && ce.toggle(E);
            return;
          }
          const A = e.filter((H) => H.group === s.group.key && H.checkable !== !1 && Jt.has(H.id) && !ce.isDisabled(H.id)).map((H) => H.id);
          A.length && ce.toggleGroup(A);
          return;
        }
        y ? (y(s.group), m && j()) : ft && ue(s.group.key);
        return;
      }
      if (s.kind === "item") {
        if (Ne) {
          if (ce.canToggle(s.hit.item.id)) {
            const E = ht.findIndex((H) => H.row === s), A = (H) => {
              const X = ht[H];
              return (X == null ? void 0 : X.row.kind) === "item" ? X.row.hit.item.id : null;
            };
            Gt.current = E < 0 ? null : { up: A(E - 1), down: A(E + 1) }, ce.toggle(s.hit.item.id), He(-1, "keyboard");
          }
          return;
        }
        f(s.hit.item), m && j();
        return;
      }
      if (s.kind === "action") {
        const E = s.source === "leading" ? z : s.source === "footer" ? fe : se, A = E == null ? void 0 : E[s.actionIndex];
        A && A.onClick(W), m && j();
      }
    }
  }, [j, m, se, fe, ft, xt, e, z, T, Ne, ht, f, y, W, ce, He, ue, Jt]), un = (s) => {
    if (ht.length === 0) return;
    const p = Gt.current, E = s === 1 ? p == null ? void 0 : p.down : p == null ? void 0 : p.up;
    if (E != null) {
      const Me = ht.find(
        (Se) => Se.row.kind === "item" && Se.row.hit.item.id === E
      );
      if (Me) {
        Gt.current = null, He(Me.index);
        return;
      }
    }
    let A = pe;
    if (A < 0 && qt.current) {
      const Me = ht.find(
        (Se) => Se.row.kind === "item" && Se.row.hit.item.id === qt.current
      );
      Me && (A = Me.index);
    }
    const H = ht.findIndex((Me) => Me.index === A), X = H < 0 ? 0 : (H + s + ht.length) % ht.length;
    He(ht[X].index);
  };
  fo(Ct, () => ({
    moveHighlight: un,
    activateHighlighted: () => {
      if (Xt.current) return !1;
      const s = pe >= 0 ? dt[pe] : void 0;
      return s ? (cn(s), He(-1, "keyboard"), !0) : !1;
    },
    close: j,
    selectAll: () => {
      Ne && ce.setAll(!0);
    },
    setSelection: (s) => {
      ce.reset(s);
    },
    editHighlighted: () => {
      if (v.current) return !1;
      const s = We(pe >= 0 ? dt[pe] : void 0);
      return s ? (h(s.item.id), !0) : !1;
    },
    focusEditHighlighted: () => {
      const s = We(pe >= 0 ? dt[pe] : void 0);
      return s ? S(s.item.id) : !1;
    },
    isEditing: () => !!v.current
  }), [dt, pe, cn, j, We, h, S]);
  const tr = (s) => {
    if (!v.current) {
      if (_ && s.key === "F2" && L) {
        if (Ln(s)) return;
        s.preventDefault(), s.stopPropagation();
        const p = We(pe >= 0 ? dt[pe] : void 0);
        p && S(p.item.id);
        return;
      }
      if (_ && s.key === "Enter" && s.altKey && L) {
        if (Ln(s)) return;
        s.preventDefault(), s.stopPropagation();
        const p = We(pe >= 0 ? dt[pe] : void 0);
        p && h(p.item.id);
        return;
      }
      if (Ne && (s.metaKey || s.ctrlKey) && s.key.toLowerCase() === "a") {
        s.preventDefault(), s.stopPropagation(), ce.setAll(!0);
        return;
      }
      if (s.key === "ArrowDown")
        s.preventDefault(), L ? un(1) : je();
      else if (s.key === "ArrowUp")
        s.preventDefault(), un(-1);
      else if ((s.key === "ArrowRight" || s.key === "ArrowLeft") && M && L && !W.trim()) {
        const p = dt[pe];
        if ((p == null ? void 0 : p.kind) === "group") {
          const E = Nt.has(p.group.key);
          (s.key === "ArrowRight" || E) && (s.preventDefault(), ue(p.group.key));
        } else if ((p == null ? void 0 : p.kind) === "item" && s.key === "ArrowLeft" && p.hit.item.group) {
          s.preventDefault();
          const E = p.hit.item.group;
          Nt.has(E) && ue(E);
          const A = dt.findIndex((H) => H.kind === "group" && H.group.key === E);
          A >= 0 && He(A);
        }
      } else if (s.key === "Enter") {
        if (s.preventDefault(), Ln(s)) return;
        const p = dt[pe] ?? dt[0];
        p && cn(p);
      } else s.key === "Escape" && (s.preventDefault(), j());
    }
  }, Vr = (s) => {
    v.current || n === "expandable" && !me || (_e(s), L || Q(!0));
  };
  le(() => {
    if (V) {
      const p = W.trim().toLowerCase();
      if (!p) {
        const A = D ? be.findIndex((H) => H.kind === "item" && H.hit.item.id === D) : -1;
        He(A >= 0 ? Fe + A : -1);
        return;
      }
      const E = be.findIndex((A) => A.kind === "item" && A.hit.item.label.toLowerCase().includes(p));
      He(E >= 0 ? Fe + E : -1);
      return;
    }
    if (bt) {
      const p = W.trim().toLowerCase();
      if (!!p && e.some((H) => (
        // Multi pickers ignore the synthetic create row so a typed prefix
        // lights the first real record; single free-text fields keep the
        // create row as the exact "commit what I typed" match.
        (H.tone !== "create" || !Ne) && (H.id.toLowerCase() === p || H.label.toLowerCase() === p)
      ))) {
        He(-1);
        return;
      }
      const A = be.findIndex((H) => H.kind === "item" && H.hit.item.tone !== "create");
      if (A >= 0) {
        He(Fe + A);
        return;
      }
    }
    const s = be.findIndex((p) => p.kind === "item");
    He(s >= 0 ? Fe + s : Fe);
  }, [W]), le(() => {
    if (!L || W.trim()) return;
    const s = D ? be.findIndex((p) => p.kind === "item" && p.hit.item.id === D) : -1;
    He(s >= 0 ? Fe + s : tt ? Fe : -1);
  }, [L]), lt(() => {
    L && mn.current();
  }, [L]);
  const Xr = (s) => /* @__PURE__ */ te("span", { className: "absolute right-1 top-1/2 -translate-y-1/2 flex items-center gap-0.5", children: [
    Ye == null ? void 0 : Ye.map((p) => /* @__PURE__ */ b(
      "button",
      {
        type: "button",
        "aria-label": p.label,
        title: p.label,
        tabIndex: me ? 0 : -1,
        onMouseDown: (E) => E.preventDefault(),
        onClick: () => {
          p.onClick(W, { close: j }), p.keepOpen || j();
        },
        style: { width: Ce.box, height: Ce.box },
        className: "flex items-center justify-center rounded text-zinc-400 hover:text-zinc-700",
        "data-search-field-action": p.key,
        children: /* @__PURE__ */ b(
          "span",
          {
            style: { width: Ce.icon, height: Ce.icon },
            className: "flex items-center justify-center [&>svg]:w-full [&>svg]:h-full",
            children: p.icon
          }
        )
      },
      p.key
    )),
    W && /* @__PURE__ */ b(
      "button",
      {
        type: "button",
        "aria-label": "Clear search",
        tabIndex: me ? 0 : -1,
        onMouseDown: (p) => p.preventDefault(),
        onClick: s,
        style: { width: Ce.box, height: Ce.box },
        className: "ui-icon-btn flex items-center justify-center rounded",
        children: /* @__PURE__ */ b(Rr, { size: Ce.icon })
      }
    )
  ] }), Qr = i === void 0 ? /* @__PURE__ */ b(Tr, { className: "w-3.5 h-3.5" }) : i, Jr = o === void 0 ? Qr : o, nr = Jr ? /* @__PURE__ */ b(
    "span",
    {
      "data-search-field-icon": !0,
      className: "ui-icon absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none flex items-center justify-center [&>svg]:w-full [&>svg]:h-full",
      style: { width: Ce.icon, height: Ce.icon },
      children: Jr
    }
  ) : null, ro = /* @__PURE__ */ te("div", { className: "relative w-full", children: [
    nr,
    /* @__PURE__ */ b(
      "input",
      {
        ref: Dt,
        value: W,
        "data-search-input": !0,
        role: "combobox",
        "aria-expanded": L && !k,
        "aria-controls": `${Tt}-listbox`,
        "aria-activedescendant": k ? void 0 : on,
        "aria-autocomplete": "list",
        "aria-keyshortcuts": _ ? "Alt+Enter F2" : void 0,
        onChange: (s) => Vr(s.target.value),
        onFocus: () => {
          x && je();
        },
        onClick: () => {
          x && je();
        },
        onKeyDown: tr,
        placeholder: d,
        style: { paddingRight: Et },
        className: `${lr("sm")} w-full ${nr ? "pl-8" : ""}`
      }
    ),
    Xr(() => {
      _e(""), L || je();
    })
  ] }), io = /* @__PURE__ */ te("div", { className: "absolute inset-0", children: [
    nr,
    /* @__PURE__ */ b(
      "input",
      {
        ref: Dt,
        value: W,
        "data-search-input": !0,
        role: "combobox",
        "aria-expanded": L && !k,
        "aria-controls": `${Tt}-listbox`,
        "aria-activedescendant": k ? void 0 : on,
        "aria-autocomplete": "list",
        "aria-keyshortcuts": _ ? "Alt+Enter F2" : void 0,
        onChange: (s) => Vr(s.target.value),
        onFocus: () => {
          x && me && je();
        },
        onClick: () => {
          x && me && je();
        },
        onKeyDown: tr,
        placeholder: d,
        tabIndex: me ? 0 : -1,
        style: { paddingRight: Et },
        className: `${lr("sm")} h-full w-full ${nr ? "pl-8" : ""}`
      }
    ),
    Xr(() => {
      _e(""), !L && me && je();
    })
  ] });
  le(() => {
    if (!L || Xt.current) return;
    const s = Ke.current;
    Xn(
      s == null ? void 0 : s.querySelector(`[data-search-row="${pe}"]`),
      "nearest",
      (s == null ? void 0 : s.querySelector("[data-search-scroller]")) ?? null
    );
  }, [L, pe]);
  const mr = $(be);
  mr.current = be;
  const Zr = $(D);
  Zr.current = D;
  const ei = $(T == null ? void 0 : T.selectedIds);
  ei.current = T == null ? void 0 : T.selectedIds, lt(() => {
    if (!L || !Te.current || !Lt) return;
    const s = Ke.current;
    if (!s) return;
    const p = D ? [D] : [...(T == null ? void 0 : T.selectedIds) ?? []];
    if (!p.length) {
      Te.current = !1;
      return;
    }
    const E = new Set(p), A = be.findIndex((X) => X.kind === "item" && E.has(X.hit.item.id));
    if (A < 0) {
      Te.current = !1;
      return;
    }
    const H = s.querySelector(`[data-search-row="${Fe + A}"]`);
    H && (Xn(H, "center", s.querySelector("[data-search-scroller]") ?? null), Te.current = !1);
  }, [L, Nt, be, D, T == null ? void 0 : T.selectedIds, Lt, Fe]), lt(() => {
    Lt && Vt(!1);
  }, [Lt]);
  const ti = hc({
    open: L,
    block: "center",
    ready: De.ready,
    scroller: () => {
      var s;
      return ((s = Ke.current) == null ? void 0 : s.querySelector("[data-search-scroller]")) ?? null;
    },
    row: () => {
      var E;
      let s = -1;
      const p = Zr.current;
      if (p)
        s = mr.current.findIndex((A) => A.kind === "item" && A.hit.item.id === p);
      else {
        const A = ei.current;
        if (A && A.length) {
          const H = new Set(A);
          s = mr.current.findIndex((X) => X.kind === "item" && H.has(X.hit.item.id));
        }
      }
      return s < 0 ? null : ((E = Ke.current) == null ? void 0 : E.querySelector(`[data-search-row="${s}"]`)) ?? null;
    }
  }), br = (s, p, E = !1) => {
    const A = pe === p, H = !Ne && D !== void 0 && s.hit.item.id === D, X = Ne ? ce.isSelected(s.hit.item.id) : H, Me = xt(s.hit.item), Se = Ne && !ce.canToggle(s.hit.item.id), Ee = s.hit.item.tone === "create" ? re === "light" ? { background: A ? "#d1fae5" : "#ecfdf5", color: A ? "#065f46" : "#047857" } : { background: A ? "rgba(6, 95, 70, 0.7)" : "rgba(6, 78, 59, 0.4)", color: A ? "#d1fae5" : "#6ee7b7" } : void 0, ot = !!_ && s.hit.item.tone !== "create" && s.hit.item.checkable !== !1 && !Me ? /* @__PURE__ */ b(
      "span",
      {
        "data-search-edit-slot": !0,
        "aria-hidden": "true",
        className: "pointer-events-none inline-flex shrink-0",
        style: { width: Ve, height: Ve }
      }
    ) : void 0;
    return /* @__PURE__ */ te(
      "button",
      {
        type: "button",
        role: "option",
        id: `${Tt}-opt-${p}`,
        "aria-selected": X,
        "aria-disabled": Me || Se ? !0 : void 0,
        tabIndex: -1,
        "data-search-item": s.hit.item.id,
        "data-search-row": p,
        "data-search-create": s.hit.item.tone === "create" ? "" : void 0,
        onMouseDown: (at) => at.preventDefault(),
        onPointerMove: (at) => Mt(p, at),
        onClick: () => cn(s),
        style: { ...yt, ...E ? Ht : null, ...s.hit.item.rowStyle, ...Ee },
        className: `w-full text-left rounded flex items-center gap-2 outline-none cursor-pointer select-none ${Oe.itemDefault} ${s.hit.item.rowClassName ?? ""} ${H ? "ui-item-selected" : ""} ${A ? "ui-item-highlighted" : ""} ${Me ? "opacity-30 pointer-events-none" : Se ? "opacity-50" : ""}`,
        children: [
          Ne && s.hit.item.checkable !== !1 && /* @__PURE__ */ b(ui, { checked: X, disabled: Me || Se, indicator: T == null ? void 0 : T.indicator }),
          pt ? /* @__PURE__ */ te(Bt, { children: [
            /* @__PURE__ */ b("span", { className: "flex min-w-0 flex-1 items-center gap-2", children: pt(s.hit.item, { checked: X, disabled: Me }) }),
            ot
          ] }) : /* @__PURE__ */ te(Bt, { children: [
            s.hit.item.icon && /* @__PURE__ */ b("span", { className: `${Oe.icon} shrink-0`, children: s.hit.item.icon }),
            /* @__PURE__ */ b("span", { className: "flex-1 truncate", children: s.hit.item.label }),
            ot,
            (s.hit.detail || s.hit.item.detail) && /* @__PURE__ */ b("span", { className: "shrink-0 max-w-[55%] truncate text-[10px] text-zinc-400", children: s.hit.detail || s.hit.item.detail }),
            H && /* @__PURE__ */ b(Dr, { className: "ui-icon w-3.5 h-3.5 shrink-0", "aria-hidden": !0 })
          ] })
        ]
      },
      `item:${s.hit.item.id}`
    );
  }, oo = (s, p) => {
    var ri;
    const E = Nt.has(s.group.key), A = M && !W.trim(), H = ft, X = H && pe === p, Me = Ne ? e.filter((qe) => qe.group === s.group.key && Jt.has(qe.id) && qe.checkable !== !1) : [], Se = Me.filter((qe) => !ce.isDisabled(qe.id)).map((qe) => qe.id), Ee = Ne ? (ri = T == null ? void 0 : T.groupToken) == null ? void 0 : ri.call(T, s.group.key) : void 0, Re = !!Ee && ce.isSelected(Ee), ot = Re ? "all" : Se.length > 0 ? ce.groupState(Se) : "none", at = Re ? Me.length : Me.reduce((qe, so) => qe + (ce.isSelected(so.id) ? 1 : 0), 0), dn = Ne && /* @__PURE__ */ b(
      "button",
      {
        type: "button",
        tabIndex: -1,
        "aria-label": `Select all ${s.group.label}`,
        onMouseDown: (qe) => qe.preventDefault(),
        onClick: (qe) => {
          qe.stopPropagation(), Ee ? ce.toggle(Ee) : Se.length && ce.toggleGroup(Se);
        },
        className: `shrink-0 flex items-center justify-center rounded ${Ee || Se.length ? "cursor-pointer" : "cursor-not-allowed"}`,
        children: /* @__PURE__ */ b(
          ui,
          {
            checked: ot === "all",
            indeterminate: ot === "some",
            disabled: !Ee && Se.length === 0,
            indicator: T == null ? void 0 : T.indicator
          }
        )
      }
    ), Zt = Ne ? /* @__PURE__ */ te("span", { className: `shrink-0 tabular-nums text-[10px] ${H ? "text-[color:var(--ui-text-faint)]" : "opacity-70"}`, children: [
      at,
      "/",
      Me.length
    ] }) : s.group.count !== void 0 && /* @__PURE__ */ b("span", { className: `shrink-0 tabular-nums ${H ? "text-[10px] text-[color:var(--ui-text-faint)]" : "opacity-70"}`, children: s.group.count });
    return H ? /* @__PURE__ */ b("div", { "data-sticky-header": !0, children: /* @__PURE__ */ te(
      "div",
      {
        role: "option",
        id: `${Tt}-opt-${p}`,
        "aria-selected": !1,
        "aria-expanded": A ? E : void 0,
        "data-search-group": s.group.key,
        "data-search-row": p,
        onMouseDown: (qe) => qe.preventDefault(),
        onPointerMove: (qe) => Mt(p, qe),
        onClick: () => {
          A && ue(s.group.key);
        },
        style: yt,
        className: `w-full rounded flex items-center gap-1 outline-none select-none font-medium ${Oe.itemDefault} ${X ? "ui-item-highlighted" : ""}`,
        children: [
          dn,
          /* @__PURE__ */ te(
            "button",
            {
              type: "button",
              tabIndex: -1,
              onMouseDown: (qe) => qe.preventDefault(),
              onClick: (qe) => {
                qe.stopPropagation(), cn(s);
              },
              className: "flex w-auto min-w-0 max-w-full cursor-pointer items-center gap-2 text-left",
              children: [
                s.group.icon && /* @__PURE__ */ b("span", { className: `${Oe.icon} shrink-0`, children: s.group.icon }),
                /* @__PURE__ */ b("span", { className: "truncate", children: s.group.label })
              ]
            }
          ),
          /* @__PURE__ */ b("span", { className: "min-w-0 flex-1" }),
          Zt,
          A && /* @__PURE__ */ b(
            "button",
            {
              type: "button",
              tabIndex: -1,
              "aria-label": `${E ? "Collapse" : "Expand"} ${s.group.label}`,
              "aria-expanded": E,
              onMouseDown: (qe) => qe.preventDefault(),
              onClick: (qe) => {
                qe.stopPropagation(), ue(s.group.key);
              },
              style: { width: Ce.box, height: Ce.box },
              className: "shrink-0 flex cursor-pointer items-center justify-center rounded text-[color:var(--ui-text-muted)] hover:text-[color:var(--ui-text)]",
              children: /* @__PURE__ */ b(
                Yn,
                {
                  size: Ce.icon,
                  className: `transition-transform duration-200 ${E ? "rotate-180" : ""}`
                }
              )
            }
          )
        ]
      }
    ) }, `group:${s.group.key}`) : /* @__PURE__ */ b("div", { "data-sticky-header": !0, children: /* @__PURE__ */ te(
      "div",
      {
        role: "presentation",
        "data-search-group": s.group.key,
        "data-search-row": p,
        style: Qt,
        className: "w-full flex items-center gap-2 select-none font-semibold uppercase tracking-wider ui-label",
        children: [
          dn,
          s.group.icon && /* @__PURE__ */ b("span", { className: `${Oe.icon} shrink-0`, children: s.group.icon }),
          /* @__PURE__ */ b("span", { className: "flex-1 truncate", children: s.group.label }),
          Zt
        ]
      }
    ) }, `group:${s.group.key}`);
  }, vr = (s, p) => {
    var H;
    const E = pe === p, A = s.source === "leading" ? z : s.source === "footer" ? fe : se;
    return /* @__PURE__ */ te(
      "button",
      {
        type: "button",
        role: "option",
        id: `${Tt}-opt-${p}`,
        "aria-selected": !1,
        tabIndex: -1,
        "data-search-action": s.source || "empty",
        "data-search-row": p,
        onMouseDown: (X) => X.preventDefault(),
        onPointerMove: (X) => Mt(p, X),
        onClick: () => cn(s),
        style: yt,
        className: `w-full text-left rounded flex items-center gap-2 outline-none cursor-pointer select-none ${Oe.itemDefault} ${E ? "ui-item-highlighted" : ""}`,
        children: [
          /* @__PURE__ */ b("span", { className: `${Oe.icon} shrink-0`, children: ((H = A == null ? void 0 : A[s.actionIndex]) == null ? void 0 : H.icon) || /* @__PURE__ */ b(Ir, { className: "w-3.5 h-3.5" }) }),
          /* @__PURE__ */ b("span", { className: "flex-1 truncate", children: s.label })
        ]
      },
      `${s.source || "empty"}:${s.actionIndex}`
    );
  }, co = () => /* @__PURE__ */ b("div", { className: "px-3 py-3 text-center", "data-search-empty": !0, children: Ze ? Ze({ query: W, close: j }) : /* @__PURE__ */ te(Bt, { children: [
    /* @__PURE__ */ b("div", { className: "mx-auto mb-1.5 flex h-7 w-7 items-center justify-center rounded-full bg-zinc-100 text-zinc-400", children: /* @__PURE__ */ b(Tr, { className: "w-3.5 h-3.5" }) }),
    /* @__PURE__ */ b("div", { className: "text-xs font-medium text-zinc-500", children: Ge || `No matches for “${W.trim()}”` }),
    /* @__PURE__ */ b("div", { className: "mt-0.5 text-[10px] text-zinc-400", children: de || "Try a name, phone number, board ID or category." })
  ] }) }, "__empty"), rr = [];
  for (let s = 0; s < be.length; s++) {
    const p = be[s];
    if (p.kind === "group") {
      const E = [];
      let A = s + 1;
      for (; A < be.length && be[A].kind === "item" && be[A].hit.item.group === p.group.key; )
        E.push({ row: be[A], index: A }), A++;
      rr.push({ group: p, index: s, items: E }), s = A - 1;
    } else p.kind === "item" ? rr.push({ row: p, index: s }) : rr.push({ row: p, index: s });
  }
  const ni = _ && !k && gt.length > 0, yr = L || sn ? Co(
    /* @__PURE__ */ te(
      "div",
      {
        ref: Tn,
        id: `${Tt}-panel`,
        "data-search-panel": !0,
        "data-theme": re,
        "data-search-editing": k ? "" : void 0,
        "aria-hidden": k ? !0 : void 0,
        inert: k ? !0 : void 0,
        onPointerEnter: ti.engage,
        onPointerDown: (s) => {
          s.stopPropagation(), ti.engage();
        },
        onMouseDown: (s) => s.stopPropagation(),
        onClick: (s) => s.stopPropagation(),
        onTransitionEnd: (s) => {
          s.target instanceof Element && s.target.matches("[data-search-group-items]") && st();
        },
        onPointerLeave: () => {
          Xt.current && He(-1, "pointer");
        },
        className: "click-outside-ignore ui-menu rounded-lg shadow-xl z-[200] p-1 flex flex-col select-none min-w-0 overflow-hidden pointer-events-auto",
        style: {
          position: "fixed",
          left: De.left,
          top: De.top,
          width: K ?? (n === "expandable" ? J : Cn || void 0),
          minWidth: B,
          maxHeight: De.maxH,
          visibility: De.ready && !k ? "visible" : "hidden"
        },
        children: [
          /* @__PURE__ */ te(
            "div",
            {
              id: `${Tt}-listbox`,
              role: "listbox",
              "aria-label": d,
              "aria-multiselectable": Ne ? !0 : void 0,
              className: "flex min-h-0 flex-1 flex-col overflow-hidden",
              children: [
                it && /* @__PURE__ */ te("div", { className: "shrink-0 pb-1", children: [
                  rt.map((s, p) => vr(s, p)),
                  be.length > 0 && /* @__PURE__ */ b("div", { className: Oe.separator })
                ] }),
                /* @__PURE__ */ te("div", { "data-search-scroller": !0, className: "overflow-y-auto scrollbar-custom flex flex-col min-h-0", children: [
                  be.length === 0 && /* @__PURE__ */ b("div", { className: "px-3 py-3 text-xs text-zinc-400", "data-search-empty": !0, children: Ze ? Ze({ query: W, close: j }) : /* @__PURE__ */ b(Bt, { children: "Type to search…" }) }),
                  rr.map((s) => {
                    if (s.group) {
                      const A = Nt.has(s.group.group.key), H = s.items || [];
                      return /* @__PURE__ */ te(Vn.Fragment, { children: [
                        oo(s.group, Fe + s.index),
                        rn && /* @__PURE__ */ b(
                          "div",
                          {
                            "data-search-group-items": s.group.group.key,
                            "aria-hidden": !A,
                            className: "motion-reduce:transition-none",
                            style: {
                              display: "grid",
                              gridTemplateRows: A ? "1fr" : "0fr",
                              opacity: A ? 1 : 0,
                              transition: Lt ? "none" : "grid-template-rows 220ms cubic-bezier(0.32, 0.72, 0, 1), opacity 150ms ease"
                            },
                            children: /* @__PURE__ */ b("div", { className: "overflow-hidden flex flex-col", children: H.map((X) => br(X.row, Fe + X.index, !0)) })
                          }
                        ),
                        !rn && H.map((X) => br(X.row, Fe + X.index, !0))
                      ] }, `group:${s.group.group.key}`);
                    }
                    const p = s.row, E = Fe + s.index;
                    return p.kind === "empty" ? co() : p.kind === "action" ? vr(p, E) : p.kind === "item" ? br(p, E) : null;
                  })
                ] }),
                $t.length > 0 && /* @__PURE__ */ te("div", { className: "shrink-0", children: [
                  /* @__PURE__ */ b("div", { className: Oe.separator }),
                  $t.map((s, p) => vr(s, Fe + be.length + p))
                ] }),
                Ne && (T == null ? void 0 : T.footer) !== !1 && /* @__PURE__ */ b(
                  Ac,
                  {
                    count: ce.count,
                    max: T == null ? void 0 : T.max,
                    hiddenCount: (T == null ? void 0 : T.hiddenNote) === !1 ? 0 : ce.hiddenCount,
                    clear: (T == null ? void 0 : T.clear) !== !1,
                    theme: re,
                    onClear: ce.clear,
                    hero: (T == null ? void 0 : T.mode) === "live" ? void 0 : {
                      label: g,
                      onClick: () => {
                        ce.commit(), j();
                      },
                      disabled: ce.count === 0
                    }
                  }
                )
              ]
            }
          ),
          ni && /* @__PURE__ */ b(
            "div",
            {
              "data-search-edit-hint": !0,
              className: "shrink-0 border-t border-[color:var(--ui-border)] px-2 pt-1 pb-0.5 text-[10px] text-[color:var(--ui-text-muted)]",
              children: "Alt+Enter edit · F2 actions"
            }
          ),
          ni && /* @__PURE__ */ b(
            "div",
            {
              ref: ve,
              "data-search-edit-layer": !0,
              className: "pointer-events-none absolute inset-0 z-10",
              style: Be ? { clipPath: `inset(${Be.top}px ${Be.right}px ${Be.bottom}px ${Be.left}px)` } : void 0,
              children: kt.map(({ item: s, action: p }) => {
                const E = ye[s.id];
                return E ? /* @__PURE__ */ b(
                  ks,
                  {
                    itemId: s.id,
                    label: p.label,
                    box: Ve,
                    iconSize: It,
                    tabIndex: Kt ? 0 : -1,
                    buttonRef: (A) => {
                      A ? q.current.set(s.id, A) : q.current.delete(s.id);
                    },
                    style: { position: "absolute", top: E.top, left: E.left, width: Math.max(E.width, Ve), height: Math.max(E.height, Ve) },
                    onActivate: () => h(s.id),
                    onEscape: F,
                    onTab: Z
                  },
                  s.id
                ) : null;
              })
            }
          )
        ]
      }
    ),
    et ?? Rt ?? (vt == null ? void 0 : vt.body) ?? document.body
  ) : null;
  return he ? /* @__PURE__ */ te(Bt, { children: [
    /* @__PURE__ */ b("div", { ref: Qe, "data-search-menu": !0, "data-mode": "hidden", className: "hidden", "aria-hidden": !0 }),
    yr
  ] }) : n === "inline" ? /* @__PURE__ */ te("div", { ref: Qe, "data-search-menu": !0, "data-mode": n, className: "relative inline-flex", style: { width: "100%" }, children: [
    ro,
    yr
  ] }) : /* @__PURE__ */ b(
    zr,
    {
      expanded: me,
      collapsedWidth: I,
      expandedWidth: J,
      rootRef: Qe,
      "data-search-menu": !0,
      "data-mode": n,
      trigger: ut ? ut({ open: L, expanded: me, toggle: je }) : /* @__PURE__ */ b(
        Qn,
        {
          ref: gn,
          type: "button",
          variant: c,
          size: "minimal",
          theme: re === "dark" ? "dark" : "light",
          icon: Qr,
          onClick: je,
          className: `w-full justify-start ${me ? "pointer-events-none" : ""} ${a ?? ""}`,
          tabIndex: me ? -1 : 0,
          "data-search-trigger": !0,
          children: /* @__PURE__ */ b("span", { className: "min-w-0 truncate", children: r })
        }
      ),
      field: /* @__PURE__ */ te(Bt, { children: [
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
function Er(e) {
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
function Ms(e, t, n = "id") {
  const r = e.split(",").map((a) => a.trim()).filter(Boolean), i = e.trimEnd().endsWith(",") ? r : r.slice(0, -1), o = /* @__PURE__ */ new Set(), c = [];
  for (const a of i) {
    const d = kn(a, t, n);
    !d || o.has(d) || (o.add(d), c.push(d));
  }
  return c;
}
function Es(e, t, n, r) {
  const i = t.split(",").map((y) => y.trim());
  if (i.filter(Boolean).length !== n.length)
    return { keys: [], query: Er(e), usable: !1 };
  const c = e.split(",").map((y) => y.trim()), a = e.trimEnd().endsWith(",");
  let d = -1;
  for (let y = 0; y < c.length; y += 1)
    c[y] && (d = y);
  const u = [], l = /* @__PURE__ */ new Set();
  let f = "";
  for (let y = 0; y < c.length; y += 1) {
    const C = c[y];
    if (!C) continue;
    const m = y === d && !a, x = y < i.length && i[y] === C && y < n.length;
    if (m && !x) {
      f = C;
      continue;
    }
    const M = x ? n[y] : r(C);
    M && !l.has(M) && (l.add(M), u.push(M));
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
  badge: C,
  trailing: m,
  anchoredKeys: x,
  anchoredLabel: M = "Element link anchor",
  placeholder: N = "Select…",
  readOnly: O = !1,
  inputReadOnly: G = !1,
  disabled: D = !1,
  autoFocus: U = !1,
  defaultOpen: I = !1,
  selectAllOnOpen: J = !0,
  uppercase: K = !1,
  allowFreeText: B = !0,
  theme: V,
  className: ee = "",
  style: re,
  panelWidth: Ae,
  panelMinWidth: Ge,
  initialQuery: de,
  keepAllRows: Ze = !1,
  maxMenuHeight: se,
  portalTarget: z,
  autoGrow: ne = !1,
  skipComma: fe = !1,
  collapsedWidth: Ye = 140,
  expandedWidth: T = 280,
  createLabel: Ie,
  onCreateItem: Xe,
  onExit: he,
  onEscape: ge,
  onTabExit: et,
  loadItems: ut,
  emptyTitle: pt,
  emptyHint: _,
  sortItems: ie,
  max: ke,
  disabledIds: tt,
  indicator: Ct,
  browse: Pe,
  groupToken: Tt
}) {
  const mt = Hn(), nn = V ?? (mt == null ? void 0 : mt.mode) ?? "light", W = Wt(), _e = R((h) => vn(h, i), [i]), bt = we(() => n.map(_e), [n, _e]), wn = we(() => new Map(n.map((h) => [_e(h), h])), [n, _e]), Ue = R((h) => Xi(h, n, i), [n, i]), L = we(() => new Set([...x ?? []].map((h) => h.toLowerCase())), [x]), [Q, me] = oe(!1), [en, Pt] = oe(""), [Ut, Nt] = oe(() => de ?? ""), [ct, Lt] = oe(Ut), [Vt, pe] = oe(() => [...e]), [Bn, hn] = oe(null), [Xt, qt] = oe(!1), Gt = $(null), He = $(null), Mt = $(null), Qe = $(null), Dt = R((h) => {
    if (Gt.current = h, !ne) return;
    const S = h == null ? void 0 : h.closest(".gdg-pad");
    if (Qe.current = S ?? (h == null ? void 0 : h.closest("[data-picker-field]")) ?? null, S && h) {
      const F = S.getBoundingClientRect().left, Z = h.getBoundingClientRect().left - F;
      h.style.maxWidth = `min(400px, calc(100vw - ${F + 2 * Z + 8}px))`;
    }
  }, [ne]), gn = $(null), Ke = $(null), zt = $(e.join("\0")), Le = $(!1), vt = $(/* @__PURE__ */ new Set()), Rt = $(!1), Oe = $(!1), yt = $(!1), Ht = $(!1), Qt = $(0), Ce = $(""), nt = $([...e]), Ve = e.join("\0"), It = $(!1), At = $(null), Et = $(null), De = $(null), wt = $(""), [Cn, _n] = oe(0), [Kn, sn] = oe(!1), pn = $(n);
  pn.current = n;
  const Tn = $(ct);
  Tn.current = ct;
  const an = !!y && i === "id", be = we(() => /* @__PURE__ */ new Set([
    ...tt ?? [],
    ...n.filter((h) => h.disabled).map((h) => _e(h))
  ]), [tt, n, _e]), rt = R((h, S) => {
    const F = new Set(S), Z = [], j = /* @__PURE__ */ new Set();
    for (const ue of h)
      !ue || j.has(ue) || (j.add(ue), Z.push(ue));
    let ae = ke === void 0 ? 1 / 0 : Math.max(0, ke - Z.filter((ue) => F.has(ue)).length);
    const Te = [];
    for (const ue of Z) {
      if (F.has(ue)) {
        Te.push(ue);
        continue;
      }
      be.has(ue) || ae <= 0 || (ae -= 1, Te.push(ue));
    }
    return Te;
  }, [ke, be]), $t = R((h) => h ? e.includes(h) ? !0 : !(be.has(h) || ke !== void 0 && e.length >= ke) : !1, [e, be, ke]), tn = we(
    () => mi(e, n, i, a, d),
    [e, n, i, a, d]
  ), it = R((h) => {
    if (u) return u([...h], n);
    if (o === "single") return h[0] ? Ue(h[0]) : "";
    const S = h.map(Ue).join(", ");
    return fe ? S : h.length ? `${S}, ` : "";
  }, [u, n, o, Ue, fe]), Fe = R((h) => {
    if (h) {
      It.current = !0;
      const S = Ce.current;
      let F = "";
      if (o === "multiple") {
        if (Et.current === S && De.current)
          F = wt.current.trim();
        else if (S.trim() && !S.trimEnd().endsWith(",")) {
          const j = Er(S), ae = kn(j, pn.current, i);
          nt.current.includes(ae) || (F = j);
        }
      }
      const Z = o === "single" && nt.current[0] ? it([nt.current[0]]) : null;
      At.current = {
        liveQuery: F,
        previousText: S,
        previousSingleDisplay: Z,
        previousSingleQuery: o === "single" ? Tn.current : ""
      };
    } else
      It.current = !1, sn(!1), _n((S) => S + 1);
    h && sn(!0);
  }, [o, i, it]), dt = we(
    () => n.map((h) => `${_e(h)}${h.label}`).join("\0"),
    [n, _e]
  );
  le(() => {
    const h = At.current;
    if (!(!h || It.current || !Q))
      if (o === "multiple") {
        const S = _t(nt.current, bt), F = S.length ? it(S) : "", Z = vs(F, h.liveQuery, fe);
        Z !== Ce.current && (Ce.current = Z, Pt(Z)), Z === Ce.current && (Et.current = Z, De.current = S, wt.current = h.liveQuery), Z !== h.previousText && (At.current = null);
      } else {
        const S = nt.current[0];
        if (!S || h.previousSingleDisplay === null) return;
        const F = it([S]);
        Ce.current === h.previousSingleDisplay && (F !== Ce.current && (Ce.current = F, Pt(F), h.previousSingleQuery.trim() && Lt(F), At.current = null), Et.current = F, De.current = [S], wt.current = "");
      }
  }, [dt, Cn, Q, o, bt, it, fe]), le(() => {
    Q || (pe([...e]), nt.current = [...e], zt.current = Ve);
  }, [Ve, Q]);
  const ft = R(() => {
    if (Q || O || D) return;
    Le.current = !1, At.current = null, Rt.current = !0;
    const h = it(e);
    Ce.current = h, nt.current = [...e], pe([...e]), Pt(h), Et.current = h, De.current = [...e], wt.current = "", Lt(Ut), Nt(""), me(!0);
  }, [Q, O, D, e, it, Ut]);
  lt(() => {
    if (!Q) return;
    const h = Gt.current ?? He.current;
    h && (h.focus(), (h instanceof HTMLInputElement || h instanceof HTMLTextAreaElement) && (o === "single" && J ? h.setSelectionRange(0, h.value.length) : h.setSelectionRange(h.value.length, h.value.length)));
  }, [Q]), lt(() => {
    if (!Ht.current) return;
    Ht.current = !1;
    const h = Gt.current;
    h && (h.focus(), h.setSelectionRange(h.value.length, h.value.length));
  }, [en]), lt(() => {
    if (Q) {
      yt.current = !1;
      return;
    }
    yt.current && (yt.current = !1, c === "morph" && Yi(Mt.current) && Ui(Mt.current, He.current));
  }, [Q, c]), le(() => {
    (I || U) && ft();
  }, []);
  const ht = o === "single" ? ct : Er(en), rn = ut ? Bn ?? [] : n, on = we(
    () => ie ? ie(rn, Vt) : rn,
    [rn, ie, Vt]
  ), Ne = K ? ht.trim().toUpperCase() : ht.trim(), ln = !!Xe && B && !Xt && !!Ne && !$s(Ne, rn, i);
  le(() => {
    if (!ut || !Q) return;
    const h = ht.trim();
    if (!h) {
      hn(null), qt(!1);
      return;
    }
    qt(!0);
    const S = ++Qt.current, F = setTimeout(() => {
      ut(h).then((Z) => {
        Qt.current === S && (hn(Z), qt(!1));
      }).catch(() => {
        Qt.current === S && (hn([]), qt(!1));
      });
    }, 400);
    return () => clearTimeout(F);
  }, [ut, Q, ht]);
  const xn = we(() => {
    const h = on.filter((S) => !S.hidden).map((S) => ({
      id: _e(S),
      label: S.label,
      group: S.group,
      detail: S.detail,
      icon: S.icon,
      disabled: !!S.disabled || !!(tt != null && tt.includes(_e(S))),
      fields: S.fields,
      keywords: S.keywords,
      rowClassName: S.rowClassName,
      rowStyle: S.rowStyle
    }));
    return ln && h.unshift({
      id: Ne,
      label: Ie ? Ie(Ne) : `Add “${Ne}”…`,
      keywords: Ne,
      checkable: !1,
      tone: "create",
      pinned: !0
    }), h;
  }, [on, _e, tt, ln, Ne, Ie]), Jt = R((h) => {
    const S = h.join("\0");
    if (S !== zt.current) {
      if (bn(h, e)) {
        zt.current = S;
        return;
      }
      if (zt.current = S, t(h), Xe)
        for (const F of Ns(h, n, i))
          vt.current.has(F) || (vt.current.add(F), Xe(F));
    }
  }, [e, t, Xe, n, i]), Wn = R((h, S) => {
    !S || !Xe || !B || n.some((F) => _e(F) === h) || vt.current.has(h) || (vt.current.add(h), Xe(h));
  }, [Xe, B, n, _e]), ce = R((h = !0, S = !1) => {
    if (It.current || !Rt.current || (At.current = null, S && c === "morph" && (yt.current = !0), Rt.current = !1, O || D)) return;
    if (Le.current) {
      Le.current = !1;
      return;
    }
    const F = Ce.current, Z = K ? F.toUpperCase() : F, j = new Set(bt), ae = Et.current === F && !!De.current, Te = o === "single" ? (() => {
      if (ae && De.current) {
        const Ft = De.current[0] ?? "";
        return Ft ? !B && !j.has(Ft) || !$t(Ft) ? e : [Ft] : B ? [] : e;
      }
      const ue = Z.trim();
      if (!ue) return B ? [] : e;
      const je = kn(ue, n, i);
      return !B && !j.has(je) || !$t(je) ? e : [je];
    })() : (() => {
      if (ae && De.current) {
        const ue = De.current, je = [...ue], Ft = wt.current.trim();
        if (Ft) {
          const un = kn(Ft, n, i);
          un && je.push(un);
        }
        const Yt = Array.from(new Set(je.filter(Boolean)));
        let cn = _t(Yt, bt);
        if (!B) {
          const un = cn.filter((tr) => j.has(tr));
          if (un.length === 0 && Z.trim() !== "" && Yt.length > 0) return [...e];
          cn = un;
        }
        return rt(cn, ue);
      }
      return rt(
        _t(
          Ts(Z, n, i, e, B),
          bt
        ),
        e
      );
    })();
    Et.current = null, De.current = null, wt.current = "", nt.current = Te, pe(Te), Lt(""), me(!1), Jt(Te), h && !Oe.current && (he == null || he());
  }, [O, D, o, n, i, bt, B, e, Jt, he, c, rt, $t, K]), mn = R((h) => {
    It.current || (me(h), h || ce());
  }, [ce]), g = R(() => {
    if (It.current) return;
    At.current = null, c === "morph" && Q && (yt.current = !0), Le.current = !0, Rt.current = !1;
    const h = it(e);
    Ce.current = h, nt.current = [...e], pe([...e]), Pt(h), Et.current = h, De.current = [...e], wt.current = "", Lt(""), me(!1), ge == null || ge();
  }, [e, it, ge, c, Q]);
  le(() => {
    var Z;
    if (!Q) return;
    const h = ((Z = Mt.current) == null ? void 0 : Z.ownerDocument) ?? document, S = h.defaultView;
    if (!S) return;
    const F = (j) => {
      var ue, je;
      if (j.key !== "Escape" || It.current) return;
      const ae = h.activeElement, Te = j.target;
      (ue = ae == null ? void 0 : ae.closest) != null && ue.call(ae, "[data-search-edit]") || (je = Te == null ? void 0 : Te.closest) != null && je.call(Te, "[data-search-edit]") || (j.preventDefault(), j.stopImmediatePropagation(), g());
    };
    return S.addEventListener("keydown", F, !0), () => S.removeEventListener("keydown", F, !0);
  }, [Q, g]);
  const k = R((h) => {
    At.current = null;
    const S = _t(h, bt), F = it(S);
    nt.current = S, Ce.current = F, Et.current = F, De.current = S, wt.current = "", pe(S), Ht.current = !0, Pt(F);
  }, [bt, it]), w = R((h) => {
    if (It.current) return;
    At.current = null;
    const S = h.id;
    c === "morph" && (yt.current = !0), Rt.current = !1;
    const F = Ue(S);
    nt.current = [S], Ce.current = F, Et.current = F, De.current = [S], wt.current = "", pe([S]), Pt(F), Lt(""), me(!1), Jt([S]), Oe.current || he == null || he();
  }, [Ue, Jt, he, c]), v = (h) => {
    var S, F, Z, j, ae, Te;
    if (!It.current) {
      if (h.key === "Escape") {
        h.preventDefault(), g();
        return;
      }
      if (h.key === "Tab") {
        if (et) {
          if (h.preventDefault(), o === "single" && Q) {
            Oe.current = !0;
            const ue = (S = Ke.current) == null ? void 0 : S.activateHighlighted();
            if (Oe.current = !1, ue) {
              et(Gt.current ?? void 0);
              return;
            }
          }
          Q && ce(!1, !0), et(Gt.current ?? void 0);
          return;
        }
        if (o === "single" && Q) {
          Oe.current = !0;
          const ue = (F = Ke.current) == null ? void 0 : F.activateHighlighted();
          if (Oe.current = !1, ue) {
            he == null || he();
            return;
          }
        }
        Q && ce(!1, !0), he == null || he();
        return;
      }
      if (an && h.key === "F2" && Q) {
        h.preventDefault(), h.stopPropagation(), (Z = Ke.current) == null || Z.focusEditHighlighted();
        return;
      }
      if (an && h.key === "Enter" && h.altKey) {
        if (Ln(h)) {
          h.preventDefault();
          return;
        }
        if (Q) {
          h.preventDefault(), h.stopPropagation(), (j = Ke.current) == null || j.editHighlighted();
          return;
        }
      }
      if (h.key === "ArrowDown" || h.key === "ArrowUp") {
        if (h.preventDefault(), !Q) {
          ft();
          return;
        }
        (ae = Ke.current) == null || ae.moveHighlight(h.key === "ArrowDown" ? 1 : -1);
        return;
      }
      if (h.key === "Enter") {
        if (h.preventDefault(), h.stopPropagation(), Ln(h) || Q && ((Te = Ke.current) != null && Te.activateHighlighted())) return;
        ce(!0, !0);
        return;
      }
    }
  }, P = (h) => {
    var Z, j;
    if (It.current) return;
    At.current = null;
    const S = h.target.value, F = Ce.current;
    if (o === "multiple" && De.current && Et.current === F) {
      const ae = De.current, Te = it(ae), ue = K ? Te.toUpperCase() : Te, je = K ? S.toUpperCase() : S, Ft = Es(je, ue, ae, (Yt) => kn(Yt, n, i));
      if (Ft.usable) {
        const Yt = rt(Ft.keys, ae);
        Ce.current = S, Pt(S), Et.current = S, De.current = Yt, wt.current = Ft.query, Q || (Rt.current = !0, Le.current = !1, me(!0)), bn(Yt, nt.current) || (nt.current = Yt, pe(Yt), (Z = Ke.current) == null || Z.setSelection(Yt));
        return;
      }
    }
    if (Et.current = null, De.current = null, wt.current = "", Ce.current = S, Pt(S), o === "single" && Lt(S), Q || (Rt.current = !0, Le.current = !1, me(!0)), o === "multiple") {
      const ae = rt(
        _t(Ms(K ? S.toUpperCase() : S, n, i), bt),
        e
      );
      nt.current = ae, pe(ae), (j = Ke.current) == null || j.setSelection(ae);
    }
  }, Y = (h) => {
    var F, Z;
    if (It.current) return;
    const S = h == null ? void 0 : h.relatedTarget;
    if (!((F = S == null ? void 0 : S.closest) != null && F.call(S, "[data-search-edit]") || (Z = S == null ? void 0 : S.closest) != null && Z.call(S, "[data-search-edit-layer]")) && Rt.current) {
      if (Le.current) {
        Le.current = !1;
        return;
      }
      ce();
    }
  }, q = R((h) => {
    const S = Gt.current ?? He.current, F = S ? Hr(S) : { next: [], prev: [] }, Z = () => {
      var ae;
      if (o === "single" && Q) {
        Oe.current = !0;
        const Te = (ae = Ke.current) == null ? void 0 : ae.activateHighlighted();
        return Oe.current = !1, !!Te;
      }
      return !1;
    };
    if (et) {
      if (Z()) {
        et(S ?? void 0);
        return;
      }
      Q && ce(!1, !0), et(S ?? void 0);
      return;
    }
    if (Z()) {
      he == null || he();
      const ae = h ? F.prev[0] : F.next[0];
      ae == null || ae.focus();
      return;
    }
    Q && ce(!1, !0), he == null || he();
    const j = h ? F.prev[0] : F.next[0];
    j == null || j.focus();
  }, [o, Q, et, ce, he]), ve = R((h, S) => {
    const F = wn.get(h.id);
    if (!F)
      return /* @__PURE__ */ te(Bt, { children: [
        /* @__PURE__ */ b(Ir, { className: "h-3.5 w-3.5 shrink-0" }),
        /* @__PURE__ */ b("span", { className: "flex-1 truncate", children: h.label })
      ] });
    const Z = !!x && (i === "label" ? L.has(F.label.toLowerCase()) : x.has(_e(F))), j = (C == null ? void 0 : C(F)) ?? F.badge ?? null;
    return /* @__PURE__ */ te(Bt, { children: [
      f ? /* @__PURE__ */ b(Bt, { children: f(F, S.checked) }) : /* @__PURE__ */ te(Bt, { children: [
        F.icon && /* @__PURE__ */ b("span", { className: "shrink-0 [&>svg]:h-3.5 [&>svg]:w-3.5", children: F.icon }),
        /* @__PURE__ */ b("span", { className: "flex-1 truncate", children: F.label }),
        j && /* @__PURE__ */ b("span", { className: "shrink-0 text-[10px] text-[color:var(--ui-text-faint)]", children: j }),
        m == null ? void 0 : m(F)
      ] }),
      Z && /* @__PURE__ */ b("span", { className: "shrink-0 inline-flex", title: M, "aria-label": M, children: /* @__PURE__ */ b(vo, { className: "h-3.5 w-3.5 text-amber-500" }) })
    ] });
  }, [wn, x, L, i, _e, C, f, m, M]), ye = /* @__PURE__ */ b(
    Ss,
    {
      ref: Ke,
      mode: "inline",
      hideTrigger: !0,
      open: Q,
      onOpenChange: mn,
      anchorRef: c === "morph" ? gn : ne ? Qe : Mt,
      items: xn,
      groups: r,
      query: ht,
      onSelect: w,
      closeOnSelect: o === "single",
      selectedId: o === "single" && Vt[0] !== void 0 ? kn(Vt[0], n, i) : void 0,
      multiple: o === "multiple" ? {
        selectedIds: Vt,
        mode: "live",
        onDraftChange: k,
        onToggle: Wn,
        onCommit: As,
        max: ke,
        disabledIds: tt,
        indicator: Ct,
        groupToken: Tt
      } : void 0,
      openOnFocus: !1,
      autoFocus: !1,
      highlightOnOpen: o === "single",
      browseAll: r.length === 0,
      browseExpanded: r.length > 0 && (Pe ?? "open") === "open",
      expandableGroups: r.length > 0 && Pe === "accordion",
      groupExpandMode: "single",
      renderItem: ve,
      editRecord: an ? (h) => {
        const S = wn.get(h.id);
        return S ? y(S) : void 0;
      } : void 0,
      onEditPendingChange: Fe,
      onEditExitTab: q,
      emptyTitle: Xt ? "Searching…" : pt,
      emptyHint: Xt ? "Fetching matching records." : _,
      theme: nn,
      panelWidth: Ae,
      panelMinWidth: Ge,
      keepAllRows: Ze,
      maxMenuHeight: se,
      portalTarget: z
    }
  ), $e = c === "chip", Be = c === "wrap", jt = !$e && !Be && ne, ze = !Q && !tn, xt = Q ? en : tn, We = {
    ref: Dt,
    /* Chip: the INPUT holds the committed keys (cast reads "1") while the
       overlay renders the resolved face ("1. GEORGE") — the old
       EntityDropdown's transparent-input contract. */
    value: Q ? en : $e ? e.join(", ") : tn,
    disabled: D,
    readOnly: G,
    placeholder: "",
    onFocus: ft,
    onClick: ft,
    onChange: P,
    onBlur: Y,
    onKeyDown: v,
    autoComplete: "off",
    spellCheck: !1,
    ...an ? { "aria-keyshortcuts": "Alt+Enter F2" } : {}
  }, gt = xe(5, 7, W), kt = xe(9, 12, W), st = xe(12, 14, W);
  if (c === "button") {
    const h = (j) => v(j), S = Q ? Vt : e, F = mi(S, n, i, a, d), Z = !F;
    return /* @__PURE__ */ te(
      "div",
      {
        ref: Mt,
        "data-picker-field": !0,
        className: `relative ${ee}`,
        style: re,
        onMouseDown: (j) => j.stopPropagation(),
        onContextMenu: (j) => {
          j.preventDefault(), j.stopPropagation();
        },
        children: [
          l ? /* @__PURE__ */ b("span", { className: "pointer-events-none flex w-full min-w-0 items-center", children: l({ values: [...S], items: n, display: F, open: Q, toggle: ft }) }) : /* @__PURE__ */ te(
            Qn,
            {
              ref: He,
              variant: "outline",
              theme: nn === "dark" ? "dark" : "light",
              disabled: D,
              onClick: O ? void 0 : () => Q ? ce() : ft(),
              onKeyDown: h,
              "data-search-trigger": !0,
              "data-state": Q ? "open" : "closed",
              "aria-haspopup": "listbox",
              "aria-expanded": Q && !Kn,
              className: "w-full justify-between gap-2",
              children: [
                a === "chips" && S.length > 0 ? /* @__PURE__ */ b("span", { className: "flex min-w-0 flex-1 flex-wrap items-center gap-1 overflow-hidden", children: S.map((j) => /* @__PURE__ */ b(
                  "span",
                  {
                    className: "inline-flex items-center rounded border border-[color:var(--ui-border)] bg-[var(--ui-card-bg)] px-1.5 py-0.5 text-[10px] text-[color:var(--ui-text)]",
                    children: Ue(j)
                  },
                  j
                )) }) : /* @__PURE__ */ b("span", { className: `min-w-0 flex-1 truncate text-left ${Z ? "italic text-[color:var(--ui-text-faint)]" : ""}`, children: F || N }),
                /* @__PURE__ */ b(Yn, { className: "h-3 w-3 shrink-0 text-[color:var(--ui-text-faint)]" })
              ]
            }
          ),
          ye
        ]
      }
    );
  }
  if (c === "morph")
    return /* @__PURE__ */ b(
      zr,
      {
        expanded: Q,
        collapsedWidth: Ye,
        expandedWidth: T,
        rootRef: Mt,
        "data-picker-field": !0,
        className: ee,
        style: re,
        trigger: l ? l({ values: [...e], items: n, display: tn, open: Q, toggle: ft }) : (
          /* The collapsed face IS the chip: one trigger recipe for both
             faces, so a morph picker matches every other value field. */
          /* @__PURE__ */ te(
            "button",
            {
              type: "button",
              disabled: D,
              tabIndex: Q ? -1 : 0,
              onClick: ft,
              className: "ui-press flex w-full cursor-pointer select-none items-center justify-between gap-2 rounded-[var(--ui-radius-btn)] border border-[color:var(--ui-border-strong)] bg-[var(--ui-panel-bg)] text-left outline-none transition-colors hover:border-[color:var(--ui-input-focus-border)] disabled:cursor-default disabled:opacity-50",
              style: { padding: `${gt}px ${kt}px`, fontSize: st },
              children: [
                /* @__PURE__ */ b("span", { className: `min-w-0 flex-1 truncate ${ze ? "italic text-[color:var(--ui-text-muted)]" : ""}`, children: tn || N }),
                /* @__PURE__ */ b(Yn, { className: "pointer-events-none h-3 w-3 shrink-0 text-[color:var(--ui-text-faint)]" })
              ]
            }
          )
        ),
        field: /* @__PURE__ */ te("div", { ref: gn, className: "relative h-full", children: [
          /* @__PURE__ */ b(
            "input",
            {
              ...We,
              tabIndex: Q ? 0 : -1,
              className: `${lr("sm")} h-full w-full`
            }
          ),
          ye
        ] })
      }
    );
  const Je = $e ? xe(5, 7, W) : 0, Ot = $e ? xe(9, 12, W) : 0;
  return O ? /* @__PURE__ */ b(
    "div",
    {
      ref: Mt,
      "data-picker-field": !0,
      className: `relative ${$e ? "flex w-full items-center gap-1.5 rounded border border-[color:var(--ui-border-strong)] bg-[var(--ui-panel-bg)] text-left" : Be ? "min-h-[1lh] w-full pb-[1lh]" : "h-[1lh] w-full"} ${ee}`,
      style: $e ? { padding: `${Je}px ${Ot}px`, fontSize: xe(12, 14, W), ...re } : re,
      children: /* @__PURE__ */ b(
        "input",
        {
          readOnly: !0,
          tabIndex: -1,
          value: tn,
          className: $e ? "w-full min-w-0 bg-transparent outline-none" : "absolute inset-0 h-full w-full bg-transparent text-inherit outline-none",
          style: { color: "inherit", caretColor: "transparent" }
        }
      )
    }
  ) : /* @__PURE__ */ te(
    "div",
    {
      ref: Mt,
      "data-picker-field": !0,
      className: `relative ${$e ? "ui-press flex w-full items-center gap-1.5 rounded-[var(--ui-radius-btn)] border border-[color:var(--ui-border-strong)] bg-[var(--ui-panel-bg)] text-left outline-none focus-within:border-[color:var(--ui-input-focus-border)]" : Be ? "flex min-h-[1lh] w-full" : jt ? "w-max max-w-[400px] min-w-[72px]" : "h-[1lh] w-full"} ${ee}`,
      style: $e ? { padding: `${Je}px ${Ot}px`, fontSize: st, ...re } : re,
      onMouseDown: (h) => h.stopPropagation(),
      onContextMenu: (h) => {
        h.preventDefault(), h.stopPropagation();
      },
      onAuxClick: ft,
      children: [
        $e && l ? /* @__PURE__ */ b("span", { className: "pointer-events-none flex min-w-0 flex-1 items-center", children: l({ values: [...e], items: n, display: tn, open: Q, toggle: ft }) }) : Be ? (
          /* Wrapped cell editor (RM-454): the visible text, hidden sizing mirror
             and transparent textarea share ONE grid cell / content box, font,
             line-height, padding and wrapping. The old absolute textarea used the
             root's padding box with default textarea metrics, so the painted
             text and caret sat in different boxes and clicked lines missed. */
          /* @__PURE__ */ te("span", { className: "relative grid min-h-[1lh] w-full flex-1 ui-touch-editable leading-relaxed", children: [
            /* @__PURE__ */ b("span", { "aria-hidden": "true", className: "invisible col-start-1 row-start-1 block whitespace-pre-wrap break-words pb-[1lh]", children: `${xt || N}​` }),
            /* @__PURE__ */ b(
              "span",
              {
                className: `pointer-events-none col-start-1 row-start-1 block whitespace-pre-wrap break-words pb-[1lh] ${ze ? "italic text-[color:var(--ui-text-muted)]" : ""}`,
                children: xt || N
              }
            ),
            /* @__PURE__ */ b(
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
        ) : jt ? /* @__PURE__ */ b(
          "input",
          {
            ...We,
            placeholder: N,
            className: "block min-w-[72px] max-w-[400px] bg-transparent outline-none ui-touch-editable",
            style: { fieldSizing: "content", width: "auto", caretColor: "#2563eb" }
          }
        ) : /* @__PURE__ */ te(Bt, { children: [
          a === "chips" && !Q ? /* @__PURE__ */ te("span", { className: "flex min-w-0 flex-1 flex-wrap items-center gap-1", children: [
            e.map((h) => /* @__PURE__ */ b(
              "span",
              {
                className: "inline-flex items-center rounded border border-[color:var(--ui-border)] bg-[var(--ui-card-bg)] px-1.5 py-0.5 text-[10px] text-[color:var(--ui-text)]",
                children: Ue(h)
              },
              h
            )),
            e.length === 0 && /* @__PURE__ */ b("span", { className: "italic text-[color:var(--ui-text-muted)]", children: N })
          ] }) : /* @__PURE__ */ b(
            "span",
            {
              className: `pointer-events-none text-left ui-touch-editable ${$e ? "min-w-0 flex-1 truncate" : "absolute inset-y-0 inset-x-0 flex items-center truncate whitespace-nowrap"} ${ze ? "italic text-[color:var(--ui-text-muted)]" : ""}`,
              children: xt || N
            }
          ),
          /* @__PURE__ */ b(
            "input",
            {
              ...We,
              className: "absolute inset-0 h-full w-full bg-transparent text-transparent outline-none ui-touch-editable",
              style: $e ? { caretColor: "#2563eb", color: "transparent", paddingLeft: Ot, paddingRight: Ot + 16 } : { caretColor: "#2563eb", color: "transparent" }
            }
          )
        ] }),
        $e && /* @__PURE__ */ b(Yn, { className: "pointer-events-none h-3 w-3 shrink-0 text-[color:var(--ui-text-faint)]" }),
        ye
      ]
    }
  );
}
function Ds(e) {
  const t = /* @__PURE__ */ new Map(), n = /* @__PURE__ */ new Map();
  let r = 0;
  const i = (o) => {
    let c = t.get(o);
    c || (c = { current: null }, t.set(o, c));
    let a = n.get(o);
    return a || (a = (d) => {
      const { value: u, onChange: l, onFinishedEditing: f, isHighlighted: y, validatedSelection: C, initialValue: m } = d, x = c.current, { cfg: M, align: N, activation: O, selectAllOnOpen: G, portal: D } = x, U = $(u), I = $(!1), J = $(null), K = (u == null ? void 0 : u.kind) === St.Custom ? u.data : void 0, B = (K == null ? void 0 : K.kind) === "kit-action-field", V = String(B ? (K == null ? void 0 : K.value) ?? "" : (u == null ? void 0 : u.data) ?? ""), ee = (z) => {
        var Ye, T, Ie;
        const ne = ((Ye = U.current) == null ? void 0 : Ye.kind) === St.Custom && ((T = U.current.data) == null ? void 0 : T.kind) === "kit-action-field" ? U.current : (u == null ? void 0 : u.kind) === St.Custom && ((Ie = u.data) == null ? void 0 : Ie.kind) === "kit-action-field" ? u : null, fe = ne ? { ...ne, copyData: z, data: { ...ne.data, value: z, displayValue: z } } : { kind: St.Text, data: z, displayData: z, allowOverlay: !0 };
        U.current = fe, l(fe);
      }, re = () => f(U.current), Ae = () => f(U.current, [1, 0]), Ge = () => f(void 0, [0, 0]);
      if (le(() => {
        if (O < 0) return;
        B && m !== void 0 && ee(m);
        const z = J.current;
        z && (z.focus(), G ? z.select() : z.setSelectionRange(z.value.length, z.value.length));
      }, [O]), M === null)
        return /* @__PURE__ */ b(
          go,
          {
            style: N ? { textAlign: N } : void 0,
            highlight: y,
            autoFocus: (u == null ? void 0 : u.readonly) !== !0,
            disabled: (u == null ? void 0 : u.readonly) === !0,
            altNewline: !0,
            value: V,
            validatedSelection: C,
            onChange: (z) => ee(z.target.value)
          }
        );
      if (M.kind === "text") {
        const z = (ne) => ee(M.uppercase ? ne.toUpperCase() : ne);
        return /* @__PURE__ */ b(
          "input",
          {
            ref: J,
            className: "ui-input",
            value: V,
            style: {
              width: "100%",
              height: "100%",
              border: "none",
              borderRadius: 0,
              background: "transparent",
              textAlign: M.align ?? N,
              outline: "none"
            },
            placeholder: M.placeholder,
            onChange: (ne) => z(ne.target.value),
            onKeyDown: (ne) => {
              if (ne.key === "Enter" && !ne.shiftKey) {
                ne.preventDefault(), ne.stopPropagation();
                const fe = U.current;
                window.setTimeout(() => f(fe), 0);
              }
            }
          }
        );
      }
      const de = (u == null ? void 0 : u.kind) === St.Custom ? u.data : void 0, Ze = M.seedValue ?? (de ? de.seedValue ?? de.value ?? "" : (u == null ? void 0 : u.data) ?? ""), se = (z) => {
        I.current = !0, ee(z[0] ?? "");
      };
      return /* @__PURE__ */ b("div", { style: { width: "100%", height: "100%" }, onKeyDown: (z) => z.stopPropagation(), children: /* @__PURE__ */ b(
        Ls,
        {
          appearance: "inline",
          mode: "single",
          values: Ze ? [Ze] : [],
          items: M.items,
          groups: M.groups,
          resolveBy: M.resolveBy ?? "id",
          onChange: se,
          onExit: () => {
            I.current ? re() : Ge();
          },
          onTabExit: () => Ae(),
          onEscape: () => {
            I.current = !1, Ge();
          },
          placeholder: M.placeholder,
          style: { height: "100%" },
          defaultOpen: !0,
          autoFocus: !0,
          initialQuery: m,
          selectAllOnOpen: G,
          browse: M.browse,
          panelMinWidth: M.panelMinWidth,
          createLabel: M.createLabel,
          onCreateItem: M.onCreateItem,
          portalTarget: D,
          allowFreeText: !1
        }
      ) });
    }, n.set(o, a)), { Editor: a, box: c };
  };
  return (o) => {
    var Ae;
    const c = e();
    if (!c) return;
    const { readOnlyRef: a, columns: d, getValue: u, editors: l, getEditor: f, portalRef: y } = c, C = c.columnOffset ?? 0;
    if (a.current) return;
    const m = o == null ? void 0 : o.location, x = (o == null ? void 0 : o.kind) === St.Custom ? (Ae = o.data) == null ? void 0 : Ae.kind : void 0, M = x === "kit-picker", N = x === "kit-action-field";
    if (!m || o.kind !== St.Text && !M && !N || o.readonly === !0) return;
    const [O, G] = m, D = d[O - C];
    if (!D) return;
    const U = D.key;
    let I = f ? f(G, U) : l == null ? void 0 : l[U];
    (I == null ? void 0 : I.kind) === "text" && I.align === void 0 && D.align && (I = { ...I, align: D.align });
    const J = !I && (D.align === "center" || D.align === "right");
    if (!I && !J && !N) return;
    const K = String(u(G, U) ?? ""), B = String(M ? o.data.seedValue ?? o.data.value ?? "" : o.data ?? ""), V = K === B, { Editor: ee, box: re } = i(U);
    return re.current = {
      cfg: I ?? null,
      align: D.align,
      activation: ++r,
      selectAllOnOpen: V,
      portal: y.current
    }, !I || I.kind === "text" ? { editor: ee } : { editor: ee, disablePadding: !0, styleOverride: { overflow: "visible" } };
  };
}
function Rs() {
  const e = _r(), t = $(!1);
  return le(() => {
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
  autoFocus: C = !1,
  onExpandedChange: m,
  stretch: x = !1,
  actions: M,
  leadingIcon: N,
  showClear: O = !0,
  onSubmit: G,
  onCancel: D,
  cancelOnEscape: U = !1,
  cancelOnOutside: I = !1,
  className: J = "",
  "aria-label": K
}) {
  const [B, V] = oe(C), ee = $(B);
  ee.current = B;
  const re = $(null), Ae = $(null), Ge = $(null), de = Pr(), Ze = Wt(), se = xe(9, 13, Ze), z = R((_) => {
    ee.current !== _ && (ee.current = _, V(_), m == null || m(_));
  }, [m]), ne = R((_ = !1) => {
    var ie;
    z(!1), (ie = Ae.current) == null || ie.blur(), _ && requestAnimationFrame(() => {
      var ke;
      return (ke = Ge.current) == null ? void 0 : ke.focus();
    });
  }, [z]), fe = R(() => {
    const _ = Ae.current;
    if (!_) return;
    _.focus({ preventScroll: !0 });
    const ie = _.value.length;
    _.setSelectionRange(ie, ie);
  }, []), Ye = R(() => {
    ee.current || To(() => z(!0)), fe();
  }, [z, fe]);
  le(() => {
    C && !ee.current && z(!0);
  }, [C, z]), lt(() => {
    C && B && fe();
  }, [C, B, fe]), le(() => {
    var ke;
    if (!B) return;
    const _ = ((ke = re.current) == null ? void 0 : ke.ownerDocument) ?? document, ie = (tt) => {
      var Pe;
      const Ct = tt.target;
      Ct && ((Pe = re.current) != null && Pe.contains(Ct) || (I && (D == null || D()), ne()));
    };
    return _.addEventListener("pointerdown", ie, !0), () => _.removeEventListener("pointerdown", ie, !0);
  }, [B, ne, I, D]);
  const T = R((_) => {
    var ke;
    if (!B) return;
    const ie = _.relatedTarget;
    ie && ((ke = re.current) != null && ke.contains(ie)) || (I && (D == null || D()), ne());
  }, [B, ne, I, D]), Ie = R((_) => {
    if (_.key === "Enter") {
      if (_.preventDefault(), Ln(_)) return;
      G == null || G(e), ne(!0);
      return;
    }
    _.key === "Escape" && (_.preventDefault(), _.stopPropagation(), U ? D == null || D() : t(""), ne(!0));
  }, [t, ne, U, D, G, e]), Xe = r === void 0 ? /* @__PURE__ */ b(Tr, { className: "w-3.5 h-3.5" }) : r, he = N === void 0 ? Xe : N, ut = 8 + (((M == null ? void 0 : M.length) || 0) + (O && e ? 1 : 0)) * (de.box + 2), pt = (_) => /* @__PURE__ */ b(
    "span",
    {
      style: { width: de.icon, height: de.icon },
      className: "flex items-center justify-center [&>svg]:w-full [&>svg]:h-full",
      children: _
    }
  );
  return /* @__PURE__ */ b(
    zr,
    {
      expanded: B,
      collapsedWidth: o,
      expandedWidth: c,
      rootRef: re,
      shrink: !0,
      stretch: x,
      "data-morph-search": !0,
      "data-theme": f,
      "data-expanded": B ? "true" : "false",
      className: J,
      onBlur: T,
      trigger: /* @__PURE__ */ b(
        Qn,
        {
          ref: Ge,
          type: "button",
          variant: a,
          size: "minimal",
          theme: f,
          icon: Xe,
          collapse: d,
          iconWithLabel: u,
          revealOnHover: l,
          active: y,
          keepLabelOnActive: !0,
          onClick: Ye,
          className: `${d ? "w-auto" : "w-full"} ${x ? "justify-center" : "justify-start"} ${B ? "pointer-events-none" : ""}`,
          tabIndex: B ? -1 : 0,
          "aria-expanded": B,
          "aria-label": K || n,
          "data-morph-search-trigger": !0,
          children: /* @__PURE__ */ b("span", { className: `min-w-0 ${d ? "" : "truncate"}`, children: n })
        }
      ),
      field: /* @__PURE__ */ te(Bt, { children: [
        he && /* @__PURE__ */ b(
          "span",
          {
            className: "ui-icon absolute top-1/2 -translate-y-1/2 pointer-events-none",
            style: { left: se, width: de.icon, height: de.icon },
            children: pt(he)
          }
        ),
        /* @__PURE__ */ b(
          "input",
          {
            ref: Ae,
            value: e,
            onChange: (_) => t(_.target.value),
            onKeyDown: Ie,
            placeholder: i,
            "aria-label": K || i,
            tabIndex: B ? 0 : -1,
            "data-morph-search-input": !0,
            style: { paddingLeft: he ? se + de.icon + 6 : 10, paddingRight: ut },
            className: `${lr("sm")} w-full`
          }
        ),
        /* @__PURE__ */ te("span", { className: "absolute right-1 top-1/2 -translate-y-1/2 flex items-center gap-0.5", children: [
          M == null ? void 0 : M.map((_) => /* @__PURE__ */ b(
            "button",
            {
              type: "button",
              "aria-label": _.label,
              title: _.label,
              tabIndex: B ? 0 : -1,
              onMouseDown: (ie) => ie.preventDefault(),
              onClick: () => {
                _.onClick(e, { close: () => ne(!0) }), _.keepOpen || ne(!0);
              },
              style: { width: de.box, height: de.box },
              className: "flex items-center justify-center rounded text-zinc-400 hover:text-zinc-700",
              "data-morph-search-action": _.key,
              children: pt(_.icon)
            },
            _.key
          )),
          O && e && /* @__PURE__ */ b(
            "button",
            {
              type: "button",
              "aria-label": "Clear",
              tabIndex: B ? 0 : -1,
              onClick: () => {
                var _;
                t(""), (_ = Ae.current) == null || _.focus({ preventScroll: !0 });
              },
              style: { width: de.box, height: de.box },
              className: "flex items-center justify-center rounded text-zinc-400 hover:text-zinc-700",
              "data-morph-search-clear": !0,
              children: /* @__PURE__ */ b(Rr, { size: de.icon })
            }
          )
        ] })
      ] })
    }
  );
}
function Is({
  triggerLabel: e,
  triggerIcon: t = /* @__PURE__ */ b(Ir, { className: "w-3.5 h-3.5" }),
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
  ...C
}) {
  const m = (N) => {
    i == null || i(N), c && d("");
  }, x = () => {
    o == null || o(), a && d("");
  }, M = [
    ...r,
    ...i ? [{
      key: "submit",
      label: "Submit",
      icon: /* @__PURE__ */ b(Dr, { className: "w-3.5 h-3.5" }),
      onClick: m
    }] : [],
    ...o ? [{
      key: "cancel",
      label: "Cancel",
      icon: /* @__PURE__ */ b(Rr, { className: "w-3.5 h-3.5" }),
      onClick: x
    }] : []
  ];
  return /* @__PURE__ */ b(
    Qi,
    {
      ...C,
      value: u,
      onChange: d,
      triggerLabel: e,
      triggerIcon: t,
      triggerCollapse: f,
      iconWithLabel: y,
      leadingIcon: n,
      actions: M,
      showClear: !1,
      variant: l,
      onSubmit: i ? m : void 0,
      onCancel: o ? x : void 0,
      cancelOnEscape: !!o,
      cancelOnOutside: !!o
    }
  );
}
function On(e) {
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
  const i = On(n), o = r.variant ?? "subtle", a = Math.max(14, t.height - 4 * 2), d = t.y + (t.height - a) / 2, u = t.x + 4, l = t.width - 8;
  if (l <= 0) return;
  let f = null, y = null, C = n.textDark;
  o === "primary" ? (f = n.accentColor, C = n.accentFg) : o === "outline" ? y = n.borderColor : o === "danger" ? (C = i ? "#fca5a5" : "#b91c1c", y = i ? "rgba(248, 113, 113, 0.4)" : "rgba(220, 38, 38, 0.35)") : f = n.bgBubble, e.save(), e.globalAlpha = r.disabled ? 0.45 : 1, Ji(e, u, d, l, a, 6), f && (e.fillStyle = f, e.fill()), r.hoverAmount > 0 && !r.disabled && (e.fillStyle = o === "primary" ? "rgba(255,255,255,0.14)" : "rgba(0,0,0,0.06)", e.globalAlpha *= Math.min(1, r.hoverAmount), e.fill()), r.highlighted && !r.disabled && (e.strokeStyle = n.accentColor, e.globalAlpha = 0.55, e.lineWidth = 1.5, e.stroke(), e.globalAlpha = 1), y && (e.strokeStyle = y, e.lineWidth = 1, e.stroke());
  const m = Math.max(10, Math.min(12, a - 8));
  e.font = `600 ${m}px ${n.fontFamily}`, e.textBaseline = "middle";
  const x = Math.min(14, a - 6), M = 5, O = e.measureText(r.label).width + (r.icon ? x + M : 0);
  let G = u + Math.max(6, (l - O) / 2);
  const D = d + a / 2;
  r.icon && (Zn(e, r.icon, G, D - x / 2, x, C), G += x + M), e.fillStyle = C, e.textAlign = "left", e.fillText(r.label, G, D), e.restore();
}
const Fs = ({ value: e, onFinishedEditing: t }) => {
  const n = e == null ? void 0 : e.data, r = Hn(), [i, o] = oe((n == null ? void 0 : n.value) ?? "");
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
  return /* @__PURE__ */ b("div", { style: { width: "100%", height: "100%", display: "flex", alignItems: "center" }, children: n.mode === "search" ? /* @__PURE__ */ b(Qi, { ...a, onSubmit: (d) => c(d), expandedWidth: 260 }) : /* @__PURE__ */ b(Is, { ...a, variant: n.variant === "danger" ? "outline" : n.variant ?? "primary", triggerIcon: void 0, clearOnSubmit: !1, onSubmit: (d) => c(d) }) });
};
function Bs(e, t) {
  return {
    kind: St.Custom,
    isMatch: (n) => {
      var r;
      return ((r = n.data) == null ? void 0 : r.kind) === e;
    },
    draw: t,
    needsHover: !0
  };
}
const _s = {
  kind: St.Custom,
  isMatch: (e) => {
    var t;
    return ((t = e.data) == null ? void 0 : t.kind) === "kit-badge";
  },
  draw: ({ ctx: e, rect: t, theme: n }, r) => {
    const i = r.data.tone ?? "neutral", o = On(n) ? Hs[i] : Ps[i], c = Math.max(10, Math.min(11, t.height - 10));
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
function Pn(e, t, n) {
  if (n === "full") return e >= 0 && e <= t;
  if (!Number.isFinite(e) || t <= 0) return !1;
  const r = t - Math.max(0, n);
  return e >= r && e <= t;
}
function An(e) {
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
  return An(e) ? e.data.value : void 0;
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
function Fn(e, t) {
  return `${t ?? ""}#${e}`;
}
function xi(e, t) {
  Sn.set(Fn(e[1], t), performance.now());
}
function fr(e, t, n, r) {
  const i = Fn(e, t), o = Sn.get(i);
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
  kind: St.Custom,
  isMatch: eo,
  needsHover: !0,
  needsHoverPosition: !0,
  draw: (e, t) => {
    var N;
    const { ctx: n, rect: r, theme: i, hoverX: o } = e, c = t.data, a = On(i), d = jr(r, Sr), u = Math.max(0, r.width - d.width), l = o !== void 0 && Pn(o, r.width, Sr), f = i.glideHoverMode !== "none", y = l && f, C = fr(e.row, c.label, e.frameTime, e.requestAnimationFrame);
    if (u > 0) {
      n.save(), n.beginPath(), n.rect(r.x, r.y, u, r.height), n.clip();
      const O = c.value || c.placeholder || "";
      Ei(
        {
          ...e,
          rect: { ...r, width: u },
          // A placeholder is the grid's faint text, not the value colour.
          theme: c.value ? i : { ...i, textDark: i.textLight }
        },
        O,
        t.contentAlign
      ), n.restore();
    }
    y && er(n, d, c.hoverBg ?? hr("neutral", i, a)), pr(n, d, a, C);
    const m = Math.max(10, Math.min(14, r.height - 14)), x = d.x + d.width / 2, M = r.y + r.height / 2;
    n.save(), n.translate(x, M), n.rotate(Math.PI / 2), Zn(n, "chevron", -m / 2, -m / 2, m, y ? i.textDark : i.textMedium), n.restore(), o !== void 0 && ((N = e.overrideCursor) == null || N.call(e, l ? "pointer" : "default"));
  },
  onClick: ({ cell: e, posX: t, bounds: n, preventDefault: r, location: i }) => {
    var o, c;
    Pn(t, n.width, Sr) && (Sn.set(Fn(i[1], e.data.label), performance.now()), (c = (o = e.data).onOpen) == null || c.call(o), r());
  }
}, Xs = {
  kind: St.Custom,
  isMatch: $r,
  needsHover: !0,
  needsHoverPosition: !0,
  draw: (e, t) => {
    var M;
    const { ctx: n, rect: r, theme: i, hoverX: o } = e, c = t.data, a = On(i), d = c.lane ?? "full", u = jr(r, d), l = o !== void 0 && Pn(o, r.width, d), f = i.glideHoverMode !== "none", y = l && f || e.highlighted && f, C = fr(e.row, c.label, e.frameTime, e.requestAnimationFrame), m = d === "full" ? 0 : gr;
    y && er(n, u, c.hoverBg ?? hr(c.tone, i, a), 1, m), pr(n, u, a, C, m);
    const x = Math.max(12, Math.min(16, r.height - 12));
    Zn(
      n,
      c.icon,
      u.x + (u.width - x) / 2,
      r.y + (r.height - x) / 2,
      x,
      Yr(c.tone, i, a, y)
    ), o !== void 0 && ((M = e.overrideCursor) == null || M.call(e, l ? "pointer" : "default"));
  },
  onSelect: ({ preventDefault: e }) => {
    e();
  },
  onClick: ({ cell: e, posX: t, bounds: n, preventDefault: r, location: i }) => {
    var c, a;
    const o = e.data.lane ?? "full";
    Pn(t, n.width, o) && (Sn.set(Fn(i[1], e.data.label), performance.now()), (a = (c = e.data).onActivate) == null || a.call(c), r());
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
  kind: St.Custom,
  isMatch: An,
  needsHover: !0,
  needsHoverPosition: !0,
  draw: (e, t) => {
    var B;
    const { ctx: n, rect: r, theme: i, hoverX: o } = e, c = t.data, a = On(i), d = c.action, u = c.lane ?? bi, l = c.actionPlacement ?? "trailing", f = i.cellHorizontalPadding ?? 8, y = c.displayValue !== void 0 ? c.displayValue : c.value, C = Ci(c), m = i.glideHoverMode !== "none";
    let x = 0;
    C && (n.save(), n.font = i.baseFontFull, x = n.measureText(C).width, n.restore());
    const M = d ? Zi(r.width, u, l, l === "after-text" ? x : 0, { padding: f, gap: jn }) : { laneStart: r.width, laneWidth: 0, bodyWidth: r.width }, N = M.bodyWidth, O = { x: r.x + M.laneStart, y: r.y, width: M.laneWidth, height: r.height }, G = !!d && o !== void 0 && vi(o, r.width, u, l, l === "after-text" ? x : 0, { padding: f, gap: jn }), D = d ? fr(e.row, d.label, e.frameTime, e.requestAnimationFrame) : 0;
    if (N > 0) {
      const V = Math.max(0, N - f - jn);
      n.save(), n.font = i.baseFontFull;
      const ee = Js(n, C, V);
      n.restore(), n.save(), n.beginPath(), n.rect(r.x, r.y, N, r.height), n.clip(), Ei(
        {
          ...e,
          rect: { ...r, width: N },
          theme: y ? i : { ...i, textDark: i.textLight }
        },
        ee,
        t.contentAlign
      ), n.restore();
    }
    if (!d) return;
    const U = G && m || e.highlighted && m;
    U && er(n, O, d.hoverBg ?? hr(d.tone, i, a)), pr(n, O, a, D);
    const I = Math.max(10, Math.min(14, r.height - 14)), J = O.x + O.width / 2, K = r.y + r.height / 2;
    n.save(), n.translate(J, K), d.icon === "chevron" && n.rotate(Math.PI / 2), Zn(
      n,
      d.icon,
      -I / 2,
      -I / 2,
      I,
      Yr(d.tone, i, a, U)
    ), n.restore(), o !== void 0 && ((B = e.overrideCursor) == null || B.call(e, G ? "pointer" : "default"));
  },
  onClick: ({ cell: e, posX: t, bounds: n, preventDefault: r, location: i, theme: o }) => {
    var f;
    const c = e.data, a = c.action;
    if (!a) return;
    const d = c.lane ?? bi, u = c.actionPlacement ?? "trailing";
    (u === "after-text" ? vi(t, n.width, d, u, Qs(o, Ci(c)), {
      padding: o.cellHorizontalPadding ?? 8,
      gap: jn
    }) : Pn(t, n.width, d)) && (Sn.set(Fn(i[1], a.label), performance.now()), (f = a.onActivate) == null || f.call(a), r());
  },
  onDelete: (e) => zs(e)
}, ea = {
  kind: St.Custom,
  isMatch: Nr,
  needsHover: !0,
  needsHoverPosition: !0,
  draw: (e, t) => {
    var m;
    const { ctx: n, rect: r, theme: i, hoverX: o } = e, c = t.data, a = On(i), d = c.lane ?? "full", u = jr(r, d), l = Math.max(1, c.buttons.length), f = i.glideHoverMode !== "none", y = d === "full" ? 0 : gr, C = ki(Si(r.width, d), u.width, l, o);
    c.buttons.forEach((x, M) => {
      const N = Us(u, l, M), O = fr(e.row, x.label, e.frameTime, e.requestAnimationFrame), G = f && (M === C || e.highlighted && M === 0);
      G && er(n, N, x.hoverBg ?? hr(x.tone, i, a), 1, y), pr(n, N, a, O, y);
      const D = Math.max(10, Math.min(16, Math.min(N.width - 8, r.height - 12)));
      D <= 0 || Zn(
        n,
        x.icon,
        N.x + (N.width - D) / 2,
        r.y + (r.height - D) / 2,
        D,
        Yr(x.tone, i, a, G)
      );
    }), o !== void 0 && ((m = e.overrideCursor) == null || m.call(e, C >= 0 ? "pointer" : "default"));
  },
  onSelect: ({ preventDefault: e }) => {
    e();
  },
  onClick: ({ cell: e, posX: t, bounds: n, preventDefault: r, location: i }) => {
    var f;
    const o = e.data, c = o.lane ?? "full";
    if (!Pn(t, n.width, c)) return;
    const a = Si(n.width, c), d = n.width - a, u = ki(a, d, Math.max(1, o.buttons.length), t);
    if (u < 0) return;
    const l = o.buttons[u];
    Sn.set(Fn(i[1], l.label), performance.now()), (f = l.onActivate) == null || f.call(l), r();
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
  le(() => (ur.add(e), () => {
    ur.delete(e);
  }), [e]);
}
function da() {
  const e = $(null), [t, n] = oe(0);
  return le(() => {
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
  editors: C,
  getEditor: m,
  customRenderers: x,
  onCellClick: M,
  onCellActivated: N,
  selectionKey: O,
  themeOverrides: G,
  getRowThemeOverride: D,
  fillHandle: U = !0,
  disableClipboard: I,
  domCells: J,
  headerCells: K,
  onColumnMoved: B,
  onColumnProposeMove: V,
  onColumnResize: ee,
  stickyRowAncestors: re,
  stickyRowPush: Ae,
  overscrollY: Ge,
  apiRef: de,
  height: Ze,
  scrollable: se,
  freezeColumns: z = 0,
  rowMarkers: ne,
  onAddRow: fe,
  addRowHint: Ye,
  addRowSticky: T = !1,
  smoothScroll: Ie,
  deselectOnBlur: Xe = !1,
  hoverMode: he = to,
  getRowKey: ge,
  expandedRowKeys: et,
  renderRowDetail: ut,
  rowDetailEstimate: pt = 56,
  rowDetailRevision: _
}) => {
  var mn;
  const ie = $(t);
  ie.current = t;
  const ke = $(!!o);
  ke.current = !!o;
  const tt = Hn(), { theme: Ct, cellColors: Pe } = os(u, G), Tt = (tt == null ? void 0 : tt.mode) ?? "light", mt = Ur(he), nn = we(() => oa(Ct, mt), [Ct, mt]), W = a, _e = d, bt = _e <= 0, { ref: wn, width: Ue } = da(), L = we(() => {
    if (se) return e.map((P) => ({ ...P, width: Math.max(40, Math.round(P.width)) }));
    const g = e.reduce((P, Y) => P + Y.width, 0);
    if (!Ue || Ue <= 0 || g <= 0) return e;
    const k = Math.max(120, Math.floor(Ue) - 1), w = Math.min(1, e.length - 1), v = e.map((P) => Math.max(40, Math.floor(P.width / g * k)));
    if (w >= 0) {
      const P = v.reduce((Y, q) => Y + q, 0);
      v[w] = Math.max(40, v[w] + (k - P));
    }
    return e.map((P, Y) => ({ ...P, width: v[Y] }));
  }, [e, Ue, se]), Q = we(
    () => L.map((g) => ({
      title: g.label.toUpperCase(),
      width: g.width,
      ...g.role ? { glideRole: g.role } : {},
      ...g.trailingRowOptions ? { trailingRowOptions: g.trailingRowOptions } : {}
    })),
    [L]
  ), me = et != null && ut != null, [en, Pt] = oe(() => ({ width: -1, revision: void 0, heights: /* @__PURE__ */ new Map() })), Nt = en.width === Ue && en.revision === _ ? en.heights : aa, ct = R((g) => ge ? ge(g) : String(g), [ge]), Lt = R((g) => !me || !et.has(ct(g)) ? 0 : Nt.get(ct(g)) ?? pt, [me, et, Nt, ct, pt]), Vt = R((g) => {
    if (!me) return null;
    const k = ct(g);
    return et.has(k) ? ut(g, k) ?? null : null;
  }, [me, et, ut, ct]), pe = R((g) => {
    !g || g.length === 0 || Pt((k) => {
      const w = k.width === Ue && k.revision === _ ? k.heights : null;
      let v = w != null ? null : /* @__PURE__ */ new Map();
      for (const P of g) {
        const Y = ct(P.row), q = w == null ? void 0 : w.get(Y);
        q != null && Math.abs(q - P.height) < 0.5 || q !== P.height && (v == null && (v = new Map(w ?? void 0)), v.set(Y, P.height));
      }
      return v == null ? k.width === Ue && k.revision === _ ? k : { width: Ue, revision: _, heights: w ?? /* @__PURE__ */ new Map() } : { width: Ue, revision: _, heights: v };
    });
  }, [Ue, _, ct]), Bn = we(() => {
    if (!me) return "";
    const g = [];
    for (let k = 0; k < t.length; k++) g.push(ct(k));
    return g.join("");
  }, [me, t, ct]), hn = me ? `${Math.round(Ue)}:${String(_ ?? "")}:${Bn}` : void 0;
  let Xt = 0;
  if (me)
    for (let g = 0; g < t.length; g++) Xt += Lt(g);
  const qt = _e + Math.max(t.length + (fe ? 1 : 0), 1) * W + Xt, Gt = Ze ?? qt;
  le(() => {
    if (!Le.current) return;
    const g = [];
    for (let w = 0; w < t.length; w++)
      for (let v = 0; v < L.length; v++) g.push({ cell: [v, w] });
    const k = setTimeout(() => {
      var w;
      return (w = Le.current) == null ? void 0 : w.updateCells(g);
    }, 0);
    return () => clearTimeout(k);
  }, [t, L, D]);
  const He = Di(), Mt = _r(), Qe = $(null), Dt = $(null);
  le(() => {
    var Y;
    const g = Mt ?? (typeof document < "u" ? document : null);
    if (!g) return;
    const k = !!((Y = Qe.current) != null && Y.closest('[role="dialog"]')), w = g.createElement("div");
    w.setAttribute("data-glide-overlay-layer", ""), w.style.cssText = k ? "position:fixed;left:0;top:0;z-index:10001;pointer-events:auto;width:0;height:0" : "position:fixed;left:0;top:0;z-index:9999;width:0;height:0";
    const v = (q) => q.stopPropagation();
    let P = null;
    return k && (w.addEventListener("focusin", v), w.addEventListener("focusout", v), P = (q) => {
      const ve = q.relatedTarget;
      ve && w.contains(ve) && q.stopPropagation();
    }, g.addEventListener("focusout", P, !0)), g.body.appendChild(w), Dt.current = w, () => {
      P && g.removeEventListener("focusout", P, !0), w.remove(), Dt.current = null;
    };
  }, [He, Mt]);
  const gn = $(null);
  gn.current = {
    readOnlyRef: ke,
    columns: L,
    getValue: (g, k) => {
      var w;
      return String(((w = ie.current[g]) == null ? void 0 : w[k]) ?? "");
    },
    editors: C,
    getEditor: m,
    portalRef: Dt,
    // `provideEditor` receives Glide's RAW column index; the row-marker gutter
    // is column 0 when it exists (roadmap: the classic Glide offset trap).
    columnOffset: ne ? 1 : 0
  };
  const Ke = we(() => Ds(() => gn.current), []), zt = Rs(), Le = $(null), [vt, Rt] = oe(() => (O ? zn.get(O) : void 0) ?? Gn);
  le(() => {
    Rt(O ? zn.get(O) ?? Gn : Gn);
  }, [O]);
  const Oe = $(vt);
  Oe.current = vt;
  const [yt, Ht] = oe(null), Qt = $(null), Ce = we(() => {
    const g = /* @__PURE__ */ new Map();
    for (const k of J ?? []) {
      const w = L.findIndex((v) => v.key === k.colKey);
      w >= 0 && g.set(`${w}:${k.row}`, { node: k.node, passthrough: k.passthrough, bleed: k.bleed });
    }
    return g;
  }, [J, L]), nt = R(() => {
    Oe.current = Gn, Rt(Gn), O && zn.delete(O);
  }, [O]), Ve = R((g, k) => {
    var Y, q;
    const w = L.findIndex((ve) => ve.key === k);
    if (w < 0 || g < 0) return;
    const P = {
      current: { cell: [w, g], range: { x: w, y: g, width: 1, height: 1 }, rangeStack: [] },
      columns: sr.empty(),
      rows: sr.empty()
    };
    Oe.current = P, Rt(P), O && zn.set(O, P), (Y = Le.current) == null || Y.focus(), (q = Le.current) == null || q.scrollTo(w, g, "vertical");
  }, [L, O]);
  le(() => {
    if (de)
      return de.current = {
        openCellEditor: (g, k) => {
          var v;
          const w = L.findIndex((P) => P.key === k);
          w >= 0 && ((v = Le.current) == null || v.openCellEditor(w, g));
        },
        getCellBounds: (g, k) => {
          var v;
          const w = L.findIndex((P) => P.key === k);
          return w >= 0 ? (v = Le.current) == null ? void 0 : v.getBounds(w, g) : void 0;
        },
        selectCell: Ve,
        clearSelection: nt
      }, () => {
        de.current = null;
      };
  }, [de, L, Ve, nt]);
  const It = R(
    (g, k) => Ce.get(`${g}:${k}`) ?? null,
    [Ce]
  ), At = we(() => {
    const g = /* @__PURE__ */ new Map();
    for (const [k, w] of Object.entries(K ?? {})) {
      const v = L.findIndex((P) => P.key === k);
      v >= 0 && g.set(v, w);
    }
    return g;
  }, [K, L]), Et = R(
    (g) => At.get(g) ?? null,
    [At]
  ), De = R((g, k, w) => {
    var P;
    const v = (P = L[w]) == null ? void 0 : P.key;
    v && Number.isFinite(k) && (ee == null || ee(v, Math.max(40, Math.round(k))));
  }, [L, ee]), wt = we(() => L.map((g) => g.key), [L]), Cn = R((g, k) => {
    const w = hi(wt, g, k);
    w && (B == null || B(w.fromKey, w.toKey));
  }, [wt, B]), _n = R((g, k) => {
    const w = hi(wt, g, k);
    return w ? V ? V(w.fromKey, w.toKey) !== !1 : !0 : !1;
  }, [wt, V]), Kn = R((g) => {
    var q;
    const k = g == null ? void 0 : g.location, w = (g == null ? void 0 : g.kind) === "cell" && k && k[1] >= 0 && k[1] < ie.current.length ? { col: k[0], row: k[1] } : null, v = Qt.current;
    if ((v == null ? void 0 : v.col) === (w == null ? void 0 : w.col) && (v == null ? void 0 : v.row) === (w == null ? void 0 : w.row) || (Qt.current = w, mt === "none")) return;
    const P = /* @__PURE__ */ new Map(), Y = (ve, ye) => {
      ve >= 0 && ve < L.length && ye >= 0 && P.set(`${ve}:${ye}`, { cell: [ve, ye] });
    };
    if (mt === "cell")
      v && Y(v.col, v.row), w && Y(w.col, w.row);
    else {
      const ve = /* @__PURE__ */ new Set();
      v && ve.add(v.row), w && ve.add(w.row);
      for (const ye of ve) for (let $e = 0; $e < L.length; $e++) Y($e, ye);
    }
    P.size && ((q = Le.current) == null || q.updateCells([...P.values()]));
  }, [L.length, mt]);
  le(() => {
    if (Qt.current = null, !Le.current) return;
    const g = [];
    for (let k = 0; k < t.length; k++)
      for (let w = 0; w < L.length; w++) g.push({ cell: [w, k] });
    g.length && Le.current.updateCells(g);
  }, [mt, t.length, L.length]);
  const sn = $(n);
  sn.current = n;
  const pn = R(([g, k]) => {
    var Ot;
    const w = L[g], v = ie.current[k];
    if (!w || !v) return cs({ readonly: !0 });
    const P = n(w, v, k), Y = !!ke.current, q = Ar(P, {
      columnEditable: i.has(w.key),
      gridReadOnly: Y
    }), ve = Y ? { ...P, readonly: !0, allowOverlay: !1 } : q !== "editable" ? { ...P, allowOverlay: !1 } : P, ye = ia(ve, q), $e = Qt.current, Be = na(
      mt,
      $e ? [$e.col, $e.row] : null,
      g,
      k
    ), jt = ye.themeOverride ?? {}, ze = jt.bgCell !== void 0 || jt.bgCellMedium !== void 0, xt = (h, S) => ls(h, S), We = (h) => xt(ye, h), gt = Be ? Pe.editableHoverBg : Pe.editableBg, kt = Be ? Pe.calculatedHoverBg : Pe.calculatedBg, st = D == null ? void 0 : D(k), Je = (h) => {
      if (!st) return h;
      const S = h.themeOverride ?? {}, F = st.bgCell !== void 0 || st.bgCellMedium !== void 0, Z = { ...st, ...S }, j = F && !ze;
      if (j) {
        const Te = st.bgCell ?? st.bgCellMedium, ue = Be ? st.bgCellMedium ?? Te : Te, je = st.bgCellMedium ?? ue;
        ue !== void 0 && (Z.bgCell = ue), je !== void 0 && (Z.bgCellMedium = je);
      }
      const ae = { ...h, themeOverride: Z };
      return j && delete ae.glideRoleBg, ae;
    };
    if (ye.kind === St.Custom) {
      if (eo(ye))
        return Je(q === "editable" && !ze ? We(gt) : ye);
      if ($r(ye) || Nr(ye))
        return Je(Be && q === "action" && !ze ? We(Pe.readonlyHoverBg) : ye);
      if (An(ye)) {
        const h = ((Ot = L[ye.span ? ye.span[0] : g]) == null ? void 0 : Ot.key) ?? w.key, S = wi(ye, () => Ve(k, h));
        return Je(q === "editable" ? ze ? S : xt(S, gt) : q === "calculated" ? ze ? S : xt(S, kt) : q === "read-only" && Be ? ze ? S : xt(S, Pe.readonlyHoverBg) : S);
      }
      return Je(ye);
    }
    return Je(q === "editable" ? ze ? ye : We(gt) : q === "calculated" ? ze ? ye : We(kt) : q === "read-only" && Be ? ze ? ye : We(Pe.readonlyHoverBg) : ye);
  }, [L, n, Pe, i, mt, Ve, D]), Tn = R((g, k) => {
    k();
    const { ctx: w, rect: v, column: P, columnIndex: Y, theme: q } = g, ve = L[Y];
    if (!ve) return;
    const ye = ve.align ?? "left", $e = ye === "center", Be = ye === "right", jt = At.has(Y);
    if (!$e && !Be && !l && !jt) return;
    const ze = jt ? 18 : 0;
    w.save(), w.fillStyle = q.bgHeader, w.fillRect(v.x + 1, v.y, v.width - 2, v.height), (g.isSelected || g.hasSelectedCell) && (w.fillStyle = q.bgHeaderHasFocus, w.fillRect(v.x + 1, v.y, v.width - 2, v.height)), g.hoverAmount > 0 && (w.globalAlpha = g.hoverAmount, w.fillStyle = q.bgHeaderHovered, w.fillRect(v.x + 1, v.y, v.width - 2, v.height), w.globalAlpha = 1), w.fillStyle = g.isSelected || g.hasSelectedCell ? q.textDark : q.textHeader, w.textAlign = $e ? "center" : Be ? "right" : "left", w.textBaseline = "middle", w.beginPath(), w.rect(v.x, v.y, v.width - ze, v.height), w.clip();
    const xt = $e ? v.x + (v.width - ze) / 2 : Be ? v.x + v.width - ze - 6 : v.x + 6, We = String(P.title);
    if (!l)
      w.fillText(We, xt, v.y + v.height / 2);
    else {
      const gt = [];
      let kt = "";
      const st = v.width - 8 - ze;
      for (const h of We.split(/\s+/)) {
        const S = kt ? `${kt} ${h}` : h;
        if (w.measureText(S).width <= st) {
          kt = S;
          continue;
        }
        kt && (gt.push(kt), kt = "");
        let F = "";
        for (const Z of h)
          F && w.measureText(F + Z).width > st ? (gt.push(F), F = Z) : F += Z;
        kt = F;
      }
      kt && gt.push(kt);
      const Je = Math.min(14, v.height / Math.max(1, gt.length)), Ot = v.y + v.height / 2 - (gt.length - 1) * Je / 2;
      gt.forEach((h, S) => w.fillText(h, xt, Ot + S * Je));
    }
    w.restore();
  }, [L, l, At]), an = R((g, k) => {
    M == null || M(g, k);
    const [w, v] = g, P = L[w], Y = ie.current[v];
    if (!P || !Y) return;
    const q = n(P, Y, v);
    !js(q) && !An(q) || requestAnimationFrame(() => {
      var ve;
      return (ve = Le.current) == null ? void 0 : ve.updateCells([{ cell: g }]);
    });
  }, [L, n, M]), be = R((g, k) => {
    var ye, $e, Be, jt, ze;
    const [w, v] = g, P = L[w], Y = ie.current[v], q = P && Y ? n(P, Y, v) : null;
    if (!Cr(q)) return;
    const ve = q && !ke.current ? Nr(q) ? q.data.buttons[0] : $r(q) ? q.data : void 0 : void 0;
    if (ve) {
      xi(g, ve.label), (ye = ve.onActivate) == null || ye.call(ve), ($e = Le.current) == null || $e.updateCells([{ cell: g }]), N == null || N(g, k);
      return;
    }
    if (q && An(q) && Ar(q, {
      columnEditable: i.has(P.key),
      gridReadOnly: !!ke.current
    }) !== "editable" && q.data.action) {
      const We = wi(q, () => Ve(v, P.key));
      xi(g, q.data.action.label), (jt = (Be = We.data.action) == null ? void 0 : Be.onActivate) == null || jt.call(Be), (ze = Le.current) == null || ze.updateCells([{ cell: g }]), N == null || N(g, k);
      return;
    }
    zt.onCellActivated(), N == null || N(g, k);
  }, [L, n, N, zt, i, Ve]), rt = R((g) => {
    if (ke.current) return;
    const k = [];
    for (const w of g) {
      if (!i.has(w.colKey)) continue;
      const v = ie.current[w.row];
      if (!v) continue;
      const P = L.find((q) => q.key === w.colKey);
      if (!P) continue;
      const Y = sn.current(P, v, w.row);
      Cr(Y) && ra(Y, {
        columnEditable: !0,
        gridReadOnly: !1
      }) && k.push({ row: w.row, colKey: w.colKey, value: w.val });
    }
    k.length > 0 && r(k);
  }, [L, i, r]), $t = R(
    () => us(Oe.current, t.length, L.length),
    [t.length, L.length]
  ), tn = R((g) => {
    if (ke.current) return !1;
    const k = (v) => {
      if (v.kind === St.Text) return v.data;
      if (v.kind === St.Boolean) return String(v.data);
      const P = Gs(v);
      return P !== void 0 ? P : null;
    }, w = g.length === 1 ? k(g[0].value) : null;
    if (w !== null) {
      const v = $t();
      if (v && v.width * v.height > 1) {
        const P = ds(v, L, w);
        if (P.length > 1)
          return rt(P), !0;
      }
    }
    return rt(g.map((v) => {
      var P;
      return {
        row: v.location[1],
        colKey: ((P = L[v.location[0]]) == null ? void 0 : P.key) ?? "",
        val: k(v.value) ?? ""
      };
    })), !0;
  }, [L, rt, $t]), it = R((g, k) => {
    var v, P;
    if (ke.current) return !1;
    const w = fs(
      [g[0], g[1]],
      k,
      ie.current.length,
      L,
      (P = (v = Oe.current) == null ? void 0 : v.current) == null ? void 0 : P.range
    );
    return rt(w), !1;
  }, [L, rt]), Fe = R((g, k) => {
    const w = L[k], v = ie.current[g];
    return !w || !v ? !0 : Cr(n(w, v, g));
  }, [L, n]), dt = R(async () => {
    const g = $t();
    if (!g) return;
    const k = ss(t, L, g, Fe);
    k.length > 0 && await Ti(k), Ht(null);
  }, [t, L, Fe, $t]), ft = R(async () => {
    if (ke.current) {
      Ht(null);
      return;
    }
    const g = $t();
    if (!g) return;
    const { text: k, committers: w } = as(t, L, g, Fe);
    k.length > 0 && (await Ti(k), rt(w.map((v) => ({ ...v, val: "" })))), Ht(null);
  }, [t, L, rt, Fe, $t]), ht = R(() => {
    if (ke.current) {
      Ht(null);
      return;
    }
    const g = $t();
    g && (rt(hs(g, L, i)), Ht(null));
  }, [L, i, rt, $t]), rn = R(() => {
    var w;
    const g = Oe.current;
    let k = (w = g.current) == null ? void 0 : w.cell;
    if (!k && g.rows.length > 0) {
      for (let v = 0; v < ie.current.length; v++)
        if (g.rows.hasIndex(v)) {
          k = [0, v];
          break;
        }
    }
    return k ?? null;
  }, []), on = R((g) => {
    if (ke.current) return;
    const k = rn();
    k && it(k, gs(g));
  }, [rn, it]), Ne = R(async () => {
    const g = await la();
    g && on(g), Ht(null);
  }, [on]);
  ua(R((g) => {
    I || on(g);
  }, [I, on]));
  const ln = $({ copy: () => {
  }, cut: () => {
  }, paste: () => {
  } });
  ln.current = { copy: dt, cut: ft, paste: Ne }, le(() => {
    if (I) return;
    const g = Mt ?? (typeof document < "u" ? document : null);
    if (!g) return;
    const k = (v) => v instanceof HTMLElement ? v.tagName === "INPUT" || v.tagName === "TEXTAREA" || v.isContentEditable : !1, w = (v) => {
      if (!(v.metaKey || v.ctrlKey) || v.shiftKey || v.altKey) return;
      const P = v.key.toLowerCase();
      if (P !== "c" && P !== "x" && P !== "v" || k(v.target)) return;
      v.preventDefault(), v.stopPropagation();
      const Y = ln.current;
      P === "c" ? Y.copy() : P === "x" ? Y.cut() : Y.paste();
    };
    return g.addEventListener("keydown", w, !0), () => g.removeEventListener("keydown", w, !0);
  }, [Mt, I]);
  const xn = R((g, k) => {
    var P, Y;
    k.preventDefault();
    const [w, v] = g;
    v < 0 || v >= ie.current.length || Ht({
      x: (((P = k.bounds) == null ? void 0 : P.x) ?? 0) + (k.localEventX ?? 0),
      y: (((Y = k.bounds) == null ? void 0 : Y.y) ?? 0) + (k.localEventY ?? 0),
      row: v,
      col: w
    });
  }, []), Jt = ((mn = vt.current) == null ? void 0 : mn.range) !== void 0 || vt.rows.length > 0 || vt.columns.length > 0, Wn = R((g) => {
    Rt(g), O && zn.set(O, g);
  }, [O]), ce = we(
    () => [
      ...qs,
      ...ta,
      ...x ?? []
    ],
    [x]
  );
  return /* @__PURE__ */ te(
    "div",
    {
      ref: Qe,
      className: `relative ${y}`,
      ...f ? { [f]: "" } : {},
      ...bt ? { "data-glide-no-header": "" } : {},
      "data-glide-sheet": Tt,
      ...Ze == null ? { "data-glide-fit": "" } : {},
      style: {
        "--glide-dom-hover-bg": Pe.readonlyHoverBg,
        "--glide-dom-accent": Ct.accentColor,
        // The header face, for real DOM header controls (they cover the canvas).
        "--glide-header-bg": Ct.bgHeader,
        "--glide-header-fg": Ct.textHeader,
        "--glide-header-fg-selected": Ct.textHeaderSelected,
        "--glide-header-hover-bg": Ct.bgHeaderHovered,
        "--glide-header-focus-bg": Ct.bgHeaderHasFocus
      },
      onBlur: (g) => {
        var w, v;
        if (!Xe) return;
        const k = g.relatedTarget;
        k && ((w = Qe.current) != null && w.contains(k) || (v = Dt.current) != null && v.contains(k)) || nt();
      },
      onKeyDownCapture: (g) => {
        var v, P, Y, q;
        if (g.key !== "Enter" || !g.altKey || g.metaKey || g.ctrlKey || g.shiftKey) return;
        const k = (P = (v = Oe.current) == null ? void 0 : v.current) == null ? void 0 : P.cell;
        if (!k) return;
        const w = pn(k);
        !An(w) || !w.data.action || (g.preventDefault(), g.stopPropagation(), (q = (Y = w.data.action).onActivate) == null || q.call(Y), requestAnimationFrame(() => {
          var ve;
          return (ve = Le.current) == null ? void 0 : ve.updateCells([{ cell: k }]);
        }));
      },
      onPointerLeave: () => {
        var w;
        const g = Qt.current;
        if (g == null || (Qt.current = null, mt === "none")) return;
        const k = [];
        if (mt === "cell") k.push({ cell: [g.col, g.row] });
        else for (let v = 0; v < L.length; v++) k.push({ cell: [v, g.row] });
        (w = Le.current) == null || w.updateCells(k);
      },
      children: [
        /* @__PURE__ */ b("div", { ref: wn, style: { touchAction: "none" }, children: t.length === 0 && c && !fe ? /* @__PURE__ */ b("div", { className: "px-2.5 py-6 text-center text-xs text-[color:var(--ui-text-faint)]", children: c }) : Ue > 0 ? /* @__PURE__ */ b(
          po,
          {
            ref: Le,
            getDomCell: J && J.length > 0 ? It : void 0,
            getDomHeaderCell: K && Object.keys(K).length > 0 ? Et : void 0,
            domCellBottomInset: fe && T ? W : 0,
            width: Math.max(120, Math.floor(Ue) - 1),
            height: Gt,
            columns: Q,
            rows: t.length,
            getCellContent: pn,
            onCellsEdited: tn,
            onPaste: it,
            provideEditor: Ke,
            ...zt,
            onCellActivated: be,
            getCellsForSelection: !0,
            getStickyRowAncestors: re,
            getStickyRowPush: Ae,
            gridSelection: vt,
            onGridSelectionChange: Wn,
            theme: nn,
            rowHeight: W,
            ...me ? {
              getRowDetailHeight: Lt,
              renderRowDetail: Vt,
              onRowDetailHeights: pe,
              detailLayoutRevision: hn
            } : {},
            headerHeight: _e,
            drawHeader: Tn,
            ...B ? { onColumnMoved: Cn } : {},
            ...V ? { onColumnProposeMove: _n } : {},
            ...ee ? { onColumnResize: De } : {},
            onCellClicked: an,
            onItemHovered: Kn,
            onCellContextMenu: xn,
            customRenderers: ce,
            editOnType: !0,
            rangeSelect: "rect",
            cellActivationBehavior: "double-click",
            fillHandle: U && !o,
            portalElementRef: Dt,
            minColumnWidth: 1,
            maxColumnWidth: 1e4,
            overscrollY: Ge,
            freezeColumns: z,
            smoothScrollX: Ie,
            smoothScrollY: Ie,
            ...ne ? { rowMarkers: ne } : {},
            ...fe ? {
              trailingRowOptions: { hint: Ye ?? "Add row", sticky: T },
              onRowAppended: () => {
                fe();
              }
            } : {}
          }
        ) : /* @__PURE__ */ b("div", { style: { height: qt } }) }),
        /* @__PURE__ */ te(
          es,
          {
            open: !!yt,
            x: (yt == null ? void 0 : yt.x) ?? 0,
            y: (yt == null ? void 0 : yt.y) ?? 0,
            onClose: () => Ht(null),
            theme: Tt,
            children: [
              /* @__PURE__ */ b(cr, { onClick: () => void dt(), icon: /* @__PURE__ */ b(yo, { className: "w-3.5 h-3.5" }), disabled: !Jt, children: "Copy" }),
              /* @__PURE__ */ b(cr, { onClick: () => void Ne(), icon: /* @__PURE__ */ b(wo, { className: "w-3.5 h-3.5" }), disabled: o || I, children: "Paste" }),
              /* @__PURE__ */ b(cr, { onClick: ht, icon: /* @__PURE__ */ b(xo, { className: "w-3.5 h-3.5 text-[color:var(--ui-text-faint)]" }), disabled: !Jt || o, children: "Clear" }),
              /* @__PURE__ */ b(ts, {}),
              /* @__PURE__ */ b(cr, { onClick: () => void ft(), icon: /* @__PURE__ */ b(ko, { className: "w-3.5 h-3.5 text-[color:var(--ui-text-faint)]" }), disabled: !Jt || o, children: "Cut" })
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
  return /* @__PURE__ */ b(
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
      children: e ? /* @__PURE__ */ b(Yn, { width: u, height: u, "aria-hidden": "true" }) : /* @__PURE__ */ b(So, { width: u, height: u, "aria-hidden": "true" })
    }
  );
};
export {
  Sa as GlideSheet,
  Ea as GridCellKind,
  Ca as RowDisclosureButton,
  ya as seededTextCell,
  wa as staticCell,
  ji as textCell,
  ka as withGlideCellSelectable,
  xa as withGlideCellTint
};
