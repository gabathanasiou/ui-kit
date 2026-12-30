"use client";
var td = Object.defineProperty;
var nd = (t, e, n) => e in t ? td(t, e, { enumerable: !0, configurable: !0, writable: !0, value: n }) : t[e] = n;
var eo = (t, e, n) => nd(t, typeof e != "symbol" ? e + "" : e, n);
import { jsx as p, jsxs as A, Fragment as At } from "react/jsx-runtime";
import Et, { useContext as Hn, createContext as _n, useState as oe, useEffect as le, useRef as C, useCallback as ee, useLayoutEffect as at, useMemo as _e, useId as Mr, useImperativeHandle as Ds } from "react";
import * as kt from "@radix-ui/react-dropdown-menu";
import { Minus as rd, Check as fr, Search as Mi, X as Rr, Pencil as id, CopyPlus as Tl, Trash2 as fs, RotateCcw as Zr, Plus as Fo, ChevronRight as Ti, ChevronLeft as El, ArrowUp as od, ArrowDown as sd, ChevronDown as $n, Underline as ad, Strikethrough as ld, RemoveFormatting as cd, Link as ud, ChevronUp as dd, GripVertical as fd, Info as hd, Anchor as pd, Eye as yo, Lock as md, PinOff as gd, Pin as yd, Columns3 as Al, Copy as Il, BookOpen as vd, CornerDownLeft as Na } from "lucide-react";
import { computePosition as bd, offset as $l, flip as Rl, shift as Dl, size as xd, useFloating as wd, autoUpdate as kd } from "@floating-ui/react-dom";
import * as yr from "@radix-ui/react-dialog";
import { createPortal as ai, flushSync as Sd } from "react-dom";
import { mergeAttributes as Nd, ReactNodeViewRenderer as Cd, NodeViewWrapper as Md, useEditor as Td, EditorContent as Ed } from "@tiptap/react";
import { PluginKey as Dn, Plugin as jn, Selection as Vr, TextSelection as an, NodeSelection as pn, AllSelection as Ad } from "@tiptap/pm/state";
import { DecorationSet as bi, Decoration as Pl } from "@tiptap/pm/view";
import Id from "@tiptap/starter-kit";
import $d from "@tiptap/extension-placeholder";
import { TextStyle as Rd, FontFamily as Dd, FontSize as Pd } from "@tiptap/extension-text-style";
import Ld from "@tiptap/extension-color";
import zd from "@tiptap/extension-link";
import Od from "@tiptap/extension-underline";
import Fd from "@tiptap/suggestion";
import { Mention as Bd } from "@tiptap/extension-mention";
import { createRoot as Kd } from "react-dom/client";
const Hd = "[data-modal-stack]", _d = 'a[href], button, input, select, textarea, [tabindex], [contenteditable="true"], [role="button"], [role="link"], [role="menuitem"], [role="option"], [role="checkbox"], [role="radio"], [role="switch"], [role="tab"]', hs = 'a[href], button:not(:disabled), input:not(:disabled), select:not(:disabled), textarea:not(:disabled), [tabindex]:not([tabindex="-1"]), [contenteditable="true"]', jd = 2, Wd = 4, ko = /* @__PURE__ */ new WeakMap();
function So(t) {
  if (!t || typeof t != "object") return !1;
  const e = t;
  return e.nodeType === 1 && typeof e.closest == "function" && typeof e.querySelectorAll == "function" && !!e.ownerDocument;
}
function wn(t) {
  if (!So(t)) return !1;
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
function gr(t, e) {
  if (!Gn(t)) return !1;
  try {
    t.focus();
  } catch {
    return !1;
  }
  return e.activeElement === t;
}
function Ei(t) {
  if (!wn(t) || !t.isConnected) return { next: [], prev: [] };
  const e = t.ownerDocument, n = Array.from(e.querySelectorAll(hs)).filter((o) => wn(o) && o !== t && !t.contains(o) && Gn(o)), r = [], i = [];
  for (const o of n) {
    const s = t.compareDocumentPosition(o);
    s & Wd ? r.push(o) : s & jd && i.unshift(o);
  }
  return { next: r, prev: i };
}
function qd(t) {
  let e = null;
  if (So(t))
    e = t;
  else if (t && typeof t == "object") {
    const r = t.parentElement;
    So(r) && (e = r);
  }
  if (!e) return null;
  const n = e.closest(_d);
  return wn(n) ? n : wn(e) ? e : null;
}
function Vd(t) {
  return ko.get(t);
}
function Yd() {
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
function Fi(t) {
  let e = t ? Vd(t) : void 0;
  if (e || (e = Yd(), t && ko.set(t, e)), !t || typeof t.addEventListener != "function" || e.installed) return e;
  e.installed = !0;
  const n = (a) => ({
    el: a,
    seq: ++e.seq,
    ...Ei(a)
  }), r = (a) => {
    e.lastRestore = null;
    const l = qd(a.target);
    e.pointer = l ? n(l) : null;
  }, i = (a) => {
    const l = a.target;
    wn(l) && l !== t.body && (e.lastRestore = null, e.focused = n(l));
  }, o = () => Ud(t);
  t.addEventListener("pointerdown", r, !0), t.addEventListener("click", r, !0), t.addEventListener("focusin", i, !0);
  const s = t.defaultView;
  return s == null || s.addEventListener("pagehide", o), s == null || s.addEventListener("beforeunload", o), e.cleanup = () => {
    t.removeEventListener("pointerdown", r, !0), t.removeEventListener("click", r, !0), t.removeEventListener("focusin", i, !0), s == null || s.removeEventListener("pagehide", o), s == null || s.removeEventListener("beforeunload", o);
  }, e;
}
function Ud(t) {
  var n;
  if (!t) return;
  const e = ko.get(t);
  if (e)
    try {
      (n = e.cleanup) == null || n.call(e);
    } finally {
      e.cleanup = null, e.installed = !1, e.pointer = null, e.focused = null, e.lastRestore = null, ko.delete(t);
    }
}
typeof document < "u" && Fi(document);
function Gd(t, e) {
  var d, f;
  const n = Fi(t), r = (h) => wn(h) && wn(e) && e.contains(h), i = wn(t.activeElement) && !r(t.activeElement) ? t.activeElement : null, o = i && Gn(i) ? i : null, s = i ? ((d = n.focused) == null ? void 0 : d.el) === i ? n.focused.seq : ((f = n.pointer) == null ? void 0 : f.el) === i ? n.pointer.seq : 0 : 0, a = [n.pointer, n.focused].filter((h) => !!h && !r(h.el)).sort((h, m) => m.seq - h.seq)[0];
  let l = null, c = [], u = [];
  return a && a.seq > s ? Gn(a.el) ? (l = a.el, { next: c, prev: u } = Ei(l)) : (c = a.next, u = a.prev) : o ? (l = o, { next: c, prev: u } = Ei(l)) : a && (c = a.next, u = a.prev), { doc: t, opener: l, next: c, prev: u, openSeq: ++n.openSeq };
}
function Jd(t, e) {
  const n = t.doc, r = Fi(n), i = wn(n.activeElement) ? n.activeElement : null, o = !!i && So(e) && e.contains(i), s = i && !o && Gn(i) ? i : null;
  if (s) {
    const f = r.lastRestore;
    if (!(!!f && f.el === s && t.openSeq < f.openSeq)) return "kept";
  }
  const a = (f) => (r.lastRestore = { el: f, openSeq: t.openSeq }, "restored");
  if (gr(t.opener, n)) return a(t.opener);
  for (const f of t.next)
    if (gr(f, n)) return a(f);
  for (const f of t.prev)
    if (gr(f, n)) return a(f);
  const l = Array.from(n.querySelectorAll(Hd)).filter((f) => wn(f) && f.getAttribute("data-state") === "open" && !!f.ownerDocument && f.ownerDocument === n), c = l[l.length - 1] ?? null;
  if (c) {
    const f = Array.from(c.querySelectorAll(hs)).find(Gn) ?? null;
    if (gr(f, n)) return a(f);
    if (Gn(c) && gr(c, n)) return a(c);
  }
  const u = n.querySelector('main, [role="main"]');
  if (wn(u) && Gn(u)) {
    if (gr(u, n)) return a(u);
    const f = u.hasAttribute("tabindex");
    f || u.setAttribute("tabindex", "-1");
    let h = !1;
    try {
      u.focus(), h = n.activeElement === u;
    } catch {
      h = !1;
    }
    if (h)
      return f || u.addEventListener("blur", () => u.removeAttribute("tabindex"), { once: !0 }), a(u);
    f || u.removeAttribute("tabindex");
  }
  const d = Array.from(n.querySelectorAll(hs)).find(Gn) ?? null;
  return gr(d, n) ? a(d) : "none";
}
const Ps = _n(null), Xd = Ps.Provider;
function Qd({ value: t, children: e }) {
  return t != null && t.document && Fi(t.document), /* @__PURE__ */ p(Xd, { value: t, children: e });
}
const lb = Object.assign(Ps, {
  Provider: Qd
});
function Ls() {
  const t = Hn(Ps);
  return t != null && t.document && Fi(t.document), t;
}
function hr() {
  const t = Ls();
  return t ? t.document.body : null;
}
function li() {
  const t = Ls();
  return t ? t.document : typeof document < "u" ? document : null;
}
function Bi() {
  return Ls() ?? (typeof window < "u" ? window : null);
}
const ci = typeof window < "u", rt = ci && window.matchMedia("(pointer: coarse)").matches, Zd = ci && (window.matchMedia("(any-pointer: coarse)").matches || navigator.maxTouchPoints > 0);
function cb() {
  return ci && window.matchMedia("(max-width: 600px)").matches;
}
let Bo = 0.5;
const Ai = /* @__PURE__ */ new Set();
function ub(t) {
  Bo = Math.max(0, Math.min(1, t)), Ai.forEach((e) => e());
}
function Ll() {
  return Bo;
}
function db() {
  const [, t] = oe(0);
  return le(() => {
    const e = () => t((n) => n + 1);
    return Ai.add(e), () => {
      Ai.delete(e);
    };
  }, []), rt && Bo > 0;
}
function Nt() {
  const [, t] = oe(0);
  return le(() => {
    const e = () => t((n) => n + 1);
    return Ai.add(e), () => {
      Ai.delete(e);
    };
  }, []), Bo;
}
function ne(t, e, n) {
  return rt ? Math.round(t + (e - t) * n) : t;
}
function cr(t, e) {
  const n = Nt();
  return rt && n > 0 ? {
    padding: `${ne(t.py, e.py, n)}px ${ne(t.px, e.px, n)}px`,
    fontSize: `${ne(t.fs, e.fs, n)}px`
  } : { padding: `${t.py}px ${t.px}px`, fontSize: `${t.fs}px` };
}
function ui() {
  const t = Nt(), e = rt && t > 0;
  return {
    box: e ? ne(28, 36, t) : 20,
    icon: e ? ne(16, 20, t) : 14
  };
}
function ps(t) {
  return t === "touch" || t === "pen";
}
let Hr = null;
const ms = /* @__PURE__ */ new Set();
ci && window.addEventListener("pointerdown", (t) => {
  Hr = t.pointerType, ms.forEach((e) => e());
}, !0);
function fb() {
  return Hr;
}
function ef() {
  const [, t] = oe(0), e = C(Hr);
  return le(() => {
    const n = () => {
      e.current !== Hr && (e.current = Hr, t((r) => r + 1));
    };
    return ms.add(n), () => {
      ms.delete(n);
    };
  }, []), Hr;
}
const zl = ["(any-hover: hover)", "(any-pointer: fine)"];
function Ol() {
  return ci ? zl.some((t) => window.matchMedia(t).matches) : !1;
}
let No = Ol();
const gs = /* @__PURE__ */ new Set();
function Ca(t) {
  No !== t && (No = t, gs.forEach((e) => e()));
}
var Ml;
if (ci) {
  const t = () => Ca(Ol());
  for (const s of zl) {
    const a = window.matchMedia(s);
    (Ml = a.addEventListener) == null || Ml.call(a, "change", t);
  }
  window.addEventListener("focus", t), document.addEventListener("visibilitychange", t);
  const e = window.setInterval(() => {
    document.visibilityState === "visible" && t();
  }, 2e3);
  window.addEventListener("pagehide", () => window.clearInterval(e)), window.addEventListener("keydown", (s) => {
    s.isComposing || s.keyCode !== 229 && (s.key === "Enter" || s.key === "Backspace" || s.key === "Process" || s.key === "Unidentified" || Ca(!0));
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
function hb() {
  return No;
}
function pb() {
  const [, t] = oe(0);
  return le(() => {
    const e = () => t((n) => n + 1);
    return gs.add(e), () => {
      gs.delete(e);
    };
  }, []), No;
}
const ln = 220, dr = "cubic-bezier(0.32, 0.72, 0, 1)", zs = 170, Os = 0.94;
function Fl(t, e) {
  return `translate(${e.left - t.left}px, ${e.top - t.top}px) scale(${e.width / t.width}, ${e.height / t.height})`;
}
function Yr(t) {
  return t === !1 || typeof window > "u" ? !1 : !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
function Co(t, e, n, r) {
  const i = ++t.current, o = e.getBoundingClientRect();
  e.style.transition = "none", e.style.transform = Fl(o, n), e.style.transformOrigin = "0 0", e.getBoundingClientRect(), requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      t.current === i && (e.style.transition = `transform ${ln}ms ${dr}, opacity 180ms ease`, e.style.transform = "none", window.setTimeout(() => {
        t.current === i && (e.style.transition = "", e.style.transform = "", e.style.transformOrigin = "", r == null || r());
      }, ln + 80));
    });
  });
}
function Bl(t, e) {
  const n = e.left + e.width / 2, r = e.top + e.height / 2;
  return {
    x: n < t.left ? 0 : n > t.left + t.width ? 1 : 0.5,
    y: r < t.top ? 0 : r > t.top + t.height ? 1 : 0.5
  };
}
function Kl(t, e) {
  const n = (e == null ? void 0 : e()) ?? null;
  if (!n) return { x: 0.5, y: 0.5 };
  const r = t.getBoundingClientRect();
  return Bl({ left: r.left, top: r.top, width: r.width, height: r.height }, n);
}
function tf(t, e, n, r) {
  const i = ++t.current;
  e.style.visibility = "", e.style.pointerEvents = "", e.style.transition = "none", e.style.transformOrigin = "50% 50%", e.style.transform = `scale(${Os})`, e.style.opacity = "0", e.getBoundingClientRect(), requestAnimationFrame(() => {
    t.current === i && requestAnimationFrame(() => {
      if (t.current !== i) return;
      const o = Kl(e, n);
      e.style.transformOrigin = `${o.x * 100}% ${o.y * 100}%`, e.style.transition = `transform ${ln}ms ${dr}, opacity ${zs}ms ease`, e.style.transform = "none", e.style.opacity = "", window.setTimeout(() => {
        t.current === i && (e.style.transition = "", e.style.transform = "", e.style.transformOrigin = "", e.style.opacity = "", r == null || r());
      }, ln + 60);
    });
  });
}
function nf(t, e, n, r) {
  const i = ++t.current, o = { transition: e.style.transition, transform: e.style.transform, transformOrigin: e.style.transformOrigin, opacity: e.style.opacity, pointerEvents: e.style.pointerEvents, visibility: e.style.visibility }, s = Kl(e, n);
  e.style.transition = `transform ${ln}ms ${dr}, opacity ${zs}ms ease`, e.style.transformOrigin = `${s.x * 100}% ${s.y * 100}%`, e.style.transform = `scale(${Os})`, e.style.opacity = "0", e.style.pointerEvents = "none", window.setTimeout(() => {
    t.current === i && (e.style.visibility = "hidden", r == null || r(), requestAnimationFrame(() => {
      t.current !== i || e.isConnected || (e.style.transition = o.transition, e.style.transform = o.transform, e.style.transformOrigin = o.transformOrigin, e.style.opacity = o.opacity, e.style.pointerEvents = o.pointerEvents, e.style.visibility = o.visibility);
    }));
  }, ln + 60);
}
function rf(t, e, n) {
  const r = t.cloneNode(!0), i = t.getBoundingClientRect(), o = i.width > 0 || i.height > 0 ? i : n ?? i;
  r.setAttribute("data-morph-clone", ""), r.setAttribute("aria-hidden", "true"), r.style.pointerEvents = "none", r.style.position = "fixed", r.style.left = `${o.left}px`, r.style.top = `${o.top}px`, r.style.margin = "0", r.style.visibility = "visible", r.style.transition = "none";
  const s = (e == null ? void 0 : e()) ?? null, a = s ? Bl({ left: o.left, top: o.top, width: o.width, height: o.height }, s) : { x: 0.5, y: 0.5 };
  r.style.transformOrigin = `${a.x * 100}% ${a.y * 100}%`, t.ownerDocument.body.appendChild(r), r.getBoundingClientRect(), requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      r.isConnected && (r.style.transition = `transform ${ln}ms ${dr}, opacity ${zs}ms ease`, r.style.transform = `scale(${Os})`, r.style.opacity = "0", window.setTimeout(() => {
        r.isConnected && r.remove();
      }, ln + 60));
    });
  });
}
function di(t) {
  const e = C(null), [n, r] = oe(!1), i = C(null), o = C(0), s = ee((m) => {
    if (t.ref && (t.ref.current = m), m) {
      o.current = 0, e.current = m;
      const v = m.getBoundingClientRect();
      (v.width > 0 || v.height > 0) && (i.current = { left: v.left, top: v.top, width: v.width, height: v.height }), r(!0);
      return;
    }
    const g = e.current, y = ++o.current;
    queueMicrotask(() => {
      y === o.current && e.current === g && (e.current = null, r(!1), !(!g || !t.cloneOnUnmount || !l.current) && g.style.visibility !== "hidden" && Yr(f.current) && rf(g, u.current, i.current));
    });
  }, []), a = ee(() => {
    const m = e.current;
    if (!m || getComputedStyle(m).transform !== "none") return;
    const g = m.getBoundingClientRect();
    (g.width > 0 || g.height > 0) && (i.current = { left: g.left, top: g.top, width: g.width, height: g.height });
  }, []), l = C(t.visible);
  l.current = t.visible;
  const c = C(t.visible), u = C(t.anchor ?? null);
  u.current = t.anchor ?? null;
  const d = C(t.onClosed);
  d.current = t.onClosed;
  const f = C(t.morph !== !1);
  f.current = t.morph !== !1;
  const h = C(0);
  return at(() => {
    if (!n || !l.current || !Yr(f.current)) return;
    const m = e.current;
    m && tf(h, m, u.current);
  }, [n, t.visible]), le(() => {
    if (!n || !l.current) return;
    let m = 0;
    const g = () => {
      m = 0, a(), m = requestAnimationFrame(g);
    };
    return m = requestAnimationFrame(g), () => {
      m && cancelAnimationFrame(m);
    };
  }, [n, a]), at(() => {
    var y;
    const m = c.current;
    if (c.current = t.visible, t.visible || !m) return;
    const g = e.current;
    if (!g || !Yr(f.current)) {
      (y = d.current) == null || y.call(d);
      return;
    }
    nf(h, g, u.current, () => {
      var v;
      return (v = d.current) == null ? void 0 : v.call(d);
    });
  }, [t.visible]), le(() => {
    if (!n || !l.current) return;
    const m = (g) => {
      const y = e.current;
      y && y.contains(g.target) && g.stopImmediatePropagation();
    };
    return document.addEventListener("wheel", m, { capture: !0 }), () => document.removeEventListener("wheel", m, { capture: !0 });
  }, [n]), le(() => {
    if (!n || !l.current) return;
    const m = (g) => {
      const y = e.current;
      y && y.contains(g.target) && g.stopImmediatePropagation();
    };
    return document.addEventListener("touchmove", m, { capture: !0 }), () => document.removeEventListener("touchmove", m, { capture: !0 });
  }, [n]), s;
}
function of(t) {
  const e = t.visualViewport;
  return e ? { x: e.offsetLeft, y: e.offsetTop, width: e.width, height: e.height } : { x: 0, y: 0, width: t.innerWidth, height: t.innerHeight };
}
function to(t, e) {
  const n = getComputedStyle(t.documentElement).getPropertyValue(e).trim(), r = Number.parseFloat(n);
  return Number.isFinite(r) ? r : 0;
}
function sf(t) {
  return t ? {
    left: to(t, "--ui-safe-area-left"),
    right: to(t, "--ui-safe-area-right"),
    top: to(t, "--ui-safe-area-top"),
    bottom: to(t, "--ui-safe-area-bottom")
  } : { left: 0, right: 0, top: 0, bottom: 0 };
}
function af(t, e, n, r = 1) {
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
function Tr(t) {
  var o;
  const e = of(t), n = { x: 0, y: 0, width: t.innerWidth, height: t.innerHeight }, r = sf(t.document), i = typeof ((o = t.visualViewport) == null ? void 0 : o.scale) == "number" && t.visualViewport.scale > 0 ? t.visualViewport.scale : 1;
  return af(e, n, r, i);
}
function Hl(t) {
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
const Si = /* @__PURE__ */ new WeakMap();
function lf(t, e) {
  const n = Si.get(t);
  if (!n) return;
  n.raf = 0;
  const r = Tr(t), i = Hl(r);
  if (i !== n.lastKey) {
    n.lastKey = i;
    for (const o of [...e]) o(r);
  }
}
function cf(t) {
  const e = /* @__PURE__ */ new Set(), n = Tr(t), r = {
    refs: 0,
    callbacks: e,
    lastKey: Hl(n),
    raf: 0,
    cleanup: () => {
    }
  }, i = () => {
    if (r.raf) return;
    const a = typeof t.requestAnimationFrame == "function" ? t.requestAnimationFrame.bind(t) : (l) => setTimeout(() => l(Date.now()), 0);
    r.raf = a(() => lf(t, e));
  }, o = t.visualViewport, s = t.document;
  return o == null || o.addEventListener("resize", i), o == null || o.addEventListener("scroll", i), t.addEventListener("resize", i), t.addEventListener("orientationchange", i), t.addEventListener("pageshow", i), s == null || s.addEventListener("focusin", i, !0), s == null || s.addEventListener("focusout", i, !0), r.cleanup = () => {
    o == null || o.removeEventListener("resize", i), o == null || o.removeEventListener("scroll", i), t.removeEventListener("resize", i), t.removeEventListener("orientationchange", i), t.removeEventListener("pageshow", i), s == null || s.removeEventListener("focusin", i, !0), s == null || s.removeEventListener("focusout", i, !0), r.raf && (typeof t.cancelAnimationFrame == "function" ? t.cancelAnimationFrame(r.raf) : clearTimeout(r.raf));
  }, Si.set(t, r), r;
}
function _l(t, e) {
  let n = Si.get(t);
  return n || (n = cf(t)), n.refs += 1, n.callbacks.add(e), e(Tr(t)), () => {
    const r = Si.get(t);
    r && (r.callbacks.delete(e), r.refs = Math.max(0, r.refs - 1), !(r.refs > 0) && (r.cleanup(), Si.delete(t)));
  };
}
const uf = 384;
function Ko({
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
  const u = Bi(), d = C(u);
  d.current = u;
  const f = C(c);
  f.current = c, at(() => {
    if (!n) return;
    let h = 0, m = !1;
    const g = () => {
      h || (h = requestAnimationFrame(y));
    }, y = () => {
      if (h = 0, m) return;
      const D = d.current, T = t.current, S = e.current;
      if (!D || !T || !S || !S.isConnected) return;
      const E = (r == null ? void 0 : r.current) ?? S, I = Tr(D).usable, P = a ?? Number.POSITIVE_INFINITY, V = Math.min(l, P), q = Math.max(0, S.offsetHeight - E.offsetHeight), J = Math.max(V, Math.ceil(E.scrollHeight + q)), G = Math.min(J, P);
      S.style.maxHeight = `${G}px`;
      let Q = G;
      const K = i == null ? void 0 : i.current;
      bd(K ? {
        getBoundingClientRect: () => ({
          left: K.left,
          top: K.top,
          width: K.width,
          height: K.height,
          right: K.left + K.width,
          bottom: K.top + K.height,
          x: K.left,
          y: K.top,
          toJSON: () => {
          }
        })
      } : T, S, {
        strategy: "fixed",
        placement: "bottom-start",
        middleware: [
          $l(o),
          // Flip vertically only. Horizontal overflow should move the panel
          // just enough to fit, without switching to end alignment.
          Rl({ boundary: I, padding: s, crossAxis: !1, flipAlignment: !1, fallbackStrategy: "bestFit" }),
          Dl({ boundary: I, padding: s }),
          xd({
            boundary: I,
            padding: s,
            apply({ availableHeight: ue }) {
              Q = Math.max(V, Math.floor(Math.min(P, ue))), S.style.maxHeight = `${Q}px`;
            }
          })
        ]
      }).then(({ x: ue, y: xe, placement: $ }) => {
        m || !Number.isFinite(ue) || !Number.isFinite(xe) || f.current({
          top: Math.round(xe),
          left: Math.round(ue),
          maxH: Q,
          side: $.startsWith("top") ? "top" : "bottom",
          ready: !0
        });
      });
    };
    y();
    const v = d.current, x = (v == null ? void 0 : v.document) ?? null, w = (D) => {
      const T = D ?? (v ? Tr(v) : null);
      T && T.scale > 1 || g();
    }, k = (D) => {
      var S, E;
      const T = D.target;
      T && ((S = e.current) != null && S.contains(T) || (E = r == null ? void 0 : r.current) != null && E.contains(T)) || g();
    }, N = v ? _l(v, w) : () => {
    };
    x == null || x.addEventListener("scroll", k, { capture: !0, passive: !0 });
    let M = null;
    return typeof ResizeObserver < "u" && (M = new ResizeObserver(() => g()), t.current && M.observe(t.current), e.current && M.observe(e.current), r != null && r.current && M.observe(r.current)), () => {
      m = !0, h && cancelAnimationFrame(h), N(), x == null || x.removeEventListener("scroll", k, { capture: !0 }), M == null || M.disconnect();
    };
  }, [n, t, e, r, i, o, s, a, l]);
}
const df = 14, ff = 900, jl = 1e3;
let Fr = { at: 0, target: null, x: 0, y: 0 };
typeof document < "u" && document.addEventListener("pointerdown", (t) => {
  Fr = { at: Date.now(), target: t.target, x: t.clientX, y: t.clientY };
}, !0);
const hf = 12;
function Wl(t, e) {
  const n = Date.now() - Fr.at < jl, r = Math.hypot(e.clientX - Fr.x, e.clientY - Fr.y) <= hf, i = !!Fr.target && t.contains(Fr.target);
  return rt && n && r && !i;
}
function ql() {
  const t = C(!1);
  return { onClick: (r) => {
    const i = r.currentTarget;
    t.current = !!i && Wl(i, r);
  }, takeGhost: () => {
    const r = t.current;
    return t.current = !1, r;
  } };
}
function Ho(t, e = !1) {
  const n = ql(), r = C(null), i = C(0), o = (u, d, f) => {
    let h = 0;
    const m = () => {
      u.removeEventListener("click", g, !0), u.removeEventListener("pointerdown", y, !0), h && window.clearTimeout(h);
    }, g = (v) => {
      if (Math.hypot(v.clientX - d, v.clientY - f) > 14) {
        m();
        return;
      }
      v.preventDefault(), v.stopImmediatePropagation(), m();
    }, y = () => m();
    u.addEventListener("click", g, !0), u.addEventListener("pointerdown", y, !0), h = window.setTimeout(m, 600);
  }, s = (u) => {
    !rt || e || u.pointerType !== "touch" || (r.current = { x: u.clientX, y: u.clientY, t: Date.now(), doc: u.currentTarget.ownerDocument });
  }, a = (u) => {
    if (!rt || e || u.pointerType !== "touch") return;
    const d = r.current;
    if (r.current = null, !d) return;
    if (Math.hypot(u.clientX - d.x, u.clientY - d.y) > df) {
      o(d.doc, u.clientX, u.clientY);
      return;
    }
    if (Date.now() - d.t > ff) return;
    i.current = Date.now();
    const f = u.currentTarget;
    t(), f.click(), o(d.doc, u.clientX, u.clientY);
  }, l = () => {
    r.current = null;
  }, c = () => Date.now() - i.current < jl;
  return {
    onPointerDown: s,
    onPointerUp: a,
    onPointerCancel: l,
    onClick: n.onClick,
    takeGhost: n.takeGhost,
    suppressSelect: c
  };
}
let Lr = null;
function Vl(t) {
  return Lr == null || Lr(), Lr = t, () => {
    Lr === t && (Lr = null);
  };
}
const Yl = _n(null);
function Fs(t, e) {
  const n = t.mode ?? (e == null ? void 0 : e.mode) ?? "dark", r = t.surface ?? (e == null ? void 0 : e.surface) ?? "neutral", i = t.context ?? (e == null ? void 0 : e.context) ?? "surface", o = t.accent ?? (e == null ? void 0 : e.identityAccent) ?? "zinc", s = t.accent !== void 0 && t.surface === void 0 && t.context === void 0;
  return { mode: n, accent: i === "chrome" || r === "accent" || s ? o : "zinc", identityAccent: o, surface: r, context: i };
}
function Bs({ theme: t, children: e }) {
  return /* @__PURE__ */ p(Yl.Provider, { value: t, children: e });
}
function mb({ mode: t, accent: e, surface: n, context: r, children: i }) {
  const o = Zt();
  return /* @__PURE__ */ p(Bs, { theme: Fs({ mode: t, accent: e, surface: n, context: r }, o), children: i });
}
function gb({ mode: t, accent: e, surface: n, context: r, children: i, className: o, style: s }) {
  const a = Zt(), l = Fs({ mode: t, accent: e, surface: n, context: r }, a);
  return /* @__PURE__ */ p(Bs, { theme: l, children: /* @__PURE__ */ p(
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
function Zt() {
  return Hn(Yl);
}
function Ki(t, e = "dark") {
  return t ? t.context === "surface" ? t.mode : t.mode === "light" ? "light" : t.accent === "emerald" ? "emerald" : t.accent === "blue" ? "blue" : "dark" : e;
}
function Ul(t, e) {
  if (t)
    return (t === "light" || t === "dark") && e ? {
      theme: t,
      attrs: { "data-theme": t, "data-mode": t, "data-accent": e.accent }
    } : { theme: t, attrs: { "data-theme": t } };
  if (!e) return { theme: "dark", attrs: { "data-theme": "dark" } };
  if (e.context === "chrome") {
    const n = Ki(e);
    return { theme: n, attrs: { "data-theme": n } };
  }
  return { theme: e.mode, attrs: { "data-mode": e.mode, "data-accent": e.accent } };
}
function pf(t, e = "light") {
  return (t == null ? void 0 : t.mode) ?? e;
}
function mf(t) {
  return !t || t.context !== "chrome" && t.surface !== "accent" ? !1 : t.accent === "emerald" ? "emerald" : t.accent === "blue";
}
function gf(t) {
  const n = t.getBoundingClientRect().top + t.clientTop;
  return { top: n, bottom: n + t.clientHeight };
}
function yf(t, e, n, r) {
  let i = e;
  const o = t.querySelectorAll("[data-sticky-header], [data-submenu-back]");
  for (const s of o) {
    if (s === r || s.contains(r) || r.contains(s) || getComputedStyle(s).position !== "sticky") continue;
    const a = s.getBoundingClientRect();
    a.width <= 0 || a.height <= 0 || a.top <= e + 1 && a.bottom > e && (i = Math.max(i, Math.min(a.bottom, n)));
  }
  return i;
}
function vf(t, e) {
  const n = t.closest("[data-sticky-header]");
  return !n || !e.contains(n) ? null : getComputedStyle(n).position === "sticky" ? n : null;
}
function bf(t) {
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
function Zn(t, e = "nearest", n) {
  var y;
  if (!t) return;
  const r = t.ownerDocument.defaultView;
  if (r && typeof ((y = r.visualViewport) == null ? void 0 : y.scale) == "number" && r.visualViewport.scale > 1) return;
  const i = n ?? bf(t);
  if (!i || !i.contains(t)) return;
  const o = gf(i), s = vf(t, i), a = () => s ? o.top : yf(i, o.top, o.bottom, t);
  if (e === "center") {
    const v = t.getBoundingClientRect();
    i.scrollTop += v.top + v.height / 2 - (o.top + (o.bottom - o.top) / 2);
    for (let x = 0; x < 3; x++) {
      const w = t.getBoundingClientRect(), k = a();
      if (w.top < k - 0.5) i.scrollTop -= k - w.top;
      else if (w.bottom > o.bottom + 0.5) i.scrollTop += w.bottom - o.bottom;
      else break;
    }
    return;
  }
  const l = getComputedStyle(t), c = parseFloat(l.scrollMarginBlockStart || l.scrollMarginTop || "0") || 0, u = parseFloat(l.scrollMarginBlockEnd || l.scrollMarginBottom || "0") || 0, d = () => ({ r: t.getBoundingClientRect(), occluded: a() }), { r: f, occluded: h } = d(), m = !!s && f.top <= o.top + 1 && f.bottom > o.top;
  let g = 0;
  if (!m && f.top - c < h)
    g = f.top - (h + c);
  else if (f.bottom + u > o.bottom) {
    g = f.bottom + u - o.bottom;
    const v = f.height + c + u <= o.bottom - h, x = h + (v ? c : 0);
    f.top - g < x && (g = f.top - x);
  }
  if (g !== 0) {
    i.scrollTop += g;
    for (let v = 0; v < 2; v++) {
      const x = d();
      if (!(!!s && x.r.top <= o.top + 1 && x.r.bottom > o.top) && x.r.top < x.occluded - 0.5)
        i.scrollTop += x.r.top - x.occluded;
      else break;
    }
  }
}
function Gl({
  open: t,
  row: e,
  block: n = "nearest",
  scroller: r,
  ready: i
}) {
  const o = C(!1), s = C(!1), a = C(!1), l = C({ row: e, scroller: r, block: n });
  l.current = { row: e, scroller: r, block: n };
  const c = ee(() => {
    o.current = !0;
  }, []);
  return at(() => {
    if (!t) {
      s.current = !1, a.current = !1, o.current = !1;
      return;
    }
    if (s.current) return;
    s.current = !0;
    const { row: u, scroller: d, block: f } = l.current, h = u();
    h && (Zn(h, f, (d == null ? void 0 : d()) ?? null), a.current = !0);
  }, [t]), le(() => {
    if (!t || i !== !0 || !a.current) return;
    const u = requestAnimationFrame(() => {
      if (!a.current || (a.current = !1, o.current)) return;
      const { row: d, scroller: f } = l.current;
      Zn(d(), "nearest", (f == null ? void 0 : f()) ?? null);
    });
    return () => cancelAnimationFrame(u);
  }, [t, i]), { engagedRef: o, engage: c };
}
const Jl = "[data-sticky-header]";
function xf(t) {
  const e = t.querySelectorAll(Jl);
  if (e.length === 0) return;
  const n = getComputedStyle(t), r = t.getBoundingClientRect().top + t.clientTop + (parseFloat(n.paddingTop) || 0), i = t.scrollTop > 0;
  let o = null;
  for (const s of e) {
    const a = getComputedStyle(s), l = r + (parseFloat(a.top) || 0), c = s.getBoundingClientRect();
    i && a.position === "sticky" && c.width > 0 && c.height > 0 && c.top <= l + 1 ? (o && o.removeAttribute("data-stuck"), o = s) : s.removeAttribute("data-stuck");
  }
  o && o.setAttribute("data-stuck", "");
}
function Ks(t) {
  const e = () => xf(t);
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
    for (const s of t.querySelectorAll(`${Jl}[data-stuck]`))
      s.removeAttribute("data-stuck");
  };
}
const wf = [];
function bn(t, e) {
  const n = /* @__PURE__ */ new Map();
  e.forEach((s, a) => n.set(s, a));
  const r = [], i = [], o = /* @__PURE__ */ new Set();
  for (const s of t)
    o.has(s) || (o.add(s), n.has(s) ? r.push(s) : i.push(s));
  return r.sort((s, a) => n.get(s) - n.get(a)), [...r, ...i];
}
function or(t, e) {
  if (t.length !== e.length) return !1;
  const n = new Set(t);
  return e.every((r) => n.has(r));
}
function kf(t, e, n, r = {}) {
  var o;
  const i = bn(t, n);
  return (o = r.disabledIds) != null && o.includes(e) ? i : i.includes(e) ? i.filter((s) => s !== e) : r.max !== void 0 && i.length >= r.max ? i : bn([...i, e], n);
}
function Ma(t, e, n, r, i = {}) {
  const o = bn(t, r), s = new Set(e);
  if (!n) return o.filter((d) => !s.has(d));
  const a = new Set(r), l = new Set(i.disabledIds ?? []), c = i.max === void 0 ? 1 / 0 : Math.max(0, i.max - o.length), u = bn([...s], r).filter((d) => a.has(d) && !o.includes(d) && !l.has(d)).slice(0, c);
  return u.length === 0 ? o : bn([...o, ...u], r);
}
function Ta(t, e) {
  if (e.length === 0) return "none";
  const n = new Set(t), r = e.reduce((i, o) => i + (n.has(o) ? 1 : 0), 0);
  return r === 0 ? "none" : r === e.length ? "all" : "some";
}
function Sf(t, e, n) {
  if (!n) return 0;
  const r = new Set(e), i = new Set(n);
  return t.reduce((o, s) => o + (r.has(s) && !i.has(s) ? 1 : 0), 0);
}
function Xl(t) {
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
    onDraftChange: d
  } = t, [f, h] = oe(() => bn(n, r)), m = _e(() => new Set(s ?? []), [s]), g = _e(() => new Set(f), [f]), y = o !== void 0 && f.length >= o, v = !or(f, n), x = ee((E) => {
    if (m.has(E)) return;
    const I = g.has(E), P = kf(f, E, r, { max: o, disabledIds: s });
    or(P, f) || (h(P), d == null || d(P), u == null || u(E, !I));
  }, [f, g, m, r, o, s, u, d]), w = ee((E) => {
    const I = E.filter((q) => !m.has(q)), P = Ta(f, I), V = Ma(f, I, P !== "all", r, { max: o, disabledIds: s });
    or(V, f) || (h(V), d == null || d(V));
  }, [f, m, r, o, s, d]), k = ee((E, I = i ?? r) => {
    const P = Ma(f, I, E, r, { max: o, disabledIds: s });
    or(P, f) || (h(P), d == null || d(P));
  }, [f, i, r, o, s, d]), N = ee(() => {
    f.length !== 0 && (h([]), d == null || d([]));
  }, [f, d]), M = ee((E) => {
    h(bn(E ?? n, r));
  }, [n, r]), D = ee(() => !c || or(f, n) ? !1 : (c(bn(f, r)), !0), [c, f, n, r]), T = ee(() => !l || or(f, n) ? !1 : (l(bn(f, r)), !0), [l, f, n, r]), S = ee((E) => Ta(f, E), [f]);
  return {
    mode: e,
    indicator: a,
    draft: f,
    count: f.length,
    max: o,
    atMax: y,
    dirty: v,
    hiddenCount: Sf(f, r, i),
    isSelected: (E) => g.has(E),
    isDisabled: (E) => m.has(E),
    canToggle: (E) => !m.has(E) && (g.has(E) || !y),
    toggle: x,
    toggleGroup: w,
    setAll: k,
    clear: N,
    reset: M,
    commit: D,
    flush: T,
    cancel: M,
    groupState: S
  };
}
const Ql = _n(null), Nf = () => Hn(Ql), Zl = wf;
function Hs({ checked: t, size: e, tone: n = "accent", indeterminate: r = !1 }) {
  return /* @__PURE__ */ p(
    "span",
    {
      className: `ui-check-indicator ${t || r ? "ui-check-indicator-checked" : ""} ${n === "danger" ? "ui-check-tone-danger" : ""}`,
      "aria-hidden": !0,
      children: r ? /* @__PURE__ */ A("svg", { viewBox: "0 0 16 16", style: { width: e, height: e }, "aria-hidden": !0, children: [
        /* @__PURE__ */ p("rect", { x: "1", y: "1", width: "14", height: "14", rx: "3.5", fill: "currentColor", stroke: "var(--ui-check-ring)", strokeWidth: 1 }),
        /* @__PURE__ */ p("path", { d: "M4.5 8 H11.5", stroke: "var(--ui-check-check)", strokeWidth: 2, strokeLinecap: "round", fill: "none" })
      ] }) : t ? /* @__PURE__ */ A("svg", { viewBox: "0 0 16 16", style: { width: e, height: e }, "aria-hidden": !0, children: [
        /* @__PURE__ */ p("rect", { x: "1", y: "1", width: "14", height: "14", rx: "3.5", fill: "currentColor", stroke: "var(--ui-check-ring)", strokeWidth: 1 }),
        /* @__PURE__ */ p("path", { d: "M4.5 8.2 L7 10.7 L11.5 5.8", stroke: "var(--ui-check-check)", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round", fill: "none" })
      ] }) : /* @__PURE__ */ p("svg", { viewBox: "0 0 16 16", style: { width: e, height: e }, "aria-hidden": !0, children: /* @__PURE__ */ p("rect", { x: "1", y: "1", width: "14", height: "14", rx: "3.5", fill: "none", stroke: "currentColor", strokeWidth: 1.5 }) })
    }
  );
}
function ec({ checked: t, onChange: e, disabled: n = !1, label: r, id: i, className: o = "", labelClassName: s = "", theme: a, variant: l = "pill", tone: c = "accent", block: u = !1 }) {
  const d = l !== "plain", f = Nt(), h = ne(16, 20, f), m = ne(12, 14, f), g = ne(12, 14, f), y = ne(12, 16, f), v = ne(10, 12, f), x = ne(8, 10, f);
  return /* @__PURE__ */ A(
    "label",
    {
      className: `ui-press ui-checkbox ${d ? "ui-checkbox-pill rounded-lg" : ""} ${c === "danger" ? "ui-checkbox-tone-danger" : ""} ${n ? "ui-disabled" : ""} ${o}`,
      style: { display: u ? "flex" : "inline-flex", alignItems: "center", gap: x, padding: d ? `${v}px ${y}px` : void 0 },
      onClick: (k) => k.stopPropagation(),
      ...a ? { "data-theme": a } : {},
      children: [
        /* @__PURE__ */ p(
          "input",
          {
            type: "checkbox",
            id: i,
            checked: t,
            disabled: n,
            onChange: (k) => e(k.target.checked),
            className: "sr-only"
          }
        ),
        d ? /* @__PURE__ */ p(Hs, { checked: t, size: h, tone: c }) : /* @__PURE__ */ p("span", { className: "ui-checkbox-box", style: { width: h, height: h }, "aria-hidden": !0, children: t && /* @__PURE__ */ p("svg", { viewBox: "0 0 12 12", fill: "none", style: { width: m, height: m }, "aria-hidden": !0, children: /* @__PURE__ */ p("path", { d: "M2 6.5 L5 9.5 L10 3", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" }) }) }),
        r != null && /* @__PURE__ */ p("span", { className: `ui-checkbox-label ${s}`, style: { fontSize: g }, children: r })
      ]
    }
  );
}
const Ea = "transition-[grid-template-columns] ease-out duration-150 motion-reduce:transition-none", Cf = "group-focus-visible:grid-cols-[1fr] group-data-[state=open]:grid-cols-[1fr] fine:group-hover:grid-cols-[1fr] fine:group-active:grid-cols-[1fr]", Mf = "group-focus-visible:grid-cols-[0fr] group-data-[state=open]:grid-cols-[0fr] fine:group-hover:grid-cols-[0fr] fine:group-active:grid-cols-[0fr]", Tf = "group-focus-visible:opacity-100 group-data-[state=open]:opacity-100 fine:group-hover:opacity-100 fine:group-active:opacity-100", Ef = "group-hover:grid-cols-[1fr] group-focus-visible:grid-cols-[1fr] group-active:grid-cols-[1fr] group-data-[state=open]:grid-cols-[1fr]", Af = "group-hover:grid-cols-[0fr] group-focus-visible:grid-cols-[0fr] group-active:grid-cols-[0fr] group-data-[state=open]:grid-cols-[0fr]", If = "group-hover:opacity-100 group-focus-visible:opacity-100 group-active:opacity-100 group-data-[state=open]:opacity-100";
function $f(t) {
  if (!Et.isValidElement(t)) return String(t ?? "");
  const e = t.type, n = typeof e == "string" ? e : e.displayName || e.name || "icon", r = t.props;
  return `${n}|${r.className ?? ""}|${r.size ?? ""}`;
}
function tc({ icon: t, collapse: e = !1, iconWithLabel: n = !0, active: r = !1, gap: i = 6, reserve: o, roll: s = "up", coarseReveal: a = !1, children: l }) {
  const c = !!t, u = a && rt, d = u ? " delay-200" : "", f = u ? Ef : Cf, h = u ? Af : Mf, m = u ? If : Tf, g = c && !n, y = !!e, v = r || !y, x = !g || y && !r, w = $f(t), [k, N] = oe({ sig: w, node: t }), [M, D] = oe(null);
  w !== k.sig && (N({ sig: w, node: t }), D(k.node)), le(() => {
    if (M == null) return;
    const S = window.setTimeout(() => D(null), 200);
    return () => window.clearTimeout(S);
  }, [M]);
  const T = M == null ? t : /* @__PURE__ */ A("span", { className: "relative inline-flex items-center justify-center overflow-hidden", children: [
    /* @__PURE__ */ p("span", { "aria-hidden": !0, className: `ui-icon-roll-out${s === "down" ? "-down" : ""} absolute inset-0 inline-flex items-center justify-center`, children: M }, `out:${k.sig}`),
    /* @__PURE__ */ p("span", { className: `ui-icon-roll-in${s === "down" ? "-down" : ""} inline-flex items-center justify-center`, children: t }, `in:${w}`)
  ] });
  return c ? /* @__PURE__ */ A(At, { children: [
    g ? /* @__PURE__ */ p("span", { "data-kit-icon": !0, className: `grid min-w-0 ${Ea}${d} ${x ? `grid-cols-[1fr] ${h}` : "grid-cols-[0fr]"}`, children: /* @__PURE__ */ p("span", { className: "inline-flex min-w-0 items-center overflow-hidden", children: T }) }) : /* @__PURE__ */ p("span", { "data-kit-icon": !0, className: "shrink-0 inline-flex items-center justify-center", children: T }),
    /* @__PURE__ */ p("span", { "data-kit-label": !0, className: `grid min-w-0 ${Ea}${d} ${v ? "grid-cols-[1fr]" : `grid-cols-[0fr] ${f}`}`, children: /* @__PURE__ */ p("span", { className: "min-w-0 overflow-hidden", children: /* @__PURE__ */ p(
      "span",
      {
        className: `flex min-w-0 items-center whitespace-nowrap transition-[opacity,padding-left] duration-100 group-hover:duration-150 motion-reduce:transition-none ${v ? "opacity-100" : `opacity-0 ${m}`} ${g ? `pl-[var(--kit-collapse-gap)] group-focus-visible:pl-0! group-data-[state=open]:pl-0! ${u ? "group-hover:pl-0! group-active:pl-0!" : "fine:group-hover:pl-0! fine:group-active:pl-0!"} ${v ? "pl-0!" : ""}` : ""}`,
        style: g ? { "--kit-collapse-gap": `${i}px` } : { paddingLeft: i },
        children: o ? /* @__PURE__ */ A("span", { className: "inline-grid min-w-0", children: [
          /* @__PURE__ */ p("span", { "aria-hidden": !0, className: "invisible col-start-1 row-start-1 whitespace-nowrap", children: o }),
          /* @__PURE__ */ p("span", { className: "col-start-1 row-start-1", children: l })
        ] }) : l
      }
    ) }) })
  ] }) : /* @__PURE__ */ p(At, { children: l });
}
const yb = {
  light: { plain: "bg-zinc-950", blue: "bg-[var(--ui-tab-pill-accent)]", emerald: "bg-[var(--ui-tab-pill-accent)]" },
  dark: { plain: "bg-white", blue: "bg-[var(--ui-tab-pill-accent)]", emerald: "bg-[var(--ui-tab-pill-accent)]" }
};
function Wt({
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
  icon: d,
  collapse: f = !1,
  iconWithLabel: h = !0,
  touchReveal: m = !0,
  className: g = "",
  type: y = "button",
  children: v,
  onClick: x,
  onPointerDown: w,
  onPointerUp: k,
  onPointerCancel: N,
  disabled: M,
  ...D
}) {
  const T = Zt(), S = e ?? (T == null ? void 0 : T.mode) ?? "light", E = n ?? mf(T), I = cr({ px: 10, py: 6, fs: 12 }, { px: 14, py: 9, fs: 14 }), P = cr({ px: 12, py: 6, fs: 12 }, { px: 16, py: 9, fs: 14 }), V = cr({ px: 12, py: 6, fs: 12 }, { px: 16, py: 10, fs: 14 }), q = "", J = "", G = `${a ? "ui-reveal " : ""}ui-press inline-flex items-center font-semibold transition-colors cursor-pointer select-none whitespace-nowrap disabled:opacity-40 disabled:cursor-not-allowed`, Q = "rounded", K = "rounded-[var(--ui-radius-btn)]", re = {
    light: {
      active: "text-white",
      inactive: "text-zinc-500 hover:text-zinc-900"
    },
    dark: {
      active: "text-zinc-900",
      inactive: "text-zinc-400 hover:text-zinc-200"
    }
  }, ue = {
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
  }, xe = {
    active: "text-zinc-900",
    inactive: "text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800",
    open: "bg-zinc-800! text-white"
  }, $ = {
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
  }, Le = { base: `${J} bg-[var(--ui-btn-solid-bg)] hover:bg-[var(--ui-btn-solid-hover-bg)] border border-[color:var(--ui-btn-solid-border)] hover:border-[color:var(--ui-btn-solid-hover-border)] text-[color:var(--ui-btn-solid-text)]`, open: "bg-[var(--ui-btn-solid-hover-bg)]!" }, Ke = {
    light: {
      subtle: { base: `${q} text-zinc-600 hover:bg-[var(--ui-btn-hover-bg)]`, open: "bg-[var(--ui-btn-hover-bg)]! text-zinc-900" },
      /* The primary fill is the identity header step, mode-independent (the
         app header is always dark chrome). Read from the `data-identity-accent`
         block the button carries, so a neutral modal keeps its project CTA. */
      primary: { base: `${J} bg-[var(--ui-btn-primary-bg)] hover:bg-[var(--ui-btn-primary-hover-bg)] text-white`, open: "bg-[var(--ui-btn-primary-hover-bg)]!" },
      solid: Le,
      /* The outline is painted as an INSET SHADOW, not a border: the button
         keeps `subtle`'s exact box (same padding + height), so the two can sit
         side by side in a toolbar without a 2px step. */
      outline: {
        base: `${q} text-zinc-700 shadow-[inset_0_0_0_1px_var(--ui-border-strong)] hover:bg-[var(--ui-btn-hover-bg)] hover:text-zinc-900`,
        open: "bg-[var(--ui-btn-hover-bg)]! text-zinc-900"
      },
      "danger-ghost": { base: `${q} text-rose-600 hover:bg-rose-50`, open: "bg-rose-50!" }
    },
    dark: {
      subtle: { base: `${q} text-zinc-400 hover:text-zinc-200 hover:bg-[var(--ui-btn-hover-bg)]`, open: "bg-[var(--ui-btn-hover-bg)]! text-zinc-200" },
      primary: { base: `${J} bg-[var(--ui-btn-primary-bg)] hover:bg-[var(--ui-btn-primary-hover-bg)] text-white`, open: "bg-[var(--ui-btn-primary-hover-bg)]!" },
      solid: Le,
      outline: {
        base: `${q} text-zinc-300 shadow-[inset_0_0_0_1px_var(--ui-border-strong)] hover:bg-[var(--ui-btn-hover-bg)] hover:text-zinc-100`,
        open: "bg-[var(--ui-btn-hover-bg)]! text-zinc-100"
      },
      "danger-ghost": { base: `${q} text-red-400 hover:bg-rose-950/40`, open: "bg-rose-950/40!" }
    }
  }, Ce = D["data-state"] === "open", de = Ke[S][t], he = t === "primary" || t === "solid" ? P : t.startsWith("tab") ? V : I, Ee = rt ? { padding: "8px 12px", fontSize: "14px", lineHeight: "20px", border: "1px solid transparent" } : { padding: "6px 8px", fontSize: "12px", lineHeight: "16px", border: "1px solid transparent" }, Ie = ne(6, 8, Nt()), F = ne(28, 40, Nt()), U = E === "emerald" ? "emerald" : E ? "blue" : null, W = n === "emerald" ? "emerald" : n ? "blue" : (T == null ? void 0 : T.identityAccent) ?? "zinc", ye = "bg-[var(--ui-btn-active-bg)]! text-[color:var(--ui-btn-active-text)]!", ve = {
    info: "bg-blue-600! hover:bg-blue-500! text-white!",
    success: "bg-emerald-600! hover:bg-emerald-500! text-white!",
    warning: "bg-amber-500! hover:bg-amber-400! text-zinc-950!",
    danger: "bg-rose-600! hover:bg-rose-500! text-white!"
  };
  let ze;
  if (t === "tab") {
    const ae = re[S];
    ze = `${Q} ${r ? U ? ue[U].active : ae.active : U ? ue[U][S === "light" ? "inactiveLight" : "inactiveDark"] : ae.inactive}`;
  } else if (t === "tab-header") {
    const ae = U ? r ? $[U].active : $[U].inactive : r ? xe.active : xe.inactive;
    ze = `${Q} ${ae} ${Ce ? U ? $[U].open : xe.open : ""}`;
  } else
    ze = `${K} ${de.base} ${Ce ? de.open : ""}`, r && (ze = `${ze} ${i === "neutral" ? ye : ve[i]}`);
  const we = !!d && !o, O = o ? { width: F, height: F, padding: 0, gap: 0 } : s === "minimal" ? { ...Ee, gap: we ? 0 : Ie } : { ...he, gap: we ? 0 : Ie }, be = Ho(() => {
  }, M);
  return /* @__PURE__ */ p(
    "button",
    {
      type: y,
      "data-mode": S,
      "data-accent": T == null ? void 0 : T.accent,
      "data-surface": T == null ? void 0 : T.surface,
      "data-identity-accent": W,
      className: `${G} ${o ? "justify-center" : ""} ${we ? "group" : ""} ${ze} ${g}`,
      "aria-pressed": r && !t.startsWith("tab") ? !0 : void 0,
      "data-active": r || void 0,
      style: O,
      disabled: M,
      onPointerDown: (ae) => {
        be.onPointerDown(ae), w == null || w(ae);
      },
      onPointerUp: (ae) => {
        be.onPointerUp(ae), k == null || k(ae);
      },
      onPointerCancel: (ae) => {
        be.onPointerCancel(), N == null || N(ae);
      },
      onClick: (ae) => x == null ? void 0 : x(ae),
      ...D,
      children: o ? v : /* @__PURE__ */ p(
        tc,
        {
          icon: d,
          collapse: f,
          iconWithLabel: h,
          coarseReveal: m,
          active: r && (t.startsWith("tab") || l),
          gap: Ie,
          reserve: c,
          roll: u,
          children: v
        }
      )
    }
  );
}
function Mo({
  checked: t,
  indeterminate: e = !1,
  disabled: n = !1,
  indicator: r = "box",
  size: i,
  className: o = ""
}) {
  const s = Nt(), a = i ?? ne(14, 18, s);
  return r === "check" ? /* @__PURE__ */ p(
    "span",
    {
      "data-selection-check": "check",
      className: `inline-flex shrink-0 items-center justify-center ${n ? "opacity-40" : ""} ${o}`,
      style: { width: a, height: a },
      "aria-hidden": !0,
      children: e ? /* @__PURE__ */ p(rd, { size: a, strokeWidth: 2.5, className: "text-[color:var(--ui-check-accent)]" }) : t ? /* @__PURE__ */ p(fr, { size: a, strokeWidth: 2.5, className: "text-[color:var(--ui-check-accent)]" }) : null
    }
  ) : /* @__PURE__ */ p(
    "span",
    {
      "data-selection-check": "box",
      className: `inline-flex shrink-0 items-center justify-center ${n ? "opacity-40" : ""} ${o}`,
      "aria-hidden": !0,
      children: /* @__PURE__ */ p(Hs, { checked: t, indeterminate: e, size: a })
    }
  );
}
function nc({
  count: t,
  max: e,
  hiddenCount: n = 0,
  onClear: r,
  hero: i,
  clear: o = !0,
  theme: s,
  className: a = ""
}) {
  const l = Nt(), c = ne(10, 14, l), u = ne(6, 9, l), d = ne(11, 13, l), f = s === "light" ? "light" : "dark", h = s === "emerald" ? "emerald" : s === "blue" ? !0 : void 0, m = e !== void 0 ? `${t} of ${e} selected` : `${t} selected`;
  return /* @__PURE__ */ A(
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
        /* @__PURE__ */ A(
          "span",
          {
            "data-selection-count": !0,
            className: "min-w-0 flex-1 truncate tabular-nums text-[color:var(--ui-text-muted)]",
            style: { fontSize: d },
            children: [
              m,
              n > 0 && /* @__PURE__ */ A("span", { className: "text-[color:var(--ui-text-faint)]", children: [
                " · ",
                n,
                " hidden by filter"
              ] })
            ]
          }
        ),
        o && /* @__PURE__ */ p(
          Wt,
          {
            variant: "subtle",
            size: "minimal",
            theme: f,
            cloud: h,
            onMouseDown: (g) => g.preventDefault(),
            onClick: r,
            disabled: t === 0,
            "data-selection-clear": !0,
            children: "Clear"
          }
        ),
        i && /* @__PURE__ */ p(
          Wt,
          {
            variant: "primary",
            size: "minimal",
            theme: f,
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
function cn(t) {
  return !!t.isComposing || t.keyCode === 229;
}
function Zo(t) {
  return typeof t.pointerId == "number" ? t.pointerId : 0;
}
function rc(t) {
  return t.pointerType !== "touch";
}
class Rf {
  constructor() {
    eo(this, "coords", /* @__PURE__ */ new Map());
    eo(this, "seed", null);
    eo(this, "decisions", /* @__PURE__ */ new WeakMap());
  }
  /** Seed the baseline with the point of a deliberate trigger/context open. */
  seedAt(e) {
    this.seed = { x: e.x, y: e.y, pointerId: e.pointerId };
  }
  /** Record a pointerdown coordinate (a deliberate press, never a hover). */
  handleDown(e) {
    this.coords.set(Zo(e), { x: e.clientX, y: e.clientY });
  }
  /** Forget a cancelled pointer's baseline. */
  handleCancel(e) {
    this.coords.delete(Zo(e));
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
    if (!rc(e)) return !1;
    const n = Zo(e), r = { x: e.clientX, y: e.clientY }, i = this.coords.get(n) ?? (this.seed && (this.seed.pointerId === void 0 || this.seed.pointerId === n) ? this.seed : void 0);
    if (this.coords.set(n, r), i) return i.x !== r.x || i.y !== r.y;
    const o = typeof e.movementX == "number" ? e.movementX : 0, s = typeof e.movementY == "number" ? e.movementY : 0;
    return o !== 0 || s !== 0;
  }
}
const ei = /* @__PURE__ */ new WeakMap(), _s = /* @__PURE__ */ new WeakMap();
function Df(t) {
  const e = new Rf(), n = _s.get(t);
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
function Pf(t) {
  const e = ei.get(t);
  if (e)
    return e.refs += 1, e;
  const n = Df(t);
  return ei.set(t, n), n;
}
function Lf(t) {
  const e = ei.get(t);
  e && (e.refs -= 1, !(e.refs > 0) && (e.cleanup(), ei.delete(t), _s.delete(t)));
}
function ic(t, e) {
  if (!t) return;
  const n = {
    x: e.clientX,
    y: e.clientY,
    ...typeof e.pointerId == "number" ? { pointerId: e.pointerId } : {}
  };
  _s.set(t, n);
  const r = ei.get(t);
  r && r.guard.seedAt(n);
}
function Hi(t, e) {
  le(() => {
    if (t)
      return Pf(t), () => Lf(t);
  }, [t]);
  const n = e == null ? void 0 : e.x, r = e == null ? void 0 : e.y;
  le(() => {
    !t || n === void 0 || r === void 0 || ic(t, { clientX: n, clientY: r });
  }, [t, n, r]);
}
function _o(t) {
  const e = t, n = t.target, r = (n == null ? void 0 : n.ownerDocument) ?? (typeof document < "u" ? document : null);
  if (!r || !rc(e)) return !1;
  const i = ei.get(r);
  if (i) return i.guard.acceptsMove(t);
  const o = typeof e.movementX == "number" ? e.movementX : 0, s = typeof e.movementY == "number" ? e.movementY : 0;
  return o !== 0 || s !== 0;
}
function zf(t) {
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
function Of(t) {
  const e = zf(t);
  if (!e) return !1;
  const r = e.getBoundingClientRect().top + e.clientTop, i = r + e.clientHeight, o = t.getBoundingClientRect();
  return o.top < r - 0.5 || o.bottom > i + 0.5;
}
function js(t) {
  var r;
  if (t.pointerType === "touch") return;
  const e = t.target, n = (r = e == null ? void 0 : e.closest) == null ? void 0 : r.call(e, '[role="menuitem"]');
  n && Of(n) && t.preventDefault();
}
const Ws = _n("dark"), qs = () => Hn(Ws), Vs = _n({ "data-theme": "dark" }), Ff = () => Hn(Vs);
function Ys() {
  const t = Nt();
  return {
    padding: `${ne(8, 12, t)}px ${ne(12, 16, t)}px`,
    fontSize: `${ne(12, 14, t)}px`,
    lineHeight: `${ne(18, 22, t)}px`
  };
}
function Bf() {
  const t = Nt();
  return {
    paddingLeft: `${ne(12, 16, t) + ne(10, 14, t)}px`
  };
}
function oc() {
  const t = Nt();
  return {
    padding: `${ne(6, 9, t)}px ${ne(12, 16, t)}px ${ne(2, 3, t)}px`,
    fontSize: `${ne(10, 11, t)}px`,
    lineHeight: `${ne(14, 16, t)}px`
  };
}
const Kf = (t) => t ? "px-4 py-3 text-sm" : "px-3 py-2 text-xs", Aa = (t) => t ? "px-3 pt-3 pb-2" : "px-3 pt-2 pb-1", Hf = (t) => t ? "text-xs" : "text-[10px]";
function _i(t) {
  const e = rt && Ll() > 0;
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
    headerPad: Aa(e),
    headerText: `${Aa(e)} font-semibold uppercase tracking-wider ${Hf(e)} ui-label`,
    // Item padding
    itemPad: Kf(e),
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
function sc(t) {
  const e = [];
  return Et.Children.forEach(t, (n) => {
    if (typeof n == "string" || typeof n == "number")
      e.push(String(n));
    else if (Et.isValidElement(n)) {
      const r = n.props.children;
      (typeof r == "string" || typeof r == "number") && e.push(String(r));
    }
  }), e.join(" ").trim();
}
const Us = _n({ chain: [], setChain: () => {
}, morph: !0, keyboardOpened: null, setKeyboardOpened: () => {
} }), ji = _n(null), Gs = () => Hn(ji), ac = _n({ query: "", setQuery: () => {
} }), _f = () => Hn(ac), lc = _n(null), jf = () => Hn(lc), Wf = () => !0;
function jo(t) {
  const e = C([]), [n, r] = oe(-1), [i, o] = oe(!1), [s, a] = oe(0), l = ee((m) => (e.current = [...e.current, m], a((g) => g + 1), () => {
    e.current = e.current.filter((g) => g !== m), a((g) => g + 1);
  }), []), c = C(-1), u = C(!1), d = ee((m, g) => {
    const y = g === "pointer";
    c.current === m && u.current === y || (c.current = m, u.current = y, r(m), o(y));
  }, []), f = ee(() => {
    u.current && (u.current = !1, c.current = -1, o(!1), r(-1));
  }, []);
  return _e(() => ({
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
    setHighlighted: d,
    pointerLeave: f
  }), [n, i, s, l, d, f, t]);
}
function cc(t) {
  const e = Gs(), n = C(e);
  n.current = e;
  const r = C(null);
  le(() => {
    var c, u;
    const l = { label: t.label(), activate: t.activate, group: ((c = t.group) == null ? void 0 : c.trim()) || void 0, itemId: t.itemId };
    return r.current = l, (u = n.current) == null ? void 0 : u.register(l);
  }, []);
  const i = e && r.current ? e.items.indexOf(r.current) : -1, o = !!e && !t.disabled && i >= 0 && i === e.highlightedIndex;
  return { api: e, myIndex: i, highlighted: o, setPointer: (l) => {
    !t.disabled && e && l >= 0 && e.setHighlighted(l, "pointer");
  }, pointerMove: (l) => {
    !t.disabled && e && i >= 0 && _o(l.nativeEvent) && e.setHighlighted(i, "pointer");
  } };
}
function Js(t, e, n, r) {
  const i = C(-1);
  i.current = e.highlightedIndex;
  const o = C(e);
  o.current = e;
  const s = C(t);
  s.current = t;
  const a = C(r);
  a.current = r;
  const l = C({ text: "", time: 0 }), c = C(!1);
  c.current || (c.current = !0, n.current = (u) => {
    var g, y, v, x, w, k;
    if (!s.current) return;
    const d = (g = a.current) == null ? void 0 : g.onSelectAll;
    if (d && (u.metaKey || u.ctrlKey) && u.key.toLowerCase() === "a") {
      u.preventDefault(), u.stopImmediatePropagation(), d();
      return;
    }
    const f = u.target;
    if (!!f && !!f.closest("input, textarea, [contenteditable]") && (u.key.length === 1 || u.key === "Enter" || u.key === "Escape")) {
      const N = (v = (y = a.current) == null ? void 0 : y.onFieldKey) == null ? void 0 : v.call(y, u);
      (!!((x = a.current) != null && x.onFieldKey) || o.current.items.length > 0) && (u.stopImmediatePropagation(), N && u.preventDefault());
      return;
    }
    const m = o.current.items;
    if (m.length !== 0) {
      if (u.key === "ArrowDown" || u.key === "ArrowUp") {
        u.preventDefault(), u.stopImmediatePropagation();
        const N = u.key === "ArrowDown" ? 1 : -1, M = (i.current + N + m.length) % m.length;
        o.current.setHighlighted(M, "keyboard");
      } else if (u.key === "ArrowRight") {
        u.preventDefault(), u.stopImmediatePropagation();
        const N = i.current;
        N >= 0 && N < m.length && m[N].submenu && m[N].activate();
      } else if (u.key === "ArrowLeft")
        u.preventDefault(), u.stopImmediatePropagation(), (k = (w = a.current) == null ? void 0 : w.onCloseSub) == null || k.call(w);
      else if (u.key === "Enter" || u.key === " ") {
        u.preventDefault(), u.stopImmediatePropagation();
        const N = i.current;
        N >= 0 && N < m.length && m[N].activate();
      } else if (u.key.length === 1 && !u.ctrlKey && !u.metaKey && !u.altKey) {
        u.preventDefault(), u.stopImmediatePropagation();
        const N = Date.now(), M = (N - l.current.time > 500 ? "" : l.current.text) + u.key.toLowerCase();
        if (l.current = { text: M, time: N }, !M) return;
        const D = i.current + 1;
        for (let T = 0; T < m.length; T++) {
          const S = (D + T) % m.length;
          if (m[S].label.toLowerCase().startsWith(M)) {
            o.current.setHighlighted(S, "keyboard");
            return;
          }
        }
      }
    }
  });
}
function Xs(t, e, n, r, i, o, s) {
  const a = C(e);
  a.current = e;
  const l = C(t);
  l.current = t;
  const c = C(i);
  c.current = i;
  const u = C(s == null ? void 0 : s.ignoreFields);
  u.current = s == null ? void 0 : s.ignoreFields;
  const d = C(s == null ? void 0 : s.selectAll);
  d.current = s == null ? void 0 : s.selectAll;
  const f = C(!1);
  f.current || (f.current = !0, o.current = (h) => {
    if (!l.current || c.current) return;
    const m = r.current;
    if (m && m.contains(h.target)) return;
    if (d.current && (h.metaKey || h.ctrlKey) && h.key.toLowerCase() === "a") {
      h.preventDefault(), h.stopImmediatePropagation(), n.current(h);
      return;
    }
    if (u.current) {
      const y = h.target;
      if (y && y.closest("input, textarea, [contenteditable]")) return;
    }
    a.current.items.length === 0 || !(h.key === "ArrowDown" || h.key === "ArrowUp" || h.key === "ArrowLeft" || h.key === "ArrowRight" || h.key === "Enter" || h.key === " " || h.key.length === 1 && !h.ctrlKey && !h.metaKey && !h.altKey) || (h.preventDefault(), h.stopImmediatePropagation(), n.current(h));
  });
}
function Qs(t, e) {
  const n = C(t);
  n.current = t;
  const r = C(!1);
  r.current || (r.current = !0, e.current = (i) => {
    if (!n.current) return;
    const o = i.currentTarget, s = o.querySelector("[data-menu-items]") ?? o;
    s.scrollHeight > s.clientHeight && (i.preventDefault(), s.scrollTop += i.deltaY);
  });
}
function no({ edge: t, show: e }) {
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
  initialHighlightIndex: d,
  searchable: f = !1,
  searchPlaceholder: h,
  searchIcon: m,
  searchFilter: g,
  searchValue: y,
  onSearchValueChange: v,
  multiple: x
}) {
  const w = Zt(), k = Ul(s, w), N = k.theme, [M, D] = oe([]), [T, S] = oe(null), E = hr(), I = li();
  Hi(I);
  const P = C(null), V = C(null), q = C(t);
  q.current = t;
  const [J, G] = oe(t), [Q, K] = oe(""), re = f && y !== void 0, ue = re ? y : Q, xe = re ? v ?? (() => {
  }) : K, $ = C(y ?? "");
  le(() => {
    t || ($.current = y ?? "");
  }, [t, y]);
  const Le = re && ue === $.current ? "" : ue, Ke = Mr(), Ce = C(null), de = Nt(), he = {
    padding: `${ne(8, 12, de)}px ${ne(12, 16, de)}px`,
    fontSize: `${ne(12, 14, de)}px`
  }, [Ee, Ie] = oe(0), F = f && !re;
  le(() => {
    var et;
    if (!F || !t) return;
    const j = (et = V.current) == null ? void 0 : et.querySelector("[data-menu-items]");
    if (!j) return;
    const Y = () => Ie(j.offsetWidth - j.clientWidth);
    Y();
    const Me = new ResizeObserver(Y);
    return Me.observe(j), () => Me.disconnect();
  }, [t, F, ue]);
  const U = _e(() => {
    if (!f) return;
    const j = Le.trim().toLowerCase();
    return j ? (Y) => {
      var Me;
      return g ? g(j, Y.label, Y.group) : Y.label.toLowerCase().includes(j) || (((Me = Y.group) == null ? void 0 : Me.toLowerCase().includes(j)) ?? !1);
    } : Wf;
  }, [Le, f, g]), W = jo(U), ye = f && Le.trim() !== "" && W.items.length === 0, ve = !!x, ze = F || ve, we = W.allItems.map((j) => j.itemId).filter((j) => !!j), O = W.items.map((j) => j.itemId).filter((j) => !!j), be = Xl({
    mode: "draft",
    selectedIds: (x == null ? void 0 : x.selectedIds) ?? Zl,
    itemIds: we,
    visibleIds: O,
    max: x == null ? void 0 : x.max,
    disabledIds: x == null ? void 0 : x.disabledIds,
    indicator: x == null ? void 0 : x.indicator,
    onCommit: x == null ? void 0 : x.onCommit
  }), ae = C(be.reset);
  ae.current = be.reset;
  const $e = typeof (x == null ? void 0 : x.commitLabel) == "function" ? x.commitLabel(be.count) : (x == null ? void 0 : x.commitLabel) ?? `Select ${be.count}`;
  le(() => {
    if (t)
      return G(!0), re || K(""), W.setHighlighted(d ?? -1, "keyboard"), ae.current(), Vl(() => {
        n == null || n(!1), e == null || e();
      });
    D([]);
  }, [t, d, n, e]), le(() => {
    if (!t || !I) return;
    const j = (Y) => {
      if (Y.pointerType !== "touch") return;
      const Me = Y.target;
      Me && (V.current && V.current.contains(Me) || P.current && P.current.contains(Me) || Me instanceof Element && Me.closest('[role="menu"], [data-radix-menu-content], [data-radix-popper-content-wrapper]') || (n == null || n(!1), e == null || e()));
    };
    return I.addEventListener("pointerdown", j, { capture: !0 }), () => I.removeEventListener("pointerdown", j, { capture: !0 });
  }, [t, I, n, e]);
  const _ = ee(() => {
    const j = P.current;
    if (!j) return null;
    const Y = j.getBoundingClientRect();
    return { left: Y.left, top: Y.top, width: Y.width, height: Y.height };
  }, []), te = di({
    visible: t,
    morph: l,
    anchor: _,
    onClosed: () => G(!1)
  }), fe = C(() => {
  }), ce = C(() => {
  }), se = C(() => {
  }), ke = ee((j) => {
    if (j.key === "Enter") {
      if (cn(j)) return !0;
      const Y = W.highlightedIndex, Me = W.items[Y >= 0 ? Y : 0];
      return Me == null || Me.activate(), !0;
    }
    return j.key === "Escape" ? (n == null || n(!1), e == null || e(), !0) : !1;
  }, [W, n, e]);
  Js(t && M.length === 0, W, fe, {
    onFieldKey: ke,
    onSelectAll: ve ? () => be.setAll(!0) : void 0
  }), Qs(t, ce), Xs(t, W, fe, V, M.length > 0, se, {
    ignoreFields: re,
    selectAll: ve
  });
  const it = C(null), ht = ee((j) => {
    var Y;
    if (j) {
      j.addEventListener("keydown", fe.current, { capture: !0 }), j.addEventListener("wheel", ce.current, { passive: !1 });
      const Me = j.ownerDocument;
      it.current = Me, Me.addEventListener("keydown", se.current, { capture: !0 }), He(!0);
    } else
      (Y = it.current) == null || Y.removeEventListener("keydown", se.current, { capture: !0 }), it.current = null, He(!1);
    V.current = j, te(j);
  }, [te]), [We, H] = oe({ top: 0, left: 0, maxH: uf, side: "bottom", ready: !1 }), [pe, je] = oe(0), [Fe, He] = oe(!1);
  le(() => {
    t && P.current && je(P.current.getBoundingClientRect().width);
  }, [t]), Ko({
    anchorRef: P,
    panelRef: V,
    open: t && Fe,
    maxHeight: u,
    onPosition: H
  });
  const [Gt, wt] = oe({ top: !1, bottom: !1 });
  le(() => {
    if (!t || !Fe) {
      wt((qe) => qe.top || qe.bottom ? { top: !1, bottom: !1 } : qe);
      return;
    }
    const j = V.current;
    if (!j) return;
    const Y = ze ? j.querySelector("[data-menu-items]") : j;
    if (!Y) return;
    const Me = (qe, mt) => {
      wt((zt) => zt.top === qe && zt.bottom === mt ? zt : { top: qe, bottom: mt });
    }, et = () => {
      Me(
        Y.scrollTop > 1,
        Y.scrollTop + Y.clientHeight < Y.scrollHeight - 1
      );
    };
    et(), Y.addEventListener("scroll", et, { passive: !0 });
    const dt = typeof ResizeObserver < "u" ? new ResizeObserver(et) : null;
    dt == null || dt.observe(Y);
    const Ct = typeof MutationObserver < "u" ? new MutationObserver(et) : null;
    Ct == null || Ct.observe(Y, { childList: !0, subtree: !0, attributes: !0, attributeFilter: ["style", "hidden"] });
    const Ye = Y.ownerDocument.defaultView;
    return Ye == null || Ye.addEventListener("resize", et), () => {
      Y.removeEventListener("scroll", et), dt == null || dt.disconnect(), Ct == null || Ct.disconnect(), Ye == null || Ye.removeEventListener("resize", et);
    };
  }, [t, Fe, ze, We.maxH, We.ready, We.top, We.left, Q]), le(() => {
    var j;
    if (We.ready && t) {
      if (f) {
        (j = Ce.current ?? P.current) == null || j.focus();
        return;
      }
      const Y = V.current;
      Y && Y.ownerDocument.activeElement !== Y && !Y.contains(Y.ownerDocument.activeElement) && Y.focus();
    }
  }, [We.ready, t, f]), le(() => {
    if (!t || !f) return;
    if (W.items.length === 0) {
      W.highlightedIndex !== -1 && W.setHighlighted(-1, "keyboard");
      return;
    }
    const j = W.highlightedIndex;
    (j < 0 || j >= W.items.length) && W.setHighlighted(0, "keyboard");
  }, [t, ue, f, W.items.length]), at(() => {
    var Y;
    if (!t || W.highlightedIndex < 0 || W.pointerDriven) return;
    const j = (Y = V.current) == null ? void 0 : Y.querySelector(`[data-ei="${W.highlightedIndex}"]`);
    Zn(j, "nearest");
  }, [t, W.highlightedIndex, W.pointerDriven]);
  const rn = ee((j) => {
    if (!(!j && !q.current)) {
      if (!j && Lt.current) {
        if (re) return;
        nt.current = !0;
      }
      n ? n(j) : j || e == null || e();
    }
  }, [n, e]), Pt = C(J);
  Pt.current = J;
  const Lt = C(!1), nt = C(!1), Kt = ee(() => {
    if (!q.current && Pt.current) {
      if (nt.current) {
        nt.current = !1, Lt.current = !1;
        return;
      }
      n == null || n(!0);
    }
  }, [n]), Ze = Et.isValidElement(r) ? r : null, Ot = C(!1), kn = ee(() => {
    const j = P.current;
    j && (Ot.current = !0, j.focus(), setTimeout(() => {
      Ot.current = !1;
    }, 0));
  }, []), pt = Ze ? Et.cloneElement(Ze, {
    ref: (j) => {
      P.current = j;
      const Y = Ze.props.ref;
      typeof Y == "function" ? Y(j) : Y && (Y.current = j);
    },
    /* Radix's trigger primitive merges `type="button"` onto the child; a
       text field trigger-as-search must stay a text field. */
    ...re ? { type: Ze.props.type ?? "text" } : {},
    ...re ? {
      /* A text field that opens a list IS a combobox, and the highlighted
         row must be announced — the field is outside the popup, so the
         only link screen readers get is `aria-activedescendant`. */
      role: "combobox",
      "aria-autocomplete": "list",
      "aria-controls": t ? `${Ke}-content` : void 0,
      "aria-activedescendant": t && W.highlightedIndex >= 0 ? `${Ke}-opt-${W.highlightedIndex}` : void 0
    } : {},
    onPointerDownCapture: (j) => {
      var Y, Me;
      (Me = (Y = Ze.props).onPointerDownCapture) == null || Me.call(Y, j), Lt.current = !0, nt.current = !1, setTimeout(() => {
        Lt.current = !1;
      }, 0);
    },
    onPointerDown: (j) => {
      var Y, Me, et;
      if ((Me = (Y = Ze.props).onPointerDown) == null || Me.call(Y, j), ic(((et = j.currentTarget) == null ? void 0 : et.ownerDocument) ?? I, j), re) {
        j.preventDefault();
        const dt = q.current;
        dt || n == null || n(!0);
        const Ct = P.current;
        Ct == null || Ct.focus(), !dt && Ct instanceof HTMLInputElement && Ct.select();
      } else !q.current && Pt.current && !nt.current && (n == null || n(!0));
    },
    /* Space is a printable search character, but Radix treats it as the
       trigger's open/close key. Keep it in the field. */
    onKeyDownCapture: (j) => {
      var Y, Me;
      (Me = (Y = Ze.props).onKeyDownCapture) == null || Me.call(Y, j), re && j.key === " " && j.stopPropagation();
    },
    onClick: (j) => {
      var Y, Me;
      (Me = (Y = Ze.props).onClick) == null || Me.call(Y, j), Kt();
    },
    /* A kit-driven focus restore is not a user focus (see above). */
    onFocus: (j) => {
      var Y, Me;
      if (Ot.current) {
        Ot.current = !1;
        return;
      }
      (Me = (Y = Ze.props).onFocus) == null || Me.call(Y, j);
    },
    /* Focus leaving the field ends the search session: Tab (or any focus
       move that does not land in the panel) must close the list, not leave
       an orphan panel floating with the keyboard elsewhere. The panel's
       own focused row is legitimate — keep it open for the pending click. */
    onBlur: (j) => {
      var Me, et, dt, Ct;
      if ((et = (Me = Ze.props).onBlur) == null || et.call(Me, j), !re || !q.current) return;
      const Y = j.relatedTarget;
      Y && ((dt = V.current) != null && dt.contains(Y) || (Ct = P.current) != null && Ct.contains(Y)) || setTimeout(() => {
        var mt;
        const Ye = P.current;
        if (!Ye || !q.current) return;
        const qe = Ye.ownerDocument.activeElement;
        qe && (Ye.contains(qe) || (mt = V.current) != null && mt.contains(qe)) || (n == null || n(!1), e == null || e());
      }, 0);
    },
    /* Combobox mode (externalSearch): the trigger field IS the search box,
       so it also drives the menu's keyboard — arrows move the single
       highlight and Enter activates the highlighted (or first visible)
       row. Filtering itself follows the VALUE (see filterQuery), so no
       input method is special-cased here. */
    onKeyDown: (j) => {
      var Y, Me;
      if ((Me = (Y = Ze.props).onKeyDown) == null || Me.call(Y, j), !(!re || !q.current)) {
        if (j.key === "ArrowDown" || j.key === "ArrowUp") {
          j.preventDefault();
          const et = W.items;
          if (et.length === 0) return;
          const dt = j.key === "ArrowDown" ? 1 : -1, Ct = (W.highlightedIndex + dt + et.length) % et.length;
          W.setHighlighted(Ct, "keyboard");
        } else if (j.key === "Enter") {
          if (j.preventDefault(), cn(j)) return;
          const et = W.highlightedIndex, dt = W.items[et >= 0 ? et : 0];
          dt == null || dt.activate();
        }
      }
    }
  }) : r, Jt = /* @__PURE__ */ A("div", { "data-menu-search-empty": !0, className: "px-3 py-3 text-center", children: [
    /* @__PURE__ */ A("div", { className: "text-xs font-medium text-[color:var(--ui-text-muted)]", children: [
      "No matches for “",
      Le.trim(),
      "”"
    ] }),
    /* @__PURE__ */ p("div", { className: "mt-0.5 text-[10px] text-[color:var(--ui-text-faint)]", children: "Try a different search." })
  ] }), Xt = `ui-menu rounded-lg shadow-xl z-[200] p-1 flex flex-col select-none max-h-[calc(100dvh-16px)] min-w-0 ${ze ? "overflow-hidden" : "overflow-y-auto scrollbar-custom"}`;
  return le(() => {
    if (!t || !Fe) return;
    const j = V.current;
    if (!j) return;
    const Y = j.querySelector("[data-menu-items]") ?? j;
    return Ks(Y);
  }, [t, Fe, ze]), /* @__PURE__ */ A(kt.Root, { open: t || J, onOpenChange: rn, modal: !1, children: [
    /* @__PURE__ */ p(kt.Trigger, { asChild: !0, children: pt }),
    /* @__PURE__ */ p(kt.Portal, { container: E ?? void 0, children: /* @__PURE__ */ p(Ws.Provider, { value: N, children: /* @__PURE__ */ p(Vs.Provider, { value: k.attrs, children: /* @__PURE__ */ p(Us.Provider, { value: { chain: M, setChain: D, morph: l, keyboardOpened: T, setKeyboardOpened: S }, children: /* @__PURE__ */ p(ji.Provider, { value: W, children: /* @__PURE__ */ p(ac.Provider, { value: { query: ue, setQuery: xe }, children: /* @__PURE__ */ p(Ql.Provider, { value: ve ? be : null, children: /* @__PURE__ */ p(lc.Provider, { value: Ke, children: /* @__PURE__ */ A(
      kt.Content,
      {
        id: `${Ke}-content`,
        ref: ht,
        onPointerMoveCapture: js,
        tabIndex: re ? void 0 : -1,
        ...k.attrs,
        "data-ui-fixed": !0,
        className: `${Xt} ${o || ""} ${c || ""}`,
        style: {
          touchAction: "manipulation",
          position: "fixed",
          left: We.left,
          top: We.top,
          /* No width class: the menu sizes to its CONTENT (text must
             never clip) but never narrower than the trigger — the
             min-width floor keeps the trigger-matched look. */
          minWidth: o ? void 0 : pe || void 0,
          maxHeight: We.maxH,
          visibility: We.ready ? "visible" : "hidden"
        },
        onPointerLeave: W.pointerLeave,
        onPointerDownOutside: (j) => {
          const Y = j.target;
          Y != null && Y.closest('[role="menu"], [data-radix-menu-content]') && j.preventDefault(), Y && P.current && P.current.contains(Y) && j.preventDefault();
        },
        onInteractOutside: (j) => {
          j.type === "dismissableLayer.focusOutside" && M.length > 0 && j.preventDefault();
        },
        onFocusCapture: re ? (j) => {
          j.target === j.currentTarget && (j.stopPropagation(), kn());
        } : void 0,
        onFocusOutside: re ? (j) => {
          var Me;
          const Y = j.target;
          Y && (Y === P.current || (Me = P.current) != null && Me.contains(Y)) && j.preventDefault();
        } : void 0,
        onCloseAutoFocus: re ? (j) => {
          j.preventDefault(), kn();
        } : void 0,
        children: [
          F && /* @__PURE__ */ p("div", { className: "shrink-0 px-0 pt-1 pb-1", style: { paddingRight: Ee }, children: /* @__PURE__ */ A("div", { "data-menu-search": !0, className: "ui-item ui-item-highlighted flex items-center gap-2 rounded", style: he, children: [
            m !== null && /* @__PURE__ */ p("span", { "data-menu-search-icon": !0, className: "ui-icon w-3.5 h-3.5 shrink-0 flex items-center justify-center [&>svg]:w-full [&>svg]:h-full", children: m === void 0 ? /* @__PURE__ */ p(Mi, {}) : m }),
            /* @__PURE__ */ p(
              "input",
              {
                ref: Ce,
                value: ue,
                onChange: (j) => xe(j.target.value),
                placeholder: h ?? "Search…",
                className: "flex-1 min-w-0 bg-transparent outline-none text-current placeholder:text-current placeholder:opacity-50 cursor-text ui-touch-editable"
              }
            ),
            ue ? /* @__PURE__ */ p(
              "button",
              {
                type: "button",
                tabIndex: -1,
                "aria-label": "Clear search",
                className: "shrink-0 ui-icon-btn rounded flex items-center justify-center p-1 -m-1",
                onPointerDown: (j) => j.stopPropagation(),
                onClick: () => {
                  var j;
                  xe(""), (j = Ce.current) == null || j.focus();
                },
                children: /* @__PURE__ */ p(Rr, { className: "w-3.5 h-3.5" })
              }
            ) : /* @__PURE__ */ p("span", { className: "w-3.5 h-3.5 shrink-0" })
          ] }) }),
          ze ? /* @__PURE__ */ A("div", { "data-menu-items": !0, className: "flex-1 min-h-0 overflow-y-auto scrollbar-custom flex flex-col", children: [
            /* @__PURE__ */ p(no, { edge: "top", show: Gt.top }),
            a,
            ye && Jt,
            /* @__PURE__ */ p(no, { edge: "bottom", show: Gt.bottom })
          ] }) : /* @__PURE__ */ A(At, { children: [
            /* @__PURE__ */ p(no, { edge: "top", show: Gt.top }),
            a,
            ye && Jt,
            /* @__PURE__ */ p(no, { edge: "bottom", show: Gt.bottom })
          ] }),
          ve && (x == null ? void 0 : x.footer) !== !1 && /* @__PURE__ */ p(
            nc,
            {
              count: be.count,
              max: x == null ? void 0 : x.max,
              hiddenCount: (x == null ? void 0 : x.hiddenNote) === !1 ? 0 : be.hiddenCount,
              clear: (x == null ? void 0 : x.clear) !== !1,
              theme: N,
              onClear: be.clear,
              hero: {
                label: $e,
                onClick: () => {
                  be.commit(), rn(!1);
                },
                disabled: be.count === 0
              }
            }
          )
        ]
      }
    ) }) }) }) }) }) }) }) })
  ] });
}
function qf({
  item: t,
  isActive: e,
  itemSize: n,
  itemRender: r,
  closeOnSelect: i,
  onSelect: o,
  d: s
}) {
  const a = Ho(() => o(t.id));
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
function Vf({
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
  onReset: d,
  onTrash: f,
  closeOnSelect: h,
  readOnly: m = !1,
  theme: g,
  align: y,
  label: v,
  header: x,
  itemLabel: w,
  trigger: k,
  minItems: N = 1,
  itemRender: M,
  morph: D = !0,
  contentClassName: T
}) {
  const S = _i(), E = Ys(), [I, P] = oe(null), [V, q] = oe(""), [J, G] = oe(null), Q = C(V);
  Q.current = V;
  const K = C(null), re = C(null), [ue, xe] = oe(null), $ = ee((F) => {
    re.current = F, xe(F);
  }, []), Le = Gl({
    open: t,
    scroller: () => re.current,
    row: () => {
      var F;
      return ((F = re.current) == null ? void 0 : F.querySelector('[data-active="1"]')) ?? null;
    }
  });
  le(() => {
    if (!t) return;
    const F = (W) => {
      var ae, $e;
      const ye = W.target;
      if (ye && ye.closest("input, textarea, [contenteditable]")) {
        if (I && ye === K.current)
          if (W.key === "Enter") {
            if (W.preventDefault(), W.stopImmediatePropagation(), cn(W)) return;
            Ce();
          } else W.key === "Escape" && (W.preventDefault(), W.stopImmediatePropagation(), de());
        return;
      }
      const ve = (ae = re.current) == null ? void 0 : ae.closest(".ui-menu");
      if (!ve || !ve.contains(W.target)) return;
      const ze = ve.ownerDocument, we = [...ve.querySelectorAll('[data-im-row] > [role="menuitem"]:first-child')], O = [...ve.querySelectorAll(':scope > div:last-child > [role="menuitem"]')], be = [...we, ...O];
      if (W.key === "ArrowDown" || W.key === "ArrowUp") {
        W.preventDefault(), W.stopImmediatePropagation();
        const _ = ze.activeElement;
        let te = _ ? be.indexOf(_) : -1;
        if (te < 0 && _) {
          const ke = _.closest("[data-im-row]"), it = ke == null ? void 0 : ke.querySelector('[role="menuitem"]:first-child');
          it && (te = we.indexOf(it));
        }
        const fe = W.key === "ArrowDown" ? 1 : -1, ce = te < 0 ? fe === 1 ? 0 : be.length - 1 : (te + fe + be.length) % be.length, se = be[ce];
        se == null || se.focus({ preventScroll: !0 }), Zn((se == null ? void 0 : se.closest("[data-im-row]")) ?? se, "nearest", re.current);
        return;
      }
      if (W.key === "ArrowLeft" || W.key === "ArrowRight") {
        const _ = ze.activeElement, te = _ == null ? void 0 : _.closest("[data-im-row]");
        if (!te) return;
        W.preventDefault(), W.stopImmediatePropagation();
        const fe = [...te.querySelectorAll('[role="menuitem"]')].slice(1);
        if (fe.length === 0) return;
        const ce = _ && te.contains(_) ? fe.indexOf(_) : -1, se = W.key === "ArrowRight" ? 1 : -1, ke = ce < 0 ? 0 : (ce + se + fe.length) % fe.length;
        ($e = fe[ke]) == null || $e.focus({ preventScroll: !0 });
        return;
      }
    }, U = (ue == null ? void 0 : ue.ownerDocument) ?? null;
    return U == null || U.addEventListener("keydown", F, { capture: !0 }), () => U == null ? void 0 : U.removeEventListener("keydown", F, { capture: !0 });
  }, [t, I, ue]), le(() => {
    if (!I) return;
    const F = n.find((ve) => ve.id === I);
    F && !V && q(F.name);
    const U = requestAnimationFrame(() => {
      const ve = K.current;
      ve && (ve.focus(), ve.select());
    });
    let W = 0;
    const ye = window.setInterval(() => {
      const ve = K.current;
      if (W++, !ve || W > 12) {
        clearInterval(ye);
        return;
      }
      ve.ownerDocument.activeElement !== ve && (ve.focus(), ve.select());
    }, 50);
    return () => {
      cancelAnimationFrame(U), clearInterval(ye);
    };
  }, [I]), le(() => {
    if (I) {
      const F = n.find((U) => U.id === I);
      F && !V && q(F.name);
    }
  }, [I, n]);
  const Ke = (F, U) => {
    G(null), P(F), q(U);
  }, Ce = () => {
    if (!I) return;
    const F = Q.current.trim(), U = n.some((ye) => ye.id === I);
    if (!F) {
      if (!U) {
        const ye = o(I, F);
        if (typeof ye == "string" && ye) {
          G(ye);
          return;
        }
      }
      P(null), q(""), G(null);
      return;
    }
    const W = o(I, F);
    if (typeof W == "string" && W) {
      G(W);
      return;
    }
    G(null), P(null), q("");
  }, de = () => {
    P(null), q(""), G(null);
  }, he = w || x.replace(/S$/, "").replace(/s$/, ""), Ie = !!I && !n.some((F) => F.id === I) && I ? [...n, { id: I, name: "" }] : n;
  return /* @__PURE__ */ A(Wi, { open: t, onOpenChange: (F) => {
    if (F)
      P(null), q(""), G(null);
    else {
      const U = !!I && n.some((W) => W.id === I);
      I && U && V.trim() && o(I, V.trim()), P(null), q(""), G(null);
    }
    (!F || !m) && e(F);
  }, width: "w-80", theme: g, align: y, trigger: k, morph: D, contentClassName: T, children: [
    /* @__PURE__ */ p("div", { className: `shrink-0 ${S.headerText}`, children: x }),
    /* @__PURE__ */ p("div", { ref: $, "data-im-list": !0, onPointerEnter: Le.engage, onPointerDown: Le.engage, className: "flex-1 min-h-0 overflow-y-auto scrollbar-custom flex flex-col", children: Ie.map((F) => {
      const U = F.id === r, W = I === F.id, ye = W && !n.some((we) => we.id === F.id), ve = F.name.trim() || (ye ? `new ${he}` : "item"), ze = !!F.builtin;
      return /* @__PURE__ */ A(Et.Fragment, { children: [
        /* @__PURE__ */ p("div", { "data-im-row": F.id, "data-active": U ? "1" : void 0, className: `scroll-my-4 flex items-center gap-1 rounded ${U || W ? S.rowActiveBg : S.rowHoverBg} ${I && !W ? "opacity-40 pointer-events-none" : ""}`, children: W ? /* @__PURE__ */ A(At, { children: [
          /* @__PURE__ */ p("div", { className: "flex-1 min-w-0 flex items-center", children: /* @__PURE__ */ p(
            "input",
            {
              ref: K,
              autoFocus: !0,
              value: V,
              "aria-label": ye ? `Name new ${he}` : `Rename ${ve}`,
              onChange: (we) => {
                q(we.target.value), J && G(null);
              },
              onKeyDown: (we) => {
                if (we.key === "Enter") {
                  if (we.preventDefault(), we.stopPropagation(), cn(we)) return;
                  Ce();
                }
                we.key === "Escape" && (we.preventDefault(), we.stopPropagation(), de());
              },
              className: "w-full outline-none bg-transparent placeholder:text-current placeholder:opacity-50 ui-touch-editable",
              style: rt ? { ...E, fontSize: "max(16px, 1rem)" } : E
            }
          ) }),
          /* @__PURE__ */ p(
            kt.Item,
            {
              "aria-label": ye ? `Create ${he}` : `Confirm rename ${ve}`,
              title: ye ? `Create ${he}` : `Confirm rename ${ve}`,
              className: `shrink-0 ${S.btnSize} rounded flex items-center justify-center outline-none cursor-pointer ${S.editConfirm}`,
              onSelect: (we) => {
                we.preventDefault(), Ce();
              },
              onTouchStart: () => {
              },
              children: /* @__PURE__ */ p(fr, { className: S.btnIcon, "aria-hidden": !0 })
            }
          ),
          /* @__PURE__ */ p(
            kt.Item,
            {
              "aria-label": ye ? `Cancel new ${he}` : `Cancel rename ${ve}`,
              title: ye ? `Cancel new ${he}` : `Cancel rename ${ve}`,
              className: `shrink-0 ${S.btnSize} rounded flex items-center justify-center outline-none cursor-pointer mr-1 ${S.editCancel}`,
              onSelect: (we) => {
                we.preventDefault(), de();
              },
              onTouchStart: () => {
              },
              children: /* @__PURE__ */ p(Rr, { className: S.btnIcon, "aria-hidden": !0 })
            }
          )
        ] }) : /* @__PURE__ */ A(At, { children: [
          /* @__PURE__ */ p(
            qf,
            {
              item: F,
              isActive: U,
              itemSize: E,
              itemRender: M,
              closeOnSelect: h,
              onSelect: i,
              d: S
            }
          ),
          !ze && /* @__PURE__ */ A(At, { children: [
            /* @__PURE__ */ p(
              kt.Item,
              {
                "aria-label": `Rename ${ve}`,
                title: `Rename ${ve}`,
                className: `shrink-0 ${S.btnSize} rounded flex items-center justify-center outline-none cursor-pointer ${U ? S.btnActive : S.btnBase}`,
                onSelect: (we) => {
                  we.preventDefault(), Ke(F.id, F.name);
                },
                onTouchStart: () => {
                },
                disabled: m,
                children: /* @__PURE__ */ p(id, { className: S.btnIcon, "aria-hidden": !0 })
              }
            ),
            s && /* @__PURE__ */ p(
              kt.Item,
              {
                "aria-label": `Duplicate ${ve}`,
                title: `Duplicate ${ve}`,
                className: `shrink-0 ${S.btnSize} rounded flex items-center justify-center outline-none cursor-pointer ${U ? S.btnActive : S.btnBase}`,
                onSelect: (we) => {
                  we.preventDefault();
                  const O = s(F.id);
                  O && Ke(O, `${F.name} Copy`);
                },
                onTouchStart: () => {
                },
                disabled: m,
                children: /* @__PURE__ */ p(Tl, { className: S.btnIcon, "aria-hidden": !0 })
              }
            ),
            /* @__PURE__ */ p(
              kt.Item,
              {
                "aria-label": `Delete ${ve}`,
                title: `Delete ${ve}`,
                className: `shrink-0 ${S.btnSize} rounded flex items-center justify-center outline-none cursor-pointer mr-1 ${n.length <= N ? S.btnDisabled : U ? S.btnDangerActive : S.btnDanger}`,
                onSelect: (we) => {
                  we.preventDefault(), a(F.id);
                },
                onTouchStart: () => {
                },
                disabled: m || n.length <= N,
                children: /* @__PURE__ */ p(fs, { className: S.btnIcon, "aria-hidden": !0 })
              }
            )
          ] })
        ] }) }),
        W && J && /* @__PURE__ */ p(
          "p",
          {
            role: "alert",
            "data-im-error": !0,
            className: "px-3 pb-1 text-[10px] leading-tight text-[color:var(--ui-danger-text)]",
            children: J
          }
        )
      ] }, F.id);
    }) }),
    /* @__PURE__ */ A("div", { className: `shrink-0 ${I ? "opacity-40 pointer-events-none" : ""}`, children: [
      d && /* @__PURE__ */ A(At, { children: [
        /* @__PURE__ */ p(kt.Separator, { className: S.separator }),
        /* @__PURE__ */ A(
          kt.Item,
          {
            className: `w-full text-left ${S.itemPad} rounded flex items-center gap-2 transition-colors outline-none cursor-pointer select-none ${S.itemDefault} ui-row`,
            onSelect: (F) => {
              F.preventDefault(), d();
            },
            onTouchStart: () => {
            },
            disabled: m,
            children: [
              /* @__PURE__ */ p(Zr, { className: `${S.btnIcon} ${S.icon}` }),
              "Reset to Default"
            ]
          }
        )
      ] }),
      (l || c || u || f) && /* @__PURE__ */ p(kt.Separator, { className: S.separator }),
      l && /* @__PURE__ */ A(
        kt.Item,
        {
          className: `w-full text-left ${S.itemPad} rounded flex items-center gap-2 transition-colors outline-none cursor-pointer select-none ${S.itemDefault} ui-row`,
          onSelect: (F) => {
            F.preventDefault();
            const U = l();
            U && Ke(U, "");
          },
          onTouchStart: () => {
          },
          disabled: m,
          children: [
            /* @__PURE__ */ p(Fo, { className: `${S.btnIcon} ${S.icon}` }),
            "New ",
            he
          ]
        }
      ),
      c && /* @__PURE__ */ A(
        kt.Item,
        {
          className: `w-full text-left ${S.itemPad} rounded flex items-center gap-2 transition-colors outline-none cursor-pointer select-none ${S.itemDefault} ui-row`,
          onSelect: (F) => {
            F.preventDefault(), c();
          },
          onTouchStart: () => {
          },
          disabled: m,
          children: [
            /* @__PURE__ */ A("svg", { className: `${S.btnIcon} ${S.icon}`, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", children: [
              /* @__PURE__ */ p("path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" }),
              /* @__PURE__ */ p("polyline", { points: "7 10 12 15 17 10" }),
              /* @__PURE__ */ p("line", { x1: "12", y1: "15", x2: "12", y2: "3" })
            ] }),
            "Import"
          ]
        }
      ),
      u && /* @__PURE__ */ A(
        kt.Item,
        {
          className: `w-full text-left ${S.itemPad} rounded flex items-center gap-2 transition-colors outline-none cursor-pointer select-none ${S.itemDefault} ui-row`,
          onSelect: (F) => {
            F.preventDefault(), u();
          },
          onTouchStart: () => {
          },
          disabled: m,
          children: [
            /* @__PURE__ */ A("svg", { className: `${S.btnIcon} ${S.icon}`, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", children: [
              /* @__PURE__ */ p("path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" }),
              /* @__PURE__ */ p("polyline", { points: "17 8 12 3 7 8" }),
              /* @__PURE__ */ p("line", { x1: "12", y1: "3", x2: "12", y2: "15" })
            ] }),
            "Export"
          ]
        }
      ),
      f && /* @__PURE__ */ A(
        kt.Item,
        {
          className: `w-full text-left ${S.itemPad} rounded flex items-center gap-2 transition-colors outline-none cursor-pointer select-none ${S.itemDefault} ui-row`,
          onSelect: (F) => {
            F.preventDefault(), f();
          },
          onTouchStart: () => {
          },
          disabled: m,
          children: [
            /* @__PURE__ */ p(fs, { className: `${S.btnIcon} ${S.icon}` }),
            "Trash"
          ]
        }
      )
    ] })
  ] });
}
function _r({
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
  itemId: d
}) {
  var re;
  qs();
  const f = _i(), h = Ys(), m = oc(), g = C(!1), y = C(null), v = Nf(), x = !!v && d !== void 0, w = v && d !== void 0 ? v.isSelected(d) : a, k = n || (v && d !== void 0 ? !v.canToggle(d) : !1), N = () => {
    k || (v && d !== void 0 ? v.toggle(d) : t());
  }, M = Ho(N, k), { myIndex: D, highlighted: T, pointerMove: S, api: E } = cc({
    label: () => sc(o),
    activate: N,
    disabled: k,
    group: u,
    itemId: d
  }), { query: I } = _f(), P = I.trim() !== "" && D < 0, V = jf(), q = u == null ? void 0 : u.trim(), J = !!q && D >= 0 && (D === 0 || ((re = E == null ? void 0 : E.items[D - 1]) == null ? void 0 : re.group) !== q), G = q && v ? ((E == null ? void 0 : E.items) ?? []).filter((ue) => ue.group === q && ue.itemId).map((ue) => ue.itemId).filter((ue) => !v.isDisabled(ue)) : [], Q = v && G.length > 0 ? v.groupState(G) : "none", K = r === "danger" ? f.itemDanger : f.itemDefault;
  return /* @__PURE__ */ A(At, { children: [
    J && /* Sticky wrapper: visual only — header keeps its exact look/hover and
    the Radix Item stays its sibling (keyboard order untouched). */
    /* @__PURE__ */ p("div", { "data-sticky-header": !0, children: /* @__PURE__ */ p(
      "div",
      {
        "data-menu-group": q,
        role: "presentation",
        className: `ui-label shrink-0 select-none font-semibold uppercase tracking-wider ${v && G.length > 0 ? "" : "pointer-events-none"}`,
        style: m,
        children: v && G.length > 0 ? /* @__PURE__ */ A("span", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ p(
            "button",
            {
              type: "button",
              tabIndex: -1,
              "aria-label": `Select all ${q}`,
              onMouseDown: (ue) => ue.preventDefault(),
              onClick: () => v.toggleGroup(G),
              className: "flex shrink-0 cursor-pointer items-center justify-center rounded pointer-events-auto",
              children: /* @__PURE__ */ p(
                Mo,
                {
                  checked: Q === "all",
                  indeterminate: Q === "some",
                  indicator: v.indicator
                }
              )
            }
          ),
          /* @__PURE__ */ p("span", { className: "flex-1 truncate", children: q })
        ] }) : q
      }
    ) }),
    /* @__PURE__ */ A(
      kt.Item,
      {
        ref: y,
        id: V && D >= 0 ? `${V}-opt-${D}` : void 0,
        "data-ei": D >= 0 ? D : void 0,
        ...x ? { role: "menuitemcheckbox", "aria-checked": w } : {},
        style: { ...h, display: P ? "none" : void 0 },
        className: `w-full text-left rounded flex items-center gap-2 outline-none cursor-pointer select-none ${K} ${x ? "" : a ? "ui-item-selected" : ""} ${T ? "ui-item-highlighted" : ""} ${k ? "opacity-30 pointer-events-none" : ""} ${i}`,
        onSelect: (ue) => {
          if (g.current) {
            g.current = !1;
            return;
          }
          if (M.takeGhost()) {
            ue.preventDefault();
            return;
          }
          if (M.suppressSelect()) {
            (s || x) && ue.preventDefault();
            return;
          }
          if (x) {
            ue.preventDefault(), v && d !== void 0 && v.toggle(d);
            return;
          }
          s && ue.preventDefault(), t();
        },
        onClick: M.onClick,
        onPointerDown: M.onPointerDown,
        onPointerUp: M.onPointerUp,
        onPointerCancel: M.onPointerCancel,
        onPointerMove: S,
        onTouchStart: () => {
        },
        disabled: k,
        children: [
          x && /* @__PURE__ */ p(Mo, { checked: w, disabled: k, indicator: v.indicator }),
          e && /* @__PURE__ */ p("span", { className: `${f.icon} shrink-0`, children: e }),
          /* @__PURE__ */ p("span", { className: "flex-1 truncate", children: o }),
          c && /* @__PURE__ */ p("span", { className: "shrink-0 ml-1 flex items-center", children: c }),
          l && /* @__PURE__ */ p(
            "span",
            {
              className: `shrink-0 ml-1 p-0.5 rounded ${f.rightAction}`,
              title: l.title,
              onPointerDown: (ue) => {
                ue.stopPropagation(), ue.preventDefault(), g.current = !0, l.onClick();
              },
              onPointerUp: (ue) => ue.stopPropagation(),
              onClick: (ue) => {
                ue.stopPropagation(), ue.preventDefault();
              },
              children: l.icon
            }
          )
        ]
      }
    )
  ] });
}
function uc({ id: t, label: e, icon: n, width: r, side: i = "right", children: o, contentClassName: s, touchPresentation: a }) {
  const { chain: l, setChain: c, morph: u, keyboardOpened: d, setKeyboardOpened: f } = Hn(Us), h = l.includes(t), m = a ?? "replace", g = rt && m === "accordion", y = rt && m === "replace", v = l[l.length - 1] === t;
  qs();
  const x = Ff(), w = hr(), k = li();
  Hi((w == null ? void 0 : w.ownerDocument) ?? k);
  const N = C(null), M = C(null), D = C(null), T = C(null), S = C(0), E = C(0), I = C(null), P = C(null), [V, q] = oe(h), [J, G] = oe(!1), Q = !h && V;
  le(() => {
    h && q(!0);
  }, [h]), le(() => () => {
    P.current != null && window.clearTimeout(P.current), P.current = null;
  }, []);
  const K = () => c((_) => {
    const te = _.indexOf(t);
    return te >= 0 ? _.slice(0, te) : _;
  }), re = (_, te) => {
    var ht;
    const fe = (ht = N.current) == null ? void 0 : ht.ownerDocument;
    if (!fe) return;
    let ce = 0;
    const se = () => {
      fe.removeEventListener("click", ke, !0), fe.removeEventListener("pointerdown", it, !0), ce && window.clearTimeout(ce);
    }, ke = (We) => {
      if (Math.hypot(We.clientX - _, We.clientY - te) > 14) {
        se();
        return;
      }
      const H = We.target;
      if (H != null && H.closest('[role="menuitem"]')) {
        se();
        return;
      }
      We.preventDefault(), We.stopImmediatePropagation(), se();
    }, it = () => se();
    fe.addEventListener("click", ke, !0), fe.addEventListener("pointerdown", it, !0), ce = window.setTimeout(se, 600);
  }, ue = () => {
    if (y && Yr(u)) {
      const _ = M.current, te = T.current;
      if (_ && te && _.isConnected && te.isConnected) {
        const fe = _.getBoundingClientRect();
        delete te.dataset.submenuOpen, delete te.dataset.submenuInert, _.style.visibility = "hidden", Co(E, te, fe);
      }
    }
    K();
  }, xe = jo(), $ = Gs(), Le = C($);
  Le.current = $;
  const Ke = C(null);
  le(() => {
    var te;
    const _ = {
      label: e,
      activate: () => {
        f(t), c((fe) => fe.includes(t) ? fe : [...fe, t]);
      },
      submenu: !0
    };
    return Ke.current = _, (te = Le.current) == null ? void 0 : te.register(_);
  }, []);
  const Ce = $ && Ke.current ? $.items.indexOf(Ke.current) : -1, de = Ce >= 0 && Ce === $.highlightedIndex, he = ee(() => {
    const _ = N.current;
    if (!_) return null;
    const te = _.getBoundingClientRect();
    return { left: te.left, top: te.top, width: te.width, height: te.height };
  }, []), Ee = di({
    visible: h,
    /* Replace owns the transition (FLIP via playRectMorph on both edges);
       the generic scale/fade would fight it. Desktop side flyouts keep it. */
    morph: u && !y,
    anchor: he,
    onClosed: () => q(!1)
  }), Ie = C(() => {
  }), F = C(() => {
  }), U = C(() => {
  });
  Js(h && v, xe, Ie, {
    onCloseSub: () => {
      ue(), $ && Ce >= 0 && $.setHighlighted(Ce, "keyboard");
    }
  });
  const W = C(d);
  W.current = d, le(() => {
    h && (W.current === t ? (xe.setHighlighted(0, "keyboard"), requestAnimationFrame(() => {
      var _;
      return (_ = M.current) == null ? void 0 : _.focus();
    }), f(null)) : xe.setHighlighted(-1, "keyboard"));
  }, [h]), Qs(h, F), Xs(h, xe, Ie, M, !v, U), le(() => {
    if (!g || !h) return;
    const _ = N.current, te = (_ == null ? void 0 : _.closest("[data-submenu-panel]")) ?? (_ == null ? void 0 : _.closest('[role="menu"]'));
    if (te)
      return te.dataset.submenuOpen = "accordion", () => {
        delete te.dataset.submenuOpen;
      };
  }, [g, h]);
  const [ye, ve] = oe(null);
  at(() => {
    const _ = M.current;
    if (!_) return;
    const te = () => {
      const se = D.current;
      if (!se) {
        _.style.removeProperty("--ui-submenu-sticky-top");
        return;
      }
      const ke = getComputedStyle(se), it = (parseFloat(ke.top) || 0) + se.getBoundingClientRect().height + (parseFloat(ke.marginBottom) || 0);
      _.style.setProperty("--ui-submenu-sticky-top", `${Math.max(0, it)}px`);
    };
    te();
    const fe = D.current;
    if (!fe) return () => {
      _.style.removeProperty("--ui-submenu-sticky-top");
    };
    const ce = new ResizeObserver(te);
    return ce.observe(fe), () => {
      ce.disconnect(), _.style.removeProperty("--ui-submenu-sticky-top");
    };
  }, [h, ye, J]), le(() => {
    if (!h || !J) return;
    const _ = M.current;
    if (_)
      return Ks(_);
  }, [h, J, ye]), at(() => {
    if (!h || !rt || g) {
      ve(null);
      return;
    }
    const _ = N.current, te = _ == null ? void 0 : _.closest('[role="menu"]');
    if (!_ || !te) return;
    T.current = te;
    const fe = _.getBoundingClientRect(), ce = te.getBoundingClientRect(), se = parseInt(getComputedStyle(te).zIndex, 10) || 0;
    ve({
      presentation: "replace",
      sideOffset: ce.left - fe.right,
      alignOffset: ce.top - fe.top,
      width: ce.width,
      childZ: se + 2
    }), te.dataset.submenuOpen = "replace", M.current && Yr(u) && (M.current.style.visibility = "hidden");
    const ke = window.setTimeout(() => {
      te.isConnected && (te.dataset.submenuInert = "replace");
    }, 320);
    return () => {
      window.clearTimeout(ke), delete te.dataset.submenuOpen, delete te.dataset.submenuInert, T.current === te && (T.current = null);
    };
  }, [h, m]), at(() => {
    if (!h || !y || !ye || !J || !Yr(u)) return;
    const _ = M.current, te = T.current;
    if (!_ || !te) return;
    _.style.visibility = "hidden";
    let fe = 0, ce = 0;
    return fe = requestAnimationFrame(() => {
      ce = requestAnimationFrame(() => {
        if (!_.isConnected || !te.isConnected) return;
        const se = te.getBoundingClientRect();
        !se.width || !se.height || (_.style.visibility = "visible", Co(S, _, se));
      });
    }), () => {
      cancelAnimationFrame(fe), cancelAnimationFrame(ce);
    };
  }, [h, y, ye, J]), Et.useLayoutEffect(() => {
    var te;
    if (!h || xe.highlightedIndex < 0 || xe.pointerDriven) return;
    const _ = (te = M.current) == null ? void 0 : te.querySelector(`[data-ei="${xe.highlightedIndex}"]`);
    Zn(_, "nearest", M.current);
  }, [h, xe.highlightedIndex, xe.pointerDriven]);
  const ze = C(null), we = ee((_) => {
    var te;
    if (_) {
      _.addEventListener("keydown", Ie.current, { capture: !0 }), _.addEventListener("wheel", F.current, { passive: !1 });
      const fe = _.ownerDocument;
      ze.current = fe, fe.addEventListener("keydown", U.current, { capture: !0 });
    } else
      (te = ze.current) == null || te.removeEventListener("keydown", U.current, { capture: !0 }), ze.current = null;
    M.current = _, G(!!_), Ee(_);
  }, [Ee]), O = Nt(), be = { padding: `${ne(8, 12, O)}px ${ne(12, 16, O)}px`, fontSize: ne(12, 14, O) }, ae = `w-full text-left rounded flex items-center gap-2 outline-none cursor-pointer select-none justify-between ui-item${de ? " ui-item-highlighted" : ""}${Q ? " ui-sub-closing" : ""}`, $e = `ui-menu rounded-lg shadow-xl z-[210] p-1 flex flex-col select-none max-h-[min(85vh,calc(100dvh-16px))] overflow-y-auto min-w-0 scrollbar-custom ${r || "w-48"} ${s || ""}`;
  return /* @__PURE__ */ A(kt.Sub, { open: h || V, onOpenChange: (_) => c((te) => {
    if (!_) {
      const fe = te.indexOf(t);
      return fe >= 0 ? te.slice(0, fe) : te;
    }
    return te.includes(t) ? te : [...te, t];
  }), children: [
    /* @__PURE__ */ A(
      kt.SubTrigger,
      {
        ref: N,
        "data-ei": Ce >= 0 ? Ce : void 0,
        "data-submenu-header": rt ? "true" : void 0,
        style: be,
        className: ae,
        onTouchStart: () => {
        },
        onPointerMove: (_) => {
          const te = _o(_.nativeEvent);
          $ && Ce >= 0 && te && $.setHighlighted(Ce, "pointer"), te && _.defaultPrevented && _.pointerType !== "touch" && !h && !g && P.current == null && (P.current = window.setTimeout(() => {
            P.current = null, f(null), c((fe) => fe.includes(t) ? fe : [...fe, t]);
          }, 100));
        },
        onPointerLeave: () => {
          P.current != null && (window.clearTimeout(P.current), P.current = null);
        },
        onPointerDown: (_) => {
          _.pointerType === "pen" ? (_.preventDefault(), c((te) => h ? te.slice(0, te.indexOf(t)) : [...te, t])) : y && _.pointerType === "touch" && (I.current = { x: _.clientX, y: _.clientY });
        },
        onPointerUp: (_) => {
          if (!y || _.pointerType !== "touch") return;
          const te = I.current;
          I.current = null, !(!te || h) && (Math.hypot(_.clientX - te.x, _.clientY - te.y) > 8 || (f(null), re(_.clientX, _.clientY), c((fe) => fe.includes(t) ? fe : [...fe, t])));
        },
        onPointerCancel: () => {
          I.current = null;
        },
        onClick: (_) => {
          if (Wl(_.currentTarget, _)) {
            _.preventDefault();
            return;
          }
          !g || !h || (_.preventDefault(), _.stopPropagation(), ue());
        },
        children: [
          i === "left" && /* @__PURE__ */ p(Ti, { className: "w-3 h-3 ui-icon rotate-180 order-first" }),
          /* @__PURE__ */ A("span", { className: "flex items-center gap-2", children: [
            n && /* @__PURE__ */ p("span", { className: "ui-icon shrink-0", children: n }),
            e
          ] }),
          i === "right" && /* @__PURE__ */ p(Ti, { className: "w-3 h-3 ui-icon" })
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
        ref: we,
        ...x,
        onPointerMoveCapture: js,
        "data-submenu-content": !0,
        "data-submenu-presentation": ye == null ? void 0 : ye.presentation,
        className: $e,
        align: ye ? "start" : void 0,
        sideOffset: ye ? ye.sideOffset : 8,
        alignOffset: ye ? ye.alignOffset : -4,
        collisionPadding: 8,
        style: ye ? { width: ye.width, zIndex: ye.childZ } : void 0,
        onPointerLeave: xe.pointerLeave,
        onFocusOutside: (_) => {
          const te = _.target, fe = M.current;
          if (!te || !fe) return;
          const ce = te.closest('[role="menu"], [data-radix-menu-content], [data-radix-popper-content-wrapper]');
          if (!ce) return;
          if (fe.contains(te) || fe.contains(ce)) {
            _.preventDefault();
            return;
          }
          const se = ce.getAttribute("aria-labelledby"), ke = se ? te.ownerDocument.getElementById(se) : null;
          ke && fe.contains(ke) && _.preventDefault();
        },
        children: /* @__PURE__ */ A(ji.Provider, { value: xe, children: [
          ye && /* Back is a NORMAL menu item (same row height/padding as every
          other row), pinned above the scrolling list with the standard
          divider beneath it. It names the immediate parent. */
          /* @__PURE__ */ p(
            "div",
            {
              ref: D,
              "data-submenu-back": !0,
              className: "sticky -top-1 z-10 -mx-1 -mt-1 mb-1 shrink-0 border-b border-[color:var(--ui-sep)] bg-[var(--ui-menu-bg)]",
              children: /* @__PURE__ */ p(
                _r,
                {
                  keepOpen: !0,
                  onClick: ue,
                  icon: /* @__PURE__ */ p(El, { className: "h-3.5 w-3.5 shrink-0" }),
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
const zr = 8, vb = ({ open: t, x: e, y: n, onClose: r, children: i, containerRef: o, label: s = "Context menu", theme: a, morph: l = !0 }) => {
  const c = Zt(), u = a ? { theme: a, attrs: { "data-theme": a } } : c ? Ul(void 0, c) : { theme: "light", attrs: { "data-theme": "light" } }, { theme: d } = u, f = Nt(), h = ne(12, 14, f), m = C(null), g = Bi(), [y, v] = oe(!1), [x, w] = oe([]), [k, N] = oe(null), M = jo();
  Hi((g == null ? void 0 : g.document) ?? null, t ? { x: e, y: n } : null), le(() => {
    if (t)
      return M.setHighlighted(-1, "keyboard"), Vl(r);
  }, [t, r]);
  const D = C({ left: e, top: n });
  t && (D.current = { left: e, top: n });
  const T = ee(() => ({ left: D.current.left, top: D.current.top, width: 0, height: 0 }), []), S = di({
    visible: !0,
    morph: l,
    anchor: T,
    cloneOnUnmount: !0
  }), E = C(() => {
  }), I = C(() => {
  }), P = C(() => {
  });
  Js(t, M, E), at(() => {
    if (!t || M.highlightedIndex < 0 || M.pointerDriven) return;
    const Q = m.current;
    Zn(
      Q == null ? void 0 : Q.querySelector(`[data-ei="${M.highlightedIndex}"]`),
      "nearest",
      Q
    );
  }, [t, M.highlightedIndex, M.pointerDriven]), Qs(t, I), Xs(t, M, E, m, x.length > 0, P);
  const V = C(null), q = ee((Q) => {
    var K;
    if (Q) {
      Q.addEventListener("keydown", E.current, { capture: !0 }), Q.addEventListener("wheel", I.current, { passive: !1 });
      const re = Q.ownerDocument;
      V.current = re, re.addEventListener("keydown", P.current, { capture: !0 });
    } else
      (K = V.current) == null || K.removeEventListener("keydown", P.current, { capture: !0 }), V.current = null;
    m.current = Q, v(!!Q), S(Q);
  }, [S]), [J, G] = oe(null);
  return at(() => {
    var F;
    if (!t || !y || !m.current) return;
    const Q = m.current, K = Q.offsetWidth, re = Q.offsetHeight, ue = g ?? null, $ = (ue ? Tr(ue) : { usable: { x: 0, y: 0, width: 0, height: 0 } }).usable, Le = (F = o == null ? void 0 : o.current) == null ? void 0 : F.getBoundingClientRect(), Ke = Le ? Math.min(Le.right, $.x + $.width) : $.x + $.width, Ce = Le ? Math.min(Le.bottom, $.y + $.height) : $.y + $.height, de = Le ? Math.max(Le.left, $.x) : $.x, he = Le ? Math.max(Le.top, $.y) : $.y;
    let Ee = Math.max(he + zr, D.current.top), Ie = Math.max(de + zr, D.current.left);
    Ie + K > Ke && (Ie = Math.max(de + zr, Ke - K - zr)), Ee + re > Ce && (Ee = Math.max(he + zr, Ce - re - zr)), G({ left: Ie, top: Ee });
  }, [t, y, e, n, o]), t ? /* @__PURE__ */ A(kt.Root, { open: t, onOpenChange: (Q) => {
    Q || r();
  }, modal: !1, children: [
    /* @__PURE__ */ p(kt.Trigger, { asChild: !0, children: /* @__PURE__ */ p("span", { style: { position: "fixed", inset: 0 }, "aria-hidden": "true" }) }),
    /* @__PURE__ */ p(kt.Portal, { children: /* @__PURE__ */ p(Ws.Provider, { value: d, children: /* @__PURE__ */ p(Vs.Provider, { value: u.attrs, children: /* @__PURE__ */ p(Us.Provider, { value: { chain: x, setChain: w, morph: l, keyboardOpened: k, setKeyboardOpened: N }, children: /* @__PURE__ */ p(ji.Provider, { value: M, children: /* @__PURE__ */ p(
      kt.Content,
      {
        ref: q,
        onPointerMoveCapture: js,
        ...u.attrs,
        "aria-label": s,
        "aria-labelledby": void 0,
        "data-ui-fixed": !0,
        className: "fixed ui-menu rounded-lg shadow-xl p-1 z-[9999] min-w-[180px] max-h-[85vh] overflow-y-auto scrollbar-custom",
        style: {
          fontSize: h,
          left: (J == null ? void 0 : J.left) ?? D.current.left,
          top: (J == null ? void 0 : J.top) ?? D.current.top,
          touchAction: "manipulation"
        },
        onPointerLeave: M.pointerLeave,
        children: i
      }
    ) }) }) }) }) })
  ] }) : null;
}, bb = ({ onClick: t, variant: e = "default", icon: n, disabled: r = !1, selected: i = !1, trailing: o, children: s }) => {
  const a = Nt(), l = { padding: `${ne(8, 12, a)}px ${ne(12, 16, a)}px`, fontSize: ne(12, 14, a) }, c = Gs(), u = C(c);
  u.current = c;
  const d = C(null), f = ql();
  le(() => {
    var y;
    const g = { label: sc(s), activate: () => {
      r || t();
    } };
    return d.current = g, (y = u.current) == null ? void 0 : y.register(g);
  }, []);
  const h = c && d.current ? c.items.indexOf(d.current) : -1, m = !r && h >= 0 && h === c.highlightedIndex;
  return /* @__PURE__ */ A(
    kt.Item,
    {
      "data-ei": h >= 0 ? h : void 0,
      onClick: (g) => {
        if (!r) {
          if (f.takeGhost()) {
            g.preventDefault();
            return;
          }
          t();
        }
      },
      onPointerMove: (g) => {
        !r && c && h >= 0 && _o(g.nativeEvent) && c.setHighlighted(h, "pointer");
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
}, xb = () => /* @__PURE__ */ p(kt.Separator, { className: "ui-sep my-1" }), wb = (t) => /* @__PURE__ */ p(uc, { ...t, width: t.width || "min-w-[180px]!", contentClassName: "z-[10000]" }), yt = 8, dc = "[data-modal-stack]", vo = 0.94;
function Ia({
  iconSize: t,
  boxSize: e,
  marginY: n,
  marginRight: r
}) {
  return /* @__PURE__ */ p(
    yr.Close,
    {
      "data-modal-close": !0,
      "aria-label": "Close",
      title: "Close",
      style: { width: e, height: e, marginTop: n, marginBottom: n, marginRight: r },
      className: "cursor-pointer inline-flex items-center justify-center shrink-0 rounded-md text-[color:var(--ui-modal-muted)] hover:text-[color:var(--ui-modal-title)] transition-colors",
      children: /* @__PURE__ */ p(Rr, { "aria-hidden": "true", style: { width: t, height: t } })
    }
  );
}
function Or() {
  return typeof window < "u" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
function rr(t) {
  if (!t) return { top: 0, height: 0, bottom: 0 };
  const e = t.visualViewport, n = e ? e.offsetTop : 0, r = e ? e.height : t.innerHeight;
  return { top: n, height: r, bottom: n + r };
}
function Yf(t, e, n) {
  const r = ++t.current;
  e.style.transition = "none", e.style.transformOrigin = "center", e.style.transform = `scale(${vo})`, e.getBoundingClientRect(), requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      t.current === r && (e.style.transition = `transform ${ln}ms ${dr}`, e.style.transform = "none", window.setTimeout(() => {
        t.current === r && (e.style.transition = "", e.style.transform = "", e.style.transformOrigin = "", n());
      }, ln + 60));
    });
  });
}
function $a(t, e, n) {
  const r = ++t.current, i = e.getBoundingClientRect(), o = 1 - vo, s = { left: i.left + i.width * o / 2, top: i.top + i.height * o / 2, width: i.width * vo, height: i.height * vo };
  e.style.transition = `transform ${ln}ms ${dr}, opacity 170ms ease`, e.style.transformOrigin = "0 0", e.style.transform = Fl(i, s), e.style.opacity = "0", window.setTimeout(() => {
    t.current === r && (e.style.visibility = "hidden", n(), requestAnimationFrame(() => {
      t.current !== r || e.isConnected || (e.style.transition = "", e.style.transform = "", e.style.transformOrigin = "", e.style.opacity = "", e.style.visibility = "");
    }));
  }, ln + 60);
}
function es(t) {
  const e = t.parentNode;
  return e ? Array.from(e.children).filter((n) => wn(n) && n !== t && n.matches(dc) && (n.compareDocumentPosition(t) & Node.DOCUMENT_POSITION_FOLLOWING) !== 0).filter((n) => n.getAttribute("data-state") === "open") : [];
}
function ro(t) {
  const e = t.parentNode;
  return e ? Array.from(e.children).filter((n) => wn(n) && n !== t && n.matches(dc) && (n.compareDocumentPosition(t) & Node.DOCUMENT_POSITION_PRECEDING) !== 0).filter((n) => n.getAttribute("data-state") === "open") : [];
}
function To({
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
  closable: d = !0,
  dismissOnBackdrop: f = !0,
  theme: h,
  surface: m,
  accent: g
}) {
  const y = Zt(), v = Fs(
    { mode: h, accent: g, surface: m, context: "surface" },
    y
  ), x = v.mode, w = v.surface, k = v.accent, N = C(null), M = C(null), D = C(null), T = Nt(), S = ne(20, 24, T), E = ne(10, 12, T), I = ne(12, 14, T), P = ne(14, 16, T), V = ne(20, 24, T), q = ne(20, 24, T), J = ne(20, 24, T), G = ne(14, 16, T), Q = ne(16, 20, T), K = ne(36, 44, T), re = -(K - Math.round(I * 1.42)) / 2, ue = -(K - Math.round(P * 1.42)) / 2, xe = -(K - G) / 2, $ = -(K - Q) / 2, Le = ne(10, 12, T), Ke = ne(12, 14, T), Ce = ne(8, 10, T), de = ne(4, 6, T), he = { padding: `${E}px ${S}px` }, Ee = { fontSize: I }, Ie = { padding: `${q}px ${V}px 16px ${V}px` }, F = { fontSize: P }, U = { padding: `0 ${V}px 16px` }, W = { padding: `${J}px ${V}px` }, ye = { fontSize: Le, padding: `${de}px ${Ce}px` }, [ve, ze] = oe(!1), we = C(null), O = ee((z) => {
    N.current = z, z && (we.current = z), ze(z !== null);
  }, []), be = hr(), ae = Bi(), $e = C(ae);
  $e.current = ae;
  const _ = C(null), te = C(!1), [fe, ce] = oe(null), se = C(null), ke = C(!1), it = C(!1), ht = C(0), We = C({ w: 0, h: 0 }), H = C(!1), [pe, je] = oe(!1), [Fe, He] = oe(!1), Gt = C(0), wt = C(!1), [rn, Pt] = oe(!1), Lt = C(l);
  Lt.current = l;
  const nt = C(!1), Kt = C(!1), Ze = () => {
    Kt.current = !0, je(!0);
  }, Ot = () => {
    Kt.current = !1, je(!1);
  };
  le(() => {
    t || (ce(null), H.current = !1, ke.current = !1, He(!1));
  }, [t]), at(() => {
    if (t && !te.current) {
      const z = $e.current ?? (typeof window < "u" ? window : null), Se = (z == null ? void 0 : z.document) ?? (typeof document < "u" ? document : null);
      Se && (we.current = null, _.current = Gd(Se, N.current));
    }
    te.current = t;
  }, [t]);
  const kn = ee((z) => {
    z.preventDefault();
    const Se = _.current;
    if (!Se) return;
    const Ae = we.current;
    Ae && (Ae.isConnected || (_.current = null, Jd(Se, Ae)));
  }, []);
  at(() => {
    if (!t || H.current || !ve || !N.current) return;
    H.current = !0;
    const z = N.current.getBoundingClientRect(), Se = $e.current ?? null, Ae = (Se == null ? void 0 : Se.innerWidth) ?? 0, Ne = rr(Se);
    ce({
      left: Math.max(yt, Math.min((Ae - z.width) / 2, Ae - z.width - yt)),
      top: Math.max(Ne.top + yt, Math.min(Ne.top + (Ne.height - z.height) / 2, Ne.bottom - z.height - yt))
    });
  }, [t, ve]), at(() => {
    if (!t || !ve || !l || Or() || !N.current) return;
    const z = N.current, Se = es(z), Ae = Se[Se.length - 1];
    Ze(), Ae ? Co(Gt, z, Ae.getBoundingClientRect(), Ot) : Yf(Gt, z, Ot);
  }, [t, ve]);
  const pt = ee(() => {
    if (!d || wt.current) return;
    const z = N.current, Se = !!z && es(z).length > 0;
    if (!z || !l || Or() || Se) {
      e();
      return;
    }
    wt.current = !0, Pt(!0), nt.current = !0, Ze(), $a(Gt, z, () => {
      wt.current = !1, Pt(!1), Ot(), e();
    });
  }, [l, e, d]), Jt = ee(() => {
    const z = N.current;
    if (!z || nt.current || !Lt.current || Or() || es(z).length > 0) return;
    const Se = z.ownerDocument, Ae = z.cloneNode(!0);
    Ae.removeAttribute("data-modal-stack"), Ae.removeAttribute("data-state"), Ae.removeAttribute("role"), Ae.removeAttribute("data-aria-hidden"), Ae.removeAttribute("tabindex"), Ae.setAttribute("aria-hidden", "true"), Ae.style.pointerEvents = "none", Se.body.appendChild(Ae), $a({ current: 0 }, Ae, () => {
      Ae.isConnected && Ae.remove();
    });
  }, []);
  at(() => () => Jt(), [Jt]);
  const Xt = C(t);
  at(() => {
    const z = Xt.current;
    Xt.current = t, z && !t && Jt();
  }, [t, ve, Jt]), le(() => {
    if (!t || !ve || !l || !N.current) return;
    const z = N.current, Se = z.parentNode;
    if (!Se) return;
    let Ae = 0, Ne = null, Ue = !1;
    const lt = () => {
      Ae = 0;
      const Je = ro(z);
      if (Je.length > 0)
        z.style.opacity = "", z.style.pointerEvents = "", Ne = Je[Je.length - 1].getBoundingClientRect(), Ue = !0, Ae = requestAnimationFrame(lt);
      else if (Ue) {
        Ue = !1, Ne && !Or() && (Ze(), Co(Gt, z, Ne, Ot)), Ne = null;
        const Xe = $e.current ?? null;
        Xe == null || Xe.setTimeout(() => {
          !z || !z.isConnected || getComputedStyle(z).opacity !== "1" && (z.style.opacity = "1", z.style.pointerEvents = "");
        }, 240);
      }
    }, ft = new MutationObserver(() => {
      !Ae && ro(z).length > 0 && (Ae = requestAnimationFrame(lt));
    });
    return ft.observe(Se, { childList: !0 }), () => {
      ft.disconnect(), Ae && cancelAnimationFrame(Ae);
    };
  }, [t, ve]), le(() => {
    if (!ve || !l || Or() || !N.current) return;
    const z = N.current;
    let Se = Math.round(z.getBoundingClientRect().height), Ae = !1;
    const Ne = new ResizeObserver(() => {
      if (!z.isConnected) return;
      const Ue = Math.round(z.getBoundingClientRect().height);
      if (!Ae) {
        Ae = !0, Se = Ue;
        return;
      }
      if (Math.abs(Ue - Se) < 1) return;
      if (se.current || wt.current || ro(z).length > 0) {
        Se = Ue;
        return;
      }
      if (Kt.current) return;
      const lt = Se;
      Se = Ue, Ze();
      const ft = z.getBoundingClientRect(), Je = rr($e.current ?? null), Xe = !ke.current && !it.current, It = Xe ? Je.top + (Je.height - lt) / 2 : ft.top, B = Xe ? Je.top + (Je.height - Ue) / 2 : ft.top;
      z.style.transition = "none", z.style.height = `${lt}px`, Xe && (z.style.top = `${It}px`), M.current && (M.current.style.overflow = "hidden"), z.getBoundingClientRect(), requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          z.style.height === `${lt}px` && (z.style.transition = `height ${ln}ms ${dr}${Xe ? `, top ${ln}ms ${dr}` : ""}`, z.style.height = `${Ue}px`, Xe && (z.style.top = `${B}px`), window.setTimeout(() => {
            z.style.height === `${Ue}px` && (z.style.transition = "", z.style.height = "", M.current && (M.current.style.overflow = ""), Xe && ce({ left: ft.left, top: B }), Ot());
          }, ln + 60));
        });
      });
    });
    return Ne.observe(z), () => Ne.disconnect();
  }, [ve]), le(() => {
    if (!ve || !N.current || l && !Or()) return;
    const z = N.current, Se = new ResizeObserver(() => {
      if (!z.isConnected || se.current || wt.current || it.current || ro(z).length > 0) return;
      const Ae = $e.current ?? null, Ne = rr(Ae), Ue = (Ae == null ? void 0 : Ae.innerWidth) ?? 0, lt = z.getBoundingClientRect(), ft = Math.max(Ne.top + yt, Math.min(lt.top, Ne.bottom - lt.height - yt)), Je = Math.max(yt, Math.min(lt.left, Ue - lt.width - yt));
      (Math.abs(ft - lt.top) > 0.5 || Math.abs(Je - lt.left) > 0.5) && ce({ left: Je, top: ft });
    });
    return Se.observe(z), () => Se.disconnect();
  }, [ve, l]);
  const j = ee(() => {
    const z = N.current;
    if (!z) return null;
    const Se = z.getBoundingClientRect();
    return { left: Se.left, top: Se.top, width: Se.width, height: Se.height };
  }, []), Y = ee((z, Se) => {
    const Ae = $e.current ?? null, Ne = (Ae == null ? void 0 : Ae.innerWidth) ?? 0, Ue = rr(Ae), lt = j(), ft = lt ? lt.width : Math.min(Ne - yt * 2, 576), Je = lt ? lt.height : Math.min(Ue.height - yt * 2, 400);
    return {
      left: Math.max(yt, Math.min(z, Ne - ft - yt)),
      top: Math.max(Ue.top + yt, Math.min(Se, Ue.bottom - Je - yt))
    };
  }, [j]);
  le(() => {
    if (!t) return;
    const z = $e.current ?? null, Se = (z == null ? void 0 : z.visualViewport) ?? null;
    if (!z || !Se) return;
    const Ae = 120;
    it.current = !1, We.current = { w: z.innerWidth, h: z.innerHeight };
    let Ne = 0;
    const Ue = () => {
      if (wt.current || se.current) return;
      const ft = (z == null ? void 0 : z.innerHeight) ?? 0, Je = (z == null ? void 0 : z.innerWidth) ?? 0, It = rr(z).height < ft - Ae, B = ft < We.current.h - Ae && Je === We.current.w;
      It || B ? (it.current = !0, ht.current && (clearTimeout(ht.current), ht.current = 0)) : ht.current || (ht.current = (z == null ? void 0 : z.setTimeout(() => {
        it.current = !1, ht.current = 0, He(!1);
      }, 600)) ?? 0), He(it.current), !Ne && (Ne = requestAnimationFrame(() => {
        var Ve;
        Ne = 0;
        const Re = N.current;
        if (!Re) return;
        const Be = rr($e.current ?? null), ot = Re.getBoundingClientRect(), Qe = ((Ve = $e.current) == null ? void 0 : Ve.innerWidth) ?? 0, tt = (z == null ? void 0 : z.innerHeight) ?? 0, Ht = Be.height < tt - Ae || tt < We.current.h - Ae && (z == null ? void 0 : z.innerWidth) === We.current.w;
        We.current = { w: (z == null ? void 0 : z.innerWidth) ?? 0, h: tt };
        const vt = ot.top >= Be.top + yt && ot.bottom <= Be.bottom - yt, tn = () => {
          ce({
            left: Math.max(yt, Math.min((Qe - ot.width) / 2, Qe - ot.width - yt)),
            top: Math.max(Be.top + yt, Math.min(Be.top + (Be.height - ot.height) / 2, Be.bottom - ot.height - yt))
          });
        };
        if (Ht && !rt) {
          if (ke.current) {
            vt || ce(Y(ot.left, ot.top));
            return;
          }
          if (vt) return;
          tn();
          return;
        }
        if (!it.current) {
          if (ke.current) {
            vt || ce(Y(ot.left, ot.top));
            return;
          }
          vt || tn();
        }
      }));
    };
    Se.addEventListener("resize", Ue), Se.addEventListener("scroll", Ue);
    const lt = () => {
      wt.current || se.current || Ne || (Ne = requestAnimationFrame(() => {
        Ne = 0;
        const ft = N.current;
        if (!ft) return;
        const Je = $e.current ?? null, Xe = rr(Je), It = (Je == null ? void 0 : Je.innerWidth) ?? 0, B = ft.getBoundingClientRect();
        if (ke.current) {
          ce(Y(B.left, B.top));
          return;
        }
        ce({
          left: Math.max(yt, Math.min((It - B.width) / 2, It - B.width - yt)),
          top: Math.max(Xe.top + yt, Math.min(Xe.top + (Xe.height - B.height) / 2, Xe.bottom - B.height - yt))
        });
      }));
    };
    return z.addEventListener("orientationchange", lt), () => {
      Se.removeEventListener("resize", Ue), Se.removeEventListener("scroll", Ue), z.removeEventListener("orientationchange", lt), Ne && cancelAnimationFrame(Ne), ht.current && clearTimeout(ht.current);
    };
  }, [t, Y]);
  const Me = ee((z) => {
    if (z.target.closest("button")) return;
    ke.current = !0;
    const Se = j();
    Se && (ce(Y(Se.left, Se.top)), se.current = { startX: z.clientX, startY: z.clientY, posX: Se.left, posY: Se.top }, z.target.setPointerCapture(z.pointerId));
  }, [j, Y]), et = ee((z) => {
    const Se = se.current;
    Se && (z.preventDefault(), ce(Y(Se.posX + z.clientX - Se.startX, Se.posY + z.clientY - Se.startY)));
  }, [Y]), dt = ee(() => {
    se.current = null;
  }, []), Ct = se.current !== null, Ye = ee(() => {
    ke.current = !1;
    const z = $e.current ?? null, Se = rr(z), Ae = (z == null ? void 0 : z.innerWidth) ?? 0, Ne = N.current, Ue = Ne ? Ne.getBoundingClientRect() : { width: 0, height: 0 };
    ce({
      left: Math.max(yt, Math.min((Ae - Ue.width) / 2, Ae - Ue.width - yt)),
      top: Math.max(Se.top + yt, Math.min(Se.top + (Se.height - Ue.height) / 2, Se.bottom - Ue.height - yt))
    });
  }, []), qe = C(0), mt = ee(() => {
    const z = Date.now();
    z - qe.current < 300 ? (qe.current = 0, Ye()) : qe.current = z;
  }, [Ye]), zt = fe !== null, en = zt ? "" : "left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2", qt = `${i ? `${i} w-full` : "max-w-xl w-full"}`, [gt, Qt] = oe(null);
  le(() => {
    if (!t || u !== "visible-if-needed") {
      Qt(null);
      return;
    }
    const z = $e.current ?? null;
    if (z)
      return _l(z, (Se) => {
        Qt((Ae) => {
          const Ne = Math.max(0, Math.floor(Se.usable.height - yt * 2));
          return Ae === Ne ? Ae : Ne;
        });
      });
  }, [t, u]);
  const On = u === "visible-if-needed", Pn = On ? gt ?? (() => {
    const z = $e.current ?? null;
    return z ? Math.max(0, Math.floor(Tr(z).usable.height - yt * 2)) : 0;
  })() : null, Wn = {
    ...zt ? { left: fe.left, top: fe.top } : {},
    width: `min(100%, calc(100dvw - ${yt * 2}px))`,
    /* Keyboard up: legacy modals drop the max-height clamp and keep natural
       size; fit opt-ins cap to the visible usable frame. */
    ...On ? { maxHeight: `${Pn}px`, overflowY: "auto" } : Fe ? {} : { maxHeight: `calc(100dvh - ${yt * 2}px)` }
  }, gn = ee((z) => {
    if (z.key !== "Enter" || z.shiftKey || z.metaKey || z.ctrlKey || z.altKey) return;
    const Se = z.target, Ae = D.current;
    if (!(!!Se.closest("[data-modal-close]") || !!Ae && Ae.contains(Se) && !!Se.closest('button, a, [role="button"]')) && Se.closest('input, textarea, select, button, a, [contenteditable], [role="button"], [role="menuitem"], [role="option"], [role="radio"], [role="checkbox"]') || document.querySelector('[data-radix-menu-content][data-state="open"], [data-radix-popper-content-wrapper][data-state="open"]') || !Ae) return;
    const Ue = Array.from(Ae.querySelectorAll("button[data-modal-confirm]")), lt = Ue.length > 0 ? Ue : Array.from(Ae.querySelectorAll("button")), ft = lt[lt.length - 1];
    !ft || ft.disabled || (z.preventDefault(), ft.click());
  }, []);
  return /* @__PURE__ */ p(Bs, { theme: v, children: /* @__PURE__ */ p(yr.Root, { open: t, onOpenChange: (z) => {
    z || pt();
  }, children: /* @__PURE__ */ A(yr.Portal, { container: be ?? void 0, children: [
    /* @__PURE__ */ p(
      yr.Overlay,
      {
        className: `ui-modal-overlay fixed inset-0 z-[9999]${rn ? " ui-modal-overlay-closing" : ""}`,
        style: { touchAction: "manipulation" },
        onTouchEnd: (z) => {
          document.querySelector('[data-radix-menu-content][data-state="open"], [data-radix-popper-content-wrapper][data-state="open"]') || (z.preventDefault(), f && pt());
        }
      }
    ),
    /* @__PURE__ */ A(
      yr.Content,
      {
        ref: O,
        "aria-modal": "true",
        onCloseAutoFocus: kn,
        onKeyDown: gn,
        onInteractOutside: (z) => {
          f || z.preventDefault();
        },
        "data-modal-stack": !0,
        "data-fit": On ? "visible-if-needed" : void 0,
        "data-mode": x,
        "data-accent": k,
        "data-surface": w,
        className: `ui-modal fixed z-[10000] bg-[var(--ui-modal-bg)] border border-[color:var(--ui-modal-border)] rounded-lg shadow-xl overflow-hidden flex flex-col focus:outline-none ${en} ${qt}`,
        style: { touchAction: "manipulation", colorScheme: x, ...Object.keys(Wn).length > 0 ? Wn : {} },
        children: [
          c ? /* @__PURE__ */ A(
            "div",
            {
              style: Ie,
              className: `flex items-center justify-between ${Ct ? "cursor-grabbing" : "cursor-grab"}`,
              "data-testid": "modal-header",
              onPointerDown: (z) => {
                pe || Me(z);
              },
              onPointerMove: et,
              onPointerUp: dt,
              onClick: mt,
              children: [
                /* @__PURE__ */ p(yr.Title, { style: F, className: "font-bold text-[color:var(--ui-modal-title)] truncate", children: n }),
                d && /* @__PURE__ */ p(
                  Ia,
                  {
                    iconSize: Q,
                    boxSize: K,
                    marginY: ue,
                    marginRight: $
                  }
                )
              ]
            }
          ) : /* @__PURE__ */ A(
            "div",
            {
              style: he,
              className: `ui-modal-header flex items-center justify-between border-b border-[color:var(--ui-modal-header-border)] shrink-0 bg-[var(--ui-modal-header-bg)] ${Ct ? "cursor-grabbing" : "cursor-grab"}`,
              "data-testid": "modal-header",
              onPointerDown: (z) => {
                pe || Me(z);
              },
              onPointerMove: et,
              onPointerUp: dt,
              onClick: mt,
              children: [
                /* @__PURE__ */ A("div", { className: "flex items-center gap-2 min-w-0", children: [
                  r && /* @__PURE__ */ p("span", { className: "text-[color:var(--ui-modal-icon)] shrink-0", children: r }),
                  /* @__PURE__ */ p(yr.Title, { style: Ee, className: "font-bold text-[color:var(--ui-modal-title)] truncate", children: n })
                ] }),
                /* @__PURE__ */ A("div", { className: "flex items-center gap-2", children: [
                  a && /* @__PURE__ */ A("button", { onClick: a, style: ye, className: "cursor-pointer flex items-center gap-1 text-[color:var(--ui-modal-muted)] hover:text-[color:var(--ui-modal-muted-hover)] transition-colors bg-[var(--ui-modal-control-bg)] hover:bg-[var(--ui-modal-control-hover-bg)] rounded shrink-0", children: [
                    /* @__PURE__ */ p(Zr, { style: { width: Ke, height: Ke } }),
                    "Reset"
                  ] }),
                  d && /* @__PURE__ */ p(
                    Ia,
                    {
                      iconSize: G,
                      boxSize: K,
                      marginY: re,
                      marginRight: xe
                    }
                  )
                ] })
              ]
            }
          ),
          /* @__PURE__ */ p("div", { ref: M, "data-testid": "modal-body", style: c ? U : void 0, className: "overflow-y-auto flex-1 min-h-0 bg-[var(--ui-modal-body-bg)] text-[color:var(--ui-modal-body-text)]", children: s }),
          o && /* @__PURE__ */ p("div", { ref: D, style: c ? W : void 0, className: c ? "" : "shrink-0", children: c ? /* @__PURE__ */ p("div", { className: "flex items-center justify-end gap-2", children: o }) : o })
        ]
      }
    )
  ] }) }) });
}
function ys({ children: t }) {
  const e = Nt(), n = ne(20, 24, e), r = ne(8, 12, e);
  return /* @__PURE__ */ p("div", { className: "flex items-center justify-end gap-3 border-t border-[color:var(--ui-modal-border)] bg-[var(--ui-modal-footer-bg)]", style: { padding: `${r}px ${n}px` }, children: t });
}
const Uf = "inline-flex items-center gap-2 rounded-lg text-xs transition cursor-pointer select-none whitespace-nowrap active:shadow-[inset_0_0_0_2px_var(--ui-panel-bg)]", Gf = {
  zinc: "bg-[var(--ui-btn-solid-bg)] text-[color:var(--ui-btn-solid-text)] font-semibold border border-[color:var(--ui-btn-solid-border)] hover:bg-[var(--ui-btn-solid-hover-bg)] hover:border-[color:var(--ui-btn-solid-hover-border)] disabled:opacity-40 disabled:cursor-not-allowed",
  accent: "bg-[var(--ui-accent-solid)] text-[color:var(--ui-accent-action-text)] font-semibold border border-transparent hover:bg-[var(--ui-accent-solid-hover)] disabled:opacity-40 disabled:cursor-not-allowed",
  danger: "bg-[var(--ui-danger-solid)] text-white font-semibold border border-[color:var(--ui-danger-solid)] hover:bg-[var(--ui-danger-solid-hover)] disabled:opacity-40 disabled:cursor-not-allowed"
}, Jf = {
  /* Transparent border on every variant — auto-height buttons add the border
     to their height, so the bordered hero would otherwise be 2px taller. */
  ghost: "border border-transparent text-[color:var(--ui-text-muted)] font-medium hover:bg-[var(--ui-footer-ghost-hover-bg)] hover:text-[color:var(--ui-text-strong)] disabled:opacity-50",
  danger: "border border-transparent text-[color:var(--ui-danger-text)] font-medium hover:bg-[var(--ui-danger-hover-bg)] hover:text-[color:var(--ui-danger-hover-text)] disabled:opacity-50",
  "danger-solid": "border border-transparent bg-[var(--ui-danger-solid)] text-white font-semibold hover:bg-[var(--ui-danger-solid-hover)] disabled:opacity-40 disabled:cursor-not-allowed"
};
function sr({
  variant: t = "hero",
  tone: e = "zinc",
  className: n = "",
  type: r = "button",
  ...i
}) {
  const o = cr({ px: 24, py: 8, fs: 12 }, { px: 28, py: 10, fs: 14 });
  return /* @__PURE__ */ p(
    "button",
    {
      type: r,
      style: o,
      className: `${Uf} ${t === "hero" ? Gf[e] : Jf[t]} ${n}`,
      ...i
    }
  );
}
function Xn(t = "md") {
  const e = rt && Ll() > 0;
  return t === "sm" ? `${e ? "px-3 py-2 text-sm" : "px-2 py-1.5 text-xs"} ui-input ui-touch-editable` : `${e ? "px-4 py-3 text-sm" : "px-3 py-1.5 text-xs"} ui-input ui-touch-editable`;
}
const Xf = "max(16px, 1rem)";
function fc(t = "md") {
  const e = t === "sm" ? cr({ px: 8, py: 6, fs: 12 }, { px: 12, py: 8, fs: 14 }) : cr({ px: 10, py: 5, fs: 12 }, { px: 14, py: 9, fs: 14 });
  return rt ? { ...e, fontSize: Xf } : e;
}
const hc = _n(null);
function kb() {
  const t = Hn(hc);
  if (!t) throw new Error("useDialog must be used within DialogProvider");
  return t;
}
function Sb({ children: t, theme: e, accent: n, surface: r }) {
  const [i, o] = oe(null), [s, a] = oe(!1), l = C(null), c = Nt(), u = ne(16, 20, c), d = ne(12, 14, c), f = fc(), h = C(i);
  h.current = i;
  const m = ee(() => {
    const N = h.current;
    N && (N.kind === "confirm" ? N.resolve(!1) : N.kind === "prompt" ? N.resolve(null) : N.resolve());
  }, []), g = ee((N) => {
    if (N.suppressKey) {
      const M = localStorage.getItem(N.suppressKey);
      if (M && Date.now() < parseInt(M, 10))
        return Promise.resolve(!0);
    }
    return new Promise((M) => {
      m(), a(!1), o({ kind: "confirm", options: N, resolve: M });
    });
  }, [m]), y = ee((N) => new Promise((M) => {
    m(), o({ kind: "prompt", options: N, resolve: M });
  }), [m]), v = ee((N) => new Promise((M) => {
    m(), o({ kind: "alert", options: N, resolve: M });
  }), [m]);
  le(() => {
    if (i) {
      const N = setTimeout(() => {
        var M;
        return (M = l.current) == null ? void 0 : M.focus();
      }, 50);
      return () => clearTimeout(N);
    }
  }, [i]);
  const x = ee(() => {
    var N, M;
    if (i) {
      if (i.kind === "confirm") {
        const D = i.options;
        D.suppressKey && s && localStorage.setItem(D.suppressKey, String(Date.now() + 864e5)), i.resolve(!0);
      } else i.kind === "prompt" ? i.resolve(((M = (N = l.current) == null ? void 0 : N.value) == null ? void 0 : M.trim()) || null) : i.resolve();
      o(null);
    }
  }, [i, s]), w = i !== null;
  le(() => {
    if (!w) return;
    const N = (M) => {
      M.key !== "Enter" || M.shiftKey || M.metaKey || M.ctrlKey || M.altKey || (M.preventDefault(), M.stopImmediatePropagation(), !cn(M) && x());
    };
    return document.addEventListener("keydown", N, !0), () => document.removeEventListener("keydown", N, !0);
  }, [w, x]);
  const k = ee(() => {
    i && (i.kind === "confirm" ? i.resolve(!1) : i.kind === "prompt" ? i.resolve(null) : i.resolve(), o(null));
  }, [i]);
  return /* @__PURE__ */ A(hc.Provider, { value: { confirm: g, prompt: y, alert: v }, children: [
    t,
    w && /* @__PURE__ */ p(
      To,
      {
        open: !0,
        onClose: k,
        closable: (i == null ? void 0 : i.kind) !== "alert",
        dismissOnBackdrop: (i == null ? void 0 : i.kind) !== "alert",
        title: (i == null ? void 0 : i.options.title) ?? "",
        width: "max-w-sm",
        flat: !0,
        footer: i && /* @__PURE__ */ A(At, { children: [
          i.kind !== "alert" && /* @__PURE__ */ p(sr, { variant: "ghost", onClick: k, children: "Cancel" }),
          i.kind === "alert" ? /* @__PURE__ */ p(sr, { onClick: x, children: "OK" }) : i.kind === "confirm" ? /* @__PURE__ */ p(
            sr,
            {
              "data-modal-confirm": !0,
              variant: i.options.danger ? "danger-solid" : "hero",
              onClick: x,
              children: "Confirm"
            }
          ) : /* @__PURE__ */ p(sr, { "data-modal-confirm": !0, onClick: x, children: "Save" })
        ] }),
        children: /* @__PURE__ */ A("div", { className: "flex flex-col", style: { gap: u }, children: [
          (i == null ? void 0 : i.options.message) && /* @__PURE__ */ p("p", { style: { fontSize: d }, className: "text-[color:var(--ui-text-muted)] leading-relaxed", children: i.options.message }),
          (i == null ? void 0 : i.kind) === "confirm" && i.options.suppressKey && /* @__PURE__ */ p(
            ec,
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
              style: f,
              className: "w-full ui-input"
            }
          )
        ] })
      }
    )
  ] });
}
const Qf = 500, Zf = 250, eh = 5, En = 88, Ra = 4;
function th(t, e) {
  const n = t.querySelectorAll("circle")[1], r = 2 * Math.PI * 40;
  n.style.strokeDasharray = String(r), n.style.strokeDashoffset = String(r);
  const i = performance.now(), o = (s) => {
    const a = s - i, l = Math.min(a / e, 1);
    n.style.strokeDashoffset = String(r * (1 - l)), l < 1 && requestAnimationFrame(o);
  };
  requestAnimationFrame(o);
}
function nh({ x: t, y: e, ms: n }) {
  const r = C(null), i = hr();
  return le(() => {
    r.current && th(r.current, n);
  }, [n]), ai(
    /* @__PURE__ */ p(
      "div",
      {
        style: {
          position: "fixed",
          left: t - En / 2,
          top: e - En / 2,
          width: En,
          height: En,
          zIndex: 99999,
          pointerEvents: "none"
        },
        children: /* @__PURE__ */ A("svg", { ref: r, width: En, height: En, viewBox: `0 0 ${En} ${En}`, children: [
          /* @__PURE__ */ p(
            "circle",
            {
              cx: En / 2,
              cy: En / 2,
              r: 40,
              fill: "none",
              stroke: "rgba(0,0,0,0.45)",
              strokeWidth: Ra + 2,
              strokeLinecap: "round"
            }
          ),
          /* @__PURE__ */ p(
            "circle",
            {
              cx: En / 2,
              cy: En / 2,
              r: 40,
              fill: "none",
              stroke: "rgba(255,255,255,0.85)",
              strokeWidth: Ra,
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
function Nb() {
  return { "data-no-longpress": "true" };
}
function rh(t) {
  const e = t.tagName;
  return !!(e === "INPUT" || e === "TEXTAREA" || e === "SELECT" || e === "BUTTON" || t.isContentEditable || t.closest("[data-no-longpress]") || t.closest("button, input, select, textarea"));
}
function Cb({
  children: t,
  showRing: e = !0,
  longPressMs: n = Qf,
  targetSelector: r = "[data-context-menu]",
  shouldStartLongPress: i,
  onLongPress: o
}) {
  const [s, a] = oe(null), l = li(), c = C(null), u = C(null), d = C({ x: 0, y: 0, target: null }), f = C(!1), h = Math.min(Zf, n * 0.5), m = C(i);
  m.current = i;
  const g = C(o);
  return g.current = o, le(() => {
    if (!rt || !l) return;
    const y = (k) => {
      if (!ps(k.pointerType) || k.button !== 0) return;
      const N = k.target;
      if (!N.closest(r) || (m.current ? !m.current(N) : rh(N))) return;
      const M = k.clientX, D = k.clientY;
      d.current = { x: M, y: D, target: k.target }, f.current = !0, e && (u.current = setTimeout(() => a({ x: M, y: D }), h)), c.current = setTimeout(() => {
        if (!f.current) return;
        u.current && (clearTimeout(u.current), u.current = null), a(null);
        const T = d.current.target;
        if (!T) return;
        const S = g.current;
        if (S) {
          S(T, M, D);
          return;
        }
        const E = new MouseEvent("contextmenu", {
          bubbles: !0,
          cancelable: !0,
          clientX: M,
          clientY: D,
          button: 2,
          view: window
        });
        T.dispatchEvent(E);
      }, n);
    }, v = (k) => {
      if (!f.current || c.current === null) return;
      const N = k.clientX - d.current.x, M = k.clientY - d.current.y;
      Math.sqrt(N * N + M * M) > eh && (clearTimeout(c.current), c.current = null, u.current && (clearTimeout(u.current), u.current = null), f.current = !1, a(null));
    }, x = () => {
      c.current !== null && (clearTimeout(c.current), c.current = null), u.current !== null && (clearTimeout(u.current), u.current = null), f.current = !1, a(null);
    }, w = (k) => {
      ps(k.pointerType) && (c.current !== null && (clearTimeout(c.current), c.current = null), u.current !== null && (clearTimeout(u.current), u.current = null), f.current = !1, a(null));
    };
    return l == null || l.addEventListener("pointerdown", y), l.addEventListener("pointermove", v), l.addEventListener("pointerup", x), l.addEventListener("pointercancel", x), l.addEventListener("pointerleave", w), () => {
      l.removeEventListener("pointerdown", y), l.removeEventListener("pointermove", v), l.removeEventListener("pointerup", x), l == null || l.removeEventListener("pointercancel", x), l == null || l.removeEventListener("pointerleave", w), c.current !== null && clearTimeout(c.current), u.current !== null && clearTimeout(u.current);
    };
  }, [e, n, h, r]), /* @__PURE__ */ A(At, { children: [
    t,
    e && s && /* @__PURE__ */ p(nh, { x: s.x, y: s.y, ms: n - h })
  ] });
}
function Mb() {
  const t = ef();
  return Zd ? t === null || ps(t) : !1;
}
const ih = {
  border: "1px solid #d4d4d8",
  background: "rgba(255,255,255,0.94)",
  color: "#52525b",
  boxShadow: "0 2px 8px rgba(0,0,0,0.14)"
}, oh = {
  border: "2px solid #2563eb",
  background: "#2563eb",
  color: "#fff",
  boxShadow: "0 4px 16px rgba(37,99,235,0.4)"
}, sh = {
  border: "1px solid #f59e0b",
  background: "rgba(255, 251, 235, 0.94)",
  color: "#b45309",
  boxShadow: "0 2px 8px rgba(0,0,0,0.14)"
};
function Tb({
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
        ...e ? sh : t ? oh : ih,
        ...n
      },
      ...s,
      children: o
    }
  );
}
const An = 1900, In = 2100;
function Er(t, e) {
  return new Date(t, e + 1, 0).getDate();
}
function Kn(t, e, n) {
  return `${t}-${String(e + 1).padStart(2, "0")}-${String(n).padStart(2, "0")}`;
}
function Sr(t) {
  const e = /^(\d{4})-(\d{2})-(\d{2})$/.exec(t);
  if (!e) return null;
  const n = Number(e[1]), r = Number(e[2]) - 1, i = Number(e[3]);
  return r < 0 || r > 11 || i < 1 || i > Er(n, r) ? null : { year: n, month: r, day: i };
}
function pc(t, e, n) {
  const r = t * 12 + e + n;
  let i = Math.floor(r / 12), o = (r % 12 + 12) % 12;
  return i < An && (i = An, o = 0), i > In && (i = In, o = 11), { year: i, month: o };
}
function vr(t, e) {
  const n = new Date(t.year, t.month, t.day + e), r = { year: n.getFullYear(), month: n.getMonth(), day: n.getDate() };
  return r.year < An || r.year > In ? null : r;
}
function vs(t, e) {
  const n = pc(t.year, t.month, e);
  if (n.year < An || n.year > In) return null;
  const r = Math.min(t.day, Er(n.year, n.month));
  return { year: n.year, month: n.month, day: r };
}
function ah(t) {
  return t === "ArrowLeft" || t === "ArrowRight" || t === "ArrowUp" || t === "ArrowDown" || t === "Home" || t === "End" || t === "PageUp" || t === "PageDown";
}
function lh(t, e, n = {}) {
  const r = Sr(t);
  if (!r) return t;
  let i = r;
  switch (e) {
    case "ArrowLeft":
      i = vr(r, -1);
      break;
    case "ArrowRight":
      i = vr(r, 1);
      break;
    case "ArrowUp":
      i = vr(r, -7);
      break;
    case "ArrowDown":
      i = vr(r, 7);
      break;
    case "Home":
      i = vr(r, -new Date(r.year, r.month, r.day).getDay());
      break;
    case "End":
      i = vr(r, 6 - new Date(r.year, r.month, r.day).getDay());
      break;
    case "PageUp":
      i = vs(r, n.shiftKey ? -12 : -1);
      break;
    case "PageDown":
      i = vs(r, n.shiftKey ? 12 : 1);
      break;
  }
  return i ? Kn(i.year, i.month, i.day) : t;
}
const ch = {
  weekday: "long",
  year: "numeric",
  month: "long",
  day: "numeric"
};
function mc(t, e, n, r) {
  return new Date(t, e, n).toLocaleDateString(r, ch);
}
function uh(t, e) {
  const n = Sr(t);
  return n ? mc(n.year, n.month, n.day, e) : t;
}
function vi(t, e, n) {
  return new Date(t, e, 1).toLocaleDateString(n, { month: "long", year: "numeric" });
}
function dh(t) {
  try {
    return new Intl.RelativeTimeFormat(t, { numeric: "auto" }).format(0, "day");
  } catch {
    return "today";
  }
}
function fh(t, e, n, r = {}) {
  const i = mc(t, e, n, r.locale);
  return r.today ? `${i}, ${dh(r.locale)}` : i;
}
const hh = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"], ph = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
function Eb({ selected: t, onChange: e, theme: n, showChips: r = !0, className: i = "", initialView: o }) {
  const s = Zt(), a = n ?? (s == null ? void 0 : s.mode) ?? "light", l = /* @__PURE__ */ new Date(), c = (() => {
    if (!o) return l;
    const H = /* @__PURE__ */ new Date(o + "T00:00:00");
    return isNaN(H.getTime()) ? l : H;
  })(), u = Kn(l.getFullYear(), l.getMonth(), l.getDate()), [d, f] = oe(c.getFullYear()), [h, m] = oe(c.getMonth()), [g, y] = oe("days"), [v, x] = oe(null), [w, k] = oe(() => Kn(c.getFullYear(), c.getMonth(), c.getDate())), N = C(/* @__PURE__ */ new Map()), M = C(/* @__PURE__ */ new Map()), D = C(/* @__PURE__ */ new Map()), T = C(null), S = C(null), E = C(null), I = _e(() => new Set(t), [t]), P = (H) => {
    I.has(H) ? e(t.filter((pe) => pe !== H)) : e([...t, H]);
  }, V = (H) => {
    const pe = t.indexOf(H);
    E.current = { index: Math.max(pe, 0), removedKey: H }, P(H);
  }, q = _e(() => {
    const H = Er(d, h), pe = new Date(d, h, 1).getDay(), je = [];
    for (let Fe = 0; Fe < pe; Fe++) je.push({ key: `pad-${Fe}`, day: 0, empty: !0 });
    for (let Fe = 1; Fe <= H; Fe++) je.push({ key: Kn(d, h, Fe), day: Fe, empty: !1 });
    return je;
  }, [d, h]), J = `${d}-${String(h + 1).padStart(2, "0")}-`, G = (H) => H.startsWith(J), Q = t.find(G), K = G(w) ? w : G(u) ? u : Q ?? Kn(d, h, 1), re = (H) => {
    const pe = N.current.get(H);
    return pe ? (pe.focus(), !0) : !1;
  };
  le(() => {
    if (g !== "days") return;
    const H = T.current;
    if (!H) return;
    const pe = N.current.get(H);
    pe && (T.current = null, pe.focus());
  }, [g, d, h, q]), le(() => {
    if (g !== "months") return;
    const H = S.current;
    if (H == null) return;
    const pe = M.current.get(H);
    pe && (S.current = null, pe.focus());
  }, [g, d, h]), le(() => {
    const H = E.current;
    if (!H || t.includes(H.removedKey)) return;
    E.current = null;
    const pe = t[Math.min(H.index, t.length - 1)], je = pe != null ? D.current.get(pe) : void 0;
    if (je) {
      je.focus();
      return;
    }
    if (g === "days") {
      const Fe = G(H.removedKey) ? H.removedKey : K;
      Fe !== w && k(Fe);
      const He = N.current.get(Fe);
      He && He.focus();
    } else {
      const Fe = M.current.get(h);
      Fe && Fe.focus();
    }
  }, [t, g, d, h, w, K]);
  const ue = (H) => f((pe) => Math.max(An, Math.min(In, pe + H))), xe = (H) => {
    const pe = pc(d, h, H);
    if (pe.year === d && pe.month === h) return;
    const je = Sr(K), Fe = Math.min((je == null ? void 0 : je.day) ?? 1, Er(pe.year, pe.month));
    f(pe.year), m(pe.month), k(Kn(pe.year, pe.month, Fe));
  }, $ = () => {
    if (v === null) return;
    const H = parseInt(v, 10);
    !isNaN(H) && H >= An && H <= In && f(H), x(null);
  }, Le = () => {
    S.current = h, y("months");
  }, Ke = (H) => {
    m(H), y("days");
    const pe = `${d}-${String(H + 1).padStart(2, "0")}-`;
    let Fe = t.find((He) => He.startsWith(pe)) ?? (d === l.getFullYear() && H === l.getMonth() ? u : Kn(d, H, 1));
    Sr(Fe) || (Fe = Kn(d, H, 1)), k(Fe), T.current = Fe;
  }, Ce = () => {
    f(l.getFullYear()), m(l.getMonth()), y("days"), k(u), T.current = u;
  }, de = (H) => {
    const pe = Sr(H);
    pe && (k(H), pe.year !== d || pe.month !== h ? (T.current = H, f(pe.year), m(pe.month)) : re(H));
  }, he = (H, pe) => {
    if (H.altKey || H.ctrlKey || H.metaKey || !ah(H.key)) return;
    H.preventDefault();
    const je = lh(pe, H.key, { shiftKey: H.shiftKey });
    je !== pe && de(je);
  }, Ee = (H) => t.some((pe) => pe.startsWith(`${d}-${String(H + 1).padStart(2, "0")}`)), Ie = Nt(), F = ne(4, 8, Ie), U = ne(16, 20, Ie), W = ne(10, 11, Ie), ye = ne(6, 8, Ie), ve = ne(12, 14, Ie), ze = ne(6, 10, Ie), we = ne(12, 14, Ie), O = ne(8, 12, Ie), be = ne(10, 12, Ie), ae = ne(6, 10, Ie), $e = ne(2, 6, Ie), _ = ne(64, 80, Ie), te = { padding: F }, fe = { width: U, height: U }, ce = { fontSize: W, paddingTop: ye, paddingBottom: ye }, se = { fontSize: ve, paddingTop: ze, paddingBottom: ze }, ke = { fontSize: we, paddingTop: O, paddingBottom: O }, it = { fontSize: be, padding: `${$e}px ${ae}px` }, ht = "bg-[var(--ui-date-selected-bg)] text-[color:var(--ui-date-selected-text)] hover:bg-[var(--ui-date-selected-hover-bg)]", We = "text-[color:var(--ui-text)] hover:bg-[var(--ui-card-hover)]";
  return /* @__PURE__ */ A("div", { "data-mode": a, "data-accent": s == null ? void 0 : s.accent, "data-surface": s == null ? void 0 : s.surface, className: `border rounded-lg overflow-hidden w-full border-[color:var(--ui-border-strong)] bg-[var(--ui-date-body-bg)] text-[color:var(--ui-text)] ${i}`, children: [
    /* @__PURE__ */ A("div", { className: "flex items-center justify-between px-3 py-2 border-b bg-[var(--ui-date-header-bg)] text-[color:var(--ui-date-header-text)] border-[color:var(--ui-border)]", children: [
      /* @__PURE__ */ p(
        "button",
        {
          type: "button",
          onClick: () => g === "months" ? ue(-1) : xe(-1),
          style: te,
          className: "rounded transition-colors text-[color:var(--ui-date-header-muted)] hover:bg-[var(--ui-date-header-hover)] hover:text-[color:var(--ui-date-header-text)]",
          "aria-label": g === "months" ? "Previous year" : "Previous month",
          children: /* @__PURE__ */ p(El, { style: fe })
        }
      ),
      g === "days" ? /* @__PURE__ */ p(
        "button",
        {
          type: "button",
          onClick: Le,
          "aria-label": `${vi(d, h)} — select year and month`,
          className: "text-sm font-semibold rounded px-2 py-0.5 transition-colors text-[color:var(--ui-date-header-text)] hover:bg-[var(--ui-date-header-hover)]",
          children: vi(d, h)
        }
      ) : /* @__PURE__ */ p(
        "input",
        {
          type: "text",
          inputMode: "numeric",
          "aria-label": "Year",
          value: v ?? String(d),
          onChange: (H) => x(H.target.value.replace(/\D/g, "").slice(0, 4)),
          onFocus: (H) => H.target.select(),
          onBlur: $,
          onKeyDown: (H) => {
            H.key === "Enter" && (H.preventDefault(), $()), H.key === "Escape" && x(null);
          },
          style: { width: _ },
          className: "text-sm text-center font-semibold rounded outline-none py-0.5 bg-[var(--ui-date-header-hover)] text-[color:var(--ui-date-header-text)] ui-touch-editable"
        }
      ),
      /* @__PURE__ */ p(
        "button",
        {
          type: "button",
          onClick: () => g === "months" ? ue(1) : xe(1),
          style: te,
          className: "rounded transition-colors text-[color:var(--ui-date-header-muted)] hover:bg-[var(--ui-date-header-hover)] hover:text-[color:var(--ui-date-header-text)]",
          "aria-label": g === "months" ? "Next year" : "Next month",
          children: /* @__PURE__ */ p(Ti, { style: fe })
        }
      )
    ] }),
    /* @__PURE__ */ p("div", { role: "status", "aria-live": "polite", "aria-atomic": "true", className: "ui-visually-hidden", children: vi(d, h) }),
    g === "months" ? /* @__PURE__ */ A("div", { children: [
      /* @__PURE__ */ p("div", { role: "group", "aria-label": "Months", className: "grid grid-cols-3 text-center", children: ph.map((H, pe) => /* @__PURE__ */ A(
        "button",
        {
          ref: (je) => {
            je ? M.current.set(pe, je) : M.current.delete(pe);
          },
          type: "button",
          onClick: () => Ke(pe),
          "aria-label": vi(d, pe),
          "aria-current": pe === h ? "true" : void 0,
          style: ke,
          className: `relative font-medium transition-colors border-b border-[color:var(--ui-border)] ${pe === h ? ht : We}`,
          children: [
            H,
            Ee(pe) && /* @__PURE__ */ p("span", { className: `absolute bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full ${pe === h ? "bg-[var(--ui-date-selected-text)]" : "bg-[var(--ui-accent-solid)]"}` })
          ]
        },
        H
      )) }),
      /* @__PURE__ */ p("div", { className: "text-center border-t border-[color:var(--ui-border)]", children: /* @__PURE__ */ p(
        "button",
        {
          type: "button",
          onClick: Ce,
          style: { paddingTop: ze, paddingBottom: ze, fontSize: ve },
          className: "px-3 font-semibold rounded transition-colors text-[color:var(--ui-text-muted)] hover:text-[color:var(--ui-text-strong)] hover:bg-[var(--ui-card-hover)]",
          children: "Today"
        }
      ) })
    ] }) : /* @__PURE__ */ A(
      "div",
      {
        role: "group",
        "aria-label": vi(d, h),
        className: "grid grid-cols-7 text-center",
        children: [
          hh.map((H) => /* @__PURE__ */ p("div", { "aria-hidden": "true", style: ce, className: "font-semibold uppercase tracking-wider border-b text-[color:var(--ui-text-faint)] border-[color:var(--ui-border)]", children: H }, H)),
          q.map((H) => H.empty ? /* @__PURE__ */ p("div", {}, H.key) : /* @__PURE__ */ p(
            "button",
            {
              ref: (pe) => {
                pe ? N.current.set(H.key, pe) : N.current.delete(H.key);
              },
              type: "button",
              onClick: () => P(H.key),
              onFocus: () => k(H.key),
              onKeyDown: (pe) => he(pe, H.key),
              tabIndex: H.key === K ? 0 : -1,
              "aria-pressed": I.has(H.key),
              "aria-current": H.key === u ? "date" : void 0,
              "aria-label": fh(d, h, H.day, { today: H.key === u }),
              style: se,
              className: `font-medium transition-colors border-b border-[color:var(--ui-border)] ${I.has(H.key) ? ht : We}`,
              children: H.day
            },
            H.key
          ))
        ]
      }
    ),
    r && t.length > 0 && /* @__PURE__ */ A("div", { className: "px-3 py-2 border-t border-[color:var(--ui-border)] bg-[var(--ui-date-footer-bg)]", children: [
      /* @__PURE__ */ A("div", { className: "text-[10px] uppercase font-semibold tracking-wider mb-1.5 text-[color:var(--ui-text-muted)]", children: [
        t.length,
        " date",
        t.length !== 1 ? "s" : "",
        " selected"
      ] }),
      /* @__PURE__ */ p("div", { className: "flex flex-wrap gap-1", children: t.map((H) => {
        const pe = /* @__PURE__ */ new Date(H + "T00:00:00"), je = pe.getFullYear() === l.getFullYear() ? pe.toLocaleString("default", { month: "short", day: "numeric" }) : pe.toLocaleString("default", { month: "short", day: "numeric", year: "numeric" });
        return /* @__PURE__ */ A(
          "button",
          {
            ref: (Fe) => {
              Fe ? D.current.set(H, Fe) : D.current.delete(H);
            },
            type: "button",
            onClick: () => V(H),
            "aria-label": `Remove ${je} — ${uh(H)}`,
            style: it,
            className: "inline-flex items-center gap-1 rounded font-medium cursor-pointer transition-colors bg-[var(--ui-date-chip-bg)] text-[color:var(--ui-date-chip-text)] hover:bg-[var(--ui-date-chip-hover-bg)]",
            children: [
              je,
              /* @__PURE__ */ p("span", { className: "leading-none text-[color:var(--ui-text-muted)]", "aria-hidden": "true", children: "×" })
            ]
          },
          H
        );
      }) })
    ] })
  ] });
}
function Ab({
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
  theme: d,
  className: f = ""
}) {
  const h = (k) => e instanceof Set ? e.has(k) : e.includes(k), m = Nt(), g = ne(12, 16, m), y = ne(8, 12, m), v = ne(12, 14, m), x = ne(16, 20, m), w = r != null || i != null;
  return /* @__PURE__ */ A("div", { className: f, ...d ? { "data-theme": d } : {}, children: [
    w && /* @__PURE__ */ A("div", { className: "flex items-center justify-between ui-checklist-header", children: [
      r != null && /* @__PURE__ */ p("span", { className: "ui-checklist-title", children: r }),
      i != null && /* @__PURE__ */ p("button", { type: "button", disabled: c, onClick: i, className: "ui-checklist-toggleall", children: s ?? (o ? "Deselect all" : "Select all") })
    ] }),
    /* @__PURE__ */ A(
      "div",
      {
        className: `ui-checklist scrollbar-custom ${c ? "ui-checklist-disabled" : ""}`,
        style: l ? { maxHeight: l, overflowY: "auto" } : void 0,
        children: [
          t.map((k) => {
            const N = h(k.id), M = /* @__PURE__ */ p(Hs, { checked: N, size: x });
            return /* @__PURE__ */ A(
              "button",
              {
                type: "button",
                disabled: c,
                onClick: () => n(k.id),
                "aria-pressed": N,
                className: `ui-checklist-item ${N ? "ui-checklist-item-checked" : ""}`,
                style: { padding: `${y}px ${g}px`, fontSize: v },
                ...k.dataProps,
                children: [
                  u === "leading" && M,
                  k.leading != null && /* @__PURE__ */ p("span", { className: "ui-checklist-leading", children: k.leading }),
                  /* @__PURE__ */ p("span", { className: "ui-checklist-label", children: k.label }),
                  k.secondary != null && /* @__PURE__ */ p("span", { className: "ui-checklist-secondary", children: k.secondary }),
                  u === "trailing" && /* @__PURE__ */ p("span", { className: "ml-auto flex shrink-0", children: M })
                ]
              },
              k.id
            );
          }),
          t.length === 0 && /* @__PURE__ */ p("div", { className: "ui-checklist-empty", children: a })
        ]
      }
    )
  ] });
}
function Ib({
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
  className: d = ""
}) {
  const f = Nt(), h = l ? 10 : ne(12, 16, f), m = l ? 6 : ne(8, 12, f), g = l ? 12 : ne(12, 14, f), y = l ? 14 : ne(16, 20, f), v = Mr(), x = Mr(), w = o ?? (r != null ? x : void 0);
  return /* @__PURE__ */ A("div", { className: d, ...u ? { "data-theme": u } : {}, children: [
    r != null && /* @__PURE__ */ p("div", { className: "flex items-center justify-between ui-checklist-header", children: /* @__PURE__ */ p("span", { id: x, className: "ui-checklist-title", children: r }) }),
    /* @__PURE__ */ A(
      "div",
      {
        role: "radiogroup",
        "aria-label": w ? void 0 : i,
        "aria-labelledby": w,
        className: `ui-checklist scrollbar-custom ${c ? "ui-checklist-disabled" : ""}`,
        style: a ? { maxHeight: a, overflowY: "auto" } : void 0,
        children: [
          t.map((k) => {
            const N = e === k.id;
            return /* @__PURE__ */ A(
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
                      value: String(k.id),
                      checked: N,
                      disabled: c,
                      onChange: () => n(k.id)
                    }
                  ),
                  /* @__PURE__ */ p("span", { className: "ui-radio-circle", style: { width: y, height: y }, "aria-hidden": !0, children: N && /* @__PURE__ */ p("span", { className: "ui-radio-dot" }) }),
                  k.leading != null && /* @__PURE__ */ p("span", { className: "ui-checklist-leading", children: k.leading }),
                  /* @__PURE__ */ p("span", { className: "ui-checklist-label", children: k.label }),
                  k.secondary != null && /* @__PURE__ */ p("span", { className: "ui-checklist-secondary", children: k.secondary })
                ]
              },
              k.id
            );
          }),
          t.length === 0 && /* @__PURE__ */ p("div", { className: "ui-checklist-empty", children: s })
        ]
      }
    )
  ] });
}
const $b = ({
  className: t,
  children: e,
  reference: n,
  placement: r = "top",
  anchorMode: i = "visible",
  offset: o = 8
}) => {
  const s = Bi(), { refs: a, floatingStyles: l } = wd({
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
          var x;
          if (i !== "visible") return {};
          const u = (x = c.elements.floating.ownerDocument) == null ? void 0 : x.defaultView;
          if (!u) return {};
          const d = c.rects.reference, f = Math.max(d.x, 0), h = Math.max(d.y, 0), m = Math.min(d.x + d.width, u.innerWidth), g = Math.min(d.y + d.height, u.innerHeight);
          if (m <= f || g <= h) return {};
          const y = r === "left" ? m - (d.x + d.width) : r === "right" ? f - d.x : 0, v = r === "top" ? h - d.y : r === "bottom" ? g - (d.y + d.height) : 0;
          return { x: c.x + y, y: c.y + v };
        }
      },
      $l(o),
      Rl({ padding: 8 }),
      Dl({ padding: 8 }),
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
          const d = c.rects.floating.width, f = c.rects.floating.height, h = Math.max(8, Math.min(c.x, u.innerWidth - d - 8)), m = Math.max(8, Math.min(c.y, u.innerHeight - f - 8));
          return { x: h, y: m };
        }
      }
    ],
    whileElementsMounted: kd
  });
  return at(() => {
    n && a.setReference(n);
  }, [n, a]), /* @__PURE__ */ A(At, { children: [
    !n && /* @__PURE__ */ p("div", { ref: a.setReference, className: "ui-chrome-anchor", "aria-hidden": !0 }),
    s && ai(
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
}, mh = 100;
let jr = null;
function gh(t) {
  jr && jr !== t && jr(), jr = t;
}
function Da(t) {
  jr === t && (jr = null);
}
function yh(t, e) {
  if (!e || !Et.isValidElement(t)) return {};
  const n = t.props;
  if (n["aria-label"] || n.title) return {};
  const r = n.children;
  if (typeof r == "string" ? r.trim().length > 0 : Array.isArray(r) ? r.some((s) => typeof s == "string" && s.trim().length > 0) : !1) return {};
  const o = e.split(`
`)[0].replace(/^•\s*/, "").trim().slice(0, 80);
  return o ? { "aria-label": o } : {};
}
const br = ({ content: t, children: e }) => {
  const n = Zt(), r = Nt(), i = ne(10, 12, r), o = ne(6, 6, r), s = ne(10, 12, r), a = { padding: `${o}px ${i}px`, fontSize: s }, l = hr(), c = Bi(), u = Mr(), [d, f] = oe(!1), [h, m] = oe({ x: 0, y: 0 }), [g, y] = oe(!1), v = C(null), x = C(null), w = C(null), k = C(!1), N = C(!1);
  le(() => {
    y(!0);
  }, []);
  const M = () => {
    if (!v.current) return;
    const G = v.current.getBoundingClientRect();
    m({ x: G.left + G.width / 2, y: G.top });
  }, D = () => {
    w.current && (clearTimeout(w.current), w.current = null);
  }, T = C(null);
  T.current || (T.current = () => {
    D(), k.current = !1, N.current = !1, f(!1), Da(T.current);
  });
  const S = T.current, E = () => {
    D(), M(), f(!0), gh(S);
  }, I = () => {
    D(), w.current = setTimeout(() => {
      w.current = null, !k.current && !N.current && S();
    }, mh);
  };
  le(() => () => {
    w.current && clearTimeout(w.current), Da(S);
  }, [S]), le(() => (d && c && (M(), c.addEventListener("scroll", M, !0)), () => c == null ? void 0 : c.removeEventListener("scroll", M, !0)), [d]), le(() => {
    var K;
    if (!d) return;
    const G = ((K = v.current) == null ? void 0 : K.ownerDocument) ?? document, Q = (re) => {
      var xe, $;
      const ue = re.target;
      ue && ((xe = v.current) != null && xe.contains(ue) || ($ = x.current) != null && $.contains(ue) || S());
    };
    return G.addEventListener("pointerdown", Q, !0), () => G.removeEventListener("pointerdown", Q, !0);
  }, [d, S]);
  const P = yh(e, t), V = Et.isValidElement(e) ? e.props : null, q = t && Object.keys(P).length === 0 && !(V != null && V["aria-describedby"]) ? { "aria-describedby": u } : {}, J = Et.isValidElement(e) ? Et.cloneElement(e, { ...P, ...q }) : e;
  return /* @__PURE__ */ A(
    "div",
    {
      ref: v,
      className: "inline-flex",
      onMouseEnter: () => {
        k.current = !0, E();
      },
      onMouseLeave: () => {
        k.current = !1, N.current = !1, I();
      },
      onFocusCapture: (G) => {
        G.target !== G.currentTarget && (N.current = !0, E());
      },
      onBlurCapture: (G) => {
        G.relatedTarget && G.currentTarget.contains(G.relatedTarget) || (N.current = !1, I());
      },
      onKeyDown: (G) => {
        G.key !== "Escape" || G.defaultPrevented || S();
      },
      children: [
        J,
        g && ai(
          /* @__PURE__ */ A(
            "div",
            {
              ref: x,
              id: u,
              role: "tooltip",
              hidden: !d,
              "data-mode": n == null ? void 0 : n.mode,
              "data-accent": n == null ? void 0 : n.accent,
              className: "ui-tooltip fixed rounded shadow-xl whitespace-nowrap leading-relaxed max-w-xs border border-[color:var(--ui-tooltip-border)] bg-[var(--ui-tooltip-bg)] text-[color:var(--ui-tooltip-text)] pointer-events-none",
              style: { ...a, left: h.x, top: h.y - 4, transform: "translate(-50%, -100%)", zIndex: 99999 },
              children: [
                t.split(`
• `).map((G, Q) => /* @__PURE__ */ p("div", { className: Q > 0 ? "mt-0.5 pt-0.5 border-t border-[color:var(--ui-tooltip-sep)]" : "", children: G }, Q)),
                /* @__PURE__ */ p("div", { className: "absolute top-full left-1/2 -translate-x-1/2 -mt-px border-4 border-transparent border-t-[color:var(--ui-tooltip-bg)]" })
              ]
            }
          ),
          l ?? document.body
        )
      ]
    }
  );
}, vh = 250;
function bh(t, e, n) {
  const [r, i] = Et.useState(null), [o, s] = Et.useState(!1), a = Et.useRef(null), l = Et.useRef(n);
  l.current = n;
  const c = Et.useCallback(() => {
    var f;
    const d = (f = e.current) == null ? void 0 : f[l.current];
    d && i({ left: d.offsetLeft, width: d.offsetWidth });
  }, [e]);
  Et.useLayoutEffect(() => {
    c();
  }, [n, c]), Et.useLayoutEffect(() => {
    const d = t.current;
    if (!d) return;
    const f = () => {
      s(!0), a.current && clearTimeout(a.current), a.current = setTimeout(() => s(!1), vh), c();
    }, h = new ResizeObserver(f);
    h.observe(d);
    for (const m of e.current ?? []) m && h.observe(m);
    return () => {
      h.disconnect(), a.current && (clearTimeout(a.current), a.current = null);
    };
  }, [t, e, c]);
  const u = Et.useMemo(
    () => {
      var d;
      return typeof window < "u" && !!((d = window.matchMedia) != null && d.call(window, "(prefers-reduced-motion: reduce)").matches);
    },
    []
  );
  return {
    style: r ? { left: 0, width: r.width, transform: `translateX(${r.left}px)` } : null,
    motionClass: u || o ? "" : "transition-[transform,width] duration-200 ease-out"
  };
}
function Wo() {
  const t = Nt(), e = rt, n = e ? ne(28, 40, t) : 28, r = e ? ne(28, 40, t) : 28, i = e ? ne(10, 14, t) : 10, o = e ? ne(10, 14, t) : 10, s = e ? ne(8, 10, t) : 8;
  return {
    toggle: { width: n, height: n },
    control: { height: r, padding: `0 ${i}px`, fontSize: o },
    input: { height: r, padding: `0 ${s}px`, fontSize: rt ? "max(16px, 1rem)" : o }
  };
}
const Rb = rt ? "text-xs font-semibold text-[color:var(--ui-label)] uppercase tracking-wider shrink-0 w-24" : "text-[9px] font-semibold text-[color:var(--ui-label)] uppercase tracking-wider shrink-0 w-16", xh = rt ? "h-10 px-3.5 text-sm font-medium rounded bg-[var(--ui-btn-bg)] border border-[color:var(--ui-input-border)] text-[color:var(--ui-text)] hover:bg-[var(--ui-item-hover-bg)] disabled:opacity-30 flex items-center gap-2 transition-colors" : "h-7 px-2.5 text-[10px] font-medium rounded bg-[var(--ui-btn-bg)] border border-[color:var(--ui-input-border)] text-[color:var(--ui-text)] hover:bg-[var(--ui-item-hover-bg)] disabled:opacity-30 flex items-center gap-1.5 transition-colors", io = rt ? "h-10 px-3 text-sm font-medium rounded bg-[var(--ui-btn-bg)] border border-[color:var(--ui-input-border)] text-[color:var(--ui-text-muted)] hover:bg-[var(--ui-item-hover-bg)] disabled:opacity-25 flex items-center gap-1 transition-colors" : "h-7 px-2 text-[10px] font-medium rounded bg-[var(--ui-btn-bg)] border border-[color:var(--ui-input-border)] text-[color:var(--ui-text-muted)] hover:bg-[var(--ui-item-hover-bg)] disabled:opacity-25 flex items-center gap-0.5 transition-colors", wh = "hover:bg-[var(--ui-danger-hover-bg)] hover:text-[color:var(--ui-danger-hover-text)]", Db = rt ? "h-10 w-10 rounded border flex items-center justify-center disabled:opacity-25 transition-colors" : "h-7 w-7 rounded border flex items-center justify-center disabled:opacity-25 transition-colors", Pb = "bg-[var(--ui-accent-selected-bg)] border-[var(--ui-border-strong)] text-[color:var(--ui-accent-selected-text)]", Lb = "bg-[var(--ui-btn-bg)] border-[color:var(--ui-input-border)] text-[color:var(--ui-text-faint)] hover:bg-[var(--ui-item-hover-bg)]", kh = rt ? "h-10 px-2.5 text-sm bg-[var(--ui-input-bg)] border border-[color:var(--ui-input-border)] rounded text-[color:var(--ui-input-text)] placeholder:text-[color:var(--ui-text-disabled)] outline-none focus:border-[var(--ui-input-focus-border)] disabled:opacity-30" : "h-7 px-2 text-[10px] bg-[var(--ui-input-bg)] border border-[color:var(--ui-input-border)] rounded text-[color:var(--ui-input-text)] placeholder:text-[color:var(--ui-text-disabled)] outline-none focus:border-[var(--ui-input-focus-border)] disabled:opacity-30", zb = rt ? "w-14 h-9 bg-[var(--ui-input-bg)] border border-[color:var(--ui-input-border)] rounded text-sm text-center text-[color:var(--ui-input-text)] outline-none focus:border-[var(--ui-input-focus-border)] shrink-0 read-only:opacity-50" : "w-10 h-6 bg-[var(--ui-input-bg)] border border-[color:var(--ui-input-border)] rounded text-[11px] text-center text-[color:var(--ui-input-text)] outline-none focus:border-[var(--ui-input-focus-border)] shrink-0 read-only:opacity-50", gc = rt ? "w-px h-7 bg-[var(--ui-sep)] mx-1" : "w-px h-5 bg-[var(--ui-sep)] mx-0.5", Sh = "inline-flex rounded-[var(--ui-radius-btn)] overflow-hidden border border-[var(--ui-border-strong)]", Nh = rt ? "h-10 px-3 text-sm rounded bg-[var(--ui-input-bg)] border border-[color:var(--ui-input-border)] text-[color:var(--ui-input-text)] hover:border-[var(--ui-input-focus-border)] disabled:opacity-30 disabled:pointer-events-none flex items-center justify-between gap-1" : "h-7 px-2.5 text-[10px] rounded bg-[var(--ui-input-bg)] border border-[color:var(--ui-input-border)] text-[color:var(--ui-input-text)] hover:border-[var(--ui-input-focus-border)] disabled:opacity-30 disabled:pointer-events-none flex items-center justify-between gap-1", oo = ({ onClick: t, disabled: e, title: n, className: r = xh, children: i }) => {
  const o = Wo();
  return /* @__PURE__ */ p(br, { content: n, children: /* @__PURE__ */ p("button", { onClick: t, disabled: e, "aria-label": n, style: o.control, className: `${r} ${e ? "disabled:opacity-30 disabled:pointer-events-none" : ""}`, children: i }) });
}, so = {
  wrap: "border-[color:var(--ui-border-strong)] bg-[var(--ui-seg-track-bg)]",
  pill: "bg-[var(--ui-seg-pill)]",
  active: "text-[color:var(--ui-accent-pill-text)]",
  idle: "text-[color:var(--ui-text-muted)] hover:text-[color:var(--ui-text-strong)] hover:bg-[var(--ui-seg-hover)]"
}, Ob = ({ value: t, options: e, onChange: n, disabled: r, active: i, stretch: o, dense: s, variant: a = "chrome", theme: l, tablist: c, iconCollapse: u = !1, iconWithLabel: d = !0, ariaLabel: f }) => {
  const h = Zt(), m = l ?? pf(h), g = l === "blue" || l === "emerald" ? l : (h == null ? void 0 : h.accent) ?? "zinc", y = { "data-mode": m === "dark" ? "dark" : "light", "data-accent": g }, v = Wo(), x = Nt(), w = s && !rt ? 24 : v.control.height, k = cr({ px: 12, py: 6, fs: 12 }, { px: 16, py: 10, fs: 14 }), N = rt ? k : { padding: "0 12px", fontSize: 12, height: s ? 20 : 24 }, M = (I) => i ? i(I) : t === I, D = Et.useRef(null), T = Et.useRef([]), S = Math.max(0, e.findIndex((I) => M(I.v))), E = bh(D, T, S);
  return a === "track" ? /* @__PURE__ */ A(
    "div",
    {
      ref: D,
      role: c ? "tablist" : "group",
      "aria-label": f,
      ...y,
      className: `relative inline-flex items-center rounded-[var(--ui-radius-btn)] border p-0.5 ${rt ? "" : s ? "h-[26px]" : "h-[30px]"} ${o ? "w-full" : ""} ${so.wrap}`,
      children: [
        E.style && /* @__PURE__ */ p(
          "span",
          {
            "aria-hidden": !0,
            className: `absolute rounded-[var(--ui-radius-inset)] ${so.pill} ${E.motionClass}`,
            style: { ...E.style, top: 2, bottom: 2 }
          }
        ),
        e.map((I, P) => {
          const V = M(I.v), q = u && !!I.icon;
          return /* @__PURE__ */ p(
            "button",
            {
              ref: (J) => {
                T.current[P] = J;
              },
              ...I.dataProps,
              type: "button",
              disabled: r,
              onClick: () => n(I.v),
              title: I.title,
              role: c ? "tab" : void 0,
              "aria-selected": c ? V : void 0,
              "aria-pressed": c ? void 0 : V,
              "aria-label": I.ariaLabel ?? (I.l ? void 0 : I.title),
              style: N,
              className: `relative z-10 inline-flex cursor-pointer select-none items-center justify-center whitespace-nowrap rounded-[var(--ui-radius-inset)] font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-30 ${q ? "group gap-0" : "gap-1.5"} ${o ? "flex-1" : ""} ${V ? so.active : so.idle}`,
              children: /* @__PURE__ */ p(
                tc,
                {
                  icon: I.icon,
                  collapse: q,
                  iconWithLabel: d,
                  active: V,
                  gap: ne(6, 8, x),
                  children: I.l
                }
              )
            },
            I.v
          );
        })
      ]
    }
  ) : (
    /* Self-scope the chrome track too (the track variant already does): a
       chrome Seg can live in a PORTAL (FloatingChrome), where the app's
       data-mode/data-accent ancestors do not exist — without these attrs the
       selected pill's accent tokens resolve to nothing. */
    /* @__PURE__ */ A("div", { ref: D, ...y, className: `relative ${Sh} bg-[var(--ui-seg-track-bg)]${o ? " w-full" : ""}`, children: [
      E.style && /* @__PURE__ */ p(
        "span",
        {
          "aria-hidden": !0,
          className: `absolute bg-[var(--ui-accent-pill-bg)] ${E.motionClass}`,
          style: { ...E.style, top: 0, bottom: 0 }
        }
      ),
      e.map((I, P) => {
        const V = M(I.v);
        return /* @__PURE__ */ A(
          "button",
          {
            ref: (q) => {
              T.current[P] = q;
            },
            ...I.dataProps,
            disabled: r,
            onClick: () => n(I.v),
            title: I.title,
            style: { ...v.control, height: w },
            className: `relative z-10 font-medium transition-colors disabled:opacity-30 ${o ? "flex-1" : ""} ${V ? "text-[color:var(--ui-accent-pill-text)]" : "text-[color:var(--ui-text-muted)] hover:bg-[var(--ui-accent-hover-bg)]"} ${I.v !== e[e.length - 1].v ? "border-r border-[var(--ui-border)]" : ""}`,
            children: [
              I.icon,
              I.l
            ]
          },
          I.v
        );
      })
    ] })
  );
}, Fb = ({ children: t }) => /* @__PURE__ */ A("div", { className: "flex items-center gap-2 min-w-max", children: [
  /* @__PURE__ */ p("span", { className: rt ? "text-xs font-semibold text-[color:var(--ui-label)] uppercase tracking-wider" : "text-[9px] font-semibold text-[color:var(--ui-label)] uppercase tracking-wider", children: t }),
  /* @__PURE__ */ p("div", { className: "h-px bg-[var(--ui-sep)]", style: { minWidth: 24, flex: 1 } })
] }), Ch = "text-[10px] font-medium text-[color:var(--ui-label)] uppercase tracking-wider mb-1", Mh = "text-[10px] font-medium text-[color:var(--ui-label)] uppercase tracking-wider w-28 shrink-0", Bb = ({ label: t, children: e, tall: n }) => /* @__PURE__ */ A("div", { className: n ? "flex flex-col gap-1 py-0.5" : "flex items-center gap-2 py-0.5", children: [
  t && /* @__PURE__ */ p("span", { className: n ? Ch : Mh, children: t }),
  e
] }), Kb = ({ leading: t, trailing: e, className: n = "" }) => /* @__PURE__ */ A("div", { className: `flex flex-wrap items-center gap-1.5 px-2.5 py-1.5 rounded-md bg-[var(--ui-card-bg)] border border-[color:var(--ui-card-border)] min-w-0 ${n}`, children: [
  t,
  e && /* @__PURE__ */ p("div", { className: "ml-auto flex flex-wrap items-center justify-end gap-1", children: e })
] }), Hb = ({ readOnly: t, onDuplicate: e, onRemove: n, onMove: r, compact: i }) => (
  // One unbreakable cluster: when a header's trailing wraps, the move pair and
  // the duplicate/delete pair stay together (no orphaned icons on a line).
  /* @__PURE__ */ A("div", { className: "flex items-center gap-1 shrink-0", children: [
    /* @__PURE__ */ p(oo, { onClick: () => r(-1), disabled: t, title: "Move up", className: io, children: /* @__PURE__ */ p(od, { className: "w-2.5 h-2.5" }) }),
    /* @__PURE__ */ p(oo, { onClick: () => r(1), disabled: t, title: "Move down", className: io, children: /* @__PURE__ */ p(sd, { className: "w-2.5 h-2.5" }) }),
    /* @__PURE__ */ p(oo, { onClick: e, disabled: t, title: "Duplicate", className: io, children: /* @__PURE__ */ p(Tl, { className: "w-2.5 h-2.5" }) }),
    /* @__PURE__ */ p("div", { className: gc }),
    /* @__PURE__ */ p(oo, { onClick: n, disabled: t, title: "Delete", className: `${io} ${wh}`, children: /* @__PURE__ */ p(fs, { className: "w-2.5 h-2.5" }) })
  ] })
);
var Pa = Object.defineProperty, Th = (t, e) => {
  let n = {};
  for (var r in t) Pa(n, r, {
    get: t[r],
    enumerable: !0
  });
  return Pa(n, Symbol.toStringTag, { value: "Module" }), n;
};
function sn(t) {
  this.content = t;
}
sn.prototype = {
  constructor: sn,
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
    return i == -1 ? o.push(n || t, e) : (o[i + 1] = e, n && (o[i] = n)), new sn(o);
  },
  // :: (string) → OrderedMap
  // Return a map with the given key removed, if it existed.
  remove: function(t) {
    var e = this.find(t);
    if (e == -1) return this;
    var n = this.content.slice();
    return n.splice(e, 2), new sn(n);
  },
  // :: (string, any) → OrderedMap
  // Add a new key to the start of the map.
  addToStart: function(t, e) {
    return new sn([t, e].concat(this.remove(t).content));
  },
  // :: (string, any) → OrderedMap
  // Add a new key to the end of the map.
  addToEnd: function(t, e) {
    var n = this.remove(t).content.slice();
    return n.push(t, e), new sn(n);
  },
  // :: (string, string, any) → OrderedMap
  // Add a key after the given key. If `place` is not found, the new
  // key is added to the end.
  addBefore: function(t, e, n) {
    var r = this.remove(e), i = r.content.slice(), o = r.find(t);
    return i.splice(o == -1 ? i.length : o, 0, e, n), new sn(i);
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
    return t = sn.from(t), t.size ? new sn(t.content.concat(this.subtract(t).content)) : this;
  },
  // :: (union<Object, OrderedMap>) → OrderedMap
  // Create a new map by appending the keys in this map that don't
  // appear in `map` after the keys in `map`.
  append: function(t) {
    return t = sn.from(t), t.size ? new sn(this.subtract(t).content.concat(t.content)) : this;
  },
  // :: (union<Object, OrderedMap>) → OrderedMap
  // Create a map containing all the keys in this map that don't
  // appear in `map`.
  subtract: function(t) {
    var e = this;
    t = sn.from(t);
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
sn.from = function(t) {
  if (t instanceof sn) return t;
  var e = [];
  if (t) for (var n in t) e.push(n, t[n]);
  return new sn(e);
};
function yc(t, e, n) {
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
      return l && l < s.length && l < a.length && xc(s.charCodeAt(l - 1)) && bc(s.charCodeAt(l)) && n--, n;
    }
    if (i.content.size || o.content.size) {
      let s = yc(i.content, o.content, n + 1);
      if (s != null)
        return s;
    }
    n += i.nodeSize;
  }
}
function vc(t, e, n, r) {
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
      let c = s.text, u = a.text, d = c.length, f = u.length;
      for (; d > 0 && f > 0 && c[d - 1] == u[f - 1]; )
        d--, f--, n--, r--;
      return d && f && d < c.length && xc(c.charCodeAt(d - 1)) && bc(c.charCodeAt(d)) && (n++, r++), { a: n, b: r };
    }
    if (s.content.size || a.content.size) {
      let c = vc(s.content, a.content, n - 1, r - 1);
      if (c)
        return c;
    }
    n -= l, r -= l;
  }
}
function bc(t) {
  return t >= 56320 && t < 57344;
}
function xc(t) {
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
    return yc(this, e, n);
  }
  /**
  Find the first position, searching from the end, at which this
  fragment and the given fragment differ, or `null` if they are
  the same. Since this position will not be the same in both
  nodes, an object with two separate positions is returned.
  */
  findDiffEnd(e, n = this.size, r = e.size) {
    return vc(this, e, n, r);
  }
  /**
  Find the index and inner offset corresponding to a given relative
  position in this fragment. The result object will be reused
  (overwritten) the next time the function is called. @internal
  */
  findIndex(e) {
    if (e == 0)
      return ao(0, e);
    if (e == this.size)
      return ao(this.content.length, e);
    if (e > this.size || e < 0)
      throw new RangeError(`Position ${e} outside of fragment (${this})`);
    for (let n = 0, r = 0; ; n++) {
      let i = this.child(n), o = r + i.nodeSize;
      if (o >= e)
        return o == e ? ao(n + 1, o) : ao(n, r);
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
const ts = { index: 0, offset: 0 };
function ao(t, e) {
  return ts.index = t, ts.offset = e, ts;
}
function Eo(t, e) {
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
      if (!Eo(t[r], e[r]))
        return !1;
  } else {
    for (let r in t)
      if (!(r in e) || !Eo(t[r], e[r]))
        return !1;
    for (let r in e)
      if (!(r in t))
        return !1;
  }
  return !0;
}
let Rt = class bs {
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
    return this == e || this.type == e.type && Eo(this.attrs, e.attrs);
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
      return bs.none;
    if (e instanceof bs)
      return [e];
    let n = e.slice();
    return n.sort((r, i) => r.type.rank - i.type.rank), n;
  }
};
Rt.none = [];
class Ii extends Error {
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
    let r = kc(this.content, e + this.openStart, n, this.openStart + 1, this.openEnd + 1);
    return r && new De(r, this.openStart, this.openEnd);
  }
  /**
  @internal
  */
  removeBetween(e, n) {
    return new De(wc(this.content, e + this.openStart, n + this.openStart), this.openStart, this.openEnd);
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
function wc(t, e, n) {
  let { index: r, offset: i } = t.findIndex(e), o = t.maybeChild(r), { index: s, offset: a } = t.findIndex(n);
  if (i == e || o.isText) {
    if (a != n && !t.child(s).isText)
      throw new RangeError("Removing non-flat range");
    return t.cut(0, e).append(t.cut(n));
  }
  if (r != s)
    throw new RangeError("Removing non-flat range");
  return t.replaceChild(r, o.copy(wc(o.content, e - i - 1, n - i - 1)));
}
function kc(t, e, n, r, i, o) {
  let { index: s, offset: a } = t.findIndex(e), l = t.maybeChild(s);
  if (a == e || l.isText)
    return o && r <= 0 && i <= 0 && !o.canReplace(s, s, n) ? null : t.cut(0, e).append(n).append(t.cut(e));
  let c = kc(l.content, e - a - 1, n, s == 0 ? r - 1 : 0, s == t.childCount - 1 ? i - 1 : 0, l);
  return c && t.replaceChild(s, l.copy(c));
}
function Eh(t, e, n) {
  if (n.openStart > t.depth)
    throw new Ii("Inserted content deeper than insertion position");
  if (t.depth - n.openStart != e.depth - n.openEnd)
    throw new Ii("Inconsistent open depths");
  return Sc(t, e, n, 0);
}
function Sc(t, e, n, r) {
  let i = t.index(r), o = t.node(r);
  if (i == e.index(r) && r < t.depth - n.openStart) {
    let s = Sc(t, e, n, r + 1);
    return o.copy(o.content.replaceChild(i, s));
  } else if (n.content.size)
    if (!n.openStart && !n.openEnd && t.depth == r && e.depth == r) {
      let s = t.parent, a = s.content;
      return Cr(s, a.cut(0, t.parentOffset).append(n.content).append(a.cut(e.parentOffset)));
    } else {
      let { start: s, end: a } = Ah(n, t);
      return Cr(o, Cc(t, s, a, e, r));
    }
  else return Cr(o, Ao(t, e, r));
}
function Nc(t, e) {
  if (!e.type.compatibleContent(t.type))
    throw new Ii("Cannot join " + e.type.name + " onto " + t.type.name);
}
function xs(t, e, n) {
  let r = t.node(n);
  return Nc(r, e.node(n)), r;
}
function Nr(t, e) {
  let n = e.length - 1;
  n >= 0 && t.isText && t.sameMarkup(e[n]) ? e[n] = t.withText(e[n].text + t.text) : e.push(t);
}
function Ni(t, e, n, r) {
  let i = (e || t).node(n), o = 0, s = e ? e.index(n) : i.childCount;
  t && (o = t.index(n), t.depth > n ? o++ : t.textOffset && (Nr(t.nodeAfter, r), o++));
  for (let a = o; a < s; a++)
    Nr(i.child(a), r);
  e && e.depth == n && e.textOffset && Nr(e.nodeBefore, r);
}
function Cr(t, e) {
  if (!t.type.validContent(e))
    throw new Ii("Invalid content for node " + t.type.name);
  return t.copy(e);
}
function Cc(t, e, n, r, i) {
  let o = t.depth > i && xs(t, e, i + 1), s = r.depth > i && xs(n, r, i + 1), a = [];
  return Ni(null, t, i, a), o && s && e.index(i) == n.index(i) ? (Nc(o, s), Nr(Cr(o, Cc(t, e, n, r, i + 1)), a)) : (o && Nr(Cr(o, Ao(t, e, i + 1)), a), Ni(e, n, i, a), s && Nr(Cr(s, Ao(n, r, i + 1)), a)), Ni(r, null, i, a), new me(a);
}
function Ao(t, e, n) {
  let r = [];
  if (Ni(null, t, n, r), t.depth > n) {
    let i = xs(t, e, n + 1);
    Nr(Cr(i, Ao(t, e, n + 1)), r);
  }
  return Ni(e, null, n, r), new me(r);
}
function Ah(t, e) {
  let n = e.depth - t.openStart, i = e.node(n).copy(t.content);
  for (let o = n - 1; o >= 0; o--)
    i = e.node(o).copy(me.from(i));
  return {
    start: i.resolveNoCache(t.openStart + n),
    end: i.resolveNoCache(i.content.size - t.openEnd - n)
  };
}
class $i {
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
      return Rt.none;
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
        return new Io(this, e, r);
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
    return new $i(n, r, o);
  }
  /**
  @internal
  */
  static resolveCached(e, n) {
    let r = La.get(e);
    if (r)
      for (let o = 0; o < r.elts.length; o++) {
        let s = r.elts[o];
        if (s.pos == n)
          return s;
      }
    else
      La.set(e, r = new Ih());
    let i = r.elts[r.i] = $i.resolve(e, n);
    return r.i = (r.i + 1) % $h, i;
  }
}
class Ih {
  constructor() {
    this.elts = [], this.i = 0;
  }
}
const $h = 12, La = /* @__PURE__ */ new WeakMap();
class Io {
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
const Rh = /* @__PURE__ */ Object.create(null);
let Ur = class ws {
  /**
  @internal
  */
  constructor(e, n, r, i = Rt.none) {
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
    return this.type == e && Eo(this.attrs, n || e.defaultAttrs || Rh) && Rt.sameSet(this.marks, r || Rt.none);
  }
  /**
  Create a new node with the same markup as this node, containing
  the given content (or empty, if no content is given).
  */
  copy(e = null) {
    return e == this.content ? this : new ws(this.type, this.attrs, e, this.marks);
  }
  /**
  Create a copy of this node, with the given set of marks instead
  of the node's own marks.
  */
  mark(e) {
    return e == this.marks ? this : new ws(this.type, this.attrs, this.content, e);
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
    return Eh(this.resolve(e), this.resolve(n), r);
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
    return $i.resolveCached(this, e);
  }
  /**
  @internal
  */
  resolveNoCache(e) {
    return $i.resolve(this, e);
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
    return this.content.size && (e += "(" + this.content.toStringInner() + ")"), Mc(this.marks, e);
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
    this.type.checkContent(this.content), za(this.type.attrs, this.attrs, "node", this.type.name);
    let e = Rt.none;
    for (let n = 0; n < this.marks.length; n++) {
      let r = this.marks[n];
      za(r.type.attrs, r.attrs, "mark", r.type.name), e = r.addToSet(e);
    }
    if (!Rt.sameSet(e, this.marks))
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
Ur.prototype.text = void 0;
class $o extends Ur {
  /**
  @internal
  */
  constructor(e, n, r, i) {
    if (super(e, n, null, i), !r)
      throw new RangeError("Empty text nodes are not allowed");
    this.text = r;
  }
  toString() {
    return this.type.spec.toDebugString ? this.type.spec.toDebugString(this) : Mc(this.marks, JSON.stringify(this.text));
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
    return e == this.marks ? this : new $o(this.type, this.attrs, this.text, e);
  }
  withText(e) {
    return e == this.text ? this : new $o(this.type, this.attrs, e, this.marks);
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
function Mc(t, e) {
  for (let n = t.length - 1; n >= 0; n--)
    e = t[n].type.name + "(" + e + ")";
  return e;
}
function za(t, e, n, r) {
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
    let r = new Dh(e, n);
    if (r.next == null)
      return Ar.empty;
    let i = Tc(r);
    r.next && r.err("Unexpected trailing text");
    let o = Kh(Bh(i));
    return Hh(o, r), o;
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
        let { type: u, next: d } = s.next[c];
        if (!(u.isText || u.hasRequiredAttrs()) && i.indexOf(d) == -1) {
          i.push(d);
          let f = o(d, a.concat(u));
          if (f)
            return f;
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
class Dh {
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
function Tc(t) {
  let e = [];
  do
    e.push(Ph(t));
  while (t.eat("|"));
  return e.length == 1 ? e[0] : { type: "choice", exprs: e };
}
function Ph(t) {
  let e = [];
  do
    e.push(Lh(t));
  while (t.next && t.next != ")" && t.next != "|");
  return e.length == 1 ? e[0] : { type: "seq", exprs: e };
}
function Lh(t) {
  let e = Fh(t);
  for (; ; )
    if (t.eat("+"))
      e = { type: "plus", expr: e };
    else if (t.eat("*"))
      e = { type: "star", expr: e };
    else if (t.eat("?"))
      e = { type: "opt", expr: e };
    else if (t.eat("{"))
      e = zh(t, e);
    else
      break;
  return e;
}
function Oa(t) {
  /\D/.test(t.next) && t.err("Expected number, got '" + t.next + "'");
  let e = Number(t.next);
  return t.pos++, e;
}
function zh(t, e) {
  let n = Oa(t), r = n;
  return t.eat(",") && (t.next != "}" ? r = Oa(t) : r = -1), t.eat("}") || t.err("Unclosed braced range"), { type: "range", min: n, max: r, expr: e };
}
function Oh(t, e) {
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
function Fh(t) {
  if (t.eat("(")) {
    let e = Tc(t);
    return t.eat(")") || t.err("Missing closing paren"), e;
  } else if (/\W/.test(t.next))
    t.err("Unexpected token '" + t.next + "'");
  else {
    let e = Oh(t, t.next).map((n) => (t.inline == null ? t.inline = n.isInline : t.inline != n.isInline && t.err("Mixing inline and block content"), { type: "name", value: n }));
    return t.pos++, e.length == 1 ? e[0] : { type: "choice", exprs: e };
  }
}
function Bh(t) {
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
function Ec(t, e) {
  return e - t;
}
function Fa(t, e) {
  let n = [];
  return r(e), n.sort(Ec);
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
function Kh(t) {
  let e = /* @__PURE__ */ Object.create(null);
  return n(Fa(t, 0));
  function n(r) {
    let i = [];
    r.forEach((s) => {
      t[s].forEach(({ term: a, to: l }) => {
        if (!a)
          return;
        let c;
        for (let u = 0; u < i.length; u++)
          i[u][0] == a && (c = i[u][1]);
        Fa(t, l).forEach((u) => {
          c || i.push([a, c = []]), c.indexOf(u) == -1 && c.push(u);
        });
      });
    });
    let o = e[r.join(",")] = new Ar(r.indexOf(t.length - 1) > -1);
    for (let s = 0; s < i.length; s++) {
      let a = i[s][1].sort(Ec);
      o.next.push({ type: i[s][0], next: e[a.join(",")] || n(a) });
    }
    return o;
  }
}
function Hh(t, e) {
  for (let n = 0, r = [t]; n < r.length; n++) {
    let i = r[n], o = !i.validEnd, s = [];
    for (let a = 0; a < i.next.length; a++) {
      let { type: l, next: c } = i.next[a];
      s.push(l.name), o && !(l.isText || l.hasRequiredAttrs()) && (o = !1), r.indexOf(c) == -1 && r.push(c);
    }
    o && e.err("Only non-generatable nodes (" + s.join(", ") + ") in a required position (see https://prosemirror.net/docs/guide/#generatable)");
  }
}
function Ac(t) {
  let e = /* @__PURE__ */ Object.create(null);
  for (let n in t) {
    let r = t[n];
    if (!r.hasDefault)
      return null;
    e[n] = r.default;
  }
  return e;
}
function Ic(t, e) {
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
function $c(t, e) {
  let n = /* @__PURE__ */ Object.create(null);
  if (e)
    for (let r in e)
      n[r] = new jh(t, r, e[r]);
  return n;
}
class Ro {
  /**
  @internal
  */
  constructor(e, n, r) {
    this.name = e, this.schema = n, this.spec = r, this.markSet = null, this.groups = r.group ? r.group.split(" ") : [], this.attrs = $c(e, r.attrs), this.defaultAttrs = Ac(this.attrs), this.contentMatch = null, this.inlineContent = null, this.isBlock = !(r.inline || e == "text"), this.isText = e == "text";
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
    return !e && this.defaultAttrs ? this.defaultAttrs : Ic(this.attrs, e);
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
    return new Ur(this, this.computeAttrs(e), me.from(n), Rt.setFrom(r));
  }
  /**
  Like [`create`](https://prosemirror.net/docs/ref/#model.NodeType.create), but check the given content
  against the node type's content restrictions, and throw an error
  if it doesn't match.
  */
  createChecked(e = null, n, r) {
    return n = me.from(n), this.checkContent(n), new Ur(this, this.computeAttrs(e), n, Rt.setFrom(r));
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
    return o ? new Ur(this, e, n.append(o), Rt.setFrom(r)) : null;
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
    return n ? n.length ? n : Rt.none : e;
  }
  /**
  @internal
  */
  static compile(e, n) {
    let r = /* @__PURE__ */ Object.create(null);
    e.forEach((o, s) => r[o] = new Ro(o, n, s));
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
function _h(t, e, n) {
  let r = n.split("|");
  return (i) => {
    let o = i === null ? "null" : typeof i;
    if (r.indexOf(o) < 0)
      throw new RangeError(`Expected value of type ${r} for attribute ${e} on type ${t}, got ${o}`);
  };
}
class jh {
  constructor(e, n, r) {
    this.hasDefault = Object.prototype.hasOwnProperty.call(r, "default"), this.default = r.default, this.validate = typeof r.validate == "string" ? _h(e, n, r.validate) : r.validate;
  }
  get isRequired() {
    return !this.hasDefault;
  }
}
class qo {
  /**
  @internal
  */
  constructor(e, n, r, i) {
    this.name = e, this.rank = n, this.schema = r, this.spec = i, this.attrs = $c(e, i.attrs), this.excluded = null;
    let o = Ac(this.attrs);
    this.instance = o ? new Rt(this, o) : null;
  }
  /**
  Create a mark of this type. `attrs` may be `null` or an object
  containing only some of the mark's attributes. The others, if
  they have defaults, will be added.
  */
  create(e = null) {
    return !e && this.instance ? this.instance : new Rt(this, Ic(this.attrs, e));
  }
  /**
  @internal
  */
  static compile(e, n) {
    let r = /* @__PURE__ */ Object.create(null), i = 0;
    return e.forEach((o, s) => r[o] = new qo(o, i++, n, s)), r;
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
class Wh {
  /**
  Construct a schema from a schema [specification](https://prosemirror.net/docs/ref/#model.SchemaSpec).
  */
  constructor(e) {
    this.linebreakReplacement = null, this.cached = /* @__PURE__ */ Object.create(null);
    let n = this.spec = {};
    for (let i in e)
      n[i] = e[i];
    n.nodes = sn.from(e.nodes), n.marks = sn.from(e.marks || {}), this.nodes = Ro.compile(this.spec.nodes, this), this.marks = qo.compile(this.spec.marks, this);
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
      o.markSet = a == "_" ? null : a ? Ba(this, a.split(" ")) : a == "" || !o.inlineContent ? [] : null;
    }
    for (let i in this.marks) {
      let o = this.marks[i], s = o.spec.excludes;
      o.excluded = s == null ? [o] : s == "" ? [] : Ba(this, s.split(" "));
    }
    this.nodeFromJSON = (i) => Ur.fromJSON(this, i), this.markFromJSON = (i) => Rt.fromJSON(this, i), this.topNodeType = this.nodes[this.spec.topNode || "doc"], this.cached.wrappings = /* @__PURE__ */ Object.create(null);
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
    else if (e instanceof Ro) {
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
    return new $o(r, r.defaultAttrs, e, Rt.setFrom(n));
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
function Ba(t, e) {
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
function qh(t) {
  return t.tag != null;
}
function Vh(t) {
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
      if (qh(i))
        this.tags.push(i);
      else if (Vh(i)) {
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
    let r = new Ha(this, n, !1);
    return r.addAll(e, Rt.none, n.from, n.to), r.finish();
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
    let r = new Ha(this, n, !0);
    return r.addAll(e, Rt.none, n.from, n.to), De.maxOpen(r.finish());
  }
  /**
  @internal
  */
  matchTag(e, n, r) {
    for (let i = r ? this.tags.indexOf(r) + 1 : 0; i < this.tags.length; i++) {
      let o = this.tags[i];
      if (Gh(e, o.tag) && (o.namespace === void 0 || e.namespaceURI == o.namespace) && (!o.context || n.matchesContext(o.context))) {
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
        r(s = _a(s)), s.mark || s.ignore || s.clearMark || (s.mark = i);
      });
    }
    for (let i in e.nodes) {
      let o = e.nodes[i].spec.parseDOM;
      o && o.forEach((s) => {
        r(s = _a(s)), s.node || s.ignore || s.mark || (s.node = i);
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
const Rc = {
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
}, Yh = {
  head: !0,
  noscript: !0,
  object: !0,
  script: !0,
  style: !0,
  title: !0
}, Dc = { ol: !0, ul: !0 }, Ri = 1, ks = 2, Ci = 4;
function Ka(t, e, n) {
  return e != null ? (e ? Ri : 0) | (e === "full" ? ks : 0) : t && t.whitespace == "pre" ? Ri | ks : n & ~Ci;
}
class lo {
  constructor(e, n, r, i, o, s) {
    this.type = e, this.attrs = n, this.marks = r, this.solid = i, this.options = s, this.content = [], this.activeMarks = Rt.none, this.match = o || (s & Ci ? null : e.contentMatch);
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
    if (!(this.options & Ri)) {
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
    return this.type ? this.type.inlineContent : this.content.length ? this.content[0].isInline : e.parentNode && !Rc.hasOwnProperty(e.parentNode.nodeName.toLowerCase());
  }
}
class Ha {
  constructor(e, n, r) {
    this.parser = e, this.options = n, this.isOpen = r, this.open = 0, this.localPreserveWS = !1;
    let i = n.topNode, o, s = Ka(null, n.preserveWhitespace, 0) | (r ? Ci : 0);
    i ? o = new lo(i.type, i.attrs, Rt.none, !0, n.topMatch || i.type.contentMatch, s) : r ? o = new lo(null, null, Rt.none, !0, null, s) : o = new lo(e.schema.topNodeType, null, Rt.none, !0, null, s), this.nodes = [o], this.find = n.findPositions, this.needsBlock = !1;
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
    let r = e.nodeValue, i = this.top, o = i.options & ks ? "full" : this.localPreserveWS || (i.options & Ri) > 0, { schema: s } = this.parser;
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
    Dc.hasOwnProperty(s) && this.parser.normalizeLists && Uh(e);
    let l = this.options.ruleFromNode && this.options.ruleFromNode(e) || (a = this.parser.matchTag(e, this, r));
    e: if (l ? l.ignore : Yh.hasOwnProperty(s))
      this.findInside(e), this.ignoreFallback(e, n);
    else if (!l || l.skip || l.closeParent) {
      l && l.closeParent ? this.open = Math.max(0, this.open - 1) : l && l.skip.nodeType && (e = l.skip);
      let c, u = this.needsBlock;
      if (Rc.hasOwnProperty(s))
        o.content.length && o.content[0].isInline && this.open && (this.open--, o = this.top), c = !0, o.type || (this.needsBlock = !0);
      else if (!e.firstChild) {
        this.leafFallback(e, n);
        break e;
      }
      let d = l && l.skip ? n : this.readStyles(e, n);
      d && this.addAll(e, d), c && this.sync(o), this.needsBlock = u;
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
      let s = Rt.none;
      for (let a of i.concat(e.marks))
        (o.type ? o.type.allowsMarkType(a.type) : ja(a.type, e.type)) && (s = a.addToSet(s));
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
    let a = Ka(e, o, s.options);
    s.options & Ci && s.content.length == 0 && (a |= Ci);
    let l = Rt.none;
    return r = r.filter((c) => (s.type ? s.type.allowsMarkType(c.type) : ja(c.type, e)) ? (l = c.addToSet(l), !1) : !0), this.nodes.push(new lo(e, n, l, i, null, a)), this.open++, r;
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
      this.localPreserveWS && (this.nodes[n].options |= Ri);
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
function Uh(t) {
  for (let e = t.firstChild, n = null; e; e = e.nextSibling) {
    let r = e.nodeType == 1 ? e.nodeName.toLowerCase() : null;
    r && Dc.hasOwnProperty(r) && n ? (n.appendChild(e), e = n) : r == "li" ? n = e : r && (n = null);
  }
}
function Gh(t, e) {
  return (t.matches || t.msMatchesSelector || t.webkitMatchesSelector || t.mozMatchesSelector).call(t, e);
}
function _a(t) {
  let e = {};
  for (let n in t)
    e[n] = t[n];
  return e;
}
function ja(t, e) {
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
const Pc = 65535, Lc = Math.pow(2, 16);
function Jh(t, e) {
  return t + e * Lc;
}
function Wa(t) {
  return t & Pc;
}
function Xh(t) {
  return (t - (t & Pc)) / Lc;
}
const zc = 1, Oc = 2, bo = 4, Fc = 8;
class Ss {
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
    return (this.delInfo & Fc) > 0;
  }
  /**
  Tells you whether the token before the mapped position was deleted.
  */
  get deletedBefore() {
    return (this.delInfo & (zc | bo)) > 0;
  }
  /**
  True when the token after the mapped position was deleted.
  */
  get deletedAfter() {
    return (this.delInfo & (Oc | bo)) > 0;
  }
  /**
  Tells whether any of the steps mapped through deletes across the
  position (including both the token before and after the
  position).
  */
  get deletedAcross() {
    return (this.delInfo & bo) > 0;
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
    let n = 0, r = Wa(e);
    if (!this.inverted)
      for (let i = 0; i < r; i++)
        n += this.ranges[i * 3 + 2] - this.ranges[i * 3 + 1];
    return this.ranges[r * 3] + n + Xh(e);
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
      let c = this.ranges[a + o], u = this.ranges[a + s], d = l + c;
      if (e <= d) {
        let f = c ? e == l ? -1 : e == d ? 1 : n : n, h = l + i + (f < 0 ? 0 : u);
        if (r)
          return h;
        let m = e == (n < 0 ? l : d) ? null : Jh(a / 3, e - l), g = e == l ? Oc : e == d ? zc : bo;
        return (n < 0 ? e != l : e != d) && (g |= Fc), new Ss(h, g, m);
      }
      i += u - c;
    }
    return r ? e + i : new Ss(e + i, 0, null);
  }
  /**
  @internal
  */
  touches(e, n) {
    let r = 0, i = Wa(n), o = this.inverted ? 2 : 1, s = this.inverted ? 1 : 2;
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
class Do {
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
    return new Do(this._maps, this.mirror, e, n);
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
    let e = new Do();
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
    return r ? e : new Ss(e, i, null);
  }
}
const ns = /* @__PURE__ */ Object.create(null);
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
    let r = ns[n.stepType];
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
    if (e in ns)
      throw new RangeError("Duplicate use of step JSON ID " + e);
    return ns[e] = n, n.prototype.jsonID = e, n;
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
      if (o instanceof Ii)
        return Ut.fail(o.message);
      throw o;
    }
  }
}
function Zs(t, e, n) {
  let r = [];
  for (let i = 0; i < t.childCount; i++) {
    let o = t.child(i);
    o.content.size && (o = o.copy(Zs(o.content, e, o))), o.isInline && (o = e(o, n, i)), r.push(o);
  }
  return me.fromArray(r);
}
class ar extends fn {
  /**
  Create a mark step.
  */
  constructor(e, n, r) {
    super(), this.from = e, this.to = n, this.mark = r;
  }
  apply(e) {
    let n = e.slice(this.from, this.to), r = e.resolve(this.from), i = r.node(r.sharedDepth(this.to)), o = new De(Zs(n.content, (s, a) => !s.isAtom || !a.type.allowsMarkType(this.mark.type) ? s : s.mark(this.mark.addToSet(s.marks)), i), n.openStart, n.openEnd);
    return Ut.fromReplace(e, this.from, this.to, o);
  }
  invert() {
    return new Ln(this.from, this.to, this.mark);
  }
  map(e) {
    let n = e.mapResult(this.from, 1), r = e.mapResult(this.to, -1);
    return n.deleted && r.deleted || n.pos >= r.pos ? null : new ar(n.pos, r.pos, this.mark);
  }
  merge(e) {
    return e instanceof ar && e.mark.eq(this.mark) && this.from <= e.to && this.to >= e.from ? new ar(Math.min(this.from, e.from), Math.max(this.to, e.to), this.mark) : null;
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
    return new ar(n.from, n.to, e.markFromJSON(n.mark));
  }
}
fn.jsonID("addMark", ar);
class Ln extends fn {
  /**
  Create a mark-removing step.
  */
  constructor(e, n, r) {
    super(), this.from = e, this.to = n, this.mark = r;
  }
  apply(e) {
    let n = e.slice(this.from, this.to), r = new De(Zs(n.content, (i) => i.mark(this.mark.removeFromSet(i.marks)), e), n.openStart, n.openEnd);
    return Ut.fromReplace(e, this.from, this.to, r);
  }
  invert() {
    return new ar(this.from, this.to, this.mark);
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
class lr extends fn {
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
            return new lr(this.pos, n.marks[i]);
        return new lr(this.pos, this.mark);
      }
    }
    return new Ir(this.pos, this.mark);
  }
  map(e) {
    let n = e.mapResult(this.pos, 1);
    return n.deletedAfter ? null : new lr(n.pos, this.mark);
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
    return new lr(n.pos, e.markFromJSON(n.mark));
  }
}
fn.jsonID("addNodeMark", lr);
class Ir extends fn {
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
    return !n || !this.mark.isInSet(n.marks) ? this : new lr(this.pos, this.mark);
  }
  map(e) {
    let n = e.mapResult(this.pos, 1);
    return n.deletedAfter ? null : new Ir(n.pos, this.mark);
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
    return new Ir(n.pos, e.markFromJSON(n.mark));
  }
}
fn.jsonID("removeNodeMark", Ir);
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
    return this.structure && Ns(e, this.from, this.to) ? Ut.fail("Structure replace would overwrite content") : Ut.fromReplace(e, this.from, this.to, this.slice);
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
    if (this.structure && (Ns(e, this.from, this.gapFrom) || Ns(e, this.gapTo, this.to)))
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
function Ns(t, e, n) {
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
function Qh(t, e, n, r) {
  let i = [], o = [], s, a;
  t.doc.nodesBetween(e, n, (l, c, u) => {
    if (!l.isInline)
      return;
    let d = l.marks;
    if (!r.isInSet(d) && u.type.allowsMarkType(r.type)) {
      let f = Math.max(c, e), h = Math.min(c + l.nodeSize, n), m = r.addToSet(d);
      for (let g = 0; g < d.length; g++)
        d[g].isInSet(m) || (s && s.to == f && s.mark.eq(d[g]) ? s.to = h : i.push(s = new Ln(f, h, d[g])));
      a && a.to == f ? a.to = h : o.push(a = new ar(f, h, r));
    }
  }), i.forEach((l) => t.step(l)), o.forEach((l) => t.step(l));
}
function Zh(t, e, n, r) {
  let i = [], o = 0;
  t.doc.nodesBetween(e, n, (s, a) => {
    if (!s.isInline)
      return;
    o++;
    let l = null;
    if (r instanceof qo) {
      let c = s.marks, u;
      for (; u = r.isInSet(c); )
        (l || (l = [])).push(u), c = u.removeFromSet(c);
    } else r ? r.isInSet(s.marks) && (l = [r]) : l = s.marks;
    if (l && l.length) {
      let c = Math.min(a + s.nodeSize, n);
      for (let u = 0; u < l.length; u++) {
        let d = l[u], f;
        for (let h = 0; h < i.length; h++) {
          let m = i[h];
          m.step == o - 1 && d.eq(i[h].style) && (f = m);
        }
        f ? (f.to = c, f.step = o) : i.push({ style: d, from: Math.max(a, e), to: c, step: o });
      }
    }
  }), i.forEach((s) => t.step(new Ln(s.from, s.to, s.style)));
}
function ea(t, e, n, r = n.contentMatch, i = !0) {
  let o = t.doc.nodeAt(e), s = [], a = e + 1;
  for (let l = 0; l < o.childCount; l++) {
    let c = o.child(l), u = a + c.nodeSize, d = r.matchType(c.type);
    if (!d)
      s.push(new Yt(a, u, De.empty));
    else {
      r = d;
      for (let f = 0; f < c.marks.length; f++)
        n.allowsMarkType(c.marks[f].type) || t.step(new Ln(a, u, c.marks[f]));
      if (i && c.isText && n.whitespace != "pre") {
        let f, h = /\r?\n|\r/g, m;
        for (; f = h.exec(c.text); )
          m || (m = new De(me.from(n.schema.text(" ", n.allowedMarks(c.marks))), 0, 0)), s.push(new Yt(a + f.index, a + f.index + f[0].length, m));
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
function ep(t, e, n) {
  return (e == 0 || t.canReplace(e, t.childCount)) && (n == t.childCount || t.canReplace(0, n));
}
function fi(t) {
  let n = t.parent.content.cutByIndex(t.startIndex, t.endIndex);
  for (let r = t.depth, i = 0, o = 0; ; --r) {
    let s = t.$from.node(r), a = t.$from.index(r) + i, l = t.$to.indexAfter(r) - o;
    if (r < t.depth && s.canReplace(a, l, n))
      return r;
    if (r == 0 || s.type.spec.isolating || !ep(s, a, l))
      break;
    a && (i = 1), l < s.childCount && (o = 1);
  }
  return null;
}
function tp(t, e, n) {
  let { $from: r, $to: i, depth: o } = e, s = r.before(o + 1), a = i.after(o + 1), l = s, c = a, u = me.empty, d = 0;
  for (let m = o, g = !1; m > n; m--)
    g || r.index(m) > 0 ? (g = !0, u = me.from(r.node(m).copy(u)), d++) : l--;
  let f = me.empty, h = 0;
  for (let m = o, g = !1; m > n; m--)
    g || i.after(m + 1) < i.end(m) ? (g = !0, f = me.from(i.node(m).copy(f)), h++) : c++;
  t.step(new nn(l, c, s, a, new De(u.append(f), d, h), u.size - d, !0));
}
function Bc(t, e, n = null, r = t) {
  let i = np(t, e), o = i && rp(r, e);
  return o ? i.map(qa).concat({ type: e, attrs: n }).concat(o.map(qa)) : null;
}
function qa(t) {
  return { type: t, attrs: null };
}
function np(t, e) {
  let { parent: n, startIndex: r, endIndex: i } = t, o = n.contentMatchAt(r).findWrapping(e);
  if (!o)
    return null;
  let s = o.length ? o[0] : e;
  return n.canReplaceWith(r, i, s) ? o : null;
}
function rp(t, e) {
  let { parent: n, startIndex: r, endIndex: i } = t, o = n.child(r), s = e.contentMatch.findWrapping(o.type);
  if (!s)
    return null;
  let l = (s.length ? s[s.length - 1] : e).contentMatch;
  for (let c = r; l && c < i; c++)
    l = l.matchType(n.child(c).type);
  return !l || !l.validEnd ? null : s;
}
function ip(t, e, n) {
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
function op(t, e, n, r, i) {
  if (!r.isTextblock)
    throw new RangeError("Type given to setBlockType should be a textblock");
  let o = t.steps.length;
  t.doc.nodesBetween(e, n, (s, a) => {
    let l = typeof i == "function" ? i(s) : i;
    if (s.isTextblock && !s.hasMarkup(r, l) && sp(t.doc, t.mapping.slice(o).map(a), r)) {
      let c = null;
      if (r.schema.linebreakReplacement) {
        let h = r.whitespace == "pre", m = !!r.contentMatch.matchType(r.schema.linebreakReplacement);
        h && !m ? c = !1 : !h && m && (c = !0);
      }
      c === !1 && Hc(t, s, a, o), ea(t, t.mapping.slice(o).map(a, 1), r, void 0, c === null);
      let u = t.mapping.slice(o), d = u.map(a, 1), f = u.map(a + s.nodeSize, 1);
      return t.step(new nn(d, f, d + 1, f - 1, new De(me.from(r.create(l, null, s.marks)), 0, 0), 1, !0)), c === !0 && Kc(t, s, a, o), !1;
    }
  });
}
function Kc(t, e, n, r) {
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
function Hc(t, e, n, r) {
  e.forEach((i, o) => {
    if (i.type == i.type.schema.linebreakReplacement) {
      let s = t.mapping.slice(r).map(n + 1 + o);
      t.replaceWith(s, s + 1, e.type.schema.text(`
`));
    }
  });
}
function sp(t, e, n) {
  let r = t.resolve(e), i = r.index();
  return r.parent.canReplaceWith(i, i + 1, n);
}
function ap(t, e, n, r, i) {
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
    let d = i.node(c), f = i.index(c);
    if (d.type.spec.isolating)
      return !1;
    let h = d.content.cutByIndex(f, d.childCount), m = r && r[u + 1];
    m && (h = h.replaceChild(0, m.type.create(m.attrs)));
    let g = r && r[u] || d;
    if (!d.canReplace(f + 1, d.childCount) || !g.type.validContent(h))
      return !1;
  }
  let a = i.indexAfter(o), l = r && r[0];
  return i.node(o).canReplaceWith(a, a, l ? l.type : i.node(o + 1).type);
}
function lp(t, e, n = 1, r) {
  let i = t.doc.resolve(e), o = me.empty, s = me.empty;
  for (let a = i.depth, l = i.depth - n, c = n - 1; a > l; a--, c--) {
    o = me.from(i.node(a).copy(o));
    let u = r && r[c];
    s = me.from(u ? u.type.create(u.attrs, s) : i.node(a).copy(s));
  }
  t.step(new Yt(e, e, new De(o.append(s), n, n), !0));
}
function Dr(t, e) {
  let n = t.resolve(e), r = n.index();
  return _c(n.nodeBefore, n.nodeAfter) && n.parent.canReplace(r, r + 1);
}
function cp(t, e) {
  e.content.size || t.type.compatibleContent(e.type);
  let n = t.contentMatchAt(t.childCount), { linebreakReplacement: r } = t.type.schema;
  for (let i = 0; i < e.childCount; i++) {
    let o = e.child(i), s = o.type == r ? t.type.schema.nodes.text : o.type;
    if (n = n.matchType(s), !n || !t.type.allowsMarks(o.marks))
      return !1;
  }
  return n.validEnd;
}
function _c(t, e) {
  return !!(t && e && !t.isLeaf && cp(t, e));
}
function Vo(t, e, n = -1) {
  let r = t.resolve(e);
  for (let i = r.depth; ; i--) {
    let o, s, a = r.index(i);
    if (i == r.depth ? (o = r.nodeBefore, s = r.nodeAfter) : n > 0 ? (o = r.node(i + 1), a++, s = r.node(i).maybeChild(a)) : (o = r.node(i).maybeChild(a - 1), s = r.node(i + 1)), o && !o.isTextblock && _c(o, s) && r.node(i).canReplace(a, a + 1))
      return e;
    if (i == 0)
      break;
    e = n < 0 ? r.before(i) : r.after(i);
  }
}
function up(t, e, n) {
  let r = null, { linebreakReplacement: i } = t.doc.type.schema, o = t.doc.resolve(e - n), s = o.node().type;
  if (i && s.inlineContent) {
    let u = s.whitespace == "pre", d = !!s.contentMatch.matchType(i);
    u && !d ? r = !1 : !u && d && (r = !0);
  }
  let a = t.steps.length;
  if (r === !1) {
    let u = t.doc.resolve(e + n);
    Hc(t, u.node(), u.before(), a);
  }
  s.inlineContent && ea(t, e + n - 1, s, o.node().contentMatchAt(o.index()), r == null);
  let l = t.mapping.slice(a), c = l.map(e - n);
  if (t.step(new Yt(c, l.map(e + n, -1), De.empty, !0)), r === !0) {
    let u = t.doc.resolve(c);
    Kc(t, u.node(), u.before(), t.steps.length);
  }
  return t;
}
function dp(t, e, n) {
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
function Yo(t, e, n = e, r = De.empty) {
  if (e == n && !r.size)
    return null;
  let i = t.resolve(e), o = t.resolve(n);
  return jc(i, o, r) ? new Yt(e, n, r) : new fp(i, o, r).fit();
}
function jc(t, e, n) {
  return !n.openStart && !n.openEnd && t.start() == e.start() && t.parent.canReplace(t.index(), e.index(), n.content);
}
class fp {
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
        r ? (o = rs(this.unplaced.content, r - 1).firstChild, i = o.content) : i = this.unplaced.content;
        let s = i.firstChild;
        for (let a = this.depth; a >= 0; a--) {
          let { type: l, match: c } = this.frontier[a], u, d = null;
          if (n == 1 && (s ? c.matchType(s.type) || (d = c.fillBefore(me.from(s), !1)) : o && l.compatibleContent(o.type)))
            return { sliceDepth: r, frontierDepth: a, parent: o, inject: d };
          if (n == 2 && s && (u = c.findWrapping(s.type)))
            return { sliceDepth: r, frontierDepth: a, parent: o, wrap: u };
          if (o && c.matchType(o.type))
            break;
        }
      }
  }
  openMore() {
    let { content: e, openStart: n, openEnd: r } = this.unplaced, i = rs(e, n);
    return !i.childCount || i.firstChild.isLeaf ? !1 : (this.unplaced = new De(e, n + 1, Math.max(r, i.size + n >= e.size - r ? n + 1 : 0)), !0);
  }
  dropNode() {
    let { content: e, openStart: n, openEnd: r } = this.unplaced, i = rs(e, n);
    if (i.childCount <= 1 && n > 0) {
      let o = e.size - n <= n + i.size;
      this.unplaced = new De(xi(e, n - 1, 1), n - 1, o ? n - 1 : r);
    } else
      this.unplaced = new De(xi(e, n, 1), n, r);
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
    let s = this.unplaced, a = r ? r.content : s.content, l = s.openStart - e, c = 0, u = [], { match: d, type: f } = this.frontier[n];
    if (i) {
      for (let g = 0; g < i.childCount; g++)
        u.push(i.child(g));
      d = d.matchFragment(i);
    }
    let h = a.size + e - (s.content.size - s.openEnd);
    for (; c < a.childCount; ) {
      let g = a.child(c), y = d.matchType(g.type);
      if (!y)
        break;
      c++, (c > 1 || l == 0 || g.content.size) && (d = y, u.push(Wc(g.mark(f.allowedMarks(g.marks)), c == 1 ? l : 0, c == a.childCount ? h : -1)));
    }
    let m = c == a.childCount;
    m || (h = -1), this.placed = wi(this.placed, n, me.from(u)), this.frontier[n].match = d, m && h < 0 && r && r.type == this.frontier[this.depth].type && this.frontier.length > 1 && this.closeFrontierNode();
    for (let g = 0, y = a; g < h; g++) {
      let v = y.lastChild;
      this.frontier.push({ type: v.type, match: v.contentMatchAt(v.childCount) }), y = v.content;
    }
    this.unplaced = m ? e == 0 ? De.empty : new De(xi(s.content, e - 1, 1), e - 1, h < 0 ? s.openEnd : e - 1) : new De(xi(s.content, e, c), s.openStart, s.openEnd);
  }
  mustMoveInline() {
    if (!this.$to.parent.isTextblock)
      return -1;
    let e = this.frontier[this.depth], n;
    if (!e.type.isTextblock || !is(this.$to, this.$to.depth, e.type, e.match, !1) || this.$to.depth == this.depth && (n = this.findCloseLevel(this.$to)) && n.depth == this.depth)
      return -1;
    let { depth: r } = this.$to, i = this.$to.after(r);
    for (; r > 1 && i == this.$to.end(--r); )
      ++i;
    return i;
  }
  findCloseLevel(e) {
    e: for (let n = Math.min(this.depth, e.depth); n >= 0; n--) {
      let { match: r, type: i } = this.frontier[n], o = n < e.depth && e.end(n + 1) == e.pos + (e.depth - (n + 1)), s = is(e, n, i, r, o);
      if (s) {
        for (let a = n - 1; a >= 0; a--) {
          let { match: l, type: c } = this.frontier[a], u = is(e, a, c, l, !0);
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
    n.fit.childCount && (this.placed = wi(this.placed, n.depth, n.fit)), e = n.move;
    for (let r = n.depth + 1; r <= e.depth; r++) {
      let i = e.node(r), o = i.type.contentMatch.fillBefore(i.content, !0, e.index(r));
      this.openFrontierNode(i.type, i.attrs, o);
    }
    return e;
  }
  openFrontierNode(e, n = null, r) {
    let i = this.frontier[this.depth];
    i.match = i.match.matchType(e), this.placed = wi(this.placed, this.depth, me.from(e.create(n, r))), this.frontier.push({ type: e, match: e.contentMatch });
  }
  closeFrontierNode() {
    let n = this.frontier.pop().match.fillBefore(me.empty, !0);
    n.childCount && (this.placed = wi(this.placed, this.frontier.length, n));
  }
}
function xi(t, e, n) {
  return e == 0 ? t.cutByIndex(n, t.childCount) : t.replaceChild(0, t.firstChild.copy(xi(t.firstChild.content, e - 1, n)));
}
function wi(t, e, n) {
  return e == 0 ? t.append(n) : t.replaceChild(t.childCount - 1, t.lastChild.copy(wi(t.lastChild.content, e - 1, n)));
}
function rs(t, e) {
  for (let n = 0; n < e; n++)
    t = t.firstChild.content;
  return t;
}
function Wc(t, e, n) {
  if (e <= 0)
    return t;
  let r = t.content;
  return e > 1 && (r = r.replaceChild(0, Wc(r.firstChild, e - 1, r.childCount == 1 ? n - 1 : 0))), e > 0 && (r = t.type.contentMatch.fillBefore(r).append(r), n <= 0 && (r = r.append(t.type.contentMatch.matchFragment(r).fillBefore(me.empty, !0)))), t.copy(r);
}
function is(t, e, n, r, i) {
  let o = t.node(e), s = i ? t.indexAfter(e) : t.index(e);
  if (s == o.childCount && !n.compatibleContent(o.type))
    return null;
  let a = r.fillBefore(o.content, !0, s);
  return a && !hp(n, o.content, s) ? a : null;
}
function hp(t, e, n) {
  for (let r = n; r < e.childCount; r++)
    if (!t.allowsMarks(e.child(r).marks))
      return !0;
  return !1;
}
function pp(t) {
  return t.spec.defining || t.spec.definingForContent;
}
function mp(t, e, n, r) {
  if (!r.size)
    return t.deleteRange(e, n);
  let i = t.doc.resolve(e), o = t.doc.resolve(n);
  if (jc(i, o, r))
    return t.step(new Yt(e, n, r));
  let s = Vc(i, o);
  s[s.length - 1] == 0 && s.pop();
  let a = -(i.depth + 1);
  s.unshift(a);
  for (let f = i.depth, h = i.pos - 1; f > 0; f--, h--) {
    let m = i.node(f).type.spec;
    if (m.defining || m.definingAsContext || m.isolating)
      break;
    s.indexOf(f) > -1 ? a = f : i.before(f) == h && s.splice(1, 0, -f);
  }
  let l = s.indexOf(a), c = [], u = r.openStart;
  for (let f = r.content, h = 0; ; h++) {
    let m = f.firstChild;
    if (c.push(m), h == r.openStart)
      break;
    f = m.content;
  }
  for (let f = u - 1; f >= 0; f--) {
    let h = c[f], m = pp(h.type);
    if (m && !h.sameMarkup(i.node(Math.abs(a) - 1)))
      u = f;
    else if (m || !h.type.isTextblock)
      break;
  }
  for (let f = r.openStart; f >= 0; f--) {
    let h = (f + u + 1) % (r.openStart + 1), m = c[h];
    if (m)
      for (let g = 0; g < s.length; g++) {
        let y = s[(g + l) % s.length], v = !0;
        y < 0 && (v = !1, y = -y);
        let x = i.node(y - 1), w = i.index(y - 1);
        if (x.canReplaceWith(w, w, m.type, m.marks))
          return t.replace(i.before(y), v ? o.after(y) : n, new De(qc(r.content, 0, r.openStart, h), h, r.openEnd));
      }
  }
  let d = t.steps.length;
  for (let f = s.length - 1; f >= 0 && (t.replace(e, n, r), !(t.steps.length > d)); f--) {
    let h = s[f];
    h < 0 || (e = i.before(h), n = o.after(h));
  }
}
function qc(t, e, n, r, i) {
  if (e < n) {
    let o = t.firstChild;
    t = t.replaceChild(0, o.copy(qc(o.content, e + 1, n, r, o)));
  }
  if (e > r) {
    let o = i.contentMatchAt(0), s = o.fillBefore(t).append(t);
    t = s.append(o.matchFragment(s).fillBefore(me.empty, !0));
  }
  return t;
}
function gp(t, e, n, r) {
  if (!r.isInline && e == n && t.doc.resolve(e).parent.content.size) {
    let i = dp(t.doc, e, r.type);
    i != null && (e = n = i);
  }
  t.replaceRange(e, n, new De(me.from(r), 0, 0));
}
function yp(t, e, n) {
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
  let o = Vc(r, i);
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
function Vc(t, e) {
  let n = [], r = Math.min(t.depth, e.depth);
  for (let i = r; i >= 0; i--) {
    let o = t.start(i);
    if (o < t.pos - (t.depth - i) || e.end(i) > e.pos + (e.depth - i) || t.node(i).type.spec.isolating || e.node(i).type.spec.isolating)
      break;
    (o == e.start(i) || i == t.depth && i == e.depth && t.parent.inlineContent && e.parent.inlineContent && i && e.start(i - 1) == o - 1) && n.push(i);
  }
  return n;
}
class Jr extends fn {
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
    return new Jr(this.pos, this.attr, e.nodeAt(this.pos).attrs[this.attr]);
  }
  map(e) {
    let n = e.mapResult(this.pos, 1);
    return n.deletedAfter ? null : new Jr(n.pos, this.attr, this.value);
  }
  toJSON() {
    return { stepType: "attr", pos: this.pos, attr: this.attr, value: this.value };
  }
  static fromJSON(e, n) {
    if (typeof n.pos != "number" || typeof n.attr != "string")
      throw new RangeError("Invalid input for AttrStep.fromJSON");
    return new Jr(n.pos, n.attr, n.value);
  }
}
fn.jsonID("attr", Jr);
class Di extends fn {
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
    return new Di(this.attr, e.attrs[this.attr]);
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
    return new Di(n.attr, n.value);
  }
}
fn.jsonID("docAttr", Di);
let ti = class extends Error {
};
ti = function t(e) {
  let n = Error.call(this, e);
  return n.__proto__ = t.prototype, n;
};
ti.prototype = Object.create(Error.prototype);
ti.prototype.constructor = ti;
ti.prototype.name = "TransformError";
class vp {
  /**
  Create a transform that starts with the given document.
  */
  constructor(e) {
    this.doc = e, this.steps = [], this.docs = [], this.mapping = new Do();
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
      throw new ti(n.failed);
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
    let i = Yo(this.doc, e, n, r);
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
    return mp(this, e, n, r), this;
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
    return gp(this, e, n, r), this;
  }
  /**
  Delete the given range, expanding it to cover fully covered
  parent nodes until a valid replace is found.
  */
  deleteRange(e, n) {
    return yp(this, e, n), this;
  }
  /**
  Split the content in the given range off from its parent, if there
  is sibling content before or after it, and move it up the tree to
  the depth specified by `target`. You'll probably want to use
  [`liftTarget`](https://prosemirror.net/docs/ref/#transform.liftTarget) to compute `target`, to make
  sure the lift is valid.
  */
  lift(e, n) {
    return tp(this, e, n), this;
  }
  /**
  Join the blocks around the given position. If depth is 2, their
  last and first siblings are also joined, and so on.
  */
  join(e, n = 1) {
    return up(this, e, n), this;
  }
  /**
  Wrap the given [range](https://prosemirror.net/docs/ref/#model.NodeRange) in the given set of wrappers.
  The wrappers are assumed to be valid in this position, and should
  probably be computed with [`findWrapping`](https://prosemirror.net/docs/ref/#transform.findWrapping).
  */
  wrap(e, n) {
    return ip(this, e, n), this;
  }
  /**
  Set the type of all textblocks (partly) between `from` and `to` to
  the given node type with the given attributes.
  */
  setBlockType(e, n = e, r, i = null) {
    return op(this, e, n, r, i), this;
  }
  /**
  Change the type, attributes, and/or marks of the node at `pos`.
  When `type` isn't given, the existing node type is preserved,
  */
  setNodeMarkup(e, n, r = null, i) {
    return ap(this, e, n, r, i), this;
  }
  /**
  Set a single attribute on a given node to a new value.
  The `pos` addresses the document content. Use `setDocAttribute`
  to set attributes on the document itself.
  */
  setNodeAttribute(e, n, r) {
    return this.step(new Jr(e, n, r)), this;
  }
  /**
  Set a single attribute on the document to a new value.
  */
  setDocAttribute(e, n) {
    return this.step(new Di(e, n)), this;
  }
  /**
  Add a mark to the node at position `pos`.
  */
  addNodeMark(e, n) {
    return this.step(new lr(e, n)), this;
  }
  /**
  Remove a mark (or all marks of the given type) from the node at
  position `pos`.
  */
  removeNodeMark(e, n) {
    let r = this.doc.nodeAt(e);
    if (!r)
      throw new RangeError("No node at position " + e);
    if (n instanceof Rt)
      n.isInSet(r.marks) && this.step(new Ir(e, n));
    else {
      let i = r.marks, o, s = [];
      for (; o = n.isInSet(i); )
        s.push(new Ir(e, o)), i = o.removeFromSet(i);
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
    return lp(this, e, n, r), this;
  }
  /**
  Add the given mark to the inline content between `from` and `to`.
  */
  addMark(e, n, r) {
    return Qh(this, e, n, r), this;
  }
  /**
  Remove marks from inline nodes between `from` and `to`. When
  `mark` is a single mark, remove precisely that mark. When it is
  a mark type, remove all marks of that type. When it is null,
  remove all marks of any type.
  */
  removeMark(e, n, r) {
    return Zh(this, e, n, r), this;
  }
  /**
  Removes all marks and nodes from the content of the node at
  `pos` that don't match the given new parent node type. Accepts
  an optional starting [content match](https://prosemirror.net/docs/ref/#model.ContentMatch) as
  third argument.
  */
  clearIncompatible(e, n, r) {
    return ea(this, e, n, r), this;
  }
}
const ss = /* @__PURE__ */ Object.create(null);
class Ft {
  /**
  Initialize a selection with the head and anchor and ranges. If no
  ranges are given, constructs a single range across `$anchor` and
  `$head`.
  */
  constructor(e, n, r) {
    this.$anchor = e, this.$head = n, this.ranges = r || [new bp(e.min(n), e.max(n))];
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
      e.replaceRange(u.map(l.pos), u.map(c.pos), a ? De.empty : n), a == 0 && Ua(e, o, (r ? r.isInline : i && i.isTextblock) ? -1 : 1);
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
      o ? e.deleteRange(c, u) : (e.replaceRangeWith(c, u, n), Ua(e, r, n.isInline ? -1 : 1));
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
    let i = e.parent.inlineContent ? new xn(e) : Br(e.node(0), e.parent, e.pos, e.index(), n, r);
    if (i)
      return i;
    for (let o = e.depth - 1; o >= 0; o--) {
      let s = n < 0 ? Br(e.node(0), e.node(o), e.before(o + 1), e.index(o), n, r) : Br(e.node(0), e.node(o), e.after(o + 1), e.index(o) + 1, n, r);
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
    return Br(e, e, 0, 0, 1) || new zn(e);
  }
  /**
  Find the cursor or leaf node selection closest to the end of the
  given document.
  */
  static atEnd(e) {
    return Br(e, e, e.content.size, e.childCount, -1) || new zn(e);
  }
  /**
  Deserialize the JSON representation of a selection. Must be
  implemented for custom classes (as a static class method).
  */
  static fromJSON(e, n) {
    if (!n || !n.type)
      throw new RangeError("Invalid input for Selection.fromJSON");
    let r = ss[n.type];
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
    if (e in ss)
      throw new RangeError("Duplicate use of selection JSON ID " + e);
    return ss[e] = n, n.prototype.jsonID = e, n;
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
class bp {
  /**
  Create a range.
  */
  constructor(e, n) {
    this.$from = e, this.$to = n;
  }
}
let Va = !1;
function Ya(t) {
  !Va && !t.parent.inlineContent && (Va = !0, console.warn("TextSelection endpoint not pointing into a node with inline content (" + t.parent.type.name + ")"));
}
class xn extends Ft {
  /**
  Construct a text selection between the given points.
  */
  constructor(e, n = e) {
    Ya(e), Ya(n), super(e, n);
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
    return new Uo(this.anchor, this.head);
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
class Uo {
  constructor(e, n) {
    this.anchor = e, this.head = n;
  }
  map(e) {
    return new Uo(e.map(this.anchor), e.map(this.head));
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
    return new ta(this.anchor);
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
class ta {
  constructor(e) {
    this.anchor = e;
  }
  map(e) {
    let { deleted: n, pos: r } = e.mapResult(this.anchor);
    return n ? new Uo(r, r) : new ta(r);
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
    return xp;
  }
}
Ft.jsonID("all", zn);
const xp = {
  map() {
    return this;
  },
  resolve(t) {
    return new zn(t);
  }
};
function Br(t, e, n, r, i, o = !1) {
  if (e.inlineContent)
    return xn.create(t, n);
  for (let s = r - (i > 0 ? 0 : 1); i > 0 ? s < e.childCount : s >= 0; s += i) {
    let a = e.child(s);
    if (a.isAtom) {
      if (!o && Dt.isSelectable(a))
        return Dt.create(t, n - (i < 0 ? a.nodeSize : 0));
    } else {
      let l = Br(t, a, n + i, i < 0 ? a.childCount : 0, i, o);
      if (l)
        return l;
    }
    n += a.nodeSize * i;
  }
  return null;
}
function Ua(t, e, n) {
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
function Ga(t, e) {
  return !e || !t ? t : t.bind(e);
}
class co {
  constructor(e, n, r) {
    this.name = e, this.init = Ga(n.init, r), this.apply = Ga(n.apply, r);
  }
}
new co("doc", {
  init(t) {
    return t.doc || t.schema.topNodeType.createAndFill();
  },
  apply(t) {
    return t.doc;
  }
}), new co("selection", {
  init(t, e) {
    return t.selection || Ft.atStart(e.doc);
  },
  apply(t) {
    return t.selection;
  }
}), new co("storedMarks", {
  init(t) {
    return t.storedMarks || null;
  },
  apply(t, e, n, r) {
    return r.selection.$cursor ? t.storedMarks : null;
  }
}), new co("scrollToSelection", {
  init() {
    return 0;
  },
  apply(t, e) {
    return t.scrolledIntoView ? e + 1 : e;
  }
});
const Yc = (t, e) => t.selection.empty ? !1 : (e && e(t.tr.deleteSelection().scrollIntoView()), !0);
function Uc(t, e) {
  let { $cursor: n } = t.selection;
  return !n || (e ? !e.endOfTextblock("backward", t) : n.parentOffset > 0) ? null : n;
}
const Gc = (t, e, n) => {
  let r = Uc(t, n);
  if (!r)
    return !1;
  let i = na(r);
  if (!i) {
    let s = r.blockRange(), a = s && fi(s);
    return a == null ? !1 : (e && e(t.tr.lift(s, a).scrollIntoView()), !0);
  }
  let o = i.nodeBefore;
  if (iu(t, i, e, -1))
    return !0;
  if (r.parent.content.size == 0 && (ni(o, "end") || Dt.isSelectable(o)))
    for (let s = r.depth; ; s--) {
      let a = Yo(t.doc, r.before(s), r.after(s), De.empty);
      if (a && a.slice.size < a.to - a.from) {
        if (e) {
          let l = t.tr.step(a);
          l.setSelection(ni(o, "end") ? Ft.findFrom(l.doc.resolve(l.mapping.map(i.pos, -1)), -1) : Dt.create(l.doc, i.pos - o.nodeSize)), e(l.scrollIntoView());
        }
        return !0;
      }
      if (s == 1 || r.node(s - 1).childCount > 1)
        break;
    }
  return o.isAtom && i.depth == r.depth - 1 ? (e && e(t.tr.delete(i.pos - o.nodeSize, i.pos).scrollIntoView()), !0) : !1;
}, wp = (t, e, n) => {
  let r = Uc(t, n);
  if (!r)
    return !1;
  let i = na(r);
  return i ? Jc(t, i, e) : !1;
}, kp = (t, e, n) => {
  let r = Qc(t, n);
  if (!r)
    return !1;
  let i = ra(r);
  return i ? Jc(t, i, e) : !1;
};
function Jc(t, e, n) {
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
  let c = Yo(t.doc, o, l, De.empty);
  if (!c || c.from != o || c instanceof Yt && c.slice.size >= l - o)
    return !1;
  if (n) {
    let u = t.tr.step(c);
    u.setSelection(xn.create(u.doc, o)), n(u.scrollIntoView());
  }
  return !0;
}
function ni(t, e, n = !1) {
  for (let r = t; r; r = e == "start" ? r.firstChild : r.lastChild) {
    if (r.isTextblock)
      return !0;
    if (n && r.childCount != 1)
      return !1;
  }
  return !1;
}
const Xc = (t, e, n) => {
  let { $head: r, empty: i } = t.selection, o = r;
  if (!i)
    return !1;
  if (r.parent.isTextblock) {
    if (n ? !n.endOfTextblock("backward", t) : r.parentOffset > 0)
      return !1;
    o = na(r);
  }
  let s = o && o.nodeBefore;
  return !s || !Dt.isSelectable(s) ? !1 : (e && e(t.tr.setSelection(Dt.create(t.doc, o.pos - s.nodeSize)).scrollIntoView()), !0);
};
function na(t) {
  if (!t.parent.type.spec.isolating)
    for (let e = t.depth - 1; e >= 0; e--) {
      if (t.index(e) > 0)
        return t.doc.resolve(t.before(e + 1));
      if (t.node(e).type.spec.isolating)
        break;
    }
  return null;
}
function Qc(t, e) {
  let { $cursor: n } = t.selection;
  return !n || (e ? !e.endOfTextblock("forward", t) : n.parentOffset < n.parent.content.size) ? null : n;
}
const Zc = (t, e, n) => {
  let r = Qc(t, n);
  if (!r)
    return !1;
  let i = ra(r);
  if (!i)
    return !1;
  let o = i.nodeAfter;
  if (iu(t, i, e, 1))
    return !0;
  if (r.parent.content.size == 0 && (ni(o, "start") || Dt.isSelectable(o))) {
    let s = Yo(t.doc, r.before(), r.after(), De.empty);
    if (s && s.slice.size < s.to - s.from) {
      if (e) {
        let a = t.tr.step(s);
        a.setSelection(ni(o, "start") ? Ft.findFrom(a.doc.resolve(a.mapping.map(i.pos)), 1) : Dt.create(a.doc, a.mapping.map(i.pos))), e(a.scrollIntoView());
      }
      return !0;
    }
  }
  return o.isAtom && i.depth == r.depth - 1 ? (e && e(t.tr.delete(i.pos, i.pos + o.nodeSize).scrollIntoView()), !0) : !1;
}, eu = (t, e, n) => {
  let { $head: r, empty: i } = t.selection, o = r;
  if (!i)
    return !1;
  if (r.parent.isTextblock) {
    if (n ? !n.endOfTextblock("forward", t) : r.parentOffset < r.parent.content.size)
      return !1;
    o = ra(r);
  }
  let s = o && o.nodeAfter;
  return !s || !Dt.isSelectable(s) ? !1 : (e && e(t.tr.setSelection(Dt.create(t.doc, o.pos)).scrollIntoView()), !0);
};
function ra(t) {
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
const Sp = (t, e) => {
  let n = t.selection, r = n instanceof Dt, i;
  if (r) {
    if (n.node.isTextblock || !Dr(t.doc, n.from))
      return !1;
    i = n.from;
  } else if (i = Vo(t.doc, n.from, -1), i == null)
    return !1;
  if (e) {
    let o = t.tr.join(i);
    r && o.setSelection(Dt.create(o.doc, i - t.doc.resolve(i).nodeBefore.nodeSize)), e(o.scrollIntoView());
  }
  return !0;
}, Np = (t, e) => {
  let n = t.selection, r;
  if (n instanceof Dt) {
    if (n.node.isTextblock || !Dr(t.doc, n.to))
      return !1;
    r = n.to;
  } else if (r = Vo(t.doc, n.to, 1), r == null)
    return !1;
  return e && e(t.tr.join(r).scrollIntoView()), !0;
}, Cp = (t, e) => {
  let { $from: n, $to: r } = t.selection, i = n.blockRange(r), o = i && fi(i);
  return o == null ? !1 : (e && e(t.tr.lift(i, o).scrollIntoView()), !0);
}, tu = (t, e) => {
  let { $head: n, $anchor: r } = t.selection;
  return !n.parent.type.spec.code || !n.sameParent(r) ? !1 : (e && e(t.tr.insertText(`
`).scrollIntoView()), !0);
};
function ia(t) {
  for (let e = 0; e < t.edgeCount; e++) {
    let { type: n } = t.edge(e);
    if (n.isTextblock && !n.hasRequiredAttrs())
      return n;
  }
  return null;
}
const Mp = (t, e) => {
  let { $head: n, $anchor: r } = t.selection;
  if (!n.parent.type.spec.code || !n.sameParent(r))
    return !1;
  let i = n.node(-1), o = n.indexAfter(-1), s = ia(i.contentMatchAt(o));
  if (!s || !i.canReplaceWith(o, o, s))
    return !1;
  if (e) {
    let a = n.after(), l = t.tr.replaceWith(a, a, s.createAndFill());
    l.setSelection(Ft.near(l.doc.resolve(a), 1)), e(l.scrollIntoView());
  }
  return !0;
}, nu = (t, e) => {
  let n = t.selection, { $from: r, $to: i } = n;
  if (n instanceof zn || r.parent.inlineContent || i.parent.inlineContent)
    return !1;
  let o = ia(i.parent.contentMatchAt(i.indexAfter()));
  if (!o || !o.isTextblock)
    return !1;
  if (e) {
    let s = (!r.parentOffset && i.index() < i.parent.childCount ? r : i).pos, a = t.tr.insert(s, o.createAndFill());
    a.setSelection(xn.create(a.doc, s + 1)), e(a.scrollIntoView());
  }
  return !0;
}, ru = (t, e) => {
  let { $cursor: n } = t.selection;
  if (!n || n.parent.content.size)
    return !1;
  if (n.depth > 1 && n.after() != n.end(-1)) {
    let o = n.before();
    if (Qn(t.doc, o))
      return e && e(t.tr.split(o).scrollIntoView()), !0;
  }
  let r = n.blockRange(), i = r && fi(r);
  return i == null ? !1 : (e && e(t.tr.lift(r, i).scrollIntoView()), !0);
};
function Tp(t) {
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
        c = i.end(h) == i.pos + (i.depth - h), u = i.start(h) == i.pos - (i.depth - h), l = ia(i.node(h - 1).contentMatchAt(i.indexAfter(h - 1))), s.unshift(c && l ? { type: l } : null), a = h;
        break;
      } else {
        if (h == 1)
          return !1;
        s.unshift(null);
      }
    let d = i.pos, f = Qn(r.doc, d, s.length, s);
    if (f || (s[0] = l ? { type: l } : null, f = Qn(r.doc, d, s.length, s)), !f)
      return !1;
    if (r.split(d, s.length, s), !c && u && i.node(a).type != l) {
      let h = r.mapping.slice(o), m = h.map(i.before(a)), g = r.doc.resolve(m);
      l && i.node(a - 1).canReplaceWith(g.index(), g.index() + 1, l) && r.setNodeMarkup(h.map(i.before(a)), l);
    }
    return n && n(r.scrollIntoView()), !0;
  };
}
const Ep = Tp(), Ap = (t, e) => {
  let { $from: n, to: r } = t.selection, i, o = n.sharedDepth(r);
  return o == 0 ? !1 : (i = n.before(o), e && e(t.tr.setSelection(Dt.create(t.doc, i))), !0);
};
function Ip(t, e, n) {
  let r = e.nodeBefore, i = e.nodeAfter, o = e.index();
  return !r || !i || !r.type.compatibleContent(i.type) ? !1 : !r.content.size && e.parent.canReplace(o - 1, o) ? (n && n(t.tr.delete(e.pos - r.nodeSize, e.pos).scrollIntoView()), !0) : !e.parent.canReplace(o, o + 1) || !(i.isTextblock || Dr(t.doc, e.pos)) ? !1 : (n && n(t.tr.join(e.pos).scrollIntoView()), !0);
}
function iu(t, e, n, r) {
  let i = e.nodeBefore, o = e.nodeAfter, s, a, l = i.type.spec.isolating || o.type.spec.isolating;
  if (!l && Ip(t, e, n))
    return !0;
  let c = !l && e.parent.canReplace(e.index(), e.index() + 1);
  if (c && (s = (a = i.contentMatchAt(i.childCount)).findWrapping(o.type)) && a.matchType(s[0] || o.type).validEnd) {
    if (n) {
      let h = e.pos + o.nodeSize, m = me.empty;
      for (let v = s.length - 1; v >= 0; v--)
        m = me.from(s[v].create(null, m));
      m = me.from(i.copy(m));
      let g = t.tr.step(new nn(e.pos - 1, h, e.pos, h, new De(m, 1, 0), s.length, !0)), y = g.doc.resolve(h + 2 * s.length);
      y.nodeAfter && y.nodeAfter.type == i.type && Dr(g.doc, y.pos) && g.join(y.pos), n(g.scrollIntoView());
    }
    return !0;
  }
  let u = o.type.spec.isolating || r > 0 && l ? null : Ft.findFrom(e, 1), d = u && u.$from.blockRange(u.$to), f = d && fi(d);
  if (f != null && f >= e.depth)
    return n && n(t.tr.lift(d, f).scrollIntoView()), !0;
  if (c && ni(o, "start", !0) && ni(i, "end")) {
    let h = i, m = [];
    for (; m.push(h), !h.isTextblock; )
      h = h.lastChild;
    let g = o, y = 1;
    for (; !g.isTextblock; g = g.firstChild)
      y++;
    if (h.canReplace(h.childCount, h.childCount, g.content)) {
      if (n) {
        let v = me.empty;
        for (let w = m.length - 1; w >= 0; w--)
          v = me.from(m[w].copy(v));
        let x = t.tr.step(new nn(e.pos - m.length, e.pos + o.nodeSize, e.pos + y, e.pos + o.nodeSize - y, new De(v, m.length, 0), 0, !0));
        n(x.scrollIntoView());
      }
      return !0;
    }
  }
  return !1;
}
function ou(t) {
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
const $p = ou(-1), Rp = ou(1);
function Dp(t, e = null) {
  return function(n, r) {
    let { $from: i, $to: o } = n.selection, s = i.blockRange(o), a = s && Bc(s, t, e);
    return a ? (r && r(n.tr.wrap(s, a).scrollIntoView()), !0) : !1;
  };
}
function Ja(t, e = null) {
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
            let u = n.doc.resolve(c), d = u.index();
            i = u.parent.canReplaceWith(d, d + 1, t);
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
function oa(...t) {
  return function(e, n, r) {
    for (let i = 0; i < t.length; i++)
      if (t[i](e, n, r))
        return !0;
    return !1;
  };
}
oa(Yc, Gc, Xc);
oa(Yc, Zc, eu);
oa(tu, nu, ru, Ep);
typeof navigator < "u" ? /Mac|iP(hone|[oa]d)/.test(navigator.platform) : typeof os < "u" && os.platform && os.platform() == "darwin";
function Pp(t, e = null) {
  return function(n, r) {
    let { $from: i, $to: o } = n.selection, s = i.blockRange(o);
    if (!s)
      return !1;
    let a = r ? n.tr : null;
    return Lp(a, s, t, e) ? (r && r(a.scrollIntoView()), !0) : !1;
  };
}
function Lp(t, e, n, r = null) {
  let i = !1, o = e, s = e.$from.doc;
  if (e.depth >= 2 && e.$from.node(e.depth - 1).type.compatibleContent(n) && e.startIndex == 0) {
    if (e.$from.index(e.depth - 1) == 0)
      return !1;
    let l = s.resolve(e.start - 2);
    o = new Io(l, l, e.depth), e.endIndex < e.parent.childCount && (e = new Io(e.$from, s.resolve(e.$to.end(e.depth)), e.depth)), i = !0;
  }
  let a = Bc(o, n, r, e);
  return a ? (t && zp(t, e, a, i, n), !0) : !1;
}
function zp(t, e, n, r, i) {
  let o = me.empty;
  for (let u = n.length - 1; u >= 0; u--)
    o = me.from(n[u].type.create(n[u].attrs, o));
  t.step(new nn(e.start - (r ? 2 : 0), e.end, e.start, e.end, new De(o, 0, 0), n.length, !0));
  let s = 0;
  for (let u = 0; u < n.length; u++)
    n[u].type == i && (s = u + 1);
  let a = n.length - s, l = e.start + n.length - (r ? 2 : 0), c = e.parent;
  for (let u = e.startIndex, d = e.endIndex, f = !0; u < d; u++, f = !1)
    !f && Qn(t.doc, l, a) && (t.split(l, a), l += 2 * a), l += c.child(u).nodeSize;
  return t;
}
function Op(t) {
  return function(e, n) {
    let { $from: r, $to: i } = e.selection, o = r.blockRange(i, (s) => s.childCount > 0 && s.firstChild.type == t);
    return o ? n ? r.node(o.depth - 1).type == t ? Fp(e, n, t, o) : Bp(e, n, o) : !0 : !1;
  };
}
function Fp(t, e, n, r) {
  let i = t.tr, o = r.end, s = r.$to.end(r.depth);
  o < s && (i.step(new nn(o - 1, s, o, s, new De(me.from(n.create(null, r.parent.copy())), 1, 0), 1, !0)), r = new Io(i.doc.resolve(r.$from.pos), i.doc.resolve(s), r.depth));
  const a = fi(r);
  if (a == null)
    return !1;
  i.lift(r, a);
  let l = i.doc.resolve(i.mapping.map(o, -1) - 1);
  return Dr(i.doc, l.pos) && l.nodeBefore.type == l.nodeAfter.type && i.join(l.pos), e(i.scrollIntoView()), !0;
}
function Bp(t, e, n) {
  let r = t.tr, i = n.parent;
  for (let h = n.end, m = n.endIndex - 1, g = n.startIndex; m > g; m--)
    h -= i.child(m).nodeSize, r.delete(h - 1, h + 1);
  let o = r.doc.resolve(n.start), s = o.nodeAfter;
  if (r.mapping.map(n.end) != n.start + o.nodeAfter.nodeSize)
    return !1;
  let a = n.startIndex == 0, l = n.endIndex == i.childCount, c = o.node(-1), u = o.index(-1);
  if (!c.canReplace(u + (a ? 0 : 1), u + 1, s.content.append(l ? me.empty : me.from(i))))
    return !1;
  let d = o.pos, f = d + s.nodeSize;
  return r.step(new nn(d - (a ? 1 : 0), f + (l ? 1 : 0), d + 1, f - 1, new De((a ? me.empty : me.from(i.copy(me.empty))).append(l ? me.empty : me.from(i.copy(me.empty))), a ? 0 : 1, l ? 0 : 1), a ? 0 : 1)), e(r.scrollIntoView()), !0;
}
function Kp(t) {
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
      let c = l.lastChild && l.lastChild.type == a.type, u = me.from(c ? t.create() : null), d = new De(me.from(t.create(null, me.from(a.type.create(null, u)))), c ? 3 : 1, 0), f = o.start, h = o.end;
      n(e.tr.step(new nn(f - (c ? 3 : 1), h, f, h, d, 1, !0)).scrollIntoView());
    }
    return !0;
  };
}
function su(t) {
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
var Hp = class au {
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
      const d = l(...u)(s);
      return !o.getMeta("preventDispatch") && !this.hasCustomState && i.dispatch(o), d;
    }]));
  }
  get chain() {
    return () => this.createChain();
  }
  get can() {
    return () => this.createCan();
  }
  createChain(e, n = !0) {
    const { rawCommands: r, editor: i, state: o } = this, { view: s } = i, a = [], l = !!e, c = e || o.tr, u = () => (!l && n && !c.getMeta("preventDispatch") && !this.hasCustomState && s.dispatch(c), a.every((f) => f === !0)), d = {
      ...Object.fromEntries(Object.entries(r).map(([f, h]) => [f, (...g) => {
        const y = this.buildProps(c, n), v = h(...g)(y);
        return a.push(v), d;
      }])),
      run: u
    };
    return d;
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
    const e = au.createFakeChain();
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
      state: su({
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
const _p = () => ({ editor: t, view: e }) => (requestAnimationFrame(() => {
  if (!t.isDestroyed) {
    var n;
    e.dom.blur(), (n = window) === null || n === void 0 || (n = n.getSelection()) === null || n === void 0 || n.removeAllRanges();
  }
}), !0), jp = (t = !0) => ({ commands: e }) => e.setContent("", { emitUpdate: t }), Wp = () => ({ state: t, tr: e, dispatch: n }) => {
  const { selection: r } = e, { ranges: i } = r;
  return n && i.forEach(({ $from: o, $to: s }) => {
    t.doc.nodesBetween(o.pos, s.pos, (a, l) => {
      if (a.type.isText) return;
      const { doc: c, mapping: u } = e, d = c.resolve(u.map(l)), f = c.resolve(u.map(l + a.nodeSize)), h = d.blockRange(f);
      if (!h) return;
      const m = fi(h);
      if (a.type.isTextblock) {
        const { defaultType: g } = d.parent.contentMatchAt(d.index());
        e.setNodeMarkup(h.start, g);
      }
      (m || m === 0) && e.lift(h, m);
    });
  }), !0;
}, qp = (t) => (e) => t(e), Vp = () => ({ state: t, dispatch: e }) => nu(t, e), Yp = (t, e) => ({ editor: n, tr: r }) => {
  const { state: i } = n, o = i.doc.slice(t.from, t.to);
  r.deleteRange(t.from, t.to);
  const s = r.mapping.map(e);
  return r.insert(s, o.content), r.setSelection(new an(r.doc.resolve(Math.max(s - 1, 0)))), !0;
}, Up = () => ({ tr: t, dispatch: e }) => {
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
const Gp = (t) => ({ tr: e, state: n, dispatch: r }) => {
  const i = dn(t, n.schema), o = e.selection.$anchor;
  for (let s = o.depth; s > 0; s -= 1) if (o.node(s).type === i) {
    if (r) {
      const a = o.before(s), l = o.after(s);
      e.delete(a, l).scrollIntoView();
    }
    return !0;
  }
  return !1;
}, Jp = (t) => ({ tr: e, dispatch: n }) => {
  const { from: r, to: i } = t;
  return n && e.delete(r, i), !0;
}, Xp = (t) => t.content ? /^text(\*|\+)/.test(t.content) : !1, Xa = (t, e, n) => {
  if (!t.parent.isInline || n === "left" && t.pos > t.start() || n === "right" && t.pos < t.end()) return t.pos;
  const r = e.nodes[t.parent.type.name].spec;
  return Xp(r) ? n === "left" ? t.start() - 1 : t.end() + 1 : t.pos;
}, Qp = (t, e, n) => ({
  from: Xa(t, n, "left"),
  to: Xa(e, n, "right")
}), Zp = () => ({ state: t, dispatch: e }) => {
  if (t.selection.empty) return !1;
  if (e) {
    const n = t.tr, { ranges: r } = t.selection, i = n.steps.length;
    r.forEach((o) => {
      const s = n.mapping.slice(i), a = n.doc.resolve(s.map(o.$from.pos)), l = n.doc.resolve(s.map(o.$to.pos)), { from: c, to: u } = Qp(a, l, t.schema);
      n.deleteRange(c, u);
    }), n.selection.empty || n.setSelection(an.near(n.doc.resolve(n.selection.from))), n.scrollIntoView(), e(n);
  }
  return !0;
}, em = () => ({ commands: t }) => t.keyboardShortcut("Enter"), tm = () => ({ state: t, dispatch: e }) => Mp(t, e);
function nm(t) {
  return Object.prototype.toString.call(t) === "[object RegExp]";
}
function Po(t, e, n = { strict: !0 }) {
  const r = Object.keys(e);
  return r.length ? r.every((i) => n.strict ? e[i] === t[i] : nm(e[i]) ? e[i].test(t[i]) : e[i] === t[i]) : !0;
}
function lu(t, e, n = {}) {
  return t.find((r) => r.type === e && Po(Object.fromEntries(Object.keys(n).map((i) => [i, r.attrs[i]])), n));
}
function Qa(t, e, n = {}) {
  return !!lu(t, e, n);
}
function cu(t, e, n) {
  if (!t || !e) return;
  let r = t.parent.childAfter(t.parentOffset);
  if ((!r.node || !r.node.marks.some((l) => l.type === e)) && (r = t.parent.childBefore(t.parentOffset)), !r.node || !r.node.marks.some((l) => l.type === e)) return;
  if (!n) {
    const l = r.node.marks.find((c) => c.type === e);
    l && (n = l.attrs);
  }
  if (!lu([...r.node.marks], e, n)) return;
  let i = r.index, o = t.start() + r.offset, s = i + 1, a = o + r.node.nodeSize;
  for (; i > 0 && Qa([...t.parent.child(i - 1).marks], e, n); )
    i -= 1, o -= t.parent.child(i).nodeSize;
  for (; s < t.parent.childCount && Qa([...t.parent.child(s).marks], e, n); )
    a += t.parent.child(s).nodeSize, s += 1;
  return {
    from: o,
    to: a
  };
}
function pr(t, e) {
  if (typeof t == "string") {
    if (!e.marks[t]) throw Error(`There is no mark type named '${t}'. Maybe you forgot to add the extension?`);
    return e.marks[t];
  }
  return t;
}
const rm = (t, e) => ({ tr: n, state: r, dispatch: i }) => {
  const o = pr(t, r.schema), { doc: s, selection: a } = n, { $from: l, from: c, to: u } = a;
  if (i) {
    const d = cu(l, o, e);
    if (d && d.from <= c && d.to >= u) {
      const f = an.create(s, d.from, d.to);
      n.setSelection(f);
    }
  }
  return !0;
}, im = (t) => (e) => {
  const n = typeof t == "function" ? t(e) : t;
  for (let r = 0; r < n.length; r += 1) if (n[r](e)) return !0;
  return !1;
};
function uu(t) {
  return t instanceof an;
}
function wr(t = 0, e = 0, n = 0) {
  return Math.min(Math.max(t, e), n);
}
function om(t, e = null) {
  if (!e) return null;
  const n = Vr.atStart(t), r = Vr.atEnd(t);
  if (e === "start" || e === !0) return n;
  if (e === "end") return r;
  const i = n.from, o = r.to;
  return e === "all" ? an.create(t, wr(0, i, o), wr(t.content.size, i, o)) : an.create(t, wr(e, i, o), wr(e, i, o));
}
function Za() {
  return ["Android"].includes(navigator.platform) || /android/i.test(navigator.userAgent);
}
function Lo() {
  return [
    "iPad Simulator",
    "iPhone Simulator",
    "iPod Simulator",
    "iPad",
    "iPhone",
    "iPod"
  ].includes(navigator.platform) || navigator.userAgent.includes("Mac") && "ontouchend" in document;
}
function sm() {
  return typeof navigator < "u" ? /^((?!chrome|android).)*safari/i.test(navigator.userAgent) : !1;
}
const am = (t = null, e = {}) => ({ editor: n, view: r, tr: i, dispatch: o }) => {
  e = {
    scrollIntoView: !0,
    ...e
  };
  const s = () => {
    (Lo() || Za()) && r.dom.focus(), sm() && !Lo() && !Za() && r.dom.focus({ preventScroll: !0 }), requestAnimationFrame(() => {
      n.isDestroyed || (r.focus(), e != null && e.scrollIntoView && n.commands.scrollIntoView());
    });
  };
  try {
    if (r.hasFocus() && t === null || t === !1) return !0;
  } catch {
    return !1;
  }
  if (o && t === null && !uu(n.state.selection))
    return s(), !0;
  const a = om(i.doc, t) || n.state.selection, l = n.state.selection.eq(a);
  return o && (l || i.setSelection(a), l && i.storedMarks && i.setStoredMarks(i.storedMarks), s()), !0;
}, lm = (t, e) => (n) => t.every((r, i) => e(r, {
  ...n,
  index: i
})), cm = (t, e) => ({ tr: n, commands: r }) => r.insertContentAt({
  from: n.selection.from,
  to: n.selection.to
}, t, e), du = (t) => {
  const e = t.childNodes;
  for (let n = e.length - 1; n >= 0; n -= 1) {
    const r = e[n];
    r.nodeType === 3 && r.nodeValue && /^(\n\s\s|\n)$/.test(r.nodeValue) ? t.removeChild(r) : r.nodeType === 1 && du(r);
  }
  return t;
};
function uo(t) {
  if (typeof window > "u") throw new Error("[tiptap error]: there is no window object available, so this function cannot be used");
  const e = `<body>${t}</body>`, n = new window.DOMParser().parseFromString(e, "text/html").body;
  return du(n);
}
function fu(t) {
  return typeof (t == null ? void 0 : t.nodesBetween) == "function";
}
function ri(t, e, n) {
  if (fu(t)) return t;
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
    return console.warn("[tiptap warn]: Invalid content.", "Passed value:", t, "Error:", o), ri("", e, n);
  }
  if (i) {
    if (n.errorOnInvalidContent) {
      let s = !1, a = "";
      const l = new Wh({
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
      if (n.slice ? Gr.fromSchema(l).parseSlice(uo(t), n.parseOptions) : Gr.fromSchema(l).parse(uo(t), n.parseOptions), n.errorOnInvalidContent && s) throw new Error("[tiptap error]: Invalid HTML content", { cause: /* @__PURE__ */ new Error(`Invalid element found: ${a}`) });
    }
    const o = Gr.fromSchema(e);
    return n.slice ? o.parseSlice(uo(t), n.parseOptions).content : o.parse(uo(t), n.parseOptions);
  }
  return ri("", e, n);
}
function hu(t) {
  return !("type" in t);
}
function pu(t, e, n) {
  const r = t.steps.length - 1;
  if (r < e) return;
  const i = t.steps[r];
  if (!(i instanceof Yt || i instanceof nn)) return;
  const o = t.mapping.maps[r];
  let s = 0;
  o.forEach((a, l, c, u) => {
    s === 0 && (s = u);
  }), t.setSelection(Vr.near(t.doc.resolve(s), n));
}
const um = (t, e, n) => ({ tr: r, dispatch: i, editor: o }) => {
  if (i) {
    n = {
      parseOptions: o.options.parseOptions,
      updateSelection: !0,
      applyInputRules: !1,
      applyPasteRules: !1,
      ...n
    };
    let a;
    const l = (y) => {
      o.emit("contentError", {
        editor: o,
        error: y,
        disableCollaboration: () => {
          "collaboration" in o.storage && typeof o.storage.collaboration == "object" && o.storage.collaboration && (o.storage.collaboration.isDisabled = !0);
        }
      });
    }, c = {
      preserveWhitespace: "full",
      ...n.parseOptions
    };
    if (!n.errorOnInvalidContent && !o.options.enableContentCheck && o.options.emitContentError) try {
      ri(e, o.schema, {
        parseOptions: c,
        errorOnInvalidContent: !0
      });
    } catch (y) {
      l(y);
    }
    try {
      var s;
      a = ri(e, o.schema, {
        parseOptions: c,
        errorOnInvalidContent: (s = n.errorOnInvalidContent) !== null && s !== void 0 ? s : o.options.enableContentCheck
      });
    } catch (y) {
      return l(y), !1;
    }
    let { from: u, to: d } = typeof t == "number" ? {
      from: t,
      to: t
    } : {
      from: t.from,
      to: t.to
    }, f = !0, h = !0;
    const m = hu(a) ? a.content : [a];
    if (m.forEach((y) => {
      y.check(), f = f ? y.isText && y.marks.length === 0 : !1, h = h ? y.isBlock : !1;
    }), u === d && h) {
      const { parent: y } = r.doc.resolve(u);
      y.isTextblock && !y.type.spec.code && !y.childCount && (u -= 1, d += 1);
    }
    let g;
    if (f)
      Array.isArray(e) ? g = e.map((y) => y.text || "").join("") : fu(e) ? g = m.map((y) => {
        var v;
        return (v = y.text) !== null && v !== void 0 ? v : "";
      }).join("") : typeof e == "object" && e && e.text ? g = e.text : g = e, r.insertText(g, u, d);
    else {
      g = me.from(m);
      const y = r.doc.resolve(u), v = y.node(), x = y.parentOffset === 0, w = v.isText || v.isTextblock, k = v.content.size > 0;
      x && w && k && h && (u = Math.max(0, u - 1)), r.replaceWith(u, d, m);
    }
    n.updateSelection && pu(r, r.steps.length - 1, -1), n.applyInputRules && r.setMeta("applyInputRules", {
      from: u,
      text: g
    }), n.applyPasteRules && r.setMeta("applyPasteRules", {
      from: u,
      text: g
    });
  }
  return !0;
};
function mu(t) {
  for (let e = 0; e < t.edgeCount; e += 1) {
    const { type: n } = t.edge(e);
    if (n.isTextblock && !n.hasRequiredAttrs()) return n;
  }
  return null;
}
const dm = (t = {}) => ({ tr: e, dispatch: n, editor: r }) => {
  const { pos: i, attrs: o, content: s, updateSelection: a = !0 } = t;
  let l;
  typeof i == "number" ? l = e.doc.resolve(i) : i ? l = i : l = e.selection.$from;
  const c = mu(l.parent.contentMatchAt(l.index()));
  if (!c) return !1;
  const u = Object.keys(c.spec.attrs || {}), d = o ? Object.fromEntries(Object.entries(o).filter(([h]) => u.includes(h))) : {};
  let f;
  if (s) {
    const h = ri(s, r.schema);
    f = c.createAndFill(d, h);
  } else f = c.createAndFill(d);
  return f ? (n && (e.insert(l.pos, f), a && pu(e, e.steps.length - 1, -1)), !0) : !1;
}, fm = () => ({ state: t, dispatch: e }) => Sp(t, e), hm = () => ({ state: t, dispatch: e }) => Np(t, e), pm = () => ({ state: t, dispatch: e }) => Gc(t, e), mm = () => ({ state: t, dispatch: e }) => Zc(t, e), gm = () => ({ state: t, dispatch: e, tr: n }) => {
  try {
    const r = Vo(t.doc, t.selection.$from.pos, -1);
    return r == null ? !1 : (n.join(r, 2), e && e(n), !0);
  } catch {
    return !1;
  }
}, ym = () => ({ state: t, dispatch: e, tr: n }) => {
  try {
    const r = Vo(t.doc, t.selection.$from.pos, 1);
    return r == null ? !1 : (n.join(r, 2), e && e(n), !0);
  } catch {
    return !1;
  }
}, vm = () => ({ state: t, dispatch: e }) => wp(t, e), bm = () => ({ state: t, dispatch: e }) => kp(t, e);
function gu() {
  return typeof navigator < "u" ? /Mac/.test(navigator.platform) : !1;
}
function xm(t) {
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
      Lo() || gu() ? s = !0 : i = !0;
    else throw new Error(`Unrecognized modifier name: ${l}`);
  }
  return r && (n = `Alt-${n}`), i && (n = `Ctrl-${n}`), s && (n = `Meta-${n}`), o && (n = `Shift-${n}`), n;
}
const wm = (t) => ({ editor: e, view: n, tr: r, dispatch: i }) => {
  const o = xm(t).split(/-(?!$)/), s = o.find((c) => ![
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
function sa(t, e, n = {}) {
  const { from: r, to: i, empty: o } = t.selection, s = e ? dn(e, t.schema) : null, a = [];
  t.doc.nodesBetween(r, i, (u, d) => {
    if (u.isText) return;
    const f = Math.max(r, d), h = Math.min(i, d + u.nodeSize);
    a.push({
      node: u,
      from: f,
      to: h
    });
  });
  const l = i - r, c = a.filter((u) => s ? s.name === u.node.type.name : !0).filter((u) => Po(u.node.attrs, n, { strict: !1 }));
  return o ? !!c.length : c.reduce((u, d) => u + d.to - d.from, 0) >= l;
}
const km = (t, e = {}) => ({ state: n, dispatch: r }) => sa(n, dn(t, n.schema), e) ? Cp(n, r) : !1, Sm = () => ({ state: t, dispatch: e }) => ru(t, e), Nm = (t) => ({ state: e, dispatch: n }) => {
  const r = dn(t, e.schema);
  return Op(r)(e, n);
}, Cm = () => ({ state: t, dispatch: e }) => tu(t, e);
function yu(t, e) {
  return e.nodes[t] ? "node" : e.marks[t] ? "mark" : null;
}
function el(t, e) {
  const n = typeof e == "string" ? [e] : e;
  return Object.keys(t).reduce((r, i) => (n.includes(i) || (r[i] = t[i]), r), {});
}
const Mm = (t, e) => ({ tr: n, state: r, dispatch: i }) => {
  let o = null, s = null;
  const a = yu(typeof t == "string" ? t : t.name, r.schema);
  if (!a) return !1;
  a === "node" && (o = dn(t, r.schema)), a === "mark" && (s = pr(t, r.schema));
  let l = !1;
  return n.selection.ranges.forEach((c) => {
    r.doc.nodesBetween(c.$from.pos, c.$to.pos, (u, d) => {
      o && o === u.type && (l = !0, i && n.setNodeMarkup(d, void 0, el(u.attrs, e))), s && u.marks.length && u.marks.forEach((f) => {
        s === f.type && (l = !0, i && n.addMark(d, d + u.nodeSize, s.create(el(f.attrs, e))));
      });
    });
  }), l;
}, Tm = () => ({ tr: t, dispatch: e }) => (e && t.scrollIntoView(), !0), Em = () => ({ tr: t, dispatch: e }) => {
  if (e) {
    const n = new Ad(t.doc);
    t.setSelection(n);
  }
  return !0;
}, Am = () => ({ state: t, dispatch: e }) => Xc(t, e), Im = () => ({ state: t, dispatch: e }) => eu(t, e), $m = () => ({ state: t, dispatch: e }) => Ap(t, e), Rm = () => ({ state: t, dispatch: e }) => Rp(t, e), Dm = () => ({ state: t, dispatch: e }) => $p(t, e);
function Pm(t, e, n = {}, r = {}) {
  return ri(t, e, {
    slice: !1,
    parseOptions: n,
    errorOnInvalidContent: r.errorOnInvalidContent
  });
}
const Lm = (t, { errorOnInvalidContent: e, emitUpdate: n = !0, parseOptions: r = {} } = {}) => ({ editor: i, tr: o, dispatch: s, commands: a }) => {
  const { doc: l } = o;
  if (r.preserveWhitespace !== "full") {
    const c = Pm(t, i.schema, r, { errorOnInvalidContent: e ?? i.options.enableContentCheck });
    if (s) {
      const u = hu(c) ? c.content : [c];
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
function zm(t, e) {
  const n = pr(e, t.schema), { from: r, to: i, empty: o } = t.selection, s = [];
  o ? (t.storedMarks && s.push(...t.storedMarks), s.push(...t.selection.$head.marks())) : t.doc.nodesBetween(r, i, (l) => {
    s.push(...l.marks);
  });
  const a = s.find((l) => l.type.name === n.name);
  return a ? { ...a.attrs } : {};
}
function Om(t, e) {
  const n = new vp(t);
  return e.forEach((r) => {
    r.steps.forEach((i) => {
      n.step(i);
    });
  }), n;
}
function Fm(t, e) {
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
function aa(t) {
  return (e) => Fm(e.$from, t);
}
function Pi(t, e, n) {
  return t.config[e] === void 0 && t.parent ? Pi(t.parent, e, n) : typeof t.config[e] == "function" ? t.config[e].bind({
    ...n,
    parent: t.parent ? Pi(t.parent, e, n) : null
  }) : t.config[e];
}
function Bm(t) {
  return typeof t == "function";
}
function Cs(t, e = void 0, ...n) {
  return Bm(t) ? e ? t.bind(e)(...n) : t(...n) : t;
}
function vu(t) {
  return {
    baseExtensions: t.filter((e) => e.type === "extension"),
    nodeExtensions: t.filter((e) => e.type === "node"),
    markExtensions: t.filter((e) => e.type === "mark")
  };
}
function Km(t, e, n) {
  const { from: r, to: i } = e, { blockSeparator: o = `

`, textSerializers: s = {} } = n || {};
  let a = "";
  return t.nodesBetween(r, i, (l, c, u, d) => {
    l.isBlock && c > r && (a += o);
    const f = s == null ? void 0 : s[l.type.name];
    if (f)
      return u && (a += f({
        node: l,
        pos: c,
        parent: u,
        index: d,
        range: e
      })), !1;
    if (l.isText) {
      var h;
      a += l == null || (h = l.text) === null || h === void 0 ? void 0 : h.slice(Math.max(r, c) - c, i - c);
    }
  }), a;
}
function Hm(t) {
  return Object.fromEntries(Object.entries(t.nodes).filter(([, e]) => e.spec.toText).map(([e, n]) => [e, n.spec.toText]));
}
function _m(t, e = JSON.stringify) {
  const n = {};
  return t.filter((r) => {
    const i = e(r);
    return Object.prototype.hasOwnProperty.call(n, i) ? !1 : n[i] = !0;
  });
}
function jm(t) {
  const e = _m(t);
  return e.length === 1 ? e : e.filter((n, r) => !e.filter((i, o) => o !== r).some((i) => n.oldRange.from >= i.oldRange.from && n.oldRange.to <= i.oldRange.to && n.newRange.from >= i.newRange.from && n.newRange.to <= i.newRange.to));
}
function Wm(t) {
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
      const c = e.slice(o).map(a, -1), u = e.slice(o).map(l), d = e.invert().map(c, -1), f = e.invert().map(u);
      r.push({
        oldRange: {
          from: d,
          to: f
        },
        newRange: {
          from: c,
          to: u
        }
      });
    });
  }), jm(r);
}
function xo(t, e, n) {
  return Object.fromEntries(Object.entries(n).filter(([r]) => {
    const i = t.find((o) => o.type === e && o.name === r);
    return i ? i.attribute.keepOnSplit : !1;
  }));
}
function qm(t, e, n = {}) {
  const { empty: r, ranges: i } = t.selection, o = e ? pr(e, t.schema) : null;
  if (r) return !!(t.storedMarks || t.selection.$from.marks()).filter((u) => o ? o.name === u.type.name : !0).find((u) => Po(u.attrs, n, { strict: !1 }));
  let s = 0;
  const a = [];
  if (i.forEach(({ $from: u, $to: d }) => {
    const f = u.pos, h = d.pos;
    t.doc.nodesBetween(f, h, (m, g) => {
      if (o && m.inlineContent && !m.type.allowsMarkType(o)) return !1;
      if (!m.isText && !m.marks.length) return;
      const y = Math.max(f, g), v = Math.min(h, g + m.nodeSize), x = v - y;
      s += x, a.push(...m.marks.map((w) => ({
        mark: w,
        from: y,
        to: v
      })));
    });
  }), s === 0) return !1;
  const l = a.filter((u) => o ? o.name === u.mark.type.name : !0).filter((u) => Po(u.mark.attrs, n, { strict: !1 })).reduce((u, d) => u + d.to - d.from, 0), c = a.filter((u) => o ? u.mark.type !== o && u.mark.type.excludes(o) : !0).reduce((u, d) => u + d.to - d.from, 0);
  return (l > 0 ? l + c : l) >= s;
}
function as(t, e) {
  const { nodeExtensions: n } = vu(e), r = n.find((o) => o.name === t);
  if (!r) return !1;
  const i = Cs(Pi(r, "group", {
    name: r.name,
    options: r.options,
    storage: r.storage
  }));
  return typeof i != "string" ? !1 : i.split(" ").includes("list");
}
function bu(t, { checkChildren: e = !0, ignoreWhitespace: n = !1 } = {}) {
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
      i !== !1 && (bu(o, {
        ignoreWhitespace: n,
        checkChildren: e
      }) || (i = !1));
    }), i;
  }
  return !1;
}
function Vm(t, e, n) {
  const { selection: r } = e;
  let i = null;
  if (uu(r) && (i = r.$cursor), i) {
    var o;
    const a = (o = t.storedMarks) !== null && o !== void 0 ? o : i.marks();
    return i.parent.type.allowsMarkType(n) && (!!n.isInSet(a) || !a.some((l) => l.type.excludes(n)));
  }
  const { ranges: s } = r;
  return s.some(({ $from: a, $to: l }) => {
    let c = a.depth === 0 ? t.doc.inlineContent && t.doc.type.allowsMarkType(n) : !1;
    return t.doc.nodesBetween(a.pos, l.pos, (u, d, f) => {
      if (c) return !1;
      if (u.isInline) {
        const h = !f || f.type.allowsMarkType(n), m = !!n.isInSet(u.marks) || !u.marks.some((g) => g.type.excludes(n));
        c = h && m;
      }
      return !c;
    }), c;
  });
}
const Ym = (t, e = {}) => ({ tr: n, state: r, dispatch: i }) => {
  const { selection: o } = n, { empty: s, ranges: a } = o, l = pr(t, r.schema);
  if (i)
    if (s) {
      const c = zm(r, l);
      n.addStoredMark(l.create({
        ...c,
        ...e
      }));
    } else a.forEach((c) => {
      const u = c.$from.pos, d = c.$to.pos;
      r.doc.nodesBetween(u, d, (f, h) => {
        const m = Math.max(h, u), g = Math.min(h + f.nodeSize, d);
        f.marks.find((y) => y.type === l) ? f.marks.forEach((y) => {
          l === y.type && n.addMark(m, g, l.create({
            ...y.attrs,
            ...e
          }));
        }) : n.addMark(m, g, l.create(e));
      });
    });
  return Vm(r, n, l);
}, Um = (t, e) => ({ tr: n }) => (n.setMeta(t, e), !0), Gm = (t, e = {}) => ({ state: n, dispatch: r, chain: i }) => {
  const o = dn(t, n.schema);
  let s;
  return n.selection.$anchor.sameParent(n.selection.$head) && (s = n.selection.$anchor.parent.attrs), o.isTextblock ? i().command(({ commands: a }) => Ja(o, {
    ...s,
    ...e
  })(n) ? !0 : a.clearNodes()).command(({ state: a }) => Ja(o, {
    ...s,
    ...e
  })(a, r)).run() : (console.warn('[tiptap warn]: Currently "setNode()" only supports text block nodes.'), !1);
}, Jm = (t) => ({ tr: e, dispatch: n }) => {
  if (n) {
    const { doc: r } = e, i = wr(t, 0, r.content.size), o = pn.create(r, i);
    e.setSelection(o);
  }
  return !0;
}, Xm = (t, e) => ({ tr: n, state: r, dispatch: i }) => {
  const { selection: o } = r;
  let s, a;
  return typeof e == "number" ? (s = e, a = e) : e && "from" in e && "to" in e ? (s = e.from, a = e.to) : (s = o.from, a = o.to), i && n.doc.nodesBetween(s, a, (l, c) => {
    l.isText || n.setNodeMarkup(c, void 0, {
      ...l.attrs,
      dir: t
    });
  }), !0;
}, Qm = (t) => ({ tr: e, dispatch: n }) => {
  if (n) {
    const { doc: r } = e, { from: i, to: o } = typeof t == "number" ? {
      from: t,
      to: t
    } : t, s = an.atStart(r).from, a = an.atEnd(r).to, l = wr(i, s, a), c = wr(o, s, a), u = an.create(r, l, c);
    e.setSelection(u);
  }
  return !0;
}, Zm = (t) => ({ state: e, dispatch: n }) => {
  const r = dn(t, e.schema);
  return Kp(r)(e, n);
};
function tl(t, e) {
  const n = t.storedMarks || t.selection.$to.parentOffset && t.selection.$from.marks();
  if (n) {
    const r = n.filter((i) => e == null ? void 0 : e.includes(i.type.name));
    t.tr.ensureMarks(r);
  }
}
const eg = ({ keepMarks: t = !0 } = {}) => ({ tr: e, state: n, dispatch: r, editor: i }) => {
  const { selection: o, doc: s } = e, { $from: a, $to: l } = o, c = i.extensionManager.attributes, u = xo(c, a.node().type.name, a.node().attrs);
  if (o instanceof pn && o.node.isBlock)
    return !a.parentOffset || !Qn(s, a.pos) ? !1 : (r && (t && tl(n, i.extensionManager.splittableMarks), e.split(a.pos).scrollIntoView()), !0);
  if (!a.parent.isBlock) return !1;
  const d = l.parentOffset === l.parent.content.size, f = a.depth === 0 ? void 0 : mu(a.node(-1).contentMatchAt(a.indexAfter(-1)));
  let h = d && f ? [{
    type: f,
    attrs: u
  }] : void 0, m = Qn(e.doc, e.mapping.map(a.pos), 1, h);
  if (!h && !m && Qn(e.doc, e.mapping.map(a.pos), 1, f ? [{ type: f }] : void 0) && (m = !0, h = f ? [{
    type: f,
    attrs: u
  }] : void 0), r) {
    if (m && (o instanceof an && e.deleteSelection(), e.split(e.mapping.map(a.pos), 1, h), f && !d && !a.parentOffset && a.parent.type !== f)) {
      const g = e.mapping.map(a.before()), y = e.doc.resolve(g);
      a.node(-1).canReplaceWith(y.index(), y.index() + 1, f) && e.setNodeMarkup(e.mapping.map(a.before()), f);
    }
    t && tl(n, i.extensionManager.splittableMarks), e.scrollIntoView();
  }
  return m;
}, tg = (t, e = {}) => ({ tr: n, state: r, dispatch: i, editor: o }) => {
  const s = dn(t, r.schema), { $from: a, $to: l } = r.selection, c = r.selection.node;
  if (c && c.isBlock || a.depth < 2 || !a.sameParent(l)) return !1;
  const u = a.node(-1);
  if (u.type !== s) return !1;
  const d = o.extensionManager.attributes;
  if (a.parent.content.size === 0 && a.node(-1).childCount === a.indexAfter(-1)) {
    if (a.depth === 2 || a.node(-3).type !== s || a.index(-2) !== a.node(-2).childCount - 1) return !1;
    if (i) {
      var f;
      let v = me.empty;
      const x = a.index(-1) ? 1 : a.index(-2) ? 2 : 3;
      for (let T = a.depth - x; T >= a.depth - 3; T -= 1) v = me.from(a.node(T).copy(v));
      const w = a.indexAfter(-1) < a.node(-2).childCount ? 1 : a.indexAfter(-2) < a.node(-3).childCount ? 2 : 3, k = {
        ...xo(d, a.node().type.name, a.node().attrs),
        ...e
      }, N = ((f = s.contentMatch.defaultType) === null || f === void 0 ? void 0 : f.createAndFill(k)) || void 0;
      v = v.append(me.from(s.createAndFill(null, N) || void 0));
      const M = a.before(a.depth - (x - 1));
      n.replace(M, a.after(-w), new De(v, 4 - x, 0));
      let D = -1;
      n.doc.nodesBetween(M, n.doc.content.size, (T, S) => {
        if (D > -1) return !1;
        T.isTextblock && T.content.size === 0 && (D = S + 1);
      }), D > -1 && n.setSelection(an.near(n.doc.resolve(D))), n.scrollIntoView();
    }
    return !0;
  }
  const h = l.pos === a.end() ? u.contentMatchAt(0).defaultType : null, m = {
    ...xo(d, u.type.name, u.attrs),
    ...e
  }, g = {
    ...xo(d, a.node().type.name, a.node().attrs),
    ...e
  };
  n.delete(a.pos, l.pos);
  const y = h ? [{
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
    const { selection: v, storedMarks: x } = r, { splittableMarks: w } = o.extensionManager, k = x || v.$to.parentOffset && v.$from.marks();
    if (n.split(a.pos, 2, y).scrollIntoView(), !k || !i) return !0;
    const N = k.filter((M) => w.includes(M.type.name));
    n.ensureMarks(N);
  }
  return !0;
};
function nl(t) {
  return !t || t === "1" ? null : t;
}
function xu(t, e) {
  return nl(t) === nl(e);
}
const ls = (t, e) => {
  const n = aa((o) => o.type === e)(t.selection);
  if (!n) return !0;
  const r = t.doc.resolve(Math.max(0, n.pos - 1)).before(n.depth);
  if (r === void 0) return !0;
  const i = t.doc.nodeAt(r);
  return !(n.node.type === (i == null ? void 0 : i.type) && Dr(t.doc, n.pos)) || !xu(n.node.attrs.type, i == null ? void 0 : i.attrs.type) || t.join(n.pos), !0;
}, cs = (t, e) => {
  const n = aa((o) => o.type === e)(t.selection);
  if (!n) return !0;
  const r = t.doc.resolve(n.start).after(n.depth);
  if (r === void 0) return !0;
  const i = t.doc.nodeAt(r);
  return !(n.node.type === (i == null ? void 0 : i.type) && Dr(t.doc, r)) || !xu(n.node.attrs.type, i == null ? void 0 : i.attrs.type) || t.join(r), !0;
};
function ng(t) {
  const e = t.doc, n = e.firstChild;
  if (!n) return null;
  const r = e.resolve(1), i = e.resolve(n.nodeSize - 1);
  return an.between(r, i);
}
const rg = (t, e, n, r = {}) => ({ editor: i, tr: o, state: s, dispatch: a, chain: l, commands: c, can: u }) => {
  const { extensions: d, splittableMarks: f } = i.extensionManager, h = dn(t, s.schema), m = dn(e, s.schema), { selection: g, storedMarks: y } = s, { $from: v, $to: x } = g, w = v.blockRange(x), k = y || g.$to.parentOffset && g.$from.marks();
  if (!w) return !1;
  const N = aa((V) => as(V.type.name, d))(g), M = g.from === 0 && g.to === s.doc.content.size, D = s.doc.content.content, T = D.length === 1 ? D[0] : null, S = M && T && as(T.type.name, d) ? {
    node: T,
    pos: 0
  } : null, E = N ?? S, I = !!N && w.depth >= 1 && w.depth - N.depth <= 1, P = !!S;
  if ((I || P) && E) {
    if (E.node.type === h)
      return M && P ? l().command(({ tr: V, dispatch: q }) => {
        const J = ng(V);
        return J ? (V.setSelection(J), q && q(V), !0) : !1;
      }).liftListItem(m).run() : c.liftListItem(m);
    if (as(E.node.type.name, d) && h.validContent(E.node.content)) return l().command(() => (o.setNodeMarkup(E.pos, h), !0)).command(() => ls(o, h)).command(() => cs(o, h)).run();
  }
  return !n || !k || !a ? l().command(() => u().wrapInList(h, r) ? !0 : c.clearNodes()).wrapInList(h, r).command(() => ls(o, h)).command(() => cs(o, h)).run() : l().command(() => {
    const V = u().wrapInList(h, r), q = k.filter((J) => f.includes(J.type.name));
    return o.ensureMarks(q), V ? !0 : c.clearNodes();
  }).wrapInList(h, r).command(() => ls(o, h)).command(() => cs(o, h)).run();
}, ig = (t, e = {}, n = {}) => ({ state: r, commands: i }) => {
  const { extendEmptyMarkRange: o = !1 } = n, s = pr(t, r.schema);
  return qm(r, s, e) ? i.unsetMark(s, { extendEmptyMarkRange: o }) : i.setMark(s, e);
}, og = (t, e, n = {}) => ({ state: r, commands: i }) => {
  const o = dn(t, r.schema), s = dn(e, r.schema), a = sa(r, o, n);
  let l;
  return r.selection.$anchor.sameParent(r.selection.$head) && (l = r.selection.$anchor.parent.attrs), a ? i.setNode(s, l) : i.setNode(o, {
    ...l,
    ...n
  });
}, sg = (t, e = {}) => ({ state: n, commands: r }) => {
  const i = dn(t, n.schema);
  return sa(n, i, e) ? r.lift(i) : r.wrapIn(i, e);
}, ag = () => ({ state: t, dispatch: e }) => {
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
}, lg = (t = {}) => ({ tr: e, dispatch: n, editor: r }) => {
  const { ignoreClearable: i = !1 } = t, { selection: o } = e, { empty: s, ranges: a } = o;
  if (s) return !0;
  const { nonClearableMarks: l } = r.extensionManager;
  if (n) {
    const c = Object.values(r.schema.marks).filter((u) => i || !l.includes(u.name));
    a.forEach((u) => {
      for (const d of c) e.removeMark(u.$from.pos, u.$to.pos, d);
    });
  }
  return !0;
}, cg = (t, e = {}) => ({ tr: n, state: r, dispatch: i }) => {
  const { extendEmptyMarkRange: o = !1 } = e, { selection: s } = n, a = pr(t, r.schema), { $from: l, empty: c, ranges: u } = s;
  if (!i) return !0;
  if (c && o) {
    var d;
    let { from: f, to: h } = s;
    const m = cu(l, a, (d = l.marks().find((g) => g.type === a)) === null || d === void 0 ? void 0 : d.attrs);
    m && (f = m.from, h = m.to), n.removeMark(f, h, a);
  } else u.forEach((f) => {
    n.removeMark(f.$from.pos, f.$to.pos, a);
  });
  return n.removeStoredMark(a), !0;
}, ug = (t) => ({ tr: e, state: n, dispatch: r }) => {
  const { selection: i } = n;
  let o, s;
  return typeof t == "number" ? (o = t, s = t) : t && "from" in t && "to" in t ? (o = t.from, s = t.to) : (o = i.from, s = i.to), r && e.doc.nodesBetween(o, s, (a, l) => {
    if (a.isText) return;
    const c = { ...a.attrs };
    delete c.dir, e.setNodeMarkup(l, void 0, c);
  }), !0;
}, dg = (t, e = {}) => ({ tr: n, state: r, dispatch: i }) => {
  let o = null, s = null;
  const a = yu(typeof t == "string" ? t : t.name, r.schema);
  if (!a) return !1;
  a === "node" && (o = dn(t, r.schema)), a === "mark" && (s = pr(t, r.schema));
  let l = !1;
  return n.selection.ranges.forEach((c) => {
    const u = c.$from.pos, d = c.$to.pos;
    let f, h, m, g;
    n.selection.empty ? r.doc.nodesBetween(u, d, (y, v) => {
      o && o === y.type && (l = !0, m = Math.max(v, u), g = Math.min(v + y.nodeSize, d), f = v, h = y);
    }) : r.doc.nodesBetween(u, d, (y, v) => {
      v < u && o && o === y.type && (l = !0, m = Math.max(v, u), g = Math.min(v + y.nodeSize, d), f = v, h = y), v >= u && v <= d && (o && o === y.type && (l = !0, i && n.setNodeMarkup(v, void 0, {
        ...y.attrs,
        ...e
      })), s && y.marks.length && y.marks.forEach((x) => {
        if (s === x.type && (l = !0, i)) {
          const w = Math.max(v, u), k = Math.min(v + y.nodeSize, d);
          n.addMark(w, k, s.create({
            ...x.attrs,
            ...e
          }));
        }
      }));
    }), h && (f !== void 0 && i && n.setNodeMarkup(f, void 0, {
      ...h.attrs,
      ...e
    }), s && h.marks.length && h.marks.forEach((y) => {
      s === y.type && i && n.addMark(m, g, s.create({
        ...y.attrs,
        ...e
      }));
    }));
  }), l;
}, fg = new Dn("__tiptap_decorations__"), hg = (t) => ({ tr: e, dispatch: n }) => (n && e.setMeta(fg, {
  type: "force",
  name: t
}), !0), pg = (t, e = {}) => ({ state: n, dispatch: r }) => {
  const i = dn(t, n.schema);
  return Dp(i, e)(n, r);
}, mg = (t, e = {}) => ({ state: n, dispatch: r }) => {
  const i = dn(t, n.schema);
  return Pp(i, e)(n, r);
};
var gg = /* @__PURE__ */ Th({
  blur: () => _p,
  clearContent: () => jp,
  clearNodes: () => Wp,
  command: () => qp,
  createParagraphNear: () => Vp,
  cut: () => Yp,
  deleteCurrentNode: () => Up,
  deleteNode: () => Gp,
  deleteRange: () => Jp,
  deleteSelection: () => Zp,
  enter: () => em,
  exitCode: () => tm,
  extendMarkRange: () => rm,
  first: () => im,
  focus: () => am,
  forEach: () => lm,
  insertContent: () => cm,
  insertContentAt: () => um,
  insertDefaultBlock: () => dm,
  joinBackward: () => pm,
  joinDown: () => hm,
  joinForward: () => mm,
  joinItemBackward: () => gm,
  joinItemForward: () => ym,
  joinTextblockBackward: () => vm,
  joinTextblockForward: () => bm,
  joinUp: () => fm,
  keyboardShortcut: () => wm,
  lift: () => km,
  liftEmptyBlock: () => Sm,
  liftListItem: () => Nm,
  newlineInCode: () => Cm,
  resetAttributes: () => Mm,
  scrollIntoView: () => Tm,
  selectAll: () => Em,
  selectNodeBackward: () => Am,
  selectNodeForward: () => Im,
  selectParentNode: () => $m,
  selectTextblockEnd: () => Rm,
  selectTextblockStart: () => Dm,
  setContent: () => Lm,
  setMark: () => Ym,
  setMeta: () => Um,
  setNode: () => Gm,
  setNodeSelection: () => Jm,
  setTextDirection: () => Xm,
  setTextSelection: () => Qm,
  sinkListItem: () => Zm,
  splitBlock: () => eg,
  splitListItem: () => tg,
  toggleList: () => rg,
  toggleMark: () => ig,
  toggleNode: () => og,
  toggleWrap: () => sg,
  undoInputRule: () => ag,
  unsetAllMarks: () => lg,
  unsetMark: () => cg,
  unsetTextDirection: () => ug,
  updateAttributes: () => dg,
  updateDecorations: () => hg,
  wrapIn: () => pg,
  wrapInList: () => mg
});
typeof process < "u" && process.env.NODE_ENV;
function yg(t) {
  return Object.prototype.toString.call(t).slice(8, -1);
}
function fo(t) {
  return yg(t) !== "Object" ? !1 : t.constructor === Object && Object.getPrototypeOf(t) === Object.prototype;
}
function wu(t, e) {
  const n = { ...t };
  return fo(t) && fo(e) && Object.keys(e).forEach((r) => {
    fo(e[r]) && fo(t[r]) ? n[r] = wu(t[r], e[r]) : n[r] = e[r];
  }), n;
}
var ku = class {
  constructor(t = {}) {
    this.type = "extendable", this.parent = null, this.child = null, this.name = "", this.config = { name: this.name }, this.config = {
      ...this.config,
      ...t
    }, this.name = this.config.name;
  }
  get options() {
    return { ...Cs(Pi(this, "addOptions", { name: this.name })) };
  }
  get storage() {
    return { ...Cs(Pi(this, "addStorage", {
      name: this.name,
      options: this.options
    })) };
  }
  configure(t = {}) {
    const e = this.extend({
      ...this.config,
      addOptions: () => wu(this.options, t)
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
}, vg = class Su extends ku {
  constructor(...e) {
    super(...e), this.type = "mark";
  }
  /**
  * Create a new Mark instance
  * @param config - Mark configuration object or a function that returns a configuration object
  */
  static create(e = {}) {
    const n = typeof e == "function" ? e() : e;
    return new Su(n);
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
}, Cn = class Nu extends ku {
  constructor(...e) {
    super(...e), this.type = "extension";
  }
  /**
  * Create a new Extension instance
  * @param config - Extension configuration object or a function that returns a configuration object
  */
  static create(e = {}) {
    const n = typeof e == "function" ? e() : e;
    return new Nu(n);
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
    return [new jn({
      key: new Dn("clipboardTextSerializer"),
      props: { clipboardTextSerializer: () => {
        const { editor: t } = this, { state: e, schema: n } = t, { doc: r, selection: i } = e, o = Hm(n), { blockSeparator: s } = this.options, a = {
          ...s !== void 0 ? { blockSeparator: s } : {},
          textSerializers: o
        };
        return [...i.ranges].sort((l, c) => l.$from.pos - c.$from.pos).map(({ $from: l, $to: c }) => Km(r, {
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
    return { ...gg };
  }
});
Cn.create({
  name: "delete",
  onUpdate({ transaction: t, appendedTransactions: e }) {
    var n, r;
    const i = () => {
      var o, s, a;
      if ((o = (s = this.editor.options.coreExtensionOptions) === null || s === void 0 || (s = s.delete) === null || s === void 0 || (a = s.filterTransaction) === null || a === void 0 ? void 0 : a.call(s, t)) !== null && o !== void 0 ? o : t.getMeta("y-sync$")) return;
      const l = Om(t.before, [t, ...e]);
      Wm(l).forEach((u) => {
        l.mapping.mapResult(u.oldRange.from).deletedAfter && l.mapping.mapResult(u.oldRange.to).deletedBefore && l.before.nodesBetween(u.oldRange.from, u.oldRange.to, (d, f) => {
          const h = f + d.nodeSize - 2, m = u.oldRange.from <= f && h <= u.oldRange.to;
          this.editor.emit("delete", {
            type: "node",
            node: d,
            from: f,
            to: h,
            newFrom: l.mapping.map(f),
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
      l.steps.forEach((u, d) => {
        if (u instanceof Ln) {
          var f, h;
          const m = c.slice(d).map(u.from, -1), g = c.slice(d).map(u.to), y = c.invert().map(m, -1), v = c.invert().map(g), x = m > 0 ? (f = l.doc.nodeAt(m - 1)) === null || f === void 0 ? void 0 : f.marks.some((k) => k.eq(u.mark)) : !1, w = (h = l.doc.nodeAt(g)) === null || h === void 0 ? void 0 : h.marks.some((k) => k.eq(u.mark));
          this.editor.emit("delete", {
            type: "mark",
            mark: u.mark,
            from: u.from,
            to: u.to,
            deletedRange: {
              from: y,
              to: v
            },
            newRange: {
              from: m,
              to: g
            },
            partial: !!(w || x),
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
    return [new jn({
      key: new Dn("tiptapDrop"),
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
    return [new jn({
      key: new Dn("editable"),
      props: { editable: () => this.editor.options.editable }
    })];
  }
});
const bg = new Dn("focusEvents");
Cn.create({
  name: "focusEvents",
  addProseMirrorPlugins() {
    const { editor: t } = this;
    return [new jn({
      key: bg,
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
        const { selection: l, doc: c } = a, { empty: u, $anchor: d } = l, { pos: f, parent: h } = d, m = d.parent.isTextblock && f > 0 ? a.doc.resolve(f - 1) : d, g = m.parent.type.spec.isolating, y = d.pos - d.parentOffset, v = g && m.parent.childCount === 1 ? y === d.pos : Vr.atStart(c).from === f;
        return !u || !h.type.isTextblock || h.textContent.length || !v || v && d.parent.type.name === "paragraph" ? !1 : s.clearNodes();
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
    return Lo() || gu() ? o : i;
  },
  addProseMirrorPlugins() {
    return [new jn({
      key: new Dn("clearDocument"),
      appendTransaction: (t, e, n) => {
        if (t.some((h) => h.getMeta("composition"))) return;
        const r = t.some((h) => h.docChanged) && !e.doc.eq(n.doc), i = t.some((h) => h.getMeta("preventClearDocument"));
        if (!r || i) return;
        const { empty: o, from: s, to: a } = e.selection, l = Vr.atStart(e.doc).from, c = Vr.atEnd(e.doc).to;
        if (o || !(s === l && a === c) || !bu(n.doc)) return;
        const u = n.tr, d = su({
          state: n,
          transaction: u
        }), { commands: f } = new Hp({
          editor: this.editor,
          state: d
        });
        if (f.clearNodes(), !!u.steps.length)
          return u;
      }
    })];
  }
});
Cn.create({
  name: "paste",
  addProseMirrorPlugins() {
    return [new jn({
      key: new Dn("tiptapPaste"),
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
    return [new jn({
      key: new Dn("tabindex"),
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
    const { nodeExtensions: t } = vu(this.extensions);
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
    return [new jn({
      key: new Dn("textDirection"),
      props: { attributes: () => {
        const t = this.options.direction;
        return t ? { dir: t } : {};
      } }
    })];
  }
});
const xg = /* @__PURE__ */ new Set(["b", "strong", "i", "em", "u", "s", "strike", "br", "div", "p", "span", "a"]), wg = /* @__PURE__ */ new Set([
  "font-family",
  "font-size",
  "font-weight",
  "font-style",
  "text-decoration",
  "text-align",
  "color"
]), kg = /^(https?:\/\/|mailto:)/i;
function Sg(t) {
  if (!t) return "";
  const e = [];
  for (const n of t.split(";")) {
    const r = n.indexOf(":");
    if (r < 0) continue;
    const i = n.slice(0, r).trim().toLowerCase(), o = n.slice(r + 1).trim();
    wg.has(i) && o && e.push(`${i}: ${o}`);
  }
  return e.join("; ");
}
function Ms(t) {
  if (t.nodeType === Node.TEXT_NODE) return t;
  if (t.nodeType !== Node.ELEMENT_NODE) return document.createTextNode("");
  const e = t, n = e.tagName.toLowerCase(), r = () => {
    const a = document.createDocumentFragment();
    for (const l of Array.from(e.childNodes)) a.appendChild(Ms(l));
    return a;
  };
  if (!xg.has(n)) return r();
  if (n === "a") {
    const a = e.getAttribute("href") || "";
    if (!kg.test(a)) return r();
  }
  const i = document.createElement(n), o = e.getAttribute("style"), s = Sg(o || "");
  if (s && i.setAttribute("style", s), n === "span") {
    const a = e.getAttribute("data-text-style");
    a && i.setAttribute("data-text-style", a);
  }
  if (n === "a") {
    i.setAttribute("href", e.getAttribute("href"));
    const a = e.getAttribute("target"), l = e.getAttribute("rel");
    a && i.setAttribute("target", a), l && i.setAttribute("rel", l);
  }
  for (const a of Array.from(e.childNodes)) i.appendChild(Ms(a));
  return i;
}
function Cu(t) {
  return t.replace(/&nbsp;/g, " ").replace(/\u00A0/g, " ");
}
function Ng(t) {
  const e = Cu(t);
  if (!e || !e.includes("<")) return e;
  const n = document.createElement("template");
  n.innerHTML = e;
  const r = document.createDocumentFragment();
  for (const s of Array.from(n.content.childNodes)) r.appendChild(Ms(s));
  const i = document.createElement("div");
  return i.appendChild(r), i.innerHTML.replace(/<strong(\s|>)/gi, "<b$1").replace(/<\/strong>/gi, "</b>").replace(/<em(\s|>)/gi, "<i$1").replace(/<\/em>/gi, "</i>").replace(/<p([^>]*)><\/p>/gi, "<p$1><br></p>");
}
function _b(t) {
  const e = Cu(t);
  if (!e || !e.includes("<")) return e;
  const n = document.createElement("template");
  return n.innerHTML = e, (n.content.textContent || "").replace(/\u00A0/g, " ").replace(/[ \t]+\n/g, `
`).replace(/\n{3,}/g, `

`).trim();
}
function jb(t) {
  return t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
function Cg(t) {
  return t.replace(/<span data-type="token"[^>]*>\{\{([^{}]+)\}\}<\/span>/g, "{{$1}}");
}
function rl(t) {
  return t.replace(/\{\{([^{}]+)\}\}/g, (e, n) => `<span data-type="token" data-field="${n}">{{${n}}}</span>`);
}
const Mg = { text: "#52525b" }, Tg = ({ node: t, selected: e, extension: n, editor: r, view: i, getPos: o }) => {
  var f;
  const s = t.attrs.field ?? "", a = n.options, l = ((f = a.resolve) == null ? void 0 : f.call(a, s)) ?? null, c = (l == null ? void 0 : l.color) ?? Mg, u = (l == null ? void 0 : l.label) ?? `{{${s}}}`, d = l == null ? void 0 : l.nested;
  return /* @__PURE__ */ p(
    Md,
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
        var w, k;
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
        const v = i.state.doc.resolve(m), x = v.nodeAfter;
        x && pn.isSelectable(x) && i.dispatch(i.state.tr.setSelection(new pn(v))), (k = a.onTokenClick) == null || k.call(a, s, g, m);
      },
      children: d ? /* @__PURE__ */ p("span", { className: "rt-token-nested", children: u }) : u
    }
  );
}, Eg = Bd.extend({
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
    return Cd(Tg);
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
    return ["span", Nd({ "data-type": "token" }, e), `{{${t.attrs.field ?? ""}}}`];
  },
  renderText({ node: t }) {
    return `{{${t.attrs.field ?? ""}}}`;
  }
});
function Bt(t) {
  var e;
  return !!t && ((e = t.type) == null ? void 0 : e.name) === "token";
}
function Li(t) {
  var e;
  return Bt(t) ? String(((e = t.attrs) == null ? void 0 : e.field) ?? "") : "";
}
function Ag(t, e) {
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
function $r(t, e, n) {
  return Bt(t) && Bt(e) && n(Li(t), Li(e));
}
function Jn(t, e, n) {
  const r = Ag(t, e);
  if (!r) return null;
  const { parent: i, index: o } = r;
  let s = o, a = o;
  for (; s > 0; ) {
    const h = i.maybeChild(s - 1), m = i.maybeChild(s);
    if (!$r(h, m, n)) break;
    s--;
  }
  for (; a + 1 < i.childCount; ) {
    const h = i.maybeChild(a), m = i.maybeChild(a + 1);
    if (!$r(h, m, n)) break;
    a++;
  }
  let l = e;
  for (let h = o - 1; h >= s; h--) l -= i.child(h).nodeSize;
  let c = e + i.child(o).nodeSize;
  for (let h = o + 1; h <= a; h++) c += i.child(h).nodeSize;
  const u = [], d = [];
  let f = l;
  for (let h = s; h <= a; h++)
    u.push(f), d.push(Li(i.child(h))), f += i.child(h).nodeSize;
  return { start: l, end: c, positions: u, keys: d };
}
function Wr(t, e, n) {
  const r = t.resolve(e);
  return r.parentOffset <= 0 || r.parentOffset >= r.parent.content.size ? !1 : $r(r.nodeBefore, r.nodeAfter, n);
}
function qr(t, e, n) {
  const r = t.resolve(e), i = r.nodeBefore, o = r.nodeAfter;
  return $r(i, o, n) ? Jn(t, e - i.nodeSize, n) : Bt(o) ? Jn(t, e, n) : Bt(i) ? Jn(t, e - i.nodeSize, n) : null;
}
function Ts(t, e, n) {
  const r = t.resolve(e), i = r.nodeAfter, o = r.nodeBefore;
  return !Bt(i) || !$r(o, i, n) ? null : Li(o);
}
function Ig(t, e) {
  const n = /* @__PURE__ */ new Map();
  return t.descendants((r, i, o, s) => {
    if (r.type.name !== "token") return;
    const a = o == null ? void 0 : o.maybeChild(s - 1), l = o == null ? void 0 : o.maybeChild(s + 1);
    return n.set(i, {
      linkedPrev: $r(a, r, e),
      linkedNext: $r(r, l, e)
    }), !1;
  }), n;
}
function $g(t, e, n, r) {
  if (e == null || !n || !r || n.left === 0 && n.right === 0 && r.left === 0 && r.right === 0) return t.start;
  const i = Math.min(n.left, r.left), o = Math.max(n.right, r.right);
  return e < (i + o) / 2 ? t.start : t.end;
}
function Rg(t, e, n, r, i) {
  var l, c, u, d;
  if (e.kind === "node") {
    const f = t.nodeAt(e.pos);
    if (!Bt(f)) return null;
    const h = Jn(t, e.pos, i);
    if (!h || h.positions.length <= 1) return null;
    const m = h.positions.indexOf(e.pos);
    return m < 0 ? null : r ? n === "ArrowLeft" ? { kind: "text", anchor: e.pos + f.nodeSize, head: h.start } : { kind: "text", anchor: e.pos, head: h.end } : n === "ArrowLeft" ? m > 0 ? { kind: "node", pos: h.positions[m - 1] } : { kind: "text", anchor: h.start, head: h.start } : m < h.positions.length - 1 ? { kind: "node", pos: h.positions[m + 1] } : { kind: "text", anchor: h.end, head: h.end };
  }
  const { anchor: o, head: s } = e;
  if (!r) {
    if (!e.empty) return null;
    const f = e.from;
    let h = null;
    if (n === "ArrowLeft")
      if (Wr(t, f, i))
        h = ((l = qr(t, f, i)) == null ? void 0 : l.start) ?? null;
      else {
        const m = t.resolve(f).nodeBefore;
        if (Bt(m)) {
          const g = Jn(t, f - m.nodeSize, i);
          g && g.positions.length > 1 && g.end === f && (h = g.start);
        }
      }
    else if (Wr(t, f, i))
      h = ((c = qr(t, f, i)) == null ? void 0 : c.end) ?? null;
    else {
      const m = t.resolve(f).nodeAfter;
      if (Bt(m)) {
        const g = Jn(t, f, i);
        g && g.positions.length > 1 && g.start === f && (h = g.end);
      }
    }
    return h == null ? null : { kind: "text", anchor: h, head: h };
  }
  let a = null;
  if (n === "ArrowLeft")
    if (Wr(t, s, i))
      a = ((u = qr(t, s, i)) == null ? void 0 : u.start) ?? null;
    else {
      const f = t.resolve(s).nodeBefore;
      if (Bt(f)) {
        const h = Jn(t, s - f.nodeSize, i);
        h && h.positions.length > 1 && h.end === s && (a = h.start);
      }
    }
  else if (Wr(t, s, i))
    a = ((d = qr(t, s, i)) == null ? void 0 : d.end) ?? null;
  else {
    const f = t.resolve(s).nodeAfter;
    if (Bt(f)) {
      const h = Jn(t, s, i);
      h && h.positions.length > 1 && h.start === s && (a = h.end);
    }
  }
  return a == null || a === s ? null : { kind: "text", anchor: o, head: a };
}
function il(t, e, n) {
  if (e.kind === "node") {
    const a = t.nodeAt(e.pos);
    return Bt(a) && Ts(t, e.pos, n) != null ? e.pos : null;
  }
  if (e.empty) return null;
  const { from: r, to: i } = e;
  if (r >= i) return null;
  const o = t.nodeAt(r);
  if (!Bt(o)) return null;
  if (r + o.nodeSize === i)
    return Ts(t, r, n) != null ? r : null;
  const s = Jn(t, r, n);
  return s && s.start === r && s.end === i && s.positions.length > 1 ? s.positions[s.positions.length - 1] : null;
}
function Dg(t, e, n = !0) {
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
      const d = t.resolve(a).nodeAfter;
      d != null && d.isText && String(d.text ?? "").startsWith(" ") && i(a, a + 1);
    }
    return !1;
  }), [...r.values()];
}
const ir = new Dn("tokenCompounds"), us = { activePos: null, savedSelection: null, savedDoc: null };
function ol() {
  return typeof performance < "u" && typeof performance.now == "function" ? performance.now() : Date.now();
}
function Es(t) {
  var n, r;
  const e = t;
  return !e || e.nodeType !== 1 ? null : (n = e.classList) != null && n.contains("rt-token") ? e : ((r = e.querySelector) == null ? void 0 : r.call(e, ".rt-token")) ?? null;
}
function ho(t) {
  return t instanceof pn && Bt(t.node) ? { kind: "node", pos: t.from } : t instanceof an ? {
    kind: "text",
    anchor: t.anchor,
    head: t.head,
    from: t.from,
    to: t.to,
    empty: t.empty
  } : null;
}
function sl(t, e, n) {
  const r = t.nodeAt(e);
  if (!Bt(r)) return null;
  const i = Ts(t, e, n);
  return i == null ? null : { key: Li(r), parentKey: i };
}
function Pg(t, e) {
  const n = Ig(t.state.doc, e);
  for (const [r, i] of n) {
    const o = Es(t.nodeDOM(r));
    o && (i.linkedPrev ? o.dataset.linkedPrev = "true" : delete o.dataset.linkedPrev, i.linkedNext ? o.dataset.linkedNext = "true" : delete o.dataset.linkedNext);
  }
}
const Lg = Cn.create({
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
      const a = Es(t.view.nodeDOM(i));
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
          const u = ho(o.selection);
          l = u ? il(o.doc, u, n) : null;
        }
        if (l == null) return !1;
        const c = sl(o.doc, l, n);
        return c ? (a && (s.setMeta(ir, {
          type: "activate",
          pos: l,
          selection: o.selection,
          doc: o.doc
        }), a(s), r(l, c.key, c.parentKey)), !0) : !1;
      },
      cancelTokenActivation: () => ({ state: i, tr: o, dispatch: s }) => {
        var l;
        const a = ir.getState(i);
        if (!(a != null && a.activePos)) return !1;
        if (s) {
          if (a.savedDoc === i.doc && a.savedSelection)
            o.setSelection(a.savedSelection);
          else {
            const c = i.doc.nodeAt(a.activePos);
            Bt(c) && pn.isSelectable(c) && o.setSelection(pn.create(i.doc, a.activePos));
          }
          o.setMeta(ir, { type: "cancel" }), s(o), t.view.focus(), (l = e.onCancel) == null || l.call(e);
        }
        return !0;
      },
      replaceTokenPart: (i, o) => ({ state: s, tr: a, dispatch: l }) => {
        var f, h;
        const c = ((f = ir.getState(s)) == null ? void 0 : f.activePos) ?? null;
        let u = o ?? c;
        if (u == null && s.selection instanceof pn && Bt(s.selection.node) && (u = s.selection.from), u == null) return !1;
        const d = s.doc.nodeAt(u);
        if (!Bt(d)) return !1;
        if (String(((h = d.attrs) == null ? void 0 : h.field) ?? "") !== i) {
          a.setNodeMarkup(u, void 0, { ...d.attrs, field: i });
          const m = a.doc.resolve(u);
          Bt(m.nodeAfter) && pn.isSelectable(m.nodeAfter) && a.setSelection(pn.create(a.doc, u));
        }
        return a.setMeta(ir, { type: "clear" }), l && l(a), !0;
      }
    };
  },
  addProseMirrorPlugins() {
    const t = this.options, e = (c, u) => {
      var d;
      return ((d = t.related) == null ? void 0 : d.call(t, c, u)) ?? !1;
    };
    let n = null, r = null;
    const i = (c) => {
      const u = c, d = c.target;
      !n || typeof u.clientX != "number" || !(d instanceof Node) || !n.dom.contains(d) || (r = { x: u.clientX, at: ol() });
    }, o = () => r && ol() - r.at < 1200 ? r.x : null, s = (c) => {
      const u = c;
      return !u || typeof u.getBoundingClientRect != "function" ? null : u.getBoundingClientRect();
    }, a = (c, u, d) => {
      const f = s(c.nodeDOM(u.positions[0])), h = s(c.nodeDOM(u.positions[u.positions.length - 1]));
      return $g(u, d, f, h);
    }, l = (c, u) => {
      var h;
      const d = sl(c.state.doc, u, e);
      if (!d) return !1;
      c.dispatch(
        c.state.tr.setMeta(ir, {
          type: "activate",
          pos: u,
          selection: c.state.selection,
          doc: c.state.doc
        })
      );
      const f = Es(c.nodeDOM(u));
      return (h = t.onActivate) == null || h.call(t, {
        pos: u,
        key: d.key,
        parentKey: d.parentKey,
        anchor: f,
        rect: (f == null ? void 0 : f.getBoundingClientRect()) ?? null
      }), !0;
    };
    return [
      new jn({
        key: ir,
        state: {
          init: () => us,
          apply(c, u) {
            const d = c.getMeta(ir);
            if ((d == null ? void 0 : d.type) === "activate")
              return { activePos: d.pos, savedSelection: d.selection, savedDoc: d.doc };
            if ((d == null ? void 0 : d.type) === "cancel" || (d == null ? void 0 : d.type) === "clear") return us;
            if (u.activePos != null && c.docChanged) {
              const f = c.mapping.mapResult(u.activePos, 1);
              return f.deleted ? us : { ...u, activePos: f.pos, savedDoc: null, savedSelection: null };
            }
            return u;
          }
        },
        props: {
          decorations(c) {
            const u = typeof t.spaceMarkers == "function" ? t.spaceMarkers() === !0 : t.spaceMarkers === !0;
            if (!u) return null;
            const d = ho(c.selection), f = Dg(c.doc, d, u);
            return f.length === 0 ? null : bi.create(
              c.doc,
              f.map((h) => Pl.inline(h.from, h.to, { class: "rt-token-space-marker" }))
            );
          },
          handleKeyDown(c, u) {
            if (!c.editable || u.defaultPrevented || cn(u) || u.metaKey || u.ctrlKey || u.altKey || c.composing) return !1;
            if (u.key === "ArrowLeft" || u.key === "ArrowRight") {
              const d = ho(c.state.selection);
              if (!d) return !1;
              const f = Rg(
                c.state.doc,
                d,
                u.key,
                u.shiftKey,
                e
              );
              if (!f) return !1;
              const h = c.state.tr;
              if (f.kind === "node") {
                const m = c.state.doc.nodeAt(f.pos);
                if (!Bt(m) || !pn.isSelectable(m)) return !1;
                h.setSelection(pn.create(c.state.doc, f.pos));
              } else
                h.setSelection(an.create(c.state.doc, f.anchor, f.head));
              return c.dispatch(h), !0;
            }
            if (u.key === "Enter" && !u.shiftKey) {
              const d = ho(c.state.selection);
              if (!d) return !1;
              const f = il(c.state.doc, d, e);
              return f == null ? !1 : l(c, f);
            }
            return !1;
          },
          handleDOMEvents: {
            pointerdown(c, u) {
              return i(u), !1;
            },
            mousedown(c, u) {
              if (i(u), !c.editable) return !1;
              const d = u;
              if (d.button !== 0 || d.metaKey || d.ctrlKey || d.altKey) return !1;
              const f = d.target instanceof Element ? d.target : null;
              if (!f || !c.dom.contains(f) || f.closest(".rt-token")) return !1;
              const h = c.posAtCoords({ left: d.clientX, top: d.clientY });
              if (!h || !Wr(c.state.doc, h.pos, e)) return !1;
              const m = qr(c.state.doc, h.pos, e);
              if (!m) return !1;
              d.preventDefault(), d.stopPropagation();
              const g = a(c, m, d.clientX);
              return c.focus(), c.dispatch(
                c.state.tr.setSelection(an.create(c.state.doc, g, g))
              ), !0;
            }
          }
        },
        appendTransaction(c, u, d) {
          if (!n || n.composing || !n.editable || !c.some((g) => g.selectionSet || g.docChanged)) return null;
          const f = d.selection;
          if (!(f instanceof an) || !f.empty || !Wr(d.doc, f.from, e)) return null;
          const h = qr(d.doc, f.from, e);
          if (!h) return null;
          const m = a(n, h, o());
          return m === f.from ? null : d.tr.setSelection(an.create(d.doc, m, m));
        },
        view(c) {
          n = c;
          let u = !1, d = null;
          const f = () => {
            u || c.isDestroyed || Pg(c, e);
          };
          return typeof MutationObserver < "u" && (d = new MutationObserver(f), d.observe(c.dom, { childList: !0, subtree: !0 })), queueMicrotask(f), {
            update(h) {
              n = h, f();
            },
            destroy() {
              u = !0, d == null || d.disconnect(), d = null, n === c && (n = null);
            }
          };
        }
      })
    ];
  }
}), zg = 240, Og = 280, Fg = ({ props: t, onApi: e }) => {
  const n = jo();
  Hi(typeof document < "u" ? document : null);
  const r = C(e);
  r.current = e, le(() => {
    r.current(n);
  }, [n]);
  const i = C(null);
  le(() => {
    var s;
    n.pointerDriven || Zn((s = i.current) == null ? void 0 : s.querySelector(".ui-item-highlighted"));
  }, [n.highlightedIndex, n.pointerDriven]), le(() => {
    t.items.length > 0 && n.highlightedIndex === -1 && n.setHighlighted(0, "keyboard");
  }, [t.items.length, n.highlightedIndex, n]);
  const o = _i();
  return /* @__PURE__ */ p(ji.Provider, { value: n, children: /* @__PURE__ */ p(
    "div",
    {
      role: "listbox",
      "data-token-popup": !0,
      className: "ui-menu rounded-lg shadow-xl p-1 flex flex-col min-w-[220px] overflow-y-auto",
      style: { width: Og, maxHeight: zg },
      onMouseDown: (s) => s.preventDefault(),
      children: /* @__PURE__ */ p("div", { ref: i, children: t.items.map((s) => /* @__PURE__ */ p(
        Bg,
        {
          item: s,
          d: o,
          command: () => t.command({ field: s.key })
        },
        s.key
      )) })
    }
  ) });
}, Bg = ({ item: t, d: e, command: n }) => {
  const { highlighted: r, pointerMove: i } = cc({
    label: () => t.label,
    activate: n
  }), o = Nt(), s = { padding: `${ne(8, 12, o)}px ${ne(12, 16, o)}px`, fontSize: ne(12, 14, o) };
  return /* @__PURE__ */ A(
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
}, al = () => {
  let t = null;
  const e = (r) => {
    t && (t.props = r, t.holder.style.display = r.items.length > 0 ? "" : "none", t.root.render(
      /* @__PURE__ */ p(Fg, { props: r, onApi: (i) => {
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
        var u, d;
        if (!t) return;
        const l = (d = (u = t.props) == null ? void 0 : u.clientRect) == null ? void 0 : d.call(u), c = l && !s.endsWith("-end") ? l.width : 0;
        t.holder.style.position = a, t.holder.style.left = `${i + c}px`, t.holder.style.top = `${o}px`;
      }
    }));
  };
  return {
    onStart(r) {
      const i = document.createElement("div");
      i.style.zIndex = "10002";
      const o = Kd(i);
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
        if (a === "Enter" && cn(r)) return !1;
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
}, Kg = vg.create({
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
}), wo = new Dn("retainedSelectionHighlight"), Hg = Cn.create({
  name: "retainedSelectionHighlight",
  addProseMirrorPlugins() {
    return [
      new jn({
        key: wo,
        state: {
          init: () => ({ held: !1, decorations: bi.empty }),
          apply(t, e) {
            const n = t.getMeta(wo), r = n ? n.held : e.held;
            if (!r) return { held: !1, decorations: bi.empty };
            const { from: i, to: o, empty: s } = t.selection;
            return {
              held: r,
              decorations: s ? bi.empty : bi.create(t.doc, [Pl.inline(i, o, { class: "rt-retained-selection" })])
            };
          }
        },
        props: {
          decorations(t) {
            var e;
            return (e = wo.getState(t)) == null ? void 0 : e.decorations;
          }
        }
      })
    ];
  }
}), Wb = {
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
function Mu(t, e) {
  const n = t.state.doc.resolve(e).nodeBefore;
  return n && n.type.name === "token" ? n.attrs.field ?? "" : null;
}
function _g(t) {
  const e = t.state.selection.$from, n = e.nodeBefore;
  if (!(n != null && n.isText)) return null;
  const r = n.text || "", i = r.lastIndexOf(".");
  if (i < 0) return null;
  const o = e.pos - r.length + i, s = Mu(t, o);
  return s == null ? null : { chipKey: s, dotPos: o };
}
const jg = Et.forwardRef(({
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
  onTokenClick: d,
  onSelectionChange: f,
  tokenRelationship: h,
  onTokenPartActivate: m,
  onTokenPartCancel: g,
  markBoundarySpaces: y
}, v) => {
  const x = Zt(), w = (x == null ? void 0 : x.mode) ?? "dark", k = (x == null ? void 0 : x.accent) ?? "zinc", N = C(l);
  N.current = l;
  const M = C(c);
  M.current = c;
  const D = C(u);
  D.current = u;
  const T = C(d);
  T.current = d;
  const S = C(f);
  S.current = f;
  const E = C(h);
  E.current = h;
  const I = C(m);
  I.current = m;
  const P = C(g);
  P.current = g;
  const V = C(y);
  V.current = y;
  const q = C(null), J = C(null), G = C(e);
  G.current = e;
  const Q = C(r);
  Q.current = r;
  const K = C(a);
  K.current = a;
  const re = C(null), ue = (he) => {
    var be;
    const Ee = he.getAttributes("textStyle"), Ie = he.getAttributes("reportTextStyle"), { from: F, to: U, empty: W } = he.state.selection;
    let ye = !1, ve = !1, ze = !1;
    if (!W) {
      const ae = /* @__PURE__ */ new Set(), $e = /* @__PURE__ */ new Set(), _ = /* @__PURE__ */ new Set();
      he.state.doc.nodesBetween(F, U, (te) => {
        if (!te.isText) return;
        const fe = te.marks.find((se) => se.type.name === "textStyle");
        ae.add((fe == null ? void 0 : fe.attrs.fontFamily) || ""), $e.add((fe == null ? void 0 : fe.attrs.fontSize) || "");
        const ce = te.marks.find((se) => se.type.name === "reportTextStyle");
        _.add((ce == null ? void 0 : ce.attrs.styleId) || "");
      }), ye = ae.size > 1, ve = $e.size > 1, ze = _.size > 1;
    }
    const we = {
      bold: he.isActive("bold"),
      italic: he.isActive("italic"),
      underline: he.isActive("underline"),
      strike: he.isActive("strike"),
      link: he.isActive("link"),
      color: Ee.color || "",
      fontFamily: Ee.fontFamily || "",
      fontSize: Ee.fontSize || "",
      textStyle: Ie.styleId || "",
      hasSelection: !W,
      fontFamilyMixed: ye,
      fontSizeMixed: ve,
      textStyleMixed: ze
    }, O = re.current;
    O && O.bold === we.bold && O.italic === we.italic && O.underline === we.underline && O.strike === we.strike && O.link === we.link && O.color === we.color && O.fontFamily === we.fontFamily && O.fontSize === we.fontSize && O.textStyle === we.textStyle && O.hasSelection === we.hasSelection && O.fontFamilyMixed === we.fontFamilyMixed && O.fontSizeMixed === we.fontSizeMixed && O.textStyleMixed === we.textStyleMixed || (re.current = we, (be = K.current) == null || be.call(K, we));
  }, xe = (he) => {
    var W;
    const Ee = he.state.selection;
    let Ie = null;
    Ee instanceof pn && Ee.node.type.name === "token" ? (Ie = { key: Ee.node.attrs.field ?? "", pos: Ee.from }, q.current = Ee.from) : q.current != null && (q.current = he.state.tr.mapping.map(q.current));
    const F = J.current, U = F && Ie && F.key === Ie.key && F.pos === Ie.pos;
    !F && !Ie || U || (J.current = Ie, (W = S.current) == null || W.call(S, Ie));
  }, $ = (he) => {
    const Ee = Ng(Cg(he));
    return /^(<p[^>]*>(?:<br\s*\/?>)?<\/p>)+$/.test(Ee) ? "" : Ee;
  }, Le = Et.useMemo(() => {
    const he = {
      char: "@",
      // Any prefix — `@` fires mid-word too (emails aren't a concern in the
      // film-schedule text blocks); a space-only prefix made the popup feel
      // dead when typing after a letter.
      allowedPrefixes: null,
      items: ({ query: U }) => {
        var W;
        return ((W = M.current) == null ? void 0 : W.call(M, U)) ?? [];
      },
      command: ({ editor: U, range: W, props: ye }) => {
        U.chain().focus().insertContentAt(W, { type: "token", attrs: { field: ye.field } }).run();
      },
      render: al
    }, Ee = Eg.configure({
      resolve: N.current ?? null,
      suggestion: he,
      onTokenClick: (U, W, ye) => {
        var ve;
        q.current = ye, (ve = T.current) == null || ve.call(T, U, W, ye);
      }
    }), Ie = Cn.create({
      name: "tokenAttributeSuggestion",
      addProseMirrorPlugins() {
        return [
          Fd({
            pluginKey: new Dn("tokenAttributeSuggestion"),
            editor: this.editor,
            char: ".",
            // The gate is `shouldShow` (a chip must sit immediately before the
            // dot), not the prefix rule — the prefix here is an atom, not text.
            allowedPrefixes: null,
            decorationClass: "suggestion-attr",
            shouldShow: ({ editor: U, range: W }) => Mu(U, W.from) != null,
            items: ({ editor: U, query: W }) => {
              var ve;
              const ye = _g(U);
              return ye ? ((ve = D.current) == null ? void 0 : ve.call(D, ye.chipKey, W)) ?? [] : [];
            },
            command: ({ editor: U, range: W, props: ye }) => {
              U.chain().focus().insertContentAt(W, { type: "token", attrs: { field: ye.field } }).run();
            },
            render: al
          })
        ];
      }
    }), F = Lg.configure({
      related: (U, W) => {
        var ye;
        return ((ye = E.current) == null ? void 0 : ye.call(E, U, W)) ?? !1;
      },
      onActivate: (U) => {
        var W;
        return (W = I.current) == null ? void 0 : W.call(I, U);
      },
      onCancel: () => {
        var U;
        return (U = P.current) == null ? void 0 : U.call(P);
      },
      spaceMarkers: () => V.current === !0
    });
    return [Ee, Ie, F];
  }, []), Ke = Et.useMemo(() => {
    if (!(!o && !s))
      return {
        role: "textbox",
        "aria-multiline": "true",
        ...s ? { "aria-labelledby": s } : { "aria-label": o ?? "" }
      };
  }, [o, s]), Ce = Et.useMemo(
    () => Ke ? { attributes: Ke } : void 0,
    [Ke]
  ), de = Td({
    immediatelyRender: !1,
    /* TipTap owns the editable node; `editorProps.attributes` is its supported
       hook for ARIA. An unnamed rich-text region is announced as a bare
       "textbox" — consumers pass the block's name ("Notes", "Call sheet
       prose"). */
    ...Ce ? { editorProps: Ce } : {},
    extensions: [
      Id,
      $d.configure({ placeholder: n }),
      Rd,
      Dd,
      Pd,
      Kg,
      Hg,
      Ld,
      Od,
      // Links: typed/pasted URLs auto-link; anchors open in a new tab and are
      // inert while editing (openOnClick false). Stored HTML keeps the <a>
      // (sanitizer whitelists it) so print/PDF anchors stay clickable.
      zd.configure({
        openOnClick: !1,
        autolink: !0,
        linkOnPaste: !0,
        HTMLAttributes: { target: "_blank", rel: "noreferrer" }
      }),
      ...Le
    ],
    content: rl(t || ""),
    editable: !r,
    onUpdate: ({ editor: he }) => {
      G.current($(he.getHTML()));
    },
    // Every transaction — including storedMarks-only toggles with a collapsed
    // caret, which never reach `update` (doc unchanged) yet DO change what
    // the next keystroke applies. reportState skips unchanged values.
    onTransaction: ({ editor: he }) => {
      ue(he), xe(he);
    }
  });
  return le(() => {
    if (!de || de.isFocused) return;
    $(de.getHTML()) !== t && (re.current = null, de.commands.setContent(rl(t || ""), { emitUpdate: !1 }), ue(de));
  }, [t, de]), le(() => {
    de && de.setEditable(!r);
  }, [r, de]), le(() => {
    de && (re.current = null, ue(de), xe(de));
  }, [de]), Ds(v, () => ({
    exec: (he, Ee, Ie) => {
      if (!de || Q.current) return;
      const F = de.chain(), U = (Ie == null ? void 0 : Ie.focus) === !1 ? F : F.focus();
      switch (he) {
        case "bold":
          U.toggleBold().run();
          break;
        case "italic":
          U.toggleItalic().run();
          break;
        case "underline":
          U.toggleUnderline().run();
          break;
        case "strikeThrough":
          U.toggleStrike().run();
          break;
        case "foreColor":
          Ee && U.setColor(Ee).run();
          break;
        case "unsetColor":
          U.unsetColor().run();
          break;
        case "fontFamily":
          Ee && U.setFontFamily(Ee).run();
          break;
        case "unsetFontFamily":
          U.unsetFontFamily().run();
          break;
        case "fontSize":
          Ee && U.setFontSize(Ee).run();
          break;
        case "unsetFontSize":
          U.unsetFontSize().run();
          break;
        // Linked named style: mark the run with the consumer's style id. Direct
        // font family/size on the range is cleared so the linked style's
        // typography takes effect (the object-level precedent); bold/italic
        // marks stay — direct character formatting still wins (Word).
        case "textStyle":
          Ee && U.setMark("reportTextStyle", { styleId: Ee }).unsetFontFamily().unsetFontSize().run();
          break;
        case "unsetTextStyle":
          U.unsetMark("reportTextStyle").run();
          break;
        // Clear every inline mark (bold/italic/underline/strike/color/font/
        // link) and normalize the block — the cell-chrome Reset path.
        case "clearFormatting":
          U.unsetAllMarks().clearNodes().run();
          break;
        case "link":
          Ee && U.extendMarkRange("link").setLink({ href: Ee }).run();
          break;
        case "unlink":
          U.extendMarkRange("link").unsetLink().run();
          break;
      }
    },
    focus: (he) => de == null ? void 0 : de.commands.focus(he),
    insertToken: (he) => {
      !de || Q.current || de.chain().focus().insertContent({ type: "token", attrs: { field: he } }).run();
    },
    replaceToken: (he) => {
      if (!de || Q.current) return;
      const Ee = q.current;
      Ee != null && de.commands.command(({ tr: Ie }) => {
        const F = Ie.doc.nodeAt(Ee);
        if (!F || F.type.name !== "token") return !1;
        Ie.setNodeMarkup(Ee, void 0, { field: he });
        const U = Ie.doc.resolve(Ee);
        return U.nodeAfter && U.nodeAfter.type.name === "token" && Ie.setSelection(new pn(U)), !0;
      });
    },
    holdSelectionHighlight: (he) => {
      !de || de.isDestroyed || de.view.dispatch(de.state.tr.setMeta(wo, { held: he }));
    },
    activateTokenPart: (he) => !de || de.isDestroyed || Q.current ? !1 : de.commands.activateTokenPart(he),
    cancelTokenActivation: () => {
      !de || de.isDestroyed || Q.current || de.commands.cancelTokenActivation();
    },
    replaceTokenPart: (he, Ee) => !de || de.isDestroyed || Q.current ? !1 : de.commands.replaceTokenPart(he, Ee)
  }), [de]), /* @__PURE__ */ p("div", { "data-mode": w, "data-accent": k, className: "contents", children: /* @__PURE__ */ p(Ed, { editor: de, className: `richtext-editor ${i || ""}` }) });
});
jg.displayName = "RichTextEditor";
const Wg = ["Helvetica", "Arial", "Times New Roman", "Georgia", "Courier New"], qg = ["#b91c1c", "#b45309", "#15803d", "#1d4ed8", "#7c3aed", "#6b7280"], ll = ({ className: t = "w-3 h-3" }) => /* @__PURE__ */ p("span", { className: `${t} rounded-full border border-[color:var(--ui-input-border)] relative inline-flex items-center justify-center shrink-0`, children: /* @__PURE__ */ p("span", { className: "absolute left-0 right-0 top-1/2 h-px bg-[var(--ui-text-muted)] -rotate-45" }) }), Vg = ({ value: t, disabled: e, onChange: n, mixed: r }) => {
  const [i, o] = oe(!1), s = Zt();
  s == null || s.mode;
  const a = Ki(s);
  return /* @__PURE__ */ p(
    Wi,
    {
      open: i,
      onOpenChange: o,
      theme: a,
      width: "w-44",
      trigger: /* @__PURE__ */ A("button", { type: "button", disabled: e, className: `${Nh} w-28 justify-between`, children: [
        r ? /* @__PURE__ */ p("span", { className: "truncate italic text-[color:var(--ui-text-faint)]", children: "Mixed" }) : /* @__PURE__ */ p("span", { className: "truncate", style: { fontFamily: t || "Helvetica" }, children: t || "Helvetica" }),
        /* @__PURE__ */ p($n, { className: "w-3 h-3 text-[color:var(--ui-text-faint)] shrink-0" })
      ] }),
      children: Wg.map((l) => /* @__PURE__ */ p(_r, { onClick: () => {
        n(l), o(!1);
      }, icon: !r && l === t ? /* @__PURE__ */ p(fr, { className: "w-3.5 h-3.5" }) : void 0, children: /* @__PURE__ */ p("span", { style: { fontFamily: l }, children: l }) }, l))
    }
  );
}, Yg = ({ editorRef: t, disabled: e, active: n }) => {
  const [r, i] = oe(!1), o = Wo(), s = Zt(), a = (s == null ? void 0 : s.mode) ?? "dark", l = Ki(s), [c, u] = oe(""), d = () => {
    var h;
    const f = c.trim();
    f && ((h = t.current) == null || h.exec("link", f), i(!1));
  };
  return /* @__PURE__ */ p(
    Wi,
    {
      open: r,
      onOpenChange: i,
      theme: l,
      width: "w-64",
      trigger: /* @__PURE__ */ p(
        Wt,
        {
          theme: a,
          active: n,
          disabled: e,
          onMouseDown: (f) => f.preventDefault(),
          style: { ...o.toggle, padding: 0 },
          className: "justify-center",
          title: "Link",
          "aria-label": "Link",
          children: /* @__PURE__ */ p(ud, { className: "w-3 h-3" })
        }
      ),
      children: /* @__PURE__ */ A("div", { className: "p-2 flex flex-col gap-2", children: [
        /* @__PURE__ */ p(
          "input",
          {
            value: c,
            onChange: (f) => u(f.target.value),
            placeholder: "https://…",
            autoFocus: !0,
            onKeyDown: (f) => {
              if (f.key === "Enter") {
                if (f.preventDefault(), cn(f)) return;
                d();
              }
            },
            style: o.input,
            className: kh + " w-full ui-touch-editable"
          }
        ),
        /* @__PURE__ */ A("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ p(Wt, { theme: a, onClick: d, style: o.control, disabled: !c.trim(), children: "Apply" }),
          /* @__PURE__ */ p(
            Wt,
            {
              theme: a,
              onClick: () => {
                var f;
                (f = t.current) == null || f.exec("unlink"), i(!1);
              },
              style: o.control,
              children: "Remove"
            }
          )
        ] })
      ] })
    }
  );
}, qb = ({ editorRef: t, disabled: e, active: n, lockedFormatting: r, trailing: i, font: o, fontSizeSlot: s, showClearFormatting: a, dividers: l = !0 }) => {
  const [c, u] = oe(!1), d = (w, k) => {
    var N;
    return (N = t.current) == null ? void 0 : N.exec(w, k);
  }, f = Wo(), h = Zt(), m = (h == null ? void 0 : h.mode) ?? "dark", g = Ki(h), y = (w) => !!(r != null && r[w]), v = "flex items-center gap-1 shrink-0", x = l ? /* @__PURE__ */ p("div", { className: gc }) : null;
  return /* @__PURE__ */ A("div", { className: `flex flex-wrap items-center ${l ? "gap-x-1" : "gap-x-2"} gap-y-1.5`, children: [
    /* @__PURE__ */ A("div", { className: v, children: [
      /* @__PURE__ */ p(br, { content: (r == null ? void 0 : r.bold) || "Bold", children: /* @__PURE__ */ p(Wt, { theme: m, "aria-label": "Bold", active: ((n == null ? void 0 : n.bold) ?? !1) || y("bold"), disabled: e || y("bold"), onMouseDown: (w) => w.preventDefault(), onClick: () => d("bold"), style: { ...f.toggle, padding: 0 }, className: "justify-center font-bold", children: "B" }) }),
      /* @__PURE__ */ p(br, { content: (r == null ? void 0 : r.italic) || "Italic", children: /* @__PURE__ */ p(Wt, { theme: m, "aria-label": "Italic", active: ((n == null ? void 0 : n.italic) ?? !1) || y("italic"), disabled: e || y("italic"), onMouseDown: (w) => w.preventDefault(), onClick: () => d("italic"), style: { ...f.toggle, padding: 0 }, className: "justify-center italic", children: "I" }) }),
      /* @__PURE__ */ p(br, { content: "Underline", children: /* @__PURE__ */ p(Wt, { theme: m, "aria-label": "Underline", active: (n == null ? void 0 : n.underline) ?? !1, disabled: e, onMouseDown: (w) => w.preventDefault(), onClick: () => d("underline"), style: { ...f.toggle, padding: 0 }, className: "justify-center", children: /* @__PURE__ */ p(ad, { className: "w-3 h-3" }) }) }),
      /* @__PURE__ */ p(br, { content: "Strikethrough", children: /* @__PURE__ */ p(Wt, { theme: m, "aria-label": "Strikethrough", active: (n == null ? void 0 : n.strike) ?? !1, disabled: e, onMouseDown: (w) => w.preventDefault(), onClick: () => d("strikeThrough"), style: { ...f.toggle, padding: 0 }, className: "justify-center", children: /* @__PURE__ */ p(ld, { className: "w-3 h-3" }) }) })
    ] }),
    x,
    /* @__PURE__ */ p("div", { className: v, children: /* @__PURE__ */ p(Yg, { editorRef: t, disabled: e, active: (n == null ? void 0 : n.link) ?? !1 }) }),
    x,
    /* @__PURE__ */ p("div", { className: v, children: /* @__PURE__ */ p(
      Wi,
      {
        open: c,
        onOpenChange: u,
        theme: g,
        width: "w-36",
        trigger: /* @__PURE__ */ A(Wt, { theme: m, disabled: e, style: f.control, className: "justify-between min-w-0", title: "Text color", children: [
          n != null && n.color ? /* @__PURE__ */ p("span", { className: "w-3 h-3 rounded-full border border-[color:var(--ui-input-border)] shrink-0", style: { background: n.color } }) : /* @__PURE__ */ p(ll, {}),
          /* @__PURE__ */ p($n, { className: "w-3 h-3 text-[color:var(--ui-text-faint)]" })
        ] }),
        children: /* @__PURE__ */ A("div", { className: "grid grid-cols-4 gap-1 p-2", children: [
          /* @__PURE__ */ p(
            "button",
            {
              onClick: () => {
                d("unsetColor"), u(!1);
              },
              className: `w-7 h-7 rounded border border-[color:var(--ui-input-border)] hover:border-[var(--ui-input-focus-border)] transition-colors flex items-center justify-center ${n != null && n.color ? "" : "ring-2 ring-[var(--ui-check-ring)]"}`,
              title: "Default (black ink)",
              children: /* @__PURE__ */ p(ll, { className: "w-3.5 h-3.5" })
            }
          ),
          qg.map((w) => /* @__PURE__ */ p(
            "button",
            {
              onClick: () => {
                d("foreColor", w), u(!1);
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
    (o || s || a) && /* @__PURE__ */ A(At, { children: [
      x,
      /* @__PURE__ */ A("div", { className: "flex min-w-0 flex-wrap items-center gap-1", children: [
        o && /* @__PURE__ */ p(Vg, { value: o.value || "Helvetica", mixed: o.mixed, disabled: e, onChange: o.onChange }),
        /* @__PURE__ */ A("div", { className: "flex shrink-0 items-center gap-1", children: [
          s,
          a && /* @__PURE__ */ p(br, { content: "Clear formatting", children: /* @__PURE__ */ p(
            Wt,
            {
              theme: m,
              "aria-label": "Clear formatting",
              disabled: e,
              onMouseDown: (w) => w.preventDefault(),
              onClick: () => d("clearFormatting"),
              style: { ...f.toggle, padding: 0 },
              className: "justify-center",
              children: /* @__PURE__ */ p(cd, { className: "w-3 h-3" })
            }
          ) })
        ] })
      ] })
    ] }),
    i && /* @__PURE__ */ A(At, { children: [
      x,
      /* @__PURE__ */ p("div", { className: v, children: i })
    ] })
  ] });
};
function la(t, e, n) {
  return Math.max(e, Math.min(n, t));
}
function Ug(t, e, n, r, i) {
  return la(t + e * i, n, r);
}
const Gg = 2;
function Jg(t, e, n, r, i) {
  return la(t + Math.trunc(e / Gg) * i, n, r);
}
const Xg = 3;
function Vb({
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
  placeholder: d,
  theme: f
}) {
  const [h, m] = oe(null), [g, y] = oe(!1), v = C(!1), x = C(null), w = C(null), k = C(null), N = Nt(), M = fc(), D = c === void 0;
  le(() => () => {
    var K;
    return (K = x.current) == null ? void 0 : K.call(x);
  }, []), at(() => {
    const K = k.current, re = w.current;
    !D && K && re && (re.style.color = getComputedStyle(K).color);
  }, [D, c]), le(() => {
    v.current || m(null);
  }, [t]);
  const T = t ?? r, S = h !== null ? h : t != null ? String(t) : d ? "" : String(r), E = (K) => la(K, e, n), I = (K) => {
    const re = Ug(T, K, e, n, o);
    re !== T && (v.current && m(String(re)), i(re));
  }, P = (K) => {
    if (a || s || K.pointerType !== "mouse" || K.button !== 0) return;
    const re = K.currentTarget, ue = K.clientY, xe = T;
    let $ = xe, Le = !1;
    const Ke = (de) => {
      const he = ue - de.clientY;
      if (!Le) {
        if (Math.abs(he) < Xg) return;
        Le = !0, re.blur(), re.style.userSelect = "none";
      }
      const Ee = Jg(xe, he, e, n, o);
      Ee !== $ && ($ = Ee, i(Ee));
    }, Ce = () => {
      x.current = null, window.removeEventListener("pointermove", Ke), window.removeEventListener("pointerup", Ce), window.removeEventListener("pointercancel", Ce), re.style.userSelect = "", Le && re.blur();
    };
    x.current = Ce, window.addEventListener("pointermove", Ke), window.addEventListener("pointerup", Ce), window.addEventListener("pointercancel", Ce);
  }, V = (K) => ({
    type: "button",
    tabIndex: -1,
    "aria-label": K === 1 ? "Increase" : "Decrease",
    disabled: !!a || !!s || (K === 1 ? T >= n : T <= e),
    /* Keep the input's focus (desktop) WITHOUT killing the tap: WebKit
       suppresses the click when a pointerdown's default is cancelled, so an
       iPhone/iPad stepper tap went dead. `mousedown` preserves the focus but
       does not cancel the click. */
    onMouseDown: (re) => re.preventDefault(),
    onClick: () => I(K)
  }), q = D ? ne(22, 30, N) : ne(16, 22, N), J = D ? ne(14, 18, N) : ne(11, 15, N), G = Math.max(0, Math.ceil((24 - (q - 2)) / 2)), Q = Math.round(ne(11, 5, N));
  return /* @__PURE__ */ A(
    "span",
    {
      ref: w,
      className: `ui-number ${D ? "ui-number-box" : ""}`,
      ...f ? { "data-theme": f } : {},
      children: [
        /* @__PURE__ */ p(
          "input",
          {
            ref: k,
            type: "number",
            "aria-label": l,
            title: u,
            placeholder: d,
            value: S,
            readOnly: s,
            disabled: a,
            className: c ?? "ui-input w-20",
            style: {
              ...D ? { ...M, minHeight: ne(28, 36, N) } : {},
              paddingRight: q + 2,
              cursor: a || s ? void 0 : g ? "text" : "ns-resize"
            },
            onFocus: () => {
              v.current = !0, y(!0);
            },
            onChange: (K) => {
              const re = K.target.value;
              m(re);
              const ue = parseInt(re, 10);
              re !== "" && !Number.isNaN(ue) && i(E(ue));
            },
            onBlur: () => {
              if (v.current = !1, y(!1), h === null) return;
              const K = parseInt(h, 10);
              Number.isNaN(K) || i(E(K)), m(null);
            },
            onKeyDown: (K) => {
              if (K.key === "Enter") {
                if (cn(K)) return;
                K.target.blur();
              }
              K.key === "Escape" && (m(null), K.target.blur()), !s && !a && (K.key === "ArrowUp" || K.key === "ArrowDown") && (K.preventDefault(), I(K.key === "ArrowUp" ? 1 : -1));
            },
            onPointerDown: P
          }
        ),
        /* @__PURE__ */ A(
          "span",
          {
            className: "ui-number-steppers",
            style: {
              width: q,
              "--ui-number-step-hit-x": `${G}px`,
              "--ui-number-step-overhang": `${Q}px`
            },
            children: [
              /* @__PURE__ */ p("button", { ...V(1), className: "ui-number-step", children: /* @__PURE__ */ p(dd, { style: { width: J, height: J } }) }),
              /* @__PURE__ */ p("button", { ...V(-1), className: "ui-number-step", children: /* @__PURE__ */ p($n, { style: { width: J, height: J } }) })
            ]
          }
        )
      ]
    }
  );
}
function Yb({ title: t, icon: e, count: n, tone: r = "default", collapsed: i, onToggle: o, trailing: s, bodyClass: a, className: l = "", dataProps: c, children: u }) {
  const d = Nt(), f = cr({ px: 12, py: 8, fs: 12 }, { px: 14, py: 12, fs: 14 }), h = ne(14, 16, d), m = { width: h, height: h }, g = ne(10, 12, d);
  return /* @__PURE__ */ A("div", { ...c, className: `ui-card ${r === "danger" ? "ui-card-danger" : ""} ${l}`, children: [
    /* @__PURE__ */ A("div", { className: "flex flex-wrap items-center gap-x-2 gap-y-1 bg-[var(--ui-card-header-bg)] text-[color:var(--ui-card-header-text)] hover:bg-[var(--ui-card-header-hover)] transition-colors", style: f, children: [
      /* @__PURE__ */ A(
        "button",
        {
          type: "button",
          onClick: o,
          className: "flex items-center gap-2 flex-1 min-w-0 text-left cursor-pointer",
          children: [
            i ? /* @__PURE__ */ p(Ti, { className: "text-[color:var(--ui-card-header-muted)] shrink-0", style: m }) : /* @__PURE__ */ p($n, { className: "text-[color:var(--ui-card-header-muted)] shrink-0", style: m }),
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
function Qg({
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
      children: /* @__PURE__ */ p(fd, { className: "w-3.5 h-3.5", "aria-hidden": !0 })
    }
  );
}
const Tu = 4;
function Zg(t, e, n = Tu) {
  return Math.hypot(t, e) >= n;
}
function cl(t, e, n) {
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
function ey(t, e, n, r, i) {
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
function ty({
  rows: t,
  rowElement: e,
  onReorder: n
}) {
  const r = C(t);
  r.current = t;
  const i = C(e);
  i.current = e;
  const o = C(n);
  o.current = n;
  const s = C(null), [a, l] = oe(null), c = ee((f) => {
    const h = f.grip.ownerDocument.defaultView ?? window;
    h.removeEventListener("pointermove", f.onMove, !0), h.removeEventListener("pointerup", f.onUp, !0), h.removeEventListener("pointercancel", f.onCancel, !0), h.removeEventListener("keydown", f.onKey, !0), f.grip.removeEventListener("lostpointercapture", f.onLost), f.activated && f.doc && (f.doc.body.style.userSelect = f.prevUserSelect);
    try {
      f.grip.hasPointerCapture(f.pointerId) && f.grip.releasePointerCapture(f.pointerId);
    } catch {
    }
    s.current === f && (s.current = null), l(null);
  }, []);
  le(() => () => {
    const f = s.current;
    f && c(f);
  }, [c]);
  const u = ee((f) => ({
    onPointerDown: (h) => {
      if (s.current || !h.isPrimary || h.pointerType === "mouse" && h.button !== 0) return;
      const m = r.current.find((w) => w.key === f);
      if (!m || m.draggable === !1) return;
      const g = h.currentTarget, y = g.ownerDocument, v = y.defaultView ?? window;
      try {
        g.focus({ preventScroll: !0 });
      } catch {
      }
      const x = {
        pointerId: h.pointerId,
        key: f,
        grip: g,
        startX: h.clientX,
        startY: h.clientY,
        rows: r.current,
        activated: !1,
        geometry: null,
        doc: null,
        prevUserSelect: ""
      };
      x.onMove = (w) => {
        if (s.current !== x || w.pointerId !== x.pointerId) return;
        const k = w.clientX - x.startX, N = w.clientY - x.startY;
        if (!x.activated) {
          if (!Zg(k, N, Tu)) return;
          const E = x.rows.map((P) => {
            var J;
            if (!(P.draggable !== !1)) return { key: P.key, zone: P.zone, draggable: !1, top: 0, height: 0 };
            const q = (J = i.current(P.key)) == null ? void 0 : J.getBoundingClientRect();
            return {
              key: P.key,
              zone: P.zone,
              draggable: !0,
              top: (q == null ? void 0 : q.top) ?? 0,
              height: (q == null ? void 0 : q.height) ?? 0
            };
          }), I = E.find((P) => P.key === x.key);
          if (!I || I.height <= 0) {
            c(x);
            return;
          }
          x.activated = !0, x.geometry = E, x.doc = y, x.prevUserSelect = y.body.style.userSelect, y.body.style.userSelect = "none";
        }
        w.preventDefault();
        const M = x.geometry, D = M.find((E) => E.key === x.key), T = D.top + D.height / 2 + (w.clientY - x.startY), S = cl(M, x.key, T) ?? x.key;
        l({ key: x.key, overKey: S, deltaY: w.clientY - x.startY, geometry: M });
      }, x.onUp = (w) => {
        if (s.current !== x || w.pointerId !== x.pointerId) return;
        if (!x.activated) {
          c(x);
          return;
        }
        w.preventDefault();
        const k = x.geometry, N = k.find((T) => T.key === x.key), M = N ? cl(k, x.key, N.top + N.height / 2 + (w.clientY - x.startY)) ?? x.key : x.key, D = x.key;
        c(x), M !== D && o.current(D, M);
      }, x.onCancel = (w) => {
        s.current !== x || w.pointerId !== x.pointerId || c(x);
      }, x.onKey = (w) => {
        w.key !== "Escape" || s.current !== x || (w.preventDefault(), w.stopPropagation(), w.stopImmediatePropagation(), c(x));
      }, x.onLost = () => {
        s.current === x && c(x);
      }, s.current = x, v.addEventListener("pointermove", x.onMove, !0), v.addEventListener("pointerup", x.onUp, !0), v.addEventListener("pointercancel", x.onCancel, !0), v.addEventListener("keydown", x.onKey, !0), g.addEventListener("lostpointercapture", x.onLost);
      try {
        g.setPointerCapture(h.pointerId);
      } catch {
      }
    }
  }), [c]), d = ee((f) => {
    if (!a) return;
    const h = a.geometry.find((y) => y.key === a.key);
    if (!h) return;
    if (f === a.key)
      return {
        transform: `translateY(${Math.round(a.deltaY)}px)`,
        transition: "none",
        zIndex: 30,
        position: "relative"
      };
    const g = ey(
      a.geometry,
      a.key,
      a.overKey,
      a.deltaY,
      h.height
    ).get(f);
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
    rowStyle: d
  };
}
const ny = "a[href], area[href], button, input, select, textarea, [tabindex]";
function ul(t) {
  const e = t.ownerDocument.defaultView;
  if (!e || !(t instanceof e.HTMLElement) || t.matches(":disabled") || t.getAttribute("aria-disabled") === "true" || t.closest("[inert]") || t.hidden) return !1;
  const n = t.getAttribute("tabindex");
  if (n !== null && Number(n) < 0) return !1;
  const r = e.getComputedStyle(t);
  return r.display === "none" || r.visibility === "hidden" ? !1 : t.getClientRects().length > 0;
}
function Eu(t) {
  if (!t) return !0;
  const e = t.ownerDocument, n = e.activeElement;
  return !n || n === e.body || n === e.documentElement ? !0 : t.contains(n);
}
function Au(t, e) {
  if (e && ul(e)) {
    e.focus();
    return;
  }
  const n = t == null ? void 0 : t.firstElementChild;
  if (n) {
    for (const r of n.querySelectorAll(ny))
      if (ul(r)) {
        r.focus();
        return;
      }
  }
}
function ca({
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
  const d = C(null), f = C(null), [h, m] = oe(null), g = (M) => {
    d.current = M, typeof o == "function" ? o(M) : o && (o.current = M);
  };
  at(() => {
    if (t) return;
    const M = d.current;
    if (!M || (f.current = M.getBoundingClientRect().width, typeof ResizeObserver > "u")) return;
    const D = new ResizeObserver(() => {
      f.current = M.getBoundingClientRect().width;
    });
    return D.observe(M), () => D.disconnect();
  }, [t]), at(() => {
    if (!t || e !== "auto") {
      m(null);
      return;
    }
    m(f.current);
    const M = requestAnimationFrame(() => m(null));
    return () => cancelAnimationFrame(M);
  }, [t, e]);
  const [y, v] = oe(!1), [x, w] = oe(null), k = C(!1);
  at(() => {
    if (t) {
      k.current = !0, v(!1), w(null);
      return;
    }
    if (!k.current || e !== "auto") return;
    k.current = !1, v(!0);
    let M = 0, D = 0;
    return (() => {
      var I;
      const S = (I = d.current) == null ? void 0 : I.firstElementChild, E = (S == null ? void 0 : S.getBoundingClientRect().width) ?? 0;
      E > 0 ? (M = requestAnimationFrame(() => w(E)), D = window.setTimeout(() => {
        v(!1), w(null);
      }, ln + 30)) : v(!1);
    })(), () => {
      cancelAnimationFrame(M), window.clearTimeout(D);
    };
  }, [t, e]);
  const N = t ? h ?? n : y ? x ?? n : e === "auto" ? "auto" : e;
  return /* @__PURE__ */ A(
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
function ry({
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
  theme: d,
  active: f = !1,
  autoFocus: h = !1,
  onExpandedChange: m,
  stretch: g = !1,
  actions: y,
  leadingIcon: v,
  showClear: x = !0,
  onSubmit: w,
  onCancel: k,
  cancelOnEscape: N = !1,
  cancelOnOutside: M = !1,
  className: D = "",
  "aria-label": T
}) {
  const [S, E] = oe(h), I = C(S);
  I.current = S;
  const P = C(null), V = C(null), q = C(null), J = ui(), G = Nt(), Q = ne(9, 13, G), K = ee((F) => {
    I.current !== F && (I.current = F, E(F), m == null || m(F));
  }, [m]), re = ee((F = !1) => {
    var U;
    K(!1), (U = V.current) == null || U.blur(), F && requestAnimationFrame(() => {
      var W;
      return (W = q.current) == null ? void 0 : W.focus();
    });
  }, [K]), ue = ee(() => {
    const F = V.current;
    if (!F) return;
    F.focus({ preventScroll: !0 });
    const U = F.value.length;
    F.setSelectionRange(U, U);
  }, []), xe = ee(() => {
    I.current || Sd(() => K(!0)), ue();
  }, [K, ue]);
  le(() => {
    h && !I.current && K(!0);
  }, [h, K]), at(() => {
    h && S && ue();
  }, [h, S, ue]), le(() => {
    var W;
    if (!S) return;
    const F = ((W = P.current) == null ? void 0 : W.ownerDocument) ?? document, U = (ye) => {
      var ze;
      const ve = ye.target;
      ve && ((ze = P.current) != null && ze.contains(ve) || (M && (k == null || k()), re()));
    };
    return F.addEventListener("pointerdown", U, !0), () => F.removeEventListener("pointerdown", U, !0);
  }, [S, re, M, k]);
  const $ = ee((F) => {
    var W;
    if (!S) return;
    const U = F.relatedTarget;
    U && ((W = P.current) != null && W.contains(U)) || (M && (k == null || k()), re());
  }, [S, re, M, k]), Le = ee((F) => {
    if (F.key === "Enter") {
      if (F.preventDefault(), cn(F)) return;
      w == null || w(t), re(!0);
      return;
    }
    F.key === "Escape" && (F.preventDefault(), F.stopPropagation(), N ? k == null || k() : e(""), re(!0));
  }, [e, re, N, k, w, t]), Ke = r === void 0 ? /* @__PURE__ */ p(Mi, { className: "w-3.5 h-3.5" }) : r, Ce = v === void 0 ? Ke : v, Ee = 8 + (((y == null ? void 0 : y.length) || 0) + (x && t ? 1 : 0)) * (J.box + 2), Ie = (F) => /* @__PURE__ */ p(
    "span",
    {
      style: { width: J.icon, height: J.icon },
      className: "flex items-center justify-center [&>svg]:w-full [&>svg]:h-full",
      children: F
    }
  );
  return /* @__PURE__ */ p(
    ca,
    {
      expanded: S,
      collapsedWidth: o,
      expandedWidth: s,
      rootRef: P,
      shrink: !0,
      stretch: g,
      "data-morph-search": !0,
      "data-theme": d,
      "data-expanded": S ? "true" : "false",
      className: D,
      onBlur: $,
      trigger: /* @__PURE__ */ p(
        Wt,
        {
          ref: q,
          type: "button",
          variant: a,
          size: "minimal",
          theme: d,
          icon: Ke,
          collapse: l,
          iconWithLabel: c,
          revealOnHover: u,
          active: f,
          keepLabelOnActive: !0,
          onClick: xe,
          className: `${l ? "w-auto" : "w-full"} ${g ? "justify-center" : "justify-start"} ${S ? "pointer-events-none" : ""}`,
          tabIndex: S ? -1 : 0,
          "aria-expanded": S,
          "aria-label": T || n,
          "data-morph-search-trigger": !0,
          children: /* @__PURE__ */ p("span", { className: `min-w-0 ${l ? "" : "truncate"}`, children: n })
        }
      ),
      field: /* @__PURE__ */ A(At, { children: [
        Ce && /* @__PURE__ */ p(
          "span",
          {
            className: "ui-icon absolute top-1/2 -translate-y-1/2 pointer-events-none",
            style: { left: Q, width: J.icon, height: J.icon },
            children: Ie(Ce)
          }
        ),
        /* @__PURE__ */ p(
          "input",
          {
            ref: V,
            value: t,
            onChange: (F) => e(F.target.value),
            onKeyDown: Le,
            placeholder: i,
            "aria-label": T || i,
            tabIndex: S ? 0 : -1,
            "data-morph-search-input": !0,
            style: { paddingLeft: Ce ? Q + J.icon + 6 : 10, paddingRight: Ee },
            className: `${Xn("sm")} w-full`
          }
        ),
        /* @__PURE__ */ A("span", { className: "absolute right-1 top-1/2 -translate-y-1/2 flex items-center gap-0.5", children: [
          y == null ? void 0 : y.map((F) => /* @__PURE__ */ p(
            "button",
            {
              type: "button",
              "aria-label": F.label,
              title: F.label,
              tabIndex: S ? 0 : -1,
              onMouseDown: (U) => U.preventDefault(),
              onClick: () => {
                F.onClick(t, { close: () => re(!0) }), F.keepOpen || re(!0);
              },
              style: { width: J.box, height: J.box },
              className: "flex items-center justify-center rounded text-zinc-400 hover:text-zinc-700",
              "data-morph-search-action": F.key,
              children: Ie(F.icon)
            },
            F.key
          )),
          x && t && /* @__PURE__ */ p(
            "button",
            {
              type: "button",
              "aria-label": "Clear",
              tabIndex: S ? 0 : -1,
              onClick: () => {
                var F;
                e(""), (F = V.current) == null || F.focus({ preventScroll: !0 });
              },
              style: { width: J.box, height: J.box },
              className: "flex items-center justify-center rounded text-zinc-400 hover:text-zinc-700",
              "data-morph-search-clear": !0,
              children: /* @__PURE__ */ p(Rr, { size: J.icon })
            }
          )
        ] })
      ] })
    }
  );
}
function Ub({
  triggerLabel: t,
  triggerIcon: e = /* @__PURE__ */ p(Fo, { className: "w-3.5 h-3.5" }),
  fieldIcon: n = null,
  actions: r = [],
  onSubmit: i,
  onCancel: o,
  clearOnSubmit: s = !0,
  clearOnCancel: a = !0,
  onChange: l,
  value: c,
  variant: u = "primary",
  triggerCollapse: d = !1,
  iconWithLabel: f = !0,
  ...h
}) {
  const m = (v) => {
    i == null || i(v), s && l("");
  }, g = () => {
    o == null || o(), a && l("");
  }, y = [
    ...r,
    ...i ? [{
      key: "submit",
      label: "Submit",
      icon: /* @__PURE__ */ p(fr, { className: "w-3.5 h-3.5" }),
      onClick: m
    }] : [],
    ...o ? [{
      key: "cancel",
      label: "Cancel",
      icon: /* @__PURE__ */ p(Rr, { className: "w-3.5 h-3.5" }),
      onClick: g
    }] : []
  ];
  return /* @__PURE__ */ p(
    ry,
    {
      ...h,
      value: c,
      onChange: l,
      triggerLabel: t,
      triggerIcon: e,
      triggerCollapse: d,
      iconWithLabel: f,
      leadingIcon: n,
      actions: y,
      showClear: !1,
      variant: u,
      onSubmit: i ? m : void 0,
      onCancel: o ? g : void 0,
      cancelOnEscape: !!o,
      cancelOnOutside: !!o
    }
  );
}
function iy(t) {
  return !(t.disabled || t.tone === "create" || t.checkable === !1);
}
function oy(t, e) {
  if (e)
    try {
      const n = e(t);
      return !n || typeof n.label != "string" || !n.label.trim() || typeof n.open != "function" ? void 0 : n;
    } catch {
      return;
    }
}
function sy(t, e, n = !1) {
  const r = e.trim();
  return r ? t ? t.endsWith(", ") ? `${t}${r}` : t.endsWith(",") ? `${t} ${r}` : `${t}${n ? ", " : ""}${r}` : r : t;
}
function ay(t) {
  return t.split(",").map((e) => e.trim().toLowerCase()).filter(Boolean);
}
function ly(t, e, n) {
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
function Iu(t, e, n) {
  const r = ay(n), i = r.length > 0, o = new Map(e.map((c) => [c.key, c])), s = [];
  for (const c of t) {
    const { matched: u, detail: d } = ly(c, c.group ? o.get(c.group) : void 0, r);
    u && s.push({ item: c, detail: d });
  }
  const a = new Set(s.map((c) => c.item.group).filter(Boolean)), l = i ? e.filter((c) => a.has(c.key) || c.label.toLowerCase().includes(n.trim().toLowerCase())) : e;
  return { hits: s, visibleGroups: l, hasQuery: i };
}
function cy(t) {
  var u;
  const { hits: e, visibleGroups: n, hasQuery: r } = Iu(t.items, t.groups, t.query), i = [];
  t.query.trim();
  const o = t.items.filter((d) => d.pinned), s = t.items.filter((d) => !d.pinned), a = e.filter((d) => d.item.pinned), l = e.filter((d) => !d.item.pinned);
  if (!r) {
    for (const d of o) i.push({ kind: "item", hit: { item: d } });
    if (t.browseAll) {
      for (const d of s) i.push({ kind: "item", hit: { item: d } });
      return i;
    }
    if (t.browseGroups !== !1)
      for (const d of n) {
        i.push({ kind: "group", group: d });
        const f = ((u = t.expandedGroups) == null ? void 0 : u.has(d.key)) ?? !1;
        if (t.includeGroupItems)
          for (const h of s)
            h.group === d.key && i.push({ kind: "item", hit: { item: h }, hidden: !f });
        else if (f)
          for (const h of s)
            h.group === d.key && i.push({ kind: "item", hit: { item: h } });
      }
    return i;
  }
  for (const d of a) i.push({ kind: "item", hit: d });
  const c = /* @__PURE__ */ new Set();
  for (const d of n) {
    i.push({ kind: "group", group: d }), c.add(d.key);
    for (const f of l)
      f.item.group === d.key && i.push({ kind: "item", hit: f });
  }
  for (const d of l)
    (!d.item.group || !c.has(d.item.group)) && i.push({ kind: "item", hit: d });
  return i.length === 0 && (i.push({ kind: "empty" }), (t.emptyActionLabels || []).forEach((d, f) => {
    i.push({ kind: "action", label: d, actionIndex: f });
  })), i;
}
const uy = Et.forwardRef(function({ itemId: e, label: n, box: r, iconSize: i, tabIndex: o, style: s, buttonRef: a, onActivate: l, onEscape: c, onTab: u }, d) {
  const f = Ho(() => {
  }, !1), h = ee((m) => {
    a == null || a(m), typeof d == "function" ? d(m) : d && (d.current = m);
  }, [a, d]);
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
        m.stopPropagation(), f.onPointerDown(m);
      },
      onPointerUp: (m) => {
        m.stopPropagation(), f.onPointerUp(m);
      },
      onPointerCancel: (m) => {
        m.stopPropagation(), f.onPointerCancel();
      },
      onClick: (m) => {
        m.preventDefault(), m.stopPropagation(), f.onClick(m), !f.takeGhost() && l();
      },
      onKeyDown: (m) => {
        m.key === "Escape" ? (m.preventDefault(), m.stopPropagation(), c()) : m.key === "Tab" && (m.preventDefault(), m.stopPropagation(), u(m.shiftKey));
      },
      children: /* @__PURE__ */ p(hd, { size: i, "aria-hidden": "true" })
    }
  );
});
function $u({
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
  onSelect: d,
  onSelectGroup: f,
  onClose: h,
  closeOnSelect: m = !0,
  openOnFocus: g = !0,
  expandableGroups: y = !1,
  browseExpanded: v = !1,
  groupExpandMode: x = "multiple",
  browseAll: w = !1,
  selectedId: k,
  autoFocus: N = !0,
  collapsedWidth: M = 128,
  expandedWidth: D = 288,
  panelWidth: T,
  panelMinWidth: S,
  keepAllRows: E = !1,
  maxMenuHeight: I = 420,
  theme: P = "light",
  morph: V = !0,
  emptyTitle: q,
  emptyHint: J,
  renderEmpty: G,
  emptyActions: Q,
  leadingActions: K,
  hideLeadingOnEmpty: re = !1,
  footerActions: ue,
  fieldActions: xe,
  multiple: $,
  open: Le,
  onOpenChange: Ke,
  hideTrigger: Ce = !1,
  anchorRef: de,
  portalTarget: he,
  renderTrigger: Ee,
  renderItem: Ie,
  editRecord: F,
  onEditPendingChange: U,
  onEditExitTab: W,
  highlightOnOpen: ye = !0,
  ref: ve
}) {
  const ze = c !== void 0, we = Mr(), [O, be] = oe(""), ae = ze ? c : O, $e = ee((b) => {
    ze || be(b), u == null || u(b);
  }, [ze, u]), _ = Le !== void 0, [te, fe] = oe(!1), ce = _ ? Le : te, se = ee((b) => {
    _ || fe(b), Ke == null || Ke(b);
  }, [_, Ke]), [ke, it] = oe(n === "inline"), ht = _e(() => e.map((b) => b.key).join("\0"), [e]), We = _e(() => new Set(ht ? ht.split("\0") : []), [ht]), [H, pe] = oe(() => v ? We : /* @__PURE__ */ new Set()), [je, Fe] = oe(!1), [He, Gt] = oe(0), wt = C(0), rn = C(!1), Pt = C(null), Lt = C(null), nt = ee((b, R = "keyboard") => {
    const X = R === "pointer";
    wt.current === b && rn.current === X || (wt.current = b, rn.current = X, Gt(b));
  }, []), Kt = ee((b, R) => {
    _o(R.nativeEvent) && nt(b, "pointer");
  }, [nt]), Ze = C(null), Ot = C(null), kn = C(null), pt = C(null), Jt = C(null), Xt = C(0), j = li();
  Hi(j);
  const Y = hr(), Me = _i(), et = Ys(), dt = Bf(), Ct = oc(), Ye = ui(), qe = Nt(), mt = rt ? Math.max(32, ne(32, 44, qe)) : 20, zt = rt ? Math.max(16, ne(16, 20, qe)) : 14, qt = 8 + (((xe == null ? void 0 : xe.length) || 0) + (ae ? 1 : 0)) * (Ye.box + 2), [gt, Qt] = oe({ top: 0, left: 0, maxH: 288, ready: !1 }), [On, Pn] = oe(0), Wn = Ce && T == null;
  Ko({
    anchorRef: de ?? Ze,
    panelRef: pt,
    open: ce && (!Wn || On > 0),
    maxHeight: I,
    anchorRectRef: Jt,
    onPosition: (b) => Qt({ top: b.top, left: b.left, maxH: b.maxH, ready: b.ready })
  }), at(() => {
    const b = (de == null ? void 0 : de.current) ?? Ze.current;
    !ce || !b || Pn(b.getBoundingClientRect().width);
  }, [ce, ke, de]);
  const [gn, z] = oe(!1);
  le(() => {
    ce && z(!0);
  }, [ce]);
  const Se = di({
    visible: ce,
    morph: V,
    anchor: () => {
      var b;
      return ((b = (de == null ? void 0 : de.current) ?? Ze.current) == null ? void 0 : b.getBoundingClientRect()) ?? null;
    },
    ref: pt,
    cloneOnUnmount: !0,
    onClosed: () => z(!1)
  });
  le(() => {
    var R;
    if (!gn) return;
    const b = (R = pt.current) == null ? void 0 : R.querySelector("[data-search-scroller]");
    if (b)
      return Ks(b);
  }, [gn]);
  const Ae = (Q || []).map(
    (b) => typeof b.label == "function" ? b.label(ae) : b.label
  ), Ne = _e(
    () => cy({
      items: t,
      groups: e,
      /* show-all mode: the query only moves the highlight, every option stays
         in the list (the old I/E + D/N autocomplete contract). */
      query: E ? "" : ae,
      browseGroups: g || v || y,
      browseAll: w,
      expandedGroups: H,
      emptyActionLabels: Ae
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [t, e, ae, E, g, v, y, w, H, Ae.join("\0")]
  ), Ue = _e(
    () => (K || []).map((b, R) => ({
      kind: "action",
      label: typeof b.label == "function" ? b.label(ae) : b.label,
      actionIndex: R,
      source: "leading"
    })),
    [K, ae]
  ), lt = _e(
    () => (ue || []).map((b, R) => ({
      kind: "action",
      label: typeof b.label == "function" ? b.label(ae) : b.label,
      actionIndex: R,
      source: "footer"
    })),
    [ue, ae]
  ), ft = Ne.some((b) => b.kind === "empty"), Je = Ue.length > 0 && !(re && ft), Xe = Je ? Ue.length : 0, It = _e(
    () => [...Je ? Ue : [], ...Ne, ...lt],
    [Je, Ue, Ne, lt]
  ), B = !!f || y && !ae.trim(), Re = _e(
    () => It.map((b, R) => ({ row: b, index: R })).filter((b) => !(b.row.kind === "empty" || b.row.kind === "item" && b.row.hidden || b.row.kind === "group" && !B)),
    [It, B]
  ), Be = (y || v) && !ae.trim(), ot = ce && He >= 0 && Re.some((b) => b.index === He) ? `${we}-opt-${He}` : void 0, Qe = !!$, tt = _e(
    () => t.filter((b) => b.checkable !== !1).map((b) => b.id),
    [t]
  ), Ht = _e(() => ae.trim() ? Iu(t, e, ae).hits.filter((b) => b.item.checkable !== !1).map((b) => b.item.id) : tt, [t, e, ae, tt]), vt = _e(() => new Set(Ht), [Ht]), tn = _e(() => {
    const b = new Set(($ == null ? void 0 : $.disabledIds) ?? []);
    for (const R of t) R.disabled && b.add(R.id);
    return Array.from(b);
  }, [t, $ == null ? void 0 : $.disabledIds]), Ve = Xl({
    mode: ($ == null ? void 0 : $.mode) ?? "draft",
    selectedIds: ($ == null ? void 0 : $.selectedIds) ?? Zl,
    itemIds: tt,
    visibleIds: Ht,
    max: $ == null ? void 0 : $.max,
    disabledIds: tn,
    indicator: $ == null ? void 0 : $.indicator,
    onCommit: $ == null ? void 0 : $.onCommit,
    onDraftChange: $ == null ? void 0 : $.onDraftChange,
    onToggle: $ == null ? void 0 : $.onToggle
  }), er = C(Ve.reset);
  er.current = Ve.reset;
  const hi = typeof ($ == null ? void 0 : $.commitLabel) == "function" ? $.commitLabel(Ve.count) : ($ == null ? void 0 : $.commitLabel) ?? `Select ${Ve.count}`, [on, Ui] = oe(null), un = C(null), pi = C(!0), Mn = C(U);
  Mn.current = U, le(() => (pi.current = !0, () => {
    var b;
    pi.current = !1, un.current && (un.current = null, (b = Mn.current) == null || b.call(Mn, !1));
  }), []);
  const mi = C(/* @__PURE__ */ new Map()), Gi = C(null), [gi, hn] = oe({}), [Fn, Ji] = oe(null), Pr = _e(
    () => new Set(($ == null ? void 0 : $.disabledIds) ?? []),
    [$ == null ? void 0 : $.disabledIds]
  ), qn = ee((b) => !!b.disabled || Qe && Pr.has(b.id), [Qe, Pr]), yn = ee((b) => {
    if (!b || b.kind !== "item" || b.hidden) return null;
    const R = b.hit.item;
    if (!iy(R) || qn(R)) return null;
    const X = oy(R, F);
    return X ? { item: R, action: X } : null;
  }, [F, qn]), tr = _e(() => {
    if (!F || on) return [];
    const b = [];
    return Ne.forEach((R, X) => {
      const ie = yn(R);
      ie && b.push({ item: ie.item, rowIndex: Xe + X, action: ie.action });
    }), b;
  }, [F, on, Ne, Xe, yn]), yi = _e(
    () => rt ? tr : tr.filter((b) => b.rowIndex === He),
    [tr, He]
  ), nr = ee(() => {
    const b = pt.current;
    if (!b) return;
    const R = b.getBoundingClientRect(), X = b.querySelector("[data-search-scroller]"), ie = (X == null ? void 0 : X.getBoundingClientRect()) ?? R;
    let ge = ie.top;
    for (const xt of b.querySelectorAll("[data-sticky-header]"))
      for (const Tt of Array.from(xt.children)) {
        const jt = Tt.getBoundingClientRect();
        jt.height > 0 && jt.top <= ie.top + 1 && jt.bottom > ge && jt.bottom < ie.bottom && (ge = Math.min(jt.bottom, ie.bottom));
      }
    const Pe = {
      top: Math.round(Math.max(0, ge - R.top)),
      right: Math.round(Math.max(0, R.right - ie.right)),
      bottom: Math.round(Math.max(0, R.bottom - ie.bottom)),
      left: Math.round(Math.max(0, ie.left - R.left))
    };
    Ji((xt) => JSON.stringify(xt) === JSON.stringify(Pe) ? xt : Pe);
    const bt = new Set(yi.map((xt) => xt.item.id)), ut = {};
    for (const xt of tr) {
      if (!bt.has(xt.item.id)) continue;
      const Tt = b.querySelector(`[data-search-row="${xt.rowIndex}"]`);
      if (!Tt) continue;
      const jt = Tt.querySelector("[data-search-edit-slot]"), Vt = Tt.getBoundingClientRect(), Un = jt ? jt.getBoundingClientRect() : null, Tn = Un ?? {
        top: Vt.top + (Vt.height - mt) / 2,
        bottom: Vt.top + (Vt.height + mt) / 2,
        left: Vt.right - mt - 4,
        width: mt,
        height: mt
      };
      Tn.bottom <= ge || Tn.top >= ie.bottom || (ut[xt.item.id] = {
        top: Math.round(Tn.top - R.top),
        left: Math.round(Tn.left - R.left),
        width: Math.round(Un ? Tn.width : mt),
        height: Math.round(Un ? Tn.height : mt)
      });
    }
    hn((xt) => JSON.stringify(xt) === JSON.stringify(ut) ? xt : ut);
  }, [tr, yi, mt]);
  at(() => {
    !ce || on || !F || nr();
  }, [ce, on, F, nr, Ne, H, He, ae, gt.ready, gt.left, gt.top, t, Ve.count]), le(() => {
    var ge, Pe;
    if (!ce || on || !F) return;
    const b = (ge = pt.current) == null ? void 0 : ge.querySelector("[data-search-scroller]");
    if (!b) return;
    let R = 0;
    const X = () => {
      R || (R = requestAnimationFrame(() => {
        R = 0, nr();
      }));
    };
    b.addEventListener("scroll", X, { passive: !0 }), window.addEventListener("resize", X);
    let ie = null;
    if (typeof ResizeObserver < "u") {
      ie = new ResizeObserver(X), ie.observe(b);
      for (const bt of ((Pe = pt.current) == null ? void 0 : Pe.querySelectorAll("[data-search-group-items]")) ?? [])
        ie.observe(bt);
    }
    return () => {
      b.removeEventListener("scroll", X), window.removeEventListener("resize", X), ie == null || ie.disconnect(), R && cancelAnimationFrame(R);
    };
  }, [ce, on, F, nr, H]);
  const mr = ee(() => {
    const b = (de == null ? void 0 : de.current) ?? Ze.current;
    if (!b) return null;
    const R = [];
    Ot.current && R.push(Ot.current), R.push(...Array.from(b.querySelectorAll("[data-search-input], input, textarea, [data-search-trigger]")));
    for (const X of R) {
      if (!X.isConnected || X.getAttribute("tabindex") === "-1" || X.closest('[inert], [hidden], [aria-hidden="true"]')) continue;
      const ie = X.ownerDocument.defaultView;
      if (ie) {
        const ge = ie.getComputedStyle(X);
        if (ge.display === "none" || ge.visibility === "hidden") continue;
      }
      return X;
    }
    return null;
  }, [de]), Vn = ee(() => {
    var b;
    (b = mr()) == null || b.focus({ preventScroll: !0 });
  }, [mr]), L = ee((b) => {
    var bt;
    if (un.current) return;
    const R = Ne.find((ut) => ut.kind === "item" && !ut.hidden && ut.hit.item.id === b), X = yn(R);
    if (!X) return;
    const { item: ie, action: ge } = X;
    un.current = b, Ui(b), (bt = Mn.current) == null || bt.call(Mn, !0);
    let Pe;
    try {
      Pe = Promise.resolve(ge.open());
    } catch {
      Pe = Promise.resolve("unavailable");
    }
    Pe.catch(() => "unavailable").then(() => {
      var Vt, Un, Tn;
      if (!pi.current) return;
      un.current = null, Ui(null), (Vt = Mn.current) == null || Vt.call(Mn, !1);
      const ut = ((Un = (de == null ? void 0 : de.current) ?? Ze.current) == null ? void 0 : Un.ownerDocument) ?? document, xt = ut.activeElement, Tt = xt instanceof Element ? xt : null;
      (!Tt || Tt === ut.body || Tt === ut.documentElement || !!((Tn = Tt.closest) != null && Tn.call(Tt, '[role="dialog"], [data-search-panel], [data-search-edit-layer]'))) && Vn();
    });
  }, [Ne, yn, Vn, de]), Z = ee((b) => {
    const R = mi.current.get(b);
    return !R || !R.isConnected ? !1 : (R.focus({ preventScroll: !0 }), !0);
  }, []), Te = ee(() => {
    Vn();
  }, [Vn]), Ge = ee((b) => {
    if (W) {
      W(b);
      return;
    }
    const R = mr();
    if (R) {
      const X = Ei(R), ie = b ? X.prev[0] : X.next[0];
      ie ? ie.focus() : R.blur();
    }
  }, [W, mr]), Oe = ee((b = !0) => {
    var R;
    un.current || (se(!1), n === "expandable" && ((R = Ot.current) == null || R.blur(), it(!1), b && requestAnimationFrame(() => {
      Eu(Ze.current) && Au(Ze.current, kn.current);
    })), _ || $e(""), nt(0), pe(v ? We : /* @__PURE__ */ new Set()), h == null || h());
  }, [n, h, $e, v, We, _, se]);
  le(() => {
    if (ae.trim() || !v) {
      pe((b) => b.size ? /* @__PURE__ */ new Set() : b);
      return;
    }
    pe((b) => b.size === We.size && [...We].every((R) => b.has(R)) ? b : We);
  }, [ae, v, We]);
  const st = C(!1), Mt = C(!1);
  at(() => {
    if (!ce) {
      st.current = !1, Mt.current = !1, Fe(!1), v || pe((ge) => ge.size ? /* @__PURE__ */ new Set() : ge);
      return;
    }
    if (st.current || !y || ae.trim()) return;
    const b = k ? [k] : [...($ == null ? void 0 : $.selectedIds) ?? []], R = new Set(b), X = R.size ? e.filter((ge) => t.some((Pe) => Pe.group === ge.key && R.has(Pe.id))).map((ge) => ge.key) : [];
    if (X.length === 0) {
      st.current = !0;
      return;
    }
    const ie = x === "single" ? X.slice(0, 1) : X;
    if (!ie.every((ge) => H.has(ge))) {
      Mt.current = !0, Fe(!0), pe(new Set(ie));
      return;
    }
    if (ye && k) {
      const ge = It.findIndex((Pe) => Pe.kind === "item" && Pe.hit.item.id === k);
      ge >= 0 && nt(ge);
    }
    st.current = !0;
  }, [ce, y, ae, e, t, k, $ == null ? void 0 : $.selectedIds, x, H, It, ye, nt, v]);
  const ct = ee((b) => {
    pe((R) => {
      const X = new Set(R);
      return X.has(b) ? X.delete(b) : (x === "single" && X.clear(), X.add(b)), X;
    });
  }, [x]), _t = ee(() => {
    var R;
    if (ce) {
      (R = Ot.current) == null || R.focus();
      return;
    }
    if (er.current(), n === "expandable" && !ke) {
      const X = Ze.current;
      if (X) {
        const ie = X.style.transition, ge = X.style.width;
        X.style.transition = "none", X.style.width = `${D}px`;
        const Pe = X.getBoundingClientRect();
        Jt.current = { left: Pe.left, top: Pe.top, width: Pe.width, height: Pe.height }, X.style.width = ge, X.offsetWidth, X.style.transition = ie, window.clearTimeout(Xt.current), Xt.current = window.setTimeout(() => {
          Jt.current = null;
        }, ln + 80);
      }
    }
    it(!0), se(!0);
    const b = k ? Ne.findIndex((X) => X.kind === "item" && X.hit.item.id === k) : -1;
    nt(b >= 0 ? Xe + b : ye ? Xe : -1);
  }, [ce, n, ke, D, Xe, Ne, k, ye]);
  le(() => () => {
    window.clearTimeout(Xt.current), Jt.current = null;
  }, []), le(() => {
    ce || (Pt.current = null), Lt.current = null;
  }, [ce, ae]), at(() => {
    var b;
    n !== "expandable" || !ke || !ce || !N || (b = Ot.current) == null || b.focus({ preventScroll: !0 });
  }, [n, ke, ce, N]);
  const vn = C(Oe);
  vn.current = Oe;
  const Sn = ce && !Ce && (n === "inline" || ke);
  le(() => {
    var ie;
    if (!Sn) return;
    const b = ((ie = Ze.current) == null ? void 0 : ie.ownerDocument) ?? document, R = b.defaultView;
    if (!R) return;
    const X = (ge) => {
      if (ge.key !== "Escape" || ge.defaultPrevented || un.current) return;
      const Pe = ge.target, bt = b.activeElement, ut = (Tt) => {
        var jt, Vt;
        return !!Tt && (Tt instanceof Element || Tt.nodeType === 1) && (((jt = Tt.closest) == null ? void 0 : jt.call(Tt, "[data-search-edit]")) || ((Vt = Gi.current) == null ? void 0 : Vt.contains(Tt)));
      };
      if (ut(bt) || ut(Pe)) return;
      const xt = (Tt) => {
        var jt, Vt;
        return !!Tt && (((jt = Ze.current) == null ? void 0 : jt.contains(Tt)) || ((Vt = pt.current) == null ? void 0 : Vt.contains(Tt)));
      };
      !xt(bt) && !xt(Pe) || (ge.preventDefault(), ge.stopImmediatePropagation(), vn.current());
    };
    return R.addEventListener("keydown", X, !0), () => R.removeEventListener("keydown", X, !0);
  }, [Sn]), le(() => {
    var X;
    if (!ce) return;
    const b = ((X = Ze.current) == null ? void 0 : X.ownerDocument) ?? j;
    if (!b) return;
    const R = (ie) => {
      var Pe, bt, ut, xt;
      if (un.current) return;
      const ge = ((Pe = ie.composedPath) == null ? void 0 : Pe.call(ie)[0]) ?? ie.target;
      !ge || typeof ge.nodeType != "number" || (bt = Ze.current) != null && bt.contains(ge) || (ut = pt.current) != null && ut.contains(ge) || (xt = de == null ? void 0 : de.current) != null && xt.contains(ge) || Oe(!1);
    };
    return b.addEventListener("pointerdown", R, !0), () => b.removeEventListener("pointerdown", R, !0);
  }, [ce, Oe, j, de]);
  const Bn = ee((b) => {
    var R;
    if (!un.current && !(b.kind === "item" && qn(b.hit.item))) {
      if (b.kind === "item" ? Pt.current = b.hit.item.id : (b.kind === "group" || b.kind === "action") && (Pt.current = null), b.kind === "group") {
        if (Qe) {
          const X = (R = $ == null ? void 0 : $.groupToken) == null ? void 0 : R.call($, b.group.key);
          if (X) {
            Ve.canToggle(X) && Ve.toggle(X);
            return;
          }
          const ie = t.filter((ge) => ge.group === b.group.key && ge.checkable !== !1 && vt.has(ge.id) && !Ve.isDisabled(ge.id)).map((ge) => ge.id);
          ie.length && Ve.toggleGroup(ie);
          return;
        }
        f ? (f(b.group), m && Oe()) : B && ct(b.group.key);
        return;
      }
      if (b.kind === "item") {
        if (Qe) {
          if (Ve.canToggle(b.hit.item.id)) {
            const X = Re.findIndex((ge) => ge.row === b), ie = (ge) => {
              const Pe = Re[ge];
              return (Pe == null ? void 0 : Pe.row.kind) === "item" ? Pe.row.hit.item.id : null;
            };
            Lt.current = X < 0 ? null : { up: ie(X - 1), down: ie(X + 1) }, Ve.toggle(b.hit.item.id), nt(-1, "keyboard");
          }
          return;
        }
        d(b.hit.item), m && Oe();
        return;
      }
      if (b.kind === "action") {
        const X = b.source === "leading" ? K : b.source === "footer" ? ue : Q, ie = X == null ? void 0 : X[b.actionIndex];
        ie && ie.onClick(ae), m && Oe();
      }
    }
  }, [Oe, m, Q, ue, B, qn, t, K, $, Qe, Re, d, f, ae, Ve, nt, ct, vt]), Yn = (b) => {
    if (Re.length === 0) return;
    const R = Lt.current, X = b === 1 ? R == null ? void 0 : R.down : R == null ? void 0 : R.up;
    if (X != null) {
      const bt = Re.find(
        (ut) => ut.row.kind === "item" && ut.row.hit.item.id === X
      );
      if (bt) {
        Lt.current = null, nt(bt.index);
        return;
      }
    }
    let ie = He;
    if (ie < 0 && Pt.current) {
      const bt = Re.find(
        (ut) => ut.row.kind === "item" && ut.row.hit.item.id === Pt.current
      );
      bt && (ie = bt.index);
    }
    const ge = Re.findIndex((bt) => bt.index === ie), Pe = ge < 0 ? 0 : (ge + b + Re.length) % Re.length;
    nt(Re[Pe].index);
  };
  Ds(ve, () => ({
    moveHighlight: Yn,
    activateHighlighted: () => {
      if (rn.current) return !1;
      const b = He >= 0 ? It[He] : void 0;
      return b ? (Bn(b), nt(-1, "keyboard"), !0) : !1;
    },
    close: Oe,
    selectAll: () => {
      Qe && Ve.setAll(!0);
    },
    setSelection: (b) => {
      Ve.reset(b);
    },
    editHighlighted: () => {
      if (un.current) return !1;
      const b = yn(He >= 0 ? It[He] : void 0);
      return b ? (L(b.item.id), !0) : !1;
    },
    focusEditHighlighted: () => {
      const b = yn(He >= 0 ? It[He] : void 0);
      return b ? Z(b.item.id) : !1;
    },
    isEditing: () => !!un.current
  }), [It, He, Bn, Oe, yn, L, Z]);
  const Xi = (b) => {
    if (!un.current) {
      if (F && b.key === "F2" && ce) {
        if (cn(b)) return;
        b.preventDefault(), b.stopPropagation();
        const R = yn(He >= 0 ? It[He] : void 0);
        R && Z(R.item.id);
        return;
      }
      if (F && b.key === "Enter" && b.altKey && ce) {
        if (cn(b)) return;
        b.preventDefault(), b.stopPropagation();
        const R = yn(He >= 0 ? It[He] : void 0);
        R && L(R.item.id);
        return;
      }
      if (Qe && (b.metaKey || b.ctrlKey) && b.key.toLowerCase() === "a") {
        b.preventDefault(), b.stopPropagation(), Ve.setAll(!0);
        return;
      }
      if (b.key === "ArrowDown")
        b.preventDefault(), ce ? Yn(1) : _t();
      else if (b.key === "ArrowUp")
        b.preventDefault(), Yn(-1);
      else if ((b.key === "ArrowRight" || b.key === "ArrowLeft") && y && ce && !ae.trim()) {
        const R = It[He];
        if ((R == null ? void 0 : R.kind) === "group") {
          const X = H.has(R.group.key);
          (b.key === "ArrowRight" || X) && (b.preventDefault(), ct(R.group.key));
        } else if ((R == null ? void 0 : R.kind) === "item" && b.key === "ArrowLeft" && R.hit.item.group) {
          b.preventDefault();
          const X = R.hit.item.group;
          H.has(X) && ct(X);
          const ie = It.findIndex((ge) => ge.kind === "group" && ge.group.key === X);
          ie >= 0 && nt(ie);
        }
      } else if (b.key === "Enter") {
        if (b.preventDefault(), cn(b)) return;
        const R = It[He] ?? It[0];
        R && Bn(R);
      } else b.key === "Escape" && (b.preventDefault(), Oe());
    }
  }, ma = (b) => {
    un.current || n === "expandable" && !ke || ($e(b), ce || se(!0));
  };
  le(() => {
    if (E) {
      const R = ae.trim().toLowerCase();
      if (!R) {
        const ie = k ? Ne.findIndex((ge) => ge.kind === "item" && ge.hit.item.id === k) : -1;
        nt(ie >= 0 ? Xe + ie : -1);
        return;
      }
      const X = Ne.findIndex((ie) => ie.kind === "item" && ie.hit.item.label.toLowerCase().includes(R));
      nt(X >= 0 ? Xe + X : -1);
      return;
    }
    if (_) {
      const R = ae.trim().toLowerCase();
      if (!!R && t.some((ge) => (
        // Multi pickers ignore the synthetic create row so a typed prefix
        // lights the first real record; single free-text fields keep the
        // create row as the exact "commit what I typed" match.
        (ge.tone !== "create" || !Qe) && (ge.id.toLowerCase() === R || ge.label.toLowerCase() === R)
      ))) {
        nt(-1);
        return;
      }
      const ie = Ne.findIndex((ge) => ge.kind === "item" && ge.hit.item.tone !== "create");
      if (ie >= 0) {
        nt(Xe + ie);
        return;
      }
    }
    const b = Ne.findIndex((R) => R.kind === "item");
    nt(b >= 0 ? Xe + b : Xe);
  }, [ae]), le(() => {
    if (!ce || ae.trim()) return;
    const b = k ? Ne.findIndex((R) => R.kind === "item" && R.hit.item.id === k) : -1;
    nt(b >= 0 ? Xe + b : ye ? Xe : -1);
  }, [ce]), at(() => {
    ce && er.current();
  }, [ce]);
  const ga = (b) => /* @__PURE__ */ A("span", { className: "absolute right-1 top-1/2 -translate-y-1/2 flex items-center gap-0.5", children: [
    xe == null ? void 0 : xe.map((R) => /* @__PURE__ */ p(
      "button",
      {
        type: "button",
        "aria-label": R.label,
        title: R.label,
        tabIndex: ke ? 0 : -1,
        onMouseDown: (X) => X.preventDefault(),
        onClick: () => {
          R.onClick(ae, { close: Oe }), R.keepOpen || Oe();
        },
        style: { width: Ye.box, height: Ye.box },
        className: "flex items-center justify-center rounded text-zinc-400 hover:text-zinc-700",
        "data-search-field-action": R.key,
        children: /* @__PURE__ */ p(
          "span",
          {
            style: { width: Ye.icon, height: Ye.icon },
            className: "flex items-center justify-center [&>svg]:w-full [&>svg]:h-full",
            children: R.icon
          }
        )
      },
      R.key
    )),
    ae && /* @__PURE__ */ p(
      "button",
      {
        type: "button",
        "aria-label": "Clear search",
        tabIndex: ke ? 0 : -1,
        onMouseDown: (R) => R.preventDefault(),
        onClick: b,
        style: { width: Ye.box, height: Ye.box },
        className: "ui-icon-btn flex items-center justify-center rounded",
        children: /* @__PURE__ */ p(Rr, { size: Ye.icon })
      }
    )
  ] }), ya = i === void 0 ? /* @__PURE__ */ p(Mi, { className: "w-3.5 h-3.5" }) : i, va = o === void 0 ? ya : o, Qi = va ? /* @__PURE__ */ p(
    "span",
    {
      "data-search-field-icon": !0,
      className: "ui-icon absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none flex items-center justify-center [&>svg]:w-full [&>svg]:h-full",
      style: { width: Ye.icon, height: Ye.icon },
      children: va
    }
  ) : null, Ju = /* @__PURE__ */ A("div", { className: "relative w-full", children: [
    Qi,
    /* @__PURE__ */ p(
      "input",
      {
        ref: Ot,
        value: ae,
        "data-search-input": !0,
        role: "combobox",
        "aria-expanded": ce && !on,
        "aria-controls": `${we}-listbox`,
        "aria-activedescendant": on ? void 0 : ot,
        "aria-autocomplete": "list",
        "aria-keyshortcuts": F ? "Alt+Enter F2" : void 0,
        onChange: (b) => ma(b.target.value),
        onFocus: () => {
          g && _t();
        },
        onClick: () => {
          g && _t();
        },
        onKeyDown: Xi,
        placeholder: l,
        style: { paddingRight: qt },
        className: `${Xn("sm")} w-full ${Qi ? "pl-8" : ""}`
      }
    ),
    ga(() => {
      $e(""), ce || _t();
    })
  ] }), Xu = /* @__PURE__ */ A("div", { className: "absolute inset-0", children: [
    Qi,
    /* @__PURE__ */ p(
      "input",
      {
        ref: Ot,
        value: ae,
        "data-search-input": !0,
        role: "combobox",
        "aria-expanded": ce && !on,
        "aria-controls": `${we}-listbox`,
        "aria-activedescendant": on ? void 0 : ot,
        "aria-autocomplete": "list",
        "aria-keyshortcuts": F ? "Alt+Enter F2" : void 0,
        onChange: (b) => ma(b.target.value),
        onFocus: () => {
          g && ke && _t();
        },
        onClick: () => {
          g && ke && _t();
        },
        onKeyDown: Xi,
        placeholder: l,
        tabIndex: ke ? 0 : -1,
        style: { paddingRight: qt },
        className: `${Xn("sm")} h-full w-full ${Qi ? "pl-8" : ""}`
      }
    ),
    ga(() => {
      $e(""), !ce && ke && _t();
    })
  ] });
  le(() => {
    if (!ce || rn.current) return;
    const b = pt.current;
    Zn(
      b == null ? void 0 : b.querySelector(`[data-search-row="${He}"]`),
      "nearest",
      (b == null ? void 0 : b.querySelector("[data-search-scroller]")) ?? null
    );
  }, [ce, He]);
  const Go = C(Ne);
  Go.current = Ne;
  const ba = C(k);
  ba.current = k;
  const xa = C($ == null ? void 0 : $.selectedIds);
  xa.current = $ == null ? void 0 : $.selectedIds, at(() => {
    if (!ce || !Mt.current || !je) return;
    const b = pt.current;
    if (!b) return;
    const R = k ? [k] : [...($ == null ? void 0 : $.selectedIds) ?? []];
    if (!R.length) {
      Mt.current = !1;
      return;
    }
    const X = new Set(R), ie = Ne.findIndex((Pe) => Pe.kind === "item" && X.has(Pe.hit.item.id));
    if (ie < 0) {
      Mt.current = !1;
      return;
    }
    const ge = b.querySelector(`[data-search-row="${Xe + ie}"]`);
    ge && (Zn(ge, "center", b.querySelector("[data-search-scroller]") ?? null), Mt.current = !1);
  }, [ce, H, Ne, k, $ == null ? void 0 : $.selectedIds, je, Xe]), at(() => {
    je && Fe(!1);
  }, [je]);
  const wa = Gl({
    open: ce,
    block: "center",
    ready: gt.ready,
    scroller: () => {
      var b;
      return ((b = pt.current) == null ? void 0 : b.querySelector("[data-search-scroller]")) ?? null;
    },
    row: () => {
      var X;
      let b = -1;
      const R = ba.current;
      if (R)
        b = Go.current.findIndex((ie) => ie.kind === "item" && ie.hit.item.id === R);
      else {
        const ie = xa.current;
        if (ie && ie.length) {
          const ge = new Set(ie);
          b = Go.current.findIndex((Pe) => Pe.kind === "item" && ge.has(Pe.hit.item.id));
        }
      }
      return b < 0 ? null : ((X = pt.current) == null ? void 0 : X.querySelector(`[data-search-row="${b}"]`)) ?? null;
    }
  }), Jo = (b, R, X = !1) => {
    const ie = He === R, ge = !Qe && k !== void 0 && b.hit.item.id === k, Pe = Qe ? Ve.isSelected(b.hit.item.id) : ge, bt = qn(b.hit.item), ut = Qe && !Ve.canToggle(b.hit.item.id), xt = b.hit.item.tone === "create" ? P === "light" ? { background: ie ? "#d1fae5" : "#ecfdf5", color: ie ? "#065f46" : "#047857" } : { background: ie ? "rgba(6, 95, 70, 0.7)" : "rgba(6, 78, 59, 0.4)", color: ie ? "#d1fae5" : "#6ee7b7" } : void 0, jt = !!F && b.hit.item.tone !== "create" && b.hit.item.checkable !== !1 && !bt ? /* @__PURE__ */ p(
      "span",
      {
        "data-search-edit-slot": !0,
        "aria-hidden": "true",
        className: "pointer-events-none inline-flex shrink-0",
        style: { width: mt, height: mt }
      }
    ) : void 0;
    return /* @__PURE__ */ A(
      "button",
      {
        type: "button",
        role: "option",
        id: `${we}-opt-${R}`,
        "aria-selected": Pe,
        "aria-disabled": bt || ut ? !0 : void 0,
        tabIndex: -1,
        "data-search-item": b.hit.item.id,
        "data-search-row": R,
        "data-search-create": b.hit.item.tone === "create" ? "" : void 0,
        onMouseDown: (Vt) => Vt.preventDefault(),
        onPointerMove: (Vt) => Kt(R, Vt),
        onClick: () => Bn(b),
        style: { ...et, ...X ? dt : null, ...b.hit.item.rowStyle, ...xt },
        className: `w-full text-left rounded flex items-center gap-2 outline-none cursor-pointer select-none ${Me.itemDefault} ${b.hit.item.rowClassName ?? ""} ${ge ? "ui-item-selected" : ""} ${ie ? "ui-item-highlighted" : ""} ${bt ? "opacity-30 pointer-events-none" : ut ? "opacity-50" : ""}`,
        children: [
          Qe && b.hit.item.checkable !== !1 && /* @__PURE__ */ p(Mo, { checked: Pe, disabled: bt || ut, indicator: $ == null ? void 0 : $.indicator }),
          Ie ? /* @__PURE__ */ A(At, { children: [
            /* @__PURE__ */ p("span", { className: "flex min-w-0 flex-1 items-center gap-2", children: Ie(b.hit.item, { checked: Pe, disabled: bt }) }),
            jt
          ] }) : /* @__PURE__ */ A(At, { children: [
            b.hit.item.icon && /* @__PURE__ */ p("span", { className: `${Me.icon} shrink-0`, children: b.hit.item.icon }),
            /* @__PURE__ */ p("span", { className: "flex-1 truncate", children: b.hit.item.label }),
            jt,
            (b.hit.detail || b.hit.item.detail) && /* @__PURE__ */ p("span", { className: "shrink-0 max-w-[55%] truncate text-[10px] text-zinc-400", children: b.hit.detail || b.hit.item.detail }),
            ge && /* @__PURE__ */ p(fr, { className: "ui-icon w-3.5 h-3.5 shrink-0", "aria-hidden": !0 })
          ] })
        ]
      },
      `item:${b.hit.item.id}`
    );
  }, Qu = (b, R) => {
    var Sa;
    const X = H.has(b.group.key), ie = y && !ae.trim(), ge = B, Pe = ge && He === R, bt = Qe ? t.filter(($t) => $t.group === b.group.key && vt.has($t.id) && $t.checkable !== !1) : [], ut = bt.filter(($t) => !Ve.isDisabled($t.id)).map(($t) => $t.id), xt = Qe ? (Sa = $ == null ? void 0 : $.groupToken) == null ? void 0 : Sa.call($, b.group.key) : void 0, Tt = !!xt && Ve.isSelected(xt), jt = Tt ? "all" : ut.length > 0 ? Ve.groupState(ut) : "none", Vt = Tt ? bt.length : bt.reduce(($t, ed) => $t + (Ve.isSelected(ed.id) ? 1 : 0), 0), Un = Qe && /* @__PURE__ */ p(
      "button",
      {
        type: "button",
        tabIndex: -1,
        "aria-label": `Select all ${b.group.label}`,
        onMouseDown: ($t) => $t.preventDefault(),
        onClick: ($t) => {
          $t.stopPropagation(), xt ? Ve.toggle(xt) : ut.length && Ve.toggleGroup(ut);
        },
        className: `shrink-0 flex items-center justify-center rounded ${xt || ut.length ? "cursor-pointer" : "cursor-not-allowed"}`,
        children: /* @__PURE__ */ p(
          Mo,
          {
            checked: jt === "all",
            indeterminate: jt === "some",
            disabled: !xt && ut.length === 0,
            indicator: $ == null ? void 0 : $.indicator
          }
        )
      }
    ), Tn = Qe ? /* @__PURE__ */ A("span", { className: `shrink-0 tabular-nums text-[10px] ${ge ? "text-[color:var(--ui-text-faint)]" : "opacity-70"}`, children: [
      Vt,
      "/",
      bt.length
    ] }) : b.group.count !== void 0 && /* @__PURE__ */ p("span", { className: `shrink-0 tabular-nums ${ge ? "text-[10px] text-[color:var(--ui-text-faint)]" : "opacity-70"}`, children: b.group.count });
    return ge ? /* @__PURE__ */ p("div", { "data-sticky-header": !0, children: /* @__PURE__ */ A(
      "div",
      {
        role: "option",
        id: `${we}-opt-${R}`,
        "aria-selected": !1,
        "aria-expanded": ie ? X : void 0,
        "data-search-group": b.group.key,
        "data-search-row": R,
        onMouseDown: ($t) => $t.preventDefault(),
        onPointerMove: ($t) => Kt(R, $t),
        onClick: () => {
          ie && ct(b.group.key);
        },
        style: et,
        className: `w-full rounded flex items-center gap-1 outline-none select-none font-medium ${Me.itemDefault} ${Pe ? "ui-item-highlighted" : ""}`,
        children: [
          Un,
          /* @__PURE__ */ A(
            "button",
            {
              type: "button",
              tabIndex: -1,
              onMouseDown: ($t) => $t.preventDefault(),
              onClick: ($t) => {
                $t.stopPropagation(), Bn(b);
              },
              className: "flex w-auto min-w-0 max-w-full cursor-pointer items-center gap-2 text-left",
              children: [
                b.group.icon && /* @__PURE__ */ p("span", { className: `${Me.icon} shrink-0`, children: b.group.icon }),
                /* @__PURE__ */ p("span", { className: "truncate", children: b.group.label })
              ]
            }
          ),
          /* @__PURE__ */ p("span", { className: "min-w-0 flex-1" }),
          Tn,
          ie && /* @__PURE__ */ p(
            "button",
            {
              type: "button",
              tabIndex: -1,
              "aria-label": `${X ? "Collapse" : "Expand"} ${b.group.label}`,
              "aria-expanded": X,
              onMouseDown: ($t) => $t.preventDefault(),
              onClick: ($t) => {
                $t.stopPropagation(), ct(b.group.key);
              },
              style: { width: Ye.box, height: Ye.box },
              className: "shrink-0 flex cursor-pointer items-center justify-center rounded text-[color:var(--ui-text-muted)] hover:text-[color:var(--ui-text)]",
              children: /* @__PURE__ */ p(
                $n,
                {
                  size: Ye.icon,
                  className: `transition-transform duration-200 ${X ? "rotate-180" : ""}`
                }
              )
            }
          )
        ]
      }
    ) }, `group:${b.group.key}`) : /* @__PURE__ */ p("div", { "data-sticky-header": !0, children: /* @__PURE__ */ A(
      "div",
      {
        role: "presentation",
        "data-search-group": b.group.key,
        "data-search-row": R,
        style: Ct,
        className: "w-full flex items-center gap-2 select-none font-semibold uppercase tracking-wider ui-label",
        children: [
          Un,
          b.group.icon && /* @__PURE__ */ p("span", { className: `${Me.icon} shrink-0`, children: b.group.icon }),
          /* @__PURE__ */ p("span", { className: "flex-1 truncate", children: b.group.label }),
          Tn
        ]
      }
    ) }, `group:${b.group.key}`);
  }, Xo = (b, R) => {
    var ge;
    const X = He === R, ie = b.source === "leading" ? K : b.source === "footer" ? ue : Q;
    return /* @__PURE__ */ A(
      "button",
      {
        type: "button",
        role: "option",
        id: `${we}-opt-${R}`,
        "aria-selected": !1,
        tabIndex: -1,
        "data-search-action": b.source || "empty",
        "data-search-row": R,
        onMouseDown: (Pe) => Pe.preventDefault(),
        onPointerMove: (Pe) => Kt(R, Pe),
        onClick: () => Bn(b),
        style: et,
        className: `w-full text-left rounded flex items-center gap-2 outline-none cursor-pointer select-none ${Me.itemDefault} ${X ? "ui-item-highlighted" : ""}`,
        children: [
          /* @__PURE__ */ p("span", { className: `${Me.icon} shrink-0`, children: ((ge = ie == null ? void 0 : ie[b.actionIndex]) == null ? void 0 : ge.icon) || /* @__PURE__ */ p(Fo, { className: "w-3.5 h-3.5" }) }),
          /* @__PURE__ */ p("span", { className: "flex-1 truncate", children: b.label })
        ]
      },
      `${b.source || "empty"}:${b.actionIndex}`
    );
  }, Zu = () => /* @__PURE__ */ p("div", { className: "px-3 py-3 text-center", "data-search-empty": !0, children: G ? G({ query: ae, close: Oe }) : /* @__PURE__ */ A(At, { children: [
    /* @__PURE__ */ p("div", { className: "mx-auto mb-1.5 flex h-7 w-7 items-center justify-center rounded-full bg-zinc-100 text-zinc-400", children: /* @__PURE__ */ p(Mi, { className: "w-3.5 h-3.5" }) }),
    /* @__PURE__ */ p("div", { className: "text-xs font-medium text-zinc-500", children: q || `No matches for “${ae.trim()}”` }),
    /* @__PURE__ */ p("div", { className: "mt-0.5 text-[10px] text-zinc-400", children: J || "Try a name, phone number, board ID or category." })
  ] }) }, "__empty"), Zi = [];
  for (let b = 0; b < Ne.length; b++) {
    const R = Ne[b];
    if (R.kind === "group") {
      const X = [];
      let ie = b + 1;
      for (; ie < Ne.length && Ne[ie].kind === "item" && Ne[ie].hit.item.group === R.group.key; )
        X.push({ row: Ne[ie], index: ie }), ie++;
      Zi.push({ group: R, index: b, items: X }), b = ie - 1;
    } else R.kind === "item" ? Zi.push({ row: R, index: b }) : Zi.push({ row: R, index: b });
  }
  const ka = F && !on && tr.length > 0, Qo = ce || gn ? ai(
    /* @__PURE__ */ A(
      "div",
      {
        ref: Se,
        id: `${we}-panel`,
        "data-search-panel": !0,
        "data-theme": P,
        "data-search-editing": on ? "" : void 0,
        "aria-hidden": on ? !0 : void 0,
        inert: on ? !0 : void 0,
        onPointerEnter: wa.engage,
        onPointerDown: (b) => {
          b.stopPropagation(), wa.engage();
        },
        onMouseDown: (b) => b.stopPropagation(),
        onClick: (b) => b.stopPropagation(),
        onTransitionEnd: (b) => {
          b.target instanceof Element && b.target.matches("[data-search-group-items]") && nr();
        },
        onPointerLeave: () => {
          rn.current && nt(-1, "pointer");
        },
        className: "click-outside-ignore ui-menu rounded-lg shadow-xl z-[200] p-1 flex flex-col select-none min-w-0 overflow-hidden pointer-events-auto",
        style: {
          position: "fixed",
          left: gt.left,
          top: gt.top,
          width: T ?? (n === "expandable" ? D : On || void 0),
          minWidth: S,
          maxHeight: gt.maxH,
          visibility: gt.ready && !on ? "visible" : "hidden"
        },
        children: [
          /* @__PURE__ */ A(
            "div",
            {
              id: `${we}-listbox`,
              role: "listbox",
              "aria-label": l,
              "aria-multiselectable": Qe ? !0 : void 0,
              className: "flex min-h-0 flex-1 flex-col overflow-hidden",
              children: [
                Je && /* @__PURE__ */ A("div", { className: "shrink-0 pb-1", children: [
                  Ue.map((b, R) => Xo(b, R)),
                  Ne.length > 0 && /* @__PURE__ */ p("div", { className: Me.separator })
                ] }),
                /* @__PURE__ */ A("div", { "data-search-scroller": !0, className: "overflow-y-auto scrollbar-custom flex flex-col min-h-0", children: [
                  Ne.length === 0 && /* @__PURE__ */ p("div", { className: "px-3 py-3 text-xs text-zinc-400", "data-search-empty": !0, children: G ? G({ query: ae, close: Oe }) : /* @__PURE__ */ p(At, { children: "Type to search…" }) }),
                  Zi.map((b) => {
                    if (b.group) {
                      const ie = H.has(b.group.group.key), ge = b.items || [];
                      return /* @__PURE__ */ A(Et.Fragment, { children: [
                        Qu(b.group, Xe + b.index),
                        Be && /* @__PURE__ */ p(
                          "div",
                          {
                            "data-search-group-items": b.group.group.key,
                            "aria-hidden": !ie,
                            className: "motion-reduce:transition-none",
                            style: {
                              display: "grid",
                              gridTemplateRows: ie ? "1fr" : "0fr",
                              opacity: ie ? 1 : 0,
                              transition: je ? "none" : "grid-template-rows 220ms cubic-bezier(0.32, 0.72, 0, 1), opacity 150ms ease"
                            },
                            children: /* @__PURE__ */ p("div", { className: "overflow-hidden flex flex-col", children: ge.map((Pe) => Jo(Pe.row, Xe + Pe.index, !0)) })
                          }
                        ),
                        !Be && ge.map((Pe) => Jo(Pe.row, Xe + Pe.index, !0))
                      ] }, `group:${b.group.group.key}`);
                    }
                    const R = b.row, X = Xe + b.index;
                    return R.kind === "empty" ? Zu() : R.kind === "action" ? Xo(R, X) : R.kind === "item" ? Jo(R, X) : null;
                  })
                ] }),
                lt.length > 0 && /* @__PURE__ */ A("div", { className: "shrink-0", children: [
                  /* @__PURE__ */ p("div", { className: Me.separator }),
                  lt.map((b, R) => Xo(b, Xe + Ne.length + R))
                ] }),
                Qe && ($ == null ? void 0 : $.footer) !== !1 && /* @__PURE__ */ p(
                  nc,
                  {
                    count: Ve.count,
                    max: $ == null ? void 0 : $.max,
                    hiddenCount: ($ == null ? void 0 : $.hiddenNote) === !1 ? 0 : Ve.hiddenCount,
                    clear: ($ == null ? void 0 : $.clear) !== !1,
                    theme: P,
                    onClear: Ve.clear,
                    hero: ($ == null ? void 0 : $.mode) === "live" ? void 0 : {
                      label: hi,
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
          ka && /* @__PURE__ */ p(
            "div",
            {
              "data-search-edit-hint": !0,
              className: "shrink-0 border-t border-[color:var(--ui-border)] px-2 pt-1 pb-0.5 text-[10px] text-[color:var(--ui-text-muted)]",
              children: "Alt+Enter edit · F2 actions"
            }
          ),
          ka && /* @__PURE__ */ p(
            "div",
            {
              ref: Gi,
              "data-search-edit-layer": !0,
              className: "pointer-events-none absolute inset-0 z-10",
              style: Fn ? { clipPath: `inset(${Fn.top}px ${Fn.right}px ${Fn.bottom}px ${Fn.left}px)` } : void 0,
              children: yi.map(({ item: b, action: R }) => {
                const X = gi[b.id];
                return X ? /* @__PURE__ */ p(
                  uy,
                  {
                    itemId: b.id,
                    label: R.label,
                    box: mt,
                    iconSize: zt,
                    tabIndex: rt ? 0 : -1,
                    buttonRef: (ie) => {
                      ie ? mi.current.set(b.id, ie) : mi.current.delete(b.id);
                    },
                    style: { position: "absolute", top: X.top, left: X.left, width: Math.max(X.width, mt), height: Math.max(X.height, mt) },
                    onActivate: () => L(b.id),
                    onEscape: Te,
                    onTab: Ge
                  },
                  b.id
                ) : null;
              })
            }
          )
        ]
      }
    ),
    he ?? Y ?? (j == null ? void 0 : j.body) ?? document.body
  ) : null;
  return Ce ? /* @__PURE__ */ A(At, { children: [
    /* @__PURE__ */ p("div", { ref: Ze, "data-search-menu": !0, "data-mode": "hidden", className: "hidden", "aria-hidden": !0 }),
    Qo
  ] }) : n === "inline" ? /* @__PURE__ */ A("div", { ref: Ze, "data-search-menu": !0, "data-mode": n, className: "relative inline-flex", style: { width: "100%" }, children: [
    Ju,
    Qo
  ] }) : /* @__PURE__ */ p(
    ca,
    {
      expanded: ke,
      collapsedWidth: M,
      expandedWidth: D,
      rootRef: Ze,
      "data-search-menu": !0,
      "data-mode": n,
      trigger: Ee ? Ee({ open: ce, expanded: ke, toggle: _t }) : /* @__PURE__ */ p(
        Wt,
        {
          ref: kn,
          type: "button",
          variant: s,
          size: "minimal",
          theme: P === "dark" ? "dark" : "light",
          icon: ya,
          onClick: _t,
          className: `w-full justify-start ${ke ? "pointer-events-none" : ""} ${a ?? ""}`,
          tabIndex: ke ? -1 : 0,
          "data-search-trigger": !0,
          children: /* @__PURE__ */ p("span", { className: "min-w-0 truncate", children: r })
        }
      ),
      field: /* @__PURE__ */ A(At, { children: [
        Xu,
        Qo
      ] })
    }
  );
}
function ur(t, e = "id") {
  return e === "label" ? t.label : t.id;
}
function Ru(t, e, n = "id") {
  const r = e.find((i) => ur(i, n) === t);
  return (r == null ? void 0 : r.label) || t;
}
function dy(t) {
  return t.split(",").map((e) => e.trim()).filter(Boolean);
}
function As(t) {
  const e = t.split(",");
  return (e[e.length - 1] || "").trim();
}
function xr(t, e, n = "id") {
  const r = t.trim();
  if (!r) return "";
  const i = e.find((a) => ur(a, n) === r);
  if (i) return ur(i, n);
  const o = r.toLowerCase(), s = e.find((a) => a.label.toLowerCase() === o);
  return s ? ur(s, n) : r;
}
function dl(t, e, n = "id") {
  const r = /* @__PURE__ */ new Set(), i = [];
  for (const o of dy(t)) {
    const s = xr(o, e, n);
    !s || r.has(s) || (r.add(s), i.push(s));
  }
  return i;
}
function fy(t, e, n, r, i) {
  if (i) return dl(t, e, n);
  const o = new Set(e.map((a) => ur(a, n))), s = dl(t, e, n).filter((a) => o.has(a));
  return s.length === 0 && t.trim() !== "" ? [...r] : s;
}
function hy(t, e, n = "id") {
  const r = t.split(",").map((a) => a.trim()).filter(Boolean), i = t.trimEnd().endsWith(",") ? r : r.slice(0, -1), o = /* @__PURE__ */ new Set(), s = [];
  for (const a of i) {
    const l = xr(a, e, n);
    !l || o.has(l) || (o.add(l), s.push(l));
  }
  return s;
}
function py(t, e, n, r) {
  const i = e.split(",").map((f) => f.trim());
  if (i.filter(Boolean).length !== n.length)
    return { keys: [], query: As(t), usable: !1 };
  const s = t.split(",").map((f) => f.trim()), a = t.trimEnd().endsWith(",");
  let l = -1;
  for (let f = 0; f < s.length; f += 1)
    s[f] && (l = f);
  const c = [], u = /* @__PURE__ */ new Set();
  let d = "";
  for (let f = 0; f < s.length; f += 1) {
    const h = s[f];
    if (!h) continue;
    const m = f === l && !a, g = f < i.length && i[f] === h && f < n.length;
    if (m && !g) {
      d = h;
      continue;
    }
    const y = g ? n[f] : r(h);
    y && !u.has(y) && (u.add(y), c.push(y));
  }
  return { keys: c, query: d, usable: !0 };
}
function my(t, e, n = "id") {
  const r = t.trim();
  if (!r) return !0;
  const i = r.toLowerCase();
  return e.some((o) => ur(o, n).toLowerCase() === i || o.label.toLowerCase() === i);
}
function gy(t, e, n = "id") {
  const r = new Set(e.map((i) => ur(i, n)));
  return t.filter((i) => !r.has(i));
}
function fl(t, e, n, r, i) {
  return i ? i([...t], [...e]) : r === "count" ? t.length ? `${t.length} selected` : "" : r === "chips" ? "" : t.map((o) => Ru(o, e, n)).join(", ");
}
const yy = () => {
};
function Gb({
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
  renderItem: d,
  editRecord: f,
  badge: h,
  trailing: m,
  anchoredKeys: g,
  anchoredLabel: y = "Element link anchor",
  placeholder: v = "Select…",
  readOnly: x = !1,
  inputReadOnly: w = !1,
  disabled: k = !1,
  autoFocus: N = !1,
  defaultOpen: M = !1,
  selectAllOnOpen: D = !0,
  uppercase: T = !1,
  allowFreeText: S = !0,
  theme: E,
  className: I = "",
  style: P,
  panelWidth: V,
  panelMinWidth: q,
  initialQuery: J,
  keepAllRows: G = !1,
  maxMenuHeight: Q,
  portalTarget: K,
  autoGrow: re = !1,
  skipComma: ue = !1,
  collapsedWidth: xe = 140,
  expandedWidth: $ = 280,
  createLabel: Le,
  onCreateItem: Ke,
  onExit: Ce,
  onEscape: de,
  onTabExit: he,
  loadItems: Ee,
  emptyTitle: Ie,
  emptyHint: F,
  sortItems: U,
  max: W,
  disabledIds: ye,
  indicator: ve,
  browse: ze,
  groupToken: we
}) {
  const O = Zt(), be = E ?? (O == null ? void 0 : O.mode) ?? "light", ae = Nt(), $e = ee((L) => ur(L, i), [i]), _ = _e(() => n.map($e), [n, $e]), te = _e(() => new Map(n.map((L) => [$e(L), L])), [n, $e]), fe = ee((L) => Ru(L, n, i), [n, i]), ce = _e(() => new Set([...g ?? []].map((L) => L.toLowerCase())), [g]), [se, ke] = oe(!1), [it, ht] = oe(""), [We, H] = oe(() => J ?? ""), [pe, je] = oe(We), [Fe, He] = oe(() => [...t]), [Gt, wt] = oe(null), [rn, Pt] = oe(!1), Lt = C(null), nt = C(null), Kt = C(null), Ze = C(null), Ot = ee((L) => {
    if (Lt.current = L, !re) return;
    const Z = L == null ? void 0 : L.closest(".gdg-pad");
    if (Ze.current = Z ?? (L == null ? void 0 : L.closest("[data-picker-field]")) ?? null, Z && L) {
      const Te = Z.getBoundingClientRect().left, Ge = L.getBoundingClientRect().left - Te;
      L.style.maxWidth = `min(400px, calc(100vw - ${Te + 2 * Ge + 8}px))`;
    }
  }, [re]), kn = C(null), pt = C(null), Jt = C(t.join("\0")), Xt = C(!1), j = C(/* @__PURE__ */ new Set()), Y = C(!1), Me = C(!1), et = C(!1), dt = C(!1), Ct = C(0), Ye = C(""), qe = C([...t]), mt = t.join("\0"), zt = C(!1), en = C(null), qt = C(null), gt = C(null), Qt = C(""), [On, Pn] = oe(0), [Wn, gn] = oe(!1), z = C(n);
  z.current = n;
  const Se = C(pe);
  Se.current = pe;
  const Ae = !!f && i === "id", Ne = _e(() => /* @__PURE__ */ new Set([
    ...ye ?? [],
    ...n.filter((L) => L.disabled).map((L) => $e(L))
  ]), [ye, n, $e]), Ue = ee((L, Z) => {
    const Te = new Set(Z), Ge = [], Oe = /* @__PURE__ */ new Set();
    for (const ct of L)
      !ct || Oe.has(ct) || (Oe.add(ct), Ge.push(ct));
    let st = W === void 0 ? 1 / 0 : Math.max(0, W - Ge.filter((ct) => Te.has(ct)).length);
    const Mt = [];
    for (const ct of Ge) {
      if (Te.has(ct)) {
        Mt.push(ct);
        continue;
      }
      Ne.has(ct) || st <= 0 || (st -= 1, Mt.push(ct));
    }
    return Mt;
  }, [W, Ne]), lt = ee((L) => L ? t.includes(L) ? !0 : !(Ne.has(L) || W !== void 0 && t.length >= W) : !1, [t, Ne, W]), ft = _e(
    () => fl(t, n, i, a, l),
    [t, n, i, a, l]
  ), Je = ee((L) => {
    if (c) return c([...L], n);
    if (o === "single") return L[0] ? fe(L[0]) : "";
    const Z = L.map(fe).join(", ");
    return ue ? Z : L.length ? `${Z}, ` : "";
  }, [c, n, o, fe, ue]), Xe = ee((L) => {
    if (L) {
      zt.current = !0;
      const Z = Ye.current;
      let Te = "";
      if (o === "multiple") {
        if (qt.current === Z && gt.current)
          Te = Qt.current.trim();
        else if (Z.trim() && !Z.trimEnd().endsWith(",")) {
          const Oe = As(Z), st = xr(Oe, z.current, i);
          qe.current.includes(st) || (Te = Oe);
        }
      }
      const Ge = o === "single" && qe.current[0] ? Je([qe.current[0]]) : null;
      en.current = {
        liveQuery: Te,
        previousText: Z,
        previousSingleDisplay: Ge,
        previousSingleQuery: o === "single" ? Se.current : ""
      };
    } else
      zt.current = !1, gn(!1), Pn((Z) => Z + 1);
    L && gn(!0);
  }, [o, i, Je]), It = _e(
    () => n.map((L) => `${$e(L)}${L.label}`).join("\0"),
    [n, $e]
  );
  le(() => {
    const L = en.current;
    if (!(!L || zt.current || !se))
      if (o === "multiple") {
        const Z = bn(qe.current, _), Te = Z.length ? Je(Z) : "", Ge = sy(Te, L.liveQuery, ue);
        Ge !== Ye.current && (Ye.current = Ge, ht(Ge)), Ge === Ye.current && (qt.current = Ge, gt.current = Z, Qt.current = L.liveQuery), Ge !== L.previousText && (en.current = null);
      } else {
        const Z = qe.current[0];
        if (!Z || L.previousSingleDisplay === null) return;
        const Te = Je([Z]);
        Ye.current === L.previousSingleDisplay && (Te !== Ye.current && (Ye.current = Te, ht(Te), L.previousSingleQuery.trim() && je(Te), en.current = null), qt.current = Te, gt.current = [Z], Qt.current = "");
      }
  }, [It, On, se, o, _, Je, ue]), le(() => {
    se || (He([...t]), qe.current = [...t], Jt.current = mt);
  }, [mt, se]);
  const B = ee(() => {
    if (se || x || k) return;
    Xt.current = !1, en.current = null, Y.current = !0;
    const L = Je(t);
    Ye.current = L, qe.current = [...t], He([...t]), ht(L), qt.current = L, gt.current = [...t], Qt.current = "", je(We), H(""), ke(!0);
  }, [se, x, k, t, Je, We]);
  at(() => {
    if (!se) return;
    const L = Lt.current ?? nt.current;
    L && (L.focus(), (L instanceof HTMLInputElement || L instanceof HTMLTextAreaElement) && (o === "single" && D ? L.setSelectionRange(0, L.value.length) : L.setSelectionRange(L.value.length, L.value.length)));
  }, [se]), at(() => {
    if (!dt.current) return;
    dt.current = !1;
    const L = Lt.current;
    L && (L.focus(), L.setSelectionRange(L.value.length, L.value.length));
  }, [it]), at(() => {
    if (se) {
      et.current = !1;
      return;
    }
    et.current && (et.current = !1, s === "morph" && Eu(Kt.current) && Au(Kt.current, nt.current));
  }, [se, s]), le(() => {
    (M || N) && B();
  }, []);
  const Re = o === "single" ? pe : As(it), Be = Ee ? Gt ?? [] : n, ot = _e(
    () => U ? U(Be, Fe) : Be,
    [Be, U, Fe]
  ), Qe = T ? Re.trim().toUpperCase() : Re.trim(), tt = !!Ke && S && !rn && !!Qe && !my(Qe, Be, i);
  le(() => {
    if (!Ee || !se) return;
    const L = Re.trim();
    if (!L) {
      wt(null), Pt(!1);
      return;
    }
    Pt(!0);
    const Z = ++Ct.current, Te = setTimeout(() => {
      Ee(L).then((Ge) => {
        Ct.current === Z && (wt(Ge), Pt(!1));
      }).catch(() => {
        Ct.current === Z && (wt([]), Pt(!1));
      });
    }, 400);
    return () => clearTimeout(Te);
  }, [Ee, se, Re]);
  const Ht = _e(() => {
    const L = ot.filter((Z) => !Z.hidden).map((Z) => ({
      id: $e(Z),
      label: Z.label,
      group: Z.group,
      detail: Z.detail,
      icon: Z.icon,
      disabled: !!Z.disabled || !!(ye != null && ye.includes($e(Z))),
      fields: Z.fields,
      keywords: Z.keywords,
      rowClassName: Z.rowClassName,
      rowStyle: Z.rowStyle
    }));
    return tt && L.unshift({
      id: Qe,
      label: Le ? Le(Qe) : `Add “${Qe}”…`,
      keywords: Qe,
      checkable: !1,
      tone: "create",
      pinned: !0
    }), L;
  }, [ot, $e, ye, tt, Qe, Le]), vt = ee((L) => {
    const Z = L.join("\0");
    if (Z !== Jt.current) {
      if (or(L, t)) {
        Jt.current = Z;
        return;
      }
      if (Jt.current = Z, e(L), Ke)
        for (const Te of gy(L, n, i))
          j.current.has(Te) || (j.current.add(Te), Ke(Te));
    }
  }, [t, e, Ke, n, i]), tn = ee((L, Z) => {
    !Z || !Ke || !S || n.some((Te) => $e(Te) === L) || j.current.has(L) || (j.current.add(L), Ke(L));
  }, [Ke, S, n, $e]), Ve = ee((L = !0, Z = !1) => {
    if (zt.current || !Y.current || (en.current = null, Z && s === "morph" && (et.current = !0), Y.current = !1, x || k)) return;
    if (Xt.current) {
      Xt.current = !1;
      return;
    }
    const Te = Ye.current, Ge = T ? Te.toUpperCase() : Te, Oe = new Set(_), st = qt.current === Te && !!gt.current, Mt = o === "single" ? (() => {
      if (st && gt.current) {
        const vn = gt.current[0] ?? "";
        return vn ? !S && !Oe.has(vn) || !lt(vn) ? t : [vn] : S ? [] : t;
      }
      const ct = Ge.trim();
      if (!ct) return S ? [] : t;
      const _t = xr(ct, n, i);
      return !S && !Oe.has(_t) || !lt(_t) ? t : [_t];
    })() : (() => {
      if (st && gt.current) {
        const ct = gt.current, _t = [...ct], vn = Qt.current.trim();
        if (vn) {
          const Yn = xr(vn, n, i);
          Yn && _t.push(Yn);
        }
        const Sn = Array.from(new Set(_t.filter(Boolean)));
        let Bn = bn(Sn, _);
        if (!S) {
          const Yn = Bn.filter((Xi) => Oe.has(Xi));
          if (Yn.length === 0 && Ge.trim() !== "" && Sn.length > 0) return [...t];
          Bn = Yn;
        }
        return Ue(Bn, ct);
      }
      return Ue(
        bn(
          fy(Ge, n, i, t, S),
          _
        ),
        t
      );
    })();
    qt.current = null, gt.current = null, Qt.current = "", qe.current = Mt, He(Mt), je(""), ke(!1), vt(Mt), L && !Me.current && (Ce == null || Ce());
  }, [x, k, o, n, i, _, S, t, vt, Ce, s, Ue, lt, T]), er = ee((L) => {
    zt.current || (ke(L), L || Ve());
  }, [Ve]), hi = ee(() => {
    if (zt.current) return;
    en.current = null, s === "morph" && se && (et.current = !0), Xt.current = !0, Y.current = !1;
    const L = Je(t);
    Ye.current = L, qe.current = [...t], He([...t]), ht(L), qt.current = L, gt.current = [...t], Qt.current = "", je(""), ke(!1), de == null || de();
  }, [t, Je, de, s, se]);
  le(() => {
    var Ge;
    if (!se) return;
    const L = ((Ge = Kt.current) == null ? void 0 : Ge.ownerDocument) ?? document, Z = L.defaultView;
    if (!Z) return;
    const Te = (Oe) => {
      var ct, _t;
      if (Oe.key !== "Escape" || zt.current) return;
      const st = L.activeElement, Mt = Oe.target;
      (ct = st == null ? void 0 : st.closest) != null && ct.call(st, "[data-search-edit]") || (_t = Mt == null ? void 0 : Mt.closest) != null && _t.call(Mt, "[data-search-edit]") || (Oe.preventDefault(), Oe.stopImmediatePropagation(), hi());
    };
    return Z.addEventListener("keydown", Te, !0), () => Z.removeEventListener("keydown", Te, !0);
  }, [se, hi]);
  const on = ee((L) => {
    en.current = null;
    const Z = bn(L, _), Te = Je(Z);
    qe.current = Z, Ye.current = Te, qt.current = Te, gt.current = Z, Qt.current = "", He(Z), dt.current = !0, ht(Te);
  }, [_, Je]), Ui = ee((L) => {
    if (zt.current) return;
    en.current = null;
    const Z = L.id;
    s === "morph" && (et.current = !0), Y.current = !1;
    const Te = fe(Z);
    qe.current = [Z], Ye.current = Te, qt.current = Te, gt.current = [Z], Qt.current = "", He([Z]), ht(Te), je(""), ke(!1), vt([Z]), Me.current || Ce == null || Ce();
  }, [fe, vt, Ce, s]), un = (L) => {
    var Z, Te, Ge, Oe, st, Mt;
    if (!zt.current) {
      if (L.key === "Escape") {
        L.preventDefault(), hi();
        return;
      }
      if (L.key === "Tab") {
        if (he) {
          if (L.preventDefault(), o === "single" && se) {
            Me.current = !0;
            const ct = (Z = pt.current) == null ? void 0 : Z.activateHighlighted();
            if (Me.current = !1, ct) {
              he(Lt.current ?? void 0);
              return;
            }
          }
          se && Ve(!1, !0), he(Lt.current ?? void 0);
          return;
        }
        if (o === "single" && se) {
          Me.current = !0;
          const ct = (Te = pt.current) == null ? void 0 : Te.activateHighlighted();
          if (Me.current = !1, ct) {
            Ce == null || Ce();
            return;
          }
        }
        se && Ve(!1, !0), Ce == null || Ce();
        return;
      }
      if (Ae && L.key === "F2" && se) {
        L.preventDefault(), L.stopPropagation(), (Ge = pt.current) == null || Ge.focusEditHighlighted();
        return;
      }
      if (Ae && L.key === "Enter" && L.altKey) {
        if (cn(L)) {
          L.preventDefault();
          return;
        }
        if (se) {
          L.preventDefault(), L.stopPropagation(), (Oe = pt.current) == null || Oe.editHighlighted();
          return;
        }
      }
      if (L.key === "ArrowDown" || L.key === "ArrowUp") {
        if (L.preventDefault(), !se) {
          B();
          return;
        }
        (st = pt.current) == null || st.moveHighlight(L.key === "ArrowDown" ? 1 : -1);
        return;
      }
      if (L.key === "Enter") {
        if (L.preventDefault(), L.stopPropagation(), cn(L) || se && ((Mt = pt.current) != null && Mt.activateHighlighted())) return;
        Ve(!0, !0);
        return;
      }
    }
  }, pi = (L) => {
    var Ge, Oe;
    if (zt.current) return;
    en.current = null;
    const Z = L.target.value, Te = Ye.current;
    if (o === "multiple" && gt.current && qt.current === Te) {
      const st = gt.current, Mt = Je(st), ct = T ? Mt.toUpperCase() : Mt, _t = T ? Z.toUpperCase() : Z, vn = py(_t, ct, st, (Sn) => xr(Sn, n, i));
      if (vn.usable) {
        const Sn = Ue(vn.keys, st);
        Ye.current = Z, ht(Z), qt.current = Z, gt.current = Sn, Qt.current = vn.query, se || (Y.current = !0, Xt.current = !1, ke(!0)), or(Sn, qe.current) || (qe.current = Sn, He(Sn), (Ge = pt.current) == null || Ge.setSelection(Sn));
        return;
      }
    }
    if (qt.current = null, gt.current = null, Qt.current = "", Ye.current = Z, ht(Z), o === "single" && je(Z), se || (Y.current = !0, Xt.current = !1, ke(!0)), o === "multiple") {
      const st = Ue(
        bn(hy(T ? Z.toUpperCase() : Z, n, i), _),
        t
      );
      qe.current = st, He(st), (Oe = pt.current) == null || Oe.setSelection(st);
    }
  }, Mn = (L) => {
    var Te, Ge;
    if (zt.current) return;
    const Z = L == null ? void 0 : L.relatedTarget;
    if (!((Te = Z == null ? void 0 : Z.closest) != null && Te.call(Z, "[data-search-edit]") || (Ge = Z == null ? void 0 : Z.closest) != null && Ge.call(Z, "[data-search-edit-layer]")) && Y.current) {
      if (Xt.current) {
        Xt.current = !1;
        return;
      }
      Ve();
    }
  }, mi = ee((L) => {
    const Z = Lt.current ?? nt.current, Te = Z ? Ei(Z) : { next: [], prev: [] }, Ge = () => {
      var st;
      if (o === "single" && se) {
        Me.current = !0;
        const Mt = (st = pt.current) == null ? void 0 : st.activateHighlighted();
        return Me.current = !1, !!Mt;
      }
      return !1;
    };
    if (he) {
      if (Ge()) {
        he(Z ?? void 0);
        return;
      }
      se && Ve(!1, !0), he(Z ?? void 0);
      return;
    }
    if (Ge()) {
      Ce == null || Ce();
      const st = L ? Te.prev[0] : Te.next[0];
      st == null || st.focus();
      return;
    }
    se && Ve(!1, !0), Ce == null || Ce();
    const Oe = L ? Te.prev[0] : Te.next[0];
    Oe == null || Oe.focus();
  }, [o, se, he, Ve, Ce]), Gi = ee((L, Z) => {
    const Te = te.get(L.id);
    if (!Te)
      return /* @__PURE__ */ A(At, { children: [
        /* @__PURE__ */ p(Fo, { className: "h-3.5 w-3.5 shrink-0" }),
        /* @__PURE__ */ p("span", { className: "flex-1 truncate", children: L.label })
      ] });
    const Ge = !!g && (i === "label" ? ce.has(Te.label.toLowerCase()) : g.has($e(Te))), Oe = (h == null ? void 0 : h(Te)) ?? Te.badge ?? null;
    return /* @__PURE__ */ A(At, { children: [
      d ? /* @__PURE__ */ p(At, { children: d(Te, Z.checked) }) : /* @__PURE__ */ A(At, { children: [
        Te.icon && /* @__PURE__ */ p("span", { className: "shrink-0 [&>svg]:h-3.5 [&>svg]:w-3.5", children: Te.icon }),
        /* @__PURE__ */ p("span", { className: "flex-1 truncate", children: Te.label }),
        Oe && /* @__PURE__ */ p("span", { className: "shrink-0 text-[10px] text-[color:var(--ui-text-faint)]", children: Oe }),
        m == null ? void 0 : m(Te)
      ] }),
      Ge && /* @__PURE__ */ p("span", { className: "shrink-0 inline-flex", title: y, "aria-label": y, children: /* @__PURE__ */ p(pd, { className: "h-3.5 w-3.5 text-amber-500" }) })
    ] });
  }, [te, g, ce, i, $e, h, d, m, y]), gi = /* @__PURE__ */ p(
    $u,
    {
      ref: pt,
      mode: "inline",
      hideTrigger: !0,
      open: se,
      onOpenChange: er,
      anchorRef: s === "morph" ? kn : re ? Ze : Kt,
      items: Ht,
      groups: r,
      query: Re,
      onSelect: Ui,
      closeOnSelect: o === "single",
      selectedId: o === "single" && Fe[0] !== void 0 ? xr(Fe[0], n, i) : void 0,
      multiple: o === "multiple" ? {
        selectedIds: Fe,
        mode: "live",
        onDraftChange: on,
        onToggle: tn,
        onCommit: yy,
        max: W,
        disabledIds: ye,
        indicator: ve,
        groupToken: we
      } : void 0,
      openOnFocus: !1,
      autoFocus: !1,
      highlightOnOpen: o === "single",
      browseAll: r.length === 0,
      browseExpanded: r.length > 0 && (ze ?? "open") === "open",
      expandableGroups: r.length > 0 && ze === "accordion",
      groupExpandMode: "single",
      renderItem: Gi,
      editRecord: Ae ? (L) => {
        const Z = te.get(L.id);
        return Z ? f(Z) : void 0;
      } : void 0,
      onEditPendingChange: Xe,
      onEditExitTab: mi,
      emptyTitle: rn ? "Searching…" : Ie,
      emptyHint: rn ? "Fetching matching records." : F,
      theme: be,
      panelWidth: V,
      panelMinWidth: q,
      keepAllRows: G,
      maxMenuHeight: Q,
      portalTarget: K
    }
  ), hn = s === "chip", Fn = s === "wrap", Ji = !hn && !Fn && re, Pr = !se && !ft, qn = se ? it : ft, yn = {
    ref: Ot,
    /* Chip: the INPUT holds the committed keys (cast reads "1") while the
       overlay renders the resolved face ("1. GEORGE") — the old
       EntityDropdown's transparent-input contract. */
    value: se ? it : hn ? t.join(", ") : ft,
    disabled: k,
    readOnly: w,
    placeholder: "",
    onFocus: B,
    onClick: B,
    onChange: pi,
    onBlur: Mn,
    onKeyDown: un,
    autoComplete: "off",
    spellCheck: !1,
    ...Ae ? { "aria-keyshortcuts": "Alt+Enter F2" } : {}
  }, tr = ne(5, 7, ae), yi = ne(9, 12, ae), nr = ne(12, 14, ae);
  if (s === "button") {
    const L = (Oe) => un(Oe), Z = se ? Fe : t, Te = fl(Z, n, i, a, l), Ge = !Te;
    return /* @__PURE__ */ A(
      "div",
      {
        ref: Kt,
        "data-picker-field": !0,
        className: `relative ${I}`,
        style: P,
        onMouseDown: (Oe) => Oe.stopPropagation(),
        onContextMenu: (Oe) => {
          Oe.preventDefault(), Oe.stopPropagation();
        },
        children: [
          u ? /* @__PURE__ */ p("span", { className: "pointer-events-none flex w-full min-w-0 items-center", children: u({ values: [...Z], items: n, display: Te, open: se, toggle: B }) }) : /* @__PURE__ */ A(
            Wt,
            {
              ref: nt,
              variant: "outline",
              theme: be === "dark" ? "dark" : "light",
              disabled: k,
              onClick: x ? void 0 : () => se ? Ve() : B(),
              onKeyDown: L,
              "data-search-trigger": !0,
              "data-state": se ? "open" : "closed",
              "aria-haspopup": "listbox",
              "aria-expanded": se && !Wn,
              className: "w-full justify-between gap-2",
              children: [
                a === "chips" && Z.length > 0 ? /* @__PURE__ */ p("span", { className: "flex min-w-0 flex-1 flex-wrap items-center gap-1 overflow-hidden", children: Z.map((Oe) => /* @__PURE__ */ p(
                  "span",
                  {
                    className: "inline-flex items-center rounded border border-[color:var(--ui-border)] bg-[var(--ui-card-bg)] px-1.5 py-0.5 text-[10px] text-[color:var(--ui-text)]",
                    children: fe(Oe)
                  },
                  Oe
                )) }) : /* @__PURE__ */ p("span", { className: `min-w-0 flex-1 truncate text-left ${Ge ? "italic text-[color:var(--ui-text-faint)]" : ""}`, children: Te || v }),
                /* @__PURE__ */ p($n, { className: "h-3 w-3 shrink-0 text-[color:var(--ui-text-faint)]" })
              ]
            }
          ),
          gi
        ]
      }
    );
  }
  if (s === "morph")
    return /* @__PURE__ */ p(
      ca,
      {
        expanded: se,
        collapsedWidth: xe,
        expandedWidth: $,
        rootRef: Kt,
        "data-picker-field": !0,
        className: I,
        style: P,
        trigger: u ? u({ values: [...t], items: n, display: ft, open: se, toggle: B }) : (
          /* The collapsed face IS the chip: one trigger recipe for both
             faces, so a morph picker matches every other value field. */
          /* @__PURE__ */ A(
            "button",
            {
              type: "button",
              disabled: k,
              tabIndex: se ? -1 : 0,
              onClick: B,
              className: "ui-press flex w-full cursor-pointer select-none items-center justify-between gap-2 rounded-[var(--ui-radius-btn)] border border-[color:var(--ui-border-strong)] bg-[var(--ui-panel-bg)] text-left outline-none transition-colors hover:border-[color:var(--ui-input-focus-border)] disabled:cursor-default disabled:opacity-50",
              style: { padding: `${tr}px ${yi}px`, fontSize: nr },
              children: [
                /* @__PURE__ */ p("span", { className: `min-w-0 flex-1 truncate ${Pr ? "italic text-[color:var(--ui-text-muted)]" : ""}`, children: ft || v }),
                /* @__PURE__ */ p($n, { className: "pointer-events-none h-3 w-3 shrink-0 text-[color:var(--ui-text-faint)]" })
              ]
            }
          )
        ),
        field: /* @__PURE__ */ A("div", { ref: kn, className: "relative h-full", children: [
          /* @__PURE__ */ p(
            "input",
            {
              ...yn,
              tabIndex: se ? 0 : -1,
              className: `${Xn("sm")} h-full w-full`
            }
          ),
          gi
        ] })
      }
    );
  const mr = hn ? ne(5, 7, ae) : 0, Vn = hn ? ne(9, 12, ae) : 0;
  return x ? /* @__PURE__ */ p(
    "div",
    {
      ref: Kt,
      "data-picker-field": !0,
      className: `relative ${hn ? "flex w-full items-center gap-1.5 rounded border border-[color:var(--ui-border-strong)] bg-[var(--ui-panel-bg)] text-left" : Fn ? "min-h-[1lh] w-full pb-[1lh]" : "h-[1lh] w-full"} ${I}`,
      style: hn ? { padding: `${mr}px ${Vn}px`, fontSize: ne(12, 14, ae), ...P } : P,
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
  ) : /* @__PURE__ */ A(
    "div",
    {
      ref: Kt,
      "data-picker-field": !0,
      className: `relative ${hn ? "ui-press flex w-full items-center gap-1.5 rounded-[var(--ui-radius-btn)] border border-[color:var(--ui-border-strong)] bg-[var(--ui-panel-bg)] text-left outline-none focus-within:border-[color:var(--ui-input-focus-border)]" : Fn ? "flex min-h-[1lh] w-full" : Ji ? "w-max max-w-[400px] min-w-[72px]" : "h-[1lh] w-full"} ${I}`,
      style: hn ? { padding: `${mr}px ${Vn}px`, fontSize: nr, ...P } : P,
      onMouseDown: (L) => L.stopPropagation(),
      onContextMenu: (L) => {
        L.preventDefault(), L.stopPropagation();
      },
      onAuxClick: B,
      children: [
        hn && u ? /* @__PURE__ */ p("span", { className: "pointer-events-none flex min-w-0 flex-1 items-center", children: u({ values: [...t], items: n, display: ft, open: se, toggle: B }) }) : Fn ? (
          /* Wrapped cell editor (RM-454): the visible text, hidden sizing mirror
             and transparent textarea share ONE grid cell / content box, font,
             line-height, padding and wrapping. The old absolute textarea used the
             root's padding box with default textarea metrics, so the painted
             text and caret sat in different boxes and clicked lines missed. */
          /* @__PURE__ */ A("span", { className: "relative grid min-h-[1lh] w-full flex-1 ui-touch-editable leading-relaxed", children: [
            /* @__PURE__ */ p("span", { "aria-hidden": "true", className: "invisible col-start-1 row-start-1 block whitespace-pre-wrap break-words pb-[1lh]", children: `${qn || v}​` }),
            /* @__PURE__ */ p(
              "span",
              {
                className: `pointer-events-none col-start-1 row-start-1 block whitespace-pre-wrap break-words pb-[1lh] ${Pr ? "italic text-[color:var(--ui-text-muted)]" : ""}`,
                children: qn || v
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
        ) : Ji ? /* @__PURE__ */ p(
          "input",
          {
            ...yn,
            placeholder: v,
            className: "block min-w-[72px] max-w-[400px] bg-transparent outline-none ui-touch-editable",
            style: { fieldSizing: "content", width: "auto", caretColor: "#2563eb" }
          }
        ) : /* @__PURE__ */ A(At, { children: [
          a === "chips" && !se ? /* @__PURE__ */ A("span", { className: "flex min-w-0 flex-1 flex-wrap items-center gap-1", children: [
            t.map((L) => /* @__PURE__ */ p(
              "span",
              {
                className: "inline-flex items-center rounded border border-[color:var(--ui-border)] bg-[var(--ui-card-bg)] px-1.5 py-0.5 text-[10px] text-[color:var(--ui-text)]",
                children: fe(L)
              },
              L
            )),
            t.length === 0 && /* @__PURE__ */ p("span", { className: "italic text-[color:var(--ui-text-muted)]", children: v })
          ] }) : /* @__PURE__ */ p(
            "span",
            {
              className: `pointer-events-none text-left ui-touch-editable ${hn ? "min-w-0 flex-1 truncate" : "absolute inset-y-0 inset-x-0 flex items-center truncate whitespace-nowrap"} ${Pr ? "italic text-[color:var(--ui-text-muted)]" : ""}`,
              children: qn || v
            }
          ),
          /* @__PURE__ */ p(
            "input",
            {
              ...yn,
              className: "absolute inset-0 h-full w-full bg-transparent text-transparent outline-none ui-touch-editable",
              style: hn ? { caretColor: "#2563eb", color: "transparent", paddingLeft: Vn, paddingRight: Vn + 16 } : { caretColor: "#2563eb", color: "transparent" }
            }
          )
        ] }),
        hn && /* @__PURE__ */ p($n, { className: "pointer-events-none h-3 w-3 shrink-0 text-[color:var(--ui-text-faint)]" }),
        gi
      ]
    }
  );
}
const mn = "all", ii = "All columns", ua = 1, vy = "glide-column-view:v1";
function da(t) {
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
function oi(t) {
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
function zo(t) {
  return {
    mode: t.mode,
    order: [...t.order],
    visible: t.visible ? [...t.visible] : null,
    frozen: [...t.frozen],
    ...t.widths ? { widths: { ...t.widths } } : {}
  };
}
function hl(t) {
  const e = da(t);
  if (!e.some((i) => i.defaultVisible === !1 && !i.locked))
    return { mode: "all", order: [], visible: null, frozen: [] };
  const r = e.filter((i) => i.locked || i.defaultVisible !== !1).map((i) => i.key);
  return r.length === 0 ? { mode: "all", order: [], visible: null, frozen: [] } : { mode: "custom", order: e.map((i) => i.key), visible: r, frozen: [] };
}
function Rn(t, e, n) {
  const r = da(t), i = new Map(r.map((S) => [S.key, S])), o = r.map((S) => S.key), s = new Set(o), a = r.filter((S) => S.locked).map((S) => S.key), l = new Set(a), c = new Set(r.filter((S) => S.identity && !S.locked).map((S) => S.key)), u = e ?? (n == null ? void 0 : n.defaultLayout) ?? hl(r), d = (S, E, I, P, V) => {
    const q = o.filter((re) => !l.has(re)), J = q.filter((re) => P.includes(re) && c.has(re)), G = q.filter((re) => !J.includes(re)), Q = [...a, ...J, ...G], K = [...Q];
    return pl(
      r,
      i,
      a,
      c,
      K,
      Q,
      J,
      { mode: S, order: [], visible: null, frozen: J, ...V ? { widths: V } : {} }
    );
  };
  if (!u || u.mode !== "custom") {
    const S = Array.isArray(u == null ? void 0 : u.frozen) ? u.frozen.filter((I) => typeof I == "string") : [], E = oi(u == null ? void 0 : u.widths);
    return d("all", [], null, S, E);
  }
  const f = Array.isArray(u.order) ? u.order.filter((S) => typeof S == "string") : [], h = Array.isArray(u.visible) ? u.visible.filter((S) => typeof S == "string") : [], m = Array.isArray(u.frozen) ? u.frozen.filter((S) => typeof S == "string") : [], g = oi(u.widths), y = /* @__PURE__ */ new Set([...f, ...h]), v = [], x = /* @__PURE__ */ new Set();
  for (const S of f)
    s.has(S) && !x.has(S) && (v.push(S), x.add(S));
  for (const S of h)
    s.has(S) && !x.has(S) && (v.push(S), x.add(S));
  for (const S of o)
    x.has(S) || (v.push(S), x.add(S), y.has(S) || y.add(S));
  const w = /* @__PURE__ */ new Set();
  for (const S of h) s.has(S) && w.add(S);
  for (const S of a) w.add(S);
  if (w.size === 0)
    return Rn(r, hl(r));
  const k = /* @__PURE__ */ new Set();
  for (const S of m)
    c.has(S) && w.has(S) && k.add(S);
  const N = by(v, a, w, k, c), M = N.filter((S) => w.has(S)), D = N.filter((S) => k.has(S) && w.has(S) && !l.has(S)), T = N;
  return pl(
    r,
    i,
    a,
    c,
    M,
    T,
    D,
    {
      mode: "custom",
      order: T,
      visible: M,
      frozen: D,
      ...g ? { widths: g } : {}
    }
  );
}
function by(t, e, n, r, i) {
  const o = e.filter((d) => n.has(d)), s = new Set(o), a = t.filter((d) => r.has(d) && i.has(d) && n.has(d) && !s.has(d)), l = new Set(a);
  for (const d of r)
    i.has(d) && n.has(d) && !s.has(d) && !l.has(d) && (a.push(d), l.add(d));
  const c = /* @__PURE__ */ new Set([...o, ...a]), u = t.filter((d) => !c.has(d));
  return [...o, ...a, ...u];
}
function pl(t, e, n, r, i, o, s, a) {
  const l = new Set(i), c = new Set(s), u = new Set(n), d = o.map((v, x) => {
    const w = e.get(v);
    return w ? {
      spec: w,
      visible: l.has(v),
      frozen: c.has(v) && !u.has(v),
      orderIndex: x
    } : null;
  }).filter((v) => v != null), f = d.filter((v) => v.visible), h = d.filter((v) => !v.visible), m = n.filter((v) => l.has(v)), g = s.filter((v) => l.has(v)), y = [...m, ...g];
  return {
    specs: t,
    ordered: d,
    visible: f,
    visibleKeys: f.map((v) => v.spec.key),
    hidden: h,
    hiddenKeys: h.map((v) => v.spec.key),
    hiddenCount: h.length,
    lockedKeys: m,
    frozenKeys: g,
    pinnedKeys: y,
    pinnedCount: y.length,
    layout: a
  };
}
function Jb(t, e) {
  const n = oi(e);
  return {
    mode: "custom",
    order: t.layout.mode === "custom" && t.layout.order.length > 0 ? [...t.layout.order] : t.ordered.map((r) => r.spec.key),
    visible: [...t.visibleKeys],
    frozen: [...t.frozenKeys],
    ...n ? { widths: n } : {}
  };
}
function qi(t, e, n, r, i) {
  return Rn(t, {
    mode: "custom",
    order: e,
    visible: n,
    frozen: r,
    ...i ? { widths: i } : {}
  }).layout;
}
function Vi(t) {
  return t.layout.mode === "custom" && t.layout.order.length > 0 ? [...t.layout.order] : t.ordered.map((e) => e.spec.key);
}
function Xb(t, e, n, r) {
  const i = Rn(e, t), o = i.ordered.find((u) => u.spec.key === n);
  if (!o) return i.layout;
  if (o.spec.locked && r !== !0) return t ?? i.layout;
  const s = r ?? !o.visible;
  if (s === o.visible || !s && i.visibleKeys.length <= 1) return t ?? i.layout;
  const a = new Set(i.visibleKeys);
  s ? a.add(n) : a.delete(n);
  const l = Vi(i), c = l.filter((u) => a.has(u));
  return qi(e, l, c, i.frozenKeys, t == null ? void 0 : t.widths);
}
function Qb(t, e, n) {
  const r = Rn(e, t), i = new Set(n), o = new Set(r.visibleKeys);
  let s = !1;
  for (const c of r.ordered)
    c.spec.locked || !c.visible && i.has(c.spec.key) && (o.add(c.spec.key), s = !0);
  if (!s) return t ?? r.layout;
  const a = Vi(r), l = a.filter((c) => o.has(c));
  return qi(e, a, l, r.frozenKeys, t == null ? void 0 : t.widths);
}
function xy(t, e) {
  const n = Rn(e, t);
  return Rn(e, {
    mode: "all",
    order: [],
    visible: null,
    frozen: [...n.frozenKeys],
    ...t != null && t.widths ? { widths: t.widths } : {}
  }).layout;
}
function wy(t) {
  const e = new Set(t.lockedKeys), n = new Set(t.frozenKeys), r = [], i = [], o = [];
  for (const a of t.ordered) {
    const l = a.spec.key;
    e.has(l) ? r.push(a) : n.has(l) ? i.push(a) : o.push(a);
  }
  const s = [];
  return r.length > 0 && s.push({ zone: "locked", label: "Always", columns: r }), i.length > 0 && s.push({ zone: "frozen", label: "Frozen", columns: i }), o.length > 0 && s.push({ zone: "rest", label: "Columns", columns: o }), s;
}
function zi(t, e) {
  return t.ordered.find((r) => r.spec.key === e) ? t.lockedKeys.includes(e) ? "locked" : t.frozenKeys.includes(e) ? "frozen" : "rest" : null;
}
function si(t, e) {
  const n = zi(t, e);
  if (!n) return [];
  if (n === "locked") return [...t.lockedKeys];
  const r = new Set(t.lockedKeys), i = new Set(t.frozenKeys), o = Vi(t);
  return n === "frozen" ? o.filter((s) => i.has(s)) : o.filter((s) => !r.has(s) && !i.has(s));
}
function ky(t, e, n) {
  if (!e || !n || e === n) return -1;
  const r = zi(t, e), i = zi(t, n);
  if (!r || r !== i || r === "locked") return -1;
  const o = si(t, e), s = o.indexOf(e), a = o.indexOf(n);
  return s < 0 || a < 0 || s === a ? -1 : a;
}
function Sy(t, e, n) {
  const r = si(t, e), i = r.indexOf(e);
  return i < 0 || n < 0 || n >= r.length || i === n ? 0 : n > i ? 1 : -1;
}
function Ny(t, e, n, r) {
  const i = Rn(e, t);
  if (!n || !r || n === r) return t ?? i.layout;
  const o = zi(i, n), s = zi(i, r);
  if (!o || o !== s || o === "locked") return t ?? i.layout;
  const a = si(i, n), l = a.indexOf(n), c = a.indexOf(r);
  if (l < 0 || c < 0 || l === c) return t ?? i.layout;
  const u = [...a];
  u.splice(l, 1), u.splice(c, 0, n);
  const d = new Set(i.lockedKeys), f = new Set(i.frozenKeys);
  let h = 0;
  const m = Vi(i).map((v) => (o === "frozen" ? f.has(v) : !d.has(v) && !f.has(v)) ? u[h++] : v), g = new Set(i.visibleKeys), y = m.filter((v) => g.has(v));
  return qi(e, m, y, i.frozenKeys, t == null ? void 0 : t.widths);
}
function Zb(t, e, n, r) {
  const i = Rn(e, t), o = i.ordered.find((c) => c.spec.key === n);
  if (!o || o.spec.locked) return t ?? i.layout;
  const s = si(i, n), a = s.indexOf(n), l = a + r;
  return a < 0 || l < 0 || l >= s.length ? t ?? i.layout : Ny(t, e, n, s[l]);
}
function ex(t, e, n, r) {
  const i = Rn(e, t), o = i.ordered.find((l) => l.spec.key === n);
  if (!o || !o.spec.identity || o.spec.locked || !o.visible || o.frozen === r) return t ?? i.layout;
  const s = new Set(i.frozenKeys);
  r ? s.add(n) : s.delete(n);
  const a = Vi(i);
  return qi(e, a, i.visibleKeys, [...s], t == null ? void 0 : t.widths);
}
function tx(t, e) {
  const n = Rn(e, t), r = da(e).map((s) => s.key), i = new Set(n.visibleKeys), o = r.filter((s) => i.has(s));
  return qi(e, r, o, n.frozenKeys, t == null ? void 0 : t.widths);
}
function Cy() {
  return {
    id: mn,
    name: ii,
    builtin: !0,
    layout: { mode: "all", order: [], visible: null, frozen: [] }
  };
}
function My(t) {
  return [Cy(), ...t.presets.map((e) => ({ ...e, layout: zo(e.layout) }))];
}
function Ty(t) {
  return My({ presets: [...t] });
}
let ml = 0;
function Ey(t) {
  const e = new Set(t.presets.map((r) => r.id));
  let n;
  do
    ml += 1, n = `preset-${Date.now().toString(36)}-${ml.toString(36)}`;
  while (e.has(n));
  return n;
}
function Ay(t, e, n = {}) {
  const r = t.trim();
  if (!r) return "Enter a preset name.";
  const i = r.toLowerCase();
  if (i === ii.toLowerCase())
    return `“${ii}” is reserved for the built-in view.`;
  if (!n.allowExistingUpdate) {
    const o = e.find((s) => s.id !== n.excludeId && s.name.trim().toLowerCase() === i);
    if (o) return `A preset named “${o.name}” already exists.`;
  }
  return null;
}
function nx(t, e, n, r) {
  const i = e.trim();
  if (!i || i.toLowerCase() === ii.toLowerCase())
    return { store: t, preset: null };
  const o = i.toLowerCase(), s = t.presets.find((u) => u.name.trim().toLowerCase() === o), l = {
    id: (s == null ? void 0 : s.id) ?? (r && r !== mn && !t.presets.some((u) => u.id === r) ? r : Ey(t)),
    name: i,
    layout: zo(n)
  }, c = s ? t.presets.map((u) => u.id === s.id ? l : u) : [...t.presets, l];
  return { store: { ...t, presets: c }, preset: l };
}
function rx(t, e, n) {
  const r = n.trim();
  if (!r || e === mn || r.toLowerCase() === ii.toLowerCase()) return t;
  const i = t.presets.find((s) => s.id === e);
  if (!i) return t;
  const o = r.toLowerCase();
  return t.presets.some((s) => s.id !== e && s.name.trim().toLowerCase() === o) || i.name === r ? t : { ...t, presets: t.presets.map((s) => s.id === e ? { ...s, name: r } : s) };
}
function ix(t, e) {
  return e === mn || !t.presets.some((n) => n.id === e) ? t : {
    ...t,
    presets: t.presets.filter((n) => n.id !== e),
    activePresetId: t.activePresetId === e ? null : t.activePresetId
  };
}
function ox(t, e, n) {
  if (e === mn) {
    const o = xy(t.layout, n);
    return { ...t, layout: gl(o), activePresetId: mn };
  }
  const r = t.presets.find((o) => o.id === e);
  if (!r) return t;
  const i = Rn(n, r.layout).layout;
  return { ...t, layout: gl(i), activePresetId: e };
}
function gl(t) {
  const { widths: e, ...n } = t;
  return n;
}
function Iy(t) {
  if (!t || t.builtin) return;
  const e = oi(t.layout.widths);
  return e ? { ...e } : void 0;
}
function $y(t, e) {
  if (!t && !e) return !0;
  if (!t || !e) return !1;
  const n = Object.keys(t), r = Object.keys(e);
  if (n.length !== r.length) return !1;
  for (const i of n) if (t[i] !== e[i]) return !1;
  return !0;
}
function yl(t) {
  return JSON.stringify({
    mode: t.mode,
    order: t.mode === "all" ? [] : t.order,
    visible: t.mode === "all" ? null : t.visible,
    frozen: t.frozen
  });
}
function sx(t, e, n, r) {
  const i = t.layout;
  if (i.mode === "all") return mn;
  const o = yl(i), s = oi(r);
  for (const a of e) {
    if (a.builtin || a.id === mn) continue;
    const l = Rn(n, a.layout).layout;
    if (l.mode === "custom" && yl(l) === o && $y(Iy(a), s))
      return a.id;
  }
  return null;
}
function Ry(t, e) {
  const n = e.trim().toLowerCase();
  return n ? t.filter((r) => `${r.label} ${r.group ?? ""} ${r.key} ${r.description ?? ""}`.toLowerCase().includes(n)) : [...t];
}
function ax(t) {
  var r;
  const e = [], n = /* @__PURE__ */ new Map();
  for (const i of t) {
    const o = ((r = i.group) == null ? void 0 : r.trim()) || "Columns";
    let s = n.get(o);
    s || (s = { group: o, columns: [] }, n.set(o, s), e.push(s)), s.columns.push(i);
  }
  return e;
}
const Is = () => ({
  version: ua,
  layout: null,
  activePresetId: null,
  presets: []
});
function lx() {
  return Is();
}
function vl(t) {
  if (!t || typeof t != "object" || Array.isArray(t)) return null;
  const e = t, n = e.mode === "all" || e.mode === "custom" ? e.mode : null;
  if (!n) return null;
  const r = (l) => Array.isArray(l) ? l.filter((c) => typeof c == "string" && c.length > 0) : [], i = n === "all" ? [] : r(e.order), o = n === "all" ? null : r(e.visible), s = r(e.frozen), a = oi(e.widths);
  return n === "custom" && !Array.isArray(e.visible) ? null : {
    mode: n,
    order: i,
    visible: o,
    frozen: s,
    ...a ? { widths: a } : {}
  };
}
function cx(t) {
  let e = t;
  if (typeof t == "string")
    try {
      e = JSON.parse(t);
    } catch {
      return Is();
    }
  if (!e || typeof e != "object" || Array.isArray(e)) return Is();
  const n = e, r = vl(n.layout), i = [], o = /* @__PURE__ */ new Set([mn]);
  if (Array.isArray(n.presets))
    for (const l of n.presets) {
      if (!l || typeof l != "object") continue;
      const c = l;
      if (typeof c.id != "string" || !c.id || o.has(c.id) || typeof c.name != "string" || !c.name.trim() || c.name.trim().toLowerCase() === ii.toLowerCase()) continue;
      const u = vl(c.layout);
      u && (o.add(c.id), i.push({ id: c.id, name: c.name.trim(), layout: u }));
    }
  const s = n.activePresetId, a = typeof s == "string" && (s === mn || i.some((l) => l.id === s)) ? s : null;
  return { version: ua, layout: r, activePresetId: a, presets: i };
}
function ux(t) {
  const e = {
    version: ua,
    layout: t.layout ? zo(t.layout) : null,
    activePresetId: t.activePresetId ?? null,
    presets: t.presets.map((n) => ({ id: n.id, name: n.name, layout: zo(n.layout) }))
  };
  return JSON.stringify(e);
}
function dx(t) {
  var o, s;
  const e = (a) => encodeURIComponent(a || ""), n = e(((o = t.userId) == null ? void 0 : o.trim()) || "local"), r = e(((s = t.projectId) == null ? void 0 : s.trim()) || "none"), i = e(t.gridKey.trim());
  return `${vy}:${n}:${r}:${i}`;
}
function fx(t, e, n) {
  if (!t || e.length === 0 || n.length === 0) return;
  const r = Math.max(0, Math.min(e.length - 1, Math.trunc(t[0]))), i = Math.max(0, Math.min(e.length - 1, Math.trunc(t[1]))), o = Math.min(r, i), s = Math.max(r, i), a = new Set(e.slice(o, s + 1)), l = [];
  if (n.forEach((d, f) => {
    a.has(d) && l.push(f);
  }), l.length === 0) return;
  const c = l[0], u = l[l.length - 1];
  if (u - c + 1 === l.length) {
    for (let d = c; d <= u; d++)
      if (!a.has(n[d])) return;
    return [c, u];
  }
}
function hx(t) {
  return (t == null ? void 0 : t.selectable) !== !1;
}
function px(t, e) {
  return { ...t, selectable: e };
}
function Dy({
  model: t,
  query: e,
  onQueryChange: n
}) {
  const { resolved: r, moveColumn: i, reorderColumn: o } = t, s = C(null), a = _e(() => new Set(r.lockedKeys), [r.lockedKeys]), l = _e(() => new Set(r.frozenKeys), [r.frozenKeys]), c = r.visibleKeys.length, u = r.hiddenCount, d = _e(() => wy(r), [r]), f = _e(() => {
    if (!e.trim()) return d;
    const S = new Set(
      Ry(r.ordered.map((E) => E.spec), e).map((E) => E.key)
    );
    return d.map((E) => ({ ...E, columns: E.columns.filter((I) => S.has(I.spec.key)) })).filter((E) => E.columns.length > 0);
  }, [d, r.ordered, e]), h = ee((T, S) => {
    if (a.has(T)) return !1;
    const E = si(r, T), I = E.indexOf(T), P = I + S;
    return I >= 0 && P >= 0 && P < E.length;
  }, [a, r]), m = C(/* @__PURE__ */ new Map()), g = C(/* @__PURE__ */ new Map()), y = ee((T) => m.current.get(T) ?? null, []), [v, x] = oe(null), w = ee((T, S) => {
    if (o) {
      o(T, S);
      return;
    }
    const E = ky(r, T, S);
    E < 0 || x({ key: T, targetIndex: E, lastLayout: null, lastIndex: null });
  }, [o, r]);
  le(() => {
    if (!v || v.lastLayout === r.layout) return;
    const S = si(r, v.key).indexOf(v.key);
    if (S < 0) {
      x(null);
      return;
    }
    if (v.lastIndex !== null && S === v.lastIndex) {
      x(null);
      return;
    }
    const E = Sy(r, v.key, v.targetIndex);
    if (E === 0) {
      x(null);
      return;
    }
    x({ ...v, lastLayout: r.layout, lastIndex: S }), i(v.key, E);
  }, [v, r, i]);
  const [k, N] = oe(null);
  le(() => {
    if (!k) return;
    const T = g.current.get(k);
    if (!T) {
      N(null);
      return;
    }
    T.focus({ preventScroll: !0 }), N(null);
  }, [k, r.visibleKeys]);
  const M = _e(() => f.flatMap(
    (T) => T.columns.map((S) => ({
      key: S.spec.key,
      zone: T.zone,
      draggable: !a.has(S.spec.key)
    }))
  ), [f, a]), D = ty({
    rows: M,
    rowElement: y,
    onReorder: w
  });
  return /* @__PURE__ */ A("div", { className: "space-y-3", "data-glide-column-panel": !0, children: [
    /* @__PURE__ */ A("div", { className: "flex flex-wrap items-center gap-2", children: [
      /* @__PURE__ */ A("div", { className: "relative min-w-[180px] flex-1", children: [
        /* @__PURE__ */ p(Mi, { className: "pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[color:var(--ui-text-faint)]", "aria-hidden": !0 }),
        /* @__PURE__ */ p(
          "input",
          {
            ref: s,
            type: "text",
            inputMode: "search",
            value: e,
            onChange: (T) => n(T.target.value),
            placeholder: "Search columns, groups…",
            "aria-label": "Search columns",
            className: `w-full pl-8 pr-8 ${Xn("sm")}`,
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
              var T;
              n(""), (T = s.current) == null || T.focus();
            },
            className: "absolute right-2 top-1/2 -translate-y-1/2 rounded p-0.5 text-[color:var(--ui-text-faint)] hover:text-[color:var(--ui-text-strong)] cursor-pointer",
            children: /* @__PURE__ */ p(Rr, { className: "w-3.5 h-3.5", "aria-hidden": !0 })
          }
        )
      ] }),
      /* @__PURE__ */ A("div", { className: "flex flex-wrap items-center gap-1", "data-glide-reset-actions": !0, children: [
        /* @__PURE__ */ p(
          Wt,
          {
            variant: "subtle",
            size: "minimal",
            onClick: () => t.showAll(),
            disabled: u === 0 && r.layout.mode === "all",
            icon: /* @__PURE__ */ p(yo, { className: "w-3.5 h-3.5 shrink-0", "aria-hidden": !0 }),
            children: "Show all columns"
          }
        ),
        /* @__PURE__ */ p(
          Wt,
          {
            variant: "subtle",
            size: "minimal",
            onClick: () => t.resetOrder(),
            icon: /* @__PURE__ */ p(Zr, { className: "w-3.5 h-3.5 shrink-0", "aria-hidden": !0 }),
            children: "Reset order"
          }
        ),
        t.canResetWidths && /* @__PURE__ */ p(
          Wt,
          {
            variant: "subtle",
            size: "minimal",
            onClick: () => t.resetWidths(),
            icon: /* @__PURE__ */ p(Zr, { className: "w-3.5 h-3.5 shrink-0", "aria-hidden": !0 }),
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
        children: f.length === 0 ? /* @__PURE__ */ p("p", { className: "px-3 py-6 text-center text-xs text-[color:var(--ui-text-muted)]", "data-glide-column-search-empty": !0, children: e.trim() ? `No columns match “${e.trim()}”.` : "No columns." }) : f.map((T) => /* @__PURE__ */ A(Et.Fragment, { children: [
          /* @__PURE__ */ p(
            "div",
            {
              "data-glide-zone": T.zone,
              className: "bg-[var(--ui-card-band)] px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-[color:var(--ui-text-faint)]",
              children: T.label
            }
          ),
          T.columns.map((S) => {
            const E = S.spec.key, I = S.spec.label, P = S.visible, V = a.has(E), q = l.has(E), J = P && c <= 1, G = D.draggingKey === E;
            return /* @__PURE__ */ A(
              "div",
              {
                ref: (Q) => {
                  Q ? m.current.set(E, Q) : m.current.delete(E);
                },
                "data-glide-order-row": E,
                "data-glide-column-row": E,
                "data-column-zone": T.zone,
                "data-column-visible": P ? "true" : "false",
                "data-dragging": G ? "true" : void 0,
                "data-drop-target": D.draggingKey && D.overKey === E ? "true" : void 0,
                style: D.rowStyle(E),
                className: `flex items-center gap-2 px-2.5 py-1.5 text-xs hover:bg-[var(--ui-item-hover-bg)] ${G ? "z-30 opacity-80 shadow-lg bg-[var(--ui-card-bg)]" : P ? "" : "opacity-60"}`,
                children: [
                  V ? /* @__PURE__ */ p("span", { className: "w-6 shrink-0", "aria-hidden": !0 }) : /* @__PURE__ */ p(
                    Qg,
                    {
                      ref: (Q) => {
                        Q ? g.current.set(E, Q) : g.current.delete(E);
                      },
                      label: I,
                      ...D.gripProps(E),
                      onKeyDown: (Q) => {
                        if (Q.key !== "ArrowUp" && Q.key !== "ArrowDown") return;
                        Q.preventDefault(), Q.stopPropagation();
                        const K = Q.key === "ArrowUp" ? -1 : 1;
                        h(E, K) && (i(E, K), N(E));
                      }
                    }
                  ),
                  V ? /* @__PURE__ */ A("span", { className: "flex min-w-0 flex-1 items-center gap-1.5 font-medium text-[color:var(--ui-text-strong)]", children: [
                    /* @__PURE__ */ p("span", { className: "truncate", title: I, children: I }),
                    S.spec.group && /* @__PURE__ */ p("span", { className: "shrink-0 text-[10px] font-normal text-[color:var(--ui-text-faint)]", children: S.spec.group })
                  ] }) : /* @__PURE__ */ p(
                    ec,
                    {
                      variant: "plain",
                      checked: P,
                      disabled: J,
                      onChange: (Q) => t.toggleColumn(E, Q),
                      label: /* @__PURE__ */ A("span", { className: "flex min-w-0 items-center gap-1.5", children: [
                        /* @__PURE__ */ p("span", { className: `truncate ${P ? "text-[color:var(--ui-text-strong)]" : "text-[color:var(--ui-text-muted)]"}`, title: I, children: I }),
                        S.spec.group && /* @__PURE__ */ p("span", { className: "shrink-0 text-[10px] font-normal text-[color:var(--ui-text-faint)]", children: S.spec.group }),
                        !P && /* @__PURE__ */ p("span", { className: "shrink-0 rounded border border-[color:var(--ui-border)] px-1 py-0.5 text-[9px] uppercase tracking-wide text-[color:var(--ui-text-faint)]", children: "Hidden" })
                      ] }),
                      labelClassName: "min-w-0 flex-1 text-left",
                      className: "min-w-0 flex-1"
                    }
                  ),
                  V ? /* @__PURE__ */ A("span", { className: "inline-flex shrink-0 items-center gap-1 text-[10px] text-[color:var(--ui-text-faint)]", children: [
                    /* @__PURE__ */ p(md, { className: "w-3 h-3", "aria-hidden": !0 }),
                    " Pinned"
                  ] }) : S.spec.identity && /* @__PURE__ */ p(
                    Wt,
                    {
                      variant: "subtle",
                      size: "minimal",
                      iconOnly: !0,
                      active: q,
                      disabled: !P,
                      onClick: () => t.setFrozen(E, !q),
                      "aria-label": q ? `Unfreeze ${I}` : `Freeze ${I}`,
                      title: q ? `Unfreeze ${I}` : `Freeze ${I}`,
                      children: q ? /* @__PURE__ */ p(gd, { className: "w-3.5 h-3.5", "aria-hidden": !0 }) : /* @__PURE__ */ p(yd, { className: "w-3.5 h-3.5", "aria-hidden": !0 })
                    }
                  )
                ]
              },
              E
            );
          })
        ] }, T.zone))
      }
    )
  ] });
}
function Du(t) {
  const e = Ty(t.presets), n = t.resolved.layout;
  let r = t.activePresetId ?? null;
  r === mn && n.mode !== "all" && (r = null), r === null && n.mode === "all" && (r = mn);
  const i = r ? e.find((o) => o.id === r) ?? null : null;
  return i ? { presets: e, activeId: i.id, label: i.name } : { presets: e, activeId: null, label: "Custom" };
}
function Py(t, e, n) {
  const r = t.trim(), i = r.toLowerCase(), o = e.find((s) => s.builtin && s.name.trim().toLowerCase() === i);
  return o && o.id !== mn ? `“${o.name}” is reserved for the built-in view.` : Ay(r, e, { excludeId: n });
}
function Ly({ open: t, onClose: e, model: n, theme: r }) {
  const i = Zt(), o = r ?? (i == null ? void 0 : i.mode) ?? "dark", { specs: s, resolved: a, presets: l, activePresetId: c, canResetWidths: u } = n, [d, f] = oe(""), [h, m] = oe(!1), g = C(null), y = C(0), v = _e(
    () => Du(n),
    [n.resolved, n.presets, n.activePresetId]
  ), x = a.hiddenCount, w = a.visibleKeys.length, k = _e(
    () => v.presets.map((P) => ({
      id: P.id,
      name: P.name,
      builtin: !!P.builtin
    })),
    [v.presets]
  );
  le(() => {
    t && (f(""), m(!1), g.current = null);
  }, [t]);
  const N = ee((P) => {
    m(P), P || (g.current = null);
  }, []), M = ee((P) => {
    n.applyPreset(P);
  }, [n]), D = ee(() => {
    y.current += 1;
    const P = `draft-view-${Date.now().toString(36)}-${y.current}`;
    return g.current = P, P;
  }, []), T = ee((P, V) => {
    const q = v.presets.find((Q) => Q.id === P);
    if (q && (q.builtin || q.id === mn))
      return "Built-in views cannot be renamed.";
    const J = P === g.current && !q, G = Py(V, v.presets, J ? null : P);
    if (G) return G;
    J ? (g.current = null, n.savePreset(V.trim())) : n.renamePreset(P, V.trim());
  }, [v.presets, n]), S = ee((P) => {
    const V = v.presets.find((q) => q.id === P);
    !V || V.builtin || P === mn || n.deletePreset(P);
  }, [v.presets, n]), E = /* @__PURE__ */ A(ys, { children: [
    /* @__PURE__ */ p(
      "span",
      {
        className: "mr-auto text-[11px] text-[color:var(--ui-text-muted)]",
        "data-glide-hidden-count": x,
        children: x > 0 ? `${x} hidden · ${w} of ${s.length} columns shown` : `${s.length} column${s.length === 1 ? "" : "s"} shown`
      }
    ),
    /* @__PURE__ */ p(sr, { variant: "hero", onClick: e, children: "Done" })
  ] }), I = /* @__PURE__ */ A(
    Wt,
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
        /* @__PURE__ */ p($n, { className: "w-3 h-3 shrink-0 text-[color:var(--ui-text-faint)]", "aria-hidden": !0 })
      ]
    }
  );
  return /* @__PURE__ */ p(
    To,
    {
      open: t,
      onClose: e,
      title: "Columns",
      icon: /* @__PURE__ */ p(Al, { className: "w-4 h-4" }),
      width: "max-w-[640px]",
      theme: r,
      footer: E,
      children: /* @__PURE__ */ A("div", { className: "p-4 sm:p-5 space-y-3", "data-glide-column-manager": !0, children: [
        /* @__PURE__ */ A("div", { className: "flex flex-wrap items-center gap-2", "data-glide-manager-view": !0, children: [
          /* @__PURE__ */ p("span", { className: "text-xs font-medium text-[color:var(--ui-text-muted)]", children: "View" }),
          /* @__PURE__ */ p(
            Vf,
            {
              open: h,
              onClose: N,
              items: k,
              activeId: v.activeId ?? "",
              onSelect: M,
              onRename: T,
              onDelete: S,
              onCreate: D,
              closeOnSelect: !0,
              theme: o,
              label: "view",
              header: "Column views",
              itemLabel: "view",
              trigger: I
            }
          )
        ] }),
        /* @__PURE__ */ p(
          Dy,
          {
            model: n,
            query: d,
            onQueryChange: f
          }
        )
      ] })
    }
  );
}
function bl() {
  const t = _i(qs());
  return /* @__PURE__ */ p(kt.Separator, { className: t.separator });
}
function mx({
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
  const u = Zt(), d = i ?? ((u == null ? void 0 : u.mode) === "dark" ? "dark" : "light"), f = d === "dark" ? "dark" : "light", [h, m] = oe(!1), [g, y] = oe(!1), v = C(null), { resolved: x, canResetWidths: w } = t, k = x.hiddenCount, N = _e(
    () => Du(t),
    [t.resolved, t.presets, t.activePresetId]
  ), M = N.presets, D = N.activeId, T = k > 0 ? /* @__PURE__ */ p(
    "span",
    {
      "data-glide-hidden-count": !0,
      className: "ml-1 inline-flex min-w-4 items-center justify-center rounded-full bg-[var(--ui-item-active-bg)] px-1 text-[10px] font-semibold tabular-nums text-[color:var(--ui-text-strong)]",
      children: k
    }
  ) : null, S = k > 0 ? `${l} — ${k} hidden` : l, E = ee(() => {
    m(!1), y(!0);
  }, []), I = ee(() => {
    var q;
    const V = (q = v.current) == null ? void 0 : q.querySelector('button, [role="button"]');
    V == null || V.focus(), E();
  }, [E]), P = n ? /* @__PURE__ */ A(
    Wt,
    {
      theme: f,
      variant: "subtle",
      title: S,
      "aria-label": S,
      icon: /* @__PURE__ */ p(yo, { className: "w-3.5 h-3.5 shrink-0" }),
      collapse: k === 0,
      revealOnHover: k === 0,
      ...s ? { "data-presence-anchor": s } : {},
      children: [
        "View",
        T,
        /* @__PURE__ */ p($n, { className: "w-3 h-3 shrink-0 text-[color:var(--ui-text-faint)]" })
      ]
    }
  ) : /* @__PURE__ */ A(
    Wt,
    {
      theme: f,
      variant: "subtle",
      size: "minimal",
      title: S,
      "aria-label": S,
      icon: /* @__PURE__ */ p(yo, { className: "w-3.5 h-3.5 shrink-0" }),
      ...s ? { "data-presence-anchor": s } : {},
      children: [
        "View",
        T,
        /* @__PURE__ */ p($n, { className: "w-3 h-3 shrink-0 text-[color:var(--ui-text-faint)]" })
      ]
    }
  );
  return /* @__PURE__ */ A("span", { ref: v, className: `inline-flex ${a}`, "data-glide-view-menu": r ? "compact" : void 0, "data-testid": c, children: [
    /* @__PURE__ */ A(
      Wi,
      {
        open: h,
        onOpenChange: m,
        width: "w-64",
        theme: d,
        align: o,
        trigger: P,
        children: [
          /* @__PURE__ */ p(
            _r,
            {
              onClick: I,
              icon: /* @__PURE__ */ p(Al, { className: "w-3.5 h-3.5 shrink-0" }),
              trailing: k > 0 ? /* @__PURE__ */ A("span", { "data-glide-hidden-count": !0, className: "text-[10px] tabular-nums text-[color:var(--ui-text-faint)]", children: [
                k,
                " hidden"
              ] }) : void 0,
              children: "Manage columns…"
            }
          ),
          /* @__PURE__ */ p(
            _r,
            {
              onClick: () => {
                t.showAll(), m(!1);
              },
              disabled: k === 0 && x.layout.mode === "all",
              icon: /* @__PURE__ */ p(yo, { className: "w-3.5 h-3.5 shrink-0" }),
              children: "Show all columns"
            }
          ),
          /* @__PURE__ */ p(
            _r,
            {
              onClick: () => {
                t.resetOrder(), w && t.resetWidths(), m(!1);
              },
              icon: /* @__PURE__ */ p(Zr, { className: "w-3.5 h-3.5 shrink-0" }),
              children: w ? "Reset order & widths" : "Reset order"
            }
          ),
          /* @__PURE__ */ p(bl, {}),
          /* @__PURE__ */ p(uc, { id: "glide-column-views", label: "Column views", width: "w-64", children: M.map((V) => {
            const q = D === V.id;
            return /* @__PURE__ */ p(
              _r,
              {
                selected: q,
                onClick: () => {
                  t.applyPreset(V.id), m(!1);
                },
                trailing: q ? /* @__PURE__ */ p(fr, { className: "w-3.5 h-3.5 shrink-0" }) : void 0,
                children: V.name
              },
              V.id
            );
          }) }),
          e ? /* @__PURE__ */ A(At, { children: [
            /* @__PURE__ */ p(bl, {}),
            e
          ] }) : null
        ]
      }
    ),
    /* @__PURE__ */ p(
      Ly,
      {
        open: g,
        onClose: () => y(!1),
        model: t,
        theme: f
      }
    )
  ] });
}
const gx = ({
  expanded: t,
  controlsId: e,
  label: n,
  onToggle: r,
  testId: i,
  id: o,
  buttonRef: s,
  className: a = ""
}) => {
  const { box: l, icon: c } = ui();
  return /* @__PURE__ */ p(
    "button",
    {
      ref: s,
      id: o,
      type: "button",
      "aria-expanded": t,
      "aria-controls": t ? e : void 0,
      "aria-label": `${t ? "Collapse" : "Expand"} ${n}`,
      "data-row-disclosure": "",
      "data-testid": i,
      onClick: (u) => {
        u.stopPropagation(), r();
      },
      style: { width: l, height: l },
      className: `pointer-events-auto inline-flex shrink-0 items-center justify-center rounded text-[color:var(--ui-text-muted)] transition-colors hover:bg-[var(--ui-card-hover)] hover:text-[color:var(--ui-text-strong)] active:bg-[var(--ui-card-hover)] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[color:var(--ui-accent-solid)] ${a}`,
      children: t ? /* @__PURE__ */ p($n, { width: c, height: c, "aria-hidden": "true" }) : /* @__PURE__ */ p(Ti, { width: c, height: c, "aria-hidden": "true" })
    }
  );
}, zy = ["validation", "override", "link", "note"], Oy = ["error", "warning", "info"], Fy = 26, By = 8, Ky = {
  validation: "error",
  override: "warning",
  link: "info",
  note: "info"
}, xl = { error: 3, warning: 2, info: 1 }, wl = { validation: 4, override: 3, link: 2, note: 1 };
function Hy(t) {
  return t.severity && Oy.includes(t.severity) ? t.severity : Ky[t.kind] ?? "info";
}
function Pu(t) {
  if (t == null || !Number.isFinite(t)) return 1;
  const e = Math.floor(t);
  return e <= 0 ? 0 : e;
}
function _y(t) {
  const e = [], n = /* @__PURE__ */ new Map();
  for (const h of t ?? []) {
    if (!h) continue;
    const m = String(h.label ?? "").trim(), g = Pu(h.count);
    if (!m || g <= 0) continue;
    const y = zy.includes(h.kind) ? h.kind : "note", v = Hy({ kind: y, severity: h.severity }), x = h.detail == null ? void 0 : String(h.detail).trim() || void 0, w = `${y}\0${v}\0${m}\0${x ?? ""}`, k = n.get(w);
    if (k !== void 0) {
      e[k] = { ...e[k], count: e[k].count + g };
      continue;
    }
    n.set(w, e.length), e.push({ kind: y, severity: v, label: m, count: g, ...x ? { detail: x } : {} });
  }
  e.sort((h, m) => xl[m.severity] - xl[h.severity] || wl[m.kind] - wl[h.kind] || h.label.localeCompare(m.label));
  let r = 0, i = 0, o = 0, s = 0;
  for (const h of e)
    s += h.count, h.severity === "error" ? r += h.count : h.severity === "warning" ? i += h.count : o += h.count;
  const a = e[0] ?? null, l = [];
  r > 0 && l.push(`${r} ${r === 1 ? "error" : "errors"}`), i > 0 && l.push(`${i} ${i === 1 ? "warning" : "warnings"}`), o > 0 && l.push(`${o} ${o === 1 ? "note" : "notes"}`);
  const c = e.map((h) => {
    const m = h.count > 1 ? ` (×${h.count})` : "", g = h.detail ? ` — ${h.detail}` : "";
    return `${h.label}${m}${g}`;
  }).join("; "), u = l.length > 0 ? `${l.join(", ")}${c ? ` · ${c}` : ""}` : "", d = a ? `${a.label}${a.count > 1 ? ` ×${a.count}` : ""}` : "", f = e.length > 1 ? ` +${e.length - 1} more` : "";
  return {
    items: e,
    primary: a,
    errorCount: r,
    warningCount: i,
    infoCount: o,
    totalCount: s,
    hasErrors: r > 0,
    text: u,
    shortText: `${d}${f}`.trim()
  };
}
function jy(t) {
  const e = Pu(t);
  return e > 9 ? "9+" : String(e);
}
function Wy(t, e = "light") {
  return t === "error" ? e === "dark" ? "#fca5a5" : "#b91c1c" : t === "warning" ? e === "dark" ? "#fbbf24" : "#b45309" : e === "dark" ? "#93c5fd" : "#1d4ed8";
}
function qy(t, e = Fy) {
  const n = Math.max(0, t.width), r = Math.max(0, t.height), i = Math.min(n, Math.max(0, e)), o = Math.min(By, Math.max(0, r * 0.35)), s = Math.max(0, r - o), a = Math.max(8, Math.min(12, s - 4)), c = i >= a + 11 ? n - i + 2 : n - i + Math.max(0, (i - a) / 2), u = Math.max(0, (s - a) / 2);
  return {
    laneX: n - i,
    laneWidth: i,
    markerX: c,
    markerY: u,
    markerSize: a,
    bottomGuard: o
  };
}
function kl(t, e, n, r, i, o) {
  const s = Math.min(o, r / 2, i / 2);
  t.beginPath(), t.moveTo(e + s, n), t.lineTo(e + r - s, n), t.quadraticCurveTo(e + r, n, e + r, n + s), t.lineTo(e + r, n + i - s), t.quadraticCurveTo(e + r, n + i, e + r - s, n + i), t.lineTo(e + s, n + i), t.quadraticCurveTo(e, n + i, e, n + i - s), t.lineTo(e, n + s), t.quadraticCurveTo(e, n, e + s, n), t.closePath();
}
function yx(t, e, n, r = "light") {
  const i = n.primary;
  if (!i) return;
  const { rect: o, theme: s } = e, a = qy(o);
  if (a.laneWidth < 12) return;
  const l = Wy(i.severity, r), c = o.x + a.laneX, u = o.x + a.markerX, d = o.y + a.markerY, f = a.markerSize, h = !!e.highlighted || (e.hoverAmount ?? 0) > 0.05;
  t.save(), t.globalAlpha = 1, h && (t.fillStyle = l, t.globalAlpha = 0.13, kl(t, c + 1, o.y + 2, a.laneWidth - 2, o.height - a.bottomGuard - 4, 4), t.fill(), t.globalAlpha = 1), t.strokeStyle = l, t.fillStyle = l, t.lineWidth = 1.25, t.lineCap = "round", t.lineJoin = "round";
  const m = u + f / 2, g = d + f / 2, y = f * 0.42;
  if (i.kind === "validation" ? (i.severity === "error" ? (t.beginPath(), t.arc(m, g, y, 0, Math.PI * 2), t.stroke()) : (t.beginPath(), t.moveTo(m, g - y), t.lineTo(m + y, g + y * 0.86), t.lineTo(m - y, g + y * 0.86), t.closePath(), t.stroke()), t.beginPath(), t.moveTo(m, g - y * 0.46), t.lineTo(m, g + y * 0.12), t.stroke(), t.beginPath(), t.arc(m, g + y * 0.52, 0.75, 0, Math.PI * 2), t.fill()) : i.kind === "override" ? (t.beginPath(), t.moveTo(m, g - y), t.lineTo(m + y, g), t.lineTo(m, g + y), t.lineTo(m - y, g), t.closePath(), t.stroke(), t.beginPath(), t.arc(m, g, 1.25, 0, Math.PI * 2), t.fill()) : i.kind === "link" ? (t.beginPath(), t.arc(m - y * 0.38, g, y * 0.56, 0, Math.PI * 2), t.stroke(), t.beginPath(), t.arc(m + y * 0.38, g, y * 0.56, 0, Math.PI * 2), t.stroke()) : (t.beginPath(), kl(t, m - y, g - y * 0.86, y * 2, y * 1.72, 2), t.stroke(), t.beginPath(), t.moveTo(m - y * 0.48, g - y * 0.34), t.lineTo(m + y * 0.48, g - y * 0.34), t.moveTo(m - y * 0.48, g + y * 0.16), t.lineTo(m + y * 0.22, g + y * 0.16), t.stroke()), i.count > 1) {
    const v = jy(i.count);
    t.font = `600 9px ${s.fontFamily}`, t.textAlign = "left", t.textBaseline = "middle", t.fillText(v, u + a.markerSize + 1, g + 0.5);
  }
  t.restore();
}
const Vy = {
  light: "rgba(24, 24, 27, 0.03)",
  dark: "rgba(0, 0, 0, 0.22)"
};
function vx(t, e) {
  return t !== void 0 ? t ?? null : e ?? null;
}
function bx(t) {
  return !(!t.focusMode || t.focusRow == null || t.row === t.focusRow || t.highlighted || t.priority);
}
function xx(t = "light") {
  return Vy[t];
}
const Yy = {
  validation: "Validation",
  override: "Override",
  link: "Link",
  note: "Note"
};
function Uy(t) {
  return t === "error" ? "text-[color:var(--ui-danger-text)]" : t === "warning" ? "text-[color:var(--ui-warning-text,var(--ui-text-strong))]" : "text-[color:var(--ui-text-muted)]";
}
function Gy({
  kind: t,
  severity: e,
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
  return t === "validation" ? /* @__PURE__ */ A("svg", { ...r, children: [
    e === "error" ? /* @__PURE__ */ p("circle", { cx: "12", cy: "12", r: "8.5" }) : /* @__PURE__ */ p("path", { d: "M12 4 20.5 19H3.5Z" }),
    /* @__PURE__ */ p("path", { d: "M12 8.2v4.4" }),
    /* @__PURE__ */ p("path", { d: "M12 15.7h.01" })
  ] }) : t === "override" ? /* @__PURE__ */ A("svg", { ...r, children: [
    /* @__PURE__ */ p("path", { d: "M12 3.5 20.5 12 12 20.5 3.5 12Z" }),
    /* @__PURE__ */ p("path", { d: "M12 12h.01" })
  ] }) : t === "link" ? /* @__PURE__ */ A("svg", { ...r, children: [
    /* @__PURE__ */ p("circle", { cx: "9", cy: "12", r: "4.2" }),
    /* @__PURE__ */ p("circle", { cx: "15", cy: "12", r: "4.2" })
  ] }) : /* @__PURE__ */ A("svg", { ...r, children: [
    /* @__PURE__ */ p("rect", { x: "4", y: "5", width: "16", height: "12", rx: "2" }),
    /* @__PURE__ */ p("path", { d: "M7.5 9h9M7.5 12.5h6" })
  ] });
}
function wx({
  annotations: t,
  summary: e,
  compact: n = !1,
  className: r = "",
  testId: i
}) {
  const o = _e(() => e ?? _y(t), [e, t]);
  return o.items.length === 0 ? null : /* @__PURE__ */ p(
    "ul",
    {
      "data-glide-annotation-summary": "",
      "data-testid": i,
      "aria-label": o.text,
      className: `flex min-w-0 flex-col ${n ? "gap-1" : "gap-1.5"} ${r}`,
      children: o.items.map((s, a) => /* @__PURE__ */ A(
        "li",
        {
          "data-annotation-kind": s.kind,
          "data-annotation-severity": s.severity,
          className: "flex min-w-0 items-start gap-1.5",
          children: [
            /* @__PURE__ */ p("span", { className: `mt-[1px] shrink-0 ${Uy(s.severity)}`, children: /* @__PURE__ */ p(Gy, { kind: s.kind, severity: s.severity, size: n ? 13 : 14 }) }),
            /* @__PURE__ */ A("span", { className: "min-w-0 flex-1", children: [
              /* @__PURE__ */ A("span", { className: `flex flex-wrap items-baseline gap-x-1.5 gap-y-0 ${n ? "text-[11px]" : "text-xs"}`, children: [
                /* @__PURE__ */ p("span", { className: "shrink-0 text-[10px] font-medium uppercase tracking-wide text-[color:var(--ui-text-faint)]", children: Yy[s.kind] ?? s.kind }),
                /* @__PURE__ */ p("span", { className: "min-w-0 break-words font-medium leading-snug text-[color:var(--ui-text-strong)]", children: s.label }),
                s.count > 1 && /* @__PURE__ */ A(
                  "span",
                  {
                    "data-annotation-count": s.count,
                    className: "shrink-0 rounded bg-[var(--ui-card-bg)] px-1 text-[10px] font-semibold tabular-nums text-[color:var(--ui-text-muted)]",
                    children: [
                      "×",
                      s.count
                    ]
                  }
                )
              ] }),
              s.detail && /* @__PURE__ */ p("span", { className: "mt-0.5 block break-words text-[11px] leading-4 text-[color:var(--ui-text-muted)]", children: s.detail })
            ] })
          ]
        },
        `${s.kind}:${s.severity}:${s.label}:${a}`
      ))
    }
  );
}
function kx({
  open: t,
  anchorRect: e,
  anchorRef: n,
  label: r,
  interactive: i = !1,
  onClose: o,
  children: s,
  dataAttr: a = "data-glide-peek",
  panelRef: l,
  role: c,
  testId: u,
  mode: d
}) {
  const [f, h] = oe(null), m = C(null), g = l ?? m, y = C(null), v = li(), w = hr() ?? (v == null ? void 0 : v.body) ?? null, k = Zt(), N = e ? `${e.left},${e.top},${e.width},${e.height}` : "", M = _e(
    () => ({ current: e }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [N]
  );
  M.current = e, le(() => {
    t || h(null);
  }, [t]), Ko({
    anchorRef: n,
    panelRef: g,
    open: t,
    anchorRectRef: M,
    gap: 6,
    maxHeight: 320,
    minHeight: 40,
    onPosition: h
  });
  const D = di({
    visible: t,
    anchor: () => e,
    ref: g,
    cloneOnUnmount: !1
  });
  if (le(() => {
    if (!t || !i) return;
    const E = requestAnimationFrame(() => {
      var I;
      return (I = y.current) == null ? void 0 : I.focus();
    });
    return () => cancelAnimationFrame(E);
  }, [t, i]), !t || !e || !w) return null;
  const T = c ?? (i ? "region" : "tooltip"), S = Math.min(360, Math.max(180, e.width));
  return ai(
    /* @__PURE__ */ A(
      "div",
      {
        ref: D,
        "data-mode": d ?? (k == null ? void 0 : k.mode),
        "data-accent": k == null ? void 0 : k.accent,
        "data-surface": k == null ? void 0 : k.surface,
        "data-context": k == null ? void 0 : k.context,
        "data-testid": u,
        [a]: "",
        role: T,
        "aria-label": r,
        style: {
          position: "fixed",
          top: (f == null ? void 0 : f.top) ?? 0,
          left: Math.max(8, (f == null ? void 0 : f.left) ?? 8),
          width: "max-content",
          minWidth: Math.min(S, 320),
          maxWidth: "min(360px, calc(100vw - 16px))",
          maxHeight: (f == null ? void 0 : f.maxH) ?? 320,
          zIndex: 10001,
          pointerEvents: i ? "auto" : "none",
          visibility: f != null && f.ready ? "visible" : "hidden"
        },
        className: "click-outside-ignore flex flex-col overflow-hidden rounded-lg border border-[color:var(--ui-border)] bg-[var(--ui-panel-bg)] text-[color:var(--ui-text)] shadow-2xl",
        onPointerDown: (E) => E.stopPropagation(),
        onMouseDown: (E) => {
          i && E.preventDefault(), E.stopPropagation();
        },
        onClick: (E) => E.stopPropagation(),
        children: [
          i && /* @__PURE__ */ A("div", { className: "flex shrink-0 items-center justify-between gap-2 border-b border-[color:var(--ui-border)] px-2.5 py-1.5", children: [
            /* @__PURE__ */ p("span", { className: "min-w-0 truncate text-[11px] font-semibold text-[color:var(--ui-text-strong)]", children: r }),
            /* @__PURE__ */ p(
              "button",
              {
                ref: y,
                type: "button",
                "aria-label": "Close preview",
                "data-glide-peek-close": "",
                onClick: () => o == null ? void 0 : o(),
                className: "inline-flex h-6 w-6 shrink-0 items-center justify-center rounded text-[color:var(--ui-text-muted)] transition-colors hover:bg-[var(--ui-card-hover)] hover:text-[color:var(--ui-text-strong)] active:bg-[var(--ui-card-hover)] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[color:var(--ui-accent-solid)]",
                children: /* @__PURE__ */ p("svg", { width: "13", height: "13", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", "aria-hidden": "true", children: /* @__PURE__ */ p("path", { d: "M6 6l12 12M18 6 6 18" }) })
              }
            )
          ] }),
          /* @__PURE__ */ p("div", { className: "scrollbar-custom min-h-0 flex-1 overflow-y-auto px-2.5 py-2", children: s })
        ]
      }
    ),
    w
  );
}
function Oi(t) {
  return `${t.rowKey}\0${t.colKey}`;
}
function $s(t) {
  const e = /* @__PURE__ */ new Map(), n = [...t.rowKeys], r = t.columns.map((a) => ({ ...a })), i = t.locked, o = new Set(n), s = new Map(r.map((a) => [a.key, a]));
  return {
    revision: t.revision,
    rowKeys: n,
    columns: r,
    ...i !== void 0 ? { locked: i } : {},
    readValue(a, l) {
      const c = Oi({ rowKey: a, colKey: l });
      if (e.has(c)) return e.get(c);
      const u = o.has(a) && s.has(l) ? t.readValue(a, l) : void 0;
      return e.set(c, u), u;
    }
  };
}
function Kr(t) {
  const e = /* @__PURE__ */ new Map();
  for (const n of t) {
    const r = Oi(n);
    e.has(r) && e.delete(r), e.set(r, n);
  }
  return [...e.values()];
}
function Lu(t, e) {
  const n = (c, u, d) => ({
    rowKey: c.rowKey,
    colKey: c.colKey,
    rawValue: u,
    provenance: d
  });
  if (t.kind === "edit")
    return [n(t, t.rawValue, "edit")];
  if (t.kind === "clear")
    return Kr(t.cells.map((c) => n(c, "", "clear")));
  if (t.kind === "cut")
    return Kr(t.cells.map((c) => n(c, "", "cut")));
  if (t.kind === "fill")
    return Kr(t.cells.map((c) => n(c, t.rawValue, "fill")));
  if (t.kind === "relative")
    return Kr(t.entries.map((c) => n(c, c.rawValue, "relative")));
  if (t.values.length === 0) return [];
  const r = e.rowKeys.indexOf(t.start.rowKey), i = e.columns.findIndex((c) => c.key === t.start.colKey);
  if (r < 0 || i < 0) return [];
  const o = Math.max(...t.values.map((c) => c.length)), s = t.rows !== void 0 ? Math.max(0, Math.trunc(t.rows)) : t.values.length, a = t.cols !== void 0 ? Math.max(0, Math.trunc(t.cols)) : o;
  if (s === 0 || a === 0) return [];
  const l = [];
  for (let c = 0; c < s; c++) {
    const u = r + c;
    if (u >= e.rowKeys.length) continue;
    const d = t.values[c % t.values.length] ?? [], f = d.length || 1;
    for (let h = 0; h < a; h++) {
      const m = i + h, g = e.columns[m];
      g && l.push({
        rowKey: e.rowKeys[u],
        colKey: g.key,
        rawValue: d[h % f] ?? "",
        provenance: "paste"
      });
    }
  }
  return Kr(l);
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
function zu(t, e, n, r, i = (o) => e.readValue(o.rowKey, o.colKey)) {
  const o = new Set(e.rowKeys), s = new Map(e.columns.map((f) => [f.key, f])), a = { kind: r, revision: e.revision, drafts: [], batchError: null, diagnostics: [] }, l = Kr(t);
  for (const f of l) {
    const h = Oi(f), m = i(f), g = s.get(f.colKey), y = {
      rowKey: f.rowKey,
      colKey: f.colKey,
      key: h,
      rawValue: f.rawValue,
      provenance: f.provenance,
      baseline: m,
      status: "valid"
    };
    if (!o.has(f.rowKey) || !g) {
      const w = "Cell is no longer present.";
      a.drafts.push({
        target: { ...y, status: "invalid", code: "missing-target", message: w }
      }), a.diagnostics.push({ rowKey: f.rowKey, colKey: f.colKey, code: "missing-target", message: w, rawValue: f.rawValue });
      continue;
    }
    if (e.locked) {
      a.drafts.push({
        target: { ...y, status: "protected", code: "version-locked", message: "This version is locked." }
      });
      continue;
    }
    if (g.editable === !1) {
      a.drafts.push({
        target: { ...y, status: "protected", code: "column-readonly", message: "This column is protected." }
      });
      continue;
    }
    if (n.canEdit) {
      let w;
      try {
        w = n.canEdit(f, e);
      } catch {
        w = !1;
      }
      if (!(typeof w == "boolean" ? w : w.allowed)) {
        const N = typeof w == "boolean" ? "protected" : w.code ?? "protected", M = typeof w == "boolean" ? "This cell is protected." : w.message ?? "This cell is protected.";
        a.drafts.push({ target: { ...y, status: "protected", code: N, message: M } });
        continue;
      }
    }
    const v = {
      rowKey: f.rowKey,
      colKey: f.colKey,
      rawValue: f.rawValue,
      provenance: f.provenance,
      baseline: m,
      snapshot: e
    }, x = n.parse ? n.parse(f.rawValue, v) : { ok: !0, value: f.rawValue };
    if (!x.ok) {
      const w = x.code ?? "invalid-value";
      a.drafts.push({
        target: { ...y, status: "invalid", code: w, message: x.error }
      }), a.diagnostics.push({ rowKey: f.rowKey, colKey: f.colKey, code: w, message: x.error, rawValue: f.rawValue });
      continue;
    }
    a.drafts.push({
      target: { ...y, status: "valid", value: x.value },
      parsedEntry: { ...v, value: x.value }
    });
  }
  const c = a.drafts.flatMap((f) => f.parsedEntry ? [f.parsedEntry] : []);
  if (n.validateBatch && c.length > 0) {
    let f;
    try {
      f = n.validateBatch(c, { snapshot: e, kind: r });
    } catch (h) {
      f = { ok: !1, message: h instanceof Error ? h.message : String(h) };
    }
    if (f && !f.ok) {
      const h = f.issues ?? [];
      let m = !1;
      for (const g of h) {
        const y = g.rowKey ?? null, v = g.colKey ?? null, x = y !== null && v !== null ? a.drafts.find((w) => w.parsedEntry && w.target.rowKey === y && w.target.colKey === v) : void 0;
        if (x && x.parsedEntry) {
          m = !0;
          const w = g.code ?? "rejected";
          x.target.status = "invalid", x.target.code = w, x.target.message = g.message, x.parsedEntry = void 0, a.diagnostics.push({
            rowKey: x.target.rowKey,
            colKey: x.target.colKey,
            code: w,
            message: g.message,
            rawValue: x.target.rawValue
          });
        } else
          a.batchError = f.message ?? g.message;
      }
      !m && !f.message && h.length === 0 ? a.batchError = "Edit operation rejected." : !m && f.message && (a.batchError = f.message);
    }
  }
  const u = Jy(a), d = a.drafts.flatMap((f) => f.parsedEntry ? [f.parsedEntry] : []);
  return n.preview && d.length > 0 && u.batchError === null && (u.preview = n.preview(u, d)), u;
}
function Xy(t, e, n = {}) {
  const r = $s(e), i = Lu(t, r);
  return zu(i, r, n, t.kind, (o) => r.readValue(o.rowKey, o.colKey));
}
function Ou(t) {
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
function Sx(t, e, n) {
  var i;
  const r = Xy(t, e, n);
  return r.ok ? (n.commit(Ou(r)), { plan: r, committed: !0 }) : {
    plan: r,
    committed: !1,
    error: r.batchError ?? ((i = r.diagnostics[0]) == null ? void 0 : i.message) ?? (r.targets.length === 0 ? "Nothing to change." : void 0)
  };
}
function ds(t, e) {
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
function Qy(t, e) {
  if (t.length !== e.length) return !1;
  for (let n = 0; n < t.length; n++) if (t[n] !== e[n]) return !1;
  return !0;
}
function Nx(t, e) {
  let n = $s(t);
  const r = /* @__PURE__ */ new Map(), i = /* @__PURE__ */ new Set();
  let o = null, s = [], a = !1, l;
  const c = () => r.size === 0 ? ds(n.revision, o ?? "edit") : zu(
    [...r.values()],
    n,
    e,
    o ?? "edit",
    (y) => n.readValue(y.rowKey, y.colKey)
  ), u = (y) => {
    const v = [];
    for (const x of y.targets)
      x.status !== "protected" && v.push(x.key);
    return v;
  }, d = (y) => {
    var x;
    const v = u(y);
    return Qy(v, s) ? s : (s = v, (x = e.onDirtyChange) == null || x.call(e, [...v]), v);
  }, f = () => {
    for (const y of [...i]) y();
  }, h = (y) => {
    l = { ...l, ...y };
  }, m = (y = l.status, v = l.conflict) => {
    const x = c(), w = d(x);
    return h({ plan: x, status: y, conflict: v, revision: n.revision, dirtyKeys: [...w] }), f(), x;
  };
  l = {
    status: "editing",
    revision: n.revision,
    plan: ds(n.revision, "edit"),
    dirtyKeys: [],
    conflict: null,
    error: null
  };
  const g = (y) => ({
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
      const v = Lu(y, n);
      for (const x of v) {
        const w = Oi(x);
        r.has(w) && r.delete(w), r.set(w, x);
      }
      return o = o === null || o === y.kind ? y.kind : "mixed", m();
    },
    remove(y) {
      return l.status === "committed" || l.status === "cancelled" || !r.delete(Oi(y)) ? !1 : (m(), !0);
    },
    refresh(y) {
      return l.status === "committed" || l.status === "cancelled" ? l.plan : (n = $s(y), m("editing", null));
    },
    confirm(y) {
      var V, q;
      if (a)
        return { ok: !1, reason: "busy", plan: l.plan };
      if (l.status === "committed")
        return { ok: !1, reason: "duplicate", plan: l.plan };
      if (l.status === "cancelled")
        return { ok: !1, reason: "cancelled", plan: l.plan };
      const v = l.plan;
      if (v.invalidTargets.length > 0 || v.batchError !== null) return g("invalid");
      if (v.validTargets.length === 0) return g("empty");
      const x = v.validTargets.map((J) => ({ rowKey: J.rowKey, colKey: J.colKey })), w = (J, G, Q = x, K) => ({
        kind: J,
        message: G,
        targets: Q,
        expectedRevision: n.revision,
        ...K !== void 0 ? { actualRevision: K } : {}
      });
      let k, N = !1;
      try {
        k = y ?? ((V = e.getSnapshot) == null ? void 0 : V.call(e));
      } catch {
        N = !0;
      }
      if (!k) {
        const J = w(
          "unavailable",
          N ? "The current cell state could not be read. Refresh before saving." : "Fresh cell state is required before saving. Refresh and try again."
        ), G = l.status === "stale" && l.conflict ? l.conflict : J;
        return l = { ...l, status: "stale", conflict: G }, f(), { ok: !1, reason: "conflict", conflict: G, plan: v };
      }
      const M = new Set(k.rowKeys), D = new Map(k.columns.map((J) => [J.key, J]));
      if (k.locked) {
        const J = w("locked", "This version is locked.", x, k.revision);
        return l = { ...l, status: "stale", conflict: J }, f(), { ok: !1, reason: "conflict", conflict: J, plan: v };
      }
      const T = [], S = [], E = [];
      for (const J of v.validTargets) {
        const G = { rowKey: J.rowKey, colKey: J.colKey }, Q = D.get(J.colKey);
        if (!M.has(J.rowKey) || !Q) {
          T.push(G);
          continue;
        }
        if (Q.editable === !1) {
          S.push(G);
          continue;
        }
        if (e.canEdit) {
          let re;
          try {
            re = e.canEdit(G, k);
          } catch {
            re = !1;
          }
          if (!(typeof re == "boolean" ? re : re.allowed)) {
            S.push(G);
            continue;
          }
        }
        const K = k.readValue(J.rowKey, J.colKey);
        Object.is(K, J.baseline) || E.push(G);
      }
      let I = null;
      if (T.length > 0 ? I = w("missing-target", "Some target cells were moved or removed. Review the refreshed draft.", T, k.revision) : S.length > 0 ? I = w("permission", "Some target cells are no longer editable.", S, k.revision) : E.length > 0 ? I = w("baseline", "The underlying values changed since this edit began.", E, k.revision) : k.revision !== n.revision && (I = w("revision", "The grid changed since this edit began. Review the refreshed draft.", x, k.revision)), I)
        return l = { ...l, status: "stale", conflict: I }, f(), { ok: !1, reason: "conflict", conflict: I, plan: v };
      const P = Ou(v);
      a = !0;
      try {
        e.commit(P);
      } catch (J) {
        a = !1;
        const G = J instanceof Error ? J.message : String(J);
        return l = { ...l, error: G }, f(), { ok: !1, reason: "commit-failed", error: G, plan: v };
      }
      return a = !1, s = [], (q = e.onDirtyChange) == null || q.call(e, []), l = {
        ...l,
        status: "committed",
        conflict: null,
        error: null,
        dirtyKeys: []
      }, f(), { ok: !0, batch: P, plan: v };
    },
    cancel() {
      var v;
      if (l.status === "committed" || l.status === "cancelled") return;
      r.clear(), o = null;
      const y = s.length > 0;
      s = [], y && ((v = e.onDirtyChange) == null || v.call(e, [])), l = {
        status: "cancelled",
        revision: n.revision,
        plan: ds(n.revision, "edit"),
        dirtyKeys: [],
        conflict: null,
        error: null
      }, f();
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
function ev(t) {
  return !!t && typeof t == "object" && typeof t.has == "function";
}
function po(t, e) {
  const n = [];
  if (!ev(t)) {
    if (Array.isArray(t))
      for (const r of t)
        Number.isInteger(r) && r >= 0 && r < e && n.push(r);
    return n;
  }
  for (const r of t)
    Number.isInteger(r) && r >= 0 && r < e && n.push(r);
  return n;
}
function mo(t, e, n, r) {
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
function tv(t, e, n) {
  if (!t || e <= 0 || n <= 0) return [];
  const r = [];
  if ("ranges" in t) {
    for (const o of t.ranges ?? []) r.push(o);
    r.push(...mo(po(t.rows, e), "rows", e, n)), r.push(...mo(po(t.columns, n), "columns", e, n));
  } else {
    const o = t, s = o.current;
    s != null && s.range && s.range.width > 0 && s.range.height > 0 && r.push(s.range);
    for (const a of (s == null ? void 0 : s.rangeStack) ?? [])
      a && a.width > 0 && a.height > 0 && r.push(a);
    r.push(...mo(po(o.rows, e), "rows", e, n)), r.push(...mo(po(o.columns, n), "columns", e, n));
  }
  const i = [];
  for (const o of r) {
    const s = Math.max(0, Math.trunc(o.x)), a = Math.max(0, Math.trunc(o.y)), l = Math.min(n, Math.trunc(o.x) + Math.trunc(o.width)) - s, c = Math.min(e, Math.trunc(o.y) + Math.trunc(o.height)) - a;
    l > 0 && c > 0 && i.push({ x: s, y: a, width: l, height: c });
  }
  return i;
}
function* Fu(t, e) {
  const n = e.rowKeys.length, r = e.columns.length, i = tv(t, n, r);
  if (i.length === 0) return;
  const o = /* @__PURE__ */ new Set(), s = /* @__PURE__ */ new Map();
  for (const a of e.merged ?? []) {
    const l = Math.max(0, Math.trunc(a.x)), c = Math.max(0, Math.trunc(a.y)), u = Math.trunc(a.width), d = Math.trunc(a.height);
    if (u <= 0 || d <= 0 || l >= r || c >= n) continue;
    const f = c * r + l;
    for (let h = c; h < Math.min(n, c + d); h++)
      for (let m = l; m < Math.min(r, l + u); m++) {
        if (h === c && m === l) continue;
        const g = h * r + m;
        s.has(g) || s.set(g, f);
      }
  }
  for (const a of i) {
    const l = Math.min(n, a.y + a.height), c = Math.min(r, a.x + a.width);
    for (let u = a.y; u < l; u++)
      for (let d = a.x; d < c; d++) {
        const f = u * r + d;
        o.has(f) || (o.add(f), yield { rowIndex: u, colIndex: d, mergedCovered: s.has(f) });
      }
  }
}
function nv(t, e) {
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
function Bu(t, e) {
  const { bounds: n, revision: r, readCell: i, reducers: o } = t, s = n.hiddenRows instanceof Set ? n.hiddenRows : new Set(n.hiddenRows ?? []), a = new Set(e.excludedRoles ?? Zy), l = o.map((y) => y.init()), c = new Array(o.length).fill(0), u = new Array(o.length).fill(0);
  let d = 0, f = 0, h = 0, m = 0, g = null;
  return {
    addCell(y) {
      d++;
      const v = n.columns[y.colIndex];
      if (s.has(y.rowIndex) || !n.includeHiddenColumns && (v == null ? void 0 : v.hidden) === !0 || y.mergedCovered)
        return f++, { ok: !0 };
      const w = {
        rowKey: n.rowKeys[y.rowIndex],
        colKey: v.key,
        rowIndex: y.rowIndex,
        colIndex: y.colIndex
      };
      let k;
      try {
        k = i(w);
      } catch (M) {
        return g = M instanceof Error ? M.message : String(M), { ok: !1, error: g };
      }
      const N = nv(k, w);
      if (!N || N.role !== void 0 && a.has(N.role))
        return f++, { ok: !0 };
      h++, N.error !== void 0 && m++;
      for (let M = 0; M < o.length; M++) {
        const D = o[M];
        let T = !1;
        try {
          T = D.accepts(N);
        } catch {
          T = !1;
        }
        if (!T) {
          u[M]++;
          continue;
        }
        c[M]++;
        try {
          l[M] = D.add(l[M], N);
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
          selectedCells: d,
          eligibleCells: 0,
          skippedCells: 0,
          errorCells: 0,
          stats: [],
          error: g
        };
      const y = o.map((v, x) => {
        const w = v.id;
        try {
          const k = v.finish(l[x]), N = c[x], M = k.status ?? (k.value === null ? N === 0 ? "empty" : "error" : "ok");
          return {
            id: w,
            value: k.value,
            ...k.unit !== void 0 ? { unit: k.unit } : {},
            contributing: N,
            skipped: u[x],
            status: M,
            ...k.error !== void 0 ? { error: k.error } : {}
          };
        } catch (k) {
          return {
            id: w,
            value: null,
            contributing: c[x],
            skipped: u[x],
            status: "error",
            error: k instanceof Error ? k.message : String(k)
          };
        }
      });
      return {
        revision: r,
        status: h === 0 ? "empty" : "ready",
        selectedCells: d,
        eligibleCells: h,
        skippedCells: f,
        errorCells: m,
        stats: y
      };
    }
  };
}
function rv(t, e = {}) {
  var a, l;
  const { selection: n, bounds: r } = t, i = Math.max(1, Math.trunc(e.checkEvery ?? 512)), o = Bu(t, e);
  let s = 0;
  for (const c of Fu(n, r)) {
    if (s++, s % i === 0 && ((a = e.shouldCancel) != null && a.call(e))) return o.cancelled();
    if (!o.addCell(c).ok) return o.result();
    if (s % i === 0 && ((l = e.shouldCancel) != null && l.call(e))) return o.cancelled();
  }
  return o.result();
}
function Yi(t, e) {
  return t.error !== void 0 || t.blank === !0 || typeof t.value != "number" || !Number.isFinite(t.value) || e.kind !== void 0 && t.kind !== e.kind || e.unit !== void 0 && t.unit !== e.unit ? !1 : e.accepts ? e.accepts(t) : !0;
}
function Ku() {
  return { sum: 0, count: 0, unitKey: null, mixed: !1 };
}
function Hu(t, e) {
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
function iv(t = {}) {
  const e = t.accepts ?? ((n) => n.error === void 0 && n.blank !== !0 && n.value !== null && n.value !== void 0);
  return {
    id: t.id ?? "count",
    accepts: e,
    init: () => 0,
    add: (n) => n + 1,
    finish: (n) => ({ value: n, status: n === 0 ? "empty" : "ok" })
  };
}
function ov(t = {}) {
  return {
    id: t.id ?? "sum",
    accepts: (e) => Yi(e, t),
    init: Ku,
    add: Hu,
    finish: (e) => e.mixed ? { value: null, status: "mixed" } : e.count === 0 ? { value: null, status: "empty" } : { value: e.sum, ...e.unit !== void 0 ? { unit: e.unit } : {} }
  };
}
function sv(t = {}) {
  return {
    id: t.id ?? "mean",
    accepts: (e) => Yi(e, t),
    init: Ku,
    add: Hu,
    finish: (e) => e.mixed ? { value: null, status: "mixed" } : e.count === 0 ? { value: null, status: "empty" } : {
      value: e.sum / e.count,
      ...e.unit !== void 0 ? { unit: e.unit } : {}
    }
  };
}
function _u(t, e) {
  return {
    id: e.id ?? t,
    accepts: (n) => Yi(n, e),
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
function av(t = {}) {
  return _u("min", t);
}
function lv(t = {}) {
  return _u("max", t);
}
function cv(t = {}) {
  return {
    id: t.id ?? "range",
    accepts: (e) => Yi(e, t),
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
function Cx(t = {}) {
  const e = Math.max(1, Math.trunc(t.maxValues ?? 1e5));
  return {
    id: t.id ?? "median",
    accepts: (n) => Yi(n, t),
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
function Sl(t) {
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
function Mx(t = {}) {
  const e = Math.max(1, Math.trunc(t.maxDistinct ?? 5e4)), n = t.accepts ?? ((i) => i.error === void 0 && i.blank !== !0 && i.value !== null && i.value !== void 0), r = t.keyOf ?? ((i) => Sl(i.value));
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
      const a = typeof s == "string" ? s : Sl(s);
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
function Tx(t = {}) {
  const e = [], n = (r, i) => r ?? i;
  return n(t.count, !0) && e.push(iv()), n(t.sum, !0) && e.push(ov()), n(t.mean, !0) && e.push(sv()), n(t.min, !0) && e.push(av()), n(t.max, !0) && e.push(lv()), n(t.range, !0) && e.push(cv()), e;
}
function uv(t, e = {}) {
  const n = Math.max(1, Math.trunc(e.chunkSize ?? 2e3)), r = e.schedule ?? ((l) => setTimeout(l, 0));
  let i = !1;
  const o = () => {
    var l;
    return i || (((l = e.isCancelled) == null ? void 0 : l.call(e)) ?? !1);
  }, s = Bu(t, e);
  return {
    promise: new Promise((l) => {
      if (o()) {
        l(s.cancelled());
        return;
      }
      const c = Fu(t.selection, t.bounds), u = () => {
        var h, m;
        if (o()) {
          l(s.cancelled());
          return;
        }
        const d = Date.now();
        let f = 0;
        for (; f < n; ) {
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
          if (f++, !s.addCell(g.value).ok) {
            const v = s.result();
            o() || (m = e.onDone) == null || m.call(e, v), l(v);
            return;
          }
          if (Date.now() - d > 12) break;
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
function Nl(t) {
  return t.status === "cancelled" ? { status: "idle", result: null } : {
    status: t.status === "error" ? "error" : t.status === "empty" ? "empty" : "ready",
    result: t,
    ...t.error !== void 0 ? { error: t.error } : {}
  };
}
function Ex(t, e = {}) {
  const n = e.enabled ?? !0, r = e.chunked ?? !0, i = e.chunkSize, [o, s] = oe({ status: "idle", result: null });
  return le(() => {
    if (!n || !t) {
      s({ status: "idle", result: null });
      return;
    }
    let a = !0;
    if (s({ status: "pending", result: null }), !r) {
      const c = rv(t);
      return s(Nl(c)), () => {
        a = !1;
      };
    }
    const l = uv(t, {
      ...i !== void 0 ? { chunkSize: i } : {},
      isCancelled: () => !a,
      onDone: (c) => {
        a && s(Nl(c));
      }
    });
    return () => {
      a = !1, l.cancel();
    };
  }, [t, n, r, i]), o;
}
function dv(t) {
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
const go = "inline-flex items-center gap-x-3 gap-y-1 rounded-[var(--ui-radius-btn)] border border-zinc-200/80 bg-white/95 px-2.5 py-1 text-xs text-zinc-700 shadow-sm dark:border-zinc-700 dark:bg-zinc-900/95 dark:text-zinc-200";
function Ax({
  state: t,
  format: e = dv,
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
  var k;
  const { icon: d, box: f } = ui(), [h, m] = oe(null), g = C(null);
  if (le(() => () => {
    g.current && clearTimeout(g.current);
  }, []), t.status === "idle") return null;
  const y = u ? { "data-testid": u } : {};
  if (t.status === "pending")
    return /* @__PURE__ */ p(
      "div",
      {
        ...y,
        role: "status",
        "aria-label": n,
        "aria-busy": "true",
        "data-stats-status": "pending",
        className: `${go} ${c}`,
        children: /* @__PURE__ */ p("span", { className: "text-[color:var(--ui-text-faint)]", children: i })
      }
    );
  if (t.status === "error" || !t.result) {
    const N = t.error ?? ((k = t.result) == null ? void 0 : k.error) ?? o;
    return /* @__PURE__ */ p(
      "div",
      {
        ...y,
        role: "status",
        "aria-label": n,
        "data-stats-status": "error",
        className: `${go} ${c}`,
        children: /* @__PURE__ */ p("span", { className: "text-red-600 dark:text-red-400", role: "alert", children: N })
      }
    );
  }
  const v = t.result, x = t.status === "empty" ? [] : v.stats.filter((N) => N.status !== "empty" && N.contributing > 0).map((N) => {
    const M = e(N, v);
    return { stat: N, view: typeof M == "string" ? { text: M } : M };
  }).filter((N) => N.view.text.trim().length > 0);
  if (x.length === 0)
    return /* @__PURE__ */ p(
      "div",
      {
        ...y,
        role: "status",
        "aria-label": n,
        "data-stats-status": "empty",
        className: `${go} ${c}`,
        children: /* @__PURE__ */ p("span", { className: "text-[color:var(--ui-text-faint)]", children: r })
      }
    );
  const w = (N, M) => {
    var T;
    const D = M.copyText ?? M.text;
    try {
      a ? a(D, N) : (T = navigator.clipboard) == null || T.writeText(D).catch(() => {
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
      ...y,
      role: "status",
      "aria-label": n,
      "data-stats-status": "ready",
      className: `${go} flex-wrap ${c}`,
      children: x.map(({ stat: N, view: M }) => {
        const D = !l && M.copyable !== !1 && (M.copyText ?? M.text).length > 0, T = h === N.id;
        return /* @__PURE__ */ A(
          "span",
          {
            "data-stat-id": N.id,
            "data-stat-status": N.status,
            className: "inline-flex items-center gap-1.5",
            children: [
              /* @__PURE__ */ p(
                "span",
                {
                  "aria-label": M.ariaLabel,
                  className: N.status === "error" ? "tabular-nums text-red-600 dark:text-red-400" : N.status === "mixed" ? "tabular-nums text-amber-700 dark:text-amber-400" : "tabular-nums text-[color:var(--ui-text)]",
                  children: M.text
                }
              ),
              D && /* @__PURE__ */ p(
                "button",
                {
                  type: "button",
                  "aria-label": T ? "Copied" : s ? s(N) : `Copy ${N.id}`,
                  title: T ? "Copied" : "Copy value",
                  "data-copy-stat": N.id,
                  onMouseDown: (S) => S.preventDefault(),
                  onClick: () => w(N, M),
                  className: "inline-flex items-center justify-center rounded text-[color:var(--ui-text-faint)] hover:text-[color:var(--ui-text)] hover:bg-black/5 dark:hover:bg-white/10",
                  style: { width: f, height: f },
                  children: T ? /* @__PURE__ */ p(fr, { size: d, strokeWidth: 2, "aria-hidden": !0 }) : /* @__PURE__ */ p(Il, { size: d, strokeWidth: 2, "aria-hidden": !0 })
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
function fv(t) {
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
function Ix(t) {
  const e = t.origin ?? (t.relative ? "relative" : t.overridden ? "explicit" : t.inherited ? "inherited" : "computed"), n = e === "explicit" || e === "relative", r = t.canReset ?? (t.overridden !== void 0 || t.relative !== void 0 ? t.overridden === !0 || t.relative === !0 : n);
  return fv({
    value: t.value,
    origin: e,
    ...t.rawOverride !== void 0 ? { rawOverride: t.rawOverride } : {},
    ...t.explanation !== void 0 ? { explanation: t.explanation } : {},
    canReset: r,
    ...t.resetLabel !== void 0 ? { resetLabel: t.resetLabel } : {},
    ...t.sourceKey !== void 0 ? { sourceKey: t.sourceKey } : {}
  });
}
const ju = {
  computed: "Computed",
  inherited: "Inherited",
  default: "Default",
  explicit: "Explicit value",
  relative: "Relative override"
};
function $x(t) {
  return ju[t];
}
function hv(t) {
  var a, l;
  const e = t.origin === "computed" || t.origin === "inherited" || t.origin === "default", n = t.origin === "relative", r = ju[t.origin], i = (a = t.explanation) == null ? void 0 : a.trim(), o = (l = t.rawOverride) == null ? void 0 : l.trim();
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
function pv(t) {
  return t.canReset === !0;
}
function mv(t) {
  var e;
  return ((e = t.resetLabel) == null ? void 0 : e.trim()) || "Reset to calculated";
}
function gv(t) {
  return t == null ? "" : String(t);
}
function Rx({
  ghost: t,
  format: e = gv,
  onReset: n,
  resetLabel: r,
  expressionIndicator: i = "±",
  ariaLabel: o,
  testId: s,
  className: a = ""
}) {
  const { icon: l, box: c } = ui(), u = hv(t), d = e(t.value), f = u.tone === "muted" ? "text-[color:var(--ui-text-muted)]" : "text-[color:var(--ui-text)]", h = !!n && pv(t), m = r || mv(t), g = /* @__PURE__ */ A(
    "span",
    {
      tabIndex: 0,
      "data-ghost-origin": t.origin,
      "data-ghost-tone": u.tone,
      "data-ghost-relative": u.showExpression ? "true" : void 0,
      ...o ? { "aria-label": o } : {},
      title: u.sourceText,
      className: `inline-flex items-center gap-1 rounded-[var(--ui-radius-btn)] outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[color:var(--ui-accent-focus)] ${f}`,
      children: [
        /* @__PURE__ */ p("span", { className: "tabular-nums", children: d }),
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
  return /* @__PURE__ */ A(
    "span",
    {
      "data-ghost-root": !0,
      "data-ghost-origin": t.origin,
      "data-ghost-muted": u.tone === "muted" ? "true" : void 0,
      ...s ? { "data-testid": s } : {},
      className: `inline-flex items-center gap-1 ${a}`,
      children: [
        u.sourceText ? /* @__PURE__ */ p(br, { content: u.sourceText, children: g }) : g,
        h && /* @__PURE__ */ p(
          "button",
          {
            type: "button",
            "aria-label": m,
            title: m,
            "data-ghost-reset": !0,
            onMouseDown: (y) => y.preventDefault(),
            onClick: () => n == null ? void 0 : n(t),
            className: "inline-flex items-center justify-center rounded text-[color:var(--ui-text-faint)] hover:text-[color:var(--ui-text)] hover:bg-black/5 dark:hover:bg-white/10",
            style: { width: c, height: c },
            children: /* @__PURE__ */ p(Zr, { size: l, strokeWidth: 2, "aria-hidden": "true" })
          }
        )
      ]
    }
  );
}
const fa = {
  date: ["+", "-"],
  clock: ["+", "-"],
  duration: ["+", "-", "*", "/"]
};
function St(t, e) {
  return { status: "invalid", code: t, message: e };
}
function Cl(t, e, n) {
  return t < An || t > In ? St("out-of-range", `Date must be between ${An} and ${In}.`) : e < 0 || e > 11 || n < 1 || n > Er(t, e) ? St("invalid", "Enter a valid date.") : { status: "valid", value: Kn(t, e, n) };
}
function yv(t, e = {}) {
  const n = String(t ?? "").trim();
  if (!n) return { status: "empty" };
  const r = /^(\d{4})-(\d{2})-(\d{2})$/.exec(n);
  if (r) {
    const u = Number(r[1]), d = Number(r[2]) - 1, f = Number(r[3]);
    return d < 0 || d > 11 || f < 1 || f > Er(u, d) ? St("invalid", "Enter a valid date.") : Cl(u, d, f);
  }
  const i = /^(\d{1,2})[/.](\d{1,2})[/.](\d{4})$/.exec(n);
  if (!i) return St("invalid", "Enter a date as YYYY-MM-DD.");
  if (!e.order)
    return St("ambiguous-date", "Enter dates as YYYY-MM-DD or configure a local date order.");
  const o = Number(i[1]), s = Number(i[2]), a = Number(i[3]), l = e.order === "dmy" ? o : s, c = e.order === "dmy" ? s - 1 : o - 1;
  return c < 0 || c > 11 || l < 1 || l > Er(a, c) ? St("invalid", "Enter a valid date.") : Cl(a, c, l);
}
function Dx(t, e = "iso") {
  const n = Sr(t);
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
function vv(t) {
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
function Wu(t, e) {
  const n = Sr(t);
  if (!n) return St("invalid", "Enter a valid ISO date.");
  if (n.year < An || n.year > In)
    return St("out-of-range", `Date must be between ${An} and ${In}.`);
  let r = n;
  if (e.months !== 0) {
    const i = vs(r, e.months);
    if (!i) return St("out-of-range", `Date must be between ${An} and ${In}.`);
    r = i;
  }
  if (e.days !== 0) {
    const i = vr(r, e.days);
    if (!i) return St("out-of-range", `Date must be between ${An} and ${In}.`);
    r = i;
  }
  return { status: "valid", value: Kn(r.year, r.month, r.day) };
}
const bv = /^([01]\d|2[0-3]):([0-5]\d)$/;
function xv(t) {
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
function qu(t) {
  const e = bv.exec(String(t ?? "").trim());
  return e ? Number(e[1]) * 60 + Number(e[2]) : null;
}
function wv(t, e = "24h") {
  const n = qu(t);
  if (n === null) return String(t ?? "");
  const r = Math.floor(n / 60), i = n % 60;
  return e === "12h" ? `${r % 12 || 12}:${String(i).padStart(2, "0")} ${r < 12 ? "AM" : "PM"}` : `${String(r).padStart(2, "0")}:${String(i).padStart(2, "0")}`;
}
function kv(t, e) {
  const n = qu(t);
  if (n === null || !Number.isFinite(e)) return null;
  const r = n + e, i = Math.floor(r / 1440), o = (r % 1440 + 1440) % 1440, s = Math.floor(o / 60), a = o % 60;
  return {
    time: `${String(s).padStart(2, "0")}:${String(a).padStart(2, "0")}`,
    dayCarry: i,
    totalMinutes: r
  };
}
function ha(t, e = {}) {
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
function Sv(t, e = {}) {
  if (!Number.isFinite(t)) return "";
  const n = t < 0, r = Math.round(Math.abs(t)), i = Math.floor(r / 60), o = r % 60, s = n ? "-" : "", a = e.style ?? "h-m";
  return a === "elapsed" ? `${s}${i}:${String(o).padStart(2, "0")}` : a === "compact" ? i > 0 && o > 0 ? `${s}${i}h${o}m` : i > 0 ? `${s}${i}h` : `${s}${o}m` : i > 0 && o > 0 ? `${s}${i}h ${o}m` : i > 0 ? `${s}${i}h` : `${s}${o}m`;
}
function Nv(t) {
  return t === "×" ? "*" : t === "÷" ? "/" : t === "+" || t === "-" || t === "*" || t === "/" ? t : null;
}
function Cv(t) {
  const e = String(t ?? "").trimStart();
  if (!e) return { status: "empty" };
  const n = Nv(e[0]);
  if (!n)
    return {
      status: "invalid",
      code: "unsupported-operator",
      message: "Start a typed adjustment with +, -, × or ÷."
    };
  const r = e.slice(1).trim();
  return r ? { status: "ready", operator: n, operand: r } : { status: "incomplete", operator: n };
}
function Mv(t) {
  return t === "*" ? "×" : t === "/" ? "÷" : t;
}
function Tv(t) {
  const e = String(t ?? "").trim();
  if (!/^(?:\d+(?:\.\d+)?|\.\d+)$/.test(e))
    return { ok: !1, code: "invalid-scalar", message: "Enter a number to multiply or divide by." };
  const n = Number(e);
  return Number.isFinite(n) ? { ok: !0, value: n } : { ok: !1, code: "invalid-scalar", message: "Enter a finite number." };
}
function Ev(t, e, n, r) {
  if (e === "*" || e === "/")
    return { ok: !1, code: "unsupported-operator", message: "Dates accept only + or - calendar offsets." };
  const i = vv(n);
  if (i.status === "empty") return { ok: !1, code: "unsupported-operand", message: "Enter a calendar offset like 1d, 2w or 1mo." };
  if (i.status === "invalid")
    return i.code === "date-time-unit" ? { ok: !1, code: "date-time-unit", message: i.message } : { ok: !1, code: "unsupported-operand", message: i.message };
  const o = i.value, s = e === "-" ? { months: -o.months, days: -o.days } : o, l = (r ?? Wu)(t, s);
  return l.status === "valid" ? { ok: !0, value: l.value } : l.status === "invalid" ? { ok: !1, code: l.code, message: l.message } : { ok: !1, code: "unsupported-operand", message: "Enter a calendar offset." };
}
function Av(t, e, n) {
  if (e === "*" || e === "/")
    return { ok: !1, code: "unsupported-operator", message: "Clocks cannot be multiplied or divided." };
  if (/\d\s*(?:mo|[dwy])/.test(n.trim().toLowerCase()))
    return { ok: !1, code: "unsupported-operand", message: "Clocks accept elapsed durations like 30m or 2h 5m." };
  const r = ha(n);
  if (r.status === "empty") return { ok: !1, code: "unsupported-operand", message: "Enter an elapsed duration like 30m or 2h 5m." };
  if (r.status === "invalid") return { ok: !1, code: r.code, message: r.message };
  const i = e === "-" ? -r.value : r.value, o = kv(t, i);
  return o ? { ok: !0, value: o.time, dayCarry: o.dayCarry } : { ok: !1, code: "invalid-clock", message: "Base clock is not a valid time." };
}
function Iv(t, e, n, r) {
  if (e === "+" || e === "-") {
    if (/\d\s*(?:mo|[dwy])/.test(n.trim().toLowerCase()))
      return { ok: !1, code: "unsupported-operand", message: "Durations accept elapsed durations (h/m), not calendar offsets." };
    const l = ha(n);
    if (l.status === "empty") return { ok: !1, code: "unsupported-operand", message: "Enter an elapsed duration like 30m or 2h 5m." };
    if (l.status === "invalid") return { ok: !1, code: l.code, message: l.message };
    const c = e === "+" ? t + l.value : t - l.value;
    return c < 0 ? { ok: !1, code: "negative-duration", message: "Duration cannot be negative." } : { ok: !0, value: c === 0 ? 0 : c };
  }
  const i = Tv(n);
  if (!i.ok) return i;
  if (e === "/" && i.value === 0)
    return { ok: !1, code: "zero-divisor", message: "Cannot divide by zero." };
  const o = e === "*" ? t * i.value : t / i.value;
  if (!Number.isFinite(o)) return { ok: !1, code: "invalid-scalar", message: "Result is not a finite duration." };
  const a = (r.round ?? Math.round)(o);
  return Number.isFinite(a) ? a < 0 ? { ok: !1, code: "negative-duration", message: "Duration cannot be negative." } : { ok: !0, value: a === 0 ? 0 : a } : { ok: !1, code: "invalid-scalar", message: "Result is not a finite duration." };
}
function $v(t, e, n) {
  const r = Cv(n);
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
  const a = t.format(e), l = t.format(s.value), c = Mv(i);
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
function Px(t = {}) {
  const e = t.shift ?? Wu;
  return {
    kind: "date",
    supportedOperators: fa.date,
    parse: t.parse ?? ((n) => yv(n, { ...t.order ? { order: t.order } : {} })),
    format: t.format ?? ((n) => n),
    adjust: t.adjust ?? ((n, r, i) => Ev(n, r, i, e)),
    ...t.anchor ? { anchor: t.anchor } : {}
  };
}
function Lx(t = {}) {
  const e = t.style ?? "24h";
  return {
    kind: "clock",
    supportedOperators: fa.clock,
    parse: t.parse ?? xv,
    format: t.format ?? ((n) => wv(n, e)),
    adjust: t.adjust ?? Av,
    ...t.anchor ? { anchor: t.anchor } : {}
  };
}
function zx(t = {}) {
  const e = t.style ?? "h-m", n = { ...t.round ? { round: t.round } : {} };
  return {
    kind: "duration",
    supportedOperators: fa.duration,
    parse: t.parse ?? ha,
    format: t.format ?? ((r) => Sv(r, { style: e })),
    adjust: t.adjust ?? ((r, i, o) => Iv(r, i, o, n)),
    ...t.anchor ? { anchor: t.anchor } : {}
  };
}
function Ox(t, e, n, r = {}) {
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
function Fx(t, e) {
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
function Vu(t, e) {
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
  let s, a, l, c = !1, u = !1, d = !1;
  for (const h of t) {
    const m = $v(h.adapter, h.value, n);
    if (m.status === "empty") {
      d = !0, i.push({ key: h.key, base: h.value });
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
  if (d)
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
function Bx(t, e, n) {
  const r = e.map((i) => ({
    key: i.key,
    value: i.value,
    adapter: t
  }));
  return Vu(r, n);
}
function Kx(t, e) {
  return Vu(t, e);
}
function kr(t) {
  return String(t ?? "").trim().replace(/^=/, "").trim();
}
function Hx(t) {
  const e = String(t ?? "");
  return {
    triggered: e.trim().startsWith("="),
    expression: kr(e),
    raw: e
  };
}
function Xr(t, e) {
  return Number.isFinite(t) ? Math.max(0, Math.min(Math.trunc(t), e)) : e;
}
function Yu(t, e) {
  const n = String(t ?? ""), r = Xr(e, n.length), i = n.slice(0, r), o = /[A-Za-z_][A-Za-z0-9_]*$/.exec(i), s = o ? o[0] : "";
  return { start: i.length - s.length, end: r, text: s };
}
function Rv(t, e, n, r) {
  const i = String(t ?? ""), o = Xr(e, i.length);
  let s, a;
  return r ? (s = Xr(r.start, i.length), a = Math.max(s, Xr(r.end, i.length))) : (s = Yu(i, o).start, a = o), { next: i.slice(0, s) + n + i.slice(a), caret: s + n.length };
}
function Dv(t, e, n = {}) {
  const r = String(t ?? "");
  if (!r) return [];
  const i = n.valid !== !1, o = [];
  if (i && e) {
    const l = r.length, c = e.map((d) => ({
      decoration: d,
      start: Xr(d.start, l),
      end: Xr(d.end, l)
    })).filter((d) => d.end > d.start).sort((d, f) => d.start - f.start || f.end - d.end);
    let u = 0;
    for (const d of c)
      d.start < u || (o.push({ ...d.decoration, start: d.start, end: d.end }), u = d.end);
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
function Uu(t, e) {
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
function Pv(t, e = {}) {
  if (t.disabled) return "none";
  const n = t.action ?? "insert";
  return n === "none" ? "none" : e.showInsert !== !1 ? n === "copy" ? "none" : n === "reference-line" ? e.canReferenceLine ? "reference-line" : "none" : "insert" : "copy";
}
function Rs(t, e = {}) {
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
function _x(t, e = {}) {
  return (n) => {
    if (e.enabled && !e.enabled(n)) return null;
    const r = (e.query ? e.query(n) : n.fragment.text).trim();
    if (!r && !e.openOnEmpty) return null;
    const i = r ? Uu(t, r) : [...t];
    if (i.length === 0) return null;
    const o = Rs(i, {
      ...e.groupOrder ? { order: e.groupOrder } : {},
      ...e.groupLabels ? { labels: e.groupLabels } : {}
    }), l = new Set(t.map(Qr)).size > 1 && o.length > 0, c = o.map((d) => ({ key: d.key, label: d.label }));
    return {
      items: i.map((d) => ({
        id: d.key,
        label: d.label,
        ...d.detail ? { detail: d.detail } : {},
        ...l ? { group: Qr(d) } : {},
        insert: d.insert ?? d.key,
        ...d.disabled ? { disabled: !0 } : {},
        ...d.keywords ? { keywords: d.keywords } : {},
        kind: d.kind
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
function Oo(t) {
  const e = t.selectionStart ?? t.value.length, n = t.selectionEnd ?? e;
  return { start: e, end: n };
}
function pa(t) {
  return t === "forward" || t === "backward" ? t : "none";
}
function ki(t, e) {
  const n = Math.max(0, Math.min(Math.trunc(t.start) || 0, e)), r = Math.max(n, Math.min(Math.trunc(t.end) || 0, e));
  return { start: n, end: r };
}
function zv({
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
  const [c, u] = oe(t), [d, f] = oe(t.length), h = C(null), m = C(c);
  m.current = c;
  const g = C(d);
  g.current = d;
  const y = C({ start: t.length, end: t.length }), v = C("none"), x = C(t.length), w = C(null), k = ee((E, I) => {
    y.current = E, g.current = E.start, f(E.start), o == null || o({ start: E.start, end: E.end, draft: I });
  }, [o]), N = () => {
    const E = h.current;
    if (!E) return;
    const I = Oo(E);
    v.current = pa(E.selectionDirection), y.current = I, g.current = I.start, f(I.start), o == null || o({ ...I, draft: m.current });
  }, M = ee((E, I, P = "none") => {
    const V = m.current.length, q = ki({ start: E, end: I ?? E }, V);
    x.current = q.end;
    const J = () => {
      const G = h.current;
      if (!G) return;
      const Q = ki(q, G.value.length);
      G.focus(), P === "none" ? G.setSelectionRange(Q.start, Q.end) : G.setSelectionRange(Q.start, Q.end, P), v.current = P, k(Q, m.current);
    };
    J(), requestAnimationFrame(J);
  }, [k]), D = ee((E, I, P = "none") => {
    if (n) return m.current;
    const V = h.current, q = V ? Oo(V) : { start: g.current, end: g.current }, G = ki(I ?? q, E.length);
    return m.current = E, y.current = G, v.current = P, g.current = G.start, x.current = G.end, u(E), f(G.start), a(), w.current = null, i == null || i(E), o == null || o({ start: G.start, end: G.end, draft: E }), requestAnimationFrame(() => {
      const Q = h.current;
      if (!Q) return;
      Q.focus();
      const K = ki(G, Q.value.length);
      P === "none" ? Q.setSelectionRange(K.start, K.end) : Q.setSelectionRange(K.start, K.end, P), k(K, m.current);
    }), E;
  }, [a, k, i, o, n]), T = ee(() => {
    const E = l ? String(e ?? "").trim() : kr(e);
    m.current = E, g.current = E.length, y.current = { start: E.length, end: E.length }, v.current = "none", u(E), f(E.length), a(), w.current = null, i == null || i(E), o == null || o({ start: E.length, end: E.length, draft: E }), requestAnimationFrame(() => {
      const I = h.current;
      !I || I.ownerDocument.activeElement !== I || I.setSelectionRange(E.length, E.length);
    });
  }, [a, i, o, l, e]), S = ee((E = "stay") => {
    if (s.current) return;
    const I = l ? m.current.trim() : kr(m.current), P = I !== e;
    w.current = m.current, P && (m.current = I, u(I), i == null || i(I)), r(I, { changed: P, movement: E });
  }, [s, r, i, l, e]);
  return {
    draft: c,
    setDraft: u,
    caret: d,
    setCaret: f,
    draftRef: m,
    caretRef: g,
    selectionRef: y,
    selectionDirRef: v,
    savedBrowserCaretRef: x,
    lastCommittedDraftRef: w,
    inputRef: h,
    emitSelection: k,
    syncCaret: N,
    focusAt: M,
    applyDraft: D,
    resetDraft: T,
    commitDraft: S
  };
}
function Gu({ preview: t, errorId: e, errorIsResult: n, placement: r }) {
  const i = t.error;
  return /* @__PURE__ */ A(
    "div",
    {
      "data-formula-preview": !0,
      "data-formula-error": i ? "true" : "false",
      className: r === "below" ? "flex flex-wrap items-baseline gap-x-2 gap-y-0.5 px-0.5 text-xs leading-snug" : "flex flex-wrap items-baseline gap-x-2 gap-y-0.5 px-2 py-1 text-xs leading-snug",
      children: [
        t.equation && /* @__PURE__ */ A("span", { className: "tabular-nums text-[color:var(--ui-text-muted)]", "data-formula-equation": !0, children: [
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
            className: i ? "font-semibold text-[color:var(--ui-danger-text)]" : "font-semibold text-[color:var(--ui-text-strong)]",
            children: t.result
          }
        ),
        i && !n && /* @__PURE__ */ p("span", { id: e, role: "alert", className: "text-[color:var(--ui-danger-text)]", children: i }),
        t.detail && /* @__PURE__ */ p("span", { "data-formula-detail": !0, className: "break-words text-[color:var(--ui-text-muted)]", children: t.detail })
      ]
    }
  );
}
function Ov({ open: t, anchorRef: e, preview: n, errorId: r, errorIsResult: i }) {
  const [o, s] = oe(null), a = C(null), l = li(), u = hr() ?? (l == null ? void 0 : l.body) ?? null, d = Zt();
  le(() => {
    t || s(null);
  }, [t]), Ko({
    anchorRef: e,
    panelRef: a,
    open: t,
    maxHeight: 220,
    gap: 10,
    onPosition: s
  });
  const f = di({
    visible: t,
    anchor: () => {
      var h;
      return ((h = e.current) == null ? void 0 : h.getBoundingClientRect()) ?? null;
    },
    ref: a,
    cloneOnUnmount: !1
  });
  return !t || !n || !u ? null : ai(
    /* @__PURE__ */ p(
      "div",
      {
        ref: f,
        "data-mode": n.error ? d == null ? void 0 : d.mode : "dark",
        "data-accent": n.error ? d == null ? void 0 : d.accent : "zinc",
        "data-surface": n.error ? d == null ? void 0 : d.surface : void 0,
        "data-context": d == null ? void 0 : d.context,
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
        children: /* @__PURE__ */ p(Gu, { preview: n, errorId: r, errorIsResult: i, placement: "popover" })
      }
    ),
    u
  );
}
function Fv({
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
function Bv({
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
  icon: d,
  showBookButton: f,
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
  return /* @__PURE__ */ A("div", { ref: t, className: "relative inline-flex w-full items-center gap-1", children: [
    n,
    /* @__PURE__ */ A("div", { ref: e, className: `relative min-w-0 ${n ? "flex-1" : "w-full"}`, children: [
      l && /* @__PURE__ */ p(
        Fv,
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
      f && /* @__PURE__ */ p(
        "button",
        {
          type: "button",
          disabled: h,
          "aria-label": "Formula browser",
          title: "Formula browser (F1)",
          "aria-keyshortcuts": "F1",
          "data-formula-book": !0,
          onMouseDown: (y) => {
            h || (y.preventDefault(), y.stopPropagation());
          },
          onClick: (y) => {
            h || (y.preventDefault(), y.stopPropagation(), m());
          },
          className: "absolute right-1.5 z-10 inline-flex items-center justify-center rounded text-[color:var(--ui-text-faint)] hover:text-[color:var(--ui-text-strong)] hover:bg-[var(--ui-item-hover-bg)] disabled:opacity-40 disabled:pointer-events-none",
          style: { width: d.box, height: d.box },
          children: /* @__PURE__ */ p(vd, { size: d.icon, strokeWidth: 2, "aria-hidden": "true" })
        }
      )
    ] })
  ] });
}
function Kv({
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
  syncMirrorScroll: d
}) {
  const [f, h] = oe(!1), [m, g] = oe(0), y = C(!1), v = C(null), x = t && f;
  return at(() => {
    if (!t) return;
    const w = i.current;
    if (!w || typeof ResizeObserver > "u") return;
    let k = w.getBoundingClientRect().width;
    const N = new ResizeObserver((M) => {
      var T;
      const D = ((T = M[0]) == null ? void 0 : T.contentRect.width) ?? w.getBoundingClientRect().width;
      Math.abs(D - k) <= 0.5 || (k = D, g((S) => S + 1));
    });
    return N.observe(w), () => N.disconnect();
  }, [t, i]), at(() => {
    if (!t) return;
    const w = r.current;
    if (!w) return;
    const k = () => {
      s.current = Oo(w), a.current = pa(w.selectionDirection);
    };
    if (w instanceof HTMLTextAreaElement) {
      const N = getComputedStyle(w), M = parseFloat(N.lineHeight) || 16, D = (parseFloat(N.paddingTop) || 0) + (parseFloat(N.paddingBottom) || 0), T = w.style.height, S = w.style.overflowY;
      w.style.height = "auto";
      const E = w.scrollHeight;
      w.style.height = T, w.style.overflowY = S, E <= M + D + 1 && (k(), y.current = !0, h(!1));
    } else w.scrollWidth > w.clientWidth + 1 && (k(), y.current = !0, h(!0));
  }, [t, n, x, m, e, l, c, u, r, s, a]), at(() => {
    if (!t) return;
    const w = r.current;
    if (!(w instanceof HTMLTextAreaElement)) return;
    w.style.height = "auto";
    const k = getComputedStyle(w), N = parseFloat(k.lineHeight) || 16, M = (parseFloat(k.paddingTop) || 0) + (parseFloat(k.paddingBottom) || 0), D = N * Math.max(1, e) + M, T = w.scrollHeight, S = Math.min(D, Math.max(N + M, T));
    w.style.height = `${S}px`, w.style.overflowY = T > D ? "auto" : "hidden", d();
    const E = requestAnimationFrame(d);
    return () => cancelAnimationFrame(E);
  }, [t, x, n, e, l, c, u, d, r]), at(() => {
    const w = r.current, k = w instanceof HTMLTextAreaElement ? "textarea" : "input", N = v.current;
    if (v.current = k, !t) {
      y.current = !1;
      return;
    }
    if (N === k) return;
    const M = y.current;
    if (y.current = !1, !M || !w || !o.current) return;
    const D = ki(s.current, w.value.length);
    w.focus();
    const T = a.current;
    T === "none" ? w.setSelectionRange(D.start, D.end) : w.setSelectionRange(D.start, D.end, T);
  }, [t, x, n, r, o, s, a]), {
    useTextarea: x,
    isSwapping: () => y.current
  };
}
function Hv({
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
  const d = r.query ?? "", f = Ki(Zt());
  return /* @__PURE__ */ p(
    $u,
    {
      ref: e,
      mode: "inline",
      theme: f,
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
      highlightOnOpen: r.highlightOnOpen ?? d.trim().length > 0,
      selectedId: r.selectedId,
      query: d,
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
function jx({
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
  preview: d,
  decorate: f,
  showPreview: h = !0,
  previewPlacement: m = "below",
  clearDecorationsOnBlur: g = !0,
  blockCommitOnError: y = !0,
  commitOnTab: v = !1,
  containEscape: x = !1,
  wrap: w = !1,
  maxLines: k = 6,
  bare: N = !1,
  leading: M,
  inputStyle: D,
  readOnly: T = !1,
  preserveEntryPrefix: S = !1,
  ariaLabel: E,
  placeholder: I,
  autoFocus: P = !1,
  className: V = "",
  inputClassName: q = "",
  panelWidth: J = "min(440px, calc(100vw - 16px))",
  menuMaxHeight: G = 280,
  onKeyDown: Q,
  onSelectionChange: K,
  onEditingDraftChange: re,
  testId: ue
}) {
  const xe = S ? String(e ?? "").trim() : kr(e), [$, Le] = oe(!1), [Ke, Ce] = oe(!1), [de, he] = oe(null), [, Ee] = oe(0), Ie = ee(() => he(null), []), F = C(null), U = C(null), W = C(null), ye = C(null), ve = C(null), ze = C(!1), we = C(a === !0), O = C(!1), be = C(a === !0), ae = C("stay"), $e = C(!1);
  $e.current = $;
  const _ = C(!1), te = C(null), fe = C(re);
  fe.current = re;
  const ce = Mr(), se = ui(), {
    draft: ke,
    setDraft: it,
    caret: ht,
    setCaret: We,
    draftRef: H,
    caretRef: pe,
    selectionRef: je,
    selectionDirRef: Fe,
    savedBrowserCaretRef: He,
    lastCommittedDraftRef: Gt,
    inputRef: wt,
    emitSelection: rn,
    syncCaret: Pt,
    focusAt: Lt,
    applyDraft: nt,
    resetDraft: Kt,
    commitDraft: Ze
  } = zv({
    initial: xe,
    value: e,
    readOnly: T,
    onCommit: n,
    onDraftChange: r,
    onSelectionChange: K,
    cancelRef: ze,
    clearDismissedDraft: Ie,
    preserveEntryPrefix: S
  }), Ot = ee((B) => {
    wt.current = B;
  }, [wt]);
  le(() => {
    if (!$ && !a) {
      const B = S ? String(e ?? "").trim() : kr(e);
      it(B), We(B.length), je.current = { start: B.length, end: B.length }, Fe.current = "none";
    }
  }, [e, $, S]), le(() => {
    if (T) {
      Le(!1), $e.current = !1;
      const B = S ? String(e ?? "").trim() : kr(e);
      it(B), We(B.length), je.current = { start: B.length, end: B.length }, Fe.current = "none";
    }
  }, [T, S]), le(() => {
    if (P && !T) {
      const B = wt.current;
      if (!B) return;
      B.focus(), B.setSelectionRange(ke.length, ke.length);
    }
  }, []), le(() => {
    const B = a === !0;
    we.current = B, be.current && !B && (he(null), Le(!0), Ee((Re) => Re + 1)), be.current && !B && O.current && (O.current = !1, requestAnimationFrame(() => {
      const Re = wt.current;
      if (!Re || !Re.isConnected) return;
      Re.focus();
      const Be = Math.min(He.current, Re.value.length);
      Re.setSelectionRange(Be, Be), je.current = { start: Be, end: Be }, Fe.current = "none", pe.current = Be, We(Be), K == null || K({ start: Be, end: Be, draft: H.current });
    })), be.current = B;
  }, [a]), le(() => {
    var Re;
    const B = !T && $ ? ke : null;
    te.current !== B && (te.current = B, (Re = fe.current) == null || Re.call(fe, B));
  }, [ke, $, T]), le(() => () => {
    var B;
    te.current !== null && (te.current = null, (B = fe.current) == null || B.call(fe, null));
  }, []);
  const kn = ee(() => {
    T || !s || (He.current = pe.current, we.current = !0, O.current = !0, s());
  }, [s, T]), pt = ee((B, Re) => {
    if (T) return H.current;
    const Be = H.current, ot = wt.current, Qe = ot && ot.ownerDocument.activeElement === ot ? ot.selectionStart ?? pe.current : pe.current, tt = Rv(Be, Qe, B, Re ?? null);
    return H.current = tt.next, pe.current = tt.caret, je.current = { start: tt.caret, end: tt.caret }, Fe.current = "none", He.current = tt.caret, it(tt.next), We(tt.caret), he(null), Gt.current = null, r == null || r(tt.next), K == null || K({ start: tt.caret, end: tt.caret, draft: tt.next }), requestAnimationFrame(() => {
      const Ht = wt.current;
      if (!Ht) return;
      Ht.focus();
      const vt = Math.min(tt.caret, Ht.value.length);
      Ht.setSelectionRange(vt, vt), rn({ start: vt, end: vt }, tt.next);
    }), tt.next;
  }, [rn, r, K, T]);
  Ds(t, () => ({
    insert(B, Re) {
      pt(B, Re ?? null);
    },
    focus() {
      requestAnimationFrame(() => {
        const B = wt.current;
        if (!B || !B.isConnected) return;
        B.focus();
        const Re = Math.min(pe.current, B.value.length);
        B.setSelectionRange(Re, Re);
      });
    },
    getDraft: () => H.current,
    getCaret: () => pe.current,
    getSelection: () => ({ ...je.current }),
    setDraft(B, Re, Be) {
      nt(B, Re, Be ?? "none");
    },
    focusAt(B, Re, Be) {
      Lt(B, Re, Be ?? "none");
    },
    dismissSuggestions() {
      he(H.current);
    },
    moveHighlight(B) {
      var Re;
      (Re = ve.current) == null || Re.moveHighlight(B);
    },
    activateHighlighted() {
      var B;
      return ((B = ve.current) == null ? void 0 : B.activateHighlighted()) ?? !1;
    }
  }), [nt, pt, Lt]);
  const Jt = (B) => {
    if (T) return;
    const Re = pt(B.insert, B.replaceRange ?? null);
    c == null || c(B, Re);
  }, Xt = Yu(ke, ht), Y = !T && $ && !a && !we.current && !Ke && de !== ke && l ? l({ draft: ke, caret: ht, fragment: Xt, empty: ke.length === 0 }) : null, Me = _e(
    () => ((Y == null ? void 0 : Y.items) ?? []).map(Lv),
    [Y]
  ), et = _e(
    () => ((Y == null ? void 0 : Y.groups) ?? []).map((B) => ({
      key: B.key,
      label: B.label,
      ...B.count !== void 0 ? { count: B.count } : {}
    })),
    [Y]
  ), dt = !!Y && Me.length > 0, Ct = (Y == null ? void 0 : Y.query) ?? "", Ye = `${(Y == null ? void 0 : Y.key) ?? ""}:${Ct}:${Me.map((B) => B.id).join("|")}`, qe = !T && ($ || a) && d ? d(ke) : null, mt = qe == null ? void 0 : qe.error, zt = _e(() => !f || T || mt || !ke ? [] : g && !$ && !a ? [] : Dv(ke, f(ke), { valid: !0 }), [a, g, f, ke, $, mt, T]), en = zt.some((B) => B.kind === "reference"), qt = !!(qe != null && qe.error) && qe.error === qe.result, gt = !!qe && (h || !!qe.error), Qt = m === "popover" && gt && !dt && !a, On = !!mt && (m === "below" ? gt : Qt), Pn = ee(() => {
    const B = wt.current, Re = ye.current, Be = W.current;
    if (!B || !Re || !Be) return;
    const ot = B.scrollLeft || 0, Qe = B.scrollTop || 0;
    if (Re.style.transform = `translate(${-ot}px, ${-Qe}px)`, B instanceof HTMLTextAreaElement) {
      const tt = getComputedStyle(Be), Ht = (parseFloat(tt.paddingLeft) || 0) + (parseFloat(tt.paddingRight) || 0), vt = Math.max(0, B.clientWidth - Ht);
      vt > 0 && (Re.style.width = `${vt}px`);
    }
  }, []), Wn = Kv({
    wrap: w,
    maxLines: k,
    draft: ke,
    inputRef: wt,
    fieldBoxRef: U,
    focusedRef: $e,
    selectionRef: je,
    selectionDirRef: Fe,
    inputClassName: q,
    bare: N,
    hasBrowserButton: !!s,
    syncMirrorScroll: Pn
  }), gn = Wn.useTextarea;
  at(() => {
    if (!en) return;
    Pn();
    const B = requestAnimationFrame(Pn);
    return () => cancelAnimationFrame(B);
  }, [en, ke, gn, w, $, Pn]);
  const z = (B) => {
    if (T) return;
    const Re = B.target, Be = w ? Re.value.replace(/[\r\n]+/g, " ") : Re.value, ot = Math.min(Re.selectionStart ?? Be.length, Be.length), Qe = Math.min(Re.selectionEnd ?? ot, Be.length);
    let tt = ot;
    if (he(null), Gt.current = null, !S && Be.startsWith("=")) {
      const vt = Be.slice(1), tn = Math.max(0, Math.min(vt.length, tt - 1));
      H.current = vt, pe.current = tn, je.current = { start: tn, end: tn }, Fe.current = "none", it(vt), We(tn), r == null || r(vt), K == null || K({ start: tn, end: tn, draft: vt }), o == null || o(), requestAnimationFrame(() => {
        const Ve = wt.current;
        if (!Ve) return;
        const er = Math.min(tn, Ve.value.length);
        Ve.setSelectionRange(er, er);
      });
      return;
    }
    tt = Math.max(0, Math.min(Be.length, tt));
    const Ht = Math.max(tt, Math.min(Be.length, Qe));
    H.current = Be, pe.current = tt, je.current = { start: tt, end: Ht }, Fe.current = pa(Re.selectionDirection), it(Be), We(tt), r == null || r(Be), K == null || K({ start: tt, end: Ht, draft: Be });
  }, Se = (B) => {
    var Re, Be, ot;
    if (T) {
      B.key === "Escape" && x && B.stopPropagation();
      return;
    }
    if (!(cn(B.nativeEvent) || Ke || _.current)) {
      if (Q) {
        const Qe = Oo(B.currentTarget), tt = {
          draft: H.current,
          selection: Qe,
          suggestionsOpen: dt,
          setDraft: (Ht, vt, tn) => {
            nt(Ht, vt, tn ?? "none");
          },
          focusAt: (Ht, vt, tn) => {
            Lt(Ht, vt, tn ?? "none");
          },
          dismissSuggestions: () => {
            he(H.current);
          }
        };
        if (Q(B, tt) === !0) return;
      }
      if (B.key === "F1" && s) {
        B.preventDefault(), B.stopPropagation(), kn();
        return;
      }
      if (dt) {
        if (B.key === "ArrowDown" || B.key === "ArrowUp") {
          B.preventDefault(), B.stopPropagation(), (Re = ve.current) == null || Re.moveHighlight(B.key === "ArrowDown" ? 1 : -1);
          return;
        }
        if ((B.key === "Enter" || B.key === "Tab") && !B.shiftKey && (Be = ve.current) != null && Be.activateHighlighted()) {
          B.preventDefault(), B.stopPropagation();
          return;
        }
        if (B.key === "Escape") {
          B.preventDefault(), B.stopPropagation(), he(ke);
          return;
        }
      }
      if (B.key === "Enter") {
        if (w && B.shiftKey) {
          B.preventDefault();
          return;
        }
        if (B.preventDefault(), B.stopPropagation(), mt && y) return;
        Ze("stay");
        return;
      }
      if (B.key === "Tab") {
        const Qe = B.shiftKey ? "shift-tab" : "tab";
        if (mt && y) {
          B.preventDefault();
          return;
        }
        v ? (B.preventDefault(), B.stopPropagation(), Ze(Qe)) : ae.current = Qe;
        return;
      }
      B.key === "Escape" && (B.preventDefault(), x && B.stopPropagation(), ze.current = !0, Gt.current = null, Kt(), i == null || i(), (ot = wt.current) == null || ot.blur());
    }
  }, Ae = () => {
    if (Wn.isSwapping() || we.current || a === !0) return;
    if ($e.current = !1, Le(!1), he(null), T) {
      Kt();
      return;
    }
    if (ze.current) {
      ze.current = !1;
      const ot = S ? String(e ?? "").trim() : kr(e);
      H.current = ot, pe.current = ot.length, je.current = { start: ot.length, end: ot.length }, Fe.current = "none", it(ot), We(ot.length);
      return;
    }
    if (Gt.current === H.current) return;
    const Re = ae.current;
    ae.current = "stay";
    const Be = d ? d(H.current) : null;
    Be != null && Be.error && y || Ze(Re);
  }, Ne = N ? "w-full min-w-0 border-0 bg-transparent p-0 font-sans text-xs leading-4 text-[color:var(--ui-input-text)] shadow-none outline-none" : Xn("md"), Ue = s ? { paddingRight: `${se.box + 8}px` } : {}, lt = en ? {
    color: "transparent",
    caretColor: (D == null ? void 0 : D.caretColor) ?? (D == null ? void 0 : D.color) ?? "var(--ui-input-text)"
  } : {}, ft = {
    ...D,
    ...Ue,
    ...lt,
    ...gn ? { resize: "none", overflowWrap: "anywhere", wordBreak: "break-word" } : {}
  }, Je = {
    ...D,
    ...Ue,
    background: "transparent",
    borderColor: "transparent",
    boxShadow: "none",
    outline: "none"
  }, Xe = gn ? { whiteSpace: "pre-wrap", overflowWrap: "anywhere", wordBreak: "break-word" } : { whiteSpace: "pre", width: "max-content" }, It = en ? {
    segments: zt,
    boxRef: W,
    innerRef: ye,
    boxClassName: `${Ne} ${q} pointer-events-none absolute inset-0 z-0 select-none overflow-hidden whitespace-pre border-transparent bg-transparent ${gn ? "whitespace-pre-wrap" : ""}`,
    boxStyle: Je,
    innerStyle: Xe
  } : null;
  return /* @__PURE__ */ A(
    "div",
    {
      "data-formula-input-root": !0,
      "data-formula-field": !0,
      ...ue ? { "data-testid": ue } : {},
      className: `relative inline-flex flex-col gap-1 ${V}`,
      onMouseDown: (B) => {
        B.target !== wt.current && B.preventDefault();
      },
      children: [
        /* @__PURE__ */ p(
          Bv,
          {
            anchorRef: F,
            fieldBoxRef: U,
            leading: M,
            useTextarea: gn,
            bare: N,
            fieldChrome: Ne,
            inputClassName: q,
            fieldInlineStyle: ft,
            mirror: It,
            input: {
              value: ke,
              readOnly: T,
              ariaLabel: E,
              placeholder: I,
              suggestionsOpen: dt,
              previewError: mt,
              previewDescribesError: On,
              errorId: ce,
              onChange: z,
              onKeyDown: Se,
              onKeyUp: Pt,
              onClick: Pt,
              onSelect: Pt,
              onScroll: Pn,
              onCompositionStart: () => {
                _.current = !0, Ce(!0), he(null);
              },
              onCompositionEnd: () => {
                _.current = !1, Ce(!1), Pt();
              },
              onFocus: () => {
                T || ($e.current = !0, Le(!0), he(null), Gt.current = null, ze.current = !1, a !== !0 && (we.current = !1), Pt());
              },
              onBlur: Ae
            },
            setInputNode: Ot,
            icon: se,
            showBookButton: !!s,
            readOnly: T,
            onBookClick: kn
          }
        ),
        m === "below" && gt && qe && /* @__PURE__ */ p(
          Gu,
          {
            preview: qe,
            errorId: ce,
            errorIsResult: qt,
            placement: "below"
          }
        ),
        /* @__PURE__ */ p(
          Ov,
          {
            open: Qt,
            anchorRef: F,
            preview: qe,
            errorId: ce,
            errorIsResult: qt
          }
        ),
        dt && Y && /* @__PURE__ */ p(
          Hv,
          {
            menuKey: Ye,
            menuRef: ve,
            anchorRef: F,
            suggestionResult: Y,
            searchItems: Me,
            searchGroups: et,
            panelWidth: J,
            menuMaxHeight: G,
            renderSuggestion: u,
            onSelectSuggestion: Jt,
            onDismiss: () => he(ke)
          }
        )
      ]
    }
  );
}
function _v(t) {
  return t === "error" ? "text-rose-500" : t === "warning" ? "text-amber-600" : "text-[color:var(--ui-text-faint)]";
}
function jv(t) {
  return t === "error" ? "text-rose-500" : t === "warning" ? "text-amber-600" : "text-[color:var(--ui-text-strong)]";
}
function Wx({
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
  width: d = "max-w-2xl",
  variant: f = "simple",
  allCategoryLabel: h = "All",
  showInsert: m = !0,
  onReferenceLine: g,
  onCopy: y,
  entryAction: v,
  readOnly: x = !1
}) {
  const [w, k] = oe(""), [N, M] = oe("all"), [D, T] = oe(null), [S, E] = oe(null), I = C(null), P = C(null), V = C(null), q = Mr().replace(/[^a-zA-Z0-9_-]/g, ""), J = _e(() => ({
    ...c ? { labels: c } : {},
    ...u ? { order: u } : {}
  }), [c, u]), G = _e(() => Uu(n, w), [n, w]), Q = _e(() => Rs(G, J), [J, G]), K = _e(() => Rs(n, J), [n, J]), re = _e(
    () => [
      { key: "all", label: h },
      ...K.map((O) => ({ key: O.key, label: O.label }))
    ],
    [K, h]
  ), ue = _e(() => {
    const O = { all: G.length };
    for (const be of G) {
      const ae = Qr(be);
      O[ae] = (O[ae] ?? 0) + 1;
    }
    return O;
  }, [G]), xe = _e(
    () => N === "all" ? G : G.filter((O) => Qr(O) === N),
    [N, G]
  ), $ = _e(
    () => xe.find((O) => O.key === D) ?? xe[0] ?? null,
    [D, xe]
  ), Le = $ ? xe.findIndex((O) => O.key === $.key) : -1, Ke = m && !!g;
  if (le(() => {
    t && (k(""), M("all"), T(null), E(null));
  }, [t]), le(() => {
    f === "book" && (!D && xe.length > 0 || D && xe.length > 0 && !xe.some((O) => O.key === D)) && T(xe[0].key);
  }, [D, f, xe]), le(() => {
    var be, ae;
    if (f !== "book" || Le < 0) return;
    const O = (be = P.current) == null ? void 0 : be.querySelector(`[data-formula-browser-index="${Le}"]`);
    (ae = O == null ? void 0 : O.scrollIntoView) == null || ae.call(O, { block: "nearest" });
  }, [N, w, Le, f]), le(() => () => {
    V.current && window.clearTimeout(V.current);
  }, []), !t) return null;
  const Ce = (O) => {
    O.disabled || r(O) === !1 || i && e();
  };
  if (f === "simple")
    return /* @__PURE__ */ p(
      To,
      {
        open: !0,
        onClose: e,
        title: o,
        icon: s,
        width: d,
        footer: /* @__PURE__ */ p(ys, { children: /* @__PURE__ */ p(sr, { variant: "ghost", onClick: e, children: "Close" }) }),
        children: /* @__PURE__ */ A("div", { className: "flex flex-col gap-3 p-4", "data-formula-browser": !0, "data-formula-browser-variant": "simple", children: [
          /* @__PURE__ */ p(
            "input",
            {
              type: "text",
              value: w,
              onChange: (O) => k(O.target.value),
              placeholder: a,
              "aria-label": "Search formula browser",
              spellCheck: !1,
              autoFocus: !0,
              className: `w-full ${Xn("md")}`,
              "data-formula-browser-search": !0
            }
          ),
          Q.length === 0 ? /* @__PURE__ */ p("p", { className: "py-6 text-center text-xs text-[color:var(--ui-text-muted)]", role: "status", children: l }) : /* @__PURE__ */ p("div", { className: "flex max-h-[55vh] flex-col gap-4 overflow-y-auto pr-1", "data-formula-browser-results": !0, children: Q.map((O) => /* @__PURE__ */ A("section", { "data-formula-browser-group": O.key, className: "flex flex-col gap-1", children: [
            /* @__PURE__ */ p("h3", { className: "px-1 text-[11px] font-semibold uppercase tracking-wide text-[color:var(--ui-text-muted)]", children: O.label }),
            /* @__PURE__ */ p("ul", { role: "list", className: "flex flex-col gap-0.5", children: O.entries.map((be) => /* @__PURE__ */ p("li", { children: /* @__PURE__ */ p(
              "button",
              {
                type: "button",
                disabled: be.disabled,
                "data-formula-browser-entry": be.key,
                onClick: () => Ce(be),
                className: "flex w-full items-start gap-3 rounded-[var(--ui-radius-btn)] px-2 py-1.5 text-left transition-colors hover:bg-[var(--ui-item-hover-bg)] disabled:opacity-40 disabled:pointer-events-none",
                children: /* @__PURE__ */ A("span", { className: "min-w-0 flex-1", children: [
                  /* @__PURE__ */ p("span", { className: "block truncate text-xs font-semibold text-[color:var(--ui-text-strong)]", children: be.label }),
                  be.detail && /* @__PURE__ */ p("span", { className: "block text-xs text-[color:var(--ui-text-muted)]", children: be.detail }),
                  be.example && /* @__PURE__ */ p("code", { className: "mt-0.5 block break-words text-[11px] text-[color:var(--ui-text-faint)]", children: be.example })
                ] })
              }
            ) }, be.key)) })
          ] }, O.key)) })
        ] })
      }
    );
  const de = (O) => v ? O.disabled ? "none" : v(O) : Pv(O, { showInsert: m, canReferenceLine: Ke }), he = (O) => {
    if (!O) return null;
    const be = de(O);
    if (be === "insert")
      return {
        kind: "insert",
        label: "Insert",
        icon: /* @__PURE__ */ p(Na, { className: "w-3.5 h-3.5", "aria-hidden": "true" })
      };
    if (be === "reference-line")
      return {
        kind: "reference",
        label: "Insert @",
        icon: /* @__PURE__ */ p(Na, { className: "w-3.5 h-3.5", "aria-hidden": "true" })
      };
    if (be === "copy") {
      const ae = S === O.key;
      return {
        kind: "copy",
        label: ae ? "Copied" : "Copy syntax",
        icon: ae ? /* @__PURE__ */ p(fr, { className: "w-3.5 h-3.5", "aria-hidden": "true" }) : /* @__PURE__ */ p(Il, { className: "w-3.5 h-3.5", "aria-hidden": "true" })
      };
    }
    return null;
  }, Ee = (O, be = he(O)) => {
    var ae;
    if (!(!O || !be)) {
      if (be.kind === "insert") {
        if (x || r(O) === !1) return;
        i && e();
        return;
      }
      if (be.kind === "reference") {
        if (x) return;
        g == null || g(), i && e();
        return;
      }
      if (be.kind === "copy") {
        const $e = O.copyText ?? O.insert ?? O.key;
        y ? y($e, O) : typeof navigator < "u" && ((ae = navigator.clipboard) != null && ae.writeText) && navigator.clipboard.writeText($e).catch(() => {
        }), E(O.key), V.current && window.clearTimeout(V.current), V.current = window.setTimeout(() => E(null), 1500);
      }
    }
  }, Ie = () => {
    var O;
    (O = I.current) == null || O.focus();
  }, F = (O) => {
    T(O.key), Ie();
  }, U = (O) => {
    if (xe.length === 0) return;
    const be = Le >= 0 ? Le : 0, ae = Math.max(0, Math.min(xe.length - 1, be + O));
    T(xe[ae].key);
  }, W = (O) => {
    if (!cn(O)) {
      if (O.key === "ArrowDown") {
        O.preventDefault(), U(1);
        return;
      }
      if (O.key === "ArrowUp") {
        O.preventDefault(), U(-1);
        return;
      }
      if (O.key === "Home" && O.target === I.current) {
        O.preventDefault(), xe.length > 0 && T(xe[0].key);
        return;
      }
      if (O.key === "End" && O.target === I.current) {
        O.preventDefault(), xe.length > 0 && T(xe[xe.length - 1].key);
        return;
      }
      if (O.key === "Enter") {
        if (O.target.tagName === "BUTTON") return;
        O.preventDefault(), Ee($);
      }
    }
  }, ye = (O) => `${q}-row-${O}`, ve = (O) => {
    var ae;
    const be = Qr(O);
    return ((ae = re.find(($e) => $e.key === be)) == null ? void 0 : ae.label) ?? be;
  }, ze = he($), we = $ ? /* @__PURE__ */ A(
    "div",
    {
      className: "flex min-h-0 flex-col overflow-y-auto scrollbar-custom border-t border-[color:var(--ui-border)] p-4 md:w-[260px] md:shrink-0 md:border-l md:border-t-0",
      "data-formula-browser-details": !0,
      children: [
        /* @__PURE__ */ p("div", { className: "text-[10px] font-semibold uppercase tracking-wider text-[color:var(--ui-text-faint)]", children: ve($) }),
        /* @__PURE__ */ p("h3", { className: "mt-1 break-words font-mono text-[13px] font-semibold leading-snug text-[color:var(--ui-text-strong)]", children: $.label }),
        $.result && /* @__PURE__ */ p(
          "p",
          {
            className: `mt-1 break-words text-[11.5px] leading-snug tabular-nums ${jv($.result.tone)}`,
            "data-formula-browser-result": !0,
            children: $.result.text
          }
        ),
        $.detail && /* @__PURE__ */ p("p", { className: "mt-2 break-words text-[12px] leading-relaxed text-[color:var(--ui-text-muted)]", children: $.detail }),
        $.example && /* @__PURE__ */ A(
          "div",
          {
            className: "mt-3 rounded-md border border-[color:var(--ui-border)] bg-[var(--ui-card-bg)] px-2.5 py-2",
            "data-formula-browser-example": !0,
            children: [
              /* @__PURE__ */ p("div", { className: "text-[9.5px] font-semibold uppercase tracking-wider text-[color:var(--ui-text-faint)]", children: "Example" }),
              /* @__PURE__ */ p("code", { className: "mt-1 block whitespace-pre-wrap break-words font-mono text-[11.5px] leading-snug text-[color:var(--ui-text-strong)]", children: $.example })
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
    To,
    {
      open: !0,
      onClose: e,
      title: o,
      icon: s,
      width: d,
      footer: /* @__PURE__ */ p(ys, { children: /* @__PURE__ */ A("div", { className: "flex w-full items-center gap-2", "data-formula-browser-footer": !0, children: [
        /* @__PURE__ */ A("div", { className: "hidden min-w-0 flex-1 items-center gap-3 text-[10.5px] text-[color:var(--ui-text-faint)] sm:flex", children: [
          /* @__PURE__ */ A("span", { children: [
            /* @__PURE__ */ p("kbd", { className: "font-sans", children: "↑↓" }),
            " Select"
          ] }),
          /* @__PURE__ */ A("span", { children: [
            /* @__PURE__ */ p("kbd", { className: "font-sans", children: "↵" }),
            " ",
            m ? "Insert" : "Copy"
          ] }),
          /* @__PURE__ */ A("span", { children: [
            /* @__PURE__ */ p("kbd", { className: "font-sans", children: "Esc" }),
            " Close"
          ] })
        ] }),
        /* @__PURE__ */ A("div", { className: "ml-auto flex items-center gap-2", children: [
          /* @__PURE__ */ p(sr, { variant: "ghost", onClick: e, children: "Close" }),
          ze && /* @__PURE__ */ A(
            sr,
            {
              variant: "hero",
              onClick: () => Ee($, ze),
              disabled: x && ze.kind !== "copy",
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
      children: /* @__PURE__ */ A(
        "div",
        {
          className: "flex h-[min(560px,72dvh)] min-h-0 flex-col outline-none",
          "data-formula-browser": !0,
          "data-formula-browser-variant": "book",
          onKeyDown: W,
          children: [
            /* @__PURE__ */ A("div", { className: "shrink-0 border-b border-[color:var(--ui-border)] px-4 py-3", children: [
              /* @__PURE__ */ p(
                "input",
                {
                  ref: I,
                  className: `${Xn("md")} w-full`,
                  value: w,
                  onChange: (O) => {
                    k(O.target.value), M("all"), T(null), E(null);
                  },
                  placeholder: a,
                  "aria-label": "Search formula browser",
                  role: "combobox",
                  "aria-expanded": "true",
                  "aria-controls": `${q}-listbox`,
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
                  onChange: (O) => M(O.target.value),
                  "aria-label": "Formula browser category",
                  className: `${Xn("sm")} w-full`,
                  "data-formula-browser-category-select": !0,
                  children: re.map((O) => /* @__PURE__ */ A("option", { value: O.key, children: [
                    O.label,
                    " (",
                    ue[O.key] ?? 0,
                    ")"
                  ] }, O.key))
                }
              ) })
            ] }),
            /* @__PURE__ */ A("div", { className: "sr-only", role: "status", "aria-live": "polite", "data-formula-browser-count": !0, children: [
              xe.length,
              " ",
              xe.length === 1 ? "result" : "results",
              w.trim() ? ` for ${w.trim()}` : ""
            ] }),
            /* @__PURE__ */ A("div", { className: "flex min-h-0 flex-1 flex-col md:flex-row", children: [
              /* @__PURE__ */ p(
                "nav",
                {
                  className: "hidden w-[150px] shrink-0 flex-col gap-0.5 overflow-y-auto border-r border-[color:var(--ui-border)] p-2 md:flex",
                  "aria-label": "Formula browser categories",
                  "data-formula-browser-categories": !0,
                  children: re.map((O) => {
                    const be = N === O.key;
                    return /* @__PURE__ */ A(
                      "button",
                      {
                        type: "button",
                        onClick: () => M(O.key),
                        "aria-pressed": be,
                        "data-formula-browser-category": O.key,
                        className: `flex h-8 shrink-0 items-center justify-between gap-2 rounded-md px-2.5 text-left text-[11.5px] ${be ? "bg-[var(--ui-item-hover-bg)] font-medium text-[color:var(--ui-text-strong)]" : "text-[color:var(--ui-text-muted)] hover:bg-[var(--ui-item-hover-bg)] hover:text-[color:var(--ui-text-strong)]"}`,
                        children: [
                          /* @__PURE__ */ p("span", { className: "truncate", children: O.label }),
                          /* @__PURE__ */ p("span", { className: "shrink-0 text-[10px] tabular-nums text-[color:var(--ui-text-faint)]", children: ue[O.key] ?? 0 })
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
                  ref: P,
                  className: "min-h-0 flex-1 overflow-y-auto scrollbar-custom p-1.5",
                  id: `${q}-listbox`,
                  role: "listbox",
                  "aria-label": "Formula browser results",
                  "data-formula-browser-results": !0,
                  children: xe.length === 0 ? /* @__PURE__ */ A("div", { className: "flex flex-col items-center gap-2.5 px-3 py-8 text-center", "data-formula-browser-empty": !0, children: [
                    /* @__PURE__ */ p("p", { className: "text-[12px] leading-relaxed text-[color:var(--ui-text-faint)]", children: w.trim() ? `No matches for “${w.trim()}”.` : l }),
                    w.trim() && /* @__PURE__ */ p(
                      "button",
                      {
                        type: "button",
                        onClick: () => {
                          k(""), M("all"), T(null), E(null), Ie();
                        },
                        className: "rounded-md border border-[color:var(--ui-border)] px-2.5 py-1 text-[11px] font-medium text-[color:var(--ui-text-strong)] hover:bg-[var(--ui-item-hover-bg)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ui-accent-focus)]",
                        children: "Clear search"
                      }
                    )
                  ] }) : xe.map((O, be) => {
                    var te, fe;
                    const ae = ($ == null ? void 0 : $.key) === O.key, $e = O.summary ?? ((te = O.result) == null ? void 0 : te.text) ?? "", _ = O.summaryTone ?? ((fe = O.result) == null ? void 0 : fe.tone) ?? "normal";
                    return /* @__PURE__ */ A(
                      "button",
                      {
                        type: "button",
                        id: ye(be),
                        role: "option",
                        "aria-selected": ae,
                        disabled: O.disabled,
                        "data-formula-browser-row": O.key,
                        "data-formula-browser-index": be,
                        "data-formula-browser-entry": O.key,
                        onClick: () => F(O),
                        onDoubleClick: () => Ee(O),
                        className: `flex h-[34px] w-full cursor-default select-none items-center gap-2 rounded-md px-2.5 text-left disabled:opacity-40 disabled:pointer-events-none ${ae ? "bg-[var(--ui-item-hover-bg)]" : "hover:bg-[var(--ui-item-hover-bg)]"}`,
                        children: [
                          /* @__PURE__ */ p(
                            "span",
                            {
                              className: "min-w-0 flex-1 truncate font-mono text-[12px] text-[color:var(--ui-text-strong)]",
                              title: O.label,
                              children: O.label
                            }
                          ),
                          $e && /* @__PURE__ */ p(
                            "span",
                            {
                              className: `max-w-[46%] shrink-0 truncate text-[11px] tabular-nums ${_v(_)}`,
                              title: $e,
                              children: $e
                            }
                          )
                        ]
                      },
                      O.key
                    );
                  })
                }
              ),
              we
            ] })
          ]
        }
      )
    }
  );
}
export {
  mn as ALL_COLUMNS_PRESET_ID,
  ii as ALL_COLUMNS_PRESET_NAME,
  Wt as Button,
  Yb as CardSection,
  Hs as CheckMark,
  ec as Checkbox,
  Ab as Checklist,
  Kb as ChromeHeader,
  Bb as ContentRow,
  vb as ContextMenu,
  xb as ContextMenuDivider,
  bb as ContextMenuItem,
  wb as ContextMenuSub,
  fa as DATE_TIME_SUPPORTED_OPERATORS,
  Zy as DEFAULT_STAT_EXCLUDED_ROLES,
  Tu as DRAG_ACTIVATION_DISTANCE,
  uf as DROPDOWN_MAX_HEIGHT,
  Eb as DatePicker,
  Sb as DialogProvider,
  Qg as DragGrip,
  _r as DropdownItem,
  Wi as DropdownMenu,
  uc as DropdownSubmenu,
  Ws as DropdownThemeContext,
  Wg as FONTS,
  $b as FloatingChrome,
  Tb as FloatingToggle,
  Vg as FontMenu,
  qb as FormatToolbar,
  Wx as FormulaBrowserDialog,
  jx as FormulaInput,
  By as GLIDE_ANNOTATION_FILL_GUARD,
  zy as GLIDE_ANNOTATION_KINDS,
  Fy as GLIDE_ANNOTATION_LANE,
  Oy as GLIDE_ANNOTATION_SEVERITIES,
  vy as GLIDE_COLUMN_STORE_PREFIX,
  ua as GLIDE_COLUMN_STORE_VERSION,
  Vy as GLIDE_FOCUS_QUIET_FILL,
  Rx as GhostValueText,
  Gy as GlideAnnotationIcon,
  wx as GlideAnnotationSummaryView,
  Ly as GlideColumnManagerDialog,
  kx as GlidePeekOverlay,
  mx as GlideViewMenu,
  rt as IS_COARSE,
  Zd as IS_TOUCH_CAPABLE,
  Vf as ItemManagerDropdown,
  Cb as LongPressMenuProvider,
  dr as MORPH_EASE,
  ln as MORPH_MS,
  zs as MORPH_OPACITY_MS,
  ji as MenuHighlightContext,
  ac as MenuSearchContext,
  To as Modal,
  ys as ModalFooter,
  sr as ModalFooterButton,
  Ub as MorphActionField,
  ry as MorphSearchField,
  Zl as NO_SELECTION_IDS,
  Vb as NumberInput,
  Gb as PickerField,
  lb as PopoutWindowContext,
  Wb as RICH_TEXT_STATE_IDLE,
  Ib as RadioList,
  jg as RichTextEditor,
  gx as RowDisclosureButton,
  Gg as SCRUB_PX_PER_STEP,
  $u as SearchMenu,
  Fb as SectionHeader,
  Ob as Seg,
  Mo as SelectionCheck,
  Ql as SelectionContext,
  nc as SelectionFooter,
  Ax as SelectionStatsBar,
  Hb as StructureControls,
  Us as SubmenuContext,
  yb as TAB_PILL,
  xh as TB_BTN,
  io as TB_BTN_ICON,
  wh as TB_DANGER,
  gc as TB_DIVIDER,
  kh as TB_INPUT,
  zb as TB_NUM,
  Nh as TB_PICKER,
  Rb as TB_ROW_LABEL,
  Sh as TB_SEG,
  Db as TB_TOGGLE,
  Lb as TB_TOGGLE_OFF,
  Pb as TB_TOGGLE_ON,
  tc as TabFace,
  mb as ThemeProvider,
  gb as ThemeScope,
  Eg as Token,
  Tg as TokenChipView,
  Lg as TokenCompounds,
  oo as ToolButton,
  br as Tooltip,
  Os as ZOOM_FROM,
  sx as activeGlideColumnPresetId,
  kv as addClockMinutes,
  Wu as applyCalendarOffset,
  ox as applyGlideColumnPreset,
  Ou as buildEditCommitBatch,
  cy as buildSearchMenuRows,
  Cy as builtInAllColumnsPreset,
  mf as buttonCloudOf,
  iy as canEditRecordItem,
  la as clampNumber,
  qu as clockMinutes,
  rf as cloneOverlayClose,
  ne as coarsePx,
  Sx as commitEditOperation,
  sy as composeEditedMultiText,
  rv as computeSelectionStats,
  uv as computeSelectionStatsChunked,
  Sf as countHidden,
  iv as countReducer,
  _x as createCatalogSuggestionProvider,
  Lx as createClockAdapter,
  Px as createDateAdapter,
  zx as createDurationAdapter,
  Nx as createEditSession,
  hl as defaultGlideColumnLayout,
  Tx as defaultSelectionStatReducers,
  dv as defaultSelectionStatView,
  ix as deleteGlideColumnPreset,
  yx as drawGlideAnnotationLane,
  Oi as editCellKey,
  lx as emptyGlideColumnStore,
  il as enterTarget,
  jb as escapeHtml,
  wv as formatClockTime,
  Mv as formatDateTimeOperator,
  Dx as formatDateValue,
  Sv as formatDurationValue,
  jy as formatGlideAnnotationCount,
  fl as formatPickerValues,
  Qr as formulaCatalogCategory,
  Rs as formulaCatalogGroups,
  Dv as formulaDecorationSegments,
  Yu as formulaFragmentAt,
  af as frameFromParts,
  Ll as getCoarseScale,
  _i as getDropdownClasses,
  hb as getHardwareKeyboard,
  fb as getLastPointerType,
  pv as ghostCanReset,
  $x as ghostOriginLabel,
  hv as ghostPresentation,
  mv as ghostResetLabel,
  fv as ghostValue,
  Ix as ghostValueFromLayer,
  Wy as glideAnnotationColor,
  qy as glideAnnotationLaneGeometry,
  Hy as glideAnnotationSeverity,
  My as glideColumnPresetList,
  ky as glideColumnReorderTargetIndex,
  dx as glideColumnStoreKey,
  si as glideColumnZoneKeys,
  zi as glideColumnZoneOfKey,
  wy as glideColumnZones,
  xx as glideFocusQuietFill,
  Ay as glidePresetNameError,
  Iy as glidePresetWidths,
  ax as groupGlideColumns,
  Ta as groupSelectionState,
  my as hasPickerMatch,
  Xn as inputCls,
  Rv as insertFormulaText,
  Zg as isDragActivated,
  hx as isGlideCellSelectable,
  bx as isGlideFocusQuietRow,
  cn as isImeConfirm,
  rh as isInteractiveElement,
  Wr as isLinkedBoundary,
  cb as isPhoneViewport,
  ps as isTouchLike,
  Fu as iterateSelectionCells,
  As as lastPickerSegment,
  Ts as linkedParentOf,
  ly as matchSearchItem,
  lv as maxReducer,
  sv as meanReducer,
  Cx as medianReducer,
  Ul as menuAttributesOf,
  Ki as menuThemeOf,
  av as minReducer,
  Zb as moveGlideColumn,
  $g as nearestChainEdge,
  cl as nearestDragTarget,
  Bl as nearestOverlayOrigin,
  Sy as nextGlideColumnMove,
  Lu as normalizeEditOperation,
  Pu as normalizeGlideAnnotationCount,
  da as normalizeGlideColumnSpecs,
  Cu as normalizeSpaces,
  _l as observeFrame,
  bn as orderByCatalogue,
  Yr as overlayMorphEnabled,
  vv as parseCalendarOffset,
  xv as parseClockInput,
  yv as parseDateInput,
  ha as parseDurationInput,
  cx as parseGlideColumnStore,
  ay as parseSearchTags,
  Cv as parseTypedMathInput,
  hy as pickerCommittedKeys,
  ur as pickerItemKey,
  Ru as pickerItemLabel,
  dy as pickerSegments,
  Ox as planDateTimeEntry,
  Bx as planDateTimeMath,
  Kx as planDateTimeMathAcrossTargets,
  Fx as planDateTimePaste,
  Xy as planEditOperation,
  nf as playOverlayClose,
  tf as playOverlayOpen,
  rl as preprocessTokenHtml,
  Ty as presetListFor,
  $v as previewTypedMath,
  cv as rangeReducer,
  Tr as readFrame,
  fx as remapGlideSpan,
  rx as renameGlideColumnPreset,
  Ny as reorderGlideColumn,
  tx as resetGlideColumnOrder,
  Rg as resolveCompoundArrow,
  Pv as resolveFormulaBrowserAction,
  Rn as resolveGlideColumns,
  vx as resolveGlideFocusRow,
  xr as resolvePickerSegment,
  dl as resolvePickerText,
  oy as resolveRecordEdit,
  Qb as revealGlideColumns,
  Zn as revealRowInScroller,
  sf as safeAreaInsets,
  or as sameSelection,
  Ng as sanitizeRichText,
  nx as saveGlideColumnPreset,
  Jg as scrubbedValue,
  Uu as searchFormulaCatalog,
  Ry as searchGlideColumns,
  Iu as searchMenuContent,
  pf as segModeOf,
  tv as selectionStatsRanges,
  ux as serializeGlideColumnStore,
  ub as setCoarseScale,
  ex as setGlideColumnFrozen,
  Ma as setSelected,
  xy as showAllGlideColumns,
  Jb as snapshotGlideColumnLayout,
  Hx as splitFormulaEntry,
  Ug as steppedValue,
  kr as stripFormulaEntryPrefix,
  _b as stripRichText,
  Cg as stripTokenWrappers,
  ov as sumReducer,
  _y as summarizeGlideAnnotations,
  Xb as toggleGlideColumn,
  kf as toggleSelected,
  Jn as tokenChainAt,
  qr as tokenChainAtBoundary,
  Ag as tokenIndexAt,
  Li as tokenKey,
  Ig as tokenLinkFlags,
  Dg as tokenSpaceMarkerRanges,
  Mx as uniqueCountReducer,
  gy as unknownPickerValues,
  db as useCoarse,
  Ho as useCoarseItemTap,
  Nt as useCoarseScale,
  cr as useCoarseSize,
  li as useCurrentDocument,
  Bi as useCurrentWindow,
  kb as useDialog,
  Ko as useDropdownPosition,
  qs as useDropdownTheme,
  Ex as useGlideSelectionStats,
  pb as useHardwareKeyboard,
  fc as useInputSize,
  Ys as useItemSize,
  Zt as useKitTheme,
  ef as useLastPointerType,
  Nb as useLongPressOptOut,
  Gs as useMenuHighlight,
  _f as useMenuSearch,
  di as useOverlayMorph,
  Ls as usePopoutWindow,
  hr as usePortalTarget,
  Gl as useRevealRowOnOpen,
  Xl as useSelection,
  Nf as useSelectionContext,
  bh as useSlidingPill,
  Mb as useTouchMode,
  ty as useVerticalDragReorder,
  ey as verticalDragTransforms,
  of as visualViewportBox,
  px as withGlideCellSelectable
};
