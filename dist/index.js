"use client";
var Wu = Object.defineProperty;
var qu = (n, e, t) => e in n ? Wu(n, e, { enumerable: !0, configurable: !0, writable: !0, value: t }) : n[e] = t;
var Wi = (n, e, t) => qu(n, typeof e != "symbol" ? e + "" : e, t);
import { jsx as p, jsxs as A, Fragment as Et } from "react/jsx-runtime";
import St, { useContext as $n, createContext as Ln, useState as ie, useEffect as ue, useRef as C, useCallback as te, useLayoutEffect as mt, useMemo as Ue, useId as Xr, useImperativeHandle as Ns } from "react";
import * as yt from "@radix-ui/react-dropdown-menu";
import { Minus as Vu, Check as Sr, Search as wi, X as Cr, Pencil as Yu, CopyPlus as gl, Trash2 as is, RotateCcw as Qr, Plus as Eo, ChevronRight as fo, ChevronLeft as yl, ArrowUp as Uu, ArrowDown as Gu, ChevronDown as An, Underline as Ju, Strikethrough as Xu, RemoveFormatting as Qu, Link as Zu, ChevronUp as ed, GripVertical as td, Info as nd, Anchor as rd, Eye as so, Lock as id, PinOff as od, Pin as sd, Columns3 as vl, Copy as ad, BookOpen as ld } from "lucide-react";
import { computePosition as cd, offset as bl, flip as xl, shift as wl, size as ud, useFloating as dd, autoUpdate as fd } from "@floating-ui/react-dom";
import * as cr from "@radix-ui/react-dialog";
import { createPortal as To, flushSync as hd } from "react-dom";
import { mergeAttributes as pd, ReactNodeViewRenderer as md, NodeViewWrapper as gd, useEditor as yd, EditorContent as vd } from "@tiptap/react";
import { PluginKey as Mn, Plugin as Pn, Selection as qr, TextSelection as Xt, NodeSelection as cn, AllSelection as bd } from "@tiptap/pm/state";
import { DecorationSet as mi, Decoration as kl } from "@tiptap/pm/view";
import xd from "@tiptap/starter-kit";
import wd from "@tiptap/extension-placeholder";
import { TextStyle as kd, FontFamily as Sd, FontSize as Cd } from "@tiptap/extension-text-style";
import Nd from "@tiptap/extension-color";
import Md from "@tiptap/extension-link";
import Ed from "@tiptap/extension-underline";
import Td from "@tiptap/suggestion";
import { Mention as Ad } from "@tiptap/extension-mention";
import { createRoot as Rd } from "react-dom/client";
const Id = "[data-modal-stack]", Dd = 'a[href], button, input, select, textarea, [tabindex], [contenteditable="true"], [role="button"], [role="link"], [role="menuitem"], [role="option"], [role="checkbox"], [role="radio"], [role="switch"], [role="tab"]', ss = 'a[href], button:not(:disabled), input:not(:disabled), select:not(:disabled), textarea:not(:disabled), [tabindex]:not([tabindex="-1"]), [contenteditable="true"]', $d = 2, Ld = 4, ho = /* @__PURE__ */ new WeakMap();
function po(n) {
  if (!n || typeof n != "object") return !1;
  const e = n;
  return e.nodeType === 1 && typeof e.closest == "function" && typeof e.querySelectorAll == "function" && !!e.ownerDocument;
}
function hn(n) {
  if (!po(n)) return !1;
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
function ki(n) {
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
  if (po(n))
    e = n;
  else if (n && typeof n == "object") {
    const r = n.parentElement;
    po(r) && (e = r);
  }
  if (!e) return null;
  const t = e.closest(Dd);
  return hn(t) ? t : hn(e) ? e : null;
}
function zd(n) {
  return ho.get(n);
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
function Di(n) {
  let e = n ? zd(n) : void 0;
  if (e || (e = Od(), n && ho.set(n, e)), !n || typeof n.addEventListener != "function" || e.installed) return e;
  e.installed = !0;
  const t = (a) => ({
    el: a,
    seq: ++e.seq,
    ...ki(a)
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
  const e = ho.get(n);
  if (e)
    try {
      (t = e.cleanup) == null || t.call(e);
    } finally {
      e.cleanup = null, e.installed = !1, e.pointer = null, e.focused = null, e.lastRestore = null, ho.delete(n);
    }
}
typeof document < "u" && Di(document);
function Bd(n, e) {
  var d, f;
  const t = Di(n), r = (h) => hn(h) && hn(e) && e.contains(h), i = hn(n.activeElement) && !r(n.activeElement) ? n.activeElement : null, o = i && Hn(i) ? i : null, s = i ? ((d = t.focused) == null ? void 0 : d.el) === i ? t.focused.seq : ((f = t.pointer) == null ? void 0 : f.el) === i ? t.pointer.seq : 0 : 0, a = [t.pointer, t.focused].filter((h) => !!h && !r(h.el)).sort((h, m) => m.seq - h.seq)[0];
  let l = null, c = [], u = [];
  return a && a.seq > s ? Hn(a.el) ? (l = a.el, { next: c, prev: u } = ki(l)) : (c = a.next, u = a.prev) : o ? (l = o, { next: c, prev: u } = ki(l)) : a && (c = a.next, u = a.prev), { doc: n, opener: l, next: c, prev: u, openSeq: ++t.openSeq };
}
function Kd(n, e) {
  const t = n.doc, r = Di(t), i = hn(t.activeElement) ? t.activeElement : null, o = !!i && po(e) && e.contains(i), s = i && !o && Hn(i) ? i : null;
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
  return n != null && n.document && Di(n.document), /* @__PURE__ */ p(Hd, { value: n, children: e });
}
const Av = Object.assign(Ms, {
  Provider: _d
});
function Es() {
  const n = $n(Ms);
  return n != null && n.document && Di(n.document), n;
}
function si() {
  const n = Es();
  return n ? n.document.body : null;
}
function Ao() {
  const n = Es();
  return n ? n.document : typeof document < "u" ? document : null;
}
function $i() {
  return Es() ?? (typeof window < "u" ? window : null);
}
const ai = typeof window < "u", it = ai && window.matchMedia("(pointer: coarse)").matches, jd = ai && (window.matchMedia("(any-pointer: coarse)").matches || navigator.maxTouchPoints > 0);
function Rv() {
  return ai && window.matchMedia("(max-width: 600px)").matches;
}
let Ro = 0.5;
const Si = /* @__PURE__ */ new Set();
function Iv(n) {
  Ro = Math.max(0, Math.min(1, n)), Si.forEach((e) => e());
}
function Sl() {
  return Ro;
}
function Dv() {
  const [, n] = ie(0);
  return ue(() => {
    const e = () => n((t) => t + 1);
    return Si.add(e), () => {
      Si.delete(e);
    };
  }, []), it && Ro > 0;
}
function bt() {
  const [, n] = ie(0);
  return ue(() => {
    const e = () => n((t) => t + 1);
    return Si.add(e), () => {
      Si.delete(e);
    };
  }, []), Ro;
}
function Q(n, e, t) {
  return it ? Math.round(n + (e - n) * t) : n;
}
function er(n, e) {
  const t = bt();
  return it && t > 0 ? {
    padding: `${Q(n.py, e.py, t)}px ${Q(n.px, e.px, t)}px`,
    fontSize: `${Q(n.fs, e.fs, t)}px`
  } : { padding: `${n.py}px ${n.px}px`, fontSize: `${n.fs}px` };
}
function Li() {
  const n = bt(), e = it && n > 0;
  return {
    box: e ? Q(28, 36, n) : 20,
    icon: e ? Q(16, 20, n) : 14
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
function $v() {
  return Br;
}
function Wd() {
  const [, n] = ie(0), e = C(Br);
  return ue(() => {
    const t = () => {
      e.current !== Br && (e.current = Br, n((r) => r + 1));
    };
    return ls.add(t), () => {
      ls.delete(t);
    };
  }, []), Br;
}
const Cl = ["(any-hover: hover)", "(any-pointer: fine)"];
function Nl() {
  return ai ? Cl.some((n) => window.matchMedia(n).matches) : !1;
}
let mo = Nl();
const cs = /* @__PURE__ */ new Set();
function ya(n) {
  mo !== n && (mo = n, cs.forEach((e) => e()));
}
var ml;
if (ai) {
  const n = () => ya(Nl());
  for (const s of Cl) {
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
function Lv() {
  return mo;
}
function Pv() {
  const [, n] = ie(0);
  return ue(() => {
    const e = () => n((t) => t + 1);
    return cs.add(e), () => {
      cs.delete(e);
    };
  }, []), mo;
}
const Qt = 220, nr = "cubic-bezier(0.32, 0.72, 0, 1)", Ts = 170, As = 0.94;
function Ml(n, e) {
  return `translate(${e.left - n.left}px, ${e.top - n.top}px) scale(${e.width / n.width}, ${e.height / n.height})`;
}
function Vr(n) {
  return n === !1 || typeof window > "u" ? !1 : !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
function go(n, e, t, r) {
  const i = ++n.current, o = e.getBoundingClientRect();
  e.style.transition = "none", e.style.transform = Ml(o, t), e.style.transformOrigin = "0 0", e.getBoundingClientRect(), requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      n.current === i && (e.style.transition = `transform ${Qt}ms ${nr}, opacity 180ms ease`, e.style.transform = "none", window.setTimeout(() => {
        n.current === i && (e.style.transition = "", e.style.transform = "", e.style.transformOrigin = "", r == null || r());
      }, Qt + 80));
    });
  });
}
function El(n, e) {
  const t = e.left + e.width / 2, r = e.top + e.height / 2;
  return {
    x: t < n.left ? 0 : t > n.left + n.width ? 1 : 0.5,
    y: r < n.top ? 0 : r > n.top + n.height ? 1 : 0.5
  };
}
function Tl(n, e) {
  const t = (e == null ? void 0 : e()) ?? null;
  if (!t) return { x: 0.5, y: 0.5 };
  const r = n.getBoundingClientRect();
  return El({ left: r.left, top: r.top, width: r.width, height: r.height }, t);
}
function qd(n, e, t, r) {
  const i = ++n.current;
  e.style.visibility = "", e.style.pointerEvents = "", e.style.transition = "none", e.style.transformOrigin = "50% 50%", e.style.transform = `scale(${As})`, e.style.opacity = "0", e.getBoundingClientRect(), requestAnimationFrame(() => {
    n.current === i && requestAnimationFrame(() => {
      if (n.current !== i) return;
      const o = Tl(e, t);
      e.style.transformOrigin = `${o.x * 100}% ${o.y * 100}%`, e.style.transition = `transform ${Qt}ms ${nr}, opacity ${Ts}ms ease`, e.style.transform = "none", e.style.opacity = "", window.setTimeout(() => {
        n.current === i && (e.style.transition = "", e.style.transform = "", e.style.transformOrigin = "", e.style.opacity = "", r == null || r());
      }, Qt + 60);
    });
  });
}
function Vd(n, e, t, r) {
  const i = ++n.current, o = { transition: e.style.transition, transform: e.style.transform, transformOrigin: e.style.transformOrigin, opacity: e.style.opacity, pointerEvents: e.style.pointerEvents, visibility: e.style.visibility }, s = Tl(e, t);
  e.style.transition = `transform ${Qt}ms ${nr}, opacity ${Ts}ms ease`, e.style.transformOrigin = `${s.x * 100}% ${s.y * 100}%`, e.style.transform = `scale(${As})`, e.style.opacity = "0", e.style.pointerEvents = "none", window.setTimeout(() => {
    n.current === i && (e.style.visibility = "hidden", r == null || r(), requestAnimationFrame(() => {
      n.current !== i || e.isConnected || (e.style.transition = o.transition, e.style.transform = o.transform, e.style.transformOrigin = o.transformOrigin, e.style.opacity = o.opacity, e.style.pointerEvents = o.pointerEvents, e.style.visibility = o.visibility);
    }));
  }, Qt + 60);
}
function Yd(n, e, t) {
  const r = n.cloneNode(!0), i = n.getBoundingClientRect(), o = i.width > 0 || i.height > 0 ? i : t ?? i;
  r.setAttribute("data-morph-clone", ""), r.setAttribute("aria-hidden", "true"), r.style.pointerEvents = "none", r.style.position = "fixed", r.style.left = `${o.left}px`, r.style.top = `${o.top}px`, r.style.margin = "0", r.style.visibility = "visible", r.style.transition = "none";
  const s = (e == null ? void 0 : e()) ?? null, a = s ? El({ left: o.left, top: o.top, width: o.width, height: o.height }, s) : { x: 0.5, y: 0.5 };
  r.style.transformOrigin = `${a.x * 100}% ${a.y * 100}%`, n.ownerDocument.body.appendChild(r), r.getBoundingClientRect(), requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      r.isConnected && (r.style.transition = `transform ${Qt}ms ${nr}, opacity ${Ts}ms ease`, r.style.transform = `scale(${As})`, r.style.opacity = "0", window.setTimeout(() => {
        r.isConnected && r.remove();
      }, Qt + 60));
    });
  });
}
function Io(n) {
  const e = C(null), [t, r] = ie(!1), i = C(null), o = C(0), s = te((m) => {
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
  }, []), a = te(() => {
    const m = e.current;
    if (!m || getComputedStyle(m).transform !== "none") return;
    const g = m.getBoundingClientRect();
    (g.width > 0 || g.height > 0) && (i.current = { left: g.left, top: g.top, width: g.width, height: g.height });
  }, []), l = C(n.visible);
  l.current = n.visible;
  const c = C(n.visible), u = C(n.anchor ?? null);
  u.current = n.anchor ?? null;
  const d = C(n.onClosed);
  d.current = n.onClosed;
  const f = C(n.morph !== !1);
  f.current = n.morph !== !1;
  const h = C(0);
  return mt(() => {
    if (!t || !l.current || !Vr(f.current)) return;
    const m = e.current;
    m && qd(h, m, u.current);
  }, [t, n.visible]), ue(() => {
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
  }, [n.visible]), ue(() => {
    if (!t || !l.current) return;
    const m = (g) => {
      const v = e.current;
      v && v.contains(g.target) && g.stopImmediatePropagation();
    };
    return document.addEventListener("wheel", m, { capture: !0 }), () => document.removeEventListener("wheel", m, { capture: !0 });
  }, [t]), ue(() => {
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
function Al(n) {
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
const vi = /* @__PURE__ */ new WeakMap();
function Xd(n, e) {
  const t = vi.get(n);
  if (!t) return;
  t.raf = 0;
  const r = vr(n), i = Al(r);
  if (i !== t.lastKey) {
    t.lastKey = i;
    for (const o of [...e]) o(r);
  }
}
function Qd(n) {
  const e = /* @__PURE__ */ new Set(), t = vr(n), r = {
    refs: 0,
    callbacks: e,
    lastKey: Al(t),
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
  }, vi.set(n, r), r;
}
function Rl(n, e) {
  let t = vi.get(n);
  return t || (t = Qd(n)), t.refs += 1, t.callbacks.add(e), e(vr(n)), () => {
    const r = vi.get(n);
    r && (r.callbacks.delete(e), r.refs = Math.max(0, r.refs - 1), !(r.refs > 0) && (r.cleanup(), vi.delete(n)));
  };
}
const Zd = 384;
function Il({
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
  const u = $i(), d = C(u);
  d.current = u;
  const f = C(c);
  f.current = c, mt(() => {
    if (!t) return;
    let h = 0, m = !1;
    const g = () => {
      h || (h = requestAnimationFrame(v));
    }, v = () => {
      if (h = 0, m) return;
      const F = d.current, E = n.current, w = e.current;
      if (!F || !E || !w || !w.isConnected) return;
      const I = (r == null ? void 0 : r.current) ?? w, R = vr(F).usable, D = a ?? Number.POSITIVE_INFINITY, V = Math.min(l, D), q = Math.max(0, w.offsetHeight - I.offsetHeight), U = Math.max(V, Math.ceil(I.scrollHeight + q)), oe = Math.min(U, D);
      w.style.maxHeight = `${oe}px`;
      let ae = oe;
      const j = i == null ? void 0 : i.current;
      cd(j ? {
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
          xl({ boundary: R, padding: s, fallbackStrategy: "bestFit" }),
          wl({ boundary: R, padding: s, mainAxis: !1 }),
          ud({
            boundary: R,
            padding: s,
            apply({ availableHeight: ce }) {
              ae = Math.max(V, Math.floor(Math.min(D, ce))), w.style.maxHeight = `${ae}px`;
            }
          })
        ]
      }).then(({ x: ce, y: Re, placement: $ }) => {
        m || !Number.isFinite(ce) || !Number.isFinite(Re) || f.current({
          top: Math.round(Re),
          left: Math.round(ce),
          maxH: ae,
          side: $.startsWith("top") ? "top" : "bottom",
          ready: !0
        });
      });
    };
    v();
    const y = d.current, x = (y == null ? void 0 : y.document) ?? null, S = (F) => {
      const E = F ?? (y ? vr(y) : null);
      E && E.scale > 1 || g();
    }, k = (F) => {
      var w, I;
      const E = F.target;
      E && ((w = e.current) != null && w.contains(E) || (I = r == null ? void 0 : r.current) != null && I.contains(E)) || g();
    }, N = y ? Rl(y, S) : () => {
    };
    x == null || x.addEventListener("scroll", k, { capture: !0, passive: !0 });
    let M = null;
    return typeof ResizeObserver < "u" && (M = new ResizeObserver(() => g()), n.current && M.observe(n.current), e.current && M.observe(e.current), r != null && r.current && M.observe(r.current)), () => {
      m = !0, h && cancelAnimationFrame(h), N(), x == null || x.removeEventListener("scroll", k, { capture: !0 }), M == null || M.disconnect();
    };
  }, [t, n, e, r, i, o, s, a, l]);
}
const ef = 14, tf = 900, Dl = 1e3;
let zr = { at: 0, target: null, x: 0, y: 0 };
typeof document < "u" && document.addEventListener("pointerdown", (n) => {
  zr = { at: Date.now(), target: n.target, x: n.clientX, y: n.clientY };
}, !0);
const nf = 12;
function $l(n, e) {
  const t = Date.now() - zr.at < Dl, r = Math.hypot(e.clientX - zr.x, e.clientY - zr.y) <= nf, i = !!zr.target && n.contains(zr.target);
  return it && t && r && !i;
}
function Ll() {
  const n = C(!1);
  return { onClick: (r) => {
    const i = r.currentTarget;
    n.current = !!i && $l(i, r);
  }, takeGhost: () => {
    const r = n.current;
    return n.current = !1, r;
  } };
}
function Do(n, e = !1) {
  const t = Ll(), r = C(null), i = C(0), o = (u, d, f) => {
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
    !it || e || u.pointerType !== "touch" || (r.current = { x: u.clientX, y: u.clientY, t: Date.now(), doc: u.currentTarget.ownerDocument });
  }, a = (u) => {
    if (!it || e || u.pointerType !== "touch") return;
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
  }, c = () => Date.now() - i.current < Dl;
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
function Pl(n) {
  return $r == null || $r(), $r = n, () => {
    $r === n && ($r = null);
  };
}
const zl = Ln(null);
function Rs(n, e) {
  const t = n.mode ?? (e == null ? void 0 : e.mode) ?? "dark", r = n.surface ?? (e == null ? void 0 : e.surface) ?? "neutral", i = n.context ?? (e == null ? void 0 : e.context) ?? "surface", o = n.accent ?? (e == null ? void 0 : e.identityAccent) ?? "zinc", s = n.accent !== void 0 && n.surface === void 0 && n.context === void 0;
  return { mode: t, accent: i === "chrome" || r === "accent" || s ? o : "zinc", identityAccent: o, surface: r, context: i };
}
function Is({ theme: n, children: e }) {
  return /* @__PURE__ */ p(zl.Provider, { value: n, children: e });
}
function zv({ mode: n, accent: e, surface: t, context: r, children: i }) {
  const o = rn();
  return /* @__PURE__ */ p(Is, { theme: Rs({ mode: n, accent: e, surface: t, context: r }, o), children: i });
}
function Ov({ mode: n, accent: e, surface: t, context: r, children: i, className: o, style: s }) {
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
  return $n(zl);
}
function $o(n, e = "dark") {
  return n ? n.context === "surface" ? n.mode : n.mode === "light" ? "light" : n.accent === "emerald" ? "emerald" : n.accent === "blue" ? "blue" : "dark" : e;
}
function Ol(n, e) {
  if (n)
    return (n === "light" || n === "dark") && e ? {
      theme: n,
      attrs: { "data-theme": n, "data-mode": n, "data-accent": e.accent }
    } : { theme: n, attrs: { "data-theme": n } };
  if (!e) return { theme: "dark", attrs: { "data-theme": "dark" } };
  if (e.context === "chrome") {
    const t = $o(e);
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
function Fl({
  open: n,
  row: e,
  block: t = "nearest",
  scroller: r,
  ready: i
}) {
  const o = C(!1), s = C(!1), a = C(!1), l = C({ row: e, scroller: r, block: t });
  l.current = { row: e, scroller: r, block: t };
  const c = te(() => {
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
  }, [n]), ue(() => {
    if (!n || i !== !0 || !a.current) return;
    const u = requestAnimationFrame(() => {
      if (!a.current || (a.current = !1, o.current)) return;
      const { row: d, scroller: f } = l.current;
      Wn(d(), "nearest", (f == null ? void 0 : f()) ?? null);
    });
    return () => cancelAnimationFrame(u);
  }, [n, i]), { engagedRef: o, engage: c };
}
const Bl = "[data-sticky-header]";
function uf(n) {
  const e = n.querySelectorAll(Bl);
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
    for (const s of n.querySelectorAll(`${Bl}[data-stuck]`))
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
function Kl(n) {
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
  } = n, [f, h] = ie(() => dn(t, r)), m = Ue(() => new Set(s ?? []), [s]), g = Ue(() => new Set(f), [f]), v = o !== void 0 && f.length >= o, y = !Xn(f, t), x = te((I) => {
    if (m.has(I)) return;
    const R = g.has(I), D = ff(f, I, r, { max: o, disabledIds: s });
    Xn(D, f) || (h(D), d == null || d(D), u == null || u(I, !R));
  }, [f, g, m, r, o, s, u, d]), S = te((I) => {
    const R = I.filter((q) => !m.has(q)), D = ba(f, R), V = va(f, R, D !== "all", r, { max: o, disabledIds: s });
    Xn(V, f) || (h(V), d == null || d(V));
  }, [f, m, r, o, s, d]), k = te((I, R = i ?? r) => {
    const D = va(f, R, I, r, { max: o, disabledIds: s });
    Xn(D, f) || (h(D), d == null || d(D));
  }, [f, i, r, o, s, d]), N = te(() => {
    f.length !== 0 && (h([]), d == null || d([]));
  }, [f, d]), M = te((I) => {
    h(dn(I ?? t, r));
  }, [t, r]), F = te(() => !c || Xn(f, t) ? !1 : (c(dn(f, r)), !0), [c, f, t, r]), E = te(() => !l || Xn(f, t) ? !1 : (l(dn(f, r)), !0), [l, f, t, r]), w = te((I) => ba(f, I), [f]);
  return {
    mode: e,
    indicator: a,
    draft: f,
    count: f.length,
    max: o,
    atMax: v,
    dirty: y,
    hiddenCount: hf(f, r, i),
    isSelected: (I) => g.has(I),
    isDisabled: (I) => m.has(I),
    canToggle: (I) => !m.has(I) && (g.has(I) || !v),
    toggle: x,
    toggleGroup: S,
    setAll: k,
    clear: N,
    reset: M,
    commit: F,
    flush: E,
    cancel: M,
    groupState: w
  };
}
const Hl = Ln(null), pf = () => $n(Hl), _l = df;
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
function jl({ checked: n, onChange: e, disabled: t = !1, label: r, id: i, className: o = "", labelClassName: s = "", theme: a, variant: l = "pill", tone: c = "accent", block: u = !1 }) {
  const d = l !== "plain", f = bt(), h = Q(16, 20, f), m = Q(12, 14, f), g = Q(12, 14, f), v = Q(12, 16, f), y = Q(10, 12, f), x = Q(8, 10, f);
  return /* @__PURE__ */ A(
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
function Wl({ icon: n, collapse: e = !1, iconWithLabel: t = !0, active: r = !1, gap: i = 6, reserve: o, roll: s = "up", coarseReveal: a = !1, children: l }) {
  const c = !!n, u = a && it, d = u ? " delay-200" : "", f = u ? vf : mf, h = u ? bf : gf, m = u ? xf : yf, g = c && !t, v = !!e, y = r || !v, x = !g || v && !r, S = wf(n), [k, N] = ie({ sig: S, node: n }), [M, F] = ie(null);
  S !== k.sig && (N({ sig: S, node: n }), F(k.node)), ue(() => {
    if (M == null) return;
    const w = window.setTimeout(() => F(null), 200);
    return () => window.clearTimeout(w);
  }, [M]);
  const E = M == null ? n : /* @__PURE__ */ A("span", { className: "relative inline-flex items-center justify-center overflow-hidden", children: [
    /* @__PURE__ */ p("span", { "aria-hidden": !0, className: `ui-icon-roll-out${s === "down" ? "-down" : ""} absolute inset-0 inline-flex items-center justify-center`, children: M }, `out:${k.sig}`),
    /* @__PURE__ */ p("span", { className: `ui-icon-roll-in${s === "down" ? "-down" : ""} inline-flex items-center justify-center`, children: n }, `in:${S}`)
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
const Fv = {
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
  onPointerDown: S,
  onPointerUp: k,
  onPointerCancel: N,
  disabled: M,
  ...F
}) {
  const E = rn(), w = e ?? (E == null ? void 0 : E.mode) ?? "light", I = t ?? of(E), R = er({ px: 10, py: 6, fs: 12 }, { px: 14, py: 9, fs: 14 }), D = er({ px: 12, py: 6, fs: 12 }, { px: 16, py: 9, fs: 14 }), V = er({ px: 12, py: 6, fs: 12 }, { px: 16, py: 10, fs: 14 }), q = "", U = "", oe = `${a ? "ui-reveal " : ""}ui-press inline-flex items-center font-semibold transition-colors cursor-pointer select-none whitespace-nowrap disabled:opacity-40 disabled:cursor-not-allowed`, ae = "rounded", j = "rounded-[var(--ui-radius-btn)]", J = {
    light: {
      active: "text-white",
      inactive: "text-zinc-500 hover:text-zinc-900"
    },
    dark: {
      active: "text-zinc-900",
      inactive: "text-zinc-400 hover:text-zinc-200"
    }
  }, ce = {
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
  }, Re = {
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
  }, Fe = { base: `${U} bg-[var(--ui-btn-solid-bg)] hover:bg-[var(--ui-btn-solid-hover-bg)] border border-[color:var(--ui-btn-solid-border)] hover:border-[color:var(--ui-btn-solid-hover-border)] text-[color:var(--ui-btn-solid-text)]`, open: "bg-[var(--ui-btn-solid-hover-bg)]!" }, De = {
    light: {
      subtle: { base: `${q} text-zinc-600 hover:bg-[var(--ui-btn-hover-bg)]`, open: "bg-[var(--ui-btn-hover-bg)]! text-zinc-900" },
      /* The primary fill is the identity header step, mode-independent (the
         app header is always dark chrome). Read from the `data-identity-accent`
         block the button carries, so a neutral modal keeps its project CTA. */
      primary: { base: `${U} bg-[var(--ui-btn-primary-bg)] hover:bg-[var(--ui-btn-primary-hover-bg)] text-white`, open: "bg-[var(--ui-btn-primary-hover-bg)]!" },
      solid: Fe,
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
      primary: { base: `${U} bg-[var(--ui-btn-primary-bg)] hover:bg-[var(--ui-btn-primary-hover-bg)] text-white`, open: "bg-[var(--ui-btn-primary-hover-bg)]!" },
      solid: Fe,
      outline: {
        base: `${q} text-zinc-300 shadow-[inset_0_0_0_1px_var(--ui-border-strong)] hover:bg-[var(--ui-btn-hover-bg)] hover:text-zinc-100`,
        open: "bg-[var(--ui-btn-hover-bg)]! text-zinc-100"
      },
      "danger-ghost": { base: `${q} text-red-400 hover:bg-rose-950/40`, open: "bg-rose-950/40!" }
    }
  }, Ce = F["data-state"] === "open", le = De[w][n], ge = n === "primary" || n === "solid" ? D : n.startsWith("tab") ? V : R, xe = it ? { padding: "8px 12px", fontSize: "14px", lineHeight: "20px", border: "1px solid transparent" } : { padding: "6px 8px", fontSize: "12px", lineHeight: "16px", border: "1px solid transparent" }, we = Q(6, 8, bt()), P = Q(28, 40, bt()), W = I === "emerald" ? "emerald" : I ? "blue" : null, K = t === "emerald" ? "emerald" : t ? "blue" : (E == null ? void 0 : E.identityAccent) ?? "zinc", fe = "bg-[var(--ui-btn-active-bg)]! text-[color:var(--ui-btn-active-text)]!", ye = {
    info: "bg-blue-600! hover:bg-blue-500! text-white!",
    success: "bg-emerald-600! hover:bg-emerald-500! text-white!",
    warning: "bg-amber-500! hover:bg-amber-400! text-zinc-950!",
    danger: "bg-rose-600! hover:bg-rose-500! text-white!"
  };
  let Ke;
  if (n === "tab") {
    const ve = J[w];
    Ke = `${ae} ${r ? W ? ce[W].active : ve.active : W ? ce[W][w === "light" ? "inactiveLight" : "inactiveDark"] : ve.inactive}`;
  } else if (n === "tab-header") {
    const ve = W ? r ? $[W].active : $[W].inactive : r ? Re.active : Re.inactive;
    Ke = `${ae} ${ve} ${Ce ? W ? $[W].open : Re.open : ""}`;
  } else
    Ke = `${j} ${le.base} ${Ce ? le.open : ""}`, r && (Ke = `${Ke} ${i === "neutral" ? fe : ye[i]}`);
  const Se = !!d && !o, je = o ? { width: P, height: P, padding: 0, gap: 0 } : s === "minimal" ? { ...xe, gap: Se ? 0 : we } : { ...ge, gap: Se ? 0 : we }, tt = Do(() => {
  }, M);
  return /* @__PURE__ */ p(
    "button",
    {
      type: v,
      "data-mode": w,
      "data-accent": E == null ? void 0 : E.accent,
      "data-surface": E == null ? void 0 : E.surface,
      "data-identity-accent": K,
      className: `${oe} ${o ? "justify-center" : ""} ${Se ? "group" : ""} ${Ke} ${g}`,
      "aria-pressed": r && !n.startsWith("tab") ? !0 : void 0,
      "data-active": r || void 0,
      style: je,
      disabled: M,
      onPointerDown: (ve) => {
        tt.onPointerDown(ve), S == null || S(ve);
      },
      onPointerUp: (ve) => {
        tt.onPointerUp(ve), k == null || k(ve);
      },
      onPointerCancel: (ve) => {
        tt.onPointerCancel(), N == null || N(ve);
      },
      onClick: (ve) => x == null ? void 0 : x(ve),
      ...F,
      children: o ? y : /* @__PURE__ */ p(
        Wl,
        {
          icon: d,
          collapse: f,
          iconWithLabel: h,
          coarseReveal: m,
          active: r && (n.startsWith("tab") || l),
          gap: we,
          reserve: c,
          roll: u,
          children: y
        }
      )
    }
  );
}
function yo({
  checked: n,
  indeterminate: e = !1,
  disabled: t = !1,
  indicator: r = "box",
  size: i,
  className: o = ""
}) {
  const s = bt(), a = i ?? Q(14, 18, s);
  return r === "check" ? /* @__PURE__ */ p(
    "span",
    {
      "data-selection-check": "check",
      className: `inline-flex shrink-0 items-center justify-center ${t ? "opacity-40" : ""} ${o}`,
      style: { width: a, height: a },
      "aria-hidden": !0,
      children: e ? /* @__PURE__ */ p(Vu, { size: a, strokeWidth: 2.5, className: "text-[color:var(--ui-check-accent)]" }) : n ? /* @__PURE__ */ p(Sr, { size: a, strokeWidth: 2.5, className: "text-[color:var(--ui-check-accent)]" }) : null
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
function ql({
  count: n,
  max: e,
  hiddenCount: t = 0,
  onClear: r,
  hero: i,
  clear: o = !0,
  theme: s,
  className: a = ""
}) {
  const l = bt(), c = Q(10, 14, l), u = Q(6, 9, l), d = Q(11, 13, l), f = s === "light" ? "light" : "dark", h = s === "emerald" ? "emerald" : s === "blue" ? !0 : void 0, m = e !== void 0 ? `${n} of ${e} selected` : `${n} selected`;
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
function Vo(n) {
  return typeof n.pointerId == "number" ? n.pointerId : 0;
}
function Vl(n) {
  return n.pointerType !== "touch";
}
class kf {
  constructor() {
    Wi(this, "coords", /* @__PURE__ */ new Map());
    Wi(this, "seed", null);
    Wi(this, "decisions", /* @__PURE__ */ new WeakMap());
  }
  /** Seed the baseline with the point of a deliberate trigger/context open. */
  seedAt(e) {
    this.seed = { x: e.x, y: e.y, pointerId: e.pointerId };
  }
  /** Record a pointerdown coordinate (a deliberate press, never a hover). */
  handleDown(e) {
    this.coords.set(Vo(e), { x: e.clientX, y: e.clientY });
  }
  /** Forget a cancelled pointer's baseline. */
  handleCancel(e) {
    this.coords.delete(Vo(e));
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
    if (!Vl(e)) return !1;
    const t = Vo(e), r = { x: e.clientX, y: e.clientY }, i = this.coords.get(t) ?? (this.seed && (this.seed.pointerId === void 0 || this.seed.pointerId === t) ? this.seed : void 0);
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
function Yl(n, e) {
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
function Pi(n, e) {
  ue(() => {
    if (n)
      return Cf(n), () => Nf(n);
  }, [n]);
  const t = e == null ? void 0 : e.x, r = e == null ? void 0 : e.y;
  ue(() => {
    !n || t === void 0 || r === void 0 || Yl(n, { clientX: t, clientY: r });
  }, [n, t, r]);
}
function Lo(n) {
  const e = n, t = n.target, r = (t == null ? void 0 : t.ownerDocument) ?? (typeof document < "u" ? document : null);
  if (!r || !Vl(e)) return !1;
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
    padding: `${Q(8, 12, n)}px ${Q(12, 16, n)}px`,
    fontSize: `${Q(12, 14, n)}px`,
    lineHeight: `${Q(18, 22, n)}px`
  };
}
function Af() {
  const n = bt();
  return {
    paddingLeft: `${Q(12, 16, n) + Q(10, 14, n)}px`
  };
}
function Ul() {
  const n = bt();
  return {
    padding: `${Q(6, 9, n)}px ${Q(12, 16, n)}px ${Q(2, 3, n)}px`,
    fontSize: `${Q(10, 11, n)}px`,
    lineHeight: `${Q(14, 16, n)}px`
  };
}
const Rf = (n) => n ? "px-4 py-3 text-sm" : "px-3 py-2 text-xs", wa = (n) => n ? "px-3 pt-3 pb-2" : "px-3 pt-2 pb-1", If = (n) => n ? "text-xs" : "text-[10px]";
function zi(n) {
  const e = it && Sl() > 0;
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
function Gl(n) {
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
} }), Oi = Ln(null), Hs = () => $n(Oi), Jl = Ln({ query: "", setQuery: () => {
} }), Df = () => $n(Jl), Xl = Ln(null), $f = () => $n(Xl), Lf = () => !0;
function Po(n) {
  const e = C([]), [t, r] = ie(-1), [i, o] = ie(!1), [s, a] = ie(0), l = te((m) => (e.current = [...e.current, m], a((g) => g + 1), () => {
    e.current = e.current.filter((g) => g !== m), a((g) => g + 1);
  }), []), c = C(-1), u = C(!1), d = te((m, g) => {
    const v = g === "pointer";
    c.current === m && u.current === v || (c.current = m, u.current = v, r(m), o(v));
  }, []), f = te(() => {
    u.current && (u.current = !1, c.current = -1, o(!1), r(-1));
  }, []);
  return Ue(() => ({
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
function Ql(n) {
  const e = Hs(), t = C(e);
  t.current = e;
  const r = C(null);
  ue(() => {
    var c, u;
    const l = { label: n.label(), activate: n.activate, group: ((c = n.group) == null ? void 0 : c.trim()) || void 0, itemId: n.itemId };
    return r.current = l, (u = t.current) == null ? void 0 : u.register(l);
  }, []);
  const i = e && r.current ? e.items.indexOf(r.current) : -1, o = !!e && !n.disabled && i >= 0 && i === e.highlightedIndex;
  return { api: e, myIndex: i, highlighted: o, setPointer: (l) => {
    !n.disabled && e && l >= 0 && e.setHighlighted(l, "pointer");
  }, pointerMove: (l) => {
    !n.disabled && e && i >= 0 && Lo(l.nativeEvent) && e.setHighlighted(i, "pointer");
  } };
}
function _s(n, e, t, r) {
  const i = C(-1);
  i.current = e.highlightedIndex;
  const o = C(e);
  o.current = e;
  const s = C(n);
  s.current = n;
  const a = C(r);
  a.current = r;
  const l = C({ text: "", time: 0 }), c = C(!1);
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
        u.preventDefault(), u.stopImmediatePropagation(), (k = (S = a.current) == null ? void 0 : S.onCloseSub) == null || k.call(S);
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
  const a = C(e);
  a.current = e;
  const l = C(n);
  l.current = n;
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
  const t = C(n);
  t.current = n;
  const r = C(!1);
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
function Fi({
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
  const S = rn(), k = Ol(s, S), N = k.theme, [M, F] = ie([]), [E, w] = ie(null), I = si(), R = Ao();
  Pi(R);
  const D = C(null), V = C(null), q = C(n);
  q.current = n;
  const [U, oe] = ie(n), [ae, j] = ie(""), J = f && v !== void 0, ce = J ? v : ae, Re = J ? y ?? (() => {
  }) : j, $ = C(v ?? "");
  ue(() => {
    n || ($.current = v ?? "");
  }, [n, v]);
  const Fe = J && ce === $.current ? "" : ce, De = Xr(), Ce = C(null), le = bt(), ge = {
    padding: `${Q(8, 12, le)}px ${Q(12, 16, le)}px`,
    fontSize: `${Q(12, 14, le)}px`
  }, [xe, we] = ie(0), P = f && !J;
  ue(() => {
    var ot;
    if (!P || !n) return;
    const B = (ot = V.current) == null ? void 0 : ot.querySelector("[data-menu-items]");
    if (!B) return;
    const ne = () => we(B.offsetWidth - B.clientWidth);
    ne();
    const Ne = new ResizeObserver(ne);
    return Ne.observe(B), () => Ne.disconnect();
  }, [n, P, ce]);
  const W = Ue(() => {
    if (!f) return;
    const B = Fe.trim().toLowerCase();
    return B ? (ne) => {
      var Ne;
      return g ? g(B, ne.label, ne.group) : ne.label.toLowerCase().includes(B) || (((Ne = ne.group) == null ? void 0 : Ne.toLowerCase().includes(B)) ?? !1);
    } : Lf;
  }, [Fe, f, g]), K = Po(W), fe = f && Fe.trim() !== "" && K.items.length === 0, ye = !!x, Ke = P || ye, Se = K.allItems.map((B) => B.itemId).filter((B) => !!B), je = K.items.map((B) => B.itemId).filter((B) => !!B), tt = Kl({
    mode: "draft",
    selectedIds: (x == null ? void 0 : x.selectedIds) ?? _l,
    itemIds: Se,
    visibleIds: je,
    max: x == null ? void 0 : x.max,
    disabledIds: x == null ? void 0 : x.disabledIds,
    indicator: x == null ? void 0 : x.indicator,
    onCommit: x == null ? void 0 : x.onCommit
  }), ve = C(tt.reset);
  ve.current = tt.reset;
  const $e = typeof (x == null ? void 0 : x.commitLabel) == "function" ? x.commitLabel(tt.count) : (x == null ? void 0 : x.commitLabel) ?? `Select ${tt.count}`;
  ue(() => {
    if (n)
      return oe(!0), J || j(""), K.setHighlighted(d ?? -1, "keyboard"), ve.current(), Pl(() => {
        t == null || t(!1), e == null || e();
      });
    F([]);
  }, [n, d, t, e]), ue(() => {
    if (!n || !R) return;
    const B = (ne) => {
      if (ne.pointerType !== "touch") return;
      const Ne = ne.target;
      Ne && (V.current && V.current.contains(Ne) || D.current && D.current.contains(Ne) || Ne instanceof Element && Ne.closest('[role="menu"], [data-radix-menu-content], [data-radix-popper-content-wrapper]') || (t == null || t(!1), e == null || e()));
    };
    return R.addEventListener("pointerdown", B, { capture: !0 }), () => R.removeEventListener("pointerdown", B, { capture: !0 });
  }, [n, R, t, e]);
  const z = te(() => {
    const B = D.current;
    if (!B) return null;
    const ne = B.getBoundingClientRect();
    return { left: ne.left, top: ne.top, width: ne.width, height: ne.height };
  }, []), ee = Io({
    visible: n,
    morph: l,
    anchor: z,
    onClosed: () => oe(!1)
  }), pe = C(() => {
  }), re = C(() => {
  }), Z = C(() => {
  }), Te = te((B) => {
    if (B.key === "Enter") {
      if (tn(B)) return !0;
      const ne = K.highlightedIndex, Ne = K.items[ne >= 0 ? ne : 0];
      return Ne == null || Ne.activate(), !0;
    }
    return B.key === "Escape" ? (t == null || t(!1), e == null || e(), !0) : !1;
  }, [K, t, e]);
  _s(n && M.length === 0, K, pe, {
    onFieldKey: Te,
    onSelectAll: ye ? () => tt.setAll(!0) : void 0
  }), Ws(n, re), js(n, K, pe, V, M.length > 0, Z, {
    ignoreFields: J,
    selectAll: ye
  });
  const Ie = C(null), et = te((B) => {
    var ne;
    if (B) {
      B.addEventListener("keydown", pe.current, { capture: !0 }), B.addEventListener("wheel", re.current, { passive: !1 });
      const Ne = B.ownerDocument;
      Ie.current = Ne, Ne.addEventListener("keydown", Z.current, { capture: !0 }), Le(!0);
    } else
      (ne = Ie.current) == null || ne.removeEventListener("keydown", Z.current, { capture: !0 }), Ie.current = null, Le(!1);
    V.current = B, ee(B);
  }, [ee]), [Ye, _] = ie({ top: 0, left: 0, maxH: Zd, side: "bottom", ready: !1 }), [me, Ge] = ie(0), [Be, Le] = ie(!1);
  ue(() => {
    n && D.current && Ge(D.current.getBoundingClientRect().width);
  }, [n]), Il({
    anchorRef: D,
    panelRef: V,
    open: n && Be,
    maxHeight: u,
    onPosition: _
  });
  const [Zt, Ht] = ie({ top: !1, bottom: !1 });
  ue(() => {
    if (!n || !Be) {
      Ht((gt) => gt.top || gt.bottom ? { top: !1, bottom: !1 } : gt);
      return;
    }
    const B = V.current;
    if (!B) return;
    const ne = Ke ? B.querySelector("[data-menu-items]") : B;
    if (!ne) return;
    const Ne = (gt, at) => {
      Ht(($t) => $t.top === gt && $t.bottom === at ? $t : { top: gt, bottom: at });
    }, ot = () => {
      Ne(
        ne.scrollTop > 1,
        ne.scrollTop + ne.clientHeight < ne.scrollHeight - 1
      );
    };
    ot(), ne.addEventListener("scroll", ot, { passive: !0 });
    const Je = typeof ResizeObserver < "u" ? new ResizeObserver(ot) : null;
    Je == null || Je.observe(ne);
    const rt = typeof MutationObserver < "u" ? new MutationObserver(ot) : null;
    rt == null || rt.observe(ne, { childList: !0, subtree: !0, attributes: !0, attributeFilter: ["style", "hidden"] });
    const pt = ne.ownerDocument.defaultView;
    return pt == null || pt.addEventListener("resize", ot), () => {
      ne.removeEventListener("scroll", ot), Je == null || Je.disconnect(), rt == null || rt.disconnect(), pt == null || pt.removeEventListener("resize", ot);
    };
  }, [n, Be, Ke, Ye.maxH, Ye.ready, Ye.top, Ye.left, ae]), ue(() => {
    var B;
    if (Ye.ready && n) {
      if (f) {
        (B = Ce.current ?? D.current) == null || B.focus();
        return;
      }
      const ne = V.current;
      ne && ne.ownerDocument.activeElement !== ne && !ne.contains(ne.ownerDocument.activeElement) && ne.focus();
    }
  }, [Ye.ready, n, f]), ue(() => {
    if (!n || !f) return;
    if (K.items.length === 0) {
      K.highlightedIndex !== -1 && K.setHighlighted(-1, "keyboard");
      return;
    }
    const B = K.highlightedIndex;
    (B < 0 || B >= K.items.length) && K.setHighlighted(0, "keyboard");
  }, [n, ce, f, K.items.length]), mt(() => {
    var ne;
    if (!n || K.highlightedIndex < 0 || K.pointerDriven) return;
    const B = (ne = V.current) == null ? void 0 : ne.querySelector(`[data-ei="${K.highlightedIndex}"]`);
    Wn(B, "nearest");
  }, [n, K.highlightedIndex, K.pointerDriven]);
  const H = te((B) => {
    if (!(!B && !q.current)) {
      if (!B && We.current) {
        if (J) return;
        Pe.current = !0;
      }
      t ? t(B) : B || e == null || e();
    }
  }, [t, e]), Ee = C(U);
  Ee.current = U;
  const We = C(!1), Pe = C(!1), Ct = te(() => {
    if (!q.current && Ee.current) {
      if (Pe.current) {
        Pe.current = !1, We.current = !1;
        return;
      }
      t == null || t(!0);
    }
  }, [t]), ze = St.isValidElement(r) ? r : null, nt = C(!1), sn = te(() => {
    const B = D.current;
    B && (nt.current = !0, B.focus(), setTimeout(() => {
      nt.current = !1;
    }, 0));
  }, []), Nt = ze ? St.cloneElement(ze, {
    ref: (B) => {
      D.current = B;
      const ne = ze.props.ref;
      typeof ne == "function" ? ne(B) : ne && (ne.current = B);
    },
    /* Radix's trigger primitive merges `type="button"` onto the child; a
       text field trigger-as-search must stay a text field. */
    ...J ? { type: ze.props.type ?? "text" } : {},
    ...J ? {
      /* A text field that opens a list IS a combobox, and the highlighted
         row must be announced — the field is outside the popup, so the
         only link screen readers get is `aria-activedescendant`. */
      role: "combobox",
      "aria-autocomplete": "list",
      "aria-controls": n ? `${De}-content` : void 0,
      "aria-activedescendant": n && K.highlightedIndex >= 0 ? `${De}-opt-${K.highlightedIndex}` : void 0
    } : {},
    onPointerDownCapture: (B) => {
      var ne, Ne;
      (Ne = (ne = ze.props).onPointerDownCapture) == null || Ne.call(ne, B), We.current = !0, Pe.current = !1, setTimeout(() => {
        We.current = !1;
      }, 0);
    },
    onPointerDown: (B) => {
      var ne, Ne, ot;
      if ((Ne = (ne = ze.props).onPointerDown) == null || Ne.call(ne, B), Yl(((ot = B.currentTarget) == null ? void 0 : ot.ownerDocument) ?? R, B), J) {
        B.preventDefault();
        const Je = q.current;
        Je || t == null || t(!0);
        const rt = D.current;
        rt == null || rt.focus(), !Je && rt instanceof HTMLInputElement && rt.select();
      } else !q.current && Ee.current && !Pe.current && (t == null || t(!0));
    },
    /* Space is a printable search character, but Radix treats it as the
       trigger's open/close key. Keep it in the field. */
    onKeyDownCapture: (B) => {
      var ne, Ne;
      (Ne = (ne = ze.props).onKeyDownCapture) == null || Ne.call(ne, B), J && B.key === " " && B.stopPropagation();
    },
    onClick: (B) => {
      var ne, Ne;
      (Ne = (ne = ze.props).onClick) == null || Ne.call(ne, B), Ct();
    },
    /* A kit-driven focus restore is not a user focus (see above). */
    onFocus: (B) => {
      var ne, Ne;
      if (nt.current) {
        nt.current = !1;
        return;
      }
      (Ne = (ne = ze.props).onFocus) == null || Ne.call(ne, B);
    },
    /* Focus leaving the field ends the search session: Tab (or any focus
       move that does not land in the panel) must close the list, not leave
       an orphan panel floating with the keyboard elsewhere. The panel's
       own focused row is legitimate — keep it open for the pending click. */
    onBlur: (B) => {
      var Ne, ot, Je, rt;
      if ((ot = (Ne = ze.props).onBlur) == null || ot.call(Ne, B), !J || !q.current) return;
      const ne = B.relatedTarget;
      ne && ((Je = V.current) != null && Je.contains(ne) || (rt = D.current) != null && rt.contains(ne)) || setTimeout(() => {
        var at;
        const pt = D.current;
        if (!pt || !q.current) return;
        const gt = pt.ownerDocument.activeElement;
        gt && (pt.contains(gt) || (at = V.current) != null && at.contains(gt)) || (t == null || t(!1), e == null || e());
      }, 0);
    },
    /* Combobox mode (externalSearch): the trigger field IS the search box,
       so it also drives the menu's keyboard — arrows move the single
       highlight and Enter activates the highlighted (or first visible)
       row. Filtering itself follows the VALUE (see filterQuery), so no
       input method is special-cased here. */
    onKeyDown: (B) => {
      var ne, Ne;
      if ((Ne = (ne = ze.props).onKeyDown) == null || Ne.call(ne, B), !(!J || !q.current)) {
        if (B.key === "ArrowDown" || B.key === "ArrowUp") {
          B.preventDefault();
          const ot = K.items;
          if (ot.length === 0) return;
          const Je = B.key === "ArrowDown" ? 1 : -1, rt = (K.highlightedIndex + Je + ot.length) % ot.length;
          K.setHighlighted(rt, "keyboard");
        } else if (B.key === "Enter") {
          if (B.preventDefault(), tn(B)) return;
          const ot = K.highlightedIndex, Je = K.items[ot >= 0 ? ot : 0];
          Je == null || Je.activate();
        }
      }
    }
  }) : r, Vt = /* @__PURE__ */ A("div", { "data-menu-search-empty": !0, className: "px-3 py-3 text-center", children: [
    /* @__PURE__ */ A("div", { className: "text-xs font-medium text-[color:var(--ui-text-muted)]", children: [
      "No matches for “",
      Fe.trim(),
      "”"
    ] }),
    /* @__PURE__ */ p("div", { className: "mt-0.5 text-[10px] text-[color:var(--ui-text-faint)]", children: "Try a different search." })
  ] }), Yt = `ui-menu rounded-lg shadow-xl z-[200] p-1 flex flex-col select-none max-h-[calc(100dvh-16px)] min-w-0 ${Ke ? "overflow-hidden" : "overflow-y-auto scrollbar-custom"}`;
  return ue(() => {
    if (!n || !Be) return;
    const B = V.current;
    if (!B) return;
    const ne = B.querySelector("[data-menu-items]") ?? B;
    return Ds(ne);
  }, [n, Be, Ke]), /* @__PURE__ */ A(yt.Root, { open: n || U, onOpenChange: H, modal: !1, children: [
    /* @__PURE__ */ p(yt.Trigger, { asChild: !0, children: Nt }),
    /* @__PURE__ */ p(yt.Portal, { container: I ?? void 0, children: /* @__PURE__ */ p(zs.Provider, { value: N, children: /* @__PURE__ */ p(Fs.Provider, { value: k.attrs, children: /* @__PURE__ */ p(Ks.Provider, { value: { chain: M, setChain: F, morph: l, keyboardOpened: E, setKeyboardOpened: w }, children: /* @__PURE__ */ p(Oi.Provider, { value: K, children: /* @__PURE__ */ p(Jl.Provider, { value: { query: ce, setQuery: Re }, children: /* @__PURE__ */ p(Hl.Provider, { value: ye ? tt : null, children: /* @__PURE__ */ p(Xl.Provider, { value: De, children: /* @__PURE__ */ A(
      yt.Content,
      {
        id: `${De}-content`,
        ref: et,
        onPointerMoveCapture: Ps,
        tabIndex: J ? void 0 : -1,
        ...k.attrs,
        "data-ui-fixed": !0,
        className: `${Yt} ${o || ""} ${c || ""}`,
        style: {
          touchAction: "manipulation",
          position: "fixed",
          left: Ye.left,
          top: Ye.top,
          /* No width class: the menu sizes to its CONTENT (text must
             never clip) but never narrower than the trigger — the
             min-width floor keeps the trigger-matched look. */
          minWidth: o ? void 0 : me || void 0,
          maxHeight: Ye.maxH,
          visibility: Ye.ready ? "visible" : "hidden"
        },
        onPointerLeave: K.pointerLeave,
        onPointerDownOutside: (B) => {
          const ne = B.target;
          ne != null && ne.closest('[role="menu"], [data-radix-menu-content]') && B.preventDefault(), ne && D.current && D.current.contains(ne) && B.preventDefault();
        },
        onInteractOutside: (B) => {
          B.type === "dismissableLayer.focusOutside" && M.length > 0 && B.preventDefault();
        },
        onFocusCapture: J ? (B) => {
          B.target === B.currentTarget && (B.stopPropagation(), sn());
        } : void 0,
        onFocusOutside: J ? (B) => {
          var Ne;
          const ne = B.target;
          ne && (ne === D.current || (Ne = D.current) != null && Ne.contains(ne)) && B.preventDefault();
        } : void 0,
        onCloseAutoFocus: J ? (B) => {
          B.preventDefault(), sn();
        } : void 0,
        children: [
          P && /* @__PURE__ */ p("div", { className: "shrink-0 px-0 pt-1 pb-1", style: { paddingRight: xe }, children: /* @__PURE__ */ A("div", { "data-menu-search": !0, className: "ui-item ui-item-highlighted flex items-center gap-2 rounded", style: ge, children: [
            m !== null && /* @__PURE__ */ p("span", { "data-menu-search-icon": !0, className: "ui-icon w-3.5 h-3.5 shrink-0 flex items-center justify-center [&>svg]:w-full [&>svg]:h-full", children: m === void 0 ? /* @__PURE__ */ p(wi, {}) : m }),
            /* @__PURE__ */ p(
              "input",
              {
                ref: Ce,
                value: ce,
                onChange: (B) => Re(B.target.value),
                placeholder: h ?? "Search…",
                className: "flex-1 min-w-0 bg-transparent outline-none text-current placeholder:text-current placeholder:opacity-50 cursor-text ui-touch-editable"
              }
            ),
            ce ? /* @__PURE__ */ p(
              "button",
              {
                type: "button",
                tabIndex: -1,
                "aria-label": "Clear search",
                className: "shrink-0 ui-icon-btn rounded flex items-center justify-center p-1 -m-1",
                onPointerDown: (B) => B.stopPropagation(),
                onClick: () => {
                  var B;
                  Re(""), (B = Ce.current) == null || B.focus();
                },
                children: /* @__PURE__ */ p(Cr, { className: "w-3.5 h-3.5" })
              }
            ) : /* @__PURE__ */ p("span", { className: "w-3.5 h-3.5 shrink-0" })
          ] }) }),
          Ke ? /* @__PURE__ */ A("div", { "data-menu-items": !0, className: "flex-1 min-h-0 overflow-y-auto scrollbar-custom flex flex-col", children: [
            /* @__PURE__ */ p(Vi, { edge: "top", show: Zt.top }),
            a,
            fe && Vt,
            /* @__PURE__ */ p(Vi, { edge: "bottom", show: Zt.bottom })
          ] }) : /* @__PURE__ */ A(Et, { children: [
            /* @__PURE__ */ p(Vi, { edge: "top", show: Zt.top }),
            a,
            fe && Vt,
            /* @__PURE__ */ p(Vi, { edge: "bottom", show: Zt.bottom })
          ] }),
          ye && (x == null ? void 0 : x.footer) !== !1 && /* @__PURE__ */ p(
            ql,
            {
              count: tt.count,
              max: x == null ? void 0 : x.max,
              hiddenCount: (x == null ? void 0 : x.hiddenNote) === !1 ? 0 : tt.hiddenCount,
              clear: (x == null ? void 0 : x.clear) !== !1,
              theme: N,
              onClear: tt.clear,
              hero: {
                label: $e,
                onClick: () => {
                  tt.commit(), H(!1);
                },
                disabled: tt.count === 0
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
  const a = Do(() => o(n.id));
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
  itemLabel: S,
  trigger: k,
  minItems: N = 1,
  itemRender: M,
  morph: F = !0,
  contentClassName: E
}) {
  const w = zi(), I = Bs(), [R, D] = ie(null), [V, q] = ie(""), [U, oe] = ie(null), ae = C(V);
  ae.current = V;
  const j = C(null), J = C(null), [ce, Re] = ie(null), $ = te((P) => {
    J.current = P, Re(P);
  }, []), Fe = Fl({
    open: n,
    scroller: () => J.current,
    row: () => {
      var P;
      return ((P = J.current) == null ? void 0 : P.querySelector('[data-active="1"]')) ?? null;
    }
  });
  ue(() => {
    if (!n) return;
    const P = (K) => {
      var ve, $e;
      const fe = K.target;
      if (fe && fe.closest("input, textarea, [contenteditable]")) {
        if (R && fe === j.current)
          if (K.key === "Enter") {
            if (K.preventDefault(), K.stopImmediatePropagation(), tn(K)) return;
            Ce();
          } else K.key === "Escape" && (K.preventDefault(), K.stopImmediatePropagation(), le());
        return;
      }
      const ye = (ve = J.current) == null ? void 0 : ve.closest(".ui-menu");
      if (!ye || !ye.contains(K.target)) return;
      const Ke = ye.ownerDocument, Se = [...ye.querySelectorAll('[data-im-row] > [role="menuitem"]:first-child')], je = [...ye.querySelectorAll(':scope > div:last-child > [role="menuitem"]')], tt = [...Se, ...je];
      if (K.key === "ArrowDown" || K.key === "ArrowUp") {
        K.preventDefault(), K.stopImmediatePropagation();
        const z = Ke.activeElement;
        let ee = z ? tt.indexOf(z) : -1;
        if (ee < 0 && z) {
          const Te = z.closest("[data-im-row]"), Ie = Te == null ? void 0 : Te.querySelector('[role="menuitem"]:first-child');
          Ie && (ee = Se.indexOf(Ie));
        }
        const pe = K.key === "ArrowDown" ? 1 : -1, re = ee < 0 ? pe === 1 ? 0 : tt.length - 1 : (ee + pe + tt.length) % tt.length, Z = tt[re];
        Z == null || Z.focus({ preventScroll: !0 }), Wn((Z == null ? void 0 : Z.closest("[data-im-row]")) ?? Z, "nearest", J.current);
        return;
      }
      if (K.key === "ArrowLeft" || K.key === "ArrowRight") {
        const z = Ke.activeElement, ee = z == null ? void 0 : z.closest("[data-im-row]");
        if (!ee) return;
        K.preventDefault(), K.stopImmediatePropagation();
        const pe = [...ee.querySelectorAll('[role="menuitem"]')].slice(1);
        if (pe.length === 0) return;
        const re = z && ee.contains(z) ? pe.indexOf(z) : -1, Z = K.key === "ArrowRight" ? 1 : -1, Te = re < 0 ? 0 : (re + Z + pe.length) % pe.length;
        ($e = pe[Te]) == null || $e.focus({ preventScroll: !0 });
        return;
      }
    }, W = (ce == null ? void 0 : ce.ownerDocument) ?? null;
    return W == null || W.addEventListener("keydown", P, { capture: !0 }), () => W == null ? void 0 : W.removeEventListener("keydown", P, { capture: !0 });
  }, [n, R, ce]), ue(() => {
    if (!R) return;
    const P = t.find((ye) => ye.id === R);
    P && !V && q(P.name);
    const W = requestAnimationFrame(() => {
      const ye = j.current;
      ye && (ye.focus(), ye.select());
    });
    let K = 0;
    const fe = window.setInterval(() => {
      const ye = j.current;
      if (K++, !ye || K > 12) {
        clearInterval(fe);
        return;
      }
      ye.ownerDocument.activeElement !== ye && (ye.focus(), ye.select());
    }, 50);
    return () => {
      cancelAnimationFrame(W), clearInterval(fe);
    };
  }, [R]), ue(() => {
    if (R) {
      const P = t.find((W) => W.id === R);
      P && !V && q(P.name);
    }
  }, [R, t]);
  const De = (P, W) => {
    oe(null), D(P), q(W);
  }, Ce = () => {
    if (!R) return;
    const P = ae.current.trim(), W = t.some((fe) => fe.id === R);
    if (!P) {
      if (!W) {
        const fe = o(R, P);
        if (typeof fe == "string" && fe) {
          oe(fe);
          return;
        }
      }
      D(null), q(""), oe(null);
      return;
    }
    const K = o(R, P);
    if (typeof K == "string" && K) {
      oe(K);
      return;
    }
    oe(null), D(null), q("");
  }, le = () => {
    D(null), q(""), oe(null);
  }, ge = S || x.replace(/S$/, "").replace(/s$/, ""), we = !!R && !t.some((P) => P.id === R) && R ? [...t, { id: R, name: "" }] : t;
  return /* @__PURE__ */ A(Fi, { open: n, onOpenChange: (P) => {
    if (P)
      D(null), q(""), oe(null);
    else {
      const W = !!R && t.some((K) => K.id === R);
      R && W && V.trim() && o(R, V.trim()), D(null), q(""), oe(null);
    }
    (!P || !m) && e(P);
  }, width: "w-80", theme: g, align: v, trigger: k, morph: F, contentClassName: E, children: [
    /* @__PURE__ */ p("div", { className: `shrink-0 ${w.headerText}`, children: x }),
    /* @__PURE__ */ p("div", { ref: $, "data-im-list": !0, onPointerEnter: Fe.engage, onPointerDown: Fe.engage, className: "flex-1 min-h-0 overflow-y-auto scrollbar-custom flex flex-col", children: we.map((P) => {
      const W = P.id === r, K = R === P.id, fe = K && !t.some((Se) => Se.id === P.id), ye = P.name.trim() || (fe ? `new ${ge}` : "item"), Ke = !!P.builtin;
      return /* @__PURE__ */ A(St.Fragment, { children: [
        /* @__PURE__ */ p("div", { "data-im-row": P.id, "data-active": W ? "1" : void 0, className: `scroll-my-4 flex items-center gap-1 rounded ${W || K ? w.rowActiveBg : w.rowHoverBg} ${R && !K ? "opacity-40 pointer-events-none" : ""}`, children: K ? /* @__PURE__ */ A(Et, { children: [
          /* @__PURE__ */ p("div", { className: "flex-1 min-w-0 flex items-center", children: /* @__PURE__ */ p(
            "input",
            {
              ref: j,
              autoFocus: !0,
              value: V,
              "aria-label": fe ? `Name new ${ge}` : `Rename ${ye}`,
              onChange: (Se) => {
                q(Se.target.value), U && oe(null);
              },
              onKeyDown: (Se) => {
                if (Se.key === "Enter") {
                  if (Se.preventDefault(), Se.stopPropagation(), tn(Se)) return;
                  Ce();
                }
                Se.key === "Escape" && (Se.preventDefault(), Se.stopPropagation(), le());
              },
              className: "w-full outline-none bg-transparent placeholder:text-current placeholder:opacity-50 ui-touch-editable",
              style: it ? { ...I, fontSize: "max(16px, 1rem)" } : I
            }
          ) }),
          /* @__PURE__ */ p(
            yt.Item,
            {
              "aria-label": fe ? `Create ${ge}` : `Confirm rename ${ye}`,
              title: fe ? `Create ${ge}` : `Confirm rename ${ye}`,
              className: `shrink-0 ${w.btnSize} rounded flex items-center justify-center outline-none cursor-pointer ${w.editConfirm}`,
              onSelect: (Se) => {
                Se.preventDefault(), Ce();
              },
              onTouchStart: () => {
              },
              children: /* @__PURE__ */ p(Sr, { className: w.btnIcon, "aria-hidden": !0 })
            }
          ),
          /* @__PURE__ */ p(
            yt.Item,
            {
              "aria-label": fe ? `Cancel new ${ge}` : `Cancel rename ${ye}`,
              title: fe ? `Cancel new ${ge}` : `Cancel rename ${ye}`,
              className: `shrink-0 ${w.btnSize} rounded flex items-center justify-center outline-none cursor-pointer mr-1 ${w.editCancel}`,
              onSelect: (Se) => {
                Se.preventDefault(), le();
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
              item: P,
              isActive: W,
              itemSize: I,
              itemRender: M,
              closeOnSelect: h,
              onSelect: i,
              d: w
            }
          ),
          !Ke && /* @__PURE__ */ A(Et, { children: [
            /* @__PURE__ */ p(
              yt.Item,
              {
                "aria-label": `Rename ${ye}`,
                title: `Rename ${ye}`,
                className: `shrink-0 ${w.btnSize} rounded flex items-center justify-center outline-none cursor-pointer ${W ? w.btnActive : w.btnBase}`,
                onSelect: (Se) => {
                  Se.preventDefault(), De(P.id, P.name);
                },
                onTouchStart: () => {
                },
                disabled: m,
                children: /* @__PURE__ */ p(Yu, { className: w.btnIcon, "aria-hidden": !0 })
              }
            ),
            s && /* @__PURE__ */ p(
              yt.Item,
              {
                "aria-label": `Duplicate ${ye}`,
                title: `Duplicate ${ye}`,
                className: `shrink-0 ${w.btnSize} rounded flex items-center justify-center outline-none cursor-pointer ${W ? w.btnActive : w.btnBase}`,
                onSelect: (Se) => {
                  Se.preventDefault();
                  const je = s(P.id);
                  je && De(je, `${P.name} Copy`);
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
                "aria-label": `Delete ${ye}`,
                title: `Delete ${ye}`,
                className: `shrink-0 ${w.btnSize} rounded flex items-center justify-center outline-none cursor-pointer mr-1 ${t.length <= N ? w.btnDisabled : W ? w.btnDangerActive : w.btnDanger}`,
                onSelect: (Se) => {
                  Se.preventDefault(), a(P.id);
                },
                onTouchStart: () => {
                },
                disabled: m || t.length <= N,
                children: /* @__PURE__ */ p(is, { className: w.btnIcon, "aria-hidden": !0 })
              }
            )
          ] })
        ] }) }),
        K && U && /* @__PURE__ */ p(
          "p",
          {
            role: "alert",
            "data-im-error": !0,
            className: "px-3 pb-1 text-[10px] leading-tight text-[color:var(--ui-danger-text)]",
            children: U
          }
        )
      ] }, P.id);
    }) }),
    /* @__PURE__ */ A("div", { className: `shrink-0 ${R ? "opacity-40 pointer-events-none" : ""}`, children: [
      d && /* @__PURE__ */ A(Et, { children: [
        /* @__PURE__ */ p(yt.Separator, { className: w.separator }),
        /* @__PURE__ */ A(
          yt.Item,
          {
            className: `w-full text-left ${w.itemPad} rounded flex items-center gap-2 transition-colors outline-none cursor-pointer select-none ${w.itemDefault} ui-row`,
            onSelect: (P) => {
              P.preventDefault(), d();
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
          onSelect: (P) => {
            P.preventDefault();
            const W = l();
            W && De(W, "");
          },
          onTouchStart: () => {
          },
          disabled: m,
          children: [
            /* @__PURE__ */ p(Eo, { className: `${w.btnIcon} ${w.icon}` }),
            "New ",
            ge
          ]
        }
      ),
      c && /* @__PURE__ */ A(
        yt.Item,
        {
          className: `w-full text-left ${w.itemPad} rounded flex items-center gap-2 transition-colors outline-none cursor-pointer select-none ${w.itemDefault} ui-row`,
          onSelect: (P) => {
            P.preventDefault(), c();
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
          onSelect: (P) => {
            P.preventDefault(), u();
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
          onSelect: (P) => {
            P.preventDefault(), f();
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
  var J;
  Os();
  const f = zi(), h = Bs(), m = Ul(), g = C(!1), v = C(null), y = pf(), x = !!y && d !== void 0, S = y && d !== void 0 ? y.isSelected(d) : a, k = t || (y && d !== void 0 ? !y.canToggle(d) : !1), N = () => {
    k || (y && d !== void 0 ? y.toggle(d) : n());
  }, M = Do(N, k), { myIndex: F, highlighted: E, pointerMove: w, api: I } = Ql({
    label: () => Gl(o),
    activate: N,
    disabled: k,
    group: u,
    itemId: d
  }), { query: R } = Df(), D = R.trim() !== "" && F < 0, V = $f(), q = u == null ? void 0 : u.trim(), U = !!q && F >= 0 && (F === 0 || ((J = I == null ? void 0 : I.items[F - 1]) == null ? void 0 : J.group) !== q), oe = q && y ? ((I == null ? void 0 : I.items) ?? []).filter((ce) => ce.group === q && ce.itemId).map((ce) => ce.itemId).filter((ce) => !y.isDisabled(ce)) : [], ae = y && oe.length > 0 ? y.groupState(oe) : "none", j = r === "danger" ? f.itemDanger : f.itemDefault;
  return /* @__PURE__ */ A(Et, { children: [
    U && /* Sticky wrapper: visual only — header keeps its exact look/hover and
    the Radix Item stays its sibling (keyboard order untouched). */
    /* @__PURE__ */ p("div", { "data-sticky-header": !0, children: /* @__PURE__ */ p(
      "div",
      {
        "data-menu-group": q,
        role: "presentation",
        className: `ui-label shrink-0 select-none font-semibold uppercase tracking-wider ${y && oe.length > 0 ? "" : "pointer-events-none"}`,
        style: m,
        children: y && oe.length > 0 ? /* @__PURE__ */ A("span", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ p(
            "button",
            {
              type: "button",
              tabIndex: -1,
              "aria-label": `Select all ${q}`,
              onMouseDown: (ce) => ce.preventDefault(),
              onClick: () => y.toggleGroup(oe),
              className: "flex shrink-0 cursor-pointer items-center justify-center rounded pointer-events-auto",
              children: /* @__PURE__ */ p(
                yo,
                {
                  checked: ae === "all",
                  indeterminate: ae === "some",
                  indicator: y.indicator
                }
              )
            }
          ),
          /* @__PURE__ */ p("span", { className: "flex-1 truncate", children: q })
        ] }) : q
      }
    ) }),
    /* @__PURE__ */ A(
      yt.Item,
      {
        ref: v,
        id: V && F >= 0 ? `${V}-opt-${F}` : void 0,
        "data-ei": F >= 0 ? F : void 0,
        ...x ? { role: "menuitemcheckbox", "aria-checked": S } : {},
        style: { ...h, display: D ? "none" : void 0 },
        className: `w-full text-left rounded flex items-center gap-2 outline-none cursor-pointer select-none ${j} ${x ? "" : a ? "ui-item-selected" : ""} ${E ? "ui-item-highlighted" : ""} ${k ? "opacity-30 pointer-events-none" : ""} ${i}`,
        onSelect: (ce) => {
          if (g.current) {
            g.current = !1;
            return;
          }
          if (M.takeGhost()) {
            ce.preventDefault();
            return;
          }
          if (M.suppressSelect()) {
            (s || x) && ce.preventDefault();
            return;
          }
          if (x) {
            ce.preventDefault(), y && d !== void 0 && y.toggle(d);
            return;
          }
          s && ce.preventDefault(), n();
        },
        onClick: M.onClick,
        onPointerDown: M.onPointerDown,
        onPointerUp: M.onPointerUp,
        onPointerCancel: M.onPointerCancel,
        onPointerMove: w,
        onTouchStart: () => {
        },
        disabled: k,
        children: [
          x && /* @__PURE__ */ p(yo, { checked: S, disabled: k, indicator: y.indicator }),
          e && /* @__PURE__ */ p("span", { className: `${f.icon} shrink-0`, children: e }),
          /* @__PURE__ */ p("span", { className: "flex-1 truncate", children: o }),
          c && /* @__PURE__ */ p("span", { className: "shrink-0 ml-1 flex items-center", children: c }),
          l && /* @__PURE__ */ p(
            "span",
            {
              className: `shrink-0 ml-1 p-0.5 rounded ${f.rightAction}`,
              title: l.title,
              onPointerDown: (ce) => {
                ce.stopPropagation(), ce.preventDefault(), g.current = !0, l.onClick();
              },
              onPointerUp: (ce) => ce.stopPropagation(),
              onClick: (ce) => {
                ce.stopPropagation(), ce.preventDefault();
              },
              children: l.icon
            }
          )
        ]
      }
    )
  ] });
}
function Zl({ id: n, label: e, icon: t, width: r, side: i = "right", children: o, contentClassName: s, touchPresentation: a }) {
  const { chain: l, setChain: c, morph: u, keyboardOpened: d, setKeyboardOpened: f } = $n(Ks), h = l.includes(n), m = a ?? "replace", g = it && m === "accordion", v = it && m === "replace", y = l[l.length - 1] === n;
  Os();
  const x = Tf(), S = si(), k = Ao();
  Pi((S == null ? void 0 : S.ownerDocument) ?? k);
  const N = C(null), M = C(null), F = C(null), E = C(null), w = C(0), I = C(0), R = C(null), D = C(null), [V, q] = ie(h), [U, oe] = ie(!1), ae = !h && V;
  ue(() => {
    h && q(!0);
  }, [h]), ue(() => () => {
    D.current != null && window.clearTimeout(D.current), D.current = null;
  }, []);
  const j = () => c((z) => {
    const ee = z.indexOf(n);
    return ee >= 0 ? z.slice(0, ee) : z;
  }), J = (z, ee) => {
    var et;
    const pe = (et = N.current) == null ? void 0 : et.ownerDocument;
    if (!pe) return;
    let re = 0;
    const Z = () => {
      pe.removeEventListener("click", Te, !0), pe.removeEventListener("pointerdown", Ie, !0), re && window.clearTimeout(re);
    }, Te = (Ye) => {
      if (Math.hypot(Ye.clientX - z, Ye.clientY - ee) > 14) {
        Z();
        return;
      }
      const _ = Ye.target;
      if (_ != null && _.closest('[role="menuitem"]')) {
        Z();
        return;
      }
      Ye.preventDefault(), Ye.stopImmediatePropagation(), Z();
    }, Ie = () => Z();
    pe.addEventListener("click", Te, !0), pe.addEventListener("pointerdown", Ie, !0), re = window.setTimeout(Z, 600);
  }, ce = () => {
    if (v && Vr(u)) {
      const z = M.current, ee = E.current;
      if (z && ee && z.isConnected && ee.isConnected) {
        const pe = z.getBoundingClientRect();
        delete ee.dataset.submenuOpen, delete ee.dataset.submenuInert, z.style.visibility = "hidden", go(I, ee, pe);
      }
    }
    j();
  }, Re = Po(), $ = Hs(), Fe = C($);
  Fe.current = $;
  const De = C(null);
  ue(() => {
    var ee;
    const z = {
      label: e,
      activate: () => {
        f(n), c((pe) => pe.includes(n) ? pe : [...pe, n]);
      },
      submenu: !0
    };
    return De.current = z, (ee = Fe.current) == null ? void 0 : ee.register(z);
  }, []);
  const Ce = $ && De.current ? $.items.indexOf(De.current) : -1, le = Ce >= 0 && Ce === $.highlightedIndex, ge = te(() => {
    const z = N.current;
    if (!z) return null;
    const ee = z.getBoundingClientRect();
    return { left: ee.left, top: ee.top, width: ee.width, height: ee.height };
  }, []), xe = Io({
    visible: h,
    /* Replace owns the transition (FLIP via playRectMorph on both edges);
       the generic scale/fade would fight it. Desktop side flyouts keep it. */
    morph: u && !v,
    anchor: ge,
    onClosed: () => q(!1)
  }), we = C(() => {
  }), P = C(() => {
  }), W = C(() => {
  });
  _s(h && y, Re, we, {
    onCloseSub: () => {
      ce(), $ && Ce >= 0 && $.setHighlighted(Ce, "keyboard");
    }
  });
  const K = C(d);
  K.current = d, ue(() => {
    h && (K.current === n ? (Re.setHighlighted(0, "keyboard"), requestAnimationFrame(() => {
      var z;
      return (z = M.current) == null ? void 0 : z.focus();
    }), f(null)) : Re.setHighlighted(-1, "keyboard"));
  }, [h]), Ws(h, P), js(h, Re, we, M, !y, W), ue(() => {
    if (!g || !h) return;
    const z = N.current, ee = (z == null ? void 0 : z.closest("[data-submenu-panel]")) ?? (z == null ? void 0 : z.closest('[role="menu"]'));
    if (ee)
      return ee.dataset.submenuOpen = "accordion", () => {
        delete ee.dataset.submenuOpen;
      };
  }, [g, h]);
  const [fe, ye] = ie(null);
  mt(() => {
    const z = M.current;
    if (!z) return;
    const ee = () => {
      const Z = F.current;
      if (!Z) {
        z.style.removeProperty("--ui-submenu-sticky-top");
        return;
      }
      const Te = getComputedStyle(Z), Ie = (parseFloat(Te.top) || 0) + Z.getBoundingClientRect().height + (parseFloat(Te.marginBottom) || 0);
      z.style.setProperty("--ui-submenu-sticky-top", `${Math.max(0, Ie)}px`);
    };
    ee();
    const pe = F.current;
    if (!pe) return () => {
      z.style.removeProperty("--ui-submenu-sticky-top");
    };
    const re = new ResizeObserver(ee);
    return re.observe(pe), () => {
      re.disconnect(), z.style.removeProperty("--ui-submenu-sticky-top");
    };
  }, [h, fe, U]), ue(() => {
    if (!h || !U) return;
    const z = M.current;
    if (z)
      return Ds(z);
  }, [h, U, fe]), mt(() => {
    if (!h || !it || g) {
      ye(null);
      return;
    }
    const z = N.current, ee = z == null ? void 0 : z.closest('[role="menu"]');
    if (!z || !ee) return;
    E.current = ee;
    const pe = z.getBoundingClientRect(), re = ee.getBoundingClientRect(), Z = parseInt(getComputedStyle(ee).zIndex, 10) || 0;
    ye({
      presentation: "replace",
      sideOffset: re.left - pe.right,
      alignOffset: re.top - pe.top,
      width: re.width,
      childZ: Z + 2
    }), ee.dataset.submenuOpen = "replace", M.current && Vr(u) && (M.current.style.visibility = "hidden");
    const Te = window.setTimeout(() => {
      ee.isConnected && (ee.dataset.submenuInert = "replace");
    }, 320);
    return () => {
      window.clearTimeout(Te), delete ee.dataset.submenuOpen, delete ee.dataset.submenuInert, E.current === ee && (E.current = null);
    };
  }, [h, m]), mt(() => {
    if (!h || !v || !fe || !U || !Vr(u)) return;
    const z = M.current, ee = E.current;
    if (!z || !ee) return;
    z.style.visibility = "hidden";
    let pe = 0, re = 0;
    return pe = requestAnimationFrame(() => {
      re = requestAnimationFrame(() => {
        if (!z.isConnected || !ee.isConnected) return;
        const Z = ee.getBoundingClientRect();
        !Z.width || !Z.height || (z.style.visibility = "visible", go(w, z, Z));
      });
    }), () => {
      cancelAnimationFrame(pe), cancelAnimationFrame(re);
    };
  }, [h, v, fe, U]), St.useLayoutEffect(() => {
    var ee;
    if (!h || Re.highlightedIndex < 0 || Re.pointerDriven) return;
    const z = (ee = M.current) == null ? void 0 : ee.querySelector(`[data-ei="${Re.highlightedIndex}"]`);
    Wn(z, "nearest", M.current);
  }, [h, Re.highlightedIndex, Re.pointerDriven]);
  const Ke = C(null), Se = te((z) => {
    var ee;
    if (z) {
      z.addEventListener("keydown", we.current, { capture: !0 }), z.addEventListener("wheel", P.current, { passive: !1 });
      const pe = z.ownerDocument;
      Ke.current = pe, pe.addEventListener("keydown", W.current, { capture: !0 });
    } else
      (ee = Ke.current) == null || ee.removeEventListener("keydown", W.current, { capture: !0 }), Ke.current = null;
    M.current = z, oe(!!z), xe(z);
  }, [xe]), je = bt(), tt = { padding: `${Q(8, 12, je)}px ${Q(12, 16, je)}px`, fontSize: Q(12, 14, je) }, ve = `w-full text-left rounded flex items-center gap-2 outline-none cursor-pointer select-none justify-between ui-item${le ? " ui-item-highlighted" : ""}${ae ? " ui-sub-closing" : ""}`, $e = `ui-menu rounded-lg shadow-xl z-[210] p-1 flex flex-col select-none max-h-[min(85vh,calc(100dvh-16px))] overflow-y-auto min-w-0 scrollbar-custom ${r || "w-48"} ${s || ""}`;
  return /* @__PURE__ */ A(yt.Sub, { open: h || V, onOpenChange: (z) => c((ee) => {
    if (!z) {
      const pe = ee.indexOf(n);
      return pe >= 0 ? ee.slice(0, pe) : ee;
    }
    return ee.includes(n) ? ee : [...ee, n];
  }), children: [
    /* @__PURE__ */ A(
      yt.SubTrigger,
      {
        ref: N,
        "data-ei": Ce >= 0 ? Ce : void 0,
        "data-submenu-header": it ? "true" : void 0,
        style: tt,
        className: ve,
        onTouchStart: () => {
        },
        onPointerMove: (z) => {
          const ee = Lo(z.nativeEvent);
          $ && Ce >= 0 && ee && $.setHighlighted(Ce, "pointer"), ee && z.defaultPrevented && z.pointerType !== "touch" && !h && !g && D.current == null && (D.current = window.setTimeout(() => {
            D.current = null, f(null), c((pe) => pe.includes(n) ? pe : [...pe, n]);
          }, 100));
        },
        onPointerLeave: () => {
          D.current != null && (window.clearTimeout(D.current), D.current = null);
        },
        onPointerDown: (z) => {
          z.pointerType === "pen" ? (z.preventDefault(), c((ee) => h ? ee.slice(0, ee.indexOf(n)) : [...ee, n])) : v && z.pointerType === "touch" && (R.current = { x: z.clientX, y: z.clientY });
        },
        onPointerUp: (z) => {
          if (!v || z.pointerType !== "touch") return;
          const ee = R.current;
          R.current = null, !(!ee || h) && (Math.hypot(z.clientX - ee.x, z.clientY - ee.y) > 8 || (f(null), J(z.clientX, z.clientY), c((pe) => pe.includes(n) ? pe : [...pe, n])));
        },
        onPointerCancel: () => {
          R.current = null;
        },
        onClick: (z) => {
          if ($l(z.currentTarget, z)) {
            z.preventDefault();
            return;
          }
          !g || !h || (z.preventDefault(), z.stopPropagation(), ce());
        },
        children: [
          i === "left" && /* @__PURE__ */ p(fo, { className: "w-3 h-3 ui-icon rotate-180 order-first" }),
          /* @__PURE__ */ A("span", { className: "flex items-center gap-2", children: [
            t && /* @__PURE__ */ p("span", { className: "ui-icon shrink-0", children: t }),
            e
          ] }),
          i === "right" && /* @__PURE__ */ p(fo, { className: "w-3 h-3 ui-icon" })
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
        ref: Se,
        ...x,
        onPointerMoveCapture: Ps,
        "data-submenu-content": !0,
        "data-submenu-presentation": fe == null ? void 0 : fe.presentation,
        className: $e,
        align: fe ? "start" : void 0,
        sideOffset: fe ? fe.sideOffset : 8,
        alignOffset: fe ? fe.alignOffset : -4,
        collisionPadding: 8,
        style: fe ? { width: fe.width, zIndex: fe.childZ } : void 0,
        onPointerLeave: Re.pointerLeave,
        onFocusOutside: (z) => {
          const ee = z.target, pe = M.current;
          if (!ee || !pe) return;
          const re = ee.closest('[role="menu"], [data-radix-menu-content], [data-radix-popper-content-wrapper]');
          if (!re) return;
          if (pe.contains(ee) || pe.contains(re)) {
            z.preventDefault();
            return;
          }
          const Z = re.getAttribute("aria-labelledby"), Te = Z ? ee.ownerDocument.getElementById(Z) : null;
          Te && pe.contains(Te) && z.preventDefault();
        },
        children: /* @__PURE__ */ A(Oi.Provider, { value: Re, children: [
          fe && /* Back is a NORMAL menu item (same row height/padding as every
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
                  onClick: ce,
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
const Lr = 8, Bv = ({ open: n, x: e, y: t, onClose: r, children: i, containerRef: o, label: s = "Context menu", theme: a, morph: l = !0 }) => {
  const c = rn(), u = a ? { theme: a, attrs: { "data-theme": a } } : c ? Ol(void 0, c) : { theme: "light", attrs: { "data-theme": "light" } }, { theme: d } = u, f = bt(), h = Q(12, 14, f), m = C(null), g = $i(), [v, y] = ie(!1), [x, S] = ie([]), [k, N] = ie(null), M = Po();
  Pi((g == null ? void 0 : g.document) ?? null, n ? { x: e, y: t } : null), ue(() => {
    if (n)
      return M.setHighlighted(-1, "keyboard"), Pl(r);
  }, [n, r]);
  const F = C({ left: e, top: t });
  n && (F.current = { left: e, top: t });
  const E = te(() => ({ left: F.current.left, top: F.current.top, width: 0, height: 0 }), []), w = Io({
    visible: !0,
    morph: l,
    anchor: E,
    cloneOnUnmount: !0
  }), I = C(() => {
  }), R = C(() => {
  }), D = C(() => {
  });
  _s(n, M, I), mt(() => {
    if (!n || M.highlightedIndex < 0 || M.pointerDriven) return;
    const ae = m.current;
    Wn(
      ae == null ? void 0 : ae.querySelector(`[data-ei="${M.highlightedIndex}"]`),
      "nearest",
      ae
    );
  }, [n, M.highlightedIndex, M.pointerDriven]), Ws(n, R), js(n, M, I, m, x.length > 0, D);
  const V = C(null), q = te((ae) => {
    var j;
    if (ae) {
      ae.addEventListener("keydown", I.current, { capture: !0 }), ae.addEventListener("wheel", R.current, { passive: !1 });
      const J = ae.ownerDocument;
      V.current = J, J.addEventListener("keydown", D.current, { capture: !0 });
    } else
      (j = V.current) == null || j.removeEventListener("keydown", D.current, { capture: !0 }), V.current = null;
    m.current = ae, y(!!ae), w(ae);
  }, [w]), [U, oe] = ie(null);
  return mt(() => {
    var P;
    if (!n || !v || !m.current) return;
    const ae = m.current, j = ae.offsetWidth, J = ae.offsetHeight, ce = g ?? null, $ = (ce ? vr(ce) : { usable: { x: 0, y: 0, width: 0, height: 0 } }).usable, Fe = (P = o == null ? void 0 : o.current) == null ? void 0 : P.getBoundingClientRect(), De = Fe ? Math.min(Fe.right, $.x + $.width) : $.x + $.width, Ce = Fe ? Math.min(Fe.bottom, $.y + $.height) : $.y + $.height, le = Fe ? Math.max(Fe.left, $.x) : $.x, ge = Fe ? Math.max(Fe.top, $.y) : $.y;
    let xe = Math.max(ge + Lr, F.current.top), we = Math.max(le + Lr, F.current.left);
    we + j > De && (we = Math.max(le + Lr, De - j - Lr)), xe + J > Ce && (xe = Math.max(ge + Lr, Ce - J - Lr)), oe({ left: we, top: xe });
  }, [n, v, e, t, o]), n ? /* @__PURE__ */ A(yt.Root, { open: n, onOpenChange: (ae) => {
    ae || r();
  }, modal: !1, children: [
    /* @__PURE__ */ p(yt.Trigger, { asChild: !0, children: /* @__PURE__ */ p("span", { style: { position: "fixed", inset: 0 }, "aria-hidden": "true" }) }),
    /* @__PURE__ */ p(yt.Portal, { children: /* @__PURE__ */ p(zs.Provider, { value: d, children: /* @__PURE__ */ p(Fs.Provider, { value: u.attrs, children: /* @__PURE__ */ p(Ks.Provider, { value: { chain: x, setChain: S, morph: l, keyboardOpened: k, setKeyboardOpened: N }, children: /* @__PURE__ */ p(Oi.Provider, { value: M, children: /* @__PURE__ */ p(
      yt.Content,
      {
        ref: q,
        onPointerMoveCapture: Ps,
        ...u.attrs,
        "aria-label": s,
        "aria-labelledby": void 0,
        "data-ui-fixed": !0,
        className: "fixed ui-menu rounded-lg shadow-xl p-1 z-[9999] min-w-[180px] max-h-[85vh] overflow-y-auto scrollbar-custom",
        style: {
          fontSize: h,
          left: (U == null ? void 0 : U.left) ?? F.current.left,
          top: (U == null ? void 0 : U.top) ?? F.current.top,
          touchAction: "manipulation"
        },
        onPointerLeave: M.pointerLeave,
        children: i
      }
    ) }) }) }) }) })
  ] }) : null;
}, Kv = ({ onClick: n, variant: e = "default", icon: t, disabled: r = !1, selected: i = !1, trailing: o, children: s }) => {
  const a = bt(), l = { padding: `${Q(8, 12, a)}px ${Q(12, 16, a)}px`, fontSize: Q(12, 14, a) }, c = Hs(), u = C(c);
  u.current = c;
  const d = C(null), f = Ll();
  ue(() => {
    var v;
    const g = { label: Gl(s), activate: () => {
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
        !r && c && h >= 0 && Lo(g.nativeEvent) && c.setHighlighted(h, "pointer");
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
}, Hv = () => /* @__PURE__ */ p(yt.Separator, { className: "ui-sep my-1" }), _v = (n) => /* @__PURE__ */ p(Zl, { ...n, width: n.width || "min-w-[180px]!", contentClassName: "z-[10000]" }), dt = 8, ec = "[data-modal-stack]", ao = 0.94;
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
  e.style.transition = "none", e.style.transformOrigin = "center", e.style.transform = `scale(${ao})`, e.getBoundingClientRect(), requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      n.current === r && (e.style.transition = `transform ${Qt}ms ${nr}`, e.style.transform = "none", window.setTimeout(() => {
        n.current === r && (e.style.transition = "", e.style.transform = "", e.style.transformOrigin = "", t());
      }, Qt + 60));
    });
  });
}
function Sa(n, e, t) {
  const r = ++n.current, i = e.getBoundingClientRect(), o = 1 - ao, s = { left: i.left + i.width * o / 2, top: i.top + i.height * o / 2, width: i.width * ao, height: i.height * ao };
  e.style.transition = `transform ${Qt}ms ${nr}, opacity 170ms ease`, e.style.transformOrigin = "0 0", e.style.transform = Ml(i, s), e.style.opacity = "0", window.setTimeout(() => {
    n.current === r && (e.style.visibility = "hidden", t(), requestAnimationFrame(() => {
      n.current !== r || e.isConnected || (e.style.transition = "", e.style.transform = "", e.style.transformOrigin = "", e.style.opacity = "", e.style.visibility = "");
    }));
  }, Qt + 60);
}
function Yo(n) {
  const e = n.parentNode;
  return e ? Array.from(e.children).filter((t) => hn(t) && t !== n && t.matches(ec) && (t.compareDocumentPosition(n) & Node.DOCUMENT_POSITION_FOLLOWING) !== 0).filter((t) => t.getAttribute("data-state") === "open") : [];
}
function Yi(n) {
  const e = n.parentNode;
  return e ? Array.from(e.children).filter((t) => hn(t) && t !== n && t.matches(ec) && (t.compareDocumentPosition(n) & Node.DOCUMENT_POSITION_PRECEDING) !== 0).filter((t) => t.getAttribute("data-state") === "open") : [];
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
  ), x = y.mode, S = y.surface, k = y.accent, N = C(null), M = C(null), F = C(null), E = bt(), w = Q(20, 24, E), I = Q(10, 12, E), R = Q(12, 14, E), D = Q(14, 16, E), V = Q(20, 24, E), q = Q(20, 24, E), U = Q(20, 24, E), oe = Q(14, 16, E), ae = Q(16, 20, E), j = Q(36, 44, E), J = -(j - Math.round(R * 1.42)) / 2, ce = -(j - Math.round(D * 1.42)) / 2, Re = -(j - oe) / 2, $ = -(j - ae) / 2, Fe = Q(10, 12, E), De = Q(12, 14, E), Ce = Q(8, 10, E), le = Q(4, 6, E), ge = { padding: `${I}px ${w}px` }, xe = { fontSize: R }, we = { padding: `${q}px ${V}px 16px ${V}px` }, P = { fontSize: D }, W = { padding: `0 ${V}px 16px` }, K = { padding: `${U}px ${V}px` }, fe = { fontSize: Fe, padding: `${le}px ${Ce}px` }, [ye, Ke] = ie(!1), Se = C(null), je = te((L) => {
    N.current = L, L && (Se.current = L), Ke(L !== null);
  }, []), tt = si(), ve = $i(), $e = C(ve);
  $e.current = ve;
  const z = C(null), ee = C(!1), [pe, re] = ie(null), Z = C(null), Te = C(!1), Ie = C(!1), et = C(0), Ye = C({ w: 0, h: 0 }), _ = C(!1), [me, Ge] = ie(!1), [Be, Le] = ie(!1), Zt = C(0), Ht = C(!1), [H, Ee] = ie(!1), We = C(l);
  We.current = l;
  const Pe = C(!1), Ct = C(!1), ze = () => {
    Ct.current = !0, Ge(!0);
  }, nt = () => {
    Ct.current = !1, Ge(!1);
  };
  ue(() => {
    n || (re(null), _.current = !1, Te.current = !1, Le(!1));
  }, [n]), mt(() => {
    if (n && !ee.current) {
      const L = $e.current ?? (typeof window < "u" ? window : null), be = (L == null ? void 0 : L.document) ?? (typeof document < "u" ? document : null);
      be && (Se.current = null, z.current = Bd(be, N.current));
    }
    ee.current = n;
  }, [n]);
  const sn = te((L) => {
    L.preventDefault();
    const be = z.current;
    if (!be) return;
    const se = Se.current;
    se && (se.isConnected || (z.current = null, Kd(be, se)));
  }, []);
  mt(() => {
    if (!n || _.current || !ye || !N.current) return;
    _.current = !0;
    const L = N.current.getBoundingClientRect(), be = $e.current ?? null, se = (be == null ? void 0 : be.innerWidth) ?? 0, He = Gn(be);
    re({
      left: Math.max(dt, Math.min((se - L.width) / 2, se - L.width - dt)),
      top: Math.max(He.top + dt, Math.min(He.top + (He.height - L.height) / 2, He.bottom - L.height - dt))
    });
  }, [n, ye]), mt(() => {
    if (!n || !ye || !l || Pr() || !N.current) return;
    const L = N.current, be = Yo(L), se = be[be.length - 1];
    ze(), se ? go(Zt, L, se.getBoundingClientRect(), nt) : Of(Zt, L, nt);
  }, [n, ye]);
  const Nt = te(() => {
    if (!d || Ht.current) return;
    const L = N.current, be = !!L && Yo(L).length > 0;
    if (!L || !l || Pr() || be) {
      e();
      return;
    }
    Ht.current = !0, Ee(!0), Pe.current = !0, ze(), Sa(Zt, L, () => {
      Ht.current = !1, Ee(!1), nt(), e();
    });
  }, [l, e, d]), Vt = te(() => {
    const L = N.current;
    if (!L || Pe.current || !We.current || Pr() || Yo(L).length > 0) return;
    const be = L.ownerDocument, se = L.cloneNode(!0);
    se.removeAttribute("data-modal-stack"), se.removeAttribute("data-state"), se.removeAttribute("role"), se.removeAttribute("data-aria-hidden"), se.removeAttribute("tabindex"), se.setAttribute("aria-hidden", "true"), se.style.pointerEvents = "none", be.body.appendChild(se), Sa({ current: 0 }, se, () => {
      se.isConnected && se.remove();
    });
  }, []);
  mt(() => () => Vt(), [Vt]);
  const Yt = C(n);
  mt(() => {
    const L = Yt.current;
    Yt.current = n, L && !n && Vt();
  }, [n, ye, Vt]), ue(() => {
    if (!n || !ye || !l || !N.current) return;
    const L = N.current, be = L.parentNode;
    if (!be) return;
    let se = 0, He = null, _e = !1;
    const Xe = () => {
      se = 0;
      const qe = Yi(L);
      if (qe.length > 0)
        L.style.opacity = "", L.style.pointerEvents = "", He = qe[qe.length - 1].getBoundingClientRect(), _e = !0, se = requestAnimationFrame(Xe);
      else if (_e) {
        _e = !1, He && !Pr() && (ze(), go(Zt, L, He, nt)), He = null;
        const Ve = $e.current ?? null;
        Ve == null || Ve.setTimeout(() => {
          !L || !L.isConnected || getComputedStyle(L).opacity !== "1" && (L.style.opacity = "1", L.style.pointerEvents = "");
        }, 240);
      }
    }, xt = new MutationObserver(() => {
      !se && Yi(L).length > 0 && (se = requestAnimationFrame(Xe));
    });
    return xt.observe(be, { childList: !0 }), () => {
      xt.disconnect(), se && cancelAnimationFrame(se);
    };
  }, [n, ye]), ue(() => {
    if (!ye || !l || Pr() || !N.current) return;
    const L = N.current;
    let be = Math.round(L.getBoundingClientRect().height), se = !1;
    const He = new ResizeObserver(() => {
      if (!L.isConnected) return;
      const _e = Math.round(L.getBoundingClientRect().height);
      if (!se) {
        se = !0, be = _e;
        return;
      }
      if (Math.abs(_e - be) < 1) return;
      if (Z.current || Ht.current || Yi(L).length > 0) {
        be = _e;
        return;
      }
      if (Ct.current) return;
      const Xe = be;
      be = _e, ze();
      const xt = L.getBoundingClientRect(), qe = Gn($e.current ?? null), Ve = !Te.current && !Ie.current, jt = Ve ? qe.top + (qe.height - Xe) / 2 : xt.top, wt = Ve ? qe.top + (qe.height - _e) / 2 : xt.top;
      L.style.transition = "none", L.style.height = `${Xe}px`, Ve && (L.style.top = `${jt}px`), M.current && (M.current.style.overflow = "hidden"), L.getBoundingClientRect(), requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          L.style.height === `${Xe}px` && (L.style.transition = `height ${Qt}ms ${nr}${Ve ? `, top ${Qt}ms ${nr}` : ""}`, L.style.height = `${_e}px`, Ve && (L.style.top = `${wt}px`), window.setTimeout(() => {
            L.style.height === `${_e}px` && (L.style.transition = "", L.style.height = "", M.current && (M.current.style.overflow = ""), Ve && re({ left: xt.left, top: wt }), nt());
          }, Qt + 60));
        });
      });
    });
    return He.observe(L), () => He.disconnect();
  }, [ye]), ue(() => {
    if (!ye || !N.current || l && !Pr()) return;
    const L = N.current, be = new ResizeObserver(() => {
      if (!L.isConnected || Z.current || Ht.current || Ie.current || Yi(L).length > 0) return;
      const se = $e.current ?? null, He = Gn(se), _e = (se == null ? void 0 : se.innerWidth) ?? 0, Xe = L.getBoundingClientRect(), xt = Math.max(He.top + dt, Math.min(Xe.top, He.bottom - Xe.height - dt)), qe = Math.max(dt, Math.min(Xe.left, _e - Xe.width - dt));
      (Math.abs(xt - Xe.top) > 0.5 || Math.abs(qe - Xe.left) > 0.5) && re({ left: qe, top: xt });
    });
    return be.observe(L), () => be.disconnect();
  }, [ye, l]);
  const B = te(() => {
    const L = N.current;
    if (!L) return null;
    const be = L.getBoundingClientRect();
    return { left: be.left, top: be.top, width: be.width, height: be.height };
  }, []), ne = te((L, be) => {
    const se = $e.current ?? null, He = (se == null ? void 0 : se.innerWidth) ?? 0, _e = Gn(se), Xe = B(), xt = Xe ? Xe.width : Math.min(He - dt * 2, 576), qe = Xe ? Xe.height : Math.min(_e.height - dt * 2, 400);
    return {
      left: Math.max(dt, Math.min(L, He - xt - dt)),
      top: Math.max(_e.top + dt, Math.min(be, _e.bottom - qe - dt))
    };
  }, [B]);
  ue(() => {
    if (!n) return;
    const L = $e.current ?? null, be = (L == null ? void 0 : L.visualViewport) ?? null;
    if (!L || !be) return;
    const se = 120;
    Ie.current = !1, Ye.current = { w: L.innerWidth, h: L.innerHeight };
    let He = 0;
    const _e = () => {
      if (Ht.current || Z.current) return;
      const xt = (L == null ? void 0 : L.innerHeight) ?? 0, qe = (L == null ? void 0 : L.innerWidth) ?? 0, jt = Gn(L).height < xt - se, wt = xt < Ye.current.h - se && qe === Ye.current.w;
      jt || wt ? (Ie.current = !0, et.current && (clearTimeout(et.current), et.current = 0)) : et.current || (et.current = (L == null ? void 0 : L.setTimeout(() => {
        Ie.current = !1, et.current = 0, Le(!1);
      }, 600)) ?? 0), Le(Ie.current), !He && (He = requestAnimationFrame(() => {
        var In;
        He = 0;
        const qn = N.current;
        if (!qn) return;
        const Wt = Gn($e.current ?? null), ut = qn.getBoundingClientRect(), Vn = ((In = $e.current) == null ? void 0 : In.innerWidth) ?? 0, vn = (L == null ? void 0 : L.innerHeight) ?? 0, ar = Wt.height < vn - se || vn < Ye.current.h - se && (L == null ? void 0 : L.innerWidth) === Ye.current.w;
        Ye.current = { w: (L == null ? void 0 : L.innerWidth) ?? 0, h: vn };
        const Ut = ut.top >= Wt.top + dt && ut.bottom <= Wt.bottom - dt, lt = () => {
          re({
            left: Math.max(dt, Math.min((Vn - ut.width) / 2, Vn - ut.width - dt)),
            top: Math.max(Wt.top + dt, Math.min(Wt.top + (Wt.height - ut.height) / 2, Wt.bottom - ut.height - dt))
          });
        };
        if (ar && !it) {
          if (Te.current) {
            Ut || re(ne(ut.left, ut.top));
            return;
          }
          if (Ut) return;
          lt();
          return;
        }
        if (!Ie.current) {
          if (Te.current) {
            Ut || re(ne(ut.left, ut.top));
            return;
          }
          Ut || lt();
        }
      }));
    };
    be.addEventListener("resize", _e), be.addEventListener("scroll", _e);
    const Xe = () => {
      Ht.current || Z.current || He || (He = requestAnimationFrame(() => {
        He = 0;
        const xt = N.current;
        if (!xt) return;
        const qe = $e.current ?? null, Ve = Gn(qe), jt = (qe == null ? void 0 : qe.innerWidth) ?? 0, wt = xt.getBoundingClientRect();
        if (Te.current) {
          re(ne(wt.left, wt.top));
          return;
        }
        re({
          left: Math.max(dt, Math.min((jt - wt.width) / 2, jt - wt.width - dt)),
          top: Math.max(Ve.top + dt, Math.min(Ve.top + (Ve.height - wt.height) / 2, Ve.bottom - wt.height - dt))
        });
      }));
    };
    return L.addEventListener("orientationchange", Xe), () => {
      be.removeEventListener("resize", _e), be.removeEventListener("scroll", _e), L.removeEventListener("orientationchange", Xe), He && cancelAnimationFrame(He), et.current && clearTimeout(et.current);
    };
  }, [n, ne]);
  const Ne = te((L) => {
    if (L.target.closest("button")) return;
    Te.current = !0;
    const be = B();
    be && (re(ne(be.left, be.top)), Z.current = { startX: L.clientX, startY: L.clientY, posX: be.left, posY: be.top }, L.target.setPointerCapture(L.pointerId));
  }, [B, ne]), ot = te((L) => {
    const be = Z.current;
    be && (L.preventDefault(), re(ne(be.posX + L.clientX - be.startX, be.posY + L.clientY - be.startY)));
  }, [ne]), Je = te(() => {
    Z.current = null;
  }, []), rt = Z.current !== null, pt = te(() => {
    Te.current = !1;
    const L = $e.current ?? null, be = Gn(L), se = (L == null ? void 0 : L.innerWidth) ?? 0, He = N.current, _e = He ? He.getBoundingClientRect() : { width: 0, height: 0 };
    re({
      left: Math.max(dt, Math.min((se - _e.width) / 2, se - _e.width - dt)),
      top: Math.max(be.top + dt, Math.min(be.top + (be.height - _e.height) / 2, be.bottom - _e.height - dt))
    });
  }, []), gt = C(0), at = te(() => {
    const L = Date.now();
    L - gt.current < 300 ? (gt.current = 0, pt()) : gt.current = L;
  }, [pt]), $t = pe !== null, Ot = $t ? "" : "left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2", en = `${i ? `${i} w-full` : "max-w-xl w-full"}`, [yn, Mr] = ie(null);
  ue(() => {
    if (!n || u !== "visible-if-needed") {
      Mr(null);
      return;
    }
    const L = $e.current ?? null;
    if (L)
      return Rl(L, (be) => {
        Mr((se) => {
          const He = Math.max(0, Math.floor(be.usable.height - dt * 2));
          return se === He ? se : He;
        });
      });
  }, [n, u]);
  const or = u === "visible-if-needed", Er = or ? yn ?? (() => {
    const L = $e.current ?? null;
    return L ? Math.max(0, Math.floor(vr(L).usable.height - dt * 2)) : 0;
  })() : null, zn = {
    ...$t ? { left: pe.left, top: pe.top } : {},
    width: `min(100%, calc(100dvw - ${dt * 2}px))`,
    /* Keyboard up: legacy modals drop the max-height clamp and keep natural
       size; fit opt-ins cap to the visible usable frame. */
    ...or ? { maxHeight: `${Er}px`, overflowY: "auto" } : Be ? {} : { maxHeight: `calc(100dvh - ${dt * 2}px)` }
  }, sr = te((L) => {
    if (L.key !== "Enter" || L.shiftKey || L.metaKey || L.ctrlKey || L.altKey) return;
    const be = L.target, se = F.current;
    if (!(!!be.closest("[data-modal-close]") || !!se && se.contains(be) && !!be.closest('button, a, [role="button"]')) && be.closest('input, textarea, select, button, a, [contenteditable], [role="button"], [role="menuitem"], [role="option"], [role="radio"], [role="checkbox"]') || document.querySelector('[data-radix-menu-content][data-state="open"], [data-radix-popper-content-wrapper][data-state="open"]') || !se) return;
    const _e = Array.from(se.querySelectorAll("button[data-modal-confirm]")), Xe = _e.length > 0 ? _e : Array.from(se.querySelectorAll("button")), xt = Xe[Xe.length - 1];
    !xt || xt.disabled || (L.preventDefault(), xt.click());
  }, []);
  return /* @__PURE__ */ p(Is, { theme: y, children: /* @__PURE__ */ p(cr.Root, { open: n, onOpenChange: (L) => {
    L || Nt();
  }, children: /* @__PURE__ */ A(cr.Portal, { container: tt ?? void 0, children: [
    /* @__PURE__ */ p(
      cr.Overlay,
      {
        className: `ui-modal-overlay fixed inset-0 z-[9999]${H ? " ui-modal-overlay-closing" : ""}`,
        style: { touchAction: "manipulation" },
        onTouchEnd: (L) => {
          document.querySelector('[data-radix-menu-content][data-state="open"], [data-radix-popper-content-wrapper][data-state="open"]') || (L.preventDefault(), f && Nt());
        }
      }
    ),
    /* @__PURE__ */ A(
      cr.Content,
      {
        ref: je,
        "aria-modal": "true",
        onCloseAutoFocus: sn,
        onKeyDown: sr,
        onInteractOutside: (L) => {
          f || L.preventDefault();
        },
        "data-modal-stack": !0,
        "data-fit": or ? "visible-if-needed" : void 0,
        "data-mode": x,
        "data-accent": k,
        "data-surface": S,
        className: `ui-modal fixed z-[10000] bg-[var(--ui-modal-bg)] border border-[color:var(--ui-modal-border)] rounded-lg shadow-xl overflow-hidden flex flex-col focus:outline-none ${Ot} ${en}`,
        style: { touchAction: "manipulation", colorScheme: x, ...Object.keys(zn).length > 0 ? zn : {} },
        children: [
          c ? /* @__PURE__ */ A(
            "div",
            {
              style: we,
              className: `flex items-center justify-between ${rt ? "cursor-grabbing" : "cursor-grab"}`,
              "data-testid": "modal-header",
              onPointerDown: (L) => {
                me || Ne(L);
              },
              onPointerMove: ot,
              onPointerUp: Je,
              onClick: at,
              children: [
                /* @__PURE__ */ p(cr.Title, { style: P, className: "font-bold text-[color:var(--ui-modal-title)] truncate", children: t }),
                d && /* @__PURE__ */ p(
                  ka,
                  {
                    iconSize: ae,
                    boxSize: j,
                    marginY: ce,
                    marginRight: $
                  }
                )
              ]
            }
          ) : /* @__PURE__ */ A(
            "div",
            {
              style: ge,
              className: `ui-modal-header flex items-center justify-between border-b border-[color:var(--ui-modal-header-border)] shrink-0 bg-[var(--ui-modal-header-bg)] ${rt ? "cursor-grabbing" : "cursor-grab"}`,
              "data-testid": "modal-header",
              onPointerDown: (L) => {
                me || Ne(L);
              },
              onPointerMove: ot,
              onPointerUp: Je,
              onClick: at,
              children: [
                /* @__PURE__ */ A("div", { className: "flex items-center gap-2 min-w-0", children: [
                  r && /* @__PURE__ */ p("span", { className: "text-[color:var(--ui-modal-icon)] shrink-0", children: r }),
                  /* @__PURE__ */ p(cr.Title, { style: xe, className: "font-bold text-[color:var(--ui-modal-title)] truncate", children: t })
                ] }),
                /* @__PURE__ */ A("div", { className: "flex items-center gap-2", children: [
                  a && /* @__PURE__ */ A("button", { onClick: a, style: fe, className: "cursor-pointer flex items-center gap-1 text-[color:var(--ui-modal-muted)] hover:text-[color:var(--ui-modal-muted-hover)] transition-colors bg-[var(--ui-modal-control-bg)] hover:bg-[var(--ui-modal-control-hover-bg)] rounded shrink-0", children: [
                    /* @__PURE__ */ p(Qr, { style: { width: De, height: De } }),
                    "Reset"
                  ] }),
                  d && /* @__PURE__ */ p(
                    ka,
                    {
                      iconSize: oe,
                      boxSize: j,
                      marginY: J,
                      marginRight: Re
                    }
                  )
                ] })
              ]
            }
          ),
          /* @__PURE__ */ p("div", { ref: M, "data-testid": "modal-body", style: c ? W : void 0, className: "overflow-y-auto flex-1 min-h-0 bg-[var(--ui-modal-body-bg)] text-[color:var(--ui-modal-body-text)]", children: s }),
          o && /* @__PURE__ */ p("div", { ref: F, style: c ? K : void 0, className: c ? "" : "shrink-0", children: c ? /* @__PURE__ */ p("div", { className: "flex items-center justify-end gap-2", children: o }) : o })
        ]
      }
    )
  ] }) }) });
}
function tc({ children: n }) {
  const e = bt(), t = Q(20, 24, e), r = Q(8, 12, e);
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
  const e = it && Sl() > 0;
  return n === "sm" ? `${e ? "px-3 py-2 text-sm" : "px-2 py-1.5 text-xs"} ui-input ui-touch-editable` : `${e ? "px-4 py-3 text-sm" : "px-3 py-1.5 text-xs"} ui-input ui-touch-editable`;
}
const Hf = "max(16px, 1rem)";
function nc(n = "md") {
  const e = n === "sm" ? er({ px: 8, py: 6, fs: 12 }, { px: 12, py: 8, fs: 14 }) : er({ px: 10, py: 5, fs: 12 }, { px: 14, py: 9, fs: 14 });
  return it ? { ...e, fontSize: Hf } : e;
}
const rc = Ln(null);
function jv() {
  const n = $n(rc);
  if (!n) throw new Error("useDialog must be used within DialogProvider");
  return n;
}
function Wv({ children: n, theme: e, accent: t, surface: r }) {
  const [i, o] = ie(null), [s, a] = ie(!1), l = C(null), c = bt(), u = Q(16, 20, c), d = Q(12, 14, c), f = nc(), h = C(i);
  h.current = i;
  const m = te(() => {
    const N = h.current;
    N && (N.kind === "confirm" ? N.resolve(!1) : N.kind === "prompt" ? N.resolve(null) : N.resolve());
  }, []), g = te((N) => {
    if (N.suppressKey) {
      const M = localStorage.getItem(N.suppressKey);
      if (M && Date.now() < parseInt(M, 10))
        return Promise.resolve(!0);
    }
    return new Promise((M) => {
      m(), a(!1), o({ kind: "confirm", options: N, resolve: M });
    });
  }, [m]), v = te((N) => new Promise((M) => {
    m(), o({ kind: "prompt", options: N, resolve: M });
  }), [m]), y = te((N) => new Promise((M) => {
    m(), o({ kind: "alert", options: N, resolve: M });
  }), [m]);
  ue(() => {
    if (i) {
      const N = setTimeout(() => {
        var M;
        return (M = l.current) == null ? void 0 : M.focus();
      }, 50);
      return () => clearTimeout(N);
    }
  }, [i]);
  const x = te(() => {
    var N, M;
    if (i) {
      if (i.kind === "confirm") {
        const F = i.options;
        F.suppressKey && s && localStorage.setItem(F.suppressKey, String(Date.now() + 864e5)), i.resolve(!0);
      } else i.kind === "prompt" ? i.resolve(((M = (N = l.current) == null ? void 0 : N.value) == null ? void 0 : M.trim()) || null) : i.resolve();
      o(null);
    }
  }, [i, s]), S = i !== null;
  ue(() => {
    if (!S) return;
    const N = (M) => {
      M.key !== "Enter" || M.shiftKey || M.metaKey || M.ctrlKey || M.altKey || (M.preventDefault(), M.stopImmediatePropagation(), !tn(M) && x());
    };
    return document.addEventListener("keydown", N, !0), () => document.removeEventListener("keydown", N, !0);
  }, [S, x]);
  const k = te(() => {
    i && (i.kind === "confirm" ? i.resolve(!1) : i.kind === "prompt" ? i.resolve(null) : i.resolve(), o(null));
  }, [i]);
  return /* @__PURE__ */ A(rc.Provider, { value: { confirm: g, prompt: v, alert: y }, children: [
    n,
    S && /* @__PURE__ */ p(
      qs,
      {
        open: !0,
        onClose: k,
        closable: (i == null ? void 0 : i.kind) !== "alert",
        dismissOnBackdrop: (i == null ? void 0 : i.kind) !== "alert",
        title: (i == null ? void 0 : i.options.title) ?? "",
        width: "max-w-sm",
        flat: !0,
        footer: i && /* @__PURE__ */ A(Et, { children: [
          i.kind !== "alert" && /* @__PURE__ */ p(Hr, { variant: "ghost", onClick: k, children: "Cancel" }),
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
            jl,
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
  const r = C(null), i = si();
  return ue(() => {
    r.current && qf(r.current, t);
  }, [t]), To(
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
function qv() {
  return { "data-no-longpress": "true" };
}
function Yf(n) {
  const e = n.tagName;
  return !!(e === "INPUT" || e === "TEXTAREA" || e === "SELECT" || e === "BUTTON" || n.isContentEditable || n.closest("[data-no-longpress]") || n.closest("button, input, select, textarea"));
}
function Vv({
  children: n,
  showRing: e = !0,
  longPressMs: t = _f,
  targetSelector: r = "[data-context-menu]",
  shouldStartLongPress: i,
  onLongPress: o
}) {
  const [s, a] = ie(null), l = Ao(), c = C(null), u = C(null), d = C({ x: 0, y: 0, target: null }), f = C(!1), h = Math.min(jf, t * 0.5), m = C(i);
  m.current = i;
  const g = C(o);
  return g.current = o, ue(() => {
    if (!it || !l) return;
    const v = (k) => {
      if (!as(k.pointerType) || k.button !== 0) return;
      const N = k.target;
      if (!N.closest(r) || (m.current ? !m.current(N) : Yf(N))) return;
      const M = k.clientX, F = k.clientY;
      d.current = { x: M, y: F, target: k.target }, f.current = !0, e && (u.current = setTimeout(() => a({ x: M, y: F }), h)), c.current = setTimeout(() => {
        if (!f.current) return;
        u.current && (clearTimeout(u.current), u.current = null), a(null);
        const E = d.current.target;
        if (!E) return;
        const w = g.current;
        if (w) {
          w(E, M, F);
          return;
        }
        const I = new MouseEvent("contextmenu", {
          bubbles: !0,
          cancelable: !0,
          clientX: M,
          clientY: F,
          button: 2,
          view: window
        });
        E.dispatchEvent(I);
      }, t);
    }, y = (k) => {
      if (!f.current || c.current === null) return;
      const N = k.clientX - d.current.x, M = k.clientY - d.current.y;
      Math.sqrt(N * N + M * M) > Wf && (clearTimeout(c.current), c.current = null, u.current && (clearTimeout(u.current), u.current = null), f.current = !1, a(null));
    }, x = () => {
      c.current !== null && (clearTimeout(c.current), c.current = null), u.current !== null && (clearTimeout(u.current), u.current = null), f.current = !1, a(null);
    }, S = (k) => {
      as(k.pointerType) && (c.current !== null && (clearTimeout(c.current), c.current = null), u.current !== null && (clearTimeout(u.current), u.current = null), f.current = !1, a(null));
    };
    return l == null || l.addEventListener("pointerdown", v), l.addEventListener("pointermove", y), l.addEventListener("pointerup", x), l.addEventListener("pointercancel", x), l.addEventListener("pointerleave", S), () => {
      l.removeEventListener("pointerdown", v), l.removeEventListener("pointermove", y), l.removeEventListener("pointerup", x), l == null || l.removeEventListener("pointercancel", x), l == null || l.removeEventListener("pointerleave", S), c.current !== null && clearTimeout(c.current), u.current !== null && clearTimeout(u.current);
    };
  }, [e, t, h, r]), /* @__PURE__ */ A(Et, { children: [
    n,
    e && s && /* @__PURE__ */ p(Vf, { x: s.x, y: s.y, ms: t - h })
  ] });
}
function Yv() {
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
function Uv({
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
function ic(n, e, t) {
  const r = n * 12 + e + t;
  let i = Math.floor(r / 12), o = (r % 12 + 12) % 12;
  return i < Sn && (i = Sn, o = 0), i > Cn && (i = Cn, o = 11), { year: i, month: o };
}
function ur(n, e) {
  const t = new Date(n.year, n.month, n.day + e), r = { year: t.getFullYear(), month: t.getMonth(), day: t.getDate() };
  return r.year < Sn || r.year > Cn ? null : r;
}
function us(n, e) {
  const t = ic(n.year, n.month, e);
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
function oc(n, e, t, r) {
  return new Date(n, e, t).toLocaleDateString(r, Zf);
}
function eh(n, e) {
  const t = mr(n);
  return t ? oc(t.year, t.month, t.day, e) : n;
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
  const i = oc(n, e, t, r.locale);
  return r.today ? `${i}, ${th(r.locale)}` : i;
}
const rh = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"], ih = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
function Gv({ selected: n, onChange: e, theme: t, showChips: r = !0, className: i = "", initialView: o }) {
  const s = rn(), a = t ?? (s == null ? void 0 : s.mode) ?? "light", l = /* @__PURE__ */ new Date(), c = (() => {
    if (!o) return l;
    const _ = /* @__PURE__ */ new Date(o + "T00:00:00");
    return isNaN(_.getTime()) ? l : _;
  })(), u = Dn(l.getFullYear(), l.getMonth(), l.getDate()), [d, f] = ie(c.getFullYear()), [h, m] = ie(c.getMonth()), [g, v] = ie("days"), [y, x] = ie(null), [S, k] = ie(() => Dn(c.getFullYear(), c.getMonth(), c.getDate())), N = C(/* @__PURE__ */ new Map()), M = C(/* @__PURE__ */ new Map()), F = C(/* @__PURE__ */ new Map()), E = C(null), w = C(null), I = C(null), R = Ue(() => new Set(n), [n]), D = (_) => {
    R.has(_) ? e(n.filter((me) => me !== _)) : e([...n, _]);
  }, V = (_) => {
    const me = n.indexOf(_);
    I.current = { index: Math.max(me, 0), removedKey: _ }, D(_);
  }, q = Ue(() => {
    const _ = br(d, h), me = new Date(d, h, 1).getDay(), Ge = [];
    for (let Be = 0; Be < me; Be++) Ge.push({ key: `pad-${Be}`, day: 0, empty: !0 });
    for (let Be = 1; Be <= _; Be++) Ge.push({ key: Dn(d, h, Be), day: Be, empty: !1 });
    return Ge;
  }, [d, h]), U = `${d}-${String(h + 1).padStart(2, "0")}-`, oe = (_) => _.startsWith(U), ae = n.find(oe), j = oe(S) ? S : oe(u) ? u : ae ?? Dn(d, h, 1), J = (_) => {
    const me = N.current.get(_);
    return me ? (me.focus(), !0) : !1;
  };
  ue(() => {
    if (g !== "days") return;
    const _ = E.current;
    if (!_) return;
    const me = N.current.get(_);
    me && (E.current = null, me.focus());
  }, [g, d, h, q]), ue(() => {
    if (g !== "months") return;
    const _ = w.current;
    if (_ == null) return;
    const me = M.current.get(_);
    me && (w.current = null, me.focus());
  }, [g, d, h]), ue(() => {
    const _ = I.current;
    if (!_ || n.includes(_.removedKey)) return;
    I.current = null;
    const me = n[Math.min(_.index, n.length - 1)], Ge = me != null ? F.current.get(me) : void 0;
    if (Ge) {
      Ge.focus();
      return;
    }
    if (g === "days") {
      const Be = oe(_.removedKey) ? _.removedKey : j;
      Be !== S && k(Be);
      const Le = N.current.get(Be);
      Le && Le.focus();
    } else {
      const Be = M.current.get(h);
      Be && Be.focus();
    }
  }, [n, g, d, h, S, j]);
  const ce = (_) => f((me) => Math.max(Sn, Math.min(Cn, me + _))), Re = (_) => {
    const me = ic(d, h, _);
    if (me.year === d && me.month === h) return;
    const Ge = mr(j), Be = Math.min((Ge == null ? void 0 : Ge.day) ?? 1, br(me.year, me.month));
    f(me.year), m(me.month), k(Dn(me.year, me.month, Be));
  }, $ = () => {
    if (y === null) return;
    const _ = parseInt(y, 10);
    !isNaN(_) && _ >= Sn && _ <= Cn && f(_), x(null);
  }, Fe = () => {
    w.current = h, v("months");
  }, De = (_) => {
    m(_), v("days");
    const me = `${d}-${String(_ + 1).padStart(2, "0")}-`;
    let Be = n.find((Le) => Le.startsWith(me)) ?? (d === l.getFullYear() && _ === l.getMonth() ? u : Dn(d, _, 1));
    mr(Be) || (Be = Dn(d, _, 1)), k(Be), E.current = Be;
  }, Ce = () => {
    f(l.getFullYear()), m(l.getMonth()), v("days"), k(u), E.current = u;
  }, le = (_) => {
    const me = mr(_);
    me && (k(_), me.year !== d || me.month !== h ? (E.current = _, f(me.year), m(me.month)) : J(_));
  }, ge = (_, me) => {
    if (_.altKey || _.ctrlKey || _.metaKey || !Xf(_.key)) return;
    _.preventDefault();
    const Ge = Qf(me, _.key, { shiftKey: _.shiftKey });
    Ge !== me && le(Ge);
  }, xe = (_) => n.some((me) => me.startsWith(`${d}-${String(_ + 1).padStart(2, "0")}`)), we = bt(), P = Q(4, 8, we), W = Q(16, 20, we), K = Q(10, 11, we), fe = Q(6, 8, we), ye = Q(12, 14, we), Ke = Q(6, 10, we), Se = Q(12, 14, we), je = Q(8, 12, we), tt = Q(10, 12, we), ve = Q(6, 10, we), $e = Q(2, 6, we), z = Q(64, 80, we), ee = { padding: P }, pe = { width: W, height: W }, re = { fontSize: K, paddingTop: fe, paddingBottom: fe }, Z = { fontSize: ye, paddingTop: Ke, paddingBottom: Ke }, Te = { fontSize: Se, paddingTop: je, paddingBottom: je }, Ie = { fontSize: tt, padding: `${$e}px ${ve}px` }, et = "bg-[var(--ui-date-selected-bg)] text-[color:var(--ui-date-selected-text)] hover:bg-[var(--ui-date-selected-hover-bg)]", Ye = "text-[color:var(--ui-text)] hover:bg-[var(--ui-card-hover)]";
  return /* @__PURE__ */ A("div", { "data-mode": a, "data-accent": s == null ? void 0 : s.accent, "data-surface": s == null ? void 0 : s.surface, className: `border rounded-lg overflow-hidden w-full border-[color:var(--ui-border-strong)] bg-[var(--ui-date-body-bg)] text-[color:var(--ui-text)] ${i}`, children: [
    /* @__PURE__ */ A("div", { className: "flex items-center justify-between px-3 py-2 border-b bg-[var(--ui-date-header-bg)] text-[color:var(--ui-date-header-text)] border-[color:var(--ui-border)]", children: [
      /* @__PURE__ */ p(
        "button",
        {
          type: "button",
          onClick: () => g === "months" ? ce(-1) : Re(-1),
          style: ee,
          className: "rounded transition-colors text-[color:var(--ui-date-header-muted)] hover:bg-[var(--ui-date-header-hover)] hover:text-[color:var(--ui-date-header-text)]",
          "aria-label": g === "months" ? "Previous year" : "Previous month",
          children: /* @__PURE__ */ p(yl, { style: pe })
        }
      ),
      g === "days" ? /* @__PURE__ */ p(
        "button",
        {
          type: "button",
          onClick: Fe,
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
          onBlur: $,
          onKeyDown: (_) => {
            _.key === "Enter" && (_.preventDefault(), $()), _.key === "Escape" && x(null);
          },
          style: { width: z },
          className: "text-sm text-center font-semibold rounded outline-none py-0.5 bg-[var(--ui-date-header-hover)] text-[color:var(--ui-date-header-text)] ui-touch-editable"
        }
      ),
      /* @__PURE__ */ p(
        "button",
        {
          type: "button",
          onClick: () => g === "months" ? ce(1) : Re(1),
          style: ee,
          className: "rounded transition-colors text-[color:var(--ui-date-header-muted)] hover:bg-[var(--ui-date-header-hover)] hover:text-[color:var(--ui-date-header-text)]",
          "aria-label": g === "months" ? "Next year" : "Next month",
          children: /* @__PURE__ */ p(fo, { style: pe })
        }
      )
    ] }),
    /* @__PURE__ */ p("div", { role: "status", "aria-live": "polite", "aria-atomic": "true", className: "ui-visually-hidden", children: pi(d, h) }),
    g === "months" ? /* @__PURE__ */ A("div", { children: [
      /* @__PURE__ */ p("div", { role: "group", "aria-label": "Months", className: "grid grid-cols-3 text-center", children: ih.map((_, me) => /* @__PURE__ */ A(
        "button",
        {
          ref: (Ge) => {
            Ge ? M.current.set(me, Ge) : M.current.delete(me);
          },
          type: "button",
          onClick: () => De(me),
          "aria-label": pi(d, me),
          "aria-current": me === h ? "true" : void 0,
          style: Te,
          className: `relative font-medium transition-colors border-b border-[color:var(--ui-border)] ${me === h ? et : Ye}`,
          children: [
            _,
            xe(me) && /* @__PURE__ */ p("span", { className: `absolute bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full ${me === h ? "bg-[var(--ui-date-selected-text)]" : "bg-[var(--ui-accent-solid)]"}` })
          ]
        },
        _
      )) }),
      /* @__PURE__ */ p("div", { className: "text-center border-t border-[color:var(--ui-border)]", children: /* @__PURE__ */ p(
        "button",
        {
          type: "button",
          onClick: Ce,
          style: { paddingTop: Ke, paddingBottom: Ke, fontSize: ye },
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
          rh.map((_) => /* @__PURE__ */ p("div", { "aria-hidden": "true", style: re, className: "font-semibold uppercase tracking-wider border-b text-[color:var(--ui-text-faint)] border-[color:var(--ui-border)]", children: _ }, _)),
          q.map((_) => _.empty ? /* @__PURE__ */ p("div", {}, _.key) : /* @__PURE__ */ p(
            "button",
            {
              ref: (me) => {
                me ? N.current.set(_.key, me) : N.current.delete(_.key);
              },
              type: "button",
              onClick: () => D(_.key),
              onFocus: () => k(_.key),
              onKeyDown: (me) => ge(me, _.key),
              tabIndex: _.key === j ? 0 : -1,
              "aria-pressed": R.has(_.key),
              "aria-current": _.key === u ? "date" : void 0,
              "aria-label": nh(d, h, _.day, { today: _.key === u }),
              style: Z,
              className: `font-medium transition-colors border-b border-[color:var(--ui-border)] ${R.has(_.key) ? et : Ye}`,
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
        const me = /* @__PURE__ */ new Date(_ + "T00:00:00"), Ge = me.getFullYear() === l.getFullYear() ? me.toLocaleString("default", { month: "short", day: "numeric" }) : me.toLocaleString("default", { month: "short", day: "numeric", year: "numeric" });
        return /* @__PURE__ */ A(
          "button",
          {
            ref: (Be) => {
              Be ? F.current.set(_, Be) : F.current.delete(_);
            },
            type: "button",
            onClick: () => V(_),
            "aria-label": `Remove ${Ge} — ${eh(_)}`,
            style: Ie,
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
function Jv({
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
  const h = (k) => e instanceof Set ? e.has(k) : e.includes(k), m = bt(), g = Q(12, 16, m), v = Q(8, 12, m), y = Q(12, 14, m), x = Q(16, 20, m), S = r != null || i != null;
  return /* @__PURE__ */ A("div", { className: f, ...d ? { "data-theme": d } : {}, children: [
    S && /* @__PURE__ */ A("div", { className: "flex items-center justify-between ui-checklist-header", children: [
      r != null && /* @__PURE__ */ p("span", { className: "ui-checklist-title", children: r }),
      i != null && /* @__PURE__ */ p("button", { type: "button", disabled: c, onClick: i, className: "ui-checklist-toggleall", children: s ?? (o ? "Deselect all" : "Select all") })
    ] }),
    /* @__PURE__ */ A(
      "div",
      {
        className: `ui-checklist scrollbar-custom ${c ? "ui-checklist-disabled" : ""}`,
        style: l ? { maxHeight: l, overflowY: "auto" } : void 0,
        children: [
          n.map((k) => {
            const N = h(k.id), M = /* @__PURE__ */ p($s, { checked: N, size: x });
            return /* @__PURE__ */ A(
              "button",
              {
                type: "button",
                disabled: c,
                onClick: () => t(k.id),
                "aria-pressed": N,
                className: `ui-checklist-item ${N ? "ui-checklist-item-checked" : ""}`,
                style: { padding: `${v}px ${g}px`, fontSize: y },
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
          n.length === 0 && /* @__PURE__ */ p("div", { className: "ui-checklist-empty", children: a })
        ]
      }
    )
  ] });
}
function Xv({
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
  const f = bt(), h = l ? 10 : Q(12, 16, f), m = l ? 6 : Q(8, 12, f), g = l ? 12 : Q(12, 14, f), v = l ? 14 : Q(16, 20, f), y = Xr(), x = Xr(), S = o ?? (r != null ? x : void 0);
  return /* @__PURE__ */ A("div", { className: d, ...u ? { "data-theme": u } : {}, children: [
    r != null && /* @__PURE__ */ p("div", { className: "flex items-center justify-between ui-checklist-header", children: /* @__PURE__ */ p("span", { id: x, className: "ui-checklist-title", children: r }) }),
    /* @__PURE__ */ A(
      "div",
      {
        role: "radiogroup",
        "aria-label": S ? void 0 : i,
        "aria-labelledby": S,
        className: `ui-checklist scrollbar-custom ${c ? "ui-checklist-disabled" : ""}`,
        style: a ? { maxHeight: a, overflowY: "auto" } : void 0,
        children: [
          n.map((k) => {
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
                      name: y,
                      value: String(k.id),
                      checked: N,
                      disabled: c,
                      onChange: () => t(k.id)
                    }
                  ),
                  /* @__PURE__ */ p("span", { className: "ui-radio-circle", style: { width: v, height: v }, "aria-hidden": !0, children: N && /* @__PURE__ */ p("span", { className: "ui-radio-dot" }) }),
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
const Qv = ({
  className: n,
  children: e,
  reference: t,
  placement: r = "top",
  anchorMode: i = "visible",
  offset: o = 8
}) => {
  const s = $i(), { refs: a, floatingStyles: l } = dd({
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
    whileElementsMounted: fd
  });
  return mt(() => {
    t && a.setReference(t);
  }, [t, a]), /* @__PURE__ */ A(Et, { children: [
    !t && /* @__PURE__ */ p("div", { ref: a.setReference, className: "ui-chrome-anchor", "aria-hidden": !0 }),
    s && To(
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
  const t = rn(), r = bt(), i = Q(10, 12, r), o = Q(6, 6, r), s = Q(10, 12, r), a = { padding: `${o}px ${i}px`, fontSize: s }, l = si(), c = $i(), u = Xr(), [d, f] = ie(!1), [h, m] = ie({ x: 0, y: 0 }), [g, v] = ie(!1), y = C(null), x = C(null), S = C(null), k = C(!1), N = C(!1);
  ue(() => {
    v(!0);
  }, []);
  const M = () => {
    if (!y.current) return;
    const oe = y.current.getBoundingClientRect();
    m({ x: oe.left + oe.width / 2, y: oe.top });
  }, F = () => {
    S.current && (clearTimeout(S.current), S.current = null);
  }, E = C(null);
  E.current || (E.current = () => {
    F(), k.current = !1, N.current = !1, f(!1), Na(E.current);
  });
  const w = E.current, I = () => {
    F(), M(), f(!0), sh(w);
  }, R = () => {
    F(), S.current = setTimeout(() => {
      S.current = null, !k.current && !N.current && w();
    }, oh);
  };
  ue(() => () => {
    S.current && clearTimeout(S.current), Na(w);
  }, [w]), ue(() => (d && c && (M(), c.addEventListener("scroll", M, !0)), () => c == null ? void 0 : c.removeEventListener("scroll", M, !0)), [d]), ue(() => {
    var j;
    if (!d) return;
    const oe = ((j = y.current) == null ? void 0 : j.ownerDocument) ?? document, ae = (J) => {
      var Re, $;
      const ce = J.target;
      ce && ((Re = y.current) != null && Re.contains(ce) || ($ = x.current) != null && $.contains(ce) || w());
    };
    return oe.addEventListener("pointerdown", ae, !0), () => oe.removeEventListener("pointerdown", ae, !0);
  }, [d, w]);
  const D = ah(e, n), V = St.isValidElement(e) ? e.props : null, q = n && Object.keys(D).length === 0 && !(V != null && V["aria-describedby"]) ? { "aria-describedby": u } : {}, U = St.isValidElement(e) ? St.cloneElement(e, { ...D, ...q }) : e;
  return /* @__PURE__ */ A(
    "div",
    {
      ref: y,
      className: "inline-flex",
      onMouseEnter: () => {
        k.current = !0, I();
      },
      onMouseLeave: () => {
        k.current = !1, N.current = !1, R();
      },
      onFocusCapture: (oe) => {
        oe.target !== oe.currentTarget && (N.current = !0, I());
      },
      onBlurCapture: (oe) => {
        oe.relatedTarget && oe.currentTarget.contains(oe.relatedTarget) || (N.current = !1, R());
      },
      onKeyDown: (oe) => {
        oe.key !== "Escape" || oe.defaultPrevented || w();
      },
      children: [
        U,
        g && To(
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
• `).map((oe, ae) => /* @__PURE__ */ p("div", { className: ae > 0 ? "mt-0.5 pt-0.5 border-t border-[color:var(--ui-tooltip-sep)]" : "", children: oe }, ae)),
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
function zo() {
  const n = bt(), e = it, t = e ? Q(28, 40, n) : 28, r = e ? Q(28, 40, n) : 28, i = e ? Q(10, 14, n) : 10, o = e ? Q(10, 14, n) : 10, s = e ? Q(8, 10, n) : 8;
  return {
    toggle: { width: t, height: t },
    control: { height: r, padding: `0 ${i}px`, fontSize: o },
    input: { height: r, padding: `0 ${s}px`, fontSize: it ? "max(16px, 1rem)" : o }
  };
}
const Zv = it ? "text-xs font-semibold text-[color:var(--ui-label)] uppercase tracking-wider shrink-0 w-24" : "text-[9px] font-semibold text-[color:var(--ui-label)] uppercase tracking-wider shrink-0 w-16", uh = it ? "h-10 px-3.5 text-sm font-medium rounded bg-[var(--ui-btn-bg)] border border-[color:var(--ui-input-border)] text-[color:var(--ui-text)] hover:bg-[var(--ui-item-hover-bg)] disabled:opacity-30 flex items-center gap-2 transition-colors" : "h-7 px-2.5 text-[10px] font-medium rounded bg-[var(--ui-btn-bg)] border border-[color:var(--ui-input-border)] text-[color:var(--ui-text)] hover:bg-[var(--ui-item-hover-bg)] disabled:opacity-30 flex items-center gap-1.5 transition-colors", Ui = it ? "h-10 px-3 text-sm font-medium rounded bg-[var(--ui-btn-bg)] border border-[color:var(--ui-input-border)] text-[color:var(--ui-text-muted)] hover:bg-[var(--ui-item-hover-bg)] disabled:opacity-25 flex items-center gap-1 transition-colors" : "h-7 px-2 text-[10px] font-medium rounded bg-[var(--ui-btn-bg)] border border-[color:var(--ui-input-border)] text-[color:var(--ui-text-muted)] hover:bg-[var(--ui-item-hover-bg)] disabled:opacity-25 flex items-center gap-0.5 transition-colors", dh = "hover:bg-[var(--ui-danger-hover-bg)] hover:text-[color:var(--ui-danger-hover-text)]", eb = it ? "h-10 w-10 rounded border flex items-center justify-center disabled:opacity-25 transition-colors" : "h-7 w-7 rounded border flex items-center justify-center disabled:opacity-25 transition-colors", tb = "bg-[var(--ui-accent-selected-bg)] border-[var(--ui-border-strong)] text-[color:var(--ui-accent-selected-text)]", nb = "bg-[var(--ui-btn-bg)] border-[color:var(--ui-input-border)] text-[color:var(--ui-text-faint)] hover:bg-[var(--ui-item-hover-bg)]", fh = it ? "h-10 px-2.5 text-sm bg-[var(--ui-input-bg)] border border-[color:var(--ui-input-border)] rounded text-[color:var(--ui-input-text)] placeholder:text-[color:var(--ui-text-disabled)] outline-none focus:border-[var(--ui-input-focus-border)] disabled:opacity-30" : "h-7 px-2 text-[10px] bg-[var(--ui-input-bg)] border border-[color:var(--ui-input-border)] rounded text-[color:var(--ui-input-text)] placeholder:text-[color:var(--ui-text-disabled)] outline-none focus:border-[var(--ui-input-focus-border)] disabled:opacity-30", rb = it ? "w-14 h-9 bg-[var(--ui-input-bg)] border border-[color:var(--ui-input-border)] rounded text-sm text-center text-[color:var(--ui-input-text)] outline-none focus:border-[var(--ui-input-focus-border)] shrink-0 read-only:opacity-50" : "w-10 h-6 bg-[var(--ui-input-bg)] border border-[color:var(--ui-input-border)] rounded text-[11px] text-center text-[color:var(--ui-input-text)] outline-none focus:border-[var(--ui-input-focus-border)] shrink-0 read-only:opacity-50", sc = it ? "w-px h-7 bg-[var(--ui-sep)] mx-1" : "w-px h-5 bg-[var(--ui-sep)] mx-0.5", hh = "inline-flex rounded-[var(--ui-radius-btn)] overflow-hidden border border-[var(--ui-border-strong)]", ph = it ? "h-10 px-3 text-sm rounded bg-[var(--ui-input-bg)] border border-[color:var(--ui-input-border)] text-[color:var(--ui-input-text)] hover:border-[var(--ui-input-focus-border)] disabled:opacity-30 disabled:pointer-events-none flex items-center justify-between gap-1" : "h-7 px-2.5 text-[10px] rounded bg-[var(--ui-input-bg)] border border-[color:var(--ui-input-border)] text-[color:var(--ui-input-text)] hover:border-[var(--ui-input-focus-border)] disabled:opacity-30 disabled:pointer-events-none flex items-center justify-between gap-1", Gi = ({ onClick: n, disabled: e, title: t, className: r = uh, children: i }) => {
  const o = zo();
  return /* @__PURE__ */ p(fr, { content: t, children: /* @__PURE__ */ p("button", { onClick: n, disabled: e, "aria-label": t, style: o.control, className: `${r} ${e ? "disabled:opacity-30 disabled:pointer-events-none" : ""}`, children: i }) });
}, Ji = {
  wrap: "border-[color:var(--ui-border-strong)] bg-[var(--ui-seg-track-bg)]",
  pill: "bg-[var(--ui-seg-pill)]",
  active: "text-[color:var(--ui-accent-pill-text)]",
  idle: "text-[color:var(--ui-text-muted)] hover:text-[color:var(--ui-text-strong)] hover:bg-[var(--ui-seg-hover)]"
}, ib = ({ value: n, options: e, onChange: t, disabled: r, active: i, stretch: o, dense: s, variant: a = "chrome", theme: l, tablist: c, iconCollapse: u = !1, iconWithLabel: d = !0, ariaLabel: f }) => {
  const h = rn(), m = l ?? rf(h), g = l === "blue" || l === "emerald" ? l : (h == null ? void 0 : h.accent) ?? "zinc", v = { "data-mode": m === "dark" ? "dark" : "light", "data-accent": g }, y = zo(), x = bt(), S = s && !it ? 24 : y.control.height, k = er({ px: 12, py: 6, fs: 12 }, { px: 16, py: 10, fs: 14 }), N = it ? k : { padding: "0 12px", fontSize: 12, height: s ? 20 : 24 }, M = (R) => i ? i(R) : n === R, F = St.useRef(null), E = St.useRef([]), w = Math.max(0, e.findIndex((R) => M(R.v))), I = ch(F, E, w);
  return a === "track" ? /* @__PURE__ */ A(
    "div",
    {
      ref: F,
      role: c ? "tablist" : "group",
      "aria-label": f,
      ...v,
      className: `relative inline-flex items-center rounded-[var(--ui-radius-btn)] border p-0.5 ${it ? "" : s ? "h-[26px]" : "h-[30px]"} ${o ? "w-full" : ""} ${Ji.wrap}`,
      children: [
        I.style && /* @__PURE__ */ p(
          "span",
          {
            "aria-hidden": !0,
            className: `absolute rounded-[var(--ui-radius-inset)] ${Ji.pill} ${I.motionClass}`,
            style: { ...I.style, top: 2, bottom: 2 }
          }
        ),
        e.map((R, D) => {
          const V = M(R.v), q = u && !!R.icon;
          return /* @__PURE__ */ p(
            "button",
            {
              ref: (U) => {
                E.current[D] = U;
              },
              ...R.dataProps,
              type: "button",
              disabled: r,
              onClick: () => t(R.v),
              title: R.title,
              role: c ? "tab" : void 0,
              "aria-selected": c ? V : void 0,
              "aria-pressed": c ? void 0 : V,
              "aria-label": R.ariaLabel ?? (R.l ? void 0 : R.title),
              style: N,
              className: `relative z-10 inline-flex cursor-pointer select-none items-center justify-center whitespace-nowrap rounded-[var(--ui-radius-inset)] font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-30 ${q ? "group gap-0" : "gap-1.5"} ${o ? "flex-1" : ""} ${V ? Ji.active : Ji.idle}`,
              children: /* @__PURE__ */ p(
                Wl,
                {
                  icon: R.icon,
                  collapse: q,
                  iconWithLabel: d,
                  active: V,
                  gap: Q(6, 8, x),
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
    /* @__PURE__ */ A("div", { ref: F, ...v, className: `relative ${hh} bg-[var(--ui-seg-track-bg)]${o ? " w-full" : ""}`, children: [
      I.style && /* @__PURE__ */ p(
        "span",
        {
          "aria-hidden": !0,
          className: `absolute bg-[var(--ui-accent-pill-bg)] ${I.motionClass}`,
          style: { ...I.style, top: 0, bottom: 0 }
        }
      ),
      e.map((R, D) => {
        const V = M(R.v);
        return /* @__PURE__ */ A(
          "button",
          {
            ref: (q) => {
              E.current[D] = q;
            },
            ...R.dataProps,
            disabled: r,
            onClick: () => t(R.v),
            title: R.title,
            style: { ...y.control, height: S },
            className: `relative z-10 font-medium transition-colors disabled:opacity-30 ${o ? "flex-1" : ""} ${V ? "text-[color:var(--ui-accent-pill-text)]" : "text-[color:var(--ui-text-muted)] hover:bg-[var(--ui-accent-hover-bg)]"} ${R.v !== e[e.length - 1].v ? "border-r border-[var(--ui-border)]" : ""}`,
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
}, ob = ({ children: n }) => /* @__PURE__ */ A("div", { className: "flex items-center gap-2 min-w-max", children: [
  /* @__PURE__ */ p("span", { className: it ? "text-xs font-semibold text-[color:var(--ui-label)] uppercase tracking-wider" : "text-[9px] font-semibold text-[color:var(--ui-label)] uppercase tracking-wider", children: n }),
  /* @__PURE__ */ p("div", { className: "h-px bg-[var(--ui-sep)]", style: { minWidth: 24, flex: 1 } })
] }), mh = "text-[10px] font-medium text-[color:var(--ui-label)] uppercase tracking-wider mb-1", gh = "text-[10px] font-medium text-[color:var(--ui-label)] uppercase tracking-wider w-28 shrink-0", sb = ({ label: n, children: e, tall: t }) => /* @__PURE__ */ A("div", { className: t ? "flex flex-col gap-1 py-0.5" : "flex items-center gap-2 py-0.5", children: [
  n && /* @__PURE__ */ p("span", { className: t ? mh : gh, children: n }),
  e
] }), ab = ({ leading: n, trailing: e, className: t = "" }) => /* @__PURE__ */ A("div", { className: `flex flex-wrap items-center gap-1.5 px-2.5 py-1.5 rounded-md bg-[var(--ui-card-bg)] border border-[color:var(--ui-card-border)] min-w-0 ${t}`, children: [
  n,
  e && /* @__PURE__ */ p("div", { className: "ml-auto flex flex-wrap items-center justify-end gap-1", children: e })
] }), lb = ({ readOnly: n, onDuplicate: e, onRemove: t, onMove: r, compact: i }) => (
  // One unbreakable cluster: when a header's trailing wraps, the move pair and
  // the duplicate/delete pair stay together (no orphaned icons on a line).
  /* @__PURE__ */ A("div", { className: "flex items-center gap-1 shrink-0", children: [
    /* @__PURE__ */ p(Gi, { onClick: () => r(-1), disabled: n, title: "Move up", className: Ui, children: /* @__PURE__ */ p(Uu, { className: "w-2.5 h-2.5" }) }),
    /* @__PURE__ */ p(Gi, { onClick: () => r(1), disabled: n, title: "Move down", className: Ui, children: /* @__PURE__ */ p(Gu, { className: "w-2.5 h-2.5" }) }),
    /* @__PURE__ */ p(Gi, { onClick: e, disabled: n, title: "Duplicate", className: Ui, children: /* @__PURE__ */ p(gl, { className: "w-2.5 h-2.5" }) }),
    /* @__PURE__ */ p("div", { className: sc }),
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
function ac(n, e, t) {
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
      return l && l < s.length && l < a.length && uc(s.charCodeAt(l - 1)) && cc(s.charCodeAt(l)) && t--, t;
    }
    if (i.content.size || o.content.size) {
      let s = ac(i.content, o.content, t + 1);
      if (s != null)
        return s;
    }
    t += i.nodeSize;
  }
}
function lc(n, e, t, r) {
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
      return d && f && d < c.length && uc(c.charCodeAt(d - 1)) && cc(c.charCodeAt(d)) && (t++, r++), { a: t, b: r };
    }
    if (s.content.size || a.content.size) {
      let c = lc(s.content, a.content, t - 1, r - 1);
      if (c)
        return c;
    }
    t -= l, r -= l;
  }
}
function cc(n) {
  return n >= 56320 && n < 57344;
}
function uc(n) {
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
    return ac(this, e, t);
  }
  /**
  Find the first position, searching from the end, at which this
  fragment and the given fragment differ, or `null` if they are
  the same. Since this position will not be the same in both
  nodes, an object with two separate positions is returned.
  */
  findDiffEnd(e, t = this.size, r = e.size) {
    return lc(this, e, t, r);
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
const Uo = { index: 0, offset: 0 };
function Xi(n, e) {
  return Uo.index = n, Uo.offset = e, Uo;
}
function vo(n, e) {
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
      if (!vo(n[r], e[r]))
        return !1;
  } else {
    for (let r in n)
      if (!(r in e) || !vo(n[r], e[r]))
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
    return this == e || this.type == e.type && vo(this.attrs, e.attrs);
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
class Ci extends Error {
}
class Me {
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
    let r = fc(this.content, e + this.openStart, t, this.openStart + 1, this.openEnd + 1);
    return r && new Me(r, this.openStart, this.openEnd);
  }
  /**
  @internal
  */
  removeBetween(e, t) {
    return new Me(dc(this.content, e + this.openStart, t + this.openStart), this.openStart, this.openEnd);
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
      return Me.empty;
    let r = t.openStart || 0, i = t.openEnd || 0;
    if (typeof r != "number" || typeof i != "number")
      throw new RangeError("Invalid input for Slice.fromJSON");
    return new Me(de.fromJSON(e, t.content), r, i);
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
    return new Me(e, r, i);
  }
}
Me.empty = new Me(de.empty, 0, 0);
function dc(n, e, t) {
  let { index: r, offset: i } = n.findIndex(e), o = n.maybeChild(r), { index: s, offset: a } = n.findIndex(t);
  if (i == e || o.isText) {
    if (a != t && !n.child(s).isText)
      throw new RangeError("Removing non-flat range");
    return n.cut(0, e).append(n.cut(t));
  }
  if (r != s)
    throw new RangeError("Removing non-flat range");
  return n.replaceChild(r, o.copy(dc(o.content, e - i - 1, t - i - 1)));
}
function fc(n, e, t, r, i, o) {
  let { index: s, offset: a } = n.findIndex(e), l = n.maybeChild(s);
  if (a == e || l.isText)
    return o && r <= 0 && i <= 0 && !o.canReplace(s, s, t) ? null : n.cut(0, e).append(t).append(n.cut(e));
  let c = fc(l.content, e - a - 1, t, s == 0 ? r - 1 : 0, s == n.childCount - 1 ? i - 1 : 0, l);
  return c && n.replaceChild(s, l.copy(c));
}
function vh(n, e, t) {
  if (t.openStart > n.depth)
    throw new Ci("Inserted content deeper than insertion position");
  if (n.depth - t.openStart != e.depth - t.openEnd)
    throw new Ci("Inconsistent open depths");
  return hc(n, e, t, 0);
}
function hc(n, e, t, r) {
  let i = n.index(r), o = n.node(r);
  if (i == e.index(r) && r < n.depth - t.openStart) {
    let s = hc(n, e, t, r + 1);
    return o.copy(o.content.replaceChild(i, s));
  } else if (t.content.size)
    if (!t.openStart && !t.openEnd && n.depth == r && e.depth == r) {
      let s = n.parent, a = s.content;
      return yr(s, a.cut(0, n.parentOffset).append(t.content).append(a.cut(e.parentOffset)));
    } else {
      let { start: s, end: a } = bh(t, n);
      return yr(o, mc(n, s, a, e, r));
    }
  else return yr(o, bo(n, e, r));
}
function pc(n, e) {
  if (!e.type.compatibleContent(n.type))
    throw new Ci("Cannot join " + e.type.name + " onto " + n.type.name);
}
function fs(n, e, t) {
  let r = n.node(t);
  return pc(r, e.node(t)), r;
}
function gr(n, e) {
  let t = e.length - 1;
  t >= 0 && n.isText && n.sameMarkup(e[t]) ? e[t] = n.withText(e[t].text + n.text) : e.push(n);
}
function bi(n, e, t, r) {
  let i = (e || n).node(t), o = 0, s = e ? e.index(t) : i.childCount;
  n && (o = n.index(t), n.depth > t ? o++ : n.textOffset && (gr(n.nodeAfter, r), o++));
  for (let a = o; a < s; a++)
    gr(i.child(a), r);
  e && e.depth == t && e.textOffset && gr(e.nodeBefore, r);
}
function yr(n, e) {
  if (!n.type.validContent(e))
    throw new Ci("Invalid content for node " + n.type.name);
  return n.copy(e);
}
function mc(n, e, t, r, i) {
  let o = n.depth > i && fs(n, e, i + 1), s = r.depth > i && fs(t, r, i + 1), a = [];
  return bi(null, n, i, a), o && s && e.index(i) == t.index(i) ? (pc(o, s), gr(yr(o, mc(n, e, t, r, i + 1)), a)) : (o && gr(yr(o, bo(n, e, i + 1)), a), bi(e, t, i, a), s && gr(yr(s, bo(t, r, i + 1)), a)), bi(r, null, i, a), new de(a);
}
function bo(n, e, t) {
  let r = [];
  if (bi(null, n, t, r), n.depth > t) {
    let i = fs(n, e, t + 1);
    gr(yr(i, bo(n, e, t + 1)), r);
  }
  return bi(e, null, t, r), new de(r);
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
class Ni {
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
        return new xo(this, e, r);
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
    return new Ni(t, r, o);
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
    let i = r.elts[r.i] = Ni.resolve(e, t);
    return r.i = (r.i + 1) % wh, i;
  }
}
class xh {
  constructor() {
    this.elts = [], this.i = 0;
  }
}
const wh = 12, Ea = /* @__PURE__ */ new WeakMap();
class xo {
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
    return this.type == e && vo(this.attrs, t || e.defaultAttrs || kh) && At.sameSet(this.marks, r || At.none);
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
      return Me.empty;
    let i = this.resolve(e), o = this.resolve(t), s = r ? 0 : i.sharedDepth(t), a = i.start(s), c = i.node(s).content.cut(i.pos - a, o.pos - a);
    return new Me(c, i.depth - s, o.depth - s);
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
    return Ni.resolveCached(this, e);
  }
  /**
  @internal
  */
  resolveNoCache(e) {
    return Ni.resolve(this, e);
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
    return this.content.size && (e += "(" + this.content.toStringInner() + ")"), gc(this.marks, e);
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
class wo extends Yr {
  /**
  @internal
  */
  constructor(e, t, r, i) {
    if (super(e, t, null, i), !r)
      throw new RangeError("Empty text nodes are not allowed");
    this.text = r;
  }
  toString() {
    return this.type.spec.toDebugString ? this.type.spec.toDebugString(this) : gc(this.marks, JSON.stringify(this.text));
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
    return e == this.marks ? this : new wo(this.type, this.attrs, this.text, e);
  }
  withText(e) {
    return e == this.text ? this : new wo(this.type, this.attrs, e, this.marks);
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
function gc(n, e) {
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
    let i = yc(r);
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
function yc(n) {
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
    let e = yc(n);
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
function vc(n, e) {
  return e - n;
}
function Ra(n, e) {
  let t = [];
  return r(e), t.sort(vc);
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
      let a = i[s][1].sort(vc);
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
function bc(n) {
  let e = /* @__PURE__ */ Object.create(null);
  for (let t in n) {
    let r = n[t];
    if (!r.hasDefault)
      return null;
    e[t] = r.default;
  }
  return e;
}
function xc(n, e) {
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
function wc(n, e) {
  let t = /* @__PURE__ */ Object.create(null);
  if (e)
    for (let r in e)
      t[r] = new $h(n, r, e[r]);
  return t;
}
class ko {
  /**
  @internal
  */
  constructor(e, t, r) {
    this.name = e, this.schema = t, this.spec = r, this.markSet = null, this.groups = r.group ? r.group.split(" ") : [], this.attrs = wc(e, r.attrs), this.defaultAttrs = bc(this.attrs), this.contentMatch = null, this.inlineContent = null, this.isBlock = !(r.inline || e == "text"), this.isText = e == "text";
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
    return !e && this.defaultAttrs ? this.defaultAttrs : xc(this.attrs, e);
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
    e.forEach((o, s) => r[o] = new ko(o, t, s));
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
class Oo {
  /**
  @internal
  */
  constructor(e, t, r, i) {
    this.name = e, this.rank = t, this.schema = r, this.spec = i, this.attrs = wc(e, i.attrs), this.excluded = null;
    let o = bc(this.attrs);
    this.instance = o ? new At(this, o) : null;
  }
  /**
  Create a mark of this type. `attrs` may be `null` or an object
  containing only some of the mark's attributes. The others, if
  they have defaults, will be added.
  */
  create(e = null) {
    return !e && this.instance ? this.instance : new At(this, xc(this.attrs, e));
  }
  /**
  @internal
  */
  static compile(e, t) {
    let r = /* @__PURE__ */ Object.create(null), i = 0;
    return e.forEach((o, s) => r[o] = new Oo(o, i++, t, s)), r;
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
    t.nodes = Jt.from(e.nodes), t.marks = Jt.from(e.marks || {}), this.nodes = ko.compile(this.spec.nodes, this), this.marks = Oo.compile(this.spec.marks, this);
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
    else if (e instanceof ko) {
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
    return new wo(r, r.defaultAttrs, e, At.setFrom(t));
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
    return r.addAll(e, At.none, t.from, t.to), Me.maxOpen(r.finish());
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
const kc = {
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
}, Sc = { ol: !0, ul: !0 }, Mi = 1, ps = 2, xi = 4;
function Da(n, e, t) {
  return e != null ? (e ? Mi : 0) | (e === "full" ? ps : 0) : n && n.whitespace == "pre" ? Mi | ps : t & ~xi;
}
class Qi {
  constructor(e, t, r, i, o, s) {
    this.type = e, this.attrs = t, this.marks = r, this.solid = i, this.options = s, this.content = [], this.activeMarks = At.none, this.match = o || (s & xi ? null : e.contentMatch);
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
    if (!(this.options & Mi)) {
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
    return this.type ? this.type.inlineContent : this.content.length ? this.content[0].isInline : e.parentNode && !kc.hasOwnProperty(e.parentNode.nodeName.toLowerCase());
  }
}
class $a {
  constructor(e, t, r) {
    this.parser = e, this.options = t, this.isOpen = r, this.open = 0, this.localPreserveWS = !1;
    let i = t.topNode, o, s = Da(null, t.preserveWhitespace, 0) | (r ? xi : 0);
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
    let r = e.nodeValue, i = this.top, o = i.options & ps ? "full" : this.localPreserveWS || (i.options & Mi) > 0, { schema: s } = this.parser;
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
    Sc.hasOwnProperty(s) && this.parser.normalizeLists && Fh(e);
    let l = this.options.ruleFromNode && this.options.ruleFromNode(e) || (a = this.parser.matchTag(e, this, r));
    e: if (l ? l.ignore : Oh.hasOwnProperty(s))
      this.findInside(e), this.ignoreFallback(e, t);
    else if (!l || l.skip || l.closeParent) {
      l && l.closeParent ? this.open = Math.max(0, this.open - 1) : l && l.skip.nodeType && (e = l.skip);
      let c, u = this.needsBlock;
      if (kc.hasOwnProperty(s))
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
    s.options & xi && s.content.length == 0 && (a |= xi);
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
      this.localPreserveWS && (this.nodes[t].options |= Mi);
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
    r && Sc.hasOwnProperty(r) && t ? (t.appendChild(e), e = t) : r == "li" ? t = e : r && (t = null);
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
const Cc = 65535, Nc = Math.pow(2, 16);
function Kh(n, e) {
  return n + e * Nc;
}
function za(n) {
  return n & Cc;
}
function Hh(n) {
  return (n - (n & Cc)) / Nc;
}
const Mc = 1, Ec = 2, lo = 4, Tc = 8;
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
    return (this.delInfo & Tc) > 0;
  }
  /**
  Tells you whether the token before the mapped position was deleted.
  */
  get deletedBefore() {
    return (this.delInfo & (Mc | lo)) > 0;
  }
  /**
  True when the token after the mapped position was deleted.
  */
  get deletedAfter() {
    return (this.delInfo & (Ec | lo)) > 0;
  }
  /**
  Tells whether any of the steps mapped through deletes across the
  position (including both the token before and after the
  position).
  */
  get deletedAcross() {
    return (this.delInfo & lo) > 0;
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
        let m = e == (t < 0 ? l : d) ? null : Kh(a / 3, e - l), g = e == l ? Ec : e == d ? Mc : lo;
        return (t < 0 ? e != l : e != d) && (g |= Tc), new ms(h, g, m);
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
class So {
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
    return new So(this._maps, this.mirror, e, t);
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
    let e = new So();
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
const Go = /* @__PURE__ */ Object.create(null);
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
    let r = Go[t.stepType];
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
    if (e in Go)
      throw new RangeError("Duplicate use of step JSON ID " + e);
    return Go[e] = t, t.prototype.jsonID = e, t;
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
      if (o instanceof Ci)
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
    let t = e.slice(this.from, this.to), r = e.resolve(this.from), i = r.node(r.sharedDepth(this.to)), o = new Me(Vs(t.content, (s, a) => !s.isAtom || !a.type.allowsMarkType(this.mark.type) ? s : s.mark(this.mark.addToSet(s.marks)), i), t.openStart, t.openEnd);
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
    let t = e.slice(this.from, this.to), r = new Me(Vs(t.content, (i) => i.mark(this.mark.removeFromSet(i.marks)), e), t.openStart, t.openEnd);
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
    return Kt.fromReplace(e, this.pos, this.pos + 1, new Me(de.from(r), 0, t.isLeaf ? 0 : 1));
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
    return Kt.fromReplace(e, this.pos, this.pos + 1, new Me(de.from(r), 0, t.isLeaf ? 0 : 1));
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
      let t = this.slice.size + e.slice.size == 0 ? Me.empty : new Me(this.slice.content.append(e.slice.content), this.slice.openStart, e.slice.openEnd);
      return new Bt(this.from, this.to + (e.to - e.from), t, this.structure);
    } else if (e.to == this.from && !this.slice.openStart && !e.slice.openEnd) {
      let t = this.slice.size + e.slice.size == 0 ? Me.empty : new Me(e.slice.content.append(this.slice.content), e.slice.openStart, this.slice.openEnd);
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
    return new Bt(t.from, t.to, Me.fromJSON(e, t.slice), !!t.structure);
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
    return new qt(t.from, t.to, t.gapFrom, t.gapTo, Me.fromJSON(e, t.slice), t.insert, !!t.structure);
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
    if (r instanceof Oo) {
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
      s.push(new Bt(a, u, Me.empty));
    else {
      r = d;
      for (let f = 0; f < c.marks.length; f++)
        t.allowsMarkType(c.marks[f].type) || n.step(new Tn(a, u, c.marks[f]));
      if (i && c.isText && t.whitespace != "pre") {
        let f, h = /\r?\n|\r/g, m;
        for (; f = h.exec(c.text); )
          m || (m = new Me(de.from(t.schema.text(" ", t.allowedMarks(c.marks))), 0, 0)), s.push(new Bt(a + f.index, a + f.index + f[0].length, m));
      }
    }
    a = u;
  }
  if (!r.validEnd) {
    let l = r.fillBefore(de.empty, !0);
    n.replace(a, a, new Me(l, 0, 0));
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
  n.step(new qt(l, c, s, a, new Me(u.append(f), d, h), u.size - d, !0));
}
function Ac(n, e, t = null, r = n) {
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
  n.step(new qt(i, o, i, o, new Me(r, 0, 0), t.length, !0));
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
      c === !1 && Ic(n, s, a, o), Ys(n, n.mapping.slice(o).map(a, 1), r, void 0, c === null);
      let u = n.mapping.slice(o), d = u.map(a, 1), f = u.map(a + s.nodeSize, 1);
      return n.step(new qt(d, f, d + 1, f - 1, new Me(de.from(r.create(l, null, s.marks)), 0, 0), 1, !0)), c === !0 && Rc(n, s, a, o), !1;
    }
  });
}
function Rc(n, e, t, r) {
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
function Ic(n, e, t, r) {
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
  n.step(new qt(e, e + o.nodeSize, e + 1, e + o.nodeSize - 1, new Me(de.from(s), 0, 0), 1, !0));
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
  n.step(new Bt(e, e, new Me(o.append(s), t, t), !0));
}
function Nr(n, e) {
  let t = n.resolve(e), r = t.index();
  return Dc(t.nodeBefore, t.nodeAfter) && t.parent.canReplace(r, r + 1);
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
function Dc(n, e) {
  return !!(n && e && !n.isLeaf && Zh(n, e));
}
function Fo(n, e, t = -1) {
  let r = n.resolve(e);
  for (let i = r.depth; ; i--) {
    let o, s, a = r.index(i);
    if (i == r.depth ? (o = r.nodeBefore, s = r.nodeAfter) : t > 0 ? (o = r.node(i + 1), a++, s = r.node(i).maybeChild(a)) : (o = r.node(i).maybeChild(a - 1), s = r.node(i + 1)), o && !o.isTextblock && Dc(o, s) && r.node(i).canReplace(a, a + 1))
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
    Ic(n, u.node(), u.before(), a);
  }
  s.inlineContent && Ys(n, e + t - 1, s, o.node().contentMatchAt(o.index()), r == null);
  let l = n.mapping.slice(a), c = l.map(e - t);
  if (n.step(new Bt(c, l.map(e + t, -1), Me.empty, !0)), r === !0) {
    let u = n.doc.resolve(c);
    Rc(n, u.node(), u.before(), n.steps.length);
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
function Bo(n, e, t = e, r = Me.empty) {
  if (e == t && !r.size)
    return null;
  let i = n.resolve(e), o = n.resolve(t);
  return $c(i, o, r) ? new Bt(e, t, r) : new np(i, o, r).fit();
}
function $c(n, e, t) {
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
    let l = new Me(o, s, a);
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
        r ? (o = Jo(this.unplaced.content, r - 1).firstChild, i = o.content) : i = this.unplaced.content;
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
    let { content: e, openStart: t, openEnd: r } = this.unplaced, i = Jo(e, t);
    return !i.childCount || i.firstChild.isLeaf ? !1 : (this.unplaced = new Me(e, t + 1, Math.max(r, i.size + t >= e.size - r ? t + 1 : 0)), !0);
  }
  dropNode() {
    let { content: e, openStart: t, openEnd: r } = this.unplaced, i = Jo(e, t);
    if (i.childCount <= 1 && t > 0) {
      let o = e.size - t <= t + i.size;
      this.unplaced = new Me(gi(e, t - 1, 1), t - 1, o ? t - 1 : r);
    } else
      this.unplaced = new Me(gi(e, t, 1), t, r);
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
      c++, (c > 1 || l == 0 || g.content.size) && (d = v, u.push(Lc(g.mark(f.allowedMarks(g.marks)), c == 1 ? l : 0, c == a.childCount ? h : -1)));
    }
    let m = c == a.childCount;
    m || (h = -1), this.placed = yi(this.placed, t, de.from(u)), this.frontier[t].match = d, m && h < 0 && r && r.type == this.frontier[this.depth].type && this.frontier.length > 1 && this.closeFrontierNode();
    for (let g = 0, v = a; g < h; g++) {
      let y = v.lastChild;
      this.frontier.push({ type: y.type, match: y.contentMatchAt(y.childCount) }), v = y.content;
    }
    this.unplaced = m ? e == 0 ? Me.empty : new Me(gi(s.content, e - 1, 1), e - 1, h < 0 ? s.openEnd : e - 1) : new Me(gi(s.content, e, c), s.openStart, s.openEnd);
  }
  mustMoveInline() {
    if (!this.$to.parent.isTextblock)
      return -1;
    let e = this.frontier[this.depth], t;
    if (!e.type.isTextblock || !Xo(this.$to, this.$to.depth, e.type, e.match, !1) || this.$to.depth == this.depth && (t = this.findCloseLevel(this.$to)) && t.depth == this.depth)
      return -1;
    let { depth: r } = this.$to, i = this.$to.after(r);
    for (; r > 1 && i == this.$to.end(--r); )
      ++i;
    return i;
  }
  findCloseLevel(e) {
    e: for (let t = Math.min(this.depth, e.depth); t >= 0; t--) {
      let { match: r, type: i } = this.frontier[t], o = t < e.depth && e.end(t + 1) == e.pos + (e.depth - (t + 1)), s = Xo(e, t, i, r, o);
      if (s) {
        for (let a = t - 1; a >= 0; a--) {
          let { match: l, type: c } = this.frontier[a], u = Xo(e, a, c, l, !0);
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
    t.fit.childCount && (this.placed = yi(this.placed, t.depth, t.fit)), e = t.move;
    for (let r = t.depth + 1; r <= e.depth; r++) {
      let i = e.node(r), o = i.type.contentMatch.fillBefore(i.content, !0, e.index(r));
      this.openFrontierNode(i.type, i.attrs, o);
    }
    return e;
  }
  openFrontierNode(e, t = null, r) {
    let i = this.frontier[this.depth];
    i.match = i.match.matchType(e), this.placed = yi(this.placed, this.depth, de.from(e.create(t, r))), this.frontier.push({ type: e, match: e.contentMatch });
  }
  closeFrontierNode() {
    let t = this.frontier.pop().match.fillBefore(de.empty, !0);
    t.childCount && (this.placed = yi(this.placed, this.frontier.length, t));
  }
}
function gi(n, e, t) {
  return e == 0 ? n.cutByIndex(t, n.childCount) : n.replaceChild(0, n.firstChild.copy(gi(n.firstChild.content, e - 1, t)));
}
function yi(n, e, t) {
  return e == 0 ? n.append(t) : n.replaceChild(n.childCount - 1, n.lastChild.copy(yi(n.lastChild.content, e - 1, t)));
}
function Jo(n, e) {
  for (let t = 0; t < e; t++)
    n = n.firstChild.content;
  return n;
}
function Lc(n, e, t) {
  if (e <= 0)
    return n;
  let r = n.content;
  return e > 1 && (r = r.replaceChild(0, Lc(r.firstChild, e - 1, r.childCount == 1 ? t - 1 : 0))), e > 0 && (r = n.type.contentMatch.fillBefore(r).append(r), t <= 0 && (r = r.append(n.type.contentMatch.matchFragment(r).fillBefore(de.empty, !0)))), n.copy(r);
}
function Xo(n, e, t, r, i) {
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
  if ($c(i, o, r))
    return n.step(new Bt(e, t, r));
  let s = zc(i, o);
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
        let x = i.node(v - 1), S = i.index(v - 1);
        if (x.canReplaceWith(S, S, m.type, m.marks))
          return n.replace(i.before(v), y ? o.after(v) : t, new Me(Pc(r.content, 0, r.openStart, h), h, r.openEnd));
      }
  }
  let d = n.steps.length;
  for (let f = s.length - 1; f >= 0 && (n.replace(e, t, r), !(n.steps.length > d)); f--) {
    let h = s[f];
    h < 0 || (e = i.before(h), t = o.after(h));
  }
}
function Pc(n, e, t, r, i) {
  if (e < t) {
    let o = n.firstChild;
    n = n.replaceChild(0, o.copy(Pc(o.content, e + 1, t, r, o)));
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
  n.replaceRange(e, t, new Me(de.from(r), 0, 0));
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
  let o = zc(r, i);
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
function zc(n, e) {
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
    return Kt.fromReplace(e, this.pos, this.pos + 1, new Me(de.from(i), 0, t.isLeaf ? 0 : 1));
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
class Ei extends on {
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
    return new Ei(this.attr, e.attrs[this.attr]);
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
    return new Ei(t.attr, t.value);
  }
}
on.jsonID("docAttr", Ei);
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
    this.doc = e, this.steps = [], this.docs = [], this.mapping = new So();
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
  replace(e, t = e, r = Me.empty) {
    let i = Bo(this.doc, e, t, r);
    return i && this.step(i), this;
  }
  /**
  Replace the given range with the given content, which may be a
  fragment, node, or array of nodes.
  */
  replaceWith(e, t, r) {
    return this.replace(e, t, new Me(de.from(r), 0, 0));
  }
  /**
  Delete the content between the given positions.
  */
  delete(e, t) {
    return this.replace(e, t, Me.empty);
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
    return this.step(new Ei(e, t)), this;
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
const Qo = /* @__PURE__ */ Object.create(null);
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
  replace(e, t = Me.empty) {
    let r = t.content.lastChild, i = null;
    for (let a = 0; a < t.openEnd; a++)
      i = r, r = r.lastChild;
    let o = e.steps.length, s = this.ranges;
    for (let a = 0; a < s.length; a++) {
      let { $from: l, $to: c } = s[a], u = e.mapping.slice(o);
      e.replaceRange(u.map(l.pos), u.map(c.pos), a ? Me.empty : t), a == 0 && Ka(e, o, (r ? r.isInline : i && i.isTextblock) ? -1 : 1);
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
    let r = Qo[t.type];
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
    if (e in Qo)
      throw new RangeError("Duplicate use of selection JSON ID " + e);
    return Qo[e] = t, t.prototype.jsonID = e, t;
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
  replace(e, t = Me.empty) {
    if (super.replace(e, t), t == Me.empty) {
      let r = this.$from.marksAcross(this.$to);
      r && e.ensureMarks(r);
    }
  }
  eq(e) {
    return e instanceof fn && e.anchor == this.anchor && e.head == this.head;
  }
  getBookmark() {
    return new Ko(this.anchor, this.head);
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
class Ko {
  constructor(e, t) {
    this.anchor = e, this.head = t;
  }
  map(e) {
    return new Ko(e.map(this.anchor), e.map(this.head));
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
    return new Me(de.from(this.node), 0, 0);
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
    return t ? new Ko(r, r) : new Us(r);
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
  replace(e, t = Me.empty) {
    if (t == Me.empty) {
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
const Oc = (n, e) => n.selection.empty ? !1 : (e && e(n.tr.deleteSelection().scrollIntoView()), !0);
function Fc(n, e) {
  let { $cursor: t } = n.selection;
  return !t || (e ? !e.endOfTextblock("backward", n) : t.parentOffset > 0) ? null : t;
}
const Bc = (n, e, t) => {
  let r = Fc(n, t);
  if (!r)
    return !1;
  let i = Gs(r);
  if (!i) {
    let s = r.blockRange(), a = s && li(s);
    return a == null ? !1 : (e && e(n.tr.lift(s, a).scrollIntoView()), !0);
  }
  let o = i.nodeBefore;
  if (Uc(n, i, e, -1))
    return !0;
  if (r.parent.content.size == 0 && (ti(o, "end") || Rt.isSelectable(o)))
    for (let s = r.depth; ; s--) {
      let a = Bo(n.doc, r.before(s), r.after(s), Me.empty);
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
  let r = Fc(n, t);
  if (!r)
    return !1;
  let i = Gs(r);
  return i ? Kc(n, i, e) : !1;
}, fp = (n, e, t) => {
  let r = _c(n, t);
  if (!r)
    return !1;
  let i = Js(r);
  return i ? Kc(n, i, e) : !1;
};
function Kc(n, e, t) {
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
  let c = Bo(n.doc, o, l, Me.empty);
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
const Hc = (n, e, t) => {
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
function _c(n, e) {
  let { $cursor: t } = n.selection;
  return !t || (e ? !e.endOfTextblock("forward", n) : t.parentOffset < t.parent.content.size) ? null : t;
}
const jc = (n, e, t) => {
  let r = _c(n, t);
  if (!r)
    return !1;
  let i = Js(r);
  if (!i)
    return !1;
  let o = i.nodeAfter;
  if (Uc(n, i, e, 1))
    return !0;
  if (r.parent.content.size == 0 && (ti(o, "start") || Rt.isSelectable(o))) {
    let s = Bo(n.doc, r.before(), r.after(), Me.empty);
    if (s && s.slice.size < s.to - s.from) {
      if (e) {
        let a = n.tr.step(s);
        a.setSelection(ti(o, "start") ? It.findFrom(a.doc.resolve(a.mapping.map(i.pos)), 1) : Rt.create(a.doc, a.mapping.map(i.pos))), e(a.scrollIntoView());
      }
      return !0;
    }
  }
  return o.isAtom && i.depth == r.depth - 1 ? (e && e(n.tr.delete(i.pos, i.pos + o.nodeSize).scrollIntoView()), !0) : !1;
}, Wc = (n, e, t) => {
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
  } else if (i = Fo(n.doc, t.from, -1), i == null)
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
  } else if (r = Fo(n.doc, t.to, 1), r == null)
    return !1;
  return e && e(n.tr.join(r).scrollIntoView()), !0;
}, mp = (n, e) => {
  let { $from: t, $to: r } = n.selection, i = t.blockRange(r), o = i && li(i);
  return o == null ? !1 : (e && e(n.tr.lift(i, o).scrollIntoView()), !0);
}, qc = (n, e) => {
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
}, Vc = (n, e) => {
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
}, Yc = (n, e) => {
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
function Uc(n, e, t, r) {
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
      let g = n.tr.step(new qt(e.pos - 1, h, e.pos, h, new Me(m, 1, 0), s.length, !0)), v = g.doc.resolve(h + 2 * s.length);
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
        for (let S = m.length - 1; S >= 0; S--)
          y = de.from(m[S].copy(y));
        let x = n.tr.step(new qt(e.pos - m.length, e.pos + o.nodeSize, e.pos + v, e.pos + o.nodeSize - v, new Me(y, m.length, 0), 0, !0));
        t(x.scrollIntoView());
      }
      return !0;
    }
  }
  return !1;
}
function Gc(n) {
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
const wp = Gc(-1), kp = Gc(1);
function Sp(n, e = null) {
  return function(t, r) {
    let { $from: i, $to: o } = t.selection, s = i.blockRange(o), a = s && Ac(s, n, e);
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
Qs(Oc, Bc, Hc);
Qs(Oc, jc, Wc);
Qs(qc, Vc, Yc, vp);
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
    o = new xo(l, l, e.depth), e.endIndex < e.parent.childCount && (e = new xo(e.$from, s.resolve(e.$to.end(e.depth)), e.depth)), i = !0;
  }
  let a = Ac(o, t, r, e);
  return a ? (n && Mp(n, e, a, i, t), !0) : !1;
}
function Mp(n, e, t, r, i) {
  let o = de.empty;
  for (let u = t.length - 1; u >= 0; u--)
    o = de.from(t[u].type.create(t[u].attrs, o));
  n.step(new qt(e.start - (r ? 2 : 0), e.end, e.start, e.end, new Me(o, 0, 0), t.length, !0));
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
  o < s && (i.step(new qt(o - 1, s, o, s, new Me(de.from(t.create(null, r.parent.copy())), 1, 0), 1, !0)), r = new xo(i.doc.resolve(r.$from.pos), i.doc.resolve(s), r.depth));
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
  return r.step(new qt(d - (a ? 1 : 0), f + (l ? 1 : 0), d + 1, f - 1, new Me((a ? de.empty : de.from(i.copy(de.empty))).append(l ? de.empty : de.from(i.copy(de.empty))), a ? 0 : 1, l ? 0 : 1), a ? 0 : 1)), e(r.scrollIntoView()), !0;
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
      let c = l.lastChild && l.lastChild.type == a.type, u = de.from(c ? n.create() : null), d = new Me(de.from(n.create(null, de.from(a.type.create(null, u)))), c ? 3 : 1, 0), f = o.start, h = o.end;
      t(e.tr.step(new qt(f - (c ? 3 : 1), h, f, h, d, 1, !0)).scrollIntoView());
    }
    return !0;
  };
}
function Jc(n) {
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
var Ip = class Xc {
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
    const e = Xc.createFakeChain();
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
      state: Jc({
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
}, Pp = (n) => (e) => n(e), zp = () => ({ state: n, dispatch: e }) => Vc(n, e), Op = (n, e) => ({ editor: t, tr: r }) => {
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
function Co(n, e, t = { strict: !0 }) {
  const r = Object.keys(e);
  return r.length ? r.every((i) => t.strict ? e[i] === n[i] : Vp(e[i]) ? e[i].test(n[i]) : e[i] === n[i]) : !0;
}
function Qc(n, e, t = {}) {
  return n.find((r) => r.type === e && Co(Object.fromEntries(Object.keys(t).map((i) => [i, r.attrs[i]])), t));
}
function Wa(n, e, t = {}) {
  return !!Qc(n, e, t);
}
function Zc(n, e, t) {
  if (!n || !e) return;
  let r = n.parent.childAfter(n.parentOffset);
  if ((!r.node || !r.node.marks.some((l) => l.type === e)) && (r = n.parent.childBefore(n.parentOffset)), !r.node || !r.node.marks.some((l) => l.type === e)) return;
  if (!t) {
    const l = r.node.marks.find((c) => c.type === e);
    l && (t = l.attrs);
  }
  if (!Qc([...r.node.marks], e, t)) return;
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
    const d = Zc(l, o, e);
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
function eu(n) {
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
function No() {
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
    (No() || qa()) && r.dom.focus(), Jp() && !No() && !qa() && r.dom.focus({ preventScroll: !0 }), requestAnimationFrame(() => {
      t.isDestroyed || (r.focus(), e != null && e.scrollIntoView && t.commands.scrollIntoView());
    });
  };
  try {
    if (r.hasFocus() && n === null || n === !1) return !0;
  } catch {
    return !1;
  }
  if (o && n === null && !eu(t.state.selection))
    return s(), !0;
  const a = Gp(i.doc, n) || t.state.selection, l = t.state.selection.eq(a);
  return o && (l || i.setSelection(a), l && i.storedMarks && i.setStoredMarks(i.storedMarks), s()), !0;
}, Qp = (n, e) => (t) => n.every((r, i) => e(r, {
  ...t,
  index: i
})), Zp = (n, e) => ({ tr: t, commands: r }) => r.insertContentAt({
  from: t.selection.from,
  to: t.selection.to
}, n, e), tu = (n) => {
  const e = n.childNodes;
  for (let t = e.length - 1; t >= 0; t -= 1) {
    const r = e[t];
    r.nodeType === 3 && r.nodeValue && /^(\n\s\s|\n)$/.test(r.nodeValue) ? n.removeChild(r) : r.nodeType === 1 && tu(r);
  }
  return n;
};
function eo(n) {
  if (typeof window > "u") throw new Error("[tiptap error]: there is no window object available, so this function cannot be used");
  const e = `<body>${n}</body>`, t = new window.DOMParser().parseFromString(e, "text/html").body;
  return tu(t);
}
function nu(n) {
  return typeof (n == null ? void 0 : n.nodesBetween) == "function";
}
function ni(n, e, t) {
  if (nu(n)) return n;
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
function ru(n) {
  return !("type" in n);
}
function iu(n, e, t) {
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
    const m = ru(a) ? a.content : [a];
    if (m.forEach((v) => {
      v.check(), f = f ? v.isText && v.marks.length === 0 : !1, h = h ? v.isBlock : !1;
    }), u === d && h) {
      const { parent: v } = r.doc.resolve(u);
      v.isTextblock && !v.type.spec.code && !v.childCount && (u -= 1, d += 1);
    }
    let g;
    if (f)
      Array.isArray(e) ? g = e.map((v) => v.text || "").join("") : nu(e) ? g = m.map((v) => {
        var y;
        return (y = v.text) !== null && y !== void 0 ? y : "";
      }).join("") : typeof e == "object" && e && e.text ? g = e.text : g = e, r.insertText(g, u, d);
    else {
      g = de.from(m);
      const v = r.doc.resolve(u), y = v.node(), x = v.parentOffset === 0, S = y.isText || y.isTextblock, k = y.content.size > 0;
      x && S && k && h && (u = Math.max(0, u - 1)), r.replaceWith(u, d, m);
    }
    t.updateSelection && iu(r, r.steps.length - 1, -1), t.applyInputRules && r.setMeta("applyInputRules", {
      from: u,
      text: g
    }), t.applyPasteRules && r.setMeta("applyPasteRules", {
      from: u,
      text: g
    });
  }
  return !0;
};
function ou(n) {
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
  const c = ou(l.parent.contentMatchAt(l.index()));
  if (!c) return !1;
  const u = Object.keys(c.spec.attrs || {}), d = o ? Object.fromEntries(Object.entries(o).filter(([h]) => u.includes(h))) : {};
  let f;
  if (s) {
    const h = ni(s, r.schema);
    f = c.createAndFill(d, h);
  } else f = c.createAndFill(d);
  return f ? (t && (e.insert(l.pos, f), a && iu(e, e.steps.length - 1, -1)), !0) : !1;
}, nm = () => ({ state: n, dispatch: e }) => hp(n, e), rm = () => ({ state: n, dispatch: e }) => pp(n, e), im = () => ({ state: n, dispatch: e }) => Bc(n, e), om = () => ({ state: n, dispatch: e }) => jc(n, e), sm = () => ({ state: n, dispatch: e, tr: t }) => {
  try {
    const r = Fo(n.doc, n.selection.$from.pos, -1);
    return r == null ? !1 : (t.join(r, 2), e && e(t), !0);
  } catch {
    return !1;
  }
}, am = () => ({ state: n, dispatch: e, tr: t }) => {
  try {
    const r = Fo(n.doc, n.selection.$from.pos, 1);
    return r == null ? !1 : (t.join(r, 2), e && e(t), !0);
  } catch {
    return !1;
  }
}, lm = () => ({ state: n, dispatch: e }) => dp(n, e), cm = () => ({ state: n, dispatch: e }) => fp(n, e);
function su() {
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
      No() || su() ? s = !0 : i = !0;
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
  const l = i - r, c = a.filter((u) => s ? s.name === u.node.type.name : !0).filter((u) => Co(u.node.attrs, t, { strict: !1 }));
  return o ? !!c.length : c.reduce((u, d) => u + d.to - d.from, 0) >= l;
}
const fm = (n, e = {}) => ({ state: t, dispatch: r }) => Zs(t, nn(n, t.schema), e) ? mp(t, r) : !1, hm = () => ({ state: n, dispatch: e }) => Yc(n, e), pm = (n) => ({ state: e, dispatch: t }) => {
  const r = nn(n, e.schema);
  return Ep(r)(e, t);
}, mm = () => ({ state: n, dispatch: e }) => qc(n, e);
function au(n, e) {
  return e.nodes[n] ? "node" : e.marks[n] ? "mark" : null;
}
function Va(n, e) {
  const t = typeof e == "string" ? [e] : e;
  return Object.keys(n).reduce((r, i) => (t.includes(i) || (r[i] = n[i]), r), {});
}
const gm = (n, e) => ({ tr: t, state: r, dispatch: i }) => {
  let o = null, s = null;
  const a = au(typeof n == "string" ? n : n.name, r.schema);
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
    const t = new bd(n.doc);
    n.setSelection(t);
  }
  return !0;
}, bm = () => ({ state: n, dispatch: e }) => Hc(n, e), xm = () => ({ state: n, dispatch: e }) => Wc(n, e), wm = () => ({ state: n, dispatch: e }) => bp(n, e), km = () => ({ state: n, dispatch: e }) => kp(n, e), Sm = () => ({ state: n, dispatch: e }) => wp(n, e);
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
      const u = ru(c) ? c.content : [c];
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
function Ti(n, e, t) {
  return n.config[e] === void 0 && n.parent ? Ti(n.parent, e, t) : typeof n.config[e] == "function" ? n.config[e].bind({
    ...t,
    parent: n.parent ? Ti(n.parent, e, t) : null
  }) : n.config[e];
}
function Am(n) {
  return typeof n == "function";
}
function ys(n, e = void 0, ...t) {
  return Am(n) ? e ? n.bind(e)(...t) : n(...t) : n;
}
function lu(n) {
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
function co(n, e, t) {
  return Object.fromEntries(Object.entries(t).filter(([r]) => {
    const i = n.find((o) => o.type === e && o.name === r);
    return i ? i.attribute.keepOnSplit : !1;
  }));
}
function Pm(n, e, t = {}) {
  const { empty: r, ranges: i } = n.selection, o = e ? ir(e, n.schema) : null;
  if (r) return !!(n.storedMarks || n.selection.$from.marks()).filter((u) => o ? o.name === u.type.name : !0).find((u) => Co(u.attrs, t, { strict: !1 }));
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
  const l = a.filter((u) => o ? o.name === u.mark.type.name : !0).filter((u) => Co(u.mark.attrs, t, { strict: !1 })).reduce((u, d) => u + d.to - d.from, 0), c = a.filter((u) => o ? u.mark.type !== o && u.mark.type.excludes(o) : !0).reduce((u, d) => u + d.to - d.from, 0);
  return (l > 0 ? l + c : l) >= s;
}
function Zo(n, e) {
  const { nodeExtensions: t } = lu(e), r = t.find((o) => o.name === n);
  if (!r) return !1;
  const i = ys(Ti(r, "group", {
    name: r.name,
    options: r.options,
    storage: r.storage
  }));
  return typeof i != "string" ? !1 : i.split(" ").includes("list");
}
function cu(n, { checkChildren: e = !0, ignoreWhitespace: t = !1 } = {}) {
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
      i !== !1 && (cu(o, {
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
  if (eu(r) && (i = r.$cursor), i) {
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
  const { selection: o, doc: s } = e, { $from: a, $to: l } = o, c = i.extensionManager.attributes, u = co(c, a.node().type.name, a.node().attrs);
  if (o instanceof cn && o.node.isBlock)
    return !a.parentOffset || !jn(s, a.pos) ? !1 : (r && (n && Ya(t, i.extensionManager.splittableMarks), e.split(a.pos).scrollIntoView()), !0);
  if (!a.parent.isBlock) return !1;
  const d = l.parentOffset === l.parent.content.size, f = a.depth === 0 ? void 0 : ou(a.node(-1).contentMatchAt(a.indexAfter(-1)));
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
      const S = a.indexAfter(-1) < a.node(-2).childCount ? 1 : a.indexAfter(-2) < a.node(-3).childCount ? 2 : 3, k = {
        ...co(d, a.node().type.name, a.node().attrs),
        ...e
      }, N = ((f = s.contentMatch.defaultType) === null || f === void 0 ? void 0 : f.createAndFill(k)) || void 0;
      y = y.append(de.from(s.createAndFill(null, N) || void 0));
      const M = a.before(a.depth - (x - 1));
      t.replace(M, a.after(-S), new Me(y, 4 - x, 0));
      let F = -1;
      t.doc.nodesBetween(M, t.doc.content.size, (E, w) => {
        if (F > -1) return !1;
        E.isTextblock && E.content.size === 0 && (F = w + 1);
      }), F > -1 && t.setSelection(Xt.near(t.doc.resolve(F))), t.scrollIntoView();
    }
    return !0;
  }
  const h = l.pos === a.end() ? u.contentMatchAt(0).defaultType : null, m = {
    ...co(d, u.type.name, u.attrs),
    ...e
  }, g = {
    ...co(d, a.node().type.name, a.node().attrs),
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
    const { selection: y, storedMarks: x } = r, { splittableMarks: S } = o.extensionManager, k = x || y.$to.parentOffset && y.$from.marks();
    if (t.split(a.pos, 2, v).scrollIntoView(), !k || !i) return !0;
    const N = k.filter((M) => S.includes(M.type.name));
    t.ensureMarks(N);
  }
  return !0;
};
function Ua(n) {
  return !n || n === "1" ? null : n;
}
function uu(n, e) {
  return Ua(n) === Ua(e);
}
const es = (n, e) => {
  const t = ea((o) => o.type === e)(n.selection);
  if (!t) return !0;
  const r = n.doc.resolve(Math.max(0, t.pos - 1)).before(t.depth);
  if (r === void 0) return !0;
  const i = n.doc.nodeAt(r);
  return !(t.node.type === (i == null ? void 0 : i.type) && Nr(n.doc, t.pos)) || !uu(t.node.attrs.type, i == null ? void 0 : i.attrs.type) || n.join(t.pos), !0;
}, ts = (n, e) => {
  const t = ea((o) => o.type === e)(n.selection);
  if (!t) return !0;
  const r = n.doc.resolve(t.start).after(t.depth);
  if (r === void 0) return !0;
  const i = n.doc.nodeAt(r);
  return !(t.node.type === (i == null ? void 0 : i.type) && Nr(n.doc, r)) || !uu(t.node.attrs.type, i == null ? void 0 : i.attrs.type) || n.join(r), !0;
};
function Vm(n) {
  const e = n.doc, t = e.firstChild;
  if (!t) return null;
  const r = e.resolve(1), i = e.resolve(t.nodeSize - 1);
  return Xt.between(r, i);
}
const Ym = (n, e, t, r = {}) => ({ editor: i, tr: o, state: s, dispatch: a, chain: l, commands: c, can: u }) => {
  const { extensions: d, splittableMarks: f } = i.extensionManager, h = nn(n, s.schema), m = nn(e, s.schema), { selection: g, storedMarks: v } = s, { $from: y, $to: x } = g, S = y.blockRange(x), k = v || g.$to.parentOffset && g.$from.marks();
  if (!S) return !1;
  const N = ea((V) => Zo(V.type.name, d))(g), M = g.from === 0 && g.to === s.doc.content.size, F = s.doc.content.content, E = F.length === 1 ? F[0] : null, w = M && E && Zo(E.type.name, d) ? {
    node: E,
    pos: 0
  } : null, I = N ?? w, R = !!N && S.depth >= 1 && S.depth - N.depth <= 1, D = !!w;
  if ((R || D) && I) {
    if (I.node.type === h)
      return M && D ? l().command(({ tr: V, dispatch: q }) => {
        const U = Vm(V);
        return U ? (V.setSelection(U), q && q(V), !0) : !1;
      }).liftListItem(m).run() : c.liftListItem(m);
    if (Zo(I.node.type.name, d) && h.validContent(I.node.content)) return l().command(() => (o.setNodeMarkup(I.pos, h), !0)).command(() => es(o, h)).command(() => ts(o, h)).run();
  }
  return !t || !k || !a ? l().command(() => u().wrapInList(h, r) ? !0 : c.clearNodes()).wrapInList(h, r).command(() => es(o, h)).command(() => ts(o, h)).run() : l().command(() => {
    const V = u().wrapInList(h, r), q = k.filter((U) => f.includes(U.type.name));
    return o.ensureMarks(q), V ? !0 : c.clearNodes();
  }).wrapInList(h, r).command(() => es(o, h)).command(() => ts(o, h)).run();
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
    const m = Zc(l, a, (d = l.marks().find((g) => g.type === a)) === null || d === void 0 ? void 0 : d.attrs);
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
  const a = au(typeof n == "string" ? n : n.name, r.schema);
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
function du(n, e) {
  const t = { ...n };
  return to(n) && to(e) && Object.keys(e).forEach((r) => {
    to(e[r]) && to(n[r]) ? t[r] = du(n[r], e[r]) : t[r] = e[r];
  }), t;
}
var fu = class {
  constructor(n = {}) {
    this.type = "extendable", this.parent = null, this.child = null, this.name = "", this.config = { name: this.name }, this.config = {
      ...this.config,
      ...n
    }, this.name = this.config.name;
  }
  get options() {
    return { ...ys(Ti(this, "addOptions", { name: this.name })) };
  }
  get storage() {
    return { ...ys(Ti(this, "addStorage", {
      name: this.name,
      options: this.options
    })) };
  }
  configure(n = {}) {
    const e = this.extend({
      ...this.config,
      addOptions: () => du(this.options, n)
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
}, lg = class hu extends fu {
  constructor(...e) {
    super(...e), this.type = "mark";
  }
  /**
  * Create a new Mark instance
  * @param config - Mark configuration object or a function that returns a configuration object
  */
  static create(e = {}) {
    const t = typeof e == "function" ? e() : e;
    return new hu(t);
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
}, gn = class pu extends fu {
  constructor(...e) {
    super(...e), this.type = "extension";
  }
  /**
  * Create a new Extension instance
  * @param config - Extension configuration object or a function that returns a configuration object
  */
  static create(e = {}) {
    const t = typeof e == "function" ? e() : e;
    return new pu(t);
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
    return No() || su() ? o : i;
  },
  addProseMirrorPlugins() {
    return [new Pn({
      key: new Mn("clearDocument"),
      appendTransaction: (n, e, t) => {
        if (n.some((h) => h.getMeta("composition"))) return;
        const r = n.some((h) => h.docChanged) && !e.doc.eq(t.doc), i = n.some((h) => h.getMeta("preventClearDocument"));
        if (!r || i) return;
        const { empty: o, from: s, to: a } = e.selection, l = qr.atStart(e.doc).from, c = qr.atEnd(e.doc).to;
        if (o || !(s === l && a === c) || !cu(t.doc)) return;
        const u = t.tr, d = Jc({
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
    const { nodeExtensions: n } = lu(this.extensions);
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
function mu(n) {
  return n.replace(/&nbsp;/g, " ").replace(/\u00A0/g, " ");
}
function pg(n) {
  const e = mu(n);
  if (!e || !e.includes("<")) return e;
  const t = document.createElement("template");
  t.innerHTML = e;
  const r = document.createDocumentFragment();
  for (const s of Array.from(t.content.childNodes)) r.appendChild(vs(s));
  const i = document.createElement("div");
  return i.appendChild(r), i.innerHTML.replace(/<strong(\s|>)/gi, "<b$1").replace(/<\/strong>/gi, "</b>").replace(/<em(\s|>)/gi, "<i$1").replace(/<\/em>/gi, "</i>").replace(/<p([^>]*)><\/p>/gi, "<p$1><br></p>");
}
function cb(n) {
  const e = mu(n);
  if (!e || !e.includes("<")) return e;
  const t = document.createElement("template");
  return t.innerHTML = e, (t.content.textContent || "").replace(/\u00A0/g, " ").replace(/[ \t]+\n/g, `
`).replace(/\n{3,}/g, `

`).trim();
}
function ub(n) {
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
    gd,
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
        var S, k;
        if (h.button !== 0 || !r.isEditable) return;
        h.preventDefault(), r.isFocused || r.commands.focus();
        const m = typeof o == "function" ? o() : null;
        if (m == null) return;
        const g = h.currentTarget.getBoundingClientRect();
        if (i.state.selection instanceof cn && i.state.selection.from === m) {
          const N = r.commands.activateTokenPart;
          if (N != null && N(m)) {
            (S = a.onTokenClick) == null || S.call(a, s, g, m);
            return;
          }
        }
        const y = i.state.doc.resolve(m), x = y.nodeAfter;
        x && cn.isSelectable(x) && i.dispatch(i.state.tr.setSelection(new cn(y))), (k = a.onTokenClick) == null || k.call(a, s, g, m);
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
    return md(yg);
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
    return ["span", pd({ "data-type": "token" }, e), `{{${n.attrs.field ?? ""}}}`];
  },
  renderText({ node: n }) {
    return `{{${n.attrs.field ?? ""}}}`;
  }
});
function Dt(n) {
  var e;
  return !!n && ((e = n.type) == null ? void 0 : e.name) === "token";
}
function Ai(n) {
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
  return Dt(n) && Dt(e) && t(Ai(n), Ai(e));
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
    u.push(f), d.push(Ai(i.child(h))), f += i.child(h).nodeSize;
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
  return !Dt(i) || !kr(o, i, t) ? null : Ai(o);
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
function Sg(n, e, t = !0) {
  if (!t || !e) return [];
  const r = /* @__PURE__ */ new Map(), i = (o, s) => r.set(`${o}:${s}`, { from: o, to: s });
  return n.descendants((o, s) => {
    var c;
    if (((c = o.type) == null ? void 0 : c.name) !== "token") return;
    const a = s + o.nodeSize;
    let l = !1;
    if (e.kind === "node" ? l = e.pos === s : e.empty ? l = e.from === s || e.from === a : l = e.from === s || e.to === s || e.from === a || e.to === a || e.from <= s && e.to >= a, l) {
      const u = n.resolve(s).nodeBefore;
      u != null && u.isText && String(u.text ?? "").endsWith(" ") && i(s - 1, s);
      const d = n.resolve(a).nodeAfter;
      d != null && d.isText && String(d.text ?? "").startsWith(" ") && i(a, a + 1);
    }
    return !1;
  }), [...r.values()];
}
const Jn = new Mn("tokenCompounds"), ns = { activePos: null, savedSelection: null, savedDoc: null };
function Xa() {
  return typeof performance < "u" && typeof performance.now == "function" ? performance.now() : Date.now();
}
function xs(n) {
  var t, r;
  const e = n;
  return !e || e.nodeType !== 1 ? null : (t = e.classList) != null && t.contains("rt-token") ? e : ((r = e.querySelector) == null ? void 0 : r.call(e, ".rt-token")) ?? null;
}
function no(n) {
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
  return i == null ? null : { key: Ai(r), parentKey: i };
}
function Cg(n, e) {
  const t = xg(n.state.doc, e);
  for (const [r, i] of t) {
    const o = xs(n.nodeDOM(r));
    o && (i.linkedPrev ? o.dataset.linkedPrev = "true" : delete o.dataset.linkedPrev, i.linkedNext ? o.dataset.linkedNext = "true" : delete o.dataset.linkedNext);
  }
}
const Ng = gn.create({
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
          const u = no(o.selection);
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
          init: () => ns,
          apply(c, u) {
            const d = c.getMeta(Jn);
            if ((d == null ? void 0 : d.type) === "activate")
              return { activePos: d.pos, savedSelection: d.selection, savedDoc: d.doc };
            if ((d == null ? void 0 : d.type) === "cancel" || (d == null ? void 0 : d.type) === "clear") return ns;
            if (u.activePos != null && c.docChanged) {
              const f = c.mapping.mapResult(u.activePos, 1);
              return f.deleted ? ns : { ...u, activePos: f.pos, savedDoc: null, savedSelection: null };
            }
            return u;
          }
        },
        props: {
          decorations(c) {
            const u = typeof n.spaceMarkers == "function" ? n.spaceMarkers() === !0 : n.spaceMarkers === !0;
            if (!u) return null;
            const d = no(c.selection), f = Sg(c.doc, d, u);
            return f.length === 0 ? null : mi.create(
              c.doc,
              f.map((h) => kl.inline(h.from, h.to, { class: "rt-token-space-marker" }))
            );
          },
          handleKeyDown(c, u) {
            if (!c.editable || u.defaultPrevented || tn(u) || u.metaKey || u.ctrlKey || u.altKey || c.composing) return !1;
            if (u.key === "ArrowLeft" || u.key === "ArrowRight") {
              const d = no(c.state.selection);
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
              const d = no(c.state.selection);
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
            u || c.isDestroyed || Cg(c, e);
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
}), Mg = 240, Eg = 280, Tg = ({ props: n, onApi: e }) => {
  const t = Po();
  Pi(typeof document < "u" ? document : null);
  const r = C(e);
  r.current = e, ue(() => {
    r.current(t);
  }, [t]);
  const i = C(null);
  ue(() => {
    var s;
    t.pointerDriven || Wn((s = i.current) == null ? void 0 : s.querySelector(".ui-item-highlighted"));
  }, [t.highlightedIndex, t.pointerDriven]), ue(() => {
    n.items.length > 0 && t.highlightedIndex === -1 && t.setHighlighted(0, "keyboard");
  }, [n.items.length, t.highlightedIndex, t]);
  const o = zi();
  return /* @__PURE__ */ p(Oi.Provider, { value: t, children: /* @__PURE__ */ p(
    "div",
    {
      role: "listbox",
      "data-token-popup": !0,
      className: "ui-menu rounded-lg shadow-xl p-1 flex flex-col min-w-[220px] overflow-y-auto",
      style: { width: Eg, maxHeight: Mg },
      onMouseDown: (s) => s.preventDefault(),
      children: /* @__PURE__ */ p("div", { ref: i, children: n.items.map((s) => /* @__PURE__ */ p(
        Ag,
        {
          item: s,
          d: o,
          command: () => n.command({ field: s.key })
        },
        s.key
      )) })
    }
  ) });
}, Ag = ({ item: n, d: e, command: t }) => {
  const { highlighted: r, pointerMove: i } = Ql({
    label: () => n.label,
    activate: t
  }), o = bt(), s = { padding: `${Q(8, 12, o)}px ${Q(12, 16, o)}px`, fontSize: Q(12, 14, o) };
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
      /* @__PURE__ */ p(Tg, { props: r, onApi: (i) => {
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
}, Rg = lg.create({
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
}), uo = new Mn("retainedSelectionHighlight"), Ig = gn.create({
  name: "retainedSelectionHighlight",
  addProseMirrorPlugins() {
    return [
      new Pn({
        key: uo,
        state: {
          init: () => ({ held: !1, decorations: mi.empty }),
          apply(n, e) {
            const t = n.getMeta(uo), r = t ? t.held : e.held;
            if (!r) return { held: !1, decorations: mi.empty };
            const { from: i, to: o, empty: s } = n.selection;
            return {
              held: r,
              decorations: s ? mi.empty : mi.create(n.doc, [kl.inline(i, o, { class: "rt-retained-selection" })])
            };
          }
        },
        props: {
          decorations(n) {
            var e;
            return (e = uo.getState(n)) == null ? void 0 : e.decorations;
          }
        }
      })
    ];
  }
}), db = {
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
function gu(n, e) {
  const t = n.state.doc.resolve(e).nodeBefore;
  return t && t.type.name === "token" ? t.attrs.field ?? "" : null;
}
function Dg(n) {
  const e = n.state.selection.$from, t = e.nodeBefore;
  if (!(t != null && t.isText)) return null;
  const r = t.text || "", i = r.lastIndexOf(".");
  if (i < 0) return null;
  const o = e.pos - r.length + i, s = gu(n, o);
  return s == null ? null : { chipKey: s, dotPos: o };
}
const $g = St.forwardRef(({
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
  onTokenPartCancel: g,
  markBoundarySpaces: v
}, y) => {
  const x = rn(), S = (x == null ? void 0 : x.mode) ?? "dark", k = (x == null ? void 0 : x.accent) ?? "zinc", N = C(l);
  N.current = l;
  const M = C(c);
  M.current = c;
  const F = C(u);
  F.current = u;
  const E = C(d);
  E.current = d;
  const w = C(f);
  w.current = f;
  const I = C(h);
  I.current = h;
  const R = C(m);
  R.current = m;
  const D = C(g);
  D.current = g;
  const V = C(v);
  V.current = v;
  const q = C(null), U = C(null), oe = C(e);
  oe.current = e;
  const ae = C(r);
  ae.current = r;
  const j = C(a);
  j.current = a;
  const J = C(null), ce = (ge) => {
    var tt;
    const xe = ge.getAttributes("textStyle"), we = ge.getAttributes("reportTextStyle"), { from: P, to: W, empty: K } = ge.state.selection;
    let fe = !1, ye = !1, Ke = !1;
    if (!K) {
      const ve = /* @__PURE__ */ new Set(), $e = /* @__PURE__ */ new Set(), z = /* @__PURE__ */ new Set();
      ge.state.doc.nodesBetween(P, W, (ee) => {
        if (!ee.isText) return;
        const pe = ee.marks.find((Z) => Z.type.name === "textStyle");
        ve.add((pe == null ? void 0 : pe.attrs.fontFamily) || ""), $e.add((pe == null ? void 0 : pe.attrs.fontSize) || "");
        const re = ee.marks.find((Z) => Z.type.name === "reportTextStyle");
        z.add((re == null ? void 0 : re.attrs.styleId) || "");
      }), fe = ve.size > 1, ye = $e.size > 1, Ke = z.size > 1;
    }
    const Se = {
      bold: ge.isActive("bold"),
      italic: ge.isActive("italic"),
      underline: ge.isActive("underline"),
      strike: ge.isActive("strike"),
      link: ge.isActive("link"),
      color: xe.color || "",
      fontFamily: xe.fontFamily || "",
      fontSize: xe.fontSize || "",
      textStyle: we.styleId || "",
      hasSelection: !K,
      fontFamilyMixed: fe,
      fontSizeMixed: ye,
      textStyleMixed: Ke
    }, je = J.current;
    je && je.bold === Se.bold && je.italic === Se.italic && je.underline === Se.underline && je.strike === Se.strike && je.link === Se.link && je.color === Se.color && je.fontFamily === Se.fontFamily && je.fontSize === Se.fontSize && je.textStyle === Se.textStyle && je.hasSelection === Se.hasSelection && je.fontFamilyMixed === Se.fontFamilyMixed && je.fontSizeMixed === Se.fontSizeMixed && je.textStyleMixed === Se.textStyleMixed || (J.current = Se, (tt = j.current) == null || tt.call(j, Se));
  }, Re = (ge) => {
    var K;
    const xe = ge.state.selection;
    let we = null;
    xe instanceof cn && xe.node.type.name === "token" ? (we = { key: xe.node.attrs.field ?? "", pos: xe.from }, q.current = xe.from) : q.current != null && (q.current = ge.state.tr.mapping.map(q.current));
    const P = U.current, W = P && we && P.key === we.key && P.pos === we.pos;
    !P && !we || W || (U.current = we, (K = w.current) == null || K.call(w, we));
  }, $ = (ge) => {
    const xe = pg(mg(ge));
    return /^(<p[^>]*>(?:<br\s*\/?>)?<\/p>)+$/.test(xe) ? "" : xe;
  }, Fe = St.useMemo(() => {
    const ge = {
      char: "@",
      // Any prefix — `@` fires mid-word too (emails aren't a concern in the
      // film-schedule text blocks); a space-only prefix made the popup feel
      // dead when typing after a letter.
      allowedPrefixes: null,
      items: ({ query: W }) => {
        var K;
        return ((K = M.current) == null ? void 0 : K.call(M, W)) ?? [];
      },
      command: ({ editor: W, range: K, props: fe }) => {
        W.chain().focus().insertContentAt(K, { type: "token", attrs: { field: fe.field } }).run();
      },
      render: Za
    }, xe = vg.configure({
      resolve: N.current ?? null,
      suggestion: ge,
      onTokenClick: (W, K, fe) => {
        var ye;
        q.current = fe, (ye = E.current) == null || ye.call(E, W, K, fe);
      }
    }), we = gn.create({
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
            shouldShow: ({ editor: W, range: K }) => gu(W, K.from) != null,
            items: ({ editor: W, query: K }) => {
              var ye;
              const fe = Dg(W);
              return fe ? ((ye = F.current) == null ? void 0 : ye.call(F, fe.chipKey, K)) ?? [] : [];
            },
            command: ({ editor: W, range: K, props: fe }) => {
              W.chain().focus().insertContentAt(K, { type: "token", attrs: { field: fe.field } }).run();
            },
            render: Za
          })
        ];
      }
    }), P = Ng.configure({
      related: (W, K) => {
        var fe;
        return ((fe = I.current) == null ? void 0 : fe.call(I, W, K)) ?? !1;
      },
      onActivate: (W) => {
        var K;
        return (K = R.current) == null ? void 0 : K.call(R, W);
      },
      onCancel: () => {
        var W;
        return (W = D.current) == null ? void 0 : W.call(D);
      },
      spaceMarkers: () => V.current === !0
    });
    return [xe, we, P];
  }, []), De = St.useMemo(() => {
    if (!(!o && !s))
      return {
        role: "textbox",
        "aria-multiline": "true",
        ...s ? { "aria-labelledby": s } : { "aria-label": o ?? "" }
      };
  }, [o, s]), Ce = St.useMemo(
    () => De ? { attributes: De } : void 0,
    [De]
  ), le = yd({
    immediatelyRender: !1,
    /* TipTap owns the editable node; `editorProps.attributes` is its supported
       hook for ARIA. An unnamed rich-text region is announced as a bare
       "textbox" — consumers pass the block's name ("Notes", "Call sheet
       prose"). */
    ...Ce ? { editorProps: Ce } : {},
    extensions: [
      xd,
      wd.configure({ placeholder: t }),
      kd,
      Sd,
      Cd,
      Rg,
      Ig,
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
      ...Fe
    ],
    content: Ga(n || ""),
    editable: !r,
    onUpdate: ({ editor: ge }) => {
      oe.current($(ge.getHTML()));
    },
    // Every transaction — including storedMarks-only toggles with a collapsed
    // caret, which never reach `update` (doc unchanged) yet DO change what
    // the next keystroke applies. reportState skips unchanged values.
    onTransaction: ({ editor: ge }) => {
      ce(ge), Re(ge);
    }
  });
  return ue(() => {
    if (!le || le.isFocused) return;
    $(le.getHTML()) !== n && (J.current = null, le.commands.setContent(Ga(n || ""), { emitUpdate: !1 }), ce(le));
  }, [n, le]), ue(() => {
    le && le.setEditable(!r);
  }, [r, le]), ue(() => {
    le && (J.current = null, ce(le), Re(le));
  }, [le]), Ns(y, () => ({
    exec: (ge, xe, we) => {
      if (!le || ae.current) return;
      const P = le.chain(), W = (we == null ? void 0 : we.focus) === !1 ? P : P.focus();
      switch (ge) {
        case "bold":
          W.toggleBold().run();
          break;
        case "italic":
          W.toggleItalic().run();
          break;
        case "underline":
          W.toggleUnderline().run();
          break;
        case "strikeThrough":
          W.toggleStrike().run();
          break;
        case "foreColor":
          xe && W.setColor(xe).run();
          break;
        case "unsetColor":
          W.unsetColor().run();
          break;
        case "fontFamily":
          xe && W.setFontFamily(xe).run();
          break;
        case "unsetFontFamily":
          W.unsetFontFamily().run();
          break;
        case "fontSize":
          xe && W.setFontSize(xe).run();
          break;
        case "unsetFontSize":
          W.unsetFontSize().run();
          break;
        // Linked named style: mark the run with the consumer's style id. Direct
        // font family/size on the range is cleared so the linked style's
        // typography takes effect (the object-level precedent); bold/italic
        // marks stay — direct character formatting still wins (Word).
        case "textStyle":
          xe && W.setMark("reportTextStyle", { styleId: xe }).unsetFontFamily().unsetFontSize().run();
          break;
        case "unsetTextStyle":
          W.unsetMark("reportTextStyle").run();
          break;
        // Clear every inline mark (bold/italic/underline/strike/color/font/
        // link) and normalize the block — the cell-chrome Reset path.
        case "clearFormatting":
          W.unsetAllMarks().clearNodes().run();
          break;
        case "link":
          xe && W.extendMarkRange("link").setLink({ href: xe }).run();
          break;
        case "unlink":
          W.extendMarkRange("link").unsetLink().run();
          break;
      }
    },
    focus: (ge) => le == null ? void 0 : le.commands.focus(ge),
    insertToken: (ge) => {
      !le || ae.current || le.chain().focus().insertContent({ type: "token", attrs: { field: ge } }).run();
    },
    replaceToken: (ge) => {
      if (!le || ae.current) return;
      const xe = q.current;
      xe != null && le.commands.command(({ tr: we }) => {
        const P = we.doc.nodeAt(xe);
        if (!P || P.type.name !== "token") return !1;
        we.setNodeMarkup(xe, void 0, { field: ge });
        const W = we.doc.resolve(xe);
        return W.nodeAfter && W.nodeAfter.type.name === "token" && we.setSelection(new cn(W)), !0;
      });
    },
    holdSelectionHighlight: (ge) => {
      !le || le.isDestroyed || le.view.dispatch(le.state.tr.setMeta(uo, { held: ge }));
    },
    activateTokenPart: (ge) => !le || le.isDestroyed || ae.current ? !1 : le.commands.activateTokenPart(ge),
    cancelTokenActivation: () => {
      !le || le.isDestroyed || ae.current || le.commands.cancelTokenActivation();
    },
    replaceTokenPart: (ge, xe) => !le || le.isDestroyed || ae.current ? !1 : le.commands.replaceTokenPart(ge, xe)
  }), [le]), /* @__PURE__ */ p("div", { "data-mode": S, "data-accent": k, className: "contents", children: /* @__PURE__ */ p(vd, { editor: le, className: `richtext-editor ${i || ""}` }) });
});
$g.displayName = "RichTextEditor";
const Lg = ["Helvetica", "Arial", "Times New Roman", "Georgia", "Courier New"], Pg = ["#b91c1c", "#b45309", "#15803d", "#1d4ed8", "#7c3aed", "#6b7280"], el = ({ className: n = "w-3 h-3" }) => /* @__PURE__ */ p("span", { className: `${n} rounded-full border border-[color:var(--ui-input-border)] relative inline-flex items-center justify-center shrink-0`, children: /* @__PURE__ */ p("span", { className: "absolute left-0 right-0 top-1/2 h-px bg-[var(--ui-text-muted)] -rotate-45" }) }), zg = ({ value: n, disabled: e, onChange: t, mixed: r }) => {
  const [i, o] = ie(!1), s = rn();
  s == null || s.mode;
  const a = $o(s);
  return /* @__PURE__ */ p(
    Fi,
    {
      open: i,
      onOpenChange: o,
      theme: a,
      width: "w-44",
      trigger: /* @__PURE__ */ A("button", { type: "button", disabled: e, className: `${ph} w-28 justify-between`, children: [
        r ? /* @__PURE__ */ p("span", { className: "truncate italic text-[color:var(--ui-text-faint)]", children: "Mixed" }) : /* @__PURE__ */ p("span", { className: "truncate", style: { fontFamily: n || "Helvetica" }, children: n || "Helvetica" }),
        /* @__PURE__ */ p(An, { className: "w-3 h-3 text-[color:var(--ui-text-faint)] shrink-0" })
      ] }),
      children: Lg.map((l) => /* @__PURE__ */ p(Kr, { onClick: () => {
        t(l), o(!1);
      }, icon: !r && l === n ? /* @__PURE__ */ p(Sr, { className: "w-3.5 h-3.5" }) : void 0, children: /* @__PURE__ */ p("span", { style: { fontFamily: l }, children: l }) }, l))
    }
  );
}, Og = ({ editorRef: n, disabled: e, active: t }) => {
  const [r, i] = ie(!1), o = zo(), s = rn(), a = (s == null ? void 0 : s.mode) ?? "dark", l = $o(s), [c, u] = ie(""), d = () => {
    var h;
    const f = c.trim();
    f && ((h = n.current) == null || h.exec("link", f), i(!1));
  };
  return /* @__PURE__ */ p(
    Fi,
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
          children: /* @__PURE__ */ p(Zu, { className: "w-3 h-3" })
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
}, fb = ({ editorRef: n, disabled: e, active: t, lockedFormatting: r, trailing: i, font: o, fontSizeSlot: s, showClearFormatting: a, dividers: l = !0 }) => {
  const [c, u] = ie(!1), d = (S, k) => {
    var N;
    return (N = n.current) == null ? void 0 : N.exec(S, k);
  }, f = zo(), h = rn(), m = (h == null ? void 0 : h.mode) ?? "dark", g = $o(h), v = (S) => !!(r != null && r[S]), y = "flex items-center gap-1 shrink-0", x = l ? /* @__PURE__ */ p("div", { className: sc }) : null;
  return /* @__PURE__ */ A("div", { className: `flex flex-wrap items-center ${l ? "gap-x-1" : "gap-x-2"} gap-y-1.5`, children: [
    /* @__PURE__ */ A("div", { className: y, children: [
      /* @__PURE__ */ p(fr, { content: (r == null ? void 0 : r.bold) || "Bold", children: /* @__PURE__ */ p(zt, { theme: m, "aria-label": "Bold", active: ((t == null ? void 0 : t.bold) ?? !1) || v("bold"), disabled: e || v("bold"), onMouseDown: (S) => S.preventDefault(), onClick: () => d("bold"), style: { ...f.toggle, padding: 0 }, className: "justify-center font-bold", children: "B" }) }),
      /* @__PURE__ */ p(fr, { content: (r == null ? void 0 : r.italic) || "Italic", children: /* @__PURE__ */ p(zt, { theme: m, "aria-label": "Italic", active: ((t == null ? void 0 : t.italic) ?? !1) || v("italic"), disabled: e || v("italic"), onMouseDown: (S) => S.preventDefault(), onClick: () => d("italic"), style: { ...f.toggle, padding: 0 }, className: "justify-center italic", children: "I" }) }),
      /* @__PURE__ */ p(fr, { content: "Underline", children: /* @__PURE__ */ p(zt, { theme: m, "aria-label": "Underline", active: (t == null ? void 0 : t.underline) ?? !1, disabled: e, onMouseDown: (S) => S.preventDefault(), onClick: () => d("underline"), style: { ...f.toggle, padding: 0 }, className: "justify-center", children: /* @__PURE__ */ p(Ju, { className: "w-3 h-3" }) }) }),
      /* @__PURE__ */ p(fr, { content: "Strikethrough", children: /* @__PURE__ */ p(zt, { theme: m, "aria-label": "Strikethrough", active: (t == null ? void 0 : t.strike) ?? !1, disabled: e, onMouseDown: (S) => S.preventDefault(), onClick: () => d("strikeThrough"), style: { ...f.toggle, padding: 0 }, className: "justify-center", children: /* @__PURE__ */ p(Xu, { className: "w-3 h-3" }) }) })
    ] }),
    x,
    /* @__PURE__ */ p("div", { className: y, children: /* @__PURE__ */ p(Og, { editorRef: n, disabled: e, active: (t == null ? void 0 : t.link) ?? !1 }) }),
    x,
    /* @__PURE__ */ p("div", { className: y, children: /* @__PURE__ */ p(
      Fi,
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
          Pg.map((S) => /* @__PURE__ */ p(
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
    (o || s || a) && /* @__PURE__ */ A(Et, { children: [
      x,
      /* @__PURE__ */ A("div", { className: "flex min-w-0 flex-wrap items-center gap-1", children: [
        o && /* @__PURE__ */ p(zg, { value: o.value || "Helvetica", mixed: o.mixed, disabled: e, onChange: o.onChange }),
        /* @__PURE__ */ A("div", { className: "flex shrink-0 items-center gap-1", children: [
          s,
          a && /* @__PURE__ */ p(fr, { content: "Clear formatting", children: /* @__PURE__ */ p(
            zt,
            {
              theme: m,
              "aria-label": "Clear formatting",
              disabled: e,
              onMouseDown: (S) => S.preventDefault(),
              onClick: () => d("clearFormatting"),
              style: { ...f.toggle, padding: 0 },
              className: "justify-center",
              children: /* @__PURE__ */ p(Qu, { className: "w-3 h-3" })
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
function Fg(n, e, t, r, i) {
  return ta(n + e * i, t, r);
}
const Bg = 2;
function Kg(n, e, t, r, i) {
  return ta(n + Math.trunc(e / Bg) * i, t, r);
}
const Hg = 3;
function hb({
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
  const [h, m] = ie(null), [g, v] = ie(!1), y = C(!1), x = C(null), S = C(null), k = C(null), N = bt(), M = nc(), F = c === void 0;
  ue(() => () => {
    var j;
    return (j = x.current) == null ? void 0 : j.call(x);
  }, []), mt(() => {
    const j = k.current, J = S.current;
    !F && j && J && (J.style.color = getComputedStyle(j).color);
  }, [F, c]), ue(() => {
    y.current || m(null);
  }, [n]);
  const E = n ?? r, w = h !== null ? h : n != null ? String(n) : d ? "" : String(r), I = (j) => ta(j, e, t), R = (j) => {
    const J = Fg(E, j, e, t, o);
    J !== E && (y.current && m(String(J)), i(J));
  }, D = (j) => {
    if (a || s || j.pointerType !== "mouse" || j.button !== 0) return;
    const J = j.currentTarget, ce = j.clientY, Re = E;
    let $ = Re, Fe = !1;
    const De = (le) => {
      const ge = ce - le.clientY;
      if (!Fe) {
        if (Math.abs(ge) < Hg) return;
        Fe = !0, J.blur(), J.style.userSelect = "none";
      }
      const xe = Kg(Re, ge, e, t, o);
      xe !== $ && ($ = xe, i(xe));
    }, Ce = () => {
      x.current = null, window.removeEventListener("pointermove", De), window.removeEventListener("pointerup", Ce), window.removeEventListener("pointercancel", Ce), J.style.userSelect = "", Fe && J.blur();
    };
    x.current = Ce, window.addEventListener("pointermove", De), window.addEventListener("pointerup", Ce), window.addEventListener("pointercancel", Ce);
  }, V = (j) => ({
    type: "button",
    tabIndex: -1,
    "aria-label": j === 1 ? "Increase" : "Decrease",
    disabled: !!a || !!s || (j === 1 ? E >= t : E <= e),
    /* Keep the input's focus (desktop) WITHOUT killing the tap: WebKit
       suppresses the click when a pointerdown's default is cancelled, so an
       iPhone/iPad stepper tap went dead. `mousedown` preserves the focus but
       does not cancel the click. */
    onMouseDown: (J) => J.preventDefault(),
    onClick: () => R(j)
  }), q = F ? Q(22, 30, N) : Q(16, 22, N), U = F ? Q(14, 18, N) : Q(11, 15, N), oe = Math.max(0, Math.ceil((24 - (q - 2)) / 2)), ae = Math.round(Q(11, 5, N));
  return /* @__PURE__ */ A(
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
              ...F ? { ...M, minHeight: Q(28, 36, N) } : {},
              paddingRight: q + 2,
              cursor: a || s ? void 0 : g ? "text" : "ns-resize"
            },
            onFocus: () => {
              y.current = !0, v(!0);
            },
            onChange: (j) => {
              const J = j.target.value;
              m(J);
              const ce = parseInt(J, 10);
              J !== "" && !Number.isNaN(ce) && i(I(ce));
            },
            onBlur: () => {
              if (y.current = !1, v(!1), h === null) return;
              const j = parseInt(h, 10);
              Number.isNaN(j) || i(I(j)), m(null);
            },
            onKeyDown: (j) => {
              if (j.key === "Enter") {
                if (tn(j)) return;
                j.target.blur();
              }
              j.key === "Escape" && (m(null), j.target.blur()), !s && !a && (j.key === "ArrowUp" || j.key === "ArrowDown") && (j.preventDefault(), R(j.key === "ArrowUp" ? 1 : -1));
            },
            onPointerDown: D
          }
        ),
        /* @__PURE__ */ A(
          "span",
          {
            className: "ui-number-steppers",
            style: {
              width: q,
              "--ui-number-step-hit-x": `${oe}px`,
              "--ui-number-step-overhang": `${ae}px`
            },
            children: [
              /* @__PURE__ */ p("button", { ...V(1), className: "ui-number-step", children: /* @__PURE__ */ p(ed, { style: { width: U, height: U } }) }),
              /* @__PURE__ */ p("button", { ...V(-1), className: "ui-number-step", children: /* @__PURE__ */ p(An, { style: { width: U, height: U } }) })
            ]
          }
        )
      ]
    }
  );
}
function pb({ title: n, icon: e, count: t, tone: r = "default", collapsed: i, onToggle: o, trailing: s, bodyClass: a, className: l = "", dataProps: c, children: u }) {
  const d = bt(), f = er({ px: 12, py: 8, fs: 12 }, { px: 14, py: 12, fs: 14 }), h = Q(14, 16, d), m = { width: h, height: h }, g = Q(10, 12, d);
  return /* @__PURE__ */ A("div", { ...c, className: `ui-card ${r === "danger" ? "ui-card-danger" : ""} ${l}`, children: [
    /* @__PURE__ */ A("div", { className: "flex flex-wrap items-center gap-x-2 gap-y-1 bg-[var(--ui-card-header-bg)] text-[color:var(--ui-card-header-text)] hover:bg-[var(--ui-card-header-hover)] transition-colors", style: f, children: [
      /* @__PURE__ */ A(
        "button",
        {
          type: "button",
          onClick: o,
          className: "flex items-center gap-2 flex-1 min-w-0 text-left cursor-pointer",
          children: [
            i ? /* @__PURE__ */ p(fo, { className: "text-[color:var(--ui-card-header-muted)] shrink-0", style: m }) : /* @__PURE__ */ p(An, { className: "text-[color:var(--ui-card-header-muted)] shrink-0", style: m }),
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
function _g({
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
      children: /* @__PURE__ */ p(td, { className: "w-3.5 h-3.5", "aria-hidden": !0 })
    }
  );
}
const yu = 4;
function jg(n, e, t = yu) {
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
function Wg(n, e, t, r, i) {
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
function qg({
  rows: n,
  rowElement: e,
  onReorder: t
}) {
  const r = C(n);
  r.current = n;
  const i = C(e);
  i.current = e;
  const o = C(t);
  o.current = t;
  const s = C(null), [a, l] = ie(null), c = te((f) => {
    const h = f.grip.ownerDocument.defaultView ?? window;
    h.removeEventListener("pointermove", f.onMove, !0), h.removeEventListener("pointerup", f.onUp, !0), h.removeEventListener("pointercancel", f.onCancel, !0), h.removeEventListener("keydown", f.onKey, !0), f.grip.removeEventListener("lostpointercapture", f.onLost), f.activated && f.doc && (f.doc.body.style.userSelect = f.prevUserSelect);
    try {
      f.grip.hasPointerCapture(f.pointerId) && f.grip.releasePointerCapture(f.pointerId);
    } catch {
    }
    s.current === f && (s.current = null), l(null);
  }, []);
  ue(() => () => {
    const f = s.current;
    f && c(f);
  }, [c]);
  const u = te((f) => ({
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
        const k = S.clientX - x.startX, N = S.clientY - x.startY;
        if (!x.activated) {
          if (!jg(k, N, yu)) return;
          const I = x.rows.map((D) => {
            var U;
            if (!(D.draggable !== !1)) return { key: D.key, zone: D.zone, draggable: !1, top: 0, height: 0 };
            const q = (U = i.current(D.key)) == null ? void 0 : U.getBoundingClientRect();
            return {
              key: D.key,
              zone: D.zone,
              draggable: !0,
              top: (q == null ? void 0 : q.top) ?? 0,
              height: (q == null ? void 0 : q.height) ?? 0
            };
          }), R = I.find((D) => D.key === x.key);
          if (!R || R.height <= 0) {
            c(x);
            return;
          }
          x.activated = !0, x.geometry = I, x.doc = v, x.prevUserSelect = v.body.style.userSelect, v.body.style.userSelect = "none";
        }
        S.preventDefault();
        const M = x.geometry, F = M.find((I) => I.key === x.key), E = F.top + F.height / 2 + (S.clientY - x.startY), w = tl(M, x.key, E) ?? x.key;
        l({ key: x.key, overKey: w, deltaY: S.clientY - x.startY, geometry: M });
      }, x.onUp = (S) => {
        if (s.current !== x || S.pointerId !== x.pointerId) return;
        if (!x.activated) {
          c(x);
          return;
        }
        S.preventDefault();
        const k = x.geometry, N = k.find((E) => E.key === x.key), M = N ? tl(k, x.key, N.top + N.height / 2 + (S.clientY - x.startY)) ?? x.key : x.key, F = x.key;
        c(x), M !== F && o.current(F, M);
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
  }), [c]), d = te((f) => {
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
    const g = Wg(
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
const Vg = "a[href], area[href], button, input, select, textarea, [tabindex]";
function nl(n) {
  const e = n.ownerDocument.defaultView;
  if (!e || !(n instanceof e.HTMLElement) || n.matches(":disabled") || n.getAttribute("aria-disabled") === "true" || n.closest("[inert]") || n.hidden) return !1;
  const t = n.getAttribute("tabindex");
  if (t !== null && Number(t) < 0) return !1;
  const r = e.getComputedStyle(n);
  return r.display === "none" || r.visibility === "hidden" ? !1 : n.getClientRects().length > 0;
}
function vu(n) {
  if (!n) return !0;
  const e = n.ownerDocument, t = e.activeElement;
  return !t || t === e.body || t === e.documentElement ? !0 : n.contains(t);
}
function bu(n, e) {
  if (e && nl(e)) {
    e.focus();
    return;
  }
  const t = n == null ? void 0 : n.firstElementChild;
  if (t) {
    for (const r of t.querySelectorAll(Vg))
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
  const d = C(null), f = C(null), [h, m] = ie(null), g = (M) => {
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
  const [v, y] = ie(!1), [x, S] = ie(null), k = C(!1);
  mt(() => {
    if (n) {
      k.current = !0, y(!1), S(null);
      return;
    }
    if (!k.current || e !== "auto") return;
    k.current = !1, y(!0);
    let M = 0, F = 0;
    return (() => {
      var R;
      const w = (R = d.current) == null ? void 0 : R.firstElementChild, I = (w == null ? void 0 : w.getBoundingClientRect().width) ?? 0;
      I > 0 ? (M = requestAnimationFrame(() => S(I)), F = window.setTimeout(() => {
        y(!1), S(null);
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
function Yg({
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
  cancelOnEscape: N = !1,
  cancelOnOutside: M = !1,
  className: F = "",
  "aria-label": E
}) {
  const [w, I] = ie(h), R = C(w);
  R.current = w;
  const D = C(null), V = C(null), q = C(null), U = Li(), oe = bt(), ae = Q(9, 13, oe), j = te((P) => {
    R.current !== P && (R.current = P, I(P), m == null || m(P));
  }, [m]), J = te((P = !1) => {
    var W;
    j(!1), (W = V.current) == null || W.blur(), P && requestAnimationFrame(() => {
      var K;
      return (K = q.current) == null ? void 0 : K.focus();
    });
  }, [j]), ce = te(() => {
    const P = V.current;
    if (!P) return;
    P.focus({ preventScroll: !0 });
    const W = P.value.length;
    P.setSelectionRange(W, W);
  }, []), Re = te(() => {
    R.current || hd(() => j(!0)), ce();
  }, [j, ce]);
  ue(() => {
    h && !R.current && j(!0);
  }, [h, j]), mt(() => {
    h && w && ce();
  }, [h, w, ce]), ue(() => {
    var K;
    if (!w) return;
    const P = ((K = D.current) == null ? void 0 : K.ownerDocument) ?? document, W = (fe) => {
      var Ke;
      const ye = fe.target;
      ye && ((Ke = D.current) != null && Ke.contains(ye) || (M && (k == null || k()), J()));
    };
    return P.addEventListener("pointerdown", W, !0), () => P.removeEventListener("pointerdown", W, !0);
  }, [w, J, M, k]);
  const $ = te((P) => {
    var K;
    if (!w) return;
    const W = P.relatedTarget;
    W && ((K = D.current) != null && K.contains(W)) || (M && (k == null || k()), J());
  }, [w, J, M, k]), Fe = te((P) => {
    if (P.key === "Enter") {
      if (P.preventDefault(), tn(P)) return;
      S == null || S(n), J(!0);
      return;
    }
    P.key === "Escape" && (P.preventDefault(), P.stopPropagation(), N ? k == null || k() : e(""), J(!0));
  }, [e, J, N, k, S, n]), De = r === void 0 ? /* @__PURE__ */ p(wi, { className: "w-3.5 h-3.5" }) : r, Ce = y === void 0 ? De : y, xe = 8 + (((v == null ? void 0 : v.length) || 0) + (x && n ? 1 : 0)) * (U.box + 2), we = (P) => /* @__PURE__ */ p(
    "span",
    {
      style: { width: U.icon, height: U.icon },
      className: "flex items-center justify-center [&>svg]:w-full [&>svg]:h-full",
      children: P
    }
  );
  return /* @__PURE__ */ p(
    na,
    {
      expanded: w,
      collapsedWidth: o,
      expandedWidth: s,
      rootRef: D,
      shrink: !0,
      stretch: g,
      "data-morph-search": !0,
      "data-theme": d,
      "data-expanded": w ? "true" : "false",
      className: F,
      onBlur: $,
      trigger: /* @__PURE__ */ p(
        zt,
        {
          ref: q,
          type: "button",
          variant: a,
          size: "minimal",
          theme: d,
          icon: De,
          collapse: l,
          iconWithLabel: c,
          revealOnHover: u,
          active: f,
          keepLabelOnActive: !0,
          onClick: Re,
          className: `${l ? "w-auto" : "w-full"} ${g ? "justify-center" : "justify-start"} ${w ? "pointer-events-none" : ""}`,
          tabIndex: w ? -1 : 0,
          "aria-expanded": w,
          "aria-label": E || t,
          "data-morph-search-trigger": !0,
          children: /* @__PURE__ */ p("span", { className: `min-w-0 ${l ? "" : "truncate"}`, children: t })
        }
      ),
      field: /* @__PURE__ */ A(Et, { children: [
        Ce && /* @__PURE__ */ p(
          "span",
          {
            className: "ui-icon absolute top-1/2 -translate-y-1/2 pointer-events-none",
            style: { left: ae, width: U.icon, height: U.icon },
            children: we(Ce)
          }
        ),
        /* @__PURE__ */ p(
          "input",
          {
            ref: V,
            value: n,
            onChange: (P) => e(P.target.value),
            onKeyDown: Fe,
            placeholder: i,
            "aria-label": E || i,
            tabIndex: w ? 0 : -1,
            "data-morph-search-input": !0,
            style: { paddingLeft: Ce ? ae + U.icon + 6 : 10, paddingRight: xe },
            className: `${rr("sm")} w-full`
          }
        ),
        /* @__PURE__ */ A("span", { className: "absolute right-1 top-1/2 -translate-y-1/2 flex items-center gap-0.5", children: [
          v == null ? void 0 : v.map((P) => /* @__PURE__ */ p(
            "button",
            {
              type: "button",
              "aria-label": P.label,
              title: P.label,
              tabIndex: w ? 0 : -1,
              onMouseDown: (W) => W.preventDefault(),
              onClick: () => {
                P.onClick(n, { close: () => J(!0) }), P.keepOpen || J(!0);
              },
              style: { width: U.box, height: U.box },
              className: "flex items-center justify-center rounded text-zinc-400 hover:text-zinc-700",
              "data-morph-search-action": P.key,
              children: we(P.icon)
            },
            P.key
          )),
          x && n && /* @__PURE__ */ p(
            "button",
            {
              type: "button",
              "aria-label": "Clear",
              tabIndex: w ? 0 : -1,
              onClick: () => {
                var P;
                e(""), (P = V.current) == null || P.focus({ preventScroll: !0 });
              },
              style: { width: U.box, height: U.box },
              className: "flex items-center justify-center rounded text-zinc-400 hover:text-zinc-700",
              "data-morph-search-clear": !0,
              children: /* @__PURE__ */ p(Cr, { size: U.icon })
            }
          )
        ] })
      ] })
    }
  );
}
function mb({
  triggerLabel: n,
  triggerIcon: e = /* @__PURE__ */ p(Eo, { className: "w-3.5 h-3.5" }),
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
    Yg,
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
function Ug(n) {
  return !(n.disabled || n.tone === "create" || n.checkable === !1);
}
function Gg(n, e) {
  if (e)
    try {
      const t = e(n);
      return !t || typeof t.label != "string" || !t.label.trim() || typeof t.open != "function" ? void 0 : t;
    } catch {
      return;
    }
}
function Jg(n, e, t = !1) {
  const r = e.trim();
  return r ? n ? n.endsWith(", ") ? `${n}${r}` : n.endsWith(",") ? `${n} ${r}` : `${n}${t ? ", " : ""}${r}` : r : n;
}
function Xg(n) {
  return n.split(",").map((e) => e.trim().toLowerCase()).filter(Boolean);
}
function Qg(n, e, t) {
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
function xu(n, e, t) {
  const r = Xg(t), i = r.length > 0, o = new Map(e.map((c) => [c.key, c])), s = [];
  for (const c of n) {
    const { matched: u, detail: d } = Qg(c, c.group ? o.get(c.group) : void 0, r);
    u && s.push({ item: c, detail: d });
  }
  const a = new Set(s.map((c) => c.item.group).filter(Boolean)), l = i ? e.filter((c) => a.has(c.key) || c.label.toLowerCase().includes(t.trim().toLowerCase())) : e;
  return { hits: s, visibleGroups: l, hasQuery: i };
}
function Zg(n) {
  var u;
  const { hits: e, visibleGroups: t, hasQuery: r } = xu(n.items, n.groups, n.query), i = [];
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
const ey = St.forwardRef(function({ itemId: e, label: t, box: r, iconSize: i, tabIndex: o, style: s, buttonRef: a, onActivate: l, onEscape: c, onTab: u }, d) {
  const f = Do(() => {
  }, !1), h = te((m) => {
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
      children: /* @__PURE__ */ p(nd, { size: i, "aria-hidden": "true" })
    }
  );
});
function wu({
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
  autoFocus: N = !0,
  collapsedWidth: M = 128,
  expandedWidth: F = 288,
  panelWidth: E,
  panelMinWidth: w,
  keepAllRows: I = !1,
  maxMenuHeight: R = 420,
  theme: D = "light",
  morph: V = !0,
  emptyTitle: q,
  emptyHint: U,
  renderEmpty: oe,
  emptyActions: ae,
  leadingActions: j,
  hideLeadingOnEmpty: J = !1,
  footerActions: ce,
  fieldActions: Re,
  multiple: $,
  open: Fe,
  onOpenChange: De,
  hideTrigger: Ce = !1,
  anchorRef: le,
  portalTarget: ge,
  renderTrigger: xe,
  renderItem: we,
  editRecord: P,
  onEditPendingChange: W,
  onEditExitTab: K,
  highlightOnOpen: fe = !0,
  ref: ye
}) {
  const Ke = c !== void 0, Se = Xr(), [je, tt] = ie(""), ve = Ke ? c : je, $e = te((b) => {
    Ke || tt(b), u == null || u(b);
  }, [Ke, u]), z = Fe !== void 0, [ee, pe] = ie(!1), re = z ? Fe : ee, Z = te((b) => {
    z || pe(b), De == null || De(b);
  }, [z, De]), [Te, Ie] = ie(t === "inline"), et = Ue(() => e.map((b) => b.key).join("\0"), [e]), Ye = Ue(() => new Set(et ? et.split("\0") : []), [et]), [_, me] = ie(() => y ? Ye : /* @__PURE__ */ new Set()), [Ge, Be] = ie(!1), [Le, Zt] = ie(0), Ht = C(0), H = C(!1), Ee = C(null), We = C(null), Pe = te((b, T = "keyboard") => {
    const Y = T === "pointer";
    Ht.current === b && H.current === Y || (Ht.current = b, H.current = Y, Zt(b));
  }, []), Ct = te((b, T) => {
    Lo(T.nativeEvent) && Pe(b, "pointer");
  }, [Pe]), ze = C(null), nt = C(null), sn = C(null), Nt = C(null), Vt = C(null), Yt = C(0), B = Ao();
  Pi(B);
  const ne = si(), Ne = zi(), ot = Bs(), Je = Af(), rt = Ul(), pt = Li(), gt = bt(), at = it ? Math.max(32, Q(32, 44, gt)) : 20, $t = it ? Math.max(16, Q(16, 20, gt)) : 14, en = 8 + (((Re == null ? void 0 : Re.length) || 0) + (ve ? 1 : 0)) * (pt.box + 2), [yn, Mr] = ie({ top: 0, left: 0, maxH: 288, ready: !1 }), [or, Er] = ie(0);
  Il({
    anchorRef: le ?? ze,
    panelRef: Nt,
    open: re,
    maxHeight: R,
    anchorRectRef: Vt,
    onPosition: (b) => Mr({ top: b.top, left: b.left, maxH: b.maxH, ready: b.ready })
  }), ue(() => {
    const b = (le == null ? void 0 : le.current) ?? ze.current;
    !re || !b || Er(b.getBoundingClientRect().width);
  }, [re, Te, le]);
  const [zn, sr] = ie(!1);
  ue(() => {
    re && sr(!0);
  }, [re]);
  const L = Io({
    visible: re,
    morph: V,
    anchor: () => {
      var b;
      return ((b = (le == null ? void 0 : le.current) ?? ze.current) == null ? void 0 : b.getBoundingClientRect()) ?? null;
    },
    ref: Nt,
    cloneOnUnmount: !0,
    onClosed: () => sr(!1)
  });
  ue(() => {
    var T;
    if (!zn) return;
    const b = (T = Nt.current) == null ? void 0 : T.querySelector("[data-search-scroller]");
    if (b)
      return Ds(b);
  }, [zn]);
  const be = (ae || []).map(
    (b) => typeof b.label == "function" ? b.label(ve) : b.label
  ), se = Ue(
    () => Zg({
      items: n,
      groups: e,
      /* show-all mode: the query only moves the highlight, every option stays
         in the list (the old I/E + D/N autocomplete contract). */
      query: I ? "" : ve,
      browseGroups: g || y || v,
      browseAll: S,
      expandedGroups: _,
      emptyActionLabels: be
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [n, e, ve, I, g, y, v, S, _, be.join("\0")]
  ), He = Ue(
    () => (j || []).map((b, T) => ({
      kind: "action",
      label: typeof b.label == "function" ? b.label(ve) : b.label,
      actionIndex: T,
      source: "leading"
    })),
    [j, ve]
  ), _e = Ue(
    () => (ce || []).map((b, T) => ({
      kind: "action",
      label: typeof b.label == "function" ? b.label(ve) : b.label,
      actionIndex: T,
      source: "footer"
    })),
    [ce, ve]
  ), Xe = se.some((b) => b.kind === "empty"), xt = He.length > 0 && !(J && Xe), qe = xt ? He.length : 0, Ve = Ue(
    () => [...xt ? He : [], ...se, ..._e],
    [xt, He, se, _e]
  ), jt = !!f || v && !ve.trim(), wt = Ue(
    () => Ve.map((b, T) => ({ row: b, index: T })).filter((b) => !(b.row.kind === "empty" || b.row.kind === "item" && b.row.hidden || b.row.kind === "group" && !jt)),
    [Ve, jt]
  ), qn = (v || y) && !ve.trim(), Wt = re && Le >= 0 && wt.some((b) => b.index === Le) ? `${Se}-opt-${Le}` : void 0, ut = !!$, Vn = Ue(
    () => n.filter((b) => b.checkable !== !1).map((b) => b.id),
    [n]
  ), vn = Ue(() => ve.trim() ? xu(n, e, ve).hits.filter((b) => b.item.checkable !== !1).map((b) => b.item.id) : Vn, [n, e, ve, Vn]), ar = Ue(() => new Set(vn), [vn]), Ut = Ue(() => {
    const b = new Set(($ == null ? void 0 : $.disabledIds) ?? []);
    for (const T of n) T.disabled && b.add(T.id);
    return Array.from(b);
  }, [n, $ == null ? void 0 : $.disabledIds]), lt = Kl({
    mode: ($ == null ? void 0 : $.mode) ?? "draft",
    selectedIds: ($ == null ? void 0 : $.selectedIds) ?? _l,
    itemIds: Vn,
    visibleIds: vn,
    max: $ == null ? void 0 : $.max,
    disabledIds: Ut,
    indicator: $ == null ? void 0 : $.indicator,
    onCommit: $ == null ? void 0 : $.onCommit,
    onDraftChange: $ == null ? void 0 : $.onDraftChange,
    onToggle: $ == null ? void 0 : $.onToggle
  }), In = C(lt.reset);
  In.current = lt.reset;
  const Ho = typeof ($ == null ? void 0 : $.commitLabel) == "function" ? $.commitLabel(lt.count) : ($ == null ? void 0 : $.commitLabel) ?? `Select ${lt.count}`, [Gt, ci] = ie(null), an = C(null), ui = C(!0), bn = C(W);
  bn.current = W, ue(() => (ui.current = !0, () => {
    var b;
    ui.current = !1, an.current && (an.current = null, (b = bn.current) == null || b.call(bn, !1));
  }), []);
  const di = C(/* @__PURE__ */ new Map()), Tr = C(null), [ln, Ar] = ie({}), [On, fi] = ie(null), Rr = Ue(
    () => new Set(($ == null ? void 0 : $.disabledIds) ?? []),
    [$ == null ? void 0 : $.disabledIds]
  ), Fn = te((b) => !!b.disabled || ut && Rr.has(b.id), [ut, Rr]), En = te((b) => {
    if (!b || b.kind !== "item" || b.hidden) return null;
    const T = b.hit.item;
    if (!Ug(T) || Fn(T)) return null;
    const Y = Gg(T, P);
    return Y ? { item: T, action: Y } : null;
  }, [P, Fn]), Yn = Ue(() => {
    if (!P || Gt) return [];
    const b = [];
    return se.forEach((T, Y) => {
      const G = En(T);
      G && b.push({ item: G.item, rowIndex: qe + Y, action: G.action });
    }), b;
  }, [P, Gt, se, qe, En]), Ir = Ue(
    () => it ? Yn : Yn.filter((b) => b.rowIndex === Le),
    [Yn, Le]
  ), Un = te(() => {
    const b = Nt.current;
    if (!b) return;
    const T = b.getBoundingClientRect(), Y = b.querySelector("[data-search-scroller]"), G = (Y == null ? void 0 : Y.getBoundingClientRect()) ?? T;
    let he = G.top;
    for (const ht of b.querySelectorAll("[data-sticky-header]"))
      for (const kt of Array.from(ht.children)) {
        const Pt = kt.getBoundingClientRect();
        Pt.height > 0 && Pt.top <= G.top + 1 && Pt.bottom > he && Pt.bottom < G.bottom && (he = Math.min(Pt.bottom, G.bottom));
      }
    const Ae = {
      top: Math.round(Math.max(0, he - T.top)),
      right: Math.round(Math.max(0, T.right - G.right)),
      bottom: Math.round(Math.max(0, T.bottom - G.bottom)),
      left: Math.round(Math.max(0, G.left - T.left))
    };
    fi((ht) => JSON.stringify(ht) === JSON.stringify(Ae) ? ht : Ae);
    const ft = new Set(Ir.map((ht) => ht.item.id)), st = {};
    for (const ht of Yn) {
      if (!ft.has(ht.item.id)) continue;
      const kt = b.querySelector(`[data-search-row="${ht.rowIndex}"]`);
      if (!kt) continue;
      const Pt = kt.querySelector("[data-search-edit-slot]"), Ft = kt.getBoundingClientRect(), Kn = Pt ? Pt.getBoundingClientRect() : null, wn = Kn ?? {
        top: Ft.top + (Ft.height - at) / 2,
        bottom: Ft.top + (Ft.height + at) / 2,
        left: Ft.right - at - 4,
        width: at,
        height: at
      };
      wn.bottom <= he || wn.top >= G.bottom || (st[ht.item.id] = {
        top: Math.round(wn.top - T.top),
        left: Math.round(wn.left - T.left),
        width: Math.round(Kn ? wn.width : at),
        height: Math.round(Kn ? wn.height : at)
      });
    }
    Ar((ht) => JSON.stringify(ht) === JSON.stringify(st) ? ht : st);
  }, [Yn, Ir, at]);
  mt(() => {
    !re || Gt || !P || Un();
  }, [re, Gt, P, Un, se, _, Le, ve, yn.ready, yn.left, yn.top, n, lt.count]), ue(() => {
    var he, Ae;
    if (!re || Gt || !P) return;
    const b = (he = Nt.current) == null ? void 0 : he.querySelector("[data-search-scroller]");
    if (!b) return;
    let T = 0;
    const Y = () => {
      T || (T = requestAnimationFrame(() => {
        T = 0, Un();
      }));
    };
    b.addEventListener("scroll", Y, { passive: !0 }), window.addEventListener("resize", Y);
    let G = null;
    if (typeof ResizeObserver < "u") {
      G = new ResizeObserver(Y), G.observe(b);
      for (const ft of ((Ae = Nt.current) == null ? void 0 : Ae.querySelectorAll("[data-search-group-items]")) ?? [])
        G.observe(ft);
    }
    return () => {
      b.removeEventListener("scroll", Y), window.removeEventListener("resize", Y), G == null || G.disconnect(), T && cancelAnimationFrame(T);
    };
  }, [re, Gt, P, Un, _]);
  const Bn = te(() => {
    const b = (le == null ? void 0 : le.current) ?? ze.current;
    if (!b) return null;
    const T = [];
    nt.current && T.push(nt.current), T.push(...Array.from(b.querySelectorAll("[data-search-input], input, textarea, [data-search-trigger]")));
    for (const Y of T) {
      if (!Y.isConnected || Y.getAttribute("tabindex") === "-1" || Y.closest('[inert], [hidden], [aria-hidden="true"]')) continue;
      const G = Y.ownerDocument.defaultView;
      if (G) {
        const he = G.getComputedStyle(Y);
        if (he.display === "none" || he.visibility === "hidden") continue;
      }
      return Y;
    }
    return null;
  }, [le]), O = te(() => {
    var b;
    (b = Bn()) == null || b.focus({ preventScroll: !0 });
  }, [Bn]), X = te((b) => {
    var ft;
    if (an.current) return;
    const T = se.find((st) => st.kind === "item" && !st.hidden && st.hit.item.id === b), Y = En(T);
    if (!Y) return;
    const { item: G, action: he } = Y;
    an.current = b, ci(b), (ft = bn.current) == null || ft.call(bn, !0);
    let Ae;
    try {
      Ae = Promise.resolve(he.open());
    } catch {
      Ae = Promise.resolve("unavailable");
    }
    Ae.catch(() => "unavailable").then(() => {
      var Ft, Kn, wn;
      if (!ui.current) return;
      an.current = null, ci(null), (Ft = bn.current) == null || Ft.call(bn, !1);
      const st = ((Kn = (le == null ? void 0 : le.current) ?? ze.current) == null ? void 0 : Kn.ownerDocument) ?? document, ht = st.activeElement, kt = ht instanceof Element ? ht : null;
      (!kt || kt === st.body || kt === st.documentElement || !!((wn = kt.closest) != null && wn.call(kt, '[role="dialog"], [data-search-panel], [data-search-edit-layer]'))) && O();
    });
  }, [se, En, O, le]), ke = te((b) => {
    const T = di.current.get(b);
    return !T || !T.isConnected ? !1 : (T.focus({ preventScroll: !0 }), !0);
  }, []), Qe = te(() => {
    O();
  }, [O]), Ze = te((b) => {
    if (K) {
      K(b);
      return;
    }
    const T = Bn();
    if (T) {
      const Y = ki(T), G = b ? Y.prev[0] : Y.next[0];
      G ? G.focus() : T.blur();
    }
  }, [K, Bn]), Oe = te((b = !0) => {
    var T;
    an.current || (Z(!1), t === "expandable" && ((T = nt.current) == null || T.blur(), Ie(!1), b && requestAnimationFrame(() => {
      vu(ze.current) && bu(ze.current, sn.current);
    })), z || $e(""), Pe(0), me(y ? Ye : /* @__PURE__ */ new Set()), h == null || h());
  }, [t, h, $e, y, Ye, z, Z]);
  ue(() => {
    if (ve.trim() || !y) {
      me((b) => b.size ? /* @__PURE__ */ new Set() : b);
      return;
    }
    me((b) => b.size === Ye.size && [...Ye].every((T) => b.has(T)) ? b : Ye);
  }, [ve, y, Ye]);
  const Mt = C(!1), ct = C(!1);
  mt(() => {
    if (!re) {
      Mt.current = !1, ct.current = !1, Be(!1), y || me((he) => he.size ? /* @__PURE__ */ new Set() : he);
      return;
    }
    if (Mt.current || !v || ve.trim()) return;
    const b = k ? [k] : [...($ == null ? void 0 : $.selectedIds) ?? []], T = new Set(b), Y = T.size ? e.filter((he) => n.some((Ae) => Ae.group === he.key && T.has(Ae.id))).map((he) => he.key) : [];
    if (Y.length === 0) {
      Mt.current = !0;
      return;
    }
    const G = x === "single" ? Y.slice(0, 1) : Y;
    if (!G.every((he) => _.has(he))) {
      ct.current = !0, Be(!0), me(new Set(G));
      return;
    }
    if (fe && k) {
      const he = Ve.findIndex((Ae) => Ae.kind === "item" && Ae.hit.item.id === k);
      he >= 0 && Pe(he);
    }
    Mt.current = !0;
  }, [re, v, ve, e, n, k, $ == null ? void 0 : $.selectedIds, x, _, Ve, fe, Pe, y]);
  const _t = te((b) => {
    me((T) => {
      const Y = new Set(T);
      return Y.has(b) ? Y.delete(b) : (x === "single" && Y.clear(), Y.add(b)), Y;
    });
  }, [x]), Lt = te(() => {
    var T;
    if (re) {
      (T = nt.current) == null || T.focus();
      return;
    }
    if (In.current(), t === "expandable" && !Te) {
      const Y = ze.current;
      if (Y) {
        const G = Y.style.transition, he = Y.style.width;
        Y.style.transition = "none", Y.style.width = `${F}px`;
        const Ae = Y.getBoundingClientRect();
        Vt.current = { left: Ae.left, top: Ae.top, width: Ae.width, height: Ae.height }, Y.style.width = he, Y.offsetWidth, Y.style.transition = G, window.clearTimeout(Yt.current), Yt.current = window.setTimeout(() => {
          Vt.current = null;
        }, Qt + 80);
      }
    }
    Ie(!0), Z(!0);
    const b = k ? se.findIndex((Y) => Y.kind === "item" && Y.hit.item.id === k) : -1;
    Pe(b >= 0 ? qe + b : fe ? qe : -1);
  }, [re, t, Te, F, qe, se, k, fe]);
  ue(() => () => {
    window.clearTimeout(Yt.current), Vt.current = null;
  }, []), ue(() => {
    re || (Ee.current = null), We.current = null;
  }, [re, ve]), mt(() => {
    var b;
    t !== "expandable" || !Te || !re || !N || (b = nt.current) == null || b.focus({ preventScroll: !0 });
  }, [t, Te, re, N]);
  const pn = C(Oe);
  pn.current = Oe;
  const Dr = re && !Ce && (t === "inline" || Te);
  ue(() => {
    var G;
    if (!Dr) return;
    const b = ((G = ze.current) == null ? void 0 : G.ownerDocument) ?? document, T = b.defaultView;
    if (!T) return;
    const Y = (he) => {
      if (he.key !== "Escape" || he.defaultPrevented || an.current) return;
      const Ae = he.target, ft = b.activeElement, st = (kt) => {
        var Pt, Ft;
        return !!kt && (kt instanceof Element || kt.nodeType === 1) && (((Pt = kt.closest) == null ? void 0 : Pt.call(kt, "[data-search-edit]")) || ((Ft = Tr.current) == null ? void 0 : Ft.contains(kt)));
      };
      if (st(ft) || st(Ae)) return;
      const ht = (kt) => {
        var Pt, Ft;
        return !!kt && (((Pt = ze.current) == null ? void 0 : Pt.contains(kt)) || ((Ft = Nt.current) == null ? void 0 : Ft.contains(kt)));
      };
      !ht(ft) && !ht(Ae) || (he.preventDefault(), he.stopImmediatePropagation(), pn.current());
    };
    return T.addEventListener("keydown", Y, !0), () => T.removeEventListener("keydown", Y, !0);
  }, [Dr]), ue(() => {
    var Y;
    if (!re) return;
    const b = ((Y = ze.current) == null ? void 0 : Y.ownerDocument) ?? B;
    if (!b) return;
    const T = (G) => {
      var Ae, ft, st, ht;
      if (an.current) return;
      const he = ((Ae = G.composedPath) == null ? void 0 : Ae.call(G)[0]) ?? G.target;
      !he || typeof he.nodeType != "number" || (ft = ze.current) != null && ft.contains(he) || (st = Nt.current) != null && st.contains(he) || (ht = le == null ? void 0 : le.current) != null && ht.contains(he) || Oe(!1);
    };
    return b.addEventListener("pointerdown", T, !0), () => b.removeEventListener("pointerdown", T, !0);
  }, [re, Oe, B, le]);
  const xn = te((b) => {
    var T;
    if (!an.current && !(b.kind === "item" && Fn(b.hit.item))) {
      if (b.kind === "item" ? Ee.current = b.hit.item.id : (b.kind === "group" || b.kind === "action") && (Ee.current = null), b.kind === "group") {
        if (ut) {
          const Y = (T = $ == null ? void 0 : $.groupToken) == null ? void 0 : T.call($, b.group.key);
          if (Y) {
            lt.canToggle(Y) && lt.toggle(Y);
            return;
          }
          const G = n.filter((he) => he.group === b.group.key && he.checkable !== !1 && ar.has(he.id) && !lt.isDisabled(he.id)).map((he) => he.id);
          G.length && lt.toggleGroup(G);
          return;
        }
        f ? (f(b.group), m && Oe()) : jt && _t(b.group.key);
        return;
      }
      if (b.kind === "item") {
        if (ut) {
          if (lt.canToggle(b.hit.item.id)) {
            const Y = wt.findIndex((he) => he.row === b), G = (he) => {
              const Ae = wt[he];
              return (Ae == null ? void 0 : Ae.row.kind) === "item" ? Ae.row.hit.item.id : null;
            };
            We.current = Y < 0 ? null : { up: G(Y - 1), down: G(Y + 1) }, lt.toggle(b.hit.item.id), Pe(-1, "keyboard");
          }
          return;
        }
        d(b.hit.item), m && Oe();
        return;
      }
      if (b.kind === "action") {
        const Y = b.source === "leading" ? j : b.source === "footer" ? ce : ae, G = Y == null ? void 0 : Y[b.actionIndex];
        G && G.onClick(ve), m && Oe();
      }
    }
  }, [Oe, m, ae, ce, jt, Fn, n, j, $, ut, wt, d, f, ve, lt, Pe, _t, ar]), hi = (b) => {
    if (wt.length === 0) return;
    const T = We.current, Y = b === 1 ? T == null ? void 0 : T.down : T == null ? void 0 : T.up;
    if (Y != null) {
      const ft = wt.find(
        (st) => st.row.kind === "item" && st.row.hit.item.id === Y
      );
      if (ft) {
        We.current = null, Pe(ft.index);
        return;
      }
    }
    let G = Le;
    if (G < 0 && Ee.current) {
      const ft = wt.find(
        (st) => st.row.kind === "item" && st.row.hit.item.id === Ee.current
      );
      ft && (G = ft.index);
    }
    const he = wt.findIndex((ft) => ft.index === G), Ae = he < 0 ? 0 : (he + b + wt.length) % wt.length;
    Pe(wt[Ae].index);
  };
  Ns(ye, () => ({
    moveHighlight: hi,
    activateHighlighted: () => {
      if (H.current) return !1;
      const b = Le >= 0 ? Ve[Le] : void 0;
      return b ? (xn(b), Pe(-1, "keyboard"), !0) : !1;
    },
    close: Oe,
    selectAll: () => {
      ut && lt.setAll(!0);
    },
    setSelection: (b) => {
      lt.reset(b);
    },
    editHighlighted: () => {
      if (an.current) return !1;
      const b = En(Le >= 0 ? Ve[Le] : void 0);
      return b ? (X(b.item.id), !0) : !1;
    },
    focusEditHighlighted: () => {
      const b = En(Le >= 0 ? Ve[Le] : void 0);
      return b ? ke(b.item.id) : !1;
    },
    isEditing: () => !!an.current
  }), [Ve, Le, xn, Oe, En, X, ke]);
  const aa = (b) => {
    if (!an.current) {
      if (P && b.key === "F2" && re) {
        if (tn(b)) return;
        b.preventDefault(), b.stopPropagation();
        const T = En(Le >= 0 ? Ve[Le] : void 0);
        T && ke(T.item.id);
        return;
      }
      if (P && b.key === "Enter" && b.altKey && re) {
        if (tn(b)) return;
        b.preventDefault(), b.stopPropagation();
        const T = En(Le >= 0 ? Ve[Le] : void 0);
        T && X(T.item.id);
        return;
      }
      if (ut && (b.metaKey || b.ctrlKey) && b.key.toLowerCase() === "a") {
        b.preventDefault(), b.stopPropagation(), lt.setAll(!0);
        return;
      }
      if (b.key === "ArrowDown")
        b.preventDefault(), re ? hi(1) : Lt();
      else if (b.key === "ArrowUp")
        b.preventDefault(), hi(-1);
      else if ((b.key === "ArrowRight" || b.key === "ArrowLeft") && v && re && !ve.trim()) {
        const T = Ve[Le];
        if ((T == null ? void 0 : T.kind) === "group") {
          const Y = _.has(T.group.key);
          (b.key === "ArrowRight" || Y) && (b.preventDefault(), _t(T.group.key));
        } else if ((T == null ? void 0 : T.kind) === "item" && b.key === "ArrowLeft" && T.hit.item.group) {
          b.preventDefault();
          const Y = T.hit.item.group;
          _.has(Y) && _t(Y);
          const G = Ve.findIndex((he) => he.kind === "group" && he.group.key === Y);
          G >= 0 && Pe(G);
        }
      } else if (b.key === "Enter") {
        if (b.preventDefault(), tn(b)) return;
        const T = Ve[Le] ?? Ve[0];
        T && xn(T);
      } else b.key === "Escape" && (b.preventDefault(), Oe());
    }
  }, la = (b) => {
    an.current || t === "expandable" && !Te || ($e(b), re || Z(!0));
  };
  ue(() => {
    if (I) {
      const T = ve.trim().toLowerCase();
      if (!T) {
        const G = k ? se.findIndex((he) => he.kind === "item" && he.hit.item.id === k) : -1;
        Pe(G >= 0 ? qe + G : -1);
        return;
      }
      const Y = se.findIndex((G) => G.kind === "item" && G.hit.item.label.toLowerCase().includes(T));
      Pe(Y >= 0 ? qe + Y : -1);
      return;
    }
    if (z) {
      const T = ve.trim().toLowerCase();
      if (!!T && n.some((G) => G.id.toLowerCase() === T || G.label.toLowerCase() === T)) {
        Pe(-1);
        return;
      }
      if (!ut) {
        const G = se.findIndex((he) => he.kind === "item" && he.hit.item.tone !== "create");
        if (G >= 0) {
          Pe(qe + G);
          return;
        }
      }
    }
    const b = se.findIndex((T) => T.kind === "item");
    Pe(b >= 0 ? qe + b : qe);
  }, [ve]), ue(() => {
    if (!re || ve.trim()) return;
    const b = k ? se.findIndex((T) => T.kind === "item" && T.hit.item.id === k) : -1;
    Pe(b >= 0 ? qe + b : fe ? qe : -1);
  }, [re]), mt(() => {
    re && In.current();
  }, [re]);
  const ca = (b) => /* @__PURE__ */ A("span", { className: "absolute right-1 top-1/2 -translate-y-1/2 flex items-center gap-0.5", children: [
    Re == null ? void 0 : Re.map((T) => /* @__PURE__ */ p(
      "button",
      {
        type: "button",
        "aria-label": T.label,
        title: T.label,
        tabIndex: Te ? 0 : -1,
        onMouseDown: (Y) => Y.preventDefault(),
        onClick: () => {
          T.onClick(ve, { close: Oe }), T.keepOpen || Oe();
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
    ve && /* @__PURE__ */ p(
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
  ] }), ua = i === void 0 ? /* @__PURE__ */ p(wi, { className: "w-3.5 h-3.5" }) : i, da = o === void 0 ? ua : o, _i = da ? /* @__PURE__ */ p(
    "span",
    {
      "data-search-field-icon": !0,
      className: "ui-icon absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none flex items-center justify-center [&>svg]:w-full [&>svg]:h-full",
      style: { width: pt.icon, height: pt.icon },
      children: da
    }
  ) : null, Bu = /* @__PURE__ */ A("div", { className: "relative w-full", children: [
    _i,
    /* @__PURE__ */ p(
      "input",
      {
        ref: nt,
        value: ve,
        "data-search-input": !0,
        role: "combobox",
        "aria-expanded": re && !Gt,
        "aria-controls": `${Se}-listbox`,
        "aria-activedescendant": Gt ? void 0 : Wt,
        "aria-autocomplete": "list",
        "aria-keyshortcuts": P ? "Alt+Enter F2" : void 0,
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
        className: `${rr("sm")} w-full ${_i ? "pl-8" : ""}`
      }
    ),
    ca(() => {
      $e(""), re || Lt();
    })
  ] }), Ku = /* @__PURE__ */ A("div", { className: "absolute inset-0", children: [
    _i,
    /* @__PURE__ */ p(
      "input",
      {
        ref: nt,
        value: ve,
        "data-search-input": !0,
        role: "combobox",
        "aria-expanded": re && !Gt,
        "aria-controls": `${Se}-listbox`,
        "aria-activedescendant": Gt ? void 0 : Wt,
        "aria-autocomplete": "list",
        "aria-keyshortcuts": P ? "Alt+Enter F2" : void 0,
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
        className: `${rr("sm")} h-full w-full ${_i ? "pl-8" : ""}`
      }
    ),
    ca(() => {
      $e(""), !re && Te && Lt();
    })
  ] });
  ue(() => {
    if (!re || H.current) return;
    const b = Nt.current;
    Wn(
      b == null ? void 0 : b.querySelector(`[data-search-row="${Le}"]`),
      "nearest",
      (b == null ? void 0 : b.querySelector("[data-search-scroller]")) ?? null
    );
  }, [re, Le]);
  const _o = C(se);
  _o.current = se;
  const fa = C(k);
  fa.current = k;
  const ha = C($ == null ? void 0 : $.selectedIds);
  ha.current = $ == null ? void 0 : $.selectedIds, mt(() => {
    if (!re || !ct.current || !Ge) return;
    const b = Nt.current;
    if (!b) return;
    const T = k ? [k] : [...($ == null ? void 0 : $.selectedIds) ?? []];
    if (!T.length) {
      ct.current = !1;
      return;
    }
    const Y = new Set(T), G = se.findIndex((Ae) => Ae.kind === "item" && Y.has(Ae.hit.item.id));
    if (G < 0) {
      ct.current = !1;
      return;
    }
    const he = b.querySelector(`[data-search-row="${qe + G}"]`);
    he && (Wn(he, "center", b.querySelector("[data-search-scroller]") ?? null), ct.current = !1);
  }, [re, _, se, k, $ == null ? void 0 : $.selectedIds, Ge, qe]), mt(() => {
    Ge && Be(!1);
  }, [Ge]);
  const pa = Fl({
    open: re,
    block: "center",
    ready: yn.ready,
    scroller: () => {
      var b;
      return ((b = Nt.current) == null ? void 0 : b.querySelector("[data-search-scroller]")) ?? null;
    },
    row: () => {
      var Y;
      let b = -1;
      const T = fa.current;
      if (T)
        b = _o.current.findIndex((G) => G.kind === "item" && G.hit.item.id === T);
      else {
        const G = ha.current;
        if (G && G.length) {
          const he = new Set(G);
          b = _o.current.findIndex((Ae) => Ae.kind === "item" && he.has(Ae.hit.item.id));
        }
      }
      return b < 0 ? null : ((Y = Nt.current) == null ? void 0 : Y.querySelector(`[data-search-row="${b}"]`)) ?? null;
    }
  }), jo = (b, T, Y = !1) => {
    const G = Le === T, he = !ut && k !== void 0 && b.hit.item.id === k, Ae = ut ? lt.isSelected(b.hit.item.id) : he, ft = Fn(b.hit.item), st = ut && !lt.canToggle(b.hit.item.id), ht = b.hit.item.tone === "create" ? D === "light" ? { background: G ? "#d1fae5" : "#ecfdf5", color: G ? "#065f46" : "#047857" } : { background: G ? "rgba(6, 95, 70, 0.7)" : "rgba(6, 78, 59, 0.4)", color: G ? "#d1fae5" : "#6ee7b7" } : void 0, Pt = !!P && b.hit.item.tone !== "create" && b.hit.item.checkable !== !1 && !ft ? /* @__PURE__ */ p(
      "span",
      {
        "data-search-edit-slot": !0,
        "aria-hidden": "true",
        className: "pointer-events-none inline-flex shrink-0",
        style: { width: at, height: at }
      }
    ) : void 0;
    return /* @__PURE__ */ A(
      "button",
      {
        type: "button",
        role: "option",
        id: `${Se}-opt-${T}`,
        "aria-selected": Ae,
        "aria-disabled": ft || st ? !0 : void 0,
        tabIndex: -1,
        "data-search-item": b.hit.item.id,
        "data-search-row": T,
        "data-search-create": b.hit.item.tone === "create" ? "" : void 0,
        onMouseDown: (Ft) => Ft.preventDefault(),
        onPointerMove: (Ft) => Ct(T, Ft),
        onClick: () => xn(b),
        style: { ...ot, ...Y ? Je : null, ...b.hit.item.rowStyle, ...ht },
        className: `w-full text-left rounded flex items-center gap-2 outline-none cursor-pointer select-none ${Ne.itemDefault} ${b.hit.item.rowClassName ?? ""} ${he ? "ui-item-selected" : ""} ${G ? "ui-item-highlighted" : ""} ${ft ? "opacity-30 pointer-events-none" : st ? "opacity-50" : ""}`,
        children: [
          ut && b.hit.item.checkable !== !1 && /* @__PURE__ */ p(yo, { checked: Ae, disabled: ft || st, indicator: $ == null ? void 0 : $.indicator }),
          we ? /* @__PURE__ */ A(Et, { children: [
            /* @__PURE__ */ p("span", { className: "flex min-w-0 flex-1 items-center gap-2", children: we(b.hit.item, { checked: Ae, disabled: ft }) }),
            Pt
          ] }) : /* @__PURE__ */ A(Et, { children: [
            b.hit.item.icon && /* @__PURE__ */ p("span", { className: `${Ne.icon} shrink-0`, children: b.hit.item.icon }),
            /* @__PURE__ */ p("span", { className: "flex-1 truncate", children: b.hit.item.label }),
            Pt,
            (b.hit.detail || b.hit.item.detail) && /* @__PURE__ */ p("span", { className: "shrink-0 max-w-[55%] truncate text-[10px] text-zinc-400", children: b.hit.detail || b.hit.item.detail }),
            he && /* @__PURE__ */ p(Sr, { className: "ui-icon w-3.5 h-3.5 shrink-0", "aria-hidden": !0 })
          ] })
        ]
      },
      `item:${b.hit.item.id}`
    );
  }, Hu = (b, T) => {
    var ga;
    const Y = _.has(b.group.key), G = v && !ve.trim(), he = jt, Ae = he && Le === T, ft = ut ? n.filter((Tt) => Tt.group === b.group.key && ar.has(Tt.id) && Tt.checkable !== !1) : [], st = ft.filter((Tt) => !lt.isDisabled(Tt.id)).map((Tt) => Tt.id), ht = ut ? (ga = $ == null ? void 0 : $.groupToken) == null ? void 0 : ga.call($, b.group.key) : void 0, kt = !!ht && lt.isSelected(ht), Pt = kt ? "all" : st.length > 0 ? lt.groupState(st) : "none", Ft = kt ? ft.length : ft.reduce((Tt, ju) => Tt + (lt.isSelected(ju.id) ? 1 : 0), 0), Kn = ut && /* @__PURE__ */ p(
      "button",
      {
        type: "button",
        tabIndex: -1,
        "aria-label": `Select all ${b.group.label}`,
        onMouseDown: (Tt) => Tt.preventDefault(),
        onClick: (Tt) => {
          Tt.stopPropagation(), ht ? lt.toggle(ht) : st.length && lt.toggleGroup(st);
        },
        className: `shrink-0 flex items-center justify-center rounded ${ht || st.length ? "cursor-pointer" : "cursor-not-allowed"}`,
        children: /* @__PURE__ */ p(
          yo,
          {
            checked: Pt === "all",
            indeterminate: Pt === "some",
            disabled: !ht && st.length === 0,
            indicator: $ == null ? void 0 : $.indicator
          }
        )
      }
    ), wn = ut ? /* @__PURE__ */ A("span", { className: `shrink-0 tabular-nums text-[10px] ${he ? "text-[color:var(--ui-text-faint)]" : "opacity-70"}`, children: [
      Ft,
      "/",
      ft.length
    ] }) : b.group.count !== void 0 && /* @__PURE__ */ p("span", { className: `shrink-0 tabular-nums ${he ? "text-[10px] text-[color:var(--ui-text-faint)]" : "opacity-70"}`, children: b.group.count });
    return he ? /* @__PURE__ */ p("div", { "data-sticky-header": !0, children: /* @__PURE__ */ A(
      "div",
      {
        role: "option",
        id: `${Se}-opt-${T}`,
        "aria-selected": !1,
        "aria-expanded": G ? Y : void 0,
        "data-search-group": b.group.key,
        "data-search-row": T,
        onMouseDown: (Tt) => Tt.preventDefault(),
        onPointerMove: (Tt) => Ct(T, Tt),
        onClick: () => {
          G && _t(b.group.key);
        },
        style: ot,
        className: `w-full rounded flex items-center gap-1 outline-none select-none font-medium ${Ne.itemDefault} ${Ae ? "ui-item-highlighted" : ""}`,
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
                b.group.icon && /* @__PURE__ */ p("span", { className: `${Ne.icon} shrink-0`, children: b.group.icon }),
                /* @__PURE__ */ p("span", { className: "truncate", children: b.group.label })
              ]
            }
          ),
          /* @__PURE__ */ p("span", { className: "min-w-0 flex-1" }),
          wn,
          G && /* @__PURE__ */ p(
            "button",
            {
              type: "button",
              tabIndex: -1,
              "aria-label": `${Y ? "Collapse" : "Expand"} ${b.group.label}`,
              "aria-expanded": Y,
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
                  className: `transition-transform duration-200 ${Y ? "rotate-180" : ""}`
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
        style: rt,
        className: "w-full flex items-center gap-2 select-none font-semibold uppercase tracking-wider ui-label",
        children: [
          Kn,
          b.group.icon && /* @__PURE__ */ p("span", { className: `${Ne.icon} shrink-0`, children: b.group.icon }),
          /* @__PURE__ */ p("span", { className: "flex-1 truncate", children: b.group.label }),
          wn
        ]
      }
    ) }, `group:${b.group.key}`);
  }, Wo = (b, T) => {
    var he;
    const Y = Le === T, G = b.source === "leading" ? j : b.source === "footer" ? ce : ae;
    return /* @__PURE__ */ A(
      "button",
      {
        type: "button",
        role: "option",
        id: `${Se}-opt-${T}`,
        "aria-selected": !1,
        tabIndex: -1,
        "data-search-action": b.source || "empty",
        "data-search-row": T,
        onMouseDown: (Ae) => Ae.preventDefault(),
        onPointerMove: (Ae) => Ct(T, Ae),
        onClick: () => xn(b),
        style: ot,
        className: `w-full text-left rounded flex items-center gap-2 outline-none cursor-pointer select-none ${Ne.itemDefault} ${Y ? "ui-item-highlighted" : ""}`,
        children: [
          /* @__PURE__ */ p("span", { className: `${Ne.icon} shrink-0`, children: ((he = G == null ? void 0 : G[b.actionIndex]) == null ? void 0 : he.icon) || /* @__PURE__ */ p(Eo, { className: "w-3.5 h-3.5" }) }),
          /* @__PURE__ */ p("span", { className: "flex-1 truncate", children: b.label })
        ]
      },
      `${b.source || "empty"}:${b.actionIndex}`
    );
  }, _u = () => /* @__PURE__ */ p("div", { className: "px-3 py-3 text-center", "data-search-empty": !0, children: oe ? oe({ query: ve, close: Oe }) : /* @__PURE__ */ A(Et, { children: [
    /* @__PURE__ */ p("div", { className: "mx-auto mb-1.5 flex h-7 w-7 items-center justify-center rounded-full bg-zinc-100 text-zinc-400", children: /* @__PURE__ */ p(wi, { className: "w-3.5 h-3.5" }) }),
    /* @__PURE__ */ p("div", { className: "text-xs font-medium text-zinc-500", children: q || `No matches for “${ve.trim()}”` }),
    /* @__PURE__ */ p("div", { className: "mt-0.5 text-[10px] text-zinc-400", children: U || "Try a name, phone number, board ID or category." })
  ] }) }, "__empty"), ji = [];
  for (let b = 0; b < se.length; b++) {
    const T = se[b];
    if (T.kind === "group") {
      const Y = [];
      let G = b + 1;
      for (; G < se.length && se[G].kind === "item" && se[G].hit.item.group === T.group.key; )
        Y.push({ row: se[G], index: G }), G++;
      ji.push({ group: T, index: b, items: Y }), b = G - 1;
    } else T.kind === "item" ? ji.push({ row: T, index: b }) : ji.push({ row: T, index: b });
  }
  const ma = P && !Gt && Yn.length > 0, qo = re || zn ? To(
    /* @__PURE__ */ A(
      "div",
      {
        ref: L,
        id: `${Se}-panel`,
        "data-search-panel": !0,
        "data-theme": D,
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
          H.current && Pe(-1, "pointer");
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
              id: `${Se}-listbox`,
              role: "listbox",
              "aria-label": l,
              "aria-multiselectable": ut ? !0 : void 0,
              className: "flex min-h-0 flex-1 flex-col overflow-hidden",
              children: [
                xt && /* @__PURE__ */ A("div", { className: "shrink-0 pb-1", children: [
                  He.map((b, T) => Wo(b, T)),
                  se.length > 0 && /* @__PURE__ */ p("div", { className: Ne.separator })
                ] }),
                /* @__PURE__ */ A("div", { "data-search-scroller": !0, className: "overflow-y-auto scrollbar-custom flex flex-col min-h-0", children: [
                  se.length === 0 && /* @__PURE__ */ p("div", { className: "px-3 py-3 text-xs text-zinc-400", "data-search-empty": !0, children: oe ? oe({ query: ve, close: Oe }) : /* @__PURE__ */ p(Et, { children: "Type to search…" }) }),
                  ji.map((b) => {
                    if (b.group) {
                      const G = _.has(b.group.group.key), he = b.items || [];
                      return /* @__PURE__ */ A(St.Fragment, { children: [
                        Hu(b.group, qe + b.index),
                        qn && /* @__PURE__ */ p(
                          "div",
                          {
                            "data-search-group-items": b.group.group.key,
                            "aria-hidden": !G,
                            className: "motion-reduce:transition-none",
                            style: {
                              display: "grid",
                              gridTemplateRows: G ? "1fr" : "0fr",
                              opacity: G ? 1 : 0,
                              transition: Ge ? "none" : "grid-template-rows 220ms cubic-bezier(0.32, 0.72, 0, 1), opacity 150ms ease"
                            },
                            children: /* @__PURE__ */ p("div", { className: "overflow-hidden flex flex-col", children: he.map((Ae) => jo(Ae.row, qe + Ae.index, !0)) })
                          }
                        ),
                        !qn && he.map((Ae) => jo(Ae.row, qe + Ae.index, !0))
                      ] }, `group:${b.group.group.key}`);
                    }
                    const T = b.row, Y = qe + b.index;
                    return T.kind === "empty" ? _u() : T.kind === "action" ? Wo(T, Y) : T.kind === "item" ? jo(T, Y) : null;
                  })
                ] }),
                _e.length > 0 && /* @__PURE__ */ A("div", { className: "shrink-0", children: [
                  /* @__PURE__ */ p("div", { className: Ne.separator }),
                  _e.map((b, T) => Wo(b, qe + se.length + T))
                ] }),
                ut && ($ == null ? void 0 : $.footer) !== !1 && /* @__PURE__ */ p(
                  ql,
                  {
                    count: lt.count,
                    max: $ == null ? void 0 : $.max,
                    hiddenCount: ($ == null ? void 0 : $.hiddenNote) === !1 ? 0 : lt.hiddenCount,
                    clear: ($ == null ? void 0 : $.clear) !== !1,
                    theme: D,
                    onClear: lt.clear,
                    hero: ($ == null ? void 0 : $.mode) === "live" ? void 0 : {
                      label: Ho,
                      onClick: () => {
                        lt.commit(), Oe();
                      },
                      disabled: lt.count === 0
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
                const Y = ln[b.id];
                return Y ? /* @__PURE__ */ p(
                  ey,
                  {
                    itemId: b.id,
                    label: T.label,
                    box: at,
                    iconSize: $t,
                    tabIndex: it ? 0 : -1,
                    buttonRef: (G) => {
                      G ? di.current.set(b.id, G) : di.current.delete(b.id);
                    },
                    style: { position: "absolute", top: Y.top, left: Y.left, width: Math.max(Y.width, at), height: Math.max(Y.height, at) },
                    onActivate: () => X(b.id),
                    onEscape: Qe,
                    onTab: Ze
                  },
                  b.id
                ) : null;
              })
            }
          )
        ]
      }
    ),
    ge ?? ne ?? (B == null ? void 0 : B.body) ?? document.body
  ) : null;
  return Ce ? /* @__PURE__ */ A(Et, { children: [
    /* @__PURE__ */ p("div", { ref: ze, "data-search-menu": !0, "data-mode": "hidden", className: "hidden", "aria-hidden": !0 }),
    qo
  ] }) : t === "inline" ? /* @__PURE__ */ A("div", { ref: ze, "data-search-menu": !0, "data-mode": t, className: "relative inline-flex", style: { width: "100%" }, children: [
    Bu,
    qo
  ] }) : /* @__PURE__ */ p(
    na,
    {
      expanded: Te,
      collapsedWidth: M,
      expandedWidth: F,
      rootRef: ze,
      "data-search-menu": !0,
      "data-mode": t,
      trigger: xe ? xe({ open: re, expanded: Te, toggle: Lt }) : /* @__PURE__ */ p(
        zt,
        {
          ref: sn,
          type: "button",
          variant: s,
          size: "minimal",
          theme: D === "dark" ? "dark" : "light",
          icon: ua,
          onClick: Lt,
          className: `w-full justify-start ${Te ? "pointer-events-none" : ""} ${a ?? ""}`,
          tabIndex: Te ? -1 : 0,
          "data-search-trigger": !0,
          children: /* @__PURE__ */ p("span", { className: "min-w-0 truncate", children: r })
        }
      ),
      field: /* @__PURE__ */ A(Et, { children: [
        Ku,
        qo
      ] })
    }
  );
}
function tr(n, e = "id") {
  return e === "label" ? n.label : n.id;
}
function ku(n, e, t = "id") {
  const r = e.find((i) => tr(i, t) === n);
  return (r == null ? void 0 : r.label) || n;
}
function ty(n) {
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
  for (const o of ty(n)) {
    const s = hr(o, e, t);
    !s || r.has(s) || (r.add(s), i.push(s));
  }
  return i;
}
function ny(n, e, t, r, i) {
  if (i) return rl(n, e, t);
  const o = new Set(e.map((a) => tr(a, t))), s = rl(n, e, t).filter((a) => o.has(a));
  return s.length === 0 && n.trim() !== "" ? [...r] : s;
}
function ry(n, e, t = "id") {
  const r = n.split(",").map((a) => a.trim()).filter(Boolean), i = n.trimEnd().endsWith(",") ? r : r.slice(0, -1), o = /* @__PURE__ */ new Set(), s = [];
  for (const a of i) {
    const l = hr(a, e, t);
    !l || o.has(l) || (o.add(l), s.push(l));
  }
  return s;
}
function iy(n, e, t, r) {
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
function oy(n, e, t = "id") {
  const r = n.trim();
  if (!r) return !0;
  const i = r.toLowerCase();
  return e.some((o) => tr(o, t).toLowerCase() === i || o.label.toLowerCase() === i);
}
function sy(n, e, t = "id") {
  const r = new Set(e.map((i) => tr(i, t)));
  return n.filter((i) => !r.has(i));
}
function il(n, e, t, r, i) {
  return i ? i([...n], [...e]) : r === "count" ? n.length ? `${n.length} selected` : "" : r === "chips" ? "" : n.map((o) => ku(o, e, t)).join(", ");
}
const ay = () => {
};
function gb({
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
  autoFocus: N = !1,
  defaultOpen: M = !1,
  selectAllOnOpen: F = !0,
  uppercase: E = !1,
  allowFreeText: w = !0,
  theme: I,
  className: R = "",
  style: D,
  panelWidth: V,
  panelMinWidth: q,
  initialQuery: U,
  keepAllRows: oe = !1,
  maxMenuHeight: ae,
  portalTarget: j,
  autoGrow: J = !1,
  skipComma: ce = !1,
  collapsedWidth: Re = 140,
  expandedWidth: $ = 280,
  createLabel: Fe,
  onCreateItem: De,
  onExit: Ce,
  onEscape: le,
  onTabExit: ge,
  loadItems: xe,
  emptyTitle: we,
  emptyHint: P,
  sortItems: W,
  max: K,
  disabledIds: fe,
  indicator: ye,
  browse: Ke,
  groupToken: Se
}) {
  const je = rn(), tt = I ?? (je == null ? void 0 : je.mode) ?? "light", ve = bt(), $e = te((O) => tr(O, i), [i]), z = Ue(() => t.map($e), [t, $e]), ee = Ue(() => new Map(t.map((O) => [$e(O), O])), [t, $e]), pe = te((O) => ku(O, t, i), [t, i]), re = Ue(() => new Set([...g ?? []].map((O) => O.toLowerCase())), [g]), [Z, Te] = ie(!1), [Ie, et] = ie(""), [Ye, _] = ie(() => U ?? ""), [me, Ge] = ie(Ye), [Be, Le] = ie(() => [...n]), [Zt, Ht] = ie(null), [H, Ee] = ie(!1), We = C(null), Pe = C(null), Ct = C(null), ze = C(null), nt = C(null), sn = C(n.join("\0")), Nt = C(!1), Vt = C(/* @__PURE__ */ new Set()), Yt = C(!1), B = C(!1), ne = C(!1), Ne = C(!1), ot = C(0), Je = C(""), rt = C([...n]), pt = n.join("\0"), gt = C(!1), at = C(null), $t = C(null), Ot = C(null), en = C(""), [yn, Mr] = ie(0), [or, Er] = ie(!1), zn = C(t);
  zn.current = t;
  const sr = C(me);
  sr.current = me;
  const L = !!f && i === "id", be = Ue(() => /* @__PURE__ */ new Set([
    ...fe ?? [],
    ...t.filter((O) => O.disabled).map((O) => $e(O))
  ]), [fe, t, $e]), se = te((O, X) => {
    const ke = new Set(X), Qe = [], Ze = /* @__PURE__ */ new Set();
    for (const ct of O)
      !ct || Ze.has(ct) || (Ze.add(ct), Qe.push(ct));
    let Oe = K === void 0 ? 1 / 0 : Math.max(0, K - Qe.filter((ct) => ke.has(ct)).length);
    const Mt = [];
    for (const ct of Qe) {
      if (ke.has(ct)) {
        Mt.push(ct);
        continue;
      }
      be.has(ct) || Oe <= 0 || (Oe -= 1, Mt.push(ct));
    }
    return Mt;
  }, [K, be]), He = te((O) => O ? n.includes(O) ? !0 : !(be.has(O) || K !== void 0 && n.length >= K) : !1, [n, be, K]), _e = Ue(
    () => il(n, t, i, a, l),
    [n, t, i, a, l]
  ), Xe = te((O) => {
    if (c) return c([...O], t);
    if (o === "single") return O[0] ? pe(O[0]) : "";
    const X = O.map(pe).join(", ");
    return ce ? X : O.length ? `${X}, ` : "";
  }, [c, t, o, pe, ce]), xt = te((O) => {
    if (O) {
      gt.current = !0;
      const X = Je.current;
      let ke = "";
      if (o === "multiple") {
        if ($t.current === X && Ot.current)
          ke = en.current.trim();
        else if (X.trim() && !X.trimEnd().endsWith(",")) {
          const Ze = ws(X), Oe = hr(Ze, zn.current, i);
          rt.current.includes(Oe) || (ke = Ze);
        }
      }
      const Qe = o === "single" && rt.current[0] ? Xe([rt.current[0]]) : null;
      at.current = {
        liveQuery: ke,
        previousText: X,
        previousSingleDisplay: Qe,
        previousSingleQuery: o === "single" ? sr.current : ""
      };
    } else
      gt.current = !1, Er(!1), Mr((X) => X + 1);
    O && Er(!0);
  }, [o, i, Xe]), qe = Ue(
    () => t.map((O) => `${$e(O)}${O.label}`).join("\0"),
    [t, $e]
  );
  ue(() => {
    const O = at.current;
    if (!(!O || gt.current || !Z))
      if (o === "multiple") {
        const X = dn(rt.current, z), ke = X.length ? Xe(X) : "", Qe = Jg(ke, O.liveQuery, ce);
        Qe !== Je.current && (Je.current = Qe, et(Qe)), Qe === Je.current && ($t.current = Qe, Ot.current = X, en.current = O.liveQuery), Qe !== O.previousText && (at.current = null);
      } else {
        const X = rt.current[0];
        if (!X || O.previousSingleDisplay === null) return;
        const ke = Xe([X]);
        Je.current === O.previousSingleDisplay && (ke !== Je.current && (Je.current = ke, et(ke), O.previousSingleQuery.trim() && Ge(ke), at.current = null), $t.current = ke, Ot.current = [X], en.current = "");
      }
  }, [qe, yn, Z, o, z, Xe, ce]), ue(() => {
    Z || (Le([...n]), rt.current = [...n], sn.current = pt);
  }, [pt, Z]);
  const Ve = te(() => {
    if (Z || x || k) return;
    Nt.current = !1, at.current = null, Yt.current = !0;
    const O = Xe(n);
    Je.current = O, rt.current = [...n], Le([...n]), et(O), $t.current = O, Ot.current = [...n], en.current = "", Ge(Ye), _(""), Te(!0);
  }, [Z, x, k, n, Xe, Ye]);
  mt(() => {
    if (!Z) return;
    const O = We.current ?? Pe.current;
    O && (O.focus(), (O instanceof HTMLInputElement || O instanceof HTMLTextAreaElement) && (o === "single" && F ? O.setSelectionRange(0, O.value.length) : O.setSelectionRange(O.value.length, O.value.length)));
  }, [Z]), mt(() => {
    if (!Ne.current) return;
    Ne.current = !1;
    const O = We.current;
    O && (O.focus(), O.setSelectionRange(O.value.length, O.value.length));
  }, [Ie]), mt(() => {
    if (Z) {
      ne.current = !1;
      return;
    }
    ne.current && (ne.current = !1, s === "morph" && vu(Ct.current) && bu(Ct.current, Pe.current));
  }, [Z, s]), ue(() => {
    (M || N) && Ve();
  }, []);
  const jt = o === "single" ? me : ws(Ie), wt = xe ? Zt ?? [] : t, qn = Ue(
    () => W ? W(wt, Be) : wt,
    [wt, W, Be]
  ), Wt = E ? jt.trim().toUpperCase() : jt.trim(), ut = !!De && w && !H && !!Wt && !oy(Wt, wt, i);
  ue(() => {
    if (!xe || !Z) return;
    const O = jt.trim();
    if (!O) {
      Ht(null), Ee(!1);
      return;
    }
    Ee(!0);
    const X = ++ot.current, ke = setTimeout(() => {
      xe(O).then((Qe) => {
        ot.current === X && (Ht(Qe), Ee(!1));
      }).catch(() => {
        ot.current === X && (Ht([]), Ee(!1));
      });
    }, 400);
    return () => clearTimeout(ke);
  }, [xe, Z, jt]);
  const Vn = Ue(() => {
    const O = qn.filter((X) => !X.hidden).map((X) => ({
      id: $e(X),
      label: X.label,
      group: X.group,
      detail: X.detail,
      icon: X.icon,
      disabled: !!X.disabled || !!(fe != null && fe.includes($e(X))),
      fields: X.fields,
      keywords: X.keywords,
      rowClassName: X.rowClassName,
      rowStyle: X.rowStyle
    }));
    return ut && O.unshift({
      id: Wt,
      label: Fe ? Fe(Wt) : `Add “${Wt}”…`,
      keywords: Wt,
      checkable: !1,
      tone: "create",
      pinned: !0
    }), O;
  }, [qn, $e, fe, ut, Wt, Fe]), vn = te((O) => {
    const X = O.join("\0");
    if (X !== sn.current) {
      if (Xn(O, n)) {
        sn.current = X;
        return;
      }
      if (sn.current = X, e(O), De)
        for (const ke of sy(O, t, i))
          Vt.current.has(ke) || (Vt.current.add(ke), De(ke));
    }
  }, [n, e, De, t, i]), ar = te((O, X) => {
    !X || !De || !w || t.some((ke) => $e(ke) === O) || Vt.current.has(O) || (Vt.current.add(O), De(O));
  }, [De, w, t, $e]), Ut = te((O = !0, X = !1) => {
    if (gt.current || !Yt.current || (at.current = null, X && s === "morph" && (ne.current = !0), Yt.current = !1, x || k)) return;
    if (Nt.current) {
      Nt.current = !1;
      return;
    }
    const ke = Je.current, Qe = E ? ke.toUpperCase() : ke, Ze = new Set(z), Oe = $t.current === ke && !!Ot.current, Mt = o === "single" ? (() => {
      if (Oe && Ot.current) {
        const Lt = Ot.current[0] ?? "";
        return Lt ? !w && !Ze.has(Lt) || !He(Lt) ? n : [Lt] : w ? [] : n;
      }
      const ct = Qe.trim();
      if (!ct) return w ? [] : n;
      const _t = hr(ct, t, i);
      return !w && !Ze.has(_t) || !He(_t) ? n : [_t];
    })() : (() => {
      if (Oe && Ot.current) {
        const ct = Ot.current, _t = [...ct], Lt = en.current.trim();
        if (Lt) {
          const xn = hr(Lt, t, i);
          xn && _t.push(xn);
        }
        const pn = Array.from(new Set(_t.filter(Boolean)));
        let Dr = dn(pn, z);
        if (!w) {
          const xn = Dr.filter((hi) => Ze.has(hi));
          if (xn.length === 0 && Qe.trim() !== "" && pn.length > 0) return [...n];
          Dr = xn;
        }
        return se(Dr, ct);
      }
      return se(
        dn(
          ny(Qe, t, i, n, w),
          z
        ),
        n
      );
    })();
    $t.current = null, Ot.current = null, en.current = "", rt.current = Mt, Le(Mt), Ge(""), Te(!1), vn(Mt), O && !B.current && (Ce == null || Ce());
  }, [x, k, o, t, i, z, w, n, vn, Ce, s, se, He, E]), lt = te((O) => {
    gt.current || (Te(O), O || Ut());
  }, [Ut]), In = te(() => {
    if (gt.current) return;
    at.current = null, s === "morph" && Z && (ne.current = !0), Nt.current = !0, Yt.current = !1;
    const O = Xe(n);
    Je.current = O, rt.current = [...n], Le([...n]), et(O), $t.current = O, Ot.current = [...n], en.current = "", Ge(""), Te(!1), le == null || le();
  }, [n, Xe, le, s, Z]);
  ue(() => {
    var Qe;
    if (!Z) return;
    const O = ((Qe = Ct.current) == null ? void 0 : Qe.ownerDocument) ?? document, X = O.defaultView;
    if (!X) return;
    const ke = (Ze) => {
      var ct, _t;
      if (Ze.key !== "Escape" || gt.current) return;
      const Oe = O.activeElement, Mt = Ze.target;
      (ct = Oe == null ? void 0 : Oe.closest) != null && ct.call(Oe, "[data-search-edit]") || (_t = Mt == null ? void 0 : Mt.closest) != null && _t.call(Mt, "[data-search-edit]") || (Ze.preventDefault(), Ze.stopImmediatePropagation(), In());
    };
    return X.addEventListener("keydown", ke, !0), () => X.removeEventListener("keydown", ke, !0);
  }, [Z, In]);
  const Ho = te((O) => {
    at.current = null;
    const X = dn(O, z), ke = Xe(X);
    rt.current = X, Je.current = ke, $t.current = ke, Ot.current = X, en.current = "", Le(X), Ne.current = !0, et(ke);
  }, [z, Xe]), Gt = te((O) => {
    if (gt.current) return;
    at.current = null;
    const X = O.id;
    s === "morph" && (ne.current = !0), Yt.current = !1;
    const ke = pe(X);
    rt.current = [X], Je.current = ke, $t.current = ke, Ot.current = [X], en.current = "", Le([X]), et(ke), Ge(""), Te(!1), vn([X]), B.current || Ce == null || Ce();
  }, [pe, vn, Ce, s]), ci = (O) => {
    var X, ke, Qe, Ze, Oe, Mt;
    if (!gt.current) {
      if (O.key === "Escape") {
        O.preventDefault(), In();
        return;
      }
      if (O.key === "Tab") {
        if (ge) {
          if (O.preventDefault(), o === "single" && Z) {
            B.current = !0;
            const ct = (X = nt.current) == null ? void 0 : X.activateHighlighted();
            if (B.current = !1, ct) {
              ge(We.current ?? void 0);
              return;
            }
          }
          Z && Ut(!1, !0), ge(We.current ?? void 0);
          return;
        }
        if (o === "single" && Z) {
          B.current = !0;
          const ct = (ke = nt.current) == null ? void 0 : ke.activateHighlighted();
          if (B.current = !1, ct) {
            Ce == null || Ce();
            return;
          }
        }
        Z && Ut(!1, !0), Ce == null || Ce();
        return;
      }
      if (L && O.key === "F2" && Z) {
        O.preventDefault(), O.stopPropagation(), (Qe = nt.current) == null || Qe.focusEditHighlighted();
        return;
      }
      if (L && O.key === "Enter" && O.altKey) {
        if (tn(O)) {
          O.preventDefault();
          return;
        }
        if (Z) {
          O.preventDefault(), O.stopPropagation(), (Ze = nt.current) == null || Ze.editHighlighted();
          return;
        }
      }
      if (O.key === "ArrowDown" || O.key === "ArrowUp") {
        if (O.preventDefault(), !Z) {
          Ve();
          return;
        }
        (Oe = nt.current) == null || Oe.moveHighlight(O.key === "ArrowDown" ? 1 : -1);
        return;
      }
      if (O.key === "Enter") {
        if (O.preventDefault(), O.stopPropagation(), tn(O) || Z && ((Mt = nt.current) != null && Mt.activateHighlighted())) return;
        Ut(!0, !0);
        return;
      }
    }
  }, an = (O) => {
    var Qe, Ze;
    if (gt.current) return;
    at.current = null;
    const X = O.target.value, ke = Je.current;
    if (o === "multiple" && Ot.current && $t.current === ke) {
      const Oe = Ot.current, Mt = Xe(Oe), ct = E ? Mt.toUpperCase() : Mt, _t = E ? X.toUpperCase() : X, Lt = iy(_t, ct, Oe, (pn) => hr(pn, t, i));
      if (Lt.usable) {
        const pn = se(Lt.keys, Oe);
        Je.current = X, et(X), $t.current = X, Ot.current = pn, en.current = Lt.query, Z || (Yt.current = !0, Nt.current = !1, Te(!0)), Xn(pn, rt.current) || (rt.current = pn, Le(pn), (Qe = nt.current) == null || Qe.setSelection(pn));
        return;
      }
    }
    if ($t.current = null, Ot.current = null, en.current = "", Je.current = X, et(X), o === "single" && Ge(X), Z || (Yt.current = !0, Nt.current = !1, Te(!0)), o === "multiple") {
      const Oe = se(
        dn(ry(E ? X.toUpperCase() : X, t, i), z),
        n
      );
      rt.current = Oe, Le(Oe), (Ze = nt.current) == null || Ze.setSelection(Oe);
    }
  }, ui = (O) => {
    var ke, Qe;
    if (gt.current) return;
    const X = O == null ? void 0 : O.relatedTarget;
    if (!((ke = X == null ? void 0 : X.closest) != null && ke.call(X, "[data-search-edit]") || (Qe = X == null ? void 0 : X.closest) != null && Qe.call(X, "[data-search-edit-layer]")) && Yt.current) {
      if (Nt.current) {
        Nt.current = !1;
        return;
      }
      Ut();
    }
  }, bn = te((O) => {
    const X = We.current ?? Pe.current, ke = X ? ki(X) : { next: [], prev: [] }, Qe = () => {
      var Oe;
      if (o === "single" && Z) {
        B.current = !0;
        const Mt = (Oe = nt.current) == null ? void 0 : Oe.activateHighlighted();
        return B.current = !1, !!Mt;
      }
      return !1;
    };
    if (ge) {
      if (Qe()) {
        ge(X ?? void 0);
        return;
      }
      Z && Ut(!1, !0), ge(X ?? void 0);
      return;
    }
    if (Qe()) {
      Ce == null || Ce();
      const Oe = O ? ke.prev[0] : ke.next[0];
      Oe == null || Oe.focus();
      return;
    }
    Z && Ut(!1, !0), Ce == null || Ce();
    const Ze = O ? ke.prev[0] : ke.next[0];
    Ze == null || Ze.focus();
  }, [o, Z, ge, Ut, Ce]), di = te((O, X) => {
    const ke = ee.get(O.id);
    if (!ke)
      return /* @__PURE__ */ A(Et, { children: [
        /* @__PURE__ */ p(Eo, { className: "h-3.5 w-3.5 shrink-0" }),
        /* @__PURE__ */ p("span", { className: "flex-1 truncate", children: O.label })
      ] });
    const Qe = !!g && (i === "label" ? re.has(ke.label.toLowerCase()) : g.has($e(ke))), Ze = (h == null ? void 0 : h(ke)) ?? ke.badge ?? null;
    return /* @__PURE__ */ A(Et, { children: [
      d ? /* @__PURE__ */ p(Et, { children: d(ke, X.checked) }) : /* @__PURE__ */ A(Et, { children: [
        ke.icon && /* @__PURE__ */ p("span", { className: "shrink-0 [&>svg]:h-3.5 [&>svg]:w-3.5", children: ke.icon }),
        /* @__PURE__ */ p("span", { className: "flex-1 truncate", children: ke.label }),
        Ze && /* @__PURE__ */ p("span", { className: "shrink-0 text-[10px] text-[color:var(--ui-text-faint)]", children: Ze }),
        m == null ? void 0 : m(ke)
      ] }),
      Qe && /* @__PURE__ */ p("span", { className: "shrink-0 inline-flex", title: v, "aria-label": v, children: /* @__PURE__ */ p(rd, { className: "h-3.5 w-3.5 text-amber-500" }) })
    ] });
  }, [ee, g, re, i, $e, h, d, m, v]), Tr = /* @__PURE__ */ p(
    wu,
    {
      ref: nt,
      mode: "inline",
      hideTrigger: !0,
      open: Z,
      onOpenChange: lt,
      anchorRef: s === "morph" ? ze : Ct,
      items: Vn,
      groups: r,
      query: jt,
      onSelect: Gt,
      closeOnSelect: o === "single",
      selectedId: o === "single" && Be[0] !== void 0 ? hr(Be[0], t, i) : void 0,
      multiple: o === "multiple" ? {
        selectedIds: Be,
        mode: "live",
        onDraftChange: Ho,
        onToggle: ar,
        onCommit: ay,
        max: K,
        disabledIds: fe,
        indicator: ye,
        groupToken: Se
      } : void 0,
      openOnFocus: !1,
      autoFocus: !1,
      highlightOnOpen: o === "single",
      browseAll: r.length === 0,
      browseExpanded: r.length > 0 && (Ke ?? "open") === "open",
      expandableGroups: r.length > 0 && Ke === "accordion",
      groupExpandMode: "single",
      renderItem: di,
      editRecord: L ? (O) => {
        const X = ee.get(O.id);
        return X ? f(X) : void 0;
      } : void 0,
      onEditPendingChange: xt,
      onEditExitTab: bn,
      emptyTitle: H ? "Searching…" : we,
      emptyHint: H ? "Fetching matching records." : P,
      theme: tt,
      panelWidth: V,
      panelMinWidth: q,
      keepAllRows: oe,
      maxMenuHeight: ae,
      portalTarget: j
    }
  ), ln = s === "chip", Ar = s === "wrap", On = !ln && !Ar && J, fi = !Z && !_e, Rr = Z ? Ie : _e, Fn = {
    ref: We,
    /* Chip: the INPUT holds the committed keys (cast reads "1") while the
       overlay renders the resolved face ("1. GEORGE") — the old
       EntityDropdown's transparent-input contract. */
    value: Z ? Ie : ln ? n.join(", ") : _e,
    disabled: k,
    readOnly: S,
    placeholder: "",
    onFocus: Ve,
    onClick: Ve,
    onChange: an,
    onBlur: ui,
    onKeyDown: ci,
    autoComplete: "off",
    spellCheck: !1,
    ...L ? { "aria-keyshortcuts": "Alt+Enter F2" } : {}
  }, En = Q(5, 7, ve), Yn = Q(9, 12, ve), Ir = Q(12, 14, ve);
  if (s === "button") {
    const O = (Ze) => ci(Ze), X = Z ? Be : n, ke = il(X, t, i, a, l), Qe = !ke;
    return /* @__PURE__ */ A(
      "div",
      {
        ref: Ct,
        "data-picker-field": !0,
        className: `relative ${R}`,
        style: D,
        onMouseDown: (Ze) => Ze.stopPropagation(),
        onContextMenu: (Ze) => {
          Ze.preventDefault(), Ze.stopPropagation();
        },
        children: [
          u ? /* @__PURE__ */ p("span", { className: "pointer-events-none flex w-full min-w-0 items-center", children: u({ values: [...X], items: t, display: ke, open: Z, toggle: Ve }) }) : /* @__PURE__ */ A(
            zt,
            {
              ref: Pe,
              variant: "outline",
              theme: tt === "dark" ? "dark" : "light",
              disabled: k,
              onClick: x ? void 0 : () => Z ? Ut() : Ve(),
              onKeyDown: O,
              "data-search-trigger": !0,
              "data-state": Z ? "open" : "closed",
              "aria-haspopup": "listbox",
              "aria-expanded": Z && !or,
              className: "w-full justify-between gap-2",
              children: [
                a === "chips" && X.length > 0 ? /* @__PURE__ */ p("span", { className: "flex min-w-0 flex-1 flex-wrap items-center gap-1 overflow-hidden", children: X.map((Ze) => /* @__PURE__ */ p(
                  "span",
                  {
                    className: "inline-flex items-center rounded border border-[color:var(--ui-border)] bg-[var(--ui-card-bg)] px-1.5 py-0.5 text-[10px] text-[color:var(--ui-text)]",
                    children: pe(Ze)
                  },
                  Ze
                )) }) : /* @__PURE__ */ p("span", { className: `min-w-0 flex-1 truncate text-left ${Qe ? "italic text-[color:var(--ui-text-faint)]" : ""}`, children: ke || y }),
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
        expanded: Z,
        collapsedWidth: Re,
        expandedWidth: $,
        rootRef: Ct,
        "data-picker-field": !0,
        className: R,
        style: D,
        trigger: u ? u({ values: [...n], items: t, display: _e, open: Z, toggle: Ve }) : (
          /* The collapsed face IS the chip: one trigger recipe for both
             faces, so a morph picker matches every other value field. */
          /* @__PURE__ */ A(
            "button",
            {
              type: "button",
              disabled: k,
              tabIndex: Z ? -1 : 0,
              onClick: Ve,
              className: "ui-press flex w-full cursor-pointer select-none items-center justify-between gap-2 rounded-[var(--ui-radius-btn)] border border-[color:var(--ui-border-strong)] bg-[var(--ui-panel-bg)] text-left outline-none transition-colors hover:border-[color:var(--ui-input-focus-border)] disabled:cursor-default disabled:opacity-50",
              style: { padding: `${En}px ${Yn}px`, fontSize: Ir },
              children: [
                /* @__PURE__ */ p("span", { className: `min-w-0 flex-1 truncate ${fi ? "italic text-[color:var(--ui-text-muted)]" : ""}`, children: _e || y }),
                /* @__PURE__ */ p(An, { className: "pointer-events-none h-3 w-3 shrink-0 text-[color:var(--ui-text-faint)]" })
              ]
            }
          )
        ),
        field: /* @__PURE__ */ A("div", { ref: ze, className: "relative h-full", children: [
          /* @__PURE__ */ p(
            "input",
            {
              ...Fn,
              tabIndex: Z ? 0 : -1,
              className: `${rr("sm")} h-full w-full`
            }
          ),
          Tr
        ] })
      }
    );
  const Un = ln ? Q(5, 7, ve) : 0, Bn = ln ? Q(9, 12, ve) : 0;
  return x ? /* @__PURE__ */ p(
    "div",
    {
      ref: Ct,
      "data-picker-field": !0,
      className: `relative ${ln ? "flex w-full items-center gap-1.5 rounded border border-[color:var(--ui-border-strong)] bg-[var(--ui-panel-bg)] text-left" : Ar ? "min-h-[1lh] w-full pb-[1lh]" : "h-[1lh] w-full"} ${R}`,
      style: ln ? { padding: `${Un}px ${Bn}px`, fontSize: Q(12, 14, ve), ...D } : D,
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
      className: `relative ${ln ? "ui-press flex w-full items-center gap-1.5 rounded-[var(--ui-radius-btn)] border border-[color:var(--ui-border-strong)] bg-[var(--ui-panel-bg)] text-left outline-none focus-within:border-[color:var(--ui-input-focus-border)]" : Ar ? "flex min-h-[1lh] w-full" : On ? "w-max max-w-[400px] min-w-[72px]" : "h-[1lh] w-full"} ${R}`,
      style: ln ? { padding: `${Un}px ${Bn}px`, fontSize: Ir, ...D } : D,
      onMouseDown: (O) => O.stopPropagation(),
      onContextMenu: (O) => {
        O.preventDefault(), O.stopPropagation();
      },
      onAuxClick: Ve,
      children: [
        ln && u ? /* @__PURE__ */ p("span", { className: "pointer-events-none flex min-w-0 flex-1 items-center", children: u({ values: [...n], items: t, display: _e, open: Z, toggle: Ve }) }) : Ar ? (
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
          a === "chips" && !Z ? /* @__PURE__ */ A("span", { className: "flex min-w-0 flex-1 flex-wrap items-center gap-1", children: [
            n.map((O) => /* @__PURE__ */ p(
              "span",
              {
                className: "inline-flex items-center rounded border border-[color:var(--ui-border)] bg-[var(--ui-card-bg)] px-1.5 py-0.5 text-[10px] text-[color:var(--ui-text)]",
                children: pe(O)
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
const un = "all", ri = "All columns", ra = 1, ly = "glide-column-view:v1";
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
function Mo(n) {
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
  const r = ia(n), i = new Map(r.map((w) => [w.key, w])), o = r.map((w) => w.key), s = new Set(o), a = r.filter((w) => w.locked).map((w) => w.key), l = new Set(a), c = new Set(r.filter((w) => w.identity && !w.locked).map((w) => w.key)), u = e ?? (t == null ? void 0 : t.defaultLayout) ?? ol(r), d = (w, I, R, D, V) => {
    const q = o.filter((J) => !l.has(J)), U = q.filter((J) => D.includes(J) && c.has(J)), oe = q.filter((J) => !U.includes(J)), ae = [...a, ...U, ...oe], j = [...ae];
    return sl(
      r,
      i,
      a,
      c,
      j,
      ae,
      U,
      { mode: w, order: [], visible: null, frozen: U, ...V ? { widths: V } : {} }
    );
  };
  if (!u || u.mode !== "custom") {
    const w = Array.isArray(u == null ? void 0 : u.frozen) ? u.frozen.filter((R) => typeof R == "string") : [], I = ii(u == null ? void 0 : u.widths);
    return d("all", [], null, w, I);
  }
  const f = Array.isArray(u.order) ? u.order.filter((w) => typeof w == "string") : [], h = Array.isArray(u.visible) ? u.visible.filter((w) => typeof w == "string") : [], m = Array.isArray(u.frozen) ? u.frozen.filter((w) => typeof w == "string") : [], g = ii(u.widths), v = /* @__PURE__ */ new Set([...f, ...h]), y = [], x = /* @__PURE__ */ new Set();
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
    return Nn(r, ol(r));
  const k = /* @__PURE__ */ new Set();
  for (const w of m)
    c.has(w) && S.has(w) && k.add(w);
  const N = cy(y, a, S, k, c), M = N.filter((w) => S.has(w)), F = N.filter((w) => k.has(w) && S.has(w) && !l.has(w)), E = N;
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
function cy(n, e, t, r, i) {
  const o = e.filter((d) => t.has(d)), s = new Set(o), a = n.filter((d) => r.has(d) && i.has(d) && t.has(d) && !s.has(d)), l = new Set(a);
  for (const d of r)
    i.has(d) && t.has(d) && !s.has(d) && !l.has(d) && (a.push(d), l.add(d));
  const c = /* @__PURE__ */ new Set([...o, ...a]), u = n.filter((d) => !c.has(d));
  return [...o, ...a, ...u];
}
function sl(n, e, t, r, i, o, s, a) {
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
function yb(n, e) {
  const t = ii(e);
  return {
    mode: "custom",
    order: n.layout.mode === "custom" && n.layout.order.length > 0 ? [...n.layout.order] : n.ordered.map((r) => r.spec.key),
    visible: [...n.visibleKeys],
    frozen: [...n.frozenKeys],
    ...t ? { widths: t } : {}
  };
}
function Bi(n, e, t, r, i) {
  return Nn(n, {
    mode: "custom",
    order: e,
    visible: t,
    frozen: r,
    ...i ? { widths: i } : {}
  }).layout;
}
function Ki(n) {
  return n.layout.mode === "custom" && n.layout.order.length > 0 ? [...n.layout.order] : n.ordered.map((e) => e.spec.key);
}
function vb(n, e, t, r) {
  const i = Nn(e, n), o = i.ordered.find((u) => u.spec.key === t);
  if (!o) return i.layout;
  if (o.spec.locked && r !== !0) return n ?? i.layout;
  const s = r ?? !o.visible;
  if (s === o.visible || !s && i.visibleKeys.length <= 1) return n ?? i.layout;
  const a = new Set(i.visibleKeys);
  s ? a.add(t) : a.delete(t);
  const l = Ki(i), c = l.filter((u) => a.has(u));
  return Bi(e, l, c, i.frozenKeys, n == null ? void 0 : n.widths);
}
function bb(n, e, t) {
  const r = Nn(e, n), i = new Set(t), o = new Set(r.visibleKeys);
  let s = !1;
  for (const c of r.ordered)
    c.spec.locked || !c.visible && i.has(c.spec.key) && (o.add(c.spec.key), s = !0);
  if (!s) return n ?? r.layout;
  const a = Ki(r), l = a.filter((c) => o.has(c));
  return Bi(e, a, l, r.frozenKeys, n == null ? void 0 : n.widths);
}
function uy(n, e) {
  const t = Nn(e, n);
  return Nn(e, {
    mode: "all",
    order: [],
    visible: null,
    frozen: [...t.frozenKeys],
    ...n != null && n.widths ? { widths: n.widths } : {}
  }).layout;
}
function dy(n) {
  const e = new Set(n.lockedKeys), t = new Set(n.frozenKeys), r = [], i = [], o = [];
  for (const a of n.ordered) {
    const l = a.spec.key;
    e.has(l) ? r.push(a) : t.has(l) ? i.push(a) : o.push(a);
  }
  const s = [];
  return r.length > 0 && s.push({ zone: "locked", label: "Always", columns: r }), i.length > 0 && s.push({ zone: "frozen", label: "Frozen", columns: i }), o.length > 0 && s.push({ zone: "rest", label: "Columns", columns: o }), s;
}
function Ri(n, e) {
  return n.ordered.find((r) => r.spec.key === e) ? n.lockedKeys.includes(e) ? "locked" : n.frozenKeys.includes(e) ? "frozen" : "rest" : null;
}
function oi(n, e) {
  const t = Ri(n, e);
  if (!t) return [];
  if (t === "locked") return [...n.lockedKeys];
  const r = new Set(n.lockedKeys), i = new Set(n.frozenKeys), o = Ki(n);
  return t === "frozen" ? o.filter((s) => i.has(s)) : o.filter((s) => !r.has(s) && !i.has(s));
}
function fy(n, e, t) {
  if (!e || !t || e === t) return -1;
  const r = Ri(n, e), i = Ri(n, t);
  if (!r || r !== i || r === "locked") return -1;
  const o = oi(n, e), s = o.indexOf(e), a = o.indexOf(t);
  return s < 0 || a < 0 || s === a ? -1 : a;
}
function hy(n, e, t) {
  const r = oi(n, e), i = r.indexOf(e);
  return i < 0 || t < 0 || t >= r.length || i === t ? 0 : t > i ? 1 : -1;
}
function py(n, e, t, r) {
  const i = Nn(e, n);
  if (!t || !r || t === r) return n ?? i.layout;
  const o = Ri(i, t), s = Ri(i, r);
  if (!o || o !== s || o === "locked") return n ?? i.layout;
  const a = oi(i, t), l = a.indexOf(t), c = a.indexOf(r);
  if (l < 0 || c < 0 || l === c) return n ?? i.layout;
  const u = [...a];
  u.splice(l, 1), u.splice(c, 0, t);
  const d = new Set(i.lockedKeys), f = new Set(i.frozenKeys);
  let h = 0;
  const m = Ki(i).map((y) => (o === "frozen" ? f.has(y) : !d.has(y) && !f.has(y)) ? u[h++] : y), g = new Set(i.visibleKeys), v = m.filter((y) => g.has(y));
  return Bi(e, m, v, i.frozenKeys, n == null ? void 0 : n.widths);
}
function xb(n, e, t, r) {
  const i = Nn(e, n), o = i.ordered.find((c) => c.spec.key === t);
  if (!o || o.spec.locked) return n ?? i.layout;
  const s = oi(i, t), a = s.indexOf(t), l = a + r;
  return a < 0 || l < 0 || l >= s.length ? n ?? i.layout : py(n, e, t, s[l]);
}
function wb(n, e, t, r) {
  const i = Nn(e, n), o = i.ordered.find((l) => l.spec.key === t);
  if (!o || !o.spec.identity || o.spec.locked || !o.visible || o.frozen === r) return n ?? i.layout;
  const s = new Set(i.frozenKeys);
  r ? s.add(t) : s.delete(t);
  const a = Ki(i);
  return Bi(e, a, i.visibleKeys, [...s], n == null ? void 0 : n.widths);
}
function kb(n, e) {
  const t = Nn(e, n), r = ia(e).map((s) => s.key), i = new Set(t.visibleKeys), o = r.filter((s) => i.has(s));
  return Bi(e, r, o, t.frozenKeys, n == null ? void 0 : n.widths);
}
function my() {
  return {
    id: un,
    name: ri,
    builtin: !0,
    layout: { mode: "all", order: [], visible: null, frozen: [] }
  };
}
function gy(n) {
  return [my(), ...n.presets.map((e) => ({ ...e, layout: Mo(e.layout) }))];
}
function yy(n) {
  return gy({ presets: [...n] });
}
let al = 0;
function vy(n) {
  const e = new Set(n.presets.map((r) => r.id));
  let t;
  do
    al += 1, t = `preset-${Date.now().toString(36)}-${al.toString(36)}`;
  while (e.has(t));
  return t;
}
function by(n, e, t = {}) {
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
function Sb(n, e, t, r) {
  const i = e.trim();
  if (!i || i.toLowerCase() === ri.toLowerCase())
    return { store: n, preset: null };
  const o = i.toLowerCase(), s = n.presets.find((u) => u.name.trim().toLowerCase() === o), l = {
    id: (s == null ? void 0 : s.id) ?? (r && r !== un && !n.presets.some((u) => u.id === r) ? r : vy(n)),
    name: i,
    layout: Mo(t)
  }, c = s ? n.presets.map((u) => u.id === s.id ? l : u) : [...n.presets, l];
  return { store: { ...n, presets: c }, preset: l };
}
function Cb(n, e, t) {
  const r = t.trim();
  if (!r || e === un || r.toLowerCase() === ri.toLowerCase()) return n;
  const i = n.presets.find((s) => s.id === e);
  if (!i) return n;
  const o = r.toLowerCase();
  return n.presets.some((s) => s.id !== e && s.name.trim().toLowerCase() === o) || i.name === r ? n : { ...n, presets: n.presets.map((s) => s.id === e ? { ...s, name: r } : s) };
}
function Nb(n, e) {
  return e === un || !n.presets.some((t) => t.id === e) ? n : {
    ...n,
    presets: n.presets.filter((t) => t.id !== e),
    activePresetId: n.activePresetId === e ? null : n.activePresetId
  };
}
function Mb(n, e, t) {
  if (e === un) {
    const o = uy(n.layout, t);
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
function xy(n) {
  if (!n || n.builtin) return;
  const e = ii(n.layout.widths);
  return e ? { ...e } : void 0;
}
function wy(n, e) {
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
function Eb(n, e, t, r) {
  const i = n.layout;
  if (i.mode === "all") return un;
  const o = cl(i), s = ii(r);
  for (const a of e) {
    if (a.builtin || a.id === un) continue;
    const l = Nn(t, a.layout).layout;
    if (l.mode === "custom" && cl(l) === o && wy(xy(a), s))
      return a.id;
  }
  return null;
}
function ky(n, e) {
  const t = e.trim().toLowerCase();
  return t ? n.filter((r) => `${r.label} ${r.group ?? ""} ${r.key} ${r.description ?? ""}`.toLowerCase().includes(t)) : [...n];
}
function Tb(n) {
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
function Ab() {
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
function Rb(n) {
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
function Ib(n) {
  const e = {
    version: ra,
    layout: n.layout ? Mo(n.layout) : null,
    activePresetId: n.activePresetId ?? null,
    presets: n.presets.map((t) => ({ id: t.id, name: t.name, layout: Mo(t.layout) }))
  };
  return JSON.stringify(e);
}
function Db(n) {
  var o, s;
  const e = (a) => encodeURIComponent(a || ""), t = e(((o = n.userId) == null ? void 0 : o.trim()) || "local"), r = e(((s = n.projectId) == null ? void 0 : s.trim()) || "none"), i = e(n.gridKey.trim());
  return `${ly}:${t}:${r}:${i}`;
}
function $b(n, e, t) {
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
function Lb(n) {
  return (n == null ? void 0 : n.selectable) !== !1;
}
function Pb(n, e) {
  return { ...n, selectable: e };
}
function Sy({
  model: n,
  query: e,
  onQueryChange: t
}) {
  const { resolved: r, moveColumn: i, reorderColumn: o } = n, s = C(null), a = Ue(() => new Set(r.lockedKeys), [r.lockedKeys]), l = Ue(() => new Set(r.frozenKeys), [r.frozenKeys]), c = r.visibleKeys.length, u = r.hiddenCount, d = Ue(() => dy(r), [r]), f = Ue(() => {
    if (!e.trim()) return d;
    const w = new Set(
      ky(r.ordered.map((I) => I.spec), e).map((I) => I.key)
    );
    return d.map((I) => ({ ...I, columns: I.columns.filter((R) => w.has(R.spec.key)) })).filter((I) => I.columns.length > 0);
  }, [d, r.ordered, e]), h = te((E, w) => {
    if (a.has(E)) return !1;
    const I = oi(r, E), R = I.indexOf(E), D = R + w;
    return R >= 0 && D >= 0 && D < I.length;
  }, [a, r]), m = C(/* @__PURE__ */ new Map()), g = C(/* @__PURE__ */ new Map()), v = te((E) => m.current.get(E) ?? null, []), [y, x] = ie(null), S = te((E, w) => {
    if (o) {
      o(E, w);
      return;
    }
    const I = fy(r, E, w);
    I < 0 || x({ key: E, targetIndex: I, lastLayout: null, lastIndex: null });
  }, [o, r]);
  ue(() => {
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
    const I = hy(r, y.key, y.targetIndex);
    if (I === 0) {
      x(null);
      return;
    }
    x({ ...y, lastLayout: r.layout, lastIndex: w }), i(y.key, I);
  }, [y, r, i]);
  const [k, N] = ie(null);
  ue(() => {
    if (!k) return;
    const E = g.current.get(k);
    if (!E) {
      N(null);
      return;
    }
    E.focus({ preventScroll: !0 }), N(null);
  }, [k, r.visibleKeys]);
  const M = Ue(() => f.flatMap(
    (E) => E.columns.map((w) => ({
      key: w.spec.key,
      zone: E.zone,
      draggable: !a.has(w.spec.key)
    }))
  ), [f, a]), F = qg({
    rows: M,
    rowElement: v,
    onReorder: S
  });
  return /* @__PURE__ */ A("div", { className: "space-y-3", "data-glide-column-panel": !0, children: [
    /* @__PURE__ */ A("div", { className: "flex flex-wrap items-center gap-2", children: [
      /* @__PURE__ */ A("div", { className: "relative min-w-[180px] flex-1", children: [
        /* @__PURE__ */ p(wi, { className: "pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[color:var(--ui-text-faint)]", "aria-hidden": !0 }),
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
            icon: /* @__PURE__ */ p(so, { className: "w-3.5 h-3.5 shrink-0", "aria-hidden": !0 }),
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
            const I = w.spec.key, R = w.spec.label, D = w.visible, V = a.has(I), q = l.has(I), U = D && c <= 1, oe = F.draggingKey === I;
            return /* @__PURE__ */ A(
              "div",
              {
                ref: (ae) => {
                  ae ? m.current.set(I, ae) : m.current.delete(I);
                },
                "data-glide-order-row": I,
                "data-glide-column-row": I,
                "data-column-zone": E.zone,
                "data-column-visible": D ? "true" : "false",
                "data-dragging": oe ? "true" : void 0,
                "data-drop-target": F.draggingKey && F.overKey === I ? "true" : void 0,
                style: F.rowStyle(I),
                className: `flex items-center gap-2 px-2.5 py-1.5 text-xs hover:bg-[var(--ui-item-hover-bg)] ${oe ? "z-30 opacity-80 shadow-lg bg-[var(--ui-card-bg)]" : D ? "" : "opacity-60"}`,
                children: [
                  V ? /* @__PURE__ */ p("span", { className: "w-6 shrink-0", "aria-hidden": !0 }) : /* @__PURE__ */ p(
                    _g,
                    {
                      ref: (ae) => {
                        ae ? g.current.set(I, ae) : g.current.delete(I);
                      },
                      label: R,
                      ...F.gripProps(I),
                      onKeyDown: (ae) => {
                        if (ae.key !== "ArrowUp" && ae.key !== "ArrowDown") return;
                        ae.preventDefault(), ae.stopPropagation();
                        const j = ae.key === "ArrowUp" ? -1 : 1;
                        h(I, j) && (i(I, j), N(I));
                      }
                    }
                  ),
                  V ? /* @__PURE__ */ A("span", { className: "flex min-w-0 flex-1 items-center gap-1.5 font-medium text-[color:var(--ui-text-strong)]", children: [
                    /* @__PURE__ */ p("span", { className: "truncate", title: R, children: R }),
                    w.spec.group && /* @__PURE__ */ p("span", { className: "shrink-0 text-[10px] font-normal text-[color:var(--ui-text-faint)]", children: w.spec.group })
                  ] }) : /* @__PURE__ */ p(
                    jl,
                    {
                      variant: "plain",
                      checked: D,
                      disabled: U,
                      onChange: (ae) => n.toggleColumn(I, ae),
                      label: /* @__PURE__ */ A("span", { className: "flex min-w-0 items-center gap-1.5", children: [
                        /* @__PURE__ */ p("span", { className: `truncate ${D ? "text-[color:var(--ui-text-strong)]" : "text-[color:var(--ui-text-muted)]"}`, title: R, children: R }),
                        w.spec.group && /* @__PURE__ */ p("span", { className: "shrink-0 text-[10px] font-normal text-[color:var(--ui-text-faint)]", children: w.spec.group }),
                        !D && /* @__PURE__ */ p("span", { className: "shrink-0 rounded border border-[color:var(--ui-border)] px-1 py-0.5 text-[9px] uppercase tracking-wide text-[color:var(--ui-text-faint)]", children: "Hidden" })
                      ] }),
                      labelClassName: "min-w-0 flex-1 text-left",
                      className: "min-w-0 flex-1"
                    }
                  ),
                  V ? /* @__PURE__ */ A("span", { className: "inline-flex shrink-0 items-center gap-1 text-[10px] text-[color:var(--ui-text-faint)]", children: [
                    /* @__PURE__ */ p(id, { className: "w-3 h-3", "aria-hidden": !0 }),
                    " Pinned"
                  ] }) : w.spec.identity && /* @__PURE__ */ p(
                    zt,
                    {
                      variant: "subtle",
                      size: "minimal",
                      iconOnly: !0,
                      active: q,
                      disabled: !D,
                      onClick: () => n.setFrozen(I, !q),
                      "aria-label": q ? `Unfreeze ${R}` : `Freeze ${R}`,
                      title: q ? `Unfreeze ${R}` : `Freeze ${R}`,
                      children: q ? /* @__PURE__ */ p(od, { className: "w-3.5 h-3.5", "aria-hidden": !0 }) : /* @__PURE__ */ p(sd, { className: "w-3.5 h-3.5", "aria-hidden": !0 })
                    }
                  )
                ]
              },
              I
            );
          })
        ] }, E.zone))
      }
    )
  ] });
}
function Su(n) {
  const e = yy(n.presets), t = n.resolved.layout;
  let r = n.activePresetId ?? null;
  r === un && t.mode !== "all" && (r = null), r === null && t.mode === "all" && (r = un);
  const i = r ? e.find((o) => o.id === r) ?? null : null;
  return i ? { presets: e, activeId: i.id, label: i.name } : { presets: e, activeId: null, label: "Custom" };
}
function Cy(n, e, t) {
  const r = n.trim(), i = r.toLowerCase(), o = e.find((s) => s.builtin && s.name.trim().toLowerCase() === i);
  return o && o.id !== un ? `“${o.name}” is reserved for the built-in view.` : by(r, e, { excludeId: t });
}
function Ny({ open: n, onClose: e, model: t, theme: r }) {
  const i = rn(), o = r ?? (i == null ? void 0 : i.mode) ?? "dark", { specs: s, resolved: a, presets: l, activePresetId: c, canResetWidths: u } = t, [d, f] = ie(""), [h, m] = ie(!1), g = C(null), v = C(0), y = Ue(
    () => Su(t),
    [t.resolved, t.presets, t.activePresetId]
  ), x = a.hiddenCount, S = a.visibleKeys.length, k = Ue(
    () => y.presets.map((D) => ({
      id: D.id,
      name: D.name,
      builtin: !!D.builtin
    })),
    [y.presets]
  );
  ue(() => {
    n && (f(""), m(!1), g.current = null);
  }, [n]);
  const N = te((D) => {
    m(D), D || (g.current = null);
  }, []), M = te((D) => {
    t.applyPreset(D);
  }, [t]), F = te(() => {
    v.current += 1;
    const D = `draft-view-${Date.now().toString(36)}-${v.current}`;
    return g.current = D, D;
  }, []), E = te((D, V) => {
    const q = y.presets.find((ae) => ae.id === D);
    if (q && (q.builtin || q.id === un))
      return "Built-in views cannot be renamed.";
    const U = D === g.current && !q, oe = Cy(V, y.presets, U ? null : D);
    if (oe) return oe;
    U ? (g.current = null, t.savePreset(V.trim())) : t.renamePreset(D, V.trim());
  }, [y.presets, t]), w = te((D) => {
    const V = y.presets.find((q) => q.id === D);
    !V || V.builtin || D === un || t.deletePreset(D);
  }, [y.presets, t]), I = /* @__PURE__ */ A(tc, { children: [
    /* @__PURE__ */ p(
      "span",
      {
        className: "mr-auto text-[11px] text-[color:var(--ui-text-muted)]",
        "data-glide-hidden-count": x,
        children: x > 0 ? `${x} hidden · ${S} of ${s.length} columns shown` : `${s.length} column${s.length === 1 ? "" : "s"} shown`
      }
    ),
    /* @__PURE__ */ p(Hr, { variant: "hero", onClick: e, children: "Done" })
  ] }), R = /* @__PURE__ */ A(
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
      footer: I,
      children: /* @__PURE__ */ A("div", { className: "p-4 sm:p-5 space-y-3", "data-glide-column-manager": !0, children: [
        /* @__PURE__ */ A("div", { className: "flex flex-wrap items-center gap-2", "data-glide-manager-view": !0, children: [
          /* @__PURE__ */ p("span", { className: "text-xs font-medium text-[color:var(--ui-text-muted)]", children: "View" }),
          /* @__PURE__ */ p(
            zf,
            {
              open: h,
              onClose: N,
              items: k,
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
              trigger: R
            }
          )
        ] }),
        /* @__PURE__ */ p(
          Sy,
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
  const n = zi(Os());
  return /* @__PURE__ */ p(yt.Separator, { className: n.separator });
}
function zb({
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
  const u = rn(), d = i ?? ((u == null ? void 0 : u.mode) === "dark" ? "dark" : "light"), f = d === "dark" ? "dark" : "light", [h, m] = ie(!1), [g, v] = ie(!1), y = C(null), { resolved: x, canResetWidths: S } = n, k = x.hiddenCount, N = Ue(
    () => Su(n),
    [n.resolved, n.presets, n.activePresetId]
  ), M = N.presets, F = N.activeId, E = k > 0 ? /* @__PURE__ */ p(
    "span",
    {
      "data-glide-hidden-count": !0,
      className: "ml-1 inline-flex min-w-4 items-center justify-center rounded-full bg-[var(--ui-item-active-bg)] px-1 text-[10px] font-semibold tabular-nums text-[color:var(--ui-text-strong)]",
      children: k
    }
  ) : null, w = k > 0 ? `${l} — ${k} hidden` : l, I = te(() => {
    m(!1), v(!0);
  }, []), R = te(() => {
    var q;
    const V = (q = y.current) == null ? void 0 : q.querySelector('button, [role="button"]');
    V == null || V.focus(), I();
  }, [I]), D = t ? /* @__PURE__ */ A(
    zt,
    {
      theme: f,
      variant: "subtle",
      title: w,
      "aria-label": w,
      icon: /* @__PURE__ */ p(so, { className: "w-3.5 h-3.5 shrink-0" }),
      collapse: k === 0,
      revealOnHover: k === 0,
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
      icon: /* @__PURE__ */ p(so, { className: "w-3.5 h-3.5 shrink-0" }),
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
      Fi,
      {
        open: h,
        onOpenChange: m,
        width: "w-64",
        theme: d,
        align: o,
        trigger: D,
        children: [
          /* @__PURE__ */ p(
            Kr,
            {
              onClick: R,
              icon: /* @__PURE__ */ p(vl, { className: "w-3.5 h-3.5 shrink-0" }),
              trailing: k > 0 ? /* @__PURE__ */ A("span", { "data-glide-hidden-count": !0, className: "text-[10px] tabular-nums text-[color:var(--ui-text-faint)]", children: [
                k,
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
              disabled: k === 0 && x.layout.mode === "all",
              icon: /* @__PURE__ */ p(so, { className: "w-3.5 h-3.5 shrink-0" }),
              children: "Show all columns"
            }
          ),
          /* @__PURE__ */ p(
            Kr,
            {
              onClick: () => {
                n.resetOrder(), S && n.resetWidths(), m(!1);
              },
              icon: /* @__PURE__ */ p(Qr, { className: "w-3.5 h-3.5 shrink-0" }),
              children: S ? "Reset order & widths" : "Reset order"
            }
          ),
          /* @__PURE__ */ p(dl, {}),
          /* @__PURE__ */ p(Zl, { id: "glide-column-views", label: "Column views", width: "w-64", children: M.map((V) => {
            const q = F === V.id;
            return /* @__PURE__ */ p(
              Kr,
              {
                selected: q,
                onClick: () => {
                  n.applyPreset(V.id), m(!1);
                },
                trailing: q ? /* @__PURE__ */ p(Sr, { className: "w-3.5 h-3.5 shrink-0" }) : void 0,
                children: V.name
              },
              V.id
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
      Ny,
      {
        open: g,
        onClose: () => v(!1),
        model: n,
        theme: f
      }
    )
  ] });
}
function Ii(n) {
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
      const c = Ii({ rowKey: a, colKey: l });
      if (e.has(c)) return e.get(c);
      const u = o.has(a) && s.has(l) ? n.readValue(a, l) : void 0;
      return e.set(c, u), u;
    }
  };
}
function Fr(n) {
  const e = /* @__PURE__ */ new Map();
  for (const t of n) {
    const r = Ii(t);
    e.has(r) && e.delete(r), e.set(r, t);
  }
  return [...e.values()];
}
function Cu(n, e) {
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
function My(n) {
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
function Nu(n, e, t, r, i = (o) => e.readValue(o.rowKey, o.colKey)) {
  const o = new Set(e.rowKeys), s = new Map(e.columns.map((f) => [f.key, f])), a = { kind: r, revision: e.revision, drafts: [], batchError: null, diagnostics: [] }, l = Fr(n);
  for (const f of l) {
    const h = Ii(f), m = i(f), g = s.get(f.colKey), v = {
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
        const N = typeof S == "boolean" ? "protected" : S.code ?? "protected", M = typeof S == "boolean" ? "This cell is protected." : S.message ?? "This cell is protected.";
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
  const u = My(a), d = a.drafts.flatMap((f) => f.parsedEntry ? [f.parsedEntry] : []);
  return t.preview && d.length > 0 && u.batchError === null && (u.preview = t.preview(u, d)), u;
}
function Ey(n, e, t = {}) {
  const r = Ss(e), i = Cu(n, r);
  return Nu(i, r, t, n.kind, (o) => r.readValue(o.rowKey, o.colKey));
}
function Mu(n) {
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
function Ob(n, e, t) {
  var i;
  const r = Ey(n, e, t);
  return r.ok ? (t.commit(Mu(r)), { plan: r, committed: !0 }) : {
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
function Ty(n, e) {
  if (n.length !== e.length) return !1;
  for (let t = 0; t < n.length; t++) if (n[t] !== e[t]) return !1;
  return !0;
}
function Fb(n, e) {
  let t = Ss(n);
  const r = /* @__PURE__ */ new Map(), i = /* @__PURE__ */ new Set();
  let o = null, s = [], a = !1, l;
  const c = () => r.size === 0 ? rs(t.revision, o ?? "edit") : Nu(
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
    return Ty(y, s) ? s : (s = y, (x = e.onDirtyChange) == null || x.call(e, [...y]), y);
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
      const y = Cu(v, t);
      for (const x of y) {
        const S = Ii(x);
        r.has(S) && r.delete(S), r.set(S, x);
      }
      return o = o === null || o === v.kind ? v.kind : "mixed", m();
    },
    remove(v) {
      return l.status === "committed" || l.status === "cancelled" || !r.delete(Ii(v)) ? !1 : (m(), !0);
    },
    refresh(v) {
      return l.status === "committed" || l.status === "cancelled" ? l.plan : (t = Ss(v), m("editing", null));
    },
    confirm(v) {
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
      const x = y.validTargets.map((U) => ({ rowKey: U.rowKey, colKey: U.colKey })), S = (U, oe, ae = x, j) => ({
        kind: U,
        message: oe,
        targets: ae,
        expectedRevision: t.revision,
        ...j !== void 0 ? { actualRevision: j } : {}
      });
      let k, N = !1;
      try {
        k = v ?? ((V = e.getSnapshot) == null ? void 0 : V.call(e));
      } catch {
        N = !0;
      }
      if (!k) {
        const U = S(
          "unavailable",
          N ? "The current cell state could not be read. Refresh before saving." : "Fresh cell state is required before saving. Refresh and try again."
        ), oe = l.status === "stale" && l.conflict ? l.conflict : U;
        return l = { ...l, status: "stale", conflict: oe }, f(), { ok: !1, reason: "conflict", conflict: oe, plan: y };
      }
      const M = new Set(k.rowKeys), F = new Map(k.columns.map((U) => [U.key, U]));
      if (k.locked) {
        const U = S("locked", "This version is locked.", x, k.revision);
        return l = { ...l, status: "stale", conflict: U }, f(), { ok: !1, reason: "conflict", conflict: U, plan: y };
      }
      const E = [], w = [], I = [];
      for (const U of y.validTargets) {
        const oe = { rowKey: U.rowKey, colKey: U.colKey }, ae = F.get(U.colKey);
        if (!M.has(U.rowKey) || !ae) {
          E.push(oe);
          continue;
        }
        if (ae.editable === !1) {
          w.push(oe);
          continue;
        }
        if (e.canEdit) {
          let J;
          try {
            J = e.canEdit(oe, k);
          } catch {
            J = !1;
          }
          if (!(typeof J == "boolean" ? J : J.allowed)) {
            w.push(oe);
            continue;
          }
        }
        const j = k.readValue(U.rowKey, U.colKey);
        Object.is(j, U.baseline) || I.push(oe);
      }
      let R = null;
      if (E.length > 0 ? R = S("missing-target", "Some target cells were moved or removed. Review the refreshed draft.", E, k.revision) : w.length > 0 ? R = S("permission", "Some target cells are no longer editable.", w, k.revision) : I.length > 0 ? R = S("baseline", "The underlying values changed since this edit began.", I, k.revision) : k.revision !== t.revision && (R = S("revision", "The grid changed since this edit began. Review the refreshed draft.", x, k.revision)), R)
        return l = { ...l, status: "stale", conflict: R }, f(), { ok: !1, reason: "conflict", conflict: R, plan: y };
      const D = Mu(y);
      a = !0;
      try {
        e.commit(D);
      } catch (U) {
        a = !1;
        const oe = U instanceof Error ? U.message : String(U);
        return l = { ...l, error: oe }, f(), { ok: !1, reason: "commit-failed", error: oe, plan: y };
      }
      return a = !1, s = [], (q = e.onDirtyChange) == null || q.call(e, []), l = {
        ...l,
        status: "committed",
        conflict: null,
        error: null,
        dirtyKeys: []
      }, f(), { ok: !0, batch: D, plan: y };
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
const Ay = [
  "draft",
  "detail",
  "structural",
  "action",
  "inert"
];
function Ry(n) {
  return !!n && typeof n == "object" && typeof n.has == "function";
}
function ro(n, e) {
  const t = [];
  if (!Ry(n)) {
    if (Array.isArray(n))
      for (const r of n)
        Number.isInteger(r) && r >= 0 && r < e && t.push(r);
    return t;
  }
  for (const r of n)
    Number.isInteger(r) && r >= 0 && r < e && t.push(r);
  return t;
}
function io(n, e, t, r) {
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
function Iy(n, e, t) {
  if (!n || e <= 0 || t <= 0) return [];
  const r = [];
  if ("ranges" in n) {
    for (const o of n.ranges ?? []) r.push(o);
    r.push(...io(ro(n.rows, e), "rows", e, t)), r.push(...io(ro(n.columns, t), "columns", e, t));
  } else {
    const o = n, s = o.current;
    s != null && s.range && s.range.width > 0 && s.range.height > 0 && r.push(s.range);
    for (const a of (s == null ? void 0 : s.rangeStack) ?? [])
      a && a.width > 0 && a.height > 0 && r.push(a);
    r.push(...io(ro(o.rows, e), "rows", e, t)), r.push(...io(ro(o.columns, t), "columns", e, t));
  }
  const i = [];
  for (const o of r) {
    const s = Math.max(0, Math.trunc(o.x)), a = Math.max(0, Math.trunc(o.y)), l = Math.min(t, Math.trunc(o.x) + Math.trunc(o.width)) - s, c = Math.min(e, Math.trunc(o.y) + Math.trunc(o.height)) - a;
    l > 0 && c > 0 && i.push({ x: s, y: a, width: l, height: c });
  }
  return i;
}
function* Eu(n, e) {
  const t = e.rowKeys.length, r = e.columns.length, i = Iy(n, t, r);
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
function Dy(n, e) {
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
function Tu(n, e) {
  const { bounds: t, revision: r, readCell: i, reducers: o } = n, s = t.hiddenRows instanceof Set ? t.hiddenRows : new Set(t.hiddenRows ?? []), a = new Set(e.excludedRoles ?? Ay), l = o.map((v) => v.init()), c = new Array(o.length).fill(0), u = new Array(o.length).fill(0);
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
      } catch (M) {
        return g = M instanceof Error ? M.message : String(M), { ok: !1, error: g };
      }
      const N = Dy(k, S);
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
        const S = y.id;
        try {
          const k = y.finish(l[x]), N = c[x], M = k.status ?? (k.value === null ? N === 0 ? "empty" : "error" : "ok");
          return {
            id: S,
            value: k.value,
            ...k.unit !== void 0 ? { unit: k.unit } : {},
            contributing: N,
            skipped: u[x],
            status: M,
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
function $y(n, e = {}) {
  var a, l;
  const { selection: t, bounds: r } = n, i = Math.max(1, Math.trunc(e.checkEvery ?? 512)), o = Tu(n, e);
  let s = 0;
  for (const c of Eu(t, r)) {
    if (s++, s % i === 0 && ((a = e.shouldCancel) != null && a.call(e))) return o.cancelled();
    if (!o.addCell(c).ok) return o.result();
    if (s % i === 0 && ((l = e.shouldCancel) != null && l.call(e))) return o.cancelled();
  }
  return o.result();
}
function Hi(n, e) {
  return n.error !== void 0 || n.blank === !0 || typeof n.value != "number" || !Number.isFinite(n.value) || e.kind !== void 0 && n.kind !== e.kind || e.unit !== void 0 && n.unit !== e.unit ? !1 : e.accepts ? e.accepts(n) : !0;
}
function Au() {
  return { sum: 0, count: 0, unitKey: null, mixed: !1 };
}
function Ru(n, e) {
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
function Ly(n = {}) {
  const e = n.accepts ?? ((t) => t.error === void 0 && t.blank !== !0 && t.value !== null && t.value !== void 0);
  return {
    id: n.id ?? "count",
    accepts: e,
    init: () => 0,
    add: (t) => t + 1,
    finish: (t) => ({ value: t, status: t === 0 ? "empty" : "ok" })
  };
}
function Py(n = {}) {
  return {
    id: n.id ?? "sum",
    accepts: (e) => Hi(e, n),
    init: Au,
    add: Ru,
    finish: (e) => e.mixed ? { value: null, status: "mixed" } : e.count === 0 ? { value: null, status: "empty" } : { value: e.sum, ...e.unit !== void 0 ? { unit: e.unit } : {} }
  };
}
function zy(n = {}) {
  return {
    id: n.id ?? "mean",
    accepts: (e) => Hi(e, n),
    init: Au,
    add: Ru,
    finish: (e) => e.mixed ? { value: null, status: "mixed" } : e.count === 0 ? { value: null, status: "empty" } : {
      value: e.sum / e.count,
      ...e.unit !== void 0 ? { unit: e.unit } : {}
    }
  };
}
function Iu(n, e) {
  return {
    id: e.id ?? n,
    accepts: (t) => Hi(t, e),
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
function Oy(n = {}) {
  return Iu("min", n);
}
function Fy(n = {}) {
  return Iu("max", n);
}
function By(n = {}) {
  return {
    id: n.id ?? "range",
    accepts: (e) => Hi(e, n),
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
function Bb(n = {}) {
  const e = Math.max(1, Math.trunc(n.maxValues ?? 1e5));
  return {
    id: n.id ?? "median",
    accepts: (t) => Hi(t, n),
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
function Kb(n = {}) {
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
function Hb(n = {}) {
  const e = [], t = (r, i) => r ?? i;
  return t(n.count, !0) && e.push(Ly()), t(n.sum, !0) && e.push(Py()), t(n.mean, !0) && e.push(zy()), t(n.min, !0) && e.push(Oy()), t(n.max, !0) && e.push(Fy()), t(n.range, !0) && e.push(By()), e;
}
function Ky(n, e = {}) {
  const t = Math.max(1, Math.trunc(e.chunkSize ?? 2e3)), r = e.schedule ?? ((l) => setTimeout(l, 0));
  let i = !1;
  const o = () => {
    var l;
    return i || (((l = e.isCancelled) == null ? void 0 : l.call(e)) ?? !1);
  }, s = Tu(n, e);
  return {
    promise: new Promise((l) => {
      if (o()) {
        l(s.cancelled());
        return;
      }
      const c = Eu(n.selection, n.bounds), u = () => {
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
function _b(n, e = {}) {
  const t = e.enabled ?? !0, r = e.chunked ?? !0, i = e.chunkSize, [o, s] = ie({ status: "idle", result: null });
  return ue(() => {
    if (!t || !n) {
      s({ status: "idle", result: null });
      return;
    }
    let a = !0;
    if (s({ status: "pending", result: null }), !r) {
      const c = $y(n);
      return s(hl(c)), () => {
        a = !1;
      };
    }
    const l = Ky(n, {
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
function Hy(n) {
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
const oo = "inline-flex items-center gap-x-3 gap-y-1 rounded-[var(--ui-radius-btn)] border border-zinc-200/80 bg-white/95 px-2.5 py-1 text-xs text-zinc-700 shadow-sm dark:border-zinc-700 dark:bg-zinc-900/95 dark:text-zinc-200";
function jb({
  state: n,
  format: e = Hy,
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
  const { icon: d, box: f } = Li(), [h, m] = ie(null), g = C(null);
  if (ue(() => () => {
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
        className: `${oo} ${c}`,
        children: /* @__PURE__ */ p("span", { className: "text-[color:var(--ui-text-faint)]", children: i })
      }
    );
  if (n.status === "error" || !n.result) {
    const N = n.error ?? ((k = n.result) == null ? void 0 : k.error) ?? o;
    return /* @__PURE__ */ p(
      "div",
      {
        ...v,
        role: "status",
        "aria-label": t,
        "data-stats-status": "error",
        className: `${oo} ${c}`,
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
        className: `${oo} ${c}`,
        children: /* @__PURE__ */ p("span", { className: "text-[color:var(--ui-text-faint)]", children: r })
      }
    );
  const S = (N, M) => {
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
      className: `${oo} flex-wrap ${c}`,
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
                  onClick: () => S(N, M),
                  className: "inline-flex items-center justify-center rounded text-[color:var(--ui-text-faint)] hover:text-[color:var(--ui-text)] hover:bg-black/5 dark:hover:bg-white/10",
                  style: { width: f, height: f },
                  children: E ? /* @__PURE__ */ p(Sr, { size: d, strokeWidth: 2, "aria-hidden": !0 }) : /* @__PURE__ */ p(ad, { size: d, strokeWidth: 2, "aria-hidden": !0 })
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
function _y(n) {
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
function Wb(n) {
  const e = n.origin ?? (n.relative ? "relative" : n.overridden ? "explicit" : n.inherited ? "inherited" : "computed"), t = e === "explicit" || e === "relative", r = n.canReset ?? (n.overridden !== void 0 || n.relative !== void 0 ? n.overridden === !0 || n.relative === !0 : t);
  return _y({
    value: n.value,
    origin: e,
    ...n.rawOverride !== void 0 ? { rawOverride: n.rawOverride } : {},
    ...n.explanation !== void 0 ? { explanation: n.explanation } : {},
    canReset: r,
    ...n.resetLabel !== void 0 ? { resetLabel: n.resetLabel } : {},
    ...n.sourceKey !== void 0 ? { sourceKey: n.sourceKey } : {}
  });
}
const Du = {
  computed: "Computed",
  inherited: "Inherited",
  default: "Default",
  explicit: "Explicit value",
  relative: "Relative override"
};
function qb(n) {
  return Du[n];
}
function jy(n) {
  var a, l;
  const e = n.origin === "computed" || n.origin === "inherited" || n.origin === "default", t = n.origin === "relative", r = Du[n.origin], i = (a = n.explanation) == null ? void 0 : a.trim(), o = (l = n.rawOverride) == null ? void 0 : l.trim();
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
function Wy(n) {
  return n.canReset === !0;
}
function qy(n) {
  var e;
  return ((e = n.resetLabel) == null ? void 0 : e.trim()) || "Reset to calculated";
}
function Vy(n) {
  return n == null ? "" : String(n);
}
function Vb({
  ghost: n,
  format: e = Vy,
  onReset: t,
  resetLabel: r,
  expressionIndicator: i = "±",
  ariaLabel: o,
  testId: s,
  className: a = ""
}) {
  const { icon: l, box: c } = Li(), u = jy(n), d = e(n.value), f = u.tone === "muted" ? "text-[color:var(--ui-text-muted)]" : "text-[color:var(--ui-text)]", h = !!t && Wy(n), m = r || qy(n), g = /* @__PURE__ */ A(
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
function Yy(n, e = {}) {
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
function Yb(n, e = "iso") {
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
function Uy(n) {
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
function $u(n, e) {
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
const Gy = /^([01]\d|2[0-3]):([0-5]\d)$/;
function Jy(n) {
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
function Lu(n) {
  const e = Gy.exec(String(n ?? "").trim());
  return e ? Number(e[1]) * 60 + Number(e[2]) : null;
}
function Xy(n, e = "24h") {
  const t = Lu(n);
  if (t === null) return String(n ?? "");
  const r = Math.floor(t / 60), i = t % 60;
  return e === "12h" ? `${r % 12 || 12}:${String(i).padStart(2, "0")} ${r < 12 ? "AM" : "PM"}` : `${String(r).padStart(2, "0")}:${String(i).padStart(2, "0")}`;
}
function Qy(n, e) {
  const t = Lu(n);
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
function Zy(n, e = {}) {
  if (!Number.isFinite(n)) return "";
  const t = n < 0, r = Math.round(Math.abs(n)), i = Math.floor(r / 60), o = r % 60, s = t ? "-" : "", a = e.style ?? "h-m";
  return a === "elapsed" ? `${s}${i}:${String(o).padStart(2, "0")}` : a === "compact" ? i > 0 && o > 0 ? `${s}${i}h${o}m` : i > 0 ? `${s}${i}h` : `${s}${o}m` : i > 0 && o > 0 ? `${s}${i}h ${o}m` : i > 0 ? `${s}${i}h` : `${s}${o}m`;
}
function ev(n) {
  return n === "×" ? "*" : n === "÷" ? "/" : n === "+" || n === "-" || n === "*" || n === "/" ? n : null;
}
function tv(n) {
  const e = String(n ?? "").trimStart();
  if (!e) return { status: "empty" };
  const t = ev(e[0]);
  if (!t)
    return {
      status: "invalid",
      code: "unsupported-operator",
      message: "Start a typed adjustment with +, -, × or ÷."
    };
  const r = e.slice(1).trim();
  return r ? { status: "ready", operator: t, operand: r } : { status: "incomplete", operator: t };
}
function nv(n) {
  return n === "*" ? "×" : n === "/" ? "÷" : n;
}
function rv(n) {
  const e = String(n ?? "").trim();
  if (!/^(?:\d+(?:\.\d+)?|\.\d+)$/.test(e))
    return { ok: !1, code: "invalid-scalar", message: "Enter a number to multiply or divide by." };
  const t = Number(e);
  return Number.isFinite(t) ? { ok: !0, value: t } : { ok: !1, code: "invalid-scalar", message: "Enter a finite number." };
}
function iv(n, e, t, r) {
  if (e === "*" || e === "/")
    return { ok: !1, code: "unsupported-operator", message: "Dates accept only + or - calendar offsets." };
  const i = Uy(t);
  if (i.status === "empty") return { ok: !1, code: "unsupported-operand", message: "Enter a calendar offset like 1d, 2w or 1mo." };
  if (i.status === "invalid")
    return i.code === "date-time-unit" ? { ok: !1, code: "date-time-unit", message: i.message } : { ok: !1, code: "unsupported-operand", message: i.message };
  const o = i.value, s = e === "-" ? { months: -o.months, days: -o.days } : o, l = (r ?? $u)(n, s);
  return l.status === "valid" ? { ok: !0, value: l.value } : l.status === "invalid" ? { ok: !1, code: l.code, message: l.message } : { ok: !1, code: "unsupported-operand", message: "Enter a calendar offset." };
}
function ov(n, e, t) {
  if (e === "*" || e === "/")
    return { ok: !1, code: "unsupported-operator", message: "Clocks cannot be multiplied or divided." };
  if (/\d\s*(?:mo|[dwy])/.test(t.trim().toLowerCase()))
    return { ok: !1, code: "unsupported-operand", message: "Clocks accept elapsed durations like 30m or 2h 5m." };
  const r = sa(t);
  if (r.status === "empty") return { ok: !1, code: "unsupported-operand", message: "Enter an elapsed duration like 30m or 2h 5m." };
  if (r.status === "invalid") return { ok: !1, code: r.code, message: r.message };
  const i = e === "-" ? -r.value : r.value, o = Qy(n, i);
  return o ? { ok: !0, value: o.time, dayCarry: o.dayCarry } : { ok: !1, code: "invalid-clock", message: "Base clock is not a valid time." };
}
function sv(n, e, t, r) {
  if (e === "+" || e === "-") {
    if (/\d\s*(?:mo|[dwy])/.test(t.trim().toLowerCase()))
      return { ok: !1, code: "unsupported-operand", message: "Durations accept elapsed durations (h/m), not calendar offsets." };
    const l = sa(t);
    if (l.status === "empty") return { ok: !1, code: "unsupported-operand", message: "Enter an elapsed duration like 30m or 2h 5m." };
    if (l.status === "invalid") return { ok: !1, code: l.code, message: l.message };
    const c = e === "+" ? n + l.value : n - l.value;
    return c < 0 ? { ok: !1, code: "negative-duration", message: "Duration cannot be negative." } : { ok: !0, value: c === 0 ? 0 : c };
  }
  const i = rv(t);
  if (!i.ok) return i;
  if (e === "/" && i.value === 0)
    return { ok: !1, code: "zero-divisor", message: "Cannot divide by zero." };
  const o = e === "*" ? n * i.value : n / i.value;
  if (!Number.isFinite(o)) return { ok: !1, code: "invalid-scalar", message: "Result is not a finite duration." };
  const a = (r.round ?? Math.round)(o);
  return Number.isFinite(a) ? a < 0 ? { ok: !1, code: "negative-duration", message: "Duration cannot be negative." } : { ok: !0, value: a === 0 ? 0 : a } : { ok: !1, code: "invalid-scalar", message: "Result is not a finite duration." };
}
function av(n, e, t) {
  const r = tv(t);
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
  const a = n.format(e), l = n.format(s.value), c = nv(i);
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
function Ub(n = {}) {
  const e = n.shift ?? $u;
  return {
    kind: "date",
    supportedOperators: oa.date,
    parse: n.parse ?? ((t) => Yy(t, { ...n.order ? { order: n.order } : {} })),
    format: n.format ?? ((t) => t),
    adjust: n.adjust ?? ((t, r, i) => iv(t, r, i, e)),
    ...n.anchor ? { anchor: n.anchor } : {}
  };
}
function Gb(n = {}) {
  const e = n.style ?? "24h";
  return {
    kind: "clock",
    supportedOperators: oa.clock,
    parse: n.parse ?? Jy,
    format: n.format ?? ((t) => Xy(t, e)),
    adjust: n.adjust ?? ov,
    ...n.anchor ? { anchor: n.anchor } : {}
  };
}
function Jb(n = {}) {
  const e = n.style ?? "h-m", t = { ...n.round ? { round: n.round } : {} };
  return {
    kind: "duration",
    supportedOperators: oa.duration,
    parse: n.parse ?? sa,
    format: n.format ?? ((r) => Zy(r, { style: e })),
    adjust: n.adjust ?? ((r, i, o) => sv(r, i, o, t)),
    ...n.anchor ? { anchor: n.anchor } : {}
  };
}
function Xb(n, e, t, r = {}) {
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
function Qb(n, e) {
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
function Pu(n, e) {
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
    const m = av(h.adapter, h.value, t);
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
function Zb(n, e, t) {
  const r = e.map((i) => ({
    key: i.key,
    value: i.value,
    adapter: n
  }));
  return Pu(r, t);
}
function ex(n, e) {
  return Pu(n, e);
}
function dr(n) {
  return String(n ?? "").trim().replace(/^=/, "").trim();
}
function tx(n) {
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
function zu(n, e) {
  const t = String(n ?? ""), r = Jr(e, t.length), i = t.slice(0, r), o = /[A-Za-z_][A-Za-z0-9_]*$/.exec(i), s = o ? o[0] : "";
  return { start: i.length - s.length, end: r, text: s };
}
function lv(n, e, t, r) {
  const i = String(n ?? ""), o = Jr(e, i.length);
  let s, a;
  return r ? (s = Jr(r.start, i.length), a = Math.max(s, Jr(r.end, i.length))) : (s = zu(i, o).start, a = o), { next: i.slice(0, s) + t + i.slice(a), caret: s + t.length };
}
function cv(n, e, t = {}) {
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
function Ou(n, e) {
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
function Fu(n, e = {}) {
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
function nx(n, e = {}) {
  return (t) => {
    if (e.enabled && !e.enabled(t)) return null;
    const r = (e.query ? e.query(t) : t.fragment.text).trim();
    if (!r && !e.openOnEmpty) return null;
    const i = r ? Ou(n, r) : [...n];
    if (i.length === 0) return null;
    const o = Fu(i, {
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
function uv(n) {
  return {
    id: n.id,
    label: n.label,
    ...n.detail ? { detail: n.detail } : {},
    ...n.group ? { group: n.group } : {},
    ...n.disabled ? { disabled: !0 } : {},
    ...n.keywords ? { keywords: n.keywords } : {}
  };
}
function rx({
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
  inputClassName: N = "",
  panelWidth: M = "min(440px, calc(100vw - 16px))",
  testId: F
}) {
  const E = dr(e), [w, I] = ie(E), [R, D] = ie(E.length), [V, q] = ie(!1), [U, oe] = ie(!1), [ae, j] = ie(null), J = C(null), ce = C(null), Re = C(null), $ = C(!1), Fe = C(a === !0), De = C(!1), Ce = C(a === !0), le = C(E.length), ge = C("stay"), xe = C(null), we = C(w);
  we.current = w;
  const P = C(R);
  P.current = R;
  const W = Xr(), K = Li();
  ue(() => {
    if (!V && !a) {
      const H = dr(e);
      I(H), D(H.length);
    }
  }, [e, V]), ue(() => {
    if (v) {
      q(!1);
      const H = dr(e);
      I(H), D(H.length);
    }
  }, [v]), ue(() => {
    if (S && !v) {
      const H = J.current;
      if (!H) return;
      H.focus(), H.setSelectionRange(w.length, w.length);
    }
  }, []), ue(() => {
    const H = a === !0;
    Fe.current = H, Ce.current && !H && De.current && (De.current = !1, requestAnimationFrame(() => {
      const Ee = J.current;
      if (!Ee || !Ee.isConnected) return;
      Ee.focus();
      const We = Math.min(le.current, Ee.value.length);
      Ee.setSelectionRange(We, We), D(We);
    })), Ce.current = H;
  }, [a]);
  const fe = () => {
    const H = J.current;
    H && D(H.selectionStart ?? H.value.length);
  }, ye = te(() => {
    const H = dr(e);
    I(H), D(H.length), xe.current = null, j(null), r == null || r(H), requestAnimationFrame(() => {
      const Ee = J.current;
      !Ee || Ee.ownerDocument.activeElement !== Ee || Ee.setSelectionRange(H.length, H.length);
    });
  }, [r, e]), Ke = te((H = "stay") => {
    if ($.current) return;
    const Ee = dr(we.current), We = Ee !== e;
    xe.current = we.current, We && (I(Ee), r == null || r(Ee)), t(Ee, { changed: We, movement: H });
  }, [t, r, e]), Se = te(() => {
    v || !s || (le.current = R, Fe.current = !0, De.current = !0, s());
  }, [R, s, v]), je = te((H, Ee) => {
    if (v) return we.current;
    const We = we.current, Pe = J.current, Ct = Pe && Pe.ownerDocument.activeElement === Pe ? Pe.selectionStart ?? P.current : P.current, ze = lv(We, Ct, H, Ee ?? null);
    return we.current = ze.next, P.current = ze.caret, le.current = ze.caret, I(ze.next), D(ze.caret), j(null), xe.current = null, r == null || r(ze.next), requestAnimationFrame(() => {
      const nt = J.current;
      if (!nt) return;
      nt.focus();
      const sn = Math.min(ze.caret, nt.value.length);
      nt.setSelectionRange(sn, sn);
    }), ze.next;
  }, [r, v]);
  Ns(n, () => ({
    insert(H, Ee) {
      je(H, Ee ?? null);
    },
    focus() {
      requestAnimationFrame(() => {
        const H = J.current;
        if (!H || !H.isConnected) return;
        H.focus();
        const Ee = Math.min(P.current, H.value.length);
        H.setSelectionRange(Ee, Ee);
      });
    },
    getDraft: () => we.current,
    getCaret: () => P.current
  }), [je]);
  const tt = (H) => {
    if (v) return;
    const Ee = je(H.insert, H.replaceRange ?? null);
    c == null || c(H, Ee);
  }, ve = zu(w, R), z = !v && V && !a && !Fe.current && !U && ae !== w && l ? l({ draft: w, caret: R, fragment: ve, empty: w.length === 0 }) : null, ee = Ue(
    () => ((z == null ? void 0 : z.items) ?? []).map(uv),
    [z]
  ), pe = Ue(
    () => ((z == null ? void 0 : z.groups) ?? []).map((H) => ({ key: H.key, label: H.label })),
    [z]
  ), re = !!z && ee.length > 0, Z = (z == null ? void 0 : z.query) ?? "", Te = `${Z}:${ee.map((H) => H.id).join("|")}`, Ie = !v && (V || a) && u ? u(w) : null, et = Ie == null ? void 0 : Ie.error, Ye = Ue(() => !d || v || et || !w ? [] : cv(w, d(w), { valid: !0 }), [d, w, et, v]), _ = Ye.some((H) => H.kind === "reference"), me = (H) => {
    if (v) return;
    const Ee = H.target.value;
    let We = H.target.selectionStart ?? Ee.length;
    if (j(null), xe.current = null, Ee.startsWith("=")) {
      const Pe = Ee.slice(1), Ct = Math.max(0, Math.min(Pe.length, We - 1));
      I(Pe), D(Ct), r == null || r(Pe), o == null || o(), requestAnimationFrame(() => {
        const ze = J.current;
        if (!ze) return;
        const nt = Math.min(Ct, ze.value.length);
        ze.setSelectionRange(nt, nt);
      });
      return;
    }
    We = Math.max(0, Math.min(Ee.length, We)), I(Ee), D(We), r == null || r(Ee);
  }, Ge = (H) => {
    var Ee, We, Pe;
    if (v) {
      H.key === "Escape" && g && H.stopPropagation();
      return;
    }
    if (!(tn(H.nativeEvent) || U)) {
      if (H.key === "F1" && s) {
        H.preventDefault(), H.stopPropagation(), Se();
        return;
      }
      if (re) {
        if (H.key === "ArrowDown" || H.key === "ArrowUp") {
          H.preventDefault(), H.stopPropagation(), (Ee = Re.current) == null || Ee.moveHighlight(H.key === "ArrowDown" ? 1 : -1);
          return;
        }
        if ((H.key === "Enter" || H.key === "Tab") && !H.shiftKey && (We = Re.current) != null && We.activateHighlighted()) {
          H.preventDefault(), H.stopPropagation();
          return;
        }
        if (H.key === "Escape") {
          H.preventDefault(), H.stopPropagation(), j(w);
          return;
        }
      }
      if (H.key === "Enter") {
        if (H.preventDefault(), H.stopPropagation(), et && h) return;
        Ke("stay");
        return;
      }
      if (H.key === "Tab") {
        const Ct = H.shiftKey ? "shift-tab" : "tab";
        if (et && h) {
          H.preventDefault();
          return;
        }
        m ? (H.preventDefault(), H.stopPropagation(), Ke(Ct)) : ge.current = Ct;
        return;
      }
      H.key === "Escape" && (H.preventDefault(), g && H.stopPropagation(), $.current = !0, xe.current = null, ye(), i == null || i(), (Pe = J.current) == null || Pe.blur());
    }
  }, Be = () => {
    if (Fe.current || a === !0) return;
    if (q(!1), j(null), v) {
      ye();
      return;
    }
    if ($.current) {
      $.current = !1;
      const Pe = dr(e);
      I(Pe), D(Pe.length);
      return;
    }
    if (xe.current === we.current) return;
    const Ee = ge.current;
    ge.current = "stay";
    const We = u ? u(we.current) : null;
    We != null && We.error && h || Ke(Ee);
  }, Le = {
    ..._ ? { color: "transparent", caretColor: "var(--ui-input-text)" } : {},
    ...s ? { paddingRight: `${K.box + 8}px` } : {}
  }, Zt = !!(Ie != null && Ie.error) && Ie.error === Ie.result, Ht = !!Ie && (f || !!Ie.error);
  return /* @__PURE__ */ A(
    "div",
    {
      "data-formula-input-root": !0,
      ...F ? { "data-testid": F } : {},
      className: `relative inline-flex flex-col gap-1 ${k}`,
      onMouseDown: (H) => {
        H.target !== J.current && H.preventDefault();
      },
      children: [
        /* @__PURE__ */ A("div", { ref: ce, className: "relative inline-flex w-full items-center", children: [
          _ && /* @__PURE__ */ p(
            "div",
            {
              "aria-hidden": "true",
              "data-formula-decorations": !0,
              className: `${rr("md")} pointer-events-none absolute inset-0 select-none whitespace-pre overflow-hidden border-transparent bg-transparent`,
              style: { paddingRight: s ? `${K.box + 8}px` : void 0 },
              children: Ye.map((H) => H.kind === "reference" && H.decoration ? /* @__PURE__ */ p(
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
              ref: J,
              type: "text",
              role: "combobox",
              "aria-label": y,
              "aria-expanded": re,
              "aria-autocomplete": "list",
              "aria-invalid": et ? !0 : void 0,
              "aria-describedby": et ? W : void 0,
              value: w,
              readOnly: v,
              placeholder: x,
              spellCheck: !1,
              autoComplete: "off",
              className: `${rr("md")} relative w-full ${N}`,
              style: Le,
              onChange: me,
              onKeyDown: Ge,
              onKeyUp: fe,
              onClick: fe,
              onSelect: fe,
              onCompositionStart: () => {
                oe(!0), j(null);
              },
              onCompositionEnd: () => {
                oe(!1), fe();
              },
              onFocus: () => {
                v || (q(!0), j(null), xe.current = null, $.current = !1, a !== !0 && (Fe.current = !1), fe());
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
              onMouseDown: (H) => {
                v || (H.preventDefault(), H.stopPropagation());
              },
              onClick: (H) => {
                v || (H.preventDefault(), H.stopPropagation(), Se());
              },
              className: "absolute right-1.5 z-10 inline-flex items-center justify-center rounded text-[color:var(--ui-text-faint)] hover:text-[color:var(--ui-text-strong)] hover:bg-[var(--ui-item-hover-bg)] disabled:opacity-40 disabled:pointer-events-none",
              style: { width: K.box, height: K.box },
              children: /* @__PURE__ */ p(ld, { size: K.icon, strokeWidth: 2, "aria-hidden": "true" })
            }
          )
        ] }),
        Ht && Ie && /* @__PURE__ */ A(
          "div",
          {
            "data-formula-preview": !0,
            "data-formula-error": et ? "true" : "false",
            className: "flex flex-wrap items-baseline gap-x-2 gap-y-0.5 px-0.5 text-xs leading-snug",
            children: [
              Ie.equation && /* @__PURE__ */ A("span", { className: "tabular-nums text-[color:var(--ui-text-muted)]", "data-formula-equation": !0, children: [
                Ie.equation.left,
                " ",
                Ie.equation.right,
                " → ",
                Ie.equation.result
              ] }),
              /* @__PURE__ */ p(
                "span",
                {
                  "data-formula-result": !0,
                  ...Zt ? { id: W, role: "alert" } : {},
                  className: et ? "font-semibold text-red-600 dark:text-red-400" : "font-semibold text-[color:var(--ui-text-strong)]",
                  children: Ie.result
                }
              ),
              Ie.error && !Zt && /* @__PURE__ */ p("span", { id: W, role: "alert", className: "text-red-600 dark:text-red-400", children: Ie.error }),
              Ie.detail && /* @__PURE__ */ p("span", { "data-formula-detail": !0, className: "break-words text-[color:var(--ui-text-muted)]", children: Ie.detail })
            ]
          }
        ),
        re && z && /* @__PURE__ */ p(
          wu,
          {
            ref: Re,
            mode: "inline",
            hideTrigger: !0,
            open: !0,
            anchorRef: ce,
            placeholder: "Formula suggestions",
            items: ee,
            groups: pe,
            browseAll: z.browseAll ?? pe.length === 0,
            browseExpanded: z.browseExpanded ?? (pe.length > 0 && !z.query),
            expandableGroups: z.expandableGroups ?? !1,
            groupExpandMode: "single",
            highlightOnOpen: z.highlightOnOpen ?? Z.trim().length > 0,
            query: Z,
            panelWidth: M,
            maxMenuHeight: 280,
            onOpenChange: (H) => {
              H || j(w);
            },
            onSelect: (H) => {
              const Ee = z.items.find((We) => We.id === H.id);
              Ee && tt(Ee);
            }
          },
          Te
        )
      ]
    }
  );
}
function ix({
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
  const [d, f] = ie(""), h = Ue(() => Ou(t, d), [t, d]), m = Ue(
    () => Fu(h, {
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
      footer: /* @__PURE__ */ p(tc, { children: /* @__PURE__ */ p(Hr, { variant: "ghost", onClick: e, children: "Close" }) }),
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
  pb as CardSection,
  $s as CheckMark,
  jl as Checkbox,
  Jv as Checklist,
  ab as ChromeHeader,
  sb as ContentRow,
  Bv as ContextMenu,
  Hv as ContextMenuDivider,
  Kv as ContextMenuItem,
  _v as ContextMenuSub,
  oa as DATE_TIME_SUPPORTED_OPERATORS,
  Ay as DEFAULT_STAT_EXCLUDED_ROLES,
  yu as DRAG_ACTIVATION_DISTANCE,
  Zd as DROPDOWN_MAX_HEIGHT,
  Gv as DatePicker,
  Wv as DialogProvider,
  _g as DragGrip,
  Kr as DropdownItem,
  Fi as DropdownMenu,
  Zl as DropdownSubmenu,
  zs as DropdownThemeContext,
  Lg as FONTS,
  Qv as FloatingChrome,
  Uv as FloatingToggle,
  zg as FontMenu,
  fb as FormatToolbar,
  ix as FormulaBrowserDialog,
  rx as FormulaInput,
  ly as GLIDE_COLUMN_STORE_PREFIX,
  ra as GLIDE_COLUMN_STORE_VERSION,
  Vb as GhostValueText,
  Ny as GlideColumnManagerDialog,
  zb as GlideViewMenu,
  it as IS_COARSE,
  jd as IS_TOUCH_CAPABLE,
  zf as ItemManagerDropdown,
  Vv as LongPressMenuProvider,
  nr as MORPH_EASE,
  Qt as MORPH_MS,
  Ts as MORPH_OPACITY_MS,
  Oi as MenuHighlightContext,
  Jl as MenuSearchContext,
  qs as Modal,
  tc as ModalFooter,
  Hr as ModalFooterButton,
  mb as MorphActionField,
  Yg as MorphSearchField,
  _l as NO_SELECTION_IDS,
  hb as NumberInput,
  gb as PickerField,
  Av as PopoutWindowContext,
  db as RICH_TEXT_STATE_IDLE,
  Xv as RadioList,
  $g as RichTextEditor,
  Bg as SCRUB_PX_PER_STEP,
  wu as SearchMenu,
  ob as SectionHeader,
  ib as Seg,
  yo as SelectionCheck,
  Hl as SelectionContext,
  ql as SelectionFooter,
  jb as SelectionStatsBar,
  lb as StructureControls,
  Ks as SubmenuContext,
  Fv as TAB_PILL,
  uh as TB_BTN,
  Ui as TB_BTN_ICON,
  dh as TB_DANGER,
  sc as TB_DIVIDER,
  fh as TB_INPUT,
  rb as TB_NUM,
  ph as TB_PICKER,
  Zv as TB_ROW_LABEL,
  hh as TB_SEG,
  eb as TB_TOGGLE,
  nb as TB_TOGGLE_OFF,
  tb as TB_TOGGLE_ON,
  Wl as TabFace,
  zv as ThemeProvider,
  Ov as ThemeScope,
  vg as Token,
  yg as TokenChipView,
  Ng as TokenCompounds,
  Gi as ToolButton,
  fr as Tooltip,
  As as ZOOM_FROM,
  Eb as activeGlideColumnPresetId,
  Qy as addClockMinutes,
  $u as applyCalendarOffset,
  Mb as applyGlideColumnPreset,
  Mu as buildEditCommitBatch,
  Zg as buildSearchMenuRows,
  my as builtInAllColumnsPreset,
  of as buttonCloudOf,
  Ug as canEditRecordItem,
  ta as clampNumber,
  Lu as clockMinutes,
  Yd as cloneOverlayClose,
  Q as coarsePx,
  Ob as commitEditOperation,
  Jg as composeEditedMultiText,
  $y as computeSelectionStats,
  Ky as computeSelectionStatsChunked,
  hf as countHidden,
  Ly as countReducer,
  nx as createCatalogSuggestionProvider,
  Gb as createClockAdapter,
  Ub as createDateAdapter,
  Jb as createDurationAdapter,
  Fb as createEditSession,
  ol as defaultGlideColumnLayout,
  Hb as defaultSelectionStatReducers,
  Hy as defaultSelectionStatView,
  Nb as deleteGlideColumnPreset,
  Ii as editCellKey,
  Ab as emptyGlideColumnStore,
  Ja as enterTarget,
  ub as escapeHtml,
  Xy as formatClockTime,
  nv as formatDateTimeOperator,
  Yb as formatDateValue,
  Zy as formatDurationValue,
  il as formatPickerValues,
  Cs as formulaCatalogCategory,
  Fu as formulaCatalogGroups,
  cv as formulaDecorationSegments,
  zu as formulaFragmentAt,
  Jd as frameFromParts,
  Sl as getCoarseScale,
  zi as getDropdownClasses,
  Lv as getHardwareKeyboard,
  $v as getLastPointerType,
  Wy as ghostCanReset,
  qb as ghostOriginLabel,
  jy as ghostPresentation,
  qy as ghostResetLabel,
  _y as ghostValue,
  Wb as ghostValueFromLayer,
  gy as glideColumnPresetList,
  fy as glideColumnReorderTargetIndex,
  Db as glideColumnStoreKey,
  oi as glideColumnZoneKeys,
  Ri as glideColumnZoneOfKey,
  dy as glideColumnZones,
  by as glidePresetNameError,
  xy as glidePresetWidths,
  Tb as groupGlideColumns,
  ba as groupSelectionState,
  oy as hasPickerMatch,
  rr as inputCls,
  lv as insertFormulaText,
  jg as isDragActivated,
  Lb as isGlideCellSelectable,
  tn as isImeConfirm,
  Yf as isInteractiveElement,
  jr as isLinkedBoundary,
  Rv as isPhoneViewport,
  as as isTouchLike,
  Eu as iterateSelectionCells,
  ws as lastPickerSegment,
  bs as linkedParentOf,
  Qg as matchSearchItem,
  Fy as maxReducer,
  zy as meanReducer,
  Bb as medianReducer,
  Ol as menuAttributesOf,
  $o as menuThemeOf,
  Oy as minReducer,
  xb as moveGlideColumn,
  wg as nearestChainEdge,
  tl as nearestDragTarget,
  El as nearestOverlayOrigin,
  hy as nextGlideColumnMove,
  Cu as normalizeEditOperation,
  ia as normalizeGlideColumnSpecs,
  mu as normalizeSpaces,
  Rl as observeFrame,
  dn as orderByCatalogue,
  Vr as overlayMorphEnabled,
  Uy as parseCalendarOffset,
  Jy as parseClockInput,
  Yy as parseDateInput,
  sa as parseDurationInput,
  Rb as parseGlideColumnStore,
  Xg as parseSearchTags,
  tv as parseTypedMathInput,
  ry as pickerCommittedKeys,
  tr as pickerItemKey,
  ku as pickerItemLabel,
  ty as pickerSegments,
  Xb as planDateTimeEntry,
  Zb as planDateTimeMath,
  ex as planDateTimeMathAcrossTargets,
  Qb as planDateTimePaste,
  Ey as planEditOperation,
  Vd as playOverlayClose,
  qd as playOverlayOpen,
  Ga as preprocessTokenHtml,
  yy as presetListFor,
  av as previewTypedMath,
  By as rangeReducer,
  vr as readFrame,
  $b as remapGlideSpan,
  Cb as renameGlideColumnPreset,
  py as reorderGlideColumn,
  kb as resetGlideColumnOrder,
  kg as resolveCompoundArrow,
  Nn as resolveGlideColumns,
  hr as resolvePickerSegment,
  rl as resolvePickerText,
  Gg as resolveRecordEdit,
  bb as revealGlideColumns,
  Wn as revealRowInScroller,
  Gd as safeAreaInsets,
  Xn as sameSelection,
  pg as sanitizeRichText,
  Sb as saveGlideColumnPreset,
  Kg as scrubbedValue,
  Ou as searchFormulaCatalog,
  ky as searchGlideColumns,
  xu as searchMenuContent,
  rf as segModeOf,
  Iy as selectionStatsRanges,
  Ib as serializeGlideColumnStore,
  Iv as setCoarseScale,
  wb as setGlideColumnFrozen,
  va as setSelected,
  uy as showAllGlideColumns,
  yb as snapshotGlideColumnLayout,
  tx as splitFormulaEntry,
  Fg as steppedValue,
  dr as stripFormulaEntryPrefix,
  cb as stripRichText,
  mg as stripTokenWrappers,
  Py as sumReducer,
  vb as toggleGlideColumn,
  ff as toggleSelected,
  _n as tokenChainAt,
  Wr as tokenChainAtBoundary,
  bg as tokenIndexAt,
  Ai as tokenKey,
  xg as tokenLinkFlags,
  Sg as tokenSpaceMarkerRanges,
  Kb as uniqueCountReducer,
  sy as unknownPickerValues,
  Dv as useCoarse,
  Do as useCoarseItemTap,
  bt as useCoarseScale,
  er as useCoarseSize,
  Ao as useCurrentDocument,
  $i as useCurrentWindow,
  jv as useDialog,
  Il as useDropdownPosition,
  Os as useDropdownTheme,
  _b as useGlideSelectionStats,
  Pv as useHardwareKeyboard,
  nc as useInputSize,
  Bs as useItemSize,
  rn as useKitTheme,
  Wd as useLastPointerType,
  qv as useLongPressOptOut,
  Hs as useMenuHighlight,
  Df as useMenuSearch,
  Io as useOverlayMorph,
  Es as usePopoutWindow,
  si as usePortalTarget,
  Fl as useRevealRowOnOpen,
  Kl as useSelection,
  pf as useSelectionContext,
  ch as useSlidingPill,
  Yv as useTouchMode,
  qg as useVerticalDragReorder,
  Wg as verticalDragTransforms,
  Ud as visualViewportBox,
  Pb as withGlideCellSelectable
};
