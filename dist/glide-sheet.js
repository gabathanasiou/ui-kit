"use client";
var jo = Object.defineProperty;
var Yo = (e, t, n) => t in e ? jo(e, t, { enumerable: !0, configurable: !0, writable: !0, value: n }) : e[t] = n;
var Gr = (e, t, n) => Yo(e, typeof t != "symbol" ? t + "" : t, n);
import { jsx as m, jsxs as X, Fragment as qt } from "react/jsx-runtime";
import Nr, { useState as se, useEffect as ce, useContext as mi, createContext as Rn, useRef as C, useCallback as D, useLayoutEffect as wt, useMemo as me, useId as Uo, useImperativeHandle as Vo } from "react";
import { getDefaultTheme as Xo, GridCellKind as ct, TextCellEntry as Qo, drawTextCell as ho, CompactSelection as qr, DataEditorWithDomCells as Jo } from "@glideapps/glide-data-grid";
import { GridCellKind as Cl } from "@glideapps/glide-data-grid";
import { Minus as Zo, Check as bi, X as vi, Plus as yi, ChevronDown as Er, Search as ui, Info as es, Anchor as ts, Eye as Pi, Copy as ns, ClipboardPaste as rs, Trash2 as is, Scissors as os, ChevronRight as ss } from "lucide-react";
import * as ir from "@radix-ui/react-dropdown-menu";
import { createPortal as go, flushSync as cs } from "react-dom";
import { computePosition as as, offset as ls, flip as us, shift as ds, size as fs } from "@floating-ui/react-dom";
const Rr = typeof window < "u", Jt = Rr && window.matchMedia("(pointer: coarse)").matches, Hi = Rr && (window.matchMedia("(any-pointer: coarse)").matches || navigator.maxTouchPoints > 0);
let po = 0.5;
const Oi = /* @__PURE__ */ new Set();
function mo() {
  return po;
}
function Zt() {
  const [, e] = se(0);
  return ce(() => {
    const t = () => e((n) => n + 1);
    return Oi.add(t), () => {
      Oi.delete(t);
    };
  }, []), po;
}
function Ce(e, t, n) {
  return Jt ? Math.round(e + (t - e) * n) : e;
}
function oi(e, t) {
  const n = Zt();
  return Jt && n > 0 ? {
    padding: `${Ce(e.py, t.py, n)}px ${Ce(e.px, t.px, n)}px`,
    fontSize: `${Ce(e.fs, t.fs, n)}px`
  } : { padding: `${e.py}px ${e.px}px`, fontSize: `${e.fs}px` };
}
function wi() {
  const e = Zt(), t = Jt && e > 0;
  return {
    box: t ? Ce(28, 36, e) : 20,
    icon: t ? Ce(16, 20, e) : 14
  };
}
let bo = null;
const hs = /* @__PURE__ */ new Set();
Rr && window.addEventListener("pointerdown", (e) => {
  bo = e.pointerType, hs.forEach((t) => t());
}, !0);
function gs() {
  return bo;
}
const vo = ["(any-hover: hover)", "(any-pointer: fine)"];
function yo() {
  return Rr ? vo.some((e) => window.matchMedia(e).matches) : !1;
}
let Fi = yo();
const ps = /* @__PURE__ */ new Set();
function _i(e) {
  Fi !== e && (Fi = e, ps.forEach((t) => t()));
}
var fo;
if (Rr) {
  const e = () => _i(yo());
  for (const o of vo) {
    const l = window.matchMedia(o);
    (fo = l.addEventListener) == null || fo.call(l, "change", e);
  }
  window.addEventListener("focus", e), document.addEventListener("visibilitychange", e);
  const t = window.setInterval(() => {
    document.visibilityState === "visible" && e();
  }, 2e3);
  window.addEventListener("pagehide", () => window.clearInterval(t)), window.addEventListener("keydown", (o) => {
    o.isComposing || o.keyCode !== 229 && (o.key === "Enter" || o.key === "Backspace" || o.key === "Process" || o.key === "Unidentified" || _i(!0));
  });
  let n = null, r = null;
  const i = "__penClick", s = /* @__PURE__ */ new Set(["color", "file", "date", "datetime-local", "month", "time", "week"]);
  window.addEventListener("pointerdown", (o) => {
    o.pointerType !== "pen" || o.button !== 0 || (n = { x: o.clientX, y: o.clientY });
  }, !0), window.addEventListener("pointerup", (o) => {
    if (o.pointerType !== "pen") return;
    const l = n;
    if (n = null, !l || Math.hypot(o.clientX - l.x, o.clientY - l.y) > 8) return;
    const f = o.target;
    if (!f || !f.isConnected) return;
    if (f instanceof HTMLInputElement && s.has(f.type)) {
      try {
        f.showPicker();
      } catch {
      }
      return;
    }
    const d = new MouseEvent("click", { bubbles: !0, cancelable: !0, view: window });
    d[i] = !0, r = { x: o.clientX, y: o.clientY, time: Date.now() }, f.dispatchEvent(d);
  }, !0), window.addEventListener("click", (o) => {
    o[i] || r && Date.now() - r.time < 1e3 && Math.hypot(o.clientX - r.x, o.clientY - r.y) < 12 && (o.preventDefault(), o.stopPropagation());
  }, !0);
}
const ms = 'a[href], button, input, select, textarea, [tabindex], [contenteditable="true"], [role="button"], [role="link"], [role="menuitem"], [role="option"], [role="checkbox"], [role="radio"], [role="switch"], [role="tab"]', bs = 'a[href], button:not(:disabled), input:not(:disabled), select:not(:disabled), textarea:not(:disabled), [tabindex]:not([tabindex="-1"]), [contenteditable="true"]', vs = 2, ys = 4, jr = /* @__PURE__ */ new WeakMap();
function di(e) {
  if (!e || typeof e != "object") return !1;
  const t = e;
  return t.nodeType === 1 && typeof t.closest == "function" && typeof t.querySelectorAll == "function" && !!t.ownerDocument;
}
function cr(e) {
  if (!di(e)) return !1;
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
function ws(e) {
  var r;
  if (!cr(e) || !e.isConnected) return !1;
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
function ki(e) {
  if (!cr(e) || !e.isConnected) return { next: [], prev: [] };
  const t = e.ownerDocument, n = Array.from(t.querySelectorAll(bs)).filter((s) => cr(s) && s !== e && !e.contains(s) && ws(s)), r = [], i = [];
  for (const s of n) {
    const o = e.compareDocumentPosition(s);
    o & ys ? r.push(s) : o & vs && i.unshift(s);
  }
  return { next: r, prev: i };
}
function ks(e) {
  let t = null;
  if (di(e))
    t = e;
  else if (e && typeof e == "object") {
    const r = e.parentElement;
    di(r) && (t = r);
  }
  if (!t) return null;
  const n = t.closest(ms);
  return cr(n) ? n : cr(t) ? t : null;
}
function xs(e) {
  return jr.get(e);
}
function Ss() {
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
function xi(e) {
  let t = e ? xs(e) : void 0;
  if (t || (t = Ss(), e && jr.set(e, t)), !e || typeof e.addEventListener != "function" || t.installed) return t;
  t.installed = !0;
  const n = (l) => ({
    el: l,
    seq: ++t.seq,
    ...ki(l)
  }), r = (l) => {
    t.lastRestore = null;
    const f = ks(l.target);
    t.pointer = f ? n(f) : null;
  }, i = (l) => {
    const f = l.target;
    cr(f) && f !== e.body && (t.lastRestore = null, t.focused = n(f));
  }, s = () => Ts(e);
  e.addEventListener("pointerdown", r, !0), e.addEventListener("click", r, !0), e.addEventListener("focusin", i, !0);
  const o = e.defaultView;
  return o == null || o.addEventListener("pagehide", s), o == null || o.addEventListener("beforeunload", s), t.cleanup = () => {
    e.removeEventListener("pointerdown", r, !0), e.removeEventListener("click", r, !0), e.removeEventListener("focusin", i, !0), o == null || o.removeEventListener("pagehide", s), o == null || o.removeEventListener("beforeunload", s);
  }, t;
}
function Ts(e) {
  var n;
  if (!e) return;
  const t = jr.get(e);
  if (t)
    try {
      (n = t.cleanup) == null || n.call(t);
    } finally {
      t.cleanup = null, t.installed = !1, t.pointer = null, t.focused = null, t.lastRestore = null, jr.delete(e);
    }
}
typeof document < "u" && xi(document);
const Si = Rn(null), Cs = Si.Provider;
function Ms({ value: e, children: t }) {
  return e != null && e.document && xi(e.document), /* @__PURE__ */ m(Cs, { value: e, children: t });
}
Object.assign(Si, {
  Provider: Ms
});
function Ti() {
  const e = mi(Si);
  return e != null && e.document && xi(e.document), e;
}
function Ci() {
  const e = Ti();
  return e ? e.document.body : null;
}
function Vr() {
  const e = Ti();
  return e ? e.document : typeof document < "u" ? document : null;
}
function wo() {
  return Ti() ?? (typeof window < "u" ? window : null);
}
const Kn = 220, Mi = "cubic-bezier(0.32, 0.72, 0, 1)", Ei = 170, $i = 0.94;
function si(e) {
  return e === !1 || typeof window > "u" ? !1 : !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
function ko(e, t) {
  const n = t.left + t.width / 2, r = t.top + t.height / 2;
  return {
    x: n < e.left ? 0 : n > e.left + e.width ? 1 : 0.5,
    y: r < e.top ? 0 : r > e.top + e.height ? 1 : 0.5
  };
}
function xo(e, t) {
  const n = (t == null ? void 0 : t()) ?? null;
  if (!n) return { x: 0.5, y: 0.5 };
  const r = e.getBoundingClientRect();
  return ko({ left: r.left, top: r.top, width: r.width, height: r.height }, n);
}
function Es(e, t, n, r) {
  const i = ++e.current;
  t.style.visibility = "", t.style.pointerEvents = "", t.style.transition = "none", t.style.transformOrigin = "50% 50%", t.style.transform = `scale(${$i})`, t.style.opacity = "0", t.getBoundingClientRect(), requestAnimationFrame(() => {
    e.current === i && requestAnimationFrame(() => {
      if (e.current !== i) return;
      const s = xo(t, n);
      t.style.transformOrigin = `${s.x * 100}% ${s.y * 100}%`, t.style.transition = `transform ${Kn}ms ${Mi}, opacity ${Ei}ms ease`, t.style.transform = "none", t.style.opacity = "", window.setTimeout(() => {
        e.current === i && (t.style.transition = "", t.style.transform = "", t.style.transformOrigin = "", t.style.opacity = "");
      }, Kn + 60);
    });
  });
}
function $s(e, t, n, r) {
  const i = ++e.current, s = { transition: t.style.transition, transform: t.style.transform, transformOrigin: t.style.transformOrigin, opacity: t.style.opacity, pointerEvents: t.style.pointerEvents, visibility: t.style.visibility }, o = xo(t, n);
  t.style.transition = `transform ${Kn}ms ${Mi}, opacity ${Ei}ms ease`, t.style.transformOrigin = `${o.x * 100}% ${o.y * 100}%`, t.style.transform = `scale(${$i})`, t.style.opacity = "0", t.style.pointerEvents = "none", window.setTimeout(() => {
    e.current === i && (t.style.visibility = "hidden", r == null || r(), requestAnimationFrame(() => {
      e.current !== i || t.isConnected || (t.style.transition = s.transition, t.style.transform = s.transform, t.style.transformOrigin = s.transformOrigin, t.style.opacity = s.opacity, t.style.pointerEvents = s.pointerEvents, t.style.visibility = s.visibility);
    }));
  }, Kn + 60);
}
function Ns(e, t, n) {
  const r = e.cloneNode(!0), i = e.getBoundingClientRect(), s = i.width > 0 || i.height > 0 ? i : n ?? i;
  r.setAttribute("data-morph-clone", ""), r.setAttribute("aria-hidden", "true"), r.style.pointerEvents = "none", r.style.position = "fixed", r.style.left = `${s.left}px`, r.style.top = `${s.top}px`, r.style.margin = "0", r.style.visibility = "visible", r.style.transition = "none";
  const o = (t == null ? void 0 : t()) ?? null, l = o ? ko({ left: s.left, top: s.top, width: s.width, height: s.height }, o) : { x: 0.5, y: 0.5 };
  r.style.transformOrigin = `${l.x * 100}% ${l.y * 100}%`, e.ownerDocument.body.appendChild(r), r.getBoundingClientRect(), requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      r.isConnected && (r.style.transition = `transform ${Kn}ms ${Mi}, opacity ${Ei}ms ease`, r.style.transform = `scale(${$i})`, r.style.opacity = "0", window.setTimeout(() => {
        r.isConnected && r.remove();
      }, Kn + 60));
    });
  });
}
function Ni(e) {
  const t = C(null), [n, r] = se(!1), i = C(null), s = C(0), o = D((g) => {
    if (e.ref && (e.ref.current = g), g) {
      s.current = 0, t.current = g;
      const $ = g.getBoundingClientRect();
      ($.width > 0 || $.height > 0) && (i.current = { left: $.left, top: $.top, width: $.width, height: $.height }), r(!0);
      return;
    }
    const w = t.current, T = ++s.current;
    queueMicrotask(() => {
      T === s.current && t.current === w && (t.current = null, r(!1), !(!w || !e.cloneOnUnmount || !f.current) && w.style.visibility !== "hidden" && si(v.current) && Ns(w, u.current, i.current));
    });
  }, []), l = D(() => {
    const g = t.current;
    if (!g || getComputedStyle(g).transform !== "none") return;
    const w = g.getBoundingClientRect();
    (w.width > 0 || w.height > 0) && (i.current = { left: w.left, top: w.top, width: w.width, height: w.height });
  }, []), f = C(e.visible);
  f.current = e.visible;
  const d = C(e.visible), u = C(e.anchor ?? null);
  u.current = e.anchor ?? null;
  const h = C(e.onClosed);
  h.current = e.onClosed;
  const v = C(e.morph !== !1);
  v.current = e.morph !== !1;
  const S = C(0);
  return wt(() => {
    if (!n || !f.current || !si(v.current)) return;
    const g = t.current;
    g && Es(S, g, u.current);
  }, [n, e.visible]), ce(() => {
    if (!n || !f.current) return;
    let g = 0;
    const w = () => {
      g = 0, l(), g = requestAnimationFrame(w);
    };
    return g = requestAnimationFrame(w), () => {
      g && cancelAnimationFrame(g);
    };
  }, [n, l]), wt(() => {
    var T;
    const g = d.current;
    if (d.current = e.visible, e.visible || !g) return;
    const w = t.current;
    if (!w || !si(v.current)) {
      (T = h.current) == null || T.call(h);
      return;
    }
    $s(S, w, u.current, () => {
      var $;
      return ($ = h.current) == null ? void 0 : $.call(h);
    });
  }, [e.visible]), ce(() => {
    if (!n || !f.current) return;
    const g = (w) => {
      const T = t.current;
      T && T.contains(w.target) && w.stopImmediatePropagation();
    };
    return document.addEventListener("wheel", g, { capture: !0 }), () => document.removeEventListener("wheel", g, { capture: !0 });
  }, [n]), ce(() => {
    if (!n || !f.current) return;
    const g = (w) => {
      const T = t.current;
      T && T.contains(w.target) && w.stopImmediatePropagation();
    };
    return document.addEventListener("touchmove", g, { capture: !0 }), () => document.removeEventListener("touchmove", g, { capture: !0 });
  }, [n]), o;
}
let tr = null;
function As(e) {
  return tr == null || tr(), tr = e, () => {
    tr === e && (tr = null);
  };
}
function Ls(e) {
  const t = e.visualViewport;
  return t ? { x: t.offsetLeft, y: t.offsetTop, width: t.width, height: t.height } : { x: 0, y: 0, width: e.innerWidth, height: e.innerHeight };
}
function Wr(e, t) {
  const n = getComputedStyle(e.documentElement).getPropertyValue(t).trim(), r = Number.parseFloat(n);
  return Number.isFinite(r) ? r : 0;
}
function Rs(e) {
  return e ? {
    left: Wr(e, "--ui-safe-area-left"),
    right: Wr(e, "--ui-safe-area-right"),
    top: Wr(e, "--ui-safe-area-top"),
    bottom: Wr(e, "--ui-safe-area-bottom")
  } : { left: 0, right: 0, top: 0, bottom: 0 };
}
function Ds(e, t, n, r = 1) {
  const i = {
    x: n.left,
    y: n.top,
    width: Math.max(0, t.width - n.left - n.right),
    height: Math.max(0, t.height - n.top - n.bottom)
  }, s = Math.max(e.x, i.x), o = Math.max(e.y, i.y), l = Math.min(e.x + e.width, i.x + i.width), f = Math.min(e.y + e.height, i.y + i.height), d = {
    x: s,
    y: o,
    width: Math.max(0, l - s),
    height: Math.max(0, f - o)
  };
  return { visual: e, layout: t, safe: n, usable: d, scale: r > 0 ? r : 1 };
}
function ar(e) {
  var s;
  const t = Ls(e), n = { x: 0, y: 0, width: e.innerWidth, height: e.innerHeight }, r = Rs(e.document), i = typeof ((s = e.visualViewport) == null ? void 0 : s.scale) == "number" && e.visualViewport.scale > 0 ? e.visualViewport.scale : 1;
  return Ds(t, n, r, i);
}
function So(e) {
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
const $r = /* @__PURE__ */ new WeakMap();
function Is(e, t) {
  const n = $r.get(e);
  if (!n) return;
  n.raf = 0;
  const r = ar(e), i = So(r);
  if (i !== n.lastKey) {
    n.lastKey = i;
    for (const s of [...t]) s(r);
  }
}
function Ps(e) {
  const t = /* @__PURE__ */ new Set(), n = ar(e), r = {
    refs: 0,
    callbacks: t,
    lastKey: So(n),
    raf: 0,
    cleanup: () => {
    }
  }, i = () => {
    if (r.raf) return;
    const l = typeof e.requestAnimationFrame == "function" ? e.requestAnimationFrame.bind(e) : (f) => setTimeout(() => f(Date.now()), 0);
    r.raf = l(() => Is(e, t));
  }, s = e.visualViewport, o = e.document;
  return s == null || s.addEventListener("resize", i), s == null || s.addEventListener("scroll", i), e.addEventListener("resize", i), e.addEventListener("orientationchange", i), e.addEventListener("pageshow", i), o == null || o.addEventListener("focusin", i, !0), o == null || o.addEventListener("focusout", i, !0), r.cleanup = () => {
    s == null || s.removeEventListener("resize", i), s == null || s.removeEventListener("scroll", i), e.removeEventListener("resize", i), e.removeEventListener("orientationchange", i), e.removeEventListener("pageshow", i), o == null || o.removeEventListener("focusin", i, !0), o == null || o.removeEventListener("focusout", i, !0), r.raf && (typeof e.cancelAnimationFrame == "function" ? e.cancelAnimationFrame(r.raf) : clearTimeout(r.raf));
  }, $r.set(e, r), r;
}
function Hs(e, t) {
  let n = $r.get(e);
  return n || (n = Ps(e)), n.refs += 1, n.callbacks.add(t), t(ar(e)), () => {
    const r = $r.get(e);
    r && (r.callbacks.delete(t), r.refs = Math.max(0, r.refs - 1), !(r.refs > 0) && (r.cleanup(), $r.delete(e)));
  };
}
function To({
  anchorRef: e,
  panelRef: t,
  open: n,
  contentRef: r,
  anchorRectRef: i,
  gap: s = 4,
  padding: o = 8,
  maxHeight: l,
  minHeight: f = 32,
  onPosition: d
}) {
  const u = wo(), h = C(u);
  h.current = u;
  const v = C(d);
  v.current = d, wt(() => {
    if (!n) return;
    let S = 0, g = !1;
    const w = () => {
      S || (S = requestAnimationFrame(T));
    }, T = () => {
      if (S = 0, g) return;
      const te = h.current, W = e.current, F = t.current;
      if (!te || !W || !F || !F.isConnected) return;
      const q = (r == null ? void 0 : r.current) ?? F, ie = ar(te).usable, ue = l ?? Number.POSITIVE_INFINITY, Oe = Math.min(f, ue), _e = Math.max(0, F.offsetHeight - q.offsetHeight), xe = Math.max(Oe, Math.ceil(q.scrollHeight + _e)), at = Math.min(xe, ue);
      F.style.maxHeight = `${at}px`;
      let he = at;
      const Q = i == null ? void 0 : i.current;
      as(Q ? {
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
      } : W, F, {
        strategy: "fixed",
        placement: "bottom-start",
        middleware: [
          ls(s),
          // Flip vertically only. Horizontal overflow should move the panel
          // just enough to fit, without switching to end alignment.
          us({ boundary: ie, padding: o, crossAxis: !1, flipAlignment: !1, fallbackStrategy: "bestFit" }),
          ds({ boundary: ie, padding: o }),
          fs({
            boundary: ie,
            padding: o,
            apply({ availableHeight: Me }) {
              he = Math.max(Oe, Math.floor(Math.min(ue, Me))), F.style.maxHeight = `${he}px`;
            }
          })
        ]
      }).then(({ x: Me, y: Xe, placement: M }) => {
        g || !Number.isFinite(Me) || !Number.isFinite(Xe) || v.current({
          top: Math.round(Xe),
          left: Math.round(Me),
          maxH: he,
          side: M.startsWith("top") ? "top" : "bottom",
          ready: !0
        });
      });
    };
    T();
    const $ = h.current, H = ($ == null ? void 0 : $.document) ?? null, j = (te) => {
      const W = te ?? ($ ? ar($) : null);
      W && W.scale > 1 || w();
    }, R = (te) => {
      var F, q;
      const W = te.target;
      W && ((F = t.current) != null && F.contains(W) || (q = r == null ? void 0 : r.current) != null && q.contains(W)) || w();
    }, Y = $ ? Hs($, j) : () => {
    };
    H == null || H.addEventListener("scroll", R, { capture: !0, passive: !0 });
    let I = null;
    return typeof ResizeObserver < "u" && (I = new ResizeObserver(() => w()), e.current && I.observe(e.current), t.current && I.observe(t.current), r != null && r.current && I.observe(r.current)), () => {
      g = !0, S && cancelAnimationFrame(S), Y(), H == null || H.removeEventListener("scroll", R, { capture: !0 }), I == null || I.disconnect();
    };
  }, [n, e, t, r, i, s, o, l, f]);
}
const Os = 14, Fs = 900, Co = 1e3;
let rr = { at: 0, target: null, x: 0, y: 0 };
typeof document < "u" && document.addEventListener("pointerdown", (e) => {
  rr = { at: Date.now(), target: e.target, x: e.clientX, y: e.clientY };
}, !0);
const _s = 12;
function Bs(e, t) {
  const n = Date.now() - rr.at < Co, r = Math.hypot(t.clientX - rr.x, t.clientY - rr.y) <= _s, i = !!rr.target && e.contains(rr.target);
  return Jt && n && r && !i;
}
function Mo() {
  const e = C(!1);
  return { onClick: (r) => {
    const i = r.currentTarget;
    e.current = !!i && Bs(i, r);
  }, takeGhost: () => {
    const r = e.current;
    return e.current = !1, r;
  } };
}
function Eo(e, t = !1) {
  const n = Mo(), r = C(null), i = C(0), s = (u, h, v) => {
    let S = 0;
    const g = () => {
      u.removeEventListener("click", w, !0), u.removeEventListener("pointerdown", T, !0), S && window.clearTimeout(S);
    }, w = ($) => {
      if (Math.hypot($.clientX - h, $.clientY - v) > 14) {
        g();
        return;
      }
      $.preventDefault(), $.stopImmediatePropagation(), g();
    }, T = () => g();
    u.addEventListener("click", w, !0), u.addEventListener("pointerdown", T, !0), S = window.setTimeout(g, 600);
  }, o = (u) => {
    !Jt || t || u.pointerType !== "touch" || (r.current = { x: u.clientX, y: u.clientY, t: Date.now(), doc: u.currentTarget.ownerDocument });
  }, l = (u) => {
    if (!Jt || t || u.pointerType !== "touch") return;
    const h = r.current;
    if (r.current = null, !h) return;
    if (Math.hypot(u.clientX - h.x, u.clientY - h.y) > Os) {
      s(h.doc, u.clientX, u.clientY);
      return;
    }
    if (Date.now() - h.t > Fs) return;
    i.current = Date.now();
    const v = u.currentTarget;
    e(), v.click(), s(h.doc, u.clientX, u.clientY);
  }, f = () => {
    r.current = null;
  }, d = () => Date.now() - i.current < Co;
  return {
    onPointerDown: o,
    onPointerUp: l,
    onPointerCancel: f,
    onClick: n.onClick,
    takeGhost: n.takeGhost,
    suppressSelect: d
  };
}
const Ks = Rn(null);
function Qn() {
  return mi(Ks);
}
function Gs(e, t = "dark") {
  return e ? e.context === "surface" ? e.mode : e.mode === "light" ? "light" : e.accent === "emerald" ? "emerald" : e.accent === "blue" ? "blue" : "dark" : t;
}
function Ws(e, t) {
  if (!t) return { theme: "dark", attrs: { "data-theme": "dark" } };
  if (t.context === "chrome") {
    const n = Gs(t);
    return { theme: n, attrs: { "data-theme": n } };
  }
  return { theme: t.mode, attrs: { "data-mode": t.mode, "data-accent": t.accent } };
}
function zs(e) {
  return !e || e.context !== "chrome" && e.surface !== "accent" ? !1 : e.accent === "emerald" ? "emerald" : e.accent === "blue";
}
function qs(e) {
  const n = e.getBoundingClientRect().top + e.clientTop;
  return { top: n, bottom: n + e.clientHeight };
}
function js(e, t, n, r) {
  let i = t;
  const s = e.querySelectorAll("[data-sticky-header], [data-submenu-back]");
  for (const o of s) {
    if (o === r || o.contains(r) || r.contains(o) || getComputedStyle(o).position !== "sticky") continue;
    const l = o.getBoundingClientRect();
    l.width <= 0 || l.height <= 0 || l.top <= t + 1 && l.bottom > t && (i = Math.max(i, Math.min(l.bottom, n)));
  }
  return i;
}
function Ys(e, t) {
  const n = e.closest("[data-sticky-header]");
  return !n || !t.contains(n) ? null : getComputedStyle(n).position === "sticky" ? n : null;
}
function Us(e) {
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
function Ar(e, t = "nearest", n) {
  var T;
  if (!e) return;
  const r = e.ownerDocument.defaultView;
  if (r && typeof ((T = r.visualViewport) == null ? void 0 : T.scale) == "number" && r.visualViewport.scale > 1) return;
  const i = n ?? Us(e);
  if (!i || !i.contains(e)) return;
  const s = qs(i), o = Ys(e, i), l = () => o ? s.top : js(i, s.top, s.bottom, e);
  if (t === "center") {
    const $ = e.getBoundingClientRect();
    i.scrollTop += $.top + $.height / 2 - (s.top + (s.bottom - s.top) / 2);
    for (let H = 0; H < 3; H++) {
      const j = e.getBoundingClientRect(), R = l();
      if (j.top < R - 0.5) i.scrollTop -= R - j.top;
      else if (j.bottom > s.bottom + 0.5) i.scrollTop += j.bottom - s.bottom;
      else break;
    }
    return;
  }
  const f = getComputedStyle(e), d = parseFloat(f.scrollMarginBlockStart || f.scrollMarginTop || "0") || 0, u = parseFloat(f.scrollMarginBlockEnd || f.scrollMarginBottom || "0") || 0, h = () => ({ r: e.getBoundingClientRect(), occluded: l() }), { r: v, occluded: S } = h(), g = !!o && v.top <= s.top + 1 && v.bottom > s.top;
  let w = 0;
  if (!g && v.top - d < S)
    w = v.top - (S + d);
  else if (v.bottom + u > s.bottom) {
    w = v.bottom + u - s.bottom;
    const $ = v.height + d + u <= s.bottom - S, H = S + ($ ? d : 0);
    v.top - w < H && (w = v.top - H);
  }
  if (w !== 0) {
    i.scrollTop += w;
    for (let $ = 0; $ < 2; $++) {
      const H = h();
      if (!(!!o && H.r.top <= s.top + 1 && H.r.bottom > s.top) && H.r.top < H.occluded - 0.5)
        i.scrollTop += H.r.top - H.occluded;
      else break;
    }
  }
}
function Vs({
  open: e,
  row: t,
  block: n = "nearest",
  scroller: r,
  ready: i
}) {
  const s = C(!1), o = C(!1), l = C(!1), f = C({ row: t, scroller: r, block: n });
  f.current = { row: t, scroller: r, block: n };
  const d = D(() => {
    s.current = !0;
  }, []);
  return wt(() => {
    if (!e) {
      o.current = !1, l.current = !1, s.current = !1;
      return;
    }
    if (o.current) return;
    o.current = !0;
    const { row: u, scroller: h, block: v } = f.current, S = u();
    S && (Ar(S, v, (h == null ? void 0 : h()) ?? null), l.current = !0);
  }, [e]), ce(() => {
    if (!e || i !== !0 || !l.current) return;
    const u = requestAnimationFrame(() => {
      if (!l.current || (l.current = !1, s.current)) return;
      const { row: h, scroller: v } = f.current;
      Ar(h(), "nearest", (v == null ? void 0 : v()) ?? null);
    });
    return () => cancelAnimationFrame(u);
  }, [e, i]), { engagedRef: s, engage: d };
}
const $o = "[data-sticky-header]";
function Xs(e) {
  const t = e.querySelectorAll($o);
  if (t.length === 0) return;
  const n = getComputedStyle(e), r = e.getBoundingClientRect().top + e.clientTop + (parseFloat(n.paddingTop) || 0), i = e.scrollTop > 0;
  let s = null;
  for (const o of t) {
    const l = getComputedStyle(o), f = r + (parseFloat(l.top) || 0), d = o.getBoundingClientRect();
    i && l.position === "sticky" && d.width > 0 && d.height > 0 && d.top <= f + 1 ? (s && s.removeAttribute("data-stuck"), s = o) : o.removeAttribute("data-stuck");
  }
  s && s.setAttribute("data-stuck", "");
}
function Qs(e) {
  const t = () => Xs(e);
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
    for (const o of e.querySelectorAll(`${$o}[data-stuck]`))
      o.removeAttribute("data-stuck");
  };
}
const Js = [];
function Qt(e, t) {
  const n = /* @__PURE__ */ new Map();
  t.forEach((o, l) => n.set(o, l));
  const r = [], i = [], s = /* @__PURE__ */ new Set();
  for (const o of e)
    s.has(o) || (s.add(o), n.has(o) ? r.push(o) : i.push(o));
  return r.sort((o, l) => n.get(o) - n.get(l)), [...r, ...i];
}
function _n(e, t) {
  if (e.length !== t.length) return !1;
  const n = new Set(e);
  return t.every((r) => n.has(r));
}
function Zs(e, t, n, r = {}) {
  var s;
  const i = Qt(e, n);
  return (s = r.disabledIds) != null && s.includes(t) ? i : i.includes(t) ? i.filter((o) => o !== t) : r.max !== void 0 && i.length >= r.max ? i : Qt([...i, t], n);
}
function Bi(e, t, n, r, i = {}) {
  const s = Qt(e, r), o = new Set(t);
  if (!n) return s.filter((h) => !o.has(h));
  const l = new Set(r), f = new Set(i.disabledIds ?? []), d = i.max === void 0 ? 1 / 0 : Math.max(0, i.max - s.length), u = Qt([...o], r).filter((h) => l.has(h) && !s.includes(h) && !f.has(h)).slice(0, d);
  return u.length === 0 ? s : Qt([...s, ...u], r);
}
function Ki(e, t) {
  if (t.length === 0) return "none";
  const n = new Set(e), r = t.reduce((i, s) => i + (n.has(s) ? 1 : 0), 0);
  return r === 0 ? "none" : r === t.length ? "all" : "some";
}
function ec(e, t, n) {
  if (!n) return 0;
  const r = new Set(t), i = new Set(n);
  return e.reduce((s, o) => s + (r.has(o) && !i.has(o) ? 1 : 0), 0);
}
function tc(e) {
  const {
    mode: t = "draft",
    selectedIds: n,
    itemIds: r,
    visibleIds: i,
    max: s,
    disabledIds: o,
    indicator: l = "box",
    onChange: f,
    onCommit: d,
    onToggle: u,
    onDraftChange: h
  } = e, [v, S] = se(() => Qt(n, r)), g = me(() => new Set(o ?? []), [o]), w = me(() => new Set(v), [v]), T = s !== void 0 && v.length >= s, $ = !_n(v, n), H = D((q) => {
    if (g.has(q)) return;
    const ie = w.has(q), ue = Zs(v, q, r, { max: s, disabledIds: o });
    _n(ue, v) || (S(ue), h == null || h(ue), u == null || u(q, !ie));
  }, [v, w, g, r, s, o, u, h]), j = D((q) => {
    const ie = q.filter((_e) => !g.has(_e)), ue = Ki(v, ie), Oe = Bi(v, ie, ue !== "all", r, { max: s, disabledIds: o });
    _n(Oe, v) || (S(Oe), h == null || h(Oe));
  }, [v, g, r, s, o, h]), R = D((q, ie = i ?? r) => {
    const ue = Bi(v, ie, q, r, { max: s, disabledIds: o });
    _n(ue, v) || (S(ue), h == null || h(ue));
  }, [v, i, r, s, o, h]), Y = D(() => {
    v.length !== 0 && (S([]), h == null || h([]));
  }, [v, h]), I = D((q) => {
    S(Qt(q ?? n, r));
  }, [n, r]), te = D(() => !d || _n(v, n) ? !1 : (d(Qt(v, r)), !0), [d, v, n, r]), W = D(() => !f || _n(v, n) ? !1 : (f(Qt(v, r)), !0), [f, v, n, r]), F = D((q) => Ki(v, q), [v]);
  return {
    mode: t,
    indicator: l,
    draft: v,
    count: v.length,
    max: s,
    atMax: T,
    dirty: $,
    hiddenCount: ec(v, r, i),
    isSelected: (q) => w.has(q),
    isDisabled: (q) => g.has(q),
    canToggle: (q) => !g.has(q) && (w.has(q) || !T),
    toggle: H,
    toggleGroup: j,
    setAll: R,
    clear: Y,
    reset: I,
    commit: te,
    flush: W,
    cancel: I,
    groupState: F
  };
}
Rn(null);
const nc = Js;
function rc({ checked: e, size: t, tone: n = "accent", indeterminate: r = !1 }) {
  return /* @__PURE__ */ m(
    "span",
    {
      className: `ui-check-indicator ${e || r ? "ui-check-indicator-checked" : ""} ${n === "danger" ? "ui-check-tone-danger" : ""}`,
      "aria-hidden": !0,
      children: r ? /* @__PURE__ */ X("svg", { viewBox: "0 0 16 16", style: { width: t, height: t }, "aria-hidden": !0, children: [
        /* @__PURE__ */ m("rect", { x: "1", y: "1", width: "14", height: "14", rx: "3.5", fill: "currentColor", stroke: "var(--ui-check-ring)", strokeWidth: 1 }),
        /* @__PURE__ */ m("path", { d: "M4.5 8 H11.5", stroke: "var(--ui-check-check)", strokeWidth: 2, strokeLinecap: "round", fill: "none" })
      ] }) : e ? /* @__PURE__ */ X("svg", { viewBox: "0 0 16 16", style: { width: t, height: t }, "aria-hidden": !0, children: [
        /* @__PURE__ */ m("rect", { x: "1", y: "1", width: "14", height: "14", rx: "3.5", fill: "currentColor", stroke: "var(--ui-check-ring)", strokeWidth: 1 }),
        /* @__PURE__ */ m("path", { d: "M4.5 8.2 L7 10.7 L11.5 5.8", stroke: "var(--ui-check-check)", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round", fill: "none" })
      ] }) : /* @__PURE__ */ m("svg", { viewBox: "0 0 16 16", style: { width: t, height: t }, "aria-hidden": !0, children: /* @__PURE__ */ m("rect", { x: "1", y: "1", width: "14", height: "14", rx: "3.5", fill: "none", stroke: "currentColor", strokeWidth: 1.5 }) })
    }
  );
}
const Gi = "transition-[grid-template-columns] ease-out duration-150 motion-reduce:transition-none", ic = "group-focus-visible:grid-cols-[1fr] group-data-[state=open]:grid-cols-[1fr] fine:group-hover:grid-cols-[1fr] fine:group-active:grid-cols-[1fr]", oc = "group-focus-visible:grid-cols-[0fr] group-data-[state=open]:grid-cols-[0fr] fine:group-hover:grid-cols-[0fr] fine:group-active:grid-cols-[0fr]", sc = "group-focus-visible:opacity-100 group-data-[state=open]:opacity-100 fine:group-hover:opacity-100 fine:group-active:opacity-100", cc = "group-hover:grid-cols-[1fr] group-focus-visible:grid-cols-[1fr] group-active:grid-cols-[1fr] group-data-[state=open]:grid-cols-[1fr]", ac = "group-hover:grid-cols-[0fr] group-focus-visible:grid-cols-[0fr] group-active:grid-cols-[0fr] group-data-[state=open]:grid-cols-[0fr]", lc = "group-hover:opacity-100 group-focus-visible:opacity-100 group-active:opacity-100 group-data-[state=open]:opacity-100";
function uc(e) {
  if (!Nr.isValidElement(e)) return String(e ?? "");
  const t = e.type, n = typeof t == "string" ? t : t.displayName || t.name || "icon", r = e.props;
  return `${n}|${r.className ?? ""}|${r.size ?? ""}`;
}
function dc({ icon: e, collapse: t = !1, iconWithLabel: n = !0, active: r = !1, gap: i = 6, reserve: s, roll: o = "up", coarseReveal: l = !1, children: f }) {
  const d = !!e, u = l && Jt, h = u ? " delay-200" : "", v = u ? cc : ic, S = u ? ac : oc, g = u ? lc : sc, w = d && !n, T = !!t, $ = r || !T, H = !w || T && !r, j = uc(e), [R, Y] = se({ sig: j, node: e }), [I, te] = se(null);
  j !== R.sig && (Y({ sig: j, node: e }), te(R.node)), ce(() => {
    if (I == null) return;
    const F = window.setTimeout(() => te(null), 200);
    return () => window.clearTimeout(F);
  }, [I]);
  const W = I == null ? e : /* @__PURE__ */ X("span", { className: "relative inline-flex items-center justify-center overflow-hidden", children: [
    /* @__PURE__ */ m("span", { "aria-hidden": !0, className: `ui-icon-roll-out${o === "down" ? "-down" : ""} absolute inset-0 inline-flex items-center justify-center`, children: I }, `out:${R.sig}`),
    /* @__PURE__ */ m("span", { className: `ui-icon-roll-in${o === "down" ? "-down" : ""} inline-flex items-center justify-center`, children: e }, `in:${j}`)
  ] });
  return d ? /* @__PURE__ */ X(qt, { children: [
    w ? /* @__PURE__ */ m("span", { "data-kit-icon": !0, className: `grid min-w-0 ${Gi}${h} ${H ? `grid-cols-[1fr] ${S}` : "grid-cols-[0fr]"}`, children: /* @__PURE__ */ m("span", { className: "inline-flex min-w-0 items-center overflow-hidden", children: W }) }) : /* @__PURE__ */ m("span", { "data-kit-icon": !0, className: "shrink-0 inline-flex items-center justify-center", children: W }),
    /* @__PURE__ */ m("span", { "data-kit-label": !0, className: `grid min-w-0 ${Gi}${h} ${$ ? "grid-cols-[1fr]" : `grid-cols-[0fr] ${v}`}`, children: /* @__PURE__ */ m("span", { className: "min-w-0 overflow-hidden", children: /* @__PURE__ */ m(
      "span",
      {
        className: `flex min-w-0 items-center whitespace-nowrap transition-[opacity,padding-left] duration-100 group-hover:duration-150 motion-reduce:transition-none ${$ ? "opacity-100" : `opacity-0 ${g}`} ${w ? `pl-[var(--kit-collapse-gap)] group-focus-visible:pl-0! group-data-[state=open]:pl-0! ${u ? "group-hover:pl-0! group-active:pl-0!" : "fine:group-hover:pl-0! fine:group-active:pl-0!"} ${$ ? "pl-0!" : ""}` : ""}`,
        style: w ? { "--kit-collapse-gap": `${i}px` } : { paddingLeft: i },
        children: s ? /* @__PURE__ */ X("span", { className: "inline-grid min-w-0", children: [
          /* @__PURE__ */ m("span", { "aria-hidden": !0, className: "invisible col-start-1 row-start-1 whitespace-nowrap", children: s }),
          /* @__PURE__ */ m("span", { className: "col-start-1 row-start-1", children: f })
        ] }) : f
      }
    ) }) })
  ] }) : /* @__PURE__ */ m(qt, { children: f });
}
function Lr({
  variant: e = "subtle",
  theme: t,
  cloud: n,
  active: r = !1,
  activeTone: i = "neutral",
  iconOnly: s = !1,
  size: o = "default",
  revealOnHover: l = !1,
  keepLabelOnActive: f = !1,
  reserveLabel: d,
  iconRoll: u = "up",
  icon: h,
  collapse: v = !1,
  iconWithLabel: S = !0,
  touchReveal: g = !0,
  className: w = "",
  type: T = "button",
  children: $,
  onClick: H,
  onPointerDown: j,
  onPointerUp: R,
  onPointerCancel: Y,
  disabled: I,
  ...te
}) {
  const W = Qn(), F = t ?? (W == null ? void 0 : W.mode) ?? "light", q = n ?? zs(W), ie = oi({ px: 10, py: 6, fs: 12 }, { px: 14, py: 9, fs: 14 }), ue = oi({ px: 12, py: 6, fs: 12 }, { px: 16, py: 9, fs: 14 }), Oe = oi({ px: 12, py: 6, fs: 12 }, { px: 16, py: 10, fs: 14 }), _e = "", xe = "", at = `${l ? "ui-reveal " : ""}ui-press inline-flex items-center font-semibold transition-colors cursor-pointer select-none whitespace-nowrap disabled:opacity-40 disabled:cursor-not-allowed`, he = "rounded", Q = "rounded-[var(--ui-radius-btn)]", ae = {
    light: {
      active: "text-white",
      inactive: "text-zinc-500 hover:text-zinc-900"
    },
    dark: {
      active: "text-zinc-900",
      inactive: "text-zinc-400 hover:text-zinc-200"
    }
  }, Me = {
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
  }, Xe = {
    active: "text-zinc-900",
    inactive: "text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800",
    open: "bg-zinc-800! text-white"
  }, M = {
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
  }, We = { base: `${xe} bg-[var(--ui-btn-solid-bg)] hover:bg-[var(--ui-btn-solid-hover-bg)] border border-[color:var(--ui-btn-solid-border)] hover:border-[color:var(--ui-btn-solid-hover-border)] text-[color:var(--ui-btn-solid-text)]`, open: "bg-[var(--ui-btn-solid-hover-bg)]!" }, nt = {
    light: {
      subtle: { base: `${_e} text-zinc-600 hover:bg-[var(--ui-btn-hover-bg)]`, open: "bg-[var(--ui-btn-hover-bg)]! text-zinc-900" },
      /* The primary fill is the identity header step, mode-independent (the
         app header is always dark chrome). Read from the `data-identity-accent`
         block the button carries, so a neutral modal keeps its project CTA. */
      primary: { base: `${xe} bg-[var(--ui-btn-primary-bg)] hover:bg-[var(--ui-btn-primary-hover-bg)] text-white`, open: "bg-[var(--ui-btn-primary-hover-bg)]!" },
      solid: We,
      /* The outline is painted as an INSET SHADOW, not a border: the button
         keeps `subtle`'s exact box (same padding + height), so the two can sit
         side by side in a toolbar without a 2px step. */
      outline: {
        base: `${_e} text-zinc-700 shadow-[inset_0_0_0_1px_var(--ui-border-strong)] hover:bg-[var(--ui-btn-hover-bg)] hover:text-zinc-900`,
        open: "bg-[var(--ui-btn-hover-bg)]! text-zinc-900"
      },
      "danger-ghost": { base: `${_e} text-rose-600 hover:bg-rose-50`, open: "bg-rose-50!" }
    },
    dark: {
      subtle: { base: `${_e} text-zinc-400 hover:text-zinc-200 hover:bg-[var(--ui-btn-hover-bg)]`, open: "bg-[var(--ui-btn-hover-bg)]! text-zinc-200" },
      primary: { base: `${xe} bg-[var(--ui-btn-primary-bg)] hover:bg-[var(--ui-btn-primary-hover-bg)] text-white`, open: "bg-[var(--ui-btn-primary-hover-bg)]!" },
      solid: We,
      outline: {
        base: `${_e} text-zinc-300 shadow-[inset_0_0_0_1px_var(--ui-border-strong)] hover:bg-[var(--ui-btn-hover-bg)] hover:text-zinc-100`,
        open: "bg-[var(--ui-btn-hover-bg)]! text-zinc-100"
      },
      "danger-ghost": { base: `${_e} text-red-400 hover:bg-rose-950/40`, open: "bg-rose-950/40!" }
    }
  }, ge = te["data-state"] === "open", pe = nt[F][e], kt = e === "primary" || e === "solid" ? ue : e.startsWith("tab") ? Oe : ie, Et = Jt ? { padding: "8px 12px", fontSize: "14px", lineHeight: "20px", border: "1px solid transparent" } : { padding: "6px 8px", fontSize: "12px", lineHeight: "16px", border: "1px solid transparent" }, Je = Ce(6, 8, Zt()), G = Ce(28, 40, Zt()), Ee = q === "emerald" ? "emerald" : q ? "blue" : null, $e = n === "emerald" ? "emerald" : n ? "blue" : (W == null ? void 0 : W.identityAccent) ?? "zinc", ze = "bg-[var(--ui-btn-active-bg)]! text-[color:var(--ui-btn-active-text)]!", fn = {
    info: "bg-blue-600! hover:bg-blue-500! text-white!",
    success: "bg-emerald-600! hover:bg-emerald-500! text-white!",
    warning: "bg-amber-500! hover:bg-amber-400! text-zinc-950!",
    danger: "bg-rose-600! hover:bg-rose-500! text-white!"
  };
  let bt;
  if (e === "tab") {
    const U = ae[F];
    bt = `${he} ${r ? Ee ? Me[Ee].active : U.active : Ee ? Me[Ee][F === "light" ? "inactiveLight" : "inactiveDark"] : U.inactive}`;
  } else if (e === "tab-header") {
    const U = Ee ? r ? M[Ee].active : M[Ee].inactive : r ? Xe.active : Xe.inactive;
    bt = `${he} ${U} ${ge ? Ee ? M[Ee].open : Xe.open : ""}`;
  } else
    bt = `${Q} ${pe.base} ${ge ? pe.open : ""}`, r && (bt = `${bt} ${i === "neutral" ? ze : fn[i]}`);
  const Rt = !!h && !s, lt = s ? { width: G, height: G, padding: 0, gap: 0 } : o === "minimal" ? { ...Et, gap: Rt ? 0 : Je } : { ...kt, gap: Rt ? 0 : Je }, ut = Eo(() => {
  }, I);
  return /* @__PURE__ */ m(
    "button",
    {
      type: T,
      "data-mode": F,
      "data-accent": W == null ? void 0 : W.accent,
      "data-surface": W == null ? void 0 : W.surface,
      "data-identity-accent": $e,
      className: `${at} ${s ? "justify-center" : ""} ${Rt ? "group" : ""} ${bt} ${w}`,
      "aria-pressed": r && !e.startsWith("tab") ? !0 : void 0,
      "data-active": r || void 0,
      style: lt,
      disabled: I,
      onPointerDown: (U) => {
        ut.onPointerDown(U), j == null || j(U);
      },
      onPointerUp: (U) => {
        ut.onPointerUp(U), R == null || R(U);
      },
      onPointerCancel: (U) => {
        ut.onPointerCancel(), Y == null || Y(U);
      },
      onClick: (U) => H == null ? void 0 : H(U),
      ...te,
      children: s ? $ : /* @__PURE__ */ m(
        dc,
        {
          icon: h,
          collapse: v,
          iconWithLabel: S,
          coarseReveal: g,
          active: r && (e.startsWith("tab") || f),
          gap: Je,
          reserve: d,
          roll: u,
          children: $
        }
      )
    }
  );
}
function Wi({
  checked: e,
  indeterminate: t = !1,
  disabled: n = !1,
  indicator: r = "box",
  size: i,
  className: s = ""
}) {
  const o = Zt(), l = i ?? Ce(14, 18, o);
  return r === "check" ? /* @__PURE__ */ m(
    "span",
    {
      "data-selection-check": "check",
      className: `inline-flex shrink-0 items-center justify-center ${n ? "opacity-40" : ""} ${s}`,
      style: { width: l, height: l },
      "aria-hidden": !0,
      children: t ? /* @__PURE__ */ m(Zo, { size: l, strokeWidth: 2.5, className: "text-[color:var(--ui-check-accent)]" }) : e ? /* @__PURE__ */ m(bi, { size: l, strokeWidth: 2.5, className: "text-[color:var(--ui-check-accent)]" }) : null
    }
  ) : /* @__PURE__ */ m(
    "span",
    {
      "data-selection-check": "box",
      className: `inline-flex shrink-0 items-center justify-center ${n ? "opacity-40" : ""} ${s}`,
      "aria-hidden": !0,
      children: /* @__PURE__ */ m(rc, { checked: e, indeterminate: t, size: l })
    }
  );
}
function fc({
  count: e,
  max: t,
  hiddenCount: n = 0,
  onClear: r,
  hero: i,
  clear: s = !0,
  theme: o,
  className: l = ""
}) {
  const f = Zt(), d = Ce(10, 14, f), u = Ce(6, 9, f), h = Ce(11, 13, f), v = o === "light" ? "light" : "dark", S = o === "emerald" ? "emerald" : o === "blue" ? !0 : void 0, g = t !== void 0 ? `${e} of ${t} selected` : `${e} selected`;
  return /* @__PURE__ */ X(
    "div",
    {
      "data-selection-footer": !0,
      className: `shrink-0 flex items-center gap-2 border-t border-[color:var(--ui-menu-border)] ${l}`,
      style: {
        padding: `${u}px ${d}px`,
        background: "var(--ui-menu-bg)",
        backdropFilter: "blur(8px)"
      },
      children: [
        /* @__PURE__ */ X(
          "span",
          {
            "data-selection-count": !0,
            className: "min-w-0 flex-1 truncate tabular-nums text-[color:var(--ui-text-muted)]",
            style: { fontSize: h },
            children: [
              g,
              n > 0 && /* @__PURE__ */ X("span", { className: "text-[color:var(--ui-text-faint)]", children: [
                " · ",
                n,
                " hidden by filter"
              ] })
            ]
          }
        ),
        s && /* @__PURE__ */ m(
          Lr,
          {
            variant: "subtle",
            size: "minimal",
            theme: v,
            cloud: S,
            onMouseDown: (w) => w.preventDefault(),
            onClick: r,
            disabled: e === 0,
            "data-selection-clear": !0,
            children: "Clear"
          }
        ),
        i && /* @__PURE__ */ m(
          Lr,
          {
            variant: "primary",
            size: "minimal",
            theme: v,
            cloud: S,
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
function sr(e) {
  return !!e.isComposing || e.keyCode === 229;
}
function ci(e) {
  return typeof e.pointerId == "number" ? e.pointerId : 0;
}
function No(e) {
  return e.pointerType !== "touch";
}
class hc {
  constructor() {
    Gr(this, "coords", /* @__PURE__ */ new Map());
    Gr(this, "seed", null);
    Gr(this, "decisions", /* @__PURE__ */ new WeakMap());
  }
  /** Seed the baseline with the point of a deliberate trigger/context open. */
  seedAt(t) {
    this.seed = { x: t.x, y: t.y, pointerId: t.pointerId };
  }
  /** Record a pointerdown coordinate (a deliberate press, never a hover). */
  handleDown(t) {
    this.coords.set(ci(t), { x: t.clientX, y: t.clientY });
  }
  /** Forget a cancelled pointer's baseline. */
  handleCancel(t) {
    this.coords.delete(ci(t));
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
    if (!No(t)) return !1;
    const n = ci(t), r = { x: t.clientX, y: t.clientY }, i = this.coords.get(n) ?? (this.seed && (this.seed.pointerId === void 0 || this.seed.pointerId === n) ? this.seed : void 0);
    if (this.coords.set(n, r), i) return i.x !== r.x || i.y !== r.y;
    const s = typeof t.movementX == "number" ? t.movementX : 0, o = typeof t.movementY == "number" ? t.movementY : 0;
    return s !== 0 || o !== 0;
  }
}
const lr = /* @__PURE__ */ new WeakMap(), Ai = /* @__PURE__ */ new WeakMap();
function gc(e) {
  const t = new hc(), n = Ai.get(e);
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
function pc(e) {
  const t = lr.get(e);
  if (t)
    return t.refs += 1, t;
  const n = gc(e);
  return lr.set(e, n), n;
}
function mc(e) {
  const t = lr.get(e);
  t && (t.refs -= 1, !(t.refs > 0) && (t.cleanup(), lr.delete(e), Ai.delete(e)));
}
function bc(e, t) {
  if (!e) return;
  const n = {
    x: t.clientX,
    y: t.clientY,
    ...typeof t.pointerId == "number" ? { pointerId: t.pointerId } : {}
  };
  Ai.set(e, n);
  const r = lr.get(e);
  r && r.guard.seedAt(n);
}
function Ao(e, t) {
  ce(() => {
    if (e)
      return pc(e), () => mc(e);
  }, [e]);
  const n = t == null ? void 0 : t.x, r = t == null ? void 0 : t.y;
  ce(() => {
    !e || n === void 0 || r === void 0 || bc(e, { clientX: n, clientY: r });
  }, [e, n, r]);
}
function Lo(e) {
  const t = e, n = e.target, r = (n == null ? void 0 : n.ownerDocument) ?? (typeof document < "u" ? document : null);
  if (!r || !No(t)) return !1;
  const i = lr.get(r);
  if (i) return i.guard.acceptsMove(e);
  const s = typeof t.movementX == "number" ? t.movementX : 0, o = typeof t.movementY == "number" ? t.movementY : 0;
  return s !== 0 || o !== 0;
}
function vc(e) {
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
function yc(e) {
  const t = vc(e);
  if (!t) return !1;
  const r = t.getBoundingClientRect().top + t.clientTop, i = r + t.clientHeight, s = e.getBoundingClientRect();
  return s.top < r - 0.5 || s.bottom > i + 0.5;
}
function wc(e) {
  var r;
  if (e.pointerType === "touch") return;
  const t = e.target, n = (r = t == null ? void 0 : t.closest) == null ? void 0 : r.call(t, '[role="menuitem"]');
  n && yc(n) && e.preventDefault();
}
const kc = Rn("dark"), xc = Rn({ "data-theme": "dark" });
function Sc() {
  const e = Zt();
  return {
    padding: `${Ce(8, 12, e)}px ${Ce(12, 16, e)}px`,
    fontSize: `${Ce(12, 14, e)}px`,
    lineHeight: `${Ce(18, 22, e)}px`
  };
}
function Tc() {
  const e = Zt();
  return {
    paddingLeft: `${Ce(12, 16, e) + Ce(10, 14, e)}px`
  };
}
function Cc() {
  const e = Zt();
  return {
    padding: `${Ce(6, 9, e)}px ${Ce(12, 16, e)}px ${Ce(2, 3, e)}px`,
    fontSize: `${Ce(10, 11, e)}px`,
    lineHeight: `${Ce(14, 16, e)}px`
  };
}
const Mc = (e) => e ? "px-4 py-3 text-sm" : "px-3 py-2 text-xs", zi = (e) => e ? "px-3 pt-3 pb-2" : "px-3 pt-2 pb-1", Ec = (e) => e ? "text-xs" : "text-[10px]";
function $c(e) {
  const t = Jt && mo() > 0;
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
    headerPad: zi(t),
    headerText: `${zi(t)} font-semibold uppercase tracking-wider ${Ec(t)} ui-label`,
    // Item padding
    itemPad: Mc(t),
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
function Nc(e) {
  const t = [];
  return Nr.Children.forEach(e, (n) => {
    if (typeof n == "string" || typeof n == "number")
      t.push(String(n));
    else if (Nr.isValidElement(n)) {
      const r = n.props.children;
      (typeof r == "string" || typeof r == "number") && t.push(String(r));
    }
  }), t.join(" ").trim();
}
const Ac = Rn({ chain: [], setChain: () => {
}, morph: !0, keyboardOpened: null, setKeyboardOpened: () => {
} }), Ro = Rn(null), Lc = () => mi(Ro);
Rn({ query: "", setQuery: () => {
} });
Rn(null);
function Rc(e) {
  const t = C([]), [n, r] = se(-1), [i, s] = se(!1), [o, l] = se(0), f = D((g) => (t.current = [...t.current, g], l((w) => w + 1), () => {
    t.current = t.current.filter((w) => w !== g), l((w) => w + 1);
  }), []), d = C(-1), u = C(!1), h = D((g, w) => {
    const T = w === "pointer";
    d.current === g && u.current === T || (d.current = g, u.current = T, r(g), s(T));
  }, []), v = D(() => {
    u.current && (u.current = !1, d.current = -1, s(!1), r(-1));
  }, []);
  return me(() => ({
    /* A `filter` (the searchable query) narrows the exposed items — hidden
       rows drop out of indexing entirely, so the single highlight, the
       arrows and the typeahead all operate on the VISIBLE set only. */
    items: t.current,
    /* The unfiltered registration order — multi-select commits in catalogue
       order even when the query hides some selected rows. */
    allItems: t.current,
    highlightedIndex: n,
    pointerDriven: i,
    register: f,
    setHighlighted: h,
    pointerLeave: v
  }), [n, i, o, f, h, v, e]);
}
function Dc(e, t, n, r) {
  const i = C(-1);
  i.current = t.highlightedIndex;
  const s = C(t);
  s.current = t;
  const o = C(e);
  o.current = e;
  const l = C(r);
  l.current = r;
  const f = C({ text: "", time: 0 }), d = C(!1);
  d.current || (d.current = !0, n.current = (u) => {
    var w, T, $, H, j, R;
    if (!o.current) return;
    const h = (w = l.current) == null ? void 0 : w.onSelectAll;
    if (h && (u.metaKey || u.ctrlKey) && u.key.toLowerCase() === "a") {
      u.preventDefault(), u.stopImmediatePropagation(), h();
      return;
    }
    const v = u.target;
    if (!!v && !!v.closest("input, textarea, [contenteditable]") && (u.key.length === 1 || u.key === "Enter" || u.key === "Escape")) {
      const Y = ($ = (T = l.current) == null ? void 0 : T.onFieldKey) == null ? void 0 : $.call(T, u);
      (!!((H = l.current) != null && H.onFieldKey) || s.current.items.length > 0) && (u.stopImmediatePropagation(), Y && u.preventDefault());
      return;
    }
    const g = s.current.items;
    if (g.length !== 0) {
      if (u.key === "ArrowDown" || u.key === "ArrowUp") {
        u.preventDefault(), u.stopImmediatePropagation();
        const Y = u.key === "ArrowDown" ? 1 : -1, I = (i.current + Y + g.length) % g.length;
        s.current.setHighlighted(I, "keyboard");
      } else if (u.key === "ArrowRight") {
        u.preventDefault(), u.stopImmediatePropagation();
        const Y = i.current;
        Y >= 0 && Y < g.length && g[Y].submenu && g[Y].activate();
      } else if (u.key === "ArrowLeft")
        u.preventDefault(), u.stopImmediatePropagation(), (R = (j = l.current) == null ? void 0 : j.onCloseSub) == null || R.call(j);
      else if (u.key === "Enter" || u.key === " ") {
        u.preventDefault(), u.stopImmediatePropagation();
        const Y = i.current;
        Y >= 0 && Y < g.length && g[Y].activate();
      } else if (u.key.length === 1 && !u.ctrlKey && !u.metaKey && !u.altKey) {
        u.preventDefault(), u.stopImmediatePropagation();
        const Y = Date.now(), I = (Y - f.current.time > 500 ? "" : f.current.text) + u.key.toLowerCase();
        if (f.current = { text: I, time: Y }, !I) return;
        const te = i.current + 1;
        for (let W = 0; W < g.length; W++) {
          const F = (te + W) % g.length;
          if (g[F].label.toLowerCase().startsWith(I)) {
            s.current.setHighlighted(F, "keyboard");
            return;
          }
        }
      }
    }
  });
}
function Ic(e, t, n, r, i, s, o) {
  const l = C(t);
  l.current = t;
  const f = C(e);
  f.current = e;
  const d = C(i);
  d.current = i;
  const u = C(o == null ? void 0 : o.ignoreFields);
  u.current = o == null ? void 0 : o.ignoreFields;
  const h = C(o == null ? void 0 : o.selectAll);
  h.current = o == null ? void 0 : o.selectAll;
  const v = C(!1);
  v.current || (v.current = !0, s.current = (S) => {
    if (!f.current || d.current) return;
    const g = r.current;
    if (g && g.contains(S.target)) return;
    if (h.current && (S.metaKey || S.ctrlKey) && S.key.toLowerCase() === "a") {
      S.preventDefault(), S.stopImmediatePropagation(), n.current(S);
      return;
    }
    if (u.current) {
      const T = S.target;
      if (T && T.closest("input, textarea, [contenteditable]")) return;
    }
    l.current.items.length === 0 || !(S.key === "ArrowDown" || S.key === "ArrowUp" || S.key === "ArrowLeft" || S.key === "ArrowRight" || S.key === "Enter" || S.key === " " || S.key.length === 1 && !S.ctrlKey && !S.metaKey && !S.altKey) || (S.preventDefault(), S.stopImmediatePropagation(), n.current(S));
  });
}
function Pc(e, t) {
  const n = C(e);
  n.current = e;
  const r = C(!1);
  r.current || (r.current = !0, t.current = (i) => {
    if (!n.current) return;
    const s = i.currentTarget, o = s.querySelector("[data-menu-items]") ?? s;
    o.scrollHeight > o.clientHeight && (i.preventDefault(), o.scrollTop += i.deltaY);
  });
}
const nr = 8, Hc = ({ open: e, x: t, y: n, onClose: r, children: i, containerRef: s, label: o = "Context menu", theme: l, morph: f = !0 }) => {
  const d = Qn(), u = l ? { theme: l, attrs: { "data-theme": l } } : d ? Ws(void 0, d) : { theme: "light", attrs: { "data-theme": "light" } }, { theme: h } = u, v = Zt(), S = Ce(12, 14, v), g = C(null), w = wo(), [T, $] = se(!1), [H, j] = se([]), [R, Y] = se(null), I = Rc();
  Ao((w == null ? void 0 : w.document) ?? null, e ? { x: t, y: n } : null), ce(() => {
    if (e)
      return I.setHighlighted(-1, "keyboard"), As(r);
  }, [e, r]);
  const te = C({ left: t, top: n });
  e && (te.current = { left: t, top: n });
  const W = D(() => ({ left: te.current.left, top: te.current.top, width: 0, height: 0 }), []), F = Ni({
    visible: !0,
    morph: f,
    anchor: W,
    cloneOnUnmount: !0
  }), q = C(() => {
  }), ie = C(() => {
  }), ue = C(() => {
  });
  Dc(e, I, q), wt(() => {
    if (!e || I.highlightedIndex < 0 || I.pointerDriven) return;
    const he = g.current;
    Ar(
      he == null ? void 0 : he.querySelector(`[data-ei="${I.highlightedIndex}"]`),
      "nearest",
      he
    );
  }, [e, I.highlightedIndex, I.pointerDriven]), Pc(e, ie), Ic(e, I, q, g, H.length > 0, ue);
  const Oe = C(null), _e = D((he) => {
    var Q;
    if (he) {
      he.addEventListener("keydown", q.current, { capture: !0 }), he.addEventListener("wheel", ie.current, { passive: !1 });
      const ae = he.ownerDocument;
      Oe.current = ae, ae.addEventListener("keydown", ue.current, { capture: !0 });
    } else
      (Q = Oe.current) == null || Q.removeEventListener("keydown", ue.current, { capture: !0 }), Oe.current = null;
    g.current = he, $(!!he), F(he);
  }, [F]), [xe, at] = se(null);
  return wt(() => {
    var G;
    if (!e || !T || !g.current) return;
    const he = g.current, Q = he.offsetWidth, ae = he.offsetHeight, Me = w ?? null, M = (Me ? ar(Me) : { usable: { x: 0, y: 0, width: 0, height: 0 } }).usable, We = (G = s == null ? void 0 : s.current) == null ? void 0 : G.getBoundingClientRect(), nt = We ? Math.min(We.right, M.x + M.width) : M.x + M.width, ge = We ? Math.min(We.bottom, M.y + M.height) : M.y + M.height, pe = We ? Math.max(We.left, M.x) : M.x, kt = We ? Math.max(We.top, M.y) : M.y;
    let Et = Math.max(kt + nr, te.current.top), Je = Math.max(pe + nr, te.current.left);
    Je + Q > nt && (Je = Math.max(pe + nr, nt - Q - nr)), Et + ae > ge && (Et = Math.max(kt + nr, ge - ae - nr)), at({ left: Je, top: Et });
  }, [e, T, t, n, s]), e ? /* @__PURE__ */ X(ir.Root, { open: e, onOpenChange: (he) => {
    he || r();
  }, modal: !1, children: [
    /* @__PURE__ */ m(ir.Trigger, { asChild: !0, children: /* @__PURE__ */ m("span", { style: { position: "fixed", inset: 0 }, "aria-hidden": "true" }) }),
    /* @__PURE__ */ m(ir.Portal, { children: /* @__PURE__ */ m(kc.Provider, { value: h, children: /* @__PURE__ */ m(xc.Provider, { value: u.attrs, children: /* @__PURE__ */ m(Ac.Provider, { value: { chain: H, setChain: j, morph: f, keyboardOpened: R, setKeyboardOpened: Y }, children: /* @__PURE__ */ m(Ro.Provider, { value: I, children: /* @__PURE__ */ m(
      ir.Content,
      {
        ref: _e,
        onPointerMoveCapture: wc,
        ...u.attrs,
        "aria-label": o,
        "aria-labelledby": void 0,
        "data-ui-fixed": !0,
        className: "fixed ui-menu rounded-lg shadow-xl p-1 z-[9999] min-w-[180px] max-h-[85vh] overflow-y-auto scrollbar-custom",
        style: {
          fontSize: S,
          left: (xe == null ? void 0 : xe.left) ?? te.current.left,
          top: (xe == null ? void 0 : xe.top) ?? te.current.top,
          touchAction: "manipulation"
        },
        onPointerLeave: I.pointerLeave,
        children: i
      }
    ) }) }) }) }) })
  ] }) : null;
}, kr = ({ onClick: e, variant: t = "default", icon: n, disabled: r = !1, selected: i = !1, trailing: s, children: o }) => {
  const l = Zt(), f = { padding: `${Ce(8, 12, l)}px ${Ce(12, 16, l)}px`, fontSize: Ce(12, 14, l) }, d = Lc(), u = C(d);
  u.current = d;
  const h = C(null), v = Mo();
  ce(() => {
    var T;
    const w = { label: Nc(o), activate: () => {
      r || e();
    } };
    return h.current = w, (T = u.current) == null ? void 0 : T.register(w);
  }, []);
  const S = d && h.current ? d.items.indexOf(h.current) : -1, g = !r && S >= 0 && S === d.highlightedIndex;
  return /* @__PURE__ */ X(
    ir.Item,
    {
      "data-ei": S >= 0 ? S : void 0,
      onClick: (w) => {
        if (!r) {
          if (v.takeGhost()) {
            w.preventDefault();
            return;
          }
          e();
        }
      },
      onPointerMove: (w) => {
        !r && d && S >= 0 && Lo(w.nativeEvent) && d.setHighlighted(S, "pointer");
      },
      onTouchStart: () => {
      },
      disabled: r,
      style: f,
      className: `w-full text-left flex items-center gap-2 rounded cursor-pointer ${r ? "opacity-40 cursor-default" : t === "danger" ? "ui-item ui-item-danger" : "ui-item"} ${i ? "ui-item-selected" : ""} ${g ? "ui-item-highlighted" : ""}`,
      children: [
        n,
        /* @__PURE__ */ m("span", { className: "flex-1 truncate", children: o }),
        s && /* @__PURE__ */ m("span", { className: "shrink-0 ml-1 flex items-center", children: s })
      ]
    }
  );
}, qi = () => /* @__PURE__ */ m(ir.Separator, { className: "ui-sep my-1" });
function Do(e = "light") {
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
function Oc(e = "zinc") {
  switch (e) {
    case "blue":
      return "#2563eb";
    case "emerald":
      return "#059669";
    default:
      return "#52525b";
  }
}
function Fc(e = {}) {
  const { fontSize: t = 12, mode: n = "light", accent: r = "#2563eb", overrides: i } = e, s = Xo(), o = n === "light";
  return {
    ...s,
    accentColor: r,
    accentFg: "#ffffff",
    accentLight: o ? "#dbeafe" : "#3f3f46",
    textDark: o ? "#18181b" : "#ffffff",
    textMedium: o ? "#71717a" : "#a1a1aa",
    textLight: o ? "#a1a1aa" : "#71717a",
    textBubble: o ? "#18181b" : "#ffffff",
    bgIconHeader: o ? "#ffffff" : "#27272a",
    fgIconHeader: o ? "#52525b" : "#a1a1aa",
    textHeader: o ? "#71717a" : "#a1a1aa",
    textHeaderSelected: "#ffffff",
    bgCell: o ? "#ffffff" : "#18181b",
    bgCellMedium: o ? "#fafafa" : "#1c1c1f",
    bgHeader: o ? "#ffffff" : "#27272a",
    bgHeaderHasFocus: o ? "#e4e4e7" : "#3f3f46",
    bgHeaderHovered: o ? "#f4f4f5" : "#3f3f46",
    bgBubble: o ? "#f4f4f5" : "#27272a",
    bgBubbleSelected: o ? "#dbeafe" : "#3f3f46",
    bgSearchResult: o ? "#fef08a" : "#713f12",
    borderColor: o ? "#e4e4e7" : "#3f3f46",
    drilldownBorder: o ? "#e4e4e7" : "#3f3f46",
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
    glideMutedFocusColor: o ? "#71717a" : "#a1a1aa",
    ...i
  };
}
function _c(e = 12, t) {
  const n = Qn(), r = (n == null ? void 0 : n.mode) ?? "light";
  return me(() => {
    const i = Oc((n == null ? void 0 : n.accent) ?? "zinc");
    return {
      theme: Fc({ fontSize: e, mode: r, accent: i, overrides: t }),
      cellColors: Do(r),
      mode: r
    };
  }, [r, n == null ? void 0 : n.accent, e]);
}
const Bc = ["validation", "override", "link", "note"], Kc = ["error", "warning", "info"], fi = 26, Gc = 8, Wc = {
  validation: "error",
  override: "warning",
  link: "info",
  note: "info"
}, ji = { error: 3, warning: 2, info: 1 }, Yi = { validation: 4, override: 3, link: 2, note: 1 };
function zc(e) {
  return e.severity && Kc.includes(e.severity) ? e.severity : Wc[e.kind] ?? "info";
}
function Io(e) {
  if (e == null || !Number.isFinite(e)) return 1;
  const t = Math.floor(e);
  return t <= 0 ? 0 : t;
}
function Cr(e) {
  const t = [], n = /* @__PURE__ */ new Map();
  for (const S of e ?? []) {
    if (!S) continue;
    const g = String(S.label ?? "").trim(), w = Io(S.count);
    if (!g || w <= 0) continue;
    const T = Bc.includes(S.kind) ? S.kind : "note", $ = zc({ kind: T, severity: S.severity }), H = S.detail == null ? void 0 : String(S.detail).trim() || void 0, j = `${T}\0${$}\0${g}\0${H ?? ""}`, R = n.get(j);
    if (R !== void 0) {
      t[R] = { ...t[R], count: t[R].count + w };
      continue;
    }
    n.set(j, t.length), t.push({ kind: T, severity: $, label: g, count: w, ...H ? { detail: H } : {} });
  }
  t.sort((S, g) => ji[g.severity] - ji[S.severity] || Yi[g.kind] - Yi[S.kind] || S.label.localeCompare(g.label));
  let r = 0, i = 0, s = 0, o = 0;
  for (const S of t)
    o += S.count, S.severity === "error" ? r += S.count : S.severity === "warning" ? i += S.count : s += S.count;
  const l = t[0] ?? null, f = [];
  r > 0 && f.push(`${r} ${r === 1 ? "error" : "errors"}`), i > 0 && f.push(`${i} ${i === 1 ? "warning" : "warnings"}`), s > 0 && f.push(`${s} ${s === 1 ? "note" : "notes"}`);
  const d = t.map((S) => {
    const g = S.count > 1 ? ` (×${S.count})` : "", w = S.detail ? ` — ${S.detail}` : "";
    return `${S.label}${g}${w}`;
  }).join("; "), u = f.length > 0 ? `${f.join(", ")}${d ? ` · ${d}` : ""}` : "", h = l ? `${l.label}${l.count > 1 ? ` ×${l.count}` : ""}` : "", v = t.length > 1 ? ` +${t.length - 1} more` : "";
  return {
    items: t,
    primary: l,
    errorCount: r,
    warningCount: i,
    infoCount: s,
    totalCount: o,
    hasErrors: r > 0,
    text: u,
    shortText: `${h}${v}`.trim()
  };
}
function qc(e) {
  const t = Io(e);
  return t > 9 ? "9+" : String(t);
}
function jc(e, t = "light") {
  return e === "error" ? t === "dark" ? "#fca5a5" : "#b91c1c" : e === "warning" ? t === "dark" ? "#fbbf24" : "#b45309" : t === "dark" ? "#93c5fd" : "#1d4ed8";
}
function Yc(e, t = fi) {
  const n = Math.max(0, e.width), r = Math.max(0, e.height), i = Math.min(n, Math.max(0, t)), s = Math.min(Gc, Math.max(0, r * 0.35)), o = Math.max(0, r - s), l = Math.max(8, Math.min(12, o - 4)), d = i >= l + 11 ? n - i + 2 : n - i + Math.max(0, (i - l) / 2), u = Math.max(0, (o - l) / 2);
  return {
    laneX: n - i,
    laneWidth: i,
    markerX: d,
    markerY: u,
    markerSize: l,
    bottomGuard: s
  };
}
function Ui(e, t, n, r, i, s) {
  const o = Math.min(s, r / 2, i / 2);
  e.beginPath(), e.moveTo(t + o, n), e.lineTo(t + r - o, n), e.quadraticCurveTo(t + r, n, t + r, n + o), e.lineTo(t + r, n + i - o), e.quadraticCurveTo(t + r, n + i, t + r - o, n + i), e.lineTo(t + o, n + i), e.quadraticCurveTo(t, n + i, t, n + i - o), e.lineTo(t, n + o), e.quadraticCurveTo(t, n, t + o, n), e.closePath();
}
function Uc(e, t, n, r = "light") {
  const i = n.primary;
  if (!i) return;
  const { rect: s, theme: o } = t, l = Yc(s);
  if (l.laneWidth < 12) return;
  const f = jc(i.severity, r), d = s.x + l.laneX, u = s.x + l.markerX, h = s.y + l.markerY, v = l.markerSize, S = !!t.highlighted || (t.hoverAmount ?? 0) > 0.05;
  e.save(), e.globalAlpha = 1, S && (e.fillStyle = f, e.globalAlpha = 0.13, Ui(e, d + 1, s.y + 2, l.laneWidth - 2, s.height - l.bottomGuard - 4, 4), e.fill(), e.globalAlpha = 1), e.strokeStyle = f, e.fillStyle = f, e.lineWidth = 1.25, e.lineCap = "round", e.lineJoin = "round";
  const g = u + v / 2, w = h + v / 2, T = v * 0.42;
  if (i.kind === "validation" ? (i.severity === "error" ? (e.beginPath(), e.arc(g, w, T, 0, Math.PI * 2), e.stroke()) : (e.beginPath(), e.moveTo(g, w - T), e.lineTo(g + T, w + T * 0.86), e.lineTo(g - T, w + T * 0.86), e.closePath(), e.stroke()), e.beginPath(), e.moveTo(g, w - T * 0.46), e.lineTo(g, w + T * 0.12), e.stroke(), e.beginPath(), e.arc(g, w + T * 0.52, 0.75, 0, Math.PI * 2), e.fill()) : i.kind === "override" ? (e.beginPath(), e.moveTo(g, w - T), e.lineTo(g + T, w), e.lineTo(g, w + T), e.lineTo(g - T, w), e.closePath(), e.stroke(), e.beginPath(), e.arc(g, w, 1.25, 0, Math.PI * 2), e.fill()) : i.kind === "link" ? (e.beginPath(), e.arc(g - T * 0.38, w, T * 0.56, 0, Math.PI * 2), e.stroke(), e.beginPath(), e.arc(g + T * 0.38, w, T * 0.56, 0, Math.PI * 2), e.stroke()) : (e.beginPath(), Ui(e, g - T, w - T * 0.86, T * 2, T * 1.72, 2), e.stroke(), e.beginPath(), e.moveTo(g - T * 0.48, w - T * 0.34), e.lineTo(g + T * 0.48, w - T * 0.34), e.moveTo(g - T * 0.48, w + T * 0.16), e.lineTo(g + T * 0.22, w + T * 0.16), e.stroke()), i.count > 1) {
    const $ = qc(i.count);
    e.font = `600 9px ${o.fontFamily}`, e.textAlign = "left", e.textBaseline = "middle", e.fillText($, u + l.markerSize + 1, w + 0.5);
  }
  e.restore();
}
const Vc = {
  light: "rgba(24, 24, 27, 0.03)",
  dark: "rgba(0, 0, 0, 0.22)"
};
function Xc(e, t) {
  return e !== void 0 ? e ?? null : t ?? null;
}
function Qc(e) {
  return !(!e.focusMode || e.focusRow == null || e.row === e.focusRow || e.highlighted || e.priority);
}
function Jc(e = "light") {
  return Vc[e];
}
const Zc = {
  validation: "Validation",
  override: "Override",
  link: "Link",
  note: "Note"
};
function ea(e) {
  return e === "error" ? "text-[color:var(--ui-danger-text)]" : e === "warning" ? "text-[color:var(--ui-warning-text,var(--ui-text-strong))]" : "text-[color:var(--ui-text-muted)]";
}
function ta({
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
  return e === "validation" ? /* @__PURE__ */ X("svg", { ...r, children: [
    t === "error" ? /* @__PURE__ */ m("circle", { cx: "12", cy: "12", r: "8.5" }) : /* @__PURE__ */ m("path", { d: "M12 4 20.5 19H3.5Z" }),
    /* @__PURE__ */ m("path", { d: "M12 8.2v4.4" }),
    /* @__PURE__ */ m("path", { d: "M12 15.7h.01" })
  ] }) : e === "override" ? /* @__PURE__ */ X("svg", { ...r, children: [
    /* @__PURE__ */ m("path", { d: "M12 3.5 20.5 12 12 20.5 3.5 12Z" }),
    /* @__PURE__ */ m("path", { d: "M12 12h.01" })
  ] }) : e === "link" ? /* @__PURE__ */ X("svg", { ...r, children: [
    /* @__PURE__ */ m("circle", { cx: "9", cy: "12", r: "4.2" }),
    /* @__PURE__ */ m("circle", { cx: "15", cy: "12", r: "4.2" })
  ] }) : /* @__PURE__ */ X("svg", { ...r, children: [
    /* @__PURE__ */ m("rect", { x: "4", y: "5", width: "16", height: "12", rx: "2" }),
    /* @__PURE__ */ m("path", { d: "M7.5 9h9M7.5 12.5h6" })
  ] });
}
function Vi({
  annotations: e,
  summary: t,
  compact: n = !1,
  className: r = "",
  testId: i
}) {
  const s = me(() => t ?? Cr(e), [t, e]);
  return s.items.length === 0 ? null : /* @__PURE__ */ m(
    "ul",
    {
      "data-glide-annotation-summary": "",
      "data-testid": i,
      "aria-label": s.text,
      className: `flex min-w-0 flex-col ${n ? "gap-1" : "gap-1.5"} ${r}`,
      children: s.items.map((o, l) => /* @__PURE__ */ X(
        "li",
        {
          "data-annotation-kind": o.kind,
          "data-annotation-severity": o.severity,
          className: "flex min-w-0 items-start gap-1.5",
          children: [
            /* @__PURE__ */ m("span", { className: `mt-[1px] shrink-0 ${ea(o.severity)}`, children: /* @__PURE__ */ m(ta, { kind: o.kind, severity: o.severity, size: n ? 13 : 14 }) }),
            /* @__PURE__ */ X("span", { className: "min-w-0 flex-1", children: [
              /* @__PURE__ */ X("span", { className: `flex flex-wrap items-baseline gap-x-1.5 gap-y-0 ${n ? "text-[11px]" : "text-xs"}`, children: [
                /* @__PURE__ */ m("span", { className: "shrink-0 text-[10px] font-medium uppercase tracking-wide text-[color:var(--ui-text-faint)]", children: Zc[o.kind] ?? o.kind }),
                /* @__PURE__ */ m("span", { className: "min-w-0 break-words font-medium leading-snug text-[color:var(--ui-text-strong)]", children: o.label }),
                o.count > 1 && /* @__PURE__ */ X(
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
              o.detail && /* @__PURE__ */ m("span", { className: "mt-0.5 block break-words text-[11px] leading-4 text-[color:var(--ui-text-muted)]", children: o.detail })
            ] })
          ]
        },
        `${o.kind}:${o.severity}:${o.label}:${l}`
      ))
    }
  );
}
function Xi({
  open: e,
  anchorRect: t,
  anchorRef: n,
  label: r,
  interactive: i = !1,
  onClose: s,
  children: o,
  dataAttr: l = "data-glide-peek",
  panelRef: f,
  role: d,
  testId: u,
  mode: h
}) {
  const [v, S] = se(null), g = C(null), w = f ?? g, T = C(null), $ = Vr(), j = Ci() ?? ($ == null ? void 0 : $.body) ?? null, R = Qn(), Y = t ? `${t.left},${t.top},${t.width},${t.height}` : "", I = me(
    () => ({ current: t }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [Y]
  );
  I.current = t, ce(() => {
    e || S(null);
  }, [e]), To({
    anchorRef: n,
    panelRef: w,
    open: e,
    anchorRectRef: I,
    gap: 6,
    maxHeight: 320,
    minHeight: 40,
    onPosition: S
  });
  const te = Ni({
    visible: e,
    anchor: () => t,
    ref: w,
    cloneOnUnmount: !1
  });
  if (ce(() => {
    if (!e || !i) return;
    const q = requestAnimationFrame(() => {
      var ie;
      return (ie = T.current) == null ? void 0 : ie.focus();
    });
    return () => cancelAnimationFrame(q);
  }, [e, i]), !e || !t || !j) return null;
  const W = d ?? (i ? "region" : "tooltip"), F = Math.min(360, Math.max(180, t.width));
  return go(
    /* @__PURE__ */ X(
      "div",
      {
        ref: te,
        "data-mode": h ?? (R == null ? void 0 : R.mode),
        "data-accent": R == null ? void 0 : R.accent,
        "data-surface": R == null ? void 0 : R.surface,
        "data-context": R == null ? void 0 : R.context,
        "data-testid": u,
        [l]: "",
        role: W,
        "aria-label": r,
        style: {
          position: "fixed",
          top: (v == null ? void 0 : v.top) ?? 0,
          left: Math.max(8, (v == null ? void 0 : v.left) ?? 8),
          width: "max-content",
          minWidth: Math.min(F, 320),
          maxWidth: "min(360px, calc(100vw - 16px))",
          maxHeight: (v == null ? void 0 : v.maxH) ?? 320,
          zIndex: 10001,
          pointerEvents: i ? "auto" : "none",
          visibility: v != null && v.ready ? "visible" : "hidden"
        },
        className: "click-outside-ignore flex flex-col overflow-hidden rounded-lg border border-[color:var(--ui-border)] bg-[var(--ui-panel-bg)] text-[color:var(--ui-text)] shadow-2xl",
        onPointerDown: (q) => q.stopPropagation(),
        onMouseDown: (q) => {
          i && q.preventDefault(), q.stopPropagation();
        },
        onClick: (q) => q.stopPropagation(),
        children: [
          i && /* @__PURE__ */ X("div", { className: "flex shrink-0 items-center justify-between gap-2 border-b border-[color:var(--ui-border)] px-2.5 py-1.5", children: [
            /* @__PURE__ */ m("span", { className: "min-w-0 truncate text-[11px] font-semibold text-[color:var(--ui-text-strong)]", children: r }),
            /* @__PURE__ */ m(
              "button",
              {
                ref: T,
                type: "button",
                "aria-label": "Close preview",
                "data-glide-peek-close": "",
                onClick: () => s == null ? void 0 : s(),
                className: "inline-flex h-6 w-6 shrink-0 items-center justify-center rounded text-[color:var(--ui-text-muted)] transition-colors hover:bg-[var(--ui-card-hover)] hover:text-[color:var(--ui-text-strong)] active:bg-[var(--ui-card-hover)] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[color:var(--ui-accent-solid)]",
                children: /* @__PURE__ */ m("svg", { width: "13", height: "13", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", "aria-hidden": "true", children: /* @__PURE__ */ m("path", { d: "M6 6l12 12M18 6 6 18" }) })
              }
            )
          ] }),
          /* @__PURE__ */ m("div", { className: "scrollbar-custom min-h-0 flex-1 overflow-y-auto px-2.5 py-2", children: o })
        ]
      }
    ),
    j
  );
}
function Po(e, t = {}) {
  return {
    kind: ct.Text,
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
function bl(e, t = {}) {
  return Po(e, {
    ...t,
    selectionRange: e.length > 0 ? [0, e.length] : void 0
  });
}
function vl(e, t = {}) {
  return Po(e, { ...t, allowOverlay: !1, readonly: !0, cursor: t.cursor ?? "default", role: t.role ?? "read-only" });
}
function na(e = {}) {
  return {
    kind: ct.Text,
    data: "",
    displayData: "",
    allowOverlay: !1,
    readonly: !0,
    glideRole: "action",
    cursor: e.readonly ? "default" : "pointer",
    themeOverride: e.hovered && e.hoverBg ? { bgCell: e.hoverBg, bgCellMedium: e.hoverBg } : void 0
  };
}
function ra(e, t, n, r) {
  var s, o;
  const i = [];
  for (let l = n.y; l < n.y + n.height; l++) {
    if (l >= e.length) continue;
    const f = [];
    for (let d = n.x; d < n.x + n.width; d++) {
      const u = (s = t[d]) == null ? void 0 : s.key;
      !u || u === "actions" || f.push(r && !r(l, d) ? "" : String(((o = e[l]) == null ? void 0 : o[u]) ?? ""));
    }
    i.push(f.join("	"));
  }
  return i.join(`
`);
}
function ia(e, t, n, r) {
  var o, l;
  const i = [], s = [];
  for (let f = n.y; f < n.y + n.height; f++) {
    if (f >= e.length) continue;
    const d = [];
    for (let u = n.x; u < n.x + n.width; u++) {
      const h = (o = t[u]) == null ? void 0 : o.key;
      if (!h || h === "actions") continue;
      const v = r ? r(f, u) : !0;
      d.push(v ? String(((l = e[f]) == null ? void 0 : l[h]) ?? "") : ""), v && s.push({ row: f, colKey: h });
    }
    i.push(d.join("	"));
  }
  return { text: i.join(`
`), committers: s };
}
function yl(e, t) {
  const { bg: n, text: r } = typeof t == "string" ? { bg: t, text: void 0 } : t, i = e.themeOverride ?? {}, s = {
    ...e,
    themeOverride: {
      ...i,
      bgCell: n,
      bgCellMedium: n,
      ...r === void 0 ? {} : { textDark: r }
    }
  };
  return delete s.glideRoleBg, s;
}
function oa(e, t) {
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
function Qi(e, t) {
  const n = [];
  for (const r of e)
    r >= 0 && r < t && n.push(r);
  return n;
}
function sa(e, t, n) {
  var i;
  if (!e) return null;
  const r = (i = e.current) == null ? void 0 : i.range;
  if (r && r.width > 0 && r.height > 0)
    return { x: r.x, y: r.y, width: r.width, height: r.height };
  if (e.rows.length > 0) {
    const s = Qi(e.rows, t);
    return s.length === 0 ? null : { x: 0, y: s[0], width: n, height: s[s.length - 1] - s[0] + 1 };
  }
  if (e.columns.length > 0) {
    const s = Qi(e.columns, n);
    return s.length === 0 ? null : { x: s[0], y: 0, width: s[s.length - 1] - s[0] + 1, height: t };
  }
  return null;
}
function ca(e, t, n, r) {
  var l;
  const i = [], s = e.x, o = e.x + e.width;
  for (let f = e.y; f < e.y + e.height; f++)
    for (let d = s; d < o; d++) {
      const u = (l = t[d]) == null ? void 0 : l.key;
      u && u !== "actions" && i.push({ row: f, colKey: u, val: n });
    }
  return i;
}
function aa(e, t, n, r, i) {
  var d;
  const s = [];
  if (t.length === 0) return s;
  const o = i && i.height > t.length ? i.height : t.length, l = Math.max(...t.map((u) => u.length)), f = i && i.width > l ? i.width : l;
  for (let u = 0; u < o; u++) {
    const h = t[u % t.length], v = e[1] + u;
    if (v >= n) continue;
    const S = h.length || 1;
    for (let g = 0; g < f; g++) {
      const w = e[0] + g, T = (d = r[w]) == null ? void 0 : d.key;
      !T || T === "actions" || s.push({ row: v, colKey: T, val: h[g % S] ?? "" });
    }
  }
  return s;
}
function la(e, t, n) {
  var i;
  const r = [];
  for (let s = e.y; s < e.y + e.height; s++)
    for (let o = e.x; o < e.x + e.width; o++) {
      const l = (i = t[o]) == null ? void 0 : i.key;
      l && n.has(l) && r.push({ row: s, colKey: l, val: "" });
    }
  return r;
}
function ua(e) {
  return e.split(/\r\n|\n|\r/).map((t) => t.split("	"));
}
function Ji(e, t, n) {
  if (!Number.isInteger(t) || !Number.isInteger(n)) return null;
  const r = e[t], i = e[n];
  return !r || !i || r === i ? null : { fromKey: r, toKey: i };
}
function Yr(e = "md") {
  const t = Jt && mo() > 0;
  return e === "sm" ? `${t ? "px-3 py-2 text-sm" : "px-2 py-1.5 text-xs"} ui-input ui-touch-editable` : `${t ? "px-4 py-3 text-sm" : "px-3 py-1.5 text-xs"} ui-input ui-touch-editable`;
}
const da = "a[href], area[href], button, input, select, textarea, [tabindex]";
function Zi(e) {
  const t = e.ownerDocument.defaultView;
  if (!t || !(e instanceof t.HTMLElement) || e.matches(":disabled") || e.getAttribute("aria-disabled") === "true" || e.closest("[inert]") || e.hidden) return !1;
  const n = e.getAttribute("tabindex");
  if (n !== null && Number(n) < 0) return !1;
  const r = t.getComputedStyle(e);
  return r.display === "none" || r.visibility === "hidden" ? !1 : e.getClientRects().length > 0;
}
function Ho(e) {
  if (!e) return !0;
  const t = e.ownerDocument, n = t.activeElement;
  return !n || n === t.body || n === t.documentElement ? !0 : e.contains(n);
}
function Oo(e, t) {
  if (t && Zi(t)) {
    t.focus();
    return;
  }
  const n = e == null ? void 0 : e.firstElementChild;
  if (n) {
    for (const r of n.querySelectorAll(da))
      if (Zi(r)) {
        r.focus();
        return;
      }
  }
}
function Li({
  expanded: e,
  collapsedWidth: t,
  expandedWidth: n,
  trigger: r,
  field: i,
  rootRef: s,
  shrink: o = !1,
  stretch: l = !1,
  className: f = "",
  style: d,
  ...u
}) {
  const h = C(null), v = C(null), [S, g] = se(null), w = (I) => {
    h.current = I, typeof s == "function" ? s(I) : s && (s.current = I);
  };
  wt(() => {
    if (e) return;
    const I = h.current;
    if (!I || (v.current = I.getBoundingClientRect().width, typeof ResizeObserver > "u")) return;
    const te = new ResizeObserver(() => {
      v.current = I.getBoundingClientRect().width;
    });
    return te.observe(I), () => te.disconnect();
  }, [e]), wt(() => {
    if (!e || t !== "auto") {
      g(null);
      return;
    }
    g(v.current);
    const I = requestAnimationFrame(() => g(null));
    return () => cancelAnimationFrame(I);
  }, [e, t]);
  const [T, $] = se(!1), [H, j] = se(null), R = C(!1);
  wt(() => {
    if (e) {
      R.current = !0, $(!1), j(null);
      return;
    }
    if (!R.current || t !== "auto") return;
    R.current = !1, $(!0);
    let I = 0, te = 0;
    return (() => {
      var ie;
      const F = (ie = h.current) == null ? void 0 : ie.firstElementChild, q = (F == null ? void 0 : F.getBoundingClientRect().width) ?? 0;
      q > 0 ? (I = requestAnimationFrame(() => j(q)), te = window.setTimeout(() => {
        $(!1), j(null);
      }, Kn + 30)) : $(!1);
    })(), () => {
      cancelAnimationFrame(I), window.clearTimeout(te);
    };
  }, [e, t]);
  const Y = e ? S ?? n : T ? H ?? n : t === "auto" ? "auto" : t;
  return /* @__PURE__ */ X(
    "div",
    {
      ...u,
      ref: w,
      className: `relative ${l ? "flex" : "inline-flex"} ${o ? "shrink-0" : ""} ${f}`,
      style: {
        ...d,
        width: l ? "100%" : Y,
        transition: "width 220ms cubic-bezier(0.32, 0.72, 0, 1)"
      },
      children: [
        /* @__PURE__ */ m(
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
function fa(e) {
  return !(e.disabled || e.tone === "create" || e.checkable === !1);
}
function ha(e, t) {
  if (t)
    try {
      const n = t(e);
      return !n || typeof n.label != "string" || !n.label.trim() || typeof n.open != "function" ? void 0 : n;
    } catch {
      return;
    }
}
function ga(e, t, n = !1) {
  const r = t.trim();
  return r ? e ? e.endsWith(", ") ? `${e}${r}` : e.endsWith(",") ? `${e} ${r}` : `${e}${n ? ", " : ""}${r}` : r : e;
}
function pa(e) {
  return e.split(",").map((t) => t.trim().toLowerCase()).filter(Boolean);
}
function ma(e, t, n) {
  if (n.length === 0) return { matched: !1 };
  const r = e.label.toLowerCase(), i = (e.detail || "").toLowerCase(), s = ((t == null ? void 0 : t.label) || "").toLowerCase(), o = e.fields || [], l = [
    r,
    i,
    s,
    e.keywords || "",
    ...o.map((f) => f.value.toLowerCase())
  ].join(`
`);
  if (!n.every((f) => l.includes(f))) return { matched: !1 };
  if (n.every((f) => r.includes(f) || s.includes(f))) return { matched: !0 };
  for (const f of n) {
    const d = o.find((u) => u.value.toLowerCase().includes(f));
    if (d) {
      const u = d.value.trim();
      return { matched: !0, detail: `${d.label}: ${u.length > 48 ? `${u.slice(0, 47)}…` : u}` };
    }
    if (i.includes(f)) return { matched: !0, detail: e.detail };
  }
  return { matched: !0 };
}
function Fo(e, t, n) {
  const r = pa(n), i = r.length > 0, s = new Map(t.map((d) => [d.key, d])), o = [];
  for (const d of e) {
    const { matched: u, detail: h } = ma(d, d.group ? s.get(d.group) : void 0, r);
    u && o.push({ item: d, detail: h });
  }
  const l = new Set(o.map((d) => d.item.group).filter(Boolean)), f = i ? t.filter((d) => l.has(d.key) || d.label.toLowerCase().includes(n.trim().toLowerCase())) : t;
  return { hits: o, visibleGroups: f, hasQuery: i };
}
function ba(e) {
  var u;
  const { hits: t, visibleGroups: n, hasQuery: r } = Fo(e.items, e.groups, e.query), i = [];
  e.query.trim();
  const s = e.items.filter((h) => h.pinned), o = e.items.filter((h) => !h.pinned), l = t.filter((h) => h.item.pinned), f = t.filter((h) => !h.item.pinned);
  if (!r) {
    for (const h of s) i.push({ kind: "item", hit: { item: h } });
    if (e.browseAll) {
      for (const h of o) i.push({ kind: "item", hit: { item: h } });
      return i;
    }
    if (e.browseGroups !== !1)
      for (const h of n) {
        i.push({ kind: "group", group: h });
        const v = ((u = e.expandedGroups) == null ? void 0 : u.has(h.key)) ?? !1;
        if (e.includeGroupItems)
          for (const S of o)
            S.group === h.key && i.push({ kind: "item", hit: { item: S }, hidden: !v });
        else if (v)
          for (const S of o)
            S.group === h.key && i.push({ kind: "item", hit: { item: S } });
      }
    return i;
  }
  for (const h of l) i.push({ kind: "item", hit: h });
  const d = /* @__PURE__ */ new Set();
  for (const h of n) {
    i.push({ kind: "group", group: h }), d.add(h.key);
    for (const v of f)
      v.item.group === h.key && i.push({ kind: "item", hit: v });
  }
  for (const h of f)
    (!h.item.group || !d.has(h.item.group)) && i.push({ kind: "item", hit: h });
  return i.length === 0 && (i.push({ kind: "empty" }), (e.emptyActionLabels || []).forEach((h, v) => {
    i.push({ kind: "action", label: h, actionIndex: v });
  })), i;
}
const va = Nr.forwardRef(function({ itemId: t, label: n, box: r, iconSize: i, tabIndex: s, style: o, buttonRef: l, onActivate: f, onEscape: d, onTab: u }, h) {
  const v = Eo(() => {
  }, !1), S = D((g) => {
    l == null || l(g), typeof h == "function" ? h(g) : h && (h.current = g);
  }, [l, h]);
  return /* @__PURE__ */ m(
    "button",
    {
      ref: S,
      type: "button",
      tabIndex: s,
      "data-search-edit": t,
      "aria-label": n,
      title: n,
      "aria-haspopup": "dialog",
      "aria-keyshortcuts": "Alt+Enter",
      className: "ui-press pointer-events-auto flex items-center justify-center rounded text-[color:var(--ui-text-muted)] hover:bg-[var(--ui-card-hover)] hover:text-[color:var(--ui-text-strong)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ui-accent-focus)]",
      style: { width: r, height: r, ...o },
      onMouseDown: (g) => {
        g.preventDefault(), g.stopPropagation();
      },
      onPointerDown: (g) => {
        g.stopPropagation(), v.onPointerDown(g);
      },
      onPointerUp: (g) => {
        g.stopPropagation(), v.onPointerUp(g);
      },
      onPointerCancel: (g) => {
        g.stopPropagation(), v.onPointerCancel();
      },
      onClick: (g) => {
        g.preventDefault(), g.stopPropagation(), v.onClick(g), !v.takeGhost() && f();
      },
      onKeyDown: (g) => {
        g.key === "Escape" ? (g.preventDefault(), g.stopPropagation(), d()) : g.key === "Tab" && (g.preventDefault(), g.stopPropagation(), u(g.shiftKey));
      },
      children: /* @__PURE__ */ m(es, { size: i, "aria-hidden": "true" })
    }
  );
});
function ya({
  items: e,
  groups: t = [],
  mode: n = "expandable",
  triggerLabel: r = "Search",
  triggerIcon: i,
  leadingIcon: s,
  triggerVariant: o = "primary",
  triggerClassName: l,
  placeholder: f = "Search…",
  query: d,
  onQueryChange: u,
  onSelect: h,
  onSelectGroup: v,
  onClose: S,
  closeOnSelect: g = !0,
  openOnFocus: w = !0,
  expandableGroups: T = !1,
  browseExpanded: $ = !1,
  groupExpandMode: H = "multiple",
  browseAll: j = !1,
  selectedId: R,
  autoFocus: Y = !0,
  collapsedWidth: I = 128,
  expandedWidth: te = 288,
  panelWidth: W,
  panelMinWidth: F,
  keepAllRows: q = !1,
  maxMenuHeight: ie = 420,
  theme: ue = "light",
  morph: Oe = !0,
  emptyTitle: _e,
  emptyHint: xe,
  renderEmpty: at,
  emptyActions: he,
  leadingActions: Q,
  hideLeadingOnEmpty: ae = !1,
  footerActions: Me,
  fieldActions: Xe,
  multiple: M,
  open: We,
  onOpenChange: nt,
  hideTrigger: ge = !1,
  anchorRef: pe,
  portalTarget: kt,
  renderTrigger: Et,
  renderItem: Je,
  editRecord: G,
  onEditPendingChange: Ee,
  onEditExitTab: $e,
  highlightOnOpen: ze = !0,
  ref: fn
}) {
  const bt = d !== void 0, Rt = Uo(), [lt, ut] = se(""), U = bt ? d : lt, Re = D((c) => {
    bt || ut(c), u == null || u(c);
  }, [bt, u]), qe = We !== void 0, [Bt, vt] = se(!1), re = qe ? We : Bt, ee = D((c) => {
    qe || vt(c), nt == null || nt(c);
  }, [qe, nt]), [Ie, Tn] = se(n === "inline"), jt = me(() => t.map((c) => c.key).join("\0"), [t]), Be = me(() => new Set(jt ? jt.split("\0") : []), [jt]), [B, cn] = se(() => $ ? Be : /* @__PURE__ */ new Set()), [rt, Yt] = se(!1), [we, Pr] = se(0), Cn = C(0), xt = C(!1), en = C(null), tn = C(null), Ke = D((c, y = "keyboard") => {
    const N = y === "pointer";
    Cn.current === c && xt.current === N || (Cn.current = c, xt.current = N, Pr(c));
  }, []), Ut = D((c, y) => {
    Lo(y.nativeEvent) && Ke(c, "pointer");
  }, [Ke]), yt = C(null), an = C(null), Dn = C(null), je = C(null), hn = C(null), it = C(0), $t = Vr();
  Ao($t);
  const Ht = Ci(), dt = $c(), ln = Sc(), Mn = Tc(), Ze = Cc(), be = wi(), ot = Zt(), Ye = Jt ? Math.max(32, Ce(32, 44, ot)) : 20, Ge = Jt ? Math.max(16, Ce(16, 20, ot)) : 14, st = 8 + (((Xe == null ? void 0 : Xe.length) || 0) + (U ? 1 : 0)) * (be.box + 2), [z, St] = se({ top: 0, left: 0, maxH: 288, ready: !1 }), [Nt, In] = se(0), Kt = ge && W == null;
  To({
    anchorRef: pe ?? yt,
    panelRef: je,
    open: re && (!Kt || Nt > 0),
    maxHeight: ie,
    anchorRectRef: hn,
    onPosition: (c) => St({ top: c.top, left: c.left, maxH: c.maxH, ready: c.ready })
  }), wt(() => {
    const c = (pe == null ? void 0 : pe.current) ?? yt.current;
    !re || !c || In(c.getBoundingClientRect().width);
  }, [re, Ie, pe]);
  const [Dt, Ot] = se(!1);
  ce(() => {
    re && Ot(!0);
  }, [re]);
  const Gn = Ni({
    visible: re,
    morph: Oe,
    anchor: () => {
      var c;
      return ((c = (pe == null ? void 0 : pe.current) ?? yt.current) == null ? void 0 : c.getBoundingClientRect()) ?? null;
    },
    ref: je,
    cloneOnUnmount: !0,
    onClosed: () => Ot(!1)
  });
  ce(() => {
    var y;
    if (!Dt) return;
    const c = (y = je.current) == null ? void 0 : y.querySelector("[data-search-scroller]");
    if (c)
      return Qs(c);
  }, [Dt]);
  const yn = (he || []).map(
    (c) => typeof c.label == "function" ? c.label(U) : c.label
  ), de = me(
    () => ba({
      items: e,
      groups: t,
      /* show-all mode: the query only moves the highlight, every option stays
         in the list (the old I/E + D/N autocomplete contract). */
      query: q ? "" : U,
      browseGroups: w || $ || T,
      browseAll: j,
      expandedGroups: B,
      emptyActionLabels: yn
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [e, t, U, q, w, $, T, j, B, yn.join("\0")]
  ), It = me(
    () => (Q || []).map((c, y) => ({
      kind: "action",
      label: typeof c.label == "function" ? c.label(U) : c.label,
      actionIndex: y,
      source: "leading"
    })),
    [Q, U]
  ), nn = me(
    () => (Me || []).map((c, y) => ({
      kind: "action",
      label: typeof c.label == "function" ? c.label(U) : c.label,
      actionIndex: y,
      source: "footer"
    })),
    [Me, U]
  ), et = de.some((c) => c.kind === "empty"), Tt = It.length > 0 && !(ae && et), Ue = Tt ? It.length : 0, At = me(
    () => [...Tt ? It : [], ...de, ...nn],
    [Tt, It, de, nn]
  ), ht = !!v || T && !U.trim(), gt = me(
    () => At.map((c, y) => ({ row: c, index: y })).filter((c) => !(c.row.kind === "empty" || c.row.kind === "item" && c.row.hidden || c.row.kind === "group" && !ht)),
    [At, ht]
  ), wn = (T || $) && !U.trim(), En = re && we >= 0 && gt.some((c) => c.index === we) ? `${Rt}-opt-${we}` : void 0, Pe = !!M, $n = me(
    () => e.filter((c) => c.checkable !== !1).map((c) => c.id),
    [e]
  ), Gt = me(() => U.trim() ? Fo(e, t, U).hits.filter((c) => c.item.checkable !== !1).map((c) => c.item.id) : $n, [e, t, U, $n]), Fe = me(() => new Set(Gt), [Gt]), Nn = me(() => {
    const c = new Set((M == null ? void 0 : M.disabledIds) ?? []);
    for (const y of e) y.disabled && c.add(y.id);
    return Array.from(c);
  }, [e, M == null ? void 0 : M.disabledIds]), fe = tc({
    mode: (M == null ? void 0 : M.mode) ?? "draft",
    selectedIds: (M == null ? void 0 : M.selectedIds) ?? nc,
    itemIds: $n,
    visibleIds: Gt,
    max: M == null ? void 0 : M.max,
    disabledIds: Nn,
    indicator: M == null ? void 0 : M.indicator,
    onCommit: M == null ? void 0 : M.onCommit,
    onDraftChange: M == null ? void 0 : M.onDraftChange,
    onToggle: M == null ? void 0 : M.onToggle
  }), gn = C(fe.reset);
  gn.current = fe.reset;
  const pt = typeof (M == null ? void 0 : M.commitLabel) == "function" ? M.commitLabel(fe.count) : (M == null ? void 0 : M.commitLabel) ?? `Select ${fe.count}`, [Se, Wn] = se(null), Ct = C(null), Pn = C(!0), Wt = C(Ee);
  Wt.current = Ee, ce(() => (Pn.current = !0, () => {
    var c;
    Pn.current = !1, Ct.current && (Ct.current = null, (c = Wt.current) == null || c.call(Wt, !1));
  }), []);
  const An = C(/* @__PURE__ */ new Map()), zn = C(null), [qn, Lt] = se({}), [Vt, pn] = se(null), Hn = me(
    () => new Set((M == null ? void 0 : M.disabledIds) ?? []),
    [M == null ? void 0 : M.disabledIds]
  ), Xt = D((c) => !!c.disabled || Pe && Hn.has(c.id), [Pe, Hn]), Ft = D((c) => {
    if (!c || c.kind !== "item" || c.hidden) return null;
    const y = c.hit.item;
    if (!fa(y) || Xt(y)) return null;
    const N = ha(y, G);
    return N ? { item: y, action: N } : null;
  }, [G, Xt]), kn = me(() => {
    if (!G || Se) return [];
    const c = [];
    return de.forEach((y, N) => {
      const L = Ft(y);
      L && c.push({ item: L.item, rowIndex: Ue + N, action: L.action });
    }), c;
  }, [G, Se, de, Ue, Ft]), xn = me(
    () => Jt ? kn : kn.filter((c) => c.rowIndex === we),
    [kn, we]
  ), Sn = D(() => {
    const c = je.current;
    if (!c) return;
    const y = c.getBoundingClientRect(), N = c.querySelector("[data-search-scroller]"), L = (N == null ? void 0 : N.getBoundingClientRect()) ?? y;
    let P = L.top;
    for (const Ae of c.querySelectorAll("[data-sticky-header]"))
      for (const De of Array.from(Ae.children)) {
        const Qe = De.getBoundingClientRect();
        Qe.height > 0 && Qe.top <= L.top + 1 && Qe.bottom > P && Qe.bottom < L.bottom && (P = Math.min(Qe.bottom, L.bottom));
      }
    const J = {
      top: Math.round(Math.max(0, P - y.top)),
      right: Math.round(Math.max(0, y.right - L.right)),
      bottom: Math.round(Math.max(0, y.bottom - L.bottom)),
      left: Math.round(Math.max(0, L.left - y.left))
    };
    pn((Ae) => JSON.stringify(Ae) === JSON.stringify(J) ? Ae : J);
    const Ne = new Set(xn.map((Ae) => Ae.item.id)), ye = {};
    for (const Ae of kn) {
      if (!Ne.has(Ae.item.id)) continue;
      const De = c.querySelector(`[data-search-row="${Ae.rowIndex}"]`);
      if (!De) continue;
      const Qe = De.querySelector("[data-search-edit-slot]"), tt = De.getBoundingClientRect(), un = Qe ? Qe.getBoundingClientRect() : null, zt = un ?? {
        top: tt.top + (tt.height - Ye) / 2,
        bottom: tt.top + (tt.height + Ye) / 2,
        left: tt.right - Ye - 4,
        width: Ye,
        height: Ye
      };
      zt.bottom <= P || zt.top >= L.bottom || (ye[Ae.item.id] = {
        top: Math.round(zt.top - y.top),
        left: Math.round(zt.left - y.left),
        width: Math.round(un ? zt.width : Ye),
        height: Math.round(un ? zt.height : Ye)
      });
    }
    Lt((Ae) => JSON.stringify(Ae) === JSON.stringify(ye) ? Ae : ye);
  }, [kn, xn, Ye]);
  wt(() => {
    !re || Se || !G || Sn();
  }, [re, Se, G, Sn, de, B, we, U, z.ready, z.left, z.top, e, fe.count]), ce(() => {
    var P, J;
    if (!re || Se || !G) return;
    const c = (P = je.current) == null ? void 0 : P.querySelector("[data-search-scroller]");
    if (!c) return;
    let y = 0;
    const N = () => {
      y || (y = requestAnimationFrame(() => {
        y = 0, Sn();
      }));
    };
    c.addEventListener("scroll", N, { passive: !0 }), window.addEventListener("resize", N);
    let L = null;
    if (typeof ResizeObserver < "u") {
      L = new ResizeObserver(N), L.observe(c);
      for (const Ne of ((J = je.current) == null ? void 0 : J.querySelectorAll("[data-search-group-items]")) ?? [])
        L.observe(Ne);
    }
    return () => {
      c.removeEventListener("scroll", N), window.removeEventListener("resize", N), L == null || L.disconnect(), y && cancelAnimationFrame(y);
    };
  }, [re, Se, G, Sn, B]);
  const Ln = D(() => {
    const c = (pe == null ? void 0 : pe.current) ?? yt.current;
    if (!c) return null;
    const y = [];
    an.current && y.push(an.current), y.push(...Array.from(c.querySelectorAll("[data-search-input], input, textarea, [data-search-trigger]")));
    for (const N of y) {
      if (!N.isConnected || N.getAttribute("tabindex") === "-1" || N.closest('[inert], [hidden], [aria-hidden="true"]')) continue;
      const L = N.ownerDocument.defaultView;
      if (L) {
        const P = L.getComputedStyle(N);
        if (P.display === "none" || P.visibility === "hidden") continue;
      }
      return N;
    }
    return null;
  }, [pe]), mn = D(() => {
    var c;
    (c = Ln()) == null || c.focus({ preventScroll: !0 });
  }, [Ln]), x = D((c) => {
    var Ne;
    if (Ct.current) return;
    const y = de.find((ye) => ye.kind === "item" && !ye.hidden && ye.hit.item.id === c), N = Ft(y);
    if (!N) return;
    const { item: L, action: P } = N;
    Ct.current = c, Wn(c), (Ne = Wt.current) == null || Ne.call(Wt, !0);
    let J;
    try {
      J = Promise.resolve(P.open());
    } catch {
      J = Promise.resolve("unavailable");
    }
    J.catch(() => "unavailable").then(() => {
      var tt, un, zt;
      if (!Pn.current) return;
      Ct.current = null, Wn(null), (tt = Wt.current) == null || tt.call(Wt, !1);
      const ye = ((un = (pe == null ? void 0 : pe.current) ?? yt.current) == null ? void 0 : un.ownerDocument) ?? document, Ae = ye.activeElement, De = Ae instanceof Element ? Ae : null;
      (!De || De === ye.body || De === ye.documentElement || !!((zt = De.closest) != null && zt.call(De, '[role="dialog"], [data-search-panel], [data-search-edit-layer]'))) && mn();
    });
  }, [de, Ft, mn, pe]), A = D((c) => {
    const y = An.current.get(c);
    return !y || !y.isConnected ? !1 : (y.focus({ preventScroll: !0 }), !0);
  }, []), K = D(() => {
    mn();
  }, [mn]), le = D((c) => {
    if ($e) {
      $e(c);
      return;
    }
    const y = Ln();
    if (y) {
      const N = ki(y), L = c ? N.prev[0] : N.next[0];
      L ? L.focus() : y.blur();
    }
  }, [$e, Ln]), Z = D((c = !0) => {
    var y;
    Ct.current || (ee(!1), n === "expandable" && ((y = an.current) == null || y.blur(), Tn(!1), c && requestAnimationFrame(() => {
      Ho(yt.current) && Oo(yt.current, Dn.current);
    })), qe || Re(""), Ke(0), cn($ ? Be : /* @__PURE__ */ new Set()), S == null || S());
  }, [n, S, Re, $, Be, qe, ee]);
  ce(() => {
    if (U.trim() || !$) {
      cn((c) => c.size ? /* @__PURE__ */ new Set() : c);
      return;
    }
    cn((c) => c.size === Be.size && [...Be].every((y) => c.has(y)) ? c : Be);
  }, [U, $, Be]);
  const oe = C(!1), ve = C(!1);
  wt(() => {
    if (!re) {
      oe.current = !1, ve.current = !1, Yt(!1), $ || cn((P) => P.size ? /* @__PURE__ */ new Set() : P);
      return;
    }
    if (oe.current || !T || U.trim()) return;
    const c = R ? [R] : [...(M == null ? void 0 : M.selectedIds) ?? []], y = new Set(c), N = y.size ? t.filter((P) => e.some((J) => J.group === P.key && y.has(J.id))).map((P) => P.key) : [];
    if (N.length === 0) {
      oe.current = !0;
      return;
    }
    const L = H === "single" ? N.slice(0, 1) : N;
    if (!L.every((P) => B.has(P))) {
      ve.current = !0, Yt(!0), cn(new Set(L));
      return;
    }
    if (ze && R) {
      const P = At.findIndex((J) => J.kind === "item" && J.hit.item.id === R);
      P >= 0 && Ke(P);
    }
    oe.current = !0;
  }, [re, T, U, t, e, R, M == null ? void 0 : M.selectedIds, H, B, At, ze, Ke, $]);
  const ke = D((c) => {
    cn((y) => {
      const N = new Set(y);
      return N.has(c) ? N.delete(c) : (H === "single" && N.clear(), N.add(c)), N;
    });
  }, [H]), Ve = D(() => {
    var y;
    if (re) {
      (y = an.current) == null || y.focus();
      return;
    }
    if (gn.current(), n === "expandable" && !Ie) {
      const N = yt.current;
      if (N) {
        const L = N.style.transition, P = N.style.width;
        N.style.transition = "none", N.style.width = `${te}px`;
        const J = N.getBoundingClientRect();
        hn.current = { left: J.left, top: J.top, width: J.width, height: J.height }, N.style.width = P, N.offsetWidth, N.style.transition = L, window.clearTimeout(it.current), it.current = window.setTimeout(() => {
          hn.current = null;
        }, Kn + 80);
      }
    }
    Tn(!0), ee(!0);
    const c = R ? de.findIndex((N) => N.kind === "item" && N.hit.item.id === R) : -1;
    Ke(c >= 0 ? Ue + c : ze ? Ue : -1);
  }, [re, n, Ie, te, Ue, de, R, ze]);
  ce(() => () => {
    window.clearTimeout(it.current), hn.current = null;
  }, []), ce(() => {
    re || (en.current = null), tn.current = null;
  }, [re, U]), wt(() => {
    var c;
    n !== "expandable" || !Ie || !re || !Y || (c = an.current) == null || c.focus({ preventScroll: !0 });
  }, [n, Ie, re, Y]);
  const Mt = C(Z);
  Mt.current = Z;
  const _t = re && !ge && (n === "inline" || Ie);
  ce(() => {
    var L;
    if (!_t) return;
    const c = ((L = yt.current) == null ? void 0 : L.ownerDocument) ?? document, y = c.defaultView;
    if (!y) return;
    const N = (P) => {
      if (P.key !== "Escape" || P.defaultPrevented || Ct.current) return;
      const J = P.target, Ne = c.activeElement, ye = (De) => {
        var Qe, tt;
        return !!De && (De instanceof Element || De.nodeType === 1) && (((Qe = De.closest) == null ? void 0 : Qe.call(De, "[data-search-edit]")) || ((tt = zn.current) == null ? void 0 : tt.contains(De)));
      };
      if (ye(Ne) || ye(J)) return;
      const Ae = (De) => {
        var Qe, tt;
        return !!De && (((Qe = yt.current) == null ? void 0 : Qe.contains(De)) || ((tt = je.current) == null ? void 0 : tt.contains(De)));
      };
      !Ae(Ne) && !Ae(J) || (P.preventDefault(), P.stopImmediatePropagation(), Mt.current());
    };
    return y.addEventListener("keydown", N, !0), () => y.removeEventListener("keydown", N, !0);
  }, [_t]), ce(() => {
    var N;
    if (!re) return;
    const c = ((N = yt.current) == null ? void 0 : N.ownerDocument) ?? $t;
    if (!c) return;
    const y = (L) => {
      var J, Ne, ye, Ae;
      if (Ct.current) return;
      const P = ((J = L.composedPath) == null ? void 0 : J.call(L)[0]) ?? L.target;
      !P || typeof P.nodeType != "number" || (Ne = yt.current) != null && Ne.contains(P) || (ye = je.current) != null && ye.contains(P) || (Ae = pe == null ? void 0 : pe.current) != null && Ae.contains(P) || Z(!1);
    };
    return c.addEventListener("pointerdown", y, !0), () => c.removeEventListener("pointerdown", y, !0);
  }, [re, Z, $t, pe]);
  const rn = D((c) => {
    var y;
    if (!Ct.current && !(c.kind === "item" && Xt(c.hit.item))) {
      if (c.kind === "item" ? en.current = c.hit.item.id : (c.kind === "group" || c.kind === "action") && (en.current = null), c.kind === "group") {
        if (Pe) {
          const N = (y = M == null ? void 0 : M.groupToken) == null ? void 0 : y.call(M, c.group.key);
          if (N) {
            fe.canToggle(N) && fe.toggle(N);
            return;
          }
          const L = e.filter((P) => P.group === c.group.key && P.checkable !== !1 && Fe.has(P.id) && !fe.isDisabled(P.id)).map((P) => P.id);
          L.length && fe.toggleGroup(L);
          return;
        }
        v ? (v(c.group), g && Z()) : ht && ke(c.group.key);
        return;
      }
      if (c.kind === "item") {
        if (Pe) {
          if (fe.canToggle(c.hit.item.id)) {
            const N = gt.findIndex((P) => P.row === c), L = (P) => {
              const J = gt[P];
              return (J == null ? void 0 : J.row.kind) === "item" ? J.row.hit.item.id : null;
            };
            tn.current = N < 0 ? null : { up: L(N - 1), down: L(N + 1) }, fe.toggle(c.hit.item.id), Ke(-1, "keyboard");
          }
          return;
        }
        h(c.hit.item), g && Z();
        return;
      }
      if (c.kind === "action") {
        const N = c.source === "leading" ? Q : c.source === "footer" ? Me : he, L = N == null ? void 0 : N[c.actionIndex];
        L && L.onClick(U), g && Z();
      }
    }
  }, [Z, g, he, Me, ht, Xt, e, Q, M, Pe, gt, h, v, U, fe, Ke, ke, Fe]), bn = (c) => {
    if (gt.length === 0) return;
    const y = tn.current, N = c === 1 ? y == null ? void 0 : y.down : y == null ? void 0 : y.up;
    if (N != null) {
      const Ne = gt.find(
        (ye) => ye.row.kind === "item" && ye.row.hit.item.id === N
      );
      if (Ne) {
        tn.current = null, Ke(Ne.index);
        return;
      }
    }
    let L = we;
    if (L < 0 && en.current) {
      const Ne = gt.find(
        (ye) => ye.row.kind === "item" && ye.row.hit.item.id === en.current
      );
      Ne && (L = Ne.index);
    }
    const P = gt.findIndex((Ne) => Ne.index === L), J = P < 0 ? 0 : (P + c + gt.length) % gt.length;
    Ke(gt[J].index);
  };
  Vo(fn, () => ({
    moveHighlight: bn,
    activateHighlighted: () => {
      if (xt.current) return !1;
      const c = we >= 0 ? At[we] : void 0;
      return c ? (rn(c), Ke(-1, "keyboard"), !0) : !1;
    },
    close: Z,
    selectAll: () => {
      Pe && fe.setAll(!0);
    },
    setSelection: (c) => {
      fe.reset(c);
    },
    editHighlighted: () => {
      if (Ct.current) return !1;
      const c = Ft(we >= 0 ? At[we] : void 0);
      return c ? (x(c.item.id), !0) : !1;
    },
    focusEditHighlighted: () => {
      const c = Ft(we >= 0 ? At[we] : void 0);
      return c ? A(c.item.id) : !1;
    },
    isEditing: () => !!Ct.current
  }), [At, we, rn, Z, Ft, x, A]);
  const jn = (c) => {
    if (!Ct.current) {
      if (G && c.key === "F2" && re) {
        if (sr(c)) return;
        c.preventDefault(), c.stopPropagation();
        const y = Ft(we >= 0 ? At[we] : void 0);
        y && A(y.item.id);
        return;
      }
      if (G && c.key === "Enter" && c.altKey && re) {
        if (sr(c)) return;
        c.preventDefault(), c.stopPropagation();
        const y = Ft(we >= 0 ? At[we] : void 0);
        y && x(y.item.id);
        return;
      }
      if (Pe && (c.metaKey || c.ctrlKey) && c.key.toLowerCase() === "a") {
        c.preventDefault(), c.stopPropagation(), fe.setAll(!0);
        return;
      }
      if (c.key === "ArrowDown")
        c.preventDefault(), re ? bn(1) : Ve();
      else if (c.key === "ArrowUp")
        c.preventDefault(), bn(-1);
      else if ((c.key === "ArrowRight" || c.key === "ArrowLeft") && T && re && !U.trim()) {
        const y = At[we];
        if ((y == null ? void 0 : y.kind) === "group") {
          const N = B.has(y.group.key);
          (c.key === "ArrowRight" || N) && (c.preventDefault(), ke(y.group.key));
        } else if ((y == null ? void 0 : y.kind) === "item" && c.key === "ArrowLeft" && y.hit.item.group) {
          c.preventDefault();
          const N = y.hit.item.group;
          B.has(N) && ke(N);
          const L = At.findIndex((P) => P.kind === "group" && P.group.key === N);
          L >= 0 && Ke(L);
        }
      } else if (c.key === "Enter") {
        if (c.preventDefault(), sr(c)) return;
        const y = At[we] ?? At[0];
        y && rn(y);
      } else c.key === "Escape" && (c.preventDefault(), Z());
    }
  }, Yn = (c) => {
    Ct.current || n === "expandable" && !Ie || (Re(c), re || ee(!0));
  };
  ce(() => {
    if (q) {
      const y = U.trim().toLowerCase();
      if (!y) {
        const L = R ? de.findIndex((P) => P.kind === "item" && P.hit.item.id === R) : -1;
        Ke(L >= 0 ? Ue + L : -1);
        return;
      }
      const N = de.findIndex((L) => L.kind === "item" && L.hit.item.label.toLowerCase().includes(y));
      Ke(N >= 0 ? Ue + N : -1);
      return;
    }
    if (qe) {
      const y = U.trim().toLowerCase();
      if (!!y && e.some((P) => (
        // Multi pickers ignore the synthetic create row so a typed prefix
        // lights the first real record; single free-text fields keep the
        // create row as the exact "commit what I typed" match.
        (P.tone !== "create" || !Pe) && (P.id.toLowerCase() === y || P.label.toLowerCase() === y)
      ))) {
        Ke(-1);
        return;
      }
      const L = de.findIndex((P) => P.kind === "item" && P.hit.item.tone !== "create");
      if (L >= 0) {
        Ke(Ue + L);
        return;
      }
    }
    const c = de.findIndex((y) => y.kind === "item");
    Ke(c >= 0 ? Ue + c : Ue);
  }, [U]), ce(() => {
    if (!re || U.trim()) return;
    const c = R ? de.findIndex((y) => y.kind === "item" && y.hit.item.id === R) : -1;
    Ke(c >= 0 ? Ue + c : ze ? Ue : -1);
  }, [re]), wt(() => {
    re && gn.current();
  }, [re]);
  const hr = (c) => /* @__PURE__ */ X("span", { className: "absolute right-1 top-1/2 -translate-y-1/2 flex items-center gap-0.5", children: [
    Xe == null ? void 0 : Xe.map((y) => /* @__PURE__ */ m(
      "button",
      {
        type: "button",
        "aria-label": y.label,
        title: y.label,
        tabIndex: Ie ? 0 : -1,
        onMouseDown: (N) => N.preventDefault(),
        onClick: () => {
          y.onClick(U, { close: Z }), y.keepOpen || Z();
        },
        style: { width: be.box, height: be.box },
        className: "flex items-center justify-center rounded text-zinc-400 hover:text-zinc-700",
        "data-search-field-action": y.key,
        children: /* @__PURE__ */ m(
          "span",
          {
            style: { width: be.icon, height: be.icon },
            className: "flex items-center justify-center [&>svg]:w-full [&>svg]:h-full",
            children: y.icon
          }
        )
      },
      y.key
    )),
    U && /* @__PURE__ */ m(
      "button",
      {
        type: "button",
        "aria-label": "Clear search",
        tabIndex: Ie ? 0 : -1,
        onMouseDown: (y) => y.preventDefault(),
        onClick: c,
        style: { width: be.box, height: be.box },
        className: "ui-icon-btn flex items-center justify-center rounded",
        children: /* @__PURE__ */ m(vi, { size: be.icon })
      }
    )
  ] }), gr = i === void 0 ? /* @__PURE__ */ m(ui, { className: "w-3.5 h-3.5" }) : i, Hr = s === void 0 ? gr : s, On = Hr ? /* @__PURE__ */ m(
    "span",
    {
      "data-search-field-icon": !0,
      className: "ui-icon absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none flex items-center justify-center [&>svg]:w-full [&>svg]:h-full",
      style: { width: be.icon, height: be.icon },
      children: Hr
    }
  ) : null, ti = /* @__PURE__ */ X("div", { className: "relative w-full", children: [
    On,
    /* @__PURE__ */ m(
      "input",
      {
        ref: an,
        value: U,
        "data-search-input": !0,
        role: "combobox",
        "aria-expanded": re && !Se,
        "aria-controls": `${Rt}-listbox`,
        "aria-activedescendant": Se ? void 0 : En,
        "aria-autocomplete": "list",
        "aria-keyshortcuts": G ? "Alt+Enter F2" : void 0,
        onChange: (c) => Yn(c.target.value),
        onFocus: () => {
          w && Ve();
        },
        onClick: () => {
          w && Ve();
        },
        onKeyDown: jn,
        placeholder: f,
        style: { paddingRight: st },
        className: `${Yr("sm")} w-full ${On ? "pl-8" : ""}`
      }
    ),
    hr(() => {
      Re(""), re || Ve();
    })
  ] }), ni = /* @__PURE__ */ X("div", { className: "absolute inset-0", children: [
    On,
    /* @__PURE__ */ m(
      "input",
      {
        ref: an,
        value: U,
        "data-search-input": !0,
        role: "combobox",
        "aria-expanded": re && !Se,
        "aria-controls": `${Rt}-listbox`,
        "aria-activedescendant": Se ? void 0 : En,
        "aria-autocomplete": "list",
        "aria-keyshortcuts": G ? "Alt+Enter F2" : void 0,
        onChange: (c) => Yn(c.target.value),
        onFocus: () => {
          w && Ie && Ve();
        },
        onClick: () => {
          w && Ie && Ve();
        },
        onKeyDown: jn,
        placeholder: f,
        tabIndex: Ie ? 0 : -1,
        style: { paddingRight: st },
        className: `${Yr("sm")} h-full w-full ${On ? "pl-8" : ""}`
      }
    ),
    hr(() => {
      Re(""), !re && Ie && Ve();
    })
  ] });
  ce(() => {
    if (!re || xt.current) return;
    const c = je.current;
    Ar(
      c == null ? void 0 : c.querySelector(`[data-search-row="${we}"]`),
      "nearest",
      (c == null ? void 0 : c.querySelector("[data-search-scroller]")) ?? null
    );
  }, [re, we]);
  const Un = C(de);
  Un.current = de;
  const Or = C(R);
  Or.current = R;
  const pr = C(M == null ? void 0 : M.selectedIds);
  pr.current = M == null ? void 0 : M.selectedIds, wt(() => {
    if (!re || !ve.current || !rt) return;
    const c = je.current;
    if (!c) return;
    const y = R ? [R] : [...(M == null ? void 0 : M.selectedIds) ?? []];
    if (!y.length) {
      ve.current = !1;
      return;
    }
    const N = new Set(y), L = de.findIndex((J) => J.kind === "item" && N.has(J.hit.item.id));
    if (L < 0) {
      ve.current = !1;
      return;
    }
    const P = c.querySelector(`[data-search-row="${Ue + L}"]`);
    P && (Ar(P, "center", c.querySelector("[data-search-scroller]") ?? null), ve.current = !1);
  }, [re, B, de, R, M == null ? void 0 : M.selectedIds, rt, Ue]), wt(() => {
    rt && Yt(!1);
  }, [rt]);
  const Fr = Vs({
    open: re,
    block: "center",
    ready: z.ready,
    scroller: () => {
      var c;
      return ((c = je.current) == null ? void 0 : c.querySelector("[data-search-scroller]")) ?? null;
    },
    row: () => {
      var N;
      let c = -1;
      const y = Or.current;
      if (y)
        c = Un.current.findIndex((L) => L.kind === "item" && L.hit.item.id === y);
      else {
        const L = pr.current;
        if (L && L.length) {
          const P = new Set(L);
          c = Un.current.findIndex((J) => J.kind === "item" && P.has(J.hit.item.id));
        }
      }
      return c < 0 ? null : ((N = je.current) == null ? void 0 : N.querySelector(`[data-search-row="${c}"]`)) ?? null;
    }
  }), mr = (c, y, N = !1) => {
    const L = we === y, P = !Pe && R !== void 0 && c.hit.item.id === R, J = Pe ? fe.isSelected(c.hit.item.id) : P, Ne = Xt(c.hit.item), ye = Pe && !fe.canToggle(c.hit.item.id), Ae = c.hit.item.tone === "create" ? ue === "light" ? { background: L ? "#d1fae5" : "#ecfdf5", color: L ? "#065f46" : "#047857" } : { background: L ? "rgba(6, 95, 70, 0.7)" : "rgba(6, 78, 59, 0.4)", color: L ? "#d1fae5" : "#6ee7b7" } : void 0, Qe = !!G && c.hit.item.tone !== "create" && c.hit.item.checkable !== !1 && !Ne ? /* @__PURE__ */ m(
      "span",
      {
        "data-search-edit-slot": !0,
        "aria-hidden": "true",
        className: "pointer-events-none inline-flex shrink-0",
        style: { width: Ye, height: Ye }
      }
    ) : void 0;
    return /* @__PURE__ */ X(
      "button",
      {
        type: "button",
        role: "option",
        id: `${Rt}-opt-${y}`,
        "aria-selected": J,
        "aria-disabled": Ne || ye ? !0 : void 0,
        tabIndex: -1,
        "data-search-item": c.hit.item.id,
        "data-search-row": y,
        "data-search-create": c.hit.item.tone === "create" ? "" : void 0,
        onMouseDown: (tt) => tt.preventDefault(),
        onPointerMove: (tt) => Ut(y, tt),
        onClick: () => rn(c),
        style: { ...ln, ...N ? Mn : null, ...c.hit.item.rowStyle, ...Ae },
        className: `w-full text-left rounded flex items-center gap-2 outline-none cursor-pointer select-none ${dt.itemDefault} ${c.hit.item.rowClassName ?? ""} ${P ? "ui-item-selected" : ""} ${L ? "ui-item-highlighted" : ""} ${Ne ? "opacity-30 pointer-events-none" : ye ? "opacity-50" : ""}`,
        children: [
          Pe && c.hit.item.checkable !== !1 && /* @__PURE__ */ m(Wi, { checked: J, disabled: Ne || ye, indicator: M == null ? void 0 : M.indicator }),
          Je ? /* @__PURE__ */ X(qt, { children: [
            /* @__PURE__ */ m("span", { className: "flex min-w-0 flex-1 items-center gap-2", children: Je(c.hit.item, { checked: J, disabled: Ne }) }),
            Qe
          ] }) : /* @__PURE__ */ X(qt, { children: [
            c.hit.item.icon && /* @__PURE__ */ m("span", { className: `${dt.icon} shrink-0`, children: c.hit.item.icon }),
            /* @__PURE__ */ m("span", { className: "flex-1 truncate", children: c.hit.item.label }),
            Qe,
            (c.hit.detail || c.hit.item.detail) && /* @__PURE__ */ m("span", { className: "shrink-0 max-w-[55%] truncate text-[10px] text-zinc-400", children: c.hit.detail || c.hit.item.detail }),
            P && /* @__PURE__ */ m(bi, { className: "ui-icon w-3.5 h-3.5 shrink-0", "aria-hidden": !0 })
          ] })
        ]
      },
      `item:${c.hit.item.id}`
    );
  }, ri = (c, y) => {
    var vr;
    const N = B.has(c.group.key), L = T && !U.trim(), P = ht, J = P && we === y, Ne = Pe ? e.filter((a) => a.group === c.group.key && Fe.has(a.id) && a.checkable !== !1) : [], ye = Ne.filter((a) => !fe.isDisabled(a.id)).map((a) => a.id), Ae = Pe ? (vr = M == null ? void 0 : M.groupToken) == null ? void 0 : vr.call(M, c.group.key) : void 0, De = !!Ae && fe.isSelected(Ae), Qe = De ? "all" : ye.length > 0 ? fe.groupState(ye) : "none", tt = De ? Ne.length : Ne.reduce((a, k) => a + (fe.isSelected(k.id) ? 1 : 0), 0), un = Pe && /* @__PURE__ */ m(
      "button",
      {
        type: "button",
        tabIndex: -1,
        "aria-label": `Select all ${c.group.label}`,
        onMouseDown: (a) => a.preventDefault(),
        onClick: (a) => {
          a.stopPropagation(), Ae ? fe.toggle(Ae) : ye.length && fe.toggleGroup(ye);
        },
        className: `shrink-0 flex items-center justify-center rounded ${Ae || ye.length ? "cursor-pointer" : "cursor-not-allowed"}`,
        children: /* @__PURE__ */ m(
          Wi,
          {
            checked: Qe === "all",
            indeterminate: Qe === "some",
            disabled: !Ae && ye.length === 0,
            indicator: M == null ? void 0 : M.indicator
          }
        )
      }
    ), zt = Pe ? /* @__PURE__ */ X("span", { className: `shrink-0 tabular-nums text-[10px] ${P ? "text-[color:var(--ui-text-faint)]" : "opacity-70"}`, children: [
      tt,
      "/",
      Ne.length
    ] }) : c.group.count !== void 0 && /* @__PURE__ */ m("span", { className: `shrink-0 tabular-nums ${P ? "text-[10px] text-[color:var(--ui-text-faint)]" : "opacity-70"}`, children: c.group.count });
    return P ? /* @__PURE__ */ m("div", { "data-sticky-header": !0, children: /* @__PURE__ */ X(
      "div",
      {
        role: "option",
        id: `${Rt}-opt-${y}`,
        "aria-selected": !1,
        "aria-expanded": L ? N : void 0,
        "data-search-group": c.group.key,
        "data-search-row": y,
        onMouseDown: (a) => a.preventDefault(),
        onPointerMove: (a) => Ut(y, a),
        onClick: () => {
          L && ke(c.group.key);
        },
        style: ln,
        className: `w-full rounded flex items-center gap-1 outline-none select-none font-medium ${dt.itemDefault} ${J ? "ui-item-highlighted" : ""}`,
        children: [
          un,
          /* @__PURE__ */ X(
            "button",
            {
              type: "button",
              tabIndex: -1,
              onMouseDown: (a) => a.preventDefault(),
              onClick: (a) => {
                a.stopPropagation(), rn(c);
              },
              className: "flex w-auto min-w-0 max-w-full cursor-pointer items-center gap-2 text-left",
              children: [
                c.group.icon && /* @__PURE__ */ m("span", { className: `${dt.icon} shrink-0`, children: c.group.icon }),
                /* @__PURE__ */ m("span", { className: "truncate", children: c.group.label })
              ]
            }
          ),
          /* @__PURE__ */ m("span", { className: "min-w-0 flex-1" }),
          zt,
          L && /* @__PURE__ */ m(
            "button",
            {
              type: "button",
              tabIndex: -1,
              "aria-label": `${N ? "Collapse" : "Expand"} ${c.group.label}`,
              "aria-expanded": N,
              onMouseDown: (a) => a.preventDefault(),
              onClick: (a) => {
                a.stopPropagation(), ke(c.group.key);
              },
              style: { width: be.box, height: be.box },
              className: "shrink-0 flex cursor-pointer items-center justify-center rounded text-[color:var(--ui-text-muted)] hover:text-[color:var(--ui-text)]",
              children: /* @__PURE__ */ m(
                Er,
                {
                  size: be.icon,
                  className: `transition-transform duration-200 ${N ? "rotate-180" : ""}`
                }
              )
            }
          )
        ]
      }
    ) }, `group:${c.group.key}`) : /* @__PURE__ */ m("div", { "data-sticky-header": !0, children: /* @__PURE__ */ X(
      "div",
      {
        role: "presentation",
        "data-search-group": c.group.key,
        "data-search-row": y,
        style: Ze,
        className: "w-full flex items-center gap-2 select-none font-semibold uppercase tracking-wider ui-label",
        children: [
          un,
          c.group.icon && /* @__PURE__ */ m("span", { className: `${dt.icon} shrink-0`, children: c.group.icon }),
          /* @__PURE__ */ m("span", { className: "flex-1 truncate", children: c.group.label }),
          zt
        ]
      }
    ) }, `group:${c.group.key}`);
  }, Jn = (c, y) => {
    var P;
    const N = we === y, L = c.source === "leading" ? Q : c.source === "footer" ? Me : he;
    return /* @__PURE__ */ X(
      "button",
      {
        type: "button",
        role: "option",
        id: `${Rt}-opt-${y}`,
        "aria-selected": !1,
        tabIndex: -1,
        "data-search-action": c.source || "empty",
        "data-search-row": y,
        onMouseDown: (J) => J.preventDefault(),
        onPointerMove: (J) => Ut(y, J),
        onClick: () => rn(c),
        style: ln,
        className: `w-full text-left rounded flex items-center gap-2 outline-none cursor-pointer select-none ${dt.itemDefault} ${N ? "ui-item-highlighted" : ""}`,
        children: [
          /* @__PURE__ */ m("span", { className: `${dt.icon} shrink-0`, children: ((P = L == null ? void 0 : L[c.actionIndex]) == null ? void 0 : P.icon) || /* @__PURE__ */ m(yi, { className: "w-3.5 h-3.5" }) }),
          /* @__PURE__ */ m("span", { className: "flex-1 truncate", children: c.label })
        ]
      },
      `${c.source || "empty"}:${c.actionIndex}`
    );
  }, _r = () => /* @__PURE__ */ m("div", { className: "px-3 py-3 text-center", "data-search-empty": !0, children: at ? at({ query: U, close: Z }) : /* @__PURE__ */ X(qt, { children: [
    /* @__PURE__ */ m("div", { className: "mx-auto mb-1.5 flex h-7 w-7 items-center justify-center rounded-full bg-zinc-100 text-zinc-400", children: /* @__PURE__ */ m(ui, { className: "w-3.5 h-3.5" }) }),
    /* @__PURE__ */ m("div", { className: "text-xs font-medium text-zinc-500", children: _e || `No matches for “${U.trim()}”` }),
    /* @__PURE__ */ m("div", { className: "mt-0.5 text-[10px] text-zinc-400", children: xe || "Try a name, phone number, board ID or category." })
  ] }) }, "__empty"), Zn = [];
  for (let c = 0; c < de.length; c++) {
    const y = de[c];
    if (y.kind === "group") {
      const N = [];
      let L = c + 1;
      for (; L < de.length && de[L].kind === "item" && de[L].hit.item.group === y.group.key; )
        N.push({ row: de[L], index: L }), L++;
      Zn.push({ group: y, index: c, items: N }), c = L - 1;
    } else y.kind === "item" ? Zn.push({ row: y, index: c }) : Zn.push({ row: y, index: c });
  }
  const Br = G && !Se && kn.length > 0, br = re || Dt ? go(
    /* @__PURE__ */ X(
      "div",
      {
        ref: Gn,
        id: `${Rt}-panel`,
        "data-search-panel": !0,
        "data-theme": ue,
        "data-search-editing": Se ? "" : void 0,
        "aria-hidden": Se ? !0 : void 0,
        inert: Se ? !0 : void 0,
        onPointerEnter: Fr.engage,
        onPointerDown: (c) => {
          c.stopPropagation(), Fr.engage();
        },
        onMouseDown: (c) => c.stopPropagation(),
        onClick: (c) => c.stopPropagation(),
        onTransitionEnd: (c) => {
          c.target instanceof Element && c.target.matches("[data-search-group-items]") && Sn();
        },
        onPointerLeave: () => {
          xt.current && Ke(-1, "pointer");
        },
        className: "click-outside-ignore ui-menu rounded-lg shadow-xl z-[200] p-1 flex flex-col select-none min-w-0 overflow-hidden pointer-events-auto",
        style: {
          position: "fixed",
          left: z.left,
          top: z.top,
          width: W ?? (n === "expandable" ? te : Nt || void 0),
          minWidth: F,
          maxHeight: z.maxH,
          visibility: z.ready && !Se ? "visible" : "hidden"
        },
        children: [
          /* @__PURE__ */ X(
            "div",
            {
              id: `${Rt}-listbox`,
              role: "listbox",
              "aria-label": f,
              "aria-multiselectable": Pe ? !0 : void 0,
              className: "flex min-h-0 flex-1 flex-col overflow-hidden",
              children: [
                Tt && /* @__PURE__ */ X("div", { className: "shrink-0 pb-1", children: [
                  It.map((c, y) => Jn(c, y)),
                  de.length > 0 && /* @__PURE__ */ m("div", { className: dt.separator })
                ] }),
                /* @__PURE__ */ X("div", { "data-search-scroller": !0, className: "overflow-y-auto scrollbar-custom flex flex-col min-h-0", children: [
                  de.length === 0 && /* @__PURE__ */ m("div", { className: "px-3 py-3 text-xs text-zinc-400", "data-search-empty": !0, children: at ? at({ query: U, close: Z }) : /* @__PURE__ */ m(qt, { children: "Type to search…" }) }),
                  Zn.map((c) => {
                    if (c.group) {
                      const L = B.has(c.group.group.key), P = c.items || [];
                      return /* @__PURE__ */ X(Nr.Fragment, { children: [
                        ri(c.group, Ue + c.index),
                        wn && /* @__PURE__ */ m(
                          "div",
                          {
                            "data-search-group-items": c.group.group.key,
                            "aria-hidden": !L,
                            className: "motion-reduce:transition-none",
                            style: {
                              display: "grid",
                              gridTemplateRows: L ? "1fr" : "0fr",
                              opacity: L ? 1 : 0,
                              transition: rt ? "none" : "grid-template-rows 220ms cubic-bezier(0.32, 0.72, 0, 1), opacity 150ms ease"
                            },
                            children: /* @__PURE__ */ m("div", { className: "overflow-hidden flex flex-col", children: P.map((J) => mr(J.row, Ue + J.index, !0)) })
                          }
                        ),
                        !wn && P.map((J) => mr(J.row, Ue + J.index, !0))
                      ] }, `group:${c.group.group.key}`);
                    }
                    const y = c.row, N = Ue + c.index;
                    return y.kind === "empty" ? _r() : y.kind === "action" ? Jn(y, N) : y.kind === "item" ? mr(y, N) : null;
                  })
                ] }),
                nn.length > 0 && /* @__PURE__ */ X("div", { className: "shrink-0", children: [
                  /* @__PURE__ */ m("div", { className: dt.separator }),
                  nn.map((c, y) => Jn(c, Ue + de.length + y))
                ] }),
                Pe && (M == null ? void 0 : M.footer) !== !1 && /* @__PURE__ */ m(
                  fc,
                  {
                    count: fe.count,
                    max: M == null ? void 0 : M.max,
                    hiddenCount: (M == null ? void 0 : M.hiddenNote) === !1 ? 0 : fe.hiddenCount,
                    clear: (M == null ? void 0 : M.clear) !== !1,
                    theme: ue,
                    onClear: fe.clear,
                    hero: (M == null ? void 0 : M.mode) === "live" ? void 0 : {
                      label: pt,
                      onClick: () => {
                        fe.commit(), Z();
                      },
                      disabled: fe.count === 0
                    }
                  }
                )
              ]
            }
          ),
          Br && /* @__PURE__ */ m(
            "div",
            {
              "data-search-edit-hint": !0,
              className: "shrink-0 border-t border-[color:var(--ui-border)] px-2 pt-1 pb-0.5 text-[10px] text-[color:var(--ui-text-muted)]",
              children: "Alt+Enter edit · F2 actions"
            }
          ),
          Br && /* @__PURE__ */ m(
            "div",
            {
              ref: zn,
              "data-search-edit-layer": !0,
              className: "pointer-events-none absolute inset-0 z-10",
              style: Vt ? { clipPath: `inset(${Vt.top}px ${Vt.right}px ${Vt.bottom}px ${Vt.left}px)` } : void 0,
              children: xn.map(({ item: c, action: y }) => {
                const N = qn[c.id];
                return N ? /* @__PURE__ */ m(
                  va,
                  {
                    itemId: c.id,
                    label: y.label,
                    box: Ye,
                    iconSize: Ge,
                    tabIndex: Jt ? 0 : -1,
                    buttonRef: (L) => {
                      L ? An.current.set(c.id, L) : An.current.delete(c.id);
                    },
                    style: { position: "absolute", top: N.top, left: N.left, width: Math.max(N.width, Ye), height: Math.max(N.height, Ye) },
                    onActivate: () => x(c.id),
                    onEscape: K,
                    onTab: le
                  },
                  c.id
                ) : null;
              })
            }
          )
        ]
      }
    ),
    kt ?? Ht ?? ($t == null ? void 0 : $t.body) ?? document.body
  ) : null;
  return ge ? /* @__PURE__ */ X(qt, { children: [
    /* @__PURE__ */ m("div", { ref: yt, "data-search-menu": !0, "data-mode": "hidden", className: "hidden", "aria-hidden": !0 }),
    br
  ] }) : n === "inline" ? /* @__PURE__ */ X("div", { ref: yt, "data-search-menu": !0, "data-mode": n, className: "relative inline-flex", style: { width: "100%" }, children: [
    ti,
    br
  ] }) : /* @__PURE__ */ m(
    Li,
    {
      expanded: Ie,
      collapsedWidth: I,
      expandedWidth: te,
      rootRef: yt,
      "data-search-menu": !0,
      "data-mode": n,
      trigger: Et ? Et({ open: re, expanded: Ie, toggle: Ve }) : /* @__PURE__ */ m(
        Lr,
        {
          ref: Dn,
          type: "button",
          variant: o,
          size: "minimal",
          theme: ue === "dark" ? "dark" : "light",
          icon: gr,
          onClick: Ve,
          className: `w-full justify-start ${Ie ? "pointer-events-none" : ""} ${l ?? ""}`,
          tabIndex: Ie ? -1 : 0,
          "data-search-trigger": !0,
          children: /* @__PURE__ */ m("span", { className: "min-w-0 truncate", children: r })
        }
      ),
      field: /* @__PURE__ */ X(qt, { children: [
        ni,
        br
      ] })
    }
  );
}
function Bn(e, t = "id") {
  return t === "label" ? e.label : e.id;
}
function _o(e, t, n = "id") {
  const r = t.find((i) => Bn(i, n) === e);
  return (r == null ? void 0 : r.label) || e;
}
function wa(e) {
  return e.split(",").map((t) => t.trim()).filter(Boolean);
}
function hi(e) {
  const t = e.split(",");
  return (t[t.length - 1] || "").trim();
}
function Vn(e, t, n = "id") {
  const r = e.trim();
  if (!r) return "";
  const i = t.find((l) => Bn(l, n) === r);
  if (i) return Bn(i, n);
  const s = r.toLowerCase(), o = t.find((l) => l.label.toLowerCase() === s);
  return o ? Bn(o, n) : r;
}
function eo(e, t, n = "id") {
  const r = /* @__PURE__ */ new Set(), i = [];
  for (const s of wa(e)) {
    const o = Vn(s, t, n);
    !o || r.has(o) || (r.add(o), i.push(o));
  }
  return i;
}
function ka(e, t, n, r, i) {
  if (i) return eo(e, t, n);
  const s = new Set(t.map((l) => Bn(l, n))), o = eo(e, t, n).filter((l) => s.has(l));
  return o.length === 0 && e.trim() !== "" ? [...r] : o;
}
function xa(e, t, n = "id") {
  const r = e.split(",").map((l) => l.trim()).filter(Boolean), i = e.trimEnd().endsWith(",") ? r : r.slice(0, -1), s = /* @__PURE__ */ new Set(), o = [];
  for (const l of i) {
    const f = Vn(l, t, n);
    !f || s.has(f) || (s.add(f), o.push(f));
  }
  return o;
}
function Sa(e, t, n, r) {
  const i = t.split(",").map((v) => v.trim());
  if (i.filter(Boolean).length !== n.length)
    return { keys: [], query: hi(e), usable: !1 };
  const o = e.split(",").map((v) => v.trim()), l = e.trimEnd().endsWith(",");
  let f = -1;
  for (let v = 0; v < o.length; v += 1)
    o[v] && (f = v);
  const d = [], u = /* @__PURE__ */ new Set();
  let h = "";
  for (let v = 0; v < o.length; v += 1) {
    const S = o[v];
    if (!S) continue;
    const g = v === f && !l, w = v < i.length && i[v] === S && v < n.length;
    if (g && !w) {
      h = S;
      continue;
    }
    const T = w ? n[v] : r(S);
    T && !u.has(T) && (u.add(T), d.push(T));
  }
  return { keys: d, query: h, usable: !0 };
}
function Ta(e, t, n = "id") {
  const r = e.trim();
  if (!r) return !0;
  const i = r.toLowerCase();
  return t.some((s) => Bn(s, n).toLowerCase() === i || s.label.toLowerCase() === i);
}
function Ca(e, t, n = "id") {
  const r = new Set(t.map((i) => Bn(i, n)));
  return e.filter((i) => !r.has(i));
}
function to(e, t, n, r, i) {
  return i ? i([...e], [...t]) : r === "count" ? e.length ? `${e.length} selected` : "" : r === "chips" ? "" : e.map((s) => _o(s, t, n)).join(", ");
}
const Ma = () => {
};
function Ea({
  values: e,
  onChange: t,
  items: n,
  groups: r = [],
  resolveBy: i = "id",
  mode: s = "multiple",
  appearance: o = "inline",
  display: l = "names",
  formatDisplay: f,
  formatEditing: d,
  renderTrigger: u,
  renderItem: h,
  editRecord: v,
  badge: S,
  trailing: g,
  anchoredKeys: w,
  anchoredLabel: T = "Element link anchor",
  placeholder: $ = "Select…",
  readOnly: H = !1,
  inputReadOnly: j = !1,
  disabled: R = !1,
  autoFocus: Y = !1,
  defaultOpen: I = !1,
  selectAllOnOpen: te = !0,
  uppercase: W = !1,
  allowFreeText: F = !0,
  theme: q,
  className: ie = "",
  style: ue,
  panelWidth: Oe,
  panelMinWidth: _e,
  initialQuery: xe,
  keepAllRows: at = !1,
  maxMenuHeight: he,
  portalTarget: Q,
  autoGrow: ae = !1,
  skipComma: Me = !1,
  collapsedWidth: Xe = 140,
  expandedWidth: M = 280,
  createLabel: We,
  onCreateItem: nt,
  onExit: ge,
  onEscape: pe,
  onTabExit: kt,
  loadItems: Et,
  emptyTitle: Je,
  emptyHint: G,
  sortItems: Ee,
  max: $e,
  disabledIds: ze,
  indicator: fn,
  browse: bt,
  groupToken: Rt
}) {
  const lt = Qn(), ut = q ?? (lt == null ? void 0 : lt.mode) ?? "light", U = Zt(), Re = D((x) => Bn(x, i), [i]), qe = me(() => n.map(Re), [n, Re]), Bt = me(() => new Map(n.map((x) => [Re(x), x])), [n, Re]), vt = D((x) => _o(x, n, i), [n, i]), re = me(() => new Set([...w ?? []].map((x) => x.toLowerCase())), [w]), [ee, Ie] = se(!1), [Tn, jt] = se(""), [Be, B] = se(() => xe ?? ""), [cn, rt] = se(Be), [Yt, we] = se(() => [...e]), [Pr, Cn] = se(null), [xt, en] = se(!1), tn = C(null), Ke = C(null), Ut = C(null), yt = C(null), an = D((x) => {
    if (tn.current = x, !ae) return;
    const A = x == null ? void 0 : x.closest(".gdg-pad");
    if (yt.current = A ?? (x == null ? void 0 : x.closest("[data-picker-field]")) ?? null, A && x) {
      const K = A.getBoundingClientRect().left, le = x.getBoundingClientRect().left - K;
      x.style.maxWidth = `min(400px, calc(100vw - ${K + 2 * le + 8}px))`;
    }
  }, [ae]), Dn = C(null), je = C(null), hn = C(e.join("\0")), it = C(!1), $t = C(/* @__PURE__ */ new Set()), Ht = C(!1), dt = C(!1), ln = C(!1), Mn = C(!1), Ze = C(0), be = C(""), ot = C([...e]), Ye = e.join("\0"), Ge = C(!1), ft = C(null), st = C(null), z = C(null), St = C(""), [Nt, In] = se(0), [Kt, Dt] = se(!1), Ot = C(n);
  Ot.current = n;
  const Gn = C(cn);
  Gn.current = cn;
  const yn = !!v && i === "id", de = me(() => /* @__PURE__ */ new Set([
    ...ze ?? [],
    ...n.filter((x) => x.disabled).map((x) => Re(x))
  ]), [ze, n, Re]), It = D((x, A) => {
    const K = new Set(A), le = [], Z = /* @__PURE__ */ new Set();
    for (const ke of x)
      !ke || Z.has(ke) || (Z.add(ke), le.push(ke));
    let oe = $e === void 0 ? 1 / 0 : Math.max(0, $e - le.filter((ke) => K.has(ke)).length);
    const ve = [];
    for (const ke of le) {
      if (K.has(ke)) {
        ve.push(ke);
        continue;
      }
      de.has(ke) || oe <= 0 || (oe -= 1, ve.push(ke));
    }
    return ve;
  }, [$e, de]), nn = D((x) => x ? e.includes(x) ? !0 : !(de.has(x) || $e !== void 0 && e.length >= $e) : !1, [e, de, $e]), et = me(
    () => to(e, n, i, l, f),
    [e, n, i, l, f]
  ), Tt = D((x) => {
    if (d) return d([...x], n);
    if (s === "single") return x[0] ? vt(x[0]) : "";
    const A = x.map(vt).join(", ");
    return Me ? A : x.length ? `${A}, ` : "";
  }, [d, n, s, vt, Me]), Ue = D((x) => {
    if (x) {
      Ge.current = !0;
      const A = be.current;
      let K = "";
      if (s === "multiple") {
        if (st.current === A && z.current)
          K = St.current.trim();
        else if (A.trim() && !A.trimEnd().endsWith(",")) {
          const Z = hi(A), oe = Vn(Z, Ot.current, i);
          ot.current.includes(oe) || (K = Z);
        }
      }
      const le = s === "single" && ot.current[0] ? Tt([ot.current[0]]) : null;
      ft.current = {
        liveQuery: K,
        previousText: A,
        previousSingleDisplay: le,
        previousSingleQuery: s === "single" ? Gn.current : ""
      };
    } else
      Ge.current = !1, Dt(!1), In((A) => A + 1);
    x && Dt(!0);
  }, [s, i, Tt]), At = me(
    () => n.map((x) => `${Re(x)}${x.label}`).join("\0"),
    [n, Re]
  );
  ce(() => {
    const x = ft.current;
    if (!(!x || Ge.current || !ee))
      if (s === "multiple") {
        const A = Qt(ot.current, qe), K = A.length ? Tt(A) : "", le = ga(K, x.liveQuery, Me);
        le !== be.current && (be.current = le, jt(le)), le === be.current && (st.current = le, z.current = A, St.current = x.liveQuery), le !== x.previousText && (ft.current = null);
      } else {
        const A = ot.current[0];
        if (!A || x.previousSingleDisplay === null) return;
        const K = Tt([A]);
        be.current === x.previousSingleDisplay && (K !== be.current && (be.current = K, jt(K), x.previousSingleQuery.trim() && rt(K), ft.current = null), st.current = K, z.current = [A], St.current = "");
      }
  }, [At, Nt, ee, s, qe, Tt, Me]), ce(() => {
    ee || (we([...e]), ot.current = [...e], hn.current = Ye);
  }, [Ye, ee]);
  const ht = D(() => {
    if (ee || H || R) return;
    it.current = !1, ft.current = null, Ht.current = !0;
    const x = Tt(e);
    be.current = x, ot.current = [...e], we([...e]), jt(x), st.current = x, z.current = [...e], St.current = "", rt(Be), B(""), Ie(!0);
  }, [ee, H, R, e, Tt, Be]);
  wt(() => {
    if (!ee) return;
    const x = tn.current ?? Ke.current;
    x && (x.focus(), (x instanceof HTMLInputElement || x instanceof HTMLTextAreaElement) && (s === "single" && te ? x.setSelectionRange(0, x.value.length) : x.setSelectionRange(x.value.length, x.value.length)));
  }, [ee]), wt(() => {
    if (!Mn.current) return;
    Mn.current = !1;
    const x = tn.current;
    x && (x.focus(), x.setSelectionRange(x.value.length, x.value.length));
  }, [Tn]), wt(() => {
    if (ee) {
      ln.current = !1;
      return;
    }
    ln.current && (ln.current = !1, o === "morph" && Ho(Ut.current) && Oo(Ut.current, Ke.current));
  }, [ee, o]), ce(() => {
    (I || Y) && ht();
  }, []);
  const gt = s === "single" ? cn : hi(Tn), wn = Et ? Pr ?? [] : n, En = me(
    () => Ee ? Ee(wn, Yt) : wn,
    [wn, Ee, Yt]
  ), Pe = W ? gt.trim().toUpperCase() : gt.trim(), $n = !!nt && F && !xt && !!Pe && !Ta(Pe, wn, i);
  ce(() => {
    if (!Et || !ee) return;
    const x = gt.trim();
    if (!x) {
      Cn(null), en(!1);
      return;
    }
    en(!0);
    const A = ++Ze.current, K = setTimeout(() => {
      Et(x).then((le) => {
        Ze.current === A && (Cn(le), en(!1));
      }).catch(() => {
        Ze.current === A && (Cn([]), en(!1));
      });
    }, 400);
    return () => clearTimeout(K);
  }, [Et, ee, gt]);
  const Gt = me(() => {
    const x = En.filter((A) => !A.hidden).map((A) => ({
      id: Re(A),
      label: A.label,
      group: A.group,
      detail: A.detail,
      icon: A.icon,
      disabled: !!A.disabled || !!(ze != null && ze.includes(Re(A))),
      fields: A.fields,
      keywords: A.keywords,
      rowClassName: A.rowClassName,
      rowStyle: A.rowStyle
    }));
    return $n && x.unshift({
      id: Pe,
      label: We ? We(Pe) : `Add “${Pe}”…`,
      keywords: Pe,
      checkable: !1,
      tone: "create",
      pinned: !0
    }), x;
  }, [En, Re, ze, $n, Pe, We]), Fe = D((x) => {
    const A = x.join("\0");
    if (A !== hn.current) {
      if (_n(x, e)) {
        hn.current = A;
        return;
      }
      if (hn.current = A, t(x), nt)
        for (const K of Ca(x, n, i))
          $t.current.has(K) || ($t.current.add(K), nt(K));
    }
  }, [e, t, nt, n, i]), Nn = D((x, A) => {
    !A || !nt || !F || n.some((K) => Re(K) === x) || $t.current.has(x) || ($t.current.add(x), nt(x));
  }, [nt, F, n, Re]), fe = D((x = !0, A = !1) => {
    if (Ge.current || !Ht.current || (ft.current = null, A && o === "morph" && (ln.current = !0), Ht.current = !1, H || R)) return;
    if (it.current) {
      it.current = !1;
      return;
    }
    const K = be.current, le = W ? K.toUpperCase() : K, Z = new Set(qe), oe = st.current === K && !!z.current, ve = s === "single" ? (() => {
      if (oe && z.current) {
        const Mt = z.current[0] ?? "";
        return Mt ? !F && !Z.has(Mt) || !nn(Mt) ? e : [Mt] : F ? [] : e;
      }
      const ke = le.trim();
      if (!ke) return F ? [] : e;
      const Ve = Vn(ke, n, i);
      return !F && !Z.has(Ve) || !nn(Ve) ? e : [Ve];
    })() : (() => {
      if (oe && z.current) {
        const ke = z.current, Ve = [...ke], Mt = St.current.trim();
        if (Mt) {
          const bn = Vn(Mt, n, i);
          bn && Ve.push(bn);
        }
        const _t = Array.from(new Set(Ve.filter(Boolean)));
        let rn = Qt(_t, qe);
        if (!F) {
          const bn = rn.filter((jn) => Z.has(jn));
          if (bn.length === 0 && le.trim() !== "" && _t.length > 0) return [...e];
          rn = bn;
        }
        return It(rn, ke);
      }
      return It(
        Qt(
          ka(le, n, i, e, F),
          qe
        ),
        e
      );
    })();
    st.current = null, z.current = null, St.current = "", ot.current = ve, we(ve), rt(""), Ie(!1), Fe(ve), x && !dt.current && (ge == null || ge());
  }, [H, R, s, n, i, qe, F, e, Fe, ge, o, It, nn, W]), gn = D((x) => {
    Ge.current || (Ie(x), x || fe());
  }, [fe]), pt = D(() => {
    if (Ge.current) return;
    ft.current = null, o === "morph" && ee && (ln.current = !0), it.current = !0, Ht.current = !1;
    const x = Tt(e);
    be.current = x, ot.current = [...e], we([...e]), jt(x), st.current = x, z.current = [...e], St.current = "", rt(""), Ie(!1), pe == null || pe();
  }, [e, Tt, pe, o, ee]);
  ce(() => {
    var le;
    if (!ee) return;
    const x = ((le = Ut.current) == null ? void 0 : le.ownerDocument) ?? document, A = x.defaultView;
    if (!A) return;
    const K = (Z) => {
      var ke, Ve;
      if (Z.key !== "Escape" || Ge.current) return;
      const oe = x.activeElement, ve = Z.target;
      (ke = oe == null ? void 0 : oe.closest) != null && ke.call(oe, "[data-search-edit]") || (Ve = ve == null ? void 0 : ve.closest) != null && Ve.call(ve, "[data-search-edit]") || (Z.preventDefault(), Z.stopImmediatePropagation(), pt());
    };
    return A.addEventListener("keydown", K, !0), () => A.removeEventListener("keydown", K, !0);
  }, [ee, pt]);
  const Se = D((x) => {
    ft.current = null;
    const A = Qt(x, qe), K = Tt(A);
    ot.current = A, be.current = K, st.current = K, z.current = A, St.current = "", we(A), Mn.current = !0, jt(K);
  }, [qe, Tt]), Wn = D((x) => {
    if (Ge.current) return;
    ft.current = null;
    const A = x.id;
    o === "morph" && (ln.current = !0), Ht.current = !1;
    const K = vt(A);
    ot.current = [A], be.current = K, st.current = K, z.current = [A], St.current = "", we([A]), jt(K), rt(""), Ie(!1), Fe([A]), dt.current || ge == null || ge();
  }, [vt, Fe, ge, o]), Ct = (x) => {
    var A, K, le, Z, oe, ve;
    if (!Ge.current) {
      if (x.key === "Escape") {
        x.preventDefault(), pt();
        return;
      }
      if (x.key === "Tab") {
        if (kt) {
          if (x.preventDefault(), s === "single" && ee) {
            dt.current = !0;
            const ke = (A = je.current) == null ? void 0 : A.activateHighlighted();
            if (dt.current = !1, ke) {
              kt(tn.current ?? void 0);
              return;
            }
          }
          ee && fe(!1, !0), kt(tn.current ?? void 0);
          return;
        }
        if (s === "single" && ee) {
          dt.current = !0;
          const ke = (K = je.current) == null ? void 0 : K.activateHighlighted();
          if (dt.current = !1, ke) {
            ge == null || ge();
            return;
          }
        }
        ee && fe(!1, !0), ge == null || ge();
        return;
      }
      if (yn && x.key === "F2" && ee) {
        x.preventDefault(), x.stopPropagation(), (le = je.current) == null || le.focusEditHighlighted();
        return;
      }
      if (yn && x.key === "Enter" && x.altKey) {
        if (sr(x)) {
          x.preventDefault();
          return;
        }
        if (ee) {
          x.preventDefault(), x.stopPropagation(), (Z = je.current) == null || Z.editHighlighted();
          return;
        }
      }
      if (x.key === "ArrowDown" || x.key === "ArrowUp") {
        if (x.preventDefault(), !ee) {
          ht();
          return;
        }
        (oe = je.current) == null || oe.moveHighlight(x.key === "ArrowDown" ? 1 : -1);
        return;
      }
      if (x.key === "Enter") {
        if (x.preventDefault(), x.stopPropagation(), sr(x) || ee && ((ve = je.current) != null && ve.activateHighlighted())) return;
        fe(!0, !0);
        return;
      }
    }
  }, Pn = (x) => {
    var le, Z;
    if (Ge.current) return;
    ft.current = null;
    const A = x.target.value, K = be.current;
    if (s === "multiple" && z.current && st.current === K) {
      const oe = z.current, ve = Tt(oe), ke = W ? ve.toUpperCase() : ve, Ve = W ? A.toUpperCase() : A, Mt = Sa(Ve, ke, oe, (_t) => Vn(_t, n, i));
      if (Mt.usable) {
        const _t = It(Mt.keys, oe);
        be.current = A, jt(A), st.current = A, z.current = _t, St.current = Mt.query, ee || (Ht.current = !0, it.current = !1, Ie(!0)), _n(_t, ot.current) || (ot.current = _t, we(_t), (le = je.current) == null || le.setSelection(_t));
        return;
      }
    }
    if (st.current = null, z.current = null, St.current = "", be.current = A, jt(A), s === "single" && rt(A), ee || (Ht.current = !0, it.current = !1, Ie(!0)), s === "multiple") {
      const oe = It(
        Qt(xa(W ? A.toUpperCase() : A, n, i), qe),
        e
      );
      ot.current = oe, we(oe), (Z = je.current) == null || Z.setSelection(oe);
    }
  }, Wt = (x) => {
    var K, le;
    if (Ge.current) return;
    const A = x == null ? void 0 : x.relatedTarget;
    if (!((K = A == null ? void 0 : A.closest) != null && K.call(A, "[data-search-edit]") || (le = A == null ? void 0 : A.closest) != null && le.call(A, "[data-search-edit-layer]")) && Ht.current) {
      if (it.current) {
        it.current = !1;
        return;
      }
      fe();
    }
  }, An = D((x) => {
    const A = tn.current ?? Ke.current, K = A ? ki(A) : { next: [], prev: [] }, le = () => {
      var oe;
      if (s === "single" && ee) {
        dt.current = !0;
        const ve = (oe = je.current) == null ? void 0 : oe.activateHighlighted();
        return dt.current = !1, !!ve;
      }
      return !1;
    };
    if (kt) {
      if (le()) {
        kt(A ?? void 0);
        return;
      }
      ee && fe(!1, !0), kt(A ?? void 0);
      return;
    }
    if (le()) {
      ge == null || ge();
      const oe = x ? K.prev[0] : K.next[0];
      oe == null || oe.focus();
      return;
    }
    ee && fe(!1, !0), ge == null || ge();
    const Z = x ? K.prev[0] : K.next[0];
    Z == null || Z.focus();
  }, [s, ee, kt, fe, ge]), zn = D((x, A) => {
    const K = Bt.get(x.id);
    if (!K)
      return /* @__PURE__ */ X(qt, { children: [
        /* @__PURE__ */ m(yi, { className: "h-3.5 w-3.5 shrink-0" }),
        /* @__PURE__ */ m("span", { className: "flex-1 truncate", children: x.label })
      ] });
    const le = !!w && (i === "label" ? re.has(K.label.toLowerCase()) : w.has(Re(K))), Z = (S == null ? void 0 : S(K)) ?? K.badge ?? null;
    return /* @__PURE__ */ X(qt, { children: [
      h ? /* @__PURE__ */ m(qt, { children: h(K, A.checked) }) : /* @__PURE__ */ X(qt, { children: [
        K.icon && /* @__PURE__ */ m("span", { className: "shrink-0 [&>svg]:h-3.5 [&>svg]:w-3.5", children: K.icon }),
        /* @__PURE__ */ m("span", { className: "flex-1 truncate", children: K.label }),
        Z && /* @__PURE__ */ m("span", { className: "shrink-0 text-[10px] text-[color:var(--ui-text-faint)]", children: Z }),
        g == null ? void 0 : g(K)
      ] }),
      le && /* @__PURE__ */ m("span", { className: "shrink-0 inline-flex", title: T, "aria-label": T, children: /* @__PURE__ */ m(ts, { className: "h-3.5 w-3.5 text-amber-500" }) })
    ] });
  }, [Bt, w, re, i, Re, S, h, g, T]), qn = /* @__PURE__ */ m(
    ya,
    {
      ref: je,
      mode: "inline",
      hideTrigger: !0,
      open: ee,
      onOpenChange: gn,
      anchorRef: o === "morph" ? Dn : ae ? yt : Ut,
      items: Gt,
      groups: r,
      query: gt,
      onSelect: Wn,
      closeOnSelect: s === "single",
      selectedId: s === "single" && Yt[0] !== void 0 ? Vn(Yt[0], n, i) : void 0,
      multiple: s === "multiple" ? {
        selectedIds: Yt,
        mode: "live",
        onDraftChange: Se,
        onToggle: Nn,
        onCommit: Ma,
        max: $e,
        disabledIds: ze,
        indicator: fn,
        groupToken: Rt
      } : void 0,
      openOnFocus: !1,
      autoFocus: !1,
      highlightOnOpen: s === "single",
      browseAll: r.length === 0,
      browseExpanded: r.length > 0 && (bt ?? "open") === "open",
      expandableGroups: r.length > 0 && bt === "accordion",
      groupExpandMode: "single",
      renderItem: zn,
      editRecord: yn ? (x) => {
        const A = Bt.get(x.id);
        return A ? v(A) : void 0;
      } : void 0,
      onEditPendingChange: Ue,
      onEditExitTab: An,
      emptyTitle: xt ? "Searching…" : Je,
      emptyHint: xt ? "Fetching matching records." : G,
      theme: ut,
      panelWidth: Oe,
      panelMinWidth: _e,
      keepAllRows: at,
      maxMenuHeight: he,
      portalTarget: Q
    }
  ), Lt = o === "chip", Vt = o === "wrap", pn = !Lt && !Vt && ae, Hn = !ee && !et, Xt = ee ? Tn : et, Ft = {
    ref: an,
    /* Chip: the INPUT holds the committed keys (cast reads "1") while the
       overlay renders the resolved face ("1. GEORGE") — the old
       EntityDropdown's transparent-input contract. */
    value: ee ? Tn : Lt ? e.join(", ") : et,
    disabled: R,
    readOnly: j,
    placeholder: "",
    onFocus: ht,
    onClick: ht,
    onChange: Pn,
    onBlur: Wt,
    onKeyDown: Ct,
    autoComplete: "off",
    spellCheck: !1,
    ...yn ? { "aria-keyshortcuts": "Alt+Enter F2" } : {}
  }, kn = Ce(5, 7, U), xn = Ce(9, 12, U), Sn = Ce(12, 14, U);
  if (o === "button") {
    const x = (Z) => Ct(Z), A = ee ? Yt : e, K = to(A, n, i, l, f), le = !K;
    return /* @__PURE__ */ X(
      "div",
      {
        ref: Ut,
        "data-picker-field": !0,
        className: `relative ${ie}`,
        style: ue,
        onMouseDown: (Z) => Z.stopPropagation(),
        onContextMenu: (Z) => {
          Z.preventDefault(), Z.stopPropagation();
        },
        children: [
          u ? /* @__PURE__ */ m("span", { className: "pointer-events-none flex w-full min-w-0 items-center", children: u({ values: [...A], items: n, display: K, open: ee, toggle: ht }) }) : /* @__PURE__ */ X(
            Lr,
            {
              ref: Ke,
              variant: "outline",
              theme: ut === "dark" ? "dark" : "light",
              disabled: R,
              onClick: H ? void 0 : () => ee ? fe() : ht(),
              onKeyDown: x,
              "data-search-trigger": !0,
              "data-state": ee ? "open" : "closed",
              "aria-haspopup": "listbox",
              "aria-expanded": ee && !Kt,
              className: "w-full justify-between gap-2",
              children: [
                l === "chips" && A.length > 0 ? /* @__PURE__ */ m("span", { className: "flex min-w-0 flex-1 flex-wrap items-center gap-1 overflow-hidden", children: A.map((Z) => /* @__PURE__ */ m(
                  "span",
                  {
                    className: "inline-flex items-center rounded border border-[color:var(--ui-border)] bg-[var(--ui-card-bg)] px-1.5 py-0.5 text-[10px] text-[color:var(--ui-text)]",
                    children: vt(Z)
                  },
                  Z
                )) }) : /* @__PURE__ */ m("span", { className: `min-w-0 flex-1 truncate text-left ${le ? "italic text-[color:var(--ui-text-faint)]" : ""}`, children: K || $ }),
                /* @__PURE__ */ m(Er, { className: "h-3 w-3 shrink-0 text-[color:var(--ui-text-faint)]" })
              ]
            }
          ),
          qn
        ]
      }
    );
  }
  if (o === "morph")
    return /* @__PURE__ */ m(
      Li,
      {
        expanded: ee,
        collapsedWidth: Xe,
        expandedWidth: M,
        rootRef: Ut,
        "data-picker-field": !0,
        className: ie,
        style: ue,
        trigger: u ? u({ values: [...e], items: n, display: et, open: ee, toggle: ht }) : (
          /* The collapsed face IS the chip: one trigger recipe for both
             faces, so a morph picker matches every other value field. */
          /* @__PURE__ */ X(
            "button",
            {
              type: "button",
              disabled: R,
              tabIndex: ee ? -1 : 0,
              onClick: ht,
              className: "ui-press flex w-full cursor-pointer select-none items-center justify-between gap-2 rounded-[var(--ui-radius-btn)] border border-[color:var(--ui-border-strong)] bg-[var(--ui-panel-bg)] text-left outline-none transition-colors hover:border-[color:var(--ui-input-focus-border)] disabled:cursor-default disabled:opacity-50",
              style: { padding: `${kn}px ${xn}px`, fontSize: Sn },
              children: [
                /* @__PURE__ */ m("span", { className: `min-w-0 flex-1 truncate ${Hn ? "italic text-[color:var(--ui-text-muted)]" : ""}`, children: et || $ }),
                /* @__PURE__ */ m(Er, { className: "pointer-events-none h-3 w-3 shrink-0 text-[color:var(--ui-text-faint)]" })
              ]
            }
          )
        ),
        field: /* @__PURE__ */ X("div", { ref: Dn, className: "relative h-full", children: [
          /* @__PURE__ */ m(
            "input",
            {
              ...Ft,
              tabIndex: ee ? 0 : -1,
              className: `${Yr("sm")} h-full w-full`
            }
          ),
          qn
        ] })
      }
    );
  const Ln = Lt ? Ce(5, 7, U) : 0, mn = Lt ? Ce(9, 12, U) : 0;
  return H ? /* @__PURE__ */ m(
    "div",
    {
      ref: Ut,
      "data-picker-field": !0,
      className: `relative ${Lt ? "flex w-full items-center gap-1.5 rounded border border-[color:var(--ui-border-strong)] bg-[var(--ui-panel-bg)] text-left" : Vt ? "min-h-[1lh] w-full pb-[1lh]" : "h-[1lh] w-full"} ${ie}`,
      style: Lt ? { padding: `${Ln}px ${mn}px`, fontSize: Ce(12, 14, U), ...ue } : ue,
      children: /* @__PURE__ */ m(
        "input",
        {
          readOnly: !0,
          tabIndex: -1,
          value: et,
          className: Lt ? "w-full min-w-0 bg-transparent outline-none" : "absolute inset-0 h-full w-full bg-transparent text-inherit outline-none",
          style: { color: "inherit", caretColor: "transparent" }
        }
      )
    }
  ) : /* @__PURE__ */ X(
    "div",
    {
      ref: Ut,
      "data-picker-field": !0,
      className: `relative ${Lt ? "ui-press flex w-full items-center gap-1.5 rounded-[var(--ui-radius-btn)] border border-[color:var(--ui-border-strong)] bg-[var(--ui-panel-bg)] text-left outline-none focus-within:border-[color:var(--ui-input-focus-border)]" : Vt ? "flex min-h-[1lh] w-full" : pn ? "w-max max-w-[400px] min-w-[72px]" : "h-[1lh] w-full"} ${ie}`,
      style: Lt ? { padding: `${Ln}px ${mn}px`, fontSize: Sn, ...ue } : ue,
      onMouseDown: (x) => x.stopPropagation(),
      onContextMenu: (x) => {
        x.preventDefault(), x.stopPropagation();
      },
      onAuxClick: ht,
      children: [
        Lt && u ? /* @__PURE__ */ m("span", { className: "pointer-events-none flex min-w-0 flex-1 items-center", children: u({ values: [...e], items: n, display: et, open: ee, toggle: ht }) }) : Vt ? (
          /* Wrapped cell editor (RM-454): the visible text, hidden sizing mirror
             and transparent textarea share ONE grid cell / content box, font,
             line-height, padding and wrapping. The old absolute textarea used the
             root's padding box with default textarea metrics, so the painted
             text and caret sat in different boxes and clicked lines missed. */
          /* @__PURE__ */ X("span", { className: "relative grid min-h-[1lh] w-full flex-1 ui-touch-editable leading-relaxed", children: [
            /* @__PURE__ */ m("span", { "aria-hidden": "true", className: "invisible col-start-1 row-start-1 block whitespace-pre-wrap break-words pb-[1lh]", children: `${Xt || $}​` }),
            /* @__PURE__ */ m(
              "span",
              {
                className: `pointer-events-none col-start-1 row-start-1 block whitespace-pre-wrap break-words pb-[1lh] ${Hn ? "italic text-[color:var(--ui-text-muted)]" : ""}`,
                children: Xt || $
              }
            ),
            /* @__PURE__ */ m(
              "textarea",
              {
                ...Ft,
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
        ) : pn ? /* @__PURE__ */ m(
          "input",
          {
            ...Ft,
            placeholder: $,
            className: "block min-w-[72px] max-w-[400px] bg-transparent outline-none ui-touch-editable",
            style: { fieldSizing: "content", width: "auto", caretColor: "#2563eb" }
          }
        ) : /* @__PURE__ */ X(qt, { children: [
          l === "chips" && !ee ? /* @__PURE__ */ X("span", { className: "flex min-w-0 flex-1 flex-wrap items-center gap-1", children: [
            e.map((x) => /* @__PURE__ */ m(
              "span",
              {
                className: "inline-flex items-center rounded border border-[color:var(--ui-border)] bg-[var(--ui-card-bg)] px-1.5 py-0.5 text-[10px] text-[color:var(--ui-text)]",
                children: vt(x)
              },
              x
            )),
            e.length === 0 && /* @__PURE__ */ m("span", { className: "italic text-[color:var(--ui-text-muted)]", children: $ })
          ] }) : /* @__PURE__ */ m(
            "span",
            {
              className: `pointer-events-none text-left ui-touch-editable ${Lt ? "min-w-0 flex-1 truncate" : "absolute inset-y-0 inset-x-0 flex items-center truncate whitespace-nowrap"} ${Hn ? "italic text-[color:var(--ui-text-muted)]" : ""}`,
              children: Xt || $
            }
          ),
          /* @__PURE__ */ m(
            "input",
            {
              ...Ft,
              className: "absolute inset-0 h-full w-full bg-transparent text-transparent outline-none ui-touch-editable",
              style: Lt ? { caretColor: "#2563eb", color: "transparent", paddingLeft: mn, paddingRight: mn + 16 } : { caretColor: "#2563eb", color: "transparent" }
            }
          )
        ] }),
        Lt && /* @__PURE__ */ m(Er, { className: "pointer-events-none h-3 w-3 shrink-0 text-[color:var(--ui-text-faint)]" }),
        qn
      ]
    }
  );
}
function $a(e) {
  const t = /* @__PURE__ */ new Map(), n = /* @__PURE__ */ new Map();
  let r = 0;
  const i = (s) => {
    let o = t.get(s);
    o || (o = { current: null }, t.set(s, o));
    let l = n.get(s);
    return l || (l = (f) => {
      const { value: d, onChange: u, onFinishedEditing: h, isHighlighted: v, validatedSelection: S, initialValue: g } = f, w = o.current, { cfg: T, align: $, activation: H, selectAllOnOpen: j, portal: R } = w, Y = C(d), I = C(!1), te = C(null), W = (d == null ? void 0 : d.kind) === ct.Custom ? d.data : void 0, F = (W == null ? void 0 : W.kind) === "kit-action-field", q = String(F ? (W == null ? void 0 : W.value) ?? "" : (d == null ? void 0 : d.data) ?? ""), ie = (Q) => {
        var Xe, M, We;
        const ae = ((Xe = Y.current) == null ? void 0 : Xe.kind) === ct.Custom && ((M = Y.current.data) == null ? void 0 : M.kind) === "kit-action-field" ? Y.current : (d == null ? void 0 : d.kind) === ct.Custom && ((We = d.data) == null ? void 0 : We.kind) === "kit-action-field" ? d : null, Me = ae ? { ...ae, copyData: Q, data: { ...ae.data, value: Q, displayValue: Q } } : { kind: ct.Text, data: Q, displayData: Q, allowOverlay: !0 };
        Y.current = Me, u(Me);
      }, ue = () => h(Y.current), Oe = () => h(Y.current, [1, 0]), _e = () => h(void 0, [0, 0]);
      if (ce(() => {
        if (H < 0) return;
        F && g !== void 0 && ie(g);
        const Q = te.current;
        Q && (Q.focus(), j ? Q.select() : Q.setSelectionRange(Q.value.length, Q.value.length));
      }, [H]), T === null)
        return /* @__PURE__ */ m(
          Qo,
          {
            style: $ ? { textAlign: $ } : void 0,
            highlight: v,
            autoFocus: (d == null ? void 0 : d.readonly) !== !0,
            disabled: (d == null ? void 0 : d.readonly) === !0,
            altNewline: !0,
            value: q,
            validatedSelection: S,
            onChange: (Q) => ie(Q.target.value)
          }
        );
      if (T.kind === "text") {
        const Q = (ae) => ie(T.uppercase ? ae.toUpperCase() : ae);
        return /* @__PURE__ */ m(
          "input",
          {
            ref: te,
            className: "ui-input",
            value: q,
            style: {
              width: "100%",
              height: "100%",
              border: "none",
              borderRadius: 0,
              background: "transparent",
              textAlign: T.align ?? $,
              outline: "none"
            },
            placeholder: T.placeholder,
            onChange: (ae) => Q(ae.target.value),
            onKeyDown: (ae) => {
              if (ae.key === "Enter" && !ae.shiftKey) {
                ae.preventDefault(), ae.stopPropagation();
                const Me = Y.current;
                window.setTimeout(() => h(Me), 0);
              }
            }
          }
        );
      }
      const xe = (d == null ? void 0 : d.kind) === ct.Custom ? d.data : void 0, at = T.seedValue ?? (xe ? xe.seedValue ?? xe.value ?? "" : (d == null ? void 0 : d.data) ?? ""), he = (Q) => {
        I.current = !0, ie(Q[0] ?? "");
      };
      return /* @__PURE__ */ m("div", { style: { width: "100%", height: "100%" }, onKeyDown: (Q) => Q.stopPropagation(), children: /* @__PURE__ */ m(
        Ea,
        {
          appearance: "inline",
          mode: "single",
          values: at ? [at] : [],
          items: T.items,
          groups: T.groups,
          resolveBy: T.resolveBy ?? "id",
          onChange: he,
          onExit: () => {
            I.current ? ue() : _e();
          },
          onTabExit: () => Oe(),
          onEscape: () => {
            I.current = !1, _e();
          },
          placeholder: T.placeholder,
          style: { height: "100%" },
          defaultOpen: !0,
          autoFocus: !0,
          initialQuery: g,
          selectAllOnOpen: j,
          browse: T.browse,
          panelMinWidth: T.panelMinWidth,
          createLabel: T.createLabel,
          onCreateItem: T.onCreateItem,
          portalTarget: R,
          allowFreeText: !1
        }
      ) });
    }, n.set(s, l)), { Editor: l, box: o };
  };
  return (s) => {
    var Oe;
    const o = e();
    if (!o) return;
    const { readOnlyRef: l, columns: f, getValue: d, editors: u, getEditor: h, portalRef: v } = o, S = o.columnOffset ?? 0;
    if (l.current) return;
    const g = s == null ? void 0 : s.location, w = (s == null ? void 0 : s.kind) === ct.Custom ? (Oe = s.data) == null ? void 0 : Oe.kind : void 0, T = w === "kit-picker", $ = w === "kit-action-field";
    if (!g || s.kind !== ct.Text && !T && !$ || s.readonly === !0) return;
    const [H, j] = g, R = f[H - S];
    if (!R) return;
    const Y = R.key;
    let I = h ? h(j, Y) : u == null ? void 0 : u[Y];
    (I == null ? void 0 : I.kind) === "text" && I.align === void 0 && R.align && (I = { ...I, align: R.align });
    const te = !I && (R.align === "center" || R.align === "right");
    if (!I && !te && !$) return;
    const W = String(d(j, Y) ?? ""), F = String(T ? s.data.seedValue ?? s.data.value ?? "" : s.data ?? ""), q = W === F, { Editor: ie, box: ue } = i(Y);
    return ue.current = {
      cfg: I ?? null,
      align: R.align,
      activation: ++r,
      selectAllOnOpen: q,
      portal: v.current
    }, !I || I.kind === "text" ? { editor: ie } : { editor: ie, disablePadding: !0, styleOverride: { overflow: "visible" } };
  };
}
function Na() {
  const e = Vr(), t = C(!1);
  return ce(() => {
    const n = e ?? (typeof document < "u" ? document : null), r = n == null ? void 0 : n.defaultView;
    if (!r) return;
    const i = (s) => {
      s.key === "Escape" && t.current && s.preventDefault();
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
function Bo({
  value: e,
  onChange: t,
  triggerLabel: n = "Filter",
  triggerIcon: r,
  placeholder: i = "Filter…",
  collapsedWidth: s = 88,
  expandedWidth: o = 200,
  variant: l = "subtle",
  triggerCollapse: f = !1,
  iconWithLabel: d = !0,
  triggerReveal: u = !1,
  theme: h,
  active: v = !1,
  autoFocus: S = !1,
  onExpandedChange: g,
  stretch: w = !1,
  actions: T,
  leadingIcon: $,
  showClear: H = !0,
  onSubmit: j,
  onCancel: R,
  cancelOnEscape: Y = !1,
  cancelOnOutside: I = !1,
  className: te = "",
  "aria-label": W
}) {
  const [F, q] = se(S), ie = C(F);
  ie.current = F;
  const ue = C(null), Oe = C(null), _e = C(null), xe = wi(), at = Zt(), he = Ce(9, 13, at), Q = D((G) => {
    ie.current !== G && (ie.current = G, q(G), g == null || g(G));
  }, [g]), ae = D((G = !1) => {
    var Ee;
    Q(!1), (Ee = Oe.current) == null || Ee.blur(), G && requestAnimationFrame(() => {
      var $e;
      return ($e = _e.current) == null ? void 0 : $e.focus();
    });
  }, [Q]), Me = D(() => {
    const G = Oe.current;
    if (!G) return;
    G.focus({ preventScroll: !0 });
    const Ee = G.value.length;
    G.setSelectionRange(Ee, Ee);
  }, []), Xe = D(() => {
    ie.current || cs(() => Q(!0)), Me();
  }, [Q, Me]);
  ce(() => {
    S && !ie.current && Q(!0);
  }, [S, Q]), wt(() => {
    S && F && Me();
  }, [S, F, Me]), ce(() => {
    var $e;
    if (!F) return;
    const G = (($e = ue.current) == null ? void 0 : $e.ownerDocument) ?? document, Ee = (ze) => {
      var bt;
      const fn = ze.target;
      fn && ((bt = ue.current) != null && bt.contains(fn) || (I && (R == null || R()), ae()));
    };
    return G.addEventListener("pointerdown", Ee, !0), () => G.removeEventListener("pointerdown", Ee, !0);
  }, [F, ae, I, R]);
  const M = D((G) => {
    var $e;
    if (!F) return;
    const Ee = G.relatedTarget;
    Ee && (($e = ue.current) != null && $e.contains(Ee)) || (I && (R == null || R()), ae());
  }, [F, ae, I, R]), We = D((G) => {
    if (G.key === "Enter") {
      if (G.preventDefault(), sr(G)) return;
      j == null || j(e), ae(!0);
      return;
    }
    G.key === "Escape" && (G.preventDefault(), G.stopPropagation(), Y ? R == null || R() : t(""), ae(!0));
  }, [t, ae, Y, R, j, e]), nt = r === void 0 ? /* @__PURE__ */ m(ui, { className: "w-3.5 h-3.5" }) : r, ge = $ === void 0 ? nt : $, Et = 8 + (((T == null ? void 0 : T.length) || 0) + (H && e ? 1 : 0)) * (xe.box + 2), Je = (G) => /* @__PURE__ */ m(
    "span",
    {
      style: { width: xe.icon, height: xe.icon },
      className: "flex items-center justify-center [&>svg]:w-full [&>svg]:h-full",
      children: G
    }
  );
  return /* @__PURE__ */ m(
    Li,
    {
      expanded: F,
      collapsedWidth: s,
      expandedWidth: o,
      rootRef: ue,
      shrink: !0,
      stretch: w,
      "data-morph-search": !0,
      "data-theme": h,
      "data-expanded": F ? "true" : "false",
      className: te,
      onBlur: M,
      trigger: /* @__PURE__ */ m(
        Lr,
        {
          ref: _e,
          type: "button",
          variant: l,
          size: "minimal",
          theme: h,
          icon: nt,
          collapse: f,
          iconWithLabel: d,
          revealOnHover: u,
          active: v,
          keepLabelOnActive: !0,
          onClick: Xe,
          className: `${f ? "w-auto" : "w-full"} ${w ? "justify-center" : "justify-start"} ${F ? "pointer-events-none" : ""}`,
          tabIndex: F ? -1 : 0,
          "aria-expanded": F,
          "aria-label": W || n,
          "data-morph-search-trigger": !0,
          children: /* @__PURE__ */ m("span", { className: `min-w-0 ${f ? "" : "truncate"}`, children: n })
        }
      ),
      field: /* @__PURE__ */ X(qt, { children: [
        ge && /* @__PURE__ */ m(
          "span",
          {
            className: "ui-icon absolute top-1/2 -translate-y-1/2 pointer-events-none",
            style: { left: he, width: xe.icon, height: xe.icon },
            children: Je(ge)
          }
        ),
        /* @__PURE__ */ m(
          "input",
          {
            ref: Oe,
            value: e,
            onChange: (G) => t(G.target.value),
            onKeyDown: We,
            placeholder: i,
            "aria-label": W || i,
            tabIndex: F ? 0 : -1,
            "data-morph-search-input": !0,
            style: { paddingLeft: ge ? he + xe.icon + 6 : 10, paddingRight: Et },
            className: `${Yr("sm")} w-full`
          }
        ),
        /* @__PURE__ */ X("span", { className: "absolute right-1 top-1/2 -translate-y-1/2 flex items-center gap-0.5", children: [
          T == null ? void 0 : T.map((G) => /* @__PURE__ */ m(
            "button",
            {
              type: "button",
              "aria-label": G.label,
              title: G.label,
              tabIndex: F ? 0 : -1,
              onMouseDown: (Ee) => Ee.preventDefault(),
              onClick: () => {
                G.onClick(e, { close: () => ae(!0) }), G.keepOpen || ae(!0);
              },
              style: { width: xe.box, height: xe.box },
              className: "flex items-center justify-center rounded text-zinc-400 hover:text-zinc-700",
              "data-morph-search-action": G.key,
              children: Je(G.icon)
            },
            G.key
          )),
          H && e && /* @__PURE__ */ m(
            "button",
            {
              type: "button",
              "aria-label": "Clear",
              tabIndex: F ? 0 : -1,
              onClick: () => {
                var G;
                t(""), (G = Oe.current) == null || G.focus({ preventScroll: !0 });
              },
              style: { width: xe.box, height: xe.box },
              className: "flex items-center justify-center rounded text-zinc-400 hover:text-zinc-700",
              "data-morph-search-clear": !0,
              children: /* @__PURE__ */ m(vi, { size: xe.icon })
            }
          )
        ] })
      ] })
    }
  );
}
function Aa({
  triggerLabel: e,
  triggerIcon: t = /* @__PURE__ */ m(yi, { className: "w-3.5 h-3.5" }),
  fieldIcon: n = null,
  actions: r = [],
  onSubmit: i,
  onCancel: s,
  clearOnSubmit: o = !0,
  clearOnCancel: l = !0,
  onChange: f,
  value: d,
  variant: u = "primary",
  triggerCollapse: h = !1,
  iconWithLabel: v = !0,
  ...S
}) {
  const g = ($) => {
    i == null || i($), o && f("");
  }, w = () => {
    s == null || s(), l && f("");
  }, T = [
    ...r,
    ...i ? [{
      key: "submit",
      label: "Submit",
      icon: /* @__PURE__ */ m(bi, { className: "w-3.5 h-3.5" }),
      onClick: g
    }] : [],
    ...s ? [{
      key: "cancel",
      label: "Cancel",
      icon: /* @__PURE__ */ m(vi, { className: "w-3.5 h-3.5" }),
      onClick: w
    }] : []
  ];
  return /* @__PURE__ */ m(
    Bo,
    {
      ...S,
      value: d,
      onChange: f,
      triggerLabel: e,
      triggerIcon: t,
      triggerCollapse: h,
      iconWithLabel: v,
      leadingIcon: n,
      actions: T,
      showClear: !1,
      variant: u,
      onSubmit: i ? g : void 0,
      onCancel: s ? w : void 0,
      cancelOnEscape: !!s,
      cancelOnOutside: !!s
    }
  );
}
function dr(e) {
  const t = e.bgCell.replace("#", "");
  if (t.length !== 6) return e.textDark === "#ffffff";
  const n = parseInt(t, 16);
  return (0.2126 * (n >> 16 & 255) + 0.7152 * (n >> 8 & 255) + 0.0722 * (n & 255)) / 255 < 0.5;
}
function Ko(e, t, n, r, i, s) {
  const o = Math.min(s, i / 2, r / 2);
  e.beginPath(), e.moveTo(t + o, n), e.lineTo(t + r - o, n), e.quadraticCurveTo(t + r, n, t + r, n + o), e.lineTo(t + r, n + i - o), e.quadraticCurveTo(t + r, n + i, t + r - o, n + i), e.lineTo(t + o, n + i), e.quadraticCurveTo(t, n + i, t, n + i - o), e.lineTo(t, n + o), e.quadraticCurveTo(t, n, t + o, n), e.closePath();
}
function Dr(e, t, n, r, i, s) {
  e.save(), e.strokeStyle = s, e.lineWidth = Math.max(1.25, i / 10), e.lineCap = "round", e.lineJoin = "round";
  const o = i / 2, l = n + o, f = r + o;
  if (e.beginPath(), t === "plus")
    e.moveTo(n + i * 0.15, f), e.lineTo(n + i * 0.85, f), e.moveTo(l, r + i * 0.15), e.lineTo(l, r + i * 0.85);
  else if (t === "trash") {
    const d = r + i * 0.28;
    e.moveTo(n + i * 0.16, d), e.lineTo(n + i * 0.84, d), e.moveTo(n + i * 0.3, d), e.lineTo(n + i * 0.34, r + i * 0.14), e.lineTo(n + i * 0.66, r + i * 0.14), e.lineTo(n + i * 0.7, d), e.moveTo(n + i * 0.26, d), e.lineTo(n + i * 0.32, r + i * 0.86), e.lineTo(n + i * 0.68, r + i * 0.86), e.lineTo(n + i * 0.74, d);
  } else if (t === "chevron")
    e.moveTo(n + i * 0.35, r + i * 0.24), e.lineTo(n + i * 0.62, f), e.lineTo(n + i * 0.35, r + i * 0.76);
  else if (t === "search") {
    const d = i * 0.28;
    e.arc(l - i * 0.06, f - i * 0.06, d, 0, Math.PI * 2), e.moveTo(l + d * 0.45, f + d * 0.45), e.lineTo(n + i * 0.86, r + i * 0.86);
  } else if (t === "info") {
    const d = i * 0.42;
    e.arc(l, f, d, 0, Math.PI * 2), e.stroke(), e.beginPath(), e.moveTo(l, f - d * 0.12), e.lineTo(l, f + d * 0.55), e.stroke(), e.beginPath(), e.moveTo(l, f - d * 0.52), e.lineTo(l, f - d * 0.46), e.stroke(), e.restore();
    return;
  } else if (t === "lock" || t === "unlock") {
    const d = r + i * 0.48;
    if (e.strokeRect(n + i * 0.22, d, i * 0.56, i * 0.36), e.beginPath(), t === "lock") {
      const u = r + i * 0.34, h = i * 0.16;
      e.moveTo(l - h, d), e.lineTo(l - h, u), e.arc(l, u, h, Math.PI, 0, !1), e.lineTo(l + h, d);
    } else {
      const u = r + i * 0.27, h = i * 0.15;
      e.moveTo(l - h, d), e.lineTo(l - h, u), e.arc(l, u, h, Math.PI, 0, !1), e.lineTo(l + h, u - i * 0.02);
    }
    e.stroke(), e.beginPath(), e.moveTo(l, d + i * 0.11), e.lineTo(l, d + i * 0.25), e.stroke(), e.restore();
    return;
  } else
    e.moveTo(n + i * 0.18, f), e.lineTo(n + i * 0.42, r + i * 0.74), e.lineTo(n + i * 0.84, r + i * 0.28);
  e.stroke(), e.restore();
}
const La = {
  neutral: { bg: "rgba(113, 113, 122, 0.16)", fg: "#52525b" },
  accent: { bg: "rgba(37, 99, 235, 0.14)", fg: "#1d4ed8" },
  success: { bg: "rgba(5, 150, 105, 0.14)", fg: "#047857" },
  warning: { bg: "rgba(217, 119, 6, 0.16)", fg: "#b45309" },
  danger: { bg: "rgba(220, 38, 38, 0.14)", fg: "#b91c1c" }
}, Ra = {
  neutral: { bg: "rgba(161, 161, 170, 0.18)", fg: "#d4d4d8" },
  accent: { bg: "rgba(96, 165, 250, 0.2)", fg: "#bfdbfe" },
  success: { bg: "rgba(52, 211, 153, 0.2)", fg: "#a7f3d0" },
  warning: { bg: "rgba(251, 191, 36, 0.2)", fg: "#fde68a" },
  danger: { bg: "rgba(248, 113, 113, 0.2)", fg: "#fecaca" }
};
function Da(e, t, n, r) {
  const i = dr(n), s = r.variant ?? "subtle", l = Math.max(14, t.height - 4 * 2), f = t.y + (t.height - l) / 2, d = t.x + 4, u = t.width - 8;
  if (u <= 0) return;
  let h = null, v = null, S = n.textDark;
  s === "primary" ? (h = n.accentColor, S = n.accentFg) : s === "outline" ? v = n.borderColor : s === "danger" ? (S = i ? "#fca5a5" : "#b91c1c", v = i ? "rgba(248, 113, 113, 0.4)" : "rgba(220, 38, 38, 0.35)") : h = n.bgBubble, e.save(), e.globalAlpha = r.disabled ? 0.45 : 1, Ko(e, d, f, u, l, 6), h && (e.fillStyle = h, e.fill()), r.hoverAmount > 0 && !r.disabled && (e.fillStyle = s === "primary" ? "rgba(255,255,255,0.14)" : "rgba(0,0,0,0.06)", e.globalAlpha *= Math.min(1, r.hoverAmount), e.fill()), r.highlighted && !r.disabled && (e.strokeStyle = n.accentColor, e.globalAlpha = 0.55, e.lineWidth = 1.5, e.stroke(), e.globalAlpha = 1), v && (e.strokeStyle = v, e.lineWidth = 1, e.stroke());
  const g = Math.max(10, Math.min(12, l - 8));
  e.font = `600 ${g}px ${n.fontFamily}`, e.textBaseline = "middle";
  const w = Math.min(14, l - 6), T = 5, H = e.measureText(r.label).width + (r.icon ? w + T : 0);
  let j = d + Math.max(6, (u - H) / 2);
  const R = f + l / 2;
  r.icon && (Dr(e, r.icon, j, R - w / 2, w, S), j += w + T), e.fillStyle = S, e.textAlign = "left", e.fillText(r.label, j, R), e.restore();
}
const Ia = ({ value: e, onFinishedEditing: t }) => {
  const n = e == null ? void 0 : e.data, r = Qn(), [i, s] = se((n == null ? void 0 : n.value) ?? "");
  if (!n) return null;
  const o = (f) => {
    var d;
    f !== void 0 && ((d = n.onSubmit) == null || d.call(n, f)), t(f === void 0 ? void 0 : e);
  }, l = {
    value: i,
    onChange: s,
    triggerLabel: n.label,
    placeholder: n.placeholder ?? (n.mode === "search" ? "Search…" : "Type…"),
    autoFocus: !0,
    theme: (r == null ? void 0 : r.mode) ?? "light",
    onCancel: () => o(void 0),
    cancelOnEscape: !0,
    cancelOnOutside: !0
  };
  return /* @__PURE__ */ m("div", { style: { width: "100%", height: "100%", display: "flex", alignItems: "center" }, children: n.mode === "search" ? /* @__PURE__ */ m(Bo, { ...l, onSubmit: (f) => o(f), expandedWidth: 260 }) : /* @__PURE__ */ m(Aa, { ...l, variant: n.variant === "danger" ? "outline" : n.variant ?? "primary", triggerIcon: void 0, clearOnSubmit: !1, onSubmit: (f) => o(f) }) });
};
function Pa(e, t) {
  return {
    kind: ct.Custom,
    isMatch: (n) => {
      var r;
      return ((r = n.data) == null ? void 0 : r.kind) === e;
    },
    draw: t,
    needsHover: !0
  };
}
const Ha = {
  kind: ct.Custom,
  isMatch: (e) => {
    var t;
    return ((t = e.data) == null ? void 0 : t.kind) === "kit-badge";
  },
  draw: ({ ctx: e, rect: t, theme: n }, r) => {
    const i = r.data.tone ?? "neutral", s = dr(n) ? Ra[i] : La[i], o = Math.max(10, Math.min(11, t.height - 10));
    e.save(), e.font = `600 ${o}px ${n.fontFamily}`;
    const l = e.measureText(r.data.label).width, d = Math.min(t.width - 8, l + 7 * 2), u = Math.min(t.height - 8, o + 8), h = t.x + (t.width - d) / 2, v = t.y + (t.height - u) / 2;
    Ko(e, h, v, d, u, u / 2), e.fillStyle = s.bg, e.fill(), e.fillStyle = s.fg, e.textAlign = "center", e.textBaseline = "middle", e.fillText(r.data.label, t.x + t.width / 2, v + u / 2), e.restore();
  }
}, Oa = {
  ...Pa("kit-field", (e, t) => {
    Da(e.ctx, e.rect, e.theme, {
      label: t.data.value ? `${t.data.label}: ${t.data.value}` : t.data.label,
      icon: t.data.icon ?? (t.data.mode === "search" ? "search" : "plus"),
      variant: t.data.variant ?? (t.data.mode === "action" ? "primary" : "subtle"),
      hoverAmount: e.hoverAmount,
      highlighted: e.highlighted
    });
  }),
  provideEditor: () => ({ editor: Ia, disablePadding: !0, styleOverride: { overflow: "visible" } })
}, Fa = [
  Ha,
  Oa
], _a = Fa, ai = 24, no = 24, Mr = 4;
function Go(e, t, n, r, i = {}) {
  const s = Math.max(0, e);
  if (t === "full") return { laneStart: 0, laneWidth: s, bodyWidth: 0 };
  const o = Math.min(s, Math.max(0, t)), l = i.padding ?? 8, f = i.gap ?? Mr, d = Math.max(0, s - o);
  if (n === "after-text") {
    const h = Math.min(d, Math.max(0, l + Math.max(0, r) + f));
    return { laneStart: h, laneWidth: o, bodyWidth: h };
  }
  const u = d;
  return { laneStart: u, laneWidth: o, bodyWidth: u };
}
function ro(e, t, n, r, i, s = {}) {
  if (!Number.isFinite(e) || t <= 0) return !1;
  const o = Go(t, n, r, i, s);
  return e >= o.laneStart && e <= o.laneStart + o.laneWidth;
}
const io = 90;
function ur(e, t, n) {
  if (n === "full") return e >= 0 && e <= t;
  if (!Number.isFinite(e) || t <= 0) return !1;
  const r = t - Math.max(0, n);
  return e >= r && e <= t;
}
function or(e) {
  var t;
  return ((t = e == null ? void 0 : e.data) == null ? void 0 : t.kind) === "kit-action-field";
}
function oo(e, t) {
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
function Ba(e) {
  return or(e) ? e.data.value : void 0;
}
function Ka(e) {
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
function Xr(e) {
  var n;
  const t = (n = e == null ? void 0 : e.data) == null ? void 0 : n.kind;
  return t === "kit-picker" || t === "kit-glyph" || t === "kit-glyph-group" ? t : void 0;
}
function Wo(e) {
  return Xr(e) === "kit-picker";
}
function gi(e) {
  return Xr(e) === "kit-glyph";
}
function pi(e) {
  return Xr(e) === "kit-glyph-group";
}
function Ga(e) {
  return Xr(e) !== void 0;
}
const Xn = /* @__PURE__ */ new Map();
function fr(e, t) {
  return `${t ?? ""}#${e}`;
}
function so(e, t) {
  Xn.set(fr(e[1], t), performance.now());
}
function Qr(e, t, n, r) {
  const i = fr(e, t), s = Xn.get(i);
  if (s === void 0) return 0;
  const o = n - s;
  return o >= io || o < -1e3 ? (Xn.delete(i), 0) : (r(), 1 - Math.max(0, o) / io);
}
function Ri(e, t) {
  const n = t === "full" ? e.width : Math.min(e.width, Math.max(0, t));
  return { x: e.x + e.width - n, y: e.y, width: n, height: e.height };
}
function Wa(e, t) {
  return /^#[0-9a-f]{6}$/i.test(e) ? `${e}${Math.round(Math.max(0, Math.min(1, t)) * 255).toString(16).padStart(2, "0")}` : e;
}
function Jr(e, t, n) {
  return e === "danger" ? n ? "rgba(248,113,113,0.24)" : "rgba(220,38,38,0.14)" : e === "accent" ? Wa(t.accentColor, 0.14) : n ? "rgba(255,255,255,0.10)" : "rgba(0,0,0,0.055)";
}
const Zr = 1;
function Ir(e, t, n, r = 1, i = Zr) {
  const s = t.width - i * 2, o = t.height - i * 2;
  s <= 0 || o <= 0 || (e.save(), e.globalAlpha = r, e.fillStyle = n, e.fillRect(t.x + i, t.y + i, s, o), e.restore());
}
function ei(e, t, n, r, i = Zr) {
  r <= 0 || Ir(e, t, n ? "#ffffff" : "#000000", (n ? 0.16 : 0.1) * r, i);
}
function Di(e, t, n, r) {
  return e === "danger" ? n ? r ? "#fca5a5" : "#f87171" : r ? "#b91c1c" : "#dc2626" : e === "accent" ? t.accentColor : r ? t.textDark : t.textMedium;
}
function co(e, t, n, r) {
  if (r === void 0 || n <= 0 || t <= 0 || r < e || r > e + t) return -1;
  const i = t / n;
  return i <= 0 ? -1 : Math.min(n - 1, Math.max(0, Math.floor((r - e) / i)));
}
function ao(e, t) {
  return t === "full" ? 0 : e - Math.min(e, Math.max(0, t));
}
function za(e, t, n) {
  const r = e.width / t;
  return { x: e.x + r * n, y: e.y, width: r, height: e.height };
}
const qa = {
  kind: ct.Custom,
  isMatch: Wo,
  needsHover: !0,
  needsHoverPosition: !0,
  draw: (e, t) => {
    var $;
    const { ctx: n, rect: r, theme: i, hoverX: s } = e, o = t.data, l = dr(i), f = Ri(r, ai), d = Math.max(0, r.width - f.width), u = s !== void 0 && ur(s, r.width, ai), h = i.glideHoverMode !== "none", v = u && h, S = Qr(e.row, o.label, e.frameTime, e.requestAnimationFrame);
    if (d > 0) {
      n.save(), n.beginPath(), n.rect(r.x, r.y, d, r.height), n.clip();
      const H = o.value || o.placeholder || "";
      ho(
        {
          ...e,
          rect: { ...r, width: d },
          // A placeholder is the grid's faint text, not the value colour.
          theme: o.value ? i : { ...i, textDark: i.textLight }
        },
        H,
        t.contentAlign
      ), n.restore();
    }
    v && Ir(n, f, o.hoverBg ?? Jr("neutral", i, l)), ei(n, f, l, S);
    const g = Math.max(10, Math.min(14, r.height - 14)), w = f.x + f.width / 2, T = r.y + r.height / 2;
    n.save(), n.translate(w, T), n.rotate(Math.PI / 2), Dr(n, "chevron", -g / 2, -g / 2, g, v ? i.textDark : i.textMedium), n.restore(), s !== void 0 && (($ = e.overrideCursor) == null || $.call(e, u ? "pointer" : "default"));
  },
  onClick: ({ cell: e, posX: t, bounds: n, preventDefault: r, location: i }) => {
    var s, o;
    ur(t, n.width, ai) && (Xn.set(fr(i[1], e.data.label), performance.now()), (o = (s = e.data).onOpen) == null || o.call(s), r());
  }
}, ja = {
  kind: ct.Custom,
  isMatch: gi,
  needsHover: !0,
  needsHoverPosition: !0,
  draw: (e, t) => {
    var T;
    const { ctx: n, rect: r, theme: i, hoverX: s } = e, o = t.data, l = dr(i), f = o.lane ?? "full", d = Ri(r, f), u = s !== void 0 && ur(s, r.width, f), h = i.glideHoverMode !== "none", v = u && h || e.highlighted && h, S = Qr(e.row, o.label, e.frameTime, e.requestAnimationFrame), g = f === "full" ? 0 : Zr;
    v && Ir(n, d, o.hoverBg ?? Jr(o.tone, i, l), 1, g), ei(n, d, l, S, g);
    const w = Math.max(12, Math.min(16, r.height - 12));
    Dr(
      n,
      o.icon,
      d.x + (d.width - w) / 2,
      r.y + (r.height - w) / 2,
      w,
      Di(o.tone, i, l, v)
    ), s !== void 0 && ((T = e.overrideCursor) == null || T.call(e, u ? "pointer" : "default"));
  },
  onSelect: ({ preventDefault: e }) => {
    e();
  },
  onClick: ({ cell: e, posX: t, bounds: n, preventDefault: r, location: i }) => {
    var o, l;
    const s = e.data.lane ?? "full";
    ur(t, n.width, s) && (Xn.set(fr(i[1], e.data.label), performance.now()), (l = (o = e.data).onActivate) == null || l.call(o), r());
  }
};
let xr;
function Ya(e, t) {
  return !t || typeof document > "u" || (xr === void 0 && (xr = document.createElement("canvas").getContext("2d")), !xr) ? 0 : (xr.font = e.baseFontFull ?? `${e.baseFontStyle} ${e.fontFamily}`, xr.measureText(t).width);
}
function lo(e) {
  return (e.displayValue !== void 0 ? e.displayValue : e.value) || e.placeholder || "";
}
function Ua(e, t, n) {
  if (!t || n <= 0) return "";
  if (e.measureText(t).width <= n) return t;
  const r = "…";
  if (e.measureText(r).width > n) return "";
  let i = 0, s = t.length;
  for (; i < s; ) {
    const o = Math.ceil((i + s) / 2);
    e.measureText(`${t.slice(0, o)}${r}`).width <= n ? i = o : s = o - 1;
  }
  return i > 0 ? `${t.slice(0, i).replace(/\s+$/, "")}${r}` : r;
}
const Va = {
  kind: ct.Custom,
  isMatch: or,
  needsHover: !0,
  needsHoverPosition: !0,
  draw: (e, t) => {
    var F;
    const { ctx: n, rect: r, theme: i, hoverX: s } = e, o = t.data, l = dr(i), f = o.action, d = o.lane ?? no, u = o.actionPlacement ?? "trailing", h = i.cellHorizontalPadding ?? 8, v = o.displayValue !== void 0 ? o.displayValue : o.value, S = lo(o), g = i.glideHoverMode !== "none";
    let w = 0;
    S && (n.save(), n.font = i.baseFontFull, w = n.measureText(S).width, n.restore());
    const T = f ? Go(r.width, d, u, u === "after-text" ? w : 0, { padding: h, gap: Mr }) : { laneStart: r.width, laneWidth: 0, bodyWidth: r.width }, $ = T.bodyWidth, H = { x: r.x + T.laneStart, y: r.y, width: T.laneWidth, height: r.height }, j = !!f && s !== void 0 && ro(s, r.width, d, u, u === "after-text" ? w : 0, { padding: h, gap: Mr }), R = f ? Qr(e.row, f.label, e.frameTime, e.requestAnimationFrame) : 0;
    if ($ > 0) {
      const q = Math.max(0, $ - h - Mr);
      n.save(), n.font = i.baseFontFull;
      const ie = Ua(n, S, q);
      n.restore(), n.save(), n.beginPath(), n.rect(r.x, r.y, $, r.height), n.clip(), ho(
        {
          ...e,
          rect: { ...r, width: $ },
          theme: v ? i : { ...i, textDark: i.textLight }
        },
        ie,
        t.contentAlign
      ), n.restore();
    }
    if (!f) return;
    const Y = j && g || e.highlighted && g;
    Y && Ir(n, H, f.hoverBg ?? Jr(f.tone, i, l)), ei(n, H, l, R);
    const I = Math.max(10, Math.min(14, r.height - 14)), te = H.x + H.width / 2, W = r.y + r.height / 2;
    n.save(), n.translate(te, W), f.icon === "chevron" && n.rotate(Math.PI / 2), Dr(
      n,
      f.icon,
      -I / 2,
      -I / 2,
      I,
      Di(f.tone, i, l, Y)
    ), n.restore(), s !== void 0 && ((F = e.overrideCursor) == null || F.call(e, j ? "pointer" : "default"));
  },
  onClick: ({ cell: e, posX: t, bounds: n, preventDefault: r, location: i, theme: s }) => {
    var h;
    const o = e.data, l = o.action;
    if (!l) return;
    const f = o.lane ?? no, d = o.actionPlacement ?? "trailing";
    (d === "after-text" ? ro(t, n.width, f, d, Ya(s, lo(o)), {
      padding: s.cellHorizontalPadding ?? 8,
      gap: Mr
    }) : ur(t, n.width, f)) && (Xn.set(fr(i[1], l.label), performance.now()), (h = l.onActivate) == null || h.call(l), r());
  },
  onDelete: (e) => Ka(e)
}, Xa = {
  kind: ct.Custom,
  isMatch: pi,
  needsHover: !0,
  needsHoverPosition: !0,
  draw: (e, t) => {
    var g;
    const { ctx: n, rect: r, theme: i, hoverX: s } = e, o = t.data, l = dr(i), f = o.lane ?? "full", d = Ri(r, f), u = Math.max(1, o.buttons.length), h = i.glideHoverMode !== "none", v = f === "full" ? 0 : Zr, S = co(ao(r.width, f), d.width, u, s);
    o.buttons.forEach((w, T) => {
      const $ = za(d, u, T), H = Qr(e.row, w.label, e.frameTime, e.requestAnimationFrame), j = h && (T === S || e.highlighted && T === 0);
      j && Ir(n, $, w.hoverBg ?? Jr(w.tone, i, l), 1, v), ei(n, $, l, H, v);
      const R = Math.max(10, Math.min(16, Math.min($.width - 8, r.height - 12)));
      R <= 0 || Dr(
        n,
        w.icon,
        $.x + ($.width - R) / 2,
        r.y + (r.height - R) / 2,
        R,
        Di(w.tone, i, l, j)
      );
    }), s !== void 0 && ((g = e.overrideCursor) == null || g.call(e, S >= 0 ? "pointer" : "default"));
  },
  onSelect: ({ preventDefault: e }) => {
    e();
  },
  onClick: ({ cell: e, posX: t, bounds: n, preventDefault: r, location: i }) => {
    var h;
    const s = e.data, o = s.lane ?? "full";
    if (!ur(t, n.width, o)) return;
    const l = ao(n.width, o), f = n.width - l, d = co(l, f, Math.max(1, s.buttons.length), t);
    if (d < 0) return;
    const u = s.buttons[d];
    Xn.set(fr(i[1], u.label), performance.now()), (h = u.onActivate) == null || h.call(u), r();
  }
}, Qa = [
  qa,
  ja,
  Xa,
  Va
], zo = "cell";
function Ii(e) {
  return e === "none" || e === "cell" || e === "row" ? e : zo;
}
function Ja(e, t, n, r) {
  if (!t) return !1;
  const i = Ii(e);
  return i === "none" ? !1 : i === "cell" ? t[0] === n && t[1] === r : t[1] === r;
}
function li(e) {
  return (e == null ? void 0 : e.selectable) !== !1;
}
function wl(e, t) {
  return { ...e, selectable: t };
}
function zr(e, t) {
  const n = e == null ? void 0 : e.glideRole;
  return n === "structural" || n === "action" || n === "calculated" || n === "read-only" ? n : !t.gridReadOnly && t.columnEditable && (e == null ? void 0 : e.readonly) !== !0 ? "editable" : "read-only";
}
function Za(e, t) {
  return zr(e, t) === "editable";
}
function el(e, t) {
  return { ...e, glideRole: t };
}
function tl(e, t) {
  return { ...e, glideHoverMode: Ii(t) };
}
const nl = 28, rl = 30, il = /* @__PURE__ */ new Map(), ol = {
  position: "absolute",
  width: 1,
  height: 1,
  padding: 0,
  margin: -1,
  overflow: "hidden",
  clip: "rect(0, 0, 0, 0)",
  whiteSpace: "nowrap",
  border: 0
};
function sl(e) {
  const t = String(e.bgCell ?? "").trim(), n = /^#([0-9a-f]{6})$/i.exec(t);
  if (n) {
    const r = Number.parseInt(n[1], 16);
    return (0.2126 * (r >> 16 & 255) + 0.7152 * (r >> 8 & 255) + 0.0722 * (r & 255)) / 255 < 0.45;
  }
  return e.textDark === "#ffffff";
}
const Sr = {
  columns: qr.empty(),
  rows: qr.empty()
}, Tr = /* @__PURE__ */ new Map();
let qo = "";
async function uo(e) {
  qo = e;
  try {
    await navigator.clipboard.writeText(e);
  } catch {
    const t = document.createElement("textarea");
    t.value = e, t.style.position = "fixed", t.style.left = "-9999px", document.body.appendChild(t), t.select(), document.execCommand("copy"), document.body.removeChild(t);
  }
}
async function cl() {
  try {
    const e = await navigator.clipboard.readText();
    if (e) return e;
  } catch {
  }
  return qo;
}
const Ur = /* @__PURE__ */ new Set();
typeof window < "u" && window.addEventListener("paste", (e) => {
  var r;
  if (Ur.size === 0) return;
  const t = e.target;
  if (t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.isContentEditable)) return;
  const n = (r = e.clipboardData) == null ? void 0 : r.getData("text/plain");
  if (n) {
    e.preventDefault(), e.stopImmediatePropagation();
    for (const i of Ur) i(n);
  }
}, !0);
function al(e) {
  ce(() => (Ur.add(e), () => {
    Ur.delete(e);
  }), [e]);
}
function ll() {
  const e = C(null), [t, n] = se(0);
  return ce(() => {
    const r = e.current;
    if (!r) return;
    const i = () => n((o) => o === r.offsetWidth ? o : r.offsetWidth);
    i();
    const s = new ResizeObserver(i);
    return s.observe(r), () => s.disconnect();
  }, []), { ref: e, width: t };
}
const kl = ({
  columns: e,
  rows: t,
  getCellContent: n,
  onCommit: r,
  editableKeys: i,
  readOnly: s,
  emptyLabel: o,
  baseRowHeight: l = nl,
  baseHeaderHeight: f = rl,
  fontSize: d = 12,
  wrapHeaders: u,
  dataAttr: h,
  className: v = "",
  editors: S,
  getEditor: g,
  customRenderers: w,
  onCellClick: T,
  onCellActivated: $,
  selectionKey: H,
  themeOverrides: j,
  fillHandle: R = !0,
  disableClipboard: Y,
  domCells: I,
  headerCells: te,
  onColumnMoved: W,
  onColumnProposeMove: F,
  onColumnResize: q,
  stickyRowAncestors: ie,
  stickyRowPush: ue,
  overscrollY: Oe,
  apiRef: _e,
  height: xe,
  scrollable: at,
  freezeColumns: he = 0,
  rowMarkers: Q,
  onAddRow: ae,
  addRowHint: Me,
  addRowSticky: Xe = !1,
  smoothScroll: M,
  deselectOnBlur: We = !1,
  hoverMode: nt = zo,
  getRowKey: ge,
  expandedRowKeys: pe,
  renderRowDetail: kt,
  rowDetailEstimate: Et = 56,
  rowDetailRevision: Je,
  getCellAnnotations: G,
  isRowPriority: Ee,
  renderPeek: $e,
  peekLabel: ze,
  focusMode: fn = !1,
  focusRow: bt,
  onCurrentCellChange: Rt
}) => {
  var De, Qe, tt, un, zt, vr;
  const lt = C(t);
  lt.current = t;
  const ut = C(!!s);
  ut.current = !!s;
  const U = Qn(), { theme: Re } = _c(d, j), qe = sl(Re) ? "dark" : (U == null ? void 0 : U.mode) ?? "light", Bt = me(() => Do(qe), [qe]), vt = Ii(nt), re = me(() => tl(Re, vt), [Re, vt]), ee = l, Ie = f, Tn = Ie <= 0, { ref: jt, width: Be } = ll(), B = me(() => {
    if (at) return e.map((E) => ({ ...E, width: Math.max(40, Math.round(E.width)) }));
    const a = e.reduce((E, O) => E + O.width, 0);
    if (!Be || Be <= 0 || a <= 0) return e;
    const k = Math.max(120, Math.floor(Be) - 1), p = Math.min(1, e.length - 1), b = e.map((E) => Math.max(40, Math.floor(E.width / a * k)));
    if (p >= 0) {
      const E = b.reduce((O, _) => O + _, 0);
      b[p] = Math.max(40, b[p] + (k - E));
    }
    return e.map((E, O) => ({ ...E, width: b[O] }));
  }, [e, Be, at]), cn = me(
    () => B.map((a) => ({
      title: a.label.toUpperCase(),
      width: a.width,
      ...a.role ? { glideRole: a.role } : {},
      ...a.trailingRowOptions ? { trailingRowOptions: a.trailingRowOptions } : {}
    })),
    [B]
  ), rt = pe != null && kt != null, [Yt, we] = se(() => ({ width: -1, revision: void 0, heights: /* @__PURE__ */ new Map() })), Cn = Yt.width === Be && Yt.revision === Je ? Yt.heights : il, xt = D((a) => ge ? ge(a) : String(a), [ge]), en = D((a) => !rt || !pe.has(xt(a)) ? 0 : Cn.get(xt(a)) ?? Et, [rt, pe, Cn, xt, Et]), tn = D((a) => {
    if (!rt) return null;
    const k = xt(a);
    return pe.has(k) ? kt(a, k) ?? null : null;
  }, [rt, pe, kt, xt]), Ke = D((a) => {
    !a || a.length === 0 || we((k) => {
      const p = k.width === Be && k.revision === Je ? k.heights : null;
      let b = p != null ? null : /* @__PURE__ */ new Map();
      for (const E of a) {
        const O = xt(E.row), _ = p == null ? void 0 : p.get(O);
        _ != null && Math.abs(_ - E.height) < 0.5 || _ !== E.height && (b == null && (b = new Map(p ?? void 0)), b.set(O, E.height));
      }
      return b == null ? k.width === Be && k.revision === Je ? k : { width: Be, revision: Je, heights: p ?? /* @__PURE__ */ new Map() } : { width: Be, revision: Je, heights: b };
    });
  }, [Be, Je, xt]), Ut = me(() => {
    if (!rt) return "";
    const a = [];
    for (let k = 0; k < t.length; k++) a.push(xt(k));
    return a.join("");
  }, [rt, t, xt]), yt = rt ? `${Math.round(Be)}:${String(Je ?? "")}:${Ut}` : void 0;
  let an = 0;
  if (rt)
    for (let a = 0; a < t.length; a++) an += en(a);
  const Dn = Ie + Math.max(t.length + (ae ? 1 : 0), 1) * ee + an, je = xe ?? Dn;
  ce(() => {
    if (!Ze.current) return;
    const a = [];
    for (let p = 0; p < t.length; p++)
      for (let b = 0; b < B.length; b++) a.push({ cell: [b, p] });
    const k = setTimeout(() => {
      var p;
      return (p = Ze.current) == null ? void 0 : p.updateCells(a);
    }, 0);
    return () => clearTimeout(k);
  }, [t, B]);
  const hn = Ci(), it = Vr(), $t = C(null), Ht = C(null);
  ce(() => {
    var O;
    const a = it ?? (typeof document < "u" ? document : null);
    if (!a) return;
    const k = !!((O = $t.current) != null && O.closest('[role="dialog"]')), p = a.createElement("div");
    p.setAttribute("data-glide-overlay-layer", ""), p.style.cssText = k ? "position:fixed;left:0;top:0;z-index:10001;pointer-events:auto;width:0;height:0" : "position:fixed;left:0;top:0;z-index:9999;width:0;height:0";
    const b = (_) => _.stopPropagation();
    let E = null;
    return k && (p.addEventListener("focusin", b), p.addEventListener("focusout", b), E = (_) => {
      const ne = _.relatedTarget;
      ne && p.contains(ne) && _.stopPropagation();
    }, a.addEventListener("focusout", E, !0)), a.body.appendChild(p), Ht.current = p, () => {
      E && a.removeEventListener("focusout", E, !0), p.remove(), Ht.current = null;
    };
  }, [hn, it]);
  const dt = C(null);
  dt.current = {
    readOnlyRef: ut,
    columns: B,
    getValue: (a, k) => {
      var p;
      return String(((p = lt.current[a]) == null ? void 0 : p[k]) ?? "");
    },
    editors: S,
    getEditor: g,
    portalRef: Ht,
    // `provideEditor` receives Glide's RAW column index; the row-marker gutter
    // is column 0 when it exists (roadmap: the classic Glide offset trap).
    columnOffset: Q ? 1 : 0
  };
  const ln = me(() => $a(() => dt.current), []), Mn = Na(), Ze = C(null), [be, ot] = se(() => (H ? Tr.get(H) : void 0) ?? Sr);
  ce(() => {
    ot(H ? Tr.get(H) ?? Sr : Sr);
  }, [H]);
  const Ye = C(be);
  Ye.current = be;
  const [Ge, ft] = se(null), st = C(null), [z, St] = se(null), Nt = C(z);
  Nt.current = z;
  const In = C(null), [Kt, Dt] = se(null), [Ot, Gn] = se(null), yn = C(i);
  yn.current = i;
  const de = C(B);
  de.current = B;
  const It = C(G);
  It.current = G;
  const nn = C(Ee);
  nn.current = Ee;
  const et = C($e);
  et.current = $e;
  const Tt = C(ze);
  Tt.current = ze;
  const Ue = C(fn);
  Ue.current = fn;
  const At = C(bt);
  At.current = bt;
  const ht = C(Rt);
  ht.current = Rt;
  const gt = C(qe);
  gt.current = qe;
  const wn = C(he);
  wn.current = he;
  const En = C(n);
  En.current = n;
  const Pe = C(null), $n = D((a, k) => {
    var O;
    const p = Pe.current;
    if (!p) return !0;
    const b = a >= p.x && a < p.x + p.width && k >= p.y && k < p.y + p.height, E = a < wn.current || (((O = p.freezeRegions) == null ? void 0 : O.some((_) => a >= _.x && a < _.x + _.width && k >= _.y && k < _.y + _.height)) ?? !1);
    return b || E;
  }, []), Gt = D((a, k) => {
    var E;
    const p = de.current.findIndex((O) => O.key === k);
    if (p < 0 || a < 0 || !$n(p, a)) return null;
    const b = (E = Ze.current) == null ? void 0 : E.getBounds(p, a);
    return !b || b.width <= 0 || b.height <= 0 ? null : { x: b.x, y: b.y, width: b.width, height: b.height };
  }, [$n]), Fe = D((a) => {
    var p;
    const k = Nt.current;
    St(null), (k == null ? void 0 : k.mode) === "pinned" && (a == null ? void 0 : a.restoreFocus) !== !1 && ((p = Ze.current) == null || p.focus());
  }, []), Nn = D((a, k, p) => {
    var E;
    if (a < 0 || a >= lt.current.length || !de.current.some((O) => O.key === k) || ((E = et.current) == null ? void 0 : E.call(et, a, k)) == null) return !1;
    const b = Gt(a, k);
    return b ? (Dt(null), St({ row: a, colKey: k, mode: p, bounds: b }), !0) : !1;
  }, [Gt]), fe = D((a) => {
    var ne;
    const [k, p] = a, b = de.current[k], E = lt.current[p];
    if (!b || !E) return !1;
    const O = En.current(b, E, p);
    if (!O || O.selectable === !1 || O.kind === ct.Boolean || O.kind === ct.Custom) return !1;
    const _ = zr(O, {
      columnEditable: yn.current.has(b.key),
      gridReadOnly: !!ut.current
    });
    return _ === "editable" || _ === "action" ? !1 : ((ne = et.current) == null ? void 0 : ne.call(et, p, b.key)) != null;
  }, []), gn = (De = be.current) == null ? void 0 : De.cell, pt = gn ? gn[1] : null, Se = gn && B[gn[0]] ? B[gn[0]].key : null, Wn = C(Se);
  Wn.current = Se;
  const Ct = C(pt);
  Ct.current = pt;
  const Pn = Xc(bt, pt), Wt = C(Pn);
  Wt.current = Pn, ce(() => {
    var a;
    (a = ht.current) == null || a.call(
      ht,
      pt != null && Se ? { row: pt, colKey: Se } : null
    );
  }, [pt, Se]);
  const An = D(() => {
    var b;
    if (!Hi) return;
    const a = Ct.current, k = Wn.current;
    if (a == null || !k || Nt.current) {
      Gn((E) => E && null);
      return;
    }
    const p = ((b = et.current) == null ? void 0 : b.call(et, a, k)) != null ? Gt(a, k) : null;
    Gn((E) => p ? E && E.x === p.x && E.y === p.y && E.width === p.width && E.height === p.height ? E : p : E && null);
  }, [Gt]);
  ce(() => {
    An();
  }, [An, pt, Se, Be, t, B]), ce(() => {
    St((a) => a && null), Dt((a) => a && null);
  }, [t, e, Be]);
  const zn = z != null, qn = z == null ? void 0 : z.mode;
  ce(() => {
    if (!zn) return;
    const a = it ?? (typeof document < "u" ? document : null), k = (a == null ? void 0 : a.defaultView) ?? null;
    if (!a) return;
    const p = (ne) => {
      const V = Nt.current;
      if (V) {
        if (ne.key === "Escape") {
          ne.preventDefault(), ne.stopPropagation(), Fe({ restoreFocus: !0 });
          return;
        }
        ne.key === " " && V.mode === "hold" && (ne.preventDefault(), ne.stopPropagation());
      }
    }, b = (ne) => {
      const V = Nt.current;
      ne.key === " " && (V == null ? void 0 : V.mode) === "hold" && (ne.preventDefault(), ne.stopPropagation(), Fe({ restoreFocus: !1 }));
    }, E = (ne) => {
      var Le, Te;
      const V = ne.target;
      V && ((Le = $t.current) != null && Le.contains(V) || (Te = In.current) != null && Te.contains(V) || Fe({ restoreFocus: !1 }));
    }, O = () => Fe({ restoreFocus: !1 }), _ = (ne) => {
      var Te;
      const V = Nt.current;
      if (!V || V.mode !== "pinned") return;
      const Le = ne.target;
      Le && ((Te = In.current) != null && Te.contains(Le)) || Fe({ restoreFocus: !1 });
    };
    return a.addEventListener("keydown", p, !0), a.addEventListener("keyup", b, !0), a.addEventListener("focusin", E, !0), a.addEventListener("pointerdown", _, !0), k == null || k.addEventListener("blur", O), () => {
      a.removeEventListener("keydown", p, !0), a.removeEventListener("keyup", b, !0), a.removeEventListener("focusin", E, !0), a.removeEventListener("pointerdown", _, !0), k == null || k.removeEventListener("blur", O);
    };
  }, [zn, qn, it, Fe]), ce(() => {
    var k;
    if (!z) return;
    if (((k = et.current) == null ? void 0 : k.call(et, z.row, z.colKey)) == null) {
      Fe({ restoreFocus: !1 });
      return;
    }
    const a = Gt(z.row, z.colKey);
    if (!a) {
      Fe({ restoreFocus: !1 });
      return;
    }
    (a.x !== z.bounds.x || a.y !== z.bounds.y || a.width !== z.bounds.width || a.height !== z.bounds.height) && St({ ...z, bounds: a });
  }, [z, Gt, Fe]);
  const Lt = me(() => {
    const a = /* @__PURE__ */ new Map();
    for (const k of I ?? []) {
      const p = B.findIndex((b) => b.key === k.colKey);
      p >= 0 && a.set(`${p}:${k.row}`, { node: k.node, passthrough: k.passthrough, bleed: k.bleed });
    }
    return a;
  }, [I, B]), Vt = D(() => {
    Ye.current = Sr, ot(Sr), H && Tr.delete(H);
  }, [H]), pn = D((a, k) => {
    var O, _;
    const p = B.findIndex((ne) => ne.key === k);
    if (p < 0 || a < 0) return;
    const E = {
      current: { cell: [p, a], range: { x: p, y: a, width: 1, height: 1 }, rangeStack: [] },
      columns: qr.empty(),
      rows: qr.empty()
    };
    Ye.current = E, ot(E), H && Tr.set(H, E), (O = Ze.current) == null || O.focus(), (_ = Ze.current) == null || _.scrollTo(p, a, "vertical");
  }, [B, H]);
  ce(() => {
    if (_e)
      return _e.current = {
        openCellEditor: (a, k) => {
          var b;
          const p = B.findIndex((E) => E.key === k);
          p >= 0 && ((b = Ze.current) == null || b.openCellEditor(p, a));
        },
        getCellBounds: (a, k) => {
          var b;
          const p = B.findIndex((E) => E.key === k);
          return p >= 0 ? (b = Ze.current) == null ? void 0 : b.getBounds(p, a) : void 0;
        },
        selectCell: pn,
        clearSelection: Vt,
        openPeek: (a, k) => {
          Nn(a, k, "pinned");
        },
        closePeek: () => Fe({ restoreFocus: !0 })
      }, () => {
        _e.current = null;
      };
  }, [_e, B, pn, Vt, Nn, Fe]);
  const Hn = D(
    (a, k) => Lt.get(`${a}:${k}`) ?? null,
    [Lt]
  ), Xt = me(() => {
    const a = /* @__PURE__ */ new Map();
    for (const [k, p] of Object.entries(te ?? {})) {
      const b = B.findIndex((E) => E.key === k);
      b >= 0 && a.set(b, p);
    }
    return a;
  }, [te, B]), Ft = D(
    (a) => Xt.get(a) ?? null,
    [Xt]
  ), kn = D((a, k, p) => {
    var E;
    const b = (E = B[p]) == null ? void 0 : E.key;
    b && Number.isFinite(k) && (q == null || q(b, Math.max(40, Math.round(k))));
  }, [B, q]), xn = me(() => B.map((a) => a.key), [B]), Sn = D((a, k) => {
    const p = Ji(xn, a, k);
    p && (W == null || W(p.fromKey, p.toKey));
  }, [xn, W]), Ln = D((a, k) => {
    const p = Ji(xn, a, k);
    return p ? F ? F(p.fromKey, p.toKey) !== !1 : !0 : !1;
  }, [xn, F]), mn = D((a) => {
    var _, ne;
    const k = a == null ? void 0 : a.location, p = (a == null ? void 0 : a.kind) === "cell" && k && k[1] >= 0 && k[1] < lt.current.length ? { col: k[0], row: k[1] } : null, b = st.current;
    if ((b == null ? void 0 : b.col) === (p == null ? void 0 : p.col) && (b == null ? void 0 : b.row) === (p == null ? void 0 : p.row)) return;
    if (st.current = p, p && It.current && !Nt.current) {
      const V = (_ = de.current[p.col]) == null ? void 0 : _.key, Le = V ? It.current(p.row, V) : null, Te = Cr(Le), Pt = gs();
      if (Te.items.length > 0 && Pt !== "touch" && Pt !== "pen") {
        const He = Gt(p.row, V);
        He && Dt((mt) => mt && mt.row === p.row && mt.colKey === V && mt.summary.text === Te.text && mt.bounds.x === He.x && mt.bounds.y === He.y && mt.bounds.width === He.width && mt.bounds.height === He.height ? mt : { row: p.row, colKey: V, bounds: He, summary: Te });
      } else
        Dt((He) => He && null);
    } else
      Dt((V) => V && null);
    if (vt === "none") return;
    const E = /* @__PURE__ */ new Map(), O = (V, Le) => {
      V >= 0 && V < B.length && Le >= 0 && E.set(`${V}:${Le}`, { cell: [V, Le] });
    };
    if (vt === "cell")
      b && O(b.col, b.row), p && O(p.col, p.row);
    else {
      const V = /* @__PURE__ */ new Set();
      b && V.add(b.row), p && V.add(p.row);
      for (const Le of V) for (let Te = 0; Te < B.length; Te++) O(Te, Le);
    }
    E.size && ((ne = Ze.current) == null || ne.updateCells([...E.values()]));
  }, [B.length, vt, Gt]);
  ce(() => {
    if (st.current = null, !Ze.current) return;
    const a = [];
    for (let k = 0; k < t.length; k++)
      for (let p = 0; p < B.length; p++) a.push({ cell: [p, k] });
    a.length && Ze.current.updateCells(a);
  }, [vt, t.length, B.length]);
  const x = D(([a, k]) => {
    var yr;
    const p = B[a], b = lt.current[k];
    if (!p || !b) return na({ readonly: !0 });
    const E = n(p, b, k), O = !!ut.current, _ = zr(E, {
      columnEditable: i.has(p.key),
      gridReadOnly: O
    }), ne = O ? { ...E, readonly: !0, allowOverlay: !1 } : _ !== "editable" ? { ...E, allowOverlay: !1 } : E, V = el(ne, _), Le = st.current, Te = Ja(
      vt,
      Le ? [Le.col, Le.row] : null,
      a,
      k
    ), Pt = V.themeOverride ?? {}, He = Pt.bgCell !== void 0 || Pt.bgCellMedium !== void 0, mt = (Fn, vn) => oa(Fn, vn), on = (Fn) => mt(V, Fn), sn = Te ? Bt.editableHoverBg : Bt.editableBg, dn = Te ? Bt.calculatedHoverBg : Bt.calculatedBg;
    if (V.kind === ct.Custom) {
      if (Wo(V))
        return _ === "editable" && !He ? on(sn) : V;
      if (gi(V) || pi(V))
        return Te && _ === "action" && !He ? on(Bt.readonlyHoverBg) : V;
      if (or(V)) {
        const Fn = ((yr = B[V.span ? V.span[0] : a]) == null ? void 0 : yr.key) ?? p.key, vn = oo(V, () => pn(k, Fn));
        return _ === "editable" ? He ? vn : mt(vn, sn) : _ === "calculated" ? He ? vn : mt(vn, dn) : _ === "read-only" && Te ? He ? vn : mt(vn, Bt.readonlyHoverBg) : vn;
      }
      return V;
    }
    return _ === "editable" ? He ? V : on(sn) : _ === "calculated" ? He ? V : on(dn) : _ === "read-only" && Te ? He ? V : on(Bt.readonlyHoverBg) : V;
  }, [B, n, Bt, i, vt, pn]), A = D((a, k) => {
    var He, mt, on, sn;
    const { ctx: p, rect: b, theme: E } = a, O = (He = de.current[a.col]) == null ? void 0 : He.key, _ = O && It.current ? It.current(a.row, O) : null, ne = _ && _.length > 0 ? Cr(_) : null, V = ((mt = nn.current) == null ? void 0 : mt.call(nn, a.row)) ?? !1;
    Qc({
      focusMode: Ue.current,
      focusRow: Ue.current ? Wt.current : null,
      row: a.row,
      highlighted: !!a.highlighted,
      priority: V || !!(ne != null && ne.hasErrors)
    }) && (p.save(), p.fillStyle = Jc(gt.current), p.fillRect(b.x, b.y, b.width, b.height), p.restore());
    const Te = ((on = a.cell) == null ? void 0 : on.kind) === ct.Text || ((sn = a.cell) == null ? void 0 : sn.kind) === ct.Number, Pt = ne != null && ne.primary && Te && b.width >= fi + 12 ? fi : 0;
    Pt > 0 ? (p.save(), p.beginPath(), p.rect(b.x, b.y, b.width - Pt, b.height), p.clip(), k(), p.restore(), Uc(
      p,
      { rect: b, theme: E, hoverAmount: a.hoverAmount, highlighted: a.highlighted },
      ne,
      gt.current
    )) : k();
  }, []), K = D((a, k) => {
    k();
    const { ctx: p, rect: b, column: E, columnIndex: O, theme: _ } = a, ne = B[O];
    if (!ne) return;
    const V = ne.align ?? "left", Le = V === "center", Te = V === "right", Pt = Xt.has(O);
    if (!Le && !Te && !u && !Pt) return;
    const He = Pt ? 18 : 0;
    p.save(), p.fillStyle = _.bgHeader, p.fillRect(b.x + 1, b.y, b.width - 2, b.height), (a.isSelected || a.hasSelectedCell) && (p.fillStyle = _.bgHeaderHasFocus, p.fillRect(b.x + 1, b.y, b.width - 2, b.height)), a.hoverAmount > 0 && (p.globalAlpha = a.hoverAmount, p.fillStyle = _.bgHeaderHovered, p.fillRect(b.x + 1, b.y, b.width - 2, b.height), p.globalAlpha = 1), p.fillStyle = a.isSelected || a.hasSelectedCell ? _.textDark : _.textHeader, p.textAlign = Le ? "center" : Te ? "right" : "left", p.textBaseline = "middle", p.beginPath(), p.rect(b.x, b.y, b.width - He, b.height), p.clip();
    const mt = Le ? b.x + (b.width - He) / 2 : Te ? b.x + b.width - He - 6 : b.x + 6, on = String(E.title);
    if (!u)
      p.fillText(on, mt, b.y + b.height / 2);
    else {
      const sn = [];
      let dn = "";
      const yr = b.width - 8 - He;
      for (const wr of on.split(/\s+/)) {
        const Kr = dn ? `${dn} ${wr}` : wr;
        if (p.measureText(Kr).width <= yr) {
          dn = Kr;
          continue;
        }
        dn && (sn.push(dn), dn = "");
        let er = "";
        for (const ii of wr)
          er && p.measureText(er + ii).width > yr ? (sn.push(er), er = ii) : er += ii;
        dn = er;
      }
      dn && sn.push(dn);
      const Fn = Math.min(14, b.height / Math.max(1, sn.length)), vn = b.y + b.height / 2 - (sn.length - 1) * Fn / 2;
      sn.forEach((wr, Kr) => p.fillText(wr, mt, vn + Kr * Fn));
    }
    p.restore();
  }, [B, u, Xt]), le = D((a, k) => {
    T == null || T(a, k);
    const [p, b] = a, E = B[p], O = lt.current[b];
    if (!E || !O) return;
    const _ = n(E, O, b);
    !Ga(_) && !or(_) || requestAnimationFrame(() => {
      var ne;
      return (ne = Ze.current) == null ? void 0 : ne.updateCells([{ cell: a }]);
    });
  }, [B, n, T]), Z = D((a, k) => {
    var V, Le, Te, Pt, He;
    Dt(null), Nt.current && Fe({ restoreFocus: !1 });
    const [p, b] = a, E = B[p], O = lt.current[b], _ = E && O ? n(E, O, b) : null;
    if (!li(_)) return;
    const ne = _ && !ut.current ? pi(_) ? _.data.buttons[0] : gi(_) ? _.data : void 0 : void 0;
    if (ne) {
      so(a, ne.label), (V = ne.onActivate) == null || V.call(ne), (Le = Ze.current) == null || Le.updateCells([{ cell: a }]), $ == null || $(a, k);
      return;
    }
    if (_ && or(_) && zr(_, {
      columnEditable: i.has(E.key),
      gridReadOnly: !!ut.current
    }) !== "editable" && _.data.action) {
      const on = oo(_, () => pn(b, E.key));
      so(a, _.data.action.label), (Pt = (Te = on.data.action) == null ? void 0 : Te.onActivate) == null || Pt.call(Te), (He = Ze.current) == null || He.updateCells([{ cell: a }]), $ == null || $(a, k);
      return;
    }
    Mn.onCellActivated(), $ == null || $(a, k);
  }, [B, n, $, Mn, i, pn, Fe]), oe = D((a) => {
    if (ut.current) return;
    const k = [];
    for (const p of a) {
      if (!i.has(p.colKey)) continue;
      const b = lt.current[p.row];
      if (!b) continue;
      const E = B.find((_) => _.key === p.colKey);
      if (!E) continue;
      const O = En.current(E, b, p.row);
      li(O) && Za(O, {
        columnEditable: !0,
        gridReadOnly: !1
      }) && k.push({ row: p.row, colKey: p.colKey, value: p.val });
    }
    k.length > 0 && r(k);
  }, [B, i, r]), ve = D(
    () => sa(Ye.current, t.length, B.length),
    [t.length, B.length]
  ), ke = D((a) => {
    if (ut.current) return !1;
    const k = (b) => {
      if (b.kind === ct.Text) return b.data;
      if (b.kind === ct.Boolean) return String(b.data);
      const E = Ba(b);
      return E !== void 0 ? E : null;
    }, p = a.length === 1 ? k(a[0].value) : null;
    if (p !== null) {
      const b = ve();
      if (b && b.width * b.height > 1) {
        const E = ca(b, B, p);
        if (E.length > 1)
          return oe(E), !0;
      }
    }
    return oe(a.map((b) => {
      var E;
      return {
        row: b.location[1],
        colKey: ((E = B[b.location[0]]) == null ? void 0 : E.key) ?? "",
        val: k(b.value) ?? ""
      };
    })), !0;
  }, [B, oe, ve]), Ve = D((a, k) => {
    var b, E;
    if (ut.current) return !1;
    const p = aa(
      [a[0], a[1]],
      k,
      lt.current.length,
      B,
      (E = (b = Ye.current) == null ? void 0 : b.current) == null ? void 0 : E.range
    );
    return oe(p), !1;
  }, [B, oe]), Mt = D((a, k) => {
    const p = B[k], b = lt.current[a];
    return !p || !b ? !0 : li(n(p, b, a));
  }, [B, n]), _t = D(async () => {
    const a = ve();
    if (!a) return;
    const k = ra(t, B, a, Mt);
    k.length > 0 && await uo(k), ft(null);
  }, [t, B, Mt, ve]), rn = D(async () => {
    if (ut.current) {
      ft(null);
      return;
    }
    const a = ve();
    if (!a) return;
    const { text: k, committers: p } = ia(t, B, a, Mt);
    k.length > 0 && (await uo(k), oe(p.map((b) => ({ ...b, val: "" })))), ft(null);
  }, [t, B, oe, Mt, ve]), bn = D(() => {
    if (ut.current) {
      ft(null);
      return;
    }
    const a = ve();
    a && (oe(la(a, B, i)), ft(null));
  }, [B, i, oe, ve]), jn = D(() => {
    var p;
    const a = Ye.current;
    let k = (p = a.current) == null ? void 0 : p.cell;
    if (!k && a.rows.length > 0) {
      for (let b = 0; b < lt.current.length; b++)
        if (a.rows.hasIndex(b)) {
          k = [0, b];
          break;
        }
    }
    return k ?? null;
  }, []), Yn = D((a) => {
    if (ut.current) return;
    const k = jn();
    k && Ve(k, ua(a));
  }, [jn, Ve]), hr = D(async () => {
    const a = await cl();
    a && Yn(a), ft(null);
  }, [Yn]);
  al(D((a) => {
    Y || Yn(a);
  }, [Y, Yn]));
  const gr = C({ copy: () => {
  }, cut: () => {
  }, paste: () => {
  } });
  gr.current = { copy: _t, cut: rn, paste: hr }, ce(() => {
    if (Y) return;
    const a = it ?? (typeof document < "u" ? document : null);
    if (!a) return;
    const k = (b) => b instanceof HTMLElement ? b.tagName === "INPUT" || b.tagName === "TEXTAREA" || b.isContentEditable : !1, p = (b) => {
      if (!(b.metaKey || b.ctrlKey) || b.shiftKey || b.altKey) return;
      const E = b.key.toLowerCase();
      if (E !== "c" && E !== "x" && E !== "v" || k(b.target)) return;
      b.preventDefault(), b.stopPropagation();
      const O = gr.current;
      E === "c" ? O.copy() : E === "x" ? O.cut() : O.paste();
    };
    return a.addEventListener("keydown", p, !0), () => a.removeEventListener("keydown", p, !0);
  }, [it, Y]);
  const Hr = D((a, k) => {
    var E, O;
    k.preventDefault();
    const [p, b] = a;
    b < 0 || b >= lt.current.length || (Dt(null), Nt.current && Fe({ restoreFocus: !1 }), ft({
      x: (((E = k.bounds) == null ? void 0 : E.x) ?? 0) + (k.localEventX ?? 0),
      y: (((O = k.bounds) == null ? void 0 : O.y) ?? 0) + (k.localEventY ?? 0),
      row: b,
      col: p
    }));
  }, [Fe]), On = ((Qe = be.current) == null ? void 0 : Qe.range) !== void 0 || be.rows.length > 0 || be.columns.length > 0, ti = D((a) => {
    ot(a), H && Tr.set(H, a);
  }, [H]), ni = me(
    () => [
      ..._a,
      ...Qa,
      ...w ?? []
    ],
    [w]
  ), Un = z && $e ? $e(z.row, z.colKey) ?? null : null, Or = z && G ? G(z.row, z.colKey) : null, pr = Cr(Or), Fr = z ? ((tt = B.find((a) => a.key === z.colKey)) == null ? void 0 : tt.label) ?? z.colKey : "", mr = z ? (ze == null ? void 0 : ze(z.row, z.colKey)) ?? `${Fr || "Cell"} preview` : "", ri = pt != null && Se && G ? G(pt, Se) : null, Jn = Cr(ri), _r = Se ? ((un = B.find((a) => a.key === Se)) == null ? void 0 : un.label) ?? Se : "", Zn = pt != null && Se != null && ($e == null ? void 0 : $e(pt, Se)) != null, Br = Hi && !z && Zn && Ot != null, br = pt != null && Se && ze ? ze(pt, Se) : "Preview selected cell", c = Kt ? ((zt = B.find((a) => a.key === Kt.colKey)) == null ? void 0 : zt.label) ?? Kt.colKey : "", y = Ge ? ((vr = B[Ge.col]) == null ? void 0 : vr.key) ?? null : null, N = Ge && y && ($e == null ? void 0 : $e(Ge.row, y)) != null ? { row: Ge.row, colKey: y } : null, L = (it == null ? void 0 : it.defaultView) ?? (typeof window < "u" ? window : null), P = (L == null ? void 0 : L.innerWidth) ?? 1024, J = (L == null ? void 0 : L.innerHeight) ?? 768, Ne = Ot ? Math.min(Math.max(8, Ot.x + Ot.width - 78), Math.max(8, P - 86)) : 0, ye = Ot ? Ot.y + Ot.height + 4 : 0, Ae = Ot ? ye + 34 <= J - 8 ? ye : Math.max(8, Ot.y - 36) : 0;
  return /* @__PURE__ */ X(
    "div",
    {
      ref: $t,
      className: `relative ${v}`,
      ...h ? { [h]: "" } : {},
      ...Tn ? { "data-glide-no-header": "" } : {},
      "data-glide-sheet": qe,
      ...xe == null ? { "data-glide-fit": "" } : {},
      style: {
        "--glide-dom-hover-bg": Bt.readonlyHoverBg,
        "--glide-dom-accent": Re.accentColor,
        // The header face, for real DOM header controls (they cover the canvas).
        "--glide-header-bg": Re.bgHeader,
        "--glide-header-fg": Re.textHeader,
        "--glide-header-fg-selected": Re.textHeaderSelected,
        "--glide-header-hover-bg": Re.bgHeaderHovered,
        "--glide-header-focus-bg": Re.bgHeaderHasFocus
      },
      onBlur: (a) => {
        var b, E, O;
        const k = a.relatedTarget, p = !!k && (((b = $t.current) == null ? void 0 : b.contains(k)) || ((E = Ht.current) == null ? void 0 : E.contains(k)) || ((O = In.current) == null ? void 0 : O.contains(k)));
        Nt.current && !p && Fe({ restoreFocus: !1 }), p || Dt((_) => _ && null), We && (p || Vt());
      },
      onKeyDownCapture: (a) => {
        var b, E, O, _, ne, V;
        if (a.key === " " && !a.repeat && !a.metaKey && !a.ctrlKey && !a.altKey) {
          const Le = a.target;
          if (!(Le != null && Le.closest('input, textarea, select, button, a, [contenteditable="true"], [role="menu"], [role="dialog"], [role="listbox"], [role="option"], [data-glide-dom-cell]'))) {
            if (!Nt.current) {
              const Te = (E = (b = Ye.current) == null ? void 0 : b.current) == null ? void 0 : E.cell;
              if (Te && fe(Te)) {
                const Pt = de.current[Te[0]];
                if (Pt) {
                  a.preventDefault(), a.stopPropagation(), Nn(Te[1], Pt.key, "hold");
                  return;
                }
              }
            }
          }
        }
        if (a.key !== "Enter" || !a.altKey || a.metaKey || a.ctrlKey || a.shiftKey) return;
        const k = (_ = (O = Ye.current) == null ? void 0 : O.current) == null ? void 0 : _.cell;
        if (!k) return;
        const p = x(k);
        !or(p) || !p.data.action || (a.preventDefault(), a.stopPropagation(), (V = (ne = p.data.action).onActivate) == null || V.call(ne), requestAnimationFrame(() => {
          var Le;
          return (Le = Ze.current) == null ? void 0 : Le.updateCells([{ cell: k }]);
        }));
      },
      onKeyUpCapture: (a) => {
        var k;
        a.key === " " && ((k = Nt.current) == null ? void 0 : k.mode) === "hold" && (a.preventDefault(), a.stopPropagation(), Fe({ restoreFocus: !1 }));
      },
      onPointerLeave: () => {
        var p;
        const a = st.current;
        if (st.current = null, Dt((b) => b && null), a == null || vt === "none") return;
        const k = [];
        if (vt === "cell") k.push({ cell: [a.col, a.row] });
        else for (let b = 0; b < B.length; b++) k.push({ cell: [b, a.row] });
        (p = Ze.current) == null || p.updateCells(k);
      },
      children: [
        /* @__PURE__ */ m("div", { ref: jt, style: { touchAction: "none" }, children: t.length === 0 && o && !ae ? /* @__PURE__ */ m("div", { className: "px-2.5 py-6 text-center text-xs text-[color:var(--ui-text-faint)]", children: o }) : Be > 0 ? /* @__PURE__ */ m(
          Jo,
          {
            ref: Ze,
            getDomCell: I && I.length > 0 ? Hn : void 0,
            getDomHeaderCell: te && Object.keys(te).length > 0 ? Ft : void 0,
            domCellBottomInset: ae && Xe ? ee : 0,
            width: Math.max(120, Math.floor(Be) - 1),
            height: je,
            columns: cn,
            rows: t.length,
            getCellContent: x,
            onCellsEdited: ke,
            onPaste: Ve,
            provideEditor: ln,
            ...Mn,
            onCellActivated: Z,
            getCellsForSelection: !0,
            getStickyRowAncestors: ie,
            getStickyRowPush: ue,
            gridSelection: be,
            onGridSelectionChange: ti,
            theme: re,
            drawCell: A,
            onVisibleRegionChanged: (a, k, p, b) => {
              Pe.current = {
                x: a.x,
                y: a.y,
                width: a.width,
                height: a.height,
                freezeRegions: b == null ? void 0 : b.freezeRegions
              };
              const E = Nt.current;
              if (E) {
                const O = Gt(E.row, E.colKey);
                O ? (O.x !== E.bounds.x || O.y !== E.bounds.y || O.width !== E.bounds.width || O.height !== E.bounds.height) && St({ ...E, bounds: O }) : Fe({ restoreFocus: !1 });
              }
              An(), Dt((O) => O && null);
            },
            rowHeight: ee,
            ...rt ? {
              getRowDetailHeight: en,
              renderRowDetail: tn,
              onRowDetailHeights: Ke,
              detailLayoutRevision: yt
            } : {},
            headerHeight: Ie,
            drawHeader: K,
            ...W ? { onColumnMoved: Sn } : {},
            ...F ? { onColumnProposeMove: Ln } : {},
            ...q ? { onColumnResize: kn } : {},
            onCellClicked: le,
            onItemHovered: mn,
            onCellContextMenu: Hr,
            customRenderers: ni,
            editOnType: !0,
            rangeSelect: "rect",
            cellActivationBehavior: "double-click",
            fillHandle: R && !s,
            portalElementRef: Ht,
            minColumnWidth: 1,
            maxColumnWidth: 1e4,
            overscrollY: Oe,
            freezeColumns: he,
            smoothScrollX: M,
            smoothScrollY: M,
            ...Q ? { rowMarkers: Q } : {},
            ...ae ? {
              trailingRowOptions: { hint: Me ?? "Add row", sticky: Xe },
              onRowAppended: () => {
                ae();
              }
            } : {}
          }
        ) : /* @__PURE__ */ m("div", { style: { height: Dn } }) }),
        /* @__PURE__ */ m("div", { "aria-live": "polite", "data-glide-annotation-live": "", style: ol, children: Jn.items.length > 0 ? `${_r ? `${_r}: ` : ""}${Jn.text}` : "" }),
        Br && Ot && /* @__PURE__ */ X(
          "button",
          {
            type: "button",
            "data-glide-peek-trigger": "",
            "aria-label": br,
            style: {
              position: "fixed",
              left: Ne,
              top: Ae,
              zIndex: 9998
            },
            className: "inline-flex items-center gap-1 rounded-md border border-[color:var(--ui-border-strong)] bg-[var(--ui-panel-bg)] px-2 py-1 text-[11px] font-semibold text-[color:var(--ui-text-strong)] shadow-lg transition-colors hover:bg-[var(--ui-card-hover)] active:bg-[var(--ui-card-hover)] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[color:var(--ui-accent-solid)]",
            onPointerDown: (a) => a.stopPropagation(),
            onClick: (a) => {
              a.stopPropagation(), pt != null && Se && Nn(pt, Se, "pinned");
            },
            children: [
              /* @__PURE__ */ m(Pi, { className: "h-3.5 w-3.5", "aria-hidden": "true" }),
              "Preview"
            ]
          }
        ),
        /* @__PURE__ */ X(
          Xi,
          {
            open: !!z && !!Un,
            anchorRect: z ? { left: z.bounds.x, top: z.bounds.y, width: z.bounds.width, height: z.bounds.height } : null,
            anchorRef: $t,
            label: mr,
            interactive: (z == null ? void 0 : z.mode) === "pinned",
            onClose: () => Fe({ restoreFocus: !0 }),
            dataAttr: "data-glide-peek",
            testId: "glide-peek-overlay",
            panelRef: In,
            mode: qe,
            children: [
              pr.items.length > 0 && /* @__PURE__ */ m("div", { className: Un ? "mb-2 border-b border-[color:var(--ui-border)] pb-2" : "", children: /* @__PURE__ */ m(Vi, { summary: pr, compact: !0 }) }),
              Un
            ]
          }
        ),
        /* @__PURE__ */ m(
          Xi,
          {
            open: !!Kt && !z,
            anchorRect: Kt ? {
              left: Kt.bounds.x,
              top: Kt.bounds.y,
              width: Kt.bounds.width,
              height: Kt.bounds.height
            } : null,
            anchorRef: $t,
            label: `Annotations for ${c}`,
            interactive: !1,
            dataAttr: "data-glide-annotation-hover",
            role: "tooltip",
            mode: qe,
            children: Kt && /* @__PURE__ */ m(Vi, { summary: Kt.summary, compact: !0 })
          }
        ),
        /* @__PURE__ */ X(
          Hc,
          {
            open: !!Ge,
            x: (Ge == null ? void 0 : Ge.x) ?? 0,
            y: (Ge == null ? void 0 : Ge.y) ?? 0,
            onClose: () => ft(null),
            theme: qe,
            children: [
              N && /* @__PURE__ */ X(qt, { children: [
                /* @__PURE__ */ m(
                  kr,
                  {
                    onClick: () => {
                      const a = N;
                      ft(null), Nn(a.row, a.colKey, "pinned");
                    },
                    icon: /* @__PURE__ */ m(Pi, { className: "w-3.5 h-3.5" }),
                    children: "Preview"
                  }
                ),
                /* @__PURE__ */ m(qi, {})
              ] }),
              /* @__PURE__ */ m(kr, { onClick: () => void _t(), icon: /* @__PURE__ */ m(ns, { className: "w-3.5 h-3.5" }), disabled: !On, children: "Copy" }),
              /* @__PURE__ */ m(kr, { onClick: () => void hr(), icon: /* @__PURE__ */ m(rs, { className: "w-3.5 h-3.5" }), disabled: s || Y, children: "Paste" }),
              /* @__PURE__ */ m(kr, { onClick: bn, icon: /* @__PURE__ */ m(is, { className: "w-3.5 h-3.5 text-[color:var(--ui-text-faint)]" }), disabled: !On || s, children: "Clear" }),
              /* @__PURE__ */ m(qi, {}),
              /* @__PURE__ */ m(kr, { onClick: () => void rn(), icon: /* @__PURE__ */ m(os, { className: "w-3.5 h-3.5 text-[color:var(--ui-text-faint)]" }), disabled: !On || s, children: "Cut" })
            ]
          }
        )
      ]
    }
  );
}, xl = ({
  expanded: e,
  controlsId: t,
  label: n,
  onToggle: r,
  testId: i,
  id: s,
  buttonRef: o,
  className: l = ""
}) => {
  const { box: f, icon: d } = wi();
  return /* @__PURE__ */ m(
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
      onClick: (u) => {
        u.stopPropagation(), r();
      },
      style: { width: f, height: f },
      className: `pointer-events-auto inline-flex shrink-0 items-center justify-center rounded text-[color:var(--ui-text-muted)] transition-colors hover:bg-[var(--ui-card-hover)] hover:text-[color:var(--ui-text-strong)] active:bg-[var(--ui-card-hover)] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[color:var(--ui-accent-solid)] ${l}`,
      children: e ? /* @__PURE__ */ m(Er, { width: d, height: d, "aria-hidden": "true" }) : /* @__PURE__ */ m(ss, { width: d, height: d, "aria-hidden": "true" })
    }
  );
};
export {
  Gc as GLIDE_ANNOTATION_FILL_GUARD,
  Bc as GLIDE_ANNOTATION_KINDS,
  fi as GLIDE_ANNOTATION_LANE,
  Kc as GLIDE_ANNOTATION_SEVERITIES,
  Vc as GLIDE_FOCUS_QUIET_FILL,
  ta as GlideAnnotationIcon,
  Vi as GlideAnnotationSummaryView,
  Xi as GlidePeekOverlay,
  kl as GlideSheet,
  Cl as GridCellKind,
  xl as RowDisclosureButton,
  Uc as drawGlideAnnotationLane,
  qc as formatGlideAnnotationCount,
  jc as glideAnnotationColor,
  Yc as glideAnnotationLaneGeometry,
  zc as glideAnnotationSeverity,
  Jc as glideFocusQuietFill,
  Qc as isGlideFocusQuietRow,
  Io as normalizeGlideAnnotationCount,
  Xc as resolveGlideFocusRow,
  bl as seededTextCell,
  vl as staticCell,
  Cr as summarizeGlideAnnotations,
  Po as textCell,
  wl as withGlideCellSelectable,
  yl as withGlideCellTint
};
