"use client";
var pd = Object.defineProperty;
var md = (t, e, n) => e in t ? pd(t, e, { enumerable: !0, configurable: !0, writable: !0, value: n }) : t[e] = n;
var no = (t, e, n) => md(t, typeof e != "symbol" ? e + "" : e, n);
import { jsx as p, jsxs as I, Fragment as At } from "react/jsx-runtime";
import Tt, { useContext as _n, createContext as jn, useState as ae, useEffect as de, useRef as M, useCallback as ne, useLayoutEffect as it, useMemo as je, useId as fr, useImperativeHandle as Bs } from "react";
import * as kt from "@radix-ui/react-dropdown-menu";
import { Minus as gd, Check as pr, Search as Ni, X as $r, Pencil as yd, CopyPlus as Fl, Trash2 as ys, RotateCcw as ei, Plus as _o, ChevronRight as Co, ChevronLeft as Bl, ArrowUp as vd, ArrowDown as bd, ChevronDown as Pn, Underline as xd, Strikethrough as wd, RemoveFormatting as kd, Link as Sd, ChevronUp as Nd, GripVertical as Cd, Info as Md, Anchor as Ed, Eye as xo, Lock as Td, PinOff as Ad, Pin as Rd, Columns3 as Kl, Copy as Hl, BookOpen as Id, CornerDownLeft as $a } from "lucide-react";
import { computePosition as $d, offset as _l, flip as jl, shift as ql, size as Dd, useFloating as Ld, autoUpdate as Pd } from "@floating-ui/react-dom";
import * as vr from "@radix-ui/react-dialog";
import { createPortal as Pi, flushSync as zd } from "react-dom";
import { mergeAttributes as Od, ReactNodeViewRenderer as Fd, NodeViewWrapper as Bd, useEditor as Kd, EditorContent as Hd } from "@tiptap/react";
import { PluginKey as $n, Plugin as qn, Selection as Yr, TextSelection as ln, NodeSelection as pn, AllSelection as _d } from "@tiptap/pm/state";
import { DecorationSet as yi, Decoration as Wl } from "@tiptap/pm/view";
import jd from "@tiptap/starter-kit";
import qd from "@tiptap/extension-placeholder";
import { TextStyle as Wd, FontFamily as Vd, FontSize as Yd } from "@tiptap/extension-text-style";
import Ud from "@tiptap/extension-color";
import Jd from "@tiptap/extension-link";
import Gd from "@tiptap/extension-underline";
import Xd from "@tiptap/suggestion";
import { Mention as Zd } from "@tiptap/extension-mention";
import { createRoot as Qd } from "react-dom/client";
const ef = "[data-modal-stack]", tf = 'a[href], button, input, select, textarea, [tabindex], [contenteditable="true"], [role="button"], [role="link"], [role="menuitem"], [role="option"], [role="checkbox"], [role="radio"], [role="switch"], [role="tab"]', vs = 'a[href], button:not(:disabled), input:not(:disabled), select:not(:disabled), textarea:not(:disabled), [tabindex]:not([tabindex="-1"]), [contenteditable="true"]', nf = 2, rf = 4, Mo = /* @__PURE__ */ new WeakMap();
function Eo(t) {
  if (!t || typeof t != "object") return !1;
  const e = t;
  return e.nodeType === 1 && typeof e.closest == "function" && typeof e.querySelectorAll == "function" && !!e.ownerDocument;
}
function wn(t) {
  if (!Eo(t)) return !1;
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
function Gn(t) {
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
function yr(t, e) {
  if (!Gn(t)) return !1;
  try {
    t.focus();
  } catch {
    return !1;
  }
  return e.activeElement === t;
}
function Ci(t) {
  if (!wn(t) || !t.isConnected) return { next: [], prev: [] };
  const e = t.ownerDocument, n = Array.from(e.querySelectorAll(vs)).filter((o) => wn(o) && o !== t && !t.contains(o) && Gn(o)), r = [], i = [];
  for (const o of n) {
    const s = t.compareDocumentPosition(o);
    s & rf ? r.push(o) : s & nf && i.unshift(o);
  }
  return { next: r, prev: i };
}
function of(t) {
  let e = null;
  if (Eo(t))
    e = t;
  else if (t && typeof t == "object") {
    const r = t.parentElement;
    Eo(r) && (e = r);
  }
  if (!e) return null;
  const n = e.closest(tf);
  return wn(n) ? n : wn(e) ? e : null;
}
function sf(t) {
  return Mo.get(t);
}
function af() {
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
function zi(t) {
  let e = t ? sf(t) : void 0;
  if (e || (e = af(), t && Mo.set(t, e)), !t || typeof t.addEventListener != "function" || e.installed) return e;
  e.installed = !0;
  const n = (a) => ({
    el: a,
    seq: ++e.seq,
    ...Ci(a)
  }), r = (a) => {
    e.lastRestore = null;
    const l = of(a.target);
    e.pointer = l ? n(l) : null;
  }, i = (a) => {
    const l = a.target;
    wn(l) && l !== t.body && (e.lastRestore = null, e.focused = n(l));
  }, o = () => lf(t);
  t.addEventListener("pointerdown", r, !0), t.addEventListener("click", r, !0), t.addEventListener("focusin", i, !0);
  const s = t.defaultView;
  return s == null || s.addEventListener("pagehide", o), s == null || s.addEventListener("beforeunload", o), e.cleanup = () => {
    t.removeEventListener("pointerdown", r, !0), t.removeEventListener("click", r, !0), t.removeEventListener("focusin", i, !0), s == null || s.removeEventListener("pagehide", o), s == null || s.removeEventListener("beforeunload", o);
  }, e;
}
function lf(t) {
  var n;
  if (!t) return;
  const e = Mo.get(t);
  if (e)
    try {
      (n = e.cleanup) == null || n.call(e);
    } finally {
      e.cleanup = null, e.installed = !1, e.pointer = null, e.focused = null, e.lastRestore = null, Mo.delete(t);
    }
}
typeof document < "u" && zi(document);
function cf(t, e) {
  var f, d;
  const n = zi(t), r = (h) => wn(h) && wn(e) && e.contains(h), i = wn(t.activeElement) && !r(t.activeElement) ? t.activeElement : null, o = i && Gn(i) ? i : null, s = i ? ((f = n.focused) == null ? void 0 : f.el) === i ? n.focused.seq : ((d = n.pointer) == null ? void 0 : d.el) === i ? n.pointer.seq : 0 : 0, a = [n.pointer, n.focused].filter((h) => !!h && !r(h.el)).sort((h, m) => m.seq - h.seq)[0];
  let l = null, c = [], u = [];
  return a && a.seq > s ? Gn(a.el) ? (l = a.el, { next: c, prev: u } = Ci(l)) : (c = a.next, u = a.prev) : o ? (l = o, { next: c, prev: u } = Ci(l)) : a && (c = a.next, u = a.prev), { doc: t, opener: l, next: c, prev: u, openSeq: ++n.openSeq };
}
function uf(t, e) {
  const n = t.doc, r = zi(n), i = wn(n.activeElement) ? n.activeElement : null, o = !!i && Eo(e) && e.contains(i), s = i && !o && Gn(i) ? i : null;
  if (s) {
    const d = r.lastRestore;
    if (!(!!d && d.el === s && t.openSeq < d.openSeq)) return "kept";
  }
  const a = (d) => (r.lastRestore = { el: d, openSeq: t.openSeq }, "restored");
  if (yr(t.opener, n)) return a(t.opener);
  for (const d of t.next)
    if (yr(d, n)) return a(d);
  for (const d of t.prev)
    if (yr(d, n)) return a(d);
  const l = Array.from(n.querySelectorAll(ef)).filter((d) => wn(d) && d.getAttribute("data-state") === "open" && !!d.ownerDocument && d.ownerDocument === n), c = l[l.length - 1] ?? null;
  if (c) {
    const d = Array.from(c.querySelectorAll(vs)).find(Gn) ?? null;
    if (yr(d, n)) return a(d);
    if (Gn(c) && yr(c, n)) return a(c);
  }
  const u = n.querySelector('main, [role="main"]');
  if (wn(u) && Gn(u)) {
    if (yr(u, n)) return a(u);
    const d = u.hasAttribute("tabindex");
    d || u.setAttribute("tabindex", "-1");
    let h = !1;
    try {
      u.focus(), h = n.activeElement === u;
    } catch {
      h = !1;
    }
    if (h)
      return d || u.addEventListener("blur", () => u.removeAttribute("tabindex"), { once: !0 }), a(u);
    d || u.removeAttribute("tabindex");
  }
  const f = Array.from(n.querySelectorAll(vs)).find(Gn) ?? null;
  return yr(f, n) ? a(f) : "none";
}
const Ks = jn(null), df = Ks.Provider;
function ff({ value: t, children: e }) {
  return t != null && t.document && zi(t.document), /* @__PURE__ */ p(df, { value: t, children: e });
}
const bb = Object.assign(Ks, {
  Provider: ff
});
function Hs() {
  const t = _n(Ks);
  return t != null && t.document && zi(t.document), t;
}
function Dr() {
  const t = Hs();
  return t ? t.document.body : null;
}
function Oi() {
  const t = Hs();
  return t ? t.document : typeof document < "u" ? document : null;
}
function Fi() {
  return Hs() ?? (typeof window < "u" ? window : null);
}
const li = typeof window < "u", nt = li && window.matchMedia("(pointer: coarse)").matches, hf = li && (window.matchMedia("(any-pointer: coarse)").matches || navigator.maxTouchPoints > 0);
function xb() {
  return li && window.matchMedia("(max-width: 600px)").matches;
}
let jo = 0.5;
const Mi = /* @__PURE__ */ new Set();
function wb(t) {
  jo = Math.max(0, Math.min(1, t)), Mi.forEach((e) => e());
}
function Vl() {
  return jo;
}
function kb() {
  const [, t] = ae(0);
  return de(() => {
    const e = () => t((n) => n + 1);
    return Mi.add(e), () => {
      Mi.delete(e);
    };
  }, []), nt && jo > 0;
}
function Nt() {
  const [, t] = ae(0);
  return de(() => {
    const e = () => t((n) => n + 1);
    return Mi.add(e), () => {
      Mi.delete(e);
    };
  }, []), jo;
}
function ie(t, e, n) {
  return nt ? Math.round(t + (e - t) * n) : t;
}
function ur(t, e) {
  const n = Nt();
  return nt && n > 0 ? {
    padding: `${ie(t.py, e.py, n)}px ${ie(t.px, e.px, n)}px`,
    fontSize: `${ie(t.fs, e.fs, n)}px`
  } : { padding: `${t.py}px ${t.px}px`, fontSize: `${t.fs}px` };
}
function Bi() {
  const t = Nt(), e = nt && t > 0;
  return {
    box: e ? ie(28, 36, t) : 20,
    icon: e ? ie(16, 20, t) : 14
  };
}
function bs(t) {
  return t === "touch" || t === "pen";
}
let _r = null;
const xs = /* @__PURE__ */ new Set();
li && window.addEventListener("pointerdown", (t) => {
  _r = t.pointerType, xs.forEach((e) => e());
}, !0);
function Sb() {
  return _r;
}
function pf() {
  const [, t] = ae(0), e = M(_r);
  return de(() => {
    const n = () => {
      e.current !== _r && (e.current = _r, t((r) => r + 1));
    };
    return xs.add(n), () => {
      xs.delete(n);
    };
  }, []), _r;
}
const Yl = ["(any-hover: hover)", "(any-pointer: fine)"];
function Ul() {
  return li ? Yl.some((t) => window.matchMedia(t).matches) : !1;
}
let To = Ul();
const ws = /* @__PURE__ */ new Set();
function Da(t) {
  To !== t && (To = t, ws.forEach((e) => e()));
}
var Ol;
if (li) {
  const t = () => Da(Ul());
  for (const s of Yl) {
    const a = window.matchMedia(s);
    (Ol = a.addEventListener) == null || Ol.call(a, "change", t);
  }
  window.addEventListener("focus", t), document.addEventListener("visibilitychange", t);
  const e = window.setInterval(() => {
    document.visibilityState === "visible" && t();
  }, 2e3);
  window.addEventListener("pagehide", () => window.clearInterval(e)), window.addEventListener("keydown", (s) => {
    s.isComposing || s.keyCode !== 229 && (s.key === "Enter" || s.key === "Backspace" || s.key === "Process" || s.key === "Unidentified" || Da(!0));
  });
  let n = null, r = null;
  const i = "__penClick", o = /* @__PURE__ */ new Set(["color", "file", "date", "datetime-local", "month", "time", "week"]);
  window.addEventListener("pointerdown", (s) => {
    s.pointerType !== "pen" || s.button !== 0 || (n = { x: s.clientX, y: s.clientY });
  }, !0), window.addEventListener("pointerup", (s) => {
    if (s.pointerType !== "pen") return;
    const a = n;
    if (n = null, !a || Math.hypot(s.clientX - a.x, s.clientY - a.y) > 8) return;
    const l = s.target;
    if (!l || !l.isConnected) return;
    if (l instanceof HTMLInputElement && o.has(l.type)) {
      try {
        l.showPicker();
      } catch {
      }
      return;
    }
    const c = new MouseEvent("click", { bubbles: !0, cancelable: !0, view: window });
    c[i] = !0, r = { x: s.clientX, y: s.clientY, time: Date.now() }, l.dispatchEvent(c);
  }, !0), window.addEventListener("click", (s) => {
    s[i] || r && Date.now() - r.time < 1e3 && Math.hypot(s.clientX - r.x, s.clientY - r.y) < 12 && (s.preventDefault(), s.stopPropagation());
  }, !0);
}
function Nb() {
  return To;
}
function Cb() {
  const [, t] = ae(0);
  return de(() => {
    const e = () => t((n) => n + 1);
    return ws.add(e), () => {
      ws.delete(e);
    };
  }, []), To;
}
const cn = 220, hr = "cubic-bezier(0.32, 0.72, 0, 1)", _s = 170, js = 0.94;
function Jl(t, e) {
  return `translate(${e.left - t.left}px, ${e.top - t.top}px) scale(${e.width / t.width}, ${e.height / t.height})`;
}
function Ur(t) {
  return t === !1 || typeof window > "u" ? !1 : !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
function Ao(t, e, n, r) {
  const i = ++t.current, o = e.getBoundingClientRect();
  e.style.transition = "none", e.style.transform = Jl(o, n), e.style.transformOrigin = "0 0", e.getBoundingClientRect(), requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      t.current === i && (e.style.transition = `transform ${cn}ms ${hr}, opacity 180ms ease`, e.style.transform = "none", window.setTimeout(() => {
        t.current === i && (e.style.transition = "", e.style.transform = "", e.style.transformOrigin = "", r == null || r());
      }, cn + 80));
    });
  });
}
function Gl(t, e) {
  const n = e.left + e.width / 2, r = e.top + e.height / 2;
  return {
    x: n < t.left ? 0 : n > t.left + t.width ? 1 : 0.5,
    y: r < t.top ? 0 : r > t.top + t.height ? 1 : 0.5
  };
}
function Xl(t, e) {
  const n = (e == null ? void 0 : e()) ?? null;
  if (!n) return { x: 0.5, y: 0.5 };
  const r = t.getBoundingClientRect();
  return Gl({ left: r.left, top: r.top, width: r.width, height: r.height }, n);
}
function mf(t, e, n, r) {
  const i = ++t.current;
  e.style.visibility = "", e.style.pointerEvents = "", e.style.transition = "none", e.style.transformOrigin = "50% 50%", e.style.transform = `scale(${js})`, e.style.opacity = "0", e.getBoundingClientRect(), requestAnimationFrame(() => {
    t.current === i && requestAnimationFrame(() => {
      if (t.current !== i) return;
      const o = Xl(e, n);
      e.style.transformOrigin = `${o.x * 100}% ${o.y * 100}%`, e.style.transition = `transform ${cn}ms ${hr}, opacity ${_s}ms ease`, e.style.transform = "none", e.style.opacity = "", window.setTimeout(() => {
        t.current === i && (e.style.transition = "", e.style.transform = "", e.style.transformOrigin = "", e.style.opacity = "", r == null || r());
      }, cn + 60);
    });
  });
}
function gf(t, e, n, r) {
  const i = ++t.current, o = { transition: e.style.transition, transform: e.style.transform, transformOrigin: e.style.transformOrigin, opacity: e.style.opacity, pointerEvents: e.style.pointerEvents, visibility: e.style.visibility }, s = Xl(e, n);
  e.style.transition = `transform ${cn}ms ${hr}, opacity ${_s}ms ease`, e.style.transformOrigin = `${s.x * 100}% ${s.y * 100}%`, e.style.transform = `scale(${js})`, e.style.opacity = "0", e.style.pointerEvents = "none", window.setTimeout(() => {
    t.current === i && (e.style.visibility = "hidden", r == null || r(), requestAnimationFrame(() => {
      t.current !== i || e.isConnected || (e.style.transition = o.transition, e.style.transform = o.transform, e.style.transformOrigin = o.transformOrigin, e.style.opacity = o.opacity, e.style.pointerEvents = o.pointerEvents, e.style.visibility = o.visibility);
    }));
  }, cn + 60);
}
function yf(t, e, n) {
  const r = t.cloneNode(!0), i = t.getBoundingClientRect(), o = i.width > 0 || i.height > 0 ? i : n ?? i;
  r.setAttribute("data-morph-clone", ""), r.setAttribute("aria-hidden", "true"), r.style.pointerEvents = "none", r.style.position = "fixed", r.style.left = `${o.left}px`, r.style.top = `${o.top}px`, r.style.margin = "0", r.style.visibility = "visible", r.style.transition = "none";
  const s = (e == null ? void 0 : e()) ?? null, a = s ? Gl({ left: o.left, top: o.top, width: o.width, height: o.height }, s) : { x: 0.5, y: 0.5 };
  r.style.transformOrigin = `${a.x * 100}% ${a.y * 100}%`, t.ownerDocument.body.appendChild(r), r.getBoundingClientRect(), requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      r.isConnected && (r.style.transition = `transform ${cn}ms ${hr}, opacity ${_s}ms ease`, r.style.transform = `scale(${js})`, r.style.opacity = "0", window.setTimeout(() => {
        r.isConnected && r.remove();
      }, cn + 60));
    });
  });
}
function Ki(t) {
  const e = M(null), [n, r] = ae(!1), i = M(null), o = M(0), s = ne((m) => {
    if (t.ref && (t.ref.current = m), m) {
      o.current = 0, e.current = m;
      const v = m.getBoundingClientRect();
      (v.width > 0 || v.height > 0) && (i.current = { left: v.left, top: v.top, width: v.width, height: v.height }), r(!0);
      return;
    }
    const g = e.current, b = ++o.current;
    queueMicrotask(() => {
      b === o.current && e.current === g && (e.current = null, r(!1), !(!g || !t.cloneOnUnmount || !l.current) && g.style.visibility !== "hidden" && Ur(d.current) && yf(g, u.current, i.current));
    });
  }, []), a = ne(() => {
    const m = e.current;
    if (!m || getComputedStyle(m).transform !== "none") return;
    const g = m.getBoundingClientRect();
    (g.width > 0 || g.height > 0) && (i.current = { left: g.left, top: g.top, width: g.width, height: g.height });
  }, []), l = M(t.visible);
  l.current = t.visible;
  const c = M(t.visible), u = M(t.anchor ?? null);
  u.current = t.anchor ?? null;
  const f = M(t.onClosed);
  f.current = t.onClosed;
  const d = M(t.morph !== !1);
  d.current = t.morph !== !1;
  const h = M(0);
  return it(() => {
    if (!n || !l.current || !Ur(d.current)) return;
    const m = e.current;
    m && mf(h, m, u.current);
  }, [n, t.visible]), de(() => {
    if (!n || !l.current) return;
    let m = 0;
    const g = () => {
      m = 0, a(), m = requestAnimationFrame(g);
    };
    return m = requestAnimationFrame(g), () => {
      m && cancelAnimationFrame(m);
    };
  }, [n, a]), it(() => {
    var b;
    const m = c.current;
    if (c.current = t.visible, t.visible || !m) return;
    const g = e.current;
    if (!g || !Ur(d.current)) {
      (b = f.current) == null || b.call(f);
      return;
    }
    gf(h, g, u.current, () => {
      var v;
      return (v = f.current) == null ? void 0 : v.call(f);
    });
  }, [t.visible]), de(() => {
    if (!n || !l.current) return;
    const m = (g) => {
      const b = e.current;
      b && b.contains(g.target) && g.stopImmediatePropagation();
    };
    return document.addEventListener("wheel", m, { capture: !0 }), () => document.removeEventListener("wheel", m, { capture: !0 });
  }, [n]), de(() => {
    if (!n || !l.current) return;
    const m = (g) => {
      const b = e.current;
      b && b.contains(g.target) && g.stopImmediatePropagation();
    };
    return document.addEventListener("touchmove", m, { capture: !0 }), () => document.removeEventListener("touchmove", m, { capture: !0 });
  }, [n]), s;
}
function vf(t) {
  const e = t.visualViewport;
  return e ? { x: e.offsetLeft, y: e.offsetTop, width: e.width, height: e.height } : { x: 0, y: 0, width: t.innerWidth, height: t.innerHeight };
}
function ro(t, e) {
  const n = getComputedStyle(t.documentElement).getPropertyValue(e).trim(), r = Number.parseFloat(n);
  return Number.isFinite(r) ? r : 0;
}
function bf(t) {
  return t ? {
    left: ro(t, "--ui-safe-area-left"),
    right: ro(t, "--ui-safe-area-right"),
    top: ro(t, "--ui-safe-area-top"),
    bottom: ro(t, "--ui-safe-area-bottom")
  } : { left: 0, right: 0, top: 0, bottom: 0 };
}
function xf(t, e, n, r = 1) {
  const i = {
    x: n.left,
    y: n.top,
    width: Math.max(0, e.width - n.left - n.right),
    height: Math.max(0, e.height - n.top - n.bottom)
  }, o = Math.max(t.x, i.x), s = Math.max(t.y, i.y), a = Math.min(t.x + t.width, i.x + i.width), l = Math.min(t.y + t.height, i.y + i.height), c = {
    x: o,
    y: s,
    width: Math.max(0, a - o),
    height: Math.max(0, l - s)
  };
  return { visual: t, layout: e, safe: n, usable: c, scale: r > 0 ? r : 1 };
}
function Er(t) {
  var o;
  const e = vf(t), n = { x: 0, y: 0, width: t.innerWidth, height: t.innerHeight }, r = bf(t.document), i = typeof ((o = t.visualViewport) == null ? void 0 : o.scale) == "number" && t.visualViewport.scale > 0 ? t.visualViewport.scale : 1;
  return xf(e, n, r, i);
}
function Zl(t) {
  const e = (a) => Math.round(a), n = (a) => Math.round(a * 100) / 100, { visual: r, layout: i, safe: o, usable: s } = t;
  return [
    e(r.x),
    e(r.y),
    e(r.width),
    e(r.height),
    e(i.width),
    e(i.height),
    e(o.left),
    e(o.right),
    e(o.top),
    e(o.bottom),
    e(s.x),
    e(s.y),
    e(s.width),
    e(s.height),
    n(t.scale)
  ].join("|");
}
const wi = /* @__PURE__ */ new WeakMap();
function wf(t, e) {
  const n = wi.get(t);
  if (!n) return;
  n.raf = 0;
  const r = Er(t), i = Zl(r);
  if (i !== n.lastKey) {
    n.lastKey = i;
    for (const o of [...e]) o(r);
  }
}
function kf(t) {
  const e = /* @__PURE__ */ new Set(), n = Er(t), r = {
    refs: 0,
    callbacks: e,
    lastKey: Zl(n),
    raf: 0,
    cleanup: () => {
    }
  }, i = () => {
    if (r.raf) return;
    const a = typeof t.requestAnimationFrame == "function" ? t.requestAnimationFrame.bind(t) : (l) => setTimeout(() => l(Date.now()), 0);
    r.raf = a(() => wf(t, e));
  }, o = t.visualViewport, s = t.document;
  return o == null || o.addEventListener("resize", i), o == null || o.addEventListener("scroll", i), t.addEventListener("resize", i), t.addEventListener("orientationchange", i), t.addEventListener("pageshow", i), s == null || s.addEventListener("focusin", i, !0), s == null || s.addEventListener("focusout", i, !0), r.cleanup = () => {
    o == null || o.removeEventListener("resize", i), o == null || o.removeEventListener("scroll", i), t.removeEventListener("resize", i), t.removeEventListener("orientationchange", i), t.removeEventListener("pageshow", i), s == null || s.removeEventListener("focusin", i, !0), s == null || s.removeEventListener("focusout", i, !0), r.raf && (typeof t.cancelAnimationFrame == "function" ? t.cancelAnimationFrame(r.raf) : clearTimeout(r.raf));
  }, wi.set(t, r), r;
}
function Ql(t, e) {
  let n = wi.get(t);
  return n || (n = kf(t)), n.refs += 1, n.callbacks.add(e), e(Er(t)), () => {
    const r = wi.get(t);
    r && (r.callbacks.delete(e), r.refs = Math.max(0, r.refs - 1), !(r.refs > 0) && (r.cleanup(), wi.delete(t)));
  };
}
const Sf = 384;
function qs({
  anchorRef: t,
  panelRef: e,
  open: n,
  contentRef: r,
  anchorRectRef: i,
  gap: o = 4,
  padding: s = 8,
  maxHeight: a,
  minHeight: l = 32,
  onPosition: c
}) {
  const u = Fi(), f = M(u);
  f.current = u;
  const d = M(c);
  d.current = c, it(() => {
    if (!n) return;
    let h = 0, m = !1;
    const g = () => {
      h || (h = requestAnimationFrame(b));
    }, b = () => {
      if (h = 0, m) return;
      const $ = f.current, E = t.current, k = e.current;
      if (!$ || !E || !k || !k.isConnected) return;
      const T = (r == null ? void 0 : r.current) ?? k, A = Er($).usable, D = a ?? Number.POSITIVE_INFINITY, Y = Math.min(l, D), V = Math.max(0, k.offsetHeight - T.offsetHeight), W = Math.max(Y, Math.ceil(T.scrollHeight + V)), _ = Math.min(W, D);
      k.style.maxHeight = `${_}px`;
      let Q = _;
      const B = i == null ? void 0 : i.current;
      $d(B ? {
        getBoundingClientRect: () => ({
          left: B.left,
          top: B.top,
          width: B.width,
          height: B.height,
          right: B.left + B.width,
          bottom: B.top + B.height,
          x: B.left,
          y: B.top,
          toJSON: () => {
          }
        })
      } : E, k, {
        strategy: "fixed",
        placement: "bottom-start",
        middleware: [
          _l(o),
          // Flip vertically only. Horizontal overflow should move the panel
          // just enough to fit, without switching to end alignment.
          jl({ boundary: A, padding: s, crossAxis: !1, flipAlignment: !1, fallbackStrategy: "bestFit" }),
          ql({ boundary: A, padding: s }),
          Dd({
            boundary: A,
            padding: s,
            apply({ availableHeight: fe }) {
              Q = Math.max(Y, Math.floor(Math.min(D, fe))), k.style.maxHeight = `${Q}px`;
            }
          })
        ]
      }).then(({ x: fe, y: be, placement: R }) => {
        m || !Number.isFinite(fe) || !Number.isFinite(be) || d.current({
          top: Math.round(be),
          left: Math.round(fe),
          maxH: Q,
          side: R.startsWith("top") ? "top" : "bottom",
          ready: !0
        });
      });
    };
    b();
    const v = f.current, y = (v == null ? void 0 : v.document) ?? null, w = ($) => {
      const E = $ ?? (v ? Er(v) : null);
      E && E.scale > 1 || g();
    }, S = ($) => {
      var k, T;
      const E = $.target;
      E && ((k = e.current) != null && k.contains(E) || (T = r == null ? void 0 : r.current) != null && T.contains(E)) || g();
    }, N = v ? Ql(v, w) : () => {
    };
    y == null || y.addEventListener("scroll", S, { capture: !0, passive: !0 });
    let C = null;
    return typeof ResizeObserver < "u" && (C = new ResizeObserver(() => g()), t.current && C.observe(t.current), e.current && C.observe(e.current), r != null && r.current && C.observe(r.current)), () => {
      m = !0, h && cancelAnimationFrame(h), N(), y == null || y.removeEventListener("scroll", S, { capture: !0 }), C == null || C.disconnect();
    };
  }, [n, t, e, r, i, o, s, a, l]);
}
const Nf = 14, Cf = 900, ec = 1e3;
let Br = { at: 0, target: null, x: 0, y: 0 };
typeof document < "u" && document.addEventListener("pointerdown", (t) => {
  Br = { at: Date.now(), target: t.target, x: t.clientX, y: t.clientY };
}, !0);
const Mf = 12;
function tc(t, e) {
  const n = Date.now() - Br.at < ec, r = Math.hypot(e.clientX - Br.x, e.clientY - Br.y) <= Mf, i = !!Br.target && t.contains(Br.target);
  return nt && n && r && !i;
}
function nc() {
  const t = M(!1);
  return { onClick: (r) => {
    const i = r.currentTarget;
    t.current = !!i && tc(i, r);
  }, takeGhost: () => {
    const r = t.current;
    return t.current = !1, r;
  } };
}
function qo(t, e = !1) {
  const n = nc(), r = M(null), i = M(0), o = (u, f, d) => {
    let h = 0;
    const m = () => {
      u.removeEventListener("click", g, !0), u.removeEventListener("pointerdown", b, !0), h && window.clearTimeout(h);
    }, g = (v) => {
      if (Math.hypot(v.clientX - f, v.clientY - d) > 14) {
        m();
        return;
      }
      v.preventDefault(), v.stopImmediatePropagation(), m();
    }, b = () => m();
    u.addEventListener("click", g, !0), u.addEventListener("pointerdown", b, !0), h = window.setTimeout(m, 600);
  }, s = (u) => {
    !nt || e || u.pointerType !== "touch" || (r.current = { x: u.clientX, y: u.clientY, t: Date.now(), doc: u.currentTarget.ownerDocument });
  }, a = (u) => {
    if (!nt || e || u.pointerType !== "touch") return;
    const f = r.current;
    if (r.current = null, !f) return;
    if (Math.hypot(u.clientX - f.x, u.clientY - f.y) > Nf) {
      o(f.doc, u.clientX, u.clientY);
      return;
    }
    if (Date.now() - f.t > Cf) return;
    i.current = Date.now();
    const d = u.currentTarget;
    t(), d.click(), o(f.doc, u.clientX, u.clientY);
  }, l = () => {
    r.current = null;
  }, c = () => Date.now() - i.current < ec;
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
function rc(t) {
  return zr == null || zr(), zr = t, () => {
    zr === t && (zr = null);
  };
}
const ic = jn(null);
function Ws(t, e) {
  const n = t.mode ?? (e == null ? void 0 : e.mode) ?? "dark", r = t.surface ?? (e == null ? void 0 : e.surface) ?? "neutral", i = t.context ?? (e == null ? void 0 : e.context) ?? "surface", o = t.accent ?? (e == null ? void 0 : e.identityAccent) ?? "zinc", s = t.accent !== void 0 && t.surface === void 0 && t.context === void 0;
  return { mode: n, accent: i === "chrome" || r === "accent" || s ? o : "zinc", identityAccent: o, surface: r, context: i };
}
function Vs({ theme: t, children: e }) {
  return /* @__PURE__ */ p(ic.Provider, { value: t, children: e });
}
function Mb({ mode: t, accent: e, surface: n, context: r, children: i }) {
  const o = rn();
  return /* @__PURE__ */ p(Vs, { theme: Ws({ mode: t, accent: e, surface: n, context: r }, o), children: i });
}
function Eb({ mode: t, accent: e, surface: n, context: r, children: i, className: o, style: s }) {
  const a = rn(), l = Ws({ mode: t, accent: e, surface: n, context: r }, a);
  return /* @__PURE__ */ p(Vs, { theme: l, children: /* @__PURE__ */ p(
    "div",
    {
      "data-mode": l.mode,
      "data-accent": l.accent,
      "data-surface": l.surface,
      "data-context": l.context,
      className: o,
      style: s,
      children: i
    }
  ) });
}
function rn() {
  return _n(ic);
}
function Hi(t, e = "dark") {
  return t ? t.context === "surface" ? t.mode : t.mode === "light" ? "light" : t.accent === "emerald" ? "emerald" : t.accent === "blue" ? "blue" : "dark" : e;
}
function oc(t, e) {
  if (t)
    return (t === "light" || t === "dark") && e ? {
      theme: t,
      attrs: { "data-theme": t, "data-mode": t, "data-accent": e.accent }
    } : { theme: t, attrs: { "data-theme": t } };
  if (!e) return { theme: "dark", attrs: { "data-theme": "dark" } };
  if (e.context === "chrome") {
    const n = Hi(e);
    return { theme: n, attrs: { "data-theme": n } };
  }
  return { theme: e.mode, attrs: { "data-mode": e.mode, "data-accent": e.accent } };
}
function Ef(t, e = "light") {
  return (t == null ? void 0 : t.mode) ?? e;
}
function Tf(t) {
  return !t || t.context !== "chrome" && t.surface !== "accent" ? !1 : t.accent === "emerald" ? "emerald" : t.accent === "blue";
}
function Af(t) {
  const n = t.getBoundingClientRect().top + t.clientTop;
  return { top: n, bottom: n + t.clientHeight };
}
function Rf(t, e, n, r) {
  let i = e;
  const o = t.querySelectorAll("[data-sticky-header], [data-submenu-back]");
  for (const s of o) {
    if (s === r || s.contains(r) || r.contains(s) || getComputedStyle(s).position !== "sticky") continue;
    const a = s.getBoundingClientRect();
    a.width <= 0 || a.height <= 0 || a.top <= e + 1 && a.bottom > e && (i = Math.max(i, Math.min(a.bottom, n)));
  }
  return i;
}
function If(t, e) {
  const n = t.closest("[data-sticky-header]");
  return !n || !e.contains(n) ? null : getComputedStyle(n).position === "sticky" ? n : null;
}
function $f(t) {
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
function er(t, e = "nearest", n) {
  var b;
  if (!t) return;
  const r = t.ownerDocument.defaultView;
  if (r && typeof ((b = r.visualViewport) == null ? void 0 : b.scale) == "number" && r.visualViewport.scale > 1) return;
  const i = n ?? $f(t);
  if (!i || !i.contains(t)) return;
  const o = Af(i), s = If(t, i), a = () => s ? o.top : Rf(i, o.top, o.bottom, t);
  if (e === "center") {
    const v = t.getBoundingClientRect();
    i.scrollTop += v.top + v.height / 2 - (o.top + (o.bottom - o.top) / 2);
    for (let y = 0; y < 3; y++) {
      const w = t.getBoundingClientRect(), S = a();
      if (w.top < S - 0.5) i.scrollTop -= S - w.top;
      else if (w.bottom > o.bottom + 0.5) i.scrollTop += w.bottom - o.bottom;
      else break;
    }
    return;
  }
  const l = getComputedStyle(t), c = parseFloat(l.scrollMarginBlockStart || l.scrollMarginTop || "0") || 0, u = parseFloat(l.scrollMarginBlockEnd || l.scrollMarginBottom || "0") || 0, f = () => ({ r: t.getBoundingClientRect(), occluded: a() }), { r: d, occluded: h } = f(), m = !!s && d.top <= o.top + 1 && d.bottom > o.top;
  let g = 0;
  if (!m && d.top - c < h)
    g = d.top - (h + c);
  else if (d.bottom + u > o.bottom) {
    g = d.bottom + u - o.bottom;
    const v = d.height + c + u <= o.bottom - h, y = h + (v ? c : 0);
    d.top - g < y && (g = d.top - y);
  }
  if (g !== 0) {
    i.scrollTop += g;
    for (let v = 0; v < 2; v++) {
      const y = f();
      if (!(!!s && y.r.top <= o.top + 1 && y.r.bottom > o.top) && y.r.top < y.occluded - 0.5)
        i.scrollTop += y.r.top - y.occluded;
      else break;
    }
  }
}
function sc({
  open: t,
  row: e,
  block: n = "nearest",
  scroller: r,
  ready: i
}) {
  const o = M(!1), s = M(!1), a = M(!1), l = M({ row: e, scroller: r, block: n });
  l.current = { row: e, scroller: r, block: n };
  const c = ne(() => {
    o.current = !0;
  }, []);
  return it(() => {
    if (!t) {
      s.current = !1, a.current = !1, o.current = !1;
      return;
    }
    if (s.current) return;
    s.current = !0;
    const { row: u, scroller: f, block: d } = l.current, h = u();
    h && (er(h, d, (f == null ? void 0 : f()) ?? null), a.current = !0);
  }, [t]), de(() => {
    if (!t || i !== !0 || !a.current) return;
    const u = requestAnimationFrame(() => {
      if (!a.current || (a.current = !1, o.current)) return;
      const { row: f, scroller: d } = l.current;
      er(f(), "nearest", (d == null ? void 0 : d()) ?? null);
    });
    return () => cancelAnimationFrame(u);
  }, [t, i]), { engagedRef: o, engage: c };
}
const ac = "[data-sticky-header]";
function Df(t) {
  const e = t.querySelectorAll(ac);
  if (e.length === 0) return;
  const n = getComputedStyle(t), r = t.getBoundingClientRect().top + t.clientTop + (parseFloat(n.paddingTop) || 0), i = t.scrollTop > 0;
  let o = null;
  for (const s of e) {
    const a = getComputedStyle(s), l = r + (parseFloat(a.top) || 0), c = s.getBoundingClientRect();
    i && a.position === "sticky" && c.width > 0 && c.height > 0 && c.top <= l + 1 ? (o && o.removeAttribute("data-stuck"), o = s) : s.removeAttribute("data-stuck");
  }
  o && o.setAttribute("data-stuck", "");
}
function Ys(t) {
  const e = () => Df(t);
  e(), t.addEventListener("scroll", e, { passive: !0 });
  let n = 0;
  const r = () => {
    n || (n = requestAnimationFrame(() => {
      n = 0, e();
    }));
  }, i = typeof ResizeObserver < "u" ? new ResizeObserver(r) : null;
  i == null || i.observe(t);
  const o = typeof MutationObserver < "u" ? new MutationObserver(r) : null;
  return o == null || o.observe(t, { childList: !0, subtree: !0, attributes: !0, attributeFilter: ["style"] }), r(), () => {
    t.removeEventListener("scroll", e), n && cancelAnimationFrame(n), i == null || i.disconnect(), o == null || o.disconnect();
    for (const s of t.querySelectorAll(`${ac}[data-stuck]`))
      s.removeAttribute("data-stuck");
  };
}
const Lf = [];
function bn(t, e) {
  const n = /* @__PURE__ */ new Map();
  e.forEach((s, a) => n.set(s, a));
  const r = [], i = [], o = /* @__PURE__ */ new Set();
  for (const s of t)
    o.has(s) || (o.add(s), n.has(s) ? r.push(s) : i.push(s));
  return r.sort((s, a) => n.get(s) - n.get(a)), [...r, ...i];
}
function sr(t, e) {
  if (t.length !== e.length) return !1;
  const n = new Set(t);
  return e.every((r) => n.has(r));
}
function Pf(t, e, n, r = {}) {
  var o;
  const i = bn(t, n);
  return (o = r.disabledIds) != null && o.includes(e) ? i : i.includes(e) ? i.filter((s) => s !== e) : r.max !== void 0 && i.length >= r.max ? i : bn([...i, e], n);
}
function La(t, e, n, r, i = {}) {
  const o = bn(t, r), s = new Set(e);
  if (!n) return o.filter((f) => !s.has(f));
  const a = new Set(r), l = new Set(i.disabledIds ?? []), c = i.max === void 0 ? 1 / 0 : Math.max(0, i.max - o.length), u = bn([...s], r).filter((f) => a.has(f) && !o.includes(f) && !l.has(f)).slice(0, c);
  return u.length === 0 ? o : bn([...o, ...u], r);
}
function Pa(t, e) {
  if (e.length === 0) return "none";
  const n = new Set(t), r = e.reduce((i, o) => i + (n.has(o) ? 1 : 0), 0);
  return r === 0 ? "none" : r === e.length ? "all" : "some";
}
function zf(t, e, n) {
  if (!n) return 0;
  const r = new Set(e), i = new Set(n);
  return t.reduce((o, s) => o + (r.has(s) && !i.has(s) ? 1 : 0), 0);
}
function lc(t) {
  const {
    mode: e = "draft",
    selectedIds: n,
    itemIds: r,
    visibleIds: i,
    max: o,
    disabledIds: s,
    indicator: a = "box",
    onChange: l,
    onCommit: c,
    onToggle: u,
    onDraftChange: f
  } = t, [d, h] = ae(() => bn(n, r)), m = je(() => new Set(s ?? []), [s]), g = je(() => new Set(d), [d]), b = o !== void 0 && d.length >= o, v = !sr(d, n), y = ne((T) => {
    if (m.has(T)) return;
    const A = g.has(T), D = Pf(d, T, r, { max: o, disabledIds: s });
    sr(D, d) || (h(D), f == null || f(D), u == null || u(T, !A));
  }, [d, g, m, r, o, s, u, f]), w = ne((T) => {
    const A = T.filter((V) => !m.has(V)), D = Pa(d, A), Y = La(d, A, D !== "all", r, { max: o, disabledIds: s });
    sr(Y, d) || (h(Y), f == null || f(Y));
  }, [d, m, r, o, s, f]), S = ne((T, A = i ?? r) => {
    const D = La(d, A, T, r, { max: o, disabledIds: s });
    sr(D, d) || (h(D), f == null || f(D));
  }, [d, i, r, o, s, f]), N = ne(() => {
    d.length !== 0 && (h([]), f == null || f([]));
  }, [d, f]), C = ne((T) => {
    h(bn(T ?? n, r));
  }, [n, r]), $ = ne(() => !c || sr(d, n) ? !1 : (c(bn(d, r)), !0), [c, d, n, r]), E = ne(() => !l || sr(d, n) ? !1 : (l(bn(d, r)), !0), [l, d, n, r]), k = ne((T) => Pa(d, T), [d]);
  return {
    mode: e,
    indicator: a,
    draft: d,
    count: d.length,
    max: o,
    atMax: b,
    dirty: v,
    hiddenCount: zf(d, r, i),
    isSelected: (T) => g.has(T),
    isDisabled: (T) => m.has(T),
    canToggle: (T) => !m.has(T) && (g.has(T) || !b),
    toggle: y,
    toggleGroup: w,
    setAll: S,
    clear: N,
    reset: C,
    commit: $,
    flush: E,
    cancel: C,
    groupState: k
  };
}
const cc = jn(null), Of = () => _n(cc), uc = Lf;
function Us({ checked: t, size: e, tone: n = "accent", indeterminate: r = !1 }) {
  return /* @__PURE__ */ p(
    "span",
    {
      className: `ui-check-indicator ${t || r ? "ui-check-indicator-checked" : ""} ${n === "danger" ? "ui-check-tone-danger" : ""}`,
      "aria-hidden": !0,
      children: r ? /* @__PURE__ */ I("svg", { viewBox: "0 0 16 16", style: { width: e, height: e }, "aria-hidden": !0, children: [
        /* @__PURE__ */ p("rect", { x: "1", y: "1", width: "14", height: "14", rx: "3.5", fill: "currentColor", stroke: "var(--ui-check-ring)", strokeWidth: 1 }),
        /* @__PURE__ */ p("path", { d: "M4.5 8 H11.5", stroke: "var(--ui-check-check)", strokeWidth: 2, strokeLinecap: "round", fill: "none" })
      ] }) : t ? /* @__PURE__ */ I("svg", { viewBox: "0 0 16 16", style: { width: e, height: e }, "aria-hidden": !0, children: [
        /* @__PURE__ */ p("rect", { x: "1", y: "1", width: "14", height: "14", rx: "3.5", fill: "currentColor", stroke: "var(--ui-check-ring)", strokeWidth: 1 }),
        /* @__PURE__ */ p("path", { d: "M4.5 8.2 L7 10.7 L11.5 5.8", stroke: "var(--ui-check-check)", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round", fill: "none" })
      ] }) : /* @__PURE__ */ p("svg", { viewBox: "0 0 16 16", style: { width: e, height: e }, "aria-hidden": !0, children: /* @__PURE__ */ p("rect", { x: "1", y: "1", width: "14", height: "14", rx: "3.5", fill: "none", stroke: "currentColor", strokeWidth: 1.5 }) })
    }
  );
}
function dc({ checked: t, onChange: e, disabled: n = !1, label: r, id: i, className: o = "", labelClassName: s = "", theme: a, variant: l = "pill", tone: c = "accent", block: u = !1 }) {
  const f = l !== "plain", d = Nt(), h = ie(16, 20, d), m = ie(12, 14, d), g = ie(12, 14, d), b = ie(12, 16, d), v = ie(10, 12, d), y = ie(8, 10, d);
  return /* @__PURE__ */ I(
    "label",
    {
      className: `ui-press ui-checkbox ${f ? "ui-checkbox-pill rounded-lg" : ""} ${c === "danger" ? "ui-checkbox-tone-danger" : ""} ${n ? "ui-disabled" : ""} ${o}`,
      style: { display: u ? "flex" : "inline-flex", alignItems: "center", gap: y, padding: f ? `${v}px ${b}px` : void 0 },
      onClick: (S) => S.stopPropagation(),
      ...a ? { "data-theme": a } : {},
      children: [
        /* @__PURE__ */ p(
          "input",
          {
            type: "checkbox",
            id: i,
            checked: t,
            disabled: n,
            onChange: (S) => e(S.target.checked),
            className: "sr-only"
          }
        ),
        f ? /* @__PURE__ */ p(Us, { checked: t, size: h, tone: c }) : /* @__PURE__ */ p("span", { className: "ui-checkbox-box", style: { width: h, height: h }, "aria-hidden": !0, children: t && /* @__PURE__ */ p("svg", { viewBox: "0 0 12 12", fill: "none", style: { width: m, height: m }, "aria-hidden": !0, children: /* @__PURE__ */ p("path", { d: "M2 6.5 L5 9.5 L10 3", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" }) }) }),
        r != null && /* @__PURE__ */ p("span", { className: `ui-checkbox-label ${s}`, style: { fontSize: g }, children: r })
      ]
    }
  );
}
const za = "transition-[grid-template-columns] ease-out duration-150 motion-reduce:transition-none", Ff = "group-focus-visible:grid-cols-[1fr] group-data-[state=open]:grid-cols-[1fr] fine:group-hover:grid-cols-[1fr] fine:group-active:grid-cols-[1fr]", Bf = "group-focus-visible:grid-cols-[0fr] group-data-[state=open]:grid-cols-[0fr] fine:group-hover:grid-cols-[0fr] fine:group-active:grid-cols-[0fr]", Kf = "group-focus-visible:opacity-100 group-data-[state=open]:opacity-100 fine:group-hover:opacity-100 fine:group-active:opacity-100", Hf = "group-hover:grid-cols-[1fr] group-focus-visible:grid-cols-[1fr] group-active:grid-cols-[1fr] group-data-[state=open]:grid-cols-[1fr]", _f = "group-hover:grid-cols-[0fr] group-focus-visible:grid-cols-[0fr] group-active:grid-cols-[0fr] group-data-[state=open]:grid-cols-[0fr]", jf = "group-hover:opacity-100 group-focus-visible:opacity-100 group-active:opacity-100 group-data-[state=open]:opacity-100";
function qf(t) {
  if (!Tt.isValidElement(t)) return String(t ?? "");
  const e = t.type, n = typeof e == "string" ? e : e.displayName || e.name || "icon", r = t.props;
  return `${n}|${r.className ?? ""}|${r.size ?? ""}`;
}
function fc({ icon: t, collapse: e = !1, iconWithLabel: n = !0, active: r = !1, gap: i = 6, reserve: o, roll: s = "up", coarseReveal: a = !1, children: l }) {
  const c = !!t, u = a && nt, f = u ? " delay-200" : "", d = u ? Hf : Ff, h = u ? _f : Bf, m = u ? jf : Kf, g = c && !n, b = !!e, v = r || !b, y = !g || b && !r, w = qf(t), [S, N] = ae({ sig: w, node: t }), [C, $] = ae(null);
  w !== S.sig && (N({ sig: w, node: t }), $(S.node)), de(() => {
    if (C == null) return;
    const k = window.setTimeout(() => $(null), 200);
    return () => window.clearTimeout(k);
  }, [C]);
  const E = C == null ? t : /* @__PURE__ */ I("span", { className: "relative inline-flex items-center justify-center overflow-hidden", children: [
    /* @__PURE__ */ p("span", { "aria-hidden": !0, className: `ui-icon-roll-out${s === "down" ? "-down" : ""} absolute inset-0 inline-flex items-center justify-center`, children: C }, `out:${S.sig}`),
    /* @__PURE__ */ p("span", { className: `ui-icon-roll-in${s === "down" ? "-down" : ""} inline-flex items-center justify-center`, children: t }, `in:${w}`)
  ] });
  return c ? /* @__PURE__ */ I(At, { children: [
    g ? /* @__PURE__ */ p("span", { "data-kit-icon": !0, className: `grid min-w-0 ${za}${f} ${y ? `grid-cols-[1fr] ${h}` : "grid-cols-[0fr]"}`, children: /* @__PURE__ */ p("span", { className: "inline-flex min-w-0 items-center overflow-hidden", children: E }) }) : /* @__PURE__ */ p("span", { "data-kit-icon": !0, className: "shrink-0 inline-flex items-center justify-center", children: E }),
    /* @__PURE__ */ p("span", { "data-kit-label": !0, className: `grid min-w-0 ${za}${f} ${v ? "grid-cols-[1fr]" : `grid-cols-[0fr] ${d}`}`, children: /* @__PURE__ */ p("span", { className: "min-w-0 overflow-hidden", children: /* @__PURE__ */ p(
      "span",
      {
        className: `flex min-w-0 items-center whitespace-nowrap transition-[opacity,padding-left] duration-100 group-hover:duration-150 motion-reduce:transition-none ${v ? "opacity-100" : `opacity-0 ${m}`} ${g ? `pl-[var(--kit-collapse-gap)] group-focus-visible:pl-0! group-data-[state=open]:pl-0! ${u ? "group-hover:pl-0! group-active:pl-0!" : "fine:group-hover:pl-0! fine:group-active:pl-0!"} ${v ? "pl-0!" : ""}` : ""}`,
        style: g ? { "--kit-collapse-gap": `${i}px` } : { paddingLeft: i },
        children: o ? /* @__PURE__ */ I("span", { className: "inline-grid min-w-0", children: [
          /* @__PURE__ */ p("span", { "aria-hidden": !0, className: "invisible col-start-1 row-start-1 whitespace-nowrap", children: o }),
          /* @__PURE__ */ p("span", { className: "col-start-1 row-start-1", children: l })
        ] }) : l
      }
    ) }) })
  ] }) : /* @__PURE__ */ p(At, { children: l });
}
const Tb = {
  light: { plain: "bg-zinc-950", blue: "bg-[var(--ui-tab-pill-accent)]", emerald: "bg-[var(--ui-tab-pill-accent)]" },
  dark: { plain: "bg-white", blue: "bg-[var(--ui-tab-pill-accent)]", emerald: "bg-[var(--ui-tab-pill-accent)]" }
};
function qt({
  variant: t = "subtle",
  theme: e,
  cloud: n,
  active: r = !1,
  activeTone: i = "neutral",
  iconOnly: o = !1,
  size: s = "default",
  revealOnHover: a = !1,
  keepLabelOnActive: l = !1,
  reserveLabel: c,
  iconRoll: u = "up",
  icon: f,
  collapse: d = !1,
  iconWithLabel: h = !0,
  touchReveal: m = !0,
  className: g = "",
  type: b = "button",
  children: v,
  onClick: y,
  onPointerDown: w,
  onPointerUp: S,
  onPointerCancel: N,
  disabled: C,
  ...$
}) {
  const E = rn(), k = e ?? (E == null ? void 0 : E.mode) ?? "light", T = n ?? Tf(E), A = ur({ px: 10, py: 6, fs: 12 }, { px: 14, py: 9, fs: 14 }), D = ur({ px: 12, py: 6, fs: 12 }, { px: 16, py: 9, fs: 14 }), Y = ur({ px: 12, py: 6, fs: 12 }, { px: 16, py: 10, fs: 14 }), V = "", W = "", _ = `${a ? "ui-reveal " : ""}ui-press inline-flex items-center font-semibold transition-colors cursor-pointer select-none whitespace-nowrap disabled:opacity-40 disabled:cursor-not-allowed`, Q = "rounded", B = "rounded-[var(--ui-radius-btn)]", te = {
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
  }, be = {
    active: "text-zinc-900",
    inactive: "text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800",
    open: "bg-zinc-800! text-white"
  }, R = {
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
  }, Le = { base: `${W} bg-[var(--ui-btn-solid-bg)] hover:bg-[var(--ui-btn-solid-hover-bg)] border border-[color:var(--ui-btn-solid-border)] hover:border-[color:var(--ui-btn-solid-hover-border)] text-[color:var(--ui-btn-solid-text)]`, open: "bg-[var(--ui-btn-solid-hover-bg)]!" }, Be = {
    light: {
      subtle: { base: `${V} text-zinc-600 hover:bg-[var(--ui-btn-hover-bg)]`, open: "bg-[var(--ui-btn-hover-bg)]! text-zinc-900" },
      /* The primary fill is the identity header step, mode-independent (the
         app header is always dark chrome). Read from the `data-identity-accent`
         block the button carries, so a neutral modal keeps its project CTA. */
      primary: { base: `${W} bg-[var(--ui-btn-primary-bg)] hover:bg-[var(--ui-btn-primary-hover-bg)] text-white`, open: "bg-[var(--ui-btn-primary-hover-bg)]!" },
      solid: Le,
      /* The outline is painted as an INSET SHADOW, not a border: the button
         keeps `subtle`'s exact box (same padding + height), so the two can sit
         side by side in a toolbar without a 2px step. */
      outline: {
        base: `${V} text-zinc-700 shadow-[inset_0_0_0_1px_var(--ui-border-strong)] hover:bg-[var(--ui-btn-hover-bg)] hover:text-zinc-900`,
        open: "bg-[var(--ui-btn-hover-bg)]! text-zinc-900"
      },
      "danger-ghost": { base: `${V} text-rose-600 hover:bg-rose-50`, open: "bg-rose-50!" }
    },
    dark: {
      subtle: { base: `${V} text-zinc-400 hover:text-zinc-200 hover:bg-[var(--ui-btn-hover-bg)]`, open: "bg-[var(--ui-btn-hover-bg)]! text-zinc-200" },
      primary: { base: `${W} bg-[var(--ui-btn-primary-bg)] hover:bg-[var(--ui-btn-primary-hover-bg)] text-white`, open: "bg-[var(--ui-btn-primary-hover-bg)]!" },
      solid: Le,
      outline: {
        base: `${V} text-zinc-300 shadow-[inset_0_0_0_1px_var(--ui-border-strong)] hover:bg-[var(--ui-btn-hover-bg)] hover:text-zinc-100`,
        open: "bg-[var(--ui-btn-hover-bg)]! text-zinc-100"
      },
      "danger-ghost": { base: `${V} text-red-400 hover:bg-rose-950/40`, open: "bg-rose-950/40!" }
    }
  }, Ce = $["data-state"] === "open", ue = Be[k][t], Z = t === "primary" || t === "solid" ? D : t.startsWith("tab") ? Y : A, ve = nt ? { padding: "8px 12px", fontSize: "14px", lineHeight: "20px", border: "1px solid transparent" } : { padding: "6px 8px", fontSize: "12px", lineHeight: "16px", border: "1px solid transparent" }, Re = ie(6, 8, Nt()), F = ie(28, 40, Nt()), G = T === "emerald" ? "emerald" : T ? "blue" : null, U = n === "emerald" ? "emerald" : n ? "blue" : (E == null ? void 0 : E.identityAccent) ?? "zinc", ye = "bg-[var(--ui-btn-active-bg)]! text-[color:var(--ui-btn-active-text)]!", xe = {
    info: "bg-blue-600! hover:bg-blue-500! text-white!",
    success: "bg-emerald-600! hover:bg-emerald-500! text-white!",
    warning: "bg-amber-500! hover:bg-amber-400! text-zinc-950!",
    danger: "bg-rose-600! hover:bg-rose-500! text-white!"
  };
  let ze;
  if (t === "tab") {
    const le = te[k];
    ze = `${Q} ${r ? G ? fe[G].active : le.active : G ? fe[G][k === "light" ? "inactiveLight" : "inactiveDark"] : le.inactive}`;
  } else if (t === "tab-header") {
    const le = G ? r ? R[G].active : R[G].inactive : r ? be.active : be.inactive;
    ze = `${Q} ${le} ${Ce ? G ? R[G].open : be.open : ""}`;
  } else
    ze = `${B} ${ue.base} ${Ce ? ue.open : ""}`, r && (ze = `${ze} ${i === "neutral" ? ye : xe[i]}`);
  const ke = !!f && !o, O = o ? { width: F, height: F, padding: 0, gap: 0 } : s === "minimal" ? { ...ve, gap: ke ? 0 : Re } : { ...Z, gap: ke ? 0 : Re }, we = qo(() => {
  }, C);
  return /* @__PURE__ */ p(
    "button",
    {
      type: b,
      "data-mode": k,
      "data-accent": E == null ? void 0 : E.accent,
      "data-surface": E == null ? void 0 : E.surface,
      "data-identity-accent": U,
      className: `${_} ${o ? "justify-center" : ""} ${ke ? "group" : ""} ${ze} ${g}`,
      "aria-pressed": r && !t.startsWith("tab") ? !0 : void 0,
      "data-active": r || void 0,
      style: O,
      disabled: C,
      onPointerDown: (le) => {
        we.onPointerDown(le), w == null || w(le);
      },
      onPointerUp: (le) => {
        we.onPointerUp(le), S == null || S(le);
      },
      onPointerCancel: (le) => {
        we.onPointerCancel(), N == null || N(le);
      },
      onClick: (le) => y == null ? void 0 : y(le),
      ...$,
      children: o ? v : /* @__PURE__ */ p(
        fc,
        {
          icon: f,
          collapse: d,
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
function Ro({
  checked: t,
  indeterminate: e = !1,
  disabled: n = !1,
  indicator: r = "box",
  size: i,
  className: o = ""
}) {
  const s = Nt(), a = i ?? ie(14, 18, s);
  return r === "check" ? /* @__PURE__ */ p(
    "span",
    {
      "data-selection-check": "check",
      className: `inline-flex shrink-0 items-center justify-center ${n ? "opacity-40" : ""} ${o}`,
      style: { width: a, height: a },
      "aria-hidden": !0,
      children: e ? /* @__PURE__ */ p(gd, { size: a, strokeWidth: 2.5, className: "text-[color:var(--ui-check-accent)]" }) : t ? /* @__PURE__ */ p(pr, { size: a, strokeWidth: 2.5, className: "text-[color:var(--ui-check-accent)]" }) : null
    }
  ) : /* @__PURE__ */ p(
    "span",
    {
      "data-selection-check": "box",
      className: `inline-flex shrink-0 items-center justify-center ${n ? "opacity-40" : ""} ${o}`,
      "aria-hidden": !0,
      children: /* @__PURE__ */ p(Us, { checked: t, indeterminate: e, size: a })
    }
  );
}
function hc({
  count: t,
  max: e,
  hiddenCount: n = 0,
  onClear: r,
  hero: i,
  clear: o = !0,
  theme: s,
  className: a = ""
}) {
  const l = Nt(), c = ie(10, 14, l), u = ie(6, 9, l), f = ie(11, 13, l), d = s === "light" ? "light" : "dark", h = s === "emerald" ? "emerald" : s === "blue" ? !0 : void 0, m = e !== void 0 ? `${t} of ${e} selected` : `${t} selected`;
  return /* @__PURE__ */ I(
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
        /* @__PURE__ */ I(
          "span",
          {
            "data-selection-count": !0,
            className: "min-w-0 flex-1 truncate tabular-nums text-[color:var(--ui-text-muted)]",
            style: { fontSize: f },
            children: [
              m,
              n > 0 && /* @__PURE__ */ I("span", { className: "text-[color:var(--ui-text-faint)]", children: [
                " · ",
                n,
                " hidden by filter"
              ] })
            ]
          }
        ),
        o && /* @__PURE__ */ p(
          qt,
          {
            variant: "subtle",
            size: "minimal",
            theme: d,
            cloud: h,
            onMouseDown: (g) => g.preventDefault(),
            onClick: r,
            disabled: t === 0,
            "data-selection-clear": !0,
            children: "Clear"
          }
        ),
        i && /* @__PURE__ */ p(
          qt,
          {
            variant: "primary",
            size: "minimal",
            theme: d,
            cloud: h,
            onMouseDown: (g) => g.preventDefault(),
            onClick: i.onClick,
            disabled: i.disabled ?? t === 0,
            "data-selection-hero": !0,
            children: i.label
          }
        )
      ]
    }
  );
}
function tn(t) {
  return !!t.isComposing || t.keyCode === 229;
}
function ns(t) {
  return typeof t.pointerId == "number" ? t.pointerId : 0;
}
function pc(t) {
  return t.pointerType !== "touch";
}
class Wf {
  constructor() {
    no(this, "coords", /* @__PURE__ */ new Map());
    no(this, "seed", null);
    no(this, "decisions", /* @__PURE__ */ new WeakMap());
  }
  /** Seed the baseline with the point of a deliberate trigger/context open. */
  seedAt(e) {
    this.seed = { x: e.x, y: e.y, pointerId: e.pointerId };
  }
  /** Record a pointerdown coordinate (a deliberate press, never a hover). */
  handleDown(e) {
    this.coords.set(ns(e), { x: e.clientX, y: e.clientY });
  }
  /** Forget a cancelled pointer's baseline. */
  handleCancel(e) {
    this.coords.delete(ns(e));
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
    if (!pc(e)) return !1;
    const n = ns(e), r = { x: e.clientX, y: e.clientY }, i = this.coords.get(n) ?? (this.seed && (this.seed.pointerId === void 0 || this.seed.pointerId === n) ? this.seed : void 0);
    if (this.coords.set(n, r), i) return i.x !== r.x || i.y !== r.y;
    const o = typeof e.movementX == "number" ? e.movementX : 0, s = typeof e.movementY == "number" ? e.movementY : 0;
    return o !== 0 || s !== 0;
  }
}
const ti = /* @__PURE__ */ new WeakMap(), Js = /* @__PURE__ */ new WeakMap();
function Vf(t) {
  const e = new Wf(), n = Js.get(t);
  n && e.seedAt(n);
  const r = (s) => {
    e.handleMove(s);
  }, i = (s) => {
    e.handleDown(s);
  }, o = (s) => {
    e.handleCancel(s);
  };
  return t.addEventListener("pointermove", r, { capture: !0, passive: !0 }), t.addEventListener("pointerdown", i, { capture: !0, passive: !0 }), t.addEventListener("pointercancel", o, { capture: !0, passive: !0 }), {
    refs: 1,
    guard: e,
    cleanup: () => {
      t.removeEventListener("pointermove", r, { capture: !0 }), t.removeEventListener("pointerdown", i, { capture: !0 }), t.removeEventListener("pointercancel", o, { capture: !0 });
    }
  };
}
function Yf(t) {
  const e = ti.get(t);
  if (e)
    return e.refs += 1, e;
  const n = Vf(t);
  return ti.set(t, n), n;
}
function Uf(t) {
  const e = ti.get(t);
  e && (e.refs -= 1, !(e.refs > 0) && (e.cleanup(), ti.delete(t), Js.delete(t)));
}
function mc(t, e) {
  if (!t) return;
  const n = {
    x: e.clientX,
    y: e.clientY,
    ...typeof e.pointerId == "number" ? { pointerId: e.pointerId } : {}
  };
  Js.set(t, n);
  const r = ti.get(t);
  r && r.guard.seedAt(n);
}
function _i(t, e) {
  de(() => {
    if (t)
      return Yf(t), () => Uf(t);
  }, [t]);
  const n = e == null ? void 0 : e.x, r = e == null ? void 0 : e.y;
  de(() => {
    !t || n === void 0 || r === void 0 || mc(t, { clientX: n, clientY: r });
  }, [t, n, r]);
}
function Wo(t) {
  const e = t, n = t.target, r = (n == null ? void 0 : n.ownerDocument) ?? (typeof document < "u" ? document : null);
  if (!r || !pc(e)) return !1;
  const i = ti.get(r);
  if (i) return i.guard.acceptsMove(t);
  const o = typeof e.movementX == "number" ? e.movementX : 0, s = typeof e.movementY == "number" ? e.movementY : 0;
  return o !== 0 || s !== 0;
}
function Jf(t) {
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
function Gf(t) {
  const e = Jf(t);
  if (!e) return !1;
  const r = e.getBoundingClientRect().top + e.clientTop, i = r + e.clientHeight, o = t.getBoundingClientRect();
  return o.top < r - 0.5 || o.bottom > i + 0.5;
}
function Gs(t) {
  var r;
  if (t.pointerType === "touch") return;
  const e = t.target, n = (r = e == null ? void 0 : e.closest) == null ? void 0 : r.call(e, '[role="menuitem"]');
  n && Gf(n) && t.preventDefault();
}
const Xs = jn("dark"), Zs = () => _n(Xs), Qs = jn({ "data-theme": "dark" }), Xf = () => _n(Qs);
function ea() {
  const t = Nt();
  return {
    padding: `${ie(8, 12, t)}px ${ie(12, 16, t)}px`,
    fontSize: `${ie(12, 14, t)}px`,
    lineHeight: `${ie(18, 22, t)}px`
  };
}
function Zf() {
  const t = Nt();
  return {
    paddingLeft: `${ie(12, 16, t) + ie(10, 14, t)}px`
  };
}
function gc() {
  const t = Nt();
  return {
    padding: `${ie(6, 9, t)}px ${ie(12, 16, t)}px ${ie(2, 3, t)}px`,
    fontSize: `${ie(10, 11, t)}px`,
    lineHeight: `${ie(14, 16, t)}px`
  };
}
const Qf = (t) => t ? "px-4 py-3 text-sm" : "px-3 py-2 text-xs", Oa = (t) => t ? "px-3 pt-3 pb-2" : "px-3 pt-2 pb-1", eh = (t) => t ? "text-xs" : "text-[10px]";
function ji(t) {
  const e = nt && Vl() > 0;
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
    headerPad: Oa(e),
    headerText: `${Oa(e)} font-semibold uppercase tracking-wider ${eh(e)} ui-label`,
    // Item padding
    itemPad: Qf(e),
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
function yc(t) {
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
const ta = jn({ chain: [], setChain: () => {
}, morph: !0, keyboardOpened: null, setKeyboardOpened: () => {
} }), qi = jn(null), na = () => _n(qi), vc = jn({ query: "", setQuery: () => {
} }), th = () => _n(vc), bc = jn(null), nh = () => _n(bc), rh = () => !0;
function Vo(t) {
  const e = M([]), [n, r] = ae(-1), [i, o] = ae(!1), [s, a] = ae(0), l = ne((m) => (e.current = [...e.current, m], a((g) => g + 1), () => {
    e.current = e.current.filter((g) => g !== m), a((g) => g + 1);
  }), []), c = M(-1), u = M(!1), f = ne((m, g) => {
    const b = g === "pointer";
    c.current === m && u.current === b || (c.current = m, u.current = b, r(m), o(b));
  }, []), d = ne(() => {
    u.current && (u.current = !1, c.current = -1, o(!1), r(-1));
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
    pointerDriven: i,
    register: l,
    setHighlighted: f,
    pointerLeave: d
  }), [n, i, s, l, f, d, t]);
}
function xc(t) {
  const e = na(), n = M(e);
  n.current = e;
  const r = M(null);
  de(() => {
    var c, u;
    const l = { label: t.label(), activate: t.activate, group: ((c = t.group) == null ? void 0 : c.trim()) || void 0, itemId: t.itemId };
    return r.current = l, (u = n.current) == null ? void 0 : u.register(l);
  }, []);
  const i = e && r.current ? e.items.indexOf(r.current) : -1, o = !!e && !t.disabled && i >= 0 && i === e.highlightedIndex;
  return { api: e, myIndex: i, highlighted: o, setPointer: (l) => {
    !t.disabled && e && l >= 0 && e.setHighlighted(l, "pointer");
  }, pointerMove: (l) => {
    !t.disabled && e && i >= 0 && Wo(l.nativeEvent) && e.setHighlighted(i, "pointer");
  } };
}
function ra(t, e, n, r) {
  const i = M(-1);
  i.current = e.highlightedIndex;
  const o = M(e);
  o.current = e;
  const s = M(t);
  s.current = t;
  const a = M(r);
  a.current = r;
  const l = M({ text: "", time: 0 }), c = M(!1);
  c.current || (c.current = !0, n.current = (u) => {
    var g, b, v, y, w, S;
    if (!s.current) return;
    const f = (g = a.current) == null ? void 0 : g.onSelectAll;
    if (f && (u.metaKey || u.ctrlKey) && u.key.toLowerCase() === "a") {
      u.preventDefault(), u.stopImmediatePropagation(), f();
      return;
    }
    const d = u.target;
    if (!!d && !!d.closest("input, textarea, [contenteditable]") && (u.key.length === 1 || u.key === "Enter" || u.key === "Escape")) {
      const N = (v = (b = a.current) == null ? void 0 : b.onFieldKey) == null ? void 0 : v.call(b, u);
      (!!((y = a.current) != null && y.onFieldKey) || o.current.items.length > 0) && (u.stopImmediatePropagation(), N && u.preventDefault());
      return;
    }
    const m = o.current.items;
    if (m.length !== 0) {
      if (u.key === "ArrowDown" || u.key === "ArrowUp") {
        u.preventDefault(), u.stopImmediatePropagation();
        const N = u.key === "ArrowDown" ? 1 : -1, C = (i.current + N + m.length) % m.length;
        o.current.setHighlighted(C, "keyboard");
      } else if (u.key === "ArrowRight") {
        u.preventDefault(), u.stopImmediatePropagation();
        const N = i.current;
        N >= 0 && N < m.length && m[N].submenu && m[N].activate();
      } else if (u.key === "ArrowLeft")
        u.preventDefault(), u.stopImmediatePropagation(), (S = (w = a.current) == null ? void 0 : w.onCloseSub) == null || S.call(w);
      else if (u.key === "Enter" || u.key === " ") {
        u.preventDefault(), u.stopImmediatePropagation();
        const N = i.current;
        N >= 0 && N < m.length && m[N].activate();
      } else if (u.key.length === 1 && !u.ctrlKey && !u.metaKey && !u.altKey) {
        u.preventDefault(), u.stopImmediatePropagation();
        const N = Date.now(), C = (N - l.current.time > 500 ? "" : l.current.text) + u.key.toLowerCase();
        if (l.current = { text: C, time: N }, !C) return;
        const $ = i.current + 1;
        for (let E = 0; E < m.length; E++) {
          const k = ($ + E) % m.length;
          if (m[k].label.toLowerCase().startsWith(C)) {
            o.current.setHighlighted(k, "keyboard");
            return;
          }
        }
      }
    }
  });
}
function ia(t, e, n, r, i, o, s) {
  const a = M(e);
  a.current = e;
  const l = M(t);
  l.current = t;
  const c = M(i);
  c.current = i;
  const u = M(s == null ? void 0 : s.ignoreFields);
  u.current = s == null ? void 0 : s.ignoreFields;
  const f = M(s == null ? void 0 : s.selectAll);
  f.current = s == null ? void 0 : s.selectAll;
  const d = M(!1);
  d.current || (d.current = !0, o.current = (h) => {
    if (!l.current || c.current) return;
    const m = r.current;
    if (m && m.contains(h.target)) return;
    if (f.current && (h.metaKey || h.ctrlKey) && h.key.toLowerCase() === "a") {
      h.preventDefault(), h.stopImmediatePropagation(), n.current(h);
      return;
    }
    if (u.current) {
      const b = h.target;
      if (b && b.closest("input, textarea, [contenteditable]")) return;
    }
    a.current.items.length === 0 || !(h.key === "ArrowDown" || h.key === "ArrowUp" || h.key === "ArrowLeft" || h.key === "ArrowRight" || h.key === "Enter" || h.key === " " || h.key.length === 1 && !h.ctrlKey && !h.metaKey && !h.altKey) || (h.preventDefault(), h.stopImmediatePropagation(), n.current(h));
  });
}
function oa(t, e) {
  const n = M(t);
  n.current = t;
  const r = M(!1);
  r.current || (r.current = !0, e.current = (i) => {
    if (!n.current) return;
    const o = i.currentTarget, s = o.querySelector("[data-menu-items]") ?? o;
    s.scrollHeight > s.clientHeight && (i.preventDefault(), s.scrollTop += i.deltaY);
  });
}
function io({ edge: t, show: e }) {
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
function Wi({
  open: t,
  onClose: e,
  onOpenChange: n,
  trigger: r,
  align: i = "left",
  width: o,
  theme: s,
  children: a,
  morph: l = !0,
  contentClassName: c,
  maxMenuHeight: u,
  initialHighlightIndex: f,
  searchable: d = !1,
  searchPlaceholder: h,
  searchIcon: m,
  searchFilter: g,
  searchValue: b,
  onSearchValueChange: v,
  multiple: y
}) {
  const w = rn(), S = oc(s, w), N = S.theme, [C, $] = ae([]), [E, k] = ae(null), T = Dr(), A = Oi();
  _i(A);
  const D = M(null), Y = M(null), V = M(t);
  V.current = t;
  const [W, _] = ae(t), [Q, B] = ae(""), te = d && b !== void 0, fe = te ? b : Q, be = te ? v ?? (() => {
  }) : B, R = M(b ?? "");
  de(() => {
    t || (R.current = b ?? "");
  }, [t, b]);
  const Le = te && fe === R.current ? "" : fe, Be = fr(), Ce = M(null), ue = Nt(), Z = {
    padding: `${ie(8, 12, ue)}px ${ie(12, 16, ue)}px`,
    fontSize: `${ie(12, 14, ue)}px`
  }, [ve, Re] = ae(0), F = d && !te;
  de(() => {
    var et;
    if (!F || !t) return;
    const q = (et = Y.current) == null ? void 0 : et.querySelector("[data-menu-items]");
    if (!q) return;
    const J = () => Re(q.offsetWidth - q.clientWidth);
    J();
    const Ee = new ResizeObserver(J);
    return Ee.observe(q), () => Ee.disconnect();
  }, [t, F, fe]);
  const G = je(() => {
    if (!d) return;
    const q = Le.trim().toLowerCase();
    return q ? (J) => {
      var Ee;
      return g ? g(q, J.label, J.group) : J.label.toLowerCase().includes(q) || (((Ee = J.group) == null ? void 0 : Ee.toLowerCase().includes(q)) ?? !1);
    } : rh;
  }, [Le, d, g]), U = Vo(G), ye = d && Le.trim() !== "" && U.items.length === 0, xe = !!y, ze = F || xe, ke = U.allItems.map((q) => q.itemId).filter((q) => !!q), O = U.items.map((q) => q.itemId).filter((q) => !!q), we = lc({
    mode: "draft",
    selectedIds: (y == null ? void 0 : y.selectedIds) ?? uc,
    itemIds: ke,
    visibleIds: O,
    max: y == null ? void 0 : y.max,
    disabledIds: y == null ? void 0 : y.disabledIds,
    indicator: y == null ? void 0 : y.indicator,
    onCommit: y == null ? void 0 : y.onCommit
  }), le = M(we.reset);
  le.current = we.reset;
  const Ie = typeof (y == null ? void 0 : y.commitLabel) == "function" ? y.commitLabel(we.count) : (y == null ? void 0 : y.commitLabel) ?? `Select ${we.count}`;
  de(() => {
    if (t)
      return _(!0), te || B(""), U.setHighlighted(f ?? -1, "keyboard"), le.current(), rc(() => {
        n == null || n(!1), e == null || e();
      });
    $([]);
  }, [t, f, n, e]), de(() => {
    if (!t || !A) return;
    const q = (J) => {
      if (J.pointerType !== "touch") return;
      const Ee = J.target;
      Ee && (Y.current && Y.current.contains(Ee) || D.current && D.current.contains(Ee) || Ee instanceof Element && Ee.closest('[role="menu"], [data-radix-menu-content], [data-radix-popper-content-wrapper]') || (n == null || n(!1), e == null || e()));
    };
    return A.addEventListener("pointerdown", q, { capture: !0 }), () => A.removeEventListener("pointerdown", q, { capture: !0 });
  }, [t, A, n, e]);
  const j = ne(() => {
    const q = D.current;
    if (!q) return null;
    const J = q.getBoundingClientRect();
    return { left: J.left, top: J.top, width: J.width, height: J.height };
  }, []), re = Ki({
    visible: t,
    morph: l,
    anchor: j,
    onClosed: () => _(!1)
  }), he = M(() => {
  }), ce = M(() => {
  }), se = M(() => {
  }), Se = ne((q) => {
    if (q.key === "Enter") {
      if (tn(q)) return !0;
      const J = U.highlightedIndex, Ee = U.items[J >= 0 ? J : 0];
      return Ee == null || Ee.activate(), !0;
    }
    return q.key === "Escape" ? (n == null || n(!1), e == null || e(), !0) : !1;
  }, [U, n, e]);
  ra(t && C.length === 0, U, he, {
    onFieldKey: Se,
    onSelectAll: xe ? () => we.setAll(!0) : void 0
  }), oa(t, ce), ia(t, U, he, Y, C.length > 0, se, {
    ignoreFields: te,
    selectAll: xe
  });
  const ot = M(null), ht = ne((q) => {
    var J;
    if (q) {
      q.addEventListener("keydown", he.current, { capture: !0 }), q.addEventListener("wheel", ce.current, { passive: !1 });
      const Ee = q.ownerDocument;
      ot.current = Ee, Ee.addEventListener("keydown", se.current, { capture: !0 }), He(!0);
    } else
      (J = ot.current) == null || J.removeEventListener("keydown", se.current, { capture: !0 }), ot.current = null, He(!1);
    Y.current = q, re(q);
  }, [re]), [qe, H] = ae({ top: 0, left: 0, maxH: Sf, side: "bottom", ready: !1 }), [pe, _e] = ae(0), [Fe, He] = ae(!1);
  de(() => {
    t && D.current && _e(D.current.getBoundingClientRect().width);
  }, [t]), qs({
    anchorRef: D,
    panelRef: Y,
    open: t && Fe,
    maxHeight: u,
    onPosition: H
  });
  const [Jt, wt] = ae({ top: !1, bottom: !1 });
  de(() => {
    if (!t || !Fe) {
      wt((We) => We.top || We.bottom ? { top: !1, bottom: !1 } : We);
      return;
    }
    const q = Y.current;
    if (!q) return;
    const J = ze ? q.querySelector("[data-menu-items]") : q;
    if (!J) return;
    const Ee = (We, mt) => {
      wt((zt) => zt.top === We && zt.bottom === mt ? zt : { top: We, bottom: mt });
    }, et = () => {
      Ee(
        J.scrollTop > 1,
        J.scrollTop + J.clientHeight < J.scrollHeight - 1
      );
    };
    et(), J.addEventListener("scroll", et, { passive: !0 });
    const dt = typeof ResizeObserver < "u" ? new ResizeObserver(et) : null;
    dt == null || dt.observe(J);
    const Ct = typeof MutationObserver < "u" ? new MutationObserver(et) : null;
    Ct == null || Ct.observe(J, { childList: !0, subtree: !0, attributes: !0, attributeFilter: ["style", "hidden"] });
    const Ye = J.ownerDocument.defaultView;
    return Ye == null || Ye.addEventListener("resize", et), () => {
      J.removeEventListener("scroll", et), dt == null || dt.disconnect(), Ct == null || Ct.disconnect(), Ye == null || Ye.removeEventListener("resize", et);
    };
  }, [t, Fe, ze, qe.maxH, qe.ready, qe.top, qe.left, Q]), de(() => {
    var q;
    if (qe.ready && t) {
      if (d) {
        (q = Ce.current ?? D.current) == null || q.focus();
        return;
      }
      const J = Y.current;
      J && J.ownerDocument.activeElement !== J && !J.contains(J.ownerDocument.activeElement) && J.focus();
    }
  }, [qe.ready, t, d]), de(() => {
    if (!t || !d) return;
    if (U.items.length === 0) {
      U.highlightedIndex !== -1 && U.setHighlighted(-1, "keyboard");
      return;
    }
    const q = U.highlightedIndex;
    (q < 0 || q >= U.items.length) && U.setHighlighted(0, "keyboard");
  }, [t, fe, d, U.items.length]), it(() => {
    var J;
    if (!t || U.highlightedIndex < 0 || U.pointerDriven) return;
    const q = (J = Y.current) == null ? void 0 : J.querySelector(`[data-ei="${U.highlightedIndex}"]`);
    er(q, "nearest");
  }, [t, U.highlightedIndex, U.pointerDriven]);
  const on = ne((q) => {
    if (!(!q && !V.current)) {
      if (!q && Pt.current) {
        if (te) return;
        rt.current = !0;
      }
      n ? n(q) : q || e == null || e();
    }
  }, [n, e]), Lt = M(W);
  Lt.current = W;
  const Pt = M(!1), rt = M(!1), Kt = ne(() => {
    if (!V.current && Lt.current) {
      if (rt.current) {
        rt.current = !1, Pt.current = !1;
        return;
      }
      n == null || n(!0);
    }
  }, [n]), Qe = Tt.isValidElement(r) ? r : null, Ot = M(!1), kn = ne(() => {
    const q = D.current;
    q && (Ot.current = !0, q.focus(), setTimeout(() => {
      Ot.current = !1;
    }, 0));
  }, []), pt = Qe ? Tt.cloneElement(Qe, {
    ref: (q) => {
      D.current = q;
      const J = Qe.props.ref;
      typeof J == "function" ? J(q) : J && (J.current = q);
    },
    /* Radix's trigger primitive merges `type="button"` onto the child; a
       text field trigger-as-search must stay a text field. */
    ...te ? { type: Qe.props.type ?? "text" } : {},
    ...te ? {
      /* A text field that opens a list IS a combobox, and the highlighted
         row must be announced — the field is outside the popup, so the
         only link screen readers get is `aria-activedescendant`. */
      role: "combobox",
      "aria-autocomplete": "list",
      "aria-controls": t ? `${Be}-content` : void 0,
      "aria-activedescendant": t && U.highlightedIndex >= 0 ? `${Be}-opt-${U.highlightedIndex}` : void 0
    } : {},
    onPointerDownCapture: (q) => {
      var J, Ee;
      (Ee = (J = Qe.props).onPointerDownCapture) == null || Ee.call(J, q), Pt.current = !0, rt.current = !1, setTimeout(() => {
        Pt.current = !1;
      }, 0);
    },
    onPointerDown: (q) => {
      var J, Ee, et;
      if ((Ee = (J = Qe.props).onPointerDown) == null || Ee.call(J, q), mc(((et = q.currentTarget) == null ? void 0 : et.ownerDocument) ?? A, q), te) {
        q.preventDefault();
        const dt = V.current;
        dt || n == null || n(!0);
        const Ct = D.current;
        Ct == null || Ct.focus(), !dt && Ct instanceof HTMLInputElement && Ct.select();
      } else !V.current && Lt.current && !rt.current && (n == null || n(!0));
    },
    /* Space is a printable search character, but Radix treats it as the
       trigger's open/close key. Keep it in the field. */
    onKeyDownCapture: (q) => {
      var J, Ee;
      (Ee = (J = Qe.props).onKeyDownCapture) == null || Ee.call(J, q), te && q.key === " " && q.stopPropagation();
    },
    onClick: (q) => {
      var J, Ee;
      (Ee = (J = Qe.props).onClick) == null || Ee.call(J, q), Kt();
    },
    /* A kit-driven focus restore is not a user focus (see above). */
    onFocus: (q) => {
      var J, Ee;
      if (Ot.current) {
        Ot.current = !1;
        return;
      }
      (Ee = (J = Qe.props).onFocus) == null || Ee.call(J, q);
    },
    /* Focus leaving the field ends the search session: Tab (or any focus
       move that does not land in the panel) must close the list, not leave
       an orphan panel floating with the keyboard elsewhere. The panel's
       own focused row is legitimate — keep it open for the pending click. */
    onBlur: (q) => {
      var Ee, et, dt, Ct;
      if ((et = (Ee = Qe.props).onBlur) == null || et.call(Ee, q), !te || !V.current) return;
      const J = q.relatedTarget;
      J && ((dt = Y.current) != null && dt.contains(J) || (Ct = D.current) != null && Ct.contains(J)) || setTimeout(() => {
        var mt;
        const Ye = D.current;
        if (!Ye || !V.current) return;
        const We = Ye.ownerDocument.activeElement;
        We && (Ye.contains(We) || (mt = Y.current) != null && mt.contains(We)) || (n == null || n(!1), e == null || e());
      }, 0);
    },
    /* Combobox mode (externalSearch): the trigger field IS the search box,
       so it also drives the menu's keyboard — arrows move the single
       highlight and Enter activates the highlighted (or first visible)
       row. Filtering itself follows the VALUE (see filterQuery), so no
       input method is special-cased here. */
    onKeyDown: (q) => {
      var J, Ee;
      if ((Ee = (J = Qe.props).onKeyDown) == null || Ee.call(J, q), !(!te || !V.current)) {
        if (q.key === "ArrowDown" || q.key === "ArrowUp") {
          q.preventDefault();
          const et = U.items;
          if (et.length === 0) return;
          const dt = q.key === "ArrowDown" ? 1 : -1, Ct = (U.highlightedIndex + dt + et.length) % et.length;
          U.setHighlighted(Ct, "keyboard");
        } else if (q.key === "Enter") {
          if (q.preventDefault(), tn(q)) return;
          const et = U.highlightedIndex, dt = U.items[et >= 0 ? et : 0];
          dt == null || dt.activate();
        }
      }
    }
  }) : r, Gt = /* @__PURE__ */ I("div", { "data-menu-search-empty": !0, className: "px-3 py-3 text-center", children: [
    /* @__PURE__ */ I("div", { className: "text-xs font-medium text-[color:var(--ui-text-muted)]", children: [
      "No matches for “",
      Le.trim(),
      "”"
    ] }),
    /* @__PURE__ */ p("div", { className: "mt-0.5 text-[10px] text-[color:var(--ui-text-faint)]", children: "Try a different search." })
  ] }), Xt = `ui-menu rounded-lg shadow-xl z-[200] p-1 flex flex-col select-none max-h-[calc(100dvh-16px)] min-w-0 ${ze ? "overflow-hidden" : "overflow-y-auto scrollbar-custom"}`;
  return de(() => {
    if (!t || !Fe) return;
    const q = Y.current;
    if (!q) return;
    const J = q.querySelector("[data-menu-items]") ?? q;
    return Ys(J);
  }, [t, Fe, ze]), /* @__PURE__ */ I(kt.Root, { open: t || W, onOpenChange: on, modal: !1, children: [
    /* @__PURE__ */ p(kt.Trigger, { asChild: !0, children: pt }),
    /* @__PURE__ */ p(kt.Portal, { container: T ?? void 0, children: /* @__PURE__ */ p(Xs.Provider, { value: N, children: /* @__PURE__ */ p(Qs.Provider, { value: S.attrs, children: /* @__PURE__ */ p(ta.Provider, { value: { chain: C, setChain: $, morph: l, keyboardOpened: E, setKeyboardOpened: k }, children: /* @__PURE__ */ p(qi.Provider, { value: U, children: /* @__PURE__ */ p(vc.Provider, { value: { query: fe, setQuery: be }, children: /* @__PURE__ */ p(cc.Provider, { value: xe ? we : null, children: /* @__PURE__ */ p(bc.Provider, { value: Be, children: /* @__PURE__ */ I(
      kt.Content,
      {
        id: `${Be}-content`,
        ref: ht,
        onPointerMoveCapture: Gs,
        tabIndex: te ? void 0 : -1,
        ...S.attrs,
        "data-ui-fixed": !0,
        className: `${Xt} ${o || ""} ${c || ""}`,
        style: {
          touchAction: "manipulation",
          position: "fixed",
          left: qe.left,
          top: qe.top,
          /* No width class: the menu sizes to its CONTENT (text must
             never clip) but never narrower than the trigger — the
             min-width floor keeps the trigger-matched look. */
          minWidth: o ? void 0 : pe || void 0,
          maxHeight: qe.maxH,
          visibility: qe.ready ? "visible" : "hidden"
        },
        onPointerLeave: U.pointerLeave,
        onPointerDownOutside: (q) => {
          const J = q.target;
          J != null && J.closest('[role="menu"], [data-radix-menu-content]') && q.preventDefault(), J && D.current && D.current.contains(J) && q.preventDefault();
        },
        onInteractOutside: (q) => {
          q.type === "dismissableLayer.focusOutside" && C.length > 0 && q.preventDefault();
        },
        onFocusCapture: te ? (q) => {
          q.target === q.currentTarget && (q.stopPropagation(), kn());
        } : void 0,
        onFocusOutside: te ? (q) => {
          var Ee;
          const J = q.target;
          J && (J === D.current || (Ee = D.current) != null && Ee.contains(J)) && q.preventDefault();
        } : void 0,
        onCloseAutoFocus: te ? (q) => {
          q.preventDefault(), kn();
        } : void 0,
        children: [
          F && /* @__PURE__ */ p("div", { className: "shrink-0 px-0 pt-1 pb-1", style: { paddingRight: ve }, children: /* @__PURE__ */ I("div", { "data-menu-search": !0, className: "ui-item ui-item-highlighted flex items-center gap-2 rounded", style: Z, children: [
            m !== null && /* @__PURE__ */ p("span", { "data-menu-search-icon": !0, className: "ui-icon w-3.5 h-3.5 shrink-0 flex items-center justify-center [&>svg]:w-full [&>svg]:h-full", children: m === void 0 ? /* @__PURE__ */ p(Ni, {}) : m }),
            /* @__PURE__ */ p(
              "input",
              {
                ref: Ce,
                value: fe,
                onChange: (q) => be(q.target.value),
                placeholder: h ?? "Search…",
                className: "flex-1 min-w-0 bg-transparent outline-none text-current placeholder:text-current placeholder:opacity-50 cursor-text ui-touch-editable"
              }
            ),
            fe ? /* @__PURE__ */ p(
              "button",
              {
                type: "button",
                tabIndex: -1,
                "aria-label": "Clear search",
                className: "shrink-0 ui-icon-btn rounded flex items-center justify-center p-1 -m-1",
                onPointerDown: (q) => q.stopPropagation(),
                onClick: () => {
                  var q;
                  be(""), (q = Ce.current) == null || q.focus();
                },
                children: /* @__PURE__ */ p($r, { className: "w-3.5 h-3.5" })
              }
            ) : /* @__PURE__ */ p("span", { className: "w-3.5 h-3.5 shrink-0" })
          ] }) }),
          ze ? /* @__PURE__ */ I("div", { "data-menu-items": !0, className: "flex-1 min-h-0 overflow-y-auto scrollbar-custom flex flex-col", children: [
            /* @__PURE__ */ p(io, { edge: "top", show: Jt.top }),
            a,
            ye && Gt,
            /* @__PURE__ */ p(io, { edge: "bottom", show: Jt.bottom })
          ] }) : /* @__PURE__ */ I(At, { children: [
            /* @__PURE__ */ p(io, { edge: "top", show: Jt.top }),
            a,
            ye && Gt,
            /* @__PURE__ */ p(io, { edge: "bottom", show: Jt.bottom })
          ] }),
          xe && (y == null ? void 0 : y.footer) !== !1 && /* @__PURE__ */ p(
            hc,
            {
              count: we.count,
              max: y == null ? void 0 : y.max,
              hiddenCount: (y == null ? void 0 : y.hiddenNote) === !1 ? 0 : we.hiddenCount,
              clear: (y == null ? void 0 : y.clear) !== !1,
              theme: N,
              onClear: we.clear,
              hero: {
                label: Ie,
                onClick: () => {
                  we.commit(), on(!1);
                },
                disabled: we.count === 0
              }
            }
          )
        ]
      }
    ) }) }) }) }) }) }) }) })
  ] });
}
function ih({
  item: t,
  isActive: e,
  itemSize: n,
  itemRender: r,
  closeOnSelect: i,
  onSelect: o,
  d: s
}) {
  const a = qo(() => o(t.id));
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
          i || l.preventDefault();
          return;
        }
        i || l.preventDefault(), o(t.id);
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
function oh({
  open: t,
  onClose: e,
  items: n,
  activeId: r,
  onSelect: i,
  onRename: o,
  onDuplicate: s,
  onDelete: a,
  onCreate: l,
  onImport: c,
  onExport: u,
  onReset: f,
  onTrash: d,
  closeOnSelect: h,
  readOnly: m = !1,
  theme: g,
  align: b,
  label: v,
  header: y,
  itemLabel: w,
  trigger: S,
  minItems: N = 1,
  itemRender: C,
  morph: $ = !0,
  contentClassName: E
}) {
  const k = ji(), T = ea(), [A, D] = ae(null), [Y, V] = ae(""), [W, _] = ae(null), Q = M(Y);
  Q.current = Y;
  const B = M(null), te = M(null), [fe, be] = ae(null), R = ne((F) => {
    te.current = F, be(F);
  }, []), Le = sc({
    open: t,
    scroller: () => te.current,
    row: () => {
      var F;
      return ((F = te.current) == null ? void 0 : F.querySelector('[data-active="1"]')) ?? null;
    }
  });
  de(() => {
    if (!t) return;
    const F = (U) => {
      var le, Ie;
      const ye = U.target;
      if (ye && ye.closest("input, textarea, [contenteditable]")) {
        if (A && ye === B.current)
          if (U.key === "Enter") {
            if (U.preventDefault(), U.stopImmediatePropagation(), tn(U)) return;
            Ce();
          } else U.key === "Escape" && (U.preventDefault(), U.stopImmediatePropagation(), ue());
        return;
      }
      const xe = (le = te.current) == null ? void 0 : le.closest(".ui-menu");
      if (!xe || !xe.contains(U.target)) return;
      const ze = xe.ownerDocument, ke = [...xe.querySelectorAll('[data-im-row] > [role="menuitem"]:first-child')], O = [...xe.querySelectorAll(':scope > div:last-child > [role="menuitem"]')], we = [...ke, ...O];
      if (U.key === "ArrowDown" || U.key === "ArrowUp") {
        U.preventDefault(), U.stopImmediatePropagation();
        const j = ze.activeElement;
        let re = j ? we.indexOf(j) : -1;
        if (re < 0 && j) {
          const Se = j.closest("[data-im-row]"), ot = Se == null ? void 0 : Se.querySelector('[role="menuitem"]:first-child');
          ot && (re = ke.indexOf(ot));
        }
        const he = U.key === "ArrowDown" ? 1 : -1, ce = re < 0 ? he === 1 ? 0 : we.length - 1 : (re + he + we.length) % we.length, se = we[ce];
        se == null || se.focus({ preventScroll: !0 }), er((se == null ? void 0 : se.closest("[data-im-row]")) ?? se, "nearest", te.current);
        return;
      }
      if (U.key === "ArrowLeft" || U.key === "ArrowRight") {
        const j = ze.activeElement, re = j == null ? void 0 : j.closest("[data-im-row]");
        if (!re) return;
        U.preventDefault(), U.stopImmediatePropagation();
        const he = [...re.querySelectorAll('[role="menuitem"]')].slice(1);
        if (he.length === 0) return;
        const ce = j && re.contains(j) ? he.indexOf(j) : -1, se = U.key === "ArrowRight" ? 1 : -1, Se = ce < 0 ? 0 : (ce + se + he.length) % he.length;
        (Ie = he[Se]) == null || Ie.focus({ preventScroll: !0 });
        return;
      }
    }, G = (fe == null ? void 0 : fe.ownerDocument) ?? null;
    return G == null || G.addEventListener("keydown", F, { capture: !0 }), () => G == null ? void 0 : G.removeEventListener("keydown", F, { capture: !0 });
  }, [t, A, fe]), de(() => {
    if (!A) return;
    const F = n.find((xe) => xe.id === A);
    F && !Y && V(F.name);
    const G = requestAnimationFrame(() => {
      const xe = B.current;
      xe && (xe.focus(), xe.select());
    });
    let U = 0;
    const ye = window.setInterval(() => {
      const xe = B.current;
      if (U++, !xe || U > 12) {
        clearInterval(ye);
        return;
      }
      xe.ownerDocument.activeElement !== xe && (xe.focus(), xe.select());
    }, 50);
    return () => {
      cancelAnimationFrame(G), clearInterval(ye);
    };
  }, [A]), de(() => {
    if (A) {
      const F = n.find((G) => G.id === A);
      F && !Y && V(F.name);
    }
  }, [A, n]);
  const Be = (F, G) => {
    _(null), D(F), V(G);
  }, Ce = () => {
    if (!A) return;
    const F = Q.current.trim(), G = n.some((ye) => ye.id === A);
    if (!F) {
      if (!G) {
        const ye = o(A, F);
        if (typeof ye == "string" && ye) {
          _(ye);
          return;
        }
      }
      D(null), V(""), _(null);
      return;
    }
    const U = o(A, F);
    if (typeof U == "string" && U) {
      _(U);
      return;
    }
    _(null), D(null), V("");
  }, ue = () => {
    D(null), V(""), _(null);
  }, Z = w || y.replace(/S$/, "").replace(/s$/, ""), Re = !!A && !n.some((F) => F.id === A) && A ? [...n, { id: A, name: "" }] : n;
  return /* @__PURE__ */ I(Wi, { open: t, onOpenChange: (F) => {
    if (F)
      D(null), V(""), _(null);
    else {
      const G = !!A && n.some((U) => U.id === A);
      A && G && Y.trim() && o(A, Y.trim()), D(null), V(""), _(null);
    }
    (!F || !m) && e(F);
  }, width: "w-80", theme: g, align: b, trigger: S, morph: $, contentClassName: E, children: [
    /* @__PURE__ */ p("div", { className: `shrink-0 ${k.headerText}`, children: y }),
    /* @__PURE__ */ p("div", { ref: R, "data-im-list": !0, onPointerEnter: Le.engage, onPointerDown: Le.engage, className: "flex-1 min-h-0 overflow-y-auto scrollbar-custom flex flex-col", children: Re.map((F) => {
      const G = F.id === r, U = A === F.id, ye = U && !n.some((ke) => ke.id === F.id), xe = F.name.trim() || (ye ? `new ${Z}` : "item"), ze = !!F.builtin;
      return /* @__PURE__ */ I(Tt.Fragment, { children: [
        /* @__PURE__ */ p("div", { "data-im-row": F.id, "data-active": G ? "1" : void 0, className: `scroll-my-4 flex items-center gap-1 rounded ${G || U ? k.rowActiveBg : k.rowHoverBg} ${A && !U ? "opacity-40 pointer-events-none" : ""}`, children: U ? /* @__PURE__ */ I(At, { children: [
          /* @__PURE__ */ p("div", { className: "flex-1 min-w-0 flex items-center", children: /* @__PURE__ */ p(
            "input",
            {
              ref: B,
              autoFocus: !0,
              value: Y,
              "aria-label": ye ? `Name new ${Z}` : `Rename ${xe}`,
              onChange: (ke) => {
                V(ke.target.value), W && _(null);
              },
              onKeyDown: (ke) => {
                if (ke.key === "Enter") {
                  if (ke.preventDefault(), ke.stopPropagation(), tn(ke)) return;
                  Ce();
                }
                ke.key === "Escape" && (ke.preventDefault(), ke.stopPropagation(), ue());
              },
              className: "w-full outline-none bg-transparent placeholder:text-current placeholder:opacity-50 ui-touch-editable",
              style: nt ? { ...T, fontSize: "max(16px, 1rem)" } : T
            }
          ) }),
          /* @__PURE__ */ p(
            kt.Item,
            {
              "aria-label": ye ? `Create ${Z}` : `Confirm rename ${xe}`,
              title: ye ? `Create ${Z}` : `Confirm rename ${xe}`,
              className: `shrink-0 ${k.btnSize} rounded flex items-center justify-center outline-none cursor-pointer ${k.editConfirm}`,
              onSelect: (ke) => {
                ke.preventDefault(), Ce();
              },
              onTouchStart: () => {
              },
              children: /* @__PURE__ */ p(pr, { className: k.btnIcon, "aria-hidden": !0 })
            }
          ),
          /* @__PURE__ */ p(
            kt.Item,
            {
              "aria-label": ye ? `Cancel new ${Z}` : `Cancel rename ${xe}`,
              title: ye ? `Cancel new ${Z}` : `Cancel rename ${xe}`,
              className: `shrink-0 ${k.btnSize} rounded flex items-center justify-center outline-none cursor-pointer mr-1 ${k.editCancel}`,
              onSelect: (ke) => {
                ke.preventDefault(), ue();
              },
              onTouchStart: () => {
              },
              children: /* @__PURE__ */ p($r, { className: k.btnIcon, "aria-hidden": !0 })
            }
          )
        ] }) : /* @__PURE__ */ I(At, { children: [
          /* @__PURE__ */ p(
            ih,
            {
              item: F,
              isActive: G,
              itemSize: T,
              itemRender: C,
              closeOnSelect: h,
              onSelect: i,
              d: k
            }
          ),
          !ze && /* @__PURE__ */ I(At, { children: [
            /* @__PURE__ */ p(
              kt.Item,
              {
                "aria-label": `Rename ${xe}`,
                title: `Rename ${xe}`,
                className: `shrink-0 ${k.btnSize} rounded flex items-center justify-center outline-none cursor-pointer ${G ? k.btnActive : k.btnBase}`,
                onSelect: (ke) => {
                  ke.preventDefault(), Be(F.id, F.name);
                },
                onTouchStart: () => {
                },
                disabled: m,
                children: /* @__PURE__ */ p(yd, { className: k.btnIcon, "aria-hidden": !0 })
              }
            ),
            s && /* @__PURE__ */ p(
              kt.Item,
              {
                "aria-label": `Duplicate ${xe}`,
                title: `Duplicate ${xe}`,
                className: `shrink-0 ${k.btnSize} rounded flex items-center justify-center outline-none cursor-pointer ${G ? k.btnActive : k.btnBase}`,
                onSelect: (ke) => {
                  ke.preventDefault();
                  const O = s(F.id);
                  O && Be(O, `${F.name} Copy`);
                },
                onTouchStart: () => {
                },
                disabled: m,
                children: /* @__PURE__ */ p(Fl, { className: k.btnIcon, "aria-hidden": !0 })
              }
            ),
            /* @__PURE__ */ p(
              kt.Item,
              {
                "aria-label": `Delete ${xe}`,
                title: `Delete ${xe}`,
                className: `shrink-0 ${k.btnSize} rounded flex items-center justify-center outline-none cursor-pointer mr-1 ${n.length <= N ? k.btnDisabled : G ? k.btnDangerActive : k.btnDanger}`,
                onSelect: (ke) => {
                  ke.preventDefault(), a(F.id);
                },
                onTouchStart: () => {
                },
                disabled: m || n.length <= N,
                children: /* @__PURE__ */ p(ys, { className: k.btnIcon, "aria-hidden": !0 })
              }
            )
          ] })
        ] }) }),
        U && W && /* @__PURE__ */ p(
          "p",
          {
            role: "alert",
            "data-im-error": !0,
            className: "px-3 pb-1 text-[10px] leading-tight text-[color:var(--ui-danger-text)]",
            children: W
          }
        )
      ] }, F.id);
    }) }),
    /* @__PURE__ */ I("div", { className: `shrink-0 ${A ? "opacity-40 pointer-events-none" : ""}`, children: [
      f && /* @__PURE__ */ I(At, { children: [
        /* @__PURE__ */ p(kt.Separator, { className: k.separator }),
        /* @__PURE__ */ I(
          kt.Item,
          {
            className: `w-full text-left ${k.itemPad} rounded flex items-center gap-2 transition-colors outline-none cursor-pointer select-none ${k.itemDefault} ui-row`,
            onSelect: (F) => {
              F.preventDefault(), f();
            },
            onTouchStart: () => {
            },
            disabled: m,
            children: [
              /* @__PURE__ */ p(ei, { className: `${k.btnIcon} ${k.icon}` }),
              "Reset to Default"
            ]
          }
        )
      ] }),
      (l || c || u || d) && /* @__PURE__ */ p(kt.Separator, { className: k.separator }),
      l && /* @__PURE__ */ I(
        kt.Item,
        {
          className: `w-full text-left ${k.itemPad} rounded flex items-center gap-2 transition-colors outline-none cursor-pointer select-none ${k.itemDefault} ui-row`,
          onSelect: (F) => {
            F.preventDefault();
            const G = l();
            G && Be(G, "");
          },
          onTouchStart: () => {
          },
          disabled: m,
          children: [
            /* @__PURE__ */ p(_o, { className: `${k.btnIcon} ${k.icon}` }),
            "New ",
            Z
          ]
        }
      ),
      c && /* @__PURE__ */ I(
        kt.Item,
        {
          className: `w-full text-left ${k.itemPad} rounded flex items-center gap-2 transition-colors outline-none cursor-pointer select-none ${k.itemDefault} ui-row`,
          onSelect: (F) => {
            F.preventDefault(), c();
          },
          onTouchStart: () => {
          },
          disabled: m,
          children: [
            /* @__PURE__ */ I("svg", { className: `${k.btnIcon} ${k.icon}`, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", children: [
              /* @__PURE__ */ p("path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" }),
              /* @__PURE__ */ p("polyline", { points: "7 10 12 15 17 10" }),
              /* @__PURE__ */ p("line", { x1: "12", y1: "15", x2: "12", y2: "3" })
            ] }),
            "Import"
          ]
        }
      ),
      u && /* @__PURE__ */ I(
        kt.Item,
        {
          className: `w-full text-left ${k.itemPad} rounded flex items-center gap-2 transition-colors outline-none cursor-pointer select-none ${k.itemDefault} ui-row`,
          onSelect: (F) => {
            F.preventDefault(), u();
          },
          onTouchStart: () => {
          },
          disabled: m,
          children: [
            /* @__PURE__ */ I("svg", { className: `${k.btnIcon} ${k.icon}`, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", children: [
              /* @__PURE__ */ p("path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" }),
              /* @__PURE__ */ p("polyline", { points: "17 8 12 3 7 8" }),
              /* @__PURE__ */ p("line", { x1: "12", y1: "3", x2: "12", y2: "15" })
            ] }),
            "Export"
          ]
        }
      ),
      d && /* @__PURE__ */ I(
        kt.Item,
        {
          className: `w-full text-left ${k.itemPad} rounded flex items-center gap-2 transition-colors outline-none cursor-pointer select-none ${k.itemDefault} ui-row`,
          onSelect: (F) => {
            F.preventDefault(), d();
          },
          onTouchStart: () => {
          },
          disabled: m,
          children: [
            /* @__PURE__ */ p(ys, { className: `${k.btnIcon} ${k.icon}` }),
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
  className: i = "",
  children: o,
  keepOpen: s = !1,
  selected: a = !1,
  rightAction: l,
  trailing: c,
  group: u,
  itemId: f
}) {
  var te;
  Zs();
  const d = ji(), h = ea(), m = gc(), g = M(!1), b = M(null), v = Of(), y = !!v && f !== void 0, w = v && f !== void 0 ? v.isSelected(f) : a, S = n || (v && f !== void 0 ? !v.canToggle(f) : !1), N = () => {
    S || (v && f !== void 0 ? v.toggle(f) : t());
  }, C = qo(N, S), { myIndex: $, highlighted: E, pointerMove: k, api: T } = xc({
    label: () => yc(o),
    activate: N,
    disabled: S,
    group: u,
    itemId: f
  }), { query: A } = th(), D = A.trim() !== "" && $ < 0, Y = nh(), V = u == null ? void 0 : u.trim(), W = !!V && $ >= 0 && ($ === 0 || ((te = T == null ? void 0 : T.items[$ - 1]) == null ? void 0 : te.group) !== V), _ = V && v ? ((T == null ? void 0 : T.items) ?? []).filter((fe) => fe.group === V && fe.itemId).map((fe) => fe.itemId).filter((fe) => !v.isDisabled(fe)) : [], Q = v && _.length > 0 ? v.groupState(_) : "none", B = r === "danger" ? d.itemDanger : d.itemDefault;
  return /* @__PURE__ */ I(At, { children: [
    W && /* Sticky wrapper: visual only — header keeps its exact look/hover and
    the Radix Item stays its sibling (keyboard order untouched). */
    /* @__PURE__ */ p("div", { "data-sticky-header": !0, children: /* @__PURE__ */ p(
      "div",
      {
        "data-menu-group": V,
        role: "presentation",
        className: `ui-label shrink-0 select-none font-semibold uppercase tracking-wider ${v && _.length > 0 ? "" : "pointer-events-none"}`,
        style: m,
        children: v && _.length > 0 ? /* @__PURE__ */ I("span", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ p(
            "button",
            {
              type: "button",
              tabIndex: -1,
              "aria-label": `Select all ${V}`,
              onMouseDown: (fe) => fe.preventDefault(),
              onClick: () => v.toggleGroup(_),
              className: "flex shrink-0 cursor-pointer items-center justify-center rounded pointer-events-auto",
              children: /* @__PURE__ */ p(
                Ro,
                {
                  checked: Q === "all",
                  indeterminate: Q === "some",
                  indicator: v.indicator
                }
              )
            }
          ),
          /* @__PURE__ */ p("span", { className: "flex-1 truncate", children: V })
        ] }) : V
      }
    ) }),
    /* @__PURE__ */ I(
      kt.Item,
      {
        ref: b,
        id: Y && $ >= 0 ? `${Y}-opt-${$}` : void 0,
        "data-ei": $ >= 0 ? $ : void 0,
        ...y ? { role: "menuitemcheckbox", "aria-checked": w } : {},
        style: { ...h, display: D ? "none" : void 0 },
        className: `w-full text-left rounded flex items-center gap-2 outline-none cursor-pointer select-none ${B} ${y ? "" : a ? "ui-item-selected" : ""} ${E ? "ui-item-highlighted" : ""} ${S ? "opacity-30 pointer-events-none" : ""} ${i}`,
        onSelect: (fe) => {
          if (g.current) {
            g.current = !1;
            return;
          }
          if (C.takeGhost()) {
            fe.preventDefault();
            return;
          }
          if (C.suppressSelect()) {
            (s || y) && fe.preventDefault();
            return;
          }
          if (y) {
            fe.preventDefault(), v && f !== void 0 && v.toggle(f);
            return;
          }
          s && fe.preventDefault(), t();
        },
        onClick: C.onClick,
        onPointerDown: C.onPointerDown,
        onPointerUp: C.onPointerUp,
        onPointerCancel: C.onPointerCancel,
        onPointerMove: k,
        onTouchStart: () => {
        },
        disabled: S,
        children: [
          y && /* @__PURE__ */ p(Ro, { checked: w, disabled: S, indicator: v.indicator }),
          e && /* @__PURE__ */ p("span", { className: `${d.icon} shrink-0`, children: e }),
          /* @__PURE__ */ p("span", { className: "flex-1 truncate", children: o }),
          c && /* @__PURE__ */ p("span", { className: "shrink-0 ml-1 flex items-center", children: c }),
          l && /* @__PURE__ */ p(
            "span",
            {
              className: `shrink-0 ml-1 p-0.5 rounded ${d.rightAction}`,
              title: l.title,
              onPointerDown: (fe) => {
                fe.stopPropagation(), fe.preventDefault(), g.current = !0, l.onClick();
              },
              onPointerUp: (fe) => fe.stopPropagation(),
              onClick: (fe) => {
                fe.stopPropagation(), fe.preventDefault();
              },
              children: l.icon
            }
          )
        ]
      }
    )
  ] });
}
function wc({ id: t, label: e, icon: n, width: r, side: i = "right", children: o, contentClassName: s, touchPresentation: a }) {
  const { chain: l, setChain: c, morph: u, keyboardOpened: f, setKeyboardOpened: d } = _n(ta), h = l.includes(t), m = a ?? "replace", g = nt && m === "accordion", b = nt && m === "replace", v = l[l.length - 1] === t;
  Zs();
  const y = Xf(), w = Dr(), S = Oi();
  _i((w == null ? void 0 : w.ownerDocument) ?? S);
  const N = M(null), C = M(null), $ = M(null), E = M(null), k = M(0), T = M(0), A = M(null), D = M(null), [Y, V] = ae(h), [W, _] = ae(!1), Q = !h && Y;
  de(() => {
    h && V(!0);
  }, [h]), de(() => () => {
    D.current != null && window.clearTimeout(D.current), D.current = null;
  }, []);
  const B = () => c((j) => {
    const re = j.indexOf(t);
    return re >= 0 ? j.slice(0, re) : j;
  }), te = (j, re) => {
    var ht;
    const he = (ht = N.current) == null ? void 0 : ht.ownerDocument;
    if (!he) return;
    let ce = 0;
    const se = () => {
      he.removeEventListener("click", Se, !0), he.removeEventListener("pointerdown", ot, !0), ce && window.clearTimeout(ce);
    }, Se = (qe) => {
      if (Math.hypot(qe.clientX - j, qe.clientY - re) > 14) {
        se();
        return;
      }
      const H = qe.target;
      if (H != null && H.closest('[role="menuitem"]')) {
        se();
        return;
      }
      qe.preventDefault(), qe.stopImmediatePropagation(), se();
    }, ot = () => se();
    he.addEventListener("click", Se, !0), he.addEventListener("pointerdown", ot, !0), ce = window.setTimeout(se, 600);
  }, fe = () => {
    if (b && Ur(u)) {
      const j = C.current, re = E.current;
      if (j && re && j.isConnected && re.isConnected) {
        const he = j.getBoundingClientRect();
        delete re.dataset.submenuOpen, delete re.dataset.submenuInert, j.style.visibility = "hidden", Ao(T, re, he);
      }
    }
    B();
  }, be = Vo(), R = na(), Le = M(R);
  Le.current = R;
  const Be = M(null);
  de(() => {
    var re;
    const j = {
      label: e,
      activate: () => {
        d(t), c((he) => he.includes(t) ? he : [...he, t]);
      },
      submenu: !0
    };
    return Be.current = j, (re = Le.current) == null ? void 0 : re.register(j);
  }, []);
  const Ce = R && Be.current ? R.items.indexOf(Be.current) : -1, ue = Ce >= 0 && Ce === R.highlightedIndex, Z = ne(() => {
    const j = N.current;
    if (!j) return null;
    const re = j.getBoundingClientRect();
    return { left: re.left, top: re.top, width: re.width, height: re.height };
  }, []), ve = Ki({
    visible: h,
    /* Replace owns the transition (FLIP via playRectMorph on both edges);
       the generic scale/fade would fight it. Desktop side flyouts keep it. */
    morph: u && !b,
    anchor: Z,
    onClosed: () => V(!1)
  }), Re = M(() => {
  }), F = M(() => {
  }), G = M(() => {
  });
  ra(h && v, be, Re, {
    onCloseSub: () => {
      fe(), R && Ce >= 0 && R.setHighlighted(Ce, "keyboard");
    }
  });
  const U = M(f);
  U.current = f, de(() => {
    h && (U.current === t ? (be.setHighlighted(0, "keyboard"), requestAnimationFrame(() => {
      var j;
      return (j = C.current) == null ? void 0 : j.focus();
    }), d(null)) : be.setHighlighted(-1, "keyboard"));
  }, [h]), oa(h, F), ia(h, be, Re, C, !v, G), de(() => {
    if (!g || !h) return;
    const j = N.current, re = (j == null ? void 0 : j.closest("[data-submenu-panel]")) ?? (j == null ? void 0 : j.closest('[role="menu"]'));
    if (re)
      return re.dataset.submenuOpen = "accordion", () => {
        delete re.dataset.submenuOpen;
      };
  }, [g, h]);
  const [ye, xe] = ae(null);
  it(() => {
    const j = C.current;
    if (!j) return;
    const re = () => {
      const se = $.current;
      if (!se) {
        j.style.removeProperty("--ui-submenu-sticky-top");
        return;
      }
      const Se = getComputedStyle(se), ot = (parseFloat(Se.top) || 0) + se.getBoundingClientRect().height + (parseFloat(Se.marginBottom) || 0);
      j.style.setProperty("--ui-submenu-sticky-top", `${Math.max(0, ot)}px`);
    };
    re();
    const he = $.current;
    if (!he) return () => {
      j.style.removeProperty("--ui-submenu-sticky-top");
    };
    const ce = new ResizeObserver(re);
    return ce.observe(he), () => {
      ce.disconnect(), j.style.removeProperty("--ui-submenu-sticky-top");
    };
  }, [h, ye, W]), de(() => {
    if (!h || !W) return;
    const j = C.current;
    if (j)
      return Ys(j);
  }, [h, W, ye]), it(() => {
    if (!h || !nt || g) {
      xe(null);
      return;
    }
    const j = N.current, re = j == null ? void 0 : j.closest('[role="menu"]');
    if (!j || !re) return;
    E.current = re;
    const he = j.getBoundingClientRect(), ce = re.getBoundingClientRect(), se = parseInt(getComputedStyle(re).zIndex, 10) || 0;
    xe({
      presentation: "replace",
      sideOffset: ce.left - he.right,
      alignOffset: ce.top - he.top,
      width: ce.width,
      childZ: se + 2
    }), re.dataset.submenuOpen = "replace", C.current && Ur(u) && (C.current.style.visibility = "hidden");
    const Se = window.setTimeout(() => {
      re.isConnected && (re.dataset.submenuInert = "replace");
    }, 320);
    return () => {
      window.clearTimeout(Se), delete re.dataset.submenuOpen, delete re.dataset.submenuInert, E.current === re && (E.current = null);
    };
  }, [h, m]), it(() => {
    if (!h || !b || !ye || !W || !Ur(u)) return;
    const j = C.current, re = E.current;
    if (!j || !re) return;
    j.style.visibility = "hidden";
    let he = 0, ce = 0;
    return he = requestAnimationFrame(() => {
      ce = requestAnimationFrame(() => {
        if (!j.isConnected || !re.isConnected) return;
        const se = re.getBoundingClientRect();
        !se.width || !se.height || (j.style.visibility = "visible", Ao(k, j, se));
      });
    }), () => {
      cancelAnimationFrame(he), cancelAnimationFrame(ce);
    };
  }, [h, b, ye, W]), Tt.useLayoutEffect(() => {
    var re;
    if (!h || be.highlightedIndex < 0 || be.pointerDriven) return;
    const j = (re = C.current) == null ? void 0 : re.querySelector(`[data-ei="${be.highlightedIndex}"]`);
    er(j, "nearest", C.current);
  }, [h, be.highlightedIndex, be.pointerDriven]);
  const ze = M(null), ke = ne((j) => {
    var re;
    if (j) {
      j.addEventListener("keydown", Re.current, { capture: !0 }), j.addEventListener("wheel", F.current, { passive: !1 });
      const he = j.ownerDocument;
      ze.current = he, he.addEventListener("keydown", G.current, { capture: !0 });
    } else
      (re = ze.current) == null || re.removeEventListener("keydown", G.current, { capture: !0 }), ze.current = null;
    C.current = j, _(!!j), ve(j);
  }, [ve]), O = Nt(), we = { padding: `${ie(8, 12, O)}px ${ie(12, 16, O)}px`, fontSize: ie(12, 14, O) }, le = `w-full text-left rounded flex items-center gap-2 outline-none cursor-pointer select-none justify-between ui-item${ue ? " ui-item-highlighted" : ""}${Q ? " ui-sub-closing" : ""}`, Ie = `ui-menu rounded-lg shadow-xl z-[210] p-1 flex flex-col select-none max-h-[min(85vh,calc(100dvh-16px))] overflow-y-auto min-w-0 scrollbar-custom ${r || "w-48"} ${s || ""}`;
  return /* @__PURE__ */ I(kt.Sub, { open: h || Y, onOpenChange: (j) => c((re) => {
    if (!j) {
      const he = re.indexOf(t);
      return he >= 0 ? re.slice(0, he) : re;
    }
    return re.includes(t) ? re : [...re, t];
  }), children: [
    /* @__PURE__ */ I(
      kt.SubTrigger,
      {
        ref: N,
        "data-ei": Ce >= 0 ? Ce : void 0,
        "data-submenu-header": nt ? "true" : void 0,
        style: we,
        className: le,
        onTouchStart: () => {
        },
        onPointerMove: (j) => {
          const re = Wo(j.nativeEvent);
          R && Ce >= 0 && re && R.setHighlighted(Ce, "pointer"), re && j.defaultPrevented && j.pointerType !== "touch" && !h && !g && D.current == null && (D.current = window.setTimeout(() => {
            D.current = null, d(null), c((he) => he.includes(t) ? he : [...he, t]);
          }, 100));
        },
        onPointerLeave: () => {
          D.current != null && (window.clearTimeout(D.current), D.current = null);
        },
        onPointerDown: (j) => {
          j.pointerType === "pen" ? (j.preventDefault(), c((re) => h ? re.slice(0, re.indexOf(t)) : [...re, t])) : b && j.pointerType === "touch" && (A.current = { x: j.clientX, y: j.clientY });
        },
        onPointerUp: (j) => {
          if (!b || j.pointerType !== "touch") return;
          const re = A.current;
          A.current = null, !(!re || h) && (Math.hypot(j.clientX - re.x, j.clientY - re.y) > 8 || (d(null), te(j.clientX, j.clientY), c((he) => he.includes(t) ? he : [...he, t])));
        },
        onPointerCancel: () => {
          A.current = null;
        },
        onClick: (j) => {
          if (tc(j.currentTarget, j)) {
            j.preventDefault();
            return;
          }
          !g || !h || (j.preventDefault(), j.stopPropagation(), fe());
        },
        children: [
          i === "left" && /* @__PURE__ */ p(Co, { className: "w-3 h-3 ui-icon rotate-180 order-first" }),
          /* @__PURE__ */ I("span", { className: "flex items-center gap-2", children: [
            n && /* @__PURE__ */ p("span", { className: "ui-icon shrink-0", children: n }),
            e
          ] }),
          i === "right" && /* @__PURE__ */ p(Co, { className: "w-3 h-3 ui-icon" })
        ]
      }
    ),
    g && h && /* The accordion body: rendered INLINE in the parent card, below the
    reordered header row. No portal, no positioning — the card simply
    grows and the panel fades/slides in. */
    /* @__PURE__ */ p("div", { "data-submenu-panel": !0, className: "ui-submenu-panel", children: o }),
    !g && /* @__PURE__ */ p(kt.Portal, { container: w ?? void 0, children: /* @__PURE__ */ p(
      kt.SubContent,
      {
        ref: ke,
        ...y,
        onPointerMoveCapture: Gs,
        "data-submenu-content": !0,
        "data-submenu-presentation": ye == null ? void 0 : ye.presentation,
        className: Ie,
        align: ye ? "start" : void 0,
        sideOffset: ye ? ye.sideOffset : 8,
        alignOffset: ye ? ye.alignOffset : -4,
        collisionPadding: 8,
        style: ye ? { width: ye.width, zIndex: ye.childZ } : void 0,
        onPointerLeave: be.pointerLeave,
        onFocusOutside: (j) => {
          const re = j.target, he = C.current;
          if (!re || !he) return;
          const ce = re.closest('[role="menu"], [data-radix-menu-content], [data-radix-popper-content-wrapper]');
          if (!ce) return;
          if (he.contains(re) || he.contains(ce)) {
            j.preventDefault();
            return;
          }
          const se = ce.getAttribute("aria-labelledby"), Se = se ? re.ownerDocument.getElementById(se) : null;
          Se && he.contains(Se) && j.preventDefault();
        },
        children: /* @__PURE__ */ I(qi.Provider, { value: be, children: [
          ye && /* Back is a NORMAL menu item (same row height/padding as every
          other row), pinned above the scrolling list with the standard
          divider beneath it. It names the immediate parent. */
          /* @__PURE__ */ p(
            "div",
            {
              ref: $,
              "data-submenu-back": !0,
              className: "sticky -top-1 z-10 -mx-1 -mt-1 mb-1 shrink-0 border-b border-[color:var(--ui-sep)] bg-[var(--ui-menu-bg)]",
              children: /* @__PURE__ */ p(
                jr,
                {
                  keepOpen: !0,
                  onClick: fe,
                  icon: /* @__PURE__ */ p(Bl, { className: "h-3.5 w-3.5 shrink-0" }),
                  children: e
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
const Or = 8, Ab = ({ open: t, x: e, y: n, onClose: r, children: i, containerRef: o, label: s = "Context menu", theme: a, morph: l = !0 }) => {
  const c = rn(), u = a ? { theme: a, attrs: { "data-theme": a } } : c ? oc(void 0, c) : { theme: "light", attrs: { "data-theme": "light" } }, { theme: f } = u, d = Nt(), h = ie(12, 14, d), m = M(null), g = Fi(), [b, v] = ae(!1), [y, w] = ae([]), [S, N] = ae(null), C = Vo();
  _i((g == null ? void 0 : g.document) ?? null, t ? { x: e, y: n } : null), de(() => {
    if (t)
      return C.setHighlighted(-1, "keyboard"), rc(r);
  }, [t, r]);
  const $ = M({ left: e, top: n });
  t && ($.current = { left: e, top: n });
  const E = ne(() => ({ left: $.current.left, top: $.current.top, width: 0, height: 0 }), []), k = Ki({
    visible: !0,
    morph: l,
    anchor: E,
    cloneOnUnmount: !0
  }), T = M(() => {
  }), A = M(() => {
  }), D = M(() => {
  });
  ra(t, C, T), it(() => {
    if (!t || C.highlightedIndex < 0 || C.pointerDriven) return;
    const Q = m.current;
    er(
      Q == null ? void 0 : Q.querySelector(`[data-ei="${C.highlightedIndex}"]`),
      "nearest",
      Q
    );
  }, [t, C.highlightedIndex, C.pointerDriven]), oa(t, A), ia(t, C, T, m, y.length > 0, D);
  const Y = M(null), V = ne((Q) => {
    var B;
    if (Q) {
      Q.addEventListener("keydown", T.current, { capture: !0 }), Q.addEventListener("wheel", A.current, { passive: !1 });
      const te = Q.ownerDocument;
      Y.current = te, te.addEventListener("keydown", D.current, { capture: !0 });
    } else
      (B = Y.current) == null || B.removeEventListener("keydown", D.current, { capture: !0 }), Y.current = null;
    m.current = Q, v(!!Q), k(Q);
  }, [k]), [W, _] = ae(null);
  return it(() => {
    var F;
    if (!t || !b || !m.current) return;
    const Q = m.current, B = Q.offsetWidth, te = Q.offsetHeight, fe = g ?? null, R = (fe ? Er(fe) : { usable: { x: 0, y: 0, width: 0, height: 0 } }).usable, Le = (F = o == null ? void 0 : o.current) == null ? void 0 : F.getBoundingClientRect(), Be = Le ? Math.min(Le.right, R.x + R.width) : R.x + R.width, Ce = Le ? Math.min(Le.bottom, R.y + R.height) : R.y + R.height, ue = Le ? Math.max(Le.left, R.x) : R.x, Z = Le ? Math.max(Le.top, R.y) : R.y;
    let ve = Math.max(Z + Or, $.current.top), Re = Math.max(ue + Or, $.current.left);
    Re + B > Be && (Re = Math.max(ue + Or, Be - B - Or)), ve + te > Ce && (ve = Math.max(Z + Or, Ce - te - Or)), _({ left: Re, top: ve });
  }, [t, b, e, n, o]), t ? /* @__PURE__ */ I(kt.Root, { open: t, onOpenChange: (Q) => {
    Q || r();
  }, modal: !1, children: [
    /* @__PURE__ */ p(kt.Trigger, { asChild: !0, children: /* @__PURE__ */ p("span", { style: { position: "fixed", inset: 0 }, "aria-hidden": "true" }) }),
    /* @__PURE__ */ p(kt.Portal, { children: /* @__PURE__ */ p(Xs.Provider, { value: f, children: /* @__PURE__ */ p(Qs.Provider, { value: u.attrs, children: /* @__PURE__ */ p(ta.Provider, { value: { chain: y, setChain: w, morph: l, keyboardOpened: S, setKeyboardOpened: N }, children: /* @__PURE__ */ p(qi.Provider, { value: C, children: /* @__PURE__ */ p(
      kt.Content,
      {
        ref: V,
        onPointerMoveCapture: Gs,
        ...u.attrs,
        "aria-label": s,
        "aria-labelledby": void 0,
        "data-ui-fixed": !0,
        className: "fixed ui-menu rounded-lg shadow-xl p-1 z-[9999] min-w-[180px] max-h-[85vh] overflow-y-auto scrollbar-custom",
        style: {
          fontSize: h,
          left: (W == null ? void 0 : W.left) ?? $.current.left,
          top: (W == null ? void 0 : W.top) ?? $.current.top,
          touchAction: "manipulation"
        },
        onPointerLeave: C.pointerLeave,
        children: i
      }
    ) }) }) }) }) })
  ] }) : null;
}, Rb = ({ onClick: t, variant: e = "default", icon: n, disabled: r = !1, selected: i = !1, trailing: o, children: s }) => {
  const a = Nt(), l = { padding: `${ie(8, 12, a)}px ${ie(12, 16, a)}px`, fontSize: ie(12, 14, a) }, c = na(), u = M(c);
  u.current = c;
  const f = M(null), d = nc();
  de(() => {
    var b;
    const g = { label: yc(s), activate: () => {
      r || t();
    } };
    return f.current = g, (b = u.current) == null ? void 0 : b.register(g);
  }, []);
  const h = c && f.current ? c.items.indexOf(f.current) : -1, m = !r && h >= 0 && h === c.highlightedIndex;
  return /* @__PURE__ */ I(
    kt.Item,
    {
      "data-ei": h >= 0 ? h : void 0,
      onClick: (g) => {
        if (!r) {
          if (d.takeGhost()) {
            g.preventDefault();
            return;
          }
          t();
        }
      },
      onPointerMove: (g) => {
        !r && c && h >= 0 && Wo(g.nativeEvent) && c.setHighlighted(h, "pointer");
      },
      onTouchStart: () => {
      },
      disabled: r,
      style: l,
      className: `w-full text-left flex items-center gap-2 rounded cursor-pointer ${r ? "opacity-40 cursor-default" : e === "danger" ? "ui-item ui-item-danger" : "ui-item"} ${i ? "ui-item-selected" : ""} ${m ? "ui-item-highlighted" : ""}`,
      children: [
        n,
        /* @__PURE__ */ p("span", { className: "flex-1 truncate", children: s }),
        o && /* @__PURE__ */ p("span", { className: "shrink-0 ml-1 flex items-center", children: o })
      ]
    }
  );
}, Ib = () => /* @__PURE__ */ p(kt.Separator, { className: "ui-sep my-1" }), $b = (t) => /* @__PURE__ */ p(wc, { ...t, width: t.width || "min-w-[180px]!", contentClassName: "z-[10000]" }), yt = 8, kc = "[data-modal-stack]", wo = 0.94;
function Fa({
  iconSize: t,
  boxSize: e,
  marginY: n,
  marginRight: r
}) {
  return /* @__PURE__ */ p(
    vr.Close,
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
function ir(t) {
  if (!t) return { top: 0, height: 0, bottom: 0 };
  const e = t.visualViewport, n = e ? e.offsetTop : 0, r = e ? e.height : t.innerHeight;
  return { top: n, height: r, bottom: n + r };
}
function sh(t, e, n) {
  const r = ++t.current;
  e.style.transition = "none", e.style.transformOrigin = "center", e.style.transform = `scale(${wo})`, e.getBoundingClientRect(), requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      t.current === r && (e.style.transition = `transform ${cn}ms ${hr}`, e.style.transform = "none", window.setTimeout(() => {
        t.current === r && (e.style.transition = "", e.style.transform = "", e.style.transformOrigin = "", n());
      }, cn + 60));
    });
  });
}
function Ba(t, e, n) {
  const r = ++t.current, i = e.getBoundingClientRect(), o = 1 - wo, s = { left: i.left + i.width * o / 2, top: i.top + i.height * o / 2, width: i.width * wo, height: i.height * wo };
  e.style.transition = `transform ${cn}ms ${hr}, opacity 170ms ease`, e.style.transformOrigin = "0 0", e.style.transform = Jl(i, s), e.style.opacity = "0", window.setTimeout(() => {
    t.current === r && (e.style.visibility = "hidden", n(), requestAnimationFrame(() => {
      t.current !== r || e.isConnected || (e.style.transition = "", e.style.transform = "", e.style.transformOrigin = "", e.style.opacity = "", e.style.visibility = "");
    }));
  }, cn + 60);
}
function rs(t) {
  const e = t.parentNode;
  return e ? Array.from(e.children).filter((n) => wn(n) && n !== t && n.matches(kc) && (n.compareDocumentPosition(t) & Node.DOCUMENT_POSITION_FOLLOWING) !== 0).filter((n) => n.getAttribute("data-state") === "open") : [];
}
function oo(t) {
  const e = t.parentNode;
  return e ? Array.from(e.children).filter((n) => wn(n) && n !== t && n.matches(kc) && (n.compareDocumentPosition(t) & Node.DOCUMENT_POSITION_PRECEDING) !== 0).filter((n) => n.getAttribute("data-state") === "open") : [];
}
function Io({
  open: t,
  onClose: e,
  title: n,
  icon: r,
  width: i,
  footer: o,
  children: s,
  onReset: a,
  morph: l = !0,
  flat: c = !1,
  fit: u,
  closable: f = !0,
  dismissOnBackdrop: d = !0,
  theme: h,
  surface: m,
  accent: g
}) {
  const b = rn(), v = Ws(
    { mode: h, accent: g, surface: m, context: "surface" },
    b
  ), y = v.mode, w = v.surface, S = v.accent, N = M(null), C = M(null), $ = M(null), E = Nt(), k = ie(20, 24, E), T = ie(10, 12, E), A = ie(12, 14, E), D = ie(14, 16, E), Y = ie(20, 24, E), V = ie(20, 24, E), W = ie(20, 24, E), _ = ie(14, 16, E), Q = ie(16, 20, E), B = ie(36, 44, E), te = -(B - Math.round(A * 1.42)) / 2, fe = -(B - Math.round(D * 1.42)) / 2, be = -(B - _) / 2, R = -(B - Q) / 2, Le = ie(10, 12, E), Be = ie(12, 14, E), Ce = ie(8, 10, E), ue = ie(4, 6, E), Z = { padding: `${T}px ${k}px` }, ve = { fontSize: A }, Re = { padding: `${V}px ${Y}px 16px ${Y}px` }, F = { fontSize: D }, G = { padding: `0 ${Y}px 16px` }, U = { padding: `${W}px ${Y}px` }, ye = { fontSize: Le, padding: `${ue}px ${Ce}px` }, [xe, ze] = ae(!1), ke = M(null), O = ne((z) => {
    N.current = z, z && (ke.current = z), ze(z !== null);
  }, []), we = Dr(), le = Fi(), Ie = M(le);
  Ie.current = le;
  const j = M(null), re = M(!1), [he, ce] = ae(null), se = M(null), Se = M(!1), ot = M(!1), ht = M(0), qe = M({ w: 0, h: 0 }), H = M(!1), [pe, _e] = ae(!1), [Fe, He] = ae(!1), Jt = M(0), wt = M(!1), [on, Lt] = ae(!1), Pt = M(l);
  Pt.current = l;
  const rt = M(!1), Kt = M(!1), Qe = () => {
    Kt.current = !0, _e(!0);
  }, Ot = () => {
    Kt.current = !1, _e(!1);
  };
  de(() => {
    t || (ce(null), H.current = !1, Se.current = !1, He(!1));
  }, [t]), it(() => {
    if (t && !re.current) {
      const z = Ie.current ?? (typeof window < "u" ? window : null), Ne = (z == null ? void 0 : z.document) ?? (typeof document < "u" ? document : null);
      Ne && (ke.current = null, j.current = cf(Ne, N.current));
    }
    re.current = t;
  }, [t]);
  const kn = ne((z) => {
    z.preventDefault();
    const Ne = j.current;
    if (!Ne) return;
    const Ae = ke.current;
    Ae && (Ae.isConnected || (j.current = null, uf(Ne, Ae)));
  }, []);
  it(() => {
    if (!t || H.current || !xe || !N.current) return;
    H.current = !0;
    const z = N.current.getBoundingClientRect(), Ne = Ie.current ?? null, Ae = (Ne == null ? void 0 : Ne.innerWidth) ?? 0, Me = ir(Ne);
    ce({
      left: Math.max(yt, Math.min((Ae - z.width) / 2, Ae - z.width - yt)),
      top: Math.max(Me.top + yt, Math.min(Me.top + (Me.height - z.height) / 2, Me.bottom - z.height - yt))
    });
  }, [t, xe]), it(() => {
    if (!t || !xe || !l || Fr() || !N.current) return;
    const z = N.current, Ne = rs(z), Ae = Ne[Ne.length - 1];
    Qe(), Ae ? Ao(Jt, z, Ae.getBoundingClientRect(), Ot) : sh(Jt, z, Ot);
  }, [t, xe]);
  const pt = ne(() => {
    if (!f || wt.current) return;
    const z = N.current, Ne = !!z && rs(z).length > 0;
    if (!z || !l || Fr() || Ne) {
      e();
      return;
    }
    wt.current = !0, Lt(!0), rt.current = !0, Qe(), Ba(Jt, z, () => {
      wt.current = !1, Lt(!1), Ot(), e();
    });
  }, [l, e, f]), Gt = ne(() => {
    const z = N.current;
    if (!z || rt.current || !Pt.current || Fr() || rs(z).length > 0) return;
    const Ne = z.ownerDocument, Ae = z.cloneNode(!0);
    Ae.removeAttribute("data-modal-stack"), Ae.removeAttribute("data-state"), Ae.removeAttribute("role"), Ae.removeAttribute("data-aria-hidden"), Ae.removeAttribute("tabindex"), Ae.setAttribute("aria-hidden", "true"), Ae.style.pointerEvents = "none", Ne.body.appendChild(Ae), Ba({ current: 0 }, Ae, () => {
      Ae.isConnected && Ae.remove();
    });
  }, []);
  it(() => () => Gt(), [Gt]);
  const Xt = M(t);
  it(() => {
    const z = Xt.current;
    Xt.current = t, z && !t && Gt();
  }, [t, xe, Gt]), de(() => {
    if (!t || !xe || !l || !N.current) return;
    const z = N.current, Ne = z.parentNode;
    if (!Ne) return;
    let Ae = 0, Me = null, Ue = !1;
    const lt = () => {
      Ae = 0;
      const Ge = oo(z);
      if (Ge.length > 0)
        z.style.opacity = "", z.style.pointerEvents = "", Me = Ge[Ge.length - 1].getBoundingClientRect(), Ue = !0, Ae = requestAnimationFrame(lt);
      else if (Ue) {
        Ue = !1, Me && !Fr() && (Qe(), Ao(Jt, z, Me, Ot)), Me = null;
        const Xe = Ie.current ?? null;
        Xe == null || Xe.setTimeout(() => {
          !z || !z.isConnected || getComputedStyle(z).opacity !== "1" && (z.style.opacity = "1", z.style.pointerEvents = "");
        }, 240);
      }
    }, ft = new MutationObserver(() => {
      !Ae && oo(z).length > 0 && (Ae = requestAnimationFrame(lt));
    });
    return ft.observe(Ne, { childList: !0 }), () => {
      ft.disconnect(), Ae && cancelAnimationFrame(Ae);
    };
  }, [t, xe]), de(() => {
    if (!xe || !l || Fr() || !N.current) return;
    const z = N.current;
    let Ne = Math.round(z.getBoundingClientRect().height), Ae = !1;
    const Me = new ResizeObserver(() => {
      if (!z.isConnected) return;
      const Ue = Math.round(z.getBoundingClientRect().height);
      if (!Ae) {
        Ae = !0, Ne = Ue;
        return;
      }
      if (Math.abs(Ue - Ne) < 1) return;
      if (se.current || wt.current || oo(z).length > 0) {
        Ne = Ue;
        return;
      }
      if (Kt.current) return;
      const lt = Ne;
      Ne = Ue, Qe();
      const ft = z.getBoundingClientRect(), Ge = ir(Ie.current ?? null), Xe = !Se.current && !ot.current, Rt = Xe ? Ge.top + (Ge.height - lt) / 2 : ft.top, K = Xe ? Ge.top + (Ge.height - Ue) / 2 : ft.top;
      z.style.transition = "none", z.style.height = `${lt}px`, Xe && (z.style.top = `${Rt}px`), C.current && (C.current.style.overflow = "hidden"), z.getBoundingClientRect(), requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          z.style.height === `${lt}px` && (z.style.transition = `height ${cn}ms ${hr}${Xe ? `, top ${cn}ms ${hr}` : ""}`, z.style.height = `${Ue}px`, Xe && (z.style.top = `${K}px`), window.setTimeout(() => {
            z.style.height === `${Ue}px` && (z.style.transition = "", z.style.height = "", C.current && (C.current.style.overflow = ""), Xe && ce({ left: ft.left, top: K }), Ot());
          }, cn + 60));
        });
      });
    });
    return Me.observe(z), () => Me.disconnect();
  }, [xe]), de(() => {
    if (!xe || !N.current || l && !Fr()) return;
    const z = N.current, Ne = new ResizeObserver(() => {
      if (!z.isConnected || se.current || wt.current || ot.current || oo(z).length > 0) return;
      const Ae = Ie.current ?? null, Me = ir(Ae), Ue = (Ae == null ? void 0 : Ae.innerWidth) ?? 0, lt = z.getBoundingClientRect(), ft = Math.max(Me.top + yt, Math.min(lt.top, Me.bottom - lt.height - yt)), Ge = Math.max(yt, Math.min(lt.left, Ue - lt.width - yt));
      (Math.abs(ft - lt.top) > 0.5 || Math.abs(Ge - lt.left) > 0.5) && ce({ left: Ge, top: ft });
    });
    return Ne.observe(z), () => Ne.disconnect();
  }, [xe, l]);
  const q = ne(() => {
    const z = N.current;
    if (!z) return null;
    const Ne = z.getBoundingClientRect();
    return { left: Ne.left, top: Ne.top, width: Ne.width, height: Ne.height };
  }, []), J = ne((z, Ne) => {
    const Ae = Ie.current ?? null, Me = (Ae == null ? void 0 : Ae.innerWidth) ?? 0, Ue = ir(Ae), lt = q(), ft = lt ? lt.width : Math.min(Me - yt * 2, 576), Ge = lt ? lt.height : Math.min(Ue.height - yt * 2, 400);
    return {
      left: Math.max(yt, Math.min(z, Me - ft - yt)),
      top: Math.max(Ue.top + yt, Math.min(Ne, Ue.bottom - Ge - yt))
    };
  }, [q]);
  de(() => {
    if (!t) return;
    const z = Ie.current ?? null, Ne = (z == null ? void 0 : z.visualViewport) ?? null;
    if (!z || !Ne) return;
    const Ae = 120;
    ot.current = !1, qe.current = { w: z.innerWidth, h: z.innerHeight };
    let Me = 0;
    const Ue = () => {
      if (wt.current || se.current) return;
      const ft = (z == null ? void 0 : z.innerHeight) ?? 0, Ge = (z == null ? void 0 : z.innerWidth) ?? 0, Rt = ir(z).height < ft - Ae, K = ft < qe.current.h - Ae && Ge === qe.current.w;
      Rt || K ? (ot.current = !0, ht.current && (clearTimeout(ht.current), ht.current = 0)) : ht.current || (ht.current = (z == null ? void 0 : z.setTimeout(() => {
        ot.current = !1, ht.current = 0, He(!1);
      }, 600)) ?? 0), He(ot.current), !Me && (Me = requestAnimationFrame(() => {
        var Ve;
        Me = 0;
        const $e = N.current;
        if (!$e) return;
        const Ke = ir(Ie.current ?? null), st = $e.getBoundingClientRect(), Ze = ((Ve = Ie.current) == null ? void 0 : Ve.innerWidth) ?? 0, tt = (z == null ? void 0 : z.innerHeight) ?? 0, Ht = Ke.height < tt - Ae || tt < qe.current.h - Ae && (z == null ? void 0 : z.innerWidth) === qe.current.w;
        qe.current = { w: (z == null ? void 0 : z.innerWidth) ?? 0, h: tt };
        const vt = st.top >= Ke.top + yt && st.bottom <= Ke.bottom - yt, en = () => {
          ce({
            left: Math.max(yt, Math.min((Ze - st.width) / 2, Ze - st.width - yt)),
            top: Math.max(Ke.top + yt, Math.min(Ke.top + (Ke.height - st.height) / 2, Ke.bottom - st.height - yt))
          });
        };
        if (Ht && !nt) {
          if (Se.current) {
            vt || ce(J(st.left, st.top));
            return;
          }
          if (vt) return;
          en();
          return;
        }
        if (!ot.current) {
          if (Se.current) {
            vt || ce(J(st.left, st.top));
            return;
          }
          vt || en();
        }
      }));
    };
    Ne.addEventListener("resize", Ue), Ne.addEventListener("scroll", Ue);
    const lt = () => {
      wt.current || se.current || Me || (Me = requestAnimationFrame(() => {
        Me = 0;
        const ft = N.current;
        if (!ft) return;
        const Ge = Ie.current ?? null, Xe = ir(Ge), Rt = (Ge == null ? void 0 : Ge.innerWidth) ?? 0, K = ft.getBoundingClientRect();
        if (Se.current) {
          ce(J(K.left, K.top));
          return;
        }
        ce({
          left: Math.max(yt, Math.min((Rt - K.width) / 2, Rt - K.width - yt)),
          top: Math.max(Xe.top + yt, Math.min(Xe.top + (Xe.height - K.height) / 2, Xe.bottom - K.height - yt))
        });
      }));
    };
    return z.addEventListener("orientationchange", lt), () => {
      Ne.removeEventListener("resize", Ue), Ne.removeEventListener("scroll", Ue), z.removeEventListener("orientationchange", lt), Me && cancelAnimationFrame(Me), ht.current && clearTimeout(ht.current);
    };
  }, [t, J]);
  const Ee = ne((z) => {
    if (z.target.closest("button")) return;
    Se.current = !0;
    const Ne = q();
    Ne && (ce(J(Ne.left, Ne.top)), se.current = { startX: z.clientX, startY: z.clientY, posX: Ne.left, posY: Ne.top }, z.target.setPointerCapture(z.pointerId));
  }, [q, J]), et = ne((z) => {
    const Ne = se.current;
    Ne && (z.preventDefault(), ce(J(Ne.posX + z.clientX - Ne.startX, Ne.posY + z.clientY - Ne.startY)));
  }, [J]), dt = ne(() => {
    se.current = null;
  }, []), Ct = se.current !== null, Ye = ne(() => {
    Se.current = !1;
    const z = Ie.current ?? null, Ne = ir(z), Ae = (z == null ? void 0 : z.innerWidth) ?? 0, Me = N.current, Ue = Me ? Me.getBoundingClientRect() : { width: 0, height: 0 };
    ce({
      left: Math.max(yt, Math.min((Ae - Ue.width) / 2, Ae - Ue.width - yt)),
      top: Math.max(Ne.top + yt, Math.min(Ne.top + (Ne.height - Ue.height) / 2, Ne.bottom - Ue.height - yt))
    });
  }, []), We = M(0), mt = ne(() => {
    const z = Date.now();
    z - We.current < 300 ? (We.current = 0, Ye()) : We.current = z;
  }, [Ye]), zt = he !== null, Qt = zt ? "" : "left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2", Wt = `${i ? `${i} w-full` : "max-w-xl w-full"}`, [gt, Zt] = ae(null);
  de(() => {
    if (!t || u !== "visible-if-needed") {
      Zt(null);
      return;
    }
    const z = Ie.current ?? null;
    if (z)
      return Ql(z, (Ne) => {
        Zt((Ae) => {
          const Me = Math.max(0, Math.floor(Ne.usable.height - yt * 2));
          return Ae === Me ? Ae : Me;
        });
      });
  }, [t, u]);
  const On = u === "visible-if-needed", Dn = On ? gt ?? (() => {
    const z = Ie.current ?? null;
    return z ? Math.max(0, Math.floor(Er(z).usable.height - yt * 2)) : 0;
  })() : null, Wn = {
    ...zt ? { left: he.left, top: he.top } : {},
    width: `min(100%, calc(100dvw - ${yt * 2}px))`,
    /* Keyboard up: legacy modals drop the max-height clamp and keep natural
       size; fit opt-ins cap to the visible usable frame. */
    ...On ? { maxHeight: `${Dn}px`, overflowY: "auto" } : Fe ? {} : { maxHeight: `calc(100dvh - ${yt * 2}px)` }
  }, gn = ne((z) => {
    if (z.key !== "Enter" || z.shiftKey || z.metaKey || z.ctrlKey || z.altKey) return;
    const Ne = z.target, Ae = $.current;
    if (!(!!Ne.closest("[data-modal-close]") || !!Ae && Ae.contains(Ne) && !!Ne.closest('button, a, [role="button"]')) && Ne.closest('input, textarea, select, button, a, [contenteditable], [role="button"], [role="menuitem"], [role="option"], [role="radio"], [role="checkbox"]') || document.querySelector('[data-radix-menu-content][data-state="open"], [data-radix-popper-content-wrapper][data-state="open"]') || !Ae) return;
    const Ue = Array.from(Ae.querySelectorAll("button[data-modal-confirm]")), lt = Ue.length > 0 ? Ue : Array.from(Ae.querySelectorAll("button")), ft = lt[lt.length - 1];
    !ft || ft.disabled || (z.preventDefault(), ft.click());
  }, []);
  return /* @__PURE__ */ p(Vs, { theme: v, children: /* @__PURE__ */ p(vr.Root, { open: t, onOpenChange: (z) => {
    z || pt();
  }, children: /* @__PURE__ */ I(vr.Portal, { container: we ?? void 0, children: [
    /* @__PURE__ */ p(
      vr.Overlay,
      {
        className: `ui-modal-overlay fixed inset-0 z-[9999]${on ? " ui-modal-overlay-closing" : ""}`,
        style: { touchAction: "manipulation" },
        onTouchEnd: (z) => {
          document.querySelector('[data-radix-menu-content][data-state="open"], [data-radix-popper-content-wrapper][data-state="open"]') || (z.preventDefault(), d && pt());
        }
      }
    ),
    /* @__PURE__ */ I(
      vr.Content,
      {
        ref: O,
        "aria-modal": "true",
        onCloseAutoFocus: kn,
        onKeyDown: gn,
        onInteractOutside: (z) => {
          d || z.preventDefault();
        },
        "data-modal-stack": !0,
        "data-fit": On ? "visible-if-needed" : void 0,
        "data-mode": y,
        "data-accent": S,
        "data-surface": w,
        className: `ui-modal fixed z-[10000] bg-[var(--ui-modal-bg)] border border-[color:var(--ui-modal-border)] rounded-lg shadow-xl overflow-hidden flex flex-col focus:outline-none ${Qt} ${Wt}`,
        style: { touchAction: "manipulation", colorScheme: y, ...Object.keys(Wn).length > 0 ? Wn : {} },
        children: [
          c ? /* @__PURE__ */ I(
            "div",
            {
              style: Re,
              className: `flex items-center justify-between ${Ct ? "cursor-grabbing" : "cursor-grab"}`,
              "data-testid": "modal-header",
              onPointerDown: (z) => {
                pe || Ee(z);
              },
              onPointerMove: et,
              onPointerUp: dt,
              onClick: mt,
              children: [
                /* @__PURE__ */ p(vr.Title, { style: F, className: "font-bold text-[color:var(--ui-modal-title)] truncate", children: n }),
                f && /* @__PURE__ */ p(
                  Fa,
                  {
                    iconSize: Q,
                    boxSize: B,
                    marginY: fe,
                    marginRight: R
                  }
                )
              ]
            }
          ) : /* @__PURE__ */ I(
            "div",
            {
              style: Z,
              className: `ui-modal-header flex items-center justify-between border-b border-[color:var(--ui-modal-header-border)] shrink-0 bg-[var(--ui-modal-header-bg)] ${Ct ? "cursor-grabbing" : "cursor-grab"}`,
              "data-testid": "modal-header",
              onPointerDown: (z) => {
                pe || Ee(z);
              },
              onPointerMove: et,
              onPointerUp: dt,
              onClick: mt,
              children: [
                /* @__PURE__ */ I("div", { className: "flex items-center gap-2 min-w-0", children: [
                  r && /* @__PURE__ */ p("span", { className: "text-[color:var(--ui-modal-icon)] shrink-0", children: r }),
                  /* @__PURE__ */ p(vr.Title, { style: ve, className: "font-bold text-[color:var(--ui-modal-title)] truncate", children: n })
                ] }),
                /* @__PURE__ */ I("div", { className: "flex items-center gap-2", children: [
                  a && /* @__PURE__ */ I("button", { onClick: a, style: ye, className: "cursor-pointer flex items-center gap-1 text-[color:var(--ui-modal-muted)] hover:text-[color:var(--ui-modal-muted-hover)] transition-colors bg-[var(--ui-modal-control-bg)] hover:bg-[var(--ui-modal-control-hover-bg)] rounded shrink-0", children: [
                    /* @__PURE__ */ p(ei, { style: { width: Be, height: Be } }),
                    "Reset"
                  ] }),
                  f && /* @__PURE__ */ p(
                    Fa,
                    {
                      iconSize: _,
                      boxSize: B,
                      marginY: te,
                      marginRight: be
                    }
                  )
                ] })
              ]
            }
          ),
          /* @__PURE__ */ p("div", { ref: C, "data-testid": "modal-body", style: c ? G : void 0, className: "overflow-y-auto flex-1 min-h-0 bg-[var(--ui-modal-body-bg)] text-[color:var(--ui-modal-body-text)]", children: s }),
          o && /* @__PURE__ */ p("div", { ref: $, style: c ? U : void 0, className: c ? "" : "shrink-0", children: c ? /* @__PURE__ */ p("div", { className: "flex items-center justify-end gap-2", children: o }) : o })
        ]
      }
    )
  ] }) }) });
}
function ks({ children: t }) {
  const e = Nt(), n = ie(20, 24, e), r = ie(8, 12, e);
  return /* @__PURE__ */ p("div", { className: "flex items-center justify-end gap-3 border-t border-[color:var(--ui-modal-border)] bg-[var(--ui-modal-footer-bg)]", style: { padding: `${r}px ${n}px` }, children: t });
}
const ah = "inline-flex items-center gap-2 rounded-lg text-xs transition cursor-pointer select-none whitespace-nowrap active:shadow-[inset_0_0_0_2px_var(--ui-panel-bg)]", lh = {
  zinc: "bg-[var(--ui-btn-solid-bg)] text-[color:var(--ui-btn-solid-text)] font-semibold border border-[color:var(--ui-btn-solid-border)] hover:bg-[var(--ui-btn-solid-hover-bg)] hover:border-[color:var(--ui-btn-solid-hover-border)] disabled:opacity-40 disabled:cursor-not-allowed",
  accent: "bg-[var(--ui-accent-solid)] text-[color:var(--ui-accent-action-text)] font-semibold border border-transparent hover:bg-[var(--ui-accent-solid-hover)] disabled:opacity-40 disabled:cursor-not-allowed",
  danger: "bg-[var(--ui-danger-solid)] text-white font-semibold border border-[color:var(--ui-danger-solid)] hover:bg-[var(--ui-danger-solid-hover)] disabled:opacity-40 disabled:cursor-not-allowed"
}, ch = {
  /* Transparent border on every variant — auto-height buttons add the border
     to their height, so the bordered hero would otherwise be 2px taller. */
  ghost: "border border-transparent text-[color:var(--ui-text-muted)] font-medium hover:bg-[var(--ui-footer-ghost-hover-bg)] hover:text-[color:var(--ui-text-strong)] disabled:opacity-50",
  danger: "border border-transparent text-[color:var(--ui-danger-text)] font-medium hover:bg-[var(--ui-danger-hover-bg)] hover:text-[color:var(--ui-danger-hover-text)] disabled:opacity-50",
  "danger-solid": "border border-transparent bg-[var(--ui-danger-solid)] text-white font-semibold hover:bg-[var(--ui-danger-solid-hover)] disabled:opacity-40 disabled:cursor-not-allowed"
};
function ar({
  variant: t = "hero",
  tone: e = "zinc",
  className: n = "",
  type: r = "button",
  ...i
}) {
  const o = ur({ px: 24, py: 8, fs: 12 }, { px: 28, py: 10, fs: 14 });
  return /* @__PURE__ */ p(
    "button",
    {
      type: r,
      style: o,
      className: `${ah} ${t === "hero" ? lh[e] : ch[t]} ${n}`,
      ...i
    }
  );
}
function Zn(t = "md") {
  const e = nt && Vl() > 0;
  return t === "sm" ? `${e ? "px-3 py-2 text-sm" : "px-2 py-1.5 text-xs"} ui-input ui-touch-editable` : `${e ? "px-4 py-3 text-sm" : "px-3 py-1.5 text-xs"} ui-input ui-touch-editable`;
}
const uh = "max(16px, 1rem)";
function Sc(t = "md") {
  const e = t === "sm" ? ur({ px: 8, py: 6, fs: 12 }, { px: 12, py: 8, fs: 14 }) : ur({ px: 10, py: 5, fs: 12 }, { px: 14, py: 9, fs: 14 });
  return nt ? { ...e, fontSize: uh } : e;
}
const Nc = jn(null);
function Db() {
  const t = _n(Nc);
  if (!t) throw new Error("useDialog must be used within DialogProvider");
  return t;
}
function Lb({ children: t, theme: e, accent: n, surface: r }) {
  const [i, o] = ae(null), [s, a] = ae(!1), l = M(null), c = Nt(), u = ie(16, 20, c), f = ie(12, 14, c), d = Sc(), h = M(i);
  h.current = i;
  const m = ne(() => {
    const N = h.current;
    N && (N.kind === "confirm" ? N.resolve(!1) : N.kind === "prompt" ? N.resolve(null) : N.resolve());
  }, []), g = ne((N) => {
    if (N.suppressKey) {
      const C = localStorage.getItem(N.suppressKey);
      if (C && Date.now() < parseInt(C, 10))
        return Promise.resolve(!0);
    }
    return new Promise((C) => {
      m(), a(!1), o({ kind: "confirm", options: N, resolve: C });
    });
  }, [m]), b = ne((N) => new Promise((C) => {
    m(), o({ kind: "prompt", options: N, resolve: C });
  }), [m]), v = ne((N) => new Promise((C) => {
    m(), o({ kind: "alert", options: N, resolve: C });
  }), [m]);
  de(() => {
    if (i) {
      const N = setTimeout(() => {
        var C;
        return (C = l.current) == null ? void 0 : C.focus();
      }, 50);
      return () => clearTimeout(N);
    }
  }, [i]);
  const y = ne(() => {
    var N, C;
    if (i) {
      if (i.kind === "confirm") {
        const $ = i.options;
        $.suppressKey && s && localStorage.setItem($.suppressKey, String(Date.now() + 864e5)), i.resolve(!0);
      } else i.kind === "prompt" ? i.resolve(((C = (N = l.current) == null ? void 0 : N.value) == null ? void 0 : C.trim()) || null) : i.resolve();
      o(null);
    }
  }, [i, s]), w = i !== null;
  de(() => {
    if (!w) return;
    const N = (C) => {
      C.key !== "Enter" || C.shiftKey || C.metaKey || C.ctrlKey || C.altKey || (C.preventDefault(), C.stopImmediatePropagation(), !tn(C) && y());
    };
    return document.addEventListener("keydown", N, !0), () => document.removeEventListener("keydown", N, !0);
  }, [w, y]);
  const S = ne(() => {
    i && (i.kind === "confirm" ? i.resolve(!1) : i.kind === "prompt" ? i.resolve(null) : i.resolve(), o(null));
  }, [i]);
  return /* @__PURE__ */ I(Nc.Provider, { value: { confirm: g, prompt: b, alert: v }, children: [
    t,
    w && /* @__PURE__ */ p(
      Io,
      {
        open: !0,
        onClose: S,
        closable: (i == null ? void 0 : i.kind) !== "alert",
        dismissOnBackdrop: (i == null ? void 0 : i.kind) !== "alert",
        title: (i == null ? void 0 : i.options.title) ?? "",
        width: "max-w-sm",
        flat: !0,
        footer: i && /* @__PURE__ */ I(At, { children: [
          i.kind !== "alert" && /* @__PURE__ */ p(ar, { variant: "ghost", onClick: S, children: "Cancel" }),
          i.kind === "alert" ? /* @__PURE__ */ p(ar, { onClick: y, children: "OK" }) : i.kind === "confirm" ? /* @__PURE__ */ p(
            ar,
            {
              "data-modal-confirm": !0,
              variant: i.options.danger ? "danger-solid" : "hero",
              onClick: y,
              children: "Confirm"
            }
          ) : /* @__PURE__ */ p(ar, { "data-modal-confirm": !0, onClick: y, children: "Save" })
        ] }),
        children: /* @__PURE__ */ I("div", { className: "flex flex-col", style: { gap: u }, children: [
          (i == null ? void 0 : i.options.message) && /* @__PURE__ */ p("p", { style: { fontSize: f }, className: "text-[color:var(--ui-text-muted)] leading-relaxed", children: i.options.message }),
          (i == null ? void 0 : i.kind) === "confirm" && i.options.suppressKey && /* @__PURE__ */ p(
            dc,
            {
              block: !0,
              checked: s,
              onChange: a,
              tone: "danger",
              label: "Don't ask again (24 hours)"
            }
          ),
          (i == null ? void 0 : i.kind) === "prompt" && /* @__PURE__ */ p(
            "input",
            {
              ref: l,
              type: "text",
              defaultValue: i.options.defaultValue || "",
              placeholder: i.options.placeholder,
              style: d,
              className: "w-full ui-input"
            }
          )
        ] })
      }
    )
  ] });
}
const dh = 500, fh = 250, hh = 5, Tn = 88, Ka = 4;
function ph(t, e) {
  const n = t.querySelectorAll("circle")[1], r = 2 * Math.PI * 40;
  n.style.strokeDasharray = String(r), n.style.strokeDashoffset = String(r);
  const i = performance.now(), o = (s) => {
    const a = s - i, l = Math.min(a / e, 1);
    n.style.strokeDashoffset = String(r * (1 - l)), l < 1 && requestAnimationFrame(o);
  };
  requestAnimationFrame(o);
}
function mh({ x: t, y: e, ms: n }) {
  const r = M(null), i = Dr();
  return de(() => {
    r.current && ph(r.current, n);
  }, [n]), Pi(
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
        children: /* @__PURE__ */ I("svg", { ref: r, width: Tn, height: Tn, viewBox: `0 0 ${Tn} ${Tn}`, children: [
          /* @__PURE__ */ p(
            "circle",
            {
              cx: Tn / 2,
              cy: Tn / 2,
              r: 40,
              fill: "none",
              stroke: "rgba(0,0,0,0.45)",
              strokeWidth: Ka + 2,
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
              strokeWidth: Ka,
              strokeLinecap: "round",
              style: { transform: "rotate(-90deg)", transformOrigin: "center" }
            }
          )
        ] })
      }
    ),
    i ?? document.body
  );
}
function Pb() {
  return { "data-no-longpress": "true" };
}
function gh(t) {
  const e = t.tagName;
  return !!(e === "INPUT" || e === "TEXTAREA" || e === "SELECT" || e === "BUTTON" || t.isContentEditable || t.closest("[data-no-longpress]") || t.closest("button, input, select, textarea"));
}
function zb({
  children: t,
  showRing: e = !0,
  longPressMs: n = dh,
  targetSelector: r = "[data-context-menu]",
  shouldStartLongPress: i,
  onLongPress: o
}) {
  const [s, a] = ae(null), l = Oi(), c = M(null), u = M(null), f = M({ x: 0, y: 0, target: null }), d = M(!1), h = Math.min(fh, n * 0.5), m = M(i);
  m.current = i;
  const g = M(o);
  return g.current = o, de(() => {
    if (!nt || !l) return;
    const b = (S) => {
      if (!bs(S.pointerType) || S.button !== 0) return;
      const N = S.target;
      if (!N.closest(r) || (m.current ? !m.current(N) : gh(N))) return;
      const C = S.clientX, $ = S.clientY;
      f.current = { x: C, y: $, target: S.target }, d.current = !0, e && (u.current = setTimeout(() => a({ x: C, y: $ }), h)), c.current = setTimeout(() => {
        if (!d.current) return;
        u.current && (clearTimeout(u.current), u.current = null), a(null);
        const E = f.current.target;
        if (!E) return;
        const k = g.current;
        if (k) {
          k(E, C, $);
          return;
        }
        const T = new MouseEvent("contextmenu", {
          bubbles: !0,
          cancelable: !0,
          clientX: C,
          clientY: $,
          button: 2,
          view: window
        });
        E.dispatchEvent(T);
      }, n);
    }, v = (S) => {
      if (!d.current || c.current === null) return;
      const N = S.clientX - f.current.x, C = S.clientY - f.current.y;
      Math.sqrt(N * N + C * C) > hh && (clearTimeout(c.current), c.current = null, u.current && (clearTimeout(u.current), u.current = null), d.current = !1, a(null));
    }, y = () => {
      c.current !== null && (clearTimeout(c.current), c.current = null), u.current !== null && (clearTimeout(u.current), u.current = null), d.current = !1, a(null);
    }, w = (S) => {
      bs(S.pointerType) && (c.current !== null && (clearTimeout(c.current), c.current = null), u.current !== null && (clearTimeout(u.current), u.current = null), d.current = !1, a(null));
    };
    return l == null || l.addEventListener("pointerdown", b), l.addEventListener("pointermove", v), l.addEventListener("pointerup", y), l.addEventListener("pointercancel", y), l.addEventListener("pointerleave", w), () => {
      l.removeEventListener("pointerdown", b), l.removeEventListener("pointermove", v), l.removeEventListener("pointerup", y), l == null || l.removeEventListener("pointercancel", y), l == null || l.removeEventListener("pointerleave", w), c.current !== null && clearTimeout(c.current), u.current !== null && clearTimeout(u.current);
    };
  }, [e, n, h, r]), /* @__PURE__ */ I(At, { children: [
    t,
    e && s && /* @__PURE__ */ p(mh, { x: s.x, y: s.y, ms: n - h })
  ] });
}
function Ob() {
  const t = pf();
  return hf ? t === null || bs(t) : !1;
}
const yh = {
  border: "1px solid #d4d4d8",
  background: "rgba(255,255,255,0.94)",
  color: "#52525b",
  boxShadow: "0 2px 8px rgba(0,0,0,0.14)"
}, vh = {
  border: "2px solid #2563eb",
  background: "#2563eb",
  color: "#fff",
  boxShadow: "0 4px 16px rgba(37,99,235,0.4)"
}, bh = {
  border: "1px solid #f59e0b",
  background: "rgba(255, 251, 235, 0.94)",
  color: "#b45309",
  boxShadow: "0 2px 8px rgba(0,0,0,0.14)"
};
function Fb({
  active: t = !1,
  warn: e = !1,
  style: n,
  className: r = "",
  type: i = "button",
  children: o,
  ...s
}) {
  return /* @__PURE__ */ p(
    "button",
    {
      type: i,
      className: `fixed z-[100] flex cursor-pointer items-center justify-center ${r}`,
      style: {
        width: 48,
        height: 48,
        borderRadius: 24,
        touchAction: "manipulation",
        backdropFilter: "blur(8px)",
        ...e ? bh : t ? vh : yh,
        ...n
      },
      ...s,
      children: o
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
function Nr(t) {
  const e = /^(\d{4})-(\d{2})-(\d{2})$/.exec(t);
  if (!e) return null;
  const n = Number(e[1]), r = Number(e[2]) - 1, i = Number(e[3]);
  return r < 0 || r > 11 || i < 1 || i > Tr(n, r) ? null : { year: n, month: r, day: i };
}
function Cc(t, e, n) {
  const r = t * 12 + e + n;
  let i = Math.floor(r / 12), o = (r % 12 + 12) % 12;
  return i < An && (i = An, o = 0), i > Rn && (i = Rn, o = 11), { year: i, month: o };
}
function br(t, e) {
  const n = new Date(t.year, t.month, t.day + e), r = { year: n.getFullYear(), month: n.getMonth(), day: n.getDate() };
  return r.year < An || r.year > Rn ? null : r;
}
function Ss(t, e) {
  const n = Cc(t.year, t.month, e);
  if (n.year < An || n.year > Rn) return null;
  const r = Math.min(t.day, Tr(n.year, n.month));
  return { year: n.year, month: n.month, day: r };
}
function xh(t) {
  return t === "ArrowLeft" || t === "ArrowRight" || t === "ArrowUp" || t === "ArrowDown" || t === "Home" || t === "End" || t === "PageUp" || t === "PageDown";
}
function wh(t, e, n = {}) {
  const r = Nr(t);
  if (!r) return t;
  let i = r;
  switch (e) {
    case "ArrowLeft":
      i = br(r, -1);
      break;
    case "ArrowRight":
      i = br(r, 1);
      break;
    case "ArrowUp":
      i = br(r, -7);
      break;
    case "ArrowDown":
      i = br(r, 7);
      break;
    case "Home":
      i = br(r, -new Date(r.year, r.month, r.day).getDay());
      break;
    case "End":
      i = br(r, 6 - new Date(r.year, r.month, r.day).getDay());
      break;
    case "PageUp":
      i = Ss(r, n.shiftKey ? -12 : -1);
      break;
    case "PageDown":
      i = Ss(r, n.shiftKey ? 12 : 1);
      break;
  }
  return i ? Kn(i.year, i.month, i.day) : t;
}
const kh = {
  weekday: "long",
  year: "numeric",
  month: "long",
  day: "numeric"
};
function Mc(t, e, n, r) {
  return new Date(t, e, n).toLocaleDateString(r, kh);
}
function Sh(t, e) {
  const n = Nr(t);
  return n ? Mc(n.year, n.month, n.day, e) : t;
}
function mi(t, e, n) {
  return new Date(t, e, 1).toLocaleDateString(n, { month: "long", year: "numeric" });
}
function Nh(t) {
  try {
    return new Intl.RelativeTimeFormat(t, { numeric: "auto" }).format(0, "day");
  } catch {
    return "today";
  }
}
function Ch(t, e, n, r = {}) {
  const i = Mc(t, e, n, r.locale);
  return r.today ? `${i}, ${Nh(r.locale)}` : i;
}
const Mh = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"], Eh = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
function Bb({ selected: t, onChange: e, theme: n, showChips: r = !0, className: i = "", initialView: o }) {
  const s = rn(), a = n ?? (s == null ? void 0 : s.mode) ?? "light", l = /* @__PURE__ */ new Date(), c = (() => {
    if (!o) return l;
    const H = /* @__PURE__ */ new Date(o + "T00:00:00");
    return isNaN(H.getTime()) ? l : H;
  })(), u = Kn(l.getFullYear(), l.getMonth(), l.getDate()), [f, d] = ae(c.getFullYear()), [h, m] = ae(c.getMonth()), [g, b] = ae("days"), [v, y] = ae(null), [w, S] = ae(() => Kn(c.getFullYear(), c.getMonth(), c.getDate())), N = M(/* @__PURE__ */ new Map()), C = M(/* @__PURE__ */ new Map()), $ = M(/* @__PURE__ */ new Map()), E = M(null), k = M(null), T = M(null), A = je(() => new Set(t), [t]), D = (H) => {
    A.has(H) ? e(t.filter((pe) => pe !== H)) : e([...t, H]);
  }, Y = (H) => {
    const pe = t.indexOf(H);
    T.current = { index: Math.max(pe, 0), removedKey: H }, D(H);
  }, V = je(() => {
    const H = Tr(f, h), pe = new Date(f, h, 1).getDay(), _e = [];
    for (let Fe = 0; Fe < pe; Fe++) _e.push({ key: `pad-${Fe}`, day: 0, empty: !0 });
    for (let Fe = 1; Fe <= H; Fe++) _e.push({ key: Kn(f, h, Fe), day: Fe, empty: !1 });
    return _e;
  }, [f, h]), W = `${f}-${String(h + 1).padStart(2, "0")}-`, _ = (H) => H.startsWith(W), Q = t.find(_), B = _(w) ? w : _(u) ? u : Q ?? Kn(f, h, 1), te = (H) => {
    const pe = N.current.get(H);
    return pe ? (pe.focus(), !0) : !1;
  };
  de(() => {
    if (g !== "days") return;
    const H = E.current;
    if (!H) return;
    const pe = N.current.get(H);
    pe && (E.current = null, pe.focus());
  }, [g, f, h, V]), de(() => {
    if (g !== "months") return;
    const H = k.current;
    if (H == null) return;
    const pe = C.current.get(H);
    pe && (k.current = null, pe.focus());
  }, [g, f, h]), de(() => {
    const H = T.current;
    if (!H || t.includes(H.removedKey)) return;
    T.current = null;
    const pe = t[Math.min(H.index, t.length - 1)], _e = pe != null ? $.current.get(pe) : void 0;
    if (_e) {
      _e.focus();
      return;
    }
    if (g === "days") {
      const Fe = _(H.removedKey) ? H.removedKey : B;
      Fe !== w && S(Fe);
      const He = N.current.get(Fe);
      He && He.focus();
    } else {
      const Fe = C.current.get(h);
      Fe && Fe.focus();
    }
  }, [t, g, f, h, w, B]);
  const fe = (H) => d((pe) => Math.max(An, Math.min(Rn, pe + H))), be = (H) => {
    const pe = Cc(f, h, H);
    if (pe.year === f && pe.month === h) return;
    const _e = Nr(B), Fe = Math.min((_e == null ? void 0 : _e.day) ?? 1, Tr(pe.year, pe.month));
    d(pe.year), m(pe.month), S(Kn(pe.year, pe.month, Fe));
  }, R = () => {
    if (v === null) return;
    const H = parseInt(v, 10);
    !isNaN(H) && H >= An && H <= Rn && d(H), y(null);
  }, Le = () => {
    k.current = h, b("months");
  }, Be = (H) => {
    m(H), b("days");
    const pe = `${f}-${String(H + 1).padStart(2, "0")}-`;
    let Fe = t.find((He) => He.startsWith(pe)) ?? (f === l.getFullYear() && H === l.getMonth() ? u : Kn(f, H, 1));
    Nr(Fe) || (Fe = Kn(f, H, 1)), S(Fe), E.current = Fe;
  }, Ce = () => {
    d(l.getFullYear()), m(l.getMonth()), b("days"), S(u), E.current = u;
  }, ue = (H) => {
    const pe = Nr(H);
    pe && (S(H), pe.year !== f || pe.month !== h ? (E.current = H, d(pe.year), m(pe.month)) : te(H));
  }, Z = (H, pe) => {
    if (H.altKey || H.ctrlKey || H.metaKey || !xh(H.key)) return;
    H.preventDefault();
    const _e = wh(pe, H.key, { shiftKey: H.shiftKey });
    _e !== pe && ue(_e);
  }, ve = (H) => t.some((pe) => pe.startsWith(`${f}-${String(H + 1).padStart(2, "0")}`)), Re = Nt(), F = ie(4, 8, Re), G = ie(16, 20, Re), U = ie(10, 11, Re), ye = ie(6, 8, Re), xe = ie(12, 14, Re), ze = ie(6, 10, Re), ke = ie(12, 14, Re), O = ie(8, 12, Re), we = ie(10, 12, Re), le = ie(6, 10, Re), Ie = ie(2, 6, Re), j = ie(64, 80, Re), re = { padding: F }, he = { width: G, height: G }, ce = { fontSize: U, paddingTop: ye, paddingBottom: ye }, se = { fontSize: xe, paddingTop: ze, paddingBottom: ze }, Se = { fontSize: ke, paddingTop: O, paddingBottom: O }, ot = { fontSize: we, padding: `${Ie}px ${le}px` }, ht = "bg-[var(--ui-date-selected-bg)] text-[color:var(--ui-date-selected-text)] hover:bg-[var(--ui-date-selected-hover-bg)]", qe = "text-[color:var(--ui-text)] hover:bg-[var(--ui-card-hover)]";
  return /* @__PURE__ */ I("div", { "data-mode": a, "data-accent": s == null ? void 0 : s.accent, "data-surface": s == null ? void 0 : s.surface, className: `border rounded-lg overflow-hidden w-full border-[color:var(--ui-border-strong)] bg-[var(--ui-date-body-bg)] text-[color:var(--ui-text)] ${i}`, children: [
    /* @__PURE__ */ I("div", { className: "flex items-center justify-between px-3 py-2 border-b bg-[var(--ui-date-header-bg)] text-[color:var(--ui-date-header-text)] border-[color:var(--ui-border)]", children: [
      /* @__PURE__ */ p(
        "button",
        {
          type: "button",
          onClick: () => g === "months" ? fe(-1) : be(-1),
          style: re,
          className: "rounded transition-colors text-[color:var(--ui-date-header-muted)] hover:bg-[var(--ui-date-header-hover)] hover:text-[color:var(--ui-date-header-text)]",
          "aria-label": g === "months" ? "Previous year" : "Previous month",
          children: /* @__PURE__ */ p(Bl, { style: he })
        }
      ),
      g === "days" ? /* @__PURE__ */ p(
        "button",
        {
          type: "button",
          onClick: Le,
          "aria-label": `${mi(f, h)} — select year and month`,
          className: "text-sm font-semibold rounded px-2 py-0.5 transition-colors text-[color:var(--ui-date-header-text)] hover:bg-[var(--ui-date-header-hover)]",
          children: mi(f, h)
        }
      ) : /* @__PURE__ */ p(
        "input",
        {
          type: "text",
          inputMode: "numeric",
          "aria-label": "Year",
          value: v ?? String(f),
          onChange: (H) => y(H.target.value.replace(/\D/g, "").slice(0, 4)),
          onFocus: (H) => H.target.select(),
          onBlur: R,
          onKeyDown: (H) => {
            H.key === "Enter" && (H.preventDefault(), R()), H.key === "Escape" && y(null);
          },
          style: { width: j },
          className: "text-sm text-center font-semibold rounded outline-none py-0.5 bg-[var(--ui-date-header-hover)] text-[color:var(--ui-date-header-text)] ui-touch-editable"
        }
      ),
      /* @__PURE__ */ p(
        "button",
        {
          type: "button",
          onClick: () => g === "months" ? fe(1) : be(1),
          style: re,
          className: "rounded transition-colors text-[color:var(--ui-date-header-muted)] hover:bg-[var(--ui-date-header-hover)] hover:text-[color:var(--ui-date-header-text)]",
          "aria-label": g === "months" ? "Next year" : "Next month",
          children: /* @__PURE__ */ p(Co, { style: he })
        }
      )
    ] }),
    /* @__PURE__ */ p("div", { role: "status", "aria-live": "polite", "aria-atomic": "true", className: "ui-visually-hidden", children: mi(f, h) }),
    g === "months" ? /* @__PURE__ */ I("div", { children: [
      /* @__PURE__ */ p("div", { role: "group", "aria-label": "Months", className: "grid grid-cols-3 text-center", children: Eh.map((H, pe) => /* @__PURE__ */ I(
        "button",
        {
          ref: (_e) => {
            _e ? C.current.set(pe, _e) : C.current.delete(pe);
          },
          type: "button",
          onClick: () => Be(pe),
          "aria-label": mi(f, pe),
          "aria-current": pe === h ? "true" : void 0,
          style: Se,
          className: `relative font-medium transition-colors border-b border-[color:var(--ui-border)] ${pe === h ? ht : qe}`,
          children: [
            H,
            ve(pe) && /* @__PURE__ */ p("span", { className: `absolute bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full ${pe === h ? "bg-[var(--ui-date-selected-text)]" : "bg-[var(--ui-accent-solid)]"}` })
          ]
        },
        H
      )) }),
      /* @__PURE__ */ p("div", { className: "text-center border-t border-[color:var(--ui-border)]", children: /* @__PURE__ */ p(
        "button",
        {
          type: "button",
          onClick: Ce,
          style: { paddingTop: ze, paddingBottom: ze, fontSize: xe },
          className: "px-3 font-semibold rounded transition-colors text-[color:var(--ui-text-muted)] hover:text-[color:var(--ui-text-strong)] hover:bg-[var(--ui-card-hover)]",
          children: "Today"
        }
      ) })
    ] }) : /* @__PURE__ */ I(
      "div",
      {
        role: "group",
        "aria-label": mi(f, h),
        className: "grid grid-cols-7 text-center",
        children: [
          Mh.map((H) => /* @__PURE__ */ p("div", { "aria-hidden": "true", style: ce, className: "font-semibold uppercase tracking-wider border-b text-[color:var(--ui-text-faint)] border-[color:var(--ui-border)]", children: H }, H)),
          V.map((H) => H.empty ? /* @__PURE__ */ p("div", {}, H.key) : /* @__PURE__ */ p(
            "button",
            {
              ref: (pe) => {
                pe ? N.current.set(H.key, pe) : N.current.delete(H.key);
              },
              type: "button",
              onClick: () => D(H.key),
              onFocus: () => S(H.key),
              onKeyDown: (pe) => Z(pe, H.key),
              tabIndex: H.key === B ? 0 : -1,
              "aria-pressed": A.has(H.key),
              "aria-current": H.key === u ? "date" : void 0,
              "aria-label": Ch(f, h, H.day, { today: H.key === u }),
              style: se,
              className: `font-medium transition-colors border-b border-[color:var(--ui-border)] ${A.has(H.key) ? ht : qe}`,
              children: H.day
            },
            H.key
          ))
        ]
      }
    ),
    r && t.length > 0 && /* @__PURE__ */ I("div", { className: "px-3 py-2 border-t border-[color:var(--ui-border)] bg-[var(--ui-date-footer-bg)]", children: [
      /* @__PURE__ */ I("div", { className: "text-[10px] uppercase font-semibold tracking-wider mb-1.5 text-[color:var(--ui-text-muted)]", children: [
        t.length,
        " date",
        t.length !== 1 ? "s" : "",
        " selected"
      ] }),
      /* @__PURE__ */ p("div", { className: "flex flex-wrap gap-1", children: t.map((H) => {
        const pe = /* @__PURE__ */ new Date(H + "T00:00:00"), _e = pe.getFullYear() === l.getFullYear() ? pe.toLocaleString("default", { month: "short", day: "numeric" }) : pe.toLocaleString("default", { month: "short", day: "numeric", year: "numeric" });
        return /* @__PURE__ */ I(
          "button",
          {
            ref: (Fe) => {
              Fe ? $.current.set(H, Fe) : $.current.delete(H);
            },
            type: "button",
            onClick: () => Y(H),
            "aria-label": `Remove ${_e} — ${Sh(H)}`,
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
function Kb({
  items: t,
  selected: e,
  onToggle: n,
  title: r,
  onToggleAll: i,
  allSelected: o = !1,
  toggleAllLabel: s,
  emptyHint: a = "Nothing here",
  maxHeight: l,
  disabled: c = !1,
  checkPosition: u = "leading",
  theme: f,
  className: d = ""
}) {
  const h = (S) => e instanceof Set ? e.has(S) : e.includes(S), m = Nt(), g = ie(12, 16, m), b = ie(8, 12, m), v = ie(12, 14, m), y = ie(16, 20, m), w = r != null || i != null;
  return /* @__PURE__ */ I("div", { className: d, ...f ? { "data-theme": f } : {}, children: [
    w && /* @__PURE__ */ I("div", { className: "flex items-center justify-between ui-checklist-header", children: [
      r != null && /* @__PURE__ */ p("span", { className: "ui-checklist-title", children: r }),
      i != null && /* @__PURE__ */ p("button", { type: "button", disabled: c, onClick: i, className: "ui-checklist-toggleall", children: s ?? (o ? "Deselect all" : "Select all") })
    ] }),
    /* @__PURE__ */ I(
      "div",
      {
        className: `ui-checklist scrollbar-custom ${c ? "ui-checklist-disabled" : ""}`,
        style: l ? { maxHeight: l, overflowY: "auto" } : void 0,
        children: [
          t.map((S) => {
            const N = h(S.id), C = /* @__PURE__ */ p(Us, { checked: N, size: y });
            return /* @__PURE__ */ I(
              "button",
              {
                type: "button",
                disabled: c,
                onClick: () => n(S.id),
                "aria-pressed": N,
                className: `ui-checklist-item ${N ? "ui-checklist-item-checked" : ""}`,
                style: { padding: `${b}px ${g}px`, fontSize: v },
                ...S.dataProps,
                children: [
                  u === "leading" && C,
                  S.leading != null && /* @__PURE__ */ p("span", { className: "ui-checklist-leading", children: S.leading }),
                  /* @__PURE__ */ p("span", { className: "ui-checklist-label", children: S.label }),
                  S.secondary != null && /* @__PURE__ */ p("span", { className: "ui-checklist-secondary", children: S.secondary }),
                  u === "trailing" && /* @__PURE__ */ p("span", { className: "ml-auto flex shrink-0", children: C })
                ]
              },
              S.id
            );
          }),
          t.length === 0 && /* @__PURE__ */ p("div", { className: "ui-checklist-empty", children: a })
        ]
      }
    )
  ] });
}
function Hb({
  items: t,
  value: e,
  onChange: n,
  title: r,
  "aria-label": i,
  "aria-labelledby": o,
  emptyHint: s = "Nothing here",
  maxHeight: a,
  compact: l = !1,
  disabled: c = !1,
  theme: u,
  className: f = ""
}) {
  const d = Nt(), h = l ? 10 : ie(12, 16, d), m = l ? 6 : ie(8, 12, d), g = l ? 12 : ie(12, 14, d), b = l ? 14 : ie(16, 20, d), v = fr(), y = fr(), w = o ?? (r != null ? y : void 0);
  return /* @__PURE__ */ I("div", { className: f, ...u ? { "data-theme": u } : {}, children: [
    r != null && /* @__PURE__ */ p("div", { className: "flex items-center justify-between ui-checklist-header", children: /* @__PURE__ */ p("span", { id: y, className: "ui-checklist-title", children: r }) }),
    /* @__PURE__ */ I(
      "div",
      {
        role: "radiogroup",
        "aria-label": w ? void 0 : i,
        "aria-labelledby": w,
        className: `ui-checklist scrollbar-custom ${c ? "ui-checklist-disabled" : ""}`,
        style: a ? { maxHeight: a, overflowY: "auto" } : void 0,
        children: [
          t.map((S) => {
            const N = e === S.id;
            return /* @__PURE__ */ I(
              "label",
              {
                className: `ui-checklist-item ui-radio-item ${N ? "ui-checklist-item-checked" : ""}`,
                style: { padding: `${m}px ${h}px`, fontSize: g },
                children: [
                  /* @__PURE__ */ p(
                    "input",
                    {
                      type: "radio",
                      className: "ui-radio-input",
                      name: v,
                      value: String(S.id),
                      checked: N,
                      disabled: c,
                      onChange: () => n(S.id)
                    }
                  ),
                  /* @__PURE__ */ p("span", { className: "ui-radio-circle", style: { width: b, height: b }, "aria-hidden": !0, children: N && /* @__PURE__ */ p("span", { className: "ui-radio-dot" }) }),
                  S.leading != null && /* @__PURE__ */ p("span", { className: "ui-checklist-leading", children: S.leading }),
                  /* @__PURE__ */ p("span", { className: "ui-checklist-label", children: S.label }),
                  S.secondary != null && /* @__PURE__ */ p("span", { className: "ui-checklist-secondary", children: S.secondary })
                ]
              },
              S.id
            );
          }),
          t.length === 0 && /* @__PURE__ */ p("div", { className: "ui-checklist-empty", children: s })
        ]
      }
    )
  ] });
}
const _b = ({
  className: t,
  children: e,
  reference: n,
  placement: r = "top",
  anchorMode: i = "visible",
  offset: o = 8
}) => {
  const s = Fi(), { refs: a, floatingStyles: l } = Ld({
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
          if (i !== "visible") return {};
          const u = (y = c.elements.floating.ownerDocument) == null ? void 0 : y.defaultView;
          if (!u) return {};
          const f = c.rects.reference, d = Math.max(f.x, 0), h = Math.max(f.y, 0), m = Math.min(f.x + f.width, u.innerWidth), g = Math.min(f.y + f.height, u.innerHeight);
          if (m <= d || g <= h) return {};
          const b = r === "left" ? m - (f.x + f.width) : r === "right" ? d - f.x : 0, v = r === "top" ? h - f.y : r === "bottom" ? g - (f.y + f.height) : 0;
          return { x: c.x + b, y: c.y + v };
        }
      },
      _l(o),
      jl({ padding: 8 }),
      ql({ padding: 8 }),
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
          const f = c.rects.floating.width, d = c.rects.floating.height, h = Math.max(8, Math.min(c.x, u.innerWidth - f - 8)), m = Math.max(8, Math.min(c.y, u.innerHeight - d - 8));
          return { x: h, y: m };
        }
      }
    ],
    whileElementsMounted: Pd
  });
  return it(() => {
    n && a.setReference(n);
  }, [n, a]), /* @__PURE__ */ I(At, { children: [
    !n && /* @__PURE__ */ p("div", { ref: a.setReference, className: "ui-chrome-anchor", "aria-hidden": !0 }),
    s && Pi(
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
}, Th = 100;
let qr = null;
function Ah(t) {
  qr && qr !== t && qr(), qr = t;
}
function Ha(t) {
  qr === t && (qr = null);
}
function Rh(t, e) {
  if (!e || !Tt.isValidElement(t)) return {};
  const n = t.props;
  if (n["aria-label"] || n.title) return {};
  const r = n.children;
  if (typeof r == "string" ? r.trim().length > 0 : Array.isArray(r) ? r.some((s) => typeof s == "string" && s.trim().length > 0) : !1) return {};
  const o = e.split(`
`)[0].replace(/^•\s*/, "").trim().slice(0, 80);
  return o ? { "aria-label": o } : {};
}
const xr = ({ content: t, children: e }) => {
  const n = rn(), r = Nt(), i = ie(10, 12, r), o = ie(6, 6, r), s = ie(10, 12, r), a = { padding: `${o}px ${i}px`, fontSize: s }, l = Dr(), c = Fi(), u = fr(), [f, d] = ae(!1), [h, m] = ae({ x: 0, y: 0 }), [g, b] = ae(!1), v = M(null), y = M(null), w = M(null), S = M(!1), N = M(!1);
  de(() => {
    b(!0);
  }, []);
  const C = () => {
    if (!v.current) return;
    const _ = v.current.getBoundingClientRect();
    m({ x: _.left + _.width / 2, y: _.top });
  }, $ = () => {
    w.current && (clearTimeout(w.current), w.current = null);
  }, E = M(null);
  E.current || (E.current = () => {
    $(), S.current = !1, N.current = !1, d(!1), Ha(E.current);
  });
  const k = E.current, T = () => {
    $(), C(), d(!0), Ah(k);
  }, A = () => {
    $(), w.current = setTimeout(() => {
      w.current = null, !S.current && !N.current && k();
    }, Th);
  };
  de(() => () => {
    w.current && clearTimeout(w.current), Ha(k);
  }, [k]), de(() => (f && c && (C(), c.addEventListener("scroll", C, !0)), () => c == null ? void 0 : c.removeEventListener("scroll", C, !0)), [f]), de(() => {
    var B;
    if (!f) return;
    const _ = ((B = v.current) == null ? void 0 : B.ownerDocument) ?? document, Q = (te) => {
      var be, R;
      const fe = te.target;
      fe && ((be = v.current) != null && be.contains(fe) || (R = y.current) != null && R.contains(fe) || k());
    };
    return _.addEventListener("pointerdown", Q, !0), () => _.removeEventListener("pointerdown", Q, !0);
  }, [f, k]);
  const D = Rh(e, t), Y = Tt.isValidElement(e) ? e.props : null, V = t && Object.keys(D).length === 0 && !(Y != null && Y["aria-describedby"]) ? { "aria-describedby": u } : {}, W = Tt.isValidElement(e) ? Tt.cloneElement(e, { ...D, ...V }) : e;
  return /* @__PURE__ */ I(
    "div",
    {
      ref: v,
      className: "inline-flex",
      onMouseEnter: () => {
        S.current = !0, T();
      },
      onMouseLeave: () => {
        S.current = !1, N.current = !1, A();
      },
      onFocusCapture: (_) => {
        _.target !== _.currentTarget && (N.current = !0, T());
      },
      onBlurCapture: (_) => {
        _.relatedTarget && _.currentTarget.contains(_.relatedTarget) || (N.current = !1, A());
      },
      onKeyDown: (_) => {
        _.key !== "Escape" || _.defaultPrevented || k();
      },
      children: [
        W,
        g && Pi(
          /* @__PURE__ */ I(
            "div",
            {
              ref: y,
              id: u,
              role: "tooltip",
              hidden: !f,
              "data-mode": n == null ? void 0 : n.mode,
              "data-accent": n == null ? void 0 : n.accent,
              className: "ui-tooltip fixed rounded shadow-xl whitespace-nowrap leading-relaxed max-w-xs border border-[color:var(--ui-tooltip-border)] bg-[var(--ui-tooltip-bg)] text-[color:var(--ui-tooltip-text)] pointer-events-none",
              style: { ...a, left: h.x, top: h.y - 4, transform: "translate(-50%, -100%)", zIndex: 99999 },
              children: [
                t.split(`
• `).map((_, Q) => /* @__PURE__ */ p("div", { className: Q > 0 ? "mt-0.5 pt-0.5 border-t border-[color:var(--ui-tooltip-sep)]" : "", children: _ }, Q)),
                /* @__PURE__ */ p("div", { className: "absolute top-full left-1/2 -translate-x-1/2 -mt-px border-4 border-transparent border-t-[color:var(--ui-tooltip-bg)]" })
              ]
            }
          ),
          l ?? document.body
        )
      ]
    }
  );
}, Ih = 250;
function $h(t, e, n) {
  const [r, i] = Tt.useState(null), [o, s] = Tt.useState(!1), a = Tt.useRef(null), l = Tt.useRef(n);
  l.current = n;
  const c = Tt.useCallback(() => {
    var d;
    const f = (d = e.current) == null ? void 0 : d[l.current];
    f && i({ left: f.offsetLeft, width: f.offsetWidth });
  }, [e]);
  Tt.useLayoutEffect(() => {
    c();
  }, [n, c]), Tt.useLayoutEffect(() => {
    const f = t.current;
    if (!f) return;
    const d = () => {
      s(!0), a.current && clearTimeout(a.current), a.current = setTimeout(() => s(!1), Ih), c();
    }, h = new ResizeObserver(d);
    h.observe(f);
    for (const m of e.current ?? []) m && h.observe(m);
    return () => {
      h.disconnect(), a.current && (clearTimeout(a.current), a.current = null);
    };
  }, [t, e, c]);
  const u = Tt.useMemo(
    () => {
      var f;
      return typeof window < "u" && !!((f = window.matchMedia) != null && f.call(window, "(prefers-reduced-motion: reduce)").matches);
    },
    []
  );
  return {
    style: r ? { left: 0, width: r.width, transform: `translateX(${r.left}px)` } : null,
    motionClass: u || o ? "" : "transition-[transform,width] duration-200 ease-out"
  };
}
function Yo() {
  const t = Nt(), e = nt, n = e ? ie(28, 40, t) : 28, r = e ? ie(28, 40, t) : 28, i = e ? ie(10, 14, t) : 10, o = e ? ie(10, 14, t) : 10, s = e ? ie(8, 10, t) : 8;
  return {
    toggle: { width: n, height: n },
    control: { height: r, padding: `0 ${i}px`, fontSize: o },
    input: { height: r, padding: `0 ${s}px`, fontSize: nt ? "max(16px, 1rem)" : o }
  };
}
const jb = nt ? "text-xs font-semibold text-[color:var(--ui-label)] uppercase tracking-wider shrink-0 w-24" : "text-[9px] font-semibold text-[color:var(--ui-label)] uppercase tracking-wider shrink-0 w-16", Dh = nt ? "h-10 px-3.5 text-sm font-medium rounded bg-[var(--ui-btn-bg)] border border-[color:var(--ui-input-border)] text-[color:var(--ui-text)] hover:bg-[var(--ui-item-hover-bg)] disabled:opacity-30 flex items-center gap-2 transition-colors" : "h-7 px-2.5 text-[10px] font-medium rounded bg-[var(--ui-btn-bg)] border border-[color:var(--ui-input-border)] text-[color:var(--ui-text)] hover:bg-[var(--ui-item-hover-bg)] disabled:opacity-30 flex items-center gap-1.5 transition-colors", so = nt ? "h-10 px-3 text-sm font-medium rounded bg-[var(--ui-btn-bg)] border border-[color:var(--ui-input-border)] text-[color:var(--ui-text-muted)] hover:bg-[var(--ui-item-hover-bg)] disabled:opacity-25 flex items-center gap-1 transition-colors" : "h-7 px-2 text-[10px] font-medium rounded bg-[var(--ui-btn-bg)] border border-[color:var(--ui-input-border)] text-[color:var(--ui-text-muted)] hover:bg-[var(--ui-item-hover-bg)] disabled:opacity-25 flex items-center gap-0.5 transition-colors", Lh = "hover:bg-[var(--ui-danger-hover-bg)] hover:text-[color:var(--ui-danger-hover-text)]", qb = nt ? "h-10 w-10 rounded border flex items-center justify-center disabled:opacity-25 transition-colors" : "h-7 w-7 rounded border flex items-center justify-center disabled:opacity-25 transition-colors", Wb = "bg-[var(--ui-accent-selected-bg)] border-[var(--ui-border-strong)] text-[color:var(--ui-accent-selected-text)]", Vb = "bg-[var(--ui-btn-bg)] border-[color:var(--ui-input-border)] text-[color:var(--ui-text-faint)] hover:bg-[var(--ui-item-hover-bg)]", Ph = nt ? "h-10 px-2.5 text-sm bg-[var(--ui-input-bg)] border border-[color:var(--ui-input-border)] rounded text-[color:var(--ui-input-text)] placeholder:text-[color:var(--ui-text-disabled)] outline-none focus:border-[var(--ui-input-focus-border)] disabled:opacity-30" : "h-7 px-2 text-[10px] bg-[var(--ui-input-bg)] border border-[color:var(--ui-input-border)] rounded text-[color:var(--ui-input-text)] placeholder:text-[color:var(--ui-text-disabled)] outline-none focus:border-[var(--ui-input-focus-border)] disabled:opacity-30", Yb = nt ? "w-14 h-9 bg-[var(--ui-input-bg)] border border-[color:var(--ui-input-border)] rounded text-sm text-center text-[color:var(--ui-input-text)] outline-none focus:border-[var(--ui-input-focus-border)] shrink-0 read-only:opacity-50" : "w-10 h-6 bg-[var(--ui-input-bg)] border border-[color:var(--ui-input-border)] rounded text-[11px] text-center text-[color:var(--ui-input-text)] outline-none focus:border-[var(--ui-input-focus-border)] shrink-0 read-only:opacity-50", Ec = nt ? "w-px h-7 bg-[var(--ui-sep)] mx-1" : "w-px h-5 bg-[var(--ui-sep)] mx-0.5", zh = "inline-flex rounded-[var(--ui-radius-btn)] overflow-hidden border border-[var(--ui-border-strong)]", Oh = nt ? "h-10 px-3 text-sm rounded bg-[var(--ui-input-bg)] border border-[color:var(--ui-input-border)] text-[color:var(--ui-input-text)] hover:border-[var(--ui-input-focus-border)] disabled:opacity-30 disabled:pointer-events-none flex items-center justify-between gap-1" : "h-7 px-2.5 text-[10px] rounded bg-[var(--ui-input-bg)] border border-[color:var(--ui-input-border)] text-[color:var(--ui-input-text)] hover:border-[var(--ui-input-focus-border)] disabled:opacity-30 disabled:pointer-events-none flex items-center justify-between gap-1", ao = ({ onClick: t, disabled: e, title: n, className: r = Dh, children: i }) => {
  const o = Yo();
  return /* @__PURE__ */ p(xr, { content: n, children: /* @__PURE__ */ p("button", { onClick: t, disabled: e, "aria-label": n, style: o.control, className: `${r} ${e ? "disabled:opacity-30 disabled:pointer-events-none" : ""}`, children: i }) });
}, lo = {
  wrap: "border-[color:var(--ui-border-strong)] bg-[var(--ui-seg-track-bg)]",
  pill: "bg-[var(--ui-seg-pill)]",
  active: "text-[color:var(--ui-accent-pill-text)]",
  idle: "text-[color:var(--ui-text-muted)] hover:text-[color:var(--ui-text-strong)] hover:bg-[var(--ui-seg-hover)]"
}, Ub = ({ value: t, options: e, onChange: n, disabled: r, active: i, stretch: o, dense: s, variant: a = "chrome", theme: l, tablist: c, iconCollapse: u = !1, iconWithLabel: f = !0, ariaLabel: d }) => {
  const h = rn(), m = l ?? Ef(h), g = l === "blue" || l === "emerald" ? l : (h == null ? void 0 : h.accent) ?? "zinc", b = { "data-mode": m === "dark" ? "dark" : "light", "data-accent": g }, v = Yo(), y = Nt(), w = s && !nt ? 24 : v.control.height, S = ur({ px: 12, py: 6, fs: 12 }, { px: 16, py: 10, fs: 14 }), N = nt ? S : { padding: "0 12px", fontSize: 12, height: s ? 20 : 24 }, C = (A) => i ? i(A) : t === A, $ = Tt.useRef(null), E = Tt.useRef([]), k = Math.max(0, e.findIndex((A) => C(A.v))), T = $h($, E, k);
  return a === "track" ? /* @__PURE__ */ I(
    "div",
    {
      ref: $,
      role: c ? "tablist" : "group",
      "aria-label": d,
      ...b,
      className: `relative inline-flex items-center rounded-[var(--ui-radius-btn)] border p-0.5 ${nt ? "" : s ? "h-[26px]" : "h-[30px]"} ${o ? "w-full" : ""} ${lo.wrap}`,
      children: [
        T.style && /* @__PURE__ */ p(
          "span",
          {
            "aria-hidden": !0,
            className: `absolute rounded-[var(--ui-radius-inset)] ${lo.pill} ${T.motionClass}`,
            style: { ...T.style, top: 2, bottom: 2 }
          }
        ),
        e.map((A, D) => {
          const Y = C(A.v), V = u && !!A.icon;
          return /* @__PURE__ */ p(
            "button",
            {
              ref: (W) => {
                E.current[D] = W;
              },
              ...A.dataProps,
              type: "button",
              disabled: r,
              onClick: () => n(A.v),
              title: A.title,
              role: c ? "tab" : void 0,
              "aria-selected": c ? Y : void 0,
              "aria-pressed": c ? void 0 : Y,
              "aria-label": A.ariaLabel ?? (A.l ? void 0 : A.title),
              style: N,
              className: `relative z-10 inline-flex cursor-pointer select-none items-center justify-center whitespace-nowrap rounded-[var(--ui-radius-inset)] font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-30 ${V ? "group gap-0" : "gap-1.5"} ${o ? "flex-1" : ""} ${Y ? lo.active : lo.idle}`,
              children: /* @__PURE__ */ p(
                fc,
                {
                  icon: A.icon,
                  collapse: V,
                  iconWithLabel: f,
                  active: Y,
                  gap: ie(6, 8, y),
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
    /* @__PURE__ */ I("div", { ref: $, ...b, className: `relative ${zh} bg-[var(--ui-seg-track-bg)]${o ? " w-full" : ""}`, children: [
      T.style && /* @__PURE__ */ p(
        "span",
        {
          "aria-hidden": !0,
          className: `absolute bg-[var(--ui-accent-pill-bg)] ${T.motionClass}`,
          style: { ...T.style, top: 0, bottom: 0 }
        }
      ),
      e.map((A, D) => {
        const Y = C(A.v);
        return /* @__PURE__ */ I(
          "button",
          {
            ref: (V) => {
              E.current[D] = V;
            },
            ...A.dataProps,
            disabled: r,
            onClick: () => n(A.v),
            title: A.title,
            style: { ...v.control, height: w },
            className: `relative z-10 font-medium transition-colors disabled:opacity-30 ${o ? "flex-1" : ""} ${Y ? "text-[color:var(--ui-accent-pill-text)]" : "text-[color:var(--ui-text-muted)] hover:bg-[var(--ui-accent-hover-bg)]"} ${A.v !== e[e.length - 1].v ? "border-r border-[var(--ui-border)]" : ""}`,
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
}, Jb = ({ children: t }) => /* @__PURE__ */ I("div", { className: "flex items-center gap-2 min-w-max", children: [
  /* @__PURE__ */ p("span", { className: nt ? "text-xs font-semibold text-[color:var(--ui-label)] uppercase tracking-wider" : "text-[9px] font-semibold text-[color:var(--ui-label)] uppercase tracking-wider", children: t }),
  /* @__PURE__ */ p("div", { className: "h-px bg-[var(--ui-sep)]", style: { minWidth: 24, flex: 1 } })
] }), Fh = "text-[10px] font-medium text-[color:var(--ui-label)] uppercase tracking-wider mb-1", Bh = "text-[10px] font-medium text-[color:var(--ui-label)] uppercase tracking-wider w-28 shrink-0", Gb = ({ label: t, children: e, tall: n }) => /* @__PURE__ */ I("div", { className: n ? "flex flex-col gap-1 py-0.5" : "flex items-center gap-2 py-0.5", children: [
  t && /* @__PURE__ */ p("span", { className: n ? Fh : Bh, children: t }),
  e
] }), Xb = ({ leading: t, trailing: e, className: n = "" }) => /* @__PURE__ */ I("div", { className: `flex flex-wrap items-center gap-1.5 px-2.5 py-1.5 rounded-md bg-[var(--ui-card-bg)] border border-[color:var(--ui-card-border)] min-w-0 ${n}`, children: [
  t,
  e && /* @__PURE__ */ p("div", { className: "ml-auto flex flex-wrap items-center justify-end gap-1", children: e })
] }), Zb = ({ readOnly: t, onDuplicate: e, onRemove: n, onMove: r, compact: i }) => (
  // One unbreakable cluster: when a header's trailing wraps, the move pair and
  // the duplicate/delete pair stay together (no orphaned icons on a line).
  /* @__PURE__ */ I("div", { className: "flex items-center gap-1 shrink-0", children: [
    /* @__PURE__ */ p(ao, { onClick: () => r(-1), disabled: t, title: "Move up", className: so, children: /* @__PURE__ */ p(vd, { className: "w-2.5 h-2.5" }) }),
    /* @__PURE__ */ p(ao, { onClick: () => r(1), disabled: t, title: "Move down", className: so, children: /* @__PURE__ */ p(bd, { className: "w-2.5 h-2.5" }) }),
    /* @__PURE__ */ p(ao, { onClick: e, disabled: t, title: "Duplicate", className: so, children: /* @__PURE__ */ p(Fl, { className: "w-2.5 h-2.5" }) }),
    /* @__PURE__ */ p("div", { className: Ec }),
    /* @__PURE__ */ p(ao, { onClick: n, disabled: t, title: "Delete", className: `${so} ${Lh}`, children: /* @__PURE__ */ p(ys, { className: "w-2.5 h-2.5" }) })
  ] })
);
var _a = Object.defineProperty, Kh = (t, e) => {
  let n = {};
  for (var r in t) _a(n, r, {
    get: t[r],
    enumerable: !0
  });
  return _a(n, Symbol.toStringTag, { value: "Module" }), n;
};
function an(t) {
  this.content = t;
}
an.prototype = {
  constructor: an,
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
    var r = n && n != t ? this.remove(n) : this, i = r.find(t), o = r.content.slice();
    return i == -1 ? o.push(n || t, e) : (o[i + 1] = e, n && (o[i] = n)), new an(o);
  },
  // :: (string) → OrderedMap
  // Return a map with the given key removed, if it existed.
  remove: function(t) {
    var e = this.find(t);
    if (e == -1) return this;
    var n = this.content.slice();
    return n.splice(e, 2), new an(n);
  },
  // :: (string, any) → OrderedMap
  // Add a new key to the start of the map.
  addToStart: function(t, e) {
    return new an([t, e].concat(this.remove(t).content));
  },
  // :: (string, any) → OrderedMap
  // Add a new key to the end of the map.
  addToEnd: function(t, e) {
    var n = this.remove(t).content.slice();
    return n.push(t, e), new an(n);
  },
  // :: (string, string, any) → OrderedMap
  // Add a key after the given key. If `place` is not found, the new
  // key is added to the end.
  addBefore: function(t, e, n) {
    var r = this.remove(e), i = r.content.slice(), o = r.find(t);
    return i.splice(o == -1 ? i.length : o, 0, e, n), new an(i);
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
    return t = an.from(t), t.size ? new an(t.content.concat(this.subtract(t).content)) : this;
  },
  // :: (union<Object, OrderedMap>) → OrderedMap
  // Create a new map by appending the keys in this map that don't
  // appear in `map` after the keys in `map`.
  append: function(t) {
    return t = an.from(t), t.size ? new an(this.subtract(t).content.concat(t.content)) : this;
  },
  // :: (union<Object, OrderedMap>) → OrderedMap
  // Create a map containing all the keys in this map that don't
  // appear in `map`.
  subtract: function(t) {
    var e = this;
    t = an.from(t);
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
an.from = function(t) {
  if (t instanceof an) return t;
  var e = [];
  if (t) for (var n in t) e.push(n, t[n]);
  return new an(e);
};
function Tc(t, e, n) {
  for (let r = 0; ; r++) {
    if (r == t.childCount || r == e.childCount)
      return t.childCount == e.childCount ? null : n;
    let i = t.child(r), o = e.child(r);
    if (i == o) {
      n += i.nodeSize;
      continue;
    }
    if (!i.sameMarkup(o))
      return n;
    if (i.isText && i.text != o.text) {
      let s = i.text, a = o.text, l = 0;
      for (; s[l] == a[l]; l++)
        n++;
      return l && l < s.length && l < a.length && Ic(s.charCodeAt(l - 1)) && Rc(s.charCodeAt(l)) && n--, n;
    }
    if (i.content.size || o.content.size) {
      let s = Tc(i.content, o.content, n + 1);
      if (s != null)
        return s;
    }
    n += i.nodeSize;
  }
}
function Ac(t, e, n, r) {
  for (let i = t.childCount, o = e.childCount; ; ) {
    if (i == 0 || o == 0)
      return i == o ? null : { a: n, b: r };
    let s = t.child(--i), a = e.child(--o), l = s.nodeSize;
    if (s == a) {
      n -= l, r -= l;
      continue;
    }
    if (!s.sameMarkup(a))
      return { a: n, b: r };
    if (s.isText && s.text != a.text) {
      let c = s.text, u = a.text, f = c.length, d = u.length;
      for (; f > 0 && d > 0 && c[f - 1] == u[d - 1]; )
        f--, d--, n--, r--;
      return f && d && f < c.length && Ic(c.charCodeAt(f - 1)) && Rc(c.charCodeAt(f)) && (n++, r++), { a: n, b: r };
    }
    if (s.content.size || a.content.size) {
      let c = Ac(s.content, a.content, n - 1, r - 1);
      if (c)
        return c;
    }
    n -= l, r -= l;
  }
}
function Rc(t) {
  return t >= 56320 && t < 57344;
}
function Ic(t) {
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
  nodesBetween(e, n, r, i = 0, o) {
    for (let s = 0, a = 0; a < n; s++) {
      let l = this.content[s], c = a + l.nodeSize;
      if (c > e && r(l, i + a, o || null, s) !== !1 && l.content.size) {
        let u = a + 1;
        l.nodesBetween(Math.max(0, e - u), Math.min(l.content.size, n - u), r, i + u);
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
  textBetween(e, n, r, i) {
    let o = "", s = !0;
    return this.nodesBetween(e, n, (a, l) => {
      let c = a.isText ? a.text.slice(Math.max(e, l) - l, n - l) : a.isLeaf ? i ? typeof i == "function" ? i(a) : i : a.type.spec.leafText ? a.type.spec.leafText(a) : "" : "";
      a.isBlock && (a.isLeaf && c || a.isTextblock) && r && (s ? s = !1 : o += r), o += c;
    }, 0), o;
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
    let n = this.lastChild, r = e.firstChild, i = this.content.slice(), o = 0;
    for (n.isText && n.sameMarkup(r) && (i[i.length - 1] = n.withText(n.text + r.text), o = 1); o < e.content.length; o++)
      i.push(e.content[o]);
    return new me(i, this.size + e.size);
  }
  /**
  Cut out the sub-fragment between the two given positions.
  */
  cut(e, n = this.size) {
    if (e == 0 && n == this.size)
      return this;
    let r = [], i = 0;
    if (n > e)
      for (let o = 0, s = 0; s < n; o++) {
        let a = this.content[o], l = s + a.nodeSize;
        l > e && ((s < e || l > n) && (a.isText ? a = a.cut(Math.max(0, e - s), Math.min(a.text.length, n - s)) : a = a.cut(Math.max(0, e - s - 1), Math.min(a.content.size, n - s - 1))), r.push(a), i += a.nodeSize), s = l;
      }
    return new me(r, i);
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
    let i = this.content.slice(), o = this.size + n.nodeSize - r.nodeSize;
    return i[e] = n, new me(i, o);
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
      let i = this.content[n];
      e(i, r, n), r += i.nodeSize;
    }
  }
  /**
  Find the first position at which this fragment and another
  fragment differ, or `null` if they are the same.
  */
  findDiffStart(e, n = 0) {
    return Tc(this, e, n);
  }
  /**
  Find the first position, searching from the end, at which this
  fragment and the given fragment differ, or `null` if they are
  the same. Since this position will not be the same in both
  nodes, an object with two separate positions is returned.
  */
  findDiffEnd(e, n = this.size, r = e.size) {
    return Ac(this, e, n, r);
  }
  /**
  Find the index and inner offset corresponding to a given relative
  position in this fragment. The result object will be reused
  (overwritten) the next time the function is called. @internal
  */
  findIndex(e) {
    if (e == 0)
      return co(0, e);
    if (e == this.size)
      return co(this.content.length, e);
    if (e > this.size || e < 0)
      throw new RangeError(`Position ${e} outside of fragment (${this})`);
    for (let n = 0, r = 0; ; n++) {
      let i = this.child(n), o = r + i.nodeSize;
      if (o >= e)
        return o == e ? co(n + 1, o) : co(n, r);
      r = o;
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
    for (let i = 0; i < e.length; i++) {
      let o = e[i];
      r += o.nodeSize, i && o.isText && e[i - 1].sameMarkup(o) ? (n || (n = e.slice(0, i)), n[n.length - 1] = o.withText(n[n.length - 1].text + o.text)) : n && n.push(o);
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
const is = { index: 0, offset: 0 };
function co(t, e) {
  return is.index = t, is.offset = e, is;
}
function $o(t, e) {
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
      if (!$o(t[r], e[r]))
        return !1;
  } else {
    for (let r in t)
      if (!(r in e) || !$o(t[r], e[r]))
        return !1;
    for (let r in e)
      if (!(r in t))
        return !1;
  }
  return !0;
}
let $t = class Ns {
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
    for (let i = 0; i < e.length; i++) {
      let o = e[i];
      if (this.eq(o))
        return e;
      if (this.type.excludes(o.type))
        n || (n = e.slice(0, i));
      else {
        if (o.type.excludes(this.type))
          return e;
        !r && o.type.rank > this.type.rank && (n || (n = e.slice(0, i)), n.push(this), r = !0), n && n.push(o);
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
    return this == e || this.type == e.type && $o(this.attrs, e.attrs);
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
      return Ns.none;
    if (e instanceof Ns)
      return [e];
    let n = e.slice();
    return n.sort((r, i) => r.type.rank - i.type.rank), n;
  }
};
$t.none = [];
class Ei extends Error {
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
    let r = Dc(this.content, e + this.openStart, n, this.openStart + 1, this.openEnd + 1);
    return r && new De(r, this.openStart, this.openEnd);
  }
  /**
  @internal
  */
  removeBetween(e, n) {
    return new De($c(this.content, e + this.openStart, n + this.openStart), this.openStart, this.openEnd);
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
    let r = n.openStart || 0, i = n.openEnd || 0;
    if (typeof r != "number" || typeof i != "number")
      throw new RangeError("Invalid input for Slice.fromJSON");
    return new De(me.fromJSON(e, n.content), r, i);
  }
  /**
  Create a slice from a fragment by taking the maximum possible
  open value on both side of the fragment.
  */
  static maxOpen(e, n = !0) {
    let r = 0, i = 0;
    for (let o = e.firstChild; o && !o.isLeaf && (n || !o.type.spec.isolating); o = o.firstChild)
      r++;
    for (let o = e.lastChild; o && !o.isLeaf && (n || !o.type.spec.isolating); o = o.lastChild)
      i++;
    return new De(e, r, i);
  }
}
De.empty = new De(me.empty, 0, 0);
function $c(t, e, n) {
  let { index: r, offset: i } = t.findIndex(e), o = t.maybeChild(r), { index: s, offset: a } = t.findIndex(n);
  if (i == e || o.isText) {
    if (a != n && !t.child(s).isText)
      throw new RangeError("Removing non-flat range");
    return t.cut(0, e).append(t.cut(n));
  }
  if (r != s)
    throw new RangeError("Removing non-flat range");
  return t.replaceChild(r, o.copy($c(o.content, e - i - 1, n - i - 1)));
}
function Dc(t, e, n, r, i, o) {
  let { index: s, offset: a } = t.findIndex(e), l = t.maybeChild(s);
  if (a == e || l.isText)
    return o && r <= 0 && i <= 0 && !o.canReplace(s, s, n) ? null : t.cut(0, e).append(n).append(t.cut(e));
  let c = Dc(l.content, e - a - 1, n, s == 0 ? r - 1 : 0, s == t.childCount - 1 ? i - 1 : 0, l);
  return c && t.replaceChild(s, l.copy(c));
}
function Hh(t, e, n) {
  if (n.openStart > t.depth)
    throw new Ei("Inserted content deeper than insertion position");
  if (t.depth - n.openStart != e.depth - n.openEnd)
    throw new Ei("Inconsistent open depths");
  return Lc(t, e, n, 0);
}
function Lc(t, e, n, r) {
  let i = t.index(r), o = t.node(r);
  if (i == e.index(r) && r < t.depth - n.openStart) {
    let s = Lc(t, e, n, r + 1);
    return o.copy(o.content.replaceChild(i, s));
  } else if (n.content.size)
    if (!n.openStart && !n.openEnd && t.depth == r && e.depth == r) {
      let s = t.parent, a = s.content;
      return Mr(s, a.cut(0, t.parentOffset).append(n.content).append(a.cut(e.parentOffset)));
    } else {
      let { start: s, end: a } = _h(n, t);
      return Mr(o, zc(t, s, a, e, r));
    }
  else return Mr(o, Do(t, e, r));
}
function Pc(t, e) {
  if (!e.type.compatibleContent(t.type))
    throw new Ei("Cannot join " + e.type.name + " onto " + t.type.name);
}
function Cs(t, e, n) {
  let r = t.node(n);
  return Pc(r, e.node(n)), r;
}
function Cr(t, e) {
  let n = e.length - 1;
  n >= 0 && t.isText && t.sameMarkup(e[n]) ? e[n] = t.withText(e[n].text + t.text) : e.push(t);
}
function ki(t, e, n, r) {
  let i = (e || t).node(n), o = 0, s = e ? e.index(n) : i.childCount;
  t && (o = t.index(n), t.depth > n ? o++ : t.textOffset && (Cr(t.nodeAfter, r), o++));
  for (let a = o; a < s; a++)
    Cr(i.child(a), r);
  e && e.depth == n && e.textOffset && Cr(e.nodeBefore, r);
}
function Mr(t, e) {
  if (!t.type.validContent(e))
    throw new Ei("Invalid content for node " + t.type.name);
  return t.copy(e);
}
function zc(t, e, n, r, i) {
  let o = t.depth > i && Cs(t, e, i + 1), s = r.depth > i && Cs(n, r, i + 1), a = [];
  return ki(null, t, i, a), o && s && e.index(i) == n.index(i) ? (Pc(o, s), Cr(Mr(o, zc(t, e, n, r, i + 1)), a)) : (o && Cr(Mr(o, Do(t, e, i + 1)), a), ki(e, n, i, a), s && Cr(Mr(s, Do(n, r, i + 1)), a)), ki(r, null, i, a), new me(a);
}
function Do(t, e, n) {
  let r = [];
  if (ki(null, t, n, r), t.depth > n) {
    let i = Cs(t, e, n + 1);
    Cr(Mr(i, Do(t, e, n + 1)), r);
  }
  return ki(e, null, n, r), new me(r);
}
function _h(t, e) {
  let n = e.depth - t.openStart, i = e.node(n).copy(t.content);
  for (let o = n - 1; o >= 0; o--)
    i = e.node(o).copy(me.from(i));
  return {
    start: i.resolveNoCache(t.openStart + n),
    end: i.resolveNoCache(i.content.size - t.openEnd - n)
  };
}
class Ti {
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
    let r = this.pos - this.path[this.path.length - 1], i = e.child(n);
    return r ? e.child(n).cut(r) : i;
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
    let r = this.path[n * 3], i = n == 0 ? 0 : this.path[n * 3 - 1] + 1;
    for (let o = 0; o < e; o++)
      i += r.child(o).nodeSize;
    return i;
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
    let r = e.maybeChild(n - 1), i = e.maybeChild(n);
    if (!r) {
      let a = r;
      r = i, i = a;
    }
    let o = r.marks;
    for (var s = 0; s < o.length; s++)
      o[s].type.spec.inclusive === !1 && (!i || !o[s].isInSet(i.marks)) && (o = o[s--].removeFromSet(o));
    return o;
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
    let r = n.marks, i = e.parent.maybeChild(e.index());
    for (var o = 0; o < r.length; o++)
      r[o].type.spec.inclusive === !1 && (!i || !r[o].isInSet(i.marks)) && (r = r[o--].removeFromSet(r));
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
        return new Lo(this, e, r);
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
    let r = [], i = 0, o = n;
    for (let s = e; ; ) {
      let { index: a, offset: l } = s.content.findIndex(o), c = o - l;
      if (r.push(s, a, i + l), !c || (s = s.child(a), s.isText))
        break;
      o = c - 1, i += l + 1;
    }
    return new Ti(n, r, o);
  }
  /**
  @internal
  */
  static resolveCached(e, n) {
    let r = ja.get(e);
    if (r)
      for (let o = 0; o < r.elts.length; o++) {
        let s = r.elts[o];
        if (s.pos == n)
          return s;
      }
    else
      ja.set(e, r = new jh());
    let i = r.elts[r.i] = Ti.resolve(e, n);
    return r.i = (r.i + 1) % qh, i;
  }
}
class jh {
  constructor() {
    this.elts = [], this.i = 0;
  }
}
const qh = 12, ja = /* @__PURE__ */ new WeakMap();
class Lo {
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
const Wh = /* @__PURE__ */ Object.create(null);
let Jr = class Ms {
  /**
  @internal
  */
  constructor(e, n, r, i = $t.none) {
    this.type = e, this.attrs = n, this.marks = i, this.content = r || me.empty;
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
  nodesBetween(e, n, r, i = 0) {
    this.content.nodesBetween(e, n, r, i, this);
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
  textBetween(e, n, r, i) {
    return this.content.textBetween(e, n, r, i);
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
    return this.type == e && $o(this.attrs, n || e.defaultAttrs || Wh) && $t.sameSet(this.marks, r || $t.none);
  }
  /**
  Create a new node with the same markup as this node, containing
  the given content (or empty, if no content is given).
  */
  copy(e = null) {
    return e == this.content ? this : new Ms(this.type, this.attrs, e, this.marks);
  }
  /**
  Create a copy of this node, with the given set of marks instead
  of the node's own marks.
  */
  mark(e) {
    return e == this.marks ? this : new Ms(this.type, this.attrs, this.content, e);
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
    let i = this.resolve(e), o = this.resolve(n), s = r ? 0 : i.sharedDepth(n), a = i.start(s), c = i.node(s).content.cut(i.pos - a, o.pos - a);
    return new De(c, i.depth - s, o.depth - s);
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
    return Hh(this.resolve(e), this.resolve(n), r);
  }
  /**
  Find the node directly after the given position.
  */
  nodeAt(e) {
    for (let n = this; ; ) {
      let { index: r, offset: i } = n.content.findIndex(e);
      if (n = n.maybeChild(r), !n)
        return null;
      if (i == e || n.isText)
        return n;
      e -= i + 1;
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
    let i = this.content.child(n - 1);
    return { node: i, index: n - 1, offset: r - i.nodeSize };
  }
  /**
  Resolve the given position in the document, returning an
  [object](https://prosemirror.net/docs/ref/#model.ResolvedPos) with information about its context.
  */
  resolve(e) {
    return Ti.resolveCached(this, e);
  }
  /**
  @internal
  */
  resolveNoCache(e) {
    return Ti.resolve(this, e);
  }
  /**
  Test whether a given mark or mark type occurs in this document
  between the two given positions.
  */
  rangeHasMark(e, n, r) {
    let i = !1;
    return n > e && this.nodesBetween(e, n, (o) => (r.isInSet(o.marks) && (i = !0), !i)), i;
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
    return this.content.size && (e += "(" + this.content.toStringInner() + ")"), Oc(this.marks, e);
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
  canReplace(e, n, r = me.empty, i = 0, o = r.childCount) {
    let s = this.contentMatchAt(e).matchFragment(r, i, o), a = s && s.matchFragment(this.content, n);
    if (!a || !a.validEnd)
      return !1;
    for (let l = i; l < o; l++)
      if (!this.type.allowsMarks(r.child(l).marks))
        return !1;
    return !0;
  }
  /**
  Test whether replacing the range `from` to `to` (by index) with
  a node of the given type would leave the node's content valid.
  */
  canReplaceWith(e, n, r, i) {
    if (i && !this.type.allowsMarks(i))
      return !1;
    let o = this.contentMatchAt(e).matchType(r), s = o && o.matchFragment(this.content, n);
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
    this.type.checkContent(this.content), qa(this.type.attrs, this.attrs, "node", this.type.name);
    let e = $t.none;
    for (let n = 0; n < this.marks.length; n++) {
      let r = this.marks[n];
      qa(r.type.attrs, r.attrs, "mark", r.type.name), e = r.addToSet(e);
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
    let i = me.fromJSON(e, n.content);
    return e.nodeType(n.type).create(n.attrs, i, r);
  }
};
Jr.prototype.text = void 0;
class Po extends Jr {
  /**
  @internal
  */
  constructor(e, n, r, i) {
    if (super(e, n, null, i), !r)
      throw new RangeError("Empty text nodes are not allowed");
    this.text = r;
  }
  toString() {
    return this.type.spec.toDebugString ? this.type.spec.toDebugString(this) : Oc(this.marks, JSON.stringify(this.text));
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
    return e == this.marks ? this : new Po(this.type, this.attrs, this.text, e);
  }
  withText(e) {
    return e == this.text ? this : new Po(this.type, this.attrs, e, this.marks);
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
function Oc(t, e) {
  for (let n = t.length - 1; n >= 0; n--)
    e = t[n].type.name + "(" + e + ")";
  return e;
}
function qa(t, e, n, r) {
  for (let i in e)
    if (!(i in t))
      throw new RangeError(`Unsupported attribute ${i} for ${n} of type ${r}`);
  for (let i in t)
    t[i].validate && t[i].validate(e[i]);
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
    let r = new Vh(e, n);
    if (r.next == null)
      return Ar.empty;
    let i = Fc(r);
    r.next && r.err("Unexpected trailing text");
    let o = Qh(Zh(i));
    return ep(o, r), o;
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
    let i = this;
    for (let o = n; i && o < r; o++)
      i = i.matchType(e.child(o).type);
    return i;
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
    let i = [this];
    function o(s, a) {
      let l = s.matchFragment(e, r);
      if (l && (!n || l.validEnd))
        return me.from(a.map((c) => c.createAndFill()));
      for (let c = 0; c < s.next.length; c++) {
        let { type: u, next: f } = s.next[c];
        if (!(u.isText || u.hasRequiredAttrs()) && i.indexOf(f) == -1) {
          i.push(f);
          let d = o(f, a.concat(u));
          if (d)
            return d;
        }
      }
      return null;
    }
    return o(this, []);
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
      let i = r.shift(), o = i.match;
      if (o.matchType(e)) {
        let s = [];
        for (let a = i; a.type; a = a.via)
          s.push(a.type);
        return s.reverse();
      }
      for (let s = 0; s < o.next.length; s++) {
        let { type: a, next: l } = o.next[s];
        !a.isLeaf && !a.hasRequiredAttrs() && !(a.name in n) && (!i.type || l.validEnd) && (r.push({ match: a.contentMatch, type: a, via: i }), n[a.name] = !0);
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
      for (let i = 0; i < r.next.length; i++)
        e.indexOf(r.next[i].next) == -1 && n(r.next[i].next);
    }
    return n(this), e.map((r, i) => {
      let o = i + (r.validEnd ? "*" : " ") + " ";
      for (let s = 0; s < r.next.length; s++)
        o += (s ? ", " : "") + r.next[s].type.name + "->" + e.indexOf(r.next[s].next);
      return o;
    }).join(`
`);
  }
}
Ar.empty = new Ar(!0);
class Vh {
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
function Fc(t) {
  let e = [];
  do
    e.push(Yh(t));
  while (t.eat("|"));
  return e.length == 1 ? e[0] : { type: "choice", exprs: e };
}
function Yh(t) {
  let e = [];
  do
    e.push(Uh(t));
  while (t.next && t.next != ")" && t.next != "|");
  return e.length == 1 ? e[0] : { type: "seq", exprs: e };
}
function Uh(t) {
  let e = Xh(t);
  for (; ; )
    if (t.eat("+"))
      e = { type: "plus", expr: e };
    else if (t.eat("*"))
      e = { type: "star", expr: e };
    else if (t.eat("?"))
      e = { type: "opt", expr: e };
    else if (t.eat("{"))
      e = Jh(t, e);
    else
      break;
  return e;
}
function Wa(t) {
  /\D/.test(t.next) && t.err("Expected number, got '" + t.next + "'");
  let e = Number(t.next);
  return t.pos++, e;
}
function Jh(t, e) {
  let n = Wa(t), r = n;
  return t.eat(",") && (t.next != "}" ? r = Wa(t) : r = -1), t.eat("}") || t.err("Unclosed braced range"), { type: "range", min: n, max: r, expr: e };
}
function Gh(t, e) {
  let n = t.nodeTypes, r = n[e];
  if (r)
    return [r];
  let i = [];
  for (let o in n) {
    let s = n[o];
    s.isInGroup(e) && i.push(s);
  }
  return i.length == 0 && t.err("No node type or group '" + e + "' found"), i;
}
function Xh(t) {
  if (t.eat("(")) {
    let e = Fc(t);
    return t.eat(")") || t.err("Missing closing paren"), e;
  } else if (/\W/.test(t.next))
    t.err("Unexpected token '" + t.next + "'");
  else {
    let e = Gh(t, t.next).map((n) => (t.inline == null ? t.inline = n.isInline : t.inline != n.isInline && t.err("Mixing inline and block content"), { type: "name", value: n }));
    return t.pos++, e.length == 1 ? e[0] : { type: "choice", exprs: e };
  }
}
function Zh(t) {
  let e = [[]];
  return i(o(t, 0), n()), e;
  function n() {
    return e.push([]) - 1;
  }
  function r(s, a, l) {
    let c = { term: l, to: a };
    return e[s].push(c), c;
  }
  function i(s, a) {
    s.forEach((l) => l.to = a);
  }
  function o(s, a) {
    if (s.type == "choice")
      return s.exprs.reduce((l, c) => l.concat(o(c, a)), []);
    if (s.type == "seq")
      for (let l = 0; ; l++) {
        let c = o(s.exprs[l], a);
        if (l == s.exprs.length - 1)
          return c;
        i(c, a = n());
      }
    else if (s.type == "star") {
      let l = n();
      return r(a, l), i(o(s.expr, l), l), [r(l)];
    } else if (s.type == "plus") {
      let l = n();
      return i(o(s.expr, a), l), i(o(s.expr, l), l), [r(l)];
    } else {
      if (s.type == "opt")
        return [r(a)].concat(o(s.expr, a));
      if (s.type == "range") {
        let l = a;
        for (let c = 0; c < s.min; c++) {
          let u = n();
          i(o(s.expr, l), u), l = u;
        }
        if (s.max == -1)
          i(o(s.expr, l), l);
        else
          for (let c = s.min; c < s.max; c++) {
            let u = n();
            r(l, u), i(o(s.expr, l), u), l = u;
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
function Bc(t, e) {
  return e - t;
}
function Va(t, e) {
  let n = [];
  return r(e), n.sort(Bc);
  function r(i) {
    let o = t[i];
    if (o.length == 1 && !o[0].term)
      return r(o[0].to);
    n.push(i);
    for (let s = 0; s < o.length; s++) {
      let { term: a, to: l } = o[s];
      !a && n.indexOf(l) == -1 && r(l);
    }
  }
}
function Qh(t) {
  let e = /* @__PURE__ */ Object.create(null);
  return n(Va(t, 0));
  function n(r) {
    let i = [];
    r.forEach((s) => {
      t[s].forEach(({ term: a, to: l }) => {
        if (!a)
          return;
        let c;
        for (let u = 0; u < i.length; u++)
          i[u][0] == a && (c = i[u][1]);
        Va(t, l).forEach((u) => {
          c || i.push([a, c = []]), c.indexOf(u) == -1 && c.push(u);
        });
      });
    });
    let o = e[r.join(",")] = new Ar(r.indexOf(t.length - 1) > -1);
    for (let s = 0; s < i.length; s++) {
      let a = i[s][1].sort(Bc);
      o.next.push({ type: i[s][0], next: e[a.join(",")] || n(a) });
    }
    return o;
  }
}
function ep(t, e) {
  for (let n = 0, r = [t]; n < r.length; n++) {
    let i = r[n], o = !i.validEnd, s = [];
    for (let a = 0; a < i.next.length; a++) {
      let { type: l, next: c } = i.next[a];
      s.push(l.name), o && !(l.isText || l.hasRequiredAttrs()) && (o = !1), r.indexOf(c) == -1 && r.push(c);
    }
    o && e.err("Only non-generatable nodes (" + s.join(", ") + ") in a required position (see https://prosemirror.net/docs/guide/#generatable)");
  }
}
function Kc(t) {
  let e = /* @__PURE__ */ Object.create(null);
  for (let n in t) {
    let r = t[n];
    if (!r.hasDefault)
      return null;
    e[n] = r.default;
  }
  return e;
}
function Hc(t, e) {
  let n = /* @__PURE__ */ Object.create(null);
  for (let r in t) {
    let i = t[r], o = e && e[r];
    if (o === void 0)
      if (i.hasDefault)
        o = i.default;
      else
        throw new RangeError("No value supplied for attribute " + r);
    else i.validate && i.validate(o);
    n[r] = o;
  }
  return n;
}
function _c(t, e) {
  let n = /* @__PURE__ */ Object.create(null);
  if (e)
    for (let r in e)
      n[r] = new np(t, r, e[r]);
  return n;
}
class zo {
  /**
  @internal
  */
  constructor(e, n, r) {
    this.name = e, this.schema = n, this.spec = r, this.markSet = null, this.groups = r.group ? r.group.split(" ") : [], this.attrs = _c(e, r.attrs), this.defaultAttrs = Kc(this.attrs), this.contentMatch = null, this.inlineContent = null, this.isBlock = !(r.inline || e == "text"), this.isText = e == "text";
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
    return !e && this.defaultAttrs ? this.defaultAttrs : Hc(this.attrs, e);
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
    let i = this.contentMatch.matchFragment(n), o = i && i.fillBefore(me.empty, !0);
    return o ? new Jr(this, e, n.append(o), $t.setFrom(r)) : null;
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
    e.forEach((o, s) => r[o] = new zo(o, n, s));
    let i = n.spec.topNode || "doc";
    if (!r[i])
      throw new RangeError("Schema is missing its top node type ('" + i + "')");
    if (!r.text)
      throw new RangeError("Every schema needs a 'text' type");
    for (let o in r.text.attrs)
      throw new RangeError("The text node type should not have attributes");
    return r;
  }
}
function tp(t, e, n) {
  let r = n.split("|");
  return (i) => {
    let o = i === null ? "null" : typeof i;
    if (r.indexOf(o) < 0)
      throw new RangeError(`Expected value of type ${r} for attribute ${e} on type ${t}, got ${o}`);
  };
}
class np {
  constructor(e, n, r) {
    this.hasDefault = Object.prototype.hasOwnProperty.call(r, "default"), this.default = r.default, this.validate = typeof r.validate == "string" ? tp(e, n, r.validate) : r.validate;
  }
  get isRequired() {
    return !this.hasDefault;
  }
}
class Uo {
  /**
  @internal
  */
  constructor(e, n, r, i) {
    this.name = e, this.rank = n, this.schema = r, this.spec = i, this.attrs = _c(e, i.attrs), this.excluded = null;
    let o = Kc(this.attrs);
    this.instance = o ? new $t(this, o) : null;
  }
  /**
  Create a mark of this type. `attrs` may be `null` or an object
  containing only some of the mark's attributes. The others, if
  they have defaults, will be added.
  */
  create(e = null) {
    return !e && this.instance ? this.instance : new $t(this, Hc(this.attrs, e));
  }
  /**
  @internal
  */
  static compile(e, n) {
    let r = /* @__PURE__ */ Object.create(null), i = 0;
    return e.forEach((o, s) => r[o] = new Uo(o, i++, n, s)), r;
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
class rp {
  /**
  Construct a schema from a schema [specification](https://prosemirror.net/docs/ref/#model.SchemaSpec).
  */
  constructor(e) {
    this.linebreakReplacement = null, this.cached = /* @__PURE__ */ Object.create(null);
    let n = this.spec = {};
    for (let i in e)
      n[i] = e[i];
    n.nodes = an.from(e.nodes), n.marks = an.from(e.marks || {}), this.nodes = zo.compile(this.spec.nodes, this), this.marks = Uo.compile(this.spec.marks, this);
    let r = /* @__PURE__ */ Object.create(null);
    for (let i in this.nodes) {
      if (i in this.marks)
        throw new RangeError(i + " can not be both a node and a mark");
      let o = this.nodes[i], s = o.spec.content || "", a = o.spec.marks;
      if (o.contentMatch = r[s] || (r[s] = Ar.parse(s, this.nodes)), o.inlineContent = o.contentMatch.inlineContent, o.spec.linebreakReplacement) {
        if (this.linebreakReplacement)
          throw new RangeError("Multiple linebreak nodes defined");
        if (!o.isInline || !o.isLeaf)
          throw new RangeError("Linebreak replacement nodes must be inline leaf nodes");
        this.linebreakReplacement = o;
      }
      o.markSet = a == "_" ? null : a ? Ya(this, a.split(" ")) : a == "" || !o.inlineContent ? [] : null;
    }
    for (let i in this.marks) {
      let o = this.marks[i], s = o.spec.excludes;
      o.excluded = s == null ? [o] : s == "" ? [] : Ya(this, s.split(" "));
    }
    this.nodeFromJSON = (i) => Jr.fromJSON(this, i), this.markFromJSON = (i) => $t.fromJSON(this, i), this.topNodeType = this.nodes[this.spec.topNode || "doc"], this.cached.wrappings = /* @__PURE__ */ Object.create(null);
  }
  /**
  Create a node in this schema. The `type` may be a string or a
  `NodeType` instance. Attributes will be extended with defaults,
  `content` may be a `Fragment`, `null`, a `Node`, or an array of
  nodes.
  */
  node(e, n = null, r, i) {
    if (typeof e == "string")
      e = this.nodeType(e);
    else if (e instanceof zo) {
      if (e.schema != this)
        throw new RangeError("Node type from different schema used (" + e.name + ")");
    } else throw new RangeError("Invalid node type: " + e);
    return e.createChecked(n, r, i);
  }
  /**
  Create a text node in the schema. Empty text nodes are not
  allowed.
  */
  text(e, n) {
    let r = this.nodes.text;
    return new Po(r, r.defaultAttrs, e, $t.setFrom(n));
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
function Ya(t, e) {
  let n = [];
  for (let r = 0; r < e.length; r++) {
    let i = e[r], o = t.marks[i], s = o;
    if (o)
      n.push(o);
    else
      for (let a in t.marks) {
        let l = t.marks[a];
        (i == "_" || l.spec.group && l.spec.group.split(" ").indexOf(i) > -1) && n.push(s = l);
      }
    if (!s)
      throw new SyntaxError("Unknown mark type: '" + e[r] + "'");
  }
  return n;
}
function ip(t) {
  return t.tag != null;
}
function op(t) {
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
    n.forEach((i) => {
      if (ip(i))
        this.tags.push(i);
      else if (op(i)) {
        let o = /[^=]*/.exec(i.style)[0];
        r.indexOf(o) < 0 && r.push(o), this.styles.push(i);
      }
    }), this.normalizeLists = !this.tags.some((i) => {
      if (!/^(ul|ol)\b/.test(i.tag) || !i.node)
        return !1;
      let o = e.nodes[i.node];
      return o.contentMatch.matchType(o);
    });
  }
  /**
  Parse a document from the content of a DOM node.
  */
  parse(e, n = {}) {
    let r = new Ja(this, n, !1);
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
    let r = new Ja(this, n, !0);
    return r.addAll(e, $t.none, n.from, n.to), De.maxOpen(r.finish());
  }
  /**
  @internal
  */
  matchTag(e, n, r) {
    for (let i = r ? this.tags.indexOf(r) + 1 : 0; i < this.tags.length; i++) {
      let o = this.tags[i];
      if (lp(e, o.tag) && (o.namespace === void 0 || e.namespaceURI == o.namespace) && (!o.context || n.matchesContext(o.context))) {
        if (o.getAttrs) {
          let s = o.getAttrs(e);
          if (s === !1)
            continue;
          o.attrs = s || void 0;
        }
        return o;
      }
    }
  }
  /**
  @internal
  */
  matchStyle(e, n, r, i) {
    for (let o = i ? this.styles.indexOf(i) + 1 : 0; o < this.styles.length; o++) {
      let s = this.styles[o], a = s.style;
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
    function r(i) {
      let o = i.priority == null ? 50 : i.priority, s = 0;
      for (; s < n.length; s++) {
        let a = n[s];
        if ((a.priority == null ? 50 : a.priority) < o)
          break;
      }
      n.splice(s, 0, i);
    }
    for (let i in e.marks) {
      let o = e.marks[i].spec.parseDOM;
      o && o.forEach((s) => {
        r(s = Ga(s)), s.mark || s.ignore || s.clearMark || (s.mark = i);
      });
    }
    for (let i in e.nodes) {
      let o = e.nodes[i].spec.parseDOM;
      o && o.forEach((s) => {
        r(s = Ga(s)), s.node || s.ignore || s.mark || (s.node = i);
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
const jc = {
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
}, sp = {
  head: !0,
  noscript: !0,
  object: !0,
  script: !0,
  style: !0,
  title: !0
}, qc = { ol: !0, ul: !0 }, Ai = 1, Es = 2, Si = 4;
function Ua(t, e, n) {
  return e != null ? (e ? Ai : 0) | (e === "full" ? Es : 0) : t && t.whitespace == "pre" ? Ai | Es : n & ~Si;
}
class uo {
  constructor(e, n, r, i, o, s) {
    this.type = e, this.attrs = n, this.marks = r, this.solid = i, this.options = s, this.content = [], this.activeMarks = $t.none, this.match = o || (s & Si ? null : e.contentMatch);
  }
  findWrapping(e) {
    if (!this.match) {
      if (!this.type)
        return [];
      let n = this.type.contentMatch.fillBefore(me.from(e));
      if (n)
        this.match = this.type.contentMatch.matchFragment(n);
      else {
        let r = this.type.contentMatch, i;
        return (i = r.findWrapping(e.type)) ? (this.match = r, i) : null;
      }
    }
    return this.match.findWrapping(e.type);
  }
  finish(e) {
    if (!(this.options & Ai)) {
      let r = this.content[this.content.length - 1], i;
      if (r && r.isText && (i = /[ \t\r\n\u000c]+$/.exec(r.text))) {
        let o = r;
        r.text.length == i[0].length ? this.content.pop() : this.content[this.content.length - 1] = o.withText(o.text.slice(0, o.text.length - i[0].length));
      }
    }
    let n = me.from(this.content);
    return !e && this.match && (n = n.append(this.match.fillBefore(me.empty, !0))), this.type ? this.type.create(this.attrs, n, this.marks) : n;
  }
  inlineContext(e) {
    return this.type ? this.type.inlineContent : this.content.length ? this.content[0].isInline : e.parentNode && !jc.hasOwnProperty(e.parentNode.nodeName.toLowerCase());
  }
}
class Ja {
  constructor(e, n, r) {
    this.parser = e, this.options = n, this.isOpen = r, this.open = 0, this.localPreserveWS = !1;
    let i = n.topNode, o, s = Ua(null, n.preserveWhitespace, 0) | (r ? Si : 0);
    i ? o = new uo(i.type, i.attrs, $t.none, !0, n.topMatch || i.type.contentMatch, s) : r ? o = new uo(null, null, $t.none, !0, null, s) : o = new uo(e.schema.topNodeType, null, $t.none, !0, null, s), this.nodes = [o], this.find = n.findPositions, this.needsBlock = !1;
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
    let r = e.nodeValue, i = this.top, o = i.options & Es ? "full" : this.localPreserveWS || (i.options & Ai) > 0, { schema: s } = this.parser;
    if (o === "full" || i.inlineContext(e) || /[^ \t\r\n\u000c]/.test(r)) {
      if (o)
        if (o === "full")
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
        let a = i.content[i.content.length - 1], l = e.previousSibling;
        (!a || l && l.nodeName == "BR" || a.isText && /[ \t\r\n\u000c]$/.test(a.text)) && (r = r.slice(1));
      }
      r && this.insertNode(s.text(r), n, !/\S/.test(r)), this.findInText(e);
    } else
      this.findInside(e);
  }
  // Try to find a handler for the given tag and use that to parse. If
  // none is found, the element's content nodes are added directly.
  addElement(e, n, r) {
    let i = this.localPreserveWS, o = this.top;
    (e.tagName == "PRE" || /pre/.test(e.style && e.style.whiteSpace)) && (this.localPreserveWS = !0);
    let s = e.nodeName.toLowerCase(), a;
    qc.hasOwnProperty(s) && this.parser.normalizeLists && ap(e);
    let l = this.options.ruleFromNode && this.options.ruleFromNode(e) || (a = this.parser.matchTag(e, this, r));
    e: if (l ? l.ignore : sp.hasOwnProperty(s))
      this.findInside(e), this.ignoreFallback(e, n);
    else if (!l || l.skip || l.closeParent) {
      l && l.closeParent ? this.open = Math.max(0, this.open - 1) : l && l.skip.nodeType && (e = l.skip);
      let c, u = this.needsBlock;
      if (jc.hasOwnProperty(s))
        o.content.length && o.content[0].isInline && this.open && (this.open--, o = this.top), c = !0, o.type || (this.needsBlock = !0);
      else if (!e.firstChild) {
        this.leafFallback(e, n);
        break e;
      }
      let f = l && l.skip ? n : this.readStyles(e, n);
      f && this.addAll(e, f), c && this.sync(o), this.needsBlock = u;
    } else {
      let c = this.readStyles(e, n);
      c && this.addElementByRule(e, l, c, l.consuming === !1 ? a : void 0);
    }
    this.localPreserveWS = i;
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
      for (let i = 0; i < this.parser.matchedStyles.length; i++) {
        let o = this.parser.matchedStyles[i], s = r.getPropertyValue(o);
        if (s)
          for (let a = void 0; ; ) {
            let l = this.parser.matchStyle(o, s, this, a);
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
  addElementByRule(e, n, r, i) {
    let o, s;
    if (n.node)
      if (s = this.parser.schema.nodes[n.node], s.isLeaf)
        this.insertNode(s.create(n.attrs), r, e.nodeName == "BR") || this.leafFallback(e, r);
      else {
        let l = this.enter(s, n.attrs || null, r, n.preserveWhitespace);
        l && (o = !0, r = l);
      }
    else {
      let l = this.parser.schema.marks[n.mark];
      r = r.concat(l.create(n.attrs));
    }
    let a = this.top;
    if (s && s.isLeaf)
      this.findInside(e);
    else if (i)
      this.addElement(e, r, i);
    else if (n.getContent)
      this.findInside(e), n.getContent(e, this.parser.schema).forEach((l) => this.insertNode(l, r, !1));
    else {
      let l = e;
      typeof n.contentElement == "string" ? l = e.querySelector(n.contentElement) : typeof n.contentElement == "function" ? l = n.contentElement(e) : n.contentElement && (l = n.contentElement), this.findAround(e, l, !0), this.addAll(l, r), this.findAround(e, l, !1);
    }
    o && this.sync(a) && this.open--;
  }
  // Add all child nodes between `startIndex` and `endIndex` (or the
  // whole node, if not given). If `sync` is passed, use it to
  // synchronize after every block element.
  addAll(e, n, r, i) {
    let o = r || 0;
    for (let s = r ? e.childNodes[r] : e.firstChild, a = i == null ? null : e.childNodes[i]; s != a; s = s.nextSibling, ++o)
      this.findAtPoint(e, o), this.addDOM(s, n);
    this.findAtPoint(e, o);
  }
  // Try to find a way to fit the given node type into the current
  // context. May add intermediate wrappers and/or leave non-solid
  // nodes that we're in.
  findPlace(e, n, r) {
    let i, o;
    for (let s = this.open, a = 0; s >= 0; s--) {
      let l = this.nodes[s], c = l.findWrapping(e);
      if (c && (!i || i.length > c.length + a) && (i = c, o = l, !c.length))
        break;
      if (l.solid) {
        if (r)
          break;
        a += 2;
      }
    }
    if (!i)
      return null;
    this.sync(o);
    for (let s = 0; s < i.length; s++)
      n = this.enterInner(i[s], null, n, !1);
    return n;
  }
  // Try to insert the given node, adjusting the context when needed.
  insertNode(e, n, r) {
    if (e.isInline && this.needsBlock && !this.top.type) {
      let o = this.textblockFromContext();
      o && (n = this.enterInner(o, null, n));
    }
    let i = this.findPlace(e, n, r);
    if (i) {
      this.closeExtra();
      let o = this.top;
      o.match && (o.match = o.match.matchType(e.type));
      let s = $t.none;
      for (let a of i.concat(e.marks))
        (o.type ? o.type.allowsMarkType(a.type) : Xa(a.type, e.type)) && (s = a.addToSet(s));
      return o.content.push(e.mark(s)), !0;
    }
    return !1;
  }
  // Try to start a node of the given type, adjusting the context when
  // necessary.
  enter(e, n, r, i) {
    let o = this.findPlace(e.create(n), r, !1);
    return o && (o = this.enterInner(e, n, r, !0, i)), o;
  }
  // Open a node of the given type
  enterInner(e, n, r, i = !1, o) {
    this.closeExtra();
    let s = this.top;
    s.match = s.match && s.match.matchType(e);
    let a = Ua(e, o, s.options);
    s.options & Si && s.content.length == 0 && (a |= Si);
    let l = $t.none;
    return r = r.filter((c) => (s.type ? s.type.allowsMarkType(c.type) : Xa(c.type, e)) ? (l = c.addToSet(l), !1) : !0), this.nodes.push(new uo(e, n, l, i, null, a)), this.open++, r;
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
      this.localPreserveWS && (this.nodes[n].options |= Ai);
    }
    return !1;
  }
  get currentPos() {
    this.closeExtra();
    let e = 0;
    for (let n = this.open; n >= 0; n--) {
      let r = this.nodes[n].content;
      for (let i = r.length - 1; i >= 0; i--)
        e += r[i].nodeSize;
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
      for (let i = 0; i < this.find.length; i++)
        this.find[i].pos == null && e.nodeType == 1 && e.contains(this.find[i].node) && n.compareDocumentPosition(this.find[i].node) & (r ? 2 : 4) && (this.find[i].pos = this.currentPos);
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
    let n = e.split("/"), r = this.options.context, i = !this.isOpen && (!r || r.parent.type == this.nodes[0].type), o = -(r ? r.depth + 1 : 0) + (i ? 0 : 1), s = (a, l) => {
      for (; a >= 0; a--) {
        let c = n[a];
        if (c == "") {
          if (a == n.length - 1 || a == 0)
            continue;
          for (; l >= o; l--)
            if (s(a - 1, l))
              return !0;
          return !1;
        } else {
          let u = l > 0 || l == 0 && i ? this.nodes[l].type : r && l >= o ? r.node(l - o).type : null;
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
function ap(t) {
  for (let e = t.firstChild, n = null; e; e = e.nextSibling) {
    let r = e.nodeType == 1 ? e.nodeName.toLowerCase() : null;
    r && qc.hasOwnProperty(r) && n ? (n.appendChild(e), e = n) : r == "li" ? n = e : r && (n = null);
  }
}
function lp(t, e) {
  return (t.matches || t.msMatchesSelector || t.webkitMatchesSelector || t.mozMatchesSelector).call(t, e);
}
function Ga(t) {
  let e = {};
  for (let n in t)
    e[n] = t[n];
  return e;
}
function Xa(t, e) {
  let n = e.schema.nodes;
  for (let r in n) {
    let i = n[r];
    if (!i.allowsMarkType(t))
      continue;
    let o = [], s = (a) => {
      o.push(a);
      for (let l = 0; l < a.edgeCount; l++) {
        let { type: c, next: u } = a.edge(l);
        if (c == e || o.indexOf(u) < 0 && s(u))
          return !0;
      }
    };
    if (s(i.contentMatch))
      return !0;
  }
}
const Wc = 65535, Vc = Math.pow(2, 16);
function cp(t, e) {
  return t + e * Vc;
}
function Za(t) {
  return t & Wc;
}
function up(t) {
  return (t - (t & Wc)) / Vc;
}
const Yc = 1, Uc = 2, ko = 4, Jc = 8;
class Ts {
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
    return (this.delInfo & Jc) > 0;
  }
  /**
  Tells you whether the token before the mapped position was deleted.
  */
  get deletedBefore() {
    return (this.delInfo & (Yc | ko)) > 0;
  }
  /**
  True when the token after the mapped position was deleted.
  */
  get deletedAfter() {
    return (this.delInfo & (Uc | ko)) > 0;
  }
  /**
  Tells whether any of the steps mapped through deletes across the
  position (including both the token before and after the
  position).
  */
  get deletedAcross() {
    return (this.delInfo & ko) > 0;
  }
}
class Nn {
  /**
  Create a position map. The modifications to the document are
  represented as an array of numbers, in which each group of three
  represents a modified chunk as `[start, oldSize, newSize]`.
  */
  constructor(e, n = !1) {
    if (this.ranges = e, this.inverted = n, !e.length && Nn.empty)
      return Nn.empty;
  }
  /**
  @internal
  */
  recover(e) {
    let n = 0, r = Za(e);
    if (!this.inverted)
      for (let i = 0; i < r; i++)
        n += this.ranges[i * 3 + 2] - this.ranges[i * 3 + 1];
    return this.ranges[r * 3] + n + up(e);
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
    let i = 0, o = this.inverted ? 2 : 1, s = this.inverted ? 1 : 2;
    for (let a = 0; a < this.ranges.length; a += 3) {
      let l = this.ranges[a] - (this.inverted ? i : 0);
      if (l > e)
        break;
      let c = this.ranges[a + o], u = this.ranges[a + s], f = l + c;
      if (e <= f) {
        let d = c ? e == l ? -1 : e == f ? 1 : n : n, h = l + i + (d < 0 ? 0 : u);
        if (r)
          return h;
        let m = e == (n < 0 ? l : f) ? null : cp(a / 3, e - l), g = e == l ? Uc : e == f ? Yc : ko;
        return (n < 0 ? e != l : e != f) && (g |= Jc), new Ts(h, g, m);
      }
      i += u - c;
    }
    return r ? e + i : new Ts(e + i, 0, null);
  }
  /**
  @internal
  */
  touches(e, n) {
    let r = 0, i = Za(n), o = this.inverted ? 2 : 1, s = this.inverted ? 1 : 2;
    for (let a = 0; a < this.ranges.length; a += 3) {
      let l = this.ranges[a] - (this.inverted ? r : 0);
      if (l > e)
        break;
      let c = this.ranges[a + o], u = l + c;
      if (e <= u && a == i * 3)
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
    for (let i = 0, o = 0; i < this.ranges.length; i += 3) {
      let s = this.ranges[i], a = s - (this.inverted ? o : 0), l = s + (this.inverted ? 0 : o), c = this.ranges[i + n], u = this.ranges[i + r];
      e(a, a + c, l, l + u), o += u - c;
    }
  }
  /**
  Create an inverted version of this map. The result can be used to
  map positions in the post-step document to the pre-step document.
  */
  invert() {
    return new Nn(this.ranges, !this.inverted);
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
    return e == 0 ? Nn.empty : new Nn(e < 0 ? [0, -e, 0] : [0, 0, e]);
  }
}
Nn.empty = new Nn([]);
class Oo {
  /**
  Create a new mapping with the given position maps.
  */
  constructor(e, n, r = 0, i = e ? e.length : 0) {
    this.mirror = n, this.from = r, this.to = i, this._maps = e || [], this.ownData = !(e || n);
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
    return new Oo(this._maps, this.mirror, e, n);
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
      let i = e.getMirror(n);
      this.appendMap(e._maps[n], i != null && i < n ? r + i : void 0);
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
      let i = e.getMirror(n);
      this.appendMap(e._maps[n].invert(), i != null && i > n ? r - i - 1 : void 0);
    }
  }
  /**
  Create an inverted version of this mapping.
  */
  invert() {
    let e = new Oo();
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
    let i = 0;
    for (let o = this.from; o < this.to; o++) {
      let s = this._maps[o], a = s.mapResult(e, n);
      if (a.recover != null) {
        let l = this.getMirror(o);
        if (l != null && l > o && l < this.to) {
          o = l, e = this._maps[l].recover(a.recover);
          continue;
        }
      }
      i |= a.delInfo, e = a.pos;
    }
    return r ? e : new Ts(e, i, null);
  }
}
const ss = /* @__PURE__ */ Object.create(null);
class fn {
  /**
  Get the step map that represents the changes made by this step,
  and which can be used to transform between positions in the old
  and the new document.
  */
  getMap() {
    return Nn.empty;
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
    let r = ss[n.stepType];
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
    if (e in ss)
      throw new RangeError("Duplicate use of step JSON ID " + e);
    return ss[e] = n, n.prototype.jsonID = e, n;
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
  static fromReplace(e, n, r, i) {
    try {
      return Ut.ok(e.replace(n, r, i));
    } catch (o) {
      if (o instanceof Ei)
        return Ut.fail(o.message);
      throw o;
    }
  }
}
function sa(t, e, n) {
  let r = [];
  for (let i = 0; i < t.childCount; i++) {
    let o = t.child(i);
    o.content.size && (o = o.copy(sa(o.content, e, o))), o.isInline && (o = e(o, n, i)), r.push(o);
  }
  return me.fromArray(r);
}
class lr extends fn {
  /**
  Create a mark step.
  */
  constructor(e, n, r) {
    super(), this.from = e, this.to = n, this.mark = r;
  }
  apply(e) {
    let n = e.slice(this.from, this.to), r = e.resolve(this.from), i = r.node(r.sharedDepth(this.to)), o = new De(sa(n.content, (s, a) => !s.isAtom || !a.type.allowsMarkType(this.mark.type) ? s : s.mark(this.mark.addToSet(s.marks)), i), n.openStart, n.openEnd);
    return Ut.fromReplace(e, this.from, this.to, o);
  }
  invert() {
    return new Ln(this.from, this.to, this.mark);
  }
  map(e) {
    let n = e.mapResult(this.from, 1), r = e.mapResult(this.to, -1);
    return n.deleted && r.deleted || n.pos >= r.pos ? null : new lr(n.pos, r.pos, this.mark);
  }
  merge(e) {
    return e instanceof lr && e.mark.eq(this.mark) && this.from <= e.to && this.to >= e.from ? new lr(Math.min(this.from, e.from), Math.max(this.to, e.to), this.mark) : null;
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
    return new lr(n.from, n.to, e.markFromJSON(n.mark));
  }
}
fn.jsonID("addMark", lr);
class Ln extends fn {
  /**
  Create a mark-removing step.
  */
  constructor(e, n, r) {
    super(), this.from = e, this.to = n, this.mark = r;
  }
  apply(e) {
    let n = e.slice(this.from, this.to), r = new De(sa(n.content, (i) => i.mark(this.mark.removeFromSet(i.marks)), e), n.openStart, n.openEnd);
    return Ut.fromReplace(e, this.from, this.to, r);
  }
  invert() {
    return new lr(this.from, this.to, this.mark);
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
class cr extends fn {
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
        for (let i = 0; i < n.marks.length; i++)
          if (!n.marks[i].isInSet(r))
            return new cr(this.pos, n.marks[i]);
        return new cr(this.pos, this.mark);
      }
    }
    return new Rr(this.pos, this.mark);
  }
  map(e) {
    let n = e.mapResult(this.pos, 1);
    return n.deletedAfter ? null : new cr(n.pos, this.mark);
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
    return new cr(n.pos, e.markFromJSON(n.mark));
  }
}
fn.jsonID("addNodeMark", cr);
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
    return !n || !this.mark.isInSet(n.marks) ? this : new cr(this.pos, this.mark);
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
  constructor(e, n, r, i = !1) {
    super(), this.from = e, this.to = n, this.slice = r, this.structure = i;
  }
  apply(e) {
    return this.structure && As(e, this.from, this.to) ? Ut.fail("Structure replace would overwrite content") : Ut.fromReplace(e, this.from, this.to, this.slice);
  }
  getMap() {
    return new Nn([this.from, this.to - this.from, this.slice.size]);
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
class nn extends fn {
  /**
  Create a replace-around step with the given range and gap.
  `insert` should be the point in the slice into which the content
  of the gap should be moved. `structure` has the same meaning as
  it has in the [`ReplaceStep`](https://prosemirror.net/docs/ref/#transform.ReplaceStep) class.
  */
  constructor(e, n, r, i, o, s, a = !1) {
    super(), this.from = e, this.to = n, this.gapFrom = r, this.gapTo = i, this.slice = o, this.insert = s, this.structure = a;
  }
  apply(e) {
    if (this.structure && (As(e, this.from, this.gapFrom) || As(e, this.gapTo, this.to)))
      return Ut.fail("Structure gap-replace would overwrite content");
    let n = e.slice(this.gapFrom, this.gapTo);
    if (n.openStart || n.openEnd)
      return Ut.fail("Gap is not a flat range");
    let r = this.slice.insertAt(this.insert, n.content);
    return r ? Ut.fromReplace(e, this.from, this.to, r) : Ut.fail("Content does not fit in gap");
  }
  getMap() {
    return new Nn([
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
    return new nn(this.from, this.from + this.slice.size + n, this.from + this.insert, this.from + this.insert + n, e.slice(this.from, this.to).removeBetween(this.gapFrom - this.from, this.gapTo - this.from), this.gapFrom - this.from, this.structure);
  }
  map(e) {
    let n = e.mapResult(this.from, 1), r = e.mapResult(this.to, -1), i = this.from == this.gapFrom ? n.pos : e.map(this.gapFrom, -1), o = this.to == this.gapTo ? r.pos : e.map(this.gapTo, 1);
    return n.deletedAcross && r.deletedAcross || i < n.pos || o > r.pos ? null : new nn(n.pos, r.pos, i, o, this.slice, this.insert, this.structure);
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
    return new nn(n.from, n.to, n.gapFrom, n.gapTo, De.fromJSON(e, n.slice), n.insert, !!n.structure);
  }
}
fn.jsonID("replaceAround", nn);
function As(t, e, n) {
  let r = t.resolve(e), i = n - e, o = r.depth;
  for (; i > 0 && o > 0 && r.indexAfter(o) == r.node(o).childCount; )
    o--, i--;
  if (i > 0) {
    let s = r.node(o).maybeChild(r.indexAfter(o));
    for (; i > 0; ) {
      if (!s || s.isLeaf)
        return !0;
      s = s.firstChild, i--;
    }
  }
  return !1;
}
function dp(t, e, n, r) {
  let i = [], o = [], s, a;
  t.doc.nodesBetween(e, n, (l, c, u) => {
    if (!l.isInline)
      return;
    let f = l.marks;
    if (!r.isInSet(f) && u.type.allowsMarkType(r.type)) {
      let d = Math.max(c, e), h = Math.min(c + l.nodeSize, n), m = r.addToSet(f);
      for (let g = 0; g < f.length; g++)
        f[g].isInSet(m) || (s && s.to == d && s.mark.eq(f[g]) ? s.to = h : i.push(s = new Ln(d, h, f[g])));
      a && a.to == d ? a.to = h : o.push(a = new lr(d, h, r));
    }
  }), i.forEach((l) => t.step(l)), o.forEach((l) => t.step(l));
}
function fp(t, e, n, r) {
  let i = [], o = 0;
  t.doc.nodesBetween(e, n, (s, a) => {
    if (!s.isInline)
      return;
    o++;
    let l = null;
    if (r instanceof Uo) {
      let c = s.marks, u;
      for (; u = r.isInSet(c); )
        (l || (l = [])).push(u), c = u.removeFromSet(c);
    } else r ? r.isInSet(s.marks) && (l = [r]) : l = s.marks;
    if (l && l.length) {
      let c = Math.min(a + s.nodeSize, n);
      for (let u = 0; u < l.length; u++) {
        let f = l[u], d;
        for (let h = 0; h < i.length; h++) {
          let m = i[h];
          m.step == o - 1 && f.eq(i[h].style) && (d = m);
        }
        d ? (d.to = c, d.step = o) : i.push({ style: f, from: Math.max(a, e), to: c, step: o });
      }
    }
  }), i.forEach((s) => t.step(new Ln(s.from, s.to, s.style)));
}
function aa(t, e, n, r = n.contentMatch, i = !0) {
  let o = t.doc.nodeAt(e), s = [], a = e + 1;
  for (let l = 0; l < o.childCount; l++) {
    let c = o.child(l), u = a + c.nodeSize, f = r.matchType(c.type);
    if (!f)
      s.push(new Yt(a, u, De.empty));
    else {
      r = f;
      for (let d = 0; d < c.marks.length; d++)
        n.allowsMarkType(c.marks[d].type) || t.step(new Ln(a, u, c.marks[d]));
      if (i && c.isText && n.whitespace != "pre") {
        let d, h = /\r?\n|\r/g, m;
        for (; d = h.exec(c.text); )
          m || (m = new De(me.from(n.schema.text(" ", n.allowedMarks(c.marks))), 0, 0)), s.push(new Yt(a + d.index, a + d.index + d[0].length, m));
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
function hp(t, e, n) {
  return (e == 0 || t.canReplace(e, t.childCount)) && (n == t.childCount || t.canReplace(0, n));
}
function ci(t) {
  let n = t.parent.content.cutByIndex(t.startIndex, t.endIndex);
  for (let r = t.depth, i = 0, o = 0; ; --r) {
    let s = t.$from.node(r), a = t.$from.index(r) + i, l = t.$to.indexAfter(r) - o;
    if (r < t.depth && s.canReplace(a, l, n))
      return r;
    if (r == 0 || s.type.spec.isolating || !hp(s, a, l))
      break;
    a && (i = 1), l < s.childCount && (o = 1);
  }
  return null;
}
function pp(t, e, n) {
  let { $from: r, $to: i, depth: o } = e, s = r.before(o + 1), a = i.after(o + 1), l = s, c = a, u = me.empty, f = 0;
  for (let m = o, g = !1; m > n; m--)
    g || r.index(m) > 0 ? (g = !0, u = me.from(r.node(m).copy(u)), f++) : l--;
  let d = me.empty, h = 0;
  for (let m = o, g = !1; m > n; m--)
    g || i.after(m + 1) < i.end(m) ? (g = !0, d = me.from(i.node(m).copy(d)), h++) : c++;
  t.step(new nn(l, c, s, a, new De(u.append(d), f, h), u.size - f, !0));
}
function Gc(t, e, n = null, r = t) {
  let i = mp(t, e), o = i && gp(r, e);
  return o ? i.map(Qa).concat({ type: e, attrs: n }).concat(o.map(Qa)) : null;
}
function Qa(t) {
  return { type: t, attrs: null };
}
function mp(t, e) {
  let { parent: n, startIndex: r, endIndex: i } = t, o = n.contentMatchAt(r).findWrapping(e);
  if (!o)
    return null;
  let s = o.length ? o[0] : e;
  return n.canReplaceWith(r, i, s) ? o : null;
}
function gp(t, e) {
  let { parent: n, startIndex: r, endIndex: i } = t, o = n.child(r), s = e.contentMatch.findWrapping(o.type);
  if (!s)
    return null;
  let l = (s.length ? s[s.length - 1] : e).contentMatch;
  for (let c = r; l && c < i; c++)
    l = l.matchType(n.child(c).type);
  return !l || !l.validEnd ? null : s;
}
function yp(t, e, n) {
  let r = me.empty;
  for (let s = n.length - 1; s >= 0; s--) {
    if (r.size) {
      let a = n[s].type.contentMatch.matchFragment(r);
      if (!a || !a.validEnd)
        throw new RangeError("Wrapper type given to Transform.wrap does not form valid content of its parent wrapper");
    }
    r = me.from(n[s].type.create(n[s].attrs, r));
  }
  let i = e.start, o = e.end;
  t.step(new nn(i, o, i, o, new De(r, 0, 0), n.length, !0));
}
function vp(t, e, n, r, i) {
  if (!r.isTextblock)
    throw new RangeError("Type given to setBlockType should be a textblock");
  let o = t.steps.length;
  t.doc.nodesBetween(e, n, (s, a) => {
    let l = typeof i == "function" ? i(s) : i;
    if (s.isTextblock && !s.hasMarkup(r, l) && bp(t.doc, t.mapping.slice(o).map(a), r)) {
      let c = null;
      if (r.schema.linebreakReplacement) {
        let h = r.whitespace == "pre", m = !!r.contentMatch.matchType(r.schema.linebreakReplacement);
        h && !m ? c = !1 : !h && m && (c = !0);
      }
      c === !1 && Zc(t, s, a, o), aa(t, t.mapping.slice(o).map(a, 1), r, void 0, c === null);
      let u = t.mapping.slice(o), f = u.map(a, 1), d = u.map(a + s.nodeSize, 1);
      return t.step(new nn(f, d, f + 1, d - 1, new De(me.from(r.create(l, null, s.marks)), 0, 0), 1, !0)), c === !0 && Xc(t, s, a, o), !1;
    }
  });
}
function Xc(t, e, n, r) {
  e.forEach((i, o) => {
    if (i.isText) {
      let s, a = /\r?\n|\r/g;
      for (; s = a.exec(i.text); ) {
        let l = t.mapping.slice(r).map(n + 1 + o + s.index);
        t.replaceWith(l, l + 1, e.type.schema.linebreakReplacement.create());
      }
    }
  });
}
function Zc(t, e, n, r) {
  e.forEach((i, o) => {
    if (i.type == i.type.schema.linebreakReplacement) {
      let s = t.mapping.slice(r).map(n + 1 + o);
      t.replaceWith(s, s + 1, e.type.schema.text(`
`));
    }
  });
}
function bp(t, e, n) {
  let r = t.resolve(e), i = r.index();
  return r.parent.canReplaceWith(i, i + 1, n);
}
function xp(t, e, n, r, i) {
  let o = t.doc.nodeAt(e);
  if (!o)
    throw new RangeError("No node at given position");
  n || (n = o.type);
  let s = n.create(r, null, i || o.marks);
  if (o.isLeaf)
    return t.replaceWith(e, e + o.nodeSize, s);
  if (!n.validContent(o.content))
    throw new RangeError("Invalid content for node type " + n.name);
  t.step(new nn(e, e + o.nodeSize, e + 1, e + o.nodeSize - 1, new De(me.from(s), 0, 0), 1, !0));
}
function Qn(t, e, n = 1, r) {
  let i = t.resolve(e), o = i.depth - n, s = r && r[r.length - 1] || i.parent;
  if (o < 0 || i.parent.type.spec.isolating || !i.parent.canReplace(i.index(), i.parent.childCount) || !s.type.validContent(i.parent.content.cutByIndex(i.index(), i.parent.childCount)))
    return !1;
  for (let c = i.depth - 1, u = n - 2; c > o; c--, u--) {
    let f = i.node(c), d = i.index(c);
    if (f.type.spec.isolating)
      return !1;
    let h = f.content.cutByIndex(d, f.childCount), m = r && r[u + 1];
    m && (h = h.replaceChild(0, m.type.create(m.attrs)));
    let g = r && r[u] || f;
    if (!f.canReplace(d + 1, f.childCount) || !g.type.validContent(h))
      return !1;
  }
  let a = i.indexAfter(o), l = r && r[0];
  return i.node(o).canReplaceWith(a, a, l ? l.type : i.node(o + 1).type);
}
function wp(t, e, n = 1, r) {
  let i = t.doc.resolve(e), o = me.empty, s = me.empty;
  for (let a = i.depth, l = i.depth - n, c = n - 1; a > l; a--, c--) {
    o = me.from(i.node(a).copy(o));
    let u = r && r[c];
    s = me.from(u ? u.type.create(u.attrs, s) : i.node(a).copy(s));
  }
  t.step(new Yt(e, e, new De(o.append(s), n, n), !0));
}
function Lr(t, e) {
  let n = t.resolve(e), r = n.index();
  return Qc(n.nodeBefore, n.nodeAfter) && n.parent.canReplace(r, r + 1);
}
function kp(t, e) {
  e.content.size || t.type.compatibleContent(e.type);
  let n = t.contentMatchAt(t.childCount), { linebreakReplacement: r } = t.type.schema;
  for (let i = 0; i < e.childCount; i++) {
    let o = e.child(i), s = o.type == r ? t.type.schema.nodes.text : o.type;
    if (n = n.matchType(s), !n || !t.type.allowsMarks(o.marks))
      return !1;
  }
  return n.validEnd;
}
function Qc(t, e) {
  return !!(t && e && !t.isLeaf && kp(t, e));
}
function Jo(t, e, n = -1) {
  let r = t.resolve(e);
  for (let i = r.depth; ; i--) {
    let o, s, a = r.index(i);
    if (i == r.depth ? (o = r.nodeBefore, s = r.nodeAfter) : n > 0 ? (o = r.node(i + 1), a++, s = r.node(i).maybeChild(a)) : (o = r.node(i).maybeChild(a - 1), s = r.node(i + 1)), o && !o.isTextblock && Qc(o, s) && r.node(i).canReplace(a, a + 1))
      return e;
    if (i == 0)
      break;
    e = n < 0 ? r.before(i) : r.after(i);
  }
}
function Sp(t, e, n) {
  let r = null, { linebreakReplacement: i } = t.doc.type.schema, o = t.doc.resolve(e - n), s = o.node().type;
  if (i && s.inlineContent) {
    let u = s.whitespace == "pre", f = !!s.contentMatch.matchType(i);
    u && !f ? r = !1 : !u && f && (r = !0);
  }
  let a = t.steps.length;
  if (r === !1) {
    let u = t.doc.resolve(e + n);
    Zc(t, u.node(), u.before(), a);
  }
  s.inlineContent && aa(t, e + n - 1, s, o.node().contentMatchAt(o.index()), r == null);
  let l = t.mapping.slice(a), c = l.map(e - n);
  if (t.step(new Yt(c, l.map(e + n, -1), De.empty, !0)), r === !0) {
    let u = t.doc.resolve(c);
    Xc(t, u.node(), u.before(), t.steps.length);
  }
  return t;
}
function Np(t, e, n) {
  let r = t.resolve(e);
  if (r.parent.canReplaceWith(r.index(), r.index(), n))
    return e;
  if (r.parentOffset == 0)
    for (let i = r.depth - 1; i >= 0; i--) {
      let o = r.index(i);
      if (r.node(i).canReplaceWith(o, o, n))
        return r.before(i + 1);
      if (o > 0)
        return null;
    }
  if (r.parentOffset == r.parent.content.size)
    for (let i = r.depth - 1; i >= 0; i--) {
      let o = r.indexAfter(i);
      if (r.node(i).canReplaceWith(o, o, n))
        return r.after(i + 1);
      if (o < r.node(i).childCount)
        return null;
    }
  return null;
}
function Go(t, e, n = e, r = De.empty) {
  if (e == n && !r.size)
    return null;
  let i = t.resolve(e), o = t.resolve(n);
  return eu(i, o, r) ? new Yt(e, n, r) : new Cp(i, o, r).fit();
}
function eu(t, e, n) {
  return !n.openStart && !n.openEnd && t.start() == e.start() && t.parent.canReplace(t.index(), e.index(), n.content);
}
class Cp {
  constructor(e, n, r) {
    this.$from = e, this.$to = n, this.unplaced = r, this.frontier = [], this.placed = me.empty;
    for (let i = 0; i <= e.depth; i++) {
      let o = e.node(i);
      this.frontier.push({
        type: o.type,
        match: o.contentMatchAt(e.indexAfter(i))
      });
    }
    for (let i = e.depth; i > 0; i--)
      this.placed = me.from(e.node(i).copy(this.placed));
  }
  get depth() {
    return this.frontier.length - 1;
  }
  fit() {
    for (; this.unplaced.size; ) {
      let c = this.findFittable();
      c ? this.placeNodes(c) : this.openMore() || this.dropNode();
    }
    let e = this.mustMoveInline(), n = this.placed.size - this.depth - this.$from.depth, r = this.$from, i = this.close(e < 0 ? this.$to : r.doc.resolve(e));
    if (!i)
      return null;
    let o = this.placed, s = r.depth, a = i.depth;
    for (; s && a && o.childCount == 1; )
      o = o.firstChild.content, s--, a--;
    let l = new De(o, s, a);
    return e > -1 ? new nn(r.pos, e, this.$to.pos, this.$to.end(), l, n) : l.size || r.pos != this.$to.pos ? new Yt(r.pos, i.pos, l) : null;
  }
  // Find a position on the start spine of `this.unplaced` that has
  // content that can be moved somewhere on the frontier. Returns two
  // depths, one for the slice and one for the frontier.
  findFittable() {
    let e = this.unplaced.openStart;
    for (let n = this.unplaced.content, r = 0, i = this.unplaced.openEnd; r < e; r++) {
      let o = n.firstChild;
      if (n.childCount > 1 && (i = 0), o.type.spec.isolating && i <= r) {
        e = r;
        break;
      }
      n = o.content;
    }
    for (let n = 1; n <= 2; n++)
      for (let r = n == 1 ? e : this.unplaced.openStart; r >= 0; r--) {
        let i, o = null;
        r ? (o = as(this.unplaced.content, r - 1).firstChild, i = o.content) : i = this.unplaced.content;
        let s = i.firstChild;
        for (let a = this.depth; a >= 0; a--) {
          let { type: l, match: c } = this.frontier[a], u, f = null;
          if (n == 1 && (s ? c.matchType(s.type) || (f = c.fillBefore(me.from(s), !1)) : o && l.compatibleContent(o.type)))
            return { sliceDepth: r, frontierDepth: a, parent: o, inject: f };
          if (n == 2 && s && (u = c.findWrapping(s.type)))
            return { sliceDepth: r, frontierDepth: a, parent: o, wrap: u };
          if (o && c.matchType(o.type))
            break;
        }
      }
  }
  openMore() {
    let { content: e, openStart: n, openEnd: r } = this.unplaced, i = as(e, n);
    return !i.childCount || i.firstChild.isLeaf ? !1 : (this.unplaced = new De(e, n + 1, Math.max(r, i.size + n >= e.size - r ? n + 1 : 0)), !0);
  }
  dropNode() {
    let { content: e, openStart: n, openEnd: r } = this.unplaced, i = as(e, n);
    if (i.childCount <= 1 && n > 0) {
      let o = e.size - n <= n + i.size;
      this.unplaced = new De(vi(e, n - 1, 1), n - 1, o ? n - 1 : r);
    } else
      this.unplaced = new De(vi(e, n, 1), n, r);
  }
  // Move content from the unplaced slice at `sliceDepth` to the
  // frontier node at `frontierDepth`. Close that frontier node when
  // applicable.
  placeNodes({ sliceDepth: e, frontierDepth: n, parent: r, inject: i, wrap: o }) {
    for (; this.depth > n; )
      this.closeFrontierNode();
    if (o)
      for (let g = 0; g < o.length; g++)
        this.openFrontierNode(o[g]);
    let s = this.unplaced, a = r ? r.content : s.content, l = s.openStart - e, c = 0, u = [], { match: f, type: d } = this.frontier[n];
    if (i) {
      for (let g = 0; g < i.childCount; g++)
        u.push(i.child(g));
      f = f.matchFragment(i);
    }
    let h = a.size + e - (s.content.size - s.openEnd);
    for (; c < a.childCount; ) {
      let g = a.child(c), b = f.matchType(g.type);
      if (!b)
        break;
      c++, (c > 1 || l == 0 || g.content.size) && (f = b, u.push(tu(g.mark(d.allowedMarks(g.marks)), c == 1 ? l : 0, c == a.childCount ? h : -1)));
    }
    let m = c == a.childCount;
    m || (h = -1), this.placed = bi(this.placed, n, me.from(u)), this.frontier[n].match = f, m && h < 0 && r && r.type == this.frontier[this.depth].type && this.frontier.length > 1 && this.closeFrontierNode();
    for (let g = 0, b = a; g < h; g++) {
      let v = b.lastChild;
      this.frontier.push({ type: v.type, match: v.contentMatchAt(v.childCount) }), b = v.content;
    }
    this.unplaced = m ? e == 0 ? De.empty : new De(vi(s.content, e - 1, 1), e - 1, h < 0 ? s.openEnd : e - 1) : new De(vi(s.content, e, c), s.openStart, s.openEnd);
  }
  mustMoveInline() {
    if (!this.$to.parent.isTextblock)
      return -1;
    let e = this.frontier[this.depth], n;
    if (!e.type.isTextblock || !ls(this.$to, this.$to.depth, e.type, e.match, !1) || this.$to.depth == this.depth && (n = this.findCloseLevel(this.$to)) && n.depth == this.depth)
      return -1;
    let { depth: r } = this.$to, i = this.$to.after(r);
    for (; r > 1 && i == this.$to.end(--r); )
      ++i;
    return i;
  }
  findCloseLevel(e) {
    e: for (let n = Math.min(this.depth, e.depth); n >= 0; n--) {
      let { match: r, type: i } = this.frontier[n], o = n < e.depth && e.end(n + 1) == e.pos + (e.depth - (n + 1)), s = ls(e, n, i, r, o);
      if (s) {
        for (let a = n - 1; a >= 0; a--) {
          let { match: l, type: c } = this.frontier[a], u = ls(e, a, c, l, !0);
          if (!u || u.childCount)
            continue e;
        }
        return { depth: n, fit: s, move: o ? e.doc.resolve(e.after(n + 1)) : e };
      }
    }
  }
  close(e) {
    let n = this.findCloseLevel(e);
    if (!n)
      return null;
    for (; this.depth > n.depth; )
      this.closeFrontierNode();
    n.fit.childCount && (this.placed = bi(this.placed, n.depth, n.fit)), e = n.move;
    for (let r = n.depth + 1; r <= e.depth; r++) {
      let i = e.node(r), o = i.type.contentMatch.fillBefore(i.content, !0, e.index(r));
      this.openFrontierNode(i.type, i.attrs, o);
    }
    return e;
  }
  openFrontierNode(e, n = null, r) {
    let i = this.frontier[this.depth];
    i.match = i.match.matchType(e), this.placed = bi(this.placed, this.depth, me.from(e.create(n, r))), this.frontier.push({ type: e, match: e.contentMatch });
  }
  closeFrontierNode() {
    let n = this.frontier.pop().match.fillBefore(me.empty, !0);
    n.childCount && (this.placed = bi(this.placed, this.frontier.length, n));
  }
}
function vi(t, e, n) {
  return e == 0 ? t.cutByIndex(n, t.childCount) : t.replaceChild(0, t.firstChild.copy(vi(t.firstChild.content, e - 1, n)));
}
function bi(t, e, n) {
  return e == 0 ? t.append(n) : t.replaceChild(t.childCount - 1, t.lastChild.copy(bi(t.lastChild.content, e - 1, n)));
}
function as(t, e) {
  for (let n = 0; n < e; n++)
    t = t.firstChild.content;
  return t;
}
function tu(t, e, n) {
  if (e <= 0)
    return t;
  let r = t.content;
  return e > 1 && (r = r.replaceChild(0, tu(r.firstChild, e - 1, r.childCount == 1 ? n - 1 : 0))), e > 0 && (r = t.type.contentMatch.fillBefore(r).append(r), n <= 0 && (r = r.append(t.type.contentMatch.matchFragment(r).fillBefore(me.empty, !0)))), t.copy(r);
}
function ls(t, e, n, r, i) {
  let o = t.node(e), s = i ? t.indexAfter(e) : t.index(e);
  if (s == o.childCount && !n.compatibleContent(o.type))
    return null;
  let a = r.fillBefore(o.content, !0, s);
  return a && !Mp(n, o.content, s) ? a : null;
}
function Mp(t, e, n) {
  for (let r = n; r < e.childCount; r++)
    if (!t.allowsMarks(e.child(r).marks))
      return !0;
  return !1;
}
function Ep(t) {
  return t.spec.defining || t.spec.definingForContent;
}
function Tp(t, e, n, r) {
  if (!r.size)
    return t.deleteRange(e, n);
  let i = t.doc.resolve(e), o = t.doc.resolve(n);
  if (eu(i, o, r))
    return t.step(new Yt(e, n, r));
  let s = ru(i, o);
  s[s.length - 1] == 0 && s.pop();
  let a = -(i.depth + 1);
  s.unshift(a);
  for (let d = i.depth, h = i.pos - 1; d > 0; d--, h--) {
    let m = i.node(d).type.spec;
    if (m.defining || m.definingAsContext || m.isolating)
      break;
    s.indexOf(d) > -1 ? a = d : i.before(d) == h && s.splice(1, 0, -d);
  }
  let l = s.indexOf(a), c = [], u = r.openStart;
  for (let d = r.content, h = 0; ; h++) {
    let m = d.firstChild;
    if (c.push(m), h == r.openStart)
      break;
    d = m.content;
  }
  for (let d = u - 1; d >= 0; d--) {
    let h = c[d], m = Ep(h.type);
    if (m && !h.sameMarkup(i.node(Math.abs(a) - 1)))
      u = d;
    else if (m || !h.type.isTextblock)
      break;
  }
  for (let d = r.openStart; d >= 0; d--) {
    let h = (d + u + 1) % (r.openStart + 1), m = c[h];
    if (m)
      for (let g = 0; g < s.length; g++) {
        let b = s[(g + l) % s.length], v = !0;
        b < 0 && (v = !1, b = -b);
        let y = i.node(b - 1), w = i.index(b - 1);
        if (y.canReplaceWith(w, w, m.type, m.marks))
          return t.replace(i.before(b), v ? o.after(b) : n, new De(nu(r.content, 0, r.openStart, h), h, r.openEnd));
      }
  }
  let f = t.steps.length;
  for (let d = s.length - 1; d >= 0 && (t.replace(e, n, r), !(t.steps.length > f)); d--) {
    let h = s[d];
    h < 0 || (e = i.before(h), n = o.after(h));
  }
}
function nu(t, e, n, r, i) {
  if (e < n) {
    let o = t.firstChild;
    t = t.replaceChild(0, o.copy(nu(o.content, e + 1, n, r, o)));
  }
  if (e > r) {
    let o = i.contentMatchAt(0), s = o.fillBefore(t).append(t);
    t = s.append(o.matchFragment(s).fillBefore(me.empty, !0));
  }
  return t;
}
function Ap(t, e, n, r) {
  if (!r.isInline && e == n && t.doc.resolve(e).parent.content.size) {
    let i = Np(t.doc, e, r.type);
    i != null && (e = n = i);
  }
  t.replaceRange(e, n, new De(me.from(r), 0, 0));
}
function Rp(t, e, n) {
  let r = t.doc.resolve(e), i = t.doc.resolve(n);
  if (r.parent.isTextblock && i.parent.isTextblock && r.start() != i.start() && r.parentOffset == 0 && i.parentOffset == 0) {
    let s = r.sharedDepth(n), a = !1;
    for (let l = r.depth; l > s; l--)
      r.node(l).type.spec.isolating && (a = !0);
    for (let l = i.depth; l > s; l--)
      i.node(l).type.spec.isolating && (a = !0);
    if (!a) {
      for (let l = r.depth; l > 0 && e == r.start(l); l--)
        e = r.before(l);
      for (let l = i.depth; l > 0 && n == i.start(l); l--)
        n = i.before(l);
      r = t.doc.resolve(e), i = t.doc.resolve(n);
    }
  }
  let o = ru(r, i);
  for (let s = 0; s < o.length; s++) {
    let a = o[s], l = s == o.length - 1;
    if (l && a == 0 || r.node(a).type.contentMatch.validEnd)
      return t.delete(r.start(a), i.end(a));
    if (a > 0 && (l || r.node(a - 1).canReplace(r.index(a - 1), i.indexAfter(a - 1))))
      return t.delete(r.before(a), i.after(a));
  }
  for (let s = 1; s <= r.depth && s <= i.depth; s++)
    if (e - r.start(s) == r.depth - s && n > r.end(s) && i.end(s) - n != i.depth - s && r.start(s - 1) == i.start(s - 1) && r.node(s - 1).canReplace(r.index(s - 1), i.index(s - 1)))
      return t.delete(r.before(s), n);
  t.delete(e, n);
}
function ru(t, e) {
  let n = [], r = Math.min(t.depth, e.depth);
  for (let i = r; i >= 0; i--) {
    let o = t.start(i);
    if (o < t.pos - (t.depth - i) || e.end(i) > e.pos + (e.depth - i) || t.node(i).type.spec.isolating || e.node(i).type.spec.isolating)
      break;
    (o == e.start(i) || i == t.depth && i == e.depth && t.parent.inlineContent && e.parent.inlineContent && i && e.start(i - 1) == o - 1) && n.push(i);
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
    for (let o in n.attrs)
      r[o] = n.attrs[o];
    r[this.attr] = this.value;
    let i = n.type.create(r, null, n.marks);
    return Ut.fromReplace(e, this.pos, this.pos + 1, new De(me.from(i), 0, n.isLeaf ? 0 : 1));
  }
  getMap() {
    return Nn.empty;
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
class Ri extends fn {
  /**
  Construct an attribute step.
  */
  constructor(e, n) {
    super(), this.attr = e, this.value = n;
  }
  apply(e) {
    let n = /* @__PURE__ */ Object.create(null);
    for (let i in e.attrs)
      n[i] = e.attrs[i];
    n[this.attr] = this.value;
    let r = e.type.create(n, e.content, e.marks);
    return Ut.ok(r);
  }
  getMap() {
    return Nn.empty;
  }
  invert(e) {
    return new Ri(this.attr, e.attrs[this.attr]);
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
    return new Ri(n.attr, n.value);
  }
}
fn.jsonID("docAttr", Ri);
let ni = class extends Error {
};
ni = function t(e) {
  let n = Error.call(this, e);
  return n.__proto__ = t.prototype, n;
};
ni.prototype = Object.create(Error.prototype);
ni.prototype.constructor = ni;
ni.prototype.name = "TransformError";
class Ip {
  /**
  Create a transform that starts with the given document.
  */
  constructor(e) {
    this.doc = e, this.steps = [], this.docs = [], this.mapping = new Oo();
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
      throw new ni(n.failed);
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
      let i = this.mapping.maps[r];
      r && (e = i.map(e, 1), n = i.map(n, -1)), i.forEach((o, s, a, l) => {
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
    let i = Go(this.doc, e, n, r);
    return i && this.step(i), this;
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
    return Tp(this, e, n, r), this;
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
    return Ap(this, e, n, r), this;
  }
  /**
  Delete the given range, expanding it to cover fully covered
  parent nodes until a valid replace is found.
  */
  deleteRange(e, n) {
    return Rp(this, e, n), this;
  }
  /**
  Split the content in the given range off from its parent, if there
  is sibling content before or after it, and move it up the tree to
  the depth specified by `target`. You'll probably want to use
  [`liftTarget`](https://prosemirror.net/docs/ref/#transform.liftTarget) to compute `target`, to make
  sure the lift is valid.
  */
  lift(e, n) {
    return pp(this, e, n), this;
  }
  /**
  Join the blocks around the given position. If depth is 2, their
  last and first siblings are also joined, and so on.
  */
  join(e, n = 1) {
    return Sp(this, e, n), this;
  }
  /**
  Wrap the given [range](https://prosemirror.net/docs/ref/#model.NodeRange) in the given set of wrappers.
  The wrappers are assumed to be valid in this position, and should
  probably be computed with [`findWrapping`](https://prosemirror.net/docs/ref/#transform.findWrapping).
  */
  wrap(e, n) {
    return yp(this, e, n), this;
  }
  /**
  Set the type of all textblocks (partly) between `from` and `to` to
  the given node type with the given attributes.
  */
  setBlockType(e, n = e, r, i = null) {
    return vp(this, e, n, r, i), this;
  }
  /**
  Change the type, attributes, and/or marks of the node at `pos`.
  When `type` isn't given, the existing node type is preserved,
  */
  setNodeMarkup(e, n, r = null, i) {
    return xp(this, e, n, r, i), this;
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
    return this.step(new Ri(e, n)), this;
  }
  /**
  Add a mark to the node at position `pos`.
  */
  addNodeMark(e, n) {
    return this.step(new cr(e, n)), this;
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
      let i = r.marks, o, s = [];
      for (; o = n.isInSet(i); )
        s.push(new Rr(e, o)), i = o.removeFromSet(i);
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
    return wp(this, e, n, r), this;
  }
  /**
  Add the given mark to the inline content between `from` and `to`.
  */
  addMark(e, n, r) {
    return dp(this, e, n, r), this;
  }
  /**
  Remove marks from inline nodes between `from` and `to`. When
  `mark` is a single mark, remove precisely that mark. When it is
  a mark type, remove all marks of that type. When it is null,
  remove all marks of any type.
  */
  removeMark(e, n, r) {
    return fp(this, e, n, r), this;
  }
  /**
  Removes all marks and nodes from the content of the node at
  `pos` that don't match the given new parent node type. Accepts
  an optional starting [content match](https://prosemirror.net/docs/ref/#model.ContentMatch) as
  third argument.
  */
  clearIncompatible(e, n, r) {
    return aa(this, e, n, r), this;
  }
}
const cs = /* @__PURE__ */ Object.create(null);
class Ft {
  /**
  Initialize a selection with the head and anchor and ranges. If no
  ranges are given, constructs a single range across `$anchor` and
  `$head`.
  */
  constructor(e, n, r) {
    this.$anchor = e, this.$head = n, this.ranges = r || [new $p(e.min(n), e.max(n))];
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
    let r = n.content.lastChild, i = null;
    for (let a = 0; a < n.openEnd; a++)
      i = r, r = r.lastChild;
    let o = e.steps.length, s = this.ranges;
    for (let a = 0; a < s.length; a++) {
      let { $from: l, $to: c } = s[a], u = e.mapping.slice(o);
      e.replaceRange(u.map(l.pos), u.map(c.pos), a ? De.empty : n), a == 0 && nl(e, o, (r ? r.isInline : i && i.isTextblock) ? -1 : 1);
    }
  }
  /**
  Replace the selection with the given node, appending the changes
  to the given transaction.
  */
  replaceWith(e, n) {
    let r = e.steps.length, i = this.ranges;
    for (let o = 0; o < i.length; o++) {
      let { $from: s, $to: a } = i[o], l = e.mapping.slice(r), c = l.map(s.pos), u = l.map(a.pos);
      o ? e.deleteRange(c, u) : (e.replaceRangeWith(c, u, n), nl(e, r, n.isInline ? -1 : 1));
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
    let i = e.parent.inlineContent ? new xn(e) : Kr(e.node(0), e.parent, e.pos, e.index(), n, r);
    if (i)
      return i;
    for (let o = e.depth - 1; o >= 0; o--) {
      let s = n < 0 ? Kr(e.node(0), e.node(o), e.before(o + 1), e.index(o), n, r) : Kr(e.node(0), e.node(o), e.after(o + 1), e.index(o) + 1, n, r);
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
    let r = cs[n.type];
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
    if (e in cs)
      throw new RangeError("Duplicate use of selection JSON ID " + e);
    return cs[e] = n, n.prototype.jsonID = e, n;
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
class $p {
  /**
  Create a range.
  */
  constructor(e, n) {
    this.$from = e, this.$to = n;
  }
}
let el = !1;
function tl(t) {
  !el && !t.parent.inlineContent && (el = !0, console.warn("TextSelection endpoint not pointing into a node with inline content (" + t.parent.type.name + ")"));
}
class xn extends Ft {
  /**
  Construct a text selection between the given points.
  */
  constructor(e, n = e) {
    tl(e), tl(n), super(e, n);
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
    let i = e.resolve(n.map(this.anchor));
    return new xn(i.parent.inlineContent ? i : r, r);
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
    return new Xo(this.anchor, this.head);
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
    let i = e.resolve(n);
    return new this(i, r == n ? i : e.resolve(r));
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
    let i = e.pos - n.pos;
    if ((!r || i) && (r = i >= 0 ? 1 : -1), !n.parent.inlineContent) {
      let o = Ft.findFrom(n, r, !0) || Ft.findFrom(n, -r, !0);
      if (o)
        n = o.$head;
      else
        return Ft.near(n, r);
    }
    return e.parent.inlineContent || (i == 0 ? e = n : (e = (Ft.findFrom(e, -r, !0) || Ft.findFrom(e, r, !0)).$anchor, e.pos < n.pos != i < 0 && (e = n))), new xn(e, n);
  }
}
Ft.jsonID("text", xn);
class Xo {
  constructor(e, n) {
    this.anchor = e, this.head = n;
  }
  map(e) {
    return new Xo(e.map(this.anchor), e.map(this.head));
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
    let { deleted: r, pos: i } = n.mapResult(this.anchor), o = e.resolve(i);
    return r ? Ft.near(o) : new Dt(o);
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
    return new la(this.anchor);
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
class la {
  constructor(e) {
    this.anchor = e;
  }
  map(e) {
    let { deleted: n, pos: r } = e.mapResult(this.anchor);
    return n ? new Xo(r, r) : new la(r);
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
    return Dp;
  }
}
Ft.jsonID("all", zn);
const Dp = {
  map() {
    return this;
  },
  resolve(t) {
    return new zn(t);
  }
};
function Kr(t, e, n, r, i, o = !1) {
  if (e.inlineContent)
    return xn.create(t, n);
  for (let s = r - (i > 0 ? 0 : 1); i > 0 ? s < e.childCount : s >= 0; s += i) {
    let a = e.child(s);
    if (a.isAtom) {
      if (!o && Dt.isSelectable(a))
        return Dt.create(t, n - (i < 0 ? a.nodeSize : 0));
    } else {
      let l = Kr(t, a, n + i, i < 0 ? a.childCount : 0, i, o);
      if (l)
        return l;
    }
    n += a.nodeSize * i;
  }
  return null;
}
function nl(t, e, n) {
  let r = t.steps.length - 1;
  if (r < e)
    return;
  let i = t.steps[r];
  if (!(i instanceof Yt || i instanceof nn))
    return;
  let o = t.mapping.maps[r], s;
  o.forEach((a, l, c, u) => {
    s == null && (s = u);
  }), t.setSelection(Ft.near(t.doc.resolve(s), n));
}
function rl(t, e) {
  return !e || !t ? t : t.bind(e);
}
class fo {
  constructor(e, n, r) {
    this.name = e, this.init = rl(n.init, r), this.apply = rl(n.apply, r);
  }
}
new fo("doc", {
  init(t) {
    return t.doc || t.schema.topNodeType.createAndFill();
  },
  apply(t) {
    return t.doc;
  }
}), new fo("selection", {
  init(t, e) {
    return t.selection || Ft.atStart(e.doc);
  },
  apply(t) {
    return t.selection;
  }
}), new fo("storedMarks", {
  init(t) {
    return t.storedMarks || null;
  },
  apply(t, e, n, r) {
    return r.selection.$cursor ? t.storedMarks : null;
  }
}), new fo("scrollToSelection", {
  init() {
    return 0;
  },
  apply(t, e) {
    return t.scrolledIntoView ? e + 1 : e;
  }
});
const iu = (t, e) => t.selection.empty ? !1 : (e && e(t.tr.deleteSelection().scrollIntoView()), !0);
function ou(t, e) {
  let { $cursor: n } = t.selection;
  return !n || (e ? !e.endOfTextblock("backward", t) : n.parentOffset > 0) ? null : n;
}
const su = (t, e, n) => {
  let r = ou(t, n);
  if (!r)
    return !1;
  let i = ca(r);
  if (!i) {
    let s = r.blockRange(), a = s && ci(s);
    return a == null ? !1 : (e && e(t.tr.lift(s, a).scrollIntoView()), !0);
  }
  let o = i.nodeBefore;
  if (mu(t, i, e, -1))
    return !0;
  if (r.parent.content.size == 0 && (ri(o, "end") || Dt.isSelectable(o)))
    for (let s = r.depth; ; s--) {
      let a = Go(t.doc, r.before(s), r.after(s), De.empty);
      if (a && a.slice.size < a.to - a.from) {
        if (e) {
          let l = t.tr.step(a);
          l.setSelection(ri(o, "end") ? Ft.findFrom(l.doc.resolve(l.mapping.map(i.pos, -1)), -1) : Dt.create(l.doc, i.pos - o.nodeSize)), e(l.scrollIntoView());
        }
        return !0;
      }
      if (s == 1 || r.node(s - 1).childCount > 1)
        break;
    }
  return o.isAtom && i.depth == r.depth - 1 ? (e && e(t.tr.delete(i.pos - o.nodeSize, i.pos).scrollIntoView()), !0) : !1;
}, Lp = (t, e, n) => {
  let r = ou(t, n);
  if (!r)
    return !1;
  let i = ca(r);
  return i ? au(t, i, e) : !1;
}, Pp = (t, e, n) => {
  let r = cu(t, n);
  if (!r)
    return !1;
  let i = ua(r);
  return i ? au(t, i, e) : !1;
};
function au(t, e, n) {
  let r = e.nodeBefore, i = r, o = e.pos - 1;
  for (; !i.isTextblock; o--) {
    if (i.type.spec.isolating)
      return !1;
    let u = i.lastChild;
    if (!u)
      return !1;
    i = u;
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
  let c = Go(t.doc, o, l, De.empty);
  if (!c || c.from != o || c instanceof Yt && c.slice.size >= l - o)
    return !1;
  if (n) {
    let u = t.tr.step(c);
    u.setSelection(xn.create(u.doc, o)), n(u.scrollIntoView());
  }
  return !0;
}
function ri(t, e, n = !1) {
  for (let r = t; r; r = e == "start" ? r.firstChild : r.lastChild) {
    if (r.isTextblock)
      return !0;
    if (n && r.childCount != 1)
      return !1;
  }
  return !1;
}
const lu = (t, e, n) => {
  let { $head: r, empty: i } = t.selection, o = r;
  if (!i)
    return !1;
  if (r.parent.isTextblock) {
    if (n ? !n.endOfTextblock("backward", t) : r.parentOffset > 0)
      return !1;
    o = ca(r);
  }
  let s = o && o.nodeBefore;
  return !s || !Dt.isSelectable(s) ? !1 : (e && e(t.tr.setSelection(Dt.create(t.doc, o.pos - s.nodeSize)).scrollIntoView()), !0);
};
function ca(t) {
  if (!t.parent.type.spec.isolating)
    for (let e = t.depth - 1; e >= 0; e--) {
      if (t.index(e) > 0)
        return t.doc.resolve(t.before(e + 1));
      if (t.node(e).type.spec.isolating)
        break;
    }
  return null;
}
function cu(t, e) {
  let { $cursor: n } = t.selection;
  return !n || (e ? !e.endOfTextblock("forward", t) : n.parentOffset < n.parent.content.size) ? null : n;
}
const uu = (t, e, n) => {
  let r = cu(t, n);
  if (!r)
    return !1;
  let i = ua(r);
  if (!i)
    return !1;
  let o = i.nodeAfter;
  if (mu(t, i, e, 1))
    return !0;
  if (r.parent.content.size == 0 && (ri(o, "start") || Dt.isSelectable(o))) {
    let s = Go(t.doc, r.before(), r.after(), De.empty);
    if (s && s.slice.size < s.to - s.from) {
      if (e) {
        let a = t.tr.step(s);
        a.setSelection(ri(o, "start") ? Ft.findFrom(a.doc.resolve(a.mapping.map(i.pos)), 1) : Dt.create(a.doc, a.mapping.map(i.pos))), e(a.scrollIntoView());
      }
      return !0;
    }
  }
  return o.isAtom && i.depth == r.depth - 1 ? (e && e(t.tr.delete(i.pos, i.pos + o.nodeSize).scrollIntoView()), !0) : !1;
}, du = (t, e, n) => {
  let { $head: r, empty: i } = t.selection, o = r;
  if (!i)
    return !1;
  if (r.parent.isTextblock) {
    if (n ? !n.endOfTextblock("forward", t) : r.parentOffset < r.parent.content.size)
      return !1;
    o = ua(r);
  }
  let s = o && o.nodeAfter;
  return !s || !Dt.isSelectable(s) ? !1 : (e && e(t.tr.setSelection(Dt.create(t.doc, o.pos)).scrollIntoView()), !0);
};
function ua(t) {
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
const zp = (t, e) => {
  let n = t.selection, r = n instanceof Dt, i;
  if (r) {
    if (n.node.isTextblock || !Lr(t.doc, n.from))
      return !1;
    i = n.from;
  } else if (i = Jo(t.doc, n.from, -1), i == null)
    return !1;
  if (e) {
    let o = t.tr.join(i);
    r && o.setSelection(Dt.create(o.doc, i - t.doc.resolve(i).nodeBefore.nodeSize)), e(o.scrollIntoView());
  }
  return !0;
}, Op = (t, e) => {
  let n = t.selection, r;
  if (n instanceof Dt) {
    if (n.node.isTextblock || !Lr(t.doc, n.to))
      return !1;
    r = n.to;
  } else if (r = Jo(t.doc, n.to, 1), r == null)
    return !1;
  return e && e(t.tr.join(r).scrollIntoView()), !0;
}, Fp = (t, e) => {
  let { $from: n, $to: r } = t.selection, i = n.blockRange(r), o = i && ci(i);
  return o == null ? !1 : (e && e(t.tr.lift(i, o).scrollIntoView()), !0);
}, fu = (t, e) => {
  let { $head: n, $anchor: r } = t.selection;
  return !n.parent.type.spec.code || !n.sameParent(r) ? !1 : (e && e(t.tr.insertText(`
`).scrollIntoView()), !0);
};
function da(t) {
  for (let e = 0; e < t.edgeCount; e++) {
    let { type: n } = t.edge(e);
    if (n.isTextblock && !n.hasRequiredAttrs())
      return n;
  }
  return null;
}
const Bp = (t, e) => {
  let { $head: n, $anchor: r } = t.selection;
  if (!n.parent.type.spec.code || !n.sameParent(r))
    return !1;
  let i = n.node(-1), o = n.indexAfter(-1), s = da(i.contentMatchAt(o));
  if (!s || !i.canReplaceWith(o, o, s))
    return !1;
  if (e) {
    let a = n.after(), l = t.tr.replaceWith(a, a, s.createAndFill());
    l.setSelection(Ft.near(l.doc.resolve(a), 1)), e(l.scrollIntoView());
  }
  return !0;
}, hu = (t, e) => {
  let n = t.selection, { $from: r, $to: i } = n;
  if (n instanceof zn || r.parent.inlineContent || i.parent.inlineContent)
    return !1;
  let o = da(i.parent.contentMatchAt(i.indexAfter()));
  if (!o || !o.isTextblock)
    return !1;
  if (e) {
    let s = (!r.parentOffset && i.index() < i.parent.childCount ? r : i).pos, a = t.tr.insert(s, o.createAndFill());
    a.setSelection(xn.create(a.doc, s + 1)), e(a.scrollIntoView());
  }
  return !0;
}, pu = (t, e) => {
  let { $cursor: n } = t.selection;
  if (!n || n.parent.content.size)
    return !1;
  if (n.depth > 1 && n.after() != n.end(-1)) {
    let o = n.before();
    if (Qn(t.doc, o))
      return e && e(t.tr.split(o).scrollIntoView()), !0;
  }
  let r = n.blockRange(), i = r && ci(r);
  return i == null ? !1 : (e && e(t.tr.lift(r, i).scrollIntoView()), !0);
};
function Kp(t) {
  return (e, n) => {
    if (e.selection instanceof Dt && e.selection.node.isBlock) {
      let { $from: h } = e.selection;
      return !h.parentOffset || !Qn(e.doc, h.pos) ? !1 : (n && n(e.tr.split(h.pos).scrollIntoView()), !0);
    }
    if (!e.selection.$from.depth)
      return !1;
    let r = e.tr;
    !e.selection.empty && (e.selection instanceof xn || e.selection instanceof zn) && r.deleteSelection();
    let { $from: i } = r.selection, o = r.steps.length, s = [], a, l, c = !1, u = !1;
    for (let h = i.depth; ; h--)
      if (i.node(h).isBlock) {
        c = i.end(h) == i.pos + (i.depth - h), u = i.start(h) == i.pos - (i.depth - h), l = da(i.node(h - 1).contentMatchAt(i.indexAfter(h - 1))), s.unshift(c && l ? { type: l } : null), a = h;
        break;
      } else {
        if (h == 1)
          return !1;
        s.unshift(null);
      }
    let f = i.pos, d = Qn(r.doc, f, s.length, s);
    if (d || (s[0] = l ? { type: l } : null, d = Qn(r.doc, f, s.length, s)), !d)
      return !1;
    if (r.split(f, s.length, s), !c && u && i.node(a).type != l) {
      let h = r.mapping.slice(o), m = h.map(i.before(a)), g = r.doc.resolve(m);
      l && i.node(a - 1).canReplaceWith(g.index(), g.index() + 1, l) && r.setNodeMarkup(h.map(i.before(a)), l);
    }
    return n && n(r.scrollIntoView()), !0;
  };
}
const Hp = Kp(), _p = (t, e) => {
  let { $from: n, to: r } = t.selection, i, o = n.sharedDepth(r);
  return o == 0 ? !1 : (i = n.before(o), e && e(t.tr.setSelection(Dt.create(t.doc, i))), !0);
};
function jp(t, e, n) {
  let r = e.nodeBefore, i = e.nodeAfter, o = e.index();
  return !r || !i || !r.type.compatibleContent(i.type) ? !1 : !r.content.size && e.parent.canReplace(o - 1, o) ? (n && n(t.tr.delete(e.pos - r.nodeSize, e.pos).scrollIntoView()), !0) : !e.parent.canReplace(o, o + 1) || !(i.isTextblock || Lr(t.doc, e.pos)) ? !1 : (n && n(t.tr.join(e.pos).scrollIntoView()), !0);
}
function mu(t, e, n, r) {
  let i = e.nodeBefore, o = e.nodeAfter, s, a, l = i.type.spec.isolating || o.type.spec.isolating;
  if (!l && jp(t, e, n))
    return !0;
  let c = !l && e.parent.canReplace(e.index(), e.index() + 1);
  if (c && (s = (a = i.contentMatchAt(i.childCount)).findWrapping(o.type)) && a.matchType(s[0] || o.type).validEnd) {
    if (n) {
      let h = e.pos + o.nodeSize, m = me.empty;
      for (let v = s.length - 1; v >= 0; v--)
        m = me.from(s[v].create(null, m));
      m = me.from(i.copy(m));
      let g = t.tr.step(new nn(e.pos - 1, h, e.pos, h, new De(m, 1, 0), s.length, !0)), b = g.doc.resolve(h + 2 * s.length);
      b.nodeAfter && b.nodeAfter.type == i.type && Lr(g.doc, b.pos) && g.join(b.pos), n(g.scrollIntoView());
    }
    return !0;
  }
  let u = o.type.spec.isolating || r > 0 && l ? null : Ft.findFrom(e, 1), f = u && u.$from.blockRange(u.$to), d = f && ci(f);
  if (d != null && d >= e.depth)
    return n && n(t.tr.lift(f, d).scrollIntoView()), !0;
  if (c && ri(o, "start", !0) && ri(i, "end")) {
    let h = i, m = [];
    for (; m.push(h), !h.isTextblock; )
      h = h.lastChild;
    let g = o, b = 1;
    for (; !g.isTextblock; g = g.firstChild)
      b++;
    if (h.canReplace(h.childCount, h.childCount, g.content)) {
      if (n) {
        let v = me.empty;
        for (let w = m.length - 1; w >= 0; w--)
          v = me.from(m[w].copy(v));
        let y = t.tr.step(new nn(e.pos - m.length, e.pos + o.nodeSize, e.pos + b, e.pos + o.nodeSize - b, new De(v, m.length, 0), 0, !0));
        n(y.scrollIntoView());
      }
      return !0;
    }
  }
  return !1;
}
function gu(t) {
  return function(e, n) {
    let r = e.selection, i = t < 0 ? r.$from : r.$to, o = i.depth;
    for (; i.node(o).isInline; ) {
      if (!o)
        return !1;
      o--;
    }
    return i.node(o).isTextblock ? (n && n(e.tr.setSelection(xn.create(e.doc, t < 0 ? i.start(o) : i.end(o)))), !0) : !1;
  };
}
const qp = gu(-1), Wp = gu(1);
function Vp(t, e = null) {
  return function(n, r) {
    let { $from: i, $to: o } = n.selection, s = i.blockRange(o), a = s && Gc(s, t, e);
    return a ? (r && r(n.tr.wrap(s, a).scrollIntoView()), !0) : !1;
  };
}
function il(t, e = null) {
  return function(n, r) {
    let i = !1;
    for (let o = 0; o < n.selection.ranges.length && !i; o++) {
      let { $from: { pos: s }, $to: { pos: a } } = n.selection.ranges[o];
      n.doc.nodesBetween(s, a, (l, c) => {
        if (i)
          return !1;
        if (!(!l.isTextblock || l.hasMarkup(t, e)))
          if (l.type == t)
            i = !0;
          else {
            let u = n.doc.resolve(c), f = u.index();
            i = u.parent.canReplaceWith(f, f + 1, t);
          }
      });
    }
    if (!i)
      return !1;
    if (r) {
      let o = n.tr;
      for (let s = 0; s < n.selection.ranges.length; s++) {
        let { $from: { pos: a }, $to: { pos: l } } = n.selection.ranges[s];
        o.setBlockType(a, l, t, e);
      }
      r(o.scrollIntoView());
    }
    return !0;
  };
}
function fa(...t) {
  return function(e, n, r) {
    for (let i = 0; i < t.length; i++)
      if (t[i](e, n, r))
        return !0;
    return !1;
  };
}
fa(iu, su, lu);
fa(iu, uu, du);
fa(fu, hu, pu, Hp);
typeof navigator < "u" ? /Mac|iP(hone|[oa]d)/.test(navigator.platform) : typeof os < "u" && os.platform && os.platform() == "darwin";
function Yp(t, e = null) {
  return function(n, r) {
    let { $from: i, $to: o } = n.selection, s = i.blockRange(o);
    if (!s)
      return !1;
    let a = r ? n.tr : null;
    return Up(a, s, t, e) ? (r && r(a.scrollIntoView()), !0) : !1;
  };
}
function Up(t, e, n, r = null) {
  let i = !1, o = e, s = e.$from.doc;
  if (e.depth >= 2 && e.$from.node(e.depth - 1).type.compatibleContent(n) && e.startIndex == 0) {
    if (e.$from.index(e.depth - 1) == 0)
      return !1;
    let l = s.resolve(e.start - 2);
    o = new Lo(l, l, e.depth), e.endIndex < e.parent.childCount && (e = new Lo(e.$from, s.resolve(e.$to.end(e.depth)), e.depth)), i = !0;
  }
  let a = Gc(o, n, r, e);
  return a ? (t && Jp(t, e, a, i, n), !0) : !1;
}
function Jp(t, e, n, r, i) {
  let o = me.empty;
  for (let u = n.length - 1; u >= 0; u--)
    o = me.from(n[u].type.create(n[u].attrs, o));
  t.step(new nn(e.start - (r ? 2 : 0), e.end, e.start, e.end, new De(o, 0, 0), n.length, !0));
  let s = 0;
  for (let u = 0; u < n.length; u++)
    n[u].type == i && (s = u + 1);
  let a = n.length - s, l = e.start + n.length - (r ? 2 : 0), c = e.parent;
  for (let u = e.startIndex, f = e.endIndex, d = !0; u < f; u++, d = !1)
    !d && Qn(t.doc, l, a) && (t.split(l, a), l += 2 * a), l += c.child(u).nodeSize;
  return t;
}
function Gp(t) {
  return function(e, n) {
    let { $from: r, $to: i } = e.selection, o = r.blockRange(i, (s) => s.childCount > 0 && s.firstChild.type == t);
    return o ? n ? r.node(o.depth - 1).type == t ? Xp(e, n, t, o) : Zp(e, n, o) : !0 : !1;
  };
}
function Xp(t, e, n, r) {
  let i = t.tr, o = r.end, s = r.$to.end(r.depth);
  o < s && (i.step(new nn(o - 1, s, o, s, new De(me.from(n.create(null, r.parent.copy())), 1, 0), 1, !0)), r = new Lo(i.doc.resolve(r.$from.pos), i.doc.resolve(s), r.depth));
  const a = ci(r);
  if (a == null)
    return !1;
  i.lift(r, a);
  let l = i.doc.resolve(i.mapping.map(o, -1) - 1);
  return Lr(i.doc, l.pos) && l.nodeBefore.type == l.nodeAfter.type && i.join(l.pos), e(i.scrollIntoView()), !0;
}
function Zp(t, e, n) {
  let r = t.tr, i = n.parent;
  for (let h = n.end, m = n.endIndex - 1, g = n.startIndex; m > g; m--)
    h -= i.child(m).nodeSize, r.delete(h - 1, h + 1);
  let o = r.doc.resolve(n.start), s = o.nodeAfter;
  if (r.mapping.map(n.end) != n.start + o.nodeAfter.nodeSize)
    return !1;
  let a = n.startIndex == 0, l = n.endIndex == i.childCount, c = o.node(-1), u = o.index(-1);
  if (!c.canReplace(u + (a ? 0 : 1), u + 1, s.content.append(l ? me.empty : me.from(i))))
    return !1;
  let f = o.pos, d = f + s.nodeSize;
  return r.step(new nn(f - (a ? 1 : 0), d + (l ? 1 : 0), f + 1, d - 1, new De((a ? me.empty : me.from(i.copy(me.empty))).append(l ? me.empty : me.from(i.copy(me.empty))), a ? 0 : 1, l ? 0 : 1), a ? 0 : 1)), e(r.scrollIntoView()), !0;
}
function Qp(t) {
  return function(e, n) {
    let { $from: r, $to: i } = e.selection, o = r.blockRange(i, (c) => c.childCount > 0 && c.firstChild.type == t);
    if (!o)
      return !1;
    let s = o.startIndex;
    if (s == 0)
      return !1;
    let a = o.parent, l = a.child(s - 1);
    if (l.type != t)
      return !1;
    if (n) {
      let c = l.lastChild && l.lastChild.type == a.type, u = me.from(c ? t.create() : null), f = new De(me.from(t.create(null, me.from(a.type.create(null, u)))), c ? 3 : 1, 0), d = o.start, h = o.end;
      n(e.tr.step(new nn(d - (c ? 3 : 1), h, d, h, f, 1, !0)).scrollIntoView());
    }
    return !0;
  };
}
function yu(t) {
  const { state: e, transaction: n } = t;
  let { selection: r } = n, { doc: i } = n, { storedMarks: o } = n;
  return {
    ...e,
    apply: e.apply.bind(e),
    applyTransaction: e.applyTransaction.bind(e),
    plugins: e.plugins,
    schema: e.schema,
    reconfigure: e.reconfigure.bind(e),
    toJSON: e.toJSON.bind(e),
    get storedMarks() {
      return o;
    },
    get selection() {
      return r;
    },
    get doc() {
      return i;
    },
    get tr() {
      return r = n.selection, i = n.doc, o = n.storedMarks, n;
    }
  };
}
var em = class vu {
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
    const { rawCommands: e, editor: n, state: r } = this, { view: i } = n, { tr: o } = r, s = this.buildProps(o);
    return Object.fromEntries(Object.entries(e).map(([a, l]) => [a, (...u) => {
      const f = l(...u)(s);
      return !o.getMeta("preventDispatch") && !this.hasCustomState && i.dispatch(o), f;
    }]));
  }
  get chain() {
    return () => this.createChain();
  }
  get can() {
    return () => this.createCan();
  }
  createChain(e, n = !0) {
    const { rawCommands: r, editor: i, state: o } = this, { view: s } = i, a = [], l = !!e, c = e || o.tr, u = () => (!l && n && !c.getMeta("preventDispatch") && !this.hasCustomState && s.dispatch(c), a.every((d) => d === !0)), f = {
      ...Object.fromEntries(Object.entries(r).map(([d, h]) => [d, (...g) => {
        const b = this.buildProps(c, n), v = h(...g)(b);
        return a.push(v), f;
      }])),
      run: u
    };
    return f;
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
    const { rawCommands: n, state: r } = this, i = !1, o = e || r.tr, s = this.buildProps(o, i);
    return {
      ...Object.fromEntries(Object.entries(n).map(([a, l]) => [a, (...c) => l(...c)({
        ...s,
        dispatch: void 0
      })])),
      chain: () => this.createChain(o, i)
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
    const e = vu.createFakeChain();
    return new Proxy({ chain: () => e }, { get: (n, r) => {
      if (r !== "then")
        return r === "chain" ? n.chain : () => !1;
    } });
  }
  buildProps(e, n = !0) {
    const { rawCommands: r, editor: i, state: o } = this, { view: s } = i, a = {
      tr: e,
      editor: i,
      view: s,
      state: yu({
        state: o,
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
const tm = () => ({ editor: t, view: e }) => (requestAnimationFrame(() => {
  if (!t.isDestroyed) {
    var n;
    e.dom.blur(), (n = window) === null || n === void 0 || (n = n.getSelection()) === null || n === void 0 || n.removeAllRanges();
  }
}), !0), nm = (t = !0) => ({ commands: e }) => e.setContent("", { emitUpdate: t }), rm = () => ({ state: t, tr: e, dispatch: n }) => {
  const { selection: r } = e, { ranges: i } = r;
  return n && i.forEach(({ $from: o, $to: s }) => {
    t.doc.nodesBetween(o.pos, s.pos, (a, l) => {
      if (a.type.isText) return;
      const { doc: c, mapping: u } = e, f = c.resolve(u.map(l)), d = c.resolve(u.map(l + a.nodeSize)), h = f.blockRange(d);
      if (!h) return;
      const m = ci(h);
      if (a.type.isTextblock) {
        const { defaultType: g } = f.parent.contentMatchAt(f.index());
        e.setNodeMarkup(h.start, g);
      }
      (m || m === 0) && e.lift(h, m);
    });
  }), !0;
}, im = (t) => (e) => t(e), om = () => ({ state: t, dispatch: e }) => hu(t, e), sm = (t, e) => ({ editor: n, tr: r }) => {
  const { state: i } = n, o = i.doc.slice(t.from, t.to);
  r.deleteRange(t.from, t.to);
  const s = r.mapping.map(e);
  return r.insert(s, o.content), r.setSelection(new ln(r.doc.resolve(Math.max(s - 1, 0)))), !0;
}, am = () => ({ tr: t, dispatch: e }) => {
  const { selection: n } = t, r = n.$anchor.node();
  if (r.content.size > 0) return !1;
  const i = t.selection.$anchor;
  for (let o = i.depth; o > 0; o -= 1) if (i.node(o).type === r.type) {
    if (e) {
      const s = i.before(o), a = i.after(o);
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
const lm = (t) => ({ tr: e, state: n, dispatch: r }) => {
  const i = dn(t, n.schema), o = e.selection.$anchor;
  for (let s = o.depth; s > 0; s -= 1) if (o.node(s).type === i) {
    if (r) {
      const a = o.before(s), l = o.after(s);
      e.delete(a, l).scrollIntoView();
    }
    return !0;
  }
  return !1;
}, cm = (t) => ({ tr: e, dispatch: n }) => {
  const { from: r, to: i } = t;
  return n && e.delete(r, i), !0;
}, um = (t) => t.content ? /^text(\*|\+)/.test(t.content) : !1, ol = (t, e, n) => {
  if (!t.parent.isInline || n === "left" && t.pos > t.start() || n === "right" && t.pos < t.end()) return t.pos;
  const r = e.nodes[t.parent.type.name].spec;
  return um(r) ? n === "left" ? t.start() - 1 : t.end() + 1 : t.pos;
}, dm = (t, e, n) => ({
  from: ol(t, n, "left"),
  to: ol(e, n, "right")
}), fm = () => ({ state: t, dispatch: e }) => {
  if (t.selection.empty) return !1;
  if (e) {
    const n = t.tr, { ranges: r } = t.selection, i = n.steps.length;
    r.forEach((o) => {
      const s = n.mapping.slice(i), a = n.doc.resolve(s.map(o.$from.pos)), l = n.doc.resolve(s.map(o.$to.pos)), { from: c, to: u } = dm(a, l, t.schema);
      n.deleteRange(c, u);
    }), n.selection.empty || n.setSelection(ln.near(n.doc.resolve(n.selection.from))), n.scrollIntoView(), e(n);
  }
  return !0;
}, hm = () => ({ commands: t }) => t.keyboardShortcut("Enter"), pm = () => ({ state: t, dispatch: e }) => Bp(t, e);
function mm(t) {
  return Object.prototype.toString.call(t) === "[object RegExp]";
}
function Fo(t, e, n = { strict: !0 }) {
  const r = Object.keys(e);
  return r.length ? r.every((i) => n.strict ? e[i] === t[i] : mm(e[i]) ? e[i].test(t[i]) : e[i] === t[i]) : !0;
}
function bu(t, e, n = {}) {
  return t.find((r) => r.type === e && Fo(Object.fromEntries(Object.keys(n).map((i) => [i, r.attrs[i]])), n));
}
function sl(t, e, n = {}) {
  return !!bu(t, e, n);
}
function xu(t, e, n) {
  if (!t || !e) return;
  let r = t.parent.childAfter(t.parentOffset);
  if ((!r.node || !r.node.marks.some((l) => l.type === e)) && (r = t.parent.childBefore(t.parentOffset)), !r.node || !r.node.marks.some((l) => l.type === e)) return;
  if (!n) {
    const l = r.node.marks.find((c) => c.type === e);
    l && (n = l.attrs);
  }
  if (!bu([...r.node.marks], e, n)) return;
  let i = r.index, o = t.start() + r.offset, s = i + 1, a = o + r.node.nodeSize;
  for (; i > 0 && sl([...t.parent.child(i - 1).marks], e, n); )
    i -= 1, o -= t.parent.child(i).nodeSize;
  for (; s < t.parent.childCount && sl([...t.parent.child(s).marks], e, n); )
    a += t.parent.child(s).nodeSize, s += 1;
  return {
    from: o,
    to: a
  };
}
function mr(t, e) {
  if (typeof t == "string") {
    if (!e.marks[t]) throw Error(`There is no mark type named '${t}'. Maybe you forgot to add the extension?`);
    return e.marks[t];
  }
  return t;
}
const gm = (t, e) => ({ tr: n, state: r, dispatch: i }) => {
  const o = mr(t, r.schema), { doc: s, selection: a } = n, { $from: l, from: c, to: u } = a;
  if (i) {
    const f = xu(l, o, e);
    if (f && f.from <= c && f.to >= u) {
      const d = ln.create(s, f.from, f.to);
      n.setSelection(d);
    }
  }
  return !0;
}, ym = (t) => (e) => {
  const n = typeof t == "function" ? t(e) : t;
  for (let r = 0; r < n.length; r += 1) if (n[r](e)) return !0;
  return !1;
};
function wu(t) {
  return t instanceof ln;
}
function kr(t = 0, e = 0, n = 0) {
  return Math.min(Math.max(t, e), n);
}
function vm(t, e = null) {
  if (!e) return null;
  const n = Yr.atStart(t), r = Yr.atEnd(t);
  if (e === "start" || e === !0) return n;
  if (e === "end") return r;
  const i = n.from, o = r.to;
  return e === "all" ? ln.create(t, kr(0, i, o), kr(t.content.size, i, o)) : ln.create(t, kr(e, i, o), kr(e, i, o));
}
function al() {
  return ["Android"].includes(navigator.platform) || /android/i.test(navigator.userAgent);
}
function Bo() {
  return [
    "iPad Simulator",
    "iPhone Simulator",
    "iPod Simulator",
    "iPad",
    "iPhone",
    "iPod"
  ].includes(navigator.platform) || navigator.userAgent.includes("Mac") && "ontouchend" in document;
}
function bm() {
  return typeof navigator < "u" ? /^((?!chrome|android).)*safari/i.test(navigator.userAgent) : !1;
}
const xm = (t = null, e = {}) => ({ editor: n, view: r, tr: i, dispatch: o }) => {
  e = {
    scrollIntoView: !0,
    ...e
  };
  const s = () => {
    (Bo() || al()) && r.dom.focus(), bm() && !Bo() && !al() && r.dom.focus({ preventScroll: !0 }), requestAnimationFrame(() => {
      n.isDestroyed || (r.focus(), e != null && e.scrollIntoView && n.commands.scrollIntoView());
    });
  };
  try {
    if (r.hasFocus() && t === null || t === !1) return !0;
  } catch {
    return !1;
  }
  if (o && t === null && !wu(n.state.selection))
    return s(), !0;
  const a = vm(i.doc, t) || n.state.selection, l = n.state.selection.eq(a);
  return o && (l || i.setSelection(a), l && i.storedMarks && i.setStoredMarks(i.storedMarks), s()), !0;
}, wm = (t, e) => (n) => t.every((r, i) => e(r, {
  ...n,
  index: i
})), km = (t, e) => ({ tr: n, commands: r }) => r.insertContentAt({
  from: n.selection.from,
  to: n.selection.to
}, t, e), ku = (t) => {
  const e = t.childNodes;
  for (let n = e.length - 1; n >= 0; n -= 1) {
    const r = e[n];
    r.nodeType === 3 && r.nodeValue && /^(\n\s\s|\n)$/.test(r.nodeValue) ? t.removeChild(r) : r.nodeType === 1 && ku(r);
  }
  return t;
};
function ho(t) {
  if (typeof window > "u") throw new Error("[tiptap error]: there is no window object available, so this function cannot be used");
  const e = `<body>${t}</body>`, n = new window.DOMParser().parseFromString(e, "text/html").body;
  return ku(n);
}
function Su(t) {
  return typeof (t == null ? void 0 : t.nodesBetween) == "function";
}
function ii(t, e, n) {
  if (Su(t)) return t;
  const r = typeof t == "object" && t !== null;
  n = {
    slice: !0,
    parseOptions: {},
    ...n
  };
  const i = typeof t == "string";
  if (r) try {
    if (Array.isArray(t) && t.length > 0) return me.fromArray(t.map((s) => e.nodeFromJSON(s)));
    const o = e.nodeFromJSON(t);
    return n.errorOnInvalidContent && o.check(), o;
  } catch (o) {
    if (n.errorOnInvalidContent) throw new Error("[tiptap error]: Invalid JSON content", { cause: o });
    return console.warn("[tiptap warn]: Invalid content.", "Passed value:", t, "Error:", o), ii("", e, n);
  }
  if (i) {
    if (n.errorOnInvalidContent) {
      let s = !1, a = "";
      const l = new rp({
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
      if (n.slice ? Gr.fromSchema(l).parseSlice(ho(t), n.parseOptions) : Gr.fromSchema(l).parse(ho(t), n.parseOptions), n.errorOnInvalidContent && s) throw new Error("[tiptap error]: Invalid HTML content", { cause: /* @__PURE__ */ new Error(`Invalid element found: ${a}`) });
    }
    const o = Gr.fromSchema(e);
    return n.slice ? o.parseSlice(ho(t), n.parseOptions).content : o.parse(ho(t), n.parseOptions);
  }
  return ii("", e, n);
}
function Nu(t) {
  return !("type" in t);
}
function Cu(t, e, n) {
  const r = t.steps.length - 1;
  if (r < e) return;
  const i = t.steps[r];
  if (!(i instanceof Yt || i instanceof nn)) return;
  const o = t.mapping.maps[r];
  let s = 0;
  o.forEach((a, l, c, u) => {
    s === 0 && (s = u);
  }), t.setSelection(Yr.near(t.doc.resolve(s), n));
}
const Sm = (t, e, n) => ({ tr: r, dispatch: i, editor: o }) => {
  if (i) {
    n = {
      parseOptions: o.options.parseOptions,
      updateSelection: !0,
      applyInputRules: !1,
      applyPasteRules: !1,
      ...n
    };
    let a;
    const l = (b) => {
      o.emit("contentError", {
        editor: o,
        error: b,
        disableCollaboration: () => {
          "collaboration" in o.storage && typeof o.storage.collaboration == "object" && o.storage.collaboration && (o.storage.collaboration.isDisabled = !0);
        }
      });
    }, c = {
      preserveWhitespace: "full",
      ...n.parseOptions
    };
    if (!n.errorOnInvalidContent && !o.options.enableContentCheck && o.options.emitContentError) try {
      ii(e, o.schema, {
        parseOptions: c,
        errorOnInvalidContent: !0
      });
    } catch (b) {
      l(b);
    }
    try {
      var s;
      a = ii(e, o.schema, {
        parseOptions: c,
        errorOnInvalidContent: (s = n.errorOnInvalidContent) !== null && s !== void 0 ? s : o.options.enableContentCheck
      });
    } catch (b) {
      return l(b), !1;
    }
    let { from: u, to: f } = typeof t == "number" ? {
      from: t,
      to: t
    } : {
      from: t.from,
      to: t.to
    }, d = !0, h = !0;
    const m = Nu(a) ? a.content : [a];
    if (m.forEach((b) => {
      b.check(), d = d ? b.isText && b.marks.length === 0 : !1, h = h ? b.isBlock : !1;
    }), u === f && h) {
      const { parent: b } = r.doc.resolve(u);
      b.isTextblock && !b.type.spec.code && !b.childCount && (u -= 1, f += 1);
    }
    let g;
    if (d)
      Array.isArray(e) ? g = e.map((b) => b.text || "").join("") : Su(e) ? g = m.map((b) => {
        var v;
        return (v = b.text) !== null && v !== void 0 ? v : "";
      }).join("") : typeof e == "object" && e && e.text ? g = e.text : g = e, r.insertText(g, u, f);
    else {
      g = me.from(m);
      const b = r.doc.resolve(u), v = b.node(), y = b.parentOffset === 0, w = v.isText || v.isTextblock, S = v.content.size > 0;
      y && w && S && h && (u = Math.max(0, u - 1)), r.replaceWith(u, f, m);
    }
    n.updateSelection && Cu(r, r.steps.length - 1, -1), n.applyInputRules && r.setMeta("applyInputRules", {
      from: u,
      text: g
    }), n.applyPasteRules && r.setMeta("applyPasteRules", {
      from: u,
      text: g
    });
  }
  return !0;
};
function Mu(t) {
  for (let e = 0; e < t.edgeCount; e += 1) {
    const { type: n } = t.edge(e);
    if (n.isTextblock && !n.hasRequiredAttrs()) return n;
  }
  return null;
}
const Nm = (t = {}) => ({ tr: e, dispatch: n, editor: r }) => {
  const { pos: i, attrs: o, content: s, updateSelection: a = !0 } = t;
  let l;
  typeof i == "number" ? l = e.doc.resolve(i) : i ? l = i : l = e.selection.$from;
  const c = Mu(l.parent.contentMatchAt(l.index()));
  if (!c) return !1;
  const u = Object.keys(c.spec.attrs || {}), f = o ? Object.fromEntries(Object.entries(o).filter(([h]) => u.includes(h))) : {};
  let d;
  if (s) {
    const h = ii(s, r.schema);
    d = c.createAndFill(f, h);
  } else d = c.createAndFill(f);
  return d ? (n && (e.insert(l.pos, d), a && Cu(e, e.steps.length - 1, -1)), !0) : !1;
}, Cm = () => ({ state: t, dispatch: e }) => zp(t, e), Mm = () => ({ state: t, dispatch: e }) => Op(t, e), Em = () => ({ state: t, dispatch: e }) => su(t, e), Tm = () => ({ state: t, dispatch: e }) => uu(t, e), Am = () => ({ state: t, dispatch: e, tr: n }) => {
  try {
    const r = Jo(t.doc, t.selection.$from.pos, -1);
    return r == null ? !1 : (n.join(r, 2), e && e(n), !0);
  } catch {
    return !1;
  }
}, Rm = () => ({ state: t, dispatch: e, tr: n }) => {
  try {
    const r = Jo(t.doc, t.selection.$from.pos, 1);
    return r == null ? !1 : (n.join(r, 2), e && e(n), !0);
  } catch {
    return !1;
  }
}, Im = () => ({ state: t, dispatch: e }) => Lp(t, e), $m = () => ({ state: t, dispatch: e }) => Pp(t, e);
function Eu() {
  return typeof navigator < "u" ? /Mac/.test(navigator.platform) : !1;
}
function Dm(t) {
  const e = t.split(/-(?!$)/);
  let n = e[e.length - 1];
  n === "Space" && (n = " ");
  let r, i, o, s;
  for (let a = 0; a < e.length - 1; a += 1) {
    const l = e[a];
    if (/^(cmd|meta|m)$/i.test(l)) s = !0;
    else if (/^a(lt)?$/i.test(l)) r = !0;
    else if (/^(c|ctrl|control)$/i.test(l)) i = !0;
    else if (/^s(hift)?$/i.test(l)) o = !0;
    else if (/^mod$/i.test(l))
      Bo() || Eu() ? s = !0 : i = !0;
    else throw new Error(`Unrecognized modifier name: ${l}`);
  }
  return r && (n = `Alt-${n}`), i && (n = `Ctrl-${n}`), s && (n = `Meta-${n}`), o && (n = `Shift-${n}`), n;
}
const Lm = (t) => ({ editor: e, view: n, tr: r, dispatch: i }) => {
  const o = Dm(t).split(/-(?!$)/), s = o.find((c) => ![
    "Alt",
    "Ctrl",
    "Meta",
    "Shift"
  ].includes(c)), a = new KeyboardEvent("keydown", {
    key: s === "Space" ? " " : s,
    altKey: o.includes("Alt"),
    ctrlKey: o.includes("Ctrl"),
    metaKey: o.includes("Meta"),
    shiftKey: o.includes("Shift"),
    bubbles: !0,
    cancelable: !0
  }), l = e.captureTransaction(() => {
    n.someProp("handleKeyDown", (c) => c(n, a));
  });
  return l == null || l.steps.forEach((c) => {
    const u = c.map(r.mapping);
    u && i && r.maybeStep(u);
  }), !0;
};
function ha(t, e, n = {}) {
  const { from: r, to: i, empty: o } = t.selection, s = e ? dn(e, t.schema) : null, a = [];
  t.doc.nodesBetween(r, i, (u, f) => {
    if (u.isText) return;
    const d = Math.max(r, f), h = Math.min(i, f + u.nodeSize);
    a.push({
      node: u,
      from: d,
      to: h
    });
  });
  const l = i - r, c = a.filter((u) => s ? s.name === u.node.type.name : !0).filter((u) => Fo(u.node.attrs, n, { strict: !1 }));
  return o ? !!c.length : c.reduce((u, f) => u + f.to - f.from, 0) >= l;
}
const Pm = (t, e = {}) => ({ state: n, dispatch: r }) => ha(n, dn(t, n.schema), e) ? Fp(n, r) : !1, zm = () => ({ state: t, dispatch: e }) => pu(t, e), Om = (t) => ({ state: e, dispatch: n }) => {
  const r = dn(t, e.schema);
  return Gp(r)(e, n);
}, Fm = () => ({ state: t, dispatch: e }) => fu(t, e);
function Tu(t, e) {
  return e.nodes[t] ? "node" : e.marks[t] ? "mark" : null;
}
function ll(t, e) {
  const n = typeof e == "string" ? [e] : e;
  return Object.keys(t).reduce((r, i) => (n.includes(i) || (r[i] = t[i]), r), {});
}
const Bm = (t, e) => ({ tr: n, state: r, dispatch: i }) => {
  let o = null, s = null;
  const a = Tu(typeof t == "string" ? t : t.name, r.schema);
  if (!a) return !1;
  a === "node" && (o = dn(t, r.schema)), a === "mark" && (s = mr(t, r.schema));
  let l = !1;
  return n.selection.ranges.forEach((c) => {
    r.doc.nodesBetween(c.$from.pos, c.$to.pos, (u, f) => {
      o && o === u.type && (l = !0, i && n.setNodeMarkup(f, void 0, ll(u.attrs, e))), s && u.marks.length && u.marks.forEach((d) => {
        s === d.type && (l = !0, i && n.addMark(f, f + u.nodeSize, s.create(ll(d.attrs, e))));
      });
    });
  }), l;
}, Km = () => ({ tr: t, dispatch: e }) => (e && t.scrollIntoView(), !0), Hm = () => ({ tr: t, dispatch: e }) => {
  if (e) {
    const n = new _d(t.doc);
    t.setSelection(n);
  }
  return !0;
}, _m = () => ({ state: t, dispatch: e }) => lu(t, e), jm = () => ({ state: t, dispatch: e }) => du(t, e), qm = () => ({ state: t, dispatch: e }) => _p(t, e), Wm = () => ({ state: t, dispatch: e }) => Wp(t, e), Vm = () => ({ state: t, dispatch: e }) => qp(t, e);
function Ym(t, e, n = {}, r = {}) {
  return ii(t, e, {
    slice: !1,
    parseOptions: n,
    errorOnInvalidContent: r.errorOnInvalidContent
  });
}
const Um = (t, { errorOnInvalidContent: e, emitUpdate: n = !0, parseOptions: r = {} } = {}) => ({ editor: i, tr: o, dispatch: s, commands: a }) => {
  const { doc: l } = o;
  if (r.preserveWhitespace !== "full") {
    const c = Ym(t, i.schema, r, { errorOnInvalidContent: e ?? i.options.enableContentCheck });
    if (s) {
      const u = Nu(c) ? c.content : [c];
      o.replaceWith(0, l.content.size, u).setMeta("preventUpdate", !n);
    }
    return !0;
  }
  return s && o.setMeta("preventUpdate", !n), a.insertContentAt({
    from: 0,
    to: l.content.size
  }, t, {
    parseOptions: r,
    errorOnInvalidContent: e ?? i.options.enableContentCheck
  });
};
function Jm(t, e) {
  const n = mr(e, t.schema), { from: r, to: i, empty: o } = t.selection, s = [];
  o ? (t.storedMarks && s.push(...t.storedMarks), s.push(...t.selection.$head.marks())) : t.doc.nodesBetween(r, i, (l) => {
    s.push(...l.marks);
  });
  const a = s.find((l) => l.type.name === n.name);
  return a ? { ...a.attrs } : {};
}
function Gm(t, e) {
  const n = new Ip(t);
  return e.forEach((r) => {
    r.steps.forEach((i) => {
      n.step(i);
    });
  }), n;
}
function Xm(t, e) {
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
function pa(t) {
  return (e) => Xm(e.$from, t);
}
function Ii(t, e, n) {
  return t.config[e] === void 0 && t.parent ? Ii(t.parent, e, n) : typeof t.config[e] == "function" ? t.config[e].bind({
    ...n,
    parent: t.parent ? Ii(t.parent, e, n) : null
  }) : t.config[e];
}
function Zm(t) {
  return typeof t == "function";
}
function Rs(t, e = void 0, ...n) {
  return Zm(t) ? e ? t.bind(e)(...n) : t(...n) : t;
}
function Au(t) {
  return {
    baseExtensions: t.filter((e) => e.type === "extension"),
    nodeExtensions: t.filter((e) => e.type === "node"),
    markExtensions: t.filter((e) => e.type === "mark")
  };
}
function Qm(t, e, n) {
  const { from: r, to: i } = e, { blockSeparator: o = `

`, textSerializers: s = {} } = n || {};
  let a = "";
  return t.nodesBetween(r, i, (l, c, u, f) => {
    l.isBlock && c > r && (a += o);
    const d = s == null ? void 0 : s[l.type.name];
    if (d)
      return u && (a += d({
        node: l,
        pos: c,
        parent: u,
        index: f,
        range: e
      })), !1;
    if (l.isText) {
      var h;
      a += l == null || (h = l.text) === null || h === void 0 ? void 0 : h.slice(Math.max(r, c) - c, i - c);
    }
  }), a;
}
function eg(t) {
  return Object.fromEntries(Object.entries(t.nodes).filter(([, e]) => e.spec.toText).map(([e, n]) => [e, n.spec.toText]));
}
function tg(t, e = JSON.stringify) {
  const n = {};
  return t.filter((r) => {
    const i = e(r);
    return Object.prototype.hasOwnProperty.call(n, i) ? !1 : n[i] = !0;
  });
}
function ng(t) {
  const e = tg(t);
  return e.length === 1 ? e : e.filter((n, r) => !e.filter((i, o) => o !== r).some((i) => n.oldRange.from >= i.oldRange.from && n.oldRange.to <= i.oldRange.to && n.newRange.from >= i.newRange.from && n.newRange.to <= i.newRange.to));
}
function rg(t) {
  const { mapping: e, steps: n } = t, r = [];
  return e.maps.forEach((i, o) => {
    const s = [];
    if (i.ranges.length)
      i.forEach((a, l) => {
        s.push({
          from: a,
          to: l
        });
      });
    else {
      const { from: a, to: l } = n[o];
      if (a === void 0 || l === void 0) return;
      s.push({
        from: a,
        to: l
      });
    }
    s.forEach(({ from: a, to: l }) => {
      const c = e.slice(o).map(a, -1), u = e.slice(o).map(l), f = e.invert().map(c, -1), d = e.invert().map(u);
      r.push({
        oldRange: {
          from: f,
          to: d
        },
        newRange: {
          from: c,
          to: u
        }
      });
    });
  }), ng(r);
}
function So(t, e, n) {
  return Object.fromEntries(Object.entries(n).filter(([r]) => {
    const i = t.find((o) => o.type === e && o.name === r);
    return i ? i.attribute.keepOnSplit : !1;
  }));
}
function ig(t, e, n = {}) {
  const { empty: r, ranges: i } = t.selection, o = e ? mr(e, t.schema) : null;
  if (r) return !!(t.storedMarks || t.selection.$from.marks()).filter((u) => o ? o.name === u.type.name : !0).find((u) => Fo(u.attrs, n, { strict: !1 }));
  let s = 0;
  const a = [];
  if (i.forEach(({ $from: u, $to: f }) => {
    const d = u.pos, h = f.pos;
    t.doc.nodesBetween(d, h, (m, g) => {
      if (o && m.inlineContent && !m.type.allowsMarkType(o)) return !1;
      if (!m.isText && !m.marks.length) return;
      const b = Math.max(d, g), v = Math.min(h, g + m.nodeSize), y = v - b;
      s += y, a.push(...m.marks.map((w) => ({
        mark: w,
        from: b,
        to: v
      })));
    });
  }), s === 0) return !1;
  const l = a.filter((u) => o ? o.name === u.mark.type.name : !0).filter((u) => Fo(u.mark.attrs, n, { strict: !1 })).reduce((u, f) => u + f.to - f.from, 0), c = a.filter((u) => o ? u.mark.type !== o && u.mark.type.excludes(o) : !0).reduce((u, f) => u + f.to - f.from, 0);
  return (l > 0 ? l + c : l) >= s;
}
function us(t, e) {
  const { nodeExtensions: n } = Au(e), r = n.find((o) => o.name === t);
  if (!r) return !1;
  const i = Rs(Ii(r, "group", {
    name: r.name,
    options: r.options,
    storage: r.storage
  }));
  return typeof i != "string" ? !1 : i.split(" ").includes("list");
}
function Ru(t, { checkChildren: e = !0, ignoreWhitespace: n = !1 } = {}) {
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
    let i = !0;
    return t.content.forEach((o) => {
      i !== !1 && (Ru(o, {
        ignoreWhitespace: n,
        checkChildren: e
      }) || (i = !1));
    }), i;
  }
  return !1;
}
function og(t, e, n) {
  const { selection: r } = e;
  let i = null;
  if (wu(r) && (i = r.$cursor), i) {
    var o;
    const a = (o = t.storedMarks) !== null && o !== void 0 ? o : i.marks();
    return i.parent.type.allowsMarkType(n) && (!!n.isInSet(a) || !a.some((l) => l.type.excludes(n)));
  }
  const { ranges: s } = r;
  return s.some(({ $from: a, $to: l }) => {
    let c = a.depth === 0 ? t.doc.inlineContent && t.doc.type.allowsMarkType(n) : !1;
    return t.doc.nodesBetween(a.pos, l.pos, (u, f, d) => {
      if (c) return !1;
      if (u.isInline) {
        const h = !d || d.type.allowsMarkType(n), m = !!n.isInSet(u.marks) || !u.marks.some((g) => g.type.excludes(n));
        c = h && m;
      }
      return !c;
    }), c;
  });
}
const sg = (t, e = {}) => ({ tr: n, state: r, dispatch: i }) => {
  const { selection: o } = n, { empty: s, ranges: a } = o, l = mr(t, r.schema);
  if (i)
    if (s) {
      const c = Jm(r, l);
      n.addStoredMark(l.create({
        ...c,
        ...e
      }));
    } else a.forEach((c) => {
      const u = c.$from.pos, f = c.$to.pos;
      r.doc.nodesBetween(u, f, (d, h) => {
        const m = Math.max(h, u), g = Math.min(h + d.nodeSize, f);
        d.marks.find((b) => b.type === l) ? d.marks.forEach((b) => {
          l === b.type && n.addMark(m, g, l.create({
            ...b.attrs,
            ...e
          }));
        }) : n.addMark(m, g, l.create(e));
      });
    });
  return og(r, n, l);
}, ag = (t, e) => ({ tr: n }) => (n.setMeta(t, e), !0), lg = (t, e = {}) => ({ state: n, dispatch: r, chain: i }) => {
  const o = dn(t, n.schema);
  let s;
  return n.selection.$anchor.sameParent(n.selection.$head) && (s = n.selection.$anchor.parent.attrs), o.isTextblock ? i().command(({ commands: a }) => il(o, {
    ...s,
    ...e
  })(n) ? !0 : a.clearNodes()).command(({ state: a }) => il(o, {
    ...s,
    ...e
  })(a, r)).run() : (console.warn('[tiptap warn]: Currently "setNode()" only supports text block nodes.'), !1);
}, cg = (t) => ({ tr: e, dispatch: n }) => {
  if (n) {
    const { doc: r } = e, i = kr(t, 0, r.content.size), o = pn.create(r, i);
    e.setSelection(o);
  }
  return !0;
}, ug = (t, e) => ({ tr: n, state: r, dispatch: i }) => {
  const { selection: o } = r;
  let s, a;
  return typeof e == "number" ? (s = e, a = e) : e && "from" in e && "to" in e ? (s = e.from, a = e.to) : (s = o.from, a = o.to), i && n.doc.nodesBetween(s, a, (l, c) => {
    l.isText || n.setNodeMarkup(c, void 0, {
      ...l.attrs,
      dir: t
    });
  }), !0;
}, dg = (t) => ({ tr: e, dispatch: n }) => {
  if (n) {
    const { doc: r } = e, { from: i, to: o } = typeof t == "number" ? {
      from: t,
      to: t
    } : t, s = ln.atStart(r).from, a = ln.atEnd(r).to, l = kr(i, s, a), c = kr(o, s, a), u = ln.create(r, l, c);
    e.setSelection(u);
  }
  return !0;
}, fg = (t) => ({ state: e, dispatch: n }) => {
  const r = dn(t, e.schema);
  return Qp(r)(e, n);
};
function cl(t, e) {
  const n = t.storedMarks || t.selection.$to.parentOffset && t.selection.$from.marks();
  if (n) {
    const r = n.filter((i) => e == null ? void 0 : e.includes(i.type.name));
    t.tr.ensureMarks(r);
  }
}
const hg = ({ keepMarks: t = !0 } = {}) => ({ tr: e, state: n, dispatch: r, editor: i }) => {
  const { selection: o, doc: s } = e, { $from: a, $to: l } = o, c = i.extensionManager.attributes, u = So(c, a.node().type.name, a.node().attrs);
  if (o instanceof pn && o.node.isBlock)
    return !a.parentOffset || !Qn(s, a.pos) ? !1 : (r && (t && cl(n, i.extensionManager.splittableMarks), e.split(a.pos).scrollIntoView()), !0);
  if (!a.parent.isBlock) return !1;
  const f = l.parentOffset === l.parent.content.size, d = a.depth === 0 ? void 0 : Mu(a.node(-1).contentMatchAt(a.indexAfter(-1)));
  let h = f && d ? [{
    type: d,
    attrs: u
  }] : void 0, m = Qn(e.doc, e.mapping.map(a.pos), 1, h);
  if (!h && !m && Qn(e.doc, e.mapping.map(a.pos), 1, d ? [{ type: d }] : void 0) && (m = !0, h = d ? [{
    type: d,
    attrs: u
  }] : void 0), r) {
    if (m && (o instanceof ln && e.deleteSelection(), e.split(e.mapping.map(a.pos), 1, h), d && !f && !a.parentOffset && a.parent.type !== d)) {
      const g = e.mapping.map(a.before()), b = e.doc.resolve(g);
      a.node(-1).canReplaceWith(b.index(), b.index() + 1, d) && e.setNodeMarkup(e.mapping.map(a.before()), d);
    }
    t && cl(n, i.extensionManager.splittableMarks), e.scrollIntoView();
  }
  return m;
}, pg = (t, e = {}) => ({ tr: n, state: r, dispatch: i, editor: o }) => {
  const s = dn(t, r.schema), { $from: a, $to: l } = r.selection, c = r.selection.node;
  if (c && c.isBlock || a.depth < 2 || !a.sameParent(l)) return !1;
  const u = a.node(-1);
  if (u.type !== s) return !1;
  const f = o.extensionManager.attributes;
  if (a.parent.content.size === 0 && a.node(-1).childCount === a.indexAfter(-1)) {
    if (a.depth === 2 || a.node(-3).type !== s || a.index(-2) !== a.node(-2).childCount - 1) return !1;
    if (i) {
      var d;
      let v = me.empty;
      const y = a.index(-1) ? 1 : a.index(-2) ? 2 : 3;
      for (let E = a.depth - y; E >= a.depth - 3; E -= 1) v = me.from(a.node(E).copy(v));
      const w = a.indexAfter(-1) < a.node(-2).childCount ? 1 : a.indexAfter(-2) < a.node(-3).childCount ? 2 : 3, S = {
        ...So(f, a.node().type.name, a.node().attrs),
        ...e
      }, N = ((d = s.contentMatch.defaultType) === null || d === void 0 ? void 0 : d.createAndFill(S)) || void 0;
      v = v.append(me.from(s.createAndFill(null, N) || void 0));
      const C = a.before(a.depth - (y - 1));
      n.replace(C, a.after(-w), new De(v, 4 - y, 0));
      let $ = -1;
      n.doc.nodesBetween(C, n.doc.content.size, (E, k) => {
        if ($ > -1) return !1;
        E.isTextblock && E.content.size === 0 && ($ = k + 1);
      }), $ > -1 && n.setSelection(ln.near(n.doc.resolve($))), n.scrollIntoView();
    }
    return !0;
  }
  const h = l.pos === a.end() ? u.contentMatchAt(0).defaultType : null, m = {
    ...So(f, u.type.name, u.attrs),
    ...e
  }, g = {
    ...So(f, a.node().type.name, a.node().attrs),
    ...e
  };
  n.delete(a.pos, l.pos);
  const b = h ? [{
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
  if (i) {
    const { selection: v, storedMarks: y } = r, { splittableMarks: w } = o.extensionManager, S = y || v.$to.parentOffset && v.$from.marks();
    if (n.split(a.pos, 2, b).scrollIntoView(), !S || !i) return !0;
    const N = S.filter((C) => w.includes(C.type.name));
    n.ensureMarks(N);
  }
  return !0;
};
function ul(t) {
  return !t || t === "1" ? null : t;
}
function Iu(t, e) {
  return ul(t) === ul(e);
}
const ds = (t, e) => {
  const n = pa((o) => o.type === e)(t.selection);
  if (!n) return !0;
  const r = t.doc.resolve(Math.max(0, n.pos - 1)).before(n.depth);
  if (r === void 0) return !0;
  const i = t.doc.nodeAt(r);
  return !(n.node.type === (i == null ? void 0 : i.type) && Lr(t.doc, n.pos)) || !Iu(n.node.attrs.type, i == null ? void 0 : i.attrs.type) || t.join(n.pos), !0;
}, fs = (t, e) => {
  const n = pa((o) => o.type === e)(t.selection);
  if (!n) return !0;
  const r = t.doc.resolve(n.start).after(n.depth);
  if (r === void 0) return !0;
  const i = t.doc.nodeAt(r);
  return !(n.node.type === (i == null ? void 0 : i.type) && Lr(t.doc, r)) || !Iu(n.node.attrs.type, i == null ? void 0 : i.attrs.type) || t.join(r), !0;
};
function mg(t) {
  const e = t.doc, n = e.firstChild;
  if (!n) return null;
  const r = e.resolve(1), i = e.resolve(n.nodeSize - 1);
  return ln.between(r, i);
}
const gg = (t, e, n, r = {}) => ({ editor: i, tr: o, state: s, dispatch: a, chain: l, commands: c, can: u }) => {
  const { extensions: f, splittableMarks: d } = i.extensionManager, h = dn(t, s.schema), m = dn(e, s.schema), { selection: g, storedMarks: b } = s, { $from: v, $to: y } = g, w = v.blockRange(y), S = b || g.$to.parentOffset && g.$from.marks();
  if (!w) return !1;
  const N = pa((Y) => us(Y.type.name, f))(g), C = g.from === 0 && g.to === s.doc.content.size, $ = s.doc.content.content, E = $.length === 1 ? $[0] : null, k = C && E && us(E.type.name, f) ? {
    node: E,
    pos: 0
  } : null, T = N ?? k, A = !!N && w.depth >= 1 && w.depth - N.depth <= 1, D = !!k;
  if ((A || D) && T) {
    if (T.node.type === h)
      return C && D ? l().command(({ tr: Y, dispatch: V }) => {
        const W = mg(Y);
        return W ? (Y.setSelection(W), V && V(Y), !0) : !1;
      }).liftListItem(m).run() : c.liftListItem(m);
    if (us(T.node.type.name, f) && h.validContent(T.node.content)) return l().command(() => (o.setNodeMarkup(T.pos, h), !0)).command(() => ds(o, h)).command(() => fs(o, h)).run();
  }
  return !n || !S || !a ? l().command(() => u().wrapInList(h, r) ? !0 : c.clearNodes()).wrapInList(h, r).command(() => ds(o, h)).command(() => fs(o, h)).run() : l().command(() => {
    const Y = u().wrapInList(h, r), V = S.filter((W) => d.includes(W.type.name));
    return o.ensureMarks(V), Y ? !0 : c.clearNodes();
  }).wrapInList(h, r).command(() => ds(o, h)).command(() => fs(o, h)).run();
}, yg = (t, e = {}, n = {}) => ({ state: r, commands: i }) => {
  const { extendEmptyMarkRange: o = !1 } = n, s = mr(t, r.schema);
  return ig(r, s, e) ? i.unsetMark(s, { extendEmptyMarkRange: o }) : i.setMark(s, e);
}, vg = (t, e, n = {}) => ({ state: r, commands: i }) => {
  const o = dn(t, r.schema), s = dn(e, r.schema), a = ha(r, o, n);
  let l;
  return r.selection.$anchor.sameParent(r.selection.$head) && (l = r.selection.$anchor.parent.attrs), a ? i.setNode(s, l) : i.setNode(o, {
    ...l,
    ...n
  });
}, bg = (t, e = {}) => ({ state: n, commands: r }) => {
  const i = dn(t, n.schema);
  return ha(n, i, e) ? r.lift(i) : r.wrapIn(i, e);
}, xg = () => ({ state: t, dispatch: e }) => {
  const n = t.plugins;
  for (let r = 0; r < n.length; r += 1) {
    const i = n[r];
    let o;
    if (i.spec.isInputRules && (o = i.getState(t))) {
      if (e) {
        const s = t.tr, a = o.transform;
        for (let l = a.steps.length - 1; l >= 0; l -= 1) s.step(a.steps[l].invert(a.docs[l]));
        if (o.text) {
          const l = s.doc.resolve(o.from).marks();
          s.replaceWith(o.from, o.to, t.schema.text(o.text, l));
        } else s.delete(o.from, o.to);
      }
      return !0;
    }
  }
  return !1;
}, wg = (t = {}) => ({ tr: e, dispatch: n, editor: r }) => {
  const { ignoreClearable: i = !1 } = t, { selection: o } = e, { empty: s, ranges: a } = o;
  if (s) return !0;
  const { nonClearableMarks: l } = r.extensionManager;
  if (n) {
    const c = Object.values(r.schema.marks).filter((u) => i || !l.includes(u.name));
    a.forEach((u) => {
      for (const f of c) e.removeMark(u.$from.pos, u.$to.pos, f);
    });
  }
  return !0;
}, kg = (t, e = {}) => ({ tr: n, state: r, dispatch: i }) => {
  const { extendEmptyMarkRange: o = !1 } = e, { selection: s } = n, a = mr(t, r.schema), { $from: l, empty: c, ranges: u } = s;
  if (!i) return !0;
  if (c && o) {
    var f;
    let { from: d, to: h } = s;
    const m = xu(l, a, (f = l.marks().find((g) => g.type === a)) === null || f === void 0 ? void 0 : f.attrs);
    m && (d = m.from, h = m.to), n.removeMark(d, h, a);
  } else u.forEach((d) => {
    n.removeMark(d.$from.pos, d.$to.pos, a);
  });
  return n.removeStoredMark(a), !0;
}, Sg = (t) => ({ tr: e, state: n, dispatch: r }) => {
  const { selection: i } = n;
  let o, s;
  return typeof t == "number" ? (o = t, s = t) : t && "from" in t && "to" in t ? (o = t.from, s = t.to) : (o = i.from, s = i.to), r && e.doc.nodesBetween(o, s, (a, l) => {
    if (a.isText) return;
    const c = { ...a.attrs };
    delete c.dir, e.setNodeMarkup(l, void 0, c);
  }), !0;
}, Ng = (t, e = {}) => ({ tr: n, state: r, dispatch: i }) => {
  let o = null, s = null;
  const a = Tu(typeof t == "string" ? t : t.name, r.schema);
  if (!a) return !1;
  a === "node" && (o = dn(t, r.schema)), a === "mark" && (s = mr(t, r.schema));
  let l = !1;
  return n.selection.ranges.forEach((c) => {
    const u = c.$from.pos, f = c.$to.pos;
    let d, h, m, g;
    n.selection.empty ? r.doc.nodesBetween(u, f, (b, v) => {
      o && o === b.type && (l = !0, m = Math.max(v, u), g = Math.min(v + b.nodeSize, f), d = v, h = b);
    }) : r.doc.nodesBetween(u, f, (b, v) => {
      v < u && o && o === b.type && (l = !0, m = Math.max(v, u), g = Math.min(v + b.nodeSize, f), d = v, h = b), v >= u && v <= f && (o && o === b.type && (l = !0, i && n.setNodeMarkup(v, void 0, {
        ...b.attrs,
        ...e
      })), s && b.marks.length && b.marks.forEach((y) => {
        if (s === y.type && (l = !0, i)) {
          const w = Math.max(v, u), S = Math.min(v + b.nodeSize, f);
          n.addMark(w, S, s.create({
            ...y.attrs,
            ...e
          }));
        }
      }));
    }), h && (d !== void 0 && i && n.setNodeMarkup(d, void 0, {
      ...h.attrs,
      ...e
    }), s && h.marks.length && h.marks.forEach((b) => {
      s === b.type && i && n.addMark(m, g, s.create({
        ...b.attrs,
        ...e
      }));
    }));
  }), l;
}, Cg = new $n("__tiptap_decorations__"), Mg = (t) => ({ tr: e, dispatch: n }) => (n && e.setMeta(Cg, {
  type: "force",
  name: t
}), !0), Eg = (t, e = {}) => ({ state: n, dispatch: r }) => {
  const i = dn(t, n.schema);
  return Vp(i, e)(n, r);
}, Tg = (t, e = {}) => ({ state: n, dispatch: r }) => {
  const i = dn(t, n.schema);
  return Yp(i, e)(n, r);
};
var Ag = /* @__PURE__ */ Kh({
  blur: () => tm,
  clearContent: () => nm,
  clearNodes: () => rm,
  command: () => im,
  createParagraphNear: () => om,
  cut: () => sm,
  deleteCurrentNode: () => am,
  deleteNode: () => lm,
  deleteRange: () => cm,
  deleteSelection: () => fm,
  enter: () => hm,
  exitCode: () => pm,
  extendMarkRange: () => gm,
  first: () => ym,
  focus: () => xm,
  forEach: () => wm,
  insertContent: () => km,
  insertContentAt: () => Sm,
  insertDefaultBlock: () => Nm,
  joinBackward: () => Em,
  joinDown: () => Mm,
  joinForward: () => Tm,
  joinItemBackward: () => Am,
  joinItemForward: () => Rm,
  joinTextblockBackward: () => Im,
  joinTextblockForward: () => $m,
  joinUp: () => Cm,
  keyboardShortcut: () => Lm,
  lift: () => Pm,
  liftEmptyBlock: () => zm,
  liftListItem: () => Om,
  newlineInCode: () => Fm,
  resetAttributes: () => Bm,
  scrollIntoView: () => Km,
  selectAll: () => Hm,
  selectNodeBackward: () => _m,
  selectNodeForward: () => jm,
  selectParentNode: () => qm,
  selectTextblockEnd: () => Wm,
  selectTextblockStart: () => Vm,
  setContent: () => Um,
  setMark: () => sg,
  setMeta: () => ag,
  setNode: () => lg,
  setNodeSelection: () => cg,
  setTextDirection: () => ug,
  setTextSelection: () => dg,
  sinkListItem: () => fg,
  splitBlock: () => hg,
  splitListItem: () => pg,
  toggleList: () => gg,
  toggleMark: () => yg,
  toggleNode: () => vg,
  toggleWrap: () => bg,
  undoInputRule: () => xg,
  unsetAllMarks: () => wg,
  unsetMark: () => kg,
  unsetTextDirection: () => Sg,
  updateAttributes: () => Ng,
  updateDecorations: () => Mg,
  wrapIn: () => Eg,
  wrapInList: () => Tg
});
typeof process < "u" && process.env.NODE_ENV;
function Rg(t) {
  return Object.prototype.toString.call(t).slice(8, -1);
}
function po(t) {
  return Rg(t) !== "Object" ? !1 : t.constructor === Object && Object.getPrototypeOf(t) === Object.prototype;
}
function $u(t, e) {
  const n = { ...t };
  return po(t) && po(e) && Object.keys(e).forEach((r) => {
    po(e[r]) && po(t[r]) ? n[r] = $u(t[r], e[r]) : n[r] = e[r];
  }), n;
}
var Du = class {
  constructor(t = {}) {
    this.type = "extendable", this.parent = null, this.child = null, this.name = "", this.config = { name: this.name }, this.config = {
      ...this.config,
      ...t
    }, this.name = this.config.name;
  }
  get options() {
    return { ...Rs(Ii(this, "addOptions", { name: this.name })) };
  }
  get storage() {
    return { ...Rs(Ii(this, "addStorage", {
      name: this.name,
      options: this.options
    })) };
  }
  configure(t = {}) {
    const e = this.extend({
      ...this.config,
      addOptions: () => $u(this.options, t)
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
}, Ig = class Lu extends Du {
  constructor(...e) {
    super(...e), this.type = "mark";
  }
  /**
  * Create a new Mark instance
  * @param config - Mark configuration object or a function that returns a configuration object
  */
  static create(e = {}) {
    const n = typeof e == "function" ? e() : e;
    return new Lu(n);
  }
  static handleExit({ editor: e, mark: n }) {
    const { tr: r } = e.state, i = e.state.selection.$from;
    if (i.pos === i.end()) {
      const o = i.marks();
      if (!o.find((a) => (a == null ? void 0 : a.type.name) === n.name)) return !1;
      const s = o.find((a) => (a == null ? void 0 : a.type.name) === n.name);
      return s && r.removeStoredMark(s), r.insertText(" ", i.pos), e.view.dispatch(r), !0;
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
}, Cn = class Pu extends Du {
  constructor(...e) {
    super(...e), this.type = "extension";
  }
  /**
  * Create a new Extension instance
  * @param config - Extension configuration object or a function that returns a configuration object
  */
  static create(e = {}) {
    const n = typeof e == "function" ? e() : e;
    return new Pu(n);
  }
  configure(e) {
    return super.configure(e);
  }
  extend(e) {
    const n = typeof e == "function" ? e() : e;
    return super.extend(n);
  }
};
Cn.create({
  name: "clipboardTextSerializer",
  addOptions() {
    return { blockSeparator: void 0 };
  },
  addProseMirrorPlugins() {
    return [new qn({
      key: new $n("clipboardTextSerializer"),
      props: { clipboardTextSerializer: () => {
        const { editor: t } = this, { state: e, schema: n } = t, { doc: r, selection: i } = e, o = eg(n), { blockSeparator: s } = this.options, a = {
          ...s !== void 0 ? { blockSeparator: s } : {},
          textSerializers: o
        };
        return [...i.ranges].sort((l, c) => l.$from.pos - c.$from.pos).map(({ $from: l, $to: c }) => Qm(r, {
          from: l.pos,
          to: c.pos
        }, a)).join(s ?? `

`);
      } }
    })];
  }
});
Cn.create({
  name: "commands",
  addCommands() {
    return { ...Ag };
  }
});
Cn.create({
  name: "delete",
  onUpdate({ transaction: t, appendedTransactions: e }) {
    var n, r;
    const i = () => {
      var o, s, a;
      if ((o = (s = this.editor.options.coreExtensionOptions) === null || s === void 0 || (s = s.delete) === null || s === void 0 || (a = s.filterTransaction) === null || a === void 0 ? void 0 : a.call(s, t)) !== null && o !== void 0 ? o : t.getMeta("y-sync$")) return;
      const l = Gm(t.before, [t, ...e]);
      rg(l).forEach((u) => {
        l.mapping.mapResult(u.oldRange.from).deletedAfter && l.mapping.mapResult(u.oldRange.to).deletedBefore && l.before.nodesBetween(u.oldRange.from, u.oldRange.to, (f, d) => {
          const h = d + f.nodeSize - 2, m = u.oldRange.from <= d && h <= u.oldRange.to;
          this.editor.emit("delete", {
            type: "node",
            node: f,
            from: d,
            to: h,
            newFrom: l.mapping.map(d),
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
      l.steps.forEach((u, f) => {
        if (u instanceof Ln) {
          var d, h;
          const m = c.slice(f).map(u.from, -1), g = c.slice(f).map(u.to), b = c.invert().map(m, -1), v = c.invert().map(g), y = m > 0 ? (d = l.doc.nodeAt(m - 1)) === null || d === void 0 ? void 0 : d.marks.some((S) => S.eq(u.mark)) : !1, w = (h = l.doc.nodeAt(g)) === null || h === void 0 ? void 0 : h.marks.some((S) => S.eq(u.mark));
          this.editor.emit("delete", {
            type: "mark",
            mark: u.mark,
            from: u.from,
            to: u.to,
            deletedRange: {
              from: b,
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
    !((n = (r = this.editor.options.coreExtensionOptions) === null || r === void 0 || (r = r.delete) === null || r === void 0 ? void 0 : r.async) !== null && n !== void 0) || n ? setTimeout(i, 0) : i();
  }
});
Cn.create({
  name: "drop",
  addProseMirrorPlugins() {
    return [new qn({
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
Cn.create({
  name: "editable",
  addProseMirrorPlugins() {
    return [new qn({
      key: new $n("editable"),
      props: { editable: () => this.editor.options.editable }
    })];
  }
});
const $g = new $n("focusEvents");
Cn.create({
  name: "focusEvents",
  addProseMirrorPlugins() {
    const { editor: t } = this;
    return [new qn({
      key: $g,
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
Cn.create({
  name: "keymap",
  addKeyboardShortcuts() {
    const t = () => this.editor.commands.first(({ commands: s }) => [
      () => s.undoInputRule(),
      () => s.command(({ tr: a }) => {
        const { selection: l, doc: c } = a, { empty: u, $anchor: f } = l, { pos: d, parent: h } = f, m = f.parent.isTextblock && d > 0 ? a.doc.resolve(d - 1) : f, g = m.parent.type.spec.isolating, b = f.pos - f.parentOffset, v = g && m.parent.childCount === 1 ? b === f.pos : Yr.atStart(c).from === d;
        return !u || !h.type.isTextblock || h.textContent.length || !v || v && f.parent.type.name === "paragraph" ? !1 : s.clearNodes();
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
    }, i = { ...r }, o = {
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
    return Bo() || Eu() ? o : i;
  },
  addProseMirrorPlugins() {
    return [new qn({
      key: new $n("clearDocument"),
      appendTransaction: (t, e, n) => {
        if (t.some((h) => h.getMeta("composition"))) return;
        const r = t.some((h) => h.docChanged) && !e.doc.eq(n.doc), i = t.some((h) => h.getMeta("preventClearDocument"));
        if (!r || i) return;
        const { empty: o, from: s, to: a } = e.selection, l = Yr.atStart(e.doc).from, c = Yr.atEnd(e.doc).to;
        if (o || !(s === l && a === c) || !Ru(n.doc)) return;
        const u = n.tr, f = yu({
          state: n,
          transaction: u
        }), { commands: d } = new em({
          editor: this.editor,
          state: f
        });
        if (d.clearNodes(), !!u.steps.length)
          return u;
      }
    })];
  }
});
Cn.create({
  name: "paste",
  addProseMirrorPlugins() {
    return [new qn({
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
Cn.create({
  name: "tabindex",
  addOptions() {
    return { value: void 0 };
  },
  addProseMirrorPlugins() {
    return [new qn({
      key: new $n("tabindex"),
      props: { attributes: () => {
        var t;
        return !this.editor.isEditable && this.options.value === void 0 ? {} : { tabindex: (t = this.options.value) !== null && t !== void 0 ? t : "0" };
      } }
    })];
  }
});
Cn.create({
  name: "textDirection",
  addOptions() {
    return { direction: void 0 };
  },
  addGlobalAttributes() {
    if (!this.options.direction) return [];
    const { nodeExtensions: t } = Au(this.extensions);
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
    return [new qn({
      key: new $n("textDirection"),
      props: { attributes: () => {
        const t = this.options.direction;
        return t ? { dir: t } : {};
      } }
    })];
  }
});
const Dg = /* @__PURE__ */ new Set(["b", "strong", "i", "em", "u", "s", "strike", "br", "div", "p", "span", "a"]), Lg = /* @__PURE__ */ new Set([
  "font-family",
  "font-size",
  "font-weight",
  "font-style",
  "text-decoration",
  "text-align",
  "color"
]), Pg = /^(https?:\/\/|mailto:)/i;
function zg(t) {
  if (!t) return "";
  const e = [];
  for (const n of t.split(";")) {
    const r = n.indexOf(":");
    if (r < 0) continue;
    const i = n.slice(0, r).trim().toLowerCase(), o = n.slice(r + 1).trim();
    Lg.has(i) && o && e.push(`${i}: ${o}`);
  }
  return e.join("; ");
}
function Is(t) {
  if (t.nodeType === Node.TEXT_NODE) return t;
  if (t.nodeType !== Node.ELEMENT_NODE) return document.createTextNode("");
  const e = t, n = e.tagName.toLowerCase(), r = () => {
    const a = document.createDocumentFragment();
    for (const l of Array.from(e.childNodes)) a.appendChild(Is(l));
    return a;
  };
  if (!Dg.has(n)) return r();
  if (n === "a") {
    const a = e.getAttribute("href") || "";
    if (!Pg.test(a)) return r();
  }
  const i = document.createElement(n), o = e.getAttribute("style"), s = zg(o || "");
  if (s && i.setAttribute("style", s), n === "span") {
    const a = e.getAttribute("data-text-style");
    a && i.setAttribute("data-text-style", a);
  }
  if (n === "a") {
    i.setAttribute("href", e.getAttribute("href"));
    const a = e.getAttribute("target"), l = e.getAttribute("rel");
    a && i.setAttribute("target", a), l && i.setAttribute("rel", l);
  }
  for (const a of Array.from(e.childNodes)) i.appendChild(Is(a));
  return i;
}
function zu(t) {
  return t.replace(/&nbsp;/g, " ").replace(/\u00A0/g, " ");
}
function Og(t) {
  const e = zu(t);
  if (!e || !e.includes("<")) return e;
  const n = document.createElement("template");
  n.innerHTML = e;
  const r = document.createDocumentFragment();
  for (const s of Array.from(n.content.childNodes)) r.appendChild(Is(s));
  const i = document.createElement("div");
  return i.appendChild(r), i.innerHTML.replace(/<strong(\s|>)/gi, "<b$1").replace(/<\/strong>/gi, "</b>").replace(/<em(\s|>)/gi, "<i$1").replace(/<\/em>/gi, "</i>").replace(/<p([^>]*)><\/p>/gi, "<p$1><br></p>");
}
function Qb(t) {
  const e = zu(t);
  if (!e || !e.includes("<")) return e;
  const n = document.createElement("template");
  return n.innerHTML = e, (n.content.textContent || "").replace(/\u00A0/g, " ").replace(/[ \t]+\n/g, `
`).replace(/\n{3,}/g, `

`).trim();
}
function ex(t) {
  return t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
function Fg(t) {
  return t.replace(/<span data-type="token"[^>]*>\{\{([^{}]+)\}\}<\/span>/g, "{{$1}}");
}
function dl(t) {
  return t.replace(/\{\{([^{}]+)\}\}/g, (e, n) => `<span data-type="token" data-field="${n}">{{${n}}}</span>`);
}
const Bg = { text: "#52525b" }, Kg = ({ node: t, selected: e, extension: n, editor: r, view: i, getPos: o }) => {
  var d;
  const s = t.attrs.field ?? "", a = n.options, l = ((d = a.resolve) == null ? void 0 : d.call(a, s)) ?? null, c = (l == null ? void 0 : l.color) ?? Bg, u = (l == null ? void 0 : l.label) ?? `{{${s}}}`, f = l == null ? void 0 : l.nested;
  return /* @__PURE__ */ p(
    Bd,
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
        var w, S;
        if (h.button !== 0 || !r.isEditable) return;
        h.preventDefault(), r.isFocused || r.commands.focus();
        const m = typeof o == "function" ? o() : null;
        if (m == null) return;
        const g = h.currentTarget.getBoundingClientRect();
        if (i.state.selection instanceof pn && i.state.selection.from === m) {
          const N = r.commands.activateTokenPart;
          if (N != null && N(m)) {
            (w = a.onTokenClick) == null || w.call(a, s, g, m);
            return;
          }
        }
        const v = i.state.doc.resolve(m), y = v.nodeAfter;
        y && pn.isSelectable(y) && i.dispatch(i.state.tr.setSelection(new pn(v))), (S = a.onTokenClick) == null || S.call(a, s, g, m);
      },
      children: f ? /* @__PURE__ */ p("span", { className: "rt-token-nested", children: u }) : u
    }
  );
}, Hg = Zd.extend({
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
    return Fd(Kg);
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
    return ["span", Od({ "data-type": "token" }, e), `{{${t.attrs.field ?? ""}}}`];
  },
  renderText({ node: t }) {
    return `{{${t.attrs.field ?? ""}}}`;
  }
});
function Bt(t) {
  var e;
  return !!t && ((e = t.type) == null ? void 0 : e.name) === "token";
}
function $i(t) {
  var e;
  return Bt(t) ? String(((e = t.attrs) == null ? void 0 : e.field) ?? "") : "";
}
function _g(t, e) {
  const n = t.resolve(e);
  if (!Bt(n.nodeAfter)) return null;
  const r = n.parent;
  let i = n.parentOffset, o = 0;
  for (; o < r.childCount && i !== 0; ) {
    const a = r.child(o);
    if (i < a.nodeSize) return null;
    i -= a.nodeSize, o++;
  }
  if (i !== 0) return null;
  const s = r.maybeChild(o);
  return Bt(s) ? { parent: r, index: o, node: s } : null;
}
function Ir(t, e, n) {
  return Bt(t) && Bt(e) && n($i(t), $i(e));
}
function Xn(t, e, n) {
  const r = _g(t, e);
  if (!r) return null;
  const { parent: i, index: o } = r;
  let s = o, a = o;
  for (; s > 0; ) {
    const h = i.maybeChild(s - 1), m = i.maybeChild(s);
    if (!Ir(h, m, n)) break;
    s--;
  }
  for (; a + 1 < i.childCount; ) {
    const h = i.maybeChild(a), m = i.maybeChild(a + 1);
    if (!Ir(h, m, n)) break;
    a++;
  }
  let l = e;
  for (let h = o - 1; h >= s; h--) l -= i.child(h).nodeSize;
  let c = e + i.child(o).nodeSize;
  for (let h = o + 1; h <= a; h++) c += i.child(h).nodeSize;
  const u = [], f = [];
  let d = l;
  for (let h = s; h <= a; h++)
    u.push(d), f.push($i(i.child(h))), d += i.child(h).nodeSize;
  return { start: l, end: c, positions: u, keys: f };
}
function Wr(t, e, n) {
  const r = t.resolve(e);
  return r.parentOffset <= 0 || r.parentOffset >= r.parent.content.size ? !1 : Ir(r.nodeBefore, r.nodeAfter, n);
}
function Vr(t, e, n) {
  const r = t.resolve(e), i = r.nodeBefore, o = r.nodeAfter;
  return Ir(i, o, n) ? Xn(t, e - i.nodeSize, n) : Bt(o) ? Xn(t, e, n) : Bt(i) ? Xn(t, e - i.nodeSize, n) : null;
}
function $s(t, e, n) {
  const r = t.resolve(e), i = r.nodeAfter, o = r.nodeBefore;
  return !Bt(i) || !Ir(o, i, n) ? null : $i(o);
}
function jg(t, e) {
  const n = /* @__PURE__ */ new Map();
  return t.descendants((r, i, o, s) => {
    if (r.type.name !== "token") return;
    const a = o == null ? void 0 : o.maybeChild(s - 1), l = o == null ? void 0 : o.maybeChild(s + 1);
    return n.set(i, {
      linkedPrev: Ir(a, r, e),
      linkedNext: Ir(r, l, e)
    }), !1;
  }), n;
}
function qg(t, e, n, r) {
  if (e == null || !n || !r || n.left === 0 && n.right === 0 && r.left === 0 && r.right === 0) return t.start;
  const i = Math.min(n.left, r.left), o = Math.max(n.right, r.right);
  return e < (i + o) / 2 ? t.start : t.end;
}
function Wg(t, e, n, r, i) {
  var l, c, u, f;
  if (e.kind === "node") {
    const d = t.nodeAt(e.pos);
    if (!Bt(d)) return null;
    const h = Xn(t, e.pos, i);
    if (!h || h.positions.length <= 1) return null;
    const m = h.positions.indexOf(e.pos);
    return m < 0 ? null : r ? n === "ArrowLeft" ? { kind: "text", anchor: e.pos + d.nodeSize, head: h.start } : { kind: "text", anchor: e.pos, head: h.end } : n === "ArrowLeft" ? m > 0 ? { kind: "node", pos: h.positions[m - 1] } : { kind: "text", anchor: h.start, head: h.start } : m < h.positions.length - 1 ? { kind: "node", pos: h.positions[m + 1] } : { kind: "text", anchor: h.end, head: h.end };
  }
  const { anchor: o, head: s } = e;
  if (!r) {
    if (!e.empty) return null;
    const d = e.from;
    let h = null;
    if (n === "ArrowLeft")
      if (Wr(t, d, i))
        h = ((l = Vr(t, d, i)) == null ? void 0 : l.start) ?? null;
      else {
        const m = t.resolve(d).nodeBefore;
        if (Bt(m)) {
          const g = Xn(t, d - m.nodeSize, i);
          g && g.positions.length > 1 && g.end === d && (h = g.start);
        }
      }
    else if (Wr(t, d, i))
      h = ((c = Vr(t, d, i)) == null ? void 0 : c.end) ?? null;
    else {
      const m = t.resolve(d).nodeAfter;
      if (Bt(m)) {
        const g = Xn(t, d, i);
        g && g.positions.length > 1 && g.start === d && (h = g.end);
      }
    }
    return h == null ? null : { kind: "text", anchor: h, head: h };
  }
  let a = null;
  if (n === "ArrowLeft")
    if (Wr(t, s, i))
      a = ((u = Vr(t, s, i)) == null ? void 0 : u.start) ?? null;
    else {
      const d = t.resolve(s).nodeBefore;
      if (Bt(d)) {
        const h = Xn(t, s - d.nodeSize, i);
        h && h.positions.length > 1 && h.end === s && (a = h.start);
      }
    }
  else if (Wr(t, s, i))
    a = ((f = Vr(t, s, i)) == null ? void 0 : f.end) ?? null;
  else {
    const d = t.resolve(s).nodeAfter;
    if (Bt(d)) {
      const h = Xn(t, s, i);
      h && h.positions.length > 1 && h.start === s && (a = h.end);
    }
  }
  return a == null || a === s ? null : { kind: "text", anchor: o, head: a };
}
function fl(t, e, n) {
  if (e.kind === "node") {
    const a = t.nodeAt(e.pos);
    return Bt(a) && $s(t, e.pos, n) != null ? e.pos : null;
  }
  if (e.empty) return null;
  const { from: r, to: i } = e;
  if (r >= i) return null;
  const o = t.nodeAt(r);
  if (!Bt(o)) return null;
  if (r + o.nodeSize === i)
    return $s(t, r, n) != null ? r : null;
  const s = Xn(t, r, n);
  return s && s.start === r && s.end === i && s.positions.length > 1 ? s.positions[s.positions.length - 1] : null;
}
function Vg(t, e, n = !0) {
  if (!n || !e) return [];
  const r = /* @__PURE__ */ new Map(), i = (o, s) => r.set(`${o}:${s}`, { from: o, to: s });
  return t.descendants((o, s) => {
    var c;
    if (((c = o.type) == null ? void 0 : c.name) !== "token") return;
    const a = s + o.nodeSize;
    let l = !1;
    if (e.kind === "node" ? l = e.pos === s : e.empty ? l = e.from === s || e.from === a : l = e.from === s || e.to === s || e.from === a || e.to === a || e.from <= s && e.to >= a, l) {
      const u = t.resolve(s).nodeBefore;
      u != null && u.isText && String(u.text ?? "").endsWith(" ") && i(s - 1, s);
      const f = t.resolve(a).nodeAfter;
      f != null && f.isText && String(f.text ?? "").startsWith(" ") && i(a, a + 1);
    }
    return !1;
  }), [...r.values()];
}
const or = new $n("tokenCompounds"), hs = { activePos: null, savedSelection: null, savedDoc: null };
function hl() {
  return typeof performance < "u" && typeof performance.now == "function" ? performance.now() : Date.now();
}
function Ds(t) {
  var n, r;
  const e = t;
  return !e || e.nodeType !== 1 ? null : (n = e.classList) != null && n.contains("rt-token") ? e : ((r = e.querySelector) == null ? void 0 : r.call(e, ".rt-token")) ?? null;
}
function mo(t) {
  return t instanceof pn && Bt(t.node) ? { kind: "node", pos: t.from } : t instanceof ln ? {
    kind: "text",
    anchor: t.anchor,
    head: t.head,
    from: t.from,
    to: t.to,
    empty: t.empty
  } : null;
}
function pl(t, e, n) {
  const r = t.nodeAt(e);
  if (!Bt(r)) return null;
  const i = $s(t, e, n);
  return i == null ? null : { key: $i(r), parentKey: i };
}
function Yg(t, e) {
  const n = jg(t.state.doc, e);
  for (const [r, i] of n) {
    const o = Ds(t.nodeDOM(r));
    o && (i.linkedPrev ? o.dataset.linkedPrev = "true" : delete o.dataset.linkedPrev, i.linkedNext ? o.dataset.linkedNext = "true" : delete o.dataset.linkedNext);
  }
}
const Ug = Cn.create({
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
    const t = this.editor, e = this.options, n = (i, o) => {
      var s;
      return ((s = e.related) == null ? void 0 : s.call(e, i, o)) ?? !1;
    }, r = (i, o, s) => {
      var l;
      const a = Ds(t.view.nodeDOM(i));
      (l = e.onActivate) == null || l.call(e, {
        pos: i,
        key: o,
        parentKey: s,
        anchor: a,
        rect: (a == null ? void 0 : a.getBoundingClientRect()) ?? null
      });
    };
    return {
      activateTokenPart: (i) => ({ state: o, tr: s, dispatch: a }) => {
        let l = i ?? null;
        if (l == null) {
          const u = mo(o.selection);
          l = u ? fl(o.doc, u, n) : null;
        }
        if (l == null) return !1;
        const c = pl(o.doc, l, n);
        return c ? (a && (s.setMeta(or, {
          type: "activate",
          pos: l,
          selection: o.selection,
          doc: o.doc
        }), a(s), r(l, c.key, c.parentKey)), !0) : !1;
      },
      cancelTokenActivation: () => ({ state: i, tr: o, dispatch: s }) => {
        var l;
        const a = or.getState(i);
        if (!(a != null && a.activePos)) return !1;
        if (s) {
          if (a.savedDoc === i.doc && a.savedSelection)
            o.setSelection(a.savedSelection);
          else {
            const c = i.doc.nodeAt(a.activePos);
            Bt(c) && pn.isSelectable(c) && o.setSelection(pn.create(i.doc, a.activePos));
          }
          o.setMeta(or, { type: "cancel" }), s(o), t.view.focus(), (l = e.onCancel) == null || l.call(e);
        }
        return !0;
      },
      replaceTokenPart: (i, o) => ({ state: s, tr: a, dispatch: l }) => {
        var d, h;
        const c = ((d = or.getState(s)) == null ? void 0 : d.activePos) ?? null;
        let u = o ?? c;
        if (u == null && s.selection instanceof pn && Bt(s.selection.node) && (u = s.selection.from), u == null) return !1;
        const f = s.doc.nodeAt(u);
        if (!Bt(f)) return !1;
        if (String(((h = f.attrs) == null ? void 0 : h.field) ?? "") !== i) {
          a.setNodeMarkup(u, void 0, { ...f.attrs, field: i });
          const m = a.doc.resolve(u);
          Bt(m.nodeAfter) && pn.isSelectable(m.nodeAfter) && a.setSelection(pn.create(a.doc, u));
        }
        return a.setMeta(or, { type: "clear" }), l && l(a), !0;
      }
    };
  },
  addProseMirrorPlugins() {
    const t = this.options, e = (c, u) => {
      var f;
      return ((f = t.related) == null ? void 0 : f.call(t, c, u)) ?? !1;
    };
    let n = null, r = null;
    const i = (c) => {
      const u = c, f = c.target;
      !n || typeof u.clientX != "number" || !(f instanceof Node) || !n.dom.contains(f) || (r = { x: u.clientX, at: hl() });
    }, o = () => r && hl() - r.at < 1200 ? r.x : null, s = (c) => {
      const u = c;
      return !u || typeof u.getBoundingClientRect != "function" ? null : u.getBoundingClientRect();
    }, a = (c, u, f) => {
      const d = s(c.nodeDOM(u.positions[0])), h = s(c.nodeDOM(u.positions[u.positions.length - 1]));
      return qg(u, f, d, h);
    }, l = (c, u) => {
      var h;
      const f = pl(c.state.doc, u, e);
      if (!f) return !1;
      c.dispatch(
        c.state.tr.setMeta(or, {
          type: "activate",
          pos: u,
          selection: c.state.selection,
          doc: c.state.doc
        })
      );
      const d = Ds(c.nodeDOM(u));
      return (h = t.onActivate) == null || h.call(t, {
        pos: u,
        key: f.key,
        parentKey: f.parentKey,
        anchor: d,
        rect: (d == null ? void 0 : d.getBoundingClientRect()) ?? null
      }), !0;
    };
    return [
      new qn({
        key: or,
        state: {
          init: () => hs,
          apply(c, u) {
            const f = c.getMeta(or);
            if ((f == null ? void 0 : f.type) === "activate")
              return { activePos: f.pos, savedSelection: f.selection, savedDoc: f.doc };
            if ((f == null ? void 0 : f.type) === "cancel" || (f == null ? void 0 : f.type) === "clear") return hs;
            if (u.activePos != null && c.docChanged) {
              const d = c.mapping.mapResult(u.activePos, 1);
              return d.deleted ? hs : { ...u, activePos: d.pos, savedDoc: null, savedSelection: null };
            }
            return u;
          }
        },
        props: {
          decorations(c) {
            const u = typeof t.spaceMarkers == "function" ? t.spaceMarkers() === !0 : t.spaceMarkers === !0;
            if (!u) return null;
            const f = mo(c.selection), d = Vg(c.doc, f, u);
            return d.length === 0 ? null : yi.create(
              c.doc,
              d.map((h) => Wl.inline(h.from, h.to, { class: "rt-token-space-marker" }))
            );
          },
          handleKeyDown(c, u) {
            if (!c.editable || u.defaultPrevented || tn(u) || u.metaKey || u.ctrlKey || u.altKey || c.composing) return !1;
            if (u.key === "ArrowLeft" || u.key === "ArrowRight") {
              const f = mo(c.state.selection);
              if (!f) return !1;
              const d = Wg(
                c.state.doc,
                f,
                u.key,
                u.shiftKey,
                e
              );
              if (!d) return !1;
              const h = c.state.tr;
              if (d.kind === "node") {
                const m = c.state.doc.nodeAt(d.pos);
                if (!Bt(m) || !pn.isSelectable(m)) return !1;
                h.setSelection(pn.create(c.state.doc, d.pos));
              } else
                h.setSelection(ln.create(c.state.doc, d.anchor, d.head));
              return c.dispatch(h), !0;
            }
            if (u.key === "Enter" && !u.shiftKey) {
              const f = mo(c.state.selection);
              if (!f) return !1;
              const d = fl(c.state.doc, f, e);
              return d == null ? !1 : l(c, d);
            }
            return !1;
          },
          handleDOMEvents: {
            pointerdown(c, u) {
              return i(u), !1;
            },
            mousedown(c, u) {
              if (i(u), !c.editable) return !1;
              const f = u;
              if (f.button !== 0 || f.metaKey || f.ctrlKey || f.altKey) return !1;
              const d = f.target instanceof Element ? f.target : null;
              if (!d || !c.dom.contains(d) || d.closest(".rt-token")) return !1;
              const h = c.posAtCoords({ left: f.clientX, top: f.clientY });
              if (!h || !Wr(c.state.doc, h.pos, e)) return !1;
              const m = Vr(c.state.doc, h.pos, e);
              if (!m) return !1;
              f.preventDefault(), f.stopPropagation();
              const g = a(c, m, f.clientX);
              return c.focus(), c.dispatch(
                c.state.tr.setSelection(ln.create(c.state.doc, g, g))
              ), !0;
            }
          }
        },
        appendTransaction(c, u, f) {
          if (!n || n.composing || !n.editable || !c.some((g) => g.selectionSet || g.docChanged)) return null;
          const d = f.selection;
          if (!(d instanceof ln) || !d.empty || !Wr(f.doc, d.from, e)) return null;
          const h = Vr(f.doc, d.from, e);
          if (!h) return null;
          const m = a(n, h, o());
          return m === d.from ? null : f.tr.setSelection(ln.create(f.doc, m, m));
        },
        view(c) {
          n = c;
          let u = !1, f = null;
          const d = () => {
            u || c.isDestroyed || Yg(c, e);
          };
          return typeof MutationObserver < "u" && (f = new MutationObserver(d), f.observe(c.dom, { childList: !0, subtree: !0 })), queueMicrotask(d), {
            update(h) {
              n = h, d();
            },
            destroy() {
              u = !0, f == null || f.disconnect(), f = null, n === c && (n = null);
            }
          };
        }
      })
    ];
  }
}), Jg = 240, Gg = 280, Xg = ({ props: t, onApi: e }) => {
  const n = Vo();
  _i(typeof document < "u" ? document : null);
  const r = M(e);
  r.current = e, de(() => {
    r.current(n);
  }, [n]);
  const i = M(null);
  de(() => {
    var s;
    n.pointerDriven || er((s = i.current) == null ? void 0 : s.querySelector(".ui-item-highlighted"));
  }, [n.highlightedIndex, n.pointerDriven]), de(() => {
    t.items.length > 0 && n.highlightedIndex === -1 && n.setHighlighted(0, "keyboard");
  }, [t.items.length, n.highlightedIndex, n]);
  const o = ji();
  return /* @__PURE__ */ p(qi.Provider, { value: n, children: /* @__PURE__ */ p(
    "div",
    {
      role: "listbox",
      "data-token-popup": !0,
      className: "ui-menu rounded-lg shadow-xl p-1 flex flex-col min-w-[220px] overflow-y-auto",
      style: { width: Gg, maxHeight: Jg },
      onMouseDown: (s) => s.preventDefault(),
      children: /* @__PURE__ */ p("div", { ref: i, children: t.items.map((s) => /* @__PURE__ */ p(
        Zg,
        {
          item: s,
          d: o,
          command: () => t.command({ field: s.key })
        },
        s.key
      )) })
    }
  ) });
}, Zg = ({ item: t, d: e, command: n }) => {
  const { highlighted: r, pointerMove: i } = xc({
    label: () => t.label,
    activate: n
  }), o = Nt(), s = { padding: `${ie(8, 12, o)}px ${ie(12, 16, o)}px`, fontSize: ie(12, 14, o) };
  return /* @__PURE__ */ I(
    "div",
    {
      role: "option",
      "aria-selected": r,
      style: s,
      className: `w-full text-left rounded flex items-center gap-2 outline-none cursor-pointer select-none ${e.itemDefault} ${r ? "ui-item-highlighted" : ""}`,
      onPointerMove: i,
      onClick: n,
      children: [
        /* @__PURE__ */ p("span", { className: `${e.icon} shrink-0 flex items-center`, children: /* @__PURE__ */ p("span", { className: "block w-2 h-2 rounded-full", style: { background: t.color.text } }) }),
        /* @__PURE__ */ p("span", { className: "flex-1 truncate", children: t.label }),
        t.group && /* @__PURE__ */ p("span", { className: "shrink-0 text-[9px] uppercase tracking-wider", style: { color: t.color.text }, children: t.group })
      ]
    }
  );
}, ml = () => {
  let t = null;
  const e = (r) => {
    t && (t.props = r, t.holder.style.display = r.items.length > 0 ? "" : "none", t.root.render(
      /* @__PURE__ */ p(Xg, { props: r, onApi: (i) => {
        t.api = i;
      } })
    ));
  }, n = () => {
    var r;
    t != null && t.props && ((r = t.unmount) == null || r.call(t), t.unmount = t.props.mount(t.holder, {
      // The plugin anchors to the `@`-decoration's start; the caret sits at
      // its END, so shift the popup right by the anchor width — matches the
      // pre-TipTap popup, which anchored exactly at the caret.
      onPosition: ({ x: i, y: o, placement: s, strategy: a }) => {
        var u, f;
        if (!t) return;
        const l = (f = (u = t.props) == null ? void 0 : u.clientRect) == null ? void 0 : f.call(u), c = l && !s.endsWith("-end") ? l.width : 0;
        t.holder.style.position = a, t.holder.style.left = `${i + c}px`, t.holder.style.top = `${o}px`;
      }
    }));
  };
  return {
    onStart(r) {
      const i = document.createElement("div");
      i.style.zIndex = "10002";
      const o = Qd(i);
      t = { holder: i, root: o, unmount: null, props: r, api: null }, n(), e(r);
    },
    onUpdate(r) {
      t && (e(r), n());
    },
    onKeyDown({ event: r }) {
      if (!(t != null && t.props) || !t.api) return !1;
      const { items: i, command: o } = t.props;
      if (i.length === 0) return !1;
      const s = t.api, a = r.key;
      if (a === "ArrowDown" || a === "ArrowUp") {
        r.preventDefault();
        const l = s.highlightedIndex, c = a === "ArrowDown" ? 1 : -1;
        return s.setHighlighted((l + c + i.length) % i.length, "keyboard"), !0;
      }
      if (a === "Enter" || a === "Tab") {
        if (a === "Enter" && tn(r)) return !1;
        r.preventDefault();
        const l = s.highlightedIndex, c = l >= 0 ? l : 0, u = s.items[c];
        return u ? u.activate() : i[c] && o({ field: i[c].key }), !0;
      }
      return !1;
    },
    onExit() {
      var r;
      t && ((r = t.unmount) == null || r.call(t), t.root.unmount(), t.holder.remove(), t = null);
    }
  };
}, Qg = Ig.create({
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
}), No = new $n("retainedSelectionHighlight"), ey = Cn.create({
  name: "retainedSelectionHighlight",
  addProseMirrorPlugins() {
    return [
      new qn({
        key: No,
        state: {
          init: () => ({ held: !1, decorations: yi.empty }),
          apply(t, e) {
            const n = t.getMeta(No), r = n ? n.held : e.held;
            if (!r) return { held: !1, decorations: yi.empty };
            const { from: i, to: o, empty: s } = t.selection;
            return {
              held: r,
              decorations: s ? yi.empty : yi.create(t.doc, [Wl.inline(i, o, { class: "rt-retained-selection" })])
            };
          }
        },
        props: {
          decorations(t) {
            var e;
            return (e = No.getState(t)) == null ? void 0 : e.decorations;
          }
        }
      })
    ];
  }
}), tx = {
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
function Ou(t, e) {
  const n = t.state.doc.resolve(e).nodeBefore;
  return n && n.type.name === "token" ? n.attrs.field ?? "" : null;
}
function ty(t) {
  const e = t.state.selection.$from, n = e.nodeBefore;
  if (!(n != null && n.isText)) return null;
  const r = n.text || "", i = r.lastIndexOf(".");
  if (i < 0) return null;
  const o = e.pos - r.length + i, s = Ou(t, o);
  return s == null ? null : { chipKey: s, dotPos: o };
}
const ny = Tt.forwardRef(({
  value: t,
  onChange: e,
  placeholder: n,
  disabled: r,
  className: i,
  label: o,
  labelledBy: s,
  onStateChange: a,
  resolveToken: l,
  suggestionItems: c,
  attributeItems: u,
  onTokenClick: f,
  onSelectionChange: d,
  tokenRelationship: h,
  onTokenPartActivate: m,
  onTokenPartCancel: g,
  markBoundarySpaces: b
}, v) => {
  const y = rn(), w = (y == null ? void 0 : y.mode) ?? "dark", S = (y == null ? void 0 : y.accent) ?? "zinc", N = M(l);
  N.current = l;
  const C = M(c);
  C.current = c;
  const $ = M(u);
  $.current = u;
  const E = M(f);
  E.current = f;
  const k = M(d);
  k.current = d;
  const T = M(h);
  T.current = h;
  const A = M(m);
  A.current = m;
  const D = M(g);
  D.current = g;
  const Y = M(b);
  Y.current = b;
  const V = M(null), W = M(null), _ = M(e);
  _.current = e;
  const Q = M(r);
  Q.current = r;
  const B = M(a);
  B.current = a;
  const te = M(null), fe = (Z) => {
    var we;
    const ve = Z.getAttributes("textStyle"), Re = Z.getAttributes("reportTextStyle"), { from: F, to: G, empty: U } = Z.state.selection;
    let ye = !1, xe = !1, ze = !1;
    if (!U) {
      const le = /* @__PURE__ */ new Set(), Ie = /* @__PURE__ */ new Set(), j = /* @__PURE__ */ new Set();
      Z.state.doc.nodesBetween(F, G, (re) => {
        if (!re.isText) return;
        const he = re.marks.find((se) => se.type.name === "textStyle");
        le.add((he == null ? void 0 : he.attrs.fontFamily) || ""), Ie.add((he == null ? void 0 : he.attrs.fontSize) || "");
        const ce = re.marks.find((se) => se.type.name === "reportTextStyle");
        j.add((ce == null ? void 0 : ce.attrs.styleId) || "");
      }), ye = le.size > 1, xe = Ie.size > 1, ze = j.size > 1;
    }
    const ke = {
      bold: Z.isActive("bold"),
      italic: Z.isActive("italic"),
      underline: Z.isActive("underline"),
      strike: Z.isActive("strike"),
      link: Z.isActive("link"),
      color: ve.color || "",
      fontFamily: ve.fontFamily || "",
      fontSize: ve.fontSize || "",
      textStyle: Re.styleId || "",
      hasSelection: !U,
      fontFamilyMixed: ye,
      fontSizeMixed: xe,
      textStyleMixed: ze
    }, O = te.current;
    O && O.bold === ke.bold && O.italic === ke.italic && O.underline === ke.underline && O.strike === ke.strike && O.link === ke.link && O.color === ke.color && O.fontFamily === ke.fontFamily && O.fontSize === ke.fontSize && O.textStyle === ke.textStyle && O.hasSelection === ke.hasSelection && O.fontFamilyMixed === ke.fontFamilyMixed && O.fontSizeMixed === ke.fontSizeMixed && O.textStyleMixed === ke.textStyleMixed || (te.current = ke, (we = B.current) == null || we.call(B, ke));
  }, be = (Z) => {
    var U;
    const ve = Z.state.selection;
    let Re = null;
    ve instanceof pn && ve.node.type.name === "token" ? (Re = { key: ve.node.attrs.field ?? "", pos: ve.from }, V.current = ve.from) : V.current != null && (V.current = Z.state.tr.mapping.map(V.current));
    const F = W.current, G = F && Re && F.key === Re.key && F.pos === Re.pos;
    !F && !Re || G || (W.current = Re, (U = k.current) == null || U.call(k, Re));
  }, R = (Z) => {
    const ve = Og(Fg(Z));
    return /^(<p[^>]*>(?:<br\s*\/?>)?<\/p>)+$/.test(ve) ? "" : ve;
  }, Le = Tt.useMemo(() => {
    const Z = {
      char: "@",
      // Any prefix — `@` fires mid-word too (emails aren't a concern in the
      // film-schedule text blocks); a space-only prefix made the popup feel
      // dead when typing after a letter.
      allowedPrefixes: null,
      items: ({ query: G }) => {
        var U;
        return ((U = C.current) == null ? void 0 : U.call(C, G)) ?? [];
      },
      command: ({ editor: G, range: U, props: ye }) => {
        G.chain().focus().insertContentAt(U, { type: "token", attrs: { field: ye.field } }).run();
      },
      render: ml
    }, ve = Hg.configure({
      resolve: N.current ?? null,
      suggestion: Z,
      onTokenClick: (G, U, ye) => {
        var xe;
        V.current = ye, (xe = E.current) == null || xe.call(E, G, U, ye);
      }
    }), Re = Cn.create({
      name: "tokenAttributeSuggestion",
      addProseMirrorPlugins() {
        return [
          Xd({
            pluginKey: new $n("tokenAttributeSuggestion"),
            editor: this.editor,
            char: ".",
            // The gate is `shouldShow` (a chip must sit immediately before the
            // dot), not the prefix rule — the prefix here is an atom, not text.
            allowedPrefixes: null,
            decorationClass: "suggestion-attr",
            shouldShow: ({ editor: G, range: U }) => Ou(G, U.from) != null,
            items: ({ editor: G, query: U }) => {
              var xe;
              const ye = ty(G);
              return ye ? ((xe = $.current) == null ? void 0 : xe.call($, ye.chipKey, U)) ?? [] : [];
            },
            command: ({ editor: G, range: U, props: ye }) => {
              G.chain().focus().insertContentAt(U, { type: "token", attrs: { field: ye.field } }).run();
            },
            render: ml
          })
        ];
      }
    }), F = Ug.configure({
      related: (G, U) => {
        var ye;
        return ((ye = T.current) == null ? void 0 : ye.call(T, G, U)) ?? !1;
      },
      onActivate: (G) => {
        var U;
        return (U = A.current) == null ? void 0 : U.call(A, G);
      },
      onCancel: () => {
        var G;
        return (G = D.current) == null ? void 0 : G.call(D);
      },
      spaceMarkers: () => Y.current === !0
    });
    return [ve, Re, F];
  }, []), Be = Tt.useMemo(() => {
    if (!(!o && !s))
      return {
        role: "textbox",
        "aria-multiline": "true",
        ...s ? { "aria-labelledby": s } : { "aria-label": o ?? "" }
      };
  }, [o, s]), Ce = Tt.useMemo(
    () => Be ? { attributes: Be } : void 0,
    [Be]
  ), ue = Kd({
    immediatelyRender: !1,
    /* TipTap owns the editable node; `editorProps.attributes` is its supported
       hook for ARIA. An unnamed rich-text region is announced as a bare
       "textbox" — consumers pass the block's name ("Notes", "Call sheet
       prose"). */
    ...Ce ? { editorProps: Ce } : {},
    extensions: [
      jd,
      qd.configure({ placeholder: n }),
      Wd,
      Vd,
      Yd,
      Qg,
      ey,
      Ud,
      Gd,
      // Links: typed/pasted URLs auto-link; anchors open in a new tab and are
      // inert while editing (openOnClick false). Stored HTML keeps the <a>
      // (sanitizer whitelists it) so print/PDF anchors stay clickable.
      Jd.configure({
        openOnClick: !1,
        autolink: !0,
        linkOnPaste: !0,
        HTMLAttributes: { target: "_blank", rel: "noreferrer" }
      }),
      ...Le
    ],
    content: dl(t || ""),
    editable: !r,
    onUpdate: ({ editor: Z }) => {
      _.current(R(Z.getHTML()));
    },
    // Every transaction — including storedMarks-only toggles with a collapsed
    // caret, which never reach `update` (doc unchanged) yet DO change what
    // the next keystroke applies. reportState skips unchanged values.
    onTransaction: ({ editor: Z }) => {
      fe(Z), be(Z);
    }
  });
  return de(() => {
    if (!ue || ue.isFocused) return;
    R(ue.getHTML()) !== t && (te.current = null, ue.commands.setContent(dl(t || ""), { emitUpdate: !1 }), fe(ue));
  }, [t, ue]), de(() => {
    ue && ue.setEditable(!r);
  }, [r, ue]), de(() => {
    ue && (te.current = null, fe(ue), be(ue));
  }, [ue]), Bs(v, () => ({
    exec: (Z, ve, Re) => {
      if (!ue || Q.current) return;
      const F = ue.chain(), G = (Re == null ? void 0 : Re.focus) === !1 ? F : F.focus();
      switch (Z) {
        case "bold":
          G.toggleBold().run();
          break;
        case "italic":
          G.toggleItalic().run();
          break;
        case "underline":
          G.toggleUnderline().run();
          break;
        case "strikeThrough":
          G.toggleStrike().run();
          break;
        case "foreColor":
          ve && G.setColor(ve).run();
          break;
        case "unsetColor":
          G.unsetColor().run();
          break;
        case "fontFamily":
          ve && G.setFontFamily(ve).run();
          break;
        case "unsetFontFamily":
          G.unsetFontFamily().run();
          break;
        case "fontSize":
          ve && G.setFontSize(ve).run();
          break;
        case "unsetFontSize":
          G.unsetFontSize().run();
          break;
        // Linked named style: mark the run with the consumer's style id. Direct
        // font family/size on the range is cleared so the linked style's
        // typography takes effect (the object-level precedent); bold/italic
        // marks stay — direct character formatting still wins (Word).
        case "textStyle":
          ve && G.setMark("reportTextStyle", { styleId: ve }).unsetFontFamily().unsetFontSize().run();
          break;
        case "unsetTextStyle":
          G.unsetMark("reportTextStyle").run();
          break;
        // Clear every inline mark (bold/italic/underline/strike/color/font/
        // link) and normalize the block — the cell-chrome Reset path.
        case "clearFormatting":
          G.unsetAllMarks().clearNodes().run();
          break;
        case "link":
          ve && G.extendMarkRange("link").setLink({ href: ve }).run();
          break;
        case "unlink":
          G.extendMarkRange("link").unsetLink().run();
          break;
      }
    },
    focus: (Z) => ue == null ? void 0 : ue.commands.focus(Z),
    insertToken: (Z) => {
      !ue || Q.current || ue.chain().focus().insertContent({ type: "token", attrs: { field: Z } }).run();
    },
    replaceToken: (Z) => {
      if (!ue || Q.current) return;
      const ve = V.current;
      ve != null && ue.commands.command(({ tr: Re }) => {
        const F = Re.doc.nodeAt(ve);
        if (!F || F.type.name !== "token") return !1;
        Re.setNodeMarkup(ve, void 0, { field: Z });
        const G = Re.doc.resolve(ve);
        return G.nodeAfter && G.nodeAfter.type.name === "token" && Re.setSelection(new pn(G)), !0;
      });
    },
    holdSelectionHighlight: (Z) => {
      !ue || ue.isDestroyed || ue.view.dispatch(ue.state.tr.setMeta(No, { held: Z }));
    },
    activateTokenPart: (Z) => !ue || ue.isDestroyed || Q.current ? !1 : ue.commands.activateTokenPart(Z),
    cancelTokenActivation: () => {
      !ue || ue.isDestroyed || Q.current || ue.commands.cancelTokenActivation();
    },
    replaceTokenPart: (Z, ve) => !ue || ue.isDestroyed || Q.current ? !1 : ue.commands.replaceTokenPart(Z, ve)
  }), [ue]), /* @__PURE__ */ p("div", { "data-mode": w, "data-accent": S, className: "contents", children: /* @__PURE__ */ p(Hd, { editor: ue, className: `richtext-editor ${i || ""}` }) });
});
ny.displayName = "RichTextEditor";
const ry = ["Helvetica", "Arial", "Times New Roman", "Georgia", "Courier New"], iy = ["#b91c1c", "#b45309", "#15803d", "#1d4ed8", "#7c3aed", "#6b7280"], gl = ({ className: t = "w-3 h-3" }) => /* @__PURE__ */ p("span", { className: `${t} rounded-full border border-[color:var(--ui-input-border)] relative inline-flex items-center justify-center shrink-0`, children: /* @__PURE__ */ p("span", { className: "absolute left-0 right-0 top-1/2 h-px bg-[var(--ui-text-muted)] -rotate-45" }) }), oy = ({ value: t, disabled: e, onChange: n, mixed: r }) => {
  const [i, o] = ae(!1), s = rn();
  s == null || s.mode;
  const a = Hi(s);
  return /* @__PURE__ */ p(
    Wi,
    {
      open: i,
      onOpenChange: o,
      theme: a,
      width: "w-44",
      trigger: /* @__PURE__ */ I("button", { type: "button", disabled: e, className: `${Oh} w-28 justify-between`, children: [
        r ? /* @__PURE__ */ p("span", { className: "truncate italic text-[color:var(--ui-text-faint)]", children: "Mixed" }) : /* @__PURE__ */ p("span", { className: "truncate", style: { fontFamily: t || "Helvetica" }, children: t || "Helvetica" }),
        /* @__PURE__ */ p(Pn, { className: "w-3 h-3 text-[color:var(--ui-text-faint)] shrink-0" })
      ] }),
      children: ry.map((l) => /* @__PURE__ */ p(jr, { onClick: () => {
        n(l), o(!1);
      }, icon: !r && l === t ? /* @__PURE__ */ p(pr, { className: "w-3.5 h-3.5" }) : void 0, children: /* @__PURE__ */ p("span", { style: { fontFamily: l }, children: l }) }, l))
    }
  );
}, sy = ({ editorRef: t, disabled: e, active: n }) => {
  const [r, i] = ae(!1), o = Yo(), s = rn(), a = (s == null ? void 0 : s.mode) ?? "dark", l = Hi(s), [c, u] = ae(""), f = () => {
    var h;
    const d = c.trim();
    d && ((h = t.current) == null || h.exec("link", d), i(!1));
  };
  return /* @__PURE__ */ p(
    Wi,
    {
      open: r,
      onOpenChange: i,
      theme: l,
      width: "w-64",
      trigger: /* @__PURE__ */ p(
        qt,
        {
          theme: a,
          active: n,
          disabled: e,
          onMouseDown: (d) => d.preventDefault(),
          style: { ...o.toggle, padding: 0 },
          className: "justify-center",
          title: "Link",
          "aria-label": "Link",
          children: /* @__PURE__ */ p(Sd, { className: "w-3 h-3" })
        }
      ),
      children: /* @__PURE__ */ I("div", { className: "p-2 flex flex-col gap-2", children: [
        /* @__PURE__ */ p(
          "input",
          {
            value: c,
            onChange: (d) => u(d.target.value),
            placeholder: "https://…",
            autoFocus: !0,
            onKeyDown: (d) => {
              if (d.key === "Enter") {
                if (d.preventDefault(), tn(d)) return;
                f();
              }
            },
            style: o.input,
            className: Ph + " w-full ui-touch-editable"
          }
        ),
        /* @__PURE__ */ I("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ p(qt, { theme: a, onClick: f, style: o.control, disabled: !c.trim(), children: "Apply" }),
          /* @__PURE__ */ p(
            qt,
            {
              theme: a,
              onClick: () => {
                var d;
                (d = t.current) == null || d.exec("unlink"), i(!1);
              },
              style: o.control,
              children: "Remove"
            }
          )
        ] })
      ] })
    }
  );
}, nx = ({ editorRef: t, disabled: e, active: n, lockedFormatting: r, trailing: i, font: o, fontSizeSlot: s, showClearFormatting: a, dividers: l = !0 }) => {
  const [c, u] = ae(!1), f = (w, S) => {
    var N;
    return (N = t.current) == null ? void 0 : N.exec(w, S);
  }, d = Yo(), h = rn(), m = (h == null ? void 0 : h.mode) ?? "dark", g = Hi(h), b = (w) => !!(r != null && r[w]), v = "flex items-center gap-1 shrink-0", y = l ? /* @__PURE__ */ p("div", { className: Ec }) : null;
  return /* @__PURE__ */ I("div", { className: `flex flex-wrap items-center ${l ? "gap-x-1" : "gap-x-2"} gap-y-1.5`, children: [
    /* @__PURE__ */ I("div", { className: v, children: [
      /* @__PURE__ */ p(xr, { content: (r == null ? void 0 : r.bold) || "Bold", children: /* @__PURE__ */ p(qt, { theme: m, "aria-label": "Bold", active: ((n == null ? void 0 : n.bold) ?? !1) || b("bold"), disabled: e || b("bold"), onMouseDown: (w) => w.preventDefault(), onClick: () => f("bold"), style: { ...d.toggle, padding: 0 }, className: "justify-center font-bold", children: "B" }) }),
      /* @__PURE__ */ p(xr, { content: (r == null ? void 0 : r.italic) || "Italic", children: /* @__PURE__ */ p(qt, { theme: m, "aria-label": "Italic", active: ((n == null ? void 0 : n.italic) ?? !1) || b("italic"), disabled: e || b("italic"), onMouseDown: (w) => w.preventDefault(), onClick: () => f("italic"), style: { ...d.toggle, padding: 0 }, className: "justify-center italic", children: "I" }) }),
      /* @__PURE__ */ p(xr, { content: "Underline", children: /* @__PURE__ */ p(qt, { theme: m, "aria-label": "Underline", active: (n == null ? void 0 : n.underline) ?? !1, disabled: e, onMouseDown: (w) => w.preventDefault(), onClick: () => f("underline"), style: { ...d.toggle, padding: 0 }, className: "justify-center", children: /* @__PURE__ */ p(xd, { className: "w-3 h-3" }) }) }),
      /* @__PURE__ */ p(xr, { content: "Strikethrough", children: /* @__PURE__ */ p(qt, { theme: m, "aria-label": "Strikethrough", active: (n == null ? void 0 : n.strike) ?? !1, disabled: e, onMouseDown: (w) => w.preventDefault(), onClick: () => f("strikeThrough"), style: { ...d.toggle, padding: 0 }, className: "justify-center", children: /* @__PURE__ */ p(wd, { className: "w-3 h-3" }) }) })
    ] }),
    y,
    /* @__PURE__ */ p("div", { className: v, children: /* @__PURE__ */ p(sy, { editorRef: t, disabled: e, active: (n == null ? void 0 : n.link) ?? !1 }) }),
    y,
    /* @__PURE__ */ p("div", { className: v, children: /* @__PURE__ */ p(
      Wi,
      {
        open: c,
        onOpenChange: u,
        theme: g,
        width: "w-36",
        trigger: /* @__PURE__ */ I(qt, { theme: m, disabled: e, style: d.control, className: "justify-between min-w-0", title: "Text color", children: [
          n != null && n.color ? /* @__PURE__ */ p("span", { className: "w-3 h-3 rounded-full border border-[color:var(--ui-input-border)] shrink-0", style: { background: n.color } }) : /* @__PURE__ */ p(gl, {}),
          /* @__PURE__ */ p(Pn, { className: "w-3 h-3 text-[color:var(--ui-text-faint)]" })
        ] }),
        children: /* @__PURE__ */ I("div", { className: "grid grid-cols-4 gap-1 p-2", children: [
          /* @__PURE__ */ p(
            "button",
            {
              onClick: () => {
                f("unsetColor"), u(!1);
              },
              className: `w-7 h-7 rounded border border-[color:var(--ui-input-border)] hover:border-[var(--ui-input-focus-border)] transition-colors flex items-center justify-center ${n != null && n.color ? "" : "ring-2 ring-[var(--ui-check-ring)]"}`,
              title: "Default (black ink)",
              children: /* @__PURE__ */ p(gl, { className: "w-3.5 h-3.5" })
            }
          ),
          iy.map((w) => /* @__PURE__ */ p(
            "button",
            {
              onClick: () => {
                f("foreColor", w), u(!1);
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
    (o || s || a) && /* @__PURE__ */ I(At, { children: [
      y,
      /* @__PURE__ */ I("div", { className: "flex min-w-0 flex-wrap items-center gap-1", children: [
        o && /* @__PURE__ */ p(oy, { value: o.value || "Helvetica", mixed: o.mixed, disabled: e, onChange: o.onChange }),
        /* @__PURE__ */ I("div", { className: "flex shrink-0 items-center gap-1", children: [
          s,
          a && /* @__PURE__ */ p(xr, { content: "Clear formatting", children: /* @__PURE__ */ p(
            qt,
            {
              theme: m,
              "aria-label": "Clear formatting",
              disabled: e,
              onMouseDown: (w) => w.preventDefault(),
              onClick: () => f("clearFormatting"),
              style: { ...d.toggle, padding: 0 },
              className: "justify-center",
              children: /* @__PURE__ */ p(kd, { className: "w-3 h-3" })
            }
          ) })
        ] })
      ] })
    ] }),
    i && /* @__PURE__ */ I(At, { children: [
      y,
      /* @__PURE__ */ p("div", { className: v, children: i })
    ] })
  ] });
};
function ma(t, e, n) {
  return Math.max(e, Math.min(n, t));
}
function ay(t, e, n, r, i) {
  return ma(t + e * i, n, r);
}
const ly = 2;
function cy(t, e, n, r, i) {
  return ma(t + Math.trunc(e / ly) * i, n, r);
}
const uy = 3;
function rx({
  value: t,
  min: e,
  max: n,
  fallback: r,
  onCommit: i,
  step: o = 1,
  readOnly: s,
  disabled: a,
  ariaLabel: l,
  className: c,
  title: u,
  placeholder: f,
  theme: d
}) {
  const [h, m] = ae(null), [g, b] = ae(!1), v = M(!1), y = M(null), w = M(null), S = M(null), N = Nt(), C = Sc(), $ = c === void 0;
  de(() => () => {
    var B;
    return (B = y.current) == null ? void 0 : B.call(y);
  }, []), it(() => {
    const B = S.current, te = w.current;
    !$ && B && te && (te.style.color = getComputedStyle(B).color);
  }, [$, c]), de(() => {
    v.current || m(null);
  }, [t]);
  const E = t ?? r, k = h !== null ? h : t != null ? String(t) : f ? "" : String(r), T = (B) => ma(B, e, n), A = (B) => {
    const te = ay(E, B, e, n, o);
    te !== E && (v.current && m(String(te)), i(te));
  }, D = (B) => {
    if (a || s || B.pointerType !== "mouse" || B.button !== 0) return;
    const te = B.currentTarget, fe = B.clientY, be = E;
    let R = be, Le = !1;
    const Be = (ue) => {
      const Z = fe - ue.clientY;
      if (!Le) {
        if (Math.abs(Z) < uy) return;
        Le = !0, te.blur(), te.style.userSelect = "none";
      }
      const ve = cy(be, Z, e, n, o);
      ve !== R && (R = ve, i(ve));
    }, Ce = () => {
      y.current = null, window.removeEventListener("pointermove", Be), window.removeEventListener("pointerup", Ce), window.removeEventListener("pointercancel", Ce), te.style.userSelect = "", Le && te.blur();
    };
    y.current = Ce, window.addEventListener("pointermove", Be), window.addEventListener("pointerup", Ce), window.addEventListener("pointercancel", Ce);
  }, Y = (B) => ({
    type: "button",
    tabIndex: -1,
    "aria-label": B === 1 ? "Increase" : "Decrease",
    disabled: !!a || !!s || (B === 1 ? E >= n : E <= e),
    /* Keep the input's focus (desktop) WITHOUT killing the tap: WebKit
       suppresses the click when a pointerdown's default is cancelled, so an
       iPhone/iPad stepper tap went dead. `mousedown` preserves the focus but
       does not cancel the click. */
    onMouseDown: (te) => te.preventDefault(),
    onClick: () => A(B)
  }), V = $ ? ie(22, 30, N) : ie(16, 22, N), W = $ ? ie(14, 18, N) : ie(11, 15, N), _ = Math.max(0, Math.ceil((24 - (V - 2)) / 2)), Q = Math.round(ie(11, 5, N));
  return /* @__PURE__ */ I(
    "span",
    {
      ref: w,
      className: `ui-number ${$ ? "ui-number-box" : ""}`,
      ...d ? { "data-theme": d } : {},
      children: [
        /* @__PURE__ */ p(
          "input",
          {
            ref: S,
            type: "number",
            "aria-label": l,
            title: u,
            placeholder: f,
            value: k,
            readOnly: s,
            disabled: a,
            className: c ?? "ui-input w-20",
            style: {
              ...$ ? { ...C, minHeight: ie(28, 36, N) } : {},
              paddingRight: V + 2,
              cursor: a || s ? void 0 : g ? "text" : "ns-resize"
            },
            onFocus: () => {
              v.current = !0, b(!0);
            },
            onChange: (B) => {
              const te = B.target.value;
              m(te);
              const fe = parseInt(te, 10);
              te !== "" && !Number.isNaN(fe) && i(T(fe));
            },
            onBlur: () => {
              if (v.current = !1, b(!1), h === null) return;
              const B = parseInt(h, 10);
              Number.isNaN(B) || i(T(B)), m(null);
            },
            onKeyDown: (B) => {
              if (B.key === "Enter") {
                if (tn(B)) return;
                B.target.blur();
              }
              B.key === "Escape" && (m(null), B.target.blur()), !s && !a && (B.key === "ArrowUp" || B.key === "ArrowDown") && (B.preventDefault(), A(B.key === "ArrowUp" ? 1 : -1));
            },
            onPointerDown: D
          }
        ),
        /* @__PURE__ */ I(
          "span",
          {
            className: "ui-number-steppers",
            style: {
              width: V,
              "--ui-number-step-hit-x": `${_}px`,
              "--ui-number-step-overhang": `${Q}px`
            },
            children: [
              /* @__PURE__ */ p("button", { ...Y(1), className: "ui-number-step", children: /* @__PURE__ */ p(Nd, { style: { width: W, height: W } }) }),
              /* @__PURE__ */ p("button", { ...Y(-1), className: "ui-number-step", children: /* @__PURE__ */ p(Pn, { style: { width: W, height: W } }) })
            ]
          }
        )
      ]
    }
  );
}
function ix({ title: t, icon: e, count: n, tone: r = "default", collapsed: i, onToggle: o, trailing: s, bodyClass: a, className: l = "", dataProps: c, children: u }) {
  const f = Nt(), d = ur({ px: 12, py: 8, fs: 12 }, { px: 14, py: 12, fs: 14 }), h = ie(14, 16, f), m = { width: h, height: h }, g = ie(10, 12, f);
  return /* @__PURE__ */ I("div", { ...c, className: `ui-card ${r === "danger" ? "ui-card-danger" : ""} ${l}`, children: [
    /* @__PURE__ */ I("div", { className: "flex flex-wrap items-center gap-x-2 gap-y-1 bg-[var(--ui-card-header-bg)] text-[color:var(--ui-card-header-text)] hover:bg-[var(--ui-card-header-hover)] transition-colors", style: d, children: [
      /* @__PURE__ */ I(
        "button",
        {
          type: "button",
          onClick: o,
          className: "flex items-center gap-2 flex-1 min-w-0 text-left cursor-pointer",
          children: [
            i ? /* @__PURE__ */ p(Co, { className: "text-[color:var(--ui-card-header-muted)] shrink-0", style: m }) : /* @__PURE__ */ p(Pn, { className: "text-[color:var(--ui-card-header-muted)] shrink-0", style: m }),
            e && /* @__PURE__ */ p("span", { className: "text-[color:var(--ui-card-header-icon)] shrink-0 inline-flex", children: e }),
            /* @__PURE__ */ p("span", { className: "font-semibold text-[color:var(--ui-card-header-text)] truncate", children: t }),
            n && /* @__PURE__ */ p("span", { className: "ui-card-count shrink-0", style: { fontSize: g }, children: n })
          ]
        }
      ),
      s && /* @__PURE__ */ p("div", { className: "shrink-0", children: s })
    ] }),
    !i && u && /* @__PURE__ */ p("div", { className: a || "ui-card-band border-t p-1.5 space-y-1", children: u })
  ] });
}
function dy({
  label: t,
  disabled: e = !1,
  title: n = "Drag to reorder",
  className: r = "",
  style: i,
  ref: o,
  ...s
}) {
  return /* @__PURE__ */ p(
    "button",
    {
      ...s,
      ref: o,
      type: "button",
      disabled: e,
      "aria-label": `Drag ${t} to reorder`,
      "aria-keyshortcuts": e ? void 0 : "ArrowUp ArrowDown",
      title: n,
      "data-drag-grip": "",
      style: { touchAction: "none", ...i },
      className: `flex shrink-0 mx-auto p-1 rounded text-[color:var(--ui-text-faint)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--ui-accent-focus)] ${e ? "cursor-not-allowed opacity-40" : "cursor-grab active:cursor-grabbing hover:text-[color:var(--ui-text-strong)] hover:bg-[var(--ui-card-hover)]"} ${r}`,
      children: /* @__PURE__ */ p(Cd, { className: "w-3.5 h-3.5", "aria-hidden": !0 })
    }
  );
}
const Fu = 4;
function fy(t, e, n = Fu) {
  return Math.hypot(t, e) >= n;
}
function yl(t, e, n) {
  const r = t.find((s) => s.key === e);
  if (!r || !r.draggable) return null;
  let i = null, o = 1 / 0;
  for (const s of t) {
    if (!s.draggable || s.zone !== r.zone) continue;
    const a = s.top + s.height / 2, l = Math.abs(a - n);
    l < o && (o = l, i = s.key);
  }
  return i;
}
function hy(t, e, n, r, i) {
  const o = /* @__PURE__ */ new Map(), s = t.find((u) => u.key === e);
  if (!s || !s.draggable) return o;
  o.set(e, { translateY: r, kind: "active" });
  const a = t.filter((u) => u.draggable && u.zone === s.zone).map((u) => u.key), l = a.indexOf(e), c = a.indexOf(n);
  if (l < 0 || c < 0 || l === c) return o;
  if (l < c)
    for (let u = l + 1; u <= c; u++) o.set(a[u], { translateY: -i, kind: "shifted" });
  else
    for (let u = c; u < l; u++) o.set(a[u], { translateY: i, kind: "shifted" });
  return o;
}
function py({
  rows: t,
  rowElement: e,
  onReorder: n
}) {
  const r = M(t);
  r.current = t;
  const i = M(e);
  i.current = e;
  const o = M(n);
  o.current = n;
  const s = M(null), [a, l] = ae(null), c = ne((d) => {
    const h = d.grip.ownerDocument.defaultView ?? window;
    h.removeEventListener("pointermove", d.onMove, !0), h.removeEventListener("pointerup", d.onUp, !0), h.removeEventListener("pointercancel", d.onCancel, !0), h.removeEventListener("keydown", d.onKey, !0), d.grip.removeEventListener("lostpointercapture", d.onLost), d.activated && d.doc && (d.doc.body.style.userSelect = d.prevUserSelect);
    try {
      d.grip.hasPointerCapture(d.pointerId) && d.grip.releasePointerCapture(d.pointerId);
    } catch {
    }
    s.current === d && (s.current = null), l(null);
  }, []);
  de(() => () => {
    const d = s.current;
    d && c(d);
  }, [c]);
  const u = ne((d) => ({
    onPointerDown: (h) => {
      if (s.current || !h.isPrimary || h.pointerType === "mouse" && h.button !== 0) return;
      const m = r.current.find((w) => w.key === d);
      if (!m || m.draggable === !1) return;
      const g = h.currentTarget, b = g.ownerDocument, v = b.defaultView ?? window;
      try {
        g.focus({ preventScroll: !0 });
      } catch {
      }
      const y = {
        pointerId: h.pointerId,
        key: d,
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
        const S = w.clientX - y.startX, N = w.clientY - y.startY;
        if (!y.activated) {
          if (!fy(S, N, Fu)) return;
          const T = y.rows.map((D) => {
            var W;
            if (!(D.draggable !== !1)) return { key: D.key, zone: D.zone, draggable: !1, top: 0, height: 0 };
            const V = (W = i.current(D.key)) == null ? void 0 : W.getBoundingClientRect();
            return {
              key: D.key,
              zone: D.zone,
              draggable: !0,
              top: (V == null ? void 0 : V.top) ?? 0,
              height: (V == null ? void 0 : V.height) ?? 0
            };
          }), A = T.find((D) => D.key === y.key);
          if (!A || A.height <= 0) {
            c(y);
            return;
          }
          y.activated = !0, y.geometry = T, y.doc = b, y.prevUserSelect = b.body.style.userSelect, b.body.style.userSelect = "none";
        }
        w.preventDefault();
        const C = y.geometry, $ = C.find((T) => T.key === y.key), E = $.top + $.height / 2 + (w.clientY - y.startY), k = yl(C, y.key, E) ?? y.key;
        l({ key: y.key, overKey: k, deltaY: w.clientY - y.startY, geometry: C });
      }, y.onUp = (w) => {
        if (s.current !== y || w.pointerId !== y.pointerId) return;
        if (!y.activated) {
          c(y);
          return;
        }
        w.preventDefault();
        const S = y.geometry, N = S.find((E) => E.key === y.key), C = N ? yl(S, y.key, N.top + N.height / 2 + (w.clientY - y.startY)) ?? y.key : y.key, $ = y.key;
        c(y), C !== $ && o.current($, C);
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
  }), [c]), f = ne((d) => {
    if (!a) return;
    const h = a.geometry.find((b) => b.key === a.key);
    if (!h) return;
    if (d === a.key)
      return {
        transform: `translateY(${Math.round(a.deltaY)}px)`,
        transition: "none",
        zIndex: 30,
        position: "relative"
      };
    const g = hy(
      a.geometry,
      a.key,
      a.overKey,
      a.deltaY,
      h.height
    ).get(d);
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
    rowStyle: f
  };
}
const my = "a[href], area[href], button, input, select, textarea, [tabindex]";
function vl(t) {
  const e = t.ownerDocument.defaultView;
  if (!e || !(t instanceof e.HTMLElement) || t.matches(":disabled") || t.getAttribute("aria-disabled") === "true" || t.closest("[inert]") || t.hidden) return !1;
  const n = t.getAttribute("tabindex");
  if (n !== null && Number(n) < 0) return !1;
  const r = e.getComputedStyle(t);
  return r.display === "none" || r.visibility === "hidden" ? !1 : t.getClientRects().length > 0;
}
function Bu(t) {
  if (!t) return !0;
  const e = t.ownerDocument, n = e.activeElement;
  return !n || n === e.body || n === e.documentElement ? !0 : t.contains(n);
}
function Ku(t, e) {
  if (e && vl(e)) {
    e.focus();
    return;
  }
  const n = t == null ? void 0 : t.firstElementChild;
  if (n) {
    for (const r of n.querySelectorAll(my))
      if (vl(r)) {
        r.focus();
        return;
      }
  }
}
function ga({
  expanded: t,
  collapsedWidth: e,
  expandedWidth: n,
  trigger: r,
  field: i,
  rootRef: o,
  shrink: s = !1,
  stretch: a = !1,
  className: l = "",
  style: c,
  ...u
}) {
  const f = M(null), d = M(null), [h, m] = ae(null), g = (C) => {
    f.current = C, typeof o == "function" ? o(C) : o && (o.current = C);
  };
  it(() => {
    if (t) return;
    const C = f.current;
    if (!C || (d.current = C.getBoundingClientRect().width, typeof ResizeObserver > "u")) return;
    const $ = new ResizeObserver(() => {
      d.current = C.getBoundingClientRect().width;
    });
    return $.observe(C), () => $.disconnect();
  }, [t]), it(() => {
    if (!t || e !== "auto") {
      m(null);
      return;
    }
    m(d.current);
    const C = requestAnimationFrame(() => m(null));
    return () => cancelAnimationFrame(C);
  }, [t, e]);
  const [b, v] = ae(!1), [y, w] = ae(null), S = M(!1);
  it(() => {
    if (t) {
      S.current = !0, v(!1), w(null);
      return;
    }
    if (!S.current || e !== "auto") return;
    S.current = !1, v(!0);
    let C = 0, $ = 0;
    return (() => {
      var A;
      const k = (A = f.current) == null ? void 0 : A.firstElementChild, T = (k == null ? void 0 : k.getBoundingClientRect().width) ?? 0;
      T > 0 ? (C = requestAnimationFrame(() => w(T)), $ = window.setTimeout(() => {
        v(!1), w(null);
      }, cn + 30)) : v(!1);
    })(), () => {
      cancelAnimationFrame(C), window.clearTimeout($);
    };
  }, [t, e]);
  const N = t ? h ?? n : b ? y ?? n : e === "auto" ? "auto" : e;
  return /* @__PURE__ */ I(
    "div",
    {
      ...u,
      ref: g,
      className: `relative ${a ? "flex" : "inline-flex"} ${s ? "shrink-0" : ""} ${l}`,
      style: {
        ...c,
        width: a ? "100%" : N,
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
            children: i
          }
        )
      ]
    }
  );
}
function gy({
  value: t,
  onChange: e,
  triggerLabel: n = "Filter",
  triggerIcon: r,
  placeholder: i = "Filter…",
  collapsedWidth: o = 88,
  expandedWidth: s = 200,
  variant: a = "subtle",
  triggerCollapse: l = !1,
  iconWithLabel: c = !0,
  triggerReveal: u = !1,
  theme: f,
  active: d = !1,
  autoFocus: h = !1,
  onExpandedChange: m,
  stretch: g = !1,
  actions: b,
  leadingIcon: v,
  showClear: y = !0,
  onSubmit: w,
  onCancel: S,
  cancelOnEscape: N = !1,
  cancelOnOutside: C = !1,
  className: $ = "",
  "aria-label": E
}) {
  const [k, T] = ae(h), A = M(k);
  A.current = k;
  const D = M(null), Y = M(null), V = M(null), W = Bi(), _ = Nt(), Q = ie(9, 13, _), B = ne((F) => {
    A.current !== F && (A.current = F, T(F), m == null || m(F));
  }, [m]), te = ne((F = !1) => {
    var G;
    B(!1), (G = Y.current) == null || G.blur(), F && requestAnimationFrame(() => {
      var U;
      return (U = V.current) == null ? void 0 : U.focus();
    });
  }, [B]), fe = ne(() => {
    const F = Y.current;
    if (!F) return;
    F.focus({ preventScroll: !0 });
    const G = F.value.length;
    F.setSelectionRange(G, G);
  }, []), be = ne(() => {
    A.current || zd(() => B(!0)), fe();
  }, [B, fe]);
  de(() => {
    h && !A.current && B(!0);
  }, [h, B]), it(() => {
    h && k && fe();
  }, [h, k, fe]), de(() => {
    var U;
    if (!k) return;
    const F = ((U = D.current) == null ? void 0 : U.ownerDocument) ?? document, G = (ye) => {
      var ze;
      const xe = ye.target;
      xe && ((ze = D.current) != null && ze.contains(xe) || (C && (S == null || S()), te()));
    };
    return F.addEventListener("pointerdown", G, !0), () => F.removeEventListener("pointerdown", G, !0);
  }, [k, te, C, S]);
  const R = ne((F) => {
    var U;
    if (!k) return;
    const G = F.relatedTarget;
    G && ((U = D.current) != null && U.contains(G)) || (C && (S == null || S()), te());
  }, [k, te, C, S]), Le = ne((F) => {
    if (F.key === "Enter") {
      if (F.preventDefault(), tn(F)) return;
      w == null || w(t), te(!0);
      return;
    }
    F.key === "Escape" && (F.preventDefault(), F.stopPropagation(), N ? S == null || S() : e(""), te(!0));
  }, [e, te, N, S, w, t]), Be = r === void 0 ? /* @__PURE__ */ p(Ni, { className: "w-3.5 h-3.5" }) : r, Ce = v === void 0 ? Be : v, ve = 8 + (((b == null ? void 0 : b.length) || 0) + (y && t ? 1 : 0)) * (W.box + 2), Re = (F) => /* @__PURE__ */ p(
    "span",
    {
      style: { width: W.icon, height: W.icon },
      className: "flex items-center justify-center [&>svg]:w-full [&>svg]:h-full",
      children: F
    }
  );
  return /* @__PURE__ */ p(
    ga,
    {
      expanded: k,
      collapsedWidth: o,
      expandedWidth: s,
      rootRef: D,
      shrink: !0,
      stretch: g,
      "data-morph-search": !0,
      "data-theme": f,
      "data-expanded": k ? "true" : "false",
      className: $,
      onBlur: R,
      trigger: /* @__PURE__ */ p(
        qt,
        {
          ref: V,
          type: "button",
          variant: a,
          size: "minimal",
          theme: f,
          icon: Be,
          collapse: l,
          iconWithLabel: c,
          revealOnHover: u,
          active: d,
          keepLabelOnActive: !0,
          onClick: be,
          className: `${l ? "w-auto" : "w-full"} ${g ? "justify-center" : "justify-start"} ${k ? "pointer-events-none" : ""}`,
          tabIndex: k ? -1 : 0,
          "aria-expanded": k,
          "aria-label": E || n,
          "data-morph-search-trigger": !0,
          children: /* @__PURE__ */ p("span", { className: `min-w-0 ${l ? "" : "truncate"}`, children: n })
        }
      ),
      field: /* @__PURE__ */ I(At, { children: [
        Ce && /* @__PURE__ */ p(
          "span",
          {
            className: "ui-icon absolute top-1/2 -translate-y-1/2 pointer-events-none",
            style: { left: Q, width: W.icon, height: W.icon },
            children: Re(Ce)
          }
        ),
        /* @__PURE__ */ p(
          "input",
          {
            ref: Y,
            value: t,
            onChange: (F) => e(F.target.value),
            onKeyDown: Le,
            placeholder: i,
            "aria-label": E || i,
            tabIndex: k ? 0 : -1,
            "data-morph-search-input": !0,
            style: { paddingLeft: Ce ? Q + W.icon + 6 : 10, paddingRight: ve },
            className: `${Zn("sm")} w-full`
          }
        ),
        /* @__PURE__ */ I("span", { className: "absolute right-1 top-1/2 -translate-y-1/2 flex items-center gap-0.5", children: [
          b == null ? void 0 : b.map((F) => /* @__PURE__ */ p(
            "button",
            {
              type: "button",
              "aria-label": F.label,
              title: F.label,
              tabIndex: k ? 0 : -1,
              onMouseDown: (G) => G.preventDefault(),
              onClick: () => {
                F.onClick(t, { close: () => te(!0) }), F.keepOpen || te(!0);
              },
              style: { width: W.box, height: W.box },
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
              tabIndex: k ? 0 : -1,
              onClick: () => {
                var F;
                e(""), (F = Y.current) == null || F.focus({ preventScroll: !0 });
              },
              style: { width: W.box, height: W.box },
              className: "flex items-center justify-center rounded text-zinc-400 hover:text-zinc-700",
              "data-morph-search-clear": !0,
              children: /* @__PURE__ */ p($r, { size: W.icon })
            }
          )
        ] })
      ] })
    }
  );
}
function ox({
  triggerLabel: t,
  triggerIcon: e = /* @__PURE__ */ p(_o, { className: "w-3.5 h-3.5" }),
  fieldIcon: n = null,
  actions: r = [],
  onSubmit: i,
  onCancel: o,
  clearOnSubmit: s = !0,
  clearOnCancel: a = !0,
  onChange: l,
  value: c,
  variant: u = "primary",
  triggerCollapse: f = !1,
  iconWithLabel: d = !0,
  ...h
}) {
  const m = (v) => {
    i == null || i(v), s && l("");
  }, g = () => {
    o == null || o(), a && l("");
  }, b = [
    ...r,
    ...i ? [{
      key: "submit",
      label: "Submit",
      icon: /* @__PURE__ */ p(pr, { className: "w-3.5 h-3.5" }),
      onClick: m
    }] : [],
    ...o ? [{
      key: "cancel",
      label: "Cancel",
      icon: /* @__PURE__ */ p($r, { className: "w-3.5 h-3.5" }),
      onClick: g
    }] : []
  ];
  return /* @__PURE__ */ p(
    gy,
    {
      ...h,
      value: c,
      onChange: l,
      triggerLabel: t,
      triggerIcon: e,
      triggerCollapse: f,
      iconWithLabel: d,
      leadingIcon: n,
      actions: b,
      showClear: !1,
      variant: u,
      onSubmit: i ? m : void 0,
      onCancel: o ? g : void 0,
      cancelOnEscape: !!o,
      cancelOnOutside: !!o
    }
  );
}
function yy(t) {
  return !(t.disabled || t.tone === "create" || t.checkable === !1);
}
function vy(t, e) {
  if (e)
    try {
      const n = e(t);
      return !n || typeof n.label != "string" || !n.label.trim() || typeof n.open != "function" ? void 0 : n;
    } catch {
      return;
    }
}
function by(t, e, n = !1) {
  const r = e.trim();
  return r ? t ? t.endsWith(", ") ? `${t}${r}` : t.endsWith(",") ? `${t} ${r}` : `${t}${n ? ", " : ""}${r}` : r : t;
}
function xy(t) {
  return t.split(",").map((e) => e.trim().toLowerCase()).filter(Boolean);
}
function wy(t, e, n) {
  if (n.length === 0) return { matched: !1 };
  const r = t.label.toLowerCase(), i = (t.detail || "").toLowerCase(), o = ((e == null ? void 0 : e.label) || "").toLowerCase(), s = t.fields || [], a = [
    r,
    i,
    o,
    t.keywords || "",
    ...s.map((l) => l.value.toLowerCase())
  ].join(`
`);
  if (!n.every((l) => a.includes(l))) return { matched: !1 };
  if (n.every((l) => r.includes(l) || o.includes(l))) return { matched: !0 };
  for (const l of n) {
    const c = s.find((u) => u.value.toLowerCase().includes(l));
    if (c) {
      const u = c.value.trim();
      return { matched: !0, detail: `${c.label}: ${u.length > 48 ? `${u.slice(0, 47)}…` : u}` };
    }
    if (i.includes(l)) return { matched: !0, detail: t.detail };
  }
  return { matched: !0 };
}
function Hu(t, e, n) {
  const r = xy(n), i = r.length > 0, o = new Map(e.map((c) => [c.key, c])), s = [];
  for (const c of t) {
    const { matched: u, detail: f } = wy(c, c.group ? o.get(c.group) : void 0, r);
    u && s.push({ item: c, detail: f });
  }
  const a = new Set(s.map((c) => c.item.group).filter(Boolean)), l = i ? e.filter((c) => a.has(c.key) || c.label.toLowerCase().includes(n.trim().toLowerCase())) : e;
  return { hits: s, visibleGroups: l, hasQuery: i };
}
function ky(t) {
  var u;
  const { hits: e, visibleGroups: n, hasQuery: r } = Hu(t.items, t.groups, t.query), i = [];
  t.query.trim();
  const o = t.items.filter((f) => f.pinned), s = t.items.filter((f) => !f.pinned), a = e.filter((f) => f.item.pinned), l = e.filter((f) => !f.item.pinned);
  if (!r) {
    for (const f of o) i.push({ kind: "item", hit: { item: f } });
    if (t.browseAll) {
      for (const f of s) i.push({ kind: "item", hit: { item: f } });
      return i;
    }
    if (t.browseGroups !== !1)
      for (const f of n) {
        i.push({ kind: "group", group: f });
        const d = ((u = t.expandedGroups) == null ? void 0 : u.has(f.key)) ?? !1;
        if (t.includeGroupItems)
          for (const h of s)
            h.group === f.key && i.push({ kind: "item", hit: { item: h }, hidden: !d });
        else if (d)
          for (const h of s)
            h.group === f.key && i.push({ kind: "item", hit: { item: h } });
      }
    return i;
  }
  for (const f of a) i.push({ kind: "item", hit: f });
  const c = /* @__PURE__ */ new Set();
  for (const f of n) {
    i.push({ kind: "group", group: f }), c.add(f.key);
    for (const d of l)
      d.item.group === f.key && i.push({ kind: "item", hit: d });
  }
  for (const f of l)
    (!f.item.group || !c.has(f.item.group)) && i.push({ kind: "item", hit: f });
  return i.length === 0 && (i.push({ kind: "empty" }), (t.emptyActionLabels || []).forEach((f, d) => {
    i.push({ kind: "action", label: f, actionIndex: d });
  })), i;
}
const Sy = Tt.forwardRef(function({ itemId: e, label: n, box: r, iconSize: i, tabIndex: o, style: s, buttonRef: a, onActivate: l, onEscape: c, onTab: u }, f) {
  const d = qo(() => {
  }, !1), h = ne((m) => {
    a == null || a(m), typeof f == "function" ? f(m) : f && (f.current = m);
  }, [a, f]);
  return /* @__PURE__ */ p(
    "button",
    {
      ref: h,
      type: "button",
      tabIndex: o,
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
        m.stopPropagation(), d.onPointerDown(m);
      },
      onPointerUp: (m) => {
        m.stopPropagation(), d.onPointerUp(m);
      },
      onPointerCancel: (m) => {
        m.stopPropagation(), d.onPointerCancel();
      },
      onClick: (m) => {
        m.preventDefault(), m.stopPropagation(), d.onClick(m), !d.takeGhost() && l();
      },
      onKeyDown: (m) => {
        m.key === "Escape" ? (m.preventDefault(), m.stopPropagation(), c()) : m.key === "Tab" && (m.preventDefault(), m.stopPropagation(), u(m.shiftKey));
      },
      children: /* @__PURE__ */ p(Md, { size: i, "aria-hidden": "true" })
    }
  );
});
function _u({
  items: t,
  groups: e = [],
  mode: n = "expandable",
  triggerLabel: r = "Search",
  triggerIcon: i,
  leadingIcon: o,
  triggerVariant: s = "primary",
  triggerClassName: a,
  placeholder: l = "Search…",
  query: c,
  onQueryChange: u,
  onSelect: f,
  onSelectGroup: d,
  onClose: h,
  closeOnSelect: m = !0,
  openOnFocus: g = !0,
  expandableGroups: b = !1,
  browseExpanded: v = !1,
  groupExpandMode: y = "multiple",
  browseAll: w = !1,
  selectedId: S,
  autoFocus: N = !0,
  collapsedWidth: C = 128,
  expandedWidth: $ = 288,
  panelWidth: E,
  panelMinWidth: k,
  keepAllRows: T = !1,
  maxMenuHeight: A = 420,
  theme: D = "light",
  morph: Y = !0,
  emptyTitle: V,
  emptyHint: W,
  renderEmpty: _,
  emptyActions: Q,
  leadingActions: B,
  hideLeadingOnEmpty: te = !1,
  footerActions: fe,
  fieldActions: be,
  multiple: R,
  open: Le,
  onOpenChange: Be,
  hideTrigger: Ce = !1,
  anchorRef: ue,
  portalTarget: Z,
  renderTrigger: ve,
  renderItem: Re,
  editRecord: F,
  onEditPendingChange: G,
  onEditExitTab: U,
  highlightOnOpen: ye = !0,
  ref: xe
}) {
  const ze = c !== void 0, ke = fr(), [O, we] = ae(""), le = ze ? c : O, Ie = ne((x) => {
    ze || we(x), u == null || u(x);
  }, [ze, u]), j = Le !== void 0, [re, he] = ae(!1), ce = j ? Le : re, se = ne((x) => {
    j || he(x), Be == null || Be(x);
  }, [j, Be]), [Se, ot] = ae(n === "inline"), ht = je(() => e.map((x) => x.key).join("\0"), [e]), qe = je(() => new Set(ht ? ht.split("\0") : []), [ht]), [H, pe] = ae(() => v ? qe : /* @__PURE__ */ new Set()), [_e, Fe] = ae(!1), [He, Jt] = ae(0), wt = M(0), on = M(!1), Lt = M(null), Pt = M(null), rt = ne((x, L = "keyboard") => {
    const X = L === "pointer";
    wt.current === x && on.current === X || (wt.current = x, on.current = X, Jt(x));
  }, []), Kt = ne((x, L) => {
    Wo(L.nativeEvent) && rt(x, "pointer");
  }, [rt]), Qe = M(null), Ot = M(null), kn = M(null), pt = M(null), Gt = M(null), Xt = M(0), q = Oi();
  _i(q);
  const J = Dr(), Ee = ji(), et = ea(), dt = Zf(), Ct = gc(), Ye = Bi(), We = Nt(), mt = nt ? Math.max(32, ie(32, 44, We)) : 20, zt = nt ? Math.max(16, ie(16, 20, We)) : 14, Wt = 8 + (((be == null ? void 0 : be.length) || 0) + (le ? 1 : 0)) * (Ye.box + 2), [gt, Zt] = ae({ top: 0, left: 0, maxH: 288, ready: !1 }), [On, Dn] = ae(0), Wn = Ce && E == null;
  qs({
    anchorRef: ue ?? Qe,
    panelRef: pt,
    open: ce && (!Wn || On > 0),
    maxHeight: A,
    anchorRectRef: Gt,
    onPosition: (x) => Zt({ top: x.top, left: x.left, maxH: x.maxH, ready: x.ready })
  }), it(() => {
    const x = (ue == null ? void 0 : ue.current) ?? Qe.current;
    !ce || !x || Dn(x.getBoundingClientRect().width);
  }, [ce, Se, ue]);
  const [gn, z] = ae(!1);
  de(() => {
    ce && z(!0);
  }, [ce]);
  const Ne = Ki({
    visible: ce,
    morph: Y,
    anchor: () => {
      var x;
      return ((x = (ue == null ? void 0 : ue.current) ?? Qe.current) == null ? void 0 : x.getBoundingClientRect()) ?? null;
    },
    ref: pt,
    cloneOnUnmount: !0,
    onClosed: () => z(!1)
  });
  de(() => {
    var L;
    if (!gn) return;
    const x = (L = pt.current) == null ? void 0 : L.querySelector("[data-search-scroller]");
    if (x)
      return Ys(x);
  }, [gn]);
  const Ae = (Q || []).map(
    (x) => typeof x.label == "function" ? x.label(le) : x.label
  ), Me = je(
    () => ky({
      items: t,
      groups: e,
      /* show-all mode: the query only moves the highlight, every option stays
         in the list (the old I/E + D/N autocomplete contract). */
      query: T ? "" : le,
      browseGroups: g || v || b,
      browseAll: w,
      expandedGroups: H,
      emptyActionLabels: Ae
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [t, e, le, T, g, v, b, w, H, Ae.join("\0")]
  ), Ue = je(
    () => (B || []).map((x, L) => ({
      kind: "action",
      label: typeof x.label == "function" ? x.label(le) : x.label,
      actionIndex: L,
      source: "leading"
    })),
    [B, le]
  ), lt = je(
    () => (fe || []).map((x, L) => ({
      kind: "action",
      label: typeof x.label == "function" ? x.label(le) : x.label,
      actionIndex: L,
      source: "footer"
    })),
    [fe, le]
  ), ft = Me.some((x) => x.kind === "empty"), Ge = Ue.length > 0 && !(te && ft), Xe = Ge ? Ue.length : 0, Rt = je(
    () => [...Ge ? Ue : [], ...Me, ...lt],
    [Ge, Ue, Me, lt]
  ), K = !!d || b && !le.trim(), $e = je(
    () => Rt.map((x, L) => ({ row: x, index: L })).filter((x) => !(x.row.kind === "empty" || x.row.kind === "item" && x.row.hidden || x.row.kind === "group" && !K)),
    [Rt, K]
  ), Ke = (b || v) && !le.trim(), st = ce && He >= 0 && $e.some((x) => x.index === He) ? `${ke}-opt-${He}` : void 0, Ze = !!R, tt = je(
    () => t.filter((x) => x.checkable !== !1).map((x) => x.id),
    [t]
  ), Ht = je(() => le.trim() ? Hu(t, e, le).hits.filter((x) => x.item.checkable !== !1).map((x) => x.item.id) : tt, [t, e, le, tt]), vt = je(() => new Set(Ht), [Ht]), en = je(() => {
    const x = new Set((R == null ? void 0 : R.disabledIds) ?? []);
    for (const L of t) L.disabled && x.add(L.id);
    return Array.from(x);
  }, [t, R == null ? void 0 : R.disabledIds]), Ve = lc({
    mode: (R == null ? void 0 : R.mode) ?? "draft",
    selectedIds: (R == null ? void 0 : R.selectedIds) ?? uc,
    itemIds: tt,
    visibleIds: Ht,
    max: R == null ? void 0 : R.max,
    disabledIds: en,
    indicator: R == null ? void 0 : R.indicator,
    onCommit: R == null ? void 0 : R.onCommit,
    onDraftChange: R == null ? void 0 : R.onDraftChange,
    onToggle: R == null ? void 0 : R.onToggle
  }), tr = M(Ve.reset);
  tr.current = Ve.reset;
  const ui = typeof (R == null ? void 0 : R.commitLabel) == "function" ? R.commitLabel(Ve.count) : (R == null ? void 0 : R.commitLabel) ?? `Select ${Ve.count}`, [sn, Gi] = ae(null), un = M(null), di = M(!0), Mn = M(G);
  Mn.current = G, de(() => (di.current = !0, () => {
    var x;
    di.current = !1, un.current && (un.current = null, (x = Mn.current) == null || x.call(Mn, !1));
  }), []);
  const fi = M(/* @__PURE__ */ new Map()), Xi = M(null), [hi, hn] = ae({}), [Fn, Zi] = ae(null), Pr = je(
    () => new Set((R == null ? void 0 : R.disabledIds) ?? []),
    [R == null ? void 0 : R.disabledIds]
  ), Vn = ne((x) => !!x.disabled || Ze && Pr.has(x.id), [Ze, Pr]), yn = ne((x) => {
    if (!x || x.kind !== "item" || x.hidden) return null;
    const L = x.hit.item;
    if (!yy(L) || Vn(L)) return null;
    const X = vy(L, F);
    return X ? { item: L, action: X } : null;
  }, [F, Vn]), nr = je(() => {
    if (!F || sn) return [];
    const x = [];
    return Me.forEach((L, X) => {
      const oe = yn(L);
      oe && x.push({ item: oe.item, rowIndex: Xe + X, action: oe.action });
    }), x;
  }, [F, sn, Me, Xe, yn]), pi = je(
    () => nt ? nr : nr.filter((x) => x.rowIndex === He),
    [nr, He]
  ), rr = ne(() => {
    const x = pt.current;
    if (!x) return;
    const L = x.getBoundingClientRect(), X = x.querySelector("[data-search-scroller]"), oe = (X == null ? void 0 : X.getBoundingClientRect()) ?? L;
    let ge = oe.top;
    for (const xt of x.querySelectorAll("[data-sticky-header]"))
      for (const Et of Array.from(xt.children)) {
        const jt = Et.getBoundingClientRect();
        jt.height > 0 && jt.top <= oe.top + 1 && jt.bottom > ge && jt.bottom < oe.bottom && (ge = Math.min(jt.bottom, oe.bottom));
      }
    const Pe = {
      top: Math.round(Math.max(0, ge - L.top)),
      right: Math.round(Math.max(0, L.right - oe.right)),
      bottom: Math.round(Math.max(0, L.bottom - oe.bottom)),
      left: Math.round(Math.max(0, oe.left - L.left))
    };
    Zi((xt) => JSON.stringify(xt) === JSON.stringify(Pe) ? xt : Pe);
    const bt = new Set(pi.map((xt) => xt.item.id)), ut = {};
    for (const xt of nr) {
      if (!bt.has(xt.item.id)) continue;
      const Et = x.querySelector(`[data-search-row="${xt.rowIndex}"]`);
      if (!Et) continue;
      const jt = Et.querySelector("[data-search-edit-slot]"), Vt = Et.getBoundingClientRect(), Jn = jt ? jt.getBoundingClientRect() : null, En = Jn ?? {
        top: Vt.top + (Vt.height - mt) / 2,
        bottom: Vt.top + (Vt.height + mt) / 2,
        left: Vt.right - mt - 4,
        width: mt,
        height: mt
      };
      En.bottom <= ge || En.top >= oe.bottom || (ut[xt.item.id] = {
        top: Math.round(En.top - L.top),
        left: Math.round(En.left - L.left),
        width: Math.round(Jn ? En.width : mt),
        height: Math.round(Jn ? En.height : mt)
      });
    }
    hn((xt) => JSON.stringify(xt) === JSON.stringify(ut) ? xt : ut);
  }, [nr, pi, mt]);
  it(() => {
    !ce || sn || !F || rr();
  }, [ce, sn, F, rr, Me, H, He, le, gt.ready, gt.left, gt.top, t, Ve.count]), de(() => {
    var ge, Pe;
    if (!ce || sn || !F) return;
    const x = (ge = pt.current) == null ? void 0 : ge.querySelector("[data-search-scroller]");
    if (!x) return;
    let L = 0;
    const X = () => {
      L || (L = requestAnimationFrame(() => {
        L = 0, rr();
      }));
    };
    x.addEventListener("scroll", X, { passive: !0 }), window.addEventListener("resize", X);
    let oe = null;
    if (typeof ResizeObserver < "u") {
      oe = new ResizeObserver(X), oe.observe(x);
      for (const bt of ((Pe = pt.current) == null ? void 0 : Pe.querySelectorAll("[data-search-group-items]")) ?? [])
        oe.observe(bt);
    }
    return () => {
      x.removeEventListener("scroll", X), window.removeEventListener("resize", X), oe == null || oe.disconnect(), L && cancelAnimationFrame(L);
    };
  }, [ce, sn, F, rr, H]);
  const gr = ne(() => {
    const x = (ue == null ? void 0 : ue.current) ?? Qe.current;
    if (!x) return null;
    const L = [];
    Ot.current && L.push(Ot.current), L.push(...Array.from(x.querySelectorAll("[data-search-input], input, textarea, [data-search-trigger]")));
    for (const X of L) {
      if (!X.isConnected || X.getAttribute("tabindex") === "-1" || X.closest('[inert], [hidden], [aria-hidden="true"]')) continue;
      const oe = X.ownerDocument.defaultView;
      if (oe) {
        const ge = oe.getComputedStyle(X);
        if (ge.display === "none" || ge.visibility === "hidden") continue;
      }
      return X;
    }
    return null;
  }, [ue]), Yn = ne(() => {
    var x;
    (x = gr()) == null || x.focus({ preventScroll: !0 });
  }, [gr]), P = ne((x) => {
    var bt;
    if (un.current) return;
    const L = Me.find((ut) => ut.kind === "item" && !ut.hidden && ut.hit.item.id === x), X = yn(L);
    if (!X) return;
    const { item: oe, action: ge } = X;
    un.current = x, Gi(x), (bt = Mn.current) == null || bt.call(Mn, !0);
    let Pe;
    try {
      Pe = Promise.resolve(ge.open());
    } catch {
      Pe = Promise.resolve("unavailable");
    }
    Pe.catch(() => "unavailable").then(() => {
      var Vt, Jn, En;
      if (!di.current) return;
      un.current = null, Gi(null), (Vt = Mn.current) == null || Vt.call(Mn, !1);
      const ut = ((Jn = (ue == null ? void 0 : ue.current) ?? Qe.current) == null ? void 0 : Jn.ownerDocument) ?? document, xt = ut.activeElement, Et = xt instanceof Element ? xt : null;
      (!Et || Et === ut.body || Et === ut.documentElement || !!((En = Et.closest) != null && En.call(Et, '[role="dialog"], [data-search-panel], [data-search-edit-layer]'))) && Yn();
    });
  }, [Me, yn, Yn, ue]), ee = ne((x) => {
    const L = fi.current.get(x);
    return !L || !L.isConnected ? !1 : (L.focus({ preventScroll: !0 }), !0);
  }, []), Te = ne(() => {
    Yn();
  }, [Yn]), Je = ne((x) => {
    if (U) {
      U(x);
      return;
    }
    const L = gr();
    if (L) {
      const X = Ci(L), oe = x ? X.prev[0] : X.next[0];
      oe ? oe.focus() : L.blur();
    }
  }, [U, gr]), Oe = ne((x = !0) => {
    var L;
    un.current || (se(!1), n === "expandable" && ((L = Ot.current) == null || L.blur(), ot(!1), x && requestAnimationFrame(() => {
      Bu(Qe.current) && Ku(Qe.current, kn.current);
    })), j || Ie(""), rt(0), pe(v ? qe : /* @__PURE__ */ new Set()), h == null || h());
  }, [n, h, Ie, v, qe, j, se]);
  de(() => {
    if (le.trim() || !v) {
      pe((x) => x.size ? /* @__PURE__ */ new Set() : x);
      return;
    }
    pe((x) => x.size === qe.size && [...qe].every((L) => x.has(L)) ? x : qe);
  }, [le, v, qe]);
  const at = M(!1), Mt = M(!1);
  it(() => {
    if (!ce) {
      at.current = !1, Mt.current = !1, Fe(!1), v || pe((ge) => ge.size ? /* @__PURE__ */ new Set() : ge);
      return;
    }
    if (at.current || !b || le.trim()) return;
    const x = S ? [S] : [...(R == null ? void 0 : R.selectedIds) ?? []], L = new Set(x), X = L.size ? e.filter((ge) => t.some((Pe) => Pe.group === ge.key && L.has(Pe.id))).map((ge) => ge.key) : [];
    if (X.length === 0) {
      at.current = !0;
      return;
    }
    const oe = y === "single" ? X.slice(0, 1) : X;
    if (!oe.every((ge) => H.has(ge))) {
      Mt.current = !0, Fe(!0), pe(new Set(oe));
      return;
    }
    if (ye && S) {
      const ge = Rt.findIndex((Pe) => Pe.kind === "item" && Pe.hit.item.id === S);
      ge >= 0 && rt(ge);
    }
    at.current = !0;
  }, [ce, b, le, e, t, S, R == null ? void 0 : R.selectedIds, y, H, Rt, ye, rt, v]);
  const ct = ne((x) => {
    pe((L) => {
      const X = new Set(L);
      return X.has(x) ? X.delete(x) : (y === "single" && X.clear(), X.add(x)), X;
    });
  }, [y]), _t = ne(() => {
    var L;
    if (ce) {
      (L = Ot.current) == null || L.focus();
      return;
    }
    if (tr.current(), n === "expandable" && !Se) {
      const X = Qe.current;
      if (X) {
        const oe = X.style.transition, ge = X.style.width;
        X.style.transition = "none", X.style.width = `${$}px`;
        const Pe = X.getBoundingClientRect();
        Gt.current = { left: Pe.left, top: Pe.top, width: Pe.width, height: Pe.height }, X.style.width = ge, X.offsetWidth, X.style.transition = oe, window.clearTimeout(Xt.current), Xt.current = window.setTimeout(() => {
          Gt.current = null;
        }, cn + 80);
      }
    }
    ot(!0), se(!0);
    const x = S ? Me.findIndex((X) => X.kind === "item" && X.hit.item.id === S) : -1;
    rt(x >= 0 ? Xe + x : ye ? Xe : -1);
  }, [ce, n, Se, $, Xe, Me, S, ye]);
  de(() => () => {
    window.clearTimeout(Xt.current), Gt.current = null;
  }, []), de(() => {
    ce || (Lt.current = null), Pt.current = null;
  }, [ce, le]), it(() => {
    var x;
    n !== "expandable" || !Se || !ce || !N || (x = Ot.current) == null || x.focus({ preventScroll: !0 });
  }, [n, Se, ce, N]);
  const vn = M(Oe);
  vn.current = Oe;
  const Sn = ce && !Ce && (n === "inline" || Se);
  de(() => {
    var oe;
    if (!Sn) return;
    const x = ((oe = Qe.current) == null ? void 0 : oe.ownerDocument) ?? document, L = x.defaultView;
    if (!L) return;
    const X = (ge) => {
      if (ge.key !== "Escape" || ge.defaultPrevented || un.current) return;
      const Pe = ge.target, bt = x.activeElement, ut = (Et) => {
        var jt, Vt;
        return !!Et && (Et instanceof Element || Et.nodeType === 1) && (((jt = Et.closest) == null ? void 0 : jt.call(Et, "[data-search-edit]")) || ((Vt = Xi.current) == null ? void 0 : Vt.contains(Et)));
      };
      if (ut(bt) || ut(Pe)) return;
      const xt = (Et) => {
        var jt, Vt;
        return !!Et && (((jt = Qe.current) == null ? void 0 : jt.contains(Et)) || ((Vt = pt.current) == null ? void 0 : Vt.contains(Et)));
      };
      !xt(bt) && !xt(Pe) || (ge.preventDefault(), ge.stopImmediatePropagation(), vn.current());
    };
    return L.addEventListener("keydown", X, !0), () => L.removeEventListener("keydown", X, !0);
  }, [Sn]), de(() => {
    var X;
    if (!ce) return;
    const x = ((X = Qe.current) == null ? void 0 : X.ownerDocument) ?? q;
    if (!x) return;
    const L = (oe) => {
      var Pe, bt, ut, xt;
      if (un.current) return;
      const ge = ((Pe = oe.composedPath) == null ? void 0 : Pe.call(oe)[0]) ?? oe.target;
      !ge || typeof ge.nodeType != "number" || (bt = Qe.current) != null && bt.contains(ge) || (ut = pt.current) != null && ut.contains(ge) || (xt = ue == null ? void 0 : ue.current) != null && xt.contains(ge) || Oe(!1);
    };
    return x.addEventListener("pointerdown", L, !0), () => x.removeEventListener("pointerdown", L, !0);
  }, [ce, Oe, q, ue]);
  const Bn = ne((x) => {
    var L;
    if (!un.current && !(x.kind === "item" && Vn(x.hit.item))) {
      if (x.kind === "item" ? Lt.current = x.hit.item.id : (x.kind === "group" || x.kind === "action") && (Lt.current = null), x.kind === "group") {
        if (Ze) {
          const X = (L = R == null ? void 0 : R.groupToken) == null ? void 0 : L.call(R, x.group.key);
          if (X) {
            Ve.canToggle(X) && Ve.toggle(X);
            return;
          }
          const oe = t.filter((ge) => ge.group === x.group.key && ge.checkable !== !1 && vt.has(ge.id) && !Ve.isDisabled(ge.id)).map((ge) => ge.id);
          oe.length && Ve.toggleGroup(oe);
          return;
        }
        d ? (d(x.group), m && Oe()) : K && ct(x.group.key);
        return;
      }
      if (x.kind === "item") {
        if (Ze) {
          if (Ve.canToggle(x.hit.item.id)) {
            const X = $e.findIndex((ge) => ge.row === x), oe = (ge) => {
              const Pe = $e[ge];
              return (Pe == null ? void 0 : Pe.row.kind) === "item" ? Pe.row.hit.item.id : null;
            };
            Pt.current = X < 0 ? null : { up: oe(X - 1), down: oe(X + 1) }, Ve.toggle(x.hit.item.id), rt(-1, "keyboard");
          }
          return;
        }
        f(x.hit.item), m && Oe();
        return;
      }
      if (x.kind === "action") {
        const X = x.source === "leading" ? B : x.source === "footer" ? fe : Q, oe = X == null ? void 0 : X[x.actionIndex];
        oe && oe.onClick(le), m && Oe();
      }
    }
  }, [Oe, m, Q, fe, K, Vn, t, B, R, Ze, $e, f, d, le, Ve, rt, ct, vt]), Un = (x) => {
    if ($e.length === 0) return;
    const L = Pt.current, X = x === 1 ? L == null ? void 0 : L.down : L == null ? void 0 : L.up;
    if (X != null) {
      const bt = $e.find(
        (ut) => ut.row.kind === "item" && ut.row.hit.item.id === X
      );
      if (bt) {
        Pt.current = null, rt(bt.index);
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
    const ge = $e.findIndex((bt) => bt.index === oe), Pe = ge < 0 ? 0 : (ge + x + $e.length) % $e.length;
    rt($e[Pe].index);
  };
  Bs(xe, () => ({
    moveHighlight: Un,
    activateHighlighted: () => {
      if (on.current) return !1;
      const x = He >= 0 ? Rt[He] : void 0;
      return x ? (Bn(x), rt(-1, "keyboard"), !0) : !1;
    },
    close: Oe,
    selectAll: () => {
      Ze && Ve.setAll(!0);
    },
    setSelection: (x) => {
      Ve.reset(x);
    },
    editHighlighted: () => {
      if (un.current) return !1;
      const x = yn(He >= 0 ? Rt[He] : void 0);
      return x ? (P(x.item.id), !0) : !1;
    },
    focusEditHighlighted: () => {
      const x = yn(He >= 0 ? Rt[He] : void 0);
      return x ? ee(x.item.id) : !1;
    },
    isEditing: () => !!un.current
  }), [Rt, He, Bn, Oe, yn, P, ee]);
  const Qi = (x) => {
    if (!un.current) {
      if (F && x.key === "F2" && ce) {
        if (tn(x)) return;
        x.preventDefault(), x.stopPropagation();
        const L = yn(He >= 0 ? Rt[He] : void 0);
        L && ee(L.item.id);
        return;
      }
      if (F && x.key === "Enter" && x.altKey && ce) {
        if (tn(x)) return;
        x.preventDefault(), x.stopPropagation();
        const L = yn(He >= 0 ? Rt[He] : void 0);
        L && P(L.item.id);
        return;
      }
      if (Ze && (x.metaKey || x.ctrlKey) && x.key.toLowerCase() === "a") {
        x.preventDefault(), x.stopPropagation(), Ve.setAll(!0);
        return;
      }
      if (x.key === "ArrowDown")
        x.preventDefault(), ce ? Un(1) : _t();
      else if (x.key === "ArrowUp")
        x.preventDefault(), Un(-1);
      else if ((x.key === "ArrowRight" || x.key === "ArrowLeft") && b && ce && !le.trim()) {
        const L = Rt[He];
        if ((L == null ? void 0 : L.kind) === "group") {
          const X = H.has(L.group.key);
          (x.key === "ArrowRight" || X) && (x.preventDefault(), ct(L.group.key));
        } else if ((L == null ? void 0 : L.kind) === "item" && x.key === "ArrowLeft" && L.hit.item.group) {
          x.preventDefault();
          const X = L.hit.item.group;
          H.has(X) && ct(X);
          const oe = Rt.findIndex((ge) => ge.kind === "group" && ge.group.key === X);
          oe >= 0 && rt(oe);
        }
      } else if (x.key === "Enter") {
        if (x.preventDefault(), tn(x)) return;
        const L = Rt[He] ?? Rt[0];
        L && Bn(L);
      } else x.key === "Escape" && (x.preventDefault(), Oe());
    }
  }, Sa = (x) => {
    un.current || n === "expandable" && !Se || (Ie(x), ce || se(!0));
  };
  de(() => {
    if (T) {
      const L = le.trim().toLowerCase();
      if (!L) {
        const oe = S ? Me.findIndex((ge) => ge.kind === "item" && ge.hit.item.id === S) : -1;
        rt(oe >= 0 ? Xe + oe : -1);
        return;
      }
      const X = Me.findIndex((oe) => oe.kind === "item" && oe.hit.item.label.toLowerCase().includes(L));
      rt(X >= 0 ? Xe + X : -1);
      return;
    }
    if (j) {
      const L = le.trim().toLowerCase();
      if (!!L && t.some((ge) => (
        // Multi pickers ignore the synthetic create row so a typed prefix
        // lights the first real record; single free-text fields keep the
        // create row as the exact "commit what I typed" match.
        (ge.tone !== "create" || !Ze) && (ge.id.toLowerCase() === L || ge.label.toLowerCase() === L)
      ))) {
        rt(-1);
        return;
      }
      const oe = Me.findIndex((ge) => ge.kind === "item" && ge.hit.item.tone !== "create");
      if (oe >= 0) {
        rt(Xe + oe);
        return;
      }
    }
    const x = Me.findIndex((L) => L.kind === "item");
    rt(x >= 0 ? Xe + x : Xe);
  }, [le]), de(() => {
    if (!ce || le.trim()) return;
    const x = S ? Me.findIndex((L) => L.kind === "item" && L.hit.item.id === S) : -1;
    rt(x >= 0 ? Xe + x : ye ? Xe : -1);
  }, [ce]), it(() => {
    ce && tr.current();
  }, [ce]);
  const Na = (x) => /* @__PURE__ */ I("span", { className: "absolute right-1 top-1/2 -translate-y-1/2 flex items-center gap-0.5", children: [
    be == null ? void 0 : be.map((L) => /* @__PURE__ */ p(
      "button",
      {
        type: "button",
        "aria-label": L.label,
        title: L.label,
        tabIndex: Se ? 0 : -1,
        onMouseDown: (X) => X.preventDefault(),
        onClick: () => {
          L.onClick(le, { close: Oe }), L.keepOpen || Oe();
        },
        style: { width: Ye.box, height: Ye.box },
        className: "flex items-center justify-center rounded text-zinc-400 hover:text-zinc-700",
        "data-search-field-action": L.key,
        children: /* @__PURE__ */ p(
          "span",
          {
            style: { width: Ye.icon, height: Ye.icon },
            className: "flex items-center justify-center [&>svg]:w-full [&>svg]:h-full",
            children: L.icon
          }
        )
      },
      L.key
    )),
    le && /* @__PURE__ */ p(
      "button",
      {
        type: "button",
        "aria-label": "Clear search",
        tabIndex: Se ? 0 : -1,
        onMouseDown: (L) => L.preventDefault(),
        onClick: x,
        style: { width: Ye.box, height: Ye.box },
        className: "ui-icon-btn flex items-center justify-center rounded",
        children: /* @__PURE__ */ p($r, { size: Ye.icon })
      }
    )
  ] }), Ca = i === void 0 ? /* @__PURE__ */ p(Ni, { className: "w-3.5 h-3.5" }) : i, Ma = o === void 0 ? Ca : o, eo = Ma ? /* @__PURE__ */ p(
    "span",
    {
      "data-search-field-icon": !0,
      className: "ui-icon absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none flex items-center justify-center [&>svg]:w-full [&>svg]:h-full",
      style: { width: Ye.icon, height: Ye.icon },
      children: Ma
    }
  ) : null, cd = /* @__PURE__ */ I("div", { className: "relative w-full", children: [
    eo,
    /* @__PURE__ */ p(
      "input",
      {
        ref: Ot,
        value: le,
        "data-search-input": !0,
        role: "combobox",
        "aria-expanded": ce && !sn,
        "aria-controls": `${ke}-listbox`,
        "aria-activedescendant": sn ? void 0 : st,
        "aria-autocomplete": "list",
        "aria-keyshortcuts": F ? "Alt+Enter F2" : void 0,
        onChange: (x) => Sa(x.target.value),
        onFocus: () => {
          g && _t();
        },
        onClick: () => {
          g && _t();
        },
        onKeyDown: Qi,
        placeholder: l,
        style: { paddingRight: Wt },
        className: `${Zn("sm")} w-full ${eo ? "pl-8" : ""}`
      }
    ),
    Na(() => {
      Ie(""), ce || _t();
    })
  ] }), ud = /* @__PURE__ */ I("div", { className: "absolute inset-0", children: [
    eo,
    /* @__PURE__ */ p(
      "input",
      {
        ref: Ot,
        value: le,
        "data-search-input": !0,
        role: "combobox",
        "aria-expanded": ce && !sn,
        "aria-controls": `${ke}-listbox`,
        "aria-activedescendant": sn ? void 0 : st,
        "aria-autocomplete": "list",
        "aria-keyshortcuts": F ? "Alt+Enter F2" : void 0,
        onChange: (x) => Sa(x.target.value),
        onFocus: () => {
          g && Se && _t();
        },
        onClick: () => {
          g && Se && _t();
        },
        onKeyDown: Qi,
        placeholder: l,
        tabIndex: Se ? 0 : -1,
        style: { paddingRight: Wt },
        className: `${Zn("sm")} h-full w-full ${eo ? "pl-8" : ""}`
      }
    ),
    Na(() => {
      Ie(""), !ce && Se && _t();
    })
  ] });
  de(() => {
    if (!ce || on.current) return;
    const x = pt.current;
    er(
      x == null ? void 0 : x.querySelector(`[data-search-row="${He}"]`),
      "nearest",
      (x == null ? void 0 : x.querySelector("[data-search-scroller]")) ?? null
    );
  }, [ce, He]);
  const Zo = M(Me);
  Zo.current = Me;
  const Ea = M(S);
  Ea.current = S;
  const Ta = M(R == null ? void 0 : R.selectedIds);
  Ta.current = R == null ? void 0 : R.selectedIds, it(() => {
    if (!ce || !Mt.current || !_e) return;
    const x = pt.current;
    if (!x) return;
    const L = S ? [S] : [...(R == null ? void 0 : R.selectedIds) ?? []];
    if (!L.length) {
      Mt.current = !1;
      return;
    }
    const X = new Set(L), oe = Me.findIndex((Pe) => Pe.kind === "item" && X.has(Pe.hit.item.id));
    if (oe < 0) {
      Mt.current = !1;
      return;
    }
    const ge = x.querySelector(`[data-search-row="${Xe + oe}"]`);
    ge && (er(ge, "center", x.querySelector("[data-search-scroller]") ?? null), Mt.current = !1);
  }, [ce, H, Me, S, R == null ? void 0 : R.selectedIds, _e, Xe]), it(() => {
    _e && Fe(!1);
  }, [_e]);
  const Aa = sc({
    open: ce,
    block: "center",
    ready: gt.ready,
    scroller: () => {
      var x;
      return ((x = pt.current) == null ? void 0 : x.querySelector("[data-search-scroller]")) ?? null;
    },
    row: () => {
      var X;
      let x = -1;
      const L = Ea.current;
      if (L)
        x = Zo.current.findIndex((oe) => oe.kind === "item" && oe.hit.item.id === L);
      else {
        const oe = Ta.current;
        if (oe && oe.length) {
          const ge = new Set(oe);
          x = Zo.current.findIndex((Pe) => Pe.kind === "item" && ge.has(Pe.hit.item.id));
        }
      }
      return x < 0 ? null : ((X = pt.current) == null ? void 0 : X.querySelector(`[data-search-row="${x}"]`)) ?? null;
    }
  }), Qo = (x, L, X = !1) => {
    const oe = He === L, ge = !Ze && S !== void 0 && x.hit.item.id === S, Pe = Ze ? Ve.isSelected(x.hit.item.id) : ge, bt = Vn(x.hit.item), ut = Ze && !Ve.canToggle(x.hit.item.id), xt = x.hit.item.tone === "create" ? D === "light" ? { background: oe ? "#d1fae5" : "#ecfdf5", color: oe ? "#065f46" : "#047857" } : { background: oe ? "rgba(6, 95, 70, 0.7)" : "rgba(6, 78, 59, 0.4)", color: oe ? "#d1fae5" : "#6ee7b7" } : void 0, jt = !!F && x.hit.item.tone !== "create" && x.hit.item.checkable !== !1 && !bt ? /* @__PURE__ */ p(
      "span",
      {
        "data-search-edit-slot": !0,
        "aria-hidden": "true",
        className: "pointer-events-none inline-flex shrink-0",
        style: { width: mt, height: mt }
      }
    ) : void 0;
    return /* @__PURE__ */ I(
      "button",
      {
        type: "button",
        role: "option",
        id: `${ke}-opt-${L}`,
        "aria-selected": Pe,
        "aria-disabled": bt || ut ? !0 : void 0,
        tabIndex: -1,
        "data-search-item": x.hit.item.id,
        "data-search-row": L,
        "data-search-create": x.hit.item.tone === "create" ? "" : void 0,
        onMouseDown: (Vt) => Vt.preventDefault(),
        onPointerMove: (Vt) => Kt(L, Vt),
        onClick: () => Bn(x),
        style: { ...et, ...X ? dt : null, ...x.hit.item.rowStyle, ...xt },
        className: `w-full text-left rounded flex items-center gap-2 outline-none cursor-pointer select-none ${Ee.itemDefault} ${x.hit.item.rowClassName ?? ""} ${ge ? "ui-item-selected" : ""} ${oe ? "ui-item-highlighted" : ""} ${bt ? "opacity-30 pointer-events-none" : ut ? "opacity-50" : ""}`,
        children: [
          Ze && x.hit.item.checkable !== !1 && /* @__PURE__ */ p(Ro, { checked: Pe, disabled: bt || ut, indicator: R == null ? void 0 : R.indicator }),
          Re ? /* @__PURE__ */ I(At, { children: [
            /* @__PURE__ */ p("span", { className: "flex min-w-0 flex-1 items-center gap-2", children: Re(x.hit.item, { checked: Pe, disabled: bt }) }),
            jt
          ] }) : /* @__PURE__ */ I(At, { children: [
            x.hit.item.icon && /* @__PURE__ */ p("span", { className: `${Ee.icon} shrink-0`, children: x.hit.item.icon }),
            /* @__PURE__ */ p("span", { className: "flex-1 truncate", children: x.hit.item.label }),
            jt,
            (x.hit.detail || x.hit.item.detail) && /* @__PURE__ */ p("span", { className: "shrink-0 max-w-[55%] truncate text-[10px] text-zinc-400", children: x.hit.detail || x.hit.item.detail }),
            ge && /* @__PURE__ */ p(pr, { className: "ui-icon w-3.5 h-3.5 shrink-0", "aria-hidden": !0 })
          ] })
        ]
      },
      `item:${x.hit.item.id}`
    );
  }, dd = (x, L) => {
    var Ia;
    const X = H.has(x.group.key), oe = b && !le.trim(), ge = K, Pe = ge && He === L, bt = Ze ? t.filter((It) => It.group === x.group.key && vt.has(It.id) && It.checkable !== !1) : [], ut = bt.filter((It) => !Ve.isDisabled(It.id)).map((It) => It.id), xt = Ze ? (Ia = R == null ? void 0 : R.groupToken) == null ? void 0 : Ia.call(R, x.group.key) : void 0, Et = !!xt && Ve.isSelected(xt), jt = Et ? "all" : ut.length > 0 ? Ve.groupState(ut) : "none", Vt = Et ? bt.length : bt.reduce((It, hd) => It + (Ve.isSelected(hd.id) ? 1 : 0), 0), Jn = Ze && /* @__PURE__ */ p(
      "button",
      {
        type: "button",
        tabIndex: -1,
        "aria-label": `Select all ${x.group.label}`,
        onMouseDown: (It) => It.preventDefault(),
        onClick: (It) => {
          It.stopPropagation(), xt ? Ve.toggle(xt) : ut.length && Ve.toggleGroup(ut);
        },
        className: `shrink-0 flex items-center justify-center rounded ${xt || ut.length ? "cursor-pointer" : "cursor-not-allowed"}`,
        children: /* @__PURE__ */ p(
          Ro,
          {
            checked: jt === "all",
            indeterminate: jt === "some",
            disabled: !xt && ut.length === 0,
            indicator: R == null ? void 0 : R.indicator
          }
        )
      }
    ), En = Ze ? /* @__PURE__ */ I("span", { className: `shrink-0 tabular-nums text-[10px] ${ge ? "text-[color:var(--ui-text-faint)]" : "opacity-70"}`, children: [
      Vt,
      "/",
      bt.length
    ] }) : x.group.count !== void 0 && /* @__PURE__ */ p("span", { className: `shrink-0 tabular-nums ${ge ? "text-[10px] text-[color:var(--ui-text-faint)]" : "opacity-70"}`, children: x.group.count });
    return ge ? /* @__PURE__ */ p("div", { "data-sticky-header": !0, children: /* @__PURE__ */ I(
      "div",
      {
        role: "option",
        id: `${ke}-opt-${L}`,
        "aria-selected": !1,
        "aria-expanded": oe ? X : void 0,
        "data-search-group": x.group.key,
        "data-search-row": L,
        onMouseDown: (It) => It.preventDefault(),
        onPointerMove: (It) => Kt(L, It),
        onClick: () => {
          oe && ct(x.group.key);
        },
        style: et,
        className: `w-full rounded flex items-center gap-1 outline-none select-none font-medium ${Ee.itemDefault} ${Pe ? "ui-item-highlighted" : ""}`,
        children: [
          Jn,
          /* @__PURE__ */ I(
            "button",
            {
              type: "button",
              tabIndex: -1,
              onMouseDown: (It) => It.preventDefault(),
              onClick: (It) => {
                It.stopPropagation(), Bn(x);
              },
              className: "flex w-auto min-w-0 max-w-full cursor-pointer items-center gap-2 text-left",
              children: [
                x.group.icon && /* @__PURE__ */ p("span", { className: `${Ee.icon} shrink-0`, children: x.group.icon }),
                /* @__PURE__ */ p("span", { className: "truncate", children: x.group.label })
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
              "aria-label": `${X ? "Collapse" : "Expand"} ${x.group.label}`,
              "aria-expanded": X,
              onMouseDown: (It) => It.preventDefault(),
              onClick: (It) => {
                It.stopPropagation(), ct(x.group.key);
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
    ) }, `group:${x.group.key}`) : /* @__PURE__ */ p("div", { "data-sticky-header": !0, children: /* @__PURE__ */ I(
      "div",
      {
        role: "presentation",
        "data-search-group": x.group.key,
        "data-search-row": L,
        style: Ct,
        className: "w-full flex items-center gap-2 select-none font-semibold uppercase tracking-wider ui-label",
        children: [
          Jn,
          x.group.icon && /* @__PURE__ */ p("span", { className: `${Ee.icon} shrink-0`, children: x.group.icon }),
          /* @__PURE__ */ p("span", { className: "flex-1 truncate", children: x.group.label }),
          En
        ]
      }
    ) }, `group:${x.group.key}`);
  }, es = (x, L) => {
    var ge;
    const X = He === L, oe = x.source === "leading" ? B : x.source === "footer" ? fe : Q;
    return /* @__PURE__ */ I(
      "button",
      {
        type: "button",
        role: "option",
        id: `${ke}-opt-${L}`,
        "aria-selected": !1,
        tabIndex: -1,
        "data-search-action": x.source || "empty",
        "data-search-row": L,
        onMouseDown: (Pe) => Pe.preventDefault(),
        onPointerMove: (Pe) => Kt(L, Pe),
        onClick: () => Bn(x),
        style: et,
        className: `w-full text-left rounded flex items-center gap-2 outline-none cursor-pointer select-none ${Ee.itemDefault} ${X ? "ui-item-highlighted" : ""}`,
        children: [
          /* @__PURE__ */ p("span", { className: `${Ee.icon} shrink-0`, children: ((ge = oe == null ? void 0 : oe[x.actionIndex]) == null ? void 0 : ge.icon) || /* @__PURE__ */ p(_o, { className: "w-3.5 h-3.5" }) }),
          /* @__PURE__ */ p("span", { className: "flex-1 truncate", children: x.label })
        ]
      },
      `${x.source || "empty"}:${x.actionIndex}`
    );
  }, fd = () => /* @__PURE__ */ p("div", { className: "px-3 py-3 text-center", "data-search-empty": !0, children: _ ? _({ query: le, close: Oe }) : /* @__PURE__ */ I(At, { children: [
    /* @__PURE__ */ p("div", { className: "mx-auto mb-1.5 flex h-7 w-7 items-center justify-center rounded-full bg-zinc-100 text-zinc-400", children: /* @__PURE__ */ p(Ni, { className: "w-3.5 h-3.5" }) }),
    /* @__PURE__ */ p("div", { className: "text-xs font-medium text-zinc-500", children: V || `No matches for “${le.trim()}”` }),
    /* @__PURE__ */ p("div", { className: "mt-0.5 text-[10px] text-zinc-400", children: W || "Try a name, phone number, board ID or category." })
  ] }) }, "__empty"), to = [];
  for (let x = 0; x < Me.length; x++) {
    const L = Me[x];
    if (L.kind === "group") {
      const X = [];
      let oe = x + 1;
      for (; oe < Me.length && Me[oe].kind === "item" && Me[oe].hit.item.group === L.group.key; )
        X.push({ row: Me[oe], index: oe }), oe++;
      to.push({ group: L, index: x, items: X }), x = oe - 1;
    } else L.kind === "item" ? to.push({ row: L, index: x }) : to.push({ row: L, index: x });
  }
  const Ra = F && !sn && nr.length > 0, ts = ce || gn ? Pi(
    /* @__PURE__ */ I(
      "div",
      {
        ref: Ne,
        id: `${ke}-panel`,
        "data-search-panel": !0,
        "data-theme": D,
        "data-search-editing": sn ? "" : void 0,
        "aria-hidden": sn ? !0 : void 0,
        inert: sn ? !0 : void 0,
        onPointerEnter: Aa.engage,
        onPointerDown: (x) => {
          x.stopPropagation(), Aa.engage();
        },
        onMouseDown: (x) => x.stopPropagation(),
        onClick: (x) => x.stopPropagation(),
        onTransitionEnd: (x) => {
          x.target instanceof Element && x.target.matches("[data-search-group-items]") && rr();
        },
        onPointerLeave: () => {
          on.current && rt(-1, "pointer");
        },
        className: "click-outside-ignore ui-menu rounded-lg shadow-xl z-[200] p-1 flex flex-col select-none min-w-0 overflow-hidden pointer-events-auto",
        style: {
          position: "fixed",
          left: gt.left,
          top: gt.top,
          width: E ?? (n === "expandable" ? $ : On || void 0),
          minWidth: k,
          maxHeight: gt.maxH,
          visibility: gt.ready && !sn ? "visible" : "hidden"
        },
        children: [
          /* @__PURE__ */ I(
            "div",
            {
              id: `${ke}-listbox`,
              role: "listbox",
              "aria-label": l,
              "aria-multiselectable": Ze ? !0 : void 0,
              className: "flex min-h-0 flex-1 flex-col overflow-hidden",
              children: [
                Ge && /* @__PURE__ */ I("div", { className: "shrink-0 pb-1", children: [
                  Ue.map((x, L) => es(x, L)),
                  Me.length > 0 && /* @__PURE__ */ p("div", { className: Ee.separator })
                ] }),
                /* @__PURE__ */ I("div", { "data-search-scroller": !0, className: "overflow-y-auto scrollbar-custom flex flex-col min-h-0", children: [
                  Me.length === 0 && /* @__PURE__ */ p("div", { className: "px-3 py-3 text-xs text-zinc-400", "data-search-empty": !0, children: _ ? _({ query: le, close: Oe }) : /* @__PURE__ */ p(At, { children: "Type to search…" }) }),
                  to.map((x) => {
                    if (x.group) {
                      const oe = H.has(x.group.group.key), ge = x.items || [];
                      return /* @__PURE__ */ I(Tt.Fragment, { children: [
                        dd(x.group, Xe + x.index),
                        Ke && /* @__PURE__ */ p(
                          "div",
                          {
                            "data-search-group-items": x.group.group.key,
                            "aria-hidden": !oe,
                            className: "motion-reduce:transition-none",
                            style: {
                              display: "grid",
                              gridTemplateRows: oe ? "1fr" : "0fr",
                              opacity: oe ? 1 : 0,
                              transition: _e ? "none" : "grid-template-rows 220ms cubic-bezier(0.32, 0.72, 0, 1), opacity 150ms ease"
                            },
                            children: /* @__PURE__ */ p("div", { className: "overflow-hidden flex flex-col", children: ge.map((Pe) => Qo(Pe.row, Xe + Pe.index, !0)) })
                          }
                        ),
                        !Ke && ge.map((Pe) => Qo(Pe.row, Xe + Pe.index, !0))
                      ] }, `group:${x.group.group.key}`);
                    }
                    const L = x.row, X = Xe + x.index;
                    return L.kind === "empty" ? fd() : L.kind === "action" ? es(L, X) : L.kind === "item" ? Qo(L, X) : null;
                  })
                ] }),
                lt.length > 0 && /* @__PURE__ */ I("div", { className: "shrink-0", children: [
                  /* @__PURE__ */ p("div", { className: Ee.separator }),
                  lt.map((x, L) => es(x, Xe + Me.length + L))
                ] }),
                Ze && (R == null ? void 0 : R.footer) !== !1 && /* @__PURE__ */ p(
                  hc,
                  {
                    count: Ve.count,
                    max: R == null ? void 0 : R.max,
                    hiddenCount: (R == null ? void 0 : R.hiddenNote) === !1 ? 0 : Ve.hiddenCount,
                    clear: (R == null ? void 0 : R.clear) !== !1,
                    theme: D,
                    onClear: Ve.clear,
                    hero: (R == null ? void 0 : R.mode) === "live" ? void 0 : {
                      label: ui,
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
          Ra && /* @__PURE__ */ p(
            "div",
            {
              "data-search-edit-hint": !0,
              className: "shrink-0 border-t border-[color:var(--ui-border)] px-2 pt-1 pb-0.5 text-[10px] text-[color:var(--ui-text-muted)]",
              children: "Alt+Enter edit · F2 actions"
            }
          ),
          Ra && /* @__PURE__ */ p(
            "div",
            {
              ref: Xi,
              "data-search-edit-layer": !0,
              className: "pointer-events-none absolute inset-0 z-10",
              style: Fn ? { clipPath: `inset(${Fn.top}px ${Fn.right}px ${Fn.bottom}px ${Fn.left}px)` } : void 0,
              children: pi.map(({ item: x, action: L }) => {
                const X = hi[x.id];
                return X ? /* @__PURE__ */ p(
                  Sy,
                  {
                    itemId: x.id,
                    label: L.label,
                    box: mt,
                    iconSize: zt,
                    tabIndex: nt ? 0 : -1,
                    buttonRef: (oe) => {
                      oe ? fi.current.set(x.id, oe) : fi.current.delete(x.id);
                    },
                    style: { position: "absolute", top: X.top, left: X.left, width: Math.max(X.width, mt), height: Math.max(X.height, mt) },
                    onActivate: () => P(x.id),
                    onEscape: Te,
                    onTab: Je
                  },
                  x.id
                ) : null;
              })
            }
          )
        ]
      }
    ),
    Z ?? J ?? (q == null ? void 0 : q.body) ?? document.body
  ) : null;
  return Ce ? /* @__PURE__ */ I(At, { children: [
    /* @__PURE__ */ p("div", { ref: Qe, "data-search-menu": !0, "data-mode": "hidden", className: "hidden", "aria-hidden": !0 }),
    ts
  ] }) : n === "inline" ? /* @__PURE__ */ I("div", { ref: Qe, "data-search-menu": !0, "data-mode": n, className: "relative inline-flex", style: { width: "100%" }, children: [
    cd,
    ts
  ] }) : /* @__PURE__ */ p(
    ga,
    {
      expanded: Se,
      collapsedWidth: C,
      expandedWidth: $,
      rootRef: Qe,
      "data-search-menu": !0,
      "data-mode": n,
      trigger: ve ? ve({ open: ce, expanded: Se, toggle: _t }) : /* @__PURE__ */ p(
        qt,
        {
          ref: kn,
          type: "button",
          variant: s,
          size: "minimal",
          theme: D === "dark" ? "dark" : "light",
          icon: Ca,
          onClick: _t,
          className: `w-full justify-start ${Se ? "pointer-events-none" : ""} ${a ?? ""}`,
          tabIndex: Se ? -1 : 0,
          "data-search-trigger": !0,
          children: /* @__PURE__ */ p("span", { className: "min-w-0 truncate", children: r })
        }
      ),
      field: /* @__PURE__ */ I(At, { children: [
        ud,
        ts
      ] })
    }
  );
}
function dr(t, e = "id") {
  return e === "label" ? t.label : t.id;
}
function ju(t, e, n = "id") {
  const r = e.find((i) => dr(i, n) === t);
  return (r == null ? void 0 : r.label) || t;
}
function Ny(t) {
  return t.split(",").map((e) => e.trim()).filter(Boolean);
}
function Ls(t) {
  const e = t.split(",");
  return (e[e.length - 1] || "").trim();
}
function wr(t, e, n = "id") {
  const r = t.trim();
  if (!r) return "";
  const i = e.find((a) => dr(a, n) === r);
  if (i) return dr(i, n);
  const o = r.toLowerCase(), s = e.find((a) => a.label.toLowerCase() === o);
  return s ? dr(s, n) : r;
}
function bl(t, e, n = "id") {
  const r = /* @__PURE__ */ new Set(), i = [];
  for (const o of Ny(t)) {
    const s = wr(o, e, n);
    !s || r.has(s) || (r.add(s), i.push(s));
  }
  return i;
}
function Cy(t, e, n, r, i) {
  if (i) return bl(t, e, n);
  const o = new Set(e.map((a) => dr(a, n))), s = bl(t, e, n).filter((a) => o.has(a));
  return s.length === 0 && t.trim() !== "" ? [...r] : s;
}
function My(t, e, n = "id") {
  const r = t.split(",").map((a) => a.trim()).filter(Boolean), i = t.trimEnd().endsWith(",") ? r : r.slice(0, -1), o = /* @__PURE__ */ new Set(), s = [];
  for (const a of i) {
    const l = wr(a, e, n);
    !l || o.has(l) || (o.add(l), s.push(l));
  }
  return s;
}
function Ey(t, e, n, r) {
  const i = e.split(",").map((d) => d.trim());
  if (i.filter(Boolean).length !== n.length)
    return { keys: [], query: Ls(t), usable: !1 };
  const s = t.split(",").map((d) => d.trim()), a = t.trimEnd().endsWith(",");
  let l = -1;
  for (let d = 0; d < s.length; d += 1)
    s[d] && (l = d);
  const c = [], u = /* @__PURE__ */ new Set();
  let f = "";
  for (let d = 0; d < s.length; d += 1) {
    const h = s[d];
    if (!h) continue;
    const m = d === l && !a, g = d < i.length && i[d] === h && d < n.length;
    if (m && !g) {
      f = h;
      continue;
    }
    const b = g ? n[d] : r(h);
    b && !u.has(b) && (u.add(b), c.push(b));
  }
  return { keys: c, query: f, usable: !0 };
}
function Ty(t, e, n = "id") {
  const r = t.trim();
  if (!r) return !0;
  const i = r.toLowerCase();
  return e.some((o) => dr(o, n).toLowerCase() === i || o.label.toLowerCase() === i);
}
function Ay(t, e, n = "id") {
  const r = new Set(e.map((i) => dr(i, n)));
  return t.filter((i) => !r.has(i));
}
function xl(t, e, n, r, i) {
  return i ? i([...t], [...e]) : r === "count" ? t.length ? `${t.length} selected` : "" : r === "chips" ? "" : t.map((o) => ju(o, e, n)).join(", ");
}
const Ry = () => {
};
function sx({
  values: t,
  onChange: e,
  items: n,
  groups: r = [],
  resolveBy: i = "id",
  mode: o = "multiple",
  appearance: s = "inline",
  display: a = "names",
  formatDisplay: l,
  formatEditing: c,
  renderTrigger: u,
  renderItem: f,
  editRecord: d,
  badge: h,
  trailing: m,
  anchoredKeys: g,
  anchoredLabel: b = "Element link anchor",
  placeholder: v = "Select…",
  readOnly: y = !1,
  inputReadOnly: w = !1,
  disabled: S = !1,
  autoFocus: N = !1,
  defaultOpen: C = !1,
  selectAllOnOpen: $ = !0,
  uppercase: E = !1,
  allowFreeText: k = !0,
  theme: T,
  className: A = "",
  style: D,
  panelWidth: Y,
  panelMinWidth: V,
  initialQuery: W,
  keepAllRows: _ = !1,
  maxMenuHeight: Q,
  portalTarget: B,
  autoGrow: te = !1,
  skipComma: fe = !1,
  collapsedWidth: be = 140,
  expandedWidth: R = 280,
  createLabel: Le,
  onCreateItem: Be,
  onExit: Ce,
  onEscape: ue,
  onTabExit: Z,
  loadItems: ve,
  emptyTitle: Re,
  emptyHint: F,
  sortItems: G,
  max: U,
  disabledIds: ye,
  indicator: xe,
  browse: ze,
  groupToken: ke
}) {
  const O = rn(), we = T ?? (O == null ? void 0 : O.mode) ?? "light", le = Nt(), Ie = ne((P) => dr(P, i), [i]), j = je(() => n.map(Ie), [n, Ie]), re = je(() => new Map(n.map((P) => [Ie(P), P])), [n, Ie]), he = ne((P) => ju(P, n, i), [n, i]), ce = je(() => new Set([...g ?? []].map((P) => P.toLowerCase())), [g]), [se, Se] = ae(!1), [ot, ht] = ae(""), [qe, H] = ae(() => W ?? ""), [pe, _e] = ae(qe), [Fe, He] = ae(() => [...t]), [Jt, wt] = ae(null), [on, Lt] = ae(!1), Pt = M(null), rt = M(null), Kt = M(null), Qe = M(null), Ot = ne((P) => {
    if (Pt.current = P, !te) return;
    const ee = P == null ? void 0 : P.closest(".gdg-pad");
    if (Qe.current = ee ?? (P == null ? void 0 : P.closest("[data-picker-field]")) ?? null, ee && P) {
      const Te = ee.getBoundingClientRect().left, Je = P.getBoundingClientRect().left - Te;
      P.style.maxWidth = `min(400px, calc(100vw - ${Te + 2 * Je + 8}px))`;
    }
  }, [te]), kn = M(null), pt = M(null), Gt = M(t.join("\0")), Xt = M(!1), q = M(/* @__PURE__ */ new Set()), J = M(!1), Ee = M(!1), et = M(!1), dt = M(!1), Ct = M(0), Ye = M(""), We = M([...t]), mt = t.join("\0"), zt = M(!1), Qt = M(null), Wt = M(null), gt = M(null), Zt = M(""), [On, Dn] = ae(0), [Wn, gn] = ae(!1), z = M(n);
  z.current = n;
  const Ne = M(pe);
  Ne.current = pe;
  const Ae = !!d && i === "id", Me = je(() => /* @__PURE__ */ new Set([
    ...ye ?? [],
    ...n.filter((P) => P.disabled).map((P) => Ie(P))
  ]), [ye, n, Ie]), Ue = ne((P, ee) => {
    const Te = new Set(ee), Je = [], Oe = /* @__PURE__ */ new Set();
    for (const ct of P)
      !ct || Oe.has(ct) || (Oe.add(ct), Je.push(ct));
    let at = U === void 0 ? 1 / 0 : Math.max(0, U - Je.filter((ct) => Te.has(ct)).length);
    const Mt = [];
    for (const ct of Je) {
      if (Te.has(ct)) {
        Mt.push(ct);
        continue;
      }
      Me.has(ct) || at <= 0 || (at -= 1, Mt.push(ct));
    }
    return Mt;
  }, [U, Me]), lt = ne((P) => P ? t.includes(P) ? !0 : !(Me.has(P) || U !== void 0 && t.length >= U) : !1, [t, Me, U]), ft = je(
    () => xl(t, n, i, a, l),
    [t, n, i, a, l]
  ), Ge = ne((P) => {
    if (c) return c([...P], n);
    if (o === "single") return P[0] ? he(P[0]) : "";
    const ee = P.map(he).join(", ");
    return fe ? ee : P.length ? `${ee}, ` : "";
  }, [c, n, o, he, fe]), Xe = ne((P) => {
    if (P) {
      zt.current = !0;
      const ee = Ye.current;
      let Te = "";
      if (o === "multiple") {
        if (Wt.current === ee && gt.current)
          Te = Zt.current.trim();
        else if (ee.trim() && !ee.trimEnd().endsWith(",")) {
          const Oe = Ls(ee), at = wr(Oe, z.current, i);
          We.current.includes(at) || (Te = Oe);
        }
      }
      const Je = o === "single" && We.current[0] ? Ge([We.current[0]]) : null;
      Qt.current = {
        liveQuery: Te,
        previousText: ee,
        previousSingleDisplay: Je,
        previousSingleQuery: o === "single" ? Ne.current : ""
      };
    } else
      zt.current = !1, gn(!1), Dn((ee) => ee + 1);
    P && gn(!0);
  }, [o, i, Ge]), Rt = je(
    () => n.map((P) => `${Ie(P)}${P.label}`).join("\0"),
    [n, Ie]
  );
  de(() => {
    const P = Qt.current;
    if (!(!P || zt.current || !se))
      if (o === "multiple") {
        const ee = bn(We.current, j), Te = ee.length ? Ge(ee) : "", Je = by(Te, P.liveQuery, fe);
        Je !== Ye.current && (Ye.current = Je, ht(Je)), Je === Ye.current && (Wt.current = Je, gt.current = ee, Zt.current = P.liveQuery), Je !== P.previousText && (Qt.current = null);
      } else {
        const ee = We.current[0];
        if (!ee || P.previousSingleDisplay === null) return;
        const Te = Ge([ee]);
        Ye.current === P.previousSingleDisplay && (Te !== Ye.current && (Ye.current = Te, ht(Te), P.previousSingleQuery.trim() && _e(Te), Qt.current = null), Wt.current = Te, gt.current = [ee], Zt.current = "");
      }
  }, [Rt, On, se, o, j, Ge, fe]), de(() => {
    se || (He([...t]), We.current = [...t], Gt.current = mt);
  }, [mt, se]);
  const K = ne(() => {
    if (se || y || S) return;
    Xt.current = !1, Qt.current = null, J.current = !0;
    const P = Ge(t);
    Ye.current = P, We.current = [...t], He([...t]), ht(P), Wt.current = P, gt.current = [...t], Zt.current = "", _e(qe), H(""), Se(!0);
  }, [se, y, S, t, Ge, qe]);
  it(() => {
    if (!se) return;
    const P = Pt.current ?? rt.current;
    P && (P.focus(), (P instanceof HTMLInputElement || P instanceof HTMLTextAreaElement) && (o === "single" && $ ? P.setSelectionRange(0, P.value.length) : P.setSelectionRange(P.value.length, P.value.length)));
  }, [se]), it(() => {
    if (!dt.current) return;
    dt.current = !1;
    const P = Pt.current;
    P && (P.focus(), P.setSelectionRange(P.value.length, P.value.length));
  }, [ot]), it(() => {
    if (se) {
      et.current = !1;
      return;
    }
    et.current && (et.current = !1, s === "morph" && Bu(Kt.current) && Ku(Kt.current, rt.current));
  }, [se, s]), de(() => {
    (C || N) && K();
  }, []);
  const $e = o === "single" ? pe : Ls(ot), Ke = ve ? Jt ?? [] : n, st = je(
    () => G ? G(Ke, Fe) : Ke,
    [Ke, G, Fe]
  ), Ze = E ? $e.trim().toUpperCase() : $e.trim(), tt = !!Be && k && !on && !!Ze && !Ty(Ze, Ke, i);
  de(() => {
    if (!ve || !se) return;
    const P = $e.trim();
    if (!P) {
      wt(null), Lt(!1);
      return;
    }
    Lt(!0);
    const ee = ++Ct.current, Te = setTimeout(() => {
      ve(P).then((Je) => {
        Ct.current === ee && (wt(Je), Lt(!1));
      }).catch(() => {
        Ct.current === ee && (wt([]), Lt(!1));
      });
    }, 400);
    return () => clearTimeout(Te);
  }, [ve, se, $e]);
  const Ht = je(() => {
    const P = st.filter((ee) => !ee.hidden).map((ee) => ({
      id: Ie(ee),
      label: ee.label,
      group: ee.group,
      detail: ee.detail,
      icon: ee.icon,
      disabled: !!ee.disabled || !!(ye != null && ye.includes(Ie(ee))),
      fields: ee.fields,
      keywords: ee.keywords,
      rowClassName: ee.rowClassName,
      rowStyle: ee.rowStyle
    }));
    return tt && P.unshift({
      id: Ze,
      label: Le ? Le(Ze) : `Add “${Ze}”…`,
      keywords: Ze,
      checkable: !1,
      tone: "create",
      pinned: !0
    }), P;
  }, [st, Ie, ye, tt, Ze, Le]), vt = ne((P) => {
    const ee = P.join("\0");
    if (ee !== Gt.current) {
      if (sr(P, t)) {
        Gt.current = ee;
        return;
      }
      if (Gt.current = ee, e(P), Be)
        for (const Te of Ay(P, n, i))
          q.current.has(Te) || (q.current.add(Te), Be(Te));
    }
  }, [t, e, Be, n, i]), en = ne((P, ee) => {
    !ee || !Be || !k || n.some((Te) => Ie(Te) === P) || q.current.has(P) || (q.current.add(P), Be(P));
  }, [Be, k, n, Ie]), Ve = ne((P = !0, ee = !1) => {
    if (zt.current || !J.current || (Qt.current = null, ee && s === "morph" && (et.current = !0), J.current = !1, y || S)) return;
    if (Xt.current) {
      Xt.current = !1;
      return;
    }
    const Te = Ye.current, Je = E ? Te.toUpperCase() : Te, Oe = new Set(j), at = Wt.current === Te && !!gt.current, Mt = o === "single" ? (() => {
      if (at && gt.current) {
        const vn = gt.current[0] ?? "";
        return vn ? !k && !Oe.has(vn) || !lt(vn) ? t : [vn] : k ? [] : t;
      }
      const ct = Je.trim();
      if (!ct) return k ? [] : t;
      const _t = wr(ct, n, i);
      return !k && !Oe.has(_t) || !lt(_t) ? t : [_t];
    })() : (() => {
      if (at && gt.current) {
        const ct = gt.current, _t = [...ct], vn = Zt.current.trim();
        if (vn) {
          const Un = wr(vn, n, i);
          Un && _t.push(Un);
        }
        const Sn = Array.from(new Set(_t.filter(Boolean)));
        let Bn = bn(Sn, j);
        if (!k) {
          const Un = Bn.filter((Qi) => Oe.has(Qi));
          if (Un.length === 0 && Je.trim() !== "" && Sn.length > 0) return [...t];
          Bn = Un;
        }
        return Ue(Bn, ct);
      }
      return Ue(
        bn(
          Cy(Je, n, i, t, k),
          j
        ),
        t
      );
    })();
    Wt.current = null, gt.current = null, Zt.current = "", We.current = Mt, He(Mt), _e(""), Se(!1), vt(Mt), P && !Ee.current && (Ce == null || Ce());
  }, [y, S, o, n, i, j, k, t, vt, Ce, s, Ue, lt, E]), tr = ne((P) => {
    zt.current || (Se(P), P || Ve());
  }, [Ve]), ui = ne(() => {
    if (zt.current) return;
    Qt.current = null, s === "morph" && se && (et.current = !0), Xt.current = !0, J.current = !1;
    const P = Ge(t);
    Ye.current = P, We.current = [...t], He([...t]), ht(P), Wt.current = P, gt.current = [...t], Zt.current = "", _e(""), Se(!1), ue == null || ue();
  }, [t, Ge, ue, s, se]);
  de(() => {
    var Je;
    if (!se) return;
    const P = ((Je = Kt.current) == null ? void 0 : Je.ownerDocument) ?? document, ee = P.defaultView;
    if (!ee) return;
    const Te = (Oe) => {
      var ct, _t;
      if (Oe.key !== "Escape" || zt.current) return;
      const at = P.activeElement, Mt = Oe.target;
      (ct = at == null ? void 0 : at.closest) != null && ct.call(at, "[data-search-edit]") || (_t = Mt == null ? void 0 : Mt.closest) != null && _t.call(Mt, "[data-search-edit]") || (Oe.preventDefault(), Oe.stopImmediatePropagation(), ui());
    };
    return ee.addEventListener("keydown", Te, !0), () => ee.removeEventListener("keydown", Te, !0);
  }, [se, ui]);
  const sn = ne((P) => {
    Qt.current = null;
    const ee = bn(P, j), Te = Ge(ee);
    We.current = ee, Ye.current = Te, Wt.current = Te, gt.current = ee, Zt.current = "", He(ee), dt.current = !0, ht(Te);
  }, [j, Ge]), Gi = ne((P) => {
    if (zt.current) return;
    Qt.current = null;
    const ee = P.id;
    s === "morph" && (et.current = !0), J.current = !1;
    const Te = he(ee);
    We.current = [ee], Ye.current = Te, Wt.current = Te, gt.current = [ee], Zt.current = "", He([ee]), ht(Te), _e(""), Se(!1), vt([ee]), Ee.current || Ce == null || Ce();
  }, [he, vt, Ce, s]), un = (P) => {
    var ee, Te, Je, Oe, at, Mt;
    if (!zt.current) {
      if (P.key === "Escape") {
        P.preventDefault(), ui();
        return;
      }
      if (P.key === "Tab") {
        if (Z) {
          if (P.preventDefault(), o === "single" && se) {
            Ee.current = !0;
            const ct = (ee = pt.current) == null ? void 0 : ee.activateHighlighted();
            if (Ee.current = !1, ct) {
              Z(Pt.current ?? void 0);
              return;
            }
          }
          se && Ve(!1, !0), Z(Pt.current ?? void 0);
          return;
        }
        if (o === "single" && se) {
          Ee.current = !0;
          const ct = (Te = pt.current) == null ? void 0 : Te.activateHighlighted();
          if (Ee.current = !1, ct) {
            Ce == null || Ce();
            return;
          }
        }
        se && Ve(!1, !0), Ce == null || Ce();
        return;
      }
      if (Ae && P.key === "F2" && se) {
        P.preventDefault(), P.stopPropagation(), (Je = pt.current) == null || Je.focusEditHighlighted();
        return;
      }
      if (Ae && P.key === "Enter" && P.altKey) {
        if (tn(P)) {
          P.preventDefault();
          return;
        }
        if (se) {
          P.preventDefault(), P.stopPropagation(), (Oe = pt.current) == null || Oe.editHighlighted();
          return;
        }
      }
      if (P.key === "ArrowDown" || P.key === "ArrowUp") {
        if (P.preventDefault(), !se) {
          K();
          return;
        }
        (at = pt.current) == null || at.moveHighlight(P.key === "ArrowDown" ? 1 : -1);
        return;
      }
      if (P.key === "Enter") {
        if (P.preventDefault(), P.stopPropagation(), tn(P) || se && ((Mt = pt.current) != null && Mt.activateHighlighted())) return;
        Ve(!0, !0);
        return;
      }
    }
  }, di = (P) => {
    var Je, Oe;
    if (zt.current) return;
    Qt.current = null;
    const ee = P.target.value, Te = Ye.current;
    if (o === "multiple" && gt.current && Wt.current === Te) {
      const at = gt.current, Mt = Ge(at), ct = E ? Mt.toUpperCase() : Mt, _t = E ? ee.toUpperCase() : ee, vn = Ey(_t, ct, at, (Sn) => wr(Sn, n, i));
      if (vn.usable) {
        const Sn = Ue(vn.keys, at);
        Ye.current = ee, ht(ee), Wt.current = ee, gt.current = Sn, Zt.current = vn.query, se || (J.current = !0, Xt.current = !1, Se(!0)), sr(Sn, We.current) || (We.current = Sn, He(Sn), (Je = pt.current) == null || Je.setSelection(Sn));
        return;
      }
    }
    if (Wt.current = null, gt.current = null, Zt.current = "", Ye.current = ee, ht(ee), o === "single" && _e(ee), se || (J.current = !0, Xt.current = !1, Se(!0)), o === "multiple") {
      const at = Ue(
        bn(My(E ? ee.toUpperCase() : ee, n, i), j),
        t
      );
      We.current = at, He(at), (Oe = pt.current) == null || Oe.setSelection(at);
    }
  }, Mn = (P) => {
    var Te, Je;
    if (zt.current) return;
    const ee = P == null ? void 0 : P.relatedTarget;
    if (!((Te = ee == null ? void 0 : ee.closest) != null && Te.call(ee, "[data-search-edit]") || (Je = ee == null ? void 0 : ee.closest) != null && Je.call(ee, "[data-search-edit-layer]")) && J.current) {
      if (Xt.current) {
        Xt.current = !1;
        return;
      }
      Ve();
    }
  }, fi = ne((P) => {
    const ee = Pt.current ?? rt.current, Te = ee ? Ci(ee) : { next: [], prev: [] }, Je = () => {
      var at;
      if (o === "single" && se) {
        Ee.current = !0;
        const Mt = (at = pt.current) == null ? void 0 : at.activateHighlighted();
        return Ee.current = !1, !!Mt;
      }
      return !1;
    };
    if (Z) {
      if (Je()) {
        Z(ee ?? void 0);
        return;
      }
      se && Ve(!1, !0), Z(ee ?? void 0);
      return;
    }
    if (Je()) {
      Ce == null || Ce();
      const at = P ? Te.prev[0] : Te.next[0];
      at == null || at.focus();
      return;
    }
    se && Ve(!1, !0), Ce == null || Ce();
    const Oe = P ? Te.prev[0] : Te.next[0];
    Oe == null || Oe.focus();
  }, [o, se, Z, Ve, Ce]), Xi = ne((P, ee) => {
    const Te = re.get(P.id);
    if (!Te)
      return /* @__PURE__ */ I(At, { children: [
        /* @__PURE__ */ p(_o, { className: "h-3.5 w-3.5 shrink-0" }),
        /* @__PURE__ */ p("span", { className: "flex-1 truncate", children: P.label })
      ] });
    const Je = !!g && (i === "label" ? ce.has(Te.label.toLowerCase()) : g.has(Ie(Te))), Oe = (h == null ? void 0 : h(Te)) ?? Te.badge ?? null;
    return /* @__PURE__ */ I(At, { children: [
      f ? /* @__PURE__ */ p(At, { children: f(Te, ee.checked) }) : /* @__PURE__ */ I(At, { children: [
        Te.icon && /* @__PURE__ */ p("span", { className: "shrink-0 [&>svg]:h-3.5 [&>svg]:w-3.5", children: Te.icon }),
        /* @__PURE__ */ p("span", { className: "flex-1 truncate", children: Te.label }),
        Oe && /* @__PURE__ */ p("span", { className: "shrink-0 text-[10px] text-[color:var(--ui-text-faint)]", children: Oe }),
        m == null ? void 0 : m(Te)
      ] }),
      Je && /* @__PURE__ */ p("span", { className: "shrink-0 inline-flex", title: b, "aria-label": b, children: /* @__PURE__ */ p(Ed, { className: "h-3.5 w-3.5 text-amber-500" }) })
    ] });
  }, [re, g, ce, i, Ie, h, f, m, b]), hi = /* @__PURE__ */ p(
    _u,
    {
      ref: pt,
      mode: "inline",
      hideTrigger: !0,
      open: se,
      onOpenChange: tr,
      anchorRef: s === "morph" ? kn : te ? Qe : Kt,
      items: Ht,
      groups: r,
      query: $e,
      onSelect: Gi,
      closeOnSelect: o === "single",
      selectedId: o === "single" && Fe[0] !== void 0 ? wr(Fe[0], n, i) : void 0,
      multiple: o === "multiple" ? {
        selectedIds: Fe,
        mode: "live",
        onDraftChange: sn,
        onToggle: en,
        onCommit: Ry,
        max: U,
        disabledIds: ye,
        indicator: xe,
        groupToken: ke
      } : void 0,
      openOnFocus: !1,
      autoFocus: !1,
      highlightOnOpen: o === "single",
      browseAll: r.length === 0,
      browseExpanded: r.length > 0 && (ze ?? "open") === "open",
      expandableGroups: r.length > 0 && ze === "accordion",
      groupExpandMode: "single",
      renderItem: Xi,
      editRecord: Ae ? (P) => {
        const ee = re.get(P.id);
        return ee ? d(ee) : void 0;
      } : void 0,
      onEditPendingChange: Xe,
      onEditExitTab: fi,
      emptyTitle: on ? "Searching…" : Re,
      emptyHint: on ? "Fetching matching records." : F,
      theme: we,
      panelWidth: Y,
      panelMinWidth: V,
      keepAllRows: _,
      maxMenuHeight: Q,
      portalTarget: B
    }
  ), hn = s === "chip", Fn = s === "wrap", Zi = !hn && !Fn && te, Pr = !se && !ft, Vn = se ? ot : ft, yn = {
    ref: Ot,
    /* Chip: the INPUT holds the committed keys (cast reads "1") while the
       overlay renders the resolved face ("1. GEORGE") — the old
       EntityDropdown's transparent-input contract. */
    value: se ? ot : hn ? t.join(", ") : ft,
    disabled: S,
    readOnly: w,
    placeholder: "",
    onFocus: K,
    onClick: K,
    onChange: di,
    onBlur: Mn,
    onKeyDown: un,
    autoComplete: "off",
    spellCheck: !1,
    ...Ae ? { "aria-keyshortcuts": "Alt+Enter F2" } : {}
  }, nr = ie(5, 7, le), pi = ie(9, 12, le), rr = ie(12, 14, le);
  if (s === "button") {
    const P = (Oe) => un(Oe), ee = se ? Fe : t, Te = xl(ee, n, i, a, l), Je = !Te;
    return /* @__PURE__ */ I(
      "div",
      {
        ref: Kt,
        "data-picker-field": !0,
        className: `relative ${A}`,
        style: D,
        onMouseDown: (Oe) => Oe.stopPropagation(),
        onContextMenu: (Oe) => {
          Oe.preventDefault(), Oe.stopPropagation();
        },
        children: [
          u ? /* @__PURE__ */ p("span", { className: "pointer-events-none flex w-full min-w-0 items-center", children: u({ values: [...ee], items: n, display: Te, open: se, toggle: K }) }) : /* @__PURE__ */ I(
            qt,
            {
              ref: rt,
              variant: "outline",
              theme: we === "dark" ? "dark" : "light",
              disabled: S,
              onClick: y ? void 0 : () => se ? Ve() : K(),
              onKeyDown: P,
              "data-search-trigger": !0,
              "data-state": se ? "open" : "closed",
              "aria-haspopup": "listbox",
              "aria-expanded": se && !Wn,
              className: "w-full justify-between gap-2",
              children: [
                a === "chips" && ee.length > 0 ? /* @__PURE__ */ p("span", { className: "flex min-w-0 flex-1 flex-wrap items-center gap-1 overflow-hidden", children: ee.map((Oe) => /* @__PURE__ */ p(
                  "span",
                  {
                    className: "inline-flex items-center rounded border border-[color:var(--ui-border)] bg-[var(--ui-card-bg)] px-1.5 py-0.5 text-[10px] text-[color:var(--ui-text)]",
                    children: he(Oe)
                  },
                  Oe
                )) }) : /* @__PURE__ */ p("span", { className: `min-w-0 flex-1 truncate text-left ${Je ? "italic text-[color:var(--ui-text-faint)]" : ""}`, children: Te || v }),
                /* @__PURE__ */ p(Pn, { className: "h-3 w-3 shrink-0 text-[color:var(--ui-text-faint)]" })
              ]
            }
          ),
          hi
        ]
      }
    );
  }
  if (s === "morph")
    return /* @__PURE__ */ p(
      ga,
      {
        expanded: se,
        collapsedWidth: be,
        expandedWidth: R,
        rootRef: Kt,
        "data-picker-field": !0,
        className: A,
        style: D,
        trigger: u ? u({ values: [...t], items: n, display: ft, open: se, toggle: K }) : (
          /* The collapsed face IS the chip: one trigger recipe for both
             faces, so a morph picker matches every other value field. */
          /* @__PURE__ */ I(
            "button",
            {
              type: "button",
              disabled: S,
              tabIndex: se ? -1 : 0,
              onClick: K,
              className: "ui-press flex w-full cursor-pointer select-none items-center justify-between gap-2 rounded-[var(--ui-radius-btn)] border border-[color:var(--ui-border-strong)] bg-[var(--ui-panel-bg)] text-left outline-none transition-colors hover:border-[color:var(--ui-input-focus-border)] disabled:cursor-default disabled:opacity-50",
              style: { padding: `${nr}px ${pi}px`, fontSize: rr },
              children: [
                /* @__PURE__ */ p("span", { className: `min-w-0 flex-1 truncate ${Pr ? "italic text-[color:var(--ui-text-muted)]" : ""}`, children: ft || v }),
                /* @__PURE__ */ p(Pn, { className: "pointer-events-none h-3 w-3 shrink-0 text-[color:var(--ui-text-faint)]" })
              ]
            }
          )
        ),
        field: /* @__PURE__ */ I("div", { ref: kn, className: "relative h-full", children: [
          /* @__PURE__ */ p(
            "input",
            {
              ...yn,
              tabIndex: se ? 0 : -1,
              className: `${Zn("sm")} h-full w-full`
            }
          ),
          hi
        ] })
      }
    );
  const gr = hn ? ie(5, 7, le) : 0, Yn = hn ? ie(9, 12, le) : 0;
  return y ? /* @__PURE__ */ p(
    "div",
    {
      ref: Kt,
      "data-picker-field": !0,
      className: `relative ${hn ? "flex w-full items-center gap-1.5 rounded border border-[color:var(--ui-border-strong)] bg-[var(--ui-panel-bg)] text-left" : Fn ? "min-h-[1lh] w-full pb-[1lh]" : "h-[1lh] w-full"} ${A}`,
      style: hn ? { padding: `${gr}px ${Yn}px`, fontSize: ie(12, 14, le), ...D } : D,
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
  ) : /* @__PURE__ */ I(
    "div",
    {
      ref: Kt,
      "data-picker-field": !0,
      className: `relative ${hn ? "ui-press flex w-full items-center gap-1.5 rounded-[var(--ui-radius-btn)] border border-[color:var(--ui-border-strong)] bg-[var(--ui-panel-bg)] text-left outline-none focus-within:border-[color:var(--ui-input-focus-border)]" : Fn ? "flex min-h-[1lh] w-full" : Zi ? "w-max max-w-[400px] min-w-[72px]" : "h-[1lh] w-full"} ${A}`,
      style: hn ? { padding: `${gr}px ${Yn}px`, fontSize: rr, ...D } : D,
      onMouseDown: (P) => P.stopPropagation(),
      onContextMenu: (P) => {
        P.preventDefault(), P.stopPropagation();
      },
      onAuxClick: K,
      children: [
        hn && u ? /* @__PURE__ */ p("span", { className: "pointer-events-none flex min-w-0 flex-1 items-center", children: u({ values: [...t], items: n, display: ft, open: se, toggle: K }) }) : Fn ? (
          /* Wrapped cell editor (RM-454): the visible text, hidden sizing mirror
             and transparent textarea share ONE grid cell / content box, font,
             line-height, padding and wrapping. The old absolute textarea used the
             root's padding box with default textarea metrics, so the painted
             text and caret sat in different boxes and clicked lines missed. */
          /* @__PURE__ */ I("span", { className: "relative grid min-h-[1lh] w-full flex-1 ui-touch-editable leading-relaxed", children: [
            /* @__PURE__ */ p("span", { "aria-hidden": "true", className: "invisible col-start-1 row-start-1 block whitespace-pre-wrap break-words pb-[1lh]", children: `${Vn || v}​` }),
            /* @__PURE__ */ p(
              "span",
              {
                className: `pointer-events-none col-start-1 row-start-1 block whitespace-pre-wrap break-words pb-[1lh] ${Pr ? "italic text-[color:var(--ui-text-muted)]" : ""}`,
                children: Vn || v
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
        ) : Zi ? /* @__PURE__ */ p(
          "input",
          {
            ...yn,
            placeholder: v,
            className: "block min-w-[72px] max-w-[400px] bg-transparent outline-none ui-touch-editable",
            style: { fieldSizing: "content", width: "auto", caretColor: "#2563eb" }
          }
        ) : /* @__PURE__ */ I(At, { children: [
          a === "chips" && !se ? /* @__PURE__ */ I("span", { className: "flex min-w-0 flex-1 flex-wrap items-center gap-1", children: [
            t.map((P) => /* @__PURE__ */ p(
              "span",
              {
                className: "inline-flex items-center rounded border border-[color:var(--ui-border)] bg-[var(--ui-card-bg)] px-1.5 py-0.5 text-[10px] text-[color:var(--ui-text)]",
                children: he(P)
              },
              P
            )),
            t.length === 0 && /* @__PURE__ */ p("span", { className: "italic text-[color:var(--ui-text-muted)]", children: v })
          ] }) : /* @__PURE__ */ p(
            "span",
            {
              className: `pointer-events-none text-left ui-touch-editable ${hn ? "min-w-0 flex-1 truncate" : "absolute inset-y-0 inset-x-0 flex items-center truncate whitespace-nowrap"} ${Pr ? "italic text-[color:var(--ui-text-muted)]" : ""}`,
              children: Vn || v
            }
          ),
          /* @__PURE__ */ p(
            "input",
            {
              ...yn,
              className: "absolute inset-0 h-full w-full bg-transparent text-transparent outline-none ui-touch-editable",
              style: hn ? { caretColor: "#2563eb", color: "transparent", paddingLeft: Yn, paddingRight: Yn + 16 } : { caretColor: "#2563eb", color: "transparent" }
            }
          )
        ] }),
        hn && /* @__PURE__ */ p(Pn, { className: "pointer-events-none h-3 w-3 shrink-0 text-[color:var(--ui-text-faint)]" }),
        hi
      ]
    }
  );
}
const mn = "all", oi = "All columns", ya = 1, Iy = "glide-column-view:v1";
function va(t) {
  const e = /* @__PURE__ */ new Set(), n = [];
  for (const r of t) {
    if (!r || typeof r.key != "string") continue;
    const i = r.key.trim();
    !i || e.has(i) || (e.add(i), n.push({
      ...r,
      key: i,
      label: r.label && r.label.trim() ? r.label : i
    }));
  }
  return n;
}
function si(t) {
  if (!t || typeof t != "object" || Array.isArray(t)) return;
  const e = {};
  let n = !1;
  for (const [r, i] of Object.entries(t)) {
    if (!r || typeof i != "number" || !Number.isFinite(i)) continue;
    const o = Math.max(40, Math.round(i));
    e[r] = o, n = !0;
  }
  return n ? e : void 0;
}
function Ko(t) {
  return {
    mode: t.mode,
    order: [...t.order],
    visible: t.visible ? [...t.visible] : null,
    frozen: [...t.frozen],
    ...t.widths ? { widths: { ...t.widths } } : {}
  };
}
function wl(t) {
  const e = va(t);
  if (!e.some((i) => i.defaultVisible === !1 && !i.locked))
    return { mode: "all", order: [], visible: null, frozen: [] };
  const r = e.filter((i) => i.locked || i.defaultVisible !== !1).map((i) => i.key);
  return r.length === 0 ? { mode: "all", order: [], visible: null, frozen: [] } : { mode: "custom", order: e.map((i) => i.key), visible: r, frozen: [] };
}
function In(t, e, n) {
  const r = va(t), i = new Map(r.map((k) => [k.key, k])), o = r.map((k) => k.key), s = new Set(o), a = r.filter((k) => k.locked).map((k) => k.key), l = new Set(a), c = new Set(r.filter((k) => k.identity && !k.locked).map((k) => k.key)), u = e ?? (n == null ? void 0 : n.defaultLayout) ?? wl(r), f = (k, T, A, D, Y) => {
    const V = o.filter((te) => !l.has(te)), W = V.filter((te) => D.includes(te) && c.has(te)), _ = V.filter((te) => !W.includes(te)), Q = [...a, ...W, ..._], B = [...Q];
    return kl(
      r,
      i,
      a,
      c,
      B,
      Q,
      W,
      { mode: k, order: [], visible: null, frozen: W, ...Y ? { widths: Y } : {} }
    );
  };
  if (!u || u.mode !== "custom") {
    const k = Array.isArray(u == null ? void 0 : u.frozen) ? u.frozen.filter((A) => typeof A == "string") : [], T = si(u == null ? void 0 : u.widths);
    return f("all", [], null, k, T);
  }
  const d = Array.isArray(u.order) ? u.order.filter((k) => typeof k == "string") : [], h = Array.isArray(u.visible) ? u.visible.filter((k) => typeof k == "string") : [], m = Array.isArray(u.frozen) ? u.frozen.filter((k) => typeof k == "string") : [], g = si(u.widths), b = /* @__PURE__ */ new Set([...d, ...h]), v = [], y = /* @__PURE__ */ new Set();
  for (const k of d)
    s.has(k) && !y.has(k) && (v.push(k), y.add(k));
  for (const k of h)
    s.has(k) && !y.has(k) && (v.push(k), y.add(k));
  for (const k of o)
    y.has(k) || (v.push(k), y.add(k), b.has(k) || b.add(k));
  const w = /* @__PURE__ */ new Set();
  for (const k of h) s.has(k) && w.add(k);
  for (const k of a) w.add(k);
  if (w.size === 0)
    return In(r, wl(r));
  const S = /* @__PURE__ */ new Set();
  for (const k of m)
    c.has(k) && w.has(k) && S.add(k);
  const N = $y(v, a, w, S, c), C = N.filter((k) => w.has(k)), $ = N.filter((k) => S.has(k) && w.has(k) && !l.has(k)), E = N;
  return kl(
    r,
    i,
    a,
    c,
    C,
    E,
    $,
    {
      mode: "custom",
      order: E,
      visible: C,
      frozen: $,
      ...g ? { widths: g } : {}
    }
  );
}
function $y(t, e, n, r, i) {
  const o = e.filter((f) => n.has(f)), s = new Set(o), a = t.filter((f) => r.has(f) && i.has(f) && n.has(f) && !s.has(f)), l = new Set(a);
  for (const f of r)
    i.has(f) && n.has(f) && !s.has(f) && !l.has(f) && (a.push(f), l.add(f));
  const c = /* @__PURE__ */ new Set([...o, ...a]), u = t.filter((f) => !c.has(f));
  return [...o, ...a, ...u];
}
function kl(t, e, n, r, i, o, s, a) {
  const l = new Set(i), c = new Set(s), u = new Set(n), f = o.map((v, y) => {
    const w = e.get(v);
    return w ? {
      spec: w,
      visible: l.has(v),
      frozen: c.has(v) && !u.has(v),
      orderIndex: y
    } : null;
  }).filter((v) => v != null), d = f.filter((v) => v.visible), h = f.filter((v) => !v.visible), m = n.filter((v) => l.has(v)), g = s.filter((v) => l.has(v)), b = [...m, ...g];
  return {
    specs: t,
    ordered: f,
    visible: d,
    visibleKeys: d.map((v) => v.spec.key),
    hidden: h,
    hiddenKeys: h.map((v) => v.spec.key),
    hiddenCount: h.length,
    lockedKeys: m,
    frozenKeys: g,
    pinnedKeys: b,
    pinnedCount: b.length,
    layout: a
  };
}
function ax(t, e) {
  const n = si(e);
  return {
    mode: "custom",
    order: t.layout.mode === "custom" && t.layout.order.length > 0 ? [...t.layout.order] : t.ordered.map((r) => r.spec.key),
    visible: [...t.visibleKeys],
    frozen: [...t.frozenKeys],
    ...n ? { widths: n } : {}
  };
}
function Vi(t, e, n, r, i) {
  return In(t, {
    mode: "custom",
    order: e,
    visible: n,
    frozen: r,
    ...i ? { widths: i } : {}
  }).layout;
}
function Yi(t) {
  return t.layout.mode === "custom" && t.layout.order.length > 0 ? [...t.layout.order] : t.ordered.map((e) => e.spec.key);
}
function lx(t, e, n, r) {
  const i = In(e, t), o = i.ordered.find((u) => u.spec.key === n);
  if (!o) return i.layout;
  if (o.spec.locked && r !== !0) return t ?? i.layout;
  const s = r ?? !o.visible;
  if (s === o.visible || !s && i.visibleKeys.length <= 1) return t ?? i.layout;
  const a = new Set(i.visibleKeys);
  s ? a.add(n) : a.delete(n);
  const l = Yi(i), c = l.filter((u) => a.has(u));
  return Vi(e, l, c, i.frozenKeys, t == null ? void 0 : t.widths);
}
function cx(t, e, n) {
  const r = In(e, t), i = new Set(n), o = new Set(r.visibleKeys);
  let s = !1;
  for (const c of r.ordered)
    c.spec.locked || !c.visible && i.has(c.spec.key) && (o.add(c.spec.key), s = !0);
  if (!s) return t ?? r.layout;
  const a = Yi(r), l = a.filter((c) => o.has(c));
  return Vi(e, a, l, r.frozenKeys, t == null ? void 0 : t.widths);
}
function Dy(t, e) {
  const n = In(e, t);
  return In(e, {
    mode: "all",
    order: [],
    visible: null,
    frozen: [...n.frozenKeys],
    ...t != null && t.widths ? { widths: t.widths } : {}
  }).layout;
}
function Ly(t) {
  const e = new Set(t.lockedKeys), n = new Set(t.frozenKeys), r = [], i = [], o = [];
  for (const a of t.ordered) {
    const l = a.spec.key;
    e.has(l) ? r.push(a) : n.has(l) ? i.push(a) : o.push(a);
  }
  const s = [];
  return r.length > 0 && s.push({ zone: "locked", label: "Always", columns: r }), i.length > 0 && s.push({ zone: "frozen", label: "Frozen", columns: i }), o.length > 0 && s.push({ zone: "rest", label: "Columns", columns: o }), s;
}
function Di(t, e) {
  return t.ordered.find((r) => r.spec.key === e) ? t.lockedKeys.includes(e) ? "locked" : t.frozenKeys.includes(e) ? "frozen" : "rest" : null;
}
function ai(t, e) {
  const n = Di(t, e);
  if (!n) return [];
  if (n === "locked") return [...t.lockedKeys];
  const r = new Set(t.lockedKeys), i = new Set(t.frozenKeys), o = Yi(t);
  return n === "frozen" ? o.filter((s) => i.has(s)) : o.filter((s) => !r.has(s) && !i.has(s));
}
function Py(t, e, n) {
  if (!e || !n || e === n) return -1;
  const r = Di(t, e), i = Di(t, n);
  if (!r || r !== i || r === "locked") return -1;
  const o = ai(t, e), s = o.indexOf(e), a = o.indexOf(n);
  return s < 0 || a < 0 || s === a ? -1 : a;
}
function zy(t, e, n) {
  const r = ai(t, e), i = r.indexOf(e);
  return i < 0 || n < 0 || n >= r.length || i === n ? 0 : n > i ? 1 : -1;
}
function Oy(t, e, n, r) {
  const i = In(e, t);
  if (!n || !r || n === r) return t ?? i.layout;
  const o = Di(i, n), s = Di(i, r);
  if (!o || o !== s || o === "locked") return t ?? i.layout;
  const a = ai(i, n), l = a.indexOf(n), c = a.indexOf(r);
  if (l < 0 || c < 0 || l === c) return t ?? i.layout;
  const u = [...a];
  u.splice(l, 1), u.splice(c, 0, n);
  const f = new Set(i.lockedKeys), d = new Set(i.frozenKeys);
  let h = 0;
  const m = Yi(i).map((v) => (o === "frozen" ? d.has(v) : !f.has(v) && !d.has(v)) ? u[h++] : v), g = new Set(i.visibleKeys), b = m.filter((v) => g.has(v));
  return Vi(e, m, b, i.frozenKeys, t == null ? void 0 : t.widths);
}
function ux(t, e, n, r) {
  const i = In(e, t), o = i.ordered.find((c) => c.spec.key === n);
  if (!o || o.spec.locked) return t ?? i.layout;
  const s = ai(i, n), a = s.indexOf(n), l = a + r;
  return a < 0 || l < 0 || l >= s.length ? t ?? i.layout : Oy(t, e, n, s[l]);
}
function dx(t, e, n, r) {
  const i = In(e, t), o = i.ordered.find((l) => l.spec.key === n);
  if (!o || !o.spec.identity || o.spec.locked || !o.visible || o.frozen === r) return t ?? i.layout;
  const s = new Set(i.frozenKeys);
  r ? s.add(n) : s.delete(n);
  const a = Yi(i);
  return Vi(e, a, i.visibleKeys, [...s], t == null ? void 0 : t.widths);
}
function fx(t, e) {
  const n = In(e, t), r = va(e).map((s) => s.key), i = new Set(n.visibleKeys), o = r.filter((s) => i.has(s));
  return Vi(e, r, o, n.frozenKeys, t == null ? void 0 : t.widths);
}
function Fy() {
  return {
    id: mn,
    name: oi,
    builtin: !0,
    layout: { mode: "all", order: [], visible: null, frozen: [] }
  };
}
function By(t) {
  return [Fy(), ...t.presets.map((e) => ({ ...e, layout: Ko(e.layout) }))];
}
function Ky(t) {
  return By({ presets: [...t] });
}
let Sl = 0;
function Hy(t) {
  const e = new Set(t.presets.map((r) => r.id));
  let n;
  do
    Sl += 1, n = `preset-${Date.now().toString(36)}-${Sl.toString(36)}`;
  while (e.has(n));
  return n;
}
function _y(t, e, n = {}) {
  const r = t.trim();
  if (!r) return "Enter a preset name.";
  const i = r.toLowerCase();
  if (i === oi.toLowerCase())
    return `“${oi}” is reserved for the built-in view.`;
  if (!n.allowExistingUpdate) {
    const o = e.find((s) => s.id !== n.excludeId && s.name.trim().toLowerCase() === i);
    if (o) return `A preset named “${o.name}” already exists.`;
  }
  return null;
}
function hx(t, e, n, r) {
  const i = e.trim();
  if (!i || i.toLowerCase() === oi.toLowerCase())
    return { store: t, preset: null };
  const o = i.toLowerCase(), s = t.presets.find((u) => u.name.trim().toLowerCase() === o), l = {
    id: (s == null ? void 0 : s.id) ?? (r && r !== mn && !t.presets.some((u) => u.id === r) ? r : Hy(t)),
    name: i,
    layout: Ko(n)
  }, c = s ? t.presets.map((u) => u.id === s.id ? l : u) : [...t.presets, l];
  return { store: { ...t, presets: c }, preset: l };
}
function px(t, e, n) {
  const r = n.trim();
  if (!r || e === mn || r.toLowerCase() === oi.toLowerCase()) return t;
  const i = t.presets.find((s) => s.id === e);
  if (!i) return t;
  const o = r.toLowerCase();
  return t.presets.some((s) => s.id !== e && s.name.trim().toLowerCase() === o) || i.name === r ? t : { ...t, presets: t.presets.map((s) => s.id === e ? { ...s, name: r } : s) };
}
function mx(t, e) {
  return e === mn || !t.presets.some((n) => n.id === e) ? t : {
    ...t,
    presets: t.presets.filter((n) => n.id !== e),
    activePresetId: t.activePresetId === e ? null : t.activePresetId
  };
}
function gx(t, e, n) {
  if (e === mn) {
    const o = Dy(t.layout, n);
    return { ...t, layout: Nl(o), activePresetId: mn };
  }
  const r = t.presets.find((o) => o.id === e);
  if (!r) return t;
  const i = In(n, r.layout).layout;
  return { ...t, layout: Nl(i), activePresetId: e };
}
function Nl(t) {
  const { widths: e, ...n } = t;
  return n;
}
function jy(t) {
  if (!t || t.builtin) return;
  const e = si(t.layout.widths);
  return e ? { ...e } : void 0;
}
function qy(t, e) {
  if (!t && !e) return !0;
  if (!t || !e) return !1;
  const n = Object.keys(t), r = Object.keys(e);
  if (n.length !== r.length) return !1;
  for (const i of n) if (t[i] !== e[i]) return !1;
  return !0;
}
function Cl(t) {
  return JSON.stringify({
    mode: t.mode,
    order: t.mode === "all" ? [] : t.order,
    visible: t.mode === "all" ? null : t.visible,
    frozen: t.frozen
  });
}
function yx(t, e, n, r) {
  const i = t.layout;
  if (i.mode === "all") return mn;
  const o = Cl(i), s = si(r);
  for (const a of e) {
    if (a.builtin || a.id === mn) continue;
    const l = In(n, a.layout).layout;
    if (l.mode === "custom" && Cl(l) === o && qy(jy(a), s))
      return a.id;
  }
  return null;
}
function Wy(t, e) {
  const n = e.trim().toLowerCase();
  return n ? t.filter((r) => `${r.label} ${r.group ?? ""} ${r.key} ${r.description ?? ""}`.toLowerCase().includes(n)) : [...t];
}
function vx(t) {
  var r;
  const e = [], n = /* @__PURE__ */ new Map();
  for (const i of t) {
    const o = ((r = i.group) == null ? void 0 : r.trim()) || "Columns";
    let s = n.get(o);
    s || (s = { group: o, columns: [] }, n.set(o, s), e.push(s)), s.columns.push(i);
  }
  return e;
}
const Ps = () => ({
  version: ya,
  layout: null,
  activePresetId: null,
  presets: []
});
function bx() {
  return Ps();
}
function Ml(t) {
  if (!t || typeof t != "object" || Array.isArray(t)) return null;
  const e = t, n = e.mode === "all" || e.mode === "custom" ? e.mode : null;
  if (!n) return null;
  const r = (l) => Array.isArray(l) ? l.filter((c) => typeof c == "string" && c.length > 0) : [], i = n === "all" ? [] : r(e.order), o = n === "all" ? null : r(e.visible), s = r(e.frozen), a = si(e.widths);
  return n === "custom" && !Array.isArray(e.visible) ? null : {
    mode: n,
    order: i,
    visible: o,
    frozen: s,
    ...a ? { widths: a } : {}
  };
}
function xx(t) {
  let e = t;
  if (typeof t == "string")
    try {
      e = JSON.parse(t);
    } catch {
      return Ps();
    }
  if (!e || typeof e != "object" || Array.isArray(e)) return Ps();
  const n = e, r = Ml(n.layout), i = [], o = /* @__PURE__ */ new Set([mn]);
  if (Array.isArray(n.presets))
    for (const l of n.presets) {
      if (!l || typeof l != "object") continue;
      const c = l;
      if (typeof c.id != "string" || !c.id || o.has(c.id) || typeof c.name != "string" || !c.name.trim() || c.name.trim().toLowerCase() === oi.toLowerCase()) continue;
      const u = Ml(c.layout);
      u && (o.add(c.id), i.push({ id: c.id, name: c.name.trim(), layout: u }));
    }
  const s = n.activePresetId, a = typeof s == "string" && (s === mn || i.some((l) => l.id === s)) ? s : null;
  return { version: ya, layout: r, activePresetId: a, presets: i };
}
function wx(t) {
  const e = {
    version: ya,
    layout: t.layout ? Ko(t.layout) : null,
    activePresetId: t.activePresetId ?? null,
    presets: t.presets.map((n) => ({ id: n.id, name: n.name, layout: Ko(n.layout) }))
  };
  return JSON.stringify(e);
}
function kx(t) {
  var o, s;
  const e = (a) => encodeURIComponent(a || ""), n = e(((o = t.userId) == null ? void 0 : o.trim()) || "local"), r = e(((s = t.projectId) == null ? void 0 : s.trim()) || "none"), i = e(t.gridKey.trim());
  return `${Iy}:${n}:${r}:${i}`;
}
function Sx(t, e, n) {
  if (!t || e.length === 0 || n.length === 0) return;
  const r = Math.max(0, Math.min(e.length - 1, Math.trunc(t[0]))), i = Math.max(0, Math.min(e.length - 1, Math.trunc(t[1]))), o = Math.min(r, i), s = Math.max(r, i), a = new Set(e.slice(o, s + 1)), l = [];
  if (n.forEach((f, d) => {
    a.has(f) && l.push(d);
  }), l.length === 0) return;
  const c = l[0], u = l[l.length - 1];
  if (u - c + 1 === l.length) {
    for (let f = c; f <= u; f++)
      if (!a.has(n[f])) return;
    return [c, u];
  }
}
function Nx(t) {
  return (t == null ? void 0 : t.selectable) !== !1;
}
function Cx(t, e) {
  return { ...t, selectable: e };
}
function Vy({
  model: t,
  query: e,
  onQueryChange: n
}) {
  const { resolved: r, moveColumn: i, reorderColumn: o } = t, s = M(null), a = je(() => new Set(r.lockedKeys), [r.lockedKeys]), l = je(() => new Set(r.frozenKeys), [r.frozenKeys]), c = r.visibleKeys.length, u = r.hiddenCount, f = je(() => Ly(r), [r]), d = je(() => {
    if (!e.trim()) return f;
    const k = new Set(
      Wy(r.ordered.map((T) => T.spec), e).map((T) => T.key)
    );
    return f.map((T) => ({ ...T, columns: T.columns.filter((A) => k.has(A.spec.key)) })).filter((T) => T.columns.length > 0);
  }, [f, r.ordered, e]), h = ne((E, k) => {
    if (a.has(E)) return !1;
    const T = ai(r, E), A = T.indexOf(E), D = A + k;
    return A >= 0 && D >= 0 && D < T.length;
  }, [a, r]), m = M(/* @__PURE__ */ new Map()), g = M(/* @__PURE__ */ new Map()), b = ne((E) => m.current.get(E) ?? null, []), [v, y] = ae(null), w = ne((E, k) => {
    if (o) {
      o(E, k);
      return;
    }
    const T = Py(r, E, k);
    T < 0 || y({ key: E, targetIndex: T, lastLayout: null, lastIndex: null });
  }, [o, r]);
  de(() => {
    if (!v || v.lastLayout === r.layout) return;
    const k = ai(r, v.key).indexOf(v.key);
    if (k < 0) {
      y(null);
      return;
    }
    if (v.lastIndex !== null && k === v.lastIndex) {
      y(null);
      return;
    }
    const T = zy(r, v.key, v.targetIndex);
    if (T === 0) {
      y(null);
      return;
    }
    y({ ...v, lastLayout: r.layout, lastIndex: k }), i(v.key, T);
  }, [v, r, i]);
  const [S, N] = ae(null);
  de(() => {
    if (!S) return;
    const E = g.current.get(S);
    if (!E) {
      N(null);
      return;
    }
    E.focus({ preventScroll: !0 }), N(null);
  }, [S, r.visibleKeys]);
  const C = je(() => d.flatMap(
    (E) => E.columns.map((k) => ({
      key: k.spec.key,
      zone: E.zone,
      draggable: !a.has(k.spec.key)
    }))
  ), [d, a]), $ = py({
    rows: C,
    rowElement: b,
    onReorder: w
  });
  return /* @__PURE__ */ I("div", { className: "space-y-3", "data-glide-column-panel": !0, children: [
    /* @__PURE__ */ I("div", { className: "flex flex-wrap items-center gap-2", children: [
      /* @__PURE__ */ I("div", { className: "relative min-w-[180px] flex-1", children: [
        /* @__PURE__ */ p(Ni, { className: "pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[color:var(--ui-text-faint)]", "aria-hidden": !0 }),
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
            className: `w-full pl-8 pr-8 ${Zn("sm")}`,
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
      /* @__PURE__ */ I("div", { className: "flex flex-wrap items-center gap-1", "data-glide-reset-actions": !0, children: [
        /* @__PURE__ */ p(
          qt,
          {
            variant: "subtle",
            size: "minimal",
            onClick: () => t.showAll(),
            disabled: u === 0 && r.layout.mode === "all",
            icon: /* @__PURE__ */ p(xo, { className: "w-3.5 h-3.5 shrink-0", "aria-hidden": !0 }),
            children: "Show all columns"
          }
        ),
        /* @__PURE__ */ p(
          qt,
          {
            variant: "subtle",
            size: "minimal",
            onClick: () => t.resetOrder(),
            icon: /* @__PURE__ */ p(ei, { className: "w-3.5 h-3.5 shrink-0", "aria-hidden": !0 }),
            children: "Reset order"
          }
        ),
        t.canResetWidths && /* @__PURE__ */ p(
          qt,
          {
            variant: "subtle",
            size: "minimal",
            onClick: () => t.resetWidths(),
            icon: /* @__PURE__ */ p(ei, { className: "w-3.5 h-3.5 shrink-0", "aria-hidden": !0 }),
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
        children: d.length === 0 ? /* @__PURE__ */ p("p", { className: "px-3 py-6 text-center text-xs text-[color:var(--ui-text-muted)]", "data-glide-column-search-empty": !0, children: e.trim() ? `No columns match “${e.trim()}”.` : "No columns." }) : d.map((E) => /* @__PURE__ */ I(Tt.Fragment, { children: [
          /* @__PURE__ */ p(
            "div",
            {
              "data-glide-zone": E.zone,
              className: "bg-[var(--ui-card-band)] px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-[color:var(--ui-text-faint)]",
              children: E.label
            }
          ),
          E.columns.map((k) => {
            const T = k.spec.key, A = k.spec.label, D = k.visible, Y = a.has(T), V = l.has(T), W = D && c <= 1, _ = $.draggingKey === T;
            return /* @__PURE__ */ I(
              "div",
              {
                ref: (Q) => {
                  Q ? m.current.set(T, Q) : m.current.delete(T);
                },
                "data-glide-order-row": T,
                "data-glide-column-row": T,
                "data-column-zone": E.zone,
                "data-column-visible": D ? "true" : "false",
                "data-dragging": _ ? "true" : void 0,
                "data-drop-target": $.draggingKey && $.overKey === T ? "true" : void 0,
                style: $.rowStyle(T),
                className: `flex items-center gap-2 px-2.5 py-1.5 text-xs hover:bg-[var(--ui-item-hover-bg)] ${_ ? "z-30 opacity-80 shadow-lg bg-[var(--ui-card-bg)]" : D ? "" : "opacity-60"}`,
                children: [
                  Y ? /* @__PURE__ */ p("span", { className: "w-6 shrink-0", "aria-hidden": !0 }) : /* @__PURE__ */ p(
                    dy,
                    {
                      ref: (Q) => {
                        Q ? g.current.set(T, Q) : g.current.delete(T);
                      },
                      label: A,
                      ...$.gripProps(T),
                      onKeyDown: (Q) => {
                        if (Q.key !== "ArrowUp" && Q.key !== "ArrowDown") return;
                        Q.preventDefault(), Q.stopPropagation();
                        const B = Q.key === "ArrowUp" ? -1 : 1;
                        h(T, B) && (i(T, B), N(T));
                      }
                    }
                  ),
                  Y ? /* @__PURE__ */ I("span", { className: "flex min-w-0 flex-1 items-center gap-1.5 font-medium text-[color:var(--ui-text-strong)]", children: [
                    /* @__PURE__ */ p("span", { className: "truncate", title: A, children: A }),
                    k.spec.group && /* @__PURE__ */ p("span", { className: "shrink-0 text-[10px] font-normal text-[color:var(--ui-text-faint)]", children: k.spec.group })
                  ] }) : /* @__PURE__ */ p(
                    dc,
                    {
                      variant: "plain",
                      checked: D,
                      disabled: W,
                      onChange: (Q) => t.toggleColumn(T, Q),
                      label: /* @__PURE__ */ I("span", { className: "flex min-w-0 items-center gap-1.5", children: [
                        /* @__PURE__ */ p("span", { className: `truncate ${D ? "text-[color:var(--ui-text-strong)]" : "text-[color:var(--ui-text-muted)]"}`, title: A, children: A }),
                        k.spec.group && /* @__PURE__ */ p("span", { className: "shrink-0 text-[10px] font-normal text-[color:var(--ui-text-faint)]", children: k.spec.group }),
                        !D && /* @__PURE__ */ p("span", { className: "shrink-0 rounded border border-[color:var(--ui-border)] px-1 py-0.5 text-[9px] uppercase tracking-wide text-[color:var(--ui-text-faint)]", children: "Hidden" })
                      ] }),
                      labelClassName: "min-w-0 flex-1 text-left",
                      className: "min-w-0 flex-1"
                    }
                  ),
                  Y ? /* @__PURE__ */ I("span", { className: "inline-flex shrink-0 items-center gap-1 text-[10px] text-[color:var(--ui-text-faint)]", children: [
                    /* @__PURE__ */ p(Td, { className: "w-3 h-3", "aria-hidden": !0 }),
                    " Pinned"
                  ] }) : k.spec.identity && /* @__PURE__ */ p(
                    qt,
                    {
                      variant: "subtle",
                      size: "minimal",
                      iconOnly: !0,
                      active: V,
                      disabled: !D,
                      onClick: () => t.setFrozen(T, !V),
                      "aria-label": V ? `Unfreeze ${A}` : `Freeze ${A}`,
                      title: V ? `Unfreeze ${A}` : `Freeze ${A}`,
                      children: V ? /* @__PURE__ */ p(Ad, { className: "w-3.5 h-3.5", "aria-hidden": !0 }) : /* @__PURE__ */ p(Rd, { className: "w-3.5 h-3.5", "aria-hidden": !0 })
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
function qu(t) {
  const e = Ky(t.presets), n = t.resolved.layout;
  let r = t.activePresetId ?? null;
  r === mn && n.mode !== "all" && (r = null), r === null && n.mode === "all" && (r = mn);
  const i = r ? e.find((o) => o.id === r) ?? null : null;
  return i ? { presets: e, activeId: i.id, label: i.name } : { presets: e, activeId: null, label: "Custom" };
}
function Yy(t, e, n) {
  const r = t.trim(), i = r.toLowerCase(), o = e.find((s) => s.builtin && s.name.trim().toLowerCase() === i);
  return o && o.id !== mn ? `“${o.name}” is reserved for the built-in view.` : _y(r, e, { excludeId: n });
}
function Uy({ open: t, onClose: e, model: n, theme: r }) {
  const i = rn(), o = r ?? (i == null ? void 0 : i.mode) ?? "dark", { specs: s, resolved: a, presets: l, activePresetId: c, canResetWidths: u } = n, [f, d] = ae(""), [h, m] = ae(!1), g = M(null), b = M(0), v = je(
    () => qu(n),
    [n.resolved, n.presets, n.activePresetId]
  ), y = a.hiddenCount, w = a.visibleKeys.length, S = je(
    () => v.presets.map((D) => ({
      id: D.id,
      name: D.name,
      builtin: !!D.builtin
    })),
    [v.presets]
  );
  de(() => {
    t && (d(""), m(!1), g.current = null);
  }, [t]);
  const N = ne((D) => {
    m(D), D || (g.current = null);
  }, []), C = ne((D) => {
    n.applyPreset(D);
  }, [n]), $ = ne(() => {
    b.current += 1;
    const D = `draft-view-${Date.now().toString(36)}-${b.current}`;
    return g.current = D, D;
  }, []), E = ne((D, Y) => {
    const V = v.presets.find((Q) => Q.id === D);
    if (V && (V.builtin || V.id === mn))
      return "Built-in views cannot be renamed.";
    const W = D === g.current && !V, _ = Yy(Y, v.presets, W ? null : D);
    if (_) return _;
    W ? (g.current = null, n.savePreset(Y.trim())) : n.renamePreset(D, Y.trim());
  }, [v.presets, n]), k = ne((D) => {
    const Y = v.presets.find((V) => V.id === D);
    !Y || Y.builtin || D === mn || n.deletePreset(D);
  }, [v.presets, n]), T = /* @__PURE__ */ I(ks, { children: [
    /* @__PURE__ */ p(
      "span",
      {
        className: "mr-auto text-[11px] text-[color:var(--ui-text-muted)]",
        "data-glide-hidden-count": y,
        children: y > 0 ? `${y} hidden · ${w} of ${s.length} columns shown` : `${s.length} column${s.length === 1 ? "" : "s"} shown`
      }
    ),
    /* @__PURE__ */ p(ar, { variant: "hero", onClick: e, children: "Done" })
  ] }), A = /* @__PURE__ */ I(
    qt,
    {
      variant: "subtle",
      size: "minimal",
      theme: o,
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
    Io,
    {
      open: t,
      onClose: e,
      title: "Columns",
      icon: /* @__PURE__ */ p(Kl, { className: "w-4 h-4" }),
      width: "max-w-[640px]",
      theme: r,
      footer: T,
      children: /* @__PURE__ */ I("div", { className: "p-4 sm:p-5 space-y-3", "data-glide-column-manager": !0, children: [
        /* @__PURE__ */ I("div", { className: "flex flex-wrap items-center gap-2", "data-glide-manager-view": !0, children: [
          /* @__PURE__ */ p("span", { className: "text-xs font-medium text-[color:var(--ui-text-muted)]", children: "View" }),
          /* @__PURE__ */ p(
            oh,
            {
              open: h,
              onClose: N,
              items: S,
              activeId: v.activeId ?? "",
              onSelect: C,
              onRename: E,
              onDelete: k,
              onCreate: $,
              closeOnSelect: !0,
              theme: o,
              label: "view",
              header: "Column views",
              itemLabel: "view",
              trigger: A
            }
          )
        ] }),
        /* @__PURE__ */ p(
          Vy,
          {
            model: n,
            query: f,
            onQueryChange: d
          }
        )
      ] })
    }
  );
}
function El() {
  const t = ji(Zs());
  return /* @__PURE__ */ p(kt.Separator, { className: t.separator });
}
function Mx({
  model: t,
  extraItems: e,
  reveal: n = !1,
  compact: r = !1,
  theme: i,
  align: o = "left",
  presenceAnchor: s,
  className: a = "",
  label: l = "View columns",
  testId: c
}) {
  const u = rn(), f = i ?? ((u == null ? void 0 : u.mode) === "dark" ? "dark" : "light"), d = f === "dark" ? "dark" : "light", [h, m] = ae(!1), [g, b] = ae(!1), v = M(null), { resolved: y, canResetWidths: w } = t, S = y.hiddenCount, N = je(
    () => qu(t),
    [t.resolved, t.presets, t.activePresetId]
  ), C = N.presets, $ = N.activeId, E = S > 0 ? /* @__PURE__ */ p(
    "span",
    {
      "data-glide-hidden-count": !0,
      className: "ml-1 inline-flex min-w-4 items-center justify-center rounded-full bg-[var(--ui-item-active-bg)] px-1 text-[10px] font-semibold tabular-nums text-[color:var(--ui-text-strong)]",
      children: S
    }
  ) : null, k = S > 0 ? `${l} — ${S} hidden` : l, T = ne(() => {
    m(!1), b(!0);
  }, []), A = ne(() => {
    var V;
    const Y = (V = v.current) == null ? void 0 : V.querySelector('button, [role="button"]');
    Y == null || Y.focus(), T();
  }, [T]), D = n ? /* @__PURE__ */ I(
    qt,
    {
      theme: d,
      variant: "subtle",
      title: k,
      "aria-label": k,
      icon: /* @__PURE__ */ p(xo, { className: "w-3.5 h-3.5 shrink-0" }),
      collapse: S === 0,
      revealOnHover: S === 0,
      ...s ? { "data-presence-anchor": s } : {},
      children: [
        "View",
        E,
        /* @__PURE__ */ p(Pn, { className: "w-3 h-3 shrink-0 text-[color:var(--ui-text-faint)]" })
      ]
    }
  ) : /* @__PURE__ */ I(
    qt,
    {
      theme: d,
      variant: "subtle",
      size: "minimal",
      title: k,
      "aria-label": k,
      icon: /* @__PURE__ */ p(xo, { className: "w-3.5 h-3.5 shrink-0" }),
      ...s ? { "data-presence-anchor": s } : {},
      children: [
        "View",
        E,
        /* @__PURE__ */ p(Pn, { className: "w-3 h-3 shrink-0 text-[color:var(--ui-text-faint)]" })
      ]
    }
  );
  return /* @__PURE__ */ I("span", { ref: v, className: `inline-flex ${a}`, "data-glide-view-menu": r ? "compact" : void 0, "data-testid": c, children: [
    /* @__PURE__ */ I(
      Wi,
      {
        open: h,
        onOpenChange: m,
        width: "w-64",
        theme: f,
        align: o,
        trigger: D,
        children: [
          /* @__PURE__ */ p(
            jr,
            {
              onClick: A,
              icon: /* @__PURE__ */ p(Kl, { className: "w-3.5 h-3.5 shrink-0" }),
              trailing: S > 0 ? /* @__PURE__ */ I("span", { "data-glide-hidden-count": !0, className: "text-[10px] tabular-nums text-[color:var(--ui-text-faint)]", children: [
                S,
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
              disabled: S === 0 && y.layout.mode === "all",
              icon: /* @__PURE__ */ p(xo, { className: "w-3.5 h-3.5 shrink-0" }),
              children: "Show all columns"
            }
          ),
          /* @__PURE__ */ p(
            jr,
            {
              onClick: () => {
                t.resetOrder(), w && t.resetWidths(), m(!1);
              },
              icon: /* @__PURE__ */ p(ei, { className: "w-3.5 h-3.5 shrink-0" }),
              children: w ? "Reset order & widths" : "Reset order"
            }
          ),
          /* @__PURE__ */ p(El, {}),
          /* @__PURE__ */ p(wc, { id: "glide-column-views", label: "Column views", width: "w-64", children: C.map((Y) => {
            const V = $ === Y.id;
            return /* @__PURE__ */ p(
              jr,
              {
                selected: V,
                onClick: () => {
                  t.applyPreset(Y.id), m(!1);
                },
                trailing: V ? /* @__PURE__ */ p(pr, { className: "w-3.5 h-3.5 shrink-0" }) : void 0,
                children: Y.name
              },
              Y.id
            );
          }) }),
          e ? /* @__PURE__ */ I(At, { children: [
            /* @__PURE__ */ p(El, {}),
            e
          ] }) : null
        ]
      }
    ),
    /* @__PURE__ */ p(
      Uy,
      {
        open: g,
        onClose: () => b(!1),
        model: t,
        theme: d
      }
    )
  ] });
}
function Li(t) {
  return `${t.rowKey}\0${t.colKey}`;
}
function zs(t) {
  const e = /* @__PURE__ */ new Map(), n = [...t.rowKeys], r = t.columns.map((a) => ({ ...a })), i = t.locked, o = new Set(n), s = new Map(r.map((a) => [a.key, a]));
  return {
    revision: t.revision,
    rowKeys: n,
    columns: r,
    ...i !== void 0 ? { locked: i } : {},
    readValue(a, l) {
      const c = Li({ rowKey: a, colKey: l });
      if (e.has(c)) return e.get(c);
      const u = o.has(a) && s.has(l) ? t.readValue(a, l) : void 0;
      return e.set(c, u), u;
    }
  };
}
function Hr(t) {
  const e = /* @__PURE__ */ new Map();
  for (const n of t) {
    const r = Li(n);
    e.has(r) && e.delete(r), e.set(r, n);
  }
  return [...e.values()];
}
function Wu(t, e) {
  const n = (c, u, f) => ({
    rowKey: c.rowKey,
    colKey: c.colKey,
    rawValue: u,
    provenance: f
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
  const r = e.rowKeys.indexOf(t.start.rowKey), i = e.columns.findIndex((c) => c.key === t.start.colKey);
  if (r < 0 || i < 0) return [];
  const o = Math.max(...t.values.map((c) => c.length)), s = t.rows !== void 0 ? Math.max(0, Math.trunc(t.rows)) : t.values.length, a = t.cols !== void 0 ? Math.max(0, Math.trunc(t.cols)) : o;
  if (s === 0 || a === 0) return [];
  const l = [];
  for (let c = 0; c < s; c++) {
    const u = r + c;
    if (u >= e.rowKeys.length) continue;
    const f = t.values[c % t.values.length] ?? [], d = f.length || 1;
    for (let h = 0; h < a; h++) {
      const m = i + h, g = e.columns[m];
      g && l.push({
        rowKey: e.rowKeys[u],
        colKey: g.key,
        rawValue: f[h % d] ?? "",
        provenance: "paste"
      });
    }
  }
  return Hr(l);
}
function Jy(t) {
  const e = t.drafts.map((s) => s.target), n = e.filter((s) => s.status === "valid"), r = e.filter((s) => s.status === "invalid"), i = e.filter((s) => s.status === "protected"), o = t.batchError === null && r.length === 0 && n.length > 0;
  return {
    kind: t.kind,
    revision: t.revision,
    targets: e,
    validTargets: n,
    invalidTargets: r,
    protectedTargets: i,
    diagnostics: t.diagnostics,
    batchError: t.batchError,
    ok: o
  };
}
function Vu(t, e, n, r, i = (o) => e.readValue(o.rowKey, o.colKey)) {
  const o = new Set(e.rowKeys), s = new Map(e.columns.map((d) => [d.key, d])), a = { kind: r, revision: e.revision, drafts: [], batchError: null, diagnostics: [] }, l = Hr(t);
  for (const d of l) {
    const h = Li(d), m = i(d), g = s.get(d.colKey), b = {
      rowKey: d.rowKey,
      colKey: d.colKey,
      key: h,
      rawValue: d.rawValue,
      provenance: d.provenance,
      baseline: m,
      status: "valid"
    };
    if (!o.has(d.rowKey) || !g) {
      const w = "Cell is no longer present.";
      a.drafts.push({
        target: { ...b, status: "invalid", code: "missing-target", message: w }
      }), a.diagnostics.push({ rowKey: d.rowKey, colKey: d.colKey, code: "missing-target", message: w, rawValue: d.rawValue });
      continue;
    }
    if (e.locked) {
      a.drafts.push({
        target: { ...b, status: "protected", code: "version-locked", message: "This version is locked." }
      });
      continue;
    }
    if (g.editable === !1) {
      a.drafts.push({
        target: { ...b, status: "protected", code: "column-readonly", message: "This column is protected." }
      });
      continue;
    }
    if (n.canEdit) {
      let w;
      try {
        w = n.canEdit(d, e);
      } catch {
        w = !1;
      }
      if (!(typeof w == "boolean" ? w : w.allowed)) {
        const N = typeof w == "boolean" ? "protected" : w.code ?? "protected", C = typeof w == "boolean" ? "This cell is protected." : w.message ?? "This cell is protected.";
        a.drafts.push({ target: { ...b, status: "protected", code: N, message: C } });
        continue;
      }
    }
    const v = {
      rowKey: d.rowKey,
      colKey: d.colKey,
      rawValue: d.rawValue,
      provenance: d.provenance,
      baseline: m,
      snapshot: e
    }, y = n.parse ? n.parse(d.rawValue, v) : { ok: !0, value: d.rawValue };
    if (!y.ok) {
      const w = y.code ?? "invalid-value";
      a.drafts.push({
        target: { ...b, status: "invalid", code: w, message: y.error }
      }), a.diagnostics.push({ rowKey: d.rowKey, colKey: d.colKey, code: w, message: y.error, rawValue: d.rawValue });
      continue;
    }
    a.drafts.push({
      target: { ...b, status: "valid", value: y.value },
      parsedEntry: { ...v, value: y.value }
    });
  }
  const c = a.drafts.flatMap((d) => d.parsedEntry ? [d.parsedEntry] : []);
  if (n.validateBatch && c.length > 0) {
    let d;
    try {
      d = n.validateBatch(c, { snapshot: e, kind: r });
    } catch (h) {
      d = { ok: !1, message: h instanceof Error ? h.message : String(h) };
    }
    if (d && !d.ok) {
      const h = d.issues ?? [];
      let m = !1;
      for (const g of h) {
        const b = g.rowKey ?? null, v = g.colKey ?? null, y = b !== null && v !== null ? a.drafts.find((w) => w.parsedEntry && w.target.rowKey === b && w.target.colKey === v) : void 0;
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
          a.batchError = d.message ?? g.message;
      }
      !m && !d.message && h.length === 0 ? a.batchError = "Edit operation rejected." : !m && d.message && (a.batchError = d.message);
    }
  }
  const u = Jy(a), f = a.drafts.flatMap((d) => d.parsedEntry ? [d.parsedEntry] : []);
  return n.preview && f.length > 0 && u.batchError === null && (u.preview = n.preview(u, f)), u;
}
function Gy(t, e, n = {}) {
  const r = zs(e), i = Wu(t, r);
  return Vu(i, r, n, t.kind, (o) => r.readValue(o.rowKey, o.colKey));
}
function Yu(t) {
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
function Ex(t, e, n) {
  var i;
  const r = Gy(t, e, n);
  return r.ok ? (n.commit(Yu(r)), { plan: r, committed: !0 }) : {
    plan: r,
    committed: !1,
    error: r.batchError ?? ((i = r.diagnostics[0]) == null ? void 0 : i.message) ?? (r.targets.length === 0 ? "Nothing to change." : void 0)
  };
}
function ps(t, e) {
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
function Xy(t, e) {
  if (t.length !== e.length) return !1;
  for (let n = 0; n < t.length; n++) if (t[n] !== e[n]) return !1;
  return !0;
}
function Tx(t, e) {
  let n = zs(t);
  const r = /* @__PURE__ */ new Map(), i = /* @__PURE__ */ new Set();
  let o = null, s = [], a = !1, l;
  const c = () => r.size === 0 ? ps(n.revision, o ?? "edit") : Vu(
    [...r.values()],
    n,
    e,
    o ?? "edit",
    (b) => n.readValue(b.rowKey, b.colKey)
  ), u = (b) => {
    const v = [];
    for (const y of b.targets)
      y.status !== "protected" && v.push(y.key);
    return v;
  }, f = (b) => {
    var y;
    const v = u(b);
    return Xy(v, s) ? s : (s = v, (y = e.onDirtyChange) == null || y.call(e, [...v]), v);
  }, d = () => {
    for (const b of [...i]) b();
  }, h = (b) => {
    l = { ...l, ...b };
  }, m = (b = l.status, v = l.conflict) => {
    const y = c(), w = f(y);
    return h({ plan: y, status: b, conflict: v, revision: n.revision, dirtyKeys: [...w] }), d(), y;
  };
  l = {
    status: "editing",
    revision: n.revision,
    plan: ps(n.revision, "edit"),
    dirtyKeys: [],
    conflict: null,
    error: null
  };
  const g = (b) => ({
    ok: !1,
    reason: b,
    plan: l.plan,
    ...l.plan.batchError ? { error: l.plan.batchError } : {}
  });
  return {
    getState: () => l,
    subscribe(b) {
      return i.add(b), () => {
        i.delete(b);
      };
    },
    stage(b) {
      if (l.status === "committed" || l.status === "cancelled")
        throw new Error("Edit session is finished.");
      const v = Wu(b, n);
      for (const y of v) {
        const w = Li(y);
        r.has(w) && r.delete(w), r.set(w, y);
      }
      return o = o === null || o === b.kind ? b.kind : "mixed", m();
    },
    remove(b) {
      return l.status === "committed" || l.status === "cancelled" || !r.delete(Li(b)) ? !1 : (m(), !0);
    },
    refresh(b) {
      return l.status === "committed" || l.status === "cancelled" ? l.plan : (n = zs(b), m("editing", null));
    },
    confirm(b) {
      var Y, V;
      if (a)
        return { ok: !1, reason: "busy", plan: l.plan };
      if (l.status === "committed")
        return { ok: !1, reason: "duplicate", plan: l.plan };
      if (l.status === "cancelled")
        return { ok: !1, reason: "cancelled", plan: l.plan };
      const v = l.plan;
      if (v.invalidTargets.length > 0 || v.batchError !== null) return g("invalid");
      if (v.validTargets.length === 0) return g("empty");
      const y = v.validTargets.map((W) => ({ rowKey: W.rowKey, colKey: W.colKey })), w = (W, _, Q = y, B) => ({
        kind: W,
        message: _,
        targets: Q,
        expectedRevision: n.revision,
        ...B !== void 0 ? { actualRevision: B } : {}
      });
      let S, N = !1;
      try {
        S = b ?? ((Y = e.getSnapshot) == null ? void 0 : Y.call(e));
      } catch {
        N = !0;
      }
      if (!S) {
        const W = w(
          "unavailable",
          N ? "The current cell state could not be read. Refresh before saving." : "Fresh cell state is required before saving. Refresh and try again."
        ), _ = l.status === "stale" && l.conflict ? l.conflict : W;
        return l = { ...l, status: "stale", conflict: _ }, d(), { ok: !1, reason: "conflict", conflict: _, plan: v };
      }
      const C = new Set(S.rowKeys), $ = new Map(S.columns.map((W) => [W.key, W]));
      if (S.locked) {
        const W = w("locked", "This version is locked.", y, S.revision);
        return l = { ...l, status: "stale", conflict: W }, d(), { ok: !1, reason: "conflict", conflict: W, plan: v };
      }
      const E = [], k = [], T = [];
      for (const W of v.validTargets) {
        const _ = { rowKey: W.rowKey, colKey: W.colKey }, Q = $.get(W.colKey);
        if (!C.has(W.rowKey) || !Q) {
          E.push(_);
          continue;
        }
        if (Q.editable === !1) {
          k.push(_);
          continue;
        }
        if (e.canEdit) {
          let te;
          try {
            te = e.canEdit(_, S);
          } catch {
            te = !1;
          }
          if (!(typeof te == "boolean" ? te : te.allowed)) {
            k.push(_);
            continue;
          }
        }
        const B = S.readValue(W.rowKey, W.colKey);
        Object.is(B, W.baseline) || T.push(_);
      }
      let A = null;
      if (E.length > 0 ? A = w("missing-target", "Some target cells were moved or removed. Review the refreshed draft.", E, S.revision) : k.length > 0 ? A = w("permission", "Some target cells are no longer editable.", k, S.revision) : T.length > 0 ? A = w("baseline", "The underlying values changed since this edit began.", T, S.revision) : S.revision !== n.revision && (A = w("revision", "The grid changed since this edit began. Review the refreshed draft.", y, S.revision)), A)
        return l = { ...l, status: "stale", conflict: A }, d(), { ok: !1, reason: "conflict", conflict: A, plan: v };
      const D = Yu(v);
      a = !0;
      try {
        e.commit(D);
      } catch (W) {
        a = !1;
        const _ = W instanceof Error ? W.message : String(W);
        return l = { ...l, error: _ }, d(), { ok: !1, reason: "commit-failed", error: _, plan: v };
      }
      return a = !1, s = [], (V = e.onDirtyChange) == null || V.call(e, []), l = {
        ...l,
        status: "committed",
        conflict: null,
        error: null,
        dirtyKeys: []
      }, d(), { ok: !0, batch: D, plan: v };
    },
    cancel() {
      var v;
      if (l.status === "committed" || l.status === "cancelled") return;
      r.clear(), o = null;
      const b = s.length > 0;
      s = [], b && ((v = e.onDirtyChange) == null || v.call(e, [])), l = {
        status: "cancelled",
        revision: n.revision,
        plan: ps(n.revision, "edit"),
        dirtyKeys: [],
        conflict: null,
        error: null
      }, d();
    }
  };
}
const Zy = [
  "draft",
  "detail",
  "structural",
  "action",
  "inert"
];
function Qy(t) {
  return !!t && typeof t == "object" && typeof t.has == "function";
}
function go(t, e) {
  const n = [];
  if (!Qy(t)) {
    if (Array.isArray(t))
      for (const r of t)
        Number.isInteger(r) && r >= 0 && r < e && n.push(r);
    return n;
  }
  for (const r of t)
    Number.isInteger(r) && r >= 0 && r < e && n.push(r);
  return n;
}
function yo(t, e, n, r) {
  const i = [...new Set(t)].sort((a, l) => a - l), o = [];
  let s = 0;
  for (; s < i.length; ) {
    let a = s;
    for (; a + 1 < i.length && i[a + 1] === i[a] + 1; ) a++;
    const l = i[s], c = i[a] - i[s] + 1;
    e === "rows" ? o.push({ x: 0, y: l, width: r, height: c }) : o.push({ x: l, y: 0, width: c, height: n }), s = a + 1;
  }
  return o;
}
function ev(t, e, n) {
  if (!t || e <= 0 || n <= 0) return [];
  const r = [];
  if ("ranges" in t) {
    for (const o of t.ranges ?? []) r.push(o);
    r.push(...yo(go(t.rows, e), "rows", e, n)), r.push(...yo(go(t.columns, n), "columns", e, n));
  } else {
    const o = t, s = o.current;
    s != null && s.range && s.range.width > 0 && s.range.height > 0 && r.push(s.range);
    for (const a of (s == null ? void 0 : s.rangeStack) ?? [])
      a && a.width > 0 && a.height > 0 && r.push(a);
    r.push(...yo(go(o.rows, e), "rows", e, n)), r.push(...yo(go(o.columns, n), "columns", e, n));
  }
  const i = [];
  for (const o of r) {
    const s = Math.max(0, Math.trunc(o.x)), a = Math.max(0, Math.trunc(o.y)), l = Math.min(n, Math.trunc(o.x) + Math.trunc(o.width)) - s, c = Math.min(e, Math.trunc(o.y) + Math.trunc(o.height)) - a;
    l > 0 && c > 0 && i.push({ x: s, y: a, width: l, height: c });
  }
  return i;
}
function* Uu(t, e) {
  const n = e.rowKeys.length, r = e.columns.length, i = ev(t, n, r);
  if (i.length === 0) return;
  const o = /* @__PURE__ */ new Set(), s = /* @__PURE__ */ new Map();
  for (const a of e.merged ?? []) {
    const l = Math.max(0, Math.trunc(a.x)), c = Math.max(0, Math.trunc(a.y)), u = Math.trunc(a.width), f = Math.trunc(a.height);
    if (u <= 0 || f <= 0 || l >= r || c >= n) continue;
    const d = c * r + l;
    for (let h = c; h < Math.min(n, c + f); h++)
      for (let m = l; m < Math.min(r, l + u); m++) {
        if (h === c && m === l) continue;
        const g = h * r + m;
        s.has(g) || s.set(g, d);
      }
  }
  for (const a of i) {
    const l = Math.min(n, a.y + a.height), c = Math.min(r, a.x + a.width);
    for (let u = a.y; u < l; u++)
      for (let f = a.x; f < c; f++) {
        const d = u * r + f;
        o.has(d) || (o.add(d), yield { rowIndex: u, colIndex: f, mergedCovered: s.has(d) });
      }
  }
}
function tv(t, e) {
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
function Ju(t, e) {
  const { bounds: n, revision: r, readCell: i, reducers: o } = t, s = n.hiddenRows instanceof Set ? n.hiddenRows : new Set(n.hiddenRows ?? []), a = new Set(e.excludedRoles ?? Zy), l = o.map((b) => b.init()), c = new Array(o.length).fill(0), u = new Array(o.length).fill(0);
  let f = 0, d = 0, h = 0, m = 0, g = null;
  return {
    addCell(b) {
      f++;
      const v = n.columns[b.colIndex];
      if (s.has(b.rowIndex) || !n.includeHiddenColumns && (v == null ? void 0 : v.hidden) === !0 || b.mergedCovered)
        return d++, { ok: !0 };
      const w = {
        rowKey: n.rowKeys[b.rowIndex],
        colKey: v.key,
        rowIndex: b.rowIndex,
        colIndex: b.colIndex
      };
      let S;
      try {
        S = i(w);
      } catch (C) {
        return g = C instanceof Error ? C.message : String(C), { ok: !1, error: g };
      }
      const N = tv(S, w);
      if (!N || N.role !== void 0 && a.has(N.role))
        return d++, { ok: !0 };
      h++, N.error !== void 0 && m++;
      for (let C = 0; C < o.length; C++) {
        const $ = o[C];
        let E = !1;
        try {
          E = $.accepts(N);
        } catch {
          E = !1;
        }
        if (!E) {
          u[C]++;
          continue;
        }
        c[C]++;
        try {
          l[C] = $.add(l[C], N);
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
          selectedCells: f,
          eligibleCells: 0,
          skippedCells: 0,
          errorCells: 0,
          stats: [],
          error: g
        };
      const b = o.map((v, y) => {
        const w = v.id;
        try {
          const S = v.finish(l[y]), N = c[y], C = S.status ?? (S.value === null ? N === 0 ? "empty" : "error" : "ok");
          return {
            id: w,
            value: S.value,
            ...S.unit !== void 0 ? { unit: S.unit } : {},
            contributing: N,
            skipped: u[y],
            status: C,
            ...S.error !== void 0 ? { error: S.error } : {}
          };
        } catch (S) {
          return {
            id: w,
            value: null,
            contributing: c[y],
            skipped: u[y],
            status: "error",
            error: S instanceof Error ? S.message : String(S)
          };
        }
      });
      return {
        revision: r,
        status: h === 0 ? "empty" : "ready",
        selectedCells: f,
        eligibleCells: h,
        skippedCells: d,
        errorCells: m,
        stats: b
      };
    }
  };
}
function nv(t, e = {}) {
  var a, l;
  const { selection: n, bounds: r } = t, i = Math.max(1, Math.trunc(e.checkEvery ?? 512)), o = Ju(t, e);
  let s = 0;
  for (const c of Uu(n, r)) {
    if (s++, s % i === 0 && ((a = e.shouldCancel) != null && a.call(e))) return o.cancelled();
    if (!o.addCell(c).ok) return o.result();
    if (s % i === 0 && ((l = e.shouldCancel) != null && l.call(e))) return o.cancelled();
  }
  return o.result();
}
function Ui(t, e) {
  return t.error !== void 0 || t.blank === !0 || typeof t.value != "number" || !Number.isFinite(t.value) || e.kind !== void 0 && t.kind !== e.kind || e.unit !== void 0 && t.unit !== e.unit ? !1 : e.accepts ? e.accepts(t) : !0;
}
function Gu() {
  return { sum: 0, count: 0, unitKey: null, mixed: !1 };
}
function Xu(t, e) {
  const n = e.unit ?? "";
  let r = t.mixed, i = t.unitKey, o = t.unit;
  return i === null ? (i = n, o = e.unit) : i !== n && (r = !0), {
    sum: t.sum + e.value,
    count: t.count + 1,
    unitKey: i,
    ...o !== void 0 ? { unit: o } : {},
    mixed: r
  };
}
function rv(t = {}) {
  const e = t.accepts ?? ((n) => n.error === void 0 && n.blank !== !0 && n.value !== null && n.value !== void 0);
  return {
    id: t.id ?? "count",
    accepts: e,
    init: () => 0,
    add: (n) => n + 1,
    finish: (n) => ({ value: n, status: n === 0 ? "empty" : "ok" })
  };
}
function iv(t = {}) {
  return {
    id: t.id ?? "sum",
    accepts: (e) => Ui(e, t),
    init: Gu,
    add: Xu,
    finish: (e) => e.mixed ? { value: null, status: "mixed" } : e.count === 0 ? { value: null, status: "empty" } : { value: e.sum, ...e.unit !== void 0 ? { unit: e.unit } : {} }
  };
}
function ov(t = {}) {
  return {
    id: t.id ?? "mean",
    accepts: (e) => Ui(e, t),
    init: Gu,
    add: Xu,
    finish: (e) => e.mixed ? { value: null, status: "mixed" } : e.count === 0 ? { value: null, status: "empty" } : {
      value: e.sum / e.count,
      ...e.unit !== void 0 ? { unit: e.unit } : {}
    }
  };
}
function Zu(t, e) {
  return {
    id: e.id ?? t,
    accepts: (n) => Ui(n, e),
    init: () => ({ value: null, count: 0, unitKey: null, mixed: !1 }),
    add(n, r) {
      const i = r.value, o = r.unit ?? "";
      let s = n.unitKey, a = n.unit, l = n.mixed;
      return s === null ? (s = o, a = r.unit) : s !== o && (l = !0), {
        value: n.value === null ? i : t === "min" ? Math.min(n.value, i) : Math.max(n.value, i),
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
function sv(t = {}) {
  return Zu("min", t);
}
function av(t = {}) {
  return Zu("max", t);
}
function lv(t = {}) {
  return {
    id: t.id ?? "range",
    accepts: (e) => Ui(e, t),
    init: () => ({ min: null, max: null, count: 0, unitKey: null, mixed: !1 }),
    add(e, n) {
      const r = n.value, i = n.unit ?? "";
      let o = e.unitKey, s = e.unit, a = e.mixed;
      return o === null ? (o = i, s = n.unit) : o !== i && (a = !0), {
        min: e.min === null ? r : Math.min(e.min, r),
        max: e.max === null ? r : Math.max(e.max, r),
        count: e.count + 1,
        unitKey: o,
        ...s !== void 0 ? { unit: s } : {},
        mixed: a
      };
    },
    finish(e) {
      return e.mixed ? { value: null, status: "mixed" } : e.count === 0 || e.min === null || e.max === null ? { value: null, status: "empty" } : { value: e.max - e.min, ...e.unit !== void 0 ? { unit: e.unit } : {} };
    }
  };
}
function Ax(t = {}) {
  const e = Math.max(1, Math.trunc(t.maxValues ?? 1e5));
  return {
    id: t.id ?? "median",
    accepts: (n) => Ui(n, t),
    init: () => ({ values: [], count: 0, overflow: !1, limit: e, unitKey: null, mixed: !1 }),
    add(n, r) {
      const i = r.unit ?? "";
      let o = n.unitKey, s = n.unit, a = n.mixed;
      o === null ? (o = i, s = r.unit) : o !== i && (a = !0);
      const l = n.overflow || n.values.length >= e;
      return {
        ...n,
        values: l ? n.values : [...n.values, r.value],
        count: n.count + 1,
        overflow: l,
        unitKey: o,
        ...s !== void 0 ? { unit: s } : {},
        mixed: a
      };
    },
    finish(n) {
      if (n.mixed) return { value: null, status: "mixed" };
      if (n.overflow)
        return { value: null, status: "error", error: `Too many values for median (limit ${n.limit}).` };
      if (n.count === 0) return { value: null, status: "empty" };
      const r = [...n.values].sort((s, a) => s - a), i = Math.floor(r.length / 2);
      return { value: r.length % 2 === 1 ? r[i] : (r[i - 1] + r[i]) / 2, ...n.unit !== void 0 ? { unit: n.unit } : {} };
    }
  };
}
function Tl(t) {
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
function Rx(t = {}) {
  const e = Math.max(1, Math.trunc(t.maxDistinct ?? 5e4)), n = t.accepts ?? ((i) => i.error === void 0 && i.blank !== !0 && i.value !== null && i.value !== void 0), r = t.keyOf ?? ((i) => Tl(i.value));
  return {
    id: t.id ?? "unique",
    accepts: n,
    init: () => ({ keys: /* @__PURE__ */ new Set(), count: 0, overflow: !1, limit: e }),
    add(i, o) {
      if (i.overflow) return { ...i, count: i.count + 1 };
      let s;
      try {
        s = r(o);
      } catch {
        s = void 0;
      }
      const a = typeof s == "string" ? s : Tl(s);
      if (i.keys.has(a)) return { ...i, count: i.count + 1 };
      if (i.keys.size >= i.limit) return { ...i, count: i.count + 1, overflow: !0 };
      const l = new Set(i.keys);
      return l.add(a), { ...i, keys: l, count: i.count + 1, overflow: !1 };
    },
    finish(i) {
      return i.overflow ? { value: null, status: "error", error: `Too many distinct values (limit ${i.limit}).` } : { value: i.keys.size, status: i.count === 0 ? "empty" : "ok" };
    }
  };
}
function Ix(t = {}) {
  const e = [], n = (r, i) => r ?? i;
  return n(t.count, !0) && e.push(rv()), n(t.sum, !0) && e.push(iv()), n(t.mean, !0) && e.push(ov()), n(t.min, !0) && e.push(sv()), n(t.max, !0) && e.push(av()), n(t.range, !0) && e.push(lv()), e;
}
function cv(t, e = {}) {
  const n = Math.max(1, Math.trunc(e.chunkSize ?? 2e3)), r = e.schedule ?? ((l) => setTimeout(l, 0));
  let i = !1;
  const o = () => {
    var l;
    return i || (((l = e.isCancelled) == null ? void 0 : l.call(e)) ?? !1);
  }, s = Ju(t, e);
  return {
    promise: new Promise((l) => {
      if (o()) {
        l(s.cancelled());
        return;
      }
      const c = Uu(t.selection, t.bounds), u = () => {
        var h, m;
        if (o()) {
          l(s.cancelled());
          return;
        }
        const f = Date.now();
        let d = 0;
        for (; d < n; ) {
          const g = c.next();
          if (g.done) {
            const v = s.result();
            if (o()) {
              l(s.cancelled());
              return;
            }
            (h = e.onDone) == null || h.call(e, v), l(v);
            return;
          }
          if (d++, !s.addCell(g.value).ok) {
            const v = s.result();
            o() || (m = e.onDone) == null || m.call(e, v), l(v);
            return;
          }
          if (Date.now() - f > 12) break;
        }
        r(u);
      };
      r(u);
    }),
    cancel() {
      i = !0;
    }
  };
}
function Al(t) {
  return t.status === "cancelled" ? { status: "idle", result: null } : {
    status: t.status === "error" ? "error" : t.status === "empty" ? "empty" : "ready",
    result: t,
    ...t.error !== void 0 ? { error: t.error } : {}
  };
}
function $x(t, e = {}) {
  const n = e.enabled ?? !0, r = e.chunked ?? !0, i = e.chunkSize, [o, s] = ae({ status: "idle", result: null });
  return de(() => {
    if (!n || !t) {
      s({ status: "idle", result: null });
      return;
    }
    let a = !0;
    if (s({ status: "pending", result: null }), !r) {
      const c = nv(t);
      return s(Al(c)), () => {
        a = !1;
      };
    }
    const l = cv(t, {
      ...i !== void 0 ? { chunkSize: i } : {},
      isCancelled: () => !a,
      onDone: (c) => {
        a && s(Al(c));
      }
    });
    return () => {
      a = !1, l.cancel();
    };
  }, [t, n, r, i]), o;
}
function uv(t) {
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
const vo = "inline-flex items-center gap-x-3 gap-y-1 rounded-[var(--ui-radius-btn)] border border-zinc-200/80 bg-white/95 px-2.5 py-1 text-xs text-zinc-700 shadow-sm dark:border-zinc-700 dark:bg-zinc-900/95 dark:text-zinc-200";
function Dx({
  state: t,
  format: e = uv,
  ariaLabel: n = "Selection summary",
  emptyLabel: r = "No values selected",
  pendingLabel: i = "Calculating…",
  errorLabel: o = "Summary unavailable",
  copyLabel: s,
  onCopy: a,
  hideCopy: l = !1,
  className: c = "",
  testId: u
}) {
  var S;
  const { icon: f, box: d } = Bi(), [h, m] = ae(null), g = M(null);
  if (de(() => () => {
    g.current && clearTimeout(g.current);
  }, []), t.status === "idle") return null;
  const b = u ? { "data-testid": u } : {};
  if (t.status === "pending")
    return /* @__PURE__ */ p(
      "div",
      {
        ...b,
        role: "status",
        "aria-label": n,
        "aria-busy": "true",
        "data-stats-status": "pending",
        className: `${vo} ${c}`,
        children: /* @__PURE__ */ p("span", { className: "text-[color:var(--ui-text-faint)]", children: i })
      }
    );
  if (t.status === "error" || !t.result) {
    const N = t.error ?? ((S = t.result) == null ? void 0 : S.error) ?? o;
    return /* @__PURE__ */ p(
      "div",
      {
        ...b,
        role: "status",
        "aria-label": n,
        "data-stats-status": "error",
        className: `${vo} ${c}`,
        children: /* @__PURE__ */ p("span", { className: "text-red-600 dark:text-red-400", role: "alert", children: N })
      }
    );
  }
  const v = t.result, y = t.status === "empty" ? [] : v.stats.filter((N) => N.status !== "empty" && N.contributing > 0).map((N) => {
    const C = e(N, v);
    return { stat: N, view: typeof C == "string" ? { text: C } : C };
  }).filter((N) => N.view.text.trim().length > 0);
  if (y.length === 0)
    return /* @__PURE__ */ p(
      "div",
      {
        ...b,
        role: "status",
        "aria-label": n,
        "data-stats-status": "empty",
        className: `${vo} ${c}`,
        children: /* @__PURE__ */ p("span", { className: "text-[color:var(--ui-text-faint)]", children: r })
      }
    );
  const w = (N, C) => {
    var E;
    const $ = C.copyText ?? C.text;
    try {
      a ? a($, N) : (E = navigator.clipboard) == null || E.writeText($).catch(() => {
      });
    } catch {
    }
    m(N.id), g.current && clearTimeout(g.current), g.current = setTimeout(() => {
      g.current = null, m(null);
    }, 1200);
  };
  return /* @__PURE__ */ p(
    "div",
    {
      ...b,
      role: "status",
      "aria-label": n,
      "data-stats-status": "ready",
      className: `${vo} flex-wrap ${c}`,
      children: y.map(({ stat: N, view: C }) => {
        const $ = !l && C.copyable !== !1 && (C.copyText ?? C.text).length > 0, E = h === N.id;
        return /* @__PURE__ */ I(
          "span",
          {
            "data-stat-id": N.id,
            "data-stat-status": N.status,
            className: "inline-flex items-center gap-1.5",
            children: [
              /* @__PURE__ */ p(
                "span",
                {
                  "aria-label": C.ariaLabel,
                  className: N.status === "error" ? "tabular-nums text-red-600 dark:text-red-400" : N.status === "mixed" ? "tabular-nums text-amber-700 dark:text-amber-400" : "tabular-nums text-[color:var(--ui-text)]",
                  children: C.text
                }
              ),
              $ && /* @__PURE__ */ p(
                "button",
                {
                  type: "button",
                  "aria-label": E ? "Copied" : s ? s(N) : `Copy ${N.id}`,
                  title: E ? "Copied" : "Copy value",
                  "data-copy-stat": N.id,
                  onMouseDown: (k) => k.preventDefault(),
                  onClick: () => w(N, C),
                  className: "inline-flex items-center justify-center rounded text-[color:var(--ui-text-faint)] hover:text-[color:var(--ui-text)] hover:bg-black/5 dark:hover:bg-white/10",
                  style: { width: d, height: d },
                  children: E ? /* @__PURE__ */ p(pr, { size: f, strokeWidth: 2, "aria-hidden": !0 }) : /* @__PURE__ */ p(Hl, { size: f, strokeWidth: 2, "aria-hidden": !0 })
                }
              )
            ]
          },
          N.id
        );
      })
    }
  );
}
function dv(t) {
  var o, s;
  const e = (o = t.rawOverride) == null ? void 0 : o.trim(), n = (s = t.explanation) == null ? void 0 : s.trim(), r = t.origin, i = t.canReset ?? (r === "explicit" || r === "relative");
  return {
    value: t.value,
    origin: r,
    ...e ? { rawOverride: e } : {},
    ...n ? { explanation: n } : {},
    canReset: i,
    ...t.resetLabel ? { resetLabel: t.resetLabel } : {},
    ...t.sourceKey ? { sourceKey: t.sourceKey } : {}
  };
}
function Lx(t) {
  const e = t.origin ?? (t.relative ? "relative" : t.overridden ? "explicit" : t.inherited ? "inherited" : "computed"), n = e === "explicit" || e === "relative", r = t.canReset ?? (t.overridden !== void 0 || t.relative !== void 0 ? t.overridden === !0 || t.relative === !0 : n);
  return dv({
    value: t.value,
    origin: e,
    ...t.rawOverride !== void 0 ? { rawOverride: t.rawOverride } : {},
    ...t.explanation !== void 0 ? { explanation: t.explanation } : {},
    canReset: r,
    ...t.resetLabel !== void 0 ? { resetLabel: t.resetLabel } : {},
    ...t.sourceKey !== void 0 ? { sourceKey: t.sourceKey } : {}
  });
}
const Qu = {
  computed: "Computed",
  inherited: "Inherited",
  default: "Default",
  explicit: "Explicit value",
  relative: "Relative override"
};
function Px(t) {
  return Qu[t];
}
function fv(t) {
  var a, l;
  const e = t.origin === "computed" || t.origin === "inherited" || t.origin === "default", n = t.origin === "relative", r = Qu[t.origin], i = (a = t.explanation) == null ? void 0 : a.trim(), o = (l = t.rawOverride) == null ? void 0 : l.trim();
  let s = i || r;
  if (o) {
    const c = n ? "expression" : "override";
    s.includes(o) || (s = `${s} · ${c}: ${o}`);
  }
  return {
    tone: e ? "muted" : "normal",
    showExpression: n,
    originLabel: r,
    sourceText: s
  };
}
function hv(t) {
  return t.canReset === !0;
}
function pv(t) {
  var e;
  return ((e = t.resetLabel) == null ? void 0 : e.trim()) || "Reset to calculated";
}
function mv(t) {
  return t == null ? "" : String(t);
}
function zx({
  ghost: t,
  format: e = mv,
  onReset: n,
  resetLabel: r,
  expressionIndicator: i = "±",
  ariaLabel: o,
  testId: s,
  className: a = ""
}) {
  const { icon: l, box: c } = Bi(), u = fv(t), f = e(t.value), d = u.tone === "muted" ? "text-[color:var(--ui-text-muted)]" : "text-[color:var(--ui-text)]", h = !!n && hv(t), m = r || pv(t), g = /* @__PURE__ */ I(
    "span",
    {
      tabIndex: 0,
      "data-ghost-origin": t.origin,
      "data-ghost-tone": u.tone,
      "data-ghost-relative": u.showExpression ? "true" : void 0,
      ...o ? { "aria-label": o } : {},
      title: u.sourceText,
      className: `inline-flex items-center gap-1 rounded-[var(--ui-radius-btn)] outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[color:var(--ui-accent-focus)] ${d}`,
      children: [
        /* @__PURE__ */ p("span", { className: "tabular-nums", children: f }),
        u.showExpression && i !== !1 && /* @__PURE__ */ p(
          "span",
          {
            "data-ghost-indicator": !0,
            "aria-hidden": "true",
            className: "text-[0.7em] leading-none text-[color:var(--ui-text-muted)]",
            children: i
          }
        )
      ]
    }
  );
  return /* @__PURE__ */ I(
    "span",
    {
      "data-ghost-root": !0,
      "data-ghost-origin": t.origin,
      "data-ghost-muted": u.tone === "muted" ? "true" : void 0,
      ...s ? { "data-testid": s } : {},
      className: `inline-flex items-center gap-1 ${a}`,
      children: [
        u.sourceText ? /* @__PURE__ */ p(xr, { content: u.sourceText, children: g }) : g,
        h && /* @__PURE__ */ p(
          "button",
          {
            type: "button",
            "aria-label": m,
            title: m,
            "data-ghost-reset": !0,
            onMouseDown: (b) => b.preventDefault(),
            onClick: () => n == null ? void 0 : n(t),
            className: "inline-flex items-center justify-center rounded text-[color:var(--ui-text-faint)] hover:text-[color:var(--ui-text)] hover:bg-black/5 dark:hover:bg-white/10",
            style: { width: c, height: c },
            children: /* @__PURE__ */ p(ei, { size: l, strokeWidth: 2, "aria-hidden": "true" })
          }
        )
      ]
    }
  );
}
const ba = {
  date: ["+", "-"],
  clock: ["+", "-"],
  duration: ["+", "-", "*", "/"]
};
function St(t, e) {
  return { status: "invalid", code: t, message: e };
}
function Rl(t, e, n) {
  return t < An || t > Rn ? St("out-of-range", `Date must be between ${An} and ${Rn}.`) : e < 0 || e > 11 || n < 1 || n > Tr(t, e) ? St("invalid", "Enter a valid date.") : { status: "valid", value: Kn(t, e, n) };
}
function gv(t, e = {}) {
  const n = String(t ?? "").trim();
  if (!n) return { status: "empty" };
  const r = /^(\d{4})-(\d{2})-(\d{2})$/.exec(n);
  if (r) {
    const u = Number(r[1]), f = Number(r[2]) - 1, d = Number(r[3]);
    return f < 0 || f > 11 || d < 1 || d > Tr(u, f) ? St("invalid", "Enter a valid date.") : Rl(u, f, d);
  }
  const i = /^(\d{1,2})[/.](\d{1,2})[/.](\d{4})$/.exec(n);
  if (!i) return St("invalid", "Enter a date as YYYY-MM-DD.");
  if (!e.order)
    return St("ambiguous-date", "Enter dates as YYYY-MM-DD or configure a local date order.");
  const o = Number(i[1]), s = Number(i[2]), a = Number(i[3]), l = e.order === "dmy" ? o : s, c = e.order === "dmy" ? s - 1 : o - 1;
  return c < 0 || c > 11 || l < 1 || l > Tr(a, c) ? St("invalid", "Enter a valid date.") : Rl(a, c, l);
}
function Ox(t, e = "iso") {
  const n = Nr(t);
  if (!n) return t;
  const r = String(n.year), i = String(n.month + 1).padStart(2, "0"), o = String(n.day).padStart(2, "0");
  switch (e) {
    case "dmy":
      return `${o}/${i}/${r}`;
    case "mdy":
      return `${i}/${o}/${r}`;
    default:
      return `${r}-${i}-${o}`;
  }
}
function yv(t) {
  const e = String(t ?? "").trim().toLowerCase();
  if (!e) return { status: "empty" };
  if (/^\s*[+-]/.test(e)) return St("invalid", "Enter a calendar offset like 1d, 2w or 1mo.");
  if (/\d\s*h(?!\w)|\d\s*m(?!o)/.test(e))
    return St("date-time-unit", "Dates accept calendar offsets (d, w, mo, y), not elapsed hours or minutes.");
  const n = e.replace(/\s+and\s+/g, " ").trim(), r = /(\d+)\s*(mo|[dwy])/g;
  let i = 0, o = 0, s = 0, a = 0, l;
  for (; (l = r.exec(n)) !== null; ) {
    if (n.slice(a, l.index).trim() !== "")
      return St("invalid", "Enter a calendar offset like 1d, 2w or 1mo.");
    s++;
    const c = Number(l[1]);
    if (!Number.isSafeInteger(c)) return St("invalid", "Enter a calendar offset like 1d, 2w or 1mo.");
    switch (l[2]) {
      case "mo":
        i += c;
        break;
      case "y":
        i += c * 12;
        break;
      case "w":
        o += c * 7;
        break;
      case "d":
        o += c;
        break;
    }
    a = l.index + l[0].length;
  }
  return s === 0 || n.slice(a).trim() !== "" ? St("invalid", "Enter a calendar offset like 1d, 2w or 1mo.") : !Number.isSafeInteger(i) || !Number.isSafeInteger(o) ? St("invalid", "Calendar offset is too large.") : { status: "valid", value: { months: i, days: o } };
}
function ed(t, e) {
  const n = Nr(t);
  if (!n) return St("invalid", "Enter a valid ISO date.");
  if (n.year < An || n.year > Rn)
    return St("out-of-range", `Date must be between ${An} and ${Rn}.`);
  let r = n;
  if (e.months !== 0) {
    const i = Ss(r, e.months);
    if (!i) return St("out-of-range", `Date must be between ${An} and ${Rn}.`);
    r = i;
  }
  if (e.days !== 0) {
    const i = br(r, e.days);
    if (!i) return St("out-of-range", `Date must be between ${An} and ${Rn}.`);
    r = i;
  }
  return { status: "valid", value: Kn(r.year, r.month, r.day) };
}
const vv = /^([01]\d|2[0-3]):([0-5]\d)$/;
function bv(t) {
  const e = String(t ?? "").trim().toLowerCase();
  if (!e) return { status: "empty" };
  if (e.startsWith("+") || e.startsWith("-"))
    return St("invalid-clock", "Enter a concrete clock time like 7:30 or 19:30.");
  const n = /^(\d{1,2})(?:[:.]?(\d{2}))?\s*(am|pm|a|p)?$/.exec(e);
  if (!n) return St("invalid-clock", "Enter a clock time like 7:30, 730 or 19:30.");
  let r = Number(n[1]);
  const i = n[2] !== void 0 ? Number(n[2]) : 0;
  if (!Number.isInteger(r) || i > 59)
    return St("invalid-clock", "Enter a valid clock time.");
  const o = n[3];
  if (o) {
    if (r < 1 || r > 12) return St("invalid-clock", "AM/PM clock hours run 1–12.");
    o.startsWith("p") && r !== 12 && (r += 12), o.startsWith("a") && r === 12 && (r = 0);
  } else if (r > 23)
    return St("invalid-clock", "Enter a clock time between 00:00 and 23:59.");
  return { status: "valid", value: `${String(r).padStart(2, "0")}:${String(i).padStart(2, "0")}` };
}
function td(t) {
  const e = vv.exec(String(t ?? "").trim());
  return e ? Number(e[1]) * 60 + Number(e[2]) : null;
}
function xv(t, e = "24h") {
  const n = td(t);
  if (n === null) return String(t ?? "");
  const r = Math.floor(n / 60), i = n % 60;
  return e === "12h" ? `${r % 12 || 12}:${String(i).padStart(2, "0")} ${r < 12 ? "AM" : "PM"}` : `${String(r).padStart(2, "0")}:${String(i).padStart(2, "0")}`;
}
function wv(t, e) {
  const n = td(t);
  if (n === null || !Number.isFinite(e)) return null;
  const r = n + e, i = Math.floor(r / 1440), o = (r % 1440 + 1440) % 1440, s = Math.floor(o / 60), a = o % 60;
  return {
    time: `${String(s).padStart(2, "0")}:${String(a).padStart(2, "0")}`,
    dayCarry: i,
    totalMinutes: r
  };
}
function xa(t, e = {}) {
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
  const i = n.replace(/\s+and\s+/g, " ").trim();
  if (/^\d+$/.test(i)) {
    const a = Number(i);
    return Number.isSafeInteger(a) ? { status: "valid", value: r * a } : St("invalid-duration", "Duration is too large.");
  }
  const o = /^(\d+)\s*m$/.exec(i);
  if (o) {
    const a = Number(o[1]);
    return Number.isSafeInteger(a) ? { status: "valid", value: r * a } : St("invalid-duration", "Duration is too large.");
  }
  const s = /^(\d+)\s*h(?:\s*(\d+)\s*m?)?$/.exec(i);
  if (s) {
    const a = Number(s[1]), l = s[2] !== void 0 ? Number(s[2]) : 0;
    if (l > 59) return St("invalid-duration", "Enter minutes below 60 (use 1h 30m, not 1h 90m).");
    const c = a * 60 + l;
    return Number.isSafeInteger(c) ? { status: "valid", value: r * c } : St("invalid-duration", "Duration is too large.");
  }
  return St("invalid-duration", "Enter an elapsed duration like 1h 30m, 1h25 or 90m.");
}
function kv(t, e = {}) {
  if (!Number.isFinite(t)) return "";
  const n = t < 0, r = Math.round(Math.abs(t)), i = Math.floor(r / 60), o = r % 60, s = n ? "-" : "", a = e.style ?? "h-m";
  return a === "elapsed" ? `${s}${i}:${String(o).padStart(2, "0")}` : a === "compact" ? i > 0 && o > 0 ? `${s}${i}h${o}m` : i > 0 ? `${s}${i}h` : `${s}${o}m` : i > 0 && o > 0 ? `${s}${i}h ${o}m` : i > 0 ? `${s}${i}h` : `${s}${o}m`;
}
function Sv(t) {
  return t === "×" ? "*" : t === "÷" ? "/" : t === "+" || t === "-" || t === "*" || t === "/" ? t : null;
}
function Nv(t) {
  const e = String(t ?? "").trimStart();
  if (!e) return { status: "empty" };
  const n = Sv(e[0]);
  if (!n)
    return {
      status: "invalid",
      code: "unsupported-operator",
      message: "Start a typed adjustment with +, -, × or ÷."
    };
  const r = e.slice(1).trim();
  return r ? { status: "ready", operator: n, operand: r } : { status: "incomplete", operator: n };
}
function Cv(t) {
  return t === "*" ? "×" : t === "/" ? "÷" : t;
}
function Mv(t) {
  const e = String(t ?? "").trim();
  if (!/^(?:\d+(?:\.\d+)?|\.\d+)$/.test(e))
    return { ok: !1, code: "invalid-scalar", message: "Enter a number to multiply or divide by." };
  const n = Number(e);
  return Number.isFinite(n) ? { ok: !0, value: n } : { ok: !1, code: "invalid-scalar", message: "Enter a finite number." };
}
function Ev(t, e, n, r) {
  if (e === "*" || e === "/")
    return { ok: !1, code: "unsupported-operator", message: "Dates accept only + or - calendar offsets." };
  const i = yv(n);
  if (i.status === "empty") return { ok: !1, code: "unsupported-operand", message: "Enter a calendar offset like 1d, 2w or 1mo." };
  if (i.status === "invalid")
    return i.code === "date-time-unit" ? { ok: !1, code: "date-time-unit", message: i.message } : { ok: !1, code: "unsupported-operand", message: i.message };
  const o = i.value, s = e === "-" ? { months: -o.months, days: -o.days } : o, l = (r ?? ed)(t, s);
  return l.status === "valid" ? { ok: !0, value: l.value } : l.status === "invalid" ? { ok: !1, code: l.code, message: l.message } : { ok: !1, code: "unsupported-operand", message: "Enter a calendar offset." };
}
function Tv(t, e, n) {
  if (e === "*" || e === "/")
    return { ok: !1, code: "unsupported-operator", message: "Clocks cannot be multiplied or divided." };
  if (/\d\s*(?:mo|[dwy])/.test(n.trim().toLowerCase()))
    return { ok: !1, code: "unsupported-operand", message: "Clocks accept elapsed durations like 30m or 2h 5m." };
  const r = xa(n);
  if (r.status === "empty") return { ok: !1, code: "unsupported-operand", message: "Enter an elapsed duration like 30m or 2h 5m." };
  if (r.status === "invalid") return { ok: !1, code: r.code, message: r.message };
  const i = e === "-" ? -r.value : r.value, o = wv(t, i);
  return o ? { ok: !0, value: o.time, dayCarry: o.dayCarry } : { ok: !1, code: "invalid-clock", message: "Base clock is not a valid time." };
}
function Av(t, e, n, r) {
  if (e === "+" || e === "-") {
    if (/\d\s*(?:mo|[dwy])/.test(n.trim().toLowerCase()))
      return { ok: !1, code: "unsupported-operand", message: "Durations accept elapsed durations (h/m), not calendar offsets." };
    const l = xa(n);
    if (l.status === "empty") return { ok: !1, code: "unsupported-operand", message: "Enter an elapsed duration like 30m or 2h 5m." };
    if (l.status === "invalid") return { ok: !1, code: l.code, message: l.message };
    const c = e === "+" ? t + l.value : t - l.value;
    return c < 0 ? { ok: !1, code: "negative-duration", message: "Duration cannot be negative." } : { ok: !0, value: c === 0 ? 0 : c };
  }
  const i = Mv(n);
  if (!i.ok) return i;
  if (e === "/" && i.value === 0)
    return { ok: !1, code: "zero-divisor", message: "Cannot divide by zero." };
  const o = e === "*" ? t * i.value : t / i.value;
  if (!Number.isFinite(o)) return { ok: !1, code: "invalid-scalar", message: "Result is not a finite duration." };
  const a = (r.round ?? Math.round)(o);
  return Number.isFinite(a) ? a < 0 ? { ok: !1, code: "negative-duration", message: "Duration cannot be negative." } : { ok: !0, value: a === 0 ? 0 : a } : { ok: !1, code: "invalid-scalar", message: "Result is not a finite duration." };
}
function Rv(t, e, n) {
  const r = Nv(n);
  if (r.status === "empty") return { status: "empty" };
  if (r.status === "incomplete" || r.status === "invalid") return r;
  const { operator: i, operand: o } = r;
  if (!t.supportedOperators.includes(i)) {
    const u = t.kind === "clock" ? "Clocks cannot be multiplied or divided." : t.kind === "date" ? "Dates accept only + or - calendar offsets." : "This adjustment is not supported.";
    return { status: "invalid", operator: i, code: "unsupported-operator", message: u };
  }
  const s = t.adjust(e, i, o);
  if (!s.ok)
    return { status: "invalid", operator: i, code: s.code, message: s.message };
  const a = t.format(e), l = t.format(s.value), c = Cv(i);
  return {
    status: "valid",
    operator: i,
    operandRaw: o,
    value: s.value,
    ...s.dayCarry !== void 0 ? { dayCarry: s.dayCarry } : {},
    display: {
      left: a,
      operator: i,
      right: o,
      result: l,
      text: `${a} ${c} ${o} → ${l}`
    }
  };
}
function Fx(t = {}) {
  const e = t.shift ?? ed;
  return {
    kind: "date",
    supportedOperators: ba.date,
    parse: t.parse ?? ((n) => gv(n, { ...t.order ? { order: t.order } : {} })),
    format: t.format ?? ((n) => n),
    adjust: t.adjust ?? ((n, r, i) => Ev(n, r, i, e)),
    ...t.anchor ? { anchor: t.anchor } : {}
  };
}
function Bx(t = {}) {
  const e = t.style ?? "24h";
  return {
    kind: "clock",
    supportedOperators: ba.clock,
    parse: t.parse ?? bv,
    format: t.format ?? ((n) => xv(n, e)),
    adjust: t.adjust ?? Tv,
    ...t.anchor ? { anchor: t.anchor } : {}
  };
}
function Kx(t = {}) {
  const e = t.style ?? "h-m", n = { ...t.round ? { round: t.round } : {} };
  return {
    kind: "duration",
    supportedOperators: ba.duration,
    parse: t.parse ?? xa,
    format: t.format ?? ((r) => kv(r, { style: e })),
    adjust: t.adjust ?? ((r, i, o) => Av(r, i, o, n)),
    ...t.anchor ? { anchor: t.anchor } : {}
  };
}
function Hx(t, e, n, r = {}) {
  const i = String(n ?? "").trim(), o = t.parse(i);
  return o.status === "empty" ? r.emptyMeansClear ?? !0 ? {
    ok: !0,
    status: "empty",
    raw: i,
    value: null,
    targets: e.map((a) => ({ key: a.key, value: null }))
  } : { ok: !1, status: "empty", raw: i, value: null, targets: [] } : o.status === "invalid" ? {
    ok: !1,
    status: "invalid",
    raw: i,
    value: null,
    error: { code: o.code, message: o.message },
    targets: []
  } : {
    ok: !0,
    status: "valid",
    raw: i,
    value: o.value,
    targets: e.map((s) => ({ key: s.key, value: o.value }))
  };
}
function _x(t, e) {
  let n = 0;
  const r = e.map((i) => {
    const o = t.parse(String(i.raw ?? "").trim());
    return o.status === "valid" ? { key: i.key, value: o.value, blank: !1 } : o.status === "empty" ? { key: i.key, value: null, blank: !0 } : (n++, {
      key: i.key,
      value: null,
      blank: !1,
      error: { code: o.code, message: o.message }
    });
  });
  return { ok: n === 0, cells: r, errors: n };
}
function nd(t, e) {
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
  const i = [], o = {};
  let s, a, l, c = !1, u = !1, f = !1;
  for (const h of t) {
    const m = Rv(h.adapter, h.value, n);
    if (m.status === "empty") {
      f = !0, i.push({ key: h.key, base: h.value });
      continue;
    }
    if (m.status === "incomplete") {
      c = !0, a = m.operator, i.push({ key: h.key, base: h.value });
      continue;
    }
    if (m.status === "invalid") {
      u = !0, a = m.operator;
      const g = { code: m.code, message: m.message };
      s || (s = g), i.push({ key: h.key, base: h.value, error: g });
      continue;
    }
    a = m.operator, l = m.operandRaw, o[h.key] = m.value, i.push({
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
      targets: i,
      updates: {}
    };
  if (c)
    return {
      ok: !1,
      status: "incomplete",
      ...a ? { operator: a } : {},
      ...l !== void 0 ? { operandRaw: l } : {},
      targets: i,
      updates: {}
    };
  if (f)
    return { ok: !1, status: "empty", targets: i, updates: {} };
  if (!i.every((h) => h.error === void 0 && h.value !== void 0)) {
    const h = { code: "unsupported-operand", message: "All selected targets must accept the same adjustment." };
    return {
      ok: !1,
      status: "invalid",
      error: h,
      targets: i.map((m) => ({ ...m, error: h })),
      updates: {}
    };
  }
  return {
    ok: !0,
    status: "valid",
    ...a ? { operator: a } : {},
    ...l !== void 0 ? { operandRaw: l } : {},
    targets: i,
    updates: o
  };
}
function jx(t, e, n) {
  const r = e.map((i) => ({
    key: i.key,
    value: i.value,
    adapter: t
  }));
  return nd(r, n);
}
function qx(t, e) {
  return nd(t, e);
}
function Sr(t) {
  return String(t ?? "").trim().replace(/^=/, "").trim();
}
function Wx(t) {
  const e = String(t ?? "");
  return {
    triggered: e.trim().startsWith("="),
    expression: Sr(e),
    raw: e
  };
}
function Zr(t, e) {
  return Number.isFinite(t) ? Math.max(0, Math.min(Math.trunc(t), e)) : e;
}
function rd(t, e) {
  const n = String(t ?? ""), r = Zr(e, n.length), i = n.slice(0, r), o = /[A-Za-z_][A-Za-z0-9_]*$/.exec(i), s = o ? o[0] : "";
  return { start: i.length - s.length, end: r, text: s };
}
function Iv(t, e, n, r) {
  const i = String(t ?? ""), o = Zr(e, i.length);
  let s, a;
  return r ? (s = Zr(r.start, i.length), a = Math.max(s, Zr(r.end, i.length))) : (s = rd(i, o).start, a = o), { next: i.slice(0, s) + n + i.slice(a), caret: s + n.length };
}
function $v(t, e, n = {}) {
  const r = String(t ?? "");
  if (!r) return [];
  const i = n.valid !== !1, o = [];
  if (i && e) {
    const l = r.length, c = e.map((f) => ({
      decoration: f,
      start: Zr(f.start, l),
      end: Zr(f.end, l)
    })).filter((f) => f.end > f.start).sort((f, d) => f.start - d.start || d.end - f.end);
    let u = 0;
    for (const f of c)
      f.start < u || (o.push({ ...f.decoration, start: f.start, end: f.end }), u = f.end);
  }
  const s = [];
  let a = 0;
  for (const l of o)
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
function Qr(t) {
  return t.category ?? t.kind;
}
function id(t, e) {
  const n = String(e ?? "").split(/[\s,]+/).map((r) => r.trim().toLowerCase()).filter(Boolean);
  return n.length === 0 ? [...t] : t.filter((r) => {
    var o;
    const i = [
      r.key,
      r.label,
      r.kind,
      r.category ?? "",
      r.detail ?? "",
      r.example ?? "",
      r.keywords ?? "",
      r.insert ?? "",
      r.summary ?? "",
      ((o = r.result) == null ? void 0 : o.text) ?? ""
    ].join(`
`).toLowerCase();
    return n.every((s) => i.includes(s));
  });
}
function Dv(t, e = {}) {
  if (t.disabled) return "none";
  const n = t.action ?? "insert";
  return n === "none" ? "none" : e.showInsert !== !1 ? n === "copy" ? "none" : n === "reference-line" ? e.canReferenceLine ? "reference-line" : "none" : "insert" : "copy";
}
function Os(t, e = {}) {
  const n = /* @__PURE__ */ new Map();
  for (const i of t) {
    const o = Qr(i), s = n.get(o);
    s ? s.push(i) : n.set(o, [i]);
  }
  const r = [];
  for (const i of e.order ?? [])
    n.has(i) && r.push(i);
  for (const i of n.keys())
    r.includes(i) || r.push(i);
  return r.map((i) => {
    var o;
    return {
      key: i,
      label: ((o = e.labels) == null ? void 0 : o[i]) ?? i,
      entries: n.get(i) ?? []
    };
  });
}
function Vx(t, e = {}) {
  return (n) => {
    if (e.enabled && !e.enabled(n)) return null;
    const r = (e.query ? e.query(n) : n.fragment.text).trim();
    if (!r && !e.openOnEmpty) return null;
    const i = r ? id(t, r) : [...t];
    if (i.length === 0) return null;
    const o = Os(i, {
      ...e.groupOrder ? { order: e.groupOrder } : {},
      ...e.groupLabels ? { labels: e.groupLabels } : {}
    }), l = new Set(t.map(Qr)).size > 1 && o.length > 0, c = o.map((f) => ({ key: f.key, label: f.label }));
    return {
      items: i.map((f) => ({
        id: f.key,
        label: f.label,
        ...f.detail ? { detail: f.detail } : {},
        ...l ? { group: Qr(f) } : {},
        insert: f.insert ?? f.key,
        ...f.disabled ? { disabled: !0 } : {},
        ...f.keywords ? { keywords: f.keywords } : {},
        kind: f.kind
      })),
      ...l ? { groups: c } : {},
      query: "",
      browseAll: !l,
      browseExpanded: l,
      highlightOnOpen: r.length > 0
    };
  };
}
function Lv(t) {
  return {
    id: t.id,
    label: t.label,
    ...t.detail ? { detail: t.detail } : {},
    ...t.group ? { group: t.group } : {},
    ...t.disabled ? { disabled: !0 } : {},
    ...t.keywords ? { keywords: t.keywords } : {}
  };
}
function Ho(t) {
  const e = t.selectionStart ?? t.value.length, n = t.selectionEnd ?? e;
  return { start: e, end: n };
}
function wa(t) {
  return t === "forward" || t === "backward" ? t : "none";
}
function xi(t, e) {
  const n = Math.max(0, Math.min(Math.trunc(t.start) || 0, e)), r = Math.max(n, Math.min(Math.trunc(t.end) || 0, e));
  return { start: n, end: r };
}
function Pv({
  initial: t,
  value: e,
  readOnly: n,
  onCommit: r,
  onDraftChange: i,
  onSelectionChange: o,
  cancelRef: s,
  clearDismissedDraft: a,
  preserveEntryPrefix: l = !1
}) {
  const [c, u] = ae(t), [f, d] = ae(t.length), h = M(null), m = M(c);
  m.current = c;
  const g = M(f);
  g.current = f;
  const b = M({ start: t.length, end: t.length }), v = M("none"), y = M(t.length), w = M(null), S = ne((T, A) => {
    b.current = T, g.current = T.start, d(T.start), o == null || o({ start: T.start, end: T.end, draft: A });
  }, [o]), N = () => {
    const T = h.current;
    if (!T) return;
    const A = Ho(T);
    v.current = wa(T.selectionDirection), b.current = A, g.current = A.start, d(A.start), o == null || o({ ...A, draft: m.current });
  }, C = ne((T, A, D = "none") => {
    const Y = m.current.length, V = xi({ start: T, end: A ?? T }, Y);
    y.current = V.end;
    const W = () => {
      const _ = h.current;
      if (!_) return;
      const Q = xi(V, _.value.length);
      _.focus(), D === "none" ? _.setSelectionRange(Q.start, Q.end) : _.setSelectionRange(Q.start, Q.end, D), v.current = D, S(Q, m.current);
    };
    W(), requestAnimationFrame(W);
  }, [S]), $ = ne((T, A, D = "none") => {
    if (n) return m.current;
    const Y = h.current, V = Y ? Ho(Y) : { start: g.current, end: g.current }, _ = xi(A ?? V, T.length);
    return m.current = T, b.current = _, v.current = D, g.current = _.start, y.current = _.end, u(T), d(_.start), a(), w.current = null, i == null || i(T), o == null || o({ start: _.start, end: _.end, draft: T }), requestAnimationFrame(() => {
      const Q = h.current;
      if (!Q) return;
      Q.focus();
      const B = xi(_, Q.value.length);
      D === "none" ? Q.setSelectionRange(B.start, B.end) : Q.setSelectionRange(B.start, B.end, D), S(B, m.current);
    }), T;
  }, [a, S, i, o, n]), E = ne(() => {
    const T = l ? String(e ?? "").trim() : Sr(e);
    m.current = T, g.current = T.length, b.current = { start: T.length, end: T.length }, v.current = "none", u(T), d(T.length), a(), w.current = null, i == null || i(T), o == null || o({ start: T.length, end: T.length, draft: T }), requestAnimationFrame(() => {
      const A = h.current;
      !A || A.ownerDocument.activeElement !== A || A.setSelectionRange(T.length, T.length);
    });
  }, [a, i, o, l, e]), k = ne((T = "stay") => {
    if (s.current) return;
    const A = l ? m.current.trim() : Sr(m.current), D = A !== e;
    w.current = m.current, D && (m.current = A, u(A), i == null || i(A)), r(A, { changed: D, movement: T });
  }, [s, r, i, l, e]);
  return {
    draft: c,
    setDraft: u,
    caret: f,
    setCaret: d,
    draftRef: m,
    caretRef: g,
    selectionRef: b,
    selectionDirRef: v,
    savedBrowserCaretRef: y,
    lastCommittedDraftRef: w,
    inputRef: h,
    emitSelection: S,
    syncCaret: N,
    focusAt: C,
    applyDraft: $,
    resetDraft: E,
    commitDraft: k
  };
}
function ka({ preview: t, errorId: e, errorIsResult: n, placement: r }) {
  const i = t.error;
  return /* @__PURE__ */ I(
    "div",
    {
      "data-formula-preview": !0,
      "data-formula-error": i ? "true" : "false",
      className: r === "below" ? "flex flex-wrap items-baseline gap-x-2 gap-y-0.5 px-0.5 text-xs leading-snug" : "flex flex-wrap items-baseline gap-x-2 gap-y-0.5 px-2 py-1 text-xs leading-snug",
      children: [
        t.equation && /* @__PURE__ */ I("span", { className: "min-w-0 break-words tabular-nums text-[color:var(--ui-text-muted)]", "data-formula-equation": !0, children: [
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
            className: i ? "min-w-0 break-words font-semibold text-[color:var(--ui-danger-text)]" : "min-w-0 break-words font-semibold text-[color:var(--ui-text-strong)]",
            children: t.result
          }
        ),
        i && !n && /* @__PURE__ */ p("span", { id: e, role: "alert", className: "text-[color:var(--ui-danger-text)]", children: i }),
        t.detail && /* @__PURE__ */ p("span", { "data-formula-detail": !0, className: "break-words text-[color:var(--ui-text-muted)]", children: t.detail })
      ]
    }
  );
}
function Fs({ open: t, anchorRef: e, preview: n, errorId: r, errorIsResult: i }) {
  const [o, s] = ae(null), a = M(null), l = Oi(), u = Dr() ?? (l == null ? void 0 : l.body) ?? null, f = rn();
  de(() => {
    t || s(null);
  }, [t]), qs({
    anchorRef: e,
    panelRef: a,
    open: t,
    maxHeight: 220,
    gap: 10,
    onPosition: s
  });
  const d = Ki({
    visible: t,
    anchor: () => {
      var h;
      return ((h = e.current) == null ? void 0 : h.getBoundingClientRect()) ?? null;
    },
    ref: a,
    cloneOnUnmount: !1
  });
  return !t || !n || !u ? null : Pi(
    /* @__PURE__ */ p(
      "div",
      {
        ref: d,
        "data-mode": n.error ? f == null ? void 0 : f.mode : "dark",
        "data-accent": n.error ? f == null ? void 0 : f.accent : "zinc",
        "data-surface": n.error ? f == null ? void 0 : f.surface : void 0,
        "data-context": f == null ? void 0 : f.context,
        style: {
          position: "fixed",
          top: (o == null ? void 0 : o.top) ?? 0,
          left: Math.max(8, (o == null ? void 0 : o.left) ?? 8),
          width: "max-content",
          maxWidth: "min(320px, calc(100vw - 16px))",
          maxHeight: (o == null ? void 0 : o.maxH) ?? 220,
          zIndex: 10001,
          pointerEvents: "auto",
          visibility: o != null && o.ready ? "visible" : "hidden"
        },
        className: "click-outside-ignore overflow-y-auto scrollbar-custom rounded-lg border border-[color:var(--ui-border)] bg-[var(--ui-panel-bg)] shadow-2xl",
        "data-formula-popover": !0,
        onPointerDown: (h) => h.stopPropagation(),
        onMouseDown: (h) => {
          h.preventDefault(), h.stopPropagation();
        },
        onClick: (h) => h.stopPropagation(),
        children: /* @__PURE__ */ p(ka, { preview: n, errorId: r, errorIsResult: i, placement: "popover" })
      }
    ),
    u
  );
}
function zv({
  segments: t,
  boxRef: e,
  innerRef: n,
  boxClassName: r,
  boxStyle: i,
  innerStyle: o
}) {
  return /* @__PURE__ */ p(
    "div",
    {
      ref: e,
      "aria-hidden": "true",
      "data-formula-decorations": !0,
      className: r,
      style: i,
      children: /* @__PURE__ */ p("div", { ref: n, style: o, children: t.map((s) => s.kind === "reference" && s.decoration ? /* @__PURE__ */ p(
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
function Ov({
  anchorRef: t,
  fieldBoxRef: e,
  leading: n,
  useTextarea: r,
  bare: i,
  fieldChrome: o,
  inputClassName: s,
  fieldInlineStyle: a,
  mirror: l,
  input: c,
  setInputNode: u,
  icon: f,
  showBookButton: d,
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
  return /* @__PURE__ */ I("div", { ref: t, className: "relative inline-flex w-full items-center gap-1", children: [
    n,
    /* @__PURE__ */ I("div", { ref: e, className: `relative min-w-0 ${n ? "flex-1" : "w-full"}`, children: [
      l && /* @__PURE__ */ p(
        zv,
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
          "data-formula-inline": i ? "" : void 0,
          className: `${o} relative z-[1] block w-full resize-none overflow-hidden ${s}`,
          style: a
        }
      ) : /* @__PURE__ */ p(
        "input",
        {
          ...g,
          ref: u,
          type: "text",
          "data-formula-inline": i ? "" : void 0,
          className: `${o} relative z-[1] w-full ${s}`,
          style: a
        }
      ),
      d && /* @__PURE__ */ p(
        "button",
        {
          type: "button",
          disabled: h,
          "aria-label": "Formula browser",
          title: "Formula browser (F1)",
          "aria-keyshortcuts": "F1",
          "data-formula-book": !0,
          onMouseDown: (b) => {
            h || (b.preventDefault(), b.stopPropagation());
          },
          onClick: (b) => {
            h || (b.preventDefault(), b.stopPropagation(), m());
          },
          className: "absolute right-1.5 z-10 inline-flex items-center justify-center rounded text-[color:var(--ui-text-faint)] hover:text-[color:var(--ui-text-strong)] hover:bg-[var(--ui-item-hover-bg)] disabled:opacity-40 disabled:pointer-events-none",
          style: { width: f.box, height: f.box },
          children: /* @__PURE__ */ p(Id, { size: f.icon, strokeWidth: 2, "aria-hidden": "true" })
        }
      )
    ] })
  ] });
}
function Fv({
  wrap: t,
  maxLines: e,
  draft: n,
  inputRef: r,
  fieldBoxRef: i,
  focusedRef: o,
  selectionRef: s,
  selectionDirRef: a,
  inputClassName: l,
  bare: c,
  hasBrowserButton: u,
  syncMirrorScroll: f
}) {
  const [d, h] = ae(!1), [m, g] = ae(0), b = M(!1), v = M(null), y = t && d;
  return it(() => {
    if (!t) return;
    const w = i.current;
    if (!w || typeof ResizeObserver > "u") return;
    let S = w.getBoundingClientRect().width;
    const N = new ResizeObserver((C) => {
      var E;
      const $ = ((E = C[0]) == null ? void 0 : E.contentRect.width) ?? w.getBoundingClientRect().width;
      Math.abs($ - S) <= 0.5 || (S = $, g((k) => k + 1));
    });
    return N.observe(w), () => N.disconnect();
  }, [t, i]), it(() => {
    if (!t) return;
    const w = r.current;
    if (!w) return;
    const S = () => {
      s.current = Ho(w), a.current = wa(w.selectionDirection);
    };
    if (w instanceof HTMLTextAreaElement) {
      const N = getComputedStyle(w), C = parseFloat(N.lineHeight) || 16, $ = (parseFloat(N.paddingTop) || 0) + (parseFloat(N.paddingBottom) || 0), E = w.style.height, k = w.style.overflowY;
      w.style.height = "auto";
      const T = w.scrollHeight;
      w.style.height = E, w.style.overflowY = k, T <= C + $ + 1 && (S(), b.current = !0, h(!1));
    } else w.scrollWidth > w.clientWidth + 1 && (S(), b.current = !0, h(!0));
  }, [t, n, y, m, e, l, c, u, r, s, a]), it(() => {
    if (!t) return;
    const w = r.current;
    if (!(w instanceof HTMLTextAreaElement)) return;
    w.style.height = "auto";
    const S = getComputedStyle(w), N = parseFloat(S.lineHeight) || 16, C = (parseFloat(S.paddingTop) || 0) + (parseFloat(S.paddingBottom) || 0), $ = N * Math.max(1, e) + C, E = w.scrollHeight, k = Math.min($, Math.max(N + C, E));
    w.style.height = `${k}px`, w.style.overflowY = E > $ ? "auto" : "hidden", f();
    const T = requestAnimationFrame(f);
    return () => cancelAnimationFrame(T);
  }, [t, y, n, e, l, c, u, f, r]), it(() => {
    const w = r.current, S = w instanceof HTMLTextAreaElement ? "textarea" : "input", N = v.current;
    if (v.current = S, !t) {
      b.current = !1;
      return;
    }
    if (N === S) return;
    const C = b.current;
    if (b.current = !1, !C || !w || !o.current) return;
    const $ = xi(s.current, w.value.length);
    w.focus();
    const E = a.current;
    E === "none" ? w.setSelectionRange($.start, $.end) : w.setSelectionRange($.start, $.end, E);
  }, [t, y, n, r, o, s, a]), {
    useTextarea: y,
    isSwapping: () => b.current
  };
}
function Bv({
  menuKey: t,
  menuRef: e,
  anchorRef: n,
  suggestionResult: r,
  searchItems: i,
  searchGroups: o,
  panelWidth: s,
  menuMaxHeight: a,
  renderSuggestion: l,
  onSelectSuggestion: c,
  onDismiss: u
}) {
  const f = r.query ?? "", d = Hi(rn());
  return /* @__PURE__ */ p(
    _u,
    {
      ref: e,
      mode: "inline",
      theme: d,
      hideTrigger: !0,
      morph: !1,
      open: !0,
      anchorRef: n,
      placeholder: "Formula suggestions",
      items: i,
      groups: o,
      browseAll: r.browseAll ?? o.length === 0,
      browseExpanded: r.browseExpanded ?? (o.length > 0 && !r.query),
      expandableGroups: r.expandableGroups ?? !1,
      groupExpandMode: r.groupExpandMode ?? "single",
      highlightOnOpen: r.highlightOnOpen ?? f.trim().length > 0,
      selectedId: r.selectedId,
      query: f,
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
function Yx({
  ref: t,
  value: e,
  onCommit: n,
  onDraftChange: r,
  onCancel: i,
  onEntryTrigger: o,
  onOpenBrowser: s,
  browserOpen: a,
  suggestions: l,
  onSuggestionApplied: c,
  renderSuggestion: u,
  preview: f,
  decorate: d,
  showPreview: h = !0,
  previewPlacement: m = "below",
  clearDecorationsOnBlur: g = !0,
  blockCommitOnError: b = !0,
  commitOnTab: v = !1,
  containEscape: y = !1,
  wrap: w = !1,
  maxLines: S = 6,
  bare: N = !1,
  leading: C,
  inputStyle: $,
  readOnly: E = !1,
  preserveEntryPrefix: k = !1,
  ariaLabel: T,
  placeholder: A,
  autoFocus: D = !1,
  className: Y = "",
  inputClassName: V = "",
  panelWidth: W = "min(440px, calc(100vw - 16px))",
  menuMaxHeight: _ = 280,
  onKeyDown: Q,
  onSelectionChange: B,
  onEditingDraftChange: te,
  testId: fe
}) {
  const be = k ? String(e ?? "").trim() : Sr(e), [R, Le] = ae(!1), [Be, Ce] = ae(!1), [ue, Z] = ae(null), [, ve] = ae(0), Re = ne(() => Z(null), []), F = M(null), G = M(null), U = M(null), ye = M(null), xe = M(null), ze = M(!1), ke = M(a === !0), O = M(!1), we = M(a === !0), le = M("stay"), Ie = M(!1);
  Ie.current = R;
  const j = M(!1), re = M(null), he = M(te);
  he.current = te;
  const ce = fr(), se = Bi(), {
    draft: Se,
    setDraft: ot,
    caret: ht,
    setCaret: qe,
    draftRef: H,
    caretRef: pe,
    selectionRef: _e,
    selectionDirRef: Fe,
    savedBrowserCaretRef: He,
    lastCommittedDraftRef: Jt,
    inputRef: wt,
    emitSelection: on,
    syncCaret: Lt,
    focusAt: Pt,
    applyDraft: rt,
    resetDraft: Kt,
    commitDraft: Qe
  } = Pv({
    initial: be,
    value: e,
    readOnly: E,
    onCommit: n,
    onDraftChange: r,
    onSelectionChange: B,
    cancelRef: ze,
    clearDismissedDraft: Re,
    preserveEntryPrefix: k
  }), Ot = ne((K) => {
    wt.current = K;
  }, [wt]);
  de(() => {
    if (!R && !a) {
      const K = k ? String(e ?? "").trim() : Sr(e);
      ot(K), qe(K.length), _e.current = { start: K.length, end: K.length }, Fe.current = "none";
    }
  }, [e, R, k]), de(() => {
    if (E) {
      Le(!1), Ie.current = !1;
      const K = k ? String(e ?? "").trim() : Sr(e);
      ot(K), qe(K.length), _e.current = { start: K.length, end: K.length }, Fe.current = "none";
    }
  }, [E, k]), de(() => {
    if (D && !E) {
      const K = wt.current;
      if (!K) return;
      K.focus(), K.setSelectionRange(Se.length, Se.length);
    }
  }, []), de(() => {
    const K = a === !0;
    ke.current = K, we.current && !K && (Z(null), Le(!0), ve(($e) => $e + 1)), we.current && !K && O.current && (O.current = !1, requestAnimationFrame(() => {
      const $e = wt.current;
      if (!$e || !$e.isConnected) return;
      $e.focus();
      const Ke = Math.min(He.current, $e.value.length);
      $e.setSelectionRange(Ke, Ke), _e.current = { start: Ke, end: Ke }, Fe.current = "none", pe.current = Ke, qe(Ke), B == null || B({ start: Ke, end: Ke, draft: H.current });
    })), we.current = K;
  }, [a]), de(() => {
    var $e;
    const K = !E && R ? Se : null;
    re.current !== K && (re.current = K, ($e = he.current) == null || $e.call(he, K));
  }, [Se, R, E]), de(() => () => {
    var K;
    re.current !== null && (re.current = null, (K = he.current) == null || K.call(he, null));
  }, []);
  const kn = ne(() => {
    E || !s || (He.current = pe.current, ke.current = !0, O.current = !0, s());
  }, [s, E]), pt = ne((K, $e) => {
    if (E) return H.current;
    const Ke = H.current, st = wt.current, Ze = st && st.ownerDocument.activeElement === st ? st.selectionStart ?? pe.current : pe.current, tt = Iv(Ke, Ze, K, $e ?? null);
    return H.current = tt.next, pe.current = tt.caret, _e.current = { start: tt.caret, end: tt.caret }, Fe.current = "none", He.current = tt.caret, ot(tt.next), qe(tt.caret), Z(null), Jt.current = null, r == null || r(tt.next), B == null || B({ start: tt.caret, end: tt.caret, draft: tt.next }), requestAnimationFrame(() => {
      const Ht = wt.current;
      if (!Ht) return;
      Ht.focus();
      const vt = Math.min(tt.caret, Ht.value.length);
      Ht.setSelectionRange(vt, vt), on({ start: vt, end: vt }, tt.next);
    }), tt.next;
  }, [on, r, B, E]);
  Bs(t, () => ({
    insert(K, $e) {
      pt(K, $e ?? null);
    },
    focus() {
      requestAnimationFrame(() => {
        const K = wt.current;
        if (!K || !K.isConnected) return;
        K.focus();
        const $e = Math.min(pe.current, K.value.length);
        K.setSelectionRange($e, $e);
      });
    },
    getDraft: () => H.current,
    getCaret: () => pe.current,
    getSelection: () => ({ ..._e.current }),
    setDraft(K, $e, Ke) {
      rt(K, $e, Ke ?? "none");
    },
    focusAt(K, $e, Ke) {
      Pt(K, $e, Ke ?? "none");
    },
    dismissSuggestions() {
      Z(H.current);
    },
    moveHighlight(K) {
      var $e;
      ($e = xe.current) == null || $e.moveHighlight(K);
    },
    activateHighlighted() {
      var K;
      return ((K = xe.current) == null ? void 0 : K.activateHighlighted()) ?? !1;
    }
  }), [rt, pt, Pt]);
  const Gt = (K) => {
    if (E) return;
    const $e = pt(K.insert, K.replaceRange ?? null);
    c == null || c(K, $e);
  }, Xt = rd(Se, ht), J = !E && R && !a && !ke.current && !Be && ue !== Se && l ? l({ draft: Se, caret: ht, fragment: Xt, empty: Se.length === 0 }) : null, Ee = je(
    () => ((J == null ? void 0 : J.items) ?? []).map(Lv),
    [J]
  ), et = je(
    () => ((J == null ? void 0 : J.groups) ?? []).map((K) => ({
      key: K.key,
      label: K.label,
      ...K.count !== void 0 ? { count: K.count } : {}
    })),
    [J]
  ), dt = !!J && Ee.length > 0, Ct = (J == null ? void 0 : J.query) ?? "", Ye = `${(J == null ? void 0 : J.key) ?? ""}:${Ct}:${Ee.map((K) => K.id).join("|")}`, We = !E && (R || a) && f ? f(Se) : null, mt = We == null ? void 0 : We.error, zt = je(() => !d || E || mt || !Se ? [] : g && !R && !a ? [] : $v(Se, d(Se), { valid: !0 }), [a, g, d, Se, R, mt, E]), Qt = zt.some((K) => K.kind === "reference"), Wt = !!(We != null && We.error) && We.error === We.result, gt = !!We && (h || !!We.error), Zt = m === "popover" && gt && !dt && !a, On = !!mt && (m === "below" ? gt : Zt), Dn = ne(() => {
    const K = wt.current, $e = ye.current, Ke = U.current;
    if (!K || !$e || !Ke) return;
    const st = K.scrollLeft || 0, Ze = K.scrollTop || 0;
    if ($e.style.transform = `translate(${-st}px, ${-Ze}px)`, K instanceof HTMLTextAreaElement) {
      const tt = getComputedStyle(Ke), Ht = (parseFloat(tt.paddingLeft) || 0) + (parseFloat(tt.paddingRight) || 0), vt = Math.max(0, K.clientWidth - Ht);
      vt > 0 && ($e.style.width = `${vt}px`);
    }
  }, []), Wn = Fv({
    wrap: w,
    maxLines: S,
    draft: Se,
    inputRef: wt,
    fieldBoxRef: G,
    focusedRef: Ie,
    selectionRef: _e,
    selectionDirRef: Fe,
    inputClassName: V,
    bare: N,
    hasBrowserButton: !!s,
    syncMirrorScroll: Dn
  }), gn = Wn.useTextarea;
  it(() => {
    if (!Qt) return;
    Dn();
    const K = requestAnimationFrame(Dn);
    return () => cancelAnimationFrame(K);
  }, [Qt, Se, gn, w, R, Dn]);
  const z = (K) => {
    if (E) return;
    const $e = K.target, Ke = w ? $e.value.replace(/[\r\n]+/g, " ") : $e.value, st = Math.min($e.selectionStart ?? Ke.length, Ke.length), Ze = Math.min($e.selectionEnd ?? st, Ke.length);
    let tt = st;
    if (Z(null), Jt.current = null, !k && Ke.startsWith("=")) {
      const vt = Ke.slice(1), en = Math.max(0, Math.min(vt.length, tt - 1));
      H.current = vt, pe.current = en, _e.current = { start: en, end: en }, Fe.current = "none", ot(vt), qe(en), r == null || r(vt), B == null || B({ start: en, end: en, draft: vt }), o == null || o(), requestAnimationFrame(() => {
        const Ve = wt.current;
        if (!Ve) return;
        const tr = Math.min(en, Ve.value.length);
        Ve.setSelectionRange(tr, tr);
      });
      return;
    }
    tt = Math.max(0, Math.min(Ke.length, tt));
    const Ht = Math.max(tt, Math.min(Ke.length, Ze));
    H.current = Ke, pe.current = tt, _e.current = { start: tt, end: Ht }, Fe.current = wa($e.selectionDirection), ot(Ke), qe(tt), r == null || r(Ke), B == null || B({ start: tt, end: Ht, draft: Ke });
  }, Ne = (K) => {
    var $e, Ke, st;
    if (E) {
      K.key === "Escape" && y && K.stopPropagation();
      return;
    }
    if (!(tn(K.nativeEvent) || Be || j.current)) {
      if (Q) {
        const Ze = Ho(K.currentTarget), tt = {
          draft: H.current,
          selection: Ze,
          suggestionsOpen: dt,
          setDraft: (Ht, vt, en) => {
            rt(Ht, vt, en ?? "none");
          },
          focusAt: (Ht, vt, en) => {
            Pt(Ht, vt, en ?? "none");
          },
          dismissSuggestions: () => {
            Z(H.current);
          }
        };
        if (Q(K, tt) === !0) return;
      }
      if (K.key === "F1" && s) {
        K.preventDefault(), K.stopPropagation(), kn();
        return;
      }
      if (dt) {
        if (K.key === "ArrowDown" || K.key === "ArrowUp") {
          K.preventDefault(), K.stopPropagation(), ($e = xe.current) == null || $e.moveHighlight(K.key === "ArrowDown" ? 1 : -1);
          return;
        }
        if ((K.key === "Enter" || K.key === "Tab") && !K.shiftKey && (Ke = xe.current) != null && Ke.activateHighlighted()) {
          K.preventDefault(), K.stopPropagation();
          return;
        }
        if (K.key === "Escape") {
          K.preventDefault(), K.stopPropagation(), Z(Se);
          return;
        }
      }
      if (K.key === "Enter") {
        if (w && K.shiftKey) {
          K.preventDefault();
          return;
        }
        if (K.preventDefault(), K.stopPropagation(), mt && b) return;
        Qe("stay");
        return;
      }
      if (K.key === "Tab") {
        const Ze = K.shiftKey ? "shift-tab" : "tab";
        if (mt && b) {
          K.preventDefault();
          return;
        }
        v ? (K.preventDefault(), K.stopPropagation(), Qe(Ze)) : le.current = Ze;
        return;
      }
      K.key === "Escape" && (K.preventDefault(), y && K.stopPropagation(), ze.current = !0, Jt.current = null, Kt(), i == null || i(), (st = wt.current) == null || st.blur());
    }
  }, Ae = () => {
    if (Wn.isSwapping() || ke.current || a === !0) return;
    if (Ie.current = !1, Le(!1), Z(null), E) {
      Kt();
      return;
    }
    if (ze.current) {
      ze.current = !1;
      const st = k ? String(e ?? "").trim() : Sr(e);
      H.current = st, pe.current = st.length, _e.current = { start: st.length, end: st.length }, Fe.current = "none", ot(st), qe(st.length);
      return;
    }
    if (Jt.current === H.current) return;
    const $e = le.current;
    le.current = "stay";
    const Ke = f ? f(H.current) : null;
    Ke != null && Ke.error && b || Qe($e);
  }, Me = N ? "w-full min-w-0 border-0 bg-transparent p-0 font-sans text-xs leading-4 text-[color:var(--ui-input-text)] shadow-none outline-none" : Zn("md"), Ue = s ? { paddingRight: `${se.box + 8}px` } : {}, lt = Qt ? {
    color: "transparent",
    caretColor: ($ == null ? void 0 : $.caretColor) ?? ($ == null ? void 0 : $.color) ?? "var(--ui-input-text)"
  } : {}, ft = {
    ...$,
    ...Ue,
    ...lt,
    ...gn ? { resize: "none", overflowWrap: "anywhere", wordBreak: "break-word" } : {}
  }, Ge = {
    ...$,
    ...Ue,
    background: "transparent",
    borderColor: "transparent",
    boxShadow: "none",
    outline: "none"
  }, Xe = gn ? { whiteSpace: "pre-wrap", overflowWrap: "anywhere", wordBreak: "break-word" } : { whiteSpace: "pre", width: "max-content" }, Rt = Qt ? {
    segments: zt,
    boxRef: U,
    innerRef: ye,
    boxClassName: `${Me} ${V} pointer-events-none absolute inset-0 z-0 select-none overflow-hidden whitespace-pre border-transparent bg-transparent ${gn ? "whitespace-pre-wrap" : ""}`,
    boxStyle: Ge,
    innerStyle: Xe
  } : null;
  return /* @__PURE__ */ I(
    "div",
    {
      "data-formula-input-root": !0,
      "data-formula-field": !0,
      ...fe ? { "data-testid": fe } : {},
      className: `relative inline-flex flex-col gap-1 ${Y}`,
      onMouseDown: (K) => {
        K.target !== wt.current && K.preventDefault();
      },
      children: [
        /* @__PURE__ */ p(
          Ov,
          {
            anchorRef: F,
            fieldBoxRef: G,
            leading: C,
            useTextarea: gn,
            bare: N,
            fieldChrome: Me,
            inputClassName: V,
            fieldInlineStyle: ft,
            mirror: Rt,
            input: {
              value: Se,
              readOnly: E,
              ariaLabel: T,
              placeholder: A,
              suggestionsOpen: dt,
              previewError: mt,
              previewDescribesError: On,
              errorId: ce,
              onChange: z,
              onKeyDown: Ne,
              onKeyUp: Lt,
              onClick: Lt,
              onSelect: Lt,
              onScroll: Dn,
              onCompositionStart: () => {
                j.current = !0, Ce(!0), Z(null);
              },
              onCompositionEnd: () => {
                j.current = !1, Ce(!1), Lt();
              },
              onFocus: () => {
                E || (Ie.current = !0, Le(!0), Z(null), Jt.current = null, ze.current = !1, a !== !0 && (ke.current = !1), Lt());
              },
              onBlur: Ae
            },
            setInputNode: Ot,
            icon: se,
            showBookButton: !!s,
            readOnly: E,
            onBookClick: kn
          }
        ),
        m === "below" && gt && We && /* @__PURE__ */ p(
          ka,
          {
            preview: We,
            errorId: ce,
            errorIsResult: Wt,
            placement: "below"
          }
        ),
        /* @__PURE__ */ p(
          Fs,
          {
            open: Zt,
            anchorRef: F,
            preview: We,
            errorId: ce,
            errorIsResult: Wt
          }
        ),
        dt && J && /* @__PURE__ */ p(
          Bv,
          {
            menuKey: Ye,
            menuRef: xe,
            anchorRef: F,
            suggestionResult: J,
            searchItems: Ee,
            searchGroups: et,
            panelWidth: W,
            menuMaxHeight: _,
            renderSuggestion: u,
            onSelectSuggestion: Gt,
            onDismiss: () => Z(Se)
          }
        )
      ]
    }
  );
}
const Kv = /^[0-9\s.()+\-*/×÷−]*$/, od = /^[+-]?(?:\d+(?:\.\d+)?|\.\d+)$/, Hv = /^[+-]?(?:\d+(?:\.\d+)?|\.\d+)[eE][+-]?\d+$/;
function Hn(t) {
  return String(t ?? "").replace(/×/g, "*").replace(/÷/g, "/").replace(/−/g, "-");
}
function sd(t) {
  return t === "*" ? "×" : t === "/" ? "÷" : t === "-" ? "−" : "+";
}
function Ji(t) {
  return /\b(?:CELL|ME)\b/i.test(String(t ?? ""));
}
function _v(t) {
  const e = Math.round(t * 1e6) / 1e6;
  return String(Object.is(e, -0) ? 0 : e);
}
function Il(t, e) {
  const n = String(t ?? "");
  if (!Ji(n)) return { ok: !0, expression: n };
  if (typeof e != "number" || !Number.isFinite(e))
    return {
      ok: !1,
      error: { code: "missing-snapshot", message: "No current value is available for this cell." }
    };
  const r = _v(e);
  return { ok: !0, expression: n.replace(/\b(?:CELL|ME)\b/gi, `(${r})`) };
}
function bo(t) {
  const e = t.replace(/\b(?:CELL|ME)\b/gi, "");
  return /[A-Za-z_@]/.test(e) || !Kv.test(e) ? !1 : /\d/.test(e) || Ji(t);
}
function jv(t) {
  return od.test(Hn(t).trim());
}
function qv(t) {
  return Ji(t) || /[+\-*/()]/.test(t);
}
function $l(t) {
  const e = t[0];
  if (!e) return null;
  const n = e === "×" ? "*" : e === "÷" ? "/" : e === "−" ? "-" : e === "+" || e === "-" || e === "*" || e === "/" ? e : null;
  return n ? { operator: n, rest: t.slice(1).trim() } : null;
}
function Dl(t, e, n) {
  const r = Hn(e).trim();
  return {
    kind: "arithmetic",
    raw: t,
    expression: r,
    usesSnapshot: Ji(r),
    ...n ? { explicit: !0 } : {}
  };
}
function Ll(t, e, n, r) {
  const i = Hn(n).trim();
  return {
    kind: "adjustment",
    raw: t,
    operator: e,
    operand: i,
    usesSnapshot: Ji(i),
    ...r ? { explicit: !0 } : {}
  };
}
function Wv(t) {
  if (Hv.test(Hn(t))) return !1;
  const e = t.replace(/\b(?:CELL|ME)\b/gi, "");
  return /[A-Za-z_@]/.test(e);
}
function Vv(t, e = {}) {
  const n = String(t ?? "").trim();
  if (!n) return { kind: "empty", raw: n };
  if (e.explicit === "formula")
    return { kind: "formula", raw: n, expression: n.replace(/^=\s*/, "").trim(), explicit: !0 };
  if (e.explicit === void 0 && n.startsWith("="))
    return { kind: "formula", raw: n, expression: n.replace(/^=\s*/, "").trim() };
  if (e.explicit === "adjustment") {
    const i = $l(n);
    return i ? !i.rest || bo(i.rest) ? Ll(n, i.operator, i.rest, !0) : { kind: "formula", raw: n, expression: n, explicit: !0 } : { kind: "formula", raw: n, expression: n, explicit: !0 };
  }
  if (e.explicit === "arithmetic")
    return bo(n) ? Dl(n, n, !0) : { kind: "formula", raw: n, expression: n, explicit: !0 };
  const r = $l(n);
  if (r && r.operator !== "-")
    return e.directOperator === "literal" ? { kind: "literal", raw: n, text: n } : !r.rest || bo(r.rest) ? Ll(n, r.operator, r.rest, !1) : { kind: "formula", raw: n, expression: Hn(n) };
  if (bo(n)) {
    const i = Hn(n).trim();
    return jv(i) ? { kind: "literal", raw: n, text: i } : qv(i) ? Dl(n, i, !1) : { kind: "literal", raw: n, text: n };
  }
  return Wv(n) ? { kind: "formula", raw: n, expression: n } : { kind: "literal", raw: n, text: n };
}
function Yv(t) {
  const e = Hn(String(t ?? "")).trim();
  if (!e) return { ok: !1, code: "invalid-expression", message: "Enter a number." };
  if (!od.test(e))
    return { ok: !1, code: "invalid-expression", message: "Enter a valid number." };
  const n = Number(e);
  return Number.isFinite(n) ? { ok: !0, value: n } : { ok: !1, code: "invalid-expression", message: "Enter a valid number." };
}
function ad(t) {
  if (!Number.isFinite(t)) return String(t);
  const e = Math.round(t * 1e8) / 1e8;
  return String(Object.is(e, -0) ? 0 : e);
}
const Uv = /* @__PURE__ */ new Set([
  "invalid-expression",
  "incomplete-expression",
  "division-by-zero",
  "non-finite",
  "missing-snapshot",
  "out-of-range",
  "host-rejected"
]);
function gi(t, e) {
  var i;
  const n = t.code && Uv.has(t.code) ? t.code : "host-rejected", r = ((i = t.message) == null ? void 0 : i.trim()) || e;
  return { code: n, message: r };
}
function ms(t) {
  return t === 0 ? 0 : t;
}
function Pl(t, e) {
  return t.serialize ? t.serialize(e) : ad(e);
}
function zl(t) {
  const e = t.replace(/\s+/g, "");
  if (!e)
    return {
      status: "incomplete",
      error: { code: "incomplete-expression", message: "Enter a number or calculation." }
    };
  let n = 0;
  for (const r of e)
    if (r === "(") n++;
    else if (r === ")" && (n--, n < 0))
      return {
        status: "invalid",
        error: { code: "invalid-expression", message: "Check the parentheses." }
      };
  return n > 0 ? {
    status: "incomplete",
    error: { code: "incomplete-expression", message: "Close the parenthesis." }
  } : /[+\-*/]$/.test(e) ? {
    status: "incomplete",
    error: { code: "incomplete-expression", message: "Finish the calculation." }
  } : /^[*/]/.test(e) ? {
    status: "invalid",
    error: { code: "invalid-expression", message: "Enter a valid calculation." }
  } : null;
}
function Jv(t) {
  return t === "*" ? "Type a number to multiply by." : t === "/" ? "Type a number to divide by." : t === "-" ? "Type an amount to subtract." : "Type an amount to add.";
}
function Gv(t, e, n) {
  const r = e === "+" ? t + n : e === "-" ? t - n : e === "*" ? t * n : t / n;
  return Number.isFinite(r) ? r : null;
}
function Xv(t, e, n, r) {
  const i = {
    key: n.key,
    snapshot: n.snapshot,
    raw: r,
    kind: e.kind,
    status: "empty",
    computed: !1
  };
  if (e.kind === "empty")
    return { draft: e, target: i };
  if (e.kind === "formula")
    return {
      draft: e,
      target: { ...i, status: "formula" }
    };
  if (e.kind === "literal") {
    const y = t.parseLiteral ? t.parseLiteral(e.raw) : Yv(e.raw);
    if (!y.ok)
      return {
        draft: e,
        target: {
          ...i,
          status: "invalid",
          error: gi(y, "Enter a valid number.")
        }
      };
    if (!Number.isFinite(y.value))
      return {
        draft: e,
        target: {
          ...i,
          status: "invalid",
          error: { code: "non-finite", message: "Enter a finite number." }
        }
      };
    const w = ms(y.value);
    return {
      draft: e,
      target: {
        ...i,
        status: "valid",
        value: w,
        text: e.raw,
        display: t.format(w)
      }
    };
  }
  if (e.kind === "arithmetic") {
    const y = Hn(e.expression).trim(), w = Il(y, n.snapshot);
    if (!w.ok)
      return {
        draft: e,
        target: { ...i, status: "invalid", error: w.error, usesSnapshot: e.usesSnapshot }
      };
    const S = zl(w.expression);
    if (S)
      return {
        draft: e,
        target: {
          ...i,
          status: S.status,
          error: S.error,
          usesSnapshot: e.usesSnapshot
        }
      };
    const N = t.evaluate(w.expression);
    if (!N.ok)
      return {
        draft: e,
        target: {
          ...i,
          status: "invalid",
          error: gi(N, "Enter a valid calculation."),
          usesSnapshot: e.usesSnapshot
        }
      };
    let C = N.value;
    if (!Number.isFinite(C))
      return {
        draft: e,
        target: {
          ...i,
          status: "invalid",
          error: { code: "non-finite", message: "Result is too large." },
          usesSnapshot: e.usesSnapshot
        }
      };
    if (t.constrain) {
      const A = t.constrain(C, { kind: "arithmetic", targetKey: n.key });
      if (!A.ok)
        return {
          draft: e,
          target: {
            ...i,
            status: "invalid",
            error: gi(A, "Enter a valid result."),
            usesSnapshot: e.usesSnapshot
          }
        };
      if (C = A.value, !Number.isFinite(C))
        return {
          draft: e,
          target: {
            ...i,
            status: "invalid",
            error: { code: "non-finite", message: "Result is too large." },
            usesSnapshot: e.usesSnapshot
          }
        };
    }
    C = ms(C);
    const $ = t.format(C), E = {
      left: y,
      right: "",
      result: $,
      text: `${y} → ${$}`
    }, k = typeof n.snapshot == "number" && Number.isFinite(n.snapshot), T = e.usesSnapshot && k ? `This cell = ${t.format(n.snapshot)}` : void 0;
    return {
      draft: e,
      target: {
        ...i,
        status: "valid",
        computed: !0,
        value: C,
        text: Pl(t, C),
        display: $,
        equation: E,
        ...T ? { detail: T } : {},
        usesSnapshot: e.usesSnapshot
      }
    };
  }
  const o = e.operator, s = Hn(e.operand).trim();
  if (!s)
    return {
      draft: e,
      target: {
        ...i,
        status: "incomplete",
        operator: o,
        error: { code: "incomplete-expression", message: Jv(o) },
        usesSnapshot: e.usesSnapshot
      }
    };
  const a = Il(s, n.snapshot);
  if (!a.ok)
    return {
      draft: e,
      target: { ...i, status: "invalid", operator: o, error: a.error, usesSnapshot: e.usesSnapshot }
    };
  const l = zl(a.expression);
  if (l)
    return {
      draft: e,
      target: {
        ...i,
        status: l.status,
        operator: o,
        error: l.error,
        usesSnapshot: e.usesSnapshot
      }
    };
  if (!(typeof n.snapshot == "number" && Number.isFinite(n.snapshot)))
    return {
      draft: e,
      target: {
        ...i,
        status: "invalid",
        operator: o,
        error: { code: "missing-snapshot", message: "No current value is available for this adjustment." },
        usesSnapshot: e.usesSnapshot
      }
    };
  const u = t.evaluate(a.expression);
  if (!u.ok)
    return {
      draft: e,
      target: {
        ...i,
        status: "invalid",
        operator: o,
        error: gi(u, "Enter a valid adjustment."),
        usesSnapshot: e.usesSnapshot
      }
    };
  if (!Number.isFinite(u.value))
    return {
      draft: e,
      target: {
        ...i,
        status: "invalid",
        operator: o,
        error: { code: "non-finite", message: "Enter a finite number." },
        usesSnapshot: e.usesSnapshot
      }
    };
  if (o === "/" && u.value === 0)
    return {
      draft: e,
      target: {
        ...i,
        status: "invalid",
        operator: o,
        error: { code: "division-by-zero", message: "Cannot divide by zero." },
        usesSnapshot: e.usesSnapshot
      }
    };
  const f = Gv(n.snapshot, o, u.value);
  if (f === null)
    return {
      draft: e,
      target: {
        ...i,
        status: "invalid",
        operator: o,
        error: { code: "non-finite", message: "Result is too large." },
        usesSnapshot: e.usesSnapshot
      }
    };
  let d = f;
  if (t.constrain) {
    const y = t.constrain(d, {
      kind: "adjustment",
      operator: o,
      targetKey: n.key
    });
    if (!y.ok)
      return {
        draft: e,
        target: {
          ...i,
          status: "invalid",
          operator: o,
          error: gi(y, "Enter a valid result."),
          usesSnapshot: e.usesSnapshot
        }
      };
    if (d = y.value, !Number.isFinite(d))
      return {
        draft: e,
        target: {
          ...i,
          status: "invalid",
          operator: o,
          error: { code: "non-finite", message: "Result is too large." },
          usesSnapshot: e.usesSnapshot
        }
      };
  }
  d = ms(d);
  const h = t.format(d), m = n.baseLabel ?? t.format(n.snapshot), g = `${sd(o)} ${s}`, b = {
    left: m,
    operator: o,
    right: g,
    result: h,
    text: `${m} ${g} → ${h}`
  }, v = e.usesSnapshot ? `This cell = ${t.format(n.snapshot)}` : void 0;
  return {
    draft: e,
    target: {
      ...i,
      status: "valid",
      computed: !0,
      value: d,
      text: Pl(t, d),
      display: h,
      equation: b,
      ...v ? { detail: v } : {},
      operator: o,
      usesSnapshot: e.usesSnapshot
    }
  };
}
function gs(t, e, n) {
  return {
    ok: !1,
    status: n,
    kind: t.kind,
    raw: e,
    ...t.kind === "formula" || t.kind === "arithmetic" ? { expression: t.expression } : {},
    targets: [],
    updates: {},
    texts: {}
  };
}
function ld(t, e, n, r = {}) {
  const i = String(e ?? "").trim(), o = r.directOperator ?? t.directOperator ?? "adjustment", s = Vv(i, { ...r, directOperator: o });
  if (s.kind === "empty") return gs(s, i, "empty");
  if (s.kind === "formula") {
    const y = gs(s, i, "formula");
    return y.targets = n.map((w) => ({
      key: w.key,
      snapshot: w.snapshot,
      raw: i,
      kind: "formula",
      status: "formula",
      computed: !1
    })), y;
  }
  if (n.length === 0) return gs(s, i, "empty");
  const l = n.map((y) => Xv(t, s, y, s.raw)).map((y) => y.target), c = l.find((y) => y.status === "invalid"), u = l.find((y) => y.status === "incomplete"), f = l.every((y) => y.status === "valid"), d = l[0], h = c ? "invalid" : u ? "incomplete" : f ? "valid" : "empty", m = {}, g = {};
  if (f)
    for (const y of l)
      y.value === void 0 || y.text === void 0 || (m[y.key] = y.value, g[y.key] = y.text);
  const b = c ?? u;
  return {
    ok: f,
    status: h,
    kind: s.kind,
    raw: i,
    ...s.kind === "arithmetic" || s.kind === "adjustment" ? { expression: s.kind === "arithmetic" ? s.expression : s.operand } : {},
    targets: l,
    updates: m,
    texts: g,
    ...d != null && d.display ? { display: d.display } : {},
    ...d != null && d.detail ? { detail: d.detail } : {},
    ...d != null && d.equation ? { equation: d.equation } : {},
    ...d != null && d.operator ? { operator: d.operator } : {},
    ...b != null && b.error ? { error: b.error } : {}
  };
}
function Ux(t, e, n = {}) {
  const r = n.allowClear ?? !0;
  let i = 0, o;
  const s = [], a = {}, l = {};
  for (const u of e) {
    const f = String(u.raw ?? "").trim();
    if (!f) {
      if (r)
        s.push({ key: u.key, raw: f, blank: !0, status: "empty", text: "" }), l[u.key] = "";
      else {
        const g = {
          code: "incomplete-expression",
          message: "Enter a number — use 0 for zero."
        };
        i++, o || (o = g), s.push({ key: u.key, raw: f, blank: !0, status: "invalid", error: g });
      }
      continue;
    }
    const d = ld(
      t,
      f,
      [{ key: u.key, snapshot: u.snapshot, ...u.baseLabel !== void 0 ? { baseLabel: u.baseLabel } : {} }],
      n
    ), h = d.targets[0];
    if (!d.ok || !h || h.status !== "valid") {
      const g = d.error ?? (h == null ? void 0 : h.error) ?? (d.status === "formula" ? { code: "invalid-expression", message: "Formulas are not available in a plain numeric grid." } : { code: "invalid-expression", message: (h == null ? void 0 : h.status) === "incomplete" ? "Finish the calculation." : "Enter a valid number." });
      i++, o || (o = g), s.push({
        key: u.key,
        raw: f,
        blank: !1,
        status: d.status === "formula" ? "formula" : d.status === "incomplete" ? "incomplete" : "invalid",
        error: g,
        ...h != null && h.operator ? { operator: h.operator } : {}
      });
      continue;
    }
    const m = {
      key: u.key,
      raw: f,
      blank: !1,
      status: "valid",
      ...h.value !== void 0 ? { value: h.value } : {},
      ...h.text !== void 0 ? { text: h.text } : {},
      ...h.display !== void 0 ? { display: h.display } : {},
      ...h.equation ? { equation: h.equation } : {}
    };
    s.push(m), h.value !== void 0 && (a[u.key] = h.value), h.text !== void 0 && (l[u.key] = h.text);
  }
  const c = i === 0;
  return {
    ok: c,
    cells: s,
    errors: i,
    updates: c ? a : {},
    texts: c ? l : {},
    ...o ? { firstError: o } : {}
  };
}
function Jx(t = {}) {
  const e = {
    evaluate: t.evaluate ?? ((n) => {
      const r = Number(Hn(n));
      return Number.isFinite(r) ? { ok: !0, value: r } : { ok: !1, code: "invalid-expression", message: "Enter a valid calculation." };
    }),
    format: t.format ?? ad
  };
  return t.parseLiteral && (e.parseLiteral = t.parseLiteral), t.constrain && (e.constrain = t.constrain), t.directOperator && (e.directOperator = t.directOperator), t.serialize && (e.serialize = t.serialize), e;
}
function Zv(t, e, n, r, i, o) {
  var l, c;
  const s = t.targets[0], a = n.trim();
  if (t.status === "valid" && s) {
    if (!s.computed && !o) return { preview: null, error: !1 };
    const u = {
      result: s.display ?? ""
    };
    return s.equation && (u.equation = {
      left: s.equation.left,
      right: s.equation.right,
      result: ""
    }), s.detail && (u.detail = s.detail), { preview: u, error: !1 };
  }
  if (t.status === "invalid") {
    if (!a) return { preview: null, error: !1 };
    const u = ((l = t.error) == null ? void 0 : l.message) ?? "Enter a valid number or calculation.";
    return { preview: { result: u, error: u }, error: !0 };
  }
  if (t.status === "incomplete") {
    if (!a) return { preview: null, error: !1 };
    const u = ((c = t.error) == null ? void 0 : c.message) ?? "Finish the calculation.", f = (s == null ? void 0 : s.operator) ?? t.operator;
    return f ? {
      preview: {
        result: `${i ?? (typeof r == "number" && Number.isFinite(r) ? e.format(r) : "")} ${sd(f)} …`,
        detail: u
      },
      error: !1
    } : {
      preview: { result: `${a} …`, detail: u },
      error: !1
    };
  }
  if (t.status === "formula") {
    if (!a) return { preview: null, error: !1 };
    const u = "Enter a number or calculation.";
    return { preview: { result: u, error: u }, error: !0 };
  }
  return { preview: null, error: !1 };
}
function Gx({
  value: t,
  onChange: e,
  adapter: n,
  baseValue: r,
  baseLabel: i,
  classify: o,
  onCommit: s,
  onCancel: a,
  onKeyDown: l,
  onBlur: c,
  autoFocus: u = !1,
  selectAllOnOpen: f = !1,
  readOnly: d = !1,
  disabled: h = !1,
  ariaLabel: m = "Numeric value",
  placeholder: g,
  bare: b = !1,
  className: v,
  inputClassName: y,
  inputStyle: w,
  previewPlacement: S = "popover",
  showLiteralPreview: N = !1,
  literalEnterMovement: C = "next-row",
  blockInvalidComputed: $ = !0,
  commitOnBlur: E = !1,
  testId: k
}) {
  const T = M(null), A = M(!1), D = fr(), Y = o == null ? void 0 : o.explicit, V = o == null ? void 0 : o.directOperator, W = je(
    () => ld(
      n,
      t,
      [{
        key: "field",
        snapshot: r ?? null,
        ...i !== void 0 ? { baseLabel: i } : {}
      }],
      {
        ...Y !== void 0 ? { explicit: Y } : {},
        ...V !== void 0 ? { directOperator: V } : {}
      }
    ),
    [n, t, r, i, Y, V]
  ), { preview: _, error: Q } = Zv(
    W,
    n,
    t,
    r,
    i,
    N
  ), B = !!_ && !h && !d, te = !!(_ != null && _.error) && _.error === _.result, fe = W.kind === "arithmetic" || W.kind === "adjustment", be = $ && fe && (W.status === "invalid" || W.status === "incomplete");
  it(() => {
    if (!u || h || d) return;
    const Z = T.current;
    Z && (Z.focus(), f ? Z.select() : Z.setSelectionRange(Z.value.length, Z.value.length));
  }, []);
  const R = (Z) => {
    if (h || d || be || A.current) return;
    A.current = !0;
    const ve = W.targets[0];
    s == null || s({
      draft: t,
      kind: W.kind,
      status: W.status,
      ...(ve == null ? void 0 : ve.value) !== void 0 ? { value: ve.value } : {},
      ...(ve == null ? void 0 : ve.text) !== void 0 ? { text: ve.text } : {},
      computed: !!(ve != null && ve.computed),
      movement: Z
    });
  }, Le = (Z) => {
    if (!(h || d) && (l == null ? void 0 : l(Z)) !== !0) {
      if (Z.key === "Escape") {
        Z.preventDefault(), Z.stopPropagation(), A.current = !0, a == null || a();
        return;
      }
      if (Z.key === "Enter" && !Z.shiftKey) {
        if (Z.preventDefault(), Z.stopPropagation(), tn(Z) || be) return;
        const ve = W.kind === "literal" || W.kind === "formula" || W.kind === "empty" ? C : "stay";
        R(ve);
        return;
      }
      if (Z.key === "Tab") {
        if (Z.preventDefault(), Z.stopPropagation(), be) return;
        R(Z.shiftKey ? "prev-col" : "next-col");
      }
    }
  }, Be = b ? `w-full min-w-0 border-0 bg-transparent p-0 font-sans tabular-nums outline-none shadow-none ${y ?? ""}` : `w-full min-w-0 tabular-nums ui-input disabled:cursor-not-allowed disabled:opacity-50 read-only:cursor-default ${nt ? "ui-touch-editable" : ""} ${y ?? ""}`, Ce = b ? {
    display: "block",
    height: "100%",
    minHeight: 16,
    resize: "none",
    whiteSpace: "pre",
    overflow: "hidden",
    fontSize: "inherit",
    lineHeight: "16px",
    fontFamily: "inherit",
    color: "var(--gdg-text-dark, var(--ui-input-text, #18181b))",
    caretColor: "var(--gdg-text-dark, var(--ui-input-text, #18181b))",
    background: "transparent",
    ...w
  } : {
    fontVariantNumeric: "tabular-nums",
    resize: "none",
    overflow: "hidden",
    whiteSpace: "pre",
    ...h ? { opacity: 0.55, cursor: "not-allowed" } : {},
    ...d && !h ? { cursor: "default" } : {},
    ...w
  }, ue = /* @__PURE__ */ p(
    "textarea",
    {
      ref: T,
      rows: 1,
      wrap: "off",
      "data-numeric-entry": "",
      "data-numeric-kind": W.kind,
      "data-numeric-status": W.status,
      "data-testid": k,
      value: t,
      readOnly: d,
      disabled: h,
      autoFocus: u && !h && !d,
      autoComplete: "off",
      autoCorrect: "off",
      spellCheck: !1,
      inputMode: "decimal",
      "aria-label": m,
      "aria-invalid": B && Q ? !0 : void 0,
      "aria-describedby": B && (_ != null && _.error) ? D : void 0,
      placeholder: g,
      className: Be,
      style: Ce,
      onChange: (Z) => {
        A.current = !1, e(Z.target.value);
      },
      onKeyDown: Le,
      onBlur: () => {
        c == null || c(), E && !be && R("stay");
      }
    }
  );
  return b ? /* @__PURE__ */ I(At, { children: [
    ue,
    S === "popover" && B && _ && /* @__PURE__ */ p(
      Fs,
      {
        open: !0,
        anchorRef: T,
        preview: _,
        errorId: D,
        errorIsResult: te
      }
    )
  ] }) : /* @__PURE__ */ I("div", { className: `flex min-w-0 flex-col gap-1 ${v ?? ""}`, children: [
    ue,
    S === "below" && B && _ && /* @__PURE__ */ p(
      ka,
      {
        preview: _,
        errorId: D,
        errorIsResult: te,
        placement: "below"
      }
    ),
    S === "popover" && B && _ && /* @__PURE__ */ p(
      Fs,
      {
        open: !0,
        anchorRef: T,
        preview: _,
        errorId: D,
        errorIsResult: te
      }
    )
  ] });
}
function Qv(t) {
  return t === "error" ? "text-rose-500" : t === "warning" ? "text-amber-600" : "text-[color:var(--ui-text-faint)]";
}
function eb(t) {
  return t === "error" ? "text-rose-500" : t === "warning" ? "text-amber-600" : "text-[color:var(--ui-text-strong)]";
}
function Xx({
  open: t,
  onClose: e,
  entries: n,
  onInsert: r,
  closeOnInsert: i = !0,
  title: o = "Formula browser",
  icon: s,
  searchPlaceholder: a = "Search functions, references and values…",
  emptyLabel: l = "No matching entries",
  categoryLabels: c,
  categoryOrder: u,
  width: f = "max-w-2xl",
  variant: d = "simple",
  allCategoryLabel: h = "All",
  showInsert: m = !0,
  onReferenceLine: g,
  onCopy: b,
  entryAction: v,
  readOnly: y = !1
}) {
  const [w, S] = ae(""), [N, C] = ae("all"), [$, E] = ae(null), [k, T] = ae(null), A = M(null), D = M(null), Y = M(null), V = fr().replace(/[^a-zA-Z0-9_-]/g, ""), W = je(() => ({
    ...c ? { labels: c } : {},
    ...u ? { order: u } : {}
  }), [c, u]), _ = je(() => id(n, w), [n, w]), Q = je(() => Os(_, W), [W, _]), B = je(() => Os(n, W), [n, W]), te = je(
    () => [
      { key: "all", label: h },
      ...B.map((O) => ({ key: O.key, label: O.label }))
    ],
    [B, h]
  ), fe = je(() => {
    const O = { all: _.length };
    for (const we of _) {
      const le = Qr(we);
      O[le] = (O[le] ?? 0) + 1;
    }
    return O;
  }, [_]), be = je(
    () => N === "all" ? _ : _.filter((O) => Qr(O) === N),
    [N, _]
  ), R = je(
    () => be.find((O) => O.key === $) ?? be[0] ?? null,
    [$, be]
  ), Le = R ? be.findIndex((O) => O.key === R.key) : -1, Be = m && !!g;
  if (de(() => {
    t && (S(""), C("all"), E(null), T(null));
  }, [t]), de(() => {
    d === "book" && (!$ && be.length > 0 || $ && be.length > 0 && !be.some((O) => O.key === $)) && E(be[0].key);
  }, [$, d, be]), de(() => {
    var we, le;
    if (d !== "book" || Le < 0) return;
    const O = (we = D.current) == null ? void 0 : we.querySelector(`[data-formula-browser-index="${Le}"]`);
    (le = O == null ? void 0 : O.scrollIntoView) == null || le.call(O, { block: "nearest" });
  }, [N, w, Le, d]), de(() => () => {
    Y.current && window.clearTimeout(Y.current);
  }, []), !t) return null;
  const Ce = (O) => {
    O.disabled || r(O) === !1 || i && e();
  };
  if (d === "simple")
    return /* @__PURE__ */ p(
      Io,
      {
        open: !0,
        onClose: e,
        title: o,
        icon: s,
        width: f,
        footer: /* @__PURE__ */ p(ks, { children: /* @__PURE__ */ p(ar, { variant: "ghost", onClick: e, children: "Close" }) }),
        children: /* @__PURE__ */ I("div", { className: "flex flex-col gap-3 p-4", "data-formula-browser": !0, "data-formula-browser-variant": "simple", children: [
          /* @__PURE__ */ p(
            "input",
            {
              type: "text",
              value: w,
              onChange: (O) => S(O.target.value),
              placeholder: a,
              "aria-label": "Search formula browser",
              spellCheck: !1,
              autoFocus: !0,
              className: `w-full ${Zn("md")}`,
              "data-formula-browser-search": !0
            }
          ),
          Q.length === 0 ? /* @__PURE__ */ p("p", { className: "py-6 text-center text-xs text-[color:var(--ui-text-muted)]", role: "status", children: l }) : /* @__PURE__ */ p("div", { className: "flex max-h-[55vh] flex-col gap-4 overflow-y-auto pr-1", "data-formula-browser-results": !0, children: Q.map((O) => /* @__PURE__ */ I("section", { "data-formula-browser-group": O.key, className: "flex flex-col gap-1", children: [
            /* @__PURE__ */ p("h3", { className: "px-1 text-[11px] font-semibold uppercase tracking-wide text-[color:var(--ui-text-muted)]", children: O.label }),
            /* @__PURE__ */ p("ul", { role: "list", className: "flex flex-col gap-0.5", children: O.entries.map((we) => /* @__PURE__ */ p("li", { children: /* @__PURE__ */ p(
              "button",
              {
                type: "button",
                disabled: we.disabled,
                "data-formula-browser-entry": we.key,
                onClick: () => Ce(we),
                className: "flex w-full items-start gap-3 rounded-[var(--ui-radius-btn)] px-2 py-1.5 text-left transition-colors hover:bg-[var(--ui-item-hover-bg)] disabled:opacity-40 disabled:pointer-events-none",
                children: /* @__PURE__ */ I("span", { className: "min-w-0 flex-1", children: [
                  /* @__PURE__ */ p("span", { className: "block truncate text-xs font-semibold text-[color:var(--ui-text-strong)]", children: we.label }),
                  we.detail && /* @__PURE__ */ p("span", { className: "block text-xs text-[color:var(--ui-text-muted)]", children: we.detail }),
                  we.example && /* @__PURE__ */ p("code", { className: "mt-0.5 block break-words text-[11px] text-[color:var(--ui-text-faint)]", children: we.example })
                ] })
              }
            ) }, we.key)) })
          ] }, O.key)) })
        ] })
      }
    );
  const ue = (O) => v ? O.disabled ? "none" : v(O) : Dv(O, { showInsert: m, canReferenceLine: Be }), Z = (O) => {
    if (!O) return null;
    const we = ue(O);
    if (we === "insert")
      return {
        kind: "insert",
        label: "Insert",
        icon: /* @__PURE__ */ p($a, { className: "w-3.5 h-3.5", "aria-hidden": "true" })
      };
    if (we === "reference-line")
      return {
        kind: "reference",
        label: "Insert @",
        icon: /* @__PURE__ */ p($a, { className: "w-3.5 h-3.5", "aria-hidden": "true" })
      };
    if (we === "copy") {
      const le = k === O.key;
      return {
        kind: "copy",
        label: le ? "Copied" : "Copy syntax",
        icon: le ? /* @__PURE__ */ p(pr, { className: "w-3.5 h-3.5", "aria-hidden": "true" }) : /* @__PURE__ */ p(Hl, { className: "w-3.5 h-3.5", "aria-hidden": "true" })
      };
    }
    return null;
  }, ve = (O, we = Z(O)) => {
    var le;
    if (!(!O || !we)) {
      if (we.kind === "insert") {
        if (y || r(O) === !1) return;
        i && e();
        return;
      }
      if (we.kind === "reference") {
        if (y) return;
        g == null || g(), i && e();
        return;
      }
      if (we.kind === "copy") {
        const Ie = O.copyText ?? O.insert ?? O.key;
        b ? b(Ie, O) : typeof navigator < "u" && ((le = navigator.clipboard) != null && le.writeText) && navigator.clipboard.writeText(Ie).catch(() => {
        }), T(O.key), Y.current && window.clearTimeout(Y.current), Y.current = window.setTimeout(() => T(null), 1500);
      }
    }
  }, Re = () => {
    var O;
    (O = A.current) == null || O.focus();
  }, F = (O) => {
    E(O.key), Re();
  }, G = (O) => {
    if (be.length === 0) return;
    const we = Le >= 0 ? Le : 0, le = Math.max(0, Math.min(be.length - 1, we + O));
    E(be[le].key);
  }, U = (O) => {
    if (!tn(O)) {
      if (O.key === "ArrowDown") {
        O.preventDefault(), G(1);
        return;
      }
      if (O.key === "ArrowUp") {
        O.preventDefault(), G(-1);
        return;
      }
      if (O.key === "Home" && O.target === A.current) {
        O.preventDefault(), be.length > 0 && E(be[0].key);
        return;
      }
      if (O.key === "End" && O.target === A.current) {
        O.preventDefault(), be.length > 0 && E(be[be.length - 1].key);
        return;
      }
      if (O.key === "Enter") {
        if (O.target.tagName === "BUTTON") return;
        O.preventDefault(), ve(R);
      }
    }
  }, ye = (O) => `${V}-row-${O}`, xe = (O) => {
    var le;
    const we = Qr(O);
    return ((le = te.find((Ie) => Ie.key === we)) == null ? void 0 : le.label) ?? we;
  }, ze = Z(R), ke = R ? /* @__PURE__ */ I(
    "div",
    {
      className: "flex min-h-0 flex-col overflow-y-auto scrollbar-custom border-t border-[color:var(--ui-border)] p-4 md:w-[260px] md:shrink-0 md:border-l md:border-t-0",
      "data-formula-browser-details": !0,
      children: [
        /* @__PURE__ */ p("div", { className: "text-[10px] font-semibold uppercase tracking-wider text-[color:var(--ui-text-faint)]", children: xe(R) }),
        /* @__PURE__ */ p("h3", { className: "mt-1 break-words font-mono text-[13px] font-semibold leading-snug text-[color:var(--ui-text-strong)]", children: R.label }),
        R.result && /* @__PURE__ */ p(
          "p",
          {
            className: `mt-1 break-words text-[11.5px] leading-snug tabular-nums ${eb(R.result.tone)}`,
            "data-formula-browser-result": !0,
            children: R.result.text
          }
        ),
        R.detail && /* @__PURE__ */ p("p", { className: "mt-2 break-words text-[12px] leading-relaxed text-[color:var(--ui-text-muted)]", children: R.detail }),
        R.example && /* @__PURE__ */ I(
          "div",
          {
            className: "mt-3 rounded-md border border-[color:var(--ui-border)] bg-[var(--ui-card-bg)] px-2.5 py-2",
            "data-formula-browser-example": !0,
            children: [
              /* @__PURE__ */ p("div", { className: "text-[9.5px] font-semibold uppercase tracking-wider text-[color:var(--ui-text-faint)]", children: "Example" }),
              /* @__PURE__ */ p("code", { className: "mt-1 block whitespace-pre-wrap break-words font-mono text-[11.5px] leading-snug text-[color:var(--ui-text-strong)]", children: R.example })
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
    Io,
    {
      open: !0,
      onClose: e,
      title: o,
      icon: s,
      width: f,
      footer: /* @__PURE__ */ p(ks, { children: /* @__PURE__ */ I("div", { className: "flex w-full items-center gap-2", "data-formula-browser-footer": !0, children: [
        /* @__PURE__ */ I("div", { className: "hidden min-w-0 flex-1 items-center gap-3 text-[10.5px] text-[color:var(--ui-text-faint)] sm:flex", children: [
          /* @__PURE__ */ I("span", { children: [
            /* @__PURE__ */ p("kbd", { className: "font-sans", children: "↑↓" }),
            " Select"
          ] }),
          /* @__PURE__ */ I("span", { children: [
            /* @__PURE__ */ p("kbd", { className: "font-sans", children: "↵" }),
            " ",
            m ? "Insert" : "Copy"
          ] }),
          /* @__PURE__ */ I("span", { children: [
            /* @__PURE__ */ p("kbd", { className: "font-sans", children: "Esc" }),
            " Close"
          ] })
        ] }),
        /* @__PURE__ */ I("div", { className: "ml-auto flex items-center gap-2", children: [
          /* @__PURE__ */ p(ar, { variant: "ghost", onClick: e, children: "Close" }),
          ze && /* @__PURE__ */ I(
            ar,
            {
              variant: "hero",
              onClick: () => ve(R, ze),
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
      children: /* @__PURE__ */ I(
        "div",
        {
          className: "flex h-[min(560px,72dvh)] min-h-0 flex-col outline-none",
          "data-formula-browser": !0,
          "data-formula-browser-variant": "book",
          onKeyDown: U,
          children: [
            /* @__PURE__ */ I("div", { className: "shrink-0 border-b border-[color:var(--ui-border)] px-4 py-3", children: [
              /* @__PURE__ */ p(
                "input",
                {
                  ref: A,
                  className: `${Zn("md")} w-full`,
                  value: w,
                  onChange: (O) => {
                    S(O.target.value), C("all"), E(null), T(null);
                  },
                  placeholder: a,
                  "aria-label": "Search formula browser",
                  role: "combobox",
                  "aria-expanded": "true",
                  "aria-controls": `${V}-listbox`,
                  "aria-autocomplete": "list",
                  "aria-activedescendant": Le >= 0 ? ye(Le) : void 0,
                  autoFocus: !0,
                  spellCheck: !1,
                  "data-formula-browser-search": !0
                }
              ),
              /* @__PURE__ */ p("div", { className: "mt-2 md:hidden", children: /* @__PURE__ */ p(
                "select",
                {
                  value: N,
                  onChange: (O) => C(O.target.value),
                  "aria-label": "Formula browser category",
                  className: `${Zn("sm")} w-full`,
                  "data-formula-browser-category-select": !0,
                  children: te.map((O) => /* @__PURE__ */ I("option", { value: O.key, children: [
                    O.label,
                    " (",
                    fe[O.key] ?? 0,
                    ")"
                  ] }, O.key))
                }
              ) })
            ] }),
            /* @__PURE__ */ I("div", { className: "sr-only", role: "status", "aria-live": "polite", "data-formula-browser-count": !0, children: [
              be.length,
              " ",
              be.length === 1 ? "result" : "results",
              w.trim() ? ` for ${w.trim()}` : ""
            ] }),
            /* @__PURE__ */ I("div", { className: "flex min-h-0 flex-1 flex-col md:flex-row", children: [
              /* @__PURE__ */ p(
                "nav",
                {
                  className: "hidden w-[150px] shrink-0 flex-col gap-0.5 overflow-y-auto border-r border-[color:var(--ui-border)] p-2 md:flex",
                  "aria-label": "Formula browser categories",
                  "data-formula-browser-categories": !0,
                  children: te.map((O) => {
                    const we = N === O.key;
                    return /* @__PURE__ */ I(
                      "button",
                      {
                        type: "button",
                        onClick: () => C(O.key),
                        "aria-pressed": we,
                        "data-formula-browser-category": O.key,
                        className: `flex h-8 shrink-0 items-center justify-between gap-2 rounded-md px-2.5 text-left text-[11.5px] ${we ? "bg-[var(--ui-item-hover-bg)] font-medium text-[color:var(--ui-text-strong)]" : "text-[color:var(--ui-text-muted)] hover:bg-[var(--ui-item-hover-bg)] hover:text-[color:var(--ui-text-strong)]"}`,
                        children: [
                          /* @__PURE__ */ p("span", { className: "truncate", children: O.label }),
                          /* @__PURE__ */ p("span", { className: "shrink-0 text-[10px] tabular-nums text-[color:var(--ui-text-faint)]", children: fe[O.key] ?? 0 })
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
                  ref: D,
                  className: "min-h-0 flex-1 overflow-y-auto scrollbar-custom p-1.5",
                  id: `${V}-listbox`,
                  role: "listbox",
                  "aria-label": "Formula browser results",
                  "data-formula-browser-results": !0,
                  children: be.length === 0 ? /* @__PURE__ */ I("div", { className: "flex flex-col items-center gap-2.5 px-3 py-8 text-center", "data-formula-browser-empty": !0, children: [
                    /* @__PURE__ */ p("p", { className: "text-[12px] leading-relaxed text-[color:var(--ui-text-faint)]", children: w.trim() ? `No matches for “${w.trim()}”.` : l }),
                    w.trim() && /* @__PURE__ */ p(
                      "button",
                      {
                        type: "button",
                        onClick: () => {
                          S(""), C("all"), E(null), T(null), Re();
                        },
                        className: "rounded-md border border-[color:var(--ui-border)] px-2.5 py-1 text-[11px] font-medium text-[color:var(--ui-text-strong)] hover:bg-[var(--ui-item-hover-bg)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ui-accent-focus)]",
                        children: "Clear search"
                      }
                    )
                  ] }) : be.map((O, we) => {
                    var re, he;
                    const le = (R == null ? void 0 : R.key) === O.key, Ie = O.summary ?? ((re = O.result) == null ? void 0 : re.text) ?? "", j = O.summaryTone ?? ((he = O.result) == null ? void 0 : he.tone) ?? "normal";
                    return /* @__PURE__ */ I(
                      "button",
                      {
                        type: "button",
                        id: ye(we),
                        role: "option",
                        "aria-selected": le,
                        disabled: O.disabled,
                        "data-formula-browser-row": O.key,
                        "data-formula-browser-index": we,
                        "data-formula-browser-entry": O.key,
                        onClick: () => F(O),
                        onDoubleClick: () => ve(O),
                        className: `flex h-[34px] w-full cursor-default select-none items-center gap-2 rounded-md px-2.5 text-left disabled:opacity-40 disabled:pointer-events-none ${le ? "bg-[var(--ui-item-hover-bg)]" : "hover:bg-[var(--ui-item-hover-bg)]"}`,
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
                              className: `max-w-[46%] shrink-0 truncate text-[11px] tabular-nums ${Qv(j)}`,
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
              ke
            ] })
          ]
        }
      )
    }
  );
}
export {
  mn as ALL_COLUMNS_PRESET_ID,
  oi as ALL_COLUMNS_PRESET_NAME,
  qt as Button,
  ix as CardSection,
  Us as CheckMark,
  dc as Checkbox,
  Kb as Checklist,
  Xb as ChromeHeader,
  Gb as ContentRow,
  Ab as ContextMenu,
  Ib as ContextMenuDivider,
  Rb as ContextMenuItem,
  $b as ContextMenuSub,
  ba as DATE_TIME_SUPPORTED_OPERATORS,
  Zy as DEFAULT_STAT_EXCLUDED_ROLES,
  Fu as DRAG_ACTIVATION_DISTANCE,
  Sf as DROPDOWN_MAX_HEIGHT,
  Bb as DatePicker,
  Lb as DialogProvider,
  dy as DragGrip,
  jr as DropdownItem,
  Wi as DropdownMenu,
  wc as DropdownSubmenu,
  Xs as DropdownThemeContext,
  ry as FONTS,
  _b as FloatingChrome,
  Fb as FloatingToggle,
  oy as FontMenu,
  nx as FormatToolbar,
  Xx as FormulaBrowserDialog,
  Yx as FormulaInput,
  ka as FormulaPreviewContent,
  Fs as FormulaPreviewPopover,
  Iy as GLIDE_COLUMN_STORE_PREFIX,
  ya as GLIDE_COLUMN_STORE_VERSION,
  zx as GhostValueText,
  Uy as GlideColumnManagerDialog,
  Mx as GlideViewMenu,
  nt as IS_COARSE,
  hf as IS_TOUCH_CAPABLE,
  oh as ItemManagerDropdown,
  zb as LongPressMenuProvider,
  hr as MORPH_EASE,
  cn as MORPH_MS,
  _s as MORPH_OPACITY_MS,
  qi as MenuHighlightContext,
  vc as MenuSearchContext,
  Io as Modal,
  ks as ModalFooter,
  ar as ModalFooterButton,
  ox as MorphActionField,
  gy as MorphSearchField,
  uc as NO_SELECTION_IDS,
  rx as NumberInput,
  Gx as NumericEntryField,
  sx as PickerField,
  bb as PopoutWindowContext,
  tx as RICH_TEXT_STATE_IDLE,
  Hb as RadioList,
  ny as RichTextEditor,
  ly as SCRUB_PX_PER_STEP,
  _u as SearchMenu,
  Jb as SectionHeader,
  Ub as Seg,
  Ro as SelectionCheck,
  cc as SelectionContext,
  hc as SelectionFooter,
  Dx as SelectionStatsBar,
  Zb as StructureControls,
  ta as SubmenuContext,
  Tb as TAB_PILL,
  Dh as TB_BTN,
  so as TB_BTN_ICON,
  Lh as TB_DANGER,
  Ec as TB_DIVIDER,
  Ph as TB_INPUT,
  Yb as TB_NUM,
  Oh as TB_PICKER,
  jb as TB_ROW_LABEL,
  zh as TB_SEG,
  qb as TB_TOGGLE,
  Vb as TB_TOGGLE_OFF,
  Wb as TB_TOGGLE_ON,
  fc as TabFace,
  Mb as ThemeProvider,
  Eb as ThemeScope,
  Hg as Token,
  Kg as TokenChipView,
  Ug as TokenCompounds,
  ao as ToolButton,
  xr as Tooltip,
  js as ZOOM_FROM,
  yx as activeGlideColumnPresetId,
  wv as addClockMinutes,
  ed as applyCalendarOffset,
  gx as applyGlideColumnPreset,
  Yu as buildEditCommitBatch,
  ky as buildSearchMenuRows,
  Fy as builtInAllColumnsPreset,
  Tf as buttonCloudOf,
  yy as canEditRecordItem,
  ma as clampNumber,
  Vv as classifyNumericDraft,
  td as clockMinutes,
  yf as cloneOverlayClose,
  ie as coarsePx,
  Ex as commitEditOperation,
  by as composeEditedMultiText,
  nv as computeSelectionStats,
  cv as computeSelectionStatsChunked,
  zf as countHidden,
  rv as countReducer,
  Vx as createCatalogSuggestionProvider,
  Bx as createClockAdapter,
  Fx as createDateAdapter,
  Kx as createDurationAdapter,
  Tx as createEditSession,
  Jx as createNumericAdapter,
  wl as defaultGlideColumnLayout,
  Ix as defaultSelectionStatReducers,
  uv as defaultSelectionStatView,
  mx as deleteGlideColumnPreset,
  Li as editCellKey,
  bx as emptyGlideColumnStore,
  fl as enterTarget,
  ex as escapeHtml,
  xv as formatClockTime,
  Cv as formatDateTimeOperator,
  Ox as formatDateValue,
  kv as formatDurationValue,
  sd as formatNumericOperator,
  xl as formatPickerValues,
  Qr as formulaCatalogCategory,
  Os as formulaCatalogGroups,
  $v as formulaDecorationSegments,
  rd as formulaFragmentAt,
  xf as frameFromParts,
  Vl as getCoarseScale,
  ji as getDropdownClasses,
  Nb as getHardwareKeyboard,
  Sb as getLastPointerType,
  hv as ghostCanReset,
  Px as ghostOriginLabel,
  fv as ghostPresentation,
  pv as ghostResetLabel,
  dv as ghostValue,
  Lx as ghostValueFromLayer,
  By as glideColumnPresetList,
  Py as glideColumnReorderTargetIndex,
  kx as glideColumnStoreKey,
  ai as glideColumnZoneKeys,
  Di as glideColumnZoneOfKey,
  Ly as glideColumnZones,
  _y as glidePresetNameError,
  jy as glidePresetWidths,
  vx as groupGlideColumns,
  Pa as groupSelectionState,
  Ji as hasNumericSnapshotToken,
  Ty as hasPickerMatch,
  Zn as inputCls,
  Iv as insertFormulaText,
  fy as isDragActivated,
  Nx as isGlideCellSelectable,
  tn as isImeConfirm,
  gh as isInteractiveElement,
  Wr as isLinkedBoundary,
  xb as isPhoneViewport,
  bs as isTouchLike,
  Uu as iterateSelectionCells,
  Ls as lastPickerSegment,
  $s as linkedParentOf,
  wy as matchSearchItem,
  av as maxReducer,
  ov as meanReducer,
  Ax as medianReducer,
  oc as menuAttributesOf,
  Hi as menuThemeOf,
  sv as minReducer,
  ux as moveGlideColumn,
  qg as nearestChainEdge,
  yl as nearestDragTarget,
  Gl as nearestOverlayOrigin,
  zy as nextGlideColumnMove,
  Wu as normalizeEditOperation,
  va as normalizeGlideColumnSpecs,
  Hn as normalizeNumericExpression,
  zu as normalizeSpaces,
  Ql as observeFrame,
  bn as orderByCatalogue,
  Ur as overlayMorphEnabled,
  yv as parseCalendarOffset,
  bv as parseClockInput,
  gv as parseDateInput,
  xa as parseDurationInput,
  xx as parseGlideColumnStore,
  xy as parseSearchTags,
  Nv as parseTypedMathInput,
  My as pickerCommittedKeys,
  dr as pickerItemKey,
  ju as pickerItemLabel,
  Ny as pickerSegments,
  Hx as planDateTimeEntry,
  jx as planDateTimeMath,
  qx as planDateTimeMathAcrossTargets,
  _x as planDateTimePaste,
  Gy as planEditOperation,
  ld as planNumericEntry,
  Ux as planNumericPaste,
  gf as playOverlayClose,
  mf as playOverlayOpen,
  dl as preprocessTokenHtml,
  Ky as presetListFor,
  Rv as previewTypedMath,
  lv as rangeReducer,
  Er as readFrame,
  Sx as remapGlideSpan,
  px as renameGlideColumnPreset,
  Oy as reorderGlideColumn,
  fx as resetGlideColumnOrder,
  Wg as resolveCompoundArrow,
  Dv as resolveFormulaBrowserAction,
  In as resolveGlideColumns,
  wr as resolvePickerSegment,
  bl as resolvePickerText,
  vy as resolveRecordEdit,
  cx as revealGlideColumns,
  er as revealRowInScroller,
  bf as safeAreaInsets,
  sr as sameSelection,
  Og as sanitizeRichText,
  hx as saveGlideColumnPreset,
  cy as scrubbedValue,
  id as searchFormulaCatalog,
  Wy as searchGlideColumns,
  Hu as searchMenuContent,
  Ef as segModeOf,
  ev as selectionStatsRanges,
  wx as serializeGlideColumnStore,
  wb as setCoarseScale,
  dx as setGlideColumnFrozen,
  La as setSelected,
  Dy as showAllGlideColumns,
  ax as snapshotGlideColumnLayout,
  Wx as splitFormulaEntry,
  ay as steppedValue,
  Sr as stripFormulaEntryPrefix,
  Qb as stripRichText,
  Fg as stripTokenWrappers,
  Il as substituteNumericSnapshotTokens,
  iv as sumReducer,
  lx as toggleGlideColumn,
  Pf as toggleSelected,
  Xn as tokenChainAt,
  Vr as tokenChainAtBoundary,
  _g as tokenIndexAt,
  $i as tokenKey,
  jg as tokenLinkFlags,
  Vg as tokenSpaceMarkerRanges,
  Rx as uniqueCountReducer,
  Ay as unknownPickerValues,
  kb as useCoarse,
  qo as useCoarseItemTap,
  Nt as useCoarseScale,
  ur as useCoarseSize,
  Oi as useCurrentDocument,
  Fi as useCurrentWindow,
  Db as useDialog,
  qs as useDropdownPosition,
  Zs as useDropdownTheme,
  $x as useGlideSelectionStats,
  Cb as useHardwareKeyboard,
  Sc as useInputSize,
  ea as useItemSize,
  rn as useKitTheme,
  pf as useLastPointerType,
  Pb as useLongPressOptOut,
  na as useMenuHighlight,
  th as useMenuSearch,
  Ki as useOverlayMorph,
  Hs as usePopoutWindow,
  Dr as usePortalTarget,
  sc as useRevealRowOnOpen,
  lc as useSelection,
  Of as useSelectionContext,
  $h as useSlidingPill,
  Ob as useTouchMode,
  py as useVerticalDragReorder,
  hy as verticalDragTransforms,
  vf as visualViewportBox,
  Cx as withGlideCellSelectable
};
