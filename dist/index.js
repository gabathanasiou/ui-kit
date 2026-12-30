"use client";
var Qu = Object.defineProperty;
var Zu = (t, e, n) => e in t ? Qu(t, e, { enumerable: !0, configurable: !0, writable: !0, value: n }) : t[e] = n;
var eo = (t, e, n) => Zu(t, typeof e != "symbol" ? e + "" : e, n);
import { jsx as p, jsxs as R, Fragment as At } from "react/jsx-runtime";
import Tt, { useContext as Hn, createContext as _n, useState as se, useEffect as ce, useRef as N, useCallback as ee, useLayoutEffect as at, useMemo as je, useId as Nr, useImperativeHandle as $s } from "react";
import * as kt from "@radix-ui/react-dropdown-menu";
import { Minus as ed, Check as fr, Search as Si, X as Ir, Pencil as td, CopyPlus as Nl, Trash2 as ds, RotateCcw as Zr, Plus as Fo, ChevronRight as Ci, ChevronLeft as Ml, ArrowUp as nd, ArrowDown as rd, ChevronDown as In, Underline as id, Strikethrough as od, RemoveFormatting as sd, Link as ad, ChevronUp as ld, GripVertical as cd, Info as ud, Anchor as dd, Eye as yo, Lock as fd, PinOff as hd, Pin as pd, Columns3 as El, Copy as Tl, BookOpen as md, CornerDownLeft as Ca } from "lucide-react";
import { computePosition as gd, offset as Al, flip as Rl, shift as Il, size as yd, useFloating as vd, autoUpdate as bd } from "@floating-ui/react-dom";
import * as gr from "@radix-ui/react-dialog";
import { createPortal as Pi, flushSync as xd } from "react-dom";
import { mergeAttributes as wd, ReactNodeViewRenderer as kd, NodeViewWrapper as Sd, useEditor as Cd, EditorContent as Nd } from "@tiptap/react";
import { PluginKey as Dn, Plugin as jn, Selection as Vr, TextSelection as an, NodeSelection as pn, AllSelection as Md } from "@tiptap/pm/state";
import { DecorationSet as gi, Decoration as $l } from "@tiptap/pm/view";
import Ed from "@tiptap/starter-kit";
import Td from "@tiptap/extension-placeholder";
import { TextStyle as Ad, FontFamily as Rd, FontSize as Id } from "@tiptap/extension-text-style";
import $d from "@tiptap/extension-color";
import Dd from "@tiptap/extension-link";
import Ld from "@tiptap/extension-underline";
import Pd from "@tiptap/suggestion";
import { Mention as zd } from "@tiptap/extension-mention";
import { createRoot as Od } from "react-dom/client";
const Fd = "[data-modal-stack]", Bd = 'a[href], button, input, select, textarea, [tabindex], [contenteditable="true"], [role="button"], [role="link"], [role="menuitem"], [role="option"], [role="checkbox"], [role="radio"], [role="switch"], [role="tab"]', fs = 'a[href], button:not(:disabled), input:not(:disabled), select:not(:disabled), textarea:not(:disabled), [tabindex]:not([tabindex="-1"]), [contenteditable="true"]', Kd = 2, Hd = 4, ko = /* @__PURE__ */ new WeakMap();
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
function mr(t, e) {
  if (!Gn(t)) return !1;
  try {
    t.focus();
  } catch {
    return !1;
  }
  return e.activeElement === t;
}
function Ni(t) {
  if (!wn(t) || !t.isConnected) return { next: [], prev: [] };
  const e = t.ownerDocument, n = Array.from(e.querySelectorAll(fs)).filter((o) => wn(o) && o !== t && !t.contains(o) && Gn(o)), r = [], i = [];
  for (const o of n) {
    const s = t.compareDocumentPosition(o);
    s & Hd ? r.push(o) : s & Kd && i.unshift(o);
  }
  return { next: r, prev: i };
}
function _d(t) {
  let e = null;
  if (So(t))
    e = t;
  else if (t && typeof t == "object") {
    const r = t.parentElement;
    So(r) && (e = r);
  }
  if (!e) return null;
  const n = e.closest(Bd);
  return wn(n) ? n : wn(e) ? e : null;
}
function jd(t) {
  return ko.get(t);
}
function Wd() {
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
  let e = t ? jd(t) : void 0;
  if (e || (e = Wd(), t && ko.set(t, e)), !t || typeof t.addEventListener != "function" || e.installed) return e;
  e.installed = !0;
  const n = (a) => ({
    el: a,
    seq: ++e.seq,
    ...Ni(a)
  }), r = (a) => {
    e.lastRestore = null;
    const l = _d(a.target);
    e.pointer = l ? n(l) : null;
  }, i = (a) => {
    const l = a.target;
    wn(l) && l !== t.body && (e.lastRestore = null, e.focused = n(l));
  }, o = () => qd(t);
  t.addEventListener("pointerdown", r, !0), t.addEventListener("click", r, !0), t.addEventListener("focusin", i, !0);
  const s = t.defaultView;
  return s == null || s.addEventListener("pagehide", o), s == null || s.addEventListener("beforeunload", o), e.cleanup = () => {
    t.removeEventListener("pointerdown", r, !0), t.removeEventListener("click", r, !0), t.removeEventListener("focusin", i, !0), s == null || s.removeEventListener("pagehide", o), s == null || s.removeEventListener("beforeunload", o);
  }, e;
}
function qd(t) {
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
typeof document < "u" && zi(document);
function Vd(t, e) {
  var d, f;
  const n = zi(t), r = (h) => wn(h) && wn(e) && e.contains(h), i = wn(t.activeElement) && !r(t.activeElement) ? t.activeElement : null, o = i && Gn(i) ? i : null, s = i ? ((d = n.focused) == null ? void 0 : d.el) === i ? n.focused.seq : ((f = n.pointer) == null ? void 0 : f.el) === i ? n.pointer.seq : 0 : 0, a = [n.pointer, n.focused].filter((h) => !!h && !r(h.el)).sort((h, m) => m.seq - h.seq)[0];
  let l = null, c = [], u = [];
  return a && a.seq > s ? Gn(a.el) ? (l = a.el, { next: c, prev: u } = Ni(l)) : (c = a.next, u = a.prev) : o ? (l = o, { next: c, prev: u } = Ni(l)) : a && (c = a.next, u = a.prev), { doc: t, opener: l, next: c, prev: u, openSeq: ++n.openSeq };
}
function Yd(t, e) {
  const n = t.doc, r = zi(n), i = wn(n.activeElement) ? n.activeElement : null, o = !!i && So(e) && e.contains(i), s = i && !o && Gn(i) ? i : null;
  if (s) {
    const f = r.lastRestore;
    if (!(!!f && f.el === s && t.openSeq < f.openSeq)) return "kept";
  }
  const a = (f) => (r.lastRestore = { el: f, openSeq: t.openSeq }, "restored");
  if (mr(t.opener, n)) return a(t.opener);
  for (const f of t.next)
    if (mr(f, n)) return a(f);
  for (const f of t.prev)
    if (mr(f, n)) return a(f);
  const l = Array.from(n.querySelectorAll(Fd)).filter((f) => wn(f) && f.getAttribute("data-state") === "open" && !!f.ownerDocument && f.ownerDocument === n), c = l[l.length - 1] ?? null;
  if (c) {
    const f = Array.from(c.querySelectorAll(fs)).find(Gn) ?? null;
    if (mr(f, n)) return a(f);
    if (Gn(c) && mr(c, n)) return a(c);
  }
  const u = n.querySelector('main, [role="main"]');
  if (wn(u) && Gn(u)) {
    if (mr(u, n)) return a(u);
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
  const d = Array.from(n.querySelectorAll(fs)).find(Gn) ?? null;
  return mr(d, n) ? a(d) : "none";
}
const Ds = _n(null), Ud = Ds.Provider;
function Gd({ value: t, children: e }) {
  return t != null && t.document && zi(t.document), /* @__PURE__ */ p(Ud, { value: t, children: e });
}
const Yv = Object.assign(Ds, {
  Provider: Gd
});
function Ls() {
  const t = Hn(Ds);
  return t != null && t.document && zi(t.document), t;
}
function $r() {
  const t = Ls();
  return t ? t.document.body : null;
}
function Oi() {
  const t = Ls();
  return t ? t.document : typeof document < "u" ? document : null;
}
function Fi() {
  return Ls() ?? (typeof window < "u" ? window : null);
}
const ai = typeof window < "u", rt = ai && window.matchMedia("(pointer: coarse)").matches, Jd = ai && (window.matchMedia("(any-pointer: coarse)").matches || navigator.maxTouchPoints > 0);
function Uv() {
  return ai && window.matchMedia("(max-width: 600px)").matches;
}
let Bo = 0.5;
const Mi = /* @__PURE__ */ new Set();
function Gv(t) {
  Bo = Math.max(0, Math.min(1, t)), Mi.forEach((e) => e());
}
function Dl() {
  return Bo;
}
function Jv() {
  const [, t] = se(0);
  return ce(() => {
    const e = () => t((n) => n + 1);
    return Mi.add(e), () => {
      Mi.delete(e);
    };
  }, []), rt && Bo > 0;
}
function Ct() {
  const [, t] = se(0);
  return ce(() => {
    const e = () => t((n) => n + 1);
    return Mi.add(e), () => {
      Mi.delete(e);
    };
  }, []), Bo;
}
function ne(t, e, n) {
  return rt ? Math.round(t + (e - t) * n) : t;
}
function cr(t, e) {
  const n = Ct();
  return rt && n > 0 ? {
    padding: `${ne(t.py, e.py, n)}px ${ne(t.px, e.px, n)}px`,
    fontSize: `${ne(t.fs, e.fs, n)}px`
  } : { padding: `${t.py}px ${t.px}px`, fontSize: `${t.fs}px` };
}
function li() {
  const t = Ct(), e = rt && t > 0;
  return {
    box: e ? ne(28, 36, t) : 20,
    icon: e ? ne(16, 20, t) : 14
  };
}
function hs(t) {
  return t === "touch" || t === "pen";
}
let Hr = null;
const ps = /* @__PURE__ */ new Set();
ai && window.addEventListener("pointerdown", (t) => {
  Hr = t.pointerType, ps.forEach((e) => e());
}, !0);
function Xv() {
  return Hr;
}
function Xd() {
  const [, t] = se(0), e = N(Hr);
  return ce(() => {
    const n = () => {
      e.current !== Hr && (e.current = Hr, t((r) => r + 1));
    };
    return ps.add(n), () => {
      ps.delete(n);
    };
  }, []), Hr;
}
const Ll = ["(any-hover: hover)", "(any-pointer: fine)"];
function Pl() {
  return ai ? Ll.some((t) => window.matchMedia(t).matches) : !1;
}
let Co = Pl();
const ms = /* @__PURE__ */ new Set();
function Na(t) {
  Co !== t && (Co = t, ms.forEach((e) => e()));
}
var Cl;
if (ai) {
  const t = () => Na(Pl());
  for (const s of Ll) {
    const a = window.matchMedia(s);
    (Cl = a.addEventListener) == null || Cl.call(a, "change", t);
  }
  window.addEventListener("focus", t), document.addEventListener("visibilitychange", t);
  const e = window.setInterval(() => {
    document.visibilityState === "visible" && t();
  }, 2e3);
  window.addEventListener("pagehide", () => window.clearInterval(e)), window.addEventListener("keydown", (s) => {
    s.isComposing || s.keyCode !== 229 && (s.key === "Enter" || s.key === "Backspace" || s.key === "Process" || s.key === "Unidentified" || Na(!0));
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
function Qv() {
  return Co;
}
function Zv() {
  const [, t] = se(0);
  return ce(() => {
    const e = () => t((n) => n + 1);
    return ms.add(e), () => {
      ms.delete(e);
    };
  }, []), Co;
}
const ln = 220, dr = "cubic-bezier(0.32, 0.72, 0, 1)", Ps = 170, zs = 0.94;
function zl(t, e) {
  return `translate(${e.left - t.left}px, ${e.top - t.top}px) scale(${e.width / t.width}, ${e.height / t.height})`;
}
function Yr(t) {
  return t === !1 || typeof window > "u" ? !1 : !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
function No(t, e, n, r) {
  const i = ++t.current, o = e.getBoundingClientRect();
  e.style.transition = "none", e.style.transform = zl(o, n), e.style.transformOrigin = "0 0", e.getBoundingClientRect(), requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      t.current === i && (e.style.transition = `transform ${ln}ms ${dr}, opacity 180ms ease`, e.style.transform = "none", window.setTimeout(() => {
        t.current === i && (e.style.transition = "", e.style.transform = "", e.style.transformOrigin = "", r == null || r());
      }, ln + 80));
    });
  });
}
function Ol(t, e) {
  const n = e.left + e.width / 2, r = e.top + e.height / 2;
  return {
    x: n < t.left ? 0 : n > t.left + t.width ? 1 : 0.5,
    y: r < t.top ? 0 : r > t.top + t.height ? 1 : 0.5
  };
}
function Fl(t, e) {
  const n = (e == null ? void 0 : e()) ?? null;
  if (!n) return { x: 0.5, y: 0.5 };
  const r = t.getBoundingClientRect();
  return Ol({ left: r.left, top: r.top, width: r.width, height: r.height }, n);
}
function Qd(t, e, n, r) {
  const i = ++t.current;
  e.style.visibility = "", e.style.pointerEvents = "", e.style.transition = "none", e.style.transformOrigin = "50% 50%", e.style.transform = `scale(${zs})`, e.style.opacity = "0", e.getBoundingClientRect(), requestAnimationFrame(() => {
    t.current === i && requestAnimationFrame(() => {
      if (t.current !== i) return;
      const o = Fl(e, n);
      e.style.transformOrigin = `${o.x * 100}% ${o.y * 100}%`, e.style.transition = `transform ${ln}ms ${dr}, opacity ${Ps}ms ease`, e.style.transform = "none", e.style.opacity = "", window.setTimeout(() => {
        t.current === i && (e.style.transition = "", e.style.transform = "", e.style.transformOrigin = "", e.style.opacity = "", r == null || r());
      }, ln + 60);
    });
  });
}
function Zd(t, e, n, r) {
  const i = ++t.current, o = { transition: e.style.transition, transform: e.style.transform, transformOrigin: e.style.transformOrigin, opacity: e.style.opacity, pointerEvents: e.style.pointerEvents, visibility: e.style.visibility }, s = Fl(e, n);
  e.style.transition = `transform ${ln}ms ${dr}, opacity ${Ps}ms ease`, e.style.transformOrigin = `${s.x * 100}% ${s.y * 100}%`, e.style.transform = `scale(${zs})`, e.style.opacity = "0", e.style.pointerEvents = "none", window.setTimeout(() => {
    t.current === i && (e.style.visibility = "hidden", r == null || r(), requestAnimationFrame(() => {
      t.current !== i || e.isConnected || (e.style.transition = o.transition, e.style.transform = o.transform, e.style.transformOrigin = o.transformOrigin, e.style.opacity = o.opacity, e.style.pointerEvents = o.pointerEvents, e.style.visibility = o.visibility);
    }));
  }, ln + 60);
}
function ef(t, e, n) {
  const r = t.cloneNode(!0), i = t.getBoundingClientRect(), o = i.width > 0 || i.height > 0 ? i : n ?? i;
  r.setAttribute("data-morph-clone", ""), r.setAttribute("aria-hidden", "true"), r.style.pointerEvents = "none", r.style.position = "fixed", r.style.left = `${o.left}px`, r.style.top = `${o.top}px`, r.style.margin = "0", r.style.visibility = "visible", r.style.transition = "none";
  const s = (e == null ? void 0 : e()) ?? null, a = s ? Ol({ left: o.left, top: o.top, width: o.width, height: o.height }, s) : { x: 0.5, y: 0.5 };
  r.style.transformOrigin = `${a.x * 100}% ${a.y * 100}%`, t.ownerDocument.body.appendChild(r), r.getBoundingClientRect(), requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      r.isConnected && (r.style.transition = `transform ${ln}ms ${dr}, opacity ${Ps}ms ease`, r.style.transform = `scale(${zs})`, r.style.opacity = "0", window.setTimeout(() => {
        r.isConnected && r.remove();
      }, ln + 60));
    });
  });
}
function Bi(t) {
  const e = N(null), [n, r] = se(!1), i = N(null), o = N(0), s = ee((m) => {
    if (t.ref && (t.ref.current = m), m) {
      o.current = 0, e.current = m;
      const y = m.getBoundingClientRect();
      (y.width > 0 || y.height > 0) && (i.current = { left: y.left, top: y.top, width: y.width, height: y.height }), r(!0);
      return;
    }
    const g = e.current, b = ++o.current;
    queueMicrotask(() => {
      b === o.current && e.current === g && (e.current = null, r(!1), !(!g || !t.cloneOnUnmount || !l.current) && g.style.visibility !== "hidden" && Yr(f.current) && ef(g, u.current, i.current));
    });
  }, []), a = ee(() => {
    const m = e.current;
    if (!m || getComputedStyle(m).transform !== "none") return;
    const g = m.getBoundingClientRect();
    (g.width > 0 || g.height > 0) && (i.current = { left: g.left, top: g.top, width: g.width, height: g.height });
  }, []), l = N(t.visible);
  l.current = t.visible;
  const c = N(t.visible), u = N(t.anchor ?? null);
  u.current = t.anchor ?? null;
  const d = N(t.onClosed);
  d.current = t.onClosed;
  const f = N(t.morph !== !1);
  f.current = t.morph !== !1;
  const h = N(0);
  return at(() => {
    if (!n || !l.current || !Yr(f.current)) return;
    const m = e.current;
    m && Qd(h, m, u.current);
  }, [n, t.visible]), ce(() => {
    if (!n || !l.current) return;
    let m = 0;
    const g = () => {
      m = 0, a(), m = requestAnimationFrame(g);
    };
    return m = requestAnimationFrame(g), () => {
      m && cancelAnimationFrame(m);
    };
  }, [n, a]), at(() => {
    var b;
    const m = c.current;
    if (c.current = t.visible, t.visible || !m) return;
    const g = e.current;
    if (!g || !Yr(f.current)) {
      (b = d.current) == null || b.call(d);
      return;
    }
    Zd(h, g, u.current, () => {
      var y;
      return (y = d.current) == null ? void 0 : y.call(d);
    });
  }, [t.visible]), ce(() => {
    if (!n || !l.current) return;
    const m = (g) => {
      const b = e.current;
      b && b.contains(g.target) && g.stopImmediatePropagation();
    };
    return document.addEventListener("wheel", m, { capture: !0 }), () => document.removeEventListener("wheel", m, { capture: !0 });
  }, [n]), ce(() => {
    if (!n || !l.current) return;
    const m = (g) => {
      const b = e.current;
      b && b.contains(g.target) && g.stopImmediatePropagation();
    };
    return document.addEventListener("touchmove", m, { capture: !0 }), () => document.removeEventListener("touchmove", m, { capture: !0 });
  }, [n]), s;
}
function tf(t) {
  const e = t.visualViewport;
  return e ? { x: e.offsetLeft, y: e.offsetTop, width: e.width, height: e.height } : { x: 0, y: 0, width: t.innerWidth, height: t.innerHeight };
}
function to(t, e) {
  const n = getComputedStyle(t.documentElement).getPropertyValue(e).trim(), r = Number.parseFloat(n);
  return Number.isFinite(r) ? r : 0;
}
function nf(t) {
  return t ? {
    left: to(t, "--ui-safe-area-left"),
    right: to(t, "--ui-safe-area-right"),
    top: to(t, "--ui-safe-area-top"),
    bottom: to(t, "--ui-safe-area-bottom")
  } : { left: 0, right: 0, top: 0, bottom: 0 };
}
function rf(t, e, n, r = 1) {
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
function Mr(t) {
  var o;
  const e = tf(t), n = { x: 0, y: 0, width: t.innerWidth, height: t.innerHeight }, r = nf(t.document), i = typeof ((o = t.visualViewport) == null ? void 0 : o.scale) == "number" && t.visualViewport.scale > 0 ? t.visualViewport.scale : 1;
  return rf(e, n, r, i);
}
function Bl(t) {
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
const xi = /* @__PURE__ */ new WeakMap();
function of(t, e) {
  const n = xi.get(t);
  if (!n) return;
  n.raf = 0;
  const r = Mr(t), i = Bl(r);
  if (i !== n.lastKey) {
    n.lastKey = i;
    for (const o of [...e]) o(r);
  }
}
function sf(t) {
  const e = /* @__PURE__ */ new Set(), n = Mr(t), r = {
    refs: 0,
    callbacks: e,
    lastKey: Bl(n),
    raf: 0,
    cleanup: () => {
    }
  }, i = () => {
    if (r.raf) return;
    const a = typeof t.requestAnimationFrame == "function" ? t.requestAnimationFrame.bind(t) : (l) => setTimeout(() => l(Date.now()), 0);
    r.raf = a(() => of(t, e));
  }, o = t.visualViewport, s = t.document;
  return o == null || o.addEventListener("resize", i), o == null || o.addEventListener("scroll", i), t.addEventListener("resize", i), t.addEventListener("orientationchange", i), t.addEventListener("pageshow", i), s == null || s.addEventListener("focusin", i, !0), s == null || s.addEventListener("focusout", i, !0), r.cleanup = () => {
    o == null || o.removeEventListener("resize", i), o == null || o.removeEventListener("scroll", i), t.removeEventListener("resize", i), t.removeEventListener("orientationchange", i), t.removeEventListener("pageshow", i), s == null || s.removeEventListener("focusin", i, !0), s == null || s.removeEventListener("focusout", i, !0), r.raf && (typeof t.cancelAnimationFrame == "function" ? t.cancelAnimationFrame(r.raf) : clearTimeout(r.raf));
  }, xi.set(t, r), r;
}
function Kl(t, e) {
  let n = xi.get(t);
  return n || (n = sf(t)), n.refs += 1, n.callbacks.add(e), e(Mr(t)), () => {
    const r = xi.get(t);
    r && (r.callbacks.delete(e), r.refs = Math.max(0, r.refs - 1), !(r.refs > 0) && (r.cleanup(), xi.delete(t)));
  };
}
const af = 384;
function Os({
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
  const u = Fi(), d = N(u);
  d.current = u;
  const f = N(c);
  f.current = c, at(() => {
    if (!n) return;
    let h = 0, m = !1;
    const g = () => {
      h || (h = requestAnimationFrame(b));
    }, b = () => {
      if (h = 0, m) return;
      const D = d.current, E = t.current, k = e.current;
      if (!D || !E || !k || !k.isConnected) return;
      const T = (r == null ? void 0 : r.current) ?? k, A = Mr(D).usable, L = a ?? Number.POSITIVE_INFINITY, V = Math.min(l, L), q = Math.max(0, k.offsetHeight - T.offsetHeight), J = Math.max(V, Math.ceil(T.scrollHeight + q)), G = Math.min(J, L);
      k.style.maxHeight = `${G}px`;
      let Q = G;
      const K = i == null ? void 0 : i.current;
      gd(K ? {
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
      } : E, k, {
        strategy: "fixed",
        placement: "bottom-start",
        middleware: [
          Al(o),
          // Flip vertically only. Horizontal overflow should move the panel
          // just enough to fit, without switching to end alignment.
          Rl({ boundary: A, padding: s, crossAxis: !1, flipAlignment: !1, fallbackStrategy: "bestFit" }),
          Il({ boundary: A, padding: s }),
          yd({
            boundary: A,
            padding: s,
            apply({ availableHeight: ue }) {
              Q = Math.max(V, Math.floor(Math.min(L, ue))), k.style.maxHeight = `${Q}px`;
            }
          })
        ]
      }).then(({ x: ue, y: xe, placement: I }) => {
        m || !Number.isFinite(ue) || !Number.isFinite(xe) || f.current({
          top: Math.round(xe),
          left: Math.round(ue),
          maxH: Q,
          side: I.startsWith("top") ? "top" : "bottom",
          ready: !0
        });
      });
    };
    b();
    const y = d.current, x = (y == null ? void 0 : y.document) ?? null, w = (D) => {
      const E = D ?? (y ? Mr(y) : null);
      E && E.scale > 1 || g();
    }, S = (D) => {
      var k, T;
      const E = D.target;
      E && ((k = e.current) != null && k.contains(E) || (T = r == null ? void 0 : r.current) != null && T.contains(E)) || g();
    }, C = y ? Kl(y, w) : () => {
    };
    x == null || x.addEventListener("scroll", S, { capture: !0, passive: !0 });
    let M = null;
    return typeof ResizeObserver < "u" && (M = new ResizeObserver(() => g()), t.current && M.observe(t.current), e.current && M.observe(e.current), r != null && r.current && M.observe(r.current)), () => {
      m = !0, h && cancelAnimationFrame(h), C(), x == null || x.removeEventListener("scroll", S, { capture: !0 }), M == null || M.disconnect();
    };
  }, [n, t, e, r, i, o, s, a, l]);
}
const lf = 14, cf = 900, Hl = 1e3;
let Fr = { at: 0, target: null, x: 0, y: 0 };
typeof document < "u" && document.addEventListener("pointerdown", (t) => {
  Fr = { at: Date.now(), target: t.target, x: t.clientX, y: t.clientY };
}, !0);
const uf = 12;
function _l(t, e) {
  const n = Date.now() - Fr.at < Hl, r = Math.hypot(e.clientX - Fr.x, e.clientY - Fr.y) <= uf, i = !!Fr.target && t.contains(Fr.target);
  return rt && n && r && !i;
}
function jl() {
  const t = N(!1);
  return { onClick: (r) => {
    const i = r.currentTarget;
    t.current = !!i && _l(i, r);
  }, takeGhost: () => {
    const r = t.current;
    return t.current = !1, r;
  } };
}
function Ko(t, e = !1) {
  const n = jl(), r = N(null), i = N(0), o = (u, d, f) => {
    let h = 0;
    const m = () => {
      u.removeEventListener("click", g, !0), u.removeEventListener("pointerdown", b, !0), h && window.clearTimeout(h);
    }, g = (y) => {
      if (Math.hypot(y.clientX - d, y.clientY - f) > 14) {
        m();
        return;
      }
      y.preventDefault(), y.stopImmediatePropagation(), m();
    }, b = () => m();
    u.addEventListener("click", g, !0), u.addEventListener("pointerdown", b, !0), h = window.setTimeout(m, 600);
  }, s = (u) => {
    !rt || e || u.pointerType !== "touch" || (r.current = { x: u.clientX, y: u.clientY, t: Date.now(), doc: u.currentTarget.ownerDocument });
  }, a = (u) => {
    if (!rt || e || u.pointerType !== "touch") return;
    const d = r.current;
    if (r.current = null, !d) return;
    if (Math.hypot(u.clientX - d.x, u.clientY - d.y) > lf) {
      o(d.doc, u.clientX, u.clientY);
      return;
    }
    if (Date.now() - d.t > cf) return;
    i.current = Date.now();
    const f = u.currentTarget;
    t(), f.click(), o(d.doc, u.clientX, u.clientY);
  }, l = () => {
    r.current = null;
  }, c = () => Date.now() - i.current < Hl;
  return {
    onPointerDown: s,
    onPointerUp: a,
    onPointerCancel: l,
    onClick: n.onClick,
    takeGhost: n.takeGhost,
    suppressSelect: c
  };
}
let Pr = null;
function Wl(t) {
  return Pr == null || Pr(), Pr = t, () => {
    Pr === t && (Pr = null);
  };
}
const ql = _n(null);
function Fs(t, e) {
  const n = t.mode ?? (e == null ? void 0 : e.mode) ?? "dark", r = t.surface ?? (e == null ? void 0 : e.surface) ?? "neutral", i = t.context ?? (e == null ? void 0 : e.context) ?? "surface", o = t.accent ?? (e == null ? void 0 : e.identityAccent) ?? "zinc", s = t.accent !== void 0 && t.surface === void 0 && t.context === void 0;
  return { mode: n, accent: i === "chrome" || r === "accent" || s ? o : "zinc", identityAccent: o, surface: r, context: i };
}
function Bs({ theme: t, children: e }) {
  return /* @__PURE__ */ p(ql.Provider, { value: t, children: e });
}
function eb({ mode: t, accent: e, surface: n, context: r, children: i }) {
  const o = nn();
  return /* @__PURE__ */ p(Bs, { theme: Fs({ mode: t, accent: e, surface: n, context: r }, o), children: i });
}
function tb({ mode: t, accent: e, surface: n, context: r, children: i, className: o, style: s }) {
  const a = nn(), l = Fs({ mode: t, accent: e, surface: n, context: r }, a);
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
function nn() {
  return Hn(ql);
}
function Ki(t, e = "dark") {
  return t ? t.context === "surface" ? t.mode : t.mode === "light" ? "light" : t.accent === "emerald" ? "emerald" : t.accent === "blue" ? "blue" : "dark" : e;
}
function Vl(t, e) {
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
function df(t, e = "light") {
  return (t == null ? void 0 : t.mode) ?? e;
}
function ff(t) {
  return !t || t.context !== "chrome" && t.surface !== "accent" ? !1 : t.accent === "emerald" ? "emerald" : t.accent === "blue";
}
function hf(t) {
  const n = t.getBoundingClientRect().top + t.clientTop;
  return { top: n, bottom: n + t.clientHeight };
}
function pf(t, e, n, r) {
  let i = e;
  const o = t.querySelectorAll("[data-sticky-header], [data-submenu-back]");
  for (const s of o) {
    if (s === r || s.contains(r) || r.contains(s) || getComputedStyle(s).position !== "sticky") continue;
    const a = s.getBoundingClientRect();
    a.width <= 0 || a.height <= 0 || a.top <= e + 1 && a.bottom > e && (i = Math.max(i, Math.min(a.bottom, n)));
  }
  return i;
}
function mf(t, e) {
  const n = t.closest("[data-sticky-header]");
  return !n || !e.contains(n) ? null : getComputedStyle(n).position === "sticky" ? n : null;
}
function gf(t) {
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
  var b;
  if (!t) return;
  const r = t.ownerDocument.defaultView;
  if (r && typeof ((b = r.visualViewport) == null ? void 0 : b.scale) == "number" && r.visualViewport.scale > 1) return;
  const i = n ?? gf(t);
  if (!i || !i.contains(t)) return;
  const o = hf(i), s = mf(t, i), a = () => s ? o.top : pf(i, o.top, o.bottom, t);
  if (e === "center") {
    const y = t.getBoundingClientRect();
    i.scrollTop += y.top + y.height / 2 - (o.top + (o.bottom - o.top) / 2);
    for (let x = 0; x < 3; x++) {
      const w = t.getBoundingClientRect(), S = a();
      if (w.top < S - 0.5) i.scrollTop -= S - w.top;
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
function Yl({
  open: t,
  row: e,
  block: n = "nearest",
  scroller: r,
  ready: i
}) {
  const o = N(!1), s = N(!1), a = N(!1), l = N({ row: e, scroller: r, block: n });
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
  }, [t]), ce(() => {
    if (!t || i !== !0 || !a.current) return;
    const u = requestAnimationFrame(() => {
      if (!a.current || (a.current = !1, o.current)) return;
      const { row: d, scroller: f } = l.current;
      Zn(d(), "nearest", (f == null ? void 0 : f()) ?? null);
    });
    return () => cancelAnimationFrame(u);
  }, [t, i]), { engagedRef: o, engage: c };
}
const Ul = "[data-sticky-header]";
function yf(t) {
  const e = t.querySelectorAll(Ul);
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
  const e = () => yf(t);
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
    for (const s of t.querySelectorAll(`${Ul}[data-stuck]`))
      s.removeAttribute("data-stuck");
  };
}
const vf = [];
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
function bf(t, e, n, r = {}) {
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
function Ea(t, e) {
  if (e.length === 0) return "none";
  const n = new Set(t), r = e.reduce((i, o) => i + (n.has(o) ? 1 : 0), 0);
  return r === 0 ? "none" : r === e.length ? "all" : "some";
}
function xf(t, e, n) {
  if (!n) return 0;
  const r = new Set(e), i = new Set(n);
  return t.reduce((o, s) => o + (r.has(s) && !i.has(s) ? 1 : 0), 0);
}
function Gl(t) {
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
  } = t, [f, h] = se(() => bn(n, r)), m = je(() => new Set(s ?? []), [s]), g = je(() => new Set(f), [f]), b = o !== void 0 && f.length >= o, y = !or(f, n), x = ee((T) => {
    if (m.has(T)) return;
    const A = g.has(T), L = bf(f, T, r, { max: o, disabledIds: s });
    or(L, f) || (h(L), d == null || d(L), u == null || u(T, !A));
  }, [f, g, m, r, o, s, u, d]), w = ee((T) => {
    const A = T.filter((q) => !m.has(q)), L = Ea(f, A), V = Ma(f, A, L !== "all", r, { max: o, disabledIds: s });
    or(V, f) || (h(V), d == null || d(V));
  }, [f, m, r, o, s, d]), S = ee((T, A = i ?? r) => {
    const L = Ma(f, A, T, r, { max: o, disabledIds: s });
    or(L, f) || (h(L), d == null || d(L));
  }, [f, i, r, o, s, d]), C = ee(() => {
    f.length !== 0 && (h([]), d == null || d([]));
  }, [f, d]), M = ee((T) => {
    h(bn(T ?? n, r));
  }, [n, r]), D = ee(() => !c || or(f, n) ? !1 : (c(bn(f, r)), !0), [c, f, n, r]), E = ee(() => !l || or(f, n) ? !1 : (l(bn(f, r)), !0), [l, f, n, r]), k = ee((T) => Ea(f, T), [f]);
  return {
    mode: e,
    indicator: a,
    draft: f,
    count: f.length,
    max: o,
    atMax: b,
    dirty: y,
    hiddenCount: xf(f, r, i),
    isSelected: (T) => g.has(T),
    isDisabled: (T) => m.has(T),
    canToggle: (T) => !m.has(T) && (g.has(T) || !b),
    toggle: x,
    toggleGroup: w,
    setAll: S,
    clear: C,
    reset: M,
    commit: D,
    flush: E,
    cancel: M,
    groupState: k
  };
}
const Jl = _n(null), wf = () => Hn(Jl), Xl = vf;
function Hs({ checked: t, size: e, tone: n = "accent", indeterminate: r = !1 }) {
  return /* @__PURE__ */ p(
    "span",
    {
      className: `ui-check-indicator ${t || r ? "ui-check-indicator-checked" : ""} ${n === "danger" ? "ui-check-tone-danger" : ""}`,
      "aria-hidden": !0,
      children: r ? /* @__PURE__ */ R("svg", { viewBox: "0 0 16 16", style: { width: e, height: e }, "aria-hidden": !0, children: [
        /* @__PURE__ */ p("rect", { x: "1", y: "1", width: "14", height: "14", rx: "3.5", fill: "currentColor", stroke: "var(--ui-check-ring)", strokeWidth: 1 }),
        /* @__PURE__ */ p("path", { d: "M4.5 8 H11.5", stroke: "var(--ui-check-check)", strokeWidth: 2, strokeLinecap: "round", fill: "none" })
      ] }) : t ? /* @__PURE__ */ R("svg", { viewBox: "0 0 16 16", style: { width: e, height: e }, "aria-hidden": !0, children: [
        /* @__PURE__ */ p("rect", { x: "1", y: "1", width: "14", height: "14", rx: "3.5", fill: "currentColor", stroke: "var(--ui-check-ring)", strokeWidth: 1 }),
        /* @__PURE__ */ p("path", { d: "M4.5 8.2 L7 10.7 L11.5 5.8", stroke: "var(--ui-check-check)", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round", fill: "none" })
      ] }) : /* @__PURE__ */ p("svg", { viewBox: "0 0 16 16", style: { width: e, height: e }, "aria-hidden": !0, children: /* @__PURE__ */ p("rect", { x: "1", y: "1", width: "14", height: "14", rx: "3.5", fill: "none", stroke: "currentColor", strokeWidth: 1.5 }) })
    }
  );
}
function Ql({ checked: t, onChange: e, disabled: n = !1, label: r, id: i, className: o = "", labelClassName: s = "", theme: a, variant: l = "pill", tone: c = "accent", block: u = !1 }) {
  const d = l !== "plain", f = Ct(), h = ne(16, 20, f), m = ne(12, 14, f), g = ne(12, 14, f), b = ne(12, 16, f), y = ne(10, 12, f), x = ne(8, 10, f);
  return /* @__PURE__ */ R(
    "label",
    {
      className: `ui-press ui-checkbox ${d ? "ui-checkbox-pill rounded-lg" : ""} ${c === "danger" ? "ui-checkbox-tone-danger" : ""} ${n ? "ui-disabled" : ""} ${o}`,
      style: { display: u ? "flex" : "inline-flex", alignItems: "center", gap: x, padding: d ? `${y}px ${b}px` : void 0 },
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
        d ? /* @__PURE__ */ p(Hs, { checked: t, size: h, tone: c }) : /* @__PURE__ */ p("span", { className: "ui-checkbox-box", style: { width: h, height: h }, "aria-hidden": !0, children: t && /* @__PURE__ */ p("svg", { viewBox: "0 0 12 12", fill: "none", style: { width: m, height: m }, "aria-hidden": !0, children: /* @__PURE__ */ p("path", { d: "M2 6.5 L5 9.5 L10 3", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" }) }) }),
        r != null && /* @__PURE__ */ p("span", { className: `ui-checkbox-label ${s}`, style: { fontSize: g }, children: r })
      ]
    }
  );
}
const Ta = "transition-[grid-template-columns] ease-out duration-150 motion-reduce:transition-none", kf = "group-focus-visible:grid-cols-[1fr] group-data-[state=open]:grid-cols-[1fr] fine:group-hover:grid-cols-[1fr] fine:group-active:grid-cols-[1fr]", Sf = "group-focus-visible:grid-cols-[0fr] group-data-[state=open]:grid-cols-[0fr] fine:group-hover:grid-cols-[0fr] fine:group-active:grid-cols-[0fr]", Cf = "group-focus-visible:opacity-100 group-data-[state=open]:opacity-100 fine:group-hover:opacity-100 fine:group-active:opacity-100", Nf = "group-hover:grid-cols-[1fr] group-focus-visible:grid-cols-[1fr] group-active:grid-cols-[1fr] group-data-[state=open]:grid-cols-[1fr]", Mf = "group-hover:grid-cols-[0fr] group-focus-visible:grid-cols-[0fr] group-active:grid-cols-[0fr] group-data-[state=open]:grid-cols-[0fr]", Ef = "group-hover:opacity-100 group-focus-visible:opacity-100 group-active:opacity-100 group-data-[state=open]:opacity-100";
function Tf(t) {
  if (!Tt.isValidElement(t)) return String(t ?? "");
  const e = t.type, n = typeof e == "string" ? e : e.displayName || e.name || "icon", r = t.props;
  return `${n}|${r.className ?? ""}|${r.size ?? ""}`;
}
function Zl({ icon: t, collapse: e = !1, iconWithLabel: n = !0, active: r = !1, gap: i = 6, reserve: o, roll: s = "up", coarseReveal: a = !1, children: l }) {
  const c = !!t, u = a && rt, d = u ? " delay-200" : "", f = u ? Nf : kf, h = u ? Mf : Sf, m = u ? Ef : Cf, g = c && !n, b = !!e, y = r || !b, x = !g || b && !r, w = Tf(t), [S, C] = se({ sig: w, node: t }), [M, D] = se(null);
  w !== S.sig && (C({ sig: w, node: t }), D(S.node)), ce(() => {
    if (M == null) return;
    const k = window.setTimeout(() => D(null), 200);
    return () => window.clearTimeout(k);
  }, [M]);
  const E = M == null ? t : /* @__PURE__ */ R("span", { className: "relative inline-flex items-center justify-center overflow-hidden", children: [
    /* @__PURE__ */ p("span", { "aria-hidden": !0, className: `ui-icon-roll-out${s === "down" ? "-down" : ""} absolute inset-0 inline-flex items-center justify-center`, children: M }, `out:${S.sig}`),
    /* @__PURE__ */ p("span", { className: `ui-icon-roll-in${s === "down" ? "-down" : ""} inline-flex items-center justify-center`, children: t }, `in:${w}`)
  ] });
  return c ? /* @__PURE__ */ R(At, { children: [
    g ? /* @__PURE__ */ p("span", { "data-kit-icon": !0, className: `grid min-w-0 ${Ta}${d} ${x ? `grid-cols-[1fr] ${h}` : "grid-cols-[0fr]"}`, children: /* @__PURE__ */ p("span", { className: "inline-flex min-w-0 items-center overflow-hidden", children: E }) }) : /* @__PURE__ */ p("span", { "data-kit-icon": !0, className: "shrink-0 inline-flex items-center justify-center", children: E }),
    /* @__PURE__ */ p("span", { "data-kit-label": !0, className: `grid min-w-0 ${Ta}${d} ${y ? "grid-cols-[1fr]" : `grid-cols-[0fr] ${f}`}`, children: /* @__PURE__ */ p("span", { className: "min-w-0 overflow-hidden", children: /* @__PURE__ */ p(
      "span",
      {
        className: `flex min-w-0 items-center whitespace-nowrap transition-[opacity,padding-left] duration-100 group-hover:duration-150 motion-reduce:transition-none ${y ? "opacity-100" : `opacity-0 ${m}`} ${g ? `pl-[var(--kit-collapse-gap)] group-focus-visible:pl-0! group-data-[state=open]:pl-0! ${u ? "group-hover:pl-0! group-active:pl-0!" : "fine:group-hover:pl-0! fine:group-active:pl-0!"} ${y ? "pl-0!" : ""}` : ""}`,
        style: g ? { "--kit-collapse-gap": `${i}px` } : { paddingLeft: i },
        children: o ? /* @__PURE__ */ R("span", { className: "inline-grid min-w-0", children: [
          /* @__PURE__ */ p("span", { "aria-hidden": !0, className: "invisible col-start-1 row-start-1 whitespace-nowrap", children: o }),
          /* @__PURE__ */ p("span", { className: "col-start-1 row-start-1", children: l })
        ] }) : l
      }
    ) }) })
  ] }) : /* @__PURE__ */ p(At, { children: l });
}
const nb = {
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
  type: b = "button",
  children: y,
  onClick: x,
  onPointerDown: w,
  onPointerUp: S,
  onPointerCancel: C,
  disabled: M,
  ...D
}) {
  const E = nn(), k = e ?? (E == null ? void 0 : E.mode) ?? "light", T = n ?? ff(E), A = cr({ px: 10, py: 6, fs: 12 }, { px: 14, py: 9, fs: 14 }), L = cr({ px: 12, py: 6, fs: 12 }, { px: 16, py: 9, fs: 14 }), V = cr({ px: 12, py: 6, fs: 12 }, { px: 16, py: 10, fs: 14 }), q = "", J = "", G = `${a ? "ui-reveal " : ""}ui-press inline-flex items-center font-semibold transition-colors cursor-pointer select-none whitespace-nowrap disabled:opacity-40 disabled:cursor-not-allowed`, Q = "rounded", K = "rounded-[var(--ui-radius-btn)]", re = {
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
  }, I = {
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
  }, Pe = { base: `${J} bg-[var(--ui-btn-solid-bg)] hover:bg-[var(--ui-btn-solid-hover-bg)] border border-[color:var(--ui-btn-solid-border)] hover:border-[color:var(--ui-btn-solid-hover-border)] text-[color:var(--ui-btn-solid-text)]`, open: "bg-[var(--ui-btn-solid-hover-bg)]!" }, Ke = {
    light: {
      subtle: { base: `${q} text-zinc-600 hover:bg-[var(--ui-btn-hover-bg)]`, open: "bg-[var(--ui-btn-hover-bg)]! text-zinc-900" },
      /* The primary fill is the identity header step, mode-independent (the
         app header is always dark chrome). Read from the `data-identity-accent`
         block the button carries, so a neutral modal keeps its project CTA. */
      primary: { base: `${J} bg-[var(--ui-btn-primary-bg)] hover:bg-[var(--ui-btn-primary-hover-bg)] text-white`, open: "bg-[var(--ui-btn-primary-hover-bg)]!" },
      solid: Pe,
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
      solid: Pe,
      outline: {
        base: `${q} text-zinc-300 shadow-[inset_0_0_0_1px_var(--ui-border-strong)] hover:bg-[var(--ui-btn-hover-bg)] hover:text-zinc-100`,
        open: "bg-[var(--ui-btn-hover-bg)]! text-zinc-100"
      },
      "danger-ghost": { base: `${q} text-red-400 hover:bg-rose-950/40`, open: "bg-rose-950/40!" }
    }
  }, Ne = D["data-state"] === "open", de = Ke[k][t], he = t === "primary" || t === "solid" ? L : t.startsWith("tab") ? V : A, Te = rt ? { padding: "8px 12px", fontSize: "14px", lineHeight: "20px", border: "1px solid transparent" } : { padding: "6px 8px", fontSize: "12px", lineHeight: "16px", border: "1px solid transparent" }, Re = ne(6, 8, Ct()), F = ne(28, 40, Ct()), U = T === "emerald" ? "emerald" : T ? "blue" : null, W = n === "emerald" ? "emerald" : n ? "blue" : (E == null ? void 0 : E.identityAccent) ?? "zinc", ye = "bg-[var(--ui-btn-active-bg)]! text-[color:var(--ui-btn-active-text)]!", ve = {
    info: "bg-blue-600! hover:bg-blue-500! text-white!",
    success: "bg-emerald-600! hover:bg-emerald-500! text-white!",
    warning: "bg-amber-500! hover:bg-amber-400! text-zinc-950!",
    danger: "bg-rose-600! hover:bg-rose-500! text-white!"
  };
  let ze;
  if (t === "tab") {
    const ae = re[k];
    ze = `${Q} ${r ? U ? ue[U].active : ae.active : U ? ue[U][k === "light" ? "inactiveLight" : "inactiveDark"] : ae.inactive}`;
  } else if (t === "tab-header") {
    const ae = U ? r ? I[U].active : I[U].inactive : r ? xe.active : xe.inactive;
    ze = `${Q} ${ae} ${Ne ? U ? I[U].open : xe.open : ""}`;
  } else
    ze = `${K} ${de.base} ${Ne ? de.open : ""}`, r && (ze = `${ze} ${i === "neutral" ? ye : ve[i]}`);
  const we = !!d && !o, O = o ? { width: F, height: F, padding: 0, gap: 0 } : s === "minimal" ? { ...Te, gap: we ? 0 : Re } : { ...he, gap: we ? 0 : Re }, be = Ko(() => {
  }, M);
  return /* @__PURE__ */ p(
    "button",
    {
      type: b,
      "data-mode": k,
      "data-accent": E == null ? void 0 : E.accent,
      "data-surface": E == null ? void 0 : E.surface,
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
        be.onPointerUp(ae), S == null || S(ae);
      },
      onPointerCancel: (ae) => {
        be.onPointerCancel(), C == null || C(ae);
      },
      onClick: (ae) => x == null ? void 0 : x(ae),
      ...D,
      children: o ? y : /* @__PURE__ */ p(
        Zl,
        {
          icon: d,
          collapse: f,
          iconWithLabel: h,
          coarseReveal: m,
          active: r && (t.startsWith("tab") || l),
          gap: Re,
          reserve: c,
          roll: u,
          children: y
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
  const s = Ct(), a = i ?? ne(14, 18, s);
  return r === "check" ? /* @__PURE__ */ p(
    "span",
    {
      "data-selection-check": "check",
      className: `inline-flex shrink-0 items-center justify-center ${n ? "opacity-40" : ""} ${o}`,
      style: { width: a, height: a },
      "aria-hidden": !0,
      children: e ? /* @__PURE__ */ p(ed, { size: a, strokeWidth: 2.5, className: "text-[color:var(--ui-check-accent)]" }) : t ? /* @__PURE__ */ p(fr, { size: a, strokeWidth: 2.5, className: "text-[color:var(--ui-check-accent)]" }) : null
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
function ec({
  count: t,
  max: e,
  hiddenCount: n = 0,
  onClear: r,
  hero: i,
  clear: o = !0,
  theme: s,
  className: a = ""
}) {
  const l = Ct(), c = ne(10, 14, l), u = ne(6, 9, l), d = ne(11, 13, l), f = s === "light" ? "light" : "dark", h = s === "emerald" ? "emerald" : s === "blue" ? !0 : void 0, m = e !== void 0 ? `${t} of ${e} selected` : `${t} selected`;
  return /* @__PURE__ */ R(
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
        /* @__PURE__ */ R(
          "span",
          {
            "data-selection-count": !0,
            className: "min-w-0 flex-1 truncate tabular-nums text-[color:var(--ui-text-muted)]",
            style: { fontSize: d },
            children: [
              m,
              n > 0 && /* @__PURE__ */ R("span", { className: "text-[color:var(--ui-text-faint)]", children: [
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
function Qo(t) {
  return typeof t.pointerId == "number" ? t.pointerId : 0;
}
function tc(t) {
  return t.pointerType !== "touch";
}
class Af {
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
    this.coords.set(Qo(e), { x: e.clientX, y: e.clientY });
  }
  /** Forget a cancelled pointer's baseline. */
  handleCancel(e) {
    this.coords.delete(Qo(e));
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
    if (!tc(e)) return !1;
    const n = Qo(e), r = { x: e.clientX, y: e.clientY }, i = this.coords.get(n) ?? (this.seed && (this.seed.pointerId === void 0 || this.seed.pointerId === n) ? this.seed : void 0);
    if (this.coords.set(n, r), i) return i.x !== r.x || i.y !== r.y;
    const o = typeof e.movementX == "number" ? e.movementX : 0, s = typeof e.movementY == "number" ? e.movementY : 0;
    return o !== 0 || s !== 0;
  }
}
const ei = /* @__PURE__ */ new WeakMap(), _s = /* @__PURE__ */ new WeakMap();
function Rf(t) {
  const e = new Af(), n = _s.get(t);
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
function If(t) {
  const e = ei.get(t);
  if (e)
    return e.refs += 1, e;
  const n = Rf(t);
  return ei.set(t, n), n;
}
function $f(t) {
  const e = ei.get(t);
  e && (e.refs -= 1, !(e.refs > 0) && (e.cleanup(), ei.delete(t), _s.delete(t)));
}
function nc(t, e) {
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
  ce(() => {
    if (t)
      return If(t), () => $f(t);
  }, [t]);
  const n = e == null ? void 0 : e.x, r = e == null ? void 0 : e.y;
  ce(() => {
    !t || n === void 0 || r === void 0 || nc(t, { clientX: n, clientY: r });
  }, [t, n, r]);
}
function Ho(t) {
  const e = t, n = t.target, r = (n == null ? void 0 : n.ownerDocument) ?? (typeof document < "u" ? document : null);
  if (!r || !tc(e)) return !1;
  const i = ei.get(r);
  if (i) return i.guard.acceptsMove(t);
  const o = typeof e.movementX == "number" ? e.movementX : 0, s = typeof e.movementY == "number" ? e.movementY : 0;
  return o !== 0 || s !== 0;
}
function Df(t) {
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
function Lf(t) {
  const e = Df(t);
  if (!e) return !1;
  const r = e.getBoundingClientRect().top + e.clientTop, i = r + e.clientHeight, o = t.getBoundingClientRect();
  return o.top < r - 0.5 || o.bottom > i + 0.5;
}
function js(t) {
  var r;
  if (t.pointerType === "touch") return;
  const e = t.target, n = (r = e == null ? void 0 : e.closest) == null ? void 0 : r.call(e, '[role="menuitem"]');
  n && Lf(n) && t.preventDefault();
}
const Ws = _n("dark"), qs = () => Hn(Ws), Vs = _n({ "data-theme": "dark" }), Pf = () => Hn(Vs);
function Ys() {
  const t = Ct();
  return {
    padding: `${ne(8, 12, t)}px ${ne(12, 16, t)}px`,
    fontSize: `${ne(12, 14, t)}px`,
    lineHeight: `${ne(18, 22, t)}px`
  };
}
function zf() {
  const t = Ct();
  return {
    paddingLeft: `${ne(12, 16, t) + ne(10, 14, t)}px`
  };
}
function rc() {
  const t = Ct();
  return {
    padding: `${ne(6, 9, t)}px ${ne(12, 16, t)}px ${ne(2, 3, t)}px`,
    fontSize: `${ne(10, 11, t)}px`,
    lineHeight: `${ne(14, 16, t)}px`
  };
}
const Of = (t) => t ? "px-4 py-3 text-sm" : "px-3 py-2 text-xs", Aa = (t) => t ? "px-3 pt-3 pb-2" : "px-3 pt-2 pb-1", Ff = (t) => t ? "text-xs" : "text-[10px]";
function _i(t) {
  const e = rt && Dl() > 0;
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
    headerText: `${Aa(e)} font-semibold uppercase tracking-wider ${Ff(e)} ui-label`,
    // Item padding
    itemPad: Of(e),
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
function ic(t) {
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
const Us = _n({ chain: [], setChain: () => {
}, morph: !0, keyboardOpened: null, setKeyboardOpened: () => {
} }), ji = _n(null), Gs = () => Hn(ji), oc = _n({ query: "", setQuery: () => {
} }), Bf = () => Hn(oc), sc = _n(null), Kf = () => Hn(sc), Hf = () => !0;
function _o(t) {
  const e = N([]), [n, r] = se(-1), [i, o] = se(!1), [s, a] = se(0), l = ee((m) => (e.current = [...e.current, m], a((g) => g + 1), () => {
    e.current = e.current.filter((g) => g !== m), a((g) => g + 1);
  }), []), c = N(-1), u = N(!1), d = ee((m, g) => {
    const b = g === "pointer";
    c.current === m && u.current === b || (c.current = m, u.current = b, r(m), o(b));
  }, []), f = ee(() => {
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
    setHighlighted: d,
    pointerLeave: f
  }), [n, i, s, l, d, f, t]);
}
function ac(t) {
  const e = Gs(), n = N(e);
  n.current = e;
  const r = N(null);
  ce(() => {
    var c, u;
    const l = { label: t.label(), activate: t.activate, group: ((c = t.group) == null ? void 0 : c.trim()) || void 0, itemId: t.itemId };
    return r.current = l, (u = n.current) == null ? void 0 : u.register(l);
  }, []);
  const i = e && r.current ? e.items.indexOf(r.current) : -1, o = !!e && !t.disabled && i >= 0 && i === e.highlightedIndex;
  return { api: e, myIndex: i, highlighted: o, setPointer: (l) => {
    !t.disabled && e && l >= 0 && e.setHighlighted(l, "pointer");
  }, pointerMove: (l) => {
    !t.disabled && e && i >= 0 && Ho(l.nativeEvent) && e.setHighlighted(i, "pointer");
  } };
}
function Js(t, e, n, r) {
  const i = N(-1);
  i.current = e.highlightedIndex;
  const o = N(e);
  o.current = e;
  const s = N(t);
  s.current = t;
  const a = N(r);
  a.current = r;
  const l = N({ text: "", time: 0 }), c = N(!1);
  c.current || (c.current = !0, n.current = (u) => {
    var g, b, y, x, w, S;
    if (!s.current) return;
    const d = (g = a.current) == null ? void 0 : g.onSelectAll;
    if (d && (u.metaKey || u.ctrlKey) && u.key.toLowerCase() === "a") {
      u.preventDefault(), u.stopImmediatePropagation(), d();
      return;
    }
    const f = u.target;
    if (!!f && !!f.closest("input, textarea, [contenteditable]") && (u.key.length === 1 || u.key === "Enter" || u.key === "Escape")) {
      const C = (y = (b = a.current) == null ? void 0 : b.onFieldKey) == null ? void 0 : y.call(b, u);
      (!!((x = a.current) != null && x.onFieldKey) || o.current.items.length > 0) && (u.stopImmediatePropagation(), C && u.preventDefault());
      return;
    }
    const m = o.current.items;
    if (m.length !== 0) {
      if (u.key === "ArrowDown" || u.key === "ArrowUp") {
        u.preventDefault(), u.stopImmediatePropagation();
        const C = u.key === "ArrowDown" ? 1 : -1, M = (i.current + C + m.length) % m.length;
        o.current.setHighlighted(M, "keyboard");
      } else if (u.key === "ArrowRight") {
        u.preventDefault(), u.stopImmediatePropagation();
        const C = i.current;
        C >= 0 && C < m.length && m[C].submenu && m[C].activate();
      } else if (u.key === "ArrowLeft")
        u.preventDefault(), u.stopImmediatePropagation(), (S = (w = a.current) == null ? void 0 : w.onCloseSub) == null || S.call(w);
      else if (u.key === "Enter" || u.key === " ") {
        u.preventDefault(), u.stopImmediatePropagation();
        const C = i.current;
        C >= 0 && C < m.length && m[C].activate();
      } else if (u.key.length === 1 && !u.ctrlKey && !u.metaKey && !u.altKey) {
        u.preventDefault(), u.stopImmediatePropagation();
        const C = Date.now(), M = (C - l.current.time > 500 ? "" : l.current.text) + u.key.toLowerCase();
        if (l.current = { text: M, time: C }, !M) return;
        const D = i.current + 1;
        for (let E = 0; E < m.length; E++) {
          const k = (D + E) % m.length;
          if (m[k].label.toLowerCase().startsWith(M)) {
            o.current.setHighlighted(k, "keyboard");
            return;
          }
        }
      }
    }
  });
}
function Xs(t, e, n, r, i, o, s) {
  const a = N(e);
  a.current = e;
  const l = N(t);
  l.current = t;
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
function Qs(t, e) {
  const n = N(t);
  n.current = t;
  const r = N(!1);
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
  searchValue: b,
  onSearchValueChange: y,
  multiple: x
}) {
  const w = nn(), S = Vl(s, w), C = S.theme, [M, D] = se([]), [E, k] = se(null), T = $r(), A = Oi();
  Hi(A);
  const L = N(null), V = N(null), q = N(t);
  q.current = t;
  const [J, G] = se(t), [Q, K] = se(""), re = f && b !== void 0, ue = re ? b : Q, xe = re ? y ?? (() => {
  }) : K, I = N(b ?? "");
  ce(() => {
    t || (I.current = b ?? "");
  }, [t, b]);
  const Pe = re && ue === I.current ? "" : ue, Ke = Nr(), Ne = N(null), de = Ct(), he = {
    padding: `${ne(8, 12, de)}px ${ne(12, 16, de)}px`,
    fontSize: `${ne(12, 14, de)}px`
  }, [Te, Re] = se(0), F = f && !re;
  ce(() => {
    var et;
    if (!F || !t) return;
    const j = (et = V.current) == null ? void 0 : et.querySelector("[data-menu-items]");
    if (!j) return;
    const Y = () => Re(j.offsetWidth - j.clientWidth);
    Y();
    const Me = new ResizeObserver(Y);
    return Me.observe(j), () => Me.disconnect();
  }, [t, F, ue]);
  const U = je(() => {
    if (!f) return;
    const j = Pe.trim().toLowerCase();
    return j ? (Y) => {
      var Me;
      return g ? g(j, Y.label, Y.group) : Y.label.toLowerCase().includes(j) || (((Me = Y.group) == null ? void 0 : Me.toLowerCase().includes(j)) ?? !1);
    } : Hf;
  }, [Pe, f, g]), W = _o(U), ye = f && Pe.trim() !== "" && W.items.length === 0, ve = !!x, ze = F || ve, we = W.allItems.map((j) => j.itemId).filter((j) => !!j), O = W.items.map((j) => j.itemId).filter((j) => !!j), be = Gl({
    mode: "draft",
    selectedIds: (x == null ? void 0 : x.selectedIds) ?? Xl,
    itemIds: we,
    visibleIds: O,
    max: x == null ? void 0 : x.max,
    disabledIds: x == null ? void 0 : x.disabledIds,
    indicator: x == null ? void 0 : x.indicator,
    onCommit: x == null ? void 0 : x.onCommit
  }), ae = N(be.reset);
  ae.current = be.reset;
  const Ie = typeof (x == null ? void 0 : x.commitLabel) == "function" ? x.commitLabel(be.count) : (x == null ? void 0 : x.commitLabel) ?? `Select ${be.count}`;
  ce(() => {
    if (t)
      return G(!0), re || K(""), W.setHighlighted(d ?? -1, "keyboard"), ae.current(), Wl(() => {
        n == null || n(!1), e == null || e();
      });
    D([]);
  }, [t, d, n, e]), ce(() => {
    if (!t || !A) return;
    const j = (Y) => {
      if (Y.pointerType !== "touch") return;
      const Me = Y.target;
      Me && (V.current && V.current.contains(Me) || L.current && L.current.contains(Me) || Me instanceof Element && Me.closest('[role="menu"], [data-radix-menu-content], [data-radix-popper-content-wrapper]') || (n == null || n(!1), e == null || e()));
    };
    return A.addEventListener("pointerdown", j, { capture: !0 }), () => A.removeEventListener("pointerdown", j, { capture: !0 });
  }, [t, A, n, e]);
  const _ = ee(() => {
    const j = L.current;
    if (!j) return null;
    const Y = j.getBoundingClientRect();
    return { left: Y.left, top: Y.top, width: Y.width, height: Y.height };
  }, []), te = Bi({
    visible: t,
    morph: l,
    anchor: _,
    onClosed: () => G(!1)
  }), fe = N(() => {
  }), le = N(() => {
  }), oe = N(() => {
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
  }), Qs(t, le), Xs(t, W, fe, V, M.length > 0, oe, {
    ignoreFields: re,
    selectAll: ve
  });
  const it = N(null), ht = ee((j) => {
    var Y;
    if (j) {
      j.addEventListener("keydown", fe.current, { capture: !0 }), j.addEventListener("wheel", le.current, { passive: !1 });
      const Me = j.ownerDocument;
      it.current = Me, Me.addEventListener("keydown", oe.current, { capture: !0 }), He(!0);
    } else
      (Y = it.current) == null || Y.removeEventListener("keydown", oe.current, { capture: !0 }), it.current = null, He(!1);
    V.current = j, te(j);
  }, [te]), [We, H] = se({ top: 0, left: 0, maxH: af, side: "bottom", ready: !1 }), [pe, _e] = se(0), [Fe, He] = se(!1);
  ce(() => {
    t && L.current && _e(L.current.getBoundingClientRect().width);
  }, [t]), Os({
    anchorRef: L,
    panelRef: V,
    open: t && Fe,
    maxHeight: u,
    onPosition: H
  });
  const [Gt, wt] = se({ top: !1, bottom: !1 });
  ce(() => {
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
    const Nt = typeof MutationObserver < "u" ? new MutationObserver(et) : null;
    Nt == null || Nt.observe(Y, { childList: !0, subtree: !0, attributes: !0, attributeFilter: ["style", "hidden"] });
    const Ye = Y.ownerDocument.defaultView;
    return Ye == null || Ye.addEventListener("resize", et), () => {
      Y.removeEventListener("scroll", et), dt == null || dt.disconnect(), Nt == null || Nt.disconnect(), Ye == null || Ye.removeEventListener("resize", et);
    };
  }, [t, Fe, ze, We.maxH, We.ready, We.top, We.left, Q]), ce(() => {
    var j;
    if (We.ready && t) {
      if (f) {
        (j = Ne.current ?? L.current) == null || j.focus();
        return;
      }
      const Y = V.current;
      Y && Y.ownerDocument.activeElement !== Y && !Y.contains(Y.ownerDocument.activeElement) && Y.focus();
    }
  }, [We.ready, t, f]), ce(() => {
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
      if (!j && Pt.current) {
        if (re) return;
        nt.current = !0;
      }
      n ? n(j) : j || e == null || e();
    }
  }, [n, e]), Lt = N(J);
  Lt.current = J;
  const Pt = N(!1), nt = N(!1), Kt = ee(() => {
    if (!q.current && Lt.current) {
      if (nt.current) {
        nt.current = !1, Pt.current = !1;
        return;
      }
      n == null || n(!0);
    }
  }, [n]), Ze = Tt.isValidElement(r) ? r : null, Ot = N(!1), kn = ee(() => {
    const j = L.current;
    j && (Ot.current = !0, j.focus(), setTimeout(() => {
      Ot.current = !1;
    }, 0));
  }, []), pt = Ze ? Tt.cloneElement(Ze, {
    ref: (j) => {
      L.current = j;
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
      (Me = (Y = Ze.props).onPointerDownCapture) == null || Me.call(Y, j), Pt.current = !0, nt.current = !1, setTimeout(() => {
        Pt.current = !1;
      }, 0);
    },
    onPointerDown: (j) => {
      var Y, Me, et;
      if ((Me = (Y = Ze.props).onPointerDown) == null || Me.call(Y, j), nc(((et = j.currentTarget) == null ? void 0 : et.ownerDocument) ?? A, j), re) {
        j.preventDefault();
        const dt = q.current;
        dt || n == null || n(!0);
        const Nt = L.current;
        Nt == null || Nt.focus(), !dt && Nt instanceof HTMLInputElement && Nt.select();
      } else !q.current && Lt.current && !nt.current && (n == null || n(!0));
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
      var Me, et, dt, Nt;
      if ((et = (Me = Ze.props).onBlur) == null || et.call(Me, j), !re || !q.current) return;
      const Y = j.relatedTarget;
      Y && ((dt = V.current) != null && dt.contains(Y) || (Nt = L.current) != null && Nt.contains(Y)) || setTimeout(() => {
        var mt;
        const Ye = L.current;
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
          const dt = j.key === "ArrowDown" ? 1 : -1, Nt = (W.highlightedIndex + dt + et.length) % et.length;
          W.setHighlighted(Nt, "keyboard");
        } else if (j.key === "Enter") {
          if (j.preventDefault(), cn(j)) return;
          const et = W.highlightedIndex, dt = W.items[et >= 0 ? et : 0];
          dt == null || dt.activate();
        }
      }
    }
  }) : r, Jt = /* @__PURE__ */ R("div", { "data-menu-search-empty": !0, className: "px-3 py-3 text-center", children: [
    /* @__PURE__ */ R("div", { className: "text-xs font-medium text-[color:var(--ui-text-muted)]", children: [
      "No matches for “",
      Pe.trim(),
      "”"
    ] }),
    /* @__PURE__ */ p("div", { className: "mt-0.5 text-[10px] text-[color:var(--ui-text-faint)]", children: "Try a different search." })
  ] }), Xt = `ui-menu rounded-lg shadow-xl z-[200] p-1 flex flex-col select-none max-h-[calc(100dvh-16px)] min-w-0 ${ze ? "overflow-hidden" : "overflow-y-auto scrollbar-custom"}`;
  return ce(() => {
    if (!t || !Fe) return;
    const j = V.current;
    if (!j) return;
    const Y = j.querySelector("[data-menu-items]") ?? j;
    return Ks(Y);
  }, [t, Fe, ze]), /* @__PURE__ */ R(kt.Root, { open: t || J, onOpenChange: rn, modal: !1, children: [
    /* @__PURE__ */ p(kt.Trigger, { asChild: !0, children: pt }),
    /* @__PURE__ */ p(kt.Portal, { container: T ?? void 0, children: /* @__PURE__ */ p(Ws.Provider, { value: C, children: /* @__PURE__ */ p(Vs.Provider, { value: S.attrs, children: /* @__PURE__ */ p(Us.Provider, { value: { chain: M, setChain: D, morph: l, keyboardOpened: E, setKeyboardOpened: k }, children: /* @__PURE__ */ p(ji.Provider, { value: W, children: /* @__PURE__ */ p(oc.Provider, { value: { query: ue, setQuery: xe }, children: /* @__PURE__ */ p(Jl.Provider, { value: ve ? be : null, children: /* @__PURE__ */ p(sc.Provider, { value: Ke, children: /* @__PURE__ */ R(
      kt.Content,
      {
        id: `${Ke}-content`,
        ref: ht,
        onPointerMoveCapture: js,
        tabIndex: re ? void 0 : -1,
        ...S.attrs,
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
          Y != null && Y.closest('[role="menu"], [data-radix-menu-content]') && j.preventDefault(), Y && L.current && L.current.contains(Y) && j.preventDefault();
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
          Y && (Y === L.current || (Me = L.current) != null && Me.contains(Y)) && j.preventDefault();
        } : void 0,
        onCloseAutoFocus: re ? (j) => {
          j.preventDefault(), kn();
        } : void 0,
        children: [
          F && /* @__PURE__ */ p("div", { className: "shrink-0 px-0 pt-1 pb-1", style: { paddingRight: Te }, children: /* @__PURE__ */ R("div", { "data-menu-search": !0, className: "ui-item ui-item-highlighted flex items-center gap-2 rounded", style: he, children: [
            m !== null && /* @__PURE__ */ p("span", { "data-menu-search-icon": !0, className: "ui-icon w-3.5 h-3.5 shrink-0 flex items-center justify-center [&>svg]:w-full [&>svg]:h-full", children: m === void 0 ? /* @__PURE__ */ p(Si, {}) : m }),
            /* @__PURE__ */ p(
              "input",
              {
                ref: Ne,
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
                  xe(""), (j = Ne.current) == null || j.focus();
                },
                children: /* @__PURE__ */ p(Ir, { className: "w-3.5 h-3.5" })
              }
            ) : /* @__PURE__ */ p("span", { className: "w-3.5 h-3.5 shrink-0" })
          ] }) }),
          ze ? /* @__PURE__ */ R("div", { "data-menu-items": !0, className: "flex-1 min-h-0 overflow-y-auto scrollbar-custom flex flex-col", children: [
            /* @__PURE__ */ p(no, { edge: "top", show: Gt.top }),
            a,
            ye && Jt,
            /* @__PURE__ */ p(no, { edge: "bottom", show: Gt.bottom })
          ] }) : /* @__PURE__ */ R(At, { children: [
            /* @__PURE__ */ p(no, { edge: "top", show: Gt.top }),
            a,
            ye && Jt,
            /* @__PURE__ */ p(no, { edge: "bottom", show: Gt.bottom })
          ] }),
          ve && (x == null ? void 0 : x.footer) !== !1 && /* @__PURE__ */ p(
            ec,
            {
              count: be.count,
              max: x == null ? void 0 : x.max,
              hiddenCount: (x == null ? void 0 : x.hiddenNote) === !1 ? 0 : be.hiddenCount,
              clear: (x == null ? void 0 : x.clear) !== !1,
              theme: C,
              onClear: be.clear,
              hero: {
                label: Ie,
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
function _f({
  item: t,
  isActive: e,
  itemSize: n,
  itemRender: r,
  closeOnSelect: i,
  onSelect: o,
  d: s
}) {
  const a = Ko(() => o(t.id));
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
function jf({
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
  align: b,
  label: y,
  header: x,
  itemLabel: w,
  trigger: S,
  minItems: C = 1,
  itemRender: M,
  morph: D = !0,
  contentClassName: E
}) {
  const k = _i(), T = Ys(), [A, L] = se(null), [V, q] = se(""), [J, G] = se(null), Q = N(V);
  Q.current = V;
  const K = N(null), re = N(null), [ue, xe] = se(null), I = ee((F) => {
    re.current = F, xe(F);
  }, []), Pe = Yl({
    open: t,
    scroller: () => re.current,
    row: () => {
      var F;
      return ((F = re.current) == null ? void 0 : F.querySelector('[data-active="1"]')) ?? null;
    }
  });
  ce(() => {
    if (!t) return;
    const F = (W) => {
      var ae, Ie;
      const ye = W.target;
      if (ye && ye.closest("input, textarea, [contenteditable]")) {
        if (A && ye === K.current)
          if (W.key === "Enter") {
            if (W.preventDefault(), W.stopImmediatePropagation(), cn(W)) return;
            Ne();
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
        const fe = W.key === "ArrowDown" ? 1 : -1, le = te < 0 ? fe === 1 ? 0 : be.length - 1 : (te + fe + be.length) % be.length, oe = be[le];
        oe == null || oe.focus({ preventScroll: !0 }), Zn((oe == null ? void 0 : oe.closest("[data-im-row]")) ?? oe, "nearest", re.current);
        return;
      }
      if (W.key === "ArrowLeft" || W.key === "ArrowRight") {
        const _ = ze.activeElement, te = _ == null ? void 0 : _.closest("[data-im-row]");
        if (!te) return;
        W.preventDefault(), W.stopImmediatePropagation();
        const fe = [...te.querySelectorAll('[role="menuitem"]')].slice(1);
        if (fe.length === 0) return;
        const le = _ && te.contains(_) ? fe.indexOf(_) : -1, oe = W.key === "ArrowRight" ? 1 : -1, ke = le < 0 ? 0 : (le + oe + fe.length) % fe.length;
        (Ie = fe[ke]) == null || Ie.focus({ preventScroll: !0 });
        return;
      }
    }, U = (ue == null ? void 0 : ue.ownerDocument) ?? null;
    return U == null || U.addEventListener("keydown", F, { capture: !0 }), () => U == null ? void 0 : U.removeEventListener("keydown", F, { capture: !0 });
  }, [t, A, ue]), ce(() => {
    if (!A) return;
    const F = n.find((ve) => ve.id === A);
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
  }, [A]), ce(() => {
    if (A) {
      const F = n.find((U) => U.id === A);
      F && !V && q(F.name);
    }
  }, [A, n]);
  const Ke = (F, U) => {
    G(null), L(F), q(U);
  }, Ne = () => {
    if (!A) return;
    const F = Q.current.trim(), U = n.some((ye) => ye.id === A);
    if (!F) {
      if (!U) {
        const ye = o(A, F);
        if (typeof ye == "string" && ye) {
          G(ye);
          return;
        }
      }
      L(null), q(""), G(null);
      return;
    }
    const W = o(A, F);
    if (typeof W == "string" && W) {
      G(W);
      return;
    }
    G(null), L(null), q("");
  }, de = () => {
    L(null), q(""), G(null);
  }, he = w || x.replace(/S$/, "").replace(/s$/, ""), Re = !!A && !n.some((F) => F.id === A) && A ? [...n, { id: A, name: "" }] : n;
  return /* @__PURE__ */ R(Wi, { open: t, onOpenChange: (F) => {
    if (F)
      L(null), q(""), G(null);
    else {
      const U = !!A && n.some((W) => W.id === A);
      A && U && V.trim() && o(A, V.trim()), L(null), q(""), G(null);
    }
    (!F || !m) && e(F);
  }, width: "w-80", theme: g, align: b, trigger: S, morph: D, contentClassName: E, children: [
    /* @__PURE__ */ p("div", { className: `shrink-0 ${k.headerText}`, children: x }),
    /* @__PURE__ */ p("div", { ref: I, "data-im-list": !0, onPointerEnter: Pe.engage, onPointerDown: Pe.engage, className: "flex-1 min-h-0 overflow-y-auto scrollbar-custom flex flex-col", children: Re.map((F) => {
      const U = F.id === r, W = A === F.id, ye = W && !n.some((we) => we.id === F.id), ve = F.name.trim() || (ye ? `new ${he}` : "item"), ze = !!F.builtin;
      return /* @__PURE__ */ R(Tt.Fragment, { children: [
        /* @__PURE__ */ p("div", { "data-im-row": F.id, "data-active": U ? "1" : void 0, className: `scroll-my-4 flex items-center gap-1 rounded ${U || W ? k.rowActiveBg : k.rowHoverBg} ${A && !W ? "opacity-40 pointer-events-none" : ""}`, children: W ? /* @__PURE__ */ R(At, { children: [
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
                  Ne();
                }
                we.key === "Escape" && (we.preventDefault(), we.stopPropagation(), de());
              },
              className: "w-full outline-none bg-transparent placeholder:text-current placeholder:opacity-50 ui-touch-editable",
              style: rt ? { ...T, fontSize: "max(16px, 1rem)" } : T
            }
          ) }),
          /* @__PURE__ */ p(
            kt.Item,
            {
              "aria-label": ye ? `Create ${he}` : `Confirm rename ${ve}`,
              title: ye ? `Create ${he}` : `Confirm rename ${ve}`,
              className: `shrink-0 ${k.btnSize} rounded flex items-center justify-center outline-none cursor-pointer ${k.editConfirm}`,
              onSelect: (we) => {
                we.preventDefault(), Ne();
              },
              onTouchStart: () => {
              },
              children: /* @__PURE__ */ p(fr, { className: k.btnIcon, "aria-hidden": !0 })
            }
          ),
          /* @__PURE__ */ p(
            kt.Item,
            {
              "aria-label": ye ? `Cancel new ${he}` : `Cancel rename ${ve}`,
              title: ye ? `Cancel new ${he}` : `Cancel rename ${ve}`,
              className: `shrink-0 ${k.btnSize} rounded flex items-center justify-center outline-none cursor-pointer mr-1 ${k.editCancel}`,
              onSelect: (we) => {
                we.preventDefault(), de();
              },
              onTouchStart: () => {
              },
              children: /* @__PURE__ */ p(Ir, { className: k.btnIcon, "aria-hidden": !0 })
            }
          )
        ] }) : /* @__PURE__ */ R(At, { children: [
          /* @__PURE__ */ p(
            _f,
            {
              item: F,
              isActive: U,
              itemSize: T,
              itemRender: M,
              closeOnSelect: h,
              onSelect: i,
              d: k
            }
          ),
          !ze && /* @__PURE__ */ R(At, { children: [
            /* @__PURE__ */ p(
              kt.Item,
              {
                "aria-label": `Rename ${ve}`,
                title: `Rename ${ve}`,
                className: `shrink-0 ${k.btnSize} rounded flex items-center justify-center outline-none cursor-pointer ${U ? k.btnActive : k.btnBase}`,
                onSelect: (we) => {
                  we.preventDefault(), Ke(F.id, F.name);
                },
                onTouchStart: () => {
                },
                disabled: m,
                children: /* @__PURE__ */ p(td, { className: k.btnIcon, "aria-hidden": !0 })
              }
            ),
            s && /* @__PURE__ */ p(
              kt.Item,
              {
                "aria-label": `Duplicate ${ve}`,
                title: `Duplicate ${ve}`,
                className: `shrink-0 ${k.btnSize} rounded flex items-center justify-center outline-none cursor-pointer ${U ? k.btnActive : k.btnBase}`,
                onSelect: (we) => {
                  we.preventDefault();
                  const O = s(F.id);
                  O && Ke(O, `${F.name} Copy`);
                },
                onTouchStart: () => {
                },
                disabled: m,
                children: /* @__PURE__ */ p(Nl, { className: k.btnIcon, "aria-hidden": !0 })
              }
            ),
            /* @__PURE__ */ p(
              kt.Item,
              {
                "aria-label": `Delete ${ve}`,
                title: `Delete ${ve}`,
                className: `shrink-0 ${k.btnSize} rounded flex items-center justify-center outline-none cursor-pointer mr-1 ${n.length <= C ? k.btnDisabled : U ? k.btnDangerActive : k.btnDanger}`,
                onSelect: (we) => {
                  we.preventDefault(), a(F.id);
                },
                onTouchStart: () => {
                },
                disabled: m || n.length <= C,
                children: /* @__PURE__ */ p(ds, { className: k.btnIcon, "aria-hidden": !0 })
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
    /* @__PURE__ */ R("div", { className: `shrink-0 ${A ? "opacity-40 pointer-events-none" : ""}`, children: [
      d && /* @__PURE__ */ R(At, { children: [
        /* @__PURE__ */ p(kt.Separator, { className: k.separator }),
        /* @__PURE__ */ R(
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
              /* @__PURE__ */ p(Zr, { className: `${k.btnIcon} ${k.icon}` }),
              "Reset to Default"
            ]
          }
        )
      ] }),
      (l || c || u || f) && /* @__PURE__ */ p(kt.Separator, { className: k.separator }),
      l && /* @__PURE__ */ R(
        kt.Item,
        {
          className: `w-full text-left ${k.itemPad} rounded flex items-center gap-2 transition-colors outline-none cursor-pointer select-none ${k.itemDefault} ui-row`,
          onSelect: (F) => {
            F.preventDefault();
            const U = l();
            U && Ke(U, "");
          },
          onTouchStart: () => {
          },
          disabled: m,
          children: [
            /* @__PURE__ */ p(Fo, { className: `${k.btnIcon} ${k.icon}` }),
            "New ",
            he
          ]
        }
      ),
      c && /* @__PURE__ */ R(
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
            /* @__PURE__ */ R("svg", { className: `${k.btnIcon} ${k.icon}`, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", children: [
              /* @__PURE__ */ p("path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" }),
              /* @__PURE__ */ p("polyline", { points: "7 10 12 15 17 10" }),
              /* @__PURE__ */ p("line", { x1: "12", y1: "15", x2: "12", y2: "3" })
            ] }),
            "Import"
          ]
        }
      ),
      u && /* @__PURE__ */ R(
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
            /* @__PURE__ */ R("svg", { className: `${k.btnIcon} ${k.icon}`, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", children: [
              /* @__PURE__ */ p("path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" }),
              /* @__PURE__ */ p("polyline", { points: "17 8 12 3 7 8" }),
              /* @__PURE__ */ p("line", { x1: "12", y1: "3", x2: "12", y2: "15" })
            ] }),
            "Export"
          ]
        }
      ),
      f && /* @__PURE__ */ R(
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
            /* @__PURE__ */ p(ds, { className: `${k.btnIcon} ${k.icon}` }),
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
  const f = _i(), h = Ys(), m = rc(), g = N(!1), b = N(null), y = wf(), x = !!y && d !== void 0, w = y && d !== void 0 ? y.isSelected(d) : a, S = n || (y && d !== void 0 ? !y.canToggle(d) : !1), C = () => {
    S || (y && d !== void 0 ? y.toggle(d) : t());
  }, M = Ko(C, S), { myIndex: D, highlighted: E, pointerMove: k, api: T } = ac({
    label: () => ic(o),
    activate: C,
    disabled: S,
    group: u,
    itemId: d
  }), { query: A } = Bf(), L = A.trim() !== "" && D < 0, V = Kf(), q = u == null ? void 0 : u.trim(), J = !!q && D >= 0 && (D === 0 || ((re = T == null ? void 0 : T.items[D - 1]) == null ? void 0 : re.group) !== q), G = q && y ? ((T == null ? void 0 : T.items) ?? []).filter((ue) => ue.group === q && ue.itemId).map((ue) => ue.itemId).filter((ue) => !y.isDisabled(ue)) : [], Q = y && G.length > 0 ? y.groupState(G) : "none", K = r === "danger" ? f.itemDanger : f.itemDefault;
  return /* @__PURE__ */ R(At, { children: [
    J && /* Sticky wrapper: visual only — header keeps its exact look/hover and
    the Radix Item stays its sibling (keyboard order untouched). */
    /* @__PURE__ */ p("div", { "data-sticky-header": !0, children: /* @__PURE__ */ p(
      "div",
      {
        "data-menu-group": q,
        role: "presentation",
        className: `ui-label shrink-0 select-none font-semibold uppercase tracking-wider ${y && G.length > 0 ? "" : "pointer-events-none"}`,
        style: m,
        children: y && G.length > 0 ? /* @__PURE__ */ R("span", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ p(
            "button",
            {
              type: "button",
              tabIndex: -1,
              "aria-label": `Select all ${q}`,
              onMouseDown: (ue) => ue.preventDefault(),
              onClick: () => y.toggleGroup(G),
              className: "flex shrink-0 cursor-pointer items-center justify-center rounded pointer-events-auto",
              children: /* @__PURE__ */ p(
                Mo,
                {
                  checked: Q === "all",
                  indeterminate: Q === "some",
                  indicator: y.indicator
                }
              )
            }
          ),
          /* @__PURE__ */ p("span", { className: "flex-1 truncate", children: q })
        ] }) : q
      }
    ) }),
    /* @__PURE__ */ R(
      kt.Item,
      {
        ref: b,
        id: V && D >= 0 ? `${V}-opt-${D}` : void 0,
        "data-ei": D >= 0 ? D : void 0,
        ...x ? { role: "menuitemcheckbox", "aria-checked": w } : {},
        style: { ...h, display: L ? "none" : void 0 },
        className: `w-full text-left rounded flex items-center gap-2 outline-none cursor-pointer select-none ${K} ${x ? "" : a ? "ui-item-selected" : ""} ${E ? "ui-item-highlighted" : ""} ${S ? "opacity-30 pointer-events-none" : ""} ${i}`,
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
            ue.preventDefault(), y && d !== void 0 && y.toggle(d);
            return;
          }
          s && ue.preventDefault(), t();
        },
        onClick: M.onClick,
        onPointerDown: M.onPointerDown,
        onPointerUp: M.onPointerUp,
        onPointerCancel: M.onPointerCancel,
        onPointerMove: k,
        onTouchStart: () => {
        },
        disabled: S,
        children: [
          x && /* @__PURE__ */ p(Mo, { checked: w, disabled: S, indicator: y.indicator }),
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
function lc({ id: t, label: e, icon: n, width: r, side: i = "right", children: o, contentClassName: s, touchPresentation: a }) {
  const { chain: l, setChain: c, morph: u, keyboardOpened: d, setKeyboardOpened: f } = Hn(Us), h = l.includes(t), m = a ?? "replace", g = rt && m === "accordion", b = rt && m === "replace", y = l[l.length - 1] === t;
  qs();
  const x = Pf(), w = $r(), S = Oi();
  Hi((w == null ? void 0 : w.ownerDocument) ?? S);
  const C = N(null), M = N(null), D = N(null), E = N(null), k = N(0), T = N(0), A = N(null), L = N(null), [V, q] = se(h), [J, G] = se(!1), Q = !h && V;
  ce(() => {
    h && q(!0);
  }, [h]), ce(() => () => {
    L.current != null && window.clearTimeout(L.current), L.current = null;
  }, []);
  const K = () => c((_) => {
    const te = _.indexOf(t);
    return te >= 0 ? _.slice(0, te) : _;
  }), re = (_, te) => {
    var ht;
    const fe = (ht = C.current) == null ? void 0 : ht.ownerDocument;
    if (!fe) return;
    let le = 0;
    const oe = () => {
      fe.removeEventListener("click", ke, !0), fe.removeEventListener("pointerdown", it, !0), le && window.clearTimeout(le);
    }, ke = (We) => {
      if (Math.hypot(We.clientX - _, We.clientY - te) > 14) {
        oe();
        return;
      }
      const H = We.target;
      if (H != null && H.closest('[role="menuitem"]')) {
        oe();
        return;
      }
      We.preventDefault(), We.stopImmediatePropagation(), oe();
    }, it = () => oe();
    fe.addEventListener("click", ke, !0), fe.addEventListener("pointerdown", it, !0), le = window.setTimeout(oe, 600);
  }, ue = () => {
    if (b && Yr(u)) {
      const _ = M.current, te = E.current;
      if (_ && te && _.isConnected && te.isConnected) {
        const fe = _.getBoundingClientRect();
        delete te.dataset.submenuOpen, delete te.dataset.submenuInert, _.style.visibility = "hidden", No(T, te, fe);
      }
    }
    K();
  }, xe = _o(), I = Gs(), Pe = N(I);
  Pe.current = I;
  const Ke = N(null);
  ce(() => {
    var te;
    const _ = {
      label: e,
      activate: () => {
        f(t), c((fe) => fe.includes(t) ? fe : [...fe, t]);
      },
      submenu: !0
    };
    return Ke.current = _, (te = Pe.current) == null ? void 0 : te.register(_);
  }, []);
  const Ne = I && Ke.current ? I.items.indexOf(Ke.current) : -1, de = Ne >= 0 && Ne === I.highlightedIndex, he = ee(() => {
    const _ = C.current;
    if (!_) return null;
    const te = _.getBoundingClientRect();
    return { left: te.left, top: te.top, width: te.width, height: te.height };
  }, []), Te = Bi({
    visible: h,
    /* Replace owns the transition (FLIP via playRectMorph on both edges);
       the generic scale/fade would fight it. Desktop side flyouts keep it. */
    morph: u && !b,
    anchor: he,
    onClosed: () => q(!1)
  }), Re = N(() => {
  }), F = N(() => {
  }), U = N(() => {
  });
  Js(h && y, xe, Re, {
    onCloseSub: () => {
      ue(), I && Ne >= 0 && I.setHighlighted(Ne, "keyboard");
    }
  });
  const W = N(d);
  W.current = d, ce(() => {
    h && (W.current === t ? (xe.setHighlighted(0, "keyboard"), requestAnimationFrame(() => {
      var _;
      return (_ = M.current) == null ? void 0 : _.focus();
    }), f(null)) : xe.setHighlighted(-1, "keyboard"));
  }, [h]), Qs(h, F), Xs(h, xe, Re, M, !y, U), ce(() => {
    if (!g || !h) return;
    const _ = C.current, te = (_ == null ? void 0 : _.closest("[data-submenu-panel]")) ?? (_ == null ? void 0 : _.closest('[role="menu"]'));
    if (te)
      return te.dataset.submenuOpen = "accordion", () => {
        delete te.dataset.submenuOpen;
      };
  }, [g, h]);
  const [ye, ve] = se(null);
  at(() => {
    const _ = M.current;
    if (!_) return;
    const te = () => {
      const oe = D.current;
      if (!oe) {
        _.style.removeProperty("--ui-submenu-sticky-top");
        return;
      }
      const ke = getComputedStyle(oe), it = (parseFloat(ke.top) || 0) + oe.getBoundingClientRect().height + (parseFloat(ke.marginBottom) || 0);
      _.style.setProperty("--ui-submenu-sticky-top", `${Math.max(0, it)}px`);
    };
    te();
    const fe = D.current;
    if (!fe) return () => {
      _.style.removeProperty("--ui-submenu-sticky-top");
    };
    const le = new ResizeObserver(te);
    return le.observe(fe), () => {
      le.disconnect(), _.style.removeProperty("--ui-submenu-sticky-top");
    };
  }, [h, ye, J]), ce(() => {
    if (!h || !J) return;
    const _ = M.current;
    if (_)
      return Ks(_);
  }, [h, J, ye]), at(() => {
    if (!h || !rt || g) {
      ve(null);
      return;
    }
    const _ = C.current, te = _ == null ? void 0 : _.closest('[role="menu"]');
    if (!_ || !te) return;
    E.current = te;
    const fe = _.getBoundingClientRect(), le = te.getBoundingClientRect(), oe = parseInt(getComputedStyle(te).zIndex, 10) || 0;
    ve({
      presentation: "replace",
      sideOffset: le.left - fe.right,
      alignOffset: le.top - fe.top,
      width: le.width,
      childZ: oe + 2
    }), te.dataset.submenuOpen = "replace", M.current && Yr(u) && (M.current.style.visibility = "hidden");
    const ke = window.setTimeout(() => {
      te.isConnected && (te.dataset.submenuInert = "replace");
    }, 320);
    return () => {
      window.clearTimeout(ke), delete te.dataset.submenuOpen, delete te.dataset.submenuInert, E.current === te && (E.current = null);
    };
  }, [h, m]), at(() => {
    if (!h || !b || !ye || !J || !Yr(u)) return;
    const _ = M.current, te = E.current;
    if (!_ || !te) return;
    _.style.visibility = "hidden";
    let fe = 0, le = 0;
    return fe = requestAnimationFrame(() => {
      le = requestAnimationFrame(() => {
        if (!_.isConnected || !te.isConnected) return;
        const oe = te.getBoundingClientRect();
        !oe.width || !oe.height || (_.style.visibility = "visible", No(k, _, oe));
      });
    }), () => {
      cancelAnimationFrame(fe), cancelAnimationFrame(le);
    };
  }, [h, b, ye, J]), Tt.useLayoutEffect(() => {
    var te;
    if (!h || xe.highlightedIndex < 0 || xe.pointerDriven) return;
    const _ = (te = M.current) == null ? void 0 : te.querySelector(`[data-ei="${xe.highlightedIndex}"]`);
    Zn(_, "nearest", M.current);
  }, [h, xe.highlightedIndex, xe.pointerDriven]);
  const ze = N(null), we = ee((_) => {
    var te;
    if (_) {
      _.addEventListener("keydown", Re.current, { capture: !0 }), _.addEventListener("wheel", F.current, { passive: !1 });
      const fe = _.ownerDocument;
      ze.current = fe, fe.addEventListener("keydown", U.current, { capture: !0 });
    } else
      (te = ze.current) == null || te.removeEventListener("keydown", U.current, { capture: !0 }), ze.current = null;
    M.current = _, G(!!_), Te(_);
  }, [Te]), O = Ct(), be = { padding: `${ne(8, 12, O)}px ${ne(12, 16, O)}px`, fontSize: ne(12, 14, O) }, ae = `w-full text-left rounded flex items-center gap-2 outline-none cursor-pointer select-none justify-between ui-item${de ? " ui-item-highlighted" : ""}${Q ? " ui-sub-closing" : ""}`, Ie = `ui-menu rounded-lg shadow-xl z-[210] p-1 flex flex-col select-none max-h-[min(85vh,calc(100dvh-16px))] overflow-y-auto min-w-0 scrollbar-custom ${r || "w-48"} ${s || ""}`;
  return /* @__PURE__ */ R(kt.Sub, { open: h || V, onOpenChange: (_) => c((te) => {
    if (!_) {
      const fe = te.indexOf(t);
      return fe >= 0 ? te.slice(0, fe) : te;
    }
    return te.includes(t) ? te : [...te, t];
  }), children: [
    /* @__PURE__ */ R(
      kt.SubTrigger,
      {
        ref: C,
        "data-ei": Ne >= 0 ? Ne : void 0,
        "data-submenu-header": rt ? "true" : void 0,
        style: be,
        className: ae,
        onTouchStart: () => {
        },
        onPointerMove: (_) => {
          const te = Ho(_.nativeEvent);
          I && Ne >= 0 && te && I.setHighlighted(Ne, "pointer"), te && _.defaultPrevented && _.pointerType !== "touch" && !h && !g && L.current == null && (L.current = window.setTimeout(() => {
            L.current = null, f(null), c((fe) => fe.includes(t) ? fe : [...fe, t]);
          }, 100));
        },
        onPointerLeave: () => {
          L.current != null && (window.clearTimeout(L.current), L.current = null);
        },
        onPointerDown: (_) => {
          _.pointerType === "pen" ? (_.preventDefault(), c((te) => h ? te.slice(0, te.indexOf(t)) : [...te, t])) : b && _.pointerType === "touch" && (A.current = { x: _.clientX, y: _.clientY });
        },
        onPointerUp: (_) => {
          if (!b || _.pointerType !== "touch") return;
          const te = A.current;
          A.current = null, !(!te || h) && (Math.hypot(_.clientX - te.x, _.clientY - te.y) > 8 || (f(null), re(_.clientX, _.clientY), c((fe) => fe.includes(t) ? fe : [...fe, t])));
        },
        onPointerCancel: () => {
          A.current = null;
        },
        onClick: (_) => {
          if (_l(_.currentTarget, _)) {
            _.preventDefault();
            return;
          }
          !g || !h || (_.preventDefault(), _.stopPropagation(), ue());
        },
        children: [
          i === "left" && /* @__PURE__ */ p(Ci, { className: "w-3 h-3 ui-icon rotate-180 order-first" }),
          /* @__PURE__ */ R("span", { className: "flex items-center gap-2", children: [
            n && /* @__PURE__ */ p("span", { className: "ui-icon shrink-0", children: n }),
            e
          ] }),
          i === "right" && /* @__PURE__ */ p(Ci, { className: "w-3 h-3 ui-icon" })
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
        className: Ie,
        align: ye ? "start" : void 0,
        sideOffset: ye ? ye.sideOffset : 8,
        alignOffset: ye ? ye.alignOffset : -4,
        collisionPadding: 8,
        style: ye ? { width: ye.width, zIndex: ye.childZ } : void 0,
        onPointerLeave: xe.pointerLeave,
        onFocusOutside: (_) => {
          const te = _.target, fe = M.current;
          if (!te || !fe) return;
          const le = te.closest('[role="menu"], [data-radix-menu-content], [data-radix-popper-content-wrapper]');
          if (!le) return;
          if (fe.contains(te) || fe.contains(le)) {
            _.preventDefault();
            return;
          }
          const oe = le.getAttribute("aria-labelledby"), ke = oe ? te.ownerDocument.getElementById(oe) : null;
          ke && fe.contains(ke) && _.preventDefault();
        },
        children: /* @__PURE__ */ R(ji.Provider, { value: xe, children: [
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
                  icon: /* @__PURE__ */ p(Ml, { className: "h-3.5 w-3.5 shrink-0" }),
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
const zr = 8, rb = ({ open: t, x: e, y: n, onClose: r, children: i, containerRef: o, label: s = "Context menu", theme: a, morph: l = !0 }) => {
  const c = nn(), u = a ? { theme: a, attrs: { "data-theme": a } } : c ? Vl(void 0, c) : { theme: "light", attrs: { "data-theme": "light" } }, { theme: d } = u, f = Ct(), h = ne(12, 14, f), m = N(null), g = Fi(), [b, y] = se(!1), [x, w] = se([]), [S, C] = se(null), M = _o();
  Hi((g == null ? void 0 : g.document) ?? null, t ? { x: e, y: n } : null), ce(() => {
    if (t)
      return M.setHighlighted(-1, "keyboard"), Wl(r);
  }, [t, r]);
  const D = N({ left: e, top: n });
  t && (D.current = { left: e, top: n });
  const E = ee(() => ({ left: D.current.left, top: D.current.top, width: 0, height: 0 }), []), k = Bi({
    visible: !0,
    morph: l,
    anchor: E,
    cloneOnUnmount: !0
  }), T = N(() => {
  }), A = N(() => {
  }), L = N(() => {
  });
  Js(t, M, T), at(() => {
    if (!t || M.highlightedIndex < 0 || M.pointerDriven) return;
    const Q = m.current;
    Zn(
      Q == null ? void 0 : Q.querySelector(`[data-ei="${M.highlightedIndex}"]`),
      "nearest",
      Q
    );
  }, [t, M.highlightedIndex, M.pointerDriven]), Qs(t, A), Xs(t, M, T, m, x.length > 0, L);
  const V = N(null), q = ee((Q) => {
    var K;
    if (Q) {
      Q.addEventListener("keydown", T.current, { capture: !0 }), Q.addEventListener("wheel", A.current, { passive: !1 });
      const re = Q.ownerDocument;
      V.current = re, re.addEventListener("keydown", L.current, { capture: !0 });
    } else
      (K = V.current) == null || K.removeEventListener("keydown", L.current, { capture: !0 }), V.current = null;
    m.current = Q, y(!!Q), k(Q);
  }, [k]), [J, G] = se(null);
  return at(() => {
    var F;
    if (!t || !b || !m.current) return;
    const Q = m.current, K = Q.offsetWidth, re = Q.offsetHeight, ue = g ?? null, I = (ue ? Mr(ue) : { usable: { x: 0, y: 0, width: 0, height: 0 } }).usable, Pe = (F = o == null ? void 0 : o.current) == null ? void 0 : F.getBoundingClientRect(), Ke = Pe ? Math.min(Pe.right, I.x + I.width) : I.x + I.width, Ne = Pe ? Math.min(Pe.bottom, I.y + I.height) : I.y + I.height, de = Pe ? Math.max(Pe.left, I.x) : I.x, he = Pe ? Math.max(Pe.top, I.y) : I.y;
    let Te = Math.max(he + zr, D.current.top), Re = Math.max(de + zr, D.current.left);
    Re + K > Ke && (Re = Math.max(de + zr, Ke - K - zr)), Te + re > Ne && (Te = Math.max(he + zr, Ne - re - zr)), G({ left: Re, top: Te });
  }, [t, b, e, n, o]), t ? /* @__PURE__ */ R(kt.Root, { open: t, onOpenChange: (Q) => {
    Q || r();
  }, modal: !1, children: [
    /* @__PURE__ */ p(kt.Trigger, { asChild: !0, children: /* @__PURE__ */ p("span", { style: { position: "fixed", inset: 0 }, "aria-hidden": "true" }) }),
    /* @__PURE__ */ p(kt.Portal, { children: /* @__PURE__ */ p(Ws.Provider, { value: d, children: /* @__PURE__ */ p(Vs.Provider, { value: u.attrs, children: /* @__PURE__ */ p(Us.Provider, { value: { chain: x, setChain: w, morph: l, keyboardOpened: S, setKeyboardOpened: C }, children: /* @__PURE__ */ p(ji.Provider, { value: M, children: /* @__PURE__ */ p(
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
}, ib = ({ onClick: t, variant: e = "default", icon: n, disabled: r = !1, selected: i = !1, trailing: o, children: s }) => {
  const a = Ct(), l = { padding: `${ne(8, 12, a)}px ${ne(12, 16, a)}px`, fontSize: ne(12, 14, a) }, c = Gs(), u = N(c);
  u.current = c;
  const d = N(null), f = jl();
  ce(() => {
    var b;
    const g = { label: ic(s), activate: () => {
      r || t();
    } };
    return d.current = g, (b = u.current) == null ? void 0 : b.register(g);
  }, []);
  const h = c && d.current ? c.items.indexOf(d.current) : -1, m = !r && h >= 0 && h === c.highlightedIndex;
  return /* @__PURE__ */ R(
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
        !r && c && h >= 0 && Ho(g.nativeEvent) && c.setHighlighted(h, "pointer");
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
}, ob = () => /* @__PURE__ */ p(kt.Separator, { className: "ui-sep my-1" }), sb = (t) => /* @__PURE__ */ p(lc, { ...t, width: t.width || "min-w-[180px]!", contentClassName: "z-[10000]" }), yt = 8, cc = "[data-modal-stack]", vo = 0.94;
function Ra({
  iconSize: t,
  boxSize: e,
  marginY: n,
  marginRight: r
}) {
  return /* @__PURE__ */ p(
    gr.Close,
    {
      "data-modal-close": !0,
      "aria-label": "Close",
      title: "Close",
      style: { width: e, height: e, marginTop: n, marginBottom: n, marginRight: r },
      className: "cursor-pointer inline-flex items-center justify-center shrink-0 rounded-md text-[color:var(--ui-modal-muted)] hover:text-[color:var(--ui-modal-title)] transition-colors",
      children: /* @__PURE__ */ p(Ir, { "aria-hidden": "true", style: { width: t, height: t } })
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
function Wf(t, e, n) {
  const r = ++t.current;
  e.style.transition = "none", e.style.transformOrigin = "center", e.style.transform = `scale(${vo})`, e.getBoundingClientRect(), requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      t.current === r && (e.style.transition = `transform ${ln}ms ${dr}`, e.style.transform = "none", window.setTimeout(() => {
        t.current === r && (e.style.transition = "", e.style.transform = "", e.style.transformOrigin = "", n());
      }, ln + 60));
    });
  });
}
function Ia(t, e, n) {
  const r = ++t.current, i = e.getBoundingClientRect(), o = 1 - vo, s = { left: i.left + i.width * o / 2, top: i.top + i.height * o / 2, width: i.width * vo, height: i.height * vo };
  e.style.transition = `transform ${ln}ms ${dr}, opacity 170ms ease`, e.style.transformOrigin = "0 0", e.style.transform = zl(i, s), e.style.opacity = "0", window.setTimeout(() => {
    t.current === r && (e.style.visibility = "hidden", n(), requestAnimationFrame(() => {
      t.current !== r || e.isConnected || (e.style.transition = "", e.style.transform = "", e.style.transformOrigin = "", e.style.opacity = "", e.style.visibility = "");
    }));
  }, ln + 60);
}
function Zo(t) {
  const e = t.parentNode;
  return e ? Array.from(e.children).filter((n) => wn(n) && n !== t && n.matches(cc) && (n.compareDocumentPosition(t) & Node.DOCUMENT_POSITION_FOLLOWING) !== 0).filter((n) => n.getAttribute("data-state") === "open") : [];
}
function ro(t) {
  const e = t.parentNode;
  return e ? Array.from(e.children).filter((n) => wn(n) && n !== t && n.matches(cc) && (n.compareDocumentPosition(t) & Node.DOCUMENT_POSITION_PRECEDING) !== 0).filter((n) => n.getAttribute("data-state") === "open") : [];
}
function Eo({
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
  const b = nn(), y = Fs(
    { mode: h, accent: g, surface: m, context: "surface" },
    b
  ), x = y.mode, w = y.surface, S = y.accent, C = N(null), M = N(null), D = N(null), E = Ct(), k = ne(20, 24, E), T = ne(10, 12, E), A = ne(12, 14, E), L = ne(14, 16, E), V = ne(20, 24, E), q = ne(20, 24, E), J = ne(20, 24, E), G = ne(14, 16, E), Q = ne(16, 20, E), K = ne(36, 44, E), re = -(K - Math.round(A * 1.42)) / 2, ue = -(K - Math.round(L * 1.42)) / 2, xe = -(K - G) / 2, I = -(K - Q) / 2, Pe = ne(10, 12, E), Ke = ne(12, 14, E), Ne = ne(8, 10, E), de = ne(4, 6, E), he = { padding: `${T}px ${k}px` }, Te = { fontSize: A }, Re = { padding: `${q}px ${V}px 16px ${V}px` }, F = { fontSize: L }, U = { padding: `0 ${V}px 16px` }, W = { padding: `${J}px ${V}px` }, ye = { fontSize: Pe, padding: `${de}px ${Ne}px` }, [ve, ze] = se(!1), we = N(null), O = ee((z) => {
    C.current = z, z && (we.current = z), ze(z !== null);
  }, []), be = $r(), ae = Fi(), Ie = N(ae);
  Ie.current = ae;
  const _ = N(null), te = N(!1), [fe, le] = se(null), oe = N(null), ke = N(!1), it = N(!1), ht = N(0), We = N({ w: 0, h: 0 }), H = N(!1), [pe, _e] = se(!1), [Fe, He] = se(!1), Gt = N(0), wt = N(!1), [rn, Lt] = se(!1), Pt = N(l);
  Pt.current = l;
  const nt = N(!1), Kt = N(!1), Ze = () => {
    Kt.current = !0, _e(!0);
  }, Ot = () => {
    Kt.current = !1, _e(!1);
  };
  ce(() => {
    t || (le(null), H.current = !1, ke.current = !1, He(!1));
  }, [t]), at(() => {
    if (t && !te.current) {
      const z = Ie.current ?? (typeof window < "u" ? window : null), Se = (z == null ? void 0 : z.document) ?? (typeof document < "u" ? document : null);
      Se && (we.current = null, _.current = Vd(Se, C.current));
    }
    te.current = t;
  }, [t]);
  const kn = ee((z) => {
    z.preventDefault();
    const Se = _.current;
    if (!Se) return;
    const Ae = we.current;
    Ae && (Ae.isConnected || (_.current = null, Yd(Se, Ae)));
  }, []);
  at(() => {
    if (!t || H.current || !ve || !C.current) return;
    H.current = !0;
    const z = C.current.getBoundingClientRect(), Se = Ie.current ?? null, Ae = (Se == null ? void 0 : Se.innerWidth) ?? 0, Ce = rr(Se);
    le({
      left: Math.max(yt, Math.min((Ae - z.width) / 2, Ae - z.width - yt)),
      top: Math.max(Ce.top + yt, Math.min(Ce.top + (Ce.height - z.height) / 2, Ce.bottom - z.height - yt))
    });
  }, [t, ve]), at(() => {
    if (!t || !ve || !l || Or() || !C.current) return;
    const z = C.current, Se = Zo(z), Ae = Se[Se.length - 1];
    Ze(), Ae ? No(Gt, z, Ae.getBoundingClientRect(), Ot) : Wf(Gt, z, Ot);
  }, [t, ve]);
  const pt = ee(() => {
    if (!d || wt.current) return;
    const z = C.current, Se = !!z && Zo(z).length > 0;
    if (!z || !l || Or() || Se) {
      e();
      return;
    }
    wt.current = !0, Lt(!0), nt.current = !0, Ze(), Ia(Gt, z, () => {
      wt.current = !1, Lt(!1), Ot(), e();
    });
  }, [l, e, d]), Jt = ee(() => {
    const z = C.current;
    if (!z || nt.current || !Pt.current || Or() || Zo(z).length > 0) return;
    const Se = z.ownerDocument, Ae = z.cloneNode(!0);
    Ae.removeAttribute("data-modal-stack"), Ae.removeAttribute("data-state"), Ae.removeAttribute("role"), Ae.removeAttribute("data-aria-hidden"), Ae.removeAttribute("tabindex"), Ae.setAttribute("aria-hidden", "true"), Ae.style.pointerEvents = "none", Se.body.appendChild(Ae), Ia({ current: 0 }, Ae, () => {
      Ae.isConnected && Ae.remove();
    });
  }, []);
  at(() => () => Jt(), [Jt]);
  const Xt = N(t);
  at(() => {
    const z = Xt.current;
    Xt.current = t, z && !t && Jt();
  }, [t, ve, Jt]), ce(() => {
    if (!t || !ve || !l || !C.current) return;
    const z = C.current, Se = z.parentNode;
    if (!Se) return;
    let Ae = 0, Ce = null, Ue = !1;
    const lt = () => {
      Ae = 0;
      const Je = ro(z);
      if (Je.length > 0)
        z.style.opacity = "", z.style.pointerEvents = "", Ce = Je[Je.length - 1].getBoundingClientRect(), Ue = !0, Ae = requestAnimationFrame(lt);
      else if (Ue) {
        Ue = !1, Ce && !Or() && (Ze(), No(Gt, z, Ce, Ot)), Ce = null;
        const Xe = Ie.current ?? null;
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
  }, [t, ve]), ce(() => {
    if (!ve || !l || Or() || !C.current) return;
    const z = C.current;
    let Se = Math.round(z.getBoundingClientRect().height), Ae = !1;
    const Ce = new ResizeObserver(() => {
      if (!z.isConnected) return;
      const Ue = Math.round(z.getBoundingClientRect().height);
      if (!Ae) {
        Ae = !0, Se = Ue;
        return;
      }
      if (Math.abs(Ue - Se) < 1) return;
      if (oe.current || wt.current || ro(z).length > 0) {
        Se = Ue;
        return;
      }
      if (Kt.current) return;
      const lt = Se;
      Se = Ue, Ze();
      const ft = z.getBoundingClientRect(), Je = rr(Ie.current ?? null), Xe = !ke.current && !it.current, Rt = Xe ? Je.top + (Je.height - lt) / 2 : ft.top, B = Xe ? Je.top + (Je.height - Ue) / 2 : ft.top;
      z.style.transition = "none", z.style.height = `${lt}px`, Xe && (z.style.top = `${Rt}px`), M.current && (M.current.style.overflow = "hidden"), z.getBoundingClientRect(), requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          z.style.height === `${lt}px` && (z.style.transition = `height ${ln}ms ${dr}${Xe ? `, top ${ln}ms ${dr}` : ""}`, z.style.height = `${Ue}px`, Xe && (z.style.top = `${B}px`), window.setTimeout(() => {
            z.style.height === `${Ue}px` && (z.style.transition = "", z.style.height = "", M.current && (M.current.style.overflow = ""), Xe && le({ left: ft.left, top: B }), Ot());
          }, ln + 60));
        });
      });
    });
    return Ce.observe(z), () => Ce.disconnect();
  }, [ve]), ce(() => {
    if (!ve || !C.current || l && !Or()) return;
    const z = C.current, Se = new ResizeObserver(() => {
      if (!z.isConnected || oe.current || wt.current || it.current || ro(z).length > 0) return;
      const Ae = Ie.current ?? null, Ce = rr(Ae), Ue = (Ae == null ? void 0 : Ae.innerWidth) ?? 0, lt = z.getBoundingClientRect(), ft = Math.max(Ce.top + yt, Math.min(lt.top, Ce.bottom - lt.height - yt)), Je = Math.max(yt, Math.min(lt.left, Ue - lt.width - yt));
      (Math.abs(ft - lt.top) > 0.5 || Math.abs(Je - lt.left) > 0.5) && le({ left: Je, top: ft });
    });
    return Se.observe(z), () => Se.disconnect();
  }, [ve, l]);
  const j = ee(() => {
    const z = C.current;
    if (!z) return null;
    const Se = z.getBoundingClientRect();
    return { left: Se.left, top: Se.top, width: Se.width, height: Se.height };
  }, []), Y = ee((z, Se) => {
    const Ae = Ie.current ?? null, Ce = (Ae == null ? void 0 : Ae.innerWidth) ?? 0, Ue = rr(Ae), lt = j(), ft = lt ? lt.width : Math.min(Ce - yt * 2, 576), Je = lt ? lt.height : Math.min(Ue.height - yt * 2, 400);
    return {
      left: Math.max(yt, Math.min(z, Ce - ft - yt)),
      top: Math.max(Ue.top + yt, Math.min(Se, Ue.bottom - Je - yt))
    };
  }, [j]);
  ce(() => {
    if (!t) return;
    const z = Ie.current ?? null, Se = (z == null ? void 0 : z.visualViewport) ?? null;
    if (!z || !Se) return;
    const Ae = 120;
    it.current = !1, We.current = { w: z.innerWidth, h: z.innerHeight };
    let Ce = 0;
    const Ue = () => {
      if (wt.current || oe.current) return;
      const ft = (z == null ? void 0 : z.innerHeight) ?? 0, Je = (z == null ? void 0 : z.innerWidth) ?? 0, Rt = rr(z).height < ft - Ae, B = ft < We.current.h - Ae && Je === We.current.w;
      Rt || B ? (it.current = !0, ht.current && (clearTimeout(ht.current), ht.current = 0)) : ht.current || (ht.current = (z == null ? void 0 : z.setTimeout(() => {
        it.current = !1, ht.current = 0, He(!1);
      }, 600)) ?? 0), He(it.current), !Ce && (Ce = requestAnimationFrame(() => {
        var Ve;
        Ce = 0;
        const $e = C.current;
        if (!$e) return;
        const Be = rr(Ie.current ?? null), ot = $e.getBoundingClientRect(), Qe = ((Ve = Ie.current) == null ? void 0 : Ve.innerWidth) ?? 0, tt = (z == null ? void 0 : z.innerHeight) ?? 0, Ht = Be.height < tt - Ae || tt < We.current.h - Ae && (z == null ? void 0 : z.innerWidth) === We.current.w;
        We.current = { w: (z == null ? void 0 : z.innerWidth) ?? 0, h: tt };
        const vt = ot.top >= Be.top + yt && ot.bottom <= Be.bottom - yt, en = () => {
          le({
            left: Math.max(yt, Math.min((Qe - ot.width) / 2, Qe - ot.width - yt)),
            top: Math.max(Be.top + yt, Math.min(Be.top + (Be.height - ot.height) / 2, Be.bottom - ot.height - yt))
          });
        };
        if (Ht && !rt) {
          if (ke.current) {
            vt || le(Y(ot.left, ot.top));
            return;
          }
          if (vt) return;
          en();
          return;
        }
        if (!it.current) {
          if (ke.current) {
            vt || le(Y(ot.left, ot.top));
            return;
          }
          vt || en();
        }
      }));
    };
    Se.addEventListener("resize", Ue), Se.addEventListener("scroll", Ue);
    const lt = () => {
      wt.current || oe.current || Ce || (Ce = requestAnimationFrame(() => {
        Ce = 0;
        const ft = C.current;
        if (!ft) return;
        const Je = Ie.current ?? null, Xe = rr(Je), Rt = (Je == null ? void 0 : Je.innerWidth) ?? 0, B = ft.getBoundingClientRect();
        if (ke.current) {
          le(Y(B.left, B.top));
          return;
        }
        le({
          left: Math.max(yt, Math.min((Rt - B.width) / 2, Rt - B.width - yt)),
          top: Math.max(Xe.top + yt, Math.min(Xe.top + (Xe.height - B.height) / 2, Xe.bottom - B.height - yt))
        });
      }));
    };
    return z.addEventListener("orientationchange", lt), () => {
      Se.removeEventListener("resize", Ue), Se.removeEventListener("scroll", Ue), z.removeEventListener("orientationchange", lt), Ce && cancelAnimationFrame(Ce), ht.current && clearTimeout(ht.current);
    };
  }, [t, Y]);
  const Me = ee((z) => {
    if (z.target.closest("button")) return;
    ke.current = !0;
    const Se = j();
    Se && (le(Y(Se.left, Se.top)), oe.current = { startX: z.clientX, startY: z.clientY, posX: Se.left, posY: Se.top }, z.target.setPointerCapture(z.pointerId));
  }, [j, Y]), et = ee((z) => {
    const Se = oe.current;
    Se && (z.preventDefault(), le(Y(Se.posX + z.clientX - Se.startX, Se.posY + z.clientY - Se.startY)));
  }, [Y]), dt = ee(() => {
    oe.current = null;
  }, []), Nt = oe.current !== null, Ye = ee(() => {
    ke.current = !1;
    const z = Ie.current ?? null, Se = rr(z), Ae = (z == null ? void 0 : z.innerWidth) ?? 0, Ce = C.current, Ue = Ce ? Ce.getBoundingClientRect() : { width: 0, height: 0 };
    le({
      left: Math.max(yt, Math.min((Ae - Ue.width) / 2, Ae - Ue.width - yt)),
      top: Math.max(Se.top + yt, Math.min(Se.top + (Se.height - Ue.height) / 2, Se.bottom - Ue.height - yt))
    });
  }, []), qe = N(0), mt = ee(() => {
    const z = Date.now();
    z - qe.current < 300 ? (qe.current = 0, Ye()) : qe.current = z;
  }, [Ye]), zt = fe !== null, Zt = zt ? "" : "left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2", qt = `${i ? `${i} w-full` : "max-w-xl w-full"}`, [gt, Qt] = se(null);
  ce(() => {
    if (!t || u !== "visible-if-needed") {
      Qt(null);
      return;
    }
    const z = Ie.current ?? null;
    if (z)
      return Kl(z, (Se) => {
        Qt((Ae) => {
          const Ce = Math.max(0, Math.floor(Se.usable.height - yt * 2));
          return Ae === Ce ? Ae : Ce;
        });
      });
  }, [t, u]);
  const On = u === "visible-if-needed", Ln = On ? gt ?? (() => {
    const z = Ie.current ?? null;
    return z ? Math.max(0, Math.floor(Mr(z).usable.height - yt * 2)) : 0;
  })() : null, Wn = {
    ...zt ? { left: fe.left, top: fe.top } : {},
    width: `min(100%, calc(100dvw - ${yt * 2}px))`,
    /* Keyboard up: legacy modals drop the max-height clamp and keep natural
       size; fit opt-ins cap to the visible usable frame. */
    ...On ? { maxHeight: `${Ln}px`, overflowY: "auto" } : Fe ? {} : { maxHeight: `calc(100dvh - ${yt * 2}px)` }
  }, gn = ee((z) => {
    if (z.key !== "Enter" || z.shiftKey || z.metaKey || z.ctrlKey || z.altKey) return;
    const Se = z.target, Ae = D.current;
    if (!(!!Se.closest("[data-modal-close]") || !!Ae && Ae.contains(Se) && !!Se.closest('button, a, [role="button"]')) && Se.closest('input, textarea, select, button, a, [contenteditable], [role="button"], [role="menuitem"], [role="option"], [role="radio"], [role="checkbox"]') || document.querySelector('[data-radix-menu-content][data-state="open"], [data-radix-popper-content-wrapper][data-state="open"]') || !Ae) return;
    const Ue = Array.from(Ae.querySelectorAll("button[data-modal-confirm]")), lt = Ue.length > 0 ? Ue : Array.from(Ae.querySelectorAll("button")), ft = lt[lt.length - 1];
    !ft || ft.disabled || (z.preventDefault(), ft.click());
  }, []);
  return /* @__PURE__ */ p(Bs, { theme: y, children: /* @__PURE__ */ p(gr.Root, { open: t, onOpenChange: (z) => {
    z || pt();
  }, children: /* @__PURE__ */ R(gr.Portal, { container: be ?? void 0, children: [
    /* @__PURE__ */ p(
      gr.Overlay,
      {
        className: `ui-modal-overlay fixed inset-0 z-[9999]${rn ? " ui-modal-overlay-closing" : ""}`,
        style: { touchAction: "manipulation" },
        onTouchEnd: (z) => {
          document.querySelector('[data-radix-menu-content][data-state="open"], [data-radix-popper-content-wrapper][data-state="open"]') || (z.preventDefault(), f && pt());
        }
      }
    ),
    /* @__PURE__ */ R(
      gr.Content,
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
        "data-accent": S,
        "data-surface": w,
        className: `ui-modal fixed z-[10000] bg-[var(--ui-modal-bg)] border border-[color:var(--ui-modal-border)] rounded-lg shadow-xl overflow-hidden flex flex-col focus:outline-none ${Zt} ${qt}`,
        style: { touchAction: "manipulation", colorScheme: x, ...Object.keys(Wn).length > 0 ? Wn : {} },
        children: [
          c ? /* @__PURE__ */ R(
            "div",
            {
              style: Re,
              className: `flex items-center justify-between ${Nt ? "cursor-grabbing" : "cursor-grab"}`,
              "data-testid": "modal-header",
              onPointerDown: (z) => {
                pe || Me(z);
              },
              onPointerMove: et,
              onPointerUp: dt,
              onClick: mt,
              children: [
                /* @__PURE__ */ p(gr.Title, { style: F, className: "font-bold text-[color:var(--ui-modal-title)] truncate", children: n }),
                d && /* @__PURE__ */ p(
                  Ra,
                  {
                    iconSize: Q,
                    boxSize: K,
                    marginY: ue,
                    marginRight: I
                  }
                )
              ]
            }
          ) : /* @__PURE__ */ R(
            "div",
            {
              style: he,
              className: `ui-modal-header flex items-center justify-between border-b border-[color:var(--ui-modal-header-border)] shrink-0 bg-[var(--ui-modal-header-bg)] ${Nt ? "cursor-grabbing" : "cursor-grab"}`,
              "data-testid": "modal-header",
              onPointerDown: (z) => {
                pe || Me(z);
              },
              onPointerMove: et,
              onPointerUp: dt,
              onClick: mt,
              children: [
                /* @__PURE__ */ R("div", { className: "flex items-center gap-2 min-w-0", children: [
                  r && /* @__PURE__ */ p("span", { className: "text-[color:var(--ui-modal-icon)] shrink-0", children: r }),
                  /* @__PURE__ */ p(gr.Title, { style: Te, className: "font-bold text-[color:var(--ui-modal-title)] truncate", children: n })
                ] }),
                /* @__PURE__ */ R("div", { className: "flex items-center gap-2", children: [
                  a && /* @__PURE__ */ R("button", { onClick: a, style: ye, className: "cursor-pointer flex items-center gap-1 text-[color:var(--ui-modal-muted)] hover:text-[color:var(--ui-modal-muted-hover)] transition-colors bg-[var(--ui-modal-control-bg)] hover:bg-[var(--ui-modal-control-hover-bg)] rounded shrink-0", children: [
                    /* @__PURE__ */ p(Zr, { style: { width: Ke, height: Ke } }),
                    "Reset"
                  ] }),
                  d && /* @__PURE__ */ p(
                    Ra,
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
function gs({ children: t }) {
  const e = Ct(), n = ne(20, 24, e), r = ne(8, 12, e);
  return /* @__PURE__ */ p("div", { className: "flex items-center justify-end gap-3 border-t border-[color:var(--ui-modal-border)] bg-[var(--ui-modal-footer-bg)]", style: { padding: `${r}px ${n}px` }, children: t });
}
const qf = "inline-flex items-center gap-2 rounded-lg text-xs transition cursor-pointer select-none whitespace-nowrap active:shadow-[inset_0_0_0_2px_var(--ui-panel-bg)]", Vf = {
  zinc: "bg-[var(--ui-btn-solid-bg)] text-[color:var(--ui-btn-solid-text)] font-semibold border border-[color:var(--ui-btn-solid-border)] hover:bg-[var(--ui-btn-solid-hover-bg)] hover:border-[color:var(--ui-btn-solid-hover-border)] disabled:opacity-40 disabled:cursor-not-allowed",
  accent: "bg-[var(--ui-accent-solid)] text-[color:var(--ui-accent-action-text)] font-semibold border border-transparent hover:bg-[var(--ui-accent-solid-hover)] disabled:opacity-40 disabled:cursor-not-allowed",
  danger: "bg-[var(--ui-danger-solid)] text-white font-semibold border border-[color:var(--ui-danger-solid)] hover:bg-[var(--ui-danger-solid-hover)] disabled:opacity-40 disabled:cursor-not-allowed"
}, Yf = {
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
      className: `${qf} ${t === "hero" ? Vf[e] : Yf[t]} ${n}`,
      ...i
    }
  );
}
function Xn(t = "md") {
  const e = rt && Dl() > 0;
  return t === "sm" ? `${e ? "px-3 py-2 text-sm" : "px-2 py-1.5 text-xs"} ui-input ui-touch-editable` : `${e ? "px-4 py-3 text-sm" : "px-3 py-1.5 text-xs"} ui-input ui-touch-editable`;
}
const Uf = "max(16px, 1rem)";
function uc(t = "md") {
  const e = t === "sm" ? cr({ px: 8, py: 6, fs: 12 }, { px: 12, py: 8, fs: 14 }) : cr({ px: 10, py: 5, fs: 12 }, { px: 14, py: 9, fs: 14 });
  return rt ? { ...e, fontSize: Uf } : e;
}
const dc = _n(null);
function ab() {
  const t = Hn(dc);
  if (!t) throw new Error("useDialog must be used within DialogProvider");
  return t;
}
function lb({ children: t, theme: e, accent: n, surface: r }) {
  const [i, o] = se(null), [s, a] = se(!1), l = N(null), c = Ct(), u = ne(16, 20, c), d = ne(12, 14, c), f = uc(), h = N(i);
  h.current = i;
  const m = ee(() => {
    const C = h.current;
    C && (C.kind === "confirm" ? C.resolve(!1) : C.kind === "prompt" ? C.resolve(null) : C.resolve());
  }, []), g = ee((C) => {
    if (C.suppressKey) {
      const M = localStorage.getItem(C.suppressKey);
      if (M && Date.now() < parseInt(M, 10))
        return Promise.resolve(!0);
    }
    return new Promise((M) => {
      m(), a(!1), o({ kind: "confirm", options: C, resolve: M });
    });
  }, [m]), b = ee((C) => new Promise((M) => {
    m(), o({ kind: "prompt", options: C, resolve: M });
  }), [m]), y = ee((C) => new Promise((M) => {
    m(), o({ kind: "alert", options: C, resolve: M });
  }), [m]);
  ce(() => {
    if (i) {
      const C = setTimeout(() => {
        var M;
        return (M = l.current) == null ? void 0 : M.focus();
      }, 50);
      return () => clearTimeout(C);
    }
  }, [i]);
  const x = ee(() => {
    var C, M;
    if (i) {
      if (i.kind === "confirm") {
        const D = i.options;
        D.suppressKey && s && localStorage.setItem(D.suppressKey, String(Date.now() + 864e5)), i.resolve(!0);
      } else i.kind === "prompt" ? i.resolve(((M = (C = l.current) == null ? void 0 : C.value) == null ? void 0 : M.trim()) || null) : i.resolve();
      o(null);
    }
  }, [i, s]), w = i !== null;
  ce(() => {
    if (!w) return;
    const C = (M) => {
      M.key !== "Enter" || M.shiftKey || M.metaKey || M.ctrlKey || M.altKey || (M.preventDefault(), M.stopImmediatePropagation(), !cn(M) && x());
    };
    return document.addEventListener("keydown", C, !0), () => document.removeEventListener("keydown", C, !0);
  }, [w, x]);
  const S = ee(() => {
    i && (i.kind === "confirm" ? i.resolve(!1) : i.kind === "prompt" ? i.resolve(null) : i.resolve(), o(null));
  }, [i]);
  return /* @__PURE__ */ R(dc.Provider, { value: { confirm: g, prompt: b, alert: y }, children: [
    t,
    w && /* @__PURE__ */ p(
      Eo,
      {
        open: !0,
        onClose: S,
        closable: (i == null ? void 0 : i.kind) !== "alert",
        dismissOnBackdrop: (i == null ? void 0 : i.kind) !== "alert",
        title: (i == null ? void 0 : i.options.title) ?? "",
        width: "max-w-sm",
        flat: !0,
        footer: i && /* @__PURE__ */ R(At, { children: [
          i.kind !== "alert" && /* @__PURE__ */ p(sr, { variant: "ghost", onClick: S, children: "Cancel" }),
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
        children: /* @__PURE__ */ R("div", { className: "flex flex-col", style: { gap: u }, children: [
          (i == null ? void 0 : i.options.message) && /* @__PURE__ */ p("p", { style: { fontSize: d }, className: "text-[color:var(--ui-text-muted)] leading-relaxed", children: i.options.message }),
          (i == null ? void 0 : i.kind) === "confirm" && i.options.suppressKey && /* @__PURE__ */ p(
            Ql,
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
const Gf = 500, Jf = 250, Xf = 5, Tn = 88, $a = 4;
function Qf(t, e) {
  const n = t.querySelectorAll("circle")[1], r = 2 * Math.PI * 40;
  n.style.strokeDasharray = String(r), n.style.strokeDashoffset = String(r);
  const i = performance.now(), o = (s) => {
    const a = s - i, l = Math.min(a / e, 1);
    n.style.strokeDashoffset = String(r * (1 - l)), l < 1 && requestAnimationFrame(o);
  };
  requestAnimationFrame(o);
}
function Zf({ x: t, y: e, ms: n }) {
  const r = N(null), i = $r();
  return ce(() => {
    r.current && Qf(r.current, n);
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
        children: /* @__PURE__ */ R("svg", { ref: r, width: Tn, height: Tn, viewBox: `0 0 ${Tn} ${Tn}`, children: [
          /* @__PURE__ */ p(
            "circle",
            {
              cx: Tn / 2,
              cy: Tn / 2,
              r: 40,
              fill: "none",
              stroke: "rgba(0,0,0,0.45)",
              strokeWidth: $a + 2,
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
              strokeWidth: $a,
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
function cb() {
  return { "data-no-longpress": "true" };
}
function eh(t) {
  const e = t.tagName;
  return !!(e === "INPUT" || e === "TEXTAREA" || e === "SELECT" || e === "BUTTON" || t.isContentEditable || t.closest("[data-no-longpress]") || t.closest("button, input, select, textarea"));
}
function ub({
  children: t,
  showRing: e = !0,
  longPressMs: n = Gf,
  targetSelector: r = "[data-context-menu]",
  shouldStartLongPress: i,
  onLongPress: o
}) {
  const [s, a] = se(null), l = Oi(), c = N(null), u = N(null), d = N({ x: 0, y: 0, target: null }), f = N(!1), h = Math.min(Jf, n * 0.5), m = N(i);
  m.current = i;
  const g = N(o);
  return g.current = o, ce(() => {
    if (!rt || !l) return;
    const b = (S) => {
      if (!hs(S.pointerType) || S.button !== 0) return;
      const C = S.target;
      if (!C.closest(r) || (m.current ? !m.current(C) : eh(C))) return;
      const M = S.clientX, D = S.clientY;
      d.current = { x: M, y: D, target: S.target }, f.current = !0, e && (u.current = setTimeout(() => a({ x: M, y: D }), h)), c.current = setTimeout(() => {
        if (!f.current) return;
        u.current && (clearTimeout(u.current), u.current = null), a(null);
        const E = d.current.target;
        if (!E) return;
        const k = g.current;
        if (k) {
          k(E, M, D);
          return;
        }
        const T = new MouseEvent("contextmenu", {
          bubbles: !0,
          cancelable: !0,
          clientX: M,
          clientY: D,
          button: 2,
          view: window
        });
        E.dispatchEvent(T);
      }, n);
    }, y = (S) => {
      if (!f.current || c.current === null) return;
      const C = S.clientX - d.current.x, M = S.clientY - d.current.y;
      Math.sqrt(C * C + M * M) > Xf && (clearTimeout(c.current), c.current = null, u.current && (clearTimeout(u.current), u.current = null), f.current = !1, a(null));
    }, x = () => {
      c.current !== null && (clearTimeout(c.current), c.current = null), u.current !== null && (clearTimeout(u.current), u.current = null), f.current = !1, a(null);
    }, w = (S) => {
      hs(S.pointerType) && (c.current !== null && (clearTimeout(c.current), c.current = null), u.current !== null && (clearTimeout(u.current), u.current = null), f.current = !1, a(null));
    };
    return l == null || l.addEventListener("pointerdown", b), l.addEventListener("pointermove", y), l.addEventListener("pointerup", x), l.addEventListener("pointercancel", x), l.addEventListener("pointerleave", w), () => {
      l.removeEventListener("pointerdown", b), l.removeEventListener("pointermove", y), l.removeEventListener("pointerup", x), l == null || l.removeEventListener("pointercancel", x), l == null || l.removeEventListener("pointerleave", w), c.current !== null && clearTimeout(c.current), u.current !== null && clearTimeout(u.current);
    };
  }, [e, n, h, r]), /* @__PURE__ */ R(At, { children: [
    t,
    e && s && /* @__PURE__ */ p(Zf, { x: s.x, y: s.y, ms: n - h })
  ] });
}
function db() {
  const t = Xd();
  return Jd ? t === null || hs(t) : !1;
}
const th = {
  border: "1px solid #d4d4d8",
  background: "rgba(255,255,255,0.94)",
  color: "#52525b",
  boxShadow: "0 2px 8px rgba(0,0,0,0.14)"
}, nh = {
  border: "2px solid #2563eb",
  background: "#2563eb",
  color: "#fff",
  boxShadow: "0 4px 16px rgba(37,99,235,0.4)"
}, rh = {
  border: "1px solid #f59e0b",
  background: "rgba(255, 251, 235, 0.94)",
  color: "#b45309",
  boxShadow: "0 2px 8px rgba(0,0,0,0.14)"
};
function fb({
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
        ...e ? rh : t ? nh : th,
        ...n
      },
      ...s,
      children: o
    }
  );
}
const An = 1900, Rn = 2100;
function Er(t, e) {
  return new Date(t, e + 1, 0).getDate();
}
function Kn(t, e, n) {
  return `${t}-${String(e + 1).padStart(2, "0")}-${String(n).padStart(2, "0")}`;
}
function kr(t) {
  const e = /^(\d{4})-(\d{2})-(\d{2})$/.exec(t);
  if (!e) return null;
  const n = Number(e[1]), r = Number(e[2]) - 1, i = Number(e[3]);
  return r < 0 || r > 11 || i < 1 || i > Er(n, r) ? null : { year: n, month: r, day: i };
}
function fc(t, e, n) {
  const r = t * 12 + e + n;
  let i = Math.floor(r / 12), o = (r % 12 + 12) % 12;
  return i < An && (i = An, o = 0), i > Rn && (i = Rn, o = 11), { year: i, month: o };
}
function yr(t, e) {
  const n = new Date(t.year, t.month, t.day + e), r = { year: n.getFullYear(), month: n.getMonth(), day: n.getDate() };
  return r.year < An || r.year > Rn ? null : r;
}
function ys(t, e) {
  const n = fc(t.year, t.month, e);
  if (n.year < An || n.year > Rn) return null;
  const r = Math.min(t.day, Er(n.year, n.month));
  return { year: n.year, month: n.month, day: r };
}
function ih(t) {
  return t === "ArrowLeft" || t === "ArrowRight" || t === "ArrowUp" || t === "ArrowDown" || t === "Home" || t === "End" || t === "PageUp" || t === "PageDown";
}
function oh(t, e, n = {}) {
  const r = kr(t);
  if (!r) return t;
  let i = r;
  switch (e) {
    case "ArrowLeft":
      i = yr(r, -1);
      break;
    case "ArrowRight":
      i = yr(r, 1);
      break;
    case "ArrowUp":
      i = yr(r, -7);
      break;
    case "ArrowDown":
      i = yr(r, 7);
      break;
    case "Home":
      i = yr(r, -new Date(r.year, r.month, r.day).getDay());
      break;
    case "End":
      i = yr(r, 6 - new Date(r.year, r.month, r.day).getDay());
      break;
    case "PageUp":
      i = ys(r, n.shiftKey ? -12 : -1);
      break;
    case "PageDown":
      i = ys(r, n.shiftKey ? 12 : 1);
      break;
  }
  return i ? Kn(i.year, i.month, i.day) : t;
}
const sh = {
  weekday: "long",
  year: "numeric",
  month: "long",
  day: "numeric"
};
function hc(t, e, n, r) {
  return new Date(t, e, n).toLocaleDateString(r, sh);
}
function ah(t, e) {
  const n = kr(t);
  return n ? hc(n.year, n.month, n.day, e) : t;
}
function mi(t, e, n) {
  return new Date(t, e, 1).toLocaleDateString(n, { month: "long", year: "numeric" });
}
function lh(t) {
  try {
    return new Intl.RelativeTimeFormat(t, { numeric: "auto" }).format(0, "day");
  } catch {
    return "today";
  }
}
function ch(t, e, n, r = {}) {
  const i = hc(t, e, n, r.locale);
  return r.today ? `${i}, ${lh(r.locale)}` : i;
}
const uh = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"], dh = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
function hb({ selected: t, onChange: e, theme: n, showChips: r = !0, className: i = "", initialView: o }) {
  const s = nn(), a = n ?? (s == null ? void 0 : s.mode) ?? "light", l = /* @__PURE__ */ new Date(), c = (() => {
    if (!o) return l;
    const H = /* @__PURE__ */ new Date(o + "T00:00:00");
    return isNaN(H.getTime()) ? l : H;
  })(), u = Kn(l.getFullYear(), l.getMonth(), l.getDate()), [d, f] = se(c.getFullYear()), [h, m] = se(c.getMonth()), [g, b] = se("days"), [y, x] = se(null), [w, S] = se(() => Kn(c.getFullYear(), c.getMonth(), c.getDate())), C = N(/* @__PURE__ */ new Map()), M = N(/* @__PURE__ */ new Map()), D = N(/* @__PURE__ */ new Map()), E = N(null), k = N(null), T = N(null), A = je(() => new Set(t), [t]), L = (H) => {
    A.has(H) ? e(t.filter((pe) => pe !== H)) : e([...t, H]);
  }, V = (H) => {
    const pe = t.indexOf(H);
    T.current = { index: Math.max(pe, 0), removedKey: H }, L(H);
  }, q = je(() => {
    const H = Er(d, h), pe = new Date(d, h, 1).getDay(), _e = [];
    for (let Fe = 0; Fe < pe; Fe++) _e.push({ key: `pad-${Fe}`, day: 0, empty: !0 });
    for (let Fe = 1; Fe <= H; Fe++) _e.push({ key: Kn(d, h, Fe), day: Fe, empty: !1 });
    return _e;
  }, [d, h]), J = `${d}-${String(h + 1).padStart(2, "0")}-`, G = (H) => H.startsWith(J), Q = t.find(G), K = G(w) ? w : G(u) ? u : Q ?? Kn(d, h, 1), re = (H) => {
    const pe = C.current.get(H);
    return pe ? (pe.focus(), !0) : !1;
  };
  ce(() => {
    if (g !== "days") return;
    const H = E.current;
    if (!H) return;
    const pe = C.current.get(H);
    pe && (E.current = null, pe.focus());
  }, [g, d, h, q]), ce(() => {
    if (g !== "months") return;
    const H = k.current;
    if (H == null) return;
    const pe = M.current.get(H);
    pe && (k.current = null, pe.focus());
  }, [g, d, h]), ce(() => {
    const H = T.current;
    if (!H || t.includes(H.removedKey)) return;
    T.current = null;
    const pe = t[Math.min(H.index, t.length - 1)], _e = pe != null ? D.current.get(pe) : void 0;
    if (_e) {
      _e.focus();
      return;
    }
    if (g === "days") {
      const Fe = G(H.removedKey) ? H.removedKey : K;
      Fe !== w && S(Fe);
      const He = C.current.get(Fe);
      He && He.focus();
    } else {
      const Fe = M.current.get(h);
      Fe && Fe.focus();
    }
  }, [t, g, d, h, w, K]);
  const ue = (H) => f((pe) => Math.max(An, Math.min(Rn, pe + H))), xe = (H) => {
    const pe = fc(d, h, H);
    if (pe.year === d && pe.month === h) return;
    const _e = kr(K), Fe = Math.min((_e == null ? void 0 : _e.day) ?? 1, Er(pe.year, pe.month));
    f(pe.year), m(pe.month), S(Kn(pe.year, pe.month, Fe));
  }, I = () => {
    if (y === null) return;
    const H = parseInt(y, 10);
    !isNaN(H) && H >= An && H <= Rn && f(H), x(null);
  }, Pe = () => {
    k.current = h, b("months");
  }, Ke = (H) => {
    m(H), b("days");
    const pe = `${d}-${String(H + 1).padStart(2, "0")}-`;
    let Fe = t.find((He) => He.startsWith(pe)) ?? (d === l.getFullYear() && H === l.getMonth() ? u : Kn(d, H, 1));
    kr(Fe) || (Fe = Kn(d, H, 1)), S(Fe), E.current = Fe;
  }, Ne = () => {
    f(l.getFullYear()), m(l.getMonth()), b("days"), S(u), E.current = u;
  }, de = (H) => {
    const pe = kr(H);
    pe && (S(H), pe.year !== d || pe.month !== h ? (E.current = H, f(pe.year), m(pe.month)) : re(H));
  }, he = (H, pe) => {
    if (H.altKey || H.ctrlKey || H.metaKey || !ih(H.key)) return;
    H.preventDefault();
    const _e = oh(pe, H.key, { shiftKey: H.shiftKey });
    _e !== pe && de(_e);
  }, Te = (H) => t.some((pe) => pe.startsWith(`${d}-${String(H + 1).padStart(2, "0")}`)), Re = Ct(), F = ne(4, 8, Re), U = ne(16, 20, Re), W = ne(10, 11, Re), ye = ne(6, 8, Re), ve = ne(12, 14, Re), ze = ne(6, 10, Re), we = ne(12, 14, Re), O = ne(8, 12, Re), be = ne(10, 12, Re), ae = ne(6, 10, Re), Ie = ne(2, 6, Re), _ = ne(64, 80, Re), te = { padding: F }, fe = { width: U, height: U }, le = { fontSize: W, paddingTop: ye, paddingBottom: ye }, oe = { fontSize: ve, paddingTop: ze, paddingBottom: ze }, ke = { fontSize: we, paddingTop: O, paddingBottom: O }, it = { fontSize: be, padding: `${Ie}px ${ae}px` }, ht = "bg-[var(--ui-date-selected-bg)] text-[color:var(--ui-date-selected-text)] hover:bg-[var(--ui-date-selected-hover-bg)]", We = "text-[color:var(--ui-text)] hover:bg-[var(--ui-card-hover)]";
  return /* @__PURE__ */ R("div", { "data-mode": a, "data-accent": s == null ? void 0 : s.accent, "data-surface": s == null ? void 0 : s.surface, className: `border rounded-lg overflow-hidden w-full border-[color:var(--ui-border-strong)] bg-[var(--ui-date-body-bg)] text-[color:var(--ui-text)] ${i}`, children: [
    /* @__PURE__ */ R("div", { className: "flex items-center justify-between px-3 py-2 border-b bg-[var(--ui-date-header-bg)] text-[color:var(--ui-date-header-text)] border-[color:var(--ui-border)]", children: [
      /* @__PURE__ */ p(
        "button",
        {
          type: "button",
          onClick: () => g === "months" ? ue(-1) : xe(-1),
          style: te,
          className: "rounded transition-colors text-[color:var(--ui-date-header-muted)] hover:bg-[var(--ui-date-header-hover)] hover:text-[color:var(--ui-date-header-text)]",
          "aria-label": g === "months" ? "Previous year" : "Previous month",
          children: /* @__PURE__ */ p(Ml, { style: fe })
        }
      ),
      g === "days" ? /* @__PURE__ */ p(
        "button",
        {
          type: "button",
          onClick: Pe,
          "aria-label": `${mi(d, h)} — select year and month`,
          className: "text-sm font-semibold rounded px-2 py-0.5 transition-colors text-[color:var(--ui-date-header-text)] hover:bg-[var(--ui-date-header-hover)]",
          children: mi(d, h)
        }
      ) : /* @__PURE__ */ p(
        "input",
        {
          type: "text",
          inputMode: "numeric",
          "aria-label": "Year",
          value: y ?? String(d),
          onChange: (H) => x(H.target.value.replace(/\D/g, "").slice(0, 4)),
          onFocus: (H) => H.target.select(),
          onBlur: I,
          onKeyDown: (H) => {
            H.key === "Enter" && (H.preventDefault(), I()), H.key === "Escape" && x(null);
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
          children: /* @__PURE__ */ p(Ci, { style: fe })
        }
      )
    ] }),
    /* @__PURE__ */ p("div", { role: "status", "aria-live": "polite", "aria-atomic": "true", className: "ui-visually-hidden", children: mi(d, h) }),
    g === "months" ? /* @__PURE__ */ R("div", { children: [
      /* @__PURE__ */ p("div", { role: "group", "aria-label": "Months", className: "grid grid-cols-3 text-center", children: dh.map((H, pe) => /* @__PURE__ */ R(
        "button",
        {
          ref: (_e) => {
            _e ? M.current.set(pe, _e) : M.current.delete(pe);
          },
          type: "button",
          onClick: () => Ke(pe),
          "aria-label": mi(d, pe),
          "aria-current": pe === h ? "true" : void 0,
          style: ke,
          className: `relative font-medium transition-colors border-b border-[color:var(--ui-border)] ${pe === h ? ht : We}`,
          children: [
            H,
            Te(pe) && /* @__PURE__ */ p("span", { className: `absolute bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full ${pe === h ? "bg-[var(--ui-date-selected-text)]" : "bg-[var(--ui-accent-solid)]"}` })
          ]
        },
        H
      )) }),
      /* @__PURE__ */ p("div", { className: "text-center border-t border-[color:var(--ui-border)]", children: /* @__PURE__ */ p(
        "button",
        {
          type: "button",
          onClick: Ne,
          style: { paddingTop: ze, paddingBottom: ze, fontSize: ve },
          className: "px-3 font-semibold rounded transition-colors text-[color:var(--ui-text-muted)] hover:text-[color:var(--ui-text-strong)] hover:bg-[var(--ui-card-hover)]",
          children: "Today"
        }
      ) })
    ] }) : /* @__PURE__ */ R(
      "div",
      {
        role: "group",
        "aria-label": mi(d, h),
        className: "grid grid-cols-7 text-center",
        children: [
          uh.map((H) => /* @__PURE__ */ p("div", { "aria-hidden": "true", style: le, className: "font-semibold uppercase tracking-wider border-b text-[color:var(--ui-text-faint)] border-[color:var(--ui-border)]", children: H }, H)),
          q.map((H) => H.empty ? /* @__PURE__ */ p("div", {}, H.key) : /* @__PURE__ */ p(
            "button",
            {
              ref: (pe) => {
                pe ? C.current.set(H.key, pe) : C.current.delete(H.key);
              },
              type: "button",
              onClick: () => L(H.key),
              onFocus: () => S(H.key),
              onKeyDown: (pe) => he(pe, H.key),
              tabIndex: H.key === K ? 0 : -1,
              "aria-pressed": A.has(H.key),
              "aria-current": H.key === u ? "date" : void 0,
              "aria-label": ch(d, h, H.day, { today: H.key === u }),
              style: oe,
              className: `font-medium transition-colors border-b border-[color:var(--ui-border)] ${A.has(H.key) ? ht : We}`,
              children: H.day
            },
            H.key
          ))
        ]
      }
    ),
    r && t.length > 0 && /* @__PURE__ */ R("div", { className: "px-3 py-2 border-t border-[color:var(--ui-border)] bg-[var(--ui-date-footer-bg)]", children: [
      /* @__PURE__ */ R("div", { className: "text-[10px] uppercase font-semibold tracking-wider mb-1.5 text-[color:var(--ui-text-muted)]", children: [
        t.length,
        " date",
        t.length !== 1 ? "s" : "",
        " selected"
      ] }),
      /* @__PURE__ */ p("div", { className: "flex flex-wrap gap-1", children: t.map((H) => {
        const pe = /* @__PURE__ */ new Date(H + "T00:00:00"), _e = pe.getFullYear() === l.getFullYear() ? pe.toLocaleString("default", { month: "short", day: "numeric" }) : pe.toLocaleString("default", { month: "short", day: "numeric", year: "numeric" });
        return /* @__PURE__ */ R(
          "button",
          {
            ref: (Fe) => {
              Fe ? D.current.set(H, Fe) : D.current.delete(H);
            },
            type: "button",
            onClick: () => V(H),
            "aria-label": `Remove ${_e} — ${ah(H)}`,
            style: it,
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
function pb({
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
  const h = (S) => e instanceof Set ? e.has(S) : e.includes(S), m = Ct(), g = ne(12, 16, m), b = ne(8, 12, m), y = ne(12, 14, m), x = ne(16, 20, m), w = r != null || i != null;
  return /* @__PURE__ */ R("div", { className: f, ...d ? { "data-theme": d } : {}, children: [
    w && /* @__PURE__ */ R("div", { className: "flex items-center justify-between ui-checklist-header", children: [
      r != null && /* @__PURE__ */ p("span", { className: "ui-checklist-title", children: r }),
      i != null && /* @__PURE__ */ p("button", { type: "button", disabled: c, onClick: i, className: "ui-checklist-toggleall", children: s ?? (o ? "Deselect all" : "Select all") })
    ] }),
    /* @__PURE__ */ R(
      "div",
      {
        className: `ui-checklist scrollbar-custom ${c ? "ui-checklist-disabled" : ""}`,
        style: l ? { maxHeight: l, overflowY: "auto" } : void 0,
        children: [
          t.map((S) => {
            const C = h(S.id), M = /* @__PURE__ */ p(Hs, { checked: C, size: x });
            return /* @__PURE__ */ R(
              "button",
              {
                type: "button",
                disabled: c,
                onClick: () => n(S.id),
                "aria-pressed": C,
                className: `ui-checklist-item ${C ? "ui-checklist-item-checked" : ""}`,
                style: { padding: `${b}px ${g}px`, fontSize: y },
                ...S.dataProps,
                children: [
                  u === "leading" && M,
                  S.leading != null && /* @__PURE__ */ p("span", { className: "ui-checklist-leading", children: S.leading }),
                  /* @__PURE__ */ p("span", { className: "ui-checklist-label", children: S.label }),
                  S.secondary != null && /* @__PURE__ */ p("span", { className: "ui-checklist-secondary", children: S.secondary }),
                  u === "trailing" && /* @__PURE__ */ p("span", { className: "ml-auto flex shrink-0", children: M })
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
function mb({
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
  const f = Ct(), h = l ? 10 : ne(12, 16, f), m = l ? 6 : ne(8, 12, f), g = l ? 12 : ne(12, 14, f), b = l ? 14 : ne(16, 20, f), y = Nr(), x = Nr(), w = o ?? (r != null ? x : void 0);
  return /* @__PURE__ */ R("div", { className: d, ...u ? { "data-theme": u } : {}, children: [
    r != null && /* @__PURE__ */ p("div", { className: "flex items-center justify-between ui-checklist-header", children: /* @__PURE__ */ p("span", { id: x, className: "ui-checklist-title", children: r }) }),
    /* @__PURE__ */ R(
      "div",
      {
        role: "radiogroup",
        "aria-label": w ? void 0 : i,
        "aria-labelledby": w,
        className: `ui-checklist scrollbar-custom ${c ? "ui-checklist-disabled" : ""}`,
        style: a ? { maxHeight: a, overflowY: "auto" } : void 0,
        children: [
          t.map((S) => {
            const C = e === S.id;
            return /* @__PURE__ */ R(
              "label",
              {
                className: `ui-checklist-item ui-radio-item ${C ? "ui-checklist-item-checked" : ""}`,
                style: { padding: `${m}px ${h}px`, fontSize: g },
                children: [
                  /* @__PURE__ */ p(
                    "input",
                    {
                      type: "radio",
                      className: "ui-radio-input",
                      name: y,
                      value: String(S.id),
                      checked: C,
                      disabled: c,
                      onChange: () => n(S.id)
                    }
                  ),
                  /* @__PURE__ */ p("span", { className: "ui-radio-circle", style: { width: b, height: b }, "aria-hidden": !0, children: C && /* @__PURE__ */ p("span", { className: "ui-radio-dot" }) }),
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
const gb = ({
  className: t,
  children: e,
  reference: n,
  placement: r = "top",
  anchorMode: i = "visible",
  offset: o = 8
}) => {
  const s = Fi(), { refs: a, floatingStyles: l } = vd({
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
          const b = r === "left" ? m - (d.x + d.width) : r === "right" ? f - d.x : 0, y = r === "top" ? h - d.y : r === "bottom" ? g - (d.y + d.height) : 0;
          return { x: c.x + b, y: c.y + y };
        }
      },
      Al(o),
      Rl({ padding: 8 }),
      Il({ padding: 8 }),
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
    whileElementsMounted: bd
  });
  return at(() => {
    n && a.setReference(n);
  }, [n, a]), /* @__PURE__ */ R(At, { children: [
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
}, fh = 100;
let jr = null;
function hh(t) {
  jr && jr !== t && jr(), jr = t;
}
function Da(t) {
  jr === t && (jr = null);
}
function ph(t, e) {
  if (!e || !Tt.isValidElement(t)) return {};
  const n = t.props;
  if (n["aria-label"] || n.title) return {};
  const r = n.children;
  if (typeof r == "string" ? r.trim().length > 0 : Array.isArray(r) ? r.some((s) => typeof s == "string" && s.trim().length > 0) : !1) return {};
  const o = e.split(`
`)[0].replace(/^•\s*/, "").trim().slice(0, 80);
  return o ? { "aria-label": o } : {};
}
const vr = ({ content: t, children: e }) => {
  const n = nn(), r = Ct(), i = ne(10, 12, r), o = ne(6, 6, r), s = ne(10, 12, r), a = { padding: `${o}px ${i}px`, fontSize: s }, l = $r(), c = Fi(), u = Nr(), [d, f] = se(!1), [h, m] = se({ x: 0, y: 0 }), [g, b] = se(!1), y = N(null), x = N(null), w = N(null), S = N(!1), C = N(!1);
  ce(() => {
    b(!0);
  }, []);
  const M = () => {
    if (!y.current) return;
    const G = y.current.getBoundingClientRect();
    m({ x: G.left + G.width / 2, y: G.top });
  }, D = () => {
    w.current && (clearTimeout(w.current), w.current = null);
  }, E = N(null);
  E.current || (E.current = () => {
    D(), S.current = !1, C.current = !1, f(!1), Da(E.current);
  });
  const k = E.current, T = () => {
    D(), M(), f(!0), hh(k);
  }, A = () => {
    D(), w.current = setTimeout(() => {
      w.current = null, !S.current && !C.current && k();
    }, fh);
  };
  ce(() => () => {
    w.current && clearTimeout(w.current), Da(k);
  }, [k]), ce(() => (d && c && (M(), c.addEventListener("scroll", M, !0)), () => c == null ? void 0 : c.removeEventListener("scroll", M, !0)), [d]), ce(() => {
    var K;
    if (!d) return;
    const G = ((K = y.current) == null ? void 0 : K.ownerDocument) ?? document, Q = (re) => {
      var xe, I;
      const ue = re.target;
      ue && ((xe = y.current) != null && xe.contains(ue) || (I = x.current) != null && I.contains(ue) || k());
    };
    return G.addEventListener("pointerdown", Q, !0), () => G.removeEventListener("pointerdown", Q, !0);
  }, [d, k]);
  const L = ph(e, t), V = Tt.isValidElement(e) ? e.props : null, q = t && Object.keys(L).length === 0 && !(V != null && V["aria-describedby"]) ? { "aria-describedby": u } : {}, J = Tt.isValidElement(e) ? Tt.cloneElement(e, { ...L, ...q }) : e;
  return /* @__PURE__ */ R(
    "div",
    {
      ref: y,
      className: "inline-flex",
      onMouseEnter: () => {
        S.current = !0, T();
      },
      onMouseLeave: () => {
        S.current = !1, C.current = !1, A();
      },
      onFocusCapture: (G) => {
        G.target !== G.currentTarget && (C.current = !0, T());
      },
      onBlurCapture: (G) => {
        G.relatedTarget && G.currentTarget.contains(G.relatedTarget) || (C.current = !1, A());
      },
      onKeyDown: (G) => {
        G.key !== "Escape" || G.defaultPrevented || k();
      },
      children: [
        J,
        g && Pi(
          /* @__PURE__ */ R(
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
}, mh = 250;
function gh(t, e, n) {
  const [r, i] = Tt.useState(null), [o, s] = Tt.useState(!1), a = Tt.useRef(null), l = Tt.useRef(n);
  l.current = n;
  const c = Tt.useCallback(() => {
    var f;
    const d = (f = e.current) == null ? void 0 : f[l.current];
    d && i({ left: d.offsetLeft, width: d.offsetWidth });
  }, [e]);
  Tt.useLayoutEffect(() => {
    c();
  }, [n, c]), Tt.useLayoutEffect(() => {
    const d = t.current;
    if (!d) return;
    const f = () => {
      s(!0), a.current && clearTimeout(a.current), a.current = setTimeout(() => s(!1), mh), c();
    }, h = new ResizeObserver(f);
    h.observe(d);
    for (const m of e.current ?? []) m && h.observe(m);
    return () => {
      h.disconnect(), a.current && (clearTimeout(a.current), a.current = null);
    };
  }, [t, e, c]);
  const u = Tt.useMemo(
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
function jo() {
  const t = Ct(), e = rt, n = e ? ne(28, 40, t) : 28, r = e ? ne(28, 40, t) : 28, i = e ? ne(10, 14, t) : 10, o = e ? ne(10, 14, t) : 10, s = e ? ne(8, 10, t) : 8;
  return {
    toggle: { width: n, height: n },
    control: { height: r, padding: `0 ${i}px`, fontSize: o },
    input: { height: r, padding: `0 ${s}px`, fontSize: rt ? "max(16px, 1rem)" : o }
  };
}
const yb = rt ? "text-xs font-semibold text-[color:var(--ui-label)] uppercase tracking-wider shrink-0 w-24" : "text-[9px] font-semibold text-[color:var(--ui-label)] uppercase tracking-wider shrink-0 w-16", yh = rt ? "h-10 px-3.5 text-sm font-medium rounded bg-[var(--ui-btn-bg)] border border-[color:var(--ui-input-border)] text-[color:var(--ui-text)] hover:bg-[var(--ui-item-hover-bg)] disabled:opacity-30 flex items-center gap-2 transition-colors" : "h-7 px-2.5 text-[10px] font-medium rounded bg-[var(--ui-btn-bg)] border border-[color:var(--ui-input-border)] text-[color:var(--ui-text)] hover:bg-[var(--ui-item-hover-bg)] disabled:opacity-30 flex items-center gap-1.5 transition-colors", io = rt ? "h-10 px-3 text-sm font-medium rounded bg-[var(--ui-btn-bg)] border border-[color:var(--ui-input-border)] text-[color:var(--ui-text-muted)] hover:bg-[var(--ui-item-hover-bg)] disabled:opacity-25 flex items-center gap-1 transition-colors" : "h-7 px-2 text-[10px] font-medium rounded bg-[var(--ui-btn-bg)] border border-[color:var(--ui-input-border)] text-[color:var(--ui-text-muted)] hover:bg-[var(--ui-item-hover-bg)] disabled:opacity-25 flex items-center gap-0.5 transition-colors", vh = "hover:bg-[var(--ui-danger-hover-bg)] hover:text-[color:var(--ui-danger-hover-text)]", vb = rt ? "h-10 w-10 rounded border flex items-center justify-center disabled:opacity-25 transition-colors" : "h-7 w-7 rounded border flex items-center justify-center disabled:opacity-25 transition-colors", bb = "bg-[var(--ui-accent-selected-bg)] border-[var(--ui-border-strong)] text-[color:var(--ui-accent-selected-text)]", xb = "bg-[var(--ui-btn-bg)] border-[color:var(--ui-input-border)] text-[color:var(--ui-text-faint)] hover:bg-[var(--ui-item-hover-bg)]", bh = rt ? "h-10 px-2.5 text-sm bg-[var(--ui-input-bg)] border border-[color:var(--ui-input-border)] rounded text-[color:var(--ui-input-text)] placeholder:text-[color:var(--ui-text-disabled)] outline-none focus:border-[var(--ui-input-focus-border)] disabled:opacity-30" : "h-7 px-2 text-[10px] bg-[var(--ui-input-bg)] border border-[color:var(--ui-input-border)] rounded text-[color:var(--ui-input-text)] placeholder:text-[color:var(--ui-text-disabled)] outline-none focus:border-[var(--ui-input-focus-border)] disabled:opacity-30", wb = rt ? "w-14 h-9 bg-[var(--ui-input-bg)] border border-[color:var(--ui-input-border)] rounded text-sm text-center text-[color:var(--ui-input-text)] outline-none focus:border-[var(--ui-input-focus-border)] shrink-0 read-only:opacity-50" : "w-10 h-6 bg-[var(--ui-input-bg)] border border-[color:var(--ui-input-border)] rounded text-[11px] text-center text-[color:var(--ui-input-text)] outline-none focus:border-[var(--ui-input-focus-border)] shrink-0 read-only:opacity-50", pc = rt ? "w-px h-7 bg-[var(--ui-sep)] mx-1" : "w-px h-5 bg-[var(--ui-sep)] mx-0.5", xh = "inline-flex rounded-[var(--ui-radius-btn)] overflow-hidden border border-[var(--ui-border-strong)]", wh = rt ? "h-10 px-3 text-sm rounded bg-[var(--ui-input-bg)] border border-[color:var(--ui-input-border)] text-[color:var(--ui-input-text)] hover:border-[var(--ui-input-focus-border)] disabled:opacity-30 disabled:pointer-events-none flex items-center justify-between gap-1" : "h-7 px-2.5 text-[10px] rounded bg-[var(--ui-input-bg)] border border-[color:var(--ui-input-border)] text-[color:var(--ui-input-text)] hover:border-[var(--ui-input-focus-border)] disabled:opacity-30 disabled:pointer-events-none flex items-center justify-between gap-1", oo = ({ onClick: t, disabled: e, title: n, className: r = yh, children: i }) => {
  const o = jo();
  return /* @__PURE__ */ p(vr, { content: n, children: /* @__PURE__ */ p("button", { onClick: t, disabled: e, "aria-label": n, style: o.control, className: `${r} ${e ? "disabled:opacity-30 disabled:pointer-events-none" : ""}`, children: i }) });
}, so = {
  wrap: "border-[color:var(--ui-border-strong)] bg-[var(--ui-seg-track-bg)]",
  pill: "bg-[var(--ui-seg-pill)]",
  active: "text-[color:var(--ui-accent-pill-text)]",
  idle: "text-[color:var(--ui-text-muted)] hover:text-[color:var(--ui-text-strong)] hover:bg-[var(--ui-seg-hover)]"
}, kb = ({ value: t, options: e, onChange: n, disabled: r, active: i, stretch: o, dense: s, variant: a = "chrome", theme: l, tablist: c, iconCollapse: u = !1, iconWithLabel: d = !0, ariaLabel: f }) => {
  const h = nn(), m = l ?? df(h), g = l === "blue" || l === "emerald" ? l : (h == null ? void 0 : h.accent) ?? "zinc", b = { "data-mode": m === "dark" ? "dark" : "light", "data-accent": g }, y = jo(), x = Ct(), w = s && !rt ? 24 : y.control.height, S = cr({ px: 12, py: 6, fs: 12 }, { px: 16, py: 10, fs: 14 }), C = rt ? S : { padding: "0 12px", fontSize: 12, height: s ? 20 : 24 }, M = (A) => i ? i(A) : t === A, D = Tt.useRef(null), E = Tt.useRef([]), k = Math.max(0, e.findIndex((A) => M(A.v))), T = gh(D, E, k);
  return a === "track" ? /* @__PURE__ */ R(
    "div",
    {
      ref: D,
      role: c ? "tablist" : "group",
      "aria-label": f,
      ...b,
      className: `relative inline-flex items-center rounded-[var(--ui-radius-btn)] border p-0.5 ${rt ? "" : s ? "h-[26px]" : "h-[30px]"} ${o ? "w-full" : ""} ${so.wrap}`,
      children: [
        T.style && /* @__PURE__ */ p(
          "span",
          {
            "aria-hidden": !0,
            className: `absolute rounded-[var(--ui-radius-inset)] ${so.pill} ${T.motionClass}`,
            style: { ...T.style, top: 2, bottom: 2 }
          }
        ),
        e.map((A, L) => {
          const V = M(A.v), q = u && !!A.icon;
          return /* @__PURE__ */ p(
            "button",
            {
              ref: (J) => {
                E.current[L] = J;
              },
              ...A.dataProps,
              type: "button",
              disabled: r,
              onClick: () => n(A.v),
              title: A.title,
              role: c ? "tab" : void 0,
              "aria-selected": c ? V : void 0,
              "aria-pressed": c ? void 0 : V,
              "aria-label": A.ariaLabel ?? (A.l ? void 0 : A.title),
              style: C,
              className: `relative z-10 inline-flex cursor-pointer select-none items-center justify-center whitespace-nowrap rounded-[var(--ui-radius-inset)] font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-30 ${q ? "group gap-0" : "gap-1.5"} ${o ? "flex-1" : ""} ${V ? so.active : so.idle}`,
              children: /* @__PURE__ */ p(
                Zl,
                {
                  icon: A.icon,
                  collapse: q,
                  iconWithLabel: d,
                  active: V,
                  gap: ne(6, 8, x),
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
    /* @__PURE__ */ R("div", { ref: D, ...b, className: `relative ${xh} bg-[var(--ui-seg-track-bg)]${o ? " w-full" : ""}`, children: [
      T.style && /* @__PURE__ */ p(
        "span",
        {
          "aria-hidden": !0,
          className: `absolute bg-[var(--ui-accent-pill-bg)] ${T.motionClass}`,
          style: { ...T.style, top: 0, bottom: 0 }
        }
      ),
      e.map((A, L) => {
        const V = M(A.v);
        return /* @__PURE__ */ R(
          "button",
          {
            ref: (q) => {
              E.current[L] = q;
            },
            ...A.dataProps,
            disabled: r,
            onClick: () => n(A.v),
            title: A.title,
            style: { ...y.control, height: w },
            className: `relative z-10 font-medium transition-colors disabled:opacity-30 ${o ? "flex-1" : ""} ${V ? "text-[color:var(--ui-accent-pill-text)]" : "text-[color:var(--ui-text-muted)] hover:bg-[var(--ui-accent-hover-bg)]"} ${A.v !== e[e.length - 1].v ? "border-r border-[var(--ui-border)]" : ""}`,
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
}, Sb = ({ children: t }) => /* @__PURE__ */ R("div", { className: "flex items-center gap-2 min-w-max", children: [
  /* @__PURE__ */ p("span", { className: rt ? "text-xs font-semibold text-[color:var(--ui-label)] uppercase tracking-wider" : "text-[9px] font-semibold text-[color:var(--ui-label)] uppercase tracking-wider", children: t }),
  /* @__PURE__ */ p("div", { className: "h-px bg-[var(--ui-sep)]", style: { minWidth: 24, flex: 1 } })
] }), kh = "text-[10px] font-medium text-[color:var(--ui-label)] uppercase tracking-wider mb-1", Sh = "text-[10px] font-medium text-[color:var(--ui-label)] uppercase tracking-wider w-28 shrink-0", Cb = ({ label: t, children: e, tall: n }) => /* @__PURE__ */ R("div", { className: n ? "flex flex-col gap-1 py-0.5" : "flex items-center gap-2 py-0.5", children: [
  t && /* @__PURE__ */ p("span", { className: n ? kh : Sh, children: t }),
  e
] }), Nb = ({ leading: t, trailing: e, className: n = "" }) => /* @__PURE__ */ R("div", { className: `flex flex-wrap items-center gap-1.5 px-2.5 py-1.5 rounded-md bg-[var(--ui-card-bg)] border border-[color:var(--ui-card-border)] min-w-0 ${n}`, children: [
  t,
  e && /* @__PURE__ */ p("div", { className: "ml-auto flex flex-wrap items-center justify-end gap-1", children: e })
] }), Mb = ({ readOnly: t, onDuplicate: e, onRemove: n, onMove: r, compact: i }) => (
  // One unbreakable cluster: when a header's trailing wraps, the move pair and
  // the duplicate/delete pair stay together (no orphaned icons on a line).
  /* @__PURE__ */ R("div", { className: "flex items-center gap-1 shrink-0", children: [
    /* @__PURE__ */ p(oo, { onClick: () => r(-1), disabled: t, title: "Move up", className: io, children: /* @__PURE__ */ p(nd, { className: "w-2.5 h-2.5" }) }),
    /* @__PURE__ */ p(oo, { onClick: () => r(1), disabled: t, title: "Move down", className: io, children: /* @__PURE__ */ p(rd, { className: "w-2.5 h-2.5" }) }),
    /* @__PURE__ */ p(oo, { onClick: e, disabled: t, title: "Duplicate", className: io, children: /* @__PURE__ */ p(Nl, { className: "w-2.5 h-2.5" }) }),
    /* @__PURE__ */ p("div", { className: pc }),
    /* @__PURE__ */ p(oo, { onClick: n, disabled: t, title: "Delete", className: `${io} ${vh}`, children: /* @__PURE__ */ p(ds, { className: "w-2.5 h-2.5" }) })
  ] })
);
var La = Object.defineProperty, Ch = (t, e) => {
  let n = {};
  for (var r in t) La(n, r, {
    get: t[r],
    enumerable: !0
  });
  return La(n, Symbol.toStringTag, { value: "Module" }), n;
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
function mc(t, e, n) {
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
      return l && l < s.length && l < a.length && vc(s.charCodeAt(l - 1)) && yc(s.charCodeAt(l)) && n--, n;
    }
    if (i.content.size || o.content.size) {
      let s = mc(i.content, o.content, n + 1);
      if (s != null)
        return s;
    }
    n += i.nodeSize;
  }
}
function gc(t, e, n, r) {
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
      return d && f && d < c.length && vc(c.charCodeAt(d - 1)) && yc(c.charCodeAt(d)) && (n++, r++), { a: n, b: r };
    }
    if (s.content.size || a.content.size) {
      let c = gc(s.content, a.content, n - 1, r - 1);
      if (c)
        return c;
    }
    n -= l, r -= l;
  }
}
function yc(t) {
  return t >= 56320 && t < 57344;
}
function vc(t) {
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
    return mc(this, e, n);
  }
  /**
  Find the first position, searching from the end, at which this
  fragment and the given fragment differ, or `null` if they are
  the same. Since this position will not be the same in both
  nodes, an object with two separate positions is returned.
  */
  findDiffEnd(e, n = this.size, r = e.size) {
    return gc(this, e, n, r);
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
const es = { index: 0, offset: 0 };
function ao(t, e) {
  return es.index = t, es.offset = e, es;
}
function To(t, e) {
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
      if (!To(t[r], e[r]))
        return !1;
  } else {
    for (let r in t)
      if (!(r in e) || !To(t[r], e[r]))
        return !1;
    for (let r in e)
      if (!(r in t))
        return !1;
  }
  return !0;
}
let $t = class vs {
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
    return this == e || this.type == e.type && To(this.attrs, e.attrs);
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
      return vs.none;
    if (e instanceof vs)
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
    let r = xc(this.content, e + this.openStart, n, this.openStart + 1, this.openEnd + 1);
    return r && new De(r, this.openStart, this.openEnd);
  }
  /**
  @internal
  */
  removeBetween(e, n) {
    return new De(bc(this.content, e + this.openStart, n + this.openStart), this.openStart, this.openEnd);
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
function bc(t, e, n) {
  let { index: r, offset: i } = t.findIndex(e), o = t.maybeChild(r), { index: s, offset: a } = t.findIndex(n);
  if (i == e || o.isText) {
    if (a != n && !t.child(s).isText)
      throw new RangeError("Removing non-flat range");
    return t.cut(0, e).append(t.cut(n));
  }
  if (r != s)
    throw new RangeError("Removing non-flat range");
  return t.replaceChild(r, o.copy(bc(o.content, e - i - 1, n - i - 1)));
}
function xc(t, e, n, r, i, o) {
  let { index: s, offset: a } = t.findIndex(e), l = t.maybeChild(s);
  if (a == e || l.isText)
    return o && r <= 0 && i <= 0 && !o.canReplace(s, s, n) ? null : t.cut(0, e).append(n).append(t.cut(e));
  let c = xc(l.content, e - a - 1, n, s == 0 ? r - 1 : 0, s == t.childCount - 1 ? i - 1 : 0, l);
  return c && t.replaceChild(s, l.copy(c));
}
function Nh(t, e, n) {
  if (n.openStart > t.depth)
    throw new Ei("Inserted content deeper than insertion position");
  if (t.depth - n.openStart != e.depth - n.openEnd)
    throw new Ei("Inconsistent open depths");
  return wc(t, e, n, 0);
}
function wc(t, e, n, r) {
  let i = t.index(r), o = t.node(r);
  if (i == e.index(r) && r < t.depth - n.openStart) {
    let s = wc(t, e, n, r + 1);
    return o.copy(o.content.replaceChild(i, s));
  } else if (n.content.size)
    if (!n.openStart && !n.openEnd && t.depth == r && e.depth == r) {
      let s = t.parent, a = s.content;
      return Cr(s, a.cut(0, t.parentOffset).append(n.content).append(a.cut(e.parentOffset)));
    } else {
      let { start: s, end: a } = Mh(n, t);
      return Cr(o, Sc(t, s, a, e, r));
    }
  else return Cr(o, Ao(t, e, r));
}
function kc(t, e) {
  if (!e.type.compatibleContent(t.type))
    throw new Ei("Cannot join " + e.type.name + " onto " + t.type.name);
}
function bs(t, e, n) {
  let r = t.node(n);
  return kc(r, e.node(n)), r;
}
function Sr(t, e) {
  let n = e.length - 1;
  n >= 0 && t.isText && t.sameMarkup(e[n]) ? e[n] = t.withText(e[n].text + t.text) : e.push(t);
}
function wi(t, e, n, r) {
  let i = (e || t).node(n), o = 0, s = e ? e.index(n) : i.childCount;
  t && (o = t.index(n), t.depth > n ? o++ : t.textOffset && (Sr(t.nodeAfter, r), o++));
  for (let a = o; a < s; a++)
    Sr(i.child(a), r);
  e && e.depth == n && e.textOffset && Sr(e.nodeBefore, r);
}
function Cr(t, e) {
  if (!t.type.validContent(e))
    throw new Ei("Invalid content for node " + t.type.name);
  return t.copy(e);
}
function Sc(t, e, n, r, i) {
  let o = t.depth > i && bs(t, e, i + 1), s = r.depth > i && bs(n, r, i + 1), a = [];
  return wi(null, t, i, a), o && s && e.index(i) == n.index(i) ? (kc(o, s), Sr(Cr(o, Sc(t, e, n, r, i + 1)), a)) : (o && Sr(Cr(o, Ao(t, e, i + 1)), a), wi(e, n, i, a), s && Sr(Cr(s, Ao(n, r, i + 1)), a)), wi(r, null, i, a), new me(a);
}
function Ao(t, e, n) {
  let r = [];
  if (wi(null, t, n, r), t.depth > n) {
    let i = bs(t, e, n + 1);
    Sr(Cr(i, Ao(t, e, n + 1)), r);
  }
  return wi(e, null, n, r), new me(r);
}
function Mh(t, e) {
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
        return new Ro(this, e, r);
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
    let r = Pa.get(e);
    if (r)
      for (let o = 0; o < r.elts.length; o++) {
        let s = r.elts[o];
        if (s.pos == n)
          return s;
      }
    else
      Pa.set(e, r = new Eh());
    let i = r.elts[r.i] = Ti.resolve(e, n);
    return r.i = (r.i + 1) % Th, i;
  }
}
class Eh {
  constructor() {
    this.elts = [], this.i = 0;
  }
}
const Th = 12, Pa = /* @__PURE__ */ new WeakMap();
class Ro {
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
const Ah = /* @__PURE__ */ Object.create(null);
let Ur = class xs {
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
    return this.type == e && To(this.attrs, n || e.defaultAttrs || Ah) && $t.sameSet(this.marks, r || $t.none);
  }
  /**
  Create a new node with the same markup as this node, containing
  the given content (or empty, if no content is given).
  */
  copy(e = null) {
    return e == this.content ? this : new xs(this.type, this.attrs, e, this.marks);
  }
  /**
  Create a copy of this node, with the given set of marks instead
  of the node's own marks.
  */
  mark(e) {
    return e == this.marks ? this : new xs(this.type, this.attrs, this.content, e);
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
    return Nh(this.resolve(e), this.resolve(n), r);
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
    return this.content.size && (e += "(" + this.content.toStringInner() + ")"), Cc(this.marks, e);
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
    let e = $t.none;
    for (let n = 0; n < this.marks.length; n++) {
      let r = this.marks[n];
      za(r.type.attrs, r.attrs, "mark", r.type.name), e = r.addToSet(e);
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
Ur.prototype.text = void 0;
class Io extends Ur {
  /**
  @internal
  */
  constructor(e, n, r, i) {
    if (super(e, n, null, i), !r)
      throw new RangeError("Empty text nodes are not allowed");
    this.text = r;
  }
  toString() {
    return this.type.spec.toDebugString ? this.type.spec.toDebugString(this) : Cc(this.marks, JSON.stringify(this.text));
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
    return e == this.marks ? this : new Io(this.type, this.attrs, this.text, e);
  }
  withText(e) {
    return e == this.text ? this : new Io(this.type, this.attrs, e, this.marks);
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
function Cc(t, e) {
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
class Tr {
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
    let r = new Rh(e, n);
    if (r.next == null)
      return Tr.empty;
    let i = Nc(r);
    r.next && r.err("Unexpected trailing text");
    let o = Oh(zh(i));
    return Fh(o, r), o;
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
Tr.empty = new Tr(!0);
class Rh {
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
function Nc(t) {
  let e = [];
  do
    e.push(Ih(t));
  while (t.eat("|"));
  return e.length == 1 ? e[0] : { type: "choice", exprs: e };
}
function Ih(t) {
  let e = [];
  do
    e.push($h(t));
  while (t.next && t.next != ")" && t.next != "|");
  return e.length == 1 ? e[0] : { type: "seq", exprs: e };
}
function $h(t) {
  let e = Ph(t);
  for (; ; )
    if (t.eat("+"))
      e = { type: "plus", expr: e };
    else if (t.eat("*"))
      e = { type: "star", expr: e };
    else if (t.eat("?"))
      e = { type: "opt", expr: e };
    else if (t.eat("{"))
      e = Dh(t, e);
    else
      break;
  return e;
}
function Oa(t) {
  /\D/.test(t.next) && t.err("Expected number, got '" + t.next + "'");
  let e = Number(t.next);
  return t.pos++, e;
}
function Dh(t, e) {
  let n = Oa(t), r = n;
  return t.eat(",") && (t.next != "}" ? r = Oa(t) : r = -1), t.eat("}") || t.err("Unclosed braced range"), { type: "range", min: n, max: r, expr: e };
}
function Lh(t, e) {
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
function Ph(t) {
  if (t.eat("(")) {
    let e = Nc(t);
    return t.eat(")") || t.err("Missing closing paren"), e;
  } else if (/\W/.test(t.next))
    t.err("Unexpected token '" + t.next + "'");
  else {
    let e = Lh(t, t.next).map((n) => (t.inline == null ? t.inline = n.isInline : t.inline != n.isInline && t.err("Mixing inline and block content"), { type: "name", value: n }));
    return t.pos++, e.length == 1 ? e[0] : { type: "choice", exprs: e };
  }
}
function zh(t) {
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
function Mc(t, e) {
  return e - t;
}
function Fa(t, e) {
  let n = [];
  return r(e), n.sort(Mc);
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
function Oh(t) {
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
    let o = e[r.join(",")] = new Tr(r.indexOf(t.length - 1) > -1);
    for (let s = 0; s < i.length; s++) {
      let a = i[s][1].sort(Mc);
      o.next.push({ type: i[s][0], next: e[a.join(",")] || n(a) });
    }
    return o;
  }
}
function Fh(t, e) {
  for (let n = 0, r = [t]; n < r.length; n++) {
    let i = r[n], o = !i.validEnd, s = [];
    for (let a = 0; a < i.next.length; a++) {
      let { type: l, next: c } = i.next[a];
      s.push(l.name), o && !(l.isText || l.hasRequiredAttrs()) && (o = !1), r.indexOf(c) == -1 && r.push(c);
    }
    o && e.err("Only non-generatable nodes (" + s.join(", ") + ") in a required position (see https://prosemirror.net/docs/guide/#generatable)");
  }
}
function Ec(t) {
  let e = /* @__PURE__ */ Object.create(null);
  for (let n in t) {
    let r = t[n];
    if (!r.hasDefault)
      return null;
    e[n] = r.default;
  }
  return e;
}
function Tc(t, e) {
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
function Ac(t, e) {
  let n = /* @__PURE__ */ Object.create(null);
  if (e)
    for (let r in e)
      n[r] = new Kh(t, r, e[r]);
  return n;
}
class $o {
  /**
  @internal
  */
  constructor(e, n, r) {
    this.name = e, this.schema = n, this.spec = r, this.markSet = null, this.groups = r.group ? r.group.split(" ") : [], this.attrs = Ac(e, r.attrs), this.defaultAttrs = Ec(this.attrs), this.contentMatch = null, this.inlineContent = null, this.isBlock = !(r.inline || e == "text"), this.isText = e == "text";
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
    return this.contentMatch == Tr.empty;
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
    return !e && this.defaultAttrs ? this.defaultAttrs : Tc(this.attrs, e);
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
    return new Ur(this, this.computeAttrs(e), me.from(n), $t.setFrom(r));
  }
  /**
  Like [`create`](https://prosemirror.net/docs/ref/#model.NodeType.create), but check the given content
  against the node type's content restrictions, and throw an error
  if it doesn't match.
  */
  createChecked(e = null, n, r) {
    return n = me.from(n), this.checkContent(n), new Ur(this, this.computeAttrs(e), n, $t.setFrom(r));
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
    return o ? new Ur(this, e, n.append(o), $t.setFrom(r)) : null;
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
    e.forEach((o, s) => r[o] = new $o(o, n, s));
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
function Bh(t, e, n) {
  let r = n.split("|");
  return (i) => {
    let o = i === null ? "null" : typeof i;
    if (r.indexOf(o) < 0)
      throw new RangeError(`Expected value of type ${r} for attribute ${e} on type ${t}, got ${o}`);
  };
}
class Kh {
  constructor(e, n, r) {
    this.hasDefault = Object.prototype.hasOwnProperty.call(r, "default"), this.default = r.default, this.validate = typeof r.validate == "string" ? Bh(e, n, r.validate) : r.validate;
  }
  get isRequired() {
    return !this.hasDefault;
  }
}
class Wo {
  /**
  @internal
  */
  constructor(e, n, r, i) {
    this.name = e, this.rank = n, this.schema = r, this.spec = i, this.attrs = Ac(e, i.attrs), this.excluded = null;
    let o = Ec(this.attrs);
    this.instance = o ? new $t(this, o) : null;
  }
  /**
  Create a mark of this type. `attrs` may be `null` or an object
  containing only some of the mark's attributes. The others, if
  they have defaults, will be added.
  */
  create(e = null) {
    return !e && this.instance ? this.instance : new $t(this, Tc(this.attrs, e));
  }
  /**
  @internal
  */
  static compile(e, n) {
    let r = /* @__PURE__ */ Object.create(null), i = 0;
    return e.forEach((o, s) => r[o] = new Wo(o, i++, n, s)), r;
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
class Hh {
  /**
  Construct a schema from a schema [specification](https://prosemirror.net/docs/ref/#model.SchemaSpec).
  */
  constructor(e) {
    this.linebreakReplacement = null, this.cached = /* @__PURE__ */ Object.create(null);
    let n = this.spec = {};
    for (let i in e)
      n[i] = e[i];
    n.nodes = sn.from(e.nodes), n.marks = sn.from(e.marks || {}), this.nodes = $o.compile(this.spec.nodes, this), this.marks = Wo.compile(this.spec.marks, this);
    let r = /* @__PURE__ */ Object.create(null);
    for (let i in this.nodes) {
      if (i in this.marks)
        throw new RangeError(i + " can not be both a node and a mark");
      let o = this.nodes[i], s = o.spec.content || "", a = o.spec.marks;
      if (o.contentMatch = r[s] || (r[s] = Tr.parse(s, this.nodes)), o.inlineContent = o.contentMatch.inlineContent, o.spec.linebreakReplacement) {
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
    this.nodeFromJSON = (i) => Ur.fromJSON(this, i), this.markFromJSON = (i) => $t.fromJSON(this, i), this.topNodeType = this.nodes[this.spec.topNode || "doc"], this.cached.wrappings = /* @__PURE__ */ Object.create(null);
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
    else if (e instanceof $o) {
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
    return new Io(r, r.defaultAttrs, e, $t.setFrom(n));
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
function _h(t) {
  return t.tag != null;
}
function jh(t) {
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
      if (_h(i))
        this.tags.push(i);
      else if (jh(i)) {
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
    let r = new Ha(this, n, !0);
    return r.addAll(e, $t.none, n.from, n.to), De.maxOpen(r.finish());
  }
  /**
  @internal
  */
  matchTag(e, n, r) {
    for (let i = r ? this.tags.indexOf(r) + 1 : 0; i < this.tags.length; i++) {
      let o = this.tags[i];
      if (Vh(e, o.tag) && (o.namespace === void 0 || e.namespaceURI == o.namespace) && (!o.context || n.matchesContext(o.context))) {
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
}, Wh = {
  head: !0,
  noscript: !0,
  object: !0,
  script: !0,
  style: !0,
  title: !0
}, Ic = { ol: !0, ul: !0 }, Ai = 1, ws = 2, ki = 4;
function Ka(t, e, n) {
  return e != null ? (e ? Ai : 0) | (e === "full" ? ws : 0) : t && t.whitespace == "pre" ? Ai | ws : n & ~ki;
}
class lo {
  constructor(e, n, r, i, o, s) {
    this.type = e, this.attrs = n, this.marks = r, this.solid = i, this.options = s, this.content = [], this.activeMarks = $t.none, this.match = o || (s & ki ? null : e.contentMatch);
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
    return this.type ? this.type.inlineContent : this.content.length ? this.content[0].isInline : e.parentNode && !Rc.hasOwnProperty(e.parentNode.nodeName.toLowerCase());
  }
}
class Ha {
  constructor(e, n, r) {
    this.parser = e, this.options = n, this.isOpen = r, this.open = 0, this.localPreserveWS = !1;
    let i = n.topNode, o, s = Ka(null, n.preserveWhitespace, 0) | (r ? ki : 0);
    i ? o = new lo(i.type, i.attrs, $t.none, !0, n.topMatch || i.type.contentMatch, s) : r ? o = new lo(null, null, $t.none, !0, null, s) : o = new lo(e.schema.topNodeType, null, $t.none, !0, null, s), this.nodes = [o], this.find = n.findPositions, this.needsBlock = !1;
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
    let r = e.nodeValue, i = this.top, o = i.options & ws ? "full" : this.localPreserveWS || (i.options & Ai) > 0, { schema: s } = this.parser;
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
    Ic.hasOwnProperty(s) && this.parser.normalizeLists && qh(e);
    let l = this.options.ruleFromNode && this.options.ruleFromNode(e) || (a = this.parser.matchTag(e, this, r));
    e: if (l ? l.ignore : Wh.hasOwnProperty(s))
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
      let s = $t.none;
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
    s.options & ki && s.content.length == 0 && (a |= ki);
    let l = $t.none;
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
function qh(t) {
  for (let e = t.firstChild, n = null; e; e = e.nextSibling) {
    let r = e.nodeType == 1 ? e.nodeName.toLowerCase() : null;
    r && Ic.hasOwnProperty(r) && n ? (n.appendChild(e), e = n) : r == "li" ? n = e : r && (n = null);
  }
}
function Vh(t, e) {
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
const $c = 65535, Dc = Math.pow(2, 16);
function Yh(t, e) {
  return t + e * Dc;
}
function Wa(t) {
  return t & $c;
}
function Uh(t) {
  return (t - (t & $c)) / Dc;
}
const Lc = 1, Pc = 2, bo = 4, zc = 8;
class ks {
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
    return (this.delInfo & zc) > 0;
  }
  /**
  Tells you whether the token before the mapped position was deleted.
  */
  get deletedBefore() {
    return (this.delInfo & (Lc | bo)) > 0;
  }
  /**
  True when the token after the mapped position was deleted.
  */
  get deletedAfter() {
    return (this.delInfo & (Pc | bo)) > 0;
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
class Cn {
  /**
  Create a position map. The modifications to the document are
  represented as an array of numbers, in which each group of three
  represents a modified chunk as `[start, oldSize, newSize]`.
  */
  constructor(e, n = !1) {
    if (this.ranges = e, this.inverted = n, !e.length && Cn.empty)
      return Cn.empty;
  }
  /**
  @internal
  */
  recover(e) {
    let n = 0, r = Wa(e);
    if (!this.inverted)
      for (let i = 0; i < r; i++)
        n += this.ranges[i * 3 + 2] - this.ranges[i * 3 + 1];
    return this.ranges[r * 3] + n + Uh(e);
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
        let m = e == (n < 0 ? l : d) ? null : Yh(a / 3, e - l), g = e == l ? Pc : e == d ? Lc : bo;
        return (n < 0 ? e != l : e != d) && (g |= zc), new ks(h, g, m);
      }
      i += u - c;
    }
    return r ? e + i : new ks(e + i, 0, null);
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
    return new Cn(this.ranges, !this.inverted);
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
    return e == 0 ? Cn.empty : new Cn(e < 0 ? [0, -e, 0] : [0, 0, e]);
  }
}
Cn.empty = new Cn([]);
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
    return r ? e : new ks(e, i, null);
  }
}
const ts = /* @__PURE__ */ Object.create(null);
class fn {
  /**
  Get the step map that represents the changes made by this step,
  and which can be used to transform between positions in the old
  and the new document.
  */
  getMap() {
    return Cn.empty;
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
    let r = ts[n.stepType];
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
    if (e in ts)
      throw new RangeError("Duplicate use of step JSON ID " + e);
    return ts[e] = n, n.prototype.jsonID = e, n;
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
    return new Pn(this.from, this.to, this.mark);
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
class Pn extends fn {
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
    return n.deleted && r.deleted || n.pos >= r.pos ? null : new Pn(n.pos, r.pos, this.mark);
  }
  merge(e) {
    return e instanceof Pn && e.mark.eq(this.mark) && this.from <= e.to && this.to >= e.from ? new Pn(Math.min(this.from, e.from), Math.max(this.to, e.to), this.mark) : null;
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
    return new Pn(n.from, n.to, e.markFromJSON(n.mark));
  }
}
fn.jsonID("removeMark", Pn);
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
    return new Ar(this.pos, this.mark);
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
class Ar extends fn {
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
    return n.deletedAfter ? null : new Ar(n.pos, this.mark);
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
    return new Ar(n.pos, e.markFromJSON(n.mark));
  }
}
fn.jsonID("removeNodeMark", Ar);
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
    return this.structure && Ss(e, this.from, this.to) ? Ut.fail("Structure replace would overwrite content") : Ut.fromReplace(e, this.from, this.to, this.slice);
  }
  getMap() {
    return new Cn([this.from, this.to - this.from, this.slice.size]);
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
class tn extends fn {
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
    if (this.structure && (Ss(e, this.from, this.gapFrom) || Ss(e, this.gapTo, this.to)))
      return Ut.fail("Structure gap-replace would overwrite content");
    let n = e.slice(this.gapFrom, this.gapTo);
    if (n.openStart || n.openEnd)
      return Ut.fail("Gap is not a flat range");
    let r = this.slice.insertAt(this.insert, n.content);
    return r ? Ut.fromReplace(e, this.from, this.to, r) : Ut.fail("Content does not fit in gap");
  }
  getMap() {
    return new Cn([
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
    return new tn(this.from, this.from + this.slice.size + n, this.from + this.insert, this.from + this.insert + n, e.slice(this.from, this.to).removeBetween(this.gapFrom - this.from, this.gapTo - this.from), this.gapFrom - this.from, this.structure);
  }
  map(e) {
    let n = e.mapResult(this.from, 1), r = e.mapResult(this.to, -1), i = this.from == this.gapFrom ? n.pos : e.map(this.gapFrom, -1), o = this.to == this.gapTo ? r.pos : e.map(this.gapTo, 1);
    return n.deletedAcross && r.deletedAcross || i < n.pos || o > r.pos ? null : new tn(n.pos, r.pos, i, o, this.slice, this.insert, this.structure);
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
    return new tn(n.from, n.to, n.gapFrom, n.gapTo, De.fromJSON(e, n.slice), n.insert, !!n.structure);
  }
}
fn.jsonID("replaceAround", tn);
function Ss(t, e, n) {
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
function Gh(t, e, n, r) {
  let i = [], o = [], s, a;
  t.doc.nodesBetween(e, n, (l, c, u) => {
    if (!l.isInline)
      return;
    let d = l.marks;
    if (!r.isInSet(d) && u.type.allowsMarkType(r.type)) {
      let f = Math.max(c, e), h = Math.min(c + l.nodeSize, n), m = r.addToSet(d);
      for (let g = 0; g < d.length; g++)
        d[g].isInSet(m) || (s && s.to == f && s.mark.eq(d[g]) ? s.to = h : i.push(s = new Pn(f, h, d[g])));
      a && a.to == f ? a.to = h : o.push(a = new ar(f, h, r));
    }
  }), i.forEach((l) => t.step(l)), o.forEach((l) => t.step(l));
}
function Jh(t, e, n, r) {
  let i = [], o = 0;
  t.doc.nodesBetween(e, n, (s, a) => {
    if (!s.isInline)
      return;
    o++;
    let l = null;
    if (r instanceof Wo) {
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
  }), i.forEach((s) => t.step(new Pn(s.from, s.to, s.style)));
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
        n.allowsMarkType(c.marks[f].type) || t.step(new Pn(a, u, c.marks[f]));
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
function Xh(t, e, n) {
  return (e == 0 || t.canReplace(e, t.childCount)) && (n == t.childCount || t.canReplace(0, n));
}
function ci(t) {
  let n = t.parent.content.cutByIndex(t.startIndex, t.endIndex);
  for (let r = t.depth, i = 0, o = 0; ; --r) {
    let s = t.$from.node(r), a = t.$from.index(r) + i, l = t.$to.indexAfter(r) - o;
    if (r < t.depth && s.canReplace(a, l, n))
      return r;
    if (r == 0 || s.type.spec.isolating || !Xh(s, a, l))
      break;
    a && (i = 1), l < s.childCount && (o = 1);
  }
  return null;
}
function Qh(t, e, n) {
  let { $from: r, $to: i, depth: o } = e, s = r.before(o + 1), a = i.after(o + 1), l = s, c = a, u = me.empty, d = 0;
  for (let m = o, g = !1; m > n; m--)
    g || r.index(m) > 0 ? (g = !0, u = me.from(r.node(m).copy(u)), d++) : l--;
  let f = me.empty, h = 0;
  for (let m = o, g = !1; m > n; m--)
    g || i.after(m + 1) < i.end(m) ? (g = !0, f = me.from(i.node(m).copy(f)), h++) : c++;
  t.step(new tn(l, c, s, a, new De(u.append(f), d, h), u.size - d, !0));
}
function Oc(t, e, n = null, r = t) {
  let i = Zh(t, e), o = i && ep(r, e);
  return o ? i.map(qa).concat({ type: e, attrs: n }).concat(o.map(qa)) : null;
}
function qa(t) {
  return { type: t, attrs: null };
}
function Zh(t, e) {
  let { parent: n, startIndex: r, endIndex: i } = t, o = n.contentMatchAt(r).findWrapping(e);
  if (!o)
    return null;
  let s = o.length ? o[0] : e;
  return n.canReplaceWith(r, i, s) ? o : null;
}
function ep(t, e) {
  let { parent: n, startIndex: r, endIndex: i } = t, o = n.child(r), s = e.contentMatch.findWrapping(o.type);
  if (!s)
    return null;
  let l = (s.length ? s[s.length - 1] : e).contentMatch;
  for (let c = r; l && c < i; c++)
    l = l.matchType(n.child(c).type);
  return !l || !l.validEnd ? null : s;
}
function tp(t, e, n) {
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
  t.step(new tn(i, o, i, o, new De(r, 0, 0), n.length, !0));
}
function np(t, e, n, r, i) {
  if (!r.isTextblock)
    throw new RangeError("Type given to setBlockType should be a textblock");
  let o = t.steps.length;
  t.doc.nodesBetween(e, n, (s, a) => {
    let l = typeof i == "function" ? i(s) : i;
    if (s.isTextblock && !s.hasMarkup(r, l) && rp(t.doc, t.mapping.slice(o).map(a), r)) {
      let c = null;
      if (r.schema.linebreakReplacement) {
        let h = r.whitespace == "pre", m = !!r.contentMatch.matchType(r.schema.linebreakReplacement);
        h && !m ? c = !1 : !h && m && (c = !0);
      }
      c === !1 && Bc(t, s, a, o), ea(t, t.mapping.slice(o).map(a, 1), r, void 0, c === null);
      let u = t.mapping.slice(o), d = u.map(a, 1), f = u.map(a + s.nodeSize, 1);
      return t.step(new tn(d, f, d + 1, f - 1, new De(me.from(r.create(l, null, s.marks)), 0, 0), 1, !0)), c === !0 && Fc(t, s, a, o), !1;
    }
  });
}
function Fc(t, e, n, r) {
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
function Bc(t, e, n, r) {
  e.forEach((i, o) => {
    if (i.type == i.type.schema.linebreakReplacement) {
      let s = t.mapping.slice(r).map(n + 1 + o);
      t.replaceWith(s, s + 1, e.type.schema.text(`
`));
    }
  });
}
function rp(t, e, n) {
  let r = t.resolve(e), i = r.index();
  return r.parent.canReplaceWith(i, i + 1, n);
}
function ip(t, e, n, r, i) {
  let o = t.doc.nodeAt(e);
  if (!o)
    throw new RangeError("No node at given position");
  n || (n = o.type);
  let s = n.create(r, null, i || o.marks);
  if (o.isLeaf)
    return t.replaceWith(e, e + o.nodeSize, s);
  if (!n.validContent(o.content))
    throw new RangeError("Invalid content for node type " + n.name);
  t.step(new tn(e, e + o.nodeSize, e + 1, e + o.nodeSize - 1, new De(me.from(s), 0, 0), 1, !0));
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
function op(t, e, n = 1, r) {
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
  return Kc(n.nodeBefore, n.nodeAfter) && n.parent.canReplace(r, r + 1);
}
function sp(t, e) {
  e.content.size || t.type.compatibleContent(e.type);
  let n = t.contentMatchAt(t.childCount), { linebreakReplacement: r } = t.type.schema;
  for (let i = 0; i < e.childCount; i++) {
    let o = e.child(i), s = o.type == r ? t.type.schema.nodes.text : o.type;
    if (n = n.matchType(s), !n || !t.type.allowsMarks(o.marks))
      return !1;
  }
  return n.validEnd;
}
function Kc(t, e) {
  return !!(t && e && !t.isLeaf && sp(t, e));
}
function qo(t, e, n = -1) {
  let r = t.resolve(e);
  for (let i = r.depth; ; i--) {
    let o, s, a = r.index(i);
    if (i == r.depth ? (o = r.nodeBefore, s = r.nodeAfter) : n > 0 ? (o = r.node(i + 1), a++, s = r.node(i).maybeChild(a)) : (o = r.node(i).maybeChild(a - 1), s = r.node(i + 1)), o && !o.isTextblock && Kc(o, s) && r.node(i).canReplace(a, a + 1))
      return e;
    if (i == 0)
      break;
    e = n < 0 ? r.before(i) : r.after(i);
  }
}
function ap(t, e, n) {
  let r = null, { linebreakReplacement: i } = t.doc.type.schema, o = t.doc.resolve(e - n), s = o.node().type;
  if (i && s.inlineContent) {
    let u = s.whitespace == "pre", d = !!s.contentMatch.matchType(i);
    u && !d ? r = !1 : !u && d && (r = !0);
  }
  let a = t.steps.length;
  if (r === !1) {
    let u = t.doc.resolve(e + n);
    Bc(t, u.node(), u.before(), a);
  }
  s.inlineContent && ea(t, e + n - 1, s, o.node().contentMatchAt(o.index()), r == null);
  let l = t.mapping.slice(a), c = l.map(e - n);
  if (t.step(new Yt(c, l.map(e + n, -1), De.empty, !0)), r === !0) {
    let u = t.doc.resolve(c);
    Fc(t, u.node(), u.before(), t.steps.length);
  }
  return t;
}
function lp(t, e, n) {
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
function Vo(t, e, n = e, r = De.empty) {
  if (e == n && !r.size)
    return null;
  let i = t.resolve(e), o = t.resolve(n);
  return Hc(i, o, r) ? new Yt(e, n, r) : new cp(i, o, r).fit();
}
function Hc(t, e, n) {
  return !n.openStart && !n.openEnd && t.start() == e.start() && t.parent.canReplace(t.index(), e.index(), n.content);
}
class cp {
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
    return e > -1 ? new tn(r.pos, e, this.$to.pos, this.$to.end(), l, n) : l.size || r.pos != this.$to.pos ? new Yt(r.pos, i.pos, l) : null;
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
        r ? (o = ns(this.unplaced.content, r - 1).firstChild, i = o.content) : i = this.unplaced.content;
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
    let { content: e, openStart: n, openEnd: r } = this.unplaced, i = ns(e, n);
    return !i.childCount || i.firstChild.isLeaf ? !1 : (this.unplaced = new De(e, n + 1, Math.max(r, i.size + n >= e.size - r ? n + 1 : 0)), !0);
  }
  dropNode() {
    let { content: e, openStart: n, openEnd: r } = this.unplaced, i = ns(e, n);
    if (i.childCount <= 1 && n > 0) {
      let o = e.size - n <= n + i.size;
      this.unplaced = new De(yi(e, n - 1, 1), n - 1, o ? n - 1 : r);
    } else
      this.unplaced = new De(yi(e, n, 1), n, r);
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
      let g = a.child(c), b = d.matchType(g.type);
      if (!b)
        break;
      c++, (c > 1 || l == 0 || g.content.size) && (d = b, u.push(_c(g.mark(f.allowedMarks(g.marks)), c == 1 ? l : 0, c == a.childCount ? h : -1)));
    }
    let m = c == a.childCount;
    m || (h = -1), this.placed = vi(this.placed, n, me.from(u)), this.frontier[n].match = d, m && h < 0 && r && r.type == this.frontier[this.depth].type && this.frontier.length > 1 && this.closeFrontierNode();
    for (let g = 0, b = a; g < h; g++) {
      let y = b.lastChild;
      this.frontier.push({ type: y.type, match: y.contentMatchAt(y.childCount) }), b = y.content;
    }
    this.unplaced = m ? e == 0 ? De.empty : new De(yi(s.content, e - 1, 1), e - 1, h < 0 ? s.openEnd : e - 1) : new De(yi(s.content, e, c), s.openStart, s.openEnd);
  }
  mustMoveInline() {
    if (!this.$to.parent.isTextblock)
      return -1;
    let e = this.frontier[this.depth], n;
    if (!e.type.isTextblock || !rs(this.$to, this.$to.depth, e.type, e.match, !1) || this.$to.depth == this.depth && (n = this.findCloseLevel(this.$to)) && n.depth == this.depth)
      return -1;
    let { depth: r } = this.$to, i = this.$to.after(r);
    for (; r > 1 && i == this.$to.end(--r); )
      ++i;
    return i;
  }
  findCloseLevel(e) {
    e: for (let n = Math.min(this.depth, e.depth); n >= 0; n--) {
      let { match: r, type: i } = this.frontier[n], o = n < e.depth && e.end(n + 1) == e.pos + (e.depth - (n + 1)), s = rs(e, n, i, r, o);
      if (s) {
        for (let a = n - 1; a >= 0; a--) {
          let { match: l, type: c } = this.frontier[a], u = rs(e, a, c, l, !0);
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
    n.fit.childCount && (this.placed = vi(this.placed, n.depth, n.fit)), e = n.move;
    for (let r = n.depth + 1; r <= e.depth; r++) {
      let i = e.node(r), o = i.type.contentMatch.fillBefore(i.content, !0, e.index(r));
      this.openFrontierNode(i.type, i.attrs, o);
    }
    return e;
  }
  openFrontierNode(e, n = null, r) {
    let i = this.frontier[this.depth];
    i.match = i.match.matchType(e), this.placed = vi(this.placed, this.depth, me.from(e.create(n, r))), this.frontier.push({ type: e, match: e.contentMatch });
  }
  closeFrontierNode() {
    let n = this.frontier.pop().match.fillBefore(me.empty, !0);
    n.childCount && (this.placed = vi(this.placed, this.frontier.length, n));
  }
}
function yi(t, e, n) {
  return e == 0 ? t.cutByIndex(n, t.childCount) : t.replaceChild(0, t.firstChild.copy(yi(t.firstChild.content, e - 1, n)));
}
function vi(t, e, n) {
  return e == 0 ? t.append(n) : t.replaceChild(t.childCount - 1, t.lastChild.copy(vi(t.lastChild.content, e - 1, n)));
}
function ns(t, e) {
  for (let n = 0; n < e; n++)
    t = t.firstChild.content;
  return t;
}
function _c(t, e, n) {
  if (e <= 0)
    return t;
  let r = t.content;
  return e > 1 && (r = r.replaceChild(0, _c(r.firstChild, e - 1, r.childCount == 1 ? n - 1 : 0))), e > 0 && (r = t.type.contentMatch.fillBefore(r).append(r), n <= 0 && (r = r.append(t.type.contentMatch.matchFragment(r).fillBefore(me.empty, !0)))), t.copy(r);
}
function rs(t, e, n, r, i) {
  let o = t.node(e), s = i ? t.indexAfter(e) : t.index(e);
  if (s == o.childCount && !n.compatibleContent(o.type))
    return null;
  let a = r.fillBefore(o.content, !0, s);
  return a && !up(n, o.content, s) ? a : null;
}
function up(t, e, n) {
  for (let r = n; r < e.childCount; r++)
    if (!t.allowsMarks(e.child(r).marks))
      return !0;
  return !1;
}
function dp(t) {
  return t.spec.defining || t.spec.definingForContent;
}
function fp(t, e, n, r) {
  if (!r.size)
    return t.deleteRange(e, n);
  let i = t.doc.resolve(e), o = t.doc.resolve(n);
  if (Hc(i, o, r))
    return t.step(new Yt(e, n, r));
  let s = Wc(i, o);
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
    let h = c[f], m = dp(h.type);
    if (m && !h.sameMarkup(i.node(Math.abs(a) - 1)))
      u = f;
    else if (m || !h.type.isTextblock)
      break;
  }
  for (let f = r.openStart; f >= 0; f--) {
    let h = (f + u + 1) % (r.openStart + 1), m = c[h];
    if (m)
      for (let g = 0; g < s.length; g++) {
        let b = s[(g + l) % s.length], y = !0;
        b < 0 && (y = !1, b = -b);
        let x = i.node(b - 1), w = i.index(b - 1);
        if (x.canReplaceWith(w, w, m.type, m.marks))
          return t.replace(i.before(b), y ? o.after(b) : n, new De(jc(r.content, 0, r.openStart, h), h, r.openEnd));
      }
  }
  let d = t.steps.length;
  for (let f = s.length - 1; f >= 0 && (t.replace(e, n, r), !(t.steps.length > d)); f--) {
    let h = s[f];
    h < 0 || (e = i.before(h), n = o.after(h));
  }
}
function jc(t, e, n, r, i) {
  if (e < n) {
    let o = t.firstChild;
    t = t.replaceChild(0, o.copy(jc(o.content, e + 1, n, r, o)));
  }
  if (e > r) {
    let o = i.contentMatchAt(0), s = o.fillBefore(t).append(t);
    t = s.append(o.matchFragment(s).fillBefore(me.empty, !0));
  }
  return t;
}
function hp(t, e, n, r) {
  if (!r.isInline && e == n && t.doc.resolve(e).parent.content.size) {
    let i = lp(t.doc, e, r.type);
    i != null && (e = n = i);
  }
  t.replaceRange(e, n, new De(me.from(r), 0, 0));
}
function pp(t, e, n) {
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
  let o = Wc(r, i);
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
function Wc(t, e) {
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
    return Cn.empty;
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
    return Cn.empty;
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
let ti = class extends Error {
};
ti = function t(e) {
  let n = Error.call(this, e);
  return n.__proto__ = t.prototype, n;
};
ti.prototype = Object.create(Error.prototype);
ti.prototype.constructor = ti;
ti.prototype.name = "TransformError";
class mp {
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
    let i = Vo(this.doc, e, n, r);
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
    return fp(this, e, n, r), this;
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
    return hp(this, e, n, r), this;
  }
  /**
  Delete the given range, expanding it to cover fully covered
  parent nodes until a valid replace is found.
  */
  deleteRange(e, n) {
    return pp(this, e, n), this;
  }
  /**
  Split the content in the given range off from its parent, if there
  is sibling content before or after it, and move it up the tree to
  the depth specified by `target`. You'll probably want to use
  [`liftTarget`](https://prosemirror.net/docs/ref/#transform.liftTarget) to compute `target`, to make
  sure the lift is valid.
  */
  lift(e, n) {
    return Qh(this, e, n), this;
  }
  /**
  Join the blocks around the given position. If depth is 2, their
  last and first siblings are also joined, and so on.
  */
  join(e, n = 1) {
    return ap(this, e, n), this;
  }
  /**
  Wrap the given [range](https://prosemirror.net/docs/ref/#model.NodeRange) in the given set of wrappers.
  The wrappers are assumed to be valid in this position, and should
  probably be computed with [`findWrapping`](https://prosemirror.net/docs/ref/#transform.findWrapping).
  */
  wrap(e, n) {
    return tp(this, e, n), this;
  }
  /**
  Set the type of all textblocks (partly) between `from` and `to` to
  the given node type with the given attributes.
  */
  setBlockType(e, n = e, r, i = null) {
    return np(this, e, n, r, i), this;
  }
  /**
  Change the type, attributes, and/or marks of the node at `pos`.
  When `type` isn't given, the existing node type is preserved,
  */
  setNodeMarkup(e, n, r = null, i) {
    return ip(this, e, n, r, i), this;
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
    return this.step(new Ri(e, n)), this;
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
    if (n instanceof $t)
      n.isInSet(r.marks) && this.step(new Ar(e, n));
    else {
      let i = r.marks, o, s = [];
      for (; o = n.isInSet(i); )
        s.push(new Ar(e, o)), i = o.removeFromSet(i);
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
    return op(this, e, n, r), this;
  }
  /**
  Add the given mark to the inline content between `from` and `to`.
  */
  addMark(e, n, r) {
    return Gh(this, e, n, r), this;
  }
  /**
  Remove marks from inline nodes between `from` and `to`. When
  `mark` is a single mark, remove precisely that mark. When it is
  a mark type, remove all marks of that type. When it is null,
  remove all marks of any type.
  */
  removeMark(e, n, r) {
    return Jh(this, e, n, r), this;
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
const is = /* @__PURE__ */ Object.create(null);
class Ft {
  /**
  Initialize a selection with the head and anchor and ranges. If no
  ranges are given, constructs a single range across `$anchor` and
  `$head`.
  */
  constructor(e, n, r) {
    this.$anchor = e, this.$head = n, this.ranges = r || [new gp(e.min(n), e.max(n))];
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
    let r = is[n.type];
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
    if (e in is)
      throw new RangeError("Duplicate use of selection JSON ID " + e);
    return is[e] = n, n.prototype.jsonID = e, n;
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
class gp {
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
    return new Yo(this.anchor, this.head);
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
class Yo {
  constructor(e, n) {
    this.anchor = e, this.head = n;
  }
  map(e) {
    return new Yo(e.map(this.anchor), e.map(this.head));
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
    return n ? new Yo(r, r) : new ta(r);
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
    return yp;
  }
}
Ft.jsonID("all", zn);
const yp = {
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
  if (!(i instanceof Yt || i instanceof tn))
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
const qc = (t, e) => t.selection.empty ? !1 : (e && e(t.tr.deleteSelection().scrollIntoView()), !0);
function Vc(t, e) {
  let { $cursor: n } = t.selection;
  return !n || (e ? !e.endOfTextblock("backward", t) : n.parentOffset > 0) ? null : n;
}
const Yc = (t, e, n) => {
  let r = Vc(t, n);
  if (!r)
    return !1;
  let i = na(r);
  if (!i) {
    let s = r.blockRange(), a = s && ci(s);
    return a == null ? !1 : (e && e(t.tr.lift(s, a).scrollIntoView()), !0);
  }
  let o = i.nodeBefore;
  if (nu(t, i, e, -1))
    return !0;
  if (r.parent.content.size == 0 && (ni(o, "end") || Dt.isSelectable(o)))
    for (let s = r.depth; ; s--) {
      let a = Vo(t.doc, r.before(s), r.after(s), De.empty);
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
}, vp = (t, e, n) => {
  let r = Vc(t, n);
  if (!r)
    return !1;
  let i = na(r);
  return i ? Uc(t, i, e) : !1;
}, bp = (t, e, n) => {
  let r = Jc(t, n);
  if (!r)
    return !1;
  let i = ra(r);
  return i ? Uc(t, i, e) : !1;
};
function Uc(t, e, n) {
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
  let c = Vo(t.doc, o, l, De.empty);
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
const Gc = (t, e, n) => {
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
function Jc(t, e) {
  let { $cursor: n } = t.selection;
  return !n || (e ? !e.endOfTextblock("forward", t) : n.parentOffset < n.parent.content.size) ? null : n;
}
const Xc = (t, e, n) => {
  let r = Jc(t, n);
  if (!r)
    return !1;
  let i = ra(r);
  if (!i)
    return !1;
  let o = i.nodeAfter;
  if (nu(t, i, e, 1))
    return !0;
  if (r.parent.content.size == 0 && (ni(o, "start") || Dt.isSelectable(o))) {
    let s = Vo(t.doc, r.before(), r.after(), De.empty);
    if (s && s.slice.size < s.to - s.from) {
      if (e) {
        let a = t.tr.step(s);
        a.setSelection(ni(o, "start") ? Ft.findFrom(a.doc.resolve(a.mapping.map(i.pos)), 1) : Dt.create(a.doc, a.mapping.map(i.pos))), e(a.scrollIntoView());
      }
      return !0;
    }
  }
  return o.isAtom && i.depth == r.depth - 1 ? (e && e(t.tr.delete(i.pos, i.pos + o.nodeSize).scrollIntoView()), !0) : !1;
}, Qc = (t, e, n) => {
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
const xp = (t, e) => {
  let n = t.selection, r = n instanceof Dt, i;
  if (r) {
    if (n.node.isTextblock || !Dr(t.doc, n.from))
      return !1;
    i = n.from;
  } else if (i = qo(t.doc, n.from, -1), i == null)
    return !1;
  if (e) {
    let o = t.tr.join(i);
    r && o.setSelection(Dt.create(o.doc, i - t.doc.resolve(i).nodeBefore.nodeSize)), e(o.scrollIntoView());
  }
  return !0;
}, wp = (t, e) => {
  let n = t.selection, r;
  if (n instanceof Dt) {
    if (n.node.isTextblock || !Dr(t.doc, n.to))
      return !1;
    r = n.to;
  } else if (r = qo(t.doc, n.to, 1), r == null)
    return !1;
  return e && e(t.tr.join(r).scrollIntoView()), !0;
}, kp = (t, e) => {
  let { $from: n, $to: r } = t.selection, i = n.blockRange(r), o = i && ci(i);
  return o == null ? !1 : (e && e(t.tr.lift(i, o).scrollIntoView()), !0);
}, Zc = (t, e) => {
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
const Sp = (t, e) => {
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
}, eu = (t, e) => {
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
}, tu = (t, e) => {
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
function Cp(t) {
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
const Np = Cp(), Mp = (t, e) => {
  let { $from: n, to: r } = t.selection, i, o = n.sharedDepth(r);
  return o == 0 ? !1 : (i = n.before(o), e && e(t.tr.setSelection(Dt.create(t.doc, i))), !0);
};
function Ep(t, e, n) {
  let r = e.nodeBefore, i = e.nodeAfter, o = e.index();
  return !r || !i || !r.type.compatibleContent(i.type) ? !1 : !r.content.size && e.parent.canReplace(o - 1, o) ? (n && n(t.tr.delete(e.pos - r.nodeSize, e.pos).scrollIntoView()), !0) : !e.parent.canReplace(o, o + 1) || !(i.isTextblock || Dr(t.doc, e.pos)) ? !1 : (n && n(t.tr.join(e.pos).scrollIntoView()), !0);
}
function nu(t, e, n, r) {
  let i = e.nodeBefore, o = e.nodeAfter, s, a, l = i.type.spec.isolating || o.type.spec.isolating;
  if (!l && Ep(t, e, n))
    return !0;
  let c = !l && e.parent.canReplace(e.index(), e.index() + 1);
  if (c && (s = (a = i.contentMatchAt(i.childCount)).findWrapping(o.type)) && a.matchType(s[0] || o.type).validEnd) {
    if (n) {
      let h = e.pos + o.nodeSize, m = me.empty;
      for (let y = s.length - 1; y >= 0; y--)
        m = me.from(s[y].create(null, m));
      m = me.from(i.copy(m));
      let g = t.tr.step(new tn(e.pos - 1, h, e.pos, h, new De(m, 1, 0), s.length, !0)), b = g.doc.resolve(h + 2 * s.length);
      b.nodeAfter && b.nodeAfter.type == i.type && Dr(g.doc, b.pos) && g.join(b.pos), n(g.scrollIntoView());
    }
    return !0;
  }
  let u = o.type.spec.isolating || r > 0 && l ? null : Ft.findFrom(e, 1), d = u && u.$from.blockRange(u.$to), f = d && ci(d);
  if (f != null && f >= e.depth)
    return n && n(t.tr.lift(d, f).scrollIntoView()), !0;
  if (c && ni(o, "start", !0) && ni(i, "end")) {
    let h = i, m = [];
    for (; m.push(h), !h.isTextblock; )
      h = h.lastChild;
    let g = o, b = 1;
    for (; !g.isTextblock; g = g.firstChild)
      b++;
    if (h.canReplace(h.childCount, h.childCount, g.content)) {
      if (n) {
        let y = me.empty;
        for (let w = m.length - 1; w >= 0; w--)
          y = me.from(m[w].copy(y));
        let x = t.tr.step(new tn(e.pos - m.length, e.pos + o.nodeSize, e.pos + b, e.pos + o.nodeSize - b, new De(y, m.length, 0), 0, !0));
        n(x.scrollIntoView());
      }
      return !0;
    }
  }
  return !1;
}
function ru(t) {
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
const Tp = ru(-1), Ap = ru(1);
function Rp(t, e = null) {
  return function(n, r) {
    let { $from: i, $to: o } = n.selection, s = i.blockRange(o), a = s && Oc(s, t, e);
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
oa(qc, Yc, Gc);
oa(qc, Xc, Qc);
oa(Zc, eu, tu, Np);
typeof navigator < "u" ? /Mac|iP(hone|[oa]d)/.test(navigator.platform) : typeof os < "u" && os.platform && os.platform() == "darwin";
function Ip(t, e = null) {
  return function(n, r) {
    let { $from: i, $to: o } = n.selection, s = i.blockRange(o);
    if (!s)
      return !1;
    let a = r ? n.tr : null;
    return $p(a, s, t, e) ? (r && r(a.scrollIntoView()), !0) : !1;
  };
}
function $p(t, e, n, r = null) {
  let i = !1, o = e, s = e.$from.doc;
  if (e.depth >= 2 && e.$from.node(e.depth - 1).type.compatibleContent(n) && e.startIndex == 0) {
    if (e.$from.index(e.depth - 1) == 0)
      return !1;
    let l = s.resolve(e.start - 2);
    o = new Ro(l, l, e.depth), e.endIndex < e.parent.childCount && (e = new Ro(e.$from, s.resolve(e.$to.end(e.depth)), e.depth)), i = !0;
  }
  let a = Oc(o, n, r, e);
  return a ? (t && Dp(t, e, a, i, n), !0) : !1;
}
function Dp(t, e, n, r, i) {
  let o = me.empty;
  for (let u = n.length - 1; u >= 0; u--)
    o = me.from(n[u].type.create(n[u].attrs, o));
  t.step(new tn(e.start - (r ? 2 : 0), e.end, e.start, e.end, new De(o, 0, 0), n.length, !0));
  let s = 0;
  for (let u = 0; u < n.length; u++)
    n[u].type == i && (s = u + 1);
  let a = n.length - s, l = e.start + n.length - (r ? 2 : 0), c = e.parent;
  for (let u = e.startIndex, d = e.endIndex, f = !0; u < d; u++, f = !1)
    !f && Qn(t.doc, l, a) && (t.split(l, a), l += 2 * a), l += c.child(u).nodeSize;
  return t;
}
function Lp(t) {
  return function(e, n) {
    let { $from: r, $to: i } = e.selection, o = r.blockRange(i, (s) => s.childCount > 0 && s.firstChild.type == t);
    return o ? n ? r.node(o.depth - 1).type == t ? Pp(e, n, t, o) : zp(e, n, o) : !0 : !1;
  };
}
function Pp(t, e, n, r) {
  let i = t.tr, o = r.end, s = r.$to.end(r.depth);
  o < s && (i.step(new tn(o - 1, s, o, s, new De(me.from(n.create(null, r.parent.copy())), 1, 0), 1, !0)), r = new Ro(i.doc.resolve(r.$from.pos), i.doc.resolve(s), r.depth));
  const a = ci(r);
  if (a == null)
    return !1;
  i.lift(r, a);
  let l = i.doc.resolve(i.mapping.map(o, -1) - 1);
  return Dr(i.doc, l.pos) && l.nodeBefore.type == l.nodeAfter.type && i.join(l.pos), e(i.scrollIntoView()), !0;
}
function zp(t, e, n) {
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
  return r.step(new tn(d - (a ? 1 : 0), f + (l ? 1 : 0), d + 1, f - 1, new De((a ? me.empty : me.from(i.copy(me.empty))).append(l ? me.empty : me.from(i.copy(me.empty))), a ? 0 : 1, l ? 0 : 1), a ? 0 : 1)), e(r.scrollIntoView()), !0;
}
function Op(t) {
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
      n(e.tr.step(new tn(f - (c ? 3 : 1), h, f, h, d, 1, !0)).scrollIntoView());
    }
    return !0;
  };
}
function iu(t) {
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
var Fp = class ou {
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
        const b = this.buildProps(c, n), y = h(...g)(b);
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
    const e = ou.createFakeChain();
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
      state: iu({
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
const Bp = () => ({ editor: t, view: e }) => (requestAnimationFrame(() => {
  if (!t.isDestroyed) {
    var n;
    e.dom.blur(), (n = window) === null || n === void 0 || (n = n.getSelection()) === null || n === void 0 || n.removeAllRanges();
  }
}), !0), Kp = (t = !0) => ({ commands: e }) => e.setContent("", { emitUpdate: t }), Hp = () => ({ state: t, tr: e, dispatch: n }) => {
  const { selection: r } = e, { ranges: i } = r;
  return n && i.forEach(({ $from: o, $to: s }) => {
    t.doc.nodesBetween(o.pos, s.pos, (a, l) => {
      if (a.type.isText) return;
      const { doc: c, mapping: u } = e, d = c.resolve(u.map(l)), f = c.resolve(u.map(l + a.nodeSize)), h = d.blockRange(f);
      if (!h) return;
      const m = ci(h);
      if (a.type.isTextblock) {
        const { defaultType: g } = d.parent.contentMatchAt(d.index());
        e.setNodeMarkup(h.start, g);
      }
      (m || m === 0) && e.lift(h, m);
    });
  }), !0;
}, _p = (t) => (e) => t(e), jp = () => ({ state: t, dispatch: e }) => eu(t, e), Wp = (t, e) => ({ editor: n, tr: r }) => {
  const { state: i } = n, o = i.doc.slice(t.from, t.to);
  r.deleteRange(t.from, t.to);
  const s = r.mapping.map(e);
  return r.insert(s, o.content), r.setSelection(new an(r.doc.resolve(Math.max(s - 1, 0)))), !0;
}, qp = () => ({ tr: t, dispatch: e }) => {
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
const Vp = (t) => ({ tr: e, state: n, dispatch: r }) => {
  const i = dn(t, n.schema), o = e.selection.$anchor;
  for (let s = o.depth; s > 0; s -= 1) if (o.node(s).type === i) {
    if (r) {
      const a = o.before(s), l = o.after(s);
      e.delete(a, l).scrollIntoView();
    }
    return !0;
  }
  return !1;
}, Yp = (t) => ({ tr: e, dispatch: n }) => {
  const { from: r, to: i } = t;
  return n && e.delete(r, i), !0;
}, Up = (t) => t.content ? /^text(\*|\+)/.test(t.content) : !1, Xa = (t, e, n) => {
  if (!t.parent.isInline || n === "left" && t.pos > t.start() || n === "right" && t.pos < t.end()) return t.pos;
  const r = e.nodes[t.parent.type.name].spec;
  return Up(r) ? n === "left" ? t.start() - 1 : t.end() + 1 : t.pos;
}, Gp = (t, e, n) => ({
  from: Xa(t, n, "left"),
  to: Xa(e, n, "right")
}), Jp = () => ({ state: t, dispatch: e }) => {
  if (t.selection.empty) return !1;
  if (e) {
    const n = t.tr, { ranges: r } = t.selection, i = n.steps.length;
    r.forEach((o) => {
      const s = n.mapping.slice(i), a = n.doc.resolve(s.map(o.$from.pos)), l = n.doc.resolve(s.map(o.$to.pos)), { from: c, to: u } = Gp(a, l, t.schema);
      n.deleteRange(c, u);
    }), n.selection.empty || n.setSelection(an.near(n.doc.resolve(n.selection.from))), n.scrollIntoView(), e(n);
  }
  return !0;
}, Xp = () => ({ commands: t }) => t.keyboardShortcut("Enter"), Qp = () => ({ state: t, dispatch: e }) => Sp(t, e);
function Zp(t) {
  return Object.prototype.toString.call(t) === "[object RegExp]";
}
function Lo(t, e, n = { strict: !0 }) {
  const r = Object.keys(e);
  return r.length ? r.every((i) => n.strict ? e[i] === t[i] : Zp(e[i]) ? e[i].test(t[i]) : e[i] === t[i]) : !0;
}
function su(t, e, n = {}) {
  return t.find((r) => r.type === e && Lo(Object.fromEntries(Object.keys(n).map((i) => [i, r.attrs[i]])), n));
}
function Qa(t, e, n = {}) {
  return !!su(t, e, n);
}
function au(t, e, n) {
  if (!t || !e) return;
  let r = t.parent.childAfter(t.parentOffset);
  if ((!r.node || !r.node.marks.some((l) => l.type === e)) && (r = t.parent.childBefore(t.parentOffset)), !r.node || !r.node.marks.some((l) => l.type === e)) return;
  if (!n) {
    const l = r.node.marks.find((c) => c.type === e);
    l && (n = l.attrs);
  }
  if (!su([...r.node.marks], e, n)) return;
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
function hr(t, e) {
  if (typeof t == "string") {
    if (!e.marks[t]) throw Error(`There is no mark type named '${t}'. Maybe you forgot to add the extension?`);
    return e.marks[t];
  }
  return t;
}
const em = (t, e) => ({ tr: n, state: r, dispatch: i }) => {
  const o = hr(t, r.schema), { doc: s, selection: a } = n, { $from: l, from: c, to: u } = a;
  if (i) {
    const d = au(l, o, e);
    if (d && d.from <= c && d.to >= u) {
      const f = an.create(s, d.from, d.to);
      n.setSelection(f);
    }
  }
  return !0;
}, tm = (t) => (e) => {
  const n = typeof t == "function" ? t(e) : t;
  for (let r = 0; r < n.length; r += 1) if (n[r](e)) return !0;
  return !1;
};
function lu(t) {
  return t instanceof an;
}
function xr(t = 0, e = 0, n = 0) {
  return Math.min(Math.max(t, e), n);
}
function nm(t, e = null) {
  if (!e) return null;
  const n = Vr.atStart(t), r = Vr.atEnd(t);
  if (e === "start" || e === !0) return n;
  if (e === "end") return r;
  const i = n.from, o = r.to;
  return e === "all" ? an.create(t, xr(0, i, o), xr(t.content.size, i, o)) : an.create(t, xr(e, i, o), xr(e, i, o));
}
function Za() {
  return ["Android"].includes(navigator.platform) || /android/i.test(navigator.userAgent);
}
function Po() {
  return [
    "iPad Simulator",
    "iPhone Simulator",
    "iPod Simulator",
    "iPad",
    "iPhone",
    "iPod"
  ].includes(navigator.platform) || navigator.userAgent.includes("Mac") && "ontouchend" in document;
}
function rm() {
  return typeof navigator < "u" ? /^((?!chrome|android).)*safari/i.test(navigator.userAgent) : !1;
}
const im = (t = null, e = {}) => ({ editor: n, view: r, tr: i, dispatch: o }) => {
  e = {
    scrollIntoView: !0,
    ...e
  };
  const s = () => {
    (Po() || Za()) && r.dom.focus(), rm() && !Po() && !Za() && r.dom.focus({ preventScroll: !0 }), requestAnimationFrame(() => {
      n.isDestroyed || (r.focus(), e != null && e.scrollIntoView && n.commands.scrollIntoView());
    });
  };
  try {
    if (r.hasFocus() && t === null || t === !1) return !0;
  } catch {
    return !1;
  }
  if (o && t === null && !lu(n.state.selection))
    return s(), !0;
  const a = nm(i.doc, t) || n.state.selection, l = n.state.selection.eq(a);
  return o && (l || i.setSelection(a), l && i.storedMarks && i.setStoredMarks(i.storedMarks), s()), !0;
}, om = (t, e) => (n) => t.every((r, i) => e(r, {
  ...n,
  index: i
})), sm = (t, e) => ({ tr: n, commands: r }) => r.insertContentAt({
  from: n.selection.from,
  to: n.selection.to
}, t, e), cu = (t) => {
  const e = t.childNodes;
  for (let n = e.length - 1; n >= 0; n -= 1) {
    const r = e[n];
    r.nodeType === 3 && r.nodeValue && /^(\n\s\s|\n)$/.test(r.nodeValue) ? t.removeChild(r) : r.nodeType === 1 && cu(r);
  }
  return t;
};
function uo(t) {
  if (typeof window > "u") throw new Error("[tiptap error]: there is no window object available, so this function cannot be used");
  const e = `<body>${t}</body>`, n = new window.DOMParser().parseFromString(e, "text/html").body;
  return cu(n);
}
function uu(t) {
  return typeof (t == null ? void 0 : t.nodesBetween) == "function";
}
function ri(t, e, n) {
  if (uu(t)) return t;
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
      const l = new Hh({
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
function du(t) {
  return !("type" in t);
}
function fu(t, e, n) {
  const r = t.steps.length - 1;
  if (r < e) return;
  const i = t.steps[r];
  if (!(i instanceof Yt || i instanceof tn)) return;
  const o = t.mapping.maps[r];
  let s = 0;
  o.forEach((a, l, c, u) => {
    s === 0 && (s = u);
  }), t.setSelection(Vr.near(t.doc.resolve(s), n));
}
const am = (t, e, n) => ({ tr: r, dispatch: i, editor: o }) => {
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
      ri(e, o.schema, {
        parseOptions: c,
        errorOnInvalidContent: !0
      });
    } catch (b) {
      l(b);
    }
    try {
      var s;
      a = ri(e, o.schema, {
        parseOptions: c,
        errorOnInvalidContent: (s = n.errorOnInvalidContent) !== null && s !== void 0 ? s : o.options.enableContentCheck
      });
    } catch (b) {
      return l(b), !1;
    }
    let { from: u, to: d } = typeof t == "number" ? {
      from: t,
      to: t
    } : {
      from: t.from,
      to: t.to
    }, f = !0, h = !0;
    const m = du(a) ? a.content : [a];
    if (m.forEach((b) => {
      b.check(), f = f ? b.isText && b.marks.length === 0 : !1, h = h ? b.isBlock : !1;
    }), u === d && h) {
      const { parent: b } = r.doc.resolve(u);
      b.isTextblock && !b.type.spec.code && !b.childCount && (u -= 1, d += 1);
    }
    let g;
    if (f)
      Array.isArray(e) ? g = e.map((b) => b.text || "").join("") : uu(e) ? g = m.map((b) => {
        var y;
        return (y = b.text) !== null && y !== void 0 ? y : "";
      }).join("") : typeof e == "object" && e && e.text ? g = e.text : g = e, r.insertText(g, u, d);
    else {
      g = me.from(m);
      const b = r.doc.resolve(u), y = b.node(), x = b.parentOffset === 0, w = y.isText || y.isTextblock, S = y.content.size > 0;
      x && w && S && h && (u = Math.max(0, u - 1)), r.replaceWith(u, d, m);
    }
    n.updateSelection && fu(r, r.steps.length - 1, -1), n.applyInputRules && r.setMeta("applyInputRules", {
      from: u,
      text: g
    }), n.applyPasteRules && r.setMeta("applyPasteRules", {
      from: u,
      text: g
    });
  }
  return !0;
};
function hu(t) {
  for (let e = 0; e < t.edgeCount; e += 1) {
    const { type: n } = t.edge(e);
    if (n.isTextblock && !n.hasRequiredAttrs()) return n;
  }
  return null;
}
const lm = (t = {}) => ({ tr: e, dispatch: n, editor: r }) => {
  const { pos: i, attrs: o, content: s, updateSelection: a = !0 } = t;
  let l;
  typeof i == "number" ? l = e.doc.resolve(i) : i ? l = i : l = e.selection.$from;
  const c = hu(l.parent.contentMatchAt(l.index()));
  if (!c) return !1;
  const u = Object.keys(c.spec.attrs || {}), d = o ? Object.fromEntries(Object.entries(o).filter(([h]) => u.includes(h))) : {};
  let f;
  if (s) {
    const h = ri(s, r.schema);
    f = c.createAndFill(d, h);
  } else f = c.createAndFill(d);
  return f ? (n && (e.insert(l.pos, f), a && fu(e, e.steps.length - 1, -1)), !0) : !1;
}, cm = () => ({ state: t, dispatch: e }) => xp(t, e), um = () => ({ state: t, dispatch: e }) => wp(t, e), dm = () => ({ state: t, dispatch: e }) => Yc(t, e), fm = () => ({ state: t, dispatch: e }) => Xc(t, e), hm = () => ({ state: t, dispatch: e, tr: n }) => {
  try {
    const r = qo(t.doc, t.selection.$from.pos, -1);
    return r == null ? !1 : (n.join(r, 2), e && e(n), !0);
  } catch {
    return !1;
  }
}, pm = () => ({ state: t, dispatch: e, tr: n }) => {
  try {
    const r = qo(t.doc, t.selection.$from.pos, 1);
    return r == null ? !1 : (n.join(r, 2), e && e(n), !0);
  } catch {
    return !1;
  }
}, mm = () => ({ state: t, dispatch: e }) => vp(t, e), gm = () => ({ state: t, dispatch: e }) => bp(t, e);
function pu() {
  return typeof navigator < "u" ? /Mac/.test(navigator.platform) : !1;
}
function ym(t) {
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
      Po() || pu() ? s = !0 : i = !0;
    else throw new Error(`Unrecognized modifier name: ${l}`);
  }
  return r && (n = `Alt-${n}`), i && (n = `Ctrl-${n}`), s && (n = `Meta-${n}`), o && (n = `Shift-${n}`), n;
}
const vm = (t) => ({ editor: e, view: n, tr: r, dispatch: i }) => {
  const o = ym(t).split(/-(?!$)/), s = o.find((c) => ![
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
  const l = i - r, c = a.filter((u) => s ? s.name === u.node.type.name : !0).filter((u) => Lo(u.node.attrs, n, { strict: !1 }));
  return o ? !!c.length : c.reduce((u, d) => u + d.to - d.from, 0) >= l;
}
const bm = (t, e = {}) => ({ state: n, dispatch: r }) => sa(n, dn(t, n.schema), e) ? kp(n, r) : !1, xm = () => ({ state: t, dispatch: e }) => tu(t, e), wm = (t) => ({ state: e, dispatch: n }) => {
  const r = dn(t, e.schema);
  return Lp(r)(e, n);
}, km = () => ({ state: t, dispatch: e }) => Zc(t, e);
function mu(t, e) {
  return e.nodes[t] ? "node" : e.marks[t] ? "mark" : null;
}
function el(t, e) {
  const n = typeof e == "string" ? [e] : e;
  return Object.keys(t).reduce((r, i) => (n.includes(i) || (r[i] = t[i]), r), {});
}
const Sm = (t, e) => ({ tr: n, state: r, dispatch: i }) => {
  let o = null, s = null;
  const a = mu(typeof t == "string" ? t : t.name, r.schema);
  if (!a) return !1;
  a === "node" && (o = dn(t, r.schema)), a === "mark" && (s = hr(t, r.schema));
  let l = !1;
  return n.selection.ranges.forEach((c) => {
    r.doc.nodesBetween(c.$from.pos, c.$to.pos, (u, d) => {
      o && o === u.type && (l = !0, i && n.setNodeMarkup(d, void 0, el(u.attrs, e))), s && u.marks.length && u.marks.forEach((f) => {
        s === f.type && (l = !0, i && n.addMark(d, d + u.nodeSize, s.create(el(f.attrs, e))));
      });
    });
  }), l;
}, Cm = () => ({ tr: t, dispatch: e }) => (e && t.scrollIntoView(), !0), Nm = () => ({ tr: t, dispatch: e }) => {
  if (e) {
    const n = new Md(t.doc);
    t.setSelection(n);
  }
  return !0;
}, Mm = () => ({ state: t, dispatch: e }) => Gc(t, e), Em = () => ({ state: t, dispatch: e }) => Qc(t, e), Tm = () => ({ state: t, dispatch: e }) => Mp(t, e), Am = () => ({ state: t, dispatch: e }) => Ap(t, e), Rm = () => ({ state: t, dispatch: e }) => Tp(t, e);
function Im(t, e, n = {}, r = {}) {
  return ri(t, e, {
    slice: !1,
    parseOptions: n,
    errorOnInvalidContent: r.errorOnInvalidContent
  });
}
const $m = (t, { errorOnInvalidContent: e, emitUpdate: n = !0, parseOptions: r = {} } = {}) => ({ editor: i, tr: o, dispatch: s, commands: a }) => {
  const { doc: l } = o;
  if (r.preserveWhitespace !== "full") {
    const c = Im(t, i.schema, r, { errorOnInvalidContent: e ?? i.options.enableContentCheck });
    if (s) {
      const u = du(c) ? c.content : [c];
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
function Dm(t, e) {
  const n = hr(e, t.schema), { from: r, to: i, empty: o } = t.selection, s = [];
  o ? (t.storedMarks && s.push(...t.storedMarks), s.push(...t.selection.$head.marks())) : t.doc.nodesBetween(r, i, (l) => {
    s.push(...l.marks);
  });
  const a = s.find((l) => l.type.name === n.name);
  return a ? { ...a.attrs } : {};
}
function Lm(t, e) {
  const n = new mp(t);
  return e.forEach((r) => {
    r.steps.forEach((i) => {
      n.step(i);
    });
  }), n;
}
function Pm(t, e) {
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
  return (e) => Pm(e.$from, t);
}
function Ii(t, e, n) {
  return t.config[e] === void 0 && t.parent ? Ii(t.parent, e, n) : typeof t.config[e] == "function" ? t.config[e].bind({
    ...n,
    parent: t.parent ? Ii(t.parent, e, n) : null
  }) : t.config[e];
}
function zm(t) {
  return typeof t == "function";
}
function Cs(t, e = void 0, ...n) {
  return zm(t) ? e ? t.bind(e)(...n) : t(...n) : t;
}
function gu(t) {
  return {
    baseExtensions: t.filter((e) => e.type === "extension"),
    nodeExtensions: t.filter((e) => e.type === "node"),
    markExtensions: t.filter((e) => e.type === "mark")
  };
}
function Om(t, e, n) {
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
function Fm(t) {
  return Object.fromEntries(Object.entries(t.nodes).filter(([, e]) => e.spec.toText).map(([e, n]) => [e, n.spec.toText]));
}
function Bm(t, e = JSON.stringify) {
  const n = {};
  return t.filter((r) => {
    const i = e(r);
    return Object.prototype.hasOwnProperty.call(n, i) ? !1 : n[i] = !0;
  });
}
function Km(t) {
  const e = Bm(t);
  return e.length === 1 ? e : e.filter((n, r) => !e.filter((i, o) => o !== r).some((i) => n.oldRange.from >= i.oldRange.from && n.oldRange.to <= i.oldRange.to && n.newRange.from >= i.newRange.from && n.newRange.to <= i.newRange.to));
}
function Hm(t) {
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
  }), Km(r);
}
function xo(t, e, n) {
  return Object.fromEntries(Object.entries(n).filter(([r]) => {
    const i = t.find((o) => o.type === e && o.name === r);
    return i ? i.attribute.keepOnSplit : !1;
  }));
}
function _m(t, e, n = {}) {
  const { empty: r, ranges: i } = t.selection, o = e ? hr(e, t.schema) : null;
  if (r) return !!(t.storedMarks || t.selection.$from.marks()).filter((u) => o ? o.name === u.type.name : !0).find((u) => Lo(u.attrs, n, { strict: !1 }));
  let s = 0;
  const a = [];
  if (i.forEach(({ $from: u, $to: d }) => {
    const f = u.pos, h = d.pos;
    t.doc.nodesBetween(f, h, (m, g) => {
      if (o && m.inlineContent && !m.type.allowsMarkType(o)) return !1;
      if (!m.isText && !m.marks.length) return;
      const b = Math.max(f, g), y = Math.min(h, g + m.nodeSize), x = y - b;
      s += x, a.push(...m.marks.map((w) => ({
        mark: w,
        from: b,
        to: y
      })));
    });
  }), s === 0) return !1;
  const l = a.filter((u) => o ? o.name === u.mark.type.name : !0).filter((u) => Lo(u.mark.attrs, n, { strict: !1 })).reduce((u, d) => u + d.to - d.from, 0), c = a.filter((u) => o ? u.mark.type !== o && u.mark.type.excludes(o) : !0).reduce((u, d) => u + d.to - d.from, 0);
  return (l > 0 ? l + c : l) >= s;
}
function ss(t, e) {
  const { nodeExtensions: n } = gu(e), r = n.find((o) => o.name === t);
  if (!r) return !1;
  const i = Cs(Ii(r, "group", {
    name: r.name,
    options: r.options,
    storage: r.storage
  }));
  return typeof i != "string" ? !1 : i.split(" ").includes("list");
}
function yu(t, { checkChildren: e = !0, ignoreWhitespace: n = !1 } = {}) {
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
      i !== !1 && (yu(o, {
        ignoreWhitespace: n,
        checkChildren: e
      }) || (i = !1));
    }), i;
  }
  return !1;
}
function jm(t, e, n) {
  const { selection: r } = e;
  let i = null;
  if (lu(r) && (i = r.$cursor), i) {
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
const Wm = (t, e = {}) => ({ tr: n, state: r, dispatch: i }) => {
  const { selection: o } = n, { empty: s, ranges: a } = o, l = hr(t, r.schema);
  if (i)
    if (s) {
      const c = Dm(r, l);
      n.addStoredMark(l.create({
        ...c,
        ...e
      }));
    } else a.forEach((c) => {
      const u = c.$from.pos, d = c.$to.pos;
      r.doc.nodesBetween(u, d, (f, h) => {
        const m = Math.max(h, u), g = Math.min(h + f.nodeSize, d);
        f.marks.find((b) => b.type === l) ? f.marks.forEach((b) => {
          l === b.type && n.addMark(m, g, l.create({
            ...b.attrs,
            ...e
          }));
        }) : n.addMark(m, g, l.create(e));
      });
    });
  return jm(r, n, l);
}, qm = (t, e) => ({ tr: n }) => (n.setMeta(t, e), !0), Vm = (t, e = {}) => ({ state: n, dispatch: r, chain: i }) => {
  const o = dn(t, n.schema);
  let s;
  return n.selection.$anchor.sameParent(n.selection.$head) && (s = n.selection.$anchor.parent.attrs), o.isTextblock ? i().command(({ commands: a }) => Ja(o, {
    ...s,
    ...e
  })(n) ? !0 : a.clearNodes()).command(({ state: a }) => Ja(o, {
    ...s,
    ...e
  })(a, r)).run() : (console.warn('[tiptap warn]: Currently "setNode()" only supports text block nodes.'), !1);
}, Ym = (t) => ({ tr: e, dispatch: n }) => {
  if (n) {
    const { doc: r } = e, i = xr(t, 0, r.content.size), o = pn.create(r, i);
    e.setSelection(o);
  }
  return !0;
}, Um = (t, e) => ({ tr: n, state: r, dispatch: i }) => {
  const { selection: o } = r;
  let s, a;
  return typeof e == "number" ? (s = e, a = e) : e && "from" in e && "to" in e ? (s = e.from, a = e.to) : (s = o.from, a = o.to), i && n.doc.nodesBetween(s, a, (l, c) => {
    l.isText || n.setNodeMarkup(c, void 0, {
      ...l.attrs,
      dir: t
    });
  }), !0;
}, Gm = (t) => ({ tr: e, dispatch: n }) => {
  if (n) {
    const { doc: r } = e, { from: i, to: o } = typeof t == "number" ? {
      from: t,
      to: t
    } : t, s = an.atStart(r).from, a = an.atEnd(r).to, l = xr(i, s, a), c = xr(o, s, a), u = an.create(r, l, c);
    e.setSelection(u);
  }
  return !0;
}, Jm = (t) => ({ state: e, dispatch: n }) => {
  const r = dn(t, e.schema);
  return Op(r)(e, n);
};
function tl(t, e) {
  const n = t.storedMarks || t.selection.$to.parentOffset && t.selection.$from.marks();
  if (n) {
    const r = n.filter((i) => e == null ? void 0 : e.includes(i.type.name));
    t.tr.ensureMarks(r);
  }
}
const Xm = ({ keepMarks: t = !0 } = {}) => ({ tr: e, state: n, dispatch: r, editor: i }) => {
  const { selection: o, doc: s } = e, { $from: a, $to: l } = o, c = i.extensionManager.attributes, u = xo(c, a.node().type.name, a.node().attrs);
  if (o instanceof pn && o.node.isBlock)
    return !a.parentOffset || !Qn(s, a.pos) ? !1 : (r && (t && tl(n, i.extensionManager.splittableMarks), e.split(a.pos).scrollIntoView()), !0);
  if (!a.parent.isBlock) return !1;
  const d = l.parentOffset === l.parent.content.size, f = a.depth === 0 ? void 0 : hu(a.node(-1).contentMatchAt(a.indexAfter(-1)));
  let h = d && f ? [{
    type: f,
    attrs: u
  }] : void 0, m = Qn(e.doc, e.mapping.map(a.pos), 1, h);
  if (!h && !m && Qn(e.doc, e.mapping.map(a.pos), 1, f ? [{ type: f }] : void 0) && (m = !0, h = f ? [{
    type: f,
    attrs: u
  }] : void 0), r) {
    if (m && (o instanceof an && e.deleteSelection(), e.split(e.mapping.map(a.pos), 1, h), f && !d && !a.parentOffset && a.parent.type !== f)) {
      const g = e.mapping.map(a.before()), b = e.doc.resolve(g);
      a.node(-1).canReplaceWith(b.index(), b.index() + 1, f) && e.setNodeMarkup(e.mapping.map(a.before()), f);
    }
    t && tl(n, i.extensionManager.splittableMarks), e.scrollIntoView();
  }
  return m;
}, Qm = (t, e = {}) => ({ tr: n, state: r, dispatch: i, editor: o }) => {
  const s = dn(t, r.schema), { $from: a, $to: l } = r.selection, c = r.selection.node;
  if (c && c.isBlock || a.depth < 2 || !a.sameParent(l)) return !1;
  const u = a.node(-1);
  if (u.type !== s) return !1;
  const d = o.extensionManager.attributes;
  if (a.parent.content.size === 0 && a.node(-1).childCount === a.indexAfter(-1)) {
    if (a.depth === 2 || a.node(-3).type !== s || a.index(-2) !== a.node(-2).childCount - 1) return !1;
    if (i) {
      var f;
      let y = me.empty;
      const x = a.index(-1) ? 1 : a.index(-2) ? 2 : 3;
      for (let E = a.depth - x; E >= a.depth - 3; E -= 1) y = me.from(a.node(E).copy(y));
      const w = a.indexAfter(-1) < a.node(-2).childCount ? 1 : a.indexAfter(-2) < a.node(-3).childCount ? 2 : 3, S = {
        ...xo(d, a.node().type.name, a.node().attrs),
        ...e
      }, C = ((f = s.contentMatch.defaultType) === null || f === void 0 ? void 0 : f.createAndFill(S)) || void 0;
      y = y.append(me.from(s.createAndFill(null, C) || void 0));
      const M = a.before(a.depth - (x - 1));
      n.replace(M, a.after(-w), new De(y, 4 - x, 0));
      let D = -1;
      n.doc.nodesBetween(M, n.doc.content.size, (E, k) => {
        if (D > -1) return !1;
        E.isTextblock && E.content.size === 0 && (D = k + 1);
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
    const { selection: y, storedMarks: x } = r, { splittableMarks: w } = o.extensionManager, S = x || y.$to.parentOffset && y.$from.marks();
    if (n.split(a.pos, 2, b).scrollIntoView(), !S || !i) return !0;
    const C = S.filter((M) => w.includes(M.type.name));
    n.ensureMarks(C);
  }
  return !0;
};
function nl(t) {
  return !t || t === "1" ? null : t;
}
function vu(t, e) {
  return nl(t) === nl(e);
}
const as = (t, e) => {
  const n = aa((o) => o.type === e)(t.selection);
  if (!n) return !0;
  const r = t.doc.resolve(Math.max(0, n.pos - 1)).before(n.depth);
  if (r === void 0) return !0;
  const i = t.doc.nodeAt(r);
  return !(n.node.type === (i == null ? void 0 : i.type) && Dr(t.doc, n.pos)) || !vu(n.node.attrs.type, i == null ? void 0 : i.attrs.type) || t.join(n.pos), !0;
}, ls = (t, e) => {
  const n = aa((o) => o.type === e)(t.selection);
  if (!n) return !0;
  const r = t.doc.resolve(n.start).after(n.depth);
  if (r === void 0) return !0;
  const i = t.doc.nodeAt(r);
  return !(n.node.type === (i == null ? void 0 : i.type) && Dr(t.doc, r)) || !vu(n.node.attrs.type, i == null ? void 0 : i.attrs.type) || t.join(r), !0;
};
function Zm(t) {
  const e = t.doc, n = e.firstChild;
  if (!n) return null;
  const r = e.resolve(1), i = e.resolve(n.nodeSize - 1);
  return an.between(r, i);
}
const eg = (t, e, n, r = {}) => ({ editor: i, tr: o, state: s, dispatch: a, chain: l, commands: c, can: u }) => {
  const { extensions: d, splittableMarks: f } = i.extensionManager, h = dn(t, s.schema), m = dn(e, s.schema), { selection: g, storedMarks: b } = s, { $from: y, $to: x } = g, w = y.blockRange(x), S = b || g.$to.parentOffset && g.$from.marks();
  if (!w) return !1;
  const C = aa((V) => ss(V.type.name, d))(g), M = g.from === 0 && g.to === s.doc.content.size, D = s.doc.content.content, E = D.length === 1 ? D[0] : null, k = M && E && ss(E.type.name, d) ? {
    node: E,
    pos: 0
  } : null, T = C ?? k, A = !!C && w.depth >= 1 && w.depth - C.depth <= 1, L = !!k;
  if ((A || L) && T) {
    if (T.node.type === h)
      return M && L ? l().command(({ tr: V, dispatch: q }) => {
        const J = Zm(V);
        return J ? (V.setSelection(J), q && q(V), !0) : !1;
      }).liftListItem(m).run() : c.liftListItem(m);
    if (ss(T.node.type.name, d) && h.validContent(T.node.content)) return l().command(() => (o.setNodeMarkup(T.pos, h), !0)).command(() => as(o, h)).command(() => ls(o, h)).run();
  }
  return !n || !S || !a ? l().command(() => u().wrapInList(h, r) ? !0 : c.clearNodes()).wrapInList(h, r).command(() => as(o, h)).command(() => ls(o, h)).run() : l().command(() => {
    const V = u().wrapInList(h, r), q = S.filter((J) => f.includes(J.type.name));
    return o.ensureMarks(q), V ? !0 : c.clearNodes();
  }).wrapInList(h, r).command(() => as(o, h)).command(() => ls(o, h)).run();
}, tg = (t, e = {}, n = {}) => ({ state: r, commands: i }) => {
  const { extendEmptyMarkRange: o = !1 } = n, s = hr(t, r.schema);
  return _m(r, s, e) ? i.unsetMark(s, { extendEmptyMarkRange: o }) : i.setMark(s, e);
}, ng = (t, e, n = {}) => ({ state: r, commands: i }) => {
  const o = dn(t, r.schema), s = dn(e, r.schema), a = sa(r, o, n);
  let l;
  return r.selection.$anchor.sameParent(r.selection.$head) && (l = r.selection.$anchor.parent.attrs), a ? i.setNode(s, l) : i.setNode(o, {
    ...l,
    ...n
  });
}, rg = (t, e = {}) => ({ state: n, commands: r }) => {
  const i = dn(t, n.schema);
  return sa(n, i, e) ? r.lift(i) : r.wrapIn(i, e);
}, ig = () => ({ state: t, dispatch: e }) => {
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
}, og = (t = {}) => ({ tr: e, dispatch: n, editor: r }) => {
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
}, sg = (t, e = {}) => ({ tr: n, state: r, dispatch: i }) => {
  const { extendEmptyMarkRange: o = !1 } = e, { selection: s } = n, a = hr(t, r.schema), { $from: l, empty: c, ranges: u } = s;
  if (!i) return !0;
  if (c && o) {
    var d;
    let { from: f, to: h } = s;
    const m = au(l, a, (d = l.marks().find((g) => g.type === a)) === null || d === void 0 ? void 0 : d.attrs);
    m && (f = m.from, h = m.to), n.removeMark(f, h, a);
  } else u.forEach((f) => {
    n.removeMark(f.$from.pos, f.$to.pos, a);
  });
  return n.removeStoredMark(a), !0;
}, ag = (t) => ({ tr: e, state: n, dispatch: r }) => {
  const { selection: i } = n;
  let o, s;
  return typeof t == "number" ? (o = t, s = t) : t && "from" in t && "to" in t ? (o = t.from, s = t.to) : (o = i.from, s = i.to), r && e.doc.nodesBetween(o, s, (a, l) => {
    if (a.isText) return;
    const c = { ...a.attrs };
    delete c.dir, e.setNodeMarkup(l, void 0, c);
  }), !0;
}, lg = (t, e = {}) => ({ tr: n, state: r, dispatch: i }) => {
  let o = null, s = null;
  const a = mu(typeof t == "string" ? t : t.name, r.schema);
  if (!a) return !1;
  a === "node" && (o = dn(t, r.schema)), a === "mark" && (s = hr(t, r.schema));
  let l = !1;
  return n.selection.ranges.forEach((c) => {
    const u = c.$from.pos, d = c.$to.pos;
    let f, h, m, g;
    n.selection.empty ? r.doc.nodesBetween(u, d, (b, y) => {
      o && o === b.type && (l = !0, m = Math.max(y, u), g = Math.min(y + b.nodeSize, d), f = y, h = b);
    }) : r.doc.nodesBetween(u, d, (b, y) => {
      y < u && o && o === b.type && (l = !0, m = Math.max(y, u), g = Math.min(y + b.nodeSize, d), f = y, h = b), y >= u && y <= d && (o && o === b.type && (l = !0, i && n.setNodeMarkup(y, void 0, {
        ...b.attrs,
        ...e
      })), s && b.marks.length && b.marks.forEach((x) => {
        if (s === x.type && (l = !0, i)) {
          const w = Math.max(y, u), S = Math.min(y + b.nodeSize, d);
          n.addMark(w, S, s.create({
            ...x.attrs,
            ...e
          }));
        }
      }));
    }), h && (f !== void 0 && i && n.setNodeMarkup(f, void 0, {
      ...h.attrs,
      ...e
    }), s && h.marks.length && h.marks.forEach((b) => {
      s === b.type && i && n.addMark(m, g, s.create({
        ...b.attrs,
        ...e
      }));
    }));
  }), l;
}, cg = new Dn("__tiptap_decorations__"), ug = (t) => ({ tr: e, dispatch: n }) => (n && e.setMeta(cg, {
  type: "force",
  name: t
}), !0), dg = (t, e = {}) => ({ state: n, dispatch: r }) => {
  const i = dn(t, n.schema);
  return Rp(i, e)(n, r);
}, fg = (t, e = {}) => ({ state: n, dispatch: r }) => {
  const i = dn(t, n.schema);
  return Ip(i, e)(n, r);
};
var hg = /* @__PURE__ */ Ch({
  blur: () => Bp,
  clearContent: () => Kp,
  clearNodes: () => Hp,
  command: () => _p,
  createParagraphNear: () => jp,
  cut: () => Wp,
  deleteCurrentNode: () => qp,
  deleteNode: () => Vp,
  deleteRange: () => Yp,
  deleteSelection: () => Jp,
  enter: () => Xp,
  exitCode: () => Qp,
  extendMarkRange: () => em,
  first: () => tm,
  focus: () => im,
  forEach: () => om,
  insertContent: () => sm,
  insertContentAt: () => am,
  insertDefaultBlock: () => lm,
  joinBackward: () => dm,
  joinDown: () => um,
  joinForward: () => fm,
  joinItemBackward: () => hm,
  joinItemForward: () => pm,
  joinTextblockBackward: () => mm,
  joinTextblockForward: () => gm,
  joinUp: () => cm,
  keyboardShortcut: () => vm,
  lift: () => bm,
  liftEmptyBlock: () => xm,
  liftListItem: () => wm,
  newlineInCode: () => km,
  resetAttributes: () => Sm,
  scrollIntoView: () => Cm,
  selectAll: () => Nm,
  selectNodeBackward: () => Mm,
  selectNodeForward: () => Em,
  selectParentNode: () => Tm,
  selectTextblockEnd: () => Am,
  selectTextblockStart: () => Rm,
  setContent: () => $m,
  setMark: () => Wm,
  setMeta: () => qm,
  setNode: () => Vm,
  setNodeSelection: () => Ym,
  setTextDirection: () => Um,
  setTextSelection: () => Gm,
  sinkListItem: () => Jm,
  splitBlock: () => Xm,
  splitListItem: () => Qm,
  toggleList: () => eg,
  toggleMark: () => tg,
  toggleNode: () => ng,
  toggleWrap: () => rg,
  undoInputRule: () => ig,
  unsetAllMarks: () => og,
  unsetMark: () => sg,
  unsetTextDirection: () => ag,
  updateAttributes: () => lg,
  updateDecorations: () => ug,
  wrapIn: () => dg,
  wrapInList: () => fg
});
typeof process < "u" && process.env.NODE_ENV;
function pg(t) {
  return Object.prototype.toString.call(t).slice(8, -1);
}
function fo(t) {
  return pg(t) !== "Object" ? !1 : t.constructor === Object && Object.getPrototypeOf(t) === Object.prototype;
}
function bu(t, e) {
  const n = { ...t };
  return fo(t) && fo(e) && Object.keys(e).forEach((r) => {
    fo(e[r]) && fo(t[r]) ? n[r] = bu(t[r], e[r]) : n[r] = e[r];
  }), n;
}
var xu = class {
  constructor(t = {}) {
    this.type = "extendable", this.parent = null, this.child = null, this.name = "", this.config = { name: this.name }, this.config = {
      ...this.config,
      ...t
    }, this.name = this.config.name;
  }
  get options() {
    return { ...Cs(Ii(this, "addOptions", { name: this.name })) };
  }
  get storage() {
    return { ...Cs(Ii(this, "addStorage", {
      name: this.name,
      options: this.options
    })) };
  }
  configure(t = {}) {
    const e = this.extend({
      ...this.config,
      addOptions: () => bu(this.options, t)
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
}, mg = class wu extends xu {
  constructor(...e) {
    super(...e), this.type = "mark";
  }
  /**
  * Create a new Mark instance
  * @param config - Mark configuration object or a function that returns a configuration object
  */
  static create(e = {}) {
    const n = typeof e == "function" ? e() : e;
    return new wu(n);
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
}, Nn = class ku extends xu {
  constructor(...e) {
    super(...e), this.type = "extension";
  }
  /**
  * Create a new Extension instance
  * @param config - Extension configuration object or a function that returns a configuration object
  */
  static create(e = {}) {
    const n = typeof e == "function" ? e() : e;
    return new ku(n);
  }
  configure(e) {
    return super.configure(e);
  }
  extend(e) {
    const n = typeof e == "function" ? e() : e;
    return super.extend(n);
  }
};
Nn.create({
  name: "clipboardTextSerializer",
  addOptions() {
    return { blockSeparator: void 0 };
  },
  addProseMirrorPlugins() {
    return [new jn({
      key: new Dn("clipboardTextSerializer"),
      props: { clipboardTextSerializer: () => {
        const { editor: t } = this, { state: e, schema: n } = t, { doc: r, selection: i } = e, o = Fm(n), { blockSeparator: s } = this.options, a = {
          ...s !== void 0 ? { blockSeparator: s } : {},
          textSerializers: o
        };
        return [...i.ranges].sort((l, c) => l.$from.pos - c.$from.pos).map(({ $from: l, $to: c }) => Om(r, {
          from: l.pos,
          to: c.pos
        }, a)).join(s ?? `

`);
      } }
    })];
  }
});
Nn.create({
  name: "commands",
  addCommands() {
    return { ...hg };
  }
});
Nn.create({
  name: "delete",
  onUpdate({ transaction: t, appendedTransactions: e }) {
    var n, r;
    const i = () => {
      var o, s, a;
      if ((o = (s = this.editor.options.coreExtensionOptions) === null || s === void 0 || (s = s.delete) === null || s === void 0 || (a = s.filterTransaction) === null || a === void 0 ? void 0 : a.call(s, t)) !== null && o !== void 0 ? o : t.getMeta("y-sync$")) return;
      const l = Lm(t.before, [t, ...e]);
      Hm(l).forEach((u) => {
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
        if (u instanceof Pn) {
          var f, h;
          const m = c.slice(d).map(u.from, -1), g = c.slice(d).map(u.to), b = c.invert().map(m, -1), y = c.invert().map(g), x = m > 0 ? (f = l.doc.nodeAt(m - 1)) === null || f === void 0 ? void 0 : f.marks.some((S) => S.eq(u.mark)) : !1, w = (h = l.doc.nodeAt(g)) === null || h === void 0 ? void 0 : h.marks.some((S) => S.eq(u.mark));
          this.editor.emit("delete", {
            type: "mark",
            mark: u.mark,
            from: u.from,
            to: u.to,
            deletedRange: {
              from: b,
              to: y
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
Nn.create({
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
Nn.create({
  name: "editable",
  addProseMirrorPlugins() {
    return [new jn({
      key: new Dn("editable"),
      props: { editable: () => this.editor.options.editable }
    })];
  }
});
const gg = new Dn("focusEvents");
Nn.create({
  name: "focusEvents",
  addProseMirrorPlugins() {
    const { editor: t } = this;
    return [new jn({
      key: gg,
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
Nn.create({
  name: "keymap",
  addKeyboardShortcuts() {
    const t = () => this.editor.commands.first(({ commands: s }) => [
      () => s.undoInputRule(),
      () => s.command(({ tr: a }) => {
        const { selection: l, doc: c } = a, { empty: u, $anchor: d } = l, { pos: f, parent: h } = d, m = d.parent.isTextblock && f > 0 ? a.doc.resolve(f - 1) : d, g = m.parent.type.spec.isolating, b = d.pos - d.parentOffset, y = g && m.parent.childCount === 1 ? b === d.pos : Vr.atStart(c).from === f;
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
    return Po() || pu() ? o : i;
  },
  addProseMirrorPlugins() {
    return [new jn({
      key: new Dn("clearDocument"),
      appendTransaction: (t, e, n) => {
        if (t.some((h) => h.getMeta("composition"))) return;
        const r = t.some((h) => h.docChanged) && !e.doc.eq(n.doc), i = t.some((h) => h.getMeta("preventClearDocument"));
        if (!r || i) return;
        const { empty: o, from: s, to: a } = e.selection, l = Vr.atStart(e.doc).from, c = Vr.atEnd(e.doc).to;
        if (o || !(s === l && a === c) || !yu(n.doc)) return;
        const u = n.tr, d = iu({
          state: n,
          transaction: u
        }), { commands: f } = new Fp({
          editor: this.editor,
          state: d
        });
        if (f.clearNodes(), !!u.steps.length)
          return u;
      }
    })];
  }
});
Nn.create({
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
Nn.create({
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
Nn.create({
  name: "textDirection",
  addOptions() {
    return { direction: void 0 };
  },
  addGlobalAttributes() {
    if (!this.options.direction) return [];
    const { nodeExtensions: t } = gu(this.extensions);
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
const yg = /* @__PURE__ */ new Set(["b", "strong", "i", "em", "u", "s", "strike", "br", "div", "p", "span", "a"]), vg = /* @__PURE__ */ new Set([
  "font-family",
  "font-size",
  "font-weight",
  "font-style",
  "text-decoration",
  "text-align",
  "color"
]), bg = /^(https?:\/\/|mailto:)/i;
function xg(t) {
  if (!t) return "";
  const e = [];
  for (const n of t.split(";")) {
    const r = n.indexOf(":");
    if (r < 0) continue;
    const i = n.slice(0, r).trim().toLowerCase(), o = n.slice(r + 1).trim();
    vg.has(i) && o && e.push(`${i}: ${o}`);
  }
  return e.join("; ");
}
function Ns(t) {
  if (t.nodeType === Node.TEXT_NODE) return t;
  if (t.nodeType !== Node.ELEMENT_NODE) return document.createTextNode("");
  const e = t, n = e.tagName.toLowerCase(), r = () => {
    const a = document.createDocumentFragment();
    for (const l of Array.from(e.childNodes)) a.appendChild(Ns(l));
    return a;
  };
  if (!yg.has(n)) return r();
  if (n === "a") {
    const a = e.getAttribute("href") || "";
    if (!bg.test(a)) return r();
  }
  const i = document.createElement(n), o = e.getAttribute("style"), s = xg(o || "");
  if (s && i.setAttribute("style", s), n === "span") {
    const a = e.getAttribute("data-text-style");
    a && i.setAttribute("data-text-style", a);
  }
  if (n === "a") {
    i.setAttribute("href", e.getAttribute("href"));
    const a = e.getAttribute("target"), l = e.getAttribute("rel");
    a && i.setAttribute("target", a), l && i.setAttribute("rel", l);
  }
  for (const a of Array.from(e.childNodes)) i.appendChild(Ns(a));
  return i;
}
function Su(t) {
  return t.replace(/&nbsp;/g, " ").replace(/\u00A0/g, " ");
}
function wg(t) {
  const e = Su(t);
  if (!e || !e.includes("<")) return e;
  const n = document.createElement("template");
  n.innerHTML = e;
  const r = document.createDocumentFragment();
  for (const s of Array.from(n.content.childNodes)) r.appendChild(Ns(s));
  const i = document.createElement("div");
  return i.appendChild(r), i.innerHTML.replace(/<strong(\s|>)/gi, "<b$1").replace(/<\/strong>/gi, "</b>").replace(/<em(\s|>)/gi, "<i$1").replace(/<\/em>/gi, "</i>").replace(/<p([^>]*)><\/p>/gi, "<p$1><br></p>");
}
function Eb(t) {
  const e = Su(t);
  if (!e || !e.includes("<")) return e;
  const n = document.createElement("template");
  return n.innerHTML = e, (n.content.textContent || "").replace(/\u00A0/g, " ").replace(/[ \t]+\n/g, `
`).replace(/\n{3,}/g, `

`).trim();
}
function Tb(t) {
  return t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
function kg(t) {
  return t.replace(/<span data-type="token"[^>]*>\{\{([^{}]+)\}\}<\/span>/g, "{{$1}}");
}
function rl(t) {
  return t.replace(/\{\{([^{}]+)\}\}/g, (e, n) => `<span data-type="token" data-field="${n}">{{${n}}}</span>`);
}
const Sg = { text: "#52525b" }, Cg = ({ node: t, selected: e, extension: n, editor: r, view: i, getPos: o }) => {
  var f;
  const s = t.attrs.field ?? "", a = n.options, l = ((f = a.resolve) == null ? void 0 : f.call(a, s)) ?? null, c = (l == null ? void 0 : l.color) ?? Sg, u = (l == null ? void 0 : l.label) ?? `{{${s}}}`, d = l == null ? void 0 : l.nested;
  return /* @__PURE__ */ p(
    Sd,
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
          const C = r.commands.activateTokenPart;
          if (C != null && C(m)) {
            (w = a.onTokenClick) == null || w.call(a, s, g, m);
            return;
          }
        }
        const y = i.state.doc.resolve(m), x = y.nodeAfter;
        x && pn.isSelectable(x) && i.dispatch(i.state.tr.setSelection(new pn(y))), (S = a.onTokenClick) == null || S.call(a, s, g, m);
      },
      children: d ? /* @__PURE__ */ p("span", { className: "rt-token-nested", children: u }) : u
    }
  );
}, Ng = zd.extend({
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
    return kd(Cg);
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
    return ["span", wd({ "data-type": "token" }, e), `{{${t.attrs.field ?? ""}}}`];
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
function Mg(t, e) {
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
function Rr(t, e, n) {
  return Bt(t) && Bt(e) && n($i(t), $i(e));
}
function Jn(t, e, n) {
  const r = Mg(t, e);
  if (!r) return null;
  const { parent: i, index: o } = r;
  let s = o, a = o;
  for (; s > 0; ) {
    const h = i.maybeChild(s - 1), m = i.maybeChild(s);
    if (!Rr(h, m, n)) break;
    s--;
  }
  for (; a + 1 < i.childCount; ) {
    const h = i.maybeChild(a), m = i.maybeChild(a + 1);
    if (!Rr(h, m, n)) break;
    a++;
  }
  let l = e;
  for (let h = o - 1; h >= s; h--) l -= i.child(h).nodeSize;
  let c = e + i.child(o).nodeSize;
  for (let h = o + 1; h <= a; h++) c += i.child(h).nodeSize;
  const u = [], d = [];
  let f = l;
  for (let h = s; h <= a; h++)
    u.push(f), d.push($i(i.child(h))), f += i.child(h).nodeSize;
  return { start: l, end: c, positions: u, keys: d };
}
function Wr(t, e, n) {
  const r = t.resolve(e);
  return r.parentOffset <= 0 || r.parentOffset >= r.parent.content.size ? !1 : Rr(r.nodeBefore, r.nodeAfter, n);
}
function qr(t, e, n) {
  const r = t.resolve(e), i = r.nodeBefore, o = r.nodeAfter;
  return Rr(i, o, n) ? Jn(t, e - i.nodeSize, n) : Bt(o) ? Jn(t, e, n) : Bt(i) ? Jn(t, e - i.nodeSize, n) : null;
}
function Ms(t, e, n) {
  const r = t.resolve(e), i = r.nodeAfter, o = r.nodeBefore;
  return !Bt(i) || !Rr(o, i, n) ? null : $i(o);
}
function Eg(t, e) {
  const n = /* @__PURE__ */ new Map();
  return t.descendants((r, i, o, s) => {
    if (r.type.name !== "token") return;
    const a = o == null ? void 0 : o.maybeChild(s - 1), l = o == null ? void 0 : o.maybeChild(s + 1);
    return n.set(i, {
      linkedPrev: Rr(a, r, e),
      linkedNext: Rr(r, l, e)
    }), !1;
  }), n;
}
function Tg(t, e, n, r) {
  if (e == null || !n || !r || n.left === 0 && n.right === 0 && r.left === 0 && r.right === 0) return t.start;
  const i = Math.min(n.left, r.left), o = Math.max(n.right, r.right);
  return e < (i + o) / 2 ? t.start : t.end;
}
function Ag(t, e, n, r, i) {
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
    return Bt(a) && Ms(t, e.pos, n) != null ? e.pos : null;
  }
  if (e.empty) return null;
  const { from: r, to: i } = e;
  if (r >= i) return null;
  const o = t.nodeAt(r);
  if (!Bt(o)) return null;
  if (r + o.nodeSize === i)
    return Ms(t, r, n) != null ? r : null;
  const s = Jn(t, r, n);
  return s && s.start === r && s.end === i && s.positions.length > 1 ? s.positions[s.positions.length - 1] : null;
}
function Rg(t, e, n = !0) {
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
const ir = new Dn("tokenCompounds"), cs = { activePos: null, savedSelection: null, savedDoc: null };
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
  const i = Ms(t, e, n);
  return i == null ? null : { key: $i(r), parentKey: i };
}
function Ig(t, e) {
  const n = Eg(t.state.doc, e);
  for (const [r, i] of n) {
    const o = Es(t.nodeDOM(r));
    o && (i.linkedPrev ? o.dataset.linkedPrev = "true" : delete o.dataset.linkedPrev, i.linkedNext ? o.dataset.linkedNext = "true" : delete o.dataset.linkedNext);
  }
}
const $g = Nn.create({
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
      return Tg(u, d, f, h);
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
          init: () => cs,
          apply(c, u) {
            const d = c.getMeta(ir);
            if ((d == null ? void 0 : d.type) === "activate")
              return { activePos: d.pos, savedSelection: d.selection, savedDoc: d.doc };
            if ((d == null ? void 0 : d.type) === "cancel" || (d == null ? void 0 : d.type) === "clear") return cs;
            if (u.activePos != null && c.docChanged) {
              const f = c.mapping.mapResult(u.activePos, 1);
              return f.deleted ? cs : { ...u, activePos: f.pos, savedDoc: null, savedSelection: null };
            }
            return u;
          }
        },
        props: {
          decorations(c) {
            const u = typeof t.spaceMarkers == "function" ? t.spaceMarkers() === !0 : t.spaceMarkers === !0;
            if (!u) return null;
            const d = ho(c.selection), f = Rg(c.doc, d, u);
            return f.length === 0 ? null : gi.create(
              c.doc,
              f.map((h) => $l.inline(h.from, h.to, { class: "rt-token-space-marker" }))
            );
          },
          handleKeyDown(c, u) {
            if (!c.editable || u.defaultPrevented || cn(u) || u.metaKey || u.ctrlKey || u.altKey || c.composing) return !1;
            if (u.key === "ArrowLeft" || u.key === "ArrowRight") {
              const d = ho(c.state.selection);
              if (!d) return !1;
              const f = Ag(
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
            u || c.isDestroyed || Ig(c, e);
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
}), Dg = 240, Lg = 280, Pg = ({ props: t, onApi: e }) => {
  const n = _o();
  Hi(typeof document < "u" ? document : null);
  const r = N(e);
  r.current = e, ce(() => {
    r.current(n);
  }, [n]);
  const i = N(null);
  ce(() => {
    var s;
    n.pointerDriven || Zn((s = i.current) == null ? void 0 : s.querySelector(".ui-item-highlighted"));
  }, [n.highlightedIndex, n.pointerDriven]), ce(() => {
    t.items.length > 0 && n.highlightedIndex === -1 && n.setHighlighted(0, "keyboard");
  }, [t.items.length, n.highlightedIndex, n]);
  const o = _i();
  return /* @__PURE__ */ p(ji.Provider, { value: n, children: /* @__PURE__ */ p(
    "div",
    {
      role: "listbox",
      "data-token-popup": !0,
      className: "ui-menu rounded-lg shadow-xl p-1 flex flex-col min-w-[220px] overflow-y-auto",
      style: { width: Lg, maxHeight: Dg },
      onMouseDown: (s) => s.preventDefault(),
      children: /* @__PURE__ */ p("div", { ref: i, children: t.items.map((s) => /* @__PURE__ */ p(
        zg,
        {
          item: s,
          d: o,
          command: () => t.command({ field: s.key })
        },
        s.key
      )) })
    }
  ) });
}, zg = ({ item: t, d: e, command: n }) => {
  const { highlighted: r, pointerMove: i } = ac({
    label: () => t.label,
    activate: n
  }), o = Ct(), s = { padding: `${ne(8, 12, o)}px ${ne(12, 16, o)}px`, fontSize: ne(12, 14, o) };
  return /* @__PURE__ */ R(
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
      /* @__PURE__ */ p(Pg, { props: r, onApi: (i) => {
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
      const o = Od(i);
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
}, Og = mg.create({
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
}), wo = new Dn("retainedSelectionHighlight"), Fg = Nn.create({
  name: "retainedSelectionHighlight",
  addProseMirrorPlugins() {
    return [
      new jn({
        key: wo,
        state: {
          init: () => ({ held: !1, decorations: gi.empty }),
          apply(t, e) {
            const n = t.getMeta(wo), r = n ? n.held : e.held;
            if (!r) return { held: !1, decorations: gi.empty };
            const { from: i, to: o, empty: s } = t.selection;
            return {
              held: r,
              decorations: s ? gi.empty : gi.create(t.doc, [$l.inline(i, o, { class: "rt-retained-selection" })])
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
}), Ab = {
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
function Cu(t, e) {
  const n = t.state.doc.resolve(e).nodeBefore;
  return n && n.type.name === "token" ? n.attrs.field ?? "" : null;
}
function Bg(t) {
  const e = t.state.selection.$from, n = e.nodeBefore;
  if (!(n != null && n.isText)) return null;
  const r = n.text || "", i = r.lastIndexOf(".");
  if (i < 0) return null;
  const o = e.pos - r.length + i, s = Cu(t, o);
  return s == null ? null : { chipKey: s, dotPos: o };
}
const Kg = Tt.forwardRef(({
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
  markBoundarySpaces: b
}, y) => {
  const x = nn(), w = (x == null ? void 0 : x.mode) ?? "dark", S = (x == null ? void 0 : x.accent) ?? "zinc", C = N(l);
  C.current = l;
  const M = N(c);
  M.current = c;
  const D = N(u);
  D.current = u;
  const E = N(d);
  E.current = d;
  const k = N(f);
  k.current = f;
  const T = N(h);
  T.current = h;
  const A = N(m);
  A.current = m;
  const L = N(g);
  L.current = g;
  const V = N(b);
  V.current = b;
  const q = N(null), J = N(null), G = N(e);
  G.current = e;
  const Q = N(r);
  Q.current = r;
  const K = N(a);
  K.current = a;
  const re = N(null), ue = (he) => {
    var be;
    const Te = he.getAttributes("textStyle"), Re = he.getAttributes("reportTextStyle"), { from: F, to: U, empty: W } = he.state.selection;
    let ye = !1, ve = !1, ze = !1;
    if (!W) {
      const ae = /* @__PURE__ */ new Set(), Ie = /* @__PURE__ */ new Set(), _ = /* @__PURE__ */ new Set();
      he.state.doc.nodesBetween(F, U, (te) => {
        if (!te.isText) return;
        const fe = te.marks.find((oe) => oe.type.name === "textStyle");
        ae.add((fe == null ? void 0 : fe.attrs.fontFamily) || ""), Ie.add((fe == null ? void 0 : fe.attrs.fontSize) || "");
        const le = te.marks.find((oe) => oe.type.name === "reportTextStyle");
        _.add((le == null ? void 0 : le.attrs.styleId) || "");
      }), ye = ae.size > 1, ve = Ie.size > 1, ze = _.size > 1;
    }
    const we = {
      bold: he.isActive("bold"),
      italic: he.isActive("italic"),
      underline: he.isActive("underline"),
      strike: he.isActive("strike"),
      link: he.isActive("link"),
      color: Te.color || "",
      fontFamily: Te.fontFamily || "",
      fontSize: Te.fontSize || "",
      textStyle: Re.styleId || "",
      hasSelection: !W,
      fontFamilyMixed: ye,
      fontSizeMixed: ve,
      textStyleMixed: ze
    }, O = re.current;
    O && O.bold === we.bold && O.italic === we.italic && O.underline === we.underline && O.strike === we.strike && O.link === we.link && O.color === we.color && O.fontFamily === we.fontFamily && O.fontSize === we.fontSize && O.textStyle === we.textStyle && O.hasSelection === we.hasSelection && O.fontFamilyMixed === we.fontFamilyMixed && O.fontSizeMixed === we.fontSizeMixed && O.textStyleMixed === we.textStyleMixed || (re.current = we, (be = K.current) == null || be.call(K, we));
  }, xe = (he) => {
    var W;
    const Te = he.state.selection;
    let Re = null;
    Te instanceof pn && Te.node.type.name === "token" ? (Re = { key: Te.node.attrs.field ?? "", pos: Te.from }, q.current = Te.from) : q.current != null && (q.current = he.state.tr.mapping.map(q.current));
    const F = J.current, U = F && Re && F.key === Re.key && F.pos === Re.pos;
    !F && !Re || U || (J.current = Re, (W = k.current) == null || W.call(k, Re));
  }, I = (he) => {
    const Te = wg(kg(he));
    return /^(<p[^>]*>(?:<br\s*\/?>)?<\/p>)+$/.test(Te) ? "" : Te;
  }, Pe = Tt.useMemo(() => {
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
    }, Te = Ng.configure({
      resolve: C.current ?? null,
      suggestion: he,
      onTokenClick: (U, W, ye) => {
        var ve;
        q.current = ye, (ve = E.current) == null || ve.call(E, U, W, ye);
      }
    }), Re = Nn.create({
      name: "tokenAttributeSuggestion",
      addProseMirrorPlugins() {
        return [
          Pd({
            pluginKey: new Dn("tokenAttributeSuggestion"),
            editor: this.editor,
            char: ".",
            // The gate is `shouldShow` (a chip must sit immediately before the
            // dot), not the prefix rule — the prefix here is an atom, not text.
            allowedPrefixes: null,
            decorationClass: "suggestion-attr",
            shouldShow: ({ editor: U, range: W }) => Cu(U, W.from) != null,
            items: ({ editor: U, query: W }) => {
              var ve;
              const ye = Bg(U);
              return ye ? ((ve = D.current) == null ? void 0 : ve.call(D, ye.chipKey, W)) ?? [] : [];
            },
            command: ({ editor: U, range: W, props: ye }) => {
              U.chain().focus().insertContentAt(W, { type: "token", attrs: { field: ye.field } }).run();
            },
            render: al
          })
        ];
      }
    }), F = $g.configure({
      related: (U, W) => {
        var ye;
        return ((ye = T.current) == null ? void 0 : ye.call(T, U, W)) ?? !1;
      },
      onActivate: (U) => {
        var W;
        return (W = A.current) == null ? void 0 : W.call(A, U);
      },
      onCancel: () => {
        var U;
        return (U = L.current) == null ? void 0 : U.call(L);
      },
      spaceMarkers: () => V.current === !0
    });
    return [Te, Re, F];
  }, []), Ke = Tt.useMemo(() => {
    if (!(!o && !s))
      return {
        role: "textbox",
        "aria-multiline": "true",
        ...s ? { "aria-labelledby": s } : { "aria-label": o ?? "" }
      };
  }, [o, s]), Ne = Tt.useMemo(
    () => Ke ? { attributes: Ke } : void 0,
    [Ke]
  ), de = Cd({
    immediatelyRender: !1,
    /* TipTap owns the editable node; `editorProps.attributes` is its supported
       hook for ARIA. An unnamed rich-text region is announced as a bare
       "textbox" — consumers pass the block's name ("Notes", "Call sheet
       prose"). */
    ...Ne ? { editorProps: Ne } : {},
    extensions: [
      Ed,
      Td.configure({ placeholder: n }),
      Ad,
      Rd,
      Id,
      Og,
      Fg,
      $d,
      Ld,
      // Links: typed/pasted URLs auto-link; anchors open in a new tab and are
      // inert while editing (openOnClick false). Stored HTML keeps the <a>
      // (sanitizer whitelists it) so print/PDF anchors stay clickable.
      Dd.configure({
        openOnClick: !1,
        autolink: !0,
        linkOnPaste: !0,
        HTMLAttributes: { target: "_blank", rel: "noreferrer" }
      }),
      ...Pe
    ],
    content: rl(t || ""),
    editable: !r,
    onUpdate: ({ editor: he }) => {
      G.current(I(he.getHTML()));
    },
    // Every transaction — including storedMarks-only toggles with a collapsed
    // caret, which never reach `update` (doc unchanged) yet DO change what
    // the next keystroke applies. reportState skips unchanged values.
    onTransaction: ({ editor: he }) => {
      ue(he), xe(he);
    }
  });
  return ce(() => {
    if (!de || de.isFocused) return;
    I(de.getHTML()) !== t && (re.current = null, de.commands.setContent(rl(t || ""), { emitUpdate: !1 }), ue(de));
  }, [t, de]), ce(() => {
    de && de.setEditable(!r);
  }, [r, de]), ce(() => {
    de && (re.current = null, ue(de), xe(de));
  }, [de]), $s(y, () => ({
    exec: (he, Te, Re) => {
      if (!de || Q.current) return;
      const F = de.chain(), U = (Re == null ? void 0 : Re.focus) === !1 ? F : F.focus();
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
          Te && U.setColor(Te).run();
          break;
        case "unsetColor":
          U.unsetColor().run();
          break;
        case "fontFamily":
          Te && U.setFontFamily(Te).run();
          break;
        case "unsetFontFamily":
          U.unsetFontFamily().run();
          break;
        case "fontSize":
          Te && U.setFontSize(Te).run();
          break;
        case "unsetFontSize":
          U.unsetFontSize().run();
          break;
        // Linked named style: mark the run with the consumer's style id. Direct
        // font family/size on the range is cleared so the linked style's
        // typography takes effect (the object-level precedent); bold/italic
        // marks stay — direct character formatting still wins (Word).
        case "textStyle":
          Te && U.setMark("reportTextStyle", { styleId: Te }).unsetFontFamily().unsetFontSize().run();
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
          Te && U.extendMarkRange("link").setLink({ href: Te }).run();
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
      const Te = q.current;
      Te != null && de.commands.command(({ tr: Re }) => {
        const F = Re.doc.nodeAt(Te);
        if (!F || F.type.name !== "token") return !1;
        Re.setNodeMarkup(Te, void 0, { field: he });
        const U = Re.doc.resolve(Te);
        return U.nodeAfter && U.nodeAfter.type.name === "token" && Re.setSelection(new pn(U)), !0;
      });
    },
    holdSelectionHighlight: (he) => {
      !de || de.isDestroyed || de.view.dispatch(de.state.tr.setMeta(wo, { held: he }));
    },
    activateTokenPart: (he) => !de || de.isDestroyed || Q.current ? !1 : de.commands.activateTokenPart(he),
    cancelTokenActivation: () => {
      !de || de.isDestroyed || Q.current || de.commands.cancelTokenActivation();
    },
    replaceTokenPart: (he, Te) => !de || de.isDestroyed || Q.current ? !1 : de.commands.replaceTokenPart(he, Te)
  }), [de]), /* @__PURE__ */ p("div", { "data-mode": w, "data-accent": S, className: "contents", children: /* @__PURE__ */ p(Nd, { editor: de, className: `richtext-editor ${i || ""}` }) });
});
Kg.displayName = "RichTextEditor";
const Hg = ["Helvetica", "Arial", "Times New Roman", "Georgia", "Courier New"], _g = ["#b91c1c", "#b45309", "#15803d", "#1d4ed8", "#7c3aed", "#6b7280"], ll = ({ className: t = "w-3 h-3" }) => /* @__PURE__ */ p("span", { className: `${t} rounded-full border border-[color:var(--ui-input-border)] relative inline-flex items-center justify-center shrink-0`, children: /* @__PURE__ */ p("span", { className: "absolute left-0 right-0 top-1/2 h-px bg-[var(--ui-text-muted)] -rotate-45" }) }), jg = ({ value: t, disabled: e, onChange: n, mixed: r }) => {
  const [i, o] = se(!1), s = nn();
  s == null || s.mode;
  const a = Ki(s);
  return /* @__PURE__ */ p(
    Wi,
    {
      open: i,
      onOpenChange: o,
      theme: a,
      width: "w-44",
      trigger: /* @__PURE__ */ R("button", { type: "button", disabled: e, className: `${wh} w-28 justify-between`, children: [
        r ? /* @__PURE__ */ p("span", { className: "truncate italic text-[color:var(--ui-text-faint)]", children: "Mixed" }) : /* @__PURE__ */ p("span", { className: "truncate", style: { fontFamily: t || "Helvetica" }, children: t || "Helvetica" }),
        /* @__PURE__ */ p(In, { className: "w-3 h-3 text-[color:var(--ui-text-faint)] shrink-0" })
      ] }),
      children: Hg.map((l) => /* @__PURE__ */ p(_r, { onClick: () => {
        n(l), o(!1);
      }, icon: !r && l === t ? /* @__PURE__ */ p(fr, { className: "w-3.5 h-3.5" }) : void 0, children: /* @__PURE__ */ p("span", { style: { fontFamily: l }, children: l }) }, l))
    }
  );
}, Wg = ({ editorRef: t, disabled: e, active: n }) => {
  const [r, i] = se(!1), o = jo(), s = nn(), a = (s == null ? void 0 : s.mode) ?? "dark", l = Ki(s), [c, u] = se(""), d = () => {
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
          children: /* @__PURE__ */ p(ad, { className: "w-3 h-3" })
        }
      ),
      children: /* @__PURE__ */ R("div", { className: "p-2 flex flex-col gap-2", children: [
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
            className: bh + " w-full ui-touch-editable"
          }
        ),
        /* @__PURE__ */ R("div", { className: "flex items-center gap-2", children: [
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
}, Rb = ({ editorRef: t, disabled: e, active: n, lockedFormatting: r, trailing: i, font: o, fontSizeSlot: s, showClearFormatting: a, dividers: l = !0 }) => {
  const [c, u] = se(!1), d = (w, S) => {
    var C;
    return (C = t.current) == null ? void 0 : C.exec(w, S);
  }, f = jo(), h = nn(), m = (h == null ? void 0 : h.mode) ?? "dark", g = Ki(h), b = (w) => !!(r != null && r[w]), y = "flex items-center gap-1 shrink-0", x = l ? /* @__PURE__ */ p("div", { className: pc }) : null;
  return /* @__PURE__ */ R("div", { className: `flex flex-wrap items-center ${l ? "gap-x-1" : "gap-x-2"} gap-y-1.5`, children: [
    /* @__PURE__ */ R("div", { className: y, children: [
      /* @__PURE__ */ p(vr, { content: (r == null ? void 0 : r.bold) || "Bold", children: /* @__PURE__ */ p(Wt, { theme: m, "aria-label": "Bold", active: ((n == null ? void 0 : n.bold) ?? !1) || b("bold"), disabled: e || b("bold"), onMouseDown: (w) => w.preventDefault(), onClick: () => d("bold"), style: { ...f.toggle, padding: 0 }, className: "justify-center font-bold", children: "B" }) }),
      /* @__PURE__ */ p(vr, { content: (r == null ? void 0 : r.italic) || "Italic", children: /* @__PURE__ */ p(Wt, { theme: m, "aria-label": "Italic", active: ((n == null ? void 0 : n.italic) ?? !1) || b("italic"), disabled: e || b("italic"), onMouseDown: (w) => w.preventDefault(), onClick: () => d("italic"), style: { ...f.toggle, padding: 0 }, className: "justify-center italic", children: "I" }) }),
      /* @__PURE__ */ p(vr, { content: "Underline", children: /* @__PURE__ */ p(Wt, { theme: m, "aria-label": "Underline", active: (n == null ? void 0 : n.underline) ?? !1, disabled: e, onMouseDown: (w) => w.preventDefault(), onClick: () => d("underline"), style: { ...f.toggle, padding: 0 }, className: "justify-center", children: /* @__PURE__ */ p(id, { className: "w-3 h-3" }) }) }),
      /* @__PURE__ */ p(vr, { content: "Strikethrough", children: /* @__PURE__ */ p(Wt, { theme: m, "aria-label": "Strikethrough", active: (n == null ? void 0 : n.strike) ?? !1, disabled: e, onMouseDown: (w) => w.preventDefault(), onClick: () => d("strikeThrough"), style: { ...f.toggle, padding: 0 }, className: "justify-center", children: /* @__PURE__ */ p(od, { className: "w-3 h-3" }) }) })
    ] }),
    x,
    /* @__PURE__ */ p("div", { className: y, children: /* @__PURE__ */ p(Wg, { editorRef: t, disabled: e, active: (n == null ? void 0 : n.link) ?? !1 }) }),
    x,
    /* @__PURE__ */ p("div", { className: y, children: /* @__PURE__ */ p(
      Wi,
      {
        open: c,
        onOpenChange: u,
        theme: g,
        width: "w-36",
        trigger: /* @__PURE__ */ R(Wt, { theme: m, disabled: e, style: f.control, className: "justify-between min-w-0", title: "Text color", children: [
          n != null && n.color ? /* @__PURE__ */ p("span", { className: "w-3 h-3 rounded-full border border-[color:var(--ui-input-border)] shrink-0", style: { background: n.color } }) : /* @__PURE__ */ p(ll, {}),
          /* @__PURE__ */ p(In, { className: "w-3 h-3 text-[color:var(--ui-text-faint)]" })
        ] }),
        children: /* @__PURE__ */ R("div", { className: "grid grid-cols-4 gap-1 p-2", children: [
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
          _g.map((w) => /* @__PURE__ */ p(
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
    (o || s || a) && /* @__PURE__ */ R(At, { children: [
      x,
      /* @__PURE__ */ R("div", { className: "flex min-w-0 flex-wrap items-center gap-1", children: [
        o && /* @__PURE__ */ p(jg, { value: o.value || "Helvetica", mixed: o.mixed, disabled: e, onChange: o.onChange }),
        /* @__PURE__ */ R("div", { className: "flex shrink-0 items-center gap-1", children: [
          s,
          a && /* @__PURE__ */ p(vr, { content: "Clear formatting", children: /* @__PURE__ */ p(
            Wt,
            {
              theme: m,
              "aria-label": "Clear formatting",
              disabled: e,
              onMouseDown: (w) => w.preventDefault(),
              onClick: () => d("clearFormatting"),
              style: { ...f.toggle, padding: 0 },
              className: "justify-center",
              children: /* @__PURE__ */ p(sd, { className: "w-3 h-3" })
            }
          ) })
        ] })
      ] })
    ] }),
    i && /* @__PURE__ */ R(At, { children: [
      x,
      /* @__PURE__ */ p("div", { className: y, children: i })
    ] })
  ] });
};
function la(t, e, n) {
  return Math.max(e, Math.min(n, t));
}
function qg(t, e, n, r, i) {
  return la(t + e * i, n, r);
}
const Vg = 2;
function Yg(t, e, n, r, i) {
  return la(t + Math.trunc(e / Vg) * i, n, r);
}
const Ug = 3;
function Ib({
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
  const [h, m] = se(null), [g, b] = se(!1), y = N(!1), x = N(null), w = N(null), S = N(null), C = Ct(), M = uc(), D = c === void 0;
  ce(() => () => {
    var K;
    return (K = x.current) == null ? void 0 : K.call(x);
  }, []), at(() => {
    const K = S.current, re = w.current;
    !D && K && re && (re.style.color = getComputedStyle(K).color);
  }, [D, c]), ce(() => {
    y.current || m(null);
  }, [t]);
  const E = t ?? r, k = h !== null ? h : t != null ? String(t) : d ? "" : String(r), T = (K) => la(K, e, n), A = (K) => {
    const re = qg(E, K, e, n, o);
    re !== E && (y.current && m(String(re)), i(re));
  }, L = (K) => {
    if (a || s || K.pointerType !== "mouse" || K.button !== 0) return;
    const re = K.currentTarget, ue = K.clientY, xe = E;
    let I = xe, Pe = !1;
    const Ke = (de) => {
      const he = ue - de.clientY;
      if (!Pe) {
        if (Math.abs(he) < Ug) return;
        Pe = !0, re.blur(), re.style.userSelect = "none";
      }
      const Te = Yg(xe, he, e, n, o);
      Te !== I && (I = Te, i(Te));
    }, Ne = () => {
      x.current = null, window.removeEventListener("pointermove", Ke), window.removeEventListener("pointerup", Ne), window.removeEventListener("pointercancel", Ne), re.style.userSelect = "", Pe && re.blur();
    };
    x.current = Ne, window.addEventListener("pointermove", Ke), window.addEventListener("pointerup", Ne), window.addEventListener("pointercancel", Ne);
  }, V = (K) => ({
    type: "button",
    tabIndex: -1,
    "aria-label": K === 1 ? "Increase" : "Decrease",
    disabled: !!a || !!s || (K === 1 ? E >= n : E <= e),
    /* Keep the input's focus (desktop) WITHOUT killing the tap: WebKit
       suppresses the click when a pointerdown's default is cancelled, so an
       iPhone/iPad stepper tap went dead. `mousedown` preserves the focus but
       does not cancel the click. */
    onMouseDown: (re) => re.preventDefault(),
    onClick: () => A(K)
  }), q = D ? ne(22, 30, C) : ne(16, 22, C), J = D ? ne(14, 18, C) : ne(11, 15, C), G = Math.max(0, Math.ceil((24 - (q - 2)) / 2)), Q = Math.round(ne(11, 5, C));
  return /* @__PURE__ */ R(
    "span",
    {
      ref: w,
      className: `ui-number ${D ? "ui-number-box" : ""}`,
      ...f ? { "data-theme": f } : {},
      children: [
        /* @__PURE__ */ p(
          "input",
          {
            ref: S,
            type: "number",
            "aria-label": l,
            title: u,
            placeholder: d,
            value: k,
            readOnly: s,
            disabled: a,
            className: c ?? "ui-input w-20",
            style: {
              ...D ? { ...M, minHeight: ne(28, 36, C) } : {},
              paddingRight: q + 2,
              cursor: a || s ? void 0 : g ? "text" : "ns-resize"
            },
            onFocus: () => {
              y.current = !0, b(!0);
            },
            onChange: (K) => {
              const re = K.target.value;
              m(re);
              const ue = parseInt(re, 10);
              re !== "" && !Number.isNaN(ue) && i(T(ue));
            },
            onBlur: () => {
              if (y.current = !1, b(!1), h === null) return;
              const K = parseInt(h, 10);
              Number.isNaN(K) || i(T(K)), m(null);
            },
            onKeyDown: (K) => {
              if (K.key === "Enter") {
                if (cn(K)) return;
                K.target.blur();
              }
              K.key === "Escape" && (m(null), K.target.blur()), !s && !a && (K.key === "ArrowUp" || K.key === "ArrowDown") && (K.preventDefault(), A(K.key === "ArrowUp" ? 1 : -1));
            },
            onPointerDown: L
          }
        ),
        /* @__PURE__ */ R(
          "span",
          {
            className: "ui-number-steppers",
            style: {
              width: q,
              "--ui-number-step-hit-x": `${G}px`,
              "--ui-number-step-overhang": `${Q}px`
            },
            children: [
              /* @__PURE__ */ p("button", { ...V(1), className: "ui-number-step", children: /* @__PURE__ */ p(ld, { style: { width: J, height: J } }) }),
              /* @__PURE__ */ p("button", { ...V(-1), className: "ui-number-step", children: /* @__PURE__ */ p(In, { style: { width: J, height: J } }) })
            ]
          }
        )
      ]
    }
  );
}
function $b({ title: t, icon: e, count: n, tone: r = "default", collapsed: i, onToggle: o, trailing: s, bodyClass: a, className: l = "", dataProps: c, children: u }) {
  const d = Ct(), f = cr({ px: 12, py: 8, fs: 12 }, { px: 14, py: 12, fs: 14 }), h = ne(14, 16, d), m = { width: h, height: h }, g = ne(10, 12, d);
  return /* @__PURE__ */ R("div", { ...c, className: `ui-card ${r === "danger" ? "ui-card-danger" : ""} ${l}`, children: [
    /* @__PURE__ */ R("div", { className: "flex flex-wrap items-center gap-x-2 gap-y-1 bg-[var(--ui-card-header-bg)] text-[color:var(--ui-card-header-text)] hover:bg-[var(--ui-card-header-hover)] transition-colors", style: f, children: [
      /* @__PURE__ */ R(
        "button",
        {
          type: "button",
          onClick: o,
          className: "flex items-center gap-2 flex-1 min-w-0 text-left cursor-pointer",
          children: [
            i ? /* @__PURE__ */ p(Ci, { className: "text-[color:var(--ui-card-header-muted)] shrink-0", style: m }) : /* @__PURE__ */ p(In, { className: "text-[color:var(--ui-card-header-muted)] shrink-0", style: m }),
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
function Gg({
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
      children: /* @__PURE__ */ p(cd, { className: "w-3.5 h-3.5", "aria-hidden": !0 })
    }
  );
}
const Nu = 4;
function Jg(t, e, n = Nu) {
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
function Xg(t, e, n, r, i) {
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
function Qg({
  rows: t,
  rowElement: e,
  onReorder: n
}) {
  const r = N(t);
  r.current = t;
  const i = N(e);
  i.current = e;
  const o = N(n);
  o.current = n;
  const s = N(null), [a, l] = se(null), c = ee((f) => {
    const h = f.grip.ownerDocument.defaultView ?? window;
    h.removeEventListener("pointermove", f.onMove, !0), h.removeEventListener("pointerup", f.onUp, !0), h.removeEventListener("pointercancel", f.onCancel, !0), h.removeEventListener("keydown", f.onKey, !0), f.grip.removeEventListener("lostpointercapture", f.onLost), f.activated && f.doc && (f.doc.body.style.userSelect = f.prevUserSelect);
    try {
      f.grip.hasPointerCapture(f.pointerId) && f.grip.releasePointerCapture(f.pointerId);
    } catch {
    }
    s.current === f && (s.current = null), l(null);
  }, []);
  ce(() => () => {
    const f = s.current;
    f && c(f);
  }, [c]);
  const u = ee((f) => ({
    onPointerDown: (h) => {
      if (s.current || !h.isPrimary || h.pointerType === "mouse" && h.button !== 0) return;
      const m = r.current.find((w) => w.key === f);
      if (!m || m.draggable === !1) return;
      const g = h.currentTarget, b = g.ownerDocument, y = b.defaultView ?? window;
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
        const S = w.clientX - x.startX, C = w.clientY - x.startY;
        if (!x.activated) {
          if (!Jg(S, C, Nu)) return;
          const T = x.rows.map((L) => {
            var J;
            if (!(L.draggable !== !1)) return { key: L.key, zone: L.zone, draggable: !1, top: 0, height: 0 };
            const q = (J = i.current(L.key)) == null ? void 0 : J.getBoundingClientRect();
            return {
              key: L.key,
              zone: L.zone,
              draggable: !0,
              top: (q == null ? void 0 : q.top) ?? 0,
              height: (q == null ? void 0 : q.height) ?? 0
            };
          }), A = T.find((L) => L.key === x.key);
          if (!A || A.height <= 0) {
            c(x);
            return;
          }
          x.activated = !0, x.geometry = T, x.doc = b, x.prevUserSelect = b.body.style.userSelect, b.body.style.userSelect = "none";
        }
        w.preventDefault();
        const M = x.geometry, D = M.find((T) => T.key === x.key), E = D.top + D.height / 2 + (w.clientY - x.startY), k = cl(M, x.key, E) ?? x.key;
        l({ key: x.key, overKey: k, deltaY: w.clientY - x.startY, geometry: M });
      }, x.onUp = (w) => {
        if (s.current !== x || w.pointerId !== x.pointerId) return;
        if (!x.activated) {
          c(x);
          return;
        }
        w.preventDefault();
        const S = x.geometry, C = S.find((E) => E.key === x.key), M = C ? cl(S, x.key, C.top + C.height / 2 + (w.clientY - x.startY)) ?? x.key : x.key, D = x.key;
        c(x), M !== D && o.current(D, M);
      }, x.onCancel = (w) => {
        s.current !== x || w.pointerId !== x.pointerId || c(x);
      }, x.onKey = (w) => {
        w.key !== "Escape" || s.current !== x || (w.preventDefault(), w.stopPropagation(), w.stopImmediatePropagation(), c(x));
      }, x.onLost = () => {
        s.current === x && c(x);
      }, s.current = x, y.addEventListener("pointermove", x.onMove, !0), y.addEventListener("pointerup", x.onUp, !0), y.addEventListener("pointercancel", x.onCancel, !0), y.addEventListener("keydown", x.onKey, !0), g.addEventListener("lostpointercapture", x.onLost);
      try {
        g.setPointerCapture(h.pointerId);
      } catch {
      }
    }
  }), [c]), d = ee((f) => {
    if (!a) return;
    const h = a.geometry.find((b) => b.key === a.key);
    if (!h) return;
    if (f === a.key)
      return {
        transform: `translateY(${Math.round(a.deltaY)}px)`,
        transition: "none",
        zIndex: 30,
        position: "relative"
      };
    const g = Xg(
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
const Zg = "a[href], area[href], button, input, select, textarea, [tabindex]";
function ul(t) {
  const e = t.ownerDocument.defaultView;
  if (!e || !(t instanceof e.HTMLElement) || t.matches(":disabled") || t.getAttribute("aria-disabled") === "true" || t.closest("[inert]") || t.hidden) return !1;
  const n = t.getAttribute("tabindex");
  if (n !== null && Number(n) < 0) return !1;
  const r = e.getComputedStyle(t);
  return r.display === "none" || r.visibility === "hidden" ? !1 : t.getClientRects().length > 0;
}
function Mu(t) {
  if (!t) return !0;
  const e = t.ownerDocument, n = e.activeElement;
  return !n || n === e.body || n === e.documentElement ? !0 : t.contains(n);
}
function Eu(t, e) {
  if (e && ul(e)) {
    e.focus();
    return;
  }
  const n = t == null ? void 0 : t.firstElementChild;
  if (n) {
    for (const r of n.querySelectorAll(Zg))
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
  const d = N(null), f = N(null), [h, m] = se(null), g = (M) => {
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
  const [b, y] = se(!1), [x, w] = se(null), S = N(!1);
  at(() => {
    if (t) {
      S.current = !0, y(!1), w(null);
      return;
    }
    if (!S.current || e !== "auto") return;
    S.current = !1, y(!0);
    let M = 0, D = 0;
    return (() => {
      var A;
      const k = (A = d.current) == null ? void 0 : A.firstElementChild, T = (k == null ? void 0 : k.getBoundingClientRect().width) ?? 0;
      T > 0 ? (M = requestAnimationFrame(() => w(T)), D = window.setTimeout(() => {
        y(!1), w(null);
      }, ln + 30)) : y(!1);
    })(), () => {
      cancelAnimationFrame(M), window.clearTimeout(D);
    };
  }, [t, e]);
  const C = t ? h ?? n : b ? x ?? n : e === "auto" ? "auto" : e;
  return /* @__PURE__ */ R(
    "div",
    {
      ...u,
      ref: g,
      className: `relative ${a ? "flex" : "inline-flex"} ${s ? "shrink-0" : ""} ${l}`,
      style: {
        ...c,
        width: a ? "100%" : C,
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
function ey({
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
  actions: b,
  leadingIcon: y,
  showClear: x = !0,
  onSubmit: w,
  onCancel: S,
  cancelOnEscape: C = !1,
  cancelOnOutside: M = !1,
  className: D = "",
  "aria-label": E
}) {
  const [k, T] = se(h), A = N(k);
  A.current = k;
  const L = N(null), V = N(null), q = N(null), J = li(), G = Ct(), Q = ne(9, 13, G), K = ee((F) => {
    A.current !== F && (A.current = F, T(F), m == null || m(F));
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
    A.current || xd(() => K(!0)), ue();
  }, [K, ue]);
  ce(() => {
    h && !A.current && K(!0);
  }, [h, K]), at(() => {
    h && k && ue();
  }, [h, k, ue]), ce(() => {
    var W;
    if (!k) return;
    const F = ((W = L.current) == null ? void 0 : W.ownerDocument) ?? document, U = (ye) => {
      var ze;
      const ve = ye.target;
      ve && ((ze = L.current) != null && ze.contains(ve) || (M && (S == null || S()), re()));
    };
    return F.addEventListener("pointerdown", U, !0), () => F.removeEventListener("pointerdown", U, !0);
  }, [k, re, M, S]);
  const I = ee((F) => {
    var W;
    if (!k) return;
    const U = F.relatedTarget;
    U && ((W = L.current) != null && W.contains(U)) || (M && (S == null || S()), re());
  }, [k, re, M, S]), Pe = ee((F) => {
    if (F.key === "Enter") {
      if (F.preventDefault(), cn(F)) return;
      w == null || w(t), re(!0);
      return;
    }
    F.key === "Escape" && (F.preventDefault(), F.stopPropagation(), C ? S == null || S() : e(""), re(!0));
  }, [e, re, C, S, w, t]), Ke = r === void 0 ? /* @__PURE__ */ p(Si, { className: "w-3.5 h-3.5" }) : r, Ne = y === void 0 ? Ke : y, Te = 8 + (((b == null ? void 0 : b.length) || 0) + (x && t ? 1 : 0)) * (J.box + 2), Re = (F) => /* @__PURE__ */ p(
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
      expanded: k,
      collapsedWidth: o,
      expandedWidth: s,
      rootRef: L,
      shrink: !0,
      stretch: g,
      "data-morph-search": !0,
      "data-theme": d,
      "data-expanded": k ? "true" : "false",
      className: D,
      onBlur: I,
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
          className: `${l ? "w-auto" : "w-full"} ${g ? "justify-center" : "justify-start"} ${k ? "pointer-events-none" : ""}`,
          tabIndex: k ? -1 : 0,
          "aria-expanded": k,
          "aria-label": E || n,
          "data-morph-search-trigger": !0,
          children: /* @__PURE__ */ p("span", { className: `min-w-0 ${l ? "" : "truncate"}`, children: n })
        }
      ),
      field: /* @__PURE__ */ R(At, { children: [
        Ne && /* @__PURE__ */ p(
          "span",
          {
            className: "ui-icon absolute top-1/2 -translate-y-1/2 pointer-events-none",
            style: { left: Q, width: J.icon, height: J.icon },
            children: Re(Ne)
          }
        ),
        /* @__PURE__ */ p(
          "input",
          {
            ref: V,
            value: t,
            onChange: (F) => e(F.target.value),
            onKeyDown: Pe,
            placeholder: i,
            "aria-label": E || i,
            tabIndex: k ? 0 : -1,
            "data-morph-search-input": !0,
            style: { paddingLeft: Ne ? Q + J.icon + 6 : 10, paddingRight: Te },
            className: `${Xn("sm")} w-full`
          }
        ),
        /* @__PURE__ */ R("span", { className: "absolute right-1 top-1/2 -translate-y-1/2 flex items-center gap-0.5", children: [
          b == null ? void 0 : b.map((F) => /* @__PURE__ */ p(
            "button",
            {
              type: "button",
              "aria-label": F.label,
              title: F.label,
              tabIndex: k ? 0 : -1,
              onMouseDown: (U) => U.preventDefault(),
              onClick: () => {
                F.onClick(t, { close: () => re(!0) }), F.keepOpen || re(!0);
              },
              style: { width: J.box, height: J.box },
              className: "flex items-center justify-center rounded text-zinc-400 hover:text-zinc-700",
              "data-morph-search-action": F.key,
              children: Re(F.icon)
            },
            F.key
          )),
          x && t && /* @__PURE__ */ p(
            "button",
            {
              type: "button",
              "aria-label": "Clear",
              tabIndex: k ? 0 : -1,
              onClick: () => {
                var F;
                e(""), (F = V.current) == null || F.focus({ preventScroll: !0 });
              },
              style: { width: J.box, height: J.box },
              className: "flex items-center justify-center rounded text-zinc-400 hover:text-zinc-700",
              "data-morph-search-clear": !0,
              children: /* @__PURE__ */ p(Ir, { size: J.icon })
            }
          )
        ] })
      ] })
    }
  );
}
function Db({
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
  const m = (y) => {
    i == null || i(y), s && l("");
  }, g = () => {
    o == null || o(), a && l("");
  }, b = [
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
      icon: /* @__PURE__ */ p(Ir, { className: "w-3.5 h-3.5" }),
      onClick: g
    }] : []
  ];
  return /* @__PURE__ */ p(
    ey,
    {
      ...h,
      value: c,
      onChange: l,
      triggerLabel: t,
      triggerIcon: e,
      triggerCollapse: d,
      iconWithLabel: f,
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
function ty(t) {
  return !(t.disabled || t.tone === "create" || t.checkable === !1);
}
function ny(t, e) {
  if (e)
    try {
      const n = e(t);
      return !n || typeof n.label != "string" || !n.label.trim() || typeof n.open != "function" ? void 0 : n;
    } catch {
      return;
    }
}
function ry(t, e, n = !1) {
  const r = e.trim();
  return r ? t ? t.endsWith(", ") ? `${t}${r}` : t.endsWith(",") ? `${t} ${r}` : `${t}${n ? ", " : ""}${r}` : r : t;
}
function iy(t) {
  return t.split(",").map((e) => e.trim().toLowerCase()).filter(Boolean);
}
function oy(t, e, n) {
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
function Tu(t, e, n) {
  const r = iy(n), i = r.length > 0, o = new Map(e.map((c) => [c.key, c])), s = [];
  for (const c of t) {
    const { matched: u, detail: d } = oy(c, c.group ? o.get(c.group) : void 0, r);
    u && s.push({ item: c, detail: d });
  }
  const a = new Set(s.map((c) => c.item.group).filter(Boolean)), l = i ? e.filter((c) => a.has(c.key) || c.label.toLowerCase().includes(n.trim().toLowerCase())) : e;
  return { hits: s, visibleGroups: l, hasQuery: i };
}
function sy(t) {
  var u;
  const { hits: e, visibleGroups: n, hasQuery: r } = Tu(t.items, t.groups, t.query), i = [];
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
const ay = Tt.forwardRef(function({ itemId: e, label: n, box: r, iconSize: i, tabIndex: o, style: s, buttonRef: a, onActivate: l, onEscape: c, onTab: u }, d) {
  const f = Ko(() => {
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
      children: /* @__PURE__ */ p(ud, { size: i, "aria-hidden": "true" })
    }
  );
});
function Au({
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
  expandableGroups: b = !1,
  browseExpanded: y = !1,
  groupExpandMode: x = "multiple",
  browseAll: w = !1,
  selectedId: S,
  autoFocus: C = !0,
  collapsedWidth: M = 128,
  expandedWidth: D = 288,
  panelWidth: E,
  panelMinWidth: k,
  keepAllRows: T = !1,
  maxMenuHeight: A = 420,
  theme: L = "light",
  morph: V = !0,
  emptyTitle: q,
  emptyHint: J,
  renderEmpty: G,
  emptyActions: Q,
  leadingActions: K,
  hideLeadingOnEmpty: re = !1,
  footerActions: ue,
  fieldActions: xe,
  multiple: I,
  open: Pe,
  onOpenChange: Ke,
  hideTrigger: Ne = !1,
  anchorRef: de,
  portalTarget: he,
  renderTrigger: Te,
  renderItem: Re,
  editRecord: F,
  onEditPendingChange: U,
  onEditExitTab: W,
  highlightOnOpen: ye = !0,
  ref: ve
}) {
  const ze = c !== void 0, we = Nr(), [O, be] = se(""), ae = ze ? c : O, Ie = ee((v) => {
    ze || be(v), u == null || u(v);
  }, [ze, u]), _ = Pe !== void 0, [te, fe] = se(!1), le = _ ? Pe : te, oe = ee((v) => {
    _ || fe(v), Ke == null || Ke(v);
  }, [_, Ke]), [ke, it] = se(n === "inline"), ht = je(() => e.map((v) => v.key).join("\0"), [e]), We = je(() => new Set(ht ? ht.split("\0") : []), [ht]), [H, pe] = se(() => y ? We : /* @__PURE__ */ new Set()), [_e, Fe] = se(!1), [He, Gt] = se(0), wt = N(0), rn = N(!1), Lt = N(null), Pt = N(null), nt = ee((v, $ = "keyboard") => {
    const X = $ === "pointer";
    wt.current === v && rn.current === X || (wt.current = v, rn.current = X, Gt(v));
  }, []), Kt = ee((v, $) => {
    Ho($.nativeEvent) && nt(v, "pointer");
  }, [nt]), Ze = N(null), Ot = N(null), kn = N(null), pt = N(null), Jt = N(null), Xt = N(0), j = Oi();
  Hi(j);
  const Y = $r(), Me = _i(), et = Ys(), dt = zf(), Nt = rc(), Ye = li(), qe = Ct(), mt = rt ? Math.max(32, ne(32, 44, qe)) : 20, zt = rt ? Math.max(16, ne(16, 20, qe)) : 14, qt = 8 + (((xe == null ? void 0 : xe.length) || 0) + (ae ? 1 : 0)) * (Ye.box + 2), [gt, Qt] = se({ top: 0, left: 0, maxH: 288, ready: !1 }), [On, Ln] = se(0), Wn = Ne && E == null;
  Os({
    anchorRef: de ?? Ze,
    panelRef: pt,
    open: le && (!Wn || On > 0),
    maxHeight: A,
    anchorRectRef: Jt,
    onPosition: (v) => Qt({ top: v.top, left: v.left, maxH: v.maxH, ready: v.ready })
  }), at(() => {
    const v = (de == null ? void 0 : de.current) ?? Ze.current;
    !le || !v || Ln(v.getBoundingClientRect().width);
  }, [le, ke, de]);
  const [gn, z] = se(!1);
  ce(() => {
    le && z(!0);
  }, [le]);
  const Se = Bi({
    visible: le,
    morph: V,
    anchor: () => {
      var v;
      return ((v = (de == null ? void 0 : de.current) ?? Ze.current) == null ? void 0 : v.getBoundingClientRect()) ?? null;
    },
    ref: pt,
    cloneOnUnmount: !0,
    onClosed: () => z(!1)
  });
  ce(() => {
    var $;
    if (!gn) return;
    const v = ($ = pt.current) == null ? void 0 : $.querySelector("[data-search-scroller]");
    if (v)
      return Ks(v);
  }, [gn]);
  const Ae = (Q || []).map(
    (v) => typeof v.label == "function" ? v.label(ae) : v.label
  ), Ce = je(
    () => sy({
      items: t,
      groups: e,
      /* show-all mode: the query only moves the highlight, every option stays
         in the list (the old I/E + D/N autocomplete contract). */
      query: T ? "" : ae,
      browseGroups: g || y || b,
      browseAll: w,
      expandedGroups: H,
      emptyActionLabels: Ae
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [t, e, ae, T, g, y, b, w, H, Ae.join("\0")]
  ), Ue = je(
    () => (K || []).map((v, $) => ({
      kind: "action",
      label: typeof v.label == "function" ? v.label(ae) : v.label,
      actionIndex: $,
      source: "leading"
    })),
    [K, ae]
  ), lt = je(
    () => (ue || []).map((v, $) => ({
      kind: "action",
      label: typeof v.label == "function" ? v.label(ae) : v.label,
      actionIndex: $,
      source: "footer"
    })),
    [ue, ae]
  ), ft = Ce.some((v) => v.kind === "empty"), Je = Ue.length > 0 && !(re && ft), Xe = Je ? Ue.length : 0, Rt = je(
    () => [...Je ? Ue : [], ...Ce, ...lt],
    [Je, Ue, Ce, lt]
  ), B = !!f || b && !ae.trim(), $e = je(
    () => Rt.map((v, $) => ({ row: v, index: $ })).filter((v) => !(v.row.kind === "empty" || v.row.kind === "item" && v.row.hidden || v.row.kind === "group" && !B)),
    [Rt, B]
  ), Be = (b || y) && !ae.trim(), ot = le && He >= 0 && $e.some((v) => v.index === He) ? `${we}-opt-${He}` : void 0, Qe = !!I, tt = je(
    () => t.filter((v) => v.checkable !== !1).map((v) => v.id),
    [t]
  ), Ht = je(() => ae.trim() ? Tu(t, e, ae).hits.filter((v) => v.item.checkable !== !1).map((v) => v.item.id) : tt, [t, e, ae, tt]), vt = je(() => new Set(Ht), [Ht]), en = je(() => {
    const v = new Set((I == null ? void 0 : I.disabledIds) ?? []);
    for (const $ of t) $.disabled && v.add($.id);
    return Array.from(v);
  }, [t, I == null ? void 0 : I.disabledIds]), Ve = Gl({
    mode: (I == null ? void 0 : I.mode) ?? "draft",
    selectedIds: (I == null ? void 0 : I.selectedIds) ?? Xl,
    itemIds: tt,
    visibleIds: Ht,
    max: I == null ? void 0 : I.max,
    disabledIds: en,
    indicator: I == null ? void 0 : I.indicator,
    onCommit: I == null ? void 0 : I.onCommit,
    onDraftChange: I == null ? void 0 : I.onDraftChange,
    onToggle: I == null ? void 0 : I.onToggle
  }), er = N(Ve.reset);
  er.current = Ve.reset;
  const ui = typeof (I == null ? void 0 : I.commitLabel) == "function" ? I.commitLabel(Ve.count) : (I == null ? void 0 : I.commitLabel) ?? `Select ${Ve.count}`, [on, Ui] = se(null), un = N(null), di = N(!0), Mn = N(U);
  Mn.current = U, ce(() => (di.current = !0, () => {
    var v;
    di.current = !1, un.current && (un.current = null, (v = Mn.current) == null || v.call(Mn, !1));
  }), []);
  const fi = N(/* @__PURE__ */ new Map()), Gi = N(null), [hi, hn] = se({}), [Fn, Ji] = se(null), Lr = je(
    () => new Set((I == null ? void 0 : I.disabledIds) ?? []),
    [I == null ? void 0 : I.disabledIds]
  ), qn = ee((v) => !!v.disabled || Qe && Lr.has(v.id), [Qe, Lr]), yn = ee((v) => {
    if (!v || v.kind !== "item" || v.hidden) return null;
    const $ = v.hit.item;
    if (!ty($) || qn($)) return null;
    const X = ny($, F);
    return X ? { item: $, action: X } : null;
  }, [F, qn]), tr = je(() => {
    if (!F || on) return [];
    const v = [];
    return Ce.forEach(($, X) => {
      const ie = yn($);
      ie && v.push({ item: ie.item, rowIndex: Xe + X, action: ie.action });
    }), v;
  }, [F, on, Ce, Xe, yn]), pi = je(
    () => rt ? tr : tr.filter((v) => v.rowIndex === He),
    [tr, He]
  ), nr = ee(() => {
    const v = pt.current;
    if (!v) return;
    const $ = v.getBoundingClientRect(), X = v.querySelector("[data-search-scroller]"), ie = (X == null ? void 0 : X.getBoundingClientRect()) ?? $;
    let ge = ie.top;
    for (const xt of v.querySelectorAll("[data-sticky-header]"))
      for (const Et of Array.from(xt.children)) {
        const jt = Et.getBoundingClientRect();
        jt.height > 0 && jt.top <= ie.top + 1 && jt.bottom > ge && jt.bottom < ie.bottom && (ge = Math.min(jt.bottom, ie.bottom));
      }
    const Le = {
      top: Math.round(Math.max(0, ge - $.top)),
      right: Math.round(Math.max(0, $.right - ie.right)),
      bottom: Math.round(Math.max(0, $.bottom - ie.bottom)),
      left: Math.round(Math.max(0, ie.left - $.left))
    };
    Ji((xt) => JSON.stringify(xt) === JSON.stringify(Le) ? xt : Le);
    const bt = new Set(pi.map((xt) => xt.item.id)), ut = {};
    for (const xt of tr) {
      if (!bt.has(xt.item.id)) continue;
      const Et = v.querySelector(`[data-search-row="${xt.rowIndex}"]`);
      if (!Et) continue;
      const jt = Et.querySelector("[data-search-edit-slot]"), Vt = Et.getBoundingClientRect(), Un = jt ? jt.getBoundingClientRect() : null, En = Un ?? {
        top: Vt.top + (Vt.height - mt) / 2,
        bottom: Vt.top + (Vt.height + mt) / 2,
        left: Vt.right - mt - 4,
        width: mt,
        height: mt
      };
      En.bottom <= ge || En.top >= ie.bottom || (ut[xt.item.id] = {
        top: Math.round(En.top - $.top),
        left: Math.round(En.left - $.left),
        width: Math.round(Un ? En.width : mt),
        height: Math.round(Un ? En.height : mt)
      });
    }
    hn((xt) => JSON.stringify(xt) === JSON.stringify(ut) ? xt : ut);
  }, [tr, pi, mt]);
  at(() => {
    !le || on || !F || nr();
  }, [le, on, F, nr, Ce, H, He, ae, gt.ready, gt.left, gt.top, t, Ve.count]), ce(() => {
    var ge, Le;
    if (!le || on || !F) return;
    const v = (ge = pt.current) == null ? void 0 : ge.querySelector("[data-search-scroller]");
    if (!v) return;
    let $ = 0;
    const X = () => {
      $ || ($ = requestAnimationFrame(() => {
        $ = 0, nr();
      }));
    };
    v.addEventListener("scroll", X, { passive: !0 }), window.addEventListener("resize", X);
    let ie = null;
    if (typeof ResizeObserver < "u") {
      ie = new ResizeObserver(X), ie.observe(v);
      for (const bt of ((Le = pt.current) == null ? void 0 : Le.querySelectorAll("[data-search-group-items]")) ?? [])
        ie.observe(bt);
    }
    return () => {
      v.removeEventListener("scroll", X), window.removeEventListener("resize", X), ie == null || ie.disconnect(), $ && cancelAnimationFrame($);
    };
  }, [le, on, F, nr, H]);
  const pr = ee(() => {
    const v = (de == null ? void 0 : de.current) ?? Ze.current;
    if (!v) return null;
    const $ = [];
    Ot.current && $.push(Ot.current), $.push(...Array.from(v.querySelectorAll("[data-search-input], input, textarea, [data-search-trigger]")));
    for (const X of $) {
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
    var v;
    (v = pr()) == null || v.focus({ preventScroll: !0 });
  }, [pr]), P = ee((v) => {
    var bt;
    if (un.current) return;
    const $ = Ce.find((ut) => ut.kind === "item" && !ut.hidden && ut.hit.item.id === v), X = yn($);
    if (!X) return;
    const { item: ie, action: ge } = X;
    un.current = v, Ui(v), (bt = Mn.current) == null || bt.call(Mn, !0);
    let Le;
    try {
      Le = Promise.resolve(ge.open());
    } catch {
      Le = Promise.resolve("unavailable");
    }
    Le.catch(() => "unavailable").then(() => {
      var Vt, Un, En;
      if (!di.current) return;
      un.current = null, Ui(null), (Vt = Mn.current) == null || Vt.call(Mn, !1);
      const ut = ((Un = (de == null ? void 0 : de.current) ?? Ze.current) == null ? void 0 : Un.ownerDocument) ?? document, xt = ut.activeElement, Et = xt instanceof Element ? xt : null;
      (!Et || Et === ut.body || Et === ut.documentElement || !!((En = Et.closest) != null && En.call(Et, '[role="dialog"], [data-search-panel], [data-search-edit-layer]'))) && Vn();
    });
  }, [Ce, yn, Vn, de]), Z = ee((v) => {
    const $ = fi.current.get(v);
    return !$ || !$.isConnected ? !1 : ($.focus({ preventScroll: !0 }), !0);
  }, []), Ee = ee(() => {
    Vn();
  }, [Vn]), Ge = ee((v) => {
    if (W) {
      W(v);
      return;
    }
    const $ = pr();
    if ($) {
      const X = Ni($), ie = v ? X.prev[0] : X.next[0];
      ie ? ie.focus() : $.blur();
    }
  }, [W, pr]), Oe = ee((v = !0) => {
    var $;
    un.current || (oe(!1), n === "expandable" && (($ = Ot.current) == null || $.blur(), it(!1), v && requestAnimationFrame(() => {
      Mu(Ze.current) && Eu(Ze.current, kn.current);
    })), _ || Ie(""), nt(0), pe(y ? We : /* @__PURE__ */ new Set()), h == null || h());
  }, [n, h, Ie, y, We, _, oe]);
  ce(() => {
    if (ae.trim() || !y) {
      pe((v) => v.size ? /* @__PURE__ */ new Set() : v);
      return;
    }
    pe((v) => v.size === We.size && [...We].every(($) => v.has($)) ? v : We);
  }, [ae, y, We]);
  const st = N(!1), Mt = N(!1);
  at(() => {
    if (!le) {
      st.current = !1, Mt.current = !1, Fe(!1), y || pe((ge) => ge.size ? /* @__PURE__ */ new Set() : ge);
      return;
    }
    if (st.current || !b || ae.trim()) return;
    const v = S ? [S] : [...(I == null ? void 0 : I.selectedIds) ?? []], $ = new Set(v), X = $.size ? e.filter((ge) => t.some((Le) => Le.group === ge.key && $.has(Le.id))).map((ge) => ge.key) : [];
    if (X.length === 0) {
      st.current = !0;
      return;
    }
    const ie = x === "single" ? X.slice(0, 1) : X;
    if (!ie.every((ge) => H.has(ge))) {
      Mt.current = !0, Fe(!0), pe(new Set(ie));
      return;
    }
    if (ye && S) {
      const ge = Rt.findIndex((Le) => Le.kind === "item" && Le.hit.item.id === S);
      ge >= 0 && nt(ge);
    }
    st.current = !0;
  }, [le, b, ae, e, t, S, I == null ? void 0 : I.selectedIds, x, H, Rt, ye, nt, y]);
  const ct = ee((v) => {
    pe(($) => {
      const X = new Set($);
      return X.has(v) ? X.delete(v) : (x === "single" && X.clear(), X.add(v)), X;
    });
  }, [x]), _t = ee(() => {
    var $;
    if (le) {
      ($ = Ot.current) == null || $.focus();
      return;
    }
    if (er.current(), n === "expandable" && !ke) {
      const X = Ze.current;
      if (X) {
        const ie = X.style.transition, ge = X.style.width;
        X.style.transition = "none", X.style.width = `${D}px`;
        const Le = X.getBoundingClientRect();
        Jt.current = { left: Le.left, top: Le.top, width: Le.width, height: Le.height }, X.style.width = ge, X.offsetWidth, X.style.transition = ie, window.clearTimeout(Xt.current), Xt.current = window.setTimeout(() => {
          Jt.current = null;
        }, ln + 80);
      }
    }
    it(!0), oe(!0);
    const v = S ? Ce.findIndex((X) => X.kind === "item" && X.hit.item.id === S) : -1;
    nt(v >= 0 ? Xe + v : ye ? Xe : -1);
  }, [le, n, ke, D, Xe, Ce, S, ye]);
  ce(() => () => {
    window.clearTimeout(Xt.current), Jt.current = null;
  }, []), ce(() => {
    le || (Lt.current = null), Pt.current = null;
  }, [le, ae]), at(() => {
    var v;
    n !== "expandable" || !ke || !le || !C || (v = Ot.current) == null || v.focus({ preventScroll: !0 });
  }, [n, ke, le, C]);
  const vn = N(Oe);
  vn.current = Oe;
  const Sn = le && !Ne && (n === "inline" || ke);
  ce(() => {
    var ie;
    if (!Sn) return;
    const v = ((ie = Ze.current) == null ? void 0 : ie.ownerDocument) ?? document, $ = v.defaultView;
    if (!$) return;
    const X = (ge) => {
      if (ge.key !== "Escape" || ge.defaultPrevented || un.current) return;
      const Le = ge.target, bt = v.activeElement, ut = (Et) => {
        var jt, Vt;
        return !!Et && (Et instanceof Element || Et.nodeType === 1) && (((jt = Et.closest) == null ? void 0 : jt.call(Et, "[data-search-edit]")) || ((Vt = Gi.current) == null ? void 0 : Vt.contains(Et)));
      };
      if (ut(bt) || ut(Le)) return;
      const xt = (Et) => {
        var jt, Vt;
        return !!Et && (((jt = Ze.current) == null ? void 0 : jt.contains(Et)) || ((Vt = pt.current) == null ? void 0 : Vt.contains(Et)));
      };
      !xt(bt) && !xt(Le) || (ge.preventDefault(), ge.stopImmediatePropagation(), vn.current());
    };
    return $.addEventListener("keydown", X, !0), () => $.removeEventListener("keydown", X, !0);
  }, [Sn]), ce(() => {
    var X;
    if (!le) return;
    const v = ((X = Ze.current) == null ? void 0 : X.ownerDocument) ?? j;
    if (!v) return;
    const $ = (ie) => {
      var Le, bt, ut, xt;
      if (un.current) return;
      const ge = ((Le = ie.composedPath) == null ? void 0 : Le.call(ie)[0]) ?? ie.target;
      !ge || typeof ge.nodeType != "number" || (bt = Ze.current) != null && bt.contains(ge) || (ut = pt.current) != null && ut.contains(ge) || (xt = de == null ? void 0 : de.current) != null && xt.contains(ge) || Oe(!1);
    };
    return v.addEventListener("pointerdown", $, !0), () => v.removeEventListener("pointerdown", $, !0);
  }, [le, Oe, j, de]);
  const Bn = ee((v) => {
    var $;
    if (!un.current && !(v.kind === "item" && qn(v.hit.item))) {
      if (v.kind === "item" ? Lt.current = v.hit.item.id : (v.kind === "group" || v.kind === "action") && (Lt.current = null), v.kind === "group") {
        if (Qe) {
          const X = ($ = I == null ? void 0 : I.groupToken) == null ? void 0 : $.call(I, v.group.key);
          if (X) {
            Ve.canToggle(X) && Ve.toggle(X);
            return;
          }
          const ie = t.filter((ge) => ge.group === v.group.key && ge.checkable !== !1 && vt.has(ge.id) && !Ve.isDisabled(ge.id)).map((ge) => ge.id);
          ie.length && Ve.toggleGroup(ie);
          return;
        }
        f ? (f(v.group), m && Oe()) : B && ct(v.group.key);
        return;
      }
      if (v.kind === "item") {
        if (Qe) {
          if (Ve.canToggle(v.hit.item.id)) {
            const X = $e.findIndex((ge) => ge.row === v), ie = (ge) => {
              const Le = $e[ge];
              return (Le == null ? void 0 : Le.row.kind) === "item" ? Le.row.hit.item.id : null;
            };
            Pt.current = X < 0 ? null : { up: ie(X - 1), down: ie(X + 1) }, Ve.toggle(v.hit.item.id), nt(-1, "keyboard");
          }
          return;
        }
        d(v.hit.item), m && Oe();
        return;
      }
      if (v.kind === "action") {
        const X = v.source === "leading" ? K : v.source === "footer" ? ue : Q, ie = X == null ? void 0 : X[v.actionIndex];
        ie && ie.onClick(ae), m && Oe();
      }
    }
  }, [Oe, m, Q, ue, B, qn, t, K, I, Qe, $e, d, f, ae, Ve, nt, ct, vt]), Yn = (v) => {
    if ($e.length === 0) return;
    const $ = Pt.current, X = v === 1 ? $ == null ? void 0 : $.down : $ == null ? void 0 : $.up;
    if (X != null) {
      const bt = $e.find(
        (ut) => ut.row.kind === "item" && ut.row.hit.item.id === X
      );
      if (bt) {
        Pt.current = null, nt(bt.index);
        return;
      }
    }
    let ie = He;
    if (ie < 0 && Lt.current) {
      const bt = $e.find(
        (ut) => ut.row.kind === "item" && ut.row.hit.item.id === Lt.current
      );
      bt && (ie = bt.index);
    }
    const ge = $e.findIndex((bt) => bt.index === ie), Le = ge < 0 ? 0 : (ge + v + $e.length) % $e.length;
    nt($e[Le].index);
  };
  $s(ve, () => ({
    moveHighlight: Yn,
    activateHighlighted: () => {
      if (rn.current) return !1;
      const v = He >= 0 ? Rt[He] : void 0;
      return v ? (Bn(v), nt(-1, "keyboard"), !0) : !1;
    },
    close: Oe,
    selectAll: () => {
      Qe && Ve.setAll(!0);
    },
    setSelection: (v) => {
      Ve.reset(v);
    },
    editHighlighted: () => {
      if (un.current) return !1;
      const v = yn(He >= 0 ? Rt[He] : void 0);
      return v ? (P(v.item.id), !0) : !1;
    },
    focusEditHighlighted: () => {
      const v = yn(He >= 0 ? Rt[He] : void 0);
      return v ? Z(v.item.id) : !1;
    },
    isEditing: () => !!un.current
  }), [Rt, He, Bn, Oe, yn, P, Z]);
  const Xi = (v) => {
    if (!un.current) {
      if (F && v.key === "F2" && le) {
        if (cn(v)) return;
        v.preventDefault(), v.stopPropagation();
        const $ = yn(He >= 0 ? Rt[He] : void 0);
        $ && Z($.item.id);
        return;
      }
      if (F && v.key === "Enter" && v.altKey && le) {
        if (cn(v)) return;
        v.preventDefault(), v.stopPropagation();
        const $ = yn(He >= 0 ? Rt[He] : void 0);
        $ && P($.item.id);
        return;
      }
      if (Qe && (v.metaKey || v.ctrlKey) && v.key.toLowerCase() === "a") {
        v.preventDefault(), v.stopPropagation(), Ve.setAll(!0);
        return;
      }
      if (v.key === "ArrowDown")
        v.preventDefault(), le ? Yn(1) : _t();
      else if (v.key === "ArrowUp")
        v.preventDefault(), Yn(-1);
      else if ((v.key === "ArrowRight" || v.key === "ArrowLeft") && b && le && !ae.trim()) {
        const $ = Rt[He];
        if (($ == null ? void 0 : $.kind) === "group") {
          const X = H.has($.group.key);
          (v.key === "ArrowRight" || X) && (v.preventDefault(), ct($.group.key));
        } else if (($ == null ? void 0 : $.kind) === "item" && v.key === "ArrowLeft" && $.hit.item.group) {
          v.preventDefault();
          const X = $.hit.item.group;
          H.has(X) && ct(X);
          const ie = Rt.findIndex((ge) => ge.kind === "group" && ge.group.key === X);
          ie >= 0 && nt(ie);
        }
      } else if (v.key === "Enter") {
        if (v.preventDefault(), cn(v)) return;
        const $ = Rt[He] ?? Rt[0];
        $ && Bn($);
      } else v.key === "Escape" && (v.preventDefault(), Oe());
    }
  }, ma = (v) => {
    un.current || n === "expandable" && !ke || (Ie(v), le || oe(!0));
  };
  ce(() => {
    if (T) {
      const $ = ae.trim().toLowerCase();
      if (!$) {
        const ie = S ? Ce.findIndex((ge) => ge.kind === "item" && ge.hit.item.id === S) : -1;
        nt(ie >= 0 ? Xe + ie : -1);
        return;
      }
      const X = Ce.findIndex((ie) => ie.kind === "item" && ie.hit.item.label.toLowerCase().includes($));
      nt(X >= 0 ? Xe + X : -1);
      return;
    }
    if (_) {
      const $ = ae.trim().toLowerCase();
      if (!!$ && t.some((ge) => (
        // Multi pickers ignore the synthetic create row so a typed prefix
        // lights the first real record; single free-text fields keep the
        // create row as the exact "commit what I typed" match.
        (ge.tone !== "create" || !Qe) && (ge.id.toLowerCase() === $ || ge.label.toLowerCase() === $)
      ))) {
        nt(-1);
        return;
      }
      const ie = Ce.findIndex((ge) => ge.kind === "item" && ge.hit.item.tone !== "create");
      if (ie >= 0) {
        nt(Xe + ie);
        return;
      }
    }
    const v = Ce.findIndex(($) => $.kind === "item");
    nt(v >= 0 ? Xe + v : Xe);
  }, [ae]), ce(() => {
    if (!le || ae.trim()) return;
    const v = S ? Ce.findIndex(($) => $.kind === "item" && $.hit.item.id === S) : -1;
    nt(v >= 0 ? Xe + v : ye ? Xe : -1);
  }, [le]), at(() => {
    le && er.current();
  }, [le]);
  const ga = (v) => /* @__PURE__ */ R("span", { className: "absolute right-1 top-1/2 -translate-y-1/2 flex items-center gap-0.5", children: [
    xe == null ? void 0 : xe.map(($) => /* @__PURE__ */ p(
      "button",
      {
        type: "button",
        "aria-label": $.label,
        title: $.label,
        tabIndex: ke ? 0 : -1,
        onMouseDown: (X) => X.preventDefault(),
        onClick: () => {
          $.onClick(ae, { close: Oe }), $.keepOpen || Oe();
        },
        style: { width: Ye.box, height: Ye.box },
        className: "flex items-center justify-center rounded text-zinc-400 hover:text-zinc-700",
        "data-search-field-action": $.key,
        children: /* @__PURE__ */ p(
          "span",
          {
            style: { width: Ye.icon, height: Ye.icon },
            className: "flex items-center justify-center [&>svg]:w-full [&>svg]:h-full",
            children: $.icon
          }
        )
      },
      $.key
    )),
    ae && /* @__PURE__ */ p(
      "button",
      {
        type: "button",
        "aria-label": "Clear search",
        tabIndex: ke ? 0 : -1,
        onMouseDown: ($) => $.preventDefault(),
        onClick: v,
        style: { width: Ye.box, height: Ye.box },
        className: "ui-icon-btn flex items-center justify-center rounded",
        children: /* @__PURE__ */ p(Ir, { size: Ye.icon })
      }
    )
  ] }), ya = i === void 0 ? /* @__PURE__ */ p(Si, { className: "w-3.5 h-3.5" }) : i, va = o === void 0 ? ya : o, Qi = va ? /* @__PURE__ */ p(
    "span",
    {
      "data-search-field-icon": !0,
      className: "ui-icon absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none flex items-center justify-center [&>svg]:w-full [&>svg]:h-full",
      style: { width: Ye.icon, height: Ye.icon },
      children: va
    }
  ) : null, Yu = /* @__PURE__ */ R("div", { className: "relative w-full", children: [
    Qi,
    /* @__PURE__ */ p(
      "input",
      {
        ref: Ot,
        value: ae,
        "data-search-input": !0,
        role: "combobox",
        "aria-expanded": le && !on,
        "aria-controls": `${we}-listbox`,
        "aria-activedescendant": on ? void 0 : ot,
        "aria-autocomplete": "list",
        "aria-keyshortcuts": F ? "Alt+Enter F2" : void 0,
        onChange: (v) => ma(v.target.value),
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
      Ie(""), le || _t();
    })
  ] }), Uu = /* @__PURE__ */ R("div", { className: "absolute inset-0", children: [
    Qi,
    /* @__PURE__ */ p(
      "input",
      {
        ref: Ot,
        value: ae,
        "data-search-input": !0,
        role: "combobox",
        "aria-expanded": le && !on,
        "aria-controls": `${we}-listbox`,
        "aria-activedescendant": on ? void 0 : ot,
        "aria-autocomplete": "list",
        "aria-keyshortcuts": F ? "Alt+Enter F2" : void 0,
        onChange: (v) => ma(v.target.value),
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
      Ie(""), !le && ke && _t();
    })
  ] });
  ce(() => {
    if (!le || rn.current) return;
    const v = pt.current;
    Zn(
      v == null ? void 0 : v.querySelector(`[data-search-row="${He}"]`),
      "nearest",
      (v == null ? void 0 : v.querySelector("[data-search-scroller]")) ?? null
    );
  }, [le, He]);
  const Uo = N(Ce);
  Uo.current = Ce;
  const ba = N(S);
  ba.current = S;
  const xa = N(I == null ? void 0 : I.selectedIds);
  xa.current = I == null ? void 0 : I.selectedIds, at(() => {
    if (!le || !Mt.current || !_e) return;
    const v = pt.current;
    if (!v) return;
    const $ = S ? [S] : [...(I == null ? void 0 : I.selectedIds) ?? []];
    if (!$.length) {
      Mt.current = !1;
      return;
    }
    const X = new Set($), ie = Ce.findIndex((Le) => Le.kind === "item" && X.has(Le.hit.item.id));
    if (ie < 0) {
      Mt.current = !1;
      return;
    }
    const ge = v.querySelector(`[data-search-row="${Xe + ie}"]`);
    ge && (Zn(ge, "center", v.querySelector("[data-search-scroller]") ?? null), Mt.current = !1);
  }, [le, H, Ce, S, I == null ? void 0 : I.selectedIds, _e, Xe]), at(() => {
    _e && Fe(!1);
  }, [_e]);
  const wa = Yl({
    open: le,
    block: "center",
    ready: gt.ready,
    scroller: () => {
      var v;
      return ((v = pt.current) == null ? void 0 : v.querySelector("[data-search-scroller]")) ?? null;
    },
    row: () => {
      var X;
      let v = -1;
      const $ = ba.current;
      if ($)
        v = Uo.current.findIndex((ie) => ie.kind === "item" && ie.hit.item.id === $);
      else {
        const ie = xa.current;
        if (ie && ie.length) {
          const ge = new Set(ie);
          v = Uo.current.findIndex((Le) => Le.kind === "item" && ge.has(Le.hit.item.id));
        }
      }
      return v < 0 ? null : ((X = pt.current) == null ? void 0 : X.querySelector(`[data-search-row="${v}"]`)) ?? null;
    }
  }), Go = (v, $, X = !1) => {
    const ie = He === $, ge = !Qe && S !== void 0 && v.hit.item.id === S, Le = Qe ? Ve.isSelected(v.hit.item.id) : ge, bt = qn(v.hit.item), ut = Qe && !Ve.canToggle(v.hit.item.id), xt = v.hit.item.tone === "create" ? L === "light" ? { background: ie ? "#d1fae5" : "#ecfdf5", color: ie ? "#065f46" : "#047857" } : { background: ie ? "rgba(6, 95, 70, 0.7)" : "rgba(6, 78, 59, 0.4)", color: ie ? "#d1fae5" : "#6ee7b7" } : void 0, jt = !!F && v.hit.item.tone !== "create" && v.hit.item.checkable !== !1 && !bt ? /* @__PURE__ */ p(
      "span",
      {
        "data-search-edit-slot": !0,
        "aria-hidden": "true",
        className: "pointer-events-none inline-flex shrink-0",
        style: { width: mt, height: mt }
      }
    ) : void 0;
    return /* @__PURE__ */ R(
      "button",
      {
        type: "button",
        role: "option",
        id: `${we}-opt-${$}`,
        "aria-selected": Le,
        "aria-disabled": bt || ut ? !0 : void 0,
        tabIndex: -1,
        "data-search-item": v.hit.item.id,
        "data-search-row": $,
        "data-search-create": v.hit.item.tone === "create" ? "" : void 0,
        onMouseDown: (Vt) => Vt.preventDefault(),
        onPointerMove: (Vt) => Kt($, Vt),
        onClick: () => Bn(v),
        style: { ...et, ...X ? dt : null, ...v.hit.item.rowStyle, ...xt },
        className: `w-full text-left rounded flex items-center gap-2 outline-none cursor-pointer select-none ${Me.itemDefault} ${v.hit.item.rowClassName ?? ""} ${ge ? "ui-item-selected" : ""} ${ie ? "ui-item-highlighted" : ""} ${bt ? "opacity-30 pointer-events-none" : ut ? "opacity-50" : ""}`,
        children: [
          Qe && v.hit.item.checkable !== !1 && /* @__PURE__ */ p(Mo, { checked: Le, disabled: bt || ut, indicator: I == null ? void 0 : I.indicator }),
          Re ? /* @__PURE__ */ R(At, { children: [
            /* @__PURE__ */ p("span", { className: "flex min-w-0 flex-1 items-center gap-2", children: Re(v.hit.item, { checked: Le, disabled: bt }) }),
            jt
          ] }) : /* @__PURE__ */ R(At, { children: [
            v.hit.item.icon && /* @__PURE__ */ p("span", { className: `${Me.icon} shrink-0`, children: v.hit.item.icon }),
            /* @__PURE__ */ p("span", { className: "flex-1 truncate", children: v.hit.item.label }),
            jt,
            (v.hit.detail || v.hit.item.detail) && /* @__PURE__ */ p("span", { className: "shrink-0 max-w-[55%] truncate text-[10px] text-zinc-400", children: v.hit.detail || v.hit.item.detail }),
            ge && /* @__PURE__ */ p(fr, { className: "ui-icon w-3.5 h-3.5 shrink-0", "aria-hidden": !0 })
          ] })
        ]
      },
      `item:${v.hit.item.id}`
    );
  }, Gu = (v, $) => {
    var Sa;
    const X = H.has(v.group.key), ie = b && !ae.trim(), ge = B, Le = ge && He === $, bt = Qe ? t.filter((It) => It.group === v.group.key && vt.has(It.id) && It.checkable !== !1) : [], ut = bt.filter((It) => !Ve.isDisabled(It.id)).map((It) => It.id), xt = Qe ? (Sa = I == null ? void 0 : I.groupToken) == null ? void 0 : Sa.call(I, v.group.key) : void 0, Et = !!xt && Ve.isSelected(xt), jt = Et ? "all" : ut.length > 0 ? Ve.groupState(ut) : "none", Vt = Et ? bt.length : bt.reduce((It, Xu) => It + (Ve.isSelected(Xu.id) ? 1 : 0), 0), Un = Qe && /* @__PURE__ */ p(
      "button",
      {
        type: "button",
        tabIndex: -1,
        "aria-label": `Select all ${v.group.label}`,
        onMouseDown: (It) => It.preventDefault(),
        onClick: (It) => {
          It.stopPropagation(), xt ? Ve.toggle(xt) : ut.length && Ve.toggleGroup(ut);
        },
        className: `shrink-0 flex items-center justify-center rounded ${xt || ut.length ? "cursor-pointer" : "cursor-not-allowed"}`,
        children: /* @__PURE__ */ p(
          Mo,
          {
            checked: jt === "all",
            indeterminate: jt === "some",
            disabled: !xt && ut.length === 0,
            indicator: I == null ? void 0 : I.indicator
          }
        )
      }
    ), En = Qe ? /* @__PURE__ */ R("span", { className: `shrink-0 tabular-nums text-[10px] ${ge ? "text-[color:var(--ui-text-faint)]" : "opacity-70"}`, children: [
      Vt,
      "/",
      bt.length
    ] }) : v.group.count !== void 0 && /* @__PURE__ */ p("span", { className: `shrink-0 tabular-nums ${ge ? "text-[10px] text-[color:var(--ui-text-faint)]" : "opacity-70"}`, children: v.group.count });
    return ge ? /* @__PURE__ */ p("div", { "data-sticky-header": !0, children: /* @__PURE__ */ R(
      "div",
      {
        role: "option",
        id: `${we}-opt-${$}`,
        "aria-selected": !1,
        "aria-expanded": ie ? X : void 0,
        "data-search-group": v.group.key,
        "data-search-row": $,
        onMouseDown: (It) => It.preventDefault(),
        onPointerMove: (It) => Kt($, It),
        onClick: () => {
          ie && ct(v.group.key);
        },
        style: et,
        className: `w-full rounded flex items-center gap-1 outline-none select-none font-medium ${Me.itemDefault} ${Le ? "ui-item-highlighted" : ""}`,
        children: [
          Un,
          /* @__PURE__ */ R(
            "button",
            {
              type: "button",
              tabIndex: -1,
              onMouseDown: (It) => It.preventDefault(),
              onClick: (It) => {
                It.stopPropagation(), Bn(v);
              },
              className: "flex w-auto min-w-0 max-w-full cursor-pointer items-center gap-2 text-left",
              children: [
                v.group.icon && /* @__PURE__ */ p("span", { className: `${Me.icon} shrink-0`, children: v.group.icon }),
                /* @__PURE__ */ p("span", { className: "truncate", children: v.group.label })
              ]
            }
          ),
          /* @__PURE__ */ p("span", { className: "min-w-0 flex-1" }),
          En,
          ie && /* @__PURE__ */ p(
            "button",
            {
              type: "button",
              tabIndex: -1,
              "aria-label": `${X ? "Collapse" : "Expand"} ${v.group.label}`,
              "aria-expanded": X,
              onMouseDown: (It) => It.preventDefault(),
              onClick: (It) => {
                It.stopPropagation(), ct(v.group.key);
              },
              style: { width: Ye.box, height: Ye.box },
              className: "shrink-0 flex cursor-pointer items-center justify-center rounded text-[color:var(--ui-text-muted)] hover:text-[color:var(--ui-text)]",
              children: /* @__PURE__ */ p(
                In,
                {
                  size: Ye.icon,
                  className: `transition-transform duration-200 ${X ? "rotate-180" : ""}`
                }
              )
            }
          )
        ]
      }
    ) }, `group:${v.group.key}`) : /* @__PURE__ */ p("div", { "data-sticky-header": !0, children: /* @__PURE__ */ R(
      "div",
      {
        role: "presentation",
        "data-search-group": v.group.key,
        "data-search-row": $,
        style: Nt,
        className: "w-full flex items-center gap-2 select-none font-semibold uppercase tracking-wider ui-label",
        children: [
          Un,
          v.group.icon && /* @__PURE__ */ p("span", { className: `${Me.icon} shrink-0`, children: v.group.icon }),
          /* @__PURE__ */ p("span", { className: "flex-1 truncate", children: v.group.label }),
          En
        ]
      }
    ) }, `group:${v.group.key}`);
  }, Jo = (v, $) => {
    var ge;
    const X = He === $, ie = v.source === "leading" ? K : v.source === "footer" ? ue : Q;
    return /* @__PURE__ */ R(
      "button",
      {
        type: "button",
        role: "option",
        id: `${we}-opt-${$}`,
        "aria-selected": !1,
        tabIndex: -1,
        "data-search-action": v.source || "empty",
        "data-search-row": $,
        onMouseDown: (Le) => Le.preventDefault(),
        onPointerMove: (Le) => Kt($, Le),
        onClick: () => Bn(v),
        style: et,
        className: `w-full text-left rounded flex items-center gap-2 outline-none cursor-pointer select-none ${Me.itemDefault} ${X ? "ui-item-highlighted" : ""}`,
        children: [
          /* @__PURE__ */ p("span", { className: `${Me.icon} shrink-0`, children: ((ge = ie == null ? void 0 : ie[v.actionIndex]) == null ? void 0 : ge.icon) || /* @__PURE__ */ p(Fo, { className: "w-3.5 h-3.5" }) }),
          /* @__PURE__ */ p("span", { className: "flex-1 truncate", children: v.label })
        ]
      },
      `${v.source || "empty"}:${v.actionIndex}`
    );
  }, Ju = () => /* @__PURE__ */ p("div", { className: "px-3 py-3 text-center", "data-search-empty": !0, children: G ? G({ query: ae, close: Oe }) : /* @__PURE__ */ R(At, { children: [
    /* @__PURE__ */ p("div", { className: "mx-auto mb-1.5 flex h-7 w-7 items-center justify-center rounded-full bg-zinc-100 text-zinc-400", children: /* @__PURE__ */ p(Si, { className: "w-3.5 h-3.5" }) }),
    /* @__PURE__ */ p("div", { className: "text-xs font-medium text-zinc-500", children: q || `No matches for “${ae.trim()}”` }),
    /* @__PURE__ */ p("div", { className: "mt-0.5 text-[10px] text-zinc-400", children: J || "Try a name, phone number, board ID or category." })
  ] }) }, "__empty"), Zi = [];
  for (let v = 0; v < Ce.length; v++) {
    const $ = Ce[v];
    if ($.kind === "group") {
      const X = [];
      let ie = v + 1;
      for (; ie < Ce.length && Ce[ie].kind === "item" && Ce[ie].hit.item.group === $.group.key; )
        X.push({ row: Ce[ie], index: ie }), ie++;
      Zi.push({ group: $, index: v, items: X }), v = ie - 1;
    } else $.kind === "item" ? Zi.push({ row: $, index: v }) : Zi.push({ row: $, index: v });
  }
  const ka = F && !on && tr.length > 0, Xo = le || gn ? Pi(
    /* @__PURE__ */ R(
      "div",
      {
        ref: Se,
        id: `${we}-panel`,
        "data-search-panel": !0,
        "data-theme": L,
        "data-search-editing": on ? "" : void 0,
        "aria-hidden": on ? !0 : void 0,
        inert: on ? !0 : void 0,
        onPointerEnter: wa.engage,
        onPointerDown: (v) => {
          v.stopPropagation(), wa.engage();
        },
        onMouseDown: (v) => v.stopPropagation(),
        onClick: (v) => v.stopPropagation(),
        onTransitionEnd: (v) => {
          v.target instanceof Element && v.target.matches("[data-search-group-items]") && nr();
        },
        onPointerLeave: () => {
          rn.current && nt(-1, "pointer");
        },
        className: "click-outside-ignore ui-menu rounded-lg shadow-xl z-[200] p-1 flex flex-col select-none min-w-0 overflow-hidden pointer-events-auto",
        style: {
          position: "fixed",
          left: gt.left,
          top: gt.top,
          width: E ?? (n === "expandable" ? D : On || void 0),
          minWidth: k,
          maxHeight: gt.maxH,
          visibility: gt.ready && !on ? "visible" : "hidden"
        },
        children: [
          /* @__PURE__ */ R(
            "div",
            {
              id: `${we}-listbox`,
              role: "listbox",
              "aria-label": l,
              "aria-multiselectable": Qe ? !0 : void 0,
              className: "flex min-h-0 flex-1 flex-col overflow-hidden",
              children: [
                Je && /* @__PURE__ */ R("div", { className: "shrink-0 pb-1", children: [
                  Ue.map((v, $) => Jo(v, $)),
                  Ce.length > 0 && /* @__PURE__ */ p("div", { className: Me.separator })
                ] }),
                /* @__PURE__ */ R("div", { "data-search-scroller": !0, className: "overflow-y-auto scrollbar-custom flex flex-col min-h-0", children: [
                  Ce.length === 0 && /* @__PURE__ */ p("div", { className: "px-3 py-3 text-xs text-zinc-400", "data-search-empty": !0, children: G ? G({ query: ae, close: Oe }) : /* @__PURE__ */ p(At, { children: "Type to search…" }) }),
                  Zi.map((v) => {
                    if (v.group) {
                      const ie = H.has(v.group.group.key), ge = v.items || [];
                      return /* @__PURE__ */ R(Tt.Fragment, { children: [
                        Gu(v.group, Xe + v.index),
                        Be && /* @__PURE__ */ p(
                          "div",
                          {
                            "data-search-group-items": v.group.group.key,
                            "aria-hidden": !ie,
                            className: "motion-reduce:transition-none",
                            style: {
                              display: "grid",
                              gridTemplateRows: ie ? "1fr" : "0fr",
                              opacity: ie ? 1 : 0,
                              transition: _e ? "none" : "grid-template-rows 220ms cubic-bezier(0.32, 0.72, 0, 1), opacity 150ms ease"
                            },
                            children: /* @__PURE__ */ p("div", { className: "overflow-hidden flex flex-col", children: ge.map((Le) => Go(Le.row, Xe + Le.index, !0)) })
                          }
                        ),
                        !Be && ge.map((Le) => Go(Le.row, Xe + Le.index, !0))
                      ] }, `group:${v.group.group.key}`);
                    }
                    const $ = v.row, X = Xe + v.index;
                    return $.kind === "empty" ? Ju() : $.kind === "action" ? Jo($, X) : $.kind === "item" ? Go($, X) : null;
                  })
                ] }),
                lt.length > 0 && /* @__PURE__ */ R("div", { className: "shrink-0", children: [
                  /* @__PURE__ */ p("div", { className: Me.separator }),
                  lt.map((v, $) => Jo(v, Xe + Ce.length + $))
                ] }),
                Qe && (I == null ? void 0 : I.footer) !== !1 && /* @__PURE__ */ p(
                  ec,
                  {
                    count: Ve.count,
                    max: I == null ? void 0 : I.max,
                    hiddenCount: (I == null ? void 0 : I.hiddenNote) === !1 ? 0 : Ve.hiddenCount,
                    clear: (I == null ? void 0 : I.clear) !== !1,
                    theme: L,
                    onClear: Ve.clear,
                    hero: (I == null ? void 0 : I.mode) === "live" ? void 0 : {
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
              children: pi.map(({ item: v, action: $ }) => {
                const X = hi[v.id];
                return X ? /* @__PURE__ */ p(
                  ay,
                  {
                    itemId: v.id,
                    label: $.label,
                    box: mt,
                    iconSize: zt,
                    tabIndex: rt ? 0 : -1,
                    buttonRef: (ie) => {
                      ie ? fi.current.set(v.id, ie) : fi.current.delete(v.id);
                    },
                    style: { position: "absolute", top: X.top, left: X.left, width: Math.max(X.width, mt), height: Math.max(X.height, mt) },
                    onActivate: () => P(v.id),
                    onEscape: Ee,
                    onTab: Ge
                  },
                  v.id
                ) : null;
              })
            }
          )
        ]
      }
    ),
    he ?? Y ?? (j == null ? void 0 : j.body) ?? document.body
  ) : null;
  return Ne ? /* @__PURE__ */ R(At, { children: [
    /* @__PURE__ */ p("div", { ref: Ze, "data-search-menu": !0, "data-mode": "hidden", className: "hidden", "aria-hidden": !0 }),
    Xo
  ] }) : n === "inline" ? /* @__PURE__ */ R("div", { ref: Ze, "data-search-menu": !0, "data-mode": n, className: "relative inline-flex", style: { width: "100%" }, children: [
    Yu,
    Xo
  ] }) : /* @__PURE__ */ p(
    ca,
    {
      expanded: ke,
      collapsedWidth: M,
      expandedWidth: D,
      rootRef: Ze,
      "data-search-menu": !0,
      "data-mode": n,
      trigger: Te ? Te({ open: le, expanded: ke, toggle: _t }) : /* @__PURE__ */ p(
        Wt,
        {
          ref: kn,
          type: "button",
          variant: s,
          size: "minimal",
          theme: L === "dark" ? "dark" : "light",
          icon: ya,
          onClick: _t,
          className: `w-full justify-start ${ke ? "pointer-events-none" : ""} ${a ?? ""}`,
          tabIndex: ke ? -1 : 0,
          "data-search-trigger": !0,
          children: /* @__PURE__ */ p("span", { className: "min-w-0 truncate", children: r })
        }
      ),
      field: /* @__PURE__ */ R(At, { children: [
        Uu,
        Xo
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
function ly(t) {
  return t.split(",").map((e) => e.trim()).filter(Boolean);
}
function Ts(t) {
  const e = t.split(",");
  return (e[e.length - 1] || "").trim();
}
function br(t, e, n = "id") {
  const r = t.trim();
  if (!r) return "";
  const i = e.find((a) => ur(a, n) === r);
  if (i) return ur(i, n);
  const o = r.toLowerCase(), s = e.find((a) => a.label.toLowerCase() === o);
  return s ? ur(s, n) : r;
}
function dl(t, e, n = "id") {
  const r = /* @__PURE__ */ new Set(), i = [];
  for (const o of ly(t)) {
    const s = br(o, e, n);
    !s || r.has(s) || (r.add(s), i.push(s));
  }
  return i;
}
function cy(t, e, n, r, i) {
  if (i) return dl(t, e, n);
  const o = new Set(e.map((a) => ur(a, n))), s = dl(t, e, n).filter((a) => o.has(a));
  return s.length === 0 && t.trim() !== "" ? [...r] : s;
}
function uy(t, e, n = "id") {
  const r = t.split(",").map((a) => a.trim()).filter(Boolean), i = t.trimEnd().endsWith(",") ? r : r.slice(0, -1), o = /* @__PURE__ */ new Set(), s = [];
  for (const a of i) {
    const l = br(a, e, n);
    !l || o.has(l) || (o.add(l), s.push(l));
  }
  return s;
}
function dy(t, e, n, r) {
  const i = e.split(",").map((f) => f.trim());
  if (i.filter(Boolean).length !== n.length)
    return { keys: [], query: Ts(t), usable: !1 };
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
    const b = g ? n[f] : r(h);
    b && !u.has(b) && (u.add(b), c.push(b));
  }
  return { keys: c, query: d, usable: !0 };
}
function fy(t, e, n = "id") {
  const r = t.trim();
  if (!r) return !0;
  const i = r.toLowerCase();
  return e.some((o) => ur(o, n).toLowerCase() === i || o.label.toLowerCase() === i);
}
function hy(t, e, n = "id") {
  const r = new Set(e.map((i) => ur(i, n)));
  return t.filter((i) => !r.has(i));
}
function fl(t, e, n, r, i) {
  return i ? i([...t], [...e]) : r === "count" ? t.length ? `${t.length} selected` : "" : r === "chips" ? "" : t.map((o) => Ru(o, e, n)).join(", ");
}
const py = () => {
};
function Lb({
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
  anchoredLabel: b = "Element link anchor",
  placeholder: y = "Select…",
  readOnly: x = !1,
  inputReadOnly: w = !1,
  disabled: S = !1,
  autoFocus: C = !1,
  defaultOpen: M = !1,
  selectAllOnOpen: D = !0,
  uppercase: E = !1,
  allowFreeText: k = !0,
  theme: T,
  className: A = "",
  style: L,
  panelWidth: V,
  panelMinWidth: q,
  initialQuery: J,
  keepAllRows: G = !1,
  maxMenuHeight: Q,
  portalTarget: K,
  autoGrow: re = !1,
  skipComma: ue = !1,
  collapsedWidth: xe = 140,
  expandedWidth: I = 280,
  createLabel: Pe,
  onCreateItem: Ke,
  onExit: Ne,
  onEscape: de,
  onTabExit: he,
  loadItems: Te,
  emptyTitle: Re,
  emptyHint: F,
  sortItems: U,
  max: W,
  disabledIds: ye,
  indicator: ve,
  browse: ze,
  groupToken: we
}) {
  const O = nn(), be = T ?? (O == null ? void 0 : O.mode) ?? "light", ae = Ct(), Ie = ee((P) => ur(P, i), [i]), _ = je(() => n.map(Ie), [n, Ie]), te = je(() => new Map(n.map((P) => [Ie(P), P])), [n, Ie]), fe = ee((P) => Ru(P, n, i), [n, i]), le = je(() => new Set([...g ?? []].map((P) => P.toLowerCase())), [g]), [oe, ke] = se(!1), [it, ht] = se(""), [We, H] = se(() => J ?? ""), [pe, _e] = se(We), [Fe, He] = se(() => [...t]), [Gt, wt] = se(null), [rn, Lt] = se(!1), Pt = N(null), nt = N(null), Kt = N(null), Ze = N(null), Ot = ee((P) => {
    if (Pt.current = P, !re) return;
    const Z = P == null ? void 0 : P.closest(".gdg-pad");
    if (Ze.current = Z ?? (P == null ? void 0 : P.closest("[data-picker-field]")) ?? null, Z && P) {
      const Ee = Z.getBoundingClientRect().left, Ge = P.getBoundingClientRect().left - Ee;
      P.style.maxWidth = `min(400px, calc(100vw - ${Ee + 2 * Ge + 8}px))`;
    }
  }, [re]), kn = N(null), pt = N(null), Jt = N(t.join("\0")), Xt = N(!1), j = N(/* @__PURE__ */ new Set()), Y = N(!1), Me = N(!1), et = N(!1), dt = N(!1), Nt = N(0), Ye = N(""), qe = N([...t]), mt = t.join("\0"), zt = N(!1), Zt = N(null), qt = N(null), gt = N(null), Qt = N(""), [On, Ln] = se(0), [Wn, gn] = se(!1), z = N(n);
  z.current = n;
  const Se = N(pe);
  Se.current = pe;
  const Ae = !!f && i === "id", Ce = je(() => /* @__PURE__ */ new Set([
    ...ye ?? [],
    ...n.filter((P) => P.disabled).map((P) => Ie(P))
  ]), [ye, n, Ie]), Ue = ee((P, Z) => {
    const Ee = new Set(Z), Ge = [], Oe = /* @__PURE__ */ new Set();
    for (const ct of P)
      !ct || Oe.has(ct) || (Oe.add(ct), Ge.push(ct));
    let st = W === void 0 ? 1 / 0 : Math.max(0, W - Ge.filter((ct) => Ee.has(ct)).length);
    const Mt = [];
    for (const ct of Ge) {
      if (Ee.has(ct)) {
        Mt.push(ct);
        continue;
      }
      Ce.has(ct) || st <= 0 || (st -= 1, Mt.push(ct));
    }
    return Mt;
  }, [W, Ce]), lt = ee((P) => P ? t.includes(P) ? !0 : !(Ce.has(P) || W !== void 0 && t.length >= W) : !1, [t, Ce, W]), ft = je(
    () => fl(t, n, i, a, l),
    [t, n, i, a, l]
  ), Je = ee((P) => {
    if (c) return c([...P], n);
    if (o === "single") return P[0] ? fe(P[0]) : "";
    const Z = P.map(fe).join(", ");
    return ue ? Z : P.length ? `${Z}, ` : "";
  }, [c, n, o, fe, ue]), Xe = ee((P) => {
    if (P) {
      zt.current = !0;
      const Z = Ye.current;
      let Ee = "";
      if (o === "multiple") {
        if (qt.current === Z && gt.current)
          Ee = Qt.current.trim();
        else if (Z.trim() && !Z.trimEnd().endsWith(",")) {
          const Oe = Ts(Z), st = br(Oe, z.current, i);
          qe.current.includes(st) || (Ee = Oe);
        }
      }
      const Ge = o === "single" && qe.current[0] ? Je([qe.current[0]]) : null;
      Zt.current = {
        liveQuery: Ee,
        previousText: Z,
        previousSingleDisplay: Ge,
        previousSingleQuery: o === "single" ? Se.current : ""
      };
    } else
      zt.current = !1, gn(!1), Ln((Z) => Z + 1);
    P && gn(!0);
  }, [o, i, Je]), Rt = je(
    () => n.map((P) => `${Ie(P)}${P.label}`).join("\0"),
    [n, Ie]
  );
  ce(() => {
    const P = Zt.current;
    if (!(!P || zt.current || !oe))
      if (o === "multiple") {
        const Z = bn(qe.current, _), Ee = Z.length ? Je(Z) : "", Ge = ry(Ee, P.liveQuery, ue);
        Ge !== Ye.current && (Ye.current = Ge, ht(Ge)), Ge === Ye.current && (qt.current = Ge, gt.current = Z, Qt.current = P.liveQuery), Ge !== P.previousText && (Zt.current = null);
      } else {
        const Z = qe.current[0];
        if (!Z || P.previousSingleDisplay === null) return;
        const Ee = Je([Z]);
        Ye.current === P.previousSingleDisplay && (Ee !== Ye.current && (Ye.current = Ee, ht(Ee), P.previousSingleQuery.trim() && _e(Ee), Zt.current = null), qt.current = Ee, gt.current = [Z], Qt.current = "");
      }
  }, [Rt, On, oe, o, _, Je, ue]), ce(() => {
    oe || (He([...t]), qe.current = [...t], Jt.current = mt);
  }, [mt, oe]);
  const B = ee(() => {
    if (oe || x || S) return;
    Xt.current = !1, Zt.current = null, Y.current = !0;
    const P = Je(t);
    Ye.current = P, qe.current = [...t], He([...t]), ht(P), qt.current = P, gt.current = [...t], Qt.current = "", _e(We), H(""), ke(!0);
  }, [oe, x, S, t, Je, We]);
  at(() => {
    if (!oe) return;
    const P = Pt.current ?? nt.current;
    P && (P.focus(), (P instanceof HTMLInputElement || P instanceof HTMLTextAreaElement) && (o === "single" && D ? P.setSelectionRange(0, P.value.length) : P.setSelectionRange(P.value.length, P.value.length)));
  }, [oe]), at(() => {
    if (!dt.current) return;
    dt.current = !1;
    const P = Pt.current;
    P && (P.focus(), P.setSelectionRange(P.value.length, P.value.length));
  }, [it]), at(() => {
    if (oe) {
      et.current = !1;
      return;
    }
    et.current && (et.current = !1, s === "morph" && Mu(Kt.current) && Eu(Kt.current, nt.current));
  }, [oe, s]), ce(() => {
    (M || C) && B();
  }, []);
  const $e = o === "single" ? pe : Ts(it), Be = Te ? Gt ?? [] : n, ot = je(
    () => U ? U(Be, Fe) : Be,
    [Be, U, Fe]
  ), Qe = E ? $e.trim().toUpperCase() : $e.trim(), tt = !!Ke && k && !rn && !!Qe && !fy(Qe, Be, i);
  ce(() => {
    if (!Te || !oe) return;
    const P = $e.trim();
    if (!P) {
      wt(null), Lt(!1);
      return;
    }
    Lt(!0);
    const Z = ++Nt.current, Ee = setTimeout(() => {
      Te(P).then((Ge) => {
        Nt.current === Z && (wt(Ge), Lt(!1));
      }).catch(() => {
        Nt.current === Z && (wt([]), Lt(!1));
      });
    }, 400);
    return () => clearTimeout(Ee);
  }, [Te, oe, $e]);
  const Ht = je(() => {
    const P = ot.filter((Z) => !Z.hidden).map((Z) => ({
      id: Ie(Z),
      label: Z.label,
      group: Z.group,
      detail: Z.detail,
      icon: Z.icon,
      disabled: !!Z.disabled || !!(ye != null && ye.includes(Ie(Z))),
      fields: Z.fields,
      keywords: Z.keywords,
      rowClassName: Z.rowClassName,
      rowStyle: Z.rowStyle
    }));
    return tt && P.unshift({
      id: Qe,
      label: Pe ? Pe(Qe) : `Add “${Qe}”…`,
      keywords: Qe,
      checkable: !1,
      tone: "create",
      pinned: !0
    }), P;
  }, [ot, Ie, ye, tt, Qe, Pe]), vt = ee((P) => {
    const Z = P.join("\0");
    if (Z !== Jt.current) {
      if (or(P, t)) {
        Jt.current = Z;
        return;
      }
      if (Jt.current = Z, e(P), Ke)
        for (const Ee of hy(P, n, i))
          j.current.has(Ee) || (j.current.add(Ee), Ke(Ee));
    }
  }, [t, e, Ke, n, i]), en = ee((P, Z) => {
    !Z || !Ke || !k || n.some((Ee) => Ie(Ee) === P) || j.current.has(P) || (j.current.add(P), Ke(P));
  }, [Ke, k, n, Ie]), Ve = ee((P = !0, Z = !1) => {
    if (zt.current || !Y.current || (Zt.current = null, Z && s === "morph" && (et.current = !0), Y.current = !1, x || S)) return;
    if (Xt.current) {
      Xt.current = !1;
      return;
    }
    const Ee = Ye.current, Ge = E ? Ee.toUpperCase() : Ee, Oe = new Set(_), st = qt.current === Ee && !!gt.current, Mt = o === "single" ? (() => {
      if (st && gt.current) {
        const vn = gt.current[0] ?? "";
        return vn ? !k && !Oe.has(vn) || !lt(vn) ? t : [vn] : k ? [] : t;
      }
      const ct = Ge.trim();
      if (!ct) return k ? [] : t;
      const _t = br(ct, n, i);
      return !k && !Oe.has(_t) || !lt(_t) ? t : [_t];
    })() : (() => {
      if (st && gt.current) {
        const ct = gt.current, _t = [...ct], vn = Qt.current.trim();
        if (vn) {
          const Yn = br(vn, n, i);
          Yn && _t.push(Yn);
        }
        const Sn = Array.from(new Set(_t.filter(Boolean)));
        let Bn = bn(Sn, _);
        if (!k) {
          const Yn = Bn.filter((Xi) => Oe.has(Xi));
          if (Yn.length === 0 && Ge.trim() !== "" && Sn.length > 0) return [...t];
          Bn = Yn;
        }
        return Ue(Bn, ct);
      }
      return Ue(
        bn(
          cy(Ge, n, i, t, k),
          _
        ),
        t
      );
    })();
    qt.current = null, gt.current = null, Qt.current = "", qe.current = Mt, He(Mt), _e(""), ke(!1), vt(Mt), P && !Me.current && (Ne == null || Ne());
  }, [x, S, o, n, i, _, k, t, vt, Ne, s, Ue, lt, E]), er = ee((P) => {
    zt.current || (ke(P), P || Ve());
  }, [Ve]), ui = ee(() => {
    if (zt.current) return;
    Zt.current = null, s === "morph" && oe && (et.current = !0), Xt.current = !0, Y.current = !1;
    const P = Je(t);
    Ye.current = P, qe.current = [...t], He([...t]), ht(P), qt.current = P, gt.current = [...t], Qt.current = "", _e(""), ke(!1), de == null || de();
  }, [t, Je, de, s, oe]);
  ce(() => {
    var Ge;
    if (!oe) return;
    const P = ((Ge = Kt.current) == null ? void 0 : Ge.ownerDocument) ?? document, Z = P.defaultView;
    if (!Z) return;
    const Ee = (Oe) => {
      var ct, _t;
      if (Oe.key !== "Escape" || zt.current) return;
      const st = P.activeElement, Mt = Oe.target;
      (ct = st == null ? void 0 : st.closest) != null && ct.call(st, "[data-search-edit]") || (_t = Mt == null ? void 0 : Mt.closest) != null && _t.call(Mt, "[data-search-edit]") || (Oe.preventDefault(), Oe.stopImmediatePropagation(), ui());
    };
    return Z.addEventListener("keydown", Ee, !0), () => Z.removeEventListener("keydown", Ee, !0);
  }, [oe, ui]);
  const on = ee((P) => {
    Zt.current = null;
    const Z = bn(P, _), Ee = Je(Z);
    qe.current = Z, Ye.current = Ee, qt.current = Ee, gt.current = Z, Qt.current = "", He(Z), dt.current = !0, ht(Ee);
  }, [_, Je]), Ui = ee((P) => {
    if (zt.current) return;
    Zt.current = null;
    const Z = P.id;
    s === "morph" && (et.current = !0), Y.current = !1;
    const Ee = fe(Z);
    qe.current = [Z], Ye.current = Ee, qt.current = Ee, gt.current = [Z], Qt.current = "", He([Z]), ht(Ee), _e(""), ke(!1), vt([Z]), Me.current || Ne == null || Ne();
  }, [fe, vt, Ne, s]), un = (P) => {
    var Z, Ee, Ge, Oe, st, Mt;
    if (!zt.current) {
      if (P.key === "Escape") {
        P.preventDefault(), ui();
        return;
      }
      if (P.key === "Tab") {
        if (he) {
          if (P.preventDefault(), o === "single" && oe) {
            Me.current = !0;
            const ct = (Z = pt.current) == null ? void 0 : Z.activateHighlighted();
            if (Me.current = !1, ct) {
              he(Pt.current ?? void 0);
              return;
            }
          }
          oe && Ve(!1, !0), he(Pt.current ?? void 0);
          return;
        }
        if (o === "single" && oe) {
          Me.current = !0;
          const ct = (Ee = pt.current) == null ? void 0 : Ee.activateHighlighted();
          if (Me.current = !1, ct) {
            Ne == null || Ne();
            return;
          }
        }
        oe && Ve(!1, !0), Ne == null || Ne();
        return;
      }
      if (Ae && P.key === "F2" && oe) {
        P.preventDefault(), P.stopPropagation(), (Ge = pt.current) == null || Ge.focusEditHighlighted();
        return;
      }
      if (Ae && P.key === "Enter" && P.altKey) {
        if (cn(P)) {
          P.preventDefault();
          return;
        }
        if (oe) {
          P.preventDefault(), P.stopPropagation(), (Oe = pt.current) == null || Oe.editHighlighted();
          return;
        }
      }
      if (P.key === "ArrowDown" || P.key === "ArrowUp") {
        if (P.preventDefault(), !oe) {
          B();
          return;
        }
        (st = pt.current) == null || st.moveHighlight(P.key === "ArrowDown" ? 1 : -1);
        return;
      }
      if (P.key === "Enter") {
        if (P.preventDefault(), P.stopPropagation(), cn(P) || oe && ((Mt = pt.current) != null && Mt.activateHighlighted())) return;
        Ve(!0, !0);
        return;
      }
    }
  }, di = (P) => {
    var Ge, Oe;
    if (zt.current) return;
    Zt.current = null;
    const Z = P.target.value, Ee = Ye.current;
    if (o === "multiple" && gt.current && qt.current === Ee) {
      const st = gt.current, Mt = Je(st), ct = E ? Mt.toUpperCase() : Mt, _t = E ? Z.toUpperCase() : Z, vn = dy(_t, ct, st, (Sn) => br(Sn, n, i));
      if (vn.usable) {
        const Sn = Ue(vn.keys, st);
        Ye.current = Z, ht(Z), qt.current = Z, gt.current = Sn, Qt.current = vn.query, oe || (Y.current = !0, Xt.current = !1, ke(!0)), or(Sn, qe.current) || (qe.current = Sn, He(Sn), (Ge = pt.current) == null || Ge.setSelection(Sn));
        return;
      }
    }
    if (qt.current = null, gt.current = null, Qt.current = "", Ye.current = Z, ht(Z), o === "single" && _e(Z), oe || (Y.current = !0, Xt.current = !1, ke(!0)), o === "multiple") {
      const st = Ue(
        bn(uy(E ? Z.toUpperCase() : Z, n, i), _),
        t
      );
      qe.current = st, He(st), (Oe = pt.current) == null || Oe.setSelection(st);
    }
  }, Mn = (P) => {
    var Ee, Ge;
    if (zt.current) return;
    const Z = P == null ? void 0 : P.relatedTarget;
    if (!((Ee = Z == null ? void 0 : Z.closest) != null && Ee.call(Z, "[data-search-edit]") || (Ge = Z == null ? void 0 : Z.closest) != null && Ge.call(Z, "[data-search-edit-layer]")) && Y.current) {
      if (Xt.current) {
        Xt.current = !1;
        return;
      }
      Ve();
    }
  }, fi = ee((P) => {
    const Z = Pt.current ?? nt.current, Ee = Z ? Ni(Z) : { next: [], prev: [] }, Ge = () => {
      var st;
      if (o === "single" && oe) {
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
      oe && Ve(!1, !0), he(Z ?? void 0);
      return;
    }
    if (Ge()) {
      Ne == null || Ne();
      const st = P ? Ee.prev[0] : Ee.next[0];
      st == null || st.focus();
      return;
    }
    oe && Ve(!1, !0), Ne == null || Ne();
    const Oe = P ? Ee.prev[0] : Ee.next[0];
    Oe == null || Oe.focus();
  }, [o, oe, he, Ve, Ne]), Gi = ee((P, Z) => {
    const Ee = te.get(P.id);
    if (!Ee)
      return /* @__PURE__ */ R(At, { children: [
        /* @__PURE__ */ p(Fo, { className: "h-3.5 w-3.5 shrink-0" }),
        /* @__PURE__ */ p("span", { className: "flex-1 truncate", children: P.label })
      ] });
    const Ge = !!g && (i === "label" ? le.has(Ee.label.toLowerCase()) : g.has(Ie(Ee))), Oe = (h == null ? void 0 : h(Ee)) ?? Ee.badge ?? null;
    return /* @__PURE__ */ R(At, { children: [
      d ? /* @__PURE__ */ p(At, { children: d(Ee, Z.checked) }) : /* @__PURE__ */ R(At, { children: [
        Ee.icon && /* @__PURE__ */ p("span", { className: "shrink-0 [&>svg]:h-3.5 [&>svg]:w-3.5", children: Ee.icon }),
        /* @__PURE__ */ p("span", { className: "flex-1 truncate", children: Ee.label }),
        Oe && /* @__PURE__ */ p("span", { className: "shrink-0 text-[10px] text-[color:var(--ui-text-faint)]", children: Oe }),
        m == null ? void 0 : m(Ee)
      ] }),
      Ge && /* @__PURE__ */ p("span", { className: "shrink-0 inline-flex", title: b, "aria-label": b, children: /* @__PURE__ */ p(dd, { className: "h-3.5 w-3.5 text-amber-500" }) })
    ] });
  }, [te, g, le, i, Ie, h, d, m, b]), hi = /* @__PURE__ */ p(
    Au,
    {
      ref: pt,
      mode: "inline",
      hideTrigger: !0,
      open: oe,
      onOpenChange: er,
      anchorRef: s === "morph" ? kn : re ? Ze : Kt,
      items: Ht,
      groups: r,
      query: $e,
      onSelect: Ui,
      closeOnSelect: o === "single",
      selectedId: o === "single" && Fe[0] !== void 0 ? br(Fe[0], n, i) : void 0,
      multiple: o === "multiple" ? {
        selectedIds: Fe,
        mode: "live",
        onDraftChange: on,
        onToggle: en,
        onCommit: py,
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
      editRecord: Ae ? (P) => {
        const Z = te.get(P.id);
        return Z ? f(Z) : void 0;
      } : void 0,
      onEditPendingChange: Xe,
      onEditExitTab: fi,
      emptyTitle: rn ? "Searching…" : Re,
      emptyHint: rn ? "Fetching matching records." : F,
      theme: be,
      panelWidth: V,
      panelMinWidth: q,
      keepAllRows: G,
      maxMenuHeight: Q,
      portalTarget: K
    }
  ), hn = s === "chip", Fn = s === "wrap", Ji = !hn && !Fn && re, Lr = !oe && !ft, qn = oe ? it : ft, yn = {
    ref: Ot,
    /* Chip: the INPUT holds the committed keys (cast reads "1") while the
       overlay renders the resolved face ("1. GEORGE") — the old
       EntityDropdown's transparent-input contract. */
    value: oe ? it : hn ? t.join(", ") : ft,
    disabled: S,
    readOnly: w,
    placeholder: "",
    onFocus: B,
    onClick: B,
    onChange: di,
    onBlur: Mn,
    onKeyDown: un,
    autoComplete: "off",
    spellCheck: !1,
    ...Ae ? { "aria-keyshortcuts": "Alt+Enter F2" } : {}
  }, tr = ne(5, 7, ae), pi = ne(9, 12, ae), nr = ne(12, 14, ae);
  if (s === "button") {
    const P = (Oe) => un(Oe), Z = oe ? Fe : t, Ee = fl(Z, n, i, a, l), Ge = !Ee;
    return /* @__PURE__ */ R(
      "div",
      {
        ref: Kt,
        "data-picker-field": !0,
        className: `relative ${A}`,
        style: L,
        onMouseDown: (Oe) => Oe.stopPropagation(),
        onContextMenu: (Oe) => {
          Oe.preventDefault(), Oe.stopPropagation();
        },
        children: [
          u ? /* @__PURE__ */ p("span", { className: "pointer-events-none flex w-full min-w-0 items-center", children: u({ values: [...Z], items: n, display: Ee, open: oe, toggle: B }) }) : /* @__PURE__ */ R(
            Wt,
            {
              ref: nt,
              variant: "outline",
              theme: be === "dark" ? "dark" : "light",
              disabled: S,
              onClick: x ? void 0 : () => oe ? Ve() : B(),
              onKeyDown: P,
              "data-search-trigger": !0,
              "data-state": oe ? "open" : "closed",
              "aria-haspopup": "listbox",
              "aria-expanded": oe && !Wn,
              className: "w-full justify-between gap-2",
              children: [
                a === "chips" && Z.length > 0 ? /* @__PURE__ */ p("span", { className: "flex min-w-0 flex-1 flex-wrap items-center gap-1 overflow-hidden", children: Z.map((Oe) => /* @__PURE__ */ p(
                  "span",
                  {
                    className: "inline-flex items-center rounded border border-[color:var(--ui-border)] bg-[var(--ui-card-bg)] px-1.5 py-0.5 text-[10px] text-[color:var(--ui-text)]",
                    children: fe(Oe)
                  },
                  Oe
                )) }) : /* @__PURE__ */ p("span", { className: `min-w-0 flex-1 truncate text-left ${Ge ? "italic text-[color:var(--ui-text-faint)]" : ""}`, children: Ee || y }),
                /* @__PURE__ */ p(In, { className: "h-3 w-3 shrink-0 text-[color:var(--ui-text-faint)]" })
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
      ca,
      {
        expanded: oe,
        collapsedWidth: xe,
        expandedWidth: I,
        rootRef: Kt,
        "data-picker-field": !0,
        className: A,
        style: L,
        trigger: u ? u({ values: [...t], items: n, display: ft, open: oe, toggle: B }) : (
          /* The collapsed face IS the chip: one trigger recipe for both
             faces, so a morph picker matches every other value field. */
          /* @__PURE__ */ R(
            "button",
            {
              type: "button",
              disabled: S,
              tabIndex: oe ? -1 : 0,
              onClick: B,
              className: "ui-press flex w-full cursor-pointer select-none items-center justify-between gap-2 rounded-[var(--ui-radius-btn)] border border-[color:var(--ui-border-strong)] bg-[var(--ui-panel-bg)] text-left outline-none transition-colors hover:border-[color:var(--ui-input-focus-border)] disabled:cursor-default disabled:opacity-50",
              style: { padding: `${tr}px ${pi}px`, fontSize: nr },
              children: [
                /* @__PURE__ */ p("span", { className: `min-w-0 flex-1 truncate ${Lr ? "italic text-[color:var(--ui-text-muted)]" : ""}`, children: ft || y }),
                /* @__PURE__ */ p(In, { className: "pointer-events-none h-3 w-3 shrink-0 text-[color:var(--ui-text-faint)]" })
              ]
            }
          )
        ),
        field: /* @__PURE__ */ R("div", { ref: kn, className: "relative h-full", children: [
          /* @__PURE__ */ p(
            "input",
            {
              ...yn,
              tabIndex: oe ? 0 : -1,
              className: `${Xn("sm")} h-full w-full`
            }
          ),
          hi
        ] })
      }
    );
  const pr = hn ? ne(5, 7, ae) : 0, Vn = hn ? ne(9, 12, ae) : 0;
  return x ? /* @__PURE__ */ p(
    "div",
    {
      ref: Kt,
      "data-picker-field": !0,
      className: `relative ${hn ? "flex w-full items-center gap-1.5 rounded border border-[color:var(--ui-border-strong)] bg-[var(--ui-panel-bg)] text-left" : Fn ? "min-h-[1lh] w-full pb-[1lh]" : "h-[1lh] w-full"} ${A}`,
      style: hn ? { padding: `${pr}px ${Vn}px`, fontSize: ne(12, 14, ae), ...L } : L,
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
  ) : /* @__PURE__ */ R(
    "div",
    {
      ref: Kt,
      "data-picker-field": !0,
      className: `relative ${hn ? "ui-press flex w-full items-center gap-1.5 rounded-[var(--ui-radius-btn)] border border-[color:var(--ui-border-strong)] bg-[var(--ui-panel-bg)] text-left outline-none focus-within:border-[color:var(--ui-input-focus-border)]" : Fn ? "flex min-h-[1lh] w-full" : Ji ? "w-max max-w-[400px] min-w-[72px]" : "h-[1lh] w-full"} ${A}`,
      style: hn ? { padding: `${pr}px ${Vn}px`, fontSize: nr, ...L } : L,
      onMouseDown: (P) => P.stopPropagation(),
      onContextMenu: (P) => {
        P.preventDefault(), P.stopPropagation();
      },
      onAuxClick: B,
      children: [
        hn && u ? /* @__PURE__ */ p("span", { className: "pointer-events-none flex min-w-0 flex-1 items-center", children: u({ values: [...t], items: n, display: ft, open: oe, toggle: B }) }) : Fn ? (
          /* Wrapped cell editor (RM-454): the visible text, hidden sizing mirror
             and transparent textarea share ONE grid cell / content box, font,
             line-height, padding and wrapping. The old absolute textarea used the
             root's padding box with default textarea metrics, so the painted
             text and caret sat in different boxes and clicked lines missed. */
          /* @__PURE__ */ R("span", { className: "relative grid min-h-[1lh] w-full flex-1 ui-touch-editable leading-relaxed", children: [
            /* @__PURE__ */ p("span", { "aria-hidden": "true", className: "invisible col-start-1 row-start-1 block whitespace-pre-wrap break-words pb-[1lh]", children: `${qn || y}​` }),
            /* @__PURE__ */ p(
              "span",
              {
                className: `pointer-events-none col-start-1 row-start-1 block whitespace-pre-wrap break-words pb-[1lh] ${Lr ? "italic text-[color:var(--ui-text-muted)]" : ""}`,
                children: qn || y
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
            placeholder: y,
            className: "block min-w-[72px] max-w-[400px] bg-transparent outline-none ui-touch-editable",
            style: { fieldSizing: "content", width: "auto", caretColor: "#2563eb" }
          }
        ) : /* @__PURE__ */ R(At, { children: [
          a === "chips" && !oe ? /* @__PURE__ */ R("span", { className: "flex min-w-0 flex-1 flex-wrap items-center gap-1", children: [
            t.map((P) => /* @__PURE__ */ p(
              "span",
              {
                className: "inline-flex items-center rounded border border-[color:var(--ui-border)] bg-[var(--ui-card-bg)] px-1.5 py-0.5 text-[10px] text-[color:var(--ui-text)]",
                children: fe(P)
              },
              P
            )),
            t.length === 0 && /* @__PURE__ */ p("span", { className: "italic text-[color:var(--ui-text-muted)]", children: y })
          ] }) : /* @__PURE__ */ p(
            "span",
            {
              className: `pointer-events-none text-left ui-touch-editable ${hn ? "min-w-0 flex-1 truncate" : "absolute inset-y-0 inset-x-0 flex items-center truncate whitespace-nowrap"} ${Lr ? "italic text-[color:var(--ui-text-muted)]" : ""}`,
              children: qn || y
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
        hn && /* @__PURE__ */ p(In, { className: "pointer-events-none h-3 w-3 shrink-0 text-[color:var(--ui-text-faint)]" }),
        hi
      ]
    }
  );
}
const mn = "all", ii = "All columns", ua = 1, my = "glide-column-view:v1";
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
function $n(t, e, n) {
  const r = da(t), i = new Map(r.map((k) => [k.key, k])), o = r.map((k) => k.key), s = new Set(o), a = r.filter((k) => k.locked).map((k) => k.key), l = new Set(a), c = new Set(r.filter((k) => k.identity && !k.locked).map((k) => k.key)), u = e ?? (n == null ? void 0 : n.defaultLayout) ?? hl(r), d = (k, T, A, L, V) => {
    const q = o.filter((re) => !l.has(re)), J = q.filter((re) => L.includes(re) && c.has(re)), G = q.filter((re) => !J.includes(re)), Q = [...a, ...J, ...G], K = [...Q];
    return pl(
      r,
      i,
      a,
      c,
      K,
      Q,
      J,
      { mode: k, order: [], visible: null, frozen: J, ...V ? { widths: V } : {} }
    );
  };
  if (!u || u.mode !== "custom") {
    const k = Array.isArray(u == null ? void 0 : u.frozen) ? u.frozen.filter((A) => typeof A == "string") : [], T = oi(u == null ? void 0 : u.widths);
    return d("all", [], null, k, T);
  }
  const f = Array.isArray(u.order) ? u.order.filter((k) => typeof k == "string") : [], h = Array.isArray(u.visible) ? u.visible.filter((k) => typeof k == "string") : [], m = Array.isArray(u.frozen) ? u.frozen.filter((k) => typeof k == "string") : [], g = oi(u.widths), b = /* @__PURE__ */ new Set([...f, ...h]), y = [], x = /* @__PURE__ */ new Set();
  for (const k of f)
    s.has(k) && !x.has(k) && (y.push(k), x.add(k));
  for (const k of h)
    s.has(k) && !x.has(k) && (y.push(k), x.add(k));
  for (const k of o)
    x.has(k) || (y.push(k), x.add(k), b.has(k) || b.add(k));
  const w = /* @__PURE__ */ new Set();
  for (const k of h) s.has(k) && w.add(k);
  for (const k of a) w.add(k);
  if (w.size === 0)
    return $n(r, hl(r));
  const S = /* @__PURE__ */ new Set();
  for (const k of m)
    c.has(k) && w.has(k) && S.add(k);
  const C = gy(y, a, w, S, c), M = C.filter((k) => w.has(k)), D = C.filter((k) => S.has(k) && w.has(k) && !l.has(k)), E = C;
  return pl(
    r,
    i,
    a,
    c,
    M,
    E,
    D,
    {
      mode: "custom",
      order: E,
      visible: M,
      frozen: D,
      ...g ? { widths: g } : {}
    }
  );
}
function gy(t, e, n, r, i) {
  const o = e.filter((d) => n.has(d)), s = new Set(o), a = t.filter((d) => r.has(d) && i.has(d) && n.has(d) && !s.has(d)), l = new Set(a);
  for (const d of r)
    i.has(d) && n.has(d) && !s.has(d) && !l.has(d) && (a.push(d), l.add(d));
  const c = /* @__PURE__ */ new Set([...o, ...a]), u = t.filter((d) => !c.has(d));
  return [...o, ...a, ...u];
}
function pl(t, e, n, r, i, o, s, a) {
  const l = new Set(i), c = new Set(s), u = new Set(n), d = o.map((y, x) => {
    const w = e.get(y);
    return w ? {
      spec: w,
      visible: l.has(y),
      frozen: c.has(y) && !u.has(y),
      orderIndex: x
    } : null;
  }).filter((y) => y != null), f = d.filter((y) => y.visible), h = d.filter((y) => !y.visible), m = n.filter((y) => l.has(y)), g = s.filter((y) => l.has(y)), b = [...m, ...g];
  return {
    specs: t,
    ordered: d,
    visible: f,
    visibleKeys: f.map((y) => y.spec.key),
    hidden: h,
    hiddenKeys: h.map((y) => y.spec.key),
    hiddenCount: h.length,
    lockedKeys: m,
    frozenKeys: g,
    pinnedKeys: b,
    pinnedCount: b.length,
    layout: a
  };
}
function Pb(t, e) {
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
  return $n(t, {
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
function zb(t, e, n, r) {
  const i = $n(e, t), o = i.ordered.find((u) => u.spec.key === n);
  if (!o) return i.layout;
  if (o.spec.locked && r !== !0) return t ?? i.layout;
  const s = r ?? !o.visible;
  if (s === o.visible || !s && i.visibleKeys.length <= 1) return t ?? i.layout;
  const a = new Set(i.visibleKeys);
  s ? a.add(n) : a.delete(n);
  const l = Vi(i), c = l.filter((u) => a.has(u));
  return qi(e, l, c, i.frozenKeys, t == null ? void 0 : t.widths);
}
function Ob(t, e, n) {
  const r = $n(e, t), i = new Set(n), o = new Set(r.visibleKeys);
  let s = !1;
  for (const c of r.ordered)
    c.spec.locked || !c.visible && i.has(c.spec.key) && (o.add(c.spec.key), s = !0);
  if (!s) return t ?? r.layout;
  const a = Vi(r), l = a.filter((c) => o.has(c));
  return qi(e, a, l, r.frozenKeys, t == null ? void 0 : t.widths);
}
function yy(t, e) {
  const n = $n(e, t);
  return $n(e, {
    mode: "all",
    order: [],
    visible: null,
    frozen: [...n.frozenKeys],
    ...t != null && t.widths ? { widths: t.widths } : {}
  }).layout;
}
function vy(t) {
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
function si(t, e) {
  const n = Di(t, e);
  if (!n) return [];
  if (n === "locked") return [...t.lockedKeys];
  const r = new Set(t.lockedKeys), i = new Set(t.frozenKeys), o = Vi(t);
  return n === "frozen" ? o.filter((s) => i.has(s)) : o.filter((s) => !r.has(s) && !i.has(s));
}
function by(t, e, n) {
  if (!e || !n || e === n) return -1;
  const r = Di(t, e), i = Di(t, n);
  if (!r || r !== i || r === "locked") return -1;
  const o = si(t, e), s = o.indexOf(e), a = o.indexOf(n);
  return s < 0 || a < 0 || s === a ? -1 : a;
}
function xy(t, e, n) {
  const r = si(t, e), i = r.indexOf(e);
  return i < 0 || n < 0 || n >= r.length || i === n ? 0 : n > i ? 1 : -1;
}
function wy(t, e, n, r) {
  const i = $n(e, t);
  if (!n || !r || n === r) return t ?? i.layout;
  const o = Di(i, n), s = Di(i, r);
  if (!o || o !== s || o === "locked") return t ?? i.layout;
  const a = si(i, n), l = a.indexOf(n), c = a.indexOf(r);
  if (l < 0 || c < 0 || l === c) return t ?? i.layout;
  const u = [...a];
  u.splice(l, 1), u.splice(c, 0, n);
  const d = new Set(i.lockedKeys), f = new Set(i.frozenKeys);
  let h = 0;
  const m = Vi(i).map((y) => (o === "frozen" ? f.has(y) : !d.has(y) && !f.has(y)) ? u[h++] : y), g = new Set(i.visibleKeys), b = m.filter((y) => g.has(y));
  return qi(e, m, b, i.frozenKeys, t == null ? void 0 : t.widths);
}
function Fb(t, e, n, r) {
  const i = $n(e, t), o = i.ordered.find((c) => c.spec.key === n);
  if (!o || o.spec.locked) return t ?? i.layout;
  const s = si(i, n), a = s.indexOf(n), l = a + r;
  return a < 0 || l < 0 || l >= s.length ? t ?? i.layout : wy(t, e, n, s[l]);
}
function Bb(t, e, n, r) {
  const i = $n(e, t), o = i.ordered.find((l) => l.spec.key === n);
  if (!o || !o.spec.identity || o.spec.locked || !o.visible || o.frozen === r) return t ?? i.layout;
  const s = new Set(i.frozenKeys);
  r ? s.add(n) : s.delete(n);
  const a = Vi(i);
  return qi(e, a, i.visibleKeys, [...s], t == null ? void 0 : t.widths);
}
function Kb(t, e) {
  const n = $n(e, t), r = da(e).map((s) => s.key), i = new Set(n.visibleKeys), o = r.filter((s) => i.has(s));
  return qi(e, r, o, n.frozenKeys, t == null ? void 0 : t.widths);
}
function ky() {
  return {
    id: mn,
    name: ii,
    builtin: !0,
    layout: { mode: "all", order: [], visible: null, frozen: [] }
  };
}
function Sy(t) {
  return [ky(), ...t.presets.map((e) => ({ ...e, layout: zo(e.layout) }))];
}
function Cy(t) {
  return Sy({ presets: [...t] });
}
let ml = 0;
function Ny(t) {
  const e = new Set(t.presets.map((r) => r.id));
  let n;
  do
    ml += 1, n = `preset-${Date.now().toString(36)}-${ml.toString(36)}`;
  while (e.has(n));
  return n;
}
function My(t, e, n = {}) {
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
function Hb(t, e, n, r) {
  const i = e.trim();
  if (!i || i.toLowerCase() === ii.toLowerCase())
    return { store: t, preset: null };
  const o = i.toLowerCase(), s = t.presets.find((u) => u.name.trim().toLowerCase() === o), l = {
    id: (s == null ? void 0 : s.id) ?? (r && r !== mn && !t.presets.some((u) => u.id === r) ? r : Ny(t)),
    name: i,
    layout: zo(n)
  }, c = s ? t.presets.map((u) => u.id === s.id ? l : u) : [...t.presets, l];
  return { store: { ...t, presets: c }, preset: l };
}
function _b(t, e, n) {
  const r = n.trim();
  if (!r || e === mn || r.toLowerCase() === ii.toLowerCase()) return t;
  const i = t.presets.find((s) => s.id === e);
  if (!i) return t;
  const o = r.toLowerCase();
  return t.presets.some((s) => s.id !== e && s.name.trim().toLowerCase() === o) || i.name === r ? t : { ...t, presets: t.presets.map((s) => s.id === e ? { ...s, name: r } : s) };
}
function jb(t, e) {
  return e === mn || !t.presets.some((n) => n.id === e) ? t : {
    ...t,
    presets: t.presets.filter((n) => n.id !== e),
    activePresetId: t.activePresetId === e ? null : t.activePresetId
  };
}
function Wb(t, e, n) {
  if (e === mn) {
    const o = yy(t.layout, n);
    return { ...t, layout: gl(o), activePresetId: mn };
  }
  const r = t.presets.find((o) => o.id === e);
  if (!r) return t;
  const i = $n(n, r.layout).layout;
  return { ...t, layout: gl(i), activePresetId: e };
}
function gl(t) {
  const { widths: e, ...n } = t;
  return n;
}
function Ey(t) {
  if (!t || t.builtin) return;
  const e = oi(t.layout.widths);
  return e ? { ...e } : void 0;
}
function Ty(t, e) {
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
function qb(t, e, n, r) {
  const i = t.layout;
  if (i.mode === "all") return mn;
  const o = yl(i), s = oi(r);
  for (const a of e) {
    if (a.builtin || a.id === mn) continue;
    const l = $n(n, a.layout).layout;
    if (l.mode === "custom" && yl(l) === o && Ty(Ey(a), s))
      return a.id;
  }
  return null;
}
function Ay(t, e) {
  const n = e.trim().toLowerCase();
  return n ? t.filter((r) => `${r.label} ${r.group ?? ""} ${r.key} ${r.description ?? ""}`.toLowerCase().includes(n)) : [...t];
}
function Vb(t) {
  var r;
  const e = [], n = /* @__PURE__ */ new Map();
  for (const i of t) {
    const o = ((r = i.group) == null ? void 0 : r.trim()) || "Columns";
    let s = n.get(o);
    s || (s = { group: o, columns: [] }, n.set(o, s), e.push(s)), s.columns.push(i);
  }
  return e;
}
const As = () => ({
  version: ua,
  layout: null,
  activePresetId: null,
  presets: []
});
function Yb() {
  return As();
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
function Ub(t) {
  let e = t;
  if (typeof t == "string")
    try {
      e = JSON.parse(t);
    } catch {
      return As();
    }
  if (!e || typeof e != "object" || Array.isArray(e)) return As();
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
function Gb(t) {
  const e = {
    version: ua,
    layout: t.layout ? zo(t.layout) : null,
    activePresetId: t.activePresetId ?? null,
    presets: t.presets.map((n) => ({ id: n.id, name: n.name, layout: zo(n.layout) }))
  };
  return JSON.stringify(e);
}
function Jb(t) {
  var o, s;
  const e = (a) => encodeURIComponent(a || ""), n = e(((o = t.userId) == null ? void 0 : o.trim()) || "local"), r = e(((s = t.projectId) == null ? void 0 : s.trim()) || "none"), i = e(t.gridKey.trim());
  return `${my}:${n}:${r}:${i}`;
}
function Xb(t, e, n) {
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
function Qb(t) {
  return (t == null ? void 0 : t.selectable) !== !1;
}
function Zb(t, e) {
  return { ...t, selectable: e };
}
function Ry({
  model: t,
  query: e,
  onQueryChange: n
}) {
  const { resolved: r, moveColumn: i, reorderColumn: o } = t, s = N(null), a = je(() => new Set(r.lockedKeys), [r.lockedKeys]), l = je(() => new Set(r.frozenKeys), [r.frozenKeys]), c = r.visibleKeys.length, u = r.hiddenCount, d = je(() => vy(r), [r]), f = je(() => {
    if (!e.trim()) return d;
    const k = new Set(
      Ay(r.ordered.map((T) => T.spec), e).map((T) => T.key)
    );
    return d.map((T) => ({ ...T, columns: T.columns.filter((A) => k.has(A.spec.key)) })).filter((T) => T.columns.length > 0);
  }, [d, r.ordered, e]), h = ee((E, k) => {
    if (a.has(E)) return !1;
    const T = si(r, E), A = T.indexOf(E), L = A + k;
    return A >= 0 && L >= 0 && L < T.length;
  }, [a, r]), m = N(/* @__PURE__ */ new Map()), g = N(/* @__PURE__ */ new Map()), b = ee((E) => m.current.get(E) ?? null, []), [y, x] = se(null), w = ee((E, k) => {
    if (o) {
      o(E, k);
      return;
    }
    const T = by(r, E, k);
    T < 0 || x({ key: E, targetIndex: T, lastLayout: null, lastIndex: null });
  }, [o, r]);
  ce(() => {
    if (!y || y.lastLayout === r.layout) return;
    const k = si(r, y.key).indexOf(y.key);
    if (k < 0) {
      x(null);
      return;
    }
    if (y.lastIndex !== null && k === y.lastIndex) {
      x(null);
      return;
    }
    const T = xy(r, y.key, y.targetIndex);
    if (T === 0) {
      x(null);
      return;
    }
    x({ ...y, lastLayout: r.layout, lastIndex: k }), i(y.key, T);
  }, [y, r, i]);
  const [S, C] = se(null);
  ce(() => {
    if (!S) return;
    const E = g.current.get(S);
    if (!E) {
      C(null);
      return;
    }
    E.focus({ preventScroll: !0 }), C(null);
  }, [S, r.visibleKeys]);
  const M = je(() => f.flatMap(
    (E) => E.columns.map((k) => ({
      key: k.spec.key,
      zone: E.zone,
      draggable: !a.has(k.spec.key)
    }))
  ), [f, a]), D = Qg({
    rows: M,
    rowElement: b,
    onReorder: w
  });
  return /* @__PURE__ */ R("div", { className: "space-y-3", "data-glide-column-panel": !0, children: [
    /* @__PURE__ */ R("div", { className: "flex flex-wrap items-center gap-2", children: [
      /* @__PURE__ */ R("div", { className: "relative min-w-[180px] flex-1", children: [
        /* @__PURE__ */ p(Si, { className: "pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[color:var(--ui-text-faint)]", "aria-hidden": !0 }),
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
              var E;
              n(""), (E = s.current) == null || E.focus();
            },
            className: "absolute right-2 top-1/2 -translate-y-1/2 rounded p-0.5 text-[color:var(--ui-text-faint)] hover:text-[color:var(--ui-text-strong)] cursor-pointer",
            children: /* @__PURE__ */ p(Ir, { className: "w-3.5 h-3.5", "aria-hidden": !0 })
          }
        )
      ] }),
      /* @__PURE__ */ R("div", { className: "flex flex-wrap items-center gap-1", "data-glide-reset-actions": !0, children: [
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
        children: f.length === 0 ? /* @__PURE__ */ p("p", { className: "px-3 py-6 text-center text-xs text-[color:var(--ui-text-muted)]", "data-glide-column-search-empty": !0, children: e.trim() ? `No columns match “${e.trim()}”.` : "No columns." }) : f.map((E) => /* @__PURE__ */ R(Tt.Fragment, { children: [
          /* @__PURE__ */ p(
            "div",
            {
              "data-glide-zone": E.zone,
              className: "bg-[var(--ui-card-band)] px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-[color:var(--ui-text-faint)]",
              children: E.label
            }
          ),
          E.columns.map((k) => {
            const T = k.spec.key, A = k.spec.label, L = k.visible, V = a.has(T), q = l.has(T), J = L && c <= 1, G = D.draggingKey === T;
            return /* @__PURE__ */ R(
              "div",
              {
                ref: (Q) => {
                  Q ? m.current.set(T, Q) : m.current.delete(T);
                },
                "data-glide-order-row": T,
                "data-glide-column-row": T,
                "data-column-zone": E.zone,
                "data-column-visible": L ? "true" : "false",
                "data-dragging": G ? "true" : void 0,
                "data-drop-target": D.draggingKey && D.overKey === T ? "true" : void 0,
                style: D.rowStyle(T),
                className: `flex items-center gap-2 px-2.5 py-1.5 text-xs hover:bg-[var(--ui-item-hover-bg)] ${G ? "z-30 opacity-80 shadow-lg bg-[var(--ui-card-bg)]" : L ? "" : "opacity-60"}`,
                children: [
                  V ? /* @__PURE__ */ p("span", { className: "w-6 shrink-0", "aria-hidden": !0 }) : /* @__PURE__ */ p(
                    Gg,
                    {
                      ref: (Q) => {
                        Q ? g.current.set(T, Q) : g.current.delete(T);
                      },
                      label: A,
                      ...D.gripProps(T),
                      onKeyDown: (Q) => {
                        if (Q.key !== "ArrowUp" && Q.key !== "ArrowDown") return;
                        Q.preventDefault(), Q.stopPropagation();
                        const K = Q.key === "ArrowUp" ? -1 : 1;
                        h(T, K) && (i(T, K), C(T));
                      }
                    }
                  ),
                  V ? /* @__PURE__ */ R("span", { className: "flex min-w-0 flex-1 items-center gap-1.5 font-medium text-[color:var(--ui-text-strong)]", children: [
                    /* @__PURE__ */ p("span", { className: "truncate", title: A, children: A }),
                    k.spec.group && /* @__PURE__ */ p("span", { className: "shrink-0 text-[10px] font-normal text-[color:var(--ui-text-faint)]", children: k.spec.group })
                  ] }) : /* @__PURE__ */ p(
                    Ql,
                    {
                      variant: "plain",
                      checked: L,
                      disabled: J,
                      onChange: (Q) => t.toggleColumn(T, Q),
                      label: /* @__PURE__ */ R("span", { className: "flex min-w-0 items-center gap-1.5", children: [
                        /* @__PURE__ */ p("span", { className: `truncate ${L ? "text-[color:var(--ui-text-strong)]" : "text-[color:var(--ui-text-muted)]"}`, title: A, children: A }),
                        k.spec.group && /* @__PURE__ */ p("span", { className: "shrink-0 text-[10px] font-normal text-[color:var(--ui-text-faint)]", children: k.spec.group }),
                        !L && /* @__PURE__ */ p("span", { className: "shrink-0 rounded border border-[color:var(--ui-border)] px-1 py-0.5 text-[9px] uppercase tracking-wide text-[color:var(--ui-text-faint)]", children: "Hidden" })
                      ] }),
                      labelClassName: "min-w-0 flex-1 text-left",
                      className: "min-w-0 flex-1"
                    }
                  ),
                  V ? /* @__PURE__ */ R("span", { className: "inline-flex shrink-0 items-center gap-1 text-[10px] text-[color:var(--ui-text-faint)]", children: [
                    /* @__PURE__ */ p(fd, { className: "w-3 h-3", "aria-hidden": !0 }),
                    " Pinned"
                  ] }) : k.spec.identity && /* @__PURE__ */ p(
                    Wt,
                    {
                      variant: "subtle",
                      size: "minimal",
                      iconOnly: !0,
                      active: q,
                      disabled: !L,
                      onClick: () => t.setFrozen(T, !q),
                      "aria-label": q ? `Unfreeze ${A}` : `Freeze ${A}`,
                      title: q ? `Unfreeze ${A}` : `Freeze ${A}`,
                      children: q ? /* @__PURE__ */ p(hd, { className: "w-3.5 h-3.5", "aria-hidden": !0 }) : /* @__PURE__ */ p(pd, { className: "w-3.5 h-3.5", "aria-hidden": !0 })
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
function Iu(t) {
  const e = Cy(t.presets), n = t.resolved.layout;
  let r = t.activePresetId ?? null;
  r === mn && n.mode !== "all" && (r = null), r === null && n.mode === "all" && (r = mn);
  const i = r ? e.find((o) => o.id === r) ?? null : null;
  return i ? { presets: e, activeId: i.id, label: i.name } : { presets: e, activeId: null, label: "Custom" };
}
function Iy(t, e, n) {
  const r = t.trim(), i = r.toLowerCase(), o = e.find((s) => s.builtin && s.name.trim().toLowerCase() === i);
  return o && o.id !== mn ? `“${o.name}” is reserved for the built-in view.` : My(r, e, { excludeId: n });
}
function $y({ open: t, onClose: e, model: n, theme: r }) {
  const i = nn(), o = r ?? (i == null ? void 0 : i.mode) ?? "dark", { specs: s, resolved: a, presets: l, activePresetId: c, canResetWidths: u } = n, [d, f] = se(""), [h, m] = se(!1), g = N(null), b = N(0), y = je(
    () => Iu(n),
    [n.resolved, n.presets, n.activePresetId]
  ), x = a.hiddenCount, w = a.visibleKeys.length, S = je(
    () => y.presets.map((L) => ({
      id: L.id,
      name: L.name,
      builtin: !!L.builtin
    })),
    [y.presets]
  );
  ce(() => {
    t && (f(""), m(!1), g.current = null);
  }, [t]);
  const C = ee((L) => {
    m(L), L || (g.current = null);
  }, []), M = ee((L) => {
    n.applyPreset(L);
  }, [n]), D = ee(() => {
    b.current += 1;
    const L = `draft-view-${Date.now().toString(36)}-${b.current}`;
    return g.current = L, L;
  }, []), E = ee((L, V) => {
    const q = y.presets.find((Q) => Q.id === L);
    if (q && (q.builtin || q.id === mn))
      return "Built-in views cannot be renamed.";
    const J = L === g.current && !q, G = Iy(V, y.presets, J ? null : L);
    if (G) return G;
    J ? (g.current = null, n.savePreset(V.trim())) : n.renamePreset(L, V.trim());
  }, [y.presets, n]), k = ee((L) => {
    const V = y.presets.find((q) => q.id === L);
    !V || V.builtin || L === mn || n.deletePreset(L);
  }, [y.presets, n]), T = /* @__PURE__ */ R(gs, { children: [
    /* @__PURE__ */ p(
      "span",
      {
        className: "mr-auto text-[11px] text-[color:var(--ui-text-muted)]",
        "data-glide-hidden-count": x,
        children: x > 0 ? `${x} hidden · ${w} of ${s.length} columns shown` : `${s.length} column${s.length === 1 ? "" : "s"} shown`
      }
    ),
    /* @__PURE__ */ p(sr, { variant: "hero", onClick: e, children: "Done" })
  ] }), A = /* @__PURE__ */ R(
    Wt,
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
        /* @__PURE__ */ p(In, { className: "w-3 h-3 shrink-0 text-[color:var(--ui-text-faint)]", "aria-hidden": !0 })
      ]
    }
  );
  return /* @__PURE__ */ p(
    Eo,
    {
      open: t,
      onClose: e,
      title: "Columns",
      icon: /* @__PURE__ */ p(El, { className: "w-4 h-4" }),
      width: "max-w-[640px]",
      theme: r,
      footer: T,
      children: /* @__PURE__ */ R("div", { className: "p-4 sm:p-5 space-y-3", "data-glide-column-manager": !0, children: [
        /* @__PURE__ */ R("div", { className: "flex flex-wrap items-center gap-2", "data-glide-manager-view": !0, children: [
          /* @__PURE__ */ p("span", { className: "text-xs font-medium text-[color:var(--ui-text-muted)]", children: "View" }),
          /* @__PURE__ */ p(
            jf,
            {
              open: h,
              onClose: C,
              items: S,
              activeId: y.activeId ?? "",
              onSelect: M,
              onRename: E,
              onDelete: k,
              onCreate: D,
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
          Ry,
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
function ex({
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
  const u = nn(), d = i ?? ((u == null ? void 0 : u.mode) === "dark" ? "dark" : "light"), f = d === "dark" ? "dark" : "light", [h, m] = se(!1), [g, b] = se(!1), y = N(null), { resolved: x, canResetWidths: w } = t, S = x.hiddenCount, C = je(
    () => Iu(t),
    [t.resolved, t.presets, t.activePresetId]
  ), M = C.presets, D = C.activeId, E = S > 0 ? /* @__PURE__ */ p(
    "span",
    {
      "data-glide-hidden-count": !0,
      className: "ml-1 inline-flex min-w-4 items-center justify-center rounded-full bg-[var(--ui-item-active-bg)] px-1 text-[10px] font-semibold tabular-nums text-[color:var(--ui-text-strong)]",
      children: S
    }
  ) : null, k = S > 0 ? `${l} — ${S} hidden` : l, T = ee(() => {
    m(!1), b(!0);
  }, []), A = ee(() => {
    var q;
    const V = (q = y.current) == null ? void 0 : q.querySelector('button, [role="button"]');
    V == null || V.focus(), T();
  }, [T]), L = n ? /* @__PURE__ */ R(
    Wt,
    {
      theme: f,
      variant: "subtle",
      title: k,
      "aria-label": k,
      icon: /* @__PURE__ */ p(yo, { className: "w-3.5 h-3.5 shrink-0" }),
      collapse: S === 0,
      revealOnHover: S === 0,
      ...s ? { "data-presence-anchor": s } : {},
      children: [
        "View",
        E,
        /* @__PURE__ */ p(In, { className: "w-3 h-3 shrink-0 text-[color:var(--ui-text-faint)]" })
      ]
    }
  ) : /* @__PURE__ */ R(
    Wt,
    {
      theme: f,
      variant: "subtle",
      size: "minimal",
      title: k,
      "aria-label": k,
      icon: /* @__PURE__ */ p(yo, { className: "w-3.5 h-3.5 shrink-0" }),
      ...s ? { "data-presence-anchor": s } : {},
      children: [
        "View",
        E,
        /* @__PURE__ */ p(In, { className: "w-3 h-3 shrink-0 text-[color:var(--ui-text-faint)]" })
      ]
    }
  );
  return /* @__PURE__ */ R("span", { ref: y, className: `inline-flex ${a}`, "data-glide-view-menu": r ? "compact" : void 0, "data-testid": c, children: [
    /* @__PURE__ */ R(
      Wi,
      {
        open: h,
        onOpenChange: m,
        width: "w-64",
        theme: d,
        align: o,
        trigger: L,
        children: [
          /* @__PURE__ */ p(
            _r,
            {
              onClick: A,
              icon: /* @__PURE__ */ p(El, { className: "w-3.5 h-3.5 shrink-0" }),
              trailing: S > 0 ? /* @__PURE__ */ R("span", { "data-glide-hidden-count": !0, className: "text-[10px] tabular-nums text-[color:var(--ui-text-faint)]", children: [
                S,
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
              disabled: S === 0 && x.layout.mode === "all",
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
          /* @__PURE__ */ p(lc, { id: "glide-column-views", label: "Column views", width: "w-64", children: M.map((V) => {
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
          e ? /* @__PURE__ */ R(At, { children: [
            /* @__PURE__ */ p(bl, {}),
            e
          ] }) : null
        ]
      }
    ),
    /* @__PURE__ */ p(
      $y,
      {
        open: g,
        onClose: () => b(!1),
        model: t,
        theme: f
      }
    )
  ] });
}
const tx = ({
  expanded: t,
  controlsId: e,
  label: n,
  onToggle: r,
  testId: i,
  id: o,
  buttonRef: s,
  className: a = ""
}) => {
  const { box: l, icon: c } = li();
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
      children: t ? /* @__PURE__ */ p(In, { width: c, height: c, "aria-hidden": "true" }) : /* @__PURE__ */ p(Ci, { width: c, height: c, "aria-hidden": "true" })
    }
  );
}, Dy = 0.88;
function xl(t) {
  const e = t.replace("#", ""), n = e.length === 3 ? e.split("").map((r) => r + r).join("") : e;
  return /^[0-9a-f]{6}$/i.test(n) ? [parseInt(n.slice(0, 2), 16), parseInt(n.slice(2, 4), 16), parseInt(n.slice(4, 6), 16)] : null;
}
function Ly(t, e, n) {
  const r = xl(t), i = xl(e);
  if (!r || !i) return e;
  const o = (s) => Math.round(r[s] * n + i[s] * (1 - n));
  return `#${[0, 1, 2].map((s) => o(s).toString(16).padStart(2, "0")).join("")}`;
}
function nx(t) {
  const e = typeof (t == null ? void 0 : t.background) == "string" ? t.background.trim() : "", n = typeof (t == null ? void 0 : t.color) == "string" ? t.color.trim() : "", r = e || "#ffffff", i = n || "#000000";
  return {
    bgCell: r,
    bgCellMedium: Ly(r, i, Dy),
    textDark: i
  };
}
function Li(t) {
  return `${t.rowKey}\0${t.colKey}`;
}
function Rs(t) {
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
function Kr(t) {
  const e = /* @__PURE__ */ new Map();
  for (const n of t) {
    const r = Li(n);
    e.has(r) && e.delete(r), e.set(r, n);
  }
  return [...e.values()];
}
function $u(t, e) {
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
function Py(t) {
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
function Du(t, e, n, r, i = (o) => e.readValue(o.rowKey, o.colKey)) {
  const o = new Set(e.rowKeys), s = new Map(e.columns.map((f) => [f.key, f])), a = { kind: r, revision: e.revision, drafts: [], batchError: null, diagnostics: [] }, l = Kr(t);
  for (const f of l) {
    const h = Li(f), m = i(f), g = s.get(f.colKey), b = {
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
        target: { ...b, status: "invalid", code: "missing-target", message: w }
      }), a.diagnostics.push({ rowKey: f.rowKey, colKey: f.colKey, code: "missing-target", message: w, rawValue: f.rawValue });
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
        w = n.canEdit(f, e);
      } catch {
        w = !1;
      }
      if (!(typeof w == "boolean" ? w : w.allowed)) {
        const C = typeof w == "boolean" ? "protected" : w.code ?? "protected", M = typeof w == "boolean" ? "This cell is protected." : w.message ?? "This cell is protected.";
        a.drafts.push({ target: { ...b, status: "protected", code: C, message: M } });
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
    }, x = n.parse ? n.parse(f.rawValue, y) : { ok: !0, value: f.rawValue };
    if (!x.ok) {
      const w = x.code ?? "invalid-value";
      a.drafts.push({
        target: { ...b, status: "invalid", code: w, message: x.error }
      }), a.diagnostics.push({ rowKey: f.rowKey, colKey: f.colKey, code: w, message: x.error, rawValue: f.rawValue });
      continue;
    }
    a.drafts.push({
      target: { ...b, status: "valid", value: x.value },
      parsedEntry: { ...y, value: x.value }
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
        const b = g.rowKey ?? null, y = g.colKey ?? null, x = b !== null && y !== null ? a.drafts.find((w) => w.parsedEntry && w.target.rowKey === b && w.target.colKey === y) : void 0;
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
  const u = Py(a), d = a.drafts.flatMap((f) => f.parsedEntry ? [f.parsedEntry] : []);
  return n.preview && d.length > 0 && u.batchError === null && (u.preview = n.preview(u, d)), u;
}
function zy(t, e, n = {}) {
  const r = Rs(e), i = $u(t, r);
  return Du(i, r, n, t.kind, (o) => r.readValue(o.rowKey, o.colKey));
}
function Lu(t) {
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
function rx(t, e, n) {
  var i;
  const r = zy(t, e, n);
  return r.ok ? (n.commit(Lu(r)), { plan: r, committed: !0 }) : {
    plan: r,
    committed: !1,
    error: r.batchError ?? ((i = r.diagnostics[0]) == null ? void 0 : i.message) ?? (r.targets.length === 0 ? "Nothing to change." : void 0)
  };
}
function us(t, e) {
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
function Oy(t, e) {
  if (t.length !== e.length) return !1;
  for (let n = 0; n < t.length; n++) if (t[n] !== e[n]) return !1;
  return !0;
}
function ix(t, e) {
  let n = Rs(t);
  const r = /* @__PURE__ */ new Map(), i = /* @__PURE__ */ new Set();
  let o = null, s = [], a = !1, l;
  const c = () => r.size === 0 ? us(n.revision, o ?? "edit") : Du(
    [...r.values()],
    n,
    e,
    o ?? "edit",
    (b) => n.readValue(b.rowKey, b.colKey)
  ), u = (b) => {
    const y = [];
    for (const x of b.targets)
      x.status !== "protected" && y.push(x.key);
    return y;
  }, d = (b) => {
    var x;
    const y = u(b);
    return Oy(y, s) ? s : (s = y, (x = e.onDirtyChange) == null || x.call(e, [...y]), y);
  }, f = () => {
    for (const b of [...i]) b();
  }, h = (b) => {
    l = { ...l, ...b };
  }, m = (b = l.status, y = l.conflict) => {
    const x = c(), w = d(x);
    return h({ plan: x, status: b, conflict: y, revision: n.revision, dirtyKeys: [...w] }), f(), x;
  };
  l = {
    status: "editing",
    revision: n.revision,
    plan: us(n.revision, "edit"),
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
      const y = $u(b, n);
      for (const x of y) {
        const w = Li(x);
        r.has(w) && r.delete(w), r.set(w, x);
      }
      return o = o === null || o === b.kind ? b.kind : "mixed", m();
    },
    remove(b) {
      return l.status === "committed" || l.status === "cancelled" || !r.delete(Li(b)) ? !1 : (m(), !0);
    },
    refresh(b) {
      return l.status === "committed" || l.status === "cancelled" ? l.plan : (n = Rs(b), m("editing", null));
    },
    confirm(b) {
      var V, q;
      if (a)
        return { ok: !1, reason: "busy", plan: l.plan };
      if (l.status === "committed")
        return { ok: !1, reason: "duplicate", plan: l.plan };
      if (l.status === "cancelled")
        return { ok: !1, reason: "cancelled", plan: l.plan };
      const y = l.plan;
      if (y.invalidTargets.length > 0 || y.batchError !== null) return g("invalid");
      if (y.validTargets.length === 0) return g("empty");
      const x = y.validTargets.map((J) => ({ rowKey: J.rowKey, colKey: J.colKey })), w = (J, G, Q = x, K) => ({
        kind: J,
        message: G,
        targets: Q,
        expectedRevision: n.revision,
        ...K !== void 0 ? { actualRevision: K } : {}
      });
      let S, C = !1;
      try {
        S = b ?? ((V = e.getSnapshot) == null ? void 0 : V.call(e));
      } catch {
        C = !0;
      }
      if (!S) {
        const J = w(
          "unavailable",
          C ? "The current cell state could not be read. Refresh before saving." : "Fresh cell state is required before saving. Refresh and try again."
        ), G = l.status === "stale" && l.conflict ? l.conflict : J;
        return l = { ...l, status: "stale", conflict: G }, f(), { ok: !1, reason: "conflict", conflict: G, plan: y };
      }
      const M = new Set(S.rowKeys), D = new Map(S.columns.map((J) => [J.key, J]));
      if (S.locked) {
        const J = w("locked", "This version is locked.", x, S.revision);
        return l = { ...l, status: "stale", conflict: J }, f(), { ok: !1, reason: "conflict", conflict: J, plan: y };
      }
      const E = [], k = [], T = [];
      for (const J of y.validTargets) {
        const G = { rowKey: J.rowKey, colKey: J.colKey }, Q = D.get(J.colKey);
        if (!M.has(J.rowKey) || !Q) {
          E.push(G);
          continue;
        }
        if (Q.editable === !1) {
          k.push(G);
          continue;
        }
        if (e.canEdit) {
          let re;
          try {
            re = e.canEdit(G, S);
          } catch {
            re = !1;
          }
          if (!(typeof re == "boolean" ? re : re.allowed)) {
            k.push(G);
            continue;
          }
        }
        const K = S.readValue(J.rowKey, J.colKey);
        Object.is(K, J.baseline) || T.push(G);
      }
      let A = null;
      if (E.length > 0 ? A = w("missing-target", "Some target cells were moved or removed. Review the refreshed draft.", E, S.revision) : k.length > 0 ? A = w("permission", "Some target cells are no longer editable.", k, S.revision) : T.length > 0 ? A = w("baseline", "The underlying values changed since this edit began.", T, S.revision) : S.revision !== n.revision && (A = w("revision", "The grid changed since this edit began. Review the refreshed draft.", x, S.revision)), A)
        return l = { ...l, status: "stale", conflict: A }, f(), { ok: !1, reason: "conflict", conflict: A, plan: y };
      const L = Lu(y);
      a = !0;
      try {
        e.commit(L);
      } catch (J) {
        a = !1;
        const G = J instanceof Error ? J.message : String(J);
        return l = { ...l, error: G }, f(), { ok: !1, reason: "commit-failed", error: G, plan: y };
      }
      return a = !1, s = [], (q = e.onDirtyChange) == null || q.call(e, []), l = {
        ...l,
        status: "committed",
        conflict: null,
        error: null,
        dirtyKeys: []
      }, f(), { ok: !0, batch: L, plan: y };
    },
    cancel() {
      var y;
      if (l.status === "committed" || l.status === "cancelled") return;
      r.clear(), o = null;
      const b = s.length > 0;
      s = [], b && ((y = e.onDirtyChange) == null || y.call(e, [])), l = {
        status: "cancelled",
        revision: n.revision,
        plan: us(n.revision, "edit"),
        dirtyKeys: [],
        conflict: null,
        error: null
      }, f();
    }
  };
}
const Fy = [
  "draft",
  "detail",
  "structural",
  "action",
  "inert"
];
function By(t) {
  return !!t && typeof t == "object" && typeof t.has == "function";
}
function po(t, e) {
  const n = [];
  if (!By(t)) {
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
function Ky(t, e, n) {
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
function* Pu(t, e) {
  const n = e.rowKeys.length, r = e.columns.length, i = Ky(t, n, r);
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
function Hy(t, e) {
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
function zu(t, e) {
  const { bounds: n, revision: r, readCell: i, reducers: o } = t, s = n.hiddenRows instanceof Set ? n.hiddenRows : new Set(n.hiddenRows ?? []), a = new Set(e.excludedRoles ?? Fy), l = o.map((b) => b.init()), c = new Array(o.length).fill(0), u = new Array(o.length).fill(0);
  let d = 0, f = 0, h = 0, m = 0, g = null;
  return {
    addCell(b) {
      d++;
      const y = n.columns[b.colIndex];
      if (s.has(b.rowIndex) || !n.includeHiddenColumns && (y == null ? void 0 : y.hidden) === !0 || b.mergedCovered)
        return f++, { ok: !0 };
      const w = {
        rowKey: n.rowKeys[b.rowIndex],
        colKey: y.key,
        rowIndex: b.rowIndex,
        colIndex: b.colIndex
      };
      let S;
      try {
        S = i(w);
      } catch (M) {
        return g = M instanceof Error ? M.message : String(M), { ok: !1, error: g };
      }
      const C = Hy(S, w);
      if (!C || C.role !== void 0 && a.has(C.role))
        return f++, { ok: !0 };
      h++, C.error !== void 0 && m++;
      for (let M = 0; M < o.length; M++) {
        const D = o[M];
        let E = !1;
        try {
          E = D.accepts(C);
        } catch {
          E = !1;
        }
        if (!E) {
          u[M]++;
          continue;
        }
        c[M]++;
        try {
          l[M] = D.add(l[M], C);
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
      const b = o.map((y, x) => {
        const w = y.id;
        try {
          const S = y.finish(l[x]), C = c[x], M = S.status ?? (S.value === null ? C === 0 ? "empty" : "error" : "ok");
          return {
            id: w,
            value: S.value,
            ...S.unit !== void 0 ? { unit: S.unit } : {},
            contributing: C,
            skipped: u[x],
            status: M,
            ...S.error !== void 0 ? { error: S.error } : {}
          };
        } catch (S) {
          return {
            id: w,
            value: null,
            contributing: c[x],
            skipped: u[x],
            status: "error",
            error: S instanceof Error ? S.message : String(S)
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
        stats: b
      };
    }
  };
}
function _y(t, e = {}) {
  var a, l;
  const { selection: n, bounds: r } = t, i = Math.max(1, Math.trunc(e.checkEvery ?? 512)), o = zu(t, e);
  let s = 0;
  for (const c of Pu(n, r)) {
    if (s++, s % i === 0 && ((a = e.shouldCancel) != null && a.call(e))) return o.cancelled();
    if (!o.addCell(c).ok) return o.result();
    if (s % i === 0 && ((l = e.shouldCancel) != null && l.call(e))) return o.cancelled();
  }
  return o.result();
}
function Yi(t, e) {
  return t.error !== void 0 || t.blank === !0 || typeof t.value != "number" || !Number.isFinite(t.value) || e.kind !== void 0 && t.kind !== e.kind || e.unit !== void 0 && t.unit !== e.unit ? !1 : e.accepts ? e.accepts(t) : !0;
}
function Ou() {
  return { sum: 0, count: 0, unitKey: null, mixed: !1 };
}
function Fu(t, e) {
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
function jy(t = {}) {
  const e = t.accepts ?? ((n) => n.error === void 0 && n.blank !== !0 && n.value !== null && n.value !== void 0);
  return {
    id: t.id ?? "count",
    accepts: e,
    init: () => 0,
    add: (n) => n + 1,
    finish: (n) => ({ value: n, status: n === 0 ? "empty" : "ok" })
  };
}
function Wy(t = {}) {
  return {
    id: t.id ?? "sum",
    accepts: (e) => Yi(e, t),
    init: Ou,
    add: Fu,
    finish: (e) => e.mixed ? { value: null, status: "mixed" } : e.count === 0 ? { value: null, status: "empty" } : { value: e.sum, ...e.unit !== void 0 ? { unit: e.unit } : {} }
  };
}
function qy(t = {}) {
  return {
    id: t.id ?? "mean",
    accepts: (e) => Yi(e, t),
    init: Ou,
    add: Fu,
    finish: (e) => e.mixed ? { value: null, status: "mixed" } : e.count === 0 ? { value: null, status: "empty" } : {
      value: e.sum / e.count,
      ...e.unit !== void 0 ? { unit: e.unit } : {}
    }
  };
}
function Bu(t, e) {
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
function Vy(t = {}) {
  return Bu("min", t);
}
function Yy(t = {}) {
  return Bu("max", t);
}
function Uy(t = {}) {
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
function ox(t = {}) {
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
function wl(t) {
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
function sx(t = {}) {
  const e = Math.max(1, Math.trunc(t.maxDistinct ?? 5e4)), n = t.accepts ?? ((i) => i.error === void 0 && i.blank !== !0 && i.value !== null && i.value !== void 0), r = t.keyOf ?? ((i) => wl(i.value));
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
      const a = typeof s == "string" ? s : wl(s);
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
function ax(t = {}) {
  const e = [], n = (r, i) => r ?? i;
  return n(t.count, !0) && e.push(jy()), n(t.sum, !0) && e.push(Wy()), n(t.mean, !0) && e.push(qy()), n(t.min, !0) && e.push(Vy()), n(t.max, !0) && e.push(Yy()), n(t.range, !0) && e.push(Uy()), e;
}
function Gy(t, e = {}) {
  const n = Math.max(1, Math.trunc(e.chunkSize ?? 2e3)), r = e.schedule ?? ((l) => setTimeout(l, 0));
  let i = !1;
  const o = () => {
    var l;
    return i || (((l = e.isCancelled) == null ? void 0 : l.call(e)) ?? !1);
  }, s = zu(t, e);
  return {
    promise: new Promise((l) => {
      if (o()) {
        l(s.cancelled());
        return;
      }
      const c = Pu(t.selection, t.bounds), u = () => {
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
function kl(t) {
  return t.status === "cancelled" ? { status: "idle", result: null } : {
    status: t.status === "error" ? "error" : t.status === "empty" ? "empty" : "ready",
    result: t,
    ...t.error !== void 0 ? { error: t.error } : {}
  };
}
function lx(t, e = {}) {
  const n = e.enabled ?? !0, r = e.chunked ?? !0, i = e.chunkSize, [o, s] = se({ status: "idle", result: null });
  return ce(() => {
    if (!n || !t) {
      s({ status: "idle", result: null });
      return;
    }
    let a = !0;
    if (s({ status: "pending", result: null }), !r) {
      const c = _y(t);
      return s(kl(c)), () => {
        a = !1;
      };
    }
    const l = Gy(t, {
      ...i !== void 0 ? { chunkSize: i } : {},
      isCancelled: () => !a,
      onDone: (c) => {
        a && s(kl(c));
      }
    });
    return () => {
      a = !1, l.cancel();
    };
  }, [t, n, r, i]), o;
}
function Jy(t) {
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
function cx({
  state: t,
  format: e = Jy,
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
  const { icon: d, box: f } = li(), [h, m] = se(null), g = N(null);
  if (ce(() => () => {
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
        className: `${go} ${c}`,
        children: /* @__PURE__ */ p("span", { className: "text-[color:var(--ui-text-faint)]", children: i })
      }
    );
  if (t.status === "error" || !t.result) {
    const C = t.error ?? ((S = t.result) == null ? void 0 : S.error) ?? o;
    return /* @__PURE__ */ p(
      "div",
      {
        ...b,
        role: "status",
        "aria-label": n,
        "data-stats-status": "error",
        className: `${go} ${c}`,
        children: /* @__PURE__ */ p("span", { className: "text-red-600 dark:text-red-400", role: "alert", children: C })
      }
    );
  }
  const y = t.result, x = t.status === "empty" ? [] : y.stats.filter((C) => C.status !== "empty" && C.contributing > 0).map((C) => {
    const M = e(C, y);
    return { stat: C, view: typeof M == "string" ? { text: M } : M };
  }).filter((C) => C.view.text.trim().length > 0);
  if (x.length === 0)
    return /* @__PURE__ */ p(
      "div",
      {
        ...b,
        role: "status",
        "aria-label": n,
        "data-stats-status": "empty",
        className: `${go} ${c}`,
        children: /* @__PURE__ */ p("span", { className: "text-[color:var(--ui-text-faint)]", children: r })
      }
    );
  const w = (C, M) => {
    var E;
    const D = M.copyText ?? M.text;
    try {
      a ? a(D, C) : (E = navigator.clipboard) == null || E.writeText(D).catch(() => {
      });
    } catch {
    }
    m(C.id), g.current && clearTimeout(g.current), g.current = setTimeout(() => {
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
      className: `${go} flex-wrap ${c}`,
      children: x.map(({ stat: C, view: M }) => {
        const D = !l && M.copyable !== !1 && (M.copyText ?? M.text).length > 0, E = h === C.id;
        return /* @__PURE__ */ R(
          "span",
          {
            "data-stat-id": C.id,
            "data-stat-status": C.status,
            className: "inline-flex items-center gap-1.5",
            children: [
              /* @__PURE__ */ p(
                "span",
                {
                  "aria-label": M.ariaLabel,
                  className: C.status === "error" ? "tabular-nums text-red-600 dark:text-red-400" : C.status === "mixed" ? "tabular-nums text-amber-700 dark:text-amber-400" : "tabular-nums text-[color:var(--ui-text)]",
                  children: M.text
                }
              ),
              D && /* @__PURE__ */ p(
                "button",
                {
                  type: "button",
                  "aria-label": E ? "Copied" : s ? s(C) : `Copy ${C.id}`,
                  title: E ? "Copied" : "Copy value",
                  "data-copy-stat": C.id,
                  onMouseDown: (k) => k.preventDefault(),
                  onClick: () => w(C, M),
                  className: "inline-flex items-center justify-center rounded text-[color:var(--ui-text-faint)] hover:text-[color:var(--ui-text)] hover:bg-black/5 dark:hover:bg-white/10",
                  style: { width: f, height: f },
                  children: E ? /* @__PURE__ */ p(fr, { size: d, strokeWidth: 2, "aria-hidden": !0 }) : /* @__PURE__ */ p(Tl, { size: d, strokeWidth: 2, "aria-hidden": !0 })
                }
              )
            ]
          },
          C.id
        );
      })
    }
  );
}
function Xy(t) {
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
function ux(t) {
  const e = t.origin ?? (t.relative ? "relative" : t.overridden ? "explicit" : t.inherited ? "inherited" : "computed"), n = e === "explicit" || e === "relative", r = t.canReset ?? (t.overridden !== void 0 || t.relative !== void 0 ? t.overridden === !0 || t.relative === !0 : n);
  return Xy({
    value: t.value,
    origin: e,
    ...t.rawOverride !== void 0 ? { rawOverride: t.rawOverride } : {},
    ...t.explanation !== void 0 ? { explanation: t.explanation } : {},
    canReset: r,
    ...t.resetLabel !== void 0 ? { resetLabel: t.resetLabel } : {},
    ...t.sourceKey !== void 0 ? { sourceKey: t.sourceKey } : {}
  });
}
const Ku = {
  computed: "Computed",
  inherited: "Inherited",
  default: "Default",
  explicit: "Explicit value",
  relative: "Relative override"
};
function dx(t) {
  return Ku[t];
}
function Qy(t) {
  var a, l;
  const e = t.origin === "computed" || t.origin === "inherited" || t.origin === "default", n = t.origin === "relative", r = Ku[t.origin], i = (a = t.explanation) == null ? void 0 : a.trim(), o = (l = t.rawOverride) == null ? void 0 : l.trim();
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
function Zy(t) {
  return t.canReset === !0;
}
function ev(t) {
  var e;
  return ((e = t.resetLabel) == null ? void 0 : e.trim()) || "Reset to calculated";
}
function tv(t) {
  return t == null ? "" : String(t);
}
function fx({
  ghost: t,
  format: e = tv,
  onReset: n,
  resetLabel: r,
  expressionIndicator: i = "±",
  ariaLabel: o,
  testId: s,
  className: a = ""
}) {
  const { icon: l, box: c } = li(), u = Qy(t), d = e(t.value), f = u.tone === "muted" ? "text-[color:var(--ui-text-muted)]" : "text-[color:var(--ui-text)]", h = !!n && Zy(t), m = r || ev(t), g = /* @__PURE__ */ R(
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
  return /* @__PURE__ */ R(
    "span",
    {
      "data-ghost-root": !0,
      "data-ghost-origin": t.origin,
      "data-ghost-muted": u.tone === "muted" ? "true" : void 0,
      ...s ? { "data-testid": s } : {},
      className: `inline-flex items-center gap-1 ${a}`,
      children: [
        u.sourceText ? /* @__PURE__ */ p(vr, { content: u.sourceText, children: g }) : g,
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
function Sl(t, e, n) {
  return t < An || t > Rn ? St("out-of-range", `Date must be between ${An} and ${Rn}.`) : e < 0 || e > 11 || n < 1 || n > Er(t, e) ? St("invalid", "Enter a valid date.") : { status: "valid", value: Kn(t, e, n) };
}
function nv(t, e = {}) {
  const n = String(t ?? "").trim();
  if (!n) return { status: "empty" };
  const r = /^(\d{4})-(\d{2})-(\d{2})$/.exec(n);
  if (r) {
    const u = Number(r[1]), d = Number(r[2]) - 1, f = Number(r[3]);
    return d < 0 || d > 11 || f < 1 || f > Er(u, d) ? St("invalid", "Enter a valid date.") : Sl(u, d, f);
  }
  const i = /^(\d{1,2})[/.](\d{1,2})[/.](\d{4})$/.exec(n);
  if (!i) return St("invalid", "Enter a date as YYYY-MM-DD.");
  if (!e.order)
    return St("ambiguous-date", "Enter dates as YYYY-MM-DD or configure a local date order.");
  const o = Number(i[1]), s = Number(i[2]), a = Number(i[3]), l = e.order === "dmy" ? o : s, c = e.order === "dmy" ? s - 1 : o - 1;
  return c < 0 || c > 11 || l < 1 || l > Er(a, c) ? St("invalid", "Enter a valid date.") : Sl(a, c, l);
}
function hx(t, e = "iso") {
  const n = kr(t);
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
function rv(t) {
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
function Hu(t, e) {
  const n = kr(t);
  if (!n) return St("invalid", "Enter a valid ISO date.");
  if (n.year < An || n.year > Rn)
    return St("out-of-range", `Date must be between ${An} and ${Rn}.`);
  let r = n;
  if (e.months !== 0) {
    const i = ys(r, e.months);
    if (!i) return St("out-of-range", `Date must be between ${An} and ${Rn}.`);
    r = i;
  }
  if (e.days !== 0) {
    const i = yr(r, e.days);
    if (!i) return St("out-of-range", `Date must be between ${An} and ${Rn}.`);
    r = i;
  }
  return { status: "valid", value: Kn(r.year, r.month, r.day) };
}
const iv = /^([01]\d|2[0-3]):([0-5]\d)$/;
function ov(t) {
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
function _u(t) {
  const e = iv.exec(String(t ?? "").trim());
  return e ? Number(e[1]) * 60 + Number(e[2]) : null;
}
function sv(t, e = "24h") {
  const n = _u(t);
  if (n === null) return String(t ?? "");
  const r = Math.floor(n / 60), i = n % 60;
  return e === "12h" ? `${r % 12 || 12}:${String(i).padStart(2, "0")} ${r < 12 ? "AM" : "PM"}` : `${String(r).padStart(2, "0")}:${String(i).padStart(2, "0")}`;
}
function av(t, e) {
  const n = _u(t);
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
function lv(t, e = {}) {
  if (!Number.isFinite(t)) return "";
  const n = t < 0, r = Math.round(Math.abs(t)), i = Math.floor(r / 60), o = r % 60, s = n ? "-" : "", a = e.style ?? "h-m";
  return a === "elapsed" ? `${s}${i}:${String(o).padStart(2, "0")}` : a === "compact" ? i > 0 && o > 0 ? `${s}${i}h${o}m` : i > 0 ? `${s}${i}h` : `${s}${o}m` : i > 0 && o > 0 ? `${s}${i}h ${o}m` : i > 0 ? `${s}${i}h` : `${s}${o}m`;
}
function cv(t) {
  return t === "×" ? "*" : t === "÷" ? "/" : t === "+" || t === "-" || t === "*" || t === "/" ? t : null;
}
function uv(t) {
  const e = String(t ?? "").trimStart();
  if (!e) return { status: "empty" };
  const n = cv(e[0]);
  if (!n)
    return {
      status: "invalid",
      code: "unsupported-operator",
      message: "Start a typed adjustment with +, -, × or ÷."
    };
  const r = e.slice(1).trim();
  return r ? { status: "ready", operator: n, operand: r } : { status: "incomplete", operator: n };
}
function dv(t) {
  return t === "*" ? "×" : t === "/" ? "÷" : t;
}
function fv(t) {
  const e = String(t ?? "").trim();
  if (!/^(?:\d+(?:\.\d+)?|\.\d+)$/.test(e))
    return { ok: !1, code: "invalid-scalar", message: "Enter a number to multiply or divide by." };
  const n = Number(e);
  return Number.isFinite(n) ? { ok: !0, value: n } : { ok: !1, code: "invalid-scalar", message: "Enter a finite number." };
}
function hv(t, e, n, r) {
  if (e === "*" || e === "/")
    return { ok: !1, code: "unsupported-operator", message: "Dates accept only + or - calendar offsets." };
  const i = rv(n);
  if (i.status === "empty") return { ok: !1, code: "unsupported-operand", message: "Enter a calendar offset like 1d, 2w or 1mo." };
  if (i.status === "invalid")
    return i.code === "date-time-unit" ? { ok: !1, code: "date-time-unit", message: i.message } : { ok: !1, code: "unsupported-operand", message: i.message };
  const o = i.value, s = e === "-" ? { months: -o.months, days: -o.days } : o, l = (r ?? Hu)(t, s);
  return l.status === "valid" ? { ok: !0, value: l.value } : l.status === "invalid" ? { ok: !1, code: l.code, message: l.message } : { ok: !1, code: "unsupported-operand", message: "Enter a calendar offset." };
}
function pv(t, e, n) {
  if (e === "*" || e === "/")
    return { ok: !1, code: "unsupported-operator", message: "Clocks cannot be multiplied or divided." };
  if (/\d\s*(?:mo|[dwy])/.test(n.trim().toLowerCase()))
    return { ok: !1, code: "unsupported-operand", message: "Clocks accept elapsed durations like 30m or 2h 5m." };
  const r = ha(n);
  if (r.status === "empty") return { ok: !1, code: "unsupported-operand", message: "Enter an elapsed duration like 30m or 2h 5m." };
  if (r.status === "invalid") return { ok: !1, code: r.code, message: r.message };
  const i = e === "-" ? -r.value : r.value, o = av(t, i);
  return o ? { ok: !0, value: o.time, dayCarry: o.dayCarry } : { ok: !1, code: "invalid-clock", message: "Base clock is not a valid time." };
}
function mv(t, e, n, r) {
  if (e === "+" || e === "-") {
    if (/\d\s*(?:mo|[dwy])/.test(n.trim().toLowerCase()))
      return { ok: !1, code: "unsupported-operand", message: "Durations accept elapsed durations (h/m), not calendar offsets." };
    const l = ha(n);
    if (l.status === "empty") return { ok: !1, code: "unsupported-operand", message: "Enter an elapsed duration like 30m or 2h 5m." };
    if (l.status === "invalid") return { ok: !1, code: l.code, message: l.message };
    const c = e === "+" ? t + l.value : t - l.value;
    return c < 0 ? { ok: !1, code: "negative-duration", message: "Duration cannot be negative." } : { ok: !0, value: c === 0 ? 0 : c };
  }
  const i = fv(n);
  if (!i.ok) return i;
  if (e === "/" && i.value === 0)
    return { ok: !1, code: "zero-divisor", message: "Cannot divide by zero." };
  const o = e === "*" ? t * i.value : t / i.value;
  if (!Number.isFinite(o)) return { ok: !1, code: "invalid-scalar", message: "Result is not a finite duration." };
  const a = (r.round ?? Math.round)(o);
  return Number.isFinite(a) ? a < 0 ? { ok: !1, code: "negative-duration", message: "Duration cannot be negative." } : { ok: !0, value: a === 0 ? 0 : a } : { ok: !1, code: "invalid-scalar", message: "Result is not a finite duration." };
}
function gv(t, e, n) {
  const r = uv(n);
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
  const a = t.format(e), l = t.format(s.value), c = dv(i);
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
function px(t = {}) {
  const e = t.shift ?? Hu;
  return {
    kind: "date",
    supportedOperators: fa.date,
    parse: t.parse ?? ((n) => nv(n, { ...t.order ? { order: t.order } : {} })),
    format: t.format ?? ((n) => n),
    adjust: t.adjust ?? ((n, r, i) => hv(n, r, i, e)),
    ...t.anchor ? { anchor: t.anchor } : {}
  };
}
function mx(t = {}) {
  const e = t.style ?? "24h";
  return {
    kind: "clock",
    supportedOperators: fa.clock,
    parse: t.parse ?? ov,
    format: t.format ?? ((n) => sv(n, e)),
    adjust: t.adjust ?? pv,
    ...t.anchor ? { anchor: t.anchor } : {}
  };
}
function gx(t = {}) {
  const e = t.style ?? "h-m", n = { ...t.round ? { round: t.round } : {} };
  return {
    kind: "duration",
    supportedOperators: fa.duration,
    parse: t.parse ?? ha,
    format: t.format ?? ((r) => lv(r, { style: e })),
    adjust: t.adjust ?? ((r, i, o) => mv(r, i, o, n)),
    ...t.anchor ? { anchor: t.anchor } : {}
  };
}
function yx(t, e, n, r = {}) {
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
function vx(t, e) {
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
function ju(t, e) {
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
    const m = gv(h.adapter, h.value, n);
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
function bx(t, e, n) {
  const r = e.map((i) => ({
    key: i.key,
    value: i.value,
    adapter: t
  }));
  return ju(r, n);
}
function xx(t, e) {
  return ju(t, e);
}
function wr(t) {
  return String(t ?? "").trim().replace(/^=/, "").trim();
}
function wx(t) {
  const e = String(t ?? "");
  return {
    triggered: e.trim().startsWith("="),
    expression: wr(e),
    raw: e
  };
}
function Xr(t, e) {
  return Number.isFinite(t) ? Math.max(0, Math.min(Math.trunc(t), e)) : e;
}
function Wu(t, e) {
  const n = String(t ?? ""), r = Xr(e, n.length), i = n.slice(0, r), o = /[A-Za-z_][A-Za-z0-9_]*$/.exec(i), s = o ? o[0] : "";
  return { start: i.length - s.length, end: r, text: s };
}
function yv(t, e, n, r) {
  const i = String(t ?? ""), o = Xr(e, i.length);
  let s, a;
  return r ? (s = Xr(r.start, i.length), a = Math.max(s, Xr(r.end, i.length))) : (s = Wu(i, o).start, a = o), { next: i.slice(0, s) + n + i.slice(a), caret: s + n.length };
}
function vv(t, e, n = {}) {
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
function qu(t, e) {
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
function bv(t, e = {}) {
  if (t.disabled) return "none";
  const n = t.action ?? "insert";
  return n === "none" ? "none" : e.showInsert !== !1 ? n === "copy" ? "none" : n === "reference-line" ? e.canReferenceLine ? "reference-line" : "none" : "insert" : "copy";
}
function Is(t, e = {}) {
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
function kx(t, e = {}) {
  return (n) => {
    if (e.enabled && !e.enabled(n)) return null;
    const r = (e.query ? e.query(n) : n.fragment.text).trim();
    if (!r && !e.openOnEmpty) return null;
    const i = r ? qu(t, r) : [...t];
    if (i.length === 0) return null;
    const o = Is(i, {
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
function xv(t) {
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
function bi(t, e) {
  const n = Math.max(0, Math.min(Math.trunc(t.start) || 0, e)), r = Math.max(n, Math.min(Math.trunc(t.end) || 0, e));
  return { start: n, end: r };
}
function wv({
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
  const [c, u] = se(t), [d, f] = se(t.length), h = N(null), m = N(c);
  m.current = c;
  const g = N(d);
  g.current = d;
  const b = N({ start: t.length, end: t.length }), y = N("none"), x = N(t.length), w = N(null), S = ee((T, A) => {
    b.current = T, g.current = T.start, f(T.start), o == null || o({ start: T.start, end: T.end, draft: A });
  }, [o]), C = () => {
    const T = h.current;
    if (!T) return;
    const A = Oo(T);
    y.current = pa(T.selectionDirection), b.current = A, g.current = A.start, f(A.start), o == null || o({ ...A, draft: m.current });
  }, M = ee((T, A, L = "none") => {
    const V = m.current.length, q = bi({ start: T, end: A ?? T }, V);
    x.current = q.end;
    const J = () => {
      const G = h.current;
      if (!G) return;
      const Q = bi(q, G.value.length);
      G.focus(), L === "none" ? G.setSelectionRange(Q.start, Q.end) : G.setSelectionRange(Q.start, Q.end, L), y.current = L, S(Q, m.current);
    };
    J(), requestAnimationFrame(J);
  }, [S]), D = ee((T, A, L = "none") => {
    if (n) return m.current;
    const V = h.current, q = V ? Oo(V) : { start: g.current, end: g.current }, G = bi(A ?? q, T.length);
    return m.current = T, b.current = G, y.current = L, g.current = G.start, x.current = G.end, u(T), f(G.start), a(), w.current = null, i == null || i(T), o == null || o({ start: G.start, end: G.end, draft: T }), requestAnimationFrame(() => {
      const Q = h.current;
      if (!Q) return;
      Q.focus();
      const K = bi(G, Q.value.length);
      L === "none" ? Q.setSelectionRange(K.start, K.end) : Q.setSelectionRange(K.start, K.end, L), S(K, m.current);
    }), T;
  }, [a, S, i, o, n]), E = ee(() => {
    const T = l ? String(e ?? "").trim() : wr(e);
    m.current = T, g.current = T.length, b.current = { start: T.length, end: T.length }, y.current = "none", u(T), f(T.length), a(), w.current = null, i == null || i(T), o == null || o({ start: T.length, end: T.length, draft: T }), requestAnimationFrame(() => {
      const A = h.current;
      !A || A.ownerDocument.activeElement !== A || A.setSelectionRange(T.length, T.length);
    });
  }, [a, i, o, l, e]), k = ee((T = "stay") => {
    if (s.current) return;
    const A = l ? m.current.trim() : wr(m.current), L = A !== e;
    w.current = m.current, L && (m.current = A, u(A), i == null || i(A)), r(A, { changed: L, movement: T });
  }, [s, r, i, l, e]);
  return {
    draft: c,
    setDraft: u,
    caret: d,
    setCaret: f,
    draftRef: m,
    caretRef: g,
    selectionRef: b,
    selectionDirRef: y,
    savedBrowserCaretRef: x,
    lastCommittedDraftRef: w,
    inputRef: h,
    emitSelection: S,
    syncCaret: C,
    focusAt: M,
    applyDraft: D,
    resetDraft: E,
    commitDraft: k
  };
}
function Vu({ preview: t, errorId: e, errorIsResult: n, placement: r }) {
  const i = t.error;
  return /* @__PURE__ */ R(
    "div",
    {
      "data-formula-preview": !0,
      "data-formula-error": i ? "true" : "false",
      className: r === "below" ? "flex flex-wrap items-baseline gap-x-2 gap-y-0.5 px-0.5 text-xs leading-snug" : "flex flex-wrap items-baseline gap-x-2 gap-y-0.5 px-2 py-1 text-xs leading-snug",
      children: [
        t.equation && /* @__PURE__ */ R("span", { className: "tabular-nums text-[color:var(--ui-text-muted)]", "data-formula-equation": !0, children: [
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
function kv({ open: t, anchorRef: e, preview: n, errorId: r, errorIsResult: i }) {
  const [o, s] = se(null), a = N(null), l = Oi(), u = $r() ?? (l == null ? void 0 : l.body) ?? null, d = nn();
  ce(() => {
    t || s(null);
  }, [t]), Os({
    anchorRef: e,
    panelRef: a,
    open: t,
    maxHeight: 220,
    gap: 10,
    onPosition: s
  });
  const f = Bi({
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
        children: /* @__PURE__ */ p(Vu, { preview: n, errorId: r, errorIsResult: i, placement: "popover" })
      }
    ),
    u
  );
}
function Sv({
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
function Cv({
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
  return /* @__PURE__ */ R("div", { ref: t, className: "relative inline-flex w-full items-center gap-1", children: [
    n,
    /* @__PURE__ */ R("div", { ref: e, className: `relative min-w-0 ${n ? "flex-1" : "w-full"}`, children: [
      l && /* @__PURE__ */ p(
        Sv,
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
          onMouseDown: (b) => {
            h || (b.preventDefault(), b.stopPropagation());
          },
          onClick: (b) => {
            h || (b.preventDefault(), b.stopPropagation(), m());
          },
          className: "absolute right-1.5 z-10 inline-flex items-center justify-center rounded text-[color:var(--ui-text-faint)] hover:text-[color:var(--ui-text-strong)] hover:bg-[var(--ui-item-hover-bg)] disabled:opacity-40 disabled:pointer-events-none",
          style: { width: d.box, height: d.box },
          children: /* @__PURE__ */ p(md, { size: d.icon, strokeWidth: 2, "aria-hidden": "true" })
        }
      )
    ] })
  ] });
}
function Nv({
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
  const [f, h] = se(!1), [m, g] = se(0), b = N(!1), y = N(null), x = t && f;
  return at(() => {
    if (!t) return;
    const w = i.current;
    if (!w || typeof ResizeObserver > "u") return;
    let S = w.getBoundingClientRect().width;
    const C = new ResizeObserver((M) => {
      var E;
      const D = ((E = M[0]) == null ? void 0 : E.contentRect.width) ?? w.getBoundingClientRect().width;
      Math.abs(D - S) <= 0.5 || (S = D, g((k) => k + 1));
    });
    return C.observe(w), () => C.disconnect();
  }, [t, i]), at(() => {
    if (!t) return;
    const w = r.current;
    if (!w) return;
    const S = () => {
      s.current = Oo(w), a.current = pa(w.selectionDirection);
    };
    if (w instanceof HTMLTextAreaElement) {
      const C = getComputedStyle(w), M = parseFloat(C.lineHeight) || 16, D = (parseFloat(C.paddingTop) || 0) + (parseFloat(C.paddingBottom) || 0), E = w.style.height, k = w.style.overflowY;
      w.style.height = "auto";
      const T = w.scrollHeight;
      w.style.height = E, w.style.overflowY = k, T <= M + D + 1 && (S(), b.current = !0, h(!1));
    } else w.scrollWidth > w.clientWidth + 1 && (S(), b.current = !0, h(!0));
  }, [t, n, x, m, e, l, c, u, r, s, a]), at(() => {
    if (!t) return;
    const w = r.current;
    if (!(w instanceof HTMLTextAreaElement)) return;
    w.style.height = "auto";
    const S = getComputedStyle(w), C = parseFloat(S.lineHeight) || 16, M = (parseFloat(S.paddingTop) || 0) + (parseFloat(S.paddingBottom) || 0), D = C * Math.max(1, e) + M, E = w.scrollHeight, k = Math.min(D, Math.max(C + M, E));
    w.style.height = `${k}px`, w.style.overflowY = E > D ? "auto" : "hidden", d();
    const T = requestAnimationFrame(d);
    return () => cancelAnimationFrame(T);
  }, [t, x, n, e, l, c, u, d, r]), at(() => {
    const w = r.current, S = w instanceof HTMLTextAreaElement ? "textarea" : "input", C = y.current;
    if (y.current = S, !t) {
      b.current = !1;
      return;
    }
    if (C === S) return;
    const M = b.current;
    if (b.current = !1, !M || !w || !o.current) return;
    const D = bi(s.current, w.value.length);
    w.focus();
    const E = a.current;
    E === "none" ? w.setSelectionRange(D.start, D.end) : w.setSelectionRange(D.start, D.end, E);
  }, [t, x, n, r, o, s, a]), {
    useTextarea: x,
    isSwapping: () => b.current
  };
}
function Mv({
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
  const d = r.query ?? "", f = Ki(nn());
  return /* @__PURE__ */ p(
    Au,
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
function Sx({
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
  blockCommitOnError: b = !0,
  commitOnTab: y = !1,
  containEscape: x = !1,
  wrap: w = !1,
  maxLines: S = 6,
  bare: C = !1,
  leading: M,
  inputStyle: D,
  readOnly: E = !1,
  preserveEntryPrefix: k = !1,
  ariaLabel: T,
  placeholder: A,
  autoFocus: L = !1,
  className: V = "",
  inputClassName: q = "",
  panelWidth: J = "min(440px, calc(100vw - 16px))",
  menuMaxHeight: G = 280,
  onKeyDown: Q,
  onSelectionChange: K,
  onEditingDraftChange: re,
  testId: ue
}) {
  const xe = k ? String(e ?? "").trim() : wr(e), [I, Pe] = se(!1), [Ke, Ne] = se(!1), [de, he] = se(null), [, Te] = se(0), Re = ee(() => he(null), []), F = N(null), U = N(null), W = N(null), ye = N(null), ve = N(null), ze = N(!1), we = N(a === !0), O = N(!1), be = N(a === !0), ae = N("stay"), Ie = N(!1);
  Ie.current = I;
  const _ = N(!1), te = N(null), fe = N(re);
  fe.current = re;
  const le = Nr(), oe = li(), {
    draft: ke,
    setDraft: it,
    caret: ht,
    setCaret: We,
    draftRef: H,
    caretRef: pe,
    selectionRef: _e,
    selectionDirRef: Fe,
    savedBrowserCaretRef: He,
    lastCommittedDraftRef: Gt,
    inputRef: wt,
    emitSelection: rn,
    syncCaret: Lt,
    focusAt: Pt,
    applyDraft: nt,
    resetDraft: Kt,
    commitDraft: Ze
  } = wv({
    initial: xe,
    value: e,
    readOnly: E,
    onCommit: n,
    onDraftChange: r,
    onSelectionChange: K,
    cancelRef: ze,
    clearDismissedDraft: Re,
    preserveEntryPrefix: k
  }), Ot = ee((B) => {
    wt.current = B;
  }, [wt]);
  ce(() => {
    if (!I && !a) {
      const B = k ? String(e ?? "").trim() : wr(e);
      it(B), We(B.length), _e.current = { start: B.length, end: B.length }, Fe.current = "none";
    }
  }, [e, I, k]), ce(() => {
    if (E) {
      Pe(!1), Ie.current = !1;
      const B = k ? String(e ?? "").trim() : wr(e);
      it(B), We(B.length), _e.current = { start: B.length, end: B.length }, Fe.current = "none";
    }
  }, [E, k]), ce(() => {
    if (L && !E) {
      const B = wt.current;
      if (!B) return;
      B.focus(), B.setSelectionRange(ke.length, ke.length);
    }
  }, []), ce(() => {
    const B = a === !0;
    we.current = B, be.current && !B && (he(null), Pe(!0), Te(($e) => $e + 1)), be.current && !B && O.current && (O.current = !1, requestAnimationFrame(() => {
      const $e = wt.current;
      if (!$e || !$e.isConnected) return;
      $e.focus();
      const Be = Math.min(He.current, $e.value.length);
      $e.setSelectionRange(Be, Be), _e.current = { start: Be, end: Be }, Fe.current = "none", pe.current = Be, We(Be), K == null || K({ start: Be, end: Be, draft: H.current });
    })), be.current = B;
  }, [a]), ce(() => {
    var $e;
    const B = !E && I ? ke : null;
    te.current !== B && (te.current = B, ($e = fe.current) == null || $e.call(fe, B));
  }, [ke, I, E]), ce(() => () => {
    var B;
    te.current !== null && (te.current = null, (B = fe.current) == null || B.call(fe, null));
  }, []);
  const kn = ee(() => {
    E || !s || (He.current = pe.current, we.current = !0, O.current = !0, s());
  }, [s, E]), pt = ee((B, $e) => {
    if (E) return H.current;
    const Be = H.current, ot = wt.current, Qe = ot && ot.ownerDocument.activeElement === ot ? ot.selectionStart ?? pe.current : pe.current, tt = yv(Be, Qe, B, $e ?? null);
    return H.current = tt.next, pe.current = tt.caret, _e.current = { start: tt.caret, end: tt.caret }, Fe.current = "none", He.current = tt.caret, it(tt.next), We(tt.caret), he(null), Gt.current = null, r == null || r(tt.next), K == null || K({ start: tt.caret, end: tt.caret, draft: tt.next }), requestAnimationFrame(() => {
      const Ht = wt.current;
      if (!Ht) return;
      Ht.focus();
      const vt = Math.min(tt.caret, Ht.value.length);
      Ht.setSelectionRange(vt, vt), rn({ start: vt, end: vt }, tt.next);
    }), tt.next;
  }, [rn, r, K, E]);
  $s(t, () => ({
    insert(B, $e) {
      pt(B, $e ?? null);
    },
    focus() {
      requestAnimationFrame(() => {
        const B = wt.current;
        if (!B || !B.isConnected) return;
        B.focus();
        const $e = Math.min(pe.current, B.value.length);
        B.setSelectionRange($e, $e);
      });
    },
    getDraft: () => H.current,
    getCaret: () => pe.current,
    getSelection: () => ({ ..._e.current }),
    setDraft(B, $e, Be) {
      nt(B, $e, Be ?? "none");
    },
    focusAt(B, $e, Be) {
      Pt(B, $e, Be ?? "none");
    },
    dismissSuggestions() {
      he(H.current);
    },
    moveHighlight(B) {
      var $e;
      ($e = ve.current) == null || $e.moveHighlight(B);
    },
    activateHighlighted() {
      var B;
      return ((B = ve.current) == null ? void 0 : B.activateHighlighted()) ?? !1;
    }
  }), [nt, pt, Pt]);
  const Jt = (B) => {
    if (E) return;
    const $e = pt(B.insert, B.replaceRange ?? null);
    c == null || c(B, $e);
  }, Xt = Wu(ke, ht), Y = !E && I && !a && !we.current && !Ke && de !== ke && l ? l({ draft: ke, caret: ht, fragment: Xt, empty: ke.length === 0 }) : null, Me = je(
    () => ((Y == null ? void 0 : Y.items) ?? []).map(xv),
    [Y]
  ), et = je(
    () => ((Y == null ? void 0 : Y.groups) ?? []).map((B) => ({
      key: B.key,
      label: B.label,
      ...B.count !== void 0 ? { count: B.count } : {}
    })),
    [Y]
  ), dt = !!Y && Me.length > 0, Nt = (Y == null ? void 0 : Y.query) ?? "", Ye = `${(Y == null ? void 0 : Y.key) ?? ""}:${Nt}:${Me.map((B) => B.id).join("|")}`, qe = !E && (I || a) && d ? d(ke) : null, mt = qe == null ? void 0 : qe.error, zt = je(() => !f || E || mt || !ke ? [] : g && !I && !a ? [] : vv(ke, f(ke), { valid: !0 }), [a, g, f, ke, I, mt, E]), Zt = zt.some((B) => B.kind === "reference"), qt = !!(qe != null && qe.error) && qe.error === qe.result, gt = !!qe && (h || !!qe.error), Qt = m === "popover" && gt && !dt && !a, On = !!mt && (m === "below" ? gt : Qt), Ln = ee(() => {
    const B = wt.current, $e = ye.current, Be = W.current;
    if (!B || !$e || !Be) return;
    const ot = B.scrollLeft || 0, Qe = B.scrollTop || 0;
    if ($e.style.transform = `translate(${-ot}px, ${-Qe}px)`, B instanceof HTMLTextAreaElement) {
      const tt = getComputedStyle(Be), Ht = (parseFloat(tt.paddingLeft) || 0) + (parseFloat(tt.paddingRight) || 0), vt = Math.max(0, B.clientWidth - Ht);
      vt > 0 && ($e.style.width = `${vt}px`);
    }
  }, []), Wn = Nv({
    wrap: w,
    maxLines: S,
    draft: ke,
    inputRef: wt,
    fieldBoxRef: U,
    focusedRef: Ie,
    selectionRef: _e,
    selectionDirRef: Fe,
    inputClassName: q,
    bare: C,
    hasBrowserButton: !!s,
    syncMirrorScroll: Ln
  }), gn = Wn.useTextarea;
  at(() => {
    if (!Zt) return;
    Ln();
    const B = requestAnimationFrame(Ln);
    return () => cancelAnimationFrame(B);
  }, [Zt, ke, gn, w, I, Ln]);
  const z = (B) => {
    if (E) return;
    const $e = B.target, Be = w ? $e.value.replace(/[\r\n]+/g, " ") : $e.value, ot = Math.min($e.selectionStart ?? Be.length, Be.length), Qe = Math.min($e.selectionEnd ?? ot, Be.length);
    let tt = ot;
    if (he(null), Gt.current = null, !k && Be.startsWith("=")) {
      const vt = Be.slice(1), en = Math.max(0, Math.min(vt.length, tt - 1));
      H.current = vt, pe.current = en, _e.current = { start: en, end: en }, Fe.current = "none", it(vt), We(en), r == null || r(vt), K == null || K({ start: en, end: en, draft: vt }), o == null || o(), requestAnimationFrame(() => {
        const Ve = wt.current;
        if (!Ve) return;
        const er = Math.min(en, Ve.value.length);
        Ve.setSelectionRange(er, er);
      });
      return;
    }
    tt = Math.max(0, Math.min(Be.length, tt));
    const Ht = Math.max(tt, Math.min(Be.length, Qe));
    H.current = Be, pe.current = tt, _e.current = { start: tt, end: Ht }, Fe.current = pa($e.selectionDirection), it(Be), We(tt), r == null || r(Be), K == null || K({ start: tt, end: Ht, draft: Be });
  }, Se = (B) => {
    var $e, Be, ot;
    if (E) {
      B.key === "Escape" && x && B.stopPropagation();
      return;
    }
    if (!(cn(B.nativeEvent) || Ke || _.current)) {
      if (Q) {
        const Qe = Oo(B.currentTarget), tt = {
          draft: H.current,
          selection: Qe,
          suggestionsOpen: dt,
          setDraft: (Ht, vt, en) => {
            nt(Ht, vt, en ?? "none");
          },
          focusAt: (Ht, vt, en) => {
            Pt(Ht, vt, en ?? "none");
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
          B.preventDefault(), B.stopPropagation(), ($e = ve.current) == null || $e.moveHighlight(B.key === "ArrowDown" ? 1 : -1);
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
        if (B.preventDefault(), B.stopPropagation(), mt && b) return;
        Ze("stay");
        return;
      }
      if (B.key === "Tab") {
        const Qe = B.shiftKey ? "shift-tab" : "tab";
        if (mt && b) {
          B.preventDefault();
          return;
        }
        y ? (B.preventDefault(), B.stopPropagation(), Ze(Qe)) : ae.current = Qe;
        return;
      }
      B.key === "Escape" && (B.preventDefault(), x && B.stopPropagation(), ze.current = !0, Gt.current = null, Kt(), i == null || i(), (ot = wt.current) == null || ot.blur());
    }
  }, Ae = () => {
    if (Wn.isSwapping() || we.current || a === !0) return;
    if (Ie.current = !1, Pe(!1), he(null), E) {
      Kt();
      return;
    }
    if (ze.current) {
      ze.current = !1;
      const ot = k ? String(e ?? "").trim() : wr(e);
      H.current = ot, pe.current = ot.length, _e.current = { start: ot.length, end: ot.length }, Fe.current = "none", it(ot), We(ot.length);
      return;
    }
    if (Gt.current === H.current) return;
    const $e = ae.current;
    ae.current = "stay";
    const Be = d ? d(H.current) : null;
    Be != null && Be.error && b || Ze($e);
  }, Ce = C ? "w-full min-w-0 border-0 bg-transparent p-0 font-sans text-xs leading-4 text-[color:var(--ui-input-text)] shadow-none outline-none" : Xn("md"), Ue = s ? { paddingRight: `${oe.box + 8}px` } : {}, lt = Zt ? {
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
  }, Xe = gn ? { whiteSpace: "pre-wrap", overflowWrap: "anywhere", wordBreak: "break-word" } : { whiteSpace: "pre", width: "max-content" }, Rt = Zt ? {
    segments: zt,
    boxRef: W,
    innerRef: ye,
    boxClassName: `${Ce} ${q} pointer-events-none absolute inset-0 z-0 select-none overflow-hidden whitespace-pre border-transparent bg-transparent ${gn ? "whitespace-pre-wrap" : ""}`,
    boxStyle: Je,
    innerStyle: Xe
  } : null;
  return /* @__PURE__ */ R(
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
          Cv,
          {
            anchorRef: F,
            fieldBoxRef: U,
            leading: M,
            useTextarea: gn,
            bare: C,
            fieldChrome: Ce,
            inputClassName: q,
            fieldInlineStyle: ft,
            mirror: Rt,
            input: {
              value: ke,
              readOnly: E,
              ariaLabel: T,
              placeholder: A,
              suggestionsOpen: dt,
              previewError: mt,
              previewDescribesError: On,
              errorId: le,
              onChange: z,
              onKeyDown: Se,
              onKeyUp: Lt,
              onClick: Lt,
              onSelect: Lt,
              onScroll: Ln,
              onCompositionStart: () => {
                _.current = !0, Ne(!0), he(null);
              },
              onCompositionEnd: () => {
                _.current = !1, Ne(!1), Lt();
              },
              onFocus: () => {
                E || (Ie.current = !0, Pe(!0), he(null), Gt.current = null, ze.current = !1, a !== !0 && (we.current = !1), Lt());
              },
              onBlur: Ae
            },
            setInputNode: Ot,
            icon: oe,
            showBookButton: !!s,
            readOnly: E,
            onBookClick: kn
          }
        ),
        m === "below" && gt && qe && /* @__PURE__ */ p(
          Vu,
          {
            preview: qe,
            errorId: le,
            errorIsResult: qt,
            placement: "below"
          }
        ),
        /* @__PURE__ */ p(
          kv,
          {
            open: Qt,
            anchorRef: F,
            preview: qe,
            errorId: le,
            errorIsResult: qt
          }
        ),
        dt && Y && /* @__PURE__ */ p(
          Mv,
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
function Ev(t) {
  return t === "error" ? "text-rose-500" : t === "warning" ? "text-amber-600" : "text-[color:var(--ui-text-faint)]";
}
function Tv(t) {
  return t === "error" ? "text-rose-500" : t === "warning" ? "text-amber-600" : "text-[color:var(--ui-text-strong)]";
}
function Cx({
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
  onCopy: b,
  entryAction: y,
  readOnly: x = !1
}) {
  const [w, S] = se(""), [C, M] = se("all"), [D, E] = se(null), [k, T] = se(null), A = N(null), L = N(null), V = N(null), q = Nr().replace(/[^a-zA-Z0-9_-]/g, ""), J = je(() => ({
    ...c ? { labels: c } : {},
    ...u ? { order: u } : {}
  }), [c, u]), G = je(() => qu(n, w), [n, w]), Q = je(() => Is(G, J), [J, G]), K = je(() => Is(n, J), [n, J]), re = je(
    () => [
      { key: "all", label: h },
      ...K.map((O) => ({ key: O.key, label: O.label }))
    ],
    [K, h]
  ), ue = je(() => {
    const O = { all: G.length };
    for (const be of G) {
      const ae = Qr(be);
      O[ae] = (O[ae] ?? 0) + 1;
    }
    return O;
  }, [G]), xe = je(
    () => C === "all" ? G : G.filter((O) => Qr(O) === C),
    [C, G]
  ), I = je(
    () => xe.find((O) => O.key === D) ?? xe[0] ?? null,
    [D, xe]
  ), Pe = I ? xe.findIndex((O) => O.key === I.key) : -1, Ke = m && !!g;
  if (ce(() => {
    t && (S(""), M("all"), E(null), T(null));
  }, [t]), ce(() => {
    f === "book" && (!D && xe.length > 0 || D && xe.length > 0 && !xe.some((O) => O.key === D)) && E(xe[0].key);
  }, [D, f, xe]), ce(() => {
    var be, ae;
    if (f !== "book" || Pe < 0) return;
    const O = (be = L.current) == null ? void 0 : be.querySelector(`[data-formula-browser-index="${Pe}"]`);
    (ae = O == null ? void 0 : O.scrollIntoView) == null || ae.call(O, { block: "nearest" });
  }, [C, w, Pe, f]), ce(() => () => {
    V.current && window.clearTimeout(V.current);
  }, []), !t) return null;
  const Ne = (O) => {
    O.disabled || r(O) === !1 || i && e();
  };
  if (f === "simple")
    return /* @__PURE__ */ p(
      Eo,
      {
        open: !0,
        onClose: e,
        title: o,
        icon: s,
        width: d,
        footer: /* @__PURE__ */ p(gs, { children: /* @__PURE__ */ p(sr, { variant: "ghost", onClick: e, children: "Close" }) }),
        children: /* @__PURE__ */ R("div", { className: "flex flex-col gap-3 p-4", "data-formula-browser": !0, "data-formula-browser-variant": "simple", children: [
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
              className: `w-full ${Xn("md")}`,
              "data-formula-browser-search": !0
            }
          ),
          Q.length === 0 ? /* @__PURE__ */ p("p", { className: "py-6 text-center text-xs text-[color:var(--ui-text-muted)]", role: "status", children: l }) : /* @__PURE__ */ p("div", { className: "flex max-h-[55vh] flex-col gap-4 overflow-y-auto pr-1", "data-formula-browser-results": !0, children: Q.map((O) => /* @__PURE__ */ R("section", { "data-formula-browser-group": O.key, className: "flex flex-col gap-1", children: [
            /* @__PURE__ */ p("h3", { className: "px-1 text-[11px] font-semibold uppercase tracking-wide text-[color:var(--ui-text-muted)]", children: O.label }),
            /* @__PURE__ */ p("ul", { role: "list", className: "flex flex-col gap-0.5", children: O.entries.map((be) => /* @__PURE__ */ p("li", { children: /* @__PURE__ */ p(
              "button",
              {
                type: "button",
                disabled: be.disabled,
                "data-formula-browser-entry": be.key,
                onClick: () => Ne(be),
                className: "flex w-full items-start gap-3 rounded-[var(--ui-radius-btn)] px-2 py-1.5 text-left transition-colors hover:bg-[var(--ui-item-hover-bg)] disabled:opacity-40 disabled:pointer-events-none",
                children: /* @__PURE__ */ R("span", { className: "min-w-0 flex-1", children: [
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
  const de = (O) => y ? O.disabled ? "none" : y(O) : bv(O, { showInsert: m, canReferenceLine: Ke }), he = (O) => {
    if (!O) return null;
    const be = de(O);
    if (be === "insert")
      return {
        kind: "insert",
        label: "Insert",
        icon: /* @__PURE__ */ p(Ca, { className: "w-3.5 h-3.5", "aria-hidden": "true" })
      };
    if (be === "reference-line")
      return {
        kind: "reference",
        label: "Insert @",
        icon: /* @__PURE__ */ p(Ca, { className: "w-3.5 h-3.5", "aria-hidden": "true" })
      };
    if (be === "copy") {
      const ae = k === O.key;
      return {
        kind: "copy",
        label: ae ? "Copied" : "Copy syntax",
        icon: ae ? /* @__PURE__ */ p(fr, { className: "w-3.5 h-3.5", "aria-hidden": "true" }) : /* @__PURE__ */ p(Tl, { className: "w-3.5 h-3.5", "aria-hidden": "true" })
      };
    }
    return null;
  }, Te = (O, be = he(O)) => {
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
        const Ie = O.copyText ?? O.insert ?? O.key;
        b ? b(Ie, O) : typeof navigator < "u" && ((ae = navigator.clipboard) != null && ae.writeText) && navigator.clipboard.writeText(Ie).catch(() => {
        }), T(O.key), V.current && window.clearTimeout(V.current), V.current = window.setTimeout(() => T(null), 1500);
      }
    }
  }, Re = () => {
    var O;
    (O = A.current) == null || O.focus();
  }, F = (O) => {
    E(O.key), Re();
  }, U = (O) => {
    if (xe.length === 0) return;
    const be = Pe >= 0 ? Pe : 0, ae = Math.max(0, Math.min(xe.length - 1, be + O));
    E(xe[ae].key);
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
      if (O.key === "Home" && O.target === A.current) {
        O.preventDefault(), xe.length > 0 && E(xe[0].key);
        return;
      }
      if (O.key === "End" && O.target === A.current) {
        O.preventDefault(), xe.length > 0 && E(xe[xe.length - 1].key);
        return;
      }
      if (O.key === "Enter") {
        if (O.target.tagName === "BUTTON") return;
        O.preventDefault(), Te(I);
      }
    }
  }, ye = (O) => `${q}-row-${O}`, ve = (O) => {
    var ae;
    const be = Qr(O);
    return ((ae = re.find((Ie) => Ie.key === be)) == null ? void 0 : ae.label) ?? be;
  }, ze = he(I), we = I ? /* @__PURE__ */ R(
    "div",
    {
      className: "flex min-h-0 flex-col overflow-y-auto scrollbar-custom border-t border-[color:var(--ui-border)] p-4 md:w-[260px] md:shrink-0 md:border-l md:border-t-0",
      "data-formula-browser-details": !0,
      children: [
        /* @__PURE__ */ p("div", { className: "text-[10px] font-semibold uppercase tracking-wider text-[color:var(--ui-text-faint)]", children: ve(I) }),
        /* @__PURE__ */ p("h3", { className: "mt-1 break-words font-mono text-[13px] font-semibold leading-snug text-[color:var(--ui-text-strong)]", children: I.label }),
        I.result && /* @__PURE__ */ p(
          "p",
          {
            className: `mt-1 break-words text-[11.5px] leading-snug tabular-nums ${Tv(I.result.tone)}`,
            "data-formula-browser-result": !0,
            children: I.result.text
          }
        ),
        I.detail && /* @__PURE__ */ p("p", { className: "mt-2 break-words text-[12px] leading-relaxed text-[color:var(--ui-text-muted)]", children: I.detail }),
        I.example && /* @__PURE__ */ R(
          "div",
          {
            className: "mt-3 rounded-md border border-[color:var(--ui-border)] bg-[var(--ui-card-bg)] px-2.5 py-2",
            "data-formula-browser-example": !0,
            children: [
              /* @__PURE__ */ p("div", { className: "text-[9.5px] font-semibold uppercase tracking-wider text-[color:var(--ui-text-faint)]", children: "Example" }),
              /* @__PURE__ */ p("code", { className: "mt-1 block whitespace-pre-wrap break-words font-mono text-[11.5px] leading-snug text-[color:var(--ui-text-strong)]", children: I.example })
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
    Eo,
    {
      open: !0,
      onClose: e,
      title: o,
      icon: s,
      width: d,
      footer: /* @__PURE__ */ p(gs, { children: /* @__PURE__ */ R("div", { className: "flex w-full items-center gap-2", "data-formula-browser-footer": !0, children: [
        /* @__PURE__ */ R("div", { className: "hidden min-w-0 flex-1 items-center gap-3 text-[10.5px] text-[color:var(--ui-text-faint)] sm:flex", children: [
          /* @__PURE__ */ R("span", { children: [
            /* @__PURE__ */ p("kbd", { className: "font-sans", children: "↑↓" }),
            " Select"
          ] }),
          /* @__PURE__ */ R("span", { children: [
            /* @__PURE__ */ p("kbd", { className: "font-sans", children: "↵" }),
            " ",
            m ? "Insert" : "Copy"
          ] }),
          /* @__PURE__ */ R("span", { children: [
            /* @__PURE__ */ p("kbd", { className: "font-sans", children: "Esc" }),
            " Close"
          ] })
        ] }),
        /* @__PURE__ */ R("div", { className: "ml-auto flex items-center gap-2", children: [
          /* @__PURE__ */ p(sr, { variant: "ghost", onClick: e, children: "Close" }),
          ze && /* @__PURE__ */ R(
            sr,
            {
              variant: "hero",
              onClick: () => Te(I, ze),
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
      children: /* @__PURE__ */ R(
        "div",
        {
          className: "flex h-[min(560px,72dvh)] min-h-0 flex-col outline-none",
          "data-formula-browser": !0,
          "data-formula-browser-variant": "book",
          onKeyDown: W,
          children: [
            /* @__PURE__ */ R("div", { className: "shrink-0 border-b border-[color:var(--ui-border)] px-4 py-3", children: [
              /* @__PURE__ */ p(
                "input",
                {
                  ref: A,
                  className: `${Xn("md")} w-full`,
                  value: w,
                  onChange: (O) => {
                    S(O.target.value), M("all"), E(null), T(null);
                  },
                  placeholder: a,
                  "aria-label": "Search formula browser",
                  role: "combobox",
                  "aria-expanded": "true",
                  "aria-controls": `${q}-listbox`,
                  "aria-autocomplete": "list",
                  "aria-activedescendant": Pe >= 0 ? ye(Pe) : void 0,
                  autoFocus: !0,
                  spellCheck: !1,
                  "data-formula-browser-search": !0
                }
              ),
              /* @__PURE__ */ p("div", { className: "mt-2 md:hidden", children: /* @__PURE__ */ p(
                "select",
                {
                  value: C,
                  onChange: (O) => M(O.target.value),
                  "aria-label": "Formula browser category",
                  className: `${Xn("sm")} w-full`,
                  "data-formula-browser-category-select": !0,
                  children: re.map((O) => /* @__PURE__ */ R("option", { value: O.key, children: [
                    O.label,
                    " (",
                    ue[O.key] ?? 0,
                    ")"
                  ] }, O.key))
                }
              ) })
            ] }),
            /* @__PURE__ */ R("div", { className: "sr-only", role: "status", "aria-live": "polite", "data-formula-browser-count": !0, children: [
              xe.length,
              " ",
              xe.length === 1 ? "result" : "results",
              w.trim() ? ` for ${w.trim()}` : ""
            ] }),
            /* @__PURE__ */ R("div", { className: "flex min-h-0 flex-1 flex-col md:flex-row", children: [
              /* @__PURE__ */ p(
                "nav",
                {
                  className: "hidden w-[150px] shrink-0 flex-col gap-0.5 overflow-y-auto border-r border-[color:var(--ui-border)] p-2 md:flex",
                  "aria-label": "Formula browser categories",
                  "data-formula-browser-categories": !0,
                  children: re.map((O) => {
                    const be = C === O.key;
                    return /* @__PURE__ */ R(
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
                  ref: L,
                  className: "min-h-0 flex-1 overflow-y-auto scrollbar-custom p-1.5",
                  id: `${q}-listbox`,
                  role: "listbox",
                  "aria-label": "Formula browser results",
                  "data-formula-browser-results": !0,
                  children: xe.length === 0 ? /* @__PURE__ */ R("div", { className: "flex flex-col items-center gap-2.5 px-3 py-8 text-center", "data-formula-browser-empty": !0, children: [
                    /* @__PURE__ */ p("p", { className: "text-[12px] leading-relaxed text-[color:var(--ui-text-faint)]", children: w.trim() ? `No matches for “${w.trim()}”.` : l }),
                    w.trim() && /* @__PURE__ */ p(
                      "button",
                      {
                        type: "button",
                        onClick: () => {
                          S(""), M("all"), E(null), T(null), Re();
                        },
                        className: "rounded-md border border-[color:var(--ui-border)] px-2.5 py-1 text-[11px] font-medium text-[color:var(--ui-text-strong)] hover:bg-[var(--ui-item-hover-bg)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ui-accent-focus)]",
                        children: "Clear search"
                      }
                    )
                  ] }) : xe.map((O, be) => {
                    var te, fe;
                    const ae = (I == null ? void 0 : I.key) === O.key, Ie = O.summary ?? ((te = O.result) == null ? void 0 : te.text) ?? "", _ = O.summaryTone ?? ((fe = O.result) == null ? void 0 : fe.tone) ?? "normal";
                    return /* @__PURE__ */ R(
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
                        onDoubleClick: () => Te(O),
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
                          Ie && /* @__PURE__ */ p(
                            "span",
                            {
                              className: `max-w-[46%] shrink-0 truncate text-[11px] tabular-nums ${Ev(_)}`,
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
  $b as CardSection,
  Hs as CheckMark,
  Ql as Checkbox,
  pb as Checklist,
  Nb as ChromeHeader,
  Cb as ContentRow,
  rb as ContextMenu,
  ob as ContextMenuDivider,
  ib as ContextMenuItem,
  sb as ContextMenuSub,
  fa as DATE_TIME_SUPPORTED_OPERATORS,
  Fy as DEFAULT_STAT_EXCLUDED_ROLES,
  Nu as DRAG_ACTIVATION_DISTANCE,
  af as DROPDOWN_MAX_HEIGHT,
  hb as DatePicker,
  lb as DialogProvider,
  Gg as DragGrip,
  _r as DropdownItem,
  Wi as DropdownMenu,
  lc as DropdownSubmenu,
  Ws as DropdownThemeContext,
  Hg as FONTS,
  gb as FloatingChrome,
  fb as FloatingToggle,
  jg as FontMenu,
  Rb as FormatToolbar,
  Cx as FormulaBrowserDialog,
  Sx as FormulaInput,
  my as GLIDE_COLUMN_STORE_PREFIX,
  ua as GLIDE_COLUMN_STORE_VERSION,
  fx as GhostValueText,
  $y as GlideColumnManagerDialog,
  ex as GlideViewMenu,
  rt as IS_COARSE,
  Jd as IS_TOUCH_CAPABLE,
  jf as ItemManagerDropdown,
  ub as LongPressMenuProvider,
  dr as MORPH_EASE,
  ln as MORPH_MS,
  Ps as MORPH_OPACITY_MS,
  ji as MenuHighlightContext,
  oc as MenuSearchContext,
  Eo as Modal,
  gs as ModalFooter,
  sr as ModalFooterButton,
  Db as MorphActionField,
  ey as MorphSearchField,
  Xl as NO_SELECTION_IDS,
  Ib as NumberInput,
  Lb as PickerField,
  Yv as PopoutWindowContext,
  Ab as RICH_TEXT_STATE_IDLE,
  mb as RadioList,
  Kg as RichTextEditor,
  tx as RowDisclosureButton,
  Vg as SCRUB_PX_PER_STEP,
  Au as SearchMenu,
  Sb as SectionHeader,
  kb as Seg,
  Mo as SelectionCheck,
  Jl as SelectionContext,
  ec as SelectionFooter,
  cx as SelectionStatsBar,
  Mb as StructureControls,
  Us as SubmenuContext,
  nb as TAB_PILL,
  yh as TB_BTN,
  io as TB_BTN_ICON,
  vh as TB_DANGER,
  pc as TB_DIVIDER,
  bh as TB_INPUT,
  wb as TB_NUM,
  wh as TB_PICKER,
  yb as TB_ROW_LABEL,
  xh as TB_SEG,
  vb as TB_TOGGLE,
  xb as TB_TOGGLE_OFF,
  bb as TB_TOGGLE_ON,
  Zl as TabFace,
  eb as ThemeProvider,
  tb as ThemeScope,
  Ng as Token,
  Cg as TokenChipView,
  $g as TokenCompounds,
  oo as ToolButton,
  vr as Tooltip,
  zs as ZOOM_FROM,
  qb as activeGlideColumnPresetId,
  av as addClockMinutes,
  Hu as applyCalendarOffset,
  Wb as applyGlideColumnPreset,
  Lu as buildEditCommitBatch,
  sy as buildSearchMenuRows,
  ky as builtInAllColumnsPreset,
  ff as buttonCloudOf,
  ty as canEditRecordItem,
  la as clampNumber,
  _u as clockMinutes,
  ef as cloneOverlayClose,
  ne as coarsePx,
  rx as commitEditOperation,
  ry as composeEditedMultiText,
  _y as computeSelectionStats,
  Gy as computeSelectionStatsChunked,
  xf as countHidden,
  jy as countReducer,
  kx as createCatalogSuggestionProvider,
  mx as createClockAdapter,
  px as createDateAdapter,
  gx as createDurationAdapter,
  ix as createEditSession,
  hl as defaultGlideColumnLayout,
  ax as defaultSelectionStatReducers,
  Jy as defaultSelectionStatView,
  jb as deleteGlideColumnPreset,
  Li as editCellKey,
  Yb as emptyGlideColumnStore,
  il as enterTarget,
  Tb as escapeHtml,
  sv as formatClockTime,
  dv as formatDateTimeOperator,
  hx as formatDateValue,
  lv as formatDurationValue,
  fl as formatPickerValues,
  Qr as formulaCatalogCategory,
  Is as formulaCatalogGroups,
  vv as formulaDecorationSegments,
  Wu as formulaFragmentAt,
  rf as frameFromParts,
  Dl as getCoarseScale,
  _i as getDropdownClasses,
  Qv as getHardwareKeyboard,
  Xv as getLastPointerType,
  Zy as ghostCanReset,
  dx as ghostOriginLabel,
  Qy as ghostPresentation,
  ev as ghostResetLabel,
  Xy as ghostValue,
  ux as ghostValueFromLayer,
  Sy as glideColumnPresetList,
  by as glideColumnReorderTargetIndex,
  Jb as glideColumnStoreKey,
  si as glideColumnZoneKeys,
  Di as glideColumnZoneOfKey,
  vy as glideColumnZones,
  My as glidePresetNameError,
  Ey as glidePresetWidths,
  nx as glideRowTheme,
  Vb as groupGlideColumns,
  Ea as groupSelectionState,
  fy as hasPickerMatch,
  Xn as inputCls,
  yv as insertFormulaText,
  Jg as isDragActivated,
  Qb as isGlideCellSelectable,
  cn as isImeConfirm,
  eh as isInteractiveElement,
  Wr as isLinkedBoundary,
  Uv as isPhoneViewport,
  hs as isTouchLike,
  Pu as iterateSelectionCells,
  Ts as lastPickerSegment,
  Ms as linkedParentOf,
  oy as matchSearchItem,
  Yy as maxReducer,
  qy as meanReducer,
  ox as medianReducer,
  Vl as menuAttributesOf,
  Ki as menuThemeOf,
  Vy as minReducer,
  Fb as moveGlideColumn,
  Tg as nearestChainEdge,
  cl as nearestDragTarget,
  Ol as nearestOverlayOrigin,
  xy as nextGlideColumnMove,
  $u as normalizeEditOperation,
  da as normalizeGlideColumnSpecs,
  Su as normalizeSpaces,
  Kl as observeFrame,
  bn as orderByCatalogue,
  Yr as overlayMorphEnabled,
  rv as parseCalendarOffset,
  ov as parseClockInput,
  nv as parseDateInput,
  ha as parseDurationInput,
  Ub as parseGlideColumnStore,
  iy as parseSearchTags,
  uv as parseTypedMathInput,
  uy as pickerCommittedKeys,
  ur as pickerItemKey,
  Ru as pickerItemLabel,
  ly as pickerSegments,
  yx as planDateTimeEntry,
  bx as planDateTimeMath,
  xx as planDateTimeMathAcrossTargets,
  vx as planDateTimePaste,
  zy as planEditOperation,
  Zd as playOverlayClose,
  Qd as playOverlayOpen,
  rl as preprocessTokenHtml,
  Cy as presetListFor,
  gv as previewTypedMath,
  Uy as rangeReducer,
  Mr as readFrame,
  Xb as remapGlideSpan,
  _b as renameGlideColumnPreset,
  wy as reorderGlideColumn,
  Kb as resetGlideColumnOrder,
  Ag as resolveCompoundArrow,
  bv as resolveFormulaBrowserAction,
  $n as resolveGlideColumns,
  br as resolvePickerSegment,
  dl as resolvePickerText,
  ny as resolveRecordEdit,
  Ob as revealGlideColumns,
  Zn as revealRowInScroller,
  nf as safeAreaInsets,
  or as sameSelection,
  wg as sanitizeRichText,
  Hb as saveGlideColumnPreset,
  Yg as scrubbedValue,
  qu as searchFormulaCatalog,
  Ay as searchGlideColumns,
  Tu as searchMenuContent,
  df as segModeOf,
  Ky as selectionStatsRanges,
  Gb as serializeGlideColumnStore,
  Gv as setCoarseScale,
  Bb as setGlideColumnFrozen,
  Ma as setSelected,
  yy as showAllGlideColumns,
  Pb as snapshotGlideColumnLayout,
  wx as splitFormulaEntry,
  qg as steppedValue,
  wr as stripFormulaEntryPrefix,
  Eb as stripRichText,
  kg as stripTokenWrappers,
  Wy as sumReducer,
  zb as toggleGlideColumn,
  bf as toggleSelected,
  Jn as tokenChainAt,
  qr as tokenChainAtBoundary,
  Mg as tokenIndexAt,
  $i as tokenKey,
  Eg as tokenLinkFlags,
  Rg as tokenSpaceMarkerRanges,
  sx as uniqueCountReducer,
  hy as unknownPickerValues,
  Jv as useCoarse,
  Ko as useCoarseItemTap,
  Ct as useCoarseScale,
  cr as useCoarseSize,
  Oi as useCurrentDocument,
  Fi as useCurrentWindow,
  ab as useDialog,
  Os as useDropdownPosition,
  qs as useDropdownTheme,
  lx as useGlideSelectionStats,
  Zv as useHardwareKeyboard,
  uc as useInputSize,
  Ys as useItemSize,
  nn as useKitTheme,
  Xd as useLastPointerType,
  cb as useLongPressOptOut,
  Gs as useMenuHighlight,
  Bf as useMenuSearch,
  Bi as useOverlayMorph,
  Ls as usePopoutWindow,
  $r as usePortalTarget,
  Yl as useRevealRowOnOpen,
  Gl as useSelection,
  wf as useSelectionContext,
  gh as useSlidingPill,
  db as useTouchMode,
  Qg as useVerticalDragReorder,
  Xg as verticalDragTransforms,
  tf as visualViewportBox,
  Zb as withGlideCellSelectable
};
