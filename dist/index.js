"use client";
var Ju = Object.defineProperty;
var Xu = (t, e, n) => e in t ? Ju(t, e, { enumerable: !0, configurable: !0, writable: !0, value: n }) : t[e] = n;
var Ji = (t, e, n) => Xu(t, typeof e != "symbol" ? e + "" : e, n);
import { jsx as p, jsxs as A, Fragment as Tt } from "react/jsx-runtime";
import Mt, { useContext as Kn, createContext as Hn, useState as ae, useEffect as de, useRef as N, useCallback as ee, useLayoutEffect as ct, useMemo as We, useId as kr, useImperativeHandle as Rs } from "react";
import * as xt from "@radix-ui/react-dropdown-menu";
import { Minus as Qu, Check as ur, Search as Si, X as Tr, Pencil as Zu, CopyPlus as Sl, Trash2 as cs, RotateCcw as ei, Plus as Lo, ChevronRight as vo, ChevronLeft as Cl, ArrowUp as ed, ArrowDown as td, ChevronDown as Ln, Underline as nd, Strikethrough as rd, RemoveFormatting as id, Link as od, ChevronUp as sd, GripVertical as ad, Info as ld, Anchor as cd, Eye as ho, Lock as ud, PinOff as dd, Pin as fd, Columns3 as Nl, Copy as Ml, BookOpen as hd, CornerDownLeft as Sa } from "lucide-react";
import { computePosition as pd, offset as El, flip as Tl, shift as Al, size as md, useFloating as gd, autoUpdate as yd } from "@floating-ui/react-dom";
import * as hr from "@radix-ui/react-dialog";
import { createPortal as Pi, flushSync as vd } from "react-dom";
import { mergeAttributes as bd, ReactNodeViewRenderer as xd, NodeViewWrapper as wd, useEditor as kd, EditorContent as Sd } from "@tiptap/react";
import { PluginKey as In, Plugin as _n, Selection as Yr, TextSelection as rn, NodeSelection as fn, AllSelection as Cd } from "@tiptap/pm/state";
import { DecorationSet as gi, Decoration as Rl } from "@tiptap/pm/view";
import Nd from "@tiptap/starter-kit";
import Md from "@tiptap/extension-placeholder";
import { TextStyle as Ed, FontFamily as Td, FontSize as Ad } from "@tiptap/extension-text-style";
import Rd from "@tiptap/extension-color";
import Id from "@tiptap/extension-link";
import $d from "@tiptap/extension-underline";
import Dd from "@tiptap/suggestion";
import { Mention as Pd } from "@tiptap/extension-mention";
import { createRoot as Ld } from "react-dom/client";
const zd = "[data-modal-stack]", Od = 'a[href], button, input, select, textarea, [tabindex], [contenteditable="true"], [role="button"], [role="link"], [role="menuitem"], [role="option"], [role="checkbox"], [role="radio"], [role="switch"], [role="tab"]', us = 'a[href], button:not(:disabled), input:not(:disabled), select:not(:disabled), textarea:not(:disabled), [tabindex]:not([tabindex="-1"]), [contenteditable="true"]', Fd = 2, Bd = 4, bo = /* @__PURE__ */ new WeakMap();
function xo(t) {
  if (!t || typeof t != "object") return !1;
  const e = t;
  return e.nodeType === 1 && typeof e.closest == "function" && typeof e.querySelectorAll == "function" && !!e.ownerDocument;
}
function vn(t) {
  if (!xo(t)) return !1;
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
function Un(t) {
  var r;
  if (!vn(t) || !t.isConnected) return !1;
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
function fr(t, e) {
  if (!Un(t)) return !1;
  try {
    t.focus();
  } catch {
    return !1;
  }
  return e.activeElement === t;
}
function Ci(t) {
  if (!vn(t) || !t.isConnected) return { next: [], prev: [] };
  const e = t.ownerDocument, n = Array.from(e.querySelectorAll(us)).filter((o) => vn(o) && o !== t && !t.contains(o) && Un(o)), r = [], i = [];
  for (const o of n) {
    const s = t.compareDocumentPosition(o);
    s & Bd ? r.push(o) : s & Fd && i.unshift(o);
  }
  return { next: r, prev: i };
}
function Kd(t) {
  let e = null;
  if (xo(t))
    e = t;
  else if (t && typeof t == "object") {
    const r = t.parentElement;
    xo(r) && (e = r);
  }
  if (!e) return null;
  const n = e.closest(Od);
  return vn(n) ? n : vn(e) ? e : null;
}
function Hd(t) {
  return bo.get(t);
}
function _d() {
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
function Li(t) {
  let e = t ? Hd(t) : void 0;
  if (e || (e = _d(), t && bo.set(t, e)), !t || typeof t.addEventListener != "function" || e.installed) return e;
  e.installed = !0;
  const n = (a) => ({
    el: a,
    seq: ++e.seq,
    ...Ci(a)
  }), r = (a) => {
    e.lastRestore = null;
    const l = Kd(a.target);
    e.pointer = l ? n(l) : null;
  }, i = (a) => {
    const l = a.target;
    vn(l) && l !== t.body && (e.lastRestore = null, e.focused = n(l));
  }, o = () => jd(t);
  t.addEventListener("pointerdown", r, !0), t.addEventListener("click", r, !0), t.addEventListener("focusin", i, !0);
  const s = t.defaultView;
  return s == null || s.addEventListener("pagehide", o), s == null || s.addEventListener("beforeunload", o), e.cleanup = () => {
    t.removeEventListener("pointerdown", r, !0), t.removeEventListener("click", r, !0), t.removeEventListener("focusin", i, !0), s == null || s.removeEventListener("pagehide", o), s == null || s.removeEventListener("beforeunload", o);
  }, e;
}
function jd(t) {
  var n;
  if (!t) return;
  const e = bo.get(t);
  if (e)
    try {
      (n = e.cleanup) == null || n.call(e);
    } finally {
      e.cleanup = null, e.installed = !1, e.pointer = null, e.focused = null, e.lastRestore = null, bo.delete(t);
    }
}
typeof document < "u" && Li(document);
function Wd(t, e) {
  var d, f;
  const n = Li(t), r = (h) => vn(h) && vn(e) && e.contains(h), i = vn(t.activeElement) && !r(t.activeElement) ? t.activeElement : null, o = i && Un(i) ? i : null, s = i ? ((d = n.focused) == null ? void 0 : d.el) === i ? n.focused.seq : ((f = n.pointer) == null ? void 0 : f.el) === i ? n.pointer.seq : 0 : 0, a = [n.pointer, n.focused].filter((h) => !!h && !r(h.el)).sort((h, m) => m.seq - h.seq)[0];
  let l = null, c = [], u = [];
  return a && a.seq > s ? Un(a.el) ? (l = a.el, { next: c, prev: u } = Ci(l)) : (c = a.next, u = a.prev) : o ? (l = o, { next: c, prev: u } = Ci(l)) : a && (c = a.next, u = a.prev), { doc: t, opener: l, next: c, prev: u, openSeq: ++n.openSeq };
}
function qd(t, e) {
  const n = t.doc, r = Li(n), i = vn(n.activeElement) ? n.activeElement : null, o = !!i && xo(e) && e.contains(i), s = i && !o && Un(i) ? i : null;
  if (s) {
    const f = r.lastRestore;
    if (!(!!f && f.el === s && t.openSeq < f.openSeq)) return "kept";
  }
  const a = (f) => (r.lastRestore = { el: f, openSeq: t.openSeq }, "restored");
  if (fr(t.opener, n)) return a(t.opener);
  for (const f of t.next)
    if (fr(f, n)) return a(f);
  for (const f of t.prev)
    if (fr(f, n)) return a(f);
  const l = Array.from(n.querySelectorAll(zd)).filter((f) => vn(f) && f.getAttribute("data-state") === "open" && !!f.ownerDocument && f.ownerDocument === n), c = l[l.length - 1] ?? null;
  if (c) {
    const f = Array.from(c.querySelectorAll(us)).find(Un) ?? null;
    if (fr(f, n)) return a(f);
    if (Un(c) && fr(c, n)) return a(c);
  }
  const u = n.querySelector('main, [role="main"]');
  if (vn(u) && Un(u)) {
    if (fr(u, n)) return a(u);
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
  const d = Array.from(n.querySelectorAll(us)).find(Un) ?? null;
  return fr(d, n) ? a(d) : "none";
}
const Is = Hn(null), Vd = Is.Provider;
function Yd({ value: t, children: e }) {
  return t != null && t.document && Li(t.document), /* @__PURE__ */ p(Vd, { value: t, children: e });
}
const jv = Object.assign(Is, {
  Provider: Yd
});
function $s() {
  const t = Kn(Is);
  return t != null && t.document && Li(t.document), t;
}
function Ar() {
  const t = $s();
  return t ? t.document.body : null;
}
function zi() {
  const t = $s();
  return t ? t.document : typeof document < "u" ? document : null;
}
function Oi() {
  return $s() ?? (typeof window < "u" ? window : null);
}
const li = typeof window < "u", ot = li && window.matchMedia("(pointer: coarse)").matches, Ud = li && (window.matchMedia("(any-pointer: coarse)").matches || navigator.maxTouchPoints > 0);
function Wv() {
  return li && window.matchMedia("(max-width: 600px)").matches;
}
let zo = 0.5;
const Ni = /* @__PURE__ */ new Set();
function qv(t) {
  zo = Math.max(0, Math.min(1, t)), Ni.forEach((e) => e());
}
function Il() {
  return zo;
}
function Vv() {
  const [, t] = ae(0);
  return de(() => {
    const e = () => t((n) => n + 1);
    return Ni.add(e), () => {
      Ni.delete(e);
    };
  }, []), ot && zo > 0;
}
function kt() {
  const [, t] = ae(0);
  return de(() => {
    const e = () => t((n) => n + 1);
    return Ni.add(e), () => {
      Ni.delete(e);
    };
  }, []), zo;
}
function re(t, e, n) {
  return ot ? Math.round(t + (e - t) * n) : t;
}
function ar(t, e) {
  const n = kt();
  return ot && n > 0 ? {
    padding: `${re(t.py, e.py, n)}px ${re(t.px, e.px, n)}px`,
    fontSize: `${re(t.fs, e.fs, n)}px`
  } : { padding: `${t.py}px ${t.px}px`, fontSize: `${t.fs}px` };
}
function Fi() {
  const t = kt(), e = ot && t > 0;
  return {
    box: e ? re(28, 36, t) : 20,
    icon: e ? re(16, 20, t) : 14
  };
}
function ds(t) {
  return t === "touch" || t === "pen";
}
let _r = null;
const fs = /* @__PURE__ */ new Set();
li && window.addEventListener("pointerdown", (t) => {
  _r = t.pointerType, fs.forEach((e) => e());
}, !0);
function Yv() {
  return _r;
}
function Gd() {
  const [, t] = ae(0), e = N(_r);
  return de(() => {
    const n = () => {
      e.current !== _r && (e.current = _r, t((r) => r + 1));
    };
    return fs.add(n), () => {
      fs.delete(n);
    };
  }, []), _r;
}
const $l = ["(any-hover: hover)", "(any-pointer: fine)"];
function Dl() {
  return li ? $l.some((t) => window.matchMedia(t).matches) : !1;
}
let wo = Dl();
const hs = /* @__PURE__ */ new Set();
function Ca(t) {
  wo !== t && (wo = t, hs.forEach((e) => e()));
}
var kl;
if (li) {
  const t = () => Ca(Dl());
  for (const s of $l) {
    const a = window.matchMedia(s);
    (kl = a.addEventListener) == null || kl.call(a, "change", t);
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
function Uv() {
  return wo;
}
function Gv() {
  const [, t] = ae(0);
  return de(() => {
    const e = () => t((n) => n + 1);
    return hs.add(e), () => {
      hs.delete(e);
    };
  }, []), wo;
}
const on = 220, cr = "cubic-bezier(0.32, 0.72, 0, 1)", Ds = 170, Ps = 0.94;
function Pl(t, e) {
  return `translate(${e.left - t.left}px, ${e.top - t.top}px) scale(${e.width / t.width}, ${e.height / t.height})`;
}
function Ur(t) {
  return t === !1 || typeof window > "u" ? !1 : !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
function ko(t, e, n, r) {
  const i = ++t.current, o = e.getBoundingClientRect();
  e.style.transition = "none", e.style.transform = Pl(o, n), e.style.transformOrigin = "0 0", e.getBoundingClientRect(), requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      t.current === i && (e.style.transition = `transform ${on}ms ${cr}, opacity 180ms ease`, e.style.transform = "none", window.setTimeout(() => {
        t.current === i && (e.style.transition = "", e.style.transform = "", e.style.transformOrigin = "", r == null || r());
      }, on + 80));
    });
  });
}
function Ll(t, e) {
  const n = e.left + e.width / 2, r = e.top + e.height / 2;
  return {
    x: n < t.left ? 0 : n > t.left + t.width ? 1 : 0.5,
    y: r < t.top ? 0 : r > t.top + t.height ? 1 : 0.5
  };
}
function zl(t, e) {
  const n = (e == null ? void 0 : e()) ?? null;
  if (!n) return { x: 0.5, y: 0.5 };
  const r = t.getBoundingClientRect();
  return Ll({ left: r.left, top: r.top, width: r.width, height: r.height }, n);
}
function Jd(t, e, n, r) {
  const i = ++t.current;
  e.style.visibility = "", e.style.pointerEvents = "", e.style.transition = "none", e.style.transformOrigin = "50% 50%", e.style.transform = `scale(${Ps})`, e.style.opacity = "0", e.getBoundingClientRect(), requestAnimationFrame(() => {
    t.current === i && requestAnimationFrame(() => {
      if (t.current !== i) return;
      const o = zl(e, n);
      e.style.transformOrigin = `${o.x * 100}% ${o.y * 100}%`, e.style.transition = `transform ${on}ms ${cr}, opacity ${Ds}ms ease`, e.style.transform = "none", e.style.opacity = "", window.setTimeout(() => {
        t.current === i && (e.style.transition = "", e.style.transform = "", e.style.transformOrigin = "", e.style.opacity = "", r == null || r());
      }, on + 60);
    });
  });
}
function Xd(t, e, n, r) {
  const i = ++t.current, o = { transition: e.style.transition, transform: e.style.transform, transformOrigin: e.style.transformOrigin, opacity: e.style.opacity, pointerEvents: e.style.pointerEvents, visibility: e.style.visibility }, s = zl(e, n);
  e.style.transition = `transform ${on}ms ${cr}, opacity ${Ds}ms ease`, e.style.transformOrigin = `${s.x * 100}% ${s.y * 100}%`, e.style.transform = `scale(${Ps})`, e.style.opacity = "0", e.style.pointerEvents = "none", window.setTimeout(() => {
    t.current === i && (e.style.visibility = "hidden", r == null || r(), requestAnimationFrame(() => {
      t.current !== i || e.isConnected || (e.style.transition = o.transition, e.style.transform = o.transform, e.style.transformOrigin = o.transformOrigin, e.style.opacity = o.opacity, e.style.pointerEvents = o.pointerEvents, e.style.visibility = o.visibility);
    }));
  }, on + 60);
}
function Qd(t, e, n) {
  const r = t.cloneNode(!0), i = t.getBoundingClientRect(), o = i.width > 0 || i.height > 0 ? i : n ?? i;
  r.setAttribute("data-morph-clone", ""), r.setAttribute("aria-hidden", "true"), r.style.pointerEvents = "none", r.style.position = "fixed", r.style.left = `${o.left}px`, r.style.top = `${o.top}px`, r.style.margin = "0", r.style.visibility = "visible", r.style.transition = "none";
  const s = (e == null ? void 0 : e()) ?? null, a = s ? Ll({ left: o.left, top: o.top, width: o.width, height: o.height }, s) : { x: 0.5, y: 0.5 };
  r.style.transformOrigin = `${a.x * 100}% ${a.y * 100}%`, t.ownerDocument.body.appendChild(r), r.getBoundingClientRect(), requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      r.isConnected && (r.style.transition = `transform ${on}ms ${cr}, opacity ${Ds}ms ease`, r.style.transform = `scale(${Ps})`, r.style.opacity = "0", window.setTimeout(() => {
        r.isConnected && r.remove();
      }, on + 60));
    });
  });
}
function Bi(t) {
  const e = N(null), [n, r] = ae(!1), i = N(null), o = N(0), s = ee((m) => {
    if (t.ref && (t.ref.current = m), m) {
      o.current = 0, e.current = m;
      const y = m.getBoundingClientRect();
      (y.width > 0 || y.height > 0) && (i.current = { left: y.left, top: y.top, width: y.width, height: y.height }), r(!0);
      return;
    }
    const g = e.current, b = ++o.current;
    queueMicrotask(() => {
      b === o.current && e.current === g && (e.current = null, r(!1), !(!g || !t.cloneOnUnmount || !l.current) && g.style.visibility !== "hidden" && Ur(f.current) && Qd(g, u.current, i.current));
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
  return ct(() => {
    if (!n || !l.current || !Ur(f.current)) return;
    const m = e.current;
    m && Jd(h, m, u.current);
  }, [n, t.visible]), de(() => {
    if (!n || !l.current) return;
    let m = 0;
    const g = () => {
      m = 0, a(), m = requestAnimationFrame(g);
    };
    return m = requestAnimationFrame(g), () => {
      m && cancelAnimationFrame(m);
    };
  }, [n, a]), ct(() => {
    var b;
    const m = c.current;
    if (c.current = t.visible, t.visible || !m) return;
    const g = e.current;
    if (!g || !Ur(f.current)) {
      (b = d.current) == null || b.call(d);
      return;
    }
    Xd(h, g, u.current, () => {
      var y;
      return (y = d.current) == null ? void 0 : y.call(d);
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
function Zd(t) {
  const e = t.visualViewport;
  return e ? { x: e.offsetLeft, y: e.offsetTop, width: e.width, height: e.height } : { x: 0, y: 0, width: t.innerWidth, height: t.innerHeight };
}
function Xi(t, e) {
  const n = getComputedStyle(t.documentElement).getPropertyValue(e).trim(), r = Number.parseFloat(n);
  return Number.isFinite(r) ? r : 0;
}
function ef(t) {
  return t ? {
    left: Xi(t, "--ui-safe-area-left"),
    right: Xi(t, "--ui-safe-area-right"),
    top: Xi(t, "--ui-safe-area-top"),
    bottom: Xi(t, "--ui-safe-area-bottom")
  } : { left: 0, right: 0, top: 0, bottom: 0 };
}
function tf(t, e, n, r = 1) {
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
function Sr(t) {
  var o;
  const e = Zd(t), n = { x: 0, y: 0, width: t.innerWidth, height: t.innerHeight }, r = ef(t.document), i = typeof ((o = t.visualViewport) == null ? void 0 : o.scale) == "number" && t.visualViewport.scale > 0 ? t.visualViewport.scale : 1;
  return tf(e, n, r, i);
}
function Ol(t) {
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
function nf(t, e) {
  const n = xi.get(t);
  if (!n) return;
  n.raf = 0;
  const r = Sr(t), i = Ol(r);
  if (i !== n.lastKey) {
    n.lastKey = i;
    for (const o of [...e]) o(r);
  }
}
function rf(t) {
  const e = /* @__PURE__ */ new Set(), n = Sr(t), r = {
    refs: 0,
    callbacks: e,
    lastKey: Ol(n),
    raf: 0,
    cleanup: () => {
    }
  }, i = () => {
    if (r.raf) return;
    const a = typeof t.requestAnimationFrame == "function" ? t.requestAnimationFrame.bind(t) : (l) => setTimeout(() => l(Date.now()), 0);
    r.raf = a(() => nf(t, e));
  }, o = t.visualViewport, s = t.document;
  return o == null || o.addEventListener("resize", i), o == null || o.addEventListener("scroll", i), t.addEventListener("resize", i), t.addEventListener("orientationchange", i), t.addEventListener("pageshow", i), s == null || s.addEventListener("focusin", i, !0), s == null || s.addEventListener("focusout", i, !0), r.cleanup = () => {
    o == null || o.removeEventListener("resize", i), o == null || o.removeEventListener("scroll", i), t.removeEventListener("resize", i), t.removeEventListener("orientationchange", i), t.removeEventListener("pageshow", i), s == null || s.removeEventListener("focusin", i, !0), s == null || s.removeEventListener("focusout", i, !0), r.raf && (typeof t.cancelAnimationFrame == "function" ? t.cancelAnimationFrame(r.raf) : clearTimeout(r.raf));
  }, xi.set(t, r), r;
}
function Fl(t, e) {
  let n = xi.get(t);
  return n || (n = rf(t)), n.refs += 1, n.callbacks.add(e), e(Sr(t)), () => {
    const r = xi.get(t);
    r && (r.callbacks.delete(e), r.refs = Math.max(0, r.refs - 1), !(r.refs > 0) && (r.cleanup(), xi.delete(t)));
  };
}
const of = 384;
function Ls({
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
  const u = Oi(), d = N(u);
  d.current = u;
  const f = N(c);
  f.current = c, ct(() => {
    if (!n) return;
    let h = 0, m = !1;
    const g = () => {
      h || (h = requestAnimationFrame(b));
    }, b = () => {
      if (h = 0, m) return;
      const D = d.current, E = t.current, w = e.current;
      if (!D || !E || !w || !w.isConnected) return;
      const T = (r == null ? void 0 : r.current) ?? w, R = Sr(D).usable, P = a ?? Number.POSITIVE_INFINITY, q = Math.min(l, P), V = Math.max(0, w.offsetHeight - T.offsetHeight), W = Math.max(q, Math.ceil(T.scrollHeight + V)), G = Math.min(W, P);
      w.style.maxHeight = `${G}px`;
      let J = G;
      const U = i == null ? void 0 : i.current;
      pd(U ? {
        getBoundingClientRect: () => ({
          left: U.left,
          top: U.top,
          width: U.width,
          height: U.height,
          right: U.left + U.width,
          bottom: U.top + U.height,
          x: U.left,
          y: U.top,
          toJSON: () => {
          }
        })
      } : E, w, {
        strategy: "fixed",
        placement: "bottom-start",
        middleware: [
          El(o),
          Tl({ boundary: R, padding: s, fallbackStrategy: "bestFit" }),
          Al({ boundary: R, padding: s, mainAxis: !1 }),
          md({
            boundary: R,
            padding: s,
            apply({ availableHeight: fe }) {
              J = Math.max(q, Math.floor(Math.min(P, fe))), w.style.maxHeight = `${J}px`;
            }
          })
        ]
      }).then(({ x: fe, y: me, placement: I }) => {
        m || !Number.isFinite(fe) || !Number.isFinite(me) || f.current({
          top: Math.round(me),
          left: Math.round(fe),
          maxH: J,
          side: I.startsWith("top") ? "top" : "bottom",
          ready: !0
        });
      });
    };
    b();
    const y = d.current, x = (y == null ? void 0 : y.document) ?? null, k = (D) => {
      const E = D ?? (y ? Sr(y) : null);
      E && E.scale > 1 || g();
    }, S = (D) => {
      var w, T;
      const E = D.target;
      E && ((w = e.current) != null && w.contains(E) || (T = r == null ? void 0 : r.current) != null && T.contains(E)) || g();
    }, C = y ? Fl(y, k) : () => {
    };
    x == null || x.addEventListener("scroll", S, { capture: !0, passive: !0 });
    let M = null;
    return typeof ResizeObserver < "u" && (M = new ResizeObserver(() => g()), t.current && M.observe(t.current), e.current && M.observe(e.current), r != null && r.current && M.observe(r.current)), () => {
      m = !0, h && cancelAnimationFrame(h), C(), x == null || x.removeEventListener("scroll", S, { capture: !0 }), M == null || M.disconnect();
    };
  }, [n, t, e, r, i, o, s, a, l]);
}
const sf = 14, af = 900, Bl = 1e3;
let Br = { at: 0, target: null, x: 0, y: 0 };
typeof document < "u" && document.addEventListener("pointerdown", (t) => {
  Br = { at: Date.now(), target: t.target, x: t.clientX, y: t.clientY };
}, !0);
const lf = 12;
function Kl(t, e) {
  const n = Date.now() - Br.at < Bl, r = Math.hypot(e.clientX - Br.x, e.clientY - Br.y) <= lf, i = !!Br.target && t.contains(Br.target);
  return ot && n && r && !i;
}
function Hl() {
  const t = N(!1);
  return { onClick: (r) => {
    const i = r.currentTarget;
    t.current = !!i && Kl(i, r);
  }, takeGhost: () => {
    const r = t.current;
    return t.current = !1, r;
  } };
}
function Oo(t, e = !1) {
  const n = Hl(), r = N(null), i = N(0), o = (u, d, f) => {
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
    !ot || e || u.pointerType !== "touch" || (r.current = { x: u.clientX, y: u.clientY, t: Date.now(), doc: u.currentTarget.ownerDocument });
  }, a = (u) => {
    if (!ot || e || u.pointerType !== "touch") return;
    const d = r.current;
    if (r.current = null, !d) return;
    if (Math.hypot(u.clientX - d.x, u.clientY - d.y) > sf) {
      o(d.doc, u.clientX, u.clientY);
      return;
    }
    if (Date.now() - d.t > af) return;
    i.current = Date.now();
    const f = u.currentTarget;
    t(), f.click(), o(d.doc, u.clientX, u.clientY);
  }, l = () => {
    r.current = null;
  }, c = () => Date.now() - i.current < Bl;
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
function _l(t) {
  return zr == null || zr(), zr = t, () => {
    zr === t && (zr = null);
  };
}
const jl = Hn(null);
function zs(t, e) {
  const n = t.mode ?? (e == null ? void 0 : e.mode) ?? "dark", r = t.surface ?? (e == null ? void 0 : e.surface) ?? "neutral", i = t.context ?? (e == null ? void 0 : e.context) ?? "surface", o = t.accent ?? (e == null ? void 0 : e.identityAccent) ?? "zinc", s = t.accent !== void 0 && t.surface === void 0 && t.context === void 0;
  return { mode: n, accent: i === "chrome" || r === "accent" || s ? o : "zinc", identityAccent: o, surface: r, context: i };
}
function Os({ theme: t, children: e }) {
  return /* @__PURE__ */ p(jl.Provider, { value: t, children: e });
}
function Jv({ mode: t, accent: e, surface: n, context: r, children: i }) {
  const o = en();
  return /* @__PURE__ */ p(Os, { theme: zs({ mode: t, accent: e, surface: n, context: r }, o), children: i });
}
function Xv({ mode: t, accent: e, surface: n, context: r, children: i, className: o, style: s }) {
  const a = en(), l = zs({ mode: t, accent: e, surface: n, context: r }, a);
  return /* @__PURE__ */ p(Os, { theme: l, children: /* @__PURE__ */ p(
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
  return Kn(jl);
}
function Ki(t, e = "dark") {
  return t ? t.context === "surface" ? t.mode : t.mode === "light" ? "light" : t.accent === "emerald" ? "emerald" : t.accent === "blue" ? "blue" : "dark" : e;
}
function Wl(t, e) {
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
function cf(t, e = "light") {
  return (t == null ? void 0 : t.mode) ?? e;
}
function uf(t) {
  return !t || t.context !== "chrome" && t.surface !== "accent" ? !1 : t.accent === "emerald" ? "emerald" : t.accent === "blue";
}
function df(t) {
  const n = t.getBoundingClientRect().top + t.clientTop;
  return { top: n, bottom: n + t.clientHeight };
}
function ff(t, e, n, r) {
  let i = e;
  const o = t.querySelectorAll("[data-sticky-header], [data-submenu-back]");
  for (const s of o) {
    if (s === r || s.contains(r) || r.contains(s) || getComputedStyle(s).position !== "sticky") continue;
    const a = s.getBoundingClientRect();
    a.width <= 0 || a.height <= 0 || a.top <= e + 1 && a.bottom > e && (i = Math.max(i, Math.min(a.bottom, n)));
  }
  return i;
}
function hf(t, e) {
  const n = t.closest("[data-sticky-header]");
  return !n || !e.contains(n) ? null : getComputedStyle(n).position === "sticky" ? n : null;
}
function pf(t) {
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
function Qn(t, e = "nearest", n) {
  var b;
  if (!t) return;
  const r = t.ownerDocument.defaultView;
  if (r && typeof ((b = r.visualViewport) == null ? void 0 : b.scale) == "number" && r.visualViewport.scale > 1) return;
  const i = n ?? pf(t);
  if (!i || !i.contains(t)) return;
  const o = df(i), s = hf(t, i), a = () => s ? o.top : ff(i, o.top, o.bottom, t);
  if (e === "center") {
    const y = t.getBoundingClientRect();
    i.scrollTop += y.top + y.height / 2 - (o.top + (o.bottom - o.top) / 2);
    for (let x = 0; x < 3; x++) {
      const k = t.getBoundingClientRect(), S = a();
      if (k.top < S - 0.5) i.scrollTop -= S - k.top;
      else if (k.bottom > o.bottom + 0.5) i.scrollTop += k.bottom - o.bottom;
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
function ql({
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
  return ct(() => {
    if (!t) {
      s.current = !1, a.current = !1, o.current = !1;
      return;
    }
    if (s.current) return;
    s.current = !0;
    const { row: u, scroller: d, block: f } = l.current, h = u();
    h && (Qn(h, f, (d == null ? void 0 : d()) ?? null), a.current = !0);
  }, [t]), de(() => {
    if (!t || i !== !0 || !a.current) return;
    const u = requestAnimationFrame(() => {
      if (!a.current || (a.current = !1, o.current)) return;
      const { row: d, scroller: f } = l.current;
      Qn(d(), "nearest", (f == null ? void 0 : f()) ?? null);
    });
    return () => cancelAnimationFrame(u);
  }, [t, i]), { engagedRef: o, engage: c };
}
const Vl = "[data-sticky-header]";
function mf(t) {
  const e = t.querySelectorAll(Vl);
  if (e.length === 0) return;
  const n = getComputedStyle(t), r = t.getBoundingClientRect().top + t.clientTop + (parseFloat(n.paddingTop) || 0), i = t.scrollTop > 0;
  let o = null;
  for (const s of e) {
    const a = getComputedStyle(s), l = r + (parseFloat(a.top) || 0), c = s.getBoundingClientRect();
    i && a.position === "sticky" && c.width > 0 && c.height > 0 && c.top <= l + 1 ? (o && o.removeAttribute("data-stuck"), o = s) : s.removeAttribute("data-stuck");
  }
  o && o.setAttribute("data-stuck", "");
}
function Fs(t) {
  const e = () => mf(t);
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
    for (const s of t.querySelectorAll(`${Vl}[data-stuck]`))
      s.removeAttribute("data-stuck");
  };
}
const gf = [];
function gn(t, e) {
  const n = /* @__PURE__ */ new Map();
  e.forEach((s, a) => n.set(s, a));
  const r = [], i = [], o = /* @__PURE__ */ new Set();
  for (const s of t)
    o.has(s) || (o.add(s), n.has(s) ? r.push(s) : i.push(s));
  return r.sort((s, a) => n.get(s) - n.get(a)), [...r, ...i];
}
function rr(t, e) {
  if (t.length !== e.length) return !1;
  const n = new Set(t);
  return e.every((r) => n.has(r));
}
function yf(t, e, n, r = {}) {
  var o;
  const i = gn(t, n);
  return (o = r.disabledIds) != null && o.includes(e) ? i : i.includes(e) ? i.filter((s) => s !== e) : r.max !== void 0 && i.length >= r.max ? i : gn([...i, e], n);
}
function Na(t, e, n, r, i = {}) {
  const o = gn(t, r), s = new Set(e);
  if (!n) return o.filter((d) => !s.has(d));
  const a = new Set(r), l = new Set(i.disabledIds ?? []), c = i.max === void 0 ? 1 / 0 : Math.max(0, i.max - o.length), u = gn([...s], r).filter((d) => a.has(d) && !o.includes(d) && !l.has(d)).slice(0, c);
  return u.length === 0 ? o : gn([...o, ...u], r);
}
function Ma(t, e) {
  if (e.length === 0) return "none";
  const n = new Set(t), r = e.reduce((i, o) => i + (n.has(o) ? 1 : 0), 0);
  return r === 0 ? "none" : r === e.length ? "all" : "some";
}
function vf(t, e, n) {
  if (!n) return 0;
  const r = new Set(e), i = new Set(n);
  return t.reduce((o, s) => o + (r.has(s) && !i.has(s) ? 1 : 0), 0);
}
function Yl(t) {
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
  } = t, [f, h] = ae(() => gn(n, r)), m = We(() => new Set(s ?? []), [s]), g = We(() => new Set(f), [f]), b = o !== void 0 && f.length >= o, y = !rr(f, n), x = ee((T) => {
    if (m.has(T)) return;
    const R = g.has(T), P = yf(f, T, r, { max: o, disabledIds: s });
    rr(P, f) || (h(P), d == null || d(P), u == null || u(T, !R));
  }, [f, g, m, r, o, s, u, d]), k = ee((T) => {
    const R = T.filter((V) => !m.has(V)), P = Ma(f, R), q = Na(f, R, P !== "all", r, { max: o, disabledIds: s });
    rr(q, f) || (h(q), d == null || d(q));
  }, [f, m, r, o, s, d]), S = ee((T, R = i ?? r) => {
    const P = Na(f, R, T, r, { max: o, disabledIds: s });
    rr(P, f) || (h(P), d == null || d(P));
  }, [f, i, r, o, s, d]), C = ee(() => {
    f.length !== 0 && (h([]), d == null || d([]));
  }, [f, d]), M = ee((T) => {
    h(gn(T ?? n, r));
  }, [n, r]), D = ee(() => !c || rr(f, n) ? !1 : (c(gn(f, r)), !0), [c, f, n, r]), E = ee(() => !l || rr(f, n) ? !1 : (l(gn(f, r)), !0), [l, f, n, r]), w = ee((T) => Ma(f, T), [f]);
  return {
    mode: e,
    indicator: a,
    draft: f,
    count: f.length,
    max: o,
    atMax: b,
    dirty: y,
    hiddenCount: vf(f, r, i),
    isSelected: (T) => g.has(T),
    isDisabled: (T) => m.has(T),
    canToggle: (T) => !m.has(T) && (g.has(T) || !b),
    toggle: x,
    toggleGroup: k,
    setAll: S,
    clear: C,
    reset: M,
    commit: D,
    flush: E,
    cancel: M,
    groupState: w
  };
}
const Ul = Hn(null), bf = () => Kn(Ul), Gl = gf;
function Bs({ checked: t, size: e, tone: n = "accent", indeterminate: r = !1 }) {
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
function Jl({ checked: t, onChange: e, disabled: n = !1, label: r, id: i, className: o = "", labelClassName: s = "", theme: a, variant: l = "pill", tone: c = "accent", block: u = !1 }) {
  const d = l !== "plain", f = kt(), h = re(16, 20, f), m = re(12, 14, f), g = re(12, 14, f), b = re(12, 16, f), y = re(10, 12, f), x = re(8, 10, f);
  return /* @__PURE__ */ A(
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
        d ? /* @__PURE__ */ p(Bs, { checked: t, size: h, tone: c }) : /* @__PURE__ */ p("span", { className: "ui-checkbox-box", style: { width: h, height: h }, "aria-hidden": !0, children: t && /* @__PURE__ */ p("svg", { viewBox: "0 0 12 12", fill: "none", style: { width: m, height: m }, "aria-hidden": !0, children: /* @__PURE__ */ p("path", { d: "M2 6.5 L5 9.5 L10 3", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" }) }) }),
        r != null && /* @__PURE__ */ p("span", { className: `ui-checkbox-label ${s}`, style: { fontSize: g }, children: r })
      ]
    }
  );
}
const Ea = "transition-[grid-template-columns] ease-out duration-150 motion-reduce:transition-none", xf = "group-focus-visible:grid-cols-[1fr] group-data-[state=open]:grid-cols-[1fr] fine:group-hover:grid-cols-[1fr] fine:group-active:grid-cols-[1fr]", wf = "group-focus-visible:grid-cols-[0fr] group-data-[state=open]:grid-cols-[0fr] fine:group-hover:grid-cols-[0fr] fine:group-active:grid-cols-[0fr]", kf = "group-focus-visible:opacity-100 group-data-[state=open]:opacity-100 fine:group-hover:opacity-100 fine:group-active:opacity-100", Sf = "group-hover:grid-cols-[1fr] group-focus-visible:grid-cols-[1fr] group-active:grid-cols-[1fr] group-data-[state=open]:grid-cols-[1fr]", Cf = "group-hover:grid-cols-[0fr] group-focus-visible:grid-cols-[0fr] group-active:grid-cols-[0fr] group-data-[state=open]:grid-cols-[0fr]", Nf = "group-hover:opacity-100 group-focus-visible:opacity-100 group-active:opacity-100 group-data-[state=open]:opacity-100";
function Mf(t) {
  if (!Mt.isValidElement(t)) return String(t ?? "");
  const e = t.type, n = typeof e == "string" ? e : e.displayName || e.name || "icon", r = t.props;
  return `${n}|${r.className ?? ""}|${r.size ?? ""}`;
}
function Xl({ icon: t, collapse: e = !1, iconWithLabel: n = !0, active: r = !1, gap: i = 6, reserve: o, roll: s = "up", coarseReveal: a = !1, children: l }) {
  const c = !!t, u = a && ot, d = u ? " delay-200" : "", f = u ? Sf : xf, h = u ? Cf : wf, m = u ? Nf : kf, g = c && !n, b = !!e, y = r || !b, x = !g || b && !r, k = Mf(t), [S, C] = ae({ sig: k, node: t }), [M, D] = ae(null);
  k !== S.sig && (C({ sig: k, node: t }), D(S.node)), de(() => {
    if (M == null) return;
    const w = window.setTimeout(() => D(null), 200);
    return () => window.clearTimeout(w);
  }, [M]);
  const E = M == null ? t : /* @__PURE__ */ A("span", { className: "relative inline-flex items-center justify-center overflow-hidden", children: [
    /* @__PURE__ */ p("span", { "aria-hidden": !0, className: `ui-icon-roll-out${s === "down" ? "-down" : ""} absolute inset-0 inline-flex items-center justify-center`, children: M }, `out:${S.sig}`),
    /* @__PURE__ */ p("span", { className: `ui-icon-roll-in${s === "down" ? "-down" : ""} inline-flex items-center justify-center`, children: t }, `in:${k}`)
  ] });
  return c ? /* @__PURE__ */ A(Tt, { children: [
    g ? /* @__PURE__ */ p("span", { "data-kit-icon": !0, className: `grid min-w-0 ${Ea}${d} ${x ? `grid-cols-[1fr] ${h}` : "grid-cols-[0fr]"}`, children: /* @__PURE__ */ p("span", { className: "inline-flex min-w-0 items-center overflow-hidden", children: E }) }) : /* @__PURE__ */ p("span", { "data-kit-icon": !0, className: "shrink-0 inline-flex items-center justify-center", children: E }),
    /* @__PURE__ */ p("span", { "data-kit-label": !0, className: `grid min-w-0 ${Ea}${d} ${y ? "grid-cols-[1fr]" : `grid-cols-[0fr] ${f}`}`, children: /* @__PURE__ */ p("span", { className: "min-w-0 overflow-hidden", children: /* @__PURE__ */ p(
      "span",
      {
        className: `flex min-w-0 items-center whitespace-nowrap transition-[opacity,padding-left] duration-100 group-hover:duration-150 motion-reduce:transition-none ${y ? "opacity-100" : `opacity-0 ${m}`} ${g ? `pl-[var(--kit-collapse-gap)] group-focus-visible:pl-0! group-data-[state=open]:pl-0! ${u ? "group-hover:pl-0! group-active:pl-0!" : "fine:group-hover:pl-0! fine:group-active:pl-0!"} ${y ? "pl-0!" : ""}` : ""}`,
        style: g ? { "--kit-collapse-gap": `${i}px` } : { paddingLeft: i },
        children: o ? /* @__PURE__ */ A("span", { className: "inline-grid min-w-0", children: [
          /* @__PURE__ */ p("span", { "aria-hidden": !0, className: "invisible col-start-1 row-start-1 whitespace-nowrap", children: o }),
          /* @__PURE__ */ p("span", { className: "col-start-1 row-start-1", children: l })
        ] }) : l
      }
    ) }) })
  ] }) : /* @__PURE__ */ p(Tt, { children: l });
}
const Qv = {
  light: { plain: "bg-zinc-950", blue: "bg-[var(--ui-tab-pill-accent)]", emerald: "bg-[var(--ui-tab-pill-accent)]" },
  dark: { plain: "bg-white", blue: "bg-[var(--ui-tab-pill-accent)]", emerald: "bg-[var(--ui-tab-pill-accent)]" }
};
function jt({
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
  onPointerDown: k,
  onPointerUp: S,
  onPointerCancel: C,
  disabled: M,
  ...D
}) {
  const E = en(), w = e ?? (E == null ? void 0 : E.mode) ?? "light", T = n ?? uf(E), R = ar({ px: 10, py: 6, fs: 12 }, { px: 14, py: 9, fs: 14 }), P = ar({ px: 12, py: 6, fs: 12 }, { px: 16, py: 9, fs: 14 }), q = ar({ px: 12, py: 6, fs: 12 }, { px: 16, py: 10, fs: 14 }), V = "", W = "", G = `${a ? "ui-reveal " : ""}ui-press inline-flex items-center font-semibold transition-colors cursor-pointer select-none whitespace-nowrap disabled:opacity-40 disabled:cursor-not-allowed`, J = "rounded", U = "rounded-[var(--ui-radius-btn)]", se = {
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
  }, me = {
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
  }, Oe = { base: `${W} bg-[var(--ui-btn-solid-bg)] hover:bg-[var(--ui-btn-solid-hover-bg)] border border-[color:var(--ui-btn-solid-border)] hover:border-[color:var(--ui-btn-solid-hover-border)] text-[color:var(--ui-btn-solid-text)]`, open: "bg-[var(--ui-btn-solid-hover-bg)]!" }, Ke = {
    light: {
      subtle: { base: `${V} text-zinc-600 hover:bg-[var(--ui-btn-hover-bg)]`, open: "bg-[var(--ui-btn-hover-bg)]! text-zinc-900" },
      /* The primary fill is the identity header step, mode-independent (the
         app header is always dark chrome). Read from the `data-identity-accent`
         block the button carries, so a neutral modal keeps its project CTA. */
      primary: { base: `${W} bg-[var(--ui-btn-primary-bg)] hover:bg-[var(--ui-btn-primary-hover-bg)] text-white`, open: "bg-[var(--ui-btn-primary-hover-bg)]!" },
      solid: Oe,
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
      solid: Oe,
      outline: {
        base: `${V} text-zinc-300 shadow-[inset_0_0_0_1px_var(--ui-border-strong)] hover:bg-[var(--ui-btn-hover-bg)] hover:text-zinc-100`,
        open: "bg-[var(--ui-btn-hover-bg)]! text-zinc-100"
      },
      "danger-ghost": { base: `${V} text-red-400 hover:bg-rose-950/40`, open: "bg-rose-950/40!" }
    }
  }, Me = D["data-state"] === "open", le = Ke[w][t], ke = t === "primary" || t === "solid" ? P : t.startsWith("tab") ? q : R, Se = ot ? { padding: "8px 12px", fontSize: "14px", lineHeight: "20px", border: "1px solid transparent" } : { padding: "6px 8px", fontSize: "12px", lineHeight: "16px", border: "1px solid transparent" }, Te = re(6, 8, kt()), F = re(28, 40, kt()), Y = T === "emerald" ? "emerald" : T ? "blue" : null, j = n === "emerald" ? "emerald" : n ? "blue" : (E == null ? void 0 : E.identityAccent) ?? "zinc", he = "bg-[var(--ui-btn-active-bg)]! text-[color:var(--ui-btn-active-text)]!", be = {
    info: "bg-blue-600! hover:bg-blue-500! text-white!",
    success: "bg-emerald-600! hover:bg-emerald-500! text-white!",
    warning: "bg-amber-500! hover:bg-amber-400! text-zinc-950!",
    danger: "bg-rose-600! hover:bg-rose-500! text-white!"
  };
  let Fe;
  if (t === "tab") {
    const ce = se[w];
    Fe = `${J} ${r ? Y ? fe[Y].active : ce.active : Y ? fe[Y][w === "light" ? "inactiveLight" : "inactiveDark"] : ce.inactive}`;
  } else if (t === "tab-header") {
    const ce = Y ? r ? I[Y].active : I[Y].inactive : r ? me.active : me.inactive;
    Fe = `${J} ${ce} ${Me ? Y ? I[Y].open : me.open : ""}`;
  } else
    Fe = `${U} ${le.base} ${Me ? le.open : ""}`, r && (Fe = `${Fe} ${i === "neutral" ? he : be[i]}`);
  const Ce = !!d && !o, O = o ? { width: F, height: F, padding: 0, gap: 0 } : s === "minimal" ? { ...Se, gap: Ce ? 0 : Te } : { ...ke, gap: Ce ? 0 : Te }, xe = Oo(() => {
  }, M);
  return /* @__PURE__ */ p(
    "button",
    {
      type: b,
      "data-mode": w,
      "data-accent": E == null ? void 0 : E.accent,
      "data-surface": E == null ? void 0 : E.surface,
      "data-identity-accent": j,
      className: `${G} ${o ? "justify-center" : ""} ${Ce ? "group" : ""} ${Fe} ${g}`,
      "aria-pressed": r && !t.startsWith("tab") ? !0 : void 0,
      "data-active": r || void 0,
      style: O,
      disabled: M,
      onPointerDown: (ce) => {
        xe.onPointerDown(ce), k == null || k(ce);
      },
      onPointerUp: (ce) => {
        xe.onPointerUp(ce), S == null || S(ce);
      },
      onPointerCancel: (ce) => {
        xe.onPointerCancel(), C == null || C(ce);
      },
      onClick: (ce) => x == null ? void 0 : x(ce),
      ...D,
      children: o ? y : /* @__PURE__ */ p(
        Xl,
        {
          icon: d,
          collapse: f,
          iconWithLabel: h,
          coarseReveal: m,
          active: r && (t.startsWith("tab") || l),
          gap: Te,
          reserve: c,
          roll: u,
          children: y
        }
      )
    }
  );
}
function So({
  checked: t,
  indeterminate: e = !1,
  disabled: n = !1,
  indicator: r = "box",
  size: i,
  className: o = ""
}) {
  const s = kt(), a = i ?? re(14, 18, s);
  return r === "check" ? /* @__PURE__ */ p(
    "span",
    {
      "data-selection-check": "check",
      className: `inline-flex shrink-0 items-center justify-center ${n ? "opacity-40" : ""} ${o}`,
      style: { width: a, height: a },
      "aria-hidden": !0,
      children: e ? /* @__PURE__ */ p(Qu, { size: a, strokeWidth: 2.5, className: "text-[color:var(--ui-check-accent)]" }) : t ? /* @__PURE__ */ p(ur, { size: a, strokeWidth: 2.5, className: "text-[color:var(--ui-check-accent)]" }) : null
    }
  ) : /* @__PURE__ */ p(
    "span",
    {
      "data-selection-check": "box",
      className: `inline-flex shrink-0 items-center justify-center ${n ? "opacity-40" : ""} ${o}`,
      "aria-hidden": !0,
      children: /* @__PURE__ */ p(Bs, { checked: t, indeterminate: e, size: a })
    }
  );
}
function Ql({
  count: t,
  max: e,
  hiddenCount: n = 0,
  onClear: r,
  hero: i,
  clear: o = !0,
  theme: s,
  className: a = ""
}) {
  const l = kt(), c = re(10, 14, l), u = re(6, 9, l), d = re(11, 13, l), f = s === "light" ? "light" : "dark", h = s === "emerald" ? "emerald" : s === "blue" ? !0 : void 0, m = e !== void 0 ? `${t} of ${e} selected` : `${t} selected`;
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
          jt,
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
          jt,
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
function sn(t) {
  return !!t.isComposing || t.keyCode === 229;
}
function Jo(t) {
  return typeof t.pointerId == "number" ? t.pointerId : 0;
}
function Zl(t) {
  return t.pointerType !== "touch";
}
class Ef {
  constructor() {
    Ji(this, "coords", /* @__PURE__ */ new Map());
    Ji(this, "seed", null);
    Ji(this, "decisions", /* @__PURE__ */ new WeakMap());
  }
  /** Seed the baseline with the point of a deliberate trigger/context open. */
  seedAt(e) {
    this.seed = { x: e.x, y: e.y, pointerId: e.pointerId };
  }
  /** Record a pointerdown coordinate (a deliberate press, never a hover). */
  handleDown(e) {
    this.coords.set(Jo(e), { x: e.clientX, y: e.clientY });
  }
  /** Forget a cancelled pointer's baseline. */
  handleCancel(e) {
    this.coords.delete(Jo(e));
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
    if (!Zl(e)) return !1;
    const n = Jo(e), r = { x: e.clientX, y: e.clientY }, i = this.coords.get(n) ?? (this.seed && (this.seed.pointerId === void 0 || this.seed.pointerId === n) ? this.seed : void 0);
    if (this.coords.set(n, r), i) return i.x !== r.x || i.y !== r.y;
    const o = typeof e.movementX == "number" ? e.movementX : 0, s = typeof e.movementY == "number" ? e.movementY : 0;
    return o !== 0 || s !== 0;
  }
}
const ti = /* @__PURE__ */ new WeakMap(), Ks = /* @__PURE__ */ new WeakMap();
function Tf(t) {
  const e = new Ef(), n = Ks.get(t);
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
function Af(t) {
  const e = ti.get(t);
  if (e)
    return e.refs += 1, e;
  const n = Tf(t);
  return ti.set(t, n), n;
}
function Rf(t) {
  const e = ti.get(t);
  e && (e.refs -= 1, !(e.refs > 0) && (e.cleanup(), ti.delete(t), Ks.delete(t)));
}
function ec(t, e) {
  if (!t) return;
  const n = {
    x: e.clientX,
    y: e.clientY,
    ...typeof e.pointerId == "number" ? { pointerId: e.pointerId } : {}
  };
  Ks.set(t, n);
  const r = ti.get(t);
  r && r.guard.seedAt(n);
}
function Hi(t, e) {
  de(() => {
    if (t)
      return Af(t), () => Rf(t);
  }, [t]);
  const n = e == null ? void 0 : e.x, r = e == null ? void 0 : e.y;
  de(() => {
    !t || n === void 0 || r === void 0 || ec(t, { clientX: n, clientY: r });
  }, [t, n, r]);
}
function Fo(t) {
  const e = t, n = t.target, r = (n == null ? void 0 : n.ownerDocument) ?? (typeof document < "u" ? document : null);
  if (!r || !Zl(e)) return !1;
  const i = ti.get(r);
  if (i) return i.guard.acceptsMove(t);
  const o = typeof e.movementX == "number" ? e.movementX : 0, s = typeof e.movementY == "number" ? e.movementY : 0;
  return o !== 0 || s !== 0;
}
function If(t) {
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
function $f(t) {
  const e = If(t);
  if (!e) return !1;
  const r = e.getBoundingClientRect().top + e.clientTop, i = r + e.clientHeight, o = t.getBoundingClientRect();
  return o.top < r - 0.5 || o.bottom > i + 0.5;
}
function Hs(t) {
  var r;
  if (t.pointerType === "touch") return;
  const e = t.target, n = (r = e == null ? void 0 : e.closest) == null ? void 0 : r.call(e, '[role="menuitem"]');
  n && $f(n) && t.preventDefault();
}
const _s = Hn("dark"), js = () => Kn(_s), Ws = Hn({ "data-theme": "dark" }), Df = () => Kn(Ws);
function qs() {
  const t = kt();
  return {
    padding: `${re(8, 12, t)}px ${re(12, 16, t)}px`,
    fontSize: `${re(12, 14, t)}px`,
    lineHeight: `${re(18, 22, t)}px`
  };
}
function Pf() {
  const t = kt();
  return {
    paddingLeft: `${re(12, 16, t) + re(10, 14, t)}px`
  };
}
function tc() {
  const t = kt();
  return {
    padding: `${re(6, 9, t)}px ${re(12, 16, t)}px ${re(2, 3, t)}px`,
    fontSize: `${re(10, 11, t)}px`,
    lineHeight: `${re(14, 16, t)}px`
  };
}
const Lf = (t) => t ? "px-4 py-3 text-sm" : "px-3 py-2 text-xs", Ta = (t) => t ? "px-3 pt-3 pb-2" : "px-3 pt-2 pb-1", zf = (t) => t ? "text-xs" : "text-[10px]";
function _i(t) {
  const e = ot && Il() > 0;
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
    headerPad: Ta(e),
    headerText: `${Ta(e)} font-semibold uppercase tracking-wider ${zf(e)} ui-label`,
    // Item padding
    itemPad: Lf(e),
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
function nc(t) {
  const e = [];
  return Mt.Children.forEach(t, (n) => {
    if (typeof n == "string" || typeof n == "number")
      e.push(String(n));
    else if (Mt.isValidElement(n)) {
      const r = n.props.children;
      (typeof r == "string" || typeof r == "number") && e.push(String(r));
    }
  }), e.join(" ").trim();
}
const Vs = Hn({ chain: [], setChain: () => {
}, morph: !0, keyboardOpened: null, setKeyboardOpened: () => {
} }), ji = Hn(null), Ys = () => Kn(ji), rc = Hn({ query: "", setQuery: () => {
} }), Of = () => Kn(rc), ic = Hn(null), Ff = () => Kn(ic), Bf = () => !0;
function Bo(t) {
  const e = N([]), [n, r] = ae(-1), [i, o] = ae(!1), [s, a] = ae(0), l = ee((m) => (e.current = [...e.current, m], a((g) => g + 1), () => {
    e.current = e.current.filter((g) => g !== m), a((g) => g + 1);
  }), []), c = N(-1), u = N(!1), d = ee((m, g) => {
    const b = g === "pointer";
    c.current === m && u.current === b || (c.current = m, u.current = b, r(m), o(b));
  }, []), f = ee(() => {
    u.current && (u.current = !1, c.current = -1, o(!1), r(-1));
  }, []);
  return We(() => ({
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
function oc(t) {
  const e = Ys(), n = N(e);
  n.current = e;
  const r = N(null);
  de(() => {
    var c, u;
    const l = { label: t.label(), activate: t.activate, group: ((c = t.group) == null ? void 0 : c.trim()) || void 0, itemId: t.itemId };
    return r.current = l, (u = n.current) == null ? void 0 : u.register(l);
  }, []);
  const i = e && r.current ? e.items.indexOf(r.current) : -1, o = !!e && !t.disabled && i >= 0 && i === e.highlightedIndex;
  return { api: e, myIndex: i, highlighted: o, setPointer: (l) => {
    !t.disabled && e && l >= 0 && e.setHighlighted(l, "pointer");
  }, pointerMove: (l) => {
    !t.disabled && e && i >= 0 && Fo(l.nativeEvent) && e.setHighlighted(i, "pointer");
  } };
}
function Us(t, e, n, r) {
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
    var g, b, y, x, k, S;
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
        u.preventDefault(), u.stopImmediatePropagation(), (S = (k = a.current) == null ? void 0 : k.onCloseSub) == null || S.call(k);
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
          const w = (D + E) % m.length;
          if (m[w].label.toLowerCase().startsWith(M)) {
            o.current.setHighlighted(w, "keyboard");
            return;
          }
        }
      }
    }
  });
}
function Gs(t, e, n, r, i, o, s) {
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
function Js(t, e) {
  const n = N(t);
  n.current = t;
  const r = N(!1);
  r.current || (r.current = !0, e.current = (i) => {
    if (!n.current) return;
    const o = i.currentTarget, s = o.querySelector("[data-menu-items]") ?? o;
    s.scrollHeight > s.clientHeight && (i.preventDefault(), s.scrollTop += i.deltaY);
  });
}
function Qi({ edge: t, show: e }) {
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
  const k = en(), S = Wl(s, k), C = S.theme, [M, D] = ae([]), [E, w] = ae(null), T = Ar(), R = zi();
  Hi(R);
  const P = N(null), q = N(null), V = N(t);
  V.current = t;
  const [W, G] = ae(t), [J, U] = ae(""), se = f && b !== void 0, fe = se ? b : J, me = se ? y ?? (() => {
  }) : U, I = N(b ?? "");
  de(() => {
    t || (I.current = b ?? "");
  }, [t, b]);
  const Oe = se && fe === I.current ? "" : fe, Ke = kr(), Me = N(null), le = kt(), ke = {
    padding: `${re(8, 12, le)}px ${re(12, 16, le)}px`,
    fontSize: `${re(12, 14, le)}px`
  }, [Se, Te] = ae(0), F = f && !se;
  de(() => {
    var st;
    if (!F || !t) return;
    const K = (st = q.current) == null ? void 0 : st.querySelector("[data-menu-items]");
    if (!K) return;
    const oe = () => Te(K.offsetWidth - K.clientWidth);
    oe();
    const Ee = new ResizeObserver(oe);
    return Ee.observe(K), () => Ee.disconnect();
  }, [t, F, fe]);
  const Y = We(() => {
    if (!f) return;
    const K = Oe.trim().toLowerCase();
    return K ? (oe) => {
      var Ee;
      return g ? g(K, oe.label, oe.group) : oe.label.toLowerCase().includes(K) || (((Ee = oe.group) == null ? void 0 : Ee.toLowerCase().includes(K)) ?? !1);
    } : Bf;
  }, [Oe, f, g]), j = Bo(Y), he = f && Oe.trim() !== "" && j.items.length === 0, be = !!x, Fe = F || be, Ce = j.allItems.map((K) => K.itemId).filter((K) => !!K), O = j.items.map((K) => K.itemId).filter((K) => !!K), xe = Yl({
    mode: "draft",
    selectedIds: (x == null ? void 0 : x.selectedIds) ?? Gl,
    itemIds: Ce,
    visibleIds: O,
    max: x == null ? void 0 : x.max,
    disabledIds: x == null ? void 0 : x.disabledIds,
    indicator: x == null ? void 0 : x.indicator,
    onCommit: x == null ? void 0 : x.onCommit
  }), ce = N(xe.reset);
  ce.current = xe.reset;
  const Re = typeof (x == null ? void 0 : x.commitLabel) == "function" ? x.commitLabel(xe.count) : (x == null ? void 0 : x.commitLabel) ?? `Select ${xe.count}`;
  de(() => {
    if (t)
      return G(!0), se || U(""), j.setHighlighted(d ?? -1, "keyboard"), ce.current(), _l(() => {
        n == null || n(!1), e == null || e();
      });
    D([]);
  }, [t, d, n, e]), de(() => {
    if (!t || !R) return;
    const K = (oe) => {
      if (oe.pointerType !== "touch") return;
      const Ee = oe.target;
      Ee && (q.current && q.current.contains(Ee) || P.current && P.current.contains(Ee) || Ee instanceof Element && Ee.closest('[role="menu"], [data-radix-menu-content], [data-radix-popper-content-wrapper]') || (n == null || n(!1), e == null || e()));
    };
    return R.addEventListener("pointerdown", K, { capture: !0 }), () => R.removeEventListener("pointerdown", K, { capture: !0 });
  }, [t, R, n, e]);
  const H = ee(() => {
    const K = P.current;
    if (!K) return null;
    const oe = K.getBoundingClientRect();
    return { left: oe.left, top: oe.top, width: oe.width, height: oe.height };
  }, []), ie = Bi({
    visible: t,
    morph: l,
    anchor: H,
    onClosed: () => G(!1)
  }), ye = N(() => {
  }), Q = N(() => {
  }), te = N(() => {
  }), Le = ee((K) => {
    if (K.key === "Enter") {
      if (sn(K)) return !0;
      const oe = j.highlightedIndex, Ee = j.items[oe >= 0 ? oe : 0];
      return Ee == null || Ee.activate(), !0;
    }
    return K.key === "Escape" ? (n == null || n(!1), e == null || e(), !0) : !1;
  }, [j, n, e]);
  Us(t && M.length === 0, j, ye, {
    onFieldKey: Le,
    onSelectAll: be ? () => xe.setAll(!0) : void 0
  }), Js(t, Q), Gs(t, j, ye, q, M.length > 0, te, {
    ignoreFields: se,
    selectAll: be
  });
  const nt = N(null), Ue = ee((K) => {
    var oe;
    if (K) {
      K.addEventListener("keydown", ye.current, { capture: !0 }), K.addEventListener("wheel", Q.current, { passive: !1 });
      const Ee = K.ownerDocument;
      nt.current = Ee, Ee.addEventListener("keydown", te.current, { capture: !0 }), De(!0);
    } else
      (oe = nt.current) == null || oe.removeEventListener("keydown", te.current, { capture: !0 }), nt.current = null, De(!1);
    q.current = K, ie(K);
  }, [ie]), [_e, _] = ae({ top: 0, left: 0, maxH: of, side: "bottom", ready: !1 }), [ge, Ge] = ae(0), [He, De] = ae(!1);
  de(() => {
    t && P.current && Ge(P.current.getBoundingClientRect().width);
  }, [t]), Ls({
    anchorRef: P,
    panelRef: q,
    open: t && He,
    maxHeight: u,
    onPosition: _
  });
  const [an, Pt] = ae({ top: !1, bottom: !1 });
  de(() => {
    if (!t || !He) {
      Pt((ht) => ht.top || ht.bottom ? { top: !1, bottom: !1 } : ht);
      return;
    }
    const K = q.current;
    if (!K) return;
    const oe = Fe ? K.querySelector("[data-menu-items]") : K;
    if (!oe) return;
    const Ee = (ht, tt) => {
      Pt((Rt) => Rt.top === ht && Rt.bottom === tt ? Rt : { top: ht, bottom: tt });
    }, st = () => {
      Ee(
        oe.scrollTop > 1,
        oe.scrollTop + oe.clientHeight < oe.scrollHeight - 1
      );
    };
    st(), oe.addEventListener("scroll", st, { passive: !0 });
    const Je = typeof ResizeObserver < "u" ? new ResizeObserver(st) : null;
    Je == null || Je.observe(oe);
    const Be = typeof MutationObserver < "u" ? new MutationObserver(st) : null;
    Be == null || Be.observe(oe, { childList: !0, subtree: !0, attributes: !0, attributeFilter: ["style", "hidden"] });
    const it = oe.ownerDocument.defaultView;
    return it == null || it.addEventListener("resize", st), () => {
      oe.removeEventListener("scroll", st), Je == null || Je.disconnect(), Be == null || Be.disconnect(), it == null || it.removeEventListener("resize", st);
    };
  }, [t, He, Fe, _e.maxH, _e.ready, _e.top, _e.left, J]), de(() => {
    var K;
    if (_e.ready && t) {
      if (f) {
        (K = Me.current ?? P.current) == null || K.focus();
        return;
      }
      const oe = q.current;
      oe && oe.ownerDocument.activeElement !== oe && !oe.contains(oe.ownerDocument.activeElement) && oe.focus();
    }
  }, [_e.ready, t, f]), de(() => {
    if (!t || !f) return;
    if (j.items.length === 0) {
      j.highlightedIndex !== -1 && j.setHighlighted(-1, "keyboard");
      return;
    }
    const K = j.highlightedIndex;
    (K < 0 || K >= j.items.length) && j.setHighlighted(0, "keyboard");
  }, [t, fe, f, j.items.length]), ct(() => {
    var oe;
    if (!t || j.highlightedIndex < 0 || j.pointerDriven) return;
    const K = (oe = q.current) == null ? void 0 : oe.querySelector(`[data-ei="${j.highlightedIndex}"]`);
    Qn(K, "nearest");
  }, [t, j.highlightedIndex, j.pointerDriven]);
  const Xt = ee((K) => {
    if (!(!K && !V.current)) {
      if (!K && Lt.current) {
        if (se) return;
        rt.current = !0;
      }
      n ? n(K) : K || e == null || e();
    }
  }, [n, e]), Bt = N(W);
  Bt.current = W;
  const Lt = N(!1), rt = N(!1), Wt = ee(() => {
    if (!V.current && Bt.current) {
      if (rt.current) {
        rt.current = !1, Lt.current = !1;
        return;
      }
      n == null || n(!0);
    }
  }, [n]), et = Mt.isValidElement(r) ? r : null, dt = N(!1), pn = ee(() => {
    const K = P.current;
    K && (dt.current = !0, K.focus(), setTimeout(() => {
      dt.current = !1;
    }, 0));
  }, []), St = et ? Mt.cloneElement(et, {
    ref: (K) => {
      P.current = K;
      const oe = et.props.ref;
      typeof oe == "function" ? oe(K) : oe && (oe.current = K);
    },
    /* Radix's trigger primitive merges `type="button"` onto the child; a
       text field trigger-as-search must stay a text field. */
    ...se ? { type: et.props.type ?? "text" } : {},
    ...se ? {
      /* A text field that opens a list IS a combobox, and the highlighted
         row must be announced — the field is outside the popup, so the
         only link screen readers get is `aria-activedescendant`. */
      role: "combobox",
      "aria-autocomplete": "list",
      "aria-controls": t ? `${Ke}-content` : void 0,
      "aria-activedescendant": t && j.highlightedIndex >= 0 ? `${Ke}-opt-${j.highlightedIndex}` : void 0
    } : {},
    onPointerDownCapture: (K) => {
      var oe, Ee;
      (Ee = (oe = et.props).onPointerDownCapture) == null || Ee.call(oe, K), Lt.current = !0, rt.current = !1, setTimeout(() => {
        Lt.current = !1;
      }, 0);
    },
    onPointerDown: (K) => {
      var oe, Ee, st;
      if ((Ee = (oe = et.props).onPointerDown) == null || Ee.call(oe, K), ec(((st = K.currentTarget) == null ? void 0 : st.ownerDocument) ?? R, K), se) {
        K.preventDefault();
        const Je = V.current;
        Je || n == null || n(!0);
        const Be = P.current;
        Be == null || Be.focus(), !Je && Be instanceof HTMLInputElement && Be.select();
      } else !V.current && Bt.current && !rt.current && (n == null || n(!0));
    },
    /* Space is a printable search character, but Radix treats it as the
       trigger's open/close key. Keep it in the field. */
    onKeyDownCapture: (K) => {
      var oe, Ee;
      (Ee = (oe = et.props).onKeyDownCapture) == null || Ee.call(oe, K), se && K.key === " " && K.stopPropagation();
    },
    onClick: (K) => {
      var oe, Ee;
      (Ee = (oe = et.props).onClick) == null || Ee.call(oe, K), Wt();
    },
    /* A kit-driven focus restore is not a user focus (see above). */
    onFocus: (K) => {
      var oe, Ee;
      if (dt.current) {
        dt.current = !1;
        return;
      }
      (Ee = (oe = et.props).onFocus) == null || Ee.call(oe, K);
    },
    /* Focus leaving the field ends the search session: Tab (or any focus
       move that does not land in the panel) must close the list, not leave
       an orphan panel floating with the keyboard elsewhere. The panel's
       own focused row is legitimate — keep it open for the pending click. */
    onBlur: (K) => {
      var Ee, st, Je, Be;
      if ((st = (Ee = et.props).onBlur) == null || st.call(Ee, K), !se || !V.current) return;
      const oe = K.relatedTarget;
      oe && ((Je = q.current) != null && Je.contains(oe) || (Be = P.current) != null && Be.contains(oe)) || setTimeout(() => {
        var tt;
        const it = P.current;
        if (!it || !V.current) return;
        const ht = it.ownerDocument.activeElement;
        ht && (it.contains(ht) || (tt = q.current) != null && tt.contains(ht)) || (n == null || n(!1), e == null || e());
      }, 0);
    },
    /* Combobox mode (externalSearch): the trigger field IS the search box,
       so it also drives the menu's keyboard — arrows move the single
       highlight and Enter activates the highlighted (or first visible)
       row. Filtering itself follows the VALUE (see filterQuery), so no
       input method is special-cased here. */
    onKeyDown: (K) => {
      var oe, Ee;
      if ((Ee = (oe = et.props).onKeyDown) == null || Ee.call(oe, K), !(!se || !V.current)) {
        if (K.key === "ArrowDown" || K.key === "ArrowUp") {
          K.preventDefault();
          const st = j.items;
          if (st.length === 0) return;
          const Je = K.key === "ArrowDown" ? 1 : -1, Be = (j.highlightedIndex + Je + st.length) % st.length;
          j.setHighlighted(Be, "keyboard");
        } else if (K.key === "Enter") {
          if (K.preventDefault(), sn(K)) return;
          const st = j.highlightedIndex, Je = j.items[st >= 0 ? st : 0];
          Je == null || Je.activate();
        }
      }
    }
  }) : r, Qt = /* @__PURE__ */ A("div", { "data-menu-search-empty": !0, className: "px-3 py-3 text-center", children: [
    /* @__PURE__ */ A("div", { className: "text-xs font-medium text-[color:var(--ui-text-muted)]", children: [
      "No matches for “",
      Oe.trim(),
      "”"
    ] }),
    /* @__PURE__ */ p("div", { className: "mt-0.5 text-[10px] text-[color:var(--ui-text-faint)]", children: "Try a different search." })
  ] }), lt = `ui-menu rounded-lg shadow-xl z-[200] p-1 flex flex-col select-none max-h-[calc(100dvh-16px)] min-w-0 ${Fe ? "overflow-hidden" : "overflow-y-auto scrollbar-custom"}`;
  return de(() => {
    if (!t || !He) return;
    const K = q.current;
    if (!K) return;
    const oe = K.querySelector("[data-menu-items]") ?? K;
    return Fs(oe);
  }, [t, He, Fe]), /* @__PURE__ */ A(xt.Root, { open: t || W, onOpenChange: Xt, modal: !1, children: [
    /* @__PURE__ */ p(xt.Trigger, { asChild: !0, children: St }),
    /* @__PURE__ */ p(xt.Portal, { container: T ?? void 0, children: /* @__PURE__ */ p(_s.Provider, { value: C, children: /* @__PURE__ */ p(Ws.Provider, { value: S.attrs, children: /* @__PURE__ */ p(Vs.Provider, { value: { chain: M, setChain: D, morph: l, keyboardOpened: E, setKeyboardOpened: w }, children: /* @__PURE__ */ p(ji.Provider, { value: j, children: /* @__PURE__ */ p(rc.Provider, { value: { query: fe, setQuery: me }, children: /* @__PURE__ */ p(Ul.Provider, { value: be ? xe : null, children: /* @__PURE__ */ p(ic.Provider, { value: Ke, children: /* @__PURE__ */ A(
      xt.Content,
      {
        id: `${Ke}-content`,
        ref: Ue,
        onPointerMoveCapture: Hs,
        tabIndex: se ? void 0 : -1,
        ...S.attrs,
        "data-ui-fixed": !0,
        className: `${lt} ${o || ""} ${c || ""}`,
        style: {
          touchAction: "manipulation",
          position: "fixed",
          left: _e.left,
          top: _e.top,
          /* No width class: the menu sizes to its CONTENT (text must
             never clip) but never narrower than the trigger — the
             min-width floor keeps the trigger-matched look. */
          minWidth: o ? void 0 : ge || void 0,
          maxHeight: _e.maxH,
          visibility: _e.ready ? "visible" : "hidden"
        },
        onPointerLeave: j.pointerLeave,
        onPointerDownOutside: (K) => {
          const oe = K.target;
          oe != null && oe.closest('[role="menu"], [data-radix-menu-content]') && K.preventDefault(), oe && P.current && P.current.contains(oe) && K.preventDefault();
        },
        onInteractOutside: (K) => {
          K.type === "dismissableLayer.focusOutside" && M.length > 0 && K.preventDefault();
        },
        onFocusCapture: se ? (K) => {
          K.target === K.currentTarget && (K.stopPropagation(), pn());
        } : void 0,
        onFocusOutside: se ? (K) => {
          var Ee;
          const oe = K.target;
          oe && (oe === P.current || (Ee = P.current) != null && Ee.contains(oe)) && K.preventDefault();
        } : void 0,
        onCloseAutoFocus: se ? (K) => {
          K.preventDefault(), pn();
        } : void 0,
        children: [
          F && /* @__PURE__ */ p("div", { className: "shrink-0 px-0 pt-1 pb-1", style: { paddingRight: Se }, children: /* @__PURE__ */ A("div", { "data-menu-search": !0, className: "ui-item ui-item-highlighted flex items-center gap-2 rounded", style: ke, children: [
            m !== null && /* @__PURE__ */ p("span", { "data-menu-search-icon": !0, className: "ui-icon w-3.5 h-3.5 shrink-0 flex items-center justify-center [&>svg]:w-full [&>svg]:h-full", children: m === void 0 ? /* @__PURE__ */ p(Si, {}) : m }),
            /* @__PURE__ */ p(
              "input",
              {
                ref: Me,
                value: fe,
                onChange: (K) => me(K.target.value),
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
                onPointerDown: (K) => K.stopPropagation(),
                onClick: () => {
                  var K;
                  me(""), (K = Me.current) == null || K.focus();
                },
                children: /* @__PURE__ */ p(Tr, { className: "w-3.5 h-3.5" })
              }
            ) : /* @__PURE__ */ p("span", { className: "w-3.5 h-3.5 shrink-0" })
          ] }) }),
          Fe ? /* @__PURE__ */ A("div", { "data-menu-items": !0, className: "flex-1 min-h-0 overflow-y-auto scrollbar-custom flex flex-col", children: [
            /* @__PURE__ */ p(Qi, { edge: "top", show: an.top }),
            a,
            he && Qt,
            /* @__PURE__ */ p(Qi, { edge: "bottom", show: an.bottom })
          ] }) : /* @__PURE__ */ A(Tt, { children: [
            /* @__PURE__ */ p(Qi, { edge: "top", show: an.top }),
            a,
            he && Qt,
            /* @__PURE__ */ p(Qi, { edge: "bottom", show: an.bottom })
          ] }),
          be && (x == null ? void 0 : x.footer) !== !1 && /* @__PURE__ */ p(
            Ql,
            {
              count: xe.count,
              max: x == null ? void 0 : x.max,
              hiddenCount: (x == null ? void 0 : x.hiddenNote) === !1 ? 0 : xe.hiddenCount,
              clear: (x == null ? void 0 : x.clear) !== !1,
              theme: C,
              onClear: xe.clear,
              hero: {
                label: Re,
                onClick: () => {
                  xe.commit(), Xt(!1);
                },
                disabled: xe.count === 0
              }
            }
          )
        ]
      }
    ) }) }) }) }) }) }) }) })
  ] });
}
function Kf({
  item: t,
  isActive: e,
  itemSize: n,
  itemRender: r,
  closeOnSelect: i,
  onSelect: o,
  d: s
}) {
  const a = Oo(() => o(t.id));
  return /* @__PURE__ */ p(
    xt.Item,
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
function Hf({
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
  itemLabel: k,
  trigger: S,
  minItems: C = 1,
  itemRender: M,
  morph: D = !0,
  contentClassName: E
}) {
  const w = _i(), T = qs(), [R, P] = ae(null), [q, V] = ae(""), [W, G] = ae(null), J = N(q);
  J.current = q;
  const U = N(null), se = N(null), [fe, me] = ae(null), I = ee((F) => {
    se.current = F, me(F);
  }, []), Oe = ql({
    open: t,
    scroller: () => se.current,
    row: () => {
      var F;
      return ((F = se.current) == null ? void 0 : F.querySelector('[data-active="1"]')) ?? null;
    }
  });
  de(() => {
    if (!t) return;
    const F = (j) => {
      var ce, Re;
      const he = j.target;
      if (he && he.closest("input, textarea, [contenteditable]")) {
        if (R && he === U.current)
          if (j.key === "Enter") {
            if (j.preventDefault(), j.stopImmediatePropagation(), sn(j)) return;
            Me();
          } else j.key === "Escape" && (j.preventDefault(), j.stopImmediatePropagation(), le());
        return;
      }
      const be = (ce = se.current) == null ? void 0 : ce.closest(".ui-menu");
      if (!be || !be.contains(j.target)) return;
      const Fe = be.ownerDocument, Ce = [...be.querySelectorAll('[data-im-row] > [role="menuitem"]:first-child')], O = [...be.querySelectorAll(':scope > div:last-child > [role="menuitem"]')], xe = [...Ce, ...O];
      if (j.key === "ArrowDown" || j.key === "ArrowUp") {
        j.preventDefault(), j.stopImmediatePropagation();
        const H = Fe.activeElement;
        let ie = H ? xe.indexOf(H) : -1;
        if (ie < 0 && H) {
          const Le = H.closest("[data-im-row]"), nt = Le == null ? void 0 : Le.querySelector('[role="menuitem"]:first-child');
          nt && (ie = Ce.indexOf(nt));
        }
        const ye = j.key === "ArrowDown" ? 1 : -1, Q = ie < 0 ? ye === 1 ? 0 : xe.length - 1 : (ie + ye + xe.length) % xe.length, te = xe[Q];
        te == null || te.focus({ preventScroll: !0 }), Qn((te == null ? void 0 : te.closest("[data-im-row]")) ?? te, "nearest", se.current);
        return;
      }
      if (j.key === "ArrowLeft" || j.key === "ArrowRight") {
        const H = Fe.activeElement, ie = H == null ? void 0 : H.closest("[data-im-row]");
        if (!ie) return;
        j.preventDefault(), j.stopImmediatePropagation();
        const ye = [...ie.querySelectorAll('[role="menuitem"]')].slice(1);
        if (ye.length === 0) return;
        const Q = H && ie.contains(H) ? ye.indexOf(H) : -1, te = j.key === "ArrowRight" ? 1 : -1, Le = Q < 0 ? 0 : (Q + te + ye.length) % ye.length;
        (Re = ye[Le]) == null || Re.focus({ preventScroll: !0 });
        return;
      }
    }, Y = (fe == null ? void 0 : fe.ownerDocument) ?? null;
    return Y == null || Y.addEventListener("keydown", F, { capture: !0 }), () => Y == null ? void 0 : Y.removeEventListener("keydown", F, { capture: !0 });
  }, [t, R, fe]), de(() => {
    if (!R) return;
    const F = n.find((be) => be.id === R);
    F && !q && V(F.name);
    const Y = requestAnimationFrame(() => {
      const be = U.current;
      be && (be.focus(), be.select());
    });
    let j = 0;
    const he = window.setInterval(() => {
      const be = U.current;
      if (j++, !be || j > 12) {
        clearInterval(he);
        return;
      }
      be.ownerDocument.activeElement !== be && (be.focus(), be.select());
    }, 50);
    return () => {
      cancelAnimationFrame(Y), clearInterval(he);
    };
  }, [R]), de(() => {
    if (R) {
      const F = n.find((Y) => Y.id === R);
      F && !q && V(F.name);
    }
  }, [R, n]);
  const Ke = (F, Y) => {
    G(null), P(F), V(Y);
  }, Me = () => {
    if (!R) return;
    const F = J.current.trim(), Y = n.some((he) => he.id === R);
    if (!F) {
      if (!Y) {
        const he = o(R, F);
        if (typeof he == "string" && he) {
          G(he);
          return;
        }
      }
      P(null), V(""), G(null);
      return;
    }
    const j = o(R, F);
    if (typeof j == "string" && j) {
      G(j);
      return;
    }
    G(null), P(null), V("");
  }, le = () => {
    P(null), V(""), G(null);
  }, ke = k || x.replace(/S$/, "").replace(/s$/, ""), Te = !!R && !n.some((F) => F.id === R) && R ? [...n, { id: R, name: "" }] : n;
  return /* @__PURE__ */ A(Wi, { open: t, onOpenChange: (F) => {
    if (F)
      P(null), V(""), G(null);
    else {
      const Y = !!R && n.some((j) => j.id === R);
      R && Y && q.trim() && o(R, q.trim()), P(null), V(""), G(null);
    }
    (!F || !m) && e(F);
  }, width: "w-80", theme: g, align: b, trigger: S, morph: D, contentClassName: E, children: [
    /* @__PURE__ */ p("div", { className: `shrink-0 ${w.headerText}`, children: x }),
    /* @__PURE__ */ p("div", { ref: I, "data-im-list": !0, onPointerEnter: Oe.engage, onPointerDown: Oe.engage, className: "flex-1 min-h-0 overflow-y-auto scrollbar-custom flex flex-col", children: Te.map((F) => {
      const Y = F.id === r, j = R === F.id, he = j && !n.some((Ce) => Ce.id === F.id), be = F.name.trim() || (he ? `new ${ke}` : "item"), Fe = !!F.builtin;
      return /* @__PURE__ */ A(Mt.Fragment, { children: [
        /* @__PURE__ */ p("div", { "data-im-row": F.id, "data-active": Y ? "1" : void 0, className: `scroll-my-4 flex items-center gap-1 rounded ${Y || j ? w.rowActiveBg : w.rowHoverBg} ${R && !j ? "opacity-40 pointer-events-none" : ""}`, children: j ? /* @__PURE__ */ A(Tt, { children: [
          /* @__PURE__ */ p("div", { className: "flex-1 min-w-0 flex items-center", children: /* @__PURE__ */ p(
            "input",
            {
              ref: U,
              autoFocus: !0,
              value: q,
              "aria-label": he ? `Name new ${ke}` : `Rename ${be}`,
              onChange: (Ce) => {
                V(Ce.target.value), W && G(null);
              },
              onKeyDown: (Ce) => {
                if (Ce.key === "Enter") {
                  if (Ce.preventDefault(), Ce.stopPropagation(), sn(Ce)) return;
                  Me();
                }
                Ce.key === "Escape" && (Ce.preventDefault(), Ce.stopPropagation(), le());
              },
              className: "w-full outline-none bg-transparent placeholder:text-current placeholder:opacity-50 ui-touch-editable",
              style: ot ? { ...T, fontSize: "max(16px, 1rem)" } : T
            }
          ) }),
          /* @__PURE__ */ p(
            xt.Item,
            {
              "aria-label": he ? `Create ${ke}` : `Confirm rename ${be}`,
              title: he ? `Create ${ke}` : `Confirm rename ${be}`,
              className: `shrink-0 ${w.btnSize} rounded flex items-center justify-center outline-none cursor-pointer ${w.editConfirm}`,
              onSelect: (Ce) => {
                Ce.preventDefault(), Me();
              },
              onTouchStart: () => {
              },
              children: /* @__PURE__ */ p(ur, { className: w.btnIcon, "aria-hidden": !0 })
            }
          ),
          /* @__PURE__ */ p(
            xt.Item,
            {
              "aria-label": he ? `Cancel new ${ke}` : `Cancel rename ${be}`,
              title: he ? `Cancel new ${ke}` : `Cancel rename ${be}`,
              className: `shrink-0 ${w.btnSize} rounded flex items-center justify-center outline-none cursor-pointer mr-1 ${w.editCancel}`,
              onSelect: (Ce) => {
                Ce.preventDefault(), le();
              },
              onTouchStart: () => {
              },
              children: /* @__PURE__ */ p(Tr, { className: w.btnIcon, "aria-hidden": !0 })
            }
          )
        ] }) : /* @__PURE__ */ A(Tt, { children: [
          /* @__PURE__ */ p(
            Kf,
            {
              item: F,
              isActive: Y,
              itemSize: T,
              itemRender: M,
              closeOnSelect: h,
              onSelect: i,
              d: w
            }
          ),
          !Fe && /* @__PURE__ */ A(Tt, { children: [
            /* @__PURE__ */ p(
              xt.Item,
              {
                "aria-label": `Rename ${be}`,
                title: `Rename ${be}`,
                className: `shrink-0 ${w.btnSize} rounded flex items-center justify-center outline-none cursor-pointer ${Y ? w.btnActive : w.btnBase}`,
                onSelect: (Ce) => {
                  Ce.preventDefault(), Ke(F.id, F.name);
                },
                onTouchStart: () => {
                },
                disabled: m,
                children: /* @__PURE__ */ p(Zu, { className: w.btnIcon, "aria-hidden": !0 })
              }
            ),
            s && /* @__PURE__ */ p(
              xt.Item,
              {
                "aria-label": `Duplicate ${be}`,
                title: `Duplicate ${be}`,
                className: `shrink-0 ${w.btnSize} rounded flex items-center justify-center outline-none cursor-pointer ${Y ? w.btnActive : w.btnBase}`,
                onSelect: (Ce) => {
                  Ce.preventDefault();
                  const O = s(F.id);
                  O && Ke(O, `${F.name} Copy`);
                },
                onTouchStart: () => {
                },
                disabled: m,
                children: /* @__PURE__ */ p(Sl, { className: w.btnIcon, "aria-hidden": !0 })
              }
            ),
            /* @__PURE__ */ p(
              xt.Item,
              {
                "aria-label": `Delete ${be}`,
                title: `Delete ${be}`,
                className: `shrink-0 ${w.btnSize} rounded flex items-center justify-center outline-none cursor-pointer mr-1 ${n.length <= C ? w.btnDisabled : Y ? w.btnDangerActive : w.btnDanger}`,
                onSelect: (Ce) => {
                  Ce.preventDefault(), a(F.id);
                },
                onTouchStart: () => {
                },
                disabled: m || n.length <= C,
                children: /* @__PURE__ */ p(cs, { className: w.btnIcon, "aria-hidden": !0 })
              }
            )
          ] })
        ] }) }),
        j && W && /* @__PURE__ */ p(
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
    /* @__PURE__ */ A("div", { className: `shrink-0 ${R ? "opacity-40 pointer-events-none" : ""}`, children: [
      d && /* @__PURE__ */ A(Tt, { children: [
        /* @__PURE__ */ p(xt.Separator, { className: w.separator }),
        /* @__PURE__ */ A(
          xt.Item,
          {
            className: `w-full text-left ${w.itemPad} rounded flex items-center gap-2 transition-colors outline-none cursor-pointer select-none ${w.itemDefault} ui-row`,
            onSelect: (F) => {
              F.preventDefault(), d();
            },
            onTouchStart: () => {
            },
            disabled: m,
            children: [
              /* @__PURE__ */ p(ei, { className: `${w.btnIcon} ${w.icon}` }),
              "Reset to Default"
            ]
          }
        )
      ] }),
      (l || c || u || f) && /* @__PURE__ */ p(xt.Separator, { className: w.separator }),
      l && /* @__PURE__ */ A(
        xt.Item,
        {
          className: `w-full text-left ${w.itemPad} rounded flex items-center gap-2 transition-colors outline-none cursor-pointer select-none ${w.itemDefault} ui-row`,
          onSelect: (F) => {
            F.preventDefault();
            const Y = l();
            Y && Ke(Y, "");
          },
          onTouchStart: () => {
          },
          disabled: m,
          children: [
            /* @__PURE__ */ p(Lo, { className: `${w.btnIcon} ${w.icon}` }),
            "New ",
            ke
          ]
        }
      ),
      c && /* @__PURE__ */ A(
        xt.Item,
        {
          className: `w-full text-left ${w.itemPad} rounded flex items-center gap-2 transition-colors outline-none cursor-pointer select-none ${w.itemDefault} ui-row`,
          onSelect: (F) => {
            F.preventDefault(), c();
          },
          onTouchStart: () => {
          },
          disabled: m,
          children: [
            /* @__PURE__ */ A("svg", { className: `${w.btnIcon} ${w.icon}`, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", children: [
              /* @__PURE__ */ p("path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" }),
              /* @__PURE__ */ p("polyline", { points: "7 10 12 15 17 10" }),
              /* @__PURE__ */ p("line", { x1: "12", y1: "15", x2: "12", y2: "3" })
            ] }),
            "Import"
          ]
        }
      ),
      u && /* @__PURE__ */ A(
        xt.Item,
        {
          className: `w-full text-left ${w.itemPad} rounded flex items-center gap-2 transition-colors outline-none cursor-pointer select-none ${w.itemDefault} ui-row`,
          onSelect: (F) => {
            F.preventDefault(), u();
          },
          onTouchStart: () => {
          },
          disabled: m,
          children: [
            /* @__PURE__ */ A("svg", { className: `${w.btnIcon} ${w.icon}`, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", children: [
              /* @__PURE__ */ p("path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" }),
              /* @__PURE__ */ p("polyline", { points: "17 8 12 3 7 8" }),
              /* @__PURE__ */ p("line", { x1: "12", y1: "3", x2: "12", y2: "15" })
            ] }),
            "Export"
          ]
        }
      ),
      f && /* @__PURE__ */ A(
        xt.Item,
        {
          className: `w-full text-left ${w.itemPad} rounded flex items-center gap-2 transition-colors outline-none cursor-pointer select-none ${w.itemDefault} ui-row`,
          onSelect: (F) => {
            F.preventDefault(), f();
          },
          onTouchStart: () => {
          },
          disabled: m,
          children: [
            /* @__PURE__ */ p(cs, { className: `${w.btnIcon} ${w.icon}` }),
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
  itemId: d
}) {
  var se;
  js();
  const f = _i(), h = qs(), m = tc(), g = N(!1), b = N(null), y = bf(), x = !!y && d !== void 0, k = y && d !== void 0 ? y.isSelected(d) : a, S = n || (y && d !== void 0 ? !y.canToggle(d) : !1), C = () => {
    S || (y && d !== void 0 ? y.toggle(d) : t());
  }, M = Oo(C, S), { myIndex: D, highlighted: E, pointerMove: w, api: T } = oc({
    label: () => nc(o),
    activate: C,
    disabled: S,
    group: u,
    itemId: d
  }), { query: R } = Of(), P = R.trim() !== "" && D < 0, q = Ff(), V = u == null ? void 0 : u.trim(), W = !!V && D >= 0 && (D === 0 || ((se = T == null ? void 0 : T.items[D - 1]) == null ? void 0 : se.group) !== V), G = V && y ? ((T == null ? void 0 : T.items) ?? []).filter((fe) => fe.group === V && fe.itemId).map((fe) => fe.itemId).filter((fe) => !y.isDisabled(fe)) : [], J = y && G.length > 0 ? y.groupState(G) : "none", U = r === "danger" ? f.itemDanger : f.itemDefault;
  return /* @__PURE__ */ A(Tt, { children: [
    W && /* Sticky wrapper: visual only — header keeps its exact look/hover and
    the Radix Item stays its sibling (keyboard order untouched). */
    /* @__PURE__ */ p("div", { "data-sticky-header": !0, children: /* @__PURE__ */ p(
      "div",
      {
        "data-menu-group": V,
        role: "presentation",
        className: `ui-label shrink-0 select-none font-semibold uppercase tracking-wider ${y && G.length > 0 ? "" : "pointer-events-none"}`,
        style: m,
        children: y && G.length > 0 ? /* @__PURE__ */ A("span", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ p(
            "button",
            {
              type: "button",
              tabIndex: -1,
              "aria-label": `Select all ${V}`,
              onMouseDown: (fe) => fe.preventDefault(),
              onClick: () => y.toggleGroup(G),
              className: "flex shrink-0 cursor-pointer items-center justify-center rounded pointer-events-auto",
              children: /* @__PURE__ */ p(
                So,
                {
                  checked: J === "all",
                  indeterminate: J === "some",
                  indicator: y.indicator
                }
              )
            }
          ),
          /* @__PURE__ */ p("span", { className: "flex-1 truncate", children: V })
        ] }) : V
      }
    ) }),
    /* @__PURE__ */ A(
      xt.Item,
      {
        ref: b,
        id: q && D >= 0 ? `${q}-opt-${D}` : void 0,
        "data-ei": D >= 0 ? D : void 0,
        ...x ? { role: "menuitemcheckbox", "aria-checked": k } : {},
        style: { ...h, display: P ? "none" : void 0 },
        className: `w-full text-left rounded flex items-center gap-2 outline-none cursor-pointer select-none ${U} ${x ? "" : a ? "ui-item-selected" : ""} ${E ? "ui-item-highlighted" : ""} ${S ? "opacity-30 pointer-events-none" : ""} ${i}`,
        onSelect: (fe) => {
          if (g.current) {
            g.current = !1;
            return;
          }
          if (M.takeGhost()) {
            fe.preventDefault();
            return;
          }
          if (M.suppressSelect()) {
            (s || x) && fe.preventDefault();
            return;
          }
          if (x) {
            fe.preventDefault(), y && d !== void 0 && y.toggle(d);
            return;
          }
          s && fe.preventDefault(), t();
        },
        onClick: M.onClick,
        onPointerDown: M.onPointerDown,
        onPointerUp: M.onPointerUp,
        onPointerCancel: M.onPointerCancel,
        onPointerMove: w,
        onTouchStart: () => {
        },
        disabled: S,
        children: [
          x && /* @__PURE__ */ p(So, { checked: k, disabled: S, indicator: y.indicator }),
          e && /* @__PURE__ */ p("span", { className: `${f.icon} shrink-0`, children: e }),
          /* @__PURE__ */ p("span", { className: "flex-1 truncate", children: o }),
          c && /* @__PURE__ */ p("span", { className: "shrink-0 ml-1 flex items-center", children: c }),
          l && /* @__PURE__ */ p(
            "span",
            {
              className: `shrink-0 ml-1 p-0.5 rounded ${f.rightAction}`,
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
function sc({ id: t, label: e, icon: n, width: r, side: i = "right", children: o, contentClassName: s, touchPresentation: a }) {
  const { chain: l, setChain: c, morph: u, keyboardOpened: d, setKeyboardOpened: f } = Kn(Vs), h = l.includes(t), m = a ?? "replace", g = ot && m === "accordion", b = ot && m === "replace", y = l[l.length - 1] === t;
  js();
  const x = Df(), k = Ar(), S = zi();
  Hi((k == null ? void 0 : k.ownerDocument) ?? S);
  const C = N(null), M = N(null), D = N(null), E = N(null), w = N(0), T = N(0), R = N(null), P = N(null), [q, V] = ae(h), [W, G] = ae(!1), J = !h && q;
  de(() => {
    h && V(!0);
  }, [h]), de(() => () => {
    P.current != null && window.clearTimeout(P.current), P.current = null;
  }, []);
  const U = () => c((H) => {
    const ie = H.indexOf(t);
    return ie >= 0 ? H.slice(0, ie) : H;
  }), se = (H, ie) => {
    var Ue;
    const ye = (Ue = C.current) == null ? void 0 : Ue.ownerDocument;
    if (!ye) return;
    let Q = 0;
    const te = () => {
      ye.removeEventListener("click", Le, !0), ye.removeEventListener("pointerdown", nt, !0), Q && window.clearTimeout(Q);
    }, Le = (_e) => {
      if (Math.hypot(_e.clientX - H, _e.clientY - ie) > 14) {
        te();
        return;
      }
      const _ = _e.target;
      if (_ != null && _.closest('[role="menuitem"]')) {
        te();
        return;
      }
      _e.preventDefault(), _e.stopImmediatePropagation(), te();
    }, nt = () => te();
    ye.addEventListener("click", Le, !0), ye.addEventListener("pointerdown", nt, !0), Q = window.setTimeout(te, 600);
  }, fe = () => {
    if (b && Ur(u)) {
      const H = M.current, ie = E.current;
      if (H && ie && H.isConnected && ie.isConnected) {
        const ye = H.getBoundingClientRect();
        delete ie.dataset.submenuOpen, delete ie.dataset.submenuInert, H.style.visibility = "hidden", ko(T, ie, ye);
      }
    }
    U();
  }, me = Bo(), I = Ys(), Oe = N(I);
  Oe.current = I;
  const Ke = N(null);
  de(() => {
    var ie;
    const H = {
      label: e,
      activate: () => {
        f(t), c((ye) => ye.includes(t) ? ye : [...ye, t]);
      },
      submenu: !0
    };
    return Ke.current = H, (ie = Oe.current) == null ? void 0 : ie.register(H);
  }, []);
  const Me = I && Ke.current ? I.items.indexOf(Ke.current) : -1, le = Me >= 0 && Me === I.highlightedIndex, ke = ee(() => {
    const H = C.current;
    if (!H) return null;
    const ie = H.getBoundingClientRect();
    return { left: ie.left, top: ie.top, width: ie.width, height: ie.height };
  }, []), Se = Bi({
    visible: h,
    /* Replace owns the transition (FLIP via playRectMorph on both edges);
       the generic scale/fade would fight it. Desktop side flyouts keep it. */
    morph: u && !b,
    anchor: ke,
    onClosed: () => V(!1)
  }), Te = N(() => {
  }), F = N(() => {
  }), Y = N(() => {
  });
  Us(h && y, me, Te, {
    onCloseSub: () => {
      fe(), I && Me >= 0 && I.setHighlighted(Me, "keyboard");
    }
  });
  const j = N(d);
  j.current = d, de(() => {
    h && (j.current === t ? (me.setHighlighted(0, "keyboard"), requestAnimationFrame(() => {
      var H;
      return (H = M.current) == null ? void 0 : H.focus();
    }), f(null)) : me.setHighlighted(-1, "keyboard"));
  }, [h]), Js(h, F), Gs(h, me, Te, M, !y, Y), de(() => {
    if (!g || !h) return;
    const H = C.current, ie = (H == null ? void 0 : H.closest("[data-submenu-panel]")) ?? (H == null ? void 0 : H.closest('[role="menu"]'));
    if (ie)
      return ie.dataset.submenuOpen = "accordion", () => {
        delete ie.dataset.submenuOpen;
      };
  }, [g, h]);
  const [he, be] = ae(null);
  ct(() => {
    const H = M.current;
    if (!H) return;
    const ie = () => {
      const te = D.current;
      if (!te) {
        H.style.removeProperty("--ui-submenu-sticky-top");
        return;
      }
      const Le = getComputedStyle(te), nt = (parseFloat(Le.top) || 0) + te.getBoundingClientRect().height + (parseFloat(Le.marginBottom) || 0);
      H.style.setProperty("--ui-submenu-sticky-top", `${Math.max(0, nt)}px`);
    };
    ie();
    const ye = D.current;
    if (!ye) return () => {
      H.style.removeProperty("--ui-submenu-sticky-top");
    };
    const Q = new ResizeObserver(ie);
    return Q.observe(ye), () => {
      Q.disconnect(), H.style.removeProperty("--ui-submenu-sticky-top");
    };
  }, [h, he, W]), de(() => {
    if (!h || !W) return;
    const H = M.current;
    if (H)
      return Fs(H);
  }, [h, W, he]), ct(() => {
    if (!h || !ot || g) {
      be(null);
      return;
    }
    const H = C.current, ie = H == null ? void 0 : H.closest('[role="menu"]');
    if (!H || !ie) return;
    E.current = ie;
    const ye = H.getBoundingClientRect(), Q = ie.getBoundingClientRect(), te = parseInt(getComputedStyle(ie).zIndex, 10) || 0;
    be({
      presentation: "replace",
      sideOffset: Q.left - ye.right,
      alignOffset: Q.top - ye.top,
      width: Q.width,
      childZ: te + 2
    }), ie.dataset.submenuOpen = "replace", M.current && Ur(u) && (M.current.style.visibility = "hidden");
    const Le = window.setTimeout(() => {
      ie.isConnected && (ie.dataset.submenuInert = "replace");
    }, 320);
    return () => {
      window.clearTimeout(Le), delete ie.dataset.submenuOpen, delete ie.dataset.submenuInert, E.current === ie && (E.current = null);
    };
  }, [h, m]), ct(() => {
    if (!h || !b || !he || !W || !Ur(u)) return;
    const H = M.current, ie = E.current;
    if (!H || !ie) return;
    H.style.visibility = "hidden";
    let ye = 0, Q = 0;
    return ye = requestAnimationFrame(() => {
      Q = requestAnimationFrame(() => {
        if (!H.isConnected || !ie.isConnected) return;
        const te = ie.getBoundingClientRect();
        !te.width || !te.height || (H.style.visibility = "visible", ko(w, H, te));
      });
    }), () => {
      cancelAnimationFrame(ye), cancelAnimationFrame(Q);
    };
  }, [h, b, he, W]), Mt.useLayoutEffect(() => {
    var ie;
    if (!h || me.highlightedIndex < 0 || me.pointerDriven) return;
    const H = (ie = M.current) == null ? void 0 : ie.querySelector(`[data-ei="${me.highlightedIndex}"]`);
    Qn(H, "nearest", M.current);
  }, [h, me.highlightedIndex, me.pointerDriven]);
  const Fe = N(null), Ce = ee((H) => {
    var ie;
    if (H) {
      H.addEventListener("keydown", Te.current, { capture: !0 }), H.addEventListener("wheel", F.current, { passive: !1 });
      const ye = H.ownerDocument;
      Fe.current = ye, ye.addEventListener("keydown", Y.current, { capture: !0 });
    } else
      (ie = Fe.current) == null || ie.removeEventListener("keydown", Y.current, { capture: !0 }), Fe.current = null;
    M.current = H, G(!!H), Se(H);
  }, [Se]), O = kt(), xe = { padding: `${re(8, 12, O)}px ${re(12, 16, O)}px`, fontSize: re(12, 14, O) }, ce = `w-full text-left rounded flex items-center gap-2 outline-none cursor-pointer select-none justify-between ui-item${le ? " ui-item-highlighted" : ""}${J ? " ui-sub-closing" : ""}`, Re = `ui-menu rounded-lg shadow-xl z-[210] p-1 flex flex-col select-none max-h-[min(85vh,calc(100dvh-16px))] overflow-y-auto min-w-0 scrollbar-custom ${r || "w-48"} ${s || ""}`;
  return /* @__PURE__ */ A(xt.Sub, { open: h || q, onOpenChange: (H) => c((ie) => {
    if (!H) {
      const ye = ie.indexOf(t);
      return ye >= 0 ? ie.slice(0, ye) : ie;
    }
    return ie.includes(t) ? ie : [...ie, t];
  }), children: [
    /* @__PURE__ */ A(
      xt.SubTrigger,
      {
        ref: C,
        "data-ei": Me >= 0 ? Me : void 0,
        "data-submenu-header": ot ? "true" : void 0,
        style: xe,
        className: ce,
        onTouchStart: () => {
        },
        onPointerMove: (H) => {
          const ie = Fo(H.nativeEvent);
          I && Me >= 0 && ie && I.setHighlighted(Me, "pointer"), ie && H.defaultPrevented && H.pointerType !== "touch" && !h && !g && P.current == null && (P.current = window.setTimeout(() => {
            P.current = null, f(null), c((ye) => ye.includes(t) ? ye : [...ye, t]);
          }, 100));
        },
        onPointerLeave: () => {
          P.current != null && (window.clearTimeout(P.current), P.current = null);
        },
        onPointerDown: (H) => {
          H.pointerType === "pen" ? (H.preventDefault(), c((ie) => h ? ie.slice(0, ie.indexOf(t)) : [...ie, t])) : b && H.pointerType === "touch" && (R.current = { x: H.clientX, y: H.clientY });
        },
        onPointerUp: (H) => {
          if (!b || H.pointerType !== "touch") return;
          const ie = R.current;
          R.current = null, !(!ie || h) && (Math.hypot(H.clientX - ie.x, H.clientY - ie.y) > 8 || (f(null), se(H.clientX, H.clientY), c((ye) => ye.includes(t) ? ye : [...ye, t])));
        },
        onPointerCancel: () => {
          R.current = null;
        },
        onClick: (H) => {
          if (Kl(H.currentTarget, H)) {
            H.preventDefault();
            return;
          }
          !g || !h || (H.preventDefault(), H.stopPropagation(), fe());
        },
        children: [
          i === "left" && /* @__PURE__ */ p(vo, { className: "w-3 h-3 ui-icon rotate-180 order-first" }),
          /* @__PURE__ */ A("span", { className: "flex items-center gap-2", children: [
            n && /* @__PURE__ */ p("span", { className: "ui-icon shrink-0", children: n }),
            e
          ] }),
          i === "right" && /* @__PURE__ */ p(vo, { className: "w-3 h-3 ui-icon" })
        ]
      }
    ),
    g && h && /* The accordion body: rendered INLINE in the parent card, below the
    reordered header row. No portal, no positioning — the card simply
    grows and the panel fades/slides in. */
    /* @__PURE__ */ p("div", { "data-submenu-panel": !0, className: "ui-submenu-panel", children: o }),
    !g && /* @__PURE__ */ p(xt.Portal, { container: k ?? void 0, children: /* @__PURE__ */ p(
      xt.SubContent,
      {
        ref: Ce,
        ...x,
        onPointerMoveCapture: Hs,
        "data-submenu-content": !0,
        "data-submenu-presentation": he == null ? void 0 : he.presentation,
        className: Re,
        align: he ? "start" : void 0,
        sideOffset: he ? he.sideOffset : 8,
        alignOffset: he ? he.alignOffset : -4,
        collisionPadding: 8,
        style: he ? { width: he.width, zIndex: he.childZ } : void 0,
        onPointerLeave: me.pointerLeave,
        onFocusOutside: (H) => {
          const ie = H.target, ye = M.current;
          if (!ie || !ye) return;
          const Q = ie.closest('[role="menu"], [data-radix-menu-content], [data-radix-popper-content-wrapper]');
          if (!Q) return;
          if (ye.contains(ie) || ye.contains(Q)) {
            H.preventDefault();
            return;
          }
          const te = Q.getAttribute("aria-labelledby"), Le = te ? ie.ownerDocument.getElementById(te) : null;
          Le && ye.contains(Le) && H.preventDefault();
        },
        children: /* @__PURE__ */ A(ji.Provider, { value: me, children: [
          he && /* Back is a NORMAL menu item (same row height/padding as every
          other row), pinned above the scrolling list with the standard
          divider beneath it. It names the immediate parent. */
          /* @__PURE__ */ p(
            "div",
            {
              ref: D,
              "data-submenu-back": !0,
              className: "sticky -top-1 z-10 -mx-1 -mt-1 mb-1 shrink-0 border-b border-[color:var(--ui-sep)] bg-[var(--ui-menu-bg)]",
              children: /* @__PURE__ */ p(
                jr,
                {
                  keepOpen: !0,
                  onClick: fe,
                  icon: /* @__PURE__ */ p(Cl, { className: "h-3.5 w-3.5 shrink-0" }),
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
const Or = 8, Zv = ({ open: t, x: e, y: n, onClose: r, children: i, containerRef: o, label: s = "Context menu", theme: a, morph: l = !0 }) => {
  const c = en(), u = a ? { theme: a, attrs: { "data-theme": a } } : c ? Wl(void 0, c) : { theme: "light", attrs: { "data-theme": "light" } }, { theme: d } = u, f = kt(), h = re(12, 14, f), m = N(null), g = Oi(), [b, y] = ae(!1), [x, k] = ae([]), [S, C] = ae(null), M = Bo();
  Hi((g == null ? void 0 : g.document) ?? null, t ? { x: e, y: n } : null), de(() => {
    if (t)
      return M.setHighlighted(-1, "keyboard"), _l(r);
  }, [t, r]);
  const D = N({ left: e, top: n });
  t && (D.current = { left: e, top: n });
  const E = ee(() => ({ left: D.current.left, top: D.current.top, width: 0, height: 0 }), []), w = Bi({
    visible: !0,
    morph: l,
    anchor: E,
    cloneOnUnmount: !0
  }), T = N(() => {
  }), R = N(() => {
  }), P = N(() => {
  });
  Us(t, M, T), ct(() => {
    if (!t || M.highlightedIndex < 0 || M.pointerDriven) return;
    const J = m.current;
    Qn(
      J == null ? void 0 : J.querySelector(`[data-ei="${M.highlightedIndex}"]`),
      "nearest",
      J
    );
  }, [t, M.highlightedIndex, M.pointerDriven]), Js(t, R), Gs(t, M, T, m, x.length > 0, P);
  const q = N(null), V = ee((J) => {
    var U;
    if (J) {
      J.addEventListener("keydown", T.current, { capture: !0 }), J.addEventListener("wheel", R.current, { passive: !1 });
      const se = J.ownerDocument;
      q.current = se, se.addEventListener("keydown", P.current, { capture: !0 });
    } else
      (U = q.current) == null || U.removeEventListener("keydown", P.current, { capture: !0 }), q.current = null;
    m.current = J, y(!!J), w(J);
  }, [w]), [W, G] = ae(null);
  return ct(() => {
    var F;
    if (!t || !b || !m.current) return;
    const J = m.current, U = J.offsetWidth, se = J.offsetHeight, fe = g ?? null, I = (fe ? Sr(fe) : { usable: { x: 0, y: 0, width: 0, height: 0 } }).usable, Oe = (F = o == null ? void 0 : o.current) == null ? void 0 : F.getBoundingClientRect(), Ke = Oe ? Math.min(Oe.right, I.x + I.width) : I.x + I.width, Me = Oe ? Math.min(Oe.bottom, I.y + I.height) : I.y + I.height, le = Oe ? Math.max(Oe.left, I.x) : I.x, ke = Oe ? Math.max(Oe.top, I.y) : I.y;
    let Se = Math.max(ke + Or, D.current.top), Te = Math.max(le + Or, D.current.left);
    Te + U > Ke && (Te = Math.max(le + Or, Ke - U - Or)), Se + se > Me && (Se = Math.max(ke + Or, Me - se - Or)), G({ left: Te, top: Se });
  }, [t, b, e, n, o]), t ? /* @__PURE__ */ A(xt.Root, { open: t, onOpenChange: (J) => {
    J || r();
  }, modal: !1, children: [
    /* @__PURE__ */ p(xt.Trigger, { asChild: !0, children: /* @__PURE__ */ p("span", { style: { position: "fixed", inset: 0 }, "aria-hidden": "true" }) }),
    /* @__PURE__ */ p(xt.Portal, { children: /* @__PURE__ */ p(_s.Provider, { value: d, children: /* @__PURE__ */ p(Ws.Provider, { value: u.attrs, children: /* @__PURE__ */ p(Vs.Provider, { value: { chain: x, setChain: k, morph: l, keyboardOpened: S, setKeyboardOpened: C }, children: /* @__PURE__ */ p(ji.Provider, { value: M, children: /* @__PURE__ */ p(
      xt.Content,
      {
        ref: V,
        onPointerMoveCapture: Hs,
        ...u.attrs,
        "aria-label": s,
        "aria-labelledby": void 0,
        "data-ui-fixed": !0,
        className: "fixed ui-menu rounded-lg shadow-xl p-1 z-[9999] min-w-[180px] max-h-[85vh] overflow-y-auto scrollbar-custom",
        style: {
          fontSize: h,
          left: (W == null ? void 0 : W.left) ?? D.current.left,
          top: (W == null ? void 0 : W.top) ?? D.current.top,
          touchAction: "manipulation"
        },
        onPointerLeave: M.pointerLeave,
        children: i
      }
    ) }) }) }) }) })
  ] }) : null;
}, eb = ({ onClick: t, variant: e = "default", icon: n, disabled: r = !1, selected: i = !1, trailing: o, children: s }) => {
  const a = kt(), l = { padding: `${re(8, 12, a)}px ${re(12, 16, a)}px`, fontSize: re(12, 14, a) }, c = Ys(), u = N(c);
  u.current = c;
  const d = N(null), f = Hl();
  de(() => {
    var b;
    const g = { label: nc(s), activate: () => {
      r || t();
    } };
    return d.current = g, (b = u.current) == null ? void 0 : b.register(g);
  }, []);
  const h = c && d.current ? c.items.indexOf(d.current) : -1, m = !r && h >= 0 && h === c.highlightedIndex;
  return /* @__PURE__ */ A(
    xt.Item,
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
        !r && c && h >= 0 && Fo(g.nativeEvent) && c.setHighlighted(h, "pointer");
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
}, tb = () => /* @__PURE__ */ p(xt.Separator, { className: "ui-sep my-1" }), nb = (t) => /* @__PURE__ */ p(sc, { ...t, width: t.width || "min-w-[180px]!", contentClassName: "z-[10000]" }), pt = 8, ac = "[data-modal-stack]", po = 0.94;
function Aa({
  iconSize: t,
  boxSize: e,
  marginY: n,
  marginRight: r
}) {
  return /* @__PURE__ */ p(
    hr.Close,
    {
      "data-modal-close": !0,
      "aria-label": "Close",
      title: "Close",
      style: { width: e, height: e, marginTop: n, marginBottom: n, marginRight: r },
      className: "cursor-pointer inline-flex items-center justify-center shrink-0 rounded-md text-[color:var(--ui-modal-muted)] hover:text-[color:var(--ui-modal-title)] transition-colors",
      children: /* @__PURE__ */ p(Tr, { "aria-hidden": "true", style: { width: t, height: t } })
    }
  );
}
function Fr() {
  return typeof window < "u" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
function tr(t) {
  if (!t) return { top: 0, height: 0, bottom: 0 };
  const e = t.visualViewport, n = e ? e.offsetTop : 0, r = e ? e.height : t.innerHeight;
  return { top: n, height: r, bottom: n + r };
}
function _f(t, e, n) {
  const r = ++t.current;
  e.style.transition = "none", e.style.transformOrigin = "center", e.style.transform = `scale(${po})`, e.getBoundingClientRect(), requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      t.current === r && (e.style.transition = `transform ${on}ms ${cr}`, e.style.transform = "none", window.setTimeout(() => {
        t.current === r && (e.style.transition = "", e.style.transform = "", e.style.transformOrigin = "", n());
      }, on + 60));
    });
  });
}
function Ra(t, e, n) {
  const r = ++t.current, i = e.getBoundingClientRect(), o = 1 - po, s = { left: i.left + i.width * o / 2, top: i.top + i.height * o / 2, width: i.width * po, height: i.height * po };
  e.style.transition = `transform ${on}ms ${cr}, opacity 170ms ease`, e.style.transformOrigin = "0 0", e.style.transform = Pl(i, s), e.style.opacity = "0", window.setTimeout(() => {
    t.current === r && (e.style.visibility = "hidden", n(), requestAnimationFrame(() => {
      t.current !== r || e.isConnected || (e.style.transition = "", e.style.transform = "", e.style.transformOrigin = "", e.style.opacity = "", e.style.visibility = "");
    }));
  }, on + 60);
}
function Xo(t) {
  const e = t.parentNode;
  return e ? Array.from(e.children).filter((n) => vn(n) && n !== t && n.matches(ac) && (n.compareDocumentPosition(t) & Node.DOCUMENT_POSITION_FOLLOWING) !== 0).filter((n) => n.getAttribute("data-state") === "open") : [];
}
function Zi(t) {
  const e = t.parentNode;
  return e ? Array.from(e.children).filter((n) => vn(n) && n !== t && n.matches(ac) && (n.compareDocumentPosition(t) & Node.DOCUMENT_POSITION_PRECEDING) !== 0).filter((n) => n.getAttribute("data-state") === "open") : [];
}
function Co({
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
  const b = en(), y = zs(
    { mode: h, accent: g, surface: m, context: "surface" },
    b
  ), x = y.mode, k = y.surface, S = y.accent, C = N(null), M = N(null), D = N(null), E = kt(), w = re(20, 24, E), T = re(10, 12, E), R = re(12, 14, E), P = re(14, 16, E), q = re(20, 24, E), V = re(20, 24, E), W = re(20, 24, E), G = re(14, 16, E), J = re(16, 20, E), U = re(36, 44, E), se = -(U - Math.round(R * 1.42)) / 2, fe = -(U - Math.round(P * 1.42)) / 2, me = -(U - G) / 2, I = -(U - J) / 2, Oe = re(10, 12, E), Ke = re(12, 14, E), Me = re(8, 10, E), le = re(4, 6, E), ke = { padding: `${T}px ${w}px` }, Se = { fontSize: R }, Te = { padding: `${V}px ${q}px 16px ${q}px` }, F = { fontSize: P }, Y = { padding: `0 ${q}px 16px` }, j = { padding: `${W}px ${q}px` }, he = { fontSize: Oe, padding: `${le}px ${Me}px` }, [be, Fe] = ae(!1), Ce = N(null), O = ee((L) => {
    C.current = L, L && (Ce.current = L), Fe(L !== null);
  }, []), xe = Ar(), ce = Oi(), Re = N(ce);
  Re.current = ce;
  const H = N(null), ie = N(!1), [ye, Q] = ae(null), te = N(null), Le = N(!1), nt = N(!1), Ue = N(0), _e = N({ w: 0, h: 0 }), _ = N(!1), [ge, Ge] = ae(!1), [He, De] = ae(!1), an = N(0), Pt = N(!1), [Xt, Bt] = ae(!1), Lt = N(l);
  Lt.current = l;
  const rt = N(!1), Wt = N(!1), et = () => {
    Wt.current = !0, Ge(!0);
  }, dt = () => {
    Wt.current = !1, Ge(!1);
  };
  de(() => {
    t || (Q(null), _.current = !1, Le.current = !1, De(!1));
  }, [t]), ct(() => {
    if (t && !ie.current) {
      const L = Re.current ?? (typeof window < "u" ? window : null), we = (L == null ? void 0 : L.document) ?? (typeof document < "u" ? document : null);
      we && (Ce.current = null, H.current = Wd(we, C.current));
    }
    ie.current = t;
  }, [t]);
  const pn = ee((L) => {
    L.preventDefault();
    const we = H.current;
    if (!we) return;
    const ue = Ce.current;
    ue && (ue.isConnected || (H.current = null, qd(we, ue)));
  }, []);
  ct(() => {
    if (!t || _.current || !be || !C.current) return;
    _.current = !0;
    const L = C.current.getBoundingClientRect(), we = Re.current ?? null, ue = (we == null ? void 0 : we.innerWidth) ?? 0, qe = tr(we);
    Q({
      left: Math.max(pt, Math.min((ue - L.width) / 2, ue - L.width - pt)),
      top: Math.max(qe.top + pt, Math.min(qe.top + (qe.height - L.height) / 2, qe.bottom - L.height - pt))
    });
  }, [t, be]), ct(() => {
    if (!t || !be || !l || Fr() || !C.current) return;
    const L = C.current, we = Xo(L), ue = we[we.length - 1];
    et(), ue ? ko(an, L, ue.getBoundingClientRect(), dt) : _f(an, L, dt);
  }, [t, be]);
  const St = ee(() => {
    if (!d || Pt.current) return;
    const L = C.current, we = !!L && Xo(L).length > 0;
    if (!L || !l || Fr() || we) {
      e();
      return;
    }
    Pt.current = !0, Bt(!0), rt.current = !0, et(), Ra(an, L, () => {
      Pt.current = !1, Bt(!1), dt(), e();
    });
  }, [l, e, d]), Qt = ee(() => {
    const L = C.current;
    if (!L || rt.current || !Lt.current || Fr() || Xo(L).length > 0) return;
    const we = L.ownerDocument, ue = L.cloneNode(!0);
    ue.removeAttribute("data-modal-stack"), ue.removeAttribute("data-state"), ue.removeAttribute("role"), ue.removeAttribute("data-aria-hidden"), ue.removeAttribute("tabindex"), ue.setAttribute("aria-hidden", "true"), ue.style.pointerEvents = "none", we.body.appendChild(ue), Ra({ current: 0 }, ue, () => {
      ue.isConnected && ue.remove();
    });
  }, []);
  ct(() => () => Qt(), [Qt]);
  const lt = N(t);
  ct(() => {
    const L = lt.current;
    lt.current = t, L && !t && Qt();
  }, [t, be, Qt]), de(() => {
    if (!t || !be || !l || !C.current) return;
    const L = C.current, we = L.parentNode;
    if (!we) return;
    let ue = 0, qe = null, Ve = !1;
    const Xe = () => {
      ue = 0;
      const Ye = Zi(L);
      if (Ye.length > 0)
        L.style.opacity = "", L.style.pointerEvents = "", qe = Ye[Ye.length - 1].getBoundingClientRect(), Ve = !0, ue = requestAnimationFrame(Xe);
      else if (Ve) {
        Ve = !1, qe && !Fr() && (et(), ko(an, L, qe, dt)), qe = null;
        const z = Re.current ?? null;
        z == null || z.setTimeout(() => {
          !L || !L.isConnected || getComputedStyle(L).opacity !== "1" && (L.style.opacity = "1", L.style.pointerEvents = "");
        }, 240);
      }
    }, yt = new MutationObserver(() => {
      !ue && Zi(L).length > 0 && (ue = requestAnimationFrame(Xe));
    });
    return yt.observe(we, { childList: !0 }), () => {
      yt.disconnect(), ue && cancelAnimationFrame(ue);
    };
  }, [t, be]), de(() => {
    if (!be || !l || Fr() || !C.current) return;
    const L = C.current;
    let we = Math.round(L.getBoundingClientRect().height), ue = !1;
    const qe = new ResizeObserver(() => {
      if (!L.isConnected) return;
      const Ve = Math.round(L.getBoundingClientRect().height);
      if (!ue) {
        ue = !0, we = Ve;
        return;
      }
      if (Math.abs(Ve - we) < 1) return;
      if (te.current || Pt.current || Zi(L).length > 0) {
        we = Ve;
        return;
      }
      if (Wt.current) return;
      const Xe = we;
      we = Ve, et();
      const yt = L.getBoundingClientRect(), Ye = tr(Re.current ?? null), z = !Le.current && !nt.current, Pe = z ? Ye.top + (Ye.height - Xe) / 2 : yt.top, Ae = z ? Ye.top + (Ye.height - Ve) / 2 : yt.top;
      L.style.transition = "none", L.style.height = `${Xe}px`, z && (L.style.top = `${Pe}px`), M.current && (M.current.style.overflow = "hidden"), L.getBoundingClientRect(), requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          L.style.height === `${Xe}px` && (L.style.transition = `height ${on}ms ${cr}${z ? `, top ${on}ms ${cr}` : ""}`, L.style.height = `${Ve}px`, z && (L.style.top = `${Ae}px`), window.setTimeout(() => {
            L.style.height === `${Ve}px` && (L.style.transition = "", L.style.height = "", M.current && (M.current.style.overflow = ""), z && Q({ left: yt.left, top: Ae }), dt());
          }, on + 60));
        });
      });
    });
    return qe.observe(L), () => qe.disconnect();
  }, [be]), de(() => {
    if (!be || !C.current || l && !Fr()) return;
    const L = C.current, we = new ResizeObserver(() => {
      if (!L.isConnected || te.current || Pt.current || nt.current || Zi(L).length > 0) return;
      const ue = Re.current ?? null, qe = tr(ue), Ve = (ue == null ? void 0 : ue.innerWidth) ?? 0, Xe = L.getBoundingClientRect(), yt = Math.max(qe.top + pt, Math.min(Xe.top, qe.bottom - Xe.height - pt)), Ye = Math.max(pt, Math.min(Xe.left, Ve - Xe.width - pt));
      (Math.abs(yt - Xe.top) > 0.5 || Math.abs(Ye - Xe.left) > 0.5) && Q({ left: Ye, top: yt });
    });
    return we.observe(L), () => we.disconnect();
  }, [be, l]);
  const K = ee(() => {
    const L = C.current;
    if (!L) return null;
    const we = L.getBoundingClientRect();
    return { left: we.left, top: we.top, width: we.width, height: we.height };
  }, []), oe = ee((L, we) => {
    const ue = Re.current ?? null, qe = (ue == null ? void 0 : ue.innerWidth) ?? 0, Ve = tr(ue), Xe = K(), yt = Xe ? Xe.width : Math.min(qe - pt * 2, 576), Ye = Xe ? Xe.height : Math.min(Ve.height - pt * 2, 400);
    return {
      left: Math.max(pt, Math.min(L, qe - yt - pt)),
      top: Math.max(Ve.top + pt, Math.min(we, Ve.bottom - Ye - pt))
    };
  }, [K]);
  de(() => {
    if (!t) return;
    const L = Re.current ?? null, we = (L == null ? void 0 : L.visualViewport) ?? null;
    if (!L || !we) return;
    const ue = 120;
    nt.current = !1, _e.current = { w: L.innerWidth, h: L.innerHeight };
    let qe = 0;
    const Ve = () => {
      if (Pt.current || te.current) return;
      const yt = (L == null ? void 0 : L.innerHeight) ?? 0, Ye = (L == null ? void 0 : L.innerWidth) ?? 0, Pe = tr(L).height < yt - ue, Ae = yt < _e.current.h - ue && Ye === _e.current.w;
      Pe || Ae ? (nt.current = !0, Ue.current && (clearTimeout(Ue.current), Ue.current = 0)) : Ue.current || (Ue.current = (L == null ? void 0 : L.setTimeout(() => {
        nt.current = !1, Ue.current = 0, De(!1);
      }, 600)) ?? 0), De(nt.current), !qe && (qe = requestAnimationFrame(() => {
        var Fn;
        qe = 0;
        const Ct = C.current;
        if (!Ct) return;
        const bt = tr(Re.current ?? null), Ie = Ct.getBoundingClientRect(), zt = ((Fn = Re.current) == null ? void 0 : Fn.innerWidth) ?? 0, vt = (L == null ? void 0 : L.innerHeight) ?? 0, Gt = bt.height < vt - ue || vt < _e.current.h - ue && (L == null ? void 0 : L.innerWidth) === _e.current.w;
        _e.current = { w: (L == null ? void 0 : L.innerWidth) ?? 0, h: vt };
        const Kt = Ie.top >= bt.top + pt && Ie.bottom <= bt.bottom - pt, at = () => {
          Q({
            left: Math.max(pt, Math.min((zt - Ie.width) / 2, zt - Ie.width - pt)),
            top: Math.max(bt.top + pt, Math.min(bt.top + (bt.height - Ie.height) / 2, bt.bottom - Ie.height - pt))
          });
        };
        if (Gt && !ot) {
          if (Le.current) {
            Kt || Q(oe(Ie.left, Ie.top));
            return;
          }
          if (Kt) return;
          at();
          return;
        }
        if (!nt.current) {
          if (Le.current) {
            Kt || Q(oe(Ie.left, Ie.top));
            return;
          }
          Kt || at();
        }
      }));
    };
    we.addEventListener("resize", Ve), we.addEventListener("scroll", Ve);
    const Xe = () => {
      Pt.current || te.current || qe || (qe = requestAnimationFrame(() => {
        qe = 0;
        const yt = C.current;
        if (!yt) return;
        const Ye = Re.current ?? null, z = tr(Ye), Pe = (Ye == null ? void 0 : Ye.innerWidth) ?? 0, Ae = yt.getBoundingClientRect();
        if (Le.current) {
          Q(oe(Ae.left, Ae.top));
          return;
        }
        Q({
          left: Math.max(pt, Math.min((Pe - Ae.width) / 2, Pe - Ae.width - pt)),
          top: Math.max(z.top + pt, Math.min(z.top + (z.height - Ae.height) / 2, z.bottom - Ae.height - pt))
        });
      }));
    };
    return L.addEventListener("orientationchange", Xe), () => {
      we.removeEventListener("resize", Ve), we.removeEventListener("scroll", Ve), L.removeEventListener("orientationchange", Xe), qe && cancelAnimationFrame(qe), Ue.current && clearTimeout(Ue.current);
    };
  }, [t, oe]);
  const Ee = ee((L) => {
    if (L.target.closest("button")) return;
    Le.current = !0;
    const we = K();
    we && (Q(oe(we.left, we.top)), te.current = { startX: L.clientX, startY: L.clientY, posX: we.left, posY: we.top }, L.target.setPointerCapture(L.pointerId));
  }, [K, oe]), st = ee((L) => {
    const we = te.current;
    we && (L.preventDefault(), Q(oe(we.posX + L.clientX - we.startX, we.posY + L.clientY - we.startY)));
  }, [oe]), Je = ee(() => {
    te.current = null;
  }, []), Be = te.current !== null, it = ee(() => {
    Le.current = !1;
    const L = Re.current ?? null, we = tr(L), ue = (L == null ? void 0 : L.innerWidth) ?? 0, qe = C.current, Ve = qe ? qe.getBoundingClientRect() : { width: 0, height: 0 };
    Q({
      left: Math.max(pt, Math.min((ue - Ve.width) / 2, ue - Ve.width - pt)),
      top: Math.max(we.top + pt, Math.min(we.top + (we.height - Ve.height) / 2, we.bottom - Ve.height - pt))
    });
  }, []), ht = N(0), tt = ee(() => {
    const L = Date.now();
    L - ht.current < 300 ? (ht.current = 0, it()) : ht.current = L;
  }, [it]), Rt = ye !== null, It = Rt ? "" : "left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2", Ut = `${i ? `${i} w-full` : "max-w-xl w-full"}`, [mn, kn] = ae(null);
  de(() => {
    if (!t || u !== "visible-if-needed") {
      kn(null);
      return;
    }
    const L = Re.current ?? null;
    if (L)
      return Fl(L, (we) => {
        kn((ue) => {
          const qe = Math.max(0, Math.floor(we.usable.height - pt * 2));
          return ue === qe ? ue : qe;
        });
      });
  }, [t, u]);
  const On = u === "visible-if-needed", Sn = On ? mn ?? (() => {
    const L = Re.current ?? null;
    return L ? Math.max(0, Math.floor(Sr(L).usable.height - pt * 2)) : 0;
  })() : null, $n = {
    ...Rt ? { left: ye.left, top: ye.top } : {},
    width: `min(100%, calc(100dvw - ${pt * 2}px))`,
    /* Keyboard up: legacy modals drop the max-height clamp and keep natural
       size; fit opt-ins cap to the visible usable frame. */
    ...On ? { maxHeight: `${Sn}px`, overflowY: "auto" } : He ? {} : { maxHeight: `calc(100dvh - ${pt * 2}px)` }
  }, jn = ee((L) => {
    if (L.key !== "Enter" || L.shiftKey || L.metaKey || L.ctrlKey || L.altKey) return;
    const we = L.target, ue = D.current;
    if (!(!!we.closest("[data-modal-close]") || !!ue && ue.contains(we) && !!we.closest('button, a, [role="button"]')) && we.closest('input, textarea, select, button, a, [contenteditable], [role="button"], [role="menuitem"], [role="option"], [role="radio"], [role="checkbox"]') || document.querySelector('[data-radix-menu-content][data-state="open"], [data-radix-popper-content-wrapper][data-state="open"]') || !ue) return;
    const Ve = Array.from(ue.querySelectorAll("button[data-modal-confirm]")), Xe = Ve.length > 0 ? Ve : Array.from(ue.querySelectorAll("button")), yt = Xe[Xe.length - 1];
    !yt || yt.disabled || (L.preventDefault(), yt.click());
  }, []);
  return /* @__PURE__ */ p(Os, { theme: y, children: /* @__PURE__ */ p(hr.Root, { open: t, onOpenChange: (L) => {
    L || St();
  }, children: /* @__PURE__ */ A(hr.Portal, { container: xe ?? void 0, children: [
    /* @__PURE__ */ p(
      hr.Overlay,
      {
        className: `ui-modal-overlay fixed inset-0 z-[9999]${Xt ? " ui-modal-overlay-closing" : ""}`,
        style: { touchAction: "manipulation" },
        onTouchEnd: (L) => {
          document.querySelector('[data-radix-menu-content][data-state="open"], [data-radix-popper-content-wrapper][data-state="open"]') || (L.preventDefault(), f && St());
        }
      }
    ),
    /* @__PURE__ */ A(
      hr.Content,
      {
        ref: O,
        "aria-modal": "true",
        onCloseAutoFocus: pn,
        onKeyDown: jn,
        onInteractOutside: (L) => {
          f || L.preventDefault();
        },
        "data-modal-stack": !0,
        "data-fit": On ? "visible-if-needed" : void 0,
        "data-mode": x,
        "data-accent": S,
        "data-surface": k,
        className: `ui-modal fixed z-[10000] bg-[var(--ui-modal-bg)] border border-[color:var(--ui-modal-border)] rounded-lg shadow-xl overflow-hidden flex flex-col focus:outline-none ${It} ${Ut}`,
        style: { touchAction: "manipulation", colorScheme: x, ...Object.keys($n).length > 0 ? $n : {} },
        children: [
          c ? /* @__PURE__ */ A(
            "div",
            {
              style: Te,
              className: `flex items-center justify-between ${Be ? "cursor-grabbing" : "cursor-grab"}`,
              "data-testid": "modal-header",
              onPointerDown: (L) => {
                ge || Ee(L);
              },
              onPointerMove: st,
              onPointerUp: Je,
              onClick: tt,
              children: [
                /* @__PURE__ */ p(hr.Title, { style: F, className: "font-bold text-[color:var(--ui-modal-title)] truncate", children: n }),
                d && /* @__PURE__ */ p(
                  Aa,
                  {
                    iconSize: J,
                    boxSize: U,
                    marginY: fe,
                    marginRight: I
                  }
                )
              ]
            }
          ) : /* @__PURE__ */ A(
            "div",
            {
              style: ke,
              className: `ui-modal-header flex items-center justify-between border-b border-[color:var(--ui-modal-header-border)] shrink-0 bg-[var(--ui-modal-header-bg)] ${Be ? "cursor-grabbing" : "cursor-grab"}`,
              "data-testid": "modal-header",
              onPointerDown: (L) => {
                ge || Ee(L);
              },
              onPointerMove: st,
              onPointerUp: Je,
              onClick: tt,
              children: [
                /* @__PURE__ */ A("div", { className: "flex items-center gap-2 min-w-0", children: [
                  r && /* @__PURE__ */ p("span", { className: "text-[color:var(--ui-modal-icon)] shrink-0", children: r }),
                  /* @__PURE__ */ p(hr.Title, { style: Se, className: "font-bold text-[color:var(--ui-modal-title)] truncate", children: n })
                ] }),
                /* @__PURE__ */ A("div", { className: "flex items-center gap-2", children: [
                  a && /* @__PURE__ */ A("button", { onClick: a, style: he, className: "cursor-pointer flex items-center gap-1 text-[color:var(--ui-modal-muted)] hover:text-[color:var(--ui-modal-muted-hover)] transition-colors bg-[var(--ui-modal-control-bg)] hover:bg-[var(--ui-modal-control-hover-bg)] rounded shrink-0", children: [
                    /* @__PURE__ */ p(ei, { style: { width: Ke, height: Ke } }),
                    "Reset"
                  ] }),
                  d && /* @__PURE__ */ p(
                    Aa,
                    {
                      iconSize: G,
                      boxSize: U,
                      marginY: se,
                      marginRight: me
                    }
                  )
                ] })
              ]
            }
          ),
          /* @__PURE__ */ p("div", { ref: M, "data-testid": "modal-body", style: c ? Y : void 0, className: "overflow-y-auto flex-1 min-h-0 bg-[var(--ui-modal-body-bg)] text-[color:var(--ui-modal-body-text)]", children: s }),
          o && /* @__PURE__ */ p("div", { ref: D, style: c ? j : void 0, className: c ? "" : "shrink-0", children: c ? /* @__PURE__ */ p("div", { className: "flex items-center justify-end gap-2", children: o }) : o })
        ]
      }
    )
  ] }) }) });
}
function ps({ children: t }) {
  const e = kt(), n = re(20, 24, e), r = re(8, 12, e);
  return /* @__PURE__ */ p("div", { className: "flex items-center justify-end gap-3 border-t border-[color:var(--ui-modal-border)] bg-[var(--ui-modal-footer-bg)]", style: { padding: `${r}px ${n}px` }, children: t });
}
const jf = "inline-flex items-center gap-2 rounded-lg text-xs transition cursor-pointer select-none whitespace-nowrap active:shadow-[inset_0_0_0_2px_var(--ui-panel-bg)]", Wf = {
  zinc: "bg-[var(--ui-btn-solid-bg)] text-[color:var(--ui-btn-solid-text)] font-semibold border border-[color:var(--ui-btn-solid-border)] hover:bg-[var(--ui-btn-solid-hover-bg)] hover:border-[color:var(--ui-btn-solid-hover-border)] disabled:opacity-40 disabled:cursor-not-allowed",
  accent: "bg-[var(--ui-accent-solid)] text-[color:var(--ui-accent-action-text)] font-semibold border border-transparent hover:bg-[var(--ui-accent-solid-hover)] disabled:opacity-40 disabled:cursor-not-allowed",
  danger: "bg-[var(--ui-danger-solid)] text-white font-semibold border border-[color:var(--ui-danger-solid)] hover:bg-[var(--ui-danger-solid-hover)] disabled:opacity-40 disabled:cursor-not-allowed"
}, qf = {
  /* Transparent border on every variant — auto-height buttons add the border
     to their height, so the bordered hero would otherwise be 2px taller. */
  ghost: "border border-transparent text-[color:var(--ui-text-muted)] font-medium hover:bg-[var(--ui-footer-ghost-hover-bg)] hover:text-[color:var(--ui-text-strong)] disabled:opacity-50",
  danger: "border border-transparent text-[color:var(--ui-danger-text)] font-medium hover:bg-[var(--ui-danger-hover-bg)] hover:text-[color:var(--ui-danger-hover-text)] disabled:opacity-50",
  "danger-solid": "border border-transparent bg-[var(--ui-danger-solid)] text-white font-semibold hover:bg-[var(--ui-danger-solid-hover)] disabled:opacity-40 disabled:cursor-not-allowed"
};
function ir({
  variant: t = "hero",
  tone: e = "zinc",
  className: n = "",
  type: r = "button",
  ...i
}) {
  const o = ar({ px: 24, py: 8, fs: 12 }, { px: 28, py: 10, fs: 14 });
  return /* @__PURE__ */ p(
    "button",
    {
      type: r,
      style: o,
      className: `${jf} ${t === "hero" ? Wf[e] : qf[t]} ${n}`,
      ...i
    }
  );
}
function Jn(t = "md") {
  const e = ot && Il() > 0;
  return t === "sm" ? `${e ? "px-3 py-2 text-sm" : "px-2 py-1.5 text-xs"} ui-input ui-touch-editable` : `${e ? "px-4 py-3 text-sm" : "px-3 py-1.5 text-xs"} ui-input ui-touch-editable`;
}
const Vf = "max(16px, 1rem)";
function lc(t = "md") {
  const e = t === "sm" ? ar({ px: 8, py: 6, fs: 12 }, { px: 12, py: 8, fs: 14 }) : ar({ px: 10, py: 5, fs: 12 }, { px: 14, py: 9, fs: 14 });
  return ot ? { ...e, fontSize: Vf } : e;
}
const cc = Hn(null);
function rb() {
  const t = Kn(cc);
  if (!t) throw new Error("useDialog must be used within DialogProvider");
  return t;
}
function ib({ children: t, theme: e, accent: n, surface: r }) {
  const [i, o] = ae(null), [s, a] = ae(!1), l = N(null), c = kt(), u = re(16, 20, c), d = re(12, 14, c), f = lc(), h = N(i);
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
  de(() => {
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
  }, [i, s]), k = i !== null;
  de(() => {
    if (!k) return;
    const C = (M) => {
      M.key !== "Enter" || M.shiftKey || M.metaKey || M.ctrlKey || M.altKey || (M.preventDefault(), M.stopImmediatePropagation(), !sn(M) && x());
    };
    return document.addEventListener("keydown", C, !0), () => document.removeEventListener("keydown", C, !0);
  }, [k, x]);
  const S = ee(() => {
    i && (i.kind === "confirm" ? i.resolve(!1) : i.kind === "prompt" ? i.resolve(null) : i.resolve(), o(null));
  }, [i]);
  return /* @__PURE__ */ A(cc.Provider, { value: { confirm: g, prompt: b, alert: y }, children: [
    t,
    k && /* @__PURE__ */ p(
      Co,
      {
        open: !0,
        onClose: S,
        closable: (i == null ? void 0 : i.kind) !== "alert",
        dismissOnBackdrop: (i == null ? void 0 : i.kind) !== "alert",
        title: (i == null ? void 0 : i.options.title) ?? "",
        width: "max-w-sm",
        flat: !0,
        footer: i && /* @__PURE__ */ A(Tt, { children: [
          i.kind !== "alert" && /* @__PURE__ */ p(ir, { variant: "ghost", onClick: S, children: "Cancel" }),
          i.kind === "alert" ? /* @__PURE__ */ p(ir, { onClick: x, children: "OK" }) : i.kind === "confirm" ? /* @__PURE__ */ p(
            ir,
            {
              "data-modal-confirm": !0,
              variant: i.options.danger ? "danger-solid" : "hero",
              onClick: x,
              children: "Confirm"
            }
          ) : /* @__PURE__ */ p(ir, { "data-modal-confirm": !0, onClick: x, children: "Save" })
        ] }),
        children: /* @__PURE__ */ A("div", { className: "flex flex-col", style: { gap: u }, children: [
          (i == null ? void 0 : i.options.message) && /* @__PURE__ */ p("p", { style: { fontSize: d }, className: "text-[color:var(--ui-text-muted)] leading-relaxed", children: i.options.message }),
          (i == null ? void 0 : i.kind) === "confirm" && i.options.suppressKey && /* @__PURE__ */ p(
            Jl,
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
const Yf = 500, Uf = 250, Gf = 5, En = 88, Ia = 4;
function Jf(t, e) {
  const n = t.querySelectorAll("circle")[1], r = 2 * Math.PI * 40;
  n.style.strokeDasharray = String(r), n.style.strokeDashoffset = String(r);
  const i = performance.now(), o = (s) => {
    const a = s - i, l = Math.min(a / e, 1);
    n.style.strokeDashoffset = String(r * (1 - l)), l < 1 && requestAnimationFrame(o);
  };
  requestAnimationFrame(o);
}
function Xf({ x: t, y: e, ms: n }) {
  const r = N(null), i = Ar();
  return de(() => {
    r.current && Jf(r.current, n);
  }, [n]), Pi(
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
              strokeWidth: Ia + 2,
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
              strokeWidth: Ia,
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
function ob() {
  return { "data-no-longpress": "true" };
}
function Qf(t) {
  const e = t.tagName;
  return !!(e === "INPUT" || e === "TEXTAREA" || e === "SELECT" || e === "BUTTON" || t.isContentEditable || t.closest("[data-no-longpress]") || t.closest("button, input, select, textarea"));
}
function sb({
  children: t,
  showRing: e = !0,
  longPressMs: n = Yf,
  targetSelector: r = "[data-context-menu]",
  shouldStartLongPress: i,
  onLongPress: o
}) {
  const [s, a] = ae(null), l = zi(), c = N(null), u = N(null), d = N({ x: 0, y: 0, target: null }), f = N(!1), h = Math.min(Uf, n * 0.5), m = N(i);
  m.current = i;
  const g = N(o);
  return g.current = o, de(() => {
    if (!ot || !l) return;
    const b = (S) => {
      if (!ds(S.pointerType) || S.button !== 0) return;
      const C = S.target;
      if (!C.closest(r) || (m.current ? !m.current(C) : Qf(C))) return;
      const M = S.clientX, D = S.clientY;
      d.current = { x: M, y: D, target: S.target }, f.current = !0, e && (u.current = setTimeout(() => a({ x: M, y: D }), h)), c.current = setTimeout(() => {
        if (!f.current) return;
        u.current && (clearTimeout(u.current), u.current = null), a(null);
        const E = d.current.target;
        if (!E) return;
        const w = g.current;
        if (w) {
          w(E, M, D);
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
      Math.sqrt(C * C + M * M) > Gf && (clearTimeout(c.current), c.current = null, u.current && (clearTimeout(u.current), u.current = null), f.current = !1, a(null));
    }, x = () => {
      c.current !== null && (clearTimeout(c.current), c.current = null), u.current !== null && (clearTimeout(u.current), u.current = null), f.current = !1, a(null);
    }, k = (S) => {
      ds(S.pointerType) && (c.current !== null && (clearTimeout(c.current), c.current = null), u.current !== null && (clearTimeout(u.current), u.current = null), f.current = !1, a(null));
    };
    return l == null || l.addEventListener("pointerdown", b), l.addEventListener("pointermove", y), l.addEventListener("pointerup", x), l.addEventListener("pointercancel", x), l.addEventListener("pointerleave", k), () => {
      l.removeEventListener("pointerdown", b), l.removeEventListener("pointermove", y), l.removeEventListener("pointerup", x), l == null || l.removeEventListener("pointercancel", x), l == null || l.removeEventListener("pointerleave", k), c.current !== null && clearTimeout(c.current), u.current !== null && clearTimeout(u.current);
    };
  }, [e, n, h, r]), /* @__PURE__ */ A(Tt, { children: [
    t,
    e && s && /* @__PURE__ */ p(Xf, { x: s.x, y: s.y, ms: n - h })
  ] });
}
function ab() {
  const t = Gd();
  return Ud ? t === null || ds(t) : !1;
}
const Zf = {
  border: "1px solid #d4d4d8",
  background: "rgba(255,255,255,0.94)",
  color: "#52525b",
  boxShadow: "0 2px 8px rgba(0,0,0,0.14)"
}, eh = {
  border: "2px solid #2563eb",
  background: "#2563eb",
  color: "#fff",
  boxShadow: "0 4px 16px rgba(37,99,235,0.4)"
}, th = {
  border: "1px solid #f59e0b",
  background: "rgba(255, 251, 235, 0.94)",
  color: "#b45309",
  boxShadow: "0 2px 8px rgba(0,0,0,0.14)"
};
function lb({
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
        ...e ? th : t ? eh : Zf,
        ...n
      },
      ...s,
      children: o
    }
  );
}
const Tn = 1900, An = 2100;
function Cr(t, e) {
  return new Date(t, e + 1, 0).getDate();
}
function Bn(t, e, n) {
  return `${t}-${String(e + 1).padStart(2, "0")}-${String(n).padStart(2, "0")}`;
}
function br(t) {
  const e = /^(\d{4})-(\d{2})-(\d{2})$/.exec(t);
  if (!e) return null;
  const n = Number(e[1]), r = Number(e[2]) - 1, i = Number(e[3]);
  return r < 0 || r > 11 || i < 1 || i > Cr(n, r) ? null : { year: n, month: r, day: i };
}
function uc(t, e, n) {
  const r = t * 12 + e + n;
  let i = Math.floor(r / 12), o = (r % 12 + 12) % 12;
  return i < Tn && (i = Tn, o = 0), i > An && (i = An, o = 11), { year: i, month: o };
}
function pr(t, e) {
  const n = new Date(t.year, t.month, t.day + e), r = { year: n.getFullYear(), month: n.getMonth(), day: n.getDate() };
  return r.year < Tn || r.year > An ? null : r;
}
function ms(t, e) {
  const n = uc(t.year, t.month, e);
  if (n.year < Tn || n.year > An) return null;
  const r = Math.min(t.day, Cr(n.year, n.month));
  return { year: n.year, month: n.month, day: r };
}
function nh(t) {
  return t === "ArrowLeft" || t === "ArrowRight" || t === "ArrowUp" || t === "ArrowDown" || t === "Home" || t === "End" || t === "PageUp" || t === "PageDown";
}
function rh(t, e, n = {}) {
  const r = br(t);
  if (!r) return t;
  let i = r;
  switch (e) {
    case "ArrowLeft":
      i = pr(r, -1);
      break;
    case "ArrowRight":
      i = pr(r, 1);
      break;
    case "ArrowUp":
      i = pr(r, -7);
      break;
    case "ArrowDown":
      i = pr(r, 7);
      break;
    case "Home":
      i = pr(r, -new Date(r.year, r.month, r.day).getDay());
      break;
    case "End":
      i = pr(r, 6 - new Date(r.year, r.month, r.day).getDay());
      break;
    case "PageUp":
      i = ms(r, n.shiftKey ? -12 : -1);
      break;
    case "PageDown":
      i = ms(r, n.shiftKey ? 12 : 1);
      break;
  }
  return i ? Bn(i.year, i.month, i.day) : t;
}
const ih = {
  weekday: "long",
  year: "numeric",
  month: "long",
  day: "numeric"
};
function dc(t, e, n, r) {
  return new Date(t, e, n).toLocaleDateString(r, ih);
}
function oh(t, e) {
  const n = br(t);
  return n ? dc(n.year, n.month, n.day, e) : t;
}
function mi(t, e, n) {
  return new Date(t, e, 1).toLocaleDateString(n, { month: "long", year: "numeric" });
}
function sh(t) {
  try {
    return new Intl.RelativeTimeFormat(t, { numeric: "auto" }).format(0, "day");
  } catch {
    return "today";
  }
}
function ah(t, e, n, r = {}) {
  const i = dc(t, e, n, r.locale);
  return r.today ? `${i}, ${sh(r.locale)}` : i;
}
const lh = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"], ch = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
function cb({ selected: t, onChange: e, theme: n, showChips: r = !0, className: i = "", initialView: o }) {
  const s = en(), a = n ?? (s == null ? void 0 : s.mode) ?? "light", l = /* @__PURE__ */ new Date(), c = (() => {
    if (!o) return l;
    const _ = /* @__PURE__ */ new Date(o + "T00:00:00");
    return isNaN(_.getTime()) ? l : _;
  })(), u = Bn(l.getFullYear(), l.getMonth(), l.getDate()), [d, f] = ae(c.getFullYear()), [h, m] = ae(c.getMonth()), [g, b] = ae("days"), [y, x] = ae(null), [k, S] = ae(() => Bn(c.getFullYear(), c.getMonth(), c.getDate())), C = N(/* @__PURE__ */ new Map()), M = N(/* @__PURE__ */ new Map()), D = N(/* @__PURE__ */ new Map()), E = N(null), w = N(null), T = N(null), R = We(() => new Set(t), [t]), P = (_) => {
    R.has(_) ? e(t.filter((ge) => ge !== _)) : e([...t, _]);
  }, q = (_) => {
    const ge = t.indexOf(_);
    T.current = { index: Math.max(ge, 0), removedKey: _ }, P(_);
  }, V = We(() => {
    const _ = Cr(d, h), ge = new Date(d, h, 1).getDay(), Ge = [];
    for (let He = 0; He < ge; He++) Ge.push({ key: `pad-${He}`, day: 0, empty: !0 });
    for (let He = 1; He <= _; He++) Ge.push({ key: Bn(d, h, He), day: He, empty: !1 });
    return Ge;
  }, [d, h]), W = `${d}-${String(h + 1).padStart(2, "0")}-`, G = (_) => _.startsWith(W), J = t.find(G), U = G(k) ? k : G(u) ? u : J ?? Bn(d, h, 1), se = (_) => {
    const ge = C.current.get(_);
    return ge ? (ge.focus(), !0) : !1;
  };
  de(() => {
    if (g !== "days") return;
    const _ = E.current;
    if (!_) return;
    const ge = C.current.get(_);
    ge && (E.current = null, ge.focus());
  }, [g, d, h, V]), de(() => {
    if (g !== "months") return;
    const _ = w.current;
    if (_ == null) return;
    const ge = M.current.get(_);
    ge && (w.current = null, ge.focus());
  }, [g, d, h]), de(() => {
    const _ = T.current;
    if (!_ || t.includes(_.removedKey)) return;
    T.current = null;
    const ge = t[Math.min(_.index, t.length - 1)], Ge = ge != null ? D.current.get(ge) : void 0;
    if (Ge) {
      Ge.focus();
      return;
    }
    if (g === "days") {
      const He = G(_.removedKey) ? _.removedKey : U;
      He !== k && S(He);
      const De = C.current.get(He);
      De && De.focus();
    } else {
      const He = M.current.get(h);
      He && He.focus();
    }
  }, [t, g, d, h, k, U]);
  const fe = (_) => f((ge) => Math.max(Tn, Math.min(An, ge + _))), me = (_) => {
    const ge = uc(d, h, _);
    if (ge.year === d && ge.month === h) return;
    const Ge = br(U), He = Math.min((Ge == null ? void 0 : Ge.day) ?? 1, Cr(ge.year, ge.month));
    f(ge.year), m(ge.month), S(Bn(ge.year, ge.month, He));
  }, I = () => {
    if (y === null) return;
    const _ = parseInt(y, 10);
    !isNaN(_) && _ >= Tn && _ <= An && f(_), x(null);
  }, Oe = () => {
    w.current = h, b("months");
  }, Ke = (_) => {
    m(_), b("days");
    const ge = `${d}-${String(_ + 1).padStart(2, "0")}-`;
    let He = t.find((De) => De.startsWith(ge)) ?? (d === l.getFullYear() && _ === l.getMonth() ? u : Bn(d, _, 1));
    br(He) || (He = Bn(d, _, 1)), S(He), E.current = He;
  }, Me = () => {
    f(l.getFullYear()), m(l.getMonth()), b("days"), S(u), E.current = u;
  }, le = (_) => {
    const ge = br(_);
    ge && (S(_), ge.year !== d || ge.month !== h ? (E.current = _, f(ge.year), m(ge.month)) : se(_));
  }, ke = (_, ge) => {
    if (_.altKey || _.ctrlKey || _.metaKey || !nh(_.key)) return;
    _.preventDefault();
    const Ge = rh(ge, _.key, { shiftKey: _.shiftKey });
    Ge !== ge && le(Ge);
  }, Se = (_) => t.some((ge) => ge.startsWith(`${d}-${String(_ + 1).padStart(2, "0")}`)), Te = kt(), F = re(4, 8, Te), Y = re(16, 20, Te), j = re(10, 11, Te), he = re(6, 8, Te), be = re(12, 14, Te), Fe = re(6, 10, Te), Ce = re(12, 14, Te), O = re(8, 12, Te), xe = re(10, 12, Te), ce = re(6, 10, Te), Re = re(2, 6, Te), H = re(64, 80, Te), ie = { padding: F }, ye = { width: Y, height: Y }, Q = { fontSize: j, paddingTop: he, paddingBottom: he }, te = { fontSize: be, paddingTop: Fe, paddingBottom: Fe }, Le = { fontSize: Ce, paddingTop: O, paddingBottom: O }, nt = { fontSize: xe, padding: `${Re}px ${ce}px` }, Ue = "bg-[var(--ui-date-selected-bg)] text-[color:var(--ui-date-selected-text)] hover:bg-[var(--ui-date-selected-hover-bg)]", _e = "text-[color:var(--ui-text)] hover:bg-[var(--ui-card-hover)]";
  return /* @__PURE__ */ A("div", { "data-mode": a, "data-accent": s == null ? void 0 : s.accent, "data-surface": s == null ? void 0 : s.surface, className: `border rounded-lg overflow-hidden w-full border-[color:var(--ui-border-strong)] bg-[var(--ui-date-body-bg)] text-[color:var(--ui-text)] ${i}`, children: [
    /* @__PURE__ */ A("div", { className: "flex items-center justify-between px-3 py-2 border-b bg-[var(--ui-date-header-bg)] text-[color:var(--ui-date-header-text)] border-[color:var(--ui-border)]", children: [
      /* @__PURE__ */ p(
        "button",
        {
          type: "button",
          onClick: () => g === "months" ? fe(-1) : me(-1),
          style: ie,
          className: "rounded transition-colors text-[color:var(--ui-date-header-muted)] hover:bg-[var(--ui-date-header-hover)] hover:text-[color:var(--ui-date-header-text)]",
          "aria-label": g === "months" ? "Previous year" : "Previous month",
          children: /* @__PURE__ */ p(Cl, { style: ye })
        }
      ),
      g === "days" ? /* @__PURE__ */ p(
        "button",
        {
          type: "button",
          onClick: Oe,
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
          onChange: (_) => x(_.target.value.replace(/\D/g, "").slice(0, 4)),
          onFocus: (_) => _.target.select(),
          onBlur: I,
          onKeyDown: (_) => {
            _.key === "Enter" && (_.preventDefault(), I()), _.key === "Escape" && x(null);
          },
          style: { width: H },
          className: "text-sm text-center font-semibold rounded outline-none py-0.5 bg-[var(--ui-date-header-hover)] text-[color:var(--ui-date-header-text)] ui-touch-editable"
        }
      ),
      /* @__PURE__ */ p(
        "button",
        {
          type: "button",
          onClick: () => g === "months" ? fe(1) : me(1),
          style: ie,
          className: "rounded transition-colors text-[color:var(--ui-date-header-muted)] hover:bg-[var(--ui-date-header-hover)] hover:text-[color:var(--ui-date-header-text)]",
          "aria-label": g === "months" ? "Next year" : "Next month",
          children: /* @__PURE__ */ p(vo, { style: ye })
        }
      )
    ] }),
    /* @__PURE__ */ p("div", { role: "status", "aria-live": "polite", "aria-atomic": "true", className: "ui-visually-hidden", children: mi(d, h) }),
    g === "months" ? /* @__PURE__ */ A("div", { children: [
      /* @__PURE__ */ p("div", { role: "group", "aria-label": "Months", className: "grid grid-cols-3 text-center", children: ch.map((_, ge) => /* @__PURE__ */ A(
        "button",
        {
          ref: (Ge) => {
            Ge ? M.current.set(ge, Ge) : M.current.delete(ge);
          },
          type: "button",
          onClick: () => Ke(ge),
          "aria-label": mi(d, ge),
          "aria-current": ge === h ? "true" : void 0,
          style: Le,
          className: `relative font-medium transition-colors border-b border-[color:var(--ui-border)] ${ge === h ? Ue : _e}`,
          children: [
            _,
            Se(ge) && /* @__PURE__ */ p("span", { className: `absolute bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full ${ge === h ? "bg-[var(--ui-date-selected-text)]" : "bg-[var(--ui-accent-solid)]"}` })
          ]
        },
        _
      )) }),
      /* @__PURE__ */ p("div", { className: "text-center border-t border-[color:var(--ui-border)]", children: /* @__PURE__ */ p(
        "button",
        {
          type: "button",
          onClick: Me,
          style: { paddingTop: Fe, paddingBottom: Fe, fontSize: be },
          className: "px-3 font-semibold rounded transition-colors text-[color:var(--ui-text-muted)] hover:text-[color:var(--ui-text-strong)] hover:bg-[var(--ui-card-hover)]",
          children: "Today"
        }
      ) })
    ] }) : /* @__PURE__ */ A(
      "div",
      {
        role: "group",
        "aria-label": mi(d, h),
        className: "grid grid-cols-7 text-center",
        children: [
          lh.map((_) => /* @__PURE__ */ p("div", { "aria-hidden": "true", style: Q, className: "font-semibold uppercase tracking-wider border-b text-[color:var(--ui-text-faint)] border-[color:var(--ui-border)]", children: _ }, _)),
          V.map((_) => _.empty ? /* @__PURE__ */ p("div", {}, _.key) : /* @__PURE__ */ p(
            "button",
            {
              ref: (ge) => {
                ge ? C.current.set(_.key, ge) : C.current.delete(_.key);
              },
              type: "button",
              onClick: () => P(_.key),
              onFocus: () => S(_.key),
              onKeyDown: (ge) => ke(ge, _.key),
              tabIndex: _.key === U ? 0 : -1,
              "aria-pressed": R.has(_.key),
              "aria-current": _.key === u ? "date" : void 0,
              "aria-label": ah(d, h, _.day, { today: _.key === u }),
              style: te,
              className: `font-medium transition-colors border-b border-[color:var(--ui-border)] ${R.has(_.key) ? Ue : _e}`,
              children: _.day
            },
            _.key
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
      /* @__PURE__ */ p("div", { className: "flex flex-wrap gap-1", children: t.map((_) => {
        const ge = /* @__PURE__ */ new Date(_ + "T00:00:00"), Ge = ge.getFullYear() === l.getFullYear() ? ge.toLocaleString("default", { month: "short", day: "numeric" }) : ge.toLocaleString("default", { month: "short", day: "numeric", year: "numeric" });
        return /* @__PURE__ */ A(
          "button",
          {
            ref: (He) => {
              He ? D.current.set(_, He) : D.current.delete(_);
            },
            type: "button",
            onClick: () => q(_),
            "aria-label": `Remove ${Ge} — ${oh(_)}`,
            style: nt,
            className: "inline-flex items-center gap-1 rounded font-medium cursor-pointer transition-colors bg-[var(--ui-date-chip-bg)] text-[color:var(--ui-date-chip-text)] hover:bg-[var(--ui-date-chip-hover-bg)]",
            children: [
              Ge,
              /* @__PURE__ */ p("span", { className: "leading-none text-[color:var(--ui-text-muted)]", "aria-hidden": "true", children: "×" })
            ]
          },
          _
        );
      }) })
    ] })
  ] });
}
function ub({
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
  const h = (S) => e instanceof Set ? e.has(S) : e.includes(S), m = kt(), g = re(12, 16, m), b = re(8, 12, m), y = re(12, 14, m), x = re(16, 20, m), k = r != null || i != null;
  return /* @__PURE__ */ A("div", { className: f, ...d ? { "data-theme": d } : {}, children: [
    k && /* @__PURE__ */ A("div", { className: "flex items-center justify-between ui-checklist-header", children: [
      r != null && /* @__PURE__ */ p("span", { className: "ui-checklist-title", children: r }),
      i != null && /* @__PURE__ */ p("button", { type: "button", disabled: c, onClick: i, className: "ui-checklist-toggleall", children: s ?? (o ? "Deselect all" : "Select all") })
    ] }),
    /* @__PURE__ */ A(
      "div",
      {
        className: `ui-checklist scrollbar-custom ${c ? "ui-checklist-disabled" : ""}`,
        style: l ? { maxHeight: l, overflowY: "auto" } : void 0,
        children: [
          t.map((S) => {
            const C = h(S.id), M = /* @__PURE__ */ p(Bs, { checked: C, size: x });
            return /* @__PURE__ */ A(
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
function db({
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
  const f = kt(), h = l ? 10 : re(12, 16, f), m = l ? 6 : re(8, 12, f), g = l ? 12 : re(12, 14, f), b = l ? 14 : re(16, 20, f), y = kr(), x = kr(), k = o ?? (r != null ? x : void 0);
  return /* @__PURE__ */ A("div", { className: d, ...u ? { "data-theme": u } : {}, children: [
    r != null && /* @__PURE__ */ p("div", { className: "flex items-center justify-between ui-checklist-header", children: /* @__PURE__ */ p("span", { id: x, className: "ui-checklist-title", children: r }) }),
    /* @__PURE__ */ A(
      "div",
      {
        role: "radiogroup",
        "aria-label": k ? void 0 : i,
        "aria-labelledby": k,
        className: `ui-checklist scrollbar-custom ${c ? "ui-checklist-disabled" : ""}`,
        style: a ? { maxHeight: a, overflowY: "auto" } : void 0,
        children: [
          t.map((S) => {
            const C = e === S.id;
            return /* @__PURE__ */ A(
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
const fb = ({
  className: t,
  children: e,
  reference: n,
  placement: r = "top",
  anchorMode: i = "visible",
  offset: o = 8
}) => {
  const s = Oi(), { refs: a, floatingStyles: l } = gd({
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
      El(o),
      Tl({ padding: 8 }),
      Al({ padding: 8 }),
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
    whileElementsMounted: yd
  });
  return ct(() => {
    n && a.setReference(n);
  }, [n, a]), /* @__PURE__ */ A(Tt, { children: [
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
}, uh = 100;
let Wr = null;
function dh(t) {
  Wr && Wr !== t && Wr(), Wr = t;
}
function $a(t) {
  Wr === t && (Wr = null);
}
function fh(t, e) {
  if (!e || !Mt.isValidElement(t)) return {};
  const n = t.props;
  if (n["aria-label"] || n.title) return {};
  const r = n.children;
  if (typeof r == "string" ? r.trim().length > 0 : Array.isArray(r) ? r.some((s) => typeof s == "string" && s.trim().length > 0) : !1) return {};
  const o = e.split(`
`)[0].replace(/^•\s*/, "").trim().slice(0, 80);
  return o ? { "aria-label": o } : {};
}
const mr = ({ content: t, children: e }) => {
  const n = en(), r = kt(), i = re(10, 12, r), o = re(6, 6, r), s = re(10, 12, r), a = { padding: `${o}px ${i}px`, fontSize: s }, l = Ar(), c = Oi(), u = kr(), [d, f] = ae(!1), [h, m] = ae({ x: 0, y: 0 }), [g, b] = ae(!1), y = N(null), x = N(null), k = N(null), S = N(!1), C = N(!1);
  de(() => {
    b(!0);
  }, []);
  const M = () => {
    if (!y.current) return;
    const G = y.current.getBoundingClientRect();
    m({ x: G.left + G.width / 2, y: G.top });
  }, D = () => {
    k.current && (clearTimeout(k.current), k.current = null);
  }, E = N(null);
  E.current || (E.current = () => {
    D(), S.current = !1, C.current = !1, f(!1), $a(E.current);
  });
  const w = E.current, T = () => {
    D(), M(), f(!0), dh(w);
  }, R = () => {
    D(), k.current = setTimeout(() => {
      k.current = null, !S.current && !C.current && w();
    }, uh);
  };
  de(() => () => {
    k.current && clearTimeout(k.current), $a(w);
  }, [w]), de(() => (d && c && (M(), c.addEventListener("scroll", M, !0)), () => c == null ? void 0 : c.removeEventListener("scroll", M, !0)), [d]), de(() => {
    var U;
    if (!d) return;
    const G = ((U = y.current) == null ? void 0 : U.ownerDocument) ?? document, J = (se) => {
      var me, I;
      const fe = se.target;
      fe && ((me = y.current) != null && me.contains(fe) || (I = x.current) != null && I.contains(fe) || w());
    };
    return G.addEventListener("pointerdown", J, !0), () => G.removeEventListener("pointerdown", J, !0);
  }, [d, w]);
  const P = fh(e, t), q = Mt.isValidElement(e) ? e.props : null, V = t && Object.keys(P).length === 0 && !(q != null && q["aria-describedby"]) ? { "aria-describedby": u } : {}, W = Mt.isValidElement(e) ? Mt.cloneElement(e, { ...P, ...V }) : e;
  return /* @__PURE__ */ A(
    "div",
    {
      ref: y,
      className: "inline-flex",
      onMouseEnter: () => {
        S.current = !0, T();
      },
      onMouseLeave: () => {
        S.current = !1, C.current = !1, R();
      },
      onFocusCapture: (G) => {
        G.target !== G.currentTarget && (C.current = !0, T());
      },
      onBlurCapture: (G) => {
        G.relatedTarget && G.currentTarget.contains(G.relatedTarget) || (C.current = !1, R());
      },
      onKeyDown: (G) => {
        G.key !== "Escape" || G.defaultPrevented || w();
      },
      children: [
        W,
        g && Pi(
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
• `).map((G, J) => /* @__PURE__ */ p("div", { className: J > 0 ? "mt-0.5 pt-0.5 border-t border-[color:var(--ui-tooltip-sep)]" : "", children: G }, J)),
                /* @__PURE__ */ p("div", { className: "absolute top-full left-1/2 -translate-x-1/2 -mt-px border-4 border-transparent border-t-[color:var(--ui-tooltip-bg)]" })
              ]
            }
          ),
          l ?? document.body
        )
      ]
    }
  );
}, hh = 250;
function ph(t, e, n) {
  const [r, i] = Mt.useState(null), [o, s] = Mt.useState(!1), a = Mt.useRef(null), l = Mt.useRef(n);
  l.current = n;
  const c = Mt.useCallback(() => {
    var f;
    const d = (f = e.current) == null ? void 0 : f[l.current];
    d && i({ left: d.offsetLeft, width: d.offsetWidth });
  }, [e]);
  Mt.useLayoutEffect(() => {
    c();
  }, [n, c]), Mt.useLayoutEffect(() => {
    const d = t.current;
    if (!d) return;
    const f = () => {
      s(!0), a.current && clearTimeout(a.current), a.current = setTimeout(() => s(!1), hh), c();
    }, h = new ResizeObserver(f);
    h.observe(d);
    for (const m of e.current ?? []) m && h.observe(m);
    return () => {
      h.disconnect(), a.current && (clearTimeout(a.current), a.current = null);
    };
  }, [t, e, c]);
  const u = Mt.useMemo(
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
function Ko() {
  const t = kt(), e = ot, n = e ? re(28, 40, t) : 28, r = e ? re(28, 40, t) : 28, i = e ? re(10, 14, t) : 10, o = e ? re(10, 14, t) : 10, s = e ? re(8, 10, t) : 8;
  return {
    toggle: { width: n, height: n },
    control: { height: r, padding: `0 ${i}px`, fontSize: o },
    input: { height: r, padding: `0 ${s}px`, fontSize: ot ? "max(16px, 1rem)" : o }
  };
}
const hb = ot ? "text-xs font-semibold text-[color:var(--ui-label)] uppercase tracking-wider shrink-0 w-24" : "text-[9px] font-semibold text-[color:var(--ui-label)] uppercase tracking-wider shrink-0 w-16", mh = ot ? "h-10 px-3.5 text-sm font-medium rounded bg-[var(--ui-btn-bg)] border border-[color:var(--ui-input-border)] text-[color:var(--ui-text)] hover:bg-[var(--ui-item-hover-bg)] disabled:opacity-30 flex items-center gap-2 transition-colors" : "h-7 px-2.5 text-[10px] font-medium rounded bg-[var(--ui-btn-bg)] border border-[color:var(--ui-input-border)] text-[color:var(--ui-text)] hover:bg-[var(--ui-item-hover-bg)] disabled:opacity-30 flex items-center gap-1.5 transition-colors", eo = ot ? "h-10 px-3 text-sm font-medium rounded bg-[var(--ui-btn-bg)] border border-[color:var(--ui-input-border)] text-[color:var(--ui-text-muted)] hover:bg-[var(--ui-item-hover-bg)] disabled:opacity-25 flex items-center gap-1 transition-colors" : "h-7 px-2 text-[10px] font-medium rounded bg-[var(--ui-btn-bg)] border border-[color:var(--ui-input-border)] text-[color:var(--ui-text-muted)] hover:bg-[var(--ui-item-hover-bg)] disabled:opacity-25 flex items-center gap-0.5 transition-colors", gh = "hover:bg-[var(--ui-danger-hover-bg)] hover:text-[color:var(--ui-danger-hover-text)]", pb = ot ? "h-10 w-10 rounded border flex items-center justify-center disabled:opacity-25 transition-colors" : "h-7 w-7 rounded border flex items-center justify-center disabled:opacity-25 transition-colors", mb = "bg-[var(--ui-accent-selected-bg)] border-[var(--ui-border-strong)] text-[color:var(--ui-accent-selected-text)]", gb = "bg-[var(--ui-btn-bg)] border-[color:var(--ui-input-border)] text-[color:var(--ui-text-faint)] hover:bg-[var(--ui-item-hover-bg)]", yh = ot ? "h-10 px-2.5 text-sm bg-[var(--ui-input-bg)] border border-[color:var(--ui-input-border)] rounded text-[color:var(--ui-input-text)] placeholder:text-[color:var(--ui-text-disabled)] outline-none focus:border-[var(--ui-input-focus-border)] disabled:opacity-30" : "h-7 px-2 text-[10px] bg-[var(--ui-input-bg)] border border-[color:var(--ui-input-border)] rounded text-[color:var(--ui-input-text)] placeholder:text-[color:var(--ui-text-disabled)] outline-none focus:border-[var(--ui-input-focus-border)] disabled:opacity-30", yb = ot ? "w-14 h-9 bg-[var(--ui-input-bg)] border border-[color:var(--ui-input-border)] rounded text-sm text-center text-[color:var(--ui-input-text)] outline-none focus:border-[var(--ui-input-focus-border)] shrink-0 read-only:opacity-50" : "w-10 h-6 bg-[var(--ui-input-bg)] border border-[color:var(--ui-input-border)] rounded text-[11px] text-center text-[color:var(--ui-input-text)] outline-none focus:border-[var(--ui-input-focus-border)] shrink-0 read-only:opacity-50", fc = ot ? "w-px h-7 bg-[var(--ui-sep)] mx-1" : "w-px h-5 bg-[var(--ui-sep)] mx-0.5", vh = "inline-flex rounded-[var(--ui-radius-btn)] overflow-hidden border border-[var(--ui-border-strong)]", bh = ot ? "h-10 px-3 text-sm rounded bg-[var(--ui-input-bg)] border border-[color:var(--ui-input-border)] text-[color:var(--ui-input-text)] hover:border-[var(--ui-input-focus-border)] disabled:opacity-30 disabled:pointer-events-none flex items-center justify-between gap-1" : "h-7 px-2.5 text-[10px] rounded bg-[var(--ui-input-bg)] border border-[color:var(--ui-input-border)] text-[color:var(--ui-input-text)] hover:border-[var(--ui-input-focus-border)] disabled:opacity-30 disabled:pointer-events-none flex items-center justify-between gap-1", to = ({ onClick: t, disabled: e, title: n, className: r = mh, children: i }) => {
  const o = Ko();
  return /* @__PURE__ */ p(mr, { content: n, children: /* @__PURE__ */ p("button", { onClick: t, disabled: e, "aria-label": n, style: o.control, className: `${r} ${e ? "disabled:opacity-30 disabled:pointer-events-none" : ""}`, children: i }) });
}, no = {
  wrap: "border-[color:var(--ui-border-strong)] bg-[var(--ui-seg-track-bg)]",
  pill: "bg-[var(--ui-seg-pill)]",
  active: "text-[color:var(--ui-accent-pill-text)]",
  idle: "text-[color:var(--ui-text-muted)] hover:text-[color:var(--ui-text-strong)] hover:bg-[var(--ui-seg-hover)]"
}, vb = ({ value: t, options: e, onChange: n, disabled: r, active: i, stretch: o, dense: s, variant: a = "chrome", theme: l, tablist: c, iconCollapse: u = !1, iconWithLabel: d = !0, ariaLabel: f }) => {
  const h = en(), m = l ?? cf(h), g = l === "blue" || l === "emerald" ? l : (h == null ? void 0 : h.accent) ?? "zinc", b = { "data-mode": m === "dark" ? "dark" : "light", "data-accent": g }, y = Ko(), x = kt(), k = s && !ot ? 24 : y.control.height, S = ar({ px: 12, py: 6, fs: 12 }, { px: 16, py: 10, fs: 14 }), C = ot ? S : { padding: "0 12px", fontSize: 12, height: s ? 20 : 24 }, M = (R) => i ? i(R) : t === R, D = Mt.useRef(null), E = Mt.useRef([]), w = Math.max(0, e.findIndex((R) => M(R.v))), T = ph(D, E, w);
  return a === "track" ? /* @__PURE__ */ A(
    "div",
    {
      ref: D,
      role: c ? "tablist" : "group",
      "aria-label": f,
      ...b,
      className: `relative inline-flex items-center rounded-[var(--ui-radius-btn)] border p-0.5 ${ot ? "" : s ? "h-[26px]" : "h-[30px]"} ${o ? "w-full" : ""} ${no.wrap}`,
      children: [
        T.style && /* @__PURE__ */ p(
          "span",
          {
            "aria-hidden": !0,
            className: `absolute rounded-[var(--ui-radius-inset)] ${no.pill} ${T.motionClass}`,
            style: { ...T.style, top: 2, bottom: 2 }
          }
        ),
        e.map((R, P) => {
          const q = M(R.v), V = u && !!R.icon;
          return /* @__PURE__ */ p(
            "button",
            {
              ref: (W) => {
                E.current[P] = W;
              },
              ...R.dataProps,
              type: "button",
              disabled: r,
              onClick: () => n(R.v),
              title: R.title,
              role: c ? "tab" : void 0,
              "aria-selected": c ? q : void 0,
              "aria-pressed": c ? void 0 : q,
              "aria-label": R.ariaLabel ?? (R.l ? void 0 : R.title),
              style: C,
              className: `relative z-10 inline-flex cursor-pointer select-none items-center justify-center whitespace-nowrap rounded-[var(--ui-radius-inset)] font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-30 ${V ? "group gap-0" : "gap-1.5"} ${o ? "flex-1" : ""} ${q ? no.active : no.idle}`,
              children: /* @__PURE__ */ p(
                Xl,
                {
                  icon: R.icon,
                  collapse: V,
                  iconWithLabel: d,
                  active: q,
                  gap: re(6, 8, x),
                  children: R.l
                }
              )
            },
            R.v
          );
        })
      ]
    }
  ) : (
    /* Self-scope the chrome track too (the track variant already does): a
       chrome Seg can live in a PORTAL (FloatingChrome), where the app's
       data-mode/data-accent ancestors do not exist — without these attrs the
       selected pill's accent tokens resolve to nothing. */
    /* @__PURE__ */ A("div", { ref: D, ...b, className: `relative ${vh} bg-[var(--ui-seg-track-bg)]${o ? " w-full" : ""}`, children: [
      T.style && /* @__PURE__ */ p(
        "span",
        {
          "aria-hidden": !0,
          className: `absolute bg-[var(--ui-accent-pill-bg)] ${T.motionClass}`,
          style: { ...T.style, top: 0, bottom: 0 }
        }
      ),
      e.map((R, P) => {
        const q = M(R.v);
        return /* @__PURE__ */ A(
          "button",
          {
            ref: (V) => {
              E.current[P] = V;
            },
            ...R.dataProps,
            disabled: r,
            onClick: () => n(R.v),
            title: R.title,
            style: { ...y.control, height: k },
            className: `relative z-10 font-medium transition-colors disabled:opacity-30 ${o ? "flex-1" : ""} ${q ? "text-[color:var(--ui-accent-pill-text)]" : "text-[color:var(--ui-text-muted)] hover:bg-[var(--ui-accent-hover-bg)]"} ${R.v !== e[e.length - 1].v ? "border-r border-[var(--ui-border)]" : ""}`,
            children: [
              R.icon,
              R.l
            ]
          },
          R.v
        );
      })
    ] })
  );
}, bb = ({ children: t }) => /* @__PURE__ */ A("div", { className: "flex items-center gap-2 min-w-max", children: [
  /* @__PURE__ */ p("span", { className: ot ? "text-xs font-semibold text-[color:var(--ui-label)] uppercase tracking-wider" : "text-[9px] font-semibold text-[color:var(--ui-label)] uppercase tracking-wider", children: t }),
  /* @__PURE__ */ p("div", { className: "h-px bg-[var(--ui-sep)]", style: { minWidth: 24, flex: 1 } })
] }), xh = "text-[10px] font-medium text-[color:var(--ui-label)] uppercase tracking-wider mb-1", wh = "text-[10px] font-medium text-[color:var(--ui-label)] uppercase tracking-wider w-28 shrink-0", xb = ({ label: t, children: e, tall: n }) => /* @__PURE__ */ A("div", { className: n ? "flex flex-col gap-1 py-0.5" : "flex items-center gap-2 py-0.5", children: [
  t && /* @__PURE__ */ p("span", { className: n ? xh : wh, children: t }),
  e
] }), wb = ({ leading: t, trailing: e, className: n = "" }) => /* @__PURE__ */ A("div", { className: `flex flex-wrap items-center gap-1.5 px-2.5 py-1.5 rounded-md bg-[var(--ui-card-bg)] border border-[color:var(--ui-card-border)] min-w-0 ${n}`, children: [
  t,
  e && /* @__PURE__ */ p("div", { className: "ml-auto flex flex-wrap items-center justify-end gap-1", children: e })
] }), kb = ({ readOnly: t, onDuplicate: e, onRemove: n, onMove: r, compact: i }) => (
  // One unbreakable cluster: when a header's trailing wraps, the move pair and
  // the duplicate/delete pair stay together (no orphaned icons on a line).
  /* @__PURE__ */ A("div", { className: "flex items-center gap-1 shrink-0", children: [
    /* @__PURE__ */ p(to, { onClick: () => r(-1), disabled: t, title: "Move up", className: eo, children: /* @__PURE__ */ p(ed, { className: "w-2.5 h-2.5" }) }),
    /* @__PURE__ */ p(to, { onClick: () => r(1), disabled: t, title: "Move down", className: eo, children: /* @__PURE__ */ p(td, { className: "w-2.5 h-2.5" }) }),
    /* @__PURE__ */ p(to, { onClick: e, disabled: t, title: "Duplicate", className: eo, children: /* @__PURE__ */ p(Sl, { className: "w-2.5 h-2.5" }) }),
    /* @__PURE__ */ p("div", { className: fc }),
    /* @__PURE__ */ p(to, { onClick: n, disabled: t, title: "Delete", className: `${eo} ${gh}`, children: /* @__PURE__ */ p(cs, { className: "w-2.5 h-2.5" }) })
  ] })
);
var Da = Object.defineProperty, kh = (t, e) => {
  let n = {};
  for (var r in t) Da(n, r, {
    get: t[r],
    enumerable: !0
  });
  return Da(n, Symbol.toStringTag, { value: "Module" }), n;
};
function nn(t) {
  this.content = t;
}
nn.prototype = {
  constructor: nn,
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
    return i == -1 ? o.push(n || t, e) : (o[i + 1] = e, n && (o[i] = n)), new nn(o);
  },
  // :: (string) → OrderedMap
  // Return a map with the given key removed, if it existed.
  remove: function(t) {
    var e = this.find(t);
    if (e == -1) return this;
    var n = this.content.slice();
    return n.splice(e, 2), new nn(n);
  },
  // :: (string, any) → OrderedMap
  // Add a new key to the start of the map.
  addToStart: function(t, e) {
    return new nn([t, e].concat(this.remove(t).content));
  },
  // :: (string, any) → OrderedMap
  // Add a new key to the end of the map.
  addToEnd: function(t, e) {
    var n = this.remove(t).content.slice();
    return n.push(t, e), new nn(n);
  },
  // :: (string, string, any) → OrderedMap
  // Add a key after the given key. If `place` is not found, the new
  // key is added to the end.
  addBefore: function(t, e, n) {
    var r = this.remove(e), i = r.content.slice(), o = r.find(t);
    return i.splice(o == -1 ? i.length : o, 0, e, n), new nn(i);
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
    return t = nn.from(t), t.size ? new nn(t.content.concat(this.subtract(t).content)) : this;
  },
  // :: (union<Object, OrderedMap>) → OrderedMap
  // Create a new map by appending the keys in this map that don't
  // appear in `map` after the keys in `map`.
  append: function(t) {
    return t = nn.from(t), t.size ? new nn(this.subtract(t).content.concat(t.content)) : this;
  },
  // :: (union<Object, OrderedMap>) → OrderedMap
  // Create a map containing all the keys in this map that don't
  // appear in `map`.
  subtract: function(t) {
    var e = this;
    t = nn.from(t);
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
nn.from = function(t) {
  if (t instanceof nn) return t;
  var e = [];
  if (t) for (var n in t) e.push(n, t[n]);
  return new nn(e);
};
function hc(t, e, n) {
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
      return l && l < s.length && l < a.length && gc(s.charCodeAt(l - 1)) && mc(s.charCodeAt(l)) && n--, n;
    }
    if (i.content.size || o.content.size) {
      let s = hc(i.content, o.content, n + 1);
      if (s != null)
        return s;
    }
    n += i.nodeSize;
  }
}
function pc(t, e, n, r) {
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
      return d && f && d < c.length && gc(c.charCodeAt(d - 1)) && mc(c.charCodeAt(d)) && (n++, r++), { a: n, b: r };
    }
    if (s.content.size || a.content.size) {
      let c = pc(s.content, a.content, n - 1, r - 1);
      if (c)
        return c;
    }
    n -= l, r -= l;
  }
}
function mc(t) {
  return t >= 56320 && t < 57344;
}
function gc(t) {
  return t >= 55296 && t < 56320;
}
class pe {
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
    return new pe(i, this.size + e.size);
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
    return new pe(r, i);
  }
  /**
  @internal
  */
  cutByIndex(e, n) {
    return e == n ? pe.empty : e == 0 && n == this.content.length ? this : new pe(this.content.slice(e, n));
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
    return i[e] = n, new pe(i, o);
  }
  /**
  Create a new fragment by prepending the given node to this
  fragment.
  */
  addToStart(e) {
    return new pe([e].concat(this.content), this.size + e.nodeSize);
  }
  /**
  Create a new fragment by appending the given node to this
  fragment.
  */
  addToEnd(e) {
    return new pe(this.content.concat(e), this.size + e.nodeSize);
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
    return hc(this, e, n);
  }
  /**
  Find the first position, searching from the end, at which this
  fragment and the given fragment differ, or `null` if they are
  the same. Since this position will not be the same in both
  nodes, an object with two separate positions is returned.
  */
  findDiffEnd(e, n = this.size, r = e.size) {
    return pc(this, e, n, r);
  }
  /**
  Find the index and inner offset corresponding to a given relative
  position in this fragment. The result object will be reused
  (overwritten) the next time the function is called. @internal
  */
  findIndex(e) {
    if (e == 0)
      return ro(0, e);
    if (e == this.size)
      return ro(this.content.length, e);
    if (e > this.size || e < 0)
      throw new RangeError(`Position ${e} outside of fragment (${this})`);
    for (let n = 0, r = 0; ; n++) {
      let i = this.child(n), o = r + i.nodeSize;
      if (o >= e)
        return o == e ? ro(n + 1, o) : ro(n, r);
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
      return pe.empty;
    if (!Array.isArray(n))
      throw new RangeError("Invalid input for Fragment.fromJSON");
    return pe.fromArray(n.map(e.nodeFromJSON));
  }
  /**
  Build a fragment from an array of nodes. Ensures that adjacent
  text nodes with the same marks are joined together.
  */
  static fromArray(e) {
    if (!e.length)
      return pe.empty;
    let n, r = 0;
    for (let i = 0; i < e.length; i++) {
      let o = e[i];
      r += o.nodeSize, i && o.isText && e[i - 1].sameMarkup(o) ? (n || (n = e.slice(0, i)), n[n.length - 1] = o.withText(n[n.length - 1].text + o.text)) : n && n.push(o);
    }
    return new pe(n || e, r);
  }
  /**
  Create a fragment from something that can be interpreted as a
  set of nodes. For `null`, it returns the empty fragment. For a
  fragment, the fragment itself. For a node or array of nodes, a
  fragment containing those nodes.
  */
  static from(e) {
    if (!e)
      return pe.empty;
    if (e instanceof pe)
      return e;
    if (Array.isArray(e))
      return this.fromArray(e);
    if (e.attrs)
      return new pe([e], e.nodeSize);
    throw new RangeError("Can not convert " + e + " to a Fragment" + (e.nodesBetween ? " (looks like multiple versions of prosemirror-model were loaded)" : ""));
  }
}
pe.empty = new pe([], 0);
const Qo = { index: 0, offset: 0 };
function ro(t, e) {
  return Qo.index = t, Qo.offset = e, Qo;
}
function No(t, e) {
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
      if (!No(t[r], e[r]))
        return !1;
  } else {
    for (let r in t)
      if (!(r in e) || !No(t[r], e[r]))
        return !1;
    for (let r in e)
      if (!(r in t))
        return !1;
  }
  return !0;
}
let $t = class gs {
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
    return this == e || this.type == e.type && No(this.attrs, e.attrs);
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
      return gs.none;
    if (e instanceof gs)
      return [e];
    let n = e.slice();
    return n.sort((r, i) => r.type.rank - i.type.rank), n;
  }
};
$t.none = [];
class Mi extends Error {
}
class $e {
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
    let r = vc(this.content, e + this.openStart, n, this.openStart + 1, this.openEnd + 1);
    return r && new $e(r, this.openStart, this.openEnd);
  }
  /**
  @internal
  */
  removeBetween(e, n) {
    return new $e(yc(this.content, e + this.openStart, n + this.openStart), this.openStart, this.openEnd);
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
      return $e.empty;
    let r = n.openStart || 0, i = n.openEnd || 0;
    if (typeof r != "number" || typeof i != "number")
      throw new RangeError("Invalid input for Slice.fromJSON");
    return new $e(pe.fromJSON(e, n.content), r, i);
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
    return new $e(e, r, i);
  }
}
$e.empty = new $e(pe.empty, 0, 0);
function yc(t, e, n) {
  let { index: r, offset: i } = t.findIndex(e), o = t.maybeChild(r), { index: s, offset: a } = t.findIndex(n);
  if (i == e || o.isText) {
    if (a != n && !t.child(s).isText)
      throw new RangeError("Removing non-flat range");
    return t.cut(0, e).append(t.cut(n));
  }
  if (r != s)
    throw new RangeError("Removing non-flat range");
  return t.replaceChild(r, o.copy(yc(o.content, e - i - 1, n - i - 1)));
}
function vc(t, e, n, r, i, o) {
  let { index: s, offset: a } = t.findIndex(e), l = t.maybeChild(s);
  if (a == e || l.isText)
    return o && r <= 0 && i <= 0 && !o.canReplace(s, s, n) ? null : t.cut(0, e).append(n).append(t.cut(e));
  let c = vc(l.content, e - a - 1, n, s == 0 ? r - 1 : 0, s == t.childCount - 1 ? i - 1 : 0, l);
  return c && t.replaceChild(s, l.copy(c));
}
function Sh(t, e, n) {
  if (n.openStart > t.depth)
    throw new Mi("Inserted content deeper than insertion position");
  if (t.depth - n.openStart != e.depth - n.openEnd)
    throw new Mi("Inconsistent open depths");
  return bc(t, e, n, 0);
}
function bc(t, e, n, r) {
  let i = t.index(r), o = t.node(r);
  if (i == e.index(r) && r < t.depth - n.openStart) {
    let s = bc(t, e, n, r + 1);
    return o.copy(o.content.replaceChild(i, s));
  } else if (n.content.size)
    if (!n.openStart && !n.openEnd && t.depth == r && e.depth == r) {
      let s = t.parent, a = s.content;
      return wr(s, a.cut(0, t.parentOffset).append(n.content).append(a.cut(e.parentOffset)));
    } else {
      let { start: s, end: a } = Ch(n, t);
      return wr(o, wc(t, s, a, e, r));
    }
  else return wr(o, Mo(t, e, r));
}
function xc(t, e) {
  if (!e.type.compatibleContent(t.type))
    throw new Mi("Cannot join " + e.type.name + " onto " + t.type.name);
}
function ys(t, e, n) {
  let r = t.node(n);
  return xc(r, e.node(n)), r;
}
function xr(t, e) {
  let n = e.length - 1;
  n >= 0 && t.isText && t.sameMarkup(e[n]) ? e[n] = t.withText(e[n].text + t.text) : e.push(t);
}
function wi(t, e, n, r) {
  let i = (e || t).node(n), o = 0, s = e ? e.index(n) : i.childCount;
  t && (o = t.index(n), t.depth > n ? o++ : t.textOffset && (xr(t.nodeAfter, r), o++));
  for (let a = o; a < s; a++)
    xr(i.child(a), r);
  e && e.depth == n && e.textOffset && xr(e.nodeBefore, r);
}
function wr(t, e) {
  if (!t.type.validContent(e))
    throw new Mi("Invalid content for node " + t.type.name);
  return t.copy(e);
}
function wc(t, e, n, r, i) {
  let o = t.depth > i && ys(t, e, i + 1), s = r.depth > i && ys(n, r, i + 1), a = [];
  return wi(null, t, i, a), o && s && e.index(i) == n.index(i) ? (xc(o, s), xr(wr(o, wc(t, e, n, r, i + 1)), a)) : (o && xr(wr(o, Mo(t, e, i + 1)), a), wi(e, n, i, a), s && xr(wr(s, Mo(n, r, i + 1)), a)), wi(r, null, i, a), new pe(a);
}
function Mo(t, e, n) {
  let r = [];
  if (wi(null, t, n, r), t.depth > n) {
    let i = ys(t, e, n + 1);
    xr(wr(i, Mo(t, e, n + 1)), r);
  }
  return wi(e, null, n, r), new pe(r);
}
function Ch(t, e) {
  let n = e.depth - t.openStart, i = e.node(n).copy(t.content);
  for (let o = n - 1; o >= 0; o--)
    i = e.node(o).copy(pe.from(i));
  return {
    start: i.resolveNoCache(t.openStart + n),
    end: i.resolveNoCache(i.content.size - t.openEnd - n)
  };
}
class Ei {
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
        return new Eo(this, e, r);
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
    return new Ei(n, r, o);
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
      Pa.set(e, r = new Nh());
    let i = r.elts[r.i] = Ei.resolve(e, n);
    return r.i = (r.i + 1) % Mh, i;
  }
}
class Nh {
  constructor() {
    this.elts = [], this.i = 0;
  }
}
const Mh = 12, Pa = /* @__PURE__ */ new WeakMap();
class Eo {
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
const Eh = /* @__PURE__ */ Object.create(null);
let Gr = class vs {
  /**
  @internal
  */
  constructor(e, n, r, i = $t.none) {
    this.type = e, this.attrs = n, this.marks = i, this.content = r || pe.empty;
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
    return this.type == e && No(this.attrs, n || e.defaultAttrs || Eh) && $t.sameSet(this.marks, r || $t.none);
  }
  /**
  Create a new node with the same markup as this node, containing
  the given content (or empty, if no content is given).
  */
  copy(e = null) {
    return e == this.content ? this : new vs(this.type, this.attrs, e, this.marks);
  }
  /**
  Create a copy of this node, with the given set of marks instead
  of the node's own marks.
  */
  mark(e) {
    return e == this.marks ? this : new vs(this.type, this.attrs, this.content, e);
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
      return $e.empty;
    let i = this.resolve(e), o = this.resolve(n), s = r ? 0 : i.sharedDepth(n), a = i.start(s), c = i.node(s).content.cut(i.pos - a, o.pos - a);
    return new $e(c, i.depth - s, o.depth - s);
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
    return Sh(this.resolve(e), this.resolve(n), r);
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
    return Ei.resolveCached(this, e);
  }
  /**
  @internal
  */
  resolveNoCache(e) {
    return Ei.resolve(this, e);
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
    return this.content.size && (e += "(" + this.content.toStringInner() + ")"), kc(this.marks, e);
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
  canReplace(e, n, r = pe.empty, i = 0, o = r.childCount) {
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
    this.type.checkContent(this.content), La(this.type.attrs, this.attrs, "node", this.type.name);
    let e = $t.none;
    for (let n = 0; n < this.marks.length; n++) {
      let r = this.marks[n];
      La(r.type.attrs, r.attrs, "mark", r.type.name), e = r.addToSet(e);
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
    let i = pe.fromJSON(e, n.content);
    return e.nodeType(n.type).create(n.attrs, i, r);
  }
};
Gr.prototype.text = void 0;
class To extends Gr {
  /**
  @internal
  */
  constructor(e, n, r, i) {
    if (super(e, n, null, i), !r)
      throw new RangeError("Empty text nodes are not allowed");
    this.text = r;
  }
  toString() {
    return this.type.spec.toDebugString ? this.type.spec.toDebugString(this) : kc(this.marks, JSON.stringify(this.text));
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
    return e == this.marks ? this : new To(this.type, this.attrs, this.text, e);
  }
  withText(e) {
    return e == this.text ? this : new To(this.type, this.attrs, e, this.marks);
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
function kc(t, e) {
  for (let n = t.length - 1; n >= 0; n--)
    e = t[n].type.name + "(" + e + ")";
  return e;
}
function La(t, e, n, r) {
  for (let i in e)
    if (!(i in t))
      throw new RangeError(`Unsupported attribute ${i} for ${n} of type ${r}`);
  for (let i in t)
    t[i].validate && t[i].validate(e[i]);
}
class Nr {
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
    let r = new Th(e, n);
    if (r.next == null)
      return Nr.empty;
    let i = Sc(r);
    r.next && r.err("Unexpected trailing text");
    let o = Lh(Ph(i));
    return zh(o, r), o;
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
        return pe.from(a.map((c) => c.createAndFill()));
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
Nr.empty = new Nr(!0);
class Th {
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
function Sc(t) {
  let e = [];
  do
    e.push(Ah(t));
  while (t.eat("|"));
  return e.length == 1 ? e[0] : { type: "choice", exprs: e };
}
function Ah(t) {
  let e = [];
  do
    e.push(Rh(t));
  while (t.next && t.next != ")" && t.next != "|");
  return e.length == 1 ? e[0] : { type: "seq", exprs: e };
}
function Rh(t) {
  let e = Dh(t);
  for (; ; )
    if (t.eat("+"))
      e = { type: "plus", expr: e };
    else if (t.eat("*"))
      e = { type: "star", expr: e };
    else if (t.eat("?"))
      e = { type: "opt", expr: e };
    else if (t.eat("{"))
      e = Ih(t, e);
    else
      break;
  return e;
}
function za(t) {
  /\D/.test(t.next) && t.err("Expected number, got '" + t.next + "'");
  let e = Number(t.next);
  return t.pos++, e;
}
function Ih(t, e) {
  let n = za(t), r = n;
  return t.eat(",") && (t.next != "}" ? r = za(t) : r = -1), t.eat("}") || t.err("Unclosed braced range"), { type: "range", min: n, max: r, expr: e };
}
function $h(t, e) {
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
function Dh(t) {
  if (t.eat("(")) {
    let e = Sc(t);
    return t.eat(")") || t.err("Missing closing paren"), e;
  } else if (/\W/.test(t.next))
    t.err("Unexpected token '" + t.next + "'");
  else {
    let e = $h(t, t.next).map((n) => (t.inline == null ? t.inline = n.isInline : t.inline != n.isInline && t.err("Mixing inline and block content"), { type: "name", value: n }));
    return t.pos++, e.length == 1 ? e[0] : { type: "choice", exprs: e };
  }
}
function Ph(t) {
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
function Cc(t, e) {
  return e - t;
}
function Oa(t, e) {
  let n = [];
  return r(e), n.sort(Cc);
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
function Lh(t) {
  let e = /* @__PURE__ */ Object.create(null);
  return n(Oa(t, 0));
  function n(r) {
    let i = [];
    r.forEach((s) => {
      t[s].forEach(({ term: a, to: l }) => {
        if (!a)
          return;
        let c;
        for (let u = 0; u < i.length; u++)
          i[u][0] == a && (c = i[u][1]);
        Oa(t, l).forEach((u) => {
          c || i.push([a, c = []]), c.indexOf(u) == -1 && c.push(u);
        });
      });
    });
    let o = e[r.join(",")] = new Nr(r.indexOf(t.length - 1) > -1);
    for (let s = 0; s < i.length; s++) {
      let a = i[s][1].sort(Cc);
      o.next.push({ type: i[s][0], next: e[a.join(",")] || n(a) });
    }
    return o;
  }
}
function zh(t, e) {
  for (let n = 0, r = [t]; n < r.length; n++) {
    let i = r[n], o = !i.validEnd, s = [];
    for (let a = 0; a < i.next.length; a++) {
      let { type: l, next: c } = i.next[a];
      s.push(l.name), o && !(l.isText || l.hasRequiredAttrs()) && (o = !1), r.indexOf(c) == -1 && r.push(c);
    }
    o && e.err("Only non-generatable nodes (" + s.join(", ") + ") in a required position (see https://prosemirror.net/docs/guide/#generatable)");
  }
}
function Nc(t) {
  let e = /* @__PURE__ */ Object.create(null);
  for (let n in t) {
    let r = t[n];
    if (!r.hasDefault)
      return null;
    e[n] = r.default;
  }
  return e;
}
function Mc(t, e) {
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
function Ec(t, e) {
  let n = /* @__PURE__ */ Object.create(null);
  if (e)
    for (let r in e)
      n[r] = new Fh(t, r, e[r]);
  return n;
}
class Ao {
  /**
  @internal
  */
  constructor(e, n, r) {
    this.name = e, this.schema = n, this.spec = r, this.markSet = null, this.groups = r.group ? r.group.split(" ") : [], this.attrs = Ec(e, r.attrs), this.defaultAttrs = Nc(this.attrs), this.contentMatch = null, this.inlineContent = null, this.isBlock = !(r.inline || e == "text"), this.isText = e == "text";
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
    return this.contentMatch == Nr.empty;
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
    return !e && this.defaultAttrs ? this.defaultAttrs : Mc(this.attrs, e);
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
    return new Gr(this, this.computeAttrs(e), pe.from(n), $t.setFrom(r));
  }
  /**
  Like [`create`](https://prosemirror.net/docs/ref/#model.NodeType.create), but check the given content
  against the node type's content restrictions, and throw an error
  if it doesn't match.
  */
  createChecked(e = null, n, r) {
    return n = pe.from(n), this.checkContent(n), new Gr(this, this.computeAttrs(e), n, $t.setFrom(r));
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
    if (e = this.computeAttrs(e), n = pe.from(n), n.size) {
      let s = this.contentMatch.fillBefore(n);
      if (!s)
        return null;
      n = s.append(n);
    }
    let i = this.contentMatch.matchFragment(n), o = i && i.fillBefore(pe.empty, !0);
    return o ? new Gr(this, e, n.append(o), $t.setFrom(r)) : null;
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
    e.forEach((o, s) => r[o] = new Ao(o, n, s));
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
function Oh(t, e, n) {
  let r = n.split("|");
  return (i) => {
    let o = i === null ? "null" : typeof i;
    if (r.indexOf(o) < 0)
      throw new RangeError(`Expected value of type ${r} for attribute ${e} on type ${t}, got ${o}`);
  };
}
class Fh {
  constructor(e, n, r) {
    this.hasDefault = Object.prototype.hasOwnProperty.call(r, "default"), this.default = r.default, this.validate = typeof r.validate == "string" ? Oh(e, n, r.validate) : r.validate;
  }
  get isRequired() {
    return !this.hasDefault;
  }
}
class Ho {
  /**
  @internal
  */
  constructor(e, n, r, i) {
    this.name = e, this.rank = n, this.schema = r, this.spec = i, this.attrs = Ec(e, i.attrs), this.excluded = null;
    let o = Nc(this.attrs);
    this.instance = o ? new $t(this, o) : null;
  }
  /**
  Create a mark of this type. `attrs` may be `null` or an object
  containing only some of the mark's attributes. The others, if
  they have defaults, will be added.
  */
  create(e = null) {
    return !e && this.instance ? this.instance : new $t(this, Mc(this.attrs, e));
  }
  /**
  @internal
  */
  static compile(e, n) {
    let r = /* @__PURE__ */ Object.create(null), i = 0;
    return e.forEach((o, s) => r[o] = new Ho(o, i++, n, s)), r;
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
class Bh {
  /**
  Construct a schema from a schema [specification](https://prosemirror.net/docs/ref/#model.SchemaSpec).
  */
  constructor(e) {
    this.linebreakReplacement = null, this.cached = /* @__PURE__ */ Object.create(null);
    let n = this.spec = {};
    for (let i in e)
      n[i] = e[i];
    n.nodes = nn.from(e.nodes), n.marks = nn.from(e.marks || {}), this.nodes = Ao.compile(this.spec.nodes, this), this.marks = Ho.compile(this.spec.marks, this);
    let r = /* @__PURE__ */ Object.create(null);
    for (let i in this.nodes) {
      if (i in this.marks)
        throw new RangeError(i + " can not be both a node and a mark");
      let o = this.nodes[i], s = o.spec.content || "", a = o.spec.marks;
      if (o.contentMatch = r[s] || (r[s] = Nr.parse(s, this.nodes)), o.inlineContent = o.contentMatch.inlineContent, o.spec.linebreakReplacement) {
        if (this.linebreakReplacement)
          throw new RangeError("Multiple linebreak nodes defined");
        if (!o.isInline || !o.isLeaf)
          throw new RangeError("Linebreak replacement nodes must be inline leaf nodes");
        this.linebreakReplacement = o;
      }
      o.markSet = a == "_" ? null : a ? Fa(this, a.split(" ")) : a == "" || !o.inlineContent ? [] : null;
    }
    for (let i in this.marks) {
      let o = this.marks[i], s = o.spec.excludes;
      o.excluded = s == null ? [o] : s == "" ? [] : Fa(this, s.split(" "));
    }
    this.nodeFromJSON = (i) => Gr.fromJSON(this, i), this.markFromJSON = (i) => $t.fromJSON(this, i), this.topNodeType = this.nodes[this.spec.topNode || "doc"], this.cached.wrappings = /* @__PURE__ */ Object.create(null);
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
    else if (e instanceof Ao) {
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
    return new To(r, r.defaultAttrs, e, $t.setFrom(n));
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
function Fa(t, e) {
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
function Kh(t) {
  return t.tag != null;
}
function Hh(t) {
  return t.style != null;
}
class Jr {
  /**
  Create a parser that targets the given schema, using the given
  parsing rules.
  */
  constructor(e, n) {
    this.schema = e, this.rules = n, this.tags = [], this.styles = [];
    let r = this.matchedStyles = [];
    n.forEach((i) => {
      if (Kh(i))
        this.tags.push(i);
      else if (Hh(i)) {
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
    let r = new Ka(this, n, !1);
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
    let r = new Ka(this, n, !0);
    return r.addAll(e, $t.none, n.from, n.to), $e.maxOpen(r.finish());
  }
  /**
  @internal
  */
  matchTag(e, n, r) {
    for (let i = r ? this.tags.indexOf(r) + 1 : 0; i < this.tags.length; i++) {
      let o = this.tags[i];
      if (Wh(e, o.tag) && (o.namespace === void 0 || e.namespaceURI == o.namespace) && (!o.context || n.matchesContext(o.context))) {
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
        r(s = Ha(s)), s.mark || s.ignore || s.clearMark || (s.mark = i);
      });
    }
    for (let i in e.nodes) {
      let o = e.nodes[i].spec.parseDOM;
      o && o.forEach((s) => {
        r(s = Ha(s)), s.node || s.ignore || s.mark || (s.node = i);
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
    return e.cached.domParser || (e.cached.domParser = new Jr(e, Jr.schemaRules(e)));
  }
}
const Tc = {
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
}, _h = {
  head: !0,
  noscript: !0,
  object: !0,
  script: !0,
  style: !0,
  title: !0
}, Ac = { ol: !0, ul: !0 }, Ti = 1, bs = 2, ki = 4;
function Ba(t, e, n) {
  return e != null ? (e ? Ti : 0) | (e === "full" ? bs : 0) : t && t.whitespace == "pre" ? Ti | bs : n & ~ki;
}
class io {
  constructor(e, n, r, i, o, s) {
    this.type = e, this.attrs = n, this.marks = r, this.solid = i, this.options = s, this.content = [], this.activeMarks = $t.none, this.match = o || (s & ki ? null : e.contentMatch);
  }
  findWrapping(e) {
    if (!this.match) {
      if (!this.type)
        return [];
      let n = this.type.contentMatch.fillBefore(pe.from(e));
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
    if (!(this.options & Ti)) {
      let r = this.content[this.content.length - 1], i;
      if (r && r.isText && (i = /[ \t\r\n\u000c]+$/.exec(r.text))) {
        let o = r;
        r.text.length == i[0].length ? this.content.pop() : this.content[this.content.length - 1] = o.withText(o.text.slice(0, o.text.length - i[0].length));
      }
    }
    let n = pe.from(this.content);
    return !e && this.match && (n = n.append(this.match.fillBefore(pe.empty, !0))), this.type ? this.type.create(this.attrs, n, this.marks) : n;
  }
  inlineContext(e) {
    return this.type ? this.type.inlineContent : this.content.length ? this.content[0].isInline : e.parentNode && !Tc.hasOwnProperty(e.parentNode.nodeName.toLowerCase());
  }
}
class Ka {
  constructor(e, n, r) {
    this.parser = e, this.options = n, this.isOpen = r, this.open = 0, this.localPreserveWS = !1;
    let i = n.topNode, o, s = Ba(null, n.preserveWhitespace, 0) | (r ? ki : 0);
    i ? o = new io(i.type, i.attrs, $t.none, !0, n.topMatch || i.type.contentMatch, s) : r ? o = new io(null, null, $t.none, !0, null, s) : o = new io(e.schema.topNodeType, null, $t.none, !0, null, s), this.nodes = [o], this.find = n.findPositions, this.needsBlock = !1;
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
    let r = e.nodeValue, i = this.top, o = i.options & bs ? "full" : this.localPreserveWS || (i.options & Ti) > 0, { schema: s } = this.parser;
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
    Ac.hasOwnProperty(s) && this.parser.normalizeLists && jh(e);
    let l = this.options.ruleFromNode && this.options.ruleFromNode(e) || (a = this.parser.matchTag(e, this, r));
    e: if (l ? l.ignore : _h.hasOwnProperty(s))
      this.findInside(e), this.ignoreFallback(e, n);
    else if (!l || l.skip || l.closeParent) {
      l && l.closeParent ? this.open = Math.max(0, this.open - 1) : l && l.skip.nodeType && (e = l.skip);
      let c, u = this.needsBlock;
      if (Tc.hasOwnProperty(s))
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
        (o.type ? o.type.allowsMarkType(a.type) : _a(a.type, e.type)) && (s = a.addToSet(s));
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
    let a = Ba(e, o, s.options);
    s.options & ki && s.content.length == 0 && (a |= ki);
    let l = $t.none;
    return r = r.filter((c) => (s.type ? s.type.allowsMarkType(c.type) : _a(c.type, e)) ? (l = c.addToSet(l), !1) : !0), this.nodes.push(new io(e, n, l, i, null, a)), this.open++, r;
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
      this.localPreserveWS && (this.nodes[n].options |= Ti);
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
function jh(t) {
  for (let e = t.firstChild, n = null; e; e = e.nextSibling) {
    let r = e.nodeType == 1 ? e.nodeName.toLowerCase() : null;
    r && Ac.hasOwnProperty(r) && n ? (n.appendChild(e), e = n) : r == "li" ? n = e : r && (n = null);
  }
}
function Wh(t, e) {
  return (t.matches || t.msMatchesSelector || t.webkitMatchesSelector || t.mozMatchesSelector).call(t, e);
}
function Ha(t) {
  let e = {};
  for (let n in t)
    e[n] = t[n];
  return e;
}
function _a(t, e) {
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
const Rc = 65535, Ic = Math.pow(2, 16);
function qh(t, e) {
  return t + e * Ic;
}
function ja(t) {
  return t & Rc;
}
function Vh(t) {
  return (t - (t & Rc)) / Ic;
}
const $c = 1, Dc = 2, mo = 4, Pc = 8;
class xs {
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
    return (this.delInfo & Pc) > 0;
  }
  /**
  Tells you whether the token before the mapped position was deleted.
  */
  get deletedBefore() {
    return (this.delInfo & ($c | mo)) > 0;
  }
  /**
  True when the token after the mapped position was deleted.
  */
  get deletedAfter() {
    return (this.delInfo & (Dc | mo)) > 0;
  }
  /**
  Tells whether any of the steps mapped through deletes across the
  position (including both the token before and after the
  position).
  */
  get deletedAcross() {
    return (this.delInfo & mo) > 0;
  }
}
class xn {
  /**
  Create a position map. The modifications to the document are
  represented as an array of numbers, in which each group of three
  represents a modified chunk as `[start, oldSize, newSize]`.
  */
  constructor(e, n = !1) {
    if (this.ranges = e, this.inverted = n, !e.length && xn.empty)
      return xn.empty;
  }
  /**
  @internal
  */
  recover(e) {
    let n = 0, r = ja(e);
    if (!this.inverted)
      for (let i = 0; i < r; i++)
        n += this.ranges[i * 3 + 2] - this.ranges[i * 3 + 1];
    return this.ranges[r * 3] + n + Vh(e);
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
        let m = e == (n < 0 ? l : d) ? null : qh(a / 3, e - l), g = e == l ? Dc : e == d ? $c : mo;
        return (n < 0 ? e != l : e != d) && (g |= Pc), new xs(h, g, m);
      }
      i += u - c;
    }
    return r ? e + i : new xs(e + i, 0, null);
  }
  /**
  @internal
  */
  touches(e, n) {
    let r = 0, i = ja(n), o = this.inverted ? 2 : 1, s = this.inverted ? 1 : 2;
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
    return new xn(this.ranges, !this.inverted);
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
    return e == 0 ? xn.empty : new xn(e < 0 ? [0, -e, 0] : [0, 0, e]);
  }
}
xn.empty = new xn([]);
class Ro {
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
    return new Ro(this._maps, this.mirror, e, n);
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
    let e = new Ro();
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
    return r ? e : new xs(e, i, null);
  }
}
const Zo = /* @__PURE__ */ Object.create(null);
class cn {
  /**
  Get the step map that represents the changes made by this step,
  and which can be used to transform between positions in the old
  and the new document.
  */
  getMap() {
    return xn.empty;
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
    let r = Zo[n.stepType];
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
    if (e in Zo)
      throw new RangeError("Duplicate use of step JSON ID " + e);
    return Zo[e] = n, n.prototype.jsonID = e, n;
  }
}
class Yt {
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
    return new Yt(e, null);
  }
  /**
  Create a failed step result.
  */
  static fail(e) {
    return new Yt(null, e);
  }
  /**
  Call [`Node.replace`](https://prosemirror.net/docs/ref/#model.Node.replace) with the given
  arguments. Create a successful result if it succeeds, and a
  failed one if it throws a `ReplaceError`.
  */
  static fromReplace(e, n, r, i) {
    try {
      return Yt.ok(e.replace(n, r, i));
    } catch (o) {
      if (o instanceof Mi)
        return Yt.fail(o.message);
      throw o;
    }
  }
}
function Xs(t, e, n) {
  let r = [];
  for (let i = 0; i < t.childCount; i++) {
    let o = t.child(i);
    o.content.size && (o = o.copy(Xs(o.content, e, o))), o.isInline && (o = e(o, n, i)), r.push(o);
  }
  return pe.fromArray(r);
}
class or extends cn {
  /**
  Create a mark step.
  */
  constructor(e, n, r) {
    super(), this.from = e, this.to = n, this.mark = r;
  }
  apply(e) {
    let n = e.slice(this.from, this.to), r = e.resolve(this.from), i = r.node(r.sharedDepth(this.to)), o = new $e(Xs(n.content, (s, a) => !s.isAtom || !a.type.allowsMarkType(this.mark.type) ? s : s.mark(this.mark.addToSet(s.marks)), i), n.openStart, n.openEnd);
    return Yt.fromReplace(e, this.from, this.to, o);
  }
  invert() {
    return new Pn(this.from, this.to, this.mark);
  }
  map(e) {
    let n = e.mapResult(this.from, 1), r = e.mapResult(this.to, -1);
    return n.deleted && r.deleted || n.pos >= r.pos ? null : new or(n.pos, r.pos, this.mark);
  }
  merge(e) {
    return e instanceof or && e.mark.eq(this.mark) && this.from <= e.to && this.to >= e.from ? new or(Math.min(this.from, e.from), Math.max(this.to, e.to), this.mark) : null;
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
    return new or(n.from, n.to, e.markFromJSON(n.mark));
  }
}
cn.jsonID("addMark", or);
class Pn extends cn {
  /**
  Create a mark-removing step.
  */
  constructor(e, n, r) {
    super(), this.from = e, this.to = n, this.mark = r;
  }
  apply(e) {
    let n = e.slice(this.from, this.to), r = new $e(Xs(n.content, (i) => i.mark(this.mark.removeFromSet(i.marks)), e), n.openStart, n.openEnd);
    return Yt.fromReplace(e, this.from, this.to, r);
  }
  invert() {
    return new or(this.from, this.to, this.mark);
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
cn.jsonID("removeMark", Pn);
class sr extends cn {
  /**
  Create a node mark step.
  */
  constructor(e, n) {
    super(), this.pos = e, this.mark = n;
  }
  apply(e) {
    let n = e.nodeAt(this.pos);
    if (!n)
      return Yt.fail("No node at mark step's position");
    let r = n.type.create(n.attrs, null, this.mark.addToSet(n.marks));
    return Yt.fromReplace(e, this.pos, this.pos + 1, new $e(pe.from(r), 0, n.isLeaf ? 0 : 1));
  }
  invert(e) {
    let n = e.nodeAt(this.pos);
    if (n) {
      let r = this.mark.addToSet(n.marks);
      if (r.length == n.marks.length) {
        for (let i = 0; i < n.marks.length; i++)
          if (!n.marks[i].isInSet(r))
            return new sr(this.pos, n.marks[i]);
        return new sr(this.pos, this.mark);
      }
    }
    return new Mr(this.pos, this.mark);
  }
  map(e) {
    let n = e.mapResult(this.pos, 1);
    return n.deletedAfter ? null : new sr(n.pos, this.mark);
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
    return new sr(n.pos, e.markFromJSON(n.mark));
  }
}
cn.jsonID("addNodeMark", sr);
class Mr extends cn {
  /**
  Create a mark-removing step.
  */
  constructor(e, n) {
    super(), this.pos = e, this.mark = n;
  }
  apply(e) {
    let n = e.nodeAt(this.pos);
    if (!n)
      return Yt.fail("No node at mark step's position");
    let r = n.type.create(n.attrs, null, this.mark.removeFromSet(n.marks));
    return Yt.fromReplace(e, this.pos, this.pos + 1, new $e(pe.from(r), 0, n.isLeaf ? 0 : 1));
  }
  invert(e) {
    let n = e.nodeAt(this.pos);
    return !n || !this.mark.isInSet(n.marks) ? this : new sr(this.pos, this.mark);
  }
  map(e) {
    let n = e.mapResult(this.pos, 1);
    return n.deletedAfter ? null : new Mr(n.pos, this.mark);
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
    return new Mr(n.pos, e.markFromJSON(n.mark));
  }
}
cn.jsonID("removeNodeMark", Mr);
class Vt extends cn {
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
    return this.structure && ws(e, this.from, this.to) ? Yt.fail("Structure replace would overwrite content") : Yt.fromReplace(e, this.from, this.to, this.slice);
  }
  getMap() {
    return new xn([this.from, this.to - this.from, this.slice.size]);
  }
  invert(e) {
    return new Vt(this.from, this.from + this.slice.size, e.slice(this.from, this.to));
  }
  map(e) {
    let n = e.mapResult(this.to, -1), r = this.from == this.to && Vt.MAP_BIAS < 0 ? n : e.mapResult(this.from, 1);
    return r.deletedAcross && n.deletedAcross ? null : new Vt(r.pos, Math.max(r.pos, n.pos), this.slice, this.structure);
  }
  merge(e) {
    if (!(e instanceof Vt) || e.structure || this.structure)
      return null;
    if (this.from + this.slice.size == e.from && !this.slice.openEnd && !e.slice.openStart) {
      let n = this.slice.size + e.slice.size == 0 ? $e.empty : new $e(this.slice.content.append(e.slice.content), this.slice.openStart, e.slice.openEnd);
      return new Vt(this.from, this.to + (e.to - e.from), n, this.structure);
    } else if (e.to == this.from && !this.slice.openStart && !e.slice.openEnd) {
      let n = this.slice.size + e.slice.size == 0 ? $e.empty : new $e(e.slice.content.append(this.slice.content), e.slice.openStart, this.slice.openEnd);
      return new Vt(e.from, this.to, n, this.structure);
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
    return new Vt(n.from, n.to, $e.fromJSON(e, n.slice), !!n.structure);
  }
}
Vt.MAP_BIAS = 1;
cn.jsonID("replace", Vt);
class Zt extends cn {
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
    if (this.structure && (ws(e, this.from, this.gapFrom) || ws(e, this.gapTo, this.to)))
      return Yt.fail("Structure gap-replace would overwrite content");
    let n = e.slice(this.gapFrom, this.gapTo);
    if (n.openStart || n.openEnd)
      return Yt.fail("Gap is not a flat range");
    let r = this.slice.insertAt(this.insert, n.content);
    return r ? Yt.fromReplace(e, this.from, this.to, r) : Yt.fail("Content does not fit in gap");
  }
  getMap() {
    return new xn([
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
    return new Zt(this.from, this.from + this.slice.size + n, this.from + this.insert, this.from + this.insert + n, e.slice(this.from, this.to).removeBetween(this.gapFrom - this.from, this.gapTo - this.from), this.gapFrom - this.from, this.structure);
  }
  map(e) {
    let n = e.mapResult(this.from, 1), r = e.mapResult(this.to, -1), i = this.from == this.gapFrom ? n.pos : e.map(this.gapFrom, -1), o = this.to == this.gapTo ? r.pos : e.map(this.gapTo, 1);
    return n.deletedAcross && r.deletedAcross || i < n.pos || o > r.pos ? null : new Zt(n.pos, r.pos, i, o, this.slice, this.insert, this.structure);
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
    return new Zt(n.from, n.to, n.gapFrom, n.gapTo, $e.fromJSON(e, n.slice), n.insert, !!n.structure);
  }
}
cn.jsonID("replaceAround", Zt);
function ws(t, e, n) {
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
function Yh(t, e, n, r) {
  let i = [], o = [], s, a;
  t.doc.nodesBetween(e, n, (l, c, u) => {
    if (!l.isInline)
      return;
    let d = l.marks;
    if (!r.isInSet(d) && u.type.allowsMarkType(r.type)) {
      let f = Math.max(c, e), h = Math.min(c + l.nodeSize, n), m = r.addToSet(d);
      for (let g = 0; g < d.length; g++)
        d[g].isInSet(m) || (s && s.to == f && s.mark.eq(d[g]) ? s.to = h : i.push(s = new Pn(f, h, d[g])));
      a && a.to == f ? a.to = h : o.push(a = new or(f, h, r));
    }
  }), i.forEach((l) => t.step(l)), o.forEach((l) => t.step(l));
}
function Uh(t, e, n, r) {
  let i = [], o = 0;
  t.doc.nodesBetween(e, n, (s, a) => {
    if (!s.isInline)
      return;
    o++;
    let l = null;
    if (r instanceof Ho) {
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
function Qs(t, e, n, r = n.contentMatch, i = !0) {
  let o = t.doc.nodeAt(e), s = [], a = e + 1;
  for (let l = 0; l < o.childCount; l++) {
    let c = o.child(l), u = a + c.nodeSize, d = r.matchType(c.type);
    if (!d)
      s.push(new Vt(a, u, $e.empty));
    else {
      r = d;
      for (let f = 0; f < c.marks.length; f++)
        n.allowsMarkType(c.marks[f].type) || t.step(new Pn(a, u, c.marks[f]));
      if (i && c.isText && n.whitespace != "pre") {
        let f, h = /\r?\n|\r/g, m;
        for (; f = h.exec(c.text); )
          m || (m = new $e(pe.from(n.schema.text(" ", n.allowedMarks(c.marks))), 0, 0)), s.push(new Vt(a + f.index, a + f.index + f[0].length, m));
      }
    }
    a = u;
  }
  if (!r.validEnd) {
    let l = r.fillBefore(pe.empty, !0);
    t.replace(a, a, new $e(l, 0, 0));
  }
  for (let l = s.length - 1; l >= 0; l--)
    t.step(s[l]);
}
function Gh(t, e, n) {
  return (e == 0 || t.canReplace(e, t.childCount)) && (n == t.childCount || t.canReplace(0, n));
}
function ci(t) {
  let n = t.parent.content.cutByIndex(t.startIndex, t.endIndex);
  for (let r = t.depth, i = 0, o = 0; ; --r) {
    let s = t.$from.node(r), a = t.$from.index(r) + i, l = t.$to.indexAfter(r) - o;
    if (r < t.depth && s.canReplace(a, l, n))
      return r;
    if (r == 0 || s.type.spec.isolating || !Gh(s, a, l))
      break;
    a && (i = 1), l < s.childCount && (o = 1);
  }
  return null;
}
function Jh(t, e, n) {
  let { $from: r, $to: i, depth: o } = e, s = r.before(o + 1), a = i.after(o + 1), l = s, c = a, u = pe.empty, d = 0;
  for (let m = o, g = !1; m > n; m--)
    g || r.index(m) > 0 ? (g = !0, u = pe.from(r.node(m).copy(u)), d++) : l--;
  let f = pe.empty, h = 0;
  for (let m = o, g = !1; m > n; m--)
    g || i.after(m + 1) < i.end(m) ? (g = !0, f = pe.from(i.node(m).copy(f)), h++) : c++;
  t.step(new Zt(l, c, s, a, new $e(u.append(f), d, h), u.size - d, !0));
}
function Lc(t, e, n = null, r = t) {
  let i = Xh(t, e), o = i && Qh(r, e);
  return o ? i.map(Wa).concat({ type: e, attrs: n }).concat(o.map(Wa)) : null;
}
function Wa(t) {
  return { type: t, attrs: null };
}
function Xh(t, e) {
  let { parent: n, startIndex: r, endIndex: i } = t, o = n.contentMatchAt(r).findWrapping(e);
  if (!o)
    return null;
  let s = o.length ? o[0] : e;
  return n.canReplaceWith(r, i, s) ? o : null;
}
function Qh(t, e) {
  let { parent: n, startIndex: r, endIndex: i } = t, o = n.child(r), s = e.contentMatch.findWrapping(o.type);
  if (!s)
    return null;
  let l = (s.length ? s[s.length - 1] : e).contentMatch;
  for (let c = r; l && c < i; c++)
    l = l.matchType(n.child(c).type);
  return !l || !l.validEnd ? null : s;
}
function Zh(t, e, n) {
  let r = pe.empty;
  for (let s = n.length - 1; s >= 0; s--) {
    if (r.size) {
      let a = n[s].type.contentMatch.matchFragment(r);
      if (!a || !a.validEnd)
        throw new RangeError("Wrapper type given to Transform.wrap does not form valid content of its parent wrapper");
    }
    r = pe.from(n[s].type.create(n[s].attrs, r));
  }
  let i = e.start, o = e.end;
  t.step(new Zt(i, o, i, o, new $e(r, 0, 0), n.length, !0));
}
function ep(t, e, n, r, i) {
  if (!r.isTextblock)
    throw new RangeError("Type given to setBlockType should be a textblock");
  let o = t.steps.length;
  t.doc.nodesBetween(e, n, (s, a) => {
    let l = typeof i == "function" ? i(s) : i;
    if (s.isTextblock && !s.hasMarkup(r, l) && tp(t.doc, t.mapping.slice(o).map(a), r)) {
      let c = null;
      if (r.schema.linebreakReplacement) {
        let h = r.whitespace == "pre", m = !!r.contentMatch.matchType(r.schema.linebreakReplacement);
        h && !m ? c = !1 : !h && m && (c = !0);
      }
      c === !1 && Oc(t, s, a, o), Qs(t, t.mapping.slice(o).map(a, 1), r, void 0, c === null);
      let u = t.mapping.slice(o), d = u.map(a, 1), f = u.map(a + s.nodeSize, 1);
      return t.step(new Zt(d, f, d + 1, f - 1, new $e(pe.from(r.create(l, null, s.marks)), 0, 0), 1, !0)), c === !0 && zc(t, s, a, o), !1;
    }
  });
}
function zc(t, e, n, r) {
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
function Oc(t, e, n, r) {
  e.forEach((i, o) => {
    if (i.type == i.type.schema.linebreakReplacement) {
      let s = t.mapping.slice(r).map(n + 1 + o);
      t.replaceWith(s, s + 1, e.type.schema.text(`
`));
    }
  });
}
function tp(t, e, n) {
  let r = t.resolve(e), i = r.index();
  return r.parent.canReplaceWith(i, i + 1, n);
}
function np(t, e, n, r, i) {
  let o = t.doc.nodeAt(e);
  if (!o)
    throw new RangeError("No node at given position");
  n || (n = o.type);
  let s = n.create(r, null, i || o.marks);
  if (o.isLeaf)
    return t.replaceWith(e, e + o.nodeSize, s);
  if (!n.validContent(o.content))
    throw new RangeError("Invalid content for node type " + n.name);
  t.step(new Zt(e, e + o.nodeSize, e + 1, e + o.nodeSize - 1, new $e(pe.from(s), 0, 0), 1, !0));
}
function Xn(t, e, n = 1, r) {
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
function rp(t, e, n = 1, r) {
  let i = t.doc.resolve(e), o = pe.empty, s = pe.empty;
  for (let a = i.depth, l = i.depth - n, c = n - 1; a > l; a--, c--) {
    o = pe.from(i.node(a).copy(o));
    let u = r && r[c];
    s = pe.from(u ? u.type.create(u.attrs, s) : i.node(a).copy(s));
  }
  t.step(new Vt(e, e, new $e(o.append(s), n, n), !0));
}
function Rr(t, e) {
  let n = t.resolve(e), r = n.index();
  return Fc(n.nodeBefore, n.nodeAfter) && n.parent.canReplace(r, r + 1);
}
function ip(t, e) {
  e.content.size || t.type.compatibleContent(e.type);
  let n = t.contentMatchAt(t.childCount), { linebreakReplacement: r } = t.type.schema;
  for (let i = 0; i < e.childCount; i++) {
    let o = e.child(i), s = o.type == r ? t.type.schema.nodes.text : o.type;
    if (n = n.matchType(s), !n || !t.type.allowsMarks(o.marks))
      return !1;
  }
  return n.validEnd;
}
function Fc(t, e) {
  return !!(t && e && !t.isLeaf && ip(t, e));
}
function _o(t, e, n = -1) {
  let r = t.resolve(e);
  for (let i = r.depth; ; i--) {
    let o, s, a = r.index(i);
    if (i == r.depth ? (o = r.nodeBefore, s = r.nodeAfter) : n > 0 ? (o = r.node(i + 1), a++, s = r.node(i).maybeChild(a)) : (o = r.node(i).maybeChild(a - 1), s = r.node(i + 1)), o && !o.isTextblock && Fc(o, s) && r.node(i).canReplace(a, a + 1))
      return e;
    if (i == 0)
      break;
    e = n < 0 ? r.before(i) : r.after(i);
  }
}
function op(t, e, n) {
  let r = null, { linebreakReplacement: i } = t.doc.type.schema, o = t.doc.resolve(e - n), s = o.node().type;
  if (i && s.inlineContent) {
    let u = s.whitespace == "pre", d = !!s.contentMatch.matchType(i);
    u && !d ? r = !1 : !u && d && (r = !0);
  }
  let a = t.steps.length;
  if (r === !1) {
    let u = t.doc.resolve(e + n);
    Oc(t, u.node(), u.before(), a);
  }
  s.inlineContent && Qs(t, e + n - 1, s, o.node().contentMatchAt(o.index()), r == null);
  let l = t.mapping.slice(a), c = l.map(e - n);
  if (t.step(new Vt(c, l.map(e + n, -1), $e.empty, !0)), r === !0) {
    let u = t.doc.resolve(c);
    zc(t, u.node(), u.before(), t.steps.length);
  }
  return t;
}
function sp(t, e, n) {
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
function jo(t, e, n = e, r = $e.empty) {
  if (e == n && !r.size)
    return null;
  let i = t.resolve(e), o = t.resolve(n);
  return Bc(i, o, r) ? new Vt(e, n, r) : new ap(i, o, r).fit();
}
function Bc(t, e, n) {
  return !n.openStart && !n.openEnd && t.start() == e.start() && t.parent.canReplace(t.index(), e.index(), n.content);
}
class ap {
  constructor(e, n, r) {
    this.$from = e, this.$to = n, this.unplaced = r, this.frontier = [], this.placed = pe.empty;
    for (let i = 0; i <= e.depth; i++) {
      let o = e.node(i);
      this.frontier.push({
        type: o.type,
        match: o.contentMatchAt(e.indexAfter(i))
      });
    }
    for (let i = e.depth; i > 0; i--)
      this.placed = pe.from(e.node(i).copy(this.placed));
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
    let l = new $e(o, s, a);
    return e > -1 ? new Zt(r.pos, e, this.$to.pos, this.$to.end(), l, n) : l.size || r.pos != this.$to.pos ? new Vt(r.pos, i.pos, l) : null;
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
        r ? (o = es(this.unplaced.content, r - 1).firstChild, i = o.content) : i = this.unplaced.content;
        let s = i.firstChild;
        for (let a = this.depth; a >= 0; a--) {
          let { type: l, match: c } = this.frontier[a], u, d = null;
          if (n == 1 && (s ? c.matchType(s.type) || (d = c.fillBefore(pe.from(s), !1)) : o && l.compatibleContent(o.type)))
            return { sliceDepth: r, frontierDepth: a, parent: o, inject: d };
          if (n == 2 && s && (u = c.findWrapping(s.type)))
            return { sliceDepth: r, frontierDepth: a, parent: o, wrap: u };
          if (o && c.matchType(o.type))
            break;
        }
      }
  }
  openMore() {
    let { content: e, openStart: n, openEnd: r } = this.unplaced, i = es(e, n);
    return !i.childCount || i.firstChild.isLeaf ? !1 : (this.unplaced = new $e(e, n + 1, Math.max(r, i.size + n >= e.size - r ? n + 1 : 0)), !0);
  }
  dropNode() {
    let { content: e, openStart: n, openEnd: r } = this.unplaced, i = es(e, n);
    if (i.childCount <= 1 && n > 0) {
      let o = e.size - n <= n + i.size;
      this.unplaced = new $e(yi(e, n - 1, 1), n - 1, o ? n - 1 : r);
    } else
      this.unplaced = new $e(yi(e, n, 1), n, r);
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
      c++, (c > 1 || l == 0 || g.content.size) && (d = b, u.push(Kc(g.mark(f.allowedMarks(g.marks)), c == 1 ? l : 0, c == a.childCount ? h : -1)));
    }
    let m = c == a.childCount;
    m || (h = -1), this.placed = vi(this.placed, n, pe.from(u)), this.frontier[n].match = d, m && h < 0 && r && r.type == this.frontier[this.depth].type && this.frontier.length > 1 && this.closeFrontierNode();
    for (let g = 0, b = a; g < h; g++) {
      let y = b.lastChild;
      this.frontier.push({ type: y.type, match: y.contentMatchAt(y.childCount) }), b = y.content;
    }
    this.unplaced = m ? e == 0 ? $e.empty : new $e(yi(s.content, e - 1, 1), e - 1, h < 0 ? s.openEnd : e - 1) : new $e(yi(s.content, e, c), s.openStart, s.openEnd);
  }
  mustMoveInline() {
    if (!this.$to.parent.isTextblock)
      return -1;
    let e = this.frontier[this.depth], n;
    if (!e.type.isTextblock || !ts(this.$to, this.$to.depth, e.type, e.match, !1) || this.$to.depth == this.depth && (n = this.findCloseLevel(this.$to)) && n.depth == this.depth)
      return -1;
    let { depth: r } = this.$to, i = this.$to.after(r);
    for (; r > 1 && i == this.$to.end(--r); )
      ++i;
    return i;
  }
  findCloseLevel(e) {
    e: for (let n = Math.min(this.depth, e.depth); n >= 0; n--) {
      let { match: r, type: i } = this.frontier[n], o = n < e.depth && e.end(n + 1) == e.pos + (e.depth - (n + 1)), s = ts(e, n, i, r, o);
      if (s) {
        for (let a = n - 1; a >= 0; a--) {
          let { match: l, type: c } = this.frontier[a], u = ts(e, a, c, l, !0);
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
    i.match = i.match.matchType(e), this.placed = vi(this.placed, this.depth, pe.from(e.create(n, r))), this.frontier.push({ type: e, match: e.contentMatch });
  }
  closeFrontierNode() {
    let n = this.frontier.pop().match.fillBefore(pe.empty, !0);
    n.childCount && (this.placed = vi(this.placed, this.frontier.length, n));
  }
}
function yi(t, e, n) {
  return e == 0 ? t.cutByIndex(n, t.childCount) : t.replaceChild(0, t.firstChild.copy(yi(t.firstChild.content, e - 1, n)));
}
function vi(t, e, n) {
  return e == 0 ? t.append(n) : t.replaceChild(t.childCount - 1, t.lastChild.copy(vi(t.lastChild.content, e - 1, n)));
}
function es(t, e) {
  for (let n = 0; n < e; n++)
    t = t.firstChild.content;
  return t;
}
function Kc(t, e, n) {
  if (e <= 0)
    return t;
  let r = t.content;
  return e > 1 && (r = r.replaceChild(0, Kc(r.firstChild, e - 1, r.childCount == 1 ? n - 1 : 0))), e > 0 && (r = t.type.contentMatch.fillBefore(r).append(r), n <= 0 && (r = r.append(t.type.contentMatch.matchFragment(r).fillBefore(pe.empty, !0)))), t.copy(r);
}
function ts(t, e, n, r, i) {
  let o = t.node(e), s = i ? t.indexAfter(e) : t.index(e);
  if (s == o.childCount && !n.compatibleContent(o.type))
    return null;
  let a = r.fillBefore(o.content, !0, s);
  return a && !lp(n, o.content, s) ? a : null;
}
function lp(t, e, n) {
  for (let r = n; r < e.childCount; r++)
    if (!t.allowsMarks(e.child(r).marks))
      return !0;
  return !1;
}
function cp(t) {
  return t.spec.defining || t.spec.definingForContent;
}
function up(t, e, n, r) {
  if (!r.size)
    return t.deleteRange(e, n);
  let i = t.doc.resolve(e), o = t.doc.resolve(n);
  if (Bc(i, o, r))
    return t.step(new Vt(e, n, r));
  let s = _c(i, o);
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
    let h = c[f], m = cp(h.type);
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
        let x = i.node(b - 1), k = i.index(b - 1);
        if (x.canReplaceWith(k, k, m.type, m.marks))
          return t.replace(i.before(b), y ? o.after(b) : n, new $e(Hc(r.content, 0, r.openStart, h), h, r.openEnd));
      }
  }
  let d = t.steps.length;
  for (let f = s.length - 1; f >= 0 && (t.replace(e, n, r), !(t.steps.length > d)); f--) {
    let h = s[f];
    h < 0 || (e = i.before(h), n = o.after(h));
  }
}
function Hc(t, e, n, r, i) {
  if (e < n) {
    let o = t.firstChild;
    t = t.replaceChild(0, o.copy(Hc(o.content, e + 1, n, r, o)));
  }
  if (e > r) {
    let o = i.contentMatchAt(0), s = o.fillBefore(t).append(t);
    t = s.append(o.matchFragment(s).fillBefore(pe.empty, !0));
  }
  return t;
}
function dp(t, e, n, r) {
  if (!r.isInline && e == n && t.doc.resolve(e).parent.content.size) {
    let i = sp(t.doc, e, r.type);
    i != null && (e = n = i);
  }
  t.replaceRange(e, n, new $e(pe.from(r), 0, 0));
}
function fp(t, e, n) {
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
  let o = _c(r, i);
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
function _c(t, e) {
  let n = [], r = Math.min(t.depth, e.depth);
  for (let i = r; i >= 0; i--) {
    let o = t.start(i);
    if (o < t.pos - (t.depth - i) || e.end(i) > e.pos + (e.depth - i) || t.node(i).type.spec.isolating || e.node(i).type.spec.isolating)
      break;
    (o == e.start(i) || i == t.depth && i == e.depth && t.parent.inlineContent && e.parent.inlineContent && i && e.start(i - 1) == o - 1) && n.push(i);
  }
  return n;
}
class Xr extends cn {
  /**
  Construct an attribute step.
  */
  constructor(e, n, r) {
    super(), this.pos = e, this.attr = n, this.value = r;
  }
  apply(e) {
    let n = e.nodeAt(this.pos);
    if (!n)
      return Yt.fail("No node at attribute step's position");
    let r = /* @__PURE__ */ Object.create(null);
    for (let o in n.attrs)
      r[o] = n.attrs[o];
    r[this.attr] = this.value;
    let i = n.type.create(r, null, n.marks);
    return Yt.fromReplace(e, this.pos, this.pos + 1, new $e(pe.from(i), 0, n.isLeaf ? 0 : 1));
  }
  getMap() {
    return xn.empty;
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
cn.jsonID("attr", Xr);
class Ai extends cn {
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
    return Yt.ok(r);
  }
  getMap() {
    return xn.empty;
  }
  invert(e) {
    return new Ai(this.attr, e.attrs[this.attr]);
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
    return new Ai(n.attr, n.value);
  }
}
cn.jsonID("docAttr", Ai);
let ni = class extends Error {
};
ni = function t(e) {
  let n = Error.call(this, e);
  return n.__proto__ = t.prototype, n;
};
ni.prototype = Object.create(Error.prototype);
ni.prototype.constructor = ni;
ni.prototype.name = "TransformError";
class hp {
  /**
  Create a transform that starts with the given document.
  */
  constructor(e) {
    this.doc = e, this.steps = [], this.docs = [], this.mapping = new Ro();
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
  replace(e, n = e, r = $e.empty) {
    let i = jo(this.doc, e, n, r);
    return i && this.step(i), this;
  }
  /**
  Replace the given range with the given content, which may be a
  fragment, node, or array of nodes.
  */
  replaceWith(e, n, r) {
    return this.replace(e, n, new $e(pe.from(r), 0, 0));
  }
  /**
  Delete the content between the given positions.
  */
  delete(e, n) {
    return this.replace(e, n, $e.empty);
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
    return up(this, e, n, r), this;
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
    return dp(this, e, n, r), this;
  }
  /**
  Delete the given range, expanding it to cover fully covered
  parent nodes until a valid replace is found.
  */
  deleteRange(e, n) {
    return fp(this, e, n), this;
  }
  /**
  Split the content in the given range off from its parent, if there
  is sibling content before or after it, and move it up the tree to
  the depth specified by `target`. You'll probably want to use
  [`liftTarget`](https://prosemirror.net/docs/ref/#transform.liftTarget) to compute `target`, to make
  sure the lift is valid.
  */
  lift(e, n) {
    return Jh(this, e, n), this;
  }
  /**
  Join the blocks around the given position. If depth is 2, their
  last and first siblings are also joined, and so on.
  */
  join(e, n = 1) {
    return op(this, e, n), this;
  }
  /**
  Wrap the given [range](https://prosemirror.net/docs/ref/#model.NodeRange) in the given set of wrappers.
  The wrappers are assumed to be valid in this position, and should
  probably be computed with [`findWrapping`](https://prosemirror.net/docs/ref/#transform.findWrapping).
  */
  wrap(e, n) {
    return Zh(this, e, n), this;
  }
  /**
  Set the type of all textblocks (partly) between `from` and `to` to
  the given node type with the given attributes.
  */
  setBlockType(e, n = e, r, i = null) {
    return ep(this, e, n, r, i), this;
  }
  /**
  Change the type, attributes, and/or marks of the node at `pos`.
  When `type` isn't given, the existing node type is preserved,
  */
  setNodeMarkup(e, n, r = null, i) {
    return np(this, e, n, r, i), this;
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
    return this.step(new Ai(e, n)), this;
  }
  /**
  Add a mark to the node at position `pos`.
  */
  addNodeMark(e, n) {
    return this.step(new sr(e, n)), this;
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
      n.isInSet(r.marks) && this.step(new Mr(e, n));
    else {
      let i = r.marks, o, s = [];
      for (; o = n.isInSet(i); )
        s.push(new Mr(e, o)), i = o.removeFromSet(i);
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
    return rp(this, e, n, r), this;
  }
  /**
  Add the given mark to the inline content between `from` and `to`.
  */
  addMark(e, n, r) {
    return Yh(this, e, n, r), this;
  }
  /**
  Remove marks from inline nodes between `from` and `to`. When
  `mark` is a single mark, remove precisely that mark. When it is
  a mark type, remove all marks of that type. When it is null,
  remove all marks of any type.
  */
  removeMark(e, n, r) {
    return Uh(this, e, n, r), this;
  }
  /**
  Removes all marks and nodes from the content of the node at
  `pos` that don't match the given new parent node type. Accepts
  an optional starting [content match](https://prosemirror.net/docs/ref/#model.ContentMatch) as
  third argument.
  */
  clearIncompatible(e, n, r) {
    return Qs(this, e, n, r), this;
  }
}
const ns = /* @__PURE__ */ Object.create(null);
class Ot {
  /**
  Initialize a selection with the head and anchor and ranges. If no
  ranges are given, constructs a single range across `$anchor` and
  `$head`.
  */
  constructor(e, n, r) {
    this.$anchor = e, this.$head = n, this.ranges = r || [new pp(e.min(n), e.max(n))];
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
  replace(e, n = $e.empty) {
    let r = n.content.lastChild, i = null;
    for (let a = 0; a < n.openEnd; a++)
      i = r, r = r.lastChild;
    let o = e.steps.length, s = this.ranges;
    for (let a = 0; a < s.length; a++) {
      let { $from: l, $to: c } = s[a], u = e.mapping.slice(o);
      e.replaceRange(u.map(l.pos), u.map(c.pos), a ? $e.empty : n), a == 0 && Ya(e, o, (r ? r.isInline : i && i.isTextblock) ? -1 : 1);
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
      o ? e.deleteRange(c, u) : (e.replaceRangeWith(c, u, n), Ya(e, r, n.isInline ? -1 : 1));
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
    let i = e.parent.inlineContent ? new yn(e) : Kr(e.node(0), e.parent, e.pos, e.index(), n, r);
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
    let r = ns[n.type];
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
    if (e in ns)
      throw new RangeError("Duplicate use of selection JSON ID " + e);
    return ns[e] = n, n.prototype.jsonID = e, n;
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
    return yn.between(this.$anchor, this.$head).getBookmark();
  }
}
Ot.prototype.visible = !0;
class pp {
  /**
  Create a range.
  */
  constructor(e, n) {
    this.$from = e, this.$to = n;
  }
}
let qa = !1;
function Va(t) {
  !qa && !t.parent.inlineContent && (qa = !0, console.warn("TextSelection endpoint not pointing into a node with inline content (" + t.parent.type.name + ")"));
}
class yn extends Ot {
  /**
  Construct a text selection between the given points.
  */
  constructor(e, n = e) {
    Va(e), Va(n), super(e, n);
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
      return Ot.near(r);
    let i = e.resolve(n.map(this.anchor));
    return new yn(i.parent.inlineContent ? i : r, r);
  }
  replace(e, n = $e.empty) {
    if (super.replace(e, n), n == $e.empty) {
      let r = this.$from.marksAcross(this.$to);
      r && e.ensureMarks(r);
    }
  }
  eq(e) {
    return e instanceof yn && e.anchor == this.anchor && e.head == this.head;
  }
  getBookmark() {
    return new Wo(this.anchor, this.head);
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
    return new yn(e.resolve(n.anchor), e.resolve(n.head));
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
      let o = Ot.findFrom(n, r, !0) || Ot.findFrom(n, -r, !0);
      if (o)
        n = o.$head;
      else
        return Ot.near(n, r);
    }
    return e.parent.inlineContent || (i == 0 ? e = n : (e = (Ot.findFrom(e, -r, !0) || Ot.findFrom(e, r, !0)).$anchor, e.pos < n.pos != i < 0 && (e = n))), new yn(e, n);
  }
}
Ot.jsonID("text", yn);
class Wo {
  constructor(e, n) {
    this.anchor = e, this.head = n;
  }
  map(e) {
    return new Wo(e.map(this.anchor), e.map(this.head));
  }
  resolve(e) {
    return yn.between(e.resolve(this.anchor), e.resolve(this.head));
  }
}
class Dt extends Ot {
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
    return r ? Ot.near(o) : new Dt(o);
  }
  content() {
    return new $e(pe.from(this.node), 0, 0);
  }
  eq(e) {
    return e instanceof Dt && e.anchor == this.anchor;
  }
  toJSON() {
    return { type: "node", anchor: this.anchor };
  }
  getBookmark() {
    return new Zs(this.anchor);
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
Ot.jsonID("node", Dt);
class Zs {
  constructor(e) {
    this.anchor = e;
  }
  map(e) {
    let { deleted: n, pos: r } = e.mapResult(this.anchor);
    return n ? new Wo(r, r) : new Zs(r);
  }
  resolve(e) {
    let n = e.resolve(this.anchor), r = n.nodeAfter;
    return r && Dt.isSelectable(r) ? new Dt(n) : Ot.near(n);
  }
}
class zn extends Ot {
  /**
  Create an all-selection over the given document.
  */
  constructor(e) {
    super(e.resolve(0), e.resolve(e.content.size));
  }
  replace(e, n = $e.empty) {
    if (n == $e.empty) {
      e.delete(0, e.doc.content.size);
      let r = Ot.atStart(e.doc);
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
    return mp;
  }
}
Ot.jsonID("all", zn);
const mp = {
  map() {
    return this;
  },
  resolve(t) {
    return new zn(t);
  }
};
function Kr(t, e, n, r, i, o = !1) {
  if (e.inlineContent)
    return yn.create(t, n);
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
function Ya(t, e, n) {
  let r = t.steps.length - 1;
  if (r < e)
    return;
  let i = t.steps[r];
  if (!(i instanceof Vt || i instanceof Zt))
    return;
  let o = t.mapping.maps[r], s;
  o.forEach((a, l, c, u) => {
    s == null && (s = u);
  }), t.setSelection(Ot.near(t.doc.resolve(s), n));
}
function Ua(t, e) {
  return !e || !t ? t : t.bind(e);
}
class oo {
  constructor(e, n, r) {
    this.name = e, this.init = Ua(n.init, r), this.apply = Ua(n.apply, r);
  }
}
new oo("doc", {
  init(t) {
    return t.doc || t.schema.topNodeType.createAndFill();
  },
  apply(t) {
    return t.doc;
  }
}), new oo("selection", {
  init(t, e) {
    return t.selection || Ot.atStart(e.doc);
  },
  apply(t) {
    return t.selection;
  }
}), new oo("storedMarks", {
  init(t) {
    return t.storedMarks || null;
  },
  apply(t, e, n, r) {
    return r.selection.$cursor ? t.storedMarks : null;
  }
}), new oo("scrollToSelection", {
  init() {
    return 0;
  },
  apply(t, e) {
    return t.scrolledIntoView ? e + 1 : e;
  }
});
const jc = (t, e) => t.selection.empty ? !1 : (e && e(t.tr.deleteSelection().scrollIntoView()), !0);
function Wc(t, e) {
  let { $cursor: n } = t.selection;
  return !n || (e ? !e.endOfTextblock("backward", t) : n.parentOffset > 0) ? null : n;
}
const qc = (t, e, n) => {
  let r = Wc(t, n);
  if (!r)
    return !1;
  let i = ea(r);
  if (!i) {
    let s = r.blockRange(), a = s && ci(s);
    return a == null ? !1 : (e && e(t.tr.lift(s, a).scrollIntoView()), !0);
  }
  let o = i.nodeBefore;
  if (eu(t, i, e, -1))
    return !0;
  if (r.parent.content.size == 0 && (ri(o, "end") || Dt.isSelectable(o)))
    for (let s = r.depth; ; s--) {
      let a = jo(t.doc, r.before(s), r.after(s), $e.empty);
      if (a && a.slice.size < a.to - a.from) {
        if (e) {
          let l = t.tr.step(a);
          l.setSelection(ri(o, "end") ? Ot.findFrom(l.doc.resolve(l.mapping.map(i.pos, -1)), -1) : Dt.create(l.doc, i.pos - o.nodeSize)), e(l.scrollIntoView());
        }
        return !0;
      }
      if (s == 1 || r.node(s - 1).childCount > 1)
        break;
    }
  return o.isAtom && i.depth == r.depth - 1 ? (e && e(t.tr.delete(i.pos - o.nodeSize, i.pos).scrollIntoView()), !0) : !1;
}, gp = (t, e, n) => {
  let r = Wc(t, n);
  if (!r)
    return !1;
  let i = ea(r);
  return i ? Vc(t, i, e) : !1;
}, yp = (t, e, n) => {
  let r = Uc(t, n);
  if (!r)
    return !1;
  let i = ta(r);
  return i ? Vc(t, i, e) : !1;
};
function Vc(t, e, n) {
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
  let c = jo(t.doc, o, l, $e.empty);
  if (!c || c.from != o || c instanceof Vt && c.slice.size >= l - o)
    return !1;
  if (n) {
    let u = t.tr.step(c);
    u.setSelection(yn.create(u.doc, o)), n(u.scrollIntoView());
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
const Yc = (t, e, n) => {
  let { $head: r, empty: i } = t.selection, o = r;
  if (!i)
    return !1;
  if (r.parent.isTextblock) {
    if (n ? !n.endOfTextblock("backward", t) : r.parentOffset > 0)
      return !1;
    o = ea(r);
  }
  let s = o && o.nodeBefore;
  return !s || !Dt.isSelectable(s) ? !1 : (e && e(t.tr.setSelection(Dt.create(t.doc, o.pos - s.nodeSize)).scrollIntoView()), !0);
};
function ea(t) {
  if (!t.parent.type.spec.isolating)
    for (let e = t.depth - 1; e >= 0; e--) {
      if (t.index(e) > 0)
        return t.doc.resolve(t.before(e + 1));
      if (t.node(e).type.spec.isolating)
        break;
    }
  return null;
}
function Uc(t, e) {
  let { $cursor: n } = t.selection;
  return !n || (e ? !e.endOfTextblock("forward", t) : n.parentOffset < n.parent.content.size) ? null : n;
}
const Gc = (t, e, n) => {
  let r = Uc(t, n);
  if (!r)
    return !1;
  let i = ta(r);
  if (!i)
    return !1;
  let o = i.nodeAfter;
  if (eu(t, i, e, 1))
    return !0;
  if (r.parent.content.size == 0 && (ri(o, "start") || Dt.isSelectable(o))) {
    let s = jo(t.doc, r.before(), r.after(), $e.empty);
    if (s && s.slice.size < s.to - s.from) {
      if (e) {
        let a = t.tr.step(s);
        a.setSelection(ri(o, "start") ? Ot.findFrom(a.doc.resolve(a.mapping.map(i.pos)), 1) : Dt.create(a.doc, a.mapping.map(i.pos))), e(a.scrollIntoView());
      }
      return !0;
    }
  }
  return o.isAtom && i.depth == r.depth - 1 ? (e && e(t.tr.delete(i.pos, i.pos + o.nodeSize).scrollIntoView()), !0) : !1;
}, Jc = (t, e, n) => {
  let { $head: r, empty: i } = t.selection, o = r;
  if (!i)
    return !1;
  if (r.parent.isTextblock) {
    if (n ? !n.endOfTextblock("forward", t) : r.parentOffset < r.parent.content.size)
      return !1;
    o = ta(r);
  }
  let s = o && o.nodeAfter;
  return !s || !Dt.isSelectable(s) ? !1 : (e && e(t.tr.setSelection(Dt.create(t.doc, o.pos)).scrollIntoView()), !0);
};
function ta(t) {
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
const vp = (t, e) => {
  let n = t.selection, r = n instanceof Dt, i;
  if (r) {
    if (n.node.isTextblock || !Rr(t.doc, n.from))
      return !1;
    i = n.from;
  } else if (i = _o(t.doc, n.from, -1), i == null)
    return !1;
  if (e) {
    let o = t.tr.join(i);
    r && o.setSelection(Dt.create(o.doc, i - t.doc.resolve(i).nodeBefore.nodeSize)), e(o.scrollIntoView());
  }
  return !0;
}, bp = (t, e) => {
  let n = t.selection, r;
  if (n instanceof Dt) {
    if (n.node.isTextblock || !Rr(t.doc, n.to))
      return !1;
    r = n.to;
  } else if (r = _o(t.doc, n.to, 1), r == null)
    return !1;
  return e && e(t.tr.join(r).scrollIntoView()), !0;
}, xp = (t, e) => {
  let { $from: n, $to: r } = t.selection, i = n.blockRange(r), o = i && ci(i);
  return o == null ? !1 : (e && e(t.tr.lift(i, o).scrollIntoView()), !0);
}, Xc = (t, e) => {
  let { $head: n, $anchor: r } = t.selection;
  return !n.parent.type.spec.code || !n.sameParent(r) ? !1 : (e && e(t.tr.insertText(`
`).scrollIntoView()), !0);
};
function na(t) {
  for (let e = 0; e < t.edgeCount; e++) {
    let { type: n } = t.edge(e);
    if (n.isTextblock && !n.hasRequiredAttrs())
      return n;
  }
  return null;
}
const wp = (t, e) => {
  let { $head: n, $anchor: r } = t.selection;
  if (!n.parent.type.spec.code || !n.sameParent(r))
    return !1;
  let i = n.node(-1), o = n.indexAfter(-1), s = na(i.contentMatchAt(o));
  if (!s || !i.canReplaceWith(o, o, s))
    return !1;
  if (e) {
    let a = n.after(), l = t.tr.replaceWith(a, a, s.createAndFill());
    l.setSelection(Ot.near(l.doc.resolve(a), 1)), e(l.scrollIntoView());
  }
  return !0;
}, Qc = (t, e) => {
  let n = t.selection, { $from: r, $to: i } = n;
  if (n instanceof zn || r.parent.inlineContent || i.parent.inlineContent)
    return !1;
  let o = na(i.parent.contentMatchAt(i.indexAfter()));
  if (!o || !o.isTextblock)
    return !1;
  if (e) {
    let s = (!r.parentOffset && i.index() < i.parent.childCount ? r : i).pos, a = t.tr.insert(s, o.createAndFill());
    a.setSelection(yn.create(a.doc, s + 1)), e(a.scrollIntoView());
  }
  return !0;
}, Zc = (t, e) => {
  let { $cursor: n } = t.selection;
  if (!n || n.parent.content.size)
    return !1;
  if (n.depth > 1 && n.after() != n.end(-1)) {
    let o = n.before();
    if (Xn(t.doc, o))
      return e && e(t.tr.split(o).scrollIntoView()), !0;
  }
  let r = n.blockRange(), i = r && ci(r);
  return i == null ? !1 : (e && e(t.tr.lift(r, i).scrollIntoView()), !0);
};
function kp(t) {
  return (e, n) => {
    if (e.selection instanceof Dt && e.selection.node.isBlock) {
      let { $from: h } = e.selection;
      return !h.parentOffset || !Xn(e.doc, h.pos) ? !1 : (n && n(e.tr.split(h.pos).scrollIntoView()), !0);
    }
    if (!e.selection.$from.depth)
      return !1;
    let r = e.tr;
    !e.selection.empty && (e.selection instanceof yn || e.selection instanceof zn) && r.deleteSelection();
    let { $from: i } = r.selection, o = r.steps.length, s = [], a, l, c = !1, u = !1;
    for (let h = i.depth; ; h--)
      if (i.node(h).isBlock) {
        c = i.end(h) == i.pos + (i.depth - h), u = i.start(h) == i.pos - (i.depth - h), l = na(i.node(h - 1).contentMatchAt(i.indexAfter(h - 1))), s.unshift(c && l ? { type: l } : null), a = h;
        break;
      } else {
        if (h == 1)
          return !1;
        s.unshift(null);
      }
    let d = i.pos, f = Xn(r.doc, d, s.length, s);
    if (f || (s[0] = l ? { type: l } : null, f = Xn(r.doc, d, s.length, s)), !f)
      return !1;
    if (r.split(d, s.length, s), !c && u && i.node(a).type != l) {
      let h = r.mapping.slice(o), m = h.map(i.before(a)), g = r.doc.resolve(m);
      l && i.node(a - 1).canReplaceWith(g.index(), g.index() + 1, l) && r.setNodeMarkup(h.map(i.before(a)), l);
    }
    return n && n(r.scrollIntoView()), !0;
  };
}
const Sp = kp(), Cp = (t, e) => {
  let { $from: n, to: r } = t.selection, i, o = n.sharedDepth(r);
  return o == 0 ? !1 : (i = n.before(o), e && e(t.tr.setSelection(Dt.create(t.doc, i))), !0);
};
function Np(t, e, n) {
  let r = e.nodeBefore, i = e.nodeAfter, o = e.index();
  return !r || !i || !r.type.compatibleContent(i.type) ? !1 : !r.content.size && e.parent.canReplace(o - 1, o) ? (n && n(t.tr.delete(e.pos - r.nodeSize, e.pos).scrollIntoView()), !0) : !e.parent.canReplace(o, o + 1) || !(i.isTextblock || Rr(t.doc, e.pos)) ? !1 : (n && n(t.tr.join(e.pos).scrollIntoView()), !0);
}
function eu(t, e, n, r) {
  let i = e.nodeBefore, o = e.nodeAfter, s, a, l = i.type.spec.isolating || o.type.spec.isolating;
  if (!l && Np(t, e, n))
    return !0;
  let c = !l && e.parent.canReplace(e.index(), e.index() + 1);
  if (c && (s = (a = i.contentMatchAt(i.childCount)).findWrapping(o.type)) && a.matchType(s[0] || o.type).validEnd) {
    if (n) {
      let h = e.pos + o.nodeSize, m = pe.empty;
      for (let y = s.length - 1; y >= 0; y--)
        m = pe.from(s[y].create(null, m));
      m = pe.from(i.copy(m));
      let g = t.tr.step(new Zt(e.pos - 1, h, e.pos, h, new $e(m, 1, 0), s.length, !0)), b = g.doc.resolve(h + 2 * s.length);
      b.nodeAfter && b.nodeAfter.type == i.type && Rr(g.doc, b.pos) && g.join(b.pos), n(g.scrollIntoView());
    }
    return !0;
  }
  let u = o.type.spec.isolating || r > 0 && l ? null : Ot.findFrom(e, 1), d = u && u.$from.blockRange(u.$to), f = d && ci(d);
  if (f != null && f >= e.depth)
    return n && n(t.tr.lift(d, f).scrollIntoView()), !0;
  if (c && ri(o, "start", !0) && ri(i, "end")) {
    let h = i, m = [];
    for (; m.push(h), !h.isTextblock; )
      h = h.lastChild;
    let g = o, b = 1;
    for (; !g.isTextblock; g = g.firstChild)
      b++;
    if (h.canReplace(h.childCount, h.childCount, g.content)) {
      if (n) {
        let y = pe.empty;
        for (let k = m.length - 1; k >= 0; k--)
          y = pe.from(m[k].copy(y));
        let x = t.tr.step(new Zt(e.pos - m.length, e.pos + o.nodeSize, e.pos + b, e.pos + o.nodeSize - b, new $e(y, m.length, 0), 0, !0));
        n(x.scrollIntoView());
      }
      return !0;
    }
  }
  return !1;
}
function tu(t) {
  return function(e, n) {
    let r = e.selection, i = t < 0 ? r.$from : r.$to, o = i.depth;
    for (; i.node(o).isInline; ) {
      if (!o)
        return !1;
      o--;
    }
    return i.node(o).isTextblock ? (n && n(e.tr.setSelection(yn.create(e.doc, t < 0 ? i.start(o) : i.end(o)))), !0) : !1;
  };
}
const Mp = tu(-1), Ep = tu(1);
function Tp(t, e = null) {
  return function(n, r) {
    let { $from: i, $to: o } = n.selection, s = i.blockRange(o), a = s && Lc(s, t, e);
    return a ? (r && r(n.tr.wrap(s, a).scrollIntoView()), !0) : !1;
  };
}
function Ga(t, e = null) {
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
function ra(...t) {
  return function(e, n, r) {
    for (let i = 0; i < t.length; i++)
      if (t[i](e, n, r))
        return !0;
    return !1;
  };
}
ra(jc, qc, Yc);
ra(jc, Gc, Jc);
ra(Xc, Qc, Zc, Sp);
typeof navigator < "u" ? /Mac|iP(hone|[oa]d)/.test(navigator.platform) : typeof os < "u" && os.platform && os.platform() == "darwin";
function Ap(t, e = null) {
  return function(n, r) {
    let { $from: i, $to: o } = n.selection, s = i.blockRange(o);
    if (!s)
      return !1;
    let a = r ? n.tr : null;
    return Rp(a, s, t, e) ? (r && r(a.scrollIntoView()), !0) : !1;
  };
}
function Rp(t, e, n, r = null) {
  let i = !1, o = e, s = e.$from.doc;
  if (e.depth >= 2 && e.$from.node(e.depth - 1).type.compatibleContent(n) && e.startIndex == 0) {
    if (e.$from.index(e.depth - 1) == 0)
      return !1;
    let l = s.resolve(e.start - 2);
    o = new Eo(l, l, e.depth), e.endIndex < e.parent.childCount && (e = new Eo(e.$from, s.resolve(e.$to.end(e.depth)), e.depth)), i = !0;
  }
  let a = Lc(o, n, r, e);
  return a ? (t && Ip(t, e, a, i, n), !0) : !1;
}
function Ip(t, e, n, r, i) {
  let o = pe.empty;
  for (let u = n.length - 1; u >= 0; u--)
    o = pe.from(n[u].type.create(n[u].attrs, o));
  t.step(new Zt(e.start - (r ? 2 : 0), e.end, e.start, e.end, new $e(o, 0, 0), n.length, !0));
  let s = 0;
  for (let u = 0; u < n.length; u++)
    n[u].type == i && (s = u + 1);
  let a = n.length - s, l = e.start + n.length - (r ? 2 : 0), c = e.parent;
  for (let u = e.startIndex, d = e.endIndex, f = !0; u < d; u++, f = !1)
    !f && Xn(t.doc, l, a) && (t.split(l, a), l += 2 * a), l += c.child(u).nodeSize;
  return t;
}
function $p(t) {
  return function(e, n) {
    let { $from: r, $to: i } = e.selection, o = r.blockRange(i, (s) => s.childCount > 0 && s.firstChild.type == t);
    return o ? n ? r.node(o.depth - 1).type == t ? Dp(e, n, t, o) : Pp(e, n, o) : !0 : !1;
  };
}
function Dp(t, e, n, r) {
  let i = t.tr, o = r.end, s = r.$to.end(r.depth);
  o < s && (i.step(new Zt(o - 1, s, o, s, new $e(pe.from(n.create(null, r.parent.copy())), 1, 0), 1, !0)), r = new Eo(i.doc.resolve(r.$from.pos), i.doc.resolve(s), r.depth));
  const a = ci(r);
  if (a == null)
    return !1;
  i.lift(r, a);
  let l = i.doc.resolve(i.mapping.map(o, -1) - 1);
  return Rr(i.doc, l.pos) && l.nodeBefore.type == l.nodeAfter.type && i.join(l.pos), e(i.scrollIntoView()), !0;
}
function Pp(t, e, n) {
  let r = t.tr, i = n.parent;
  for (let h = n.end, m = n.endIndex - 1, g = n.startIndex; m > g; m--)
    h -= i.child(m).nodeSize, r.delete(h - 1, h + 1);
  let o = r.doc.resolve(n.start), s = o.nodeAfter;
  if (r.mapping.map(n.end) != n.start + o.nodeAfter.nodeSize)
    return !1;
  let a = n.startIndex == 0, l = n.endIndex == i.childCount, c = o.node(-1), u = o.index(-1);
  if (!c.canReplace(u + (a ? 0 : 1), u + 1, s.content.append(l ? pe.empty : pe.from(i))))
    return !1;
  let d = o.pos, f = d + s.nodeSize;
  return r.step(new Zt(d - (a ? 1 : 0), f + (l ? 1 : 0), d + 1, f - 1, new $e((a ? pe.empty : pe.from(i.copy(pe.empty))).append(l ? pe.empty : pe.from(i.copy(pe.empty))), a ? 0 : 1, l ? 0 : 1), a ? 0 : 1)), e(r.scrollIntoView()), !0;
}
function Lp(t) {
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
      let c = l.lastChild && l.lastChild.type == a.type, u = pe.from(c ? t.create() : null), d = new $e(pe.from(t.create(null, pe.from(a.type.create(null, u)))), c ? 3 : 1, 0), f = o.start, h = o.end;
      n(e.tr.step(new Zt(f - (c ? 3 : 1), h, f, h, d, 1, !0)).scrollIntoView());
    }
    return !0;
  };
}
function nu(t) {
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
var zp = class ru {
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
    const e = ru.createFakeChain();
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
      state: nu({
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
const Op = () => ({ editor: t, view: e }) => (requestAnimationFrame(() => {
  if (!t.isDestroyed) {
    var n;
    e.dom.blur(), (n = window) === null || n === void 0 || (n = n.getSelection()) === null || n === void 0 || n.removeAllRanges();
  }
}), !0), Fp = (t = !0) => ({ commands: e }) => e.setContent("", { emitUpdate: t }), Bp = () => ({ state: t, tr: e, dispatch: n }) => {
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
}, Kp = (t) => (e) => t(e), Hp = () => ({ state: t, dispatch: e }) => Qc(t, e), _p = (t, e) => ({ editor: n, tr: r }) => {
  const { state: i } = n, o = i.doc.slice(t.from, t.to);
  r.deleteRange(t.from, t.to);
  const s = r.mapping.map(e);
  return r.insert(s, o.content), r.setSelection(new rn(r.doc.resolve(Math.max(s - 1, 0)))), !0;
}, jp = () => ({ tr: t, dispatch: e }) => {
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
function ln(t, e) {
  if (typeof t == "string") {
    if (!e.nodes[t]) throw Error(`There is no node type named '${t}'. Maybe you forgot to add the extension?`);
    return e.nodes[t];
  }
  return t;
}
const Wp = (t) => ({ tr: e, state: n, dispatch: r }) => {
  const i = ln(t, n.schema), o = e.selection.$anchor;
  for (let s = o.depth; s > 0; s -= 1) if (o.node(s).type === i) {
    if (r) {
      const a = o.before(s), l = o.after(s);
      e.delete(a, l).scrollIntoView();
    }
    return !0;
  }
  return !1;
}, qp = (t) => ({ tr: e, dispatch: n }) => {
  const { from: r, to: i } = t;
  return n && e.delete(r, i), !0;
}, Vp = (t) => t.content ? /^text(\*|\+)/.test(t.content) : !1, Ja = (t, e, n) => {
  if (!t.parent.isInline || n === "left" && t.pos > t.start() || n === "right" && t.pos < t.end()) return t.pos;
  const r = e.nodes[t.parent.type.name].spec;
  return Vp(r) ? n === "left" ? t.start() - 1 : t.end() + 1 : t.pos;
}, Yp = (t, e, n) => ({
  from: Ja(t, n, "left"),
  to: Ja(e, n, "right")
}), Up = () => ({ state: t, dispatch: e }) => {
  if (t.selection.empty) return !1;
  if (e) {
    const n = t.tr, { ranges: r } = t.selection, i = n.steps.length;
    r.forEach((o) => {
      const s = n.mapping.slice(i), a = n.doc.resolve(s.map(o.$from.pos)), l = n.doc.resolve(s.map(o.$to.pos)), { from: c, to: u } = Yp(a, l, t.schema);
      n.deleteRange(c, u);
    }), n.selection.empty || n.setSelection(rn.near(n.doc.resolve(n.selection.from))), n.scrollIntoView(), e(n);
  }
  return !0;
}, Gp = () => ({ commands: t }) => t.keyboardShortcut("Enter"), Jp = () => ({ state: t, dispatch: e }) => wp(t, e);
function Xp(t) {
  return Object.prototype.toString.call(t) === "[object RegExp]";
}
function Io(t, e, n = { strict: !0 }) {
  const r = Object.keys(e);
  return r.length ? r.every((i) => n.strict ? e[i] === t[i] : Xp(e[i]) ? e[i].test(t[i]) : e[i] === t[i]) : !0;
}
function iu(t, e, n = {}) {
  return t.find((r) => r.type === e && Io(Object.fromEntries(Object.keys(n).map((i) => [i, r.attrs[i]])), n));
}
function Xa(t, e, n = {}) {
  return !!iu(t, e, n);
}
function ou(t, e, n) {
  if (!t || !e) return;
  let r = t.parent.childAfter(t.parentOffset);
  if ((!r.node || !r.node.marks.some((l) => l.type === e)) && (r = t.parent.childBefore(t.parentOffset)), !r.node || !r.node.marks.some((l) => l.type === e)) return;
  if (!n) {
    const l = r.node.marks.find((c) => c.type === e);
    l && (n = l.attrs);
  }
  if (!iu([...r.node.marks], e, n)) return;
  let i = r.index, o = t.start() + r.offset, s = i + 1, a = o + r.node.nodeSize;
  for (; i > 0 && Xa([...t.parent.child(i - 1).marks], e, n); )
    i -= 1, o -= t.parent.child(i).nodeSize;
  for (; s < t.parent.childCount && Xa([...t.parent.child(s).marks], e, n); )
    a += t.parent.child(s).nodeSize, s += 1;
  return {
    from: o,
    to: a
  };
}
function dr(t, e) {
  if (typeof t == "string") {
    if (!e.marks[t]) throw Error(`There is no mark type named '${t}'. Maybe you forgot to add the extension?`);
    return e.marks[t];
  }
  return t;
}
const Qp = (t, e) => ({ tr: n, state: r, dispatch: i }) => {
  const o = dr(t, r.schema), { doc: s, selection: a } = n, { $from: l, from: c, to: u } = a;
  if (i) {
    const d = ou(l, o, e);
    if (d && d.from <= c && d.to >= u) {
      const f = rn.create(s, d.from, d.to);
      n.setSelection(f);
    }
  }
  return !0;
}, Zp = (t) => (e) => {
  const n = typeof t == "function" ? t(e) : t;
  for (let r = 0; r < n.length; r += 1) if (n[r](e)) return !0;
  return !1;
};
function su(t) {
  return t instanceof rn;
}
function yr(t = 0, e = 0, n = 0) {
  return Math.min(Math.max(t, e), n);
}
function em(t, e = null) {
  if (!e) return null;
  const n = Yr.atStart(t), r = Yr.atEnd(t);
  if (e === "start" || e === !0) return n;
  if (e === "end") return r;
  const i = n.from, o = r.to;
  return e === "all" ? rn.create(t, yr(0, i, o), yr(t.content.size, i, o)) : rn.create(t, yr(e, i, o), yr(e, i, o));
}
function Qa() {
  return ["Android"].includes(navigator.platform) || /android/i.test(navigator.userAgent);
}
function $o() {
  return [
    "iPad Simulator",
    "iPhone Simulator",
    "iPod Simulator",
    "iPad",
    "iPhone",
    "iPod"
  ].includes(navigator.platform) || navigator.userAgent.includes("Mac") && "ontouchend" in document;
}
function tm() {
  return typeof navigator < "u" ? /^((?!chrome|android).)*safari/i.test(navigator.userAgent) : !1;
}
const nm = (t = null, e = {}) => ({ editor: n, view: r, tr: i, dispatch: o }) => {
  e = {
    scrollIntoView: !0,
    ...e
  };
  const s = () => {
    ($o() || Qa()) && r.dom.focus(), tm() && !$o() && !Qa() && r.dom.focus({ preventScroll: !0 }), requestAnimationFrame(() => {
      n.isDestroyed || (r.focus(), e != null && e.scrollIntoView && n.commands.scrollIntoView());
    });
  };
  try {
    if (r.hasFocus() && t === null || t === !1) return !0;
  } catch {
    return !1;
  }
  if (o && t === null && !su(n.state.selection))
    return s(), !0;
  const a = em(i.doc, t) || n.state.selection, l = n.state.selection.eq(a);
  return o && (l || i.setSelection(a), l && i.storedMarks && i.setStoredMarks(i.storedMarks), s()), !0;
}, rm = (t, e) => (n) => t.every((r, i) => e(r, {
  ...n,
  index: i
})), im = (t, e) => ({ tr: n, commands: r }) => r.insertContentAt({
  from: n.selection.from,
  to: n.selection.to
}, t, e), au = (t) => {
  const e = t.childNodes;
  for (let n = e.length - 1; n >= 0; n -= 1) {
    const r = e[n];
    r.nodeType === 3 && r.nodeValue && /^(\n\s\s|\n)$/.test(r.nodeValue) ? t.removeChild(r) : r.nodeType === 1 && au(r);
  }
  return t;
};
function so(t) {
  if (typeof window > "u") throw new Error("[tiptap error]: there is no window object available, so this function cannot be used");
  const e = `<body>${t}</body>`, n = new window.DOMParser().parseFromString(e, "text/html").body;
  return au(n);
}
function lu(t) {
  return typeof (t == null ? void 0 : t.nodesBetween) == "function";
}
function ii(t, e, n) {
  if (lu(t)) return t;
  const r = typeof t == "object" && t !== null;
  n = {
    slice: !0,
    parseOptions: {},
    ...n
  };
  const i = typeof t == "string";
  if (r) try {
    if (Array.isArray(t) && t.length > 0) return pe.fromArray(t.map((s) => e.nodeFromJSON(s)));
    const o = e.nodeFromJSON(t);
    return n.errorOnInvalidContent && o.check(), o;
  } catch (o) {
    if (n.errorOnInvalidContent) throw new Error("[tiptap error]: Invalid JSON content", { cause: o });
    return console.warn("[tiptap warn]: Invalid content.", "Passed value:", t, "Error:", o), ii("", e, n);
  }
  if (i) {
    if (n.errorOnInvalidContent) {
      let s = !1, a = "";
      const l = new Bh({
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
      if (n.slice ? Jr.fromSchema(l).parseSlice(so(t), n.parseOptions) : Jr.fromSchema(l).parse(so(t), n.parseOptions), n.errorOnInvalidContent && s) throw new Error("[tiptap error]: Invalid HTML content", { cause: /* @__PURE__ */ new Error(`Invalid element found: ${a}`) });
    }
    const o = Jr.fromSchema(e);
    return n.slice ? o.parseSlice(so(t), n.parseOptions).content : o.parse(so(t), n.parseOptions);
  }
  return ii("", e, n);
}
function cu(t) {
  return !("type" in t);
}
function uu(t, e, n) {
  const r = t.steps.length - 1;
  if (r < e) return;
  const i = t.steps[r];
  if (!(i instanceof Vt || i instanceof Zt)) return;
  const o = t.mapping.maps[r];
  let s = 0;
  o.forEach((a, l, c, u) => {
    s === 0 && (s = u);
  }), t.setSelection(Yr.near(t.doc.resolve(s), n));
}
const om = (t, e, n) => ({ tr: r, dispatch: i, editor: o }) => {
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
    let { from: u, to: d } = typeof t == "number" ? {
      from: t,
      to: t
    } : {
      from: t.from,
      to: t.to
    }, f = !0, h = !0;
    const m = cu(a) ? a.content : [a];
    if (m.forEach((b) => {
      b.check(), f = f ? b.isText && b.marks.length === 0 : !1, h = h ? b.isBlock : !1;
    }), u === d && h) {
      const { parent: b } = r.doc.resolve(u);
      b.isTextblock && !b.type.spec.code && !b.childCount && (u -= 1, d += 1);
    }
    let g;
    if (f)
      Array.isArray(e) ? g = e.map((b) => b.text || "").join("") : lu(e) ? g = m.map((b) => {
        var y;
        return (y = b.text) !== null && y !== void 0 ? y : "";
      }).join("") : typeof e == "object" && e && e.text ? g = e.text : g = e, r.insertText(g, u, d);
    else {
      g = pe.from(m);
      const b = r.doc.resolve(u), y = b.node(), x = b.parentOffset === 0, k = y.isText || y.isTextblock, S = y.content.size > 0;
      x && k && S && h && (u = Math.max(0, u - 1)), r.replaceWith(u, d, m);
    }
    n.updateSelection && uu(r, r.steps.length - 1, -1), n.applyInputRules && r.setMeta("applyInputRules", {
      from: u,
      text: g
    }), n.applyPasteRules && r.setMeta("applyPasteRules", {
      from: u,
      text: g
    });
  }
  return !0;
};
function du(t) {
  for (let e = 0; e < t.edgeCount; e += 1) {
    const { type: n } = t.edge(e);
    if (n.isTextblock && !n.hasRequiredAttrs()) return n;
  }
  return null;
}
const sm = (t = {}) => ({ tr: e, dispatch: n, editor: r }) => {
  const { pos: i, attrs: o, content: s, updateSelection: a = !0 } = t;
  let l;
  typeof i == "number" ? l = e.doc.resolve(i) : i ? l = i : l = e.selection.$from;
  const c = du(l.parent.contentMatchAt(l.index()));
  if (!c) return !1;
  const u = Object.keys(c.spec.attrs || {}), d = o ? Object.fromEntries(Object.entries(o).filter(([h]) => u.includes(h))) : {};
  let f;
  if (s) {
    const h = ii(s, r.schema);
    f = c.createAndFill(d, h);
  } else f = c.createAndFill(d);
  return f ? (n && (e.insert(l.pos, f), a && uu(e, e.steps.length - 1, -1)), !0) : !1;
}, am = () => ({ state: t, dispatch: e }) => vp(t, e), lm = () => ({ state: t, dispatch: e }) => bp(t, e), cm = () => ({ state: t, dispatch: e }) => qc(t, e), um = () => ({ state: t, dispatch: e }) => Gc(t, e), dm = () => ({ state: t, dispatch: e, tr: n }) => {
  try {
    const r = _o(t.doc, t.selection.$from.pos, -1);
    return r == null ? !1 : (n.join(r, 2), e && e(n), !0);
  } catch {
    return !1;
  }
}, fm = () => ({ state: t, dispatch: e, tr: n }) => {
  try {
    const r = _o(t.doc, t.selection.$from.pos, 1);
    return r == null ? !1 : (n.join(r, 2), e && e(n), !0);
  } catch {
    return !1;
  }
}, hm = () => ({ state: t, dispatch: e }) => gp(t, e), pm = () => ({ state: t, dispatch: e }) => yp(t, e);
function fu() {
  return typeof navigator < "u" ? /Mac/.test(navigator.platform) : !1;
}
function mm(t) {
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
      $o() || fu() ? s = !0 : i = !0;
    else throw new Error(`Unrecognized modifier name: ${l}`);
  }
  return r && (n = `Alt-${n}`), i && (n = `Ctrl-${n}`), s && (n = `Meta-${n}`), o && (n = `Shift-${n}`), n;
}
const gm = (t) => ({ editor: e, view: n, tr: r, dispatch: i }) => {
  const o = mm(t).split(/-(?!$)/), s = o.find((c) => ![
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
function ia(t, e, n = {}) {
  const { from: r, to: i, empty: o } = t.selection, s = e ? ln(e, t.schema) : null, a = [];
  t.doc.nodesBetween(r, i, (u, d) => {
    if (u.isText) return;
    const f = Math.max(r, d), h = Math.min(i, d + u.nodeSize);
    a.push({
      node: u,
      from: f,
      to: h
    });
  });
  const l = i - r, c = a.filter((u) => s ? s.name === u.node.type.name : !0).filter((u) => Io(u.node.attrs, n, { strict: !1 }));
  return o ? !!c.length : c.reduce((u, d) => u + d.to - d.from, 0) >= l;
}
const ym = (t, e = {}) => ({ state: n, dispatch: r }) => ia(n, ln(t, n.schema), e) ? xp(n, r) : !1, vm = () => ({ state: t, dispatch: e }) => Zc(t, e), bm = (t) => ({ state: e, dispatch: n }) => {
  const r = ln(t, e.schema);
  return $p(r)(e, n);
}, xm = () => ({ state: t, dispatch: e }) => Xc(t, e);
function hu(t, e) {
  return e.nodes[t] ? "node" : e.marks[t] ? "mark" : null;
}
function Za(t, e) {
  const n = typeof e == "string" ? [e] : e;
  return Object.keys(t).reduce((r, i) => (n.includes(i) || (r[i] = t[i]), r), {});
}
const wm = (t, e) => ({ tr: n, state: r, dispatch: i }) => {
  let o = null, s = null;
  const a = hu(typeof t == "string" ? t : t.name, r.schema);
  if (!a) return !1;
  a === "node" && (o = ln(t, r.schema)), a === "mark" && (s = dr(t, r.schema));
  let l = !1;
  return n.selection.ranges.forEach((c) => {
    r.doc.nodesBetween(c.$from.pos, c.$to.pos, (u, d) => {
      o && o === u.type && (l = !0, i && n.setNodeMarkup(d, void 0, Za(u.attrs, e))), s && u.marks.length && u.marks.forEach((f) => {
        s === f.type && (l = !0, i && n.addMark(d, d + u.nodeSize, s.create(Za(f.attrs, e))));
      });
    });
  }), l;
}, km = () => ({ tr: t, dispatch: e }) => (e && t.scrollIntoView(), !0), Sm = () => ({ tr: t, dispatch: e }) => {
  if (e) {
    const n = new Cd(t.doc);
    t.setSelection(n);
  }
  return !0;
}, Cm = () => ({ state: t, dispatch: e }) => Yc(t, e), Nm = () => ({ state: t, dispatch: e }) => Jc(t, e), Mm = () => ({ state: t, dispatch: e }) => Cp(t, e), Em = () => ({ state: t, dispatch: e }) => Ep(t, e), Tm = () => ({ state: t, dispatch: e }) => Mp(t, e);
function Am(t, e, n = {}, r = {}) {
  return ii(t, e, {
    slice: !1,
    parseOptions: n,
    errorOnInvalidContent: r.errorOnInvalidContent
  });
}
const Rm = (t, { errorOnInvalidContent: e, emitUpdate: n = !0, parseOptions: r = {} } = {}) => ({ editor: i, tr: o, dispatch: s, commands: a }) => {
  const { doc: l } = o;
  if (r.preserveWhitespace !== "full") {
    const c = Am(t, i.schema, r, { errorOnInvalidContent: e ?? i.options.enableContentCheck });
    if (s) {
      const u = cu(c) ? c.content : [c];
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
function Im(t, e) {
  const n = dr(e, t.schema), { from: r, to: i, empty: o } = t.selection, s = [];
  o ? (t.storedMarks && s.push(...t.storedMarks), s.push(...t.selection.$head.marks())) : t.doc.nodesBetween(r, i, (l) => {
    s.push(...l.marks);
  });
  const a = s.find((l) => l.type.name === n.name);
  return a ? { ...a.attrs } : {};
}
function $m(t, e) {
  const n = new hp(t);
  return e.forEach((r) => {
    r.steps.forEach((i) => {
      n.step(i);
    });
  }), n;
}
function Dm(t, e) {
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
function oa(t) {
  return (e) => Dm(e.$from, t);
}
function Ri(t, e, n) {
  return t.config[e] === void 0 && t.parent ? Ri(t.parent, e, n) : typeof t.config[e] == "function" ? t.config[e].bind({
    ...n,
    parent: t.parent ? Ri(t.parent, e, n) : null
  }) : t.config[e];
}
function Pm(t) {
  return typeof t == "function";
}
function ks(t, e = void 0, ...n) {
  return Pm(t) ? e ? t.bind(e)(...n) : t(...n) : t;
}
function pu(t) {
  return {
    baseExtensions: t.filter((e) => e.type === "extension"),
    nodeExtensions: t.filter((e) => e.type === "node"),
    markExtensions: t.filter((e) => e.type === "mark")
  };
}
function Lm(t, e, n) {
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
function zm(t) {
  return Object.fromEntries(Object.entries(t.nodes).filter(([, e]) => e.spec.toText).map(([e, n]) => [e, n.spec.toText]));
}
function Om(t, e = JSON.stringify) {
  const n = {};
  return t.filter((r) => {
    const i = e(r);
    return Object.prototype.hasOwnProperty.call(n, i) ? !1 : n[i] = !0;
  });
}
function Fm(t) {
  const e = Om(t);
  return e.length === 1 ? e : e.filter((n, r) => !e.filter((i, o) => o !== r).some((i) => n.oldRange.from >= i.oldRange.from && n.oldRange.to <= i.oldRange.to && n.newRange.from >= i.newRange.from && n.newRange.to <= i.newRange.to));
}
function Bm(t) {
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
  }), Fm(r);
}
function go(t, e, n) {
  return Object.fromEntries(Object.entries(n).filter(([r]) => {
    const i = t.find((o) => o.type === e && o.name === r);
    return i ? i.attribute.keepOnSplit : !1;
  }));
}
function Km(t, e, n = {}) {
  const { empty: r, ranges: i } = t.selection, o = e ? dr(e, t.schema) : null;
  if (r) return !!(t.storedMarks || t.selection.$from.marks()).filter((u) => o ? o.name === u.type.name : !0).find((u) => Io(u.attrs, n, { strict: !1 }));
  let s = 0;
  const a = [];
  if (i.forEach(({ $from: u, $to: d }) => {
    const f = u.pos, h = d.pos;
    t.doc.nodesBetween(f, h, (m, g) => {
      if (o && m.inlineContent && !m.type.allowsMarkType(o)) return !1;
      if (!m.isText && !m.marks.length) return;
      const b = Math.max(f, g), y = Math.min(h, g + m.nodeSize), x = y - b;
      s += x, a.push(...m.marks.map((k) => ({
        mark: k,
        from: b,
        to: y
      })));
    });
  }), s === 0) return !1;
  const l = a.filter((u) => o ? o.name === u.mark.type.name : !0).filter((u) => Io(u.mark.attrs, n, { strict: !1 })).reduce((u, d) => u + d.to - d.from, 0), c = a.filter((u) => o ? u.mark.type !== o && u.mark.type.excludes(o) : !0).reduce((u, d) => u + d.to - d.from, 0);
  return (l > 0 ? l + c : l) >= s;
}
function rs(t, e) {
  const { nodeExtensions: n } = pu(e), r = n.find((o) => o.name === t);
  if (!r) return !1;
  const i = ks(Ri(r, "group", {
    name: r.name,
    options: r.options,
    storage: r.storage
  }));
  return typeof i != "string" ? !1 : i.split(" ").includes("list");
}
function mu(t, { checkChildren: e = !0, ignoreWhitespace: n = !1 } = {}) {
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
      i !== !1 && (mu(o, {
        ignoreWhitespace: n,
        checkChildren: e
      }) || (i = !1));
    }), i;
  }
  return !1;
}
function Hm(t, e, n) {
  const { selection: r } = e;
  let i = null;
  if (su(r) && (i = r.$cursor), i) {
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
const _m = (t, e = {}) => ({ tr: n, state: r, dispatch: i }) => {
  const { selection: o } = n, { empty: s, ranges: a } = o, l = dr(t, r.schema);
  if (i)
    if (s) {
      const c = Im(r, l);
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
  return Hm(r, n, l);
}, jm = (t, e) => ({ tr: n }) => (n.setMeta(t, e), !0), Wm = (t, e = {}) => ({ state: n, dispatch: r, chain: i }) => {
  const o = ln(t, n.schema);
  let s;
  return n.selection.$anchor.sameParent(n.selection.$head) && (s = n.selection.$anchor.parent.attrs), o.isTextblock ? i().command(({ commands: a }) => Ga(o, {
    ...s,
    ...e
  })(n) ? !0 : a.clearNodes()).command(({ state: a }) => Ga(o, {
    ...s,
    ...e
  })(a, r)).run() : (console.warn('[tiptap warn]: Currently "setNode()" only supports text block nodes.'), !1);
}, qm = (t) => ({ tr: e, dispatch: n }) => {
  if (n) {
    const { doc: r } = e, i = yr(t, 0, r.content.size), o = fn.create(r, i);
    e.setSelection(o);
  }
  return !0;
}, Vm = (t, e) => ({ tr: n, state: r, dispatch: i }) => {
  const { selection: o } = r;
  let s, a;
  return typeof e == "number" ? (s = e, a = e) : e && "from" in e && "to" in e ? (s = e.from, a = e.to) : (s = o.from, a = o.to), i && n.doc.nodesBetween(s, a, (l, c) => {
    l.isText || n.setNodeMarkup(c, void 0, {
      ...l.attrs,
      dir: t
    });
  }), !0;
}, Ym = (t) => ({ tr: e, dispatch: n }) => {
  if (n) {
    const { doc: r } = e, { from: i, to: o } = typeof t == "number" ? {
      from: t,
      to: t
    } : t, s = rn.atStart(r).from, a = rn.atEnd(r).to, l = yr(i, s, a), c = yr(o, s, a), u = rn.create(r, l, c);
    e.setSelection(u);
  }
  return !0;
}, Um = (t) => ({ state: e, dispatch: n }) => {
  const r = ln(t, e.schema);
  return Lp(r)(e, n);
};
function el(t, e) {
  const n = t.storedMarks || t.selection.$to.parentOffset && t.selection.$from.marks();
  if (n) {
    const r = n.filter((i) => e == null ? void 0 : e.includes(i.type.name));
    t.tr.ensureMarks(r);
  }
}
const Gm = ({ keepMarks: t = !0 } = {}) => ({ tr: e, state: n, dispatch: r, editor: i }) => {
  const { selection: o, doc: s } = e, { $from: a, $to: l } = o, c = i.extensionManager.attributes, u = go(c, a.node().type.name, a.node().attrs);
  if (o instanceof fn && o.node.isBlock)
    return !a.parentOffset || !Xn(s, a.pos) ? !1 : (r && (t && el(n, i.extensionManager.splittableMarks), e.split(a.pos).scrollIntoView()), !0);
  if (!a.parent.isBlock) return !1;
  const d = l.parentOffset === l.parent.content.size, f = a.depth === 0 ? void 0 : du(a.node(-1).contentMatchAt(a.indexAfter(-1)));
  let h = d && f ? [{
    type: f,
    attrs: u
  }] : void 0, m = Xn(e.doc, e.mapping.map(a.pos), 1, h);
  if (!h && !m && Xn(e.doc, e.mapping.map(a.pos), 1, f ? [{ type: f }] : void 0) && (m = !0, h = f ? [{
    type: f,
    attrs: u
  }] : void 0), r) {
    if (m && (o instanceof rn && e.deleteSelection(), e.split(e.mapping.map(a.pos), 1, h), f && !d && !a.parentOffset && a.parent.type !== f)) {
      const g = e.mapping.map(a.before()), b = e.doc.resolve(g);
      a.node(-1).canReplaceWith(b.index(), b.index() + 1, f) && e.setNodeMarkup(e.mapping.map(a.before()), f);
    }
    t && el(n, i.extensionManager.splittableMarks), e.scrollIntoView();
  }
  return m;
}, Jm = (t, e = {}) => ({ tr: n, state: r, dispatch: i, editor: o }) => {
  const s = ln(t, r.schema), { $from: a, $to: l } = r.selection, c = r.selection.node;
  if (c && c.isBlock || a.depth < 2 || !a.sameParent(l)) return !1;
  const u = a.node(-1);
  if (u.type !== s) return !1;
  const d = o.extensionManager.attributes;
  if (a.parent.content.size === 0 && a.node(-1).childCount === a.indexAfter(-1)) {
    if (a.depth === 2 || a.node(-3).type !== s || a.index(-2) !== a.node(-2).childCount - 1) return !1;
    if (i) {
      var f;
      let y = pe.empty;
      const x = a.index(-1) ? 1 : a.index(-2) ? 2 : 3;
      for (let E = a.depth - x; E >= a.depth - 3; E -= 1) y = pe.from(a.node(E).copy(y));
      const k = a.indexAfter(-1) < a.node(-2).childCount ? 1 : a.indexAfter(-2) < a.node(-3).childCount ? 2 : 3, S = {
        ...go(d, a.node().type.name, a.node().attrs),
        ...e
      }, C = ((f = s.contentMatch.defaultType) === null || f === void 0 ? void 0 : f.createAndFill(S)) || void 0;
      y = y.append(pe.from(s.createAndFill(null, C) || void 0));
      const M = a.before(a.depth - (x - 1));
      n.replace(M, a.after(-k), new $e(y, 4 - x, 0));
      let D = -1;
      n.doc.nodesBetween(M, n.doc.content.size, (E, w) => {
        if (D > -1) return !1;
        E.isTextblock && E.content.size === 0 && (D = w + 1);
      }), D > -1 && n.setSelection(rn.near(n.doc.resolve(D))), n.scrollIntoView();
    }
    return !0;
  }
  const h = l.pos === a.end() ? u.contentMatchAt(0).defaultType : null, m = {
    ...go(d, u.type.name, u.attrs),
    ...e
  }, g = {
    ...go(d, a.node().type.name, a.node().attrs),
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
  if (!Xn(n.doc, a.pos, 2)) return !1;
  if (i) {
    const { selection: y, storedMarks: x } = r, { splittableMarks: k } = o.extensionManager, S = x || y.$to.parentOffset && y.$from.marks();
    if (n.split(a.pos, 2, b).scrollIntoView(), !S || !i) return !0;
    const C = S.filter((M) => k.includes(M.type.name));
    n.ensureMarks(C);
  }
  return !0;
};
function tl(t) {
  return !t || t === "1" ? null : t;
}
function gu(t, e) {
  return tl(t) === tl(e);
}
const is = (t, e) => {
  const n = oa((o) => o.type === e)(t.selection);
  if (!n) return !0;
  const r = t.doc.resolve(Math.max(0, n.pos - 1)).before(n.depth);
  if (r === void 0) return !0;
  const i = t.doc.nodeAt(r);
  return !(n.node.type === (i == null ? void 0 : i.type) && Rr(t.doc, n.pos)) || !gu(n.node.attrs.type, i == null ? void 0 : i.attrs.type) || t.join(n.pos), !0;
}, ss = (t, e) => {
  const n = oa((o) => o.type === e)(t.selection);
  if (!n) return !0;
  const r = t.doc.resolve(n.start).after(n.depth);
  if (r === void 0) return !0;
  const i = t.doc.nodeAt(r);
  return !(n.node.type === (i == null ? void 0 : i.type) && Rr(t.doc, r)) || !gu(n.node.attrs.type, i == null ? void 0 : i.attrs.type) || t.join(r), !0;
};
function Xm(t) {
  const e = t.doc, n = e.firstChild;
  if (!n) return null;
  const r = e.resolve(1), i = e.resolve(n.nodeSize - 1);
  return rn.between(r, i);
}
const Qm = (t, e, n, r = {}) => ({ editor: i, tr: o, state: s, dispatch: a, chain: l, commands: c, can: u }) => {
  const { extensions: d, splittableMarks: f } = i.extensionManager, h = ln(t, s.schema), m = ln(e, s.schema), { selection: g, storedMarks: b } = s, { $from: y, $to: x } = g, k = y.blockRange(x), S = b || g.$to.parentOffset && g.$from.marks();
  if (!k) return !1;
  const C = oa((q) => rs(q.type.name, d))(g), M = g.from === 0 && g.to === s.doc.content.size, D = s.doc.content.content, E = D.length === 1 ? D[0] : null, w = M && E && rs(E.type.name, d) ? {
    node: E,
    pos: 0
  } : null, T = C ?? w, R = !!C && k.depth >= 1 && k.depth - C.depth <= 1, P = !!w;
  if ((R || P) && T) {
    if (T.node.type === h)
      return M && P ? l().command(({ tr: q, dispatch: V }) => {
        const W = Xm(q);
        return W ? (q.setSelection(W), V && V(q), !0) : !1;
      }).liftListItem(m).run() : c.liftListItem(m);
    if (rs(T.node.type.name, d) && h.validContent(T.node.content)) return l().command(() => (o.setNodeMarkup(T.pos, h), !0)).command(() => is(o, h)).command(() => ss(o, h)).run();
  }
  return !n || !S || !a ? l().command(() => u().wrapInList(h, r) ? !0 : c.clearNodes()).wrapInList(h, r).command(() => is(o, h)).command(() => ss(o, h)).run() : l().command(() => {
    const q = u().wrapInList(h, r), V = S.filter((W) => f.includes(W.type.name));
    return o.ensureMarks(V), q ? !0 : c.clearNodes();
  }).wrapInList(h, r).command(() => is(o, h)).command(() => ss(o, h)).run();
}, Zm = (t, e = {}, n = {}) => ({ state: r, commands: i }) => {
  const { extendEmptyMarkRange: o = !1 } = n, s = dr(t, r.schema);
  return Km(r, s, e) ? i.unsetMark(s, { extendEmptyMarkRange: o }) : i.setMark(s, e);
}, eg = (t, e, n = {}) => ({ state: r, commands: i }) => {
  const o = ln(t, r.schema), s = ln(e, r.schema), a = ia(r, o, n);
  let l;
  return r.selection.$anchor.sameParent(r.selection.$head) && (l = r.selection.$anchor.parent.attrs), a ? i.setNode(s, l) : i.setNode(o, {
    ...l,
    ...n
  });
}, tg = (t, e = {}) => ({ state: n, commands: r }) => {
  const i = ln(t, n.schema);
  return ia(n, i, e) ? r.lift(i) : r.wrapIn(i, e);
}, ng = () => ({ state: t, dispatch: e }) => {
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
}, rg = (t = {}) => ({ tr: e, dispatch: n, editor: r }) => {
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
}, ig = (t, e = {}) => ({ tr: n, state: r, dispatch: i }) => {
  const { extendEmptyMarkRange: o = !1 } = e, { selection: s } = n, a = dr(t, r.schema), { $from: l, empty: c, ranges: u } = s;
  if (!i) return !0;
  if (c && o) {
    var d;
    let { from: f, to: h } = s;
    const m = ou(l, a, (d = l.marks().find((g) => g.type === a)) === null || d === void 0 ? void 0 : d.attrs);
    m && (f = m.from, h = m.to), n.removeMark(f, h, a);
  } else u.forEach((f) => {
    n.removeMark(f.$from.pos, f.$to.pos, a);
  });
  return n.removeStoredMark(a), !0;
}, og = (t) => ({ tr: e, state: n, dispatch: r }) => {
  const { selection: i } = n;
  let o, s;
  return typeof t == "number" ? (o = t, s = t) : t && "from" in t && "to" in t ? (o = t.from, s = t.to) : (o = i.from, s = i.to), r && e.doc.nodesBetween(o, s, (a, l) => {
    if (a.isText) return;
    const c = { ...a.attrs };
    delete c.dir, e.setNodeMarkup(l, void 0, c);
  }), !0;
}, sg = (t, e = {}) => ({ tr: n, state: r, dispatch: i }) => {
  let o = null, s = null;
  const a = hu(typeof t == "string" ? t : t.name, r.schema);
  if (!a) return !1;
  a === "node" && (o = ln(t, r.schema)), a === "mark" && (s = dr(t, r.schema));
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
          const k = Math.max(y, u), S = Math.min(y + b.nodeSize, d);
          n.addMark(k, S, s.create({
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
}, ag = new In("__tiptap_decorations__"), lg = (t) => ({ tr: e, dispatch: n }) => (n && e.setMeta(ag, {
  type: "force",
  name: t
}), !0), cg = (t, e = {}) => ({ state: n, dispatch: r }) => {
  const i = ln(t, n.schema);
  return Tp(i, e)(n, r);
}, ug = (t, e = {}) => ({ state: n, dispatch: r }) => {
  const i = ln(t, n.schema);
  return Ap(i, e)(n, r);
};
var dg = /* @__PURE__ */ kh({
  blur: () => Op,
  clearContent: () => Fp,
  clearNodes: () => Bp,
  command: () => Kp,
  createParagraphNear: () => Hp,
  cut: () => _p,
  deleteCurrentNode: () => jp,
  deleteNode: () => Wp,
  deleteRange: () => qp,
  deleteSelection: () => Up,
  enter: () => Gp,
  exitCode: () => Jp,
  extendMarkRange: () => Qp,
  first: () => Zp,
  focus: () => nm,
  forEach: () => rm,
  insertContent: () => im,
  insertContentAt: () => om,
  insertDefaultBlock: () => sm,
  joinBackward: () => cm,
  joinDown: () => lm,
  joinForward: () => um,
  joinItemBackward: () => dm,
  joinItemForward: () => fm,
  joinTextblockBackward: () => hm,
  joinTextblockForward: () => pm,
  joinUp: () => am,
  keyboardShortcut: () => gm,
  lift: () => ym,
  liftEmptyBlock: () => vm,
  liftListItem: () => bm,
  newlineInCode: () => xm,
  resetAttributes: () => wm,
  scrollIntoView: () => km,
  selectAll: () => Sm,
  selectNodeBackward: () => Cm,
  selectNodeForward: () => Nm,
  selectParentNode: () => Mm,
  selectTextblockEnd: () => Em,
  selectTextblockStart: () => Tm,
  setContent: () => Rm,
  setMark: () => _m,
  setMeta: () => jm,
  setNode: () => Wm,
  setNodeSelection: () => qm,
  setTextDirection: () => Vm,
  setTextSelection: () => Ym,
  sinkListItem: () => Um,
  splitBlock: () => Gm,
  splitListItem: () => Jm,
  toggleList: () => Qm,
  toggleMark: () => Zm,
  toggleNode: () => eg,
  toggleWrap: () => tg,
  undoInputRule: () => ng,
  unsetAllMarks: () => rg,
  unsetMark: () => ig,
  unsetTextDirection: () => og,
  updateAttributes: () => sg,
  updateDecorations: () => lg,
  wrapIn: () => cg,
  wrapInList: () => ug
});
typeof process < "u" && process.env.NODE_ENV;
function fg(t) {
  return Object.prototype.toString.call(t).slice(8, -1);
}
function ao(t) {
  return fg(t) !== "Object" ? !1 : t.constructor === Object && Object.getPrototypeOf(t) === Object.prototype;
}
function yu(t, e) {
  const n = { ...t };
  return ao(t) && ao(e) && Object.keys(e).forEach((r) => {
    ao(e[r]) && ao(t[r]) ? n[r] = yu(t[r], e[r]) : n[r] = e[r];
  }), n;
}
var vu = class {
  constructor(t = {}) {
    this.type = "extendable", this.parent = null, this.child = null, this.name = "", this.config = { name: this.name }, this.config = {
      ...this.config,
      ...t
    }, this.name = this.config.name;
  }
  get options() {
    return { ...ks(Ri(this, "addOptions", { name: this.name })) };
  }
  get storage() {
    return { ...ks(Ri(this, "addStorage", {
      name: this.name,
      options: this.options
    })) };
  }
  configure(t = {}) {
    const e = this.extend({
      ...this.config,
      addOptions: () => yu(this.options, t)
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
}, hg = class bu extends vu {
  constructor(...e) {
    super(...e), this.type = "mark";
  }
  /**
  * Create a new Mark instance
  * @param config - Mark configuration object or a function that returns a configuration object
  */
  static create(e = {}) {
    const n = typeof e == "function" ? e() : e;
    return new bu(n);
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
}, wn = class xu extends vu {
  constructor(...e) {
    super(...e), this.type = "extension";
  }
  /**
  * Create a new Extension instance
  * @param config - Extension configuration object or a function that returns a configuration object
  */
  static create(e = {}) {
    const n = typeof e == "function" ? e() : e;
    return new xu(n);
  }
  configure(e) {
    return super.configure(e);
  }
  extend(e) {
    const n = typeof e == "function" ? e() : e;
    return super.extend(n);
  }
};
wn.create({
  name: "clipboardTextSerializer",
  addOptions() {
    return { blockSeparator: void 0 };
  },
  addProseMirrorPlugins() {
    return [new _n({
      key: new In("clipboardTextSerializer"),
      props: { clipboardTextSerializer: () => {
        const { editor: t } = this, { state: e, schema: n } = t, { doc: r, selection: i } = e, o = zm(n), { blockSeparator: s } = this.options, a = {
          ...s !== void 0 ? { blockSeparator: s } : {},
          textSerializers: o
        };
        return [...i.ranges].sort((l, c) => l.$from.pos - c.$from.pos).map(({ $from: l, $to: c }) => Lm(r, {
          from: l.pos,
          to: c.pos
        }, a)).join(s ?? `

`);
      } }
    })];
  }
});
wn.create({
  name: "commands",
  addCommands() {
    return { ...dg };
  }
});
wn.create({
  name: "delete",
  onUpdate({ transaction: t, appendedTransactions: e }) {
    var n, r;
    const i = () => {
      var o, s, a;
      if ((o = (s = this.editor.options.coreExtensionOptions) === null || s === void 0 || (s = s.delete) === null || s === void 0 || (a = s.filterTransaction) === null || a === void 0 ? void 0 : a.call(s, t)) !== null && o !== void 0 ? o : t.getMeta("y-sync$")) return;
      const l = $m(t.before, [t, ...e]);
      Bm(l).forEach((u) => {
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
          const m = c.slice(d).map(u.from, -1), g = c.slice(d).map(u.to), b = c.invert().map(m, -1), y = c.invert().map(g), x = m > 0 ? (f = l.doc.nodeAt(m - 1)) === null || f === void 0 ? void 0 : f.marks.some((S) => S.eq(u.mark)) : !1, k = (h = l.doc.nodeAt(g)) === null || h === void 0 ? void 0 : h.marks.some((S) => S.eq(u.mark));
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
            partial: !!(k || x),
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
wn.create({
  name: "drop",
  addProseMirrorPlugins() {
    return [new _n({
      key: new In("tiptapDrop"),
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
wn.create({
  name: "editable",
  addProseMirrorPlugins() {
    return [new _n({
      key: new In("editable"),
      props: { editable: () => this.editor.options.editable }
    })];
  }
});
const pg = new In("focusEvents");
wn.create({
  name: "focusEvents",
  addProseMirrorPlugins() {
    const { editor: t } = this;
    return [new _n({
      key: pg,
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
wn.create({
  name: "keymap",
  addKeyboardShortcuts() {
    const t = () => this.editor.commands.first(({ commands: s }) => [
      () => s.undoInputRule(),
      () => s.command(({ tr: a }) => {
        const { selection: l, doc: c } = a, { empty: u, $anchor: d } = l, { pos: f, parent: h } = d, m = d.parent.isTextblock && f > 0 ? a.doc.resolve(f - 1) : d, g = m.parent.type.spec.isolating, b = d.pos - d.parentOffset, y = g && m.parent.childCount === 1 ? b === d.pos : Yr.atStart(c).from === f;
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
    return $o() || fu() ? o : i;
  },
  addProseMirrorPlugins() {
    return [new _n({
      key: new In("clearDocument"),
      appendTransaction: (t, e, n) => {
        if (t.some((h) => h.getMeta("composition"))) return;
        const r = t.some((h) => h.docChanged) && !e.doc.eq(n.doc), i = t.some((h) => h.getMeta("preventClearDocument"));
        if (!r || i) return;
        const { empty: o, from: s, to: a } = e.selection, l = Yr.atStart(e.doc).from, c = Yr.atEnd(e.doc).to;
        if (o || !(s === l && a === c) || !mu(n.doc)) return;
        const u = n.tr, d = nu({
          state: n,
          transaction: u
        }), { commands: f } = new zp({
          editor: this.editor,
          state: d
        });
        if (f.clearNodes(), !!u.steps.length)
          return u;
      }
    })];
  }
});
wn.create({
  name: "paste",
  addProseMirrorPlugins() {
    return [new _n({
      key: new In("tiptapPaste"),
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
wn.create({
  name: "tabindex",
  addOptions() {
    return { value: void 0 };
  },
  addProseMirrorPlugins() {
    return [new _n({
      key: new In("tabindex"),
      props: { attributes: () => {
        var t;
        return !this.editor.isEditable && this.options.value === void 0 ? {} : { tabindex: (t = this.options.value) !== null && t !== void 0 ? t : "0" };
      } }
    })];
  }
});
wn.create({
  name: "textDirection",
  addOptions() {
    return { direction: void 0 };
  },
  addGlobalAttributes() {
    if (!this.options.direction) return [];
    const { nodeExtensions: t } = pu(this.extensions);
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
    return [new _n({
      key: new In("textDirection"),
      props: { attributes: () => {
        const t = this.options.direction;
        return t ? { dir: t } : {};
      } }
    })];
  }
});
const mg = /* @__PURE__ */ new Set(["b", "strong", "i", "em", "u", "s", "strike", "br", "div", "p", "span", "a"]), gg = /* @__PURE__ */ new Set([
  "font-family",
  "font-size",
  "font-weight",
  "font-style",
  "text-decoration",
  "text-align",
  "color"
]), yg = /^(https?:\/\/|mailto:)/i;
function vg(t) {
  if (!t) return "";
  const e = [];
  for (const n of t.split(";")) {
    const r = n.indexOf(":");
    if (r < 0) continue;
    const i = n.slice(0, r).trim().toLowerCase(), o = n.slice(r + 1).trim();
    gg.has(i) && o && e.push(`${i}: ${o}`);
  }
  return e.join("; ");
}
function Ss(t) {
  if (t.nodeType === Node.TEXT_NODE) return t;
  if (t.nodeType !== Node.ELEMENT_NODE) return document.createTextNode("");
  const e = t, n = e.tagName.toLowerCase(), r = () => {
    const a = document.createDocumentFragment();
    for (const l of Array.from(e.childNodes)) a.appendChild(Ss(l));
    return a;
  };
  if (!mg.has(n)) return r();
  if (n === "a") {
    const a = e.getAttribute("href") || "";
    if (!yg.test(a)) return r();
  }
  const i = document.createElement(n), o = e.getAttribute("style"), s = vg(o || "");
  if (s && i.setAttribute("style", s), n === "span") {
    const a = e.getAttribute("data-text-style");
    a && i.setAttribute("data-text-style", a);
  }
  if (n === "a") {
    i.setAttribute("href", e.getAttribute("href"));
    const a = e.getAttribute("target"), l = e.getAttribute("rel");
    a && i.setAttribute("target", a), l && i.setAttribute("rel", l);
  }
  for (const a of Array.from(e.childNodes)) i.appendChild(Ss(a));
  return i;
}
function wu(t) {
  return t.replace(/&nbsp;/g, " ").replace(/\u00A0/g, " ");
}
function bg(t) {
  const e = wu(t);
  if (!e || !e.includes("<")) return e;
  const n = document.createElement("template");
  n.innerHTML = e;
  const r = document.createDocumentFragment();
  for (const s of Array.from(n.content.childNodes)) r.appendChild(Ss(s));
  const i = document.createElement("div");
  return i.appendChild(r), i.innerHTML.replace(/<strong(\s|>)/gi, "<b$1").replace(/<\/strong>/gi, "</b>").replace(/<em(\s|>)/gi, "<i$1").replace(/<\/em>/gi, "</i>").replace(/<p([^>]*)><\/p>/gi, "<p$1><br></p>");
}
function Sb(t) {
  const e = wu(t);
  if (!e || !e.includes("<")) return e;
  const n = document.createElement("template");
  return n.innerHTML = e, (n.content.textContent || "").replace(/\u00A0/g, " ").replace(/[ \t]+\n/g, `
`).replace(/\n{3,}/g, `

`).trim();
}
function Cb(t) {
  return t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
function xg(t) {
  return t.replace(/<span data-type="token"[^>]*>\{\{([^{}]+)\}\}<\/span>/g, "{{$1}}");
}
function nl(t) {
  return t.replace(/\{\{([^{}]+)\}\}/g, (e, n) => `<span data-type="token" data-field="${n}">{{${n}}}</span>`);
}
const wg = { text: "#52525b" }, kg = ({ node: t, selected: e, extension: n, editor: r, view: i, getPos: o }) => {
  var f;
  const s = t.attrs.field ?? "", a = n.options, l = ((f = a.resolve) == null ? void 0 : f.call(a, s)) ?? null, c = (l == null ? void 0 : l.color) ?? wg, u = (l == null ? void 0 : l.label) ?? `{{${s}}}`, d = l == null ? void 0 : l.nested;
  return /* @__PURE__ */ p(
    wd,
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
        var k, S;
        if (h.button !== 0 || !r.isEditable) return;
        h.preventDefault(), r.isFocused || r.commands.focus();
        const m = typeof o == "function" ? o() : null;
        if (m == null) return;
        const g = h.currentTarget.getBoundingClientRect();
        if (i.state.selection instanceof fn && i.state.selection.from === m) {
          const C = r.commands.activateTokenPart;
          if (C != null && C(m)) {
            (k = a.onTokenClick) == null || k.call(a, s, g, m);
            return;
          }
        }
        const y = i.state.doc.resolve(m), x = y.nodeAfter;
        x && fn.isSelectable(x) && i.dispatch(i.state.tr.setSelection(new fn(y))), (S = a.onTokenClick) == null || S.call(a, s, g, m);
      },
      children: d ? /* @__PURE__ */ p("span", { className: "rt-token-nested", children: u }) : u
    }
  );
}, Sg = Pd.extend({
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
    return xd(kg);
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
    return ["span", bd({ "data-type": "token" }, e), `{{${t.attrs.field ?? ""}}}`];
  },
  renderText({ node: t }) {
    return `{{${t.attrs.field ?? ""}}}`;
  }
});
function Ft(t) {
  var e;
  return !!t && ((e = t.type) == null ? void 0 : e.name) === "token";
}
function Ii(t) {
  var e;
  return Ft(t) ? String(((e = t.attrs) == null ? void 0 : e.field) ?? "") : "";
}
function Cg(t, e) {
  const n = t.resolve(e);
  if (!Ft(n.nodeAfter)) return null;
  const r = n.parent;
  let i = n.parentOffset, o = 0;
  for (; o < r.childCount && i !== 0; ) {
    const a = r.child(o);
    if (i < a.nodeSize) return null;
    i -= a.nodeSize, o++;
  }
  if (i !== 0) return null;
  const s = r.maybeChild(o);
  return Ft(s) ? { parent: r, index: o, node: s } : null;
}
function Er(t, e, n) {
  return Ft(t) && Ft(e) && n(Ii(t), Ii(e));
}
function Gn(t, e, n) {
  const r = Cg(t, e);
  if (!r) return null;
  const { parent: i, index: o } = r;
  let s = o, a = o;
  for (; s > 0; ) {
    const h = i.maybeChild(s - 1), m = i.maybeChild(s);
    if (!Er(h, m, n)) break;
    s--;
  }
  for (; a + 1 < i.childCount; ) {
    const h = i.maybeChild(a), m = i.maybeChild(a + 1);
    if (!Er(h, m, n)) break;
    a++;
  }
  let l = e;
  for (let h = o - 1; h >= s; h--) l -= i.child(h).nodeSize;
  let c = e + i.child(o).nodeSize;
  for (let h = o + 1; h <= a; h++) c += i.child(h).nodeSize;
  const u = [], d = [];
  let f = l;
  for (let h = s; h <= a; h++)
    u.push(f), d.push(Ii(i.child(h))), f += i.child(h).nodeSize;
  return { start: l, end: c, positions: u, keys: d };
}
function qr(t, e, n) {
  const r = t.resolve(e);
  return r.parentOffset <= 0 || r.parentOffset >= r.parent.content.size ? !1 : Er(r.nodeBefore, r.nodeAfter, n);
}
function Vr(t, e, n) {
  const r = t.resolve(e), i = r.nodeBefore, o = r.nodeAfter;
  return Er(i, o, n) ? Gn(t, e - i.nodeSize, n) : Ft(o) ? Gn(t, e, n) : Ft(i) ? Gn(t, e - i.nodeSize, n) : null;
}
function Cs(t, e, n) {
  const r = t.resolve(e), i = r.nodeAfter, o = r.nodeBefore;
  return !Ft(i) || !Er(o, i, n) ? null : Ii(o);
}
function Ng(t, e) {
  const n = /* @__PURE__ */ new Map();
  return t.descendants((r, i, o, s) => {
    if (r.type.name !== "token") return;
    const a = o == null ? void 0 : o.maybeChild(s - 1), l = o == null ? void 0 : o.maybeChild(s + 1);
    return n.set(i, {
      linkedPrev: Er(a, r, e),
      linkedNext: Er(r, l, e)
    }), !1;
  }), n;
}
function Mg(t, e, n, r) {
  if (e == null || !n || !r || n.left === 0 && n.right === 0 && r.left === 0 && r.right === 0) return t.start;
  const i = Math.min(n.left, r.left), o = Math.max(n.right, r.right);
  return e < (i + o) / 2 ? t.start : t.end;
}
function Eg(t, e, n, r, i) {
  var l, c, u, d;
  if (e.kind === "node") {
    const f = t.nodeAt(e.pos);
    if (!Ft(f)) return null;
    const h = Gn(t, e.pos, i);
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
      if (qr(t, f, i))
        h = ((l = Vr(t, f, i)) == null ? void 0 : l.start) ?? null;
      else {
        const m = t.resolve(f).nodeBefore;
        if (Ft(m)) {
          const g = Gn(t, f - m.nodeSize, i);
          g && g.positions.length > 1 && g.end === f && (h = g.start);
        }
      }
    else if (qr(t, f, i))
      h = ((c = Vr(t, f, i)) == null ? void 0 : c.end) ?? null;
    else {
      const m = t.resolve(f).nodeAfter;
      if (Ft(m)) {
        const g = Gn(t, f, i);
        g && g.positions.length > 1 && g.start === f && (h = g.end);
      }
    }
    return h == null ? null : { kind: "text", anchor: h, head: h };
  }
  let a = null;
  if (n === "ArrowLeft")
    if (qr(t, s, i))
      a = ((u = Vr(t, s, i)) == null ? void 0 : u.start) ?? null;
    else {
      const f = t.resolve(s).nodeBefore;
      if (Ft(f)) {
        const h = Gn(t, s - f.nodeSize, i);
        h && h.positions.length > 1 && h.end === s && (a = h.start);
      }
    }
  else if (qr(t, s, i))
    a = ((d = Vr(t, s, i)) == null ? void 0 : d.end) ?? null;
  else {
    const f = t.resolve(s).nodeAfter;
    if (Ft(f)) {
      const h = Gn(t, s, i);
      h && h.positions.length > 1 && h.start === s && (a = h.end);
    }
  }
  return a == null || a === s ? null : { kind: "text", anchor: o, head: a };
}
function rl(t, e, n) {
  if (e.kind === "node") {
    const a = t.nodeAt(e.pos);
    return Ft(a) && Cs(t, e.pos, n) != null ? e.pos : null;
  }
  if (e.empty) return null;
  const { from: r, to: i } = e;
  if (r >= i) return null;
  const o = t.nodeAt(r);
  if (!Ft(o)) return null;
  if (r + o.nodeSize === i)
    return Cs(t, r, n) != null ? r : null;
  const s = Gn(t, r, n);
  return s && s.start === r && s.end === i && s.positions.length > 1 ? s.positions[s.positions.length - 1] : null;
}
function Tg(t, e, n = !0) {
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
const nr = new In("tokenCompounds"), as = { activePos: null, savedSelection: null, savedDoc: null };
function il() {
  return typeof performance < "u" && typeof performance.now == "function" ? performance.now() : Date.now();
}
function Ns(t) {
  var n, r;
  const e = t;
  return !e || e.nodeType !== 1 ? null : (n = e.classList) != null && n.contains("rt-token") ? e : ((r = e.querySelector) == null ? void 0 : r.call(e, ".rt-token")) ?? null;
}
function lo(t) {
  return t instanceof fn && Ft(t.node) ? { kind: "node", pos: t.from } : t instanceof rn ? {
    kind: "text",
    anchor: t.anchor,
    head: t.head,
    from: t.from,
    to: t.to,
    empty: t.empty
  } : null;
}
function ol(t, e, n) {
  const r = t.nodeAt(e);
  if (!Ft(r)) return null;
  const i = Cs(t, e, n);
  return i == null ? null : { key: Ii(r), parentKey: i };
}
function Ag(t, e) {
  const n = Ng(t.state.doc, e);
  for (const [r, i] of n) {
    const o = Ns(t.nodeDOM(r));
    o && (i.linkedPrev ? o.dataset.linkedPrev = "true" : delete o.dataset.linkedPrev, i.linkedNext ? o.dataset.linkedNext = "true" : delete o.dataset.linkedNext);
  }
}
const Rg = wn.create({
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
      const a = Ns(t.view.nodeDOM(i));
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
          const u = lo(o.selection);
          l = u ? rl(o.doc, u, n) : null;
        }
        if (l == null) return !1;
        const c = ol(o.doc, l, n);
        return c ? (a && (s.setMeta(nr, {
          type: "activate",
          pos: l,
          selection: o.selection,
          doc: o.doc
        }), a(s), r(l, c.key, c.parentKey)), !0) : !1;
      },
      cancelTokenActivation: () => ({ state: i, tr: o, dispatch: s }) => {
        var l;
        const a = nr.getState(i);
        if (!(a != null && a.activePos)) return !1;
        if (s) {
          if (a.savedDoc === i.doc && a.savedSelection)
            o.setSelection(a.savedSelection);
          else {
            const c = i.doc.nodeAt(a.activePos);
            Ft(c) && fn.isSelectable(c) && o.setSelection(fn.create(i.doc, a.activePos));
          }
          o.setMeta(nr, { type: "cancel" }), s(o), t.view.focus(), (l = e.onCancel) == null || l.call(e);
        }
        return !0;
      },
      replaceTokenPart: (i, o) => ({ state: s, tr: a, dispatch: l }) => {
        var f, h;
        const c = ((f = nr.getState(s)) == null ? void 0 : f.activePos) ?? null;
        let u = o ?? c;
        if (u == null && s.selection instanceof fn && Ft(s.selection.node) && (u = s.selection.from), u == null) return !1;
        const d = s.doc.nodeAt(u);
        if (!Ft(d)) return !1;
        if (String(((h = d.attrs) == null ? void 0 : h.field) ?? "") !== i) {
          a.setNodeMarkup(u, void 0, { ...d.attrs, field: i });
          const m = a.doc.resolve(u);
          Ft(m.nodeAfter) && fn.isSelectable(m.nodeAfter) && a.setSelection(fn.create(a.doc, u));
        }
        return a.setMeta(nr, { type: "clear" }), l && l(a), !0;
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
      !n || typeof u.clientX != "number" || !(d instanceof Node) || !n.dom.contains(d) || (r = { x: u.clientX, at: il() });
    }, o = () => r && il() - r.at < 1200 ? r.x : null, s = (c) => {
      const u = c;
      return !u || typeof u.getBoundingClientRect != "function" ? null : u.getBoundingClientRect();
    }, a = (c, u, d) => {
      const f = s(c.nodeDOM(u.positions[0])), h = s(c.nodeDOM(u.positions[u.positions.length - 1]));
      return Mg(u, d, f, h);
    }, l = (c, u) => {
      var h;
      const d = ol(c.state.doc, u, e);
      if (!d) return !1;
      c.dispatch(
        c.state.tr.setMeta(nr, {
          type: "activate",
          pos: u,
          selection: c.state.selection,
          doc: c.state.doc
        })
      );
      const f = Ns(c.nodeDOM(u));
      return (h = t.onActivate) == null || h.call(t, {
        pos: u,
        key: d.key,
        parentKey: d.parentKey,
        anchor: f,
        rect: (f == null ? void 0 : f.getBoundingClientRect()) ?? null
      }), !0;
    };
    return [
      new _n({
        key: nr,
        state: {
          init: () => as,
          apply(c, u) {
            const d = c.getMeta(nr);
            if ((d == null ? void 0 : d.type) === "activate")
              return { activePos: d.pos, savedSelection: d.selection, savedDoc: d.doc };
            if ((d == null ? void 0 : d.type) === "cancel" || (d == null ? void 0 : d.type) === "clear") return as;
            if (u.activePos != null && c.docChanged) {
              const f = c.mapping.mapResult(u.activePos, 1);
              return f.deleted ? as : { ...u, activePos: f.pos, savedDoc: null, savedSelection: null };
            }
            return u;
          }
        },
        props: {
          decorations(c) {
            const u = typeof t.spaceMarkers == "function" ? t.spaceMarkers() === !0 : t.spaceMarkers === !0;
            if (!u) return null;
            const d = lo(c.selection), f = Tg(c.doc, d, u);
            return f.length === 0 ? null : gi.create(
              c.doc,
              f.map((h) => Rl.inline(h.from, h.to, { class: "rt-token-space-marker" }))
            );
          },
          handleKeyDown(c, u) {
            if (!c.editable || u.defaultPrevented || sn(u) || u.metaKey || u.ctrlKey || u.altKey || c.composing) return !1;
            if (u.key === "ArrowLeft" || u.key === "ArrowRight") {
              const d = lo(c.state.selection);
              if (!d) return !1;
              const f = Eg(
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
                if (!Ft(m) || !fn.isSelectable(m)) return !1;
                h.setSelection(fn.create(c.state.doc, f.pos));
              } else
                h.setSelection(rn.create(c.state.doc, f.anchor, f.head));
              return c.dispatch(h), !0;
            }
            if (u.key === "Enter" && !u.shiftKey) {
              const d = lo(c.state.selection);
              if (!d) return !1;
              const f = rl(c.state.doc, d, e);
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
              if (!h || !qr(c.state.doc, h.pos, e)) return !1;
              const m = Vr(c.state.doc, h.pos, e);
              if (!m) return !1;
              d.preventDefault(), d.stopPropagation();
              const g = a(c, m, d.clientX);
              return c.focus(), c.dispatch(
                c.state.tr.setSelection(rn.create(c.state.doc, g, g))
              ), !0;
            }
          }
        },
        appendTransaction(c, u, d) {
          if (!n || n.composing || !n.editable || !c.some((g) => g.selectionSet || g.docChanged)) return null;
          const f = d.selection;
          if (!(f instanceof rn) || !f.empty || !qr(d.doc, f.from, e)) return null;
          const h = Vr(d.doc, f.from, e);
          if (!h) return null;
          const m = a(n, h, o());
          return m === f.from ? null : d.tr.setSelection(rn.create(d.doc, m, m));
        },
        view(c) {
          n = c;
          let u = !1, d = null;
          const f = () => {
            u || c.isDestroyed || Ag(c, e);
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
}), Ig = 240, $g = 280, Dg = ({ props: t, onApi: e }) => {
  const n = Bo();
  Hi(typeof document < "u" ? document : null);
  const r = N(e);
  r.current = e, de(() => {
    r.current(n);
  }, [n]);
  const i = N(null);
  de(() => {
    var s;
    n.pointerDriven || Qn((s = i.current) == null ? void 0 : s.querySelector(".ui-item-highlighted"));
  }, [n.highlightedIndex, n.pointerDriven]), de(() => {
    t.items.length > 0 && n.highlightedIndex === -1 && n.setHighlighted(0, "keyboard");
  }, [t.items.length, n.highlightedIndex, n]);
  const o = _i();
  return /* @__PURE__ */ p(ji.Provider, { value: n, children: /* @__PURE__ */ p(
    "div",
    {
      role: "listbox",
      "data-token-popup": !0,
      className: "ui-menu rounded-lg shadow-xl p-1 flex flex-col min-w-[220px] overflow-y-auto",
      style: { width: $g, maxHeight: Ig },
      onMouseDown: (s) => s.preventDefault(),
      children: /* @__PURE__ */ p("div", { ref: i, children: t.items.map((s) => /* @__PURE__ */ p(
        Pg,
        {
          item: s,
          d: o,
          command: () => t.command({ field: s.key })
        },
        s.key
      )) })
    }
  ) });
}, Pg = ({ item: t, d: e, command: n }) => {
  const { highlighted: r, pointerMove: i } = oc({
    label: () => t.label,
    activate: n
  }), o = kt(), s = { padding: `${re(8, 12, o)}px ${re(12, 16, o)}px`, fontSize: re(12, 14, o) };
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
}, sl = () => {
  let t = null;
  const e = (r) => {
    t && (t.props = r, t.holder.style.display = r.items.length > 0 ? "" : "none", t.root.render(
      /* @__PURE__ */ p(Dg, { props: r, onApi: (i) => {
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
      const o = Ld(i);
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
        if (a === "Enter" && sn(r)) return !1;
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
}, Lg = hg.create({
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
}), yo = new In("retainedSelectionHighlight"), zg = wn.create({
  name: "retainedSelectionHighlight",
  addProseMirrorPlugins() {
    return [
      new _n({
        key: yo,
        state: {
          init: () => ({ held: !1, decorations: gi.empty }),
          apply(t, e) {
            const n = t.getMeta(yo), r = n ? n.held : e.held;
            if (!r) return { held: !1, decorations: gi.empty };
            const { from: i, to: o, empty: s } = t.selection;
            return {
              held: r,
              decorations: s ? gi.empty : gi.create(t.doc, [Rl.inline(i, o, { class: "rt-retained-selection" })])
            };
          }
        },
        props: {
          decorations(t) {
            var e;
            return (e = yo.getState(t)) == null ? void 0 : e.decorations;
          }
        }
      })
    ];
  }
}), Nb = {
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
function ku(t, e) {
  const n = t.state.doc.resolve(e).nodeBefore;
  return n && n.type.name === "token" ? n.attrs.field ?? "" : null;
}
function Og(t) {
  const e = t.state.selection.$from, n = e.nodeBefore;
  if (!(n != null && n.isText)) return null;
  const r = n.text || "", i = r.lastIndexOf(".");
  if (i < 0) return null;
  const o = e.pos - r.length + i, s = ku(t, o);
  return s == null ? null : { chipKey: s, dotPos: o };
}
const Fg = Mt.forwardRef(({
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
  const x = en(), k = (x == null ? void 0 : x.mode) ?? "dark", S = (x == null ? void 0 : x.accent) ?? "zinc", C = N(l);
  C.current = l;
  const M = N(c);
  M.current = c;
  const D = N(u);
  D.current = u;
  const E = N(d);
  E.current = d;
  const w = N(f);
  w.current = f;
  const T = N(h);
  T.current = h;
  const R = N(m);
  R.current = m;
  const P = N(g);
  P.current = g;
  const q = N(b);
  q.current = b;
  const V = N(null), W = N(null), G = N(e);
  G.current = e;
  const J = N(r);
  J.current = r;
  const U = N(a);
  U.current = a;
  const se = N(null), fe = (ke) => {
    var xe;
    const Se = ke.getAttributes("textStyle"), Te = ke.getAttributes("reportTextStyle"), { from: F, to: Y, empty: j } = ke.state.selection;
    let he = !1, be = !1, Fe = !1;
    if (!j) {
      const ce = /* @__PURE__ */ new Set(), Re = /* @__PURE__ */ new Set(), H = /* @__PURE__ */ new Set();
      ke.state.doc.nodesBetween(F, Y, (ie) => {
        if (!ie.isText) return;
        const ye = ie.marks.find((te) => te.type.name === "textStyle");
        ce.add((ye == null ? void 0 : ye.attrs.fontFamily) || ""), Re.add((ye == null ? void 0 : ye.attrs.fontSize) || "");
        const Q = ie.marks.find((te) => te.type.name === "reportTextStyle");
        H.add((Q == null ? void 0 : Q.attrs.styleId) || "");
      }), he = ce.size > 1, be = Re.size > 1, Fe = H.size > 1;
    }
    const Ce = {
      bold: ke.isActive("bold"),
      italic: ke.isActive("italic"),
      underline: ke.isActive("underline"),
      strike: ke.isActive("strike"),
      link: ke.isActive("link"),
      color: Se.color || "",
      fontFamily: Se.fontFamily || "",
      fontSize: Se.fontSize || "",
      textStyle: Te.styleId || "",
      hasSelection: !j,
      fontFamilyMixed: he,
      fontSizeMixed: be,
      textStyleMixed: Fe
    }, O = se.current;
    O && O.bold === Ce.bold && O.italic === Ce.italic && O.underline === Ce.underline && O.strike === Ce.strike && O.link === Ce.link && O.color === Ce.color && O.fontFamily === Ce.fontFamily && O.fontSize === Ce.fontSize && O.textStyle === Ce.textStyle && O.hasSelection === Ce.hasSelection && O.fontFamilyMixed === Ce.fontFamilyMixed && O.fontSizeMixed === Ce.fontSizeMixed && O.textStyleMixed === Ce.textStyleMixed || (se.current = Ce, (xe = U.current) == null || xe.call(U, Ce));
  }, me = (ke) => {
    var j;
    const Se = ke.state.selection;
    let Te = null;
    Se instanceof fn && Se.node.type.name === "token" ? (Te = { key: Se.node.attrs.field ?? "", pos: Se.from }, V.current = Se.from) : V.current != null && (V.current = ke.state.tr.mapping.map(V.current));
    const F = W.current, Y = F && Te && F.key === Te.key && F.pos === Te.pos;
    !F && !Te || Y || (W.current = Te, (j = w.current) == null || j.call(w, Te));
  }, I = (ke) => {
    const Se = bg(xg(ke));
    return /^(<p[^>]*>(?:<br\s*\/?>)?<\/p>)+$/.test(Se) ? "" : Se;
  }, Oe = Mt.useMemo(() => {
    const ke = {
      char: "@",
      // Any prefix — `@` fires mid-word too (emails aren't a concern in the
      // film-schedule text blocks); a space-only prefix made the popup feel
      // dead when typing after a letter.
      allowedPrefixes: null,
      items: ({ query: Y }) => {
        var j;
        return ((j = M.current) == null ? void 0 : j.call(M, Y)) ?? [];
      },
      command: ({ editor: Y, range: j, props: he }) => {
        Y.chain().focus().insertContentAt(j, { type: "token", attrs: { field: he.field } }).run();
      },
      render: sl
    }, Se = Sg.configure({
      resolve: C.current ?? null,
      suggestion: ke,
      onTokenClick: (Y, j, he) => {
        var be;
        V.current = he, (be = E.current) == null || be.call(E, Y, j, he);
      }
    }), Te = wn.create({
      name: "tokenAttributeSuggestion",
      addProseMirrorPlugins() {
        return [
          Dd({
            pluginKey: new In("tokenAttributeSuggestion"),
            editor: this.editor,
            char: ".",
            // The gate is `shouldShow` (a chip must sit immediately before the
            // dot), not the prefix rule — the prefix here is an atom, not text.
            allowedPrefixes: null,
            decorationClass: "suggestion-attr",
            shouldShow: ({ editor: Y, range: j }) => ku(Y, j.from) != null,
            items: ({ editor: Y, query: j }) => {
              var be;
              const he = Og(Y);
              return he ? ((be = D.current) == null ? void 0 : be.call(D, he.chipKey, j)) ?? [] : [];
            },
            command: ({ editor: Y, range: j, props: he }) => {
              Y.chain().focus().insertContentAt(j, { type: "token", attrs: { field: he.field } }).run();
            },
            render: sl
          })
        ];
      }
    }), F = Rg.configure({
      related: (Y, j) => {
        var he;
        return ((he = T.current) == null ? void 0 : he.call(T, Y, j)) ?? !1;
      },
      onActivate: (Y) => {
        var j;
        return (j = R.current) == null ? void 0 : j.call(R, Y);
      },
      onCancel: () => {
        var Y;
        return (Y = P.current) == null ? void 0 : Y.call(P);
      },
      spaceMarkers: () => q.current === !0
    });
    return [Se, Te, F];
  }, []), Ke = Mt.useMemo(() => {
    if (!(!o && !s))
      return {
        role: "textbox",
        "aria-multiline": "true",
        ...s ? { "aria-labelledby": s } : { "aria-label": o ?? "" }
      };
  }, [o, s]), Me = Mt.useMemo(
    () => Ke ? { attributes: Ke } : void 0,
    [Ke]
  ), le = kd({
    immediatelyRender: !1,
    /* TipTap owns the editable node; `editorProps.attributes` is its supported
       hook for ARIA. An unnamed rich-text region is announced as a bare
       "textbox" — consumers pass the block's name ("Notes", "Call sheet
       prose"). */
    ...Me ? { editorProps: Me } : {},
    extensions: [
      Nd,
      Md.configure({ placeholder: n }),
      Ed,
      Td,
      Ad,
      Lg,
      zg,
      Rd,
      $d,
      // Links: typed/pasted URLs auto-link; anchors open in a new tab and are
      // inert while editing (openOnClick false). Stored HTML keeps the <a>
      // (sanitizer whitelists it) so print/PDF anchors stay clickable.
      Id.configure({
        openOnClick: !1,
        autolink: !0,
        linkOnPaste: !0,
        HTMLAttributes: { target: "_blank", rel: "noreferrer" }
      }),
      ...Oe
    ],
    content: nl(t || ""),
    editable: !r,
    onUpdate: ({ editor: ke }) => {
      G.current(I(ke.getHTML()));
    },
    // Every transaction — including storedMarks-only toggles with a collapsed
    // caret, which never reach `update` (doc unchanged) yet DO change what
    // the next keystroke applies. reportState skips unchanged values.
    onTransaction: ({ editor: ke }) => {
      fe(ke), me(ke);
    }
  });
  return de(() => {
    if (!le || le.isFocused) return;
    I(le.getHTML()) !== t && (se.current = null, le.commands.setContent(nl(t || ""), { emitUpdate: !1 }), fe(le));
  }, [t, le]), de(() => {
    le && le.setEditable(!r);
  }, [r, le]), de(() => {
    le && (se.current = null, fe(le), me(le));
  }, [le]), Rs(y, () => ({
    exec: (ke, Se, Te) => {
      if (!le || J.current) return;
      const F = le.chain(), Y = (Te == null ? void 0 : Te.focus) === !1 ? F : F.focus();
      switch (ke) {
        case "bold":
          Y.toggleBold().run();
          break;
        case "italic":
          Y.toggleItalic().run();
          break;
        case "underline":
          Y.toggleUnderline().run();
          break;
        case "strikeThrough":
          Y.toggleStrike().run();
          break;
        case "foreColor":
          Se && Y.setColor(Se).run();
          break;
        case "unsetColor":
          Y.unsetColor().run();
          break;
        case "fontFamily":
          Se && Y.setFontFamily(Se).run();
          break;
        case "unsetFontFamily":
          Y.unsetFontFamily().run();
          break;
        case "fontSize":
          Se && Y.setFontSize(Se).run();
          break;
        case "unsetFontSize":
          Y.unsetFontSize().run();
          break;
        // Linked named style: mark the run with the consumer's style id. Direct
        // font family/size on the range is cleared so the linked style's
        // typography takes effect (the object-level precedent); bold/italic
        // marks stay — direct character formatting still wins (Word).
        case "textStyle":
          Se && Y.setMark("reportTextStyle", { styleId: Se }).unsetFontFamily().unsetFontSize().run();
          break;
        case "unsetTextStyle":
          Y.unsetMark("reportTextStyle").run();
          break;
        // Clear every inline mark (bold/italic/underline/strike/color/font/
        // link) and normalize the block — the cell-chrome Reset path.
        case "clearFormatting":
          Y.unsetAllMarks().clearNodes().run();
          break;
        case "link":
          Se && Y.extendMarkRange("link").setLink({ href: Se }).run();
          break;
        case "unlink":
          Y.extendMarkRange("link").unsetLink().run();
          break;
      }
    },
    focus: (ke) => le == null ? void 0 : le.commands.focus(ke),
    insertToken: (ke) => {
      !le || J.current || le.chain().focus().insertContent({ type: "token", attrs: { field: ke } }).run();
    },
    replaceToken: (ke) => {
      if (!le || J.current) return;
      const Se = V.current;
      Se != null && le.commands.command(({ tr: Te }) => {
        const F = Te.doc.nodeAt(Se);
        if (!F || F.type.name !== "token") return !1;
        Te.setNodeMarkup(Se, void 0, { field: ke });
        const Y = Te.doc.resolve(Se);
        return Y.nodeAfter && Y.nodeAfter.type.name === "token" && Te.setSelection(new fn(Y)), !0;
      });
    },
    holdSelectionHighlight: (ke) => {
      !le || le.isDestroyed || le.view.dispatch(le.state.tr.setMeta(yo, { held: ke }));
    },
    activateTokenPart: (ke) => !le || le.isDestroyed || J.current ? !1 : le.commands.activateTokenPart(ke),
    cancelTokenActivation: () => {
      !le || le.isDestroyed || J.current || le.commands.cancelTokenActivation();
    },
    replaceTokenPart: (ke, Se) => !le || le.isDestroyed || J.current ? !1 : le.commands.replaceTokenPart(ke, Se)
  }), [le]), /* @__PURE__ */ p("div", { "data-mode": k, "data-accent": S, className: "contents", children: /* @__PURE__ */ p(Sd, { editor: le, className: `richtext-editor ${i || ""}` }) });
});
Fg.displayName = "RichTextEditor";
const Bg = ["Helvetica", "Arial", "Times New Roman", "Georgia", "Courier New"], Kg = ["#b91c1c", "#b45309", "#15803d", "#1d4ed8", "#7c3aed", "#6b7280"], al = ({ className: t = "w-3 h-3" }) => /* @__PURE__ */ p("span", { className: `${t} rounded-full border border-[color:var(--ui-input-border)] relative inline-flex items-center justify-center shrink-0`, children: /* @__PURE__ */ p("span", { className: "absolute left-0 right-0 top-1/2 h-px bg-[var(--ui-text-muted)] -rotate-45" }) }), Hg = ({ value: t, disabled: e, onChange: n, mixed: r }) => {
  const [i, o] = ae(!1), s = en();
  s == null || s.mode;
  const a = Ki(s);
  return /* @__PURE__ */ p(
    Wi,
    {
      open: i,
      onOpenChange: o,
      theme: a,
      width: "w-44",
      trigger: /* @__PURE__ */ A("button", { type: "button", disabled: e, className: `${bh} w-28 justify-between`, children: [
        r ? /* @__PURE__ */ p("span", { className: "truncate italic text-[color:var(--ui-text-faint)]", children: "Mixed" }) : /* @__PURE__ */ p("span", { className: "truncate", style: { fontFamily: t || "Helvetica" }, children: t || "Helvetica" }),
        /* @__PURE__ */ p(Ln, { className: "w-3 h-3 text-[color:var(--ui-text-faint)] shrink-0" })
      ] }),
      children: Bg.map((l) => /* @__PURE__ */ p(jr, { onClick: () => {
        n(l), o(!1);
      }, icon: !r && l === t ? /* @__PURE__ */ p(ur, { className: "w-3.5 h-3.5" }) : void 0, children: /* @__PURE__ */ p("span", { style: { fontFamily: l }, children: l }) }, l))
    }
  );
}, _g = ({ editorRef: t, disabled: e, active: n }) => {
  const [r, i] = ae(!1), o = Ko(), s = en(), a = (s == null ? void 0 : s.mode) ?? "dark", l = Ki(s), [c, u] = ae(""), d = () => {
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
        jt,
        {
          theme: a,
          active: n,
          disabled: e,
          onMouseDown: (f) => f.preventDefault(),
          style: { ...o.toggle, padding: 0 },
          className: "justify-center",
          title: "Link",
          "aria-label": "Link",
          children: /* @__PURE__ */ p(od, { className: "w-3 h-3" })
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
                if (f.preventDefault(), sn(f)) return;
                d();
              }
            },
            style: o.input,
            className: yh + " w-full ui-touch-editable"
          }
        ),
        /* @__PURE__ */ A("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ p(jt, { theme: a, onClick: d, style: o.control, disabled: !c.trim(), children: "Apply" }),
          /* @__PURE__ */ p(
            jt,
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
}, Mb = ({ editorRef: t, disabled: e, active: n, lockedFormatting: r, trailing: i, font: o, fontSizeSlot: s, showClearFormatting: a, dividers: l = !0 }) => {
  const [c, u] = ae(!1), d = (k, S) => {
    var C;
    return (C = t.current) == null ? void 0 : C.exec(k, S);
  }, f = Ko(), h = en(), m = (h == null ? void 0 : h.mode) ?? "dark", g = Ki(h), b = (k) => !!(r != null && r[k]), y = "flex items-center gap-1 shrink-0", x = l ? /* @__PURE__ */ p("div", { className: fc }) : null;
  return /* @__PURE__ */ A("div", { className: `flex flex-wrap items-center ${l ? "gap-x-1" : "gap-x-2"} gap-y-1.5`, children: [
    /* @__PURE__ */ A("div", { className: y, children: [
      /* @__PURE__ */ p(mr, { content: (r == null ? void 0 : r.bold) || "Bold", children: /* @__PURE__ */ p(jt, { theme: m, "aria-label": "Bold", active: ((n == null ? void 0 : n.bold) ?? !1) || b("bold"), disabled: e || b("bold"), onMouseDown: (k) => k.preventDefault(), onClick: () => d("bold"), style: { ...f.toggle, padding: 0 }, className: "justify-center font-bold", children: "B" }) }),
      /* @__PURE__ */ p(mr, { content: (r == null ? void 0 : r.italic) || "Italic", children: /* @__PURE__ */ p(jt, { theme: m, "aria-label": "Italic", active: ((n == null ? void 0 : n.italic) ?? !1) || b("italic"), disabled: e || b("italic"), onMouseDown: (k) => k.preventDefault(), onClick: () => d("italic"), style: { ...f.toggle, padding: 0 }, className: "justify-center italic", children: "I" }) }),
      /* @__PURE__ */ p(mr, { content: "Underline", children: /* @__PURE__ */ p(jt, { theme: m, "aria-label": "Underline", active: (n == null ? void 0 : n.underline) ?? !1, disabled: e, onMouseDown: (k) => k.preventDefault(), onClick: () => d("underline"), style: { ...f.toggle, padding: 0 }, className: "justify-center", children: /* @__PURE__ */ p(nd, { className: "w-3 h-3" }) }) }),
      /* @__PURE__ */ p(mr, { content: "Strikethrough", children: /* @__PURE__ */ p(jt, { theme: m, "aria-label": "Strikethrough", active: (n == null ? void 0 : n.strike) ?? !1, disabled: e, onMouseDown: (k) => k.preventDefault(), onClick: () => d("strikeThrough"), style: { ...f.toggle, padding: 0 }, className: "justify-center", children: /* @__PURE__ */ p(rd, { className: "w-3 h-3" }) }) })
    ] }),
    x,
    /* @__PURE__ */ p("div", { className: y, children: /* @__PURE__ */ p(_g, { editorRef: t, disabled: e, active: (n == null ? void 0 : n.link) ?? !1 }) }),
    x,
    /* @__PURE__ */ p("div", { className: y, children: /* @__PURE__ */ p(
      Wi,
      {
        open: c,
        onOpenChange: u,
        theme: g,
        width: "w-36",
        trigger: /* @__PURE__ */ A(jt, { theme: m, disabled: e, style: f.control, className: "justify-between min-w-0", title: "Text color", children: [
          n != null && n.color ? /* @__PURE__ */ p("span", { className: "w-3 h-3 rounded-full border border-[color:var(--ui-input-border)] shrink-0", style: { background: n.color } }) : /* @__PURE__ */ p(al, {}),
          /* @__PURE__ */ p(Ln, { className: "w-3 h-3 text-[color:var(--ui-text-faint)]" })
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
              children: /* @__PURE__ */ p(al, { className: "w-3.5 h-3.5" })
            }
          ),
          Kg.map((k) => /* @__PURE__ */ p(
            "button",
            {
              onClick: () => {
                d("foreColor", k), u(!1);
              },
              className: `w-7 h-7 rounded border border-[color:var(--ui-input-border)] hover:border-[var(--ui-input-focus-border)] transition-colors ${k === (n == null ? void 0 : n.color) ? "ring-2 ring-[var(--ui-check-ring)]" : ""}`,
              style: { background: k },
              title: k
            },
            k
          ))
        ] })
      }
    ) }),
    (o || s || a) && /* @__PURE__ */ A(Tt, { children: [
      x,
      /* @__PURE__ */ A("div", { className: "flex min-w-0 flex-wrap items-center gap-1", children: [
        o && /* @__PURE__ */ p(Hg, { value: o.value || "Helvetica", mixed: o.mixed, disabled: e, onChange: o.onChange }),
        /* @__PURE__ */ A("div", { className: "flex shrink-0 items-center gap-1", children: [
          s,
          a && /* @__PURE__ */ p(mr, { content: "Clear formatting", children: /* @__PURE__ */ p(
            jt,
            {
              theme: m,
              "aria-label": "Clear formatting",
              disabled: e,
              onMouseDown: (k) => k.preventDefault(),
              onClick: () => d("clearFormatting"),
              style: { ...f.toggle, padding: 0 },
              className: "justify-center",
              children: /* @__PURE__ */ p(id, { className: "w-3 h-3" })
            }
          ) })
        ] })
      ] })
    ] }),
    i && /* @__PURE__ */ A(Tt, { children: [
      x,
      /* @__PURE__ */ p("div", { className: y, children: i })
    ] })
  ] });
};
function sa(t, e, n) {
  return Math.max(e, Math.min(n, t));
}
function jg(t, e, n, r, i) {
  return sa(t + e * i, n, r);
}
const Wg = 2;
function qg(t, e, n, r, i) {
  return sa(t + Math.trunc(e / Wg) * i, n, r);
}
const Vg = 3;
function Eb({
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
  const [h, m] = ae(null), [g, b] = ae(!1), y = N(!1), x = N(null), k = N(null), S = N(null), C = kt(), M = lc(), D = c === void 0;
  de(() => () => {
    var U;
    return (U = x.current) == null ? void 0 : U.call(x);
  }, []), ct(() => {
    const U = S.current, se = k.current;
    !D && U && se && (se.style.color = getComputedStyle(U).color);
  }, [D, c]), de(() => {
    y.current || m(null);
  }, [t]);
  const E = t ?? r, w = h !== null ? h : t != null ? String(t) : d ? "" : String(r), T = (U) => sa(U, e, n), R = (U) => {
    const se = jg(E, U, e, n, o);
    se !== E && (y.current && m(String(se)), i(se));
  }, P = (U) => {
    if (a || s || U.pointerType !== "mouse" || U.button !== 0) return;
    const se = U.currentTarget, fe = U.clientY, me = E;
    let I = me, Oe = !1;
    const Ke = (le) => {
      const ke = fe - le.clientY;
      if (!Oe) {
        if (Math.abs(ke) < Vg) return;
        Oe = !0, se.blur(), se.style.userSelect = "none";
      }
      const Se = qg(me, ke, e, n, o);
      Se !== I && (I = Se, i(Se));
    }, Me = () => {
      x.current = null, window.removeEventListener("pointermove", Ke), window.removeEventListener("pointerup", Me), window.removeEventListener("pointercancel", Me), se.style.userSelect = "", Oe && se.blur();
    };
    x.current = Me, window.addEventListener("pointermove", Ke), window.addEventListener("pointerup", Me), window.addEventListener("pointercancel", Me);
  }, q = (U) => ({
    type: "button",
    tabIndex: -1,
    "aria-label": U === 1 ? "Increase" : "Decrease",
    disabled: !!a || !!s || (U === 1 ? E >= n : E <= e),
    /* Keep the input's focus (desktop) WITHOUT killing the tap: WebKit
       suppresses the click when a pointerdown's default is cancelled, so an
       iPhone/iPad stepper tap went dead. `mousedown` preserves the focus but
       does not cancel the click. */
    onMouseDown: (se) => se.preventDefault(),
    onClick: () => R(U)
  }), V = D ? re(22, 30, C) : re(16, 22, C), W = D ? re(14, 18, C) : re(11, 15, C), G = Math.max(0, Math.ceil((24 - (V - 2)) / 2)), J = Math.round(re(11, 5, C));
  return /* @__PURE__ */ A(
    "span",
    {
      ref: k,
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
            value: w,
            readOnly: s,
            disabled: a,
            className: c ?? "ui-input w-20",
            style: {
              ...D ? { ...M, minHeight: re(28, 36, C) } : {},
              paddingRight: V + 2,
              cursor: a || s ? void 0 : g ? "text" : "ns-resize"
            },
            onFocus: () => {
              y.current = !0, b(!0);
            },
            onChange: (U) => {
              const se = U.target.value;
              m(se);
              const fe = parseInt(se, 10);
              se !== "" && !Number.isNaN(fe) && i(T(fe));
            },
            onBlur: () => {
              if (y.current = !1, b(!1), h === null) return;
              const U = parseInt(h, 10);
              Number.isNaN(U) || i(T(U)), m(null);
            },
            onKeyDown: (U) => {
              if (U.key === "Enter") {
                if (sn(U)) return;
                U.target.blur();
              }
              U.key === "Escape" && (m(null), U.target.blur()), !s && !a && (U.key === "ArrowUp" || U.key === "ArrowDown") && (U.preventDefault(), R(U.key === "ArrowUp" ? 1 : -1));
            },
            onPointerDown: P
          }
        ),
        /* @__PURE__ */ A(
          "span",
          {
            className: "ui-number-steppers",
            style: {
              width: V,
              "--ui-number-step-hit-x": `${G}px`,
              "--ui-number-step-overhang": `${J}px`
            },
            children: [
              /* @__PURE__ */ p("button", { ...q(1), className: "ui-number-step", children: /* @__PURE__ */ p(sd, { style: { width: W, height: W } }) }),
              /* @__PURE__ */ p("button", { ...q(-1), className: "ui-number-step", children: /* @__PURE__ */ p(Ln, { style: { width: W, height: W } }) })
            ]
          }
        )
      ]
    }
  );
}
function Tb({ title: t, icon: e, count: n, tone: r = "default", collapsed: i, onToggle: o, trailing: s, bodyClass: a, className: l = "", dataProps: c, children: u }) {
  const d = kt(), f = ar({ px: 12, py: 8, fs: 12 }, { px: 14, py: 12, fs: 14 }), h = re(14, 16, d), m = { width: h, height: h }, g = re(10, 12, d);
  return /* @__PURE__ */ A("div", { ...c, className: `ui-card ${r === "danger" ? "ui-card-danger" : ""} ${l}`, children: [
    /* @__PURE__ */ A("div", { className: "flex flex-wrap items-center gap-x-2 gap-y-1 bg-[var(--ui-card-header-bg)] text-[color:var(--ui-card-header-text)] hover:bg-[var(--ui-card-header-hover)] transition-colors", style: f, children: [
      /* @__PURE__ */ A(
        "button",
        {
          type: "button",
          onClick: o,
          className: "flex items-center gap-2 flex-1 min-w-0 text-left cursor-pointer",
          children: [
            i ? /* @__PURE__ */ p(vo, { className: "text-[color:var(--ui-card-header-muted)] shrink-0", style: m }) : /* @__PURE__ */ p(Ln, { className: "text-[color:var(--ui-card-header-muted)] shrink-0", style: m }),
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
function Yg({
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
      children: /* @__PURE__ */ p(ad, { className: "w-3.5 h-3.5", "aria-hidden": !0 })
    }
  );
}
const Su = 4;
function Ug(t, e, n = Su) {
  return Math.hypot(t, e) >= n;
}
function ll(t, e, n) {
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
function Gg(t, e, n, r, i) {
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
function Jg({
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
  const s = N(null), [a, l] = ae(null), c = ee((f) => {
    const h = f.grip.ownerDocument.defaultView ?? window;
    h.removeEventListener("pointermove", f.onMove, !0), h.removeEventListener("pointerup", f.onUp, !0), h.removeEventListener("pointercancel", f.onCancel, !0), h.removeEventListener("keydown", f.onKey, !0), f.grip.removeEventListener("lostpointercapture", f.onLost), f.activated && f.doc && (f.doc.body.style.userSelect = f.prevUserSelect);
    try {
      f.grip.hasPointerCapture(f.pointerId) && f.grip.releasePointerCapture(f.pointerId);
    } catch {
    }
    s.current === f && (s.current = null), l(null);
  }, []);
  de(() => () => {
    const f = s.current;
    f && c(f);
  }, [c]);
  const u = ee((f) => ({
    onPointerDown: (h) => {
      if (s.current || !h.isPrimary || h.pointerType === "mouse" && h.button !== 0) return;
      const m = r.current.find((k) => k.key === f);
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
      x.onMove = (k) => {
        if (s.current !== x || k.pointerId !== x.pointerId) return;
        const S = k.clientX - x.startX, C = k.clientY - x.startY;
        if (!x.activated) {
          if (!Ug(S, C, Su)) return;
          const T = x.rows.map((P) => {
            var W;
            if (!(P.draggable !== !1)) return { key: P.key, zone: P.zone, draggable: !1, top: 0, height: 0 };
            const V = (W = i.current(P.key)) == null ? void 0 : W.getBoundingClientRect();
            return {
              key: P.key,
              zone: P.zone,
              draggable: !0,
              top: (V == null ? void 0 : V.top) ?? 0,
              height: (V == null ? void 0 : V.height) ?? 0
            };
          }), R = T.find((P) => P.key === x.key);
          if (!R || R.height <= 0) {
            c(x);
            return;
          }
          x.activated = !0, x.geometry = T, x.doc = b, x.prevUserSelect = b.body.style.userSelect, b.body.style.userSelect = "none";
        }
        k.preventDefault();
        const M = x.geometry, D = M.find((T) => T.key === x.key), E = D.top + D.height / 2 + (k.clientY - x.startY), w = ll(M, x.key, E) ?? x.key;
        l({ key: x.key, overKey: w, deltaY: k.clientY - x.startY, geometry: M });
      }, x.onUp = (k) => {
        if (s.current !== x || k.pointerId !== x.pointerId) return;
        if (!x.activated) {
          c(x);
          return;
        }
        k.preventDefault();
        const S = x.geometry, C = S.find((E) => E.key === x.key), M = C ? ll(S, x.key, C.top + C.height / 2 + (k.clientY - x.startY)) ?? x.key : x.key, D = x.key;
        c(x), M !== D && o.current(D, M);
      }, x.onCancel = (k) => {
        s.current !== x || k.pointerId !== x.pointerId || c(x);
      }, x.onKey = (k) => {
        k.key !== "Escape" || s.current !== x || (k.preventDefault(), k.stopPropagation(), k.stopImmediatePropagation(), c(x));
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
    const g = Gg(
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
const Xg = "a[href], area[href], button, input, select, textarea, [tabindex]";
function cl(t) {
  const e = t.ownerDocument.defaultView;
  if (!e || !(t instanceof e.HTMLElement) || t.matches(":disabled") || t.getAttribute("aria-disabled") === "true" || t.closest("[inert]") || t.hidden) return !1;
  const n = t.getAttribute("tabindex");
  if (n !== null && Number(n) < 0) return !1;
  const r = e.getComputedStyle(t);
  return r.display === "none" || r.visibility === "hidden" ? !1 : t.getClientRects().length > 0;
}
function Cu(t) {
  if (!t) return !0;
  const e = t.ownerDocument, n = e.activeElement;
  return !n || n === e.body || n === e.documentElement ? !0 : t.contains(n);
}
function Nu(t, e) {
  if (e && cl(e)) {
    e.focus();
    return;
  }
  const n = t == null ? void 0 : t.firstElementChild;
  if (n) {
    for (const r of n.querySelectorAll(Xg))
      if (cl(r)) {
        r.focus();
        return;
      }
  }
}
function aa({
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
  const d = N(null), f = N(null), [h, m] = ae(null), g = (M) => {
    d.current = M, typeof o == "function" ? o(M) : o && (o.current = M);
  };
  ct(() => {
    if (t) return;
    const M = d.current;
    if (!M || (f.current = M.getBoundingClientRect().width, typeof ResizeObserver > "u")) return;
    const D = new ResizeObserver(() => {
      f.current = M.getBoundingClientRect().width;
    });
    return D.observe(M), () => D.disconnect();
  }, [t]), ct(() => {
    if (!t || e !== "auto") {
      m(null);
      return;
    }
    m(f.current);
    const M = requestAnimationFrame(() => m(null));
    return () => cancelAnimationFrame(M);
  }, [t, e]);
  const [b, y] = ae(!1), [x, k] = ae(null), S = N(!1);
  ct(() => {
    if (t) {
      S.current = !0, y(!1), k(null);
      return;
    }
    if (!S.current || e !== "auto") return;
    S.current = !1, y(!0);
    let M = 0, D = 0;
    return (() => {
      var R;
      const w = (R = d.current) == null ? void 0 : R.firstElementChild, T = (w == null ? void 0 : w.getBoundingClientRect().width) ?? 0;
      T > 0 ? (M = requestAnimationFrame(() => k(T)), D = window.setTimeout(() => {
        y(!1), k(null);
      }, on + 30)) : y(!1);
    })(), () => {
      cancelAnimationFrame(M), window.clearTimeout(D);
    };
  }, [t, e]);
  const C = t ? h ?? n : b ? x ?? n : e === "auto" ? "auto" : e;
  return /* @__PURE__ */ A(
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
function Qg({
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
  onSubmit: k,
  onCancel: S,
  cancelOnEscape: C = !1,
  cancelOnOutside: M = !1,
  className: D = "",
  "aria-label": E
}) {
  const [w, T] = ae(h), R = N(w);
  R.current = w;
  const P = N(null), q = N(null), V = N(null), W = Fi(), G = kt(), J = re(9, 13, G), U = ee((F) => {
    R.current !== F && (R.current = F, T(F), m == null || m(F));
  }, [m]), se = ee((F = !1) => {
    var Y;
    U(!1), (Y = q.current) == null || Y.blur(), F && requestAnimationFrame(() => {
      var j;
      return (j = V.current) == null ? void 0 : j.focus();
    });
  }, [U]), fe = ee(() => {
    const F = q.current;
    if (!F) return;
    F.focus({ preventScroll: !0 });
    const Y = F.value.length;
    F.setSelectionRange(Y, Y);
  }, []), me = ee(() => {
    R.current || vd(() => U(!0)), fe();
  }, [U, fe]);
  de(() => {
    h && !R.current && U(!0);
  }, [h, U]), ct(() => {
    h && w && fe();
  }, [h, w, fe]), de(() => {
    var j;
    if (!w) return;
    const F = ((j = P.current) == null ? void 0 : j.ownerDocument) ?? document, Y = (he) => {
      var Fe;
      const be = he.target;
      be && ((Fe = P.current) != null && Fe.contains(be) || (M && (S == null || S()), se()));
    };
    return F.addEventListener("pointerdown", Y, !0), () => F.removeEventListener("pointerdown", Y, !0);
  }, [w, se, M, S]);
  const I = ee((F) => {
    var j;
    if (!w) return;
    const Y = F.relatedTarget;
    Y && ((j = P.current) != null && j.contains(Y)) || (M && (S == null || S()), se());
  }, [w, se, M, S]), Oe = ee((F) => {
    if (F.key === "Enter") {
      if (F.preventDefault(), sn(F)) return;
      k == null || k(t), se(!0);
      return;
    }
    F.key === "Escape" && (F.preventDefault(), F.stopPropagation(), C ? S == null || S() : e(""), se(!0));
  }, [e, se, C, S, k, t]), Ke = r === void 0 ? /* @__PURE__ */ p(Si, { className: "w-3.5 h-3.5" }) : r, Me = y === void 0 ? Ke : y, Se = 8 + (((b == null ? void 0 : b.length) || 0) + (x && t ? 1 : 0)) * (W.box + 2), Te = (F) => /* @__PURE__ */ p(
    "span",
    {
      style: { width: W.icon, height: W.icon },
      className: "flex items-center justify-center [&>svg]:w-full [&>svg]:h-full",
      children: F
    }
  );
  return /* @__PURE__ */ p(
    aa,
    {
      expanded: w,
      collapsedWidth: o,
      expandedWidth: s,
      rootRef: P,
      shrink: !0,
      stretch: g,
      "data-morph-search": !0,
      "data-theme": d,
      "data-expanded": w ? "true" : "false",
      className: D,
      onBlur: I,
      trigger: /* @__PURE__ */ p(
        jt,
        {
          ref: V,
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
          onClick: me,
          className: `${l ? "w-auto" : "w-full"} ${g ? "justify-center" : "justify-start"} ${w ? "pointer-events-none" : ""}`,
          tabIndex: w ? -1 : 0,
          "aria-expanded": w,
          "aria-label": E || n,
          "data-morph-search-trigger": !0,
          children: /* @__PURE__ */ p("span", { className: `min-w-0 ${l ? "" : "truncate"}`, children: n })
        }
      ),
      field: /* @__PURE__ */ A(Tt, { children: [
        Me && /* @__PURE__ */ p(
          "span",
          {
            className: "ui-icon absolute top-1/2 -translate-y-1/2 pointer-events-none",
            style: { left: J, width: W.icon, height: W.icon },
            children: Te(Me)
          }
        ),
        /* @__PURE__ */ p(
          "input",
          {
            ref: q,
            value: t,
            onChange: (F) => e(F.target.value),
            onKeyDown: Oe,
            placeholder: i,
            "aria-label": E || i,
            tabIndex: w ? 0 : -1,
            "data-morph-search-input": !0,
            style: { paddingLeft: Me ? J + W.icon + 6 : 10, paddingRight: Se },
            className: `${Jn("sm")} w-full`
          }
        ),
        /* @__PURE__ */ A("span", { className: "absolute right-1 top-1/2 -translate-y-1/2 flex items-center gap-0.5", children: [
          b == null ? void 0 : b.map((F) => /* @__PURE__ */ p(
            "button",
            {
              type: "button",
              "aria-label": F.label,
              title: F.label,
              tabIndex: w ? 0 : -1,
              onMouseDown: (Y) => Y.preventDefault(),
              onClick: () => {
                F.onClick(t, { close: () => se(!0) }), F.keepOpen || se(!0);
              },
              style: { width: W.box, height: W.box },
              className: "flex items-center justify-center rounded text-zinc-400 hover:text-zinc-700",
              "data-morph-search-action": F.key,
              children: Te(F.icon)
            },
            F.key
          )),
          x && t && /* @__PURE__ */ p(
            "button",
            {
              type: "button",
              "aria-label": "Clear",
              tabIndex: w ? 0 : -1,
              onClick: () => {
                var F;
                e(""), (F = q.current) == null || F.focus({ preventScroll: !0 });
              },
              style: { width: W.box, height: W.box },
              className: "flex items-center justify-center rounded text-zinc-400 hover:text-zinc-700",
              "data-morph-search-clear": !0,
              children: /* @__PURE__ */ p(Tr, { size: W.icon })
            }
          )
        ] })
      ] })
    }
  );
}
function Ab({
  triggerLabel: t,
  triggerIcon: e = /* @__PURE__ */ p(Lo, { className: "w-3.5 h-3.5" }),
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
      icon: /* @__PURE__ */ p(ur, { className: "w-3.5 h-3.5" }),
      onClick: m
    }] : [],
    ...o ? [{
      key: "cancel",
      label: "Cancel",
      icon: /* @__PURE__ */ p(Tr, { className: "w-3.5 h-3.5" }),
      onClick: g
    }] : []
  ];
  return /* @__PURE__ */ p(
    Qg,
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
function Zg(t) {
  return !(t.disabled || t.tone === "create" || t.checkable === !1);
}
function ey(t, e) {
  if (e)
    try {
      const n = e(t);
      return !n || typeof n.label != "string" || !n.label.trim() || typeof n.open != "function" ? void 0 : n;
    } catch {
      return;
    }
}
function ty(t, e, n = !1) {
  const r = e.trim();
  return r ? t ? t.endsWith(", ") ? `${t}${r}` : t.endsWith(",") ? `${t} ${r}` : `${t}${n ? ", " : ""}${r}` : r : t;
}
function ny(t) {
  return t.split(",").map((e) => e.trim().toLowerCase()).filter(Boolean);
}
function ry(t, e, n) {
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
function Mu(t, e, n) {
  const r = ny(n), i = r.length > 0, o = new Map(e.map((c) => [c.key, c])), s = [];
  for (const c of t) {
    const { matched: u, detail: d } = ry(c, c.group ? o.get(c.group) : void 0, r);
    u && s.push({ item: c, detail: d });
  }
  const a = new Set(s.map((c) => c.item.group).filter(Boolean)), l = i ? e.filter((c) => a.has(c.key) || c.label.toLowerCase().includes(n.trim().toLowerCase())) : e;
  return { hits: s, visibleGroups: l, hasQuery: i };
}
function iy(t) {
  var u;
  const { hits: e, visibleGroups: n, hasQuery: r } = Mu(t.items, t.groups, t.query), i = [];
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
const oy = Mt.forwardRef(function({ itemId: e, label: n, box: r, iconSize: i, tabIndex: o, style: s, buttonRef: a, onActivate: l, onEscape: c, onTab: u }, d) {
  const f = Oo(() => {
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
      children: /* @__PURE__ */ p(ld, { size: i, "aria-hidden": "true" })
    }
  );
});
function Eu({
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
  browseAll: k = !1,
  selectedId: S,
  autoFocus: C = !0,
  collapsedWidth: M = 128,
  expandedWidth: D = 288,
  panelWidth: E,
  panelMinWidth: w,
  keepAllRows: T = !1,
  maxMenuHeight: R = 420,
  theme: P = "light",
  morph: q = !0,
  emptyTitle: V,
  emptyHint: W,
  renderEmpty: G,
  emptyActions: J,
  leadingActions: U,
  hideLeadingOnEmpty: se = !1,
  footerActions: fe,
  fieldActions: me,
  multiple: I,
  open: Oe,
  onOpenChange: Ke,
  hideTrigger: Me = !1,
  anchorRef: le,
  portalTarget: ke,
  renderTrigger: Se,
  renderItem: Te,
  editRecord: F,
  onEditPendingChange: Y,
  onEditExitTab: j,
  highlightOnOpen: he = !0,
  ref: be
}) {
  const Fe = c !== void 0, Ce = kr(), [O, xe] = ae(""), ce = Fe ? c : O, Re = ee((v) => {
    Fe || xe(v), u == null || u(v);
  }, [Fe, u]), H = Oe !== void 0, [ie, ye] = ae(!1), Q = H ? Oe : ie, te = ee((v) => {
    H || ye(v), Ke == null || Ke(v);
  }, [H, Ke]), [Le, nt] = ae(n === "inline"), Ue = We(() => e.map((v) => v.key).join("\0"), [e]), _e = We(() => new Set(Ue ? Ue.split("\0") : []), [Ue]), [_, ge] = ae(() => y ? _e : /* @__PURE__ */ new Set()), [Ge, He] = ae(!1), [De, an] = ae(0), Pt = N(0), Xt = N(!1), Bt = N(null), Lt = N(null), rt = ee((v, $ = "keyboard") => {
    const X = $ === "pointer";
    Pt.current === v && Xt.current === X || (Pt.current = v, Xt.current = X, an(v));
  }, []), Wt = ee((v, $) => {
    Fo($.nativeEvent) && rt(v, "pointer");
  }, [rt]), et = N(null), dt = N(null), pn = N(null), St = N(null), Qt = N(null), lt = N(0), K = zi();
  Hi(K);
  const oe = Ar(), Ee = _i(), st = qs(), Je = Pf(), Be = tc(), it = Fi(), ht = kt(), tt = ot ? Math.max(32, re(32, 44, ht)) : 20, Rt = ot ? Math.max(16, re(16, 20, ht)) : 14, Ut = 8 + (((me == null ? void 0 : me.length) || 0) + (ce ? 1 : 0)) * (it.box + 2), [mn, kn] = ae({ top: 0, left: 0, maxH: 288, ready: !1 }), [On, Sn] = ae(0);
  Ls({
    anchorRef: le ?? et,
    panelRef: St,
    open: Q,
    maxHeight: R,
    anchorRectRef: Qt,
    onPosition: (v) => kn({ top: v.top, left: v.left, maxH: v.maxH, ready: v.ready })
  }), de(() => {
    const v = (le == null ? void 0 : le.current) ?? et.current;
    !Q || !v || Sn(v.getBoundingClientRect().width);
  }, [Q, Le, le]);
  const [$n, jn] = ae(!1);
  de(() => {
    Q && jn(!0);
  }, [Q]);
  const L = Bi({
    visible: Q,
    morph: q,
    anchor: () => {
      var v;
      return ((v = (le == null ? void 0 : le.current) ?? et.current) == null ? void 0 : v.getBoundingClientRect()) ?? null;
    },
    ref: St,
    cloneOnUnmount: !0,
    onClosed: () => jn(!1)
  });
  de(() => {
    var $;
    if (!$n) return;
    const v = ($ = St.current) == null ? void 0 : $.querySelector("[data-search-scroller]");
    if (v)
      return Fs(v);
  }, [$n]);
  const we = (J || []).map(
    (v) => typeof v.label == "function" ? v.label(ce) : v.label
  ), ue = We(
    () => iy({
      items: t,
      groups: e,
      /* show-all mode: the query only moves the highlight, every option stays
         in the list (the old I/E + D/N autocomplete contract). */
      query: T ? "" : ce,
      browseGroups: g || y || b,
      browseAll: k,
      expandedGroups: _,
      emptyActionLabels: we
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [t, e, ce, T, g, y, b, k, _, we.join("\0")]
  ), qe = We(
    () => (U || []).map((v, $) => ({
      kind: "action",
      label: typeof v.label == "function" ? v.label(ce) : v.label,
      actionIndex: $,
      source: "leading"
    })),
    [U, ce]
  ), Ve = We(
    () => (fe || []).map((v, $) => ({
      kind: "action",
      label: typeof v.label == "function" ? v.label(ce) : v.label,
      actionIndex: $,
      source: "footer"
    })),
    [fe, ce]
  ), Xe = ue.some((v) => v.kind === "empty"), yt = qe.length > 0 && !(se && Xe), Ye = yt ? qe.length : 0, z = We(
    () => [...yt ? qe : [], ...ue, ...Ve],
    [yt, qe, ue, Ve]
  ), Pe = !!f || b && !ce.trim(), Ae = We(
    () => z.map((v, $) => ({ row: v, index: $ })).filter((v) => !(v.row.kind === "empty" || v.row.kind === "item" && v.row.hidden || v.row.kind === "group" && !Pe)),
    [z, Pe]
  ), Ct = (b || y) && !ce.trim(), bt = Q && De >= 0 && Ae.some((v) => v.index === De) ? `${Ce}-opt-${De}` : void 0, Ie = !!I, zt = We(
    () => t.filter((v) => v.checkable !== !1).map((v) => v.id),
    [t]
  ), vt = We(() => ce.trim() ? Mu(t, e, ce).hits.filter((v) => v.item.checkable !== !1).map((v) => v.item.id) : zt, [t, e, ce, zt]), Gt = We(() => new Set(vt), [vt]), Kt = We(() => {
    const v = new Set((I == null ? void 0 : I.disabledIds) ?? []);
    for (const $ of t) $.disabled && v.add($.id);
    return Array.from(v);
  }, [t, I == null ? void 0 : I.disabledIds]), at = Yl({
    mode: (I == null ? void 0 : I.mode) ?? "draft",
    selectedIds: (I == null ? void 0 : I.selectedIds) ?? Gl,
    itemIds: zt,
    visibleIds: vt,
    max: I == null ? void 0 : I.max,
    disabledIds: Kt,
    indicator: I == null ? void 0 : I.indicator,
    onCommit: I == null ? void 0 : I.onCommit,
    onDraftChange: I == null ? void 0 : I.onDraftChange,
    onToggle: I == null ? void 0 : I.onToggle
  }), Fn = N(at.reset);
  Fn.current = at.reset;
  const qo = typeof (I == null ? void 0 : I.commitLabel) == "function" ? I.commitLabel(at.count) : (I == null ? void 0 : I.commitLabel) ?? `Select ${at.count}`, [tn, ui] = ae(null), un = N(null), di = N(!0), Cn = N(Y);
  Cn.current = Y, de(() => (di.current = !0, () => {
    var v;
    di.current = !1, un.current && (un.current = null, (v = Cn.current) == null || v.call(Cn, !1));
  }), []);
  const fi = N(/* @__PURE__ */ new Map()), Ir = N(null), [dn, $r] = ae({}), [Wn, hi] = ae(null), Dr = We(
    () => new Set((I == null ? void 0 : I.disabledIds) ?? []),
    [I == null ? void 0 : I.disabledIds]
  ), qn = ee((v) => !!v.disabled || Ie && Dr.has(v.id), [Ie, Dr]), Dn = ee((v) => {
    if (!v || v.kind !== "item" || v.hidden) return null;
    const $ = v.hit.item;
    if (!Zg($) || qn($)) return null;
    const X = ey($, F);
    return X ? { item: $, action: X } : null;
  }, [F, qn]), Zn = We(() => {
    if (!F || tn) return [];
    const v = [];
    return ue.forEach(($, X) => {
      const Z = Dn($);
      Z && v.push({ item: Z.item, rowIndex: Ye + X, action: Z.action });
    }), v;
  }, [F, tn, ue, Ye, Dn]), Pr = We(
    () => ot ? Zn : Zn.filter((v) => v.rowIndex === De),
    [Zn, De]
  ), er = ee(() => {
    const v = St.current;
    if (!v) return;
    const $ = v.getBoundingClientRect(), X = v.querySelector("[data-search-scroller]"), Z = (X == null ? void 0 : X.getBoundingClientRect()) ?? $;
    let ve = Z.top;
    for (const gt of v.querySelectorAll("[data-sticky-header]"))
      for (const Nt of Array.from(gt.children)) {
        const _t = Nt.getBoundingClientRect();
        _t.height > 0 && _t.top <= Z.top + 1 && _t.bottom > ve && _t.bottom < Z.bottom && (ve = Math.min(_t.bottom, Z.bottom));
      }
    const ze = {
      top: Math.round(Math.max(0, ve - $.top)),
      right: Math.round(Math.max(0, $.right - Z.right)),
      bottom: Math.round(Math.max(0, $.bottom - Z.bottom)),
      left: Math.round(Math.max(0, Z.left - $.left))
    };
    hi((gt) => JSON.stringify(gt) === JSON.stringify(ze) ? gt : ze);
    const mt = new Set(Pr.map((gt) => gt.item.id)), ut = {};
    for (const gt of Zn) {
      if (!mt.has(gt.item.id)) continue;
      const Nt = v.querySelector(`[data-search-row="${gt.rowIndex}"]`);
      if (!Nt) continue;
      const _t = Nt.querySelector("[data-search-edit-slot]"), qt = Nt.getBoundingClientRect(), Yn = _t ? _t.getBoundingClientRect() : null, Mn = Yn ?? {
        top: qt.top + (qt.height - tt) / 2,
        bottom: qt.top + (qt.height + tt) / 2,
        left: qt.right - tt - 4,
        width: tt,
        height: tt
      };
      Mn.bottom <= ve || Mn.top >= Z.bottom || (ut[gt.item.id] = {
        top: Math.round(Mn.top - $.top),
        left: Math.round(Mn.left - $.left),
        width: Math.round(Yn ? Mn.width : tt),
        height: Math.round(Yn ? Mn.height : tt)
      });
    }
    $r((gt) => JSON.stringify(gt) === JSON.stringify(ut) ? gt : ut);
  }, [Zn, Pr, tt]);
  ct(() => {
    !Q || tn || !F || er();
  }, [Q, tn, F, er, ue, _, De, ce, mn.ready, mn.left, mn.top, t, at.count]), de(() => {
    var ve, ze;
    if (!Q || tn || !F) return;
    const v = (ve = St.current) == null ? void 0 : ve.querySelector("[data-search-scroller]");
    if (!v) return;
    let $ = 0;
    const X = () => {
      $ || ($ = requestAnimationFrame(() => {
        $ = 0, er();
      }));
    };
    v.addEventListener("scroll", X, { passive: !0 }), window.addEventListener("resize", X);
    let Z = null;
    if (typeof ResizeObserver < "u") {
      Z = new ResizeObserver(X), Z.observe(v);
      for (const mt of ((ze = St.current) == null ? void 0 : ze.querySelectorAll("[data-search-group-items]")) ?? [])
        Z.observe(mt);
    }
    return () => {
      v.removeEventListener("scroll", X), window.removeEventListener("resize", X), Z == null || Z.disconnect(), $ && cancelAnimationFrame($);
    };
  }, [Q, tn, F, er, _]);
  const Vn = ee(() => {
    const v = (le == null ? void 0 : le.current) ?? et.current;
    if (!v) return null;
    const $ = [];
    dt.current && $.push(dt.current), $.push(...Array.from(v.querySelectorAll("[data-search-input], input, textarea, [data-search-trigger]")));
    for (const X of $) {
      if (!X.isConnected || X.getAttribute("tabindex") === "-1" || X.closest('[inert], [hidden], [aria-hidden="true"]')) continue;
      const Z = X.ownerDocument.defaultView;
      if (Z) {
        const ve = Z.getComputedStyle(X);
        if (ve.display === "none" || ve.visibility === "hidden") continue;
      }
      return X;
    }
    return null;
  }, [le]), B = ee(() => {
    var v;
    (v = Vn()) == null || v.focus({ preventScroll: !0 });
  }, [Vn]), ne = ee((v) => {
    var mt;
    if (un.current) return;
    const $ = ue.find((ut) => ut.kind === "item" && !ut.hidden && ut.hit.item.id === v), X = Dn($);
    if (!X) return;
    const { item: Z, action: ve } = X;
    un.current = v, ui(v), (mt = Cn.current) == null || mt.call(Cn, !0);
    let ze;
    try {
      ze = Promise.resolve(ve.open());
    } catch {
      ze = Promise.resolve("unavailable");
    }
    ze.catch(() => "unavailable").then(() => {
      var qt, Yn, Mn;
      if (!di.current) return;
      un.current = null, ui(null), (qt = Cn.current) == null || qt.call(Cn, !1);
      const ut = ((Yn = (le == null ? void 0 : le.current) ?? et.current) == null ? void 0 : Yn.ownerDocument) ?? document, gt = ut.activeElement, Nt = gt instanceof Element ? gt : null;
      (!Nt || Nt === ut.body || Nt === ut.documentElement || !!((Mn = Nt.closest) != null && Mn.call(Nt, '[role="dialog"], [data-search-panel], [data-search-edit-layer]'))) && B();
    });
  }, [ue, Dn, B, le]), Ne = ee((v) => {
    const $ = fi.current.get(v);
    return !$ || !$.isConnected ? !1 : ($.focus({ preventScroll: !0 }), !0);
  }, []), Qe = ee(() => {
    B();
  }, [B]), Ze = ee((v) => {
    if (j) {
      j(v);
      return;
    }
    const $ = Vn();
    if ($) {
      const X = Ci($), Z = v ? X.prev[0] : X.next[0];
      Z ? Z.focus() : $.blur();
    }
  }, [j, Vn]), je = ee((v = !0) => {
    var $;
    un.current || (te(!1), n === "expandable" && (($ = dt.current) == null || $.blur(), nt(!1), v && requestAnimationFrame(() => {
      Cu(et.current) && Nu(et.current, pn.current);
    })), H || Re(""), rt(0), ge(y ? _e : /* @__PURE__ */ new Set()), h == null || h());
  }, [n, h, Re, y, _e, H, te]);
  de(() => {
    if (ce.trim() || !y) {
      ge((v) => v.size ? /* @__PURE__ */ new Set() : v);
      return;
    }
    ge((v) => v.size === _e.size && [..._e].every(($) => v.has($)) ? v : _e);
  }, [ce, y, _e]);
  const Et = N(!1), ft = N(!1);
  ct(() => {
    if (!Q) {
      Et.current = !1, ft.current = !1, He(!1), y || ge((ve) => ve.size ? /* @__PURE__ */ new Set() : ve);
      return;
    }
    if (Et.current || !b || ce.trim()) return;
    const v = S ? [S] : [...(I == null ? void 0 : I.selectedIds) ?? []], $ = new Set(v), X = $.size ? e.filter((ve) => t.some((ze) => ze.group === ve.key && $.has(ze.id))).map((ve) => ve.key) : [];
    if (X.length === 0) {
      Et.current = !0;
      return;
    }
    const Z = x === "single" ? X.slice(0, 1) : X;
    if (!Z.every((ve) => _.has(ve))) {
      ft.current = !0, He(!0), ge(new Set(Z));
      return;
    }
    if (he && S) {
      const ve = z.findIndex((ze) => ze.kind === "item" && ze.hit.item.id === S);
      ve >= 0 && rt(ve);
    }
    Et.current = !0;
  }, [Q, b, ce, e, t, S, I == null ? void 0 : I.selectedIds, x, _, z, he, rt, y]);
  const Jt = ee((v) => {
    ge(($) => {
      const X = new Set($);
      return X.has(v) ? X.delete(v) : (x === "single" && X.clear(), X.add(v)), X;
    });
  }, [x]), Ht = ee(() => {
    var $;
    if (Q) {
      ($ = dt.current) == null || $.focus();
      return;
    }
    if (Fn.current(), n === "expandable" && !Le) {
      const X = et.current;
      if (X) {
        const Z = X.style.transition, ve = X.style.width;
        X.style.transition = "none", X.style.width = `${D}px`;
        const ze = X.getBoundingClientRect();
        Qt.current = { left: ze.left, top: ze.top, width: ze.width, height: ze.height }, X.style.width = ve, X.offsetWidth, X.style.transition = Z, window.clearTimeout(lt.current), lt.current = window.setTimeout(() => {
          Qt.current = null;
        }, on + 80);
      }
    }
    nt(!0), te(!0);
    const v = S ? ue.findIndex((X) => X.kind === "item" && X.hit.item.id === S) : -1;
    rt(v >= 0 ? Ye + v : he ? Ye : -1);
  }, [Q, n, Le, D, Ye, ue, S, he]);
  de(() => () => {
    window.clearTimeout(lt.current), Qt.current = null;
  }, []), de(() => {
    Q || (Bt.current = null), Lt.current = null;
  }, [Q, ce]), ct(() => {
    var v;
    n !== "expandable" || !Le || !Q || !C || (v = dt.current) == null || v.focus({ preventScroll: !0 });
  }, [n, Le, Q, C]);
  const bn = N(je);
  bn.current = je;
  const Lr = Q && !Me && (n === "inline" || Le);
  de(() => {
    var Z;
    if (!Lr) return;
    const v = ((Z = et.current) == null ? void 0 : Z.ownerDocument) ?? document, $ = v.defaultView;
    if (!$) return;
    const X = (ve) => {
      if (ve.key !== "Escape" || ve.defaultPrevented || un.current) return;
      const ze = ve.target, mt = v.activeElement, ut = (Nt) => {
        var _t, qt;
        return !!Nt && (Nt instanceof Element || Nt.nodeType === 1) && (((_t = Nt.closest) == null ? void 0 : _t.call(Nt, "[data-search-edit]")) || ((qt = Ir.current) == null ? void 0 : qt.contains(Nt)));
      };
      if (ut(mt) || ut(ze)) return;
      const gt = (Nt) => {
        var _t, qt;
        return !!Nt && (((_t = et.current) == null ? void 0 : _t.contains(Nt)) || ((qt = St.current) == null ? void 0 : qt.contains(Nt)));
      };
      !gt(mt) && !gt(ze) || (ve.preventDefault(), ve.stopImmediatePropagation(), bn.current());
    };
    return $.addEventListener("keydown", X, !0), () => $.removeEventListener("keydown", X, !0);
  }, [Lr]), de(() => {
    var X;
    if (!Q) return;
    const v = ((X = et.current) == null ? void 0 : X.ownerDocument) ?? K;
    if (!v) return;
    const $ = (Z) => {
      var ze, mt, ut, gt;
      if (un.current) return;
      const ve = ((ze = Z.composedPath) == null ? void 0 : ze.call(Z)[0]) ?? Z.target;
      !ve || typeof ve.nodeType != "number" || (mt = et.current) != null && mt.contains(ve) || (ut = St.current) != null && ut.contains(ve) || (gt = le == null ? void 0 : le.current) != null && gt.contains(ve) || je(!1);
    };
    return v.addEventListener("pointerdown", $, !0), () => v.removeEventListener("pointerdown", $, !0);
  }, [Q, je, K, le]);
  const Nn = ee((v) => {
    var $;
    if (!un.current && !(v.kind === "item" && qn(v.hit.item))) {
      if (v.kind === "item" ? Bt.current = v.hit.item.id : (v.kind === "group" || v.kind === "action") && (Bt.current = null), v.kind === "group") {
        if (Ie) {
          const X = ($ = I == null ? void 0 : I.groupToken) == null ? void 0 : $.call(I, v.group.key);
          if (X) {
            at.canToggle(X) && at.toggle(X);
            return;
          }
          const Z = t.filter((ve) => ve.group === v.group.key && ve.checkable !== !1 && Gt.has(ve.id) && !at.isDisabled(ve.id)).map((ve) => ve.id);
          Z.length && at.toggleGroup(Z);
          return;
        }
        f ? (f(v.group), m && je()) : Pe && Jt(v.group.key);
        return;
      }
      if (v.kind === "item") {
        if (Ie) {
          if (at.canToggle(v.hit.item.id)) {
            const X = Ae.findIndex((ve) => ve.row === v), Z = (ve) => {
              const ze = Ae[ve];
              return (ze == null ? void 0 : ze.row.kind) === "item" ? ze.row.hit.item.id : null;
            };
            Lt.current = X < 0 ? null : { up: Z(X - 1), down: Z(X + 1) }, at.toggle(v.hit.item.id), rt(-1, "keyboard");
          }
          return;
        }
        d(v.hit.item), m && je();
        return;
      }
      if (v.kind === "action") {
        const X = v.source === "leading" ? U : v.source === "footer" ? fe : J, Z = X == null ? void 0 : X[v.actionIndex];
        Z && Z.onClick(ce), m && je();
      }
    }
  }, [je, m, J, fe, Pe, qn, t, U, I, Ie, Ae, d, f, ce, at, rt, Jt, Gt]), pi = (v) => {
    if (Ae.length === 0) return;
    const $ = Lt.current, X = v === 1 ? $ == null ? void 0 : $.down : $ == null ? void 0 : $.up;
    if (X != null) {
      const mt = Ae.find(
        (ut) => ut.row.kind === "item" && ut.row.hit.item.id === X
      );
      if (mt) {
        Lt.current = null, rt(mt.index);
        return;
      }
    }
    let Z = De;
    if (Z < 0 && Bt.current) {
      const mt = Ae.find(
        (ut) => ut.row.kind === "item" && ut.row.hit.item.id === Bt.current
      );
      mt && (Z = mt.index);
    }
    const ve = Ae.findIndex((mt) => mt.index === Z), ze = ve < 0 ? 0 : (ve + v + Ae.length) % Ae.length;
    rt(Ae[ze].index);
  };
  Rs(be, () => ({
    moveHighlight: pi,
    activateHighlighted: () => {
      if (Xt.current) return !1;
      const v = De >= 0 ? z[De] : void 0;
      return v ? (Nn(v), rt(-1, "keyboard"), !0) : !1;
    },
    close: je,
    selectAll: () => {
      Ie && at.setAll(!0);
    },
    setSelection: (v) => {
      at.reset(v);
    },
    editHighlighted: () => {
      if (un.current) return !1;
      const v = Dn(De >= 0 ? z[De] : void 0);
      return v ? (ne(v.item.id), !0) : !1;
    },
    focusEditHighlighted: () => {
      const v = Dn(De >= 0 ? z[De] : void 0);
      return v ? Ne(v.item.id) : !1;
    },
    isEditing: () => !!un.current
  }), [z, De, Nn, je, Dn, ne, Ne]);
  const ha = (v) => {
    if (!un.current) {
      if (F && v.key === "F2" && Q) {
        if (sn(v)) return;
        v.preventDefault(), v.stopPropagation();
        const $ = Dn(De >= 0 ? z[De] : void 0);
        $ && Ne($.item.id);
        return;
      }
      if (F && v.key === "Enter" && v.altKey && Q) {
        if (sn(v)) return;
        v.preventDefault(), v.stopPropagation();
        const $ = Dn(De >= 0 ? z[De] : void 0);
        $ && ne($.item.id);
        return;
      }
      if (Ie && (v.metaKey || v.ctrlKey) && v.key.toLowerCase() === "a") {
        v.preventDefault(), v.stopPropagation(), at.setAll(!0);
        return;
      }
      if (v.key === "ArrowDown")
        v.preventDefault(), Q ? pi(1) : Ht();
      else if (v.key === "ArrowUp")
        v.preventDefault(), pi(-1);
      else if ((v.key === "ArrowRight" || v.key === "ArrowLeft") && b && Q && !ce.trim()) {
        const $ = z[De];
        if (($ == null ? void 0 : $.kind) === "group") {
          const X = _.has($.group.key);
          (v.key === "ArrowRight" || X) && (v.preventDefault(), Jt($.group.key));
        } else if (($ == null ? void 0 : $.kind) === "item" && v.key === "ArrowLeft" && $.hit.item.group) {
          v.preventDefault();
          const X = $.hit.item.group;
          _.has(X) && Jt(X);
          const Z = z.findIndex((ve) => ve.kind === "group" && ve.group.key === X);
          Z >= 0 && rt(Z);
        }
      } else if (v.key === "Enter") {
        if (v.preventDefault(), sn(v)) return;
        const $ = z[De] ?? z[0];
        $ && Nn($);
      } else v.key === "Escape" && (v.preventDefault(), je());
    }
  }, pa = (v) => {
    un.current || n === "expandable" && !Le || (Re(v), Q || te(!0));
  };
  de(() => {
    if (T) {
      const $ = ce.trim().toLowerCase();
      if (!$) {
        const Z = S ? ue.findIndex((ve) => ve.kind === "item" && ve.hit.item.id === S) : -1;
        rt(Z >= 0 ? Ye + Z : -1);
        return;
      }
      const X = ue.findIndex((Z) => Z.kind === "item" && Z.hit.item.label.toLowerCase().includes($));
      rt(X >= 0 ? Ye + X : -1);
      return;
    }
    if (H) {
      const $ = ce.trim().toLowerCase();
      if (!!$ && t.some((Z) => Z.id.toLowerCase() === $ || Z.label.toLowerCase() === $)) {
        rt(-1);
        return;
      }
      if (!Ie) {
        const Z = ue.findIndex((ve) => ve.kind === "item" && ve.hit.item.tone !== "create");
        if (Z >= 0) {
          rt(Ye + Z);
          return;
        }
      }
    }
    const v = ue.findIndex(($) => $.kind === "item");
    rt(v >= 0 ? Ye + v : Ye);
  }, [ce]), de(() => {
    if (!Q || ce.trim()) return;
    const v = S ? ue.findIndex(($) => $.kind === "item" && $.hit.item.id === S) : -1;
    rt(v >= 0 ? Ye + v : he ? Ye : -1);
  }, [Q]), ct(() => {
    Q && Fn.current();
  }, [Q]);
  const ma = (v) => /* @__PURE__ */ A("span", { className: "absolute right-1 top-1/2 -translate-y-1/2 flex items-center gap-0.5", children: [
    me == null ? void 0 : me.map(($) => /* @__PURE__ */ p(
      "button",
      {
        type: "button",
        "aria-label": $.label,
        title: $.label,
        tabIndex: Le ? 0 : -1,
        onMouseDown: (X) => X.preventDefault(),
        onClick: () => {
          $.onClick(ce, { close: je }), $.keepOpen || je();
        },
        style: { width: it.box, height: it.box },
        className: "flex items-center justify-center rounded text-zinc-400 hover:text-zinc-700",
        "data-search-field-action": $.key,
        children: /* @__PURE__ */ p(
          "span",
          {
            style: { width: it.icon, height: it.icon },
            className: "flex items-center justify-center [&>svg]:w-full [&>svg]:h-full",
            children: $.icon
          }
        )
      },
      $.key
    )),
    ce && /* @__PURE__ */ p(
      "button",
      {
        type: "button",
        "aria-label": "Clear search",
        tabIndex: Le ? 0 : -1,
        onMouseDown: ($) => $.preventDefault(),
        onClick: v,
        style: { width: it.box, height: it.box },
        className: "ui-icon-btn flex items-center justify-center rounded",
        children: /* @__PURE__ */ p(Tr, { size: it.icon })
      }
    )
  ] }), ga = i === void 0 ? /* @__PURE__ */ p(Si, { className: "w-3.5 h-3.5" }) : i, ya = o === void 0 ? ga : o, Ui = ya ? /* @__PURE__ */ p(
    "span",
    {
      "data-search-field-icon": !0,
      className: "ui-icon absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none flex items-center justify-center [&>svg]:w-full [&>svg]:h-full",
      style: { width: it.icon, height: it.icon },
      children: ya
    }
  ) : null, qu = /* @__PURE__ */ A("div", { className: "relative w-full", children: [
    Ui,
    /* @__PURE__ */ p(
      "input",
      {
        ref: dt,
        value: ce,
        "data-search-input": !0,
        role: "combobox",
        "aria-expanded": Q && !tn,
        "aria-controls": `${Ce}-listbox`,
        "aria-activedescendant": tn ? void 0 : bt,
        "aria-autocomplete": "list",
        "aria-keyshortcuts": F ? "Alt+Enter F2" : void 0,
        onChange: (v) => pa(v.target.value),
        onFocus: () => {
          g && Ht();
        },
        onClick: () => {
          g && Ht();
        },
        onKeyDown: ha,
        placeholder: l,
        style: { paddingRight: Ut },
        className: `${Jn("sm")} w-full ${Ui ? "pl-8" : ""}`
      }
    ),
    ma(() => {
      Re(""), Q || Ht();
    })
  ] }), Vu = /* @__PURE__ */ A("div", { className: "absolute inset-0", children: [
    Ui,
    /* @__PURE__ */ p(
      "input",
      {
        ref: dt,
        value: ce,
        "data-search-input": !0,
        role: "combobox",
        "aria-expanded": Q && !tn,
        "aria-controls": `${Ce}-listbox`,
        "aria-activedescendant": tn ? void 0 : bt,
        "aria-autocomplete": "list",
        "aria-keyshortcuts": F ? "Alt+Enter F2" : void 0,
        onChange: (v) => pa(v.target.value),
        onFocus: () => {
          g && Le && Ht();
        },
        onClick: () => {
          g && Le && Ht();
        },
        onKeyDown: ha,
        placeholder: l,
        tabIndex: Le ? 0 : -1,
        style: { paddingRight: Ut },
        className: `${Jn("sm")} h-full w-full ${Ui ? "pl-8" : ""}`
      }
    ),
    ma(() => {
      Re(""), !Q && Le && Ht();
    })
  ] });
  de(() => {
    if (!Q || Xt.current) return;
    const v = St.current;
    Qn(
      v == null ? void 0 : v.querySelector(`[data-search-row="${De}"]`),
      "nearest",
      (v == null ? void 0 : v.querySelector("[data-search-scroller]")) ?? null
    );
  }, [Q, De]);
  const Vo = N(ue);
  Vo.current = ue;
  const va = N(S);
  va.current = S;
  const ba = N(I == null ? void 0 : I.selectedIds);
  ba.current = I == null ? void 0 : I.selectedIds, ct(() => {
    if (!Q || !ft.current || !Ge) return;
    const v = St.current;
    if (!v) return;
    const $ = S ? [S] : [...(I == null ? void 0 : I.selectedIds) ?? []];
    if (!$.length) {
      ft.current = !1;
      return;
    }
    const X = new Set($), Z = ue.findIndex((ze) => ze.kind === "item" && X.has(ze.hit.item.id));
    if (Z < 0) {
      ft.current = !1;
      return;
    }
    const ve = v.querySelector(`[data-search-row="${Ye + Z}"]`);
    ve && (Qn(ve, "center", v.querySelector("[data-search-scroller]") ?? null), ft.current = !1);
  }, [Q, _, ue, S, I == null ? void 0 : I.selectedIds, Ge, Ye]), ct(() => {
    Ge && He(!1);
  }, [Ge]);
  const xa = ql({
    open: Q,
    block: "center",
    ready: mn.ready,
    scroller: () => {
      var v;
      return ((v = St.current) == null ? void 0 : v.querySelector("[data-search-scroller]")) ?? null;
    },
    row: () => {
      var X;
      let v = -1;
      const $ = va.current;
      if ($)
        v = Vo.current.findIndex((Z) => Z.kind === "item" && Z.hit.item.id === $);
      else {
        const Z = ba.current;
        if (Z && Z.length) {
          const ve = new Set(Z);
          v = Vo.current.findIndex((ze) => ze.kind === "item" && ve.has(ze.hit.item.id));
        }
      }
      return v < 0 ? null : ((X = St.current) == null ? void 0 : X.querySelector(`[data-search-row="${v}"]`)) ?? null;
    }
  }), Yo = (v, $, X = !1) => {
    const Z = De === $, ve = !Ie && S !== void 0 && v.hit.item.id === S, ze = Ie ? at.isSelected(v.hit.item.id) : ve, mt = qn(v.hit.item), ut = Ie && !at.canToggle(v.hit.item.id), gt = v.hit.item.tone === "create" ? P === "light" ? { background: Z ? "#d1fae5" : "#ecfdf5", color: Z ? "#065f46" : "#047857" } : { background: Z ? "rgba(6, 95, 70, 0.7)" : "rgba(6, 78, 59, 0.4)", color: Z ? "#d1fae5" : "#6ee7b7" } : void 0, _t = !!F && v.hit.item.tone !== "create" && v.hit.item.checkable !== !1 && !mt ? /* @__PURE__ */ p(
      "span",
      {
        "data-search-edit-slot": !0,
        "aria-hidden": "true",
        className: "pointer-events-none inline-flex shrink-0",
        style: { width: tt, height: tt }
      }
    ) : void 0;
    return /* @__PURE__ */ A(
      "button",
      {
        type: "button",
        role: "option",
        id: `${Ce}-opt-${$}`,
        "aria-selected": ze,
        "aria-disabled": mt || ut ? !0 : void 0,
        tabIndex: -1,
        "data-search-item": v.hit.item.id,
        "data-search-row": $,
        "data-search-create": v.hit.item.tone === "create" ? "" : void 0,
        onMouseDown: (qt) => qt.preventDefault(),
        onPointerMove: (qt) => Wt($, qt),
        onClick: () => Nn(v),
        style: { ...st, ...X ? Je : null, ...v.hit.item.rowStyle, ...gt },
        className: `w-full text-left rounded flex items-center gap-2 outline-none cursor-pointer select-none ${Ee.itemDefault} ${v.hit.item.rowClassName ?? ""} ${ve ? "ui-item-selected" : ""} ${Z ? "ui-item-highlighted" : ""} ${mt ? "opacity-30 pointer-events-none" : ut ? "opacity-50" : ""}`,
        children: [
          Ie && v.hit.item.checkable !== !1 && /* @__PURE__ */ p(So, { checked: ze, disabled: mt || ut, indicator: I == null ? void 0 : I.indicator }),
          Te ? /* @__PURE__ */ A(Tt, { children: [
            /* @__PURE__ */ p("span", { className: "flex min-w-0 flex-1 items-center gap-2", children: Te(v.hit.item, { checked: ze, disabled: mt }) }),
            _t
          ] }) : /* @__PURE__ */ A(Tt, { children: [
            v.hit.item.icon && /* @__PURE__ */ p("span", { className: `${Ee.icon} shrink-0`, children: v.hit.item.icon }),
            /* @__PURE__ */ p("span", { className: "flex-1 truncate", children: v.hit.item.label }),
            _t,
            (v.hit.detail || v.hit.item.detail) && /* @__PURE__ */ p("span", { className: "shrink-0 max-w-[55%] truncate text-[10px] text-zinc-400", children: v.hit.detail || v.hit.item.detail }),
            ve && /* @__PURE__ */ p(ur, { className: "ui-icon w-3.5 h-3.5 shrink-0", "aria-hidden": !0 })
          ] })
        ]
      },
      `item:${v.hit.item.id}`
    );
  }, Yu = (v, $) => {
    var ka;
    const X = _.has(v.group.key), Z = b && !ce.trim(), ve = Pe, ze = ve && De === $, mt = Ie ? t.filter((At) => At.group === v.group.key && Gt.has(At.id) && At.checkable !== !1) : [], ut = mt.filter((At) => !at.isDisabled(At.id)).map((At) => At.id), gt = Ie ? (ka = I == null ? void 0 : I.groupToken) == null ? void 0 : ka.call(I, v.group.key) : void 0, Nt = !!gt && at.isSelected(gt), _t = Nt ? "all" : ut.length > 0 ? at.groupState(ut) : "none", qt = Nt ? mt.length : mt.reduce((At, Gu) => At + (at.isSelected(Gu.id) ? 1 : 0), 0), Yn = Ie && /* @__PURE__ */ p(
      "button",
      {
        type: "button",
        tabIndex: -1,
        "aria-label": `Select all ${v.group.label}`,
        onMouseDown: (At) => At.preventDefault(),
        onClick: (At) => {
          At.stopPropagation(), gt ? at.toggle(gt) : ut.length && at.toggleGroup(ut);
        },
        className: `shrink-0 flex items-center justify-center rounded ${gt || ut.length ? "cursor-pointer" : "cursor-not-allowed"}`,
        children: /* @__PURE__ */ p(
          So,
          {
            checked: _t === "all",
            indeterminate: _t === "some",
            disabled: !gt && ut.length === 0,
            indicator: I == null ? void 0 : I.indicator
          }
        )
      }
    ), Mn = Ie ? /* @__PURE__ */ A("span", { className: `shrink-0 tabular-nums text-[10px] ${ve ? "text-[color:var(--ui-text-faint)]" : "opacity-70"}`, children: [
      qt,
      "/",
      mt.length
    ] }) : v.group.count !== void 0 && /* @__PURE__ */ p("span", { className: `shrink-0 tabular-nums ${ve ? "text-[10px] text-[color:var(--ui-text-faint)]" : "opacity-70"}`, children: v.group.count });
    return ve ? /* @__PURE__ */ p("div", { "data-sticky-header": !0, children: /* @__PURE__ */ A(
      "div",
      {
        role: "option",
        id: `${Ce}-opt-${$}`,
        "aria-selected": !1,
        "aria-expanded": Z ? X : void 0,
        "data-search-group": v.group.key,
        "data-search-row": $,
        onMouseDown: (At) => At.preventDefault(),
        onPointerMove: (At) => Wt($, At),
        onClick: () => {
          Z && Jt(v.group.key);
        },
        style: st,
        className: `w-full rounded flex items-center gap-1 outline-none select-none font-medium ${Ee.itemDefault} ${ze ? "ui-item-highlighted" : ""}`,
        children: [
          Yn,
          /* @__PURE__ */ A(
            "button",
            {
              type: "button",
              tabIndex: -1,
              onMouseDown: (At) => At.preventDefault(),
              onClick: (At) => {
                At.stopPropagation(), Nn(v);
              },
              className: "flex w-auto min-w-0 max-w-full cursor-pointer items-center gap-2 text-left",
              children: [
                v.group.icon && /* @__PURE__ */ p("span", { className: `${Ee.icon} shrink-0`, children: v.group.icon }),
                /* @__PURE__ */ p("span", { className: "truncate", children: v.group.label })
              ]
            }
          ),
          /* @__PURE__ */ p("span", { className: "min-w-0 flex-1" }),
          Mn,
          Z && /* @__PURE__ */ p(
            "button",
            {
              type: "button",
              tabIndex: -1,
              "aria-label": `${X ? "Collapse" : "Expand"} ${v.group.label}`,
              "aria-expanded": X,
              onMouseDown: (At) => At.preventDefault(),
              onClick: (At) => {
                At.stopPropagation(), Jt(v.group.key);
              },
              style: { width: it.box, height: it.box },
              className: "shrink-0 flex cursor-pointer items-center justify-center rounded text-[color:var(--ui-text-muted)] hover:text-[color:var(--ui-text)]",
              children: /* @__PURE__ */ p(
                Ln,
                {
                  size: it.icon,
                  className: `transition-transform duration-200 ${X ? "rotate-180" : ""}`
                }
              )
            }
          )
        ]
      }
    ) }, `group:${v.group.key}`) : /* @__PURE__ */ p("div", { "data-sticky-header": !0, children: /* @__PURE__ */ A(
      "div",
      {
        role: "presentation",
        "data-search-group": v.group.key,
        "data-search-row": $,
        style: Be,
        className: "w-full flex items-center gap-2 select-none font-semibold uppercase tracking-wider ui-label",
        children: [
          Yn,
          v.group.icon && /* @__PURE__ */ p("span", { className: `${Ee.icon} shrink-0`, children: v.group.icon }),
          /* @__PURE__ */ p("span", { className: "flex-1 truncate", children: v.group.label }),
          Mn
        ]
      }
    ) }, `group:${v.group.key}`);
  }, Uo = (v, $) => {
    var ve;
    const X = De === $, Z = v.source === "leading" ? U : v.source === "footer" ? fe : J;
    return /* @__PURE__ */ A(
      "button",
      {
        type: "button",
        role: "option",
        id: `${Ce}-opt-${$}`,
        "aria-selected": !1,
        tabIndex: -1,
        "data-search-action": v.source || "empty",
        "data-search-row": $,
        onMouseDown: (ze) => ze.preventDefault(),
        onPointerMove: (ze) => Wt($, ze),
        onClick: () => Nn(v),
        style: st,
        className: `w-full text-left rounded flex items-center gap-2 outline-none cursor-pointer select-none ${Ee.itemDefault} ${X ? "ui-item-highlighted" : ""}`,
        children: [
          /* @__PURE__ */ p("span", { className: `${Ee.icon} shrink-0`, children: ((ve = Z == null ? void 0 : Z[v.actionIndex]) == null ? void 0 : ve.icon) || /* @__PURE__ */ p(Lo, { className: "w-3.5 h-3.5" }) }),
          /* @__PURE__ */ p("span", { className: "flex-1 truncate", children: v.label })
        ]
      },
      `${v.source || "empty"}:${v.actionIndex}`
    );
  }, Uu = () => /* @__PURE__ */ p("div", { className: "px-3 py-3 text-center", "data-search-empty": !0, children: G ? G({ query: ce, close: je }) : /* @__PURE__ */ A(Tt, { children: [
    /* @__PURE__ */ p("div", { className: "mx-auto mb-1.5 flex h-7 w-7 items-center justify-center rounded-full bg-zinc-100 text-zinc-400", children: /* @__PURE__ */ p(Si, { className: "w-3.5 h-3.5" }) }),
    /* @__PURE__ */ p("div", { className: "text-xs font-medium text-zinc-500", children: V || `No matches for “${ce.trim()}”` }),
    /* @__PURE__ */ p("div", { className: "mt-0.5 text-[10px] text-zinc-400", children: W || "Try a name, phone number, board ID or category." })
  ] }) }, "__empty"), Gi = [];
  for (let v = 0; v < ue.length; v++) {
    const $ = ue[v];
    if ($.kind === "group") {
      const X = [];
      let Z = v + 1;
      for (; Z < ue.length && ue[Z].kind === "item" && ue[Z].hit.item.group === $.group.key; )
        X.push({ row: ue[Z], index: Z }), Z++;
      Gi.push({ group: $, index: v, items: X }), v = Z - 1;
    } else $.kind === "item" ? Gi.push({ row: $, index: v }) : Gi.push({ row: $, index: v });
  }
  const wa = F && !tn && Zn.length > 0, Go = Q || $n ? Pi(
    /* @__PURE__ */ A(
      "div",
      {
        ref: L,
        id: `${Ce}-panel`,
        "data-search-panel": !0,
        "data-theme": P,
        "data-search-editing": tn ? "" : void 0,
        "aria-hidden": tn ? !0 : void 0,
        inert: tn ? !0 : void 0,
        onPointerEnter: xa.engage,
        onPointerDown: (v) => {
          v.stopPropagation(), xa.engage();
        },
        onMouseDown: (v) => v.stopPropagation(),
        onClick: (v) => v.stopPropagation(),
        onTransitionEnd: (v) => {
          v.target instanceof Element && v.target.matches("[data-search-group-items]") && er();
        },
        onPointerLeave: () => {
          Xt.current && rt(-1, "pointer");
        },
        className: "click-outside-ignore ui-menu rounded-lg shadow-xl z-[200] p-1 flex flex-col select-none min-w-0 overflow-hidden pointer-events-auto",
        style: {
          position: "fixed",
          left: mn.left,
          top: mn.top,
          width: E ?? (n === "expandable" ? D : On || void 0),
          minWidth: w,
          maxHeight: mn.maxH,
          visibility: mn.ready && !tn ? "visible" : "hidden"
        },
        children: [
          /* @__PURE__ */ A(
            "div",
            {
              id: `${Ce}-listbox`,
              role: "listbox",
              "aria-label": l,
              "aria-multiselectable": Ie ? !0 : void 0,
              className: "flex min-h-0 flex-1 flex-col overflow-hidden",
              children: [
                yt && /* @__PURE__ */ A("div", { className: "shrink-0 pb-1", children: [
                  qe.map((v, $) => Uo(v, $)),
                  ue.length > 0 && /* @__PURE__ */ p("div", { className: Ee.separator })
                ] }),
                /* @__PURE__ */ A("div", { "data-search-scroller": !0, className: "overflow-y-auto scrollbar-custom flex flex-col min-h-0", children: [
                  ue.length === 0 && /* @__PURE__ */ p("div", { className: "px-3 py-3 text-xs text-zinc-400", "data-search-empty": !0, children: G ? G({ query: ce, close: je }) : /* @__PURE__ */ p(Tt, { children: "Type to search…" }) }),
                  Gi.map((v) => {
                    if (v.group) {
                      const Z = _.has(v.group.group.key), ve = v.items || [];
                      return /* @__PURE__ */ A(Mt.Fragment, { children: [
                        Yu(v.group, Ye + v.index),
                        Ct && /* @__PURE__ */ p(
                          "div",
                          {
                            "data-search-group-items": v.group.group.key,
                            "aria-hidden": !Z,
                            className: "motion-reduce:transition-none",
                            style: {
                              display: "grid",
                              gridTemplateRows: Z ? "1fr" : "0fr",
                              opacity: Z ? 1 : 0,
                              transition: Ge ? "none" : "grid-template-rows 220ms cubic-bezier(0.32, 0.72, 0, 1), opacity 150ms ease"
                            },
                            children: /* @__PURE__ */ p("div", { className: "overflow-hidden flex flex-col", children: ve.map((ze) => Yo(ze.row, Ye + ze.index, !0)) })
                          }
                        ),
                        !Ct && ve.map((ze) => Yo(ze.row, Ye + ze.index, !0))
                      ] }, `group:${v.group.group.key}`);
                    }
                    const $ = v.row, X = Ye + v.index;
                    return $.kind === "empty" ? Uu() : $.kind === "action" ? Uo($, X) : $.kind === "item" ? Yo($, X) : null;
                  })
                ] }),
                Ve.length > 0 && /* @__PURE__ */ A("div", { className: "shrink-0", children: [
                  /* @__PURE__ */ p("div", { className: Ee.separator }),
                  Ve.map((v, $) => Uo(v, Ye + ue.length + $))
                ] }),
                Ie && (I == null ? void 0 : I.footer) !== !1 && /* @__PURE__ */ p(
                  Ql,
                  {
                    count: at.count,
                    max: I == null ? void 0 : I.max,
                    hiddenCount: (I == null ? void 0 : I.hiddenNote) === !1 ? 0 : at.hiddenCount,
                    clear: (I == null ? void 0 : I.clear) !== !1,
                    theme: P,
                    onClear: at.clear,
                    hero: (I == null ? void 0 : I.mode) === "live" ? void 0 : {
                      label: qo,
                      onClick: () => {
                        at.commit(), je();
                      },
                      disabled: at.count === 0
                    }
                  }
                )
              ]
            }
          ),
          wa && /* @__PURE__ */ p(
            "div",
            {
              "data-search-edit-hint": !0,
              className: "shrink-0 border-t border-[color:var(--ui-border)] px-2 pt-1 pb-0.5 text-[10px] text-[color:var(--ui-text-muted)]",
              children: "Alt+Enter edit · F2 actions"
            }
          ),
          wa && /* @__PURE__ */ p(
            "div",
            {
              ref: Ir,
              "data-search-edit-layer": !0,
              className: "pointer-events-none absolute inset-0 z-10",
              style: Wn ? { clipPath: `inset(${Wn.top}px ${Wn.right}px ${Wn.bottom}px ${Wn.left}px)` } : void 0,
              children: Pr.map(({ item: v, action: $ }) => {
                const X = dn[v.id];
                return X ? /* @__PURE__ */ p(
                  oy,
                  {
                    itemId: v.id,
                    label: $.label,
                    box: tt,
                    iconSize: Rt,
                    tabIndex: ot ? 0 : -1,
                    buttonRef: (Z) => {
                      Z ? fi.current.set(v.id, Z) : fi.current.delete(v.id);
                    },
                    style: { position: "absolute", top: X.top, left: X.left, width: Math.max(X.width, tt), height: Math.max(X.height, tt) },
                    onActivate: () => ne(v.id),
                    onEscape: Qe,
                    onTab: Ze
                  },
                  v.id
                ) : null;
              })
            }
          )
        ]
      }
    ),
    ke ?? oe ?? (K == null ? void 0 : K.body) ?? document.body
  ) : null;
  return Me ? /* @__PURE__ */ A(Tt, { children: [
    /* @__PURE__ */ p("div", { ref: et, "data-search-menu": !0, "data-mode": "hidden", className: "hidden", "aria-hidden": !0 }),
    Go
  ] }) : n === "inline" ? /* @__PURE__ */ A("div", { ref: et, "data-search-menu": !0, "data-mode": n, className: "relative inline-flex", style: { width: "100%" }, children: [
    qu,
    Go
  ] }) : /* @__PURE__ */ p(
    aa,
    {
      expanded: Le,
      collapsedWidth: M,
      expandedWidth: D,
      rootRef: et,
      "data-search-menu": !0,
      "data-mode": n,
      trigger: Se ? Se({ open: Q, expanded: Le, toggle: Ht }) : /* @__PURE__ */ p(
        jt,
        {
          ref: pn,
          type: "button",
          variant: s,
          size: "minimal",
          theme: P === "dark" ? "dark" : "light",
          icon: ga,
          onClick: Ht,
          className: `w-full justify-start ${Le ? "pointer-events-none" : ""} ${a ?? ""}`,
          tabIndex: Le ? -1 : 0,
          "data-search-trigger": !0,
          children: /* @__PURE__ */ p("span", { className: "min-w-0 truncate", children: r })
        }
      ),
      field: /* @__PURE__ */ A(Tt, { children: [
        Vu,
        Go
      ] })
    }
  );
}
function lr(t, e = "id") {
  return e === "label" ? t.label : t.id;
}
function Tu(t, e, n = "id") {
  const r = e.find((i) => lr(i, n) === t);
  return (r == null ? void 0 : r.label) || t;
}
function sy(t) {
  return t.split(",").map((e) => e.trim()).filter(Boolean);
}
function Ms(t) {
  const e = t.split(",");
  return (e[e.length - 1] || "").trim();
}
function gr(t, e, n = "id") {
  const r = t.trim();
  if (!r) return "";
  const i = e.find((a) => lr(a, n) === r);
  if (i) return lr(i, n);
  const o = r.toLowerCase(), s = e.find((a) => a.label.toLowerCase() === o);
  return s ? lr(s, n) : r;
}
function ul(t, e, n = "id") {
  const r = /* @__PURE__ */ new Set(), i = [];
  for (const o of sy(t)) {
    const s = gr(o, e, n);
    !s || r.has(s) || (r.add(s), i.push(s));
  }
  return i;
}
function ay(t, e, n, r, i) {
  if (i) return ul(t, e, n);
  const o = new Set(e.map((a) => lr(a, n))), s = ul(t, e, n).filter((a) => o.has(a));
  return s.length === 0 && t.trim() !== "" ? [...r] : s;
}
function ly(t, e, n = "id") {
  const r = t.split(",").map((a) => a.trim()).filter(Boolean), i = t.trimEnd().endsWith(",") ? r : r.slice(0, -1), o = /* @__PURE__ */ new Set(), s = [];
  for (const a of i) {
    const l = gr(a, e, n);
    !l || o.has(l) || (o.add(l), s.push(l));
  }
  return s;
}
function cy(t, e, n, r) {
  const i = e.split(",").map((f) => f.trim());
  if (i.filter(Boolean).length !== n.length)
    return { keys: [], query: Ms(t), usable: !1 };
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
function uy(t, e, n = "id") {
  const r = t.trim();
  if (!r) return !0;
  const i = r.toLowerCase();
  return e.some((o) => lr(o, n).toLowerCase() === i || o.label.toLowerCase() === i);
}
function dy(t, e, n = "id") {
  const r = new Set(e.map((i) => lr(i, n)));
  return t.filter((i) => !r.has(i));
}
function dl(t, e, n, r, i) {
  return i ? i([...t], [...e]) : r === "count" ? t.length ? `${t.length} selected` : "" : r === "chips" ? "" : t.map((o) => Tu(o, e, n)).join(", ");
}
const fy = () => {
};
function Rb({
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
  inputReadOnly: k = !1,
  disabled: S = !1,
  autoFocus: C = !1,
  defaultOpen: M = !1,
  selectAllOnOpen: D = !0,
  uppercase: E = !1,
  allowFreeText: w = !0,
  theme: T,
  className: R = "",
  style: P,
  panelWidth: q,
  panelMinWidth: V,
  initialQuery: W,
  keepAllRows: G = !1,
  maxMenuHeight: J,
  portalTarget: U,
  autoGrow: se = !1,
  skipComma: fe = !1,
  collapsedWidth: me = 140,
  expandedWidth: I = 280,
  createLabel: Oe,
  onCreateItem: Ke,
  onExit: Me,
  onEscape: le,
  onTabExit: ke,
  loadItems: Se,
  emptyTitle: Te,
  emptyHint: F,
  sortItems: Y,
  max: j,
  disabledIds: he,
  indicator: be,
  browse: Fe,
  groupToken: Ce
}) {
  const O = en(), xe = T ?? (O == null ? void 0 : O.mode) ?? "light", ce = kt(), Re = ee((B) => lr(B, i), [i]), H = We(() => n.map(Re), [n, Re]), ie = We(() => new Map(n.map((B) => [Re(B), B])), [n, Re]), ye = ee((B) => Tu(B, n, i), [n, i]), Q = We(() => new Set([...g ?? []].map((B) => B.toLowerCase())), [g]), [te, Le] = ae(!1), [nt, Ue] = ae(""), [_e, _] = ae(() => W ?? ""), [ge, Ge] = ae(_e), [He, De] = ae(() => [...t]), [an, Pt] = ae(null), [Xt, Bt] = ae(!1), Lt = N(null), rt = N(null), Wt = N(null), et = N(null), dt = N(null), pn = N(t.join("\0")), St = N(!1), Qt = N(/* @__PURE__ */ new Set()), lt = N(!1), K = N(!1), oe = N(!1), Ee = N(!1), st = N(0), Je = N(""), Be = N([...t]), it = t.join("\0"), ht = N(!1), tt = N(null), Rt = N(null), It = N(null), Ut = N(""), [mn, kn] = ae(0), [On, Sn] = ae(!1), $n = N(n);
  $n.current = n;
  const jn = N(ge);
  jn.current = ge;
  const L = !!f && i === "id", we = We(() => /* @__PURE__ */ new Set([
    ...he ?? [],
    ...n.filter((B) => B.disabled).map((B) => Re(B))
  ]), [he, n, Re]), ue = ee((B, ne) => {
    const Ne = new Set(ne), Qe = [], Ze = /* @__PURE__ */ new Set();
    for (const ft of B)
      !ft || Ze.has(ft) || (Ze.add(ft), Qe.push(ft));
    let je = j === void 0 ? 1 / 0 : Math.max(0, j - Qe.filter((ft) => Ne.has(ft)).length);
    const Et = [];
    for (const ft of Qe) {
      if (Ne.has(ft)) {
        Et.push(ft);
        continue;
      }
      we.has(ft) || je <= 0 || (je -= 1, Et.push(ft));
    }
    return Et;
  }, [j, we]), qe = ee((B) => B ? t.includes(B) ? !0 : !(we.has(B) || j !== void 0 && t.length >= j) : !1, [t, we, j]), Ve = We(
    () => dl(t, n, i, a, l),
    [t, n, i, a, l]
  ), Xe = ee((B) => {
    if (c) return c([...B], n);
    if (o === "single") return B[0] ? ye(B[0]) : "";
    const ne = B.map(ye).join(", ");
    return fe ? ne : B.length ? `${ne}, ` : "";
  }, [c, n, o, ye, fe]), yt = ee((B) => {
    if (B) {
      ht.current = !0;
      const ne = Je.current;
      let Ne = "";
      if (o === "multiple") {
        if (Rt.current === ne && It.current)
          Ne = Ut.current.trim();
        else if (ne.trim() && !ne.trimEnd().endsWith(",")) {
          const Ze = Ms(ne), je = gr(Ze, $n.current, i);
          Be.current.includes(je) || (Ne = Ze);
        }
      }
      const Qe = o === "single" && Be.current[0] ? Xe([Be.current[0]]) : null;
      tt.current = {
        liveQuery: Ne,
        previousText: ne,
        previousSingleDisplay: Qe,
        previousSingleQuery: o === "single" ? jn.current : ""
      };
    } else
      ht.current = !1, Sn(!1), kn((ne) => ne + 1);
    B && Sn(!0);
  }, [o, i, Xe]), Ye = We(
    () => n.map((B) => `${Re(B)}${B.label}`).join("\0"),
    [n, Re]
  );
  de(() => {
    const B = tt.current;
    if (!(!B || ht.current || !te))
      if (o === "multiple") {
        const ne = gn(Be.current, H), Ne = ne.length ? Xe(ne) : "", Qe = ty(Ne, B.liveQuery, fe);
        Qe !== Je.current && (Je.current = Qe, Ue(Qe)), Qe === Je.current && (Rt.current = Qe, It.current = ne, Ut.current = B.liveQuery), Qe !== B.previousText && (tt.current = null);
      } else {
        const ne = Be.current[0];
        if (!ne || B.previousSingleDisplay === null) return;
        const Ne = Xe([ne]);
        Je.current === B.previousSingleDisplay && (Ne !== Je.current && (Je.current = Ne, Ue(Ne), B.previousSingleQuery.trim() && Ge(Ne), tt.current = null), Rt.current = Ne, It.current = [ne], Ut.current = "");
      }
  }, [Ye, mn, te, o, H, Xe, fe]), de(() => {
    te || (De([...t]), Be.current = [...t], pn.current = it);
  }, [it, te]);
  const z = ee(() => {
    if (te || x || S) return;
    St.current = !1, tt.current = null, lt.current = !0;
    const B = Xe(t);
    Je.current = B, Be.current = [...t], De([...t]), Ue(B), Rt.current = B, It.current = [...t], Ut.current = "", Ge(_e), _(""), Le(!0);
  }, [te, x, S, t, Xe, _e]);
  ct(() => {
    if (!te) return;
    const B = Lt.current ?? rt.current;
    B && (B.focus(), (B instanceof HTMLInputElement || B instanceof HTMLTextAreaElement) && (o === "single" && D ? B.setSelectionRange(0, B.value.length) : B.setSelectionRange(B.value.length, B.value.length)));
  }, [te]), ct(() => {
    if (!Ee.current) return;
    Ee.current = !1;
    const B = Lt.current;
    B && (B.focus(), B.setSelectionRange(B.value.length, B.value.length));
  }, [nt]), ct(() => {
    if (te) {
      oe.current = !1;
      return;
    }
    oe.current && (oe.current = !1, s === "morph" && Cu(Wt.current) && Nu(Wt.current, rt.current));
  }, [te, s]), de(() => {
    (M || C) && z();
  }, []);
  const Pe = o === "single" ? ge : Ms(nt), Ae = Se ? an ?? [] : n, Ct = We(
    () => Y ? Y(Ae, He) : Ae,
    [Ae, Y, He]
  ), bt = E ? Pe.trim().toUpperCase() : Pe.trim(), Ie = !!Ke && w && !Xt && !!bt && !uy(bt, Ae, i);
  de(() => {
    if (!Se || !te) return;
    const B = Pe.trim();
    if (!B) {
      Pt(null), Bt(!1);
      return;
    }
    Bt(!0);
    const ne = ++st.current, Ne = setTimeout(() => {
      Se(B).then((Qe) => {
        st.current === ne && (Pt(Qe), Bt(!1));
      }).catch(() => {
        st.current === ne && (Pt([]), Bt(!1));
      });
    }, 400);
    return () => clearTimeout(Ne);
  }, [Se, te, Pe]);
  const zt = We(() => {
    const B = Ct.filter((ne) => !ne.hidden).map((ne) => ({
      id: Re(ne),
      label: ne.label,
      group: ne.group,
      detail: ne.detail,
      icon: ne.icon,
      disabled: !!ne.disabled || !!(he != null && he.includes(Re(ne))),
      fields: ne.fields,
      keywords: ne.keywords,
      rowClassName: ne.rowClassName,
      rowStyle: ne.rowStyle
    }));
    return Ie && B.unshift({
      id: bt,
      label: Oe ? Oe(bt) : `Add “${bt}”…`,
      keywords: bt,
      checkable: !1,
      tone: "create",
      pinned: !0
    }), B;
  }, [Ct, Re, he, Ie, bt, Oe]), vt = ee((B) => {
    const ne = B.join("\0");
    if (ne !== pn.current) {
      if (rr(B, t)) {
        pn.current = ne;
        return;
      }
      if (pn.current = ne, e(B), Ke)
        for (const Ne of dy(B, n, i))
          Qt.current.has(Ne) || (Qt.current.add(Ne), Ke(Ne));
    }
  }, [t, e, Ke, n, i]), Gt = ee((B, ne) => {
    !ne || !Ke || !w || n.some((Ne) => Re(Ne) === B) || Qt.current.has(B) || (Qt.current.add(B), Ke(B));
  }, [Ke, w, n, Re]), Kt = ee((B = !0, ne = !1) => {
    if (ht.current || !lt.current || (tt.current = null, ne && s === "morph" && (oe.current = !0), lt.current = !1, x || S)) return;
    if (St.current) {
      St.current = !1;
      return;
    }
    const Ne = Je.current, Qe = E ? Ne.toUpperCase() : Ne, Ze = new Set(H), je = Rt.current === Ne && !!It.current, Et = o === "single" ? (() => {
      if (je && It.current) {
        const Ht = It.current[0] ?? "";
        return Ht ? !w && !Ze.has(Ht) || !qe(Ht) ? t : [Ht] : w ? [] : t;
      }
      const ft = Qe.trim();
      if (!ft) return w ? [] : t;
      const Jt = gr(ft, n, i);
      return !w && !Ze.has(Jt) || !qe(Jt) ? t : [Jt];
    })() : (() => {
      if (je && It.current) {
        const ft = It.current, Jt = [...ft], Ht = Ut.current.trim();
        if (Ht) {
          const Nn = gr(Ht, n, i);
          Nn && Jt.push(Nn);
        }
        const bn = Array.from(new Set(Jt.filter(Boolean)));
        let Lr = gn(bn, H);
        if (!w) {
          const Nn = Lr.filter((pi) => Ze.has(pi));
          if (Nn.length === 0 && Qe.trim() !== "" && bn.length > 0) return [...t];
          Lr = Nn;
        }
        return ue(Lr, ft);
      }
      return ue(
        gn(
          ay(Qe, n, i, t, w),
          H
        ),
        t
      );
    })();
    Rt.current = null, It.current = null, Ut.current = "", Be.current = Et, De(Et), Ge(""), Le(!1), vt(Et), B && !K.current && (Me == null || Me());
  }, [x, S, o, n, i, H, w, t, vt, Me, s, ue, qe, E]), at = ee((B) => {
    ht.current || (Le(B), B || Kt());
  }, [Kt]), Fn = ee(() => {
    if (ht.current) return;
    tt.current = null, s === "morph" && te && (oe.current = !0), St.current = !0, lt.current = !1;
    const B = Xe(t);
    Je.current = B, Be.current = [...t], De([...t]), Ue(B), Rt.current = B, It.current = [...t], Ut.current = "", Ge(""), Le(!1), le == null || le();
  }, [t, Xe, le, s, te]);
  de(() => {
    var Qe;
    if (!te) return;
    const B = ((Qe = Wt.current) == null ? void 0 : Qe.ownerDocument) ?? document, ne = B.defaultView;
    if (!ne) return;
    const Ne = (Ze) => {
      var ft, Jt;
      if (Ze.key !== "Escape" || ht.current) return;
      const je = B.activeElement, Et = Ze.target;
      (ft = je == null ? void 0 : je.closest) != null && ft.call(je, "[data-search-edit]") || (Jt = Et == null ? void 0 : Et.closest) != null && Jt.call(Et, "[data-search-edit]") || (Ze.preventDefault(), Ze.stopImmediatePropagation(), Fn());
    };
    return ne.addEventListener("keydown", Ne, !0), () => ne.removeEventListener("keydown", Ne, !0);
  }, [te, Fn]);
  const qo = ee((B) => {
    tt.current = null;
    const ne = gn(B, H), Ne = Xe(ne);
    Be.current = ne, Je.current = Ne, Rt.current = Ne, It.current = ne, Ut.current = "", De(ne), Ee.current = !0, Ue(Ne);
  }, [H, Xe]), tn = ee((B) => {
    if (ht.current) return;
    tt.current = null;
    const ne = B.id;
    s === "morph" && (oe.current = !0), lt.current = !1;
    const Ne = ye(ne);
    Be.current = [ne], Je.current = Ne, Rt.current = Ne, It.current = [ne], Ut.current = "", De([ne]), Ue(Ne), Ge(""), Le(!1), vt([ne]), K.current || Me == null || Me();
  }, [ye, vt, Me, s]), ui = (B) => {
    var ne, Ne, Qe, Ze, je, Et;
    if (!ht.current) {
      if (B.key === "Escape") {
        B.preventDefault(), Fn();
        return;
      }
      if (B.key === "Tab") {
        if (ke) {
          if (B.preventDefault(), o === "single" && te) {
            K.current = !0;
            const ft = (ne = dt.current) == null ? void 0 : ne.activateHighlighted();
            if (K.current = !1, ft) {
              ke(Lt.current ?? void 0);
              return;
            }
          }
          te && Kt(!1, !0), ke(Lt.current ?? void 0);
          return;
        }
        if (o === "single" && te) {
          K.current = !0;
          const ft = (Ne = dt.current) == null ? void 0 : Ne.activateHighlighted();
          if (K.current = !1, ft) {
            Me == null || Me();
            return;
          }
        }
        te && Kt(!1, !0), Me == null || Me();
        return;
      }
      if (L && B.key === "F2" && te) {
        B.preventDefault(), B.stopPropagation(), (Qe = dt.current) == null || Qe.focusEditHighlighted();
        return;
      }
      if (L && B.key === "Enter" && B.altKey) {
        if (sn(B)) {
          B.preventDefault();
          return;
        }
        if (te) {
          B.preventDefault(), B.stopPropagation(), (Ze = dt.current) == null || Ze.editHighlighted();
          return;
        }
      }
      if (B.key === "ArrowDown" || B.key === "ArrowUp") {
        if (B.preventDefault(), !te) {
          z();
          return;
        }
        (je = dt.current) == null || je.moveHighlight(B.key === "ArrowDown" ? 1 : -1);
        return;
      }
      if (B.key === "Enter") {
        if (B.preventDefault(), B.stopPropagation(), sn(B) || te && ((Et = dt.current) != null && Et.activateHighlighted())) return;
        Kt(!0, !0);
        return;
      }
    }
  }, un = (B) => {
    var Qe, Ze;
    if (ht.current) return;
    tt.current = null;
    const ne = B.target.value, Ne = Je.current;
    if (o === "multiple" && It.current && Rt.current === Ne) {
      const je = It.current, Et = Xe(je), ft = E ? Et.toUpperCase() : Et, Jt = E ? ne.toUpperCase() : ne, Ht = cy(Jt, ft, je, (bn) => gr(bn, n, i));
      if (Ht.usable) {
        const bn = ue(Ht.keys, je);
        Je.current = ne, Ue(ne), Rt.current = ne, It.current = bn, Ut.current = Ht.query, te || (lt.current = !0, St.current = !1, Le(!0)), rr(bn, Be.current) || (Be.current = bn, De(bn), (Qe = dt.current) == null || Qe.setSelection(bn));
        return;
      }
    }
    if (Rt.current = null, It.current = null, Ut.current = "", Je.current = ne, Ue(ne), o === "single" && Ge(ne), te || (lt.current = !0, St.current = !1, Le(!0)), o === "multiple") {
      const je = ue(
        gn(ly(E ? ne.toUpperCase() : ne, n, i), H),
        t
      );
      Be.current = je, De(je), (Ze = dt.current) == null || Ze.setSelection(je);
    }
  }, di = (B) => {
    var Ne, Qe;
    if (ht.current) return;
    const ne = B == null ? void 0 : B.relatedTarget;
    if (!((Ne = ne == null ? void 0 : ne.closest) != null && Ne.call(ne, "[data-search-edit]") || (Qe = ne == null ? void 0 : ne.closest) != null && Qe.call(ne, "[data-search-edit-layer]")) && lt.current) {
      if (St.current) {
        St.current = !1;
        return;
      }
      Kt();
    }
  }, Cn = ee((B) => {
    const ne = Lt.current ?? rt.current, Ne = ne ? Ci(ne) : { next: [], prev: [] }, Qe = () => {
      var je;
      if (o === "single" && te) {
        K.current = !0;
        const Et = (je = dt.current) == null ? void 0 : je.activateHighlighted();
        return K.current = !1, !!Et;
      }
      return !1;
    };
    if (ke) {
      if (Qe()) {
        ke(ne ?? void 0);
        return;
      }
      te && Kt(!1, !0), ke(ne ?? void 0);
      return;
    }
    if (Qe()) {
      Me == null || Me();
      const je = B ? Ne.prev[0] : Ne.next[0];
      je == null || je.focus();
      return;
    }
    te && Kt(!1, !0), Me == null || Me();
    const Ze = B ? Ne.prev[0] : Ne.next[0];
    Ze == null || Ze.focus();
  }, [o, te, ke, Kt, Me]), fi = ee((B, ne) => {
    const Ne = ie.get(B.id);
    if (!Ne)
      return /* @__PURE__ */ A(Tt, { children: [
        /* @__PURE__ */ p(Lo, { className: "h-3.5 w-3.5 shrink-0" }),
        /* @__PURE__ */ p("span", { className: "flex-1 truncate", children: B.label })
      ] });
    const Qe = !!g && (i === "label" ? Q.has(Ne.label.toLowerCase()) : g.has(Re(Ne))), Ze = (h == null ? void 0 : h(Ne)) ?? Ne.badge ?? null;
    return /* @__PURE__ */ A(Tt, { children: [
      d ? /* @__PURE__ */ p(Tt, { children: d(Ne, ne.checked) }) : /* @__PURE__ */ A(Tt, { children: [
        Ne.icon && /* @__PURE__ */ p("span", { className: "shrink-0 [&>svg]:h-3.5 [&>svg]:w-3.5", children: Ne.icon }),
        /* @__PURE__ */ p("span", { className: "flex-1 truncate", children: Ne.label }),
        Ze && /* @__PURE__ */ p("span", { className: "shrink-0 text-[10px] text-[color:var(--ui-text-faint)]", children: Ze }),
        m == null ? void 0 : m(Ne)
      ] }),
      Qe && /* @__PURE__ */ p("span", { className: "shrink-0 inline-flex", title: b, "aria-label": b, children: /* @__PURE__ */ p(cd, { className: "h-3.5 w-3.5 text-amber-500" }) })
    ] });
  }, [ie, g, Q, i, Re, h, d, m, b]), Ir = /* @__PURE__ */ p(
    Eu,
    {
      ref: dt,
      mode: "inline",
      hideTrigger: !0,
      open: te,
      onOpenChange: at,
      anchorRef: s === "morph" ? et : Wt,
      items: zt,
      groups: r,
      query: Pe,
      onSelect: tn,
      closeOnSelect: o === "single",
      selectedId: o === "single" && He[0] !== void 0 ? gr(He[0], n, i) : void 0,
      multiple: o === "multiple" ? {
        selectedIds: He,
        mode: "live",
        onDraftChange: qo,
        onToggle: Gt,
        onCommit: fy,
        max: j,
        disabledIds: he,
        indicator: be,
        groupToken: Ce
      } : void 0,
      openOnFocus: !1,
      autoFocus: !1,
      highlightOnOpen: o === "single",
      browseAll: r.length === 0,
      browseExpanded: r.length > 0 && (Fe ?? "open") === "open",
      expandableGroups: r.length > 0 && Fe === "accordion",
      groupExpandMode: "single",
      renderItem: fi,
      editRecord: L ? (B) => {
        const ne = ie.get(B.id);
        return ne ? f(ne) : void 0;
      } : void 0,
      onEditPendingChange: yt,
      onEditExitTab: Cn,
      emptyTitle: Xt ? "Searching…" : Te,
      emptyHint: Xt ? "Fetching matching records." : F,
      theme: xe,
      panelWidth: q,
      panelMinWidth: V,
      keepAllRows: G,
      maxMenuHeight: J,
      portalTarget: U
    }
  ), dn = s === "chip", $r = s === "wrap", Wn = !dn && !$r && se, hi = !te && !Ve, Dr = te ? nt : Ve, qn = {
    ref: Lt,
    /* Chip: the INPUT holds the committed keys (cast reads "1") while the
       overlay renders the resolved face ("1. GEORGE") — the old
       EntityDropdown's transparent-input contract. */
    value: te ? nt : dn ? t.join(", ") : Ve,
    disabled: S,
    readOnly: k,
    placeholder: "",
    onFocus: z,
    onClick: z,
    onChange: un,
    onBlur: di,
    onKeyDown: ui,
    autoComplete: "off",
    spellCheck: !1,
    ...L ? { "aria-keyshortcuts": "Alt+Enter F2" } : {}
  }, Dn = re(5, 7, ce), Zn = re(9, 12, ce), Pr = re(12, 14, ce);
  if (s === "button") {
    const B = (Ze) => ui(Ze), ne = te ? He : t, Ne = dl(ne, n, i, a, l), Qe = !Ne;
    return /* @__PURE__ */ A(
      "div",
      {
        ref: Wt,
        "data-picker-field": !0,
        className: `relative ${R}`,
        style: P,
        onMouseDown: (Ze) => Ze.stopPropagation(),
        onContextMenu: (Ze) => {
          Ze.preventDefault(), Ze.stopPropagation();
        },
        children: [
          u ? /* @__PURE__ */ p("span", { className: "pointer-events-none flex w-full min-w-0 items-center", children: u({ values: [...ne], items: n, display: Ne, open: te, toggle: z }) }) : /* @__PURE__ */ A(
            jt,
            {
              ref: rt,
              variant: "outline",
              theme: xe === "dark" ? "dark" : "light",
              disabled: S,
              onClick: x ? void 0 : () => te ? Kt() : z(),
              onKeyDown: B,
              "data-search-trigger": !0,
              "data-state": te ? "open" : "closed",
              "aria-haspopup": "listbox",
              "aria-expanded": te && !On,
              className: "w-full justify-between gap-2",
              children: [
                a === "chips" && ne.length > 0 ? /* @__PURE__ */ p("span", { className: "flex min-w-0 flex-1 flex-wrap items-center gap-1 overflow-hidden", children: ne.map((Ze) => /* @__PURE__ */ p(
                  "span",
                  {
                    className: "inline-flex items-center rounded border border-[color:var(--ui-border)] bg-[var(--ui-card-bg)] px-1.5 py-0.5 text-[10px] text-[color:var(--ui-text)]",
                    children: ye(Ze)
                  },
                  Ze
                )) }) : /* @__PURE__ */ p("span", { className: `min-w-0 flex-1 truncate text-left ${Qe ? "italic text-[color:var(--ui-text-faint)]" : ""}`, children: Ne || y }),
                /* @__PURE__ */ p(Ln, { className: "h-3 w-3 shrink-0 text-[color:var(--ui-text-faint)]" })
              ]
            }
          ),
          Ir
        ]
      }
    );
  }
  if (s === "morph")
    return /* @__PURE__ */ p(
      aa,
      {
        expanded: te,
        collapsedWidth: me,
        expandedWidth: I,
        rootRef: Wt,
        "data-picker-field": !0,
        className: R,
        style: P,
        trigger: u ? u({ values: [...t], items: n, display: Ve, open: te, toggle: z }) : (
          /* The collapsed face IS the chip: one trigger recipe for both
             faces, so a morph picker matches every other value field. */
          /* @__PURE__ */ A(
            "button",
            {
              type: "button",
              disabled: S,
              tabIndex: te ? -1 : 0,
              onClick: z,
              className: "ui-press flex w-full cursor-pointer select-none items-center justify-between gap-2 rounded-[var(--ui-radius-btn)] border border-[color:var(--ui-border-strong)] bg-[var(--ui-panel-bg)] text-left outline-none transition-colors hover:border-[color:var(--ui-input-focus-border)] disabled:cursor-default disabled:opacity-50",
              style: { padding: `${Dn}px ${Zn}px`, fontSize: Pr },
              children: [
                /* @__PURE__ */ p("span", { className: `min-w-0 flex-1 truncate ${hi ? "italic text-[color:var(--ui-text-muted)]" : ""}`, children: Ve || y }),
                /* @__PURE__ */ p(Ln, { className: "pointer-events-none h-3 w-3 shrink-0 text-[color:var(--ui-text-faint)]" })
              ]
            }
          )
        ),
        field: /* @__PURE__ */ A("div", { ref: et, className: "relative h-full", children: [
          /* @__PURE__ */ p(
            "input",
            {
              ...qn,
              tabIndex: te ? 0 : -1,
              className: `${Jn("sm")} h-full w-full`
            }
          ),
          Ir
        ] })
      }
    );
  const er = dn ? re(5, 7, ce) : 0, Vn = dn ? re(9, 12, ce) : 0;
  return x ? /* @__PURE__ */ p(
    "div",
    {
      ref: Wt,
      "data-picker-field": !0,
      className: `relative ${dn ? "flex w-full items-center gap-1.5 rounded border border-[color:var(--ui-border-strong)] bg-[var(--ui-panel-bg)] text-left" : $r ? "min-h-[1lh] w-full pb-[1lh]" : "h-[1lh] w-full"} ${R}`,
      style: dn ? { padding: `${er}px ${Vn}px`, fontSize: re(12, 14, ce), ...P } : P,
      children: /* @__PURE__ */ p(
        "input",
        {
          readOnly: !0,
          tabIndex: -1,
          value: Ve,
          className: dn ? "w-full min-w-0 bg-transparent outline-none" : "absolute inset-0 h-full w-full bg-transparent text-inherit outline-none",
          style: { color: "inherit", caretColor: "transparent" }
        }
      )
    }
  ) : /* @__PURE__ */ A(
    "div",
    {
      ref: Wt,
      "data-picker-field": !0,
      className: `relative ${dn ? "ui-press flex w-full items-center gap-1.5 rounded-[var(--ui-radius-btn)] border border-[color:var(--ui-border-strong)] bg-[var(--ui-panel-bg)] text-left outline-none focus-within:border-[color:var(--ui-input-focus-border)]" : $r ? "flex min-h-[1lh] w-full" : Wn ? "w-max max-w-[400px] min-w-[72px]" : "h-[1lh] w-full"} ${R}`,
      style: dn ? { padding: `${er}px ${Vn}px`, fontSize: Pr, ...P } : P,
      onMouseDown: (B) => B.stopPropagation(),
      onContextMenu: (B) => {
        B.preventDefault(), B.stopPropagation();
      },
      onAuxClick: z,
      children: [
        dn && u ? /* @__PURE__ */ p("span", { className: "pointer-events-none flex min-w-0 flex-1 items-center", children: u({ values: [...t], items: n, display: Ve, open: te, toggle: z }) }) : $r ? (
          /* Wrapped cell editor (RM-454): the visible text, hidden sizing mirror
             and transparent textarea share ONE grid cell / content box, font,
             line-height, padding and wrapping. The old absolute textarea used the
             root's padding box with default textarea metrics, so the painted
             text and caret sat in different boxes and clicked lines missed. */
          /* @__PURE__ */ A("span", { className: "relative grid min-h-[1lh] w-full flex-1 ui-touch-editable leading-relaxed", children: [
            /* @__PURE__ */ p("span", { "aria-hidden": "true", className: "invisible col-start-1 row-start-1 block whitespace-pre-wrap break-words pb-[1lh]", children: `${Dr || y}​` }),
            /* @__PURE__ */ p(
              "span",
              {
                className: `pointer-events-none col-start-1 row-start-1 block whitespace-pre-wrap break-words pb-[1lh] ${hi ? "italic text-[color:var(--ui-text-muted)]" : ""}`,
                children: Dr || y
              }
            ),
            /* @__PURE__ */ p(
              "textarea",
              {
                ...qn,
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
        ) : /* @__PURE__ */ A(Tt, { children: [
          a === "chips" && !te ? /* @__PURE__ */ A("span", { className: "flex min-w-0 flex-1 flex-wrap items-center gap-1", children: [
            t.map((B) => /* @__PURE__ */ p(
              "span",
              {
                className: "inline-flex items-center rounded border border-[color:var(--ui-border)] bg-[var(--ui-card-bg)] px-1.5 py-0.5 text-[10px] text-[color:var(--ui-text)]",
                children: ye(B)
              },
              B
            )),
            t.length === 0 && /* @__PURE__ */ p("span", { className: "italic text-[color:var(--ui-text-muted)]", children: y })
          ] }) : /* @__PURE__ */ p(
            "span",
            {
              className: `pointer-events-none text-left ui-touch-editable ${dn ? "min-w-0 flex-1 truncate" : "absolute inset-y-0 inset-x-0 flex items-center truncate whitespace-nowrap"} ${hi ? "italic text-[color:var(--ui-text-muted)]" : ""}`,
              children: Dr || y
            }
          ),
          /* @__PURE__ */ p(
            "input",
            {
              ...qn,
              className: Wn ? "block w-full bg-transparent text-transparent outline-none ui-touch-editable" : "absolute inset-0 h-full w-full bg-transparent text-transparent outline-none ui-touch-editable",
              style: Wn ? { fieldSizing: "content", width: "auto", minWidth: 72, maxWidth: 400, caretColor: "#2563eb", color: "transparent" } : dn ? { caretColor: "#2563eb", color: "transparent", paddingLeft: Vn, paddingRight: Vn + 16 } : { caretColor: "#2563eb", color: "transparent" }
            }
          )
        ] }),
        dn && /* @__PURE__ */ p(Ln, { className: "pointer-events-none h-3 w-3 shrink-0 text-[color:var(--ui-text-faint)]" }),
        Ir
      ]
    }
  );
}
const hn = "all", oi = "All columns", la = 1, hy = "glide-column-view:v1";
function ca(t) {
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
function Do(t) {
  return {
    mode: t.mode,
    order: [...t.order],
    visible: t.visible ? [...t.visible] : null,
    frozen: [...t.frozen],
    ...t.widths ? { widths: { ...t.widths } } : {}
  };
}
function fl(t) {
  const e = ca(t);
  if (!e.some((i) => i.defaultVisible === !1 && !i.locked))
    return { mode: "all", order: [], visible: null, frozen: [] };
  const r = e.filter((i) => i.locked || i.defaultVisible !== !1).map((i) => i.key);
  return r.length === 0 ? { mode: "all", order: [], visible: null, frozen: [] } : { mode: "custom", order: e.map((i) => i.key), visible: r, frozen: [] };
}
function Rn(t, e, n) {
  const r = ca(t), i = new Map(r.map((w) => [w.key, w])), o = r.map((w) => w.key), s = new Set(o), a = r.filter((w) => w.locked).map((w) => w.key), l = new Set(a), c = new Set(r.filter((w) => w.identity && !w.locked).map((w) => w.key)), u = e ?? (n == null ? void 0 : n.defaultLayout) ?? fl(r), d = (w, T, R, P, q) => {
    const V = o.filter((se) => !l.has(se)), W = V.filter((se) => P.includes(se) && c.has(se)), G = V.filter((se) => !W.includes(se)), J = [...a, ...W, ...G], U = [...J];
    return hl(
      r,
      i,
      a,
      c,
      U,
      J,
      W,
      { mode: w, order: [], visible: null, frozen: W, ...q ? { widths: q } : {} }
    );
  };
  if (!u || u.mode !== "custom") {
    const w = Array.isArray(u == null ? void 0 : u.frozen) ? u.frozen.filter((R) => typeof R == "string") : [], T = si(u == null ? void 0 : u.widths);
    return d("all", [], null, w, T);
  }
  const f = Array.isArray(u.order) ? u.order.filter((w) => typeof w == "string") : [], h = Array.isArray(u.visible) ? u.visible.filter((w) => typeof w == "string") : [], m = Array.isArray(u.frozen) ? u.frozen.filter((w) => typeof w == "string") : [], g = si(u.widths), b = /* @__PURE__ */ new Set([...f, ...h]), y = [], x = /* @__PURE__ */ new Set();
  for (const w of f)
    s.has(w) && !x.has(w) && (y.push(w), x.add(w));
  for (const w of h)
    s.has(w) && !x.has(w) && (y.push(w), x.add(w));
  for (const w of o)
    x.has(w) || (y.push(w), x.add(w), b.has(w) || b.add(w));
  const k = /* @__PURE__ */ new Set();
  for (const w of h) s.has(w) && k.add(w);
  for (const w of a) k.add(w);
  if (k.size === 0)
    return Rn(r, fl(r));
  const S = /* @__PURE__ */ new Set();
  for (const w of m)
    c.has(w) && k.has(w) && S.add(w);
  const C = py(y, a, k, S, c), M = C.filter((w) => k.has(w)), D = C.filter((w) => S.has(w) && k.has(w) && !l.has(w)), E = C;
  return hl(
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
function py(t, e, n, r, i) {
  const o = e.filter((d) => n.has(d)), s = new Set(o), a = t.filter((d) => r.has(d) && i.has(d) && n.has(d) && !s.has(d)), l = new Set(a);
  for (const d of r)
    i.has(d) && n.has(d) && !s.has(d) && !l.has(d) && (a.push(d), l.add(d));
  const c = /* @__PURE__ */ new Set([...o, ...a]), u = t.filter((d) => !c.has(d));
  return [...o, ...a, ...u];
}
function hl(t, e, n, r, i, o, s, a) {
  const l = new Set(i), c = new Set(s), u = new Set(n), d = o.map((y, x) => {
    const k = e.get(y);
    return k ? {
      spec: k,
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
function Ib(t, e) {
  const n = si(e);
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
function $b(t, e, n, r) {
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
function Db(t, e, n) {
  const r = Rn(e, t), i = new Set(n), o = new Set(r.visibleKeys);
  let s = !1;
  for (const c of r.ordered)
    c.spec.locked || !c.visible && i.has(c.spec.key) && (o.add(c.spec.key), s = !0);
  if (!s) return t ?? r.layout;
  const a = Vi(r), l = a.filter((c) => o.has(c));
  return qi(e, a, l, r.frozenKeys, t == null ? void 0 : t.widths);
}
function my(t, e) {
  const n = Rn(e, t);
  return Rn(e, {
    mode: "all",
    order: [],
    visible: null,
    frozen: [...n.frozenKeys],
    ...t != null && t.widths ? { widths: t.widths } : {}
  }).layout;
}
function gy(t) {
  const e = new Set(t.lockedKeys), n = new Set(t.frozenKeys), r = [], i = [], o = [];
  for (const a of t.ordered) {
    const l = a.spec.key;
    e.has(l) ? r.push(a) : n.has(l) ? i.push(a) : o.push(a);
  }
  const s = [];
  return r.length > 0 && s.push({ zone: "locked", label: "Always", columns: r }), i.length > 0 && s.push({ zone: "frozen", label: "Frozen", columns: i }), o.length > 0 && s.push({ zone: "rest", label: "Columns", columns: o }), s;
}
function $i(t, e) {
  return t.ordered.find((r) => r.spec.key === e) ? t.lockedKeys.includes(e) ? "locked" : t.frozenKeys.includes(e) ? "frozen" : "rest" : null;
}
function ai(t, e) {
  const n = $i(t, e);
  if (!n) return [];
  if (n === "locked") return [...t.lockedKeys];
  const r = new Set(t.lockedKeys), i = new Set(t.frozenKeys), o = Vi(t);
  return n === "frozen" ? o.filter((s) => i.has(s)) : o.filter((s) => !r.has(s) && !i.has(s));
}
function yy(t, e, n) {
  if (!e || !n || e === n) return -1;
  const r = $i(t, e), i = $i(t, n);
  if (!r || r !== i || r === "locked") return -1;
  const o = ai(t, e), s = o.indexOf(e), a = o.indexOf(n);
  return s < 0 || a < 0 || s === a ? -1 : a;
}
function vy(t, e, n) {
  const r = ai(t, e), i = r.indexOf(e);
  return i < 0 || n < 0 || n >= r.length || i === n ? 0 : n > i ? 1 : -1;
}
function by(t, e, n, r) {
  const i = Rn(e, t);
  if (!n || !r || n === r) return t ?? i.layout;
  const o = $i(i, n), s = $i(i, r);
  if (!o || o !== s || o === "locked") return t ?? i.layout;
  const a = ai(i, n), l = a.indexOf(n), c = a.indexOf(r);
  if (l < 0 || c < 0 || l === c) return t ?? i.layout;
  const u = [...a];
  u.splice(l, 1), u.splice(c, 0, n);
  const d = new Set(i.lockedKeys), f = new Set(i.frozenKeys);
  let h = 0;
  const m = Vi(i).map((y) => (o === "frozen" ? f.has(y) : !d.has(y) && !f.has(y)) ? u[h++] : y), g = new Set(i.visibleKeys), b = m.filter((y) => g.has(y));
  return qi(e, m, b, i.frozenKeys, t == null ? void 0 : t.widths);
}
function Pb(t, e, n, r) {
  const i = Rn(e, t), o = i.ordered.find((c) => c.spec.key === n);
  if (!o || o.spec.locked) return t ?? i.layout;
  const s = ai(i, n), a = s.indexOf(n), l = a + r;
  return a < 0 || l < 0 || l >= s.length ? t ?? i.layout : by(t, e, n, s[l]);
}
function Lb(t, e, n, r) {
  const i = Rn(e, t), o = i.ordered.find((l) => l.spec.key === n);
  if (!o || !o.spec.identity || o.spec.locked || !o.visible || o.frozen === r) return t ?? i.layout;
  const s = new Set(i.frozenKeys);
  r ? s.add(n) : s.delete(n);
  const a = Vi(i);
  return qi(e, a, i.visibleKeys, [...s], t == null ? void 0 : t.widths);
}
function zb(t, e) {
  const n = Rn(e, t), r = ca(e).map((s) => s.key), i = new Set(n.visibleKeys), o = r.filter((s) => i.has(s));
  return qi(e, r, o, n.frozenKeys, t == null ? void 0 : t.widths);
}
function xy() {
  return {
    id: hn,
    name: oi,
    builtin: !0,
    layout: { mode: "all", order: [], visible: null, frozen: [] }
  };
}
function wy(t) {
  return [xy(), ...t.presets.map((e) => ({ ...e, layout: Do(e.layout) }))];
}
function ky(t) {
  return wy({ presets: [...t] });
}
let pl = 0;
function Sy(t) {
  const e = new Set(t.presets.map((r) => r.id));
  let n;
  do
    pl += 1, n = `preset-${Date.now().toString(36)}-${pl.toString(36)}`;
  while (e.has(n));
  return n;
}
function Cy(t, e, n = {}) {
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
function Ob(t, e, n, r) {
  const i = e.trim();
  if (!i || i.toLowerCase() === oi.toLowerCase())
    return { store: t, preset: null };
  const o = i.toLowerCase(), s = t.presets.find((u) => u.name.trim().toLowerCase() === o), l = {
    id: (s == null ? void 0 : s.id) ?? (r && r !== hn && !t.presets.some((u) => u.id === r) ? r : Sy(t)),
    name: i,
    layout: Do(n)
  }, c = s ? t.presets.map((u) => u.id === s.id ? l : u) : [...t.presets, l];
  return { store: { ...t, presets: c }, preset: l };
}
function Fb(t, e, n) {
  const r = n.trim();
  if (!r || e === hn || r.toLowerCase() === oi.toLowerCase()) return t;
  const i = t.presets.find((s) => s.id === e);
  if (!i) return t;
  const o = r.toLowerCase();
  return t.presets.some((s) => s.id !== e && s.name.trim().toLowerCase() === o) || i.name === r ? t : { ...t, presets: t.presets.map((s) => s.id === e ? { ...s, name: r } : s) };
}
function Bb(t, e) {
  return e === hn || !t.presets.some((n) => n.id === e) ? t : {
    ...t,
    presets: t.presets.filter((n) => n.id !== e),
    activePresetId: t.activePresetId === e ? null : t.activePresetId
  };
}
function Kb(t, e, n) {
  if (e === hn) {
    const o = my(t.layout, n);
    return { ...t, layout: ml(o), activePresetId: hn };
  }
  const r = t.presets.find((o) => o.id === e);
  if (!r) return t;
  const i = Rn(n, r.layout).layout;
  return { ...t, layout: ml(i), activePresetId: e };
}
function ml(t) {
  const { widths: e, ...n } = t;
  return n;
}
function Ny(t) {
  if (!t || t.builtin) return;
  const e = si(t.layout.widths);
  return e ? { ...e } : void 0;
}
function My(t, e) {
  if (!t && !e) return !0;
  if (!t || !e) return !1;
  const n = Object.keys(t), r = Object.keys(e);
  if (n.length !== r.length) return !1;
  for (const i of n) if (t[i] !== e[i]) return !1;
  return !0;
}
function gl(t) {
  return JSON.stringify({
    mode: t.mode,
    order: t.mode === "all" ? [] : t.order,
    visible: t.mode === "all" ? null : t.visible,
    frozen: t.frozen
  });
}
function Hb(t, e, n, r) {
  const i = t.layout;
  if (i.mode === "all") return hn;
  const o = gl(i), s = si(r);
  for (const a of e) {
    if (a.builtin || a.id === hn) continue;
    const l = Rn(n, a.layout).layout;
    if (l.mode === "custom" && gl(l) === o && My(Ny(a), s))
      return a.id;
  }
  return null;
}
function Ey(t, e) {
  const n = e.trim().toLowerCase();
  return n ? t.filter((r) => `${r.label} ${r.group ?? ""} ${r.key} ${r.description ?? ""}`.toLowerCase().includes(n)) : [...t];
}
function _b(t) {
  var r;
  const e = [], n = /* @__PURE__ */ new Map();
  for (const i of t) {
    const o = ((r = i.group) == null ? void 0 : r.trim()) || "Columns";
    let s = n.get(o);
    s || (s = { group: o, columns: [] }, n.set(o, s), e.push(s)), s.columns.push(i);
  }
  return e;
}
const Es = () => ({
  version: la,
  layout: null,
  activePresetId: null,
  presets: []
});
function jb() {
  return Es();
}
function yl(t) {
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
function Wb(t) {
  let e = t;
  if (typeof t == "string")
    try {
      e = JSON.parse(t);
    } catch {
      return Es();
    }
  if (!e || typeof e != "object" || Array.isArray(e)) return Es();
  const n = e, r = yl(n.layout), i = [], o = /* @__PURE__ */ new Set([hn]);
  if (Array.isArray(n.presets))
    for (const l of n.presets) {
      if (!l || typeof l != "object") continue;
      const c = l;
      if (typeof c.id != "string" || !c.id || o.has(c.id) || typeof c.name != "string" || !c.name.trim() || c.name.trim().toLowerCase() === oi.toLowerCase()) continue;
      const u = yl(c.layout);
      u && (o.add(c.id), i.push({ id: c.id, name: c.name.trim(), layout: u }));
    }
  const s = n.activePresetId, a = typeof s == "string" && (s === hn || i.some((l) => l.id === s)) ? s : null;
  return { version: la, layout: r, activePresetId: a, presets: i };
}
function qb(t) {
  const e = {
    version: la,
    layout: t.layout ? Do(t.layout) : null,
    activePresetId: t.activePresetId ?? null,
    presets: t.presets.map((n) => ({ id: n.id, name: n.name, layout: Do(n.layout) }))
  };
  return JSON.stringify(e);
}
function Vb(t) {
  var o, s;
  const e = (a) => encodeURIComponent(a || ""), n = e(((o = t.userId) == null ? void 0 : o.trim()) || "local"), r = e(((s = t.projectId) == null ? void 0 : s.trim()) || "none"), i = e(t.gridKey.trim());
  return `${hy}:${n}:${r}:${i}`;
}
function Yb(t, e, n) {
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
function Ub(t) {
  return (t == null ? void 0 : t.selectable) !== !1;
}
function Gb(t, e) {
  return { ...t, selectable: e };
}
function Ty({
  model: t,
  query: e,
  onQueryChange: n
}) {
  const { resolved: r, moveColumn: i, reorderColumn: o } = t, s = N(null), a = We(() => new Set(r.lockedKeys), [r.lockedKeys]), l = We(() => new Set(r.frozenKeys), [r.frozenKeys]), c = r.visibleKeys.length, u = r.hiddenCount, d = We(() => gy(r), [r]), f = We(() => {
    if (!e.trim()) return d;
    const w = new Set(
      Ey(r.ordered.map((T) => T.spec), e).map((T) => T.key)
    );
    return d.map((T) => ({ ...T, columns: T.columns.filter((R) => w.has(R.spec.key)) })).filter((T) => T.columns.length > 0);
  }, [d, r.ordered, e]), h = ee((E, w) => {
    if (a.has(E)) return !1;
    const T = ai(r, E), R = T.indexOf(E), P = R + w;
    return R >= 0 && P >= 0 && P < T.length;
  }, [a, r]), m = N(/* @__PURE__ */ new Map()), g = N(/* @__PURE__ */ new Map()), b = ee((E) => m.current.get(E) ?? null, []), [y, x] = ae(null), k = ee((E, w) => {
    if (o) {
      o(E, w);
      return;
    }
    const T = yy(r, E, w);
    T < 0 || x({ key: E, targetIndex: T, lastLayout: null, lastIndex: null });
  }, [o, r]);
  de(() => {
    if (!y || y.lastLayout === r.layout) return;
    const w = ai(r, y.key).indexOf(y.key);
    if (w < 0) {
      x(null);
      return;
    }
    if (y.lastIndex !== null && w === y.lastIndex) {
      x(null);
      return;
    }
    const T = vy(r, y.key, y.targetIndex);
    if (T === 0) {
      x(null);
      return;
    }
    x({ ...y, lastLayout: r.layout, lastIndex: w }), i(y.key, T);
  }, [y, r, i]);
  const [S, C] = ae(null);
  de(() => {
    if (!S) return;
    const E = g.current.get(S);
    if (!E) {
      C(null);
      return;
    }
    E.focus({ preventScroll: !0 }), C(null);
  }, [S, r.visibleKeys]);
  const M = We(() => f.flatMap(
    (E) => E.columns.map((w) => ({
      key: w.spec.key,
      zone: E.zone,
      draggable: !a.has(w.spec.key)
    }))
  ), [f, a]), D = Jg({
    rows: M,
    rowElement: b,
    onReorder: k
  });
  return /* @__PURE__ */ A("div", { className: "space-y-3", "data-glide-column-panel": !0, children: [
    /* @__PURE__ */ A("div", { className: "flex flex-wrap items-center gap-2", children: [
      /* @__PURE__ */ A("div", { className: "relative min-w-[180px] flex-1", children: [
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
            className: `w-full pl-8 pr-8 ${Jn("sm")}`,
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
            children: /* @__PURE__ */ p(Tr, { className: "w-3.5 h-3.5", "aria-hidden": !0 })
          }
        )
      ] }),
      /* @__PURE__ */ A("div", { className: "flex flex-wrap items-center gap-1", "data-glide-reset-actions": !0, children: [
        /* @__PURE__ */ p(
          jt,
          {
            variant: "subtle",
            size: "minimal",
            onClick: () => t.showAll(),
            disabled: u === 0 && r.layout.mode === "all",
            icon: /* @__PURE__ */ p(ho, { className: "w-3.5 h-3.5 shrink-0", "aria-hidden": !0 }),
            children: "Show all columns"
          }
        ),
        /* @__PURE__ */ p(
          jt,
          {
            variant: "subtle",
            size: "minimal",
            onClick: () => t.resetOrder(),
            icon: /* @__PURE__ */ p(ei, { className: "w-3.5 h-3.5 shrink-0", "aria-hidden": !0 }),
            children: "Reset order"
          }
        ),
        t.canResetWidths && /* @__PURE__ */ p(
          jt,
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
        children: f.length === 0 ? /* @__PURE__ */ p("p", { className: "px-3 py-6 text-center text-xs text-[color:var(--ui-text-muted)]", "data-glide-column-search-empty": !0, children: e.trim() ? `No columns match “${e.trim()}”.` : "No columns." }) : f.map((E) => /* @__PURE__ */ A(Mt.Fragment, { children: [
          /* @__PURE__ */ p(
            "div",
            {
              "data-glide-zone": E.zone,
              className: "bg-[var(--ui-card-band)] px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-[color:var(--ui-text-faint)]",
              children: E.label
            }
          ),
          E.columns.map((w) => {
            const T = w.spec.key, R = w.spec.label, P = w.visible, q = a.has(T), V = l.has(T), W = P && c <= 1, G = D.draggingKey === T;
            return /* @__PURE__ */ A(
              "div",
              {
                ref: (J) => {
                  J ? m.current.set(T, J) : m.current.delete(T);
                },
                "data-glide-order-row": T,
                "data-glide-column-row": T,
                "data-column-zone": E.zone,
                "data-column-visible": P ? "true" : "false",
                "data-dragging": G ? "true" : void 0,
                "data-drop-target": D.draggingKey && D.overKey === T ? "true" : void 0,
                style: D.rowStyle(T),
                className: `flex items-center gap-2 px-2.5 py-1.5 text-xs hover:bg-[var(--ui-item-hover-bg)] ${G ? "z-30 opacity-80 shadow-lg bg-[var(--ui-card-bg)]" : P ? "" : "opacity-60"}`,
                children: [
                  q ? /* @__PURE__ */ p("span", { className: "w-6 shrink-0", "aria-hidden": !0 }) : /* @__PURE__ */ p(
                    Yg,
                    {
                      ref: (J) => {
                        J ? g.current.set(T, J) : g.current.delete(T);
                      },
                      label: R,
                      ...D.gripProps(T),
                      onKeyDown: (J) => {
                        if (J.key !== "ArrowUp" && J.key !== "ArrowDown") return;
                        J.preventDefault(), J.stopPropagation();
                        const U = J.key === "ArrowUp" ? -1 : 1;
                        h(T, U) && (i(T, U), C(T));
                      }
                    }
                  ),
                  q ? /* @__PURE__ */ A("span", { className: "flex min-w-0 flex-1 items-center gap-1.5 font-medium text-[color:var(--ui-text-strong)]", children: [
                    /* @__PURE__ */ p("span", { className: "truncate", title: R, children: R }),
                    w.spec.group && /* @__PURE__ */ p("span", { className: "shrink-0 text-[10px] font-normal text-[color:var(--ui-text-faint)]", children: w.spec.group })
                  ] }) : /* @__PURE__ */ p(
                    Jl,
                    {
                      variant: "plain",
                      checked: P,
                      disabled: W,
                      onChange: (J) => t.toggleColumn(T, J),
                      label: /* @__PURE__ */ A("span", { className: "flex min-w-0 items-center gap-1.5", children: [
                        /* @__PURE__ */ p("span", { className: `truncate ${P ? "text-[color:var(--ui-text-strong)]" : "text-[color:var(--ui-text-muted)]"}`, title: R, children: R }),
                        w.spec.group && /* @__PURE__ */ p("span", { className: "shrink-0 text-[10px] font-normal text-[color:var(--ui-text-faint)]", children: w.spec.group }),
                        !P && /* @__PURE__ */ p("span", { className: "shrink-0 rounded border border-[color:var(--ui-border)] px-1 py-0.5 text-[9px] uppercase tracking-wide text-[color:var(--ui-text-faint)]", children: "Hidden" })
                      ] }),
                      labelClassName: "min-w-0 flex-1 text-left",
                      className: "min-w-0 flex-1"
                    }
                  ),
                  q ? /* @__PURE__ */ A("span", { className: "inline-flex shrink-0 items-center gap-1 text-[10px] text-[color:var(--ui-text-faint)]", children: [
                    /* @__PURE__ */ p(ud, { className: "w-3 h-3", "aria-hidden": !0 }),
                    " Pinned"
                  ] }) : w.spec.identity && /* @__PURE__ */ p(
                    jt,
                    {
                      variant: "subtle",
                      size: "minimal",
                      iconOnly: !0,
                      active: V,
                      disabled: !P,
                      onClick: () => t.setFrozen(T, !V),
                      "aria-label": V ? `Unfreeze ${R}` : `Freeze ${R}`,
                      title: V ? `Unfreeze ${R}` : `Freeze ${R}`,
                      children: V ? /* @__PURE__ */ p(dd, { className: "w-3.5 h-3.5", "aria-hidden": !0 }) : /* @__PURE__ */ p(fd, { className: "w-3.5 h-3.5", "aria-hidden": !0 })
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
function Au(t) {
  const e = ky(t.presets), n = t.resolved.layout;
  let r = t.activePresetId ?? null;
  r === hn && n.mode !== "all" && (r = null), r === null && n.mode === "all" && (r = hn);
  const i = r ? e.find((o) => o.id === r) ?? null : null;
  return i ? { presets: e, activeId: i.id, label: i.name } : { presets: e, activeId: null, label: "Custom" };
}
function Ay(t, e, n) {
  const r = t.trim(), i = r.toLowerCase(), o = e.find((s) => s.builtin && s.name.trim().toLowerCase() === i);
  return o && o.id !== hn ? `“${o.name}” is reserved for the built-in view.` : Cy(r, e, { excludeId: n });
}
function Ry({ open: t, onClose: e, model: n, theme: r }) {
  const i = en(), o = r ?? (i == null ? void 0 : i.mode) ?? "dark", { specs: s, resolved: a, presets: l, activePresetId: c, canResetWidths: u } = n, [d, f] = ae(""), [h, m] = ae(!1), g = N(null), b = N(0), y = We(
    () => Au(n),
    [n.resolved, n.presets, n.activePresetId]
  ), x = a.hiddenCount, k = a.visibleKeys.length, S = We(
    () => y.presets.map((P) => ({
      id: P.id,
      name: P.name,
      builtin: !!P.builtin
    })),
    [y.presets]
  );
  de(() => {
    t && (f(""), m(!1), g.current = null);
  }, [t]);
  const C = ee((P) => {
    m(P), P || (g.current = null);
  }, []), M = ee((P) => {
    n.applyPreset(P);
  }, [n]), D = ee(() => {
    b.current += 1;
    const P = `draft-view-${Date.now().toString(36)}-${b.current}`;
    return g.current = P, P;
  }, []), E = ee((P, q) => {
    const V = y.presets.find((J) => J.id === P);
    if (V && (V.builtin || V.id === hn))
      return "Built-in views cannot be renamed.";
    const W = P === g.current && !V, G = Ay(q, y.presets, W ? null : P);
    if (G) return G;
    W ? (g.current = null, n.savePreset(q.trim())) : n.renamePreset(P, q.trim());
  }, [y.presets, n]), w = ee((P) => {
    const q = y.presets.find((V) => V.id === P);
    !q || q.builtin || P === hn || n.deletePreset(P);
  }, [y.presets, n]), T = /* @__PURE__ */ A(ps, { children: [
    /* @__PURE__ */ p(
      "span",
      {
        className: "mr-auto text-[11px] text-[color:var(--ui-text-muted)]",
        "data-glide-hidden-count": x,
        children: x > 0 ? `${x} hidden · ${k} of ${s.length} columns shown` : `${s.length} column${s.length === 1 ? "" : "s"} shown`
      }
    ),
    /* @__PURE__ */ p(ir, { variant: "hero", onClick: e, children: "Done" })
  ] }), R = /* @__PURE__ */ A(
    jt,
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
        /* @__PURE__ */ p(Ln, { className: "w-3 h-3 shrink-0 text-[color:var(--ui-text-faint)]", "aria-hidden": !0 })
      ]
    }
  );
  return /* @__PURE__ */ p(
    Co,
    {
      open: t,
      onClose: e,
      title: "Columns",
      icon: /* @__PURE__ */ p(Nl, { className: "w-4 h-4" }),
      width: "max-w-[640px]",
      theme: r,
      footer: T,
      children: /* @__PURE__ */ A("div", { className: "p-4 sm:p-5 space-y-3", "data-glide-column-manager": !0, children: [
        /* @__PURE__ */ A("div", { className: "flex flex-wrap items-center gap-2", "data-glide-manager-view": !0, children: [
          /* @__PURE__ */ p("span", { className: "text-xs font-medium text-[color:var(--ui-text-muted)]", children: "View" }),
          /* @__PURE__ */ p(
            Hf,
            {
              open: h,
              onClose: C,
              items: S,
              activeId: y.activeId ?? "",
              onSelect: M,
              onRename: E,
              onDelete: w,
              onCreate: D,
              closeOnSelect: !0,
              theme: o,
              label: "view",
              header: "Column views",
              itemLabel: "view",
              trigger: R
            }
          )
        ] }),
        /* @__PURE__ */ p(
          Ty,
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
function vl() {
  const t = _i(js());
  return /* @__PURE__ */ p(xt.Separator, { className: t.separator });
}
function Jb({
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
  const u = en(), d = i ?? ((u == null ? void 0 : u.mode) === "dark" ? "dark" : "light"), f = d === "dark" ? "dark" : "light", [h, m] = ae(!1), [g, b] = ae(!1), y = N(null), { resolved: x, canResetWidths: k } = t, S = x.hiddenCount, C = We(
    () => Au(t),
    [t.resolved, t.presets, t.activePresetId]
  ), M = C.presets, D = C.activeId, E = S > 0 ? /* @__PURE__ */ p(
    "span",
    {
      "data-glide-hidden-count": !0,
      className: "ml-1 inline-flex min-w-4 items-center justify-center rounded-full bg-[var(--ui-item-active-bg)] px-1 text-[10px] font-semibold tabular-nums text-[color:var(--ui-text-strong)]",
      children: S
    }
  ) : null, w = S > 0 ? `${l} — ${S} hidden` : l, T = ee(() => {
    m(!1), b(!0);
  }, []), R = ee(() => {
    var V;
    const q = (V = y.current) == null ? void 0 : V.querySelector('button, [role="button"]');
    q == null || q.focus(), T();
  }, [T]), P = n ? /* @__PURE__ */ A(
    jt,
    {
      theme: f,
      variant: "subtle",
      title: w,
      "aria-label": w,
      icon: /* @__PURE__ */ p(ho, { className: "w-3.5 h-3.5 shrink-0" }),
      collapse: S === 0,
      revealOnHover: S === 0,
      ...s ? { "data-presence-anchor": s } : {},
      children: [
        "View",
        E,
        /* @__PURE__ */ p(Ln, { className: "w-3 h-3 shrink-0 text-[color:var(--ui-text-faint)]" })
      ]
    }
  ) : /* @__PURE__ */ A(
    jt,
    {
      theme: f,
      variant: "subtle",
      size: "minimal",
      title: w,
      "aria-label": w,
      icon: /* @__PURE__ */ p(ho, { className: "w-3.5 h-3.5 shrink-0" }),
      ...s ? { "data-presence-anchor": s } : {},
      children: [
        "View",
        E,
        /* @__PURE__ */ p(Ln, { className: "w-3 h-3 shrink-0 text-[color:var(--ui-text-faint)]" })
      ]
    }
  );
  return /* @__PURE__ */ A("span", { ref: y, className: `inline-flex ${a}`, "data-glide-view-menu": r ? "compact" : void 0, "data-testid": c, children: [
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
            jr,
            {
              onClick: R,
              icon: /* @__PURE__ */ p(Nl, { className: "w-3.5 h-3.5 shrink-0" }),
              trailing: S > 0 ? /* @__PURE__ */ A("span", { "data-glide-hidden-count": !0, className: "text-[10px] tabular-nums text-[color:var(--ui-text-faint)]", children: [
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
              disabled: S === 0 && x.layout.mode === "all",
              icon: /* @__PURE__ */ p(ho, { className: "w-3.5 h-3.5 shrink-0" }),
              children: "Show all columns"
            }
          ),
          /* @__PURE__ */ p(
            jr,
            {
              onClick: () => {
                t.resetOrder(), k && t.resetWidths(), m(!1);
              },
              icon: /* @__PURE__ */ p(ei, { className: "w-3.5 h-3.5 shrink-0" }),
              children: k ? "Reset order & widths" : "Reset order"
            }
          ),
          /* @__PURE__ */ p(vl, {}),
          /* @__PURE__ */ p(sc, { id: "glide-column-views", label: "Column views", width: "w-64", children: M.map((q) => {
            const V = D === q.id;
            return /* @__PURE__ */ p(
              jr,
              {
                selected: V,
                onClick: () => {
                  t.applyPreset(q.id), m(!1);
                },
                trailing: V ? /* @__PURE__ */ p(ur, { className: "w-3.5 h-3.5 shrink-0" }) : void 0,
                children: q.name
              },
              q.id
            );
          }) }),
          e ? /* @__PURE__ */ A(Tt, { children: [
            /* @__PURE__ */ p(vl, {}),
            e
          ] }) : null
        ]
      }
    ),
    /* @__PURE__ */ p(
      Ry,
      {
        open: g,
        onClose: () => b(!1),
        model: t,
        theme: f
      }
    )
  ] });
}
function Di(t) {
  return `${t.rowKey}\0${t.colKey}`;
}
function Ts(t) {
  const e = /* @__PURE__ */ new Map(), n = [...t.rowKeys], r = t.columns.map((a) => ({ ...a })), i = t.locked, o = new Set(n), s = new Map(r.map((a) => [a.key, a]));
  return {
    revision: t.revision,
    rowKeys: n,
    columns: r,
    ...i !== void 0 ? { locked: i } : {},
    readValue(a, l) {
      const c = Di({ rowKey: a, colKey: l });
      if (e.has(c)) return e.get(c);
      const u = o.has(a) && s.has(l) ? t.readValue(a, l) : void 0;
      return e.set(c, u), u;
    }
  };
}
function Hr(t) {
  const e = /* @__PURE__ */ new Map();
  for (const n of t) {
    const r = Di(n);
    e.has(r) && e.delete(r), e.set(r, n);
  }
  return [...e.values()];
}
function Ru(t, e) {
  const n = (c, u, d) => ({
    rowKey: c.rowKey,
    colKey: c.colKey,
    rawValue: u,
    provenance: d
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
  return Hr(l);
}
function Iy(t) {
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
function Iu(t, e, n, r, i = (o) => e.readValue(o.rowKey, o.colKey)) {
  const o = new Set(e.rowKeys), s = new Map(e.columns.map((f) => [f.key, f])), a = { kind: r, revision: e.revision, drafts: [], batchError: null, diagnostics: [] }, l = Hr(t);
  for (const f of l) {
    const h = Di(f), m = i(f), g = s.get(f.colKey), b = {
      rowKey: f.rowKey,
      colKey: f.colKey,
      key: h,
      rawValue: f.rawValue,
      provenance: f.provenance,
      baseline: m,
      status: "valid"
    };
    if (!o.has(f.rowKey) || !g) {
      const k = "Cell is no longer present.";
      a.drafts.push({
        target: { ...b, status: "invalid", code: "missing-target", message: k }
      }), a.diagnostics.push({ rowKey: f.rowKey, colKey: f.colKey, code: "missing-target", message: k, rawValue: f.rawValue });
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
      let k;
      try {
        k = n.canEdit(f, e);
      } catch {
        k = !1;
      }
      if (!(typeof k == "boolean" ? k : k.allowed)) {
        const C = typeof k == "boolean" ? "protected" : k.code ?? "protected", M = typeof k == "boolean" ? "This cell is protected." : k.message ?? "This cell is protected.";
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
      const k = x.code ?? "invalid-value";
      a.drafts.push({
        target: { ...b, status: "invalid", code: k, message: x.error }
      }), a.diagnostics.push({ rowKey: f.rowKey, colKey: f.colKey, code: k, message: x.error, rawValue: f.rawValue });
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
        const b = g.rowKey ?? null, y = g.colKey ?? null, x = b !== null && y !== null ? a.drafts.find((k) => k.parsedEntry && k.target.rowKey === b && k.target.colKey === y) : void 0;
        if (x && x.parsedEntry) {
          m = !0;
          const k = g.code ?? "rejected";
          x.target.status = "invalid", x.target.code = k, x.target.message = g.message, x.parsedEntry = void 0, a.diagnostics.push({
            rowKey: x.target.rowKey,
            colKey: x.target.colKey,
            code: k,
            message: g.message,
            rawValue: x.target.rawValue
          });
        } else
          a.batchError = f.message ?? g.message;
      }
      !m && !f.message && h.length === 0 ? a.batchError = "Edit operation rejected." : !m && f.message && (a.batchError = f.message);
    }
  }
  const u = Iy(a), d = a.drafts.flatMap((f) => f.parsedEntry ? [f.parsedEntry] : []);
  return n.preview && d.length > 0 && u.batchError === null && (u.preview = n.preview(u, d)), u;
}
function $y(t, e, n = {}) {
  const r = Ts(e), i = Ru(t, r);
  return Iu(i, r, n, t.kind, (o) => r.readValue(o.rowKey, o.colKey));
}
function $u(t) {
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
function Xb(t, e, n) {
  var i;
  const r = $y(t, e, n);
  return r.ok ? (n.commit($u(r)), { plan: r, committed: !0 }) : {
    plan: r,
    committed: !1,
    error: r.batchError ?? ((i = r.diagnostics[0]) == null ? void 0 : i.message) ?? (r.targets.length === 0 ? "Nothing to change." : void 0)
  };
}
function ls(t, e) {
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
function Dy(t, e) {
  if (t.length !== e.length) return !1;
  for (let n = 0; n < t.length; n++) if (t[n] !== e[n]) return !1;
  return !0;
}
function Qb(t, e) {
  let n = Ts(t);
  const r = /* @__PURE__ */ new Map(), i = /* @__PURE__ */ new Set();
  let o = null, s = [], a = !1, l;
  const c = () => r.size === 0 ? ls(n.revision, o ?? "edit") : Iu(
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
    return Dy(y, s) ? s : (s = y, (x = e.onDirtyChange) == null || x.call(e, [...y]), y);
  }, f = () => {
    for (const b of [...i]) b();
  }, h = (b) => {
    l = { ...l, ...b };
  }, m = (b = l.status, y = l.conflict) => {
    const x = c(), k = d(x);
    return h({ plan: x, status: b, conflict: y, revision: n.revision, dirtyKeys: [...k] }), f(), x;
  };
  l = {
    status: "editing",
    revision: n.revision,
    plan: ls(n.revision, "edit"),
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
      const y = Ru(b, n);
      for (const x of y) {
        const k = Di(x);
        r.has(k) && r.delete(k), r.set(k, x);
      }
      return o = o === null || o === b.kind ? b.kind : "mixed", m();
    },
    remove(b) {
      return l.status === "committed" || l.status === "cancelled" || !r.delete(Di(b)) ? !1 : (m(), !0);
    },
    refresh(b) {
      return l.status === "committed" || l.status === "cancelled" ? l.plan : (n = Ts(b), m("editing", null));
    },
    confirm(b) {
      var q, V;
      if (a)
        return { ok: !1, reason: "busy", plan: l.plan };
      if (l.status === "committed")
        return { ok: !1, reason: "duplicate", plan: l.plan };
      if (l.status === "cancelled")
        return { ok: !1, reason: "cancelled", plan: l.plan };
      const y = l.plan;
      if (y.invalidTargets.length > 0 || y.batchError !== null) return g("invalid");
      if (y.validTargets.length === 0) return g("empty");
      const x = y.validTargets.map((W) => ({ rowKey: W.rowKey, colKey: W.colKey })), k = (W, G, J = x, U) => ({
        kind: W,
        message: G,
        targets: J,
        expectedRevision: n.revision,
        ...U !== void 0 ? { actualRevision: U } : {}
      });
      let S, C = !1;
      try {
        S = b ?? ((q = e.getSnapshot) == null ? void 0 : q.call(e));
      } catch {
        C = !0;
      }
      if (!S) {
        const W = k(
          "unavailable",
          C ? "The current cell state could not be read. Refresh before saving." : "Fresh cell state is required before saving. Refresh and try again."
        ), G = l.status === "stale" && l.conflict ? l.conflict : W;
        return l = { ...l, status: "stale", conflict: G }, f(), { ok: !1, reason: "conflict", conflict: G, plan: y };
      }
      const M = new Set(S.rowKeys), D = new Map(S.columns.map((W) => [W.key, W]));
      if (S.locked) {
        const W = k("locked", "This version is locked.", x, S.revision);
        return l = { ...l, status: "stale", conflict: W }, f(), { ok: !1, reason: "conflict", conflict: W, plan: y };
      }
      const E = [], w = [], T = [];
      for (const W of y.validTargets) {
        const G = { rowKey: W.rowKey, colKey: W.colKey }, J = D.get(W.colKey);
        if (!M.has(W.rowKey) || !J) {
          E.push(G);
          continue;
        }
        if (J.editable === !1) {
          w.push(G);
          continue;
        }
        if (e.canEdit) {
          let se;
          try {
            se = e.canEdit(G, S);
          } catch {
            se = !1;
          }
          if (!(typeof se == "boolean" ? se : se.allowed)) {
            w.push(G);
            continue;
          }
        }
        const U = S.readValue(W.rowKey, W.colKey);
        Object.is(U, W.baseline) || T.push(G);
      }
      let R = null;
      if (E.length > 0 ? R = k("missing-target", "Some target cells were moved or removed. Review the refreshed draft.", E, S.revision) : w.length > 0 ? R = k("permission", "Some target cells are no longer editable.", w, S.revision) : T.length > 0 ? R = k("baseline", "The underlying values changed since this edit began.", T, S.revision) : S.revision !== n.revision && (R = k("revision", "The grid changed since this edit began. Review the refreshed draft.", x, S.revision)), R)
        return l = { ...l, status: "stale", conflict: R }, f(), { ok: !1, reason: "conflict", conflict: R, plan: y };
      const P = $u(y);
      a = !0;
      try {
        e.commit(P);
      } catch (W) {
        a = !1;
        const G = W instanceof Error ? W.message : String(W);
        return l = { ...l, error: G }, f(), { ok: !1, reason: "commit-failed", error: G, plan: y };
      }
      return a = !1, s = [], (V = e.onDirtyChange) == null || V.call(e, []), l = {
        ...l,
        status: "committed",
        conflict: null,
        error: null,
        dirtyKeys: []
      }, f(), { ok: !0, batch: P, plan: y };
    },
    cancel() {
      var y;
      if (l.status === "committed" || l.status === "cancelled") return;
      r.clear(), o = null;
      const b = s.length > 0;
      s = [], b && ((y = e.onDirtyChange) == null || y.call(e, [])), l = {
        status: "cancelled",
        revision: n.revision,
        plan: ls(n.revision, "edit"),
        dirtyKeys: [],
        conflict: null,
        error: null
      }, f();
    }
  };
}
const Py = [
  "draft",
  "detail",
  "structural",
  "action",
  "inert"
];
function Ly(t) {
  return !!t && typeof t == "object" && typeof t.has == "function";
}
function co(t, e) {
  const n = [];
  if (!Ly(t)) {
    if (Array.isArray(t))
      for (const r of t)
        Number.isInteger(r) && r >= 0 && r < e && n.push(r);
    return n;
  }
  for (const r of t)
    Number.isInteger(r) && r >= 0 && r < e && n.push(r);
  return n;
}
function uo(t, e, n, r) {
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
function zy(t, e, n) {
  if (!t || e <= 0 || n <= 0) return [];
  const r = [];
  if ("ranges" in t) {
    for (const o of t.ranges ?? []) r.push(o);
    r.push(...uo(co(t.rows, e), "rows", e, n)), r.push(...uo(co(t.columns, n), "columns", e, n));
  } else {
    const o = t, s = o.current;
    s != null && s.range && s.range.width > 0 && s.range.height > 0 && r.push(s.range);
    for (const a of (s == null ? void 0 : s.rangeStack) ?? [])
      a && a.width > 0 && a.height > 0 && r.push(a);
    r.push(...uo(co(o.rows, e), "rows", e, n)), r.push(...uo(co(o.columns, n), "columns", e, n));
  }
  const i = [];
  for (const o of r) {
    const s = Math.max(0, Math.trunc(o.x)), a = Math.max(0, Math.trunc(o.y)), l = Math.min(n, Math.trunc(o.x) + Math.trunc(o.width)) - s, c = Math.min(e, Math.trunc(o.y) + Math.trunc(o.height)) - a;
    l > 0 && c > 0 && i.push({ x: s, y: a, width: l, height: c });
  }
  return i;
}
function* Du(t, e) {
  const n = e.rowKeys.length, r = e.columns.length, i = zy(t, n, r);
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
function Oy(t, e) {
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
function Pu(t, e) {
  const { bounds: n, revision: r, readCell: i, reducers: o } = t, s = n.hiddenRows instanceof Set ? n.hiddenRows : new Set(n.hiddenRows ?? []), a = new Set(e.excludedRoles ?? Py), l = o.map((b) => b.init()), c = new Array(o.length).fill(0), u = new Array(o.length).fill(0);
  let d = 0, f = 0, h = 0, m = 0, g = null;
  return {
    addCell(b) {
      d++;
      const y = n.columns[b.colIndex];
      if (s.has(b.rowIndex) || !n.includeHiddenColumns && (y == null ? void 0 : y.hidden) === !0 || b.mergedCovered)
        return f++, { ok: !0 };
      const k = {
        rowKey: n.rowKeys[b.rowIndex],
        colKey: y.key,
        rowIndex: b.rowIndex,
        colIndex: b.colIndex
      };
      let S;
      try {
        S = i(k);
      } catch (M) {
        return g = M instanceof Error ? M.message : String(M), { ok: !1, error: g };
      }
      const C = Oy(S, k);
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
        const k = y.id;
        try {
          const S = y.finish(l[x]), C = c[x], M = S.status ?? (S.value === null ? C === 0 ? "empty" : "error" : "ok");
          return {
            id: k,
            value: S.value,
            ...S.unit !== void 0 ? { unit: S.unit } : {},
            contributing: C,
            skipped: u[x],
            status: M,
            ...S.error !== void 0 ? { error: S.error } : {}
          };
        } catch (S) {
          return {
            id: k,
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
function Fy(t, e = {}) {
  var a, l;
  const { selection: n, bounds: r } = t, i = Math.max(1, Math.trunc(e.checkEvery ?? 512)), o = Pu(t, e);
  let s = 0;
  for (const c of Du(n, r)) {
    if (s++, s % i === 0 && ((a = e.shouldCancel) != null && a.call(e))) return o.cancelled();
    if (!o.addCell(c).ok) return o.result();
    if (s % i === 0 && ((l = e.shouldCancel) != null && l.call(e))) return o.cancelled();
  }
  return o.result();
}
function Yi(t, e) {
  return t.error !== void 0 || t.blank === !0 || typeof t.value != "number" || !Number.isFinite(t.value) || e.kind !== void 0 && t.kind !== e.kind || e.unit !== void 0 && t.unit !== e.unit ? !1 : e.accepts ? e.accepts(t) : !0;
}
function Lu() {
  return { sum: 0, count: 0, unitKey: null, mixed: !1 };
}
function zu(t, e) {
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
function By(t = {}) {
  const e = t.accepts ?? ((n) => n.error === void 0 && n.blank !== !0 && n.value !== null && n.value !== void 0);
  return {
    id: t.id ?? "count",
    accepts: e,
    init: () => 0,
    add: (n) => n + 1,
    finish: (n) => ({ value: n, status: n === 0 ? "empty" : "ok" })
  };
}
function Ky(t = {}) {
  return {
    id: t.id ?? "sum",
    accepts: (e) => Yi(e, t),
    init: Lu,
    add: zu,
    finish: (e) => e.mixed ? { value: null, status: "mixed" } : e.count === 0 ? { value: null, status: "empty" } : { value: e.sum, ...e.unit !== void 0 ? { unit: e.unit } : {} }
  };
}
function Hy(t = {}) {
  return {
    id: t.id ?? "mean",
    accepts: (e) => Yi(e, t),
    init: Lu,
    add: zu,
    finish: (e) => e.mixed ? { value: null, status: "mixed" } : e.count === 0 ? { value: null, status: "empty" } : {
      value: e.sum / e.count,
      ...e.unit !== void 0 ? { unit: e.unit } : {}
    }
  };
}
function Ou(t, e) {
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
function _y(t = {}) {
  return Ou("min", t);
}
function jy(t = {}) {
  return Ou("max", t);
}
function Wy(t = {}) {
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
function Zb(t = {}) {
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
function bl(t) {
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
function ex(t = {}) {
  const e = Math.max(1, Math.trunc(t.maxDistinct ?? 5e4)), n = t.accepts ?? ((i) => i.error === void 0 && i.blank !== !0 && i.value !== null && i.value !== void 0), r = t.keyOf ?? ((i) => bl(i.value));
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
      const a = typeof s == "string" ? s : bl(s);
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
function tx(t = {}) {
  const e = [], n = (r, i) => r ?? i;
  return n(t.count, !0) && e.push(By()), n(t.sum, !0) && e.push(Ky()), n(t.mean, !0) && e.push(Hy()), n(t.min, !0) && e.push(_y()), n(t.max, !0) && e.push(jy()), n(t.range, !0) && e.push(Wy()), e;
}
function qy(t, e = {}) {
  const n = Math.max(1, Math.trunc(e.chunkSize ?? 2e3)), r = e.schedule ?? ((l) => setTimeout(l, 0));
  let i = !1;
  const o = () => {
    var l;
    return i || (((l = e.isCancelled) == null ? void 0 : l.call(e)) ?? !1);
  }, s = Pu(t, e);
  return {
    promise: new Promise((l) => {
      if (o()) {
        l(s.cancelled());
        return;
      }
      const c = Du(t.selection, t.bounds), u = () => {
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
function xl(t) {
  return t.status === "cancelled" ? { status: "idle", result: null } : {
    status: t.status === "error" ? "error" : t.status === "empty" ? "empty" : "ready",
    result: t,
    ...t.error !== void 0 ? { error: t.error } : {}
  };
}
function nx(t, e = {}) {
  const n = e.enabled ?? !0, r = e.chunked ?? !0, i = e.chunkSize, [o, s] = ae({ status: "idle", result: null });
  return de(() => {
    if (!n || !t) {
      s({ status: "idle", result: null });
      return;
    }
    let a = !0;
    if (s({ status: "pending", result: null }), !r) {
      const c = Fy(t);
      return s(xl(c)), () => {
        a = !1;
      };
    }
    const l = qy(t, {
      ...i !== void 0 ? { chunkSize: i } : {},
      isCancelled: () => !a,
      onDone: (c) => {
        a && s(xl(c));
      }
    });
    return () => {
      a = !1, l.cancel();
    };
  }, [t, n, r, i]), o;
}
function Vy(t) {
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
const fo = "inline-flex items-center gap-x-3 gap-y-1 rounded-[var(--ui-radius-btn)] border border-zinc-200/80 bg-white/95 px-2.5 py-1 text-xs text-zinc-700 shadow-sm dark:border-zinc-700 dark:bg-zinc-900/95 dark:text-zinc-200";
function rx({
  state: t,
  format: e = Vy,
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
  const { icon: d, box: f } = Fi(), [h, m] = ae(null), g = N(null);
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
        className: `${fo} ${c}`,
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
        className: `${fo} ${c}`,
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
        className: `${fo} ${c}`,
        children: /* @__PURE__ */ p("span", { className: "text-[color:var(--ui-text-faint)]", children: r })
      }
    );
  const k = (C, M) => {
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
      className: `${fo} flex-wrap ${c}`,
      children: x.map(({ stat: C, view: M }) => {
        const D = !l && M.copyable !== !1 && (M.copyText ?? M.text).length > 0, E = h === C.id;
        return /* @__PURE__ */ A(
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
                  onMouseDown: (w) => w.preventDefault(),
                  onClick: () => k(C, M),
                  className: "inline-flex items-center justify-center rounded text-[color:var(--ui-text-faint)] hover:text-[color:var(--ui-text)] hover:bg-black/5 dark:hover:bg-white/10",
                  style: { width: f, height: f },
                  children: E ? /* @__PURE__ */ p(ur, { size: d, strokeWidth: 2, "aria-hidden": !0 }) : /* @__PURE__ */ p(Ml, { size: d, strokeWidth: 2, "aria-hidden": !0 })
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
function Yy(t) {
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
function ix(t) {
  const e = t.origin ?? (t.relative ? "relative" : t.overridden ? "explicit" : t.inherited ? "inherited" : "computed"), n = e === "explicit" || e === "relative", r = t.canReset ?? (t.overridden !== void 0 || t.relative !== void 0 ? t.overridden === !0 || t.relative === !0 : n);
  return Yy({
    value: t.value,
    origin: e,
    ...t.rawOverride !== void 0 ? { rawOverride: t.rawOverride } : {},
    ...t.explanation !== void 0 ? { explanation: t.explanation } : {},
    canReset: r,
    ...t.resetLabel !== void 0 ? { resetLabel: t.resetLabel } : {},
    ...t.sourceKey !== void 0 ? { sourceKey: t.sourceKey } : {}
  });
}
const Fu = {
  computed: "Computed",
  inherited: "Inherited",
  default: "Default",
  explicit: "Explicit value",
  relative: "Relative override"
};
function ox(t) {
  return Fu[t];
}
function Uy(t) {
  var a, l;
  const e = t.origin === "computed" || t.origin === "inherited" || t.origin === "default", n = t.origin === "relative", r = Fu[t.origin], i = (a = t.explanation) == null ? void 0 : a.trim(), o = (l = t.rawOverride) == null ? void 0 : l.trim();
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
function Gy(t) {
  return t.canReset === !0;
}
function Jy(t) {
  var e;
  return ((e = t.resetLabel) == null ? void 0 : e.trim()) || "Reset to calculated";
}
function Xy(t) {
  return t == null ? "" : String(t);
}
function sx({
  ghost: t,
  format: e = Xy,
  onReset: n,
  resetLabel: r,
  expressionIndicator: i = "±",
  ariaLabel: o,
  testId: s,
  className: a = ""
}) {
  const { icon: l, box: c } = Fi(), u = Uy(t), d = e(t.value), f = u.tone === "muted" ? "text-[color:var(--ui-text-muted)]" : "text-[color:var(--ui-text)]", h = !!n && Gy(t), m = r || Jy(t), g = /* @__PURE__ */ A(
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
        u.sourceText ? /* @__PURE__ */ p(mr, { content: u.sourceText, children: g }) : g,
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
const ua = {
  date: ["+", "-"],
  clock: ["+", "-"],
  duration: ["+", "-", "*", "/"]
};
function wt(t, e) {
  return { status: "invalid", code: t, message: e };
}
function wl(t, e, n) {
  return t < Tn || t > An ? wt("out-of-range", `Date must be between ${Tn} and ${An}.`) : e < 0 || e > 11 || n < 1 || n > Cr(t, e) ? wt("invalid", "Enter a valid date.") : { status: "valid", value: Bn(t, e, n) };
}
function Qy(t, e = {}) {
  const n = String(t ?? "").trim();
  if (!n) return { status: "empty" };
  const r = /^(\d{4})-(\d{2})-(\d{2})$/.exec(n);
  if (r) {
    const u = Number(r[1]), d = Number(r[2]) - 1, f = Number(r[3]);
    return d < 0 || d > 11 || f < 1 || f > Cr(u, d) ? wt("invalid", "Enter a valid date.") : wl(u, d, f);
  }
  const i = /^(\d{1,2})[/.](\d{1,2})[/.](\d{4})$/.exec(n);
  if (!i) return wt("invalid", "Enter a date as YYYY-MM-DD.");
  if (!e.order)
    return wt("ambiguous-date", "Enter dates as YYYY-MM-DD or configure a local date order.");
  const o = Number(i[1]), s = Number(i[2]), a = Number(i[3]), l = e.order === "dmy" ? o : s, c = e.order === "dmy" ? s - 1 : o - 1;
  return c < 0 || c > 11 || l < 1 || l > Cr(a, c) ? wt("invalid", "Enter a valid date.") : wl(a, c, l);
}
function ax(t, e = "iso") {
  const n = br(t);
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
function Zy(t) {
  const e = String(t ?? "").trim().toLowerCase();
  if (!e) return { status: "empty" };
  if (/^\s*[+-]/.test(e)) return wt("invalid", "Enter a calendar offset like 1d, 2w or 1mo.");
  if (/\d\s*h(?!\w)|\d\s*m(?!o)/.test(e))
    return wt("date-time-unit", "Dates accept calendar offsets (d, w, mo, y), not elapsed hours or minutes.");
  const n = e.replace(/\s+and\s+/g, " ").trim(), r = /(\d+)\s*(mo|[dwy])/g;
  let i = 0, o = 0, s = 0, a = 0, l;
  for (; (l = r.exec(n)) !== null; ) {
    if (n.slice(a, l.index).trim() !== "")
      return wt("invalid", "Enter a calendar offset like 1d, 2w or 1mo.");
    s++;
    const c = Number(l[1]);
    if (!Number.isSafeInteger(c)) return wt("invalid", "Enter a calendar offset like 1d, 2w or 1mo.");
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
  return s === 0 || n.slice(a).trim() !== "" ? wt("invalid", "Enter a calendar offset like 1d, 2w or 1mo.") : !Number.isSafeInteger(i) || !Number.isSafeInteger(o) ? wt("invalid", "Calendar offset is too large.") : { status: "valid", value: { months: i, days: o } };
}
function Bu(t, e) {
  const n = br(t);
  if (!n) return wt("invalid", "Enter a valid ISO date.");
  if (n.year < Tn || n.year > An)
    return wt("out-of-range", `Date must be between ${Tn} and ${An}.`);
  let r = n;
  if (e.months !== 0) {
    const i = ms(r, e.months);
    if (!i) return wt("out-of-range", `Date must be between ${Tn} and ${An}.`);
    r = i;
  }
  if (e.days !== 0) {
    const i = pr(r, e.days);
    if (!i) return wt("out-of-range", `Date must be between ${Tn} and ${An}.`);
    r = i;
  }
  return { status: "valid", value: Bn(r.year, r.month, r.day) };
}
const ev = /^([01]\d|2[0-3]):([0-5]\d)$/;
function tv(t) {
  const e = String(t ?? "").trim().toLowerCase();
  if (!e) return { status: "empty" };
  if (e.startsWith("+") || e.startsWith("-"))
    return wt("invalid-clock", "Enter a concrete clock time like 7:30 or 19:30.");
  const n = /^(\d{1,2})(?:[:.]?(\d{2}))?\s*(am|pm|a|p)?$/.exec(e);
  if (!n) return wt("invalid-clock", "Enter a clock time like 7:30, 730 or 19:30.");
  let r = Number(n[1]);
  const i = n[2] !== void 0 ? Number(n[2]) : 0;
  if (!Number.isInteger(r) || i > 59)
    return wt("invalid-clock", "Enter a valid clock time.");
  const o = n[3];
  if (o) {
    if (r < 1 || r > 12) return wt("invalid-clock", "AM/PM clock hours run 1–12.");
    o.startsWith("p") && r !== 12 && (r += 12), o.startsWith("a") && r === 12 && (r = 0);
  } else if (r > 23)
    return wt("invalid-clock", "Enter a clock time between 00:00 and 23:59.");
  return { status: "valid", value: `${String(r).padStart(2, "0")}:${String(i).padStart(2, "0")}` };
}
function Ku(t) {
  const e = ev.exec(String(t ?? "").trim());
  return e ? Number(e[1]) * 60 + Number(e[2]) : null;
}
function nv(t, e = "24h") {
  const n = Ku(t);
  if (n === null) return String(t ?? "");
  const r = Math.floor(n / 60), i = n % 60;
  return e === "12h" ? `${r % 12 || 12}:${String(i).padStart(2, "0")} ${r < 12 ? "AM" : "PM"}` : `${String(r).padStart(2, "0")}:${String(i).padStart(2, "0")}`;
}
function rv(t, e) {
  const n = Ku(t);
  if (n === null || !Number.isFinite(e)) return null;
  const r = n + e, i = Math.floor(r / 1440), o = (r % 1440 + 1440) % 1440, s = Math.floor(o / 60), a = o % 60;
  return {
    time: `${String(s).padStart(2, "0")}:${String(a).padStart(2, "0")}`,
    dayCarry: i,
    totalMinutes: r
  };
}
function da(t, e = {}) {
  let n = String(t ?? "").trim().toLowerCase();
  if (!n) return { status: "empty" };
  let r = 1;
  if (n.startsWith("-") || n.startsWith("+")) {
    if (!e.allowNegative) return wt("invalid-duration", "Enter an elapsed duration like 1h 30m, 1h25 or 90m.");
    if (r = n.startsWith("-") ? -1 : 1, n = n.slice(1).trim(), !n) return wt("invalid-duration", "Enter an elapsed duration.");
  }
  if (e.allowElapsedColon) {
    const a = /^(\d+):([0-5]\d)$/.exec(n);
    if (a) {
      const l = Number(a[1]) * 60 + Number(a[2]);
      return { status: "valid", value: r * l };
    }
  }
  if (/\d\s*(?:mo|[dwy])/.test(n))
    return wt("invalid-duration", "Use hours (h) and minutes (m) for elapsed durations.");
  const i = n.replace(/\s+and\s+/g, " ").trim();
  if (/^\d+$/.test(i)) {
    const a = Number(i);
    return Number.isSafeInteger(a) ? { status: "valid", value: r * a } : wt("invalid-duration", "Duration is too large.");
  }
  const o = /^(\d+)\s*m$/.exec(i);
  if (o) {
    const a = Number(o[1]);
    return Number.isSafeInteger(a) ? { status: "valid", value: r * a } : wt("invalid-duration", "Duration is too large.");
  }
  const s = /^(\d+)\s*h(?:\s*(\d+)\s*m?)?$/.exec(i);
  if (s) {
    const a = Number(s[1]), l = s[2] !== void 0 ? Number(s[2]) : 0;
    if (l > 59) return wt("invalid-duration", "Enter minutes below 60 (use 1h 30m, not 1h 90m).");
    const c = a * 60 + l;
    return Number.isSafeInteger(c) ? { status: "valid", value: r * c } : wt("invalid-duration", "Duration is too large.");
  }
  return wt("invalid-duration", "Enter an elapsed duration like 1h 30m, 1h25 or 90m.");
}
function iv(t, e = {}) {
  if (!Number.isFinite(t)) return "";
  const n = t < 0, r = Math.round(Math.abs(t)), i = Math.floor(r / 60), o = r % 60, s = n ? "-" : "", a = e.style ?? "h-m";
  return a === "elapsed" ? `${s}${i}:${String(o).padStart(2, "0")}` : a === "compact" ? i > 0 && o > 0 ? `${s}${i}h${o}m` : i > 0 ? `${s}${i}h` : `${s}${o}m` : i > 0 && o > 0 ? `${s}${i}h ${o}m` : i > 0 ? `${s}${i}h` : `${s}${o}m`;
}
function ov(t) {
  return t === "×" ? "*" : t === "÷" ? "/" : t === "+" || t === "-" || t === "*" || t === "/" ? t : null;
}
function sv(t) {
  const e = String(t ?? "").trimStart();
  if (!e) return { status: "empty" };
  const n = ov(e[0]);
  if (!n)
    return {
      status: "invalid",
      code: "unsupported-operator",
      message: "Start a typed adjustment with +, -, × or ÷."
    };
  const r = e.slice(1).trim();
  return r ? { status: "ready", operator: n, operand: r } : { status: "incomplete", operator: n };
}
function av(t) {
  return t === "*" ? "×" : t === "/" ? "÷" : t;
}
function lv(t) {
  const e = String(t ?? "").trim();
  if (!/^(?:\d+(?:\.\d+)?|\.\d+)$/.test(e))
    return { ok: !1, code: "invalid-scalar", message: "Enter a number to multiply or divide by." };
  const n = Number(e);
  return Number.isFinite(n) ? { ok: !0, value: n } : { ok: !1, code: "invalid-scalar", message: "Enter a finite number." };
}
function cv(t, e, n, r) {
  if (e === "*" || e === "/")
    return { ok: !1, code: "unsupported-operator", message: "Dates accept only + or - calendar offsets." };
  const i = Zy(n);
  if (i.status === "empty") return { ok: !1, code: "unsupported-operand", message: "Enter a calendar offset like 1d, 2w or 1mo." };
  if (i.status === "invalid")
    return i.code === "date-time-unit" ? { ok: !1, code: "date-time-unit", message: i.message } : { ok: !1, code: "unsupported-operand", message: i.message };
  const o = i.value, s = e === "-" ? { months: -o.months, days: -o.days } : o, l = (r ?? Bu)(t, s);
  return l.status === "valid" ? { ok: !0, value: l.value } : l.status === "invalid" ? { ok: !1, code: l.code, message: l.message } : { ok: !1, code: "unsupported-operand", message: "Enter a calendar offset." };
}
function uv(t, e, n) {
  if (e === "*" || e === "/")
    return { ok: !1, code: "unsupported-operator", message: "Clocks cannot be multiplied or divided." };
  if (/\d\s*(?:mo|[dwy])/.test(n.trim().toLowerCase()))
    return { ok: !1, code: "unsupported-operand", message: "Clocks accept elapsed durations like 30m or 2h 5m." };
  const r = da(n);
  if (r.status === "empty") return { ok: !1, code: "unsupported-operand", message: "Enter an elapsed duration like 30m or 2h 5m." };
  if (r.status === "invalid") return { ok: !1, code: r.code, message: r.message };
  const i = e === "-" ? -r.value : r.value, o = rv(t, i);
  return o ? { ok: !0, value: o.time, dayCarry: o.dayCarry } : { ok: !1, code: "invalid-clock", message: "Base clock is not a valid time." };
}
function dv(t, e, n, r) {
  if (e === "+" || e === "-") {
    if (/\d\s*(?:mo|[dwy])/.test(n.trim().toLowerCase()))
      return { ok: !1, code: "unsupported-operand", message: "Durations accept elapsed durations (h/m), not calendar offsets." };
    const l = da(n);
    if (l.status === "empty") return { ok: !1, code: "unsupported-operand", message: "Enter an elapsed duration like 30m or 2h 5m." };
    if (l.status === "invalid") return { ok: !1, code: l.code, message: l.message };
    const c = e === "+" ? t + l.value : t - l.value;
    return c < 0 ? { ok: !1, code: "negative-duration", message: "Duration cannot be negative." } : { ok: !0, value: c === 0 ? 0 : c };
  }
  const i = lv(n);
  if (!i.ok) return i;
  if (e === "/" && i.value === 0)
    return { ok: !1, code: "zero-divisor", message: "Cannot divide by zero." };
  const o = e === "*" ? t * i.value : t / i.value;
  if (!Number.isFinite(o)) return { ok: !1, code: "invalid-scalar", message: "Result is not a finite duration." };
  const a = (r.round ?? Math.round)(o);
  return Number.isFinite(a) ? a < 0 ? { ok: !1, code: "negative-duration", message: "Duration cannot be negative." } : { ok: !0, value: a === 0 ? 0 : a } : { ok: !1, code: "invalid-scalar", message: "Result is not a finite duration." };
}
function fv(t, e, n) {
  const r = sv(n);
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
  const a = t.format(e), l = t.format(s.value), c = av(i);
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
function lx(t = {}) {
  const e = t.shift ?? Bu;
  return {
    kind: "date",
    supportedOperators: ua.date,
    parse: t.parse ?? ((n) => Qy(n, { ...t.order ? { order: t.order } : {} })),
    format: t.format ?? ((n) => n),
    adjust: t.adjust ?? ((n, r, i) => cv(n, r, i, e)),
    ...t.anchor ? { anchor: t.anchor } : {}
  };
}
function cx(t = {}) {
  const e = t.style ?? "24h";
  return {
    kind: "clock",
    supportedOperators: ua.clock,
    parse: t.parse ?? tv,
    format: t.format ?? ((n) => nv(n, e)),
    adjust: t.adjust ?? uv,
    ...t.anchor ? { anchor: t.anchor } : {}
  };
}
function ux(t = {}) {
  const e = t.style ?? "h-m", n = { ...t.round ? { round: t.round } : {} };
  return {
    kind: "duration",
    supportedOperators: ua.duration,
    parse: t.parse ?? da,
    format: t.format ?? ((r) => iv(r, { style: e })),
    adjust: t.adjust ?? ((r, i, o) => dv(r, i, o, n)),
    ...t.anchor ? { anchor: t.anchor } : {}
  };
}
function dx(t, e, n, r = {}) {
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
function fx(t, e) {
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
function Hu(t, e) {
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
    const m = fv(h.adapter, h.value, n);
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
function hx(t, e, n) {
  const r = e.map((i) => ({
    key: i.key,
    value: i.value,
    adapter: t
  }));
  return Hu(r, n);
}
function px(t, e) {
  return Hu(t, e);
}
function vr(t) {
  return String(t ?? "").trim().replace(/^=/, "").trim();
}
function mx(t) {
  const e = String(t ?? "");
  return {
    triggered: e.trim().startsWith("="),
    expression: vr(e),
    raw: e
  };
}
function Qr(t, e) {
  return Number.isFinite(t) ? Math.max(0, Math.min(Math.trunc(t), e)) : e;
}
function _u(t, e) {
  const n = String(t ?? ""), r = Qr(e, n.length), i = n.slice(0, r), o = /[A-Za-z_][A-Za-z0-9_]*$/.exec(i), s = o ? o[0] : "";
  return { start: i.length - s.length, end: r, text: s };
}
function hv(t, e, n, r) {
  const i = String(t ?? ""), o = Qr(e, i.length);
  let s, a;
  return r ? (s = Qr(r.start, i.length), a = Math.max(s, Qr(r.end, i.length))) : (s = _u(i, o).start, a = o), { next: i.slice(0, s) + n + i.slice(a), caret: s + n.length };
}
function pv(t, e, n = {}) {
  const r = String(t ?? "");
  if (!r) return [];
  const i = n.valid !== !1, o = [];
  if (i && e) {
    const l = r.length, c = e.map((d) => ({
      decoration: d,
      start: Qr(d.start, l),
      end: Qr(d.end, l)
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
function Zr(t) {
  return t.category ?? t.kind;
}
function ju(t, e) {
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
function mv(t, e = {}) {
  if (t.disabled) return "none";
  const n = t.action ?? "insert";
  return n === "none" ? "none" : e.showInsert !== !1 ? n === "copy" ? "none" : n === "reference-line" ? e.canReferenceLine ? "reference-line" : "none" : "insert" : "copy";
}
function As(t, e = {}) {
  const n = /* @__PURE__ */ new Map();
  for (const i of t) {
    const o = Zr(i), s = n.get(o);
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
function gx(t, e = {}) {
  return (n) => {
    if (e.enabled && !e.enabled(n)) return null;
    const r = (e.query ? e.query(n) : n.fragment.text).trim();
    if (!r && !e.openOnEmpty) return null;
    const i = r ? ju(t, r) : [...t];
    if (i.length === 0) return null;
    const o = As(i, {
      ...e.groupOrder ? { order: e.groupOrder } : {},
      ...e.groupLabels ? { labels: e.groupLabels } : {}
    }), l = new Set(t.map(Zr)).size > 1 && o.length > 0, c = o.map((d) => ({ key: d.key, label: d.label }));
    return {
      items: i.map((d) => ({
        id: d.key,
        label: d.label,
        ...d.detail ? { detail: d.detail } : {},
        ...l ? { group: Zr(d) } : {},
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
function gv(t) {
  return {
    id: t.id,
    label: t.label,
    ...t.detail ? { detail: t.detail } : {},
    ...t.group ? { group: t.group } : {},
    ...t.disabled ? { disabled: !0 } : {},
    ...t.keywords ? { keywords: t.keywords } : {}
  };
}
function Po(t) {
  const e = t.selectionStart ?? t.value.length, n = t.selectionEnd ?? e;
  return { start: e, end: n };
}
function fa(t) {
  return t === "forward" || t === "backward" ? t : "none";
}
function bi(t, e) {
  const n = Math.max(0, Math.min(Math.trunc(t.start) || 0, e)), r = Math.max(n, Math.min(Math.trunc(t.end) || 0, e));
  return { start: n, end: r };
}
function yv({
  initial: t,
  value: e,
  readOnly: n,
  onCommit: r,
  onDraftChange: i,
  onSelectionChange: o,
  cancelRef: s,
  clearDismissedDraft: a
}) {
  const [l, c] = ae(t), [u, d] = ae(t.length), f = N(null), h = N(l);
  h.current = l;
  const m = N(u);
  m.current = u;
  const g = N({ start: t.length, end: t.length }), b = N("none"), y = N(t.length), x = N(null), k = ee((w, T) => {
    g.current = w, m.current = w.start, d(w.start), o == null || o({ start: w.start, end: w.end, draft: T });
  }, [o]), S = () => {
    const w = f.current;
    if (!w) return;
    const T = Po(w);
    b.current = fa(w.selectionDirection), g.current = T, m.current = T.start, d(T.start), o == null || o({ ...T, draft: h.current });
  }, C = ee((w, T, R = "none") => {
    const P = h.current.length, q = bi({ start: w, end: T ?? w }, P);
    y.current = q.end;
    const V = () => {
      const W = f.current;
      if (!W) return;
      const G = bi(q, W.value.length);
      W.focus(), R === "none" ? W.setSelectionRange(G.start, G.end) : W.setSelectionRange(G.start, G.end, R), b.current = R, k(G, h.current);
    };
    V(), requestAnimationFrame(V);
  }, [k]), M = ee((w, T, R = "none") => {
    if (n) return h.current;
    const P = f.current, q = P ? Po(P) : { start: m.current, end: m.current }, W = bi(T ?? q, w.length);
    return h.current = w, g.current = W, b.current = R, m.current = W.start, y.current = W.end, c(w), d(W.start), a(), x.current = null, i == null || i(w), o == null || o({ start: W.start, end: W.end, draft: w }), requestAnimationFrame(() => {
      const G = f.current;
      if (!G) return;
      G.focus();
      const J = bi(W, G.value.length);
      R === "none" ? G.setSelectionRange(J.start, J.end) : G.setSelectionRange(J.start, J.end, R), k(J, h.current);
    }), w;
  }, [a, k, i, o, n]), D = ee(() => {
    const w = vr(e);
    h.current = w, m.current = w.length, g.current = { start: w.length, end: w.length }, b.current = "none", c(w), d(w.length), a(), x.current = null, i == null || i(w), o == null || o({ start: w.length, end: w.length, draft: w }), requestAnimationFrame(() => {
      const T = f.current;
      !T || T.ownerDocument.activeElement !== T || T.setSelectionRange(w.length, w.length);
    });
  }, [a, i, o, e]), E = ee((w = "stay") => {
    if (s.current) return;
    const T = vr(h.current), R = T !== e;
    x.current = h.current, R && (h.current = T, c(T), i == null || i(T)), r(T, { changed: R, movement: w });
  }, [s, r, i, e]);
  return {
    draft: l,
    setDraft: c,
    caret: u,
    setCaret: d,
    draftRef: h,
    caretRef: m,
    selectionRef: g,
    selectionDirRef: b,
    savedBrowserCaretRef: y,
    lastCommittedDraftRef: x,
    inputRef: f,
    emitSelection: k,
    syncCaret: S,
    focusAt: C,
    applyDraft: M,
    resetDraft: D,
    commitDraft: E
  };
}
function Wu({ preview: t, errorId: e, errorIsResult: n, placement: r }) {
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
function vv({ open: t, anchorRef: e, preview: n, errorId: r, errorIsResult: i }) {
  const [o, s] = ae(null), a = N(null), l = zi(), u = Ar() ?? (l == null ? void 0 : l.body) ?? null, d = en();
  de(() => {
    t || s(null);
  }, [t]), Ls({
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
        "data-mode": d == null ? void 0 : d.mode,
        "data-accent": d == null ? void 0 : d.accent,
        "data-surface": d == null ? void 0 : d.surface,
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
        children: /* @__PURE__ */ p(Wu, { preview: n, errorId: r, errorIsResult: i, placement: "popover" })
      }
    ),
    u
  );
}
function bv({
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
function xv({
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
        bv,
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
          children: /* @__PURE__ */ p(hd, { size: d.icon, strokeWidth: 2, "aria-hidden": "true" })
        }
      )
    ] })
  ] });
}
function wv({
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
  const [f, h] = ae(!1), [m, g] = ae(0), b = N(!1), y = N(null), x = t && f;
  return ct(() => {
    if (!t) return;
    const k = i.current;
    if (!k || typeof ResizeObserver > "u") return;
    let S = k.getBoundingClientRect().width;
    const C = new ResizeObserver((M) => {
      var E;
      const D = ((E = M[0]) == null ? void 0 : E.contentRect.width) ?? k.getBoundingClientRect().width;
      Math.abs(D - S) <= 0.5 || (S = D, g((w) => w + 1));
    });
    return C.observe(k), () => C.disconnect();
  }, [t, i]), ct(() => {
    if (!t) return;
    const k = r.current;
    if (!k) return;
    const S = () => {
      s.current = Po(k), a.current = fa(k.selectionDirection);
    };
    if (k instanceof HTMLTextAreaElement) {
      const C = getComputedStyle(k), M = parseFloat(C.lineHeight) || 16, D = (parseFloat(C.paddingTop) || 0) + (parseFloat(C.paddingBottom) || 0), E = k.style.height, w = k.style.overflowY;
      k.style.height = "auto";
      const T = k.scrollHeight;
      k.style.height = E, k.style.overflowY = w, T <= M + D + 1 && (S(), b.current = !0, h(!1));
    } else k.scrollWidth > k.clientWidth + 1 && (S(), b.current = !0, h(!0));
  }, [t, n, x, m, e, l, c, u, r, s, a]), ct(() => {
    if (!t) return;
    const k = r.current;
    if (!(k instanceof HTMLTextAreaElement)) return;
    k.style.height = "auto";
    const S = getComputedStyle(k), C = parseFloat(S.lineHeight) || 16, M = (parseFloat(S.paddingTop) || 0) + (parseFloat(S.paddingBottom) || 0), D = C * Math.max(1, e) + M, E = k.scrollHeight, w = Math.min(D, Math.max(C + M, E));
    k.style.height = `${w}px`, k.style.overflowY = E > D ? "auto" : "hidden", d();
    const T = requestAnimationFrame(d);
    return () => cancelAnimationFrame(T);
  }, [t, x, n, e, l, c, u, d, r]), ct(() => {
    const k = r.current, S = k instanceof HTMLTextAreaElement ? "textarea" : "input", C = y.current;
    if (y.current = S, !t) {
      b.current = !1;
      return;
    }
    if (C === S) return;
    const M = b.current;
    if (b.current = !1, !M || !k || !o.current) return;
    const D = bi(s.current, k.value.length);
    k.focus();
    const E = a.current;
    E === "none" ? k.setSelectionRange(D.start, D.end) : k.setSelectionRange(D.start, D.end, E);
  }, [t, x, n, r, o, s, a]), {
    useTextarea: x,
    isSwapping: () => b.current
  };
}
function kv({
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
  const d = r.query ?? "", f = Ki(en());
  return /* @__PURE__ */ p(
    Eu,
    {
      ref: e,
      mode: "inline",
      theme: f,
      hideTrigger: !0,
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
function yx({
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
  wrap: k = !1,
  maxLines: S = 6,
  bare: C = !1,
  leading: M,
  inputStyle: D,
  readOnly: E = !1,
  ariaLabel: w,
  placeholder: T,
  autoFocus: R = !1,
  className: P = "",
  inputClassName: q = "",
  panelWidth: V = "min(440px, calc(100vw - 16px))",
  menuMaxHeight: W = 280,
  onKeyDown: G,
  onSelectionChange: J,
  onEditingDraftChange: U,
  testId: se
}) {
  const fe = vr(e), [me, I] = ae(!1), [Oe, Ke] = ae(!1), [Me, le] = ae(null), ke = ee(() => le(null), []), Se = N(null), Te = N(null), F = N(null), Y = N(null), j = N(null), he = N(!1), be = N(a === !0), Fe = N(!1), Ce = N(a === !0), O = N("stay"), xe = N(!1);
  xe.current = me;
  const ce = N(!1), Re = N(null), H = N(U);
  H.current = U;
  const ie = kr(), ye = Fi(), {
    draft: Q,
    setDraft: te,
    caret: Le,
    setCaret: nt,
    draftRef: Ue,
    caretRef: _e,
    selectionRef: _,
    selectionDirRef: ge,
    savedBrowserCaretRef: Ge,
    lastCommittedDraftRef: He,
    inputRef: De,
    emitSelection: an,
    syncCaret: Pt,
    focusAt: Xt,
    applyDraft: Bt,
    resetDraft: Lt,
    commitDraft: rt
  } = yv({
    initial: fe,
    value: e,
    readOnly: E,
    onCommit: n,
    onDraftChange: r,
    onSelectionChange: J,
    cancelRef: he,
    clearDismissedDraft: ke
  }), Wt = ee((z) => {
    De.current = z;
  }, [De]);
  de(() => {
    if (!me && !a) {
      const z = vr(e);
      te(z), nt(z.length), _.current = { start: z.length, end: z.length }, ge.current = "none";
    }
  }, [e, me]), de(() => {
    if (E) {
      I(!1), xe.current = !1;
      const z = vr(e);
      te(z), nt(z.length), _.current = { start: z.length, end: z.length }, ge.current = "none";
    }
  }, [E]), de(() => {
    if (R && !E) {
      const z = De.current;
      if (!z) return;
      z.focus(), z.setSelectionRange(Q.length, Q.length);
    }
  }, []), de(() => {
    const z = a === !0;
    be.current = z, Ce.current && !z && Fe.current && (Fe.current = !1, requestAnimationFrame(() => {
      const Pe = De.current;
      if (!Pe || !Pe.isConnected) return;
      Pe.focus();
      const Ae = Math.min(Ge.current, Pe.value.length);
      Pe.setSelectionRange(Ae, Ae), _.current = { start: Ae, end: Ae }, ge.current = "none", _e.current = Ae, nt(Ae), J == null || J({ start: Ae, end: Ae, draft: Ue.current });
    })), Ce.current = z;
  }, [a]), de(() => {
    var Pe;
    const z = !E && me ? Q : null;
    Re.current !== z && (Re.current = z, (Pe = H.current) == null || Pe.call(H, z));
  }, [Q, me, E]), de(() => () => {
    var z;
    Re.current !== null && (Re.current = null, (z = H.current) == null || z.call(H, null));
  }, []);
  const et = ee(() => {
    E || !s || (Ge.current = _e.current, be.current = !0, Fe.current = !0, s());
  }, [s, E]), dt = ee((z, Pe) => {
    if (E) return Ue.current;
    const Ae = Ue.current, Ct = De.current, bt = Ct && Ct.ownerDocument.activeElement === Ct ? Ct.selectionStart ?? _e.current : _e.current, Ie = hv(Ae, bt, z, Pe ?? null);
    return Ue.current = Ie.next, _e.current = Ie.caret, _.current = { start: Ie.caret, end: Ie.caret }, ge.current = "none", Ge.current = Ie.caret, te(Ie.next), nt(Ie.caret), le(null), He.current = null, r == null || r(Ie.next), J == null || J({ start: Ie.caret, end: Ie.caret, draft: Ie.next }), requestAnimationFrame(() => {
      const zt = De.current;
      if (!zt) return;
      zt.focus();
      const vt = Math.min(Ie.caret, zt.value.length);
      zt.setSelectionRange(vt, vt), an({ start: vt, end: vt }, Ie.next);
    }), Ie.next;
  }, [an, r, J, E]);
  Rs(t, () => ({
    insert(z, Pe) {
      dt(z, Pe ?? null);
    },
    focus() {
      requestAnimationFrame(() => {
        const z = De.current;
        if (!z || !z.isConnected) return;
        z.focus();
        const Pe = Math.min(_e.current, z.value.length);
        z.setSelectionRange(Pe, Pe);
      });
    },
    getDraft: () => Ue.current,
    getCaret: () => _e.current,
    getSelection: () => ({ ..._.current }),
    setDraft(z, Pe, Ae) {
      Bt(z, Pe, Ae ?? "none");
    },
    focusAt(z, Pe, Ae) {
      Xt(z, Pe, Ae ?? "none");
    },
    dismissSuggestions() {
      le(Ue.current);
    },
    moveHighlight(z) {
      var Pe;
      (Pe = j.current) == null || Pe.moveHighlight(z);
    },
    activateHighlighted() {
      var z;
      return ((z = j.current) == null ? void 0 : z.activateHighlighted()) ?? !1;
    }
  }), [Bt, dt, Xt]);
  const pn = (z) => {
    if (E) return;
    const Pe = dt(z.insert, z.replaceRange ?? null);
    c == null || c(z, Pe);
  }, St = _u(Q, Le), lt = !E && me && !a && !be.current && !Oe && Me !== Q && l ? l({ draft: Q, caret: Le, fragment: St, empty: Q.length === 0 }) : null, K = We(
    () => ((lt == null ? void 0 : lt.items) ?? []).map(gv),
    [lt]
  ), oe = We(
    () => ((lt == null ? void 0 : lt.groups) ?? []).map((z) => ({
      key: z.key,
      label: z.label,
      ...z.count !== void 0 ? { count: z.count } : {}
    })),
    [lt]
  ), Ee = !!lt && K.length > 0, st = (lt == null ? void 0 : lt.query) ?? "", Je = `${(lt == null ? void 0 : lt.key) ?? ""}:${st}:${K.map((z) => z.id).join("|")}`, Be = !E && (me || a) && d ? d(Q) : null, it = Be == null ? void 0 : Be.error, ht = We(() => !f || E || it || !Q ? [] : g && !me && !a ? [] : pv(Q, f(Q), { valid: !0 }), [a, g, f, Q, me, it, E]), tt = ht.some((z) => z.kind === "reference"), Rt = !!(Be != null && Be.error) && Be.error === Be.result, It = !!Be && (h || !!Be.error), Ut = m === "popover" && It && !Ee && !a, mn = !!it && (m === "below" ? It : Ut), kn = ee(() => {
    const z = De.current, Pe = Y.current, Ae = F.current;
    if (!z || !Pe || !Ae) return;
    const Ct = z.scrollLeft || 0, bt = z.scrollTop || 0;
    if (Pe.style.transform = `translate(${-Ct}px, ${-bt}px)`, z instanceof HTMLTextAreaElement) {
      const Ie = getComputedStyle(Ae), zt = (parseFloat(Ie.paddingLeft) || 0) + (parseFloat(Ie.paddingRight) || 0), vt = Math.max(0, z.clientWidth - zt);
      vt > 0 && (Pe.style.width = `${vt}px`);
    }
  }, []), On = wv({
    wrap: k,
    maxLines: S,
    draft: Q,
    inputRef: De,
    fieldBoxRef: Te,
    focusedRef: xe,
    selectionRef: _,
    selectionDirRef: ge,
    inputClassName: q,
    bare: C,
    hasBrowserButton: !!s,
    syncMirrorScroll: kn
  }), Sn = On.useTextarea;
  ct(() => {
    if (!tt) return;
    kn();
    const z = requestAnimationFrame(kn);
    return () => cancelAnimationFrame(z);
  }, [tt, Q, Sn, k, me, kn]);
  const $n = (z) => {
    if (E) return;
    const Pe = z.target, Ae = k ? Pe.value.replace(/[\r\n]+/g, " ") : Pe.value, Ct = Math.min(Pe.selectionStart ?? Ae.length, Ae.length), bt = Math.min(Pe.selectionEnd ?? Ct, Ae.length);
    let Ie = Ct;
    if (le(null), He.current = null, Ae.startsWith("=")) {
      const vt = Ae.slice(1), Gt = Math.max(0, Math.min(vt.length, Ie - 1));
      Ue.current = vt, _e.current = Gt, _.current = { start: Gt, end: Gt }, ge.current = "none", te(vt), nt(Gt), r == null || r(vt), J == null || J({ start: Gt, end: Gt, draft: vt }), o == null || o(), requestAnimationFrame(() => {
        const Kt = De.current;
        if (!Kt) return;
        const at = Math.min(Gt, Kt.value.length);
        Kt.setSelectionRange(at, at);
      });
      return;
    }
    Ie = Math.max(0, Math.min(Ae.length, Ie));
    const zt = Math.max(Ie, Math.min(Ae.length, bt));
    Ue.current = Ae, _e.current = Ie, _.current = { start: Ie, end: zt }, ge.current = fa(Pe.selectionDirection), te(Ae), nt(Ie), r == null || r(Ae), J == null || J({ start: Ie, end: zt, draft: Ae });
  }, jn = (z) => {
    var Pe, Ae, Ct;
    if (E) {
      z.key === "Escape" && x && z.stopPropagation();
      return;
    }
    if (!(sn(z.nativeEvent) || Oe || ce.current)) {
      if (G) {
        const bt = Po(z.currentTarget), Ie = {
          draft: Ue.current,
          selection: bt,
          suggestionsOpen: Ee,
          setDraft: (zt, vt, Gt) => {
            Bt(zt, vt, Gt ?? "none");
          },
          focusAt: (zt, vt, Gt) => {
            Xt(zt, vt, Gt ?? "none");
          },
          dismissSuggestions: () => {
            le(Ue.current);
          }
        };
        if (G(z, Ie) === !0) return;
      }
      if (z.key === "F1" && s) {
        z.preventDefault(), z.stopPropagation(), et();
        return;
      }
      if (Ee) {
        if (z.key === "ArrowDown" || z.key === "ArrowUp") {
          z.preventDefault(), z.stopPropagation(), (Pe = j.current) == null || Pe.moveHighlight(z.key === "ArrowDown" ? 1 : -1);
          return;
        }
        if ((z.key === "Enter" || z.key === "Tab") && !z.shiftKey && (Ae = j.current) != null && Ae.activateHighlighted()) {
          z.preventDefault(), z.stopPropagation();
          return;
        }
        if (z.key === "Escape") {
          z.preventDefault(), z.stopPropagation(), le(Q);
          return;
        }
      }
      if (z.key === "Enter") {
        if (k && z.shiftKey) {
          z.preventDefault();
          return;
        }
        if (z.preventDefault(), z.stopPropagation(), it && b) return;
        rt("stay");
        return;
      }
      if (z.key === "Tab") {
        const bt = z.shiftKey ? "shift-tab" : "tab";
        if (it && b) {
          z.preventDefault();
          return;
        }
        y ? (z.preventDefault(), z.stopPropagation(), rt(bt)) : O.current = bt;
        return;
      }
      z.key === "Escape" && (z.preventDefault(), x && z.stopPropagation(), he.current = !0, He.current = null, Lt(), i == null || i(), (Ct = De.current) == null || Ct.blur());
    }
  }, L = () => {
    if (On.isSwapping() || be.current || a === !0) return;
    if (xe.current = !1, I(!1), le(null), E) {
      Lt();
      return;
    }
    if (he.current) {
      he.current = !1;
      const Ct = vr(e);
      Ue.current = Ct, _e.current = Ct.length, _.current = { start: Ct.length, end: Ct.length }, ge.current = "none", te(Ct), nt(Ct.length);
      return;
    }
    if (He.current === Ue.current) return;
    const Pe = O.current;
    O.current = "stay";
    const Ae = d ? d(Ue.current) : null;
    Ae != null && Ae.error && b || rt(Pe);
  }, we = C ? "w-full min-w-0 border-0 bg-transparent p-0 font-sans text-xs leading-4 text-[color:var(--ui-input-text)] shadow-none outline-none" : Jn("md"), ue = s ? { paddingRight: `${ye.box + 8}px` } : {}, qe = tt ? {
    color: "transparent",
    caretColor: (D == null ? void 0 : D.caretColor) ?? (D == null ? void 0 : D.color) ?? "var(--ui-input-text)"
  } : {}, Ve = {
    ...D,
    ...ue,
    ...qe,
    ...Sn ? { resize: "none", overflowWrap: "anywhere", wordBreak: "break-word" } : {}
  }, Xe = {
    ...D,
    ...ue,
    background: "transparent",
    borderColor: "transparent",
    boxShadow: "none",
    outline: "none"
  }, yt = Sn ? { whiteSpace: "pre-wrap", overflowWrap: "anywhere", wordBreak: "break-word" } : { whiteSpace: "pre", width: "max-content" }, Ye = tt ? {
    segments: ht,
    boxRef: F,
    innerRef: Y,
    boxClassName: `${we} ${q} pointer-events-none absolute inset-0 z-0 select-none overflow-hidden whitespace-pre border-transparent bg-transparent ${Sn ? "whitespace-pre-wrap" : ""}`,
    boxStyle: Xe,
    innerStyle: yt
  } : null;
  return /* @__PURE__ */ A(
    "div",
    {
      "data-formula-input-root": !0,
      "data-formula-field": !0,
      ...se ? { "data-testid": se } : {},
      className: `relative inline-flex flex-col gap-1 ${P}`,
      onMouseDown: (z) => {
        z.target !== De.current && z.preventDefault();
      },
      children: [
        /* @__PURE__ */ p(
          xv,
          {
            anchorRef: Se,
            fieldBoxRef: Te,
            leading: M,
            useTextarea: Sn,
            bare: C,
            fieldChrome: we,
            inputClassName: q,
            fieldInlineStyle: Ve,
            mirror: Ye,
            input: {
              value: Q,
              readOnly: E,
              ariaLabel: w,
              placeholder: T,
              suggestionsOpen: Ee,
              previewError: it,
              previewDescribesError: mn,
              errorId: ie,
              onChange: $n,
              onKeyDown: jn,
              onKeyUp: Pt,
              onClick: Pt,
              onSelect: Pt,
              onScroll: kn,
              onCompositionStart: () => {
                ce.current = !0, Ke(!0), le(null);
              },
              onCompositionEnd: () => {
                ce.current = !1, Ke(!1), Pt();
              },
              onFocus: () => {
                E || (xe.current = !0, I(!0), le(null), He.current = null, he.current = !1, a !== !0 && (be.current = !1), Pt());
              },
              onBlur: L
            },
            setInputNode: Wt,
            icon: ye,
            showBookButton: !!s,
            readOnly: E,
            onBookClick: et
          }
        ),
        m === "below" && It && Be && /* @__PURE__ */ p(
          Wu,
          {
            preview: Be,
            errorId: ie,
            errorIsResult: Rt,
            placement: "below"
          }
        ),
        /* @__PURE__ */ p(
          vv,
          {
            open: Ut,
            anchorRef: Se,
            preview: Be,
            errorId: ie,
            errorIsResult: Rt
          }
        ),
        Ee && lt && /* @__PURE__ */ p(
          kv,
          {
            menuKey: Je,
            menuRef: j,
            anchorRef: Se,
            suggestionResult: lt,
            searchItems: K,
            searchGroups: oe,
            panelWidth: V,
            menuMaxHeight: W,
            renderSuggestion: u,
            onSelectSuggestion: pn,
            onDismiss: () => le(Q)
          }
        )
      ]
    }
  );
}
function Sv(t) {
  return t === "error" ? "text-rose-500" : t === "warning" ? "text-amber-600" : "text-[color:var(--ui-text-faint)]";
}
function Cv(t) {
  return t === "error" ? "text-rose-500" : t === "warning" ? "text-amber-600" : "text-[color:var(--ui-text-strong)]";
}
function vx({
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
  const [k, S] = ae(""), [C, M] = ae("all"), [D, E] = ae(null), [w, T] = ae(null), R = N(null), P = N(null), q = N(null), V = kr().replace(/[^a-zA-Z0-9_-]/g, ""), W = We(() => ({
    ...c ? { labels: c } : {},
    ...u ? { order: u } : {}
  }), [c, u]), G = We(() => ju(n, k), [n, k]), J = We(() => As(G, W), [W, G]), U = We(() => As(n, W), [n, W]), se = We(
    () => [
      { key: "all", label: h },
      ...U.map((O) => ({ key: O.key, label: O.label }))
    ],
    [U, h]
  ), fe = We(() => {
    const O = { all: G.length };
    for (const xe of G) {
      const ce = Zr(xe);
      O[ce] = (O[ce] ?? 0) + 1;
    }
    return O;
  }, [G]), me = We(
    () => C === "all" ? G : G.filter((O) => Zr(O) === C),
    [C, G]
  ), I = We(
    () => me.find((O) => O.key === D) ?? me[0] ?? null,
    [D, me]
  ), Oe = I ? me.findIndex((O) => O.key === I.key) : -1, Ke = m && !!g;
  if (de(() => {
    t && (S(""), M("all"), E(null), T(null));
  }, [t]), de(() => {
    f === "book" && (!D && me.length > 0 || D && me.length > 0 && !me.some((O) => O.key === D)) && E(me[0].key);
  }, [D, f, me]), de(() => {
    var xe, ce;
    if (f !== "book" || Oe < 0) return;
    const O = (xe = P.current) == null ? void 0 : xe.querySelector(`[data-formula-browser-index="${Oe}"]`);
    (ce = O == null ? void 0 : O.scrollIntoView) == null || ce.call(O, { block: "nearest" });
  }, [C, k, Oe, f]), de(() => () => {
    q.current && window.clearTimeout(q.current);
  }, []), !t) return null;
  const Me = (O) => {
    O.disabled || r(O) === !1 || i && e();
  };
  if (f === "simple")
    return /* @__PURE__ */ p(
      Co,
      {
        open: !0,
        onClose: e,
        title: o,
        icon: s,
        width: d,
        footer: /* @__PURE__ */ p(ps, { children: /* @__PURE__ */ p(ir, { variant: "ghost", onClick: e, children: "Close" }) }),
        children: /* @__PURE__ */ A("div", { className: "flex flex-col gap-3 p-4", "data-formula-browser": !0, "data-formula-browser-variant": "simple", children: [
          /* @__PURE__ */ p(
            "input",
            {
              type: "text",
              value: k,
              onChange: (O) => S(O.target.value),
              placeholder: a,
              "aria-label": "Search formula browser",
              spellCheck: !1,
              autoFocus: !0,
              className: `w-full ${Jn("md")}`,
              "data-formula-browser-search": !0
            }
          ),
          J.length === 0 ? /* @__PURE__ */ p("p", { className: "py-6 text-center text-xs text-[color:var(--ui-text-muted)]", role: "status", children: l }) : /* @__PURE__ */ p("div", { className: "flex max-h-[55vh] flex-col gap-4 overflow-y-auto pr-1", "data-formula-browser-results": !0, children: J.map((O) => /* @__PURE__ */ A("section", { "data-formula-browser-group": O.key, className: "flex flex-col gap-1", children: [
            /* @__PURE__ */ p("h3", { className: "px-1 text-[11px] font-semibold uppercase tracking-wide text-[color:var(--ui-text-muted)]", children: O.label }),
            /* @__PURE__ */ p("ul", { role: "list", className: "flex flex-col gap-0.5", children: O.entries.map((xe) => /* @__PURE__ */ p("li", { children: /* @__PURE__ */ p(
              "button",
              {
                type: "button",
                disabled: xe.disabled,
                "data-formula-browser-entry": xe.key,
                onClick: () => Me(xe),
                className: "flex w-full items-start gap-3 rounded-[var(--ui-radius-btn)] px-2 py-1.5 text-left transition-colors hover:bg-[var(--ui-item-hover-bg)] disabled:opacity-40 disabled:pointer-events-none",
                children: /* @__PURE__ */ A("span", { className: "min-w-0 flex-1", children: [
                  /* @__PURE__ */ p("span", { className: "block truncate text-xs font-semibold text-[color:var(--ui-text-strong)]", children: xe.label }),
                  xe.detail && /* @__PURE__ */ p("span", { className: "block text-xs text-[color:var(--ui-text-muted)]", children: xe.detail }),
                  xe.example && /* @__PURE__ */ p("code", { className: "mt-0.5 block break-words text-[11px] text-[color:var(--ui-text-faint)]", children: xe.example })
                ] })
              }
            ) }, xe.key)) })
          ] }, O.key)) })
        ] })
      }
    );
  const le = (O) => y ? O.disabled ? "none" : y(O) : mv(O, { showInsert: m, canReferenceLine: Ke }), ke = (O) => {
    if (!O) return null;
    const xe = le(O);
    if (xe === "insert")
      return {
        kind: "insert",
        label: "Insert",
        icon: /* @__PURE__ */ p(Sa, { className: "w-3.5 h-3.5", "aria-hidden": "true" })
      };
    if (xe === "reference-line")
      return {
        kind: "reference",
        label: "Insert @",
        icon: /* @__PURE__ */ p(Sa, { className: "w-3.5 h-3.5", "aria-hidden": "true" })
      };
    if (xe === "copy") {
      const ce = w === O.key;
      return {
        kind: "copy",
        label: ce ? "Copied" : "Copy syntax",
        icon: ce ? /* @__PURE__ */ p(ur, { className: "w-3.5 h-3.5", "aria-hidden": "true" }) : /* @__PURE__ */ p(Ml, { className: "w-3.5 h-3.5", "aria-hidden": "true" })
      };
    }
    return null;
  }, Se = (O, xe = ke(O)) => {
    var ce;
    if (!(!O || !xe)) {
      if (xe.kind === "insert") {
        if (x || r(O) === !1) return;
        i && e();
        return;
      }
      if (xe.kind === "reference") {
        if (x) return;
        g == null || g(), i && e();
        return;
      }
      if (xe.kind === "copy") {
        const Re = O.copyText ?? O.insert ?? O.key;
        b ? b(Re, O) : typeof navigator < "u" && ((ce = navigator.clipboard) != null && ce.writeText) && navigator.clipboard.writeText(Re).catch(() => {
        }), T(O.key), q.current && window.clearTimeout(q.current), q.current = window.setTimeout(() => T(null), 1500);
      }
    }
  }, Te = () => {
    var O;
    (O = R.current) == null || O.focus();
  }, F = (O) => {
    E(O.key), Te();
  }, Y = (O) => {
    if (me.length === 0) return;
    const xe = Oe >= 0 ? Oe : 0, ce = Math.max(0, Math.min(me.length - 1, xe + O));
    E(me[ce].key);
  }, j = (O) => {
    if (!sn(O)) {
      if (O.key === "ArrowDown") {
        O.preventDefault(), Y(1);
        return;
      }
      if (O.key === "ArrowUp") {
        O.preventDefault(), Y(-1);
        return;
      }
      if (O.key === "Home" && O.target === R.current) {
        O.preventDefault(), me.length > 0 && E(me[0].key);
        return;
      }
      if (O.key === "End" && O.target === R.current) {
        O.preventDefault(), me.length > 0 && E(me[me.length - 1].key);
        return;
      }
      if (O.key === "Enter") {
        if (O.target.tagName === "BUTTON") return;
        O.preventDefault(), Se(I);
      }
    }
  }, he = (O) => `${V}-row-${O}`, be = (O) => {
    var ce;
    const xe = Zr(O);
    return ((ce = se.find((Re) => Re.key === xe)) == null ? void 0 : ce.label) ?? xe;
  }, Fe = ke(I), Ce = I ? /* @__PURE__ */ A(
    "div",
    {
      className: "flex min-h-0 flex-col overflow-y-auto scrollbar-custom border-t border-[color:var(--ui-border)] p-4 md:w-[260px] md:shrink-0 md:border-l md:border-t-0",
      "data-formula-browser-details": !0,
      children: [
        /* @__PURE__ */ p("div", { className: "text-[10px] font-semibold uppercase tracking-wider text-[color:var(--ui-text-faint)]", children: be(I) }),
        /* @__PURE__ */ p("h3", { className: "mt-1 break-words font-mono text-[13px] font-semibold leading-snug text-[color:var(--ui-text-strong)]", children: I.label }),
        I.result && /* @__PURE__ */ p(
          "p",
          {
            className: `mt-1 break-words text-[11.5px] leading-snug tabular-nums ${Cv(I.result.tone)}`,
            "data-formula-browser-result": !0,
            children: I.result.text
          }
        ),
        I.detail && /* @__PURE__ */ p("p", { className: "mt-2 break-words text-[12px] leading-relaxed text-[color:var(--ui-text-muted)]", children: I.detail }),
        I.example && /* @__PURE__ */ A(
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
    Co,
    {
      open: !0,
      onClose: e,
      title: o,
      icon: s,
      width: d,
      footer: /* @__PURE__ */ p(ps, { children: /* @__PURE__ */ A("div", { className: "flex w-full items-center gap-2", "data-formula-browser-footer": !0, children: [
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
          /* @__PURE__ */ p(ir, { variant: "ghost", onClick: e, children: "Close" }),
          Fe && /* @__PURE__ */ A(
            ir,
            {
              variant: "hero",
              onClick: () => Se(I, Fe),
              disabled: x && Fe.kind !== "copy",
              "data-formula-browser-action": Fe.kind,
              children: [
                Fe.icon,
                " ",
                Fe.label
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
          onKeyDown: j,
          children: [
            /* @__PURE__ */ A("div", { className: "shrink-0 border-b border-[color:var(--ui-border)] px-4 py-3", children: [
              /* @__PURE__ */ p(
                "input",
                {
                  ref: R,
                  className: `${Jn("md")} w-full`,
                  value: k,
                  onChange: (O) => {
                    S(O.target.value), M("all"), E(null), T(null);
                  },
                  placeholder: a,
                  "aria-label": "Search formula browser",
                  role: "combobox",
                  "aria-expanded": "true",
                  "aria-controls": `${V}-listbox`,
                  "aria-autocomplete": "list",
                  "aria-activedescendant": Oe >= 0 ? he(Oe) : void 0,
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
                  className: `${Jn("sm")} w-full`,
                  "data-formula-browser-category-select": !0,
                  children: se.map((O) => /* @__PURE__ */ A("option", { value: O.key, children: [
                    O.label,
                    " (",
                    fe[O.key] ?? 0,
                    ")"
                  ] }, O.key))
                }
              ) })
            ] }),
            /* @__PURE__ */ A("div", { className: "sr-only", role: "status", "aria-live": "polite", "data-formula-browser-count": !0, children: [
              me.length,
              " ",
              me.length === 1 ? "result" : "results",
              k.trim() ? ` for ${k.trim()}` : ""
            ] }),
            /* @__PURE__ */ A("div", { className: "flex min-h-0 flex-1 flex-col md:flex-row", children: [
              /* @__PURE__ */ p(
                "nav",
                {
                  className: "hidden w-[150px] shrink-0 flex-col gap-0.5 overflow-y-auto border-r border-[color:var(--ui-border)] p-2 md:flex",
                  "aria-label": "Formula browser categories",
                  "data-formula-browser-categories": !0,
                  children: se.map((O) => {
                    const xe = C === O.key;
                    return /* @__PURE__ */ A(
                      "button",
                      {
                        type: "button",
                        onClick: () => M(O.key),
                        "aria-pressed": xe,
                        "data-formula-browser-category": O.key,
                        className: `flex h-8 shrink-0 items-center justify-between gap-2 rounded-md px-2.5 text-left text-[11.5px] ${xe ? "bg-[var(--ui-item-hover-bg)] font-medium text-[color:var(--ui-text-strong)]" : "text-[color:var(--ui-text-muted)] hover:bg-[var(--ui-item-hover-bg)] hover:text-[color:var(--ui-text-strong)]"}`,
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
                  ref: P,
                  className: "min-h-0 flex-1 overflow-y-auto scrollbar-custom p-1.5",
                  id: `${V}-listbox`,
                  role: "listbox",
                  "aria-label": "Formula browser results",
                  "data-formula-browser-results": !0,
                  children: me.length === 0 ? /* @__PURE__ */ A("div", { className: "flex flex-col items-center gap-2.5 px-3 py-8 text-center", "data-formula-browser-empty": !0, children: [
                    /* @__PURE__ */ p("p", { className: "text-[12px] leading-relaxed text-[color:var(--ui-text-faint)]", children: k.trim() ? `No matches for “${k.trim()}”.` : l }),
                    k.trim() && /* @__PURE__ */ p(
                      "button",
                      {
                        type: "button",
                        onClick: () => {
                          S(""), M("all"), E(null), T(null), Te();
                        },
                        className: "rounded-md border border-[color:var(--ui-border)] px-2.5 py-1 text-[11px] font-medium text-[color:var(--ui-text-strong)] hover:bg-[var(--ui-item-hover-bg)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ui-accent-focus)]",
                        children: "Clear search"
                      }
                    )
                  ] }) : me.map((O, xe) => {
                    var ie, ye;
                    const ce = (I == null ? void 0 : I.key) === O.key, Re = O.summary ?? ((ie = O.result) == null ? void 0 : ie.text) ?? "", H = O.summaryTone ?? ((ye = O.result) == null ? void 0 : ye.tone) ?? "normal";
                    return /* @__PURE__ */ A(
                      "button",
                      {
                        type: "button",
                        id: he(xe),
                        role: "option",
                        "aria-selected": ce,
                        disabled: O.disabled,
                        "data-formula-browser-row": O.key,
                        "data-formula-browser-index": xe,
                        "data-formula-browser-entry": O.key,
                        onClick: () => F(O),
                        onDoubleClick: () => Se(O),
                        className: `flex h-[34px] w-full cursor-default select-none items-center gap-2 rounded-md px-2.5 text-left disabled:opacity-40 disabled:pointer-events-none ${ce ? "bg-[var(--ui-item-hover-bg)]" : "hover:bg-[var(--ui-item-hover-bg)]"}`,
                        children: [
                          /* @__PURE__ */ p(
                            "span",
                            {
                              className: "min-w-0 flex-1 truncate font-mono text-[12px] text-[color:var(--ui-text-strong)]",
                              title: O.label,
                              children: O.label
                            }
                          ),
                          Re && /* @__PURE__ */ p(
                            "span",
                            {
                              className: `max-w-[46%] shrink-0 truncate text-[11px] tabular-nums ${Sv(H)}`,
                              title: Re,
                              children: Re
                            }
                          )
                        ]
                      },
                      O.key
                    );
                  })
                }
              ),
              Ce
            ] })
          ]
        }
      )
    }
  );
}
export {
  hn as ALL_COLUMNS_PRESET_ID,
  oi as ALL_COLUMNS_PRESET_NAME,
  jt as Button,
  Tb as CardSection,
  Bs as CheckMark,
  Jl as Checkbox,
  ub as Checklist,
  wb as ChromeHeader,
  xb as ContentRow,
  Zv as ContextMenu,
  tb as ContextMenuDivider,
  eb as ContextMenuItem,
  nb as ContextMenuSub,
  ua as DATE_TIME_SUPPORTED_OPERATORS,
  Py as DEFAULT_STAT_EXCLUDED_ROLES,
  Su as DRAG_ACTIVATION_DISTANCE,
  of as DROPDOWN_MAX_HEIGHT,
  cb as DatePicker,
  ib as DialogProvider,
  Yg as DragGrip,
  jr as DropdownItem,
  Wi as DropdownMenu,
  sc as DropdownSubmenu,
  _s as DropdownThemeContext,
  Bg as FONTS,
  fb as FloatingChrome,
  lb as FloatingToggle,
  Hg as FontMenu,
  Mb as FormatToolbar,
  vx as FormulaBrowserDialog,
  yx as FormulaInput,
  hy as GLIDE_COLUMN_STORE_PREFIX,
  la as GLIDE_COLUMN_STORE_VERSION,
  sx as GhostValueText,
  Ry as GlideColumnManagerDialog,
  Jb as GlideViewMenu,
  ot as IS_COARSE,
  Ud as IS_TOUCH_CAPABLE,
  Hf as ItemManagerDropdown,
  sb as LongPressMenuProvider,
  cr as MORPH_EASE,
  on as MORPH_MS,
  Ds as MORPH_OPACITY_MS,
  ji as MenuHighlightContext,
  rc as MenuSearchContext,
  Co as Modal,
  ps as ModalFooter,
  ir as ModalFooterButton,
  Ab as MorphActionField,
  Qg as MorphSearchField,
  Gl as NO_SELECTION_IDS,
  Eb as NumberInput,
  Rb as PickerField,
  jv as PopoutWindowContext,
  Nb as RICH_TEXT_STATE_IDLE,
  db as RadioList,
  Fg as RichTextEditor,
  Wg as SCRUB_PX_PER_STEP,
  Eu as SearchMenu,
  bb as SectionHeader,
  vb as Seg,
  So as SelectionCheck,
  Ul as SelectionContext,
  Ql as SelectionFooter,
  rx as SelectionStatsBar,
  kb as StructureControls,
  Vs as SubmenuContext,
  Qv as TAB_PILL,
  mh as TB_BTN,
  eo as TB_BTN_ICON,
  gh as TB_DANGER,
  fc as TB_DIVIDER,
  yh as TB_INPUT,
  yb as TB_NUM,
  bh as TB_PICKER,
  hb as TB_ROW_LABEL,
  vh as TB_SEG,
  pb as TB_TOGGLE,
  gb as TB_TOGGLE_OFF,
  mb as TB_TOGGLE_ON,
  Xl as TabFace,
  Jv as ThemeProvider,
  Xv as ThemeScope,
  Sg as Token,
  kg as TokenChipView,
  Rg as TokenCompounds,
  to as ToolButton,
  mr as Tooltip,
  Ps as ZOOM_FROM,
  Hb as activeGlideColumnPresetId,
  rv as addClockMinutes,
  Bu as applyCalendarOffset,
  Kb as applyGlideColumnPreset,
  $u as buildEditCommitBatch,
  iy as buildSearchMenuRows,
  xy as builtInAllColumnsPreset,
  uf as buttonCloudOf,
  Zg as canEditRecordItem,
  sa as clampNumber,
  Ku as clockMinutes,
  Qd as cloneOverlayClose,
  re as coarsePx,
  Xb as commitEditOperation,
  ty as composeEditedMultiText,
  Fy as computeSelectionStats,
  qy as computeSelectionStatsChunked,
  vf as countHidden,
  By as countReducer,
  gx as createCatalogSuggestionProvider,
  cx as createClockAdapter,
  lx as createDateAdapter,
  ux as createDurationAdapter,
  Qb as createEditSession,
  fl as defaultGlideColumnLayout,
  tx as defaultSelectionStatReducers,
  Vy as defaultSelectionStatView,
  Bb as deleteGlideColumnPreset,
  Di as editCellKey,
  jb as emptyGlideColumnStore,
  rl as enterTarget,
  Cb as escapeHtml,
  nv as formatClockTime,
  av as formatDateTimeOperator,
  ax as formatDateValue,
  iv as formatDurationValue,
  dl as formatPickerValues,
  Zr as formulaCatalogCategory,
  As as formulaCatalogGroups,
  pv as formulaDecorationSegments,
  _u as formulaFragmentAt,
  tf as frameFromParts,
  Il as getCoarseScale,
  _i as getDropdownClasses,
  Uv as getHardwareKeyboard,
  Yv as getLastPointerType,
  Gy as ghostCanReset,
  ox as ghostOriginLabel,
  Uy as ghostPresentation,
  Jy as ghostResetLabel,
  Yy as ghostValue,
  ix as ghostValueFromLayer,
  wy as glideColumnPresetList,
  yy as glideColumnReorderTargetIndex,
  Vb as glideColumnStoreKey,
  ai as glideColumnZoneKeys,
  $i as glideColumnZoneOfKey,
  gy as glideColumnZones,
  Cy as glidePresetNameError,
  Ny as glidePresetWidths,
  _b as groupGlideColumns,
  Ma as groupSelectionState,
  uy as hasPickerMatch,
  Jn as inputCls,
  hv as insertFormulaText,
  Ug as isDragActivated,
  Ub as isGlideCellSelectable,
  sn as isImeConfirm,
  Qf as isInteractiveElement,
  qr as isLinkedBoundary,
  Wv as isPhoneViewport,
  ds as isTouchLike,
  Du as iterateSelectionCells,
  Ms as lastPickerSegment,
  Cs as linkedParentOf,
  ry as matchSearchItem,
  jy as maxReducer,
  Hy as meanReducer,
  Zb as medianReducer,
  Wl as menuAttributesOf,
  Ki as menuThemeOf,
  _y as minReducer,
  Pb as moveGlideColumn,
  Mg as nearestChainEdge,
  ll as nearestDragTarget,
  Ll as nearestOverlayOrigin,
  vy as nextGlideColumnMove,
  Ru as normalizeEditOperation,
  ca as normalizeGlideColumnSpecs,
  wu as normalizeSpaces,
  Fl as observeFrame,
  gn as orderByCatalogue,
  Ur as overlayMorphEnabled,
  Zy as parseCalendarOffset,
  tv as parseClockInput,
  Qy as parseDateInput,
  da as parseDurationInput,
  Wb as parseGlideColumnStore,
  ny as parseSearchTags,
  sv as parseTypedMathInput,
  ly as pickerCommittedKeys,
  lr as pickerItemKey,
  Tu as pickerItemLabel,
  sy as pickerSegments,
  dx as planDateTimeEntry,
  hx as planDateTimeMath,
  px as planDateTimeMathAcrossTargets,
  fx as planDateTimePaste,
  $y as planEditOperation,
  Xd as playOverlayClose,
  Jd as playOverlayOpen,
  nl as preprocessTokenHtml,
  ky as presetListFor,
  fv as previewTypedMath,
  Wy as rangeReducer,
  Sr as readFrame,
  Yb as remapGlideSpan,
  Fb as renameGlideColumnPreset,
  by as reorderGlideColumn,
  zb as resetGlideColumnOrder,
  Eg as resolveCompoundArrow,
  mv as resolveFormulaBrowserAction,
  Rn as resolveGlideColumns,
  gr as resolvePickerSegment,
  ul as resolvePickerText,
  ey as resolveRecordEdit,
  Db as revealGlideColumns,
  Qn as revealRowInScroller,
  ef as safeAreaInsets,
  rr as sameSelection,
  bg as sanitizeRichText,
  Ob as saveGlideColumnPreset,
  qg as scrubbedValue,
  ju as searchFormulaCatalog,
  Ey as searchGlideColumns,
  Mu as searchMenuContent,
  cf as segModeOf,
  zy as selectionStatsRanges,
  qb as serializeGlideColumnStore,
  qv as setCoarseScale,
  Lb as setGlideColumnFrozen,
  Na as setSelected,
  my as showAllGlideColumns,
  Ib as snapshotGlideColumnLayout,
  mx as splitFormulaEntry,
  jg as steppedValue,
  vr as stripFormulaEntryPrefix,
  Sb as stripRichText,
  xg as stripTokenWrappers,
  Ky as sumReducer,
  $b as toggleGlideColumn,
  yf as toggleSelected,
  Gn as tokenChainAt,
  Vr as tokenChainAtBoundary,
  Cg as tokenIndexAt,
  Ii as tokenKey,
  Ng as tokenLinkFlags,
  Tg as tokenSpaceMarkerRanges,
  ex as uniqueCountReducer,
  dy as unknownPickerValues,
  Vv as useCoarse,
  Oo as useCoarseItemTap,
  kt as useCoarseScale,
  ar as useCoarseSize,
  zi as useCurrentDocument,
  Oi as useCurrentWindow,
  rb as useDialog,
  Ls as useDropdownPosition,
  js as useDropdownTheme,
  nx as useGlideSelectionStats,
  Gv as useHardwareKeyboard,
  lc as useInputSize,
  qs as useItemSize,
  en as useKitTheme,
  Gd as useLastPointerType,
  ob as useLongPressOptOut,
  Ys as useMenuHighlight,
  Of as useMenuSearch,
  Bi as useOverlayMorph,
  $s as usePopoutWindow,
  Ar as usePortalTarget,
  ql as useRevealRowOnOpen,
  Yl as useSelection,
  bf as useSelectionContext,
  ph as useSlidingPill,
  ab as useTouchMode,
  Jg as useVerticalDragReorder,
  Gg as verticalDragTransforms,
  Zd as visualViewportBox,
  Gb as withGlideCellSelectable
};
