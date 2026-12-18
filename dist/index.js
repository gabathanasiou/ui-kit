"use client";
var ju = Object.defineProperty;
var Wu = (n, e, t) => e in n ? ju(n, e, { enumerable: !0, configurable: !0, writable: !0, value: t }) : n[e] = t;
var ji = (n, e, t) => Wu(n, typeof e != "symbol" ? e + "" : e, t);
import { jsx as p, jsxs as A, Fragment as Et } from "react/jsx-runtime";
import St, { useContext as $n, createContext as Ln, useState as re, useEffect as le, useRef as k, useCallback as Q, useLayoutEffect as mt, useMemo as Ye, useId as Xr, useImperativeHandle as Ns } from "react";
import * as yt from "@radix-ui/react-dropdown-menu";
import { Minus as qu, Check as Sr, Search as xi, X as Cr, Pencil as Vu, CopyPlus as gl, Trash2 as is, RotateCcw as Qr, Plus as Mo, ChevronRight as uo, ChevronLeft as yl, ArrowUp as Yu, ArrowDown as Uu, ChevronDown as An, Underline as Gu, Strikethrough as Ju, RemoveFormatting as Xu, Link as Qu, ChevronUp as Zu, GripVertical as ed, Info as td, Anchor as nd, Eye as oo, Lock as rd, PinOff as id, Pin as od, Columns3 as vl, Copy as sd, BookOpen as ad } from "lucide-react";
import { computePosition as ld, offset as bl, flip as xl, shift as wl, size as cd, useFloating as ud, autoUpdate as dd } from "@floating-ui/react-dom";
import * as cr from "@radix-ui/react-dialog";
import { createPortal as Eo, flushSync as fd } from "react-dom";
import { mergeAttributes as hd, ReactNodeViewRenderer as pd, NodeViewWrapper as md, useEditor as gd, EditorContent as yd } from "@tiptap/react";
import { PluginKey as Mn, Plugin as Pn, Selection as qr, TextSelection as Xt, NodeSelection as cn, AllSelection as vd } from "@tiptap/pm/state";
import { DecorationSet as Wi, Decoration as bd } from "@tiptap/pm/view";
import xd from "@tiptap/starter-kit";
import wd from "@tiptap/extension-placeholder";
import { TextStyle as kd, FontFamily as Sd, FontSize as Cd } from "@tiptap/extension-text-style";
import Nd from "@tiptap/extension-color";
import Md from "@tiptap/extension-link";
import Ed from "@tiptap/extension-underline";
import Td from "@tiptap/suggestion";
import { Mention as Ad } from "@tiptap/extension-mention";
import { createRoot as Rd } from "react-dom/client";
const Id = "[data-modal-stack]", Dd = 'a[href], button, input, select, textarea, [tabindex], [contenteditable="true"], [role="button"], [role="link"], [role="menuitem"], [role="option"], [role="checkbox"], [role="radio"], [role="switch"], [role="tab"]', ss = 'a[href], button:not(:disabled), input:not(:disabled), select:not(:disabled), textarea:not(:disabled), [tabindex]:not([tabindex="-1"]), [contenteditable="true"]', $d = 2, Ld = 4, fo = /* @__PURE__ */ new WeakMap();
function ho(n) {
  if (!n || typeof n != "object") return !1;
  const e = n;
  return e.nodeType === 1 && typeof e.closest == "function" && typeof e.querySelectorAll == "function" && !!e.ownerDocument;
}
function hn(n) {
  if (!ho(n)) return !1;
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
function Hn(n) {
  var r;
  if (!hn(n) || !n.isConnected) return !1;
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
function lr(n, e) {
  if (!Hn(n)) return !1;
  try {
    n.focus();
  } catch {
    return !1;
  }
  return e.activeElement === n;
}
function wi(n) {
  if (!hn(n) || !n.isConnected) return { next: [], prev: [] };
  const e = n.ownerDocument, t = Array.from(e.querySelectorAll(ss)).filter((o) => hn(o) && o !== n && !n.contains(o) && Hn(o)), r = [], i = [];
  for (const o of t) {
    const s = n.compareDocumentPosition(o);
    s & Ld ? r.push(o) : s & $d && i.unshift(o);
  }
  return { next: r, prev: i };
}
function Pd(n) {
  let e = null;
  if (ho(n))
    e = n;
  else if (n && typeof n == "object") {
    const r = n.parentElement;
    ho(r) && (e = r);
  }
  if (!e) return null;
  const t = e.closest(Dd);
  return hn(t) ? t : hn(e) ? e : null;
}
function zd(n) {
  return fo.get(n);
}
function Od() {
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
function Ii(n) {
  let e = n ? zd(n) : void 0;
  if (e || (e = Od(), n && fo.set(n, e)), !n || typeof n.addEventListener != "function" || e.installed) return e;
  e.installed = !0;
  const t = (a) => ({
    el: a,
    seq: ++e.seq,
    ...wi(a)
  }), r = (a) => {
    e.lastRestore = null;
    const l = Pd(a.target);
    e.pointer = l ? t(l) : null;
  }, i = (a) => {
    const l = a.target;
    hn(l) && l !== n.body && (e.lastRestore = null, e.focused = t(l));
  }, o = () => Fd(n);
  n.addEventListener("pointerdown", r, !0), n.addEventListener("click", r, !0), n.addEventListener("focusin", i, !0);
  const s = n.defaultView;
  return s == null || s.addEventListener("pagehide", o), s == null || s.addEventListener("beforeunload", o), e.cleanup = () => {
    n.removeEventListener("pointerdown", r, !0), n.removeEventListener("click", r, !0), n.removeEventListener("focusin", i, !0), s == null || s.removeEventListener("pagehide", o), s == null || s.removeEventListener("beforeunload", o);
  }, e;
}
function Fd(n) {
  var t;
  if (!n) return;
  const e = fo.get(n);
  if (e)
    try {
      (t = e.cleanup) == null || t.call(e);
    } finally {
      e.cleanup = null, e.installed = !1, e.pointer = null, e.focused = null, e.lastRestore = null, fo.delete(n);
    }
}
typeof document < "u" && Ii(document);
function Bd(n, e) {
  var d, f;
  const t = Ii(n), r = (h) => hn(h) && hn(e) && e.contains(h), i = hn(n.activeElement) && !r(n.activeElement) ? n.activeElement : null, o = i && Hn(i) ? i : null, s = i ? ((d = t.focused) == null ? void 0 : d.el) === i ? t.focused.seq : ((f = t.pointer) == null ? void 0 : f.el) === i ? t.pointer.seq : 0 : 0, a = [t.pointer, t.focused].filter((h) => !!h && !r(h.el)).sort((h, m) => m.seq - h.seq)[0];
  let l = null, c = [], u = [];
  return a && a.seq > s ? Hn(a.el) ? (l = a.el, { next: c, prev: u } = wi(l)) : (c = a.next, u = a.prev) : o ? (l = o, { next: c, prev: u } = wi(l)) : a && (c = a.next, u = a.prev), { doc: n, opener: l, next: c, prev: u, openSeq: ++t.openSeq };
}
function Kd(n, e) {
  const t = n.doc, r = Ii(t), i = hn(t.activeElement) ? t.activeElement : null, o = !!i && ho(e) && e.contains(i), s = i && !o && Hn(i) ? i : null;
  if (s) {
    const f = r.lastRestore;
    if (!(!!f && f.el === s && n.openSeq < f.openSeq)) return "kept";
  }
  const a = (f) => (r.lastRestore = { el: f, openSeq: n.openSeq }, "restored");
  if (lr(n.opener, t)) return a(n.opener);
  for (const f of n.next)
    if (lr(f, t)) return a(f);
  for (const f of n.prev)
    if (lr(f, t)) return a(f);
  const l = Array.from(t.querySelectorAll(Id)).filter((f) => hn(f) && f.getAttribute("data-state") === "open" && !!f.ownerDocument && f.ownerDocument === t), c = l[l.length - 1] ?? null;
  if (c) {
    const f = Array.from(c.querySelectorAll(ss)).find(Hn) ?? null;
    if (lr(f, t)) return a(f);
    if (Hn(c) && lr(c, t)) return a(c);
  }
  const u = t.querySelector('main, [role="main"]');
  if (hn(u) && Hn(u)) {
    if (lr(u, t)) return a(u);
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
  const d = Array.from(t.querySelectorAll(ss)).find(Hn) ?? null;
  return lr(d, t) ? a(d) : "none";
}
const Ms = Ln(null), Hd = Ms.Provider;
function _d({ value: n, children: e }) {
  return n != null && n.document && Ii(n.document), /* @__PURE__ */ p(Hd, { value: n, children: e });
}
const Tv = Object.assign(Ms, {
  Provider: _d
});
function Es() {
  const n = $n(Ms);
  return n != null && n.document && Ii(n.document), n;
}
function si() {
  const n = Es();
  return n ? n.document.body : null;
}
function To() {
  const n = Es();
  return n ? n.document : typeof document < "u" ? document : null;
}
function Di() {
  return Es() ?? (typeof window < "u" ? window : null);
}
const ai = typeof window < "u", rt = ai && window.matchMedia("(pointer: coarse)").matches, jd = ai && (window.matchMedia("(any-pointer: coarse)").matches || navigator.maxTouchPoints > 0);
function Av() {
  return ai && window.matchMedia("(max-width: 600px)").matches;
}
let Ao = 0.5;
const ki = /* @__PURE__ */ new Set();
function Rv(n) {
  Ao = Math.max(0, Math.min(1, n)), ki.forEach((e) => e());
}
function kl() {
  return Ao;
}
function Iv() {
  const [, n] = re(0);
  return le(() => {
    const e = () => n((t) => t + 1);
    return ki.add(e), () => {
      ki.delete(e);
    };
  }, []), rt && Ao > 0;
}
function bt() {
  const [, n] = re(0);
  return le(() => {
    const e = () => n((t) => t + 1);
    return ki.add(e), () => {
      ki.delete(e);
    };
  }, []), Ao;
}
function G(n, e, t) {
  return rt ? Math.round(n + (e - n) * t) : n;
}
function er(n, e) {
  const t = bt();
  return rt && t > 0 ? {
    padding: `${G(n.py, e.py, t)}px ${G(n.px, e.px, t)}px`,
    fontSize: `${G(n.fs, e.fs, t)}px`
  } : { padding: `${n.py}px ${n.px}px`, fontSize: `${n.fs}px` };
}
function $i() {
  const n = bt(), e = rt && n > 0;
  return {
    box: e ? G(28, 36, n) : 20,
    icon: e ? G(16, 20, n) : 14
  };
}
function as(n) {
  return n === "touch" || n === "pen";
}
let Br = null;
const ls = /* @__PURE__ */ new Set();
ai && window.addEventListener("pointerdown", (n) => {
  Br = n.pointerType, ls.forEach((e) => e());
}, !0);
function Dv() {
  return Br;
}
function Wd() {
  const [, n] = re(0), e = k(Br);
  return le(() => {
    const t = () => {
      e.current !== Br && (e.current = Br, n((r) => r + 1));
    };
    return ls.add(t), () => {
      ls.delete(t);
    };
  }, []), Br;
}
const Sl = ["(any-hover: hover)", "(any-pointer: fine)"];
function Cl() {
  return ai ? Sl.some((n) => window.matchMedia(n).matches) : !1;
}
let po = Cl();
const cs = /* @__PURE__ */ new Set();
function ya(n) {
  po !== n && (po = n, cs.forEach((e) => e()));
}
var ml;
if (ai) {
  const n = () => ya(Cl());
  for (const s of Sl) {
    const a = window.matchMedia(s);
    (ml = a.addEventListener) == null || ml.call(a, "change", n);
  }
  window.addEventListener("focus", n), document.addEventListener("visibilitychange", n);
  const e = window.setInterval(() => {
    document.visibilityState === "visible" && n();
  }, 2e3);
  window.addEventListener("pagehide", () => window.clearInterval(e)), window.addEventListener("keydown", (s) => {
    s.isComposing || s.keyCode !== 229 && (s.key === "Enter" || s.key === "Backspace" || s.key === "Process" || s.key === "Unidentified" || ya(!0));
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
function $v() {
  return po;
}
function Lv() {
  const [, n] = re(0);
  return le(() => {
    const e = () => n((t) => t + 1);
    return cs.add(e), () => {
      cs.delete(e);
    };
  }, []), po;
}
const Qt = 220, nr = "cubic-bezier(0.32, 0.72, 0, 1)", Ts = 170, As = 0.94;
function Nl(n, e) {
  return `translate(${e.left - n.left}px, ${e.top - n.top}px) scale(${e.width / n.width}, ${e.height / n.height})`;
}
function Vr(n) {
  return n === !1 || typeof window > "u" ? !1 : !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
function mo(n, e, t, r) {
  const i = ++n.current, o = e.getBoundingClientRect();
  e.style.transition = "none", e.style.transform = Nl(o, t), e.style.transformOrigin = "0 0", e.getBoundingClientRect(), requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      n.current === i && (e.style.transition = `transform ${Qt}ms ${nr}, opacity 180ms ease`, e.style.transform = "none", window.setTimeout(() => {
        n.current === i && (e.style.transition = "", e.style.transform = "", e.style.transformOrigin = "", r == null || r());
      }, Qt + 80));
    });
  });
}
function Ml(n, e) {
  const t = e.left + e.width / 2, r = e.top + e.height / 2;
  return {
    x: t < n.left ? 0 : t > n.left + n.width ? 1 : 0.5,
    y: r < n.top ? 0 : r > n.top + n.height ? 1 : 0.5
  };
}
function El(n, e) {
  const t = (e == null ? void 0 : e()) ?? null;
  if (!t) return { x: 0.5, y: 0.5 };
  const r = n.getBoundingClientRect();
  return Ml({ left: r.left, top: r.top, width: r.width, height: r.height }, t);
}
function qd(n, e, t, r) {
  const i = ++n.current;
  e.style.visibility = "", e.style.pointerEvents = "", e.style.transition = "none", e.style.transformOrigin = "50% 50%", e.style.transform = `scale(${As})`, e.style.opacity = "0", e.getBoundingClientRect(), requestAnimationFrame(() => {
    n.current === i && requestAnimationFrame(() => {
      if (n.current !== i) return;
      const o = El(e, t);
      e.style.transformOrigin = `${o.x * 100}% ${o.y * 100}%`, e.style.transition = `transform ${Qt}ms ${nr}, opacity ${Ts}ms ease`, e.style.transform = "none", e.style.opacity = "", window.setTimeout(() => {
        n.current === i && (e.style.transition = "", e.style.transform = "", e.style.transformOrigin = "", e.style.opacity = "", r == null || r());
      }, Qt + 60);
    });
  });
}
function Vd(n, e, t, r) {
  const i = ++n.current, o = { transition: e.style.transition, transform: e.style.transform, transformOrigin: e.style.transformOrigin, opacity: e.style.opacity, pointerEvents: e.style.pointerEvents, visibility: e.style.visibility }, s = El(e, t);
  e.style.transition = `transform ${Qt}ms ${nr}, opacity ${Ts}ms ease`, e.style.transformOrigin = `${s.x * 100}% ${s.y * 100}%`, e.style.transform = `scale(${As})`, e.style.opacity = "0", e.style.pointerEvents = "none", window.setTimeout(() => {
    n.current === i && (e.style.visibility = "hidden", r == null || r(), requestAnimationFrame(() => {
      n.current !== i || e.isConnected || (e.style.transition = o.transition, e.style.transform = o.transform, e.style.transformOrigin = o.transformOrigin, e.style.opacity = o.opacity, e.style.pointerEvents = o.pointerEvents, e.style.visibility = o.visibility);
    }));
  }, Qt + 60);
}
function Yd(n, e, t) {
  const r = n.cloneNode(!0), i = n.getBoundingClientRect(), o = i.width > 0 || i.height > 0 ? i : t ?? i;
  r.setAttribute("data-morph-clone", ""), r.setAttribute("aria-hidden", "true"), r.style.pointerEvents = "none", r.style.position = "fixed", r.style.left = `${o.left}px`, r.style.top = `${o.top}px`, r.style.margin = "0", r.style.visibility = "visible", r.style.transition = "none";
  const s = (e == null ? void 0 : e()) ?? null, a = s ? Ml({ left: o.left, top: o.top, width: o.width, height: o.height }, s) : { x: 0.5, y: 0.5 };
  r.style.transformOrigin = `${a.x * 100}% ${a.y * 100}%`, n.ownerDocument.body.appendChild(r), r.getBoundingClientRect(), requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      r.isConnected && (r.style.transition = `transform ${Qt}ms ${nr}, opacity ${Ts}ms ease`, r.style.transform = `scale(${As})`, r.style.opacity = "0", window.setTimeout(() => {
        r.isConnected && r.remove();
      }, Qt + 60));
    });
  });
}
function Ro(n) {
  const e = k(null), [t, r] = re(!1), i = k(null), o = k(0), s = Q((m) => {
    if (n.ref && (n.ref.current = m), m) {
      o.current = 0, e.current = m;
      const y = m.getBoundingClientRect();
      (y.width > 0 || y.height > 0) && (i.current = { left: y.left, top: y.top, width: y.width, height: y.height }), r(!0);
      return;
    }
    const g = e.current, v = ++o.current;
    queueMicrotask(() => {
      v === o.current && e.current === g && (e.current = null, r(!1), !(!g || !n.cloneOnUnmount || !l.current) && g.style.visibility !== "hidden" && Vr(f.current) && Yd(g, u.current, i.current));
    });
  }, []), a = Q(() => {
    const m = e.current;
    if (!m || getComputedStyle(m).transform !== "none") return;
    const g = m.getBoundingClientRect();
    (g.width > 0 || g.height > 0) && (i.current = { left: g.left, top: g.top, width: g.width, height: g.height });
  }, []), l = k(n.visible);
  l.current = n.visible;
  const c = k(n.visible), u = k(n.anchor ?? null);
  u.current = n.anchor ?? null;
  const d = k(n.onClosed);
  d.current = n.onClosed;
  const f = k(n.morph !== !1);
  f.current = n.morph !== !1;
  const h = k(0);
  return mt(() => {
    if (!t || !l.current || !Vr(f.current)) return;
    const m = e.current;
    m && qd(h, m, u.current);
  }, [t, n.visible]), le(() => {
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
    if (!g || !Vr(f.current)) {
      (v = d.current) == null || v.call(d);
      return;
    }
    Vd(h, g, u.current, () => {
      var y;
      return (y = d.current) == null ? void 0 : y.call(d);
    });
  }, [n.visible]), le(() => {
    if (!t || !l.current) return;
    const m = (g) => {
      const v = e.current;
      v && v.contains(g.target) && g.stopImmediatePropagation();
    };
    return document.addEventListener("wheel", m, { capture: !0 }), () => document.removeEventListener("wheel", m, { capture: !0 });
  }, [t]), le(() => {
    if (!t || !l.current) return;
    const m = (g) => {
      const v = e.current;
      v && v.contains(g.target) && g.stopImmediatePropagation();
    };
    return document.addEventListener("touchmove", m, { capture: !0 }), () => document.removeEventListener("touchmove", m, { capture: !0 });
  }, [t]), s;
}
function Ud(n) {
  const e = n.visualViewport;
  return e ? { x: e.offsetLeft, y: e.offsetTop, width: e.width, height: e.height } : { x: 0, y: 0, width: n.innerWidth, height: n.innerHeight };
}
function qi(n, e) {
  const t = getComputedStyle(n.documentElement).getPropertyValue(e).trim(), r = Number.parseFloat(t);
  return Number.isFinite(r) ? r : 0;
}
function Gd(n) {
  return n ? {
    left: qi(n, "--ui-safe-area-left"),
    right: qi(n, "--ui-safe-area-right"),
    top: qi(n, "--ui-safe-area-top"),
    bottom: qi(n, "--ui-safe-area-bottom")
  } : { left: 0, right: 0, top: 0, bottom: 0 };
}
function Jd(n, e, t, r = 1) {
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
function vr(n) {
  var o;
  const e = Ud(n), t = { x: 0, y: 0, width: n.innerWidth, height: n.innerHeight }, r = Gd(n.document), i = typeof ((o = n.visualViewport) == null ? void 0 : o.scale) == "number" && n.visualViewport.scale > 0 ? n.visualViewport.scale : 1;
  return Jd(e, t, r, i);
}
function Tl(n) {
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
const yi = /* @__PURE__ */ new WeakMap();
function Xd(n, e) {
  const t = yi.get(n);
  if (!t) return;
  t.raf = 0;
  const r = vr(n), i = Tl(r);
  if (i !== t.lastKey) {
    t.lastKey = i;
    for (const o of [...e]) o(r);
  }
}
function Qd(n) {
  const e = /* @__PURE__ */ new Set(), t = vr(n), r = {
    refs: 0,
    callbacks: e,
    lastKey: Tl(t),
    raf: 0,
    cleanup: () => {
    }
  }, i = () => {
    if (r.raf) return;
    const a = typeof n.requestAnimationFrame == "function" ? n.requestAnimationFrame.bind(n) : (l) => setTimeout(() => l(Date.now()), 0);
    r.raf = a(() => Xd(n, e));
  }, o = n.visualViewport, s = n.document;
  return o == null || o.addEventListener("resize", i), o == null || o.addEventListener("scroll", i), n.addEventListener("resize", i), n.addEventListener("orientationchange", i), n.addEventListener("pageshow", i), s == null || s.addEventListener("focusin", i, !0), s == null || s.addEventListener("focusout", i, !0), r.cleanup = () => {
    o == null || o.removeEventListener("resize", i), o == null || o.removeEventListener("scroll", i), n.removeEventListener("resize", i), n.removeEventListener("orientationchange", i), n.removeEventListener("pageshow", i), s == null || s.removeEventListener("focusin", i, !0), s == null || s.removeEventListener("focusout", i, !0), r.raf && (typeof n.cancelAnimationFrame == "function" ? n.cancelAnimationFrame(r.raf) : clearTimeout(r.raf));
  }, yi.set(n, r), r;
}
function Al(n, e) {
  let t = yi.get(n);
  return t || (t = Qd(n)), t.refs += 1, t.callbacks.add(e), e(vr(n)), () => {
    const r = yi.get(n);
    r && (r.callbacks.delete(e), r.refs = Math.max(0, r.refs - 1), !(r.refs > 0) && (r.cleanup(), yi.delete(n)));
  };
}
const Zd = 384;
function Rl({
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
  const u = Di(), d = k(u);
  d.current = u;
  const f = k(c);
  f.current = c, mt(() => {
    if (!t) return;
    let h = 0, m = !1;
    const g = () => {
      h || (h = requestAnimationFrame(v));
    }, v = () => {
      if (h = 0, m) return;
      const F = d.current, E = n.current, w = e.current;
      if (!F || !E || !w || !w.isConnected) return;
      const D = (r == null ? void 0 : r.current) ?? w, $ = vr(F).usable, R = a ?? Number.POSITIVE_INFINITY, W = Math.min(l, R), K = Math.max(0, w.offsetHeight - D.offsetHeight), ne = Math.max(W, Math.ceil(D.scrollHeight + K)), ce = Math.min(ne, R);
      w.style.maxHeight = `${ce}px`;
      let ue = ce;
      const j = i == null ? void 0 : i.current;
      ld(j ? {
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
      } : E, w, {
        strategy: "fixed",
        placement: "bottom-start",
        middleware: [
          bl(o),
          xl({ boundary: $, padding: s, fallbackStrategy: "bestFit" }),
          wl({ boundary: $, padding: s, mainAxis: !1 }),
          cd({
            boundary: $,
            padding: s,
            apply({ availableHeight: fe }) {
              ue = Math.max(W, Math.floor(Math.min(R, fe))), w.style.maxHeight = `${ue}px`;
            }
          })
        ]
      }).then(({ x: fe, y: Ie, placement: L }) => {
        m || !Number.isFinite(fe) || !Number.isFinite(Ie) || f.current({
          top: Math.round(Ie),
          left: Math.round(fe),
          maxH: ue,
          side: L.startsWith("top") ? "top" : "bottom",
          ready: !0
        });
      });
    };
    v();
    const y = d.current, x = (y == null ? void 0 : y.document) ?? null, C = (F) => {
      const E = F ?? (y ? vr(y) : null);
      E && E.scale > 1 || g();
    }, S = (F) => {
      var w, D;
      const E = F.target;
      E && ((w = e.current) != null && w.contains(E) || (D = r == null ? void 0 : r.current) != null && D.contains(E)) || g();
    }, N = y ? Al(y, C) : () => {
    };
    x == null || x.addEventListener("scroll", S, { capture: !0, passive: !0 });
    let M = null;
    return typeof ResizeObserver < "u" && (M = new ResizeObserver(() => g()), n.current && M.observe(n.current), e.current && M.observe(e.current), r != null && r.current && M.observe(r.current)), () => {
      m = !0, h && cancelAnimationFrame(h), N(), x == null || x.removeEventListener("scroll", S, { capture: !0 }), M == null || M.disconnect();
    };
  }, [t, n, e, r, i, o, s, a, l]);
}
const ef = 14, tf = 900, Il = 1e3;
let zr = { at: 0, target: null, x: 0, y: 0 };
typeof document < "u" && document.addEventListener("pointerdown", (n) => {
  zr = { at: Date.now(), target: n.target, x: n.clientX, y: n.clientY };
}, !0);
const nf = 12;
function Dl(n, e) {
  const t = Date.now() - zr.at < Il, r = Math.hypot(e.clientX - zr.x, e.clientY - zr.y) <= nf, i = !!zr.target && n.contains(zr.target);
  return rt && t && r && !i;
}
function $l() {
  const n = k(!1);
  return { onClick: (r) => {
    const i = r.currentTarget;
    n.current = !!i && Dl(i, r);
  }, takeGhost: () => {
    const r = n.current;
    return n.current = !1, r;
  } };
}
function Io(n, e = !1) {
  const t = $l(), r = k(null), i = k(0), o = (u, d, f) => {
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
    !rt || e || u.pointerType !== "touch" || (r.current = { x: u.clientX, y: u.clientY, t: Date.now(), doc: u.currentTarget.ownerDocument });
  }, a = (u) => {
    if (!rt || e || u.pointerType !== "touch") return;
    const d = r.current;
    if (r.current = null, !d) return;
    if (Math.hypot(u.clientX - d.x, u.clientY - d.y) > ef) {
      o(d.doc, u.clientX, u.clientY);
      return;
    }
    if (Date.now() - d.t > tf) return;
    i.current = Date.now();
    const f = u.currentTarget;
    n(), f.click(), o(d.doc, u.clientX, u.clientY);
  }, l = () => {
    r.current = null;
  }, c = () => Date.now() - i.current < Il;
  return {
    onPointerDown: s,
    onPointerUp: a,
    onPointerCancel: l,
    onClick: t.onClick,
    takeGhost: t.takeGhost,
    suppressSelect: c
  };
}
let $r = null;
function Ll(n) {
  return $r == null || $r(), $r = n, () => {
    $r === n && ($r = null);
  };
}
const Pl = Ln(null);
function Rs(n, e) {
  const t = n.mode ?? (e == null ? void 0 : e.mode) ?? "dark", r = n.surface ?? (e == null ? void 0 : e.surface) ?? "neutral", i = n.context ?? (e == null ? void 0 : e.context) ?? "surface", o = n.accent ?? (e == null ? void 0 : e.identityAccent) ?? "zinc", s = n.accent !== void 0 && n.surface === void 0 && n.context === void 0;
  return { mode: t, accent: i === "chrome" || r === "accent" || s ? o : "zinc", identityAccent: o, surface: r, context: i };
}
function Is({ theme: n, children: e }) {
  return /* @__PURE__ */ p(Pl.Provider, { value: n, children: e });
}
function Pv({ mode: n, accent: e, surface: t, context: r, children: i }) {
  const o = rn();
  return /* @__PURE__ */ p(Is, { theme: Rs({ mode: n, accent: e, surface: t, context: r }, o), children: i });
}
function zv({ mode: n, accent: e, surface: t, context: r, children: i, className: o, style: s }) {
  const a = rn(), l = Rs({ mode: n, accent: e, surface: t, context: r }, a);
  return /* @__PURE__ */ p(Is, { theme: l, children: /* @__PURE__ */ p(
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
  return $n(Pl);
}
function Do(n, e = "dark") {
  return n ? n.context === "surface" ? n.mode : n.mode === "light" ? "light" : n.accent === "emerald" ? "emerald" : n.accent === "blue" ? "blue" : "dark" : e;
}
function zl(n, e) {
  if (n)
    return (n === "light" || n === "dark") && e ? {
      theme: n,
      attrs: { "data-theme": n, "data-mode": n, "data-accent": e.accent }
    } : { theme: n, attrs: { "data-theme": n } };
  if (!e) return { theme: "dark", attrs: { "data-theme": "dark" } };
  if (e.context === "chrome") {
    const t = Do(e);
    return { theme: t, attrs: { "data-theme": t } };
  }
  return { theme: e.mode, attrs: { "data-mode": e.mode, "data-accent": e.accent } };
}
function rf(n, e = "light") {
  return (n == null ? void 0 : n.mode) ?? e;
}
function of(n) {
  return !n || n.context !== "chrome" && n.surface !== "accent" ? !1 : n.accent === "emerald" ? "emerald" : n.accent === "blue";
}
function sf(n) {
  const t = n.getBoundingClientRect().top + n.clientTop;
  return { top: t, bottom: t + n.clientHeight };
}
function af(n, e, t, r) {
  let i = e;
  const o = n.querySelectorAll("[data-sticky-header], [data-submenu-back]");
  for (const s of o) {
    if (s === r || s.contains(r) || r.contains(s) || getComputedStyle(s).position !== "sticky") continue;
    const a = s.getBoundingClientRect();
    a.width <= 0 || a.height <= 0 || a.top <= e + 1 && a.bottom > e && (i = Math.max(i, Math.min(a.bottom, t)));
  }
  return i;
}
function lf(n, e) {
  const t = n.closest("[data-sticky-header]");
  return !t || !e.contains(t) ? null : getComputedStyle(t).position === "sticky" ? t : null;
}
function cf(n) {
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
function Wn(n, e = "nearest", t) {
  var v;
  if (!n) return;
  const r = n.ownerDocument.defaultView;
  if (r && typeof ((v = r.visualViewport) == null ? void 0 : v.scale) == "number" && r.visualViewport.scale > 1) return;
  const i = t ?? cf(n);
  if (!i || !i.contains(n)) return;
  const o = sf(i), s = lf(n, i), a = () => s ? o.top : af(i, o.top, o.bottom, n);
  if (e === "center") {
    const y = n.getBoundingClientRect();
    i.scrollTop += y.top + y.height / 2 - (o.top + (o.bottom - o.top) / 2);
    for (let x = 0; x < 3; x++) {
      const C = n.getBoundingClientRect(), S = a();
      if (C.top < S - 0.5) i.scrollTop -= S - C.top;
      else if (C.bottom > o.bottom + 0.5) i.scrollTop += C.bottom - o.bottom;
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
function Ol({
  open: n,
  row: e,
  block: t = "nearest",
  scroller: r,
  ready: i
}) {
  const o = k(!1), s = k(!1), a = k(!1), l = k({ row: e, scroller: r, block: t });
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
    h && (Wn(h, f, (d == null ? void 0 : d()) ?? null), a.current = !0);
  }, [n]), le(() => {
    if (!n || i !== !0 || !a.current) return;
    const u = requestAnimationFrame(() => {
      if (!a.current || (a.current = !1, o.current)) return;
      const { row: d, scroller: f } = l.current;
      Wn(d(), "nearest", (f == null ? void 0 : f()) ?? null);
    });
    return () => cancelAnimationFrame(u);
  }, [n, i]), { engagedRef: o, engage: c };
}
const Fl = "[data-sticky-header]";
function uf(n) {
  const e = n.querySelectorAll(Fl);
  if (e.length === 0) return;
  const t = getComputedStyle(n), r = n.getBoundingClientRect().top + n.clientTop + (parseFloat(t.paddingTop) || 0), i = n.scrollTop > 0;
  let o = null;
  for (const s of e) {
    const a = getComputedStyle(s), l = r + (parseFloat(a.top) || 0), c = s.getBoundingClientRect();
    i && a.position === "sticky" && c.width > 0 && c.height > 0 && c.top <= l + 1 ? (o && o.removeAttribute("data-stuck"), o = s) : s.removeAttribute("data-stuck");
  }
  o && o.setAttribute("data-stuck", "");
}
function Ds(n) {
  const e = () => uf(n);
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
    for (const s of n.querySelectorAll(`${Fl}[data-stuck]`))
      s.removeAttribute("data-stuck");
  };
}
const df = [];
function dn(n, e) {
  const t = /* @__PURE__ */ new Map();
  e.forEach((s, a) => t.set(s, a));
  const r = [], i = [], o = /* @__PURE__ */ new Set();
  for (const s of n)
    o.has(s) || (o.add(s), t.has(s) ? r.push(s) : i.push(s));
  return r.sort((s, a) => t.get(s) - t.get(a)), [...r, ...i];
}
function Xn(n, e) {
  if (n.length !== e.length) return !1;
  const t = new Set(n);
  return e.every((r) => t.has(r));
}
function ff(n, e, t, r = {}) {
  var o;
  const i = dn(n, t);
  return (o = r.disabledIds) != null && o.includes(e) ? i : i.includes(e) ? i.filter((s) => s !== e) : r.max !== void 0 && i.length >= r.max ? i : dn([...i, e], t);
}
function va(n, e, t, r, i = {}) {
  const o = dn(n, r), s = new Set(e);
  if (!t) return o.filter((d) => !s.has(d));
  const a = new Set(r), l = new Set(i.disabledIds ?? []), c = i.max === void 0 ? 1 / 0 : Math.max(0, i.max - o.length), u = dn([...s], r).filter((d) => a.has(d) && !o.includes(d) && !l.has(d)).slice(0, c);
  return u.length === 0 ? o : dn([...o, ...u], r);
}
function ba(n, e) {
  if (e.length === 0) return "none";
  const t = new Set(n), r = e.reduce((i, o) => i + (t.has(o) ? 1 : 0), 0);
  return r === 0 ? "none" : r === e.length ? "all" : "some";
}
function hf(n, e, t) {
  if (!t) return 0;
  const r = new Set(e), i = new Set(t);
  return n.reduce((o, s) => o + (r.has(s) && !i.has(s) ? 1 : 0), 0);
}
function Bl(n) {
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
  } = n, [f, h] = re(() => dn(t, r)), m = Ye(() => new Set(s ?? []), [s]), g = Ye(() => new Set(f), [f]), v = o !== void 0 && f.length >= o, y = !Xn(f, t), x = Q((D) => {
    if (m.has(D)) return;
    const $ = g.has(D), R = ff(f, D, r, { max: o, disabledIds: s });
    Xn(R, f) || (h(R), d == null || d(R), u == null || u(D, !$));
  }, [f, g, m, r, o, s, u, d]), C = Q((D) => {
    const $ = D.filter((K) => !m.has(K)), R = ba(f, $), W = va(f, $, R !== "all", r, { max: o, disabledIds: s });
    Xn(W, f) || (h(W), d == null || d(W));
  }, [f, m, r, o, s, d]), S = Q((D, $ = i ?? r) => {
    const R = va(f, $, D, r, { max: o, disabledIds: s });
    Xn(R, f) || (h(R), d == null || d(R));
  }, [f, i, r, o, s, d]), N = Q(() => {
    f.length !== 0 && (h([]), d == null || d([]));
  }, [f, d]), M = Q((D) => {
    h(dn(D ?? t, r));
  }, [t, r]), F = Q(() => !c || Xn(f, t) ? !1 : (c(dn(f, r)), !0), [c, f, t, r]), E = Q(() => !l || Xn(f, t) ? !1 : (l(dn(f, r)), !0), [l, f, t, r]), w = Q((D) => ba(f, D), [f]);
  return {
    mode: e,
    indicator: a,
    draft: f,
    count: f.length,
    max: o,
    atMax: v,
    dirty: y,
    hiddenCount: hf(f, r, i),
    isSelected: (D) => g.has(D),
    isDisabled: (D) => m.has(D),
    canToggle: (D) => !m.has(D) && (g.has(D) || !v),
    toggle: x,
    toggleGroup: C,
    setAll: S,
    clear: N,
    reset: M,
    commit: F,
    flush: E,
    cancel: M,
    groupState: w
  };
}
const Kl = Ln(null), pf = () => $n(Kl), Hl = df;
function $s({ checked: n, size: e, tone: t = "accent", indeterminate: r = !1 }) {
  return /* @__PURE__ */ p(
    "span",
    {
      className: `ui-check-indicator ${n || r ? "ui-check-indicator-checked" : ""} ${t === "danger" ? "ui-check-tone-danger" : ""}`,
      "aria-hidden": !0,
      children: r ? /* @__PURE__ */ A("svg", { viewBox: "0 0 16 16", style: { width: e, height: e }, "aria-hidden": !0, children: [
        /* @__PURE__ */ p("rect", { x: "1", y: "1", width: "14", height: "14", rx: "3.5", fill: "currentColor", stroke: "var(--ui-check-ring)", strokeWidth: 1 }),
        /* @__PURE__ */ p("path", { d: "M4.5 8 H11.5", stroke: "var(--ui-check-check)", strokeWidth: 2, strokeLinecap: "round", fill: "none" })
      ] }) : n ? /* @__PURE__ */ A("svg", { viewBox: "0 0 16 16", style: { width: e, height: e }, "aria-hidden": !0, children: [
        /* @__PURE__ */ p("rect", { x: "1", y: "1", width: "14", height: "14", rx: "3.5", fill: "currentColor", stroke: "var(--ui-check-ring)", strokeWidth: 1 }),
        /* @__PURE__ */ p("path", { d: "M4.5 8.2 L7 10.7 L11.5 5.8", stroke: "var(--ui-check-check)", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round", fill: "none" })
      ] }) : /* @__PURE__ */ p("svg", { viewBox: "0 0 16 16", style: { width: e, height: e }, "aria-hidden": !0, children: /* @__PURE__ */ p("rect", { x: "1", y: "1", width: "14", height: "14", rx: "3.5", fill: "none", stroke: "currentColor", strokeWidth: 1.5 }) })
    }
  );
}
function _l({ checked: n, onChange: e, disabled: t = !1, label: r, id: i, className: o = "", labelClassName: s = "", theme: a, variant: l = "pill", tone: c = "accent", block: u = !1 }) {
  const d = l !== "plain", f = bt(), h = G(16, 20, f), m = G(12, 14, f), g = G(12, 14, f), v = G(12, 16, f), y = G(10, 12, f), x = G(8, 10, f);
  return /* @__PURE__ */ A(
    "label",
    {
      className: `ui-press ui-checkbox ${d ? "ui-checkbox-pill rounded-lg" : ""} ${c === "danger" ? "ui-checkbox-tone-danger" : ""} ${t ? "ui-disabled" : ""} ${o}`,
      style: { display: u ? "flex" : "inline-flex", alignItems: "center", gap: x, padding: d ? `${y}px ${v}px` : void 0 },
      onClick: (S) => S.stopPropagation(),
      ...a ? { "data-theme": a } : {},
      children: [
        /* @__PURE__ */ p(
          "input",
          {
            type: "checkbox",
            id: i,
            checked: n,
            disabled: t,
            onChange: (S) => e(S.target.checked),
            className: "sr-only"
          }
        ),
        d ? /* @__PURE__ */ p($s, { checked: n, size: h, tone: c }) : /* @__PURE__ */ p("span", { className: "ui-checkbox-box", style: { width: h, height: h }, "aria-hidden": !0, children: n && /* @__PURE__ */ p("svg", { viewBox: "0 0 12 12", fill: "none", style: { width: m, height: m }, "aria-hidden": !0, children: /* @__PURE__ */ p("path", { d: "M2 6.5 L5 9.5 L10 3", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" }) }) }),
        r != null && /* @__PURE__ */ p("span", { className: `ui-checkbox-label ${s}`, style: { fontSize: g }, children: r })
      ]
    }
  );
}
const xa = "transition-[grid-template-columns] ease-out duration-150 motion-reduce:transition-none", mf = "group-focus-visible:grid-cols-[1fr] group-data-[state=open]:grid-cols-[1fr] fine:group-hover:grid-cols-[1fr] fine:group-active:grid-cols-[1fr]", gf = "group-focus-visible:grid-cols-[0fr] group-data-[state=open]:grid-cols-[0fr] fine:group-hover:grid-cols-[0fr] fine:group-active:grid-cols-[0fr]", yf = "group-focus-visible:opacity-100 group-data-[state=open]:opacity-100 fine:group-hover:opacity-100 fine:group-active:opacity-100", vf = "group-hover:grid-cols-[1fr] group-focus-visible:grid-cols-[1fr] group-active:grid-cols-[1fr] group-data-[state=open]:grid-cols-[1fr]", bf = "group-hover:grid-cols-[0fr] group-focus-visible:grid-cols-[0fr] group-active:grid-cols-[0fr] group-data-[state=open]:grid-cols-[0fr]", xf = "group-hover:opacity-100 group-focus-visible:opacity-100 group-active:opacity-100 group-data-[state=open]:opacity-100";
function wf(n) {
  if (!St.isValidElement(n)) return String(n ?? "");
  const e = n.type, t = typeof e == "string" ? e : e.displayName || e.name || "icon", r = n.props;
  return `${t}|${r.className ?? ""}|${r.size ?? ""}`;
}
function jl({ icon: n, collapse: e = !1, iconWithLabel: t = !0, active: r = !1, gap: i = 6, reserve: o, roll: s = "up", coarseReveal: a = !1, children: l }) {
  const c = !!n, u = a && rt, d = u ? " delay-200" : "", f = u ? vf : mf, h = u ? bf : gf, m = u ? xf : yf, g = c && !t, v = !!e, y = r || !v, x = !g || v && !r, C = wf(n), [S, N] = re({ sig: C, node: n }), [M, F] = re(null);
  C !== S.sig && (N({ sig: C, node: n }), F(S.node)), le(() => {
    if (M == null) return;
    const w = window.setTimeout(() => F(null), 200);
    return () => window.clearTimeout(w);
  }, [M]);
  const E = M == null ? n : /* @__PURE__ */ A("span", { className: "relative inline-flex items-center justify-center overflow-hidden", children: [
    /* @__PURE__ */ p("span", { "aria-hidden": !0, className: `ui-icon-roll-out${s === "down" ? "-down" : ""} absolute inset-0 inline-flex items-center justify-center`, children: M }, `out:${S.sig}`),
    /* @__PURE__ */ p("span", { className: `ui-icon-roll-in${s === "down" ? "-down" : ""} inline-flex items-center justify-center`, children: n }, `in:${C}`)
  ] });
  return c ? /* @__PURE__ */ A(Et, { children: [
    g ? /* @__PURE__ */ p("span", { "data-kit-icon": !0, className: `grid min-w-0 ${xa}${d} ${x ? `grid-cols-[1fr] ${h}` : "grid-cols-[0fr]"}`, children: /* @__PURE__ */ p("span", { className: "inline-flex min-w-0 items-center overflow-hidden", children: E }) }) : /* @__PURE__ */ p("span", { "data-kit-icon": !0, className: "shrink-0 inline-flex items-center justify-center", children: E }),
    /* @__PURE__ */ p("span", { "data-kit-label": !0, className: `grid min-w-0 ${xa}${d} ${y ? "grid-cols-[1fr]" : `grid-cols-[0fr] ${f}`}`, children: /* @__PURE__ */ p("span", { className: "min-w-0 overflow-hidden", children: /* @__PURE__ */ p(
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
  ] }) : /* @__PURE__ */ p(Et, { children: l });
}
const Ov = {
  light: { plain: "bg-zinc-950", blue: "bg-[var(--ui-tab-pill-accent)]", emerald: "bg-[var(--ui-tab-pill-accent)]" },
  dark: { plain: "bg-white", blue: "bg-[var(--ui-tab-pill-accent)]", emerald: "bg-[var(--ui-tab-pill-accent)]" }
};
function zt({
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
  onPointerDown: C,
  onPointerUp: S,
  onPointerCancel: N,
  disabled: M,
  ...F
}) {
  const E = rn(), w = e ?? (E == null ? void 0 : E.mode) ?? "light", D = t ?? of(E), $ = er({ px: 10, py: 6, fs: 12 }, { px: 14, py: 9, fs: 14 }), R = er({ px: 12, py: 6, fs: 12 }, { px: 16, py: 9, fs: 14 }), W = er({ px: 12, py: 6, fs: 12 }, { px: 16, py: 10, fs: 14 }), K = "", ne = "", ce = `${a ? "ui-reveal " : ""}ui-press inline-flex items-center font-semibold transition-colors cursor-pointer select-none whitespace-nowrap disabled:opacity-40 disabled:cursor-not-allowed`, ue = "rounded", j = "rounded-[var(--ui-radius-btn)]", ee = {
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
  }, Ie = {
    active: "text-zinc-900",
    inactive: "text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800",
    open: "bg-zinc-800! text-white"
  }, L = {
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
  }, Pe = { base: `${ne} bg-[var(--ui-btn-solid-bg)] hover:bg-[var(--ui-btn-solid-hover-bg)] border border-[color:var(--ui-btn-solid-border)] hover:border-[color:var(--ui-btn-solid-hover-border)] text-[color:var(--ui-btn-solid-text)]`, open: "bg-[var(--ui-btn-solid-hover-bg)]!" }, pe = {
    light: {
      subtle: { base: `${K} text-zinc-600 hover:bg-[var(--ui-btn-hover-bg)]`, open: "bg-[var(--ui-btn-hover-bg)]! text-zinc-900" },
      /* The primary fill is the identity header step, mode-independent (the
         app header is always dark chrome). Read from the `data-identity-accent`
         block the button carries, so a neutral modal keeps its project CTA. */
      primary: { base: `${ne} bg-[var(--ui-btn-primary-bg)] hover:bg-[var(--ui-btn-primary-hover-bg)] text-white`, open: "bg-[var(--ui-btn-primary-hover-bg)]!" },
      solid: Pe,
      /* The outline is painted as an INSET SHADOW, not a border: the button
         keeps `subtle`'s exact box (same padding + height), so the two can sit
         side by side in a toolbar without a 2px step. */
      outline: {
        base: `${K} text-zinc-700 shadow-[inset_0_0_0_1px_var(--ui-border-strong)] hover:bg-[var(--ui-btn-hover-bg)] hover:text-zinc-900`,
        open: "bg-[var(--ui-btn-hover-bg)]! text-zinc-900"
      },
      "danger-ghost": { base: `${K} text-rose-600 hover:bg-rose-50`, open: "bg-rose-50!" }
    },
    dark: {
      subtle: { base: `${K} text-zinc-400 hover:text-zinc-200 hover:bg-[var(--ui-btn-hover-bg)]`, open: "bg-[var(--ui-btn-hover-bg)]! text-zinc-200" },
      primary: { base: `${ne} bg-[var(--ui-btn-primary-bg)] hover:bg-[var(--ui-btn-primary-hover-bg)] text-white`, open: "bg-[var(--ui-btn-primary-hover-bg)]!" },
      solid: Pe,
      outline: {
        base: `${K} text-zinc-300 shadow-[inset_0_0_0_1px_var(--ui-border-strong)] hover:bg-[var(--ui-btn-hover-bg)] hover:text-zinc-100`,
        open: "bg-[var(--ui-btn-hover-bg)]! text-zinc-100"
      },
      "danger-ghost": { base: `${K} text-red-400 hover:bg-rose-950/40`, open: "bg-rose-950/40!" }
    }
  }, J = F["data-state"] === "open", he = pe[w][n], Ne = n === "primary" || n === "solid" ? R : n.startsWith("tab") ? W : $, De = rt ? { padding: "8px 12px", fontSize: "14px", lineHeight: "20px", border: "1px solid transparent" } : { padding: "6px 8px", fontSize: "12px", lineHeight: "16px", border: "1px solid transparent" }, oe = G(6, 8, bt()), I = G(28, 40, bt()), ae = D === "emerald" ? "emerald" : D ? "blue" : null, V = t === "emerald" ? "emerald" : t ? "blue" : (E == null ? void 0 : E.identityAccent) ?? "zinc", we = "bg-[var(--ui-btn-active-bg)]! text-[color:var(--ui-btn-active-text)]!", me = {
    info: "bg-blue-600! hover:bg-blue-500! text-white!",
    success: "bg-emerald-600! hover:bg-emerald-500! text-white!",
    warning: "bg-amber-500! hover:bg-amber-400! text-zinc-950!",
    danger: "bg-rose-600! hover:bg-rose-500! text-white!"
  };
  let Me;
  if (n === "tab") {
    const be = ee[w];
    Me = `${ue} ${r ? ae ? fe[ae].active : be.active : ae ? fe[ae][w === "light" ? "inactiveLight" : "inactiveDark"] : be.inactive}`;
  } else if (n === "tab-header") {
    const be = ae ? r ? L[ae].active : L[ae].inactive : r ? Ie.active : Ie.inactive;
    Me = `${ue} ${be} ${J ? ae ? L[ae].open : Ie.open : ""}`;
  } else
    Me = `${j} ${he.base} ${J ? he.open : ""}`, r && (Me = `${Me} ${i === "neutral" ? we : me[i]}`);
  const Ae = !!d && !o, ht = o ? { width: I, height: I, padding: 0, gap: 0 } : s === "minimal" ? { ...De, gap: Ae ? 0 : oe } : { ...Ne, gap: Ae ? 0 : oe }, et = Io(() => {
  }, M);
  return /* @__PURE__ */ p(
    "button",
    {
      type: v,
      "data-mode": w,
      "data-accent": E == null ? void 0 : E.accent,
      "data-surface": E == null ? void 0 : E.surface,
      "data-identity-accent": V,
      className: `${ce} ${o ? "justify-center" : ""} ${Ae ? "group" : ""} ${Me} ${g}`,
      "aria-pressed": r && !n.startsWith("tab") ? !0 : void 0,
      "data-active": r || void 0,
      style: ht,
      disabled: M,
      onPointerDown: (be) => {
        et.onPointerDown(be), C == null || C(be);
      },
      onPointerUp: (be) => {
        et.onPointerUp(be), S == null || S(be);
      },
      onPointerCancel: (be) => {
        et.onPointerCancel(), N == null || N(be);
      },
      onClick: (be) => x == null ? void 0 : x(be),
      ...F,
      children: o ? y : /* @__PURE__ */ p(
        jl,
        {
          icon: d,
          collapse: f,
          iconWithLabel: h,
          coarseReveal: m,
          active: r && (n.startsWith("tab") || l),
          gap: oe,
          reserve: c,
          roll: u,
          children: y
        }
      )
    }
  );
}
function go({
  checked: n,
  indeterminate: e = !1,
  disabled: t = !1,
  indicator: r = "box",
  size: i,
  className: o = ""
}) {
  const s = bt(), a = i ?? G(14, 18, s);
  return r === "check" ? /* @__PURE__ */ p(
    "span",
    {
      "data-selection-check": "check",
      className: `inline-flex shrink-0 items-center justify-center ${t ? "opacity-40" : ""} ${o}`,
      style: { width: a, height: a },
      "aria-hidden": !0,
      children: e ? /* @__PURE__ */ p(qu, { size: a, strokeWidth: 2.5, className: "text-[color:var(--ui-check-accent)]" }) : n ? /* @__PURE__ */ p(Sr, { size: a, strokeWidth: 2.5, className: "text-[color:var(--ui-check-accent)]" }) : null
    }
  ) : /* @__PURE__ */ p(
    "span",
    {
      "data-selection-check": "box",
      className: `inline-flex shrink-0 items-center justify-center ${t ? "opacity-40" : ""} ${o}`,
      "aria-hidden": !0,
      children: /* @__PURE__ */ p($s, { checked: n, indeterminate: e, size: a })
    }
  );
}
function Wl({
  count: n,
  max: e,
  hiddenCount: t = 0,
  onClear: r,
  hero: i,
  clear: o = !0,
  theme: s,
  className: a = ""
}) {
  const l = bt(), c = G(10, 14, l), u = G(6, 9, l), d = G(11, 13, l), f = s === "light" ? "light" : "dark", h = s === "emerald" ? "emerald" : s === "blue" ? !0 : void 0, m = e !== void 0 ? `${n} of ${e} selected` : `${n} selected`;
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
              t > 0 && /* @__PURE__ */ A("span", { className: "text-[color:var(--ui-text-faint)]", children: [
                " · ",
                t,
                " hidden by filter"
              ] })
            ]
          }
        ),
        o && /* @__PURE__ */ p(
          zt,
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
          zt,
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
function tn(n) {
  return !!n.isComposing || n.keyCode === 229;
}
function qo(n) {
  return typeof n.pointerId == "number" ? n.pointerId : 0;
}
function ql(n) {
  return n.pointerType !== "touch";
}
class kf {
  constructor() {
    ji(this, "coords", /* @__PURE__ */ new Map());
    ji(this, "seed", null);
    ji(this, "decisions", /* @__PURE__ */ new WeakMap());
  }
  /** Seed the baseline with the point of a deliberate trigger/context open. */
  seedAt(e) {
    this.seed = { x: e.x, y: e.y, pointerId: e.pointerId };
  }
  /** Record a pointerdown coordinate (a deliberate press, never a hover). */
  handleDown(e) {
    this.coords.set(qo(e), { x: e.clientX, y: e.clientY });
  }
  /** Forget a cancelled pointer's baseline. */
  handleCancel(e) {
    this.coords.delete(qo(e));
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
    if (!ql(e)) return !1;
    const t = qo(e), r = { x: e.clientX, y: e.clientY }, i = this.coords.get(t) ?? (this.seed && (this.seed.pointerId === void 0 || this.seed.pointerId === t) ? this.seed : void 0);
    if (this.coords.set(t, r), i) return i.x !== r.x || i.y !== r.y;
    const o = typeof e.movementX == "number" ? e.movementX : 0, s = typeof e.movementY == "number" ? e.movementY : 0;
    return o !== 0 || s !== 0;
  }
}
const Zr = /* @__PURE__ */ new WeakMap(), Ls = /* @__PURE__ */ new WeakMap();
function Sf(n) {
  const e = new kf(), t = Ls.get(n);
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
function Cf(n) {
  const e = Zr.get(n);
  if (e)
    return e.refs += 1, e;
  const t = Sf(n);
  return Zr.set(n, t), t;
}
function Nf(n) {
  const e = Zr.get(n);
  e && (e.refs -= 1, !(e.refs > 0) && (e.cleanup(), Zr.delete(n), Ls.delete(n)));
}
function Vl(n, e) {
  if (!n) return;
  const t = {
    x: e.clientX,
    y: e.clientY,
    ...typeof e.pointerId == "number" ? { pointerId: e.pointerId } : {}
  };
  Ls.set(n, t);
  const r = Zr.get(n);
  r && r.guard.seedAt(t);
}
function Li(n, e) {
  le(() => {
    if (n)
      return Cf(n), () => Nf(n);
  }, [n]);
  const t = e == null ? void 0 : e.x, r = e == null ? void 0 : e.y;
  le(() => {
    !n || t === void 0 || r === void 0 || Vl(n, { clientX: t, clientY: r });
  }, [n, t, r]);
}
function $o(n) {
  const e = n, t = n.target, r = (t == null ? void 0 : t.ownerDocument) ?? (typeof document < "u" ? document : null);
  if (!r || !ql(e)) return !1;
  const i = Zr.get(r);
  if (i) return i.guard.acceptsMove(n);
  const o = typeof e.movementX == "number" ? e.movementX : 0, s = typeof e.movementY == "number" ? e.movementY : 0;
  return o !== 0 || s !== 0;
}
function Mf(n) {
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
function Ef(n) {
  const e = Mf(n);
  if (!e) return !1;
  const r = e.getBoundingClientRect().top + e.clientTop, i = r + e.clientHeight, o = n.getBoundingClientRect();
  return o.top < r - 0.5 || o.bottom > i + 0.5;
}
function Ps(n) {
  var r;
  if (n.pointerType === "touch") return;
  const e = n.target, t = (r = e == null ? void 0 : e.closest) == null ? void 0 : r.call(e, '[role="menuitem"]');
  t && Ef(t) && n.preventDefault();
}
const zs = Ln("dark"), Os = () => $n(zs), Fs = Ln({ "data-theme": "dark" }), Tf = () => $n(Fs);
function Bs() {
  const n = bt();
  return {
    padding: `${G(8, 12, n)}px ${G(12, 16, n)}px`,
    fontSize: `${G(12, 14, n)}px`,
    lineHeight: `${G(18, 22, n)}px`
  };
}
function Af() {
  const n = bt();
  return {
    paddingLeft: `${G(12, 16, n) + G(10, 14, n)}px`
  };
}
function Yl() {
  const n = bt();
  return {
    padding: `${G(6, 9, n)}px ${G(12, 16, n)}px ${G(2, 3, n)}px`,
    fontSize: `${G(10, 11, n)}px`,
    lineHeight: `${G(14, 16, n)}px`
  };
}
const Rf = (n) => n ? "px-4 py-3 text-sm" : "px-3 py-2 text-xs", wa = (n) => n ? "px-3 pt-3 pb-2" : "px-3 pt-2 pb-1", If = (n) => n ? "text-xs" : "text-[10px]";
function Pi(n) {
  const e = rt && kl() > 0;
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
    headerPad: wa(e),
    headerText: `${wa(e)} font-semibold uppercase tracking-wider ${If(e)} ui-label`,
    // Item padding
    itemPad: Rf(e),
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
function Ul(n) {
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
const Ks = Ln({ chain: [], setChain: () => {
}, morph: !0, keyboardOpened: null, setKeyboardOpened: () => {
} }), zi = Ln(null), Hs = () => $n(zi), Gl = Ln({ query: "", setQuery: () => {
} }), Df = () => $n(Gl), Jl = Ln(null), $f = () => $n(Jl), Lf = () => !0;
function Lo(n) {
  const e = k([]), [t, r] = re(-1), [i, o] = re(!1), [s, a] = re(0), l = Q((m) => (e.current = [...e.current, m], a((g) => g + 1), () => {
    e.current = e.current.filter((g) => g !== m), a((g) => g + 1);
  }), []), c = k(-1), u = k(!1), d = Q((m, g) => {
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
function Xl(n) {
  const e = Hs(), t = k(e);
  t.current = e;
  const r = k(null);
  le(() => {
    var c, u;
    const l = { label: n.label(), activate: n.activate, group: ((c = n.group) == null ? void 0 : c.trim()) || void 0, itemId: n.itemId };
    return r.current = l, (u = t.current) == null ? void 0 : u.register(l);
  }, []);
  const i = e && r.current ? e.items.indexOf(r.current) : -1, o = !!e && !n.disabled && i >= 0 && i === e.highlightedIndex;
  return { api: e, myIndex: i, highlighted: o, setPointer: (l) => {
    !n.disabled && e && l >= 0 && e.setHighlighted(l, "pointer");
  }, pointerMove: (l) => {
    !n.disabled && e && i >= 0 && $o(l.nativeEvent) && e.setHighlighted(i, "pointer");
  } };
}
function _s(n, e, t, r) {
  const i = k(-1);
  i.current = e.highlightedIndex;
  const o = k(e);
  o.current = e;
  const s = k(n);
  s.current = n;
  const a = k(r);
  a.current = r;
  const l = k({ text: "", time: 0 }), c = k(!1);
  c.current || (c.current = !0, t.current = (u) => {
    var g, v, y, x, C, S;
    if (!s.current) return;
    const d = (g = a.current) == null ? void 0 : g.onSelectAll;
    if (d && (u.metaKey || u.ctrlKey) && u.key.toLowerCase() === "a") {
      u.preventDefault(), u.stopImmediatePropagation(), d();
      return;
    }
    const f = u.target;
    if (!!f && !!f.closest("input, textarea, [contenteditable]") && (u.key.length === 1 || u.key === "Enter" || u.key === "Escape")) {
      const N = (y = (v = a.current) == null ? void 0 : v.onFieldKey) == null ? void 0 : y.call(v, u);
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
        u.preventDefault(), u.stopImmediatePropagation(), (S = (C = a.current) == null ? void 0 : C.onCloseSub) == null || S.call(C);
      else if (u.key === "Enter" || u.key === " ") {
        u.preventDefault(), u.stopImmediatePropagation();
        const N = i.current;
        N >= 0 && N < m.length && m[N].activate();
      } else if (u.key.length === 1 && !u.ctrlKey && !u.metaKey && !u.altKey) {
        u.preventDefault(), u.stopImmediatePropagation();
        const N = Date.now(), M = (N - l.current.time > 500 ? "" : l.current.text) + u.key.toLowerCase();
        if (l.current = { text: M, time: N }, !M) return;
        const F = i.current + 1;
        for (let E = 0; E < m.length; E++) {
          const w = (F + E) % m.length;
          if (m[w].label.toLowerCase().startsWith(M)) {
            o.current.setHighlighted(w, "keyboard");
            return;
          }
        }
      }
    }
  });
}
function js(n, e, t, r, i, o, s) {
  const a = k(e);
  a.current = e;
  const l = k(n);
  l.current = n;
  const c = k(i);
  c.current = i;
  const u = k(s == null ? void 0 : s.ignoreFields);
  u.current = s == null ? void 0 : s.ignoreFields;
  const d = k(s == null ? void 0 : s.selectAll);
  d.current = s == null ? void 0 : s.selectAll;
  const f = k(!1);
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
function Ws(n, e) {
  const t = k(n);
  t.current = n;
  const r = k(!1);
  r.current || (r.current = !0, e.current = (i) => {
    if (!t.current) return;
    const o = i.currentTarget, s = o.querySelector("[data-menu-items]") ?? o;
    s.scrollHeight > s.clientHeight && (i.preventDefault(), s.scrollTop += i.deltaY);
  });
}
function Vi({ edge: n, show: e }) {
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
function Oi({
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
  const C = rn(), S = zl(s, C), N = S.theme, [M, F] = re([]), [E, w] = re(null), D = si(), $ = To();
  Li($);
  const R = k(null), W = k(null), K = k(n);
  K.current = n;
  const [ne, ce] = re(n), [ue, j] = re(""), ee = f && v !== void 0, fe = ee ? v : ue, Ie = ee ? y ?? (() => {
  }) : j, L = k(v ?? "");
  le(() => {
    n || (L.current = v ?? "");
  }, [n, v]);
  const Pe = ee && fe === L.current ? "" : fe, pe = Xr(), J = k(null), he = bt(), Ne = {
    padding: `${G(8, 12, he)}px ${G(12, 16, he)}px`,
    fontSize: `${G(12, 14, he)}px`
  }, [De, oe] = re(0), I = f && !ee;
  le(() => {
    var it;
    if (!I || !n) return;
    const B = (it = W.current) == null ? void 0 : it.querySelector("[data-menu-items]");
    if (!B) return;
    const Z = () => oe(B.offsetWidth - B.clientWidth);
    Z();
    const Se = new ResizeObserver(Z);
    return Se.observe(B), () => Se.disconnect();
  }, [n, I, fe]);
  const ae = Ye(() => {
    if (!f) return;
    const B = Pe.trim().toLowerCase();
    return B ? (Z) => {
      var Se;
      return g ? g(B, Z.label, Z.group) : Z.label.toLowerCase().includes(B) || (((Se = Z.group) == null ? void 0 : Se.toLowerCase().includes(B)) ?? !1);
    } : Lf;
  }, [Pe, f, g]), V = Lo(ae), we = f && Pe.trim() !== "" && V.items.length === 0, me = !!x, Me = I || me, Ae = V.allItems.map((B) => B.itemId).filter((B) => !!B), ht = V.items.map((B) => B.itemId).filter((B) => !!B), et = Bl({
    mode: "draft",
    selectedIds: (x == null ? void 0 : x.selectedIds) ?? Hl,
    itemIds: Ae,
    visibleIds: ht,
    max: x == null ? void 0 : x.max,
    disabledIds: x == null ? void 0 : x.disabledIds,
    indicator: x == null ? void 0 : x.indicator,
    onCommit: x == null ? void 0 : x.onCommit
  }), be = k(et.reset);
  be.current = et.reset;
  const $e = typeof (x == null ? void 0 : x.commitLabel) == "function" ? x.commitLabel(et.count) : (x == null ? void 0 : x.commitLabel) ?? `Select ${et.count}`;
  le(() => {
    if (n)
      return ce(!0), ee || j(""), V.setHighlighted(d ?? -1, "keyboard"), be.current(), Ll(() => {
        t == null || t(!1), e == null || e();
      });
    F([]);
  }, [n, d, t, e]), le(() => {
    if (!n || !$) return;
    const B = (Z) => {
      if (Z.pointerType !== "touch") return;
      const Se = Z.target;
      Se && (W.current && W.current.contains(Se) || R.current && R.current.contains(Se) || Se instanceof Element && Se.closest('[role="menu"], [data-radix-menu-content], [data-radix-popper-content-wrapper]') || (t == null || t(!1), e == null || e()));
    };
    return $.addEventListener("pointerdown", B, { capture: !0 }), () => $.removeEventListener("pointerdown", B, { capture: !0 });
  }, [n, $, t, e]);
  const P = Q(() => {
    const B = R.current;
    if (!B) return null;
    const Z = B.getBoundingClientRect();
    return { left: Z.left, top: Z.top, width: Z.width, height: Z.height };
  }, []), X = Ro({
    visible: n,
    morph: l,
    anchor: P,
    onClosed: () => ce(!1)
  }), ye = k(() => {
  }), se = k(() => {
  }), te = k(() => {
  }), Te = Q((B) => {
    if (B.key === "Enter") {
      if (tn(B)) return !0;
      const Z = V.highlightedIndex, Se = V.items[Z >= 0 ? Z : 0];
      return Se == null || Se.activate(), !0;
    }
    return B.key === "Escape" ? (t == null || t(!1), e == null || e(), !0) : !1;
  }, [V, t, e]);
  _s(n && M.length === 0, V, ye, {
    onFieldKey: Te,
    onSelectAll: me ? () => et.setAll(!0) : void 0
  }), Ws(n, se), js(n, V, ye, W, M.length > 0, te, {
    ignoreFields: ee,
    selectAll: me
  });
  const Le = k(null), Ze = Q((B) => {
    var Z;
    if (B) {
      B.addEventListener("keydown", ye.current, { capture: !0 }), B.addEventListener("wheel", se.current, { passive: !1 });
      const Se = B.ownerDocument;
      Le.current = Se, Se.addEventListener("keydown", te.current, { capture: !0 }), ze(!0);
    } else
      (Z = Le.current) == null || Z.removeEventListener("keydown", te.current, { capture: !0 }), Le.current = null, ze(!1);
    W.current = B, X(B);
  }, [X]), [Ve, _] = re({ top: 0, left: 0, maxH: Zd, side: "bottom", ready: !1 }), [ve, Ue] = re(0), [Ke, ze] = re(!1);
  le(() => {
    n && R.current && Ue(R.current.getBoundingClientRect().width);
  }, [n]), Rl({
    anchorRef: R,
    panelRef: W,
    open: n && Ke,
    maxHeight: u,
    onPosition: _
  });
  const [Zt, Ht] = re({ top: !1, bottom: !1 });
  le(() => {
    if (!n || !Ke) {
      Ht((gt) => gt.top || gt.bottom ? { top: !1, bottom: !1 } : gt);
      return;
    }
    const B = W.current;
    if (!B) return;
    const Z = Me ? B.querySelector("[data-menu-items]") : B;
    if (!Z) return;
    const Se = (gt, st) => {
      Ht(($t) => $t.top === gt && $t.bottom === st ? $t : { top: gt, bottom: st });
    }, it = () => {
      Se(
        Z.scrollTop > 1,
        Z.scrollTop + Z.clientHeight < Z.scrollHeight - 1
      );
    };
    it(), Z.addEventListener("scroll", it, { passive: !0 });
    const Ge = typeof ResizeObserver < "u" ? new ResizeObserver(it) : null;
    Ge == null || Ge.observe(Z);
    const nt = typeof MutationObserver < "u" ? new MutationObserver(it) : null;
    nt == null || nt.observe(Z, { childList: !0, subtree: !0, attributes: !0, attributeFilter: ["style", "hidden"] });
    const pt = Z.ownerDocument.defaultView;
    return pt == null || pt.addEventListener("resize", it), () => {
      Z.removeEventListener("scroll", it), Ge == null || Ge.disconnect(), nt == null || nt.disconnect(), pt == null || pt.removeEventListener("resize", it);
    };
  }, [n, Ke, Me, Ve.maxH, Ve.ready, Ve.top, Ve.left, ue]), le(() => {
    var B;
    if (Ve.ready && n) {
      if (f) {
        (B = J.current ?? R.current) == null || B.focus();
        return;
      }
      const Z = W.current;
      Z && Z.ownerDocument.activeElement !== Z && !Z.contains(Z.ownerDocument.activeElement) && Z.focus();
    }
  }, [Ve.ready, n, f]), le(() => {
    if (!n || !f) return;
    if (V.items.length === 0) {
      V.highlightedIndex !== -1 && V.setHighlighted(-1, "keyboard");
      return;
    }
    const B = V.highlightedIndex;
    (B < 0 || B >= V.items.length) && V.setHighlighted(0, "keyboard");
  }, [n, fe, f, V.items.length]), mt(() => {
    var Z;
    if (!n || V.highlightedIndex < 0 || V.pointerDriven) return;
    const B = (Z = W.current) == null ? void 0 : Z.querySelector(`[data-ei="${V.highlightedIndex}"]`);
    Wn(B, "nearest");
  }, [n, V.highlightedIndex, V.pointerDriven]);
  const H = Q((B) => {
    if (!(!B && !K.current)) {
      if (!B && je.current) {
        if (ee) return;
        Oe.current = !0;
      }
      t ? t(B) : B || e == null || e();
    }
  }, [t, e]), Ee = k(ne);
  Ee.current = ne;
  const je = k(!1), Oe = k(!1), Ct = Q(() => {
    if (!K.current && Ee.current) {
      if (Oe.current) {
        Oe.current = !1, je.current = !1;
        return;
      }
      t == null || t(!0);
    }
  }, [t]), Fe = St.isValidElement(r) ? r : null, tt = k(!1), sn = Q(() => {
    const B = R.current;
    B && (tt.current = !0, B.focus(), setTimeout(() => {
      tt.current = !1;
    }, 0));
  }, []), Nt = Fe ? St.cloneElement(Fe, {
    ref: (B) => {
      R.current = B;
      const Z = Fe.props.ref;
      typeof Z == "function" ? Z(B) : Z && (Z.current = B);
    },
    /* Radix's trigger primitive merges `type="button"` onto the child; a
       text field trigger-as-search must stay a text field. */
    ...ee ? { type: Fe.props.type ?? "text" } : {},
    ...ee ? {
      /* A text field that opens a list IS a combobox, and the highlighted
         row must be announced — the field is outside the popup, so the
         only link screen readers get is `aria-activedescendant`. */
      role: "combobox",
      "aria-autocomplete": "list",
      "aria-controls": n ? `${pe}-content` : void 0,
      "aria-activedescendant": n && V.highlightedIndex >= 0 ? `${pe}-opt-${V.highlightedIndex}` : void 0
    } : {},
    onPointerDownCapture: (B) => {
      var Z, Se;
      (Se = (Z = Fe.props).onPointerDownCapture) == null || Se.call(Z, B), je.current = !0, Oe.current = !1, setTimeout(() => {
        je.current = !1;
      }, 0);
    },
    onPointerDown: (B) => {
      var Z, Se, it;
      if ((Se = (Z = Fe.props).onPointerDown) == null || Se.call(Z, B), Vl(((it = B.currentTarget) == null ? void 0 : it.ownerDocument) ?? $, B), ee) {
        B.preventDefault();
        const Ge = K.current;
        Ge || t == null || t(!0);
        const nt = R.current;
        nt == null || nt.focus(), !Ge && nt instanceof HTMLInputElement && nt.select();
      } else !K.current && Ee.current && !Oe.current && (t == null || t(!0));
    },
    /* Space is a printable search character, but Radix treats it as the
       trigger's open/close key. Keep it in the field. */
    onKeyDownCapture: (B) => {
      var Z, Se;
      (Se = (Z = Fe.props).onKeyDownCapture) == null || Se.call(Z, B), ee && B.key === " " && B.stopPropagation();
    },
    onClick: (B) => {
      var Z, Se;
      (Se = (Z = Fe.props).onClick) == null || Se.call(Z, B), Ct();
    },
    /* A kit-driven focus restore is not a user focus (see above). */
    onFocus: (B) => {
      var Z, Se;
      if (tt.current) {
        tt.current = !1;
        return;
      }
      (Se = (Z = Fe.props).onFocus) == null || Se.call(Z, B);
    },
    /* Focus leaving the field ends the search session: Tab (or any focus
       move that does not land in the panel) must close the list, not leave
       an orphan panel floating with the keyboard elsewhere. The panel's
       own focused row is legitimate — keep it open for the pending click. */
    onBlur: (B) => {
      var Se, it, Ge, nt;
      if ((it = (Se = Fe.props).onBlur) == null || it.call(Se, B), !ee || !K.current) return;
      const Z = B.relatedTarget;
      Z && ((Ge = W.current) != null && Ge.contains(Z) || (nt = R.current) != null && nt.contains(Z)) || setTimeout(() => {
        var st;
        const pt = R.current;
        if (!pt || !K.current) return;
        const gt = pt.ownerDocument.activeElement;
        gt && (pt.contains(gt) || (st = W.current) != null && st.contains(gt)) || (t == null || t(!1), e == null || e());
      }, 0);
    },
    /* Combobox mode (externalSearch): the trigger field IS the search box,
       so it also drives the menu's keyboard — arrows move the single
       highlight and Enter activates the highlighted (or first visible)
       row. Filtering itself follows the VALUE (see filterQuery), so no
       input method is special-cased here. */
    onKeyDown: (B) => {
      var Z, Se;
      if ((Se = (Z = Fe.props).onKeyDown) == null || Se.call(Z, B), !(!ee || !K.current)) {
        if (B.key === "ArrowDown" || B.key === "ArrowUp") {
          B.preventDefault();
          const it = V.items;
          if (it.length === 0) return;
          const Ge = B.key === "ArrowDown" ? 1 : -1, nt = (V.highlightedIndex + Ge + it.length) % it.length;
          V.setHighlighted(nt, "keyboard");
        } else if (B.key === "Enter") {
          if (B.preventDefault(), tn(B)) return;
          const it = V.highlightedIndex, Ge = V.items[it >= 0 ? it : 0];
          Ge == null || Ge.activate();
        }
      }
    }
  }) : r, Vt = /* @__PURE__ */ A("div", { "data-menu-search-empty": !0, className: "px-3 py-3 text-center", children: [
    /* @__PURE__ */ A("div", { className: "text-xs font-medium text-[color:var(--ui-text-muted)]", children: [
      "No matches for “",
      Pe.trim(),
      "”"
    ] }),
    /* @__PURE__ */ p("div", { className: "mt-0.5 text-[10px] text-[color:var(--ui-text-faint)]", children: "Try a different search." })
  ] }), Yt = `ui-menu rounded-lg shadow-xl z-[200] p-1 flex flex-col select-none max-h-[calc(100dvh-16px)] min-w-0 ${Me ? "overflow-hidden" : "overflow-y-auto scrollbar-custom"}`;
  return le(() => {
    if (!n || !Ke) return;
    const B = W.current;
    if (!B) return;
    const Z = B.querySelector("[data-menu-items]") ?? B;
    return Ds(Z);
  }, [n, Ke, Me]), /* @__PURE__ */ A(yt.Root, { open: n || ne, onOpenChange: H, modal: !1, children: [
    /* @__PURE__ */ p(yt.Trigger, { asChild: !0, children: Nt }),
    /* @__PURE__ */ p(yt.Portal, { container: D ?? void 0, children: /* @__PURE__ */ p(zs.Provider, { value: N, children: /* @__PURE__ */ p(Fs.Provider, { value: S.attrs, children: /* @__PURE__ */ p(Ks.Provider, { value: { chain: M, setChain: F, morph: l, keyboardOpened: E, setKeyboardOpened: w }, children: /* @__PURE__ */ p(zi.Provider, { value: V, children: /* @__PURE__ */ p(Gl.Provider, { value: { query: fe, setQuery: Ie }, children: /* @__PURE__ */ p(Kl.Provider, { value: me ? et : null, children: /* @__PURE__ */ p(Jl.Provider, { value: pe, children: /* @__PURE__ */ A(
      yt.Content,
      {
        id: `${pe}-content`,
        ref: Ze,
        onPointerMoveCapture: Ps,
        tabIndex: ee ? void 0 : -1,
        ...S.attrs,
        "data-ui-fixed": !0,
        className: `${Yt} ${o || ""} ${c || ""}`,
        style: {
          touchAction: "manipulation",
          position: "fixed",
          left: Ve.left,
          top: Ve.top,
          /* No width class: the menu sizes to its CONTENT (text must
             never clip) but never narrower than the trigger — the
             min-width floor keeps the trigger-matched look. */
          minWidth: o ? void 0 : ve || void 0,
          maxHeight: Ve.maxH,
          visibility: Ve.ready ? "visible" : "hidden"
        },
        onPointerLeave: V.pointerLeave,
        onPointerDownOutside: (B) => {
          const Z = B.target;
          Z != null && Z.closest('[role="menu"], [data-radix-menu-content]') && B.preventDefault(), Z && R.current && R.current.contains(Z) && B.preventDefault();
        },
        onInteractOutside: (B) => {
          B.type === "dismissableLayer.focusOutside" && M.length > 0 && B.preventDefault();
        },
        onFocusCapture: ee ? (B) => {
          B.target === B.currentTarget && (B.stopPropagation(), sn());
        } : void 0,
        onFocusOutside: ee ? (B) => {
          var Se;
          const Z = B.target;
          Z && (Z === R.current || (Se = R.current) != null && Se.contains(Z)) && B.preventDefault();
        } : void 0,
        onCloseAutoFocus: ee ? (B) => {
          B.preventDefault(), sn();
        } : void 0,
        children: [
          I && /* @__PURE__ */ p("div", { className: "shrink-0 px-0 pt-1 pb-1", style: { paddingRight: De }, children: /* @__PURE__ */ A("div", { "data-menu-search": !0, className: "ui-item ui-item-highlighted flex items-center gap-2 rounded", style: Ne, children: [
            m !== null && /* @__PURE__ */ p("span", { "data-menu-search-icon": !0, className: "ui-icon w-3.5 h-3.5 shrink-0 flex items-center justify-center [&>svg]:w-full [&>svg]:h-full", children: m === void 0 ? /* @__PURE__ */ p(xi, {}) : m }),
            /* @__PURE__ */ p(
              "input",
              {
                ref: J,
                value: fe,
                onChange: (B) => Ie(B.target.value),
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
                onPointerDown: (B) => B.stopPropagation(),
                onClick: () => {
                  var B;
                  Ie(""), (B = J.current) == null || B.focus();
                },
                children: /* @__PURE__ */ p(Cr, { className: "w-3.5 h-3.5" })
              }
            ) : /* @__PURE__ */ p("span", { className: "w-3.5 h-3.5 shrink-0" })
          ] }) }),
          Me ? /* @__PURE__ */ A("div", { "data-menu-items": !0, className: "flex-1 min-h-0 overflow-y-auto scrollbar-custom flex flex-col", children: [
            /* @__PURE__ */ p(Vi, { edge: "top", show: Zt.top }),
            a,
            we && Vt,
            /* @__PURE__ */ p(Vi, { edge: "bottom", show: Zt.bottom })
          ] }) : /* @__PURE__ */ A(Et, { children: [
            /* @__PURE__ */ p(Vi, { edge: "top", show: Zt.top }),
            a,
            we && Vt,
            /* @__PURE__ */ p(Vi, { edge: "bottom", show: Zt.bottom })
          ] }),
          me && (x == null ? void 0 : x.footer) !== !1 && /* @__PURE__ */ p(
            Wl,
            {
              count: et.count,
              max: x == null ? void 0 : x.max,
              hiddenCount: (x == null ? void 0 : x.hiddenNote) === !1 ? 0 : et.hiddenCount,
              clear: (x == null ? void 0 : x.clear) !== !1,
              theme: N,
              onClear: et.clear,
              hero: {
                label: $e,
                onClick: () => {
                  et.commit(), H(!1);
                },
                disabled: et.count === 0
              }
            }
          )
        ]
      }
    ) }) }) }) }) }) }) }) })
  ] });
}
function Pf({
  item: n,
  isActive: e,
  itemSize: t,
  itemRender: r,
  closeOnSelect: i,
  onSelect: o,
  d: s
}) {
  const a = Io(() => o(n.id));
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
function zf({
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
  itemLabel: C,
  trigger: S,
  minItems: N = 1,
  itemRender: M,
  morph: F = !0,
  contentClassName: E
}) {
  const w = Pi(), D = Bs(), [$, R] = re(null), [W, K] = re(""), [ne, ce] = re(null), ue = k(W);
  ue.current = W;
  const j = k(null), ee = k(null), [fe, Ie] = re(null), L = Q((I) => {
    ee.current = I, Ie(I);
  }, []), Pe = Ol({
    open: n,
    scroller: () => ee.current,
    row: () => {
      var I;
      return ((I = ee.current) == null ? void 0 : I.querySelector('[data-active="1"]')) ?? null;
    }
  });
  le(() => {
    if (!n) return;
    const I = (V) => {
      var be, $e;
      const we = V.target;
      if (we && we.closest("input, textarea, [contenteditable]")) {
        if ($ && we === j.current)
          if (V.key === "Enter") {
            if (V.preventDefault(), V.stopImmediatePropagation(), tn(V)) return;
            J();
          } else V.key === "Escape" && (V.preventDefault(), V.stopImmediatePropagation(), he());
        return;
      }
      const me = (be = ee.current) == null ? void 0 : be.closest(".ui-menu");
      if (!me || !me.contains(V.target)) return;
      const Me = me.ownerDocument, Ae = [...me.querySelectorAll('[data-im-row] > [role="menuitem"]:first-child')], ht = [...me.querySelectorAll(':scope > div:last-child > [role="menuitem"]')], et = [...Ae, ...ht];
      if (V.key === "ArrowDown" || V.key === "ArrowUp") {
        V.preventDefault(), V.stopImmediatePropagation();
        const P = Me.activeElement;
        let X = P ? et.indexOf(P) : -1;
        if (X < 0 && P) {
          const Te = P.closest("[data-im-row]"), Le = Te == null ? void 0 : Te.querySelector('[role="menuitem"]:first-child');
          Le && (X = Ae.indexOf(Le));
        }
        const ye = V.key === "ArrowDown" ? 1 : -1, se = X < 0 ? ye === 1 ? 0 : et.length - 1 : (X + ye + et.length) % et.length, te = et[se];
        te == null || te.focus({ preventScroll: !0 }), Wn((te == null ? void 0 : te.closest("[data-im-row]")) ?? te, "nearest", ee.current);
        return;
      }
      if (V.key === "ArrowLeft" || V.key === "ArrowRight") {
        const P = Me.activeElement, X = P == null ? void 0 : P.closest("[data-im-row]");
        if (!X) return;
        V.preventDefault(), V.stopImmediatePropagation();
        const ye = [...X.querySelectorAll('[role="menuitem"]')].slice(1);
        if (ye.length === 0) return;
        const se = P && X.contains(P) ? ye.indexOf(P) : -1, te = V.key === "ArrowRight" ? 1 : -1, Te = se < 0 ? 0 : (se + te + ye.length) % ye.length;
        ($e = ye[Te]) == null || $e.focus({ preventScroll: !0 });
        return;
      }
    }, ae = (fe == null ? void 0 : fe.ownerDocument) ?? null;
    return ae == null || ae.addEventListener("keydown", I, { capture: !0 }), () => ae == null ? void 0 : ae.removeEventListener("keydown", I, { capture: !0 });
  }, [n, $, fe]), le(() => {
    if (!$) return;
    const I = t.find((me) => me.id === $);
    I && !W && K(I.name);
    const ae = requestAnimationFrame(() => {
      const me = j.current;
      me && (me.focus(), me.select());
    });
    let V = 0;
    const we = window.setInterval(() => {
      const me = j.current;
      if (V++, !me || V > 12) {
        clearInterval(we);
        return;
      }
      me.ownerDocument.activeElement !== me && (me.focus(), me.select());
    }, 50);
    return () => {
      cancelAnimationFrame(ae), clearInterval(we);
    };
  }, [$]), le(() => {
    if ($) {
      const I = t.find((ae) => ae.id === $);
      I && !W && K(I.name);
    }
  }, [$, t]);
  const pe = (I, ae) => {
    ce(null), R(I), K(ae);
  }, J = () => {
    if (!$) return;
    const I = ue.current.trim(), ae = t.some((we) => we.id === $);
    if (!I) {
      if (!ae) {
        const we = o($, I);
        if (typeof we == "string" && we) {
          ce(we);
          return;
        }
      }
      R(null), K(""), ce(null);
      return;
    }
    const V = o($, I);
    if (typeof V == "string" && V) {
      ce(V);
      return;
    }
    ce(null), R(null), K("");
  }, he = () => {
    R(null), K(""), ce(null);
  }, Ne = C || x.replace(/S$/, "").replace(/s$/, ""), oe = !!$ && !t.some((I) => I.id === $) && $ ? [...t, { id: $, name: "" }] : t;
  return /* @__PURE__ */ A(Oi, { open: n, onOpenChange: (I) => {
    if (I)
      R(null), K(""), ce(null);
    else {
      const ae = !!$ && t.some((V) => V.id === $);
      $ && ae && W.trim() && o($, W.trim()), R(null), K(""), ce(null);
    }
    (!I || !m) && e(I);
  }, width: "w-80", theme: g, align: v, trigger: S, morph: F, contentClassName: E, children: [
    /* @__PURE__ */ p("div", { className: `shrink-0 ${w.headerText}`, children: x }),
    /* @__PURE__ */ p("div", { ref: L, "data-im-list": !0, onPointerEnter: Pe.engage, onPointerDown: Pe.engage, className: "flex-1 min-h-0 overflow-y-auto scrollbar-custom flex flex-col", children: oe.map((I) => {
      const ae = I.id === r, V = $ === I.id, we = V && !t.some((Ae) => Ae.id === I.id), me = I.name.trim() || (we ? `new ${Ne}` : "item"), Me = !!I.builtin;
      return /* @__PURE__ */ A(St.Fragment, { children: [
        /* @__PURE__ */ p("div", { "data-im-row": I.id, "data-active": ae ? "1" : void 0, className: `scroll-my-4 flex items-center gap-1 rounded ${ae || V ? w.rowActiveBg : w.rowHoverBg} ${$ && !V ? "opacity-40 pointer-events-none" : ""}`, children: V ? /* @__PURE__ */ A(Et, { children: [
          /* @__PURE__ */ p("div", { className: "flex-1 min-w-0 flex items-center", children: /* @__PURE__ */ p(
            "input",
            {
              ref: j,
              autoFocus: !0,
              value: W,
              "aria-label": we ? `Name new ${Ne}` : `Rename ${me}`,
              onChange: (Ae) => {
                K(Ae.target.value), ne && ce(null);
              },
              onKeyDown: (Ae) => {
                if (Ae.key === "Enter") {
                  if (Ae.preventDefault(), Ae.stopPropagation(), tn(Ae)) return;
                  J();
                }
                Ae.key === "Escape" && (Ae.preventDefault(), Ae.stopPropagation(), he());
              },
              className: "w-full outline-none bg-transparent placeholder:text-current placeholder:opacity-50 ui-touch-editable",
              style: rt ? { ...D, fontSize: "max(16px, 1rem)" } : D
            }
          ) }),
          /* @__PURE__ */ p(
            yt.Item,
            {
              "aria-label": we ? `Create ${Ne}` : `Confirm rename ${me}`,
              title: we ? `Create ${Ne}` : `Confirm rename ${me}`,
              className: `shrink-0 ${w.btnSize} rounded flex items-center justify-center outline-none cursor-pointer ${w.editConfirm}`,
              onSelect: (Ae) => {
                Ae.preventDefault(), J();
              },
              onTouchStart: () => {
              },
              children: /* @__PURE__ */ p(Sr, { className: w.btnIcon, "aria-hidden": !0 })
            }
          ),
          /* @__PURE__ */ p(
            yt.Item,
            {
              "aria-label": we ? `Cancel new ${Ne}` : `Cancel rename ${me}`,
              title: we ? `Cancel new ${Ne}` : `Cancel rename ${me}`,
              className: `shrink-0 ${w.btnSize} rounded flex items-center justify-center outline-none cursor-pointer mr-1 ${w.editCancel}`,
              onSelect: (Ae) => {
                Ae.preventDefault(), he();
              },
              onTouchStart: () => {
              },
              children: /* @__PURE__ */ p(Cr, { className: w.btnIcon, "aria-hidden": !0 })
            }
          )
        ] }) : /* @__PURE__ */ A(Et, { children: [
          /* @__PURE__ */ p(
            Pf,
            {
              item: I,
              isActive: ae,
              itemSize: D,
              itemRender: M,
              closeOnSelect: h,
              onSelect: i,
              d: w
            }
          ),
          !Me && /* @__PURE__ */ A(Et, { children: [
            /* @__PURE__ */ p(
              yt.Item,
              {
                "aria-label": `Rename ${me}`,
                title: `Rename ${me}`,
                className: `shrink-0 ${w.btnSize} rounded flex items-center justify-center outline-none cursor-pointer ${ae ? w.btnActive : w.btnBase}`,
                onSelect: (Ae) => {
                  Ae.preventDefault(), pe(I.id, I.name);
                },
                onTouchStart: () => {
                },
                disabled: m,
                children: /* @__PURE__ */ p(Vu, { className: w.btnIcon, "aria-hidden": !0 })
              }
            ),
            s && /* @__PURE__ */ p(
              yt.Item,
              {
                "aria-label": `Duplicate ${me}`,
                title: `Duplicate ${me}`,
                className: `shrink-0 ${w.btnSize} rounded flex items-center justify-center outline-none cursor-pointer ${ae ? w.btnActive : w.btnBase}`,
                onSelect: (Ae) => {
                  Ae.preventDefault();
                  const ht = s(I.id);
                  ht && pe(ht, `${I.name} Copy`);
                },
                onTouchStart: () => {
                },
                disabled: m,
                children: /* @__PURE__ */ p(gl, { className: w.btnIcon, "aria-hidden": !0 })
              }
            ),
            /* @__PURE__ */ p(
              yt.Item,
              {
                "aria-label": `Delete ${me}`,
                title: `Delete ${me}`,
                className: `shrink-0 ${w.btnSize} rounded flex items-center justify-center outline-none cursor-pointer mr-1 ${t.length <= N ? w.btnDisabled : ae ? w.btnDangerActive : w.btnDanger}`,
                onSelect: (Ae) => {
                  Ae.preventDefault(), a(I.id);
                },
                onTouchStart: () => {
                },
                disabled: m || t.length <= N,
                children: /* @__PURE__ */ p(is, { className: w.btnIcon, "aria-hidden": !0 })
              }
            )
          ] })
        ] }) }),
        V && ne && /* @__PURE__ */ p(
          "p",
          {
            role: "alert",
            "data-im-error": !0,
            className: "px-3 pb-1 text-[10px] leading-tight text-[color:var(--ui-danger-text)]",
            children: ne
          }
        )
      ] }, I.id);
    }) }),
    /* @__PURE__ */ A("div", { className: `shrink-0 ${$ ? "opacity-40 pointer-events-none" : ""}`, children: [
      d && /* @__PURE__ */ A(Et, { children: [
        /* @__PURE__ */ p(yt.Separator, { className: w.separator }),
        /* @__PURE__ */ A(
          yt.Item,
          {
            className: `w-full text-left ${w.itemPad} rounded flex items-center gap-2 transition-colors outline-none cursor-pointer select-none ${w.itemDefault} ui-row`,
            onSelect: (I) => {
              I.preventDefault(), d();
            },
            onTouchStart: () => {
            },
            disabled: m,
            children: [
              /* @__PURE__ */ p(Qr, { className: `${w.btnIcon} ${w.icon}` }),
              "Reset to Default"
            ]
          }
        )
      ] }),
      (l || c || u || f) && /* @__PURE__ */ p(yt.Separator, { className: w.separator }),
      l && /* @__PURE__ */ A(
        yt.Item,
        {
          className: `w-full text-left ${w.itemPad} rounded flex items-center gap-2 transition-colors outline-none cursor-pointer select-none ${w.itemDefault} ui-row`,
          onSelect: (I) => {
            I.preventDefault();
            const ae = l();
            ae && pe(ae, "");
          },
          onTouchStart: () => {
          },
          disabled: m,
          children: [
            /* @__PURE__ */ p(Mo, { className: `${w.btnIcon} ${w.icon}` }),
            "New ",
            Ne
          ]
        }
      ),
      c && /* @__PURE__ */ A(
        yt.Item,
        {
          className: `w-full text-left ${w.itemPad} rounded flex items-center gap-2 transition-colors outline-none cursor-pointer select-none ${w.itemDefault} ui-row`,
          onSelect: (I) => {
            I.preventDefault(), c();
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
        yt.Item,
        {
          className: `w-full text-left ${w.itemPad} rounded flex items-center gap-2 transition-colors outline-none cursor-pointer select-none ${w.itemDefault} ui-row`,
          onSelect: (I) => {
            I.preventDefault(), u();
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
        yt.Item,
        {
          className: `w-full text-left ${w.itemPad} rounded flex items-center gap-2 transition-colors outline-none cursor-pointer select-none ${w.itemDefault} ui-row`,
          onSelect: (I) => {
            I.preventDefault(), f();
          },
          onTouchStart: () => {
          },
          disabled: m,
          children: [
            /* @__PURE__ */ p(is, { className: `${w.btnIcon} ${w.icon}` }),
            "Trash"
          ]
        }
      )
    ] })
  ] });
}
function Kr({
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
  var ee;
  Os();
  const f = Pi(), h = Bs(), m = Yl(), g = k(!1), v = k(null), y = pf(), x = !!y && d !== void 0, C = y && d !== void 0 ? y.isSelected(d) : a, S = t || (y && d !== void 0 ? !y.canToggle(d) : !1), N = () => {
    S || (y && d !== void 0 ? y.toggle(d) : n());
  }, M = Io(N, S), { myIndex: F, highlighted: E, pointerMove: w, api: D } = Xl({
    label: () => Ul(o),
    activate: N,
    disabled: S,
    group: u,
    itemId: d
  }), { query: $ } = Df(), R = $.trim() !== "" && F < 0, W = $f(), K = u == null ? void 0 : u.trim(), ne = !!K && F >= 0 && (F === 0 || ((ee = D == null ? void 0 : D.items[F - 1]) == null ? void 0 : ee.group) !== K), ce = K && y ? ((D == null ? void 0 : D.items) ?? []).filter((fe) => fe.group === K && fe.itemId).map((fe) => fe.itemId).filter((fe) => !y.isDisabled(fe)) : [], ue = y && ce.length > 0 ? y.groupState(ce) : "none", j = r === "danger" ? f.itemDanger : f.itemDefault;
  return /* @__PURE__ */ A(Et, { children: [
    ne && /* Sticky wrapper: visual only — header keeps its exact look/hover and
    the Radix Item stays its sibling (keyboard order untouched). */
    /* @__PURE__ */ p("div", { "data-sticky-header": !0, children: /* @__PURE__ */ p(
      "div",
      {
        "data-menu-group": K,
        role: "presentation",
        className: `ui-label shrink-0 select-none font-semibold uppercase tracking-wider ${y && ce.length > 0 ? "" : "pointer-events-none"}`,
        style: m,
        children: y && ce.length > 0 ? /* @__PURE__ */ A("span", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ p(
            "button",
            {
              type: "button",
              tabIndex: -1,
              "aria-label": `Select all ${K}`,
              onMouseDown: (fe) => fe.preventDefault(),
              onClick: () => y.toggleGroup(ce),
              className: "flex shrink-0 cursor-pointer items-center justify-center rounded pointer-events-auto",
              children: /* @__PURE__ */ p(
                go,
                {
                  checked: ue === "all",
                  indeterminate: ue === "some",
                  indicator: y.indicator
                }
              )
            }
          ),
          /* @__PURE__ */ p("span", { className: "flex-1 truncate", children: K })
        ] }) : K
      }
    ) }),
    /* @__PURE__ */ A(
      yt.Item,
      {
        ref: v,
        id: W && F >= 0 ? `${W}-opt-${F}` : void 0,
        "data-ei": F >= 0 ? F : void 0,
        ...x ? { role: "menuitemcheckbox", "aria-checked": C } : {},
        style: { ...h, display: R ? "none" : void 0 },
        className: `w-full text-left rounded flex items-center gap-2 outline-none cursor-pointer select-none ${j} ${x ? "" : a ? "ui-item-selected" : ""} ${E ? "ui-item-highlighted" : ""} ${S ? "opacity-30 pointer-events-none" : ""} ${i}`,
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
          s && fe.preventDefault(), n();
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
          x && /* @__PURE__ */ p(go, { checked: C, disabled: S, indicator: y.indicator }),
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
function Ql({ id: n, label: e, icon: t, width: r, side: i = "right", children: o, contentClassName: s, touchPresentation: a }) {
  const { chain: l, setChain: c, morph: u, keyboardOpened: d, setKeyboardOpened: f } = $n(Ks), h = l.includes(n), m = a ?? "replace", g = rt && m === "accordion", v = rt && m === "replace", y = l[l.length - 1] === n;
  Os();
  const x = Tf(), C = si(), S = To();
  Li((C == null ? void 0 : C.ownerDocument) ?? S);
  const N = k(null), M = k(null), F = k(null), E = k(null), w = k(0), D = k(0), $ = k(null), R = k(null), [W, K] = re(h), [ne, ce] = re(!1), ue = !h && W;
  le(() => {
    h && K(!0);
  }, [h]), le(() => () => {
    R.current != null && window.clearTimeout(R.current), R.current = null;
  }, []);
  const j = () => c((P) => {
    const X = P.indexOf(n);
    return X >= 0 ? P.slice(0, X) : P;
  }), ee = (P, X) => {
    var Ze;
    const ye = (Ze = N.current) == null ? void 0 : Ze.ownerDocument;
    if (!ye) return;
    let se = 0;
    const te = () => {
      ye.removeEventListener("click", Te, !0), ye.removeEventListener("pointerdown", Le, !0), se && window.clearTimeout(se);
    }, Te = (Ve) => {
      if (Math.hypot(Ve.clientX - P, Ve.clientY - X) > 14) {
        te();
        return;
      }
      const _ = Ve.target;
      if (_ != null && _.closest('[role="menuitem"]')) {
        te();
        return;
      }
      Ve.preventDefault(), Ve.stopImmediatePropagation(), te();
    }, Le = () => te();
    ye.addEventListener("click", Te, !0), ye.addEventListener("pointerdown", Le, !0), se = window.setTimeout(te, 600);
  }, fe = () => {
    if (v && Vr(u)) {
      const P = M.current, X = E.current;
      if (P && X && P.isConnected && X.isConnected) {
        const ye = P.getBoundingClientRect();
        delete X.dataset.submenuOpen, delete X.dataset.submenuInert, P.style.visibility = "hidden", mo(D, X, ye);
      }
    }
    j();
  }, Ie = Lo(), L = Hs(), Pe = k(L);
  Pe.current = L;
  const pe = k(null);
  le(() => {
    var X;
    const P = {
      label: e,
      activate: () => {
        f(n), c((ye) => ye.includes(n) ? ye : [...ye, n]);
      },
      submenu: !0
    };
    return pe.current = P, (X = Pe.current) == null ? void 0 : X.register(P);
  }, []);
  const J = L && pe.current ? L.items.indexOf(pe.current) : -1, he = J >= 0 && J === L.highlightedIndex, Ne = Q(() => {
    const P = N.current;
    if (!P) return null;
    const X = P.getBoundingClientRect();
    return { left: X.left, top: X.top, width: X.width, height: X.height };
  }, []), De = Ro({
    visible: h,
    /* Replace owns the transition (FLIP via playRectMorph on both edges);
       the generic scale/fade would fight it. Desktop side flyouts keep it. */
    morph: u && !v,
    anchor: Ne,
    onClosed: () => K(!1)
  }), oe = k(() => {
  }), I = k(() => {
  }), ae = k(() => {
  });
  _s(h && y, Ie, oe, {
    onCloseSub: () => {
      fe(), L && J >= 0 && L.setHighlighted(J, "keyboard");
    }
  });
  const V = k(d);
  V.current = d, le(() => {
    h && (V.current === n ? (Ie.setHighlighted(0, "keyboard"), requestAnimationFrame(() => {
      var P;
      return (P = M.current) == null ? void 0 : P.focus();
    }), f(null)) : Ie.setHighlighted(-1, "keyboard"));
  }, [h]), Ws(h, I), js(h, Ie, oe, M, !y, ae), le(() => {
    if (!g || !h) return;
    const P = N.current, X = (P == null ? void 0 : P.closest("[data-submenu-panel]")) ?? (P == null ? void 0 : P.closest('[role="menu"]'));
    if (X)
      return X.dataset.submenuOpen = "accordion", () => {
        delete X.dataset.submenuOpen;
      };
  }, [g, h]);
  const [we, me] = re(null);
  mt(() => {
    const P = M.current;
    if (!P) return;
    const X = () => {
      const te = F.current;
      if (!te) {
        P.style.removeProperty("--ui-submenu-sticky-top");
        return;
      }
      const Te = getComputedStyle(te), Le = (parseFloat(Te.top) || 0) + te.getBoundingClientRect().height + (parseFloat(Te.marginBottom) || 0);
      P.style.setProperty("--ui-submenu-sticky-top", `${Math.max(0, Le)}px`);
    };
    X();
    const ye = F.current;
    if (!ye) return () => {
      P.style.removeProperty("--ui-submenu-sticky-top");
    };
    const se = new ResizeObserver(X);
    return se.observe(ye), () => {
      se.disconnect(), P.style.removeProperty("--ui-submenu-sticky-top");
    };
  }, [h, we, ne]), le(() => {
    if (!h || !ne) return;
    const P = M.current;
    if (P)
      return Ds(P);
  }, [h, ne, we]), mt(() => {
    if (!h || !rt || g) {
      me(null);
      return;
    }
    const P = N.current, X = P == null ? void 0 : P.closest('[role="menu"]');
    if (!P || !X) return;
    E.current = X;
    const ye = P.getBoundingClientRect(), se = X.getBoundingClientRect(), te = parseInt(getComputedStyle(X).zIndex, 10) || 0;
    me({
      presentation: "replace",
      sideOffset: se.left - ye.right,
      alignOffset: se.top - ye.top,
      width: se.width,
      childZ: te + 2
    }), X.dataset.submenuOpen = "replace", M.current && Vr(u) && (M.current.style.visibility = "hidden");
    const Te = window.setTimeout(() => {
      X.isConnected && (X.dataset.submenuInert = "replace");
    }, 320);
    return () => {
      window.clearTimeout(Te), delete X.dataset.submenuOpen, delete X.dataset.submenuInert, E.current === X && (E.current = null);
    };
  }, [h, m]), mt(() => {
    if (!h || !v || !we || !ne || !Vr(u)) return;
    const P = M.current, X = E.current;
    if (!P || !X) return;
    P.style.visibility = "hidden";
    let ye = 0, se = 0;
    return ye = requestAnimationFrame(() => {
      se = requestAnimationFrame(() => {
        if (!P.isConnected || !X.isConnected) return;
        const te = X.getBoundingClientRect();
        !te.width || !te.height || (P.style.visibility = "visible", mo(w, P, te));
      });
    }), () => {
      cancelAnimationFrame(ye), cancelAnimationFrame(se);
    };
  }, [h, v, we, ne]), St.useLayoutEffect(() => {
    var X;
    if (!h || Ie.highlightedIndex < 0 || Ie.pointerDriven) return;
    const P = (X = M.current) == null ? void 0 : X.querySelector(`[data-ei="${Ie.highlightedIndex}"]`);
    Wn(P, "nearest", M.current);
  }, [h, Ie.highlightedIndex, Ie.pointerDriven]);
  const Me = k(null), Ae = Q((P) => {
    var X;
    if (P) {
      P.addEventListener("keydown", oe.current, { capture: !0 }), P.addEventListener("wheel", I.current, { passive: !1 });
      const ye = P.ownerDocument;
      Me.current = ye, ye.addEventListener("keydown", ae.current, { capture: !0 });
    } else
      (X = Me.current) == null || X.removeEventListener("keydown", ae.current, { capture: !0 }), Me.current = null;
    M.current = P, ce(!!P), De(P);
  }, [De]), ht = bt(), et = { padding: `${G(8, 12, ht)}px ${G(12, 16, ht)}px`, fontSize: G(12, 14, ht) }, be = `w-full text-left rounded flex items-center gap-2 outline-none cursor-pointer select-none justify-between ui-item${he ? " ui-item-highlighted" : ""}${ue ? " ui-sub-closing" : ""}`, $e = `ui-menu rounded-lg shadow-xl z-[210] p-1 flex flex-col select-none max-h-[min(85vh,calc(100dvh-16px))] overflow-y-auto min-w-0 scrollbar-custom ${r || "w-48"} ${s || ""}`;
  return /* @__PURE__ */ A(yt.Sub, { open: h || W, onOpenChange: (P) => c((X) => {
    if (!P) {
      const ye = X.indexOf(n);
      return ye >= 0 ? X.slice(0, ye) : X;
    }
    return X.includes(n) ? X : [...X, n];
  }), children: [
    /* @__PURE__ */ A(
      yt.SubTrigger,
      {
        ref: N,
        "data-ei": J >= 0 ? J : void 0,
        "data-submenu-header": rt ? "true" : void 0,
        style: et,
        className: be,
        onTouchStart: () => {
        },
        onPointerMove: (P) => {
          const X = $o(P.nativeEvent);
          L && J >= 0 && X && L.setHighlighted(J, "pointer"), X && P.defaultPrevented && P.pointerType !== "touch" && !h && !g && R.current == null && (R.current = window.setTimeout(() => {
            R.current = null, f(null), c((ye) => ye.includes(n) ? ye : [...ye, n]);
          }, 100));
        },
        onPointerLeave: () => {
          R.current != null && (window.clearTimeout(R.current), R.current = null);
        },
        onPointerDown: (P) => {
          P.pointerType === "pen" ? (P.preventDefault(), c((X) => h ? X.slice(0, X.indexOf(n)) : [...X, n])) : v && P.pointerType === "touch" && ($.current = { x: P.clientX, y: P.clientY });
        },
        onPointerUp: (P) => {
          if (!v || P.pointerType !== "touch") return;
          const X = $.current;
          $.current = null, !(!X || h) && (Math.hypot(P.clientX - X.x, P.clientY - X.y) > 8 || (f(null), ee(P.clientX, P.clientY), c((ye) => ye.includes(n) ? ye : [...ye, n])));
        },
        onPointerCancel: () => {
          $.current = null;
        },
        onClick: (P) => {
          if (Dl(P.currentTarget, P)) {
            P.preventDefault();
            return;
          }
          !g || !h || (P.preventDefault(), P.stopPropagation(), fe());
        },
        children: [
          i === "left" && /* @__PURE__ */ p(uo, { className: "w-3 h-3 ui-icon rotate-180 order-first" }),
          /* @__PURE__ */ A("span", { className: "flex items-center gap-2", children: [
            t && /* @__PURE__ */ p("span", { className: "ui-icon shrink-0", children: t }),
            e
          ] }),
          i === "right" && /* @__PURE__ */ p(uo, { className: "w-3 h-3 ui-icon" })
        ]
      }
    ),
    g && h && /* The accordion body: rendered INLINE in the parent card, below the
    reordered header row. No portal, no positioning — the card simply
    grows and the panel fades/slides in. */
    /* @__PURE__ */ p("div", { "data-submenu-panel": !0, className: "ui-submenu-panel", children: o }),
    !g && /* @__PURE__ */ p(yt.Portal, { container: C ?? void 0, children: /* @__PURE__ */ p(
      yt.SubContent,
      {
        ref: Ae,
        ...x,
        onPointerMoveCapture: Ps,
        "data-submenu-content": !0,
        "data-submenu-presentation": we == null ? void 0 : we.presentation,
        className: $e,
        align: we ? "start" : void 0,
        sideOffset: we ? we.sideOffset : 8,
        alignOffset: we ? we.alignOffset : -4,
        collisionPadding: 8,
        style: we ? { width: we.width, zIndex: we.childZ } : void 0,
        onPointerLeave: Ie.pointerLeave,
        onFocusOutside: (P) => {
          const X = P.target, ye = M.current;
          if (!X || !ye) return;
          const se = X.closest('[role="menu"], [data-radix-menu-content], [data-radix-popper-content-wrapper]');
          if (!se) return;
          if (ye.contains(X) || ye.contains(se)) {
            P.preventDefault();
            return;
          }
          const te = se.getAttribute("aria-labelledby"), Te = te ? X.ownerDocument.getElementById(te) : null;
          Te && ye.contains(Te) && P.preventDefault();
        },
        children: /* @__PURE__ */ A(zi.Provider, { value: Ie, children: [
          we && /* Back is a NORMAL menu item (same row height/padding as every
          other row), pinned above the scrolling list with the standard
          divider beneath it. It names the immediate parent. */
          /* @__PURE__ */ p(
            "div",
            {
              ref: F,
              "data-submenu-back": !0,
              className: "sticky -top-1 z-10 -mx-1 -mt-1 mb-1 shrink-0 border-b border-[color:var(--ui-sep)] bg-[var(--ui-menu-bg)]",
              children: /* @__PURE__ */ p(
                Kr,
                {
                  keepOpen: !0,
                  onClick: fe,
                  icon: /* @__PURE__ */ p(yl, { className: "h-3.5 w-3.5 shrink-0" }),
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
const Lr = 8, Fv = ({ open: n, x: e, y: t, onClose: r, children: i, containerRef: o, label: s = "Context menu", theme: a, morph: l = !0 }) => {
  const c = rn(), u = a ? { theme: a, attrs: { "data-theme": a } } : c ? zl(void 0, c) : { theme: "light", attrs: { "data-theme": "light" } }, { theme: d } = u, f = bt(), h = G(12, 14, f), m = k(null), g = Di(), [v, y] = re(!1), [x, C] = re([]), [S, N] = re(null), M = Lo();
  Li((g == null ? void 0 : g.document) ?? null, n ? { x: e, y: t } : null), le(() => {
    if (n)
      return M.setHighlighted(-1, "keyboard"), Ll(r);
  }, [n, r]);
  const F = k({ left: e, top: t });
  n && (F.current = { left: e, top: t });
  const E = Q(() => ({ left: F.current.left, top: F.current.top, width: 0, height: 0 }), []), w = Ro({
    visible: !0,
    morph: l,
    anchor: E,
    cloneOnUnmount: !0
  }), D = k(() => {
  }), $ = k(() => {
  }), R = k(() => {
  });
  _s(n, M, D), mt(() => {
    if (!n || M.highlightedIndex < 0 || M.pointerDriven) return;
    const ue = m.current;
    Wn(
      ue == null ? void 0 : ue.querySelector(`[data-ei="${M.highlightedIndex}"]`),
      "nearest",
      ue
    );
  }, [n, M.highlightedIndex, M.pointerDriven]), Ws(n, $), js(n, M, D, m, x.length > 0, R);
  const W = k(null), K = Q((ue) => {
    var j;
    if (ue) {
      ue.addEventListener("keydown", D.current, { capture: !0 }), ue.addEventListener("wheel", $.current, { passive: !1 });
      const ee = ue.ownerDocument;
      W.current = ee, ee.addEventListener("keydown", R.current, { capture: !0 });
    } else
      (j = W.current) == null || j.removeEventListener("keydown", R.current, { capture: !0 }), W.current = null;
    m.current = ue, y(!!ue), w(ue);
  }, [w]), [ne, ce] = re(null);
  return mt(() => {
    var I;
    if (!n || !v || !m.current) return;
    const ue = m.current, j = ue.offsetWidth, ee = ue.offsetHeight, fe = g ?? null, L = (fe ? vr(fe) : { usable: { x: 0, y: 0, width: 0, height: 0 } }).usable, Pe = (I = o == null ? void 0 : o.current) == null ? void 0 : I.getBoundingClientRect(), pe = Pe ? Math.min(Pe.right, L.x + L.width) : L.x + L.width, J = Pe ? Math.min(Pe.bottom, L.y + L.height) : L.y + L.height, he = Pe ? Math.max(Pe.left, L.x) : L.x, Ne = Pe ? Math.max(Pe.top, L.y) : L.y;
    let De = Math.max(Ne + Lr, F.current.top), oe = Math.max(he + Lr, F.current.left);
    oe + j > pe && (oe = Math.max(he + Lr, pe - j - Lr)), De + ee > J && (De = Math.max(Ne + Lr, J - ee - Lr)), ce({ left: oe, top: De });
  }, [n, v, e, t, o]), n ? /* @__PURE__ */ A(yt.Root, { open: n, onOpenChange: (ue) => {
    ue || r();
  }, modal: !1, children: [
    /* @__PURE__ */ p(yt.Trigger, { asChild: !0, children: /* @__PURE__ */ p("span", { style: { position: "fixed", inset: 0 }, "aria-hidden": "true" }) }),
    /* @__PURE__ */ p(yt.Portal, { children: /* @__PURE__ */ p(zs.Provider, { value: d, children: /* @__PURE__ */ p(Fs.Provider, { value: u.attrs, children: /* @__PURE__ */ p(Ks.Provider, { value: { chain: x, setChain: C, morph: l, keyboardOpened: S, setKeyboardOpened: N }, children: /* @__PURE__ */ p(zi.Provider, { value: M, children: /* @__PURE__ */ p(
      yt.Content,
      {
        ref: K,
        onPointerMoveCapture: Ps,
        ...u.attrs,
        "aria-label": s,
        "aria-labelledby": void 0,
        "data-ui-fixed": !0,
        className: "fixed ui-menu rounded-lg shadow-xl p-1 z-[9999] min-w-[180px] max-h-[85vh] overflow-y-auto scrollbar-custom",
        style: {
          fontSize: h,
          left: (ne == null ? void 0 : ne.left) ?? F.current.left,
          top: (ne == null ? void 0 : ne.top) ?? F.current.top,
          touchAction: "manipulation"
        },
        onPointerLeave: M.pointerLeave,
        children: i
      }
    ) }) }) }) }) })
  ] }) : null;
}, Bv = ({ onClick: n, variant: e = "default", icon: t, disabled: r = !1, selected: i = !1, trailing: o, children: s }) => {
  const a = bt(), l = { padding: `${G(8, 12, a)}px ${G(12, 16, a)}px`, fontSize: G(12, 14, a) }, c = Hs(), u = k(c);
  u.current = c;
  const d = k(null), f = $l();
  le(() => {
    var v;
    const g = { label: Ul(s), activate: () => {
      r || n();
    } };
    return d.current = g, (v = u.current) == null ? void 0 : v.register(g);
  }, []);
  const h = c && d.current ? c.items.indexOf(d.current) : -1, m = !r && h >= 0 && h === c.highlightedIndex;
  return /* @__PURE__ */ A(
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
        !r && c && h >= 0 && $o(g.nativeEvent) && c.setHighlighted(h, "pointer");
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
}, Kv = () => /* @__PURE__ */ p(yt.Separator, { className: "ui-sep my-1" }), Hv = (n) => /* @__PURE__ */ p(Ql, { ...n, width: n.width || "min-w-[180px]!", contentClassName: "z-[10000]" }), ut = 8, Zl = "[data-modal-stack]", so = 0.94;
function ka({
  iconSize: n,
  boxSize: e,
  marginY: t,
  marginRight: r
}) {
  return /* @__PURE__ */ p(
    cr.Close,
    {
      "data-modal-close": !0,
      "aria-label": "Close",
      title: "Close",
      style: { width: e, height: e, marginTop: t, marginBottom: t, marginRight: r },
      className: "cursor-pointer inline-flex items-center justify-center shrink-0 rounded-md text-[color:var(--ui-modal-muted)] hover:text-[color:var(--ui-modal-title)] transition-colors",
      children: /* @__PURE__ */ p(Cr, { "aria-hidden": "true", style: { width: n, height: n } })
    }
  );
}
function Pr() {
  return typeof window < "u" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
function Gn(n) {
  if (!n) return { top: 0, height: 0, bottom: 0 };
  const e = n.visualViewport, t = e ? e.offsetTop : 0, r = e ? e.height : n.innerHeight;
  return { top: t, height: r, bottom: t + r };
}
function Of(n, e, t) {
  const r = ++n.current;
  e.style.transition = "none", e.style.transformOrigin = "center", e.style.transform = `scale(${so})`, e.getBoundingClientRect(), requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      n.current === r && (e.style.transition = `transform ${Qt}ms ${nr}`, e.style.transform = "none", window.setTimeout(() => {
        n.current === r && (e.style.transition = "", e.style.transform = "", e.style.transformOrigin = "", t());
      }, Qt + 60));
    });
  });
}
function Sa(n, e, t) {
  const r = ++n.current, i = e.getBoundingClientRect(), o = 1 - so, s = { left: i.left + i.width * o / 2, top: i.top + i.height * o / 2, width: i.width * so, height: i.height * so };
  e.style.transition = `transform ${Qt}ms ${nr}, opacity 170ms ease`, e.style.transformOrigin = "0 0", e.style.transform = Nl(i, s), e.style.opacity = "0", window.setTimeout(() => {
    n.current === r && (e.style.visibility = "hidden", t(), requestAnimationFrame(() => {
      n.current !== r || e.isConnected || (e.style.transition = "", e.style.transform = "", e.style.transformOrigin = "", e.style.opacity = "", e.style.visibility = "");
    }));
  }, Qt + 60);
}
function Vo(n) {
  const e = n.parentNode;
  return e ? Array.from(e.children).filter((t) => hn(t) && t !== n && t.matches(Zl) && (t.compareDocumentPosition(n) & Node.DOCUMENT_POSITION_FOLLOWING) !== 0).filter((t) => t.getAttribute("data-state") === "open") : [];
}
function Yi(n) {
  const e = n.parentNode;
  return e ? Array.from(e.children).filter((t) => hn(t) && t !== n && t.matches(Zl) && (t.compareDocumentPosition(n) & Node.DOCUMENT_POSITION_PRECEDING) !== 0).filter((t) => t.getAttribute("data-state") === "open") : [];
}
function qs({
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
  const v = rn(), y = Rs(
    { mode: h, accent: g, surface: m, context: "surface" },
    v
  ), x = y.mode, C = y.surface, S = y.accent, N = k(null), M = k(null), F = k(null), E = bt(), w = G(20, 24, E), D = G(10, 12, E), $ = G(12, 14, E), R = G(14, 16, E), W = G(20, 24, E), K = G(20, 24, E), ne = G(20, 24, E), ce = G(14, 16, E), ue = G(16, 20, E), j = G(36, 44, E), ee = -(j - Math.round($ * 1.42)) / 2, fe = -(j - Math.round(R * 1.42)) / 2, Ie = -(j - ce) / 2, L = -(j - ue) / 2, Pe = G(10, 12, E), pe = G(12, 14, E), J = G(8, 10, E), he = G(4, 6, E), Ne = { padding: `${D}px ${w}px` }, De = { fontSize: $ }, oe = { padding: `${K}px ${W}px 16px ${W}px` }, I = { fontSize: R }, ae = { padding: `0 ${W}px 16px` }, V = { padding: `${ne}px ${W}px` }, we = { fontSize: Pe, padding: `${he}px ${J}px` }, [me, Me] = re(!1), Ae = k(null), ht = Q((z) => {
    N.current = z, z && (Ae.current = z), Me(z !== null);
  }, []), et = si(), be = Di(), $e = k(be);
  $e.current = be;
  const P = k(null), X = k(!1), [ye, se] = re(null), te = k(null), Te = k(!1), Le = k(!1), Ze = k(0), Ve = k({ w: 0, h: 0 }), _ = k(!1), [ve, Ue] = re(!1), [Ke, ze] = re(!1), Zt = k(0), Ht = k(!1), [H, Ee] = re(!1), je = k(l);
  je.current = l;
  const Oe = k(!1), Ct = k(!1), Fe = () => {
    Ct.current = !0, Ue(!0);
  }, tt = () => {
    Ct.current = !1, Ue(!1);
  };
  le(() => {
    n || (se(null), _.current = !1, Te.current = !1, ze(!1));
  }, [n]), mt(() => {
    if (n && !X.current) {
      const z = $e.current ?? (typeof window < "u" ? window : null), xe = (z == null ? void 0 : z.document) ?? (typeof document < "u" ? document : null);
      xe && (Ae.current = null, P.current = Bd(xe, N.current));
    }
    X.current = n;
  }, [n]);
  const sn = Q((z) => {
    z.preventDefault();
    const xe = P.current;
    if (!xe) return;
    const ie = Ae.current;
    ie && (ie.isConnected || (P.current = null, Kd(xe, ie)));
  }, []);
  mt(() => {
    if (!n || _.current || !me || !N.current) return;
    _.current = !0;
    const z = N.current.getBoundingClientRect(), xe = $e.current ?? null, ie = (xe == null ? void 0 : xe.innerWidth) ?? 0, He = Gn(xe);
    se({
      left: Math.max(ut, Math.min((ie - z.width) / 2, ie - z.width - ut)),
      top: Math.max(He.top + ut, Math.min(He.top + (He.height - z.height) / 2, He.bottom - z.height - ut))
    });
  }, [n, me]), mt(() => {
    if (!n || !me || !l || Pr() || !N.current) return;
    const z = N.current, xe = Vo(z), ie = xe[xe.length - 1];
    Fe(), ie ? mo(Zt, z, ie.getBoundingClientRect(), tt) : Of(Zt, z, tt);
  }, [n, me]);
  const Nt = Q(() => {
    if (!d || Ht.current) return;
    const z = N.current, xe = !!z && Vo(z).length > 0;
    if (!z || !l || Pr() || xe) {
      e();
      return;
    }
    Ht.current = !0, Ee(!0), Oe.current = !0, Fe(), Sa(Zt, z, () => {
      Ht.current = !1, Ee(!1), tt(), e();
    });
  }, [l, e, d]), Vt = Q(() => {
    const z = N.current;
    if (!z || Oe.current || !je.current || Pr() || Vo(z).length > 0) return;
    const xe = z.ownerDocument, ie = z.cloneNode(!0);
    ie.removeAttribute("data-modal-stack"), ie.removeAttribute("data-state"), ie.removeAttribute("role"), ie.removeAttribute("data-aria-hidden"), ie.removeAttribute("tabindex"), ie.setAttribute("aria-hidden", "true"), ie.style.pointerEvents = "none", xe.body.appendChild(ie), Sa({ current: 0 }, ie, () => {
      ie.isConnected && ie.remove();
    });
  }, []);
  mt(() => () => Vt(), [Vt]);
  const Yt = k(n);
  mt(() => {
    const z = Yt.current;
    Yt.current = n, z && !n && Vt();
  }, [n, me, Vt]), le(() => {
    if (!n || !me || !l || !N.current) return;
    const z = N.current, xe = z.parentNode;
    if (!xe) return;
    let ie = 0, He = null, _e = !1;
    const Je = () => {
      ie = 0;
      const We = Yi(z);
      if (We.length > 0)
        z.style.opacity = "", z.style.pointerEvents = "", He = We[We.length - 1].getBoundingClientRect(), _e = !0, ie = requestAnimationFrame(Je);
      else if (_e) {
        _e = !1, He && !Pr() && (Fe(), mo(Zt, z, He, tt)), He = null;
        const qe = $e.current ?? null;
        qe == null || qe.setTimeout(() => {
          !z || !z.isConnected || getComputedStyle(z).opacity !== "1" && (z.style.opacity = "1", z.style.pointerEvents = "");
        }, 240);
      }
    }, xt = new MutationObserver(() => {
      !ie && Yi(z).length > 0 && (ie = requestAnimationFrame(Je));
    });
    return xt.observe(xe, { childList: !0 }), () => {
      xt.disconnect(), ie && cancelAnimationFrame(ie);
    };
  }, [n, me]), le(() => {
    if (!me || !l || Pr() || !N.current) return;
    const z = N.current;
    let xe = Math.round(z.getBoundingClientRect().height), ie = !1;
    const He = new ResizeObserver(() => {
      if (!z.isConnected) return;
      const _e = Math.round(z.getBoundingClientRect().height);
      if (!ie) {
        ie = !0, xe = _e;
        return;
      }
      if (Math.abs(_e - xe) < 1) return;
      if (te.current || Ht.current || Yi(z).length > 0) {
        xe = _e;
        return;
      }
      if (Ct.current) return;
      const Je = xe;
      xe = _e, Fe();
      const xt = z.getBoundingClientRect(), We = Gn($e.current ?? null), qe = !Te.current && !Le.current, jt = qe ? We.top + (We.height - Je) / 2 : xt.top, wt = qe ? We.top + (We.height - _e) / 2 : xt.top;
      z.style.transition = "none", z.style.height = `${Je}px`, qe && (z.style.top = `${jt}px`), M.current && (M.current.style.overflow = "hidden"), z.getBoundingClientRect(), requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          z.style.height === `${Je}px` && (z.style.transition = `height ${Qt}ms ${nr}${qe ? `, top ${Qt}ms ${nr}` : ""}`, z.style.height = `${_e}px`, qe && (z.style.top = `${wt}px`), window.setTimeout(() => {
            z.style.height === `${_e}px` && (z.style.transition = "", z.style.height = "", M.current && (M.current.style.overflow = ""), qe && se({ left: xt.left, top: wt }), tt());
          }, Qt + 60));
        });
      });
    });
    return He.observe(z), () => He.disconnect();
  }, [me]), le(() => {
    if (!me || !N.current || l && !Pr()) return;
    const z = N.current, xe = new ResizeObserver(() => {
      if (!z.isConnected || te.current || Ht.current || Le.current || Yi(z).length > 0) return;
      const ie = $e.current ?? null, He = Gn(ie), _e = (ie == null ? void 0 : ie.innerWidth) ?? 0, Je = z.getBoundingClientRect(), xt = Math.max(He.top + ut, Math.min(Je.top, He.bottom - Je.height - ut)), We = Math.max(ut, Math.min(Je.left, _e - Je.width - ut));
      (Math.abs(xt - Je.top) > 0.5 || Math.abs(We - Je.left) > 0.5) && se({ left: We, top: xt });
    });
    return xe.observe(z), () => xe.disconnect();
  }, [me, l]);
  const B = Q(() => {
    const z = N.current;
    if (!z) return null;
    const xe = z.getBoundingClientRect();
    return { left: xe.left, top: xe.top, width: xe.width, height: xe.height };
  }, []), Z = Q((z, xe) => {
    const ie = $e.current ?? null, He = (ie == null ? void 0 : ie.innerWidth) ?? 0, _e = Gn(ie), Je = B(), xt = Je ? Je.width : Math.min(He - ut * 2, 576), We = Je ? Je.height : Math.min(_e.height - ut * 2, 400);
    return {
      left: Math.max(ut, Math.min(z, He - xt - ut)),
      top: Math.max(_e.top + ut, Math.min(xe, _e.bottom - We - ut))
    };
  }, [B]);
  le(() => {
    if (!n) return;
    const z = $e.current ?? null, xe = (z == null ? void 0 : z.visualViewport) ?? null;
    if (!z || !xe) return;
    const ie = 120;
    Le.current = !1, Ve.current = { w: z.innerWidth, h: z.innerHeight };
    let He = 0;
    const _e = () => {
      if (Ht.current || te.current) return;
      const xt = (z == null ? void 0 : z.innerHeight) ?? 0, We = (z == null ? void 0 : z.innerWidth) ?? 0, jt = Gn(z).height < xt - ie, wt = xt < Ve.current.h - ie && We === Ve.current.w;
      jt || wt ? (Le.current = !0, Ze.current && (clearTimeout(Ze.current), Ze.current = 0)) : Ze.current || (Ze.current = (z == null ? void 0 : z.setTimeout(() => {
        Le.current = !1, Ze.current = 0, ze(!1);
      }, 600)) ?? 0), ze(Le.current), !He && (He = requestAnimationFrame(() => {
        var In;
        He = 0;
        const qn = N.current;
        if (!qn) return;
        const Wt = Gn($e.current ?? null), ct = qn.getBoundingClientRect(), Vn = ((In = $e.current) == null ? void 0 : In.innerWidth) ?? 0, vn = (z == null ? void 0 : z.innerHeight) ?? 0, ar = Wt.height < vn - ie || vn < Ve.current.h - ie && (z == null ? void 0 : z.innerWidth) === Ve.current.w;
        Ve.current = { w: (z == null ? void 0 : z.innerWidth) ?? 0, h: vn };
        const Ut = ct.top >= Wt.top + ut && ct.bottom <= Wt.bottom - ut, at = () => {
          se({
            left: Math.max(ut, Math.min((Vn - ct.width) / 2, Vn - ct.width - ut)),
            top: Math.max(Wt.top + ut, Math.min(Wt.top + (Wt.height - ct.height) / 2, Wt.bottom - ct.height - ut))
          });
        };
        if (ar && !rt) {
          if (Te.current) {
            Ut || se(Z(ct.left, ct.top));
            return;
          }
          if (Ut) return;
          at();
          return;
        }
        if (!Le.current) {
          if (Te.current) {
            Ut || se(Z(ct.left, ct.top));
            return;
          }
          Ut || at();
        }
      }));
    };
    xe.addEventListener("resize", _e), xe.addEventListener("scroll", _e);
    const Je = () => {
      Ht.current || te.current || He || (He = requestAnimationFrame(() => {
        He = 0;
        const xt = N.current;
        if (!xt) return;
        const We = $e.current ?? null, qe = Gn(We), jt = (We == null ? void 0 : We.innerWidth) ?? 0, wt = xt.getBoundingClientRect();
        if (Te.current) {
          se(Z(wt.left, wt.top));
          return;
        }
        se({
          left: Math.max(ut, Math.min((jt - wt.width) / 2, jt - wt.width - ut)),
          top: Math.max(qe.top + ut, Math.min(qe.top + (qe.height - wt.height) / 2, qe.bottom - wt.height - ut))
        });
      }));
    };
    return z.addEventListener("orientationchange", Je), () => {
      xe.removeEventListener("resize", _e), xe.removeEventListener("scroll", _e), z.removeEventListener("orientationchange", Je), He && cancelAnimationFrame(He), Ze.current && clearTimeout(Ze.current);
    };
  }, [n, Z]);
  const Se = Q((z) => {
    if (z.target.closest("button")) return;
    Te.current = !0;
    const xe = B();
    xe && (se(Z(xe.left, xe.top)), te.current = { startX: z.clientX, startY: z.clientY, posX: xe.left, posY: xe.top }, z.target.setPointerCapture(z.pointerId));
  }, [B, Z]), it = Q((z) => {
    const xe = te.current;
    xe && (z.preventDefault(), se(Z(xe.posX + z.clientX - xe.startX, xe.posY + z.clientY - xe.startY)));
  }, [Z]), Ge = Q(() => {
    te.current = null;
  }, []), nt = te.current !== null, pt = Q(() => {
    Te.current = !1;
    const z = $e.current ?? null, xe = Gn(z), ie = (z == null ? void 0 : z.innerWidth) ?? 0, He = N.current, _e = He ? He.getBoundingClientRect() : { width: 0, height: 0 };
    se({
      left: Math.max(ut, Math.min((ie - _e.width) / 2, ie - _e.width - ut)),
      top: Math.max(xe.top + ut, Math.min(xe.top + (xe.height - _e.height) / 2, xe.bottom - _e.height - ut))
    });
  }, []), gt = k(0), st = Q(() => {
    const z = Date.now();
    z - gt.current < 300 ? (gt.current = 0, pt()) : gt.current = z;
  }, [pt]), $t = ye !== null, Ot = $t ? "" : "left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2", en = `${i ? `${i} w-full` : "max-w-xl w-full"}`, [yn, Mr] = re(null);
  le(() => {
    if (!n || u !== "visible-if-needed") {
      Mr(null);
      return;
    }
    const z = $e.current ?? null;
    if (z)
      return Al(z, (xe) => {
        Mr((ie) => {
          const He = Math.max(0, Math.floor(xe.usable.height - ut * 2));
          return ie === He ? ie : He;
        });
      });
  }, [n, u]);
  const or = u === "visible-if-needed", Er = or ? yn ?? (() => {
    const z = $e.current ?? null;
    return z ? Math.max(0, Math.floor(vr(z).usable.height - ut * 2)) : 0;
  })() : null, zn = {
    ...$t ? { left: ye.left, top: ye.top } : {},
    width: `min(100%, calc(100dvw - ${ut * 2}px))`,
    /* Keyboard up: legacy modals drop the max-height clamp and keep natural
       size; fit opt-ins cap to the visible usable frame. */
    ...or ? { maxHeight: `${Er}px`, overflowY: "auto" } : Ke ? {} : { maxHeight: `calc(100dvh - ${ut * 2}px)` }
  }, sr = Q((z) => {
    if (z.key !== "Enter" || z.shiftKey || z.metaKey || z.ctrlKey || z.altKey) return;
    const xe = z.target, ie = F.current;
    if (!(!!xe.closest("[data-modal-close]") || !!ie && ie.contains(xe) && !!xe.closest('button, a, [role="button"]')) && xe.closest('input, textarea, select, button, a, [contenteditable], [role="button"], [role="menuitem"], [role="option"], [role="radio"], [role="checkbox"]') || document.querySelector('[data-radix-menu-content][data-state="open"], [data-radix-popper-content-wrapper][data-state="open"]') || !ie) return;
    const _e = Array.from(ie.querySelectorAll("button[data-modal-confirm]")), Je = _e.length > 0 ? _e : Array.from(ie.querySelectorAll("button")), xt = Je[Je.length - 1];
    !xt || xt.disabled || (z.preventDefault(), xt.click());
  }, []);
  return /* @__PURE__ */ p(Is, { theme: y, children: /* @__PURE__ */ p(cr.Root, { open: n, onOpenChange: (z) => {
    z || Nt();
  }, children: /* @__PURE__ */ A(cr.Portal, { container: et ?? void 0, children: [
    /* @__PURE__ */ p(
      cr.Overlay,
      {
        className: `ui-modal-overlay fixed inset-0 z-[9999]${H ? " ui-modal-overlay-closing" : ""}`,
        style: { touchAction: "manipulation" },
        onTouchEnd: (z) => {
          document.querySelector('[data-radix-menu-content][data-state="open"], [data-radix-popper-content-wrapper][data-state="open"]') || (z.preventDefault(), f && Nt());
        }
      }
    ),
    /* @__PURE__ */ A(
      cr.Content,
      {
        ref: ht,
        "aria-modal": "true",
        onCloseAutoFocus: sn,
        onKeyDown: sr,
        onInteractOutside: (z) => {
          f || z.preventDefault();
        },
        "data-modal-stack": !0,
        "data-fit": or ? "visible-if-needed" : void 0,
        "data-mode": x,
        "data-accent": S,
        "data-surface": C,
        className: `ui-modal fixed z-[10000] bg-[var(--ui-modal-bg)] border border-[color:var(--ui-modal-border)] rounded-lg shadow-xl overflow-hidden flex flex-col focus:outline-none ${Ot} ${en}`,
        style: { touchAction: "manipulation", colorScheme: x, ...Object.keys(zn).length > 0 ? zn : {} },
        children: [
          c ? /* @__PURE__ */ A(
            "div",
            {
              style: oe,
              className: `flex items-center justify-between ${nt ? "cursor-grabbing" : "cursor-grab"}`,
              "data-testid": "modal-header",
              onPointerDown: (z) => {
                ve || Se(z);
              },
              onPointerMove: it,
              onPointerUp: Ge,
              onClick: st,
              children: [
                /* @__PURE__ */ p(cr.Title, { style: I, className: "font-bold text-[color:var(--ui-modal-title)] truncate", children: t }),
                d && /* @__PURE__ */ p(
                  ka,
                  {
                    iconSize: ue,
                    boxSize: j,
                    marginY: fe,
                    marginRight: L
                  }
                )
              ]
            }
          ) : /* @__PURE__ */ A(
            "div",
            {
              style: Ne,
              className: `ui-modal-header flex items-center justify-between border-b border-[color:var(--ui-modal-header-border)] shrink-0 bg-[var(--ui-modal-header-bg)] ${nt ? "cursor-grabbing" : "cursor-grab"}`,
              "data-testid": "modal-header",
              onPointerDown: (z) => {
                ve || Se(z);
              },
              onPointerMove: it,
              onPointerUp: Ge,
              onClick: st,
              children: [
                /* @__PURE__ */ A("div", { className: "flex items-center gap-2 min-w-0", children: [
                  r && /* @__PURE__ */ p("span", { className: "text-[color:var(--ui-modal-icon)] shrink-0", children: r }),
                  /* @__PURE__ */ p(cr.Title, { style: De, className: "font-bold text-[color:var(--ui-modal-title)] truncate", children: t })
                ] }),
                /* @__PURE__ */ A("div", { className: "flex items-center gap-2", children: [
                  a && /* @__PURE__ */ A("button", { onClick: a, style: we, className: "cursor-pointer flex items-center gap-1 text-[color:var(--ui-modal-muted)] hover:text-[color:var(--ui-modal-muted-hover)] transition-colors bg-[var(--ui-modal-control-bg)] hover:bg-[var(--ui-modal-control-hover-bg)] rounded shrink-0", children: [
                    /* @__PURE__ */ p(Qr, { style: { width: pe, height: pe } }),
                    "Reset"
                  ] }),
                  d && /* @__PURE__ */ p(
                    ka,
                    {
                      iconSize: ce,
                      boxSize: j,
                      marginY: ee,
                      marginRight: Ie
                    }
                  )
                ] })
              ]
            }
          ),
          /* @__PURE__ */ p("div", { ref: M, "data-testid": "modal-body", style: c ? ae : void 0, className: "overflow-y-auto flex-1 min-h-0 bg-[var(--ui-modal-body-bg)] text-[color:var(--ui-modal-body-text)]", children: s }),
          o && /* @__PURE__ */ p("div", { ref: F, style: c ? V : void 0, className: c ? "" : "shrink-0", children: c ? /* @__PURE__ */ p("div", { className: "flex items-center justify-end gap-2", children: o }) : o })
        ]
      }
    )
  ] }) }) });
}
function ec({ children: n }) {
  const e = bt(), t = G(20, 24, e), r = G(8, 12, e);
  return /* @__PURE__ */ p("div", { className: "flex items-center justify-end gap-3 border-t border-[color:var(--ui-modal-border)] bg-[var(--ui-modal-footer-bg)]", style: { padding: `${r}px ${t}px` }, children: n });
}
const Ff = "inline-flex items-center gap-2 rounded-lg text-xs transition cursor-pointer select-none whitespace-nowrap active:shadow-[inset_0_0_0_2px_var(--ui-panel-bg)]", Bf = {
  zinc: "bg-[var(--ui-btn-solid-bg)] text-[color:var(--ui-btn-solid-text)] font-semibold border border-[color:var(--ui-btn-solid-border)] hover:bg-[var(--ui-btn-solid-hover-bg)] hover:border-[color:var(--ui-btn-solid-hover-border)] disabled:opacity-40 disabled:cursor-not-allowed",
  accent: "bg-[var(--ui-accent-solid)] text-[color:var(--ui-accent-action-text)] font-semibold border border-transparent hover:bg-[var(--ui-accent-solid-hover)] disabled:opacity-40 disabled:cursor-not-allowed",
  danger: "bg-[var(--ui-danger-solid)] text-white font-semibold border border-[color:var(--ui-danger-solid)] hover:bg-[var(--ui-danger-solid-hover)] disabled:opacity-40 disabled:cursor-not-allowed"
}, Kf = {
  /* Transparent border on every variant — auto-height buttons add the border
     to their height, so the bordered hero would otherwise be 2px taller. */
  ghost: "border border-transparent text-[color:var(--ui-text-muted)] font-medium hover:bg-[var(--ui-footer-ghost-hover-bg)] hover:text-[color:var(--ui-text-strong)] disabled:opacity-50",
  danger: "border border-transparent text-[color:var(--ui-danger-text)] font-medium hover:bg-[var(--ui-danger-hover-bg)] hover:text-[color:var(--ui-danger-hover-text)] disabled:opacity-50",
  "danger-solid": "border border-transparent bg-[var(--ui-danger-solid)] text-white font-semibold hover:bg-[var(--ui-danger-solid-hover)] disabled:opacity-40 disabled:cursor-not-allowed"
};
function Hr({
  variant: n = "hero",
  tone: e = "zinc",
  className: t = "",
  type: r = "button",
  ...i
}) {
  const o = er({ px: 24, py: 8, fs: 12 }, { px: 28, py: 10, fs: 14 });
  return /* @__PURE__ */ p(
    "button",
    {
      type: r,
      style: o,
      className: `${Ff} ${n === "hero" ? Bf[e] : Kf[n]} ${t}`,
      ...i
    }
  );
}
function rr(n = "md") {
  const e = rt && kl() > 0;
  return n === "sm" ? `${e ? "px-3 py-2 text-sm" : "px-2 py-1.5 text-xs"} ui-input ui-touch-editable` : `${e ? "px-4 py-3 text-sm" : "px-3 py-1.5 text-xs"} ui-input ui-touch-editable`;
}
const Hf = "max(16px, 1rem)";
function tc(n = "md") {
  const e = n === "sm" ? er({ px: 8, py: 6, fs: 12 }, { px: 12, py: 8, fs: 14 }) : er({ px: 10, py: 5, fs: 12 }, { px: 14, py: 9, fs: 14 });
  return rt ? { ...e, fontSize: Hf } : e;
}
const nc = Ln(null);
function _v() {
  const n = $n(nc);
  if (!n) throw new Error("useDialog must be used within DialogProvider");
  return n;
}
function jv({ children: n, theme: e, accent: t, surface: r }) {
  const [i, o] = re(null), [s, a] = re(!1), l = k(null), c = bt(), u = G(16, 20, c), d = G(12, 14, c), f = tc(), h = k(i);
  h.current = i;
  const m = Q(() => {
    const N = h.current;
    N && (N.kind === "confirm" ? N.resolve(!1) : N.kind === "prompt" ? N.resolve(null) : N.resolve());
  }, []), g = Q((N) => {
    if (N.suppressKey) {
      const M = localStorage.getItem(N.suppressKey);
      if (M && Date.now() < parseInt(M, 10))
        return Promise.resolve(!0);
    }
    return new Promise((M) => {
      m(), a(!1), o({ kind: "confirm", options: N, resolve: M });
    });
  }, [m]), v = Q((N) => new Promise((M) => {
    m(), o({ kind: "prompt", options: N, resolve: M });
  }), [m]), y = Q((N) => new Promise((M) => {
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
  const x = Q(() => {
    var N, M;
    if (i) {
      if (i.kind === "confirm") {
        const F = i.options;
        F.suppressKey && s && localStorage.setItem(F.suppressKey, String(Date.now() + 864e5)), i.resolve(!0);
      } else i.kind === "prompt" ? i.resolve(((M = (N = l.current) == null ? void 0 : N.value) == null ? void 0 : M.trim()) || null) : i.resolve();
      o(null);
    }
  }, [i, s]), C = i !== null;
  le(() => {
    if (!C) return;
    const N = (M) => {
      M.key !== "Enter" || M.shiftKey || M.metaKey || M.ctrlKey || M.altKey || (M.preventDefault(), M.stopImmediatePropagation(), !tn(M) && x());
    };
    return document.addEventListener("keydown", N, !0), () => document.removeEventListener("keydown", N, !0);
  }, [C, x]);
  const S = Q(() => {
    i && (i.kind === "confirm" ? i.resolve(!1) : i.kind === "prompt" ? i.resolve(null) : i.resolve(), o(null));
  }, [i]);
  return /* @__PURE__ */ A(nc.Provider, { value: { confirm: g, prompt: v, alert: y }, children: [
    n,
    C && /* @__PURE__ */ p(
      qs,
      {
        open: !0,
        onClose: S,
        closable: (i == null ? void 0 : i.kind) !== "alert",
        dismissOnBackdrop: (i == null ? void 0 : i.kind) !== "alert",
        title: (i == null ? void 0 : i.options.title) ?? "",
        width: "max-w-sm",
        flat: !0,
        footer: i && /* @__PURE__ */ A(Et, { children: [
          i.kind !== "alert" && /* @__PURE__ */ p(Hr, { variant: "ghost", onClick: S, children: "Cancel" }),
          i.kind === "alert" ? /* @__PURE__ */ p(Hr, { onClick: x, children: "OK" }) : i.kind === "confirm" ? /* @__PURE__ */ p(
            Hr,
            {
              "data-modal-confirm": !0,
              variant: i.options.danger ? "danger-solid" : "hero",
              onClick: x,
              children: "Confirm"
            }
          ) : /* @__PURE__ */ p(Hr, { "data-modal-confirm": !0, onClick: x, children: "Save" })
        ] }),
        children: /* @__PURE__ */ A("div", { className: "flex flex-col", style: { gap: u }, children: [
          (i == null ? void 0 : i.options.message) && /* @__PURE__ */ p("p", { style: { fontSize: d }, className: "text-[color:var(--ui-text-muted)] leading-relaxed", children: i.options.message }),
          (i == null ? void 0 : i.kind) === "confirm" && i.options.suppressKey && /* @__PURE__ */ p(
            _l,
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
const _f = 500, jf = 250, Wf = 5, kn = 88, Ca = 4;
function qf(n, e) {
  const t = n.querySelectorAll("circle")[1], r = 2 * Math.PI * 40;
  t.style.strokeDasharray = String(r), t.style.strokeDashoffset = String(r);
  const i = performance.now(), o = (s) => {
    const a = s - i, l = Math.min(a / e, 1);
    t.style.strokeDashoffset = String(r * (1 - l)), l < 1 && requestAnimationFrame(o);
  };
  requestAnimationFrame(o);
}
function Vf({ x: n, y: e, ms: t }) {
  const r = k(null), i = si();
  return le(() => {
    r.current && qf(r.current, t);
  }, [t]), Eo(
    /* @__PURE__ */ p(
      "div",
      {
        style: {
          position: "fixed",
          left: n - kn / 2,
          top: e - kn / 2,
          width: kn,
          height: kn,
          zIndex: 99999,
          pointerEvents: "none"
        },
        children: /* @__PURE__ */ A("svg", { ref: r, width: kn, height: kn, viewBox: `0 0 ${kn} ${kn}`, children: [
          /* @__PURE__ */ p(
            "circle",
            {
              cx: kn / 2,
              cy: kn / 2,
              r: 40,
              fill: "none",
              stroke: "rgba(0,0,0,0.45)",
              strokeWidth: Ca + 2,
              strokeLinecap: "round"
            }
          ),
          /* @__PURE__ */ p(
            "circle",
            {
              cx: kn / 2,
              cy: kn / 2,
              r: 40,
              fill: "none",
              stroke: "rgba(255,255,255,0.85)",
              strokeWidth: Ca,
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
function Wv() {
  return { "data-no-longpress": "true" };
}
function Yf(n) {
  const e = n.tagName;
  return !!(e === "INPUT" || e === "TEXTAREA" || e === "SELECT" || e === "BUTTON" || n.isContentEditable || n.closest("[data-no-longpress]") || n.closest("button, input, select, textarea"));
}
function qv({
  children: n,
  showRing: e = !0,
  longPressMs: t = _f,
  targetSelector: r = "[data-context-menu]",
  shouldStartLongPress: i,
  onLongPress: o
}) {
  const [s, a] = re(null), l = To(), c = k(null), u = k(null), d = k({ x: 0, y: 0, target: null }), f = k(!1), h = Math.min(jf, t * 0.5), m = k(i);
  m.current = i;
  const g = k(o);
  return g.current = o, le(() => {
    if (!rt || !l) return;
    const v = (S) => {
      if (!as(S.pointerType) || S.button !== 0) return;
      const N = S.target;
      if (!N.closest(r) || (m.current ? !m.current(N) : Yf(N))) return;
      const M = S.clientX, F = S.clientY;
      d.current = { x: M, y: F, target: S.target }, f.current = !0, e && (u.current = setTimeout(() => a({ x: M, y: F }), h)), c.current = setTimeout(() => {
        if (!f.current) return;
        u.current && (clearTimeout(u.current), u.current = null), a(null);
        const E = d.current.target;
        if (!E) return;
        const w = g.current;
        if (w) {
          w(E, M, F);
          return;
        }
        const D = new MouseEvent("contextmenu", {
          bubbles: !0,
          cancelable: !0,
          clientX: M,
          clientY: F,
          button: 2,
          view: window
        });
        E.dispatchEvent(D);
      }, t);
    }, y = (S) => {
      if (!f.current || c.current === null) return;
      const N = S.clientX - d.current.x, M = S.clientY - d.current.y;
      Math.sqrt(N * N + M * M) > Wf && (clearTimeout(c.current), c.current = null, u.current && (clearTimeout(u.current), u.current = null), f.current = !1, a(null));
    }, x = () => {
      c.current !== null && (clearTimeout(c.current), c.current = null), u.current !== null && (clearTimeout(u.current), u.current = null), f.current = !1, a(null);
    }, C = (S) => {
      as(S.pointerType) && (c.current !== null && (clearTimeout(c.current), c.current = null), u.current !== null && (clearTimeout(u.current), u.current = null), f.current = !1, a(null));
    };
    return l == null || l.addEventListener("pointerdown", v), l.addEventListener("pointermove", y), l.addEventListener("pointerup", x), l.addEventListener("pointercancel", x), l.addEventListener("pointerleave", C), () => {
      l.removeEventListener("pointerdown", v), l.removeEventListener("pointermove", y), l.removeEventListener("pointerup", x), l == null || l.removeEventListener("pointercancel", x), l == null || l.removeEventListener("pointerleave", C), c.current !== null && clearTimeout(c.current), u.current !== null && clearTimeout(u.current);
    };
  }, [e, t, h, r]), /* @__PURE__ */ A(Et, { children: [
    n,
    e && s && /* @__PURE__ */ p(Vf, { x: s.x, y: s.y, ms: t - h })
  ] });
}
function Vv() {
  const n = Wd();
  return jd ? n === null || as(n) : !1;
}
const Uf = {
  border: "1px solid #d4d4d8",
  background: "rgba(255,255,255,0.94)",
  color: "#52525b",
  boxShadow: "0 2px 8px rgba(0,0,0,0.14)"
}, Gf = {
  border: "2px solid #2563eb",
  background: "#2563eb",
  color: "#fff",
  boxShadow: "0 4px 16px rgba(37,99,235,0.4)"
}, Jf = {
  border: "1px solid #f59e0b",
  background: "rgba(255, 251, 235, 0.94)",
  color: "#b45309",
  boxShadow: "0 2px 8px rgba(0,0,0,0.14)"
};
function Yv({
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
        ...e ? Jf : n ? Gf : Uf,
        ...t
      },
      ...s,
      children: o
    }
  );
}
const Sn = 1900, Cn = 2100;
function br(n, e) {
  return new Date(n, e + 1, 0).getDate();
}
function Dn(n, e, t) {
  return `${n}-${String(e + 1).padStart(2, "0")}-${String(t).padStart(2, "0")}`;
}
function mr(n) {
  const e = /^(\d{4})-(\d{2})-(\d{2})$/.exec(n);
  if (!e) return null;
  const t = Number(e[1]), r = Number(e[2]) - 1, i = Number(e[3]);
  return r < 0 || r > 11 || i < 1 || i > br(t, r) ? null : { year: t, month: r, day: i };
}
function rc(n, e, t) {
  const r = n * 12 + e + t;
  let i = Math.floor(r / 12), o = (r % 12 + 12) % 12;
  return i < Sn && (i = Sn, o = 0), i > Cn && (i = Cn, o = 11), { year: i, month: o };
}
function ur(n, e) {
  const t = new Date(n.year, n.month, n.day + e), r = { year: t.getFullYear(), month: t.getMonth(), day: t.getDate() };
  return r.year < Sn || r.year > Cn ? null : r;
}
function us(n, e) {
  const t = rc(n.year, n.month, e);
  if (t.year < Sn || t.year > Cn) return null;
  const r = Math.min(n.day, br(t.year, t.month));
  return { year: t.year, month: t.month, day: r };
}
function Xf(n) {
  return n === "ArrowLeft" || n === "ArrowRight" || n === "ArrowUp" || n === "ArrowDown" || n === "Home" || n === "End" || n === "PageUp" || n === "PageDown";
}
function Qf(n, e, t = {}) {
  const r = mr(n);
  if (!r) return n;
  let i = r;
  switch (e) {
    case "ArrowLeft":
      i = ur(r, -1);
      break;
    case "ArrowRight":
      i = ur(r, 1);
      break;
    case "ArrowUp":
      i = ur(r, -7);
      break;
    case "ArrowDown":
      i = ur(r, 7);
      break;
    case "Home":
      i = ur(r, -new Date(r.year, r.month, r.day).getDay());
      break;
    case "End":
      i = ur(r, 6 - new Date(r.year, r.month, r.day).getDay());
      break;
    case "PageUp":
      i = us(r, t.shiftKey ? -12 : -1);
      break;
    case "PageDown":
      i = us(r, t.shiftKey ? 12 : 1);
      break;
  }
  return i ? Dn(i.year, i.month, i.day) : n;
}
const Zf = {
  weekday: "long",
  year: "numeric",
  month: "long",
  day: "numeric"
};
function ic(n, e, t, r) {
  return new Date(n, e, t).toLocaleDateString(r, Zf);
}
function eh(n, e) {
  const t = mr(n);
  return t ? ic(t.year, t.month, t.day, e) : n;
}
function pi(n, e, t) {
  return new Date(n, e, 1).toLocaleDateString(t, { month: "long", year: "numeric" });
}
function th(n) {
  try {
    return new Intl.RelativeTimeFormat(n, { numeric: "auto" }).format(0, "day");
  } catch {
    return "today";
  }
}
function nh(n, e, t, r = {}) {
  const i = ic(n, e, t, r.locale);
  return r.today ? `${i}, ${th(r.locale)}` : i;
}
const rh = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"], ih = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
function Uv({ selected: n, onChange: e, theme: t, showChips: r = !0, className: i = "", initialView: o }) {
  const s = rn(), a = t ?? (s == null ? void 0 : s.mode) ?? "light", l = /* @__PURE__ */ new Date(), c = (() => {
    if (!o) return l;
    const _ = /* @__PURE__ */ new Date(o + "T00:00:00");
    return isNaN(_.getTime()) ? l : _;
  })(), u = Dn(l.getFullYear(), l.getMonth(), l.getDate()), [d, f] = re(c.getFullYear()), [h, m] = re(c.getMonth()), [g, v] = re("days"), [y, x] = re(null), [C, S] = re(() => Dn(c.getFullYear(), c.getMonth(), c.getDate())), N = k(/* @__PURE__ */ new Map()), M = k(/* @__PURE__ */ new Map()), F = k(/* @__PURE__ */ new Map()), E = k(null), w = k(null), D = k(null), $ = Ye(() => new Set(n), [n]), R = (_) => {
    $.has(_) ? e(n.filter((ve) => ve !== _)) : e([...n, _]);
  }, W = (_) => {
    const ve = n.indexOf(_);
    D.current = { index: Math.max(ve, 0), removedKey: _ }, R(_);
  }, K = Ye(() => {
    const _ = br(d, h), ve = new Date(d, h, 1).getDay(), Ue = [];
    for (let Ke = 0; Ke < ve; Ke++) Ue.push({ key: `pad-${Ke}`, day: 0, empty: !0 });
    for (let Ke = 1; Ke <= _; Ke++) Ue.push({ key: Dn(d, h, Ke), day: Ke, empty: !1 });
    return Ue;
  }, [d, h]), ne = `${d}-${String(h + 1).padStart(2, "0")}-`, ce = (_) => _.startsWith(ne), ue = n.find(ce), j = ce(C) ? C : ce(u) ? u : ue ?? Dn(d, h, 1), ee = (_) => {
    const ve = N.current.get(_);
    return ve ? (ve.focus(), !0) : !1;
  };
  le(() => {
    if (g !== "days") return;
    const _ = E.current;
    if (!_) return;
    const ve = N.current.get(_);
    ve && (E.current = null, ve.focus());
  }, [g, d, h, K]), le(() => {
    if (g !== "months") return;
    const _ = w.current;
    if (_ == null) return;
    const ve = M.current.get(_);
    ve && (w.current = null, ve.focus());
  }, [g, d, h]), le(() => {
    const _ = D.current;
    if (!_ || n.includes(_.removedKey)) return;
    D.current = null;
    const ve = n[Math.min(_.index, n.length - 1)], Ue = ve != null ? F.current.get(ve) : void 0;
    if (Ue) {
      Ue.focus();
      return;
    }
    if (g === "days") {
      const Ke = ce(_.removedKey) ? _.removedKey : j;
      Ke !== C && S(Ke);
      const ze = N.current.get(Ke);
      ze && ze.focus();
    } else {
      const Ke = M.current.get(h);
      Ke && Ke.focus();
    }
  }, [n, g, d, h, C, j]);
  const fe = (_) => f((ve) => Math.max(Sn, Math.min(Cn, ve + _))), Ie = (_) => {
    const ve = rc(d, h, _);
    if (ve.year === d && ve.month === h) return;
    const Ue = mr(j), Ke = Math.min((Ue == null ? void 0 : Ue.day) ?? 1, br(ve.year, ve.month));
    f(ve.year), m(ve.month), S(Dn(ve.year, ve.month, Ke));
  }, L = () => {
    if (y === null) return;
    const _ = parseInt(y, 10);
    !isNaN(_) && _ >= Sn && _ <= Cn && f(_), x(null);
  }, Pe = () => {
    w.current = h, v("months");
  }, pe = (_) => {
    m(_), v("days");
    const ve = `${d}-${String(_ + 1).padStart(2, "0")}-`;
    let Ke = n.find((ze) => ze.startsWith(ve)) ?? (d === l.getFullYear() && _ === l.getMonth() ? u : Dn(d, _, 1));
    mr(Ke) || (Ke = Dn(d, _, 1)), S(Ke), E.current = Ke;
  }, J = () => {
    f(l.getFullYear()), m(l.getMonth()), v("days"), S(u), E.current = u;
  }, he = (_) => {
    const ve = mr(_);
    ve && (S(_), ve.year !== d || ve.month !== h ? (E.current = _, f(ve.year), m(ve.month)) : ee(_));
  }, Ne = (_, ve) => {
    if (_.altKey || _.ctrlKey || _.metaKey || !Xf(_.key)) return;
    _.preventDefault();
    const Ue = Qf(ve, _.key, { shiftKey: _.shiftKey });
    Ue !== ve && he(Ue);
  }, De = (_) => n.some((ve) => ve.startsWith(`${d}-${String(_ + 1).padStart(2, "0")}`)), oe = bt(), I = G(4, 8, oe), ae = G(16, 20, oe), V = G(10, 11, oe), we = G(6, 8, oe), me = G(12, 14, oe), Me = G(6, 10, oe), Ae = G(12, 14, oe), ht = G(8, 12, oe), et = G(10, 12, oe), be = G(6, 10, oe), $e = G(2, 6, oe), P = G(64, 80, oe), X = { padding: I }, ye = { width: ae, height: ae }, se = { fontSize: V, paddingTop: we, paddingBottom: we }, te = { fontSize: me, paddingTop: Me, paddingBottom: Me }, Te = { fontSize: Ae, paddingTop: ht, paddingBottom: ht }, Le = { fontSize: et, padding: `${$e}px ${be}px` }, Ze = "bg-[var(--ui-date-selected-bg)] text-[color:var(--ui-date-selected-text)] hover:bg-[var(--ui-date-selected-hover-bg)]", Ve = "text-[color:var(--ui-text)] hover:bg-[var(--ui-card-hover)]";
  return /* @__PURE__ */ A("div", { "data-mode": a, "data-accent": s == null ? void 0 : s.accent, "data-surface": s == null ? void 0 : s.surface, className: `border rounded-lg overflow-hidden w-full border-[color:var(--ui-border-strong)] bg-[var(--ui-date-body-bg)] text-[color:var(--ui-text)] ${i}`, children: [
    /* @__PURE__ */ A("div", { className: "flex items-center justify-between px-3 py-2 border-b bg-[var(--ui-date-header-bg)] text-[color:var(--ui-date-header-text)] border-[color:var(--ui-border)]", children: [
      /* @__PURE__ */ p(
        "button",
        {
          type: "button",
          onClick: () => g === "months" ? fe(-1) : Ie(-1),
          style: X,
          className: "rounded transition-colors text-[color:var(--ui-date-header-muted)] hover:bg-[var(--ui-date-header-hover)] hover:text-[color:var(--ui-date-header-text)]",
          "aria-label": g === "months" ? "Previous year" : "Previous month",
          children: /* @__PURE__ */ p(yl, { style: ye })
        }
      ),
      g === "days" ? /* @__PURE__ */ p(
        "button",
        {
          type: "button",
          onClick: Pe,
          "aria-label": `${pi(d, h)} — select year and month`,
          className: "text-sm font-semibold rounded px-2 py-0.5 transition-colors text-[color:var(--ui-date-header-text)] hover:bg-[var(--ui-date-header-hover)]",
          children: pi(d, h)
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
          onBlur: L,
          onKeyDown: (_) => {
            _.key === "Enter" && (_.preventDefault(), L()), _.key === "Escape" && x(null);
          },
          style: { width: P },
          className: "text-sm text-center font-semibold rounded outline-none py-0.5 bg-[var(--ui-date-header-hover)] text-[color:var(--ui-date-header-text)] ui-touch-editable"
        }
      ),
      /* @__PURE__ */ p(
        "button",
        {
          type: "button",
          onClick: () => g === "months" ? fe(1) : Ie(1),
          style: X,
          className: "rounded transition-colors text-[color:var(--ui-date-header-muted)] hover:bg-[var(--ui-date-header-hover)] hover:text-[color:var(--ui-date-header-text)]",
          "aria-label": g === "months" ? "Next year" : "Next month",
          children: /* @__PURE__ */ p(uo, { style: ye })
        }
      )
    ] }),
    /* @__PURE__ */ p("div", { role: "status", "aria-live": "polite", "aria-atomic": "true", className: "ui-visually-hidden", children: pi(d, h) }),
    g === "months" ? /* @__PURE__ */ A("div", { children: [
      /* @__PURE__ */ p("div", { role: "group", "aria-label": "Months", className: "grid grid-cols-3 text-center", children: ih.map((_, ve) => /* @__PURE__ */ A(
        "button",
        {
          ref: (Ue) => {
            Ue ? M.current.set(ve, Ue) : M.current.delete(ve);
          },
          type: "button",
          onClick: () => pe(ve),
          "aria-label": pi(d, ve),
          "aria-current": ve === h ? "true" : void 0,
          style: Te,
          className: `relative font-medium transition-colors border-b border-[color:var(--ui-border)] ${ve === h ? Ze : Ve}`,
          children: [
            _,
            De(ve) && /* @__PURE__ */ p("span", { className: `absolute bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full ${ve === h ? "bg-[var(--ui-date-selected-text)]" : "bg-[var(--ui-accent-solid)]"}` })
          ]
        },
        _
      )) }),
      /* @__PURE__ */ p("div", { className: "text-center border-t border-[color:var(--ui-border)]", children: /* @__PURE__ */ p(
        "button",
        {
          type: "button",
          onClick: J,
          style: { paddingTop: Me, paddingBottom: Me, fontSize: me },
          className: "px-3 font-semibold rounded transition-colors text-[color:var(--ui-text-muted)] hover:text-[color:var(--ui-text-strong)] hover:bg-[var(--ui-card-hover)]",
          children: "Today"
        }
      ) })
    ] }) : /* @__PURE__ */ A(
      "div",
      {
        role: "group",
        "aria-label": pi(d, h),
        className: "grid grid-cols-7 text-center",
        children: [
          rh.map((_) => /* @__PURE__ */ p("div", { "aria-hidden": "true", style: se, className: "font-semibold uppercase tracking-wider border-b text-[color:var(--ui-text-faint)] border-[color:var(--ui-border)]", children: _ }, _)),
          K.map((_) => _.empty ? /* @__PURE__ */ p("div", {}, _.key) : /* @__PURE__ */ p(
            "button",
            {
              ref: (ve) => {
                ve ? N.current.set(_.key, ve) : N.current.delete(_.key);
              },
              type: "button",
              onClick: () => R(_.key),
              onFocus: () => S(_.key),
              onKeyDown: (ve) => Ne(ve, _.key),
              tabIndex: _.key === j ? 0 : -1,
              "aria-pressed": $.has(_.key),
              "aria-current": _.key === u ? "date" : void 0,
              "aria-label": nh(d, h, _.day, { today: _.key === u }),
              style: te,
              className: `font-medium transition-colors border-b border-[color:var(--ui-border)] ${$.has(_.key) ? Ze : Ve}`,
              children: _.day
            },
            _.key
          ))
        ]
      }
    ),
    r && n.length > 0 && /* @__PURE__ */ A("div", { className: "px-3 py-2 border-t border-[color:var(--ui-border)] bg-[var(--ui-date-footer-bg)]", children: [
      /* @__PURE__ */ A("div", { className: "text-[10px] uppercase font-semibold tracking-wider mb-1.5 text-[color:var(--ui-text-muted)]", children: [
        n.length,
        " date",
        n.length !== 1 ? "s" : "",
        " selected"
      ] }),
      /* @__PURE__ */ p("div", { className: "flex flex-wrap gap-1", children: n.map((_) => {
        const ve = /* @__PURE__ */ new Date(_ + "T00:00:00"), Ue = ve.getFullYear() === l.getFullYear() ? ve.toLocaleString("default", { month: "short", day: "numeric" }) : ve.toLocaleString("default", { month: "short", day: "numeric", year: "numeric" });
        return /* @__PURE__ */ A(
          "button",
          {
            ref: (Ke) => {
              Ke ? F.current.set(_, Ke) : F.current.delete(_);
            },
            type: "button",
            onClick: () => W(_),
            "aria-label": `Remove ${Ue} — ${eh(_)}`,
            style: Le,
            className: "inline-flex items-center gap-1 rounded font-medium cursor-pointer transition-colors bg-[var(--ui-date-chip-bg)] text-[color:var(--ui-date-chip-text)] hover:bg-[var(--ui-date-chip-hover-bg)]",
            children: [
              Ue,
              /* @__PURE__ */ p("span", { className: "leading-none text-[color:var(--ui-text-muted)]", "aria-hidden": "true", children: "×" })
            ]
          },
          _
        );
      }) })
    ] })
  ] });
}
function Gv({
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
  const h = (S) => e instanceof Set ? e.has(S) : e.includes(S), m = bt(), g = G(12, 16, m), v = G(8, 12, m), y = G(12, 14, m), x = G(16, 20, m), C = r != null || i != null;
  return /* @__PURE__ */ A("div", { className: f, ...d ? { "data-theme": d } : {}, children: [
    C && /* @__PURE__ */ A("div", { className: "flex items-center justify-between ui-checklist-header", children: [
      r != null && /* @__PURE__ */ p("span", { className: "ui-checklist-title", children: r }),
      i != null && /* @__PURE__ */ p("button", { type: "button", disabled: c, onClick: i, className: "ui-checklist-toggleall", children: s ?? (o ? "Deselect all" : "Select all") })
    ] }),
    /* @__PURE__ */ A(
      "div",
      {
        className: `ui-checklist scrollbar-custom ${c ? "ui-checklist-disabled" : ""}`,
        style: l ? { maxHeight: l, overflowY: "auto" } : void 0,
        children: [
          n.map((S) => {
            const N = h(S.id), M = /* @__PURE__ */ p($s, { checked: N, size: x });
            return /* @__PURE__ */ A(
              "button",
              {
                type: "button",
                disabled: c,
                onClick: () => t(S.id),
                "aria-pressed": N,
                className: `ui-checklist-item ${N ? "ui-checklist-item-checked" : ""}`,
                style: { padding: `${v}px ${g}px`, fontSize: y },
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
          n.length === 0 && /* @__PURE__ */ p("div", { className: "ui-checklist-empty", children: a })
        ]
      }
    )
  ] });
}
function Jv({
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
  const f = bt(), h = l ? 10 : G(12, 16, f), m = l ? 6 : G(8, 12, f), g = l ? 12 : G(12, 14, f), v = l ? 14 : G(16, 20, f), y = Xr(), x = Xr(), C = o ?? (r != null ? x : void 0);
  return /* @__PURE__ */ A("div", { className: d, ...u ? { "data-theme": u } : {}, children: [
    r != null && /* @__PURE__ */ p("div", { className: "flex items-center justify-between ui-checklist-header", children: /* @__PURE__ */ p("span", { id: x, className: "ui-checklist-title", children: r }) }),
    /* @__PURE__ */ A(
      "div",
      {
        role: "radiogroup",
        "aria-label": C ? void 0 : i,
        "aria-labelledby": C,
        className: `ui-checklist scrollbar-custom ${c ? "ui-checklist-disabled" : ""}`,
        style: a ? { maxHeight: a, overflowY: "auto" } : void 0,
        children: [
          n.map((S) => {
            const N = e === S.id;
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
                      name: y,
                      value: String(S.id),
                      checked: N,
                      disabled: c,
                      onChange: () => t(S.id)
                    }
                  ),
                  /* @__PURE__ */ p("span", { className: "ui-radio-circle", style: { width: v, height: v }, "aria-hidden": !0, children: N && /* @__PURE__ */ p("span", { className: "ui-radio-dot" }) }),
                  S.leading != null && /* @__PURE__ */ p("span", { className: "ui-checklist-leading", children: S.leading }),
                  /* @__PURE__ */ p("span", { className: "ui-checklist-label", children: S.label }),
                  S.secondary != null && /* @__PURE__ */ p("span", { className: "ui-checklist-secondary", children: S.secondary })
                ]
              },
              S.id
            );
          }),
          n.length === 0 && /* @__PURE__ */ p("div", { className: "ui-checklist-empty", children: s })
        ]
      }
    )
  ] });
}
const Xv = ({
  className: n,
  children: e,
  reference: t,
  placement: r = "top",
  anchorMode: i = "visible",
  offset: o = 8
}) => {
  const s = Di(), { refs: a, floatingStyles: l } = ud({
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
      bl(o),
      xl({ padding: 8 }),
      wl({ padding: 8 }),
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
    whileElementsMounted: dd
  });
  return mt(() => {
    t && a.setReference(t);
  }, [t, a]), /* @__PURE__ */ A(Et, { children: [
    !t && /* @__PURE__ */ p("div", { ref: a.setReference, className: "ui-chrome-anchor", "aria-hidden": !0 }),
    s && Eo(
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
}, oh = 100;
let _r = null;
function sh(n) {
  _r && _r !== n && _r(), _r = n;
}
function Na(n) {
  _r === n && (_r = null);
}
function ah(n, e) {
  if (!e || !St.isValidElement(n)) return {};
  const t = n.props;
  if (t["aria-label"] || t.title) return {};
  const r = t.children;
  if (typeof r == "string" ? r.trim().length > 0 : Array.isArray(r) ? r.some((s) => typeof s == "string" && s.trim().length > 0) : !1) return {};
  const o = e.split(`
`)[0].replace(/^•\s*/, "").trim().slice(0, 80);
  return o ? { "aria-label": o } : {};
}
const fr = ({ content: n, children: e }) => {
  const t = rn(), r = bt(), i = G(10, 12, r), o = G(6, 6, r), s = G(10, 12, r), a = { padding: `${o}px ${i}px`, fontSize: s }, l = si(), c = Di(), u = Xr(), [d, f] = re(!1), [h, m] = re({ x: 0, y: 0 }), [g, v] = re(!1), y = k(null), x = k(null), C = k(null), S = k(!1), N = k(!1);
  le(() => {
    v(!0);
  }, []);
  const M = () => {
    if (!y.current) return;
    const ce = y.current.getBoundingClientRect();
    m({ x: ce.left + ce.width / 2, y: ce.top });
  }, F = () => {
    C.current && (clearTimeout(C.current), C.current = null);
  }, E = k(null);
  E.current || (E.current = () => {
    F(), S.current = !1, N.current = !1, f(!1), Na(E.current);
  });
  const w = E.current, D = () => {
    F(), M(), f(!0), sh(w);
  }, $ = () => {
    F(), C.current = setTimeout(() => {
      C.current = null, !S.current && !N.current && w();
    }, oh);
  };
  le(() => () => {
    C.current && clearTimeout(C.current), Na(w);
  }, [w]), le(() => (d && c && (M(), c.addEventListener("scroll", M, !0)), () => c == null ? void 0 : c.removeEventListener("scroll", M, !0)), [d]), le(() => {
    var j;
    if (!d) return;
    const ce = ((j = y.current) == null ? void 0 : j.ownerDocument) ?? document, ue = (ee) => {
      var Ie, L;
      const fe = ee.target;
      fe && ((Ie = y.current) != null && Ie.contains(fe) || (L = x.current) != null && L.contains(fe) || w());
    };
    return ce.addEventListener("pointerdown", ue, !0), () => ce.removeEventListener("pointerdown", ue, !0);
  }, [d, w]);
  const R = ah(e, n), W = St.isValidElement(e) ? e.props : null, K = n && Object.keys(R).length === 0 && !(W != null && W["aria-describedby"]) ? { "aria-describedby": u } : {}, ne = St.isValidElement(e) ? St.cloneElement(e, { ...R, ...K }) : e;
  return /* @__PURE__ */ A(
    "div",
    {
      ref: y,
      className: "inline-flex",
      onMouseEnter: () => {
        S.current = !0, D();
      },
      onMouseLeave: () => {
        S.current = !1, N.current = !1, $();
      },
      onFocusCapture: (ce) => {
        ce.target !== ce.currentTarget && (N.current = !0, D());
      },
      onBlurCapture: (ce) => {
        ce.relatedTarget && ce.currentTarget.contains(ce.relatedTarget) || (N.current = !1, $());
      },
      onKeyDown: (ce) => {
        ce.key !== "Escape" || ce.defaultPrevented || w();
      },
      children: [
        ne,
        g && Eo(
          /* @__PURE__ */ A(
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
• `).map((ce, ue) => /* @__PURE__ */ p("div", { className: ue > 0 ? "mt-0.5 pt-0.5 border-t border-[color:var(--ui-tooltip-sep)]" : "", children: ce }, ue)),
                /* @__PURE__ */ p("div", { className: "absolute top-full left-1/2 -translate-x-1/2 -mt-px border-4 border-transparent border-t-[color:var(--ui-tooltip-bg)]" })
              ]
            }
          ),
          l ?? document.body
        )
      ]
    }
  );
}, lh = 250;
function ch(n, e, t) {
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
      s(!0), a.current && clearTimeout(a.current), a.current = setTimeout(() => s(!1), lh), c();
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
function Po() {
  const n = bt(), e = rt, t = e ? G(28, 40, n) : 28, r = e ? G(28, 40, n) : 28, i = e ? G(10, 14, n) : 10, o = e ? G(10, 14, n) : 10, s = e ? G(8, 10, n) : 8;
  return {
    toggle: { width: t, height: t },
    control: { height: r, padding: `0 ${i}px`, fontSize: o },
    input: { height: r, padding: `0 ${s}px`, fontSize: rt ? "max(16px, 1rem)" : o }
  };
}
const Qv = rt ? "text-xs font-semibold text-[color:var(--ui-label)] uppercase tracking-wider shrink-0 w-24" : "text-[9px] font-semibold text-[color:var(--ui-label)] uppercase tracking-wider shrink-0 w-16", uh = rt ? "h-10 px-3.5 text-sm font-medium rounded bg-[var(--ui-btn-bg)] border border-[color:var(--ui-input-border)] text-[color:var(--ui-text)] hover:bg-[var(--ui-item-hover-bg)] disabled:opacity-30 flex items-center gap-2 transition-colors" : "h-7 px-2.5 text-[10px] font-medium rounded bg-[var(--ui-btn-bg)] border border-[color:var(--ui-input-border)] text-[color:var(--ui-text)] hover:bg-[var(--ui-item-hover-bg)] disabled:opacity-30 flex items-center gap-1.5 transition-colors", Ui = rt ? "h-10 px-3 text-sm font-medium rounded bg-[var(--ui-btn-bg)] border border-[color:var(--ui-input-border)] text-[color:var(--ui-text-muted)] hover:bg-[var(--ui-item-hover-bg)] disabled:opacity-25 flex items-center gap-1 transition-colors" : "h-7 px-2 text-[10px] font-medium rounded bg-[var(--ui-btn-bg)] border border-[color:var(--ui-input-border)] text-[color:var(--ui-text-muted)] hover:bg-[var(--ui-item-hover-bg)] disabled:opacity-25 flex items-center gap-0.5 transition-colors", dh = "hover:bg-[var(--ui-danger-hover-bg)] hover:text-[color:var(--ui-danger-hover-text)]", Zv = rt ? "h-10 w-10 rounded border flex items-center justify-center disabled:opacity-25 transition-colors" : "h-7 w-7 rounded border flex items-center justify-center disabled:opacity-25 transition-colors", eb = "bg-[var(--ui-accent-selected-bg)] border-[var(--ui-border-strong)] text-[color:var(--ui-accent-selected-text)]", tb = "bg-[var(--ui-btn-bg)] border-[color:var(--ui-input-border)] text-[color:var(--ui-text-faint)] hover:bg-[var(--ui-item-hover-bg)]", fh = rt ? "h-10 px-2.5 text-sm bg-[var(--ui-input-bg)] border border-[color:var(--ui-input-border)] rounded text-[color:var(--ui-input-text)] placeholder:text-[color:var(--ui-text-disabled)] outline-none focus:border-[var(--ui-input-focus-border)] disabled:opacity-30" : "h-7 px-2 text-[10px] bg-[var(--ui-input-bg)] border border-[color:var(--ui-input-border)] rounded text-[color:var(--ui-input-text)] placeholder:text-[color:var(--ui-text-disabled)] outline-none focus:border-[var(--ui-input-focus-border)] disabled:opacity-30", nb = rt ? "w-14 h-9 bg-[var(--ui-input-bg)] border border-[color:var(--ui-input-border)] rounded text-sm text-center text-[color:var(--ui-input-text)] outline-none focus:border-[var(--ui-input-focus-border)] shrink-0 read-only:opacity-50" : "w-10 h-6 bg-[var(--ui-input-bg)] border border-[color:var(--ui-input-border)] rounded text-[11px] text-center text-[color:var(--ui-input-text)] outline-none focus:border-[var(--ui-input-focus-border)] shrink-0 read-only:opacity-50", oc = rt ? "w-px h-7 bg-[var(--ui-sep)] mx-1" : "w-px h-5 bg-[var(--ui-sep)] mx-0.5", hh = "inline-flex rounded-[var(--ui-radius-btn)] overflow-hidden border border-[var(--ui-border-strong)]", ph = rt ? "h-10 px-3 text-sm rounded bg-[var(--ui-input-bg)] border border-[color:var(--ui-input-border)] text-[color:var(--ui-input-text)] hover:border-[var(--ui-input-focus-border)] disabled:opacity-30 disabled:pointer-events-none flex items-center justify-between gap-1" : "h-7 px-2.5 text-[10px] rounded bg-[var(--ui-input-bg)] border border-[color:var(--ui-input-border)] text-[color:var(--ui-input-text)] hover:border-[var(--ui-input-focus-border)] disabled:opacity-30 disabled:pointer-events-none flex items-center justify-between gap-1", Gi = ({ onClick: n, disabled: e, title: t, className: r = uh, children: i }) => {
  const o = Po();
  return /* @__PURE__ */ p(fr, { content: t, children: /* @__PURE__ */ p("button", { onClick: n, disabled: e, "aria-label": t, style: o.control, className: `${r} ${e ? "disabled:opacity-30 disabled:pointer-events-none" : ""}`, children: i }) });
}, Ji = {
  wrap: "border-[color:var(--ui-border-strong)] bg-[var(--ui-seg-track-bg)]",
  pill: "bg-[var(--ui-seg-pill)]",
  active: "text-[color:var(--ui-accent-pill-text)]",
  idle: "text-[color:var(--ui-text-muted)] hover:text-[color:var(--ui-text-strong)] hover:bg-[var(--ui-seg-hover)]"
}, rb = ({ value: n, options: e, onChange: t, disabled: r, active: i, stretch: o, dense: s, variant: a = "chrome", theme: l, tablist: c, iconCollapse: u = !1, iconWithLabel: d = !0, ariaLabel: f }) => {
  const h = rn(), m = l ?? rf(h), g = l === "blue" || l === "emerald" ? l : (h == null ? void 0 : h.accent) ?? "zinc", v = { "data-mode": m === "dark" ? "dark" : "light", "data-accent": g }, y = Po(), x = bt(), C = s && !rt ? 24 : y.control.height, S = er({ px: 12, py: 6, fs: 12 }, { px: 16, py: 10, fs: 14 }), N = rt ? S : { padding: "0 12px", fontSize: 12, height: s ? 20 : 24 }, M = ($) => i ? i($) : n === $, F = St.useRef(null), E = St.useRef([]), w = Math.max(0, e.findIndex(($) => M($.v))), D = ch(F, E, w);
  return a === "track" ? /* @__PURE__ */ A(
    "div",
    {
      ref: F,
      role: c ? "tablist" : "group",
      "aria-label": f,
      ...v,
      className: `relative inline-flex items-center rounded-[var(--ui-radius-btn)] border p-0.5 ${rt ? "" : s ? "h-[26px]" : "h-[30px]"} ${o ? "w-full" : ""} ${Ji.wrap}`,
      children: [
        D.style && /* @__PURE__ */ p(
          "span",
          {
            "aria-hidden": !0,
            className: `absolute rounded-[var(--ui-radius-inset)] ${Ji.pill} ${D.motionClass}`,
            style: { ...D.style, top: 2, bottom: 2 }
          }
        ),
        e.map(($, R) => {
          const W = M($.v), K = u && !!$.icon;
          return /* @__PURE__ */ p(
            "button",
            {
              ref: (ne) => {
                E.current[R] = ne;
              },
              ...$.dataProps,
              type: "button",
              disabled: r,
              onClick: () => t($.v),
              title: $.title,
              role: c ? "tab" : void 0,
              "aria-selected": c ? W : void 0,
              "aria-pressed": c ? void 0 : W,
              "aria-label": $.ariaLabel ?? ($.l ? void 0 : $.title),
              style: N,
              className: `relative z-10 inline-flex cursor-pointer select-none items-center justify-center whitespace-nowrap rounded-[var(--ui-radius-inset)] font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-30 ${K ? "group gap-0" : "gap-1.5"} ${o ? "flex-1" : ""} ${W ? Ji.active : Ji.idle}`,
              children: /* @__PURE__ */ p(
                jl,
                {
                  icon: $.icon,
                  collapse: K,
                  iconWithLabel: d,
                  active: W,
                  gap: G(6, 8, x),
                  children: $.l
                }
              )
            },
            $.v
          );
        })
      ]
    }
  ) : (
    /* Self-scope the chrome track too (the track variant already does): a
       chrome Seg can live in a PORTAL (FloatingChrome), where the app's
       data-mode/data-accent ancestors do not exist — without these attrs the
       selected pill's accent tokens resolve to nothing. */
    /* @__PURE__ */ A("div", { ref: F, ...v, className: `relative ${hh} bg-[var(--ui-seg-track-bg)]${o ? " w-full" : ""}`, children: [
      D.style && /* @__PURE__ */ p(
        "span",
        {
          "aria-hidden": !0,
          className: `absolute bg-[var(--ui-accent-pill-bg)] ${D.motionClass}`,
          style: { ...D.style, top: 0, bottom: 0 }
        }
      ),
      e.map(($, R) => {
        const W = M($.v);
        return /* @__PURE__ */ A(
          "button",
          {
            ref: (K) => {
              E.current[R] = K;
            },
            ...$.dataProps,
            disabled: r,
            onClick: () => t($.v),
            title: $.title,
            style: { ...y.control, height: C },
            className: `relative z-10 font-medium transition-colors disabled:opacity-30 ${o ? "flex-1" : ""} ${W ? "text-[color:var(--ui-accent-pill-text)]" : "text-[color:var(--ui-text-muted)] hover:bg-[var(--ui-accent-hover-bg)]"} ${$.v !== e[e.length - 1].v ? "border-r border-[var(--ui-border)]" : ""}`,
            children: [
              $.icon,
              $.l
            ]
          },
          $.v
        );
      })
    ] })
  );
}, ib = ({ children: n }) => /* @__PURE__ */ A("div", { className: "flex items-center gap-2 min-w-max", children: [
  /* @__PURE__ */ p("span", { className: rt ? "text-xs font-semibold text-[color:var(--ui-label)] uppercase tracking-wider" : "text-[9px] font-semibold text-[color:var(--ui-label)] uppercase tracking-wider", children: n }),
  /* @__PURE__ */ p("div", { className: "h-px bg-[var(--ui-sep)]", style: { minWidth: 24, flex: 1 } })
] }), mh = "text-[10px] font-medium text-[color:var(--ui-label)] uppercase tracking-wider mb-1", gh = "text-[10px] font-medium text-[color:var(--ui-label)] uppercase tracking-wider w-28 shrink-0", ob = ({ label: n, children: e, tall: t }) => /* @__PURE__ */ A("div", { className: t ? "flex flex-col gap-1 py-0.5" : "flex items-center gap-2 py-0.5", children: [
  n && /* @__PURE__ */ p("span", { className: t ? mh : gh, children: n }),
  e
] }), sb = ({ leading: n, trailing: e, className: t = "" }) => /* @__PURE__ */ A("div", { className: `flex flex-wrap items-center gap-1.5 px-2.5 py-1.5 rounded-md bg-[var(--ui-card-bg)] border border-[color:var(--ui-card-border)] min-w-0 ${t}`, children: [
  n,
  e && /* @__PURE__ */ p("div", { className: "ml-auto flex flex-wrap items-center justify-end gap-1", children: e })
] }), ab = ({ readOnly: n, onDuplicate: e, onRemove: t, onMove: r, compact: i }) => (
  // One unbreakable cluster: when a header's trailing wraps, the move pair and
  // the duplicate/delete pair stay together (no orphaned icons on a line).
  /* @__PURE__ */ A("div", { className: "flex items-center gap-1 shrink-0", children: [
    /* @__PURE__ */ p(Gi, { onClick: () => r(-1), disabled: n, title: "Move up", className: Ui, children: /* @__PURE__ */ p(Yu, { className: "w-2.5 h-2.5" }) }),
    /* @__PURE__ */ p(Gi, { onClick: () => r(1), disabled: n, title: "Move down", className: Ui, children: /* @__PURE__ */ p(Uu, { className: "w-2.5 h-2.5" }) }),
    /* @__PURE__ */ p(Gi, { onClick: e, disabled: n, title: "Duplicate", className: Ui, children: /* @__PURE__ */ p(gl, { className: "w-2.5 h-2.5" }) }),
    /* @__PURE__ */ p("div", { className: oc }),
    /* @__PURE__ */ p(Gi, { onClick: t, disabled: n, title: "Delete", className: `${Ui} ${dh}`, children: /* @__PURE__ */ p(is, { className: "w-2.5 h-2.5" }) })
  ] })
);
var Ma = Object.defineProperty, yh = (n, e) => {
  let t = {};
  for (var r in n) Ma(t, r, {
    get: n[r],
    enumerable: !0
  });
  return Ma(t, Symbol.toStringTag, { value: "Module" }), t;
};
function Jt(n) {
  this.content = n;
}
Jt.prototype = {
  constructor: Jt,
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
    return i == -1 ? o.push(t || n, e) : (o[i + 1] = e, t && (o[i] = t)), new Jt(o);
  },
  // :: (string) → OrderedMap
  // Return a map with the given key removed, if it existed.
  remove: function(n) {
    var e = this.find(n);
    if (e == -1) return this;
    var t = this.content.slice();
    return t.splice(e, 2), new Jt(t);
  },
  // :: (string, any) → OrderedMap
  // Add a new key to the start of the map.
  addToStart: function(n, e) {
    return new Jt([n, e].concat(this.remove(n).content));
  },
  // :: (string, any) → OrderedMap
  // Add a new key to the end of the map.
  addToEnd: function(n, e) {
    var t = this.remove(n).content.slice();
    return t.push(n, e), new Jt(t);
  },
  // :: (string, string, any) → OrderedMap
  // Add a key after the given key. If `place` is not found, the new
  // key is added to the end.
  addBefore: function(n, e, t) {
    var r = this.remove(e), i = r.content.slice(), o = r.find(n);
    return i.splice(o == -1 ? i.length : o, 0, e, t), new Jt(i);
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
    return n = Jt.from(n), n.size ? new Jt(n.content.concat(this.subtract(n).content)) : this;
  },
  // :: (union<Object, OrderedMap>) → OrderedMap
  // Create a new map by appending the keys in this map that don't
  // appear in `map` after the keys in `map`.
  append: function(n) {
    return n = Jt.from(n), n.size ? new Jt(this.subtract(n).content.concat(n.content)) : this;
  },
  // :: (union<Object, OrderedMap>) → OrderedMap
  // Create a map containing all the keys in this map that don't
  // appear in `map`.
  subtract: function(n) {
    var e = this;
    n = Jt.from(n);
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
Jt.from = function(n) {
  if (n instanceof Jt) return n;
  var e = [];
  if (n) for (var t in n) e.push(t, n[t]);
  return new Jt(e);
};
function sc(n, e, t) {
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
      return l && l < s.length && l < a.length && cc(s.charCodeAt(l - 1)) && lc(s.charCodeAt(l)) && t--, t;
    }
    if (i.content.size || o.content.size) {
      let s = sc(i.content, o.content, t + 1);
      if (s != null)
        return s;
    }
    t += i.nodeSize;
  }
}
function ac(n, e, t, r) {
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
      return d && f && d < c.length && cc(c.charCodeAt(d - 1)) && lc(c.charCodeAt(d)) && (t++, r++), { a: t, b: r };
    }
    if (s.content.size || a.content.size) {
      let c = ac(s.content, a.content, t - 1, r - 1);
      if (c)
        return c;
    }
    t -= l, r -= l;
  }
}
function lc(n) {
  return n >= 56320 && n < 57344;
}
function cc(n) {
  return n >= 55296 && n < 56320;
}
class de {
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
    return new de(i, this.size + e.size);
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
    return new de(r, i);
  }
  /**
  @internal
  */
  cutByIndex(e, t) {
    return e == t ? de.empty : e == 0 && t == this.content.length ? this : new de(this.content.slice(e, t));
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
    return i[e] = t, new de(i, o);
  }
  /**
  Create a new fragment by prepending the given node to this
  fragment.
  */
  addToStart(e) {
    return new de([e].concat(this.content), this.size + e.nodeSize);
  }
  /**
  Create a new fragment by appending the given node to this
  fragment.
  */
  addToEnd(e) {
    return new de(this.content.concat(e), this.size + e.nodeSize);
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
    return sc(this, e, t);
  }
  /**
  Find the first position, searching from the end, at which this
  fragment and the given fragment differ, or `null` if they are
  the same. Since this position will not be the same in both
  nodes, an object with two separate positions is returned.
  */
  findDiffEnd(e, t = this.size, r = e.size) {
    return ac(this, e, t, r);
  }
  /**
  Find the index and inner offset corresponding to a given relative
  position in this fragment. The result object will be reused
  (overwritten) the next time the function is called. @internal
  */
  findIndex(e) {
    if (e == 0)
      return Xi(0, e);
    if (e == this.size)
      return Xi(this.content.length, e);
    if (e > this.size || e < 0)
      throw new RangeError(`Position ${e} outside of fragment (${this})`);
    for (let t = 0, r = 0; ; t++) {
      let i = this.child(t), o = r + i.nodeSize;
      if (o >= e)
        return o == e ? Xi(t + 1, o) : Xi(t, r);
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
      return de.empty;
    if (!Array.isArray(t))
      throw new RangeError("Invalid input for Fragment.fromJSON");
    return de.fromArray(t.map(e.nodeFromJSON));
  }
  /**
  Build a fragment from an array of nodes. Ensures that adjacent
  text nodes with the same marks are joined together.
  */
  static fromArray(e) {
    if (!e.length)
      return de.empty;
    let t, r = 0;
    for (let i = 0; i < e.length; i++) {
      let o = e[i];
      r += o.nodeSize, i && o.isText && e[i - 1].sameMarkup(o) ? (t || (t = e.slice(0, i)), t[t.length - 1] = o.withText(t[t.length - 1].text + o.text)) : t && t.push(o);
    }
    return new de(t || e, r);
  }
  /**
  Create a fragment from something that can be interpreted as a
  set of nodes. For `null`, it returns the empty fragment. For a
  fragment, the fragment itself. For a node or array of nodes, a
  fragment containing those nodes.
  */
  static from(e) {
    if (!e)
      return de.empty;
    if (e instanceof de)
      return e;
    if (Array.isArray(e))
      return this.fromArray(e);
    if (e.attrs)
      return new de([e], e.nodeSize);
    throw new RangeError("Can not convert " + e + " to a Fragment" + (e.nodesBetween ? " (looks like multiple versions of prosemirror-model were loaded)" : ""));
  }
}
de.empty = new de([], 0);
const Yo = { index: 0, offset: 0 };
function Xi(n, e) {
  return Yo.index = n, Yo.offset = e, Yo;
}
function yo(n, e) {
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
      if (!yo(n[r], e[r]))
        return !1;
  } else {
    for (let r in n)
      if (!(r in e) || !yo(n[r], e[r]))
        return !1;
    for (let r in e)
      if (!(r in n))
        return !1;
  }
  return !0;
}
let At = class ds {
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
    return this == e || this.type == e.type && yo(this.attrs, e.attrs);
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
      return ds.none;
    if (e instanceof ds)
      return [e];
    let t = e.slice();
    return t.sort((r, i) => r.type.rank - i.type.rank), t;
  }
};
At.none = [];
class Si extends Error {
}
class Ce {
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
    let r = dc(this.content, e + this.openStart, t, this.openStart + 1, this.openEnd + 1);
    return r && new Ce(r, this.openStart, this.openEnd);
  }
  /**
  @internal
  */
  removeBetween(e, t) {
    return new Ce(uc(this.content, e + this.openStart, t + this.openStart), this.openStart, this.openEnd);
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
      return Ce.empty;
    let r = t.openStart || 0, i = t.openEnd || 0;
    if (typeof r != "number" || typeof i != "number")
      throw new RangeError("Invalid input for Slice.fromJSON");
    return new Ce(de.fromJSON(e, t.content), r, i);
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
    return new Ce(e, r, i);
  }
}
Ce.empty = new Ce(de.empty, 0, 0);
function uc(n, e, t) {
  let { index: r, offset: i } = n.findIndex(e), o = n.maybeChild(r), { index: s, offset: a } = n.findIndex(t);
  if (i == e || o.isText) {
    if (a != t && !n.child(s).isText)
      throw new RangeError("Removing non-flat range");
    return n.cut(0, e).append(n.cut(t));
  }
  if (r != s)
    throw new RangeError("Removing non-flat range");
  return n.replaceChild(r, o.copy(uc(o.content, e - i - 1, t - i - 1)));
}
function dc(n, e, t, r, i, o) {
  let { index: s, offset: a } = n.findIndex(e), l = n.maybeChild(s);
  if (a == e || l.isText)
    return o && r <= 0 && i <= 0 && !o.canReplace(s, s, t) ? null : n.cut(0, e).append(t).append(n.cut(e));
  let c = dc(l.content, e - a - 1, t, s == 0 ? r - 1 : 0, s == n.childCount - 1 ? i - 1 : 0, l);
  return c && n.replaceChild(s, l.copy(c));
}
function vh(n, e, t) {
  if (t.openStart > n.depth)
    throw new Si("Inserted content deeper than insertion position");
  if (n.depth - t.openStart != e.depth - t.openEnd)
    throw new Si("Inconsistent open depths");
  return fc(n, e, t, 0);
}
function fc(n, e, t, r) {
  let i = n.index(r), o = n.node(r);
  if (i == e.index(r) && r < n.depth - t.openStart) {
    let s = fc(n, e, t, r + 1);
    return o.copy(o.content.replaceChild(i, s));
  } else if (t.content.size)
    if (!t.openStart && !t.openEnd && n.depth == r && e.depth == r) {
      let s = n.parent, a = s.content;
      return yr(s, a.cut(0, n.parentOffset).append(t.content).append(a.cut(e.parentOffset)));
    } else {
      let { start: s, end: a } = bh(t, n);
      return yr(o, pc(n, s, a, e, r));
    }
  else return yr(o, vo(n, e, r));
}
function hc(n, e) {
  if (!e.type.compatibleContent(n.type))
    throw new Si("Cannot join " + e.type.name + " onto " + n.type.name);
}
function fs(n, e, t) {
  let r = n.node(t);
  return hc(r, e.node(t)), r;
}
function gr(n, e) {
  let t = e.length - 1;
  t >= 0 && n.isText && n.sameMarkup(e[t]) ? e[t] = n.withText(e[t].text + n.text) : e.push(n);
}
function vi(n, e, t, r) {
  let i = (e || n).node(t), o = 0, s = e ? e.index(t) : i.childCount;
  n && (o = n.index(t), n.depth > t ? o++ : n.textOffset && (gr(n.nodeAfter, r), o++));
  for (let a = o; a < s; a++)
    gr(i.child(a), r);
  e && e.depth == t && e.textOffset && gr(e.nodeBefore, r);
}
function yr(n, e) {
  if (!n.type.validContent(e))
    throw new Si("Invalid content for node " + n.type.name);
  return n.copy(e);
}
function pc(n, e, t, r, i) {
  let o = n.depth > i && fs(n, e, i + 1), s = r.depth > i && fs(t, r, i + 1), a = [];
  return vi(null, n, i, a), o && s && e.index(i) == t.index(i) ? (hc(o, s), gr(yr(o, pc(n, e, t, r, i + 1)), a)) : (o && gr(yr(o, vo(n, e, i + 1)), a), vi(e, t, i, a), s && gr(yr(s, vo(t, r, i + 1)), a)), vi(r, null, i, a), new de(a);
}
function vo(n, e, t) {
  let r = [];
  if (vi(null, n, t, r), n.depth > t) {
    let i = fs(n, e, t + 1);
    gr(yr(i, vo(n, e, t + 1)), r);
  }
  return vi(e, null, t, r), new de(r);
}
function bh(n, e) {
  let t = e.depth - n.openStart, i = e.node(t).copy(n.content);
  for (let o = t - 1; o >= 0; o--)
    i = e.node(o).copy(de.from(i));
  return {
    start: i.resolveNoCache(n.openStart + t),
    end: i.resolveNoCache(i.content.size - n.openEnd - t)
  };
}
class Ci {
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
      return At.none;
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
        return new bo(this, e, r);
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
    return new Ci(t, r, o);
  }
  /**
  @internal
  */
  static resolveCached(e, t) {
    let r = Ea.get(e);
    if (r)
      for (let o = 0; o < r.elts.length; o++) {
        let s = r.elts[o];
        if (s.pos == t)
          return s;
      }
    else
      Ea.set(e, r = new xh());
    let i = r.elts[r.i] = Ci.resolve(e, t);
    return r.i = (r.i + 1) % wh, i;
  }
}
class xh {
  constructor() {
    this.elts = [], this.i = 0;
  }
}
const wh = 12, Ea = /* @__PURE__ */ new WeakMap();
class bo {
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
const kh = /* @__PURE__ */ Object.create(null);
let Yr = class hs {
  /**
  @internal
  */
  constructor(e, t, r, i = At.none) {
    this.type = e, this.attrs = t, this.marks = i, this.content = r || de.empty;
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
    return this.type == e && yo(this.attrs, t || e.defaultAttrs || kh) && At.sameSet(this.marks, r || At.none);
  }
  /**
  Create a new node with the same markup as this node, containing
  the given content (or empty, if no content is given).
  */
  copy(e = null) {
    return e == this.content ? this : new hs(this.type, this.attrs, e, this.marks);
  }
  /**
  Create a copy of this node, with the given set of marks instead
  of the node's own marks.
  */
  mark(e) {
    return e == this.marks ? this : new hs(this.type, this.attrs, this.content, e);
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
      return Ce.empty;
    let i = this.resolve(e), o = this.resolve(t), s = r ? 0 : i.sharedDepth(t), a = i.start(s), c = i.node(s).content.cut(i.pos - a, o.pos - a);
    return new Ce(c, i.depth - s, o.depth - s);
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
    return vh(this.resolve(e), this.resolve(t), r);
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
    return Ci.resolveCached(this, e);
  }
  /**
  @internal
  */
  resolveNoCache(e) {
    return Ci.resolve(this, e);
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
    return this.content.size && (e += "(" + this.content.toStringInner() + ")"), mc(this.marks, e);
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
  canReplace(e, t, r = de.empty, i = 0, o = r.childCount) {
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
    this.type.checkContent(this.content), Ta(this.type.attrs, this.attrs, "node", this.type.name);
    let e = At.none;
    for (let t = 0; t < this.marks.length; t++) {
      let r = this.marks[t];
      Ta(r.type.attrs, r.attrs, "mark", r.type.name), e = r.addToSet(e);
    }
    if (!At.sameSet(e, this.marks))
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
    let i = de.fromJSON(e, t.content);
    return e.nodeType(t.type).create(t.attrs, i, r);
  }
};
Yr.prototype.text = void 0;
class xo extends Yr {
  /**
  @internal
  */
  constructor(e, t, r, i) {
    if (super(e, t, null, i), !r)
      throw new RangeError("Empty text nodes are not allowed");
    this.text = r;
  }
  toString() {
    return this.type.spec.toDebugString ? this.type.spec.toDebugString(this) : mc(this.marks, JSON.stringify(this.text));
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
    return e == this.marks ? this : new xo(this.type, this.attrs, this.text, e);
  }
  withText(e) {
    return e == this.text ? this : new xo(this.type, this.attrs, e, this.marks);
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
function mc(n, e) {
  for (let t = n.length - 1; t >= 0; t--)
    e = n[t].type.name + "(" + e + ")";
  return e;
}
function Ta(n, e, t, r) {
  for (let i in e)
    if (!(i in n))
      throw new RangeError(`Unsupported attribute ${i} for ${t} of type ${r}`);
  for (let i in n)
    n[i].validate && n[i].validate(e[i]);
}
class xr {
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
    let r = new Sh(e, t);
    if (r.next == null)
      return xr.empty;
    let i = gc(r);
    r.next && r.err("Unexpected trailing text");
    let o = Rh(Ah(i));
    return Ih(o, r), o;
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
        return de.from(a.map((c) => c.createAndFill()));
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
xr.empty = new xr(!0);
class Sh {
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
function gc(n) {
  let e = [];
  do
    e.push(Ch(n));
  while (n.eat("|"));
  return e.length == 1 ? e[0] : { type: "choice", exprs: e };
}
function Ch(n) {
  let e = [];
  do
    e.push(Nh(n));
  while (n.next && n.next != ")" && n.next != "|");
  return e.length == 1 ? e[0] : { type: "seq", exprs: e };
}
function Nh(n) {
  let e = Th(n);
  for (; ; )
    if (n.eat("+"))
      e = { type: "plus", expr: e };
    else if (n.eat("*"))
      e = { type: "star", expr: e };
    else if (n.eat("?"))
      e = { type: "opt", expr: e };
    else if (n.eat("{"))
      e = Mh(n, e);
    else
      break;
  return e;
}
function Aa(n) {
  /\D/.test(n.next) && n.err("Expected number, got '" + n.next + "'");
  let e = Number(n.next);
  return n.pos++, e;
}
function Mh(n, e) {
  let t = Aa(n), r = t;
  return n.eat(",") && (n.next != "}" ? r = Aa(n) : r = -1), n.eat("}") || n.err("Unclosed braced range"), { type: "range", min: t, max: r, expr: e };
}
function Eh(n, e) {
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
function Th(n) {
  if (n.eat("(")) {
    let e = gc(n);
    return n.eat(")") || n.err("Missing closing paren"), e;
  } else if (/\W/.test(n.next))
    n.err("Unexpected token '" + n.next + "'");
  else {
    let e = Eh(n, n.next).map((t) => (n.inline == null ? n.inline = t.isInline : n.inline != t.isInline && n.err("Mixing inline and block content"), { type: "name", value: t }));
    return n.pos++, e.length == 1 ? e[0] : { type: "choice", exprs: e };
  }
}
function Ah(n) {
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
function yc(n, e) {
  return e - n;
}
function Ra(n, e) {
  let t = [];
  return r(e), t.sort(yc);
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
function Rh(n) {
  let e = /* @__PURE__ */ Object.create(null);
  return t(Ra(n, 0));
  function t(r) {
    let i = [];
    r.forEach((s) => {
      n[s].forEach(({ term: a, to: l }) => {
        if (!a)
          return;
        let c;
        for (let u = 0; u < i.length; u++)
          i[u][0] == a && (c = i[u][1]);
        Ra(n, l).forEach((u) => {
          c || i.push([a, c = []]), c.indexOf(u) == -1 && c.push(u);
        });
      });
    });
    let o = e[r.join(",")] = new xr(r.indexOf(n.length - 1) > -1);
    for (let s = 0; s < i.length; s++) {
      let a = i[s][1].sort(yc);
      o.next.push({ type: i[s][0], next: e[a.join(",")] || t(a) });
    }
    return o;
  }
}
function Ih(n, e) {
  for (let t = 0, r = [n]; t < r.length; t++) {
    let i = r[t], o = !i.validEnd, s = [];
    for (let a = 0; a < i.next.length; a++) {
      let { type: l, next: c } = i.next[a];
      s.push(l.name), o && !(l.isText || l.hasRequiredAttrs()) && (o = !1), r.indexOf(c) == -1 && r.push(c);
    }
    o && e.err("Only non-generatable nodes (" + s.join(", ") + ") in a required position (see https://prosemirror.net/docs/guide/#generatable)");
  }
}
function vc(n) {
  let e = /* @__PURE__ */ Object.create(null);
  for (let t in n) {
    let r = n[t];
    if (!r.hasDefault)
      return null;
    e[t] = r.default;
  }
  return e;
}
function bc(n, e) {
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
function xc(n, e) {
  let t = /* @__PURE__ */ Object.create(null);
  if (e)
    for (let r in e)
      t[r] = new $h(n, r, e[r]);
  return t;
}
class wo {
  /**
  @internal
  */
  constructor(e, t, r) {
    this.name = e, this.schema = t, this.spec = r, this.markSet = null, this.groups = r.group ? r.group.split(" ") : [], this.attrs = xc(e, r.attrs), this.defaultAttrs = vc(this.attrs), this.contentMatch = null, this.inlineContent = null, this.isBlock = !(r.inline || e == "text"), this.isText = e == "text";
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
    return this.contentMatch == xr.empty;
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
    return !e && this.defaultAttrs ? this.defaultAttrs : bc(this.attrs, e);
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
    return new Yr(this, this.computeAttrs(e), de.from(t), At.setFrom(r));
  }
  /**
  Like [`create`](https://prosemirror.net/docs/ref/#model.NodeType.create), but check the given content
  against the node type's content restrictions, and throw an error
  if it doesn't match.
  */
  createChecked(e = null, t, r) {
    return t = de.from(t), this.checkContent(t), new Yr(this, this.computeAttrs(e), t, At.setFrom(r));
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
    if (e = this.computeAttrs(e), t = de.from(t), t.size) {
      let s = this.contentMatch.fillBefore(t);
      if (!s)
        return null;
      t = s.append(t);
    }
    let i = this.contentMatch.matchFragment(t), o = i && i.fillBefore(de.empty, !0);
    return o ? new Yr(this, e, t.append(o), At.setFrom(r)) : null;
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
    return t ? t.length ? t : At.none : e;
  }
  /**
  @internal
  */
  static compile(e, t) {
    let r = /* @__PURE__ */ Object.create(null);
    e.forEach((o, s) => r[o] = new wo(o, t, s));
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
function Dh(n, e, t) {
  let r = t.split("|");
  return (i) => {
    let o = i === null ? "null" : typeof i;
    if (r.indexOf(o) < 0)
      throw new RangeError(`Expected value of type ${r} for attribute ${e} on type ${n}, got ${o}`);
  };
}
class $h {
  constructor(e, t, r) {
    this.hasDefault = Object.prototype.hasOwnProperty.call(r, "default"), this.default = r.default, this.validate = typeof r.validate == "string" ? Dh(e, t, r.validate) : r.validate;
  }
  get isRequired() {
    return !this.hasDefault;
  }
}
class zo {
  /**
  @internal
  */
  constructor(e, t, r, i) {
    this.name = e, this.rank = t, this.schema = r, this.spec = i, this.attrs = xc(e, i.attrs), this.excluded = null;
    let o = vc(this.attrs);
    this.instance = o ? new At(this, o) : null;
  }
  /**
  Create a mark of this type. `attrs` may be `null` or an object
  containing only some of the mark's attributes. The others, if
  they have defaults, will be added.
  */
  create(e = null) {
    return !e && this.instance ? this.instance : new At(this, bc(this.attrs, e));
  }
  /**
  @internal
  */
  static compile(e, t) {
    let r = /* @__PURE__ */ Object.create(null), i = 0;
    return e.forEach((o, s) => r[o] = new zo(o, i++, t, s)), r;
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
class Lh {
  /**
  Construct a schema from a schema [specification](https://prosemirror.net/docs/ref/#model.SchemaSpec).
  */
  constructor(e) {
    this.linebreakReplacement = null, this.cached = /* @__PURE__ */ Object.create(null);
    let t = this.spec = {};
    for (let i in e)
      t[i] = e[i];
    t.nodes = Jt.from(e.nodes), t.marks = Jt.from(e.marks || {}), this.nodes = wo.compile(this.spec.nodes, this), this.marks = zo.compile(this.spec.marks, this);
    let r = /* @__PURE__ */ Object.create(null);
    for (let i in this.nodes) {
      if (i in this.marks)
        throw new RangeError(i + " can not be both a node and a mark");
      let o = this.nodes[i], s = o.spec.content || "", a = o.spec.marks;
      if (o.contentMatch = r[s] || (r[s] = xr.parse(s, this.nodes)), o.inlineContent = o.contentMatch.inlineContent, o.spec.linebreakReplacement) {
        if (this.linebreakReplacement)
          throw new RangeError("Multiple linebreak nodes defined");
        if (!o.isInline || !o.isLeaf)
          throw new RangeError("Linebreak replacement nodes must be inline leaf nodes");
        this.linebreakReplacement = o;
      }
      o.markSet = a == "_" ? null : a ? Ia(this, a.split(" ")) : a == "" || !o.inlineContent ? [] : null;
    }
    for (let i in this.marks) {
      let o = this.marks[i], s = o.spec.excludes;
      o.excluded = s == null ? [o] : s == "" ? [] : Ia(this, s.split(" "));
    }
    this.nodeFromJSON = (i) => Yr.fromJSON(this, i), this.markFromJSON = (i) => At.fromJSON(this, i), this.topNodeType = this.nodes[this.spec.topNode || "doc"], this.cached.wrappings = /* @__PURE__ */ Object.create(null);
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
    else if (e instanceof wo) {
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
    return new xo(r, r.defaultAttrs, e, At.setFrom(t));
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
function Ia(n, e) {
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
function Ph(n) {
  return n.tag != null;
}
function zh(n) {
  return n.style != null;
}
class Ur {
  /**
  Create a parser that targets the given schema, using the given
  parsing rules.
  */
  constructor(e, t) {
    this.schema = e, this.rules = t, this.tags = [], this.styles = [];
    let r = this.matchedStyles = [];
    t.forEach((i) => {
      if (Ph(i))
        this.tags.push(i);
      else if (zh(i)) {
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
    let r = new $a(this, t, !1);
    return r.addAll(e, At.none, t.from, t.to), r.finish();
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
    let r = new $a(this, t, !0);
    return r.addAll(e, At.none, t.from, t.to), Ce.maxOpen(r.finish());
  }
  /**
  @internal
  */
  matchTag(e, t, r) {
    for (let i = r ? this.tags.indexOf(r) + 1 : 0; i < this.tags.length; i++) {
      let o = this.tags[i];
      if (Bh(e, o.tag) && (o.namespace === void 0 || e.namespaceURI == o.namespace) && (!o.context || t.matchesContext(o.context))) {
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
        r(s = La(s)), s.mark || s.ignore || s.clearMark || (s.mark = i);
      });
    }
    for (let i in e.nodes) {
      let o = e.nodes[i].spec.parseDOM;
      o && o.forEach((s) => {
        r(s = La(s)), s.node || s.ignore || s.mark || (s.node = i);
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
    return e.cached.domParser || (e.cached.domParser = new Ur(e, Ur.schemaRules(e)));
  }
}
const wc = {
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
}, Oh = {
  head: !0,
  noscript: !0,
  object: !0,
  script: !0,
  style: !0,
  title: !0
}, kc = { ol: !0, ul: !0 }, Ni = 1, ps = 2, bi = 4;
function Da(n, e, t) {
  return e != null ? (e ? Ni : 0) | (e === "full" ? ps : 0) : n && n.whitespace == "pre" ? Ni | ps : t & ~bi;
}
class Qi {
  constructor(e, t, r, i, o, s) {
    this.type = e, this.attrs = t, this.marks = r, this.solid = i, this.options = s, this.content = [], this.activeMarks = At.none, this.match = o || (s & bi ? null : e.contentMatch);
  }
  findWrapping(e) {
    if (!this.match) {
      if (!this.type)
        return [];
      let t = this.type.contentMatch.fillBefore(de.from(e));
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
    if (!(this.options & Ni)) {
      let r = this.content[this.content.length - 1], i;
      if (r && r.isText && (i = /[ \t\r\n\u000c]+$/.exec(r.text))) {
        let o = r;
        r.text.length == i[0].length ? this.content.pop() : this.content[this.content.length - 1] = o.withText(o.text.slice(0, o.text.length - i[0].length));
      }
    }
    let t = de.from(this.content);
    return !e && this.match && (t = t.append(this.match.fillBefore(de.empty, !0))), this.type ? this.type.create(this.attrs, t, this.marks) : t;
  }
  inlineContext(e) {
    return this.type ? this.type.inlineContent : this.content.length ? this.content[0].isInline : e.parentNode && !wc.hasOwnProperty(e.parentNode.nodeName.toLowerCase());
  }
}
class $a {
  constructor(e, t, r) {
    this.parser = e, this.options = t, this.isOpen = r, this.open = 0, this.localPreserveWS = !1;
    let i = t.topNode, o, s = Da(null, t.preserveWhitespace, 0) | (r ? bi : 0);
    i ? o = new Qi(i.type, i.attrs, At.none, !0, t.topMatch || i.type.contentMatch, s) : r ? o = new Qi(null, null, At.none, !0, null, s) : o = new Qi(e.schema.topNodeType, null, At.none, !0, null, s), this.nodes = [o], this.find = t.findPositions, this.needsBlock = !1;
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
    let r = e.nodeValue, i = this.top, o = i.options & ps ? "full" : this.localPreserveWS || (i.options & Ni) > 0, { schema: s } = this.parser;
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
    kc.hasOwnProperty(s) && this.parser.normalizeLists && Fh(e);
    let l = this.options.ruleFromNode && this.options.ruleFromNode(e) || (a = this.parser.matchTag(e, this, r));
    e: if (l ? l.ignore : Oh.hasOwnProperty(s))
      this.findInside(e), this.ignoreFallback(e, t);
    else if (!l || l.skip || l.closeParent) {
      l && l.closeParent ? this.open = Math.max(0, this.open - 1) : l && l.skip.nodeType && (e = l.skip);
      let c, u = this.needsBlock;
      if (wc.hasOwnProperty(s))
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
      let s = At.none;
      for (let a of i.concat(e.marks))
        (o.type ? o.type.allowsMarkType(a.type) : Pa(a.type, e.type)) && (s = a.addToSet(s));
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
    let a = Da(e, o, s.options);
    s.options & bi && s.content.length == 0 && (a |= bi);
    let l = At.none;
    return r = r.filter((c) => (s.type ? s.type.allowsMarkType(c.type) : Pa(c.type, e)) ? (l = c.addToSet(l), !1) : !0), this.nodes.push(new Qi(e, t, l, i, null, a)), this.open++, r;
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
      this.localPreserveWS && (this.nodes[t].options |= Ni);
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
function Fh(n) {
  for (let e = n.firstChild, t = null; e; e = e.nextSibling) {
    let r = e.nodeType == 1 ? e.nodeName.toLowerCase() : null;
    r && kc.hasOwnProperty(r) && t ? (t.appendChild(e), e = t) : r == "li" ? t = e : r && (t = null);
  }
}
function Bh(n, e) {
  return (n.matches || n.msMatchesSelector || n.webkitMatchesSelector || n.mozMatchesSelector).call(n, e);
}
function La(n) {
  let e = {};
  for (let t in n)
    e[t] = n[t];
  return e;
}
function Pa(n, e) {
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
const Sc = 65535, Cc = Math.pow(2, 16);
function Kh(n, e) {
  return n + e * Cc;
}
function za(n) {
  return n & Sc;
}
function Hh(n) {
  return (n - (n & Sc)) / Cc;
}
const Nc = 1, Mc = 2, ao = 4, Ec = 8;
class ms {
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
    return (this.delInfo & Ec) > 0;
  }
  /**
  Tells you whether the token before the mapped position was deleted.
  */
  get deletedBefore() {
    return (this.delInfo & (Nc | ao)) > 0;
  }
  /**
  True when the token after the mapped position was deleted.
  */
  get deletedAfter() {
    return (this.delInfo & (Mc | ao)) > 0;
  }
  /**
  Tells whether any of the steps mapped through deletes across the
  position (including both the token before and after the
  position).
  */
  get deletedAcross() {
    return (this.delInfo & ao) > 0;
  }
}
class mn {
  /**
  Create a position map. The modifications to the document are
  represented as an array of numbers, in which each group of three
  represents a modified chunk as `[start, oldSize, newSize]`.
  */
  constructor(e, t = !1) {
    if (this.ranges = e, this.inverted = t, !e.length && mn.empty)
      return mn.empty;
  }
  /**
  @internal
  */
  recover(e) {
    let t = 0, r = za(e);
    if (!this.inverted)
      for (let i = 0; i < r; i++)
        t += this.ranges[i * 3 + 2] - this.ranges[i * 3 + 1];
    return this.ranges[r * 3] + t + Hh(e);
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
        let m = e == (t < 0 ? l : d) ? null : Kh(a / 3, e - l), g = e == l ? Mc : e == d ? Nc : ao;
        return (t < 0 ? e != l : e != d) && (g |= Ec), new ms(h, g, m);
      }
      i += u - c;
    }
    return r ? e + i : new ms(e + i, 0, null);
  }
  /**
  @internal
  */
  touches(e, t) {
    let r = 0, i = za(t), o = this.inverted ? 2 : 1, s = this.inverted ? 1 : 2;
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
    return new mn(this.ranges, !this.inverted);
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
    return e == 0 ? mn.empty : new mn(e < 0 ? [0, -e, 0] : [0, 0, e]);
  }
}
mn.empty = new mn([]);
class ko {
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
    return new ko(this._maps, this.mirror, e, t);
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
    let e = new ko();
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
    return r ? e : new ms(e, i, null);
  }
}
const Uo = /* @__PURE__ */ Object.create(null);
class on {
  /**
  Get the step map that represents the changes made by this step,
  and which can be used to transform between positions in the old
  and the new document.
  */
  getMap() {
    return mn.empty;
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
    let r = Uo[t.stepType];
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
    if (e in Uo)
      throw new RangeError("Duplicate use of step JSON ID " + e);
    return Uo[e] = t, t.prototype.jsonID = e, t;
  }
}
class Kt {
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
    return new Kt(e, null);
  }
  /**
  Create a failed step result.
  */
  static fail(e) {
    return new Kt(null, e);
  }
  /**
  Call [`Node.replace`](https://prosemirror.net/docs/ref/#model.Node.replace) with the given
  arguments. Create a successful result if it succeeds, and a
  failed one if it throws a `ReplaceError`.
  */
  static fromReplace(e, t, r, i) {
    try {
      return Kt.ok(e.replace(t, r, i));
    } catch (o) {
      if (o instanceof Si)
        return Kt.fail(o.message);
      throw o;
    }
  }
}
function Vs(n, e, t) {
  let r = [];
  for (let i = 0; i < n.childCount; i++) {
    let o = n.child(i);
    o.content.size && (o = o.copy(Vs(o.content, e, o))), o.isInline && (o = e(o, t, i)), r.push(o);
  }
  return de.fromArray(r);
}
class Qn extends on {
  /**
  Create a mark step.
  */
  constructor(e, t, r) {
    super(), this.from = e, this.to = t, this.mark = r;
  }
  apply(e) {
    let t = e.slice(this.from, this.to), r = e.resolve(this.from), i = r.node(r.sharedDepth(this.to)), o = new Ce(Vs(t.content, (s, a) => !s.isAtom || !a.type.allowsMarkType(this.mark.type) ? s : s.mark(this.mark.addToSet(s.marks)), i), t.openStart, t.openEnd);
    return Kt.fromReplace(e, this.from, this.to, o);
  }
  invert() {
    return new Tn(this.from, this.to, this.mark);
  }
  map(e) {
    let t = e.mapResult(this.from, 1), r = e.mapResult(this.to, -1);
    return t.deleted && r.deleted || t.pos >= r.pos ? null : new Qn(t.pos, r.pos, this.mark);
  }
  merge(e) {
    return e instanceof Qn && e.mark.eq(this.mark) && this.from <= e.to && this.to >= e.from ? new Qn(Math.min(this.from, e.from), Math.max(this.to, e.to), this.mark) : null;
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
    return new Qn(t.from, t.to, e.markFromJSON(t.mark));
  }
}
on.jsonID("addMark", Qn);
class Tn extends on {
  /**
  Create a mark-removing step.
  */
  constructor(e, t, r) {
    super(), this.from = e, this.to = t, this.mark = r;
  }
  apply(e) {
    let t = e.slice(this.from, this.to), r = new Ce(Vs(t.content, (i) => i.mark(this.mark.removeFromSet(i.marks)), e), t.openStart, t.openEnd);
    return Kt.fromReplace(e, this.from, this.to, r);
  }
  invert() {
    return new Qn(this.from, this.to, this.mark);
  }
  map(e) {
    let t = e.mapResult(this.from, 1), r = e.mapResult(this.to, -1);
    return t.deleted && r.deleted || t.pos >= r.pos ? null : new Tn(t.pos, r.pos, this.mark);
  }
  merge(e) {
    return e instanceof Tn && e.mark.eq(this.mark) && this.from <= e.to && this.to >= e.from ? new Tn(Math.min(this.from, e.from), Math.max(this.to, e.to), this.mark) : null;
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
    return new Tn(t.from, t.to, e.markFromJSON(t.mark));
  }
}
on.jsonID("removeMark", Tn);
class Zn extends on {
  /**
  Create a node mark step.
  */
  constructor(e, t) {
    super(), this.pos = e, this.mark = t;
  }
  apply(e) {
    let t = e.nodeAt(this.pos);
    if (!t)
      return Kt.fail("No node at mark step's position");
    let r = t.type.create(t.attrs, null, this.mark.addToSet(t.marks));
    return Kt.fromReplace(e, this.pos, this.pos + 1, new Ce(de.from(r), 0, t.isLeaf ? 0 : 1));
  }
  invert(e) {
    let t = e.nodeAt(this.pos);
    if (t) {
      let r = this.mark.addToSet(t.marks);
      if (r.length == t.marks.length) {
        for (let i = 0; i < t.marks.length; i++)
          if (!t.marks[i].isInSet(r))
            return new Zn(this.pos, t.marks[i]);
        return new Zn(this.pos, this.mark);
      }
    }
    return new wr(this.pos, this.mark);
  }
  map(e) {
    let t = e.mapResult(this.pos, 1);
    return t.deletedAfter ? null : new Zn(t.pos, this.mark);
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
    return new Zn(t.pos, e.markFromJSON(t.mark));
  }
}
on.jsonID("addNodeMark", Zn);
class wr extends on {
  /**
  Create a mark-removing step.
  */
  constructor(e, t) {
    super(), this.pos = e, this.mark = t;
  }
  apply(e) {
    let t = e.nodeAt(this.pos);
    if (!t)
      return Kt.fail("No node at mark step's position");
    let r = t.type.create(t.attrs, null, this.mark.removeFromSet(t.marks));
    return Kt.fromReplace(e, this.pos, this.pos + 1, new Ce(de.from(r), 0, t.isLeaf ? 0 : 1));
  }
  invert(e) {
    let t = e.nodeAt(this.pos);
    return !t || !this.mark.isInSet(t.marks) ? this : new Zn(this.pos, this.mark);
  }
  map(e) {
    let t = e.mapResult(this.pos, 1);
    return t.deletedAfter ? null : new wr(t.pos, this.mark);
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
    return new wr(t.pos, e.markFromJSON(t.mark));
  }
}
on.jsonID("removeNodeMark", wr);
class Bt extends on {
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
    return this.structure && gs(e, this.from, this.to) ? Kt.fail("Structure replace would overwrite content") : Kt.fromReplace(e, this.from, this.to, this.slice);
  }
  getMap() {
    return new mn([this.from, this.to - this.from, this.slice.size]);
  }
  invert(e) {
    return new Bt(this.from, this.from + this.slice.size, e.slice(this.from, this.to));
  }
  map(e) {
    let t = e.mapResult(this.to, -1), r = this.from == this.to && Bt.MAP_BIAS < 0 ? t : e.mapResult(this.from, 1);
    return r.deletedAcross && t.deletedAcross ? null : new Bt(r.pos, Math.max(r.pos, t.pos), this.slice, this.structure);
  }
  merge(e) {
    if (!(e instanceof Bt) || e.structure || this.structure)
      return null;
    if (this.from + this.slice.size == e.from && !this.slice.openEnd && !e.slice.openStart) {
      let t = this.slice.size + e.slice.size == 0 ? Ce.empty : new Ce(this.slice.content.append(e.slice.content), this.slice.openStart, e.slice.openEnd);
      return new Bt(this.from, this.to + (e.to - e.from), t, this.structure);
    } else if (e.to == this.from && !this.slice.openStart && !e.slice.openEnd) {
      let t = this.slice.size + e.slice.size == 0 ? Ce.empty : new Ce(e.slice.content.append(this.slice.content), e.slice.openStart, this.slice.openEnd);
      return new Bt(e.from, this.to, t, this.structure);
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
    return new Bt(t.from, t.to, Ce.fromJSON(e, t.slice), !!t.structure);
  }
}
Bt.MAP_BIAS = 1;
on.jsonID("replace", Bt);
class qt extends on {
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
    if (this.structure && (gs(e, this.from, this.gapFrom) || gs(e, this.gapTo, this.to)))
      return Kt.fail("Structure gap-replace would overwrite content");
    let t = e.slice(this.gapFrom, this.gapTo);
    if (t.openStart || t.openEnd)
      return Kt.fail("Gap is not a flat range");
    let r = this.slice.insertAt(this.insert, t.content);
    return r ? Kt.fromReplace(e, this.from, this.to, r) : Kt.fail("Content does not fit in gap");
  }
  getMap() {
    return new mn([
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
    return new qt(this.from, this.from + this.slice.size + t, this.from + this.insert, this.from + this.insert + t, e.slice(this.from, this.to).removeBetween(this.gapFrom - this.from, this.gapTo - this.from), this.gapFrom - this.from, this.structure);
  }
  map(e) {
    let t = e.mapResult(this.from, 1), r = e.mapResult(this.to, -1), i = this.from == this.gapFrom ? t.pos : e.map(this.gapFrom, -1), o = this.to == this.gapTo ? r.pos : e.map(this.gapTo, 1);
    return t.deletedAcross && r.deletedAcross || i < t.pos || o > r.pos ? null : new qt(t.pos, r.pos, i, o, this.slice, this.insert, this.structure);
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
    return new qt(t.from, t.to, t.gapFrom, t.gapTo, Ce.fromJSON(e, t.slice), t.insert, !!t.structure);
  }
}
on.jsonID("replaceAround", qt);
function gs(n, e, t) {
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
function _h(n, e, t, r) {
  let i = [], o = [], s, a;
  n.doc.nodesBetween(e, t, (l, c, u) => {
    if (!l.isInline)
      return;
    let d = l.marks;
    if (!r.isInSet(d) && u.type.allowsMarkType(r.type)) {
      let f = Math.max(c, e), h = Math.min(c + l.nodeSize, t), m = r.addToSet(d);
      for (let g = 0; g < d.length; g++)
        d[g].isInSet(m) || (s && s.to == f && s.mark.eq(d[g]) ? s.to = h : i.push(s = new Tn(f, h, d[g])));
      a && a.to == f ? a.to = h : o.push(a = new Qn(f, h, r));
    }
  }), i.forEach((l) => n.step(l)), o.forEach((l) => n.step(l));
}
function jh(n, e, t, r) {
  let i = [], o = 0;
  n.doc.nodesBetween(e, t, (s, a) => {
    if (!s.isInline)
      return;
    o++;
    let l = null;
    if (r instanceof zo) {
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
  }), i.forEach((s) => n.step(new Tn(s.from, s.to, s.style)));
}
function Ys(n, e, t, r = t.contentMatch, i = !0) {
  let o = n.doc.nodeAt(e), s = [], a = e + 1;
  for (let l = 0; l < o.childCount; l++) {
    let c = o.child(l), u = a + c.nodeSize, d = r.matchType(c.type);
    if (!d)
      s.push(new Bt(a, u, Ce.empty));
    else {
      r = d;
      for (let f = 0; f < c.marks.length; f++)
        t.allowsMarkType(c.marks[f].type) || n.step(new Tn(a, u, c.marks[f]));
      if (i && c.isText && t.whitespace != "pre") {
        let f, h = /\r?\n|\r/g, m;
        for (; f = h.exec(c.text); )
          m || (m = new Ce(de.from(t.schema.text(" ", t.allowedMarks(c.marks))), 0, 0)), s.push(new Bt(a + f.index, a + f.index + f[0].length, m));
      }
    }
    a = u;
  }
  if (!r.validEnd) {
    let l = r.fillBefore(de.empty, !0);
    n.replace(a, a, new Ce(l, 0, 0));
  }
  for (let l = s.length - 1; l >= 0; l--)
    n.step(s[l]);
}
function Wh(n, e, t) {
  return (e == 0 || n.canReplace(e, n.childCount)) && (t == n.childCount || n.canReplace(0, t));
}
function li(n) {
  let t = n.parent.content.cutByIndex(n.startIndex, n.endIndex);
  for (let r = n.depth, i = 0, o = 0; ; --r) {
    let s = n.$from.node(r), a = n.$from.index(r) + i, l = n.$to.indexAfter(r) - o;
    if (r < n.depth && s.canReplace(a, l, t))
      return r;
    if (r == 0 || s.type.spec.isolating || !Wh(s, a, l))
      break;
    a && (i = 1), l < s.childCount && (o = 1);
  }
  return null;
}
function qh(n, e, t) {
  let { $from: r, $to: i, depth: o } = e, s = r.before(o + 1), a = i.after(o + 1), l = s, c = a, u = de.empty, d = 0;
  for (let m = o, g = !1; m > t; m--)
    g || r.index(m) > 0 ? (g = !0, u = de.from(r.node(m).copy(u)), d++) : l--;
  let f = de.empty, h = 0;
  for (let m = o, g = !1; m > t; m--)
    g || i.after(m + 1) < i.end(m) ? (g = !0, f = de.from(i.node(m).copy(f)), h++) : c++;
  n.step(new qt(l, c, s, a, new Ce(u.append(f), d, h), u.size - d, !0));
}
function Tc(n, e, t = null, r = n) {
  let i = Vh(n, e), o = i && Yh(r, e);
  return o ? i.map(Oa).concat({ type: e, attrs: t }).concat(o.map(Oa)) : null;
}
function Oa(n) {
  return { type: n, attrs: null };
}
function Vh(n, e) {
  let { parent: t, startIndex: r, endIndex: i } = n, o = t.contentMatchAt(r).findWrapping(e);
  if (!o)
    return null;
  let s = o.length ? o[0] : e;
  return t.canReplaceWith(r, i, s) ? o : null;
}
function Yh(n, e) {
  let { parent: t, startIndex: r, endIndex: i } = n, o = t.child(r), s = e.contentMatch.findWrapping(o.type);
  if (!s)
    return null;
  let l = (s.length ? s[s.length - 1] : e).contentMatch;
  for (let c = r; l && c < i; c++)
    l = l.matchType(t.child(c).type);
  return !l || !l.validEnd ? null : s;
}
function Uh(n, e, t) {
  let r = de.empty;
  for (let s = t.length - 1; s >= 0; s--) {
    if (r.size) {
      let a = t[s].type.contentMatch.matchFragment(r);
      if (!a || !a.validEnd)
        throw new RangeError("Wrapper type given to Transform.wrap does not form valid content of its parent wrapper");
    }
    r = de.from(t[s].type.create(t[s].attrs, r));
  }
  let i = e.start, o = e.end;
  n.step(new qt(i, o, i, o, new Ce(r, 0, 0), t.length, !0));
}
function Gh(n, e, t, r, i) {
  if (!r.isTextblock)
    throw new RangeError("Type given to setBlockType should be a textblock");
  let o = n.steps.length;
  n.doc.nodesBetween(e, t, (s, a) => {
    let l = typeof i == "function" ? i(s) : i;
    if (s.isTextblock && !s.hasMarkup(r, l) && Jh(n.doc, n.mapping.slice(o).map(a), r)) {
      let c = null;
      if (r.schema.linebreakReplacement) {
        let h = r.whitespace == "pre", m = !!r.contentMatch.matchType(r.schema.linebreakReplacement);
        h && !m ? c = !1 : !h && m && (c = !0);
      }
      c === !1 && Rc(n, s, a, o), Ys(n, n.mapping.slice(o).map(a, 1), r, void 0, c === null);
      let u = n.mapping.slice(o), d = u.map(a, 1), f = u.map(a + s.nodeSize, 1);
      return n.step(new qt(d, f, d + 1, f - 1, new Ce(de.from(r.create(l, null, s.marks)), 0, 0), 1, !0)), c === !0 && Ac(n, s, a, o), !1;
    }
  });
}
function Ac(n, e, t, r) {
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
function Rc(n, e, t, r) {
  e.forEach((i, o) => {
    if (i.type == i.type.schema.linebreakReplacement) {
      let s = n.mapping.slice(r).map(t + 1 + o);
      n.replaceWith(s, s + 1, e.type.schema.text(`
`));
    }
  });
}
function Jh(n, e, t) {
  let r = n.resolve(e), i = r.index();
  return r.parent.canReplaceWith(i, i + 1, t);
}
function Xh(n, e, t, r, i) {
  let o = n.doc.nodeAt(e);
  if (!o)
    throw new RangeError("No node at given position");
  t || (t = o.type);
  let s = t.create(r, null, i || o.marks);
  if (o.isLeaf)
    return n.replaceWith(e, e + o.nodeSize, s);
  if (!t.validContent(o.content))
    throw new RangeError("Invalid content for node type " + t.name);
  n.step(new qt(e, e + o.nodeSize, e + 1, e + o.nodeSize - 1, new Ce(de.from(s), 0, 0), 1, !0));
}
function jn(n, e, t = 1, r) {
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
function Qh(n, e, t = 1, r) {
  let i = n.doc.resolve(e), o = de.empty, s = de.empty;
  for (let a = i.depth, l = i.depth - t, c = t - 1; a > l; a--, c--) {
    o = de.from(i.node(a).copy(o));
    let u = r && r[c];
    s = de.from(u ? u.type.create(u.attrs, s) : i.node(a).copy(s));
  }
  n.step(new Bt(e, e, new Ce(o.append(s), t, t), !0));
}
function Nr(n, e) {
  let t = n.resolve(e), r = t.index();
  return Ic(t.nodeBefore, t.nodeAfter) && t.parent.canReplace(r, r + 1);
}
function Zh(n, e) {
  e.content.size || n.type.compatibleContent(e.type);
  let t = n.contentMatchAt(n.childCount), { linebreakReplacement: r } = n.type.schema;
  for (let i = 0; i < e.childCount; i++) {
    let o = e.child(i), s = o.type == r ? n.type.schema.nodes.text : o.type;
    if (t = t.matchType(s), !t || !n.type.allowsMarks(o.marks))
      return !1;
  }
  return t.validEnd;
}
function Ic(n, e) {
  return !!(n && e && !n.isLeaf && Zh(n, e));
}
function Oo(n, e, t = -1) {
  let r = n.resolve(e);
  for (let i = r.depth; ; i--) {
    let o, s, a = r.index(i);
    if (i == r.depth ? (o = r.nodeBefore, s = r.nodeAfter) : t > 0 ? (o = r.node(i + 1), a++, s = r.node(i).maybeChild(a)) : (o = r.node(i).maybeChild(a - 1), s = r.node(i + 1)), o && !o.isTextblock && Ic(o, s) && r.node(i).canReplace(a, a + 1))
      return e;
    if (i == 0)
      break;
    e = t < 0 ? r.before(i) : r.after(i);
  }
}
function ep(n, e, t) {
  let r = null, { linebreakReplacement: i } = n.doc.type.schema, o = n.doc.resolve(e - t), s = o.node().type;
  if (i && s.inlineContent) {
    let u = s.whitespace == "pre", d = !!s.contentMatch.matchType(i);
    u && !d ? r = !1 : !u && d && (r = !0);
  }
  let a = n.steps.length;
  if (r === !1) {
    let u = n.doc.resolve(e + t);
    Rc(n, u.node(), u.before(), a);
  }
  s.inlineContent && Ys(n, e + t - 1, s, o.node().contentMatchAt(o.index()), r == null);
  let l = n.mapping.slice(a), c = l.map(e - t);
  if (n.step(new Bt(c, l.map(e + t, -1), Ce.empty, !0)), r === !0) {
    let u = n.doc.resolve(c);
    Ac(n, u.node(), u.before(), n.steps.length);
  }
  return n;
}
function tp(n, e, t) {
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
function Fo(n, e, t = e, r = Ce.empty) {
  if (e == t && !r.size)
    return null;
  let i = n.resolve(e), o = n.resolve(t);
  return Dc(i, o, r) ? new Bt(e, t, r) : new np(i, o, r).fit();
}
function Dc(n, e, t) {
  return !t.openStart && !t.openEnd && n.start() == e.start() && n.parent.canReplace(n.index(), e.index(), t.content);
}
class np {
  constructor(e, t, r) {
    this.$from = e, this.$to = t, this.unplaced = r, this.frontier = [], this.placed = de.empty;
    for (let i = 0; i <= e.depth; i++) {
      let o = e.node(i);
      this.frontier.push({
        type: o.type,
        match: o.contentMatchAt(e.indexAfter(i))
      });
    }
    for (let i = e.depth; i > 0; i--)
      this.placed = de.from(e.node(i).copy(this.placed));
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
    let l = new Ce(o, s, a);
    return e > -1 ? new qt(r.pos, e, this.$to.pos, this.$to.end(), l, t) : l.size || r.pos != this.$to.pos ? new Bt(r.pos, i.pos, l) : null;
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
        r ? (o = Go(this.unplaced.content, r - 1).firstChild, i = o.content) : i = this.unplaced.content;
        let s = i.firstChild;
        for (let a = this.depth; a >= 0; a--) {
          let { type: l, match: c } = this.frontier[a], u, d = null;
          if (t == 1 && (s ? c.matchType(s.type) || (d = c.fillBefore(de.from(s), !1)) : o && l.compatibleContent(o.type)))
            return { sliceDepth: r, frontierDepth: a, parent: o, inject: d };
          if (t == 2 && s && (u = c.findWrapping(s.type)))
            return { sliceDepth: r, frontierDepth: a, parent: o, wrap: u };
          if (o && c.matchType(o.type))
            break;
        }
      }
  }
  openMore() {
    let { content: e, openStart: t, openEnd: r } = this.unplaced, i = Go(e, t);
    return !i.childCount || i.firstChild.isLeaf ? !1 : (this.unplaced = new Ce(e, t + 1, Math.max(r, i.size + t >= e.size - r ? t + 1 : 0)), !0);
  }
  dropNode() {
    let { content: e, openStart: t, openEnd: r } = this.unplaced, i = Go(e, t);
    if (i.childCount <= 1 && t > 0) {
      let o = e.size - t <= t + i.size;
      this.unplaced = new Ce(mi(e, t - 1, 1), t - 1, o ? t - 1 : r);
    } else
      this.unplaced = new Ce(mi(e, t, 1), t, r);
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
      c++, (c > 1 || l == 0 || g.content.size) && (d = v, u.push($c(g.mark(f.allowedMarks(g.marks)), c == 1 ? l : 0, c == a.childCount ? h : -1)));
    }
    let m = c == a.childCount;
    m || (h = -1), this.placed = gi(this.placed, t, de.from(u)), this.frontier[t].match = d, m && h < 0 && r && r.type == this.frontier[this.depth].type && this.frontier.length > 1 && this.closeFrontierNode();
    for (let g = 0, v = a; g < h; g++) {
      let y = v.lastChild;
      this.frontier.push({ type: y.type, match: y.contentMatchAt(y.childCount) }), v = y.content;
    }
    this.unplaced = m ? e == 0 ? Ce.empty : new Ce(mi(s.content, e - 1, 1), e - 1, h < 0 ? s.openEnd : e - 1) : new Ce(mi(s.content, e, c), s.openStart, s.openEnd);
  }
  mustMoveInline() {
    if (!this.$to.parent.isTextblock)
      return -1;
    let e = this.frontier[this.depth], t;
    if (!e.type.isTextblock || !Jo(this.$to, this.$to.depth, e.type, e.match, !1) || this.$to.depth == this.depth && (t = this.findCloseLevel(this.$to)) && t.depth == this.depth)
      return -1;
    let { depth: r } = this.$to, i = this.$to.after(r);
    for (; r > 1 && i == this.$to.end(--r); )
      ++i;
    return i;
  }
  findCloseLevel(e) {
    e: for (let t = Math.min(this.depth, e.depth); t >= 0; t--) {
      let { match: r, type: i } = this.frontier[t], o = t < e.depth && e.end(t + 1) == e.pos + (e.depth - (t + 1)), s = Jo(e, t, i, r, o);
      if (s) {
        for (let a = t - 1; a >= 0; a--) {
          let { match: l, type: c } = this.frontier[a], u = Jo(e, a, c, l, !0);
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
    t.fit.childCount && (this.placed = gi(this.placed, t.depth, t.fit)), e = t.move;
    for (let r = t.depth + 1; r <= e.depth; r++) {
      let i = e.node(r), o = i.type.contentMatch.fillBefore(i.content, !0, e.index(r));
      this.openFrontierNode(i.type, i.attrs, o);
    }
    return e;
  }
  openFrontierNode(e, t = null, r) {
    let i = this.frontier[this.depth];
    i.match = i.match.matchType(e), this.placed = gi(this.placed, this.depth, de.from(e.create(t, r))), this.frontier.push({ type: e, match: e.contentMatch });
  }
  closeFrontierNode() {
    let t = this.frontier.pop().match.fillBefore(de.empty, !0);
    t.childCount && (this.placed = gi(this.placed, this.frontier.length, t));
  }
}
function mi(n, e, t) {
  return e == 0 ? n.cutByIndex(t, n.childCount) : n.replaceChild(0, n.firstChild.copy(mi(n.firstChild.content, e - 1, t)));
}
function gi(n, e, t) {
  return e == 0 ? n.append(t) : n.replaceChild(n.childCount - 1, n.lastChild.copy(gi(n.lastChild.content, e - 1, t)));
}
function Go(n, e) {
  for (let t = 0; t < e; t++)
    n = n.firstChild.content;
  return n;
}
function $c(n, e, t) {
  if (e <= 0)
    return n;
  let r = n.content;
  return e > 1 && (r = r.replaceChild(0, $c(r.firstChild, e - 1, r.childCount == 1 ? t - 1 : 0))), e > 0 && (r = n.type.contentMatch.fillBefore(r).append(r), t <= 0 && (r = r.append(n.type.contentMatch.matchFragment(r).fillBefore(de.empty, !0)))), n.copy(r);
}
function Jo(n, e, t, r, i) {
  let o = n.node(e), s = i ? n.indexAfter(e) : n.index(e);
  if (s == o.childCount && !t.compatibleContent(o.type))
    return null;
  let a = r.fillBefore(o.content, !0, s);
  return a && !rp(t, o.content, s) ? a : null;
}
function rp(n, e, t) {
  for (let r = t; r < e.childCount; r++)
    if (!n.allowsMarks(e.child(r).marks))
      return !0;
  return !1;
}
function ip(n) {
  return n.spec.defining || n.spec.definingForContent;
}
function op(n, e, t, r) {
  if (!r.size)
    return n.deleteRange(e, t);
  let i = n.doc.resolve(e), o = n.doc.resolve(t);
  if (Dc(i, o, r))
    return n.step(new Bt(e, t, r));
  let s = Pc(i, o);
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
    let h = c[f], m = ip(h.type);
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
        let x = i.node(v - 1), C = i.index(v - 1);
        if (x.canReplaceWith(C, C, m.type, m.marks))
          return n.replace(i.before(v), y ? o.after(v) : t, new Ce(Lc(r.content, 0, r.openStart, h), h, r.openEnd));
      }
  }
  let d = n.steps.length;
  for (let f = s.length - 1; f >= 0 && (n.replace(e, t, r), !(n.steps.length > d)); f--) {
    let h = s[f];
    h < 0 || (e = i.before(h), t = o.after(h));
  }
}
function Lc(n, e, t, r, i) {
  if (e < t) {
    let o = n.firstChild;
    n = n.replaceChild(0, o.copy(Lc(o.content, e + 1, t, r, o)));
  }
  if (e > r) {
    let o = i.contentMatchAt(0), s = o.fillBefore(n).append(n);
    n = s.append(o.matchFragment(s).fillBefore(de.empty, !0));
  }
  return n;
}
function sp(n, e, t, r) {
  if (!r.isInline && e == t && n.doc.resolve(e).parent.content.size) {
    let i = tp(n.doc, e, r.type);
    i != null && (e = t = i);
  }
  n.replaceRange(e, t, new Ce(de.from(r), 0, 0));
}
function ap(n, e, t) {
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
  let o = Pc(r, i);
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
function Pc(n, e) {
  let t = [], r = Math.min(n.depth, e.depth);
  for (let i = r; i >= 0; i--) {
    let o = n.start(i);
    if (o < n.pos - (n.depth - i) || e.end(i) > e.pos + (e.depth - i) || n.node(i).type.spec.isolating || e.node(i).type.spec.isolating)
      break;
    (o == e.start(i) || i == n.depth && i == e.depth && n.parent.inlineContent && e.parent.inlineContent && i && e.start(i - 1) == o - 1) && t.push(i);
  }
  return t;
}
class Gr extends on {
  /**
  Construct an attribute step.
  */
  constructor(e, t, r) {
    super(), this.pos = e, this.attr = t, this.value = r;
  }
  apply(e) {
    let t = e.nodeAt(this.pos);
    if (!t)
      return Kt.fail("No node at attribute step's position");
    let r = /* @__PURE__ */ Object.create(null);
    for (let o in t.attrs)
      r[o] = t.attrs[o];
    r[this.attr] = this.value;
    let i = t.type.create(r, null, t.marks);
    return Kt.fromReplace(e, this.pos, this.pos + 1, new Ce(de.from(i), 0, t.isLeaf ? 0 : 1));
  }
  getMap() {
    return mn.empty;
  }
  invert(e) {
    return new Gr(this.pos, this.attr, e.nodeAt(this.pos).attrs[this.attr]);
  }
  map(e) {
    let t = e.mapResult(this.pos, 1);
    return t.deletedAfter ? null : new Gr(t.pos, this.attr, this.value);
  }
  toJSON() {
    return { stepType: "attr", pos: this.pos, attr: this.attr, value: this.value };
  }
  static fromJSON(e, t) {
    if (typeof t.pos != "number" || typeof t.attr != "string")
      throw new RangeError("Invalid input for AttrStep.fromJSON");
    return new Gr(t.pos, t.attr, t.value);
  }
}
on.jsonID("attr", Gr);
class Mi extends on {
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
    return Kt.ok(r);
  }
  getMap() {
    return mn.empty;
  }
  invert(e) {
    return new Mi(this.attr, e.attrs[this.attr]);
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
    return new Mi(t.attr, t.value);
  }
}
on.jsonID("docAttr", Mi);
let ei = class extends Error {
};
ei = function n(e) {
  let t = Error.call(this, e);
  return t.__proto__ = n.prototype, t;
};
ei.prototype = Object.create(Error.prototype);
ei.prototype.constructor = ei;
ei.prototype.name = "TransformError";
class lp {
  /**
  Create a transform that starts with the given document.
  */
  constructor(e) {
    this.doc = e, this.steps = [], this.docs = [], this.mapping = new ko();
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
      throw new ei(t.failed);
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
  replace(e, t = e, r = Ce.empty) {
    let i = Fo(this.doc, e, t, r);
    return i && this.step(i), this;
  }
  /**
  Replace the given range with the given content, which may be a
  fragment, node, or array of nodes.
  */
  replaceWith(e, t, r) {
    return this.replace(e, t, new Ce(de.from(r), 0, 0));
  }
  /**
  Delete the content between the given positions.
  */
  delete(e, t) {
    return this.replace(e, t, Ce.empty);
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
    return op(this, e, t, r), this;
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
    return sp(this, e, t, r), this;
  }
  /**
  Delete the given range, expanding it to cover fully covered
  parent nodes until a valid replace is found.
  */
  deleteRange(e, t) {
    return ap(this, e, t), this;
  }
  /**
  Split the content in the given range off from its parent, if there
  is sibling content before or after it, and move it up the tree to
  the depth specified by `target`. You'll probably want to use
  [`liftTarget`](https://prosemirror.net/docs/ref/#transform.liftTarget) to compute `target`, to make
  sure the lift is valid.
  */
  lift(e, t) {
    return qh(this, e, t), this;
  }
  /**
  Join the blocks around the given position. If depth is 2, their
  last and first siblings are also joined, and so on.
  */
  join(e, t = 1) {
    return ep(this, e, t), this;
  }
  /**
  Wrap the given [range](https://prosemirror.net/docs/ref/#model.NodeRange) in the given set of wrappers.
  The wrappers are assumed to be valid in this position, and should
  probably be computed with [`findWrapping`](https://prosemirror.net/docs/ref/#transform.findWrapping).
  */
  wrap(e, t) {
    return Uh(this, e, t), this;
  }
  /**
  Set the type of all textblocks (partly) between `from` and `to` to
  the given node type with the given attributes.
  */
  setBlockType(e, t = e, r, i = null) {
    return Gh(this, e, t, r, i), this;
  }
  /**
  Change the type, attributes, and/or marks of the node at `pos`.
  When `type` isn't given, the existing node type is preserved,
  */
  setNodeMarkup(e, t, r = null, i) {
    return Xh(this, e, t, r, i), this;
  }
  /**
  Set a single attribute on a given node to a new value.
  The `pos` addresses the document content. Use `setDocAttribute`
  to set attributes on the document itself.
  */
  setNodeAttribute(e, t, r) {
    return this.step(new Gr(e, t, r)), this;
  }
  /**
  Set a single attribute on the document to a new value.
  */
  setDocAttribute(e, t) {
    return this.step(new Mi(e, t)), this;
  }
  /**
  Add a mark to the node at position `pos`.
  */
  addNodeMark(e, t) {
    return this.step(new Zn(e, t)), this;
  }
  /**
  Remove a mark (or all marks of the given type) from the node at
  position `pos`.
  */
  removeNodeMark(e, t) {
    let r = this.doc.nodeAt(e);
    if (!r)
      throw new RangeError("No node at position " + e);
    if (t instanceof At)
      t.isInSet(r.marks) && this.step(new wr(e, t));
    else {
      let i = r.marks, o, s = [];
      for (; o = t.isInSet(i); )
        s.push(new wr(e, o)), i = o.removeFromSet(i);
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
    return Qh(this, e, t, r), this;
  }
  /**
  Add the given mark to the inline content between `from` and `to`.
  */
  addMark(e, t, r) {
    return _h(this, e, t, r), this;
  }
  /**
  Remove marks from inline nodes between `from` and `to`. When
  `mark` is a single mark, remove precisely that mark. When it is
  a mark type, remove all marks of that type. When it is null,
  remove all marks of any type.
  */
  removeMark(e, t, r) {
    return jh(this, e, t, r), this;
  }
  /**
  Removes all marks and nodes from the content of the node at
  `pos` that don't match the given new parent node type. Accepts
  an optional starting [content match](https://prosemirror.net/docs/ref/#model.ContentMatch) as
  third argument.
  */
  clearIncompatible(e, t, r) {
    return Ys(this, e, t, r), this;
  }
}
const Xo = /* @__PURE__ */ Object.create(null);
class It {
  /**
  Initialize a selection with the head and anchor and ranges. If no
  ranges are given, constructs a single range across `$anchor` and
  `$head`.
  */
  constructor(e, t, r) {
    this.$anchor = e, this.$head = t, this.ranges = r || [new cp(e.min(t), e.max(t))];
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
  replace(e, t = Ce.empty) {
    let r = t.content.lastChild, i = null;
    for (let a = 0; a < t.openEnd; a++)
      i = r, r = r.lastChild;
    let o = e.steps.length, s = this.ranges;
    for (let a = 0; a < s.length; a++) {
      let { $from: l, $to: c } = s[a], u = e.mapping.slice(o);
      e.replaceRange(u.map(l.pos), u.map(c.pos), a ? Ce.empty : t), a == 0 && Ka(e, o, (r ? r.isInline : i && i.isTextblock) ? -1 : 1);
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
      o ? e.deleteRange(c, u) : (e.replaceRangeWith(c, u, t), Ka(e, r, t.isInline ? -1 : 1));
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
    let i = e.parent.inlineContent ? new fn(e) : Or(e.node(0), e.parent, e.pos, e.index(), t, r);
    if (i)
      return i;
    for (let o = e.depth - 1; o >= 0; o--) {
      let s = t < 0 ? Or(e.node(0), e.node(o), e.before(o + 1), e.index(o), t, r) : Or(e.node(0), e.node(o), e.after(o + 1), e.index(o) + 1, t, r);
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
    return this.findFrom(e, t) || this.findFrom(e, -t) || new Rn(e.node(0));
  }
  /**
  Find the cursor or leaf node selection closest to the start of
  the given document. Will return an
  [`AllSelection`](https://prosemirror.net/docs/ref/#state.AllSelection) if no valid position
  exists.
  */
  static atStart(e) {
    return Or(e, e, 0, 0, 1) || new Rn(e);
  }
  /**
  Find the cursor or leaf node selection closest to the end of the
  given document.
  */
  static atEnd(e) {
    return Or(e, e, e.content.size, e.childCount, -1) || new Rn(e);
  }
  /**
  Deserialize the JSON representation of a selection. Must be
  implemented for custom classes (as a static class method).
  */
  static fromJSON(e, t) {
    if (!t || !t.type)
      throw new RangeError("Invalid input for Selection.fromJSON");
    let r = Xo[t.type];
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
    if (e in Xo)
      throw new RangeError("Duplicate use of selection JSON ID " + e);
    return Xo[e] = t, t.prototype.jsonID = e, t;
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
    return fn.between(this.$anchor, this.$head).getBookmark();
  }
}
It.prototype.visible = !0;
class cp {
  /**
  Create a range.
  */
  constructor(e, t) {
    this.$from = e, this.$to = t;
  }
}
let Fa = !1;
function Ba(n) {
  !Fa && !n.parent.inlineContent && (Fa = !0, console.warn("TextSelection endpoint not pointing into a node with inline content (" + n.parent.type.name + ")"));
}
class fn extends It {
  /**
  Construct a text selection between the given points.
  */
  constructor(e, t = e) {
    Ba(e), Ba(t), super(e, t);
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
      return It.near(r);
    let i = e.resolve(t.map(this.anchor));
    return new fn(i.parent.inlineContent ? i : r, r);
  }
  replace(e, t = Ce.empty) {
    if (super.replace(e, t), t == Ce.empty) {
      let r = this.$from.marksAcross(this.$to);
      r && e.ensureMarks(r);
    }
  }
  eq(e) {
    return e instanceof fn && e.anchor == this.anchor && e.head == this.head;
  }
  getBookmark() {
    return new Bo(this.anchor, this.head);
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
    return new fn(e.resolve(t.anchor), e.resolve(t.head));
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
      let o = It.findFrom(t, r, !0) || It.findFrom(t, -r, !0);
      if (o)
        t = o.$head;
      else
        return It.near(t, r);
    }
    return e.parent.inlineContent || (i == 0 ? e = t : (e = (It.findFrom(e, -r, !0) || It.findFrom(e, r, !0)).$anchor, e.pos < t.pos != i < 0 && (e = t))), new fn(e, t);
  }
}
It.jsonID("text", fn);
class Bo {
  constructor(e, t) {
    this.anchor = e, this.head = t;
  }
  map(e) {
    return new Bo(e.map(this.anchor), e.map(this.head));
  }
  resolve(e) {
    return fn.between(e.resolve(this.anchor), e.resolve(this.head));
  }
}
class Rt extends It {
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
    return r ? It.near(o) : new Rt(o);
  }
  content() {
    return new Ce(de.from(this.node), 0, 0);
  }
  eq(e) {
    return e instanceof Rt && e.anchor == this.anchor;
  }
  toJSON() {
    return { type: "node", anchor: this.anchor };
  }
  getBookmark() {
    return new Us(this.anchor);
  }
  /**
  @internal
  */
  static fromJSON(e, t) {
    if (typeof t.anchor != "number")
      throw new RangeError("Invalid input for NodeSelection.fromJSON");
    return new Rt(e.resolve(t.anchor));
  }
  /**
  Create a node selection from non-resolved positions.
  */
  static create(e, t) {
    return new Rt(e.resolve(t));
  }
  /**
  Determines whether the given node may be selected as a node
  selection.
  */
  static isSelectable(e) {
    return !e.isText && e.type.spec.selectable !== !1;
  }
}
Rt.prototype.visible = !1;
It.jsonID("node", Rt);
class Us {
  constructor(e) {
    this.anchor = e;
  }
  map(e) {
    let { deleted: t, pos: r } = e.mapResult(this.anchor);
    return t ? new Bo(r, r) : new Us(r);
  }
  resolve(e) {
    let t = e.resolve(this.anchor), r = t.nodeAfter;
    return r && Rt.isSelectable(r) ? new Rt(t) : It.near(t);
  }
}
class Rn extends It {
  /**
  Create an all-selection over the given document.
  */
  constructor(e) {
    super(e.resolve(0), e.resolve(e.content.size));
  }
  replace(e, t = Ce.empty) {
    if (t == Ce.empty) {
      e.delete(0, e.doc.content.size);
      let r = It.atStart(e.doc);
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
    return new Rn(e);
  }
  map(e) {
    return new Rn(e);
  }
  eq(e) {
    return e instanceof Rn;
  }
  getBookmark() {
    return up;
  }
}
It.jsonID("all", Rn);
const up = {
  map() {
    return this;
  },
  resolve(n) {
    return new Rn(n);
  }
};
function Or(n, e, t, r, i, o = !1) {
  if (e.inlineContent)
    return fn.create(n, t);
  for (let s = r - (i > 0 ? 0 : 1); i > 0 ? s < e.childCount : s >= 0; s += i) {
    let a = e.child(s);
    if (a.isAtom) {
      if (!o && Rt.isSelectable(a))
        return Rt.create(n, t - (i < 0 ? a.nodeSize : 0));
    } else {
      let l = Or(n, a, t + i, i < 0 ? a.childCount : 0, i, o);
      if (l)
        return l;
    }
    t += a.nodeSize * i;
  }
  return null;
}
function Ka(n, e, t) {
  let r = n.steps.length - 1;
  if (r < e)
    return;
  let i = n.steps[r];
  if (!(i instanceof Bt || i instanceof qt))
    return;
  let o = n.mapping.maps[r], s;
  o.forEach((a, l, c, u) => {
    s == null && (s = u);
  }), n.setSelection(It.near(n.doc.resolve(s), t));
}
function Ha(n, e) {
  return !e || !n ? n : n.bind(e);
}
class Zi {
  constructor(e, t, r) {
    this.name = e, this.init = Ha(t.init, r), this.apply = Ha(t.apply, r);
  }
}
new Zi("doc", {
  init(n) {
    return n.doc || n.schema.topNodeType.createAndFill();
  },
  apply(n) {
    return n.doc;
  }
}), new Zi("selection", {
  init(n, e) {
    return n.selection || It.atStart(e.doc);
  },
  apply(n) {
    return n.selection;
  }
}), new Zi("storedMarks", {
  init(n) {
    return n.storedMarks || null;
  },
  apply(n, e, t, r) {
    return r.selection.$cursor ? n.storedMarks : null;
  }
}), new Zi("scrollToSelection", {
  init() {
    return 0;
  },
  apply(n, e) {
    return n.scrolledIntoView ? e + 1 : e;
  }
});
const zc = (n, e) => n.selection.empty ? !1 : (e && e(n.tr.deleteSelection().scrollIntoView()), !0);
function Oc(n, e) {
  let { $cursor: t } = n.selection;
  return !t || (e ? !e.endOfTextblock("backward", n) : t.parentOffset > 0) ? null : t;
}
const Fc = (n, e, t) => {
  let r = Oc(n, t);
  if (!r)
    return !1;
  let i = Gs(r);
  if (!i) {
    let s = r.blockRange(), a = s && li(s);
    return a == null ? !1 : (e && e(n.tr.lift(s, a).scrollIntoView()), !0);
  }
  let o = i.nodeBefore;
  if (Yc(n, i, e, -1))
    return !0;
  if (r.parent.content.size == 0 && (ti(o, "end") || Rt.isSelectable(o)))
    for (let s = r.depth; ; s--) {
      let a = Fo(n.doc, r.before(s), r.after(s), Ce.empty);
      if (a && a.slice.size < a.to - a.from) {
        if (e) {
          let l = n.tr.step(a);
          l.setSelection(ti(o, "end") ? It.findFrom(l.doc.resolve(l.mapping.map(i.pos, -1)), -1) : Rt.create(l.doc, i.pos - o.nodeSize)), e(l.scrollIntoView());
        }
        return !0;
      }
      if (s == 1 || r.node(s - 1).childCount > 1)
        break;
    }
  return o.isAtom && i.depth == r.depth - 1 ? (e && e(n.tr.delete(i.pos - o.nodeSize, i.pos).scrollIntoView()), !0) : !1;
}, dp = (n, e, t) => {
  let r = Oc(n, t);
  if (!r)
    return !1;
  let i = Gs(r);
  return i ? Bc(n, i, e) : !1;
}, fp = (n, e, t) => {
  let r = Hc(n, t);
  if (!r)
    return !1;
  let i = Js(r);
  return i ? Bc(n, i, e) : !1;
};
function Bc(n, e, t) {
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
  let c = Fo(n.doc, o, l, Ce.empty);
  if (!c || c.from != o || c instanceof Bt && c.slice.size >= l - o)
    return !1;
  if (t) {
    let u = n.tr.step(c);
    u.setSelection(fn.create(u.doc, o)), t(u.scrollIntoView());
  }
  return !0;
}
function ti(n, e, t = !1) {
  for (let r = n; r; r = e == "start" ? r.firstChild : r.lastChild) {
    if (r.isTextblock)
      return !0;
    if (t && r.childCount != 1)
      return !1;
  }
  return !1;
}
const Kc = (n, e, t) => {
  let { $head: r, empty: i } = n.selection, o = r;
  if (!i)
    return !1;
  if (r.parent.isTextblock) {
    if (t ? !t.endOfTextblock("backward", n) : r.parentOffset > 0)
      return !1;
    o = Gs(r);
  }
  let s = o && o.nodeBefore;
  return !s || !Rt.isSelectable(s) ? !1 : (e && e(n.tr.setSelection(Rt.create(n.doc, o.pos - s.nodeSize)).scrollIntoView()), !0);
};
function Gs(n) {
  if (!n.parent.type.spec.isolating)
    for (let e = n.depth - 1; e >= 0; e--) {
      if (n.index(e) > 0)
        return n.doc.resolve(n.before(e + 1));
      if (n.node(e).type.spec.isolating)
        break;
    }
  return null;
}
function Hc(n, e) {
  let { $cursor: t } = n.selection;
  return !t || (e ? !e.endOfTextblock("forward", n) : t.parentOffset < t.parent.content.size) ? null : t;
}
const _c = (n, e, t) => {
  let r = Hc(n, t);
  if (!r)
    return !1;
  let i = Js(r);
  if (!i)
    return !1;
  let o = i.nodeAfter;
  if (Yc(n, i, e, 1))
    return !0;
  if (r.parent.content.size == 0 && (ti(o, "start") || Rt.isSelectable(o))) {
    let s = Fo(n.doc, r.before(), r.after(), Ce.empty);
    if (s && s.slice.size < s.to - s.from) {
      if (e) {
        let a = n.tr.step(s);
        a.setSelection(ti(o, "start") ? It.findFrom(a.doc.resolve(a.mapping.map(i.pos)), 1) : Rt.create(a.doc, a.mapping.map(i.pos))), e(a.scrollIntoView());
      }
      return !0;
    }
  }
  return o.isAtom && i.depth == r.depth - 1 ? (e && e(n.tr.delete(i.pos, i.pos + o.nodeSize).scrollIntoView()), !0) : !1;
}, jc = (n, e, t) => {
  let { $head: r, empty: i } = n.selection, o = r;
  if (!i)
    return !1;
  if (r.parent.isTextblock) {
    if (t ? !t.endOfTextblock("forward", n) : r.parentOffset < r.parent.content.size)
      return !1;
    o = Js(r);
  }
  let s = o && o.nodeAfter;
  return !s || !Rt.isSelectable(s) ? !1 : (e && e(n.tr.setSelection(Rt.create(n.doc, o.pos)).scrollIntoView()), !0);
};
function Js(n) {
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
const hp = (n, e) => {
  let t = n.selection, r = t instanceof Rt, i;
  if (r) {
    if (t.node.isTextblock || !Nr(n.doc, t.from))
      return !1;
    i = t.from;
  } else if (i = Oo(n.doc, t.from, -1), i == null)
    return !1;
  if (e) {
    let o = n.tr.join(i);
    r && o.setSelection(Rt.create(o.doc, i - n.doc.resolve(i).nodeBefore.nodeSize)), e(o.scrollIntoView());
  }
  return !0;
}, pp = (n, e) => {
  let t = n.selection, r;
  if (t instanceof Rt) {
    if (t.node.isTextblock || !Nr(n.doc, t.to))
      return !1;
    r = t.to;
  } else if (r = Oo(n.doc, t.to, 1), r == null)
    return !1;
  return e && e(n.tr.join(r).scrollIntoView()), !0;
}, mp = (n, e) => {
  let { $from: t, $to: r } = n.selection, i = t.blockRange(r), o = i && li(i);
  return o == null ? !1 : (e && e(n.tr.lift(i, o).scrollIntoView()), !0);
}, Wc = (n, e) => {
  let { $head: t, $anchor: r } = n.selection;
  return !t.parent.type.spec.code || !t.sameParent(r) ? !1 : (e && e(n.tr.insertText(`
`).scrollIntoView()), !0);
};
function Xs(n) {
  for (let e = 0; e < n.edgeCount; e++) {
    let { type: t } = n.edge(e);
    if (t.isTextblock && !t.hasRequiredAttrs())
      return t;
  }
  return null;
}
const gp = (n, e) => {
  let { $head: t, $anchor: r } = n.selection;
  if (!t.parent.type.spec.code || !t.sameParent(r))
    return !1;
  let i = t.node(-1), o = t.indexAfter(-1), s = Xs(i.contentMatchAt(o));
  if (!s || !i.canReplaceWith(o, o, s))
    return !1;
  if (e) {
    let a = t.after(), l = n.tr.replaceWith(a, a, s.createAndFill());
    l.setSelection(It.near(l.doc.resolve(a), 1)), e(l.scrollIntoView());
  }
  return !0;
}, qc = (n, e) => {
  let t = n.selection, { $from: r, $to: i } = t;
  if (t instanceof Rn || r.parent.inlineContent || i.parent.inlineContent)
    return !1;
  let o = Xs(i.parent.contentMatchAt(i.indexAfter()));
  if (!o || !o.isTextblock)
    return !1;
  if (e) {
    let s = (!r.parentOffset && i.index() < i.parent.childCount ? r : i).pos, a = n.tr.insert(s, o.createAndFill());
    a.setSelection(fn.create(a.doc, s + 1)), e(a.scrollIntoView());
  }
  return !0;
}, Vc = (n, e) => {
  let { $cursor: t } = n.selection;
  if (!t || t.parent.content.size)
    return !1;
  if (t.depth > 1 && t.after() != t.end(-1)) {
    let o = t.before();
    if (jn(n.doc, o))
      return e && e(n.tr.split(o).scrollIntoView()), !0;
  }
  let r = t.blockRange(), i = r && li(r);
  return i == null ? !1 : (e && e(n.tr.lift(r, i).scrollIntoView()), !0);
};
function yp(n) {
  return (e, t) => {
    if (e.selection instanceof Rt && e.selection.node.isBlock) {
      let { $from: h } = e.selection;
      return !h.parentOffset || !jn(e.doc, h.pos) ? !1 : (t && t(e.tr.split(h.pos).scrollIntoView()), !0);
    }
    if (!e.selection.$from.depth)
      return !1;
    let r = e.tr;
    !e.selection.empty && (e.selection instanceof fn || e.selection instanceof Rn) && r.deleteSelection();
    let { $from: i } = r.selection, o = r.steps.length, s = [], a, l, c = !1, u = !1;
    for (let h = i.depth; ; h--)
      if (i.node(h).isBlock) {
        c = i.end(h) == i.pos + (i.depth - h), u = i.start(h) == i.pos - (i.depth - h), l = Xs(i.node(h - 1).contentMatchAt(i.indexAfter(h - 1))), s.unshift(c && l ? { type: l } : null), a = h;
        break;
      } else {
        if (h == 1)
          return !1;
        s.unshift(null);
      }
    let d = i.pos, f = jn(r.doc, d, s.length, s);
    if (f || (s[0] = l ? { type: l } : null, f = jn(r.doc, d, s.length, s)), !f)
      return !1;
    if (r.split(d, s.length, s), !c && u && i.node(a).type != l) {
      let h = r.mapping.slice(o), m = h.map(i.before(a)), g = r.doc.resolve(m);
      l && i.node(a - 1).canReplaceWith(g.index(), g.index() + 1, l) && r.setNodeMarkup(h.map(i.before(a)), l);
    }
    return t && t(r.scrollIntoView()), !0;
  };
}
const vp = yp(), bp = (n, e) => {
  let { $from: t, to: r } = n.selection, i, o = t.sharedDepth(r);
  return o == 0 ? !1 : (i = t.before(o), e && e(n.tr.setSelection(Rt.create(n.doc, i))), !0);
};
function xp(n, e, t) {
  let r = e.nodeBefore, i = e.nodeAfter, o = e.index();
  return !r || !i || !r.type.compatibleContent(i.type) ? !1 : !r.content.size && e.parent.canReplace(o - 1, o) ? (t && t(n.tr.delete(e.pos - r.nodeSize, e.pos).scrollIntoView()), !0) : !e.parent.canReplace(o, o + 1) || !(i.isTextblock || Nr(n.doc, e.pos)) ? !1 : (t && t(n.tr.join(e.pos).scrollIntoView()), !0);
}
function Yc(n, e, t, r) {
  let i = e.nodeBefore, o = e.nodeAfter, s, a, l = i.type.spec.isolating || o.type.spec.isolating;
  if (!l && xp(n, e, t))
    return !0;
  let c = !l && e.parent.canReplace(e.index(), e.index() + 1);
  if (c && (s = (a = i.contentMatchAt(i.childCount)).findWrapping(o.type)) && a.matchType(s[0] || o.type).validEnd) {
    if (t) {
      let h = e.pos + o.nodeSize, m = de.empty;
      for (let y = s.length - 1; y >= 0; y--)
        m = de.from(s[y].create(null, m));
      m = de.from(i.copy(m));
      let g = n.tr.step(new qt(e.pos - 1, h, e.pos, h, new Ce(m, 1, 0), s.length, !0)), v = g.doc.resolve(h + 2 * s.length);
      v.nodeAfter && v.nodeAfter.type == i.type && Nr(g.doc, v.pos) && g.join(v.pos), t(g.scrollIntoView());
    }
    return !0;
  }
  let u = o.type.spec.isolating || r > 0 && l ? null : It.findFrom(e, 1), d = u && u.$from.blockRange(u.$to), f = d && li(d);
  if (f != null && f >= e.depth)
    return t && t(n.tr.lift(d, f).scrollIntoView()), !0;
  if (c && ti(o, "start", !0) && ti(i, "end")) {
    let h = i, m = [];
    for (; m.push(h), !h.isTextblock; )
      h = h.lastChild;
    let g = o, v = 1;
    for (; !g.isTextblock; g = g.firstChild)
      v++;
    if (h.canReplace(h.childCount, h.childCount, g.content)) {
      if (t) {
        let y = de.empty;
        for (let C = m.length - 1; C >= 0; C--)
          y = de.from(m[C].copy(y));
        let x = n.tr.step(new qt(e.pos - m.length, e.pos + o.nodeSize, e.pos + v, e.pos + o.nodeSize - v, new Ce(y, m.length, 0), 0, !0));
        t(x.scrollIntoView());
      }
      return !0;
    }
  }
  return !1;
}
function Uc(n) {
  return function(e, t) {
    let r = e.selection, i = n < 0 ? r.$from : r.$to, o = i.depth;
    for (; i.node(o).isInline; ) {
      if (!o)
        return !1;
      o--;
    }
    return i.node(o).isTextblock ? (t && t(e.tr.setSelection(fn.create(e.doc, n < 0 ? i.start(o) : i.end(o)))), !0) : !1;
  };
}
const wp = Uc(-1), kp = Uc(1);
function Sp(n, e = null) {
  return function(t, r) {
    let { $from: i, $to: o } = t.selection, s = i.blockRange(o), a = s && Tc(s, n, e);
    return a ? (r && r(t.tr.wrap(s, a).scrollIntoView()), !0) : !1;
  };
}
function _a(n, e = null) {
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
function Qs(...n) {
  return function(e, t, r) {
    for (let i = 0; i < n.length; i++)
      if (n[i](e, t, r))
        return !0;
    return !1;
  };
}
Qs(zc, Fc, Kc);
Qs(zc, _c, jc);
Qs(Wc, qc, Vc, vp);
typeof navigator < "u" ? /Mac|iP(hone|[oa]d)/.test(navigator.platform) : typeof os < "u" && os.platform && os.platform() == "darwin";
function Cp(n, e = null) {
  return function(t, r) {
    let { $from: i, $to: o } = t.selection, s = i.blockRange(o);
    if (!s)
      return !1;
    let a = r ? t.tr : null;
    return Np(a, s, n, e) ? (r && r(a.scrollIntoView()), !0) : !1;
  };
}
function Np(n, e, t, r = null) {
  let i = !1, o = e, s = e.$from.doc;
  if (e.depth >= 2 && e.$from.node(e.depth - 1).type.compatibleContent(t) && e.startIndex == 0) {
    if (e.$from.index(e.depth - 1) == 0)
      return !1;
    let l = s.resolve(e.start - 2);
    o = new bo(l, l, e.depth), e.endIndex < e.parent.childCount && (e = new bo(e.$from, s.resolve(e.$to.end(e.depth)), e.depth)), i = !0;
  }
  let a = Tc(o, t, r, e);
  return a ? (n && Mp(n, e, a, i, t), !0) : !1;
}
function Mp(n, e, t, r, i) {
  let o = de.empty;
  for (let u = t.length - 1; u >= 0; u--)
    o = de.from(t[u].type.create(t[u].attrs, o));
  n.step(new qt(e.start - (r ? 2 : 0), e.end, e.start, e.end, new Ce(o, 0, 0), t.length, !0));
  let s = 0;
  for (let u = 0; u < t.length; u++)
    t[u].type == i && (s = u + 1);
  let a = t.length - s, l = e.start + t.length - (r ? 2 : 0), c = e.parent;
  for (let u = e.startIndex, d = e.endIndex, f = !0; u < d; u++, f = !1)
    !f && jn(n.doc, l, a) && (n.split(l, a), l += 2 * a), l += c.child(u).nodeSize;
  return n;
}
function Ep(n) {
  return function(e, t) {
    let { $from: r, $to: i } = e.selection, o = r.blockRange(i, (s) => s.childCount > 0 && s.firstChild.type == n);
    return o ? t ? r.node(o.depth - 1).type == n ? Tp(e, t, n, o) : Ap(e, t, o) : !0 : !1;
  };
}
function Tp(n, e, t, r) {
  let i = n.tr, o = r.end, s = r.$to.end(r.depth);
  o < s && (i.step(new qt(o - 1, s, o, s, new Ce(de.from(t.create(null, r.parent.copy())), 1, 0), 1, !0)), r = new bo(i.doc.resolve(r.$from.pos), i.doc.resolve(s), r.depth));
  const a = li(r);
  if (a == null)
    return !1;
  i.lift(r, a);
  let l = i.doc.resolve(i.mapping.map(o, -1) - 1);
  return Nr(i.doc, l.pos) && l.nodeBefore.type == l.nodeAfter.type && i.join(l.pos), e(i.scrollIntoView()), !0;
}
function Ap(n, e, t) {
  let r = n.tr, i = t.parent;
  for (let h = t.end, m = t.endIndex - 1, g = t.startIndex; m > g; m--)
    h -= i.child(m).nodeSize, r.delete(h - 1, h + 1);
  let o = r.doc.resolve(t.start), s = o.nodeAfter;
  if (r.mapping.map(t.end) != t.start + o.nodeAfter.nodeSize)
    return !1;
  let a = t.startIndex == 0, l = t.endIndex == i.childCount, c = o.node(-1), u = o.index(-1);
  if (!c.canReplace(u + (a ? 0 : 1), u + 1, s.content.append(l ? de.empty : de.from(i))))
    return !1;
  let d = o.pos, f = d + s.nodeSize;
  return r.step(new qt(d - (a ? 1 : 0), f + (l ? 1 : 0), d + 1, f - 1, new Ce((a ? de.empty : de.from(i.copy(de.empty))).append(l ? de.empty : de.from(i.copy(de.empty))), a ? 0 : 1, l ? 0 : 1), a ? 0 : 1)), e(r.scrollIntoView()), !0;
}
function Rp(n) {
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
      let c = l.lastChild && l.lastChild.type == a.type, u = de.from(c ? n.create() : null), d = new Ce(de.from(n.create(null, de.from(a.type.create(null, u)))), c ? 3 : 1, 0), f = o.start, h = o.end;
      t(e.tr.step(new qt(f - (c ? 3 : 1), h, f, h, d, 1, !0)).scrollIntoView());
    }
    return !0;
  };
}
function Gc(n) {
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
var Ip = class Jc {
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
    const e = Jc.createFakeChain();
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
      state: Gc({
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
const Dp = () => ({ editor: n, view: e }) => (requestAnimationFrame(() => {
  if (!n.isDestroyed) {
    var t;
    e.dom.blur(), (t = window) === null || t === void 0 || (t = t.getSelection()) === null || t === void 0 || t.removeAllRanges();
  }
}), !0), $p = (n = !0) => ({ commands: e }) => e.setContent("", { emitUpdate: n }), Lp = () => ({ state: n, tr: e, dispatch: t }) => {
  const { selection: r } = e, { ranges: i } = r;
  return t && i.forEach(({ $from: o, $to: s }) => {
    n.doc.nodesBetween(o.pos, s.pos, (a, l) => {
      if (a.type.isText) return;
      const { doc: c, mapping: u } = e, d = c.resolve(u.map(l)), f = c.resolve(u.map(l + a.nodeSize)), h = d.blockRange(f);
      if (!h) return;
      const m = li(h);
      if (a.type.isTextblock) {
        const { defaultType: g } = d.parent.contentMatchAt(d.index());
        e.setNodeMarkup(h.start, g);
      }
      (m || m === 0) && e.lift(h, m);
    });
  }), !0;
}, Pp = (n) => (e) => n(e), zp = () => ({ state: n, dispatch: e }) => qc(n, e), Op = (n, e) => ({ editor: t, tr: r }) => {
  const { state: i } = t, o = i.doc.slice(n.from, n.to);
  r.deleteRange(n.from, n.to);
  const s = r.mapping.map(e);
  return r.insert(s, o.content), r.setSelection(new Xt(r.doc.resolve(Math.max(s - 1, 0)))), !0;
}, Fp = () => ({ tr: n, dispatch: e }) => {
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
function nn(n, e) {
  if (typeof n == "string") {
    if (!e.nodes[n]) throw Error(`There is no node type named '${n}'. Maybe you forgot to add the extension?`);
    return e.nodes[n];
  }
  return n;
}
const Bp = (n) => ({ tr: e, state: t, dispatch: r }) => {
  const i = nn(n, t.schema), o = e.selection.$anchor;
  for (let s = o.depth; s > 0; s -= 1) if (o.node(s).type === i) {
    if (r) {
      const a = o.before(s), l = o.after(s);
      e.delete(a, l).scrollIntoView();
    }
    return !0;
  }
  return !1;
}, Kp = (n) => ({ tr: e, dispatch: t }) => {
  const { from: r, to: i } = n;
  return t && e.delete(r, i), !0;
}, Hp = (n) => n.content ? /^text(\*|\+)/.test(n.content) : !1, ja = (n, e, t) => {
  if (!n.parent.isInline || t === "left" && n.pos > n.start() || t === "right" && n.pos < n.end()) return n.pos;
  const r = e.nodes[n.parent.type.name].spec;
  return Hp(r) ? t === "left" ? n.start() - 1 : n.end() + 1 : n.pos;
}, _p = (n, e, t) => ({
  from: ja(n, t, "left"),
  to: ja(e, t, "right")
}), jp = () => ({ state: n, dispatch: e }) => {
  if (n.selection.empty) return !1;
  if (e) {
    const t = n.tr, { ranges: r } = n.selection, i = t.steps.length;
    r.forEach((o) => {
      const s = t.mapping.slice(i), a = t.doc.resolve(s.map(o.$from.pos)), l = t.doc.resolve(s.map(o.$to.pos)), { from: c, to: u } = _p(a, l, n.schema);
      t.deleteRange(c, u);
    }), t.selection.empty || t.setSelection(Xt.near(t.doc.resolve(t.selection.from))), t.scrollIntoView(), e(t);
  }
  return !0;
}, Wp = () => ({ commands: n }) => n.keyboardShortcut("Enter"), qp = () => ({ state: n, dispatch: e }) => gp(n, e);
function Vp(n) {
  return Object.prototype.toString.call(n) === "[object RegExp]";
}
function So(n, e, t = { strict: !0 }) {
  const r = Object.keys(e);
  return r.length ? r.every((i) => t.strict ? e[i] === n[i] : Vp(e[i]) ? e[i].test(n[i]) : e[i] === n[i]) : !0;
}
function Xc(n, e, t = {}) {
  return n.find((r) => r.type === e && So(Object.fromEntries(Object.keys(t).map((i) => [i, r.attrs[i]])), t));
}
function Wa(n, e, t = {}) {
  return !!Xc(n, e, t);
}
function Qc(n, e, t) {
  if (!n || !e) return;
  let r = n.parent.childAfter(n.parentOffset);
  if ((!r.node || !r.node.marks.some((l) => l.type === e)) && (r = n.parent.childBefore(n.parentOffset)), !r.node || !r.node.marks.some((l) => l.type === e)) return;
  if (!t) {
    const l = r.node.marks.find((c) => c.type === e);
    l && (t = l.attrs);
  }
  if (!Xc([...r.node.marks], e, t)) return;
  let i = r.index, o = n.start() + r.offset, s = i + 1, a = o + r.node.nodeSize;
  for (; i > 0 && Wa([...n.parent.child(i - 1).marks], e, t); )
    i -= 1, o -= n.parent.child(i).nodeSize;
  for (; s < n.parent.childCount && Wa([...n.parent.child(s).marks], e, t); )
    a += n.parent.child(s).nodeSize, s += 1;
  return {
    from: o,
    to: a
  };
}
function ir(n, e) {
  if (typeof n == "string") {
    if (!e.marks[n]) throw Error(`There is no mark type named '${n}'. Maybe you forgot to add the extension?`);
    return e.marks[n];
  }
  return n;
}
const Yp = (n, e) => ({ tr: t, state: r, dispatch: i }) => {
  const o = ir(n, r.schema), { doc: s, selection: a } = t, { $from: l, from: c, to: u } = a;
  if (i) {
    const d = Qc(l, o, e);
    if (d && d.from <= c && d.to >= u) {
      const f = Xt.create(s, d.from, d.to);
      t.setSelection(f);
    }
  }
  return !0;
}, Up = (n) => (e) => {
  const t = typeof n == "function" ? n(e) : n;
  for (let r = 0; r < t.length; r += 1) if (t[r](e)) return !0;
  return !1;
};
function Zc(n) {
  return n instanceof Xt;
}
function pr(n = 0, e = 0, t = 0) {
  return Math.min(Math.max(n, e), t);
}
function Gp(n, e = null) {
  if (!e) return null;
  const t = qr.atStart(n), r = qr.atEnd(n);
  if (e === "start" || e === !0) return t;
  if (e === "end") return r;
  const i = t.from, o = r.to;
  return e === "all" ? Xt.create(n, pr(0, i, o), pr(n.content.size, i, o)) : Xt.create(n, pr(e, i, o), pr(e, i, o));
}
function qa() {
  return ["Android"].includes(navigator.platform) || /android/i.test(navigator.userAgent);
}
function Co() {
  return [
    "iPad Simulator",
    "iPhone Simulator",
    "iPod Simulator",
    "iPad",
    "iPhone",
    "iPod"
  ].includes(navigator.platform) || navigator.userAgent.includes("Mac") && "ontouchend" in document;
}
function Jp() {
  return typeof navigator < "u" ? /^((?!chrome|android).)*safari/i.test(navigator.userAgent) : !1;
}
const Xp = (n = null, e = {}) => ({ editor: t, view: r, tr: i, dispatch: o }) => {
  e = {
    scrollIntoView: !0,
    ...e
  };
  const s = () => {
    (Co() || qa()) && r.dom.focus(), Jp() && !Co() && !qa() && r.dom.focus({ preventScroll: !0 }), requestAnimationFrame(() => {
      t.isDestroyed || (r.focus(), e != null && e.scrollIntoView && t.commands.scrollIntoView());
    });
  };
  try {
    if (r.hasFocus() && n === null || n === !1) return !0;
  } catch {
    return !1;
  }
  if (o && n === null && !Zc(t.state.selection))
    return s(), !0;
  const a = Gp(i.doc, n) || t.state.selection, l = t.state.selection.eq(a);
  return o && (l || i.setSelection(a), l && i.storedMarks && i.setStoredMarks(i.storedMarks), s()), !0;
}, Qp = (n, e) => (t) => n.every((r, i) => e(r, {
  ...t,
  index: i
})), Zp = (n, e) => ({ tr: t, commands: r }) => r.insertContentAt({
  from: t.selection.from,
  to: t.selection.to
}, n, e), eu = (n) => {
  const e = n.childNodes;
  for (let t = e.length - 1; t >= 0; t -= 1) {
    const r = e[t];
    r.nodeType === 3 && r.nodeValue && /^(\n\s\s|\n)$/.test(r.nodeValue) ? n.removeChild(r) : r.nodeType === 1 && eu(r);
  }
  return n;
};
function eo(n) {
  if (typeof window > "u") throw new Error("[tiptap error]: there is no window object available, so this function cannot be used");
  const e = `<body>${n}</body>`, t = new window.DOMParser().parseFromString(e, "text/html").body;
  return eu(t);
}
function tu(n) {
  return typeof (n == null ? void 0 : n.nodesBetween) == "function";
}
function ni(n, e, t) {
  if (tu(n)) return n;
  const r = typeof n == "object" && n !== null;
  t = {
    slice: !0,
    parseOptions: {},
    ...t
  };
  const i = typeof n == "string";
  if (r) try {
    if (Array.isArray(n) && n.length > 0) return de.fromArray(n.map((s) => e.nodeFromJSON(s)));
    const o = e.nodeFromJSON(n);
    return t.errorOnInvalidContent && o.check(), o;
  } catch (o) {
    if (t.errorOnInvalidContent) throw new Error("[tiptap error]: Invalid JSON content", { cause: o });
    return console.warn("[tiptap warn]: Invalid content.", "Passed value:", n, "Error:", o), ni("", e, t);
  }
  if (i) {
    if (t.errorOnInvalidContent) {
      let s = !1, a = "";
      const l = new Lh({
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
      if (t.slice ? Ur.fromSchema(l).parseSlice(eo(n), t.parseOptions) : Ur.fromSchema(l).parse(eo(n), t.parseOptions), t.errorOnInvalidContent && s) throw new Error("[tiptap error]: Invalid HTML content", { cause: /* @__PURE__ */ new Error(`Invalid element found: ${a}`) });
    }
    const o = Ur.fromSchema(e);
    return t.slice ? o.parseSlice(eo(n), t.parseOptions).content : o.parse(eo(n), t.parseOptions);
  }
  return ni("", e, t);
}
function nu(n) {
  return !("type" in n);
}
function ru(n, e, t) {
  const r = n.steps.length - 1;
  if (r < e) return;
  const i = n.steps[r];
  if (!(i instanceof Bt || i instanceof qt)) return;
  const o = n.mapping.maps[r];
  let s = 0;
  o.forEach((a, l, c, u) => {
    s === 0 && (s = u);
  }), n.setSelection(qr.near(n.doc.resolve(s), t));
}
const em = (n, e, t) => ({ tr: r, dispatch: i, editor: o }) => {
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
      ni(e, o.schema, {
        parseOptions: c,
        errorOnInvalidContent: !0
      });
    } catch (v) {
      l(v);
    }
    try {
      var s;
      a = ni(e, o.schema, {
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
    const m = nu(a) ? a.content : [a];
    if (m.forEach((v) => {
      v.check(), f = f ? v.isText && v.marks.length === 0 : !1, h = h ? v.isBlock : !1;
    }), u === d && h) {
      const { parent: v } = r.doc.resolve(u);
      v.isTextblock && !v.type.spec.code && !v.childCount && (u -= 1, d += 1);
    }
    let g;
    if (f)
      Array.isArray(e) ? g = e.map((v) => v.text || "").join("") : tu(e) ? g = m.map((v) => {
        var y;
        return (y = v.text) !== null && y !== void 0 ? y : "";
      }).join("") : typeof e == "object" && e && e.text ? g = e.text : g = e, r.insertText(g, u, d);
    else {
      g = de.from(m);
      const v = r.doc.resolve(u), y = v.node(), x = v.parentOffset === 0, C = y.isText || y.isTextblock, S = y.content.size > 0;
      x && C && S && h && (u = Math.max(0, u - 1)), r.replaceWith(u, d, m);
    }
    t.updateSelection && ru(r, r.steps.length - 1, -1), t.applyInputRules && r.setMeta("applyInputRules", {
      from: u,
      text: g
    }), t.applyPasteRules && r.setMeta("applyPasteRules", {
      from: u,
      text: g
    });
  }
  return !0;
};
function iu(n) {
  for (let e = 0; e < n.edgeCount; e += 1) {
    const { type: t } = n.edge(e);
    if (t.isTextblock && !t.hasRequiredAttrs()) return t;
  }
  return null;
}
const tm = (n = {}) => ({ tr: e, dispatch: t, editor: r }) => {
  const { pos: i, attrs: o, content: s, updateSelection: a = !0 } = n;
  let l;
  typeof i == "number" ? l = e.doc.resolve(i) : i ? l = i : l = e.selection.$from;
  const c = iu(l.parent.contentMatchAt(l.index()));
  if (!c) return !1;
  const u = Object.keys(c.spec.attrs || {}), d = o ? Object.fromEntries(Object.entries(o).filter(([h]) => u.includes(h))) : {};
  let f;
  if (s) {
    const h = ni(s, r.schema);
    f = c.createAndFill(d, h);
  } else f = c.createAndFill(d);
  return f ? (t && (e.insert(l.pos, f), a && ru(e, e.steps.length - 1, -1)), !0) : !1;
}, nm = () => ({ state: n, dispatch: e }) => hp(n, e), rm = () => ({ state: n, dispatch: e }) => pp(n, e), im = () => ({ state: n, dispatch: e }) => Fc(n, e), om = () => ({ state: n, dispatch: e }) => _c(n, e), sm = () => ({ state: n, dispatch: e, tr: t }) => {
  try {
    const r = Oo(n.doc, n.selection.$from.pos, -1);
    return r == null ? !1 : (t.join(r, 2), e && e(t), !0);
  } catch {
    return !1;
  }
}, am = () => ({ state: n, dispatch: e, tr: t }) => {
  try {
    const r = Oo(n.doc, n.selection.$from.pos, 1);
    return r == null ? !1 : (t.join(r, 2), e && e(t), !0);
  } catch {
    return !1;
  }
}, lm = () => ({ state: n, dispatch: e }) => dp(n, e), cm = () => ({ state: n, dispatch: e }) => fp(n, e);
function ou() {
  return typeof navigator < "u" ? /Mac/.test(navigator.platform) : !1;
}
function um(n) {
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
      Co() || ou() ? s = !0 : i = !0;
    else throw new Error(`Unrecognized modifier name: ${l}`);
  }
  return r && (t = `Alt-${t}`), i && (t = `Ctrl-${t}`), s && (t = `Meta-${t}`), o && (t = `Shift-${t}`), t;
}
const dm = (n) => ({ editor: e, view: t, tr: r, dispatch: i }) => {
  const o = um(n).split(/-(?!$)/), s = o.find((c) => ![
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
function Zs(n, e, t = {}) {
  const { from: r, to: i, empty: o } = n.selection, s = e ? nn(e, n.schema) : null, a = [];
  n.doc.nodesBetween(r, i, (u, d) => {
    if (u.isText) return;
    const f = Math.max(r, d), h = Math.min(i, d + u.nodeSize);
    a.push({
      node: u,
      from: f,
      to: h
    });
  });
  const l = i - r, c = a.filter((u) => s ? s.name === u.node.type.name : !0).filter((u) => So(u.node.attrs, t, { strict: !1 }));
  return o ? !!c.length : c.reduce((u, d) => u + d.to - d.from, 0) >= l;
}
const fm = (n, e = {}) => ({ state: t, dispatch: r }) => Zs(t, nn(n, t.schema), e) ? mp(t, r) : !1, hm = () => ({ state: n, dispatch: e }) => Vc(n, e), pm = (n) => ({ state: e, dispatch: t }) => {
  const r = nn(n, e.schema);
  return Ep(r)(e, t);
}, mm = () => ({ state: n, dispatch: e }) => Wc(n, e);
function su(n, e) {
  return e.nodes[n] ? "node" : e.marks[n] ? "mark" : null;
}
function Va(n, e) {
  const t = typeof e == "string" ? [e] : e;
  return Object.keys(n).reduce((r, i) => (t.includes(i) || (r[i] = n[i]), r), {});
}
const gm = (n, e) => ({ tr: t, state: r, dispatch: i }) => {
  let o = null, s = null;
  const a = su(typeof n == "string" ? n : n.name, r.schema);
  if (!a) return !1;
  a === "node" && (o = nn(n, r.schema)), a === "mark" && (s = ir(n, r.schema));
  let l = !1;
  return t.selection.ranges.forEach((c) => {
    r.doc.nodesBetween(c.$from.pos, c.$to.pos, (u, d) => {
      o && o === u.type && (l = !0, i && t.setNodeMarkup(d, void 0, Va(u.attrs, e))), s && u.marks.length && u.marks.forEach((f) => {
        s === f.type && (l = !0, i && t.addMark(d, d + u.nodeSize, s.create(Va(f.attrs, e))));
      });
    });
  }), l;
}, ym = () => ({ tr: n, dispatch: e }) => (e && n.scrollIntoView(), !0), vm = () => ({ tr: n, dispatch: e }) => {
  if (e) {
    const t = new vd(n.doc);
    n.setSelection(t);
  }
  return !0;
}, bm = () => ({ state: n, dispatch: e }) => Kc(n, e), xm = () => ({ state: n, dispatch: e }) => jc(n, e), wm = () => ({ state: n, dispatch: e }) => bp(n, e), km = () => ({ state: n, dispatch: e }) => kp(n, e), Sm = () => ({ state: n, dispatch: e }) => wp(n, e);
function Cm(n, e, t = {}, r = {}) {
  return ni(n, e, {
    slice: !1,
    parseOptions: t,
    errorOnInvalidContent: r.errorOnInvalidContent
  });
}
const Nm = (n, { errorOnInvalidContent: e, emitUpdate: t = !0, parseOptions: r = {} } = {}) => ({ editor: i, tr: o, dispatch: s, commands: a }) => {
  const { doc: l } = o;
  if (r.preserveWhitespace !== "full") {
    const c = Cm(n, i.schema, r, { errorOnInvalidContent: e ?? i.options.enableContentCheck });
    if (s) {
      const u = nu(c) ? c.content : [c];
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
function Mm(n, e) {
  const t = ir(e, n.schema), { from: r, to: i, empty: o } = n.selection, s = [];
  o ? (n.storedMarks && s.push(...n.storedMarks), s.push(...n.selection.$head.marks())) : n.doc.nodesBetween(r, i, (l) => {
    s.push(...l.marks);
  });
  const a = s.find((l) => l.type.name === t.name);
  return a ? { ...a.attrs } : {};
}
function Em(n, e) {
  const t = new lp(n);
  return e.forEach((r) => {
    r.steps.forEach((i) => {
      t.step(i);
    });
  }), t;
}
function Tm(n, e) {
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
function ea(n) {
  return (e) => Tm(e.$from, n);
}
function Ei(n, e, t) {
  return n.config[e] === void 0 && n.parent ? Ei(n.parent, e, t) : typeof n.config[e] == "function" ? n.config[e].bind({
    ...t,
    parent: n.parent ? Ei(n.parent, e, t) : null
  }) : n.config[e];
}
function Am(n) {
  return typeof n == "function";
}
function ys(n, e = void 0, ...t) {
  return Am(n) ? e ? n.bind(e)(...t) : n(...t) : n;
}
function au(n) {
  return {
    baseExtensions: n.filter((e) => e.type === "extension"),
    nodeExtensions: n.filter((e) => e.type === "node"),
    markExtensions: n.filter((e) => e.type === "mark")
  };
}
function Rm(n, e, t) {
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
function Im(n) {
  return Object.fromEntries(Object.entries(n.nodes).filter(([, e]) => e.spec.toText).map(([e, t]) => [e, t.spec.toText]));
}
function Dm(n, e = JSON.stringify) {
  const t = {};
  return n.filter((r) => {
    const i = e(r);
    return Object.prototype.hasOwnProperty.call(t, i) ? !1 : t[i] = !0;
  });
}
function $m(n) {
  const e = Dm(n);
  return e.length === 1 ? e : e.filter((t, r) => !e.filter((i, o) => o !== r).some((i) => t.oldRange.from >= i.oldRange.from && t.oldRange.to <= i.oldRange.to && t.newRange.from >= i.newRange.from && t.newRange.to <= i.newRange.to));
}
function Lm(n) {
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
  }), $m(r);
}
function lo(n, e, t) {
  return Object.fromEntries(Object.entries(t).filter(([r]) => {
    const i = n.find((o) => o.type === e && o.name === r);
    return i ? i.attribute.keepOnSplit : !1;
  }));
}
function Pm(n, e, t = {}) {
  const { empty: r, ranges: i } = n.selection, o = e ? ir(e, n.schema) : null;
  if (r) return !!(n.storedMarks || n.selection.$from.marks()).filter((u) => o ? o.name === u.type.name : !0).find((u) => So(u.attrs, t, { strict: !1 }));
  let s = 0;
  const a = [];
  if (i.forEach(({ $from: u, $to: d }) => {
    const f = u.pos, h = d.pos;
    n.doc.nodesBetween(f, h, (m, g) => {
      if (o && m.inlineContent && !m.type.allowsMarkType(o)) return !1;
      if (!m.isText && !m.marks.length) return;
      const v = Math.max(f, g), y = Math.min(h, g + m.nodeSize), x = y - v;
      s += x, a.push(...m.marks.map((C) => ({
        mark: C,
        from: v,
        to: y
      })));
    });
  }), s === 0) return !1;
  const l = a.filter((u) => o ? o.name === u.mark.type.name : !0).filter((u) => So(u.mark.attrs, t, { strict: !1 })).reduce((u, d) => u + d.to - d.from, 0), c = a.filter((u) => o ? u.mark.type !== o && u.mark.type.excludes(o) : !0).reduce((u, d) => u + d.to - d.from, 0);
  return (l > 0 ? l + c : l) >= s;
}
function Qo(n, e) {
  const { nodeExtensions: t } = au(e), r = t.find((o) => o.name === n);
  if (!r) return !1;
  const i = ys(Ei(r, "group", {
    name: r.name,
    options: r.options,
    storage: r.storage
  }));
  return typeof i != "string" ? !1 : i.split(" ").includes("list");
}
function lu(n, { checkChildren: e = !0, ignoreWhitespace: t = !1 } = {}) {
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
      i !== !1 && (lu(o, {
        ignoreWhitespace: t,
        checkChildren: e
      }) || (i = !1));
    }), i;
  }
  return !1;
}
function zm(n, e, t) {
  const { selection: r } = e;
  let i = null;
  if (Zc(r) && (i = r.$cursor), i) {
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
const Om = (n, e = {}) => ({ tr: t, state: r, dispatch: i }) => {
  const { selection: o } = t, { empty: s, ranges: a } = o, l = ir(n, r.schema);
  if (i)
    if (s) {
      const c = Mm(r, l);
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
  return zm(r, t, l);
}, Fm = (n, e) => ({ tr: t }) => (t.setMeta(n, e), !0), Bm = (n, e = {}) => ({ state: t, dispatch: r, chain: i }) => {
  const o = nn(n, t.schema);
  let s;
  return t.selection.$anchor.sameParent(t.selection.$head) && (s = t.selection.$anchor.parent.attrs), o.isTextblock ? i().command(({ commands: a }) => _a(o, {
    ...s,
    ...e
  })(t) ? !0 : a.clearNodes()).command(({ state: a }) => _a(o, {
    ...s,
    ...e
  })(a, r)).run() : (console.warn('[tiptap warn]: Currently "setNode()" only supports text block nodes.'), !1);
}, Km = (n) => ({ tr: e, dispatch: t }) => {
  if (t) {
    const { doc: r } = e, i = pr(n, 0, r.content.size), o = cn.create(r, i);
    e.setSelection(o);
  }
  return !0;
}, Hm = (n, e) => ({ tr: t, state: r, dispatch: i }) => {
  const { selection: o } = r;
  let s, a;
  return typeof e == "number" ? (s = e, a = e) : e && "from" in e && "to" in e ? (s = e.from, a = e.to) : (s = o.from, a = o.to), i && t.doc.nodesBetween(s, a, (l, c) => {
    l.isText || t.setNodeMarkup(c, void 0, {
      ...l.attrs,
      dir: n
    });
  }), !0;
}, _m = (n) => ({ tr: e, dispatch: t }) => {
  if (t) {
    const { doc: r } = e, { from: i, to: o } = typeof n == "number" ? {
      from: n,
      to: n
    } : n, s = Xt.atStart(r).from, a = Xt.atEnd(r).to, l = pr(i, s, a), c = pr(o, s, a), u = Xt.create(r, l, c);
    e.setSelection(u);
  }
  return !0;
}, jm = (n) => ({ state: e, dispatch: t }) => {
  const r = nn(n, e.schema);
  return Rp(r)(e, t);
};
function Ya(n, e) {
  const t = n.storedMarks || n.selection.$to.parentOffset && n.selection.$from.marks();
  if (t) {
    const r = t.filter((i) => e == null ? void 0 : e.includes(i.type.name));
    n.tr.ensureMarks(r);
  }
}
const Wm = ({ keepMarks: n = !0 } = {}) => ({ tr: e, state: t, dispatch: r, editor: i }) => {
  const { selection: o, doc: s } = e, { $from: a, $to: l } = o, c = i.extensionManager.attributes, u = lo(c, a.node().type.name, a.node().attrs);
  if (o instanceof cn && o.node.isBlock)
    return !a.parentOffset || !jn(s, a.pos) ? !1 : (r && (n && Ya(t, i.extensionManager.splittableMarks), e.split(a.pos).scrollIntoView()), !0);
  if (!a.parent.isBlock) return !1;
  const d = l.parentOffset === l.parent.content.size, f = a.depth === 0 ? void 0 : iu(a.node(-1).contentMatchAt(a.indexAfter(-1)));
  let h = d && f ? [{
    type: f,
    attrs: u
  }] : void 0, m = jn(e.doc, e.mapping.map(a.pos), 1, h);
  if (!h && !m && jn(e.doc, e.mapping.map(a.pos), 1, f ? [{ type: f }] : void 0) && (m = !0, h = f ? [{
    type: f,
    attrs: u
  }] : void 0), r) {
    if (m && (o instanceof Xt && e.deleteSelection(), e.split(e.mapping.map(a.pos), 1, h), f && !d && !a.parentOffset && a.parent.type !== f)) {
      const g = e.mapping.map(a.before()), v = e.doc.resolve(g);
      a.node(-1).canReplaceWith(v.index(), v.index() + 1, f) && e.setNodeMarkup(e.mapping.map(a.before()), f);
    }
    n && Ya(t, i.extensionManager.splittableMarks), e.scrollIntoView();
  }
  return m;
}, qm = (n, e = {}) => ({ tr: t, state: r, dispatch: i, editor: o }) => {
  const s = nn(n, r.schema), { $from: a, $to: l } = r.selection, c = r.selection.node;
  if (c && c.isBlock || a.depth < 2 || !a.sameParent(l)) return !1;
  const u = a.node(-1);
  if (u.type !== s) return !1;
  const d = o.extensionManager.attributes;
  if (a.parent.content.size === 0 && a.node(-1).childCount === a.indexAfter(-1)) {
    if (a.depth === 2 || a.node(-3).type !== s || a.index(-2) !== a.node(-2).childCount - 1) return !1;
    if (i) {
      var f;
      let y = de.empty;
      const x = a.index(-1) ? 1 : a.index(-2) ? 2 : 3;
      for (let E = a.depth - x; E >= a.depth - 3; E -= 1) y = de.from(a.node(E).copy(y));
      const C = a.indexAfter(-1) < a.node(-2).childCount ? 1 : a.indexAfter(-2) < a.node(-3).childCount ? 2 : 3, S = {
        ...lo(d, a.node().type.name, a.node().attrs),
        ...e
      }, N = ((f = s.contentMatch.defaultType) === null || f === void 0 ? void 0 : f.createAndFill(S)) || void 0;
      y = y.append(de.from(s.createAndFill(null, N) || void 0));
      const M = a.before(a.depth - (x - 1));
      t.replace(M, a.after(-C), new Ce(y, 4 - x, 0));
      let F = -1;
      t.doc.nodesBetween(M, t.doc.content.size, (E, w) => {
        if (F > -1) return !1;
        E.isTextblock && E.content.size === 0 && (F = w + 1);
      }), F > -1 && t.setSelection(Xt.near(t.doc.resolve(F))), t.scrollIntoView();
    }
    return !0;
  }
  const h = l.pos === a.end() ? u.contentMatchAt(0).defaultType : null, m = {
    ...lo(d, u.type.name, u.attrs),
    ...e
  }, g = {
    ...lo(d, a.node().type.name, a.node().attrs),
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
  if (!jn(t.doc, a.pos, 2)) return !1;
  if (i) {
    const { selection: y, storedMarks: x } = r, { splittableMarks: C } = o.extensionManager, S = x || y.$to.parentOffset && y.$from.marks();
    if (t.split(a.pos, 2, v).scrollIntoView(), !S || !i) return !0;
    const N = S.filter((M) => C.includes(M.type.name));
    t.ensureMarks(N);
  }
  return !0;
};
function Ua(n) {
  return !n || n === "1" ? null : n;
}
function cu(n, e) {
  return Ua(n) === Ua(e);
}
const Zo = (n, e) => {
  const t = ea((o) => o.type === e)(n.selection);
  if (!t) return !0;
  const r = n.doc.resolve(Math.max(0, t.pos - 1)).before(t.depth);
  if (r === void 0) return !0;
  const i = n.doc.nodeAt(r);
  return !(t.node.type === (i == null ? void 0 : i.type) && Nr(n.doc, t.pos)) || !cu(t.node.attrs.type, i == null ? void 0 : i.attrs.type) || n.join(t.pos), !0;
}, es = (n, e) => {
  const t = ea((o) => o.type === e)(n.selection);
  if (!t) return !0;
  const r = n.doc.resolve(t.start).after(t.depth);
  if (r === void 0) return !0;
  const i = n.doc.nodeAt(r);
  return !(t.node.type === (i == null ? void 0 : i.type) && Nr(n.doc, r)) || !cu(t.node.attrs.type, i == null ? void 0 : i.attrs.type) || n.join(r), !0;
};
function Vm(n) {
  const e = n.doc, t = e.firstChild;
  if (!t) return null;
  const r = e.resolve(1), i = e.resolve(t.nodeSize - 1);
  return Xt.between(r, i);
}
const Ym = (n, e, t, r = {}) => ({ editor: i, tr: o, state: s, dispatch: a, chain: l, commands: c, can: u }) => {
  const { extensions: d, splittableMarks: f } = i.extensionManager, h = nn(n, s.schema), m = nn(e, s.schema), { selection: g, storedMarks: v } = s, { $from: y, $to: x } = g, C = y.blockRange(x), S = v || g.$to.parentOffset && g.$from.marks();
  if (!C) return !1;
  const N = ea((W) => Qo(W.type.name, d))(g), M = g.from === 0 && g.to === s.doc.content.size, F = s.doc.content.content, E = F.length === 1 ? F[0] : null, w = M && E && Qo(E.type.name, d) ? {
    node: E,
    pos: 0
  } : null, D = N ?? w, $ = !!N && C.depth >= 1 && C.depth - N.depth <= 1, R = !!w;
  if (($ || R) && D) {
    if (D.node.type === h)
      return M && R ? l().command(({ tr: W, dispatch: K }) => {
        const ne = Vm(W);
        return ne ? (W.setSelection(ne), K && K(W), !0) : !1;
      }).liftListItem(m).run() : c.liftListItem(m);
    if (Qo(D.node.type.name, d) && h.validContent(D.node.content)) return l().command(() => (o.setNodeMarkup(D.pos, h), !0)).command(() => Zo(o, h)).command(() => es(o, h)).run();
  }
  return !t || !S || !a ? l().command(() => u().wrapInList(h, r) ? !0 : c.clearNodes()).wrapInList(h, r).command(() => Zo(o, h)).command(() => es(o, h)).run() : l().command(() => {
    const W = u().wrapInList(h, r), K = S.filter((ne) => f.includes(ne.type.name));
    return o.ensureMarks(K), W ? !0 : c.clearNodes();
  }).wrapInList(h, r).command(() => Zo(o, h)).command(() => es(o, h)).run();
}, Um = (n, e = {}, t = {}) => ({ state: r, commands: i }) => {
  const { extendEmptyMarkRange: o = !1 } = t, s = ir(n, r.schema);
  return Pm(r, s, e) ? i.unsetMark(s, { extendEmptyMarkRange: o }) : i.setMark(s, e);
}, Gm = (n, e, t = {}) => ({ state: r, commands: i }) => {
  const o = nn(n, r.schema), s = nn(e, r.schema), a = Zs(r, o, t);
  let l;
  return r.selection.$anchor.sameParent(r.selection.$head) && (l = r.selection.$anchor.parent.attrs), a ? i.setNode(s, l) : i.setNode(o, {
    ...l,
    ...t
  });
}, Jm = (n, e = {}) => ({ state: t, commands: r }) => {
  const i = nn(n, t.schema);
  return Zs(t, i, e) ? r.lift(i) : r.wrapIn(i, e);
}, Xm = () => ({ state: n, dispatch: e }) => {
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
}, Qm = (n = {}) => ({ tr: e, dispatch: t, editor: r }) => {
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
}, Zm = (n, e = {}) => ({ tr: t, state: r, dispatch: i }) => {
  const { extendEmptyMarkRange: o = !1 } = e, { selection: s } = t, a = ir(n, r.schema), { $from: l, empty: c, ranges: u } = s;
  if (!i) return !0;
  if (c && o) {
    var d;
    let { from: f, to: h } = s;
    const m = Qc(l, a, (d = l.marks().find((g) => g.type === a)) === null || d === void 0 ? void 0 : d.attrs);
    m && (f = m.from, h = m.to), t.removeMark(f, h, a);
  } else u.forEach((f) => {
    t.removeMark(f.$from.pos, f.$to.pos, a);
  });
  return t.removeStoredMark(a), !0;
}, eg = (n) => ({ tr: e, state: t, dispatch: r }) => {
  const { selection: i } = t;
  let o, s;
  return typeof n == "number" ? (o = n, s = n) : n && "from" in n && "to" in n ? (o = n.from, s = n.to) : (o = i.from, s = i.to), r && e.doc.nodesBetween(o, s, (a, l) => {
    if (a.isText) return;
    const c = { ...a.attrs };
    delete c.dir, e.setNodeMarkup(l, void 0, c);
  }), !0;
}, tg = (n, e = {}) => ({ tr: t, state: r, dispatch: i }) => {
  let o = null, s = null;
  const a = su(typeof n == "string" ? n : n.name, r.schema);
  if (!a) return !1;
  a === "node" && (o = nn(n, r.schema)), a === "mark" && (s = ir(n, r.schema));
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
          const C = Math.max(y, u), S = Math.min(y + v.nodeSize, d);
          t.addMark(C, S, s.create({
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
}, ng = new Mn("__tiptap_decorations__"), rg = (n) => ({ tr: e, dispatch: t }) => (t && e.setMeta(ng, {
  type: "force",
  name: n
}), !0), ig = (n, e = {}) => ({ state: t, dispatch: r }) => {
  const i = nn(n, t.schema);
  return Sp(i, e)(t, r);
}, og = (n, e = {}) => ({ state: t, dispatch: r }) => {
  const i = nn(n, t.schema);
  return Cp(i, e)(t, r);
};
var sg = /* @__PURE__ */ yh({
  blur: () => Dp,
  clearContent: () => $p,
  clearNodes: () => Lp,
  command: () => Pp,
  createParagraphNear: () => zp,
  cut: () => Op,
  deleteCurrentNode: () => Fp,
  deleteNode: () => Bp,
  deleteRange: () => Kp,
  deleteSelection: () => jp,
  enter: () => Wp,
  exitCode: () => qp,
  extendMarkRange: () => Yp,
  first: () => Up,
  focus: () => Xp,
  forEach: () => Qp,
  insertContent: () => Zp,
  insertContentAt: () => em,
  insertDefaultBlock: () => tm,
  joinBackward: () => im,
  joinDown: () => rm,
  joinForward: () => om,
  joinItemBackward: () => sm,
  joinItemForward: () => am,
  joinTextblockBackward: () => lm,
  joinTextblockForward: () => cm,
  joinUp: () => nm,
  keyboardShortcut: () => dm,
  lift: () => fm,
  liftEmptyBlock: () => hm,
  liftListItem: () => pm,
  newlineInCode: () => mm,
  resetAttributes: () => gm,
  scrollIntoView: () => ym,
  selectAll: () => vm,
  selectNodeBackward: () => bm,
  selectNodeForward: () => xm,
  selectParentNode: () => wm,
  selectTextblockEnd: () => km,
  selectTextblockStart: () => Sm,
  setContent: () => Nm,
  setMark: () => Om,
  setMeta: () => Fm,
  setNode: () => Bm,
  setNodeSelection: () => Km,
  setTextDirection: () => Hm,
  setTextSelection: () => _m,
  sinkListItem: () => jm,
  splitBlock: () => Wm,
  splitListItem: () => qm,
  toggleList: () => Ym,
  toggleMark: () => Um,
  toggleNode: () => Gm,
  toggleWrap: () => Jm,
  undoInputRule: () => Xm,
  unsetAllMarks: () => Qm,
  unsetMark: () => Zm,
  unsetTextDirection: () => eg,
  updateAttributes: () => tg,
  updateDecorations: () => rg,
  wrapIn: () => ig,
  wrapInList: () => og
});
typeof process < "u" && process.env.NODE_ENV;
function ag(n) {
  return Object.prototype.toString.call(n).slice(8, -1);
}
function to(n) {
  return ag(n) !== "Object" ? !1 : n.constructor === Object && Object.getPrototypeOf(n) === Object.prototype;
}
function uu(n, e) {
  const t = { ...n };
  return to(n) && to(e) && Object.keys(e).forEach((r) => {
    to(e[r]) && to(n[r]) ? t[r] = uu(n[r], e[r]) : t[r] = e[r];
  }), t;
}
var du = class {
  constructor(n = {}) {
    this.type = "extendable", this.parent = null, this.child = null, this.name = "", this.config = { name: this.name }, this.config = {
      ...this.config,
      ...n
    }, this.name = this.config.name;
  }
  get options() {
    return { ...ys(Ei(this, "addOptions", { name: this.name })) };
  }
  get storage() {
    return { ...ys(Ei(this, "addStorage", {
      name: this.name,
      options: this.options
    })) };
  }
  configure(n = {}) {
    const e = this.extend({
      ...this.config,
      addOptions: () => uu(this.options, n)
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
}, lg = class fu extends du {
  constructor(...e) {
    super(...e), this.type = "mark";
  }
  /**
  * Create a new Mark instance
  * @param config - Mark configuration object or a function that returns a configuration object
  */
  static create(e = {}) {
    const t = typeof e == "function" ? e() : e;
    return new fu(t);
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
}, gn = class hu extends du {
  constructor(...e) {
    super(...e), this.type = "extension";
  }
  /**
  * Create a new Extension instance
  * @param config - Extension configuration object or a function that returns a configuration object
  */
  static create(e = {}) {
    const t = typeof e == "function" ? e() : e;
    return new hu(t);
  }
  configure(e) {
    return super.configure(e);
  }
  extend(e) {
    const t = typeof e == "function" ? e() : e;
    return super.extend(t);
  }
};
gn.create({
  name: "clipboardTextSerializer",
  addOptions() {
    return { blockSeparator: void 0 };
  },
  addProseMirrorPlugins() {
    return [new Pn({
      key: new Mn("clipboardTextSerializer"),
      props: { clipboardTextSerializer: () => {
        const { editor: n } = this, { state: e, schema: t } = n, { doc: r, selection: i } = e, o = Im(t), { blockSeparator: s } = this.options, a = {
          ...s !== void 0 ? { blockSeparator: s } : {},
          textSerializers: o
        };
        return [...i.ranges].sort((l, c) => l.$from.pos - c.$from.pos).map(({ $from: l, $to: c }) => Rm(r, {
          from: l.pos,
          to: c.pos
        }, a)).join(s ?? `

`);
      } }
    })];
  }
});
gn.create({
  name: "commands",
  addCommands() {
    return { ...sg };
  }
});
gn.create({
  name: "delete",
  onUpdate({ transaction: n, appendedTransactions: e }) {
    var t, r;
    const i = () => {
      var o, s, a;
      if ((o = (s = this.editor.options.coreExtensionOptions) === null || s === void 0 || (s = s.delete) === null || s === void 0 || (a = s.filterTransaction) === null || a === void 0 ? void 0 : a.call(s, n)) !== null && o !== void 0 ? o : n.getMeta("y-sync$")) return;
      const l = Em(n.before, [n, ...e]);
      Lm(l).forEach((u) => {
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
        if (u instanceof Tn) {
          var f, h;
          const m = c.slice(d).map(u.from, -1), g = c.slice(d).map(u.to), v = c.invert().map(m, -1), y = c.invert().map(g), x = m > 0 ? (f = l.doc.nodeAt(m - 1)) === null || f === void 0 ? void 0 : f.marks.some((S) => S.eq(u.mark)) : !1, C = (h = l.doc.nodeAt(g)) === null || h === void 0 ? void 0 : h.marks.some((S) => S.eq(u.mark));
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
            partial: !!(C || x),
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
gn.create({
  name: "drop",
  addProseMirrorPlugins() {
    return [new Pn({
      key: new Mn("tiptapDrop"),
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
gn.create({
  name: "editable",
  addProseMirrorPlugins() {
    return [new Pn({
      key: new Mn("editable"),
      props: { editable: () => this.editor.options.editable }
    })];
  }
});
const cg = new Mn("focusEvents");
gn.create({
  name: "focusEvents",
  addProseMirrorPlugins() {
    const { editor: n } = this;
    return [new Pn({
      key: cg,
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
gn.create({
  name: "keymap",
  addKeyboardShortcuts() {
    const n = () => this.editor.commands.first(({ commands: s }) => [
      () => s.undoInputRule(),
      () => s.command(({ tr: a }) => {
        const { selection: l, doc: c } = a, { empty: u, $anchor: d } = l, { pos: f, parent: h } = d, m = d.parent.isTextblock && f > 0 ? a.doc.resolve(f - 1) : d, g = m.parent.type.spec.isolating, v = d.pos - d.parentOffset, y = g && m.parent.childCount === 1 ? v === d.pos : qr.atStart(c).from === f;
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
    return Co() || ou() ? o : i;
  },
  addProseMirrorPlugins() {
    return [new Pn({
      key: new Mn("clearDocument"),
      appendTransaction: (n, e, t) => {
        if (n.some((h) => h.getMeta("composition"))) return;
        const r = n.some((h) => h.docChanged) && !e.doc.eq(t.doc), i = n.some((h) => h.getMeta("preventClearDocument"));
        if (!r || i) return;
        const { empty: o, from: s, to: a } = e.selection, l = qr.atStart(e.doc).from, c = qr.atEnd(e.doc).to;
        if (o || !(s === l && a === c) || !lu(t.doc)) return;
        const u = t.tr, d = Gc({
          state: t,
          transaction: u
        }), { commands: f } = new Ip({
          editor: this.editor,
          state: d
        });
        if (f.clearNodes(), !!u.steps.length)
          return u;
      }
    })];
  }
});
gn.create({
  name: "paste",
  addProseMirrorPlugins() {
    return [new Pn({
      key: new Mn("tiptapPaste"),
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
gn.create({
  name: "tabindex",
  addOptions() {
    return { value: void 0 };
  },
  addProseMirrorPlugins() {
    return [new Pn({
      key: new Mn("tabindex"),
      props: { attributes: () => {
        var n;
        return !this.editor.isEditable && this.options.value === void 0 ? {} : { tabindex: (n = this.options.value) !== null && n !== void 0 ? n : "0" };
      } }
    })];
  }
});
gn.create({
  name: "textDirection",
  addOptions() {
    return { direction: void 0 };
  },
  addGlobalAttributes() {
    if (!this.options.direction) return [];
    const { nodeExtensions: n } = au(this.extensions);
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
    return [new Pn({
      key: new Mn("textDirection"),
      props: { attributes: () => {
        const n = this.options.direction;
        return n ? { dir: n } : {};
      } }
    })];
  }
});
const ug = /* @__PURE__ */ new Set(["b", "strong", "i", "em", "u", "s", "strike", "br", "div", "p", "span", "a"]), dg = /* @__PURE__ */ new Set([
  "font-family",
  "font-size",
  "font-weight",
  "font-style",
  "text-decoration",
  "text-align",
  "color"
]), fg = /^(https?:\/\/|mailto:)/i;
function hg(n) {
  if (!n) return "";
  const e = [];
  for (const t of n.split(";")) {
    const r = t.indexOf(":");
    if (r < 0) continue;
    const i = t.slice(0, r).trim().toLowerCase(), o = t.slice(r + 1).trim();
    dg.has(i) && o && e.push(`${i}: ${o}`);
  }
  return e.join("; ");
}
function vs(n) {
  if (n.nodeType === Node.TEXT_NODE) return n;
  if (n.nodeType !== Node.ELEMENT_NODE) return document.createTextNode("");
  const e = n, t = e.tagName.toLowerCase(), r = () => {
    const a = document.createDocumentFragment();
    for (const l of Array.from(e.childNodes)) a.appendChild(vs(l));
    return a;
  };
  if (!ug.has(t)) return r();
  if (t === "a") {
    const a = e.getAttribute("href") || "";
    if (!fg.test(a)) return r();
  }
  const i = document.createElement(t), o = e.getAttribute("style"), s = hg(o || "");
  if (s && i.setAttribute("style", s), t === "span") {
    const a = e.getAttribute("data-text-style");
    a && i.setAttribute("data-text-style", a);
  }
  if (t === "a") {
    i.setAttribute("href", e.getAttribute("href"));
    const a = e.getAttribute("target"), l = e.getAttribute("rel");
    a && i.setAttribute("target", a), l && i.setAttribute("rel", l);
  }
  for (const a of Array.from(e.childNodes)) i.appendChild(vs(a));
  return i;
}
function pu(n) {
  return n.replace(/&nbsp;/g, " ").replace(/\u00A0/g, " ");
}
function pg(n) {
  const e = pu(n);
  if (!e || !e.includes("<")) return e;
  const t = document.createElement("template");
  t.innerHTML = e;
  const r = document.createDocumentFragment();
  for (const s of Array.from(t.content.childNodes)) r.appendChild(vs(s));
  const i = document.createElement("div");
  return i.appendChild(r), i.innerHTML.replace(/<strong(\s|>)/gi, "<b$1").replace(/<\/strong>/gi, "</b>").replace(/<em(\s|>)/gi, "<i$1").replace(/<\/em>/gi, "</i>").replace(/<p([^>]*)><\/p>/gi, "<p$1><br></p>");
}
function lb(n) {
  const e = pu(n);
  if (!e || !e.includes("<")) return e;
  const t = document.createElement("template");
  return t.innerHTML = e, (t.content.textContent || "").replace(/\u00A0/g, " ").replace(/[ \t]+\n/g, `
`).replace(/\n{3,}/g, `

`).trim();
}
function cb(n) {
  return n.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
function mg(n) {
  return n.replace(/<span data-type="token"[^>]*>\{\{([^{}]+)\}\}<\/span>/g, "{{$1}}");
}
function Ga(n) {
  return n.replace(/\{\{([^{}]+)\}\}/g, (e, t) => `<span data-type="token" data-field="${t}">{{${t}}}</span>`);
}
const gg = { text: "#52525b" }, yg = ({ node: n, selected: e, extension: t, editor: r, view: i, getPos: o }) => {
  var f;
  const s = n.attrs.field ?? "", a = t.options, l = ((f = a.resolve) == null ? void 0 : f.call(a, s)) ?? null, c = (l == null ? void 0 : l.color) ?? gg, u = (l == null ? void 0 : l.label) ?? `{{${s}}}`, d = l == null ? void 0 : l.nested;
  return /* @__PURE__ */ p(
    md,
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
        var C, S;
        if (h.button !== 0 || !r.isEditable) return;
        h.preventDefault(), r.isFocused || r.commands.focus();
        const m = typeof o == "function" ? o() : null;
        if (m == null) return;
        const g = h.currentTarget.getBoundingClientRect();
        if (i.state.selection instanceof cn && i.state.selection.from === m) {
          const N = r.commands.activateTokenPart;
          if (N != null && N(m)) {
            (C = a.onTokenClick) == null || C.call(a, s, g, m);
            return;
          }
        }
        const y = i.state.doc.resolve(m), x = y.nodeAfter;
        x && cn.isSelectable(x) && i.dispatch(i.state.tr.setSelection(new cn(y))), (S = a.onTokenClick) == null || S.call(a, s, g, m);
      },
      children: d ? /* @__PURE__ */ p("span", { className: "rt-token-nested", children: u }) : u
    }
  );
}, vg = Ad.extend({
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
    return pd(yg);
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
    return ["span", hd({ "data-type": "token" }, e), `{{${n.attrs.field ?? ""}}}`];
  },
  renderText({ node: n }) {
    return `{{${n.attrs.field ?? ""}}}`;
  }
});
function Dt(n) {
  var e;
  return !!n && ((e = n.type) == null ? void 0 : e.name) === "token";
}
function Ti(n) {
  var e;
  return Dt(n) ? String(((e = n.attrs) == null ? void 0 : e.field) ?? "") : "";
}
function bg(n, e) {
  const t = n.resolve(e);
  if (!Dt(t.nodeAfter)) return null;
  const r = t.parent;
  let i = t.parentOffset, o = 0;
  for (; o < r.childCount && i !== 0; ) {
    const a = r.child(o);
    if (i < a.nodeSize) return null;
    i -= a.nodeSize, o++;
  }
  if (i !== 0) return null;
  const s = r.maybeChild(o);
  return Dt(s) ? { parent: r, index: o, node: s } : null;
}
function kr(n, e, t) {
  return Dt(n) && Dt(e) && t(Ti(n), Ti(e));
}
function _n(n, e, t) {
  const r = bg(n, e);
  if (!r) return null;
  const { parent: i, index: o } = r;
  let s = o, a = o;
  for (; s > 0; ) {
    const h = i.maybeChild(s - 1), m = i.maybeChild(s);
    if (!kr(h, m, t)) break;
    s--;
  }
  for (; a + 1 < i.childCount; ) {
    const h = i.maybeChild(a), m = i.maybeChild(a + 1);
    if (!kr(h, m, t)) break;
    a++;
  }
  let l = e;
  for (let h = o - 1; h >= s; h--) l -= i.child(h).nodeSize;
  let c = e + i.child(o).nodeSize;
  for (let h = o + 1; h <= a; h++) c += i.child(h).nodeSize;
  const u = [], d = [];
  let f = l;
  for (let h = s; h <= a; h++)
    u.push(f), d.push(Ti(i.child(h))), f += i.child(h).nodeSize;
  return { start: l, end: c, positions: u, keys: d };
}
function jr(n, e, t) {
  const r = n.resolve(e);
  return r.parentOffset <= 0 || r.parentOffset >= r.parent.content.size ? !1 : kr(r.nodeBefore, r.nodeAfter, t);
}
function Wr(n, e, t) {
  const r = n.resolve(e), i = r.nodeBefore, o = r.nodeAfter;
  return kr(i, o, t) ? _n(n, e - i.nodeSize, t) : Dt(o) ? _n(n, e, t) : Dt(i) ? _n(n, e - i.nodeSize, t) : null;
}
function bs(n, e, t) {
  const r = n.resolve(e), i = r.nodeAfter, o = r.nodeBefore;
  return !Dt(i) || !kr(o, i, t) ? null : Ti(o);
}
function xg(n, e) {
  const t = /* @__PURE__ */ new Map();
  return n.descendants((r, i, o, s) => {
    if (r.type.name !== "token") return;
    const a = o == null ? void 0 : o.maybeChild(s - 1), l = o == null ? void 0 : o.maybeChild(s + 1);
    return t.set(i, {
      linkedPrev: kr(a, r, e),
      linkedNext: kr(r, l, e)
    }), !1;
  }), t;
}
function wg(n, e, t, r) {
  if (e == null || !t || !r || t.left === 0 && t.right === 0 && r.left === 0 && r.right === 0) return n.start;
  const i = Math.min(t.left, r.left), o = Math.max(t.right, r.right);
  return e < (i + o) / 2 ? n.start : n.end;
}
function kg(n, e, t, r, i) {
  var l, c, u, d;
  if (e.kind === "node") {
    const f = n.nodeAt(e.pos);
    if (!Dt(f)) return null;
    const h = _n(n, e.pos, i);
    if (!h || h.positions.length <= 1) return null;
    const m = h.positions.indexOf(e.pos);
    return m < 0 ? null : r ? t === "ArrowLeft" ? { kind: "text", anchor: e.pos + f.nodeSize, head: h.start } : { kind: "text", anchor: e.pos, head: h.end } : t === "ArrowLeft" ? m > 0 ? { kind: "node", pos: h.positions[m - 1] } : { kind: "text", anchor: h.start, head: h.start } : m < h.positions.length - 1 ? { kind: "node", pos: h.positions[m + 1] } : { kind: "text", anchor: h.end, head: h.end };
  }
  const { anchor: o, head: s } = e;
  if (!r) {
    if (!e.empty) return null;
    const f = e.from;
    let h = null;
    if (t === "ArrowLeft")
      if (jr(n, f, i))
        h = ((l = Wr(n, f, i)) == null ? void 0 : l.start) ?? null;
      else {
        const m = n.resolve(f).nodeBefore;
        if (Dt(m)) {
          const g = _n(n, f - m.nodeSize, i);
          g && g.positions.length > 1 && g.end === f && (h = g.start);
        }
      }
    else if (jr(n, f, i))
      h = ((c = Wr(n, f, i)) == null ? void 0 : c.end) ?? null;
    else {
      const m = n.resolve(f).nodeAfter;
      if (Dt(m)) {
        const g = _n(n, f, i);
        g && g.positions.length > 1 && g.start === f && (h = g.end);
      }
    }
    return h == null ? null : { kind: "text", anchor: h, head: h };
  }
  let a = null;
  if (t === "ArrowLeft")
    if (jr(n, s, i))
      a = ((u = Wr(n, s, i)) == null ? void 0 : u.start) ?? null;
    else {
      const f = n.resolve(s).nodeBefore;
      if (Dt(f)) {
        const h = _n(n, s - f.nodeSize, i);
        h && h.positions.length > 1 && h.end === s && (a = h.start);
      }
    }
  else if (jr(n, s, i))
    a = ((d = Wr(n, s, i)) == null ? void 0 : d.end) ?? null;
  else {
    const f = n.resolve(s).nodeAfter;
    if (Dt(f)) {
      const h = _n(n, s, i);
      h && h.positions.length > 1 && h.start === s && (a = h.end);
    }
  }
  return a == null || a === s ? null : { kind: "text", anchor: o, head: a };
}
function Ja(n, e, t) {
  if (e.kind === "node") {
    const a = n.nodeAt(e.pos);
    return Dt(a) && bs(n, e.pos, t) != null ? e.pos : null;
  }
  if (e.empty) return null;
  const { from: r, to: i } = e;
  if (r >= i) return null;
  const o = n.nodeAt(r);
  if (!Dt(o)) return null;
  if (r + o.nodeSize === i)
    return bs(n, r, t) != null ? r : null;
  const s = _n(n, r, t);
  return s && s.start === r && s.end === i && s.positions.length > 1 ? s.positions[s.positions.length - 1] : null;
}
const Jn = new Mn("tokenCompounds"), ts = { activePos: null, savedSelection: null, savedDoc: null };
function Xa() {
  return typeof performance < "u" && typeof performance.now == "function" ? performance.now() : Date.now();
}
function xs(n) {
  var t, r;
  const e = n;
  return !e || e.nodeType !== 1 ? null : (t = e.classList) != null && t.contains("rt-token") ? e : ((r = e.querySelector) == null ? void 0 : r.call(e, ".rt-token")) ?? null;
}
function ns(n) {
  return n instanceof cn && Dt(n.node) ? { kind: "node", pos: n.from } : n instanceof Xt ? {
    kind: "text",
    anchor: n.anchor,
    head: n.head,
    from: n.from,
    to: n.to,
    empty: n.empty
  } : null;
}
function Qa(n, e, t) {
  const r = n.nodeAt(e);
  if (!Dt(r)) return null;
  const i = bs(n, e, t);
  return i == null ? null : { key: Ti(r), parentKey: i };
}
function Sg(n, e) {
  const t = xg(n.state.doc, e);
  for (const [r, i] of t) {
    const o = xs(n.nodeDOM(r));
    o && (i.linkedPrev ? o.dataset.linkedPrev = "true" : delete o.dataset.linkedPrev, i.linkedNext ? o.dataset.linkedNext = "true" : delete o.dataset.linkedNext);
  }
}
const Cg = gn.create({
  name: "tokenCompounds",
  addOptions() {
    return {
      related: null,
      onActivate: null,
      onCancel: null
    };
  },
  addCommands() {
    const n = this.editor, e = this.options, t = (i, o) => {
      var s;
      return ((s = e.related) == null ? void 0 : s.call(e, i, o)) ?? !1;
    }, r = (i, o, s) => {
      var l;
      const a = xs(n.view.nodeDOM(i));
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
          const u = ns(o.selection);
          l = u ? Ja(o.doc, u, t) : null;
        }
        if (l == null) return !1;
        const c = Qa(o.doc, l, t);
        return c ? (a && (s.setMeta(Jn, {
          type: "activate",
          pos: l,
          selection: o.selection,
          doc: o.doc
        }), a(s), r(l, c.key, c.parentKey)), !0) : !1;
      },
      cancelTokenActivation: () => ({ state: i, tr: o, dispatch: s }) => {
        var l;
        const a = Jn.getState(i);
        if (!(a != null && a.activePos)) return !1;
        if (s) {
          if (a.savedDoc === i.doc && a.savedSelection)
            o.setSelection(a.savedSelection);
          else {
            const c = i.doc.nodeAt(a.activePos);
            Dt(c) && cn.isSelectable(c) && o.setSelection(cn.create(i.doc, a.activePos));
          }
          o.setMeta(Jn, { type: "cancel" }), s(o), n.view.focus(), (l = e.onCancel) == null || l.call(e);
        }
        return !0;
      },
      replaceTokenPart: (i, o) => ({ state: s, tr: a, dispatch: l }) => {
        var f, h;
        const c = ((f = Jn.getState(s)) == null ? void 0 : f.activePos) ?? null;
        let u = o ?? c;
        if (u == null && s.selection instanceof cn && Dt(s.selection.node) && (u = s.selection.from), u == null) return !1;
        const d = s.doc.nodeAt(u);
        if (!Dt(d)) return !1;
        if (String(((h = d.attrs) == null ? void 0 : h.field) ?? "") !== i) {
          a.setNodeMarkup(u, void 0, { ...d.attrs, field: i });
          const m = a.doc.resolve(u);
          Dt(m.nodeAfter) && cn.isSelectable(m.nodeAfter) && a.setSelection(cn.create(a.doc, u));
        }
        return a.setMeta(Jn, { type: "clear" }), l && l(a), !0;
      }
    };
  },
  addProseMirrorPlugins() {
    const n = this.options, e = (c, u) => {
      var d;
      return ((d = n.related) == null ? void 0 : d.call(n, c, u)) ?? !1;
    };
    let t = null, r = null;
    const i = (c) => {
      const u = c, d = c.target;
      !t || typeof u.clientX != "number" || !(d instanceof Node) || !t.dom.contains(d) || (r = { x: u.clientX, at: Xa() });
    }, o = () => r && Xa() - r.at < 1200 ? r.x : null, s = (c) => {
      const u = c;
      return !u || typeof u.getBoundingClientRect != "function" ? null : u.getBoundingClientRect();
    }, a = (c, u, d) => {
      const f = s(c.nodeDOM(u.positions[0])), h = s(c.nodeDOM(u.positions[u.positions.length - 1]));
      return wg(u, d, f, h);
    }, l = (c, u) => {
      var h;
      const d = Qa(c.state.doc, u, e);
      if (!d) return !1;
      c.dispatch(
        c.state.tr.setMeta(Jn, {
          type: "activate",
          pos: u,
          selection: c.state.selection,
          doc: c.state.doc
        })
      );
      const f = xs(c.nodeDOM(u));
      return (h = n.onActivate) == null || h.call(n, {
        pos: u,
        key: d.key,
        parentKey: d.parentKey,
        anchor: f,
        rect: (f == null ? void 0 : f.getBoundingClientRect()) ?? null
      }), !0;
    };
    return [
      new Pn({
        key: Jn,
        state: {
          init: () => ts,
          apply(c, u) {
            const d = c.getMeta(Jn);
            if ((d == null ? void 0 : d.type) === "activate")
              return { activePos: d.pos, savedSelection: d.selection, savedDoc: d.doc };
            if ((d == null ? void 0 : d.type) === "cancel" || (d == null ? void 0 : d.type) === "clear") return ts;
            if (u.activePos != null && c.docChanged) {
              const f = c.mapping.mapResult(u.activePos, 1);
              return f.deleted ? ts : { ...u, activePos: f.pos, savedDoc: null, savedSelection: null };
            }
            return u;
          }
        },
        props: {
          handleKeyDown(c, u) {
            if (!c.editable || u.defaultPrevented || tn(u) || u.metaKey || u.ctrlKey || u.altKey || c.composing) return !1;
            if (u.key === "ArrowLeft" || u.key === "ArrowRight") {
              const d = ns(c.state.selection);
              if (!d) return !1;
              const f = kg(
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
                if (!Dt(m) || !cn.isSelectable(m)) return !1;
                h.setSelection(cn.create(c.state.doc, f.pos));
              } else
                h.setSelection(Xt.create(c.state.doc, f.anchor, f.head));
              return c.dispatch(h), !0;
            }
            if (u.key === "Enter" && !u.shiftKey) {
              const d = ns(c.state.selection);
              if (!d) return !1;
              const f = Ja(c.state.doc, d, e);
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
              if (!h || !jr(c.state.doc, h.pos, e)) return !1;
              const m = Wr(c.state.doc, h.pos, e);
              if (!m) return !1;
              d.preventDefault(), d.stopPropagation();
              const g = a(c, m, d.clientX);
              return c.focus(), c.dispatch(
                c.state.tr.setSelection(Xt.create(c.state.doc, g, g))
              ), !0;
            }
          }
        },
        appendTransaction(c, u, d) {
          if (!t || t.composing || !t.editable || !c.some((g) => g.selectionSet || g.docChanged)) return null;
          const f = d.selection;
          if (!(f instanceof Xt) || !f.empty || !jr(d.doc, f.from, e)) return null;
          const h = Wr(d.doc, f.from, e);
          if (!h) return null;
          const m = a(t, h, o());
          return m === f.from ? null : d.tr.setSelection(Xt.create(d.doc, m, m));
        },
        view(c) {
          t = c;
          let u = !1, d = null;
          const f = () => {
            u || c.isDestroyed || Sg(c, e);
          };
          return typeof MutationObserver < "u" && (d = new MutationObserver(f), d.observe(c.dom, { childList: !0, subtree: !0 })), queueMicrotask(f), {
            update(h) {
              t = h, f();
            },
            destroy() {
              u = !0, d == null || d.disconnect(), d = null, t === c && (t = null);
            }
          };
        }
      })
    ];
  }
}), Ng = 240, Mg = 280, Eg = ({ props: n, onApi: e }) => {
  const t = Lo();
  Li(typeof document < "u" ? document : null);
  const r = k(e);
  r.current = e, le(() => {
    r.current(t);
  }, [t]);
  const i = k(null);
  le(() => {
    var s;
    t.pointerDriven || Wn((s = i.current) == null ? void 0 : s.querySelector(".ui-item-highlighted"));
  }, [t.highlightedIndex, t.pointerDriven]), le(() => {
    n.items.length > 0 && t.highlightedIndex === -1 && t.setHighlighted(0, "keyboard");
  }, [n.items.length, t.highlightedIndex, t]);
  const o = Pi();
  return /* @__PURE__ */ p(zi.Provider, { value: t, children: /* @__PURE__ */ p(
    "div",
    {
      role: "listbox",
      "data-token-popup": !0,
      className: "ui-menu rounded-lg shadow-xl p-1 flex flex-col min-w-[220px] overflow-y-auto",
      style: { width: Mg, maxHeight: Ng },
      onMouseDown: (s) => s.preventDefault(),
      children: /* @__PURE__ */ p("div", { ref: i, children: n.items.map((s) => /* @__PURE__ */ p(
        Tg,
        {
          item: s,
          d: o,
          command: () => n.command({ field: s.key })
        },
        s.key
      )) })
    }
  ) });
}, Tg = ({ item: n, d: e, command: t }) => {
  const { highlighted: r, pointerMove: i } = Xl({
    label: () => n.label,
    activate: t
  }), o = bt(), s = { padding: `${G(8, 12, o)}px ${G(12, 16, o)}px`, fontSize: G(12, 14, o) };
  return /* @__PURE__ */ A(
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
}, Za = () => {
  let n = null;
  const e = (r) => {
    n && (n.props = r, n.holder.style.display = r.items.length > 0 ? "" : "none", n.root.render(
      /* @__PURE__ */ p(Eg, { props: r, onApi: (i) => {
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
      const o = Rd(i);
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
        if (a === "Enter" && tn(r)) return !1;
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
}, Ag = lg.create({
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
}), co = new Mn("retainedSelectionHighlight"), Rg = gn.create({
  name: "retainedSelectionHighlight",
  addProseMirrorPlugins() {
    return [
      new Pn({
        key: co,
        state: {
          init: () => ({ held: !1, decorations: Wi.empty }),
          apply(n, e) {
            const t = n.getMeta(co), r = t ? t.held : e.held;
            if (!r) return { held: !1, decorations: Wi.empty };
            const { from: i, to: o, empty: s } = n.selection;
            return {
              held: r,
              decorations: s ? Wi.empty : Wi.create(n.doc, [bd.inline(i, o, { class: "rt-retained-selection" })])
            };
          }
        },
        props: {
          decorations(n) {
            var e;
            return (e = co.getState(n)) == null ? void 0 : e.decorations;
          }
        }
      })
    ];
  }
}), ub = {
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
function mu(n, e) {
  const t = n.state.doc.resolve(e).nodeBefore;
  return t && t.type.name === "token" ? t.attrs.field ?? "" : null;
}
function Ig(n) {
  const e = n.state.selection.$from, t = e.nodeBefore;
  if (!(t != null && t.isText)) return null;
  const r = t.text || "", i = r.lastIndexOf(".");
  if (i < 0) return null;
  const o = e.pos - r.length + i, s = mu(n, o);
  return s == null ? null : { chipKey: s, dotPos: o };
}
const Dg = St.forwardRef(({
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
  onSelectionChange: f,
  tokenRelationship: h,
  onTokenPartActivate: m,
  onTokenPartCancel: g
}, v) => {
  const y = rn(), x = (y == null ? void 0 : y.mode) ?? "dark", C = (y == null ? void 0 : y.accent) ?? "zinc", S = k(l);
  S.current = l;
  const N = k(c);
  N.current = c;
  const M = k(u);
  M.current = u;
  const F = k(d);
  F.current = d;
  const E = k(f);
  E.current = f;
  const w = k(h);
  w.current = h;
  const D = k(m);
  D.current = m;
  const $ = k(g);
  $.current = g;
  const R = k(null), W = k(null), K = k(e);
  K.current = e;
  const ne = k(r);
  ne.current = r;
  const ce = k(a);
  ce.current = a;
  const ue = k(null), j = (J) => {
    var Ae;
    const he = J.getAttributes("textStyle"), Ne = J.getAttributes("reportTextStyle"), { from: De, to: oe, empty: I } = J.state.selection;
    let ae = !1, V = !1, we = !1;
    if (!I) {
      const ht = /* @__PURE__ */ new Set(), et = /* @__PURE__ */ new Set(), be = /* @__PURE__ */ new Set();
      J.state.doc.nodesBetween(De, oe, ($e) => {
        if (!$e.isText) return;
        const P = $e.marks.find((ye) => ye.type.name === "textStyle");
        ht.add((P == null ? void 0 : P.attrs.fontFamily) || ""), et.add((P == null ? void 0 : P.attrs.fontSize) || "");
        const X = $e.marks.find((ye) => ye.type.name === "reportTextStyle");
        be.add((X == null ? void 0 : X.attrs.styleId) || "");
      }), ae = ht.size > 1, V = et.size > 1, we = be.size > 1;
    }
    const me = {
      bold: J.isActive("bold"),
      italic: J.isActive("italic"),
      underline: J.isActive("underline"),
      strike: J.isActive("strike"),
      link: J.isActive("link"),
      color: he.color || "",
      fontFamily: he.fontFamily || "",
      fontSize: he.fontSize || "",
      textStyle: Ne.styleId || "",
      hasSelection: !I,
      fontFamilyMixed: ae,
      fontSizeMixed: V,
      textStyleMixed: we
    }, Me = ue.current;
    Me && Me.bold === me.bold && Me.italic === me.italic && Me.underline === me.underline && Me.strike === me.strike && Me.link === me.link && Me.color === me.color && Me.fontFamily === me.fontFamily && Me.fontSize === me.fontSize && Me.textStyle === me.textStyle && Me.hasSelection === me.hasSelection && Me.fontFamilyMixed === me.fontFamilyMixed && Me.fontSizeMixed === me.fontSizeMixed && Me.textStyleMixed === me.textStyleMixed || (ue.current = me, (Ae = ce.current) == null || Ae.call(ce, me));
  }, ee = (J) => {
    var I;
    const he = J.state.selection;
    let Ne = null;
    he instanceof cn && he.node.type.name === "token" ? (Ne = { key: he.node.attrs.field ?? "", pos: he.from }, R.current = he.from) : R.current != null && (R.current = J.state.tr.mapping.map(R.current));
    const De = W.current, oe = De && Ne && De.key === Ne.key && De.pos === Ne.pos;
    !De && !Ne || oe || (W.current = Ne, (I = E.current) == null || I.call(E, Ne));
  }, fe = (J) => {
    const he = pg(mg(J));
    return /^(<p[^>]*>(?:<br\s*\/?>)?<\/p>)+$/.test(he) ? "" : he;
  }, Ie = St.useMemo(() => {
    const J = {
      char: "@",
      // Any prefix — `@` fires mid-word too (emails aren't a concern in the
      // film-schedule text blocks); a space-only prefix made the popup feel
      // dead when typing after a letter.
      allowedPrefixes: null,
      items: ({ query: oe }) => {
        var I;
        return ((I = N.current) == null ? void 0 : I.call(N, oe)) ?? [];
      },
      command: ({ editor: oe, range: I, props: ae }) => {
        oe.chain().focus().insertContentAt(I, { type: "token", attrs: { field: ae.field } }).run();
      },
      render: Za
    }, he = vg.configure({
      resolve: S.current ?? null,
      suggestion: J,
      onTokenClick: (oe, I, ae) => {
        var V;
        R.current = ae, (V = F.current) == null || V.call(F, oe, I, ae);
      }
    }), Ne = gn.create({
      name: "tokenAttributeSuggestion",
      addProseMirrorPlugins() {
        return [
          Td({
            pluginKey: new Mn("tokenAttributeSuggestion"),
            editor: this.editor,
            char: ".",
            // The gate is `shouldShow` (a chip must sit immediately before the
            // dot), not the prefix rule — the prefix here is an atom, not text.
            allowedPrefixes: null,
            decorationClass: "suggestion-attr",
            shouldShow: ({ editor: oe, range: I }) => mu(oe, I.from) != null,
            items: ({ editor: oe, query: I }) => {
              var V;
              const ae = Ig(oe);
              return ae ? ((V = M.current) == null ? void 0 : V.call(M, ae.chipKey, I)) ?? [] : [];
            },
            command: ({ editor: oe, range: I, props: ae }) => {
              oe.chain().focus().insertContentAt(I, { type: "token", attrs: { field: ae.field } }).run();
            },
            render: Za
          })
        ];
      }
    }), De = Cg.configure({
      related: (oe, I) => {
        var ae;
        return ((ae = w.current) == null ? void 0 : ae.call(w, oe, I)) ?? !1;
      },
      onActivate: (oe) => {
        var I;
        return (I = D.current) == null ? void 0 : I.call(D, oe);
      },
      onCancel: () => {
        var oe;
        return (oe = $.current) == null ? void 0 : oe.call($);
      }
    });
    return [he, Ne, De];
  }, []), L = St.useMemo(() => {
    if (!(!o && !s))
      return {
        role: "textbox",
        "aria-multiline": "true",
        ...s ? { "aria-labelledby": s } : { "aria-label": o ?? "" }
      };
  }, [o, s]), Pe = St.useMemo(
    () => L ? { attributes: L } : void 0,
    [L]
  ), pe = gd({
    immediatelyRender: !1,
    /* TipTap owns the editable node; `editorProps.attributes` is its supported
       hook for ARIA. An unnamed rich-text region is announced as a bare
       "textbox" — consumers pass the block's name ("Notes", "Call sheet
       prose"). */
    ...Pe ? { editorProps: Pe } : {},
    extensions: [
      xd,
      wd.configure({ placeholder: t }),
      kd,
      Sd,
      Cd,
      Ag,
      Rg,
      Nd,
      Ed,
      // Links: typed/pasted URLs auto-link; anchors open in a new tab and are
      // inert while editing (openOnClick false). Stored HTML keeps the <a>
      // (sanitizer whitelists it) so print/PDF anchors stay clickable.
      Md.configure({
        openOnClick: !1,
        autolink: !0,
        linkOnPaste: !0,
        HTMLAttributes: { target: "_blank", rel: "noreferrer" }
      }),
      ...Ie
    ],
    content: Ga(n || ""),
    editable: !r,
    onUpdate: ({ editor: J }) => {
      K.current(fe(J.getHTML()));
    },
    // Every transaction — including storedMarks-only toggles with a collapsed
    // caret, which never reach `update` (doc unchanged) yet DO change what
    // the next keystroke applies. reportState skips unchanged values.
    onTransaction: ({ editor: J }) => {
      j(J), ee(J);
    }
  });
  return le(() => {
    if (!pe || pe.isFocused) return;
    fe(pe.getHTML()) !== n && (ue.current = null, pe.commands.setContent(Ga(n || ""), { emitUpdate: !1 }), j(pe));
  }, [n, pe]), le(() => {
    pe && pe.setEditable(!r);
  }, [r, pe]), le(() => {
    pe && (ue.current = null, j(pe), ee(pe));
  }, [pe]), Ns(v, () => ({
    exec: (J, he, Ne) => {
      if (!pe || ne.current) return;
      const De = pe.chain(), oe = (Ne == null ? void 0 : Ne.focus) === !1 ? De : De.focus();
      switch (J) {
        case "bold":
          oe.toggleBold().run();
          break;
        case "italic":
          oe.toggleItalic().run();
          break;
        case "underline":
          oe.toggleUnderline().run();
          break;
        case "strikeThrough":
          oe.toggleStrike().run();
          break;
        case "foreColor":
          he && oe.setColor(he).run();
          break;
        case "unsetColor":
          oe.unsetColor().run();
          break;
        case "fontFamily":
          he && oe.setFontFamily(he).run();
          break;
        case "unsetFontFamily":
          oe.unsetFontFamily().run();
          break;
        case "fontSize":
          he && oe.setFontSize(he).run();
          break;
        case "unsetFontSize":
          oe.unsetFontSize().run();
          break;
        // Linked named style: mark the run with the consumer's style id. Direct
        // font family/size on the range is cleared so the linked style's
        // typography takes effect (the object-level precedent); bold/italic
        // marks stay — direct character formatting still wins (Word).
        case "textStyle":
          he && oe.setMark("reportTextStyle", { styleId: he }).unsetFontFamily().unsetFontSize().run();
          break;
        case "unsetTextStyle":
          oe.unsetMark("reportTextStyle").run();
          break;
        // Clear every inline mark (bold/italic/underline/strike/color/font/
        // link) and normalize the block — the cell-chrome Reset path.
        case "clearFormatting":
          oe.unsetAllMarks().clearNodes().run();
          break;
        case "link":
          he && oe.extendMarkRange("link").setLink({ href: he }).run();
          break;
        case "unlink":
          oe.extendMarkRange("link").unsetLink().run();
          break;
      }
    },
    focus: (J) => pe == null ? void 0 : pe.commands.focus(J),
    insertToken: (J) => {
      !pe || ne.current || pe.chain().focus().insertContent({ type: "token", attrs: { field: J } }).run();
    },
    replaceToken: (J) => {
      if (!pe || ne.current) return;
      const he = R.current;
      he != null && pe.commands.command(({ tr: Ne }) => {
        const De = Ne.doc.nodeAt(he);
        if (!De || De.type.name !== "token") return !1;
        Ne.setNodeMarkup(he, void 0, { field: J });
        const oe = Ne.doc.resolve(he);
        return oe.nodeAfter && oe.nodeAfter.type.name === "token" && Ne.setSelection(new cn(oe)), !0;
      });
    },
    holdSelectionHighlight: (J) => {
      !pe || pe.isDestroyed || pe.view.dispatch(pe.state.tr.setMeta(co, { held: J }));
    },
    activateTokenPart: (J) => !pe || pe.isDestroyed || ne.current ? !1 : pe.commands.activateTokenPart(J),
    cancelTokenActivation: () => {
      !pe || pe.isDestroyed || ne.current || pe.commands.cancelTokenActivation();
    },
    replaceTokenPart: (J, he) => !pe || pe.isDestroyed || ne.current ? !1 : pe.commands.replaceTokenPart(J, he)
  }), [pe]), /* @__PURE__ */ p("div", { "data-mode": x, "data-accent": C, className: "contents", children: /* @__PURE__ */ p(yd, { editor: pe, className: `richtext-editor ${i || ""}` }) });
});
Dg.displayName = "RichTextEditor";
const $g = ["Helvetica", "Arial", "Times New Roman", "Georgia", "Courier New"], Lg = ["#b91c1c", "#b45309", "#15803d", "#1d4ed8", "#7c3aed", "#6b7280"], el = ({ className: n = "w-3 h-3" }) => /* @__PURE__ */ p("span", { className: `${n} rounded-full border border-[color:var(--ui-input-border)] relative inline-flex items-center justify-center shrink-0`, children: /* @__PURE__ */ p("span", { className: "absolute left-0 right-0 top-1/2 h-px bg-[var(--ui-text-muted)] -rotate-45" }) }), Pg = ({ value: n, disabled: e, onChange: t, mixed: r }) => {
  const [i, o] = re(!1), s = rn();
  s == null || s.mode;
  const a = Do(s);
  return /* @__PURE__ */ p(
    Oi,
    {
      open: i,
      onOpenChange: o,
      theme: a,
      width: "w-44",
      trigger: /* @__PURE__ */ A("button", { type: "button", disabled: e, className: `${ph} w-28 justify-between`, children: [
        r ? /* @__PURE__ */ p("span", { className: "truncate italic text-[color:var(--ui-text-faint)]", children: "Mixed" }) : /* @__PURE__ */ p("span", { className: "truncate", style: { fontFamily: n || "Helvetica" }, children: n || "Helvetica" }),
        /* @__PURE__ */ p(An, { className: "w-3 h-3 text-[color:var(--ui-text-faint)] shrink-0" })
      ] }),
      children: $g.map((l) => /* @__PURE__ */ p(Kr, { onClick: () => {
        t(l), o(!1);
      }, icon: !r && l === n ? /* @__PURE__ */ p(Sr, { className: "w-3.5 h-3.5" }) : void 0, children: /* @__PURE__ */ p("span", { style: { fontFamily: l }, children: l }) }, l))
    }
  );
}, zg = ({ editorRef: n, disabled: e, active: t }) => {
  const [r, i] = re(!1), o = Po(), s = rn(), a = (s == null ? void 0 : s.mode) ?? "dark", l = Do(s), [c, u] = re(""), d = () => {
    var h;
    const f = c.trim();
    f && ((h = n.current) == null || h.exec("link", f), i(!1));
  };
  return /* @__PURE__ */ p(
    Oi,
    {
      open: r,
      onOpenChange: i,
      theme: l,
      width: "w-64",
      trigger: /* @__PURE__ */ p(
        zt,
        {
          theme: a,
          active: t,
          disabled: e,
          onMouseDown: (f) => f.preventDefault(),
          style: { ...o.toggle, padding: 0 },
          className: "justify-center",
          title: "Link",
          "aria-label": "Link",
          children: /* @__PURE__ */ p(Qu, { className: "w-3 h-3" })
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
                if (f.preventDefault(), tn(f)) return;
                d();
              }
            },
            style: o.input,
            className: fh + " w-full ui-touch-editable"
          }
        ),
        /* @__PURE__ */ A("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ p(zt, { theme: a, onClick: d, style: o.control, disabled: !c.trim(), children: "Apply" }),
          /* @__PURE__ */ p(
            zt,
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
}, db = ({ editorRef: n, disabled: e, active: t, lockedFormatting: r, trailing: i, font: o, fontSizeSlot: s, showClearFormatting: a, dividers: l = !0 }) => {
  const [c, u] = re(!1), d = (C, S) => {
    var N;
    return (N = n.current) == null ? void 0 : N.exec(C, S);
  }, f = Po(), h = rn(), m = (h == null ? void 0 : h.mode) ?? "dark", g = Do(h), v = (C) => !!(r != null && r[C]), y = "flex items-center gap-1 shrink-0", x = l ? /* @__PURE__ */ p("div", { className: oc }) : null;
  return /* @__PURE__ */ A("div", { className: `flex flex-wrap items-center ${l ? "gap-x-1" : "gap-x-2"} gap-y-1.5`, children: [
    /* @__PURE__ */ A("div", { className: y, children: [
      /* @__PURE__ */ p(fr, { content: (r == null ? void 0 : r.bold) || "Bold", children: /* @__PURE__ */ p(zt, { theme: m, "aria-label": "Bold", active: ((t == null ? void 0 : t.bold) ?? !1) || v("bold"), disabled: e || v("bold"), onMouseDown: (C) => C.preventDefault(), onClick: () => d("bold"), style: { ...f.toggle, padding: 0 }, className: "justify-center font-bold", children: "B" }) }),
      /* @__PURE__ */ p(fr, { content: (r == null ? void 0 : r.italic) || "Italic", children: /* @__PURE__ */ p(zt, { theme: m, "aria-label": "Italic", active: ((t == null ? void 0 : t.italic) ?? !1) || v("italic"), disabled: e || v("italic"), onMouseDown: (C) => C.preventDefault(), onClick: () => d("italic"), style: { ...f.toggle, padding: 0 }, className: "justify-center italic", children: "I" }) }),
      /* @__PURE__ */ p(fr, { content: "Underline", children: /* @__PURE__ */ p(zt, { theme: m, "aria-label": "Underline", active: (t == null ? void 0 : t.underline) ?? !1, disabled: e, onMouseDown: (C) => C.preventDefault(), onClick: () => d("underline"), style: { ...f.toggle, padding: 0 }, className: "justify-center", children: /* @__PURE__ */ p(Gu, { className: "w-3 h-3" }) }) }),
      /* @__PURE__ */ p(fr, { content: "Strikethrough", children: /* @__PURE__ */ p(zt, { theme: m, "aria-label": "Strikethrough", active: (t == null ? void 0 : t.strike) ?? !1, disabled: e, onMouseDown: (C) => C.preventDefault(), onClick: () => d("strikeThrough"), style: { ...f.toggle, padding: 0 }, className: "justify-center", children: /* @__PURE__ */ p(Ju, { className: "w-3 h-3" }) }) })
    ] }),
    x,
    /* @__PURE__ */ p("div", { className: y, children: /* @__PURE__ */ p(zg, { editorRef: n, disabled: e, active: (t == null ? void 0 : t.link) ?? !1 }) }),
    x,
    /* @__PURE__ */ p("div", { className: y, children: /* @__PURE__ */ p(
      Oi,
      {
        open: c,
        onOpenChange: u,
        theme: g,
        width: "w-36",
        trigger: /* @__PURE__ */ A(zt, { theme: m, disabled: e, style: f.control, className: "justify-between min-w-0", title: "Text color", children: [
          t != null && t.color ? /* @__PURE__ */ p("span", { className: "w-3 h-3 rounded-full border border-[color:var(--ui-input-border)] shrink-0", style: { background: t.color } }) : /* @__PURE__ */ p(el, {}),
          /* @__PURE__ */ p(An, { className: "w-3 h-3 text-[color:var(--ui-text-faint)]" })
        ] }),
        children: /* @__PURE__ */ A("div", { className: "grid grid-cols-4 gap-1 p-2", children: [
          /* @__PURE__ */ p(
            "button",
            {
              onClick: () => {
                d("unsetColor"), u(!1);
              },
              className: `w-7 h-7 rounded border border-[color:var(--ui-input-border)] hover:border-[var(--ui-input-focus-border)] transition-colors flex items-center justify-center ${t != null && t.color ? "" : "ring-2 ring-[var(--ui-check-ring)]"}`,
              title: "Default (black ink)",
              children: /* @__PURE__ */ p(el, { className: "w-3.5 h-3.5" })
            }
          ),
          Lg.map((C) => /* @__PURE__ */ p(
            "button",
            {
              onClick: () => {
                d("foreColor", C), u(!1);
              },
              className: `w-7 h-7 rounded border border-[color:var(--ui-input-border)] hover:border-[var(--ui-input-focus-border)] transition-colors ${C === (t == null ? void 0 : t.color) ? "ring-2 ring-[var(--ui-check-ring)]" : ""}`,
              style: { background: C },
              title: C
            },
            C
          ))
        ] })
      }
    ) }),
    (o || s || a) && /* @__PURE__ */ A(Et, { children: [
      x,
      /* @__PURE__ */ A("div", { className: "flex min-w-0 flex-wrap items-center gap-1", children: [
        o && /* @__PURE__ */ p(Pg, { value: o.value || "Helvetica", mixed: o.mixed, disabled: e, onChange: o.onChange }),
        /* @__PURE__ */ A("div", { className: "flex shrink-0 items-center gap-1", children: [
          s,
          a && /* @__PURE__ */ p(fr, { content: "Clear formatting", children: /* @__PURE__ */ p(
            zt,
            {
              theme: m,
              "aria-label": "Clear formatting",
              disabled: e,
              onMouseDown: (C) => C.preventDefault(),
              onClick: () => d("clearFormatting"),
              style: { ...f.toggle, padding: 0 },
              className: "justify-center",
              children: /* @__PURE__ */ p(Xu, { className: "w-3 h-3" })
            }
          ) })
        ] })
      ] })
    ] }),
    i && /* @__PURE__ */ A(Et, { children: [
      x,
      /* @__PURE__ */ p("div", { className: y, children: i })
    ] })
  ] });
};
function ta(n, e, t) {
  return Math.max(e, Math.min(t, n));
}
function Og(n, e, t, r, i) {
  return ta(n + e * i, t, r);
}
const Fg = 2;
function Bg(n, e, t, r, i) {
  return ta(n + Math.trunc(e / Fg) * i, t, r);
}
const Kg = 3;
function fb({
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
  const [h, m] = re(null), [g, v] = re(!1), y = k(!1), x = k(null), C = k(null), S = k(null), N = bt(), M = tc(), F = c === void 0;
  le(() => () => {
    var j;
    return (j = x.current) == null ? void 0 : j.call(x);
  }, []), mt(() => {
    const j = S.current, ee = C.current;
    !F && j && ee && (ee.style.color = getComputedStyle(j).color);
  }, [F, c]), le(() => {
    y.current || m(null);
  }, [n]);
  const E = n ?? r, w = h !== null ? h : n != null ? String(n) : d ? "" : String(r), D = (j) => ta(j, e, t), $ = (j) => {
    const ee = Og(E, j, e, t, o);
    ee !== E && (y.current && m(String(ee)), i(ee));
  }, R = (j) => {
    if (a || s || j.pointerType !== "mouse" || j.button !== 0) return;
    const ee = j.currentTarget, fe = j.clientY, Ie = E;
    let L = Ie, Pe = !1;
    const pe = (he) => {
      const Ne = fe - he.clientY;
      if (!Pe) {
        if (Math.abs(Ne) < Kg) return;
        Pe = !0, ee.blur(), ee.style.userSelect = "none";
      }
      const De = Bg(Ie, Ne, e, t, o);
      De !== L && (L = De, i(De));
    }, J = () => {
      x.current = null, window.removeEventListener("pointermove", pe), window.removeEventListener("pointerup", J), window.removeEventListener("pointercancel", J), ee.style.userSelect = "", Pe && ee.blur();
    };
    x.current = J, window.addEventListener("pointermove", pe), window.addEventListener("pointerup", J), window.addEventListener("pointercancel", J);
  }, W = (j) => ({
    type: "button",
    tabIndex: -1,
    "aria-label": j === 1 ? "Increase" : "Decrease",
    disabled: !!a || !!s || (j === 1 ? E >= t : E <= e),
    /* Keep the input's focus (desktop) WITHOUT killing the tap: WebKit
       suppresses the click when a pointerdown's default is cancelled, so an
       iPhone/iPad stepper tap went dead. `mousedown` preserves the focus but
       does not cancel the click. */
    onMouseDown: (ee) => ee.preventDefault(),
    onClick: () => $(j)
  }), K = F ? G(22, 30, N) : G(16, 22, N), ne = F ? G(14, 18, N) : G(11, 15, N), ce = Math.max(0, Math.ceil((24 - (K - 2)) / 2)), ue = Math.round(G(11, 5, N));
  return /* @__PURE__ */ A(
    "span",
    {
      ref: C,
      className: `ui-number ${F ? "ui-number-box" : ""}`,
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
              ...F ? { ...M, minHeight: G(28, 36, N) } : {},
              paddingRight: K + 2,
              cursor: a || s ? void 0 : g ? "text" : "ns-resize"
            },
            onFocus: () => {
              y.current = !0, v(!0);
            },
            onChange: (j) => {
              const ee = j.target.value;
              m(ee);
              const fe = parseInt(ee, 10);
              ee !== "" && !Number.isNaN(fe) && i(D(fe));
            },
            onBlur: () => {
              if (y.current = !1, v(!1), h === null) return;
              const j = parseInt(h, 10);
              Number.isNaN(j) || i(D(j)), m(null);
            },
            onKeyDown: (j) => {
              if (j.key === "Enter") {
                if (tn(j)) return;
                j.target.blur();
              }
              j.key === "Escape" && (m(null), j.target.blur()), !s && !a && (j.key === "ArrowUp" || j.key === "ArrowDown") && (j.preventDefault(), $(j.key === "ArrowUp" ? 1 : -1));
            },
            onPointerDown: R
          }
        ),
        /* @__PURE__ */ A(
          "span",
          {
            className: "ui-number-steppers",
            style: {
              width: K,
              "--ui-number-step-hit-x": `${ce}px`,
              "--ui-number-step-overhang": `${ue}px`
            },
            children: [
              /* @__PURE__ */ p("button", { ...W(1), className: "ui-number-step", children: /* @__PURE__ */ p(Zu, { style: { width: ne, height: ne } }) }),
              /* @__PURE__ */ p("button", { ...W(-1), className: "ui-number-step", children: /* @__PURE__ */ p(An, { style: { width: ne, height: ne } }) })
            ]
          }
        )
      ]
    }
  );
}
function hb({ title: n, icon: e, count: t, tone: r = "default", collapsed: i, onToggle: o, trailing: s, bodyClass: a, className: l = "", dataProps: c, children: u }) {
  const d = bt(), f = er({ px: 12, py: 8, fs: 12 }, { px: 14, py: 12, fs: 14 }), h = G(14, 16, d), m = { width: h, height: h }, g = G(10, 12, d);
  return /* @__PURE__ */ A("div", { ...c, className: `ui-card ${r === "danger" ? "ui-card-danger" : ""} ${l}`, children: [
    /* @__PURE__ */ A("div", { className: "flex flex-wrap items-center gap-x-2 gap-y-1 bg-[var(--ui-card-header-bg)] text-[color:var(--ui-card-header-text)] hover:bg-[var(--ui-card-header-hover)] transition-colors", style: f, children: [
      /* @__PURE__ */ A(
        "button",
        {
          type: "button",
          onClick: o,
          className: "flex items-center gap-2 flex-1 min-w-0 text-left cursor-pointer",
          children: [
            i ? /* @__PURE__ */ p(uo, { className: "text-[color:var(--ui-card-header-muted)] shrink-0", style: m }) : /* @__PURE__ */ p(An, { className: "text-[color:var(--ui-card-header-muted)] shrink-0", style: m }),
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
function Hg({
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
      children: /* @__PURE__ */ p(ed, { className: "w-3.5 h-3.5", "aria-hidden": !0 })
    }
  );
}
const gu = 4;
function _g(n, e, t = gu) {
  return Math.hypot(n, e) >= t;
}
function tl(n, e, t) {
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
function jg(n, e, t, r, i) {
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
function Wg({
  rows: n,
  rowElement: e,
  onReorder: t
}) {
  const r = k(n);
  r.current = n;
  const i = k(e);
  i.current = e;
  const o = k(t);
  o.current = t;
  const s = k(null), [a, l] = re(null), c = Q((f) => {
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
  const u = Q((f) => ({
    onPointerDown: (h) => {
      if (s.current || !h.isPrimary || h.pointerType === "mouse" && h.button !== 0) return;
      const m = r.current.find((C) => C.key === f);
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
      x.onMove = (C) => {
        if (s.current !== x || C.pointerId !== x.pointerId) return;
        const S = C.clientX - x.startX, N = C.clientY - x.startY;
        if (!x.activated) {
          if (!_g(S, N, gu)) return;
          const D = x.rows.map((R) => {
            var ne;
            if (!(R.draggable !== !1)) return { key: R.key, zone: R.zone, draggable: !1, top: 0, height: 0 };
            const K = (ne = i.current(R.key)) == null ? void 0 : ne.getBoundingClientRect();
            return {
              key: R.key,
              zone: R.zone,
              draggable: !0,
              top: (K == null ? void 0 : K.top) ?? 0,
              height: (K == null ? void 0 : K.height) ?? 0
            };
          }), $ = D.find((R) => R.key === x.key);
          if (!$ || $.height <= 0) {
            c(x);
            return;
          }
          x.activated = !0, x.geometry = D, x.doc = v, x.prevUserSelect = v.body.style.userSelect, v.body.style.userSelect = "none";
        }
        C.preventDefault();
        const M = x.geometry, F = M.find((D) => D.key === x.key), E = F.top + F.height / 2 + (C.clientY - x.startY), w = tl(M, x.key, E) ?? x.key;
        l({ key: x.key, overKey: w, deltaY: C.clientY - x.startY, geometry: M });
      }, x.onUp = (C) => {
        if (s.current !== x || C.pointerId !== x.pointerId) return;
        if (!x.activated) {
          c(x);
          return;
        }
        C.preventDefault();
        const S = x.geometry, N = S.find((E) => E.key === x.key), M = N ? tl(S, x.key, N.top + N.height / 2 + (C.clientY - x.startY)) ?? x.key : x.key, F = x.key;
        c(x), M !== F && o.current(F, M);
      }, x.onCancel = (C) => {
        s.current !== x || C.pointerId !== x.pointerId || c(x);
      }, x.onKey = (C) => {
        C.key !== "Escape" || s.current !== x || (C.preventDefault(), C.stopPropagation(), C.stopImmediatePropagation(), c(x));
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
    const g = jg(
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
const qg = "a[href], area[href], button, input, select, textarea, [tabindex]";
function nl(n) {
  const e = n.ownerDocument.defaultView;
  if (!e || !(n instanceof e.HTMLElement) || n.matches(":disabled") || n.getAttribute("aria-disabled") === "true" || n.closest("[inert]") || n.hidden) return !1;
  const t = n.getAttribute("tabindex");
  if (t !== null && Number(t) < 0) return !1;
  const r = e.getComputedStyle(n);
  return r.display === "none" || r.visibility === "hidden" ? !1 : n.getClientRects().length > 0;
}
function yu(n) {
  if (!n) return !0;
  const e = n.ownerDocument, t = e.activeElement;
  return !t || t === e.body || t === e.documentElement ? !0 : n.contains(t);
}
function vu(n, e) {
  if (e && nl(e)) {
    e.focus();
    return;
  }
  const t = n == null ? void 0 : n.firstElementChild;
  if (t) {
    for (const r of t.querySelectorAll(qg))
      if (nl(r)) {
        r.focus();
        return;
      }
  }
}
function na({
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
  const d = k(null), f = k(null), [h, m] = re(null), g = (M) => {
    d.current = M, typeof o == "function" ? o(M) : o && (o.current = M);
  };
  mt(() => {
    if (n) return;
    const M = d.current;
    if (!M || (f.current = M.getBoundingClientRect().width, typeof ResizeObserver > "u")) return;
    const F = new ResizeObserver(() => {
      f.current = M.getBoundingClientRect().width;
    });
    return F.observe(M), () => F.disconnect();
  }, [n]), mt(() => {
    if (!n || e !== "auto") {
      m(null);
      return;
    }
    m(f.current);
    const M = requestAnimationFrame(() => m(null));
    return () => cancelAnimationFrame(M);
  }, [n, e]);
  const [v, y] = re(!1), [x, C] = re(null), S = k(!1);
  mt(() => {
    if (n) {
      S.current = !0, y(!1), C(null);
      return;
    }
    if (!S.current || e !== "auto") return;
    S.current = !1, y(!0);
    let M = 0, F = 0;
    return (() => {
      var $;
      const w = ($ = d.current) == null ? void 0 : $.firstElementChild, D = (w == null ? void 0 : w.getBoundingClientRect().width) ?? 0;
      D > 0 ? (M = requestAnimationFrame(() => C(D)), F = window.setTimeout(() => {
        y(!1), C(null);
      }, Qt + 30)) : y(!1);
    })(), () => {
      cancelAnimationFrame(M), window.clearTimeout(F);
    };
  }, [n, e]);
  const N = n ? h ?? t : v ? x ?? t : e === "auto" ? "auto" : e;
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
function Vg({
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
  onSubmit: C,
  onCancel: S,
  cancelOnEscape: N = !1,
  cancelOnOutside: M = !1,
  className: F = "",
  "aria-label": E
}) {
  const [w, D] = re(h), $ = k(w);
  $.current = w;
  const R = k(null), W = k(null), K = k(null), ne = $i(), ce = bt(), ue = G(9, 13, ce), j = Q((I) => {
    $.current !== I && ($.current = I, D(I), m == null || m(I));
  }, [m]), ee = Q((I = !1) => {
    var ae;
    j(!1), (ae = W.current) == null || ae.blur(), I && requestAnimationFrame(() => {
      var V;
      return (V = K.current) == null ? void 0 : V.focus();
    });
  }, [j]), fe = Q(() => {
    const I = W.current;
    if (!I) return;
    I.focus({ preventScroll: !0 });
    const ae = I.value.length;
    I.setSelectionRange(ae, ae);
  }, []), Ie = Q(() => {
    $.current || fd(() => j(!0)), fe();
  }, [j, fe]);
  le(() => {
    h && !$.current && j(!0);
  }, [h, j]), mt(() => {
    h && w && fe();
  }, [h, w, fe]), le(() => {
    var V;
    if (!w) return;
    const I = ((V = R.current) == null ? void 0 : V.ownerDocument) ?? document, ae = (we) => {
      var Me;
      const me = we.target;
      me && ((Me = R.current) != null && Me.contains(me) || (M && (S == null || S()), ee()));
    };
    return I.addEventListener("pointerdown", ae, !0), () => I.removeEventListener("pointerdown", ae, !0);
  }, [w, ee, M, S]);
  const L = Q((I) => {
    var V;
    if (!w) return;
    const ae = I.relatedTarget;
    ae && ((V = R.current) != null && V.contains(ae)) || (M && (S == null || S()), ee());
  }, [w, ee, M, S]), Pe = Q((I) => {
    if (I.key === "Enter") {
      if (I.preventDefault(), tn(I)) return;
      C == null || C(n), ee(!0);
      return;
    }
    I.key === "Escape" && (I.preventDefault(), I.stopPropagation(), N ? S == null || S() : e(""), ee(!0));
  }, [e, ee, N, S, C, n]), pe = r === void 0 ? /* @__PURE__ */ p(xi, { className: "w-3.5 h-3.5" }) : r, J = y === void 0 ? pe : y, De = 8 + (((v == null ? void 0 : v.length) || 0) + (x && n ? 1 : 0)) * (ne.box + 2), oe = (I) => /* @__PURE__ */ p(
    "span",
    {
      style: { width: ne.icon, height: ne.icon },
      className: "flex items-center justify-center [&>svg]:w-full [&>svg]:h-full",
      children: I
    }
  );
  return /* @__PURE__ */ p(
    na,
    {
      expanded: w,
      collapsedWidth: o,
      expandedWidth: s,
      rootRef: R,
      shrink: !0,
      stretch: g,
      "data-morph-search": !0,
      "data-theme": d,
      "data-expanded": w ? "true" : "false",
      className: F,
      onBlur: L,
      trigger: /* @__PURE__ */ p(
        zt,
        {
          ref: K,
          type: "button",
          variant: a,
          size: "minimal",
          theme: d,
          icon: pe,
          collapse: l,
          iconWithLabel: c,
          revealOnHover: u,
          active: f,
          keepLabelOnActive: !0,
          onClick: Ie,
          className: `${l ? "w-auto" : "w-full"} ${g ? "justify-center" : "justify-start"} ${w ? "pointer-events-none" : ""}`,
          tabIndex: w ? -1 : 0,
          "aria-expanded": w,
          "aria-label": E || t,
          "data-morph-search-trigger": !0,
          children: /* @__PURE__ */ p("span", { className: `min-w-0 ${l ? "" : "truncate"}`, children: t })
        }
      ),
      field: /* @__PURE__ */ A(Et, { children: [
        J && /* @__PURE__ */ p(
          "span",
          {
            className: "ui-icon absolute top-1/2 -translate-y-1/2 pointer-events-none",
            style: { left: ue, width: ne.icon, height: ne.icon },
            children: oe(J)
          }
        ),
        /* @__PURE__ */ p(
          "input",
          {
            ref: W,
            value: n,
            onChange: (I) => e(I.target.value),
            onKeyDown: Pe,
            placeholder: i,
            "aria-label": E || i,
            tabIndex: w ? 0 : -1,
            "data-morph-search-input": !0,
            style: { paddingLeft: J ? ue + ne.icon + 6 : 10, paddingRight: De },
            className: `${rr("sm")} w-full`
          }
        ),
        /* @__PURE__ */ A("span", { className: "absolute right-1 top-1/2 -translate-y-1/2 flex items-center gap-0.5", children: [
          v == null ? void 0 : v.map((I) => /* @__PURE__ */ p(
            "button",
            {
              type: "button",
              "aria-label": I.label,
              title: I.label,
              tabIndex: w ? 0 : -1,
              onMouseDown: (ae) => ae.preventDefault(),
              onClick: () => {
                I.onClick(n, { close: () => ee(!0) }), I.keepOpen || ee(!0);
              },
              style: { width: ne.box, height: ne.box },
              className: "flex items-center justify-center rounded text-zinc-400 hover:text-zinc-700",
              "data-morph-search-action": I.key,
              children: oe(I.icon)
            },
            I.key
          )),
          x && n && /* @__PURE__ */ p(
            "button",
            {
              type: "button",
              "aria-label": "Clear",
              tabIndex: w ? 0 : -1,
              onClick: () => {
                var I;
                e(""), (I = W.current) == null || I.focus({ preventScroll: !0 });
              },
              style: { width: ne.box, height: ne.box },
              className: "flex items-center justify-center rounded text-zinc-400 hover:text-zinc-700",
              "data-morph-search-clear": !0,
              children: /* @__PURE__ */ p(Cr, { size: ne.icon })
            }
          )
        ] })
      ] })
    }
  );
}
function pb({
  triggerLabel: n,
  triggerIcon: e = /* @__PURE__ */ p(Mo, { className: "w-3.5 h-3.5" }),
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
      icon: /* @__PURE__ */ p(Sr, { className: "w-3.5 h-3.5" }),
      onClick: m
    }] : [],
    ...o ? [{
      key: "cancel",
      label: "Cancel",
      icon: /* @__PURE__ */ p(Cr, { className: "w-3.5 h-3.5" }),
      onClick: g
    }] : []
  ];
  return /* @__PURE__ */ p(
    Vg,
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
function Yg(n) {
  return !(n.disabled || n.tone === "create" || n.checkable === !1);
}
function Ug(n, e) {
  if (e)
    try {
      const t = e(n);
      return !t || typeof t.label != "string" || !t.label.trim() || typeof t.open != "function" ? void 0 : t;
    } catch {
      return;
    }
}
function Gg(n, e, t = !1) {
  const r = e.trim();
  return r ? n ? n.endsWith(", ") ? `${n}${r}` : n.endsWith(",") ? `${n} ${r}` : `${n}${t ? ", " : ""}${r}` : r : n;
}
function Jg(n) {
  return n.split(",").map((e) => e.trim().toLowerCase()).filter(Boolean);
}
function Xg(n, e, t) {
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
function bu(n, e, t) {
  const r = Jg(t), i = r.length > 0, o = new Map(e.map((c) => [c.key, c])), s = [];
  for (const c of n) {
    const { matched: u, detail: d } = Xg(c, c.group ? o.get(c.group) : void 0, r);
    u && s.push({ item: c, detail: d });
  }
  const a = new Set(s.map((c) => c.item.group).filter(Boolean)), l = i ? e.filter((c) => a.has(c.key) || c.label.toLowerCase().includes(t.trim().toLowerCase())) : e;
  return { hits: s, visibleGroups: l, hasQuery: i };
}
function Qg(n) {
  var u;
  const { hits: e, visibleGroups: t, hasQuery: r } = bu(n.items, n.groups, n.query), i = [];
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
const Zg = St.forwardRef(function({ itemId: e, label: t, box: r, iconSize: i, tabIndex: o, style: s, buttonRef: a, onActivate: l, onEscape: c, onTab: u }, d) {
  const f = Io(() => {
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
      children: /* @__PURE__ */ p(td, { size: i, "aria-hidden": "true" })
    }
  );
});
function xu({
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
  browseAll: C = !1,
  selectedId: S,
  autoFocus: N = !0,
  collapsedWidth: M = 128,
  expandedWidth: F = 288,
  panelWidth: E,
  panelMinWidth: w,
  keepAllRows: D = !1,
  maxMenuHeight: $ = 420,
  theme: R = "light",
  morph: W = !0,
  emptyTitle: K,
  emptyHint: ne,
  renderEmpty: ce,
  emptyActions: ue,
  leadingActions: j,
  hideLeadingOnEmpty: ee = !1,
  footerActions: fe,
  fieldActions: Ie,
  multiple: L,
  open: Pe,
  onOpenChange: pe,
  hideTrigger: J = !1,
  anchorRef: he,
  portalTarget: Ne,
  renderTrigger: De,
  renderItem: oe,
  editRecord: I,
  onEditPendingChange: ae,
  onEditExitTab: V,
  highlightOnOpen: we = !0,
  ref: me
}) {
  const Me = c !== void 0, Ae = Xr(), [ht, et] = re(""), be = Me ? c : ht, $e = Q((b) => {
    Me || et(b), u == null || u(b);
  }, [Me, u]), P = Pe !== void 0, [X, ye] = re(!1), se = P ? Pe : X, te = Q((b) => {
    P || ye(b), pe == null || pe(b);
  }, [P, pe]), [Te, Le] = re(t === "inline"), Ze = Ye(() => e.map((b) => b.key).join("\0"), [e]), Ve = Ye(() => new Set(Ze ? Ze.split("\0") : []), [Ze]), [_, ve] = re(() => y ? Ve : /* @__PURE__ */ new Set()), [Ue, Ke] = re(!1), [ze, Zt] = re(0), Ht = k(0), H = k(!1), Ee = k(null), je = k(null), Oe = Q((b, T = "keyboard") => {
    const q = T === "pointer";
    Ht.current === b && H.current === q || (Ht.current = b, H.current = q, Zt(b));
  }, []), Ct = Q((b, T) => {
    $o(T.nativeEvent) && Oe(b, "pointer");
  }, [Oe]), Fe = k(null), tt = k(null), sn = k(null), Nt = k(null), Vt = k(null), Yt = k(0), B = To();
  Li(B);
  const Z = si(), Se = Pi(), it = Bs(), Ge = Af(), nt = Yl(), pt = $i(), gt = bt(), st = rt ? Math.max(32, G(32, 44, gt)) : 20, $t = rt ? Math.max(16, G(16, 20, gt)) : 14, en = 8 + (((Ie == null ? void 0 : Ie.length) || 0) + (be ? 1 : 0)) * (pt.box + 2), [yn, Mr] = re({ top: 0, left: 0, maxH: 288, ready: !1 }), [or, Er] = re(0);
  Rl({
    anchorRef: he ?? Fe,
    panelRef: Nt,
    open: se,
    maxHeight: $,
    anchorRectRef: Vt,
    onPosition: (b) => Mr({ top: b.top, left: b.left, maxH: b.maxH, ready: b.ready })
  }), le(() => {
    const b = (he == null ? void 0 : he.current) ?? Fe.current;
    !se || !b || Er(b.getBoundingClientRect().width);
  }, [se, Te, he]);
  const [zn, sr] = re(!1);
  le(() => {
    se && sr(!0);
  }, [se]);
  const z = Ro({
    visible: se,
    morph: W,
    anchor: () => {
      var b;
      return ((b = (he == null ? void 0 : he.current) ?? Fe.current) == null ? void 0 : b.getBoundingClientRect()) ?? null;
    },
    ref: Nt,
    cloneOnUnmount: !0,
    onClosed: () => sr(!1)
  });
  le(() => {
    var T;
    if (!zn) return;
    const b = (T = Nt.current) == null ? void 0 : T.querySelector("[data-search-scroller]");
    if (b)
      return Ds(b);
  }, [zn]);
  const xe = (ue || []).map(
    (b) => typeof b.label == "function" ? b.label(be) : b.label
  ), ie = Ye(
    () => Qg({
      items: n,
      groups: e,
      /* show-all mode: the query only moves the highlight, every option stays
         in the list (the old I/E + D/N autocomplete contract). */
      query: D ? "" : be,
      browseGroups: g || y || v,
      browseAll: C,
      expandedGroups: _,
      emptyActionLabels: xe
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [n, e, be, D, g, y, v, C, _, xe.join("\0")]
  ), He = Ye(
    () => (j || []).map((b, T) => ({
      kind: "action",
      label: typeof b.label == "function" ? b.label(be) : b.label,
      actionIndex: T,
      source: "leading"
    })),
    [j, be]
  ), _e = Ye(
    () => (fe || []).map((b, T) => ({
      kind: "action",
      label: typeof b.label == "function" ? b.label(be) : b.label,
      actionIndex: T,
      source: "footer"
    })),
    [fe, be]
  ), Je = ie.some((b) => b.kind === "empty"), xt = He.length > 0 && !(ee && Je), We = xt ? He.length : 0, qe = Ye(
    () => [...xt ? He : [], ...ie, ..._e],
    [xt, He, ie, _e]
  ), jt = !!f || v && !be.trim(), wt = Ye(
    () => qe.map((b, T) => ({ row: b, index: T })).filter((b) => !(b.row.kind === "empty" || b.row.kind === "item" && b.row.hidden || b.row.kind === "group" && !jt)),
    [qe, jt]
  ), qn = (v || y) && !be.trim(), Wt = se && ze >= 0 && wt.some((b) => b.index === ze) ? `${Ae}-opt-${ze}` : void 0, ct = !!L, Vn = Ye(
    () => n.filter((b) => b.checkable !== !1).map((b) => b.id),
    [n]
  ), vn = Ye(() => be.trim() ? bu(n, e, be).hits.filter((b) => b.item.checkable !== !1).map((b) => b.item.id) : Vn, [n, e, be, Vn]), ar = Ye(() => new Set(vn), [vn]), Ut = Ye(() => {
    const b = new Set((L == null ? void 0 : L.disabledIds) ?? []);
    for (const T of n) T.disabled && b.add(T.id);
    return Array.from(b);
  }, [n, L == null ? void 0 : L.disabledIds]), at = Bl({
    mode: (L == null ? void 0 : L.mode) ?? "draft",
    selectedIds: (L == null ? void 0 : L.selectedIds) ?? Hl,
    itemIds: Vn,
    visibleIds: vn,
    max: L == null ? void 0 : L.max,
    disabledIds: Ut,
    indicator: L == null ? void 0 : L.indicator,
    onCommit: L == null ? void 0 : L.onCommit,
    onDraftChange: L == null ? void 0 : L.onDraftChange,
    onToggle: L == null ? void 0 : L.onToggle
  }), In = k(at.reset);
  In.current = at.reset;
  const Ko = typeof (L == null ? void 0 : L.commitLabel) == "function" ? L.commitLabel(at.count) : (L == null ? void 0 : L.commitLabel) ?? `Select ${at.count}`, [Gt, ci] = re(null), an = k(null), ui = k(!0), bn = k(ae);
  bn.current = ae, le(() => (ui.current = !0, () => {
    var b;
    ui.current = !1, an.current && (an.current = null, (b = bn.current) == null || b.call(bn, !1));
  }), []);
  const di = k(/* @__PURE__ */ new Map()), Tr = k(null), [ln, Ar] = re({}), [On, fi] = re(null), Rr = Ye(
    () => new Set((L == null ? void 0 : L.disabledIds) ?? []),
    [L == null ? void 0 : L.disabledIds]
  ), Fn = Q((b) => !!b.disabled || ct && Rr.has(b.id), [ct, Rr]), En = Q((b) => {
    if (!b || b.kind !== "item" || b.hidden) return null;
    const T = b.hit.item;
    if (!Yg(T) || Fn(T)) return null;
    const q = Ug(T, I);
    return q ? { item: T, action: q } : null;
  }, [I, Fn]), Yn = Ye(() => {
    if (!I || Gt) return [];
    const b = [];
    return ie.forEach((T, q) => {
      const Y = En(T);
      Y && b.push({ item: Y.item, rowIndex: We + q, action: Y.action });
    }), b;
  }, [I, Gt, ie, We, En]), Ir = Ye(
    () => rt ? Yn : Yn.filter((b) => b.rowIndex === ze),
    [Yn, ze]
  ), Un = Q(() => {
    const b = Nt.current;
    if (!b) return;
    const T = b.getBoundingClientRect(), q = b.querySelector("[data-search-scroller]"), Y = (q == null ? void 0 : q.getBoundingClientRect()) ?? T;
    let ge = Y.top;
    for (const ft of b.querySelectorAll("[data-sticky-header]"))
      for (const kt of Array.from(ft.children)) {
        const Pt = kt.getBoundingClientRect();
        Pt.height > 0 && Pt.top <= Y.top + 1 && Pt.bottom > ge && Pt.bottom < Y.bottom && (ge = Math.min(Pt.bottom, Y.bottom));
      }
    const Re = {
      top: Math.round(Math.max(0, ge - T.top)),
      right: Math.round(Math.max(0, T.right - Y.right)),
      bottom: Math.round(Math.max(0, T.bottom - Y.bottom)),
      left: Math.round(Math.max(0, Y.left - T.left))
    };
    fi((ft) => JSON.stringify(ft) === JSON.stringify(Re) ? ft : Re);
    const dt = new Set(Ir.map((ft) => ft.item.id)), ot = {};
    for (const ft of Yn) {
      if (!dt.has(ft.item.id)) continue;
      const kt = b.querySelector(`[data-search-row="${ft.rowIndex}"]`);
      if (!kt) continue;
      const Pt = kt.querySelector("[data-search-edit-slot]"), Ft = kt.getBoundingClientRect(), Kn = Pt ? Pt.getBoundingClientRect() : null, wn = Kn ?? {
        top: Ft.top + (Ft.height - st) / 2,
        bottom: Ft.top + (Ft.height + st) / 2,
        left: Ft.right - st - 4,
        width: st,
        height: st
      };
      wn.bottom <= ge || wn.top >= Y.bottom || (ot[ft.item.id] = {
        top: Math.round(wn.top - T.top),
        left: Math.round(wn.left - T.left),
        width: Math.round(Kn ? wn.width : st),
        height: Math.round(Kn ? wn.height : st)
      });
    }
    Ar((ft) => JSON.stringify(ft) === JSON.stringify(ot) ? ft : ot);
  }, [Yn, Ir, st]);
  mt(() => {
    !se || Gt || !I || Un();
  }, [se, Gt, I, Un, ie, _, ze, be, yn.ready, yn.left, yn.top, n, at.count]), le(() => {
    var ge, Re;
    if (!se || Gt || !I) return;
    const b = (ge = Nt.current) == null ? void 0 : ge.querySelector("[data-search-scroller]");
    if (!b) return;
    let T = 0;
    const q = () => {
      T || (T = requestAnimationFrame(() => {
        T = 0, Un();
      }));
    };
    b.addEventListener("scroll", q, { passive: !0 }), window.addEventListener("resize", q);
    let Y = null;
    if (typeof ResizeObserver < "u") {
      Y = new ResizeObserver(q), Y.observe(b);
      for (const dt of ((Re = Nt.current) == null ? void 0 : Re.querySelectorAll("[data-search-group-items]")) ?? [])
        Y.observe(dt);
    }
    return () => {
      b.removeEventListener("scroll", q), window.removeEventListener("resize", q), Y == null || Y.disconnect(), T && cancelAnimationFrame(T);
    };
  }, [se, Gt, I, Un, _]);
  const Bn = Q(() => {
    const b = (he == null ? void 0 : he.current) ?? Fe.current;
    if (!b) return null;
    const T = [];
    tt.current && T.push(tt.current), T.push(...Array.from(b.querySelectorAll("[data-search-input], input, textarea, [data-search-trigger]")));
    for (const q of T) {
      if (!q.isConnected || q.getAttribute("tabindex") === "-1" || q.closest('[inert], [hidden], [aria-hidden="true"]')) continue;
      const Y = q.ownerDocument.defaultView;
      if (Y) {
        const ge = Y.getComputedStyle(q);
        if (ge.display === "none" || ge.visibility === "hidden") continue;
      }
      return q;
    }
    return null;
  }, [he]), O = Q(() => {
    var b;
    (b = Bn()) == null || b.focus({ preventScroll: !0 });
  }, [Bn]), U = Q((b) => {
    var dt;
    if (an.current) return;
    const T = ie.find((ot) => ot.kind === "item" && !ot.hidden && ot.hit.item.id === b), q = En(T);
    if (!q) return;
    const { item: Y, action: ge } = q;
    an.current = b, ci(b), (dt = bn.current) == null || dt.call(bn, !0);
    let Re;
    try {
      Re = Promise.resolve(ge.open());
    } catch {
      Re = Promise.resolve("unavailable");
    }
    Re.catch(() => "unavailable").then(() => {
      var Ft, Kn, wn;
      if (!ui.current) return;
      an.current = null, ci(null), (Ft = bn.current) == null || Ft.call(bn, !1);
      const ot = ((Kn = (he == null ? void 0 : he.current) ?? Fe.current) == null ? void 0 : Kn.ownerDocument) ?? document, ft = ot.activeElement, kt = ft instanceof Element ? ft : null;
      (!kt || kt === ot.body || kt === ot.documentElement || !!((wn = kt.closest) != null && wn.call(kt, '[role="dialog"], [data-search-panel], [data-search-edit-layer]'))) && O();
    });
  }, [ie, En, O, he]), ke = Q((b) => {
    const T = di.current.get(b);
    return !T || !T.isConnected ? !1 : (T.focus({ preventScroll: !0 }), !0);
  }, []), Xe = Q(() => {
    O();
  }, [O]), Qe = Q((b) => {
    if (V) {
      V(b);
      return;
    }
    const T = Bn();
    if (T) {
      const q = wi(T), Y = b ? q.prev[0] : q.next[0];
      Y ? Y.focus() : T.blur();
    }
  }, [V, Bn]), Be = Q((b = !0) => {
    var T;
    an.current || (te(!1), t === "expandable" && ((T = tt.current) == null || T.blur(), Le(!1), b && requestAnimationFrame(() => {
      yu(Fe.current) && vu(Fe.current, sn.current);
    })), P || $e(""), Oe(0), ve(y ? Ve : /* @__PURE__ */ new Set()), h == null || h());
  }, [t, h, $e, y, Ve, P, te]);
  le(() => {
    if (be.trim() || !y) {
      ve((b) => b.size ? /* @__PURE__ */ new Set() : b);
      return;
    }
    ve((b) => b.size === Ve.size && [...Ve].every((T) => b.has(T)) ? b : Ve);
  }, [be, y, Ve]);
  const Mt = k(!1), lt = k(!1);
  mt(() => {
    if (!se) {
      Mt.current = !1, lt.current = !1, Ke(!1), y || ve((ge) => ge.size ? /* @__PURE__ */ new Set() : ge);
      return;
    }
    if (Mt.current || !v || be.trim()) return;
    const b = S ? [S] : [...(L == null ? void 0 : L.selectedIds) ?? []], T = new Set(b), q = T.size ? e.filter((ge) => n.some((Re) => Re.group === ge.key && T.has(Re.id))).map((ge) => ge.key) : [];
    if (q.length === 0) {
      Mt.current = !0;
      return;
    }
    const Y = x === "single" ? q.slice(0, 1) : q;
    if (!Y.every((ge) => _.has(ge))) {
      lt.current = !0, Ke(!0), ve(new Set(Y));
      return;
    }
    if (we && S) {
      const ge = qe.findIndex((Re) => Re.kind === "item" && Re.hit.item.id === S);
      ge >= 0 && Oe(ge);
    }
    Mt.current = !0;
  }, [se, v, be, e, n, S, L == null ? void 0 : L.selectedIds, x, _, qe, we, Oe, y]);
  const _t = Q((b) => {
    ve((T) => {
      const q = new Set(T);
      return q.has(b) ? q.delete(b) : (x === "single" && q.clear(), q.add(b)), q;
    });
  }, [x]), Lt = Q(() => {
    var T;
    if (se) {
      (T = tt.current) == null || T.focus();
      return;
    }
    if (In.current(), t === "expandable" && !Te) {
      const q = Fe.current;
      if (q) {
        const Y = q.style.transition, ge = q.style.width;
        q.style.transition = "none", q.style.width = `${F}px`;
        const Re = q.getBoundingClientRect();
        Vt.current = { left: Re.left, top: Re.top, width: Re.width, height: Re.height }, q.style.width = ge, q.offsetWidth, q.style.transition = Y, window.clearTimeout(Yt.current), Yt.current = window.setTimeout(() => {
          Vt.current = null;
        }, Qt + 80);
      }
    }
    Le(!0), te(!0);
    const b = S ? ie.findIndex((q) => q.kind === "item" && q.hit.item.id === S) : -1;
    Oe(b >= 0 ? We + b : we ? We : -1);
  }, [se, t, Te, F, We, ie, S, we]);
  le(() => () => {
    window.clearTimeout(Yt.current), Vt.current = null;
  }, []), le(() => {
    se || (Ee.current = null), je.current = null;
  }, [se, be]), mt(() => {
    var b;
    t !== "expandable" || !Te || !se || !N || (b = tt.current) == null || b.focus({ preventScroll: !0 });
  }, [t, Te, se, N]);
  const pn = k(Be);
  pn.current = Be;
  const Dr = se && !J && (t === "inline" || Te);
  le(() => {
    var Y;
    if (!Dr) return;
    const b = ((Y = Fe.current) == null ? void 0 : Y.ownerDocument) ?? document, T = b.defaultView;
    if (!T) return;
    const q = (ge) => {
      if (ge.key !== "Escape" || ge.defaultPrevented || an.current) return;
      const Re = ge.target, dt = b.activeElement, ot = (kt) => {
        var Pt, Ft;
        return !!kt && (kt instanceof Element || kt.nodeType === 1) && (((Pt = kt.closest) == null ? void 0 : Pt.call(kt, "[data-search-edit]")) || ((Ft = Tr.current) == null ? void 0 : Ft.contains(kt)));
      };
      if (ot(dt) || ot(Re)) return;
      const ft = (kt) => {
        var Pt, Ft;
        return !!kt && (((Pt = Fe.current) == null ? void 0 : Pt.contains(kt)) || ((Ft = Nt.current) == null ? void 0 : Ft.contains(kt)));
      };
      !ft(dt) && !ft(Re) || (ge.preventDefault(), ge.stopImmediatePropagation(), pn.current());
    };
    return T.addEventListener("keydown", q, !0), () => T.removeEventListener("keydown", q, !0);
  }, [Dr]), le(() => {
    var q;
    if (!se) return;
    const b = ((q = Fe.current) == null ? void 0 : q.ownerDocument) ?? B;
    if (!b) return;
    const T = (Y) => {
      var Re, dt, ot, ft;
      if (an.current) return;
      const ge = ((Re = Y.composedPath) == null ? void 0 : Re.call(Y)[0]) ?? Y.target;
      !ge || typeof ge.nodeType != "number" || (dt = Fe.current) != null && dt.contains(ge) || (ot = Nt.current) != null && ot.contains(ge) || (ft = he == null ? void 0 : he.current) != null && ft.contains(ge) || Be(!1);
    };
    return b.addEventListener("pointerdown", T, !0), () => b.removeEventListener("pointerdown", T, !0);
  }, [se, Be, B, he]);
  const xn = Q((b) => {
    var T;
    if (!an.current && !(b.kind === "item" && Fn(b.hit.item))) {
      if (b.kind === "item" ? Ee.current = b.hit.item.id : (b.kind === "group" || b.kind === "action") && (Ee.current = null), b.kind === "group") {
        if (ct) {
          const q = (T = L == null ? void 0 : L.groupToken) == null ? void 0 : T.call(L, b.group.key);
          if (q) {
            at.canToggle(q) && at.toggle(q);
            return;
          }
          const Y = n.filter((ge) => ge.group === b.group.key && ge.checkable !== !1 && ar.has(ge.id) && !at.isDisabled(ge.id)).map((ge) => ge.id);
          Y.length && at.toggleGroup(Y);
          return;
        }
        f ? (f(b.group), m && Be()) : jt && _t(b.group.key);
        return;
      }
      if (b.kind === "item") {
        if (ct) {
          if (at.canToggle(b.hit.item.id)) {
            const q = wt.findIndex((ge) => ge.row === b), Y = (ge) => {
              const Re = wt[ge];
              return (Re == null ? void 0 : Re.row.kind) === "item" ? Re.row.hit.item.id : null;
            };
            je.current = q < 0 ? null : { up: Y(q - 1), down: Y(q + 1) }, at.toggle(b.hit.item.id), Oe(-1, "keyboard");
          }
          return;
        }
        d(b.hit.item), m && Be();
        return;
      }
      if (b.kind === "action") {
        const q = b.source === "leading" ? j : b.source === "footer" ? fe : ue, Y = q == null ? void 0 : q[b.actionIndex];
        Y && Y.onClick(be), m && Be();
      }
    }
  }, [Be, m, ue, fe, jt, Fn, n, j, L, ct, wt, d, f, be, at, Oe, _t, ar]), hi = (b) => {
    if (wt.length === 0) return;
    const T = je.current, q = b === 1 ? T == null ? void 0 : T.down : T == null ? void 0 : T.up;
    if (q != null) {
      const dt = wt.find(
        (ot) => ot.row.kind === "item" && ot.row.hit.item.id === q
      );
      if (dt) {
        je.current = null, Oe(dt.index);
        return;
      }
    }
    let Y = ze;
    if (Y < 0 && Ee.current) {
      const dt = wt.find(
        (ot) => ot.row.kind === "item" && ot.row.hit.item.id === Ee.current
      );
      dt && (Y = dt.index);
    }
    const ge = wt.findIndex((dt) => dt.index === Y), Re = ge < 0 ? 0 : (ge + b + wt.length) % wt.length;
    Oe(wt[Re].index);
  };
  Ns(me, () => ({
    moveHighlight: hi,
    activateHighlighted: () => {
      if (H.current) return !1;
      const b = ze >= 0 ? qe[ze] : void 0;
      return b ? (xn(b), Oe(-1, "keyboard"), !0) : !1;
    },
    close: Be,
    selectAll: () => {
      ct && at.setAll(!0);
    },
    setSelection: (b) => {
      at.reset(b);
    },
    editHighlighted: () => {
      if (an.current) return !1;
      const b = En(ze >= 0 ? qe[ze] : void 0);
      return b ? (U(b.item.id), !0) : !1;
    },
    focusEditHighlighted: () => {
      const b = En(ze >= 0 ? qe[ze] : void 0);
      return b ? ke(b.item.id) : !1;
    },
    isEditing: () => !!an.current
  }), [qe, ze, xn, Be, En, U, ke]);
  const aa = (b) => {
    if (!an.current) {
      if (I && b.key === "F2" && se) {
        if (tn(b)) return;
        b.preventDefault(), b.stopPropagation();
        const T = En(ze >= 0 ? qe[ze] : void 0);
        T && ke(T.item.id);
        return;
      }
      if (I && b.key === "Enter" && b.altKey && se) {
        if (tn(b)) return;
        b.preventDefault(), b.stopPropagation();
        const T = En(ze >= 0 ? qe[ze] : void 0);
        T && U(T.item.id);
        return;
      }
      if (ct && (b.metaKey || b.ctrlKey) && b.key.toLowerCase() === "a") {
        b.preventDefault(), b.stopPropagation(), at.setAll(!0);
        return;
      }
      if (b.key === "ArrowDown")
        b.preventDefault(), se ? hi(1) : Lt();
      else if (b.key === "ArrowUp")
        b.preventDefault(), hi(-1);
      else if ((b.key === "ArrowRight" || b.key === "ArrowLeft") && v && se && !be.trim()) {
        const T = qe[ze];
        if ((T == null ? void 0 : T.kind) === "group") {
          const q = _.has(T.group.key);
          (b.key === "ArrowRight" || q) && (b.preventDefault(), _t(T.group.key));
        } else if ((T == null ? void 0 : T.kind) === "item" && b.key === "ArrowLeft" && T.hit.item.group) {
          b.preventDefault();
          const q = T.hit.item.group;
          _.has(q) && _t(q);
          const Y = qe.findIndex((ge) => ge.kind === "group" && ge.group.key === q);
          Y >= 0 && Oe(Y);
        }
      } else if (b.key === "Enter") {
        if (b.preventDefault(), tn(b)) return;
        const T = qe[ze] ?? qe[0];
        T && xn(T);
      } else b.key === "Escape" && (b.preventDefault(), Be());
    }
  }, la = (b) => {
    an.current || t === "expandable" && !Te || ($e(b), se || te(!0));
  };
  le(() => {
    if (D) {
      const T = be.trim().toLowerCase();
      if (!T) {
        const Y = S ? ie.findIndex((ge) => ge.kind === "item" && ge.hit.item.id === S) : -1;
        Oe(Y >= 0 ? We + Y : -1);
        return;
      }
      const q = ie.findIndex((Y) => Y.kind === "item" && Y.hit.item.label.toLowerCase().includes(T));
      Oe(q >= 0 ? We + q : -1);
      return;
    }
    if (P) {
      const T = be.trim().toLowerCase();
      if (!!T && n.some((Y) => Y.id.toLowerCase() === T || Y.label.toLowerCase() === T)) {
        Oe(-1);
        return;
      }
      if (!ct) {
        const Y = ie.findIndex((ge) => ge.kind === "item" && ge.hit.item.tone !== "create");
        if (Y >= 0) {
          Oe(We + Y);
          return;
        }
      }
    }
    const b = ie.findIndex((T) => T.kind === "item");
    Oe(b >= 0 ? We + b : We);
  }, [be]), le(() => {
    if (!se || be.trim()) return;
    const b = S ? ie.findIndex((T) => T.kind === "item" && T.hit.item.id === S) : -1;
    Oe(b >= 0 ? We + b : we ? We : -1);
  }, [se]), mt(() => {
    se && In.current();
  }, [se]);
  const ca = (b) => /* @__PURE__ */ A("span", { className: "absolute right-1 top-1/2 -translate-y-1/2 flex items-center gap-0.5", children: [
    Ie == null ? void 0 : Ie.map((T) => /* @__PURE__ */ p(
      "button",
      {
        type: "button",
        "aria-label": T.label,
        title: T.label,
        tabIndex: Te ? 0 : -1,
        onMouseDown: (q) => q.preventDefault(),
        onClick: () => {
          T.onClick(be, { close: Be }), T.keepOpen || Be();
        },
        style: { width: pt.box, height: pt.box },
        className: "flex items-center justify-center rounded text-zinc-400 hover:text-zinc-700",
        "data-search-field-action": T.key,
        children: /* @__PURE__ */ p(
          "span",
          {
            style: { width: pt.icon, height: pt.icon },
            className: "flex items-center justify-center [&>svg]:w-full [&>svg]:h-full",
            children: T.icon
          }
        )
      },
      T.key
    )),
    be && /* @__PURE__ */ p(
      "button",
      {
        type: "button",
        "aria-label": "Clear search",
        tabIndex: Te ? 0 : -1,
        onMouseDown: (T) => T.preventDefault(),
        onClick: b,
        style: { width: pt.box, height: pt.box },
        className: "ui-icon-btn flex items-center justify-center rounded",
        children: /* @__PURE__ */ p(Cr, { size: pt.icon })
      }
    )
  ] }), ua = i === void 0 ? /* @__PURE__ */ p(xi, { className: "w-3.5 h-3.5" }) : i, da = o === void 0 ? ua : o, Hi = da ? /* @__PURE__ */ p(
    "span",
    {
      "data-search-field-icon": !0,
      className: "ui-icon absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none flex items-center justify-center [&>svg]:w-full [&>svg]:h-full",
      style: { width: pt.icon, height: pt.icon },
      children: da
    }
  ) : null, Fu = /* @__PURE__ */ A("div", { className: "relative w-full", children: [
    Hi,
    /* @__PURE__ */ p(
      "input",
      {
        ref: tt,
        value: be,
        "data-search-input": !0,
        role: "combobox",
        "aria-expanded": se && !Gt,
        "aria-controls": `${Ae}-listbox`,
        "aria-activedescendant": Gt ? void 0 : Wt,
        "aria-autocomplete": "list",
        "aria-keyshortcuts": I ? "Alt+Enter F2" : void 0,
        onChange: (b) => la(b.target.value),
        onFocus: () => {
          g && Lt();
        },
        onClick: () => {
          g && Lt();
        },
        onKeyDown: aa,
        placeholder: l,
        style: { paddingRight: en },
        className: `${rr("sm")} w-full ${Hi ? "pl-8" : ""}`
      }
    ),
    ca(() => {
      $e(""), se || Lt();
    })
  ] }), Bu = /* @__PURE__ */ A("div", { className: "absolute inset-0", children: [
    Hi,
    /* @__PURE__ */ p(
      "input",
      {
        ref: tt,
        value: be,
        "data-search-input": !0,
        role: "combobox",
        "aria-expanded": se && !Gt,
        "aria-controls": `${Ae}-listbox`,
        "aria-activedescendant": Gt ? void 0 : Wt,
        "aria-autocomplete": "list",
        "aria-keyshortcuts": I ? "Alt+Enter F2" : void 0,
        onChange: (b) => la(b.target.value),
        onFocus: () => {
          g && Te && Lt();
        },
        onClick: () => {
          g && Te && Lt();
        },
        onKeyDown: aa,
        placeholder: l,
        tabIndex: Te ? 0 : -1,
        style: { paddingRight: en },
        className: `${rr("sm")} h-full w-full ${Hi ? "pl-8" : ""}`
      }
    ),
    ca(() => {
      $e(""), !se && Te && Lt();
    })
  ] });
  le(() => {
    if (!se || H.current) return;
    const b = Nt.current;
    Wn(
      b == null ? void 0 : b.querySelector(`[data-search-row="${ze}"]`),
      "nearest",
      (b == null ? void 0 : b.querySelector("[data-search-scroller]")) ?? null
    );
  }, [se, ze]);
  const Ho = k(ie);
  Ho.current = ie;
  const fa = k(S);
  fa.current = S;
  const ha = k(L == null ? void 0 : L.selectedIds);
  ha.current = L == null ? void 0 : L.selectedIds, mt(() => {
    if (!se || !lt.current || !Ue) return;
    const b = Nt.current;
    if (!b) return;
    const T = S ? [S] : [...(L == null ? void 0 : L.selectedIds) ?? []];
    if (!T.length) {
      lt.current = !1;
      return;
    }
    const q = new Set(T), Y = ie.findIndex((Re) => Re.kind === "item" && q.has(Re.hit.item.id));
    if (Y < 0) {
      lt.current = !1;
      return;
    }
    const ge = b.querySelector(`[data-search-row="${We + Y}"]`);
    ge && (Wn(ge, "center", b.querySelector("[data-search-scroller]") ?? null), lt.current = !1);
  }, [se, _, ie, S, L == null ? void 0 : L.selectedIds, Ue, We]), mt(() => {
    Ue && Ke(!1);
  }, [Ue]);
  const pa = Ol({
    open: se,
    block: "center",
    ready: yn.ready,
    scroller: () => {
      var b;
      return ((b = Nt.current) == null ? void 0 : b.querySelector("[data-search-scroller]")) ?? null;
    },
    row: () => {
      var q;
      let b = -1;
      const T = fa.current;
      if (T)
        b = Ho.current.findIndex((Y) => Y.kind === "item" && Y.hit.item.id === T);
      else {
        const Y = ha.current;
        if (Y && Y.length) {
          const ge = new Set(Y);
          b = Ho.current.findIndex((Re) => Re.kind === "item" && ge.has(Re.hit.item.id));
        }
      }
      return b < 0 ? null : ((q = Nt.current) == null ? void 0 : q.querySelector(`[data-search-row="${b}"]`)) ?? null;
    }
  }), _o = (b, T, q = !1) => {
    const Y = ze === T, ge = !ct && S !== void 0 && b.hit.item.id === S, Re = ct ? at.isSelected(b.hit.item.id) : ge, dt = Fn(b.hit.item), ot = ct && !at.canToggle(b.hit.item.id), ft = b.hit.item.tone === "create" ? R === "light" ? { background: Y ? "#d1fae5" : "#ecfdf5", color: Y ? "#065f46" : "#047857" } : { background: Y ? "rgba(6, 95, 70, 0.7)" : "rgba(6, 78, 59, 0.4)", color: Y ? "#d1fae5" : "#6ee7b7" } : void 0, Pt = !!I && b.hit.item.tone !== "create" && b.hit.item.checkable !== !1 && !dt ? /* @__PURE__ */ p(
      "span",
      {
        "data-search-edit-slot": !0,
        "aria-hidden": "true",
        className: "pointer-events-none inline-flex shrink-0",
        style: { width: st, height: st }
      }
    ) : void 0;
    return /* @__PURE__ */ A(
      "button",
      {
        type: "button",
        role: "option",
        id: `${Ae}-opt-${T}`,
        "aria-selected": Re,
        "aria-disabled": dt || ot ? !0 : void 0,
        tabIndex: -1,
        "data-search-item": b.hit.item.id,
        "data-search-row": T,
        "data-search-create": b.hit.item.tone === "create" ? "" : void 0,
        onMouseDown: (Ft) => Ft.preventDefault(),
        onPointerMove: (Ft) => Ct(T, Ft),
        onClick: () => xn(b),
        style: { ...it, ...q ? Ge : null, ...b.hit.item.rowStyle, ...ft },
        className: `w-full text-left rounded flex items-center gap-2 outline-none cursor-pointer select-none ${Se.itemDefault} ${b.hit.item.rowClassName ?? ""} ${ge ? "ui-item-selected" : ""} ${Y ? "ui-item-highlighted" : ""} ${dt ? "opacity-30 pointer-events-none" : ot ? "opacity-50" : ""}`,
        children: [
          ct && b.hit.item.checkable !== !1 && /* @__PURE__ */ p(go, { checked: Re, disabled: dt || ot, indicator: L == null ? void 0 : L.indicator }),
          oe ? /* @__PURE__ */ A(Et, { children: [
            /* @__PURE__ */ p("span", { className: "flex min-w-0 flex-1 items-center gap-2", children: oe(b.hit.item, { checked: Re, disabled: dt }) }),
            Pt
          ] }) : /* @__PURE__ */ A(Et, { children: [
            b.hit.item.icon && /* @__PURE__ */ p("span", { className: `${Se.icon} shrink-0`, children: b.hit.item.icon }),
            /* @__PURE__ */ p("span", { className: "flex-1 truncate", children: b.hit.item.label }),
            Pt,
            (b.hit.detail || b.hit.item.detail) && /* @__PURE__ */ p("span", { className: "shrink-0 max-w-[55%] truncate text-[10px] text-zinc-400", children: b.hit.detail || b.hit.item.detail }),
            ge && /* @__PURE__ */ p(Sr, { className: "ui-icon w-3.5 h-3.5 shrink-0", "aria-hidden": !0 })
          ] })
        ]
      },
      `item:${b.hit.item.id}`
    );
  }, Ku = (b, T) => {
    var ga;
    const q = _.has(b.group.key), Y = v && !be.trim(), ge = jt, Re = ge && ze === T, dt = ct ? n.filter((Tt) => Tt.group === b.group.key && ar.has(Tt.id) && Tt.checkable !== !1) : [], ot = dt.filter((Tt) => !at.isDisabled(Tt.id)).map((Tt) => Tt.id), ft = ct ? (ga = L == null ? void 0 : L.groupToken) == null ? void 0 : ga.call(L, b.group.key) : void 0, kt = !!ft && at.isSelected(ft), Pt = kt ? "all" : ot.length > 0 ? at.groupState(ot) : "none", Ft = kt ? dt.length : dt.reduce((Tt, _u) => Tt + (at.isSelected(_u.id) ? 1 : 0), 0), Kn = ct && /* @__PURE__ */ p(
      "button",
      {
        type: "button",
        tabIndex: -1,
        "aria-label": `Select all ${b.group.label}`,
        onMouseDown: (Tt) => Tt.preventDefault(),
        onClick: (Tt) => {
          Tt.stopPropagation(), ft ? at.toggle(ft) : ot.length && at.toggleGroup(ot);
        },
        className: `shrink-0 flex items-center justify-center rounded ${ft || ot.length ? "cursor-pointer" : "cursor-not-allowed"}`,
        children: /* @__PURE__ */ p(
          go,
          {
            checked: Pt === "all",
            indeterminate: Pt === "some",
            disabled: !ft && ot.length === 0,
            indicator: L == null ? void 0 : L.indicator
          }
        )
      }
    ), wn = ct ? /* @__PURE__ */ A("span", { className: `shrink-0 tabular-nums text-[10px] ${ge ? "text-[color:var(--ui-text-faint)]" : "opacity-70"}`, children: [
      Ft,
      "/",
      dt.length
    ] }) : b.group.count !== void 0 && /* @__PURE__ */ p("span", { className: `shrink-0 tabular-nums ${ge ? "text-[10px] text-[color:var(--ui-text-faint)]" : "opacity-70"}`, children: b.group.count });
    return ge ? /* @__PURE__ */ p("div", { "data-sticky-header": !0, children: /* @__PURE__ */ A(
      "div",
      {
        role: "option",
        id: `${Ae}-opt-${T}`,
        "aria-selected": !1,
        "aria-expanded": Y ? q : void 0,
        "data-search-group": b.group.key,
        "data-search-row": T,
        onMouseDown: (Tt) => Tt.preventDefault(),
        onPointerMove: (Tt) => Ct(T, Tt),
        onClick: () => {
          Y && _t(b.group.key);
        },
        style: it,
        className: `w-full rounded flex items-center gap-1 outline-none select-none font-medium ${Se.itemDefault} ${Re ? "ui-item-highlighted" : ""}`,
        children: [
          Kn,
          /* @__PURE__ */ A(
            "button",
            {
              type: "button",
              tabIndex: -1,
              onMouseDown: (Tt) => Tt.preventDefault(),
              onClick: (Tt) => {
                Tt.stopPropagation(), xn(b);
              },
              className: "flex w-auto min-w-0 max-w-full cursor-pointer items-center gap-2 text-left",
              children: [
                b.group.icon && /* @__PURE__ */ p("span", { className: `${Se.icon} shrink-0`, children: b.group.icon }),
                /* @__PURE__ */ p("span", { className: "truncate", children: b.group.label })
              ]
            }
          ),
          /* @__PURE__ */ p("span", { className: "min-w-0 flex-1" }),
          wn,
          Y && /* @__PURE__ */ p(
            "button",
            {
              type: "button",
              tabIndex: -1,
              "aria-label": `${q ? "Collapse" : "Expand"} ${b.group.label}`,
              "aria-expanded": q,
              onMouseDown: (Tt) => Tt.preventDefault(),
              onClick: (Tt) => {
                Tt.stopPropagation(), _t(b.group.key);
              },
              style: { width: pt.box, height: pt.box },
              className: "shrink-0 flex cursor-pointer items-center justify-center rounded text-[color:var(--ui-text-muted)] hover:text-[color:var(--ui-text)]",
              children: /* @__PURE__ */ p(
                An,
                {
                  size: pt.icon,
                  className: `transition-transform duration-200 ${q ? "rotate-180" : ""}`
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
        "data-search-row": T,
        style: nt,
        className: "w-full flex items-center gap-2 select-none font-semibold uppercase tracking-wider ui-label",
        children: [
          Kn,
          b.group.icon && /* @__PURE__ */ p("span", { className: `${Se.icon} shrink-0`, children: b.group.icon }),
          /* @__PURE__ */ p("span", { className: "flex-1 truncate", children: b.group.label }),
          wn
        ]
      }
    ) }, `group:${b.group.key}`);
  }, jo = (b, T) => {
    var ge;
    const q = ze === T, Y = b.source === "leading" ? j : b.source === "footer" ? fe : ue;
    return /* @__PURE__ */ A(
      "button",
      {
        type: "button",
        role: "option",
        id: `${Ae}-opt-${T}`,
        "aria-selected": !1,
        tabIndex: -1,
        "data-search-action": b.source || "empty",
        "data-search-row": T,
        onMouseDown: (Re) => Re.preventDefault(),
        onPointerMove: (Re) => Ct(T, Re),
        onClick: () => xn(b),
        style: it,
        className: `w-full text-left rounded flex items-center gap-2 outline-none cursor-pointer select-none ${Se.itemDefault} ${q ? "ui-item-highlighted" : ""}`,
        children: [
          /* @__PURE__ */ p("span", { className: `${Se.icon} shrink-0`, children: ((ge = Y == null ? void 0 : Y[b.actionIndex]) == null ? void 0 : ge.icon) || /* @__PURE__ */ p(Mo, { className: "w-3.5 h-3.5" }) }),
          /* @__PURE__ */ p("span", { className: "flex-1 truncate", children: b.label })
        ]
      },
      `${b.source || "empty"}:${b.actionIndex}`
    );
  }, Hu = () => /* @__PURE__ */ p("div", { className: "px-3 py-3 text-center", "data-search-empty": !0, children: ce ? ce({ query: be, close: Be }) : /* @__PURE__ */ A(Et, { children: [
    /* @__PURE__ */ p("div", { className: "mx-auto mb-1.5 flex h-7 w-7 items-center justify-center rounded-full bg-zinc-100 text-zinc-400", children: /* @__PURE__ */ p(xi, { className: "w-3.5 h-3.5" }) }),
    /* @__PURE__ */ p("div", { className: "text-xs font-medium text-zinc-500", children: K || `No matches for “${be.trim()}”` }),
    /* @__PURE__ */ p("div", { className: "mt-0.5 text-[10px] text-zinc-400", children: ne || "Try a name, phone number, board ID or category." })
  ] }) }, "__empty"), _i = [];
  for (let b = 0; b < ie.length; b++) {
    const T = ie[b];
    if (T.kind === "group") {
      const q = [];
      let Y = b + 1;
      for (; Y < ie.length && ie[Y].kind === "item" && ie[Y].hit.item.group === T.group.key; )
        q.push({ row: ie[Y], index: Y }), Y++;
      _i.push({ group: T, index: b, items: q }), b = Y - 1;
    } else T.kind === "item" ? _i.push({ row: T, index: b }) : _i.push({ row: T, index: b });
  }
  const ma = I && !Gt && Yn.length > 0, Wo = se || zn ? Eo(
    /* @__PURE__ */ A(
      "div",
      {
        ref: z,
        id: `${Ae}-panel`,
        "data-search-panel": !0,
        "data-theme": R,
        "data-search-editing": Gt ? "" : void 0,
        "aria-hidden": Gt ? !0 : void 0,
        inert: Gt ? !0 : void 0,
        onPointerEnter: pa.engage,
        onPointerDown: (b) => {
          b.stopPropagation(), pa.engage();
        },
        onMouseDown: (b) => b.stopPropagation(),
        onClick: (b) => b.stopPropagation(),
        onTransitionEnd: (b) => {
          b.target instanceof Element && b.target.matches("[data-search-group-items]") && Un();
        },
        onPointerLeave: () => {
          H.current && Oe(-1, "pointer");
        },
        className: "click-outside-ignore ui-menu rounded-lg shadow-xl z-[200] p-1 flex flex-col select-none min-w-0 overflow-hidden pointer-events-auto",
        style: {
          position: "fixed",
          left: yn.left,
          top: yn.top,
          width: E ?? (t === "expandable" ? F : or || void 0),
          minWidth: w,
          maxHeight: yn.maxH,
          visibility: yn.ready && !Gt ? "visible" : "hidden"
        },
        children: [
          /* @__PURE__ */ A(
            "div",
            {
              id: `${Ae}-listbox`,
              role: "listbox",
              "aria-label": l,
              "aria-multiselectable": ct ? !0 : void 0,
              className: "flex min-h-0 flex-1 flex-col overflow-hidden",
              children: [
                xt && /* @__PURE__ */ A("div", { className: "shrink-0 pb-1", children: [
                  He.map((b, T) => jo(b, T)),
                  ie.length > 0 && /* @__PURE__ */ p("div", { className: Se.separator })
                ] }),
                /* @__PURE__ */ A("div", { "data-search-scroller": !0, className: "overflow-y-auto scrollbar-custom flex flex-col min-h-0", children: [
                  ie.length === 0 && /* @__PURE__ */ p("div", { className: "px-3 py-3 text-xs text-zinc-400", "data-search-empty": !0, children: ce ? ce({ query: be, close: Be }) : /* @__PURE__ */ p(Et, { children: "Type to search…" }) }),
                  _i.map((b) => {
                    if (b.group) {
                      const Y = _.has(b.group.group.key), ge = b.items || [];
                      return /* @__PURE__ */ A(St.Fragment, { children: [
                        Ku(b.group, We + b.index),
                        qn && /* @__PURE__ */ p(
                          "div",
                          {
                            "data-search-group-items": b.group.group.key,
                            "aria-hidden": !Y,
                            className: "motion-reduce:transition-none",
                            style: {
                              display: "grid",
                              gridTemplateRows: Y ? "1fr" : "0fr",
                              opacity: Y ? 1 : 0,
                              transition: Ue ? "none" : "grid-template-rows 220ms cubic-bezier(0.32, 0.72, 0, 1), opacity 150ms ease"
                            },
                            children: /* @__PURE__ */ p("div", { className: "overflow-hidden flex flex-col", children: ge.map((Re) => _o(Re.row, We + Re.index, !0)) })
                          }
                        ),
                        !qn && ge.map((Re) => _o(Re.row, We + Re.index, !0))
                      ] }, `group:${b.group.group.key}`);
                    }
                    const T = b.row, q = We + b.index;
                    return T.kind === "empty" ? Hu() : T.kind === "action" ? jo(T, q) : T.kind === "item" ? _o(T, q) : null;
                  })
                ] }),
                _e.length > 0 && /* @__PURE__ */ A("div", { className: "shrink-0", children: [
                  /* @__PURE__ */ p("div", { className: Se.separator }),
                  _e.map((b, T) => jo(b, We + ie.length + T))
                ] }),
                ct && (L == null ? void 0 : L.footer) !== !1 && /* @__PURE__ */ p(
                  Wl,
                  {
                    count: at.count,
                    max: L == null ? void 0 : L.max,
                    hiddenCount: (L == null ? void 0 : L.hiddenNote) === !1 ? 0 : at.hiddenCount,
                    clear: (L == null ? void 0 : L.clear) !== !1,
                    theme: R,
                    onClear: at.clear,
                    hero: (L == null ? void 0 : L.mode) === "live" ? void 0 : {
                      label: Ko,
                      onClick: () => {
                        at.commit(), Be();
                      },
                      disabled: at.count === 0
                    }
                  }
                )
              ]
            }
          ),
          ma && /* @__PURE__ */ p(
            "div",
            {
              "data-search-edit-hint": !0,
              className: "shrink-0 border-t border-[color:var(--ui-border)] px-2 pt-1 pb-0.5 text-[10px] text-[color:var(--ui-text-muted)]",
              children: "Alt+Enter edit · F2 actions"
            }
          ),
          ma && /* @__PURE__ */ p(
            "div",
            {
              ref: Tr,
              "data-search-edit-layer": !0,
              className: "pointer-events-none absolute inset-0 z-10",
              style: On ? { clipPath: `inset(${On.top}px ${On.right}px ${On.bottom}px ${On.left}px)` } : void 0,
              children: Ir.map(({ item: b, action: T }) => {
                const q = ln[b.id];
                return q ? /* @__PURE__ */ p(
                  Zg,
                  {
                    itemId: b.id,
                    label: T.label,
                    box: st,
                    iconSize: $t,
                    tabIndex: rt ? 0 : -1,
                    buttonRef: (Y) => {
                      Y ? di.current.set(b.id, Y) : di.current.delete(b.id);
                    },
                    style: { position: "absolute", top: q.top, left: q.left, width: Math.max(q.width, st), height: Math.max(q.height, st) },
                    onActivate: () => U(b.id),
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
    Ne ?? Z ?? (B == null ? void 0 : B.body) ?? document.body
  ) : null;
  return J ? /* @__PURE__ */ A(Et, { children: [
    /* @__PURE__ */ p("div", { ref: Fe, "data-search-menu": !0, "data-mode": "hidden", className: "hidden", "aria-hidden": !0 }),
    Wo
  ] }) : t === "inline" ? /* @__PURE__ */ A("div", { ref: Fe, "data-search-menu": !0, "data-mode": t, className: "relative inline-flex", style: { width: "100%" }, children: [
    Fu,
    Wo
  ] }) : /* @__PURE__ */ p(
    na,
    {
      expanded: Te,
      collapsedWidth: M,
      expandedWidth: F,
      rootRef: Fe,
      "data-search-menu": !0,
      "data-mode": t,
      trigger: De ? De({ open: se, expanded: Te, toggle: Lt }) : /* @__PURE__ */ p(
        zt,
        {
          ref: sn,
          type: "button",
          variant: s,
          size: "minimal",
          theme: R === "dark" ? "dark" : "light",
          icon: ua,
          onClick: Lt,
          className: `w-full justify-start ${Te ? "pointer-events-none" : ""} ${a ?? ""}`,
          tabIndex: Te ? -1 : 0,
          "data-search-trigger": !0,
          children: /* @__PURE__ */ p("span", { className: "min-w-0 truncate", children: r })
        }
      ),
      field: /* @__PURE__ */ A(Et, { children: [
        Bu,
        Wo
      ] })
    }
  );
}
function tr(n, e = "id") {
  return e === "label" ? n.label : n.id;
}
function wu(n, e, t = "id") {
  const r = e.find((i) => tr(i, t) === n);
  return (r == null ? void 0 : r.label) || n;
}
function ey(n) {
  return n.split(",").map((e) => e.trim()).filter(Boolean);
}
function ws(n) {
  const e = n.split(",");
  return (e[e.length - 1] || "").trim();
}
function hr(n, e, t = "id") {
  const r = n.trim();
  if (!r) return "";
  const i = e.find((a) => tr(a, t) === r);
  if (i) return tr(i, t);
  const o = r.toLowerCase(), s = e.find((a) => a.label.toLowerCase() === o);
  return s ? tr(s, t) : r;
}
function rl(n, e, t = "id") {
  const r = /* @__PURE__ */ new Set(), i = [];
  for (const o of ey(n)) {
    const s = hr(o, e, t);
    !s || r.has(s) || (r.add(s), i.push(s));
  }
  return i;
}
function ty(n, e, t, r, i) {
  if (i) return rl(n, e, t);
  const o = new Set(e.map((a) => tr(a, t))), s = rl(n, e, t).filter((a) => o.has(a));
  return s.length === 0 && n.trim() !== "" ? [...r] : s;
}
function ny(n, e, t = "id") {
  const r = n.split(",").map((a) => a.trim()).filter(Boolean), i = n.trimEnd().endsWith(",") ? r : r.slice(0, -1), o = /* @__PURE__ */ new Set(), s = [];
  for (const a of i) {
    const l = hr(a, e, t);
    !l || o.has(l) || (o.add(l), s.push(l));
  }
  return s;
}
function ry(n, e, t, r) {
  const i = e.split(",").map((f) => f.trim());
  if (i.filter(Boolean).length !== t.length)
    return { keys: [], query: ws(n), usable: !1 };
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
function iy(n, e, t = "id") {
  const r = n.trim();
  if (!r) return !0;
  const i = r.toLowerCase();
  return e.some((o) => tr(o, t).toLowerCase() === i || o.label.toLowerCase() === i);
}
function oy(n, e, t = "id") {
  const r = new Set(e.map((i) => tr(i, t)));
  return n.filter((i) => !r.has(i));
}
function il(n, e, t, r, i) {
  return i ? i([...n], [...e]) : r === "count" ? n.length ? `${n.length} selected` : "" : r === "chips" ? "" : n.map((o) => wu(o, e, t)).join(", ");
}
const sy = () => {
};
function mb({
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
  inputReadOnly: C = !1,
  disabled: S = !1,
  autoFocus: N = !1,
  defaultOpen: M = !1,
  selectAllOnOpen: F = !0,
  uppercase: E = !1,
  allowFreeText: w = !0,
  theme: D,
  className: $ = "",
  style: R,
  panelWidth: W,
  panelMinWidth: K,
  initialQuery: ne,
  keepAllRows: ce = !1,
  maxMenuHeight: ue,
  portalTarget: j,
  autoGrow: ee = !1,
  skipComma: fe = !1,
  collapsedWidth: Ie = 140,
  expandedWidth: L = 280,
  createLabel: Pe,
  onCreateItem: pe,
  onExit: J,
  onEscape: he,
  onTabExit: Ne,
  loadItems: De,
  emptyTitle: oe,
  emptyHint: I,
  sortItems: ae,
  max: V,
  disabledIds: we,
  indicator: me,
  browse: Me,
  groupToken: Ae
}) {
  const ht = rn(), et = D ?? (ht == null ? void 0 : ht.mode) ?? "light", be = bt(), $e = Q((O) => tr(O, i), [i]), P = Ye(() => t.map($e), [t, $e]), X = Ye(() => new Map(t.map((O) => [$e(O), O])), [t, $e]), ye = Q((O) => wu(O, t, i), [t, i]), se = Ye(() => new Set([...g ?? []].map((O) => O.toLowerCase())), [g]), [te, Te] = re(!1), [Le, Ze] = re(""), [Ve, _] = re(() => ne ?? ""), [ve, Ue] = re(Ve), [Ke, ze] = re(() => [...n]), [Zt, Ht] = re(null), [H, Ee] = re(!1), je = k(null), Oe = k(null), Ct = k(null), Fe = k(null), tt = k(null), sn = k(n.join("\0")), Nt = k(!1), Vt = k(/* @__PURE__ */ new Set()), Yt = k(!1), B = k(!1), Z = k(!1), Se = k(!1), it = k(0), Ge = k(""), nt = k([...n]), pt = n.join("\0"), gt = k(!1), st = k(null), $t = k(null), Ot = k(null), en = k(""), [yn, Mr] = re(0), [or, Er] = re(!1), zn = k(t);
  zn.current = t;
  const sr = k(ve);
  sr.current = ve;
  const z = !!f && i === "id", xe = Ye(() => /* @__PURE__ */ new Set([
    ...we ?? [],
    ...t.filter((O) => O.disabled).map((O) => $e(O))
  ]), [we, t, $e]), ie = Q((O, U) => {
    const ke = new Set(U), Xe = [], Qe = /* @__PURE__ */ new Set();
    for (const lt of O)
      !lt || Qe.has(lt) || (Qe.add(lt), Xe.push(lt));
    let Be = V === void 0 ? 1 / 0 : Math.max(0, V - Xe.filter((lt) => ke.has(lt)).length);
    const Mt = [];
    for (const lt of Xe) {
      if (ke.has(lt)) {
        Mt.push(lt);
        continue;
      }
      xe.has(lt) || Be <= 0 || (Be -= 1, Mt.push(lt));
    }
    return Mt;
  }, [V, xe]), He = Q((O) => O ? n.includes(O) ? !0 : !(xe.has(O) || V !== void 0 && n.length >= V) : !1, [n, xe, V]), _e = Ye(
    () => il(n, t, i, a, l),
    [n, t, i, a, l]
  ), Je = Q((O) => {
    if (c) return c([...O], t);
    if (o === "single") return O[0] ? ye(O[0]) : "";
    const U = O.map(ye).join(", ");
    return fe ? U : O.length ? `${U}, ` : "";
  }, [c, t, o, ye, fe]), xt = Q((O) => {
    if (O) {
      gt.current = !0;
      const U = Ge.current;
      let ke = "";
      if (o === "multiple") {
        if ($t.current === U && Ot.current)
          ke = en.current.trim();
        else if (U.trim() && !U.trimEnd().endsWith(",")) {
          const Qe = ws(U), Be = hr(Qe, zn.current, i);
          nt.current.includes(Be) || (ke = Qe);
        }
      }
      const Xe = o === "single" && nt.current[0] ? Je([nt.current[0]]) : null;
      st.current = {
        liveQuery: ke,
        previousText: U,
        previousSingleDisplay: Xe,
        previousSingleQuery: o === "single" ? sr.current : ""
      };
    } else
      gt.current = !1, Er(!1), Mr((U) => U + 1);
    O && Er(!0);
  }, [o, i, Je]), We = Ye(
    () => t.map((O) => `${$e(O)}${O.label}`).join("\0"),
    [t, $e]
  );
  le(() => {
    const O = st.current;
    if (!(!O || gt.current || !te))
      if (o === "multiple") {
        const U = dn(nt.current, P), ke = U.length ? Je(U) : "", Xe = Gg(ke, O.liveQuery, fe);
        Xe !== Ge.current && (Ge.current = Xe, Ze(Xe)), Xe === Ge.current && ($t.current = Xe, Ot.current = U, en.current = O.liveQuery), Xe !== O.previousText && (st.current = null);
      } else {
        const U = nt.current[0];
        if (!U || O.previousSingleDisplay === null) return;
        const ke = Je([U]);
        Ge.current === O.previousSingleDisplay && (ke !== Ge.current && (Ge.current = ke, Ze(ke), O.previousSingleQuery.trim() && Ue(ke), st.current = null), $t.current = ke, Ot.current = [U], en.current = "");
      }
  }, [We, yn, te, o, P, Je, fe]), le(() => {
    te || (ze([...n]), nt.current = [...n], sn.current = pt);
  }, [pt, te]);
  const qe = Q(() => {
    if (te || x || S) return;
    Nt.current = !1, st.current = null, Yt.current = !0;
    const O = Je(n);
    Ge.current = O, nt.current = [...n], ze([...n]), Ze(O), $t.current = O, Ot.current = [...n], en.current = "", Ue(Ve), _(""), Te(!0);
  }, [te, x, S, n, Je, Ve]);
  mt(() => {
    if (!te) return;
    const O = je.current ?? Oe.current;
    O && (O.focus(), (O instanceof HTMLInputElement || O instanceof HTMLTextAreaElement) && (o === "single" && F ? O.setSelectionRange(0, O.value.length) : O.setSelectionRange(O.value.length, O.value.length)));
  }, [te]), mt(() => {
    if (!Se.current) return;
    Se.current = !1;
    const O = je.current;
    O && (O.focus(), O.setSelectionRange(O.value.length, O.value.length));
  }, [Le]), mt(() => {
    if (te) {
      Z.current = !1;
      return;
    }
    Z.current && (Z.current = !1, s === "morph" && yu(Ct.current) && vu(Ct.current, Oe.current));
  }, [te, s]), le(() => {
    (M || N) && qe();
  }, []);
  const jt = o === "single" ? ve : ws(Le), wt = De ? Zt ?? [] : t, qn = Ye(
    () => ae ? ae(wt, Ke) : wt,
    [wt, ae, Ke]
  ), Wt = E ? jt.trim().toUpperCase() : jt.trim(), ct = !!pe && w && !H && !!Wt && !iy(Wt, wt, i);
  le(() => {
    if (!De || !te) return;
    const O = jt.trim();
    if (!O) {
      Ht(null), Ee(!1);
      return;
    }
    Ee(!0);
    const U = ++it.current, ke = setTimeout(() => {
      De(O).then((Xe) => {
        it.current === U && (Ht(Xe), Ee(!1));
      }).catch(() => {
        it.current === U && (Ht([]), Ee(!1));
      });
    }, 400);
    return () => clearTimeout(ke);
  }, [De, te, jt]);
  const Vn = Ye(() => {
    const O = qn.filter((U) => !U.hidden).map((U) => ({
      id: $e(U),
      label: U.label,
      group: U.group,
      detail: U.detail,
      icon: U.icon,
      disabled: !!U.disabled || !!(we != null && we.includes($e(U))),
      fields: U.fields,
      keywords: U.keywords,
      rowClassName: U.rowClassName,
      rowStyle: U.rowStyle
    }));
    return ct && O.unshift({
      id: Wt,
      label: Pe ? Pe(Wt) : `Add “${Wt}”…`,
      keywords: Wt,
      checkable: !1,
      tone: "create",
      pinned: !0
    }), O;
  }, [qn, $e, we, ct, Wt, Pe]), vn = Q((O) => {
    const U = O.join("\0");
    if (U !== sn.current) {
      if (Xn(O, n)) {
        sn.current = U;
        return;
      }
      if (sn.current = U, e(O), pe)
        for (const ke of oy(O, t, i))
          Vt.current.has(ke) || (Vt.current.add(ke), pe(ke));
    }
  }, [n, e, pe, t, i]), ar = Q((O, U) => {
    !U || !pe || !w || t.some((ke) => $e(ke) === O) || Vt.current.has(O) || (Vt.current.add(O), pe(O));
  }, [pe, w, t, $e]), Ut = Q((O = !0, U = !1) => {
    if (gt.current || !Yt.current || (st.current = null, U && s === "morph" && (Z.current = !0), Yt.current = !1, x || S)) return;
    if (Nt.current) {
      Nt.current = !1;
      return;
    }
    const ke = Ge.current, Xe = E ? ke.toUpperCase() : ke, Qe = new Set(P), Be = $t.current === ke && !!Ot.current, Mt = o === "single" ? (() => {
      if (Be && Ot.current) {
        const Lt = Ot.current[0] ?? "";
        return Lt ? !w && !Qe.has(Lt) || !He(Lt) ? n : [Lt] : w ? [] : n;
      }
      const lt = Xe.trim();
      if (!lt) return w ? [] : n;
      const _t = hr(lt, t, i);
      return !w && !Qe.has(_t) || !He(_t) ? n : [_t];
    })() : (() => {
      if (Be && Ot.current) {
        const lt = Ot.current, _t = [...lt], Lt = en.current.trim();
        if (Lt) {
          const xn = hr(Lt, t, i);
          xn && _t.push(xn);
        }
        const pn = Array.from(new Set(_t.filter(Boolean)));
        let Dr = dn(pn, P);
        if (!w) {
          const xn = Dr.filter((hi) => Qe.has(hi));
          if (xn.length === 0 && Xe.trim() !== "" && pn.length > 0) return [...n];
          Dr = xn;
        }
        return ie(Dr, lt);
      }
      return ie(
        dn(
          ty(Xe, t, i, n, w),
          P
        ),
        n
      );
    })();
    $t.current = null, Ot.current = null, en.current = "", nt.current = Mt, ze(Mt), Ue(""), Te(!1), vn(Mt), O && !B.current && (J == null || J());
  }, [x, S, o, t, i, P, w, n, vn, J, s, ie, He, E]), at = Q((O) => {
    gt.current || (Te(O), O || Ut());
  }, [Ut]), In = Q(() => {
    if (gt.current) return;
    st.current = null, s === "morph" && te && (Z.current = !0), Nt.current = !0, Yt.current = !1;
    const O = Je(n);
    Ge.current = O, nt.current = [...n], ze([...n]), Ze(O), $t.current = O, Ot.current = [...n], en.current = "", Ue(""), Te(!1), he == null || he();
  }, [n, Je, he, s, te]);
  le(() => {
    var Xe;
    if (!te) return;
    const O = ((Xe = Ct.current) == null ? void 0 : Xe.ownerDocument) ?? document, U = O.defaultView;
    if (!U) return;
    const ke = (Qe) => {
      var lt, _t;
      if (Qe.key !== "Escape" || gt.current) return;
      const Be = O.activeElement, Mt = Qe.target;
      (lt = Be == null ? void 0 : Be.closest) != null && lt.call(Be, "[data-search-edit]") || (_t = Mt == null ? void 0 : Mt.closest) != null && _t.call(Mt, "[data-search-edit]") || (Qe.preventDefault(), Qe.stopImmediatePropagation(), In());
    };
    return U.addEventListener("keydown", ke, !0), () => U.removeEventListener("keydown", ke, !0);
  }, [te, In]);
  const Ko = Q((O) => {
    st.current = null;
    const U = dn(O, P), ke = Je(U);
    nt.current = U, Ge.current = ke, $t.current = ke, Ot.current = U, en.current = "", ze(U), Se.current = !0, Ze(ke);
  }, [P, Je]), Gt = Q((O) => {
    if (gt.current) return;
    st.current = null;
    const U = O.id;
    s === "morph" && (Z.current = !0), Yt.current = !1;
    const ke = ye(U);
    nt.current = [U], Ge.current = ke, $t.current = ke, Ot.current = [U], en.current = "", ze([U]), Ze(ke), Ue(""), Te(!1), vn([U]), B.current || J == null || J();
  }, [ye, vn, J, s]), ci = (O) => {
    var U, ke, Xe, Qe, Be, Mt;
    if (!gt.current) {
      if (O.key === "Escape") {
        O.preventDefault(), In();
        return;
      }
      if (O.key === "Tab") {
        if (Ne) {
          if (O.preventDefault(), o === "single" && te) {
            B.current = !0;
            const lt = (U = tt.current) == null ? void 0 : U.activateHighlighted();
            if (B.current = !1, lt) {
              Ne(je.current ?? void 0);
              return;
            }
          }
          te && Ut(!1, !0), Ne(je.current ?? void 0);
          return;
        }
        if (o === "single" && te) {
          B.current = !0;
          const lt = (ke = tt.current) == null ? void 0 : ke.activateHighlighted();
          if (B.current = !1, lt) {
            J == null || J();
            return;
          }
        }
        te && Ut(!1, !0), J == null || J();
        return;
      }
      if (z && O.key === "F2" && te) {
        O.preventDefault(), O.stopPropagation(), (Xe = tt.current) == null || Xe.focusEditHighlighted();
        return;
      }
      if (z && O.key === "Enter" && O.altKey) {
        if (tn(O)) {
          O.preventDefault();
          return;
        }
        if (te) {
          O.preventDefault(), O.stopPropagation(), (Qe = tt.current) == null || Qe.editHighlighted();
          return;
        }
      }
      if (O.key === "ArrowDown" || O.key === "ArrowUp") {
        if (O.preventDefault(), !te) {
          qe();
          return;
        }
        (Be = tt.current) == null || Be.moveHighlight(O.key === "ArrowDown" ? 1 : -1);
        return;
      }
      if (O.key === "Enter") {
        if (O.preventDefault(), O.stopPropagation(), tn(O) || te && ((Mt = tt.current) != null && Mt.activateHighlighted())) return;
        Ut(!0, !0);
        return;
      }
    }
  }, an = (O) => {
    var Xe, Qe;
    if (gt.current) return;
    st.current = null;
    const U = O.target.value, ke = Ge.current;
    if (o === "multiple" && Ot.current && $t.current === ke) {
      const Be = Ot.current, Mt = Je(Be), lt = E ? Mt.toUpperCase() : Mt, _t = E ? U.toUpperCase() : U, Lt = ry(_t, lt, Be, (pn) => hr(pn, t, i));
      if (Lt.usable) {
        const pn = ie(Lt.keys, Be);
        Ge.current = U, Ze(U), $t.current = U, Ot.current = pn, en.current = Lt.query, te || (Yt.current = !0, Nt.current = !1, Te(!0)), Xn(pn, nt.current) || (nt.current = pn, ze(pn), (Xe = tt.current) == null || Xe.setSelection(pn));
        return;
      }
    }
    if ($t.current = null, Ot.current = null, en.current = "", Ge.current = U, Ze(U), o === "single" && Ue(U), te || (Yt.current = !0, Nt.current = !1, Te(!0)), o === "multiple") {
      const Be = ie(
        dn(ny(E ? U.toUpperCase() : U, t, i), P),
        n
      );
      nt.current = Be, ze(Be), (Qe = tt.current) == null || Qe.setSelection(Be);
    }
  }, ui = (O) => {
    var ke, Xe;
    if (gt.current) return;
    const U = O == null ? void 0 : O.relatedTarget;
    if (!((ke = U == null ? void 0 : U.closest) != null && ke.call(U, "[data-search-edit]") || (Xe = U == null ? void 0 : U.closest) != null && Xe.call(U, "[data-search-edit-layer]")) && Yt.current) {
      if (Nt.current) {
        Nt.current = !1;
        return;
      }
      Ut();
    }
  }, bn = Q((O) => {
    const U = je.current ?? Oe.current, ke = U ? wi(U) : { next: [], prev: [] }, Xe = () => {
      var Be;
      if (o === "single" && te) {
        B.current = !0;
        const Mt = (Be = tt.current) == null ? void 0 : Be.activateHighlighted();
        return B.current = !1, !!Mt;
      }
      return !1;
    };
    if (Ne) {
      if (Xe()) {
        Ne(U ?? void 0);
        return;
      }
      te && Ut(!1, !0), Ne(U ?? void 0);
      return;
    }
    if (Xe()) {
      J == null || J();
      const Be = O ? ke.prev[0] : ke.next[0];
      Be == null || Be.focus();
      return;
    }
    te && Ut(!1, !0), J == null || J();
    const Qe = O ? ke.prev[0] : ke.next[0];
    Qe == null || Qe.focus();
  }, [o, te, Ne, Ut, J]), di = Q((O, U) => {
    const ke = X.get(O.id);
    if (!ke)
      return /* @__PURE__ */ A(Et, { children: [
        /* @__PURE__ */ p(Mo, { className: "h-3.5 w-3.5 shrink-0" }),
        /* @__PURE__ */ p("span", { className: "flex-1 truncate", children: O.label })
      ] });
    const Xe = !!g && (i === "label" ? se.has(ke.label.toLowerCase()) : g.has($e(ke))), Qe = (h == null ? void 0 : h(ke)) ?? ke.badge ?? null;
    return /* @__PURE__ */ A(Et, { children: [
      d ? /* @__PURE__ */ p(Et, { children: d(ke, U.checked) }) : /* @__PURE__ */ A(Et, { children: [
        ke.icon && /* @__PURE__ */ p("span", { className: "shrink-0 [&>svg]:h-3.5 [&>svg]:w-3.5", children: ke.icon }),
        /* @__PURE__ */ p("span", { className: "flex-1 truncate", children: ke.label }),
        Qe && /* @__PURE__ */ p("span", { className: "shrink-0 text-[10px] text-[color:var(--ui-text-faint)]", children: Qe }),
        m == null ? void 0 : m(ke)
      ] }),
      Xe && /* @__PURE__ */ p("span", { className: "shrink-0 inline-flex", title: v, "aria-label": v, children: /* @__PURE__ */ p(nd, { className: "h-3.5 w-3.5 text-amber-500" }) })
    ] });
  }, [X, g, se, i, $e, h, d, m, v]), Tr = /* @__PURE__ */ p(
    xu,
    {
      ref: tt,
      mode: "inline",
      hideTrigger: !0,
      open: te,
      onOpenChange: at,
      anchorRef: s === "morph" ? Fe : Ct,
      items: Vn,
      groups: r,
      query: jt,
      onSelect: Gt,
      closeOnSelect: o === "single",
      selectedId: o === "single" && Ke[0] !== void 0 ? hr(Ke[0], t, i) : void 0,
      multiple: o === "multiple" ? {
        selectedIds: Ke,
        mode: "live",
        onDraftChange: Ko,
        onToggle: ar,
        onCommit: sy,
        max: V,
        disabledIds: we,
        indicator: me,
        groupToken: Ae
      } : void 0,
      openOnFocus: !1,
      autoFocus: !1,
      highlightOnOpen: o === "single",
      browseAll: r.length === 0,
      browseExpanded: r.length > 0 && (Me ?? "open") === "open",
      expandableGroups: r.length > 0 && Me === "accordion",
      groupExpandMode: "single",
      renderItem: di,
      editRecord: z ? (O) => {
        const U = X.get(O.id);
        return U ? f(U) : void 0;
      } : void 0,
      onEditPendingChange: xt,
      onEditExitTab: bn,
      emptyTitle: H ? "Searching…" : oe,
      emptyHint: H ? "Fetching matching records." : I,
      theme: et,
      panelWidth: W,
      panelMinWidth: K,
      keepAllRows: ce,
      maxMenuHeight: ue,
      portalTarget: j
    }
  ), ln = s === "chip", Ar = s === "wrap", On = !ln && !Ar && ee, fi = !te && !_e, Rr = te ? Le : _e, Fn = {
    ref: je,
    /* Chip: the INPUT holds the committed keys (cast reads "1") while the
       overlay renders the resolved face ("1. GEORGE") — the old
       EntityDropdown's transparent-input contract. */
    value: te ? Le : ln ? n.join(", ") : _e,
    disabled: S,
    readOnly: C,
    placeholder: "",
    onFocus: qe,
    onClick: qe,
    onChange: an,
    onBlur: ui,
    onKeyDown: ci,
    autoComplete: "off",
    spellCheck: !1,
    ...z ? { "aria-keyshortcuts": "Alt+Enter F2" } : {}
  }, En = G(5, 7, be), Yn = G(9, 12, be), Ir = G(12, 14, be);
  if (s === "button") {
    const O = (Qe) => ci(Qe), U = te ? Ke : n, ke = il(U, t, i, a, l), Xe = !ke;
    return /* @__PURE__ */ A(
      "div",
      {
        ref: Ct,
        "data-picker-field": !0,
        className: `relative ${$}`,
        style: R,
        onMouseDown: (Qe) => Qe.stopPropagation(),
        onContextMenu: (Qe) => {
          Qe.preventDefault(), Qe.stopPropagation();
        },
        children: [
          u ? /* @__PURE__ */ p("span", { className: "pointer-events-none flex w-full min-w-0 items-center", children: u({ values: [...U], items: t, display: ke, open: te, toggle: qe }) }) : /* @__PURE__ */ A(
            zt,
            {
              ref: Oe,
              variant: "outline",
              theme: et === "dark" ? "dark" : "light",
              disabled: S,
              onClick: x ? void 0 : () => te ? Ut() : qe(),
              onKeyDown: O,
              "data-search-trigger": !0,
              "data-state": te ? "open" : "closed",
              "aria-haspopup": "listbox",
              "aria-expanded": te && !or,
              className: "w-full justify-between gap-2",
              children: [
                a === "chips" && U.length > 0 ? /* @__PURE__ */ p("span", { className: "flex min-w-0 flex-1 flex-wrap items-center gap-1 overflow-hidden", children: U.map((Qe) => /* @__PURE__ */ p(
                  "span",
                  {
                    className: "inline-flex items-center rounded border border-[color:var(--ui-border)] bg-[var(--ui-card-bg)] px-1.5 py-0.5 text-[10px] text-[color:var(--ui-text)]",
                    children: ye(Qe)
                  },
                  Qe
                )) }) : /* @__PURE__ */ p("span", { className: `min-w-0 flex-1 truncate text-left ${Xe ? "italic text-[color:var(--ui-text-faint)]" : ""}`, children: ke || y }),
                /* @__PURE__ */ p(An, { className: "h-3 w-3 shrink-0 text-[color:var(--ui-text-faint)]" })
              ]
            }
          ),
          Tr
        ]
      }
    );
  }
  if (s === "morph")
    return /* @__PURE__ */ p(
      na,
      {
        expanded: te,
        collapsedWidth: Ie,
        expandedWidth: L,
        rootRef: Ct,
        "data-picker-field": !0,
        className: $,
        style: R,
        trigger: u ? u({ values: [...n], items: t, display: _e, open: te, toggle: qe }) : (
          /* The collapsed face IS the chip: one trigger recipe for both
             faces, so a morph picker matches every other value field. */
          /* @__PURE__ */ A(
            "button",
            {
              type: "button",
              disabled: S,
              tabIndex: te ? -1 : 0,
              onClick: qe,
              className: "ui-press flex w-full cursor-pointer select-none items-center justify-between gap-2 rounded-[var(--ui-radius-btn)] border border-[color:var(--ui-border-strong)] bg-[var(--ui-panel-bg)] text-left outline-none transition-colors hover:border-[color:var(--ui-input-focus-border)] disabled:cursor-default disabled:opacity-50",
              style: { padding: `${En}px ${Yn}px`, fontSize: Ir },
              children: [
                /* @__PURE__ */ p("span", { className: `min-w-0 flex-1 truncate ${fi ? "italic text-[color:var(--ui-text-muted)]" : ""}`, children: _e || y }),
                /* @__PURE__ */ p(An, { className: "pointer-events-none h-3 w-3 shrink-0 text-[color:var(--ui-text-faint)]" })
              ]
            }
          )
        ),
        field: /* @__PURE__ */ A("div", { ref: Fe, className: "relative h-full", children: [
          /* @__PURE__ */ p(
            "input",
            {
              ...Fn,
              tabIndex: te ? 0 : -1,
              className: `${rr("sm")} h-full w-full`
            }
          ),
          Tr
        ] })
      }
    );
  const Un = ln ? G(5, 7, be) : 0, Bn = ln ? G(9, 12, be) : 0;
  return x ? /* @__PURE__ */ p(
    "div",
    {
      ref: Ct,
      "data-picker-field": !0,
      className: `relative ${ln ? "flex w-full items-center gap-1.5 rounded border border-[color:var(--ui-border-strong)] bg-[var(--ui-panel-bg)] text-left" : Ar ? "min-h-[1lh] w-full pb-[1lh]" : "h-[1lh] w-full"} ${$}`,
      style: ln ? { padding: `${Un}px ${Bn}px`, fontSize: G(12, 14, be), ...R } : R,
      children: /* @__PURE__ */ p(
        "input",
        {
          readOnly: !0,
          tabIndex: -1,
          value: _e,
          className: ln ? "w-full min-w-0 bg-transparent outline-none" : "absolute inset-0 h-full w-full bg-transparent text-inherit outline-none",
          style: { color: "inherit", caretColor: "transparent" }
        }
      )
    }
  ) : /* @__PURE__ */ A(
    "div",
    {
      ref: Ct,
      "data-picker-field": !0,
      className: `relative ${ln ? "ui-press flex w-full items-center gap-1.5 rounded-[var(--ui-radius-btn)] border border-[color:var(--ui-border-strong)] bg-[var(--ui-panel-bg)] text-left outline-none focus-within:border-[color:var(--ui-input-focus-border)]" : Ar ? "flex min-h-[1lh] w-full" : On ? "w-max max-w-[400px] min-w-[72px]" : "h-[1lh] w-full"} ${$}`,
      style: ln ? { padding: `${Un}px ${Bn}px`, fontSize: Ir, ...R } : R,
      onMouseDown: (O) => O.stopPropagation(),
      onContextMenu: (O) => {
        O.preventDefault(), O.stopPropagation();
      },
      onAuxClick: qe,
      children: [
        ln && u ? /* @__PURE__ */ p("span", { className: "pointer-events-none flex min-w-0 flex-1 items-center", children: u({ values: [...n], items: t, display: _e, open: te, toggle: qe }) }) : Ar ? (
          /* Wrapped cell editor (RM-454): the visible text, hidden sizing mirror
             and transparent textarea share ONE grid cell / content box, font,
             line-height, padding and wrapping. The old absolute textarea used the
             root's padding box with default textarea metrics, so the painted
             text and caret sat in different boxes and clicked lines missed. */
          /* @__PURE__ */ A("span", { className: "relative grid min-h-[1lh] w-full flex-1 ui-touch-editable leading-relaxed", children: [
            /* @__PURE__ */ p("span", { "aria-hidden": "true", className: "invisible col-start-1 row-start-1 block whitespace-pre-wrap break-words pb-[1lh]", children: `${Rr || y}​` }),
            /* @__PURE__ */ p(
              "span",
              {
                className: `pointer-events-none col-start-1 row-start-1 block whitespace-pre-wrap break-words pb-[1lh] ${fi ? "italic text-[color:var(--ui-text-muted)]" : ""}`,
                children: Rr || y
              }
            ),
            /* @__PURE__ */ p(
              "textarea",
              {
                ...Fn,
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
        ) : /* @__PURE__ */ A(Et, { children: [
          a === "chips" && !te ? /* @__PURE__ */ A("span", { className: "flex min-w-0 flex-1 flex-wrap items-center gap-1", children: [
            n.map((O) => /* @__PURE__ */ p(
              "span",
              {
                className: "inline-flex items-center rounded border border-[color:var(--ui-border)] bg-[var(--ui-card-bg)] px-1.5 py-0.5 text-[10px] text-[color:var(--ui-text)]",
                children: ye(O)
              },
              O
            )),
            n.length === 0 && /* @__PURE__ */ p("span", { className: "italic text-[color:var(--ui-text-muted)]", children: y })
          ] }) : /* @__PURE__ */ p(
            "span",
            {
              className: `pointer-events-none text-left ui-touch-editable ${ln ? "min-w-0 flex-1 truncate" : "absolute inset-y-0 inset-x-0 flex items-center truncate whitespace-nowrap"} ${fi ? "italic text-[color:var(--ui-text-muted)]" : ""}`,
              children: Rr || y
            }
          ),
          /* @__PURE__ */ p(
            "input",
            {
              ...Fn,
              className: On ? "block w-full bg-transparent text-transparent outline-none ui-touch-editable" : "absolute inset-0 h-full w-full bg-transparent text-transparent outline-none ui-touch-editable",
              style: On ? { fieldSizing: "content", width: "auto", minWidth: 72, maxWidth: 400, caretColor: "#2563eb", color: "transparent" } : ln ? { caretColor: "#2563eb", color: "transparent", paddingLeft: Bn, paddingRight: Bn + 16 } : { caretColor: "#2563eb", color: "transparent" }
            }
          )
        ] }),
        ln && /* @__PURE__ */ p(An, { className: "pointer-events-none h-3 w-3 shrink-0 text-[color:var(--ui-text-faint)]" }),
        Tr
      ]
    }
  );
}
const un = "all", ri = "All columns", ra = 1, ay = "glide-column-view:v1";
function ia(n) {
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
function ii(n) {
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
function No(n) {
  return {
    mode: n.mode,
    order: [...n.order],
    visible: n.visible ? [...n.visible] : null,
    frozen: [...n.frozen],
    ...n.widths ? { widths: { ...n.widths } } : {}
  };
}
function ol(n) {
  const e = ia(n);
  if (!e.some((i) => i.defaultVisible === !1 && !i.locked))
    return { mode: "all", order: [], visible: null, frozen: [] };
  const r = e.filter((i) => i.locked || i.defaultVisible !== !1).map((i) => i.key);
  return r.length === 0 ? { mode: "all", order: [], visible: null, frozen: [] } : { mode: "custom", order: e.map((i) => i.key), visible: r, frozen: [] };
}
function Nn(n, e, t) {
  const r = ia(n), i = new Map(r.map((w) => [w.key, w])), o = r.map((w) => w.key), s = new Set(o), a = r.filter((w) => w.locked).map((w) => w.key), l = new Set(a), c = new Set(r.filter((w) => w.identity && !w.locked).map((w) => w.key)), u = e ?? (t == null ? void 0 : t.defaultLayout) ?? ol(r), d = (w, D, $, R, W) => {
    const K = o.filter((ee) => !l.has(ee)), ne = K.filter((ee) => R.includes(ee) && c.has(ee)), ce = K.filter((ee) => !ne.includes(ee)), ue = [...a, ...ne, ...ce], j = [...ue];
    return sl(
      r,
      i,
      a,
      c,
      j,
      ue,
      ne,
      { mode: w, order: [], visible: null, frozen: ne, ...W ? { widths: W } : {} }
    );
  };
  if (!u || u.mode !== "custom") {
    const w = Array.isArray(u == null ? void 0 : u.frozen) ? u.frozen.filter(($) => typeof $ == "string") : [], D = ii(u == null ? void 0 : u.widths);
    return d("all", [], null, w, D);
  }
  const f = Array.isArray(u.order) ? u.order.filter((w) => typeof w == "string") : [], h = Array.isArray(u.visible) ? u.visible.filter((w) => typeof w == "string") : [], m = Array.isArray(u.frozen) ? u.frozen.filter((w) => typeof w == "string") : [], g = ii(u.widths), v = /* @__PURE__ */ new Set([...f, ...h]), y = [], x = /* @__PURE__ */ new Set();
  for (const w of f)
    s.has(w) && !x.has(w) && (y.push(w), x.add(w));
  for (const w of h)
    s.has(w) && !x.has(w) && (y.push(w), x.add(w));
  for (const w of o)
    x.has(w) || (y.push(w), x.add(w), v.has(w) || v.add(w));
  const C = /* @__PURE__ */ new Set();
  for (const w of h) s.has(w) && C.add(w);
  for (const w of a) C.add(w);
  if (C.size === 0)
    return Nn(r, ol(r));
  const S = /* @__PURE__ */ new Set();
  for (const w of m)
    c.has(w) && C.has(w) && S.add(w);
  const N = ly(y, a, C, S, c), M = N.filter((w) => C.has(w)), F = N.filter((w) => S.has(w) && C.has(w) && !l.has(w)), E = N;
  return sl(
    r,
    i,
    a,
    c,
    M,
    E,
    F,
    {
      mode: "custom",
      order: E,
      visible: M,
      frozen: F,
      ...g ? { widths: g } : {}
    }
  );
}
function ly(n, e, t, r, i) {
  const o = e.filter((d) => t.has(d)), s = new Set(o), a = n.filter((d) => r.has(d) && i.has(d) && t.has(d) && !s.has(d)), l = new Set(a);
  for (const d of r)
    i.has(d) && t.has(d) && !s.has(d) && !l.has(d) && (a.push(d), l.add(d));
  const c = /* @__PURE__ */ new Set([...o, ...a]), u = n.filter((d) => !c.has(d));
  return [...o, ...a, ...u];
}
function sl(n, e, t, r, i, o, s, a) {
  const l = new Set(i), c = new Set(s), u = new Set(t), d = o.map((y, x) => {
    const C = e.get(y);
    return C ? {
      spec: C,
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
function gb(n, e) {
  const t = ii(e);
  return {
    mode: "custom",
    order: n.layout.mode === "custom" && n.layout.order.length > 0 ? [...n.layout.order] : n.ordered.map((r) => r.spec.key),
    visible: [...n.visibleKeys],
    frozen: [...n.frozenKeys],
    ...t ? { widths: t } : {}
  };
}
function Fi(n, e, t, r, i) {
  return Nn(n, {
    mode: "custom",
    order: e,
    visible: t,
    frozen: r,
    ...i ? { widths: i } : {}
  }).layout;
}
function Bi(n) {
  return n.layout.mode === "custom" && n.layout.order.length > 0 ? [...n.layout.order] : n.ordered.map((e) => e.spec.key);
}
function yb(n, e, t, r) {
  const i = Nn(e, n), o = i.ordered.find((u) => u.spec.key === t);
  if (!o) return i.layout;
  if (o.spec.locked && r !== !0) return n ?? i.layout;
  const s = r ?? !o.visible;
  if (s === o.visible || !s && i.visibleKeys.length <= 1) return n ?? i.layout;
  const a = new Set(i.visibleKeys);
  s ? a.add(t) : a.delete(t);
  const l = Bi(i), c = l.filter((u) => a.has(u));
  return Fi(e, l, c, i.frozenKeys, n == null ? void 0 : n.widths);
}
function vb(n, e, t) {
  const r = Nn(e, n), i = new Set(t), o = new Set(r.visibleKeys);
  let s = !1;
  for (const c of r.ordered)
    c.spec.locked || !c.visible && i.has(c.spec.key) && (o.add(c.spec.key), s = !0);
  if (!s) return n ?? r.layout;
  const a = Bi(r), l = a.filter((c) => o.has(c));
  return Fi(e, a, l, r.frozenKeys, n == null ? void 0 : n.widths);
}
function cy(n, e) {
  const t = Nn(e, n);
  return Nn(e, {
    mode: "all",
    order: [],
    visible: null,
    frozen: [...t.frozenKeys],
    ...n != null && n.widths ? { widths: n.widths } : {}
  }).layout;
}
function uy(n) {
  const e = new Set(n.lockedKeys), t = new Set(n.frozenKeys), r = [], i = [], o = [];
  for (const a of n.ordered) {
    const l = a.spec.key;
    e.has(l) ? r.push(a) : t.has(l) ? i.push(a) : o.push(a);
  }
  const s = [];
  return r.length > 0 && s.push({ zone: "locked", label: "Always", columns: r }), i.length > 0 && s.push({ zone: "frozen", label: "Frozen", columns: i }), o.length > 0 && s.push({ zone: "rest", label: "Columns", columns: o }), s;
}
function Ai(n, e) {
  return n.ordered.find((r) => r.spec.key === e) ? n.lockedKeys.includes(e) ? "locked" : n.frozenKeys.includes(e) ? "frozen" : "rest" : null;
}
function oi(n, e) {
  const t = Ai(n, e);
  if (!t) return [];
  if (t === "locked") return [...n.lockedKeys];
  const r = new Set(n.lockedKeys), i = new Set(n.frozenKeys), o = Bi(n);
  return t === "frozen" ? o.filter((s) => i.has(s)) : o.filter((s) => !r.has(s) && !i.has(s));
}
function dy(n, e, t) {
  if (!e || !t || e === t) return -1;
  const r = Ai(n, e), i = Ai(n, t);
  if (!r || r !== i || r === "locked") return -1;
  const o = oi(n, e), s = o.indexOf(e), a = o.indexOf(t);
  return s < 0 || a < 0 || s === a ? -1 : a;
}
function fy(n, e, t) {
  const r = oi(n, e), i = r.indexOf(e);
  return i < 0 || t < 0 || t >= r.length || i === t ? 0 : t > i ? 1 : -1;
}
function hy(n, e, t, r) {
  const i = Nn(e, n);
  if (!t || !r || t === r) return n ?? i.layout;
  const o = Ai(i, t), s = Ai(i, r);
  if (!o || o !== s || o === "locked") return n ?? i.layout;
  const a = oi(i, t), l = a.indexOf(t), c = a.indexOf(r);
  if (l < 0 || c < 0 || l === c) return n ?? i.layout;
  const u = [...a];
  u.splice(l, 1), u.splice(c, 0, t);
  const d = new Set(i.lockedKeys), f = new Set(i.frozenKeys);
  let h = 0;
  const m = Bi(i).map((y) => (o === "frozen" ? f.has(y) : !d.has(y) && !f.has(y)) ? u[h++] : y), g = new Set(i.visibleKeys), v = m.filter((y) => g.has(y));
  return Fi(e, m, v, i.frozenKeys, n == null ? void 0 : n.widths);
}
function bb(n, e, t, r) {
  const i = Nn(e, n), o = i.ordered.find((c) => c.spec.key === t);
  if (!o || o.spec.locked) return n ?? i.layout;
  const s = oi(i, t), a = s.indexOf(t), l = a + r;
  return a < 0 || l < 0 || l >= s.length ? n ?? i.layout : hy(n, e, t, s[l]);
}
function xb(n, e, t, r) {
  const i = Nn(e, n), o = i.ordered.find((l) => l.spec.key === t);
  if (!o || !o.spec.identity || o.spec.locked || !o.visible || o.frozen === r) return n ?? i.layout;
  const s = new Set(i.frozenKeys);
  r ? s.add(t) : s.delete(t);
  const a = Bi(i);
  return Fi(e, a, i.visibleKeys, [...s], n == null ? void 0 : n.widths);
}
function wb(n, e) {
  const t = Nn(e, n), r = ia(e).map((s) => s.key), i = new Set(t.visibleKeys), o = r.filter((s) => i.has(s));
  return Fi(e, r, o, t.frozenKeys, n == null ? void 0 : n.widths);
}
function py() {
  return {
    id: un,
    name: ri,
    builtin: !0,
    layout: { mode: "all", order: [], visible: null, frozen: [] }
  };
}
function my(n) {
  return [py(), ...n.presets.map((e) => ({ ...e, layout: No(e.layout) }))];
}
function gy(n) {
  return my({ presets: [...n] });
}
let al = 0;
function yy(n) {
  const e = new Set(n.presets.map((r) => r.id));
  let t;
  do
    al += 1, t = `preset-${Date.now().toString(36)}-${al.toString(36)}`;
  while (e.has(t));
  return t;
}
function vy(n, e, t = {}) {
  const r = n.trim();
  if (!r) return "Enter a preset name.";
  const i = r.toLowerCase();
  if (i === ri.toLowerCase())
    return `“${ri}” is reserved for the built-in view.`;
  if (!t.allowExistingUpdate) {
    const o = e.find((s) => s.id !== t.excludeId && s.name.trim().toLowerCase() === i);
    if (o) return `A preset named “${o.name}” already exists.`;
  }
  return null;
}
function kb(n, e, t, r) {
  const i = e.trim();
  if (!i || i.toLowerCase() === ri.toLowerCase())
    return { store: n, preset: null };
  const o = i.toLowerCase(), s = n.presets.find((u) => u.name.trim().toLowerCase() === o), l = {
    id: (s == null ? void 0 : s.id) ?? (r && r !== un && !n.presets.some((u) => u.id === r) ? r : yy(n)),
    name: i,
    layout: No(t)
  }, c = s ? n.presets.map((u) => u.id === s.id ? l : u) : [...n.presets, l];
  return { store: { ...n, presets: c }, preset: l };
}
function Sb(n, e, t) {
  const r = t.trim();
  if (!r || e === un || r.toLowerCase() === ri.toLowerCase()) return n;
  const i = n.presets.find((s) => s.id === e);
  if (!i) return n;
  const o = r.toLowerCase();
  return n.presets.some((s) => s.id !== e && s.name.trim().toLowerCase() === o) || i.name === r ? n : { ...n, presets: n.presets.map((s) => s.id === e ? { ...s, name: r } : s) };
}
function Cb(n, e) {
  return e === un || !n.presets.some((t) => t.id === e) ? n : {
    ...n,
    presets: n.presets.filter((t) => t.id !== e),
    activePresetId: n.activePresetId === e ? null : n.activePresetId
  };
}
function Nb(n, e, t) {
  if (e === un) {
    const o = cy(n.layout, t);
    return { ...n, layout: ll(o), activePresetId: un };
  }
  const r = n.presets.find((o) => o.id === e);
  if (!r) return n;
  const i = Nn(t, r.layout).layout;
  return { ...n, layout: ll(i), activePresetId: e };
}
function ll(n) {
  const { widths: e, ...t } = n;
  return t;
}
function by(n) {
  if (!n || n.builtin) return;
  const e = ii(n.layout.widths);
  return e ? { ...e } : void 0;
}
function xy(n, e) {
  if (!n && !e) return !0;
  if (!n || !e) return !1;
  const t = Object.keys(n), r = Object.keys(e);
  if (t.length !== r.length) return !1;
  for (const i of t) if (n[i] !== e[i]) return !1;
  return !0;
}
function cl(n) {
  return JSON.stringify({
    mode: n.mode,
    order: n.mode === "all" ? [] : n.order,
    visible: n.mode === "all" ? null : n.visible,
    frozen: n.frozen
  });
}
function Mb(n, e, t, r) {
  const i = n.layout;
  if (i.mode === "all") return un;
  const o = cl(i), s = ii(r);
  for (const a of e) {
    if (a.builtin || a.id === un) continue;
    const l = Nn(t, a.layout).layout;
    if (l.mode === "custom" && cl(l) === o && xy(by(a), s))
      return a.id;
  }
  return null;
}
function wy(n, e) {
  const t = e.trim().toLowerCase();
  return t ? n.filter((r) => `${r.label} ${r.group ?? ""} ${r.key} ${r.description ?? ""}`.toLowerCase().includes(t)) : [...n];
}
function Eb(n) {
  var r;
  const e = [], t = /* @__PURE__ */ new Map();
  for (const i of n) {
    const o = ((r = i.group) == null ? void 0 : r.trim()) || "Columns";
    let s = t.get(o);
    s || (s = { group: o, columns: [] }, t.set(o, s), e.push(s)), s.columns.push(i);
  }
  return e;
}
const ks = () => ({
  version: ra,
  layout: null,
  activePresetId: null,
  presets: []
});
function Tb() {
  return ks();
}
function ul(n) {
  if (!n || typeof n != "object" || Array.isArray(n)) return null;
  const e = n, t = e.mode === "all" || e.mode === "custom" ? e.mode : null;
  if (!t) return null;
  const r = (l) => Array.isArray(l) ? l.filter((c) => typeof c == "string" && c.length > 0) : [], i = t === "all" ? [] : r(e.order), o = t === "all" ? null : r(e.visible), s = r(e.frozen), a = ii(e.widths);
  return t === "custom" && !Array.isArray(e.visible) ? null : {
    mode: t,
    order: i,
    visible: o,
    frozen: s,
    ...a ? { widths: a } : {}
  };
}
function Ab(n) {
  let e = n;
  if (typeof n == "string")
    try {
      e = JSON.parse(n);
    } catch {
      return ks();
    }
  if (!e || typeof e != "object" || Array.isArray(e)) return ks();
  const t = e, r = ul(t.layout), i = [], o = /* @__PURE__ */ new Set([un]);
  if (Array.isArray(t.presets))
    for (const l of t.presets) {
      if (!l || typeof l != "object") continue;
      const c = l;
      if (typeof c.id != "string" || !c.id || o.has(c.id) || typeof c.name != "string" || !c.name.trim() || c.name.trim().toLowerCase() === ri.toLowerCase()) continue;
      const u = ul(c.layout);
      u && (o.add(c.id), i.push({ id: c.id, name: c.name.trim(), layout: u }));
    }
  const s = t.activePresetId, a = typeof s == "string" && (s === un || i.some((l) => l.id === s)) ? s : null;
  return { version: ra, layout: r, activePresetId: a, presets: i };
}
function Rb(n) {
  const e = {
    version: ra,
    layout: n.layout ? No(n.layout) : null,
    activePresetId: n.activePresetId ?? null,
    presets: n.presets.map((t) => ({ id: t.id, name: t.name, layout: No(t.layout) }))
  };
  return JSON.stringify(e);
}
function Ib(n) {
  var o, s;
  const e = (a) => encodeURIComponent(a || ""), t = e(((o = n.userId) == null ? void 0 : o.trim()) || "local"), r = e(((s = n.projectId) == null ? void 0 : s.trim()) || "none"), i = e(n.gridKey.trim());
  return `${ay}:${t}:${r}:${i}`;
}
function Db(n, e, t) {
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
function $b(n) {
  return (n == null ? void 0 : n.selectable) !== !1;
}
function Lb(n, e) {
  return { ...n, selectable: e };
}
function ky({
  model: n,
  query: e,
  onQueryChange: t
}) {
  const { resolved: r, moveColumn: i, reorderColumn: o } = n, s = k(null), a = Ye(() => new Set(r.lockedKeys), [r.lockedKeys]), l = Ye(() => new Set(r.frozenKeys), [r.frozenKeys]), c = r.visibleKeys.length, u = r.hiddenCount, d = Ye(() => uy(r), [r]), f = Ye(() => {
    if (!e.trim()) return d;
    const w = new Set(
      wy(r.ordered.map((D) => D.spec), e).map((D) => D.key)
    );
    return d.map((D) => ({ ...D, columns: D.columns.filter(($) => w.has($.spec.key)) })).filter((D) => D.columns.length > 0);
  }, [d, r.ordered, e]), h = Q((E, w) => {
    if (a.has(E)) return !1;
    const D = oi(r, E), $ = D.indexOf(E), R = $ + w;
    return $ >= 0 && R >= 0 && R < D.length;
  }, [a, r]), m = k(/* @__PURE__ */ new Map()), g = k(/* @__PURE__ */ new Map()), v = Q((E) => m.current.get(E) ?? null, []), [y, x] = re(null), C = Q((E, w) => {
    if (o) {
      o(E, w);
      return;
    }
    const D = dy(r, E, w);
    D < 0 || x({ key: E, targetIndex: D, lastLayout: null, lastIndex: null });
  }, [o, r]);
  le(() => {
    if (!y || y.lastLayout === r.layout) return;
    const w = oi(r, y.key).indexOf(y.key);
    if (w < 0) {
      x(null);
      return;
    }
    if (y.lastIndex !== null && w === y.lastIndex) {
      x(null);
      return;
    }
    const D = fy(r, y.key, y.targetIndex);
    if (D === 0) {
      x(null);
      return;
    }
    x({ ...y, lastLayout: r.layout, lastIndex: w }), i(y.key, D);
  }, [y, r, i]);
  const [S, N] = re(null);
  le(() => {
    if (!S) return;
    const E = g.current.get(S);
    if (!E) {
      N(null);
      return;
    }
    E.focus({ preventScroll: !0 }), N(null);
  }, [S, r.visibleKeys]);
  const M = Ye(() => f.flatMap(
    (E) => E.columns.map((w) => ({
      key: w.spec.key,
      zone: E.zone,
      draggable: !a.has(w.spec.key)
    }))
  ), [f, a]), F = Wg({
    rows: M,
    rowElement: v,
    onReorder: C
  });
  return /* @__PURE__ */ A("div", { className: "space-y-3", "data-glide-column-panel": !0, children: [
    /* @__PURE__ */ A("div", { className: "flex flex-wrap items-center gap-2", children: [
      /* @__PURE__ */ A("div", { className: "relative min-w-[180px] flex-1", children: [
        /* @__PURE__ */ p(xi, { className: "pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[color:var(--ui-text-faint)]", "aria-hidden": !0 }),
        /* @__PURE__ */ p(
          "input",
          {
            ref: s,
            type: "text",
            inputMode: "search",
            value: e,
            onChange: (E) => t(E.target.value),
            placeholder: "Search columns, groups…",
            "aria-label": "Search columns",
            className: `w-full pl-8 pr-8 ${rr("sm")}`,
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
              t(""), (E = s.current) == null || E.focus();
            },
            className: "absolute right-2 top-1/2 -translate-y-1/2 rounded p-0.5 text-[color:var(--ui-text-faint)] hover:text-[color:var(--ui-text-strong)] cursor-pointer",
            children: /* @__PURE__ */ p(Cr, { className: "w-3.5 h-3.5", "aria-hidden": !0 })
          }
        )
      ] }),
      /* @__PURE__ */ A("div", { className: "flex flex-wrap items-center gap-1", "data-glide-reset-actions": !0, children: [
        /* @__PURE__ */ p(
          zt,
          {
            variant: "subtle",
            size: "minimal",
            onClick: () => n.showAll(),
            disabled: u === 0 && r.layout.mode === "all",
            icon: /* @__PURE__ */ p(oo, { className: "w-3.5 h-3.5 shrink-0", "aria-hidden": !0 }),
            children: "Show all columns"
          }
        ),
        /* @__PURE__ */ p(
          zt,
          {
            variant: "subtle",
            size: "minimal",
            onClick: () => n.resetOrder(),
            icon: /* @__PURE__ */ p(Qr, { className: "w-3.5 h-3.5 shrink-0", "aria-hidden": !0 }),
            children: "Reset order"
          }
        ),
        n.canResetWidths && /* @__PURE__ */ p(
          zt,
          {
            variant: "subtle",
            size: "minimal",
            onClick: () => n.resetWidths(),
            icon: /* @__PURE__ */ p(Qr, { className: "w-3.5 h-3.5 shrink-0", "aria-hidden": !0 }),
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
        children: f.length === 0 ? /* @__PURE__ */ p("p", { className: "px-3 py-6 text-center text-xs text-[color:var(--ui-text-muted)]", "data-glide-column-search-empty": !0, children: e.trim() ? `No columns match “${e.trim()}”.` : "No columns." }) : f.map((E) => /* @__PURE__ */ A(St.Fragment, { children: [
          /* @__PURE__ */ p(
            "div",
            {
              "data-glide-zone": E.zone,
              className: "bg-[var(--ui-card-band)] px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-[color:var(--ui-text-faint)]",
              children: E.label
            }
          ),
          E.columns.map((w) => {
            const D = w.spec.key, $ = w.spec.label, R = w.visible, W = a.has(D), K = l.has(D), ne = R && c <= 1, ce = F.draggingKey === D;
            return /* @__PURE__ */ A(
              "div",
              {
                ref: (ue) => {
                  ue ? m.current.set(D, ue) : m.current.delete(D);
                },
                "data-glide-order-row": D,
                "data-glide-column-row": D,
                "data-column-zone": E.zone,
                "data-column-visible": R ? "true" : "false",
                "data-dragging": ce ? "true" : void 0,
                "data-drop-target": F.draggingKey && F.overKey === D ? "true" : void 0,
                style: F.rowStyle(D),
                className: `flex items-center gap-2 px-2.5 py-1.5 text-xs hover:bg-[var(--ui-item-hover-bg)] ${ce ? "z-30 opacity-80 shadow-lg bg-[var(--ui-card-bg)]" : R ? "" : "opacity-60"}`,
                children: [
                  W ? /* @__PURE__ */ p("span", { className: "w-6 shrink-0", "aria-hidden": !0 }) : /* @__PURE__ */ p(
                    Hg,
                    {
                      ref: (ue) => {
                        ue ? g.current.set(D, ue) : g.current.delete(D);
                      },
                      label: $,
                      ...F.gripProps(D),
                      onKeyDown: (ue) => {
                        if (ue.key !== "ArrowUp" && ue.key !== "ArrowDown") return;
                        ue.preventDefault(), ue.stopPropagation();
                        const j = ue.key === "ArrowUp" ? -1 : 1;
                        h(D, j) && (i(D, j), N(D));
                      }
                    }
                  ),
                  W ? /* @__PURE__ */ A("span", { className: "flex min-w-0 flex-1 items-center gap-1.5 font-medium text-[color:var(--ui-text-strong)]", children: [
                    /* @__PURE__ */ p("span", { className: "truncate", title: $, children: $ }),
                    w.spec.group && /* @__PURE__ */ p("span", { className: "shrink-0 text-[10px] font-normal text-[color:var(--ui-text-faint)]", children: w.spec.group })
                  ] }) : /* @__PURE__ */ p(
                    _l,
                    {
                      variant: "plain",
                      checked: R,
                      disabled: ne,
                      onChange: (ue) => n.toggleColumn(D, ue),
                      label: /* @__PURE__ */ A("span", { className: "flex min-w-0 items-center gap-1.5", children: [
                        /* @__PURE__ */ p("span", { className: `truncate ${R ? "text-[color:var(--ui-text-strong)]" : "text-[color:var(--ui-text-muted)]"}`, title: $, children: $ }),
                        w.spec.group && /* @__PURE__ */ p("span", { className: "shrink-0 text-[10px] font-normal text-[color:var(--ui-text-faint)]", children: w.spec.group }),
                        !R && /* @__PURE__ */ p("span", { className: "shrink-0 rounded border border-[color:var(--ui-border)] px-1 py-0.5 text-[9px] uppercase tracking-wide text-[color:var(--ui-text-faint)]", children: "Hidden" })
                      ] }),
                      labelClassName: "min-w-0 flex-1 text-left",
                      className: "min-w-0 flex-1"
                    }
                  ),
                  W ? /* @__PURE__ */ A("span", { className: "inline-flex shrink-0 items-center gap-1 text-[10px] text-[color:var(--ui-text-faint)]", children: [
                    /* @__PURE__ */ p(rd, { className: "w-3 h-3", "aria-hidden": !0 }),
                    " Pinned"
                  ] }) : w.spec.identity && /* @__PURE__ */ p(
                    zt,
                    {
                      variant: "subtle",
                      size: "minimal",
                      iconOnly: !0,
                      active: K,
                      disabled: !R,
                      onClick: () => n.setFrozen(D, !K),
                      "aria-label": K ? `Unfreeze ${$}` : `Freeze ${$}`,
                      title: K ? `Unfreeze ${$}` : `Freeze ${$}`,
                      children: K ? /* @__PURE__ */ p(id, { className: "w-3.5 h-3.5", "aria-hidden": !0 }) : /* @__PURE__ */ p(od, { className: "w-3.5 h-3.5", "aria-hidden": !0 })
                    }
                  )
                ]
              },
              D
            );
          })
        ] }, E.zone))
      }
    )
  ] });
}
function ku(n) {
  const e = gy(n.presets), t = n.resolved.layout;
  let r = n.activePresetId ?? null;
  r === un && t.mode !== "all" && (r = null), r === null && t.mode === "all" && (r = un);
  const i = r ? e.find((o) => o.id === r) ?? null : null;
  return i ? { presets: e, activeId: i.id, label: i.name } : { presets: e, activeId: null, label: "Custom" };
}
function Sy(n, e, t) {
  const r = n.trim(), i = r.toLowerCase(), o = e.find((s) => s.builtin && s.name.trim().toLowerCase() === i);
  return o && o.id !== un ? `“${o.name}” is reserved for the built-in view.` : vy(r, e, { excludeId: t });
}
function Cy({ open: n, onClose: e, model: t, theme: r }) {
  const i = rn(), o = r ?? (i == null ? void 0 : i.mode) ?? "dark", { specs: s, resolved: a, presets: l, activePresetId: c, canResetWidths: u } = t, [d, f] = re(""), [h, m] = re(!1), g = k(null), v = k(0), y = Ye(
    () => ku(t),
    [t.resolved, t.presets, t.activePresetId]
  ), x = a.hiddenCount, C = a.visibleKeys.length, S = Ye(
    () => y.presets.map((R) => ({
      id: R.id,
      name: R.name,
      builtin: !!R.builtin
    })),
    [y.presets]
  );
  le(() => {
    n && (f(""), m(!1), g.current = null);
  }, [n]);
  const N = Q((R) => {
    m(R), R || (g.current = null);
  }, []), M = Q((R) => {
    t.applyPreset(R);
  }, [t]), F = Q(() => {
    v.current += 1;
    const R = `draft-view-${Date.now().toString(36)}-${v.current}`;
    return g.current = R, R;
  }, []), E = Q((R, W) => {
    const K = y.presets.find((ue) => ue.id === R);
    if (K && (K.builtin || K.id === un))
      return "Built-in views cannot be renamed.";
    const ne = R === g.current && !K, ce = Sy(W, y.presets, ne ? null : R);
    if (ce) return ce;
    ne ? (g.current = null, t.savePreset(W.trim())) : t.renamePreset(R, W.trim());
  }, [y.presets, t]), w = Q((R) => {
    const W = y.presets.find((K) => K.id === R);
    !W || W.builtin || R === un || t.deletePreset(R);
  }, [y.presets, t]), D = /* @__PURE__ */ A(ec, { children: [
    /* @__PURE__ */ p(
      "span",
      {
        className: "mr-auto text-[11px] text-[color:var(--ui-text-muted)]",
        "data-glide-hidden-count": x,
        children: x > 0 ? `${x} hidden · ${C} of ${s.length} columns shown` : `${s.length} column${s.length === 1 ? "" : "s"} shown`
      }
    ),
    /* @__PURE__ */ p(Hr, { variant: "hero", onClick: e, children: "Done" })
  ] }), $ = /* @__PURE__ */ A(
    zt,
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
        /* @__PURE__ */ p(An, { className: "w-3 h-3 shrink-0 text-[color:var(--ui-text-faint)]", "aria-hidden": !0 })
      ]
    }
  );
  return /* @__PURE__ */ p(
    qs,
    {
      open: n,
      onClose: e,
      title: "Columns",
      icon: /* @__PURE__ */ p(vl, { className: "w-4 h-4" }),
      width: "max-w-[640px]",
      theme: r,
      footer: D,
      children: /* @__PURE__ */ A("div", { className: "p-4 sm:p-5 space-y-3", "data-glide-column-manager": !0, children: [
        /* @__PURE__ */ A("div", { className: "flex flex-wrap items-center gap-2", "data-glide-manager-view": !0, children: [
          /* @__PURE__ */ p("span", { className: "text-xs font-medium text-[color:var(--ui-text-muted)]", children: "View" }),
          /* @__PURE__ */ p(
            zf,
            {
              open: h,
              onClose: N,
              items: S,
              activeId: y.activeId ?? "",
              onSelect: M,
              onRename: E,
              onDelete: w,
              onCreate: F,
              closeOnSelect: !0,
              theme: o,
              label: "view",
              header: "Column views",
              itemLabel: "view",
              trigger: $
            }
          )
        ] }),
        /* @__PURE__ */ p(
          ky,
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
function dl() {
  const n = Pi(Os());
  return /* @__PURE__ */ p(yt.Separator, { className: n.separator });
}
function Pb({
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
  const u = rn(), d = i ?? ((u == null ? void 0 : u.mode) === "dark" ? "dark" : "light"), f = d === "dark" ? "dark" : "light", [h, m] = re(!1), [g, v] = re(!1), y = k(null), { resolved: x, canResetWidths: C } = n, S = x.hiddenCount, N = Ye(
    () => ku(n),
    [n.resolved, n.presets, n.activePresetId]
  ), M = N.presets, F = N.activeId, E = S > 0 ? /* @__PURE__ */ p(
    "span",
    {
      "data-glide-hidden-count": !0,
      className: "ml-1 inline-flex min-w-4 items-center justify-center rounded-full bg-[var(--ui-item-active-bg)] px-1 text-[10px] font-semibold tabular-nums text-[color:var(--ui-text-strong)]",
      children: S
    }
  ) : null, w = S > 0 ? `${l} — ${S} hidden` : l, D = Q(() => {
    m(!1), v(!0);
  }, []), $ = Q(() => {
    var K;
    const W = (K = y.current) == null ? void 0 : K.querySelector('button, [role="button"]');
    W == null || W.focus(), D();
  }, [D]), R = t ? /* @__PURE__ */ A(
    zt,
    {
      theme: f,
      variant: "subtle",
      title: w,
      "aria-label": w,
      icon: /* @__PURE__ */ p(oo, { className: "w-3.5 h-3.5 shrink-0" }),
      collapse: S === 0,
      revealOnHover: S === 0,
      ...s ? { "data-presence-anchor": s } : {},
      children: [
        "View",
        E,
        /* @__PURE__ */ p(An, { className: "w-3 h-3 shrink-0 text-[color:var(--ui-text-faint)]" })
      ]
    }
  ) : /* @__PURE__ */ A(
    zt,
    {
      theme: f,
      variant: "subtle",
      size: "minimal",
      title: w,
      "aria-label": w,
      icon: /* @__PURE__ */ p(oo, { className: "w-3.5 h-3.5 shrink-0" }),
      ...s ? { "data-presence-anchor": s } : {},
      children: [
        "View",
        E,
        /* @__PURE__ */ p(An, { className: "w-3 h-3 shrink-0 text-[color:var(--ui-text-faint)]" })
      ]
    }
  );
  return /* @__PURE__ */ A("span", { ref: y, className: `inline-flex ${a}`, "data-glide-view-menu": r ? "compact" : void 0, "data-testid": c, children: [
    /* @__PURE__ */ A(
      Oi,
      {
        open: h,
        onOpenChange: m,
        width: "w-64",
        theme: d,
        align: o,
        trigger: R,
        children: [
          /* @__PURE__ */ p(
            Kr,
            {
              onClick: $,
              icon: /* @__PURE__ */ p(vl, { className: "w-3.5 h-3.5 shrink-0" }),
              trailing: S > 0 ? /* @__PURE__ */ A("span", { "data-glide-hidden-count": !0, className: "text-[10px] tabular-nums text-[color:var(--ui-text-faint)]", children: [
                S,
                " hidden"
              ] }) : void 0,
              children: "Manage columns…"
            }
          ),
          /* @__PURE__ */ p(
            Kr,
            {
              onClick: () => {
                n.showAll(), m(!1);
              },
              disabled: S === 0 && x.layout.mode === "all",
              icon: /* @__PURE__ */ p(oo, { className: "w-3.5 h-3.5 shrink-0" }),
              children: "Show all columns"
            }
          ),
          /* @__PURE__ */ p(
            Kr,
            {
              onClick: () => {
                n.resetOrder(), C && n.resetWidths(), m(!1);
              },
              icon: /* @__PURE__ */ p(Qr, { className: "w-3.5 h-3.5 shrink-0" }),
              children: C ? "Reset order & widths" : "Reset order"
            }
          ),
          /* @__PURE__ */ p(dl, {}),
          /* @__PURE__ */ p(Ql, { id: "glide-column-views", label: "Column views", width: "w-64", children: M.map((W) => {
            const K = F === W.id;
            return /* @__PURE__ */ p(
              Kr,
              {
                selected: K,
                onClick: () => {
                  n.applyPreset(W.id), m(!1);
                },
                trailing: K ? /* @__PURE__ */ p(Sr, { className: "w-3.5 h-3.5 shrink-0" }) : void 0,
                children: W.name
              },
              W.id
            );
          }) }),
          e ? /* @__PURE__ */ A(Et, { children: [
            /* @__PURE__ */ p(dl, {}),
            e
          ] }) : null
        ]
      }
    ),
    /* @__PURE__ */ p(
      Cy,
      {
        open: g,
        onClose: () => v(!1),
        model: n,
        theme: f
      }
    )
  ] });
}
function Ri(n) {
  return `${n.rowKey}\0${n.colKey}`;
}
function Ss(n) {
  const e = /* @__PURE__ */ new Map(), t = [...n.rowKeys], r = n.columns.map((a) => ({ ...a })), i = n.locked, o = new Set(t), s = new Map(r.map((a) => [a.key, a]));
  return {
    revision: n.revision,
    rowKeys: t,
    columns: r,
    ...i !== void 0 ? { locked: i } : {},
    readValue(a, l) {
      const c = Ri({ rowKey: a, colKey: l });
      if (e.has(c)) return e.get(c);
      const u = o.has(a) && s.has(l) ? n.readValue(a, l) : void 0;
      return e.set(c, u), u;
    }
  };
}
function Fr(n) {
  const e = /* @__PURE__ */ new Map();
  for (const t of n) {
    const r = Ri(t);
    e.has(r) && e.delete(r), e.set(r, t);
  }
  return [...e.values()];
}
function Su(n, e) {
  const t = (c, u, d) => ({
    rowKey: c.rowKey,
    colKey: c.colKey,
    rawValue: u,
    provenance: d
  });
  if (n.kind === "edit")
    return [t(n, n.rawValue, "edit")];
  if (n.kind === "clear")
    return Fr(n.cells.map((c) => t(c, "", "clear")));
  if (n.kind === "cut")
    return Fr(n.cells.map((c) => t(c, "", "cut")));
  if (n.kind === "fill")
    return Fr(n.cells.map((c) => t(c, n.rawValue, "fill")));
  if (n.kind === "relative")
    return Fr(n.entries.map((c) => t(c, c.rawValue, "relative")));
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
  return Fr(l);
}
function Ny(n) {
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
function Cu(n, e, t, r, i = (o) => e.readValue(o.rowKey, o.colKey)) {
  const o = new Set(e.rowKeys), s = new Map(e.columns.map((f) => [f.key, f])), a = { kind: r, revision: e.revision, drafts: [], batchError: null, diagnostics: [] }, l = Fr(n);
  for (const f of l) {
    const h = Ri(f), m = i(f), g = s.get(f.colKey), v = {
      rowKey: f.rowKey,
      colKey: f.colKey,
      key: h,
      rawValue: f.rawValue,
      provenance: f.provenance,
      baseline: m,
      status: "valid"
    };
    if (!o.has(f.rowKey) || !g) {
      const C = "Cell is no longer present.";
      a.drafts.push({
        target: { ...v, status: "invalid", code: "missing-target", message: C }
      }), a.diagnostics.push({ rowKey: f.rowKey, colKey: f.colKey, code: "missing-target", message: C, rawValue: f.rawValue });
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
      let C;
      try {
        C = t.canEdit(f, e);
      } catch {
        C = !1;
      }
      if (!(typeof C == "boolean" ? C : C.allowed)) {
        const N = typeof C == "boolean" ? "protected" : C.code ?? "protected", M = typeof C == "boolean" ? "This cell is protected." : C.message ?? "This cell is protected.";
        a.drafts.push({ target: { ...v, status: "protected", code: N, message: M } });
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
      const C = x.code ?? "invalid-value";
      a.drafts.push({
        target: { ...v, status: "invalid", code: C, message: x.error }
      }), a.diagnostics.push({ rowKey: f.rowKey, colKey: f.colKey, code: C, message: x.error, rawValue: f.rawValue });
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
        const v = g.rowKey ?? null, y = g.colKey ?? null, x = v !== null && y !== null ? a.drafts.find((C) => C.parsedEntry && C.target.rowKey === v && C.target.colKey === y) : void 0;
        if (x && x.parsedEntry) {
          m = !0;
          const C = g.code ?? "rejected";
          x.target.status = "invalid", x.target.code = C, x.target.message = g.message, x.parsedEntry = void 0, a.diagnostics.push({
            rowKey: x.target.rowKey,
            colKey: x.target.colKey,
            code: C,
            message: g.message,
            rawValue: x.target.rawValue
          });
        } else
          a.batchError = f.message ?? g.message;
      }
      !m && !f.message && h.length === 0 ? a.batchError = "Edit operation rejected." : !m && f.message && (a.batchError = f.message);
    }
  }
  const u = Ny(a), d = a.drafts.flatMap((f) => f.parsedEntry ? [f.parsedEntry] : []);
  return t.preview && d.length > 0 && u.batchError === null && (u.preview = t.preview(u, d)), u;
}
function My(n, e, t = {}) {
  const r = Ss(e), i = Su(n, r);
  return Cu(i, r, t, n.kind, (o) => r.readValue(o.rowKey, o.colKey));
}
function Nu(n) {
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
function zb(n, e, t) {
  var i;
  const r = My(n, e, t);
  return r.ok ? (t.commit(Nu(r)), { plan: r, committed: !0 }) : {
    plan: r,
    committed: !1,
    error: r.batchError ?? ((i = r.diagnostics[0]) == null ? void 0 : i.message) ?? (r.targets.length === 0 ? "Nothing to change." : void 0)
  };
}
function rs(n, e) {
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
function Ey(n, e) {
  if (n.length !== e.length) return !1;
  for (let t = 0; t < n.length; t++) if (n[t] !== e[t]) return !1;
  return !0;
}
function Ob(n, e) {
  let t = Ss(n);
  const r = /* @__PURE__ */ new Map(), i = /* @__PURE__ */ new Set();
  let o = null, s = [], a = !1, l;
  const c = () => r.size === 0 ? rs(t.revision, o ?? "edit") : Cu(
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
    return Ey(y, s) ? s : (s = y, (x = e.onDirtyChange) == null || x.call(e, [...y]), y);
  }, f = () => {
    for (const v of [...i]) v();
  }, h = (v) => {
    l = { ...l, ...v };
  }, m = (v = l.status, y = l.conflict) => {
    const x = c(), C = d(x);
    return h({ plan: x, status: v, conflict: y, revision: t.revision, dirtyKeys: [...C] }), f(), x;
  };
  l = {
    status: "editing",
    revision: t.revision,
    plan: rs(t.revision, "edit"),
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
      const y = Su(v, t);
      for (const x of y) {
        const C = Ri(x);
        r.has(C) && r.delete(C), r.set(C, x);
      }
      return o = o === null || o === v.kind ? v.kind : "mixed", m();
    },
    remove(v) {
      return l.status === "committed" || l.status === "cancelled" || !r.delete(Ri(v)) ? !1 : (m(), !0);
    },
    refresh(v) {
      return l.status === "committed" || l.status === "cancelled" ? l.plan : (t = Ss(v), m("editing", null));
    },
    confirm(v) {
      var S, N;
      if (a)
        return { ok: !1, reason: "busy", plan: l.plan };
      if (l.status === "committed")
        return { ok: !1, reason: "duplicate", plan: l.plan };
      if (l.status === "cancelled")
        return { ok: !1, reason: "cancelled", plan: l.plan };
      const y = l.plan;
      if (y.invalidTargets.length > 0 || y.batchError !== null) return g("invalid");
      if (y.validTargets.length === 0) return g("empty");
      const x = v ?? ((S = e.getSnapshot) == null ? void 0 : S.call(e));
      if (x) {
        const M = new Set(x.rowKeys), F = new Map(x.columns.map((K) => [K.key, K])), E = y.validTargets.map((K) => ({ rowKey: K.rowKey, colKey: K.colKey })), w = (K, ne, ce = E) => ({
          kind: K,
          message: ne,
          targets: ce,
          expectedRevision: t.revision,
          actualRevision: x.revision
        });
        if (x.locked) {
          const K = w("locked", "This version is locked.");
          return l = { ...l, status: "stale", conflict: K }, f(), { ok: !1, reason: "conflict", conflict: K, plan: y };
        }
        const D = [], $ = [], R = [];
        for (const K of y.validTargets) {
          const ne = { rowKey: K.rowKey, colKey: K.colKey }, ce = F.get(K.colKey);
          if (!M.has(K.rowKey) || !ce) {
            D.push(ne);
            continue;
          }
          if (ce.editable === !1) {
            $.push(ne);
            continue;
          }
          if (e.canEdit) {
            let j;
            try {
              j = e.canEdit(ne, x);
            } catch {
              j = !1;
            }
            if (!(typeof j == "boolean" ? j : j.allowed)) {
              $.push(ne);
              continue;
            }
          }
          const ue = x.readValue(K.rowKey, K.colKey);
          Object.is(ue, K.baseline) || R.push(ne);
        }
        let W = null;
        if (D.length > 0 ? W = w("missing-target", "Some target cells were moved or removed. Review the refreshed draft.", D) : $.length > 0 ? W = w("permission", "Some target cells are no longer editable.", $) : R.length > 0 ? W = w("baseline", "The underlying values changed since this edit began.", R) : x.revision !== t.revision && (W = w("revision", "The grid changed since this edit began. Review the refreshed draft.")), W)
          return l = { ...l, status: "stale", conflict: W }, f(), { ok: !1, reason: "conflict", conflict: W, plan: y };
      }
      const C = Nu(y);
      a = !0;
      try {
        e.commit(C);
      } catch (M) {
        a = !1;
        const F = M instanceof Error ? M.message : String(M);
        return l = { ...l, error: F }, f(), { ok: !1, reason: "commit-failed", error: F, plan: y };
      }
      return a = !1, s = [], (N = e.onDirtyChange) == null || N.call(e, []), l = {
        ...l,
        status: "committed",
        conflict: null,
        error: null,
        dirtyKeys: []
      }, f(), { ok: !0, batch: C, plan: y };
    },
    cancel() {
      var y;
      if (l.status === "committed" || l.status === "cancelled") return;
      r.clear(), o = null;
      const v = s.length > 0;
      s = [], v && ((y = e.onDirtyChange) == null || y.call(e, [])), l = {
        status: "cancelled",
        revision: t.revision,
        plan: rs(t.revision, "edit"),
        dirtyKeys: [],
        conflict: null,
        error: null
      }, f();
    }
  };
}
const Ty = [
  "draft",
  "detail",
  "structural",
  "action",
  "inert"
];
function Ay(n) {
  return !!n && typeof n == "object" && typeof n.has == "function";
}
function no(n, e) {
  const t = [];
  if (!Ay(n)) {
    if (Array.isArray(n))
      for (const r of n)
        Number.isInteger(r) && r >= 0 && r < e && t.push(r);
    return t;
  }
  for (const r of n)
    Number.isInteger(r) && r >= 0 && r < e && t.push(r);
  return t;
}
function ro(n, e, t, r) {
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
function Ry(n, e, t) {
  if (!n || e <= 0 || t <= 0) return [];
  const r = [];
  if ("ranges" in n) {
    for (const o of n.ranges ?? []) r.push(o);
    r.push(...ro(no(n.rows, e), "rows", e, t)), r.push(...ro(no(n.columns, t), "columns", e, t));
  } else {
    const o = n, s = o.current;
    s != null && s.range && s.range.width > 0 && s.range.height > 0 && r.push(s.range);
    for (const a of (s == null ? void 0 : s.rangeStack) ?? [])
      a && a.width > 0 && a.height > 0 && r.push(a);
    r.push(...ro(no(o.rows, e), "rows", e, t)), r.push(...ro(no(o.columns, t), "columns", e, t));
  }
  const i = [];
  for (const o of r) {
    const s = Math.max(0, Math.trunc(o.x)), a = Math.max(0, Math.trunc(o.y)), l = Math.min(t, Math.trunc(o.x) + Math.trunc(o.width)) - s, c = Math.min(e, Math.trunc(o.y) + Math.trunc(o.height)) - a;
    l > 0 && c > 0 && i.push({ x: s, y: a, width: l, height: c });
  }
  return i;
}
function* Mu(n, e) {
  const t = e.rowKeys.length, r = e.columns.length, i = Ry(n, t, r);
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
function Iy(n, e) {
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
function Eu(n, e) {
  const { bounds: t, revision: r, readCell: i, reducers: o } = n, s = t.hiddenRows instanceof Set ? t.hiddenRows : new Set(t.hiddenRows ?? []), a = new Set(e.excludedRoles ?? Ty), l = o.map((v) => v.init()), c = new Array(o.length).fill(0), u = new Array(o.length).fill(0);
  let d = 0, f = 0, h = 0, m = 0, g = null;
  return {
    addCell(v) {
      d++;
      const y = t.columns[v.colIndex];
      if (s.has(v.rowIndex) || !t.includeHiddenColumns && (y == null ? void 0 : y.hidden) === !0 || v.mergedCovered)
        return f++, { ok: !0 };
      const C = {
        rowKey: t.rowKeys[v.rowIndex],
        colKey: y.key,
        rowIndex: v.rowIndex,
        colIndex: v.colIndex
      };
      let S;
      try {
        S = i(C);
      } catch (M) {
        return g = M instanceof Error ? M.message : String(M), { ok: !1, error: g };
      }
      const N = Iy(S, C);
      if (!N || N.role !== void 0 && a.has(N.role))
        return f++, { ok: !0 };
      h++, N.error !== void 0 && m++;
      for (let M = 0; M < o.length; M++) {
        const F = o[M];
        let E = !1;
        try {
          E = F.accepts(N);
        } catch {
          E = !1;
        }
        if (!E) {
          u[M]++;
          continue;
        }
        c[M]++;
        try {
          l[M] = F.add(l[M], N);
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
        const C = y.id;
        try {
          const S = y.finish(l[x]), N = c[x], M = S.status ?? (S.value === null ? N === 0 ? "empty" : "error" : "ok");
          return {
            id: C,
            value: S.value,
            ...S.unit !== void 0 ? { unit: S.unit } : {},
            contributing: N,
            skipped: u[x],
            status: M,
            ...S.error !== void 0 ? { error: S.error } : {}
          };
        } catch (S) {
          return {
            id: C,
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
        stats: v
      };
    }
  };
}
function Dy(n, e = {}) {
  var a, l;
  const { selection: t, bounds: r } = n, i = Math.max(1, Math.trunc(e.checkEvery ?? 512)), o = Eu(n, e);
  let s = 0;
  for (const c of Mu(t, r)) {
    if (s++, s % i === 0 && ((a = e.shouldCancel) != null && a.call(e))) return o.cancelled();
    if (!o.addCell(c).ok) return o.result();
    if (s % i === 0 && ((l = e.shouldCancel) != null && l.call(e))) return o.cancelled();
  }
  return o.result();
}
function Ki(n, e) {
  return n.error !== void 0 || n.blank === !0 || typeof n.value != "number" || !Number.isFinite(n.value) || e.kind !== void 0 && n.kind !== e.kind || e.unit !== void 0 && n.unit !== e.unit ? !1 : e.accepts ? e.accepts(n) : !0;
}
function Tu() {
  return { sum: 0, count: 0, unitKey: null, mixed: !1 };
}
function Au(n, e) {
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
function $y(n = {}) {
  const e = n.accepts ?? ((t) => t.error === void 0 && t.blank !== !0 && t.value !== null && t.value !== void 0);
  return {
    id: n.id ?? "count",
    accepts: e,
    init: () => 0,
    add: (t) => t + 1,
    finish: (t) => ({ value: t, status: t === 0 ? "empty" : "ok" })
  };
}
function Ly(n = {}) {
  return {
    id: n.id ?? "sum",
    accepts: (e) => Ki(e, n),
    init: Tu,
    add: Au,
    finish: (e) => e.mixed ? { value: null, status: "mixed" } : e.count === 0 ? { value: null, status: "empty" } : { value: e.sum, ...e.unit !== void 0 ? { unit: e.unit } : {} }
  };
}
function Py(n = {}) {
  return {
    id: n.id ?? "mean",
    accepts: (e) => Ki(e, n),
    init: Tu,
    add: Au,
    finish: (e) => e.mixed ? { value: null, status: "mixed" } : e.count === 0 ? { value: null, status: "empty" } : {
      value: e.sum / e.count,
      ...e.unit !== void 0 ? { unit: e.unit } : {}
    }
  };
}
function Ru(n, e) {
  return {
    id: e.id ?? n,
    accepts: (t) => Ki(t, e),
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
function zy(n = {}) {
  return Ru("min", n);
}
function Oy(n = {}) {
  return Ru("max", n);
}
function Fy(n = {}) {
  return {
    id: n.id ?? "range",
    accepts: (e) => Ki(e, n),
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
function Fb(n = {}) {
  const e = Math.max(1, Math.trunc(n.maxValues ?? 1e5));
  return {
    id: n.id ?? "median",
    accepts: (t) => Ki(t, n),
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
function fl(n) {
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
function Bb(n = {}) {
  const e = Math.max(1, Math.trunc(n.maxDistinct ?? 5e4)), t = n.accepts ?? ((i) => i.error === void 0 && i.blank !== !0 && i.value !== null && i.value !== void 0), r = n.keyOf ?? ((i) => fl(i.value));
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
      const a = typeof s == "string" ? s : fl(s);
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
function Kb(n = {}) {
  const e = [], t = (r, i) => r ?? i;
  return t(n.count, !0) && e.push($y()), t(n.sum, !0) && e.push(Ly()), t(n.mean, !0) && e.push(Py()), t(n.min, !0) && e.push(zy()), t(n.max, !0) && e.push(Oy()), t(n.range, !0) && e.push(Fy()), e;
}
function By(n, e = {}) {
  const t = Math.max(1, Math.trunc(e.chunkSize ?? 2e3)), r = e.schedule ?? ((l) => setTimeout(l, 0));
  let i = !1;
  const o = () => {
    var l;
    return i || (((l = e.isCancelled) == null ? void 0 : l.call(e)) ?? !1);
  }, s = Eu(n, e);
  return {
    promise: new Promise((l) => {
      if (o()) {
        l(s.cancelled());
        return;
      }
      const c = Mu(n.selection, n.bounds), u = () => {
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
function hl(n) {
  return n.status === "cancelled" ? { status: "idle", result: null } : {
    status: n.status === "error" ? "error" : n.status === "empty" ? "empty" : "ready",
    result: n,
    ...n.error !== void 0 ? { error: n.error } : {}
  };
}
function Hb(n, e = {}) {
  const t = e.enabled ?? !0, r = e.chunked ?? !0, i = e.chunkSize, [o, s] = re({ status: "idle", result: null });
  return le(() => {
    if (!t || !n) {
      s({ status: "idle", result: null });
      return;
    }
    let a = !0;
    if (s({ status: "pending", result: null }), !r) {
      const c = Dy(n);
      return s(hl(c)), () => {
        a = !1;
      };
    }
    const l = By(n, {
      ...i !== void 0 ? { chunkSize: i } : {},
      isCancelled: () => !a,
      onDone: (c) => {
        a && s(hl(c));
      }
    });
    return () => {
      a = !1, l.cancel();
    };
  }, [n, t, r, i]), o;
}
function Ky(n) {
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
const io = "inline-flex items-center gap-x-3 gap-y-1 rounded-[var(--ui-radius-btn)] border border-zinc-200/80 bg-white/95 px-2.5 py-1 text-xs text-zinc-700 shadow-sm dark:border-zinc-700 dark:bg-zinc-900/95 dark:text-zinc-200";
function _b({
  state: n,
  format: e = Ky,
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
  var S;
  const { icon: d, box: f } = $i(), [h, m] = re(null), g = k(null);
  if (le(() => () => {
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
        className: `${io} ${c}`,
        children: /* @__PURE__ */ p("span", { className: "text-[color:var(--ui-text-faint)]", children: i })
      }
    );
  if (n.status === "error" || !n.result) {
    const N = n.error ?? ((S = n.result) == null ? void 0 : S.error) ?? o;
    return /* @__PURE__ */ p(
      "div",
      {
        ...v,
        role: "status",
        "aria-label": t,
        "data-stats-status": "error",
        className: `${io} ${c}`,
        children: /* @__PURE__ */ p("span", { className: "text-red-600 dark:text-red-400", role: "alert", children: N })
      }
    );
  }
  const y = n.result, x = n.status === "empty" ? [] : y.stats.filter((N) => N.status !== "empty" && N.contributing > 0).map((N) => {
    const M = e(N, y);
    return { stat: N, view: typeof M == "string" ? { text: M } : M };
  }).filter((N) => N.view.text.trim().length > 0);
  if (x.length === 0)
    return /* @__PURE__ */ p(
      "div",
      {
        ...v,
        role: "status",
        "aria-label": t,
        "data-stats-status": "empty",
        className: `${io} ${c}`,
        children: /* @__PURE__ */ p("span", { className: "text-[color:var(--ui-text-faint)]", children: r })
      }
    );
  const C = (N, M) => {
    var E;
    const F = M.copyText ?? M.text;
    try {
      a ? a(F, N) : (E = navigator.clipboard) == null || E.writeText(F).catch(() => {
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
      ...v,
      role: "status",
      "aria-label": t,
      "data-stats-status": "ready",
      className: `${io} flex-wrap ${c}`,
      children: x.map(({ stat: N, view: M }) => {
        const F = !l && M.copyable !== !1 && (M.copyText ?? M.text).length > 0, E = h === N.id;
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
              F && /* @__PURE__ */ p(
                "button",
                {
                  type: "button",
                  "aria-label": E ? "Copied" : s ? s(N) : `Copy ${N.id}`,
                  title: E ? "Copied" : "Copy value",
                  "data-copy-stat": N.id,
                  onMouseDown: (w) => w.preventDefault(),
                  onClick: () => C(N, M),
                  className: "inline-flex items-center justify-center rounded text-[color:var(--ui-text-faint)] hover:text-[color:var(--ui-text)] hover:bg-black/5 dark:hover:bg-white/10",
                  style: { width: f, height: f },
                  children: E ? /* @__PURE__ */ p(Sr, { size: d, strokeWidth: 2, "aria-hidden": !0 }) : /* @__PURE__ */ p(sd, { size: d, strokeWidth: 2, "aria-hidden": !0 })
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
function Hy(n) {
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
function jb(n) {
  const e = n.origin ?? (n.relative ? "relative" : n.overridden ? "explicit" : n.inherited ? "inherited" : "computed"), t = e === "explicit" || e === "relative", r = n.canReset ?? (n.overridden !== void 0 || n.relative !== void 0 ? n.overridden === !0 || n.relative === !0 : t);
  return Hy({
    value: n.value,
    origin: e,
    ...n.rawOverride !== void 0 ? { rawOverride: n.rawOverride } : {},
    ...n.explanation !== void 0 ? { explanation: n.explanation } : {},
    canReset: r,
    ...n.resetLabel !== void 0 ? { resetLabel: n.resetLabel } : {},
    ...n.sourceKey !== void 0 ? { sourceKey: n.sourceKey } : {}
  });
}
const Iu = {
  computed: "Computed",
  inherited: "Inherited",
  default: "Default",
  explicit: "Explicit value",
  relative: "Relative override"
};
function Wb(n) {
  return Iu[n];
}
function _y(n) {
  var a, l;
  const e = n.origin === "computed" || n.origin === "inherited" || n.origin === "default", t = n.origin === "relative", r = Iu[n.origin], i = (a = n.explanation) == null ? void 0 : a.trim(), o = (l = n.rawOverride) == null ? void 0 : l.trim();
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
function jy(n) {
  return n.canReset === !0;
}
function Wy(n) {
  var e;
  return ((e = n.resetLabel) == null ? void 0 : e.trim()) || "Reset to calculated";
}
function qy(n) {
  return n == null ? "" : String(n);
}
function qb({
  ghost: n,
  format: e = qy,
  onReset: t,
  resetLabel: r,
  expressionIndicator: i = "±",
  ariaLabel: o,
  testId: s,
  className: a = ""
}) {
  const { icon: l, box: c } = $i(), u = _y(n), d = e(n.value), f = u.tone === "muted" ? "text-[color:var(--ui-text-muted)]" : "text-[color:var(--ui-text)]", h = !!t && jy(n), m = r || Wy(n), g = /* @__PURE__ */ A(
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
  return /* @__PURE__ */ A(
    "span",
    {
      "data-ghost-root": !0,
      "data-ghost-origin": n.origin,
      "data-ghost-muted": u.tone === "muted" ? "true" : void 0,
      ...s ? { "data-testid": s } : {},
      className: `inline-flex items-center gap-1 ${a}`,
      children: [
        u.sourceText ? /* @__PURE__ */ p(fr, { content: u.sourceText, children: g }) : g,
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
            children: /* @__PURE__ */ p(Qr, { size: l, strokeWidth: 2, "aria-hidden": "true" })
          }
        )
      ]
    }
  );
}
const oa = {
  date: ["+", "-"],
  clock: ["+", "-"],
  duration: ["+", "-", "*", "/"]
};
function vt(n, e) {
  return { status: "invalid", code: n, message: e };
}
function pl(n, e, t) {
  return n < Sn || n > Cn ? vt("out-of-range", `Date must be between ${Sn} and ${Cn}.`) : e < 0 || e > 11 || t < 1 || t > br(n, e) ? vt("invalid", "Enter a valid date.") : { status: "valid", value: Dn(n, e, t) };
}
function Vy(n, e = {}) {
  const t = String(n ?? "").trim();
  if (!t) return { status: "empty" };
  const r = /^(\d{4})-(\d{2})-(\d{2})$/.exec(t);
  if (r) {
    const u = Number(r[1]), d = Number(r[2]) - 1, f = Number(r[3]);
    return d < 0 || d > 11 || f < 1 || f > br(u, d) ? vt("invalid", "Enter a valid date.") : pl(u, d, f);
  }
  const i = /^(\d{1,2})[/.](\d{1,2})[/.](\d{4})$/.exec(t);
  if (!i) return vt("invalid", "Enter a date as YYYY-MM-DD.");
  if (!e.order)
    return vt("ambiguous-date", "Enter dates as YYYY-MM-DD or configure a local date order.");
  const o = Number(i[1]), s = Number(i[2]), a = Number(i[3]), l = e.order === "dmy" ? o : s, c = e.order === "dmy" ? s - 1 : o - 1;
  return c < 0 || c > 11 || l < 1 || l > br(a, c) ? vt("invalid", "Enter a valid date.") : pl(a, c, l);
}
function Vb(n, e = "iso") {
  const t = mr(n);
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
function Yy(n) {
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
function Du(n, e) {
  const t = mr(n);
  if (!t) return vt("invalid", "Enter a valid ISO date.");
  if (t.year < Sn || t.year > Cn)
    return vt("out-of-range", `Date must be between ${Sn} and ${Cn}.`);
  let r = t;
  if (e.months !== 0) {
    const i = us(r, e.months);
    if (!i) return vt("out-of-range", `Date must be between ${Sn} and ${Cn}.`);
    r = i;
  }
  if (e.days !== 0) {
    const i = ur(r, e.days);
    if (!i) return vt("out-of-range", `Date must be between ${Sn} and ${Cn}.`);
    r = i;
  }
  return { status: "valid", value: Dn(r.year, r.month, r.day) };
}
const Uy = /^([01]\d|2[0-3]):([0-5]\d)$/;
function Gy(n) {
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
function $u(n) {
  const e = Uy.exec(String(n ?? "").trim());
  return e ? Number(e[1]) * 60 + Number(e[2]) : null;
}
function Jy(n, e = "24h") {
  const t = $u(n);
  if (t === null) return String(n ?? "");
  const r = Math.floor(t / 60), i = t % 60;
  return e === "12h" ? `${r % 12 || 12}:${String(i).padStart(2, "0")} ${r < 12 ? "AM" : "PM"}` : `${String(r).padStart(2, "0")}:${String(i).padStart(2, "0")}`;
}
function Xy(n, e) {
  const t = $u(n);
  if (t === null || !Number.isFinite(e)) return null;
  const r = t + e, i = Math.floor(r / 1440), o = (r % 1440 + 1440) % 1440, s = Math.floor(o / 60), a = o % 60;
  return {
    time: `${String(s).padStart(2, "0")}:${String(a).padStart(2, "0")}`,
    dayCarry: i,
    totalMinutes: r
  };
}
function sa(n, e = {}) {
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
function Qy(n, e = {}) {
  if (!Number.isFinite(n)) return "";
  const t = n < 0, r = Math.round(Math.abs(n)), i = Math.floor(r / 60), o = r % 60, s = t ? "-" : "", a = e.style ?? "h-m";
  return a === "elapsed" ? `${s}${i}:${String(o).padStart(2, "0")}` : a === "compact" ? i > 0 && o > 0 ? `${s}${i}h${o}m` : i > 0 ? `${s}${i}h` : `${s}${o}m` : i > 0 && o > 0 ? `${s}${i}h ${o}m` : i > 0 ? `${s}${i}h` : `${s}${o}m`;
}
function Zy(n) {
  return n === "×" ? "*" : n === "÷" ? "/" : n === "+" || n === "-" || n === "*" || n === "/" ? n : null;
}
function ev(n) {
  const e = String(n ?? "").trimStart();
  if (!e) return { status: "empty" };
  const t = Zy(e[0]);
  if (!t)
    return {
      status: "invalid",
      code: "unsupported-operator",
      message: "Start a typed adjustment with +, -, × or ÷."
    };
  const r = e.slice(1).trim();
  return r ? { status: "ready", operator: t, operand: r } : { status: "incomplete", operator: t };
}
function tv(n) {
  return n === "*" ? "×" : n === "/" ? "÷" : n;
}
function nv(n) {
  const e = String(n ?? "").trim();
  if (!/^(?:\d+(?:\.\d+)?|\.\d+)$/.test(e))
    return { ok: !1, code: "invalid-scalar", message: "Enter a number to multiply or divide by." };
  const t = Number(e);
  return Number.isFinite(t) ? { ok: !0, value: t } : { ok: !1, code: "invalid-scalar", message: "Enter a finite number." };
}
function rv(n, e, t, r) {
  if (e === "*" || e === "/")
    return { ok: !1, code: "unsupported-operator", message: "Dates accept only + or - calendar offsets." };
  const i = Yy(t);
  if (i.status === "empty") return { ok: !1, code: "unsupported-operand", message: "Enter a calendar offset like 1d, 2w or 1mo." };
  if (i.status === "invalid")
    return i.code === "date-time-unit" ? { ok: !1, code: "date-time-unit", message: i.message } : { ok: !1, code: "unsupported-operand", message: i.message };
  const o = i.value, s = e === "-" ? { months: -o.months, days: -o.days } : o, l = (r ?? Du)(n, s);
  return l.status === "valid" ? { ok: !0, value: l.value } : l.status === "invalid" ? { ok: !1, code: l.code, message: l.message } : { ok: !1, code: "unsupported-operand", message: "Enter a calendar offset." };
}
function iv(n, e, t) {
  if (e === "*" || e === "/")
    return { ok: !1, code: "unsupported-operator", message: "Clocks cannot be multiplied or divided." };
  if (/\d\s*(?:mo|[dwy])/.test(t.trim().toLowerCase()))
    return { ok: !1, code: "unsupported-operand", message: "Clocks accept elapsed durations like 30m or 2h 5m." };
  const r = sa(t);
  if (r.status === "empty") return { ok: !1, code: "unsupported-operand", message: "Enter an elapsed duration like 30m or 2h 5m." };
  if (r.status === "invalid") return { ok: !1, code: r.code, message: r.message };
  const i = e === "-" ? -r.value : r.value, o = Xy(n, i);
  return o ? { ok: !0, value: o.time, dayCarry: o.dayCarry } : { ok: !1, code: "invalid-clock", message: "Base clock is not a valid time." };
}
function ov(n, e, t, r) {
  if (e === "+" || e === "-") {
    if (/\d\s*(?:mo|[dwy])/.test(t.trim().toLowerCase()))
      return { ok: !1, code: "unsupported-operand", message: "Durations accept elapsed durations (h/m), not calendar offsets." };
    const l = sa(t);
    if (l.status === "empty") return { ok: !1, code: "unsupported-operand", message: "Enter an elapsed duration like 30m or 2h 5m." };
    if (l.status === "invalid") return { ok: !1, code: l.code, message: l.message };
    const c = e === "+" ? n + l.value : n - l.value;
    return c < 0 ? { ok: !1, code: "negative-duration", message: "Duration cannot be negative." } : { ok: !0, value: c === 0 ? 0 : c };
  }
  const i = nv(t);
  if (!i.ok) return i;
  if (e === "/" && i.value === 0)
    return { ok: !1, code: "zero-divisor", message: "Cannot divide by zero." };
  const o = e === "*" ? n * i.value : n / i.value;
  if (!Number.isFinite(o)) return { ok: !1, code: "invalid-scalar", message: "Result is not a finite duration." };
  const a = (r.round ?? Math.round)(o);
  return Number.isFinite(a) ? a < 0 ? { ok: !1, code: "negative-duration", message: "Duration cannot be negative." } : { ok: !0, value: a === 0 ? 0 : a } : { ok: !1, code: "invalid-scalar", message: "Result is not a finite duration." };
}
function sv(n, e, t) {
  const r = ev(t);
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
  const a = n.format(e), l = n.format(s.value), c = tv(i);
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
function Yb(n = {}) {
  const e = n.shift ?? Du;
  return {
    kind: "date",
    supportedOperators: oa.date,
    parse: n.parse ?? ((t) => Vy(t, { ...n.order ? { order: n.order } : {} })),
    format: n.format ?? ((t) => t),
    adjust: n.adjust ?? ((t, r, i) => rv(t, r, i, e)),
    ...n.anchor ? { anchor: n.anchor } : {}
  };
}
function Ub(n = {}) {
  const e = n.style ?? "24h";
  return {
    kind: "clock",
    supportedOperators: oa.clock,
    parse: n.parse ?? Gy,
    format: n.format ?? ((t) => Jy(t, e)),
    adjust: n.adjust ?? iv,
    ...n.anchor ? { anchor: n.anchor } : {}
  };
}
function Gb(n = {}) {
  const e = n.style ?? "h-m", t = { ...n.round ? { round: n.round } : {} };
  return {
    kind: "duration",
    supportedOperators: oa.duration,
    parse: n.parse ?? sa,
    format: n.format ?? ((r) => Qy(r, { style: e })),
    adjust: n.adjust ?? ((r, i, o) => ov(r, i, o, t)),
    ...n.anchor ? { anchor: n.anchor } : {}
  };
}
function Jb(n, e, t, r = {}) {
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
function Xb(n, e) {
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
function Lu(n, e) {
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
    const m = sv(h.adapter, h.value, t);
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
function Qb(n, e, t) {
  const r = e.map((i) => ({
    key: i.key,
    value: i.value,
    adapter: n
  }));
  return Lu(r, t);
}
function Zb(n, e) {
  return Lu(n, e);
}
function dr(n) {
  return String(n ?? "").trim().replace(/^=/, "").trim();
}
function ex(n) {
  const e = String(n ?? "");
  return {
    triggered: e.trim().startsWith("="),
    expression: dr(e),
    raw: e
  };
}
function Jr(n, e) {
  return Number.isFinite(n) ? Math.max(0, Math.min(Math.trunc(n), e)) : e;
}
function Pu(n, e) {
  const t = String(n ?? ""), r = Jr(e, t.length), i = t.slice(0, r), o = /[A-Za-z_][A-Za-z0-9_]*$/.exec(i), s = o ? o[0] : "";
  return { start: i.length - s.length, end: r, text: s };
}
function av(n, e, t, r) {
  const i = String(n ?? ""), o = Jr(e, i.length);
  let s, a;
  return r ? (s = Jr(r.start, i.length), a = Math.max(s, Jr(r.end, i.length))) : (s = Pu(i, o).start, a = o), { next: i.slice(0, s) + t + i.slice(a), caret: s + t.length };
}
function lv(n, e, t = {}) {
  const r = String(n ?? "");
  if (!r) return [];
  const i = t.valid !== !1, o = [];
  if (i && e) {
    const l = r.length, c = e.map((d) => ({
      decoration: d,
      start: Jr(d.start, l),
      end: Jr(d.end, l)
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
function Cs(n) {
  return n.category ?? n.kind;
}
function zu(n, e) {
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
function Ou(n, e = {}) {
  const t = /* @__PURE__ */ new Map();
  for (const i of n) {
    const o = Cs(i), s = t.get(o);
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
function tx(n, e = {}) {
  return (t) => {
    if (e.enabled && !e.enabled(t)) return null;
    const r = (e.query ? e.query(t) : t.fragment.text).trim();
    if (!r && !e.openOnEmpty) return null;
    const i = r ? zu(n, r) : [...n];
    if (i.length === 0) return null;
    const o = Ou(i, {
      ...e.groupOrder ? { order: e.groupOrder } : {},
      ...e.groupLabels ? { labels: e.groupLabels } : {}
    }), l = new Set(n.map(Cs)).size > 1 && o.length > 0, c = o.map((d) => ({ key: d.key, label: d.label }));
    return {
      items: i.map((d) => ({
        id: d.key,
        label: d.label,
        ...d.detail ? { detail: d.detail } : {},
        ...l ? { group: Cs(d) } : {},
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
function cv(n) {
  return {
    id: n.id,
    label: n.label,
    ...n.detail ? { detail: n.detail } : {},
    ...n.group ? { group: n.group } : {},
    ...n.disabled ? { disabled: !0 } : {},
    ...n.keywords ? { keywords: n.keywords } : {}
  };
}
function nx({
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
  autoFocus: C = !1,
  className: S = "",
  inputClassName: N = "",
  panelWidth: M = "min(440px, calc(100vw - 16px))",
  testId: F
}) {
  const E = dr(e), [w, D] = re(E), [$, R] = re(E.length), [W, K] = re(!1), [ne, ce] = re(!1), [ue, j] = re(null), ee = k(null), fe = k(null), Ie = k(null), L = k(!1), Pe = k(a === !0), pe = k(!1), J = k(a === !0), he = k(E.length), Ne = k("stay"), De = k(null), oe = k(w);
  oe.current = w;
  const I = k($);
  I.current = $;
  const ae = Xr(), V = $i();
  le(() => {
    if (!W && !a) {
      const H = dr(e);
      D(H), R(H.length);
    }
  }, [e, W]), le(() => {
    if (v) {
      K(!1);
      const H = dr(e);
      D(H), R(H.length);
    }
  }, [v]), le(() => {
    if (C && !v) {
      const H = ee.current;
      if (!H) return;
      H.focus(), H.setSelectionRange(w.length, w.length);
    }
  }, []), le(() => {
    const H = a === !0;
    Pe.current = H, J.current && !H && pe.current && (pe.current = !1, requestAnimationFrame(() => {
      const Ee = ee.current;
      if (!Ee || !Ee.isConnected) return;
      Ee.focus();
      const je = Math.min(he.current, Ee.value.length);
      Ee.setSelectionRange(je, je), R(je);
    })), J.current = H;
  }, [a]);
  const we = () => {
    const H = ee.current;
    H && R(H.selectionStart ?? H.value.length);
  }, me = Q(() => {
    const H = dr(e);
    D(H), R(H.length), De.current = null, j(null), r == null || r(H), requestAnimationFrame(() => {
      const Ee = ee.current;
      !Ee || Ee.ownerDocument.activeElement !== Ee || Ee.setSelectionRange(H.length, H.length);
    });
  }, [r, e]), Me = Q((H = "stay") => {
    if (L.current) return;
    const Ee = dr(oe.current), je = Ee !== e;
    De.current = oe.current, je && (D(Ee), r == null || r(Ee)), t(Ee, { changed: je, movement: H });
  }, [t, r, e]), Ae = Q(() => {
    v || !s || (he.current = $, Pe.current = !0, pe.current = !0, s());
  }, [$, s, v]), ht = Q((H, Ee) => {
    if (v) return oe.current;
    const je = oe.current, Oe = ee.current, Ct = Oe && Oe.ownerDocument.activeElement === Oe ? Oe.selectionStart ?? I.current : I.current, Fe = av(je, Ct, H, Ee ?? null);
    return oe.current = Fe.next, I.current = Fe.caret, he.current = Fe.caret, D(Fe.next), R(Fe.caret), j(null), De.current = null, r == null || r(Fe.next), requestAnimationFrame(() => {
      const tt = ee.current;
      if (!tt) return;
      tt.focus();
      const sn = Math.min(Fe.caret, tt.value.length);
      tt.setSelectionRange(sn, sn);
    }), Fe.next;
  }, [r, v]);
  Ns(n, () => ({
    insert(H, Ee) {
      ht(H, Ee ?? null);
    },
    focus() {
      requestAnimationFrame(() => {
        const H = ee.current;
        if (!H || !H.isConnected) return;
        H.focus();
        const Ee = Math.min(I.current, H.value.length);
        H.setSelectionRange(Ee, Ee);
      });
    },
    getDraft: () => oe.current,
    getCaret: () => I.current
  }), [ht]);
  const et = (H) => {
    if (v) return;
    const Ee = ht(H.insert, H.replaceRange ?? null);
    c == null || c(H, Ee);
  }, be = Pu(w, $), P = !v && W && !a && !Pe.current && !ne && ue !== w && l ? l({ draft: w, caret: $, fragment: be, empty: w.length === 0 }) : null, X = Ye(
    () => ((P == null ? void 0 : P.items) ?? []).map(cv),
    [P]
  ), ye = Ye(
    () => ((P == null ? void 0 : P.groups) ?? []).map((H) => ({ key: H.key, label: H.label })),
    [P]
  ), se = !!P && X.length > 0, te = (P == null ? void 0 : P.query) ?? "", Te = `${te}:${X.map((H) => H.id).join("|")}`, Le = !v && (W || a) && u ? u(w) : null, Ze = Le == null ? void 0 : Le.error, Ve = Ye(() => !d || v || Ze || !w ? [] : lv(w, d(w), { valid: !0 }), [d, w, Ze, v]), _ = Ve.some((H) => H.kind === "reference"), ve = (H) => {
    if (v) return;
    const Ee = H.target.value;
    let je = H.target.selectionStart ?? Ee.length;
    if (j(null), De.current = null, Ee.startsWith("=")) {
      const Oe = Ee.slice(1), Ct = Math.max(0, Math.min(Oe.length, je - 1));
      D(Oe), R(Ct), r == null || r(Oe), o == null || o(), requestAnimationFrame(() => {
        const Fe = ee.current;
        if (!Fe) return;
        const tt = Math.min(Ct, Fe.value.length);
        Fe.setSelectionRange(tt, tt);
      });
      return;
    }
    je = Math.max(0, Math.min(Ee.length, je)), D(Ee), R(je), r == null || r(Ee);
  }, Ue = (H) => {
    var Ee, je, Oe;
    if (v) {
      H.key === "Escape" && g && H.stopPropagation();
      return;
    }
    if (!(tn(H.nativeEvent) || ne)) {
      if (H.key === "F1" && s) {
        H.preventDefault(), H.stopPropagation(), Ae();
        return;
      }
      if (se) {
        if (H.key === "ArrowDown" || H.key === "ArrowUp") {
          H.preventDefault(), H.stopPropagation(), (Ee = Ie.current) == null || Ee.moveHighlight(H.key === "ArrowDown" ? 1 : -1);
          return;
        }
        if ((H.key === "Enter" || H.key === "Tab") && !H.shiftKey && (je = Ie.current) != null && je.activateHighlighted()) {
          H.preventDefault(), H.stopPropagation();
          return;
        }
        if (H.key === "Escape") {
          H.preventDefault(), H.stopPropagation(), j(w);
          return;
        }
      }
      if (H.key === "Enter") {
        if (H.preventDefault(), H.stopPropagation(), Ze && h) return;
        Me("stay");
        return;
      }
      if (H.key === "Tab") {
        const Ct = H.shiftKey ? "shift-tab" : "tab";
        if (Ze && h) {
          H.preventDefault();
          return;
        }
        m ? (H.preventDefault(), H.stopPropagation(), Me(Ct)) : Ne.current = Ct;
        return;
      }
      H.key === "Escape" && (H.preventDefault(), g && H.stopPropagation(), L.current = !0, De.current = null, me(), i == null || i(), (Oe = ee.current) == null || Oe.blur());
    }
  }, Ke = () => {
    if (Pe.current || a === !0) return;
    if (K(!1), j(null), v) {
      me();
      return;
    }
    if (L.current) {
      L.current = !1;
      const Oe = dr(e);
      D(Oe), R(Oe.length);
      return;
    }
    if (De.current === oe.current) return;
    const Ee = Ne.current;
    Ne.current = "stay";
    const je = u ? u(oe.current) : null;
    je != null && je.error && h || Me(Ee);
  }, ze = {
    ..._ ? { color: "transparent", caretColor: "var(--ui-input-text)" } : {},
    ...s ? { paddingRight: `${V.box + 8}px` } : {}
  }, Zt = !!(Le != null && Le.error) && Le.error === Le.result, Ht = !!Le && (f || !!Le.error);
  return /* @__PURE__ */ A(
    "div",
    {
      "data-formula-input-root": !0,
      ...F ? { "data-testid": F } : {},
      className: `relative inline-flex flex-col gap-1 ${S}`,
      onMouseDown: (H) => {
        H.target !== ee.current && H.preventDefault();
      },
      children: [
        /* @__PURE__ */ A("div", { ref: fe, className: "relative inline-flex w-full items-center", children: [
          _ && /* @__PURE__ */ p(
            "div",
            {
              "aria-hidden": "true",
              "data-formula-decorations": !0,
              className: `${rr("md")} pointer-events-none absolute inset-0 select-none whitespace-pre overflow-hidden border-transparent bg-transparent`,
              style: { paddingRight: s ? `${V.box + 8}px` : void 0 },
              children: Ve.map((H) => H.kind === "reference" && H.decoration ? /* @__PURE__ */ p(
                "span",
                {
                  "data-formula-reference": H.decoration.id ?? "",
                  className: H.decoration.className,
                  title: H.decoration.title,
                  style: {
                    ...H.decoration.color ? { color: H.decoration.color } : {},
                    ...H.decoration.backgroundColor ? { backgroundColor: H.decoration.backgroundColor } : {},
                    borderRadius: 2,
                    boxDecorationBreak: "clone",
                    WebkitBoxDecorationBreak: "clone"
                  },
                  children: H.text
                },
                `${H.start}:${H.end}`
              ) : /* @__PURE__ */ p("span", { children: H.text }, `${H.start}:${H.end}`))
            }
          ),
          /* @__PURE__ */ p(
            "input",
            {
              ref: ee,
              type: "text",
              role: "combobox",
              "aria-label": y,
              "aria-expanded": se,
              "aria-autocomplete": "list",
              "aria-invalid": Ze ? !0 : void 0,
              "aria-describedby": Ze ? ae : void 0,
              value: w,
              readOnly: v,
              placeholder: x,
              spellCheck: !1,
              autoComplete: "off",
              className: `${rr("md")} relative w-full ${N}`,
              style: ze,
              onChange: ve,
              onKeyDown: Ue,
              onKeyUp: we,
              onClick: we,
              onSelect: we,
              onCompositionStart: () => {
                ce(!0), j(null);
              },
              onCompositionEnd: () => {
                ce(!1), we();
              },
              onFocus: () => {
                v || (K(!0), j(null), De.current = null, L.current = !1, a !== !0 && (Pe.current = !1), we());
              },
              onBlur: Ke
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
              onMouseDown: (H) => {
                v || (H.preventDefault(), H.stopPropagation());
              },
              onClick: (H) => {
                v || (H.preventDefault(), H.stopPropagation(), Ae());
              },
              className: "absolute right-1.5 z-10 inline-flex items-center justify-center rounded text-[color:var(--ui-text-faint)] hover:text-[color:var(--ui-text-strong)] hover:bg-[var(--ui-item-hover-bg)] disabled:opacity-40 disabled:pointer-events-none",
              style: { width: V.box, height: V.box },
              children: /* @__PURE__ */ p(ad, { size: V.icon, strokeWidth: 2, "aria-hidden": "true" })
            }
          )
        ] }),
        Ht && Le && /* @__PURE__ */ A(
          "div",
          {
            "data-formula-preview": !0,
            "data-formula-error": Ze ? "true" : "false",
            className: "flex flex-wrap items-baseline gap-x-2 gap-y-0.5 px-0.5 text-xs leading-snug",
            children: [
              Le.equation && /* @__PURE__ */ A("span", { className: "tabular-nums text-[color:var(--ui-text-muted)]", "data-formula-equation": !0, children: [
                Le.equation.left,
                " ",
                Le.equation.right,
                " → ",
                Le.equation.result
              ] }),
              /* @__PURE__ */ p(
                "span",
                {
                  "data-formula-result": !0,
                  ...Zt ? { id: ae, role: "alert" } : {},
                  className: Ze ? "font-semibold text-red-600 dark:text-red-400" : "font-semibold text-[color:var(--ui-text-strong)]",
                  children: Le.result
                }
              ),
              Le.error && !Zt && /* @__PURE__ */ p("span", { id: ae, role: "alert", className: "text-red-600 dark:text-red-400", children: Le.error }),
              Le.detail && /* @__PURE__ */ p("span", { "data-formula-detail": !0, className: "break-words text-[color:var(--ui-text-muted)]", children: Le.detail })
            ]
          }
        ),
        se && P && /* @__PURE__ */ p(
          xu,
          {
            ref: Ie,
            mode: "inline",
            hideTrigger: !0,
            open: !0,
            anchorRef: fe,
            placeholder: "Formula suggestions",
            items: X,
            groups: ye,
            browseAll: P.browseAll ?? ye.length === 0,
            browseExpanded: P.browseExpanded ?? (ye.length > 0 && !P.query),
            expandableGroups: P.expandableGroups ?? !1,
            groupExpandMode: "single",
            highlightOnOpen: P.highlightOnOpen ?? te.trim().length > 0,
            query: te,
            panelWidth: M,
            maxMenuHeight: 280,
            onOpenChange: (H) => {
              H || j(w);
            },
            onSelect: (H) => {
              const Ee = P.items.find((je) => je.id === H.id);
              Ee && et(Ee);
            }
          },
          Te
        )
      ]
    }
  );
}
function rx({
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
  const [d, f] = re(""), h = Ye(() => zu(t, d), [t, d]), m = Ye(
    () => Ou(h, {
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
    qs,
    {
      open: !0,
      onClose: e,
      title: o,
      width: u,
      footer: /* @__PURE__ */ p(ec, { children: /* @__PURE__ */ p(Hr, { variant: "ghost", onClick: e, children: "Close" }) }),
      children: /* @__PURE__ */ A("div", { className: "flex flex-col gap-3 p-4", "data-formula-browser": !0, children: [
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
            className: `w-full ${rr("md")}`,
            "data-formula-browser-search": !0
          }
        ),
        m.length === 0 ? /* @__PURE__ */ p("p", { className: "py-6 text-center text-xs text-[color:var(--ui-text-muted)]", role: "status", children: a }) : /* @__PURE__ */ p("div", { className: "flex max-h-[55vh] flex-col gap-4 overflow-y-auto pr-1", "data-formula-browser-results": !0, children: m.map((v) => /* @__PURE__ */ A("section", { "data-formula-browser-group": v.key, className: "flex flex-col gap-1", children: [
          /* @__PURE__ */ p("h3", { className: "px-1 text-[11px] font-semibold uppercase tracking-wide text-[color:var(--ui-text-muted)]", children: v.label }),
          /* @__PURE__ */ p("ul", { role: "list", className: "flex flex-col gap-0.5", children: v.entries.map((y) => /* @__PURE__ */ p("li", { children: /* @__PURE__ */ p(
            "button",
            {
              type: "button",
              disabled: y.disabled,
              "data-formula-browser-entry": y.key,
              onClick: () => g(y),
              className: "flex w-full items-start gap-3 rounded-[var(--ui-radius-btn)] px-2 py-1.5 text-left transition-colors hover:bg-[var(--ui-item-hover-bg)] disabled:opacity-40 disabled:pointer-events-none",
              children: /* @__PURE__ */ A("span", { className: "min-w-0 flex-1", children: [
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
  un as ALL_COLUMNS_PRESET_ID,
  ri as ALL_COLUMNS_PRESET_NAME,
  zt as Button,
  hb as CardSection,
  $s as CheckMark,
  _l as Checkbox,
  Gv as Checklist,
  sb as ChromeHeader,
  ob as ContentRow,
  Fv as ContextMenu,
  Kv as ContextMenuDivider,
  Bv as ContextMenuItem,
  Hv as ContextMenuSub,
  oa as DATE_TIME_SUPPORTED_OPERATORS,
  Ty as DEFAULT_STAT_EXCLUDED_ROLES,
  gu as DRAG_ACTIVATION_DISTANCE,
  Zd as DROPDOWN_MAX_HEIGHT,
  Uv as DatePicker,
  jv as DialogProvider,
  Hg as DragGrip,
  Kr as DropdownItem,
  Oi as DropdownMenu,
  Ql as DropdownSubmenu,
  zs as DropdownThemeContext,
  $g as FONTS,
  Xv as FloatingChrome,
  Yv as FloatingToggle,
  Pg as FontMenu,
  db as FormatToolbar,
  rx as FormulaBrowserDialog,
  nx as FormulaInput,
  ay as GLIDE_COLUMN_STORE_PREFIX,
  ra as GLIDE_COLUMN_STORE_VERSION,
  qb as GhostValueText,
  Cy as GlideColumnManagerDialog,
  Pb as GlideViewMenu,
  rt as IS_COARSE,
  jd as IS_TOUCH_CAPABLE,
  zf as ItemManagerDropdown,
  qv as LongPressMenuProvider,
  nr as MORPH_EASE,
  Qt as MORPH_MS,
  Ts as MORPH_OPACITY_MS,
  zi as MenuHighlightContext,
  Gl as MenuSearchContext,
  qs as Modal,
  ec as ModalFooter,
  Hr as ModalFooterButton,
  pb as MorphActionField,
  Vg as MorphSearchField,
  Hl as NO_SELECTION_IDS,
  fb as NumberInput,
  mb as PickerField,
  Tv as PopoutWindowContext,
  ub as RICH_TEXT_STATE_IDLE,
  Jv as RadioList,
  Dg as RichTextEditor,
  Fg as SCRUB_PX_PER_STEP,
  xu as SearchMenu,
  ib as SectionHeader,
  rb as Seg,
  go as SelectionCheck,
  Kl as SelectionContext,
  Wl as SelectionFooter,
  _b as SelectionStatsBar,
  ab as StructureControls,
  Ks as SubmenuContext,
  Ov as TAB_PILL,
  uh as TB_BTN,
  Ui as TB_BTN_ICON,
  dh as TB_DANGER,
  oc as TB_DIVIDER,
  fh as TB_INPUT,
  nb as TB_NUM,
  ph as TB_PICKER,
  Qv as TB_ROW_LABEL,
  hh as TB_SEG,
  Zv as TB_TOGGLE,
  tb as TB_TOGGLE_OFF,
  eb as TB_TOGGLE_ON,
  jl as TabFace,
  Pv as ThemeProvider,
  zv as ThemeScope,
  vg as Token,
  yg as TokenChipView,
  Cg as TokenCompounds,
  Gi as ToolButton,
  fr as Tooltip,
  As as ZOOM_FROM,
  Mb as activeGlideColumnPresetId,
  Xy as addClockMinutes,
  Du as applyCalendarOffset,
  Nb as applyGlideColumnPreset,
  Nu as buildEditCommitBatch,
  Qg as buildSearchMenuRows,
  py as builtInAllColumnsPreset,
  of as buttonCloudOf,
  Yg as canEditRecordItem,
  ta as clampNumber,
  $u as clockMinutes,
  Yd as cloneOverlayClose,
  G as coarsePx,
  zb as commitEditOperation,
  Gg as composeEditedMultiText,
  Dy as computeSelectionStats,
  By as computeSelectionStatsChunked,
  hf as countHidden,
  $y as countReducer,
  tx as createCatalogSuggestionProvider,
  Ub as createClockAdapter,
  Yb as createDateAdapter,
  Gb as createDurationAdapter,
  Ob as createEditSession,
  ol as defaultGlideColumnLayout,
  Kb as defaultSelectionStatReducers,
  Ky as defaultSelectionStatView,
  Cb as deleteGlideColumnPreset,
  Ri as editCellKey,
  Tb as emptyGlideColumnStore,
  Ja as enterTarget,
  cb as escapeHtml,
  Jy as formatClockTime,
  tv as formatDateTimeOperator,
  Vb as formatDateValue,
  Qy as formatDurationValue,
  il as formatPickerValues,
  Cs as formulaCatalogCategory,
  Ou as formulaCatalogGroups,
  lv as formulaDecorationSegments,
  Pu as formulaFragmentAt,
  Jd as frameFromParts,
  kl as getCoarseScale,
  Pi as getDropdownClasses,
  $v as getHardwareKeyboard,
  Dv as getLastPointerType,
  jy as ghostCanReset,
  Wb as ghostOriginLabel,
  _y as ghostPresentation,
  Wy as ghostResetLabel,
  Hy as ghostValue,
  jb as ghostValueFromLayer,
  my as glideColumnPresetList,
  dy as glideColumnReorderTargetIndex,
  Ib as glideColumnStoreKey,
  oi as glideColumnZoneKeys,
  Ai as glideColumnZoneOfKey,
  uy as glideColumnZones,
  vy as glidePresetNameError,
  by as glidePresetWidths,
  Eb as groupGlideColumns,
  ba as groupSelectionState,
  iy as hasPickerMatch,
  rr as inputCls,
  av as insertFormulaText,
  _g as isDragActivated,
  $b as isGlideCellSelectable,
  tn as isImeConfirm,
  Yf as isInteractiveElement,
  jr as isLinkedBoundary,
  Av as isPhoneViewport,
  as as isTouchLike,
  Mu as iterateSelectionCells,
  ws as lastPickerSegment,
  bs as linkedParentOf,
  Xg as matchSearchItem,
  Oy as maxReducer,
  Py as meanReducer,
  Fb as medianReducer,
  zl as menuAttributesOf,
  Do as menuThemeOf,
  zy as minReducer,
  bb as moveGlideColumn,
  wg as nearestChainEdge,
  tl as nearestDragTarget,
  Ml as nearestOverlayOrigin,
  fy as nextGlideColumnMove,
  Su as normalizeEditOperation,
  ia as normalizeGlideColumnSpecs,
  pu as normalizeSpaces,
  Al as observeFrame,
  dn as orderByCatalogue,
  Vr as overlayMorphEnabled,
  Yy as parseCalendarOffset,
  Gy as parseClockInput,
  Vy as parseDateInput,
  sa as parseDurationInput,
  Ab as parseGlideColumnStore,
  Jg as parseSearchTags,
  ev as parseTypedMathInput,
  ny as pickerCommittedKeys,
  tr as pickerItemKey,
  wu as pickerItemLabel,
  ey as pickerSegments,
  Jb as planDateTimeEntry,
  Qb as planDateTimeMath,
  Zb as planDateTimeMathAcrossTargets,
  Xb as planDateTimePaste,
  My as planEditOperation,
  Vd as playOverlayClose,
  qd as playOverlayOpen,
  Ga as preprocessTokenHtml,
  gy as presetListFor,
  sv as previewTypedMath,
  Fy as rangeReducer,
  vr as readFrame,
  Db as remapGlideSpan,
  Sb as renameGlideColumnPreset,
  hy as reorderGlideColumn,
  wb as resetGlideColumnOrder,
  kg as resolveCompoundArrow,
  Nn as resolveGlideColumns,
  hr as resolvePickerSegment,
  rl as resolvePickerText,
  Ug as resolveRecordEdit,
  vb as revealGlideColumns,
  Wn as revealRowInScroller,
  Gd as safeAreaInsets,
  Xn as sameSelection,
  pg as sanitizeRichText,
  kb as saveGlideColumnPreset,
  Bg as scrubbedValue,
  zu as searchFormulaCatalog,
  wy as searchGlideColumns,
  bu as searchMenuContent,
  rf as segModeOf,
  Ry as selectionStatsRanges,
  Rb as serializeGlideColumnStore,
  Rv as setCoarseScale,
  xb as setGlideColumnFrozen,
  va as setSelected,
  cy as showAllGlideColumns,
  gb as snapshotGlideColumnLayout,
  ex as splitFormulaEntry,
  Og as steppedValue,
  dr as stripFormulaEntryPrefix,
  lb as stripRichText,
  mg as stripTokenWrappers,
  Ly as sumReducer,
  yb as toggleGlideColumn,
  ff as toggleSelected,
  _n as tokenChainAt,
  Wr as tokenChainAtBoundary,
  bg as tokenIndexAt,
  Ti as tokenKey,
  xg as tokenLinkFlags,
  Bb as uniqueCountReducer,
  oy as unknownPickerValues,
  Iv as useCoarse,
  Io as useCoarseItemTap,
  bt as useCoarseScale,
  er as useCoarseSize,
  To as useCurrentDocument,
  Di as useCurrentWindow,
  _v as useDialog,
  Rl as useDropdownPosition,
  Os as useDropdownTheme,
  Hb as useGlideSelectionStats,
  Lv as useHardwareKeyboard,
  tc as useInputSize,
  Bs as useItemSize,
  rn as useKitTheme,
  Wd as useLastPointerType,
  Wv as useLongPressOptOut,
  Hs as useMenuHighlight,
  Df as useMenuSearch,
  Ro as useOverlayMorph,
  Es as usePopoutWindow,
  si as usePortalTarget,
  Ol as useRevealRowOnOpen,
  Bl as useSelection,
  pf as useSelectionContext,
  ch as useSlidingPill,
  Vv as useTouchMode,
  Wg as useVerticalDragReorder,
  jg as verticalDragTransforms,
  Ud as visualViewportBox,
  Lb as withGlideCellSelectable
};
