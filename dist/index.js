"use client";
var Ru = Object.defineProperty;
var Iu = (n, e, t) => e in n ? Ru(n, e, { enumerable: !0, configurable: !0, writable: !0, value: t }) : n[e] = t;
var zi = (n, e, t) => Iu(n, typeof e != "symbol" ? e + "" : e, t);
import { jsx as p, jsxs as I, Fragment as Mt } from "react/jsx-runtime";
import St, { useContext as An, createContext as $n, useState as ne, useEffect as se, useRef as N, useCallback as Q, useLayoutEffect as mt, useMemo as Ye, useId as Wr, useImperativeHandle as ps } from "react";
import * as yt from "@radix-ui/react-dropdown-menu";
import { Minus as Au, Check as vr, Search as pi, X as br, Pencil as $u, CopyPlus as nl, Trash2 as Go, RotateCcw as qr, Plus as bo, ChevronRight as ro, ChevronLeft as rl, ArrowUp as Du, ArrowDown as Lu, ChevronDown as En, Underline as Pu, Strikethrough as zu, RemoveFormatting as Ou, Link as Fu, ChevronUp as Bu, GripVertical as Ku, Info as Hu, Anchor as _u, Eye as Qi, Lock as ju, PinOff as Wu, Pin as qu, Columns3 as il, Copy as Vu, BookOpen as Yu } from "lucide-react";
import { computePosition as Uu, offset as ol, flip as sl, shift as al, size as Gu, useFloating as Ju, autoUpdate as Xu } from "@floating-ui/react-dom";
import * as or from "@radix-ui/react-dialog";
import { createPortal as xo, flushSync as Qu } from "react-dom";
import { mergeAttributes as Zu, ReactNodeViewRenderer as ed, NodeViewWrapper as td, useEditor as nd, EditorContent as rd } from "@tiptap/react";
import { PluginKey as Tn, Plugin as Hn, Selection as Fr, TextSelection as wn, NodeSelection as Vr, AllSelection as id } from "@tiptap/pm/state";
import { DecorationSet as Oi, Decoration as od } from "@tiptap/pm/view";
import sd from "@tiptap/starter-kit";
import ad from "@tiptap/extension-placeholder";
import { TextStyle as ld, FontFamily as cd, FontSize as ud } from "@tiptap/extension-text-style";
import dd from "@tiptap/extension-color";
import fd from "@tiptap/extension-link";
import hd from "@tiptap/extension-underline";
import pd from "@tiptap/suggestion";
import { Mention as md } from "@tiptap/extension-mention";
import { createRoot as gd } from "react-dom/client";
const yd = "[data-modal-stack]", vd = 'a[href], button, input, select, textarea, [tabindex], [contenteditable="true"], [role="button"], [role="link"], [role="menuitem"], [role="option"], [role="checkbox"], [role="radio"], [role="switch"], [role="tab"]', Jo = 'a[href], button:not(:disabled), input:not(:disabled), select:not(:disabled), textarea:not(:disabled), [tabindex]:not([tabindex="-1"]), [contenteditable="true"]', bd = 2, xd = 4, io = /* @__PURE__ */ new WeakMap();
function oo(n) {
  if (!n || typeof n != "object") return !1;
  const e = n;
  return e.nodeType === 1 && typeof e.closest == "function" && typeof e.querySelectorAll == "function" && !!e.ownerDocument;
}
function un(n) {
  if (!oo(n)) return !1;
  const e = n.ownerDocument.defaultView;
  if (e && typeof e.HTMLElement == "function")
    try {
      return n instanceof e.HTMLElement;
    } catch {
      return !1;
    }
  const t = n;
  return typeof t.focus == "function" && "style" in t;
}
function Fn(n) {
  var r;
  if (!un(n) || !n.isConnected) return !1;
  const e = n.ownerDocument;
  if (!e || n === e.body || n === e.documentElement) return !1;
  try {
    if (n.matches(":disabled") || n.closest('[hidden], [inert], [aria-hidden="true"]')) return !1;
  } catch {
    return !1;
  }
  const t = (r = e.defaultView) == null ? void 0 : r.getComputedStyle(n);
  return t && (t.display === "none" || t.visibility === "hidden") ? !1 : n.getClientRects().length > 0;
}
function ir(n, e) {
  if (!Fn(n)) return !1;
  try {
    n.focus();
  } catch {
    return !1;
  }
  return e.activeElement === n;
}
function mi(n) {
  if (!un(n) || !n.isConnected) return { next: [], prev: [] };
  const e = n.ownerDocument, t = Array.from(e.querySelectorAll(Jo)).filter((o) => un(o) && o !== n && !n.contains(o) && Fn(o)), r = [], i = [];
  for (const o of t) {
    const s = n.compareDocumentPosition(o);
    s & xd ? r.push(o) : s & bd && i.unshift(o);
  }
  return { next: r, prev: i };
}
function wd(n) {
  let e = null;
  if (oo(n))
    e = n;
  else if (n && typeof n == "object") {
    const r = n.parentElement;
    oo(r) && (e = r);
  }
  if (!e) return null;
  const t = e.closest(vd);
  return un(t) ? t : un(e) ? e : null;
}
function kd(n) {
  return io.get(n);
}
function Sd() {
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
function Ci(n) {
  let e = n ? kd(n) : void 0;
  if (e || (e = Sd(), n && io.set(n, e)), !n || typeof n.addEventListener != "function" || e.installed) return e;
  e.installed = !0;
  const t = (a) => ({
    el: a,
    seq: ++e.seq,
    ...mi(a)
  }), r = (a) => {
    e.lastRestore = null;
    const l = wd(a.target);
    e.pointer = l ? t(l) : null;
  }, i = (a) => {
    const l = a.target;
    un(l) && l !== n.body && (e.lastRestore = null, e.focused = t(l));
  }, o = () => Cd(n);
  n.addEventListener("pointerdown", r, !0), n.addEventListener("click", r, !0), n.addEventListener("focusin", i, !0);
  const s = n.defaultView;
  return s == null || s.addEventListener("pagehide", o), s == null || s.addEventListener("beforeunload", o), e.cleanup = () => {
    n.removeEventListener("pointerdown", r, !0), n.removeEventListener("click", r, !0), n.removeEventListener("focusin", i, !0), s == null || s.removeEventListener("pagehide", o), s == null || s.removeEventListener("beforeunload", o);
  }, e;
}
function Cd(n) {
  var t;
  if (!n) return;
  const e = io.get(n);
  if (e)
    try {
      (t = e.cleanup) == null || t.call(e);
    } finally {
      e.cleanup = null, e.installed = !1, e.pointer = null, e.focused = null, e.lastRestore = null, io.delete(n);
    }
}
typeof document < "u" && Ci(document);
function Nd(n, e) {
  var d, f;
  const t = Ci(n), r = (h) => un(h) && un(e) && e.contains(h), i = un(n.activeElement) && !r(n.activeElement) ? n.activeElement : null, o = i && Fn(i) ? i : null, s = i ? ((d = t.focused) == null ? void 0 : d.el) === i ? t.focused.seq : ((f = t.pointer) == null ? void 0 : f.el) === i ? t.pointer.seq : 0 : 0, a = [t.pointer, t.focused].filter((h) => !!h && !r(h.el)).sort((h, m) => m.seq - h.seq)[0];
  let l = null, c = [], u = [];
  return a && a.seq > s ? Fn(a.el) ? (l = a.el, { next: c, prev: u } = mi(l)) : (c = a.next, u = a.prev) : o ? (l = o, { next: c, prev: u } = mi(l)) : a && (c = a.next, u = a.prev), { doc: n, opener: l, next: c, prev: u, openSeq: ++t.openSeq };
}
function Ed(n, e) {
  const t = n.doc, r = Ci(t), i = un(t.activeElement) ? t.activeElement : null, o = !!i && oo(e) && e.contains(i), s = i && !o && Fn(i) ? i : null;
  if (s) {
    const f = r.lastRestore;
    if (!(!!f && f.el === s && n.openSeq < f.openSeq)) return "kept";
  }
  const a = (f) => (r.lastRestore = { el: f, openSeq: n.openSeq }, "restored");
  if (ir(n.opener, t)) return a(n.opener);
  for (const f of n.next)
    if (ir(f, t)) return a(f);
  for (const f of n.prev)
    if (ir(f, t)) return a(f);
  const l = Array.from(t.querySelectorAll(yd)).filter((f) => un(f) && f.getAttribute("data-state") === "open" && !!f.ownerDocument && f.ownerDocument === t), c = l[l.length - 1] ?? null;
  if (c) {
    const f = Array.from(c.querySelectorAll(Jo)).find(Fn) ?? null;
    if (ir(f, t)) return a(f);
    if (Fn(c) && ir(c, t)) return a(c);
  }
  const u = t.querySelector('main, [role="main"]');
  if (un(u) && Fn(u)) {
    if (ir(u, t)) return a(u);
    const f = u.hasAttribute("tabindex");
    f || u.setAttribute("tabindex", "-1");
    let h = !1;
    try {
      u.focus(), h = t.activeElement === u;
    } catch {
      h = !1;
    }
    if (h)
      return f || u.addEventListener("blur", () => u.removeAttribute("tabindex"), { once: !0 }), a(u);
    f || u.removeAttribute("tabindex");
  }
  const d = Array.from(t.querySelectorAll(Jo)).find(Fn) ?? null;
  return ir(d, t) ? a(d) : "none";
}
const ms = $n(null), Md = ms.Provider;
function Td({ value: n, children: e }) {
  return n != null && n.document && Ci(n.document), /* @__PURE__ */ p(Md, { value: n, children: e });
}
const lv = Object.assign(ms, {
  Provider: Td
});
function gs() {
  const n = An(ms);
  return n != null && n.document && Ci(n.document), n;
}
function ei() {
  const n = gs();
  return n ? n.document.body : null;
}
function wo() {
  const n = gs();
  return n ? n.document : typeof document < "u" ? document : null;
}
function Ni() {
  return gs() ?? (typeof window < "u" ? window : null);
}
const ti = typeof window < "u", nt = ti && window.matchMedia("(pointer: coarse)").matches, Rd = ti && (window.matchMedia("(any-pointer: coarse)").matches || navigator.maxTouchPoints > 0);
function cv() {
  return ti && window.matchMedia("(max-width: 600px)").matches;
}
let ko = 0.5;
const gi = /* @__PURE__ */ new Set();
function uv(n) {
  ko = Math.max(0, Math.min(1, n)), gi.forEach((e) => e());
}
function ll() {
  return ko;
}
function dv() {
  const [, n] = ne(0);
  return se(() => {
    const e = () => n((t) => t + 1);
    return gi.add(e), () => {
      gi.delete(e);
    };
  }, []), nt && ko > 0;
}
function bt() {
  const [, n] = ne(0);
  return se(() => {
    const e = () => n((t) => t + 1);
    return gi.add(e), () => {
      gi.delete(e);
    };
  }, []), ko;
}
function J(n, e, t) {
  return nt ? Math.round(n + (e - n) * t) : n;
}
function Jn(n, e) {
  const t = bt();
  return nt && t > 0 ? {
    padding: `${J(n.py, e.py, t)}px ${J(n.px, e.px, t)}px`,
    fontSize: `${J(n.fs, e.fs, t)}px`
  } : { padding: `${n.py}px ${n.px}px`, fontSize: `${n.fs}px` };
}
function Ei() {
  const n = bt(), e = nt && n > 0;
  return {
    box: e ? J(28, 36, n) : 20,
    icon: e ? J(16, 20, n) : 14
  };
}
function Xo(n) {
  return n === "touch" || n === "pen";
}
let Lr = null;
const Qo = /* @__PURE__ */ new Set();
ti && window.addEventListener("pointerdown", (n) => {
  Lr = n.pointerType, Qo.forEach((e) => e());
}, !0);
function fv() {
  return Lr;
}
function Id() {
  const [, n] = ne(0), e = N(Lr);
  return se(() => {
    const t = () => {
      e.current !== Lr && (e.current = Lr, n((r) => r + 1));
    };
    return Qo.add(t), () => {
      Qo.delete(t);
    };
  }, []), Lr;
}
const cl = ["(any-hover: hover)", "(any-pointer: fine)"];
function ul() {
  return ti ? cl.some((n) => window.matchMedia(n).matches) : !1;
}
let so = ul();
const Zo = /* @__PURE__ */ new Set();
function sa(n) {
  so !== n && (so = n, Zo.forEach((e) => e()));
}
var tl;
if (ti) {
  const n = () => sa(ul());
  for (const s of cl) {
    const a = window.matchMedia(s);
    (tl = a.addEventListener) == null || tl.call(a, "change", n);
  }
  window.addEventListener("focus", n), document.addEventListener("visibilitychange", n);
  const e = window.setInterval(() => {
    document.visibilityState === "visible" && n();
  }, 2e3);
  window.addEventListener("pagehide", () => window.clearInterval(e)), window.addEventListener("keydown", (s) => {
    s.isComposing || s.keyCode !== 229 && (s.key === "Enter" || s.key === "Backspace" || s.key === "Process" || s.key === "Unidentified" || sa(!0));
  });
  let t = null, r = null;
  const i = "__penClick", o = /* @__PURE__ */ new Set(["color", "file", "date", "datetime-local", "month", "time", "week"]);
  window.addEventListener("pointerdown", (s) => {
    s.pointerType !== "pen" || s.button !== 0 || (t = { x: s.clientX, y: s.clientY });
  }, !0), window.addEventListener("pointerup", (s) => {
    if (s.pointerType !== "pen") return;
    const a = t;
    if (t = null, !a || Math.hypot(s.clientX - a.x, s.clientY - a.y) > 8) return;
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
function hv() {
  return so;
}
function pv() {
  const [, n] = ne(0);
  return se(() => {
    const e = () => n((t) => t + 1);
    return Zo.add(e), () => {
      Zo.delete(e);
    };
  }, []), so;
}
const Jt = 220, Qn = "cubic-bezier(0.32, 0.72, 0, 1)", ys = 170, vs = 0.94;
function dl(n, e) {
  return `translate(${e.left - n.left}px, ${e.top - n.top}px) scale(${e.width / n.width}, ${e.height / n.height})`;
}
function Br(n) {
  return n === !1 || typeof window > "u" ? !1 : !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
function ao(n, e, t, r) {
  const i = ++n.current, o = e.getBoundingClientRect();
  e.style.transition = "none", e.style.transform = dl(o, t), e.style.transformOrigin = "0 0", e.getBoundingClientRect(), requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      n.current === i && (e.style.transition = `transform ${Jt}ms ${Qn}, opacity 180ms ease`, e.style.transform = "none", window.setTimeout(() => {
        n.current === i && (e.style.transition = "", e.style.transform = "", e.style.transformOrigin = "", r == null || r());
      }, Jt + 80));
    });
  });
}
function fl(n, e) {
  const t = e.left + e.width / 2, r = e.top + e.height / 2;
  return {
    x: t < n.left ? 0 : t > n.left + n.width ? 1 : 0.5,
    y: r < n.top ? 0 : r > n.top + n.height ? 1 : 0.5
  };
}
function hl(n, e) {
  const t = (e == null ? void 0 : e()) ?? null;
  if (!t) return { x: 0.5, y: 0.5 };
  const r = n.getBoundingClientRect();
  return fl({ left: r.left, top: r.top, width: r.width, height: r.height }, t);
}
function Ad(n, e, t, r) {
  const i = ++n.current;
  e.style.visibility = "", e.style.pointerEvents = "", e.style.transition = "none", e.style.transformOrigin = "50% 50%", e.style.transform = `scale(${vs})`, e.style.opacity = "0", e.getBoundingClientRect(), requestAnimationFrame(() => {
    n.current === i && requestAnimationFrame(() => {
      if (n.current !== i) return;
      const o = hl(e, t);
      e.style.transformOrigin = `${o.x * 100}% ${o.y * 100}%`, e.style.transition = `transform ${Jt}ms ${Qn}, opacity ${ys}ms ease`, e.style.transform = "none", e.style.opacity = "", window.setTimeout(() => {
        n.current === i && (e.style.transition = "", e.style.transform = "", e.style.transformOrigin = "", e.style.opacity = "", r == null || r());
      }, Jt + 60);
    });
  });
}
function $d(n, e, t, r) {
  const i = ++n.current, o = { transition: e.style.transition, transform: e.style.transform, transformOrigin: e.style.transformOrigin, opacity: e.style.opacity, pointerEvents: e.style.pointerEvents, visibility: e.style.visibility }, s = hl(e, t);
  e.style.transition = `transform ${Jt}ms ${Qn}, opacity ${ys}ms ease`, e.style.transformOrigin = `${s.x * 100}% ${s.y * 100}%`, e.style.transform = `scale(${vs})`, e.style.opacity = "0", e.style.pointerEvents = "none", window.setTimeout(() => {
    n.current === i && (e.style.visibility = "hidden", r == null || r(), requestAnimationFrame(() => {
      n.current !== i || e.isConnected || (e.style.transition = o.transition, e.style.transform = o.transform, e.style.transformOrigin = o.transformOrigin, e.style.opacity = o.opacity, e.style.pointerEvents = o.pointerEvents, e.style.visibility = o.visibility);
    }));
  }, Jt + 60);
}
function Dd(n, e, t) {
  const r = n.cloneNode(!0), i = n.getBoundingClientRect(), o = i.width > 0 || i.height > 0 ? i : t ?? i;
  r.setAttribute("data-morph-clone", ""), r.setAttribute("aria-hidden", "true"), r.style.pointerEvents = "none", r.style.position = "fixed", r.style.left = `${o.left}px`, r.style.top = `${o.top}px`, r.style.margin = "0", r.style.visibility = "visible", r.style.transition = "none";
  const s = (e == null ? void 0 : e()) ?? null, a = s ? fl({ left: o.left, top: o.top, width: o.width, height: o.height }, s) : { x: 0.5, y: 0.5 };
  r.style.transformOrigin = `${a.x * 100}% ${a.y * 100}%`, n.ownerDocument.body.appendChild(r), r.getBoundingClientRect(), requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      r.isConnected && (r.style.transition = `transform ${Jt}ms ${Qn}, opacity ${ys}ms ease`, r.style.transform = `scale(${vs})`, r.style.opacity = "0", window.setTimeout(() => {
        r.isConnected && r.remove();
      }, Jt + 60));
    });
  });
}
function So(n) {
  const e = N(null), [t, r] = ne(!1), i = N(null), o = N(0), s = Q((m) => {
    if (n.ref && (n.ref.current = m), m) {
      o.current = 0, e.current = m;
      const y = m.getBoundingClientRect();
      (y.width > 0 || y.height > 0) && (i.current = { left: y.left, top: y.top, width: y.width, height: y.height }), r(!0);
      return;
    }
    const g = e.current, v = ++o.current;
    queueMicrotask(() => {
      v === o.current && e.current === g && (e.current = null, r(!1), !(!g || !n.cloneOnUnmount || !l.current) && g.style.visibility !== "hidden" && Br(f.current) && Dd(g, u.current, i.current));
    });
  }, []), a = Q(() => {
    const m = e.current;
    if (!m || getComputedStyle(m).transform !== "none") return;
    const g = m.getBoundingClientRect();
    (g.width > 0 || g.height > 0) && (i.current = { left: g.left, top: g.top, width: g.width, height: g.height });
  }, []), l = N(n.visible);
  l.current = n.visible;
  const c = N(n.visible), u = N(n.anchor ?? null);
  u.current = n.anchor ?? null;
  const d = N(n.onClosed);
  d.current = n.onClosed;
  const f = N(n.morph !== !1);
  f.current = n.morph !== !1;
  const h = N(0);
  return mt(() => {
    if (!t || !l.current || !Br(f.current)) return;
    const m = e.current;
    m && Ad(h, m, u.current);
  }, [t, n.visible]), se(() => {
    if (!t || !l.current) return;
    let m = 0;
    const g = () => {
      m = 0, a(), m = requestAnimationFrame(g);
    };
    return m = requestAnimationFrame(g), () => {
      m && cancelAnimationFrame(m);
    };
  }, [t, a]), mt(() => {
    var v;
    const m = c.current;
    if (c.current = n.visible, n.visible || !m) return;
    const g = e.current;
    if (!g || !Br(f.current)) {
      (v = d.current) == null || v.call(d);
      return;
    }
    $d(h, g, u.current, () => {
      var y;
      return (y = d.current) == null ? void 0 : y.call(d);
    });
  }, [n.visible]), se(() => {
    if (!t || !l.current) return;
    const m = (g) => {
      const v = e.current;
      v && v.contains(g.target) && g.stopImmediatePropagation();
    };
    return document.addEventListener("wheel", m, { capture: !0 }), () => document.removeEventListener("wheel", m, { capture: !0 });
  }, [t]), se(() => {
    if (!t || !l.current) return;
    const m = (g) => {
      const v = e.current;
      v && v.contains(g.target) && g.stopImmediatePropagation();
    };
    return document.addEventListener("touchmove", m, { capture: !0 }), () => document.removeEventListener("touchmove", m, { capture: !0 });
  }, [t]), s;
}
function Ld(n) {
  const e = n.visualViewport;
  return e ? { x: e.offsetLeft, y: e.offsetTop, width: e.width, height: e.height } : { x: 0, y: 0, width: n.innerWidth, height: n.innerHeight };
}
function Fi(n, e) {
  const t = getComputedStyle(n.documentElement).getPropertyValue(e).trim(), r = Number.parseFloat(t);
  return Number.isFinite(r) ? r : 0;
}
function Pd(n) {
  return n ? {
    left: Fi(n, "--ui-safe-area-left"),
    right: Fi(n, "--ui-safe-area-right"),
    top: Fi(n, "--ui-safe-area-top"),
    bottom: Fi(n, "--ui-safe-area-bottom")
  } : { left: 0, right: 0, top: 0, bottom: 0 };
}
function zd(n, e, t, r = 1) {
  const i = {
    x: t.left,
    y: t.top,
    width: Math.max(0, e.width - t.left - t.right),
    height: Math.max(0, e.height - t.top - t.bottom)
  }, o = Math.max(n.x, i.x), s = Math.max(n.y, i.y), a = Math.min(n.x + n.width, i.x + i.width), l = Math.min(n.y + n.height, i.y + i.height), c = {
    x: o,
    y: s,
    width: Math.max(0, a - o),
    height: Math.max(0, l - s)
  };
  return { visual: n, layout: e, safe: t, usable: c, scale: r > 0 ? r : 1 };
}
function pr(n) {
  var o;
  const e = Ld(n), t = { x: 0, y: 0, width: n.innerWidth, height: n.innerHeight }, r = Pd(n.document), i = typeof ((o = n.visualViewport) == null ? void 0 : o.scale) == "number" && n.visualViewport.scale > 0 ? n.visualViewport.scale : 1;
  return zd(e, t, r, i);
}
function pl(n) {
  const e = (a) => Math.round(a), t = (a) => Math.round(a * 100) / 100, { visual: r, layout: i, safe: o, usable: s } = n;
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
    t(n.scale)
  ].join("|");
}
const di = /* @__PURE__ */ new WeakMap();
function Od(n, e) {
  const t = di.get(n);
  if (!t) return;
  t.raf = 0;
  const r = pr(n), i = pl(r);
  if (i !== t.lastKey) {
    t.lastKey = i;
    for (const o of [...e]) o(r);
  }
}
function Fd(n) {
  const e = /* @__PURE__ */ new Set(), t = pr(n), r = {
    refs: 0,
    callbacks: e,
    lastKey: pl(t),
    raf: 0,
    cleanup: () => {
    }
  }, i = () => {
    if (r.raf) return;
    const a = typeof n.requestAnimationFrame == "function" ? n.requestAnimationFrame.bind(n) : (l) => setTimeout(() => l(Date.now()), 0);
    r.raf = a(() => Od(n, e));
  }, o = n.visualViewport, s = n.document;
  return o == null || o.addEventListener("resize", i), o == null || o.addEventListener("scroll", i), n.addEventListener("resize", i), n.addEventListener("orientationchange", i), n.addEventListener("pageshow", i), s == null || s.addEventListener("focusin", i, !0), s == null || s.addEventListener("focusout", i, !0), r.cleanup = () => {
    o == null || o.removeEventListener("resize", i), o == null || o.removeEventListener("scroll", i), n.removeEventListener("resize", i), n.removeEventListener("orientationchange", i), n.removeEventListener("pageshow", i), s == null || s.removeEventListener("focusin", i, !0), s == null || s.removeEventListener("focusout", i, !0), r.raf && (typeof n.cancelAnimationFrame == "function" ? n.cancelAnimationFrame(r.raf) : clearTimeout(r.raf));
  }, di.set(n, r), r;
}
function ml(n, e) {
  let t = di.get(n);
  return t || (t = Fd(n)), t.refs += 1, t.callbacks.add(e), e(pr(n)), () => {
    const r = di.get(n);
    r && (r.callbacks.delete(e), r.refs = Math.max(0, r.refs - 1), !(r.refs > 0) && (r.cleanup(), di.delete(n)));
  };
}
const Bd = 384;
function gl({
  anchorRef: n,
  panelRef: e,
  open: t,
  contentRef: r,
  anchorRectRef: i,
  gap: o = 4,
  padding: s = 8,
  maxHeight: a,
  minHeight: l = 32,
  onPosition: c
}) {
  const u = Ni(), d = N(u);
  d.current = u;
  const f = N(c);
  f.current = c, mt(() => {
    if (!t) return;
    let h = 0, m = !1;
    const g = () => {
      h || (h = requestAnimationFrame(v));
    }, v = () => {
      if (h = 0, m) return;
      const F = d.current, M = n.current, w = e.current;
      if (!F || !M || !w || !w.isConnected) return;
      const A = (r == null ? void 0 : r.current) ?? w, D = pr(F).usable, $ = a ?? Number.POSITIVE_INFINITY, q = Math.min(l, $), _ = Math.max(0, w.offsetHeight - A.offsetHeight), oe = Math.max(q, Math.ceil(A.scrollHeight + _)), le = Math.min(oe, $);
      w.style.maxHeight = `${le}px`;
      let ce = le;
      const P = i == null ? void 0 : i.current;
      Uu(P ? {
        getBoundingClientRect: () => ({
          left: P.left,
          top: P.top,
          width: P.width,
          height: P.height,
          right: P.left + P.width,
          bottom: P.top + P.height,
          x: P.left,
          y: P.top,
          toJSON: () => {
          }
        })
      } : M, w, {
        strategy: "fixed",
        placement: "bottom-start",
        middleware: [
          ol(o),
          sl({ boundary: D, padding: s, fallbackStrategy: "bestFit" }),
          al({ boundary: D, padding: s, mainAxis: !1 }),
          Gu({
            boundary: D,
            padding: s,
            apply({ availableHeight: V }) {
              ce = Math.max(q, Math.floor(Math.min($, V))), w.style.maxHeight = `${ce}px`;
            }
          })
        ]
      }).then(({ x: V, y: ye, placement: T }) => {
        m || !Number.isFinite(V) || !Number.isFinite(ye) || f.current({
          top: Math.round(ye),
          left: Math.round(V),
          maxH: ce,
          side: T.startsWith("top") ? "top" : "bottom",
          ready: !0
        });
      });
    };
    v();
    const y = d.current, x = (y == null ? void 0 : y.document) ?? null, S = (F) => {
      const M = F ?? (y ? pr(y) : null);
      M && M.scale > 1 || g();
    }, k = (F) => {
      var w, A;
      const M = F.target;
      M && ((w = e.current) != null && w.contains(M) || (A = r == null ? void 0 : r.current) != null && A.contains(M)) || g();
    }, E = y ? ml(y, S) : () => {
    };
    x == null || x.addEventListener("scroll", k, { capture: !0, passive: !0 });
    let C = null;
    return typeof ResizeObserver < "u" && (C = new ResizeObserver(() => g()), n.current && C.observe(n.current), e.current && C.observe(e.current), r != null && r.current && C.observe(r.current)), () => {
      m = !0, h && cancelAnimationFrame(h), E(), x == null || x.removeEventListener("scroll", k, { capture: !0 }), C == null || C.disconnect();
    };
  }, [t, n, e, r, i, o, s, a, l]);
}
const Kd = 14, Hd = 900, yl = 1e3;
let Ar = { at: 0, target: null, x: 0, y: 0 };
typeof document < "u" && document.addEventListener("pointerdown", (n) => {
  Ar = { at: Date.now(), target: n.target, x: n.clientX, y: n.clientY };
}, !0);
const _d = 12;
function vl(n, e) {
  const t = Date.now() - Ar.at < yl, r = Math.hypot(e.clientX - Ar.x, e.clientY - Ar.y) <= _d, i = !!Ar.target && n.contains(Ar.target);
  return nt && t && r && !i;
}
function bl() {
  const n = N(!1);
  return { onClick: (r) => {
    const i = r.currentTarget;
    n.current = !!i && vl(i, r);
  }, takeGhost: () => {
    const r = n.current;
    return n.current = !1, r;
  } };
}
function Co(n, e = !1) {
  const t = bl(), r = N(null), i = N(0), o = (u, d, f) => {
    let h = 0;
    const m = () => {
      u.removeEventListener("click", g, !0), u.removeEventListener("pointerdown", v, !0), h && window.clearTimeout(h);
    }, g = (y) => {
      if (Math.hypot(y.clientX - d, y.clientY - f) > 14) {
        m();
        return;
      }
      y.preventDefault(), y.stopImmediatePropagation(), m();
    }, v = () => m();
    u.addEventListener("click", g, !0), u.addEventListener("pointerdown", v, !0), h = window.setTimeout(m, 600);
  }, s = (u) => {
    !nt || e || u.pointerType !== "touch" || (r.current = { x: u.clientX, y: u.clientY, t: Date.now(), doc: u.currentTarget.ownerDocument });
  }, a = (u) => {
    if (!nt || e || u.pointerType !== "touch") return;
    const d = r.current;
    if (r.current = null, !d) return;
    if (Math.hypot(u.clientX - d.x, u.clientY - d.y) > Kd) {
      o(d.doc, u.clientX, u.clientY);
      return;
    }
    if (Date.now() - d.t > Hd) return;
    i.current = Date.now();
    const f = u.currentTarget;
    n(), f.click(), o(d.doc, u.clientX, u.clientY);
  }, l = () => {
    r.current = null;
  }, c = () => Date.now() - i.current < yl;
  return {
    onPointerDown: s,
    onPointerUp: a,
    onPointerCancel: l,
    onClick: t.onClick,
    takeGhost: t.takeGhost,
    suppressSelect: c
  };
}
let Tr = null;
function xl(n) {
  return Tr == null || Tr(), Tr = n, () => {
    Tr === n && (Tr = null);
  };
}
const wl = $n(null);
function bs(n, e) {
  const t = n.mode ?? (e == null ? void 0 : e.mode) ?? "dark", r = n.surface ?? (e == null ? void 0 : e.surface) ?? "neutral", i = n.context ?? (e == null ? void 0 : e.context) ?? "surface", o = n.accent ?? (e == null ? void 0 : e.identityAccent) ?? "zinc", s = n.accent !== void 0 && n.surface === void 0 && n.context === void 0;
  return { mode: t, accent: i === "chrome" || r === "accent" || s ? o : "zinc", identityAccent: o, surface: r, context: i };
}
function xs({ theme: n, children: e }) {
  return /* @__PURE__ */ p(wl.Provider, { value: n, children: e });
}
function mv({ mode: n, accent: e, surface: t, context: r, children: i }) {
  const o = en();
  return /* @__PURE__ */ p(xs, { theme: bs({ mode: n, accent: e, surface: t, context: r }, o), children: i });
}
function gv({ mode: n, accent: e, surface: t, context: r, children: i, className: o, style: s }) {
  const a = en(), l = bs({ mode: n, accent: e, surface: t, context: r }, a);
  return /* @__PURE__ */ p(xs, { theme: l, children: /* @__PURE__ */ p(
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
function en() {
  return An(wl);
}
function No(n, e = "dark") {
  return n ? n.context === "surface" ? n.mode : n.mode === "light" ? "light" : n.accent === "emerald" ? "emerald" : n.accent === "blue" ? "blue" : "dark" : e;
}
function kl(n, e) {
  if (n)
    return (n === "light" || n === "dark") && e ? {
      theme: n,
      attrs: { "data-theme": n, "data-mode": n, "data-accent": e.accent }
    } : { theme: n, attrs: { "data-theme": n } };
  if (!e) return { theme: "dark", attrs: { "data-theme": "dark" } };
  if (e.context === "chrome") {
    const t = No(e);
    return { theme: t, attrs: { "data-theme": t } };
  }
  return { theme: e.mode, attrs: { "data-mode": e.mode, "data-accent": e.accent } };
}
function jd(n, e = "light") {
  return (n == null ? void 0 : n.mode) ?? e;
}
function Wd(n) {
  return !n || n.context !== "chrome" && n.surface !== "accent" ? !1 : n.accent === "emerald" ? "emerald" : n.accent === "blue";
}
function qd(n) {
  const t = n.getBoundingClientRect().top + n.clientTop;
  return { top: t, bottom: t + n.clientHeight };
}
function Vd(n, e, t, r) {
  let i = e;
  const o = n.querySelectorAll("[data-sticky-header], [data-submenu-back]");
  for (const s of o) {
    if (s === r || s.contains(r) || r.contains(s) || getComputedStyle(s).position !== "sticky") continue;
    const a = s.getBoundingClientRect();
    a.width <= 0 || a.height <= 0 || a.top <= e + 1 && a.bottom > e && (i = Math.max(i, Math.min(a.bottom, t)));
  }
  return i;
}
function Yd(n, e) {
  const t = n.closest("[data-sticky-header]");
  return !t || !e.contains(t) ? null : getComputedStyle(t).position === "sticky" ? t : null;
}
function Ud(n) {
  let e = n.parentElement;
  for (; e; ) {
    if (e.scrollHeight > e.clientHeight) {
      const t = getComputedStyle(e).overflowY;
      if (t === "auto" || t === "scroll" || t === "overlay") return e;
    }
    e = e.parentElement;
  }
  return null;
}
function Kn(n, e = "nearest", t) {
  var v;
  if (!n) return;
  const r = n.ownerDocument.defaultView;
  if (r && typeof ((v = r.visualViewport) == null ? void 0 : v.scale) == "number" && r.visualViewport.scale > 1) return;
  const i = t ?? Ud(n);
  if (!i || !i.contains(n)) return;
  const o = qd(i), s = Yd(n, i), a = () => s ? o.top : Vd(i, o.top, o.bottom, n);
  if (e === "center") {
    const y = n.getBoundingClientRect();
    i.scrollTop += y.top + y.height / 2 - (o.top + (o.bottom - o.top) / 2);
    for (let x = 0; x < 3; x++) {
      const S = n.getBoundingClientRect(), k = a();
      if (S.top < k - 0.5) i.scrollTop -= k - S.top;
      else if (S.bottom > o.bottom + 0.5) i.scrollTop += S.bottom - o.bottom;
      else break;
    }
    return;
  }
  const l = getComputedStyle(n), c = parseFloat(l.scrollMarginBlockStart || l.scrollMarginTop || "0") || 0, u = parseFloat(l.scrollMarginBlockEnd || l.scrollMarginBottom || "0") || 0, d = () => ({ r: n.getBoundingClientRect(), occluded: a() }), { r: f, occluded: h } = d(), m = !!s && f.top <= o.top + 1 && f.bottom > o.top;
  let g = 0;
  if (!m && f.top - c < h)
    g = f.top - (h + c);
  else if (f.bottom + u > o.bottom) {
    g = f.bottom + u - o.bottom;
    const y = f.height + c + u <= o.bottom - h, x = h + (y ? c : 0);
    f.top - g < x && (g = f.top - x);
  }
  if (g !== 0) {
    i.scrollTop += g;
    for (let y = 0; y < 2; y++) {
      const x = d();
      if (!(!!s && x.r.top <= o.top + 1 && x.r.bottom > o.top) && x.r.top < x.occluded - 0.5)
        i.scrollTop += x.r.top - x.occluded;
      else break;
    }
  }
}
function Sl({
  open: n,
  row: e,
  block: t = "nearest",
  scroller: r,
  ready: i
}) {
  const o = N(!1), s = N(!1), a = N(!1), l = N({ row: e, scroller: r, block: t });
  l.current = { row: e, scroller: r, block: t };
  const c = Q(() => {
    o.current = !0;
  }, []);
  return mt(() => {
    if (!n) {
      s.current = !1, a.current = !1, o.current = !1;
      return;
    }
    if (s.current) return;
    s.current = !0;
    const { row: u, scroller: d, block: f } = l.current, h = u();
    h && (Kn(h, f, (d == null ? void 0 : d()) ?? null), a.current = !0);
  }, [n]), se(() => {
    if (!n || i !== !0 || !a.current) return;
    const u = requestAnimationFrame(() => {
      if (!a.current || (a.current = !1, o.current)) return;
      const { row: d, scroller: f } = l.current;
      Kn(d(), "nearest", (f == null ? void 0 : f()) ?? null);
    });
    return () => cancelAnimationFrame(u);
  }, [n, i]), { engagedRef: o, engage: c };
}
const Cl = "[data-sticky-header]";
function Gd(n) {
  const e = n.querySelectorAll(Cl);
  if (e.length === 0) return;
  const t = getComputedStyle(n), r = n.getBoundingClientRect().top + n.clientTop + (parseFloat(t.paddingTop) || 0), i = n.scrollTop > 0;
  let o = null;
  for (const s of e) {
    const a = getComputedStyle(s), l = r + (parseFloat(a.top) || 0), c = s.getBoundingClientRect();
    i && a.position === "sticky" && c.width > 0 && c.height > 0 && c.top <= l + 1 ? (o && o.removeAttribute("data-stuck"), o = s) : s.removeAttribute("data-stuck");
  }
  o && o.setAttribute("data-stuck", "");
}
function ws(n) {
  const e = () => Gd(n);
  e(), n.addEventListener("scroll", e, { passive: !0 });
  let t = 0;
  const r = () => {
    t || (t = requestAnimationFrame(() => {
      t = 0, e();
    }));
  }, i = typeof ResizeObserver < "u" ? new ResizeObserver(r) : null;
  i == null || i.observe(n);
  const o = typeof MutationObserver < "u" ? new MutationObserver(r) : null;
  return o == null || o.observe(n, { childList: !0, subtree: !0, attributes: !0, attributeFilter: ["style"] }), r(), () => {
    n.removeEventListener("scroll", e), t && cancelAnimationFrame(t), i == null || i.disconnect(), o == null || o.disconnect();
    for (const s of n.querySelectorAll(`${Cl}[data-stuck]`))
      s.removeAttribute("data-stuck");
  };
}
const Jd = [];
function ln(n, e) {
  const t = /* @__PURE__ */ new Map();
  e.forEach((s, a) => t.set(s, a));
  const r = [], i = [], o = /* @__PURE__ */ new Set();
  for (const s of n)
    o.has(s) || (o.add(s), t.has(s) ? r.push(s) : i.push(s));
  return r.sort((s, a) => t.get(s) - t.get(a)), [...r, ...i];
}
function Yn(n, e) {
  if (n.length !== e.length) return !1;
  const t = new Set(n);
  return e.every((r) => t.has(r));
}
function Xd(n, e, t, r = {}) {
  var o;
  const i = ln(n, t);
  return (o = r.disabledIds) != null && o.includes(e) ? i : i.includes(e) ? i.filter((s) => s !== e) : r.max !== void 0 && i.length >= r.max ? i : ln([...i, e], t);
}
function aa(n, e, t, r, i = {}) {
  const o = ln(n, r), s = new Set(e);
  if (!t) return o.filter((d) => !s.has(d));
  const a = new Set(r), l = new Set(i.disabledIds ?? []), c = i.max === void 0 ? 1 / 0 : Math.max(0, i.max - o.length), u = ln([...s], r).filter((d) => a.has(d) && !o.includes(d) && !l.has(d)).slice(0, c);
  return u.length === 0 ? o : ln([...o, ...u], r);
}
function la(n, e) {
  if (e.length === 0) return "none";
  const t = new Set(n), r = e.reduce((i, o) => i + (t.has(o) ? 1 : 0), 0);
  return r === 0 ? "none" : r === e.length ? "all" : "some";
}
function Qd(n, e, t) {
  if (!t) return 0;
  const r = new Set(e), i = new Set(t);
  return n.reduce((o, s) => o + (r.has(s) && !i.has(s) ? 1 : 0), 0);
}
function Nl(n) {
  const {
    mode: e = "draft",
    selectedIds: t,
    itemIds: r,
    visibleIds: i,
    max: o,
    disabledIds: s,
    indicator: a = "box",
    onChange: l,
    onCommit: c,
    onToggle: u,
    onDraftChange: d
  } = n, [f, h] = ne(() => ln(t, r)), m = Ye(() => new Set(s ?? []), [s]), g = Ye(() => new Set(f), [f]), v = o !== void 0 && f.length >= o, y = !Yn(f, t), x = Q((A) => {
    if (m.has(A)) return;
    const D = g.has(A), $ = Xd(f, A, r, { max: o, disabledIds: s });
    Yn($, f) || (h($), d == null || d($), u == null || u(A, !D));
  }, [f, g, m, r, o, s, u, d]), S = Q((A) => {
    const D = A.filter((_) => !m.has(_)), $ = la(f, D), q = aa(f, D, $ !== "all", r, { max: o, disabledIds: s });
    Yn(q, f) || (h(q), d == null || d(q));
  }, [f, m, r, o, s, d]), k = Q((A, D = i ?? r) => {
    const $ = aa(f, D, A, r, { max: o, disabledIds: s });
    Yn($, f) || (h($), d == null || d($));
  }, [f, i, r, o, s, d]), E = Q(() => {
    f.length !== 0 && (h([]), d == null || d([]));
  }, [f, d]), C = Q((A) => {
    h(ln(A ?? t, r));
  }, [t, r]), F = Q(() => !c || Yn(f, t) ? !1 : (c(ln(f, r)), !0), [c, f, t, r]), M = Q(() => !l || Yn(f, t) ? !1 : (l(ln(f, r)), !0), [l, f, t, r]), w = Q((A) => la(f, A), [f]);
  return {
    mode: e,
    indicator: a,
    draft: f,
    count: f.length,
    max: o,
    atMax: v,
    dirty: y,
    hiddenCount: Qd(f, r, i),
    isSelected: (A) => g.has(A),
    isDisabled: (A) => m.has(A),
    canToggle: (A) => !m.has(A) && (g.has(A) || !v),
    toggle: x,
    toggleGroup: S,
    setAll: k,
    clear: E,
    reset: C,
    commit: F,
    flush: M,
    cancel: C,
    groupState: w
  };
}
const El = $n(null), Zd = () => An(El), Ml = Jd;
function ks({ checked: n, size: e, tone: t = "accent", indeterminate: r = !1 }) {
  return /* @__PURE__ */ p(
    "span",
    {
      className: `ui-check-indicator ${n || r ? "ui-check-indicator-checked" : ""} ${t === "danger" ? "ui-check-tone-danger" : ""}`,
      "aria-hidden": !0,
      children: r ? /* @__PURE__ */ I("svg", { viewBox: "0 0 16 16", style: { width: e, height: e }, "aria-hidden": !0, children: [
        /* @__PURE__ */ p("rect", { x: "1", y: "1", width: "14", height: "14", rx: "3.5", fill: "currentColor", stroke: "var(--ui-check-ring)", strokeWidth: 1 }),
        /* @__PURE__ */ p("path", { d: "M4.5 8 H11.5", stroke: "var(--ui-check-check)", strokeWidth: 2, strokeLinecap: "round", fill: "none" })
      ] }) : n ? /* @__PURE__ */ I("svg", { viewBox: "0 0 16 16", style: { width: e, height: e }, "aria-hidden": !0, children: [
        /* @__PURE__ */ p("rect", { x: "1", y: "1", width: "14", height: "14", rx: "3.5", fill: "currentColor", stroke: "var(--ui-check-ring)", strokeWidth: 1 }),
        /* @__PURE__ */ p("path", { d: "M4.5 8.2 L7 10.7 L11.5 5.8", stroke: "var(--ui-check-check)", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round", fill: "none" })
      ] }) : /* @__PURE__ */ p("svg", { viewBox: "0 0 16 16", style: { width: e, height: e }, "aria-hidden": !0, children: /* @__PURE__ */ p("rect", { x: "1", y: "1", width: "14", height: "14", rx: "3.5", fill: "none", stroke: "currentColor", strokeWidth: 1.5 }) })
    }
  );
}
function Tl({ checked: n, onChange: e, disabled: t = !1, label: r, id: i, className: o = "", labelClassName: s = "", theme: a, variant: l = "pill", tone: c = "accent", block: u = !1 }) {
  const d = l !== "plain", f = bt(), h = J(16, 20, f), m = J(12, 14, f), g = J(12, 14, f), v = J(12, 16, f), y = J(10, 12, f), x = J(8, 10, f);
  return /* @__PURE__ */ I(
    "label",
    {
      className: `ui-press ui-checkbox ${d ? "ui-checkbox-pill rounded-lg" : ""} ${c === "danger" ? "ui-checkbox-tone-danger" : ""} ${t ? "ui-disabled" : ""} ${o}`,
      style: { display: u ? "flex" : "inline-flex", alignItems: "center", gap: x, padding: d ? `${y}px ${v}px` : void 0 },
      onClick: (k) => k.stopPropagation(),
      ...a ? { "data-theme": a } : {},
      children: [
        /* @__PURE__ */ p(
          "input",
          {
            type: "checkbox",
            id: i,
            checked: n,
            disabled: t,
            onChange: (k) => e(k.target.checked),
            className: "sr-only"
          }
        ),
        d ? /* @__PURE__ */ p(ks, { checked: n, size: h, tone: c }) : /* @__PURE__ */ p("span", { className: "ui-checkbox-box", style: { width: h, height: h }, "aria-hidden": !0, children: n && /* @__PURE__ */ p("svg", { viewBox: "0 0 12 12", fill: "none", style: { width: m, height: m }, "aria-hidden": !0, children: /* @__PURE__ */ p("path", { d: "M2 6.5 L5 9.5 L10 3", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" }) }) }),
        r != null && /* @__PURE__ */ p("span", { className: `ui-checkbox-label ${s}`, style: { fontSize: g }, children: r })
      ]
    }
  );
}
const ca = "transition-[grid-template-columns] ease-out duration-150 motion-reduce:transition-none", ef = "group-focus-visible:grid-cols-[1fr] group-data-[state=open]:grid-cols-[1fr] fine:group-hover:grid-cols-[1fr] fine:group-active:grid-cols-[1fr]", tf = "group-focus-visible:grid-cols-[0fr] group-data-[state=open]:grid-cols-[0fr] fine:group-hover:grid-cols-[0fr] fine:group-active:grid-cols-[0fr]", nf = "group-focus-visible:opacity-100 group-data-[state=open]:opacity-100 fine:group-hover:opacity-100 fine:group-active:opacity-100", rf = "group-hover:grid-cols-[1fr] group-focus-visible:grid-cols-[1fr] group-active:grid-cols-[1fr] group-data-[state=open]:grid-cols-[1fr]", of = "group-hover:grid-cols-[0fr] group-focus-visible:grid-cols-[0fr] group-active:grid-cols-[0fr] group-data-[state=open]:grid-cols-[0fr]", sf = "group-hover:opacity-100 group-focus-visible:opacity-100 group-active:opacity-100 group-data-[state=open]:opacity-100";
function af(n) {
  if (!St.isValidElement(n)) return String(n ?? "");
  const e = n.type, t = typeof e == "string" ? e : e.displayName || e.name || "icon", r = n.props;
  return `${t}|${r.className ?? ""}|${r.size ?? ""}`;
}
function Rl({ icon: n, collapse: e = !1, iconWithLabel: t = !0, active: r = !1, gap: i = 6, reserve: o, roll: s = "up", coarseReveal: a = !1, children: l }) {
  const c = !!n, u = a && nt, d = u ? " delay-200" : "", f = u ? rf : ef, h = u ? of : tf, m = u ? sf : nf, g = c && !t, v = !!e, y = r || !v, x = !g || v && !r, S = af(n), [k, E] = ne({ sig: S, node: n }), [C, F] = ne(null);
  S !== k.sig && (E({ sig: S, node: n }), F(k.node)), se(() => {
    if (C == null) return;
    const w = window.setTimeout(() => F(null), 200);
    return () => window.clearTimeout(w);
  }, [C]);
  const M = C == null ? n : /* @__PURE__ */ I("span", { className: "relative inline-flex items-center justify-center overflow-hidden", children: [
    /* @__PURE__ */ p("span", { "aria-hidden": !0, className: `ui-icon-roll-out${s === "down" ? "-down" : ""} absolute inset-0 inline-flex items-center justify-center`, children: C }, `out:${k.sig}`),
    /* @__PURE__ */ p("span", { className: `ui-icon-roll-in${s === "down" ? "-down" : ""} inline-flex items-center justify-center`, children: n }, `in:${S}`)
  ] });
  return c ? /* @__PURE__ */ I(Mt, { children: [
    g ? /* @__PURE__ */ p("span", { "data-kit-icon": !0, className: `grid min-w-0 ${ca}${d} ${x ? `grid-cols-[1fr] ${h}` : "grid-cols-[0fr]"}`, children: /* @__PURE__ */ p("span", { className: "inline-flex min-w-0 items-center overflow-hidden", children: M }) }) : /* @__PURE__ */ p("span", { "data-kit-icon": !0, className: "shrink-0 inline-flex items-center justify-center", children: M }),
    /* @__PURE__ */ p("span", { "data-kit-label": !0, className: `grid min-w-0 ${ca}${d} ${y ? "grid-cols-[1fr]" : `grid-cols-[0fr] ${f}`}`, children: /* @__PURE__ */ p("span", { className: "min-w-0 overflow-hidden", children: /* @__PURE__ */ p(
      "span",
      {
        className: `flex min-w-0 items-center whitespace-nowrap transition-[opacity,padding-left] duration-100 group-hover:duration-150 motion-reduce:transition-none ${y ? "opacity-100" : `opacity-0 ${m}`} ${g ? `pl-[var(--kit-collapse-gap)] group-focus-visible:pl-0! group-data-[state=open]:pl-0! ${u ? "group-hover:pl-0! group-active:pl-0!" : "fine:group-hover:pl-0! fine:group-active:pl-0!"} ${y ? "pl-0!" : ""}` : ""}`,
        style: g ? { "--kit-collapse-gap": `${i}px` } : { paddingLeft: i },
        children: o ? /* @__PURE__ */ I("span", { className: "inline-grid min-w-0", children: [
          /* @__PURE__ */ p("span", { "aria-hidden": !0, className: "invisible col-start-1 row-start-1 whitespace-nowrap", children: o }),
          /* @__PURE__ */ p("span", { className: "col-start-1 row-start-1", children: l })
        ] }) : l
      }
    ) }) })
  ] }) : /* @__PURE__ */ p(Mt, { children: l });
}
const yv = {
  light: { plain: "bg-zinc-950", blue: "bg-[var(--ui-tab-pill-accent)]", emerald: "bg-[var(--ui-tab-pill-accent)]" },
  dark: { plain: "bg-white", blue: "bg-[var(--ui-tab-pill-accent)]", emerald: "bg-[var(--ui-tab-pill-accent)]" }
};
function Pt({
  variant: n = "subtle",
  theme: e,
  cloud: t,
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
  type: v = "button",
  children: y,
  onClick: x,
  onPointerDown: S,
  onPointerUp: k,
  onPointerCancel: E,
  disabled: C,
  ...F
}) {
  const M = en(), w = e ?? (M == null ? void 0 : M.mode) ?? "light", A = t ?? Wd(M), D = Jn({ px: 10, py: 6, fs: 12 }, { px: 14, py: 9, fs: 14 }), $ = Jn({ px: 12, py: 6, fs: 12 }, { px: 16, py: 9, fs: 14 }), q = Jn({ px: 12, py: 6, fs: 12 }, { px: 16, py: 10, fs: 14 }), _ = "", oe = "", le = `${a ? "ui-reveal " : ""}ui-press inline-flex items-center font-semibold transition-colors cursor-pointer select-none whitespace-nowrap disabled:opacity-40 disabled:cursor-not-allowed`, ce = "rounded", P = "rounded-[var(--ui-radius-btn)]", H = {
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
  }, ue = { base: `${oe} bg-[var(--ui-btn-solid-bg)] hover:bg-[var(--ui-btn-solid-hover-bg)] border border-[color:var(--ui-btn-solid-border)] hover:border-[color:var(--ui-btn-solid-hover-border)] text-[color:var(--ui-btn-solid-text)]`, open: "bg-[var(--ui-btn-solid-hover-bg)]!" }, Se = {
    light: {
      subtle: { base: `${_} text-zinc-600 hover:bg-[var(--ui-btn-hover-bg)]`, open: "bg-[var(--ui-btn-hover-bg)]! text-zinc-900" },
      /* The primary fill is the identity header step, mode-independent (the
         app header is always dark chrome). Read from the `data-identity-accent`
         block the button carries, so a neutral modal keeps its project CTA. */
      primary: { base: `${oe} bg-[var(--ui-btn-primary-bg)] hover:bg-[var(--ui-btn-primary-hover-bg)] text-white`, open: "bg-[var(--ui-btn-primary-hover-bg)]!" },
      solid: ue,
      /* The outline is painted as an INSET SHADOW, not a border: the button
         keeps `subtle`'s exact box (same padding + height), so the two can sit
         side by side in a toolbar without a 2px step. */
      outline: {
        base: `${_} text-zinc-700 shadow-[inset_0_0_0_1px_var(--ui-border-strong)] hover:bg-[var(--ui-btn-hover-bg)] hover:text-zinc-900`,
        open: "bg-[var(--ui-btn-hover-bg)]! text-zinc-900"
      },
      "danger-ghost": { base: `${_} text-rose-600 hover:bg-rose-50`, open: "bg-rose-50!" }
    },
    dark: {
      subtle: { base: `${_} text-zinc-400 hover:text-zinc-200 hover:bg-[var(--ui-btn-hover-bg)]`, open: "bg-[var(--ui-btn-hover-bg)]! text-zinc-200" },
      primary: { base: `${oe} bg-[var(--ui-btn-primary-bg)] hover:bg-[var(--ui-btn-primary-hover-bg)] text-white`, open: "bg-[var(--ui-btn-primary-hover-bg)]!" },
      solid: ue,
      outline: {
        base: `${_} text-zinc-300 shadow-[inset_0_0_0_1px_var(--ui-border-strong)] hover:bg-[var(--ui-btn-hover-bg)] hover:text-zinc-100`,
        open: "bg-[var(--ui-btn-hover-bg)]! text-zinc-100"
      },
      "danger-ghost": { base: `${_} text-red-400 hover:bg-rose-950/40`, open: "bg-rose-950/40!" }
    }
  }, me = F["data-state"] === "open", Re = Se[w][n], qe = n === "primary" || n === "solid" ? $ : n.startsWith("tab") ? q : D, Ae = nt ? { padding: "8px 12px", fontSize: "14px", lineHeight: "20px", border: "1px solid transparent" } : { padding: "6px 8px", fontSize: "12px", lineHeight: "16px", border: "1px solid transparent" }, ke = J(6, 8, bt()), B = J(28, 40, bt()), he = A === "emerald" ? "emerald" : A ? "blue" : null, X = t === "emerald" ? "emerald" : t ? "blue" : (M == null ? void 0 : M.identityAccent) ?? "zinc", ve = "bg-[var(--ui-btn-active-bg)]! text-[color:var(--ui-btn-active-text)]!", xe = {
    info: "bg-blue-600! hover:bg-blue-500! text-white!",
    success: "bg-emerald-600! hover:bg-emerald-500! text-white!",
    warning: "bg-amber-500! hover:bg-amber-400! text-zinc-950!",
    danger: "bg-rose-600! hover:bg-rose-500! text-white!"
  };
  let De;
  if (n === "tab") {
    const be = H[w];
    De = `${ce} ${r ? he ? V[he].active : be.active : he ? V[he][w === "light" ? "inactiveLight" : "inactiveDark"] : be.inactive}`;
  } else if (n === "tab-header") {
    const be = he ? r ? T[he].active : T[he].inactive : r ? ye.active : ye.inactive;
    De = `${ce} ${be} ${me ? he ? T[he].open : ye.open : ""}`;
  } else
    De = `${P} ${Re.base} ${me ? Re.open : ""}`, r && (De = `${De} ${i === "neutral" ? ve : xe[i]}`);
  const Me = !!d && !o, dt = o ? { width: B, height: B, padding: 0, gap: 0 } : s === "minimal" ? { ...Ae, gap: Me ? 0 : ke } : { ...qe, gap: Me ? 0 : ke }, rt = Co(() => {
  }, C);
  return /* @__PURE__ */ p(
    "button",
    {
      type: v,
      "data-mode": w,
      "data-accent": M == null ? void 0 : M.accent,
      "data-surface": M == null ? void 0 : M.surface,
      "data-identity-accent": X,
      className: `${le} ${o ? "justify-center" : ""} ${Me ? "group" : ""} ${De} ${g}`,
      "aria-pressed": r && !n.startsWith("tab") ? !0 : void 0,
      "data-active": r || void 0,
      style: dt,
      disabled: C,
      onPointerDown: (be) => {
        rt.onPointerDown(be), S == null || S(be);
      },
      onPointerUp: (be) => {
        rt.onPointerUp(be), k == null || k(be);
      },
      onPointerCancel: (be) => {
        rt.onPointerCancel(), E == null || E(be);
      },
      onClick: (be) => x == null ? void 0 : x(be),
      ...F,
      children: o ? y : /* @__PURE__ */ p(
        Rl,
        {
          icon: d,
          collapse: f,
          iconWithLabel: h,
          coarseReveal: m,
          active: r && (n.startsWith("tab") || l),
          gap: ke,
          reserve: c,
          roll: u,
          children: y
        }
      )
    }
  );
}
function lo({
  checked: n,
  indeterminate: e = !1,
  disabled: t = !1,
  indicator: r = "box",
  size: i,
  className: o = ""
}) {
  const s = bt(), a = i ?? J(14, 18, s);
  return r === "check" ? /* @__PURE__ */ p(
    "span",
    {
      "data-selection-check": "check",
      className: `inline-flex shrink-0 items-center justify-center ${t ? "opacity-40" : ""} ${o}`,
      style: { width: a, height: a },
      "aria-hidden": !0,
      children: e ? /* @__PURE__ */ p(Au, { size: a, strokeWidth: 2.5, className: "text-[color:var(--ui-check-accent)]" }) : n ? /* @__PURE__ */ p(vr, { size: a, strokeWidth: 2.5, className: "text-[color:var(--ui-check-accent)]" }) : null
    }
  ) : /* @__PURE__ */ p(
    "span",
    {
      "data-selection-check": "box",
      className: `inline-flex shrink-0 items-center justify-center ${t ? "opacity-40" : ""} ${o}`,
      "aria-hidden": !0,
      children: /* @__PURE__ */ p(ks, { checked: n, indeterminate: e, size: a })
    }
  );
}
function Il({
  count: n,
  max: e,
  hiddenCount: t = 0,
  onClear: r,
  hero: i,
  clear: o = !0,
  theme: s,
  className: a = ""
}) {
  const l = bt(), c = J(10, 14, l), u = J(6, 9, l), d = J(11, 13, l), f = s === "light" ? "light" : "dark", h = s === "emerald" ? "emerald" : s === "blue" ? !0 : void 0, m = e !== void 0 ? `${n} of ${e} selected` : `${n} selected`;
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
            style: { fontSize: d },
            children: [
              m,
              t > 0 && /* @__PURE__ */ I("span", { className: "text-[color:var(--ui-text-faint)]", children: [
                " · ",
                t,
                " hidden by filter"
              ] })
            ]
          }
        ),
        o && /* @__PURE__ */ p(
          Pt,
          {
            variant: "subtle",
            size: "minimal",
            theme: f,
            cloud: h,
            onMouseDown: (g) => g.preventDefault(),
            onClick: r,
            disabled: n === 0,
            "data-selection-clear": !0,
            children: "Clear"
          }
        ),
        i && /* @__PURE__ */ p(
          Pt,
          {
            variant: "primary",
            size: "minimal",
            theme: f,
            cloud: h,
            onMouseDown: (g) => g.preventDefault(),
            onClick: i.onClick,
            disabled: i.disabled ?? n === 0,
            "data-selection-hero": !0,
            children: i.label
          }
        )
      ]
    }
  );
}
function sn(n) {
  return !!n.isComposing || n.keyCode === 229;
}
function Fo(n) {
  return typeof n.pointerId == "number" ? n.pointerId : 0;
}
function Al(n) {
  return n.pointerType !== "touch";
}
class lf {
  constructor() {
    zi(this, "coords", /* @__PURE__ */ new Map());
    zi(this, "seed", null);
    zi(this, "decisions", /* @__PURE__ */ new WeakMap());
  }
  /** Seed the baseline with the point of a deliberate trigger/context open. */
  seedAt(e) {
    this.seed = { x: e.x, y: e.y, pointerId: e.pointerId };
  }
  /** Record a pointerdown coordinate (a deliberate press, never a hover). */
  handleDown(e) {
    this.coords.set(Fo(e), { x: e.clientX, y: e.clientY });
  }
  /** Forget a cancelled pointer's baseline. */
  handleCancel(e) {
    this.coords.delete(Fo(e));
  }
  /** Sample a pointermove and cache whether it is a genuine movement. */
  handleMove(e) {
    const t = this.computeMove(e);
    return this.decisions.set(e, t), t;
  }
  /** Consume the decision for this event, computing it if it was not sampled. */
  acceptsMove(e) {
    const t = this.decisions.get(e);
    return t !== void 0 ? t : this.handleMove(e);
  }
  computeMove(e) {
    if (!Al(e)) return !1;
    const t = Fo(e), r = { x: e.clientX, y: e.clientY }, i = this.coords.get(t) ?? (this.seed && (this.seed.pointerId === void 0 || this.seed.pointerId === t) ? this.seed : void 0);
    if (this.coords.set(t, r), i) return i.x !== r.x || i.y !== r.y;
    const o = typeof e.movementX == "number" ? e.movementX : 0, s = typeof e.movementY == "number" ? e.movementY : 0;
    return o !== 0 || s !== 0;
  }
}
const Yr = /* @__PURE__ */ new WeakMap(), Ss = /* @__PURE__ */ new WeakMap();
function cf(n) {
  const e = new lf(), t = Ss.get(n);
  t && e.seedAt(t);
  const r = (s) => {
    e.handleMove(s);
  }, i = (s) => {
    e.handleDown(s);
  }, o = (s) => {
    e.handleCancel(s);
  };
  return n.addEventListener("pointermove", r, { capture: !0, passive: !0 }), n.addEventListener("pointerdown", i, { capture: !0, passive: !0 }), n.addEventListener("pointercancel", o, { capture: !0, passive: !0 }), {
    refs: 1,
    guard: e,
    cleanup: () => {
      n.removeEventListener("pointermove", r, { capture: !0 }), n.removeEventListener("pointerdown", i, { capture: !0 }), n.removeEventListener("pointercancel", o, { capture: !0 });
    }
  };
}
function uf(n) {
  const e = Yr.get(n);
  if (e)
    return e.refs += 1, e;
  const t = cf(n);
  return Yr.set(n, t), t;
}
function df(n) {
  const e = Yr.get(n);
  e && (e.refs -= 1, !(e.refs > 0) && (e.cleanup(), Yr.delete(n), Ss.delete(n)));
}
function $l(n, e) {
  if (!n) return;
  const t = {
    x: e.clientX,
    y: e.clientY,
    ...typeof e.pointerId == "number" ? { pointerId: e.pointerId } : {}
  };
  Ss.set(n, t);
  const r = Yr.get(n);
  r && r.guard.seedAt(t);
}
function Mi(n, e) {
  se(() => {
    if (n)
      return uf(n), () => df(n);
  }, [n]);
  const t = e == null ? void 0 : e.x, r = e == null ? void 0 : e.y;
  se(() => {
    !n || t === void 0 || r === void 0 || $l(n, { clientX: t, clientY: r });
  }, [n, t, r]);
}
function Eo(n) {
  const e = n, t = n.target, r = (t == null ? void 0 : t.ownerDocument) ?? (typeof document < "u" ? document : null);
  if (!r || !Al(e)) return !1;
  const i = Yr.get(r);
  if (i) return i.guard.acceptsMove(n);
  const o = typeof e.movementX == "number" ? e.movementX : 0, s = typeof e.movementY == "number" ? e.movementY : 0;
  return o !== 0 || s !== 0;
}
function ff(n) {
  let e = n.parentElement;
  for (; e && e !== n.ownerDocument.body; ) {
    if (e.scrollHeight > e.clientHeight + 1) {
      const t = getComputedStyle(e).overflowY;
      if (t === "auto" || t === "scroll" || t === "overlay") return e;
    }
    e = e.parentElement;
  }
  return null;
}
function hf(n) {
  const e = ff(n);
  if (!e) return !1;
  const r = e.getBoundingClientRect().top + e.clientTop, i = r + e.clientHeight, o = n.getBoundingClientRect();
  return o.top < r - 0.5 || o.bottom > i + 0.5;
}
function Cs(n) {
  var r;
  if (n.pointerType === "touch") return;
  const e = n.target, t = (r = e == null ? void 0 : e.closest) == null ? void 0 : r.call(e, '[role="menuitem"]');
  t && hf(t) && n.preventDefault();
}
const Ns = $n("dark"), Es = () => An(Ns), Ms = $n({ "data-theme": "dark" }), pf = () => An(Ms);
function Ts() {
  const n = bt();
  return {
    padding: `${J(8, 12, n)}px ${J(12, 16, n)}px`,
    fontSize: `${J(12, 14, n)}px`,
    lineHeight: `${J(18, 22, n)}px`
  };
}
function mf() {
  const n = bt();
  return {
    paddingLeft: `${J(12, 16, n) + J(10, 14, n)}px`
  };
}
function Dl() {
  const n = bt();
  return {
    padding: `${J(6, 9, n)}px ${J(12, 16, n)}px ${J(2, 3, n)}px`,
    fontSize: `${J(10, 11, n)}px`,
    lineHeight: `${J(14, 16, n)}px`
  };
}
const gf = (n) => n ? "px-4 py-3 text-sm" : "px-3 py-2 text-xs", ua = (n) => n ? "px-3 pt-3 pb-2" : "px-3 pt-2 pb-1", yf = (n) => n ? "text-xs" : "text-[10px]";
function Ti(n) {
  const e = nt && ll() > 0;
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
    headerPad: ua(e),
    headerText: `${ua(e)} font-semibold uppercase tracking-wider ${yf(e)} ui-label`,
    // Item padding
    itemPad: gf(e),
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
function Ll(n) {
  const e = [];
  return St.Children.forEach(n, (t) => {
    if (typeof t == "string" || typeof t == "number")
      e.push(String(t));
    else if (St.isValidElement(t)) {
      const r = t.props.children;
      (typeof r == "string" || typeof r == "number") && e.push(String(r));
    }
  }), e.join(" ").trim();
}
const Rs = $n({ chain: [], setChain: () => {
}, morph: !0, keyboardOpened: null, setKeyboardOpened: () => {
} }), Ri = $n(null), Is = () => An(Ri), Pl = $n({ query: "", setQuery: () => {
} }), vf = () => An(Pl), zl = $n(null), bf = () => An(zl), xf = () => !0;
function Mo(n) {
  const e = N([]), [t, r] = ne(-1), [i, o] = ne(!1), [s, a] = ne(0), l = Q((m) => (e.current = [...e.current, m], a((g) => g + 1), () => {
    e.current = e.current.filter((g) => g !== m), a((g) => g + 1);
  }), []), c = N(-1), u = N(!1), d = Q((m, g) => {
    const v = g === "pointer";
    c.current === m && u.current === v || (c.current = m, u.current = v, r(m), o(v));
  }, []), f = Q(() => {
    u.current && (u.current = !1, c.current = -1, o(!1), r(-1));
  }, []);
  return Ye(() => ({
    /* A `filter` (the searchable query) narrows the exposed items — hidden
       rows drop out of indexing entirely, so the single highlight, the
       arrows and the typeahead all operate on the VISIBLE set only. */
    items: n ? e.current.filter(n) : e.current,
    /* The unfiltered registration order — multi-select commits in catalogue
       order even when the query hides some selected rows. */
    allItems: e.current,
    highlightedIndex: t,
    pointerDriven: i,
    register: l,
    setHighlighted: d,
    pointerLeave: f
  }), [t, i, s, l, d, f, n]);
}
function Ol(n) {
  const e = Is(), t = N(e);
  t.current = e;
  const r = N(null);
  se(() => {
    var c, u;
    const l = { label: n.label(), activate: n.activate, group: ((c = n.group) == null ? void 0 : c.trim()) || void 0, itemId: n.itemId };
    return r.current = l, (u = t.current) == null ? void 0 : u.register(l);
  }, []);
  const i = e && r.current ? e.items.indexOf(r.current) : -1, o = !!e && !n.disabled && i >= 0 && i === e.highlightedIndex;
  return { api: e, myIndex: i, highlighted: o, setPointer: (l) => {
    !n.disabled && e && l >= 0 && e.setHighlighted(l, "pointer");
  }, pointerMove: (l) => {
    !n.disabled && e && i >= 0 && Eo(l.nativeEvent) && e.setHighlighted(i, "pointer");
  } };
}
function As(n, e, t, r) {
  const i = N(-1);
  i.current = e.highlightedIndex;
  const o = N(e);
  o.current = e;
  const s = N(n);
  s.current = n;
  const a = N(r);
  a.current = r;
  const l = N({ text: "", time: 0 }), c = N(!1);
  c.current || (c.current = !0, t.current = (u) => {
    var g, v, y, x, S, k;
    if (!s.current) return;
    const d = (g = a.current) == null ? void 0 : g.onSelectAll;
    if (d && (u.metaKey || u.ctrlKey) && u.key.toLowerCase() === "a") {
      u.preventDefault(), u.stopImmediatePropagation(), d();
      return;
    }
    const f = u.target;
    if (!!f && !!f.closest("input, textarea, [contenteditable]") && (u.key.length === 1 || u.key === "Enter" || u.key === "Escape")) {
      const E = (y = (v = a.current) == null ? void 0 : v.onFieldKey) == null ? void 0 : y.call(v, u);
      (!!((x = a.current) != null && x.onFieldKey) || o.current.items.length > 0) && (u.stopImmediatePropagation(), E && u.preventDefault());
      return;
    }
    const m = o.current.items;
    if (m.length !== 0) {
      if (u.key === "ArrowDown" || u.key === "ArrowUp") {
        u.preventDefault(), u.stopImmediatePropagation();
        const E = u.key === "ArrowDown" ? 1 : -1, C = (i.current + E + m.length) % m.length;
        o.current.setHighlighted(C, "keyboard");
      } else if (u.key === "ArrowRight") {
        u.preventDefault(), u.stopImmediatePropagation();
        const E = i.current;
        E >= 0 && E < m.length && m[E].submenu && m[E].activate();
      } else if (u.key === "ArrowLeft")
        u.preventDefault(), u.stopImmediatePropagation(), (k = (S = a.current) == null ? void 0 : S.onCloseSub) == null || k.call(S);
      else if (u.key === "Enter" || u.key === " ") {
        u.preventDefault(), u.stopImmediatePropagation();
        const E = i.current;
        E >= 0 && E < m.length && m[E].activate();
      } else if (u.key.length === 1 && !u.ctrlKey && !u.metaKey && !u.altKey) {
        u.preventDefault(), u.stopImmediatePropagation();
        const E = Date.now(), C = (E - l.current.time > 500 ? "" : l.current.text) + u.key.toLowerCase();
        if (l.current = { text: C, time: E }, !C) return;
        const F = i.current + 1;
        for (let M = 0; M < m.length; M++) {
          const w = (F + M) % m.length;
          if (m[w].label.toLowerCase().startsWith(C)) {
            o.current.setHighlighted(w, "keyboard");
            return;
          }
        }
      }
    }
  });
}
function $s(n, e, t, r, i, o, s) {
  const a = N(e);
  a.current = e;
  const l = N(n);
  l.current = n;
  const c = N(i);
  c.current = i;
  const u = N(s == null ? void 0 : s.ignoreFields);
  u.current = s == null ? void 0 : s.ignoreFields;
  const d = N(s == null ? void 0 : s.selectAll);
  d.current = s == null ? void 0 : s.selectAll;
  const f = N(!1);
  f.current || (f.current = !0, o.current = (h) => {
    if (!l.current || c.current) return;
    const m = r.current;
    if (m && m.contains(h.target)) return;
    if (d.current && (h.metaKey || h.ctrlKey) && h.key.toLowerCase() === "a") {
      h.preventDefault(), h.stopImmediatePropagation(), t.current(h);
      return;
    }
    if (u.current) {
      const v = h.target;
      if (v && v.closest("input, textarea, [contenteditable]")) return;
    }
    a.current.items.length === 0 || !(h.key === "ArrowDown" || h.key === "ArrowUp" || h.key === "ArrowLeft" || h.key === "ArrowRight" || h.key === "Enter" || h.key === " " || h.key.length === 1 && !h.ctrlKey && !h.metaKey && !h.altKey) || (h.preventDefault(), h.stopImmediatePropagation(), t.current(h));
  });
}
function Ds(n, e) {
  const t = N(n);
  t.current = n;
  const r = N(!1);
  r.current || (r.current = !0, e.current = (i) => {
    if (!t.current) return;
    const o = i.currentTarget, s = o.querySelector("[data-menu-items]") ?? o;
    s.scrollHeight > s.clientHeight && (i.preventDefault(), s.scrollTop += i.deltaY);
  });
}
function Bi({ edge: n, show: e }) {
  return /* @__PURE__ */ p(
    "div",
    {
      "data-menu-scroll-cue": n,
      "data-show": e ? "true" : "false",
      className: `ui-menu-scroll-cue${n === "top" ? " ui-menu-scroll-cue--top" : ""}`,
      "aria-hidden": !0
    }
  );
}
function Ii({
  open: n,
  onClose: e,
  onOpenChange: t,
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
  searchValue: v,
  onSearchValueChange: y,
  multiple: x
}) {
  const S = en(), k = kl(s, S), E = k.theme, [C, F] = ne([]), [M, w] = ne(null), A = ei(), D = wo();
  Mi(D);
  const $ = N(null), q = N(null), _ = N(n);
  _.current = n;
  const [oe, le] = ne(n), [ce, P] = ne(""), H = f && v !== void 0, V = H ? v : ce, ye = H ? y ?? (() => {
  }) : P, T = N(v ?? "");
  se(() => {
    n || (T.current = v ?? "");
  }, [n, v]);
  const ue = H && V === T.current ? "" : V, Se = Wr(), me = N(null), Re = bt(), qe = {
    padding: `${J(8, 12, Re)}px ${J(12, 16, Re)}px`,
    fontSize: `${J(12, 14, Re)}px`
  }, [Ae, ke] = ne(0), B = f && !H;
  se(() => {
    var it;
    if (!B || !n) return;
    const K = (it = q.current) == null ? void 0 : it.querySelector("[data-menu-items]");
    if (!K) return;
    const Z = () => ke(K.offsetWidth - K.clientWidth);
    Z();
    const Ce = new ResizeObserver(Z);
    return Ce.observe(K), () => Ce.disconnect();
  }, [n, B, V]);
  const he = Ye(() => {
    if (!f) return;
    const K = ue.trim().toLowerCase();
    return K ? (Z) => {
      var Ce;
      return g ? g(K, Z.label, Z.group) : Z.label.toLowerCase().includes(K) || (((Ce = Z.group) == null ? void 0 : Ce.toLowerCase().includes(K)) ?? !1);
    } : xf;
  }, [ue, f, g]), X = Mo(he), ve = f && ue.trim() !== "" && X.items.length === 0, xe = !!x, De = B || xe, Me = X.allItems.map((K) => K.itemId).filter((K) => !!K), dt = X.items.map((K) => K.itemId).filter((K) => !!K), rt = Nl({
    mode: "draft",
    selectedIds: (x == null ? void 0 : x.selectedIds) ?? Ml,
    itemIds: Me,
    visibleIds: dt,
    max: x == null ? void 0 : x.max,
    disabledIds: x == null ? void 0 : x.disabledIds,
    indicator: x == null ? void 0 : x.indicator,
    onCommit: x == null ? void 0 : x.onCommit
  }), be = N(rt.reset);
  be.current = rt.reset;
  const Fe = typeof (x == null ? void 0 : x.commitLabel) == "function" ? x.commitLabel(rt.count) : (x == null ? void 0 : x.commitLabel) ?? `Select ${rt.count}`;
  se(() => {
    if (n)
      return le(!0), H || P(""), X.setHighlighted(d ?? -1, "keyboard"), be.current(), xl(() => {
        t == null || t(!1), e == null || e();
      });
    F([]);
  }, [n, d, t, e]), se(() => {
    if (!n || !D) return;
    const K = (Z) => {
      if (Z.pointerType !== "touch") return;
      const Ce = Z.target;
      Ce && (q.current && q.current.contains(Ce) || $.current && $.current.contains(Ce) || Ce instanceof Element && Ce.closest('[role="menu"], [data-radix-menu-content], [data-radix-popper-content-wrapper]') || (t == null || t(!1), e == null || e()));
    };
    return D.addEventListener("pointerdown", K, { capture: !0 }), () => D.removeEventListener("pointerdown", K, { capture: !0 });
  }, [n, D, t, e]);
  const z = Q(() => {
    const K = $.current;
    if (!K) return null;
    const Z = K.getBoundingClientRect();
    return { left: Z.left, top: Z.top, width: Z.width, height: Z.height };
  }, []), te = So({
    visible: n,
    morph: l,
    anchor: z,
    onClosed: () => le(!1)
  }), ge = N(() => {
  }), ie = N(() => {
  }), ee = N(() => {
  }), Te = Q((K) => {
    if (K.key === "Enter") {
      if (sn(K)) return !0;
      const Z = X.highlightedIndex, Ce = X.items[Z >= 0 ? Z : 0];
      return Ce == null || Ce.activate(), !0;
    }
    return K.key === "Escape" ? (t == null || t(!1), e == null || e(), !0) : !1;
  }, [X, t, e]);
  As(n && C.length === 0, X, ge, {
    onFieldKey: Te,
    onSelectAll: xe ? () => rt.setAll(!0) : void 0
  }), Ds(n, ie), $s(n, X, ge, q, C.length > 0, ee, {
    ignoreFields: H,
    selectAll: xe
  });
  const $e = N(null), Ze = Q((K) => {
    var Z;
    if (K) {
      K.addEventListener("keydown", ge.current, { capture: !0 }), K.addEventListener("wheel", ie.current, { passive: !1 });
      const Ce = K.ownerDocument;
      $e.current = Ce, Ce.addEventListener("keydown", ee.current, { capture: !0 }), Le(!0);
    } else
      (Z = $e.current) == null || Z.removeEventListener("keydown", ee.current, { capture: !0 }), $e.current = null, Le(!1);
    q.current = K, te(K);
  }, [te]), [Ve, W] = ne({ top: 0, left: 0, maxH: Bd, side: "bottom", ready: !1 }), [fe, Ue] = ne(0), [Be, Le] = ne(!1);
  se(() => {
    n && $.current && Ue($.current.getBoundingClientRect().width);
  }, [n]), gl({
    anchorRef: $,
    panelRef: q,
    open: n && Be,
    maxHeight: u,
    onPosition: W
  });
  const [Xt, Kt] = ne({ top: !1, bottom: !1 });
  se(() => {
    if (!n || !Be) {
      Kt((gt) => gt.top || gt.bottom ? { top: !1, bottom: !1 } : gt);
      return;
    }
    const K = q.current;
    if (!K) return;
    const Z = De ? K.querySelector("[data-menu-items]") : K;
    if (!Z) return;
    const Ce = (gt, st) => {
      Kt(($t) => $t.top === gt && $t.bottom === st ? $t : { top: gt, bottom: st });
    }, it = () => {
      Ce(
        Z.scrollTop > 1,
        Z.scrollTop + Z.clientHeight < Z.scrollHeight - 1
      );
    };
    it(), Z.addEventListener("scroll", it, { passive: !0 });
    const Ge = typeof ResizeObserver < "u" ? new ResizeObserver(it) : null;
    Ge == null || Ge.observe(Z);
    const tt = typeof MutationObserver < "u" ? new MutationObserver(it) : null;
    tt == null || tt.observe(Z, { childList: !0, subtree: !0, attributes: !0, attributeFilter: ["style", "hidden"] });
    const pt = Z.ownerDocument.defaultView;
    return pt == null || pt.addEventListener("resize", it), () => {
      Z.removeEventListener("scroll", it), Ge == null || Ge.disconnect(), tt == null || tt.disconnect(), pt == null || pt.removeEventListener("resize", it);
    };
  }, [n, Be, De, Ve.maxH, Ve.ready, Ve.top, Ve.left, ce]), se(() => {
    var K;
    if (Ve.ready && n) {
      if (f) {
        (K = me.current ?? $.current) == null || K.focus();
        return;
      }
      const Z = q.current;
      Z && Z.ownerDocument.activeElement !== Z && !Z.contains(Z.ownerDocument.activeElement) && Z.focus();
    }
  }, [Ve.ready, n, f]), se(() => {
    if (!n || !f) return;
    if (X.items.length === 0) {
      X.highlightedIndex !== -1 && X.setHighlighted(-1, "keyboard");
      return;
    }
    const K = X.highlightedIndex;
    (K < 0 || K >= X.items.length) && X.setHighlighted(0, "keyboard");
  }, [n, V, f, X.items.length]), mt(() => {
    var Z;
    if (!n || X.highlightedIndex < 0 || X.pointerDriven) return;
    const K = (Z = q.current) == null ? void 0 : Z.querySelector(`[data-ei="${X.highlightedIndex}"]`);
    Kn(K, "nearest");
  }, [n, X.highlightedIndex, X.pointerDriven]);
  const j = Q((K) => {
    if (!(!K && !_.current)) {
      if (!K && _e.current) {
        if (H) return;
        Pe.current = !0;
      }
      t ? t(K) : K || e == null || e();
    }
  }, [t, e]), Ee = N(oe);
  Ee.current = oe;
  const _e = N(!1), Pe = N(!1), Ct = Q(() => {
    if (!_.current && Ee.current) {
      if (Pe.current) {
        Pe.current = !1, _e.current = !1;
        return;
      }
      t == null || t(!0);
    }
  }, [t]), ze = St.isValidElement(r) ? r : null, et = N(!1), nn = Q(() => {
    const K = $.current;
    K && (et.current = !0, K.focus(), setTimeout(() => {
      et.current = !1;
    }, 0));
  }, []), Nt = ze ? St.cloneElement(ze, {
    ref: (K) => {
      $.current = K;
      const Z = ze.props.ref;
      typeof Z == "function" ? Z(K) : Z && (Z.current = K);
    },
    /* Radix's trigger primitive merges `type="button"` onto the child; a
       text field trigger-as-search must stay a text field. */
    ...H ? { type: ze.props.type ?? "text" } : {},
    ...H ? {
      /* A text field that opens a list IS a combobox, and the highlighted
         row must be announced — the field is outside the popup, so the
         only link screen readers get is `aria-activedescendant`. */
      role: "combobox",
      "aria-autocomplete": "list",
      "aria-controls": n ? `${Se}-content` : void 0,
      "aria-activedescendant": n && X.highlightedIndex >= 0 ? `${Se}-opt-${X.highlightedIndex}` : void 0
    } : {},
    onPointerDownCapture: (K) => {
      var Z, Ce;
      (Ce = (Z = ze.props).onPointerDownCapture) == null || Ce.call(Z, K), _e.current = !0, Pe.current = !1, setTimeout(() => {
        _e.current = !1;
      }, 0);
    },
    onPointerDown: (K) => {
      var Z, Ce, it;
      if ((Ce = (Z = ze.props).onPointerDown) == null || Ce.call(Z, K), $l(((it = K.currentTarget) == null ? void 0 : it.ownerDocument) ?? D, K), H) {
        K.preventDefault();
        const Ge = _.current;
        Ge || t == null || t(!0);
        const tt = $.current;
        tt == null || tt.focus(), !Ge && tt instanceof HTMLInputElement && tt.select();
      } else !_.current && Ee.current && !Pe.current && (t == null || t(!0));
    },
    /* Space is a printable search character, but Radix treats it as the
       trigger's open/close key. Keep it in the field. */
    onKeyDownCapture: (K) => {
      var Z, Ce;
      (Ce = (Z = ze.props).onKeyDownCapture) == null || Ce.call(Z, K), H && K.key === " " && K.stopPropagation();
    },
    onClick: (K) => {
      var Z, Ce;
      (Ce = (Z = ze.props).onClick) == null || Ce.call(Z, K), Ct();
    },
    /* A kit-driven focus restore is not a user focus (see above). */
    onFocus: (K) => {
      var Z, Ce;
      if (et.current) {
        et.current = !1;
        return;
      }
      (Ce = (Z = ze.props).onFocus) == null || Ce.call(Z, K);
    },
    /* Focus leaving the field ends the search session: Tab (or any focus
       move that does not land in the panel) must close the list, not leave
       an orphan panel floating with the keyboard elsewhere. The panel's
       own focused row is legitimate — keep it open for the pending click. */
    onBlur: (K) => {
      var Ce, it, Ge, tt;
      if ((it = (Ce = ze.props).onBlur) == null || it.call(Ce, K), !H || !_.current) return;
      const Z = K.relatedTarget;
      Z && ((Ge = q.current) != null && Ge.contains(Z) || (tt = $.current) != null && tt.contains(Z)) || setTimeout(() => {
        var st;
        const pt = $.current;
        if (!pt || !_.current) return;
        const gt = pt.ownerDocument.activeElement;
        gt && (pt.contains(gt) || (st = q.current) != null && st.contains(gt)) || (t == null || t(!1), e == null || e());
      }, 0);
    },
    /* Combobox mode (externalSearch): the trigger field IS the search box,
       so it also drives the menu's keyboard — arrows move the single
       highlight and Enter activates the highlighted (or first visible)
       row. Filtering itself follows the VALUE (see filterQuery), so no
       input method is special-cased here. */
    onKeyDown: (K) => {
      var Z, Ce;
      if ((Ce = (Z = ze.props).onKeyDown) == null || Ce.call(Z, K), !(!H || !_.current)) {
        if (K.key === "ArrowDown" || K.key === "ArrowUp") {
          K.preventDefault();
          const it = X.items;
          if (it.length === 0) return;
          const Ge = K.key === "ArrowDown" ? 1 : -1, tt = (X.highlightedIndex + Ge + it.length) % it.length;
          X.setHighlighted(tt, "keyboard");
        } else if (K.key === "Enter") {
          if (K.preventDefault(), sn(K)) return;
          const it = X.highlightedIndex, Ge = X.items[it >= 0 ? it : 0];
          Ge == null || Ge.activate();
        }
      }
    }
  }) : r, qt = /* @__PURE__ */ I("div", { "data-menu-search-empty": !0, className: "px-3 py-3 text-center", children: [
    /* @__PURE__ */ I("div", { className: "text-xs font-medium text-[color:var(--ui-text-muted)]", children: [
      "No matches for “",
      ue.trim(),
      "”"
    ] }),
    /* @__PURE__ */ p("div", { className: "mt-0.5 text-[10px] text-[color:var(--ui-text-faint)]", children: "Try a different search." })
  ] }), Vt = `ui-menu rounded-lg shadow-xl z-[200] p-1 flex flex-col select-none max-h-[calc(100dvh-16px)] min-w-0 ${De ? "overflow-hidden" : "overflow-y-auto scrollbar-custom"}`;
  return se(() => {
    if (!n || !Be) return;
    const K = q.current;
    if (!K) return;
    const Z = K.querySelector("[data-menu-items]") ?? K;
    return ws(Z);
  }, [n, Be, De]), /* @__PURE__ */ I(yt.Root, { open: n || oe, onOpenChange: j, modal: !1, children: [
    /* @__PURE__ */ p(yt.Trigger, { asChild: !0, children: Nt }),
    /* @__PURE__ */ p(yt.Portal, { container: A ?? void 0, children: /* @__PURE__ */ p(Ns.Provider, { value: E, children: /* @__PURE__ */ p(Ms.Provider, { value: k.attrs, children: /* @__PURE__ */ p(Rs.Provider, { value: { chain: C, setChain: F, morph: l, keyboardOpened: M, setKeyboardOpened: w }, children: /* @__PURE__ */ p(Ri.Provider, { value: X, children: /* @__PURE__ */ p(Pl.Provider, { value: { query: V, setQuery: ye }, children: /* @__PURE__ */ p(El.Provider, { value: xe ? rt : null, children: /* @__PURE__ */ p(zl.Provider, { value: Se, children: /* @__PURE__ */ I(
      yt.Content,
      {
        id: `${Se}-content`,
        ref: Ze,
        onPointerMoveCapture: Cs,
        tabIndex: H ? void 0 : -1,
        ...k.attrs,
        "data-ui-fixed": !0,
        className: `${Vt} ${o || ""} ${c || ""}`,
        style: {
          touchAction: "manipulation",
          position: "fixed",
          left: Ve.left,
          top: Ve.top,
          /* No width class: the menu sizes to its CONTENT (text must
             never clip) but never narrower than the trigger — the
             min-width floor keeps the trigger-matched look. */
          minWidth: o ? void 0 : fe || void 0,
          maxHeight: Ve.maxH,
          visibility: Ve.ready ? "visible" : "hidden"
        },
        onPointerLeave: X.pointerLeave,
        onPointerDownOutside: (K) => {
          const Z = K.target;
          Z != null && Z.closest('[role="menu"], [data-radix-menu-content]') && K.preventDefault(), Z && $.current && $.current.contains(Z) && K.preventDefault();
        },
        onInteractOutside: (K) => {
          K.type === "dismissableLayer.focusOutside" && C.length > 0 && K.preventDefault();
        },
        onFocusCapture: H ? (K) => {
          K.target === K.currentTarget && (K.stopPropagation(), nn());
        } : void 0,
        onFocusOutside: H ? (K) => {
          var Ce;
          const Z = K.target;
          Z && (Z === $.current || (Ce = $.current) != null && Ce.contains(Z)) && K.preventDefault();
        } : void 0,
        onCloseAutoFocus: H ? (K) => {
          K.preventDefault(), nn();
        } : void 0,
        children: [
          B && /* @__PURE__ */ p("div", { className: "shrink-0 px-0 pt-1 pb-1", style: { paddingRight: Ae }, children: /* @__PURE__ */ I("div", { "data-menu-search": !0, className: "ui-item ui-item-highlighted flex items-center gap-2 rounded", style: qe, children: [
            m !== null && /* @__PURE__ */ p("span", { "data-menu-search-icon": !0, className: "ui-icon w-3.5 h-3.5 shrink-0 flex items-center justify-center [&>svg]:w-full [&>svg]:h-full", children: m === void 0 ? /* @__PURE__ */ p(pi, {}) : m }),
            /* @__PURE__ */ p(
              "input",
              {
                ref: me,
                value: V,
                onChange: (K) => ye(K.target.value),
                placeholder: h ?? "Search…",
                className: "flex-1 min-w-0 bg-transparent outline-none text-current placeholder:text-current placeholder:opacity-50 cursor-text ui-touch-editable"
              }
            ),
            V ? /* @__PURE__ */ p(
              "button",
              {
                type: "button",
                tabIndex: -1,
                "aria-label": "Clear search",
                className: "shrink-0 ui-icon-btn rounded flex items-center justify-center p-1 -m-1",
                onPointerDown: (K) => K.stopPropagation(),
                onClick: () => {
                  var K;
                  ye(""), (K = me.current) == null || K.focus();
                },
                children: /* @__PURE__ */ p(br, { className: "w-3.5 h-3.5" })
              }
            ) : /* @__PURE__ */ p("span", { className: "w-3.5 h-3.5 shrink-0" })
          ] }) }),
          De ? /* @__PURE__ */ I("div", { "data-menu-items": !0, className: "flex-1 min-h-0 overflow-y-auto scrollbar-custom flex flex-col", children: [
            /* @__PURE__ */ p(Bi, { edge: "top", show: Xt.top }),
            a,
            ve && qt,
            /* @__PURE__ */ p(Bi, { edge: "bottom", show: Xt.bottom })
          ] }) : /* @__PURE__ */ I(Mt, { children: [
            /* @__PURE__ */ p(Bi, { edge: "top", show: Xt.top }),
            a,
            ve && qt,
            /* @__PURE__ */ p(Bi, { edge: "bottom", show: Xt.bottom })
          ] }),
          xe && (x == null ? void 0 : x.footer) !== !1 && /* @__PURE__ */ p(
            Il,
            {
              count: rt.count,
              max: x == null ? void 0 : x.max,
              hiddenCount: (x == null ? void 0 : x.hiddenNote) === !1 ? 0 : rt.hiddenCount,
              clear: (x == null ? void 0 : x.clear) !== !1,
              theme: E,
              onClear: rt.clear,
              hero: {
                label: Fe,
                onClick: () => {
                  rt.commit(), j(!1);
                },
                disabled: rt.count === 0
              }
            }
          )
        ]
      }
    ) }) }) }) }) }) }) }) })
  ] });
}
function wf({
  item: n,
  isActive: e,
  itemSize: t,
  itemRender: r,
  closeOnSelect: i,
  onSelect: o,
  d: s
}) {
  const a = Co(() => o(n.id));
  return /* @__PURE__ */ p(
    yt.Item,
    {
      style: t,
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
        i || l.preventDefault(), o(n.id);
      },
      onClick: a.onClick,
      onPointerDown: a.onPointerDown,
      onPointerUp: a.onPointerUp,
      onPointerCancel: a.onPointerCancel,
      onTouchStart: () => {
      },
      children: /* @__PURE__ */ p("span", { className: `truncate ${e ? s.rowActiveText : ""}`, children: r ? r(n) : n.name })
    }
  );
}
function kf({
  open: n,
  onClose: e,
  items: t,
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
  align: v,
  label: y,
  header: x,
  itemLabel: S,
  trigger: k,
  minItems: E = 1,
  itemRender: C,
  morph: F = !0,
  contentClassName: M
}) {
  const w = Ti(), A = Ts(), [D, $] = ne(null), [q, _] = ne(""), [oe, le] = ne(null), ce = N(q);
  ce.current = q;
  const P = N(null), H = N(null), [V, ye] = ne(null), T = Q((B) => {
    H.current = B, ye(B);
  }, []), ue = Sl({
    open: n,
    scroller: () => H.current,
    row: () => {
      var B;
      return ((B = H.current) == null ? void 0 : B.querySelector('[data-active="1"]')) ?? null;
    }
  });
  se(() => {
    if (!n) return;
    const B = (X) => {
      var be, Fe;
      const ve = X.target;
      if (ve && ve.closest("input, textarea, [contenteditable]")) {
        if (D && ve === P.current)
          if (X.key === "Enter") {
            if (X.preventDefault(), X.stopImmediatePropagation(), sn(X)) return;
            me();
          } else X.key === "Escape" && (X.preventDefault(), X.stopImmediatePropagation(), Re());
        return;
      }
      const xe = (be = H.current) == null ? void 0 : be.closest(".ui-menu");
      if (!xe || !xe.contains(X.target)) return;
      const De = xe.ownerDocument, Me = [...xe.querySelectorAll('[data-im-row] > [role="menuitem"]:first-child')], dt = [...xe.querySelectorAll(':scope > div:last-child > [role="menuitem"]')], rt = [...Me, ...dt];
      if (X.key === "ArrowDown" || X.key === "ArrowUp") {
        X.preventDefault(), X.stopImmediatePropagation();
        const z = De.activeElement;
        let te = z ? rt.indexOf(z) : -1;
        if (te < 0 && z) {
          const Te = z.closest("[data-im-row]"), $e = Te == null ? void 0 : Te.querySelector('[role="menuitem"]:first-child');
          $e && (te = Me.indexOf($e));
        }
        const ge = X.key === "ArrowDown" ? 1 : -1, ie = te < 0 ? ge === 1 ? 0 : rt.length - 1 : (te + ge + rt.length) % rt.length, ee = rt[ie];
        ee == null || ee.focus({ preventScroll: !0 }), Kn((ee == null ? void 0 : ee.closest("[data-im-row]")) ?? ee, "nearest", H.current);
        return;
      }
      if (X.key === "ArrowLeft" || X.key === "ArrowRight") {
        const z = De.activeElement, te = z == null ? void 0 : z.closest("[data-im-row]");
        if (!te) return;
        X.preventDefault(), X.stopImmediatePropagation();
        const ge = [...te.querySelectorAll('[role="menuitem"]')].slice(1);
        if (ge.length === 0) return;
        const ie = z && te.contains(z) ? ge.indexOf(z) : -1, ee = X.key === "ArrowRight" ? 1 : -1, Te = ie < 0 ? 0 : (ie + ee + ge.length) % ge.length;
        (Fe = ge[Te]) == null || Fe.focus({ preventScroll: !0 });
        return;
      }
    }, he = (V == null ? void 0 : V.ownerDocument) ?? null;
    return he == null || he.addEventListener("keydown", B, { capture: !0 }), () => he == null ? void 0 : he.removeEventListener("keydown", B, { capture: !0 });
  }, [n, D, V]), se(() => {
    if (!D) return;
    const B = t.find((xe) => xe.id === D);
    B && !q && _(B.name);
    const he = requestAnimationFrame(() => {
      const xe = P.current;
      xe && (xe.focus(), xe.select());
    });
    let X = 0;
    const ve = window.setInterval(() => {
      const xe = P.current;
      if (X++, !xe || X > 12) {
        clearInterval(ve);
        return;
      }
      xe.ownerDocument.activeElement !== xe && (xe.focus(), xe.select());
    }, 50);
    return () => {
      cancelAnimationFrame(he), clearInterval(ve);
    };
  }, [D]), se(() => {
    if (D) {
      const B = t.find((he) => he.id === D);
      B && !q && _(B.name);
    }
  }, [D, t]);
  const Se = (B, he) => {
    le(null), $(B), _(he);
  }, me = () => {
    if (!D) return;
    const B = ce.current.trim(), he = t.some((ve) => ve.id === D);
    if (!B) {
      if (!he) {
        const ve = o(D, B);
        if (typeof ve == "string" && ve) {
          le(ve);
          return;
        }
      }
      $(null), _(""), le(null);
      return;
    }
    const X = o(D, B);
    if (typeof X == "string" && X) {
      le(X);
      return;
    }
    le(null), $(null), _("");
  }, Re = () => {
    $(null), _(""), le(null);
  }, qe = S || x.replace(/S$/, "").replace(/s$/, ""), ke = !!D && !t.some((B) => B.id === D) && D ? [...t, { id: D, name: "" }] : t;
  return /* @__PURE__ */ I(Ii, { open: n, onOpenChange: (B) => {
    if (B)
      $(null), _(""), le(null);
    else {
      const he = !!D && t.some((X) => X.id === D);
      D && he && q.trim() && o(D, q.trim()), $(null), _(""), le(null);
    }
    (!B || !m) && e(B);
  }, width: "w-80", theme: g, align: v, trigger: k, morph: F, contentClassName: M, children: [
    /* @__PURE__ */ p("div", { className: `shrink-0 ${w.headerText}`, children: x }),
    /* @__PURE__ */ p("div", { ref: T, "data-im-list": !0, onPointerEnter: ue.engage, onPointerDown: ue.engage, className: "flex-1 min-h-0 overflow-y-auto scrollbar-custom flex flex-col", children: ke.map((B) => {
      const he = B.id === r, X = D === B.id, ve = X && !t.some((Me) => Me.id === B.id), xe = B.name.trim() || (ve ? `new ${qe}` : "item"), De = !!B.builtin;
      return /* @__PURE__ */ I(St.Fragment, { children: [
        /* @__PURE__ */ p("div", { "data-im-row": B.id, "data-active": he ? "1" : void 0, className: `scroll-my-4 flex items-center gap-1 rounded ${he || X ? w.rowActiveBg : w.rowHoverBg} ${D && !X ? "opacity-40 pointer-events-none" : ""}`, children: X ? /* @__PURE__ */ I(Mt, { children: [
          /* @__PURE__ */ p("div", { className: "flex-1 min-w-0 flex items-center", children: /* @__PURE__ */ p(
            "input",
            {
              ref: P,
              autoFocus: !0,
              value: q,
              "aria-label": ve ? `Name new ${qe}` : `Rename ${xe}`,
              onChange: (Me) => {
                _(Me.target.value), oe && le(null);
              },
              onKeyDown: (Me) => {
                if (Me.key === "Enter") {
                  if (Me.preventDefault(), Me.stopPropagation(), sn(Me)) return;
                  me();
                }
                Me.key === "Escape" && (Me.preventDefault(), Me.stopPropagation(), Re());
              },
              className: "w-full outline-none bg-transparent placeholder:text-current placeholder:opacity-50 ui-touch-editable",
              style: nt ? { ...A, fontSize: "max(16px, 1rem)" } : A
            }
          ) }),
          /* @__PURE__ */ p(
            yt.Item,
            {
              "aria-label": ve ? `Create ${qe}` : `Confirm rename ${xe}`,
              title: ve ? `Create ${qe}` : `Confirm rename ${xe}`,
              className: `shrink-0 ${w.btnSize} rounded flex items-center justify-center outline-none cursor-pointer ${w.editConfirm}`,
              onSelect: (Me) => {
                Me.preventDefault(), me();
              },
              onTouchStart: () => {
              },
              children: /* @__PURE__ */ p(vr, { className: w.btnIcon, "aria-hidden": !0 })
            }
          ),
          /* @__PURE__ */ p(
            yt.Item,
            {
              "aria-label": ve ? `Cancel new ${qe}` : `Cancel rename ${xe}`,
              title: ve ? `Cancel new ${qe}` : `Cancel rename ${xe}`,
              className: `shrink-0 ${w.btnSize} rounded flex items-center justify-center outline-none cursor-pointer mr-1 ${w.editCancel}`,
              onSelect: (Me) => {
                Me.preventDefault(), Re();
              },
              onTouchStart: () => {
              },
              children: /* @__PURE__ */ p(br, { className: w.btnIcon, "aria-hidden": !0 })
            }
          )
        ] }) : /* @__PURE__ */ I(Mt, { children: [
          /* @__PURE__ */ p(
            wf,
            {
              item: B,
              isActive: he,
              itemSize: A,
              itemRender: C,
              closeOnSelect: h,
              onSelect: i,
              d: w
            }
          ),
          !De && /* @__PURE__ */ I(Mt, { children: [
            /* @__PURE__ */ p(
              yt.Item,
              {
                "aria-label": `Rename ${xe}`,
                title: `Rename ${xe}`,
                className: `shrink-0 ${w.btnSize} rounded flex items-center justify-center outline-none cursor-pointer ${he ? w.btnActive : w.btnBase}`,
                onSelect: (Me) => {
                  Me.preventDefault(), Se(B.id, B.name);
                },
                onTouchStart: () => {
                },
                disabled: m,
                children: /* @__PURE__ */ p($u, { className: w.btnIcon, "aria-hidden": !0 })
              }
            ),
            s && /* @__PURE__ */ p(
              yt.Item,
              {
                "aria-label": `Duplicate ${xe}`,
                title: `Duplicate ${xe}`,
                className: `shrink-0 ${w.btnSize} rounded flex items-center justify-center outline-none cursor-pointer ${he ? w.btnActive : w.btnBase}`,
                onSelect: (Me) => {
                  Me.preventDefault();
                  const dt = s(B.id);
                  dt && Se(dt, `${B.name} Copy`);
                },
                onTouchStart: () => {
                },
                disabled: m,
                children: /* @__PURE__ */ p(nl, { className: w.btnIcon, "aria-hidden": !0 })
              }
            ),
            /* @__PURE__ */ p(
              yt.Item,
              {
                "aria-label": `Delete ${xe}`,
                title: `Delete ${xe}`,
                className: `shrink-0 ${w.btnSize} rounded flex items-center justify-center outline-none cursor-pointer mr-1 ${t.length <= E ? w.btnDisabled : he ? w.btnDangerActive : w.btnDanger}`,
                onSelect: (Me) => {
                  Me.preventDefault(), a(B.id);
                },
                onTouchStart: () => {
                },
                disabled: m || t.length <= E,
                children: /* @__PURE__ */ p(Go, { className: w.btnIcon, "aria-hidden": !0 })
              }
            )
          ] })
        ] }) }),
        X && oe && /* @__PURE__ */ p(
          "p",
          {
            role: "alert",
            "data-im-error": !0,
            className: "px-3 pb-1 text-[10px] leading-tight text-[color:var(--ui-danger-text)]",
            children: oe
          }
        )
      ] }, B.id);
    }) }),
    /* @__PURE__ */ I("div", { className: `shrink-0 ${D ? "opacity-40 pointer-events-none" : ""}`, children: [
      d && /* @__PURE__ */ I(Mt, { children: [
        /* @__PURE__ */ p(yt.Separator, { className: w.separator }),
        /* @__PURE__ */ I(
          yt.Item,
          {
            className: `w-full text-left ${w.itemPad} rounded flex items-center gap-2 transition-colors outline-none cursor-pointer select-none ${w.itemDefault} ui-row`,
            onSelect: (B) => {
              B.preventDefault(), d();
            },
            onTouchStart: () => {
            },
            disabled: m,
            children: [
              /* @__PURE__ */ p(qr, { className: `${w.btnIcon} ${w.icon}` }),
              "Reset to Default"
            ]
          }
        )
      ] }),
      (l || c || u || f) && /* @__PURE__ */ p(yt.Separator, { className: w.separator }),
      l && /* @__PURE__ */ I(
        yt.Item,
        {
          className: `w-full text-left ${w.itemPad} rounded flex items-center gap-2 transition-colors outline-none cursor-pointer select-none ${w.itemDefault} ui-row`,
          onSelect: (B) => {
            B.preventDefault();
            const he = l();
            he && Se(he, "");
          },
          onTouchStart: () => {
          },
          disabled: m,
          children: [
            /* @__PURE__ */ p(bo, { className: `${w.btnIcon} ${w.icon}` }),
            "New ",
            qe
          ]
        }
      ),
      c && /* @__PURE__ */ I(
        yt.Item,
        {
          className: `w-full text-left ${w.itemPad} rounded flex items-center gap-2 transition-colors outline-none cursor-pointer select-none ${w.itemDefault} ui-row`,
          onSelect: (B) => {
            B.preventDefault(), c();
          },
          onTouchStart: () => {
          },
          disabled: m,
          children: [
            /* @__PURE__ */ I("svg", { className: `${w.btnIcon} ${w.icon}`, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", children: [
              /* @__PURE__ */ p("path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" }),
              /* @__PURE__ */ p("polyline", { points: "7 10 12 15 17 10" }),
              /* @__PURE__ */ p("line", { x1: "12", y1: "15", x2: "12", y2: "3" })
            ] }),
            "Import"
          ]
        }
      ),
      u && /* @__PURE__ */ I(
        yt.Item,
        {
          className: `w-full text-left ${w.itemPad} rounded flex items-center gap-2 transition-colors outline-none cursor-pointer select-none ${w.itemDefault} ui-row`,
          onSelect: (B) => {
            B.preventDefault(), u();
          },
          onTouchStart: () => {
          },
          disabled: m,
          children: [
            /* @__PURE__ */ I("svg", { className: `${w.btnIcon} ${w.icon}`, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", children: [
              /* @__PURE__ */ p("path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" }),
              /* @__PURE__ */ p("polyline", { points: "17 8 12 3 7 8" }),
              /* @__PURE__ */ p("line", { x1: "12", y1: "3", x2: "12", y2: "15" })
            ] }),
            "Export"
          ]
        }
      ),
      f && /* @__PURE__ */ I(
        yt.Item,
        {
          className: `w-full text-left ${w.itemPad} rounded flex items-center gap-2 transition-colors outline-none cursor-pointer select-none ${w.itemDefault} ui-row`,
          onSelect: (B) => {
            B.preventDefault(), f();
          },
          onTouchStart: () => {
          },
          disabled: m,
          children: [
            /* @__PURE__ */ p(Go, { className: `${w.btnIcon} ${w.icon}` }),
            "Trash"
          ]
        }
      )
    ] })
  ] });
}
function Pr({
  onClick: n,
  icon: e,
  disabled: t = !1,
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
  var H;
  Es();
  const f = Ti(), h = Ts(), m = Dl(), g = N(!1), v = N(null), y = Zd(), x = !!y && d !== void 0, S = y && d !== void 0 ? y.isSelected(d) : a, k = t || (y && d !== void 0 ? !y.canToggle(d) : !1), E = () => {
    k || (y && d !== void 0 ? y.toggle(d) : n());
  }, C = Co(E, k), { myIndex: F, highlighted: M, pointerMove: w, api: A } = Ol({
    label: () => Ll(o),
    activate: E,
    disabled: k,
    group: u,
    itemId: d
  }), { query: D } = vf(), $ = D.trim() !== "" && F < 0, q = bf(), _ = u == null ? void 0 : u.trim(), oe = !!_ && F >= 0 && (F === 0 || ((H = A == null ? void 0 : A.items[F - 1]) == null ? void 0 : H.group) !== _), le = _ && y ? ((A == null ? void 0 : A.items) ?? []).filter((V) => V.group === _ && V.itemId).map((V) => V.itemId).filter((V) => !y.isDisabled(V)) : [], ce = y && le.length > 0 ? y.groupState(le) : "none", P = r === "danger" ? f.itemDanger : f.itemDefault;
  return /* @__PURE__ */ I(Mt, { children: [
    oe && /* Sticky wrapper: visual only — header keeps its exact look/hover and
    the Radix Item stays its sibling (keyboard order untouched). */
    /* @__PURE__ */ p("div", { "data-sticky-header": !0, children: /* @__PURE__ */ p(
      "div",
      {
        "data-menu-group": _,
        role: "presentation",
        className: `ui-label shrink-0 select-none font-semibold uppercase tracking-wider ${y && le.length > 0 ? "" : "pointer-events-none"}`,
        style: m,
        children: y && le.length > 0 ? /* @__PURE__ */ I("span", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ p(
            "button",
            {
              type: "button",
              tabIndex: -1,
              "aria-label": `Select all ${_}`,
              onMouseDown: (V) => V.preventDefault(),
              onClick: () => y.toggleGroup(le),
              className: "flex shrink-0 cursor-pointer items-center justify-center rounded pointer-events-auto",
              children: /* @__PURE__ */ p(
                lo,
                {
                  checked: ce === "all",
                  indeterminate: ce === "some",
                  indicator: y.indicator
                }
              )
            }
          ),
          /* @__PURE__ */ p("span", { className: "flex-1 truncate", children: _ })
        ] }) : _
      }
    ) }),
    /* @__PURE__ */ I(
      yt.Item,
      {
        ref: v,
        id: q && F >= 0 ? `${q}-opt-${F}` : void 0,
        "data-ei": F >= 0 ? F : void 0,
        ...x ? { role: "menuitemcheckbox", "aria-checked": S } : {},
        style: { ...h, display: $ ? "none" : void 0 },
        className: `w-full text-left rounded flex items-center gap-2 outline-none cursor-pointer select-none ${P} ${x ? "" : a ? "ui-item-selected" : ""} ${M ? "ui-item-highlighted" : ""} ${k ? "opacity-30 pointer-events-none" : ""} ${i}`,
        onSelect: (V) => {
          if (g.current) {
            g.current = !1;
            return;
          }
          if (C.takeGhost()) {
            V.preventDefault();
            return;
          }
          if (C.suppressSelect()) {
            (s || x) && V.preventDefault();
            return;
          }
          if (x) {
            V.preventDefault(), y && d !== void 0 && y.toggle(d);
            return;
          }
          s && V.preventDefault(), n();
        },
        onClick: C.onClick,
        onPointerDown: C.onPointerDown,
        onPointerUp: C.onPointerUp,
        onPointerCancel: C.onPointerCancel,
        onPointerMove: w,
        onTouchStart: () => {
        },
        disabled: k,
        children: [
          x && /* @__PURE__ */ p(lo, { checked: S, disabled: k, indicator: y.indicator }),
          e && /* @__PURE__ */ p("span", { className: `${f.icon} shrink-0`, children: e }),
          /* @__PURE__ */ p("span", { className: "flex-1 truncate", children: o }),
          c && /* @__PURE__ */ p("span", { className: "shrink-0 ml-1 flex items-center", children: c }),
          l && /* @__PURE__ */ p(
            "span",
            {
              className: `shrink-0 ml-1 p-0.5 rounded ${f.rightAction}`,
              title: l.title,
              onPointerDown: (V) => {
                V.stopPropagation(), V.preventDefault(), g.current = !0, l.onClick();
              },
              onPointerUp: (V) => V.stopPropagation(),
              onClick: (V) => {
                V.stopPropagation(), V.preventDefault();
              },
              children: l.icon
            }
          )
        ]
      }
    )
  ] });
}
function Fl({ id: n, label: e, icon: t, width: r, side: i = "right", children: o, contentClassName: s, touchPresentation: a }) {
  const { chain: l, setChain: c, morph: u, keyboardOpened: d, setKeyboardOpened: f } = An(Rs), h = l.includes(n), m = a ?? "replace", g = nt && m === "accordion", v = nt && m === "replace", y = l[l.length - 1] === n;
  Es();
  const x = pf(), S = ei(), k = wo();
  Mi((S == null ? void 0 : S.ownerDocument) ?? k);
  const E = N(null), C = N(null), F = N(null), M = N(null), w = N(0), A = N(0), D = N(null), $ = N(null), [q, _] = ne(h), [oe, le] = ne(!1), ce = !h && q;
  se(() => {
    h && _(!0);
  }, [h]), se(() => () => {
    $.current != null && window.clearTimeout($.current), $.current = null;
  }, []);
  const P = () => c((z) => {
    const te = z.indexOf(n);
    return te >= 0 ? z.slice(0, te) : z;
  }), H = (z, te) => {
    var Ze;
    const ge = (Ze = E.current) == null ? void 0 : Ze.ownerDocument;
    if (!ge) return;
    let ie = 0;
    const ee = () => {
      ge.removeEventListener("click", Te, !0), ge.removeEventListener("pointerdown", $e, !0), ie && window.clearTimeout(ie);
    }, Te = (Ve) => {
      if (Math.hypot(Ve.clientX - z, Ve.clientY - te) > 14) {
        ee();
        return;
      }
      const W = Ve.target;
      if (W != null && W.closest('[role="menuitem"]')) {
        ee();
        return;
      }
      Ve.preventDefault(), Ve.stopImmediatePropagation(), ee();
    }, $e = () => ee();
    ge.addEventListener("click", Te, !0), ge.addEventListener("pointerdown", $e, !0), ie = window.setTimeout(ee, 600);
  }, V = () => {
    if (v && Br(u)) {
      const z = C.current, te = M.current;
      if (z && te && z.isConnected && te.isConnected) {
        const ge = z.getBoundingClientRect();
        delete te.dataset.submenuOpen, delete te.dataset.submenuInert, z.style.visibility = "hidden", ao(A, te, ge);
      }
    }
    P();
  }, ye = Mo(), T = Is(), ue = N(T);
  ue.current = T;
  const Se = N(null);
  se(() => {
    var te;
    const z = {
      label: e,
      activate: () => {
        f(n), c((ge) => ge.includes(n) ? ge : [...ge, n]);
      },
      submenu: !0
    };
    return Se.current = z, (te = ue.current) == null ? void 0 : te.register(z);
  }, []);
  const me = T && Se.current ? T.items.indexOf(Se.current) : -1, Re = me >= 0 && me === T.highlightedIndex, qe = Q(() => {
    const z = E.current;
    if (!z) return null;
    const te = z.getBoundingClientRect();
    return { left: te.left, top: te.top, width: te.width, height: te.height };
  }, []), Ae = So({
    visible: h,
    /* Replace owns the transition (FLIP via playRectMorph on both edges);
       the generic scale/fade would fight it. Desktop side flyouts keep it. */
    morph: u && !v,
    anchor: qe,
    onClosed: () => _(!1)
  }), ke = N(() => {
  }), B = N(() => {
  }), he = N(() => {
  });
  As(h && y, ye, ke, {
    onCloseSub: () => {
      V(), T && me >= 0 && T.setHighlighted(me, "keyboard");
    }
  });
  const X = N(d);
  X.current = d, se(() => {
    h && (X.current === n ? (ye.setHighlighted(0, "keyboard"), requestAnimationFrame(() => {
      var z;
      return (z = C.current) == null ? void 0 : z.focus();
    }), f(null)) : ye.setHighlighted(-1, "keyboard"));
  }, [h]), Ds(h, B), $s(h, ye, ke, C, !y, he), se(() => {
    if (!g || !h) return;
    const z = E.current, te = (z == null ? void 0 : z.closest("[data-submenu-panel]")) ?? (z == null ? void 0 : z.closest('[role="menu"]'));
    if (te)
      return te.dataset.submenuOpen = "accordion", () => {
        delete te.dataset.submenuOpen;
      };
  }, [g, h]);
  const [ve, xe] = ne(null);
  mt(() => {
    const z = C.current;
    if (!z) return;
    const te = () => {
      const ee = F.current;
      if (!ee) {
        z.style.removeProperty("--ui-submenu-sticky-top");
        return;
      }
      const Te = getComputedStyle(ee), $e = (parseFloat(Te.top) || 0) + ee.getBoundingClientRect().height + (parseFloat(Te.marginBottom) || 0);
      z.style.setProperty("--ui-submenu-sticky-top", `${Math.max(0, $e)}px`);
    };
    te();
    const ge = F.current;
    if (!ge) return () => {
      z.style.removeProperty("--ui-submenu-sticky-top");
    };
    const ie = new ResizeObserver(te);
    return ie.observe(ge), () => {
      ie.disconnect(), z.style.removeProperty("--ui-submenu-sticky-top");
    };
  }, [h, ve, oe]), se(() => {
    if (!h || !oe) return;
    const z = C.current;
    if (z)
      return ws(z);
  }, [h, oe, ve]), mt(() => {
    if (!h || !nt || g) {
      xe(null);
      return;
    }
    const z = E.current, te = z == null ? void 0 : z.closest('[role="menu"]');
    if (!z || !te) return;
    M.current = te;
    const ge = z.getBoundingClientRect(), ie = te.getBoundingClientRect(), ee = parseInt(getComputedStyle(te).zIndex, 10) || 0;
    xe({
      presentation: "replace",
      sideOffset: ie.left - ge.right,
      alignOffset: ie.top - ge.top,
      width: ie.width,
      childZ: ee + 2
    }), te.dataset.submenuOpen = "replace", C.current && Br(u) && (C.current.style.visibility = "hidden");
    const Te = window.setTimeout(() => {
      te.isConnected && (te.dataset.submenuInert = "replace");
    }, 320);
    return () => {
      window.clearTimeout(Te), delete te.dataset.submenuOpen, delete te.dataset.submenuInert, M.current === te && (M.current = null);
    };
  }, [h, m]), mt(() => {
    if (!h || !v || !ve || !oe || !Br(u)) return;
    const z = C.current, te = M.current;
    if (!z || !te) return;
    z.style.visibility = "hidden";
    let ge = 0, ie = 0;
    return ge = requestAnimationFrame(() => {
      ie = requestAnimationFrame(() => {
        if (!z.isConnected || !te.isConnected) return;
        const ee = te.getBoundingClientRect();
        !ee.width || !ee.height || (z.style.visibility = "visible", ao(w, z, ee));
      });
    }), () => {
      cancelAnimationFrame(ge), cancelAnimationFrame(ie);
    };
  }, [h, v, ve, oe]), St.useLayoutEffect(() => {
    var te;
    if (!h || ye.highlightedIndex < 0 || ye.pointerDriven) return;
    const z = (te = C.current) == null ? void 0 : te.querySelector(`[data-ei="${ye.highlightedIndex}"]`);
    Kn(z, "nearest", C.current);
  }, [h, ye.highlightedIndex, ye.pointerDriven]);
  const De = N(null), Me = Q((z) => {
    var te;
    if (z) {
      z.addEventListener("keydown", ke.current, { capture: !0 }), z.addEventListener("wheel", B.current, { passive: !1 });
      const ge = z.ownerDocument;
      De.current = ge, ge.addEventListener("keydown", he.current, { capture: !0 });
    } else
      (te = De.current) == null || te.removeEventListener("keydown", he.current, { capture: !0 }), De.current = null;
    C.current = z, le(!!z), Ae(z);
  }, [Ae]), dt = bt(), rt = { padding: `${J(8, 12, dt)}px ${J(12, 16, dt)}px`, fontSize: J(12, 14, dt) }, be = `w-full text-left rounded flex items-center gap-2 outline-none cursor-pointer select-none justify-between ui-item${Re ? " ui-item-highlighted" : ""}${ce ? " ui-sub-closing" : ""}`, Fe = `ui-menu rounded-lg shadow-xl z-[210] p-1 flex flex-col select-none max-h-[min(85vh,calc(100dvh-16px))] overflow-y-auto min-w-0 scrollbar-custom ${r || "w-48"} ${s || ""}`;
  return /* @__PURE__ */ I(yt.Sub, { open: h || q, onOpenChange: (z) => c((te) => {
    if (!z) {
      const ge = te.indexOf(n);
      return ge >= 0 ? te.slice(0, ge) : te;
    }
    return te.includes(n) ? te : [...te, n];
  }), children: [
    /* @__PURE__ */ I(
      yt.SubTrigger,
      {
        ref: E,
        "data-ei": me >= 0 ? me : void 0,
        "data-submenu-header": nt ? "true" : void 0,
        style: rt,
        className: be,
        onTouchStart: () => {
        },
        onPointerMove: (z) => {
          const te = Eo(z.nativeEvent);
          T && me >= 0 && te && T.setHighlighted(me, "pointer"), te && z.defaultPrevented && z.pointerType !== "touch" && !h && !g && $.current == null && ($.current = window.setTimeout(() => {
            $.current = null, f(null), c((ge) => ge.includes(n) ? ge : [...ge, n]);
          }, 100));
        },
        onPointerLeave: () => {
          $.current != null && (window.clearTimeout($.current), $.current = null);
        },
        onPointerDown: (z) => {
          z.pointerType === "pen" ? (z.preventDefault(), c((te) => h ? te.slice(0, te.indexOf(n)) : [...te, n])) : v && z.pointerType === "touch" && (D.current = { x: z.clientX, y: z.clientY });
        },
        onPointerUp: (z) => {
          if (!v || z.pointerType !== "touch") return;
          const te = D.current;
          D.current = null, !(!te || h) && (Math.hypot(z.clientX - te.x, z.clientY - te.y) > 8 || (f(null), H(z.clientX, z.clientY), c((ge) => ge.includes(n) ? ge : [...ge, n])));
        },
        onPointerCancel: () => {
          D.current = null;
        },
        onClick: (z) => {
          if (vl(z.currentTarget, z)) {
            z.preventDefault();
            return;
          }
          !g || !h || (z.preventDefault(), z.stopPropagation(), V());
        },
        children: [
          i === "left" && /* @__PURE__ */ p(ro, { className: "w-3 h-3 ui-icon rotate-180 order-first" }),
          /* @__PURE__ */ I("span", { className: "flex items-center gap-2", children: [
            t && /* @__PURE__ */ p("span", { className: "ui-icon shrink-0", children: t }),
            e
          ] }),
          i === "right" && /* @__PURE__ */ p(ro, { className: "w-3 h-3 ui-icon" })
        ]
      }
    ),
    g && h && /* The accordion body: rendered INLINE in the parent card, below the
    reordered header row. No portal, no positioning — the card simply
    grows and the panel fades/slides in. */
    /* @__PURE__ */ p("div", { "data-submenu-panel": !0, className: "ui-submenu-panel", children: o }),
    !g && /* @__PURE__ */ p(yt.Portal, { container: S ?? void 0, children: /* @__PURE__ */ p(
      yt.SubContent,
      {
        ref: Me,
        ...x,
        onPointerMoveCapture: Cs,
        "data-submenu-content": !0,
        "data-submenu-presentation": ve == null ? void 0 : ve.presentation,
        className: Fe,
        align: ve ? "start" : void 0,
        sideOffset: ve ? ve.sideOffset : 8,
        alignOffset: ve ? ve.alignOffset : -4,
        collisionPadding: 8,
        style: ve ? { width: ve.width, zIndex: ve.childZ } : void 0,
        onPointerLeave: ye.pointerLeave,
        onFocusOutside: (z) => {
          const te = z.target, ge = C.current;
          if (!te || !ge) return;
          const ie = te.closest('[role="menu"], [data-radix-menu-content], [data-radix-popper-content-wrapper]');
          if (!ie) return;
          if (ge.contains(te) || ge.contains(ie)) {
            z.preventDefault();
            return;
          }
          const ee = ie.getAttribute("aria-labelledby"), Te = ee ? te.ownerDocument.getElementById(ee) : null;
          Te && ge.contains(Te) && z.preventDefault();
        },
        children: /* @__PURE__ */ I(Ri.Provider, { value: ye, children: [
          ve && /* Back is a NORMAL menu item (same row height/padding as every
          other row), pinned above the scrolling list with the standard
          divider beneath it. It names the immediate parent. */
          /* @__PURE__ */ p(
            "div",
            {
              ref: F,
              "data-submenu-back": !0,
              className: "sticky -top-1 z-10 -mx-1 -mt-1 mb-1 shrink-0 border-b border-[color:var(--ui-sep)] bg-[var(--ui-menu-bg)]",
              children: /* @__PURE__ */ p(
                Pr,
                {
                  keepOpen: !0,
                  onClick: V,
                  icon: /* @__PURE__ */ p(rl, { className: "h-3.5 w-3.5 shrink-0" }),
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
const Rr = 8, vv = ({ open: n, x: e, y: t, onClose: r, children: i, containerRef: o, label: s = "Context menu", theme: a, morph: l = !0 }) => {
  const c = en(), u = a ? { theme: a, attrs: { "data-theme": a } } : c ? kl(void 0, c) : { theme: "light", attrs: { "data-theme": "light" } }, { theme: d } = u, f = bt(), h = J(12, 14, f), m = N(null), g = Ni(), [v, y] = ne(!1), [x, S] = ne([]), [k, E] = ne(null), C = Mo();
  Mi((g == null ? void 0 : g.document) ?? null, n ? { x: e, y: t } : null), se(() => {
    if (n)
      return C.setHighlighted(-1, "keyboard"), xl(r);
  }, [n, r]);
  const F = N({ left: e, top: t });
  n && (F.current = { left: e, top: t });
  const M = Q(() => ({ left: F.current.left, top: F.current.top, width: 0, height: 0 }), []), w = So({
    visible: !0,
    morph: l,
    anchor: M,
    cloneOnUnmount: !0
  }), A = N(() => {
  }), D = N(() => {
  }), $ = N(() => {
  });
  As(n, C, A), mt(() => {
    if (!n || C.highlightedIndex < 0 || C.pointerDriven) return;
    const ce = m.current;
    Kn(
      ce == null ? void 0 : ce.querySelector(`[data-ei="${C.highlightedIndex}"]`),
      "nearest",
      ce
    );
  }, [n, C.highlightedIndex, C.pointerDriven]), Ds(n, D), $s(n, C, A, m, x.length > 0, $);
  const q = N(null), _ = Q((ce) => {
    var P;
    if (ce) {
      ce.addEventListener("keydown", A.current, { capture: !0 }), ce.addEventListener("wheel", D.current, { passive: !1 });
      const H = ce.ownerDocument;
      q.current = H, H.addEventListener("keydown", $.current, { capture: !0 });
    } else
      (P = q.current) == null || P.removeEventListener("keydown", $.current, { capture: !0 }), q.current = null;
    m.current = ce, y(!!ce), w(ce);
  }, [w]), [oe, le] = ne(null);
  return mt(() => {
    var B;
    if (!n || !v || !m.current) return;
    const ce = m.current, P = ce.offsetWidth, H = ce.offsetHeight, V = g ?? null, T = (V ? pr(V) : { usable: { x: 0, y: 0, width: 0, height: 0 } }).usable, ue = (B = o == null ? void 0 : o.current) == null ? void 0 : B.getBoundingClientRect(), Se = ue ? Math.min(ue.right, T.x + T.width) : T.x + T.width, me = ue ? Math.min(ue.bottom, T.y + T.height) : T.y + T.height, Re = ue ? Math.max(ue.left, T.x) : T.x, qe = ue ? Math.max(ue.top, T.y) : T.y;
    let Ae = Math.max(qe + Rr, F.current.top), ke = Math.max(Re + Rr, F.current.left);
    ke + P > Se && (ke = Math.max(Re + Rr, Se - P - Rr)), Ae + H > me && (Ae = Math.max(qe + Rr, me - H - Rr)), le({ left: ke, top: Ae });
  }, [n, v, e, t, o]), n ? /* @__PURE__ */ I(yt.Root, { open: n, onOpenChange: (ce) => {
    ce || r();
  }, modal: !1, children: [
    /* @__PURE__ */ p(yt.Trigger, { asChild: !0, children: /* @__PURE__ */ p("span", { style: { position: "fixed", inset: 0 }, "aria-hidden": "true" }) }),
    /* @__PURE__ */ p(yt.Portal, { children: /* @__PURE__ */ p(Ns.Provider, { value: d, children: /* @__PURE__ */ p(Ms.Provider, { value: u.attrs, children: /* @__PURE__ */ p(Rs.Provider, { value: { chain: x, setChain: S, morph: l, keyboardOpened: k, setKeyboardOpened: E }, children: /* @__PURE__ */ p(Ri.Provider, { value: C, children: /* @__PURE__ */ p(
      yt.Content,
      {
        ref: _,
        onPointerMoveCapture: Cs,
        ...u.attrs,
        "aria-label": s,
        "aria-labelledby": void 0,
        "data-ui-fixed": !0,
        className: "fixed ui-menu rounded-lg shadow-xl p-1 z-[9999] min-w-[180px] max-h-[85vh] overflow-y-auto scrollbar-custom",
        style: {
          fontSize: h,
          left: (oe == null ? void 0 : oe.left) ?? F.current.left,
          top: (oe == null ? void 0 : oe.top) ?? F.current.top,
          touchAction: "manipulation"
        },
        onPointerLeave: C.pointerLeave,
        children: i
      }
    ) }) }) }) }) })
  ] }) : null;
}, bv = ({ onClick: n, variant: e = "default", icon: t, disabled: r = !1, selected: i = !1, trailing: o, children: s }) => {
  const a = bt(), l = { padding: `${J(8, 12, a)}px ${J(12, 16, a)}px`, fontSize: J(12, 14, a) }, c = Is(), u = N(c);
  u.current = c;
  const d = N(null), f = bl();
  se(() => {
    var v;
    const g = { label: Ll(s), activate: () => {
      r || n();
    } };
    return d.current = g, (v = u.current) == null ? void 0 : v.register(g);
  }, []);
  const h = c && d.current ? c.items.indexOf(d.current) : -1, m = !r && h >= 0 && h === c.highlightedIndex;
  return /* @__PURE__ */ I(
    yt.Item,
    {
      "data-ei": h >= 0 ? h : void 0,
      onClick: (g) => {
        if (!r) {
          if (f.takeGhost()) {
            g.preventDefault();
            return;
          }
          n();
        }
      },
      onPointerMove: (g) => {
        !r && c && h >= 0 && Eo(g.nativeEvent) && c.setHighlighted(h, "pointer");
      },
      onTouchStart: () => {
      },
      disabled: r,
      style: l,
      className: `w-full text-left flex items-center gap-2 rounded cursor-pointer ${r ? "opacity-40 cursor-default" : e === "danger" ? "ui-item ui-item-danger" : "ui-item"} ${i ? "ui-item-selected" : ""} ${m ? "ui-item-highlighted" : ""}`,
      children: [
        t,
        /* @__PURE__ */ p("span", { className: "flex-1 truncate", children: s }),
        o && /* @__PURE__ */ p("span", { className: "shrink-0 ml-1 flex items-center", children: o })
      ]
    }
  );
}, xv = () => /* @__PURE__ */ p(yt.Separator, { className: "ui-sep my-1" }), wv = (n) => /* @__PURE__ */ p(Fl, { ...n, width: n.width || "min-w-[180px]!", contentClassName: "z-[10000]" }), ut = 8, Bl = "[data-modal-stack]", Zi = 0.94;
function da({
  iconSize: n,
  boxSize: e,
  marginY: t,
  marginRight: r
}) {
  return /* @__PURE__ */ p(
    or.Close,
    {
      "data-modal-close": !0,
      "aria-label": "Close",
      title: "Close",
      style: { width: e, height: e, marginTop: t, marginBottom: t, marginRight: r },
      className: "cursor-pointer inline-flex items-center justify-center shrink-0 rounded-md text-[color:var(--ui-modal-muted)] hover:text-[color:var(--ui-modal-title)] transition-colors",
      children: /* @__PURE__ */ p(br, { "aria-hidden": "true", style: { width: n, height: n } })
    }
  );
}
function Ir() {
  return typeof window < "u" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
function Vn(n) {
  if (!n) return { top: 0, height: 0, bottom: 0 };
  const e = n.visualViewport, t = e ? e.offsetTop : 0, r = e ? e.height : n.innerHeight;
  return { top: t, height: r, bottom: t + r };
}
function Sf(n, e, t) {
  const r = ++n.current;
  e.style.transition = "none", e.style.transformOrigin = "center", e.style.transform = `scale(${Zi})`, e.getBoundingClientRect(), requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      n.current === r && (e.style.transition = `transform ${Jt}ms ${Qn}`, e.style.transform = "none", window.setTimeout(() => {
        n.current === r && (e.style.transition = "", e.style.transform = "", e.style.transformOrigin = "", t());
      }, Jt + 60));
    });
  });
}
function fa(n, e, t) {
  const r = ++n.current, i = e.getBoundingClientRect(), o = 1 - Zi, s = { left: i.left + i.width * o / 2, top: i.top + i.height * o / 2, width: i.width * Zi, height: i.height * Zi };
  e.style.transition = `transform ${Jt}ms ${Qn}, opacity 170ms ease`, e.style.transformOrigin = "0 0", e.style.transform = dl(i, s), e.style.opacity = "0", window.setTimeout(() => {
    n.current === r && (e.style.visibility = "hidden", t(), requestAnimationFrame(() => {
      n.current !== r || e.isConnected || (e.style.transition = "", e.style.transform = "", e.style.transformOrigin = "", e.style.opacity = "", e.style.visibility = "");
    }));
  }, Jt + 60);
}
function Bo(n) {
  const e = n.parentNode;
  return e ? Array.from(e.children).filter((t) => un(t) && t !== n && t.matches(Bl) && (t.compareDocumentPosition(n) & Node.DOCUMENT_POSITION_FOLLOWING) !== 0).filter((t) => t.getAttribute("data-state") === "open") : [];
}
function Ki(n) {
  const e = n.parentNode;
  return e ? Array.from(e.children).filter((t) => un(t) && t !== n && t.matches(Bl) && (t.compareDocumentPosition(n) & Node.DOCUMENT_POSITION_PRECEDING) !== 0).filter((t) => t.getAttribute("data-state") === "open") : [];
}
function Ls({
  open: n,
  onClose: e,
  title: t,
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
  const v = en(), y = bs(
    { mode: h, accent: g, surface: m, context: "surface" },
    v
  ), x = y.mode, S = y.surface, k = y.accent, E = N(null), C = N(null), F = N(null), M = bt(), w = J(20, 24, M), A = J(10, 12, M), D = J(12, 14, M), $ = J(14, 16, M), q = J(20, 24, M), _ = J(20, 24, M), oe = J(20, 24, M), le = J(14, 16, M), ce = J(16, 20, M), P = J(36, 44, M), H = -(P - Math.round(D * 1.42)) / 2, V = -(P - Math.round($ * 1.42)) / 2, ye = -(P - le) / 2, T = -(P - ce) / 2, ue = J(10, 12, M), Se = J(12, 14, M), me = J(8, 10, M), Re = J(4, 6, M), qe = { padding: `${A}px ${w}px` }, Ae = { fontSize: D }, ke = { padding: `${_}px ${q}px 16px ${q}px` }, B = { fontSize: $ }, he = { padding: `0 ${q}px 16px` }, X = { padding: `${oe}px ${q}px` }, ve = { fontSize: ue, padding: `${Re}px ${me}px` }, [xe, De] = ne(!1), Me = N(null), dt = Q((L) => {
    E.current = L, L && (Me.current = L), De(L !== null);
  }, []), rt = ei(), be = Ni(), Fe = N(be);
  Fe.current = be;
  const z = N(null), te = N(!1), [ge, ie] = ne(null), ee = N(null), Te = N(!1), $e = N(!1), Ze = N(0), Ve = N({ w: 0, h: 0 }), W = N(!1), [fe, Ue] = ne(!1), [Be, Le] = ne(!1), Xt = N(0), Kt = N(!1), [j, Ee] = ne(!1), _e = N(l);
  _e.current = l;
  const Pe = N(!1), Ct = N(!1), ze = () => {
    Ct.current = !0, Ue(!0);
  }, et = () => {
    Ct.current = !1, Ue(!1);
  };
  se(() => {
    n || (ie(null), W.current = !1, Te.current = !1, Le(!1));
  }, [n]), mt(() => {
    if (n && !te.current) {
      const L = Fe.current ?? (typeof window < "u" ? window : null), pe = (L == null ? void 0 : L.document) ?? (typeof document < "u" ? document : null);
      pe && (Me.current = null, z.current = Nd(pe, E.current));
    }
    te.current = n;
  }, [n]);
  const nn = Q((L) => {
    L.preventDefault();
    const pe = z.current;
    if (!pe) return;
    const re = Me.current;
    re && (re.isConnected || (z.current = null, Ed(pe, re)));
  }, []);
  mt(() => {
    if (!n || W.current || !xe || !E.current) return;
    W.current = !0;
    const L = E.current.getBoundingClientRect(), pe = Fe.current ?? null, re = (pe == null ? void 0 : pe.innerWidth) ?? 0, Ke = Vn(pe);
    ie({
      left: Math.max(ut, Math.min((re - L.width) / 2, re - L.width - ut)),
      top: Math.max(Ke.top + ut, Math.min(Ke.top + (Ke.height - L.height) / 2, Ke.bottom - L.height - ut))
    });
  }, [n, xe]), mt(() => {
    if (!n || !xe || !l || Ir() || !E.current) return;
    const L = E.current, pe = Bo(L), re = pe[pe.length - 1];
    ze(), re ? ao(Xt, L, re.getBoundingClientRect(), et) : Sf(Xt, L, et);
  }, [n, xe]);
  const Nt = Q(() => {
    if (!d || Kt.current) return;
    const L = E.current, pe = !!L && Bo(L).length > 0;
    if (!L || !l || Ir() || pe) {
      e();
      return;
    }
    Kt.current = !0, Ee(!0), Pe.current = !0, ze(), fa(Xt, L, () => {
      Kt.current = !1, Ee(!1), et(), e();
    });
  }, [l, e, d]), qt = Q(() => {
    const L = E.current;
    if (!L || Pe.current || !_e.current || Ir() || Bo(L).length > 0) return;
    const pe = L.ownerDocument, re = L.cloneNode(!0);
    re.removeAttribute("data-modal-stack"), re.removeAttribute("data-state"), re.removeAttribute("role"), re.removeAttribute("data-aria-hidden"), re.removeAttribute("tabindex"), re.setAttribute("aria-hidden", "true"), re.style.pointerEvents = "none", pe.body.appendChild(re), fa({ current: 0 }, re, () => {
      re.isConnected && re.remove();
    });
  }, []);
  mt(() => () => qt(), [qt]);
  const Vt = N(n);
  mt(() => {
    const L = Vt.current;
    Vt.current = n, L && !n && qt();
  }, [n, xe, qt]), se(() => {
    if (!n || !xe || !l || !E.current) return;
    const L = E.current, pe = L.parentNode;
    if (!pe) return;
    let re = 0, Ke = null, He = !1;
    const Je = () => {
      re = 0;
      const je = Ki(L);
      if (je.length > 0)
        L.style.opacity = "", L.style.pointerEvents = "", Ke = je[je.length - 1].getBoundingClientRect(), He = !0, re = requestAnimationFrame(Je);
      else if (He) {
        He = !1, Ke && !Ir() && (ze(), ao(Xt, L, Ke, et)), Ke = null;
        const We = Fe.current ?? null;
        We == null || We.setTimeout(() => {
          !L || !L.isConnected || getComputedStyle(L).opacity !== "1" && (L.style.opacity = "1", L.style.pointerEvents = "");
        }, 240);
      }
    }, xt = new MutationObserver(() => {
      !re && Ki(L).length > 0 && (re = requestAnimationFrame(Je));
    });
    return xt.observe(pe, { childList: !0 }), () => {
      xt.disconnect(), re && cancelAnimationFrame(re);
    };
  }, [n, xe]), se(() => {
    if (!xe || !l || Ir() || !E.current) return;
    const L = E.current;
    let pe = Math.round(L.getBoundingClientRect().height), re = !1;
    const Ke = new ResizeObserver(() => {
      if (!L.isConnected) return;
      const He = Math.round(L.getBoundingClientRect().height);
      if (!re) {
        re = !0, pe = He;
        return;
      }
      if (Math.abs(He - pe) < 1) return;
      if (ee.current || Kt.current || Ki(L).length > 0) {
        pe = He;
        return;
      }
      if (Ct.current) return;
      const Je = pe;
      pe = He, ze();
      const xt = L.getBoundingClientRect(), je = Vn(Fe.current ?? null), We = !Te.current && !$e.current, _t = We ? je.top + (je.height - Je) / 2 : xt.top, wt = We ? je.top + (je.height - He) / 2 : xt.top;
      L.style.transition = "none", L.style.height = `${Je}px`, We && (L.style.top = `${_t}px`), C.current && (C.current.style.overflow = "hidden"), L.getBoundingClientRect(), requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          L.style.height === `${Je}px` && (L.style.transition = `height ${Jt}ms ${Qn}${We ? `, top ${Jt}ms ${Qn}` : ""}`, L.style.height = `${He}px`, We && (L.style.top = `${wt}px`), window.setTimeout(() => {
            L.style.height === `${He}px` && (L.style.transition = "", L.style.height = "", C.current && (C.current.style.overflow = ""), We && ie({ left: xt.left, top: wt }), et());
          }, Jt + 60));
        });
      });
    });
    return Ke.observe(L), () => Ke.disconnect();
  }, [xe]), se(() => {
    if (!xe || !E.current || l && !Ir()) return;
    const L = E.current, pe = new ResizeObserver(() => {
      if (!L.isConnected || ee.current || Kt.current || $e.current || Ki(L).length > 0) return;
      const re = Fe.current ?? null, Ke = Vn(re), He = (re == null ? void 0 : re.innerWidth) ?? 0, Je = L.getBoundingClientRect(), xt = Math.max(Ke.top + ut, Math.min(Je.top, Ke.bottom - Je.height - ut)), je = Math.max(ut, Math.min(Je.left, He - Je.width - ut));
      (Math.abs(xt - Je.top) > 0.5 || Math.abs(je - Je.left) > 0.5) && ie({ left: je, top: xt });
    });
    return pe.observe(L), () => pe.disconnect();
  }, [xe, l]);
  const K = Q(() => {
    const L = E.current;
    if (!L) return null;
    const pe = L.getBoundingClientRect();
    return { left: pe.left, top: pe.top, width: pe.width, height: pe.height };
  }, []), Z = Q((L, pe) => {
    const re = Fe.current ?? null, Ke = (re == null ? void 0 : re.innerWidth) ?? 0, He = Vn(re), Je = K(), xt = Je ? Je.width : Math.min(Ke - ut * 2, 576), je = Je ? Je.height : Math.min(He.height - ut * 2, 400);
    return {
      left: Math.max(ut, Math.min(L, Ke - xt - ut)),
      top: Math.max(He.top + ut, Math.min(pe, He.bottom - je - ut))
    };
  }, [K]);
  se(() => {
    if (!n) return;
    const L = Fe.current ?? null, pe = (L == null ? void 0 : L.visualViewport) ?? null;
    if (!L || !pe) return;
    const re = 120;
    $e.current = !1, Ve.current = { w: L.innerWidth, h: L.innerHeight };
    let Ke = 0;
    const He = () => {
      if (Kt.current || ee.current) return;
      const xt = (L == null ? void 0 : L.innerHeight) ?? 0, je = (L == null ? void 0 : L.innerWidth) ?? 0, _t = Vn(L).height < xt - re, wt = xt < Ve.current.h - re && je === Ve.current.w;
      _t || wt ? ($e.current = !0, Ze.current && (clearTimeout(Ze.current), Ze.current = 0)) : Ze.current || (Ze.current = (L == null ? void 0 : L.setTimeout(() => {
        $e.current = !1, Ze.current = 0, Le(!1);
      }, 600)) ?? 0), Le($e.current), !Ke && (Ke = requestAnimationFrame(() => {
        var Rn;
        Ke = 0;
        const _n = E.current;
        if (!_n) return;
        const jt = Vn(Fe.current ?? null), ct = _n.getBoundingClientRect(), jn = ((Rn = Fe.current) == null ? void 0 : Rn.innerWidth) ?? 0, pn = (L == null ? void 0 : L.innerHeight) ?? 0, rr = jt.height < pn - re || pn < Ve.current.h - re && (L == null ? void 0 : L.innerWidth) === Ve.current.w;
        Ve.current = { w: (L == null ? void 0 : L.innerWidth) ?? 0, h: pn };
        const Yt = ct.top >= jt.top + ut && ct.bottom <= jt.bottom - ut, at = () => {
          ie({
            left: Math.max(ut, Math.min((jn - ct.width) / 2, jn - ct.width - ut)),
            top: Math.max(jt.top + ut, Math.min(jt.top + (jt.height - ct.height) / 2, jt.bottom - ct.height - ut))
          });
        };
        if (rr && !nt) {
          if (Te.current) {
            Yt || ie(Z(ct.left, ct.top));
            return;
          }
          if (Yt) return;
          at();
          return;
        }
        if (!$e.current) {
          if (Te.current) {
            Yt || ie(Z(ct.left, ct.top));
            return;
          }
          Yt || at();
        }
      }));
    };
    pe.addEventListener("resize", He), pe.addEventListener("scroll", He);
    const Je = () => {
      Kt.current || ee.current || Ke || (Ke = requestAnimationFrame(() => {
        Ke = 0;
        const xt = E.current;
        if (!xt) return;
        const je = Fe.current ?? null, We = Vn(je), _t = (je == null ? void 0 : je.innerWidth) ?? 0, wt = xt.getBoundingClientRect();
        if (Te.current) {
          ie(Z(wt.left, wt.top));
          return;
        }
        ie({
          left: Math.max(ut, Math.min((_t - wt.width) / 2, _t - wt.width - ut)),
          top: Math.max(We.top + ut, Math.min(We.top + (We.height - wt.height) / 2, We.bottom - wt.height - ut))
        });
      }));
    };
    return L.addEventListener("orientationchange", Je), () => {
      pe.removeEventListener("resize", He), pe.removeEventListener("scroll", He), L.removeEventListener("orientationchange", Je), Ke && cancelAnimationFrame(Ke), Ze.current && clearTimeout(Ze.current);
    };
  }, [n, Z]);
  const Ce = Q((L) => {
    if (L.target.closest("button")) return;
    Te.current = !0;
    const pe = K();
    pe && (ie(Z(pe.left, pe.top)), ee.current = { startX: L.clientX, startY: L.clientY, posX: pe.left, posY: pe.top }, L.target.setPointerCapture(L.pointerId));
  }, [K, Z]), it = Q((L) => {
    const pe = ee.current;
    pe && (L.preventDefault(), ie(Z(pe.posX + L.clientX - pe.startX, pe.posY + L.clientY - pe.startY)));
  }, [Z]), Ge = Q(() => {
    ee.current = null;
  }, []), tt = ee.current !== null, pt = Q(() => {
    Te.current = !1;
    const L = Fe.current ?? null, pe = Vn(L), re = (L == null ? void 0 : L.innerWidth) ?? 0, Ke = E.current, He = Ke ? Ke.getBoundingClientRect() : { width: 0, height: 0 };
    ie({
      left: Math.max(ut, Math.min((re - He.width) / 2, re - He.width - ut)),
      top: Math.max(pe.top + ut, Math.min(pe.top + (pe.height - He.height) / 2, pe.bottom - He.height - ut))
    });
  }, []), gt = N(0), st = Q(() => {
    const L = Date.now();
    L - gt.current < 300 ? (gt.current = 0, pt()) : gt.current = L;
  }, [pt]), $t = ge !== null, zt = $t ? "" : "left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2", Qt = `${i ? `${i} w-full` : "max-w-xl w-full"}`, [hn, wr] = ne(null);
  se(() => {
    if (!n || u !== "visible-if-needed") {
      wr(null);
      return;
    }
    const L = Fe.current ?? null;
    if (L)
      return ml(L, (pe) => {
        wr((re) => {
          const Ke = Math.max(0, Math.floor(pe.usable.height - ut * 2));
          return re === Ke ? re : Ke;
        });
      });
  }, [n, u]);
  const tr = u === "visible-if-needed", kr = tr ? hn ?? (() => {
    const L = Fe.current ?? null;
    return L ? Math.max(0, Math.floor(pr(L).usable.height - ut * 2)) : 0;
  })() : null, Dn = {
    ...$t ? { left: ge.left, top: ge.top } : {},
    width: `min(100%, calc(100dvw - ${ut * 2}px))`,
    /* Keyboard up: legacy modals drop the max-height clamp and keep natural
       size; fit opt-ins cap to the visible usable frame. */
    ...tr ? { maxHeight: `${kr}px`, overflowY: "auto" } : Be ? {} : { maxHeight: `calc(100dvh - ${ut * 2}px)` }
  }, nr = Q((L) => {
    if (L.key !== "Enter" || L.shiftKey || L.metaKey || L.ctrlKey || L.altKey) return;
    const pe = L.target, re = F.current;
    if (!(!!pe.closest("[data-modal-close]") || !!re && re.contains(pe) && !!pe.closest('button, a, [role="button"]')) && pe.closest('input, textarea, select, button, a, [contenteditable], [role="button"], [role="menuitem"], [role="option"], [role="radio"], [role="checkbox"]') || document.querySelector('[data-radix-menu-content][data-state="open"], [data-radix-popper-content-wrapper][data-state="open"]') || !re) return;
    const He = Array.from(re.querySelectorAll("button[data-modal-confirm]")), Je = He.length > 0 ? He : Array.from(re.querySelectorAll("button")), xt = Je[Je.length - 1];
    !xt || xt.disabled || (L.preventDefault(), xt.click());
  }, []);
  return /* @__PURE__ */ p(xs, { theme: y, children: /* @__PURE__ */ p(or.Root, { open: n, onOpenChange: (L) => {
    L || Nt();
  }, children: /* @__PURE__ */ I(or.Portal, { container: rt ?? void 0, children: [
    /* @__PURE__ */ p(
      or.Overlay,
      {
        className: `ui-modal-overlay fixed inset-0 z-[9999]${j ? " ui-modal-overlay-closing" : ""}`,
        style: { touchAction: "manipulation" },
        onTouchEnd: (L) => {
          document.querySelector('[data-radix-menu-content][data-state="open"], [data-radix-popper-content-wrapper][data-state="open"]') || (L.preventDefault(), f && Nt());
        }
      }
    ),
    /* @__PURE__ */ I(
      or.Content,
      {
        ref: dt,
        "aria-modal": "true",
        onCloseAutoFocus: nn,
        onKeyDown: nr,
        onInteractOutside: (L) => {
          f || L.preventDefault();
        },
        "data-modal-stack": !0,
        "data-fit": tr ? "visible-if-needed" : void 0,
        "data-mode": x,
        "data-accent": k,
        "data-surface": S,
        className: `ui-modal fixed z-[10000] bg-[var(--ui-modal-bg)] border border-[color:var(--ui-modal-border)] rounded-lg shadow-xl overflow-hidden flex flex-col focus:outline-none ${zt} ${Qt}`,
        style: { touchAction: "manipulation", colorScheme: x, ...Object.keys(Dn).length > 0 ? Dn : {} },
        children: [
          c ? /* @__PURE__ */ I(
            "div",
            {
              style: ke,
              className: `flex items-center justify-between ${tt ? "cursor-grabbing" : "cursor-grab"}`,
              "data-testid": "modal-header",
              onPointerDown: (L) => {
                fe || Ce(L);
              },
              onPointerMove: it,
              onPointerUp: Ge,
              onClick: st,
              children: [
                /* @__PURE__ */ p(or.Title, { style: B, className: "font-bold text-[color:var(--ui-modal-title)] truncate", children: t }),
                d && /* @__PURE__ */ p(
                  da,
                  {
                    iconSize: ce,
                    boxSize: P,
                    marginY: V,
                    marginRight: T
                  }
                )
              ]
            }
          ) : /* @__PURE__ */ I(
            "div",
            {
              style: qe,
              className: `ui-modal-header flex items-center justify-between border-b border-[color:var(--ui-modal-header-border)] shrink-0 bg-[var(--ui-modal-header-bg)] ${tt ? "cursor-grabbing" : "cursor-grab"}`,
              "data-testid": "modal-header",
              onPointerDown: (L) => {
                fe || Ce(L);
              },
              onPointerMove: it,
              onPointerUp: Ge,
              onClick: st,
              children: [
                /* @__PURE__ */ I("div", { className: "flex items-center gap-2 min-w-0", children: [
                  r && /* @__PURE__ */ p("span", { className: "text-[color:var(--ui-modal-icon)] shrink-0", children: r }),
                  /* @__PURE__ */ p(or.Title, { style: Ae, className: "font-bold text-[color:var(--ui-modal-title)] truncate", children: t })
                ] }),
                /* @__PURE__ */ I("div", { className: "flex items-center gap-2", children: [
                  a && /* @__PURE__ */ I("button", { onClick: a, style: ve, className: "cursor-pointer flex items-center gap-1 text-[color:var(--ui-modal-muted)] hover:text-[color:var(--ui-modal-muted-hover)] transition-colors bg-[var(--ui-modal-control-bg)] hover:bg-[var(--ui-modal-control-hover-bg)] rounded shrink-0", children: [
                    /* @__PURE__ */ p(qr, { style: { width: Se, height: Se } }),
                    "Reset"
                  ] }),
                  d && /* @__PURE__ */ p(
                    da,
                    {
                      iconSize: le,
                      boxSize: P,
                      marginY: H,
                      marginRight: ye
                    }
                  )
                ] })
              ]
            }
          ),
          /* @__PURE__ */ p("div", { ref: C, "data-testid": "modal-body", style: c ? he : void 0, className: "overflow-y-auto flex-1 min-h-0 bg-[var(--ui-modal-body-bg)] text-[color:var(--ui-modal-body-text)]", children: s }),
          o && /* @__PURE__ */ p("div", { ref: F, style: c ? X : void 0, className: c ? "" : "shrink-0", children: c ? /* @__PURE__ */ p("div", { className: "flex items-center justify-end gap-2", children: o }) : o })
        ]
      }
    )
  ] }) }) });
}
function Kl({ children: n }) {
  const e = bt(), t = J(20, 24, e), r = J(8, 12, e);
  return /* @__PURE__ */ p("div", { className: "flex items-center justify-end gap-3 border-t border-[color:var(--ui-modal-border)] bg-[var(--ui-modal-footer-bg)]", style: { padding: `${r}px ${t}px` }, children: n });
}
const Cf = "inline-flex items-center gap-2 rounded-lg text-xs transition cursor-pointer select-none whitespace-nowrap active:shadow-[inset_0_0_0_2px_var(--ui-panel-bg)]", Nf = {
  zinc: "bg-[var(--ui-btn-solid-bg)] text-[color:var(--ui-btn-solid-text)] font-semibold border border-[color:var(--ui-btn-solid-border)] hover:bg-[var(--ui-btn-solid-hover-bg)] hover:border-[color:var(--ui-btn-solid-hover-border)] disabled:opacity-40 disabled:cursor-not-allowed",
  accent: "bg-[var(--ui-accent-solid)] text-[color:var(--ui-accent-action-text)] font-semibold border border-transparent hover:bg-[var(--ui-accent-solid-hover)] disabled:opacity-40 disabled:cursor-not-allowed",
  danger: "bg-[var(--ui-danger-solid)] text-white font-semibold border border-[color:var(--ui-danger-solid)] hover:bg-[var(--ui-danger-solid-hover)] disabled:opacity-40 disabled:cursor-not-allowed"
}, Ef = {
  /* Transparent border on every variant — auto-height buttons add the border
     to their height, so the bordered hero would otherwise be 2px taller. */
  ghost: "border border-transparent text-[color:var(--ui-text-muted)] font-medium hover:bg-[var(--ui-footer-ghost-hover-bg)] hover:text-[color:var(--ui-text-strong)] disabled:opacity-50",
  danger: "border border-transparent text-[color:var(--ui-danger-text)] font-medium hover:bg-[var(--ui-danger-hover-bg)] hover:text-[color:var(--ui-danger-hover-text)] disabled:opacity-50",
  "danger-solid": "border border-transparent bg-[var(--ui-danger-solid)] text-white font-semibold hover:bg-[var(--ui-danger-solid-hover)] disabled:opacity-40 disabled:cursor-not-allowed"
};
function zr({
  variant: n = "hero",
  tone: e = "zinc",
  className: t = "",
  type: r = "button",
  ...i
}) {
  const o = Jn({ px: 24, py: 8, fs: 12 }, { px: 28, py: 10, fs: 14 });
  return /* @__PURE__ */ p(
    "button",
    {
      type: r,
      style: o,
      className: `${Cf} ${n === "hero" ? Nf[e] : Ef[n]} ${t}`,
      ...i
    }
  );
}
function Zn(n = "md") {
  const e = nt && ll() > 0;
  return n === "sm" ? `${e ? "px-3 py-2 text-sm" : "px-2 py-1.5 text-xs"} ui-input ui-touch-editable` : `${e ? "px-4 py-3 text-sm" : "px-3 py-1.5 text-xs"} ui-input ui-touch-editable`;
}
const Mf = "max(16px, 1rem)";
function Hl(n = "md") {
  const e = n === "sm" ? Jn({ px: 8, py: 6, fs: 12 }, { px: 12, py: 8, fs: 14 }) : Jn({ px: 10, py: 5, fs: 12 }, { px: 14, py: 9, fs: 14 });
  return nt ? { ...e, fontSize: Mf } : e;
}
const _l = $n(null);
function kv() {
  const n = An(_l);
  if (!n) throw new Error("useDialog must be used within DialogProvider");
  return n;
}
function Sv({ children: n, theme: e, accent: t, surface: r }) {
  const [i, o] = ne(null), [s, a] = ne(!1), l = N(null), c = bt(), u = J(16, 20, c), d = J(12, 14, c), f = Hl(), h = N(i);
  h.current = i;
  const m = Q(() => {
    const E = h.current;
    E && (E.kind === "confirm" ? E.resolve(!1) : E.kind === "prompt" ? E.resolve(null) : E.resolve());
  }, []), g = Q((E) => {
    if (E.suppressKey) {
      const C = localStorage.getItem(E.suppressKey);
      if (C && Date.now() < parseInt(C, 10))
        return Promise.resolve(!0);
    }
    return new Promise((C) => {
      m(), a(!1), o({ kind: "confirm", options: E, resolve: C });
    });
  }, [m]), v = Q((E) => new Promise((C) => {
    m(), o({ kind: "prompt", options: E, resolve: C });
  }), [m]), y = Q((E) => new Promise((C) => {
    m(), o({ kind: "alert", options: E, resolve: C });
  }), [m]);
  se(() => {
    if (i) {
      const E = setTimeout(() => {
        var C;
        return (C = l.current) == null ? void 0 : C.focus();
      }, 50);
      return () => clearTimeout(E);
    }
  }, [i]);
  const x = Q(() => {
    var E, C;
    if (i) {
      if (i.kind === "confirm") {
        const F = i.options;
        F.suppressKey && s && localStorage.setItem(F.suppressKey, String(Date.now() + 864e5)), i.resolve(!0);
      } else i.kind === "prompt" ? i.resolve(((C = (E = l.current) == null ? void 0 : E.value) == null ? void 0 : C.trim()) || null) : i.resolve();
      o(null);
    }
  }, [i, s]), S = i !== null;
  se(() => {
    if (!S) return;
    const E = (C) => {
      C.key !== "Enter" || C.shiftKey || C.metaKey || C.ctrlKey || C.altKey || (C.preventDefault(), C.stopImmediatePropagation(), !sn(C) && x());
    };
    return document.addEventListener("keydown", E, !0), () => document.removeEventListener("keydown", E, !0);
  }, [S, x]);
  const k = Q(() => {
    i && (i.kind === "confirm" ? i.resolve(!1) : i.kind === "prompt" ? i.resolve(null) : i.resolve(), o(null));
  }, [i]);
  return /* @__PURE__ */ I(_l.Provider, { value: { confirm: g, prompt: v, alert: y }, children: [
    n,
    S && /* @__PURE__ */ p(
      Ls,
      {
        open: !0,
        onClose: k,
        closable: (i == null ? void 0 : i.kind) !== "alert",
        dismissOnBackdrop: (i == null ? void 0 : i.kind) !== "alert",
        title: (i == null ? void 0 : i.options.title) ?? "",
        width: "max-w-sm",
        flat: !0,
        footer: i && /* @__PURE__ */ I(Mt, { children: [
          i.kind !== "alert" && /* @__PURE__ */ p(zr, { variant: "ghost", onClick: k, children: "Cancel" }),
          i.kind === "alert" ? /* @__PURE__ */ p(zr, { onClick: x, children: "OK" }) : i.kind === "confirm" ? /* @__PURE__ */ p(
            zr,
            {
              "data-modal-confirm": !0,
              variant: i.options.danger ? "danger-solid" : "hero",
              onClick: x,
              children: "Confirm"
            }
          ) : /* @__PURE__ */ p(zr, { "data-modal-confirm": !0, onClick: x, children: "Save" })
        ] }),
        children: /* @__PURE__ */ I("div", { className: "flex flex-col", style: { gap: u }, children: [
          (i == null ? void 0 : i.options.message) && /* @__PURE__ */ p("p", { style: { fontSize: d }, className: "text-[color:var(--ui-text-muted)] leading-relaxed", children: i.options.message }),
          (i == null ? void 0 : i.kind) === "confirm" && i.options.suppressKey && /* @__PURE__ */ p(
            Tl,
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
const Tf = 500, Rf = 250, If = 5, vn = 88, ha = 4;
function Af(n, e) {
  const t = n.querySelectorAll("circle")[1], r = 2 * Math.PI * 40;
  t.style.strokeDasharray = String(r), t.style.strokeDashoffset = String(r);
  const i = performance.now(), o = (s) => {
    const a = s - i, l = Math.min(a / e, 1);
    t.style.strokeDashoffset = String(r * (1 - l)), l < 1 && requestAnimationFrame(o);
  };
  requestAnimationFrame(o);
}
function $f({ x: n, y: e, ms: t }) {
  const r = N(null), i = ei();
  return se(() => {
    r.current && Af(r.current, t);
  }, [t]), xo(
    /* @__PURE__ */ p(
      "div",
      {
        style: {
          position: "fixed",
          left: n - vn / 2,
          top: e - vn / 2,
          width: vn,
          height: vn,
          zIndex: 99999,
          pointerEvents: "none"
        },
        children: /* @__PURE__ */ I("svg", { ref: r, width: vn, height: vn, viewBox: `0 0 ${vn} ${vn}`, children: [
          /* @__PURE__ */ p(
            "circle",
            {
              cx: vn / 2,
              cy: vn / 2,
              r: 40,
              fill: "none",
              stroke: "rgba(0,0,0,0.45)",
              strokeWidth: ha + 2,
              strokeLinecap: "round"
            }
          ),
          /* @__PURE__ */ p(
            "circle",
            {
              cx: vn / 2,
              cy: vn / 2,
              r: 40,
              fill: "none",
              stroke: "rgba(255,255,255,0.85)",
              strokeWidth: ha,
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
function Cv() {
  return { "data-no-longpress": "true" };
}
function Df(n) {
  const e = n.tagName;
  return !!(e === "INPUT" || e === "TEXTAREA" || e === "SELECT" || e === "BUTTON" || n.isContentEditable || n.closest("[data-no-longpress]") || n.closest("button, input, select, textarea"));
}
function Nv({
  children: n,
  showRing: e = !0,
  longPressMs: t = Tf,
  targetSelector: r = "[data-context-menu]",
  shouldStartLongPress: i,
  onLongPress: o
}) {
  const [s, a] = ne(null), l = wo(), c = N(null), u = N(null), d = N({ x: 0, y: 0, target: null }), f = N(!1), h = Math.min(Rf, t * 0.5), m = N(i);
  m.current = i;
  const g = N(o);
  return g.current = o, se(() => {
    if (!nt || !l) return;
    const v = (k) => {
      if (!Xo(k.pointerType) || k.button !== 0) return;
      const E = k.target;
      if (!E.closest(r) || (m.current ? !m.current(E) : Df(E))) return;
      const C = k.clientX, F = k.clientY;
      d.current = { x: C, y: F, target: k.target }, f.current = !0, e && (u.current = setTimeout(() => a({ x: C, y: F }), h)), c.current = setTimeout(() => {
        if (!f.current) return;
        u.current && (clearTimeout(u.current), u.current = null), a(null);
        const M = d.current.target;
        if (!M) return;
        const w = g.current;
        if (w) {
          w(M, C, F);
          return;
        }
        const A = new MouseEvent("contextmenu", {
          bubbles: !0,
          cancelable: !0,
          clientX: C,
          clientY: F,
          button: 2,
          view: window
        });
        M.dispatchEvent(A);
      }, t);
    }, y = (k) => {
      if (!f.current || c.current === null) return;
      const E = k.clientX - d.current.x, C = k.clientY - d.current.y;
      Math.sqrt(E * E + C * C) > If && (clearTimeout(c.current), c.current = null, u.current && (clearTimeout(u.current), u.current = null), f.current = !1, a(null));
    }, x = () => {
      c.current !== null && (clearTimeout(c.current), c.current = null), u.current !== null && (clearTimeout(u.current), u.current = null), f.current = !1, a(null);
    }, S = (k) => {
      Xo(k.pointerType) && (c.current !== null && (clearTimeout(c.current), c.current = null), u.current !== null && (clearTimeout(u.current), u.current = null), f.current = !1, a(null));
    };
    return l == null || l.addEventListener("pointerdown", v), l.addEventListener("pointermove", y), l.addEventListener("pointerup", x), l.addEventListener("pointercancel", x), l.addEventListener("pointerleave", S), () => {
      l.removeEventListener("pointerdown", v), l.removeEventListener("pointermove", y), l.removeEventListener("pointerup", x), l == null || l.removeEventListener("pointercancel", x), l == null || l.removeEventListener("pointerleave", S), c.current !== null && clearTimeout(c.current), u.current !== null && clearTimeout(u.current);
    };
  }, [e, t, h, r]), /* @__PURE__ */ I(Mt, { children: [
    n,
    e && s && /* @__PURE__ */ p($f, { x: s.x, y: s.y, ms: t - h })
  ] });
}
function Ev() {
  const n = Id();
  return Rd ? n === null || Xo(n) : !1;
}
const Lf = {
  border: "1px solid #d4d4d8",
  background: "rgba(255,255,255,0.94)",
  color: "#52525b",
  boxShadow: "0 2px 8px rgba(0,0,0,0.14)"
}, Pf = {
  border: "2px solid #2563eb",
  background: "#2563eb",
  color: "#fff",
  boxShadow: "0 4px 16px rgba(37,99,235,0.4)"
}, zf = {
  border: "1px solid #f59e0b",
  background: "rgba(255, 251, 235, 0.94)",
  color: "#b45309",
  boxShadow: "0 2px 8px rgba(0,0,0,0.14)"
};
function Mv({
  active: n = !1,
  warn: e = !1,
  style: t,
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
        ...e ? zf : n ? Pf : Lf,
        ...t
      },
      ...s,
      children: o
    }
  );
}
const bn = 1900, xn = 2100;
function mr(n, e) {
  return new Date(n, e + 1, 0).getDate();
}
function In(n, e, t) {
  return `${n}-${String(e + 1).padStart(2, "0")}-${String(t).padStart(2, "0")}`;
}
function dr(n) {
  const e = /^(\d{4})-(\d{2})-(\d{2})$/.exec(n);
  if (!e) return null;
  const t = Number(e[1]), r = Number(e[2]) - 1, i = Number(e[3]);
  return r < 0 || r > 11 || i < 1 || i > mr(t, r) ? null : { year: t, month: r, day: i };
}
function jl(n, e, t) {
  const r = n * 12 + e + t;
  let i = Math.floor(r / 12), o = (r % 12 + 12) % 12;
  return i < bn && (i = bn, o = 0), i > xn && (i = xn, o = 11), { year: i, month: o };
}
function sr(n, e) {
  const t = new Date(n.year, n.month, n.day + e), r = { year: t.getFullYear(), month: t.getMonth(), day: t.getDate() };
  return r.year < bn || r.year > xn ? null : r;
}
function es(n, e) {
  const t = jl(n.year, n.month, e);
  if (t.year < bn || t.year > xn) return null;
  const r = Math.min(n.day, mr(t.year, t.month));
  return { year: t.year, month: t.month, day: r };
}
function Of(n) {
  return n === "ArrowLeft" || n === "ArrowRight" || n === "ArrowUp" || n === "ArrowDown" || n === "Home" || n === "End" || n === "PageUp" || n === "PageDown";
}
function Ff(n, e, t = {}) {
  const r = dr(n);
  if (!r) return n;
  let i = r;
  switch (e) {
    case "ArrowLeft":
      i = sr(r, -1);
      break;
    case "ArrowRight":
      i = sr(r, 1);
      break;
    case "ArrowUp":
      i = sr(r, -7);
      break;
    case "ArrowDown":
      i = sr(r, 7);
      break;
    case "Home":
      i = sr(r, -new Date(r.year, r.month, r.day).getDay());
      break;
    case "End":
      i = sr(r, 6 - new Date(r.year, r.month, r.day).getDay());
      break;
    case "PageUp":
      i = es(r, t.shiftKey ? -12 : -1);
      break;
    case "PageDown":
      i = es(r, t.shiftKey ? 12 : 1);
      break;
  }
  return i ? In(i.year, i.month, i.day) : n;
}
const Bf = {
  weekday: "long",
  year: "numeric",
  month: "long",
  day: "numeric"
};
function Wl(n, e, t, r) {
  return new Date(n, e, t).toLocaleDateString(r, Bf);
}
function Kf(n, e) {
  const t = dr(n);
  return t ? Wl(t.year, t.month, t.day, e) : n;
}
function li(n, e, t) {
  return new Date(n, e, 1).toLocaleDateString(t, { month: "long", year: "numeric" });
}
function Hf(n) {
  try {
    return new Intl.RelativeTimeFormat(n, { numeric: "auto" }).format(0, "day");
  } catch {
    return "today";
  }
}
function _f(n, e, t, r = {}) {
  const i = Wl(n, e, t, r.locale);
  return r.today ? `${i}, ${Hf(r.locale)}` : i;
}
const jf = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"], Wf = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
function Tv({ selected: n, onChange: e, theme: t, showChips: r = !0, className: i = "", initialView: o }) {
  const s = en(), a = t ?? (s == null ? void 0 : s.mode) ?? "light", l = /* @__PURE__ */ new Date(), c = (() => {
    if (!o) return l;
    const W = /* @__PURE__ */ new Date(o + "T00:00:00");
    return isNaN(W.getTime()) ? l : W;
  })(), u = In(l.getFullYear(), l.getMonth(), l.getDate()), [d, f] = ne(c.getFullYear()), [h, m] = ne(c.getMonth()), [g, v] = ne("days"), [y, x] = ne(null), [S, k] = ne(() => In(c.getFullYear(), c.getMonth(), c.getDate())), E = N(/* @__PURE__ */ new Map()), C = N(/* @__PURE__ */ new Map()), F = N(/* @__PURE__ */ new Map()), M = N(null), w = N(null), A = N(null), D = Ye(() => new Set(n), [n]), $ = (W) => {
    D.has(W) ? e(n.filter((fe) => fe !== W)) : e([...n, W]);
  }, q = (W) => {
    const fe = n.indexOf(W);
    A.current = { index: Math.max(fe, 0), removedKey: W }, $(W);
  }, _ = Ye(() => {
    const W = mr(d, h), fe = new Date(d, h, 1).getDay(), Ue = [];
    for (let Be = 0; Be < fe; Be++) Ue.push({ key: `pad-${Be}`, day: 0, empty: !0 });
    for (let Be = 1; Be <= W; Be++) Ue.push({ key: In(d, h, Be), day: Be, empty: !1 });
    return Ue;
  }, [d, h]), oe = `${d}-${String(h + 1).padStart(2, "0")}-`, le = (W) => W.startsWith(oe), ce = n.find(le), P = le(S) ? S : le(u) ? u : ce ?? In(d, h, 1), H = (W) => {
    const fe = E.current.get(W);
    return fe ? (fe.focus(), !0) : !1;
  };
  se(() => {
    if (g !== "days") return;
    const W = M.current;
    if (!W) return;
    const fe = E.current.get(W);
    fe && (M.current = null, fe.focus());
  }, [g, d, h, _]), se(() => {
    if (g !== "months") return;
    const W = w.current;
    if (W == null) return;
    const fe = C.current.get(W);
    fe && (w.current = null, fe.focus());
  }, [g, d, h]), se(() => {
    const W = A.current;
    if (!W || n.includes(W.removedKey)) return;
    A.current = null;
    const fe = n[Math.min(W.index, n.length - 1)], Ue = fe != null ? F.current.get(fe) : void 0;
    if (Ue) {
      Ue.focus();
      return;
    }
    if (g === "days") {
      const Be = le(W.removedKey) ? W.removedKey : P;
      Be !== S && k(Be);
      const Le = E.current.get(Be);
      Le && Le.focus();
    } else {
      const Be = C.current.get(h);
      Be && Be.focus();
    }
  }, [n, g, d, h, S, P]);
  const V = (W) => f((fe) => Math.max(bn, Math.min(xn, fe + W))), ye = (W) => {
    const fe = jl(d, h, W);
    if (fe.year === d && fe.month === h) return;
    const Ue = dr(P), Be = Math.min((Ue == null ? void 0 : Ue.day) ?? 1, mr(fe.year, fe.month));
    f(fe.year), m(fe.month), k(In(fe.year, fe.month, Be));
  }, T = () => {
    if (y === null) return;
    const W = parseInt(y, 10);
    !isNaN(W) && W >= bn && W <= xn && f(W), x(null);
  }, ue = () => {
    w.current = h, v("months");
  }, Se = (W) => {
    m(W), v("days");
    const fe = `${d}-${String(W + 1).padStart(2, "0")}-`;
    let Be = n.find((Le) => Le.startsWith(fe)) ?? (d === l.getFullYear() && W === l.getMonth() ? u : In(d, W, 1));
    dr(Be) || (Be = In(d, W, 1)), k(Be), M.current = Be;
  }, me = () => {
    f(l.getFullYear()), m(l.getMonth()), v("days"), k(u), M.current = u;
  }, Re = (W) => {
    const fe = dr(W);
    fe && (k(W), fe.year !== d || fe.month !== h ? (M.current = W, f(fe.year), m(fe.month)) : H(W));
  }, qe = (W, fe) => {
    if (W.altKey || W.ctrlKey || W.metaKey || !Of(W.key)) return;
    W.preventDefault();
    const Ue = Ff(fe, W.key, { shiftKey: W.shiftKey });
    Ue !== fe && Re(Ue);
  }, Ae = (W) => n.some((fe) => fe.startsWith(`${d}-${String(W + 1).padStart(2, "0")}`)), ke = bt(), B = J(4, 8, ke), he = J(16, 20, ke), X = J(10, 11, ke), ve = J(6, 8, ke), xe = J(12, 14, ke), De = J(6, 10, ke), Me = J(12, 14, ke), dt = J(8, 12, ke), rt = J(10, 12, ke), be = J(6, 10, ke), Fe = J(2, 6, ke), z = J(64, 80, ke), te = { padding: B }, ge = { width: he, height: he }, ie = { fontSize: X, paddingTop: ve, paddingBottom: ve }, ee = { fontSize: xe, paddingTop: De, paddingBottom: De }, Te = { fontSize: Me, paddingTop: dt, paddingBottom: dt }, $e = { fontSize: rt, padding: `${Fe}px ${be}px` }, Ze = "bg-[var(--ui-date-selected-bg)] text-[color:var(--ui-date-selected-text)] hover:bg-[var(--ui-date-selected-hover-bg)]", Ve = "text-[color:var(--ui-text)] hover:bg-[var(--ui-card-hover)]";
  return /* @__PURE__ */ I("div", { "data-mode": a, "data-accent": s == null ? void 0 : s.accent, "data-surface": s == null ? void 0 : s.surface, className: `border rounded-lg overflow-hidden w-full border-[color:var(--ui-border-strong)] bg-[var(--ui-date-body-bg)] text-[color:var(--ui-text)] ${i}`, children: [
    /* @__PURE__ */ I("div", { className: "flex items-center justify-between px-3 py-2 border-b bg-[var(--ui-date-header-bg)] text-[color:var(--ui-date-header-text)] border-[color:var(--ui-border)]", children: [
      /* @__PURE__ */ p(
        "button",
        {
          type: "button",
          onClick: () => g === "months" ? V(-1) : ye(-1),
          style: te,
          className: "rounded transition-colors text-[color:var(--ui-date-header-muted)] hover:bg-[var(--ui-date-header-hover)] hover:text-[color:var(--ui-date-header-text)]",
          "aria-label": g === "months" ? "Previous year" : "Previous month",
          children: /* @__PURE__ */ p(rl, { style: ge })
        }
      ),
      g === "days" ? /* @__PURE__ */ p(
        "button",
        {
          type: "button",
          onClick: ue,
          "aria-label": `${li(d, h)} — select year and month`,
          className: "text-sm font-semibold rounded px-2 py-0.5 transition-colors text-[color:var(--ui-date-header-text)] hover:bg-[var(--ui-date-header-hover)]",
          children: li(d, h)
        }
      ) : /* @__PURE__ */ p(
        "input",
        {
          type: "text",
          inputMode: "numeric",
          "aria-label": "Year",
          value: y ?? String(d),
          onChange: (W) => x(W.target.value.replace(/\D/g, "").slice(0, 4)),
          onFocus: (W) => W.target.select(),
          onBlur: T,
          onKeyDown: (W) => {
            W.key === "Enter" && (W.preventDefault(), T()), W.key === "Escape" && x(null);
          },
          style: { width: z },
          className: "text-sm text-center font-semibold rounded outline-none py-0.5 bg-[var(--ui-date-header-hover)] text-[color:var(--ui-date-header-text)] ui-touch-editable"
        }
      ),
      /* @__PURE__ */ p(
        "button",
        {
          type: "button",
          onClick: () => g === "months" ? V(1) : ye(1),
          style: te,
          className: "rounded transition-colors text-[color:var(--ui-date-header-muted)] hover:bg-[var(--ui-date-header-hover)] hover:text-[color:var(--ui-date-header-text)]",
          "aria-label": g === "months" ? "Next year" : "Next month",
          children: /* @__PURE__ */ p(ro, { style: ge })
        }
      )
    ] }),
    /* @__PURE__ */ p("div", { role: "status", "aria-live": "polite", "aria-atomic": "true", className: "ui-visually-hidden", children: li(d, h) }),
    g === "months" ? /* @__PURE__ */ I("div", { children: [
      /* @__PURE__ */ p("div", { role: "group", "aria-label": "Months", className: "grid grid-cols-3 text-center", children: Wf.map((W, fe) => /* @__PURE__ */ I(
        "button",
        {
          ref: (Ue) => {
            Ue ? C.current.set(fe, Ue) : C.current.delete(fe);
          },
          type: "button",
          onClick: () => Se(fe),
          "aria-label": li(d, fe),
          "aria-current": fe === h ? "true" : void 0,
          style: Te,
          className: `relative font-medium transition-colors border-b border-[color:var(--ui-border)] ${fe === h ? Ze : Ve}`,
          children: [
            W,
            Ae(fe) && /* @__PURE__ */ p("span", { className: `absolute bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full ${fe === h ? "bg-[var(--ui-date-selected-text)]" : "bg-[var(--ui-accent-solid)]"}` })
          ]
        },
        W
      )) }),
      /* @__PURE__ */ p("div", { className: "text-center border-t border-[color:var(--ui-border)]", children: /* @__PURE__ */ p(
        "button",
        {
          type: "button",
          onClick: me,
          style: { paddingTop: De, paddingBottom: De, fontSize: xe },
          className: "px-3 font-semibold rounded transition-colors text-[color:var(--ui-text-muted)] hover:text-[color:var(--ui-text-strong)] hover:bg-[var(--ui-card-hover)]",
          children: "Today"
        }
      ) })
    ] }) : /* @__PURE__ */ I(
      "div",
      {
        role: "group",
        "aria-label": li(d, h),
        className: "grid grid-cols-7 text-center",
        children: [
          jf.map((W) => /* @__PURE__ */ p("div", { "aria-hidden": "true", style: ie, className: "font-semibold uppercase tracking-wider border-b text-[color:var(--ui-text-faint)] border-[color:var(--ui-border)]", children: W }, W)),
          _.map((W) => W.empty ? /* @__PURE__ */ p("div", {}, W.key) : /* @__PURE__ */ p(
            "button",
            {
              ref: (fe) => {
                fe ? E.current.set(W.key, fe) : E.current.delete(W.key);
              },
              type: "button",
              onClick: () => $(W.key),
              onFocus: () => k(W.key),
              onKeyDown: (fe) => qe(fe, W.key),
              tabIndex: W.key === P ? 0 : -1,
              "aria-pressed": D.has(W.key),
              "aria-current": W.key === u ? "date" : void 0,
              "aria-label": _f(d, h, W.day, { today: W.key === u }),
              style: ee,
              className: `font-medium transition-colors border-b border-[color:var(--ui-border)] ${D.has(W.key) ? Ze : Ve}`,
              children: W.day
            },
            W.key
          ))
        ]
      }
    ),
    r && n.length > 0 && /* @__PURE__ */ I("div", { className: "px-3 py-2 border-t border-[color:var(--ui-border)] bg-[var(--ui-date-footer-bg)]", children: [
      /* @__PURE__ */ I("div", { className: "text-[10px] uppercase font-semibold tracking-wider mb-1.5 text-[color:var(--ui-text-muted)]", children: [
        n.length,
        " date",
        n.length !== 1 ? "s" : "",
        " selected"
      ] }),
      /* @__PURE__ */ p("div", { className: "flex flex-wrap gap-1", children: n.map((W) => {
        const fe = /* @__PURE__ */ new Date(W + "T00:00:00"), Ue = fe.getFullYear() === l.getFullYear() ? fe.toLocaleString("default", { month: "short", day: "numeric" }) : fe.toLocaleString("default", { month: "short", day: "numeric", year: "numeric" });
        return /* @__PURE__ */ I(
          "button",
          {
            ref: (Be) => {
              Be ? F.current.set(W, Be) : F.current.delete(W);
            },
            type: "button",
            onClick: () => q(W),
            "aria-label": `Remove ${Ue} — ${Kf(W)}`,
            style: $e,
            className: "inline-flex items-center gap-1 rounded font-medium cursor-pointer transition-colors bg-[var(--ui-date-chip-bg)] text-[color:var(--ui-date-chip-text)] hover:bg-[var(--ui-date-chip-hover-bg)]",
            children: [
              Ue,
              /* @__PURE__ */ p("span", { className: "leading-none text-[color:var(--ui-text-muted)]", "aria-hidden": "true", children: "×" })
            ]
          },
          W
        );
      }) })
    ] })
  ] });
}
function Rv({
  items: n,
  selected: e,
  onToggle: t,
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
  const h = (k) => e instanceof Set ? e.has(k) : e.includes(k), m = bt(), g = J(12, 16, m), v = J(8, 12, m), y = J(12, 14, m), x = J(16, 20, m), S = r != null || i != null;
  return /* @__PURE__ */ I("div", { className: f, ...d ? { "data-theme": d } : {}, children: [
    S && /* @__PURE__ */ I("div", { className: "flex items-center justify-between ui-checklist-header", children: [
      r != null && /* @__PURE__ */ p("span", { className: "ui-checklist-title", children: r }),
      i != null && /* @__PURE__ */ p("button", { type: "button", disabled: c, onClick: i, className: "ui-checklist-toggleall", children: s ?? (o ? "Deselect all" : "Select all") })
    ] }),
    /* @__PURE__ */ I(
      "div",
      {
        className: `ui-checklist scrollbar-custom ${c ? "ui-checklist-disabled" : ""}`,
        style: l ? { maxHeight: l, overflowY: "auto" } : void 0,
        children: [
          n.map((k) => {
            const E = h(k.id), C = /* @__PURE__ */ p(ks, { checked: E, size: x });
            return /* @__PURE__ */ I(
              "button",
              {
                type: "button",
                disabled: c,
                onClick: () => t(k.id),
                "aria-pressed": E,
                className: `ui-checklist-item ${E ? "ui-checklist-item-checked" : ""}`,
                style: { padding: `${v}px ${g}px`, fontSize: y },
                ...k.dataProps,
                children: [
                  u === "leading" && C,
                  k.leading != null && /* @__PURE__ */ p("span", { className: "ui-checklist-leading", children: k.leading }),
                  /* @__PURE__ */ p("span", { className: "ui-checklist-label", children: k.label }),
                  k.secondary != null && /* @__PURE__ */ p("span", { className: "ui-checklist-secondary", children: k.secondary }),
                  u === "trailing" && /* @__PURE__ */ p("span", { className: "ml-auto flex shrink-0", children: C })
                ]
              },
              k.id
            );
          }),
          n.length === 0 && /* @__PURE__ */ p("div", { className: "ui-checklist-empty", children: a })
        ]
      }
    )
  ] });
}
function Iv({
  items: n,
  value: e,
  onChange: t,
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
  const f = bt(), h = l ? 10 : J(12, 16, f), m = l ? 6 : J(8, 12, f), g = l ? 12 : J(12, 14, f), v = l ? 14 : J(16, 20, f), y = Wr(), x = Wr(), S = o ?? (r != null ? x : void 0);
  return /* @__PURE__ */ I("div", { className: d, ...u ? { "data-theme": u } : {}, children: [
    r != null && /* @__PURE__ */ p("div", { className: "flex items-center justify-between ui-checklist-header", children: /* @__PURE__ */ p("span", { id: x, className: "ui-checklist-title", children: r }) }),
    /* @__PURE__ */ I(
      "div",
      {
        role: "radiogroup",
        "aria-label": S ? void 0 : i,
        "aria-labelledby": S,
        className: `ui-checklist scrollbar-custom ${c ? "ui-checklist-disabled" : ""}`,
        style: a ? { maxHeight: a, overflowY: "auto" } : void 0,
        children: [
          n.map((k) => {
            const E = e === k.id;
            return /* @__PURE__ */ I(
              "label",
              {
                className: `ui-checklist-item ui-radio-item ${E ? "ui-checklist-item-checked" : ""}`,
                style: { padding: `${m}px ${h}px`, fontSize: g },
                children: [
                  /* @__PURE__ */ p(
                    "input",
                    {
                      type: "radio",
                      className: "ui-radio-input",
                      name: y,
                      value: String(k.id),
                      checked: E,
                      disabled: c,
                      onChange: () => t(k.id)
                    }
                  ),
                  /* @__PURE__ */ p("span", { className: "ui-radio-circle", style: { width: v, height: v }, "aria-hidden": !0, children: E && /* @__PURE__ */ p("span", { className: "ui-radio-dot" }) }),
                  k.leading != null && /* @__PURE__ */ p("span", { className: "ui-checklist-leading", children: k.leading }),
                  /* @__PURE__ */ p("span", { className: "ui-checklist-label", children: k.label }),
                  k.secondary != null && /* @__PURE__ */ p("span", { className: "ui-checklist-secondary", children: k.secondary })
                ]
              },
              k.id
            );
          }),
          n.length === 0 && /* @__PURE__ */ p("div", { className: "ui-checklist-empty", children: s })
        ]
      }
    )
  ] });
}
const Av = ({
  className: n,
  children: e,
  reference: t,
  placement: r = "top",
  anchorMode: i = "visible",
  offset: o = 8
}) => {
  const s = Ni(), { refs: a, floatingStyles: l } = Ju({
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
          const v = r === "left" ? m - (d.x + d.width) : r === "right" ? f - d.x : 0, y = r === "top" ? h - d.y : r === "bottom" ? g - (d.y + d.height) : 0;
          return { x: c.x + v, y: c.y + y };
        }
      },
      ol(o),
      sl({ padding: 8 }),
      al({ padding: 8 }),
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
    whileElementsMounted: Xu
  });
  return mt(() => {
    t && a.setReference(t);
  }, [t, a]), /* @__PURE__ */ I(Mt, { children: [
    !t && /* @__PURE__ */ p("div", { ref: a.setReference, className: "ui-chrome-anchor", "aria-hidden": !0 }),
    s && xo(
      /* @__PURE__ */ p(
        "div",
        {
          ref: a.setFloating,
          className: `ui-chrome ${n}`,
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
}, qf = 100;
let Or = null;
function Vf(n) {
  Or && Or !== n && Or(), Or = n;
}
function pa(n) {
  Or === n && (Or = null);
}
function Yf(n, e) {
  if (!e || !St.isValidElement(n)) return {};
  const t = n.props;
  if (t["aria-label"] || t.title) return {};
  const r = t.children;
  if (typeof r == "string" ? r.trim().length > 0 : Array.isArray(r) ? r.some((s) => typeof s == "string" && s.trim().length > 0) : !1) return {};
  const o = e.split(`
`)[0].replace(/^•\s*/, "").trim().slice(0, 80);
  return o ? { "aria-label": o } : {};
}
const lr = ({ content: n, children: e }) => {
  const t = en(), r = bt(), i = J(10, 12, r), o = J(6, 6, r), s = J(10, 12, r), a = { padding: `${o}px ${i}px`, fontSize: s }, l = ei(), c = Ni(), u = Wr(), [d, f] = ne(!1), [h, m] = ne({ x: 0, y: 0 }), [g, v] = ne(!1), y = N(null), x = N(null), S = N(null), k = N(!1), E = N(!1);
  se(() => {
    v(!0);
  }, []);
  const C = () => {
    if (!y.current) return;
    const le = y.current.getBoundingClientRect();
    m({ x: le.left + le.width / 2, y: le.top });
  }, F = () => {
    S.current && (clearTimeout(S.current), S.current = null);
  }, M = N(null);
  M.current || (M.current = () => {
    F(), k.current = !1, E.current = !1, f(!1), pa(M.current);
  });
  const w = M.current, A = () => {
    F(), C(), f(!0), Vf(w);
  }, D = () => {
    F(), S.current = setTimeout(() => {
      S.current = null, !k.current && !E.current && w();
    }, qf);
  };
  se(() => () => {
    S.current && clearTimeout(S.current), pa(w);
  }, [w]), se(() => (d && c && (C(), c.addEventListener("scroll", C, !0)), () => c == null ? void 0 : c.removeEventListener("scroll", C, !0)), [d]), se(() => {
    var P;
    if (!d) return;
    const le = ((P = y.current) == null ? void 0 : P.ownerDocument) ?? document, ce = (H) => {
      var ye, T;
      const V = H.target;
      V && ((ye = y.current) != null && ye.contains(V) || (T = x.current) != null && T.contains(V) || w());
    };
    return le.addEventListener("pointerdown", ce, !0), () => le.removeEventListener("pointerdown", ce, !0);
  }, [d, w]);
  const $ = Yf(e, n), q = St.isValidElement(e) ? e.props : null, _ = n && Object.keys($).length === 0 && !(q != null && q["aria-describedby"]) ? { "aria-describedby": u } : {}, oe = St.isValidElement(e) ? St.cloneElement(e, { ...$, ..._ }) : e;
  return /* @__PURE__ */ I(
    "div",
    {
      ref: y,
      className: "inline-flex",
      onMouseEnter: () => {
        k.current = !0, A();
      },
      onMouseLeave: () => {
        k.current = !1, E.current = !1, D();
      },
      onFocusCapture: (le) => {
        le.target !== le.currentTarget && (E.current = !0, A());
      },
      onBlurCapture: (le) => {
        le.relatedTarget && le.currentTarget.contains(le.relatedTarget) || (E.current = !1, D());
      },
      onKeyDown: (le) => {
        le.key !== "Escape" || le.defaultPrevented || w();
      },
      children: [
        oe,
        g && xo(
          /* @__PURE__ */ I(
            "div",
            {
              ref: x,
              id: u,
              role: "tooltip",
              hidden: !d,
              "data-mode": t == null ? void 0 : t.mode,
              "data-accent": t == null ? void 0 : t.accent,
              className: "ui-tooltip fixed rounded shadow-xl whitespace-nowrap leading-relaxed max-w-xs border border-[color:var(--ui-tooltip-border)] bg-[var(--ui-tooltip-bg)] text-[color:var(--ui-tooltip-text)] pointer-events-none",
              style: { ...a, left: h.x, top: h.y - 4, transform: "translate(-50%, -100%)", zIndex: 99999 },
              children: [
                n.split(`
• `).map((le, ce) => /* @__PURE__ */ p("div", { className: ce > 0 ? "mt-0.5 pt-0.5 border-t border-[color:var(--ui-tooltip-sep)]" : "", children: le }, ce)),
                /* @__PURE__ */ p("div", { className: "absolute top-full left-1/2 -translate-x-1/2 -mt-px border-4 border-transparent border-t-[color:var(--ui-tooltip-bg)]" })
              ]
            }
          ),
          l ?? document.body
        )
      ]
    }
  );
}, Uf = 250;
function Gf(n, e, t) {
  const [r, i] = St.useState(null), [o, s] = St.useState(!1), a = St.useRef(null), l = St.useRef(t);
  l.current = t;
  const c = St.useCallback(() => {
    var f;
    const d = (f = e.current) == null ? void 0 : f[l.current];
    d && i({ left: d.offsetLeft, width: d.offsetWidth });
  }, [e]);
  St.useLayoutEffect(() => {
    c();
  }, [t, c]), St.useLayoutEffect(() => {
    const d = n.current;
    if (!d) return;
    const f = () => {
      s(!0), a.current && clearTimeout(a.current), a.current = setTimeout(() => s(!1), Uf), c();
    }, h = new ResizeObserver(f);
    h.observe(d);
    for (const m of e.current ?? []) m && h.observe(m);
    return () => {
      h.disconnect(), a.current && (clearTimeout(a.current), a.current = null);
    };
  }, [n, e, c]);
  const u = St.useMemo(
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
function To() {
  const n = bt(), e = nt, t = e ? J(28, 40, n) : 28, r = e ? J(28, 40, n) : 28, i = e ? J(10, 14, n) : 10, o = e ? J(10, 14, n) : 10, s = e ? J(8, 10, n) : 8;
  return {
    toggle: { width: t, height: t },
    control: { height: r, padding: `0 ${i}px`, fontSize: o },
    input: { height: r, padding: `0 ${s}px`, fontSize: nt ? "max(16px, 1rem)" : o }
  };
}
const $v = nt ? "text-xs font-semibold text-[color:var(--ui-label)] uppercase tracking-wider shrink-0 w-24" : "text-[9px] font-semibold text-[color:var(--ui-label)] uppercase tracking-wider shrink-0 w-16", Jf = nt ? "h-10 px-3.5 text-sm font-medium rounded bg-[var(--ui-btn-bg)] border border-[color:var(--ui-input-border)] text-[color:var(--ui-text)] hover:bg-[var(--ui-item-hover-bg)] disabled:opacity-30 flex items-center gap-2 transition-colors" : "h-7 px-2.5 text-[10px] font-medium rounded bg-[var(--ui-btn-bg)] border border-[color:var(--ui-input-border)] text-[color:var(--ui-text)] hover:bg-[var(--ui-item-hover-bg)] disabled:opacity-30 flex items-center gap-1.5 transition-colors", Hi = nt ? "h-10 px-3 text-sm font-medium rounded bg-[var(--ui-btn-bg)] border border-[color:var(--ui-input-border)] text-[color:var(--ui-text-muted)] hover:bg-[var(--ui-item-hover-bg)] disabled:opacity-25 flex items-center gap-1 transition-colors" : "h-7 px-2 text-[10px] font-medium rounded bg-[var(--ui-btn-bg)] border border-[color:var(--ui-input-border)] text-[color:var(--ui-text-muted)] hover:bg-[var(--ui-item-hover-bg)] disabled:opacity-25 flex items-center gap-0.5 transition-colors", Xf = "hover:bg-[var(--ui-danger-hover-bg)] hover:text-[color:var(--ui-danger-hover-text)]", Dv = nt ? "h-10 w-10 rounded border flex items-center justify-center disabled:opacity-25 transition-colors" : "h-7 w-7 rounded border flex items-center justify-center disabled:opacity-25 transition-colors", Lv = "bg-[var(--ui-accent-selected-bg)] border-[var(--ui-border-strong)] text-[color:var(--ui-accent-selected-text)]", Pv = "bg-[var(--ui-btn-bg)] border-[color:var(--ui-input-border)] text-[color:var(--ui-text-faint)] hover:bg-[var(--ui-item-hover-bg)]", Qf = nt ? "h-10 px-2.5 text-sm bg-[var(--ui-input-bg)] border border-[color:var(--ui-input-border)] rounded text-[color:var(--ui-input-text)] placeholder:text-[color:var(--ui-text-disabled)] outline-none focus:border-[var(--ui-input-focus-border)] disabled:opacity-30" : "h-7 px-2 text-[10px] bg-[var(--ui-input-bg)] border border-[color:var(--ui-input-border)] rounded text-[color:var(--ui-input-text)] placeholder:text-[color:var(--ui-text-disabled)] outline-none focus:border-[var(--ui-input-focus-border)] disabled:opacity-30", zv = nt ? "w-14 h-9 bg-[var(--ui-input-bg)] border border-[color:var(--ui-input-border)] rounded text-sm text-center text-[color:var(--ui-input-text)] outline-none focus:border-[var(--ui-input-focus-border)] shrink-0 read-only:opacity-50" : "w-10 h-6 bg-[var(--ui-input-bg)] border border-[color:var(--ui-input-border)] rounded text-[11px] text-center text-[color:var(--ui-input-text)] outline-none focus:border-[var(--ui-input-focus-border)] shrink-0 read-only:opacity-50", ql = nt ? "w-px h-7 bg-[var(--ui-sep)] mx-1" : "w-px h-5 bg-[var(--ui-sep)] mx-0.5", Zf = "inline-flex rounded-[var(--ui-radius-btn)] overflow-hidden border border-[var(--ui-border-strong)]", eh = nt ? "h-10 px-3 text-sm rounded bg-[var(--ui-input-bg)] border border-[color:var(--ui-input-border)] text-[color:var(--ui-input-text)] hover:border-[var(--ui-input-focus-border)] disabled:opacity-30 disabled:pointer-events-none flex items-center justify-between gap-1" : "h-7 px-2.5 text-[10px] rounded bg-[var(--ui-input-bg)] border border-[color:var(--ui-input-border)] text-[color:var(--ui-input-text)] hover:border-[var(--ui-input-focus-border)] disabled:opacity-30 disabled:pointer-events-none flex items-center justify-between gap-1", _i = ({ onClick: n, disabled: e, title: t, className: r = Jf, children: i }) => {
  const o = To();
  return /* @__PURE__ */ p(lr, { content: t, children: /* @__PURE__ */ p("button", { onClick: n, disabled: e, "aria-label": t, style: o.control, className: `${r} ${e ? "disabled:opacity-30 disabled:pointer-events-none" : ""}`, children: i }) });
}, ji = {
  wrap: "border-[color:var(--ui-border-strong)] bg-[var(--ui-seg-track-bg)]",
  pill: "bg-[var(--ui-seg-pill)]",
  active: "text-[color:var(--ui-accent-pill-text)]",
  idle: "text-[color:var(--ui-text-muted)] hover:text-[color:var(--ui-text-strong)] hover:bg-[var(--ui-seg-hover)]"
}, Ov = ({ value: n, options: e, onChange: t, disabled: r, active: i, stretch: o, dense: s, variant: a = "chrome", theme: l, tablist: c, iconCollapse: u = !1, iconWithLabel: d = !0, ariaLabel: f }) => {
  const h = en(), m = l ?? jd(h), g = l === "blue" || l === "emerald" ? l : (h == null ? void 0 : h.accent) ?? "zinc", v = { "data-mode": m === "dark" ? "dark" : "light", "data-accent": g }, y = To(), x = bt(), S = s && !nt ? 24 : y.control.height, k = Jn({ px: 12, py: 6, fs: 12 }, { px: 16, py: 10, fs: 14 }), E = nt ? k : { padding: "0 12px", fontSize: 12, height: s ? 20 : 24 }, C = (D) => i ? i(D) : n === D, F = St.useRef(null), M = St.useRef([]), w = Math.max(0, e.findIndex((D) => C(D.v))), A = Gf(F, M, w);
  return a === "track" ? /* @__PURE__ */ I(
    "div",
    {
      ref: F,
      role: c ? "tablist" : "group",
      "aria-label": f,
      ...v,
      className: `relative inline-flex items-center rounded-[var(--ui-radius-btn)] border p-0.5 ${nt ? "" : s ? "h-[26px]" : "h-[30px]"} ${o ? "w-full" : ""} ${ji.wrap}`,
      children: [
        A.style && /* @__PURE__ */ p(
          "span",
          {
            "aria-hidden": !0,
            className: `absolute rounded-[var(--ui-radius-inset)] ${ji.pill} ${A.motionClass}`,
            style: { ...A.style, top: 2, bottom: 2 }
          }
        ),
        e.map((D, $) => {
          const q = C(D.v), _ = u && !!D.icon;
          return /* @__PURE__ */ p(
            "button",
            {
              ref: (oe) => {
                M.current[$] = oe;
              },
              ...D.dataProps,
              type: "button",
              disabled: r,
              onClick: () => t(D.v),
              title: D.title,
              role: c ? "tab" : void 0,
              "aria-selected": c ? q : void 0,
              "aria-pressed": c ? void 0 : q,
              "aria-label": D.ariaLabel ?? (D.l ? void 0 : D.title),
              style: E,
              className: `relative z-10 inline-flex cursor-pointer select-none items-center justify-center whitespace-nowrap rounded-[var(--ui-radius-inset)] font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-30 ${_ ? "group gap-0" : "gap-1.5"} ${o ? "flex-1" : ""} ${q ? ji.active : ji.idle}`,
              children: /* @__PURE__ */ p(
                Rl,
                {
                  icon: D.icon,
                  collapse: _,
                  iconWithLabel: d,
                  active: q,
                  gap: J(6, 8, x),
                  children: D.l
                }
              )
            },
            D.v
          );
        })
      ]
    }
  ) : (
    /* Self-scope the chrome track too (the track variant already does): a
       chrome Seg can live in a PORTAL (FloatingChrome), where the app's
       data-mode/data-accent ancestors do not exist — without these attrs the
       selected pill's accent tokens resolve to nothing. */
    /* @__PURE__ */ I("div", { ref: F, ...v, className: `relative ${Zf} bg-[var(--ui-seg-track-bg)]${o ? " w-full" : ""}`, children: [
      A.style && /* @__PURE__ */ p(
        "span",
        {
          "aria-hidden": !0,
          className: `absolute bg-[var(--ui-accent-pill-bg)] ${A.motionClass}`,
          style: { ...A.style, top: 0, bottom: 0 }
        }
      ),
      e.map((D, $) => {
        const q = C(D.v);
        return /* @__PURE__ */ I(
          "button",
          {
            ref: (_) => {
              M.current[$] = _;
            },
            ...D.dataProps,
            disabled: r,
            onClick: () => t(D.v),
            title: D.title,
            style: { ...y.control, height: S },
            className: `relative z-10 font-medium transition-colors disabled:opacity-30 ${o ? "flex-1" : ""} ${q ? "text-[color:var(--ui-accent-pill-text)]" : "text-[color:var(--ui-text-muted)] hover:bg-[var(--ui-accent-hover-bg)]"} ${D.v !== e[e.length - 1].v ? "border-r border-[var(--ui-border)]" : ""}`,
            children: [
              D.icon,
              D.l
            ]
          },
          D.v
        );
      })
    ] })
  );
}, Fv = ({ children: n }) => /* @__PURE__ */ I("div", { className: "flex items-center gap-2 min-w-max", children: [
  /* @__PURE__ */ p("span", { className: nt ? "text-xs font-semibold text-[color:var(--ui-label)] uppercase tracking-wider" : "text-[9px] font-semibold text-[color:var(--ui-label)] uppercase tracking-wider", children: n }),
  /* @__PURE__ */ p("div", { className: "h-px bg-[var(--ui-sep)]", style: { minWidth: 24, flex: 1 } })
] }), th = "text-[10px] font-medium text-[color:var(--ui-label)] uppercase tracking-wider mb-1", nh = "text-[10px] font-medium text-[color:var(--ui-label)] uppercase tracking-wider w-28 shrink-0", Bv = ({ label: n, children: e, tall: t }) => /* @__PURE__ */ I("div", { className: t ? "flex flex-col gap-1 py-0.5" : "flex items-center gap-2 py-0.5", children: [
  n && /* @__PURE__ */ p("span", { className: t ? th : nh, children: n }),
  e
] }), Kv = ({ leading: n, trailing: e, className: t = "" }) => /* @__PURE__ */ I("div", { className: `flex flex-wrap items-center gap-1.5 px-2.5 py-1.5 rounded-md bg-[var(--ui-card-bg)] border border-[color:var(--ui-card-border)] min-w-0 ${t}`, children: [
  n,
  e && /* @__PURE__ */ p("div", { className: "ml-auto flex flex-wrap items-center justify-end gap-1", children: e })
] }), Hv = ({ readOnly: n, onDuplicate: e, onRemove: t, onMove: r, compact: i }) => (
  // One unbreakable cluster: when a header's trailing wraps, the move pair and
  // the duplicate/delete pair stay together (no orphaned icons on a line).
  /* @__PURE__ */ I("div", { className: "flex items-center gap-1 shrink-0", children: [
    /* @__PURE__ */ p(_i, { onClick: () => r(-1), disabled: n, title: "Move up", className: Hi, children: /* @__PURE__ */ p(Du, { className: "w-2.5 h-2.5" }) }),
    /* @__PURE__ */ p(_i, { onClick: () => r(1), disabled: n, title: "Move down", className: Hi, children: /* @__PURE__ */ p(Lu, { className: "w-2.5 h-2.5" }) }),
    /* @__PURE__ */ p(_i, { onClick: e, disabled: n, title: "Duplicate", className: Hi, children: /* @__PURE__ */ p(nl, { className: "w-2.5 h-2.5" }) }),
    /* @__PURE__ */ p("div", { className: ql }),
    /* @__PURE__ */ p(_i, { onClick: t, disabled: n, title: "Delete", className: `${Hi} ${Xf}`, children: /* @__PURE__ */ p(Go, { className: "w-2.5 h-2.5" }) })
  ] })
);
var ma = Object.defineProperty, rh = (n, e) => {
  let t = {};
  for (var r in n) ma(t, r, {
    get: n[r],
    enumerable: !0
  });
  return ma(t, Symbol.toStringTag, { value: "Module" }), t;
};
function Gt(n) {
  this.content = n;
}
Gt.prototype = {
  constructor: Gt,
  find: function(n) {
    for (var e = 0; e < this.content.length; e += 2)
      if (this.content[e] === n) return e;
    return -1;
  },
  // :: (string) → ?any
  // Retrieve the value stored under `key`, or return undefined when
  // no such key exists.
  get: function(n) {
    var e = this.find(n);
    return e == -1 ? void 0 : this.content[e + 1];
  },
  // :: (string, any, ?string) → OrderedMap
  // Create a new map by replacing the value of `key` with a new
  // value, or adding a binding to the end of the map. If `newKey` is
  // given, the key of the binding will be replaced with that key.
  update: function(n, e, t) {
    var r = t && t != n ? this.remove(t) : this, i = r.find(n), o = r.content.slice();
    return i == -1 ? o.push(t || n, e) : (o[i + 1] = e, t && (o[i] = t)), new Gt(o);
  },
  // :: (string) → OrderedMap
  // Return a map with the given key removed, if it existed.
  remove: function(n) {
    var e = this.find(n);
    if (e == -1) return this;
    var t = this.content.slice();
    return t.splice(e, 2), new Gt(t);
  },
  // :: (string, any) → OrderedMap
  // Add a new key to the start of the map.
  addToStart: function(n, e) {
    return new Gt([n, e].concat(this.remove(n).content));
  },
  // :: (string, any) → OrderedMap
  // Add a new key to the end of the map.
  addToEnd: function(n, e) {
    var t = this.remove(n).content.slice();
    return t.push(n, e), new Gt(t);
  },
  // :: (string, string, any) → OrderedMap
  // Add a key after the given key. If `place` is not found, the new
  // key is added to the end.
  addBefore: function(n, e, t) {
    var r = this.remove(e), i = r.content.slice(), o = r.find(n);
    return i.splice(o == -1 ? i.length : o, 0, e, t), new Gt(i);
  },
  // :: ((key: string, value: any))
  // Call the given function for each key/value pair in the map, in
  // order.
  forEach: function(n) {
    for (var e = 0; e < this.content.length; e += 2)
      n(this.content[e], this.content[e + 1]);
  },
  // :: (union<Object, OrderedMap>) → OrderedMap
  // Create a new map by prepending the keys in this map that don't
  // appear in `map` before the keys in `map`.
  prepend: function(n) {
    return n = Gt.from(n), n.size ? new Gt(n.content.concat(this.subtract(n).content)) : this;
  },
  // :: (union<Object, OrderedMap>) → OrderedMap
  // Create a new map by appending the keys in this map that don't
  // appear in `map` after the keys in `map`.
  append: function(n) {
    return n = Gt.from(n), n.size ? new Gt(this.subtract(n).content.concat(n.content)) : this;
  },
  // :: (union<Object, OrderedMap>) → OrderedMap
  // Create a map containing all the keys in this map that don't
  // appear in `map`.
  subtract: function(n) {
    var e = this;
    n = Gt.from(n);
    for (var t = 0; t < n.content.length; t += 2)
      e = e.remove(n.content[t]);
    return e;
  },
  // :: () → Object
  // Turn ordered map into a plain object.
  toObject: function() {
    var n = {};
    return this.forEach(function(e, t) {
      n[e] = t;
    }), n;
  },
  // :: number
  // The amount of keys in this map.
  get size() {
    return this.content.length >> 1;
  }
};
Gt.from = function(n) {
  if (n instanceof Gt) return n;
  var e = [];
  if (n) for (var t in n) e.push(t, n[t]);
  return new Gt(e);
};
function Vl(n, e, t) {
  for (let r = 0; ; r++) {
    if (r == n.childCount || r == e.childCount)
      return n.childCount == e.childCount ? null : t;
    let i = n.child(r), o = e.child(r);
    if (i == o) {
      t += i.nodeSize;
      continue;
    }
    if (!i.sameMarkup(o))
      return t;
    if (i.isText && i.text != o.text) {
      let s = i.text, a = o.text, l = 0;
      for (; s[l] == a[l]; l++)
        t++;
      return l && l < s.length && l < a.length && Gl(s.charCodeAt(l - 1)) && Ul(s.charCodeAt(l)) && t--, t;
    }
    if (i.content.size || o.content.size) {
      let s = Vl(i.content, o.content, t + 1);
      if (s != null)
        return s;
    }
    t += i.nodeSize;
  }
}
function Yl(n, e, t, r) {
  for (let i = n.childCount, o = e.childCount; ; ) {
    if (i == 0 || o == 0)
      return i == o ? null : { a: t, b: r };
    let s = n.child(--i), a = e.child(--o), l = s.nodeSize;
    if (s == a) {
      t -= l, r -= l;
      continue;
    }
    if (!s.sameMarkup(a))
      return { a: t, b: r };
    if (s.isText && s.text != a.text) {
      let c = s.text, u = a.text, d = c.length, f = u.length;
      for (; d > 0 && f > 0 && c[d - 1] == u[f - 1]; )
        d--, f--, t--, r--;
      return d && f && d < c.length && Gl(c.charCodeAt(d - 1)) && Ul(c.charCodeAt(d)) && (t++, r++), { a: t, b: r };
    }
    if (s.content.size || a.content.size) {
      let c = Yl(s.content, a.content, t - 1, r - 1);
      if (c)
        return c;
    }
    t -= l, r -= l;
  }
}
function Ul(n) {
  return n >= 56320 && n < 57344;
}
function Gl(n) {
  return n >= 55296 && n < 56320;
}
class ae {
  /**
  @internal
  */
  constructor(e, t) {
    if (this.content = e, this.size = t || 0, t == null)
      for (let r = 0; r < e.length; r++)
        this.size += e[r].nodeSize;
  }
  /**
  Invoke a callback for all descendant nodes between the given two
  positions (relative to start of this fragment). Doesn't descend
  into a node when the callback returns `false`.
  */
  nodesBetween(e, t, r, i = 0, o) {
    for (let s = 0, a = 0; a < t; s++) {
      let l = this.content[s], c = a + l.nodeSize;
      if (c > e && r(l, i + a, o || null, s) !== !1 && l.content.size) {
        let u = a + 1;
        l.nodesBetween(Math.max(0, e - u), Math.min(l.content.size, t - u), r, i + u);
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
  textBetween(e, t, r, i) {
    let o = "", s = !0;
    return this.nodesBetween(e, t, (a, l) => {
      let c = a.isText ? a.text.slice(Math.max(e, l) - l, t - l) : a.isLeaf ? i ? typeof i == "function" ? i(a) : i : a.type.spec.leafText ? a.type.spec.leafText(a) : "" : "";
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
    let t = this.lastChild, r = e.firstChild, i = this.content.slice(), o = 0;
    for (t.isText && t.sameMarkup(r) && (i[i.length - 1] = t.withText(t.text + r.text), o = 1); o < e.content.length; o++)
      i.push(e.content[o]);
    return new ae(i, this.size + e.size);
  }
  /**
  Cut out the sub-fragment between the two given positions.
  */
  cut(e, t = this.size) {
    if (e == 0 && t == this.size)
      return this;
    let r = [], i = 0;
    if (t > e)
      for (let o = 0, s = 0; s < t; o++) {
        let a = this.content[o], l = s + a.nodeSize;
        l > e && ((s < e || l > t) && (a.isText ? a = a.cut(Math.max(0, e - s), Math.min(a.text.length, t - s)) : a = a.cut(Math.max(0, e - s - 1), Math.min(a.content.size, t - s - 1))), r.push(a), i += a.nodeSize), s = l;
      }
    return new ae(r, i);
  }
  /**
  @internal
  */
  cutByIndex(e, t) {
    return e == t ? ae.empty : e == 0 && t == this.content.length ? this : new ae(this.content.slice(e, t));
  }
  /**
  Create a new fragment in which the node at the given index is
  replaced by the given node.
  */
  replaceChild(e, t) {
    let r = this.content[e];
    if (r == t)
      return this;
    let i = this.content.slice(), o = this.size + t.nodeSize - r.nodeSize;
    return i[e] = t, new ae(i, o);
  }
  /**
  Create a new fragment by prepending the given node to this
  fragment.
  */
  addToStart(e) {
    return new ae([e].concat(this.content), this.size + e.nodeSize);
  }
  /**
  Create a new fragment by appending the given node to this
  fragment.
  */
  addToEnd(e) {
    return new ae(this.content.concat(e), this.size + e.nodeSize);
  }
  /**
  Compare this fragment to another one.
  */
  eq(e) {
    if (this.content.length != e.content.length)
      return !1;
    for (let t = 0; t < this.content.length; t++)
      if (!this.content[t].eq(e.content[t]))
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
    let t = this.content[e];
    if (!t)
      throw new RangeError("Index " + e + " out of range for " + this);
    return t;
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
    for (let t = 0, r = 0; t < this.content.length; t++) {
      let i = this.content[t];
      e(i, r, t), r += i.nodeSize;
    }
  }
  /**
  Find the first position at which this fragment and another
  fragment differ, or `null` if they are the same.
  */
  findDiffStart(e, t = 0) {
    return Vl(this, e, t);
  }
  /**
  Find the first position, searching from the end, at which this
  fragment and the given fragment differ, or `null` if they are
  the same. Since this position will not be the same in both
  nodes, an object with two separate positions is returned.
  */
  findDiffEnd(e, t = this.size, r = e.size) {
    return Yl(this, e, t, r);
  }
  /**
  Find the index and inner offset corresponding to a given relative
  position in this fragment. The result object will be reused
  (overwritten) the next time the function is called. @internal
  */
  findIndex(e) {
    if (e == 0)
      return Wi(0, e);
    if (e == this.size)
      return Wi(this.content.length, e);
    if (e > this.size || e < 0)
      throw new RangeError(`Position ${e} outside of fragment (${this})`);
    for (let t = 0, r = 0; ; t++) {
      let i = this.child(t), o = r + i.nodeSize;
      if (o >= e)
        return o == e ? Wi(t + 1, o) : Wi(t, r);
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
  static fromJSON(e, t) {
    if (!t)
      return ae.empty;
    if (!Array.isArray(t))
      throw new RangeError("Invalid input for Fragment.fromJSON");
    return ae.fromArray(t.map(e.nodeFromJSON));
  }
  /**
  Build a fragment from an array of nodes. Ensures that adjacent
  text nodes with the same marks are joined together.
  */
  static fromArray(e) {
    if (!e.length)
      return ae.empty;
    let t, r = 0;
    for (let i = 0; i < e.length; i++) {
      let o = e[i];
      r += o.nodeSize, i && o.isText && e[i - 1].sameMarkup(o) ? (t || (t = e.slice(0, i)), t[t.length - 1] = o.withText(t[t.length - 1].text + o.text)) : t && t.push(o);
    }
    return new ae(t || e, r);
  }
  /**
  Create a fragment from something that can be interpreted as a
  set of nodes. For `null`, it returns the empty fragment. For a
  fragment, the fragment itself. For a node or array of nodes, a
  fragment containing those nodes.
  */
  static from(e) {
    if (!e)
      return ae.empty;
    if (e instanceof ae)
      return e;
    if (Array.isArray(e))
      return this.fromArray(e);
    if (e.attrs)
      return new ae([e], e.nodeSize);
    throw new RangeError("Can not convert " + e + " to a Fragment" + (e.nodesBetween ? " (looks like multiple versions of prosemirror-model were loaded)" : ""));
  }
}
ae.empty = new ae([], 0);
const Ko = { index: 0, offset: 0 };
function Wi(n, e) {
  return Ko.index = n, Ko.offset = e, Ko;
}
function co(n, e) {
  if (n === e)
    return !0;
  if (!(n && typeof n == "object") || !(e && typeof e == "object"))
    return !1;
  let t = Array.isArray(n);
  if (Array.isArray(e) != t)
    return !1;
  if (t) {
    if (n.length != e.length)
      return !1;
    for (let r = 0; r < n.length; r++)
      if (!co(n[r], e[r]))
        return !1;
  } else {
    for (let r in n)
      if (!(r in e) || !co(n[r], e[r]))
        return !1;
    for (let r in e)
      if (!(r in n))
        return !1;
  }
  return !0;
}
let Rt = class ts {
  /**
  @internal
  */
  constructor(e, t) {
    this.type = e, this.attrs = t;
  }
  /**
  Given a set of marks, create a new set which contains this one as
  well, in the right position. If this mark is already in the set,
  the set itself is returned. If any marks that are set to be
  [exclusive](https://prosemirror.net/docs/ref/#model.MarkSpec.excludes) with this mark are present,
  those are replaced by this one.
  */
  addToSet(e) {
    let t, r = !1;
    for (let i = 0; i < e.length; i++) {
      let o = e[i];
      if (this.eq(o))
        return e;
      if (this.type.excludes(o.type))
        t || (t = e.slice(0, i));
      else {
        if (o.type.excludes(this.type))
          return e;
        !r && o.type.rank > this.type.rank && (t || (t = e.slice(0, i)), t.push(this), r = !0), t && t.push(o);
      }
    }
    return t || (t = e.slice()), r || t.push(this), t;
  }
  /**
  Remove this mark from the given set, returning a new set. If this
  mark is not in the set, the set itself is returned.
  */
  removeFromSet(e) {
    for (let t = 0; t < e.length; t++)
      if (this.eq(e[t]))
        return e.slice(0, t).concat(e.slice(t + 1));
    return e;
  }
  /**
  Test whether this mark is in the given set of marks.
  */
  isInSet(e) {
    for (let t = 0; t < e.length; t++)
      if (this.eq(e[t]))
        return !0;
    return !1;
  }
  /**
  Test whether this mark has the same type and attributes as
  another mark.
  */
  eq(e) {
    return this == e || this.type == e.type && co(this.attrs, e.attrs);
  }
  /**
  Convert this mark to a JSON-serializeable representation.
  */
  toJSON() {
    let e = { type: this.type.name };
    for (let t in this.attrs) {
      e.attrs = this.attrs;
      break;
    }
    return e;
  }
  /**
  Deserialize a mark from JSON.
  */
  static fromJSON(e, t) {
    if (!t)
      throw new RangeError("Invalid input for Mark.fromJSON");
    let r = e.marks[t.type];
    if (!r)
      throw new RangeError(`There is no mark type ${t.type} in this schema`);
    return r.create(t.attrs);
  }
  /**
  Test whether two sets of marks are identical.
  */
  static sameSet(e, t) {
    if (e == t)
      return !0;
    if (e.length != t.length)
      return !1;
    for (let r = 0; r < e.length; r++)
      if (!e[r].eq(t[r]))
        return !1;
    return !0;
  }
  /**
  Create a properly sorted mark set from null, a single mark, or an
  unsorted array of marks.
  */
  static setFrom(e) {
    if (!e || Array.isArray(e) && e.length == 0)
      return ts.none;
    if (e instanceof ts)
      return [e];
    let t = e.slice();
    return t.sort((r, i) => r.type.rank - i.type.rank), t;
  }
};
Rt.none = [];
class yi extends Error {
}
class Ne {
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
  constructor(e, t, r) {
    this.content = e, this.openStart = t, this.openEnd = r;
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
  insertAt(e, t) {
    let r = Xl(this.content, e + this.openStart, t, this.openStart + 1, this.openEnd + 1);
    return r && new Ne(r, this.openStart, this.openEnd);
  }
  /**
  @internal
  */
  removeBetween(e, t) {
    return new Ne(Jl(this.content, e + this.openStart, t + this.openStart), this.openStart, this.openEnd);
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
  static fromJSON(e, t) {
    if (!t)
      return Ne.empty;
    let r = t.openStart || 0, i = t.openEnd || 0;
    if (typeof r != "number" || typeof i != "number")
      throw new RangeError("Invalid input for Slice.fromJSON");
    return new Ne(ae.fromJSON(e, t.content), r, i);
  }
  /**
  Create a slice from a fragment by taking the maximum possible
  open value on both side of the fragment.
  */
  static maxOpen(e, t = !0) {
    let r = 0, i = 0;
    for (let o = e.firstChild; o && !o.isLeaf && (t || !o.type.spec.isolating); o = o.firstChild)
      r++;
    for (let o = e.lastChild; o && !o.isLeaf && (t || !o.type.spec.isolating); o = o.lastChild)
      i++;
    return new Ne(e, r, i);
  }
}
Ne.empty = new Ne(ae.empty, 0, 0);
function Jl(n, e, t) {
  let { index: r, offset: i } = n.findIndex(e), o = n.maybeChild(r), { index: s, offset: a } = n.findIndex(t);
  if (i == e || o.isText) {
    if (a != t && !n.child(s).isText)
      throw new RangeError("Removing non-flat range");
    return n.cut(0, e).append(n.cut(t));
  }
  if (r != s)
    throw new RangeError("Removing non-flat range");
  return n.replaceChild(r, o.copy(Jl(o.content, e - i - 1, t - i - 1)));
}
function Xl(n, e, t, r, i, o) {
  let { index: s, offset: a } = n.findIndex(e), l = n.maybeChild(s);
  if (a == e || l.isText)
    return o && r <= 0 && i <= 0 && !o.canReplace(s, s, t) ? null : n.cut(0, e).append(t).append(n.cut(e));
  let c = Xl(l.content, e - a - 1, t, s == 0 ? r - 1 : 0, s == n.childCount - 1 ? i - 1 : 0, l);
  return c && n.replaceChild(s, l.copy(c));
}
function ih(n, e, t) {
  if (t.openStart > n.depth)
    throw new yi("Inserted content deeper than insertion position");
  if (n.depth - t.openStart != e.depth - t.openEnd)
    throw new yi("Inconsistent open depths");
  return Ql(n, e, t, 0);
}
function Ql(n, e, t, r) {
  let i = n.index(r), o = n.node(r);
  if (i == e.index(r) && r < n.depth - t.openStart) {
    let s = Ql(n, e, t, r + 1);
    return o.copy(o.content.replaceChild(i, s));
  } else if (t.content.size)
    if (!t.openStart && !t.openEnd && n.depth == r && e.depth == r) {
      let s = n.parent, a = s.content;
      return hr(s, a.cut(0, n.parentOffset).append(t.content).append(a.cut(e.parentOffset)));
    } else {
      let { start: s, end: a } = oh(t, n);
      return hr(o, ec(n, s, a, e, r));
    }
  else return hr(o, uo(n, e, r));
}
function Zl(n, e) {
  if (!e.type.compatibleContent(n.type))
    throw new yi("Cannot join " + e.type.name + " onto " + n.type.name);
}
function ns(n, e, t) {
  let r = n.node(t);
  return Zl(r, e.node(t)), r;
}
function fr(n, e) {
  let t = e.length - 1;
  t >= 0 && n.isText && n.sameMarkup(e[t]) ? e[t] = n.withText(e[t].text + n.text) : e.push(n);
}
function fi(n, e, t, r) {
  let i = (e || n).node(t), o = 0, s = e ? e.index(t) : i.childCount;
  n && (o = n.index(t), n.depth > t ? o++ : n.textOffset && (fr(n.nodeAfter, r), o++));
  for (let a = o; a < s; a++)
    fr(i.child(a), r);
  e && e.depth == t && e.textOffset && fr(e.nodeBefore, r);
}
function hr(n, e) {
  if (!n.type.validContent(e))
    throw new yi("Invalid content for node " + n.type.name);
  return n.copy(e);
}
function ec(n, e, t, r, i) {
  let o = n.depth > i && ns(n, e, i + 1), s = r.depth > i && ns(t, r, i + 1), a = [];
  return fi(null, n, i, a), o && s && e.index(i) == t.index(i) ? (Zl(o, s), fr(hr(o, ec(n, e, t, r, i + 1)), a)) : (o && fr(hr(o, uo(n, e, i + 1)), a), fi(e, t, i, a), s && fr(hr(s, uo(t, r, i + 1)), a)), fi(r, null, i, a), new ae(a);
}
function uo(n, e, t) {
  let r = [];
  if (fi(null, n, t, r), n.depth > t) {
    let i = ns(n, e, t + 1);
    fr(hr(i, uo(n, e, t + 1)), r);
  }
  return fi(e, null, t, r), new ae(r);
}
function oh(n, e) {
  let t = e.depth - n.openStart, i = e.node(t).copy(n.content);
  for (let o = t - 1; o >= 0; o--)
    i = e.node(o).copy(ae.from(i));
  return {
    start: i.resolveNoCache(n.openStart + t),
    end: i.resolveNoCache(i.content.size - n.openEnd - t)
  };
}
class vi {
  /**
  @internal
  */
  constructor(e, t, r) {
    this.pos = e, this.path = t, this.parentOffset = r, this.depth = t.length / 3 - 1;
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
    let e = this.parent, t = this.index(this.depth);
    if (t == e.childCount)
      return null;
    let r = this.pos - this.path[this.path.length - 1], i = e.child(t);
    return r ? e.child(t).cut(r) : i;
  }
  /**
  Get the node directly before the position, if any. If the
  position points into a text node, only the part of that node
  before the position is returned.
  */
  get nodeBefore() {
    let e = this.index(this.depth), t = this.pos - this.path[this.path.length - 1];
    return t ? this.parent.child(e).cut(0, t) : e == 0 ? null : this.parent.child(e - 1);
  }
  /**
  Get the position at the given index in the parent node at the
  given depth (which defaults to `this.depth`).
  */
  posAtIndex(e, t) {
    t = this.resolveDepth(t);
    let r = this.path[t * 3], i = t == 0 ? 0 : this.path[t * 3 - 1] + 1;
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
    let e = this.parent, t = this.index();
    if (e.content.size == 0)
      return Rt.none;
    if (this.textOffset)
      return e.child(t).marks;
    let r = e.maybeChild(t - 1), i = e.maybeChild(t);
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
    let t = this.parent.maybeChild(this.index());
    if (!t || !t.isInline)
      return null;
    let r = t.marks, i = e.parent.maybeChild(e.index());
    for (var o = 0; o < r.length; o++)
      r[o].type.spec.inclusive === !1 && (!i || !r[o].isInSet(i.marks)) && (r = r[o--].removeFromSet(r));
    return r;
  }
  /**
  The depth up to which this position and the given (non-resolved)
  position share the same parent nodes.
  */
  sharedDepth(e) {
    for (let t = this.depth; t > 0; t--)
      if (this.start(t) <= e && this.end(t) >= e)
        return t;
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
  blockRange(e = this, t) {
    if (e.pos < this.pos)
      return e.blockRange(this);
    for (let r = this.depth - (this.parent.inlineContent || this.pos == e.pos ? 1 : 0); r >= 0; r--)
      if (e.pos <= this.end(r) && (!t || t(this.node(r))))
        return new fo(this, e, r);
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
    for (let t = 1; t <= this.depth; t++)
      e += (e ? "/" : "") + this.node(t).type.name + "_" + this.index(t - 1);
    return e + ":" + this.parentOffset;
  }
  /**
  @internal
  */
  static resolve(e, t) {
    if (!(t >= 0 && t <= e.content.size))
      throw new RangeError("Position " + t + " out of range");
    let r = [], i = 0, o = t;
    for (let s = e; ; ) {
      let { index: a, offset: l } = s.content.findIndex(o), c = o - l;
      if (r.push(s, a, i + l), !c || (s = s.child(a), s.isText))
        break;
      o = c - 1, i += l + 1;
    }
    return new vi(t, r, o);
  }
  /**
  @internal
  */
  static resolveCached(e, t) {
    let r = ga.get(e);
    if (r)
      for (let o = 0; o < r.elts.length; o++) {
        let s = r.elts[o];
        if (s.pos == t)
          return s;
      }
    else
      ga.set(e, r = new sh());
    let i = r.elts[r.i] = vi.resolve(e, t);
    return r.i = (r.i + 1) % ah, i;
  }
}
class sh {
  constructor() {
    this.elts = [], this.i = 0;
  }
}
const ah = 12, ga = /* @__PURE__ */ new WeakMap();
class fo {
  /**
  Construct a node range. `$from` and `$to` should point into the
  same node until at least the given `depth`, since a node range
  denotes an adjacent set of nodes in a single parent node.
  */
  constructor(e, t, r) {
    this.$from = e, this.$to = t, this.depth = r;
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
const lh = /* @__PURE__ */ Object.create(null);
let Kr = class rs {
  /**
  @internal
  */
  constructor(e, t, r, i = Rt.none) {
    this.type = e, this.attrs = t, this.marks = i, this.content = r || ae.empty;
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
  nodesBetween(e, t, r, i = 0) {
    this.content.nodesBetween(e, t, r, i, this);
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
  textBetween(e, t, r, i) {
    return this.content.textBetween(e, t, r, i);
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
  hasMarkup(e, t, r) {
    return this.type == e && co(this.attrs, t || e.defaultAttrs || lh) && Rt.sameSet(this.marks, r || Rt.none);
  }
  /**
  Create a new node with the same markup as this node, containing
  the given content (or empty, if no content is given).
  */
  copy(e = null) {
    return e == this.content ? this : new rs(this.type, this.attrs, e, this.marks);
  }
  /**
  Create a copy of this node, with the given set of marks instead
  of the node's own marks.
  */
  mark(e) {
    return e == this.marks ? this : new rs(this.type, this.attrs, this.content, e);
  }
  /**
  Create a copy of this node with only the content between the
  given positions. If `to` is not given, it defaults to the end of
  the node.
  */
  cut(e, t = this.content.size) {
    return e == 0 && t == this.content.size ? this : this.copy(this.content.cut(e, t));
  }
  /**
  Cut out the part of the document between the given positions, and
  return it as a `Slice` object.
  */
  slice(e, t = this.content.size, r = !1) {
    if (e == t)
      return Ne.empty;
    let i = this.resolve(e), o = this.resolve(t), s = r ? 0 : i.sharedDepth(t), a = i.start(s), c = i.node(s).content.cut(i.pos - a, o.pos - a);
    return new Ne(c, i.depth - s, o.depth - s);
  }
  /**
  Replace the part of the document between the given positions with
  the given slice. The slice must 'fit', meaning its open sides
  must be able to connect to the surrounding content, and its
  content nodes must be valid children for the node they are placed
  into. If any of this is violated, an error of type
  [`ReplaceError`](https://prosemirror.net/docs/ref/#model.ReplaceError) is thrown.
  */
  replace(e, t, r) {
    return ih(this.resolve(e), this.resolve(t), r);
  }
  /**
  Find the node directly after the given position.
  */
  nodeAt(e) {
    for (let t = this; ; ) {
      let { index: r, offset: i } = t.content.findIndex(e);
      if (t = t.maybeChild(r), !t)
        return null;
      if (i == e || t.isText)
        return t;
      e -= i + 1;
    }
  }
  /**
  Find the (direct) child node after the given offset, if any,
  and return it along with its index and offset relative to this
  node.
  */
  childAfter(e) {
    let { index: t, offset: r } = this.content.findIndex(e);
    return { node: this.content.maybeChild(t), index: t, offset: r };
  }
  /**
  Find the (direct) child node before the given offset, if any,
  and return it along with its index and offset relative to this
  node.
  */
  childBefore(e) {
    if (e == 0)
      return { node: null, index: 0, offset: 0 };
    let { index: t, offset: r } = this.content.findIndex(e);
    if (r < e)
      return { node: this.content.child(t), index: t, offset: r };
    let i = this.content.child(t - 1);
    return { node: i, index: t - 1, offset: r - i.nodeSize };
  }
  /**
  Resolve the given position in the document, returning an
  [object](https://prosemirror.net/docs/ref/#model.ResolvedPos) with information about its context.
  */
  resolve(e) {
    return vi.resolveCached(this, e);
  }
  /**
  @internal
  */
  resolveNoCache(e) {
    return vi.resolve(this, e);
  }
  /**
  Test whether a given mark or mark type occurs in this document
  between the two given positions.
  */
  rangeHasMark(e, t, r) {
    let i = !1;
    return t > e && this.nodesBetween(e, t, (o) => (r.isInSet(o.marks) && (i = !0), !i)), i;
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
    return this.content.size && (e += "(" + this.content.toStringInner() + ")"), tc(this.marks, e);
  }
  /**
  Get the content match in this node at the given index.
  */
  contentMatchAt(e) {
    let t = this.type.contentMatch.matchFragment(this.content, 0, e);
    if (!t)
      throw new Error("Called contentMatchAt on a node with invalid content");
    return t;
  }
  /**
  Test whether replacing the range between `from` and `to` (by
  child index) with the given replacement fragment (which defaults
  to the empty fragment) would leave the node's content valid. You
  can optionally pass `start` and `end` indices into the
  replacement fragment.
  */
  canReplace(e, t, r = ae.empty, i = 0, o = r.childCount) {
    let s = this.contentMatchAt(e).matchFragment(r, i, o), a = s && s.matchFragment(this.content, t);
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
  canReplaceWith(e, t, r, i) {
    if (i && !this.type.allowsMarks(i))
      return !1;
    let o = this.contentMatchAt(e).matchType(r), s = o && o.matchFragment(this.content, t);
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
    this.type.checkContent(this.content), ya(this.type.attrs, this.attrs, "node", this.type.name);
    let e = Rt.none;
    for (let t = 0; t < this.marks.length; t++) {
      let r = this.marks[t];
      ya(r.type.attrs, r.attrs, "mark", r.type.name), e = r.addToSet(e);
    }
    if (!Rt.sameSet(e, this.marks))
      throw new RangeError(`Invalid collection of marks for node ${this.type.name}: ${this.marks.map((t) => t.type.name)}`);
    this.content.forEach((t) => t.check());
  }
  /**
  Return a JSON-serializeable representation of this node.
  */
  toJSON() {
    let e = { type: this.type.name };
    for (let t in this.attrs) {
      e.attrs = this.attrs;
      break;
    }
    return this.content.size && (e.content = this.content.toJSON()), this.marks.length && (e.marks = this.marks.map((t) => t.toJSON())), e;
  }
  /**
  Deserialize a node from its JSON representation.
  */
  static fromJSON(e, t) {
    if (!t)
      throw new RangeError("Invalid input for Node.fromJSON");
    let r;
    if (t.marks) {
      if (!Array.isArray(t.marks))
        throw new RangeError("Invalid mark data for Node.fromJSON");
      r = t.marks.map(e.markFromJSON);
    }
    if (t.type == "text") {
      if (typeof t.text != "string")
        throw new RangeError("Invalid text node in JSON");
      return e.text(t.text, r);
    }
    let i = ae.fromJSON(e, t.content);
    return e.nodeType(t.type).create(t.attrs, i, r);
  }
};
Kr.prototype.text = void 0;
class ho extends Kr {
  /**
  @internal
  */
  constructor(e, t, r, i) {
    if (super(e, t, null, i), !r)
      throw new RangeError("Empty text nodes are not allowed");
    this.text = r;
  }
  toString() {
    return this.type.spec.toDebugString ? this.type.spec.toDebugString(this) : tc(this.marks, JSON.stringify(this.text));
  }
  get textContent() {
    return this.text;
  }
  textBetween(e, t) {
    return this.text.slice(e, t);
  }
  get nodeSize() {
    return this.text.length;
  }
  mark(e) {
    return e == this.marks ? this : new ho(this.type, this.attrs, this.text, e);
  }
  withText(e) {
    return e == this.text ? this : new ho(this.type, this.attrs, e, this.marks);
  }
  cut(e = 0, t = this.text.length) {
    return e == 0 && t == this.text.length ? this : this.withText(this.text.slice(e, t));
  }
  eq(e) {
    return this.sameMarkup(e) && this.text == e.text;
  }
  toJSON() {
    let e = super.toJSON();
    return e.text = this.text, e;
  }
}
function tc(n, e) {
  for (let t = n.length - 1; t >= 0; t--)
    e = n[t].type.name + "(" + e + ")";
  return e;
}
function ya(n, e, t, r) {
  for (let i in e)
    if (!(i in n))
      throw new RangeError(`Unsupported attribute ${i} for ${t} of type ${r}`);
  for (let i in n)
    n[i].validate && n[i].validate(e[i]);
}
class gr {
  /**
  @internal
  */
  constructor(e) {
    this.validEnd = e, this.next = [], this.wrapCache = [];
  }
  /**
  @internal
  */
  static parse(e, t) {
    let r = new ch(e, t);
    if (r.next == null)
      return gr.empty;
    let i = nc(r);
    r.next && r.err("Unexpected trailing text");
    let o = gh(mh(i));
    return yh(o, r), o;
  }
  /**
  Match a node type, returning a match after that node if
  successful.
  */
  matchType(e) {
    for (let t = 0; t < this.next.length; t++)
      if (this.next[t].type == e)
        return this.next[t].next;
    return null;
  }
  /**
  Try to match a fragment. Returns the resulting match when
  successful.
  */
  matchFragment(e, t = 0, r = e.childCount) {
    let i = this;
    for (let o = t; i && o < r; o++)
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
      let { type: t } = this.next[e];
      if (!(t.isText || t.hasRequiredAttrs()))
        return t;
    }
    return null;
  }
  /**
  @internal
  */
  compatible(e) {
    for (let t = 0; t < this.next.length; t++)
      for (let r = 0; r < e.next.length; r++)
        if (this.next[t].type == e.next[r].type)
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
  fillBefore(e, t = !1, r = 0) {
    let i = [this];
    function o(s, a) {
      let l = s.matchFragment(e, r);
      if (l && (!t || l.validEnd))
        return ae.from(a.map((c) => c.createAndFill()));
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
    let t = this.computeWrapping(e);
    return this.wrapCache.push(e, t), t;
  }
  /**
  @internal
  */
  computeWrapping(e) {
    let t = /* @__PURE__ */ Object.create(null), r = [{ match: this, type: null, via: null }];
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
        !a.isLeaf && !a.hasRequiredAttrs() && !(a.name in t) && (!i.type || l.validEnd) && (r.push({ match: a.contentMatch, type: a, via: i }), t[a.name] = !0);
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
    function t(r) {
      e.push(r);
      for (let i = 0; i < r.next.length; i++)
        e.indexOf(r.next[i].next) == -1 && t(r.next[i].next);
    }
    return t(this), e.map((r, i) => {
      let o = i + (r.validEnd ? "*" : " ") + " ";
      for (let s = 0; s < r.next.length; s++)
        o += (s ? ", " : "") + r.next[s].type.name + "->" + e.indexOf(r.next[s].next);
      return o;
    }).join(`
`);
  }
}
gr.empty = new gr(!0);
class ch {
  constructor(e, t) {
    this.string = e, this.nodeTypes = t, this.inline = null, this.pos = 0, this.tokens = e.split(/\s*(?=\b|\W|$)/), this.tokens[this.tokens.length - 1] == "" && this.tokens.pop(), this.tokens[0] == "" && this.tokens.shift();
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
function nc(n) {
  let e = [];
  do
    e.push(uh(n));
  while (n.eat("|"));
  return e.length == 1 ? e[0] : { type: "choice", exprs: e };
}
function uh(n) {
  let e = [];
  do
    e.push(dh(n));
  while (n.next && n.next != ")" && n.next != "|");
  return e.length == 1 ? e[0] : { type: "seq", exprs: e };
}
function dh(n) {
  let e = ph(n);
  for (; ; )
    if (n.eat("+"))
      e = { type: "plus", expr: e };
    else if (n.eat("*"))
      e = { type: "star", expr: e };
    else if (n.eat("?"))
      e = { type: "opt", expr: e };
    else if (n.eat("{"))
      e = fh(n, e);
    else
      break;
  return e;
}
function va(n) {
  /\D/.test(n.next) && n.err("Expected number, got '" + n.next + "'");
  let e = Number(n.next);
  return n.pos++, e;
}
function fh(n, e) {
  let t = va(n), r = t;
  return n.eat(",") && (n.next != "}" ? r = va(n) : r = -1), n.eat("}") || n.err("Unclosed braced range"), { type: "range", min: t, max: r, expr: e };
}
function hh(n, e) {
  let t = n.nodeTypes, r = t[e];
  if (r)
    return [r];
  let i = [];
  for (let o in t) {
    let s = t[o];
    s.isInGroup(e) && i.push(s);
  }
  return i.length == 0 && n.err("No node type or group '" + e + "' found"), i;
}
function ph(n) {
  if (n.eat("(")) {
    let e = nc(n);
    return n.eat(")") || n.err("Missing closing paren"), e;
  } else if (/\W/.test(n.next))
    n.err("Unexpected token '" + n.next + "'");
  else {
    let e = hh(n, n.next).map((t) => (n.inline == null ? n.inline = t.isInline : n.inline != t.isInline && n.err("Mixing inline and block content"), { type: "name", value: t }));
    return n.pos++, e.length == 1 ? e[0] : { type: "choice", exprs: e };
  }
}
function mh(n) {
  let e = [[]];
  return i(o(n, 0), t()), e;
  function t() {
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
        i(c, a = t());
      }
    else if (s.type == "star") {
      let l = t();
      return r(a, l), i(o(s.expr, l), l), [r(l)];
    } else if (s.type == "plus") {
      let l = t();
      return i(o(s.expr, a), l), i(o(s.expr, l), l), [r(l)];
    } else {
      if (s.type == "opt")
        return [r(a)].concat(o(s.expr, a));
      if (s.type == "range") {
        let l = a;
        for (let c = 0; c < s.min; c++) {
          let u = t();
          i(o(s.expr, l), u), l = u;
        }
        if (s.max == -1)
          i(o(s.expr, l), l);
        else
          for (let c = s.min; c < s.max; c++) {
            let u = t();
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
function rc(n, e) {
  return e - n;
}
function ba(n, e) {
  let t = [];
  return r(e), t.sort(rc);
  function r(i) {
    let o = n[i];
    if (o.length == 1 && !o[0].term)
      return r(o[0].to);
    t.push(i);
    for (let s = 0; s < o.length; s++) {
      let { term: a, to: l } = o[s];
      !a && t.indexOf(l) == -1 && r(l);
    }
  }
}
function gh(n) {
  let e = /* @__PURE__ */ Object.create(null);
  return t(ba(n, 0));
  function t(r) {
    let i = [];
    r.forEach((s) => {
      n[s].forEach(({ term: a, to: l }) => {
        if (!a)
          return;
        let c;
        for (let u = 0; u < i.length; u++)
          i[u][0] == a && (c = i[u][1]);
        ba(n, l).forEach((u) => {
          c || i.push([a, c = []]), c.indexOf(u) == -1 && c.push(u);
        });
      });
    });
    let o = e[r.join(",")] = new gr(r.indexOf(n.length - 1) > -1);
    for (let s = 0; s < i.length; s++) {
      let a = i[s][1].sort(rc);
      o.next.push({ type: i[s][0], next: e[a.join(",")] || t(a) });
    }
    return o;
  }
}
function yh(n, e) {
  for (let t = 0, r = [n]; t < r.length; t++) {
    let i = r[t], o = !i.validEnd, s = [];
    for (let a = 0; a < i.next.length; a++) {
      let { type: l, next: c } = i.next[a];
      s.push(l.name), o && !(l.isText || l.hasRequiredAttrs()) && (o = !1), r.indexOf(c) == -1 && r.push(c);
    }
    o && e.err("Only non-generatable nodes (" + s.join(", ") + ") in a required position (see https://prosemirror.net/docs/guide/#generatable)");
  }
}
function ic(n) {
  let e = /* @__PURE__ */ Object.create(null);
  for (let t in n) {
    let r = n[t];
    if (!r.hasDefault)
      return null;
    e[t] = r.default;
  }
  return e;
}
function oc(n, e) {
  let t = /* @__PURE__ */ Object.create(null);
  for (let r in n) {
    let i = n[r], o = e && e[r];
    if (o === void 0)
      if (i.hasDefault)
        o = i.default;
      else
        throw new RangeError("No value supplied for attribute " + r);
    else i.validate && i.validate(o);
    t[r] = o;
  }
  return t;
}
function sc(n, e) {
  let t = /* @__PURE__ */ Object.create(null);
  if (e)
    for (let r in e)
      t[r] = new bh(n, r, e[r]);
  return t;
}
class po {
  /**
  @internal
  */
  constructor(e, t, r) {
    this.name = e, this.schema = t, this.spec = r, this.markSet = null, this.groups = r.group ? r.group.split(" ") : [], this.attrs = sc(e, r.attrs), this.defaultAttrs = ic(this.attrs), this.contentMatch = null, this.inlineContent = null, this.isBlock = !(r.inline || e == "text"), this.isText = e == "text";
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
    return this.contentMatch == gr.empty;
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
    return !e && this.defaultAttrs ? this.defaultAttrs : oc(this.attrs, e);
  }
  /**
  Create a `Node` of this type. The given attributes are
  checked and defaulted (you can pass `null` to use the type's
  defaults entirely, if no required attributes exist). `content`
  may be a `Fragment`, a node, an array of nodes, or
  `null`. Similarly `marks` may be `null` to default to the empty
  set of marks.
  */
  create(e = null, t, r) {
    if (this.isText)
      throw new Error("NodeType.create can't construct text nodes");
    return new Kr(this, this.computeAttrs(e), ae.from(t), Rt.setFrom(r));
  }
  /**
  Like [`create`](https://prosemirror.net/docs/ref/#model.NodeType.create), but check the given content
  against the node type's content restrictions, and throw an error
  if it doesn't match.
  */
  createChecked(e = null, t, r) {
    return t = ae.from(t), this.checkContent(t), new Kr(this, this.computeAttrs(e), t, Rt.setFrom(r));
  }
  /**
  Like [`create`](https://prosemirror.net/docs/ref/#model.NodeType.create), but see if it is
  necessary to add nodes to the start or end of the given fragment
  to make it fit the node. If no fitting wrapping can be found,
  return null. Note that, due to the fact that required nodes can
  always be created, this will always succeed if you pass null or
  `Fragment.empty` as content.
  */
  createAndFill(e = null, t, r) {
    if (e = this.computeAttrs(e), t = ae.from(t), t.size) {
      let s = this.contentMatch.fillBefore(t);
      if (!s)
        return null;
      t = s.append(t);
    }
    let i = this.contentMatch.matchFragment(t), o = i && i.fillBefore(ae.empty, !0);
    return o ? new Kr(this, e, t.append(o), Rt.setFrom(r)) : null;
  }
  /**
  Returns true if the given fragment is valid content for this node
  type.
  */
  validContent(e) {
    let t = this.contentMatch.matchFragment(e);
    if (!t || !t.validEnd)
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
    for (let t = 0; t < e.length; t++)
      if (!this.allowsMarkType(e[t].type))
        return !1;
    return !0;
  }
  /**
  Removes the marks that are not allowed in this node from the given set.
  */
  allowedMarks(e) {
    if (this.markSet == null)
      return e;
    let t;
    for (let r = 0; r < e.length; r++)
      this.allowsMarkType(e[r].type) ? t && t.push(e[r]) : t || (t = e.slice(0, r));
    return t ? t.length ? t : Rt.none : e;
  }
  /**
  @internal
  */
  static compile(e, t) {
    let r = /* @__PURE__ */ Object.create(null);
    e.forEach((o, s) => r[o] = new po(o, t, s));
    let i = t.spec.topNode || "doc";
    if (!r[i])
      throw new RangeError("Schema is missing its top node type ('" + i + "')");
    if (!r.text)
      throw new RangeError("Every schema needs a 'text' type");
    for (let o in r.text.attrs)
      throw new RangeError("The text node type should not have attributes");
    return r;
  }
}
function vh(n, e, t) {
  let r = t.split("|");
  return (i) => {
    let o = i === null ? "null" : typeof i;
    if (r.indexOf(o) < 0)
      throw new RangeError(`Expected value of type ${r} for attribute ${e} on type ${n}, got ${o}`);
  };
}
class bh {
  constructor(e, t, r) {
    this.hasDefault = Object.prototype.hasOwnProperty.call(r, "default"), this.default = r.default, this.validate = typeof r.validate == "string" ? vh(e, t, r.validate) : r.validate;
  }
  get isRequired() {
    return !this.hasDefault;
  }
}
class Ro {
  /**
  @internal
  */
  constructor(e, t, r, i) {
    this.name = e, this.rank = t, this.schema = r, this.spec = i, this.attrs = sc(e, i.attrs), this.excluded = null;
    let o = ic(this.attrs);
    this.instance = o ? new Rt(this, o) : null;
  }
  /**
  Create a mark of this type. `attrs` may be `null` or an object
  containing only some of the mark's attributes. The others, if
  they have defaults, will be added.
  */
  create(e = null) {
    return !e && this.instance ? this.instance : new Rt(this, oc(this.attrs, e));
  }
  /**
  @internal
  */
  static compile(e, t) {
    let r = /* @__PURE__ */ Object.create(null), i = 0;
    return e.forEach((o, s) => r[o] = new Ro(o, i++, t, s)), r;
  }
  /**
  When there is a mark of this type in the given set, a new set
  without it is returned. Otherwise, the input set is returned.
  */
  removeFromSet(e) {
    for (var t = 0; t < e.length; t++)
      e[t].type == this && (e = e.slice(0, t).concat(e.slice(t + 1)), t--);
    return e;
  }
  /**
  Tests whether there is a mark of this type in the given set.
  */
  isInSet(e) {
    for (let t = 0; t < e.length; t++)
      if (e[t].type == this)
        return e[t];
  }
  /**
  Queries whether a given mark type is
  [excluded](https://prosemirror.net/docs/ref/#model.MarkSpec.excludes) by this one.
  */
  excludes(e) {
    return this.excluded.indexOf(e) > -1;
  }
}
class xh {
  /**
  Construct a schema from a schema [specification](https://prosemirror.net/docs/ref/#model.SchemaSpec).
  */
  constructor(e) {
    this.linebreakReplacement = null, this.cached = /* @__PURE__ */ Object.create(null);
    let t = this.spec = {};
    for (let i in e)
      t[i] = e[i];
    t.nodes = Gt.from(e.nodes), t.marks = Gt.from(e.marks || {}), this.nodes = po.compile(this.spec.nodes, this), this.marks = Ro.compile(this.spec.marks, this);
    let r = /* @__PURE__ */ Object.create(null);
    for (let i in this.nodes) {
      if (i in this.marks)
        throw new RangeError(i + " can not be both a node and a mark");
      let o = this.nodes[i], s = o.spec.content || "", a = o.spec.marks;
      if (o.contentMatch = r[s] || (r[s] = gr.parse(s, this.nodes)), o.inlineContent = o.contentMatch.inlineContent, o.spec.linebreakReplacement) {
        if (this.linebreakReplacement)
          throw new RangeError("Multiple linebreak nodes defined");
        if (!o.isInline || !o.isLeaf)
          throw new RangeError("Linebreak replacement nodes must be inline leaf nodes");
        this.linebreakReplacement = o;
      }
      o.markSet = a == "_" ? null : a ? xa(this, a.split(" ")) : a == "" || !o.inlineContent ? [] : null;
    }
    for (let i in this.marks) {
      let o = this.marks[i], s = o.spec.excludes;
      o.excluded = s == null ? [o] : s == "" ? [] : xa(this, s.split(" "));
    }
    this.nodeFromJSON = (i) => Kr.fromJSON(this, i), this.markFromJSON = (i) => Rt.fromJSON(this, i), this.topNodeType = this.nodes[this.spec.topNode || "doc"], this.cached.wrappings = /* @__PURE__ */ Object.create(null);
  }
  /**
  Create a node in this schema. The `type` may be a string or a
  `NodeType` instance. Attributes will be extended with defaults,
  `content` may be a `Fragment`, `null`, a `Node`, or an array of
  nodes.
  */
  node(e, t = null, r, i) {
    if (typeof e == "string")
      e = this.nodeType(e);
    else if (e instanceof po) {
      if (e.schema != this)
        throw new RangeError("Node type from different schema used (" + e.name + ")");
    } else throw new RangeError("Invalid node type: " + e);
    return e.createChecked(t, r, i);
  }
  /**
  Create a text node in the schema. Empty text nodes are not
  allowed.
  */
  text(e, t) {
    let r = this.nodes.text;
    return new ho(r, r.defaultAttrs, e, Rt.setFrom(t));
  }
  /**
  Create a mark with the given type and attributes.
  */
  mark(e, t) {
    return typeof e == "string" && (e = this.marks[e]), e.create(t);
  }
  /**
  @internal
  */
  nodeType(e) {
    let t = this.nodes[e];
    if (!t)
      throw new RangeError("Unknown node type: " + e);
    return t;
  }
}
function xa(n, e) {
  let t = [];
  for (let r = 0; r < e.length; r++) {
    let i = e[r], o = n.marks[i], s = o;
    if (o)
      t.push(o);
    else
      for (let a in n.marks) {
        let l = n.marks[a];
        (i == "_" || l.spec.group && l.spec.group.split(" ").indexOf(i) > -1) && t.push(s = l);
      }
    if (!s)
      throw new SyntaxError("Unknown mark type: '" + e[r] + "'");
  }
  return t;
}
function wh(n) {
  return n.tag != null;
}
function kh(n) {
  return n.style != null;
}
class Hr {
  /**
  Create a parser that targets the given schema, using the given
  parsing rules.
  */
  constructor(e, t) {
    this.schema = e, this.rules = t, this.tags = [], this.styles = [];
    let r = this.matchedStyles = [];
    t.forEach((i) => {
      if (wh(i))
        this.tags.push(i);
      else if (kh(i)) {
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
  parse(e, t = {}) {
    let r = new ka(this, t, !1);
    return r.addAll(e, Rt.none, t.from, t.to), r.finish();
  }
  /**
  Parses the content of the given DOM node, like
  [`parse`](https://prosemirror.net/docs/ref/#model.DOMParser.parse), and takes the same set of
  options. But unlike that method, which produces a whole node,
  this one returns a slice that is open at the sides, meaning that
  the schema constraints aren't applied to the start of nodes to
  the left of the input and the end of nodes at the end.
  */
  parseSlice(e, t = {}) {
    let r = new ka(this, t, !0);
    return r.addAll(e, Rt.none, t.from, t.to), Ne.maxOpen(r.finish());
  }
  /**
  @internal
  */
  matchTag(e, t, r) {
    for (let i = r ? this.tags.indexOf(r) + 1 : 0; i < this.tags.length; i++) {
      let o = this.tags[i];
      if (Nh(e, o.tag) && (o.namespace === void 0 || e.namespaceURI == o.namespace) && (!o.context || t.matchesContext(o.context))) {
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
  matchStyle(e, t, r, i) {
    for (let o = i ? this.styles.indexOf(i) + 1 : 0; o < this.styles.length; o++) {
      let s = this.styles[o], a = s.style;
      if (!(a.indexOf(e) != 0 || s.context && !r.matchesContext(s.context) || // Test that the style string either precisely matches the prop,
      // or has an '=' sign after the prop, followed by the given
      // value.
      a.length > e.length && (a.charCodeAt(e.length) != 61 || a.slice(e.length + 1) != t))) {
        if (s.getAttrs) {
          let l = s.getAttrs(t);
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
    let t = [];
    function r(i) {
      let o = i.priority == null ? 50 : i.priority, s = 0;
      for (; s < t.length; s++) {
        let a = t[s];
        if ((a.priority == null ? 50 : a.priority) < o)
          break;
      }
      t.splice(s, 0, i);
    }
    for (let i in e.marks) {
      let o = e.marks[i].spec.parseDOM;
      o && o.forEach((s) => {
        r(s = Sa(s)), s.mark || s.ignore || s.clearMark || (s.mark = i);
      });
    }
    for (let i in e.nodes) {
      let o = e.nodes[i].spec.parseDOM;
      o && o.forEach((s) => {
        r(s = Sa(s)), s.node || s.ignore || s.mark || (s.node = i);
      });
    }
    return t;
  }
  /**
  Construct a DOM parser using the parsing rules listed in a
  schema's [node specs](https://prosemirror.net/docs/ref/#model.NodeSpec.parseDOM), reordered by
  [priority](https://prosemirror.net/docs/ref/#model.GenericParseRule.priority).
  */
  static fromSchema(e) {
    return e.cached.domParser || (e.cached.domParser = new Hr(e, Hr.schemaRules(e)));
  }
}
const ac = {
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
}, Sh = {
  head: !0,
  noscript: !0,
  object: !0,
  script: !0,
  style: !0,
  title: !0
}, lc = { ol: !0, ul: !0 }, bi = 1, is = 2, hi = 4;
function wa(n, e, t) {
  return e != null ? (e ? bi : 0) | (e === "full" ? is : 0) : n && n.whitespace == "pre" ? bi | is : t & ~hi;
}
class qi {
  constructor(e, t, r, i, o, s) {
    this.type = e, this.attrs = t, this.marks = r, this.solid = i, this.options = s, this.content = [], this.activeMarks = Rt.none, this.match = o || (s & hi ? null : e.contentMatch);
  }
  findWrapping(e) {
    if (!this.match) {
      if (!this.type)
        return [];
      let t = this.type.contentMatch.fillBefore(ae.from(e));
      if (t)
        this.match = this.type.contentMatch.matchFragment(t);
      else {
        let r = this.type.contentMatch, i;
        return (i = r.findWrapping(e.type)) ? (this.match = r, i) : null;
      }
    }
    return this.match.findWrapping(e.type);
  }
  finish(e) {
    if (!(this.options & bi)) {
      let r = this.content[this.content.length - 1], i;
      if (r && r.isText && (i = /[ \t\r\n\u000c]+$/.exec(r.text))) {
        let o = r;
        r.text.length == i[0].length ? this.content.pop() : this.content[this.content.length - 1] = o.withText(o.text.slice(0, o.text.length - i[0].length));
      }
    }
    let t = ae.from(this.content);
    return !e && this.match && (t = t.append(this.match.fillBefore(ae.empty, !0))), this.type ? this.type.create(this.attrs, t, this.marks) : t;
  }
  inlineContext(e) {
    return this.type ? this.type.inlineContent : this.content.length ? this.content[0].isInline : e.parentNode && !ac.hasOwnProperty(e.parentNode.nodeName.toLowerCase());
  }
}
class ka {
  constructor(e, t, r) {
    this.parser = e, this.options = t, this.isOpen = r, this.open = 0, this.localPreserveWS = !1;
    let i = t.topNode, o, s = wa(null, t.preserveWhitespace, 0) | (r ? hi : 0);
    i ? o = new qi(i.type, i.attrs, Rt.none, !0, t.topMatch || i.type.contentMatch, s) : r ? o = new qi(null, null, Rt.none, !0, null, s) : o = new qi(e.schema.topNodeType, null, Rt.none, !0, null, s), this.nodes = [o], this.find = t.findPositions, this.needsBlock = !1;
  }
  get top() {
    return this.nodes[this.open];
  }
  // Add a DOM node to the content. Text is inserted as text node,
  // otherwise, the node is passed to `addElement` or, if it has a
  // `style` attribute, `addElementWithStyles`.
  addDOM(e, t) {
    e.nodeType == 3 ? this.addTextNode(e, t) : e.nodeType == 1 && this.addElement(e, t);
  }
  addTextNode(e, t) {
    let r = e.nodeValue, i = this.top, o = i.options & is ? "full" : this.localPreserveWS || (i.options & bi) > 0, { schema: s } = this.parser;
    if (o === "full" || i.inlineContext(e) || /[^ \t\r\n\u000c]/.test(r)) {
      if (o)
        if (o === "full")
          r = r.replace(/\r\n?/g, `
`);
        else if (s.linebreakReplacement && /[\r\n]/.test(r) && this.top.findWrapping(s.linebreakReplacement.create())) {
          let a = r.split(/\r?\n|\r/);
          for (let l = 0; l < a.length; l++)
            l && this.insertNode(s.linebreakReplacement.create(), t, !0), a[l] && this.insertNode(s.text(a[l]), t, !/\S/.test(a[l]));
          r = "";
        } else
          r = r.replace(/\r?\n|\r/g, " ");
      else if (r = r.replace(/[ \t\r\n\u000c]+/g, " "), /^[ \t\r\n\u000c]/.test(r) && this.open == this.nodes.length - 1) {
        let a = i.content[i.content.length - 1], l = e.previousSibling;
        (!a || l && l.nodeName == "BR" || a.isText && /[ \t\r\n\u000c]$/.test(a.text)) && (r = r.slice(1));
      }
      r && this.insertNode(s.text(r), t, !/\S/.test(r)), this.findInText(e);
    } else
      this.findInside(e);
  }
  // Try to find a handler for the given tag and use that to parse. If
  // none is found, the element's content nodes are added directly.
  addElement(e, t, r) {
    let i = this.localPreserveWS, o = this.top;
    (e.tagName == "PRE" || /pre/.test(e.style && e.style.whiteSpace)) && (this.localPreserveWS = !0);
    let s = e.nodeName.toLowerCase(), a;
    lc.hasOwnProperty(s) && this.parser.normalizeLists && Ch(e);
    let l = this.options.ruleFromNode && this.options.ruleFromNode(e) || (a = this.parser.matchTag(e, this, r));
    e: if (l ? l.ignore : Sh.hasOwnProperty(s))
      this.findInside(e), this.ignoreFallback(e, t);
    else if (!l || l.skip || l.closeParent) {
      l && l.closeParent ? this.open = Math.max(0, this.open - 1) : l && l.skip.nodeType && (e = l.skip);
      let c, u = this.needsBlock;
      if (ac.hasOwnProperty(s))
        o.content.length && o.content[0].isInline && this.open && (this.open--, o = this.top), c = !0, o.type || (this.needsBlock = !0);
      else if (!e.firstChild) {
        this.leafFallback(e, t);
        break e;
      }
      let d = l && l.skip ? t : this.readStyles(e, t);
      d && this.addAll(e, d), c && this.sync(o), this.needsBlock = u;
    } else {
      let c = this.readStyles(e, t);
      c && this.addElementByRule(e, l, c, l.consuming === !1 ? a : void 0);
    }
    this.localPreserveWS = i;
  }
  // Called for leaf DOM nodes that would otherwise be ignored
  leafFallback(e, t) {
    e.nodeName == "BR" && this.top.type && this.top.type.inlineContent && this.addTextNode(e.ownerDocument.createTextNode(`
`), t);
  }
  // Called for ignored nodes
  ignoreFallback(e, t) {
    e.nodeName == "BR" && (!this.top.type || !this.top.type.inlineContent) && this.findPlace(this.parser.schema.text("-"), t, !0);
  }
  // Run any style parser associated with the node's styles. Either
  // return an updated array of marks, or null to indicate some of the
  // styles had a rule with `ignore` set.
  readStyles(e, t) {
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
            if (l.clearMark ? t = t.filter((c) => !l.clearMark(c)) : t = t.concat(this.parser.schema.marks[l.mark].create(l.attrs)), l.consuming === !1)
              a = l;
            else
              break;
          }
      }
    return t;
  }
  // Look up a handler for the given node. If none are found, return
  // false. Otherwise, apply it, use its return value to drive the way
  // the node's content is wrapped, and return true.
  addElementByRule(e, t, r, i) {
    let o, s;
    if (t.node)
      if (s = this.parser.schema.nodes[t.node], s.isLeaf)
        this.insertNode(s.create(t.attrs), r, e.nodeName == "BR") || this.leafFallback(e, r);
      else {
        let l = this.enter(s, t.attrs || null, r, t.preserveWhitespace);
        l && (o = !0, r = l);
      }
    else {
      let l = this.parser.schema.marks[t.mark];
      r = r.concat(l.create(t.attrs));
    }
    let a = this.top;
    if (s && s.isLeaf)
      this.findInside(e);
    else if (i)
      this.addElement(e, r, i);
    else if (t.getContent)
      this.findInside(e), t.getContent(e, this.parser.schema).forEach((l) => this.insertNode(l, r, !1));
    else {
      let l = e;
      typeof t.contentElement == "string" ? l = e.querySelector(t.contentElement) : typeof t.contentElement == "function" ? l = t.contentElement(e) : t.contentElement && (l = t.contentElement), this.findAround(e, l, !0), this.addAll(l, r), this.findAround(e, l, !1);
    }
    o && this.sync(a) && this.open--;
  }
  // Add all child nodes between `startIndex` and `endIndex` (or the
  // whole node, if not given). If `sync` is passed, use it to
  // synchronize after every block element.
  addAll(e, t, r, i) {
    let o = r || 0;
    for (let s = r ? e.childNodes[r] : e.firstChild, a = i == null ? null : e.childNodes[i]; s != a; s = s.nextSibling, ++o)
      this.findAtPoint(e, o), this.addDOM(s, t);
    this.findAtPoint(e, o);
  }
  // Try to find a way to fit the given node type into the current
  // context. May add intermediate wrappers and/or leave non-solid
  // nodes that we're in.
  findPlace(e, t, r) {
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
      t = this.enterInner(i[s], null, t, !1);
    return t;
  }
  // Try to insert the given node, adjusting the context when needed.
  insertNode(e, t, r) {
    if (e.isInline && this.needsBlock && !this.top.type) {
      let o = this.textblockFromContext();
      o && (t = this.enterInner(o, null, t));
    }
    let i = this.findPlace(e, t, r);
    if (i) {
      this.closeExtra();
      let o = this.top;
      o.match && (o.match = o.match.matchType(e.type));
      let s = Rt.none;
      for (let a of i.concat(e.marks))
        (o.type ? o.type.allowsMarkType(a.type) : Ca(a.type, e.type)) && (s = a.addToSet(s));
      return o.content.push(e.mark(s)), !0;
    }
    return !1;
  }
  // Try to start a node of the given type, adjusting the context when
  // necessary.
  enter(e, t, r, i) {
    let o = this.findPlace(e.create(t), r, !1);
    return o && (o = this.enterInner(e, t, r, !0, i)), o;
  }
  // Open a node of the given type
  enterInner(e, t, r, i = !1, o) {
    this.closeExtra();
    let s = this.top;
    s.match = s.match && s.match.matchType(e);
    let a = wa(e, o, s.options);
    s.options & hi && s.content.length == 0 && (a |= hi);
    let l = Rt.none;
    return r = r.filter((c) => (s.type ? s.type.allowsMarkType(c.type) : Ca(c.type, e)) ? (l = c.addToSet(l), !1) : !0), this.nodes.push(new qi(e, t, l, i, null, a)), this.open++, r;
  }
  // Make sure all nodes above this.open are finished and added to
  // their parents
  closeExtra(e = !1) {
    let t = this.nodes.length - 1;
    if (t > this.open) {
      for (; t > this.open; t--)
        this.nodes[t - 1].content.push(this.nodes[t].finish(e));
      this.nodes.length = this.open + 1;
    }
  }
  finish() {
    return this.open = 0, this.closeExtra(this.isOpen), this.nodes[0].finish(!!(this.isOpen || this.options.topOpen));
  }
  sync(e) {
    for (let t = this.open; t >= 0; t--) {
      if (this.nodes[t] == e)
        return this.open = t, !0;
      this.localPreserveWS && (this.nodes[t].options |= bi);
    }
    return !1;
  }
  get currentPos() {
    this.closeExtra();
    let e = 0;
    for (let t = this.open; t >= 0; t--) {
      let r = this.nodes[t].content;
      for (let i = r.length - 1; i >= 0; i--)
        e += r[i].nodeSize;
      t && e++;
    }
    return e;
  }
  findAtPoint(e, t) {
    if (this.find)
      for (let r = 0; r < this.find.length; r++)
        this.find[r].node == e && this.find[r].offset == t && (this.find[r].pos = this.currentPos);
  }
  findInside(e) {
    if (this.find)
      for (let t = 0; t < this.find.length; t++)
        this.find[t].pos == null && e.nodeType == 1 && e.contains(this.find[t].node) && (this.find[t].pos = this.currentPos);
  }
  findAround(e, t, r) {
    if (e != t && this.find)
      for (let i = 0; i < this.find.length; i++)
        this.find[i].pos == null && e.nodeType == 1 && e.contains(this.find[i].node) && t.compareDocumentPosition(this.find[i].node) & (r ? 2 : 4) && (this.find[i].pos = this.currentPos);
  }
  findInText(e) {
    if (this.find)
      for (let t = 0; t < this.find.length; t++)
        this.find[t].node == e && (this.find[t].pos = this.currentPos - (e.nodeValue.length - this.find[t].offset));
  }
  // Determines whether the given context string matches this context.
  matchesContext(e) {
    if (e.indexOf("|") > -1)
      return e.split(/\s*\|\s*/).some(this.matchesContext, this);
    let t = e.split("/"), r = this.options.context, i = !this.isOpen && (!r || r.parent.type == this.nodes[0].type), o = -(r ? r.depth + 1 : 0) + (i ? 0 : 1), s = (a, l) => {
      for (; a >= 0; a--) {
        let c = t[a];
        if (c == "") {
          if (a == t.length - 1 || a == 0)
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
    return s(t.length - 1, this.open);
  }
  textblockFromContext() {
    let e = this.options.context;
    if (e)
      for (let t = e.depth; t >= 0; t--) {
        let r = e.node(t).contentMatchAt(e.indexAfter(t)).defaultType;
        if (r && r.isTextblock && r.defaultAttrs)
          return r;
      }
    for (let t in this.parser.schema.nodes) {
      let r = this.parser.schema.nodes[t];
      if (r.isTextblock && r.defaultAttrs)
        return r;
    }
  }
}
function Ch(n) {
  for (let e = n.firstChild, t = null; e; e = e.nextSibling) {
    let r = e.nodeType == 1 ? e.nodeName.toLowerCase() : null;
    r && lc.hasOwnProperty(r) && t ? (t.appendChild(e), e = t) : r == "li" ? t = e : r && (t = null);
  }
}
function Nh(n, e) {
  return (n.matches || n.msMatchesSelector || n.webkitMatchesSelector || n.mozMatchesSelector).call(n, e);
}
function Sa(n) {
  let e = {};
  for (let t in n)
    e[t] = n[t];
  return e;
}
function Ca(n, e) {
  let t = e.schema.nodes;
  for (let r in t) {
    let i = t[r];
    if (!i.allowsMarkType(n))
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
const cc = 65535, uc = Math.pow(2, 16);
function Eh(n, e) {
  return n + e * uc;
}
function Na(n) {
  return n & cc;
}
function Mh(n) {
  return (n - (n & cc)) / uc;
}
const dc = 1, fc = 2, eo = 4, hc = 8;
class ss {
  /**
  @internal
  */
  constructor(e, t, r) {
    this.pos = e, this.delInfo = t, this.recover = r;
  }
  /**
  Tells you whether the position was deleted, that is, whether the
  step removed the token on the side queried (via the `assoc`)
  argument from the document.
  */
  get deleted() {
    return (this.delInfo & hc) > 0;
  }
  /**
  Tells you whether the token before the mapped position was deleted.
  */
  get deletedBefore() {
    return (this.delInfo & (dc | eo)) > 0;
  }
  /**
  True when the token after the mapped position was deleted.
  */
  get deletedAfter() {
    return (this.delInfo & (fc | eo)) > 0;
  }
  /**
  Tells whether any of the steps mapped through deletes across the
  position (including both the token before and after the
  position).
  */
  get deletedAcross() {
    return (this.delInfo & eo) > 0;
  }
}
class fn {
  /**
  Create a position map. The modifications to the document are
  represented as an array of numbers, in which each group of three
  represents a modified chunk as `[start, oldSize, newSize]`.
  */
  constructor(e, t = !1) {
    if (this.ranges = e, this.inverted = t, !e.length && fn.empty)
      return fn.empty;
  }
  /**
  @internal
  */
  recover(e) {
    let t = 0, r = Na(e);
    if (!this.inverted)
      for (let i = 0; i < r; i++)
        t += this.ranges[i * 3 + 2] - this.ranges[i * 3 + 1];
    return this.ranges[r * 3] + t + Mh(e);
  }
  mapResult(e, t = 1) {
    return this._map(e, t, !1);
  }
  map(e, t = 1) {
    return this._map(e, t, !0);
  }
  /**
  @internal
  */
  _map(e, t, r) {
    let i = 0, o = this.inverted ? 2 : 1, s = this.inverted ? 1 : 2;
    for (let a = 0; a < this.ranges.length; a += 3) {
      let l = this.ranges[a] - (this.inverted ? i : 0);
      if (l > e)
        break;
      let c = this.ranges[a + o], u = this.ranges[a + s], d = l + c;
      if (e <= d) {
        let f = c ? e == l ? -1 : e == d ? 1 : t : t, h = l + i + (f < 0 ? 0 : u);
        if (r)
          return h;
        let m = e == (t < 0 ? l : d) ? null : Eh(a / 3, e - l), g = e == l ? fc : e == d ? dc : eo;
        return (t < 0 ? e != l : e != d) && (g |= hc), new ss(h, g, m);
      }
      i += u - c;
    }
    return r ? e + i : new ss(e + i, 0, null);
  }
  /**
  @internal
  */
  touches(e, t) {
    let r = 0, i = Na(t), o = this.inverted ? 2 : 1, s = this.inverted ? 1 : 2;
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
    let t = this.inverted ? 2 : 1, r = this.inverted ? 1 : 2;
    for (let i = 0, o = 0; i < this.ranges.length; i += 3) {
      let s = this.ranges[i], a = s - (this.inverted ? o : 0), l = s + (this.inverted ? 0 : o), c = this.ranges[i + t], u = this.ranges[i + r];
      e(a, a + c, l, l + u), o += u - c;
    }
  }
  /**
  Create an inverted version of this map. The result can be used to
  map positions in the post-step document to the pre-step document.
  */
  invert() {
    return new fn(this.ranges, !this.inverted);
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
    return e == 0 ? fn.empty : new fn(e < 0 ? [0, -e, 0] : [0, 0, e]);
  }
}
fn.empty = new fn([]);
class mo {
  /**
  Create a new mapping with the given position maps.
  */
  constructor(e, t, r = 0, i = e ? e.length : 0) {
    this.mirror = t, this.from = r, this.to = i, this._maps = e || [], this.ownData = !(e || t);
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
  slice(e = 0, t = this.maps.length) {
    return new mo(this._maps, this.mirror, e, t);
  }
  /**
  Add a step map to the end of this mapping. If `mirrors` is
  given, it should be the index of the step map that is the mirror
  image of this one.
  */
  appendMap(e, t) {
    this.ownData || (this._maps = this._maps.slice(), this.mirror = this.mirror && this.mirror.slice(), this.ownData = !0), this.to = this._maps.push(e), t != null && this.setMirror(this._maps.length - 1, t);
  }
  /**
  Add all the step maps in a given mapping to this one (preserving
  mirroring information).
  */
  appendMapping(e) {
    for (let t = 0, r = this._maps.length; t < e._maps.length; t++) {
      let i = e.getMirror(t);
      this.appendMap(e._maps[t], i != null && i < t ? r + i : void 0);
    }
  }
  /**
  Finds the offset of the step map that mirrors the map at the
  given offset, in this mapping (as per the second argument to
  `appendMap`).
  */
  getMirror(e) {
    if (this.mirror) {
      for (let t = 0; t < this.mirror.length; t++)
        if (this.mirror[t] == e)
          return this.mirror[t + (t % 2 ? -1 : 1)];
    }
  }
  /**
  @internal
  */
  setMirror(e, t) {
    this.mirror || (this.mirror = []), this.mirror.push(e, t);
  }
  /**
  Append the inverse of the given mapping to this one.
  */
  appendMappingInverted(e) {
    for (let t = e.maps.length - 1, r = this._maps.length + e._maps.length; t >= 0; t--) {
      let i = e.getMirror(t);
      this.appendMap(e._maps[t].invert(), i != null && i > t ? r - i - 1 : void 0);
    }
  }
  /**
  Create an inverted version of this mapping.
  */
  invert() {
    let e = new mo();
    return e.appendMappingInverted(this), e;
  }
  /**
  Map a position through this mapping.
  */
  map(e, t = 1) {
    if (this.mirror)
      return this._map(e, t, !0);
    for (let r = this.from; r < this.to; r++)
      e = this._maps[r].map(e, t);
    return e;
  }
  /**
  Map a position through this mapping, returning a mapping
  result.
  */
  mapResult(e, t = 1) {
    return this._map(e, t, !1);
  }
  /**
  @internal
  */
  _map(e, t, r) {
    let i = 0;
    for (let o = this.from; o < this.to; o++) {
      let s = this._maps[o], a = s.mapResult(e, t);
      if (a.recover != null) {
        let l = this.getMirror(o);
        if (l != null && l > o && l < this.to) {
          o = l, e = this._maps[l].recover(a.recover);
          continue;
        }
      }
      i |= a.delInfo, e = a.pos;
    }
    return r ? e : new ss(e, i, null);
  }
}
const Ho = /* @__PURE__ */ Object.create(null);
class tn {
  /**
  Get the step map that represents the changes made by this step,
  and which can be used to transform between positions in the old
  and the new document.
  */
  getMap() {
    return fn.empty;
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
  static fromJSON(e, t) {
    if (!t || !t.stepType)
      throw new RangeError("Invalid input for Step.fromJSON");
    let r = Ho[t.stepType];
    if (!r)
      throw new RangeError(`No step type ${t.stepType} defined`);
    return r.fromJSON(e, t);
  }
  /**
  To be able to serialize steps to JSON, each step needs a string
  ID to attach to its JSON representation. Use this method to
  register an ID for your step classes. Try to pick something
  that's unlikely to clash with steps from other modules.
  */
  static jsonID(e, t) {
    if (e in Ho)
      throw new RangeError("Duplicate use of step JSON ID " + e);
    return Ho[e] = t, t.prototype.jsonID = e, t;
  }
}
class Bt {
  /**
  @internal
  */
  constructor(e, t) {
    this.doc = e, this.failed = t;
  }
  /**
  Create a successful step result.
  */
  static ok(e) {
    return new Bt(e, null);
  }
  /**
  Create a failed step result.
  */
  static fail(e) {
    return new Bt(null, e);
  }
  /**
  Call [`Node.replace`](https://prosemirror.net/docs/ref/#model.Node.replace) with the given
  arguments. Create a successful result if it succeeds, and a
  failed one if it throws a `ReplaceError`.
  */
  static fromReplace(e, t, r, i) {
    try {
      return Bt.ok(e.replace(t, r, i));
    } catch (o) {
      if (o instanceof yi)
        return Bt.fail(o.message);
      throw o;
    }
  }
}
function Ps(n, e, t) {
  let r = [];
  for (let i = 0; i < n.childCount; i++) {
    let o = n.child(i);
    o.content.size && (o = o.copy(Ps(o.content, e, o))), o.isInline && (o = e(o, t, i)), r.push(o);
  }
  return ae.fromArray(r);
}
class Un extends tn {
  /**
  Create a mark step.
  */
  constructor(e, t, r) {
    super(), this.from = e, this.to = t, this.mark = r;
  }
  apply(e) {
    let t = e.slice(this.from, this.to), r = e.resolve(this.from), i = r.node(r.sharedDepth(this.to)), o = new Ne(Ps(t.content, (s, a) => !s.isAtom || !a.type.allowsMarkType(this.mark.type) ? s : s.mark(this.mark.addToSet(s.marks)), i), t.openStart, t.openEnd);
    return Bt.fromReplace(e, this.from, this.to, o);
  }
  invert() {
    return new Nn(this.from, this.to, this.mark);
  }
  map(e) {
    let t = e.mapResult(this.from, 1), r = e.mapResult(this.to, -1);
    return t.deleted && r.deleted || t.pos >= r.pos ? null : new Un(t.pos, r.pos, this.mark);
  }
  merge(e) {
    return e instanceof Un && e.mark.eq(this.mark) && this.from <= e.to && this.to >= e.from ? new Un(Math.min(this.from, e.from), Math.max(this.to, e.to), this.mark) : null;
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
  static fromJSON(e, t) {
    if (typeof t.from != "number" || typeof t.to != "number")
      throw new RangeError("Invalid input for AddMarkStep.fromJSON");
    return new Un(t.from, t.to, e.markFromJSON(t.mark));
  }
}
tn.jsonID("addMark", Un);
class Nn extends tn {
  /**
  Create a mark-removing step.
  */
  constructor(e, t, r) {
    super(), this.from = e, this.to = t, this.mark = r;
  }
  apply(e) {
    let t = e.slice(this.from, this.to), r = new Ne(Ps(t.content, (i) => i.mark(this.mark.removeFromSet(i.marks)), e), t.openStart, t.openEnd);
    return Bt.fromReplace(e, this.from, this.to, r);
  }
  invert() {
    return new Un(this.from, this.to, this.mark);
  }
  map(e) {
    let t = e.mapResult(this.from, 1), r = e.mapResult(this.to, -1);
    return t.deleted && r.deleted || t.pos >= r.pos ? null : new Nn(t.pos, r.pos, this.mark);
  }
  merge(e) {
    return e instanceof Nn && e.mark.eq(this.mark) && this.from <= e.to && this.to >= e.from ? new Nn(Math.min(this.from, e.from), Math.max(this.to, e.to), this.mark) : null;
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
  static fromJSON(e, t) {
    if (typeof t.from != "number" || typeof t.to != "number")
      throw new RangeError("Invalid input for RemoveMarkStep.fromJSON");
    return new Nn(t.from, t.to, e.markFromJSON(t.mark));
  }
}
tn.jsonID("removeMark", Nn);
class Gn extends tn {
  /**
  Create a node mark step.
  */
  constructor(e, t) {
    super(), this.pos = e, this.mark = t;
  }
  apply(e) {
    let t = e.nodeAt(this.pos);
    if (!t)
      return Bt.fail("No node at mark step's position");
    let r = t.type.create(t.attrs, null, this.mark.addToSet(t.marks));
    return Bt.fromReplace(e, this.pos, this.pos + 1, new Ne(ae.from(r), 0, t.isLeaf ? 0 : 1));
  }
  invert(e) {
    let t = e.nodeAt(this.pos);
    if (t) {
      let r = this.mark.addToSet(t.marks);
      if (r.length == t.marks.length) {
        for (let i = 0; i < t.marks.length; i++)
          if (!t.marks[i].isInSet(r))
            return new Gn(this.pos, t.marks[i]);
        return new Gn(this.pos, this.mark);
      }
    }
    return new yr(this.pos, this.mark);
  }
  map(e) {
    let t = e.mapResult(this.pos, 1);
    return t.deletedAfter ? null : new Gn(t.pos, this.mark);
  }
  toJSON() {
    return { stepType: "addNodeMark", pos: this.pos, mark: this.mark.toJSON() };
  }
  /**
  @internal
  */
  static fromJSON(e, t) {
    if (typeof t.pos != "number")
      throw new RangeError("Invalid input for AddNodeMarkStep.fromJSON");
    return new Gn(t.pos, e.markFromJSON(t.mark));
  }
}
tn.jsonID("addNodeMark", Gn);
class yr extends tn {
  /**
  Create a mark-removing step.
  */
  constructor(e, t) {
    super(), this.pos = e, this.mark = t;
  }
  apply(e) {
    let t = e.nodeAt(this.pos);
    if (!t)
      return Bt.fail("No node at mark step's position");
    let r = t.type.create(t.attrs, null, this.mark.removeFromSet(t.marks));
    return Bt.fromReplace(e, this.pos, this.pos + 1, new Ne(ae.from(r), 0, t.isLeaf ? 0 : 1));
  }
  invert(e) {
    let t = e.nodeAt(this.pos);
    return !t || !this.mark.isInSet(t.marks) ? this : new Gn(this.pos, this.mark);
  }
  map(e) {
    let t = e.mapResult(this.pos, 1);
    return t.deletedAfter ? null : new yr(t.pos, this.mark);
  }
  toJSON() {
    return { stepType: "removeNodeMark", pos: this.pos, mark: this.mark.toJSON() };
  }
  /**
  @internal
  */
  static fromJSON(e, t) {
    if (typeof t.pos != "number")
      throw new RangeError("Invalid input for RemoveNodeMarkStep.fromJSON");
    return new yr(t.pos, e.markFromJSON(t.mark));
  }
}
tn.jsonID("removeNodeMark", yr);
class Ft extends tn {
  /**
  The given `slice` should fit the 'gap' between `from` and
  `to`—the depths must line up, and the surrounding nodes must be
  able to be joined with the open sides of the slice. When
  `structure` is true, the step will fail if the content between
  from and to is not just a sequence of closing and then opening
  tokens (this is to guard against rebased replace steps
  overwriting something they weren't supposed to).
  */
  constructor(e, t, r, i = !1) {
    super(), this.from = e, this.to = t, this.slice = r, this.structure = i;
  }
  apply(e) {
    return this.structure && as(e, this.from, this.to) ? Bt.fail("Structure replace would overwrite content") : Bt.fromReplace(e, this.from, this.to, this.slice);
  }
  getMap() {
    return new fn([this.from, this.to - this.from, this.slice.size]);
  }
  invert(e) {
    return new Ft(this.from, this.from + this.slice.size, e.slice(this.from, this.to));
  }
  map(e) {
    let t = e.mapResult(this.to, -1), r = this.from == this.to && Ft.MAP_BIAS < 0 ? t : e.mapResult(this.from, 1);
    return r.deletedAcross && t.deletedAcross ? null : new Ft(r.pos, Math.max(r.pos, t.pos), this.slice, this.structure);
  }
  merge(e) {
    if (!(e instanceof Ft) || e.structure || this.structure)
      return null;
    if (this.from + this.slice.size == e.from && !this.slice.openEnd && !e.slice.openStart) {
      let t = this.slice.size + e.slice.size == 0 ? Ne.empty : new Ne(this.slice.content.append(e.slice.content), this.slice.openStart, e.slice.openEnd);
      return new Ft(this.from, this.to + (e.to - e.from), t, this.structure);
    } else if (e.to == this.from && !this.slice.openStart && !e.slice.openEnd) {
      let t = this.slice.size + e.slice.size == 0 ? Ne.empty : new Ne(e.slice.content.append(this.slice.content), e.slice.openStart, this.slice.openEnd);
      return new Ft(e.from, this.to, t, this.structure);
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
  static fromJSON(e, t) {
    if (typeof t.from != "number" || typeof t.to != "number")
      throw new RangeError("Invalid input for ReplaceStep.fromJSON");
    return new Ft(t.from, t.to, Ne.fromJSON(e, t.slice), !!t.structure);
  }
}
Ft.MAP_BIAS = 1;
tn.jsonID("replace", Ft);
class Wt extends tn {
  /**
  Create a replace-around step with the given range and gap.
  `insert` should be the point in the slice into which the content
  of the gap should be moved. `structure` has the same meaning as
  it has in the [`ReplaceStep`](https://prosemirror.net/docs/ref/#transform.ReplaceStep) class.
  */
  constructor(e, t, r, i, o, s, a = !1) {
    super(), this.from = e, this.to = t, this.gapFrom = r, this.gapTo = i, this.slice = o, this.insert = s, this.structure = a;
  }
  apply(e) {
    if (this.structure && (as(e, this.from, this.gapFrom) || as(e, this.gapTo, this.to)))
      return Bt.fail("Structure gap-replace would overwrite content");
    let t = e.slice(this.gapFrom, this.gapTo);
    if (t.openStart || t.openEnd)
      return Bt.fail("Gap is not a flat range");
    let r = this.slice.insertAt(this.insert, t.content);
    return r ? Bt.fromReplace(e, this.from, this.to, r) : Bt.fail("Content does not fit in gap");
  }
  getMap() {
    return new fn([
      this.from,
      this.gapFrom - this.from,
      this.insert,
      this.gapTo,
      this.to - this.gapTo,
      this.slice.size - this.insert
    ]);
  }
  invert(e) {
    let t = this.gapTo - this.gapFrom;
    return new Wt(this.from, this.from + this.slice.size + t, this.from + this.insert, this.from + this.insert + t, e.slice(this.from, this.to).removeBetween(this.gapFrom - this.from, this.gapTo - this.from), this.gapFrom - this.from, this.structure);
  }
  map(e) {
    let t = e.mapResult(this.from, 1), r = e.mapResult(this.to, -1), i = this.from == this.gapFrom ? t.pos : e.map(this.gapFrom, -1), o = this.to == this.gapTo ? r.pos : e.map(this.gapTo, 1);
    return t.deletedAcross && r.deletedAcross || i < t.pos || o > r.pos ? null : new Wt(t.pos, r.pos, i, o, this.slice, this.insert, this.structure);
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
  static fromJSON(e, t) {
    if (typeof t.from != "number" || typeof t.to != "number" || typeof t.gapFrom != "number" || typeof t.gapTo != "number" || typeof t.insert != "number")
      throw new RangeError("Invalid input for ReplaceAroundStep.fromJSON");
    return new Wt(t.from, t.to, t.gapFrom, t.gapTo, Ne.fromJSON(e, t.slice), t.insert, !!t.structure);
  }
}
tn.jsonID("replaceAround", Wt);
function as(n, e, t) {
  let r = n.resolve(e), i = t - e, o = r.depth;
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
function Th(n, e, t, r) {
  let i = [], o = [], s, a;
  n.doc.nodesBetween(e, t, (l, c, u) => {
    if (!l.isInline)
      return;
    let d = l.marks;
    if (!r.isInSet(d) && u.type.allowsMarkType(r.type)) {
      let f = Math.max(c, e), h = Math.min(c + l.nodeSize, t), m = r.addToSet(d);
      for (let g = 0; g < d.length; g++)
        d[g].isInSet(m) || (s && s.to == f && s.mark.eq(d[g]) ? s.to = h : i.push(s = new Nn(f, h, d[g])));
      a && a.to == f ? a.to = h : o.push(a = new Un(f, h, r));
    }
  }), i.forEach((l) => n.step(l)), o.forEach((l) => n.step(l));
}
function Rh(n, e, t, r) {
  let i = [], o = 0;
  n.doc.nodesBetween(e, t, (s, a) => {
    if (!s.isInline)
      return;
    o++;
    let l = null;
    if (r instanceof Ro) {
      let c = s.marks, u;
      for (; u = r.isInSet(c); )
        (l || (l = [])).push(u), c = u.removeFromSet(c);
    } else r ? r.isInSet(s.marks) && (l = [r]) : l = s.marks;
    if (l && l.length) {
      let c = Math.min(a + s.nodeSize, t);
      for (let u = 0; u < l.length; u++) {
        let d = l[u], f;
        for (let h = 0; h < i.length; h++) {
          let m = i[h];
          m.step == o - 1 && d.eq(i[h].style) && (f = m);
        }
        f ? (f.to = c, f.step = o) : i.push({ style: d, from: Math.max(a, e), to: c, step: o });
      }
    }
  }), i.forEach((s) => n.step(new Nn(s.from, s.to, s.style)));
}
function zs(n, e, t, r = t.contentMatch, i = !0) {
  let o = n.doc.nodeAt(e), s = [], a = e + 1;
  for (let l = 0; l < o.childCount; l++) {
    let c = o.child(l), u = a + c.nodeSize, d = r.matchType(c.type);
    if (!d)
      s.push(new Ft(a, u, Ne.empty));
    else {
      r = d;
      for (let f = 0; f < c.marks.length; f++)
        t.allowsMarkType(c.marks[f].type) || n.step(new Nn(a, u, c.marks[f]));
      if (i && c.isText && t.whitespace != "pre") {
        let f, h = /\r?\n|\r/g, m;
        for (; f = h.exec(c.text); )
          m || (m = new Ne(ae.from(t.schema.text(" ", t.allowedMarks(c.marks))), 0, 0)), s.push(new Ft(a + f.index, a + f.index + f[0].length, m));
      }
    }
    a = u;
  }
  if (!r.validEnd) {
    let l = r.fillBefore(ae.empty, !0);
    n.replace(a, a, new Ne(l, 0, 0));
  }
  for (let l = s.length - 1; l >= 0; l--)
    n.step(s[l]);
}
function Ih(n, e, t) {
  return (e == 0 || n.canReplace(e, n.childCount)) && (t == n.childCount || n.canReplace(0, t));
}
function ni(n) {
  let t = n.parent.content.cutByIndex(n.startIndex, n.endIndex);
  for (let r = n.depth, i = 0, o = 0; ; --r) {
    let s = n.$from.node(r), a = n.$from.index(r) + i, l = n.$to.indexAfter(r) - o;
    if (r < n.depth && s.canReplace(a, l, t))
      return r;
    if (r == 0 || s.type.spec.isolating || !Ih(s, a, l))
      break;
    a && (i = 1), l < s.childCount && (o = 1);
  }
  return null;
}
function Ah(n, e, t) {
  let { $from: r, $to: i, depth: o } = e, s = r.before(o + 1), a = i.after(o + 1), l = s, c = a, u = ae.empty, d = 0;
  for (let m = o, g = !1; m > t; m--)
    g || r.index(m) > 0 ? (g = !0, u = ae.from(r.node(m).copy(u)), d++) : l--;
  let f = ae.empty, h = 0;
  for (let m = o, g = !1; m > t; m--)
    g || i.after(m + 1) < i.end(m) ? (g = !0, f = ae.from(i.node(m).copy(f)), h++) : c++;
  n.step(new Wt(l, c, s, a, new Ne(u.append(f), d, h), u.size - d, !0));
}
function pc(n, e, t = null, r = n) {
  let i = $h(n, e), o = i && Dh(r, e);
  return o ? i.map(Ea).concat({ type: e, attrs: t }).concat(o.map(Ea)) : null;
}
function Ea(n) {
  return { type: n, attrs: null };
}
function $h(n, e) {
  let { parent: t, startIndex: r, endIndex: i } = n, o = t.contentMatchAt(r).findWrapping(e);
  if (!o)
    return null;
  let s = o.length ? o[0] : e;
  return t.canReplaceWith(r, i, s) ? o : null;
}
function Dh(n, e) {
  let { parent: t, startIndex: r, endIndex: i } = n, o = t.child(r), s = e.contentMatch.findWrapping(o.type);
  if (!s)
    return null;
  let l = (s.length ? s[s.length - 1] : e).contentMatch;
  for (let c = r; l && c < i; c++)
    l = l.matchType(t.child(c).type);
  return !l || !l.validEnd ? null : s;
}
function Lh(n, e, t) {
  let r = ae.empty;
  for (let s = t.length - 1; s >= 0; s--) {
    if (r.size) {
      let a = t[s].type.contentMatch.matchFragment(r);
      if (!a || !a.validEnd)
        throw new RangeError("Wrapper type given to Transform.wrap does not form valid content of its parent wrapper");
    }
    r = ae.from(t[s].type.create(t[s].attrs, r));
  }
  let i = e.start, o = e.end;
  n.step(new Wt(i, o, i, o, new Ne(r, 0, 0), t.length, !0));
}
function Ph(n, e, t, r, i) {
  if (!r.isTextblock)
    throw new RangeError("Type given to setBlockType should be a textblock");
  let o = n.steps.length;
  n.doc.nodesBetween(e, t, (s, a) => {
    let l = typeof i == "function" ? i(s) : i;
    if (s.isTextblock && !s.hasMarkup(r, l) && zh(n.doc, n.mapping.slice(o).map(a), r)) {
      let c = null;
      if (r.schema.linebreakReplacement) {
        let h = r.whitespace == "pre", m = !!r.contentMatch.matchType(r.schema.linebreakReplacement);
        h && !m ? c = !1 : !h && m && (c = !0);
      }
      c === !1 && gc(n, s, a, o), zs(n, n.mapping.slice(o).map(a, 1), r, void 0, c === null);
      let u = n.mapping.slice(o), d = u.map(a, 1), f = u.map(a + s.nodeSize, 1);
      return n.step(new Wt(d, f, d + 1, f - 1, new Ne(ae.from(r.create(l, null, s.marks)), 0, 0), 1, !0)), c === !0 && mc(n, s, a, o), !1;
    }
  });
}
function mc(n, e, t, r) {
  e.forEach((i, o) => {
    if (i.isText) {
      let s, a = /\r?\n|\r/g;
      for (; s = a.exec(i.text); ) {
        let l = n.mapping.slice(r).map(t + 1 + o + s.index);
        n.replaceWith(l, l + 1, e.type.schema.linebreakReplacement.create());
      }
    }
  });
}
function gc(n, e, t, r) {
  e.forEach((i, o) => {
    if (i.type == i.type.schema.linebreakReplacement) {
      let s = n.mapping.slice(r).map(t + 1 + o);
      n.replaceWith(s, s + 1, e.type.schema.text(`
`));
    }
  });
}
function zh(n, e, t) {
  let r = n.resolve(e), i = r.index();
  return r.parent.canReplaceWith(i, i + 1, t);
}
function Oh(n, e, t, r, i) {
  let o = n.doc.nodeAt(e);
  if (!o)
    throw new RangeError("No node at given position");
  t || (t = o.type);
  let s = t.create(r, null, i || o.marks);
  if (o.isLeaf)
    return n.replaceWith(e, e + o.nodeSize, s);
  if (!t.validContent(o.content))
    throw new RangeError("Invalid content for node type " + t.name);
  n.step(new Wt(e, e + o.nodeSize, e + 1, e + o.nodeSize - 1, new Ne(ae.from(s), 0, 0), 1, !0));
}
function Bn(n, e, t = 1, r) {
  let i = n.resolve(e), o = i.depth - t, s = r && r[r.length - 1] || i.parent;
  if (o < 0 || i.parent.type.spec.isolating || !i.parent.canReplace(i.index(), i.parent.childCount) || !s.type.validContent(i.parent.content.cutByIndex(i.index(), i.parent.childCount)))
    return !1;
  for (let c = i.depth - 1, u = t - 2; c > o; c--, u--) {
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
function Fh(n, e, t = 1, r) {
  let i = n.doc.resolve(e), o = ae.empty, s = ae.empty;
  for (let a = i.depth, l = i.depth - t, c = t - 1; a > l; a--, c--) {
    o = ae.from(i.node(a).copy(o));
    let u = r && r[c];
    s = ae.from(u ? u.type.create(u.attrs, s) : i.node(a).copy(s));
  }
  n.step(new Ft(e, e, new Ne(o.append(s), t, t), !0));
}
function xr(n, e) {
  let t = n.resolve(e), r = t.index();
  return yc(t.nodeBefore, t.nodeAfter) && t.parent.canReplace(r, r + 1);
}
function Bh(n, e) {
  e.content.size || n.type.compatibleContent(e.type);
  let t = n.contentMatchAt(n.childCount), { linebreakReplacement: r } = n.type.schema;
  for (let i = 0; i < e.childCount; i++) {
    let o = e.child(i), s = o.type == r ? n.type.schema.nodes.text : o.type;
    if (t = t.matchType(s), !t || !n.type.allowsMarks(o.marks))
      return !1;
  }
  return t.validEnd;
}
function yc(n, e) {
  return !!(n && e && !n.isLeaf && Bh(n, e));
}
function Io(n, e, t = -1) {
  let r = n.resolve(e);
  for (let i = r.depth; ; i--) {
    let o, s, a = r.index(i);
    if (i == r.depth ? (o = r.nodeBefore, s = r.nodeAfter) : t > 0 ? (o = r.node(i + 1), a++, s = r.node(i).maybeChild(a)) : (o = r.node(i).maybeChild(a - 1), s = r.node(i + 1)), o && !o.isTextblock && yc(o, s) && r.node(i).canReplace(a, a + 1))
      return e;
    if (i == 0)
      break;
    e = t < 0 ? r.before(i) : r.after(i);
  }
}
function Kh(n, e, t) {
  let r = null, { linebreakReplacement: i } = n.doc.type.schema, o = n.doc.resolve(e - t), s = o.node().type;
  if (i && s.inlineContent) {
    let u = s.whitespace == "pre", d = !!s.contentMatch.matchType(i);
    u && !d ? r = !1 : !u && d && (r = !0);
  }
  let a = n.steps.length;
  if (r === !1) {
    let u = n.doc.resolve(e + t);
    gc(n, u.node(), u.before(), a);
  }
  s.inlineContent && zs(n, e + t - 1, s, o.node().contentMatchAt(o.index()), r == null);
  let l = n.mapping.slice(a), c = l.map(e - t);
  if (n.step(new Ft(c, l.map(e + t, -1), Ne.empty, !0)), r === !0) {
    let u = n.doc.resolve(c);
    mc(n, u.node(), u.before(), n.steps.length);
  }
  return n;
}
function Hh(n, e, t) {
  let r = n.resolve(e);
  if (r.parent.canReplaceWith(r.index(), r.index(), t))
    return e;
  if (r.parentOffset == 0)
    for (let i = r.depth - 1; i >= 0; i--) {
      let o = r.index(i);
      if (r.node(i).canReplaceWith(o, o, t))
        return r.before(i + 1);
      if (o > 0)
        return null;
    }
  if (r.parentOffset == r.parent.content.size)
    for (let i = r.depth - 1; i >= 0; i--) {
      let o = r.indexAfter(i);
      if (r.node(i).canReplaceWith(o, o, t))
        return r.after(i + 1);
      if (o < r.node(i).childCount)
        return null;
    }
  return null;
}
function Ao(n, e, t = e, r = Ne.empty) {
  if (e == t && !r.size)
    return null;
  let i = n.resolve(e), o = n.resolve(t);
  return vc(i, o, r) ? new Ft(e, t, r) : new _h(i, o, r).fit();
}
function vc(n, e, t) {
  return !t.openStart && !t.openEnd && n.start() == e.start() && n.parent.canReplace(n.index(), e.index(), t.content);
}
class _h {
  constructor(e, t, r) {
    this.$from = e, this.$to = t, this.unplaced = r, this.frontier = [], this.placed = ae.empty;
    for (let i = 0; i <= e.depth; i++) {
      let o = e.node(i);
      this.frontier.push({
        type: o.type,
        match: o.contentMatchAt(e.indexAfter(i))
      });
    }
    for (let i = e.depth; i > 0; i--)
      this.placed = ae.from(e.node(i).copy(this.placed));
  }
  get depth() {
    return this.frontier.length - 1;
  }
  fit() {
    for (; this.unplaced.size; ) {
      let c = this.findFittable();
      c ? this.placeNodes(c) : this.openMore() || this.dropNode();
    }
    let e = this.mustMoveInline(), t = this.placed.size - this.depth - this.$from.depth, r = this.$from, i = this.close(e < 0 ? this.$to : r.doc.resolve(e));
    if (!i)
      return null;
    let o = this.placed, s = r.depth, a = i.depth;
    for (; s && a && o.childCount == 1; )
      o = o.firstChild.content, s--, a--;
    let l = new Ne(o, s, a);
    return e > -1 ? new Wt(r.pos, e, this.$to.pos, this.$to.end(), l, t) : l.size || r.pos != this.$to.pos ? new Ft(r.pos, i.pos, l) : null;
  }
  // Find a position on the start spine of `this.unplaced` that has
  // content that can be moved somewhere on the frontier. Returns two
  // depths, one for the slice and one for the frontier.
  findFittable() {
    let e = this.unplaced.openStart;
    for (let t = this.unplaced.content, r = 0, i = this.unplaced.openEnd; r < e; r++) {
      let o = t.firstChild;
      if (t.childCount > 1 && (i = 0), o.type.spec.isolating && i <= r) {
        e = r;
        break;
      }
      t = o.content;
    }
    for (let t = 1; t <= 2; t++)
      for (let r = t == 1 ? e : this.unplaced.openStart; r >= 0; r--) {
        let i, o = null;
        r ? (o = _o(this.unplaced.content, r - 1).firstChild, i = o.content) : i = this.unplaced.content;
        let s = i.firstChild;
        for (let a = this.depth; a >= 0; a--) {
          let { type: l, match: c } = this.frontier[a], u, d = null;
          if (t == 1 && (s ? c.matchType(s.type) || (d = c.fillBefore(ae.from(s), !1)) : o && l.compatibleContent(o.type)))
            return { sliceDepth: r, frontierDepth: a, parent: o, inject: d };
          if (t == 2 && s && (u = c.findWrapping(s.type)))
            return { sliceDepth: r, frontierDepth: a, parent: o, wrap: u };
          if (o && c.matchType(o.type))
            break;
        }
      }
  }
  openMore() {
    let { content: e, openStart: t, openEnd: r } = this.unplaced, i = _o(e, t);
    return !i.childCount || i.firstChild.isLeaf ? !1 : (this.unplaced = new Ne(e, t + 1, Math.max(r, i.size + t >= e.size - r ? t + 1 : 0)), !0);
  }
  dropNode() {
    let { content: e, openStart: t, openEnd: r } = this.unplaced, i = _o(e, t);
    if (i.childCount <= 1 && t > 0) {
      let o = e.size - t <= t + i.size;
      this.unplaced = new Ne(ci(e, t - 1, 1), t - 1, o ? t - 1 : r);
    } else
      this.unplaced = new Ne(ci(e, t, 1), t, r);
  }
  // Move content from the unplaced slice at `sliceDepth` to the
  // frontier node at `frontierDepth`. Close that frontier node when
  // applicable.
  placeNodes({ sliceDepth: e, frontierDepth: t, parent: r, inject: i, wrap: o }) {
    for (; this.depth > t; )
      this.closeFrontierNode();
    if (o)
      for (let g = 0; g < o.length; g++)
        this.openFrontierNode(o[g]);
    let s = this.unplaced, a = r ? r.content : s.content, l = s.openStart - e, c = 0, u = [], { match: d, type: f } = this.frontier[t];
    if (i) {
      for (let g = 0; g < i.childCount; g++)
        u.push(i.child(g));
      d = d.matchFragment(i);
    }
    let h = a.size + e - (s.content.size - s.openEnd);
    for (; c < a.childCount; ) {
      let g = a.child(c), v = d.matchType(g.type);
      if (!v)
        break;
      c++, (c > 1 || l == 0 || g.content.size) && (d = v, u.push(bc(g.mark(f.allowedMarks(g.marks)), c == 1 ? l : 0, c == a.childCount ? h : -1)));
    }
    let m = c == a.childCount;
    m || (h = -1), this.placed = ui(this.placed, t, ae.from(u)), this.frontier[t].match = d, m && h < 0 && r && r.type == this.frontier[this.depth].type && this.frontier.length > 1 && this.closeFrontierNode();
    for (let g = 0, v = a; g < h; g++) {
      let y = v.lastChild;
      this.frontier.push({ type: y.type, match: y.contentMatchAt(y.childCount) }), v = y.content;
    }
    this.unplaced = m ? e == 0 ? Ne.empty : new Ne(ci(s.content, e - 1, 1), e - 1, h < 0 ? s.openEnd : e - 1) : new Ne(ci(s.content, e, c), s.openStart, s.openEnd);
  }
  mustMoveInline() {
    if (!this.$to.parent.isTextblock)
      return -1;
    let e = this.frontier[this.depth], t;
    if (!e.type.isTextblock || !jo(this.$to, this.$to.depth, e.type, e.match, !1) || this.$to.depth == this.depth && (t = this.findCloseLevel(this.$to)) && t.depth == this.depth)
      return -1;
    let { depth: r } = this.$to, i = this.$to.after(r);
    for (; r > 1 && i == this.$to.end(--r); )
      ++i;
    return i;
  }
  findCloseLevel(e) {
    e: for (let t = Math.min(this.depth, e.depth); t >= 0; t--) {
      let { match: r, type: i } = this.frontier[t], o = t < e.depth && e.end(t + 1) == e.pos + (e.depth - (t + 1)), s = jo(e, t, i, r, o);
      if (s) {
        for (let a = t - 1; a >= 0; a--) {
          let { match: l, type: c } = this.frontier[a], u = jo(e, a, c, l, !0);
          if (!u || u.childCount)
            continue e;
        }
        return { depth: t, fit: s, move: o ? e.doc.resolve(e.after(t + 1)) : e };
      }
    }
  }
  close(e) {
    let t = this.findCloseLevel(e);
    if (!t)
      return null;
    for (; this.depth > t.depth; )
      this.closeFrontierNode();
    t.fit.childCount && (this.placed = ui(this.placed, t.depth, t.fit)), e = t.move;
    for (let r = t.depth + 1; r <= e.depth; r++) {
      let i = e.node(r), o = i.type.contentMatch.fillBefore(i.content, !0, e.index(r));
      this.openFrontierNode(i.type, i.attrs, o);
    }
    return e;
  }
  openFrontierNode(e, t = null, r) {
    let i = this.frontier[this.depth];
    i.match = i.match.matchType(e), this.placed = ui(this.placed, this.depth, ae.from(e.create(t, r))), this.frontier.push({ type: e, match: e.contentMatch });
  }
  closeFrontierNode() {
    let t = this.frontier.pop().match.fillBefore(ae.empty, !0);
    t.childCount && (this.placed = ui(this.placed, this.frontier.length, t));
  }
}
function ci(n, e, t) {
  return e == 0 ? n.cutByIndex(t, n.childCount) : n.replaceChild(0, n.firstChild.copy(ci(n.firstChild.content, e - 1, t)));
}
function ui(n, e, t) {
  return e == 0 ? n.append(t) : n.replaceChild(n.childCount - 1, n.lastChild.copy(ui(n.lastChild.content, e - 1, t)));
}
function _o(n, e) {
  for (let t = 0; t < e; t++)
    n = n.firstChild.content;
  return n;
}
function bc(n, e, t) {
  if (e <= 0)
    return n;
  let r = n.content;
  return e > 1 && (r = r.replaceChild(0, bc(r.firstChild, e - 1, r.childCount == 1 ? t - 1 : 0))), e > 0 && (r = n.type.contentMatch.fillBefore(r).append(r), t <= 0 && (r = r.append(n.type.contentMatch.matchFragment(r).fillBefore(ae.empty, !0)))), n.copy(r);
}
function jo(n, e, t, r, i) {
  let o = n.node(e), s = i ? n.indexAfter(e) : n.index(e);
  if (s == o.childCount && !t.compatibleContent(o.type))
    return null;
  let a = r.fillBefore(o.content, !0, s);
  return a && !jh(t, o.content, s) ? a : null;
}
function jh(n, e, t) {
  for (let r = t; r < e.childCount; r++)
    if (!n.allowsMarks(e.child(r).marks))
      return !0;
  return !1;
}
function Wh(n) {
  return n.spec.defining || n.spec.definingForContent;
}
function qh(n, e, t, r) {
  if (!r.size)
    return n.deleteRange(e, t);
  let i = n.doc.resolve(e), o = n.doc.resolve(t);
  if (vc(i, o, r))
    return n.step(new Ft(e, t, r));
  let s = wc(i, o);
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
    let h = c[f], m = Wh(h.type);
    if (m && !h.sameMarkup(i.node(Math.abs(a) - 1)))
      u = f;
    else if (m || !h.type.isTextblock)
      break;
  }
  for (let f = r.openStart; f >= 0; f--) {
    let h = (f + u + 1) % (r.openStart + 1), m = c[h];
    if (m)
      for (let g = 0; g < s.length; g++) {
        let v = s[(g + l) % s.length], y = !0;
        v < 0 && (y = !1, v = -v);
        let x = i.node(v - 1), S = i.index(v - 1);
        if (x.canReplaceWith(S, S, m.type, m.marks))
          return n.replace(i.before(v), y ? o.after(v) : t, new Ne(xc(r.content, 0, r.openStart, h), h, r.openEnd));
      }
  }
  let d = n.steps.length;
  for (let f = s.length - 1; f >= 0 && (n.replace(e, t, r), !(n.steps.length > d)); f--) {
    let h = s[f];
    h < 0 || (e = i.before(h), t = o.after(h));
  }
}
function xc(n, e, t, r, i) {
  if (e < t) {
    let o = n.firstChild;
    n = n.replaceChild(0, o.copy(xc(o.content, e + 1, t, r, o)));
  }
  if (e > r) {
    let o = i.contentMatchAt(0), s = o.fillBefore(n).append(n);
    n = s.append(o.matchFragment(s).fillBefore(ae.empty, !0));
  }
  return n;
}
function Vh(n, e, t, r) {
  if (!r.isInline && e == t && n.doc.resolve(e).parent.content.size) {
    let i = Hh(n.doc, e, r.type);
    i != null && (e = t = i);
  }
  n.replaceRange(e, t, new Ne(ae.from(r), 0, 0));
}
function Yh(n, e, t) {
  let r = n.doc.resolve(e), i = n.doc.resolve(t);
  if (r.parent.isTextblock && i.parent.isTextblock && r.start() != i.start() && r.parentOffset == 0 && i.parentOffset == 0) {
    let s = r.sharedDepth(t), a = !1;
    for (let l = r.depth; l > s; l--)
      r.node(l).type.spec.isolating && (a = !0);
    for (let l = i.depth; l > s; l--)
      i.node(l).type.spec.isolating && (a = !0);
    if (!a) {
      for (let l = r.depth; l > 0 && e == r.start(l); l--)
        e = r.before(l);
      for (let l = i.depth; l > 0 && t == i.start(l); l--)
        t = i.before(l);
      r = n.doc.resolve(e), i = n.doc.resolve(t);
    }
  }
  let o = wc(r, i);
  for (let s = 0; s < o.length; s++) {
    let a = o[s], l = s == o.length - 1;
    if (l && a == 0 || r.node(a).type.contentMatch.validEnd)
      return n.delete(r.start(a), i.end(a));
    if (a > 0 && (l || r.node(a - 1).canReplace(r.index(a - 1), i.indexAfter(a - 1))))
      return n.delete(r.before(a), i.after(a));
  }
  for (let s = 1; s <= r.depth && s <= i.depth; s++)
    if (e - r.start(s) == r.depth - s && t > r.end(s) && i.end(s) - t != i.depth - s && r.start(s - 1) == i.start(s - 1) && r.node(s - 1).canReplace(r.index(s - 1), i.index(s - 1)))
      return n.delete(r.before(s), t);
  n.delete(e, t);
}
function wc(n, e) {
  let t = [], r = Math.min(n.depth, e.depth);
  for (let i = r; i >= 0; i--) {
    let o = n.start(i);
    if (o < n.pos - (n.depth - i) || e.end(i) > e.pos + (e.depth - i) || n.node(i).type.spec.isolating || e.node(i).type.spec.isolating)
      break;
    (o == e.start(i) || i == n.depth && i == e.depth && n.parent.inlineContent && e.parent.inlineContent && i && e.start(i - 1) == o - 1) && t.push(i);
  }
  return t;
}
class _r extends tn {
  /**
  Construct an attribute step.
  */
  constructor(e, t, r) {
    super(), this.pos = e, this.attr = t, this.value = r;
  }
  apply(e) {
    let t = e.nodeAt(this.pos);
    if (!t)
      return Bt.fail("No node at attribute step's position");
    let r = /* @__PURE__ */ Object.create(null);
    for (let o in t.attrs)
      r[o] = t.attrs[o];
    r[this.attr] = this.value;
    let i = t.type.create(r, null, t.marks);
    return Bt.fromReplace(e, this.pos, this.pos + 1, new Ne(ae.from(i), 0, t.isLeaf ? 0 : 1));
  }
  getMap() {
    return fn.empty;
  }
  invert(e) {
    return new _r(this.pos, this.attr, e.nodeAt(this.pos).attrs[this.attr]);
  }
  map(e) {
    let t = e.mapResult(this.pos, 1);
    return t.deletedAfter ? null : new _r(t.pos, this.attr, this.value);
  }
  toJSON() {
    return { stepType: "attr", pos: this.pos, attr: this.attr, value: this.value };
  }
  static fromJSON(e, t) {
    if (typeof t.pos != "number" || typeof t.attr != "string")
      throw new RangeError("Invalid input for AttrStep.fromJSON");
    return new _r(t.pos, t.attr, t.value);
  }
}
tn.jsonID("attr", _r);
class xi extends tn {
  /**
  Construct an attribute step.
  */
  constructor(e, t) {
    super(), this.attr = e, this.value = t;
  }
  apply(e) {
    let t = /* @__PURE__ */ Object.create(null);
    for (let i in e.attrs)
      t[i] = e.attrs[i];
    t[this.attr] = this.value;
    let r = e.type.create(t, e.content, e.marks);
    return Bt.ok(r);
  }
  getMap() {
    return fn.empty;
  }
  invert(e) {
    return new xi(this.attr, e.attrs[this.attr]);
  }
  map(e) {
    return this;
  }
  toJSON() {
    return { stepType: "docAttr", attr: this.attr, value: this.value };
  }
  static fromJSON(e, t) {
    if (typeof t.attr != "string")
      throw new RangeError("Invalid input for DocAttrStep.fromJSON");
    return new xi(t.attr, t.value);
  }
}
tn.jsonID("docAttr", xi);
let Ur = class extends Error {
};
Ur = function n(e) {
  let t = Error.call(this, e);
  return t.__proto__ = n.prototype, t;
};
Ur.prototype = Object.create(Error.prototype);
Ur.prototype.constructor = Ur;
Ur.prototype.name = "TransformError";
class Uh {
  /**
  Create a transform that starts with the given document.
  */
  constructor(e) {
    this.doc = e, this.steps = [], this.docs = [], this.mapping = new mo();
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
    let t = this.maybeStep(e);
    if (t.failed)
      throw new Ur(t.failed);
    return this;
  }
  /**
  Try to apply a step in this transformation, ignoring it if it
  fails. Returns the step result.
  */
  maybeStep(e) {
    let t = e.apply(this.doc);
    return t.failed || this.addStep(e, t.doc), t;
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
    let e = 1e9, t = -1e9;
    for (let r = 0; r < this.mapping.maps.length; r++) {
      let i = this.mapping.maps[r];
      r && (e = i.map(e, 1), t = i.map(t, -1)), i.forEach((o, s, a, l) => {
        e = Math.min(e, a), t = Math.max(t, l);
      });
    }
    return e == 1e9 ? null : { from: e, to: t };
  }
  /**
  @internal
  */
  addStep(e, t) {
    this.docs.push(this.doc), this.steps.push(e), this.mapping.appendMap(e.getMap()), this.doc = t;
  }
  /**
  Replace the part of the document between `from` and `to` with the
  given `slice`.
  */
  replace(e, t = e, r = Ne.empty) {
    let i = Ao(this.doc, e, t, r);
    return i && this.step(i), this;
  }
  /**
  Replace the given range with the given content, which may be a
  fragment, node, or array of nodes.
  */
  replaceWith(e, t, r) {
    return this.replace(e, t, new Ne(ae.from(r), 0, 0));
  }
  /**
  Delete the content between the given positions.
  */
  delete(e, t) {
    return this.replace(e, t, Ne.empty);
  }
  /**
  Insert the given content at the given position.
  */
  insert(e, t) {
    return this.replaceWith(e, e, t);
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
  replaceRange(e, t, r) {
    return qh(this, e, t, r), this;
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
  replaceRangeWith(e, t, r) {
    return Vh(this, e, t, r), this;
  }
  /**
  Delete the given range, expanding it to cover fully covered
  parent nodes until a valid replace is found.
  */
  deleteRange(e, t) {
    return Yh(this, e, t), this;
  }
  /**
  Split the content in the given range off from its parent, if there
  is sibling content before or after it, and move it up the tree to
  the depth specified by `target`. You'll probably want to use
  [`liftTarget`](https://prosemirror.net/docs/ref/#transform.liftTarget) to compute `target`, to make
  sure the lift is valid.
  */
  lift(e, t) {
    return Ah(this, e, t), this;
  }
  /**
  Join the blocks around the given position. If depth is 2, their
  last and first siblings are also joined, and so on.
  */
  join(e, t = 1) {
    return Kh(this, e, t), this;
  }
  /**
  Wrap the given [range](https://prosemirror.net/docs/ref/#model.NodeRange) in the given set of wrappers.
  The wrappers are assumed to be valid in this position, and should
  probably be computed with [`findWrapping`](https://prosemirror.net/docs/ref/#transform.findWrapping).
  */
  wrap(e, t) {
    return Lh(this, e, t), this;
  }
  /**
  Set the type of all textblocks (partly) between `from` and `to` to
  the given node type with the given attributes.
  */
  setBlockType(e, t = e, r, i = null) {
    return Ph(this, e, t, r, i), this;
  }
  /**
  Change the type, attributes, and/or marks of the node at `pos`.
  When `type` isn't given, the existing node type is preserved,
  */
  setNodeMarkup(e, t, r = null, i) {
    return Oh(this, e, t, r, i), this;
  }
  /**
  Set a single attribute on a given node to a new value.
  The `pos` addresses the document content. Use `setDocAttribute`
  to set attributes on the document itself.
  */
  setNodeAttribute(e, t, r) {
    return this.step(new _r(e, t, r)), this;
  }
  /**
  Set a single attribute on the document to a new value.
  */
  setDocAttribute(e, t) {
    return this.step(new xi(e, t)), this;
  }
  /**
  Add a mark to the node at position `pos`.
  */
  addNodeMark(e, t) {
    return this.step(new Gn(e, t)), this;
  }
  /**
  Remove a mark (or all marks of the given type) from the node at
  position `pos`.
  */
  removeNodeMark(e, t) {
    let r = this.doc.nodeAt(e);
    if (!r)
      throw new RangeError("No node at position " + e);
    if (t instanceof Rt)
      t.isInSet(r.marks) && this.step(new yr(e, t));
    else {
      let i = r.marks, o, s = [];
      for (; o = t.isInSet(i); )
        s.push(new yr(e, o)), i = o.removeFromSet(i);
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
  split(e, t = 1, r) {
    return Fh(this, e, t, r), this;
  }
  /**
  Add the given mark to the inline content between `from` and `to`.
  */
  addMark(e, t, r) {
    return Th(this, e, t, r), this;
  }
  /**
  Remove marks from inline nodes between `from` and `to`. When
  `mark` is a single mark, remove precisely that mark. When it is
  a mark type, remove all marks of that type. When it is null,
  remove all marks of any type.
  */
  removeMark(e, t, r) {
    return Rh(this, e, t, r), this;
  }
  /**
  Removes all marks and nodes from the content of the node at
  `pos` that don't match the given new parent node type. Accepts
  an optional starting [content match](https://prosemirror.net/docs/ref/#model.ContentMatch) as
  third argument.
  */
  clearIncompatible(e, t, r) {
    return zs(this, e, t, r), this;
  }
}
const Wo = /* @__PURE__ */ Object.create(null);
class At {
  /**
  Initialize a selection with the head and anchor and ranges. If no
  ranges are given, constructs a single range across `$anchor` and
  `$head`.
  */
  constructor(e, t, r) {
    this.$anchor = e, this.$head = t, this.ranges = r || [new Gh(e.min(t), e.max(t))];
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
    for (let t = 0; t < e.length; t++)
      if (e[t].$from.pos != e[t].$to.pos)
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
  replace(e, t = Ne.empty) {
    let r = t.content.lastChild, i = null;
    for (let a = 0; a < t.openEnd; a++)
      i = r, r = r.lastChild;
    let o = e.steps.length, s = this.ranges;
    for (let a = 0; a < s.length; a++) {
      let { $from: l, $to: c } = s[a], u = e.mapping.slice(o);
      e.replaceRange(u.map(l.pos), u.map(c.pos), a ? Ne.empty : t), a == 0 && Ra(e, o, (r ? r.isInline : i && i.isTextblock) ? -1 : 1);
    }
  }
  /**
  Replace the selection with the given node, appending the changes
  to the given transaction.
  */
  replaceWith(e, t) {
    let r = e.steps.length, i = this.ranges;
    for (let o = 0; o < i.length; o++) {
      let { $from: s, $to: a } = i[o], l = e.mapping.slice(r), c = l.map(s.pos), u = l.map(a.pos);
      o ? e.deleteRange(c, u) : (e.replaceRangeWith(c, u, t), Ra(e, r, t.isInline ? -1 : 1));
    }
  }
  /**
  Find a valid cursor or leaf node selection starting at the given
  position and searching back if `dir` is negative, and forward if
  positive. When `textOnly` is true, only consider cursor
  selections. Will return null when no valid selection position is
  found.
  */
  static findFrom(e, t, r = !1) {
    let i = e.parent.inlineContent ? new cn(e) : $r(e.node(0), e.parent, e.pos, e.index(), t, r);
    if (i)
      return i;
    for (let o = e.depth - 1; o >= 0; o--) {
      let s = t < 0 ? $r(e.node(0), e.node(o), e.before(o + 1), e.index(o), t, r) : $r(e.node(0), e.node(o), e.after(o + 1), e.index(o) + 1, t, r);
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
  static near(e, t = 1) {
    return this.findFrom(e, t) || this.findFrom(e, -t) || new Mn(e.node(0));
  }
  /**
  Find the cursor or leaf node selection closest to the start of
  the given document. Will return an
  [`AllSelection`](https://prosemirror.net/docs/ref/#state.AllSelection) if no valid position
  exists.
  */
  static atStart(e) {
    return $r(e, e, 0, 0, 1) || new Mn(e);
  }
  /**
  Find the cursor or leaf node selection closest to the end of the
  given document.
  */
  static atEnd(e) {
    return $r(e, e, e.content.size, e.childCount, -1) || new Mn(e);
  }
  /**
  Deserialize the JSON representation of a selection. Must be
  implemented for custom classes (as a static class method).
  */
  static fromJSON(e, t) {
    if (!t || !t.type)
      throw new RangeError("Invalid input for Selection.fromJSON");
    let r = Wo[t.type];
    if (!r)
      throw new RangeError(`No selection type ${t.type} defined`);
    return r.fromJSON(e, t);
  }
  /**
  To be able to deserialize selections from JSON, custom selection
  classes must register themselves with an ID string, so that they
  can be disambiguated. Try to pick something that's unlikely to
  clash with classes from other modules.
  */
  static jsonID(e, t) {
    if (e in Wo)
      throw new RangeError("Duplicate use of selection JSON ID " + e);
    return Wo[e] = t, t.prototype.jsonID = e, t;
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
    return cn.between(this.$anchor, this.$head).getBookmark();
  }
}
At.prototype.visible = !0;
class Gh {
  /**
  Create a range.
  */
  constructor(e, t) {
    this.$from = e, this.$to = t;
  }
}
let Ma = !1;
function Ta(n) {
  !Ma && !n.parent.inlineContent && (Ma = !0, console.warn("TextSelection endpoint not pointing into a node with inline content (" + n.parent.type.name + ")"));
}
class cn extends At {
  /**
  Construct a text selection between the given points.
  */
  constructor(e, t = e) {
    Ta(e), Ta(t), super(e, t);
  }
  /**
  Returns a resolved position if this is a cursor selection (an
  empty text selection), and null otherwise.
  */
  get $cursor() {
    return this.$anchor.pos == this.$head.pos ? this.$head : null;
  }
  map(e, t) {
    let r = e.resolve(t.map(this.head));
    if (!r.parent.inlineContent)
      return At.near(r);
    let i = e.resolve(t.map(this.anchor));
    return new cn(i.parent.inlineContent ? i : r, r);
  }
  replace(e, t = Ne.empty) {
    if (super.replace(e, t), t == Ne.empty) {
      let r = this.$from.marksAcross(this.$to);
      r && e.ensureMarks(r);
    }
  }
  eq(e) {
    return e instanceof cn && e.anchor == this.anchor && e.head == this.head;
  }
  getBookmark() {
    return new $o(this.anchor, this.head);
  }
  toJSON() {
    return { type: "text", anchor: this.anchor, head: this.head };
  }
  /**
  @internal
  */
  static fromJSON(e, t) {
    if (typeof t.anchor != "number" || typeof t.head != "number")
      throw new RangeError("Invalid input for TextSelection.fromJSON");
    return new cn(e.resolve(t.anchor), e.resolve(t.head));
  }
  /**
  Create a text selection from non-resolved positions.
  */
  static create(e, t, r = t) {
    let i = e.resolve(t);
    return new this(i, r == t ? i : e.resolve(r));
  }
  /**
  Return a text selection that spans the given positions or, if
  they aren't text positions, find a text selection near them.
  `bias` determines whether the method searches forward (default)
  or backwards (negative number) first. Will fall back to calling
  [`Selection.near`](https://prosemirror.net/docs/ref/#state.Selection^near) when the document
  doesn't contain a valid text position.
  */
  static between(e, t, r) {
    let i = e.pos - t.pos;
    if ((!r || i) && (r = i >= 0 ? 1 : -1), !t.parent.inlineContent) {
      let o = At.findFrom(t, r, !0) || At.findFrom(t, -r, !0);
      if (o)
        t = o.$head;
      else
        return At.near(t, r);
    }
    return e.parent.inlineContent || (i == 0 ? e = t : (e = (At.findFrom(e, -r, !0) || At.findFrom(e, r, !0)).$anchor, e.pos < t.pos != i < 0 && (e = t))), new cn(e, t);
  }
}
At.jsonID("text", cn);
class $o {
  constructor(e, t) {
    this.anchor = e, this.head = t;
  }
  map(e) {
    return new $o(e.map(this.anchor), e.map(this.head));
  }
  resolve(e) {
    return cn.between(e.resolve(this.anchor), e.resolve(this.head));
  }
}
class It extends At {
  /**
  Create a node selection. Does not verify the validity of its
  argument.
  */
  constructor(e) {
    let t = e.nodeAfter, r = e.node(0).resolve(e.pos + t.nodeSize);
    super(e, r), this.node = t;
  }
  map(e, t) {
    let { deleted: r, pos: i } = t.mapResult(this.anchor), o = e.resolve(i);
    return r ? At.near(o) : new It(o);
  }
  content() {
    return new Ne(ae.from(this.node), 0, 0);
  }
  eq(e) {
    return e instanceof It && e.anchor == this.anchor;
  }
  toJSON() {
    return { type: "node", anchor: this.anchor };
  }
  getBookmark() {
    return new Os(this.anchor);
  }
  /**
  @internal
  */
  static fromJSON(e, t) {
    if (typeof t.anchor != "number")
      throw new RangeError("Invalid input for NodeSelection.fromJSON");
    return new It(e.resolve(t.anchor));
  }
  /**
  Create a node selection from non-resolved positions.
  */
  static create(e, t) {
    return new It(e.resolve(t));
  }
  /**
  Determines whether the given node may be selected as a node
  selection.
  */
  static isSelectable(e) {
    return !e.isText && e.type.spec.selectable !== !1;
  }
}
It.prototype.visible = !1;
At.jsonID("node", It);
class Os {
  constructor(e) {
    this.anchor = e;
  }
  map(e) {
    let { deleted: t, pos: r } = e.mapResult(this.anchor);
    return t ? new $o(r, r) : new Os(r);
  }
  resolve(e) {
    let t = e.resolve(this.anchor), r = t.nodeAfter;
    return r && It.isSelectable(r) ? new It(t) : At.near(t);
  }
}
class Mn extends At {
  /**
  Create an all-selection over the given document.
  */
  constructor(e) {
    super(e.resolve(0), e.resolve(e.content.size));
  }
  replace(e, t = Ne.empty) {
    if (t == Ne.empty) {
      e.delete(0, e.doc.content.size);
      let r = At.atStart(e.doc);
      r.eq(e.selection) || e.setSelection(r);
    } else
      super.replace(e, t);
  }
  toJSON() {
    return { type: "all" };
  }
  /**
  @internal
  */
  static fromJSON(e) {
    return new Mn(e);
  }
  map(e) {
    return new Mn(e);
  }
  eq(e) {
    return e instanceof Mn;
  }
  getBookmark() {
    return Jh;
  }
}
At.jsonID("all", Mn);
const Jh = {
  map() {
    return this;
  },
  resolve(n) {
    return new Mn(n);
  }
};
function $r(n, e, t, r, i, o = !1) {
  if (e.inlineContent)
    return cn.create(n, t);
  for (let s = r - (i > 0 ? 0 : 1); i > 0 ? s < e.childCount : s >= 0; s += i) {
    let a = e.child(s);
    if (a.isAtom) {
      if (!o && It.isSelectable(a))
        return It.create(n, t - (i < 0 ? a.nodeSize : 0));
    } else {
      let l = $r(n, a, t + i, i < 0 ? a.childCount : 0, i, o);
      if (l)
        return l;
    }
    t += a.nodeSize * i;
  }
  return null;
}
function Ra(n, e, t) {
  let r = n.steps.length - 1;
  if (r < e)
    return;
  let i = n.steps[r];
  if (!(i instanceof Ft || i instanceof Wt))
    return;
  let o = n.mapping.maps[r], s;
  o.forEach((a, l, c, u) => {
    s == null && (s = u);
  }), n.setSelection(At.near(n.doc.resolve(s), t));
}
function Ia(n, e) {
  return !e || !n ? n : n.bind(e);
}
class Vi {
  constructor(e, t, r) {
    this.name = e, this.init = Ia(t.init, r), this.apply = Ia(t.apply, r);
  }
}
new Vi("doc", {
  init(n) {
    return n.doc || n.schema.topNodeType.createAndFill();
  },
  apply(n) {
    return n.doc;
  }
}), new Vi("selection", {
  init(n, e) {
    return n.selection || At.atStart(e.doc);
  },
  apply(n) {
    return n.selection;
  }
}), new Vi("storedMarks", {
  init(n) {
    return n.storedMarks || null;
  },
  apply(n, e, t, r) {
    return r.selection.$cursor ? n.storedMarks : null;
  }
}), new Vi("scrollToSelection", {
  init() {
    return 0;
  },
  apply(n, e) {
    return n.scrolledIntoView ? e + 1 : e;
  }
});
const kc = (n, e) => n.selection.empty ? !1 : (e && e(n.tr.deleteSelection().scrollIntoView()), !0);
function Sc(n, e) {
  let { $cursor: t } = n.selection;
  return !t || (e ? !e.endOfTextblock("backward", n) : t.parentOffset > 0) ? null : t;
}
const Cc = (n, e, t) => {
  let r = Sc(n, t);
  if (!r)
    return !1;
  let i = Fs(r);
  if (!i) {
    let s = r.blockRange(), a = s && ni(s);
    return a == null ? !1 : (e && e(n.tr.lift(s, a).scrollIntoView()), !0);
  }
  let o = i.nodeBefore;
  if (Dc(n, i, e, -1))
    return !0;
  if (r.parent.content.size == 0 && (Gr(o, "end") || It.isSelectable(o)))
    for (let s = r.depth; ; s--) {
      let a = Ao(n.doc, r.before(s), r.after(s), Ne.empty);
      if (a && a.slice.size < a.to - a.from) {
        if (e) {
          let l = n.tr.step(a);
          l.setSelection(Gr(o, "end") ? At.findFrom(l.doc.resolve(l.mapping.map(i.pos, -1)), -1) : It.create(l.doc, i.pos - o.nodeSize)), e(l.scrollIntoView());
        }
        return !0;
      }
      if (s == 1 || r.node(s - 1).childCount > 1)
        break;
    }
  return o.isAtom && i.depth == r.depth - 1 ? (e && e(n.tr.delete(i.pos - o.nodeSize, i.pos).scrollIntoView()), !0) : !1;
}, Xh = (n, e, t) => {
  let r = Sc(n, t);
  if (!r)
    return !1;
  let i = Fs(r);
  return i ? Nc(n, i, e) : !1;
}, Qh = (n, e, t) => {
  let r = Mc(n, t);
  if (!r)
    return !1;
  let i = Bs(r);
  return i ? Nc(n, i, e) : !1;
};
function Nc(n, e, t) {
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
  let c = Ao(n.doc, o, l, Ne.empty);
  if (!c || c.from != o || c instanceof Ft && c.slice.size >= l - o)
    return !1;
  if (t) {
    let u = n.tr.step(c);
    u.setSelection(cn.create(u.doc, o)), t(u.scrollIntoView());
  }
  return !0;
}
function Gr(n, e, t = !1) {
  for (let r = n; r; r = e == "start" ? r.firstChild : r.lastChild) {
    if (r.isTextblock)
      return !0;
    if (t && r.childCount != 1)
      return !1;
  }
  return !1;
}
const Ec = (n, e, t) => {
  let { $head: r, empty: i } = n.selection, o = r;
  if (!i)
    return !1;
  if (r.parent.isTextblock) {
    if (t ? !t.endOfTextblock("backward", n) : r.parentOffset > 0)
      return !1;
    o = Fs(r);
  }
  let s = o && o.nodeBefore;
  return !s || !It.isSelectable(s) ? !1 : (e && e(n.tr.setSelection(It.create(n.doc, o.pos - s.nodeSize)).scrollIntoView()), !0);
};
function Fs(n) {
  if (!n.parent.type.spec.isolating)
    for (let e = n.depth - 1; e >= 0; e--) {
      if (n.index(e) > 0)
        return n.doc.resolve(n.before(e + 1));
      if (n.node(e).type.spec.isolating)
        break;
    }
  return null;
}
function Mc(n, e) {
  let { $cursor: t } = n.selection;
  return !t || (e ? !e.endOfTextblock("forward", n) : t.parentOffset < t.parent.content.size) ? null : t;
}
const Tc = (n, e, t) => {
  let r = Mc(n, t);
  if (!r)
    return !1;
  let i = Bs(r);
  if (!i)
    return !1;
  let o = i.nodeAfter;
  if (Dc(n, i, e, 1))
    return !0;
  if (r.parent.content.size == 0 && (Gr(o, "start") || It.isSelectable(o))) {
    let s = Ao(n.doc, r.before(), r.after(), Ne.empty);
    if (s && s.slice.size < s.to - s.from) {
      if (e) {
        let a = n.tr.step(s);
        a.setSelection(Gr(o, "start") ? At.findFrom(a.doc.resolve(a.mapping.map(i.pos)), 1) : It.create(a.doc, a.mapping.map(i.pos))), e(a.scrollIntoView());
      }
      return !0;
    }
  }
  return o.isAtom && i.depth == r.depth - 1 ? (e && e(n.tr.delete(i.pos, i.pos + o.nodeSize).scrollIntoView()), !0) : !1;
}, Rc = (n, e, t) => {
  let { $head: r, empty: i } = n.selection, o = r;
  if (!i)
    return !1;
  if (r.parent.isTextblock) {
    if (t ? !t.endOfTextblock("forward", n) : r.parentOffset < r.parent.content.size)
      return !1;
    o = Bs(r);
  }
  let s = o && o.nodeAfter;
  return !s || !It.isSelectable(s) ? !1 : (e && e(n.tr.setSelection(It.create(n.doc, o.pos)).scrollIntoView()), !0);
};
function Bs(n) {
  if (!n.parent.type.spec.isolating)
    for (let e = n.depth - 1; e >= 0; e--) {
      let t = n.node(e);
      if (n.index(e) + 1 < t.childCount)
        return n.doc.resolve(n.after(e + 1));
      if (t.type.spec.isolating)
        break;
    }
  return null;
}
const Zh = (n, e) => {
  let t = n.selection, r = t instanceof It, i;
  if (r) {
    if (t.node.isTextblock || !xr(n.doc, t.from))
      return !1;
    i = t.from;
  } else if (i = Io(n.doc, t.from, -1), i == null)
    return !1;
  if (e) {
    let o = n.tr.join(i);
    r && o.setSelection(It.create(o.doc, i - n.doc.resolve(i).nodeBefore.nodeSize)), e(o.scrollIntoView());
  }
  return !0;
}, ep = (n, e) => {
  let t = n.selection, r;
  if (t instanceof It) {
    if (t.node.isTextblock || !xr(n.doc, t.to))
      return !1;
    r = t.to;
  } else if (r = Io(n.doc, t.to, 1), r == null)
    return !1;
  return e && e(n.tr.join(r).scrollIntoView()), !0;
}, tp = (n, e) => {
  let { $from: t, $to: r } = n.selection, i = t.blockRange(r), o = i && ni(i);
  return o == null ? !1 : (e && e(n.tr.lift(i, o).scrollIntoView()), !0);
}, Ic = (n, e) => {
  let { $head: t, $anchor: r } = n.selection;
  return !t.parent.type.spec.code || !t.sameParent(r) ? !1 : (e && e(n.tr.insertText(`
`).scrollIntoView()), !0);
};
function Ks(n) {
  for (let e = 0; e < n.edgeCount; e++) {
    let { type: t } = n.edge(e);
    if (t.isTextblock && !t.hasRequiredAttrs())
      return t;
  }
  return null;
}
const np = (n, e) => {
  let { $head: t, $anchor: r } = n.selection;
  if (!t.parent.type.spec.code || !t.sameParent(r))
    return !1;
  let i = t.node(-1), o = t.indexAfter(-1), s = Ks(i.contentMatchAt(o));
  if (!s || !i.canReplaceWith(o, o, s))
    return !1;
  if (e) {
    let a = t.after(), l = n.tr.replaceWith(a, a, s.createAndFill());
    l.setSelection(At.near(l.doc.resolve(a), 1)), e(l.scrollIntoView());
  }
  return !0;
}, Ac = (n, e) => {
  let t = n.selection, { $from: r, $to: i } = t;
  if (t instanceof Mn || r.parent.inlineContent || i.parent.inlineContent)
    return !1;
  let o = Ks(i.parent.contentMatchAt(i.indexAfter()));
  if (!o || !o.isTextblock)
    return !1;
  if (e) {
    let s = (!r.parentOffset && i.index() < i.parent.childCount ? r : i).pos, a = n.tr.insert(s, o.createAndFill());
    a.setSelection(cn.create(a.doc, s + 1)), e(a.scrollIntoView());
  }
  return !0;
}, $c = (n, e) => {
  let { $cursor: t } = n.selection;
  if (!t || t.parent.content.size)
    return !1;
  if (t.depth > 1 && t.after() != t.end(-1)) {
    let o = t.before();
    if (Bn(n.doc, o))
      return e && e(n.tr.split(o).scrollIntoView()), !0;
  }
  let r = t.blockRange(), i = r && ni(r);
  return i == null ? !1 : (e && e(n.tr.lift(r, i).scrollIntoView()), !0);
};
function rp(n) {
  return (e, t) => {
    if (e.selection instanceof It && e.selection.node.isBlock) {
      let { $from: h } = e.selection;
      return !h.parentOffset || !Bn(e.doc, h.pos) ? !1 : (t && t(e.tr.split(h.pos).scrollIntoView()), !0);
    }
    if (!e.selection.$from.depth)
      return !1;
    let r = e.tr;
    !e.selection.empty && (e.selection instanceof cn || e.selection instanceof Mn) && r.deleteSelection();
    let { $from: i } = r.selection, o = r.steps.length, s = [], a, l, c = !1, u = !1;
    for (let h = i.depth; ; h--)
      if (i.node(h).isBlock) {
        c = i.end(h) == i.pos + (i.depth - h), u = i.start(h) == i.pos - (i.depth - h), l = Ks(i.node(h - 1).contentMatchAt(i.indexAfter(h - 1))), s.unshift(c && l ? { type: l } : null), a = h;
        break;
      } else {
        if (h == 1)
          return !1;
        s.unshift(null);
      }
    let d = i.pos, f = Bn(r.doc, d, s.length, s);
    if (f || (s[0] = l ? { type: l } : null, f = Bn(r.doc, d, s.length, s)), !f)
      return !1;
    if (r.split(d, s.length, s), !c && u && i.node(a).type != l) {
      let h = r.mapping.slice(o), m = h.map(i.before(a)), g = r.doc.resolve(m);
      l && i.node(a - 1).canReplaceWith(g.index(), g.index() + 1, l) && r.setNodeMarkup(h.map(i.before(a)), l);
    }
    return t && t(r.scrollIntoView()), !0;
  };
}
const ip = rp(), op = (n, e) => {
  let { $from: t, to: r } = n.selection, i, o = t.sharedDepth(r);
  return o == 0 ? !1 : (i = t.before(o), e && e(n.tr.setSelection(It.create(n.doc, i))), !0);
};
function sp(n, e, t) {
  let r = e.nodeBefore, i = e.nodeAfter, o = e.index();
  return !r || !i || !r.type.compatibleContent(i.type) ? !1 : !r.content.size && e.parent.canReplace(o - 1, o) ? (t && t(n.tr.delete(e.pos - r.nodeSize, e.pos).scrollIntoView()), !0) : !e.parent.canReplace(o, o + 1) || !(i.isTextblock || xr(n.doc, e.pos)) ? !1 : (t && t(n.tr.join(e.pos).scrollIntoView()), !0);
}
function Dc(n, e, t, r) {
  let i = e.nodeBefore, o = e.nodeAfter, s, a, l = i.type.spec.isolating || o.type.spec.isolating;
  if (!l && sp(n, e, t))
    return !0;
  let c = !l && e.parent.canReplace(e.index(), e.index() + 1);
  if (c && (s = (a = i.contentMatchAt(i.childCount)).findWrapping(o.type)) && a.matchType(s[0] || o.type).validEnd) {
    if (t) {
      let h = e.pos + o.nodeSize, m = ae.empty;
      for (let y = s.length - 1; y >= 0; y--)
        m = ae.from(s[y].create(null, m));
      m = ae.from(i.copy(m));
      let g = n.tr.step(new Wt(e.pos - 1, h, e.pos, h, new Ne(m, 1, 0), s.length, !0)), v = g.doc.resolve(h + 2 * s.length);
      v.nodeAfter && v.nodeAfter.type == i.type && xr(g.doc, v.pos) && g.join(v.pos), t(g.scrollIntoView());
    }
    return !0;
  }
  let u = o.type.spec.isolating || r > 0 && l ? null : At.findFrom(e, 1), d = u && u.$from.blockRange(u.$to), f = d && ni(d);
  if (f != null && f >= e.depth)
    return t && t(n.tr.lift(d, f).scrollIntoView()), !0;
  if (c && Gr(o, "start", !0) && Gr(i, "end")) {
    let h = i, m = [];
    for (; m.push(h), !h.isTextblock; )
      h = h.lastChild;
    let g = o, v = 1;
    for (; !g.isTextblock; g = g.firstChild)
      v++;
    if (h.canReplace(h.childCount, h.childCount, g.content)) {
      if (t) {
        let y = ae.empty;
        for (let S = m.length - 1; S >= 0; S--)
          y = ae.from(m[S].copy(y));
        let x = n.tr.step(new Wt(e.pos - m.length, e.pos + o.nodeSize, e.pos + v, e.pos + o.nodeSize - v, new Ne(y, m.length, 0), 0, !0));
        t(x.scrollIntoView());
      }
      return !0;
    }
  }
  return !1;
}
function Lc(n) {
  return function(e, t) {
    let r = e.selection, i = n < 0 ? r.$from : r.$to, o = i.depth;
    for (; i.node(o).isInline; ) {
      if (!o)
        return !1;
      o--;
    }
    return i.node(o).isTextblock ? (t && t(e.tr.setSelection(cn.create(e.doc, n < 0 ? i.start(o) : i.end(o)))), !0) : !1;
  };
}
const ap = Lc(-1), lp = Lc(1);
function cp(n, e = null) {
  return function(t, r) {
    let { $from: i, $to: o } = t.selection, s = i.blockRange(o), a = s && pc(s, n, e);
    return a ? (r && r(t.tr.wrap(s, a).scrollIntoView()), !0) : !1;
  };
}
function Aa(n, e = null) {
  return function(t, r) {
    let i = !1;
    for (let o = 0; o < t.selection.ranges.length && !i; o++) {
      let { $from: { pos: s }, $to: { pos: a } } = t.selection.ranges[o];
      t.doc.nodesBetween(s, a, (l, c) => {
        if (i)
          return !1;
        if (!(!l.isTextblock || l.hasMarkup(n, e)))
          if (l.type == n)
            i = !0;
          else {
            let u = t.doc.resolve(c), d = u.index();
            i = u.parent.canReplaceWith(d, d + 1, n);
          }
      });
    }
    if (!i)
      return !1;
    if (r) {
      let o = t.tr;
      for (let s = 0; s < t.selection.ranges.length; s++) {
        let { $from: { pos: a }, $to: { pos: l } } = t.selection.ranges[s];
        o.setBlockType(a, l, n, e);
      }
      r(o.scrollIntoView());
    }
    return !0;
  };
}
function Hs(...n) {
  return function(e, t, r) {
    for (let i = 0; i < n.length; i++)
      if (n[i](e, t, r))
        return !0;
    return !1;
  };
}
Hs(kc, Cc, Ec);
Hs(kc, Tc, Rc);
Hs(Ic, Ac, $c, ip);
typeof navigator < "u" ? /Mac|iP(hone|[oa]d)/.test(navigator.platform) : typeof os < "u" && os.platform && os.platform() == "darwin";
function up(n, e = null) {
  return function(t, r) {
    let { $from: i, $to: o } = t.selection, s = i.blockRange(o);
    if (!s)
      return !1;
    let a = r ? t.tr : null;
    return dp(a, s, n, e) ? (r && r(a.scrollIntoView()), !0) : !1;
  };
}
function dp(n, e, t, r = null) {
  let i = !1, o = e, s = e.$from.doc;
  if (e.depth >= 2 && e.$from.node(e.depth - 1).type.compatibleContent(t) && e.startIndex == 0) {
    if (e.$from.index(e.depth - 1) == 0)
      return !1;
    let l = s.resolve(e.start - 2);
    o = new fo(l, l, e.depth), e.endIndex < e.parent.childCount && (e = new fo(e.$from, s.resolve(e.$to.end(e.depth)), e.depth)), i = !0;
  }
  let a = pc(o, t, r, e);
  return a ? (n && fp(n, e, a, i, t), !0) : !1;
}
function fp(n, e, t, r, i) {
  let o = ae.empty;
  for (let u = t.length - 1; u >= 0; u--)
    o = ae.from(t[u].type.create(t[u].attrs, o));
  n.step(new Wt(e.start - (r ? 2 : 0), e.end, e.start, e.end, new Ne(o, 0, 0), t.length, !0));
  let s = 0;
  for (let u = 0; u < t.length; u++)
    t[u].type == i && (s = u + 1);
  let a = t.length - s, l = e.start + t.length - (r ? 2 : 0), c = e.parent;
  for (let u = e.startIndex, d = e.endIndex, f = !0; u < d; u++, f = !1)
    !f && Bn(n.doc, l, a) && (n.split(l, a), l += 2 * a), l += c.child(u).nodeSize;
  return n;
}
function hp(n) {
  return function(e, t) {
    let { $from: r, $to: i } = e.selection, o = r.blockRange(i, (s) => s.childCount > 0 && s.firstChild.type == n);
    return o ? t ? r.node(o.depth - 1).type == n ? pp(e, t, n, o) : mp(e, t, o) : !0 : !1;
  };
}
function pp(n, e, t, r) {
  let i = n.tr, o = r.end, s = r.$to.end(r.depth);
  o < s && (i.step(new Wt(o - 1, s, o, s, new Ne(ae.from(t.create(null, r.parent.copy())), 1, 0), 1, !0)), r = new fo(i.doc.resolve(r.$from.pos), i.doc.resolve(s), r.depth));
  const a = ni(r);
  if (a == null)
    return !1;
  i.lift(r, a);
  let l = i.doc.resolve(i.mapping.map(o, -1) - 1);
  return xr(i.doc, l.pos) && l.nodeBefore.type == l.nodeAfter.type && i.join(l.pos), e(i.scrollIntoView()), !0;
}
function mp(n, e, t) {
  let r = n.tr, i = t.parent;
  for (let h = t.end, m = t.endIndex - 1, g = t.startIndex; m > g; m--)
    h -= i.child(m).nodeSize, r.delete(h - 1, h + 1);
  let o = r.doc.resolve(t.start), s = o.nodeAfter;
  if (r.mapping.map(t.end) != t.start + o.nodeAfter.nodeSize)
    return !1;
  let a = t.startIndex == 0, l = t.endIndex == i.childCount, c = o.node(-1), u = o.index(-1);
  if (!c.canReplace(u + (a ? 0 : 1), u + 1, s.content.append(l ? ae.empty : ae.from(i))))
    return !1;
  let d = o.pos, f = d + s.nodeSize;
  return r.step(new Wt(d - (a ? 1 : 0), f + (l ? 1 : 0), d + 1, f - 1, new Ne((a ? ae.empty : ae.from(i.copy(ae.empty))).append(l ? ae.empty : ae.from(i.copy(ae.empty))), a ? 0 : 1, l ? 0 : 1), a ? 0 : 1)), e(r.scrollIntoView()), !0;
}
function gp(n) {
  return function(e, t) {
    let { $from: r, $to: i } = e.selection, o = r.blockRange(i, (c) => c.childCount > 0 && c.firstChild.type == n);
    if (!o)
      return !1;
    let s = o.startIndex;
    if (s == 0)
      return !1;
    let a = o.parent, l = a.child(s - 1);
    if (l.type != n)
      return !1;
    if (t) {
      let c = l.lastChild && l.lastChild.type == a.type, u = ae.from(c ? n.create() : null), d = new Ne(ae.from(n.create(null, ae.from(a.type.create(null, u)))), c ? 3 : 1, 0), f = o.start, h = o.end;
      t(e.tr.step(new Wt(f - (c ? 3 : 1), h, f, h, d, 1, !0)).scrollIntoView());
    }
    return !0;
  };
}
function Pc(n) {
  const { state: e, transaction: t } = n;
  let { selection: r } = t, { doc: i } = t, { storedMarks: o } = t;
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
      return r = t.selection, i = t.doc, o = t.storedMarks, t;
    }
  };
}
var yp = class zc {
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
    const { rawCommands: e, editor: t, state: r } = this, { view: i } = t, { tr: o } = r, s = this.buildProps(o);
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
  createChain(e, t = !0) {
    const { rawCommands: r, editor: i, state: o } = this, { view: s } = i, a = [], l = !!e, c = e || o.tr, u = () => (!l && t && !c.getMeta("preventDispatch") && !this.hasCustomState && s.dispatch(c), a.every((f) => f === !0)), d = {
      ...Object.fromEntries(Object.entries(r).map(([f, h]) => [f, (...g) => {
        const v = this.buildProps(c, t), y = h(...g)(v);
        return a.push(y), d;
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
    const e = new Proxy({}, { get: (t, r) => {
      if (r !== "then")
        return r === "run" ? () => !1 : () => e;
    } });
    return e;
  }
  createCan(e) {
    const { rawCommands: t, state: r } = this, i = !1, o = e || r.tr, s = this.buildProps(o, i);
    return {
      ...Object.fromEntries(Object.entries(t).map(([a, l]) => [a, (...c) => l(...c)({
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
    const e = zc.createFakeChain();
    return new Proxy({ chain: () => e }, { get: (t, r) => {
      if (r !== "then")
        return r === "chain" ? t.chain : () => !1;
    } });
  }
  buildProps(e, t = !0) {
    const { rawCommands: r, editor: i, state: o } = this, { view: s } = i, a = {
      tr: e,
      editor: i,
      view: s,
      state: Pc({
        state: o,
        transaction: e
      }),
      dispatch: t ? () => {
      } : void 0,
      chain: () => this.createChain(e, t),
      can: () => this.createCan(e),
      get commands() {
        return Object.fromEntries(Object.entries(r).map(([l, c]) => [l, (...u) => c(...u)(a)]));
      }
    };
    return a;
  }
};
const vp = () => ({ editor: n, view: e }) => (requestAnimationFrame(() => {
  if (!n.isDestroyed) {
    var t;
    e.dom.blur(), (t = window) === null || t === void 0 || (t = t.getSelection()) === null || t === void 0 || t.removeAllRanges();
  }
}), !0), bp = (n = !0) => ({ commands: e }) => e.setContent("", { emitUpdate: n }), xp = () => ({ state: n, tr: e, dispatch: t }) => {
  const { selection: r } = e, { ranges: i } = r;
  return t && i.forEach(({ $from: o, $to: s }) => {
    n.doc.nodesBetween(o.pos, s.pos, (a, l) => {
      if (a.type.isText) return;
      const { doc: c, mapping: u } = e, d = c.resolve(u.map(l)), f = c.resolve(u.map(l + a.nodeSize)), h = d.blockRange(f);
      if (!h) return;
      const m = ni(h);
      if (a.type.isTextblock) {
        const { defaultType: g } = d.parent.contentMatchAt(d.index());
        e.setNodeMarkup(h.start, g);
      }
      (m || m === 0) && e.lift(h, m);
    });
  }), !0;
}, wp = (n) => (e) => n(e), kp = () => ({ state: n, dispatch: e }) => Ac(n, e), Sp = (n, e) => ({ editor: t, tr: r }) => {
  const { state: i } = t, o = i.doc.slice(n.from, n.to);
  r.deleteRange(n.from, n.to);
  const s = r.mapping.map(e);
  return r.insert(s, o.content), r.setSelection(new wn(r.doc.resolve(Math.max(s - 1, 0)))), !0;
}, Cp = () => ({ tr: n, dispatch: e }) => {
  const { selection: t } = n, r = t.$anchor.node();
  if (r.content.size > 0) return !1;
  const i = n.selection.$anchor;
  for (let o = i.depth; o > 0; o -= 1) if (i.node(o).type === r.type) {
    if (e) {
      const s = i.before(o), a = i.after(o);
      n.delete(s, a).scrollIntoView();
    }
    return !0;
  }
  return !1;
};
function Zt(n, e) {
  if (typeof n == "string") {
    if (!e.nodes[n]) throw Error(`There is no node type named '${n}'. Maybe you forgot to add the extension?`);
    return e.nodes[n];
  }
  return n;
}
const Np = (n) => ({ tr: e, state: t, dispatch: r }) => {
  const i = Zt(n, t.schema), o = e.selection.$anchor;
  for (let s = o.depth; s > 0; s -= 1) if (o.node(s).type === i) {
    if (r) {
      const a = o.before(s), l = o.after(s);
      e.delete(a, l).scrollIntoView();
    }
    return !0;
  }
  return !1;
}, Ep = (n) => ({ tr: e, dispatch: t }) => {
  const { from: r, to: i } = n;
  return t && e.delete(r, i), !0;
}, Mp = (n) => n.content ? /^text(\*|\+)/.test(n.content) : !1, $a = (n, e, t) => {
  if (!n.parent.isInline || t === "left" && n.pos > n.start() || t === "right" && n.pos < n.end()) return n.pos;
  const r = e.nodes[n.parent.type.name].spec;
  return Mp(r) ? t === "left" ? n.start() - 1 : n.end() + 1 : n.pos;
}, Tp = (n, e, t) => ({
  from: $a(n, t, "left"),
  to: $a(e, t, "right")
}), Rp = () => ({ state: n, dispatch: e }) => {
  if (n.selection.empty) return !1;
  if (e) {
    const t = n.tr, { ranges: r } = n.selection, i = t.steps.length;
    r.forEach((o) => {
      const s = t.mapping.slice(i), a = t.doc.resolve(s.map(o.$from.pos)), l = t.doc.resolve(s.map(o.$to.pos)), { from: c, to: u } = Tp(a, l, n.schema);
      t.deleteRange(c, u);
    }), t.selection.empty || t.setSelection(wn.near(t.doc.resolve(t.selection.from))), t.scrollIntoView(), e(t);
  }
  return !0;
}, Ip = () => ({ commands: n }) => n.keyboardShortcut("Enter"), Ap = () => ({ state: n, dispatch: e }) => np(n, e);
function $p(n) {
  return Object.prototype.toString.call(n) === "[object RegExp]";
}
function go(n, e, t = { strict: !0 }) {
  const r = Object.keys(e);
  return r.length ? r.every((i) => t.strict ? e[i] === n[i] : $p(e[i]) ? e[i].test(n[i]) : e[i] === n[i]) : !0;
}
function Oc(n, e, t = {}) {
  return n.find((r) => r.type === e && go(Object.fromEntries(Object.keys(t).map((i) => [i, r.attrs[i]])), t));
}
function Da(n, e, t = {}) {
  return !!Oc(n, e, t);
}
function Fc(n, e, t) {
  if (!n || !e) return;
  let r = n.parent.childAfter(n.parentOffset);
  if ((!r.node || !r.node.marks.some((l) => l.type === e)) && (r = n.parent.childBefore(n.parentOffset)), !r.node || !r.node.marks.some((l) => l.type === e)) return;
  if (!t) {
    const l = r.node.marks.find((c) => c.type === e);
    l && (t = l.attrs);
  }
  if (!Oc([...r.node.marks], e, t)) return;
  let i = r.index, o = n.start() + r.offset, s = i + 1, a = o + r.node.nodeSize;
  for (; i > 0 && Da([...n.parent.child(i - 1).marks], e, t); )
    i -= 1, o -= n.parent.child(i).nodeSize;
  for (; s < n.parent.childCount && Da([...n.parent.child(s).marks], e, t); )
    a += n.parent.child(s).nodeSize, s += 1;
  return {
    from: o,
    to: a
  };
}
function er(n, e) {
  if (typeof n == "string") {
    if (!e.marks[n]) throw Error(`There is no mark type named '${n}'. Maybe you forgot to add the extension?`);
    return e.marks[n];
  }
  return n;
}
const Dp = (n, e) => ({ tr: t, state: r, dispatch: i }) => {
  const o = er(n, r.schema), { doc: s, selection: a } = t, { $from: l, from: c, to: u } = a;
  if (i) {
    const d = Fc(l, o, e);
    if (d && d.from <= c && d.to >= u) {
      const f = wn.create(s, d.from, d.to);
      t.setSelection(f);
    }
  }
  return !0;
}, Lp = (n) => (e) => {
  const t = typeof n == "function" ? n(e) : n;
  for (let r = 0; r < t.length; r += 1) if (t[r](e)) return !0;
  return !1;
};
function Bc(n) {
  return n instanceof wn;
}
function ur(n = 0, e = 0, t = 0) {
  return Math.min(Math.max(n, e), t);
}
function Pp(n, e = null) {
  if (!e) return null;
  const t = Fr.atStart(n), r = Fr.atEnd(n);
  if (e === "start" || e === !0) return t;
  if (e === "end") return r;
  const i = t.from, o = r.to;
  return e === "all" ? wn.create(n, ur(0, i, o), ur(n.content.size, i, o)) : wn.create(n, ur(e, i, o), ur(e, i, o));
}
function La() {
  return ["Android"].includes(navigator.platform) || /android/i.test(navigator.userAgent);
}
function yo() {
  return [
    "iPad Simulator",
    "iPhone Simulator",
    "iPod Simulator",
    "iPad",
    "iPhone",
    "iPod"
  ].includes(navigator.platform) || navigator.userAgent.includes("Mac") && "ontouchend" in document;
}
function zp() {
  return typeof navigator < "u" ? /^((?!chrome|android).)*safari/i.test(navigator.userAgent) : !1;
}
const Op = (n = null, e = {}) => ({ editor: t, view: r, tr: i, dispatch: o }) => {
  e = {
    scrollIntoView: !0,
    ...e
  };
  const s = () => {
    (yo() || La()) && r.dom.focus(), zp() && !yo() && !La() && r.dom.focus({ preventScroll: !0 }), requestAnimationFrame(() => {
      t.isDestroyed || (r.focus(), e != null && e.scrollIntoView && t.commands.scrollIntoView());
    });
  };
  try {
    if (r.hasFocus() && n === null || n === !1) return !0;
  } catch {
    return !1;
  }
  if (o && n === null && !Bc(t.state.selection))
    return s(), !0;
  const a = Pp(i.doc, n) || t.state.selection, l = t.state.selection.eq(a);
  return o && (l || i.setSelection(a), l && i.storedMarks && i.setStoredMarks(i.storedMarks), s()), !0;
}, Fp = (n, e) => (t) => n.every((r, i) => e(r, {
  ...t,
  index: i
})), Bp = (n, e) => ({ tr: t, commands: r }) => r.insertContentAt({
  from: t.selection.from,
  to: t.selection.to
}, n, e), Kc = (n) => {
  const e = n.childNodes;
  for (let t = e.length - 1; t >= 0; t -= 1) {
    const r = e[t];
    r.nodeType === 3 && r.nodeValue && /^(\n\s\s|\n)$/.test(r.nodeValue) ? n.removeChild(r) : r.nodeType === 1 && Kc(r);
  }
  return n;
};
function Yi(n) {
  if (typeof window > "u") throw new Error("[tiptap error]: there is no window object available, so this function cannot be used");
  const e = `<body>${n}</body>`, t = new window.DOMParser().parseFromString(e, "text/html").body;
  return Kc(t);
}
function Hc(n) {
  return typeof (n == null ? void 0 : n.nodesBetween) == "function";
}
function Jr(n, e, t) {
  if (Hc(n)) return n;
  const r = typeof n == "object" && n !== null;
  t = {
    slice: !0,
    parseOptions: {},
    ...t
  };
  const i = typeof n == "string";
  if (r) try {
    if (Array.isArray(n) && n.length > 0) return ae.fromArray(n.map((s) => e.nodeFromJSON(s)));
    const o = e.nodeFromJSON(n);
    return t.errorOnInvalidContent && o.check(), o;
  } catch (o) {
    if (t.errorOnInvalidContent) throw new Error("[tiptap error]: Invalid JSON content", { cause: o });
    return console.warn("[tiptap warn]: Invalid content.", "Passed value:", n, "Error:", o), Jr("", e, t);
  }
  if (i) {
    if (t.errorOnInvalidContent) {
      let s = !1, a = "";
      const l = new xh({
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
      if (t.slice ? Hr.fromSchema(l).parseSlice(Yi(n), t.parseOptions) : Hr.fromSchema(l).parse(Yi(n), t.parseOptions), t.errorOnInvalidContent && s) throw new Error("[tiptap error]: Invalid HTML content", { cause: /* @__PURE__ */ new Error(`Invalid element found: ${a}`) });
    }
    const o = Hr.fromSchema(e);
    return t.slice ? o.parseSlice(Yi(n), t.parseOptions).content : o.parse(Yi(n), t.parseOptions);
  }
  return Jr("", e, t);
}
function _c(n) {
  return !("type" in n);
}
function jc(n, e, t) {
  const r = n.steps.length - 1;
  if (r < e) return;
  const i = n.steps[r];
  if (!(i instanceof Ft || i instanceof Wt)) return;
  const o = n.mapping.maps[r];
  let s = 0;
  o.forEach((a, l, c, u) => {
    s === 0 && (s = u);
  }), n.setSelection(Fr.near(n.doc.resolve(s), t));
}
const Kp = (n, e, t) => ({ tr: r, dispatch: i, editor: o }) => {
  if (i) {
    t = {
      parseOptions: o.options.parseOptions,
      updateSelection: !0,
      applyInputRules: !1,
      applyPasteRules: !1,
      ...t
    };
    let a;
    const l = (v) => {
      o.emit("contentError", {
        editor: o,
        error: v,
        disableCollaboration: () => {
          "collaboration" in o.storage && typeof o.storage.collaboration == "object" && o.storage.collaboration && (o.storage.collaboration.isDisabled = !0);
        }
      });
    }, c = {
      preserveWhitespace: "full",
      ...t.parseOptions
    };
    if (!t.errorOnInvalidContent && !o.options.enableContentCheck && o.options.emitContentError) try {
      Jr(e, o.schema, {
        parseOptions: c,
        errorOnInvalidContent: !0
      });
    } catch (v) {
      l(v);
    }
    try {
      var s;
      a = Jr(e, o.schema, {
        parseOptions: c,
        errorOnInvalidContent: (s = t.errorOnInvalidContent) !== null && s !== void 0 ? s : o.options.enableContentCheck
      });
    } catch (v) {
      return l(v), !1;
    }
    let { from: u, to: d } = typeof n == "number" ? {
      from: n,
      to: n
    } : {
      from: n.from,
      to: n.to
    }, f = !0, h = !0;
    const m = _c(a) ? a.content : [a];
    if (m.forEach((v) => {
      v.check(), f = f ? v.isText && v.marks.length === 0 : !1, h = h ? v.isBlock : !1;
    }), u === d && h) {
      const { parent: v } = r.doc.resolve(u);
      v.isTextblock && !v.type.spec.code && !v.childCount && (u -= 1, d += 1);
    }
    let g;
    if (f)
      Array.isArray(e) ? g = e.map((v) => v.text || "").join("") : Hc(e) ? g = m.map((v) => {
        var y;
        return (y = v.text) !== null && y !== void 0 ? y : "";
      }).join("") : typeof e == "object" && e && e.text ? g = e.text : g = e, r.insertText(g, u, d);
    else {
      g = ae.from(m);
      const v = r.doc.resolve(u), y = v.node(), x = v.parentOffset === 0, S = y.isText || y.isTextblock, k = y.content.size > 0;
      x && S && k && h && (u = Math.max(0, u - 1)), r.replaceWith(u, d, m);
    }
    t.updateSelection && jc(r, r.steps.length - 1, -1), t.applyInputRules && r.setMeta("applyInputRules", {
      from: u,
      text: g
    }), t.applyPasteRules && r.setMeta("applyPasteRules", {
      from: u,
      text: g
    });
  }
  return !0;
};
function Wc(n) {
  for (let e = 0; e < n.edgeCount; e += 1) {
    const { type: t } = n.edge(e);
    if (t.isTextblock && !t.hasRequiredAttrs()) return t;
  }
  return null;
}
const Hp = (n = {}) => ({ tr: e, dispatch: t, editor: r }) => {
  const { pos: i, attrs: o, content: s, updateSelection: a = !0 } = n;
  let l;
  typeof i == "number" ? l = e.doc.resolve(i) : i ? l = i : l = e.selection.$from;
  const c = Wc(l.parent.contentMatchAt(l.index()));
  if (!c) return !1;
  const u = Object.keys(c.spec.attrs || {}), d = o ? Object.fromEntries(Object.entries(o).filter(([h]) => u.includes(h))) : {};
  let f;
  if (s) {
    const h = Jr(s, r.schema);
    f = c.createAndFill(d, h);
  } else f = c.createAndFill(d);
  return f ? (t && (e.insert(l.pos, f), a && jc(e, e.steps.length - 1, -1)), !0) : !1;
}, _p = () => ({ state: n, dispatch: e }) => Zh(n, e), jp = () => ({ state: n, dispatch: e }) => ep(n, e), Wp = () => ({ state: n, dispatch: e }) => Cc(n, e), qp = () => ({ state: n, dispatch: e }) => Tc(n, e), Vp = () => ({ state: n, dispatch: e, tr: t }) => {
  try {
    const r = Io(n.doc, n.selection.$from.pos, -1);
    return r == null ? !1 : (t.join(r, 2), e && e(t), !0);
  } catch {
    return !1;
  }
}, Yp = () => ({ state: n, dispatch: e, tr: t }) => {
  try {
    const r = Io(n.doc, n.selection.$from.pos, 1);
    return r == null ? !1 : (t.join(r, 2), e && e(t), !0);
  } catch {
    return !1;
  }
}, Up = () => ({ state: n, dispatch: e }) => Xh(n, e), Gp = () => ({ state: n, dispatch: e }) => Qh(n, e);
function qc() {
  return typeof navigator < "u" ? /Mac/.test(navigator.platform) : !1;
}
function Jp(n) {
  const e = n.split(/-(?!$)/);
  let t = e[e.length - 1];
  t === "Space" && (t = " ");
  let r, i, o, s;
  for (let a = 0; a < e.length - 1; a += 1) {
    const l = e[a];
    if (/^(cmd|meta|m)$/i.test(l)) s = !0;
    else if (/^a(lt)?$/i.test(l)) r = !0;
    else if (/^(c|ctrl|control)$/i.test(l)) i = !0;
    else if (/^s(hift)?$/i.test(l)) o = !0;
    else if (/^mod$/i.test(l))
      yo() || qc() ? s = !0 : i = !0;
    else throw new Error(`Unrecognized modifier name: ${l}`);
  }
  return r && (t = `Alt-${t}`), i && (t = `Ctrl-${t}`), s && (t = `Meta-${t}`), o && (t = `Shift-${t}`), t;
}
const Xp = (n) => ({ editor: e, view: t, tr: r, dispatch: i }) => {
  const o = Jp(n).split(/-(?!$)/), s = o.find((c) => ![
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
    t.someProp("handleKeyDown", (c) => c(t, a));
  });
  return l == null || l.steps.forEach((c) => {
    const u = c.map(r.mapping);
    u && i && r.maybeStep(u);
  }), !0;
};
function _s(n, e, t = {}) {
  const { from: r, to: i, empty: o } = n.selection, s = e ? Zt(e, n.schema) : null, a = [];
  n.doc.nodesBetween(r, i, (u, d) => {
    if (u.isText) return;
    const f = Math.max(r, d), h = Math.min(i, d + u.nodeSize);
    a.push({
      node: u,
      from: f,
      to: h
    });
  });
  const l = i - r, c = a.filter((u) => s ? s.name === u.node.type.name : !0).filter((u) => go(u.node.attrs, t, { strict: !1 }));
  return o ? !!c.length : c.reduce((u, d) => u + d.to - d.from, 0) >= l;
}
const Qp = (n, e = {}) => ({ state: t, dispatch: r }) => _s(t, Zt(n, t.schema), e) ? tp(t, r) : !1, Zp = () => ({ state: n, dispatch: e }) => $c(n, e), em = (n) => ({ state: e, dispatch: t }) => {
  const r = Zt(n, e.schema);
  return hp(r)(e, t);
}, tm = () => ({ state: n, dispatch: e }) => Ic(n, e);
function Vc(n, e) {
  return e.nodes[n] ? "node" : e.marks[n] ? "mark" : null;
}
function Pa(n, e) {
  const t = typeof e == "string" ? [e] : e;
  return Object.keys(n).reduce((r, i) => (t.includes(i) || (r[i] = n[i]), r), {});
}
const nm = (n, e) => ({ tr: t, state: r, dispatch: i }) => {
  let o = null, s = null;
  const a = Vc(typeof n == "string" ? n : n.name, r.schema);
  if (!a) return !1;
  a === "node" && (o = Zt(n, r.schema)), a === "mark" && (s = er(n, r.schema));
  let l = !1;
  return t.selection.ranges.forEach((c) => {
    r.doc.nodesBetween(c.$from.pos, c.$to.pos, (u, d) => {
      o && o === u.type && (l = !0, i && t.setNodeMarkup(d, void 0, Pa(u.attrs, e))), s && u.marks.length && u.marks.forEach((f) => {
        s === f.type && (l = !0, i && t.addMark(d, d + u.nodeSize, s.create(Pa(f.attrs, e))));
      });
    });
  }), l;
}, rm = () => ({ tr: n, dispatch: e }) => (e && n.scrollIntoView(), !0), im = () => ({ tr: n, dispatch: e }) => {
  if (e) {
    const t = new id(n.doc);
    n.setSelection(t);
  }
  return !0;
}, om = () => ({ state: n, dispatch: e }) => Ec(n, e), sm = () => ({ state: n, dispatch: e }) => Rc(n, e), am = () => ({ state: n, dispatch: e }) => op(n, e), lm = () => ({ state: n, dispatch: e }) => lp(n, e), cm = () => ({ state: n, dispatch: e }) => ap(n, e);
function um(n, e, t = {}, r = {}) {
  return Jr(n, e, {
    slice: !1,
    parseOptions: t,
    errorOnInvalidContent: r.errorOnInvalidContent
  });
}
const dm = (n, { errorOnInvalidContent: e, emitUpdate: t = !0, parseOptions: r = {} } = {}) => ({ editor: i, tr: o, dispatch: s, commands: a }) => {
  const { doc: l } = o;
  if (r.preserveWhitespace !== "full") {
    const c = um(n, i.schema, r, { errorOnInvalidContent: e ?? i.options.enableContentCheck });
    if (s) {
      const u = _c(c) ? c.content : [c];
      o.replaceWith(0, l.content.size, u).setMeta("preventUpdate", !t);
    }
    return !0;
  }
  return s && o.setMeta("preventUpdate", !t), a.insertContentAt({
    from: 0,
    to: l.content.size
  }, n, {
    parseOptions: r,
    errorOnInvalidContent: e ?? i.options.enableContentCheck
  });
};
function fm(n, e) {
  const t = er(e, n.schema), { from: r, to: i, empty: o } = n.selection, s = [];
  o ? (n.storedMarks && s.push(...n.storedMarks), s.push(...n.selection.$head.marks())) : n.doc.nodesBetween(r, i, (l) => {
    s.push(...l.marks);
  });
  const a = s.find((l) => l.type.name === t.name);
  return a ? { ...a.attrs } : {};
}
function hm(n, e) {
  const t = new Uh(n);
  return e.forEach((r) => {
    r.steps.forEach((i) => {
      t.step(i);
    });
  }), t;
}
function pm(n, e) {
  for (let t = n.depth; t > 0; t -= 1) {
    const r = n.node(t);
    if (e(r)) return {
      pos: t > 0 ? n.before(t) : 0,
      start: n.start(t),
      depth: t,
      node: r
    };
  }
}
function js(n) {
  return (e) => pm(e.$from, n);
}
function wi(n, e, t) {
  return n.config[e] === void 0 && n.parent ? wi(n.parent, e, t) : typeof n.config[e] == "function" ? n.config[e].bind({
    ...t,
    parent: n.parent ? wi(n.parent, e, t) : null
  }) : n.config[e];
}
function mm(n) {
  return typeof n == "function";
}
function ls(n, e = void 0, ...t) {
  return mm(n) ? e ? n.bind(e)(...t) : n(...t) : n;
}
function Yc(n) {
  return {
    baseExtensions: n.filter((e) => e.type === "extension"),
    nodeExtensions: n.filter((e) => e.type === "node"),
    markExtensions: n.filter((e) => e.type === "mark")
  };
}
function gm(n, e, t) {
  const { from: r, to: i } = e, { blockSeparator: o = `

`, textSerializers: s = {} } = t || {};
  let a = "";
  return n.nodesBetween(r, i, (l, c, u, d) => {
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
function ym(n) {
  return Object.fromEntries(Object.entries(n.nodes).filter(([, e]) => e.spec.toText).map(([e, t]) => [e, t.spec.toText]));
}
function vm(n, e = JSON.stringify) {
  const t = {};
  return n.filter((r) => {
    const i = e(r);
    return Object.prototype.hasOwnProperty.call(t, i) ? !1 : t[i] = !0;
  });
}
function bm(n) {
  const e = vm(n);
  return e.length === 1 ? e : e.filter((t, r) => !e.filter((i, o) => o !== r).some((i) => t.oldRange.from >= i.oldRange.from && t.oldRange.to <= i.oldRange.to && t.newRange.from >= i.newRange.from && t.newRange.to <= i.newRange.to));
}
function xm(n) {
  const { mapping: e, steps: t } = n, r = [];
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
      const { from: a, to: l } = t[o];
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
  }), bm(r);
}
function to(n, e, t) {
  return Object.fromEntries(Object.entries(t).filter(([r]) => {
    const i = n.find((o) => o.type === e && o.name === r);
    return i ? i.attribute.keepOnSplit : !1;
  }));
}
function wm(n, e, t = {}) {
  const { empty: r, ranges: i } = n.selection, o = e ? er(e, n.schema) : null;
  if (r) return !!(n.storedMarks || n.selection.$from.marks()).filter((u) => o ? o.name === u.type.name : !0).find((u) => go(u.attrs, t, { strict: !1 }));
  let s = 0;
  const a = [];
  if (i.forEach(({ $from: u, $to: d }) => {
    const f = u.pos, h = d.pos;
    n.doc.nodesBetween(f, h, (m, g) => {
      if (o && m.inlineContent && !m.type.allowsMarkType(o)) return !1;
      if (!m.isText && !m.marks.length) return;
      const v = Math.max(f, g), y = Math.min(h, g + m.nodeSize), x = y - v;
      s += x, a.push(...m.marks.map((S) => ({
        mark: S,
        from: v,
        to: y
      })));
    });
  }), s === 0) return !1;
  const l = a.filter((u) => o ? o.name === u.mark.type.name : !0).filter((u) => go(u.mark.attrs, t, { strict: !1 })).reduce((u, d) => u + d.to - d.from, 0), c = a.filter((u) => o ? u.mark.type !== o && u.mark.type.excludes(o) : !0).reduce((u, d) => u + d.to - d.from, 0);
  return (l > 0 ? l + c : l) >= s;
}
function qo(n, e) {
  const { nodeExtensions: t } = Yc(e), r = t.find((o) => o.name === n);
  if (!r) return !1;
  const i = ls(wi(r, "group", {
    name: r.name,
    options: r.options,
    storage: r.storage
  }));
  return typeof i != "string" ? !1 : i.split(" ").includes("list");
}
function Uc(n, { checkChildren: e = !0, ignoreWhitespace: t = !1 } = {}) {
  if (t) {
    if (n.type.name === "hardBreak") return !0;
    if (n.isText) {
      var r;
      return !/\S/.test((r = n.text) !== null && r !== void 0 ? r : "");
    }
  }
  if (n.isText) return !n.text;
  if (n.isAtom || n.isLeaf) return !1;
  if (n.content.childCount === 0) return !0;
  if (e) {
    let i = !0;
    return n.content.forEach((o) => {
      i !== !1 && (Uc(o, {
        ignoreWhitespace: t,
        checkChildren: e
      }) || (i = !1));
    }), i;
  }
  return !1;
}
function km(n, e, t) {
  const { selection: r } = e;
  let i = null;
  if (Bc(r) && (i = r.$cursor), i) {
    var o;
    const a = (o = n.storedMarks) !== null && o !== void 0 ? o : i.marks();
    return i.parent.type.allowsMarkType(t) && (!!t.isInSet(a) || !a.some((l) => l.type.excludes(t)));
  }
  const { ranges: s } = r;
  return s.some(({ $from: a, $to: l }) => {
    let c = a.depth === 0 ? n.doc.inlineContent && n.doc.type.allowsMarkType(t) : !1;
    return n.doc.nodesBetween(a.pos, l.pos, (u, d, f) => {
      if (c) return !1;
      if (u.isInline) {
        const h = !f || f.type.allowsMarkType(t), m = !!t.isInSet(u.marks) || !u.marks.some((g) => g.type.excludes(t));
        c = h && m;
      }
      return !c;
    }), c;
  });
}
const Sm = (n, e = {}) => ({ tr: t, state: r, dispatch: i }) => {
  const { selection: o } = t, { empty: s, ranges: a } = o, l = er(n, r.schema);
  if (i)
    if (s) {
      const c = fm(r, l);
      t.addStoredMark(l.create({
        ...c,
        ...e
      }));
    } else a.forEach((c) => {
      const u = c.$from.pos, d = c.$to.pos;
      r.doc.nodesBetween(u, d, (f, h) => {
        const m = Math.max(h, u), g = Math.min(h + f.nodeSize, d);
        f.marks.find((v) => v.type === l) ? f.marks.forEach((v) => {
          l === v.type && t.addMark(m, g, l.create({
            ...v.attrs,
            ...e
          }));
        }) : t.addMark(m, g, l.create(e));
      });
    });
  return km(r, t, l);
}, Cm = (n, e) => ({ tr: t }) => (t.setMeta(n, e), !0), Nm = (n, e = {}) => ({ state: t, dispatch: r, chain: i }) => {
  const o = Zt(n, t.schema);
  let s;
  return t.selection.$anchor.sameParent(t.selection.$head) && (s = t.selection.$anchor.parent.attrs), o.isTextblock ? i().command(({ commands: a }) => Aa(o, {
    ...s,
    ...e
  })(t) ? !0 : a.clearNodes()).command(({ state: a }) => Aa(o, {
    ...s,
    ...e
  })(a, r)).run() : (console.warn('[tiptap warn]: Currently "setNode()" only supports text block nodes.'), !1);
}, Em = (n) => ({ tr: e, dispatch: t }) => {
  if (t) {
    const { doc: r } = e, i = ur(n, 0, r.content.size), o = Vr.create(r, i);
    e.setSelection(o);
  }
  return !0;
}, Mm = (n, e) => ({ tr: t, state: r, dispatch: i }) => {
  const { selection: o } = r;
  let s, a;
  return typeof e == "number" ? (s = e, a = e) : e && "from" in e && "to" in e ? (s = e.from, a = e.to) : (s = o.from, a = o.to), i && t.doc.nodesBetween(s, a, (l, c) => {
    l.isText || t.setNodeMarkup(c, void 0, {
      ...l.attrs,
      dir: n
    });
  }), !0;
}, Tm = (n) => ({ tr: e, dispatch: t }) => {
  if (t) {
    const { doc: r } = e, { from: i, to: o } = typeof n == "number" ? {
      from: n,
      to: n
    } : n, s = wn.atStart(r).from, a = wn.atEnd(r).to, l = ur(i, s, a), c = ur(o, s, a), u = wn.create(r, l, c);
    e.setSelection(u);
  }
  return !0;
}, Rm = (n) => ({ state: e, dispatch: t }) => {
  const r = Zt(n, e.schema);
  return gp(r)(e, t);
};
function za(n, e) {
  const t = n.storedMarks || n.selection.$to.parentOffset && n.selection.$from.marks();
  if (t) {
    const r = t.filter((i) => e == null ? void 0 : e.includes(i.type.name));
    n.tr.ensureMarks(r);
  }
}
const Im = ({ keepMarks: n = !0 } = {}) => ({ tr: e, state: t, dispatch: r, editor: i }) => {
  const { selection: o, doc: s } = e, { $from: a, $to: l } = o, c = i.extensionManager.attributes, u = to(c, a.node().type.name, a.node().attrs);
  if (o instanceof Vr && o.node.isBlock)
    return !a.parentOffset || !Bn(s, a.pos) ? !1 : (r && (n && za(t, i.extensionManager.splittableMarks), e.split(a.pos).scrollIntoView()), !0);
  if (!a.parent.isBlock) return !1;
  const d = l.parentOffset === l.parent.content.size, f = a.depth === 0 ? void 0 : Wc(a.node(-1).contentMatchAt(a.indexAfter(-1)));
  let h = d && f ? [{
    type: f,
    attrs: u
  }] : void 0, m = Bn(e.doc, e.mapping.map(a.pos), 1, h);
  if (!h && !m && Bn(e.doc, e.mapping.map(a.pos), 1, f ? [{ type: f }] : void 0) && (m = !0, h = f ? [{
    type: f,
    attrs: u
  }] : void 0), r) {
    if (m && (o instanceof wn && e.deleteSelection(), e.split(e.mapping.map(a.pos), 1, h), f && !d && !a.parentOffset && a.parent.type !== f)) {
      const g = e.mapping.map(a.before()), v = e.doc.resolve(g);
      a.node(-1).canReplaceWith(v.index(), v.index() + 1, f) && e.setNodeMarkup(e.mapping.map(a.before()), f);
    }
    n && za(t, i.extensionManager.splittableMarks), e.scrollIntoView();
  }
  return m;
}, Am = (n, e = {}) => ({ tr: t, state: r, dispatch: i, editor: o }) => {
  const s = Zt(n, r.schema), { $from: a, $to: l } = r.selection, c = r.selection.node;
  if (c && c.isBlock || a.depth < 2 || !a.sameParent(l)) return !1;
  const u = a.node(-1);
  if (u.type !== s) return !1;
  const d = o.extensionManager.attributes;
  if (a.parent.content.size === 0 && a.node(-1).childCount === a.indexAfter(-1)) {
    if (a.depth === 2 || a.node(-3).type !== s || a.index(-2) !== a.node(-2).childCount - 1) return !1;
    if (i) {
      var f;
      let y = ae.empty;
      const x = a.index(-1) ? 1 : a.index(-2) ? 2 : 3;
      for (let M = a.depth - x; M >= a.depth - 3; M -= 1) y = ae.from(a.node(M).copy(y));
      const S = a.indexAfter(-1) < a.node(-2).childCount ? 1 : a.indexAfter(-2) < a.node(-3).childCount ? 2 : 3, k = {
        ...to(d, a.node().type.name, a.node().attrs),
        ...e
      }, E = ((f = s.contentMatch.defaultType) === null || f === void 0 ? void 0 : f.createAndFill(k)) || void 0;
      y = y.append(ae.from(s.createAndFill(null, E) || void 0));
      const C = a.before(a.depth - (x - 1));
      t.replace(C, a.after(-S), new Ne(y, 4 - x, 0));
      let F = -1;
      t.doc.nodesBetween(C, t.doc.content.size, (M, w) => {
        if (F > -1) return !1;
        M.isTextblock && M.content.size === 0 && (F = w + 1);
      }), F > -1 && t.setSelection(wn.near(t.doc.resolve(F))), t.scrollIntoView();
    }
    return !0;
  }
  const h = l.pos === a.end() ? u.contentMatchAt(0).defaultType : null, m = {
    ...to(d, u.type.name, u.attrs),
    ...e
  }, g = {
    ...to(d, a.node().type.name, a.node().attrs),
    ...e
  };
  t.delete(a.pos, l.pos);
  const v = h ? [{
    type: s,
    attrs: m
  }, {
    type: h,
    attrs: g
  }] : [{
    type: s,
    attrs: m
  }];
  if (!Bn(t.doc, a.pos, 2)) return !1;
  if (i) {
    const { selection: y, storedMarks: x } = r, { splittableMarks: S } = o.extensionManager, k = x || y.$to.parentOffset && y.$from.marks();
    if (t.split(a.pos, 2, v).scrollIntoView(), !k || !i) return !0;
    const E = k.filter((C) => S.includes(C.type.name));
    t.ensureMarks(E);
  }
  return !0;
};
function Oa(n) {
  return !n || n === "1" ? null : n;
}
function Gc(n, e) {
  return Oa(n) === Oa(e);
}
const Vo = (n, e) => {
  const t = js((o) => o.type === e)(n.selection);
  if (!t) return !0;
  const r = n.doc.resolve(Math.max(0, t.pos - 1)).before(t.depth);
  if (r === void 0) return !0;
  const i = n.doc.nodeAt(r);
  return !(t.node.type === (i == null ? void 0 : i.type) && xr(n.doc, t.pos)) || !Gc(t.node.attrs.type, i == null ? void 0 : i.attrs.type) || n.join(t.pos), !0;
}, Yo = (n, e) => {
  const t = js((o) => o.type === e)(n.selection);
  if (!t) return !0;
  const r = n.doc.resolve(t.start).after(t.depth);
  if (r === void 0) return !0;
  const i = n.doc.nodeAt(r);
  return !(t.node.type === (i == null ? void 0 : i.type) && xr(n.doc, r)) || !Gc(t.node.attrs.type, i == null ? void 0 : i.attrs.type) || n.join(r), !0;
};
function $m(n) {
  const e = n.doc, t = e.firstChild;
  if (!t) return null;
  const r = e.resolve(1), i = e.resolve(t.nodeSize - 1);
  return wn.between(r, i);
}
const Dm = (n, e, t, r = {}) => ({ editor: i, tr: o, state: s, dispatch: a, chain: l, commands: c, can: u }) => {
  const { extensions: d, splittableMarks: f } = i.extensionManager, h = Zt(n, s.schema), m = Zt(e, s.schema), { selection: g, storedMarks: v } = s, { $from: y, $to: x } = g, S = y.blockRange(x), k = v || g.$to.parentOffset && g.$from.marks();
  if (!S) return !1;
  const E = js((q) => qo(q.type.name, d))(g), C = g.from === 0 && g.to === s.doc.content.size, F = s.doc.content.content, M = F.length === 1 ? F[0] : null, w = C && M && qo(M.type.name, d) ? {
    node: M,
    pos: 0
  } : null, A = E ?? w, D = !!E && S.depth >= 1 && S.depth - E.depth <= 1, $ = !!w;
  if ((D || $) && A) {
    if (A.node.type === h)
      return C && $ ? l().command(({ tr: q, dispatch: _ }) => {
        const oe = $m(q);
        return oe ? (q.setSelection(oe), _ && _(q), !0) : !1;
      }).liftListItem(m).run() : c.liftListItem(m);
    if (qo(A.node.type.name, d) && h.validContent(A.node.content)) return l().command(() => (o.setNodeMarkup(A.pos, h), !0)).command(() => Vo(o, h)).command(() => Yo(o, h)).run();
  }
  return !t || !k || !a ? l().command(() => u().wrapInList(h, r) ? !0 : c.clearNodes()).wrapInList(h, r).command(() => Vo(o, h)).command(() => Yo(o, h)).run() : l().command(() => {
    const q = u().wrapInList(h, r), _ = k.filter((oe) => f.includes(oe.type.name));
    return o.ensureMarks(_), q ? !0 : c.clearNodes();
  }).wrapInList(h, r).command(() => Vo(o, h)).command(() => Yo(o, h)).run();
}, Lm = (n, e = {}, t = {}) => ({ state: r, commands: i }) => {
  const { extendEmptyMarkRange: o = !1 } = t, s = er(n, r.schema);
  return wm(r, s, e) ? i.unsetMark(s, { extendEmptyMarkRange: o }) : i.setMark(s, e);
}, Pm = (n, e, t = {}) => ({ state: r, commands: i }) => {
  const o = Zt(n, r.schema), s = Zt(e, r.schema), a = _s(r, o, t);
  let l;
  return r.selection.$anchor.sameParent(r.selection.$head) && (l = r.selection.$anchor.parent.attrs), a ? i.setNode(s, l) : i.setNode(o, {
    ...l,
    ...t
  });
}, zm = (n, e = {}) => ({ state: t, commands: r }) => {
  const i = Zt(n, t.schema);
  return _s(t, i, e) ? r.lift(i) : r.wrapIn(i, e);
}, Om = () => ({ state: n, dispatch: e }) => {
  const t = n.plugins;
  for (let r = 0; r < t.length; r += 1) {
    const i = t[r];
    let o;
    if (i.spec.isInputRules && (o = i.getState(n))) {
      if (e) {
        const s = n.tr, a = o.transform;
        for (let l = a.steps.length - 1; l >= 0; l -= 1) s.step(a.steps[l].invert(a.docs[l]));
        if (o.text) {
          const l = s.doc.resolve(o.from).marks();
          s.replaceWith(o.from, o.to, n.schema.text(o.text, l));
        } else s.delete(o.from, o.to);
      }
      return !0;
    }
  }
  return !1;
}, Fm = (n = {}) => ({ tr: e, dispatch: t, editor: r }) => {
  const { ignoreClearable: i = !1 } = n, { selection: o } = e, { empty: s, ranges: a } = o;
  if (s) return !0;
  const { nonClearableMarks: l } = r.extensionManager;
  if (t) {
    const c = Object.values(r.schema.marks).filter((u) => i || !l.includes(u.name));
    a.forEach((u) => {
      for (const d of c) e.removeMark(u.$from.pos, u.$to.pos, d);
    });
  }
  return !0;
}, Bm = (n, e = {}) => ({ tr: t, state: r, dispatch: i }) => {
  const { extendEmptyMarkRange: o = !1 } = e, { selection: s } = t, a = er(n, r.schema), { $from: l, empty: c, ranges: u } = s;
  if (!i) return !0;
  if (c && o) {
    var d;
    let { from: f, to: h } = s;
    const m = Fc(l, a, (d = l.marks().find((g) => g.type === a)) === null || d === void 0 ? void 0 : d.attrs);
    m && (f = m.from, h = m.to), t.removeMark(f, h, a);
  } else u.forEach((f) => {
    t.removeMark(f.$from.pos, f.$to.pos, a);
  });
  return t.removeStoredMark(a), !0;
}, Km = (n) => ({ tr: e, state: t, dispatch: r }) => {
  const { selection: i } = t;
  let o, s;
  return typeof n == "number" ? (o = n, s = n) : n && "from" in n && "to" in n ? (o = n.from, s = n.to) : (o = i.from, s = i.to), r && e.doc.nodesBetween(o, s, (a, l) => {
    if (a.isText) return;
    const c = { ...a.attrs };
    delete c.dir, e.setNodeMarkup(l, void 0, c);
  }), !0;
}, Hm = (n, e = {}) => ({ tr: t, state: r, dispatch: i }) => {
  let o = null, s = null;
  const a = Vc(typeof n == "string" ? n : n.name, r.schema);
  if (!a) return !1;
  a === "node" && (o = Zt(n, r.schema)), a === "mark" && (s = er(n, r.schema));
  let l = !1;
  return t.selection.ranges.forEach((c) => {
    const u = c.$from.pos, d = c.$to.pos;
    let f, h, m, g;
    t.selection.empty ? r.doc.nodesBetween(u, d, (v, y) => {
      o && o === v.type && (l = !0, m = Math.max(y, u), g = Math.min(y + v.nodeSize, d), f = y, h = v);
    }) : r.doc.nodesBetween(u, d, (v, y) => {
      y < u && o && o === v.type && (l = !0, m = Math.max(y, u), g = Math.min(y + v.nodeSize, d), f = y, h = v), y >= u && y <= d && (o && o === v.type && (l = !0, i && t.setNodeMarkup(y, void 0, {
        ...v.attrs,
        ...e
      })), s && v.marks.length && v.marks.forEach((x) => {
        if (s === x.type && (l = !0, i)) {
          const S = Math.max(y, u), k = Math.min(y + v.nodeSize, d);
          t.addMark(S, k, s.create({
            ...x.attrs,
            ...e
          }));
        }
      }));
    }), h && (f !== void 0 && i && t.setNodeMarkup(f, void 0, {
      ...h.attrs,
      ...e
    }), s && h.marks.length && h.marks.forEach((v) => {
      s === v.type && i && t.addMark(m, g, s.create({
        ...v.attrs,
        ...e
      }));
    }));
  }), l;
}, _m = new Tn("__tiptap_decorations__"), jm = (n) => ({ tr: e, dispatch: t }) => (t && e.setMeta(_m, {
  type: "force",
  name: n
}), !0), Wm = (n, e = {}) => ({ state: t, dispatch: r }) => {
  const i = Zt(n, t.schema);
  return cp(i, e)(t, r);
}, qm = (n, e = {}) => ({ state: t, dispatch: r }) => {
  const i = Zt(n, t.schema);
  return up(i, e)(t, r);
};
var Vm = /* @__PURE__ */ rh({
  blur: () => vp,
  clearContent: () => bp,
  clearNodes: () => xp,
  command: () => wp,
  createParagraphNear: () => kp,
  cut: () => Sp,
  deleteCurrentNode: () => Cp,
  deleteNode: () => Np,
  deleteRange: () => Ep,
  deleteSelection: () => Rp,
  enter: () => Ip,
  exitCode: () => Ap,
  extendMarkRange: () => Dp,
  first: () => Lp,
  focus: () => Op,
  forEach: () => Fp,
  insertContent: () => Bp,
  insertContentAt: () => Kp,
  insertDefaultBlock: () => Hp,
  joinBackward: () => Wp,
  joinDown: () => jp,
  joinForward: () => qp,
  joinItemBackward: () => Vp,
  joinItemForward: () => Yp,
  joinTextblockBackward: () => Up,
  joinTextblockForward: () => Gp,
  joinUp: () => _p,
  keyboardShortcut: () => Xp,
  lift: () => Qp,
  liftEmptyBlock: () => Zp,
  liftListItem: () => em,
  newlineInCode: () => tm,
  resetAttributes: () => nm,
  scrollIntoView: () => rm,
  selectAll: () => im,
  selectNodeBackward: () => om,
  selectNodeForward: () => sm,
  selectParentNode: () => am,
  selectTextblockEnd: () => lm,
  selectTextblockStart: () => cm,
  setContent: () => dm,
  setMark: () => Sm,
  setMeta: () => Cm,
  setNode: () => Nm,
  setNodeSelection: () => Em,
  setTextDirection: () => Mm,
  setTextSelection: () => Tm,
  sinkListItem: () => Rm,
  splitBlock: () => Im,
  splitListItem: () => Am,
  toggleList: () => Dm,
  toggleMark: () => Lm,
  toggleNode: () => Pm,
  toggleWrap: () => zm,
  undoInputRule: () => Om,
  unsetAllMarks: () => Fm,
  unsetMark: () => Bm,
  unsetTextDirection: () => Km,
  updateAttributes: () => Hm,
  updateDecorations: () => jm,
  wrapIn: () => Wm,
  wrapInList: () => qm
});
typeof process < "u" && process.env.NODE_ENV;
function Ym(n) {
  return Object.prototype.toString.call(n).slice(8, -1);
}
function Ui(n) {
  return Ym(n) !== "Object" ? !1 : n.constructor === Object && Object.getPrototypeOf(n) === Object.prototype;
}
function Jc(n, e) {
  const t = { ...n };
  return Ui(n) && Ui(e) && Object.keys(e).forEach((r) => {
    Ui(e[r]) && Ui(n[r]) ? t[r] = Jc(n[r], e[r]) : t[r] = e[r];
  }), t;
}
var Xc = class {
  constructor(n = {}) {
    this.type = "extendable", this.parent = null, this.child = null, this.name = "", this.config = { name: this.name }, this.config = {
      ...this.config,
      ...n
    }, this.name = this.config.name;
  }
  get options() {
    return { ...ls(wi(this, "addOptions", { name: this.name })) };
  }
  get storage() {
    return { ...ls(wi(this, "addStorage", {
      name: this.name,
      options: this.options
    })) };
  }
  configure(n = {}) {
    const e = this.extend({
      ...this.config,
      addOptions: () => Jc(this.options, n)
    });
    return e.name = this.name, e.parent = this.parent, this.child = null, e;
  }
  extend(n = {}) {
    const e = new this.constructor({
      ...this.config,
      ...n
    });
    return e.parent = this, this.child = e, e.name = "name" in n ? n.name : e.parent.name, e;
  }
}, Um = class Qc extends Xc {
  constructor(...e) {
    super(...e), this.type = "mark";
  }
  /**
  * Create a new Mark instance
  * @param config - Mark configuration object or a function that returns a configuration object
  */
  static create(e = {}) {
    const t = typeof e == "function" ? e() : e;
    return new Qc(t);
  }
  static handleExit({ editor: e, mark: t }) {
    const { tr: r } = e.state, i = e.state.selection.$from;
    if (i.pos === i.end()) {
      const o = i.marks();
      if (!o.find((a) => (a == null ? void 0 : a.type.name) === t.name)) return !1;
      const s = o.find((a) => (a == null ? void 0 : a.type.name) === t.name);
      return s && r.removeStoredMark(s), r.insertText(" ", i.pos), e.view.dispatch(r), !0;
    }
    return !1;
  }
  configure(e) {
    return super.configure(e);
  }
  extend(e) {
    const t = typeof e == "function" ? e() : e;
    return super.extend(t);
  }
}, Sn = class Zc extends Xc {
  constructor(...e) {
    super(...e), this.type = "extension";
  }
  /**
  * Create a new Extension instance
  * @param config - Extension configuration object or a function that returns a configuration object
  */
  static create(e = {}) {
    const t = typeof e == "function" ? e() : e;
    return new Zc(t);
  }
  configure(e) {
    return super.configure(e);
  }
  extend(e) {
    const t = typeof e == "function" ? e() : e;
    return super.extend(t);
  }
};
Sn.create({
  name: "clipboardTextSerializer",
  addOptions() {
    return { blockSeparator: void 0 };
  },
  addProseMirrorPlugins() {
    return [new Hn({
      key: new Tn("clipboardTextSerializer"),
      props: { clipboardTextSerializer: () => {
        const { editor: n } = this, { state: e, schema: t } = n, { doc: r, selection: i } = e, o = ym(t), { blockSeparator: s } = this.options, a = {
          ...s !== void 0 ? { blockSeparator: s } : {},
          textSerializers: o
        };
        return [...i.ranges].sort((l, c) => l.$from.pos - c.$from.pos).map(({ $from: l, $to: c }) => gm(r, {
          from: l.pos,
          to: c.pos
        }, a)).join(s ?? `

`);
      } }
    })];
  }
});
Sn.create({
  name: "commands",
  addCommands() {
    return { ...Vm };
  }
});
Sn.create({
  name: "delete",
  onUpdate({ transaction: n, appendedTransactions: e }) {
    var t, r;
    const i = () => {
      var o, s, a;
      if ((o = (s = this.editor.options.coreExtensionOptions) === null || s === void 0 || (s = s.delete) === null || s === void 0 || (a = s.filterTransaction) === null || a === void 0 ? void 0 : a.call(s, n)) !== null && o !== void 0 ? o : n.getMeta("y-sync$")) return;
      const l = hm(n.before, [n, ...e]);
      xm(l).forEach((u) => {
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
            transaction: n,
            combinedTransform: l
          });
        });
      });
      const c = l.mapping;
      l.steps.forEach((u, d) => {
        if (u instanceof Nn) {
          var f, h;
          const m = c.slice(d).map(u.from, -1), g = c.slice(d).map(u.to), v = c.invert().map(m, -1), y = c.invert().map(g), x = m > 0 ? (f = l.doc.nodeAt(m - 1)) === null || f === void 0 ? void 0 : f.marks.some((k) => k.eq(u.mark)) : !1, S = (h = l.doc.nodeAt(g)) === null || h === void 0 ? void 0 : h.marks.some((k) => k.eq(u.mark));
          this.editor.emit("delete", {
            type: "mark",
            mark: u.mark,
            from: u.from,
            to: u.to,
            deletedRange: {
              from: v,
              to: y
            },
            newRange: {
              from: m,
              to: g
            },
            partial: !!(S || x),
            editor: this.editor,
            transaction: n,
            combinedTransform: l
          });
        }
      });
    };
    !((t = (r = this.editor.options.coreExtensionOptions) === null || r === void 0 || (r = r.delete) === null || r === void 0 ? void 0 : r.async) !== null && t !== void 0) || t ? setTimeout(i, 0) : i();
  }
});
Sn.create({
  name: "drop",
  addProseMirrorPlugins() {
    return [new Hn({
      key: new Tn("tiptapDrop"),
      props: { handleDrop: (n, e, t, r) => {
        this.editor.emit("drop", {
          editor: this.editor,
          event: e,
          slice: t,
          moved: r
        });
      } }
    })];
  }
});
Sn.create({
  name: "editable",
  addProseMirrorPlugins() {
    return [new Hn({
      key: new Tn("editable"),
      props: { editable: () => this.editor.options.editable }
    })];
  }
});
const Gm = new Tn("focusEvents");
Sn.create({
  name: "focusEvents",
  addProseMirrorPlugins() {
    const { editor: n } = this;
    return [new Hn({
      key: Gm,
      props: { handleDOMEvents: {
        focus: (e, t) => {
          n.isFocused = !0;
          const r = n.state.tr.setMeta("focus", { event: t }).setMeta("addToHistory", !1);
          return e.dispatch(r), !1;
        },
        blur: (e, t) => {
          n.isFocused = !1;
          const r = n.state.tr.setMeta("blur", { event: t }).setMeta("addToHistory", !1);
          return e.dispatch(r), !1;
        }
      } }
    })];
  }
});
Sn.create({
  name: "keymap",
  addKeyboardShortcuts() {
    const n = () => this.editor.commands.first(({ commands: s }) => [
      () => s.undoInputRule(),
      () => s.command(({ tr: a }) => {
        const { selection: l, doc: c } = a, { empty: u, $anchor: d } = l, { pos: f, parent: h } = d, m = d.parent.isTextblock && f > 0 ? a.doc.resolve(f - 1) : d, g = m.parent.type.spec.isolating, v = d.pos - d.parentOffset, y = g && m.parent.childCount === 1 ? v === d.pos : Fr.atStart(c).from === f;
        return !u || !h.type.isTextblock || h.textContent.length || !y || y && d.parent.type.name === "paragraph" ? !1 : s.clearNodes();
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
      Backspace: n,
      "Mod-Backspace": n,
      "Shift-Backspace": n,
      Delete: e,
      "Mod-Delete": e,
      "Mod-a": () => this.editor.commands.selectAll()
    }, i = { ...r }, o = {
      ...r,
      "Ctrl-h": n,
      "Alt-Backspace": n,
      "Ctrl-d": e,
      "Ctrl-Alt-Backspace": e,
      "Alt-Delete": e,
      "Alt-d": e,
      "Ctrl-a": () => this.editor.commands.selectTextblockStart(),
      "Ctrl-e": () => this.editor.commands.selectTextblockEnd()
    };
    return yo() || qc() ? o : i;
  },
  addProseMirrorPlugins() {
    return [new Hn({
      key: new Tn("clearDocument"),
      appendTransaction: (n, e, t) => {
        if (n.some((h) => h.getMeta("composition"))) return;
        const r = n.some((h) => h.docChanged) && !e.doc.eq(t.doc), i = n.some((h) => h.getMeta("preventClearDocument"));
        if (!r || i) return;
        const { empty: o, from: s, to: a } = e.selection, l = Fr.atStart(e.doc).from, c = Fr.atEnd(e.doc).to;
        if (o || !(s === l && a === c) || !Uc(t.doc)) return;
        const u = t.tr, d = Pc({
          state: t,
          transaction: u
        }), { commands: f } = new yp({
          editor: this.editor,
          state: d
        });
        if (f.clearNodes(), !!u.steps.length)
          return u;
      }
    })];
  }
});
Sn.create({
  name: "paste",
  addProseMirrorPlugins() {
    return [new Hn({
      key: new Tn("tiptapPaste"),
      props: { handlePaste: (n, e, t) => {
        this.editor.emit("paste", {
          editor: this.editor,
          event: e,
          slice: t
        });
      } }
    })];
  }
});
Sn.create({
  name: "tabindex",
  addOptions() {
    return { value: void 0 };
  },
  addProseMirrorPlugins() {
    return [new Hn({
      key: new Tn("tabindex"),
      props: { attributes: () => {
        var n;
        return !this.editor.isEditable && this.options.value === void 0 ? {} : { tabindex: (n = this.options.value) !== null && n !== void 0 ? n : "0" };
      } }
    })];
  }
});
Sn.create({
  name: "textDirection",
  addOptions() {
    return { direction: void 0 };
  },
  addGlobalAttributes() {
    if (!this.options.direction) return [];
    const { nodeExtensions: n } = Yc(this.extensions);
    return [{
      types: n.filter((e) => e.name !== "text").map((e) => e.name),
      attributes: { dir: {
        default: this.options.direction,
        parseHTML: (e) => {
          const t = e.getAttribute("dir");
          return t && (t === "ltr" || t === "rtl" || t === "auto") ? t : this.options.direction;
        },
        renderHTML: (e) => e.dir ? { dir: e.dir } : {}
      } }
    }];
  },
  addProseMirrorPlugins() {
    return [new Hn({
      key: new Tn("textDirection"),
      props: { attributes: () => {
        const n = this.options.direction;
        return n ? { dir: n } : {};
      } }
    })];
  }
});
const Jm = /* @__PURE__ */ new Set(["b", "strong", "i", "em", "u", "s", "strike", "br", "div", "p", "span", "a"]), Xm = /* @__PURE__ */ new Set([
  "font-family",
  "font-size",
  "font-weight",
  "font-style",
  "text-decoration",
  "text-align",
  "color"
]), Qm = /^(https?:\/\/|mailto:)/i;
function Zm(n) {
  if (!n) return "";
  const e = [];
  for (const t of n.split(";")) {
    const r = t.indexOf(":");
    if (r < 0) continue;
    const i = t.slice(0, r).trim().toLowerCase(), o = t.slice(r + 1).trim();
    Xm.has(i) && o && e.push(`${i}: ${o}`);
  }
  return e.join("; ");
}
function cs(n) {
  if (n.nodeType === Node.TEXT_NODE) return n;
  if (n.nodeType !== Node.ELEMENT_NODE) return document.createTextNode("");
  const e = n, t = e.tagName.toLowerCase(), r = () => {
    const a = document.createDocumentFragment();
    for (const l of Array.from(e.childNodes)) a.appendChild(cs(l));
    return a;
  };
  if (!Jm.has(t)) return r();
  if (t === "a") {
    const a = e.getAttribute("href") || "";
    if (!Qm.test(a)) return r();
  }
  const i = document.createElement(t), o = e.getAttribute("style"), s = Zm(o || "");
  if (s && i.setAttribute("style", s), t === "span") {
    const a = e.getAttribute("data-text-style");
    a && i.setAttribute("data-text-style", a);
  }
  if (t === "a") {
    i.setAttribute("href", e.getAttribute("href"));
    const a = e.getAttribute("target"), l = e.getAttribute("rel");
    a && i.setAttribute("target", a), l && i.setAttribute("rel", l);
  }
  for (const a of Array.from(e.childNodes)) i.appendChild(cs(a));
  return i;
}
function eu(n) {
  return n.replace(/&nbsp;/g, " ").replace(/\u00A0/g, " ");
}
function eg(n) {
  const e = eu(n);
  if (!e || !e.includes("<")) return e;
  const t = document.createElement("template");
  t.innerHTML = e;
  const r = document.createDocumentFragment();
  for (const s of Array.from(t.content.childNodes)) r.appendChild(cs(s));
  const i = document.createElement("div");
  return i.appendChild(r), i.innerHTML.replace(/<strong(\s|>)/gi, "<b$1").replace(/<\/strong>/gi, "</b>").replace(/<em(\s|>)/gi, "<i$1").replace(/<\/em>/gi, "</i>").replace(/<p([^>]*)><\/p>/gi, "<p$1><br></p>");
}
function _v(n) {
  const e = eu(n);
  if (!e || !e.includes("<")) return e;
  const t = document.createElement("template");
  return t.innerHTML = e, (t.content.textContent || "").replace(/\u00A0/g, " ").replace(/[ \t]+\n/g, `
`).replace(/\n{3,}/g, `

`).trim();
}
function jv(n) {
  return n.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
function tg(n) {
  return n.replace(/<span data-type="token"[^>]*>\{\{([^{}]+)\}\}<\/span>/g, "{{$1}}");
}
function Fa(n) {
  return n.replace(/\{\{([^{}]+)\}\}/g, (e, t) => `<span data-type="token" data-field="${t}">{{${t}}}</span>`);
}
const ng = { text: "#52525b" }, rg = ({ node: n, selected: e, extension: t, editor: r, view: i, getPos: o }) => {
  var f;
  const s = n.attrs.field ?? "", a = t.options, l = ((f = a.resolve) == null ? void 0 : f.call(a, s)) ?? null, c = (l == null ? void 0 : l.color) ?? ng, u = (l == null ? void 0 : l.label) ?? `{{${s}}}`, d = l == null ? void 0 : l.nested;
  return /* @__PURE__ */ p(
    td,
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
        var y;
        if (h.button !== 0 || !r.isEditable) return;
        h.preventDefault(), r.isFocused || r.commands.focus();
        const m = typeof o == "function" ? o() : null;
        if (m == null) return;
        const g = i.state.doc.resolve(m), v = g.nodeAfter;
        v && Vr.isSelectable(v) && i.dispatch(i.state.tr.setSelection(new Vr(g))), (y = a.onTokenClick) == null || y.call(a, s, h.currentTarget.getBoundingClientRect(), m);
      },
      children: d ? /* @__PURE__ */ p("span", { className: "rt-token-nested", children: u }) : u
    }
  );
}, ig = md.extend({
  name: "token",
  selectable: !0,
  addOptions() {
    var n;
    return {
      ...(n = this.parent) == null ? void 0 : n.call(this),
      resolve: null,
      onTokenClick: null
    };
  },
  addNodeView() {
    return ed(rg);
  },
  addAttributes() {
    return {
      field: {
        default: null,
        parseHTML: (n) => n.getAttribute("data-field"),
        renderHTML: (n) => n.field ? { "data-field": n.field } : {}
      },
      label: {
        default: null,
        parseHTML: (n) => n.getAttribute("data-label"),
        renderHTML: (n) => n.label ? { "data-label": n.label } : {}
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
  renderHTML({ node: n, HTMLAttributes: e }) {
    return ["span", Zu({ "data-type": "token" }, e), `{{${n.attrs.field ?? ""}}}`];
  },
  renderText({ node: n }) {
    return `{{${n.attrs.field ?? ""}}}`;
  }
}), og = 240, sg = 280, ag = ({ props: n, onApi: e }) => {
  const t = Mo();
  Mi(typeof document < "u" ? document : null);
  const r = N(e);
  r.current = e, se(() => {
    r.current(t);
  }, [t]);
  const i = N(null);
  se(() => {
    var s;
    t.pointerDriven || Kn((s = i.current) == null ? void 0 : s.querySelector(".ui-item-highlighted"));
  }, [t.highlightedIndex, t.pointerDriven]), se(() => {
    n.items.length > 0 && t.highlightedIndex === -1 && t.setHighlighted(0, "keyboard");
  }, [n.items.length, t.highlightedIndex, t]);
  const o = Ti();
  return /* @__PURE__ */ p(Ri.Provider, { value: t, children: /* @__PURE__ */ p(
    "div",
    {
      role: "listbox",
      "data-token-popup": !0,
      className: "ui-menu rounded-lg shadow-xl p-1 flex flex-col min-w-[220px] overflow-y-auto",
      style: { width: sg, maxHeight: og },
      onMouseDown: (s) => s.preventDefault(),
      children: /* @__PURE__ */ p("div", { ref: i, children: n.items.map((s) => /* @__PURE__ */ p(
        lg,
        {
          item: s,
          d: o,
          command: () => n.command({ field: s.key })
        },
        s.key
      )) })
    }
  ) });
}, lg = ({ item: n, d: e, command: t }) => {
  const { highlighted: r, pointerMove: i } = Ol({
    label: () => n.label,
    activate: t
  }), o = bt(), s = { padding: `${J(8, 12, o)}px ${J(12, 16, o)}px`, fontSize: J(12, 14, o) };
  return /* @__PURE__ */ I(
    "div",
    {
      role: "option",
      "aria-selected": r,
      style: s,
      className: `w-full text-left rounded flex items-center gap-2 outline-none cursor-pointer select-none ${e.itemDefault} ${r ? "ui-item-highlighted" : ""}`,
      onPointerMove: i,
      onClick: t,
      children: [
        /* @__PURE__ */ p("span", { className: `${e.icon} shrink-0 flex items-center`, children: /* @__PURE__ */ p("span", { className: "block w-2 h-2 rounded-full", style: { background: n.color.text } }) }),
        /* @__PURE__ */ p("span", { className: "flex-1 truncate", children: n.label }),
        n.group && /* @__PURE__ */ p("span", { className: "shrink-0 text-[9px] uppercase tracking-wider", style: { color: n.color.text }, children: n.group })
      ]
    }
  );
}, Ba = () => {
  let n = null;
  const e = (r) => {
    n && (n.props = r, n.holder.style.display = r.items.length > 0 ? "" : "none", n.root.render(
      /* @__PURE__ */ p(ag, { props: r, onApi: (i) => {
        n.api = i;
      } })
    ));
  }, t = () => {
    var r;
    n != null && n.props && ((r = n.unmount) == null || r.call(n), n.unmount = n.props.mount(n.holder, {
      // The plugin anchors to the `@`-decoration's start; the caret sits at
      // its END, so shift the popup right by the anchor width — matches the
      // pre-TipTap popup, which anchored exactly at the caret.
      onPosition: ({ x: i, y: o, placement: s, strategy: a }) => {
        var u, d;
        if (!n) return;
        const l = (d = (u = n.props) == null ? void 0 : u.clientRect) == null ? void 0 : d.call(u), c = l && !s.endsWith("-end") ? l.width : 0;
        n.holder.style.position = a, n.holder.style.left = `${i + c}px`, n.holder.style.top = `${o}px`;
      }
    }));
  };
  return {
    onStart(r) {
      const i = document.createElement("div");
      i.style.zIndex = "10002";
      const o = gd(i);
      n = { holder: i, root: o, unmount: null, props: r, api: null }, t(), e(r);
    },
    onUpdate(r) {
      n && (e(r), t());
    },
    onKeyDown({ event: r }) {
      if (!(n != null && n.props) || !n.api) return !1;
      const { items: i, command: o } = n.props;
      if (i.length === 0) return !1;
      const s = n.api, a = r.key;
      if (a === "ArrowDown" || a === "ArrowUp") {
        r.preventDefault();
        const l = s.highlightedIndex, c = a === "ArrowDown" ? 1 : -1;
        return s.setHighlighted((l + c + i.length) % i.length, "keyboard"), !0;
      }
      if (a === "Enter" || a === "Tab") {
        if (a === "Enter" && sn(r)) return !1;
        r.preventDefault();
        const l = s.highlightedIndex, c = l >= 0 ? l : 0, u = s.items[c];
        return u ? u.activate() : i[c] && o({ field: i[c].key }), !0;
      }
      return !1;
    },
    onExit() {
      var r;
      n && ((r = n.unmount) == null || r.call(n), n.root.unmount(), n.holder.remove(), n = null);
    }
  };
}, cg = Um.create({
  name: "reportTextStyle",
  priority: 102,
  addAttributes() {
    return {
      styleId: {
        default: null,
        parseHTML: (n) => n.getAttribute("data-text-style"),
        renderHTML: (n) => n.styleId ? { "data-text-style": n.styleId } : {}
      }
    };
  },
  parseHTML() {
    return [{ tag: "span[data-text-style]" }];
  },
  renderHTML({ HTMLAttributes: n }) {
    return ["span", n, 0];
  }
}), no = new Tn("retainedSelectionHighlight"), ug = Sn.create({
  name: "retainedSelectionHighlight",
  addProseMirrorPlugins() {
    return [
      new Hn({
        key: no,
        state: {
          init: () => ({ held: !1, decorations: Oi.empty }),
          apply(n, e) {
            const t = n.getMeta(no), r = t ? t.held : e.held;
            if (!r) return { held: !1, decorations: Oi.empty };
            const { from: i, to: o, empty: s } = n.selection;
            return {
              held: r,
              decorations: s ? Oi.empty : Oi.create(n.doc, [od.inline(i, o, { class: "rt-retained-selection" })])
            };
          }
        },
        props: {
          decorations(n) {
            var e;
            return (e = no.getState(n)) == null ? void 0 : e.decorations;
          }
        }
      })
    ];
  }
}), Wv = {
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
function tu(n, e) {
  const t = n.state.doc.resolve(e).nodeBefore;
  return t && t.type.name === "token" ? t.attrs.field ?? "" : null;
}
function dg(n) {
  const e = n.state.selection.$from, t = e.nodeBefore;
  if (!(t != null && t.isText)) return null;
  const r = t.text || "", i = r.lastIndexOf(".");
  if (i < 0) return null;
  const o = e.pos - r.length + i, s = tu(n, o);
  return s == null ? null : { chipKey: s, dotPos: o };
}
const fg = St.forwardRef(({
  value: n,
  onChange: e,
  placeholder: t,
  disabled: r,
  className: i,
  label: o,
  labelledBy: s,
  onStateChange: a,
  resolveToken: l,
  suggestionItems: c,
  attributeItems: u,
  onTokenClick: d,
  onSelectionChange: f
}, h) => {
  const m = en(), g = (m == null ? void 0 : m.mode) ?? "dark", v = (m == null ? void 0 : m.accent) ?? "zinc", y = N(l);
  y.current = l;
  const x = N(c);
  x.current = c;
  const S = N(u);
  S.current = u;
  const k = N(d);
  k.current = d;
  const E = N(f);
  E.current = f;
  const C = N(null), F = N(null), M = N(e);
  M.current = e;
  const w = N(r);
  w.current = r;
  const A = N(a);
  A.current = a;
  const D = N(null), $ = (H) => {
    var B;
    const V = H.getAttributes("textStyle"), ye = H.getAttributes("reportTextStyle"), { from: T, to: ue, empty: Se } = H.state.selection;
    let me = !1, Re = !1, qe = !1;
    if (!Se) {
      const he = /* @__PURE__ */ new Set(), X = /* @__PURE__ */ new Set(), ve = /* @__PURE__ */ new Set();
      H.state.doc.nodesBetween(T, ue, (xe) => {
        if (!xe.isText) return;
        const De = xe.marks.find((dt) => dt.type.name === "textStyle");
        he.add((De == null ? void 0 : De.attrs.fontFamily) || ""), X.add((De == null ? void 0 : De.attrs.fontSize) || "");
        const Me = xe.marks.find((dt) => dt.type.name === "reportTextStyle");
        ve.add((Me == null ? void 0 : Me.attrs.styleId) || "");
      }), me = he.size > 1, Re = X.size > 1, qe = ve.size > 1;
    }
    const Ae = {
      bold: H.isActive("bold"),
      italic: H.isActive("italic"),
      underline: H.isActive("underline"),
      strike: H.isActive("strike"),
      link: H.isActive("link"),
      color: V.color || "",
      fontFamily: V.fontFamily || "",
      fontSize: V.fontSize || "",
      textStyle: ye.styleId || "",
      hasSelection: !Se,
      fontFamilyMixed: me,
      fontSizeMixed: Re,
      textStyleMixed: qe
    }, ke = D.current;
    ke && ke.bold === Ae.bold && ke.italic === Ae.italic && ke.underline === Ae.underline && ke.strike === Ae.strike && ke.link === Ae.link && ke.color === Ae.color && ke.fontFamily === Ae.fontFamily && ke.fontSize === Ae.fontSize && ke.textStyle === Ae.textStyle && ke.hasSelection === Ae.hasSelection && ke.fontFamilyMixed === Ae.fontFamilyMixed && ke.fontSizeMixed === Ae.fontSizeMixed && ke.textStyleMixed === Ae.textStyleMixed || (D.current = Ae, (B = A.current) == null || B.call(A, Ae));
  }, q = (H) => {
    var Se;
    const V = H.state.selection;
    let ye = null;
    V instanceof Vr && V.node.type.name === "token" ? (ye = { key: V.node.attrs.field ?? "", pos: V.from }, C.current = V.from) : C.current != null && (C.current = H.state.tr.mapping.map(C.current));
    const T = F.current, ue = T && ye && T.key === ye.key && T.pos === ye.pos;
    !T && !ye || ue || (F.current = ye, (Se = E.current) == null || Se.call(E, ye));
  }, _ = (H) => {
    const V = eg(tg(H));
    return /^(<p[^>]*>(?:<br\s*\/?>)?<\/p>)+$/.test(V) ? "" : V;
  }, oe = St.useMemo(() => {
    const H = {
      char: "@",
      // Any prefix — `@` fires mid-word too (emails aren't a concern in the
      // film-schedule text blocks); a space-only prefix made the popup feel
      // dead when typing after a letter.
      allowedPrefixes: null,
      items: ({ query: T }) => {
        var ue;
        return ((ue = x.current) == null ? void 0 : ue.call(x, T)) ?? [];
      },
      command: ({ editor: T, range: ue, props: Se }) => {
        T.chain().focus().insertContentAt(ue, { type: "token", attrs: { field: Se.field } }).run();
      },
      render: Ba
    }, V = ig.configure({
      resolve: y.current ?? null,
      suggestion: H,
      onTokenClick: (T, ue, Se) => {
        var me;
        C.current = Se, (me = k.current) == null || me.call(k, T, ue, Se);
      }
    }), ye = Sn.create({
      name: "tokenAttributeSuggestion",
      addProseMirrorPlugins() {
        return [
          pd({
            pluginKey: new Tn("tokenAttributeSuggestion"),
            editor: this.editor,
            char: ".",
            // The gate is `shouldShow` (a chip must sit immediately before the
            // dot), not the prefix rule — the prefix here is an atom, not text.
            allowedPrefixes: null,
            decorationClass: "suggestion-attr",
            shouldShow: ({ editor: T, range: ue }) => tu(T, ue.from) != null,
            items: ({ editor: T, query: ue }) => {
              var me;
              const Se = dg(T);
              return Se ? ((me = S.current) == null ? void 0 : me.call(S, Se.chipKey, ue)) ?? [] : [];
            },
            command: ({ editor: T, range: ue, props: Se }) => {
              T.chain().focus().insertContentAt(ue, { type: "token", attrs: { field: Se.field } }).run();
            },
            render: Ba
          })
        ];
      }
    });
    return [V, ye];
  }, []), le = St.useMemo(() => {
    if (!(!o && !s))
      return {
        role: "textbox",
        "aria-multiline": "true",
        ...s ? { "aria-labelledby": s } : { "aria-label": o ?? "" }
      };
  }, [o, s]), ce = St.useMemo(
    () => le ? { attributes: le } : void 0,
    [le]
  ), P = nd({
    immediatelyRender: !1,
    /* TipTap owns the editable node; `editorProps.attributes` is its supported
       hook for ARIA. An unnamed rich-text region is announced as a bare
       "textbox" — consumers pass the block's name ("Notes", "Call sheet
       prose"). */
    ...ce ? { editorProps: ce } : {},
    extensions: [
      sd,
      ad.configure({ placeholder: t }),
      ld,
      cd,
      ud,
      cg,
      ug,
      dd,
      hd,
      // Links: typed/pasted URLs auto-link; anchors open in a new tab and are
      // inert while editing (openOnClick false). Stored HTML keeps the <a>
      // (sanitizer whitelists it) so print/PDF anchors stay clickable.
      fd.configure({
        openOnClick: !1,
        autolink: !0,
        linkOnPaste: !0,
        HTMLAttributes: { target: "_blank", rel: "noreferrer" }
      }),
      ...oe
    ],
    content: Fa(n || ""),
    editable: !r,
    onUpdate: ({ editor: H }) => {
      M.current(_(H.getHTML()));
    },
    // Every transaction — including storedMarks-only toggles with a collapsed
    // caret, which never reach `update` (doc unchanged) yet DO change what
    // the next keystroke applies. reportState skips unchanged values.
    onTransaction: ({ editor: H }) => {
      $(H), q(H);
    }
  });
  return se(() => {
    if (!P || P.isFocused) return;
    _(P.getHTML()) !== n && (D.current = null, P.commands.setContent(Fa(n || ""), { emitUpdate: !1 }), $(P));
  }, [n, P]), se(() => {
    P && P.setEditable(!r);
  }, [r, P]), se(() => {
    P && (D.current = null, $(P), q(P));
  }, [P]), ps(h, () => ({
    exec: (H, V, ye) => {
      if (!P || w.current) return;
      const T = P.chain(), ue = (ye == null ? void 0 : ye.focus) === !1 ? T : T.focus();
      switch (H) {
        case "bold":
          ue.toggleBold().run();
          break;
        case "italic":
          ue.toggleItalic().run();
          break;
        case "underline":
          ue.toggleUnderline().run();
          break;
        case "strikeThrough":
          ue.toggleStrike().run();
          break;
        case "foreColor":
          V && ue.setColor(V).run();
          break;
        case "unsetColor":
          ue.unsetColor().run();
          break;
        case "fontFamily":
          V && ue.setFontFamily(V).run();
          break;
        case "unsetFontFamily":
          ue.unsetFontFamily().run();
          break;
        case "fontSize":
          V && ue.setFontSize(V).run();
          break;
        case "unsetFontSize":
          ue.unsetFontSize().run();
          break;
        // Linked named style: mark the run with the consumer's style id. Direct
        // font family/size on the range is cleared so the linked style's
        // typography takes effect (the object-level precedent); bold/italic
        // marks stay — direct character formatting still wins (Word).
        case "textStyle":
          V && ue.setMark("reportTextStyle", { styleId: V }).unsetFontFamily().unsetFontSize().run();
          break;
        case "unsetTextStyle":
          ue.unsetMark("reportTextStyle").run();
          break;
        // Clear every inline mark (bold/italic/underline/strike/color/font/
        // link) and normalize the block — the cell-chrome Reset path.
        case "clearFormatting":
          ue.unsetAllMarks().clearNodes().run();
          break;
        case "link":
          V && ue.extendMarkRange("link").setLink({ href: V }).run();
          break;
        case "unlink":
          ue.extendMarkRange("link").unsetLink().run();
          break;
      }
    },
    focus: (H) => P == null ? void 0 : P.commands.focus(H),
    insertToken: (H) => {
      !P || w.current || P.chain().focus().insertContent({ type: "token", attrs: { field: H } }).run();
    },
    replaceToken: (H) => {
      if (!P || w.current) return;
      const V = C.current;
      V != null && P.commands.command(({ tr: ye }) => {
        const T = ye.doc.nodeAt(V);
        if (!T || T.type.name !== "token") return !1;
        ye.setNodeMarkup(V, void 0, { field: H });
        const ue = ye.doc.resolve(V);
        return ue.nodeAfter && ue.nodeAfter.type.name === "token" && ye.setSelection(new Vr(ue)), !0;
      });
    },
    holdSelectionHighlight: (H) => {
      !P || P.isDestroyed || P.view.dispatch(P.state.tr.setMeta(no, { held: H }));
    }
  }), [P]), /* @__PURE__ */ p("div", { "data-mode": g, "data-accent": v, className: "contents", children: /* @__PURE__ */ p(rd, { editor: P, className: `richtext-editor ${i || ""}` }) });
});
fg.displayName = "RichTextEditor";
const hg = ["Helvetica", "Arial", "Times New Roman", "Georgia", "Courier New"], pg = ["#b91c1c", "#b45309", "#15803d", "#1d4ed8", "#7c3aed", "#6b7280"], Ka = ({ className: n = "w-3 h-3" }) => /* @__PURE__ */ p("span", { className: `${n} rounded-full border border-[color:var(--ui-input-border)] relative inline-flex items-center justify-center shrink-0`, children: /* @__PURE__ */ p("span", { className: "absolute left-0 right-0 top-1/2 h-px bg-[var(--ui-text-muted)] -rotate-45" }) }), mg = ({ value: n, disabled: e, onChange: t, mixed: r }) => {
  const [i, o] = ne(!1), s = en();
  s == null || s.mode;
  const a = No(s);
  return /* @__PURE__ */ p(
    Ii,
    {
      open: i,
      onOpenChange: o,
      theme: a,
      width: "w-44",
      trigger: /* @__PURE__ */ I("button", { type: "button", disabled: e, className: `${eh} w-28 justify-between`, children: [
        r ? /* @__PURE__ */ p("span", { className: "truncate italic text-[color:var(--ui-text-faint)]", children: "Mixed" }) : /* @__PURE__ */ p("span", { className: "truncate", style: { fontFamily: n || "Helvetica" }, children: n || "Helvetica" }),
        /* @__PURE__ */ p(En, { className: "w-3 h-3 text-[color:var(--ui-text-faint)] shrink-0" })
      ] }),
      children: hg.map((l) => /* @__PURE__ */ p(Pr, { onClick: () => {
        t(l), o(!1);
      }, icon: !r && l === n ? /* @__PURE__ */ p(vr, { className: "w-3.5 h-3.5" }) : void 0, children: /* @__PURE__ */ p("span", { style: { fontFamily: l }, children: l }) }, l))
    }
  );
}, gg = ({ editorRef: n, disabled: e, active: t }) => {
  const [r, i] = ne(!1), o = To(), s = en(), a = (s == null ? void 0 : s.mode) ?? "dark", l = No(s), [c, u] = ne(""), d = () => {
    var h;
    const f = c.trim();
    f && ((h = n.current) == null || h.exec("link", f), i(!1));
  };
  return /* @__PURE__ */ p(
    Ii,
    {
      open: r,
      onOpenChange: i,
      theme: l,
      width: "w-64",
      trigger: /* @__PURE__ */ p(
        Pt,
        {
          theme: a,
          active: t,
          disabled: e,
          onMouseDown: (f) => f.preventDefault(),
          style: { ...o.toggle, padding: 0 },
          className: "justify-center",
          title: "Link",
          "aria-label": "Link",
          children: /* @__PURE__ */ p(Fu, { className: "w-3 h-3" })
        }
      ),
      children: /* @__PURE__ */ I("div", { className: "p-2 flex flex-col gap-2", children: [
        /* @__PURE__ */ p(
          "input",
          {
            value: c,
            onChange: (f) => u(f.target.value),
            placeholder: "https://…",
            autoFocus: !0,
            onKeyDown: (f) => {
              if (f.key === "Enter") {
                if (f.preventDefault(), sn(f)) return;
                d();
              }
            },
            style: o.input,
            className: Qf + " w-full ui-touch-editable"
          }
        ),
        /* @__PURE__ */ I("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ p(Pt, { theme: a, onClick: d, style: o.control, disabled: !c.trim(), children: "Apply" }),
          /* @__PURE__ */ p(
            Pt,
            {
              theme: a,
              onClick: () => {
                var f;
                (f = n.current) == null || f.exec("unlink"), i(!1);
              },
              style: o.control,
              children: "Remove"
            }
          )
        ] })
      ] })
    }
  );
}, qv = ({ editorRef: n, disabled: e, active: t, lockedFormatting: r, trailing: i, font: o, fontSizeSlot: s, showClearFormatting: a, dividers: l = !0 }) => {
  const [c, u] = ne(!1), d = (S, k) => {
    var E;
    return (E = n.current) == null ? void 0 : E.exec(S, k);
  }, f = To(), h = en(), m = (h == null ? void 0 : h.mode) ?? "dark", g = No(h), v = (S) => !!(r != null && r[S]), y = "flex items-center gap-1 shrink-0", x = l ? /* @__PURE__ */ p("div", { className: ql }) : null;
  return /* @__PURE__ */ I("div", { className: `flex flex-wrap items-center ${l ? "gap-x-1" : "gap-x-2"} gap-y-1.5`, children: [
    /* @__PURE__ */ I("div", { className: y, children: [
      /* @__PURE__ */ p(lr, { content: (r == null ? void 0 : r.bold) || "Bold", children: /* @__PURE__ */ p(Pt, { theme: m, "aria-label": "Bold", active: ((t == null ? void 0 : t.bold) ?? !1) || v("bold"), disabled: e || v("bold"), onMouseDown: (S) => S.preventDefault(), onClick: () => d("bold"), style: { ...f.toggle, padding: 0 }, className: "justify-center font-bold", children: "B" }) }),
      /* @__PURE__ */ p(lr, { content: (r == null ? void 0 : r.italic) || "Italic", children: /* @__PURE__ */ p(Pt, { theme: m, "aria-label": "Italic", active: ((t == null ? void 0 : t.italic) ?? !1) || v("italic"), disabled: e || v("italic"), onMouseDown: (S) => S.preventDefault(), onClick: () => d("italic"), style: { ...f.toggle, padding: 0 }, className: "justify-center italic", children: "I" }) }),
      /* @__PURE__ */ p(lr, { content: "Underline", children: /* @__PURE__ */ p(Pt, { theme: m, "aria-label": "Underline", active: (t == null ? void 0 : t.underline) ?? !1, disabled: e, onMouseDown: (S) => S.preventDefault(), onClick: () => d("underline"), style: { ...f.toggle, padding: 0 }, className: "justify-center", children: /* @__PURE__ */ p(Pu, { className: "w-3 h-3" }) }) }),
      /* @__PURE__ */ p(lr, { content: "Strikethrough", children: /* @__PURE__ */ p(Pt, { theme: m, "aria-label": "Strikethrough", active: (t == null ? void 0 : t.strike) ?? !1, disabled: e, onMouseDown: (S) => S.preventDefault(), onClick: () => d("strikeThrough"), style: { ...f.toggle, padding: 0 }, className: "justify-center", children: /* @__PURE__ */ p(zu, { className: "w-3 h-3" }) }) })
    ] }),
    x,
    /* @__PURE__ */ p("div", { className: y, children: /* @__PURE__ */ p(gg, { editorRef: n, disabled: e, active: (t == null ? void 0 : t.link) ?? !1 }) }),
    x,
    /* @__PURE__ */ p("div", { className: y, children: /* @__PURE__ */ p(
      Ii,
      {
        open: c,
        onOpenChange: u,
        theme: g,
        width: "w-36",
        trigger: /* @__PURE__ */ I(Pt, { theme: m, disabled: e, style: f.control, className: "justify-between min-w-0", title: "Text color", children: [
          t != null && t.color ? /* @__PURE__ */ p("span", { className: "w-3 h-3 rounded-full border border-[color:var(--ui-input-border)] shrink-0", style: { background: t.color } }) : /* @__PURE__ */ p(Ka, {}),
          /* @__PURE__ */ p(En, { className: "w-3 h-3 text-[color:var(--ui-text-faint)]" })
        ] }),
        children: /* @__PURE__ */ I("div", { className: "grid grid-cols-4 gap-1 p-2", children: [
          /* @__PURE__ */ p(
            "button",
            {
              onClick: () => {
                d("unsetColor"), u(!1);
              },
              className: `w-7 h-7 rounded border border-[color:var(--ui-input-border)] hover:border-[var(--ui-input-focus-border)] transition-colors flex items-center justify-center ${t != null && t.color ? "" : "ring-2 ring-[var(--ui-check-ring)]"}`,
              title: "Default (black ink)",
              children: /* @__PURE__ */ p(Ka, { className: "w-3.5 h-3.5" })
            }
          ),
          pg.map((S) => /* @__PURE__ */ p(
            "button",
            {
              onClick: () => {
                d("foreColor", S), u(!1);
              },
              className: `w-7 h-7 rounded border border-[color:var(--ui-input-border)] hover:border-[var(--ui-input-focus-border)] transition-colors ${S === (t == null ? void 0 : t.color) ? "ring-2 ring-[var(--ui-check-ring)]" : ""}`,
              style: { background: S },
              title: S
            },
            S
          ))
        ] })
      }
    ) }),
    (o || s || a) && /* @__PURE__ */ I(Mt, { children: [
      x,
      /* @__PURE__ */ I("div", { className: "flex min-w-0 flex-wrap items-center gap-1", children: [
        o && /* @__PURE__ */ p(mg, { value: o.value || "Helvetica", mixed: o.mixed, disabled: e, onChange: o.onChange }),
        /* @__PURE__ */ I("div", { className: "flex shrink-0 items-center gap-1", children: [
          s,
          a && /* @__PURE__ */ p(lr, { content: "Clear formatting", children: /* @__PURE__ */ p(
            Pt,
            {
              theme: m,
              "aria-label": "Clear formatting",
              disabled: e,
              onMouseDown: (S) => S.preventDefault(),
              onClick: () => d("clearFormatting"),
              style: { ...f.toggle, padding: 0 },
              className: "justify-center",
              children: /* @__PURE__ */ p(Ou, { className: "w-3 h-3" })
            }
          ) })
        ] })
      ] })
    ] }),
    i && /* @__PURE__ */ I(Mt, { children: [
      x,
      /* @__PURE__ */ p("div", { className: y, children: i })
    ] })
  ] });
};
function Ws(n, e, t) {
  return Math.max(e, Math.min(t, n));
}
function yg(n, e, t, r, i) {
  return Ws(n + e * i, t, r);
}
const vg = 2;
function bg(n, e, t, r, i) {
  return Ws(n + Math.trunc(e / vg) * i, t, r);
}
const xg = 3;
function Vv({
  value: n,
  min: e,
  max: t,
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
  const [h, m] = ne(null), [g, v] = ne(!1), y = N(!1), x = N(null), S = N(null), k = N(null), E = bt(), C = Hl(), F = c === void 0;
  se(() => () => {
    var P;
    return (P = x.current) == null ? void 0 : P.call(x);
  }, []), mt(() => {
    const P = k.current, H = S.current;
    !F && P && H && (H.style.color = getComputedStyle(P).color);
  }, [F, c]), se(() => {
    y.current || m(null);
  }, [n]);
  const M = n ?? r, w = h !== null ? h : n != null ? String(n) : d ? "" : String(r), A = (P) => Ws(P, e, t), D = (P) => {
    const H = yg(M, P, e, t, o);
    H !== M && (y.current && m(String(H)), i(H));
  }, $ = (P) => {
    if (a || s || P.pointerType !== "mouse" || P.button !== 0) return;
    const H = P.currentTarget, V = P.clientY, ye = M;
    let T = ye, ue = !1;
    const Se = (Re) => {
      const qe = V - Re.clientY;
      if (!ue) {
        if (Math.abs(qe) < xg) return;
        ue = !0, H.blur(), H.style.userSelect = "none";
      }
      const Ae = bg(ye, qe, e, t, o);
      Ae !== T && (T = Ae, i(Ae));
    }, me = () => {
      x.current = null, window.removeEventListener("pointermove", Se), window.removeEventListener("pointerup", me), window.removeEventListener("pointercancel", me), H.style.userSelect = "", ue && H.blur();
    };
    x.current = me, window.addEventListener("pointermove", Se), window.addEventListener("pointerup", me), window.addEventListener("pointercancel", me);
  }, q = (P) => ({
    type: "button",
    tabIndex: -1,
    "aria-label": P === 1 ? "Increase" : "Decrease",
    disabled: !!a || !!s || (P === 1 ? M >= t : M <= e),
    /* Keep the input's focus (desktop) WITHOUT killing the tap: WebKit
       suppresses the click when a pointerdown's default is cancelled, so an
       iPhone/iPad stepper tap went dead. `mousedown` preserves the focus but
       does not cancel the click. */
    onMouseDown: (H) => H.preventDefault(),
    onClick: () => D(P)
  }), _ = F ? J(22, 30, E) : J(16, 22, E), oe = F ? J(14, 18, E) : J(11, 15, E), le = Math.max(0, Math.ceil((24 - (_ - 2)) / 2)), ce = Math.round(J(11, 5, E));
  return /* @__PURE__ */ I(
    "span",
    {
      ref: S,
      className: `ui-number ${F ? "ui-number-box" : ""}`,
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
            value: w,
            readOnly: s,
            disabled: a,
            className: c ?? "ui-input w-20",
            style: {
              ...F ? { ...C, minHeight: J(28, 36, E) } : {},
              paddingRight: _ + 2,
              cursor: a || s ? void 0 : g ? "text" : "ns-resize"
            },
            onFocus: () => {
              y.current = !0, v(!0);
            },
            onChange: (P) => {
              const H = P.target.value;
              m(H);
              const V = parseInt(H, 10);
              H !== "" && !Number.isNaN(V) && i(A(V));
            },
            onBlur: () => {
              if (y.current = !1, v(!1), h === null) return;
              const P = parseInt(h, 10);
              Number.isNaN(P) || i(A(P)), m(null);
            },
            onKeyDown: (P) => {
              if (P.key === "Enter") {
                if (sn(P)) return;
                P.target.blur();
              }
              P.key === "Escape" && (m(null), P.target.blur()), !s && !a && (P.key === "ArrowUp" || P.key === "ArrowDown") && (P.preventDefault(), D(P.key === "ArrowUp" ? 1 : -1));
            },
            onPointerDown: $
          }
        ),
        /* @__PURE__ */ I(
          "span",
          {
            className: "ui-number-steppers",
            style: {
              width: _,
              "--ui-number-step-hit-x": `${le}px`,
              "--ui-number-step-overhang": `${ce}px`
            },
            children: [
              /* @__PURE__ */ p("button", { ...q(1), className: "ui-number-step", children: /* @__PURE__ */ p(Bu, { style: { width: oe, height: oe } }) }),
              /* @__PURE__ */ p("button", { ...q(-1), className: "ui-number-step", children: /* @__PURE__ */ p(En, { style: { width: oe, height: oe } }) })
            ]
          }
        )
      ]
    }
  );
}
function Yv({ title: n, icon: e, count: t, tone: r = "default", collapsed: i, onToggle: o, trailing: s, bodyClass: a, className: l = "", dataProps: c, children: u }) {
  const d = bt(), f = Jn({ px: 12, py: 8, fs: 12 }, { px: 14, py: 12, fs: 14 }), h = J(14, 16, d), m = { width: h, height: h }, g = J(10, 12, d);
  return /* @__PURE__ */ I("div", { ...c, className: `ui-card ${r === "danger" ? "ui-card-danger" : ""} ${l}`, children: [
    /* @__PURE__ */ I("div", { className: "flex flex-wrap items-center gap-x-2 gap-y-1 bg-[var(--ui-card-header-bg)] text-[color:var(--ui-card-header-text)] hover:bg-[var(--ui-card-header-hover)] transition-colors", style: f, children: [
      /* @__PURE__ */ I(
        "button",
        {
          type: "button",
          onClick: o,
          className: "flex items-center gap-2 flex-1 min-w-0 text-left cursor-pointer",
          children: [
            i ? /* @__PURE__ */ p(ro, { className: "text-[color:var(--ui-card-header-muted)] shrink-0", style: m }) : /* @__PURE__ */ p(En, { className: "text-[color:var(--ui-card-header-muted)] shrink-0", style: m }),
            e && /* @__PURE__ */ p("span", { className: "text-[color:var(--ui-card-header-icon)] shrink-0 inline-flex", children: e }),
            /* @__PURE__ */ p("span", { className: "font-semibold text-[color:var(--ui-card-header-text)] truncate", children: n }),
            t && /* @__PURE__ */ p("span", { className: "ui-card-count shrink-0", style: { fontSize: g }, children: t })
          ]
        }
      ),
      s && /* @__PURE__ */ p("div", { className: "shrink-0", children: s })
    ] }),
    !i && u && /* @__PURE__ */ p("div", { className: a || "ui-card-band border-t p-1.5 space-y-1", children: u })
  ] });
}
function wg({
  label: n,
  disabled: e = !1,
  title: t = "Drag to reorder",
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
      "aria-label": `Drag ${n} to reorder`,
      "aria-keyshortcuts": e ? void 0 : "ArrowUp ArrowDown",
      title: t,
      "data-drag-grip": "",
      style: { touchAction: "none", ...i },
      className: `flex shrink-0 mx-auto p-1 rounded text-[color:var(--ui-text-faint)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--ui-accent-focus)] ${e ? "cursor-not-allowed opacity-40" : "cursor-grab active:cursor-grabbing hover:text-[color:var(--ui-text-strong)] hover:bg-[var(--ui-card-hover)]"} ${r}`,
      children: /* @__PURE__ */ p(Ku, { className: "w-3.5 h-3.5", "aria-hidden": !0 })
    }
  );
}
const nu = 4;
function kg(n, e, t = nu) {
  return Math.hypot(n, e) >= t;
}
function Ha(n, e, t) {
  const r = n.find((s) => s.key === e);
  if (!r || !r.draggable) return null;
  let i = null, o = 1 / 0;
  for (const s of n) {
    if (!s.draggable || s.zone !== r.zone) continue;
    const a = s.top + s.height / 2, l = Math.abs(a - t);
    l < o && (o = l, i = s.key);
  }
  return i;
}
function Sg(n, e, t, r, i) {
  const o = /* @__PURE__ */ new Map(), s = n.find((u) => u.key === e);
  if (!s || !s.draggable) return o;
  o.set(e, { translateY: r, kind: "active" });
  const a = n.filter((u) => u.draggable && u.zone === s.zone).map((u) => u.key), l = a.indexOf(e), c = a.indexOf(t);
  if (l < 0 || c < 0 || l === c) return o;
  if (l < c)
    for (let u = l + 1; u <= c; u++) o.set(a[u], { translateY: -i, kind: "shifted" });
  else
    for (let u = c; u < l; u++) o.set(a[u], { translateY: i, kind: "shifted" });
  return o;
}
function Cg({
  rows: n,
  rowElement: e,
  onReorder: t
}) {
  const r = N(n);
  r.current = n;
  const i = N(e);
  i.current = e;
  const o = N(t);
  o.current = t;
  const s = N(null), [a, l] = ne(null), c = Q((f) => {
    const h = f.grip.ownerDocument.defaultView ?? window;
    h.removeEventListener("pointermove", f.onMove, !0), h.removeEventListener("pointerup", f.onUp, !0), h.removeEventListener("pointercancel", f.onCancel, !0), h.removeEventListener("keydown", f.onKey, !0), f.grip.removeEventListener("lostpointercapture", f.onLost), f.activated && f.doc && (f.doc.body.style.userSelect = f.prevUserSelect);
    try {
      f.grip.hasPointerCapture(f.pointerId) && f.grip.releasePointerCapture(f.pointerId);
    } catch {
    }
    s.current === f && (s.current = null), l(null);
  }, []);
  se(() => () => {
    const f = s.current;
    f && c(f);
  }, [c]);
  const u = Q((f) => ({
    onPointerDown: (h) => {
      if (s.current || !h.isPrimary || h.pointerType === "mouse" && h.button !== 0) return;
      const m = r.current.find((S) => S.key === f);
      if (!m || m.draggable === !1) return;
      const g = h.currentTarget, v = g.ownerDocument, y = v.defaultView ?? window;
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
      x.onMove = (S) => {
        if (s.current !== x || S.pointerId !== x.pointerId) return;
        const k = S.clientX - x.startX, E = S.clientY - x.startY;
        if (!x.activated) {
          if (!kg(k, E, nu)) return;
          const A = x.rows.map(($) => {
            var oe;
            if (!($.draggable !== !1)) return { key: $.key, zone: $.zone, draggable: !1, top: 0, height: 0 };
            const _ = (oe = i.current($.key)) == null ? void 0 : oe.getBoundingClientRect();
            return {
              key: $.key,
              zone: $.zone,
              draggable: !0,
              top: (_ == null ? void 0 : _.top) ?? 0,
              height: (_ == null ? void 0 : _.height) ?? 0
            };
          }), D = A.find(($) => $.key === x.key);
          if (!D || D.height <= 0) {
            c(x);
            return;
          }
          x.activated = !0, x.geometry = A, x.doc = v, x.prevUserSelect = v.body.style.userSelect, v.body.style.userSelect = "none";
        }
        S.preventDefault();
        const C = x.geometry, F = C.find((A) => A.key === x.key), M = F.top + F.height / 2 + (S.clientY - x.startY), w = Ha(C, x.key, M) ?? x.key;
        l({ key: x.key, overKey: w, deltaY: S.clientY - x.startY, geometry: C });
      }, x.onUp = (S) => {
        if (s.current !== x || S.pointerId !== x.pointerId) return;
        if (!x.activated) {
          c(x);
          return;
        }
        S.preventDefault();
        const k = x.geometry, E = k.find((M) => M.key === x.key), C = E ? Ha(k, x.key, E.top + E.height / 2 + (S.clientY - x.startY)) ?? x.key : x.key, F = x.key;
        c(x), C !== F && o.current(F, C);
      }, x.onCancel = (S) => {
        s.current !== x || S.pointerId !== x.pointerId || c(x);
      }, x.onKey = (S) => {
        S.key !== "Escape" || s.current !== x || (S.preventDefault(), S.stopPropagation(), S.stopImmediatePropagation(), c(x));
      }, x.onLost = () => {
        s.current === x && c(x);
      }, s.current = x, y.addEventListener("pointermove", x.onMove, !0), y.addEventListener("pointerup", x.onUp, !0), y.addEventListener("pointercancel", x.onCancel, !0), y.addEventListener("keydown", x.onKey, !0), g.addEventListener("lostpointercapture", x.onLost);
      try {
        g.setPointerCapture(h.pointerId);
      } catch {
      }
    }
  }), [c]), d = Q((f) => {
    if (!a) return;
    const h = a.geometry.find((v) => v.key === a.key);
    if (!h) return;
    if (f === a.key)
      return {
        transform: `translateY(${Math.round(a.deltaY)}px)`,
        transition: "none",
        zIndex: 30,
        position: "relative"
      };
    const g = Sg(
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
const Ng = "a[href], area[href], button, input, select, textarea, [tabindex]";
function _a(n) {
  const e = n.ownerDocument.defaultView;
  if (!e || !(n instanceof e.HTMLElement) || n.matches(":disabled") || n.getAttribute("aria-disabled") === "true" || n.closest("[inert]") || n.hidden) return !1;
  const t = n.getAttribute("tabindex");
  if (t !== null && Number(t) < 0) return !1;
  const r = e.getComputedStyle(n);
  return r.display === "none" || r.visibility === "hidden" ? !1 : n.getClientRects().length > 0;
}
function ru(n) {
  if (!n) return !0;
  const e = n.ownerDocument, t = e.activeElement;
  return !t || t === e.body || t === e.documentElement ? !0 : n.contains(t);
}
function iu(n, e) {
  if (e && _a(e)) {
    e.focus();
    return;
  }
  const t = n == null ? void 0 : n.firstElementChild;
  if (t) {
    for (const r of t.querySelectorAll(Ng))
      if (_a(r)) {
        r.focus();
        return;
      }
  }
}
function qs({
  expanded: n,
  collapsedWidth: e,
  expandedWidth: t,
  trigger: r,
  field: i,
  rootRef: o,
  shrink: s = !1,
  stretch: a = !1,
  className: l = "",
  style: c,
  ...u
}) {
  const d = N(null), f = N(null), [h, m] = ne(null), g = (C) => {
    d.current = C, typeof o == "function" ? o(C) : o && (o.current = C);
  };
  mt(() => {
    if (n) return;
    const C = d.current;
    if (!C || (f.current = C.getBoundingClientRect().width, typeof ResizeObserver > "u")) return;
    const F = new ResizeObserver(() => {
      f.current = C.getBoundingClientRect().width;
    });
    return F.observe(C), () => F.disconnect();
  }, [n]), mt(() => {
    if (!n || e !== "auto") {
      m(null);
      return;
    }
    m(f.current);
    const C = requestAnimationFrame(() => m(null));
    return () => cancelAnimationFrame(C);
  }, [n, e]);
  const [v, y] = ne(!1), [x, S] = ne(null), k = N(!1);
  mt(() => {
    if (n) {
      k.current = !0, y(!1), S(null);
      return;
    }
    if (!k.current || e !== "auto") return;
    k.current = !1, y(!0);
    let C = 0, F = 0;
    return (() => {
      var D;
      const w = (D = d.current) == null ? void 0 : D.firstElementChild, A = (w == null ? void 0 : w.getBoundingClientRect().width) ?? 0;
      A > 0 ? (C = requestAnimationFrame(() => S(A)), F = window.setTimeout(() => {
        y(!1), S(null);
      }, Jt + 30)) : y(!1);
    })(), () => {
      cancelAnimationFrame(C), window.clearTimeout(F);
    };
  }, [n, e]);
  const E = n ? h ?? t : v ? x ?? t : e === "auto" ? "auto" : e;
  return /* @__PURE__ */ I(
    "div",
    {
      ...u,
      ref: g,
      className: `relative ${a ? "flex" : "inline-flex"} ${s ? "shrink-0" : ""} ${l}`,
      style: {
        ...c,
        width: a ? "100%" : E,
        transition: "width 220ms cubic-bezier(0.32, 0.72, 0, 1)"
      },
      children: [
        /* @__PURE__ */ p(
          "div",
          {
            className: `${a ? "w-full" : e === "auto" ? "w-auto" : "w-full"} origin-left ${n ? "opacity-0 pointer-events-none" : "opacity-100"} motion-reduce:transition-none`,
            style: {
              transform: n ? "scaleX(0.98)" : "scaleX(1)",
              transition: "opacity 150ms ease, transform 220ms cubic-bezier(0.32, 0.72, 0, 1)"
            },
            "aria-hidden": n,
            inert: n,
            children: r
          }
        ),
        /* @__PURE__ */ p(
          "div",
          {
            className: `absolute inset-0 origin-left ${n ? "opacity-100" : "opacity-0 pointer-events-none"} motion-reduce:transition-none`,
            style: {
              transform: n ? "scaleX(1)" : "scaleX(0.96)",
              transition: "opacity 150ms ease, transform 220ms cubic-bezier(0.32, 0.72, 0, 1)"
            },
            "aria-hidden": !n,
            inert: !n,
            children: i
          }
        )
      ]
    }
  );
}
function Eg({
  value: n,
  onChange: e,
  triggerLabel: t = "Filter",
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
  actions: v,
  leadingIcon: y,
  showClear: x = !0,
  onSubmit: S,
  onCancel: k,
  cancelOnEscape: E = !1,
  cancelOnOutside: C = !1,
  className: F = "",
  "aria-label": M
}) {
  const [w, A] = ne(h), D = N(w);
  D.current = w;
  const $ = N(null), q = N(null), _ = N(null), oe = Ei(), le = bt(), ce = J(9, 13, le), P = Q((B) => {
    D.current !== B && (D.current = B, A(B), m == null || m(B));
  }, [m]), H = Q((B = !1) => {
    var he;
    P(!1), (he = q.current) == null || he.blur(), B && requestAnimationFrame(() => {
      var X;
      return (X = _.current) == null ? void 0 : X.focus();
    });
  }, [P]), V = Q(() => {
    const B = q.current;
    if (!B) return;
    B.focus({ preventScroll: !0 });
    const he = B.value.length;
    B.setSelectionRange(he, he);
  }, []), ye = Q(() => {
    D.current || Qu(() => P(!0)), V();
  }, [P, V]);
  se(() => {
    h && !D.current && P(!0);
  }, [h, P]), mt(() => {
    h && w && V();
  }, [h, w, V]), se(() => {
    var X;
    if (!w) return;
    const B = ((X = $.current) == null ? void 0 : X.ownerDocument) ?? document, he = (ve) => {
      var De;
      const xe = ve.target;
      xe && ((De = $.current) != null && De.contains(xe) || (C && (k == null || k()), H()));
    };
    return B.addEventListener("pointerdown", he, !0), () => B.removeEventListener("pointerdown", he, !0);
  }, [w, H, C, k]);
  const T = Q((B) => {
    var X;
    if (!w) return;
    const he = B.relatedTarget;
    he && ((X = $.current) != null && X.contains(he)) || (C && (k == null || k()), H());
  }, [w, H, C, k]), ue = Q((B) => {
    if (B.key === "Enter") {
      if (B.preventDefault(), sn(B)) return;
      S == null || S(n), H(!0);
      return;
    }
    B.key === "Escape" && (B.preventDefault(), B.stopPropagation(), E ? k == null || k() : e(""), H(!0));
  }, [e, H, E, k, S, n]), Se = r === void 0 ? /* @__PURE__ */ p(pi, { className: "w-3.5 h-3.5" }) : r, me = y === void 0 ? Se : y, Ae = 8 + (((v == null ? void 0 : v.length) || 0) + (x && n ? 1 : 0)) * (oe.box + 2), ke = (B) => /* @__PURE__ */ p(
    "span",
    {
      style: { width: oe.icon, height: oe.icon },
      className: "flex items-center justify-center [&>svg]:w-full [&>svg]:h-full",
      children: B
    }
  );
  return /* @__PURE__ */ p(
    qs,
    {
      expanded: w,
      collapsedWidth: o,
      expandedWidth: s,
      rootRef: $,
      shrink: !0,
      stretch: g,
      "data-morph-search": !0,
      "data-theme": d,
      "data-expanded": w ? "true" : "false",
      className: F,
      onBlur: T,
      trigger: /* @__PURE__ */ p(
        Pt,
        {
          ref: _,
          type: "button",
          variant: a,
          size: "minimal",
          theme: d,
          icon: Se,
          collapse: l,
          iconWithLabel: c,
          revealOnHover: u,
          active: f,
          keepLabelOnActive: !0,
          onClick: ye,
          className: `${l ? "w-auto" : "w-full"} ${g ? "justify-center" : "justify-start"} ${w ? "pointer-events-none" : ""}`,
          tabIndex: w ? -1 : 0,
          "aria-expanded": w,
          "aria-label": M || t,
          "data-morph-search-trigger": !0,
          children: /* @__PURE__ */ p("span", { className: `min-w-0 ${l ? "" : "truncate"}`, children: t })
        }
      ),
      field: /* @__PURE__ */ I(Mt, { children: [
        me && /* @__PURE__ */ p(
          "span",
          {
            className: "ui-icon absolute top-1/2 -translate-y-1/2 pointer-events-none",
            style: { left: ce, width: oe.icon, height: oe.icon },
            children: ke(me)
          }
        ),
        /* @__PURE__ */ p(
          "input",
          {
            ref: q,
            value: n,
            onChange: (B) => e(B.target.value),
            onKeyDown: ue,
            placeholder: i,
            "aria-label": M || i,
            tabIndex: w ? 0 : -1,
            "data-morph-search-input": !0,
            style: { paddingLeft: me ? ce + oe.icon + 6 : 10, paddingRight: Ae },
            className: `${Zn("sm")} w-full`
          }
        ),
        /* @__PURE__ */ I("span", { className: "absolute right-1 top-1/2 -translate-y-1/2 flex items-center gap-0.5", children: [
          v == null ? void 0 : v.map((B) => /* @__PURE__ */ p(
            "button",
            {
              type: "button",
              "aria-label": B.label,
              title: B.label,
              tabIndex: w ? 0 : -1,
              onMouseDown: (he) => he.preventDefault(),
              onClick: () => {
                B.onClick(n, { close: () => H(!0) }), B.keepOpen || H(!0);
              },
              style: { width: oe.box, height: oe.box },
              className: "flex items-center justify-center rounded text-zinc-400 hover:text-zinc-700",
              "data-morph-search-action": B.key,
              children: ke(B.icon)
            },
            B.key
          )),
          x && n && /* @__PURE__ */ p(
            "button",
            {
              type: "button",
              "aria-label": "Clear",
              tabIndex: w ? 0 : -1,
              onClick: () => {
                var B;
                e(""), (B = q.current) == null || B.focus({ preventScroll: !0 });
              },
              style: { width: oe.box, height: oe.box },
              className: "flex items-center justify-center rounded text-zinc-400 hover:text-zinc-700",
              "data-morph-search-clear": !0,
              children: /* @__PURE__ */ p(br, { size: oe.icon })
            }
          )
        ] })
      ] })
    }
  );
}
function Uv({
  triggerLabel: n,
  triggerIcon: e = /* @__PURE__ */ p(bo, { className: "w-3.5 h-3.5" }),
  fieldIcon: t = null,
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
  const m = (y) => {
    i == null || i(y), s && l("");
  }, g = () => {
    o == null || o(), a && l("");
  }, v = [
    ...r,
    ...i ? [{
      key: "submit",
      label: "Submit",
      icon: /* @__PURE__ */ p(vr, { className: "w-3.5 h-3.5" }),
      onClick: m
    }] : [],
    ...o ? [{
      key: "cancel",
      label: "Cancel",
      icon: /* @__PURE__ */ p(br, { className: "w-3.5 h-3.5" }),
      onClick: g
    }] : []
  ];
  return /* @__PURE__ */ p(
    Eg,
    {
      ...h,
      value: c,
      onChange: l,
      triggerLabel: n,
      triggerIcon: e,
      triggerCollapse: d,
      iconWithLabel: f,
      leadingIcon: t,
      actions: v,
      showClear: !1,
      variant: u,
      onSubmit: i ? m : void 0,
      onCancel: o ? g : void 0,
      cancelOnEscape: !!o,
      cancelOnOutside: !!o
    }
  );
}
function Mg(n) {
  return !(n.disabled || n.tone === "create" || n.checkable === !1);
}
function Tg(n, e) {
  if (e)
    try {
      const t = e(n);
      return !t || typeof t.label != "string" || !t.label.trim() || typeof t.open != "function" ? void 0 : t;
    } catch {
      return;
    }
}
function Rg(n, e, t = !1) {
  const r = e.trim();
  return r ? n ? n.endsWith(", ") ? `${n}${r}` : n.endsWith(",") ? `${n} ${r}` : `${n}${t ? ", " : ""}${r}` : r : n;
}
function Ig(n) {
  return n.split(",").map((e) => e.trim().toLowerCase()).filter(Boolean);
}
function Ag(n, e, t) {
  if (t.length === 0) return { matched: !1 };
  const r = n.label.toLowerCase(), i = (n.detail || "").toLowerCase(), o = ((e == null ? void 0 : e.label) || "").toLowerCase(), s = n.fields || [], a = [
    r,
    i,
    o,
    n.keywords || "",
    ...s.map((l) => l.value.toLowerCase())
  ].join(`
`);
  if (!t.every((l) => a.includes(l))) return { matched: !1 };
  if (t.every((l) => r.includes(l) || o.includes(l))) return { matched: !0 };
  for (const l of t) {
    const c = s.find((u) => u.value.toLowerCase().includes(l));
    if (c) {
      const u = c.value.trim();
      return { matched: !0, detail: `${c.label}: ${u.length > 48 ? `${u.slice(0, 47)}…` : u}` };
    }
    if (i.includes(l)) return { matched: !0, detail: n.detail };
  }
  return { matched: !0 };
}
function ou(n, e, t) {
  const r = Ig(t), i = r.length > 0, o = new Map(e.map((c) => [c.key, c])), s = [];
  for (const c of n) {
    const { matched: u, detail: d } = Ag(c, c.group ? o.get(c.group) : void 0, r);
    u && s.push({ item: c, detail: d });
  }
  const a = new Set(s.map((c) => c.item.group).filter(Boolean)), l = i ? e.filter((c) => a.has(c.key) || c.label.toLowerCase().includes(t.trim().toLowerCase())) : e;
  return { hits: s, visibleGroups: l, hasQuery: i };
}
function $g(n) {
  var u;
  const { hits: e, visibleGroups: t, hasQuery: r } = ou(n.items, n.groups, n.query), i = [];
  n.query.trim();
  const o = n.items.filter((d) => d.pinned), s = n.items.filter((d) => !d.pinned), a = e.filter((d) => d.item.pinned), l = e.filter((d) => !d.item.pinned);
  if (!r) {
    for (const d of o) i.push({ kind: "item", hit: { item: d } });
    if (n.browseAll) {
      for (const d of s) i.push({ kind: "item", hit: { item: d } });
      return i;
    }
    if (n.browseGroups !== !1)
      for (const d of t) {
        i.push({ kind: "group", group: d });
        const f = ((u = n.expandedGroups) == null ? void 0 : u.has(d.key)) ?? !1;
        if (n.includeGroupItems)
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
  for (const d of t) {
    i.push({ kind: "group", group: d }), c.add(d.key);
    for (const f of l)
      f.item.group === d.key && i.push({ kind: "item", hit: f });
  }
  for (const d of l)
    (!d.item.group || !c.has(d.item.group)) && i.push({ kind: "item", hit: d });
  return i.length === 0 && (i.push({ kind: "empty" }), (n.emptyActionLabels || []).forEach((d, f) => {
    i.push({ kind: "action", label: d, actionIndex: f });
  })), i;
}
const Dg = St.forwardRef(function({ itemId: e, label: t, box: r, iconSize: i, tabIndex: o, style: s, buttonRef: a, onActivate: l, onEscape: c, onTab: u }, d) {
  const f = Co(() => {
  }, !1), h = Q((m) => {
    a == null || a(m), typeof d == "function" ? d(m) : d && (d.current = m);
  }, [a, d]);
  return /* @__PURE__ */ p(
    "button",
    {
      ref: h,
      type: "button",
      tabIndex: o,
      "data-search-edit": e,
      "aria-label": t,
      title: t,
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
      children: /* @__PURE__ */ p(Hu, { size: i, "aria-hidden": "true" })
    }
  );
});
function su({
  items: n,
  groups: e = [],
  mode: t = "expandable",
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
  expandableGroups: v = !1,
  browseExpanded: y = !1,
  groupExpandMode: x = "multiple",
  browseAll: S = !1,
  selectedId: k,
  autoFocus: E = !0,
  collapsedWidth: C = 128,
  expandedWidth: F = 288,
  panelWidth: M,
  panelMinWidth: w,
  keepAllRows: A = !1,
  maxMenuHeight: D = 420,
  theme: $ = "light",
  morph: q = !0,
  emptyTitle: _,
  emptyHint: oe,
  renderEmpty: le,
  emptyActions: ce,
  leadingActions: P,
  hideLeadingOnEmpty: H = !1,
  footerActions: V,
  fieldActions: ye,
  multiple: T,
  open: ue,
  onOpenChange: Se,
  hideTrigger: me = !1,
  anchorRef: Re,
  portalTarget: qe,
  renderTrigger: Ae,
  renderItem: ke,
  editRecord: B,
  onEditPendingChange: he,
  onEditExitTab: X,
  highlightOnOpen: ve = !0,
  ref: xe
}) {
  const De = c !== void 0, Me = Wr(), [dt, rt] = ne(""), be = De ? c : dt, Fe = Q((b) => {
    De || rt(b), u == null || u(b);
  }, [De, u]), z = ue !== void 0, [te, ge] = ne(!1), ie = z ? ue : te, ee = Q((b) => {
    z || ge(b), Se == null || Se(b);
  }, [z, Se]), [Te, $e] = ne(t === "inline"), Ze = Ye(() => e.map((b) => b.key).join("\0"), [e]), Ve = Ye(() => new Set(Ze ? Ze.split("\0") : []), [Ze]), [W, fe] = ne(() => y ? Ve : /* @__PURE__ */ new Set()), [Ue, Be] = ne(!1), [Le, Xt] = ne(0), Kt = N(0), j = N(!1), Ee = N(null), _e = N(null), Pe = Q((b, R = "keyboard") => {
    const Y = R === "pointer";
    Kt.current === b && j.current === Y || (Kt.current = b, j.current = Y, Xt(b));
  }, []), Ct = Q((b, R) => {
    Eo(R.nativeEvent) && Pe(b, "pointer");
  }, [Pe]), ze = N(null), et = N(null), nn = N(null), Nt = N(null), qt = N(null), Vt = N(0), K = wo();
  Mi(K);
  const Z = ei(), Ce = Ti(), it = Ts(), Ge = mf(), tt = Dl(), pt = Ei(), gt = bt(), st = nt ? Math.max(32, J(32, 44, gt)) : 20, $t = nt ? Math.max(16, J(16, 20, gt)) : 14, Qt = 8 + (((ye == null ? void 0 : ye.length) || 0) + (be ? 1 : 0)) * (pt.box + 2), [hn, wr] = ne({ top: 0, left: 0, maxH: 288, ready: !1 }), [tr, kr] = ne(0);
  gl({
    anchorRef: Re ?? ze,
    panelRef: Nt,
    open: ie,
    maxHeight: D,
    anchorRectRef: qt,
    onPosition: (b) => wr({ top: b.top, left: b.left, maxH: b.maxH, ready: b.ready })
  }), se(() => {
    const b = (Re == null ? void 0 : Re.current) ?? ze.current;
    !ie || !b || kr(b.getBoundingClientRect().width);
  }, [ie, Te, Re]);
  const [Dn, nr] = ne(!1);
  se(() => {
    ie && nr(!0);
  }, [ie]);
  const L = So({
    visible: ie,
    morph: q,
    anchor: () => {
      var b;
      return ((b = (Re == null ? void 0 : Re.current) ?? ze.current) == null ? void 0 : b.getBoundingClientRect()) ?? null;
    },
    ref: Nt,
    cloneOnUnmount: !0,
    onClosed: () => nr(!1)
  });
  se(() => {
    var R;
    if (!Dn) return;
    const b = (R = Nt.current) == null ? void 0 : R.querySelector("[data-search-scroller]");
    if (b)
      return ws(b);
  }, [Dn]);
  const pe = (ce || []).map(
    (b) => typeof b.label == "function" ? b.label(be) : b.label
  ), re = Ye(
    () => $g({
      items: n,
      groups: e,
      /* show-all mode: the query only moves the highlight, every option stays
         in the list (the old I/E + D/N autocomplete contract). */
      query: A ? "" : be,
      browseGroups: g || y || v,
      browseAll: S,
      expandedGroups: W,
      emptyActionLabels: pe
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [n, e, be, A, g, y, v, S, W, pe.join("\0")]
  ), Ke = Ye(
    () => (P || []).map((b, R) => ({
      kind: "action",
      label: typeof b.label == "function" ? b.label(be) : b.label,
      actionIndex: R,
      source: "leading"
    })),
    [P, be]
  ), He = Ye(
    () => (V || []).map((b, R) => ({
      kind: "action",
      label: typeof b.label == "function" ? b.label(be) : b.label,
      actionIndex: R,
      source: "footer"
    })),
    [V, be]
  ), Je = re.some((b) => b.kind === "empty"), xt = Ke.length > 0 && !(H && Je), je = xt ? Ke.length : 0, We = Ye(
    () => [...xt ? Ke : [], ...re, ...He],
    [xt, Ke, re, He]
  ), _t = !!f || v && !be.trim(), wt = Ye(
    () => We.map((b, R) => ({ row: b, index: R })).filter((b) => !(b.row.kind === "empty" || b.row.kind === "item" && b.row.hidden || b.row.kind === "group" && !_t)),
    [We, _t]
  ), _n = (v || y) && !be.trim(), jt = ie && Le >= 0 && wt.some((b) => b.index === Le) ? `${Me}-opt-${Le}` : void 0, ct = !!T, jn = Ye(
    () => n.filter((b) => b.checkable !== !1).map((b) => b.id),
    [n]
  ), pn = Ye(() => be.trim() ? ou(n, e, be).hits.filter((b) => b.item.checkable !== !1).map((b) => b.item.id) : jn, [n, e, be, jn]), rr = Ye(() => new Set(pn), [pn]), Yt = Ye(() => {
    const b = new Set((T == null ? void 0 : T.disabledIds) ?? []);
    for (const R of n) R.disabled && b.add(R.id);
    return Array.from(b);
  }, [n, T == null ? void 0 : T.disabledIds]), at = Nl({
    mode: (T == null ? void 0 : T.mode) ?? "draft",
    selectedIds: (T == null ? void 0 : T.selectedIds) ?? Ml,
    itemIds: jn,
    visibleIds: pn,
    max: T == null ? void 0 : T.max,
    disabledIds: Yt,
    indicator: T == null ? void 0 : T.indicator,
    onCommit: T == null ? void 0 : T.onCommit,
    onDraftChange: T == null ? void 0 : T.onDraftChange,
    onToggle: T == null ? void 0 : T.onToggle
  }), Rn = N(at.reset);
  Rn.current = at.reset;
  const Do = typeof (T == null ? void 0 : T.commitLabel) == "function" ? T.commitLabel(at.count) : (T == null ? void 0 : T.commitLabel) ?? `Select ${at.count}`, [Ut, ri] = ne(null), rn = N(null), ii = N(!0), mn = N(he);
  mn.current = he, se(() => (ii.current = !0, () => {
    var b;
    ii.current = !1, rn.current && (rn.current = null, (b = mn.current) == null || b.call(mn, !1));
  }), []);
  const oi = N(/* @__PURE__ */ new Map()), Sr = N(null), [on, Cr] = ne({}), [Ln, si] = ne(null), Nr = Ye(
    () => new Set((T == null ? void 0 : T.disabledIds) ?? []),
    [T == null ? void 0 : T.disabledIds]
  ), Pn = Q((b) => !!b.disabled || ct && Nr.has(b.id), [ct, Nr]), Cn = Q((b) => {
    if (!b || b.kind !== "item" || b.hidden) return null;
    const R = b.hit.item;
    if (!Mg(R) || Pn(R)) return null;
    const Y = Tg(R, B);
    return Y ? { item: R, action: Y } : null;
  }, [B, Pn]), Wn = Ye(() => {
    if (!B || Ut) return [];
    const b = [];
    return re.forEach((R, Y) => {
      const U = Cn(R);
      U && b.push({ item: U.item, rowIndex: je + Y, action: U.action });
    }), b;
  }, [B, Ut, re, je, Cn]), Er = Ye(
    () => nt ? Wn : Wn.filter((b) => b.rowIndex === Le),
    [Wn, Le]
  ), qn = Q(() => {
    const b = Nt.current;
    if (!b) return;
    const R = b.getBoundingClientRect(), Y = b.querySelector("[data-search-scroller]"), U = (Y == null ? void 0 : Y.getBoundingClientRect()) ?? R;
    let de = U.top;
    for (const ht of b.querySelectorAll("[data-sticky-header]"))
      for (const kt of Array.from(ht.children)) {
        const Lt = kt.getBoundingClientRect();
        Lt.height > 0 && Lt.top <= U.top + 1 && Lt.bottom > de && Lt.bottom < U.bottom && (de = Math.min(Lt.bottom, U.bottom));
      }
    const Ie = {
      top: Math.round(Math.max(0, de - R.top)),
      right: Math.round(Math.max(0, R.right - U.right)),
      bottom: Math.round(Math.max(0, R.bottom - U.bottom)),
      left: Math.round(Math.max(0, U.left - R.left))
    };
    si((ht) => JSON.stringify(ht) === JSON.stringify(Ie) ? ht : Ie);
    const ft = new Set(Er.map((ht) => ht.item.id)), ot = {};
    for (const ht of Wn) {
      if (!ft.has(ht.item.id)) continue;
      const kt = b.querySelector(`[data-search-row="${ht.rowIndex}"]`);
      if (!kt) continue;
      const Lt = kt.querySelector("[data-search-edit-slot]"), Ot = kt.getBoundingClientRect(), On = Lt ? Lt.getBoundingClientRect() : null, yn = On ?? {
        top: Ot.top + (Ot.height - st) / 2,
        bottom: Ot.top + (Ot.height + st) / 2,
        left: Ot.right - st - 4,
        width: st,
        height: st
      };
      yn.bottom <= de || yn.top >= U.bottom || (ot[ht.item.id] = {
        top: Math.round(yn.top - R.top),
        left: Math.round(yn.left - R.left),
        width: Math.round(On ? yn.width : st),
        height: Math.round(On ? yn.height : st)
      });
    }
    Cr((ht) => JSON.stringify(ht) === JSON.stringify(ot) ? ht : ot);
  }, [Wn, Er, st]);
  mt(() => {
    !ie || Ut || !B || qn();
  }, [ie, Ut, B, qn, re, W, Le, be, hn.ready, hn.left, hn.top, n, at.count]), se(() => {
    var de, Ie;
    if (!ie || Ut || !B) return;
    const b = (de = Nt.current) == null ? void 0 : de.querySelector("[data-search-scroller]");
    if (!b) return;
    let R = 0;
    const Y = () => {
      R || (R = requestAnimationFrame(() => {
        R = 0, qn();
      }));
    };
    b.addEventListener("scroll", Y, { passive: !0 }), window.addEventListener("resize", Y);
    let U = null;
    if (typeof ResizeObserver < "u") {
      U = new ResizeObserver(Y), U.observe(b);
      for (const ft of ((Ie = Nt.current) == null ? void 0 : Ie.querySelectorAll("[data-search-group-items]")) ?? [])
        U.observe(ft);
    }
    return () => {
      b.removeEventListener("scroll", Y), window.removeEventListener("resize", Y), U == null || U.disconnect(), R && cancelAnimationFrame(R);
    };
  }, [ie, Ut, B, qn, W]);
  const zn = Q(() => {
    const b = (Re == null ? void 0 : Re.current) ?? ze.current;
    if (!b) return null;
    const R = [];
    et.current && R.push(et.current), R.push(...Array.from(b.querySelectorAll("[data-search-input], input, textarea, [data-search-trigger]")));
    for (const Y of R) {
      if (!Y.isConnected || Y.getAttribute("tabindex") === "-1" || Y.closest('[inert], [hidden], [aria-hidden="true"]')) continue;
      const U = Y.ownerDocument.defaultView;
      if (U) {
        const de = U.getComputedStyle(Y);
        if (de.display === "none" || de.visibility === "hidden") continue;
      }
      return Y;
    }
    return null;
  }, [Re]), O = Q(() => {
    var b;
    (b = zn()) == null || b.focus({ preventScroll: !0 });
  }, [zn]), G = Q((b) => {
    var ft;
    if (rn.current) return;
    const R = re.find((ot) => ot.kind === "item" && !ot.hidden && ot.hit.item.id === b), Y = Cn(R);
    if (!Y) return;
    const { item: U, action: de } = Y;
    rn.current = b, ri(b), (ft = mn.current) == null || ft.call(mn, !0);
    let Ie;
    try {
      Ie = Promise.resolve(de.open());
    } catch {
      Ie = Promise.resolve("unavailable");
    }
    Ie.catch(() => "unavailable").then(() => {
      var Ot, On, yn;
      if (!ii.current) return;
      rn.current = null, ri(null), (Ot = mn.current) == null || Ot.call(mn, !1);
      const ot = ((On = (Re == null ? void 0 : Re.current) ?? ze.current) == null ? void 0 : On.ownerDocument) ?? document, ht = ot.activeElement, kt = ht instanceof Element ? ht : null;
      (!kt || kt === ot.body || kt === ot.documentElement || !!((yn = kt.closest) != null && yn.call(kt, '[role="dialog"], [data-search-panel], [data-search-edit-layer]'))) && O();
    });
  }, [re, Cn, O, Re]), we = Q((b) => {
    const R = oi.current.get(b);
    return !R || !R.isConnected ? !1 : (R.focus({ preventScroll: !0 }), !0);
  }, []), Xe = Q(() => {
    O();
  }, [O]), Qe = Q((b) => {
    if (X) {
      X(b);
      return;
    }
    const R = zn();
    if (R) {
      const Y = mi(R), U = b ? Y.prev[0] : Y.next[0];
      U ? U.focus() : R.blur();
    }
  }, [X, zn]), Oe = Q((b = !0) => {
    var R;
    rn.current || (ee(!1), t === "expandable" && ((R = et.current) == null || R.blur(), $e(!1), b && requestAnimationFrame(() => {
      ru(ze.current) && iu(ze.current, nn.current);
    })), z || Fe(""), Pe(0), fe(y ? Ve : /* @__PURE__ */ new Set()), h == null || h());
  }, [t, h, Fe, y, Ve, z, ee]);
  se(() => {
    if (be.trim() || !y) {
      fe((b) => b.size ? /* @__PURE__ */ new Set() : b);
      return;
    }
    fe((b) => b.size === Ve.size && [...Ve].every((R) => b.has(R)) ? b : Ve);
  }, [be, y, Ve]);
  const Et = N(!1), lt = N(!1);
  mt(() => {
    if (!ie) {
      Et.current = !1, lt.current = !1, Be(!1), y || fe((de) => de.size ? /* @__PURE__ */ new Set() : de);
      return;
    }
    if (Et.current || !v || be.trim()) return;
    const b = k ? [k] : [...(T == null ? void 0 : T.selectedIds) ?? []], R = new Set(b), Y = R.size ? e.filter((de) => n.some((Ie) => Ie.group === de.key && R.has(Ie.id))).map((de) => de.key) : [];
    if (Y.length === 0) {
      Et.current = !0;
      return;
    }
    const U = x === "single" ? Y.slice(0, 1) : Y;
    if (!U.every((de) => W.has(de))) {
      lt.current = !0, Be(!0), fe(new Set(U));
      return;
    }
    if (ve && k) {
      const de = We.findIndex((Ie) => Ie.kind === "item" && Ie.hit.item.id === k);
      de >= 0 && Pe(de);
    }
    Et.current = !0;
  }, [ie, v, be, e, n, k, T == null ? void 0 : T.selectedIds, x, W, We, ve, Pe, y]);
  const Ht = Q((b) => {
    fe((R) => {
      const Y = new Set(R);
      return Y.has(b) ? Y.delete(b) : (x === "single" && Y.clear(), Y.add(b)), Y;
    });
  }, [x]), Dt = Q(() => {
    var R;
    if (ie) {
      (R = et.current) == null || R.focus();
      return;
    }
    if (Rn.current(), t === "expandable" && !Te) {
      const Y = ze.current;
      if (Y) {
        const U = Y.style.transition, de = Y.style.width;
        Y.style.transition = "none", Y.style.width = `${F}px`;
        const Ie = Y.getBoundingClientRect();
        qt.current = { left: Ie.left, top: Ie.top, width: Ie.width, height: Ie.height }, Y.style.width = de, Y.offsetWidth, Y.style.transition = U, window.clearTimeout(Vt.current), Vt.current = window.setTimeout(() => {
          qt.current = null;
        }, Jt + 80);
      }
    }
    $e(!0), ee(!0);
    const b = k ? re.findIndex((Y) => Y.kind === "item" && Y.hit.item.id === k) : -1;
    Pe(b >= 0 ? je + b : ve ? je : -1);
  }, [ie, t, Te, F, je, re, k, ve]);
  se(() => () => {
    window.clearTimeout(Vt.current), qt.current = null;
  }, []), se(() => {
    ie || (Ee.current = null), _e.current = null;
  }, [ie, be]), mt(() => {
    var b;
    t !== "expandable" || !Te || !ie || !E || (b = et.current) == null || b.focus({ preventScroll: !0 });
  }, [t, Te, ie, E]);
  const dn = N(Oe);
  dn.current = Oe;
  const Mr = ie && !me && (t === "inline" || Te);
  se(() => {
    var U;
    if (!Mr) return;
    const b = ((U = ze.current) == null ? void 0 : U.ownerDocument) ?? document, R = b.defaultView;
    if (!R) return;
    const Y = (de) => {
      if (de.key !== "Escape" || de.defaultPrevented || rn.current) return;
      const Ie = de.target, ft = b.activeElement, ot = (kt) => {
        var Lt, Ot;
        return !!kt && (kt instanceof Element || kt.nodeType === 1) && (((Lt = kt.closest) == null ? void 0 : Lt.call(kt, "[data-search-edit]")) || ((Ot = Sr.current) == null ? void 0 : Ot.contains(kt)));
      };
      if (ot(ft) || ot(Ie)) return;
      const ht = (kt) => {
        var Lt, Ot;
        return !!kt && (((Lt = ze.current) == null ? void 0 : Lt.contains(kt)) || ((Ot = Nt.current) == null ? void 0 : Ot.contains(kt)));
      };
      !ht(ft) && !ht(Ie) || (de.preventDefault(), de.stopImmediatePropagation(), dn.current());
    };
    return R.addEventListener("keydown", Y, !0), () => R.removeEventListener("keydown", Y, !0);
  }, [Mr]), se(() => {
    var Y;
    if (!ie) return;
    const b = ((Y = ze.current) == null ? void 0 : Y.ownerDocument) ?? K;
    if (!b) return;
    const R = (U) => {
      var Ie, ft, ot, ht;
      if (rn.current) return;
      const de = ((Ie = U.composedPath) == null ? void 0 : Ie.call(U)[0]) ?? U.target;
      !de || typeof de.nodeType != "number" || (ft = ze.current) != null && ft.contains(de) || (ot = Nt.current) != null && ot.contains(de) || (ht = Re == null ? void 0 : Re.current) != null && ht.contains(de) || Oe(!1);
    };
    return b.addEventListener("pointerdown", R, !0), () => b.removeEventListener("pointerdown", R, !0);
  }, [ie, Oe, K, Re]);
  const gn = Q((b) => {
    var R;
    if (!rn.current && !(b.kind === "item" && Pn(b.hit.item))) {
      if (b.kind === "item" ? Ee.current = b.hit.item.id : (b.kind === "group" || b.kind === "action") && (Ee.current = null), b.kind === "group") {
        if (ct) {
          const Y = (R = T == null ? void 0 : T.groupToken) == null ? void 0 : R.call(T, b.group.key);
          if (Y) {
            at.canToggle(Y) && at.toggle(Y);
            return;
          }
          const U = n.filter((de) => de.group === b.group.key && de.checkable !== !1 && rr.has(de.id) && !at.isDisabled(de.id)).map((de) => de.id);
          U.length && at.toggleGroup(U);
          return;
        }
        f ? (f(b.group), m && Oe()) : _t && Ht(b.group.key);
        return;
      }
      if (b.kind === "item") {
        if (ct) {
          if (at.canToggle(b.hit.item.id)) {
            const Y = wt.findIndex((de) => de.row === b), U = (de) => {
              const Ie = wt[de];
              return (Ie == null ? void 0 : Ie.row.kind) === "item" ? Ie.row.hit.item.id : null;
            };
            _e.current = Y < 0 ? null : { up: U(Y - 1), down: U(Y + 1) }, at.toggle(b.hit.item.id), Pe(-1, "keyboard");
          }
          return;
        }
        d(b.hit.item), m && Oe();
        return;
      }
      if (b.kind === "action") {
        const Y = b.source === "leading" ? P : b.source === "footer" ? V : ce, U = Y == null ? void 0 : Y[b.actionIndex];
        U && U.onClick(be), m && Oe();
      }
    }
  }, [Oe, m, ce, V, _t, Pn, n, P, T, ct, wt, d, f, be, at, Pe, Ht, rr]), ai = (b) => {
    if (wt.length === 0) return;
    const R = _e.current, Y = b === 1 ? R == null ? void 0 : R.down : R == null ? void 0 : R.up;
    if (Y != null) {
      const ft = wt.find(
        (ot) => ot.row.kind === "item" && ot.row.hit.item.id === Y
      );
      if (ft) {
        _e.current = null, Pe(ft.index);
        return;
      }
    }
    let U = Le;
    if (U < 0 && Ee.current) {
      const ft = wt.find(
        (ot) => ot.row.kind === "item" && ot.row.hit.item.id === Ee.current
      );
      ft && (U = ft.index);
    }
    const de = wt.findIndex((ft) => ft.index === U), Ie = de < 0 ? 0 : (de + b + wt.length) % wt.length;
    Pe(wt[Ie].index);
  };
  ps(xe, () => ({
    moveHighlight: ai,
    activateHighlighted: () => {
      if (j.current) return !1;
      const b = Le >= 0 ? We[Le] : void 0;
      return b ? (gn(b), Pe(-1, "keyboard"), !0) : !1;
    },
    close: Oe,
    selectAll: () => {
      ct && at.setAll(!0);
    },
    setSelection: (b) => {
      at.reset(b);
    },
    editHighlighted: () => {
      if (rn.current) return !1;
      const b = Cn(Le >= 0 ? We[Le] : void 0);
      return b ? (G(b.item.id), !0) : !1;
    },
    focusEditHighlighted: () => {
      const b = Cn(Le >= 0 ? We[Le] : void 0);
      return b ? we(b.item.id) : !1;
    },
    isEditing: () => !!rn.current
  }), [We, Le, gn, Oe, Cn, G, we]);
  const Js = (b) => {
    if (!rn.current) {
      if (B && b.key === "F2" && ie) {
        if (sn(b)) return;
        b.preventDefault(), b.stopPropagation();
        const R = Cn(Le >= 0 ? We[Le] : void 0);
        R && we(R.item.id);
        return;
      }
      if (B && b.key === "Enter" && b.altKey && ie) {
        if (sn(b)) return;
        b.preventDefault(), b.stopPropagation();
        const R = Cn(Le >= 0 ? We[Le] : void 0);
        R && G(R.item.id);
        return;
      }
      if (ct && (b.metaKey || b.ctrlKey) && b.key.toLowerCase() === "a") {
        b.preventDefault(), b.stopPropagation(), at.setAll(!0);
        return;
      }
      if (b.key === "ArrowDown")
        b.preventDefault(), ie ? ai(1) : Dt();
      else if (b.key === "ArrowUp")
        b.preventDefault(), ai(-1);
      else if ((b.key === "ArrowRight" || b.key === "ArrowLeft") && v && ie && !be.trim()) {
        const R = We[Le];
        if ((R == null ? void 0 : R.kind) === "group") {
          const Y = W.has(R.group.key);
          (b.key === "ArrowRight" || Y) && (b.preventDefault(), Ht(R.group.key));
        } else if ((R == null ? void 0 : R.kind) === "item" && b.key === "ArrowLeft" && R.hit.item.group) {
          b.preventDefault();
          const Y = R.hit.item.group;
          W.has(Y) && Ht(Y);
          const U = We.findIndex((de) => de.kind === "group" && de.group.key === Y);
          U >= 0 && Pe(U);
        }
      } else if (b.key === "Enter") {
        if (b.preventDefault(), sn(b)) return;
        const R = We[Le] ?? We[0];
        R && gn(R);
      } else b.key === "Escape" && (b.preventDefault(), Oe());
    }
  }, Xs = (b) => {
    rn.current || t === "expandable" && !Te || (Fe(b), ie || ee(!0));
  };
  se(() => {
    if (A) {
      const R = be.trim().toLowerCase();
      if (!R) {
        const U = k ? re.findIndex((de) => de.kind === "item" && de.hit.item.id === k) : -1;
        Pe(U >= 0 ? je + U : -1);
        return;
      }
      const Y = re.findIndex((U) => U.kind === "item" && U.hit.item.label.toLowerCase().includes(R));
      Pe(Y >= 0 ? je + Y : -1);
      return;
    }
    if (z) {
      const R = be.trim().toLowerCase();
      if (!!R && n.some((U) => U.id.toLowerCase() === R || U.label.toLowerCase() === R)) {
        Pe(-1);
        return;
      }
      if (!ct) {
        const U = re.findIndex((de) => de.kind === "item" && de.hit.item.tone !== "create");
        if (U >= 0) {
          Pe(je + U);
          return;
        }
      }
    }
    const b = re.findIndex((R) => R.kind === "item");
    Pe(b >= 0 ? je + b : je);
  }, [be]), se(() => {
    if (!ie || be.trim()) return;
    const b = k ? re.findIndex((R) => R.kind === "item" && R.hit.item.id === k) : -1;
    Pe(b >= 0 ? je + b : ve ? je : -1);
  }, [ie]), mt(() => {
    ie && Rn.current();
  }, [ie]);
  const Qs = (b) => /* @__PURE__ */ I("span", { className: "absolute right-1 top-1/2 -translate-y-1/2 flex items-center gap-0.5", children: [
    ye == null ? void 0 : ye.map((R) => /* @__PURE__ */ p(
      "button",
      {
        type: "button",
        "aria-label": R.label,
        title: R.label,
        tabIndex: Te ? 0 : -1,
        onMouseDown: (Y) => Y.preventDefault(),
        onClick: () => {
          R.onClick(be, { close: Oe }), R.keepOpen || Oe();
        },
        style: { width: pt.box, height: pt.box },
        className: "flex items-center justify-center rounded text-zinc-400 hover:text-zinc-700",
        "data-search-field-action": R.key,
        children: /* @__PURE__ */ p(
          "span",
          {
            style: { width: pt.icon, height: pt.icon },
            className: "flex items-center justify-center [&>svg]:w-full [&>svg]:h-full",
            children: R.icon
          }
        )
      },
      R.key
    )),
    be && /* @__PURE__ */ p(
      "button",
      {
        type: "button",
        "aria-label": "Clear search",
        tabIndex: Te ? 0 : -1,
        onMouseDown: (R) => R.preventDefault(),
        onClick: b,
        style: { width: pt.box, height: pt.box },
        className: "ui-icon-btn flex items-center justify-center rounded",
        children: /* @__PURE__ */ p(br, { size: pt.icon })
      }
    )
  ] }), Zs = i === void 0 ? /* @__PURE__ */ p(pi, { className: "w-3.5 h-3.5" }) : i, ea = o === void 0 ? Zs : o, Li = ea ? /* @__PURE__ */ p(
    "span",
    {
      "data-search-field-icon": !0,
      className: "ui-icon absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none flex items-center justify-center [&>svg]:w-full [&>svg]:h-full",
      style: { width: pt.icon, height: pt.icon },
      children: ea
    }
  ) : null, Cu = /* @__PURE__ */ I("div", { className: "relative w-full", children: [
    Li,
    /* @__PURE__ */ p(
      "input",
      {
        ref: et,
        value: be,
        "data-search-input": !0,
        role: "combobox",
        "aria-expanded": ie && !Ut,
        "aria-controls": `${Me}-listbox`,
        "aria-activedescendant": Ut ? void 0 : jt,
        "aria-autocomplete": "list",
        "aria-keyshortcuts": B ? "Alt+Enter F2" : void 0,
        onChange: (b) => Xs(b.target.value),
        onFocus: () => {
          g && Dt();
        },
        onClick: () => {
          g && Dt();
        },
        onKeyDown: Js,
        placeholder: l,
        style: { paddingRight: Qt },
        className: `${Zn("sm")} w-full ${Li ? "pl-8" : ""}`
      }
    ),
    Qs(() => {
      Fe(""), ie || Dt();
    })
  ] }), Nu = /* @__PURE__ */ I("div", { className: "absolute inset-0", children: [
    Li,
    /* @__PURE__ */ p(
      "input",
      {
        ref: et,
        value: be,
        "data-search-input": !0,
        role: "combobox",
        "aria-expanded": ie && !Ut,
        "aria-controls": `${Me}-listbox`,
        "aria-activedescendant": Ut ? void 0 : jt,
        "aria-autocomplete": "list",
        "aria-keyshortcuts": B ? "Alt+Enter F2" : void 0,
        onChange: (b) => Xs(b.target.value),
        onFocus: () => {
          g && Te && Dt();
        },
        onClick: () => {
          g && Te && Dt();
        },
        onKeyDown: Js,
        placeholder: l,
        tabIndex: Te ? 0 : -1,
        style: { paddingRight: Qt },
        className: `${Zn("sm")} h-full w-full ${Li ? "pl-8" : ""}`
      }
    ),
    Qs(() => {
      Fe(""), !ie && Te && Dt();
    })
  ] });
  se(() => {
    if (!ie || j.current) return;
    const b = Nt.current;
    Kn(
      b == null ? void 0 : b.querySelector(`[data-search-row="${Le}"]`),
      "nearest",
      (b == null ? void 0 : b.querySelector("[data-search-scroller]")) ?? null
    );
  }, [ie, Le]);
  const Lo = N(re);
  Lo.current = re;
  const ta = N(k);
  ta.current = k;
  const na = N(T == null ? void 0 : T.selectedIds);
  na.current = T == null ? void 0 : T.selectedIds, mt(() => {
    if (!ie || !lt.current || !Ue) return;
    const b = Nt.current;
    if (!b) return;
    const R = k ? [k] : [...(T == null ? void 0 : T.selectedIds) ?? []];
    if (!R.length) {
      lt.current = !1;
      return;
    }
    const Y = new Set(R), U = re.findIndex((Ie) => Ie.kind === "item" && Y.has(Ie.hit.item.id));
    if (U < 0) {
      lt.current = !1;
      return;
    }
    const de = b.querySelector(`[data-search-row="${je + U}"]`);
    de && (Kn(de, "center", b.querySelector("[data-search-scroller]") ?? null), lt.current = !1);
  }, [ie, W, re, k, T == null ? void 0 : T.selectedIds, Ue, je]), mt(() => {
    Ue && Be(!1);
  }, [Ue]);
  const ra = Sl({
    open: ie,
    block: "center",
    ready: hn.ready,
    scroller: () => {
      var b;
      return ((b = Nt.current) == null ? void 0 : b.querySelector("[data-search-scroller]")) ?? null;
    },
    row: () => {
      var Y;
      let b = -1;
      const R = ta.current;
      if (R)
        b = Lo.current.findIndex((U) => U.kind === "item" && U.hit.item.id === R);
      else {
        const U = na.current;
        if (U && U.length) {
          const de = new Set(U);
          b = Lo.current.findIndex((Ie) => Ie.kind === "item" && de.has(Ie.hit.item.id));
        }
      }
      return b < 0 ? null : ((Y = Nt.current) == null ? void 0 : Y.querySelector(`[data-search-row="${b}"]`)) ?? null;
    }
  }), Po = (b, R, Y = !1) => {
    const U = Le === R, de = !ct && k !== void 0 && b.hit.item.id === k, Ie = ct ? at.isSelected(b.hit.item.id) : de, ft = Pn(b.hit.item), ot = ct && !at.canToggle(b.hit.item.id), ht = b.hit.item.tone === "create" ? $ === "light" ? { background: U ? "#d1fae5" : "#ecfdf5", color: U ? "#065f46" : "#047857" } : { background: U ? "rgba(6, 95, 70, 0.7)" : "rgba(6, 78, 59, 0.4)", color: U ? "#d1fae5" : "#6ee7b7" } : void 0, Lt = !!B && b.hit.item.tone !== "create" && b.hit.item.checkable !== !1 && !ft ? /* @__PURE__ */ p(
      "span",
      {
        "data-search-edit-slot": !0,
        "aria-hidden": "true",
        className: "pointer-events-none inline-flex shrink-0",
        style: { width: st, height: st }
      }
    ) : void 0;
    return /* @__PURE__ */ I(
      "button",
      {
        type: "button",
        role: "option",
        id: `${Me}-opt-${R}`,
        "aria-selected": Ie,
        "aria-disabled": ft || ot ? !0 : void 0,
        tabIndex: -1,
        "data-search-item": b.hit.item.id,
        "data-search-row": R,
        "data-search-create": b.hit.item.tone === "create" ? "" : void 0,
        onMouseDown: (Ot) => Ot.preventDefault(),
        onPointerMove: (Ot) => Ct(R, Ot),
        onClick: () => gn(b),
        style: { ...it, ...Y ? Ge : null, ...b.hit.item.rowStyle, ...ht },
        className: `w-full text-left rounded flex items-center gap-2 outline-none cursor-pointer select-none ${Ce.itemDefault} ${b.hit.item.rowClassName ?? ""} ${de ? "ui-item-selected" : ""} ${U ? "ui-item-highlighted" : ""} ${ft ? "opacity-30 pointer-events-none" : ot ? "opacity-50" : ""}`,
        children: [
          ct && b.hit.item.checkable !== !1 && /* @__PURE__ */ p(lo, { checked: Ie, disabled: ft || ot, indicator: T == null ? void 0 : T.indicator }),
          ke ? /* @__PURE__ */ I(Mt, { children: [
            /* @__PURE__ */ p("span", { className: "flex min-w-0 flex-1 items-center gap-2", children: ke(b.hit.item, { checked: Ie, disabled: ft }) }),
            Lt
          ] }) : /* @__PURE__ */ I(Mt, { children: [
            b.hit.item.icon && /* @__PURE__ */ p("span", { className: `${Ce.icon} shrink-0`, children: b.hit.item.icon }),
            /* @__PURE__ */ p("span", { className: "flex-1 truncate", children: b.hit.item.label }),
            Lt,
            (b.hit.detail || b.hit.item.detail) && /* @__PURE__ */ p("span", { className: "shrink-0 max-w-[55%] truncate text-[10px] text-zinc-400", children: b.hit.detail || b.hit.item.detail }),
            de && /* @__PURE__ */ p(vr, { className: "ui-icon w-3.5 h-3.5 shrink-0", "aria-hidden": !0 })
          ] })
        ]
      },
      `item:${b.hit.item.id}`
    );
  }, Eu = (b, R) => {
    var oa;
    const Y = W.has(b.group.key), U = v && !be.trim(), de = _t, Ie = de && Le === R, ft = ct ? n.filter((Tt) => Tt.group === b.group.key && rr.has(Tt.id) && Tt.checkable !== !1) : [], ot = ft.filter((Tt) => !at.isDisabled(Tt.id)).map((Tt) => Tt.id), ht = ct ? (oa = T == null ? void 0 : T.groupToken) == null ? void 0 : oa.call(T, b.group.key) : void 0, kt = !!ht && at.isSelected(ht), Lt = kt ? "all" : ot.length > 0 ? at.groupState(ot) : "none", Ot = kt ? ft.length : ft.reduce((Tt, Tu) => Tt + (at.isSelected(Tu.id) ? 1 : 0), 0), On = ct && /* @__PURE__ */ p(
      "button",
      {
        type: "button",
        tabIndex: -1,
        "aria-label": `Select all ${b.group.label}`,
        onMouseDown: (Tt) => Tt.preventDefault(),
        onClick: (Tt) => {
          Tt.stopPropagation(), ht ? at.toggle(ht) : ot.length && at.toggleGroup(ot);
        },
        className: `shrink-0 flex items-center justify-center rounded ${ht || ot.length ? "cursor-pointer" : "cursor-not-allowed"}`,
        children: /* @__PURE__ */ p(
          lo,
          {
            checked: Lt === "all",
            indeterminate: Lt === "some",
            disabled: !ht && ot.length === 0,
            indicator: T == null ? void 0 : T.indicator
          }
        )
      }
    ), yn = ct ? /* @__PURE__ */ I("span", { className: `shrink-0 tabular-nums text-[10px] ${de ? "text-[color:var(--ui-text-faint)]" : "opacity-70"}`, children: [
      Ot,
      "/",
      ft.length
    ] }) : b.group.count !== void 0 && /* @__PURE__ */ p("span", { className: `shrink-0 tabular-nums ${de ? "text-[10px] text-[color:var(--ui-text-faint)]" : "opacity-70"}`, children: b.group.count });
    return de ? /* @__PURE__ */ p("div", { "data-sticky-header": !0, children: /* @__PURE__ */ I(
      "div",
      {
        role: "option",
        id: `${Me}-opt-${R}`,
        "aria-selected": !1,
        "aria-expanded": U ? Y : void 0,
        "data-search-group": b.group.key,
        "data-search-row": R,
        onMouseDown: (Tt) => Tt.preventDefault(),
        onPointerMove: (Tt) => Ct(R, Tt),
        onClick: () => {
          U && Ht(b.group.key);
        },
        style: it,
        className: `w-full rounded flex items-center gap-1 outline-none select-none font-medium ${Ce.itemDefault} ${Ie ? "ui-item-highlighted" : ""}`,
        children: [
          On,
          /* @__PURE__ */ I(
            "button",
            {
              type: "button",
              tabIndex: -1,
              onMouseDown: (Tt) => Tt.preventDefault(),
              onClick: (Tt) => {
                Tt.stopPropagation(), gn(b);
              },
              className: "flex w-auto min-w-0 max-w-full cursor-pointer items-center gap-2 text-left",
              children: [
                b.group.icon && /* @__PURE__ */ p("span", { className: `${Ce.icon} shrink-0`, children: b.group.icon }),
                /* @__PURE__ */ p("span", { className: "truncate", children: b.group.label })
              ]
            }
          ),
          /* @__PURE__ */ p("span", { className: "min-w-0 flex-1" }),
          yn,
          U && /* @__PURE__ */ p(
            "button",
            {
              type: "button",
              tabIndex: -1,
              "aria-label": `${Y ? "Collapse" : "Expand"} ${b.group.label}`,
              "aria-expanded": Y,
              onMouseDown: (Tt) => Tt.preventDefault(),
              onClick: (Tt) => {
                Tt.stopPropagation(), Ht(b.group.key);
              },
              style: { width: pt.box, height: pt.box },
              className: "shrink-0 flex cursor-pointer items-center justify-center rounded text-[color:var(--ui-text-muted)] hover:text-[color:var(--ui-text)]",
              children: /* @__PURE__ */ p(
                En,
                {
                  size: pt.icon,
                  className: `transition-transform duration-200 ${Y ? "rotate-180" : ""}`
                }
              )
            }
          )
        ]
      }
    ) }, `group:${b.group.key}`) : /* @__PURE__ */ p("div", { "data-sticky-header": !0, children: /* @__PURE__ */ I(
      "div",
      {
        role: "presentation",
        "data-search-group": b.group.key,
        "data-search-row": R,
        style: tt,
        className: "w-full flex items-center gap-2 select-none font-semibold uppercase tracking-wider ui-label",
        children: [
          On,
          b.group.icon && /* @__PURE__ */ p("span", { className: `${Ce.icon} shrink-0`, children: b.group.icon }),
          /* @__PURE__ */ p("span", { className: "flex-1 truncate", children: b.group.label }),
          yn
        ]
      }
    ) }, `group:${b.group.key}`);
  }, zo = (b, R) => {
    var de;
    const Y = Le === R, U = b.source === "leading" ? P : b.source === "footer" ? V : ce;
    return /* @__PURE__ */ I(
      "button",
      {
        type: "button",
        role: "option",
        id: `${Me}-opt-${R}`,
        "aria-selected": !1,
        tabIndex: -1,
        "data-search-action": b.source || "empty",
        "data-search-row": R,
        onMouseDown: (Ie) => Ie.preventDefault(),
        onPointerMove: (Ie) => Ct(R, Ie),
        onClick: () => gn(b),
        style: it,
        className: `w-full text-left rounded flex items-center gap-2 outline-none cursor-pointer select-none ${Ce.itemDefault} ${Y ? "ui-item-highlighted" : ""}`,
        children: [
          /* @__PURE__ */ p("span", { className: `${Ce.icon} shrink-0`, children: ((de = U == null ? void 0 : U[b.actionIndex]) == null ? void 0 : de.icon) || /* @__PURE__ */ p(bo, { className: "w-3.5 h-3.5" }) }),
          /* @__PURE__ */ p("span", { className: "flex-1 truncate", children: b.label })
        ]
      },
      `${b.source || "empty"}:${b.actionIndex}`
    );
  }, Mu = () => /* @__PURE__ */ p("div", { className: "px-3 py-3 text-center", "data-search-empty": !0, children: le ? le({ query: be, close: Oe }) : /* @__PURE__ */ I(Mt, { children: [
    /* @__PURE__ */ p("div", { className: "mx-auto mb-1.5 flex h-7 w-7 items-center justify-center rounded-full bg-zinc-100 text-zinc-400", children: /* @__PURE__ */ p(pi, { className: "w-3.5 h-3.5" }) }),
    /* @__PURE__ */ p("div", { className: "text-xs font-medium text-zinc-500", children: _ || `No matches for “${be.trim()}”` }),
    /* @__PURE__ */ p("div", { className: "mt-0.5 text-[10px] text-zinc-400", children: oe || "Try a name, phone number, board ID or category." })
  ] }) }, "__empty"), Pi = [];
  for (let b = 0; b < re.length; b++) {
    const R = re[b];
    if (R.kind === "group") {
      const Y = [];
      let U = b + 1;
      for (; U < re.length && re[U].kind === "item" && re[U].hit.item.group === R.group.key; )
        Y.push({ row: re[U], index: U }), U++;
      Pi.push({ group: R, index: b, items: Y }), b = U - 1;
    } else R.kind === "item" ? Pi.push({ row: R, index: b }) : Pi.push({ row: R, index: b });
  }
  const ia = B && !Ut && Wn.length > 0, Oo = ie || Dn ? xo(
    /* @__PURE__ */ I(
      "div",
      {
        ref: L,
        id: `${Me}-panel`,
        "data-search-panel": !0,
        "data-theme": $,
        "data-search-editing": Ut ? "" : void 0,
        "aria-hidden": Ut ? !0 : void 0,
        inert: Ut ? !0 : void 0,
        onPointerEnter: ra.engage,
        onPointerDown: (b) => {
          b.stopPropagation(), ra.engage();
        },
        onMouseDown: (b) => b.stopPropagation(),
        onClick: (b) => b.stopPropagation(),
        onTransitionEnd: (b) => {
          b.target instanceof Element && b.target.matches("[data-search-group-items]") && qn();
        },
        onPointerLeave: () => {
          j.current && Pe(-1, "pointer");
        },
        className: "click-outside-ignore ui-menu rounded-lg shadow-xl z-[200] p-1 flex flex-col select-none min-w-0 overflow-hidden pointer-events-auto",
        style: {
          position: "fixed",
          left: hn.left,
          top: hn.top,
          width: M ?? (t === "expandable" ? F : tr || void 0),
          minWidth: w,
          maxHeight: hn.maxH,
          visibility: hn.ready && !Ut ? "visible" : "hidden"
        },
        children: [
          /* @__PURE__ */ I(
            "div",
            {
              id: `${Me}-listbox`,
              role: "listbox",
              "aria-label": l,
              "aria-multiselectable": ct ? !0 : void 0,
              className: "flex min-h-0 flex-1 flex-col overflow-hidden",
              children: [
                xt && /* @__PURE__ */ I("div", { className: "shrink-0 pb-1", children: [
                  Ke.map((b, R) => zo(b, R)),
                  re.length > 0 && /* @__PURE__ */ p("div", { className: Ce.separator })
                ] }),
                /* @__PURE__ */ I("div", { "data-search-scroller": !0, className: "overflow-y-auto scrollbar-custom flex flex-col min-h-0", children: [
                  re.length === 0 && /* @__PURE__ */ p("div", { className: "px-3 py-3 text-xs text-zinc-400", "data-search-empty": !0, children: le ? le({ query: be, close: Oe }) : /* @__PURE__ */ p(Mt, { children: "Type to search…" }) }),
                  Pi.map((b) => {
                    if (b.group) {
                      const U = W.has(b.group.group.key), de = b.items || [];
                      return /* @__PURE__ */ I(St.Fragment, { children: [
                        Eu(b.group, je + b.index),
                        _n && /* @__PURE__ */ p(
                          "div",
                          {
                            "data-search-group-items": b.group.group.key,
                            "aria-hidden": !U,
                            className: "motion-reduce:transition-none",
                            style: {
                              display: "grid",
                              gridTemplateRows: U ? "1fr" : "0fr",
                              opacity: U ? 1 : 0,
                              transition: Ue ? "none" : "grid-template-rows 220ms cubic-bezier(0.32, 0.72, 0, 1), opacity 150ms ease"
                            },
                            children: /* @__PURE__ */ p("div", { className: "overflow-hidden flex flex-col", children: de.map((Ie) => Po(Ie.row, je + Ie.index, !0)) })
                          }
                        ),
                        !_n && de.map((Ie) => Po(Ie.row, je + Ie.index, !0))
                      ] }, `group:${b.group.group.key}`);
                    }
                    const R = b.row, Y = je + b.index;
                    return R.kind === "empty" ? Mu() : R.kind === "action" ? zo(R, Y) : R.kind === "item" ? Po(R, Y) : null;
                  })
                ] }),
                He.length > 0 && /* @__PURE__ */ I("div", { className: "shrink-0", children: [
                  /* @__PURE__ */ p("div", { className: Ce.separator }),
                  He.map((b, R) => zo(b, je + re.length + R))
                ] }),
                ct && (T == null ? void 0 : T.footer) !== !1 && /* @__PURE__ */ p(
                  Il,
                  {
                    count: at.count,
                    max: T == null ? void 0 : T.max,
                    hiddenCount: (T == null ? void 0 : T.hiddenNote) === !1 ? 0 : at.hiddenCount,
                    clear: (T == null ? void 0 : T.clear) !== !1,
                    theme: $,
                    onClear: at.clear,
                    hero: (T == null ? void 0 : T.mode) === "live" ? void 0 : {
                      label: Do,
                      onClick: () => {
                        at.commit(), Oe();
                      },
                      disabled: at.count === 0
                    }
                  }
                )
              ]
            }
          ),
          ia && /* @__PURE__ */ p(
            "div",
            {
              "data-search-edit-hint": !0,
              className: "shrink-0 border-t border-[color:var(--ui-border)] px-2 pt-1 pb-0.5 text-[10px] text-[color:var(--ui-text-muted)]",
              children: "Alt+Enter edit · F2 actions"
            }
          ),
          ia && /* @__PURE__ */ p(
            "div",
            {
              ref: Sr,
              "data-search-edit-layer": !0,
              className: "pointer-events-none absolute inset-0 z-10",
              style: Ln ? { clipPath: `inset(${Ln.top}px ${Ln.right}px ${Ln.bottom}px ${Ln.left}px)` } : void 0,
              children: Er.map(({ item: b, action: R }) => {
                const Y = on[b.id];
                return Y ? /* @__PURE__ */ p(
                  Dg,
                  {
                    itemId: b.id,
                    label: R.label,
                    box: st,
                    iconSize: $t,
                    tabIndex: nt ? 0 : -1,
                    buttonRef: (U) => {
                      U ? oi.current.set(b.id, U) : oi.current.delete(b.id);
                    },
                    style: { position: "absolute", top: Y.top, left: Y.left, width: Math.max(Y.width, st), height: Math.max(Y.height, st) },
                    onActivate: () => G(b.id),
                    onEscape: Xe,
                    onTab: Qe
                  },
                  b.id
                ) : null;
              })
            }
          )
        ]
      }
    ),
    qe ?? Z ?? (K == null ? void 0 : K.body) ?? document.body
  ) : null;
  return me ? /* @__PURE__ */ I(Mt, { children: [
    /* @__PURE__ */ p("div", { ref: ze, "data-search-menu": !0, "data-mode": "hidden", className: "hidden", "aria-hidden": !0 }),
    Oo
  ] }) : t === "inline" ? /* @__PURE__ */ I("div", { ref: ze, "data-search-menu": !0, "data-mode": t, className: "relative inline-flex", style: { width: "100%" }, children: [
    Cu,
    Oo
  ] }) : /* @__PURE__ */ p(
    qs,
    {
      expanded: Te,
      collapsedWidth: C,
      expandedWidth: F,
      rootRef: ze,
      "data-search-menu": !0,
      "data-mode": t,
      trigger: Ae ? Ae({ open: ie, expanded: Te, toggle: Dt }) : /* @__PURE__ */ p(
        Pt,
        {
          ref: nn,
          type: "button",
          variant: s,
          size: "minimal",
          theme: $ === "dark" ? "dark" : "light",
          icon: Zs,
          onClick: Dt,
          className: `w-full justify-start ${Te ? "pointer-events-none" : ""} ${a ?? ""}`,
          tabIndex: Te ? -1 : 0,
          "data-search-trigger": !0,
          children: /* @__PURE__ */ p("span", { className: "min-w-0 truncate", children: r })
        }
      ),
      field: /* @__PURE__ */ I(Mt, { children: [
        Nu,
        Oo
      ] })
    }
  );
}
function Xn(n, e = "id") {
  return e === "label" ? n.label : n.id;
}
function au(n, e, t = "id") {
  const r = e.find((i) => Xn(i, t) === n);
  return (r == null ? void 0 : r.label) || n;
}
function Lg(n) {
  return n.split(",").map((e) => e.trim()).filter(Boolean);
}
function us(n) {
  const e = n.split(",");
  return (e[e.length - 1] || "").trim();
}
function cr(n, e, t = "id") {
  const r = n.trim();
  if (!r) return "";
  const i = e.find((a) => Xn(a, t) === r);
  if (i) return Xn(i, t);
  const o = r.toLowerCase(), s = e.find((a) => a.label.toLowerCase() === o);
  return s ? Xn(s, t) : r;
}
function ja(n, e, t = "id") {
  const r = /* @__PURE__ */ new Set(), i = [];
  for (const o of Lg(n)) {
    const s = cr(o, e, t);
    !s || r.has(s) || (r.add(s), i.push(s));
  }
  return i;
}
function Pg(n, e, t, r, i) {
  if (i) return ja(n, e, t);
  const o = new Set(e.map((a) => Xn(a, t))), s = ja(n, e, t).filter((a) => o.has(a));
  return s.length === 0 && n.trim() !== "" ? [...r] : s;
}
function zg(n, e, t = "id") {
  const r = n.split(",").map((a) => a.trim()).filter(Boolean), i = n.trimEnd().endsWith(",") ? r : r.slice(0, -1), o = /* @__PURE__ */ new Set(), s = [];
  for (const a of i) {
    const l = cr(a, e, t);
    !l || o.has(l) || (o.add(l), s.push(l));
  }
  return s;
}
function Og(n, e, t, r) {
  const i = e.split(",").map((f) => f.trim());
  if (i.filter(Boolean).length !== t.length)
    return { keys: [], query: us(n), usable: !1 };
  const s = n.split(",").map((f) => f.trim()), a = n.trimEnd().endsWith(",");
  let l = -1;
  for (let f = 0; f < s.length; f += 1)
    s[f] && (l = f);
  const c = [], u = /* @__PURE__ */ new Set();
  let d = "";
  for (let f = 0; f < s.length; f += 1) {
    const h = s[f];
    if (!h) continue;
    const m = f === l && !a, g = f < i.length && i[f] === h && f < t.length;
    if (m && !g) {
      d = h;
      continue;
    }
    const v = g ? t[f] : r(h);
    v && !u.has(v) && (u.add(v), c.push(v));
  }
  return { keys: c, query: d, usable: !0 };
}
function Fg(n, e, t = "id") {
  const r = n.trim();
  if (!r) return !0;
  const i = r.toLowerCase();
  return e.some((o) => Xn(o, t).toLowerCase() === i || o.label.toLowerCase() === i);
}
function Bg(n, e, t = "id") {
  const r = new Set(e.map((i) => Xn(i, t)));
  return n.filter((i) => !r.has(i));
}
function Wa(n, e, t, r, i) {
  return i ? i([...n], [...e]) : r === "count" ? n.length ? `${n.length} selected` : "" : r === "chips" ? "" : n.map((o) => au(o, e, t)).join(", ");
}
const Kg = () => {
};
function Gv({
  values: n,
  onChange: e,
  items: t,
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
  anchoredLabel: v = "Element link anchor",
  placeholder: y = "Select…",
  readOnly: x = !1,
  inputReadOnly: S = !1,
  disabled: k = !1,
  autoFocus: E = !1,
  defaultOpen: C = !1,
  selectAllOnOpen: F = !0,
  uppercase: M = !1,
  allowFreeText: w = !0,
  theme: A,
  className: D = "",
  style: $,
  panelWidth: q,
  panelMinWidth: _,
  initialQuery: oe,
  keepAllRows: le = !1,
  maxMenuHeight: ce,
  portalTarget: P,
  autoGrow: H = !1,
  skipComma: V = !1,
  collapsedWidth: ye = 140,
  expandedWidth: T = 280,
  createLabel: ue,
  onCreateItem: Se,
  onExit: me,
  onEscape: Re,
  onTabExit: qe,
  loadItems: Ae,
  emptyTitle: ke,
  emptyHint: B,
  sortItems: he,
  max: X,
  disabledIds: ve,
  indicator: xe,
  browse: De,
  groupToken: Me
}) {
  const dt = en(), rt = A ?? (dt == null ? void 0 : dt.mode) ?? "light", be = bt(), Fe = Q((O) => Xn(O, i), [i]), z = Ye(() => t.map(Fe), [t, Fe]), te = Ye(() => new Map(t.map((O) => [Fe(O), O])), [t, Fe]), ge = Q((O) => au(O, t, i), [t, i]), ie = Ye(() => new Set([...g ?? []].map((O) => O.toLowerCase())), [g]), [ee, Te] = ne(!1), [$e, Ze] = ne(""), [Ve, W] = ne(() => oe ?? ""), [fe, Ue] = ne(Ve), [Be, Le] = ne(() => [...n]), [Xt, Kt] = ne(null), [j, Ee] = ne(!1), _e = N(null), Pe = N(null), Ct = N(null), ze = N(null), et = N(null), nn = N(n.join("\0")), Nt = N(!1), qt = N(/* @__PURE__ */ new Set()), Vt = N(!1), K = N(!1), Z = N(!1), Ce = N(!1), it = N(0), Ge = N(""), tt = N([...n]), pt = n.join("\0"), gt = N(!1), st = N(null), $t = N(null), zt = N(null), Qt = N(""), [hn, wr] = ne(0), [tr, kr] = ne(!1), Dn = N(t);
  Dn.current = t;
  const nr = N(fe);
  nr.current = fe;
  const L = !!f && i === "id", pe = Ye(() => /* @__PURE__ */ new Set([
    ...ve ?? [],
    ...t.filter((O) => O.disabled).map((O) => Fe(O))
  ]), [ve, t, Fe]), re = Q((O, G) => {
    const we = new Set(G), Xe = [], Qe = /* @__PURE__ */ new Set();
    for (const lt of O)
      !lt || Qe.has(lt) || (Qe.add(lt), Xe.push(lt));
    let Oe = X === void 0 ? 1 / 0 : Math.max(0, X - Xe.filter((lt) => we.has(lt)).length);
    const Et = [];
    for (const lt of Xe) {
      if (we.has(lt)) {
        Et.push(lt);
        continue;
      }
      pe.has(lt) || Oe <= 0 || (Oe -= 1, Et.push(lt));
    }
    return Et;
  }, [X, pe]), Ke = Q((O) => O ? n.includes(O) ? !0 : !(pe.has(O) || X !== void 0 && n.length >= X) : !1, [n, pe, X]), He = Ye(
    () => Wa(n, t, i, a, l),
    [n, t, i, a, l]
  ), Je = Q((O) => {
    if (c) return c([...O], t);
    if (o === "single") return O[0] ? ge(O[0]) : "";
    const G = O.map(ge).join(", ");
    return V ? G : O.length ? `${G}, ` : "";
  }, [c, t, o, ge, V]), xt = Q((O) => {
    if (O) {
      gt.current = !0;
      const G = Ge.current;
      let we = "";
      if (o === "multiple") {
        if ($t.current === G && zt.current)
          we = Qt.current.trim();
        else if (G.trim() && !G.trimEnd().endsWith(",")) {
          const Qe = us(G), Oe = cr(Qe, Dn.current, i);
          tt.current.includes(Oe) || (we = Qe);
        }
      }
      const Xe = o === "single" && tt.current[0] ? Je([tt.current[0]]) : null;
      st.current = {
        liveQuery: we,
        previousText: G,
        previousSingleDisplay: Xe,
        previousSingleQuery: o === "single" ? nr.current : ""
      };
    } else
      gt.current = !1, kr(!1), wr((G) => G + 1);
    O && kr(!0);
  }, [o, i, Je]), je = Ye(
    () => t.map((O) => `${Fe(O)}${O.label}`).join("\0"),
    [t, Fe]
  );
  se(() => {
    const O = st.current;
    if (!(!O || gt.current || !ee))
      if (o === "multiple") {
        const G = ln(tt.current, z), we = G.length ? Je(G) : "", Xe = Rg(we, O.liveQuery, V);
        Xe !== Ge.current && (Ge.current = Xe, Ze(Xe)), Xe === Ge.current && ($t.current = Xe, zt.current = G, Qt.current = O.liveQuery), Xe !== O.previousText && (st.current = null);
      } else {
        const G = tt.current[0];
        if (!G || O.previousSingleDisplay === null) return;
        const we = Je([G]);
        Ge.current === O.previousSingleDisplay && (we !== Ge.current && (Ge.current = we, Ze(we), O.previousSingleQuery.trim() && Ue(we), st.current = null), $t.current = we, zt.current = [G], Qt.current = "");
      }
  }, [je, hn, ee, o, z, Je, V]), se(() => {
    ee || (Le([...n]), tt.current = [...n], nn.current = pt);
  }, [pt, ee]);
  const We = Q(() => {
    if (ee || x || k) return;
    Nt.current = !1, st.current = null, Vt.current = !0;
    const O = Je(n);
    Ge.current = O, tt.current = [...n], Le([...n]), Ze(O), $t.current = O, zt.current = [...n], Qt.current = "", Ue(Ve), W(""), Te(!0);
  }, [ee, x, k, n, Je, Ve]);
  mt(() => {
    if (!ee) return;
    const O = _e.current ?? Pe.current;
    O && (O.focus(), (O instanceof HTMLInputElement || O instanceof HTMLTextAreaElement) && (o === "single" && F ? O.setSelectionRange(0, O.value.length) : O.setSelectionRange(O.value.length, O.value.length)));
  }, [ee]), mt(() => {
    if (!Ce.current) return;
    Ce.current = !1;
    const O = _e.current;
    O && (O.focus(), O.setSelectionRange(O.value.length, O.value.length));
  }, [$e]), mt(() => {
    if (ee) {
      Z.current = !1;
      return;
    }
    Z.current && (Z.current = !1, s === "morph" && ru(Ct.current) && iu(Ct.current, Pe.current));
  }, [ee, s]), se(() => {
    (C || E) && We();
  }, []);
  const _t = o === "single" ? fe : us($e), wt = Ae ? Xt ?? [] : t, _n = Ye(
    () => he ? he(wt, Be) : wt,
    [wt, he, Be]
  ), jt = M ? _t.trim().toUpperCase() : _t.trim(), ct = !!Se && w && !j && !!jt && !Fg(jt, wt, i);
  se(() => {
    if (!Ae || !ee) return;
    const O = _t.trim();
    if (!O) {
      Kt(null), Ee(!1);
      return;
    }
    Ee(!0);
    const G = ++it.current, we = setTimeout(() => {
      Ae(O).then((Xe) => {
        it.current === G && (Kt(Xe), Ee(!1));
      }).catch(() => {
        it.current === G && (Kt([]), Ee(!1));
      });
    }, 400);
    return () => clearTimeout(we);
  }, [Ae, ee, _t]);
  const jn = Ye(() => {
    const O = _n.filter((G) => !G.hidden).map((G) => ({
      id: Fe(G),
      label: G.label,
      group: G.group,
      detail: G.detail,
      icon: G.icon,
      disabled: !!G.disabled || !!(ve != null && ve.includes(Fe(G))),
      fields: G.fields,
      keywords: G.keywords,
      rowClassName: G.rowClassName,
      rowStyle: G.rowStyle
    }));
    return ct && O.unshift({
      id: jt,
      label: ue ? ue(jt) : `Add “${jt}”…`,
      keywords: jt,
      checkable: !1,
      tone: "create",
      pinned: !0
    }), O;
  }, [_n, Fe, ve, ct, jt, ue]), pn = Q((O) => {
    const G = O.join("\0");
    if (G !== nn.current) {
      if (Yn(O, n)) {
        nn.current = G;
        return;
      }
      if (nn.current = G, e(O), Se)
        for (const we of Bg(O, t, i))
          qt.current.has(we) || (qt.current.add(we), Se(we));
    }
  }, [n, e, Se, t, i]), rr = Q((O, G) => {
    !G || !Se || !w || t.some((we) => Fe(we) === O) || qt.current.has(O) || (qt.current.add(O), Se(O));
  }, [Se, w, t, Fe]), Yt = Q((O = !0, G = !1) => {
    if (gt.current || !Vt.current || (st.current = null, G && s === "morph" && (Z.current = !0), Vt.current = !1, x || k)) return;
    if (Nt.current) {
      Nt.current = !1;
      return;
    }
    const we = Ge.current, Xe = M ? we.toUpperCase() : we, Qe = new Set(z), Oe = $t.current === we && !!zt.current, Et = o === "single" ? (() => {
      if (Oe && zt.current) {
        const Dt = zt.current[0] ?? "";
        return Dt ? !w && !Qe.has(Dt) || !Ke(Dt) ? n : [Dt] : w ? [] : n;
      }
      const lt = Xe.trim();
      if (!lt) return w ? [] : n;
      const Ht = cr(lt, t, i);
      return !w && !Qe.has(Ht) || !Ke(Ht) ? n : [Ht];
    })() : (() => {
      if (Oe && zt.current) {
        const lt = zt.current, Ht = [...lt], Dt = Qt.current.trim();
        if (Dt) {
          const gn = cr(Dt, t, i);
          gn && Ht.push(gn);
        }
        const dn = Array.from(new Set(Ht.filter(Boolean)));
        let Mr = ln(dn, z);
        if (!w) {
          const gn = Mr.filter((ai) => Qe.has(ai));
          if (gn.length === 0 && Xe.trim() !== "" && dn.length > 0) return [...n];
          Mr = gn;
        }
        return re(Mr, lt);
      }
      return re(
        ln(
          Pg(Xe, t, i, n, w),
          z
        ),
        n
      );
    })();
    $t.current = null, zt.current = null, Qt.current = "", tt.current = Et, Le(Et), Ue(""), Te(!1), pn(Et), O && !K.current && (me == null || me());
  }, [x, k, o, t, i, z, w, n, pn, me, s, re, Ke, M]), at = Q((O) => {
    gt.current || (Te(O), O || Yt());
  }, [Yt]), Rn = Q(() => {
    if (gt.current) return;
    st.current = null, s === "morph" && ee && (Z.current = !0), Nt.current = !0, Vt.current = !1;
    const O = Je(n);
    Ge.current = O, tt.current = [...n], Le([...n]), Ze(O), $t.current = O, zt.current = [...n], Qt.current = "", Ue(""), Te(!1), Re == null || Re();
  }, [n, Je, Re, s, ee]);
  se(() => {
    var Xe;
    if (!ee) return;
    const O = ((Xe = Ct.current) == null ? void 0 : Xe.ownerDocument) ?? document, G = O.defaultView;
    if (!G) return;
    const we = (Qe) => {
      var lt, Ht;
      if (Qe.key !== "Escape" || gt.current) return;
      const Oe = O.activeElement, Et = Qe.target;
      (lt = Oe == null ? void 0 : Oe.closest) != null && lt.call(Oe, "[data-search-edit]") || (Ht = Et == null ? void 0 : Et.closest) != null && Ht.call(Et, "[data-search-edit]") || (Qe.preventDefault(), Qe.stopImmediatePropagation(), Rn());
    };
    return G.addEventListener("keydown", we, !0), () => G.removeEventListener("keydown", we, !0);
  }, [ee, Rn]);
  const Do = Q((O) => {
    st.current = null;
    const G = ln(O, z), we = Je(G);
    tt.current = G, Ge.current = we, $t.current = we, zt.current = G, Qt.current = "", Le(G), Ce.current = !0, Ze(we);
  }, [z, Je]), Ut = Q((O) => {
    if (gt.current) return;
    st.current = null;
    const G = O.id;
    s === "morph" && (Z.current = !0), Vt.current = !1;
    const we = ge(G);
    tt.current = [G], Ge.current = we, $t.current = we, zt.current = [G], Qt.current = "", Le([G]), Ze(we), Ue(""), Te(!1), pn([G]), K.current || me == null || me();
  }, [ge, pn, me, s]), ri = (O) => {
    var G, we, Xe, Qe, Oe, Et;
    if (!gt.current) {
      if (O.key === "Escape") {
        O.preventDefault(), Rn();
        return;
      }
      if (O.key === "Tab") {
        if (qe) {
          if (O.preventDefault(), o === "single" && ee) {
            K.current = !0;
            const lt = (G = et.current) == null ? void 0 : G.activateHighlighted();
            if (K.current = !1, lt) {
              qe(_e.current ?? void 0);
              return;
            }
          }
          ee && Yt(!1, !0), qe(_e.current ?? void 0);
          return;
        }
        if (o === "single" && ee) {
          K.current = !0;
          const lt = (we = et.current) == null ? void 0 : we.activateHighlighted();
          if (K.current = !1, lt) {
            me == null || me();
            return;
          }
        }
        ee && Yt(!1, !0), me == null || me();
        return;
      }
      if (L && O.key === "F2" && ee) {
        O.preventDefault(), O.stopPropagation(), (Xe = et.current) == null || Xe.focusEditHighlighted();
        return;
      }
      if (L && O.key === "Enter" && O.altKey) {
        if (sn(O)) {
          O.preventDefault();
          return;
        }
        if (ee) {
          O.preventDefault(), O.stopPropagation(), (Qe = et.current) == null || Qe.editHighlighted();
          return;
        }
      }
      if (O.key === "ArrowDown" || O.key === "ArrowUp") {
        if (O.preventDefault(), !ee) {
          We();
          return;
        }
        (Oe = et.current) == null || Oe.moveHighlight(O.key === "ArrowDown" ? 1 : -1);
        return;
      }
      if (O.key === "Enter") {
        if (O.preventDefault(), O.stopPropagation(), sn(O) || ee && ((Et = et.current) != null && Et.activateHighlighted())) return;
        Yt(!0, !0);
        return;
      }
    }
  }, rn = (O) => {
    var Xe, Qe;
    if (gt.current) return;
    st.current = null;
    const G = O.target.value, we = Ge.current;
    if (o === "multiple" && zt.current && $t.current === we) {
      const Oe = zt.current, Et = Je(Oe), lt = M ? Et.toUpperCase() : Et, Ht = M ? G.toUpperCase() : G, Dt = Og(Ht, lt, Oe, (dn) => cr(dn, t, i));
      if (Dt.usable) {
        const dn = re(Dt.keys, Oe);
        Ge.current = G, Ze(G), $t.current = G, zt.current = dn, Qt.current = Dt.query, ee || (Vt.current = !0, Nt.current = !1, Te(!0)), Yn(dn, tt.current) || (tt.current = dn, Le(dn), (Xe = et.current) == null || Xe.setSelection(dn));
        return;
      }
    }
    if ($t.current = null, zt.current = null, Qt.current = "", Ge.current = G, Ze(G), o === "single" && Ue(G), ee || (Vt.current = !0, Nt.current = !1, Te(!0)), o === "multiple") {
      const Oe = re(
        ln(zg(M ? G.toUpperCase() : G, t, i), z),
        n
      );
      tt.current = Oe, Le(Oe), (Qe = et.current) == null || Qe.setSelection(Oe);
    }
  }, ii = (O) => {
    var we, Xe;
    if (gt.current) return;
    const G = O == null ? void 0 : O.relatedTarget;
    if (!((we = G == null ? void 0 : G.closest) != null && we.call(G, "[data-search-edit]") || (Xe = G == null ? void 0 : G.closest) != null && Xe.call(G, "[data-search-edit-layer]")) && Vt.current) {
      if (Nt.current) {
        Nt.current = !1;
        return;
      }
      Yt();
    }
  }, mn = Q((O) => {
    const G = _e.current ?? Pe.current, we = G ? mi(G) : { next: [], prev: [] }, Xe = () => {
      var Oe;
      if (o === "single" && ee) {
        K.current = !0;
        const Et = (Oe = et.current) == null ? void 0 : Oe.activateHighlighted();
        return K.current = !1, !!Et;
      }
      return !1;
    };
    if (qe) {
      if (Xe()) {
        qe(G ?? void 0);
        return;
      }
      ee && Yt(!1, !0), qe(G ?? void 0);
      return;
    }
    if (Xe()) {
      me == null || me();
      const Oe = O ? we.prev[0] : we.next[0];
      Oe == null || Oe.focus();
      return;
    }
    ee && Yt(!1, !0), me == null || me();
    const Qe = O ? we.prev[0] : we.next[0];
    Qe == null || Qe.focus();
  }, [o, ee, qe, Yt, me]), oi = Q((O, G) => {
    const we = te.get(O.id);
    if (!we)
      return /* @__PURE__ */ I(Mt, { children: [
        /* @__PURE__ */ p(bo, { className: "h-3.5 w-3.5 shrink-0" }),
        /* @__PURE__ */ p("span", { className: "flex-1 truncate", children: O.label })
      ] });
    const Xe = !!g && (i === "label" ? ie.has(we.label.toLowerCase()) : g.has(Fe(we))), Qe = (h == null ? void 0 : h(we)) ?? we.badge ?? null;
    return /* @__PURE__ */ I(Mt, { children: [
      d ? /* @__PURE__ */ p(Mt, { children: d(we, G.checked) }) : /* @__PURE__ */ I(Mt, { children: [
        we.icon && /* @__PURE__ */ p("span", { className: "shrink-0 [&>svg]:h-3.5 [&>svg]:w-3.5", children: we.icon }),
        /* @__PURE__ */ p("span", { className: "flex-1 truncate", children: we.label }),
        Qe && /* @__PURE__ */ p("span", { className: "shrink-0 text-[10px] text-[color:var(--ui-text-faint)]", children: Qe }),
        m == null ? void 0 : m(we)
      ] }),
      Xe && /* @__PURE__ */ p("span", { className: "shrink-0 inline-flex", title: v, "aria-label": v, children: /* @__PURE__ */ p(_u, { className: "h-3.5 w-3.5 text-amber-500" }) })
    ] });
  }, [te, g, ie, i, Fe, h, d, m, v]), Sr = /* @__PURE__ */ p(
    su,
    {
      ref: et,
      mode: "inline",
      hideTrigger: !0,
      open: ee,
      onOpenChange: at,
      anchorRef: s === "morph" ? ze : Ct,
      items: jn,
      groups: r,
      query: _t,
      onSelect: Ut,
      closeOnSelect: o === "single",
      selectedId: o === "single" && Be[0] !== void 0 ? cr(Be[0], t, i) : void 0,
      multiple: o === "multiple" ? {
        selectedIds: Be,
        mode: "live",
        onDraftChange: Do,
        onToggle: rr,
        onCommit: Kg,
        max: X,
        disabledIds: ve,
        indicator: xe,
        groupToken: Me
      } : void 0,
      openOnFocus: !1,
      autoFocus: !1,
      highlightOnOpen: o === "single",
      browseAll: r.length === 0,
      browseExpanded: r.length > 0 && (De ?? "open") === "open",
      expandableGroups: r.length > 0 && De === "accordion",
      groupExpandMode: "single",
      renderItem: oi,
      editRecord: L ? (O) => {
        const G = te.get(O.id);
        return G ? f(G) : void 0;
      } : void 0,
      onEditPendingChange: xt,
      onEditExitTab: mn,
      emptyTitle: j ? "Searching…" : ke,
      emptyHint: j ? "Fetching matching records." : B,
      theme: rt,
      panelWidth: q,
      panelMinWidth: _,
      keepAllRows: le,
      maxMenuHeight: ce,
      portalTarget: P
    }
  ), on = s === "chip", Cr = s === "wrap", Ln = !on && !Cr && H, si = !ee && !He, Nr = ee ? $e : He, Pn = {
    ref: _e,
    /* Chip: the INPUT holds the committed keys (cast reads "1") while the
       overlay renders the resolved face ("1. GEORGE") — the old
       EntityDropdown's transparent-input contract. */
    value: ee ? $e : on ? n.join(", ") : He,
    disabled: k,
    readOnly: S,
    placeholder: "",
    onFocus: We,
    onClick: We,
    onChange: rn,
    onBlur: ii,
    onKeyDown: ri,
    autoComplete: "off",
    spellCheck: !1,
    ...L ? { "aria-keyshortcuts": "Alt+Enter F2" } : {}
  }, Cn = J(5, 7, be), Wn = J(9, 12, be), Er = J(12, 14, be);
  if (s === "button") {
    const O = (Qe) => ri(Qe), G = ee ? Be : n, we = Wa(G, t, i, a, l), Xe = !we;
    return /* @__PURE__ */ I(
      "div",
      {
        ref: Ct,
        "data-picker-field": !0,
        className: `relative ${D}`,
        style: $,
        onMouseDown: (Qe) => Qe.stopPropagation(),
        onContextMenu: (Qe) => {
          Qe.preventDefault(), Qe.stopPropagation();
        },
        children: [
          u ? /* @__PURE__ */ p("span", { className: "pointer-events-none flex w-full min-w-0 items-center", children: u({ values: [...G], items: t, display: we, open: ee, toggle: We }) }) : /* @__PURE__ */ I(
            Pt,
            {
              ref: Pe,
              variant: "outline",
              theme: rt === "dark" ? "dark" : "light",
              disabled: k,
              onClick: x ? void 0 : () => ee ? Yt() : We(),
              onKeyDown: O,
              "data-search-trigger": !0,
              "data-state": ee ? "open" : "closed",
              "aria-haspopup": "listbox",
              "aria-expanded": ee && !tr,
              className: "w-full justify-between gap-2",
              children: [
                a === "chips" && G.length > 0 ? /* @__PURE__ */ p("span", { className: "flex min-w-0 flex-1 flex-wrap items-center gap-1 overflow-hidden", children: G.map((Qe) => /* @__PURE__ */ p(
                  "span",
                  {
                    className: "inline-flex items-center rounded border border-[color:var(--ui-border)] bg-[var(--ui-card-bg)] px-1.5 py-0.5 text-[10px] text-[color:var(--ui-text)]",
                    children: ge(Qe)
                  },
                  Qe
                )) }) : /* @__PURE__ */ p("span", { className: `min-w-0 flex-1 truncate text-left ${Xe ? "italic text-[color:var(--ui-text-faint)]" : ""}`, children: we || y }),
                /* @__PURE__ */ p(En, { className: "h-3 w-3 shrink-0 text-[color:var(--ui-text-faint)]" })
              ]
            }
          ),
          Sr
        ]
      }
    );
  }
  if (s === "morph")
    return /* @__PURE__ */ p(
      qs,
      {
        expanded: ee,
        collapsedWidth: ye,
        expandedWidth: T,
        rootRef: Ct,
        "data-picker-field": !0,
        className: D,
        style: $,
        trigger: u ? u({ values: [...n], items: t, display: He, open: ee, toggle: We }) : (
          /* The collapsed face IS the chip: one trigger recipe for both
             faces, so a morph picker matches every other value field. */
          /* @__PURE__ */ I(
            "button",
            {
              type: "button",
              disabled: k,
              tabIndex: ee ? -1 : 0,
              onClick: We,
              className: "ui-press flex w-full cursor-pointer select-none items-center justify-between gap-2 rounded-[var(--ui-radius-btn)] border border-[color:var(--ui-border-strong)] bg-[var(--ui-panel-bg)] text-left outline-none transition-colors hover:border-[color:var(--ui-input-focus-border)] disabled:cursor-default disabled:opacity-50",
              style: { padding: `${Cn}px ${Wn}px`, fontSize: Er },
              children: [
                /* @__PURE__ */ p("span", { className: `min-w-0 flex-1 truncate ${si ? "italic text-[color:var(--ui-text-muted)]" : ""}`, children: He || y }),
                /* @__PURE__ */ p(En, { className: "pointer-events-none h-3 w-3 shrink-0 text-[color:var(--ui-text-faint)]" })
              ]
            }
          )
        ),
        field: /* @__PURE__ */ I("div", { ref: ze, className: "relative h-full", children: [
          /* @__PURE__ */ p(
            "input",
            {
              ...Pn,
              tabIndex: ee ? 0 : -1,
              className: `${Zn("sm")} h-full w-full`
            }
          ),
          Sr
        ] })
      }
    );
  const qn = on ? J(5, 7, be) : 0, zn = on ? J(9, 12, be) : 0;
  return x ? /* @__PURE__ */ p(
    "div",
    {
      ref: Ct,
      "data-picker-field": !0,
      className: `relative ${on ? "flex w-full items-center gap-1.5 rounded border border-[color:var(--ui-border-strong)] bg-[var(--ui-panel-bg)] text-left" : Cr ? "min-h-[1lh] w-full pb-[1lh]" : "h-[1lh] w-full"} ${D}`,
      style: on ? { padding: `${qn}px ${zn}px`, fontSize: J(12, 14, be), ...$ } : $,
      children: /* @__PURE__ */ p(
        "input",
        {
          readOnly: !0,
          tabIndex: -1,
          value: He,
          className: on ? "w-full min-w-0 bg-transparent outline-none" : "absolute inset-0 h-full w-full bg-transparent text-inherit outline-none",
          style: { color: "inherit", caretColor: "transparent" }
        }
      )
    }
  ) : /* @__PURE__ */ I(
    "div",
    {
      ref: Ct,
      "data-picker-field": !0,
      className: `relative ${on ? "ui-press flex w-full items-center gap-1.5 rounded-[var(--ui-radius-btn)] border border-[color:var(--ui-border-strong)] bg-[var(--ui-panel-bg)] text-left outline-none focus-within:border-[color:var(--ui-input-focus-border)]" : Cr ? "flex min-h-[1lh] w-full" : Ln ? "w-max max-w-[400px] min-w-[72px]" : "h-[1lh] w-full"} ${D}`,
      style: on ? { padding: `${qn}px ${zn}px`, fontSize: Er, ...$ } : $,
      onMouseDown: (O) => O.stopPropagation(),
      onContextMenu: (O) => {
        O.preventDefault(), O.stopPropagation();
      },
      onAuxClick: We,
      children: [
        on && u ? /* @__PURE__ */ p("span", { className: "pointer-events-none flex min-w-0 flex-1 items-center", children: u({ values: [...n], items: t, display: He, open: ee, toggle: We }) }) : Cr ? (
          /* Wrapped cell editor (RM-454): the visible text, hidden sizing mirror
             and transparent textarea share ONE grid cell / content box, font,
             line-height, padding and wrapping. The old absolute textarea used the
             root's padding box with default textarea metrics, so the painted
             text and caret sat in different boxes and clicked lines missed. */
          /* @__PURE__ */ I("span", { className: "relative grid min-h-[1lh] w-full flex-1 ui-touch-editable leading-relaxed", children: [
            /* @__PURE__ */ p("span", { "aria-hidden": "true", className: "invisible col-start-1 row-start-1 block whitespace-pre-wrap break-words pb-[1lh]", children: `${Nr || y}​` }),
            /* @__PURE__ */ p(
              "span",
              {
                className: `pointer-events-none col-start-1 row-start-1 block whitespace-pre-wrap break-words pb-[1lh] ${si ? "italic text-[color:var(--ui-text-muted)]" : ""}`,
                children: Nr || y
              }
            ),
            /* @__PURE__ */ p(
              "textarea",
              {
                ...Pn,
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
        ) : /* @__PURE__ */ I(Mt, { children: [
          a === "chips" && !ee ? /* @__PURE__ */ I("span", { className: "flex min-w-0 flex-1 flex-wrap items-center gap-1", children: [
            n.map((O) => /* @__PURE__ */ p(
              "span",
              {
                className: "inline-flex items-center rounded border border-[color:var(--ui-border)] bg-[var(--ui-card-bg)] px-1.5 py-0.5 text-[10px] text-[color:var(--ui-text)]",
                children: ge(O)
              },
              O
            )),
            n.length === 0 && /* @__PURE__ */ p("span", { className: "italic text-[color:var(--ui-text-muted)]", children: y })
          ] }) : /* @__PURE__ */ p(
            "span",
            {
              className: `pointer-events-none text-left ui-touch-editable ${on ? "min-w-0 flex-1 truncate" : "absolute inset-y-0 inset-x-0 flex items-center truncate whitespace-nowrap"} ${si ? "italic text-[color:var(--ui-text-muted)]" : ""}`,
              children: Nr || y
            }
          ),
          /* @__PURE__ */ p(
            "input",
            {
              ...Pn,
              className: Ln ? "block w-full bg-transparent text-transparent outline-none ui-touch-editable" : "absolute inset-0 h-full w-full bg-transparent text-transparent outline-none ui-touch-editable",
              style: Ln ? { fieldSizing: "content", width: "auto", minWidth: 72, maxWidth: 400, caretColor: "#2563eb", color: "transparent" } : on ? { caretColor: "#2563eb", color: "transparent", paddingLeft: zn, paddingRight: zn + 16 } : { caretColor: "#2563eb", color: "transparent" }
            }
          )
        ] }),
        on && /* @__PURE__ */ p(En, { className: "pointer-events-none h-3 w-3 shrink-0 text-[color:var(--ui-text-faint)]" }),
        Sr
      ]
    }
  );
}
const an = "all", Xr = "All columns", Vs = 1, Hg = "glide-column-view:v1";
function Ys(n) {
  const e = /* @__PURE__ */ new Set(), t = [];
  for (const r of n) {
    if (!r || typeof r.key != "string") continue;
    const i = r.key.trim();
    !i || e.has(i) || (e.add(i), t.push({
      ...r,
      key: i,
      label: r.label && r.label.trim() ? r.label : i
    }));
  }
  return t;
}
function Qr(n) {
  if (!n || typeof n != "object" || Array.isArray(n)) return;
  const e = {};
  let t = !1;
  for (const [r, i] of Object.entries(n)) {
    if (!r || typeof i != "number" || !Number.isFinite(i)) continue;
    const o = Math.max(40, Math.round(i));
    e[r] = o, t = !0;
  }
  return t ? e : void 0;
}
function vo(n) {
  return {
    mode: n.mode,
    order: [...n.order],
    visible: n.visible ? [...n.visible] : null,
    frozen: [...n.frozen],
    ...n.widths ? { widths: { ...n.widths } } : {}
  };
}
function qa(n) {
  const e = Ys(n);
  if (!e.some((i) => i.defaultVisible === !1 && !i.locked))
    return { mode: "all", order: [], visible: null, frozen: [] };
  const r = e.filter((i) => i.locked || i.defaultVisible !== !1).map((i) => i.key);
  return r.length === 0 ? { mode: "all", order: [], visible: null, frozen: [] } : { mode: "custom", order: e.map((i) => i.key), visible: r, frozen: [] };
}
function kn(n, e, t) {
  const r = Ys(n), i = new Map(r.map((w) => [w.key, w])), o = r.map((w) => w.key), s = new Set(o), a = r.filter((w) => w.locked).map((w) => w.key), l = new Set(a), c = new Set(r.filter((w) => w.identity && !w.locked).map((w) => w.key)), u = e ?? (t == null ? void 0 : t.defaultLayout) ?? qa(r), d = (w, A, D, $, q) => {
    const _ = o.filter((H) => !l.has(H)), oe = _.filter((H) => $.includes(H) && c.has(H)), le = _.filter((H) => !oe.includes(H)), ce = [...a, ...oe, ...le], P = [...ce];
    return Va(
      r,
      i,
      a,
      c,
      P,
      ce,
      oe,
      { mode: w, order: [], visible: null, frozen: oe, ...q ? { widths: q } : {} }
    );
  };
  if (!u || u.mode !== "custom") {
    const w = Array.isArray(u == null ? void 0 : u.frozen) ? u.frozen.filter((D) => typeof D == "string") : [], A = Qr(u == null ? void 0 : u.widths);
    return d("all", [], null, w, A);
  }
  const f = Array.isArray(u.order) ? u.order.filter((w) => typeof w == "string") : [], h = Array.isArray(u.visible) ? u.visible.filter((w) => typeof w == "string") : [], m = Array.isArray(u.frozen) ? u.frozen.filter((w) => typeof w == "string") : [], g = Qr(u.widths), v = /* @__PURE__ */ new Set([...f, ...h]), y = [], x = /* @__PURE__ */ new Set();
  for (const w of f)
    s.has(w) && !x.has(w) && (y.push(w), x.add(w));
  for (const w of h)
    s.has(w) && !x.has(w) && (y.push(w), x.add(w));
  for (const w of o)
    x.has(w) || (y.push(w), x.add(w), v.has(w) || v.add(w));
  const S = /* @__PURE__ */ new Set();
  for (const w of h) s.has(w) && S.add(w);
  for (const w of a) S.add(w);
  if (S.size === 0)
    return kn(r, qa(r));
  const k = /* @__PURE__ */ new Set();
  for (const w of m)
    c.has(w) && S.has(w) && k.add(w);
  const E = _g(y, a, S, k, c), C = E.filter((w) => S.has(w)), F = E.filter((w) => k.has(w) && S.has(w) && !l.has(w)), M = E;
  return Va(
    r,
    i,
    a,
    c,
    C,
    M,
    F,
    {
      mode: "custom",
      order: M,
      visible: C,
      frozen: F,
      ...g ? { widths: g } : {}
    }
  );
}
function _g(n, e, t, r, i) {
  const o = e.filter((d) => t.has(d)), s = new Set(o), a = n.filter((d) => r.has(d) && i.has(d) && t.has(d) && !s.has(d)), l = new Set(a);
  for (const d of r)
    i.has(d) && t.has(d) && !s.has(d) && !l.has(d) && (a.push(d), l.add(d));
  const c = /* @__PURE__ */ new Set([...o, ...a]), u = n.filter((d) => !c.has(d));
  return [...o, ...a, ...u];
}
function Va(n, e, t, r, i, o, s, a) {
  const l = new Set(i), c = new Set(s), u = new Set(t), d = o.map((y, x) => {
    const S = e.get(y);
    return S ? {
      spec: S,
      visible: l.has(y),
      frozen: c.has(y) && !u.has(y),
      orderIndex: x
    } : null;
  }).filter((y) => y != null), f = d.filter((y) => y.visible), h = d.filter((y) => !y.visible), m = t.filter((y) => l.has(y)), g = s.filter((y) => l.has(y)), v = [...m, ...g];
  return {
    specs: n,
    ordered: d,
    visible: f,
    visibleKeys: f.map((y) => y.spec.key),
    hidden: h,
    hiddenKeys: h.map((y) => y.spec.key),
    hiddenCount: h.length,
    lockedKeys: m,
    frozenKeys: g,
    pinnedKeys: v,
    pinnedCount: v.length,
    layout: a
  };
}
function Jv(n, e) {
  const t = Qr(e);
  return {
    mode: "custom",
    order: n.layout.mode === "custom" && n.layout.order.length > 0 ? [...n.layout.order] : n.ordered.map((r) => r.spec.key),
    visible: [...n.visibleKeys],
    frozen: [...n.frozenKeys],
    ...t ? { widths: t } : {}
  };
}
function Ai(n, e, t, r, i) {
  return kn(n, {
    mode: "custom",
    order: e,
    visible: t,
    frozen: r,
    ...i ? { widths: i } : {}
  }).layout;
}
function $i(n) {
  return n.layout.mode === "custom" && n.layout.order.length > 0 ? [...n.layout.order] : n.ordered.map((e) => e.spec.key);
}
function Xv(n, e, t, r) {
  const i = kn(e, n), o = i.ordered.find((u) => u.spec.key === t);
  if (!o) return i.layout;
  if (o.spec.locked && r !== !0) return n ?? i.layout;
  const s = r ?? !o.visible;
  if (s === o.visible || !s && i.visibleKeys.length <= 1) return n ?? i.layout;
  const a = new Set(i.visibleKeys);
  s ? a.add(t) : a.delete(t);
  const l = $i(i), c = l.filter((u) => a.has(u));
  return Ai(e, l, c, i.frozenKeys, n == null ? void 0 : n.widths);
}
function Qv(n, e, t) {
  const r = kn(e, n), i = new Set(t), o = new Set(r.visibleKeys);
  let s = !1;
  for (const c of r.ordered)
    c.spec.locked || !c.visible && i.has(c.spec.key) && (o.add(c.spec.key), s = !0);
  if (!s) return n ?? r.layout;
  const a = $i(r), l = a.filter((c) => o.has(c));
  return Ai(e, a, l, r.frozenKeys, n == null ? void 0 : n.widths);
}
function jg(n, e) {
  const t = kn(e, n);
  return kn(e, {
    mode: "all",
    order: [],
    visible: null,
    frozen: [...t.frozenKeys],
    ...n != null && n.widths ? { widths: n.widths } : {}
  }).layout;
}
function Wg(n) {
  const e = new Set(n.lockedKeys), t = new Set(n.frozenKeys), r = [], i = [], o = [];
  for (const a of n.ordered) {
    const l = a.spec.key;
    e.has(l) ? r.push(a) : t.has(l) ? i.push(a) : o.push(a);
  }
  const s = [];
  return r.length > 0 && s.push({ zone: "locked", label: "Always", columns: r }), i.length > 0 && s.push({ zone: "frozen", label: "Frozen", columns: i }), o.length > 0 && s.push({ zone: "rest", label: "Columns", columns: o }), s;
}
function ki(n, e) {
  return n.ordered.find((r) => r.spec.key === e) ? n.lockedKeys.includes(e) ? "locked" : n.frozenKeys.includes(e) ? "frozen" : "rest" : null;
}
function Zr(n, e) {
  const t = ki(n, e);
  if (!t) return [];
  if (t === "locked") return [...n.lockedKeys];
  const r = new Set(n.lockedKeys), i = new Set(n.frozenKeys), o = $i(n);
  return t === "frozen" ? o.filter((s) => i.has(s)) : o.filter((s) => !r.has(s) && !i.has(s));
}
function qg(n, e, t) {
  if (!e || !t || e === t) return -1;
  const r = ki(n, e), i = ki(n, t);
  if (!r || r !== i || r === "locked") return -1;
  const o = Zr(n, e), s = o.indexOf(e), a = o.indexOf(t);
  return s < 0 || a < 0 || s === a ? -1 : a;
}
function Vg(n, e, t) {
  const r = Zr(n, e), i = r.indexOf(e);
  return i < 0 || t < 0 || t >= r.length || i === t ? 0 : t > i ? 1 : -1;
}
function Yg(n, e, t, r) {
  const i = kn(e, n);
  if (!t || !r || t === r) return n ?? i.layout;
  const o = ki(i, t), s = ki(i, r);
  if (!o || o !== s || o === "locked") return n ?? i.layout;
  const a = Zr(i, t), l = a.indexOf(t), c = a.indexOf(r);
  if (l < 0 || c < 0 || l === c) return n ?? i.layout;
  const u = [...a];
  u.splice(l, 1), u.splice(c, 0, t);
  const d = new Set(i.lockedKeys), f = new Set(i.frozenKeys);
  let h = 0;
  const m = $i(i).map((y) => (o === "frozen" ? f.has(y) : !d.has(y) && !f.has(y)) ? u[h++] : y), g = new Set(i.visibleKeys), v = m.filter((y) => g.has(y));
  return Ai(e, m, v, i.frozenKeys, n == null ? void 0 : n.widths);
}
function Zv(n, e, t, r) {
  const i = kn(e, n), o = i.ordered.find((c) => c.spec.key === t);
  if (!o || o.spec.locked) return n ?? i.layout;
  const s = Zr(i, t), a = s.indexOf(t), l = a + r;
  return a < 0 || l < 0 || l >= s.length ? n ?? i.layout : Yg(n, e, t, s[l]);
}
function eb(n, e, t, r) {
  const i = kn(e, n), o = i.ordered.find((l) => l.spec.key === t);
  if (!o || !o.spec.identity || o.spec.locked || !o.visible || o.frozen === r) return n ?? i.layout;
  const s = new Set(i.frozenKeys);
  r ? s.add(t) : s.delete(t);
  const a = $i(i);
  return Ai(e, a, i.visibleKeys, [...s], n == null ? void 0 : n.widths);
}
function tb(n, e) {
  const t = kn(e, n), r = Ys(e).map((s) => s.key), i = new Set(t.visibleKeys), o = r.filter((s) => i.has(s));
  return Ai(e, r, o, t.frozenKeys, n == null ? void 0 : n.widths);
}
function Ug() {
  return {
    id: an,
    name: Xr,
    builtin: !0,
    layout: { mode: "all", order: [], visible: null, frozen: [] }
  };
}
function Gg(n) {
  return [Ug(), ...n.presets.map((e) => ({ ...e, layout: vo(e.layout) }))];
}
function Jg(n) {
  return Gg({ presets: [...n] });
}
let Ya = 0;
function Xg(n) {
  const e = new Set(n.presets.map((r) => r.id));
  let t;
  do
    Ya += 1, t = `preset-${Date.now().toString(36)}-${Ya.toString(36)}`;
  while (e.has(t));
  return t;
}
function Qg(n, e, t = {}) {
  const r = n.trim();
  if (!r) return "Enter a preset name.";
  const i = r.toLowerCase();
  if (i === Xr.toLowerCase())
    return `“${Xr}” is reserved for the built-in view.`;
  if (!t.allowExistingUpdate) {
    const o = e.find((s) => s.id !== t.excludeId && s.name.trim().toLowerCase() === i);
    if (o) return `A preset named “${o.name}” already exists.`;
  }
  return null;
}
function nb(n, e, t, r) {
  const i = e.trim();
  if (!i || i.toLowerCase() === Xr.toLowerCase())
    return { store: n, preset: null };
  const o = i.toLowerCase(), s = n.presets.find((u) => u.name.trim().toLowerCase() === o), l = {
    id: (s == null ? void 0 : s.id) ?? (r && r !== an && !n.presets.some((u) => u.id === r) ? r : Xg(n)),
    name: i,
    layout: vo(t)
  }, c = s ? n.presets.map((u) => u.id === s.id ? l : u) : [...n.presets, l];
  return { store: { ...n, presets: c }, preset: l };
}
function rb(n, e, t) {
  const r = t.trim();
  if (!r || e === an || r.toLowerCase() === Xr.toLowerCase()) return n;
  const i = n.presets.find((s) => s.id === e);
  if (!i) return n;
  const o = r.toLowerCase();
  return n.presets.some((s) => s.id !== e && s.name.trim().toLowerCase() === o) || i.name === r ? n : { ...n, presets: n.presets.map((s) => s.id === e ? { ...s, name: r } : s) };
}
function ib(n, e) {
  return e === an || !n.presets.some((t) => t.id === e) ? n : {
    ...n,
    presets: n.presets.filter((t) => t.id !== e),
    activePresetId: n.activePresetId === e ? null : n.activePresetId
  };
}
function ob(n, e, t) {
  if (e === an) {
    const o = jg(n.layout, t);
    return { ...n, layout: Ua(o), activePresetId: an };
  }
  const r = n.presets.find((o) => o.id === e);
  if (!r) return n;
  const i = kn(t, r.layout).layout;
  return { ...n, layout: Ua(i), activePresetId: e };
}
function Ua(n) {
  const { widths: e, ...t } = n;
  return t;
}
function Zg(n) {
  if (!n || n.builtin) return;
  const e = Qr(n.layout.widths);
  return e ? { ...e } : void 0;
}
function ey(n, e) {
  if (!n && !e) return !0;
  if (!n || !e) return !1;
  const t = Object.keys(n), r = Object.keys(e);
  if (t.length !== r.length) return !1;
  for (const i of t) if (n[i] !== e[i]) return !1;
  return !0;
}
function Ga(n) {
  return JSON.stringify({
    mode: n.mode,
    order: n.mode === "all" ? [] : n.order,
    visible: n.mode === "all" ? null : n.visible,
    frozen: n.frozen
  });
}
function sb(n, e, t, r) {
  const i = n.layout;
  if (i.mode === "all") return an;
  const o = Ga(i), s = Qr(r);
  for (const a of e) {
    if (a.builtin || a.id === an) continue;
    const l = kn(t, a.layout).layout;
    if (l.mode === "custom" && Ga(l) === o && ey(Zg(a), s))
      return a.id;
  }
  return null;
}
function ty(n, e) {
  const t = e.trim().toLowerCase();
  return t ? n.filter((r) => `${r.label} ${r.group ?? ""} ${r.key} ${r.description ?? ""}`.toLowerCase().includes(t)) : [...n];
}
function ab(n) {
  var r;
  const e = [], t = /* @__PURE__ */ new Map();
  for (const i of n) {
    const o = ((r = i.group) == null ? void 0 : r.trim()) || "Columns";
    let s = t.get(o);
    s || (s = { group: o, columns: [] }, t.set(o, s), e.push(s)), s.columns.push(i);
  }
  return e;
}
const ds = () => ({
  version: Vs,
  layout: null,
  activePresetId: null,
  presets: []
});
function lb() {
  return ds();
}
function Ja(n) {
  if (!n || typeof n != "object" || Array.isArray(n)) return null;
  const e = n, t = e.mode === "all" || e.mode === "custom" ? e.mode : null;
  if (!t) return null;
  const r = (l) => Array.isArray(l) ? l.filter((c) => typeof c == "string" && c.length > 0) : [], i = t === "all" ? [] : r(e.order), o = t === "all" ? null : r(e.visible), s = r(e.frozen), a = Qr(e.widths);
  return t === "custom" && !Array.isArray(e.visible) ? null : {
    mode: t,
    order: i,
    visible: o,
    frozen: s,
    ...a ? { widths: a } : {}
  };
}
function cb(n) {
  let e = n;
  if (typeof n == "string")
    try {
      e = JSON.parse(n);
    } catch {
      return ds();
    }
  if (!e || typeof e != "object" || Array.isArray(e)) return ds();
  const t = e, r = Ja(t.layout), i = [], o = /* @__PURE__ */ new Set([an]);
  if (Array.isArray(t.presets))
    for (const l of t.presets) {
      if (!l || typeof l != "object") continue;
      const c = l;
      if (typeof c.id != "string" || !c.id || o.has(c.id) || typeof c.name != "string" || !c.name.trim() || c.name.trim().toLowerCase() === Xr.toLowerCase()) continue;
      const u = Ja(c.layout);
      u && (o.add(c.id), i.push({ id: c.id, name: c.name.trim(), layout: u }));
    }
  const s = t.activePresetId, a = typeof s == "string" && (s === an || i.some((l) => l.id === s)) ? s : null;
  return { version: Vs, layout: r, activePresetId: a, presets: i };
}
function ub(n) {
  const e = {
    version: Vs,
    layout: n.layout ? vo(n.layout) : null,
    activePresetId: n.activePresetId ?? null,
    presets: n.presets.map((t) => ({ id: t.id, name: t.name, layout: vo(t.layout) }))
  };
  return JSON.stringify(e);
}
function db(n) {
  var o, s;
  const e = (a) => encodeURIComponent(a || ""), t = e(((o = n.userId) == null ? void 0 : o.trim()) || "local"), r = e(((s = n.projectId) == null ? void 0 : s.trim()) || "none"), i = e(n.gridKey.trim());
  return `${Hg}:${t}:${r}:${i}`;
}
function fb(n, e, t) {
  if (!n || e.length === 0 || t.length === 0) return;
  const r = Math.max(0, Math.min(e.length - 1, Math.trunc(n[0]))), i = Math.max(0, Math.min(e.length - 1, Math.trunc(n[1]))), o = Math.min(r, i), s = Math.max(r, i), a = new Set(e.slice(o, s + 1)), l = [];
  if (t.forEach((d, f) => {
    a.has(d) && l.push(f);
  }), l.length === 0) return;
  const c = l[0], u = l[l.length - 1];
  if (u - c + 1 === l.length) {
    for (let d = c; d <= u; d++)
      if (!a.has(t[d])) return;
    return [c, u];
  }
}
function hb(n) {
  return (n == null ? void 0 : n.selectable) !== !1;
}
function pb(n, e) {
  return { ...n, selectable: e };
}
function ny({
  model: n,
  query: e,
  onQueryChange: t
}) {
  const { resolved: r, moveColumn: i, reorderColumn: o } = n, s = N(null), a = Ye(() => new Set(r.lockedKeys), [r.lockedKeys]), l = Ye(() => new Set(r.frozenKeys), [r.frozenKeys]), c = r.visibleKeys.length, u = r.hiddenCount, d = Ye(() => Wg(r), [r]), f = Ye(() => {
    if (!e.trim()) return d;
    const w = new Set(
      ty(r.ordered.map((A) => A.spec), e).map((A) => A.key)
    );
    return d.map((A) => ({ ...A, columns: A.columns.filter((D) => w.has(D.spec.key)) })).filter((A) => A.columns.length > 0);
  }, [d, r.ordered, e]), h = Q((M, w) => {
    if (a.has(M)) return !1;
    const A = Zr(r, M), D = A.indexOf(M), $ = D + w;
    return D >= 0 && $ >= 0 && $ < A.length;
  }, [a, r]), m = N(/* @__PURE__ */ new Map()), g = N(/* @__PURE__ */ new Map()), v = Q((M) => m.current.get(M) ?? null, []), [y, x] = ne(null), S = Q((M, w) => {
    if (o) {
      o(M, w);
      return;
    }
    const A = qg(r, M, w);
    A < 0 || x({ key: M, targetIndex: A, lastLayout: null, lastIndex: null });
  }, [o, r]);
  se(() => {
    if (!y || y.lastLayout === r.layout) return;
    const w = Zr(r, y.key).indexOf(y.key);
    if (w < 0) {
      x(null);
      return;
    }
    if (y.lastIndex !== null && w === y.lastIndex) {
      x(null);
      return;
    }
    const A = Vg(r, y.key, y.targetIndex);
    if (A === 0) {
      x(null);
      return;
    }
    x({ ...y, lastLayout: r.layout, lastIndex: w }), i(y.key, A);
  }, [y, r, i]);
  const [k, E] = ne(null);
  se(() => {
    if (!k) return;
    const M = g.current.get(k);
    if (!M) {
      E(null);
      return;
    }
    M.focus({ preventScroll: !0 }), E(null);
  }, [k, r.visibleKeys]);
  const C = Ye(() => f.flatMap(
    (M) => M.columns.map((w) => ({
      key: w.spec.key,
      zone: M.zone,
      draggable: !a.has(w.spec.key)
    }))
  ), [f, a]), F = Cg({
    rows: C,
    rowElement: v,
    onReorder: S
  });
  return /* @__PURE__ */ I("div", { className: "space-y-3", "data-glide-column-panel": !0, children: [
    /* @__PURE__ */ I("div", { className: "flex flex-wrap items-center gap-2", children: [
      /* @__PURE__ */ I("div", { className: "relative min-w-[180px] flex-1", children: [
        /* @__PURE__ */ p(pi, { className: "pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[color:var(--ui-text-faint)]", "aria-hidden": !0 }),
        /* @__PURE__ */ p(
          "input",
          {
            ref: s,
            type: "text",
            inputMode: "search",
            value: e,
            onChange: (M) => t(M.target.value),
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
              var M;
              t(""), (M = s.current) == null || M.focus();
            },
            className: "absolute right-2 top-1/2 -translate-y-1/2 rounded p-0.5 text-[color:var(--ui-text-faint)] hover:text-[color:var(--ui-text-strong)] cursor-pointer",
            children: /* @__PURE__ */ p(br, { className: "w-3.5 h-3.5", "aria-hidden": !0 })
          }
        )
      ] }),
      /* @__PURE__ */ I("div", { className: "flex flex-wrap items-center gap-1", "data-glide-reset-actions": !0, children: [
        /* @__PURE__ */ p(
          Pt,
          {
            variant: "subtle",
            size: "minimal",
            onClick: () => n.showAll(),
            disabled: u === 0 && r.layout.mode === "all",
            icon: /* @__PURE__ */ p(Qi, { className: "w-3.5 h-3.5 shrink-0", "aria-hidden": !0 }),
            children: "Show all columns"
          }
        ),
        /* @__PURE__ */ p(
          Pt,
          {
            variant: "subtle",
            size: "minimal",
            onClick: () => n.resetOrder(),
            icon: /* @__PURE__ */ p(qr, { className: "w-3.5 h-3.5 shrink-0", "aria-hidden": !0 }),
            children: "Reset order"
          }
        ),
        n.canResetWidths && /* @__PURE__ */ p(
          Pt,
          {
            variant: "subtle",
            size: "minimal",
            onClick: () => n.resetWidths(),
            icon: /* @__PURE__ */ p(qr, { className: "w-3.5 h-3.5 shrink-0", "aria-hidden": !0 }),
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
        children: f.length === 0 ? /* @__PURE__ */ p("p", { className: "px-3 py-6 text-center text-xs text-[color:var(--ui-text-muted)]", "data-glide-column-search-empty": !0, children: e.trim() ? `No columns match “${e.trim()}”.` : "No columns." }) : f.map((M) => /* @__PURE__ */ I(St.Fragment, { children: [
          /* @__PURE__ */ p(
            "div",
            {
              "data-glide-zone": M.zone,
              className: "bg-[var(--ui-card-band)] px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-[color:var(--ui-text-faint)]",
              children: M.label
            }
          ),
          M.columns.map((w) => {
            const A = w.spec.key, D = w.spec.label, $ = w.visible, q = a.has(A), _ = l.has(A), oe = $ && c <= 1, le = F.draggingKey === A;
            return /* @__PURE__ */ I(
              "div",
              {
                ref: (ce) => {
                  ce ? m.current.set(A, ce) : m.current.delete(A);
                },
                "data-glide-order-row": A,
                "data-glide-column-row": A,
                "data-column-zone": M.zone,
                "data-column-visible": $ ? "true" : "false",
                "data-dragging": le ? "true" : void 0,
                "data-drop-target": F.draggingKey && F.overKey === A ? "true" : void 0,
                style: F.rowStyle(A),
                className: `flex items-center gap-2 px-2.5 py-1.5 text-xs hover:bg-[var(--ui-item-hover-bg)] ${le ? "z-30 opacity-80 shadow-lg bg-[var(--ui-card-bg)]" : $ ? "" : "opacity-60"}`,
                children: [
                  q ? /* @__PURE__ */ p("span", { className: "w-6 shrink-0", "aria-hidden": !0 }) : /* @__PURE__ */ p(
                    wg,
                    {
                      ref: (ce) => {
                        ce ? g.current.set(A, ce) : g.current.delete(A);
                      },
                      label: D,
                      ...F.gripProps(A),
                      onKeyDown: (ce) => {
                        if (ce.key !== "ArrowUp" && ce.key !== "ArrowDown") return;
                        ce.preventDefault(), ce.stopPropagation();
                        const P = ce.key === "ArrowUp" ? -1 : 1;
                        h(A, P) && (i(A, P), E(A));
                      }
                    }
                  ),
                  q ? /* @__PURE__ */ I("span", { className: "flex min-w-0 flex-1 items-center gap-1.5 font-medium text-[color:var(--ui-text-strong)]", children: [
                    /* @__PURE__ */ p("span", { className: "truncate", title: D, children: D }),
                    w.spec.group && /* @__PURE__ */ p("span", { className: "shrink-0 text-[10px] font-normal text-[color:var(--ui-text-faint)]", children: w.spec.group })
                  ] }) : /* @__PURE__ */ p(
                    Tl,
                    {
                      variant: "plain",
                      checked: $,
                      disabled: oe,
                      onChange: (ce) => n.toggleColumn(A, ce),
                      label: /* @__PURE__ */ I("span", { className: "flex min-w-0 items-center gap-1.5", children: [
                        /* @__PURE__ */ p("span", { className: `truncate ${$ ? "text-[color:var(--ui-text-strong)]" : "text-[color:var(--ui-text-muted)]"}`, title: D, children: D }),
                        w.spec.group && /* @__PURE__ */ p("span", { className: "shrink-0 text-[10px] font-normal text-[color:var(--ui-text-faint)]", children: w.spec.group }),
                        !$ && /* @__PURE__ */ p("span", { className: "shrink-0 rounded border border-[color:var(--ui-border)] px-1 py-0.5 text-[9px] uppercase tracking-wide text-[color:var(--ui-text-faint)]", children: "Hidden" })
                      ] }),
                      labelClassName: "min-w-0 flex-1 text-left",
                      className: "min-w-0 flex-1"
                    }
                  ),
                  q ? /* @__PURE__ */ I("span", { className: "inline-flex shrink-0 items-center gap-1 text-[10px] text-[color:var(--ui-text-faint)]", children: [
                    /* @__PURE__ */ p(ju, { className: "w-3 h-3", "aria-hidden": !0 }),
                    " Pinned"
                  ] }) : w.spec.identity && /* @__PURE__ */ p(
                    Pt,
                    {
                      variant: "subtle",
                      size: "minimal",
                      iconOnly: !0,
                      active: _,
                      disabled: !$,
                      onClick: () => n.setFrozen(A, !_),
                      "aria-label": _ ? `Unfreeze ${D}` : `Freeze ${D}`,
                      title: _ ? `Unfreeze ${D}` : `Freeze ${D}`,
                      children: _ ? /* @__PURE__ */ p(Wu, { className: "w-3.5 h-3.5", "aria-hidden": !0 }) : /* @__PURE__ */ p(qu, { className: "w-3.5 h-3.5", "aria-hidden": !0 })
                    }
                  )
                ]
              },
              A
            );
          })
        ] }, M.zone))
      }
    )
  ] });
}
function lu(n) {
  const e = Jg(n.presets), t = n.resolved.layout;
  let r = n.activePresetId ?? null;
  r === an && t.mode !== "all" && (r = null), r === null && t.mode === "all" && (r = an);
  const i = r ? e.find((o) => o.id === r) ?? null : null;
  return i ? { presets: e, activeId: i.id, label: i.name } : { presets: e, activeId: null, label: "Custom" };
}
function ry(n, e, t) {
  const r = n.trim(), i = r.toLowerCase(), o = e.find((s) => s.builtin && s.name.trim().toLowerCase() === i);
  return o && o.id !== an ? `“${o.name}” is reserved for the built-in view.` : Qg(r, e, { excludeId: t });
}
function iy({ open: n, onClose: e, model: t, theme: r }) {
  const i = en(), o = r ?? (i == null ? void 0 : i.mode) ?? "dark", { specs: s, resolved: a, presets: l, activePresetId: c, canResetWidths: u } = t, [d, f] = ne(""), [h, m] = ne(!1), g = N(null), v = N(0), y = Ye(
    () => lu(t),
    [t.resolved, t.presets, t.activePresetId]
  ), x = a.hiddenCount, S = a.visibleKeys.length, k = Ye(
    () => y.presets.map(($) => ({
      id: $.id,
      name: $.name,
      builtin: !!$.builtin
    })),
    [y.presets]
  );
  se(() => {
    n && (f(""), m(!1), g.current = null);
  }, [n]);
  const E = Q(($) => {
    m($), $ || (g.current = null);
  }, []), C = Q(($) => {
    t.applyPreset($);
  }, [t]), F = Q(() => {
    v.current += 1;
    const $ = `draft-view-${Date.now().toString(36)}-${v.current}`;
    return g.current = $, $;
  }, []), M = Q(($, q) => {
    const _ = y.presets.find((ce) => ce.id === $);
    if (_ && (_.builtin || _.id === an))
      return "Built-in views cannot be renamed.";
    const oe = $ === g.current && !_, le = ry(q, y.presets, oe ? null : $);
    if (le) return le;
    oe ? (g.current = null, t.savePreset(q.trim())) : t.renamePreset($, q.trim());
  }, [y.presets, t]), w = Q(($) => {
    const q = y.presets.find((_) => _.id === $);
    !q || q.builtin || $ === an || t.deletePreset($);
  }, [y.presets, t]), A = /* @__PURE__ */ I(Kl, { children: [
    /* @__PURE__ */ p(
      "span",
      {
        className: "mr-auto text-[11px] text-[color:var(--ui-text-muted)]",
        "data-glide-hidden-count": x,
        children: x > 0 ? `${x} hidden · ${S} of ${s.length} columns shown` : `${s.length} column${s.length === 1 ? "" : "s"} shown`
      }
    ),
    /* @__PURE__ */ p(zr, { variant: "hero", onClick: e, children: "Done" })
  ] }), D = /* @__PURE__ */ I(
    Pt,
    {
      variant: "subtle",
      size: "minimal",
      theme: o,
      "data-glide-current-view-trigger": !0,
      "data-glide-current-view": y.activeId ?? "custom",
      "aria-label": `Current view: ${y.label}`,
      title: "Column views",
      children: [
        /* @__PURE__ */ p("span", { className: "max-w-[220px] truncate", children: y.label }),
        /* @__PURE__ */ p(En, { className: "w-3 h-3 shrink-0 text-[color:var(--ui-text-faint)]", "aria-hidden": !0 })
      ]
    }
  );
  return /* @__PURE__ */ p(
    Ls,
    {
      open: n,
      onClose: e,
      title: "Columns",
      icon: /* @__PURE__ */ p(il, { className: "w-4 h-4" }),
      width: "max-w-[640px]",
      theme: r,
      footer: A,
      children: /* @__PURE__ */ I("div", { className: "p-4 sm:p-5 space-y-3", "data-glide-column-manager": !0, children: [
        /* @__PURE__ */ I("div", { className: "flex flex-wrap items-center gap-2", "data-glide-manager-view": !0, children: [
          /* @__PURE__ */ p("span", { className: "text-xs font-medium text-[color:var(--ui-text-muted)]", children: "View" }),
          /* @__PURE__ */ p(
            kf,
            {
              open: h,
              onClose: E,
              items: k,
              activeId: y.activeId ?? "",
              onSelect: C,
              onRename: M,
              onDelete: w,
              onCreate: F,
              closeOnSelect: !0,
              theme: o,
              label: "view",
              header: "Column views",
              itemLabel: "view",
              trigger: D
            }
          )
        ] }),
        /* @__PURE__ */ p(
          ny,
          {
            model: t,
            query: d,
            onQueryChange: f
          }
        )
      ] })
    }
  );
}
function Xa() {
  const n = Ti(Es());
  return /* @__PURE__ */ p(yt.Separator, { className: n.separator });
}
function mb({
  model: n,
  extraItems: e,
  reveal: t = !1,
  compact: r = !1,
  theme: i,
  align: o = "left",
  presenceAnchor: s,
  className: a = "",
  label: l = "View columns",
  testId: c
}) {
  const u = en(), d = i ?? ((u == null ? void 0 : u.mode) === "dark" ? "dark" : "light"), f = d === "dark" ? "dark" : "light", [h, m] = ne(!1), [g, v] = ne(!1), y = N(null), { resolved: x, canResetWidths: S } = n, k = x.hiddenCount, E = Ye(
    () => lu(n),
    [n.resolved, n.presets, n.activePresetId]
  ), C = E.presets, F = E.activeId, M = k > 0 ? /* @__PURE__ */ p(
    "span",
    {
      "data-glide-hidden-count": !0,
      className: "ml-1 inline-flex min-w-4 items-center justify-center rounded-full bg-[var(--ui-item-active-bg)] px-1 text-[10px] font-semibold tabular-nums text-[color:var(--ui-text-strong)]",
      children: k
    }
  ) : null, w = k > 0 ? `${l} — ${k} hidden` : l, A = Q(() => {
    m(!1), v(!0);
  }, []), D = Q(() => {
    var _;
    const q = (_ = y.current) == null ? void 0 : _.querySelector('button, [role="button"]');
    q == null || q.focus(), A();
  }, [A]), $ = t ? /* @__PURE__ */ I(
    Pt,
    {
      theme: f,
      variant: "subtle",
      title: w,
      "aria-label": w,
      icon: /* @__PURE__ */ p(Qi, { className: "w-3.5 h-3.5 shrink-0" }),
      collapse: k === 0,
      revealOnHover: k === 0,
      ...s ? { "data-presence-anchor": s } : {},
      children: [
        "View",
        M,
        /* @__PURE__ */ p(En, { className: "w-3 h-3 shrink-0 text-[color:var(--ui-text-faint)]" })
      ]
    }
  ) : /* @__PURE__ */ I(
    Pt,
    {
      theme: f,
      variant: "subtle",
      size: "minimal",
      title: w,
      "aria-label": w,
      icon: /* @__PURE__ */ p(Qi, { className: "w-3.5 h-3.5 shrink-0" }),
      ...s ? { "data-presence-anchor": s } : {},
      children: [
        "View",
        M,
        /* @__PURE__ */ p(En, { className: "w-3 h-3 shrink-0 text-[color:var(--ui-text-faint)]" })
      ]
    }
  );
  return /* @__PURE__ */ I("span", { ref: y, className: `inline-flex ${a}`, "data-glide-view-menu": r ? "compact" : void 0, "data-testid": c, children: [
    /* @__PURE__ */ I(
      Ii,
      {
        open: h,
        onOpenChange: m,
        width: "w-64",
        theme: d,
        align: o,
        trigger: $,
        children: [
          /* @__PURE__ */ p(
            Pr,
            {
              onClick: D,
              icon: /* @__PURE__ */ p(il, { className: "w-3.5 h-3.5 shrink-0" }),
              trailing: k > 0 ? /* @__PURE__ */ I("span", { "data-glide-hidden-count": !0, className: "text-[10px] tabular-nums text-[color:var(--ui-text-faint)]", children: [
                k,
                " hidden"
              ] }) : void 0,
              children: "Manage columns…"
            }
          ),
          /* @__PURE__ */ p(
            Pr,
            {
              onClick: () => {
                n.showAll(), m(!1);
              },
              disabled: k === 0 && x.layout.mode === "all",
              icon: /* @__PURE__ */ p(Qi, { className: "w-3.5 h-3.5 shrink-0" }),
              children: "Show all columns"
            }
          ),
          /* @__PURE__ */ p(
            Pr,
            {
              onClick: () => {
                n.resetOrder(), S && n.resetWidths(), m(!1);
              },
              icon: /* @__PURE__ */ p(qr, { className: "w-3.5 h-3.5 shrink-0" }),
              children: S ? "Reset order & widths" : "Reset order"
            }
          ),
          /* @__PURE__ */ p(Xa, {}),
          /* @__PURE__ */ p(Fl, { id: "glide-column-views", label: "Column views", width: "w-64", children: C.map((q) => {
            const _ = F === q.id;
            return /* @__PURE__ */ p(
              Pr,
              {
                selected: _,
                onClick: () => {
                  n.applyPreset(q.id), m(!1);
                },
                trailing: _ ? /* @__PURE__ */ p(vr, { className: "w-3.5 h-3.5 shrink-0" }) : void 0,
                children: q.name
              },
              q.id
            );
          }) }),
          e ? /* @__PURE__ */ I(Mt, { children: [
            /* @__PURE__ */ p(Xa, {}),
            e
          ] }) : null
        ]
      }
    ),
    /* @__PURE__ */ p(
      iy,
      {
        open: g,
        onClose: () => v(!1),
        model: n,
        theme: f
      }
    )
  ] });
}
function Si(n) {
  return `${n.rowKey}\0${n.colKey}`;
}
function fs(n) {
  const e = /* @__PURE__ */ new Map(), t = [...n.rowKeys], r = n.columns.map((a) => ({ ...a })), i = n.locked, o = new Set(t), s = new Map(r.map((a) => [a.key, a]));
  return {
    revision: n.revision,
    rowKeys: t,
    columns: r,
    ...i !== void 0 ? { locked: i } : {},
    readValue(a, l) {
      const c = Si({ rowKey: a, colKey: l });
      if (e.has(c)) return e.get(c);
      const u = o.has(a) && s.has(l) ? n.readValue(a, l) : void 0;
      return e.set(c, u), u;
    }
  };
}
function Dr(n) {
  const e = /* @__PURE__ */ new Map();
  for (const t of n) {
    const r = Si(t);
    e.has(r) && e.delete(r), e.set(r, t);
  }
  return [...e.values()];
}
function cu(n, e) {
  const t = (c, u, d) => ({
    rowKey: c.rowKey,
    colKey: c.colKey,
    rawValue: u,
    provenance: d
  });
  if (n.kind === "edit")
    return [t(n, n.rawValue, "edit")];
  if (n.kind === "clear")
    return Dr(n.cells.map((c) => t(c, "", "clear")));
  if (n.kind === "cut")
    return Dr(n.cells.map((c) => t(c, "", "cut")));
  if (n.kind === "fill")
    return Dr(n.cells.map((c) => t(c, n.rawValue, "fill")));
  if (n.kind === "relative")
    return Dr(n.entries.map((c) => t(c, c.rawValue, "relative")));
  if (n.values.length === 0) return [];
  const r = e.rowKeys.indexOf(n.start.rowKey), i = e.columns.findIndex((c) => c.key === n.start.colKey);
  if (r < 0 || i < 0) return [];
  const o = Math.max(...n.values.map((c) => c.length)), s = n.rows !== void 0 ? Math.max(0, Math.trunc(n.rows)) : n.values.length, a = n.cols !== void 0 ? Math.max(0, Math.trunc(n.cols)) : o;
  if (s === 0 || a === 0) return [];
  const l = [];
  for (let c = 0; c < s; c++) {
    const u = r + c;
    if (u >= e.rowKeys.length) continue;
    const d = n.values[c % n.values.length] ?? [], f = d.length || 1;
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
  return Dr(l);
}
function oy(n) {
  const e = n.drafts.map((s) => s.target), t = e.filter((s) => s.status === "valid"), r = e.filter((s) => s.status === "invalid"), i = e.filter((s) => s.status === "protected"), o = n.batchError === null && r.length === 0 && t.length > 0;
  return {
    kind: n.kind,
    revision: n.revision,
    targets: e,
    validTargets: t,
    invalidTargets: r,
    protectedTargets: i,
    diagnostics: n.diagnostics,
    batchError: n.batchError,
    ok: o
  };
}
function uu(n, e, t, r, i = (o) => e.readValue(o.rowKey, o.colKey)) {
  const o = new Set(e.rowKeys), s = new Map(e.columns.map((f) => [f.key, f])), a = { kind: r, revision: e.revision, drafts: [], batchError: null, diagnostics: [] }, l = Dr(n);
  for (const f of l) {
    const h = Si(f), m = i(f), g = s.get(f.colKey), v = {
      rowKey: f.rowKey,
      colKey: f.colKey,
      key: h,
      rawValue: f.rawValue,
      provenance: f.provenance,
      baseline: m,
      status: "valid"
    };
    if (!o.has(f.rowKey) || !g) {
      const S = "Cell is no longer present.";
      a.drafts.push({
        target: { ...v, status: "invalid", code: "missing-target", message: S }
      }), a.diagnostics.push({ rowKey: f.rowKey, colKey: f.colKey, code: "missing-target", message: S, rawValue: f.rawValue });
      continue;
    }
    if (e.locked) {
      a.drafts.push({
        target: { ...v, status: "protected", code: "version-locked", message: "This version is locked." }
      });
      continue;
    }
    if (g.editable === !1) {
      a.drafts.push({
        target: { ...v, status: "protected", code: "column-readonly", message: "This column is protected." }
      });
      continue;
    }
    if (t.canEdit) {
      let S;
      try {
        S = t.canEdit(f, e);
      } catch {
        S = !1;
      }
      if (!(typeof S == "boolean" ? S : S.allowed)) {
        const E = typeof S == "boolean" ? "protected" : S.code ?? "protected", C = typeof S == "boolean" ? "This cell is protected." : S.message ?? "This cell is protected.";
        a.drafts.push({ target: { ...v, status: "protected", code: E, message: C } });
        continue;
      }
    }
    const y = {
      rowKey: f.rowKey,
      colKey: f.colKey,
      rawValue: f.rawValue,
      provenance: f.provenance,
      baseline: m,
      snapshot: e
    }, x = t.parse ? t.parse(f.rawValue, y) : { ok: !0, value: f.rawValue };
    if (!x.ok) {
      const S = x.code ?? "invalid-value";
      a.drafts.push({
        target: { ...v, status: "invalid", code: S, message: x.error }
      }), a.diagnostics.push({ rowKey: f.rowKey, colKey: f.colKey, code: S, message: x.error, rawValue: f.rawValue });
      continue;
    }
    a.drafts.push({
      target: { ...v, status: "valid", value: x.value },
      parsedEntry: { ...y, value: x.value }
    });
  }
  const c = a.drafts.flatMap((f) => f.parsedEntry ? [f.parsedEntry] : []);
  if (t.validateBatch && c.length > 0) {
    let f;
    try {
      f = t.validateBatch(c, { snapshot: e, kind: r });
    } catch (h) {
      f = { ok: !1, message: h instanceof Error ? h.message : String(h) };
    }
    if (f && !f.ok) {
      const h = f.issues ?? [];
      let m = !1;
      for (const g of h) {
        const v = g.rowKey ?? null, y = g.colKey ?? null, x = v !== null && y !== null ? a.drafts.find((S) => S.parsedEntry && S.target.rowKey === v && S.target.colKey === y) : void 0;
        if (x && x.parsedEntry) {
          m = !0;
          const S = g.code ?? "rejected";
          x.target.status = "invalid", x.target.code = S, x.target.message = g.message, x.parsedEntry = void 0, a.diagnostics.push({
            rowKey: x.target.rowKey,
            colKey: x.target.colKey,
            code: S,
            message: g.message,
            rawValue: x.target.rawValue
          });
        } else
          a.batchError = f.message ?? g.message;
      }
      !m && !f.message && h.length === 0 ? a.batchError = "Edit operation rejected." : !m && f.message && (a.batchError = f.message);
    }
  }
  const u = oy(a), d = a.drafts.flatMap((f) => f.parsedEntry ? [f.parsedEntry] : []);
  return t.preview && d.length > 0 && u.batchError === null && (u.preview = t.preview(u, d)), u;
}
function sy(n, e, t = {}) {
  const r = fs(e), i = cu(n, r);
  return uu(i, r, t, n.kind, (o) => r.readValue(o.rowKey, o.colKey));
}
function du(n) {
  return {
    revision: n.revision,
    kind: n.kind,
    protectedSkipped: n.protectedTargets.length,
    entries: n.validTargets.map((e) => ({
      rowKey: e.rowKey,
      colKey: e.colKey,
      rawValue: e.rawValue,
      value: e.value,
      baseline: e.baseline,
      provenance: e.provenance
    }))
  };
}
function gb(n, e, t) {
  var i;
  const r = sy(n, e, t);
  return r.ok ? (t.commit(du(r)), { plan: r, committed: !0 }) : {
    plan: r,
    committed: !1,
    error: r.batchError ?? ((i = r.diagnostics[0]) == null ? void 0 : i.message) ?? (r.targets.length === 0 ? "Nothing to change." : void 0)
  };
}
function Uo(n, e) {
  return {
    kind: e,
    revision: n,
    targets: [],
    validTargets: [],
    invalidTargets: [],
    protectedTargets: [],
    diagnostics: [],
    batchError: null,
    ok: !1
  };
}
function ay(n, e) {
  if (n.length !== e.length) return !1;
  for (let t = 0; t < n.length; t++) if (n[t] !== e[t]) return !1;
  return !0;
}
function yb(n, e) {
  let t = fs(n);
  const r = /* @__PURE__ */ new Map(), i = /* @__PURE__ */ new Set();
  let o = null, s = [], a = !1, l;
  const c = () => r.size === 0 ? Uo(t.revision, o ?? "edit") : uu(
    [...r.values()],
    t,
    e,
    o ?? "edit",
    (v) => t.readValue(v.rowKey, v.colKey)
  ), u = (v) => {
    const y = [];
    for (const x of v.targets)
      x.status !== "protected" && y.push(x.key);
    return y;
  }, d = (v) => {
    var x;
    const y = u(v);
    return ay(y, s) ? s : (s = y, (x = e.onDirtyChange) == null || x.call(e, [...y]), y);
  }, f = () => {
    for (const v of [...i]) v();
  }, h = (v) => {
    l = { ...l, ...v };
  }, m = (v = l.status, y = l.conflict) => {
    const x = c(), S = d(x);
    return h({ plan: x, status: v, conflict: y, revision: t.revision, dirtyKeys: [...S] }), f(), x;
  };
  l = {
    status: "editing",
    revision: t.revision,
    plan: Uo(t.revision, "edit"),
    dirtyKeys: [],
    conflict: null,
    error: null
  };
  const g = (v) => ({
    ok: !1,
    reason: v,
    plan: l.plan,
    ...l.plan.batchError ? { error: l.plan.batchError } : {}
  });
  return {
    getState: () => l,
    subscribe(v) {
      return i.add(v), () => {
        i.delete(v);
      };
    },
    stage(v) {
      if (l.status === "committed" || l.status === "cancelled")
        throw new Error("Edit session is finished.");
      const y = cu(v, t);
      for (const x of y) {
        const S = Si(x);
        r.has(S) && r.delete(S), r.set(S, x);
      }
      return o = o === null || o === v.kind ? v.kind : "mixed", m();
    },
    remove(v) {
      return l.status === "committed" || l.status === "cancelled" || !r.delete(Si(v)) ? !1 : (m(), !0);
    },
    refresh(v) {
      return l.status === "committed" || l.status === "cancelled" ? l.plan : (t = fs(v), m("editing", null));
    },
    confirm(v) {
      var k, E;
      if (a)
        return { ok: !1, reason: "busy", plan: l.plan };
      if (l.status === "committed")
        return { ok: !1, reason: "duplicate", plan: l.plan };
      if (l.status === "cancelled")
        return { ok: !1, reason: "cancelled", plan: l.plan };
      const y = l.plan;
      if (y.invalidTargets.length > 0 || y.batchError !== null) return g("invalid");
      if (y.validTargets.length === 0) return g("empty");
      const x = v ?? ((k = e.getSnapshot) == null ? void 0 : k.call(e));
      if (x) {
        const C = new Set(x.rowKeys), F = new Map(x.columns.map((_) => [_.key, _])), M = y.validTargets.map((_) => ({ rowKey: _.rowKey, colKey: _.colKey })), w = (_, oe, le = M) => ({
          kind: _,
          message: oe,
          targets: le,
          expectedRevision: t.revision,
          actualRevision: x.revision
        });
        if (x.locked) {
          const _ = w("locked", "This version is locked.");
          return l = { ...l, status: "stale", conflict: _ }, f(), { ok: !1, reason: "conflict", conflict: _, plan: y };
        }
        const A = [], D = [], $ = [];
        for (const _ of y.validTargets) {
          const oe = { rowKey: _.rowKey, colKey: _.colKey }, le = F.get(_.colKey);
          if (!C.has(_.rowKey) || !le) {
            A.push(oe);
            continue;
          }
          if (le.editable === !1) {
            D.push(oe);
            continue;
          }
          if (e.canEdit) {
            let P;
            try {
              P = e.canEdit(oe, x);
            } catch {
              P = !1;
            }
            if (!(typeof P == "boolean" ? P : P.allowed)) {
              D.push(oe);
              continue;
            }
          }
          const ce = x.readValue(_.rowKey, _.colKey);
          Object.is(ce, _.baseline) || $.push(oe);
        }
        let q = null;
        if (A.length > 0 ? q = w("missing-target", "Some target cells were moved or removed. Review the refreshed draft.", A) : D.length > 0 ? q = w("permission", "Some target cells are no longer editable.", D) : $.length > 0 ? q = w("baseline", "The underlying values changed since this edit began.", $) : x.revision !== t.revision && (q = w("revision", "The grid changed since this edit began. Review the refreshed draft.")), q)
          return l = { ...l, status: "stale", conflict: q }, f(), { ok: !1, reason: "conflict", conflict: q, plan: y };
      }
      const S = du(y);
      a = !0;
      try {
        e.commit(S);
      } catch (C) {
        a = !1;
        const F = C instanceof Error ? C.message : String(C);
        return l = { ...l, error: F }, f(), { ok: !1, reason: "commit-failed", error: F, plan: y };
      }
      return a = !1, s = [], (E = e.onDirtyChange) == null || E.call(e, []), l = {
        ...l,
        status: "committed",
        conflict: null,
        error: null,
        dirtyKeys: []
      }, f(), { ok: !0, batch: S, plan: y };
    },
    cancel() {
      var y;
      if (l.status === "committed" || l.status === "cancelled") return;
      r.clear(), o = null;
      const v = s.length > 0;
      s = [], v && ((y = e.onDirtyChange) == null || y.call(e, [])), l = {
        status: "cancelled",
        revision: t.revision,
        plan: Uo(t.revision, "edit"),
        dirtyKeys: [],
        conflict: null,
        error: null
      }, f();
    }
  };
}
const ly = [
  "draft",
  "detail",
  "structural",
  "action",
  "inert"
];
function cy(n) {
  return !!n && typeof n == "object" && typeof n.has == "function";
}
function Gi(n, e) {
  const t = [];
  if (!cy(n)) {
    if (Array.isArray(n))
      for (const r of n)
        Number.isInteger(r) && r >= 0 && r < e && t.push(r);
    return t;
  }
  for (const r of n)
    Number.isInteger(r) && r >= 0 && r < e && t.push(r);
  return t;
}
function Ji(n, e, t, r) {
  const i = [...new Set(n)].sort((a, l) => a - l), o = [];
  let s = 0;
  for (; s < i.length; ) {
    let a = s;
    for (; a + 1 < i.length && i[a + 1] === i[a] + 1; ) a++;
    const l = i[s], c = i[a] - i[s] + 1;
    e === "rows" ? o.push({ x: 0, y: l, width: r, height: c }) : o.push({ x: l, y: 0, width: c, height: t }), s = a + 1;
  }
  return o;
}
function uy(n, e, t) {
  if (!n || e <= 0 || t <= 0) return [];
  const r = [];
  if ("ranges" in n) {
    for (const o of n.ranges ?? []) r.push(o);
    r.push(...Ji(Gi(n.rows, e), "rows", e, t)), r.push(...Ji(Gi(n.columns, t), "columns", e, t));
  } else {
    const o = n, s = o.current;
    s != null && s.range && s.range.width > 0 && s.range.height > 0 && r.push(s.range);
    for (const a of (s == null ? void 0 : s.rangeStack) ?? [])
      a && a.width > 0 && a.height > 0 && r.push(a);
    r.push(...Ji(Gi(o.rows, e), "rows", e, t)), r.push(...Ji(Gi(o.columns, t), "columns", e, t));
  }
  const i = [];
  for (const o of r) {
    const s = Math.max(0, Math.trunc(o.x)), a = Math.max(0, Math.trunc(o.y)), l = Math.min(t, Math.trunc(o.x) + Math.trunc(o.width)) - s, c = Math.min(e, Math.trunc(o.y) + Math.trunc(o.height)) - a;
    l > 0 && c > 0 && i.push({ x: s, y: a, width: l, height: c });
  }
  return i;
}
function* fu(n, e) {
  const t = e.rowKeys.length, r = e.columns.length, i = uy(n, t, r);
  if (i.length === 0) return;
  const o = /* @__PURE__ */ new Set(), s = /* @__PURE__ */ new Map();
  for (const a of e.merged ?? []) {
    const l = Math.max(0, Math.trunc(a.x)), c = Math.max(0, Math.trunc(a.y)), u = Math.trunc(a.width), d = Math.trunc(a.height);
    if (u <= 0 || d <= 0 || l >= r || c >= t) continue;
    const f = c * r + l;
    for (let h = c; h < Math.min(t, c + d); h++)
      for (let m = l; m < Math.min(r, l + u); m++) {
        if (h === c && m === l) continue;
        const g = h * r + m;
        s.has(g) || s.set(g, f);
      }
  }
  for (const a of i) {
    const l = Math.min(t, a.y + a.height), c = Math.min(r, a.x + a.width);
    for (let u = a.y; u < l; u++)
      for (let d = a.x; d < c; d++) {
        const f = u * r + d;
        o.has(f) || (o.add(f), yield { rowIndex: u, colIndex: d, mergedCovered: s.has(f) });
      }
  }
}
function dy(n, e) {
  if (!n || n.excluded) return null;
  const t = n.blank === !0 || !n.error && (n.value === null || n.value === void 0);
  return {
    key: e,
    value: n.value,
    ...n.kind !== void 0 ? { kind: n.kind } : {},
    ...n.unit !== void 0 ? { unit: n.unit } : {},
    ...n.role !== void 0 ? { role: n.role } : {},
    ...n.identity !== void 0 ? { identity: n.identity } : {},
    ...n.error !== void 0 ? { error: n.error } : {},
    blank: t
  };
}
function hu(n, e) {
  const { bounds: t, revision: r, readCell: i, reducers: o } = n, s = t.hiddenRows instanceof Set ? t.hiddenRows : new Set(t.hiddenRows ?? []), a = new Set(e.excludedRoles ?? ly), l = o.map((v) => v.init()), c = new Array(o.length).fill(0), u = new Array(o.length).fill(0);
  let d = 0, f = 0, h = 0, m = 0, g = null;
  return {
    addCell(v) {
      d++;
      const y = t.columns[v.colIndex];
      if (s.has(v.rowIndex) || !t.includeHiddenColumns && (y == null ? void 0 : y.hidden) === !0 || v.mergedCovered)
        return f++, { ok: !0 };
      const S = {
        rowKey: t.rowKeys[v.rowIndex],
        colKey: y.key,
        rowIndex: v.rowIndex,
        colIndex: v.colIndex
      };
      let k;
      try {
        k = i(S);
      } catch (C) {
        return g = C instanceof Error ? C.message : String(C), { ok: !1, error: g };
      }
      const E = dy(k, S);
      if (!E || E.role !== void 0 && a.has(E.role))
        return f++, { ok: !0 };
      h++, E.error !== void 0 && m++;
      for (let C = 0; C < o.length; C++) {
        const F = o[C];
        let M = !1;
        try {
          M = F.accepts(E);
        } catch {
          M = !1;
        }
        if (!M) {
          u[C]++;
          continue;
        }
        c[C]++;
        try {
          l[C] = F.add(l[C], E);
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
      const v = o.map((y, x) => {
        const S = y.id;
        try {
          const k = y.finish(l[x]), E = c[x], C = k.status ?? (k.value === null ? E === 0 ? "empty" : "error" : "ok");
          return {
            id: S,
            value: k.value,
            ...k.unit !== void 0 ? { unit: k.unit } : {},
            contributing: E,
            skipped: u[x],
            status: C,
            ...k.error !== void 0 ? { error: k.error } : {}
          };
        } catch (k) {
          return {
            id: S,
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
        stats: v
      };
    }
  };
}
function fy(n, e = {}) {
  var a, l;
  const { selection: t, bounds: r } = n, i = Math.max(1, Math.trunc(e.checkEvery ?? 512)), o = hu(n, e);
  let s = 0;
  for (const c of fu(t, r)) {
    if (s++, s % i === 0 && ((a = e.shouldCancel) != null && a.call(e))) return o.cancelled();
    if (!o.addCell(c).ok) return o.result();
    if (s % i === 0 && ((l = e.shouldCancel) != null && l.call(e))) return o.cancelled();
  }
  return o.result();
}
function Di(n, e) {
  return n.error !== void 0 || n.blank === !0 || typeof n.value != "number" || !Number.isFinite(n.value) || e.kind !== void 0 && n.kind !== e.kind || e.unit !== void 0 && n.unit !== e.unit ? !1 : e.accepts ? e.accepts(n) : !0;
}
function pu() {
  return { sum: 0, count: 0, unitKey: null, mixed: !1 };
}
function mu(n, e) {
  const t = e.unit ?? "";
  let r = n.mixed, i = n.unitKey, o = n.unit;
  return i === null ? (i = t, o = e.unit) : i !== t && (r = !0), {
    sum: n.sum + e.value,
    count: n.count + 1,
    unitKey: i,
    ...o !== void 0 ? { unit: o } : {},
    mixed: r
  };
}
function hy(n = {}) {
  const e = n.accepts ?? ((t) => t.error === void 0 && t.blank !== !0 && t.value !== null && t.value !== void 0);
  return {
    id: n.id ?? "count",
    accepts: e,
    init: () => 0,
    add: (t) => t + 1,
    finish: (t) => ({ value: t, status: t === 0 ? "empty" : "ok" })
  };
}
function py(n = {}) {
  return {
    id: n.id ?? "sum",
    accepts: (e) => Di(e, n),
    init: pu,
    add: mu,
    finish: (e) => e.mixed ? { value: null, status: "mixed" } : e.count === 0 ? { value: null, status: "empty" } : { value: e.sum, ...e.unit !== void 0 ? { unit: e.unit } : {} }
  };
}
function my(n = {}) {
  return {
    id: n.id ?? "mean",
    accepts: (e) => Di(e, n),
    init: pu,
    add: mu,
    finish: (e) => e.mixed ? { value: null, status: "mixed" } : e.count === 0 ? { value: null, status: "empty" } : {
      value: e.sum / e.count,
      ...e.unit !== void 0 ? { unit: e.unit } : {}
    }
  };
}
function gu(n, e) {
  return {
    id: e.id ?? n,
    accepts: (t) => Di(t, e),
    init: () => ({ value: null, count: 0, unitKey: null, mixed: !1 }),
    add(t, r) {
      const i = r.value, o = r.unit ?? "";
      let s = t.unitKey, a = t.unit, l = t.mixed;
      return s === null ? (s = o, a = r.unit) : s !== o && (l = !0), {
        value: t.value === null ? i : n === "min" ? Math.min(t.value, i) : Math.max(t.value, i),
        count: t.count + 1,
        unitKey: s,
        ...a !== void 0 ? { unit: a } : {},
        mixed: l
      };
    },
    finish(t) {
      return t.mixed ? { value: null, status: "mixed" } : t.count === 0 || t.value === null ? { value: null, status: "empty" } : { value: t.value, ...t.unit !== void 0 ? { unit: t.unit } : {} };
    }
  };
}
function gy(n = {}) {
  return gu("min", n);
}
function yy(n = {}) {
  return gu("max", n);
}
function vy(n = {}) {
  return {
    id: n.id ?? "range",
    accepts: (e) => Di(e, n),
    init: () => ({ min: null, max: null, count: 0, unitKey: null, mixed: !1 }),
    add(e, t) {
      const r = t.value, i = t.unit ?? "";
      let o = e.unitKey, s = e.unit, a = e.mixed;
      return o === null ? (o = i, s = t.unit) : o !== i && (a = !0), {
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
function vb(n = {}) {
  const e = Math.max(1, Math.trunc(n.maxValues ?? 1e5));
  return {
    id: n.id ?? "median",
    accepts: (t) => Di(t, n),
    init: () => ({ values: [], count: 0, overflow: !1, limit: e, unitKey: null, mixed: !1 }),
    add(t, r) {
      const i = r.unit ?? "";
      let o = t.unitKey, s = t.unit, a = t.mixed;
      o === null ? (o = i, s = r.unit) : o !== i && (a = !0);
      const l = t.overflow || t.values.length >= e;
      return {
        ...t,
        values: l ? t.values : [...t.values, r.value],
        count: t.count + 1,
        overflow: l,
        unitKey: o,
        ...s !== void 0 ? { unit: s } : {},
        mixed: a
      };
    },
    finish(t) {
      if (t.mixed) return { value: null, status: "mixed" };
      if (t.overflow)
        return { value: null, status: "error", error: `Too many values for median (limit ${t.limit}).` };
      if (t.count === 0) return { value: null, status: "empty" };
      const r = [...t.values].sort((s, a) => s - a), i = Math.floor(r.length / 2);
      return { value: r.length % 2 === 1 ? r[i] : (r[i - 1] + r[i]) / 2, ...t.unit !== void 0 ? { unit: t.unit } : {} };
    }
  };
}
function Qa(n) {
  if (n === null) return "null";
  if (n === void 0) return "undefined";
  if (typeof n == "object")
    try {
      return `object:${JSON.stringify(n)}`;
    } catch {
      return "object:[unserializable]";
    }
  return `${typeof n}:${String(n)}`;
}
function bb(n = {}) {
  const e = Math.max(1, Math.trunc(n.maxDistinct ?? 5e4)), t = n.accepts ?? ((i) => i.error === void 0 && i.blank !== !0 && i.value !== null && i.value !== void 0), r = n.keyOf ?? ((i) => Qa(i.value));
  return {
    id: n.id ?? "unique",
    accepts: t,
    init: () => ({ keys: /* @__PURE__ */ new Set(), count: 0, overflow: !1, limit: e }),
    add(i, o) {
      if (i.overflow) return { ...i, count: i.count + 1 };
      let s;
      try {
        s = r(o);
      } catch {
        s = void 0;
      }
      const a = typeof s == "string" ? s : Qa(s);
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
function xb(n = {}) {
  const e = [], t = (r, i) => r ?? i;
  return t(n.count, !0) && e.push(hy()), t(n.sum, !0) && e.push(py()), t(n.mean, !0) && e.push(my()), t(n.min, !0) && e.push(gy()), t(n.max, !0) && e.push(yy()), t(n.range, !0) && e.push(vy()), e;
}
function by(n, e = {}) {
  const t = Math.max(1, Math.trunc(e.chunkSize ?? 2e3)), r = e.schedule ?? ((l) => setTimeout(l, 0));
  let i = !1;
  const o = () => {
    var l;
    return i || (((l = e.isCancelled) == null ? void 0 : l.call(e)) ?? !1);
  }, s = hu(n, e);
  return {
    promise: new Promise((l) => {
      if (o()) {
        l(s.cancelled());
        return;
      }
      const c = fu(n.selection, n.bounds), u = () => {
        var h, m;
        if (o()) {
          l(s.cancelled());
          return;
        }
        const d = Date.now();
        let f = 0;
        for (; f < t; ) {
          const g = c.next();
          if (g.done) {
            const y = s.result();
            if (o()) {
              l(s.cancelled());
              return;
            }
            (h = e.onDone) == null || h.call(e, y), l(y);
            return;
          }
          if (f++, !s.addCell(g.value).ok) {
            const y = s.result();
            o() || (m = e.onDone) == null || m.call(e, y), l(y);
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
function Za(n) {
  return n.status === "cancelled" ? { status: "idle", result: null } : {
    status: n.status === "error" ? "error" : n.status === "empty" ? "empty" : "ready",
    result: n,
    ...n.error !== void 0 ? { error: n.error } : {}
  };
}
function wb(n, e = {}) {
  const t = e.enabled ?? !0, r = e.chunked ?? !0, i = e.chunkSize, [o, s] = ne({ status: "idle", result: null });
  return se(() => {
    if (!t || !n) {
      s({ status: "idle", result: null });
      return;
    }
    let a = !0;
    if (s({ status: "pending", result: null }), !r) {
      const c = fy(n);
      return s(Za(c)), () => {
        a = !1;
      };
    }
    const l = by(n, {
      ...i !== void 0 ? { chunkSize: i } : {},
      isCancelled: () => !a,
      onDone: (c) => {
        a && s(Za(c));
      }
    });
    return () => {
      a = !1, l.cancel();
    };
  }, [n, t, r, i]), o;
}
function xy(n) {
  if (n.status === "mixed")
    return { text: "Mixed units", copyable: !1, ariaLabel: `${n.id}: mixed units` };
  if (n.status === "error" || n.value === null) {
    const r = n.error ?? "Unavailable";
    return { text: r, copyable: !1, ariaLabel: `${n.id}: ${r}` };
  }
  let e;
  if (typeof n.value == "number") e = String(n.value);
  else if (typeof n.value == "object")
    try {
      e = JSON.stringify(n.value);
    } catch {
      e = String(n.value);
    }
  else e = String(n.value);
  return { text: n.unit ? `${e} ${n.unit}` : e };
}
const Xi = "inline-flex items-center gap-x-3 gap-y-1 rounded-[var(--ui-radius-btn)] border border-zinc-200/80 bg-white/95 px-2.5 py-1 text-xs text-zinc-700 shadow-sm dark:border-zinc-700 dark:bg-zinc-900/95 dark:text-zinc-200";
function kb({
  state: n,
  format: e = xy,
  ariaLabel: t = "Selection summary",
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
  const { icon: d, box: f } = Ei(), [h, m] = ne(null), g = N(null);
  if (se(() => () => {
    g.current && clearTimeout(g.current);
  }, []), n.status === "idle") return null;
  const v = u ? { "data-testid": u } : {};
  if (n.status === "pending")
    return /* @__PURE__ */ p(
      "div",
      {
        ...v,
        role: "status",
        "aria-label": t,
        "aria-busy": "true",
        "data-stats-status": "pending",
        className: `${Xi} ${c}`,
        children: /* @__PURE__ */ p("span", { className: "text-[color:var(--ui-text-faint)]", children: i })
      }
    );
  if (n.status === "error" || !n.result) {
    const E = n.error ?? ((k = n.result) == null ? void 0 : k.error) ?? o;
    return /* @__PURE__ */ p(
      "div",
      {
        ...v,
        role: "status",
        "aria-label": t,
        "data-stats-status": "error",
        className: `${Xi} ${c}`,
        children: /* @__PURE__ */ p("span", { className: "text-red-600 dark:text-red-400", role: "alert", children: E })
      }
    );
  }
  const y = n.result, x = n.status === "empty" ? [] : y.stats.filter((E) => E.status !== "empty" && E.contributing > 0).map((E) => {
    const C = e(E, y);
    return { stat: E, view: typeof C == "string" ? { text: C } : C };
  }).filter((E) => E.view.text.trim().length > 0);
  if (x.length === 0)
    return /* @__PURE__ */ p(
      "div",
      {
        ...v,
        role: "status",
        "aria-label": t,
        "data-stats-status": "empty",
        className: `${Xi} ${c}`,
        children: /* @__PURE__ */ p("span", { className: "text-[color:var(--ui-text-faint)]", children: r })
      }
    );
  const S = (E, C) => {
    var M;
    const F = C.copyText ?? C.text;
    try {
      a ? a(F, E) : (M = navigator.clipboard) == null || M.writeText(F).catch(() => {
      });
    } catch {
    }
    m(E.id), g.current && clearTimeout(g.current), g.current = setTimeout(() => {
      g.current = null, m(null);
    }, 1200);
  };
  return /* @__PURE__ */ p(
    "div",
    {
      ...v,
      role: "status",
      "aria-label": t,
      "data-stats-status": "ready",
      className: `${Xi} flex-wrap ${c}`,
      children: x.map(({ stat: E, view: C }) => {
        const F = !l && C.copyable !== !1 && (C.copyText ?? C.text).length > 0, M = h === E.id;
        return /* @__PURE__ */ I(
          "span",
          {
            "data-stat-id": E.id,
            "data-stat-status": E.status,
            className: "inline-flex items-center gap-1.5",
            children: [
              /* @__PURE__ */ p(
                "span",
                {
                  "aria-label": C.ariaLabel,
                  className: E.status === "error" ? "tabular-nums text-red-600 dark:text-red-400" : E.status === "mixed" ? "tabular-nums text-amber-700 dark:text-amber-400" : "tabular-nums text-[color:var(--ui-text)]",
                  children: C.text
                }
              ),
              F && /* @__PURE__ */ p(
                "button",
                {
                  type: "button",
                  "aria-label": M ? "Copied" : s ? s(E) : `Copy ${E.id}`,
                  title: M ? "Copied" : "Copy value",
                  "data-copy-stat": E.id,
                  onMouseDown: (w) => w.preventDefault(),
                  onClick: () => S(E, C),
                  className: "inline-flex items-center justify-center rounded text-[color:var(--ui-text-faint)] hover:text-[color:var(--ui-text)] hover:bg-black/5 dark:hover:bg-white/10",
                  style: { width: f, height: f },
                  children: M ? /* @__PURE__ */ p(vr, { size: d, strokeWidth: 2, "aria-hidden": !0 }) : /* @__PURE__ */ p(Vu, { size: d, strokeWidth: 2, "aria-hidden": !0 })
                }
              )
            ]
          },
          E.id
        );
      })
    }
  );
}
function wy(n) {
  var o, s;
  const e = (o = n.rawOverride) == null ? void 0 : o.trim(), t = (s = n.explanation) == null ? void 0 : s.trim(), r = n.origin, i = n.canReset ?? (r === "explicit" || r === "relative");
  return {
    value: n.value,
    origin: r,
    ...e ? { rawOverride: e } : {},
    ...t ? { explanation: t } : {},
    canReset: i,
    ...n.resetLabel ? { resetLabel: n.resetLabel } : {},
    ...n.sourceKey ? { sourceKey: n.sourceKey } : {}
  };
}
function Sb(n) {
  const e = n.origin ?? (n.relative ? "relative" : n.overridden ? "explicit" : n.inherited ? "inherited" : "computed"), t = e === "explicit" || e === "relative", r = n.canReset ?? (n.overridden !== void 0 || n.relative !== void 0 ? n.overridden === !0 || n.relative === !0 : t);
  return wy({
    value: n.value,
    origin: e,
    ...n.rawOverride !== void 0 ? { rawOverride: n.rawOverride } : {},
    ...n.explanation !== void 0 ? { explanation: n.explanation } : {},
    canReset: r,
    ...n.resetLabel !== void 0 ? { resetLabel: n.resetLabel } : {},
    ...n.sourceKey !== void 0 ? { sourceKey: n.sourceKey } : {}
  });
}
const yu = {
  computed: "Computed",
  inherited: "Inherited",
  default: "Default",
  explicit: "Explicit value",
  relative: "Relative override"
};
function Cb(n) {
  return yu[n];
}
function ky(n) {
  var a, l;
  const e = n.origin === "computed" || n.origin === "inherited" || n.origin === "default", t = n.origin === "relative", r = yu[n.origin], i = (a = n.explanation) == null ? void 0 : a.trim(), o = (l = n.rawOverride) == null ? void 0 : l.trim();
  let s = i || r;
  if (o) {
    const c = t ? "expression" : "override";
    s.includes(o) || (s = `${s} · ${c}: ${o}`);
  }
  return {
    tone: e ? "muted" : "normal",
    showExpression: t,
    originLabel: r,
    sourceText: s
  };
}
function Sy(n) {
  return n.canReset === !0;
}
function Cy(n) {
  var e;
  return ((e = n.resetLabel) == null ? void 0 : e.trim()) || "Reset to calculated";
}
function Ny(n) {
  return n == null ? "" : String(n);
}
function Nb({
  ghost: n,
  format: e = Ny,
  onReset: t,
  resetLabel: r,
  expressionIndicator: i = "±",
  ariaLabel: o,
  testId: s,
  className: a = ""
}) {
  const { icon: l, box: c } = Ei(), u = ky(n), d = e(n.value), f = u.tone === "muted" ? "text-[color:var(--ui-text-muted)]" : "text-[color:var(--ui-text)]", h = !!t && Sy(n), m = r || Cy(n), g = /* @__PURE__ */ I(
    "span",
    {
      tabIndex: 0,
      "data-ghost-origin": n.origin,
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
  return /* @__PURE__ */ I(
    "span",
    {
      "data-ghost-root": !0,
      "data-ghost-origin": n.origin,
      "data-ghost-muted": u.tone === "muted" ? "true" : void 0,
      ...s ? { "data-testid": s } : {},
      className: `inline-flex items-center gap-1 ${a}`,
      children: [
        u.sourceText ? /* @__PURE__ */ p(lr, { content: u.sourceText, children: g }) : g,
        h && /* @__PURE__ */ p(
          "button",
          {
            type: "button",
            "aria-label": m,
            title: m,
            "data-ghost-reset": !0,
            onMouseDown: (v) => v.preventDefault(),
            onClick: () => t == null ? void 0 : t(n),
            className: "inline-flex items-center justify-center rounded text-[color:var(--ui-text-faint)] hover:text-[color:var(--ui-text)] hover:bg-black/5 dark:hover:bg-white/10",
            style: { width: c, height: c },
            children: /* @__PURE__ */ p(qr, { size: l, strokeWidth: 2, "aria-hidden": "true" })
          }
        )
      ]
    }
  );
}
const Us = {
  date: ["+", "-"],
  clock: ["+", "-"],
  duration: ["+", "-", "*", "/"]
};
function vt(n, e) {
  return { status: "invalid", code: n, message: e };
}
function el(n, e, t) {
  return n < bn || n > xn ? vt("out-of-range", `Date must be between ${bn} and ${xn}.`) : e < 0 || e > 11 || t < 1 || t > mr(n, e) ? vt("invalid", "Enter a valid date.") : { status: "valid", value: In(n, e, t) };
}
function Ey(n, e = {}) {
  const t = String(n ?? "").trim();
  if (!t) return { status: "empty" };
  const r = /^(\d{4})-(\d{2})-(\d{2})$/.exec(t);
  if (r) {
    const u = Number(r[1]), d = Number(r[2]) - 1, f = Number(r[3]);
    return d < 0 || d > 11 || f < 1 || f > mr(u, d) ? vt("invalid", "Enter a valid date.") : el(u, d, f);
  }
  const i = /^(\d{1,2})[/.](\d{1,2})[/.](\d{4})$/.exec(t);
  if (!i) return vt("invalid", "Enter a date as YYYY-MM-DD.");
  if (!e.order)
    return vt("ambiguous-date", "Enter dates as YYYY-MM-DD or configure a local date order.");
  const o = Number(i[1]), s = Number(i[2]), a = Number(i[3]), l = e.order === "dmy" ? o : s, c = e.order === "dmy" ? s - 1 : o - 1;
  return c < 0 || c > 11 || l < 1 || l > mr(a, c) ? vt("invalid", "Enter a valid date.") : el(a, c, l);
}
function Eb(n, e = "iso") {
  const t = dr(n);
  if (!t) return n;
  const r = String(t.year), i = String(t.month + 1).padStart(2, "0"), o = String(t.day).padStart(2, "0");
  switch (e) {
    case "dmy":
      return `${o}/${i}/${r}`;
    case "mdy":
      return `${i}/${o}/${r}`;
    default:
      return `${r}-${i}-${o}`;
  }
}
function My(n) {
  const e = String(n ?? "").trim().toLowerCase();
  if (!e) return { status: "empty" };
  if (/^\s*[+-]/.test(e)) return vt("invalid", "Enter a calendar offset like 1d, 2w or 1mo.");
  if (/\d\s*h(?!\w)|\d\s*m(?!o)/.test(e))
    return vt("date-time-unit", "Dates accept calendar offsets (d, w, mo, y), not elapsed hours or minutes.");
  const t = e.replace(/\s+and\s+/g, " ").trim(), r = /(\d+)\s*(mo|[dwy])/g;
  let i = 0, o = 0, s = 0, a = 0, l;
  for (; (l = r.exec(t)) !== null; ) {
    if (t.slice(a, l.index).trim() !== "")
      return vt("invalid", "Enter a calendar offset like 1d, 2w or 1mo.");
    s++;
    const c = Number(l[1]);
    if (!Number.isSafeInteger(c)) return vt("invalid", "Enter a calendar offset like 1d, 2w or 1mo.");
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
  return s === 0 || t.slice(a).trim() !== "" ? vt("invalid", "Enter a calendar offset like 1d, 2w or 1mo.") : !Number.isSafeInteger(i) || !Number.isSafeInteger(o) ? vt("invalid", "Calendar offset is too large.") : { status: "valid", value: { months: i, days: o } };
}
function vu(n, e) {
  const t = dr(n);
  if (!t) return vt("invalid", "Enter a valid ISO date.");
  if (t.year < bn || t.year > xn)
    return vt("out-of-range", `Date must be between ${bn} and ${xn}.`);
  let r = t;
  if (e.months !== 0) {
    const i = es(r, e.months);
    if (!i) return vt("out-of-range", `Date must be between ${bn} and ${xn}.`);
    r = i;
  }
  if (e.days !== 0) {
    const i = sr(r, e.days);
    if (!i) return vt("out-of-range", `Date must be between ${bn} and ${xn}.`);
    r = i;
  }
  return { status: "valid", value: In(r.year, r.month, r.day) };
}
const Ty = /^([01]\d|2[0-3]):([0-5]\d)$/;
function Ry(n) {
  const e = String(n ?? "").trim().toLowerCase();
  if (!e) return { status: "empty" };
  if (e.startsWith("+") || e.startsWith("-"))
    return vt("invalid-clock", "Enter a concrete clock time like 7:30 or 19:30.");
  const t = /^(\d{1,2})(?:[:.]?(\d{2}))?\s*(am|pm|a|p)?$/.exec(e);
  if (!t) return vt("invalid-clock", "Enter a clock time like 7:30, 730 or 19:30.");
  let r = Number(t[1]);
  const i = t[2] !== void 0 ? Number(t[2]) : 0;
  if (!Number.isInteger(r) || i > 59)
    return vt("invalid-clock", "Enter a valid clock time.");
  const o = t[3];
  if (o) {
    if (r < 1 || r > 12) return vt("invalid-clock", "AM/PM clock hours run 1–12.");
    o.startsWith("p") && r !== 12 && (r += 12), o.startsWith("a") && r === 12 && (r = 0);
  } else if (r > 23)
    return vt("invalid-clock", "Enter a clock time between 00:00 and 23:59.");
  return { status: "valid", value: `${String(r).padStart(2, "0")}:${String(i).padStart(2, "0")}` };
}
function bu(n) {
  const e = Ty.exec(String(n ?? "").trim());
  return e ? Number(e[1]) * 60 + Number(e[2]) : null;
}
function Iy(n, e = "24h") {
  const t = bu(n);
  if (t === null) return String(n ?? "");
  const r = Math.floor(t / 60), i = t % 60;
  return e === "12h" ? `${r % 12 || 12}:${String(i).padStart(2, "0")} ${r < 12 ? "AM" : "PM"}` : `${String(r).padStart(2, "0")}:${String(i).padStart(2, "0")}`;
}
function Ay(n, e) {
  const t = bu(n);
  if (t === null || !Number.isFinite(e)) return null;
  const r = t + e, i = Math.floor(r / 1440), o = (r % 1440 + 1440) % 1440, s = Math.floor(o / 60), a = o % 60;
  return {
    time: `${String(s).padStart(2, "0")}:${String(a).padStart(2, "0")}`,
    dayCarry: i,
    totalMinutes: r
  };
}
function Gs(n, e = {}) {
  let t = String(n ?? "").trim().toLowerCase();
  if (!t) return { status: "empty" };
  let r = 1;
  if (t.startsWith("-") || t.startsWith("+")) {
    if (!e.allowNegative) return vt("invalid-duration", "Enter an elapsed duration like 1h 30m, 1h25 or 90m.");
    if (r = t.startsWith("-") ? -1 : 1, t = t.slice(1).trim(), !t) return vt("invalid-duration", "Enter an elapsed duration.");
  }
  if (e.allowElapsedColon) {
    const a = /^(\d+):([0-5]\d)$/.exec(t);
    if (a) {
      const l = Number(a[1]) * 60 + Number(a[2]);
      return { status: "valid", value: r * l };
    }
  }
  if (/\d\s*(?:mo|[dwy])/.test(t))
    return vt("invalid-duration", "Use hours (h) and minutes (m) for elapsed durations.");
  const i = t.replace(/\s+and\s+/g, " ").trim();
  if (/^\d+$/.test(i)) {
    const a = Number(i);
    return Number.isSafeInteger(a) ? { status: "valid", value: r * a } : vt("invalid-duration", "Duration is too large.");
  }
  const o = /^(\d+)\s*m$/.exec(i);
  if (o) {
    const a = Number(o[1]);
    return Number.isSafeInteger(a) ? { status: "valid", value: r * a } : vt("invalid-duration", "Duration is too large.");
  }
  const s = /^(\d+)\s*h(?:\s*(\d+)\s*m?)?$/.exec(i);
  if (s) {
    const a = Number(s[1]), l = s[2] !== void 0 ? Number(s[2]) : 0;
    if (l > 59) return vt("invalid-duration", "Enter minutes below 60 (use 1h 30m, not 1h 90m).");
    const c = a * 60 + l;
    return Number.isSafeInteger(c) ? { status: "valid", value: r * c } : vt("invalid-duration", "Duration is too large.");
  }
  return vt("invalid-duration", "Enter an elapsed duration like 1h 30m, 1h25 or 90m.");
}
function $y(n, e = {}) {
  if (!Number.isFinite(n)) return "";
  const t = n < 0, r = Math.round(Math.abs(n)), i = Math.floor(r / 60), o = r % 60, s = t ? "-" : "", a = e.style ?? "h-m";
  return a === "elapsed" ? `${s}${i}:${String(o).padStart(2, "0")}` : a === "compact" ? i > 0 && o > 0 ? `${s}${i}h${o}m` : i > 0 ? `${s}${i}h` : `${s}${o}m` : i > 0 && o > 0 ? `${s}${i}h ${o}m` : i > 0 ? `${s}${i}h` : `${s}${o}m`;
}
function Dy(n) {
  return n === "×" ? "*" : n === "÷" ? "/" : n === "+" || n === "-" || n === "*" || n === "/" ? n : null;
}
function Ly(n) {
  const e = String(n ?? "").trimStart();
  if (!e) return { status: "empty" };
  const t = Dy(e[0]);
  if (!t)
    return {
      status: "invalid",
      code: "unsupported-operator",
      message: "Start a typed adjustment with +, -, × or ÷."
    };
  const r = e.slice(1).trim();
  return r ? { status: "ready", operator: t, operand: r } : { status: "incomplete", operator: t };
}
function Py(n) {
  return n === "*" ? "×" : n === "/" ? "÷" : n;
}
function zy(n) {
  const e = String(n ?? "").trim();
  if (!/^(?:\d+(?:\.\d+)?|\.\d+)$/.test(e))
    return { ok: !1, code: "invalid-scalar", message: "Enter a number to multiply or divide by." };
  const t = Number(e);
  return Number.isFinite(t) ? { ok: !0, value: t } : { ok: !1, code: "invalid-scalar", message: "Enter a finite number." };
}
function Oy(n, e, t, r) {
  if (e === "*" || e === "/")
    return { ok: !1, code: "unsupported-operator", message: "Dates accept only + or - calendar offsets." };
  const i = My(t);
  if (i.status === "empty") return { ok: !1, code: "unsupported-operand", message: "Enter a calendar offset like 1d, 2w or 1mo." };
  if (i.status === "invalid")
    return i.code === "date-time-unit" ? { ok: !1, code: "date-time-unit", message: i.message } : { ok: !1, code: "unsupported-operand", message: i.message };
  const o = i.value, s = e === "-" ? { months: -o.months, days: -o.days } : o, l = (r ?? vu)(n, s);
  return l.status === "valid" ? { ok: !0, value: l.value } : l.status === "invalid" ? { ok: !1, code: l.code, message: l.message } : { ok: !1, code: "unsupported-operand", message: "Enter a calendar offset." };
}
function Fy(n, e, t) {
  if (e === "*" || e === "/")
    return { ok: !1, code: "unsupported-operator", message: "Clocks cannot be multiplied or divided." };
  if (/\d\s*(?:mo|[dwy])/.test(t.trim().toLowerCase()))
    return { ok: !1, code: "unsupported-operand", message: "Clocks accept elapsed durations like 30m or 2h 5m." };
  const r = Gs(t);
  if (r.status === "empty") return { ok: !1, code: "unsupported-operand", message: "Enter an elapsed duration like 30m or 2h 5m." };
  if (r.status === "invalid") return { ok: !1, code: r.code, message: r.message };
  const i = e === "-" ? -r.value : r.value, o = Ay(n, i);
  return o ? { ok: !0, value: o.time, dayCarry: o.dayCarry } : { ok: !1, code: "invalid-clock", message: "Base clock is not a valid time." };
}
function By(n, e, t, r) {
  if (e === "+" || e === "-") {
    if (/\d\s*(?:mo|[dwy])/.test(t.trim().toLowerCase()))
      return { ok: !1, code: "unsupported-operand", message: "Durations accept elapsed durations (h/m), not calendar offsets." };
    const l = Gs(t);
    if (l.status === "empty") return { ok: !1, code: "unsupported-operand", message: "Enter an elapsed duration like 30m or 2h 5m." };
    if (l.status === "invalid") return { ok: !1, code: l.code, message: l.message };
    const c = e === "+" ? n + l.value : n - l.value;
    return c < 0 ? { ok: !1, code: "negative-duration", message: "Duration cannot be negative." } : { ok: !0, value: c === 0 ? 0 : c };
  }
  const i = zy(t);
  if (!i.ok) return i;
  if (e === "/" && i.value === 0)
    return { ok: !1, code: "zero-divisor", message: "Cannot divide by zero." };
  const o = e === "*" ? n * i.value : n / i.value;
  if (!Number.isFinite(o)) return { ok: !1, code: "invalid-scalar", message: "Result is not a finite duration." };
  const a = (r.round ?? Math.round)(o);
  return Number.isFinite(a) ? a < 0 ? { ok: !1, code: "negative-duration", message: "Duration cannot be negative." } : { ok: !0, value: a === 0 ? 0 : a } : { ok: !1, code: "invalid-scalar", message: "Result is not a finite duration." };
}
function Ky(n, e, t) {
  const r = Ly(t);
  if (r.status === "empty") return { status: "empty" };
  if (r.status === "incomplete" || r.status === "invalid") return r;
  const { operator: i, operand: o } = r;
  if (!n.supportedOperators.includes(i)) {
    const u = n.kind === "clock" ? "Clocks cannot be multiplied or divided." : n.kind === "date" ? "Dates accept only + or - calendar offsets." : "This adjustment is not supported.";
    return { status: "invalid", operator: i, code: "unsupported-operator", message: u };
  }
  const s = n.adjust(e, i, o);
  if (!s.ok)
    return { status: "invalid", operator: i, code: s.code, message: s.message };
  const a = n.format(e), l = n.format(s.value), c = Py(i);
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
function Mb(n = {}) {
  const e = n.shift ?? vu;
  return {
    kind: "date",
    supportedOperators: Us.date,
    parse: n.parse ?? ((t) => Ey(t, { ...n.order ? { order: n.order } : {} })),
    format: n.format ?? ((t) => t),
    adjust: n.adjust ?? ((t, r, i) => Oy(t, r, i, e)),
    ...n.anchor ? { anchor: n.anchor } : {}
  };
}
function Tb(n = {}) {
  const e = n.style ?? "24h";
  return {
    kind: "clock",
    supportedOperators: Us.clock,
    parse: n.parse ?? Ry,
    format: n.format ?? ((t) => Iy(t, e)),
    adjust: n.adjust ?? Fy,
    ...n.anchor ? { anchor: n.anchor } : {}
  };
}
function Rb(n = {}) {
  const e = n.style ?? "h-m", t = { ...n.round ? { round: n.round } : {} };
  return {
    kind: "duration",
    supportedOperators: Us.duration,
    parse: n.parse ?? Gs,
    format: n.format ?? ((r) => $y(r, { style: e })),
    adjust: n.adjust ?? ((r, i, o) => By(r, i, o, t)),
    ...n.anchor ? { anchor: n.anchor } : {}
  };
}
function Ib(n, e, t, r = {}) {
  const i = String(t ?? "").trim(), o = n.parse(i);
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
function Ab(n, e) {
  let t = 0;
  const r = e.map((i) => {
    const o = n.parse(String(i.raw ?? "").trim());
    return o.status === "valid" ? { key: i.key, value: o.value, blank: !1 } : o.status === "empty" ? { key: i.key, value: null, blank: !0 } : (t++, {
      key: i.key,
      value: null,
      blank: !1,
      error: { code: o.code, message: o.message }
    });
  });
  return { ok: t === 0, cells: r, errors: t };
}
function xu(n, e) {
  const t = String(e ?? "");
  if (n.length === 0)
    return {
      ok: !1,
      status: "empty",
      targets: [],
      updates: {}
    };
  if (new Set(n.map((h) => h.adapter.kind)).size > 1) {
    const h = {
      code: "incompatible-kind",
      message: "Select cells of one date/time kind before adjusting."
    };
    return {
      ok: !1,
      status: "invalid",
      error: h,
      targets: n.map((m) => ({ key: m.key, base: m.value, error: h })),
      updates: {}
    };
  }
  const i = [], o = {};
  let s, a, l, c = !1, u = !1, d = !1;
  for (const h of n) {
    const m = Ky(h.adapter, h.value, t);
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
function $b(n, e, t) {
  const r = e.map((i) => ({
    key: i.key,
    value: i.value,
    adapter: n
  }));
  return xu(r, t);
}
function Db(n, e) {
  return xu(n, e);
}
function ar(n) {
  return String(n ?? "").trim().replace(/^=/, "").trim();
}
function Lb(n) {
  const e = String(n ?? "");
  return {
    triggered: e.trim().startsWith("="),
    expression: ar(e),
    raw: e
  };
}
function jr(n, e) {
  return Number.isFinite(n) ? Math.max(0, Math.min(Math.trunc(n), e)) : e;
}
function wu(n, e) {
  const t = String(n ?? ""), r = jr(e, t.length), i = t.slice(0, r), o = /[A-Za-z_][A-Za-z0-9_]*$/.exec(i), s = o ? o[0] : "";
  return { start: i.length - s.length, end: r, text: s };
}
function Hy(n, e, t, r) {
  const i = String(n ?? ""), o = jr(e, i.length);
  let s, a;
  return r ? (s = jr(r.start, i.length), a = Math.max(s, jr(r.end, i.length))) : (s = wu(i, o).start, a = o), { next: i.slice(0, s) + t + i.slice(a), caret: s + t.length };
}
function _y(n, e, t = {}) {
  const r = String(n ?? "");
  if (!r) return [];
  const i = t.valid !== !1, o = [];
  if (i && e) {
    const l = r.length, c = e.map((d) => ({
      decoration: d,
      start: jr(d.start, l),
      end: jr(d.end, l)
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
function hs(n) {
  return n.category ?? n.kind;
}
function ku(n, e) {
  const t = String(e ?? "").split(/[\s,]+/).map((r) => r.trim().toLowerCase()).filter(Boolean);
  return t.length === 0 ? [...n] : n.filter((r) => {
    const i = [
      r.key,
      r.label,
      r.kind,
      r.category ?? "",
      r.detail ?? "",
      r.example ?? "",
      r.keywords ?? "",
      r.insert ?? ""
    ].join(`
`).toLowerCase();
    return t.every((o) => i.includes(o));
  });
}
function Su(n, e = {}) {
  const t = /* @__PURE__ */ new Map();
  for (const i of n) {
    const o = hs(i), s = t.get(o);
    s ? s.push(i) : t.set(o, [i]);
  }
  const r = [];
  for (const i of e.order ?? [])
    t.has(i) && r.push(i);
  for (const i of t.keys())
    r.includes(i) || r.push(i);
  return r.map((i) => {
    var o;
    return {
      key: i,
      label: ((o = e.labels) == null ? void 0 : o[i]) ?? i,
      entries: t.get(i) ?? []
    };
  });
}
function Pb(n, e = {}) {
  return (t) => {
    if (e.enabled && !e.enabled(t)) return null;
    const r = (e.query ? e.query(t) : t.fragment.text).trim();
    if (!r && !e.openOnEmpty) return null;
    const i = r ? ku(n, r) : [...n];
    if (i.length === 0) return null;
    const o = Su(i, {
      ...e.groupOrder ? { order: e.groupOrder } : {},
      ...e.groupLabels ? { labels: e.groupLabels } : {}
    }), l = new Set(n.map(hs)).size > 1 && o.length > 0, c = o.map((d) => ({ key: d.key, label: d.label }));
    return {
      items: i.map((d) => ({
        id: d.key,
        label: d.label,
        ...d.detail ? { detail: d.detail } : {},
        ...l ? { group: hs(d) } : {},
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
function jy(n) {
  return {
    id: n.id,
    label: n.label,
    ...n.detail ? { detail: n.detail } : {},
    ...n.group ? { group: n.group } : {},
    ...n.disabled ? { disabled: !0 } : {},
    ...n.keywords ? { keywords: n.keywords } : {}
  };
}
function zb({
  ref: n,
  value: e,
  onCommit: t,
  onDraftChange: r,
  onCancel: i,
  onEntryTrigger: o,
  onOpenBrowser: s,
  browserOpen: a,
  suggestions: l,
  onSuggestionApplied: c,
  preview: u,
  decorate: d,
  showPreview: f = !0,
  blockCommitOnError: h = !0,
  commitOnTab: m = !1,
  containEscape: g = !1,
  readOnly: v = !1,
  ariaLabel: y,
  placeholder: x,
  autoFocus: S = !1,
  className: k = "",
  inputClassName: E = "",
  panelWidth: C = "min(440px, calc(100vw - 16px))",
  testId: F
}) {
  const M = ar(e), [w, A] = ne(M), [D, $] = ne(M.length), [q, _] = ne(!1), [oe, le] = ne(!1), [ce, P] = ne(null), H = N(null), V = N(null), ye = N(null), T = N(!1), ue = N(a === !0), Se = N(!1), me = N(a === !0), Re = N(M.length), qe = N("stay"), Ae = N(null), ke = N(w);
  ke.current = w;
  const B = N(D);
  B.current = D;
  const he = Wr(), X = Ei();
  se(() => {
    if (!q && !a) {
      const j = ar(e);
      A(j), $(j.length);
    }
  }, [e, q]), se(() => {
    if (v) {
      _(!1);
      const j = ar(e);
      A(j), $(j.length);
    }
  }, [v]), se(() => {
    if (S && !v) {
      const j = H.current;
      if (!j) return;
      j.focus(), j.setSelectionRange(w.length, w.length);
    }
  }, []), se(() => {
    const j = a === !0;
    ue.current = j, me.current && !j && Se.current && (Se.current = !1, requestAnimationFrame(() => {
      const Ee = H.current;
      if (!Ee || !Ee.isConnected) return;
      Ee.focus();
      const _e = Math.min(Re.current, Ee.value.length);
      Ee.setSelectionRange(_e, _e), $(_e);
    })), me.current = j;
  }, [a]);
  const ve = () => {
    const j = H.current;
    j && $(j.selectionStart ?? j.value.length);
  }, xe = Q(() => {
    const j = ar(e);
    A(j), $(j.length), Ae.current = null, P(null), r == null || r(j), requestAnimationFrame(() => {
      const Ee = H.current;
      !Ee || Ee.ownerDocument.activeElement !== Ee || Ee.setSelectionRange(j.length, j.length);
    });
  }, [r, e]), De = Q((j = "stay") => {
    if (T.current) return;
    const Ee = ar(ke.current), _e = Ee !== e;
    Ae.current = ke.current, _e && (A(Ee), r == null || r(Ee)), t(Ee, { changed: _e, movement: j });
  }, [t, r, e]), Me = Q(() => {
    v || !s || (Re.current = D, ue.current = !0, Se.current = !0, s());
  }, [D, s, v]), dt = Q((j, Ee) => {
    if (v) return ke.current;
    const _e = ke.current, Pe = H.current, Ct = Pe && Pe.ownerDocument.activeElement === Pe ? Pe.selectionStart ?? B.current : B.current, ze = Hy(_e, Ct, j, Ee ?? null);
    return ke.current = ze.next, B.current = ze.caret, Re.current = ze.caret, A(ze.next), $(ze.caret), P(null), Ae.current = null, r == null || r(ze.next), requestAnimationFrame(() => {
      const et = H.current;
      if (!et) return;
      et.focus();
      const nn = Math.min(ze.caret, et.value.length);
      et.setSelectionRange(nn, nn);
    }), ze.next;
  }, [r, v]);
  ps(n, () => ({
    insert(j, Ee) {
      dt(j, Ee ?? null);
    },
    focus() {
      requestAnimationFrame(() => {
        const j = H.current;
        if (!j || !j.isConnected) return;
        j.focus();
        const Ee = Math.min(B.current, j.value.length);
        j.setSelectionRange(Ee, Ee);
      });
    },
    getDraft: () => ke.current,
    getCaret: () => B.current
  }), [dt]);
  const rt = (j) => {
    if (v) return;
    const Ee = dt(j.insert, j.replaceRange ?? null);
    c == null || c(j, Ee);
  }, be = wu(w, D), z = !v && q && !a && !ue.current && !oe && ce !== w && l ? l({ draft: w, caret: D, fragment: be, empty: w.length === 0 }) : null, te = Ye(
    () => ((z == null ? void 0 : z.items) ?? []).map(jy),
    [z]
  ), ge = Ye(
    () => ((z == null ? void 0 : z.groups) ?? []).map((j) => ({ key: j.key, label: j.label })),
    [z]
  ), ie = !!z && te.length > 0, ee = (z == null ? void 0 : z.query) ?? "", Te = `${ee}:${te.map((j) => j.id).join("|")}`, $e = !v && (q || a) && u ? u(w) : null, Ze = $e == null ? void 0 : $e.error, Ve = Ye(() => !d || v || Ze || !w ? [] : _y(w, d(w), { valid: !0 }), [d, w, Ze, v]), W = Ve.some((j) => j.kind === "reference"), fe = (j) => {
    if (v) return;
    const Ee = j.target.value;
    let _e = j.target.selectionStart ?? Ee.length;
    if (P(null), Ae.current = null, Ee.startsWith("=")) {
      const Pe = Ee.slice(1), Ct = Math.max(0, Math.min(Pe.length, _e - 1));
      A(Pe), $(Ct), r == null || r(Pe), o == null || o(), requestAnimationFrame(() => {
        const ze = H.current;
        if (!ze) return;
        const et = Math.min(Ct, ze.value.length);
        ze.setSelectionRange(et, et);
      });
      return;
    }
    _e = Math.max(0, Math.min(Ee.length, _e)), A(Ee), $(_e), r == null || r(Ee);
  }, Ue = (j) => {
    var Ee, _e, Pe;
    if (v) {
      j.key === "Escape" && g && j.stopPropagation();
      return;
    }
    if (!(sn(j.nativeEvent) || oe)) {
      if (j.key === "F1" && s) {
        j.preventDefault(), j.stopPropagation(), Me();
        return;
      }
      if (ie) {
        if (j.key === "ArrowDown" || j.key === "ArrowUp") {
          j.preventDefault(), j.stopPropagation(), (Ee = ye.current) == null || Ee.moveHighlight(j.key === "ArrowDown" ? 1 : -1);
          return;
        }
        if ((j.key === "Enter" || j.key === "Tab") && !j.shiftKey && (_e = ye.current) != null && _e.activateHighlighted()) {
          j.preventDefault(), j.stopPropagation();
          return;
        }
        if (j.key === "Escape") {
          j.preventDefault(), j.stopPropagation(), P(w);
          return;
        }
      }
      if (j.key === "Enter") {
        if (j.preventDefault(), j.stopPropagation(), Ze && h) return;
        De("stay");
        return;
      }
      if (j.key === "Tab") {
        const Ct = j.shiftKey ? "shift-tab" : "tab";
        if (Ze && h) {
          j.preventDefault();
          return;
        }
        m ? (j.preventDefault(), j.stopPropagation(), De(Ct)) : qe.current = Ct;
        return;
      }
      j.key === "Escape" && (j.preventDefault(), g && j.stopPropagation(), T.current = !0, Ae.current = null, xe(), i == null || i(), (Pe = H.current) == null || Pe.blur());
    }
  }, Be = () => {
    if (ue.current || a === !0) return;
    if (_(!1), P(null), v) {
      xe();
      return;
    }
    if (T.current) {
      T.current = !1;
      const Pe = ar(e);
      A(Pe), $(Pe.length);
      return;
    }
    if (Ae.current === ke.current) return;
    const Ee = qe.current;
    qe.current = "stay";
    const _e = u ? u(ke.current) : null;
    _e != null && _e.error && h || De(Ee);
  }, Le = {
    ...W ? { color: "transparent", caretColor: "var(--ui-input-text)" } : {},
    ...s ? { paddingRight: `${X.box + 8}px` } : {}
  }, Xt = !!($e != null && $e.error) && $e.error === $e.result, Kt = !!$e && (f || !!$e.error);
  return /* @__PURE__ */ I(
    "div",
    {
      "data-formula-input-root": !0,
      ...F ? { "data-testid": F } : {},
      className: `relative inline-flex flex-col gap-1 ${k}`,
      onMouseDown: (j) => {
        j.target !== H.current && j.preventDefault();
      },
      children: [
        /* @__PURE__ */ I("div", { ref: V, className: "relative inline-flex w-full items-center", children: [
          W && /* @__PURE__ */ p(
            "div",
            {
              "aria-hidden": "true",
              "data-formula-decorations": !0,
              className: `${Zn("md")} pointer-events-none absolute inset-0 select-none whitespace-pre overflow-hidden border-transparent bg-transparent`,
              style: { paddingRight: s ? `${X.box + 8}px` : void 0 },
              children: Ve.map((j) => j.kind === "reference" && j.decoration ? /* @__PURE__ */ p(
                "span",
                {
                  "data-formula-reference": j.decoration.id ?? "",
                  className: j.decoration.className,
                  title: j.decoration.title,
                  style: {
                    ...j.decoration.color ? { color: j.decoration.color } : {},
                    ...j.decoration.backgroundColor ? { backgroundColor: j.decoration.backgroundColor } : {},
                    borderRadius: 2,
                    boxDecorationBreak: "clone",
                    WebkitBoxDecorationBreak: "clone"
                  },
                  children: j.text
                },
                `${j.start}:${j.end}`
              ) : /* @__PURE__ */ p("span", { children: j.text }, `${j.start}:${j.end}`))
            }
          ),
          /* @__PURE__ */ p(
            "input",
            {
              ref: H,
              type: "text",
              role: "combobox",
              "aria-label": y,
              "aria-expanded": ie,
              "aria-autocomplete": "list",
              "aria-invalid": Ze ? !0 : void 0,
              "aria-describedby": Ze ? he : void 0,
              value: w,
              readOnly: v,
              placeholder: x,
              spellCheck: !1,
              autoComplete: "off",
              className: `${Zn("md")} relative w-full ${E}`,
              style: Le,
              onChange: fe,
              onKeyDown: Ue,
              onKeyUp: ve,
              onClick: ve,
              onSelect: ve,
              onCompositionStart: () => {
                le(!0), P(null);
              },
              onCompositionEnd: () => {
                le(!1), ve();
              },
              onFocus: () => {
                v || (_(!0), P(null), Ae.current = null, T.current = !1, a !== !0 && (ue.current = !1), ve());
              },
              onBlur: Be
            }
          ),
          s && /* @__PURE__ */ p(
            "button",
            {
              type: "button",
              disabled: v,
              "aria-label": "Formula browser",
              title: "Formula browser (F1)",
              "aria-keyshortcuts": "F1",
              "data-formula-book": !0,
              onMouseDown: (j) => {
                v || (j.preventDefault(), j.stopPropagation());
              },
              onClick: (j) => {
                v || (j.preventDefault(), j.stopPropagation(), Me());
              },
              className: "absolute right-1.5 z-10 inline-flex items-center justify-center rounded text-[color:var(--ui-text-faint)] hover:text-[color:var(--ui-text-strong)] hover:bg-[var(--ui-item-hover-bg)] disabled:opacity-40 disabled:pointer-events-none",
              style: { width: X.box, height: X.box },
              children: /* @__PURE__ */ p(Yu, { size: X.icon, strokeWidth: 2, "aria-hidden": "true" })
            }
          )
        ] }),
        Kt && $e && /* @__PURE__ */ I(
          "div",
          {
            "data-formula-preview": !0,
            "data-formula-error": Ze ? "true" : "false",
            className: "flex flex-wrap items-baseline gap-x-2 gap-y-0.5 px-0.5 text-xs leading-snug",
            children: [
              $e.equation && /* @__PURE__ */ I("span", { className: "tabular-nums text-[color:var(--ui-text-muted)]", "data-formula-equation": !0, children: [
                $e.equation.left,
                " ",
                $e.equation.right,
                " → ",
                $e.equation.result
              ] }),
              /* @__PURE__ */ p(
                "span",
                {
                  "data-formula-result": !0,
                  ...Xt ? { id: he, role: "alert" } : {},
                  className: Ze ? "font-semibold text-red-600 dark:text-red-400" : "font-semibold text-[color:var(--ui-text-strong)]",
                  children: $e.result
                }
              ),
              $e.error && !Xt && /* @__PURE__ */ p("span", { id: he, role: "alert", className: "text-red-600 dark:text-red-400", children: $e.error }),
              $e.detail && /* @__PURE__ */ p("span", { "data-formula-detail": !0, className: "break-words text-[color:var(--ui-text-muted)]", children: $e.detail })
            ]
          }
        ),
        ie && z && /* @__PURE__ */ p(
          su,
          {
            ref: ye,
            mode: "inline",
            hideTrigger: !0,
            open: !0,
            anchorRef: V,
            placeholder: "Formula suggestions",
            items: te,
            groups: ge,
            browseAll: z.browseAll ?? ge.length === 0,
            browseExpanded: z.browseExpanded ?? (ge.length > 0 && !z.query),
            expandableGroups: z.expandableGroups ?? !1,
            groupExpandMode: "single",
            highlightOnOpen: z.highlightOnOpen ?? ee.trim().length > 0,
            query: ee,
            panelWidth: C,
            maxMenuHeight: 280,
            onOpenChange: (j) => {
              j || P(w);
            },
            onSelect: (j) => {
              const Ee = z.items.find((_e) => _e.id === j.id);
              Ee && rt(Ee);
            }
          },
          Te
        )
      ]
    }
  );
}
function Ob({
  open: n,
  onClose: e,
  entries: t,
  onInsert: r,
  closeOnInsert: i = !0,
  title: o = "Formula browser",
  searchPlaceholder: s = "Search functions, references and values…",
  emptyLabel: a = "No matching entries",
  categoryLabels: l,
  categoryOrder: c,
  width: u = "max-w-2xl"
}) {
  const [d, f] = ne(""), h = Ye(() => ku(t, d), [t, d]), m = Ye(
    () => Su(h, {
      ...l ? { labels: l } : {},
      ...c ? { order: c } : {}
    }),
    [l, c, h]
  );
  if (!n) return null;
  const g = (v) => {
    v.disabled || (r(v), i && e());
  };
  return /* @__PURE__ */ p(
    Ls,
    {
      open: !0,
      onClose: e,
      title: o,
      width: u,
      footer: /* @__PURE__ */ p(Kl, { children: /* @__PURE__ */ p(zr, { variant: "ghost", onClick: e, children: "Close" }) }),
      children: /* @__PURE__ */ I("div", { className: "flex flex-col gap-3 p-4", "data-formula-browser": !0, children: [
        /* @__PURE__ */ p(
          "input",
          {
            type: "text",
            value: d,
            onChange: (v) => f(v.target.value),
            placeholder: s,
            "aria-label": "Search formula browser",
            spellCheck: !1,
            autoFocus: !0,
            className: `w-full ${Zn("md")}`,
            "data-formula-browser-search": !0
          }
        ),
        m.length === 0 ? /* @__PURE__ */ p("p", { className: "py-6 text-center text-xs text-[color:var(--ui-text-muted)]", role: "status", children: a }) : /* @__PURE__ */ p("div", { className: "flex max-h-[55vh] flex-col gap-4 overflow-y-auto pr-1", "data-formula-browser-results": !0, children: m.map((v) => /* @__PURE__ */ I("section", { "data-formula-browser-group": v.key, className: "flex flex-col gap-1", children: [
          /* @__PURE__ */ p("h3", { className: "px-1 text-[11px] font-semibold uppercase tracking-wide text-[color:var(--ui-text-muted)]", children: v.label }),
          /* @__PURE__ */ p("ul", { role: "list", className: "flex flex-col gap-0.5", children: v.entries.map((y) => /* @__PURE__ */ p("li", { children: /* @__PURE__ */ p(
            "button",
            {
              type: "button",
              disabled: y.disabled,
              "data-formula-browser-entry": y.key,
              onClick: () => g(y),
              className: "flex w-full items-start gap-3 rounded-[var(--ui-radius-btn)] px-2 py-1.5 text-left transition-colors hover:bg-[var(--ui-item-hover-bg)] disabled:opacity-40 disabled:pointer-events-none",
              children: /* @__PURE__ */ I("span", { className: "min-w-0 flex-1", children: [
                /* @__PURE__ */ p("span", { className: "block truncate text-xs font-semibold text-[color:var(--ui-text-strong)]", children: y.label }),
                y.detail && /* @__PURE__ */ p("span", { className: "block text-xs text-[color:var(--ui-text-muted)]", children: y.detail }),
                y.example && /* @__PURE__ */ p("code", { className: "mt-0.5 block break-words text-[11px] text-[color:var(--ui-text-faint)]", children: y.example })
              ] })
            }
          ) }, y.key)) })
        ] }, v.key)) })
      ] })
    }
  );
}
export {
  an as ALL_COLUMNS_PRESET_ID,
  Xr as ALL_COLUMNS_PRESET_NAME,
  Pt as Button,
  Yv as CardSection,
  ks as CheckMark,
  Tl as Checkbox,
  Rv as Checklist,
  Kv as ChromeHeader,
  Bv as ContentRow,
  vv as ContextMenu,
  xv as ContextMenuDivider,
  bv as ContextMenuItem,
  wv as ContextMenuSub,
  Us as DATE_TIME_SUPPORTED_OPERATORS,
  ly as DEFAULT_STAT_EXCLUDED_ROLES,
  nu as DRAG_ACTIVATION_DISTANCE,
  Bd as DROPDOWN_MAX_HEIGHT,
  Tv as DatePicker,
  Sv as DialogProvider,
  wg as DragGrip,
  Pr as DropdownItem,
  Ii as DropdownMenu,
  Fl as DropdownSubmenu,
  Ns as DropdownThemeContext,
  hg as FONTS,
  Av as FloatingChrome,
  Mv as FloatingToggle,
  mg as FontMenu,
  qv as FormatToolbar,
  Ob as FormulaBrowserDialog,
  zb as FormulaInput,
  Hg as GLIDE_COLUMN_STORE_PREFIX,
  Vs as GLIDE_COLUMN_STORE_VERSION,
  Nb as GhostValueText,
  iy as GlideColumnManagerDialog,
  mb as GlideViewMenu,
  nt as IS_COARSE,
  Rd as IS_TOUCH_CAPABLE,
  kf as ItemManagerDropdown,
  Nv as LongPressMenuProvider,
  Qn as MORPH_EASE,
  Jt as MORPH_MS,
  ys as MORPH_OPACITY_MS,
  Ri as MenuHighlightContext,
  Pl as MenuSearchContext,
  Ls as Modal,
  Kl as ModalFooter,
  zr as ModalFooterButton,
  Uv as MorphActionField,
  Eg as MorphSearchField,
  Ml as NO_SELECTION_IDS,
  Vv as NumberInput,
  Gv as PickerField,
  lv as PopoutWindowContext,
  Wv as RICH_TEXT_STATE_IDLE,
  Iv as RadioList,
  fg as RichTextEditor,
  vg as SCRUB_PX_PER_STEP,
  su as SearchMenu,
  Fv as SectionHeader,
  Ov as Seg,
  lo as SelectionCheck,
  El as SelectionContext,
  Il as SelectionFooter,
  kb as SelectionStatsBar,
  Hv as StructureControls,
  Rs as SubmenuContext,
  yv as TAB_PILL,
  Jf as TB_BTN,
  Hi as TB_BTN_ICON,
  Xf as TB_DANGER,
  ql as TB_DIVIDER,
  Qf as TB_INPUT,
  zv as TB_NUM,
  eh as TB_PICKER,
  $v as TB_ROW_LABEL,
  Zf as TB_SEG,
  Dv as TB_TOGGLE,
  Pv as TB_TOGGLE_OFF,
  Lv as TB_TOGGLE_ON,
  Rl as TabFace,
  mv as ThemeProvider,
  gv as ThemeScope,
  ig as Token,
  rg as TokenChipView,
  _i as ToolButton,
  lr as Tooltip,
  vs as ZOOM_FROM,
  sb as activeGlideColumnPresetId,
  Ay as addClockMinutes,
  vu as applyCalendarOffset,
  ob as applyGlideColumnPreset,
  du as buildEditCommitBatch,
  $g as buildSearchMenuRows,
  Ug as builtInAllColumnsPreset,
  Wd as buttonCloudOf,
  Mg as canEditRecordItem,
  Ws as clampNumber,
  bu as clockMinutes,
  Dd as cloneOverlayClose,
  J as coarsePx,
  gb as commitEditOperation,
  Rg as composeEditedMultiText,
  fy as computeSelectionStats,
  by as computeSelectionStatsChunked,
  Qd as countHidden,
  hy as countReducer,
  Pb as createCatalogSuggestionProvider,
  Tb as createClockAdapter,
  Mb as createDateAdapter,
  Rb as createDurationAdapter,
  yb as createEditSession,
  qa as defaultGlideColumnLayout,
  xb as defaultSelectionStatReducers,
  xy as defaultSelectionStatView,
  ib as deleteGlideColumnPreset,
  Si as editCellKey,
  lb as emptyGlideColumnStore,
  jv as escapeHtml,
  Iy as formatClockTime,
  Py as formatDateTimeOperator,
  Eb as formatDateValue,
  $y as formatDurationValue,
  Wa as formatPickerValues,
  hs as formulaCatalogCategory,
  Su as formulaCatalogGroups,
  _y as formulaDecorationSegments,
  wu as formulaFragmentAt,
  zd as frameFromParts,
  ll as getCoarseScale,
  Ti as getDropdownClasses,
  hv as getHardwareKeyboard,
  fv as getLastPointerType,
  Sy as ghostCanReset,
  Cb as ghostOriginLabel,
  ky as ghostPresentation,
  Cy as ghostResetLabel,
  wy as ghostValue,
  Sb as ghostValueFromLayer,
  Gg as glideColumnPresetList,
  qg as glideColumnReorderTargetIndex,
  db as glideColumnStoreKey,
  Zr as glideColumnZoneKeys,
  ki as glideColumnZoneOfKey,
  Wg as glideColumnZones,
  Qg as glidePresetNameError,
  Zg as glidePresetWidths,
  ab as groupGlideColumns,
  la as groupSelectionState,
  Fg as hasPickerMatch,
  Zn as inputCls,
  Hy as insertFormulaText,
  kg as isDragActivated,
  hb as isGlideCellSelectable,
  sn as isImeConfirm,
  Df as isInteractiveElement,
  cv as isPhoneViewport,
  Xo as isTouchLike,
  fu as iterateSelectionCells,
  us as lastPickerSegment,
  Ag as matchSearchItem,
  yy as maxReducer,
  my as meanReducer,
  vb as medianReducer,
  kl as menuAttributesOf,
  No as menuThemeOf,
  gy as minReducer,
  Zv as moveGlideColumn,
  Ha as nearestDragTarget,
  fl as nearestOverlayOrigin,
  Vg as nextGlideColumnMove,
  cu as normalizeEditOperation,
  Ys as normalizeGlideColumnSpecs,
  eu as normalizeSpaces,
  ml as observeFrame,
  ln as orderByCatalogue,
  Br as overlayMorphEnabled,
  My as parseCalendarOffset,
  Ry as parseClockInput,
  Ey as parseDateInput,
  Gs as parseDurationInput,
  cb as parseGlideColumnStore,
  Ig as parseSearchTags,
  Ly as parseTypedMathInput,
  zg as pickerCommittedKeys,
  Xn as pickerItemKey,
  au as pickerItemLabel,
  Lg as pickerSegments,
  Ib as planDateTimeEntry,
  $b as planDateTimeMath,
  Db as planDateTimeMathAcrossTargets,
  Ab as planDateTimePaste,
  sy as planEditOperation,
  $d as playOverlayClose,
  Ad as playOverlayOpen,
  Fa as preprocessTokenHtml,
  Jg as presetListFor,
  Ky as previewTypedMath,
  vy as rangeReducer,
  pr as readFrame,
  fb as remapGlideSpan,
  rb as renameGlideColumnPreset,
  Yg as reorderGlideColumn,
  tb as resetGlideColumnOrder,
  kn as resolveGlideColumns,
  cr as resolvePickerSegment,
  ja as resolvePickerText,
  Tg as resolveRecordEdit,
  Qv as revealGlideColumns,
  Kn as revealRowInScroller,
  Pd as safeAreaInsets,
  Yn as sameSelection,
  eg as sanitizeRichText,
  nb as saveGlideColumnPreset,
  bg as scrubbedValue,
  ku as searchFormulaCatalog,
  ty as searchGlideColumns,
  ou as searchMenuContent,
  jd as segModeOf,
  uy as selectionStatsRanges,
  ub as serializeGlideColumnStore,
  uv as setCoarseScale,
  eb as setGlideColumnFrozen,
  aa as setSelected,
  jg as showAllGlideColumns,
  Jv as snapshotGlideColumnLayout,
  Lb as splitFormulaEntry,
  yg as steppedValue,
  ar as stripFormulaEntryPrefix,
  _v as stripRichText,
  tg as stripTokenWrappers,
  py as sumReducer,
  Xv as toggleGlideColumn,
  Xd as toggleSelected,
  bb as uniqueCountReducer,
  Bg as unknownPickerValues,
  dv as useCoarse,
  Co as useCoarseItemTap,
  bt as useCoarseScale,
  Jn as useCoarseSize,
  wo as useCurrentDocument,
  Ni as useCurrentWindow,
  kv as useDialog,
  gl as useDropdownPosition,
  Es as useDropdownTheme,
  wb as useGlideSelectionStats,
  pv as useHardwareKeyboard,
  Hl as useInputSize,
  Ts as useItemSize,
  en as useKitTheme,
  Id as useLastPointerType,
  Cv as useLongPressOptOut,
  Is as useMenuHighlight,
  vf as useMenuSearch,
  So as useOverlayMorph,
  gs as usePopoutWindow,
  ei as usePortalTarget,
  Sl as useRevealRowOnOpen,
  Nl as useSelection,
  Zd as useSelectionContext,
  Gf as useSlidingPill,
  Ev as useTouchMode,
  Cg as useVerticalDragReorder,
  Sg as verticalDragTransforms,
  Ld as visualViewportBox,
  pb as withGlideCellSelectable
};
