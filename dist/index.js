"use client";
import { jsx as p, jsxs as I, Fragment as pt } from "react/jsx-runtime";
import rt, { useContext as dn, createContext as fn, useState as re, useEffect as ce, useRef as S, useCallback as ne, useLayoutEffect as Ze, useMemo as Ue, useId as Mr, useImperativeHandle as Vs } from "react";
import * as Xe from "@radix-ui/react-dropdown-menu";
import { Minus as ic, Check as hr, Search as Rr, X as Hn, Pencil as oc, CopyPlus as Ys, Trash2 as Xi, RotateCcw as Ir, Plus as Ei, ChevronRight as ui, ChevronLeft as Us, ArrowUp as sc, ArrowDown as lc, ChevronDown as ln, Underline as ac, Strikethrough as cc, RemoveFormatting as uc, Link as dc, ChevronUp as fc, GripVertical as hc, Anchor as pc, Eye as oi, Lock as mc, PinOff as gc, Pin as yc, Columns3 as Js } from "lucide-react";
import { computePosition as bc, offset as Gs, flip as Xs, shift as Zs, size as vc, useFloating as xc, autoUpdate as wc } from "@floating-ui/react-dom";
import * as Ln from "@radix-ui/react-dialog";
import { createPortal as Mi, flushSync as kc } from "react-dom";
import { mergeAttributes as Sc, ReactNodeViewRenderer as Cc, NodeViewWrapper as Nc, useEditor as Tc, EditorContent as Ec } from "@tiptap/react";
import { PluginKey as un, Plugin as vn, Selection as Qn, TextSelection as en, NodeSelection as ir, AllSelection as Mc } from "@tiptap/pm/state";
import { DecorationSet as Yr, Decoration as Rc } from "@tiptap/pm/view";
import Ic from "@tiptap/starter-kit";
import Ac from "@tiptap/extension-placeholder";
import { TextStyle as Dc, FontFamily as $c, FontSize as Lc } from "@tiptap/extension-text-style";
import zc from "@tiptap/extension-color";
import Pc from "@tiptap/extension-link";
import Oc from "@tiptap/extension-underline";
import Fc from "@tiptap/suggestion";
import { Mention as Bc } from "@tiptap/extension-mention";
import { createRoot as _c } from "react-dom/client";
const Hc = "[data-modal-stack]", Kc = 'a[href], button, input, select, textarea, [tabindex], [contenteditable="true"], [role="button"], [role="link"], [role="menuitem"], [role="option"], [role="checkbox"], [role="radio"], [role="switch"], [role="tab"]', Zi = 'a[href], button:not(:disabled), input:not(:disabled), select:not(:disabled), textarea:not(:disabled), [tabindex]:not([tabindex="-1"]), [contenteditable="true"]', jc = 2, Wc = 4, di = /* @__PURE__ */ new WeakMap();
function fi(n) {
  if (!n || typeof n != "object") return !1;
  const e = n;
  return e.nodeType === 1 && typeof e.closest == "function" && typeof e.querySelectorAll == "function" && !!e.ownerDocument;
}
function qt(n) {
  if (!fi(n)) return !1;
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
function gn(n) {
  var r;
  if (!qt(n) || !n.isConnected) return !1;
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
function $n(n, e) {
  if (!gn(n)) return !1;
  try {
    n.focus();
  } catch {
    return !1;
  }
  return e.activeElement === n;
}
function Qi(n) {
  if (!qt(n) || !n.isConnected) return { next: [], prev: [] };
  const e = n.ownerDocument, t = Array.from(e.querySelectorAll(Zi)).filter((o) => qt(o) && o !== n && !n.contains(o) && gn(o)), r = [], i = [];
  for (const o of t) {
    const s = n.compareDocumentPosition(o);
    s & Wc ? r.push(o) : s & jc && i.unshift(o);
  }
  return { next: r, prev: i };
}
function qc(n) {
  let e = null;
  if (fi(n))
    e = n;
  else if (n && typeof n == "object") {
    const r = n.parentElement;
    fi(r) && (e = r);
  }
  if (!e) return null;
  const t = e.closest(Kc);
  return qt(t) ? t : qt(e) ? e : null;
}
function Vc(n) {
  return di.get(n);
}
function Yc() {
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
function Br(n) {
  let e = n ? Vc(n) : void 0;
  if (e || (e = Yc(), n && di.set(n, e)), !n || typeof n.addEventListener != "function" || e.installed) return e;
  e.installed = !0;
  const t = (l) => ({
    el: l,
    seq: ++e.seq,
    ...Qi(l)
  }), r = (l) => {
    e.lastRestore = null;
    const a = qc(l.target);
    e.pointer = a ? t(a) : null;
  }, i = (l) => {
    const a = l.target;
    qt(a) && a !== n.body && (e.lastRestore = null, e.focused = t(a));
  }, o = () => Uc(n);
  n.addEventListener("pointerdown", r, !0), n.addEventListener("click", r, !0), n.addEventListener("focusin", i, !0);
  const s = n.defaultView;
  return s == null || s.addEventListener("pagehide", o), s == null || s.addEventListener("beforeunload", o), e.cleanup = () => {
    n.removeEventListener("pointerdown", r, !0), n.removeEventListener("click", r, !0), n.removeEventListener("focusin", i, !0), s == null || s.removeEventListener("pagehide", o), s == null || s.removeEventListener("beforeunload", o);
  }, e;
}
function Uc(n) {
  var t;
  if (!n) return;
  const e = di.get(n);
  if (e)
    try {
      (t = e.cleanup) == null || t.call(e);
    } finally {
      e.cleanup = null, e.installed = !1, e.pointer = null, e.focused = null, e.lastRestore = null, di.delete(n);
    }
}
typeof document < "u" && Br(document);
function Jc(n, e) {
  var d, f;
  const t = Br(n), r = (h) => qt(h) && qt(e) && e.contains(h), i = qt(n.activeElement) && !r(n.activeElement) ? n.activeElement : null, o = i && gn(i) ? i : null, s = i ? ((d = t.focused) == null ? void 0 : d.el) === i ? t.focused.seq : ((f = t.pointer) == null ? void 0 : f.el) === i ? t.pointer.seq : 0 : 0, l = [t.pointer, t.focused].filter((h) => !!h && !r(h.el)).sort((h, m) => m.seq - h.seq)[0];
  let a = null, u = [], c = [];
  return l && l.seq > s ? gn(l.el) ? (a = l.el, { next: u, prev: c } = Qi(a)) : (u = l.next, c = l.prev) : o ? (a = o, { next: u, prev: c } = Qi(a)) : l && (u = l.next, c = l.prev), { doc: n, opener: a, next: u, prev: c, openSeq: ++t.openSeq };
}
function Gc(n, e) {
  const t = n.doc, r = Br(t), i = qt(t.activeElement) ? t.activeElement : null, o = !!i && fi(e) && e.contains(i), s = i && !o && gn(i) ? i : null;
  if (s) {
    const f = r.lastRestore;
    if (!(!!f && f.el === s && n.openSeq < f.openSeq)) return "kept";
  }
  const l = (f) => (r.lastRestore = { el: f, openSeq: n.openSeq }, "restored");
  if ($n(n.opener, t)) return l(n.opener);
  for (const f of n.next)
    if ($n(f, t)) return l(f);
  for (const f of n.prev)
    if ($n(f, t)) return l(f);
  const a = Array.from(t.querySelectorAll(Hc)).filter((f) => qt(f) && f.getAttribute("data-state") === "open" && !!f.ownerDocument && f.ownerDocument === t), u = a[a.length - 1] ?? null;
  if (u) {
    const f = Array.from(u.querySelectorAll(Zi)).find(gn) ?? null;
    if ($n(f, t)) return l(f);
    if (gn(u) && $n(u, t)) return l(u);
  }
  const c = t.querySelector('main, [role="main"]');
  if (qt(c) && gn(c)) {
    if ($n(c, t)) return l(c);
    const f = c.hasAttribute("tabindex");
    f || c.setAttribute("tabindex", "-1");
    let h = !1;
    try {
      c.focus(), h = t.activeElement === c;
    } catch {
      h = !1;
    }
    if (h)
      return f || c.addEventListener("blur", () => c.removeAttribute("tabindex"), { once: !0 }), l(c);
    f || c.removeAttribute("tabindex");
  }
  const d = Array.from(t.querySelectorAll(Zi)).find(gn) ?? null;
  return $n(d, t) ? l(d) : "none";
}
const ho = fn(null), Xc = ho.Provider;
function Zc({ value: n, children: e }) {
  return n != null && n.document && Br(n.document), /* @__PURE__ */ p(Xc, { value: n, children: e });
}
const $m = Object.assign(ho, {
  Provider: Zc
});
function po() {
  const n = dn(ho);
  return n != null && n.document && Br(n.document), n;
}
function pr() {
  const n = po();
  return n ? n.document.body : null;
}
function mo() {
  const n = po();
  return n ? n.document : typeof document < "u" ? document : null;
}
function _r() {
  return po() ?? (typeof window < "u" ? window : null);
}
const mr = typeof window < "u", Je = mr && window.matchMedia("(pointer: coarse)").matches, Qc = mr && (window.matchMedia("(any-pointer: coarse)").matches || navigator.maxTouchPoints > 0);
function Lm() {
  return mr && window.matchMedia("(max-width: 600px)").matches;
}
let Ri = 0.5;
const Ar = /* @__PURE__ */ new Set();
function zm(n) {
  Ri = Math.max(0, Math.min(1, n)), Ar.forEach((e) => e());
}
function Qs() {
  return Ri;
}
function Pm() {
  const [, n] = re(0);
  return ce(() => {
    const e = () => n((t) => t + 1);
    return Ar.add(e), () => {
      Ar.delete(e);
    };
  }, []), Je && Ri > 0;
}
function nt() {
  const [, n] = re(0);
  return ce(() => {
    const e = () => n((t) => t + 1);
    return Ar.add(e), () => {
      Ar.delete(e);
    };
  }, []), Ri;
}
function q(n, e, t) {
  return Je ? Math.round(n + (e - n) * t) : n;
}
function En(n, e) {
  const t = nt();
  return Je && t > 0 ? {
    padding: `${q(n.py, e.py, t)}px ${q(n.px, e.px, t)}px`,
    fontSize: `${q(n.fs, e.fs, t)}px`
  } : { padding: `${n.py}px ${n.px}px`, fontSize: `${n.fs}px` };
}
function el() {
  const n = nt(), e = Je && n > 0;
  return {
    box: e ? q(28, 36, n) : 20,
    icon: e ? q(16, 20, n) : 14
  };
}
function eo(n) {
  return n === "touch" || n === "pen";
}
let Gn = null;
const to = /* @__PURE__ */ new Set();
mr && window.addEventListener("pointerdown", (n) => {
  Gn = n.pointerType, to.forEach((e) => e());
}, !0);
function Om() {
  return Gn;
}
function eu() {
  const [, n] = re(0), e = S(Gn);
  return ce(() => {
    const t = () => {
      e.current !== Gn && (e.current = Gn, n((r) => r + 1));
    };
    return to.add(t), () => {
      to.delete(t);
    };
  }, []), Gn;
}
const tl = ["(any-hover: hover)", "(any-pointer: fine)"];
function nl() {
  return mr ? tl.some((n) => window.matchMedia(n).matches) : !1;
}
let hi = nl();
const no = /* @__PURE__ */ new Set();
function Xo(n) {
  hi !== n && (hi = n, no.forEach((e) => e()));
}
var qs;
if (mr) {
  const n = () => Xo(nl());
  for (const s of tl) {
    const l = window.matchMedia(s);
    (qs = l.addEventListener) == null || qs.call(l, "change", n);
  }
  window.addEventListener("focus", n), document.addEventListener("visibilitychange", n);
  const e = window.setInterval(() => {
    document.visibilityState === "visible" && n();
  }, 2e3);
  window.addEventListener("pagehide", () => window.clearInterval(e)), window.addEventListener("keydown", (s) => {
    s.isComposing || s.keyCode !== 229 && (s.key === "Enter" || s.key === "Backspace" || s.key === "Process" || s.key === "Unidentified" || Xo(!0));
  });
  let t = null, r = null;
  const i = "__penClick", o = /* @__PURE__ */ new Set(["color", "file", "date", "datetime-local", "month", "time", "week"]);
  window.addEventListener("pointerdown", (s) => {
    s.pointerType !== "pen" || s.button !== 0 || (t = { x: s.clientX, y: s.clientY });
  }, !0), window.addEventListener("pointerup", (s) => {
    if (s.pointerType !== "pen") return;
    const l = t;
    if (t = null, !l || Math.hypot(s.clientX - l.x, s.clientY - l.y) > 8) return;
    const a = s.target;
    if (!a || !a.isConnected) return;
    if (a instanceof HTMLInputElement && o.has(a.type)) {
      try {
        a.showPicker();
      } catch {
      }
      return;
    }
    const u = new MouseEvent("click", { bubbles: !0, cancelable: !0, view: window });
    u[i] = !0, r = { x: s.clientX, y: s.clientY, time: Date.now() }, a.dispatchEvent(u);
  }, !0), window.addEventListener("click", (s) => {
    s[i] || r && Date.now() - r.time < 1e3 && Math.hypot(s.clientX - r.x, s.clientY - r.y) < 12 && (s.preventDefault(), s.stopPropagation());
  }, !0);
}
function Fm() {
  return hi;
}
function Bm() {
  const [, n] = re(0);
  return ce(() => {
    const e = () => n((t) => t + 1);
    return no.add(e), () => {
      no.delete(e);
    };
  }, []), hi;
}
const Lt = 220, Rn = "cubic-bezier(0.32, 0.72, 0, 1)", go = 170, yo = 0.94;
function rl(n, e) {
  return `translate(${e.left - n.left}px, ${e.top - n.top}px) scale(${e.width / n.width}, ${e.height / n.height})`;
}
function er(n) {
  return n === !1 || typeof window > "u" ? !1 : !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
function pi(n, e, t, r) {
  const i = ++n.current, o = e.getBoundingClientRect();
  e.style.transition = "none", e.style.transform = rl(o, t), e.style.transformOrigin = "0 0", e.getBoundingClientRect(), requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      n.current === i && (e.style.transition = `transform ${Lt}ms ${Rn}, opacity 180ms ease`, e.style.transform = "none", window.setTimeout(() => {
        n.current === i && (e.style.transition = "", e.style.transform = "", e.style.transformOrigin = "", r == null || r());
      }, Lt + 80));
    });
  });
}
function il(n, e) {
  const t = e.left + e.width / 2, r = e.top + e.height / 2;
  return {
    x: t < n.left ? 0 : t > n.left + n.width ? 1 : 0.5,
    y: r < n.top ? 0 : r > n.top + n.height ? 1 : 0.5
  };
}
function ol(n, e) {
  const t = (e == null ? void 0 : e()) ?? null;
  if (!t) return { x: 0.5, y: 0.5 };
  const r = n.getBoundingClientRect();
  return il({ left: r.left, top: r.top, width: r.width, height: r.height }, t);
}
function tu(n, e, t, r) {
  const i = ++n.current;
  e.style.visibility = "", e.style.pointerEvents = "", e.style.transition = "none", e.style.transformOrigin = "50% 50%", e.style.transform = `scale(${yo})`, e.style.opacity = "0", e.getBoundingClientRect(), requestAnimationFrame(() => {
    n.current === i && requestAnimationFrame(() => {
      if (n.current !== i) return;
      const o = ol(e, t);
      e.style.transformOrigin = `${o.x * 100}% ${o.y * 100}%`, e.style.transition = `transform ${Lt}ms ${Rn}, opacity ${go}ms ease`, e.style.transform = "none", e.style.opacity = "", window.setTimeout(() => {
        n.current === i && (e.style.transition = "", e.style.transform = "", e.style.transformOrigin = "", e.style.opacity = "", r == null || r());
      }, Lt + 60);
    });
  });
}
function nu(n, e, t, r) {
  const i = ++n.current, o = { transition: e.style.transition, transform: e.style.transform, transformOrigin: e.style.transformOrigin, opacity: e.style.opacity, pointerEvents: e.style.pointerEvents, visibility: e.style.visibility }, s = ol(e, t);
  e.style.transition = `transform ${Lt}ms ${Rn}, opacity ${go}ms ease`, e.style.transformOrigin = `${s.x * 100}% ${s.y * 100}%`, e.style.transform = `scale(${yo})`, e.style.opacity = "0", e.style.pointerEvents = "none", window.setTimeout(() => {
    n.current === i && (e.style.visibility = "hidden", r == null || r(), requestAnimationFrame(() => {
      n.current !== i || e.isConnected || (e.style.transition = o.transition, e.style.transform = o.transform, e.style.transformOrigin = o.transformOrigin, e.style.opacity = o.opacity, e.style.pointerEvents = o.pointerEvents, e.style.visibility = o.visibility);
    }));
  }, Lt + 60);
}
function ru(n, e, t) {
  const r = n.cloneNode(!0), i = n.getBoundingClientRect(), o = i.width > 0 || i.height > 0 ? i : t ?? i;
  r.setAttribute("data-morph-clone", ""), r.setAttribute("aria-hidden", "true"), r.style.pointerEvents = "none", r.style.position = "fixed", r.style.left = `${o.left}px`, r.style.top = `${o.top}px`, r.style.margin = "0", r.style.visibility = "visible", r.style.transition = "none";
  const s = (e == null ? void 0 : e()) ?? null, l = s ? il({ left: o.left, top: o.top, width: o.width, height: o.height }, s) : { x: 0.5, y: 0.5 };
  r.style.transformOrigin = `${l.x * 100}% ${l.y * 100}%`, n.ownerDocument.body.appendChild(r), r.getBoundingClientRect(), requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      r.isConnected && (r.style.transition = `transform ${Lt}ms ${Rn}, opacity ${go}ms ease`, r.style.transform = `scale(${yo})`, r.style.opacity = "0", window.setTimeout(() => {
        r.isConnected && r.remove();
      }, Lt + 60));
    });
  });
}
function Ii(n) {
  const e = S(null), [t, r] = re(!1), i = S(null), o = S(0), s = ne((m) => {
    if (n.ref && (n.ref.current = m), m) {
      o.current = 0, e.current = m;
      const y = m.getBoundingClientRect();
      (y.width > 0 || y.height > 0) && (i.current = { left: y.left, top: y.top, width: y.width, height: y.height }), r(!0);
      return;
    }
    const g = e.current, v = ++o.current;
    queueMicrotask(() => {
      v === o.current && e.current === g && (e.current = null, r(!1), !(!g || !n.cloneOnUnmount || !a.current) && g.style.visibility !== "hidden" && er(f.current) && ru(g, c.current, i.current));
    });
  }, []), l = ne(() => {
    const m = e.current;
    if (!m || getComputedStyle(m).transform !== "none") return;
    const g = m.getBoundingClientRect();
    (g.width > 0 || g.height > 0) && (i.current = { left: g.left, top: g.top, width: g.width, height: g.height });
  }, []), a = S(n.visible);
  a.current = n.visible;
  const u = S(n.visible), c = S(n.anchor ?? null);
  c.current = n.anchor ?? null;
  const d = S(n.onClosed);
  d.current = n.onClosed;
  const f = S(n.morph !== !1);
  f.current = n.morph !== !1;
  const h = S(0);
  return Ze(() => {
    if (!t || !a.current || !er(f.current)) return;
    const m = e.current;
    m && tu(h, m, c.current);
  }, [t, n.visible]), ce(() => {
    if (!t || !a.current) return;
    let m = 0;
    const g = () => {
      m = 0, l(), m = requestAnimationFrame(g);
    };
    return m = requestAnimationFrame(g), () => {
      m && cancelAnimationFrame(m);
    };
  }, [t, l]), Ze(() => {
    var v;
    const m = u.current;
    if (u.current = n.visible, n.visible || !m) return;
    const g = e.current;
    if (!g || !er(f.current)) {
      (v = d.current) == null || v.call(d);
      return;
    }
    nu(h, g, c.current, () => {
      var y;
      return (y = d.current) == null ? void 0 : y.call(d);
    });
  }, [n.visible]), ce(() => {
    if (!t || !a.current) return;
    const m = (g) => {
      const v = e.current;
      v && v.contains(g.target) && g.stopImmediatePropagation();
    };
    return document.addEventListener("wheel", m, { capture: !0 }), () => document.removeEventListener("wheel", m, { capture: !0 });
  }, [t]), ce(() => {
    if (!t || !a.current) return;
    const m = (g) => {
      const v = e.current;
      v && v.contains(g.target) && g.stopImmediatePropagation();
    };
    return document.addEventListener("touchmove", m, { capture: !0 }), () => document.removeEventListener("touchmove", m, { capture: !0 });
  }, [t]), s;
}
function sl(n) {
  const e = n.visualViewport;
  return e ? { x: e.offsetLeft, y: e.offsetTop, width: e.width, height: e.height } : { x: 0, y: 0, width: n.innerWidth, height: n.innerHeight };
}
function Ur(n, e) {
  const t = getComputedStyle(n.documentElement).getPropertyValue(e).trim(), r = Number.parseFloat(t);
  return Number.isFinite(r) ? r : 0;
}
function ll(n) {
  return n ? {
    left: Ur(n, "--ui-safe-area-left"),
    right: Ur(n, "--ui-safe-area-right"),
    top: Ur(n, "--ui-safe-area-top"),
    bottom: Ur(n, "--ui-safe-area-bottom")
  } : { left: 0, right: 0, top: 0, bottom: 0 };
}
const iu = 384, ou = sl;
function al({
  anchorRef: n,
  panelRef: e,
  open: t,
  contentRef: r,
  anchorRectRef: i,
  gap: o = 4,
  padding: s = 8,
  maxHeight: l,
  minHeight: a = 32,
  onPosition: u
}) {
  const c = _r(), d = S(c);
  d.current = c;
  const f = S(u);
  f.current = u, Ze(() => {
    if (!t) return;
    let h = 0, m = !1;
    const g = () => {
      h || (h = requestAnimationFrame(v));
    }, v = () => {
      if (h = 0, m) return;
      const $ = d.current, D = n.current, w = e.current;
      if (!$ || !D || !w || !w.isConnected) return;
      const M = (r == null ? void 0 : r.current) ?? w, A = ou($), L = ll($.document), j = {
        x: A.x + L.left,
        y: A.y + L.top,
        width: Math.max(0, A.width - L.left - L.right),
        height: Math.max(0, A.height - L.top - L.bottom)
      }, W = l ?? Number.POSITIVE_INFINITY, le = Math.min(a, W), oe = Math.max(0, w.offsetHeight - M.offsetHeight), ee = Math.max(le, Math.ceil(M.scrollHeight + oe)), _ = Math.min(ee, W);
      w.style.maxHeight = `${_}px`;
      let P = _;
      const F = i == null ? void 0 : i.current;
      bc(F ? {
        getBoundingClientRect: () => ({
          left: F.left,
          top: F.top,
          width: F.width,
          height: F.height,
          right: F.left + F.width,
          bottom: F.top + F.height,
          x: F.left,
          y: F.top,
          toJSON: () => {
          }
        })
      } : D, w, {
        strategy: "fixed",
        placement: "bottom-start",
        middleware: [
          Gs(o),
          Xs({ boundary: j, padding: s, fallbackStrategy: "bestFit" }),
          Zs({ boundary: j, padding: s, mainAxis: !1 }),
          vc({
            boundary: j,
            padding: s,
            apply({ availableHeight: E }) {
              P = Math.max(le, Math.floor(Math.min(W, E))), w.style.maxHeight = `${P}px`;
            }
          })
        ]
      }).then(({ x: E, y: G, placement: me }) => {
        m || !Number.isFinite(E) || !Number.isFinite(G) || f.current({
          top: Math.round(G),
          left: Math.round(E),
          maxH: P,
          side: me.startsWith("top") ? "top" : "bottom",
          ready: !0
        });
      });
    };
    v();
    const y = d.current, x = (y == null ? void 0 : y.document) ?? null, C = (y == null ? void 0 : y.visualViewport) ?? null, k = () => g(), N = ($) => {
      var w, M;
      const D = $.target;
      D && ((w = e.current) != null && w.contains(D) || (M = r == null ? void 0 : r.current) != null && M.contains(D)) || g();
    };
    C == null || C.addEventListener("resize", k), C == null || C.addEventListener("scroll", k), y == null || y.addEventListener("resize", k), x == null || x.addEventListener("scroll", N, { capture: !0, passive: !0 });
    let T = null;
    return typeof ResizeObserver < "u" && (T = new ResizeObserver(k), n.current && T.observe(n.current), e.current && T.observe(e.current), r != null && r.current && T.observe(r.current)), () => {
      m = !0, h && cancelAnimationFrame(h), C == null || C.removeEventListener("resize", k), C == null || C.removeEventListener("scroll", k), y == null || y.removeEventListener("resize", k), x == null || x.removeEventListener("scroll", N, { capture: !0 }), T == null || T.disconnect();
    };
  }, [t, n, e, r, i, o, s, l, a]);
}
const su = 14, lu = 900, cl = 1e3;
let Yn = { at: 0, target: null, x: 0, y: 0 };
typeof document < "u" && document.addEventListener("pointerdown", (n) => {
  Yn = { at: Date.now(), target: n.target, x: n.clientX, y: n.clientY };
}, !0);
const au = 12;
function ul(n, e) {
  const t = Date.now() - Yn.at < cl, r = Math.hypot(e.clientX - Yn.x, e.clientY - Yn.y) <= au, i = !!Yn.target && n.contains(Yn.target);
  return Je && t && r && !i;
}
function dl() {
  const n = S(!1);
  return { onClick: (r) => {
    const i = r.currentTarget;
    n.current = !!i && ul(i, r);
  }, takeGhost: () => {
    const r = n.current;
    return n.current = !1, r;
  } };
}
function bo(n, e = !1) {
  const t = dl(), r = S(null), i = S(0), o = (c, d, f) => {
    let h = 0;
    const m = () => {
      c.removeEventListener("click", g, !0), c.removeEventListener("pointerdown", v, !0), h && window.clearTimeout(h);
    }, g = (y) => {
      if (Math.hypot(y.clientX - d, y.clientY - f) > 14) {
        m();
        return;
      }
      y.preventDefault(), y.stopImmediatePropagation(), m();
    }, v = () => m();
    c.addEventListener("click", g, !0), c.addEventListener("pointerdown", v, !0), h = window.setTimeout(m, 600);
  }, s = (c) => {
    !Je || e || c.pointerType !== "touch" || (r.current = { x: c.clientX, y: c.clientY, t: Date.now(), doc: c.currentTarget.ownerDocument });
  }, l = (c) => {
    if (!Je || e || c.pointerType !== "touch") return;
    const d = r.current;
    if (r.current = null, !d) return;
    if (Math.hypot(c.clientX - d.x, c.clientY - d.y) > su) {
      o(d.doc, c.clientX, c.clientY);
      return;
    }
    if (Date.now() - d.t > lu) return;
    i.current = Date.now();
    const f = c.currentTarget;
    n(), f.click(), o(d.doc, c.clientX, c.clientY);
  }, a = () => {
    r.current = null;
  }, u = () => Date.now() - i.current < cl;
  return {
    onPointerDown: s,
    onPointerUp: l,
    onPointerCancel: a,
    onClick: t.onClick,
    takeGhost: t.takeGhost,
    suppressSelect: u
  };
}
let jn = null;
function fl(n) {
  return jn == null || jn(), jn = n, () => {
    jn === n && (jn = null);
  };
}
const hl = fn(null);
function vo(n, e) {
  const t = n.mode ?? (e == null ? void 0 : e.mode) ?? "dark", r = n.surface ?? (e == null ? void 0 : e.surface) ?? "neutral", i = n.context ?? (e == null ? void 0 : e.context) ?? "surface", o = n.accent ?? (e == null ? void 0 : e.identityAccent) ?? "zinc", s = n.accent !== void 0 && n.surface === void 0 && n.context === void 0;
  return { mode: t, accent: i === "chrome" || r === "accent" || s ? o : "zinc", identityAccent: o, surface: r, context: i };
}
function xo({ theme: n, children: e }) {
  return /* @__PURE__ */ p(hl.Provider, { value: n, children: e });
}
function _m({ mode: n, accent: e, surface: t, context: r, children: i }) {
  const o = Pt();
  return /* @__PURE__ */ p(xo, { theme: vo({ mode: n, accent: e, surface: t, context: r }, o), children: i });
}
function Hm({ mode: n, accent: e, surface: t, context: r, children: i, className: o, style: s }) {
  const l = Pt(), a = vo({ mode: n, accent: e, surface: t, context: r }, l);
  return /* @__PURE__ */ p(xo, { theme: a, children: /* @__PURE__ */ p(
    "div",
    {
      "data-mode": a.mode,
      "data-accent": a.accent,
      "data-surface": a.surface,
      "data-context": a.context,
      className: o,
      style: s,
      children: i
    }
  ) });
}
function Pt() {
  return dn(hl);
}
function Ai(n, e = "dark") {
  return n ? n.context === "surface" ? n.mode : n.mode === "light" ? "light" : n.accent === "emerald" ? "emerald" : n.accent === "blue" ? "blue" : "dark" : e;
}
function pl(n, e) {
  if (n)
    return (n === "light" || n === "dark") && e ? {
      theme: n,
      attrs: { "data-theme": n, "data-mode": n, "data-accent": e.accent }
    } : { theme: n, attrs: { "data-theme": n } };
  if (!e) return { theme: "dark", attrs: { "data-theme": "dark" } };
  if (e.context === "chrome") {
    const t = Ai(e);
    return { theme: t, attrs: { "data-theme": t } };
  }
  return { theme: e.mode, attrs: { "data-mode": e.mode, "data-accent": e.accent } };
}
function cu(n, e = "light") {
  return (n == null ? void 0 : n.mode) ?? e;
}
function uu(n) {
  return !n || n.context !== "chrome" && n.surface !== "accent" ? !1 : n.accent === "emerald" ? "emerald" : n.accent === "blue";
}
function du(n) {
  const t = n.getBoundingClientRect().top + n.clientTop;
  return { top: t, bottom: t + n.clientHeight };
}
function fu(n, e, t, r) {
  let i = e;
  const o = n.querySelectorAll("[data-sticky-header], [data-submenu-back]");
  for (const s of o) {
    if (s === r || s.contains(r) || r.contains(s) || getComputedStyle(s).position !== "sticky") continue;
    const l = s.getBoundingClientRect();
    l.width <= 0 || l.height <= 0 || l.top <= e + 1 && l.bottom > e && (i = Math.max(i, Math.min(l.bottom, t)));
  }
  return i;
}
function hu(n, e) {
  const t = n.closest("[data-sticky-header]");
  return !t || !e.contains(t) ? null : getComputedStyle(t).position === "sticky" ? t : null;
}
function pu(n) {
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
function bn(n, e = "nearest", t) {
  if (!n) return;
  const r = t ?? pu(n);
  if (!r || !r.contains(n)) return;
  const i = du(r), o = hu(n, r), s = () => o ? i.top : fu(r, i.top, i.bottom, n);
  if (e === "center") {
    const g = n.getBoundingClientRect();
    r.scrollTop += g.top + g.height / 2 - (i.top + (i.bottom - i.top) / 2);
    for (let v = 0; v < 3; v++) {
      const y = n.getBoundingClientRect(), x = s();
      if (y.top < x - 0.5) r.scrollTop -= x - y.top;
      else if (y.bottom > i.bottom + 0.5) r.scrollTop += y.bottom - i.bottom;
      else break;
    }
    return;
  }
  const l = getComputedStyle(n), a = parseFloat(l.scrollMarginBlockStart || l.scrollMarginTop || "0") || 0, u = parseFloat(l.scrollMarginBlockEnd || l.scrollMarginBottom || "0") || 0, c = () => ({ r: n.getBoundingClientRect(), occluded: s() }), { r: d, occluded: f } = c(), h = !!o && d.top <= i.top + 1 && d.bottom > i.top;
  let m = 0;
  if (!h && d.top - a < f)
    m = d.top - (f + a);
  else if (d.bottom + u > i.bottom) {
    m = d.bottom + u - i.bottom;
    const g = d.height + a + u <= i.bottom - f, v = f + (g ? a : 0);
    d.top - m < v && (m = d.top - v);
  }
  if (m !== 0) {
    r.scrollTop += m;
    for (let g = 0; g < 2; g++) {
      const v = c();
      if (!(!!o && v.r.top <= i.top + 1 && v.r.bottom > i.top) && v.r.top < v.occluded - 0.5)
        r.scrollTop += v.r.top - v.occluded;
      else break;
    }
  }
}
function ml({
  open: n,
  row: e,
  block: t = "nearest",
  scroller: r,
  ready: i
}) {
  const o = S(!1), s = S(!1), l = S(!1), a = S({ row: e, scroller: r, block: t });
  a.current = { row: e, scroller: r, block: t };
  const u = ne(() => {
    o.current = !0;
  }, []);
  return Ze(() => {
    if (!n) {
      s.current = !1, l.current = !1, o.current = !1;
      return;
    }
    if (s.current) return;
    s.current = !0;
    const { row: c, scroller: d, block: f } = a.current, h = c();
    h && (bn(h, f, (d == null ? void 0 : d()) ?? null), l.current = !0);
  }, [n]), ce(() => {
    if (!n || i !== !0 || !l.current) return;
    const c = requestAnimationFrame(() => {
      if (!l.current || (l.current = !1, o.current)) return;
      const { row: d, scroller: f } = a.current;
      bn(d(), "nearest", (f == null ? void 0 : f()) ?? null);
    });
    return () => cancelAnimationFrame(c);
  }, [n, i]), { engagedRef: o, engage: u };
}
const gl = "[data-sticky-header]";
function mu(n) {
  const e = n.querySelectorAll(gl);
  if (e.length === 0) return;
  const t = getComputedStyle(n), r = n.getBoundingClientRect().top + n.clientTop + (parseFloat(t.paddingTop) || 0), i = n.scrollTop > 0;
  let o = null;
  for (const s of e) {
    const l = getComputedStyle(s), a = r + (parseFloat(l.top) || 0), u = s.getBoundingClientRect();
    i && l.position === "sticky" && u.width > 0 && u.height > 0 && u.top <= a + 1 ? (o && o.removeAttribute("data-stuck"), o = s) : s.removeAttribute("data-stuck");
  }
  o && o.setAttribute("data-stuck", "");
}
function wo(n) {
  const e = () => mu(n);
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
    for (const s of n.querySelectorAll(`${gl}[data-stuck]`))
      s.removeAttribute("data-stuck");
  };
}
const gu = [];
function Qt(n, e) {
  const t = /* @__PURE__ */ new Map();
  e.forEach((s, l) => t.set(s, l));
  const r = [], i = [], o = /* @__PURE__ */ new Set();
  for (const s of n)
    o.has(s) || (o.add(s), t.has(s) ? r.push(s) : i.push(s));
  return r.sort((s, l) => t.get(s) - t.get(l)), [...r, ...i];
}
function zn(n, e) {
  if (n.length !== e.length) return !1;
  const t = new Set(n);
  return e.every((r) => t.has(r));
}
function yu(n, e, t, r = {}) {
  var o;
  const i = Qt(n, t);
  return (o = r.disabledIds) != null && o.includes(e) ? i : i.includes(e) ? i.filter((s) => s !== e) : r.max !== void 0 && i.length >= r.max ? i : Qt([...i, e], t);
}
function Zo(n, e, t, r, i = {}) {
  const o = Qt(n, r), s = new Set(e);
  if (!t) return o.filter((d) => !s.has(d));
  const l = new Set(r), a = new Set(i.disabledIds ?? []), u = i.max === void 0 ? 1 / 0 : Math.max(0, i.max - o.length), c = Qt([...s], r).filter((d) => l.has(d) && !o.includes(d) && !a.has(d)).slice(0, u);
  return c.length === 0 ? o : Qt([...o, ...c], r);
}
function Qo(n, e) {
  if (e.length === 0) return "none";
  const t = new Set(n), r = e.reduce((i, o) => i + (t.has(o) ? 1 : 0), 0);
  return r === 0 ? "none" : r === e.length ? "all" : "some";
}
function bu(n, e, t) {
  if (!t) return 0;
  const r = new Set(e), i = new Set(t);
  return n.reduce((o, s) => o + (r.has(s) && !i.has(s) ? 1 : 0), 0);
}
function yl(n) {
  const {
    mode: e = "draft",
    selectedIds: t,
    itemIds: r,
    visibleIds: i,
    max: o,
    disabledIds: s,
    indicator: l = "box",
    onChange: a,
    onCommit: u,
    onToggle: c,
    onDraftChange: d
  } = n, [f, h] = re(() => Qt(t, r)), m = Ue(() => new Set(s ?? []), [s]), g = Ue(() => new Set(f), [f]), v = o !== void 0 && f.length >= o, y = !zn(f, t), x = ne((M) => {
    if (m.has(M)) return;
    const A = g.has(M), L = yu(f, M, r, { max: o, disabledIds: s });
    zn(L, f) || (h(L), d == null || d(L), c == null || c(M, !A));
  }, [f, g, m, r, o, s, c, d]), C = ne((M) => {
    const A = M.filter((W) => !m.has(W)), L = Qo(f, A), j = Zo(f, A, L !== "all", r, { max: o, disabledIds: s });
    zn(j, f) || (h(j), d == null || d(j));
  }, [f, m, r, o, s, d]), k = ne((M, A = i ?? r) => {
    const L = Zo(f, A, M, r, { max: o, disabledIds: s });
    zn(L, f) || (h(L), d == null || d(L));
  }, [f, i, r, o, s, d]), N = ne(() => {
    f.length !== 0 && (h([]), d == null || d([]));
  }, [f, d]), T = ne((M) => {
    h(Qt(M ?? t, r));
  }, [t, r]), $ = ne(() => !u || zn(f, t) ? !1 : (u(Qt(f, r)), !0), [u, f, t, r]), D = ne(() => !a || zn(f, t) ? !1 : (a(Qt(f, r)), !0), [a, f, t, r]), w = ne((M) => Qo(f, M), [f]);
  return {
    mode: e,
    indicator: l,
    draft: f,
    count: f.length,
    max: o,
    atMax: v,
    dirty: y,
    hiddenCount: bu(f, r, i),
    isSelected: (M) => g.has(M),
    isDisabled: (M) => m.has(M),
    canToggle: (M) => !m.has(M) && (g.has(M) || !v),
    toggle: x,
    toggleGroup: C,
    setAll: k,
    clear: N,
    reset: T,
    commit: $,
    flush: D,
    cancel: T,
    groupState: w
  };
}
const bl = fn(null), vu = () => dn(bl), vl = gu;
function ko({ checked: n, size: e, tone: t = "accent", indeterminate: r = !1 }) {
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
function xl({ checked: n, onChange: e, disabled: t = !1, label: r, id: i, className: o = "", labelClassName: s = "", theme: l, variant: a = "pill", tone: u = "accent", block: c = !1 }) {
  const d = a !== "plain", f = nt(), h = q(16, 20, f), m = q(12, 14, f), g = q(12, 14, f), v = q(12, 16, f), y = q(10, 12, f), x = q(8, 10, f);
  return /* @__PURE__ */ I(
    "label",
    {
      className: `ui-press ui-checkbox ${d ? "ui-checkbox-pill rounded-lg" : ""} ${u === "danger" ? "ui-checkbox-tone-danger" : ""} ${t ? "ui-disabled" : ""} ${o}`,
      style: { display: c ? "flex" : "inline-flex", alignItems: "center", gap: x, padding: d ? `${y}px ${v}px` : void 0 },
      onClick: (k) => k.stopPropagation(),
      ...l ? { "data-theme": l } : {},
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
        d ? /* @__PURE__ */ p(ko, { checked: n, size: h, tone: u }) : /* @__PURE__ */ p("span", { className: "ui-checkbox-box", style: { width: h, height: h }, "aria-hidden": !0, children: n && /* @__PURE__ */ p("svg", { viewBox: "0 0 12 12", fill: "none", style: { width: m, height: m }, "aria-hidden": !0, children: /* @__PURE__ */ p("path", { d: "M2 6.5 L5 9.5 L10 3", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" }) }) }),
        r != null && /* @__PURE__ */ p("span", { className: `ui-checkbox-label ${s}`, style: { fontSize: g }, children: r })
      ]
    }
  );
}
const es = "transition-[grid-template-columns] ease-out duration-150 motion-reduce:transition-none", xu = "group-focus-visible:grid-cols-[1fr] group-data-[state=open]:grid-cols-[1fr] fine:group-hover:grid-cols-[1fr] fine:group-active:grid-cols-[1fr]", wu = "group-focus-visible:grid-cols-[0fr] group-data-[state=open]:grid-cols-[0fr] fine:group-hover:grid-cols-[0fr] fine:group-active:grid-cols-[0fr]", ku = "group-focus-visible:opacity-100 group-data-[state=open]:opacity-100 fine:group-hover:opacity-100 fine:group-active:opacity-100", Su = "group-hover:grid-cols-[1fr] group-focus-visible:grid-cols-[1fr] group-active:grid-cols-[1fr] group-data-[state=open]:grid-cols-[1fr]", Cu = "group-hover:grid-cols-[0fr] group-focus-visible:grid-cols-[0fr] group-active:grid-cols-[0fr] group-data-[state=open]:grid-cols-[0fr]", Nu = "group-hover:opacity-100 group-focus-visible:opacity-100 group-active:opacity-100 group-data-[state=open]:opacity-100";
function Tu(n) {
  if (!rt.isValidElement(n)) return String(n ?? "");
  const e = n.type, t = typeof e == "string" ? e : e.displayName || e.name || "icon", r = n.props;
  return `${t}|${r.className ?? ""}|${r.size ?? ""}`;
}
function wl({ icon: n, collapse: e = !1, iconWithLabel: t = !0, active: r = !1, gap: i = 6, reserve: o, roll: s = "up", coarseReveal: l = !1, children: a }) {
  const u = !!n, c = l && Je, d = c ? " delay-200" : "", f = c ? Su : xu, h = c ? Cu : wu, m = c ? Nu : ku, g = u && !t, v = !!e, y = r || !v, x = !g || v && !r, C = Tu(n), [k, N] = re({ sig: C, node: n }), [T, $] = re(null);
  C !== k.sig && (N({ sig: C, node: n }), $(k.node)), ce(() => {
    if (T == null) return;
    const w = window.setTimeout(() => $(null), 200);
    return () => window.clearTimeout(w);
  }, [T]);
  const D = T == null ? n : /* @__PURE__ */ I("span", { className: "relative inline-flex items-center justify-center overflow-hidden", children: [
    /* @__PURE__ */ p("span", { "aria-hidden": !0, className: `ui-icon-roll-out${s === "down" ? "-down" : ""} absolute inset-0 inline-flex items-center justify-center`, children: T }, `out:${k.sig}`),
    /* @__PURE__ */ p("span", { className: `ui-icon-roll-in${s === "down" ? "-down" : ""} inline-flex items-center justify-center`, children: n }, `in:${C}`)
  ] });
  return u ? /* @__PURE__ */ I(pt, { children: [
    g ? /* @__PURE__ */ p("span", { "data-kit-icon": !0, className: `grid min-w-0 ${es}${d} ${x ? `grid-cols-[1fr] ${h}` : "grid-cols-[0fr]"}`, children: /* @__PURE__ */ p("span", { className: "inline-flex min-w-0 items-center overflow-hidden", children: D }) }) : /* @__PURE__ */ p("span", { "data-kit-icon": !0, className: "shrink-0 inline-flex items-center justify-center", children: D }),
    /* @__PURE__ */ p("span", { "data-kit-label": !0, className: `grid min-w-0 ${es}${d} ${y ? "grid-cols-[1fr]" : `grid-cols-[0fr] ${f}`}`, children: /* @__PURE__ */ p("span", { className: "min-w-0 overflow-hidden", children: /* @__PURE__ */ p(
      "span",
      {
        className: `flex min-w-0 items-center whitespace-nowrap transition-[opacity,padding-left] duration-100 group-hover:duration-150 motion-reduce:transition-none ${y ? "opacity-100" : `opacity-0 ${m}`} ${g ? `pl-[var(--kit-collapse-gap)] group-focus-visible:pl-0! group-data-[state=open]:pl-0! ${c ? "group-hover:pl-0! group-active:pl-0!" : "fine:group-hover:pl-0! fine:group-active:pl-0!"} ${y ? "pl-0!" : ""}` : ""}`,
        style: g ? { "--kit-collapse-gap": `${i}px` } : { paddingLeft: i },
        children: o ? /* @__PURE__ */ I("span", { className: "inline-grid min-w-0", children: [
          /* @__PURE__ */ p("span", { "aria-hidden": !0, className: "invisible col-start-1 row-start-1 whitespace-nowrap", children: o }),
          /* @__PURE__ */ p("span", { className: "col-start-1 row-start-1", children: a })
        ] }) : a
      }
    ) }) })
  ] }) : /* @__PURE__ */ p(pt, { children: a });
}
const Km = {
  light: { plain: "bg-zinc-950", blue: "bg-[var(--ui-tab-pill-accent)]", emerald: "bg-[var(--ui-tab-pill-accent)]" },
  dark: { plain: "bg-white", blue: "bg-[var(--ui-tab-pill-accent)]", emerald: "bg-[var(--ui-tab-pill-accent)]" }
};
function wt({
  variant: n = "subtle",
  theme: e,
  cloud: t,
  active: r = !1,
  activeTone: i = "neutral",
  iconOnly: o = !1,
  size: s = "default",
  revealOnHover: l = !1,
  keepLabelOnActive: a = !1,
  reserveLabel: u,
  iconRoll: c = "up",
  icon: d,
  collapse: f = !1,
  iconWithLabel: h = !0,
  touchReveal: m = !0,
  className: g = "",
  type: v = "button",
  children: y,
  onClick: x,
  onPointerDown: C,
  onPointerUp: k,
  onPointerCancel: N,
  disabled: T,
  ...$
}) {
  const D = Pt(), w = e ?? (D == null ? void 0 : D.mode) ?? "light", M = t ?? uu(D), A = En({ px: 10, py: 6, fs: 12 }, { px: 14, py: 9, fs: 14 }), L = En({ px: 12, py: 6, fs: 12 }, { px: 16, py: 9, fs: 14 }), j = En({ px: 12, py: 6, fs: 12 }, { px: 16, py: 10, fs: 14 }), W = "", le = "", oe = `${l ? "ui-reveal " : ""}ui-press inline-flex items-center font-semibold transition-colors cursor-pointer select-none whitespace-nowrap disabled:opacity-40 disabled:cursor-not-allowed`, ee = "rounded", _ = "rounded-[var(--ui-radius-btn)]", P = {
    light: {
      active: "text-white",
      inactive: "text-zinc-500 hover:text-zinc-900"
    },
    dark: {
      active: "text-zinc-900",
      inactive: "text-zinc-400 hover:text-zinc-200"
    }
  }, F = {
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
  }, pe = {
    active: "text-zinc-900",
    inactive: "text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800",
    open: "bg-zinc-800! text-white"
  }, E = {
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
  }, G = { base: `${le} bg-[var(--ui-btn-solid-bg)] hover:bg-[var(--ui-btn-solid-hover-bg)] border border-[color:var(--ui-btn-solid-border)] hover:border-[color:var(--ui-btn-solid-hover-border)] text-[color:var(--ui-btn-solid-text)]`, open: "bg-[var(--ui-btn-solid-hover-bg)]!" }, me = {
    light: {
      subtle: { base: `${W} text-zinc-600 hover:bg-[var(--ui-btn-hover-bg)]`, open: "bg-[var(--ui-btn-hover-bg)]! text-zinc-900" },
      /* The primary fill is the identity header step, mode-independent (the
         app header is always dark chrome). Read from the `data-identity-accent`
         block the button carries, so a neutral modal keeps its project CTA. */
      primary: { base: `${le} bg-[var(--ui-btn-primary-bg)] hover:bg-[var(--ui-btn-primary-hover-bg)] text-white`, open: "bg-[var(--ui-btn-primary-hover-bg)]!" },
      solid: G,
      /* The outline is painted as an INSET SHADOW, not a border: the button
         keeps `subtle`'s exact box (same padding + height), so the two can sit
         side by side in a toolbar without a 2px step. */
      outline: {
        base: `${W} text-zinc-700 shadow-[inset_0_0_0_1px_var(--ui-border-strong)] hover:bg-[var(--ui-btn-hover-bg)] hover:text-zinc-900`,
        open: "bg-[var(--ui-btn-hover-bg)]! text-zinc-900"
      },
      "danger-ghost": { base: `${W} text-rose-600 hover:bg-rose-50`, open: "bg-rose-50!" }
    },
    dark: {
      subtle: { base: `${W} text-zinc-400 hover:text-zinc-200 hover:bg-[var(--ui-btn-hover-bg)]`, open: "bg-[var(--ui-btn-hover-bg)]! text-zinc-200" },
      primary: { base: `${le} bg-[var(--ui-btn-primary-bg)] hover:bg-[var(--ui-btn-primary-hover-bg)] text-white`, open: "bg-[var(--ui-btn-primary-hover-bg)]!" },
      solid: G,
      outline: {
        base: `${W} text-zinc-300 shadow-[inset_0_0_0_1px_var(--ui-border-strong)] hover:bg-[var(--ui-btn-hover-bg)] hover:text-zinc-100`,
        open: "bg-[var(--ui-btn-hover-bg)]! text-zinc-100"
      },
      "danger-ghost": { base: `${W} text-red-400 hover:bg-rose-950/40`, open: "bg-rose-950/40!" }
    }
  }, Te = $["data-state"] === "open", Re = me[w][n], Be = n === "primary" || n === "solid" ? L : n.startsWith("tab") ? j : A, Ae = Je ? { padding: "8px 12px", fontSize: "14px", lineHeight: "20px", border: "1px solid transparent" } : { padding: "6px 8px", fontSize: "12px", lineHeight: "16px", border: "1px solid transparent" }, ke = q(6, 8, nt()), B = q(28, 40, nt()), te = M === "emerald" ? "emerald" : M ? "blue" : null, U = t === "emerald" ? "emerald" : t ? "blue" : (D == null ? void 0 : D.identityAccent) ?? "zinc", be = "bg-[var(--ui-btn-active-bg)]! text-[color:var(--ui-btn-active-text)]!", xe = {
    info: "bg-blue-600! hover:bg-blue-500! text-white!",
    success: "bg-emerald-600! hover:bg-emerald-500! text-white!",
    warning: "bg-amber-500! hover:bg-amber-400! text-zinc-950!",
    danger: "bg-rose-600! hover:bg-rose-500! text-white!"
  };
  let Me;
  if (n === "tab") {
    const z = P[w];
    Me = `${ee} ${r ? te ? F[te].active : z.active : te ? F[te][w === "light" ? "inactiveLight" : "inactiveDark"] : z.inactive}`;
  } else if (n === "tab-header") {
    const z = te ? r ? E[te].active : E[te].inactive : r ? pe.active : pe.inactive;
    Me = `${ee} ${z} ${Te ? te ? E[te].open : pe.open : ""}`;
  } else
    Me = `${_} ${Re.base} ${Te ? Re.open : ""}`, r && (Me = `${Me} ${i === "neutral" ? be : xe[i]}`);
  const ie = !!d && !o, Qe = o ? { width: B, height: B, padding: 0, gap: 0 } : s === "minimal" ? { ...Ae, gap: ie ? 0 : ke } : { ...Be, gap: ie ? 0 : ke }, De = bo(() => {
  }, T);
  return /* @__PURE__ */ p(
    "button",
    {
      type: v,
      "data-mode": w,
      "data-accent": D == null ? void 0 : D.accent,
      "data-surface": D == null ? void 0 : D.surface,
      "data-identity-accent": U,
      className: `${oe} ${o ? "justify-center" : ""} ${ie ? "group" : ""} ${Me} ${g}`,
      "aria-pressed": r && !n.startsWith("tab") ? !0 : void 0,
      "data-active": r || void 0,
      style: Qe,
      disabled: T,
      onPointerDown: (z) => {
        De.onPointerDown(z), C == null || C(z);
      },
      onPointerUp: (z) => {
        De.onPointerUp(z), k == null || k(z);
      },
      onPointerCancel: (z) => {
        De.onPointerCancel(), N == null || N(z);
      },
      onClick: (z) => x == null ? void 0 : x(z),
      ...$,
      children: o ? y : /* @__PURE__ */ p(
        wl,
        {
          icon: d,
          collapse: f,
          iconWithLabel: h,
          coarseReveal: m,
          active: r && (n.startsWith("tab") || a),
          gap: ke,
          reserve: u,
          roll: c,
          children: y
        }
      )
    }
  );
}
function mi({
  checked: n,
  indeterminate: e = !1,
  disabled: t = !1,
  indicator: r = "box",
  size: i,
  className: o = ""
}) {
  const s = nt(), l = i ?? q(14, 18, s);
  return r === "check" ? /* @__PURE__ */ p(
    "span",
    {
      "data-selection-check": "check",
      className: `inline-flex shrink-0 items-center justify-center ${t ? "opacity-40" : ""} ${o}`,
      style: { width: l, height: l },
      "aria-hidden": !0,
      children: e ? /* @__PURE__ */ p(ic, { size: l, strokeWidth: 2.5, className: "text-[color:var(--ui-check-accent)]" }) : n ? /* @__PURE__ */ p(hr, { size: l, strokeWidth: 2.5, className: "text-[color:var(--ui-check-accent)]" }) : null
    }
  ) : /* @__PURE__ */ p(
    "span",
    {
      "data-selection-check": "box",
      className: `inline-flex shrink-0 items-center justify-center ${t ? "opacity-40" : ""} ${o}`,
      "aria-hidden": !0,
      children: /* @__PURE__ */ p(ko, { checked: n, indeterminate: e, size: l })
    }
  );
}
function kl({
  count: n,
  max: e,
  hiddenCount: t = 0,
  onClear: r,
  hero: i,
  clear: o = !0,
  theme: s,
  className: l = ""
}) {
  const a = nt(), u = q(10, 14, a), c = q(6, 9, a), d = q(11, 13, a), f = s === "light" ? "light" : "dark", h = s === "emerald" ? "emerald" : s === "blue" ? !0 : void 0, m = e !== void 0 ? `${n} of ${e} selected` : `${n} selected`;
  return /* @__PURE__ */ I(
    "div",
    {
      "data-selection-footer": !0,
      className: `shrink-0 flex items-center gap-2 border-t border-[color:var(--ui-menu-border)] ${l}`,
      style: {
        padding: `${c}px ${u}px`,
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
          wt,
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
          wt,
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
function cn(n) {
  return !!n.isComposing || n.keyCode === 229;
}
const So = fn("dark"), Co = () => dn(So), No = fn({ "data-theme": "dark" }), Eu = () => dn(No);
function To() {
  const n = nt();
  return {
    padding: `${q(8, 12, n)}px ${q(12, 16, n)}px`,
    fontSize: `${q(12, 14, n)}px`,
    lineHeight: `${q(18, 22, n)}px`
  };
}
function Mu() {
  const n = nt();
  return {
    paddingLeft: `${q(12, 16, n) + q(10, 14, n)}px`
  };
}
function Sl() {
  const n = nt();
  return {
    padding: `${q(6, 9, n)}px ${q(12, 16, n)}px ${q(2, 3, n)}px`,
    fontSize: `${q(10, 11, n)}px`,
    lineHeight: `${q(14, 16, n)}px`
  };
}
const Ru = (n) => n ? "px-4 py-3 text-sm" : "px-3 py-2 text-xs", ts = (n) => n ? "px-3 pt-3 pb-2" : "px-3 pt-2 pb-1", Iu = (n) => n ? "text-xs" : "text-[10px]";
function Hr(n) {
  const e = Je && Qs() > 0;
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
    headerPad: ts(e),
    headerText: `${ts(e)} font-semibold uppercase tracking-wider ${Iu(e)} ui-label`,
    // Item padding
    itemPad: Ru(e),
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
function Cl(n) {
  const e = [];
  return rt.Children.forEach(n, (t) => {
    if (typeof t == "string" || typeof t == "number")
      e.push(String(t));
    else if (rt.isValidElement(t)) {
      const r = t.props.children;
      (typeof r == "string" || typeof r == "number") && e.push(String(r));
    }
  }), e.join(" ").trim();
}
const Eo = fn({ chain: [], setChain: () => {
}, morph: !0, keyboardOpened: null, setKeyboardOpened: () => {
} }), Kr = fn(null), Mo = () => dn(Kr), Nl = fn({ query: "", setQuery: () => {
} }), Au = () => dn(Nl), Tl = fn(null), Du = () => dn(Tl), $u = () => !0;
function Di(n) {
  const e = S([]), [t, r] = re(-1), [i, o] = re(!1), [s, l] = re(0), a = ne((f) => (e.current = [...e.current, f], l((h) => h + 1), () => {
    e.current = e.current.filter((h) => h !== f), l((h) => h + 1);
  }), []), u = ne((f, h) => {
    r(f), o(h === "pointer");
  }, []), c = ne(() => {
    o((f) => f && (r(-1), !1));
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
    register: a,
    setHighlighted: u,
    pointerLeave: c
  }), [t, i, s, a, u, c, n]);
}
function El(n) {
  const e = Mo(), t = S(e);
  t.current = e;
  const r = S(null);
  ce(() => {
    var a, u;
    const l = { label: n.label(), activate: n.activate, group: ((a = n.group) == null ? void 0 : a.trim()) || void 0, itemId: n.itemId };
    return r.current = l, (u = t.current) == null ? void 0 : u.register(l);
  }, []);
  const i = e && r.current ? e.items.indexOf(r.current) : -1, o = !!e && !n.disabled && i >= 0 && i === e.highlightedIndex;
  return { api: e, myIndex: i, highlighted: o, setPointer: (l) => {
    !n.disabled && e && l >= 0 && e.setHighlighted(l, "pointer");
  } };
}
function Ro(n, e, t, r) {
  const i = S(-1);
  i.current = e.highlightedIndex;
  const o = S(e);
  o.current = e;
  const s = S(n);
  s.current = n;
  const l = S(r);
  l.current = r;
  const a = S({ text: "", time: 0 }), u = S(!1);
  u.current || (u.current = !0, t.current = (c) => {
    var g, v, y, x, C, k;
    if (!s.current) return;
    const d = (g = l.current) == null ? void 0 : g.onSelectAll;
    if (d && (c.metaKey || c.ctrlKey) && c.key.toLowerCase() === "a") {
      c.preventDefault(), c.stopImmediatePropagation(), d();
      return;
    }
    const f = c.target;
    if (!!f && !!f.closest("input, textarea, [contenteditable]") && (c.key.length === 1 || c.key === "Enter" || c.key === "Escape")) {
      const N = (y = (v = l.current) == null ? void 0 : v.onFieldKey) == null ? void 0 : y.call(v, c);
      (!!((x = l.current) != null && x.onFieldKey) || o.current.items.length > 0) && (c.stopImmediatePropagation(), N && c.preventDefault());
      return;
    }
    const m = o.current.items;
    if (m.length !== 0) {
      if (c.key === "ArrowDown" || c.key === "ArrowUp") {
        c.preventDefault(), c.stopImmediatePropagation();
        const N = c.key === "ArrowDown" ? 1 : -1, T = (i.current + N + m.length) % m.length;
        o.current.setHighlighted(T, "keyboard");
      } else if (c.key === "ArrowRight") {
        c.preventDefault(), c.stopImmediatePropagation();
        const N = i.current;
        N >= 0 && N < m.length && m[N].submenu && m[N].activate();
      } else if (c.key === "ArrowLeft")
        c.preventDefault(), c.stopImmediatePropagation(), (k = (C = l.current) == null ? void 0 : C.onCloseSub) == null || k.call(C);
      else if (c.key === "Enter" || c.key === " ") {
        c.preventDefault(), c.stopImmediatePropagation();
        const N = i.current;
        N >= 0 && N < m.length && m[N].activate();
      } else if (c.key.length === 1 && !c.ctrlKey && !c.metaKey && !c.altKey) {
        c.preventDefault(), c.stopImmediatePropagation();
        const N = Date.now(), T = (N - a.current.time > 500 ? "" : a.current.text) + c.key.toLowerCase();
        if (a.current = { text: T, time: N }, !T) return;
        const $ = i.current + 1;
        for (let D = 0; D < m.length; D++) {
          const w = ($ + D) % m.length;
          if (m[w].label.toLowerCase().startsWith(T)) {
            o.current.setHighlighted(w, "keyboard");
            return;
          }
        }
      }
    }
  });
}
function Io(n, e, t, r, i, o, s) {
  const l = S(e);
  l.current = e;
  const a = S(n);
  a.current = n;
  const u = S(i);
  u.current = i;
  const c = S(s == null ? void 0 : s.ignoreFields);
  c.current = s == null ? void 0 : s.ignoreFields;
  const d = S(s == null ? void 0 : s.selectAll);
  d.current = s == null ? void 0 : s.selectAll;
  const f = S(!1);
  f.current || (f.current = !0, o.current = (h) => {
    if (!a.current || u.current) return;
    const m = r.current;
    if (m && m.contains(h.target)) return;
    if (d.current && (h.metaKey || h.ctrlKey) && h.key.toLowerCase() === "a") {
      h.preventDefault(), h.stopImmediatePropagation(), t.current(h);
      return;
    }
    if (c.current) {
      const v = h.target;
      if (v && v.closest("input, textarea, [contenteditable]")) return;
    }
    l.current.items.length === 0 || !(h.key === "ArrowDown" || h.key === "ArrowUp" || h.key === "ArrowLeft" || h.key === "ArrowRight" || h.key === "Enter" || h.key === " " || h.key.length === 1 && !h.ctrlKey && !h.metaKey && !h.altKey) || (h.preventDefault(), h.stopImmediatePropagation(), t.current(h));
  });
}
function Ao(n, e) {
  const t = S(n);
  t.current = n;
  const r = S(!1);
  r.current || (r.current = !0, e.current = (i) => {
    if (!t.current) return;
    const o = i.currentTarget, s = o.querySelector("[data-menu-items]") ?? o;
    s.scrollHeight > s.clientHeight && (i.preventDefault(), s.scrollTop += i.deltaY);
  });
}
function Jr({ edge: n, show: e }) {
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
function jr({
  open: n,
  onClose: e,
  onOpenChange: t,
  trigger: r,
  align: i = "left",
  width: o,
  theme: s,
  children: l,
  morph: a = !0,
  contentClassName: u,
  maxMenuHeight: c,
  initialHighlightIndex: d,
  searchable: f = !1,
  searchPlaceholder: h,
  searchIcon: m,
  searchFilter: g,
  searchValue: v,
  onSearchValueChange: y,
  multiple: x
}) {
  const C = Pt(), k = pl(s, C), N = k.theme, [T, $] = re([]), [D, w] = re(null), M = pr(), A = mo(), L = S(null), j = S(null), W = S(n);
  W.current = n;
  const [le, oe] = re(n), [ee, _] = re(""), P = f && v !== void 0, F = P ? v : ee, pe = P ? y ?? (() => {
  }) : _, E = S(v ?? "");
  ce(() => {
    n || (E.current = v ?? "");
  }, [n, v]);
  const G = P && F === E.current ? "" : F, me = Mr(), Te = S(null), Re = nt(), Be = {
    padding: `${q(8, 12, Re)}px ${q(12, 16, Re)}px`,
    fontSize: `${q(12, 14, Re)}px`
  }, [Ae, ke] = re(0), B = f && !P;
  ce(() => {
    var _e;
    if (!B || !n) return;
    const O = (_e = j.current) == null ? void 0 : _e.querySelector("[data-menu-items]");
    if (!O) return;
    const V = () => ke(O.offsetWidth - O.clientWidth);
    V();
    const Se = new ResizeObserver(V);
    return Se.observe(O), () => Se.disconnect();
  }, [n, B, F]);
  const te = Ue(() => {
    if (!f) return;
    const O = G.trim().toLowerCase();
    return O ? (V) => {
      var Se;
      return g ? g(O, V.label, V.group) : V.label.toLowerCase().includes(O) || (((Se = V.group) == null ? void 0 : Se.toLowerCase().includes(O)) ?? !1);
    } : $u;
  }, [G, f, g]), U = Di(te), be = f && G.trim() !== "" && U.items.length === 0, xe = !!x, Me = B || xe, ie = U.allItems.map((O) => O.itemId).filter((O) => !!O), Qe = U.items.map((O) => O.itemId).filter((O) => !!O), De = yl({
    mode: "draft",
    selectedIds: (x == null ? void 0 : x.selectedIds) ?? vl,
    itemIds: ie,
    visibleIds: Qe,
    max: x == null ? void 0 : x.max,
    disabledIds: x == null ? void 0 : x.disabledIds,
    indicator: x == null ? void 0 : x.indicator,
    onCommit: x == null ? void 0 : x.onCommit
  }), z = S(De.reset);
  z.current = De.reset;
  const X = typeof (x == null ? void 0 : x.commitLabel) == "function" ? x.commitLabel(De.count) : (x == null ? void 0 : x.commitLabel) ?? `Select ${De.count}`;
  ce(() => {
    if (n)
      return oe(!0), P || _(""), U.setHighlighted(d ?? -1, "keyboard"), z.current(), fl(() => {
        t == null || t(!1), e == null || e();
      });
    $([]);
  }, [n, d, t, e]), ce(() => {
    if (!n || !A) return;
    const O = (V) => {
      if (V.pointerType !== "touch") return;
      const Se = V.target;
      Se && (j.current && j.current.contains(Se) || L.current && L.current.contains(Se) || Se instanceof Element && Se.closest('[role="menu"], [data-radix-menu-content], [data-radix-popper-content-wrapper]') || (t == null || t(!1), e == null || e()));
    };
    return A.addEventListener("pointerdown", O, { capture: !0 }), () => A.removeEventListener("pointerdown", O, { capture: !0 });
  }, [n, A, t, e]);
  const J = ne(() => {
    const O = L.current;
    if (!O) return null;
    const V = O.getBoundingClientRect();
    return { left: V.left, top: V.top, width: V.width, height: V.height };
  }, []), Ce = Ii({
    visible: n,
    morph: a,
    anchor: J,
    onClosed: () => oe(!1)
  }), fe = S(() => {
  }), de = S(() => {
  }), Le = S(() => {
  }), Ke = ne((O) => {
    if (O.key === "Enter") {
      if (cn(O)) return !0;
      const V = U.highlightedIndex, Se = U.items[V >= 0 ? V : 0];
      return Se == null || Se.activate(), !0;
    }
    return O.key === "Escape" ? (t == null || t(!1), e == null || e(), !0) : !1;
  }, [U, t, e]);
  Ro(n && T.length === 0, U, fe, {
    onFieldKey: Ke,
    onSelectAll: xe ? () => De.setAll(!0) : void 0
  }), Ao(n, de), Io(n, U, fe, j, T.length > 0, Le, {
    ignoreFields: P,
    selectAll: xe
  });
  const ze = S(null), it = ne((O) => {
    var V;
    if (O) {
      O.addEventListener("keydown", fe.current, { capture: !0 }), O.addEventListener("wheel", de.current, { passive: !1 });
      const Se = O.ownerDocument;
      ze.current = Se, Se.addEventListener("keydown", Le.current, { capture: !0 }), kt(!0);
    } else
      (V = ze.current) == null || V.removeEventListener("keydown", Le.current, { capture: !0 }), ze.current = null, kt(!1);
    j.current = O, Ce(O);
  }, [Ce]), [st, K] = re({ top: 0, left: 0, maxH: iu, side: "bottom", ready: !1 }), [Q, je] = re(0), [Ne, kt] = re(!1);
  ce(() => {
    n && L.current && je(L.current.getBoundingClientRect().width);
  }, [n]), al({
    anchorRef: L,
    panelRef: j,
    open: n && Ne,
    maxHeight: c,
    onPosition: K
  });
  const [yt, Ge] = re({ top: !1, bottom: !1 });
  ce(() => {
    if (!n || !Ne) {
      Ge((mt) => mt.top || mt.bottom ? { top: !1, bottom: !1 } : mt);
      return;
    }
    const O = j.current;
    if (!O) return;
    const V = Me ? O.querySelector("[data-menu-items]") : O;
    if (!V) return;
    const Se = (mt, ft) => {
      Ge((Vt) => Vt.top === mt && Vt.bottom === ft ? Vt : { top: mt, bottom: ft });
    }, _e = () => {
      Se(
        V.scrollTop > 1,
        V.scrollTop + V.clientHeight < V.scrollHeight - 1
      );
    };
    _e(), V.addEventListener("scroll", _e, { passive: !0 });
    const Pe = typeof ResizeObserver < "u" ? new ResizeObserver(_e) : null;
    Pe == null || Pe.observe(V);
    const Et = typeof MutationObserver < "u" ? new MutationObserver(_e) : null;
    Et == null || Et.observe(V, { childList: !0, subtree: !0, attributes: !0, attributeFilter: ["style", "hidden"] });
    const at = V.ownerDocument.defaultView;
    return at == null || at.addEventListener("resize", _e), () => {
      V.removeEventListener("scroll", _e), Pe == null || Pe.disconnect(), Et == null || Et.disconnect(), at == null || at.removeEventListener("resize", _e);
    };
  }, [n, Ne, Me, st.maxH, st.ready, st.top, st.left, ee]), ce(() => {
    var O;
    if (st.ready && n) {
      if (f) {
        (O = Te.current ?? L.current) == null || O.focus();
        return;
      }
      const V = j.current;
      V && V.ownerDocument.activeElement !== V && !V.contains(V.ownerDocument.activeElement) && V.focus();
    }
  }, [st.ready, n, f]), ce(() => {
    if (!n || !f) return;
    if (U.items.length === 0) {
      U.highlightedIndex !== -1 && U.setHighlighted(-1, "keyboard");
      return;
    }
    const O = U.highlightedIndex;
    (O < 0 || O >= U.items.length) && U.setHighlighted(0, "keyboard");
  }, [n, F, f, U.items.length]), Ze(() => {
    var V;
    if (!n || U.highlightedIndex < 0 || U.pointerDriven) return;
    const O = (V = j.current) == null ? void 0 : V.querySelector(`[data-ei="${U.highlightedIndex}"]`);
    bn(O, "nearest");
  }, [n, U.highlightedIndex, U.pointerDriven]);
  const lt = ne((O) => {
    if (!(!O && !W.current)) {
      if (!O && Kt.current) {
        if (P) return;
        et.current = !0;
      }
      t ? t(O) : O || e == null || e();
    }
  }, [t, e]), Mt = S(le);
  Mt.current = le;
  const Kt = S(!1), et = S(!1), jt = ne(() => {
    if (!W.current && Mt.current) {
      if (et.current) {
        et.current = !1, Kt.current = !1;
        return;
      }
      t == null || t(!0);
    }
  }, [t]), tt = rt.isValidElement(r) ? r : null, At = S(!1), Ft = ne(() => {
    const O = L.current;
    O && (At.current = !0, O.focus(), setTimeout(() => {
      At.current = !1;
    }, 0));
  }, []), bt = tt ? rt.cloneElement(tt, {
    ref: (O) => {
      L.current = O;
      const V = tt.props.ref;
      typeof V == "function" ? V(O) : V && (V.current = O);
    },
    /* Radix's trigger primitive merges `type="button"` onto the child; a
       text field trigger-as-search must stay a text field. */
    ...P ? { type: tt.props.type ?? "text" } : {},
    ...P ? {
      /* A text field that opens a list IS a combobox, and the highlighted
         row must be announced — the field is outside the popup, so the
         only link screen readers get is `aria-activedescendant`. */
      role: "combobox",
      "aria-autocomplete": "list",
      "aria-controls": n ? `${me}-content` : void 0,
      "aria-activedescendant": n && U.highlightedIndex >= 0 ? `${me}-opt-${U.highlightedIndex}` : void 0
    } : {},
    onPointerDownCapture: (O) => {
      var V, Se;
      (Se = (V = tt.props).onPointerDownCapture) == null || Se.call(V, O), Kt.current = !0, et.current = !1, setTimeout(() => {
        Kt.current = !1;
      }, 0);
    },
    onPointerDown: (O) => {
      var V, Se;
      if ((Se = (V = tt.props).onPointerDown) == null || Se.call(V, O), P) {
        O.preventDefault();
        const _e = W.current;
        _e || t == null || t(!0);
        const Pe = L.current;
        Pe == null || Pe.focus(), !_e && Pe instanceof HTMLInputElement && Pe.select();
      } else !W.current && Mt.current && !et.current && (t == null || t(!0));
    },
    /* Space is a printable search character, but Radix treats it as the
       trigger's open/close key. Keep it in the field. */
    onKeyDownCapture: (O) => {
      var V, Se;
      (Se = (V = tt.props).onKeyDownCapture) == null || Se.call(V, O), P && O.key === " " && O.stopPropagation();
    },
    onClick: (O) => {
      var V, Se;
      (Se = (V = tt.props).onClick) == null || Se.call(V, O), jt();
    },
    /* A kit-driven focus restore is not a user focus (see above). */
    onFocus: (O) => {
      var V, Se;
      if (At.current) {
        At.current = !1;
        return;
      }
      (Se = (V = tt.props).onFocus) == null || Se.call(V, O);
    },
    /* Focus leaving the field ends the search session: Tab (or any focus
       move that does not land in the panel) must close the list, not leave
       an orphan panel floating with the keyboard elsewhere. The panel's
       own focused row is legitimate — keep it open for the pending click. */
    onBlur: (O) => {
      var Se, _e, Pe, Et;
      if ((_e = (Se = tt.props).onBlur) == null || _e.call(Se, O), !P || !W.current) return;
      const V = O.relatedTarget;
      V && ((Pe = j.current) != null && Pe.contains(V) || (Et = L.current) != null && Et.contains(V)) || setTimeout(() => {
        var ft;
        const at = L.current;
        if (!at || !W.current) return;
        const mt = at.ownerDocument.activeElement;
        mt && (at.contains(mt) || (ft = j.current) != null && ft.contains(mt)) || (t == null || t(!1), e == null || e());
      }, 0);
    },
    /* Combobox mode (externalSearch): the trigger field IS the search box,
       so it also drives the menu's keyboard — arrows move the single
       highlight and Enter activates the highlighted (or first visible)
       row. Filtering itself follows the VALUE (see filterQuery), so no
       input method is special-cased here. */
    onKeyDown: (O) => {
      var V, Se;
      if ((Se = (V = tt.props).onKeyDown) == null || Se.call(V, O), !(!P || !W.current)) {
        if (O.key === "ArrowDown" || O.key === "ArrowUp") {
          O.preventDefault();
          const _e = U.items;
          if (_e.length === 0) return;
          const Pe = O.key === "ArrowDown" ? 1 : -1, Et = (U.highlightedIndex + Pe + _e.length) % _e.length;
          U.setHighlighted(Et, "keyboard");
        } else if (O.key === "Enter") {
          if (O.preventDefault(), cn(O)) return;
          const _e = U.highlightedIndex, Pe = U.items[_e >= 0 ? _e : 0];
          Pe == null || Pe.activate();
        }
      }
    }
  }) : r, Dt = /* @__PURE__ */ I("div", { "data-menu-search-empty": !0, className: "px-3 py-3 text-center", children: [
    /* @__PURE__ */ I("div", { className: "text-xs font-medium text-[color:var(--ui-text-muted)]", children: [
      "No matches for “",
      G.trim(),
      "”"
    ] }),
    /* @__PURE__ */ p("div", { className: "mt-0.5 text-[10px] text-[color:var(--ui-text-faint)]", children: "Try a different search." })
  ] }), Bt = `ui-menu rounded-lg shadow-xl z-[200] p-1 flex flex-col select-none max-h-[calc(100dvh-16px)] min-w-0 ${Me ? "overflow-hidden" : "overflow-y-auto scrollbar-custom"}`;
  return ce(() => {
    if (!n || !Ne) return;
    const O = j.current;
    if (!O) return;
    const V = O.querySelector("[data-menu-items]") ?? O;
    return wo(V);
  }, [n, Ne, Me]), /* @__PURE__ */ I(Xe.Root, { open: n || le, onOpenChange: lt, modal: !1, children: [
    /* @__PURE__ */ p(Xe.Trigger, { asChild: !0, children: bt }),
    /* @__PURE__ */ p(Xe.Portal, { container: M ?? void 0, children: /* @__PURE__ */ p(So.Provider, { value: N, children: /* @__PURE__ */ p(No.Provider, { value: k.attrs, children: /* @__PURE__ */ p(Eo.Provider, { value: { chain: T, setChain: $, morph: a, keyboardOpened: D, setKeyboardOpened: w }, children: /* @__PURE__ */ p(Kr.Provider, { value: U, children: /* @__PURE__ */ p(Nl.Provider, { value: { query: F, setQuery: pe }, children: /* @__PURE__ */ p(bl.Provider, { value: xe ? De : null, children: /* @__PURE__ */ p(Tl.Provider, { value: me, children: /* @__PURE__ */ I(
      Xe.Content,
      {
        id: `${me}-content`,
        ref: it,
        tabIndex: P ? void 0 : -1,
        ...k.attrs,
        "data-ui-fixed": !0,
        className: `${Bt} ${o || ""} ${u || ""}`,
        style: {
          touchAction: "manipulation",
          position: "fixed",
          left: st.left,
          top: st.top,
          /* No width class: the menu sizes to its CONTENT (text must
             never clip) but never narrower than the trigger — the
             min-width floor keeps the trigger-matched look. */
          minWidth: o ? void 0 : Q || void 0,
          maxHeight: st.maxH,
          visibility: st.ready ? "visible" : "hidden"
        },
        onPointerLeave: U.pointerLeave,
        onPointerDownOutside: (O) => {
          const V = O.target;
          V != null && V.closest('[role="menu"], [data-radix-menu-content]') && O.preventDefault(), V && L.current && L.current.contains(V) && O.preventDefault();
        },
        onInteractOutside: (O) => {
          O.type === "dismissableLayer.focusOutside" && T.length > 0 && O.preventDefault();
        },
        onFocusCapture: P ? (O) => {
          O.target === O.currentTarget && (O.stopPropagation(), Ft());
        } : void 0,
        onFocusOutside: P ? (O) => {
          var Se;
          const V = O.target;
          V && (V === L.current || (Se = L.current) != null && Se.contains(V)) && O.preventDefault();
        } : void 0,
        onCloseAutoFocus: P ? (O) => {
          O.preventDefault(), Ft();
        } : void 0,
        children: [
          B && /* @__PURE__ */ p("div", { className: "shrink-0 px-0 pt-1 pb-1", style: { paddingRight: Ae }, children: /* @__PURE__ */ I("div", { "data-menu-search": !0, className: "ui-item ui-item-highlighted flex items-center gap-2 rounded", style: Be, children: [
            m !== null && /* @__PURE__ */ p("span", { "data-menu-search-icon": !0, className: "ui-icon w-3.5 h-3.5 shrink-0 flex items-center justify-center [&>svg]:w-full [&>svg]:h-full", children: m === void 0 ? /* @__PURE__ */ p(Rr, {}) : m }),
            /* @__PURE__ */ p(
              "input",
              {
                ref: Te,
                value: F,
                onChange: (O) => pe(O.target.value),
                placeholder: h ?? "Search…",
                className: "flex-1 min-w-0 bg-transparent outline-none text-current placeholder:text-current placeholder:opacity-50 cursor-text"
              }
            ),
            F ? /* @__PURE__ */ p(
              "button",
              {
                type: "button",
                tabIndex: -1,
                "aria-label": "Clear search",
                className: "shrink-0 ui-icon-btn rounded flex items-center justify-center p-1 -m-1",
                onPointerDown: (O) => O.stopPropagation(),
                onClick: () => {
                  var O;
                  pe(""), (O = Te.current) == null || O.focus();
                },
                children: /* @__PURE__ */ p(Hn, { className: "w-3.5 h-3.5" })
              }
            ) : /* @__PURE__ */ p("span", { className: "w-3.5 h-3.5 shrink-0" })
          ] }) }),
          Me ? /* @__PURE__ */ I("div", { "data-menu-items": !0, className: "flex-1 min-h-0 overflow-y-auto scrollbar-custom flex flex-col", children: [
            /* @__PURE__ */ p(Jr, { edge: "top", show: yt.top }),
            l,
            be && Dt,
            /* @__PURE__ */ p(Jr, { edge: "bottom", show: yt.bottom })
          ] }) : /* @__PURE__ */ I(pt, { children: [
            /* @__PURE__ */ p(Jr, { edge: "top", show: yt.top }),
            l,
            be && Dt,
            /* @__PURE__ */ p(Jr, { edge: "bottom", show: yt.bottom })
          ] }),
          xe && (x == null ? void 0 : x.footer) !== !1 && /* @__PURE__ */ p(
            kl,
            {
              count: De.count,
              max: x == null ? void 0 : x.max,
              hiddenCount: (x == null ? void 0 : x.hiddenNote) === !1 ? 0 : De.hiddenCount,
              clear: (x == null ? void 0 : x.clear) !== !1,
              theme: N,
              onClear: De.clear,
              hero: {
                label: X,
                onClick: () => {
                  De.commit(), lt(!1);
                },
                disabled: De.count === 0
              }
            }
          )
        ]
      }
    ) }) }) }) }) }) }) }) })
  ] });
}
function Lu({
  item: n,
  isActive: e,
  itemSize: t,
  itemRender: r,
  closeOnSelect: i,
  onSelect: o,
  d: s
}) {
  const l = bo(() => o(n.id));
  return /* @__PURE__ */ p(
    Xe.Item,
    {
      style: t,
      className: `flex-1 min-w-0 rounded outline-none cursor-pointer flex items-center ${s.rowText} ${e ? "" : s.rowTextHover}`,
      onSelect: (a) => {
        if (l.takeGhost()) {
          a.preventDefault();
          return;
        }
        if (l.suppressSelect()) {
          i || a.preventDefault();
          return;
        }
        i || a.preventDefault(), o(n.id);
      },
      onClick: l.onClick,
      onPointerDown: l.onPointerDown,
      onPointerUp: l.onPointerUp,
      onPointerCancel: l.onPointerCancel,
      onTouchStart: () => {
      },
      children: /* @__PURE__ */ p("span", { className: `truncate ${e ? s.rowActiveText : ""}`, children: r ? r(n) : n.name })
    }
  );
}
function zu({
  open: n,
  onClose: e,
  items: t,
  activeId: r,
  onSelect: i,
  onRename: o,
  onDuplicate: s,
  onDelete: l,
  onCreate: a,
  onImport: u,
  onExport: c,
  onReset: d,
  onTrash: f,
  closeOnSelect: h,
  readOnly: m = !1,
  theme: g,
  align: v,
  label: y,
  header: x,
  itemLabel: C,
  trigger: k,
  minItems: N = 1,
  itemRender: T,
  morph: $ = !0,
  contentClassName: D
}) {
  const w = Hr(), M = To(), [A, L] = re(null), [j, W] = re(""), [le, oe] = re(null), ee = S(j);
  ee.current = j;
  const _ = S(null), P = S(null), [F, pe] = re(null), E = ne((B) => {
    P.current = B, pe(B);
  }, []), G = ml({
    open: n,
    scroller: () => P.current,
    row: () => {
      var B;
      return ((B = P.current) == null ? void 0 : B.querySelector('[data-active="1"]')) ?? null;
    }
  });
  ce(() => {
    if (!n) return;
    const B = (U) => {
      var z, X;
      const be = U.target;
      if (be && be.closest("input, textarea, [contenteditable]")) {
        if (A && be === _.current)
          if (U.key === "Enter") {
            if (U.preventDefault(), U.stopImmediatePropagation(), cn(U)) return;
            Te();
          } else U.key === "Escape" && (U.preventDefault(), U.stopImmediatePropagation(), Re());
        return;
      }
      const xe = (z = P.current) == null ? void 0 : z.closest(".ui-menu");
      if (!xe || !xe.contains(U.target)) return;
      const Me = xe.ownerDocument, ie = [...xe.querySelectorAll('[data-im-row] > [role="menuitem"]:first-child')], Qe = [...xe.querySelectorAll(':scope > div:last-child > [role="menuitem"]')], De = [...ie, ...Qe];
      if (U.key === "ArrowDown" || U.key === "ArrowUp") {
        U.preventDefault(), U.stopImmediatePropagation();
        const J = Me.activeElement;
        let Ce = J ? De.indexOf(J) : -1;
        if (Ce < 0 && J) {
          const Ke = J.closest("[data-im-row]"), ze = Ke == null ? void 0 : Ke.querySelector('[role="menuitem"]:first-child');
          ze && (Ce = ie.indexOf(ze));
        }
        const fe = U.key === "ArrowDown" ? 1 : -1, de = Ce < 0 ? fe === 1 ? 0 : De.length - 1 : (Ce + fe + De.length) % De.length, Le = De[de];
        Le == null || Le.focus({ preventScroll: !0 }), bn((Le == null ? void 0 : Le.closest("[data-im-row]")) ?? Le, "nearest", P.current);
        return;
      }
      if (U.key === "ArrowLeft" || U.key === "ArrowRight") {
        const J = Me.activeElement, Ce = J == null ? void 0 : J.closest("[data-im-row]");
        if (!Ce) return;
        U.preventDefault(), U.stopImmediatePropagation();
        const fe = [...Ce.querySelectorAll('[role="menuitem"]')].slice(1);
        if (fe.length === 0) return;
        const de = J && Ce.contains(J) ? fe.indexOf(J) : -1, Le = U.key === "ArrowRight" ? 1 : -1, Ke = de < 0 ? 0 : (de + Le + fe.length) % fe.length;
        (X = fe[Ke]) == null || X.focus({ preventScroll: !0 });
        return;
      }
    }, te = (F == null ? void 0 : F.ownerDocument) ?? null;
    return te == null || te.addEventListener("keydown", B, { capture: !0 }), () => te == null ? void 0 : te.removeEventListener("keydown", B, { capture: !0 });
  }, [n, A, F]), ce(() => {
    if (!A) return;
    const B = t.find((xe) => xe.id === A);
    B && !j && W(B.name);
    const te = requestAnimationFrame(() => {
      const xe = _.current;
      xe && (xe.focus(), xe.select());
    });
    let U = 0;
    const be = window.setInterval(() => {
      const xe = _.current;
      if (U++, !xe || U > 12) {
        clearInterval(be);
        return;
      }
      xe.ownerDocument.activeElement !== xe && (xe.focus(), xe.select());
    }, 50);
    return () => {
      cancelAnimationFrame(te), clearInterval(be);
    };
  }, [A]), ce(() => {
    if (A) {
      const B = t.find((te) => te.id === A);
      B && !j && W(B.name);
    }
  }, [A, t]);
  const me = (B, te) => {
    oe(null), L(B), W(te);
  }, Te = () => {
    if (!A) return;
    const B = ee.current.trim(), te = t.some((be) => be.id === A);
    if (!B) {
      if (!te) {
        const be = o(A, B);
        if (typeof be == "string" && be) {
          oe(be);
          return;
        }
      }
      L(null), W(""), oe(null);
      return;
    }
    const U = o(A, B);
    if (typeof U == "string" && U) {
      oe(U);
      return;
    }
    oe(null), L(null), W("");
  }, Re = () => {
    L(null), W(""), oe(null);
  }, Be = C || x.replace(/S$/, "").replace(/s$/, ""), ke = !!A && !t.some((B) => B.id === A) && A ? [...t, { id: A, name: "" }] : t;
  return /* @__PURE__ */ I(jr, { open: n, onOpenChange: (B) => {
    if (B)
      L(null), W(""), oe(null);
    else {
      const te = !!A && t.some((U) => U.id === A);
      A && te && j.trim() && o(A, j.trim()), L(null), W(""), oe(null);
    }
    (!B || !m) && e(B);
  }, width: "w-80", theme: g, align: v, trigger: k, morph: $, contentClassName: D, children: [
    /* @__PURE__ */ p("div", { className: `shrink-0 ${w.headerText}`, children: x }),
    /* @__PURE__ */ p("div", { ref: E, "data-im-list": !0, onPointerEnter: G.engage, onPointerDown: G.engage, className: "flex-1 min-h-0 overflow-y-auto scrollbar-custom flex flex-col", children: ke.map((B) => {
      const te = B.id === r, U = A === B.id, be = U && !t.some((ie) => ie.id === B.id), xe = B.name.trim() || (be ? `new ${Be}` : "item"), Me = !!B.builtin;
      return /* @__PURE__ */ I(rt.Fragment, { children: [
        /* @__PURE__ */ p("div", { "data-im-row": B.id, "data-active": te ? "1" : void 0, className: `scroll-my-4 flex items-center gap-1 rounded ${te || U ? w.rowActiveBg : w.rowHoverBg} ${A && !U ? "opacity-40 pointer-events-none" : ""}`, children: U ? /* @__PURE__ */ I(pt, { children: [
          /* @__PURE__ */ p("div", { className: "flex-1 min-w-0 flex items-center", children: /* @__PURE__ */ p(
            "input",
            {
              ref: _,
              autoFocus: !0,
              value: j,
              "aria-label": be ? `Name new ${Be}` : `Rename ${xe}`,
              onChange: (ie) => {
                W(ie.target.value), le && oe(null);
              },
              onKeyDown: (ie) => {
                if (ie.key === "Enter") {
                  if (ie.preventDefault(), ie.stopPropagation(), cn(ie)) return;
                  Te();
                }
                ie.key === "Escape" && (ie.preventDefault(), ie.stopPropagation(), Re());
              },
              className: "w-full outline-none bg-transparent placeholder:text-current placeholder:opacity-50",
              style: M
            }
          ) }),
          /* @__PURE__ */ p(
            Xe.Item,
            {
              "aria-label": be ? `Create ${Be}` : `Confirm rename ${xe}`,
              title: be ? `Create ${Be}` : `Confirm rename ${xe}`,
              className: `shrink-0 ${w.btnSize} rounded flex items-center justify-center outline-none cursor-pointer ${w.editConfirm}`,
              onSelect: (ie) => {
                ie.preventDefault(), Te();
              },
              onTouchStart: () => {
              },
              children: /* @__PURE__ */ p(hr, { className: w.btnIcon, "aria-hidden": !0 })
            }
          ),
          /* @__PURE__ */ p(
            Xe.Item,
            {
              "aria-label": be ? `Cancel new ${Be}` : `Cancel rename ${xe}`,
              title: be ? `Cancel new ${Be}` : `Cancel rename ${xe}`,
              className: `shrink-0 ${w.btnSize} rounded flex items-center justify-center outline-none cursor-pointer mr-1 ${w.editCancel}`,
              onSelect: (ie) => {
                ie.preventDefault(), Re();
              },
              onTouchStart: () => {
              },
              children: /* @__PURE__ */ p(Hn, { className: w.btnIcon, "aria-hidden": !0 })
            }
          )
        ] }) : /* @__PURE__ */ I(pt, { children: [
          /* @__PURE__ */ p(
            Lu,
            {
              item: B,
              isActive: te,
              itemSize: M,
              itemRender: T,
              closeOnSelect: h,
              onSelect: i,
              d: w
            }
          ),
          !Me && /* @__PURE__ */ I(pt, { children: [
            /* @__PURE__ */ p(
              Xe.Item,
              {
                "aria-label": `Rename ${xe}`,
                title: `Rename ${xe}`,
                className: `shrink-0 ${w.btnSize} rounded flex items-center justify-center outline-none cursor-pointer ${te ? w.btnActive : w.btnBase}`,
                onSelect: (ie) => {
                  ie.preventDefault(), me(B.id, B.name);
                },
                onTouchStart: () => {
                },
                disabled: m,
                children: /* @__PURE__ */ p(oc, { className: w.btnIcon, "aria-hidden": !0 })
              }
            ),
            s && /* @__PURE__ */ p(
              Xe.Item,
              {
                "aria-label": `Duplicate ${xe}`,
                title: `Duplicate ${xe}`,
                className: `shrink-0 ${w.btnSize} rounded flex items-center justify-center outline-none cursor-pointer ${te ? w.btnActive : w.btnBase}`,
                onSelect: (ie) => {
                  ie.preventDefault();
                  const Qe = s(B.id);
                  Qe && me(Qe, `${B.name} Copy`);
                },
                onTouchStart: () => {
                },
                disabled: m,
                children: /* @__PURE__ */ p(Ys, { className: w.btnIcon, "aria-hidden": !0 })
              }
            ),
            /* @__PURE__ */ p(
              Xe.Item,
              {
                "aria-label": `Delete ${xe}`,
                title: `Delete ${xe}`,
                className: `shrink-0 ${w.btnSize} rounded flex items-center justify-center outline-none cursor-pointer mr-1 ${t.length <= N ? w.btnDisabled : te ? w.btnDangerActive : w.btnDanger}`,
                onSelect: (ie) => {
                  ie.preventDefault(), l(B.id);
                },
                onTouchStart: () => {
                },
                disabled: m || t.length <= N,
                children: /* @__PURE__ */ p(Xi, { className: w.btnIcon, "aria-hidden": !0 })
              }
            )
          ] })
        ] }) }),
        U && le && /* @__PURE__ */ p(
          "p",
          {
            role: "alert",
            "data-im-error": !0,
            className: "px-3 pb-1 text-[10px] leading-tight text-[color:var(--ui-danger-text)]",
            children: le
          }
        )
      ] }, B.id);
    }) }),
    /* @__PURE__ */ I("div", { className: `shrink-0 ${A ? "opacity-40 pointer-events-none" : ""}`, children: [
      d && /* @__PURE__ */ I(pt, { children: [
        /* @__PURE__ */ p(Xe.Separator, { className: w.separator }),
        /* @__PURE__ */ I(
          Xe.Item,
          {
            className: `w-full text-left ${w.itemPad} rounded flex items-center gap-2 transition-colors outline-none cursor-pointer select-none ${w.itemDefault} ui-row`,
            onSelect: (B) => {
              B.preventDefault(), d();
            },
            onTouchStart: () => {
            },
            disabled: m,
            children: [
              /* @__PURE__ */ p(Ir, { className: `${w.btnIcon} ${w.icon}` }),
              "Reset to Default"
            ]
          }
        )
      ] }),
      (a || u || c || f) && /* @__PURE__ */ p(Xe.Separator, { className: w.separator }),
      a && /* @__PURE__ */ I(
        Xe.Item,
        {
          className: `w-full text-left ${w.itemPad} rounded flex items-center gap-2 transition-colors outline-none cursor-pointer select-none ${w.itemDefault} ui-row`,
          onSelect: (B) => {
            B.preventDefault();
            const te = a();
            te && me(te, "");
          },
          onTouchStart: () => {
          },
          disabled: m,
          children: [
            /* @__PURE__ */ p(Ei, { className: `${w.btnIcon} ${w.icon}` }),
            "New ",
            Be
          ]
        }
      ),
      u && /* @__PURE__ */ I(
        Xe.Item,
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
              /* @__PURE__ */ p("polyline", { points: "7 10 12 15 17 10" }),
              /* @__PURE__ */ p("line", { x1: "12", y1: "15", x2: "12", y2: "3" })
            ] }),
            "Import"
          ]
        }
      ),
      c && /* @__PURE__ */ I(
        Xe.Item,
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
              /* @__PURE__ */ p("polyline", { points: "17 8 12 3 7 8" }),
              /* @__PURE__ */ p("line", { x1: "12", y1: "3", x2: "12", y2: "15" })
            ] }),
            "Export"
          ]
        }
      ),
      f && /* @__PURE__ */ I(
        Xe.Item,
        {
          className: `w-full text-left ${w.itemPad} rounded flex items-center gap-2 transition-colors outline-none cursor-pointer select-none ${w.itemDefault} ui-row`,
          onSelect: (B) => {
            B.preventDefault(), f();
          },
          onTouchStart: () => {
          },
          disabled: m,
          children: [
            /* @__PURE__ */ p(Xi, { className: `${w.btnIcon} ${w.icon}` }),
            "Trash"
          ]
        }
      )
    ] })
  ] });
}
function Xn({
  onClick: n,
  icon: e,
  disabled: t = !1,
  variant: r = "default",
  className: i = "",
  children: o,
  keepOpen: s = !1,
  selected: l = !1,
  rightAction: a,
  trailing: u,
  group: c,
  itemId: d
}) {
  var P;
  Co();
  const f = Hr(), h = To(), m = Sl(), g = S(!1), v = S(null), y = vu(), x = !!y && d !== void 0, C = y && d !== void 0 ? y.isSelected(d) : l, k = t || (y && d !== void 0 ? !y.canToggle(d) : !1), N = () => {
    k || (y && d !== void 0 ? y.toggle(d) : n());
  }, T = bo(N, k), { myIndex: $, highlighted: D, setPointer: w, api: M } = El({
    label: () => Cl(o),
    activate: N,
    disabled: k,
    group: c,
    itemId: d
  }), { query: A } = Au(), L = A.trim() !== "" && $ < 0, j = Du(), W = c == null ? void 0 : c.trim(), le = !!W && $ >= 0 && ($ === 0 || ((P = M == null ? void 0 : M.items[$ - 1]) == null ? void 0 : P.group) !== W), oe = W && y ? ((M == null ? void 0 : M.items) ?? []).filter((F) => F.group === W && F.itemId).map((F) => F.itemId).filter((F) => !y.isDisabled(F)) : [], ee = y && oe.length > 0 ? y.groupState(oe) : "none", _ = r === "danger" ? f.itemDanger : f.itemDefault;
  return /* @__PURE__ */ I(pt, { children: [
    le && /* Sticky wrapper: visual only — header keeps its exact look/hover and
    the Radix Item stays its sibling (keyboard order untouched). */
    /* @__PURE__ */ p("div", { "data-sticky-header": !0, children: /* @__PURE__ */ p(
      "div",
      {
        "data-menu-group": W,
        role: "presentation",
        className: `ui-label shrink-0 select-none font-semibold uppercase tracking-wider ${y && oe.length > 0 ? "" : "pointer-events-none"}`,
        style: m,
        children: y && oe.length > 0 ? /* @__PURE__ */ I("span", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ p(
            "button",
            {
              type: "button",
              tabIndex: -1,
              "aria-label": `Select all ${W}`,
              onMouseDown: (F) => F.preventDefault(),
              onClick: () => y.toggleGroup(oe),
              className: "flex shrink-0 cursor-pointer items-center justify-center rounded pointer-events-auto",
              children: /* @__PURE__ */ p(
                mi,
                {
                  checked: ee === "all",
                  indeterminate: ee === "some",
                  indicator: y.indicator
                }
              )
            }
          ),
          /* @__PURE__ */ p("span", { className: "flex-1 truncate", children: W })
        ] }) : W
      }
    ) }),
    /* @__PURE__ */ I(
      Xe.Item,
      {
        ref: v,
        id: j && $ >= 0 ? `${j}-opt-${$}` : void 0,
        "data-ei": $ >= 0 ? $ : void 0,
        ...x ? { role: "menuitemcheckbox", "aria-checked": C } : {},
        style: { ...h, display: L ? "none" : void 0 },
        className: `w-full text-left rounded flex items-center gap-2 outline-none cursor-pointer select-none ${_} ${x ? "" : l ? "ui-item-selected" : ""} ${D ? "ui-item-highlighted" : ""} ${k ? "opacity-30 pointer-events-none" : ""} ${i}`,
        onSelect: (F) => {
          if (g.current) {
            g.current = !1;
            return;
          }
          if (T.takeGhost()) {
            F.preventDefault();
            return;
          }
          if (T.suppressSelect()) {
            (s || x) && F.preventDefault();
            return;
          }
          if (x) {
            F.preventDefault(), y && d !== void 0 && y.toggle(d);
            return;
          }
          s && F.preventDefault(), n();
        },
        onClick: T.onClick,
        onPointerDown: T.onPointerDown,
        onPointerUp: T.onPointerUp,
        onPointerCancel: T.onPointerCancel,
        onPointerEnter: () => {
          w($);
        },
        onTouchStart: () => {
        },
        disabled: k,
        children: [
          x && /* @__PURE__ */ p(mi, { checked: C, disabled: k, indicator: y.indicator }),
          e && /* @__PURE__ */ p("span", { className: `${f.icon} shrink-0`, children: e }),
          /* @__PURE__ */ p("span", { className: "flex-1 truncate", children: o }),
          u && /* @__PURE__ */ p("span", { className: "shrink-0 ml-1 flex items-center", children: u }),
          a && /* @__PURE__ */ p(
            "span",
            {
              className: `shrink-0 ml-1 p-0.5 rounded ${f.rightAction}`,
              title: a.title,
              onPointerDown: (F) => {
                F.stopPropagation(), F.preventDefault(), g.current = !0, a.onClick();
              },
              onPointerUp: (F) => F.stopPropagation(),
              onClick: (F) => {
                F.stopPropagation(), F.preventDefault();
              },
              children: a.icon
            }
          )
        ]
      }
    )
  ] });
}
function Ml({ id: n, label: e, icon: t, width: r, side: i = "right", children: o, contentClassName: s, touchPresentation: l }) {
  const { chain: a, setChain: u, morph: c, keyboardOpened: d, setKeyboardOpened: f } = dn(Eo), h = a.includes(n), m = l ?? "replace", g = Je && m === "accordion", v = Je && m === "replace", y = a[a.length - 1] === n;
  Co();
  const x = Eu(), C = pr(), k = S(null), N = S(null), T = S(null), $ = S(null), D = S(0), w = S(0), M = S(null), [A, L] = re(h), [j, W] = re(!1), le = !h && A;
  ce(() => {
    h && L(!0);
  }, [h]);
  const oe = () => u((z) => {
    const X = z.indexOf(n);
    return X >= 0 ? z.slice(0, X) : z;
  }), ee = (z, X) => {
    var Ke;
    const J = (Ke = k.current) == null ? void 0 : Ke.ownerDocument;
    if (!J) return;
    let Ce = 0;
    const fe = () => {
      J.removeEventListener("click", de, !0), J.removeEventListener("pointerdown", Le, !0), Ce && window.clearTimeout(Ce);
    }, de = (ze) => {
      if (Math.hypot(ze.clientX - z, ze.clientY - X) > 14) {
        fe();
        return;
      }
      const it = ze.target;
      if (it != null && it.closest('[role="menuitem"]')) {
        fe();
        return;
      }
      ze.preventDefault(), ze.stopImmediatePropagation(), fe();
    }, Le = () => fe();
    J.addEventListener("click", de, !0), J.addEventListener("pointerdown", Le, !0), Ce = window.setTimeout(fe, 600);
  }, _ = () => {
    if (v && er(c)) {
      const z = N.current, X = $.current;
      if (z && X && z.isConnected && X.isConnected) {
        const J = z.getBoundingClientRect();
        delete X.dataset.submenuOpen, delete X.dataset.submenuInert, z.style.visibility = "hidden", pi(w, X, J);
      }
    }
    oe();
  }, P = Di(), F = Mo(), pe = S(F);
  pe.current = F;
  const E = S(null);
  ce(() => {
    var X;
    const z = {
      label: e,
      activate: () => {
        f(n), u((J) => J.includes(n) ? J : [...J, n]);
      },
      submenu: !0
    };
    return E.current = z, (X = pe.current) == null ? void 0 : X.register(z);
  }, []);
  const G = F && E.current ? F.items.indexOf(E.current) : -1, me = G >= 0 && G === F.highlightedIndex, Te = ne(() => {
    const z = k.current;
    if (!z) return null;
    const X = z.getBoundingClientRect();
    return { left: X.left, top: X.top, width: X.width, height: X.height };
  }, []), Re = Ii({
    visible: h,
    /* Replace owns the transition (FLIP via playRectMorph on both edges);
       the generic scale/fade would fight it. Desktop side flyouts keep it. */
    morph: c && !v,
    anchor: Te,
    onClosed: () => L(!1)
  }), Be = S(() => {
  }), Ae = S(() => {
  }), ke = S(() => {
  });
  Ro(h && y, P, Be, {
    onCloseSub: () => {
      _(), F && G >= 0 && F.setHighlighted(G, "keyboard");
    }
  });
  const B = S(d);
  B.current = d, ce(() => {
    h && (B.current === n ? (P.setHighlighted(0, "keyboard"), requestAnimationFrame(() => {
      var z;
      return (z = N.current) == null ? void 0 : z.focus();
    }), f(null)) : P.setHighlighted(-1, "keyboard"));
  }, [h]), Ao(h, Ae), Io(h, P, Be, N, !y, ke), ce(() => {
    if (!g || !h) return;
    const z = k.current, X = (z == null ? void 0 : z.closest("[data-submenu-panel]")) ?? (z == null ? void 0 : z.closest('[role="menu"]'));
    if (X)
      return X.dataset.submenuOpen = "accordion", () => {
        delete X.dataset.submenuOpen;
      };
  }, [g, h]);
  const [te, U] = re(null);
  Ze(() => {
    const z = N.current;
    if (!z) return;
    const X = () => {
      const fe = T.current;
      if (!fe) {
        z.style.removeProperty("--ui-submenu-sticky-top");
        return;
      }
      const de = getComputedStyle(fe), Le = (parseFloat(de.top) || 0) + fe.getBoundingClientRect().height + (parseFloat(de.marginBottom) || 0);
      z.style.setProperty("--ui-submenu-sticky-top", `${Math.max(0, Le)}px`);
    };
    X();
    const J = T.current;
    if (!J) return () => {
      z.style.removeProperty("--ui-submenu-sticky-top");
    };
    const Ce = new ResizeObserver(X);
    return Ce.observe(J), () => {
      Ce.disconnect(), z.style.removeProperty("--ui-submenu-sticky-top");
    };
  }, [h, te, j]), ce(() => {
    if (!h || !j) return;
    const z = N.current;
    if (z)
      return wo(z);
  }, [h, j, te]), Ze(() => {
    if (!h || !Je || g) {
      U(null);
      return;
    }
    const z = k.current, X = z == null ? void 0 : z.closest('[role="menu"]');
    if (!z || !X) return;
    $.current = X;
    const J = z.getBoundingClientRect(), Ce = X.getBoundingClientRect(), fe = parseInt(getComputedStyle(X).zIndex, 10) || 0;
    U({
      presentation: "replace",
      sideOffset: Ce.left - J.right,
      alignOffset: Ce.top - J.top,
      width: Ce.width,
      childZ: fe + 2
    }), X.dataset.submenuOpen = "replace", N.current && er(c) && (N.current.style.visibility = "hidden");
    const de = window.setTimeout(() => {
      X.isConnected && (X.dataset.submenuInert = "replace");
    }, 320);
    return () => {
      window.clearTimeout(de), delete X.dataset.submenuOpen, delete X.dataset.submenuInert, $.current === X && ($.current = null);
    };
  }, [h, m]), Ze(() => {
    if (!h || !v || !te || !j || !er(c)) return;
    const z = N.current, X = $.current;
    if (!z || !X) return;
    z.style.visibility = "hidden";
    let J = 0, Ce = 0;
    return J = requestAnimationFrame(() => {
      Ce = requestAnimationFrame(() => {
        if (!z.isConnected || !X.isConnected) return;
        const fe = X.getBoundingClientRect();
        !fe.width || !fe.height || (z.style.visibility = "visible", pi(D, z, fe));
      });
    }), () => {
      cancelAnimationFrame(J), cancelAnimationFrame(Ce);
    };
  }, [h, v, te, j]), rt.useLayoutEffect(() => {
    var X;
    if (!h || P.highlightedIndex < 0 || P.pointerDriven) return;
    const z = (X = N.current) == null ? void 0 : X.querySelector(`[data-ei="${P.highlightedIndex}"]`);
    bn(z, "nearest", N.current);
  }, [h, P.highlightedIndex, P.pointerDriven]);
  const be = S(null), xe = ne((z) => {
    var X;
    if (z) {
      z.addEventListener("keydown", Be.current, { capture: !0 }), z.addEventListener("wheel", Ae.current, { passive: !1 });
      const J = z.ownerDocument;
      be.current = J, J.addEventListener("keydown", ke.current, { capture: !0 });
    } else
      (X = be.current) == null || X.removeEventListener("keydown", ke.current, { capture: !0 }), be.current = null;
    N.current = z, W(!!z), Re(z);
  }, [Re]), Me = nt(), ie = { padding: `${q(8, 12, Me)}px ${q(12, 16, Me)}px`, fontSize: q(12, 14, Me) }, Qe = `w-full text-left rounded flex items-center gap-2 outline-none cursor-pointer select-none justify-between ui-item${me ? " ui-item-highlighted" : ""}${le ? " ui-sub-closing" : ""}`, De = `ui-menu rounded-lg shadow-xl z-[210] p-1 flex flex-col select-none max-h-[min(85vh,calc(100dvh-16px))] overflow-y-auto min-w-0 scrollbar-custom ${r || "w-48"} ${s || ""}`;
  return /* @__PURE__ */ I(Xe.Sub, { open: h || A, onOpenChange: (z) => u((X) => {
    if (!z) {
      const J = X.indexOf(n);
      return J >= 0 ? X.slice(0, J) : X;
    }
    return X.includes(n) ? X : [...X, n];
  }), children: [
    /* @__PURE__ */ I(
      Xe.SubTrigger,
      {
        ref: k,
        "data-ei": G >= 0 ? G : void 0,
        "data-submenu-header": Je ? "true" : void 0,
        style: ie,
        className: Qe,
        onTouchStart: () => {
        },
        onPointerEnter: () => {
          F && G >= 0 && F.setHighlighted(G, "pointer");
        },
        onPointerDown: (z) => {
          z.pointerType === "pen" ? (z.preventDefault(), u((X) => h ? X.slice(0, X.indexOf(n)) : [...X, n])) : v && z.pointerType === "touch" && (M.current = { x: z.clientX, y: z.clientY });
        },
        onPointerUp: (z) => {
          if (!v || z.pointerType !== "touch") return;
          const X = M.current;
          M.current = null, !(!X || h) && (Math.hypot(z.clientX - X.x, z.clientY - X.y) > 8 || (f(null), ee(z.clientX, z.clientY), u((J) => J.includes(n) ? J : [...J, n])));
        },
        onPointerCancel: () => {
          M.current = null;
        },
        onClick: (z) => {
          if (ul(z.currentTarget, z)) {
            z.preventDefault();
            return;
          }
          !g || !h || (z.preventDefault(), z.stopPropagation(), _());
        },
        children: [
          i === "left" && /* @__PURE__ */ p(ui, { className: "w-3 h-3 ui-icon rotate-180 order-first" }),
          /* @__PURE__ */ I("span", { className: "flex items-center gap-2", children: [
            t && /* @__PURE__ */ p("span", { className: "ui-icon shrink-0", children: t }),
            e
          ] }),
          i === "right" && /* @__PURE__ */ p(ui, { className: "w-3 h-3 ui-icon" })
        ]
      }
    ),
    g && h && /* The accordion body: rendered INLINE in the parent card, below the
    reordered header row. No portal, no positioning — the card simply
    grows and the panel fades/slides in. */
    /* @__PURE__ */ p("div", { "data-submenu-panel": !0, className: "ui-submenu-panel", children: o }),
    !g && /* @__PURE__ */ p(Xe.Portal, { container: C ?? void 0, children: /* @__PURE__ */ p(
      Xe.SubContent,
      {
        ref: xe,
        ...x,
        "data-submenu-content": !0,
        "data-submenu-presentation": te == null ? void 0 : te.presentation,
        className: De,
        align: te ? "start" : void 0,
        sideOffset: te ? te.sideOffset : 8,
        alignOffset: te ? te.alignOffset : -4,
        collisionPadding: 8,
        style: te ? { width: te.width, zIndex: te.childZ } : void 0,
        onPointerLeave: P.pointerLeave,
        onFocusOutside: (z) => {
          const X = z.target, J = N.current;
          if (!X || !J) return;
          const Ce = X.closest('[role="menu"], [data-radix-menu-content], [data-radix-popper-content-wrapper]');
          if (!Ce) return;
          if (J.contains(X) || J.contains(Ce)) {
            z.preventDefault();
            return;
          }
          const fe = Ce.getAttribute("aria-labelledby"), de = fe ? X.ownerDocument.getElementById(fe) : null;
          de && J.contains(de) && z.preventDefault();
        },
        children: /* @__PURE__ */ I(Kr.Provider, { value: P, children: [
          te && /* Back is a NORMAL menu item (same row height/padding as every
          other row), pinned above the scrolling list with the standard
          divider beneath it. It names the immediate parent. */
          /* @__PURE__ */ p(
            "div",
            {
              ref: T,
              "data-submenu-back": !0,
              className: "sticky -top-1 z-10 -mx-1 -mt-1 mb-1 shrink-0 border-b border-[color:var(--ui-sep)] bg-[var(--ui-menu-bg)]",
              children: /* @__PURE__ */ p(
                Xn,
                {
                  keepOpen: !0,
                  onClick: _,
                  icon: /* @__PURE__ */ p(Us, { className: "h-3.5 w-3.5 shrink-0" }),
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
const Wn = 8, jm = ({ open: n, x: e, y: t, onClose: r, children: i, containerRef: o, label: s = "Context menu", theme: l, morph: a = !0 }) => {
  const u = Pt(), c = l ? { theme: l, attrs: { "data-theme": l } } : u ? pl(void 0, u) : { theme: "light", attrs: { "data-theme": "light" } }, { theme: d } = c, f = nt(), h = q(12, 14, f), m = S(null), g = _r(), [v, y] = re(!1), [x, C] = re([]), [k, N] = re(null), T = Di();
  ce(() => {
    if (n)
      return T.setHighlighted(-1, "keyboard"), fl(r);
  }, [n, r]);
  const $ = S({ left: e, top: t });
  n && ($.current = { left: e, top: t });
  const D = ne(() => ({ left: $.current.left, top: $.current.top, width: 0, height: 0 }), []), w = Ii({
    visible: !0,
    morph: a,
    anchor: D,
    cloneOnUnmount: !0
  }), M = S(() => {
  }), A = S(() => {
  }), L = S(() => {
  });
  Ro(n, T, M), Ze(() => {
    if (!n || T.highlightedIndex < 0 || T.pointerDriven) return;
    const ee = m.current;
    bn(
      ee == null ? void 0 : ee.querySelector(`[data-ei="${T.highlightedIndex}"]`),
      "nearest",
      ee
    );
  }, [n, T.highlightedIndex, T.pointerDriven]), Ao(n, A), Io(n, T, M, m, x.length > 0, L);
  const j = S(null), W = ne((ee) => {
    var _;
    if (ee) {
      ee.addEventListener("keydown", M.current, { capture: !0 }), ee.addEventListener("wheel", A.current, { passive: !1 });
      const P = ee.ownerDocument;
      j.current = P, P.addEventListener("keydown", L.current, { capture: !0 });
    } else
      (_ = j.current) == null || _.removeEventListener("keydown", L.current, { capture: !0 }), j.current = null;
    m.current = ee, y(!!ee), w(ee);
  }, [w]), [le, oe] = re(null);
  return Ze(() => {
    var B;
    if (!n || !v || !m.current) return;
    const ee = m.current, _ = ee.offsetWidth, P = ee.offsetHeight, F = g ?? null, pe = F ? sl(F) : { x: 0, y: 0, width: 0, height: 0 }, E = F ? ll(F.document) : { left: 0, right: 0, top: 0, bottom: 0 }, G = (B = o == null ? void 0 : o.current) == null ? void 0 : B.getBoundingClientRect(), me = (G ? G.right : pe.x + pe.width) - E.right, Te = (G ? G.bottom : pe.y + pe.height) - E.bottom, Re = (G ? G.left : pe.x) + E.left, Be = (G ? G.top : pe.y) + E.top;
    let Ae = Math.max(Be + Wn, $.current.top), ke = Math.max(Re + Wn, $.current.left);
    ke + _ > me && (ke = Math.max(Re + Wn, me - _ - Wn)), Ae + P > Te && (Ae = Math.max(Be + Wn, Te - P - Wn)), oe({ left: ke, top: Ae });
  }, [n, v, e, t, o]), n ? /* @__PURE__ */ I(Xe.Root, { open: n, onOpenChange: (ee) => {
    ee || r();
  }, modal: !1, children: [
    /* @__PURE__ */ p(Xe.Trigger, { asChild: !0, children: /* @__PURE__ */ p("span", { style: { position: "fixed", inset: 0 }, "aria-hidden": "true" }) }),
    /* @__PURE__ */ p(Xe.Portal, { children: /* @__PURE__ */ p(So.Provider, { value: d, children: /* @__PURE__ */ p(No.Provider, { value: c.attrs, children: /* @__PURE__ */ p(Eo.Provider, { value: { chain: x, setChain: C, morph: a, keyboardOpened: k, setKeyboardOpened: N }, children: /* @__PURE__ */ p(Kr.Provider, { value: T, children: /* @__PURE__ */ p(
      Xe.Content,
      {
        ref: W,
        ...c.attrs,
        "aria-label": s,
        "aria-labelledby": void 0,
        "data-ui-fixed": !0,
        className: "fixed ui-menu rounded-lg shadow-xl p-1 z-[9999] min-w-[180px] max-h-[85vh] overflow-y-auto scrollbar-custom",
        style: {
          fontSize: h,
          left: (le == null ? void 0 : le.left) ?? $.current.left,
          top: (le == null ? void 0 : le.top) ?? $.current.top,
          touchAction: "manipulation"
        },
        onPointerLeave: T.pointerLeave,
        children: i
      }
    ) }) }) }) }) })
  ] }) : null;
}, Wm = ({ onClick: n, variant: e = "default", icon: t, disabled: r = !1, selected: i = !1, trailing: o, children: s }) => {
  const l = nt(), a = { padding: `${q(8, 12, l)}px ${q(12, 16, l)}px`, fontSize: q(12, 14, l) }, u = Mo(), c = S(u);
  c.current = u;
  const d = S(null), f = dl();
  ce(() => {
    var v;
    const g = { label: Cl(s), activate: () => {
      r || n();
    } };
    return d.current = g, (v = c.current) == null ? void 0 : v.register(g);
  }, []);
  const h = u && d.current ? u.items.indexOf(d.current) : -1, m = !r && h >= 0 && h === u.highlightedIndex;
  return /* @__PURE__ */ I(
    Xe.Item,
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
      onPointerEnter: () => {
        !r && u && h >= 0 && u.setHighlighted(h, "pointer");
      },
      onTouchStart: () => {
      },
      disabled: r,
      style: a,
      className: `w-full text-left flex items-center gap-2 rounded cursor-pointer ${r ? "opacity-40 cursor-default" : e === "danger" ? "ui-item ui-item-danger" : "ui-item"} ${i ? "ui-item-selected" : ""} ${m ? "ui-item-highlighted" : ""}`,
      children: [
        t,
        /* @__PURE__ */ p("span", { className: "flex-1 truncate", children: s }),
        o && /* @__PURE__ */ p("span", { className: "shrink-0 ml-1 flex items-center", children: o })
      ]
    }
  );
}, qm = () => /* @__PURE__ */ p(Xe.Separator, { className: "ui-sep my-1" }), Vm = (n) => /* @__PURE__ */ p(Ml, { ...n, width: n.width || "min-w-[180px]!", contentClassName: "z-[10000]" }), Ye = 8, Rl = "[data-modal-stack]", si = 0.94;
function ns({
  iconSize: n,
  boxSize: e,
  marginY: t,
  marginRight: r
}) {
  return /* @__PURE__ */ p(
    Ln.Close,
    {
      "data-modal-close": !0,
      "aria-label": "Close",
      title: "Close",
      style: { width: e, height: e, marginTop: t, marginBottom: t, marginRight: r },
      className: "cursor-pointer inline-flex items-center justify-center shrink-0 rounded-md text-[color:var(--ui-modal-muted)] hover:text-[color:var(--ui-modal-title)] transition-colors",
      children: /* @__PURE__ */ p(Hn, { "aria-hidden": "true", style: { width: n, height: n } })
    }
  );
}
function qn() {
  return typeof window < "u" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
function Sn(n) {
  if (!n) return { top: 0, height: 0, bottom: 0 };
  const e = n.visualViewport, t = e ? e.offsetTop : 0, r = e ? e.height : n.innerHeight;
  return { top: t, height: r, bottom: t + r };
}
function Pu(n, e, t) {
  const r = ++n.current;
  e.style.transition = "none", e.style.transformOrigin = "center", e.style.transform = `scale(${si})`, e.getBoundingClientRect(), requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      n.current === r && (e.style.transition = `transform ${Lt}ms ${Rn}`, e.style.transform = "none", window.setTimeout(() => {
        n.current === r && (e.style.transition = "", e.style.transform = "", e.style.transformOrigin = "", t());
      }, Lt + 60));
    });
  });
}
function rs(n, e, t) {
  const r = ++n.current, i = e.getBoundingClientRect(), o = 1 - si, s = { left: i.left + i.width * o / 2, top: i.top + i.height * o / 2, width: i.width * si, height: i.height * si };
  e.style.transition = `transform ${Lt}ms ${Rn}, opacity 170ms ease`, e.style.transformOrigin = "0 0", e.style.transform = rl(i, s), e.style.opacity = "0", window.setTimeout(() => {
    n.current === r && (e.style.visibility = "hidden", t(), requestAnimationFrame(() => {
      n.current !== r || e.isConnected || (e.style.transition = "", e.style.transform = "", e.style.transformOrigin = "", e.style.opacity = "", e.style.visibility = "");
    }));
  }, Lt + 60);
}
function Ki(n) {
  const e = n.parentNode;
  return e ? Array.from(e.children).filter((t) => qt(t) && t !== n && t.matches(Rl) && (t.compareDocumentPosition(n) & Node.DOCUMENT_POSITION_FOLLOWING) !== 0).filter((t) => t.getAttribute("data-state") === "open") : [];
}
function Gr(n) {
  const e = n.parentNode;
  return e ? Array.from(e.children).filter((t) => qt(t) && t !== n && t.matches(Rl) && (t.compareDocumentPosition(n) & Node.DOCUMENT_POSITION_PRECEDING) !== 0).filter((t) => t.getAttribute("data-state") === "open") : [];
}
function Il({
  open: n,
  onClose: e,
  title: t,
  icon: r,
  width: i,
  footer: o,
  children: s,
  onReset: l,
  morph: a = !0,
  flat: u = !1,
  closable: c = !0,
  dismissOnBackdrop: d = !0,
  theme: f,
  surface: h,
  accent: m
}) {
  const g = Pt(), v = vo(
    { mode: f, accent: m, surface: h, context: "surface" },
    g
  ), y = v.mode, x = v.surface, C = v.accent, k = S(null), N = S(null), T = S(null), $ = nt(), D = q(20, 24, $), w = q(10, 12, $), M = q(12, 14, $), A = q(14, 16, $), L = q(20, 24, $), j = q(20, 24, $), W = q(20, 24, $), le = q(14, 16, $), oe = q(16, 20, $), ee = q(36, 44, $), _ = -(ee - Math.round(M * 1.42)) / 2, P = -(ee - Math.round(A * 1.42)) / 2, F = -(ee - le) / 2, pe = -(ee - oe) / 2, E = q(10, 12, $), G = q(12, 14, $), me = q(8, 10, $), Te = q(4, 6, $), Re = { padding: `${w}px ${D}px` }, Be = { fontSize: M }, Ae = { padding: `${j}px ${L}px 16px ${L}px` }, ke = { fontSize: A }, B = { padding: `0 ${L}px 16px` }, te = { padding: `${W}px ${L}px` }, U = { fontSize: E, padding: `${Te}px ${me}px` }, [be, xe] = re(!1), Me = S(null), ie = ne((R) => {
    k.current = R, R && (Me.current = R), xe(R !== null);
  }, []), Qe = pr(), De = _r(), z = S(De);
  z.current = De;
  const X = S(null), J = S(!1), [Ce, fe] = re(null), de = S(null), Le = S(!1), Ke = S(!1), ze = S(0), it = S({ w: 0, h: 0 }), st = S(!1), [K, Q] = re(!1), [je, Ne] = re(!1), kt = S(0), yt = S(!1), [Ge, lt] = re(!1), Mt = S(a);
  Mt.current = a;
  const Kt = S(!1), et = S(!1), jt = () => {
    et.current = !0, Q(!0);
  }, tt = () => {
    et.current = !1, Q(!1);
  };
  ce(() => {
    n || (fe(null), st.current = !1, Le.current = !1, Ne(!1));
  }, [n]), Ze(() => {
    if (n && !J.current) {
      const R = z.current ?? (typeof window < "u" ? window : null), ue = (R == null ? void 0 : R.document) ?? (typeof document < "u" ? document : null);
      ue && (Me.current = null, X.current = Jc(ue, k.current));
    }
    J.current = n;
  }, [n]);
  const At = ne((R) => {
    R.preventDefault();
    const ue = X.current;
    if (!ue) return;
    const ge = Me.current;
    ge && (ge.isConnected || (X.current = null, Gc(ue, ge)));
  }, []);
  Ze(() => {
    if (!n || st.current || !be || !k.current) return;
    st.current = !0;
    const R = k.current.getBoundingClientRect(), ue = z.current ?? null, ge = (ue == null ? void 0 : ue.innerWidth) ?? 0, Oe = Sn(ue);
    fe({
      left: Math.max(Ye, Math.min((ge - R.width) / 2, ge - R.width - Ye)),
      top: Math.max(Oe.top + Ye, Math.min(Oe.top + (Oe.height - R.height) / 2, Oe.bottom - R.height - Ye))
    });
  }, [n, be]), Ze(() => {
    if (!n || !be || !a || qn() || !k.current) return;
    const R = k.current, ue = Ki(R), ge = ue[ue.length - 1];
    jt(), ge ? pi(kt, R, ge.getBoundingClientRect(), tt) : Pu(kt, R, tt);
  }, [n, be]);
  const Ft = ne(() => {
    if (!c || yt.current) return;
    const R = k.current, ue = !!R && Ki(R).length > 0;
    if (!R || !a || qn() || ue) {
      e();
      return;
    }
    yt.current = !0, lt(!0), Kt.current = !0, jt(), rs(kt, R, () => {
      yt.current = !1, lt(!1), tt(), e();
    });
  }, [a, e, c]), bt = ne(() => {
    const R = k.current;
    if (!R || Kt.current || !Mt.current || qn() || Ki(R).length > 0) return;
    const ue = R.ownerDocument, ge = R.cloneNode(!0);
    ge.removeAttribute("data-modal-stack"), ge.removeAttribute("data-state"), ge.removeAttribute("role"), ge.removeAttribute("data-aria-hidden"), ge.removeAttribute("tabindex"), ge.setAttribute("aria-hidden", "true"), ge.style.pointerEvents = "none", ue.body.appendChild(ge), rs({ current: 0 }, ge, () => {
      ge.isConnected && ge.remove();
    });
  }, []);
  Ze(() => () => bt(), [bt]);
  const Dt = S(n);
  Ze(() => {
    const R = Dt.current;
    Dt.current = n, R && !n && bt();
  }, [n, be, bt]), ce(() => {
    if (!n || !be || !a || !k.current) return;
    const R = k.current, ue = R.parentNode;
    if (!ue) return;
    let ge = 0, Oe = null, we = !1;
    const Fe = () => {
      ge = 0;
      const He = Gr(R);
      if (He.length > 0)
        R.style.opacity = "", R.style.pointerEvents = "", Oe = He[He.length - 1].getBoundingClientRect(), we = !0, ge = requestAnimationFrame(Fe);
      else if (we) {
        we = !1, Oe && !qn() && (jt(), pi(kt, R, Oe, tt)), Oe = null;
        const vt = z.current ?? null;
        vt == null || vt.setTimeout(() => {
          !R || !R.isConnected || getComputedStyle(R).opacity !== "1" && (R.style.opacity = "1", R.style.pointerEvents = "");
        }, 240);
      }
    }, qe = new MutationObserver(() => {
      !ge && Gr(R).length > 0 && (ge = requestAnimationFrame(Fe));
    });
    return qe.observe(ue, { childList: !0 }), () => {
      qe.disconnect(), ge && cancelAnimationFrame(ge);
    };
  }, [n, be]), ce(() => {
    if (!be || !a || qn() || !k.current) return;
    const R = k.current;
    let ue = Math.round(R.getBoundingClientRect().height), ge = !1;
    const Oe = new ResizeObserver(() => {
      if (!R.isConnected) return;
      const we = Math.round(R.getBoundingClientRect().height);
      if (!ge) {
        ge = !0, ue = we;
        return;
      }
      if (Math.abs(we - ue) < 1) return;
      if (de.current || yt.current || Gr(R).length > 0) {
        ue = we;
        return;
      }
      if (et.current) return;
      const Fe = ue;
      ue = we, jt();
      const qe = R.getBoundingClientRect(), He = Sn(z.current ?? null), vt = !Le.current && !Ke.current, Xt = vt ? He.top + (He.height - Fe) / 2 : qe.top, Ve = vt ? He.top + (He.height - we) / 2 : qe.top;
      R.style.transition = "none", R.style.height = `${Fe}px`, vt && (R.style.top = `${Xt}px`), N.current && (N.current.style.overflow = "hidden"), R.getBoundingClientRect(), requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          R.style.height === `${Fe}px` && (R.style.transition = `height ${Lt}ms ${Rn}${vt ? `, top ${Lt}ms ${Rn}` : ""}`, R.style.height = `${we}px`, vt && (R.style.top = `${Ve}px`), window.setTimeout(() => {
            R.style.height === `${we}px` && (R.style.transition = "", R.style.height = "", N.current && (N.current.style.overflow = ""), vt && fe({ left: qe.left, top: Ve }), tt());
          }, Lt + 60));
        });
      });
    });
    return Oe.observe(R), () => Oe.disconnect();
  }, [be]), ce(() => {
    if (!be || !k.current || a && !qn()) return;
    const R = k.current, ue = new ResizeObserver(() => {
      if (!R.isConnected || de.current || yt.current || Ke.current || Gr(R).length > 0) return;
      const ge = z.current ?? null, Oe = Sn(ge), we = (ge == null ? void 0 : ge.innerWidth) ?? 0, Fe = R.getBoundingClientRect(), qe = Math.max(Oe.top + Ye, Math.min(Fe.top, Oe.bottom - Fe.height - Ye)), He = Math.max(Ye, Math.min(Fe.left, we - Fe.width - Ye));
      (Math.abs(qe - Fe.top) > 0.5 || Math.abs(He - Fe.left) > 0.5) && fe({ left: He, top: qe });
    });
    return ue.observe(R), () => ue.disconnect();
  }, [be, a]);
  const Bt = ne(() => {
    const R = k.current;
    if (!R) return null;
    const ue = R.getBoundingClientRect();
    return { left: ue.left, top: ue.top, width: ue.width, height: ue.height };
  }, []), O = ne((R, ue) => {
    const ge = z.current ?? null, Oe = (ge == null ? void 0 : ge.innerWidth) ?? 0, we = Sn(ge), Fe = Bt(), qe = Fe ? Fe.width : Math.min(Oe - Ye * 2, 576), He = Fe ? Fe.height : Math.min(we.height - Ye * 2, 400);
    return {
      left: Math.max(Ye, Math.min(R, Oe - qe - Ye)),
      top: Math.max(we.top + Ye, Math.min(ue, we.bottom - He - Ye))
    };
  }, [Bt]);
  ce(() => {
    if (!n) return;
    const R = z.current ?? null, ue = (R == null ? void 0 : R.visualViewport) ?? null;
    if (!R || !ue) return;
    const ge = 120;
    Ke.current = !1, it.current = { w: R.innerWidth, h: R.innerHeight };
    let Oe = 0;
    const we = () => {
      if (yt.current || de.current) return;
      const qe = (R == null ? void 0 : R.innerHeight) ?? 0, He = (R == null ? void 0 : R.innerWidth) ?? 0, Xt = Sn(R).height < qe - ge, Ve = qe < it.current.h - ge && He === it.current.w;
      Xt || Ve ? (Ke.current = !0, ze.current && (clearTimeout(ze.current), ze.current = 0)) : ze.current || (ze.current = (R == null ? void 0 : R.setTimeout(() => {
        Ke.current = !1, ze.current = 0, Ne(!1);
      }, 600)) ?? 0), Ne(Ke.current), !Oe && (Oe = requestAnimationFrame(() => {
        var Jt;
        Oe = 0;
        const kn = k.current;
        if (!kn) return;
        const Yt = Sn(z.current ?? null), Rt = kn.getBoundingClientRect(), Ee = ((Jt = z.current) == null ? void 0 : Jt.innerWidth) ?? 0, Ut = (R == null ? void 0 : R.innerHeight) ?? 0, An = Yt.height < Ut - ge || Ut < it.current.h - ge && (R == null ? void 0 : R.innerWidth) === it.current.w;
        it.current = { w: (R == null ? void 0 : R.innerWidth) ?? 0, h: Ut };
        const ct = Rt.top >= Yt.top + Ye && Rt.bottom <= Yt.bottom - Ye, hn = () => {
          fe({
            left: Math.max(Ye, Math.min((Ee - Rt.width) / 2, Ee - Rt.width - Ye)),
            top: Math.max(Yt.top + Ye, Math.min(Yt.top + (Yt.height - Rt.height) / 2, Yt.bottom - Rt.height - Ye))
          });
        };
        if (An && !Je) {
          if (Le.current) {
            ct || fe(O(Rt.left, Rt.top));
            return;
          }
          if (ct) return;
          hn();
          return;
        }
        if (!Ke.current) {
          if (Le.current) {
            ct || fe(O(Rt.left, Rt.top));
            return;
          }
          ct || hn();
        }
      }));
    };
    ue.addEventListener("resize", we), ue.addEventListener("scroll", we);
    const Fe = () => {
      yt.current || de.current || Oe || (Oe = requestAnimationFrame(() => {
        Oe = 0;
        const qe = k.current;
        if (!qe) return;
        const He = z.current ?? null, vt = Sn(He), Xt = (He == null ? void 0 : He.innerWidth) ?? 0, Ve = qe.getBoundingClientRect();
        if (Le.current) {
          fe(O(Ve.left, Ve.top));
          return;
        }
        fe({
          left: Math.max(Ye, Math.min((Xt - Ve.width) / 2, Xt - Ve.width - Ye)),
          top: Math.max(vt.top + Ye, Math.min(vt.top + (vt.height - Ve.height) / 2, vt.bottom - Ve.height - Ye))
        });
      }));
    };
    return R.addEventListener("orientationchange", Fe), () => {
      ue.removeEventListener("resize", we), ue.removeEventListener("scroll", we), R.removeEventListener("orientationchange", Fe), Oe && cancelAnimationFrame(Oe), ze.current && clearTimeout(ze.current);
    };
  }, [n, O]);
  const V = ne((R) => {
    if (R.target.closest("button")) return;
    Le.current = !0;
    const ue = Bt();
    ue && (fe(O(ue.left, ue.top)), de.current = { startX: R.clientX, startY: R.clientY, posX: ue.left, posY: ue.top }, R.target.setPointerCapture(R.pointerId));
  }, [Bt, O]), Se = ne((R) => {
    const ue = de.current;
    ue && (R.preventDefault(), fe(O(ue.posX + R.clientX - ue.startX, ue.posY + R.clientY - ue.startY)));
  }, [O]), _e = ne(() => {
    de.current = null;
  }, []), Pe = de.current !== null, Et = ne(() => {
    Le.current = !1;
    const R = z.current ?? null, ue = Sn(R), ge = (R == null ? void 0 : R.innerWidth) ?? 0, Oe = k.current, we = Oe ? Oe.getBoundingClientRect() : { width: 0, height: 0 };
    fe({
      left: Math.max(Ye, Math.min((ge - we.width) / 2, ge - we.width - Ye)),
      top: Math.max(ue.top + Ye, Math.min(ue.top + (ue.height - we.height) / 2, ue.bottom - we.height - Ye))
    });
  }, []), at = S(0), mt = ne(() => {
    const R = Date.now();
    R - at.current < 300 ? (at.current = 0, Et()) : at.current = R;
  }, [Et]), ft = Ce !== null, Vt = ft ? "" : "left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2", xn = `${i ? `${i} w-full` : "max-w-xl w-full"}`, wn = {
    ...ft ? { left: Ce.left, top: Ce.top } : {},
    width: `min(100%, calc(100dvw - ${Ye * 2}px))`,
    /* Keyboard up: drop the max-height clamp entirely so the modal can exit
       the visible viewport at its natural size instead of being compressed. */
    ...je ? {} : { maxHeight: `calc(100dvh - ${Ye * 2}px)` }
  }, We = ne((R) => {
    if (R.key !== "Enter" || R.shiftKey || R.metaKey || R.ctrlKey || R.altKey) return;
    const ue = R.target, ge = T.current;
    if (!(!!ue.closest("[data-modal-close]") || !!ge && ge.contains(ue) && !!ue.closest('button, a, [role="button"]')) && ue.closest('input, textarea, select, button, a, [contenteditable], [role="button"], [role="menuitem"], [role="option"], [role="radio"], [role="checkbox"]') || document.querySelector('[data-radix-menu-content][data-state="open"], [data-radix-popper-content-wrapper][data-state="open"]') || !ge) return;
    const we = Array.from(ge.querySelectorAll("button[data-modal-confirm]")), Fe = we.length > 0 ? we : Array.from(ge.querySelectorAll("button")), qe = Fe[Fe.length - 1];
    !qe || qe.disabled || (R.preventDefault(), qe.click());
  }, []);
  return /* @__PURE__ */ p(xo, { theme: v, children: /* @__PURE__ */ p(Ln.Root, { open: n, onOpenChange: (R) => {
    R || Ft();
  }, children: /* @__PURE__ */ I(Ln.Portal, { container: Qe ?? void 0, children: [
    /* @__PURE__ */ p(
      Ln.Overlay,
      {
        className: `ui-modal-overlay fixed inset-0 z-[9999]${Ge ? " ui-modal-overlay-closing" : ""}`,
        style: { touchAction: "manipulation" },
        onTouchEnd: (R) => {
          document.querySelector('[data-radix-menu-content][data-state="open"], [data-radix-popper-content-wrapper][data-state="open"]') || (R.preventDefault(), d && Ft());
        }
      }
    ),
    /* @__PURE__ */ I(
      Ln.Content,
      {
        ref: ie,
        "aria-modal": "true",
        onCloseAutoFocus: At,
        onKeyDown: We,
        onInteractOutside: (R) => {
          d || R.preventDefault();
        },
        "data-modal-stack": !0,
        "data-mode": y,
        "data-accent": C,
        "data-surface": x,
        className: `ui-modal fixed z-[10000] bg-[var(--ui-modal-bg)] border border-[color:var(--ui-modal-border)] rounded-lg shadow-xl overflow-hidden flex flex-col focus:outline-none ${Vt} ${xn}`,
        style: { touchAction: "manipulation", colorScheme: y, ...Object.keys(wn).length > 0 ? wn : {} },
        children: [
          u ? /* @__PURE__ */ I(
            "div",
            {
              style: Ae,
              className: `flex items-center justify-between ${Pe ? "cursor-grabbing" : "cursor-grab"}`,
              "data-testid": "modal-header",
              onPointerDown: (R) => {
                K || V(R);
              },
              onPointerMove: Se,
              onPointerUp: _e,
              onClick: mt,
              children: [
                /* @__PURE__ */ p(Ln.Title, { style: ke, className: "font-bold text-[color:var(--ui-modal-title)] truncate", children: t }),
                c && /* @__PURE__ */ p(
                  ns,
                  {
                    iconSize: oe,
                    boxSize: ee,
                    marginY: P,
                    marginRight: pe
                  }
                )
              ]
            }
          ) : /* @__PURE__ */ I(
            "div",
            {
              style: Re,
              className: `ui-modal-header flex items-center justify-between border-b border-[color:var(--ui-modal-header-border)] shrink-0 bg-[var(--ui-modal-header-bg)] ${Pe ? "cursor-grabbing" : "cursor-grab"}`,
              "data-testid": "modal-header",
              onPointerDown: (R) => {
                K || V(R);
              },
              onPointerMove: Se,
              onPointerUp: _e,
              onClick: mt,
              children: [
                /* @__PURE__ */ I("div", { className: "flex items-center gap-2 min-w-0", children: [
                  r && /* @__PURE__ */ p("span", { className: "text-[color:var(--ui-modal-icon)] shrink-0", children: r }),
                  /* @__PURE__ */ p(Ln.Title, { style: Be, className: "font-bold text-[color:var(--ui-modal-title)] truncate", children: t })
                ] }),
                /* @__PURE__ */ I("div", { className: "flex items-center gap-2", children: [
                  l && /* @__PURE__ */ I("button", { onClick: l, style: U, className: "cursor-pointer flex items-center gap-1 text-[color:var(--ui-modal-muted)] hover:text-[color:var(--ui-modal-muted-hover)] transition-colors bg-[var(--ui-modal-control-bg)] hover:bg-[var(--ui-modal-control-hover-bg)] rounded shrink-0", children: [
                    /* @__PURE__ */ p(Ir, { style: { width: G, height: G } }),
                    "Reset"
                  ] }),
                  c && /* @__PURE__ */ p(
                    ns,
                    {
                      iconSize: le,
                      boxSize: ee,
                      marginY: _,
                      marginRight: F
                    }
                  )
                ] })
              ]
            }
          ),
          /* @__PURE__ */ p("div", { ref: N, "data-testid": "modal-body", style: u ? B : void 0, className: "overflow-y-auto flex-1 bg-[var(--ui-modal-body-bg)] text-[color:var(--ui-modal-body-text)]", children: s }),
          o && /* @__PURE__ */ p("div", { ref: T, style: u ? te : void 0, className: u ? "" : "shrink-0", children: u ? /* @__PURE__ */ p("div", { className: "flex items-center justify-end gap-2", children: o }) : o })
        ]
      }
    )
  ] }) }) });
}
function Ou({ children: n }) {
  const e = nt(), t = q(20, 24, e), r = q(8, 12, e);
  return /* @__PURE__ */ p("div", { className: "flex items-center justify-end gap-3 border-t border-[color:var(--ui-modal-border)] bg-[var(--ui-modal-footer-bg)]", style: { padding: `${r}px ${t}px` }, children: n });
}
const Fu = "inline-flex items-center gap-2 rounded-lg text-xs transition cursor-pointer select-none whitespace-nowrap active:shadow-[inset_0_0_0_2px_var(--ui-panel-bg)]", Bu = {
  zinc: "bg-[var(--ui-btn-solid-bg)] text-[color:var(--ui-btn-solid-text)] font-semibold border border-[color:var(--ui-btn-solid-border)] hover:bg-[var(--ui-btn-solid-hover-bg)] hover:border-[color:var(--ui-btn-solid-hover-border)] disabled:opacity-40 disabled:cursor-not-allowed",
  accent: "bg-[var(--ui-accent-solid)] text-[color:var(--ui-accent-action-text)] font-semibold border border-transparent hover:bg-[var(--ui-accent-solid-hover)] disabled:opacity-40 disabled:cursor-not-allowed",
  danger: "bg-[var(--ui-danger-solid)] text-white font-semibold border border-[color:var(--ui-danger-solid)] hover:bg-[var(--ui-danger-solid-hover)] disabled:opacity-40 disabled:cursor-not-allowed"
}, _u = {
  /* Transparent border on every variant — auto-height buttons add the border
     to their height, so the bordered hero would otherwise be 2px taller. */
  ghost: "border border-transparent text-[color:var(--ui-text-muted)] font-medium hover:bg-[var(--ui-footer-ghost-hover-bg)] hover:text-[color:var(--ui-text-strong)] disabled:opacity-50",
  danger: "border border-transparent text-[color:var(--ui-danger-text)] font-medium hover:bg-[var(--ui-danger-hover-bg)] hover:text-[color:var(--ui-danger-hover-text)] disabled:opacity-50",
  "danger-solid": "border border-transparent bg-[var(--ui-danger-solid)] text-white font-semibold hover:bg-[var(--ui-danger-solid-hover)] disabled:opacity-40 disabled:cursor-not-allowed"
};
function kr({
  variant: n = "hero",
  tone: e = "zinc",
  className: t = "",
  type: r = "button",
  ...i
}) {
  const o = En({ px: 24, py: 8, fs: 12 }, { px: 28, py: 10, fs: 14 });
  return /* @__PURE__ */ p(
    "button",
    {
      type: r,
      style: o,
      className: `${Fu} ${n === "hero" ? Bu[e] : _u[n]} ${t}`,
      ...i
    }
  );
}
function Dr(n = "md") {
  const e = Je && Qs() > 0;
  return n === "sm" ? `${e ? "px-3 py-2 text-sm" : "px-2 py-1.5 text-xs"} ui-input` : `${e ? "px-4 py-3 text-sm" : "px-3 py-1.5 text-xs"} ui-input`;
}
function Al(n = "md") {
  return n === "sm" ? En({ px: 8, py: 6, fs: 12 }, { px: 12, py: 8, fs: 14 }) : En({ px: 10, py: 5, fs: 12 }, { px: 14, py: 9, fs: 14 });
}
const Dl = fn(null);
function Ym() {
  const n = dn(Dl);
  if (!n) throw new Error("useDialog must be used within DialogProvider");
  return n;
}
function Um({ children: n, theme: e, accent: t, surface: r }) {
  const [i, o] = re(null), [s, l] = re(!1), a = S(null), u = nt(), c = q(16, 20, u), d = q(12, 14, u), f = Al(), h = S(i);
  h.current = i;
  const m = ne(() => {
    const N = h.current;
    N && (N.kind === "confirm" ? N.resolve(!1) : N.kind === "prompt" ? N.resolve(null) : N.resolve());
  }, []), g = ne((N) => {
    if (N.suppressKey) {
      const T = localStorage.getItem(N.suppressKey);
      if (T && Date.now() < parseInt(T, 10))
        return Promise.resolve(!0);
    }
    return new Promise((T) => {
      m(), l(!1), o({ kind: "confirm", options: N, resolve: T });
    });
  }, [m]), v = ne((N) => new Promise((T) => {
    m(), o({ kind: "prompt", options: N, resolve: T });
  }), [m]), y = ne((N) => new Promise((T) => {
    m(), o({ kind: "alert", options: N, resolve: T });
  }), [m]);
  ce(() => {
    if (i) {
      const N = setTimeout(() => {
        var T;
        return (T = a.current) == null ? void 0 : T.focus();
      }, 50);
      return () => clearTimeout(N);
    }
  }, [i]);
  const x = ne(() => {
    var N, T;
    if (i) {
      if (i.kind === "confirm") {
        const $ = i.options;
        $.suppressKey && s && localStorage.setItem($.suppressKey, String(Date.now() + 864e5)), i.resolve(!0);
      } else i.kind === "prompt" ? i.resolve(((T = (N = a.current) == null ? void 0 : N.value) == null ? void 0 : T.trim()) || null) : i.resolve();
      o(null);
    }
  }, [i, s]), C = i !== null;
  ce(() => {
    if (!C) return;
    const N = (T) => {
      T.key !== "Enter" || T.shiftKey || T.metaKey || T.ctrlKey || T.altKey || (T.preventDefault(), T.stopImmediatePropagation(), !cn(T) && x());
    };
    return document.addEventListener("keydown", N, !0), () => document.removeEventListener("keydown", N, !0);
  }, [C, x]);
  const k = ne(() => {
    i && (i.kind === "confirm" ? i.resolve(!1) : i.kind === "prompt" ? i.resolve(null) : i.resolve(), o(null));
  }, [i]);
  return /* @__PURE__ */ I(Dl.Provider, { value: { confirm: g, prompt: v, alert: y }, children: [
    n,
    C && /* @__PURE__ */ p(
      Il,
      {
        open: !0,
        onClose: k,
        closable: (i == null ? void 0 : i.kind) !== "alert",
        dismissOnBackdrop: (i == null ? void 0 : i.kind) !== "alert",
        title: (i == null ? void 0 : i.options.title) ?? "",
        width: "max-w-sm",
        flat: !0,
        footer: i && /* @__PURE__ */ I(pt, { children: [
          i.kind !== "alert" && /* @__PURE__ */ p(kr, { variant: "ghost", onClick: k, children: "Cancel" }),
          i.kind === "alert" ? /* @__PURE__ */ p(kr, { onClick: x, children: "OK" }) : i.kind === "confirm" ? /* @__PURE__ */ p(
            kr,
            {
              "data-modal-confirm": !0,
              variant: i.options.danger ? "danger-solid" : "hero",
              onClick: x,
              children: "Confirm"
            }
          ) : /* @__PURE__ */ p(kr, { "data-modal-confirm": !0, onClick: x, children: "Save" })
        ] }),
        children: /* @__PURE__ */ I("div", { className: "flex flex-col", style: { gap: c }, children: [
          (i == null ? void 0 : i.options.message) && /* @__PURE__ */ p("p", { style: { fontSize: d }, className: "text-[color:var(--ui-text-muted)] leading-relaxed", children: i.options.message }),
          (i == null ? void 0 : i.kind) === "confirm" && i.options.suppressKey && /* @__PURE__ */ p(
            xl,
            {
              block: !0,
              checked: s,
              onChange: l,
              tone: "danger",
              label: "Don't ask again (24 hours)"
            }
          ),
          (i == null ? void 0 : i.kind) === "prompt" && /* @__PURE__ */ p(
            "input",
            {
              ref: a,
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
const Hu = 500, Ku = 250, ju = 5, Zt = 88, is = 4;
function Wu(n, e) {
  const t = n.querySelectorAll("circle")[1], r = 2 * Math.PI * 40;
  t.style.strokeDasharray = String(r), t.style.strokeDashoffset = String(r);
  const i = performance.now(), o = (s) => {
    const l = s - i, a = Math.min(l / e, 1);
    t.style.strokeDashoffset = String(r * (1 - a)), a < 1 && requestAnimationFrame(o);
  };
  requestAnimationFrame(o);
}
function qu({ x: n, y: e, ms: t }) {
  const r = S(null), i = pr();
  return ce(() => {
    r.current && Wu(r.current, t);
  }, [t]), Mi(
    /* @__PURE__ */ p(
      "div",
      {
        style: {
          position: "fixed",
          left: n - Zt / 2,
          top: e - Zt / 2,
          width: Zt,
          height: Zt,
          zIndex: 99999,
          pointerEvents: "none"
        },
        children: /* @__PURE__ */ I("svg", { ref: r, width: Zt, height: Zt, viewBox: `0 0 ${Zt} ${Zt}`, children: [
          /* @__PURE__ */ p(
            "circle",
            {
              cx: Zt / 2,
              cy: Zt / 2,
              r: 40,
              fill: "none",
              stroke: "rgba(0,0,0,0.45)",
              strokeWidth: is + 2,
              strokeLinecap: "round"
            }
          ),
          /* @__PURE__ */ p(
            "circle",
            {
              cx: Zt / 2,
              cy: Zt / 2,
              r: 40,
              fill: "none",
              stroke: "rgba(255,255,255,0.85)",
              strokeWidth: is,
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
function Jm() {
  return { "data-no-longpress": "true" };
}
function Vu(n) {
  const e = n.tagName;
  return !!(e === "INPUT" || e === "TEXTAREA" || e === "SELECT" || e === "BUTTON" || n.isContentEditable || n.closest("[data-no-longpress]") || n.closest("button, input, select, textarea"));
}
function Gm({
  children: n,
  showRing: e = !0,
  longPressMs: t = Hu,
  targetSelector: r = "[data-context-menu]",
  shouldStartLongPress: i,
  onLongPress: o
}) {
  const [s, l] = re(null), a = mo(), u = S(null), c = S(null), d = S({ x: 0, y: 0, target: null }), f = S(!1), h = Math.min(Ku, t * 0.5), m = S(i);
  m.current = i;
  const g = S(o);
  return g.current = o, ce(() => {
    if (!Je || !a) return;
    const v = (k) => {
      if (!eo(k.pointerType) || k.button !== 0) return;
      const N = k.target;
      if (!N.closest(r) || (m.current ? !m.current(N) : Vu(N))) return;
      const T = k.clientX, $ = k.clientY;
      d.current = { x: T, y: $, target: k.target }, f.current = !0, e && (c.current = setTimeout(() => l({ x: T, y: $ }), h)), u.current = setTimeout(() => {
        if (!f.current) return;
        c.current && (clearTimeout(c.current), c.current = null), l(null);
        const D = d.current.target;
        if (!D) return;
        const w = g.current;
        if (w) {
          w(D, T, $);
          return;
        }
        const M = new MouseEvent("contextmenu", {
          bubbles: !0,
          cancelable: !0,
          clientX: T,
          clientY: $,
          button: 2,
          view: window
        });
        D.dispatchEvent(M);
      }, t);
    }, y = (k) => {
      if (!f.current || u.current === null) return;
      const N = k.clientX - d.current.x, T = k.clientY - d.current.y;
      Math.sqrt(N * N + T * T) > ju && (clearTimeout(u.current), u.current = null, c.current && (clearTimeout(c.current), c.current = null), f.current = !1, l(null));
    }, x = () => {
      u.current !== null && (clearTimeout(u.current), u.current = null), c.current !== null && (clearTimeout(c.current), c.current = null), f.current = !1, l(null);
    }, C = (k) => {
      eo(k.pointerType) && (u.current !== null && (clearTimeout(u.current), u.current = null), c.current !== null && (clearTimeout(c.current), c.current = null), f.current = !1, l(null));
    };
    return a == null || a.addEventListener("pointerdown", v), a.addEventListener("pointermove", y), a.addEventListener("pointerup", x), a.addEventListener("pointercancel", x), a.addEventListener("pointerleave", C), () => {
      a.removeEventListener("pointerdown", v), a.removeEventListener("pointermove", y), a.removeEventListener("pointerup", x), a == null || a.removeEventListener("pointercancel", x), a == null || a.removeEventListener("pointerleave", C), u.current !== null && clearTimeout(u.current), c.current !== null && clearTimeout(c.current);
    };
  }, [e, t, h, r]), /* @__PURE__ */ I(pt, { children: [
    n,
    e && s && /* @__PURE__ */ p(qu, { x: s.x, y: s.y, ms: t - h })
  ] });
}
function Xm() {
  const n = eu();
  return Qc ? n === null || eo(n) : !1;
}
const Yu = {
  border: "1px solid #d4d4d8",
  background: "rgba(255,255,255,0.94)",
  color: "#52525b",
  boxShadow: "0 2px 8px rgba(0,0,0,0.14)"
}, Uu = {
  border: "2px solid #2563eb",
  background: "#2563eb",
  color: "#fff",
  boxShadow: "0 4px 16px rgba(37,99,235,0.4)"
}, Ju = {
  border: "1px solid #f59e0b",
  background: "rgba(255, 251, 235, 0.94)",
  color: "#b45309",
  boxShadow: "0 2px 8px rgba(0,0,0,0.14)"
};
function Zm({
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
        ...e ? Ju : n ? Uu : Yu,
        ...t
      },
      ...s,
      children: o
    }
  );
}
const or = 1900, sr = 2100;
function gi(n, e) {
  return new Date(n, e + 1, 0).getDate();
}
function Cn(n, e, t) {
  return `${n}-${String(e + 1).padStart(2, "0")}-${String(t).padStart(2, "0")}`;
}
function Nr(n) {
  const e = /^(\d{4})-(\d{2})-(\d{2})$/.exec(n);
  if (!e) return null;
  const t = Number(e[1]), r = Number(e[2]) - 1, i = Number(e[3]);
  return r < 0 || r > 11 || i < 1 || i > gi(t, r) ? null : { year: t, month: r, day: i };
}
function $l(n, e, t) {
  const r = n * 12 + e + t;
  let i = Math.floor(r / 12), o = (r % 12 + 12) % 12;
  return i < or && (i = or, o = 0), i > sr && (i = sr, o = 11), { year: i, month: o };
}
function Vn(n, e) {
  const t = new Date(n.year, n.month, n.day + e), r = { year: t.getFullYear(), month: t.getMonth(), day: t.getDate() };
  return r.year < or || r.year > sr ? null : r;
}
function ss(n, e) {
  const t = $l(n.year, n.month, e);
  if (t.year < or || t.year > sr) return null;
  const r = Math.min(n.day, gi(t.year, t.month));
  return { year: t.year, month: t.month, day: r };
}
function Gu(n) {
  return n === "ArrowLeft" || n === "ArrowRight" || n === "ArrowUp" || n === "ArrowDown" || n === "Home" || n === "End" || n === "PageUp" || n === "PageDown";
}
function Xu(n, e, t = {}) {
  const r = Nr(n);
  if (!r) return n;
  let i = r;
  switch (e) {
    case "ArrowLeft":
      i = Vn(r, -1);
      break;
    case "ArrowRight":
      i = Vn(r, 1);
      break;
    case "ArrowUp":
      i = Vn(r, -7);
      break;
    case "ArrowDown":
      i = Vn(r, 7);
      break;
    case "Home":
      i = Vn(r, -new Date(r.year, r.month, r.day).getDay());
      break;
    case "End":
      i = Vn(r, 6 - new Date(r.year, r.month, r.day).getDay());
      break;
    case "PageUp":
      i = ss(r, t.shiftKey ? -12 : -1);
      break;
    case "PageDown":
      i = ss(r, t.shiftKey ? 12 : 1);
      break;
  }
  return i ? Cn(i.year, i.month, i.day) : n;
}
const Zu = {
  weekday: "long",
  year: "numeric",
  month: "long",
  day: "numeric"
};
function Ll(n, e, t, r) {
  return new Date(n, e, t).toLocaleDateString(r, Zu);
}
function Qu(n, e) {
  const t = Nr(n);
  return t ? Ll(t.year, t.month, t.day, e) : n;
}
function wr(n, e, t) {
  return new Date(n, e, 1).toLocaleDateString(t, { month: "long", year: "numeric" });
}
function ed(n) {
  try {
    return new Intl.RelativeTimeFormat(n, { numeric: "auto" }).format(0, "day");
  } catch {
    return "today";
  }
}
function td(n, e, t, r = {}) {
  const i = Ll(n, e, t, r.locale);
  return r.today ? `${i}, ${ed(r.locale)}` : i;
}
const nd = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"], rd = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
function Qm({ selected: n, onChange: e, theme: t, showChips: r = !0, className: i = "", initialView: o }) {
  const s = Pt(), l = t ?? (s == null ? void 0 : s.mode) ?? "light", a = /* @__PURE__ */ new Date(), u = (() => {
    if (!o) return a;
    const K = /* @__PURE__ */ new Date(o + "T00:00:00");
    return isNaN(K.getTime()) ? a : K;
  })(), c = Cn(a.getFullYear(), a.getMonth(), a.getDate()), [d, f] = re(u.getFullYear()), [h, m] = re(u.getMonth()), [g, v] = re("days"), [y, x] = re(null), [C, k] = re(() => Cn(u.getFullYear(), u.getMonth(), u.getDate())), N = S(/* @__PURE__ */ new Map()), T = S(/* @__PURE__ */ new Map()), $ = S(/* @__PURE__ */ new Map()), D = S(null), w = S(null), M = S(null), A = Ue(() => new Set(n), [n]), L = (K) => {
    A.has(K) ? e(n.filter((Q) => Q !== K)) : e([...n, K]);
  }, j = (K) => {
    const Q = n.indexOf(K);
    M.current = { index: Math.max(Q, 0), removedKey: K }, L(K);
  }, W = Ue(() => {
    const K = gi(d, h), Q = new Date(d, h, 1).getDay(), je = [];
    for (let Ne = 0; Ne < Q; Ne++) je.push({ key: `pad-${Ne}`, day: 0, empty: !0 });
    for (let Ne = 1; Ne <= K; Ne++) je.push({ key: Cn(d, h, Ne), day: Ne, empty: !1 });
    return je;
  }, [d, h]), le = `${d}-${String(h + 1).padStart(2, "0")}-`, oe = (K) => K.startsWith(le), ee = n.find(oe), _ = oe(C) ? C : oe(c) ? c : ee ?? Cn(d, h, 1), P = (K) => {
    const Q = N.current.get(K);
    return Q ? (Q.focus(), !0) : !1;
  };
  ce(() => {
    if (g !== "days") return;
    const K = D.current;
    if (!K) return;
    const Q = N.current.get(K);
    Q && (D.current = null, Q.focus());
  }, [g, d, h, W]), ce(() => {
    if (g !== "months") return;
    const K = w.current;
    if (K == null) return;
    const Q = T.current.get(K);
    Q && (w.current = null, Q.focus());
  }, [g, d, h]), ce(() => {
    const K = M.current;
    if (!K || n.includes(K.removedKey)) return;
    M.current = null;
    const Q = n[Math.min(K.index, n.length - 1)], je = Q != null ? $.current.get(Q) : void 0;
    if (je) {
      je.focus();
      return;
    }
    if (g === "days") {
      const Ne = oe(K.removedKey) ? K.removedKey : _;
      Ne !== C && k(Ne);
      const kt = N.current.get(Ne);
      kt && kt.focus();
    } else {
      const Ne = T.current.get(h);
      Ne && Ne.focus();
    }
  }, [n, g, d, h, C, _]);
  const F = (K) => f((Q) => Math.max(or, Math.min(sr, Q + K))), pe = (K) => {
    const Q = $l(d, h, K);
    if (Q.year === d && Q.month === h) return;
    const je = Nr(_), Ne = Math.min((je == null ? void 0 : je.day) ?? 1, gi(Q.year, Q.month));
    f(Q.year), m(Q.month), k(Cn(Q.year, Q.month, Ne));
  }, E = () => {
    if (y === null) return;
    const K = parseInt(y, 10);
    !isNaN(K) && K >= or && K <= sr && f(K), x(null);
  }, G = () => {
    w.current = h, v("months");
  }, me = (K) => {
    m(K), v("days");
    const Q = `${d}-${String(K + 1).padStart(2, "0")}-`;
    let Ne = n.find((kt) => kt.startsWith(Q)) ?? (d === a.getFullYear() && K === a.getMonth() ? c : Cn(d, K, 1));
    Nr(Ne) || (Ne = Cn(d, K, 1)), k(Ne), D.current = Ne;
  }, Te = () => {
    f(a.getFullYear()), m(a.getMonth()), v("days"), k(c), D.current = c;
  }, Re = (K) => {
    const Q = Nr(K);
    Q && (k(K), Q.year !== d || Q.month !== h ? (D.current = K, f(Q.year), m(Q.month)) : P(K));
  }, Be = (K, Q) => {
    if (K.altKey || K.ctrlKey || K.metaKey || !Gu(K.key)) return;
    K.preventDefault();
    const je = Xu(Q, K.key, { shiftKey: K.shiftKey });
    je !== Q && Re(je);
  }, Ae = (K) => n.some((Q) => Q.startsWith(`${d}-${String(K + 1).padStart(2, "0")}`)), ke = nt(), B = q(4, 8, ke), te = q(16, 20, ke), U = q(10, 11, ke), be = q(6, 8, ke), xe = q(12, 14, ke), Me = q(6, 10, ke), ie = q(12, 14, ke), Qe = q(8, 12, ke), De = q(10, 12, ke), z = q(6, 10, ke), X = q(2, 6, ke), J = q(64, 80, ke), Ce = { padding: B }, fe = { width: te, height: te }, de = { fontSize: U, paddingTop: be, paddingBottom: be }, Le = { fontSize: xe, paddingTop: Me, paddingBottom: Me }, Ke = { fontSize: ie, paddingTop: Qe, paddingBottom: Qe }, ze = { fontSize: De, padding: `${X}px ${z}px` }, it = "bg-[var(--ui-date-selected-bg)] text-[color:var(--ui-date-selected-text)] hover:bg-[var(--ui-date-selected-hover-bg)]", st = "text-[color:var(--ui-text)] hover:bg-[var(--ui-card-hover)]";
  return /* @__PURE__ */ I("div", { "data-mode": l, "data-accent": s == null ? void 0 : s.accent, "data-surface": s == null ? void 0 : s.surface, className: `border rounded-lg overflow-hidden w-full border-[color:var(--ui-border-strong)] bg-[var(--ui-date-body-bg)] text-[color:var(--ui-text)] ${i}`, children: [
    /* @__PURE__ */ I("div", { className: "flex items-center justify-between px-3 py-2 border-b bg-[var(--ui-date-header-bg)] text-[color:var(--ui-date-header-text)] border-[color:var(--ui-border)]", children: [
      /* @__PURE__ */ p(
        "button",
        {
          type: "button",
          onClick: () => g === "months" ? F(-1) : pe(-1),
          style: Ce,
          className: "rounded transition-colors text-[color:var(--ui-date-header-muted)] hover:bg-[var(--ui-date-header-hover)] hover:text-[color:var(--ui-date-header-text)]",
          "aria-label": g === "months" ? "Previous year" : "Previous month",
          children: /* @__PURE__ */ p(Us, { style: fe })
        }
      ),
      g === "days" ? /* @__PURE__ */ p(
        "button",
        {
          type: "button",
          onClick: G,
          "aria-label": `${wr(d, h)} — select year and month`,
          className: "text-sm font-semibold rounded px-2 py-0.5 transition-colors text-[color:var(--ui-date-header-text)] hover:bg-[var(--ui-date-header-hover)]",
          children: wr(d, h)
        }
      ) : /* @__PURE__ */ p(
        "input",
        {
          type: "text",
          inputMode: "numeric",
          "aria-label": "Year",
          value: y ?? String(d),
          onChange: (K) => x(K.target.value.replace(/\D/g, "").slice(0, 4)),
          onFocus: (K) => K.target.select(),
          onBlur: E,
          onKeyDown: (K) => {
            K.key === "Enter" && (K.preventDefault(), E()), K.key === "Escape" && x(null);
          },
          style: { width: J },
          className: "text-sm text-center font-semibold rounded outline-none py-0.5 bg-[var(--ui-date-header-hover)] text-[color:var(--ui-date-header-text)]"
        }
      ),
      /* @__PURE__ */ p(
        "button",
        {
          type: "button",
          onClick: () => g === "months" ? F(1) : pe(1),
          style: Ce,
          className: "rounded transition-colors text-[color:var(--ui-date-header-muted)] hover:bg-[var(--ui-date-header-hover)] hover:text-[color:var(--ui-date-header-text)]",
          "aria-label": g === "months" ? "Next year" : "Next month",
          children: /* @__PURE__ */ p(ui, { style: fe })
        }
      )
    ] }),
    /* @__PURE__ */ p("div", { role: "status", "aria-live": "polite", "aria-atomic": "true", className: "ui-visually-hidden", children: wr(d, h) }),
    g === "months" ? /* @__PURE__ */ I("div", { children: [
      /* @__PURE__ */ p("div", { role: "group", "aria-label": "Months", className: "grid grid-cols-3 text-center", children: rd.map((K, Q) => /* @__PURE__ */ I(
        "button",
        {
          ref: (je) => {
            je ? T.current.set(Q, je) : T.current.delete(Q);
          },
          type: "button",
          onClick: () => me(Q),
          "aria-label": wr(d, Q),
          "aria-current": Q === h ? "true" : void 0,
          style: Ke,
          className: `relative font-medium transition-colors border-b border-[color:var(--ui-border)] ${Q === h ? it : st}`,
          children: [
            K,
            Ae(Q) && /* @__PURE__ */ p("span", { className: `absolute bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full ${Q === h ? "bg-[var(--ui-date-selected-text)]" : "bg-[var(--ui-accent-solid)]"}` })
          ]
        },
        K
      )) }),
      /* @__PURE__ */ p("div", { className: "text-center border-t border-[color:var(--ui-border)]", children: /* @__PURE__ */ p(
        "button",
        {
          type: "button",
          onClick: Te,
          style: { paddingTop: Me, paddingBottom: Me, fontSize: xe },
          className: "px-3 font-semibold rounded transition-colors text-[color:var(--ui-text-muted)] hover:text-[color:var(--ui-text-strong)] hover:bg-[var(--ui-card-hover)]",
          children: "Today"
        }
      ) })
    ] }) : /* @__PURE__ */ I(
      "div",
      {
        role: "group",
        "aria-label": wr(d, h),
        className: "grid grid-cols-7 text-center",
        children: [
          nd.map((K) => /* @__PURE__ */ p("div", { "aria-hidden": "true", style: de, className: "font-semibold uppercase tracking-wider border-b text-[color:var(--ui-text-faint)] border-[color:var(--ui-border)]", children: K }, K)),
          W.map((K) => K.empty ? /* @__PURE__ */ p("div", {}, K.key) : /* @__PURE__ */ p(
            "button",
            {
              ref: (Q) => {
                Q ? N.current.set(K.key, Q) : N.current.delete(K.key);
              },
              type: "button",
              onClick: () => L(K.key),
              onFocus: () => k(K.key),
              onKeyDown: (Q) => Be(Q, K.key),
              tabIndex: K.key === _ ? 0 : -1,
              "aria-pressed": A.has(K.key),
              "aria-current": K.key === c ? "date" : void 0,
              "aria-label": td(d, h, K.day, { today: K.key === c }),
              style: Le,
              className: `font-medium transition-colors border-b border-[color:var(--ui-border)] ${A.has(K.key) ? it : st}`,
              children: K.day
            },
            K.key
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
      /* @__PURE__ */ p("div", { className: "flex flex-wrap gap-1", children: n.map((K) => {
        const Q = /* @__PURE__ */ new Date(K + "T00:00:00"), je = Q.getFullYear() === a.getFullYear() ? Q.toLocaleString("default", { month: "short", day: "numeric" }) : Q.toLocaleString("default", { month: "short", day: "numeric", year: "numeric" });
        return /* @__PURE__ */ I(
          "button",
          {
            ref: (Ne) => {
              Ne ? $.current.set(K, Ne) : $.current.delete(K);
            },
            type: "button",
            onClick: () => j(K),
            "aria-label": `Remove ${je} — ${Qu(K)}`,
            style: ze,
            className: "inline-flex items-center gap-1 rounded font-medium cursor-pointer transition-colors bg-[var(--ui-date-chip-bg)] text-[color:var(--ui-date-chip-text)] hover:bg-[var(--ui-date-chip-hover-bg)]",
            children: [
              je,
              /* @__PURE__ */ p("span", { className: "leading-none text-[color:var(--ui-text-muted)]", "aria-hidden": "true", children: "×" })
            ]
          },
          K
        );
      }) })
    ] })
  ] });
}
function eg({
  items: n,
  selected: e,
  onToggle: t,
  title: r,
  onToggleAll: i,
  allSelected: o = !1,
  toggleAllLabel: s,
  emptyHint: l = "Nothing here",
  maxHeight: a,
  disabled: u = !1,
  checkPosition: c = "leading",
  theme: d,
  className: f = ""
}) {
  const h = (k) => e instanceof Set ? e.has(k) : e.includes(k), m = nt(), g = q(12, 16, m), v = q(8, 12, m), y = q(12, 14, m), x = q(16, 20, m), C = r != null || i != null;
  return /* @__PURE__ */ I("div", { className: f, ...d ? { "data-theme": d } : {}, children: [
    C && /* @__PURE__ */ I("div", { className: "flex items-center justify-between ui-checklist-header", children: [
      r != null && /* @__PURE__ */ p("span", { className: "ui-checklist-title", children: r }),
      i != null && /* @__PURE__ */ p("button", { type: "button", disabled: u, onClick: i, className: "ui-checklist-toggleall", children: s ?? (o ? "Deselect all" : "Select all") })
    ] }),
    /* @__PURE__ */ I(
      "div",
      {
        className: `ui-checklist scrollbar-custom ${u ? "ui-checklist-disabled" : ""}`,
        style: a ? { maxHeight: a, overflowY: "auto" } : void 0,
        children: [
          n.map((k) => {
            const N = h(k.id), T = /* @__PURE__ */ p(ko, { checked: N, size: x });
            return /* @__PURE__ */ I(
              "button",
              {
                type: "button",
                disabled: u,
                onClick: () => t(k.id),
                "aria-pressed": N,
                className: `ui-checklist-item ${N ? "ui-checklist-item-checked" : ""}`,
                style: { padding: `${v}px ${g}px`, fontSize: y },
                ...k.dataProps,
                children: [
                  c === "leading" && T,
                  k.leading != null && /* @__PURE__ */ p("span", { className: "ui-checklist-leading", children: k.leading }),
                  /* @__PURE__ */ p("span", { className: "ui-checklist-label", children: k.label }),
                  k.secondary != null && /* @__PURE__ */ p("span", { className: "ui-checklist-secondary", children: k.secondary }),
                  c === "trailing" && /* @__PURE__ */ p("span", { className: "ml-auto flex shrink-0", children: T })
                ]
              },
              k.id
            );
          }),
          n.length === 0 && /* @__PURE__ */ p("div", { className: "ui-checklist-empty", children: l })
        ]
      }
    )
  ] });
}
function tg({
  items: n,
  value: e,
  onChange: t,
  title: r,
  "aria-label": i,
  "aria-labelledby": o,
  emptyHint: s = "Nothing here",
  maxHeight: l,
  compact: a = !1,
  disabled: u = !1,
  theme: c,
  className: d = ""
}) {
  const f = nt(), h = a ? 10 : q(12, 16, f), m = a ? 6 : q(8, 12, f), g = a ? 12 : q(12, 14, f), v = a ? 14 : q(16, 20, f), y = Mr(), x = Mr(), C = o ?? (r != null ? x : void 0);
  return /* @__PURE__ */ I("div", { className: d, ...c ? { "data-theme": c } : {}, children: [
    r != null && /* @__PURE__ */ p("div", { className: "flex items-center justify-between ui-checklist-header", children: /* @__PURE__ */ p("span", { id: x, className: "ui-checklist-title", children: r }) }),
    /* @__PURE__ */ I(
      "div",
      {
        role: "radiogroup",
        "aria-label": C ? void 0 : i,
        "aria-labelledby": C,
        className: `ui-checklist scrollbar-custom ${u ? "ui-checklist-disabled" : ""}`,
        style: l ? { maxHeight: l, overflowY: "auto" } : void 0,
        children: [
          n.map((k) => {
            const N = e === k.id;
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
                      name: y,
                      value: String(k.id),
                      checked: N,
                      disabled: u,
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
const ng = ({
  className: n,
  children: e,
  reference: t,
  placement: r = "top",
  anchorMode: i = "visible",
  offset: o = 8
}) => {
  const s = _r(), { refs: l, floatingStyles: a } = xc({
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
        fn: (u) => {
          var x;
          if (i !== "visible") return {};
          const c = (x = u.elements.floating.ownerDocument) == null ? void 0 : x.defaultView;
          if (!c) return {};
          const d = u.rects.reference, f = Math.max(d.x, 0), h = Math.max(d.y, 0), m = Math.min(d.x + d.width, c.innerWidth), g = Math.min(d.y + d.height, c.innerHeight);
          if (m <= f || g <= h) return {};
          const v = r === "left" ? m - (d.x + d.width) : r === "right" ? f - d.x : 0, y = r === "top" ? h - d.y : r === "bottom" ? g - (d.y + d.height) : 0;
          return { x: u.x + v, y: u.y + y };
        }
      },
      Gs(o),
      Xs({ padding: 8 }),
      Zs({ padding: 8 }),
      // Final hard clamp into the viewport. Floating UI's shift measures the
      // panel's *current* DOM rect (one update behind), so a large scroll jump
      // can leave it off-screen next to a scrolled-out reference — this clamp
      // uses the freshly computed coords + measured size and always wins.
      {
        name: "viewportClamp",
        fn: (u) => {
          var g;
          const c = (g = u.elements.floating.ownerDocument) == null ? void 0 : g.defaultView;
          if (!c) return {};
          const d = u.rects.floating.width, f = u.rects.floating.height, h = Math.max(8, Math.min(u.x, c.innerWidth - d - 8)), m = Math.max(8, Math.min(u.y, c.innerHeight - f - 8));
          return { x: h, y: m };
        }
      }
    ],
    whileElementsMounted: wc
  });
  return Ze(() => {
    t && l.setReference(t);
  }, [t, l]), /* @__PURE__ */ I(pt, { children: [
    !t && /* @__PURE__ */ p("div", { ref: l.setReference, className: "ui-chrome-anchor", "aria-hidden": !0 }),
    s && Mi(
      /* @__PURE__ */ p(
        "div",
        {
          ref: l.setFloating,
          className: `ui-chrome ${n}`,
          style: a,
          onMouseDown: (u) => u.stopPropagation(),
          onClick: (u) => u.stopPropagation(),
          onDragStart: (u) => u.preventDefault(),
          children: e
        }
      ),
      s.document.body
    )
  ] });
}, id = 100;
let Zn = null;
function od(n) {
  Zn && Zn !== n && Zn(), Zn = n;
}
function ls(n) {
  Zn === n && (Zn = null);
}
function sd(n, e) {
  if (!e || !rt.isValidElement(n)) return {};
  const t = n.props;
  if (t["aria-label"] || t.title) return {};
  const r = t.children;
  if (typeof r == "string" ? r.trim().length > 0 : Array.isArray(r) ? r.some((s) => typeof s == "string" && s.trim().length > 0) : !1) return {};
  const o = e.split(`
`)[0].replace(/^•\s*/, "").trim().slice(0, 80);
  return o ? { "aria-label": o } : {};
}
const Un = ({ content: n, children: e }) => {
  const t = Pt(), r = nt(), i = q(10, 12, r), o = q(6, 6, r), s = q(10, 12, r), l = { padding: `${o}px ${i}px`, fontSize: s }, a = pr(), u = _r(), c = Mr(), [d, f] = re(!1), [h, m] = re({ x: 0, y: 0 }), [g, v] = re(!1), y = S(null), x = S(null), C = S(null), k = S(!1), N = S(!1);
  ce(() => {
    v(!0);
  }, []);
  const T = () => {
    if (!y.current) return;
    const oe = y.current.getBoundingClientRect();
    m({ x: oe.left + oe.width / 2, y: oe.top });
  }, $ = () => {
    C.current && (clearTimeout(C.current), C.current = null);
  }, D = S(null);
  D.current || (D.current = () => {
    $(), k.current = !1, N.current = !1, f(!1), ls(D.current);
  });
  const w = D.current, M = () => {
    $(), T(), f(!0), od(w);
  }, A = () => {
    $(), C.current = setTimeout(() => {
      C.current = null, !k.current && !N.current && w();
    }, id);
  };
  ce(() => () => {
    C.current && clearTimeout(C.current), ls(w);
  }, [w]), ce(() => (d && u && (T(), u.addEventListener("scroll", T, !0)), () => u == null ? void 0 : u.removeEventListener("scroll", T, !0)), [d]), ce(() => {
    var _;
    if (!d) return;
    const oe = ((_ = y.current) == null ? void 0 : _.ownerDocument) ?? document, ee = (P) => {
      var pe, E;
      const F = P.target;
      F && ((pe = y.current) != null && pe.contains(F) || (E = x.current) != null && E.contains(F) || w());
    };
    return oe.addEventListener("pointerdown", ee, !0), () => oe.removeEventListener("pointerdown", ee, !0);
  }, [d, w]);
  const L = sd(e, n), j = rt.isValidElement(e) ? e.props : null, W = n && Object.keys(L).length === 0 && !(j != null && j["aria-describedby"]) ? { "aria-describedby": c } : {}, le = rt.isValidElement(e) ? rt.cloneElement(e, { ...L, ...W }) : e;
  return /* @__PURE__ */ I(
    "div",
    {
      ref: y,
      className: "inline-flex",
      onMouseEnter: () => {
        k.current = !0, M();
      },
      onMouseLeave: () => {
        k.current = !1, N.current = !1, A();
      },
      onFocusCapture: (oe) => {
        oe.target !== oe.currentTarget && (N.current = !0, M());
      },
      onBlurCapture: (oe) => {
        oe.relatedTarget && oe.currentTarget.contains(oe.relatedTarget) || (N.current = !1, A());
      },
      onKeyDown: (oe) => {
        oe.key !== "Escape" || oe.defaultPrevented || w();
      },
      children: [
        le,
        g && Mi(
          /* @__PURE__ */ I(
            "div",
            {
              ref: x,
              id: c,
              role: "tooltip",
              hidden: !d,
              "data-mode": t == null ? void 0 : t.mode,
              "data-accent": t == null ? void 0 : t.accent,
              className: "ui-tooltip fixed rounded shadow-xl whitespace-nowrap leading-relaxed max-w-xs border border-[color:var(--ui-tooltip-border)] bg-[var(--ui-tooltip-bg)] text-[color:var(--ui-tooltip-text)] pointer-events-none",
              style: { ...l, left: h.x, top: h.y - 4, transform: "translate(-50%, -100%)", zIndex: 99999 },
              children: [
                n.split(`
• `).map((oe, ee) => /* @__PURE__ */ p("div", { className: ee > 0 ? "mt-0.5 pt-0.5 border-t border-[color:var(--ui-tooltip-sep)]" : "", children: oe }, ee)),
                /* @__PURE__ */ p("div", { className: "absolute top-full left-1/2 -translate-x-1/2 -mt-px border-4 border-transparent border-t-[color:var(--ui-tooltip-bg)]" })
              ]
            }
          ),
          a ?? document.body
        )
      ]
    }
  );
}, ld = 250;
function ad(n, e, t) {
  const [r, i] = rt.useState(null), [o, s] = rt.useState(!1), l = rt.useRef(null), a = rt.useRef(t);
  a.current = t;
  const u = rt.useCallback(() => {
    var f;
    const d = (f = e.current) == null ? void 0 : f[a.current];
    d && i({ left: d.offsetLeft, width: d.offsetWidth });
  }, [e]);
  rt.useLayoutEffect(() => {
    u();
  }, [t, u]), rt.useLayoutEffect(() => {
    const d = n.current;
    if (!d) return;
    const f = () => {
      s(!0), l.current && clearTimeout(l.current), l.current = setTimeout(() => s(!1), ld), u();
    }, h = new ResizeObserver(f);
    h.observe(d);
    for (const m of e.current ?? []) m && h.observe(m);
    return () => {
      h.disconnect(), l.current && (clearTimeout(l.current), l.current = null);
    };
  }, [n, e, u]);
  const c = rt.useMemo(
    () => {
      var d;
      return typeof window < "u" && !!((d = window.matchMedia) != null && d.call(window, "(prefers-reduced-motion: reduce)").matches);
    },
    []
  );
  return {
    style: r ? { left: 0, width: r.width, transform: `translateX(${r.left}px)` } : null,
    motionClass: c || o ? "" : "transition-[transform,width] duration-200 ease-out"
  };
}
function $i() {
  const n = nt(), e = Je, t = e ? q(28, 40, n) : 28, r = e ? q(28, 40, n) : 28, i = e ? q(10, 14, n) : 10, o = e ? q(10, 14, n) : 10, s = e ? q(8, 10, n) : 8;
  return {
    toggle: { width: t, height: t },
    control: { height: r, padding: `0 ${i}px`, fontSize: o },
    input: { height: r, padding: `0 ${s}px`, fontSize: o }
  };
}
const rg = Je ? "text-xs font-semibold text-[color:var(--ui-label)] uppercase tracking-wider shrink-0 w-24" : "text-[9px] font-semibold text-[color:var(--ui-label)] uppercase tracking-wider shrink-0 w-16", cd = Je ? "h-10 px-3.5 text-sm font-medium rounded bg-[var(--ui-btn-bg)] border border-[color:var(--ui-input-border)] text-[color:var(--ui-text)] hover:bg-[var(--ui-item-hover-bg)] disabled:opacity-30 flex items-center gap-2 transition-colors" : "h-7 px-2.5 text-[10px] font-medium rounded bg-[var(--ui-btn-bg)] border border-[color:var(--ui-input-border)] text-[color:var(--ui-text)] hover:bg-[var(--ui-item-hover-bg)] disabled:opacity-30 flex items-center gap-1.5 transition-colors", Xr = Je ? "h-10 px-3 text-sm font-medium rounded bg-[var(--ui-btn-bg)] border border-[color:var(--ui-input-border)] text-[color:var(--ui-text-muted)] hover:bg-[var(--ui-item-hover-bg)] disabled:opacity-25 flex items-center gap-1 transition-colors" : "h-7 px-2 text-[10px] font-medium rounded bg-[var(--ui-btn-bg)] border border-[color:var(--ui-input-border)] text-[color:var(--ui-text-muted)] hover:bg-[var(--ui-item-hover-bg)] disabled:opacity-25 flex items-center gap-0.5 transition-colors", ud = "hover:bg-[var(--ui-danger-hover-bg)] hover:text-[color:var(--ui-danger-hover-text)]", ig = Je ? "h-10 w-10 rounded border flex items-center justify-center disabled:opacity-25 transition-colors" : "h-7 w-7 rounded border flex items-center justify-center disabled:opacity-25 transition-colors", og = "bg-[var(--ui-accent-selected-bg)] border-[var(--ui-border-strong)] text-[color:var(--ui-accent-selected-text)]", sg = "bg-[var(--ui-btn-bg)] border-[color:var(--ui-input-border)] text-[color:var(--ui-text-faint)] hover:bg-[var(--ui-item-hover-bg)]", dd = Je ? "h-10 px-2.5 text-sm bg-[var(--ui-input-bg)] border border-[color:var(--ui-input-border)] rounded text-[color:var(--ui-input-text)] placeholder:text-[color:var(--ui-text-disabled)] outline-none focus:border-[var(--ui-input-focus-border)] disabled:opacity-30" : "h-7 px-2 text-[10px] bg-[var(--ui-input-bg)] border border-[color:var(--ui-input-border)] rounded text-[color:var(--ui-input-text)] placeholder:text-[color:var(--ui-text-disabled)] outline-none focus:border-[var(--ui-input-focus-border)] disabled:opacity-30", lg = Je ? "w-14 h-9 bg-[var(--ui-input-bg)] border border-[color:var(--ui-input-border)] rounded text-sm text-center text-[color:var(--ui-input-text)] outline-none focus:border-[var(--ui-input-focus-border)] shrink-0 read-only:opacity-50" : "w-10 h-6 bg-[var(--ui-input-bg)] border border-[color:var(--ui-input-border)] rounded text-[11px] text-center text-[color:var(--ui-input-text)] outline-none focus:border-[var(--ui-input-focus-border)] shrink-0 read-only:opacity-50", zl = Je ? "w-px h-7 bg-[var(--ui-sep)] mx-1" : "w-px h-5 bg-[var(--ui-sep)] mx-0.5", fd = "inline-flex rounded-[var(--ui-radius-btn)] overflow-hidden border border-[var(--ui-border-strong)]", hd = Je ? "h-10 px-3 text-sm rounded bg-[var(--ui-input-bg)] border border-[color:var(--ui-input-border)] text-[color:var(--ui-input-text)] hover:border-[var(--ui-input-focus-border)] disabled:opacity-30 disabled:pointer-events-none flex items-center justify-between gap-1" : "h-7 px-2.5 text-[10px] rounded bg-[var(--ui-input-bg)] border border-[color:var(--ui-input-border)] text-[color:var(--ui-input-text)] hover:border-[var(--ui-input-focus-border)] disabled:opacity-30 disabled:pointer-events-none flex items-center justify-between gap-1", Zr = ({ onClick: n, disabled: e, title: t, className: r = cd, children: i }) => {
  const o = $i();
  return /* @__PURE__ */ p(Un, { content: t, children: /* @__PURE__ */ p("button", { onClick: n, disabled: e, "aria-label": t, style: o.control, className: `${r} ${e ? "disabled:opacity-30 disabled:pointer-events-none" : ""}`, children: i }) });
}, Qr = {
  wrap: "border-[color:var(--ui-border-strong)] bg-[var(--ui-seg-track-bg)]",
  pill: "bg-[var(--ui-seg-pill)]",
  active: "text-[color:var(--ui-accent-pill-text)]",
  idle: "text-[color:var(--ui-text-muted)] hover:text-[color:var(--ui-text-strong)] hover:bg-[var(--ui-seg-hover)]"
}, ag = ({ value: n, options: e, onChange: t, disabled: r, active: i, stretch: o, dense: s, variant: l = "chrome", theme: a, tablist: u, iconCollapse: c = !1, iconWithLabel: d = !0, ariaLabel: f }) => {
  const h = Pt(), m = a ?? cu(h), g = a === "blue" || a === "emerald" ? a : (h == null ? void 0 : h.accent) ?? "zinc", v = { "data-mode": m === "dark" ? "dark" : "light", "data-accent": g }, y = $i(), x = nt(), C = s && !Je ? 24 : y.control.height, k = En({ px: 12, py: 6, fs: 12 }, { px: 16, py: 10, fs: 14 }), N = Je ? k : { padding: "0 12px", fontSize: 12, height: s ? 20 : 24 }, T = (A) => i ? i(A) : n === A, $ = rt.useRef(null), D = rt.useRef([]), w = Math.max(0, e.findIndex((A) => T(A.v))), M = ad($, D, w);
  return l === "track" ? /* @__PURE__ */ I(
    "div",
    {
      ref: $,
      role: u ? "tablist" : "group",
      "aria-label": f,
      ...v,
      className: `relative inline-flex items-center rounded-[var(--ui-radius-btn)] border p-0.5 ${Je ? "" : s ? "h-[26px]" : "h-[30px]"} ${o ? "w-full" : ""} ${Qr.wrap}`,
      children: [
        M.style && /* @__PURE__ */ p(
          "span",
          {
            "aria-hidden": !0,
            className: `absolute rounded-[var(--ui-radius-inset)] ${Qr.pill} ${M.motionClass}`,
            style: { ...M.style, top: 2, bottom: 2 }
          }
        ),
        e.map((A, L) => {
          const j = T(A.v), W = c && !!A.icon;
          return /* @__PURE__ */ p(
            "button",
            {
              ref: (le) => {
                D.current[L] = le;
              },
              ...A.dataProps,
              type: "button",
              disabled: r,
              onClick: () => t(A.v),
              title: A.title,
              role: u ? "tab" : void 0,
              "aria-selected": u ? j : void 0,
              "aria-pressed": u ? void 0 : j,
              "aria-label": A.ariaLabel ?? (A.l ? void 0 : A.title),
              style: N,
              className: `relative z-10 inline-flex cursor-pointer select-none items-center justify-center whitespace-nowrap rounded-[var(--ui-radius-inset)] font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-30 ${W ? "group gap-0" : "gap-1.5"} ${o ? "flex-1" : ""} ${j ? Qr.active : Qr.idle}`,
              children: /* @__PURE__ */ p(
                wl,
                {
                  icon: A.icon,
                  collapse: W,
                  iconWithLabel: d,
                  active: j,
                  gap: q(6, 8, x),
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
    /* @__PURE__ */ I("div", { ref: $, ...v, className: `relative ${fd} bg-[var(--ui-seg-track-bg)]${o ? " w-full" : ""}`, children: [
      M.style && /* @__PURE__ */ p(
        "span",
        {
          "aria-hidden": !0,
          className: `absolute bg-[var(--ui-accent-pill-bg)] ${M.motionClass}`,
          style: { ...M.style, top: 0, bottom: 0 }
        }
      ),
      e.map((A, L) => {
        const j = T(A.v);
        return /* @__PURE__ */ I(
          "button",
          {
            ref: (W) => {
              D.current[L] = W;
            },
            ...A.dataProps,
            disabled: r,
            onClick: () => t(A.v),
            title: A.title,
            style: { ...y.control, height: C },
            className: `relative z-10 font-medium transition-colors disabled:opacity-30 ${o ? "flex-1" : ""} ${j ? "text-[color:var(--ui-accent-pill-text)]" : "text-[color:var(--ui-text-muted)] hover:bg-[var(--ui-accent-hover-bg)]"} ${A.v !== e[e.length - 1].v ? "border-r border-[var(--ui-border)]" : ""}`,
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
}, cg = ({ children: n }) => /* @__PURE__ */ I("div", { className: "flex items-center gap-2 min-w-max", children: [
  /* @__PURE__ */ p("span", { className: Je ? "text-xs font-semibold text-[color:var(--ui-label)] uppercase tracking-wider" : "text-[9px] font-semibold text-[color:var(--ui-label)] uppercase tracking-wider", children: n }),
  /* @__PURE__ */ p("div", { className: "h-px bg-[var(--ui-sep)]", style: { minWidth: 24, flex: 1 } })
] }), pd = "text-[10px] font-medium text-[color:var(--ui-label)] uppercase tracking-wider mb-1", md = "text-[10px] font-medium text-[color:var(--ui-label)] uppercase tracking-wider w-28 shrink-0", ug = ({ label: n, children: e, tall: t }) => /* @__PURE__ */ I("div", { className: t ? "flex flex-col gap-1 py-0.5" : "flex items-center gap-2 py-0.5", children: [
  n && /* @__PURE__ */ p("span", { className: t ? pd : md, children: n }),
  e
] }), dg = ({ leading: n, trailing: e, className: t = "" }) => /* @__PURE__ */ I("div", { className: `flex flex-wrap items-center gap-1.5 px-2.5 py-1.5 rounded-md bg-[var(--ui-card-bg)] border border-[color:var(--ui-card-border)] min-w-0 ${t}`, children: [
  n,
  e && /* @__PURE__ */ p("div", { className: "ml-auto flex flex-wrap items-center justify-end gap-1", children: e })
] }), fg = ({ readOnly: n, onDuplicate: e, onRemove: t, onMove: r, compact: i }) => (
  // One unbreakable cluster: when a header's trailing wraps, the move pair and
  // the duplicate/delete pair stay together (no orphaned icons on a line).
  /* @__PURE__ */ I("div", { className: "flex items-center gap-1 shrink-0", children: [
    /* @__PURE__ */ p(Zr, { onClick: () => r(-1), disabled: n, title: "Move up", className: Xr, children: /* @__PURE__ */ p(sc, { className: "w-2.5 h-2.5" }) }),
    /* @__PURE__ */ p(Zr, { onClick: () => r(1), disabled: n, title: "Move down", className: Xr, children: /* @__PURE__ */ p(lc, { className: "w-2.5 h-2.5" }) }),
    /* @__PURE__ */ p(Zr, { onClick: e, disabled: n, title: "Duplicate", className: Xr, children: /* @__PURE__ */ p(Ys, { className: "w-2.5 h-2.5" }) }),
    /* @__PURE__ */ p("div", { className: zl }),
    /* @__PURE__ */ p(Zr, { onClick: t, disabled: n, title: "Delete", className: `${Xr} ${ud}`, children: /* @__PURE__ */ p(Xi, { className: "w-2.5 h-2.5" }) })
  ] })
);
var as = Object.defineProperty, gd = (n, e) => {
  let t = {};
  for (var r in n) as(t, r, {
    get: n[r],
    enumerable: !0
  });
  return as(t, Symbol.toStringTag, { value: "Module" }), t;
};
function $t(n) {
  this.content = n;
}
$t.prototype = {
  constructor: $t,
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
    return i == -1 ? o.push(t || n, e) : (o[i + 1] = e, t && (o[i] = t)), new $t(o);
  },
  // :: (string) → OrderedMap
  // Return a map with the given key removed, if it existed.
  remove: function(n) {
    var e = this.find(n);
    if (e == -1) return this;
    var t = this.content.slice();
    return t.splice(e, 2), new $t(t);
  },
  // :: (string, any) → OrderedMap
  // Add a new key to the start of the map.
  addToStart: function(n, e) {
    return new $t([n, e].concat(this.remove(n).content));
  },
  // :: (string, any) → OrderedMap
  // Add a new key to the end of the map.
  addToEnd: function(n, e) {
    var t = this.remove(n).content.slice();
    return t.push(n, e), new $t(t);
  },
  // :: (string, string, any) → OrderedMap
  // Add a key after the given key. If `place` is not found, the new
  // key is added to the end.
  addBefore: function(n, e, t) {
    var r = this.remove(e), i = r.content.slice(), o = r.find(n);
    return i.splice(o == -1 ? i.length : o, 0, e, t), new $t(i);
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
    return n = $t.from(n), n.size ? new $t(n.content.concat(this.subtract(n).content)) : this;
  },
  // :: (union<Object, OrderedMap>) → OrderedMap
  // Create a new map by appending the keys in this map that don't
  // appear in `map` after the keys in `map`.
  append: function(n) {
    return n = $t.from(n), n.size ? new $t(this.subtract(n).content.concat(n.content)) : this;
  },
  // :: (union<Object, OrderedMap>) → OrderedMap
  // Create a map containing all the keys in this map that don't
  // appear in `map`.
  subtract: function(n) {
    var e = this;
    n = $t.from(n);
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
$t.from = function(n) {
  if (n instanceof $t) return n;
  var e = [];
  if (n) for (var t in n) e.push(t, n[t]);
  return new $t(e);
};
function Pl(n, e, t) {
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
      let s = i.text, l = o.text, a = 0;
      for (; s[a] == l[a]; a++)
        t++;
      return a && a < s.length && a < l.length && Bl(s.charCodeAt(a - 1)) && Fl(s.charCodeAt(a)) && t--, t;
    }
    if (i.content.size || o.content.size) {
      let s = Pl(i.content, o.content, t + 1);
      if (s != null)
        return s;
    }
    t += i.nodeSize;
  }
}
function Ol(n, e, t, r) {
  for (let i = n.childCount, o = e.childCount; ; ) {
    if (i == 0 || o == 0)
      return i == o ? null : { a: t, b: r };
    let s = n.child(--i), l = e.child(--o), a = s.nodeSize;
    if (s == l) {
      t -= a, r -= a;
      continue;
    }
    if (!s.sameMarkup(l))
      return { a: t, b: r };
    if (s.isText && s.text != l.text) {
      let u = s.text, c = l.text, d = u.length, f = c.length;
      for (; d > 0 && f > 0 && u[d - 1] == c[f - 1]; )
        d--, f--, t--, r--;
      return d && f && d < u.length && Bl(u.charCodeAt(d - 1)) && Fl(u.charCodeAt(d)) && (t++, r++), { a: t, b: r };
    }
    if (s.content.size || l.content.size) {
      let u = Ol(s.content, l.content, t - 1, r - 1);
      if (u)
        return u;
    }
    t -= a, r -= a;
  }
}
function Fl(n) {
  return n >= 56320 && n < 57344;
}
function Bl(n) {
  return n >= 55296 && n < 56320;
}
class Z {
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
    for (let s = 0, l = 0; l < t; s++) {
      let a = this.content[s], u = l + a.nodeSize;
      if (u > e && r(a, i + l, o || null, s) !== !1 && a.content.size) {
        let c = l + 1;
        a.nodesBetween(Math.max(0, e - c), Math.min(a.content.size, t - c), r, i + c);
      }
      l = u;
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
    return this.nodesBetween(e, t, (l, a) => {
      let u = l.isText ? l.text.slice(Math.max(e, a) - a, t - a) : l.isLeaf ? i ? typeof i == "function" ? i(l) : i : l.type.spec.leafText ? l.type.spec.leafText(l) : "" : "";
      l.isBlock && (l.isLeaf && u || l.isTextblock) && r && (s ? s = !1 : o += r), o += u;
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
    return new Z(i, this.size + e.size);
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
        let l = this.content[o], a = s + l.nodeSize;
        a > e && ((s < e || a > t) && (l.isText ? l = l.cut(Math.max(0, e - s), Math.min(l.text.length, t - s)) : l = l.cut(Math.max(0, e - s - 1), Math.min(l.content.size, t - s - 1))), r.push(l), i += l.nodeSize), s = a;
      }
    return new Z(r, i);
  }
  /**
  @internal
  */
  cutByIndex(e, t) {
    return e == t ? Z.empty : e == 0 && t == this.content.length ? this : new Z(this.content.slice(e, t));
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
    return i[e] = t, new Z(i, o);
  }
  /**
  Create a new fragment by prepending the given node to this
  fragment.
  */
  addToStart(e) {
    return new Z([e].concat(this.content), this.size + e.nodeSize);
  }
  /**
  Create a new fragment by appending the given node to this
  fragment.
  */
  addToEnd(e) {
    return new Z(this.content.concat(e), this.size + e.nodeSize);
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
    return Pl(this, e, t);
  }
  /**
  Find the first position, searching from the end, at which this
  fragment and the given fragment differ, or `null` if they are
  the same. Since this position will not be the same in both
  nodes, an object with two separate positions is returned.
  */
  findDiffEnd(e, t = this.size, r = e.size) {
    return Ol(this, e, t, r);
  }
  /**
  Find the index and inner offset corresponding to a given relative
  position in this fragment. The result object will be reused
  (overwritten) the next time the function is called. @internal
  */
  findIndex(e) {
    if (e == 0)
      return ei(0, e);
    if (e == this.size)
      return ei(this.content.length, e);
    if (e > this.size || e < 0)
      throw new RangeError(`Position ${e} outside of fragment (${this})`);
    for (let t = 0, r = 0; ; t++) {
      let i = this.child(t), o = r + i.nodeSize;
      if (o >= e)
        return o == e ? ei(t + 1, o) : ei(t, r);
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
      return Z.empty;
    if (!Array.isArray(t))
      throw new RangeError("Invalid input for Fragment.fromJSON");
    return Z.fromArray(t.map(e.nodeFromJSON));
  }
  /**
  Build a fragment from an array of nodes. Ensures that adjacent
  text nodes with the same marks are joined together.
  */
  static fromArray(e) {
    if (!e.length)
      return Z.empty;
    let t, r = 0;
    for (let i = 0; i < e.length; i++) {
      let o = e[i];
      r += o.nodeSize, i && o.isText && e[i - 1].sameMarkup(o) ? (t || (t = e.slice(0, i)), t[t.length - 1] = o.withText(t[t.length - 1].text + o.text)) : t && t.push(o);
    }
    return new Z(t || e, r);
  }
  /**
  Create a fragment from something that can be interpreted as a
  set of nodes. For `null`, it returns the empty fragment. For a
  fragment, the fragment itself. For a node or array of nodes, a
  fragment containing those nodes.
  */
  static from(e) {
    if (!e)
      return Z.empty;
    if (e instanceof Z)
      return e;
    if (Array.isArray(e))
      return this.fromArray(e);
    if (e.attrs)
      return new Z([e], e.nodeSize);
    throw new RangeError("Can not convert " + e + " to a Fragment" + (e.nodesBetween ? " (looks like multiple versions of prosemirror-model were loaded)" : ""));
  }
}
Z.empty = new Z([], 0);
const ji = { index: 0, offset: 0 };
function ei(n, e) {
  return ji.index = n, ji.offset = e, ji;
}
function yi(n, e) {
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
      if (!yi(n[r], e[r]))
        return !1;
  } else {
    for (let r in n)
      if (!(r in e) || !yi(n[r], e[r]))
        return !1;
    for (let r in e)
      if (!(r in n))
        return !1;
  }
  return !0;
}
let ut = class ro {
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
    return this == e || this.type == e.type && yi(this.attrs, e.attrs);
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
      return ro.none;
    if (e instanceof ro)
      return [e];
    let t = e.slice();
    return t.sort((r, i) => r.type.rank - i.type.rank), t;
  }
};
ut.none = [];
class $r extends Error {
}
class ye {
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
    let r = Hl(this.content, e + this.openStart, t, this.openStart + 1, this.openEnd + 1);
    return r && new ye(r, this.openStart, this.openEnd);
  }
  /**
  @internal
  */
  removeBetween(e, t) {
    return new ye(_l(this.content, e + this.openStart, t + this.openStart), this.openStart, this.openEnd);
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
      return ye.empty;
    let r = t.openStart || 0, i = t.openEnd || 0;
    if (typeof r != "number" || typeof i != "number")
      throw new RangeError("Invalid input for Slice.fromJSON");
    return new ye(Z.fromJSON(e, t.content), r, i);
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
    return new ye(e, r, i);
  }
}
ye.empty = new ye(Z.empty, 0, 0);
function _l(n, e, t) {
  let { index: r, offset: i } = n.findIndex(e), o = n.maybeChild(r), { index: s, offset: l } = n.findIndex(t);
  if (i == e || o.isText) {
    if (l != t && !n.child(s).isText)
      throw new RangeError("Removing non-flat range");
    return n.cut(0, e).append(n.cut(t));
  }
  if (r != s)
    throw new RangeError("Removing non-flat range");
  return n.replaceChild(r, o.copy(_l(o.content, e - i - 1, t - i - 1)));
}
function Hl(n, e, t, r, i, o) {
  let { index: s, offset: l } = n.findIndex(e), a = n.maybeChild(s);
  if (l == e || a.isText)
    return o && r <= 0 && i <= 0 && !o.canReplace(s, s, t) ? null : n.cut(0, e).append(t).append(n.cut(e));
  let u = Hl(a.content, e - l - 1, t, s == 0 ? r - 1 : 0, s == n.childCount - 1 ? i - 1 : 0, a);
  return u && n.replaceChild(s, a.copy(u));
}
function yd(n, e, t) {
  if (t.openStart > n.depth)
    throw new $r("Inserted content deeper than insertion position");
  if (n.depth - t.openStart != e.depth - t.openEnd)
    throw new $r("Inconsistent open depths");
  return Kl(n, e, t, 0);
}
function Kl(n, e, t, r) {
  let i = n.index(r), o = n.node(r);
  if (i == e.index(r) && r < n.depth - t.openStart) {
    let s = Kl(n, e, t, r + 1);
    return o.copy(o.content.replaceChild(i, s));
  } else if (t.content.size)
    if (!t.openStart && !t.openEnd && n.depth == r && e.depth == r) {
      let s = n.parent, l = s.content;
      return Fn(s, l.cut(0, n.parentOffset).append(t.content).append(l.cut(e.parentOffset)));
    } else {
      let { start: s, end: l } = bd(t, n);
      return Fn(o, Wl(n, s, l, e, r));
    }
  else return Fn(o, bi(n, e, r));
}
function jl(n, e) {
  if (!e.type.compatibleContent(n.type))
    throw new $r("Cannot join " + e.type.name + " onto " + n.type.name);
}
function io(n, e, t) {
  let r = n.node(t);
  return jl(r, e.node(t)), r;
}
function On(n, e) {
  let t = e.length - 1;
  t >= 0 && n.isText && n.sameMarkup(e[t]) ? e[t] = n.withText(e[t].text + n.text) : e.push(n);
}
function Tr(n, e, t, r) {
  let i = (e || n).node(t), o = 0, s = e ? e.index(t) : i.childCount;
  n && (o = n.index(t), n.depth > t ? o++ : n.textOffset && (On(n.nodeAfter, r), o++));
  for (let l = o; l < s; l++)
    On(i.child(l), r);
  e && e.depth == t && e.textOffset && On(e.nodeBefore, r);
}
function Fn(n, e) {
  if (!n.type.validContent(e))
    throw new $r("Invalid content for node " + n.type.name);
  return n.copy(e);
}
function Wl(n, e, t, r, i) {
  let o = n.depth > i && io(n, e, i + 1), s = r.depth > i && io(t, r, i + 1), l = [];
  return Tr(null, n, i, l), o && s && e.index(i) == t.index(i) ? (jl(o, s), On(Fn(o, Wl(n, e, t, r, i + 1)), l)) : (o && On(Fn(o, bi(n, e, i + 1)), l), Tr(e, t, i, l), s && On(Fn(s, bi(t, r, i + 1)), l)), Tr(r, null, i, l), new Z(l);
}
function bi(n, e, t) {
  let r = [];
  if (Tr(null, n, t, r), n.depth > t) {
    let i = io(n, e, t + 1);
    On(Fn(i, bi(n, e, t + 1)), r);
  }
  return Tr(e, null, t, r), new Z(r);
}
function bd(n, e) {
  let t = e.depth - n.openStart, i = e.node(t).copy(n.content);
  for (let o = t - 1; o >= 0; o--)
    i = e.node(o).copy(Z.from(i));
  return {
    start: i.resolveNoCache(n.openStart + t),
    end: i.resolveNoCache(i.content.size - n.openEnd - t)
  };
}
class Lr {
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
      return ut.none;
    if (this.textOffset)
      return e.child(t).marks;
    let r = e.maybeChild(t - 1), i = e.maybeChild(t);
    if (!r) {
      let l = r;
      r = i, i = l;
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
        return new vi(this, e, r);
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
      let { index: l, offset: a } = s.content.findIndex(o), u = o - a;
      if (r.push(s, l, i + a), !u || (s = s.child(l), s.isText))
        break;
      o = u - 1, i += a + 1;
    }
    return new Lr(t, r, o);
  }
  /**
  @internal
  */
  static resolveCached(e, t) {
    let r = cs.get(e);
    if (r)
      for (let o = 0; o < r.elts.length; o++) {
        let s = r.elts[o];
        if (s.pos == t)
          return s;
      }
    else
      cs.set(e, r = new vd());
    let i = r.elts[r.i] = Lr.resolve(e, t);
    return r.i = (r.i + 1) % xd, i;
  }
}
class vd {
  constructor() {
    this.elts = [], this.i = 0;
  }
}
const xd = 12, cs = /* @__PURE__ */ new WeakMap();
class vi {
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
const wd = /* @__PURE__ */ Object.create(null);
let tr = class oo {
  /**
  @internal
  */
  constructor(e, t, r, i = ut.none) {
    this.type = e, this.attrs = t, this.marks = i, this.content = r || Z.empty;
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
    return this.type == e && yi(this.attrs, t || e.defaultAttrs || wd) && ut.sameSet(this.marks, r || ut.none);
  }
  /**
  Create a new node with the same markup as this node, containing
  the given content (or empty, if no content is given).
  */
  copy(e = null) {
    return e == this.content ? this : new oo(this.type, this.attrs, e, this.marks);
  }
  /**
  Create a copy of this node, with the given set of marks instead
  of the node's own marks.
  */
  mark(e) {
    return e == this.marks ? this : new oo(this.type, this.attrs, this.content, e);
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
      return ye.empty;
    let i = this.resolve(e), o = this.resolve(t), s = r ? 0 : i.sharedDepth(t), l = i.start(s), u = i.node(s).content.cut(i.pos - l, o.pos - l);
    return new ye(u, i.depth - s, o.depth - s);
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
    return yd(this.resolve(e), this.resolve(t), r);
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
    return Lr.resolveCached(this, e);
  }
  /**
  @internal
  */
  resolveNoCache(e) {
    return Lr.resolve(this, e);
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
    return this.content.size && (e += "(" + this.content.toStringInner() + ")"), ql(this.marks, e);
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
  canReplace(e, t, r = Z.empty, i = 0, o = r.childCount) {
    let s = this.contentMatchAt(e).matchFragment(r, i, o), l = s && s.matchFragment(this.content, t);
    if (!l || !l.validEnd)
      return !1;
    for (let a = i; a < o; a++)
      if (!this.type.allowsMarks(r.child(a).marks))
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
    this.type.checkContent(this.content), us(this.type.attrs, this.attrs, "node", this.type.name);
    let e = ut.none;
    for (let t = 0; t < this.marks.length; t++) {
      let r = this.marks[t];
      us(r.type.attrs, r.attrs, "mark", r.type.name), e = r.addToSet(e);
    }
    if (!ut.sameSet(e, this.marks))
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
    let i = Z.fromJSON(e, t.content);
    return e.nodeType(t.type).create(t.attrs, i, r);
  }
};
tr.prototype.text = void 0;
class xi extends tr {
  /**
  @internal
  */
  constructor(e, t, r, i) {
    if (super(e, t, null, i), !r)
      throw new RangeError("Empty text nodes are not allowed");
    this.text = r;
  }
  toString() {
    return this.type.spec.toDebugString ? this.type.spec.toDebugString(this) : ql(this.marks, JSON.stringify(this.text));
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
    return e == this.marks ? this : new xi(this.type, this.attrs, this.text, e);
  }
  withText(e) {
    return e == this.text ? this : new xi(this.type, this.attrs, e, this.marks);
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
function ql(n, e) {
  for (let t = n.length - 1; t >= 0; t--)
    e = n[t].type.name + "(" + e + ")";
  return e;
}
function us(n, e, t, r) {
  for (let i in e)
    if (!(i in n))
      throw new RangeError(`Unsupported attribute ${i} for ${t} of type ${r}`);
  for (let i in n)
    n[i].validate && n[i].validate(e[i]);
}
class Bn {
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
    let r = new kd(e, t);
    if (r.next == null)
      return Bn.empty;
    let i = Vl(r);
    r.next && r.err("Unexpected trailing text");
    let o = Rd(Md(i));
    return Id(o, r), o;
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
    function o(s, l) {
      let a = s.matchFragment(e, r);
      if (a && (!t || a.validEnd))
        return Z.from(l.map((u) => u.createAndFill()));
      for (let u = 0; u < s.next.length; u++) {
        let { type: c, next: d } = s.next[u];
        if (!(c.isText || c.hasRequiredAttrs()) && i.indexOf(d) == -1) {
          i.push(d);
          let f = o(d, l.concat(c));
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
        for (let l = i; l.type; l = l.via)
          s.push(l.type);
        return s.reverse();
      }
      for (let s = 0; s < o.next.length; s++) {
        let { type: l, next: a } = o.next[s];
        !l.isLeaf && !l.hasRequiredAttrs() && !(l.name in t) && (!i.type || a.validEnd) && (r.push({ match: l.contentMatch, type: l, via: i }), t[l.name] = !0);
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
Bn.empty = new Bn(!0);
class kd {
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
function Vl(n) {
  let e = [];
  do
    e.push(Sd(n));
  while (n.eat("|"));
  return e.length == 1 ? e[0] : { type: "choice", exprs: e };
}
function Sd(n) {
  let e = [];
  do
    e.push(Cd(n));
  while (n.next && n.next != ")" && n.next != "|");
  return e.length == 1 ? e[0] : { type: "seq", exprs: e };
}
function Cd(n) {
  let e = Ed(n);
  for (; ; )
    if (n.eat("+"))
      e = { type: "plus", expr: e };
    else if (n.eat("*"))
      e = { type: "star", expr: e };
    else if (n.eat("?"))
      e = { type: "opt", expr: e };
    else if (n.eat("{"))
      e = Nd(n, e);
    else
      break;
  return e;
}
function ds(n) {
  /\D/.test(n.next) && n.err("Expected number, got '" + n.next + "'");
  let e = Number(n.next);
  return n.pos++, e;
}
function Nd(n, e) {
  let t = ds(n), r = t;
  return n.eat(",") && (n.next != "}" ? r = ds(n) : r = -1), n.eat("}") || n.err("Unclosed braced range"), { type: "range", min: t, max: r, expr: e };
}
function Td(n, e) {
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
function Ed(n) {
  if (n.eat("(")) {
    let e = Vl(n);
    return n.eat(")") || n.err("Missing closing paren"), e;
  } else if (/\W/.test(n.next))
    n.err("Unexpected token '" + n.next + "'");
  else {
    let e = Td(n, n.next).map((t) => (n.inline == null ? n.inline = t.isInline : n.inline != t.isInline && n.err("Mixing inline and block content"), { type: "name", value: t }));
    return n.pos++, e.length == 1 ? e[0] : { type: "choice", exprs: e };
  }
}
function Md(n) {
  let e = [[]];
  return i(o(n, 0), t()), e;
  function t() {
    return e.push([]) - 1;
  }
  function r(s, l, a) {
    let u = { term: a, to: l };
    return e[s].push(u), u;
  }
  function i(s, l) {
    s.forEach((a) => a.to = l);
  }
  function o(s, l) {
    if (s.type == "choice")
      return s.exprs.reduce((a, u) => a.concat(o(u, l)), []);
    if (s.type == "seq")
      for (let a = 0; ; a++) {
        let u = o(s.exprs[a], l);
        if (a == s.exprs.length - 1)
          return u;
        i(u, l = t());
      }
    else if (s.type == "star") {
      let a = t();
      return r(l, a), i(o(s.expr, a), a), [r(a)];
    } else if (s.type == "plus") {
      let a = t();
      return i(o(s.expr, l), a), i(o(s.expr, a), a), [r(a)];
    } else {
      if (s.type == "opt")
        return [r(l)].concat(o(s.expr, l));
      if (s.type == "range") {
        let a = l;
        for (let u = 0; u < s.min; u++) {
          let c = t();
          i(o(s.expr, a), c), a = c;
        }
        if (s.max == -1)
          i(o(s.expr, a), a);
        else
          for (let u = s.min; u < s.max; u++) {
            let c = t();
            r(a, c), i(o(s.expr, a), c), a = c;
          }
        return [r(a)];
      } else {
        if (s.type == "name")
          return [r(l, void 0, s.value)];
        throw new Error("Unknown expr type");
      }
    }
  }
}
function Yl(n, e) {
  return e - n;
}
function fs(n, e) {
  let t = [];
  return r(e), t.sort(Yl);
  function r(i) {
    let o = n[i];
    if (o.length == 1 && !o[0].term)
      return r(o[0].to);
    t.push(i);
    for (let s = 0; s < o.length; s++) {
      let { term: l, to: a } = o[s];
      !l && t.indexOf(a) == -1 && r(a);
    }
  }
}
function Rd(n) {
  let e = /* @__PURE__ */ Object.create(null);
  return t(fs(n, 0));
  function t(r) {
    let i = [];
    r.forEach((s) => {
      n[s].forEach(({ term: l, to: a }) => {
        if (!l)
          return;
        let u;
        for (let c = 0; c < i.length; c++)
          i[c][0] == l && (u = i[c][1]);
        fs(n, a).forEach((c) => {
          u || i.push([l, u = []]), u.indexOf(c) == -1 && u.push(c);
        });
      });
    });
    let o = e[r.join(",")] = new Bn(r.indexOf(n.length - 1) > -1);
    for (let s = 0; s < i.length; s++) {
      let l = i[s][1].sort(Yl);
      o.next.push({ type: i[s][0], next: e[l.join(",")] || t(l) });
    }
    return o;
  }
}
function Id(n, e) {
  for (let t = 0, r = [n]; t < r.length; t++) {
    let i = r[t], o = !i.validEnd, s = [];
    for (let l = 0; l < i.next.length; l++) {
      let { type: a, next: u } = i.next[l];
      s.push(a.name), o && !(a.isText || a.hasRequiredAttrs()) && (o = !1), r.indexOf(u) == -1 && r.push(u);
    }
    o && e.err("Only non-generatable nodes (" + s.join(", ") + ") in a required position (see https://prosemirror.net/docs/guide/#generatable)");
  }
}
function Ul(n) {
  let e = /* @__PURE__ */ Object.create(null);
  for (let t in n) {
    let r = n[t];
    if (!r.hasDefault)
      return null;
    e[t] = r.default;
  }
  return e;
}
function Jl(n, e) {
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
function Gl(n, e) {
  let t = /* @__PURE__ */ Object.create(null);
  if (e)
    for (let r in e)
      t[r] = new Dd(n, r, e[r]);
  return t;
}
class wi {
  /**
  @internal
  */
  constructor(e, t, r) {
    this.name = e, this.schema = t, this.spec = r, this.markSet = null, this.groups = r.group ? r.group.split(" ") : [], this.attrs = Gl(e, r.attrs), this.defaultAttrs = Ul(this.attrs), this.contentMatch = null, this.inlineContent = null, this.isBlock = !(r.inline || e == "text"), this.isText = e == "text";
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
    return this.contentMatch == Bn.empty;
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
    return !e && this.defaultAttrs ? this.defaultAttrs : Jl(this.attrs, e);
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
    return new tr(this, this.computeAttrs(e), Z.from(t), ut.setFrom(r));
  }
  /**
  Like [`create`](https://prosemirror.net/docs/ref/#model.NodeType.create), but check the given content
  against the node type's content restrictions, and throw an error
  if it doesn't match.
  */
  createChecked(e = null, t, r) {
    return t = Z.from(t), this.checkContent(t), new tr(this, this.computeAttrs(e), t, ut.setFrom(r));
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
    if (e = this.computeAttrs(e), t = Z.from(t), t.size) {
      let s = this.contentMatch.fillBefore(t);
      if (!s)
        return null;
      t = s.append(t);
    }
    let i = this.contentMatch.matchFragment(t), o = i && i.fillBefore(Z.empty, !0);
    return o ? new tr(this, e, t.append(o), ut.setFrom(r)) : null;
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
    return t ? t.length ? t : ut.none : e;
  }
  /**
  @internal
  */
  static compile(e, t) {
    let r = /* @__PURE__ */ Object.create(null);
    e.forEach((o, s) => r[o] = new wi(o, t, s));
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
function Ad(n, e, t) {
  let r = t.split("|");
  return (i) => {
    let o = i === null ? "null" : typeof i;
    if (r.indexOf(o) < 0)
      throw new RangeError(`Expected value of type ${r} for attribute ${e} on type ${n}, got ${o}`);
  };
}
class Dd {
  constructor(e, t, r) {
    this.hasDefault = Object.prototype.hasOwnProperty.call(r, "default"), this.default = r.default, this.validate = typeof r.validate == "string" ? Ad(e, t, r.validate) : r.validate;
  }
  get isRequired() {
    return !this.hasDefault;
  }
}
class Li {
  /**
  @internal
  */
  constructor(e, t, r, i) {
    this.name = e, this.rank = t, this.schema = r, this.spec = i, this.attrs = Gl(e, i.attrs), this.excluded = null;
    let o = Ul(this.attrs);
    this.instance = o ? new ut(this, o) : null;
  }
  /**
  Create a mark of this type. `attrs` may be `null` or an object
  containing only some of the mark's attributes. The others, if
  they have defaults, will be added.
  */
  create(e = null) {
    return !e && this.instance ? this.instance : new ut(this, Jl(this.attrs, e));
  }
  /**
  @internal
  */
  static compile(e, t) {
    let r = /* @__PURE__ */ Object.create(null), i = 0;
    return e.forEach((o, s) => r[o] = new Li(o, i++, t, s)), r;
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
class $d {
  /**
  Construct a schema from a schema [specification](https://prosemirror.net/docs/ref/#model.SchemaSpec).
  */
  constructor(e) {
    this.linebreakReplacement = null, this.cached = /* @__PURE__ */ Object.create(null);
    let t = this.spec = {};
    for (let i in e)
      t[i] = e[i];
    t.nodes = $t.from(e.nodes), t.marks = $t.from(e.marks || {}), this.nodes = wi.compile(this.spec.nodes, this), this.marks = Li.compile(this.spec.marks, this);
    let r = /* @__PURE__ */ Object.create(null);
    for (let i in this.nodes) {
      if (i in this.marks)
        throw new RangeError(i + " can not be both a node and a mark");
      let o = this.nodes[i], s = o.spec.content || "", l = o.spec.marks;
      if (o.contentMatch = r[s] || (r[s] = Bn.parse(s, this.nodes)), o.inlineContent = o.contentMatch.inlineContent, o.spec.linebreakReplacement) {
        if (this.linebreakReplacement)
          throw new RangeError("Multiple linebreak nodes defined");
        if (!o.isInline || !o.isLeaf)
          throw new RangeError("Linebreak replacement nodes must be inline leaf nodes");
        this.linebreakReplacement = o;
      }
      o.markSet = l == "_" ? null : l ? hs(this, l.split(" ")) : l == "" || !o.inlineContent ? [] : null;
    }
    for (let i in this.marks) {
      let o = this.marks[i], s = o.spec.excludes;
      o.excluded = s == null ? [o] : s == "" ? [] : hs(this, s.split(" "));
    }
    this.nodeFromJSON = (i) => tr.fromJSON(this, i), this.markFromJSON = (i) => ut.fromJSON(this, i), this.topNodeType = this.nodes[this.spec.topNode || "doc"], this.cached.wrappings = /* @__PURE__ */ Object.create(null);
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
    else if (e instanceof wi) {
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
    return new xi(r, r.defaultAttrs, e, ut.setFrom(t));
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
function hs(n, e) {
  let t = [];
  for (let r = 0; r < e.length; r++) {
    let i = e[r], o = n.marks[i], s = o;
    if (o)
      t.push(o);
    else
      for (let l in n.marks) {
        let a = n.marks[l];
        (i == "_" || a.spec.group && a.spec.group.split(" ").indexOf(i) > -1) && t.push(s = a);
      }
    if (!s)
      throw new SyntaxError("Unknown mark type: '" + e[r] + "'");
  }
  return t;
}
function Ld(n) {
  return n.tag != null;
}
function zd(n) {
  return n.style != null;
}
class nr {
  /**
  Create a parser that targets the given schema, using the given
  parsing rules.
  */
  constructor(e, t) {
    this.schema = e, this.rules = t, this.tags = [], this.styles = [];
    let r = this.matchedStyles = [];
    t.forEach((i) => {
      if (Ld(i))
        this.tags.push(i);
      else if (zd(i)) {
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
    let r = new ms(this, t, !1);
    return r.addAll(e, ut.none, t.from, t.to), r.finish();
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
    let r = new ms(this, t, !0);
    return r.addAll(e, ut.none, t.from, t.to), ye.maxOpen(r.finish());
  }
  /**
  @internal
  */
  matchTag(e, t, r) {
    for (let i = r ? this.tags.indexOf(r) + 1 : 0; i < this.tags.length; i++) {
      let o = this.tags[i];
      if (Fd(e, o.tag) && (o.namespace === void 0 || e.namespaceURI == o.namespace) && (!o.context || t.matchesContext(o.context))) {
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
      let s = this.styles[o], l = s.style;
      if (!(l.indexOf(e) != 0 || s.context && !r.matchesContext(s.context) || // Test that the style string either precisely matches the prop,
      // or has an '=' sign after the prop, followed by the given
      // value.
      l.length > e.length && (l.charCodeAt(e.length) != 61 || l.slice(e.length + 1) != t))) {
        if (s.getAttrs) {
          let a = s.getAttrs(t);
          if (a === !1)
            continue;
          s.attrs = a || void 0;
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
        let l = t[s];
        if ((l.priority == null ? 50 : l.priority) < o)
          break;
      }
      t.splice(s, 0, i);
    }
    for (let i in e.marks) {
      let o = e.marks[i].spec.parseDOM;
      o && o.forEach((s) => {
        r(s = gs(s)), s.mark || s.ignore || s.clearMark || (s.mark = i);
      });
    }
    for (let i in e.nodes) {
      let o = e.nodes[i].spec.parseDOM;
      o && o.forEach((s) => {
        r(s = gs(s)), s.node || s.ignore || s.mark || (s.node = i);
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
    return e.cached.domParser || (e.cached.domParser = new nr(e, nr.schemaRules(e)));
  }
}
const Xl = {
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
}, Pd = {
  head: !0,
  noscript: !0,
  object: !0,
  script: !0,
  style: !0,
  title: !0
}, Zl = { ol: !0, ul: !0 }, zr = 1, so = 2, Er = 4;
function ps(n, e, t) {
  return e != null ? (e ? zr : 0) | (e === "full" ? so : 0) : n && n.whitespace == "pre" ? zr | so : t & ~Er;
}
class ti {
  constructor(e, t, r, i, o, s) {
    this.type = e, this.attrs = t, this.marks = r, this.solid = i, this.options = s, this.content = [], this.activeMarks = ut.none, this.match = o || (s & Er ? null : e.contentMatch);
  }
  findWrapping(e) {
    if (!this.match) {
      if (!this.type)
        return [];
      let t = this.type.contentMatch.fillBefore(Z.from(e));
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
    if (!(this.options & zr)) {
      let r = this.content[this.content.length - 1], i;
      if (r && r.isText && (i = /[ \t\r\n\u000c]+$/.exec(r.text))) {
        let o = r;
        r.text.length == i[0].length ? this.content.pop() : this.content[this.content.length - 1] = o.withText(o.text.slice(0, o.text.length - i[0].length));
      }
    }
    let t = Z.from(this.content);
    return !e && this.match && (t = t.append(this.match.fillBefore(Z.empty, !0))), this.type ? this.type.create(this.attrs, t, this.marks) : t;
  }
  inlineContext(e) {
    return this.type ? this.type.inlineContent : this.content.length ? this.content[0].isInline : e.parentNode && !Xl.hasOwnProperty(e.parentNode.nodeName.toLowerCase());
  }
}
class ms {
  constructor(e, t, r) {
    this.parser = e, this.options = t, this.isOpen = r, this.open = 0, this.localPreserveWS = !1;
    let i = t.topNode, o, s = ps(null, t.preserveWhitespace, 0) | (r ? Er : 0);
    i ? o = new ti(i.type, i.attrs, ut.none, !0, t.topMatch || i.type.contentMatch, s) : r ? o = new ti(null, null, ut.none, !0, null, s) : o = new ti(e.schema.topNodeType, null, ut.none, !0, null, s), this.nodes = [o], this.find = t.findPositions, this.needsBlock = !1;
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
    let r = e.nodeValue, i = this.top, o = i.options & so ? "full" : this.localPreserveWS || (i.options & zr) > 0, { schema: s } = this.parser;
    if (o === "full" || i.inlineContext(e) || /[^ \t\r\n\u000c]/.test(r)) {
      if (o)
        if (o === "full")
          r = r.replace(/\r\n?/g, `
`);
        else if (s.linebreakReplacement && /[\r\n]/.test(r) && this.top.findWrapping(s.linebreakReplacement.create())) {
          let l = r.split(/\r?\n|\r/);
          for (let a = 0; a < l.length; a++)
            a && this.insertNode(s.linebreakReplacement.create(), t, !0), l[a] && this.insertNode(s.text(l[a]), t, !/\S/.test(l[a]));
          r = "";
        } else
          r = r.replace(/\r?\n|\r/g, " ");
      else if (r = r.replace(/[ \t\r\n\u000c]+/g, " "), /^[ \t\r\n\u000c]/.test(r) && this.open == this.nodes.length - 1) {
        let l = i.content[i.content.length - 1], a = e.previousSibling;
        (!l || a && a.nodeName == "BR" || l.isText && /[ \t\r\n\u000c]$/.test(l.text)) && (r = r.slice(1));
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
    let s = e.nodeName.toLowerCase(), l;
    Zl.hasOwnProperty(s) && this.parser.normalizeLists && Od(e);
    let a = this.options.ruleFromNode && this.options.ruleFromNode(e) || (l = this.parser.matchTag(e, this, r));
    e: if (a ? a.ignore : Pd.hasOwnProperty(s))
      this.findInside(e), this.ignoreFallback(e, t);
    else if (!a || a.skip || a.closeParent) {
      a && a.closeParent ? this.open = Math.max(0, this.open - 1) : a && a.skip.nodeType && (e = a.skip);
      let u, c = this.needsBlock;
      if (Xl.hasOwnProperty(s))
        o.content.length && o.content[0].isInline && this.open && (this.open--, o = this.top), u = !0, o.type || (this.needsBlock = !0);
      else if (!e.firstChild) {
        this.leafFallback(e, t);
        break e;
      }
      let d = a && a.skip ? t : this.readStyles(e, t);
      d && this.addAll(e, d), u && this.sync(o), this.needsBlock = c;
    } else {
      let u = this.readStyles(e, t);
      u && this.addElementByRule(e, a, u, a.consuming === !1 ? l : void 0);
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
          for (let l = void 0; ; ) {
            let a = this.parser.matchStyle(o, s, this, l);
            if (!a)
              break;
            if (a.ignore)
              return null;
            if (a.clearMark ? t = t.filter((u) => !a.clearMark(u)) : t = t.concat(this.parser.schema.marks[a.mark].create(a.attrs)), a.consuming === !1)
              l = a;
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
        let a = this.enter(s, t.attrs || null, r, t.preserveWhitespace);
        a && (o = !0, r = a);
      }
    else {
      let a = this.parser.schema.marks[t.mark];
      r = r.concat(a.create(t.attrs));
    }
    let l = this.top;
    if (s && s.isLeaf)
      this.findInside(e);
    else if (i)
      this.addElement(e, r, i);
    else if (t.getContent)
      this.findInside(e), t.getContent(e, this.parser.schema).forEach((a) => this.insertNode(a, r, !1));
    else {
      let a = e;
      typeof t.contentElement == "string" ? a = e.querySelector(t.contentElement) : typeof t.contentElement == "function" ? a = t.contentElement(e) : t.contentElement && (a = t.contentElement), this.findAround(e, a, !0), this.addAll(a, r), this.findAround(e, a, !1);
    }
    o && this.sync(l) && this.open--;
  }
  // Add all child nodes between `startIndex` and `endIndex` (or the
  // whole node, if not given). If `sync` is passed, use it to
  // synchronize after every block element.
  addAll(e, t, r, i) {
    let o = r || 0;
    for (let s = r ? e.childNodes[r] : e.firstChild, l = i == null ? null : e.childNodes[i]; s != l; s = s.nextSibling, ++o)
      this.findAtPoint(e, o), this.addDOM(s, t);
    this.findAtPoint(e, o);
  }
  // Try to find a way to fit the given node type into the current
  // context. May add intermediate wrappers and/or leave non-solid
  // nodes that we're in.
  findPlace(e, t, r) {
    let i, o;
    for (let s = this.open, l = 0; s >= 0; s--) {
      let a = this.nodes[s], u = a.findWrapping(e);
      if (u && (!i || i.length > u.length + l) && (i = u, o = a, !u.length))
        break;
      if (a.solid) {
        if (r)
          break;
        l += 2;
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
      let s = ut.none;
      for (let l of i.concat(e.marks))
        (o.type ? o.type.allowsMarkType(l.type) : ys(l.type, e.type)) && (s = l.addToSet(s));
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
    let l = ps(e, o, s.options);
    s.options & Er && s.content.length == 0 && (l |= Er);
    let a = ut.none;
    return r = r.filter((u) => (s.type ? s.type.allowsMarkType(u.type) : ys(u.type, e)) ? (a = u.addToSet(a), !1) : !0), this.nodes.push(new ti(e, t, a, i, null, l)), this.open++, r;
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
      this.localPreserveWS && (this.nodes[t].options |= zr);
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
    let t = e.split("/"), r = this.options.context, i = !this.isOpen && (!r || r.parent.type == this.nodes[0].type), o = -(r ? r.depth + 1 : 0) + (i ? 0 : 1), s = (l, a) => {
      for (; l >= 0; l--) {
        let u = t[l];
        if (u == "") {
          if (l == t.length - 1 || l == 0)
            continue;
          for (; a >= o; a--)
            if (s(l - 1, a))
              return !0;
          return !1;
        } else {
          let c = a > 0 || a == 0 && i ? this.nodes[a].type : r && a >= o ? r.node(a - o).type : null;
          if (!c || c.name != u && !c.isInGroup(u))
            return !1;
          a--;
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
function Od(n) {
  for (let e = n.firstChild, t = null; e; e = e.nextSibling) {
    let r = e.nodeType == 1 ? e.nodeName.toLowerCase() : null;
    r && Zl.hasOwnProperty(r) && t ? (t.appendChild(e), e = t) : r == "li" ? t = e : r && (t = null);
  }
}
function Fd(n, e) {
  return (n.matches || n.msMatchesSelector || n.webkitMatchesSelector || n.mozMatchesSelector).call(n, e);
}
function gs(n) {
  let e = {};
  for (let t in n)
    e[t] = n[t];
  return e;
}
function ys(n, e) {
  let t = e.schema.nodes;
  for (let r in t) {
    let i = t[r];
    if (!i.allowsMarkType(n))
      continue;
    let o = [], s = (l) => {
      o.push(l);
      for (let a = 0; a < l.edgeCount; a++) {
        let { type: u, next: c } = l.edge(a);
        if (u == e || o.indexOf(c) < 0 && s(c))
          return !0;
      }
    };
    if (s(i.contentMatch))
      return !0;
  }
}
const Ql = 65535, ea = Math.pow(2, 16);
function Bd(n, e) {
  return n + e * ea;
}
function bs(n) {
  return n & Ql;
}
function _d(n) {
  return (n - (n & Ql)) / ea;
}
const ta = 1, na = 2, li = 4, ra = 8;
class lo {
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
    return (this.delInfo & ra) > 0;
  }
  /**
  Tells you whether the token before the mapped position was deleted.
  */
  get deletedBefore() {
    return (this.delInfo & (ta | li)) > 0;
  }
  /**
  True when the token after the mapped position was deleted.
  */
  get deletedAfter() {
    return (this.delInfo & (na | li)) > 0;
  }
  /**
  Tells whether any of the steps mapped through deletes across the
  position (including both the token before and after the
  position).
  */
  get deletedAcross() {
    return (this.delInfo & li) > 0;
  }
}
class Gt {
  /**
  Create a position map. The modifications to the document are
  represented as an array of numbers, in which each group of three
  represents a modified chunk as `[start, oldSize, newSize]`.
  */
  constructor(e, t = !1) {
    if (this.ranges = e, this.inverted = t, !e.length && Gt.empty)
      return Gt.empty;
  }
  /**
  @internal
  */
  recover(e) {
    let t = 0, r = bs(e);
    if (!this.inverted)
      for (let i = 0; i < r; i++)
        t += this.ranges[i * 3 + 2] - this.ranges[i * 3 + 1];
    return this.ranges[r * 3] + t + _d(e);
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
    for (let l = 0; l < this.ranges.length; l += 3) {
      let a = this.ranges[l] - (this.inverted ? i : 0);
      if (a > e)
        break;
      let u = this.ranges[l + o], c = this.ranges[l + s], d = a + u;
      if (e <= d) {
        let f = u ? e == a ? -1 : e == d ? 1 : t : t, h = a + i + (f < 0 ? 0 : c);
        if (r)
          return h;
        let m = e == (t < 0 ? a : d) ? null : Bd(l / 3, e - a), g = e == a ? na : e == d ? ta : li;
        return (t < 0 ? e != a : e != d) && (g |= ra), new lo(h, g, m);
      }
      i += c - u;
    }
    return r ? e + i : new lo(e + i, 0, null);
  }
  /**
  @internal
  */
  touches(e, t) {
    let r = 0, i = bs(t), o = this.inverted ? 2 : 1, s = this.inverted ? 1 : 2;
    for (let l = 0; l < this.ranges.length; l += 3) {
      let a = this.ranges[l] - (this.inverted ? r : 0);
      if (a > e)
        break;
      let u = this.ranges[l + o], c = a + u;
      if (e <= c && l == i * 3)
        return !0;
      r += this.ranges[l + s] - u;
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
      let s = this.ranges[i], l = s - (this.inverted ? o : 0), a = s + (this.inverted ? 0 : o), u = this.ranges[i + t], c = this.ranges[i + r];
      e(l, l + u, a, a + c), o += c - u;
    }
  }
  /**
  Create an inverted version of this map. The result can be used to
  map positions in the post-step document to the pre-step document.
  */
  invert() {
    return new Gt(this.ranges, !this.inverted);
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
    return e == 0 ? Gt.empty : new Gt(e < 0 ? [0, -e, 0] : [0, 0, e]);
  }
}
Gt.empty = new Gt([]);
class ki {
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
    return new ki(this._maps, this.mirror, e, t);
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
    let e = new ki();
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
      let s = this._maps[o], l = s.mapResult(e, t);
      if (l.recover != null) {
        let a = this.getMirror(o);
        if (a != null && a > o && a < this.to) {
          o = a, e = this._maps[a].recover(l.recover);
          continue;
        }
      }
      i |= l.delInfo, e = l.pos;
    }
    return r ? e : new lo(e, i, null);
  }
}
const Wi = /* @__PURE__ */ Object.create(null);
class Ot {
  /**
  Get the step map that represents the changes made by this step,
  and which can be used to transform between positions in the old
  and the new document.
  */
  getMap() {
    return Gt.empty;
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
    let r = Wi[t.stepType];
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
    if (e in Wi)
      throw new RangeError("Duplicate use of step JSON ID " + e);
    return Wi[e] = t, t.prototype.jsonID = e, t;
  }
}
class Tt {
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
    return new Tt(e, null);
  }
  /**
  Create a failed step result.
  */
  static fail(e) {
    return new Tt(null, e);
  }
  /**
  Call [`Node.replace`](https://prosemirror.net/docs/ref/#model.Node.replace) with the given
  arguments. Create a successful result if it succeeds, and a
  failed one if it throws a `ReplaceError`.
  */
  static fromReplace(e, t, r, i) {
    try {
      return Tt.ok(e.replace(t, r, i));
    } catch (o) {
      if (o instanceof $r)
        return Tt.fail(o.message);
      throw o;
    }
  }
}
function Do(n, e, t) {
  let r = [];
  for (let i = 0; i < n.childCount; i++) {
    let o = n.child(i);
    o.content.size && (o = o.copy(Do(o.content, e, o))), o.isInline && (o = e(o, t, i)), r.push(o);
  }
  return Z.fromArray(r);
}
class Nn extends Ot {
  /**
  Create a mark step.
  */
  constructor(e, t, r) {
    super(), this.from = e, this.to = t, this.mark = r;
  }
  apply(e) {
    let t = e.slice(this.from, this.to), r = e.resolve(this.from), i = r.node(r.sharedDepth(this.to)), o = new ye(Do(t.content, (s, l) => !s.isAtom || !l.type.allowsMarkType(this.mark.type) ? s : s.mark(this.mark.addToSet(s.marks)), i), t.openStart, t.openEnd);
    return Tt.fromReplace(e, this.from, this.to, o);
  }
  invert() {
    return new sn(this.from, this.to, this.mark);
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
    return new Nn(t.from, t.to, e.markFromJSON(t.mark));
  }
}
Ot.jsonID("addMark", Nn);
class sn extends Ot {
  /**
  Create a mark-removing step.
  */
  constructor(e, t, r) {
    super(), this.from = e, this.to = t, this.mark = r;
  }
  apply(e) {
    let t = e.slice(this.from, this.to), r = new ye(Do(t.content, (i) => i.mark(this.mark.removeFromSet(i.marks)), e), t.openStart, t.openEnd);
    return Tt.fromReplace(e, this.from, this.to, r);
  }
  invert() {
    return new Nn(this.from, this.to, this.mark);
  }
  map(e) {
    let t = e.mapResult(this.from, 1), r = e.mapResult(this.to, -1);
    return t.deleted && r.deleted || t.pos >= r.pos ? null : new sn(t.pos, r.pos, this.mark);
  }
  merge(e) {
    return e instanceof sn && e.mark.eq(this.mark) && this.from <= e.to && this.to >= e.from ? new sn(Math.min(this.from, e.from), Math.max(this.to, e.to), this.mark) : null;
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
    return new sn(t.from, t.to, e.markFromJSON(t.mark));
  }
}
Ot.jsonID("removeMark", sn);
class Tn extends Ot {
  /**
  Create a node mark step.
  */
  constructor(e, t) {
    super(), this.pos = e, this.mark = t;
  }
  apply(e) {
    let t = e.nodeAt(this.pos);
    if (!t)
      return Tt.fail("No node at mark step's position");
    let r = t.type.create(t.attrs, null, this.mark.addToSet(t.marks));
    return Tt.fromReplace(e, this.pos, this.pos + 1, new ye(Z.from(r), 0, t.isLeaf ? 0 : 1));
  }
  invert(e) {
    let t = e.nodeAt(this.pos);
    if (t) {
      let r = this.mark.addToSet(t.marks);
      if (r.length == t.marks.length) {
        for (let i = 0; i < t.marks.length; i++)
          if (!t.marks[i].isInSet(r))
            return new Tn(this.pos, t.marks[i]);
        return new Tn(this.pos, this.mark);
      }
    }
    return new _n(this.pos, this.mark);
  }
  map(e) {
    let t = e.mapResult(this.pos, 1);
    return t.deletedAfter ? null : new Tn(t.pos, this.mark);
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
    return new Tn(t.pos, e.markFromJSON(t.mark));
  }
}
Ot.jsonID("addNodeMark", Tn);
class _n extends Ot {
  /**
  Create a mark-removing step.
  */
  constructor(e, t) {
    super(), this.pos = e, this.mark = t;
  }
  apply(e) {
    let t = e.nodeAt(this.pos);
    if (!t)
      return Tt.fail("No node at mark step's position");
    let r = t.type.create(t.attrs, null, this.mark.removeFromSet(t.marks));
    return Tt.fromReplace(e, this.pos, this.pos + 1, new ye(Z.from(r), 0, t.isLeaf ? 0 : 1));
  }
  invert(e) {
    let t = e.nodeAt(this.pos);
    return !t || !this.mark.isInSet(t.marks) ? this : new Tn(this.pos, this.mark);
  }
  map(e) {
    let t = e.mapResult(this.pos, 1);
    return t.deletedAfter ? null : new _n(t.pos, this.mark);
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
    return new _n(t.pos, e.markFromJSON(t.mark));
  }
}
Ot.jsonID("removeNodeMark", _n);
class Nt extends Ot {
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
    return this.structure && ao(e, this.from, this.to) ? Tt.fail("Structure replace would overwrite content") : Tt.fromReplace(e, this.from, this.to, this.slice);
  }
  getMap() {
    return new Gt([this.from, this.to - this.from, this.slice.size]);
  }
  invert(e) {
    return new Nt(this.from, this.from + this.slice.size, e.slice(this.from, this.to));
  }
  map(e) {
    let t = e.mapResult(this.to, -1), r = this.from == this.to && Nt.MAP_BIAS < 0 ? t : e.mapResult(this.from, 1);
    return r.deletedAcross && t.deletedAcross ? null : new Nt(r.pos, Math.max(r.pos, t.pos), this.slice, this.structure);
  }
  merge(e) {
    if (!(e instanceof Nt) || e.structure || this.structure)
      return null;
    if (this.from + this.slice.size == e.from && !this.slice.openEnd && !e.slice.openStart) {
      let t = this.slice.size + e.slice.size == 0 ? ye.empty : new ye(this.slice.content.append(e.slice.content), this.slice.openStart, e.slice.openEnd);
      return new Nt(this.from, this.to + (e.to - e.from), t, this.structure);
    } else if (e.to == this.from && !this.slice.openStart && !e.slice.openEnd) {
      let t = this.slice.size + e.slice.size == 0 ? ye.empty : new ye(e.slice.content.append(this.slice.content), e.slice.openStart, this.slice.openEnd);
      return new Nt(e.from, this.to, t, this.structure);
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
    return new Nt(t.from, t.to, ye.fromJSON(e, t.slice), !!t.structure);
  }
}
Nt.MAP_BIAS = 1;
Ot.jsonID("replace", Nt);
class It extends Ot {
  /**
  Create a replace-around step with the given range and gap.
  `insert` should be the point in the slice into which the content
  of the gap should be moved. `structure` has the same meaning as
  it has in the [`ReplaceStep`](https://prosemirror.net/docs/ref/#transform.ReplaceStep) class.
  */
  constructor(e, t, r, i, o, s, l = !1) {
    super(), this.from = e, this.to = t, this.gapFrom = r, this.gapTo = i, this.slice = o, this.insert = s, this.structure = l;
  }
  apply(e) {
    if (this.structure && (ao(e, this.from, this.gapFrom) || ao(e, this.gapTo, this.to)))
      return Tt.fail("Structure gap-replace would overwrite content");
    let t = e.slice(this.gapFrom, this.gapTo);
    if (t.openStart || t.openEnd)
      return Tt.fail("Gap is not a flat range");
    let r = this.slice.insertAt(this.insert, t.content);
    return r ? Tt.fromReplace(e, this.from, this.to, r) : Tt.fail("Content does not fit in gap");
  }
  getMap() {
    return new Gt([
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
    return new It(this.from, this.from + this.slice.size + t, this.from + this.insert, this.from + this.insert + t, e.slice(this.from, this.to).removeBetween(this.gapFrom - this.from, this.gapTo - this.from), this.gapFrom - this.from, this.structure);
  }
  map(e) {
    let t = e.mapResult(this.from, 1), r = e.mapResult(this.to, -1), i = this.from == this.gapFrom ? t.pos : e.map(this.gapFrom, -1), o = this.to == this.gapTo ? r.pos : e.map(this.gapTo, 1);
    return t.deletedAcross && r.deletedAcross || i < t.pos || o > r.pos ? null : new It(t.pos, r.pos, i, o, this.slice, this.insert, this.structure);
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
    return new It(t.from, t.to, t.gapFrom, t.gapTo, ye.fromJSON(e, t.slice), t.insert, !!t.structure);
  }
}
Ot.jsonID("replaceAround", It);
function ao(n, e, t) {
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
function Hd(n, e, t, r) {
  let i = [], o = [], s, l;
  n.doc.nodesBetween(e, t, (a, u, c) => {
    if (!a.isInline)
      return;
    let d = a.marks;
    if (!r.isInSet(d) && c.type.allowsMarkType(r.type)) {
      let f = Math.max(u, e), h = Math.min(u + a.nodeSize, t), m = r.addToSet(d);
      for (let g = 0; g < d.length; g++)
        d[g].isInSet(m) || (s && s.to == f && s.mark.eq(d[g]) ? s.to = h : i.push(s = new sn(f, h, d[g])));
      l && l.to == f ? l.to = h : o.push(l = new Nn(f, h, r));
    }
  }), i.forEach((a) => n.step(a)), o.forEach((a) => n.step(a));
}
function Kd(n, e, t, r) {
  let i = [], o = 0;
  n.doc.nodesBetween(e, t, (s, l) => {
    if (!s.isInline)
      return;
    o++;
    let a = null;
    if (r instanceof Li) {
      let u = s.marks, c;
      for (; c = r.isInSet(u); )
        (a || (a = [])).push(c), u = c.removeFromSet(u);
    } else r ? r.isInSet(s.marks) && (a = [r]) : a = s.marks;
    if (a && a.length) {
      let u = Math.min(l + s.nodeSize, t);
      for (let c = 0; c < a.length; c++) {
        let d = a[c], f;
        for (let h = 0; h < i.length; h++) {
          let m = i[h];
          m.step == o - 1 && d.eq(i[h].style) && (f = m);
        }
        f ? (f.to = u, f.step = o) : i.push({ style: d, from: Math.max(l, e), to: u, step: o });
      }
    }
  }), i.forEach((s) => n.step(new sn(s.from, s.to, s.style)));
}
function $o(n, e, t, r = t.contentMatch, i = !0) {
  let o = n.doc.nodeAt(e), s = [], l = e + 1;
  for (let a = 0; a < o.childCount; a++) {
    let u = o.child(a), c = l + u.nodeSize, d = r.matchType(u.type);
    if (!d)
      s.push(new Nt(l, c, ye.empty));
    else {
      r = d;
      for (let f = 0; f < u.marks.length; f++)
        t.allowsMarkType(u.marks[f].type) || n.step(new sn(l, c, u.marks[f]));
      if (i && u.isText && t.whitespace != "pre") {
        let f, h = /\r?\n|\r/g, m;
        for (; f = h.exec(u.text); )
          m || (m = new ye(Z.from(t.schema.text(" ", t.allowedMarks(u.marks))), 0, 0)), s.push(new Nt(l + f.index, l + f.index + f[0].length, m));
      }
    }
    l = c;
  }
  if (!r.validEnd) {
    let a = r.fillBefore(Z.empty, !0);
    n.replace(l, l, new ye(a, 0, 0));
  }
  for (let a = s.length - 1; a >= 0; a--)
    n.step(s[a]);
}
function jd(n, e, t) {
  return (e == 0 || n.canReplace(e, n.childCount)) && (t == n.childCount || n.canReplace(0, t));
}
function gr(n) {
  let t = n.parent.content.cutByIndex(n.startIndex, n.endIndex);
  for (let r = n.depth, i = 0, o = 0; ; --r) {
    let s = n.$from.node(r), l = n.$from.index(r) + i, a = n.$to.indexAfter(r) - o;
    if (r < n.depth && s.canReplace(l, a, t))
      return r;
    if (r == 0 || s.type.spec.isolating || !jd(s, l, a))
      break;
    l && (i = 1), a < s.childCount && (o = 1);
  }
  return null;
}
function Wd(n, e, t) {
  let { $from: r, $to: i, depth: o } = e, s = r.before(o + 1), l = i.after(o + 1), a = s, u = l, c = Z.empty, d = 0;
  for (let m = o, g = !1; m > t; m--)
    g || r.index(m) > 0 ? (g = !0, c = Z.from(r.node(m).copy(c)), d++) : a--;
  let f = Z.empty, h = 0;
  for (let m = o, g = !1; m > t; m--)
    g || i.after(m + 1) < i.end(m) ? (g = !0, f = Z.from(i.node(m).copy(f)), h++) : u++;
  n.step(new It(a, u, s, l, new ye(c.append(f), d, h), c.size - d, !0));
}
function ia(n, e, t = null, r = n) {
  let i = qd(n, e), o = i && Vd(r, e);
  return o ? i.map(vs).concat({ type: e, attrs: t }).concat(o.map(vs)) : null;
}
function vs(n) {
  return { type: n, attrs: null };
}
function qd(n, e) {
  let { parent: t, startIndex: r, endIndex: i } = n, o = t.contentMatchAt(r).findWrapping(e);
  if (!o)
    return null;
  let s = o.length ? o[0] : e;
  return t.canReplaceWith(r, i, s) ? o : null;
}
function Vd(n, e) {
  let { parent: t, startIndex: r, endIndex: i } = n, o = t.child(r), s = e.contentMatch.findWrapping(o.type);
  if (!s)
    return null;
  let a = (s.length ? s[s.length - 1] : e).contentMatch;
  for (let u = r; a && u < i; u++)
    a = a.matchType(t.child(u).type);
  return !a || !a.validEnd ? null : s;
}
function Yd(n, e, t) {
  let r = Z.empty;
  for (let s = t.length - 1; s >= 0; s--) {
    if (r.size) {
      let l = t[s].type.contentMatch.matchFragment(r);
      if (!l || !l.validEnd)
        throw new RangeError("Wrapper type given to Transform.wrap does not form valid content of its parent wrapper");
    }
    r = Z.from(t[s].type.create(t[s].attrs, r));
  }
  let i = e.start, o = e.end;
  n.step(new It(i, o, i, o, new ye(r, 0, 0), t.length, !0));
}
function Ud(n, e, t, r, i) {
  if (!r.isTextblock)
    throw new RangeError("Type given to setBlockType should be a textblock");
  let o = n.steps.length;
  n.doc.nodesBetween(e, t, (s, l) => {
    let a = typeof i == "function" ? i(s) : i;
    if (s.isTextblock && !s.hasMarkup(r, a) && Jd(n.doc, n.mapping.slice(o).map(l), r)) {
      let u = null;
      if (r.schema.linebreakReplacement) {
        let h = r.whitespace == "pre", m = !!r.contentMatch.matchType(r.schema.linebreakReplacement);
        h && !m ? u = !1 : !h && m && (u = !0);
      }
      u === !1 && sa(n, s, l, o), $o(n, n.mapping.slice(o).map(l, 1), r, void 0, u === null);
      let c = n.mapping.slice(o), d = c.map(l, 1), f = c.map(l + s.nodeSize, 1);
      return n.step(new It(d, f, d + 1, f - 1, new ye(Z.from(r.create(a, null, s.marks)), 0, 0), 1, !0)), u === !0 && oa(n, s, l, o), !1;
    }
  });
}
function oa(n, e, t, r) {
  e.forEach((i, o) => {
    if (i.isText) {
      let s, l = /\r?\n|\r/g;
      for (; s = l.exec(i.text); ) {
        let a = n.mapping.slice(r).map(t + 1 + o + s.index);
        n.replaceWith(a, a + 1, e.type.schema.linebreakReplacement.create());
      }
    }
  });
}
function sa(n, e, t, r) {
  e.forEach((i, o) => {
    if (i.type == i.type.schema.linebreakReplacement) {
      let s = n.mapping.slice(r).map(t + 1 + o);
      n.replaceWith(s, s + 1, e.type.schema.text(`
`));
    }
  });
}
function Jd(n, e, t) {
  let r = n.resolve(e), i = r.index();
  return r.parent.canReplaceWith(i, i + 1, t);
}
function Gd(n, e, t, r, i) {
  let o = n.doc.nodeAt(e);
  if (!o)
    throw new RangeError("No node at given position");
  t || (t = o.type);
  let s = t.create(r, null, i || o.marks);
  if (o.isLeaf)
    return n.replaceWith(e, e + o.nodeSize, s);
  if (!t.validContent(o.content))
    throw new RangeError("Invalid content for node type " + t.name);
  n.step(new It(e, e + o.nodeSize, e + 1, e + o.nodeSize - 1, new ye(Z.from(s), 0, 0), 1, !0));
}
function yn(n, e, t = 1, r) {
  let i = n.resolve(e), o = i.depth - t, s = r && r[r.length - 1] || i.parent;
  if (o < 0 || i.parent.type.spec.isolating || !i.parent.canReplace(i.index(), i.parent.childCount) || !s.type.validContent(i.parent.content.cutByIndex(i.index(), i.parent.childCount)))
    return !1;
  for (let u = i.depth - 1, c = t - 2; u > o; u--, c--) {
    let d = i.node(u), f = i.index(u);
    if (d.type.spec.isolating)
      return !1;
    let h = d.content.cutByIndex(f, d.childCount), m = r && r[c + 1];
    m && (h = h.replaceChild(0, m.type.create(m.attrs)));
    let g = r && r[c] || d;
    if (!d.canReplace(f + 1, d.childCount) || !g.type.validContent(h))
      return !1;
  }
  let l = i.indexAfter(o), a = r && r[0];
  return i.node(o).canReplaceWith(l, l, a ? a.type : i.node(o + 1).type);
}
function Xd(n, e, t = 1, r) {
  let i = n.doc.resolve(e), o = Z.empty, s = Z.empty;
  for (let l = i.depth, a = i.depth - t, u = t - 1; l > a; l--, u--) {
    o = Z.from(i.node(l).copy(o));
    let c = r && r[u];
    s = Z.from(c ? c.type.create(c.attrs, s) : i.node(l).copy(s));
  }
  n.step(new Nt(e, e, new ye(o.append(s), t, t), !0));
}
function Kn(n, e) {
  let t = n.resolve(e), r = t.index();
  return la(t.nodeBefore, t.nodeAfter) && t.parent.canReplace(r, r + 1);
}
function Zd(n, e) {
  e.content.size || n.type.compatibleContent(e.type);
  let t = n.contentMatchAt(n.childCount), { linebreakReplacement: r } = n.type.schema;
  for (let i = 0; i < e.childCount; i++) {
    let o = e.child(i), s = o.type == r ? n.type.schema.nodes.text : o.type;
    if (t = t.matchType(s), !t || !n.type.allowsMarks(o.marks))
      return !1;
  }
  return t.validEnd;
}
function la(n, e) {
  return !!(n && e && !n.isLeaf && Zd(n, e));
}
function zi(n, e, t = -1) {
  let r = n.resolve(e);
  for (let i = r.depth; ; i--) {
    let o, s, l = r.index(i);
    if (i == r.depth ? (o = r.nodeBefore, s = r.nodeAfter) : t > 0 ? (o = r.node(i + 1), l++, s = r.node(i).maybeChild(l)) : (o = r.node(i).maybeChild(l - 1), s = r.node(i + 1)), o && !o.isTextblock && la(o, s) && r.node(i).canReplace(l, l + 1))
      return e;
    if (i == 0)
      break;
    e = t < 0 ? r.before(i) : r.after(i);
  }
}
function Qd(n, e, t) {
  let r = null, { linebreakReplacement: i } = n.doc.type.schema, o = n.doc.resolve(e - t), s = o.node().type;
  if (i && s.inlineContent) {
    let c = s.whitespace == "pre", d = !!s.contentMatch.matchType(i);
    c && !d ? r = !1 : !c && d && (r = !0);
  }
  let l = n.steps.length;
  if (r === !1) {
    let c = n.doc.resolve(e + t);
    sa(n, c.node(), c.before(), l);
  }
  s.inlineContent && $o(n, e + t - 1, s, o.node().contentMatchAt(o.index()), r == null);
  let a = n.mapping.slice(l), u = a.map(e - t);
  if (n.step(new Nt(u, a.map(e + t, -1), ye.empty, !0)), r === !0) {
    let c = n.doc.resolve(u);
    oa(n, c.node(), c.before(), n.steps.length);
  }
  return n;
}
function ef(n, e, t) {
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
function Pi(n, e, t = e, r = ye.empty) {
  if (e == t && !r.size)
    return null;
  let i = n.resolve(e), o = n.resolve(t);
  return aa(i, o, r) ? new Nt(e, t, r) : new tf(i, o, r).fit();
}
function aa(n, e, t) {
  return !t.openStart && !t.openEnd && n.start() == e.start() && n.parent.canReplace(n.index(), e.index(), t.content);
}
class tf {
  constructor(e, t, r) {
    this.$from = e, this.$to = t, this.unplaced = r, this.frontier = [], this.placed = Z.empty;
    for (let i = 0; i <= e.depth; i++) {
      let o = e.node(i);
      this.frontier.push({
        type: o.type,
        match: o.contentMatchAt(e.indexAfter(i))
      });
    }
    for (let i = e.depth; i > 0; i--)
      this.placed = Z.from(e.node(i).copy(this.placed));
  }
  get depth() {
    return this.frontier.length - 1;
  }
  fit() {
    for (; this.unplaced.size; ) {
      let u = this.findFittable();
      u ? this.placeNodes(u) : this.openMore() || this.dropNode();
    }
    let e = this.mustMoveInline(), t = this.placed.size - this.depth - this.$from.depth, r = this.$from, i = this.close(e < 0 ? this.$to : r.doc.resolve(e));
    if (!i)
      return null;
    let o = this.placed, s = r.depth, l = i.depth;
    for (; s && l && o.childCount == 1; )
      o = o.firstChild.content, s--, l--;
    let a = new ye(o, s, l);
    return e > -1 ? new It(r.pos, e, this.$to.pos, this.$to.end(), a, t) : a.size || r.pos != this.$to.pos ? new Nt(r.pos, i.pos, a) : null;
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
        r ? (o = qi(this.unplaced.content, r - 1).firstChild, i = o.content) : i = this.unplaced.content;
        let s = i.firstChild;
        for (let l = this.depth; l >= 0; l--) {
          let { type: a, match: u } = this.frontier[l], c, d = null;
          if (t == 1 && (s ? u.matchType(s.type) || (d = u.fillBefore(Z.from(s), !1)) : o && a.compatibleContent(o.type)))
            return { sliceDepth: r, frontierDepth: l, parent: o, inject: d };
          if (t == 2 && s && (c = u.findWrapping(s.type)))
            return { sliceDepth: r, frontierDepth: l, parent: o, wrap: c };
          if (o && u.matchType(o.type))
            break;
        }
      }
  }
  openMore() {
    let { content: e, openStart: t, openEnd: r } = this.unplaced, i = qi(e, t);
    return !i.childCount || i.firstChild.isLeaf ? !1 : (this.unplaced = new ye(e, t + 1, Math.max(r, i.size + t >= e.size - r ? t + 1 : 0)), !0);
  }
  dropNode() {
    let { content: e, openStart: t, openEnd: r } = this.unplaced, i = qi(e, t);
    if (i.childCount <= 1 && t > 0) {
      let o = e.size - t <= t + i.size;
      this.unplaced = new ye(Sr(e, t - 1, 1), t - 1, o ? t - 1 : r);
    } else
      this.unplaced = new ye(Sr(e, t, 1), t, r);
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
    let s = this.unplaced, l = r ? r.content : s.content, a = s.openStart - e, u = 0, c = [], { match: d, type: f } = this.frontier[t];
    if (i) {
      for (let g = 0; g < i.childCount; g++)
        c.push(i.child(g));
      d = d.matchFragment(i);
    }
    let h = l.size + e - (s.content.size - s.openEnd);
    for (; u < l.childCount; ) {
      let g = l.child(u), v = d.matchType(g.type);
      if (!v)
        break;
      u++, (u > 1 || a == 0 || g.content.size) && (d = v, c.push(ca(g.mark(f.allowedMarks(g.marks)), u == 1 ? a : 0, u == l.childCount ? h : -1)));
    }
    let m = u == l.childCount;
    m || (h = -1), this.placed = Cr(this.placed, t, Z.from(c)), this.frontier[t].match = d, m && h < 0 && r && r.type == this.frontier[this.depth].type && this.frontier.length > 1 && this.closeFrontierNode();
    for (let g = 0, v = l; g < h; g++) {
      let y = v.lastChild;
      this.frontier.push({ type: y.type, match: y.contentMatchAt(y.childCount) }), v = y.content;
    }
    this.unplaced = m ? e == 0 ? ye.empty : new ye(Sr(s.content, e - 1, 1), e - 1, h < 0 ? s.openEnd : e - 1) : new ye(Sr(s.content, e, u), s.openStart, s.openEnd);
  }
  mustMoveInline() {
    if (!this.$to.parent.isTextblock)
      return -1;
    let e = this.frontier[this.depth], t;
    if (!e.type.isTextblock || !Vi(this.$to, this.$to.depth, e.type, e.match, !1) || this.$to.depth == this.depth && (t = this.findCloseLevel(this.$to)) && t.depth == this.depth)
      return -1;
    let { depth: r } = this.$to, i = this.$to.after(r);
    for (; r > 1 && i == this.$to.end(--r); )
      ++i;
    return i;
  }
  findCloseLevel(e) {
    e: for (let t = Math.min(this.depth, e.depth); t >= 0; t--) {
      let { match: r, type: i } = this.frontier[t], o = t < e.depth && e.end(t + 1) == e.pos + (e.depth - (t + 1)), s = Vi(e, t, i, r, o);
      if (s) {
        for (let l = t - 1; l >= 0; l--) {
          let { match: a, type: u } = this.frontier[l], c = Vi(e, l, u, a, !0);
          if (!c || c.childCount)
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
    t.fit.childCount && (this.placed = Cr(this.placed, t.depth, t.fit)), e = t.move;
    for (let r = t.depth + 1; r <= e.depth; r++) {
      let i = e.node(r), o = i.type.contentMatch.fillBefore(i.content, !0, e.index(r));
      this.openFrontierNode(i.type, i.attrs, o);
    }
    return e;
  }
  openFrontierNode(e, t = null, r) {
    let i = this.frontier[this.depth];
    i.match = i.match.matchType(e), this.placed = Cr(this.placed, this.depth, Z.from(e.create(t, r))), this.frontier.push({ type: e, match: e.contentMatch });
  }
  closeFrontierNode() {
    let t = this.frontier.pop().match.fillBefore(Z.empty, !0);
    t.childCount && (this.placed = Cr(this.placed, this.frontier.length, t));
  }
}
function Sr(n, e, t) {
  return e == 0 ? n.cutByIndex(t, n.childCount) : n.replaceChild(0, n.firstChild.copy(Sr(n.firstChild.content, e - 1, t)));
}
function Cr(n, e, t) {
  return e == 0 ? n.append(t) : n.replaceChild(n.childCount - 1, n.lastChild.copy(Cr(n.lastChild.content, e - 1, t)));
}
function qi(n, e) {
  for (let t = 0; t < e; t++)
    n = n.firstChild.content;
  return n;
}
function ca(n, e, t) {
  if (e <= 0)
    return n;
  let r = n.content;
  return e > 1 && (r = r.replaceChild(0, ca(r.firstChild, e - 1, r.childCount == 1 ? t - 1 : 0))), e > 0 && (r = n.type.contentMatch.fillBefore(r).append(r), t <= 0 && (r = r.append(n.type.contentMatch.matchFragment(r).fillBefore(Z.empty, !0)))), n.copy(r);
}
function Vi(n, e, t, r, i) {
  let o = n.node(e), s = i ? n.indexAfter(e) : n.index(e);
  if (s == o.childCount && !t.compatibleContent(o.type))
    return null;
  let l = r.fillBefore(o.content, !0, s);
  return l && !nf(t, o.content, s) ? l : null;
}
function nf(n, e, t) {
  for (let r = t; r < e.childCount; r++)
    if (!n.allowsMarks(e.child(r).marks))
      return !0;
  return !1;
}
function rf(n) {
  return n.spec.defining || n.spec.definingForContent;
}
function of(n, e, t, r) {
  if (!r.size)
    return n.deleteRange(e, t);
  let i = n.doc.resolve(e), o = n.doc.resolve(t);
  if (aa(i, o, r))
    return n.step(new Nt(e, t, r));
  let s = da(i, o);
  s[s.length - 1] == 0 && s.pop();
  let l = -(i.depth + 1);
  s.unshift(l);
  for (let f = i.depth, h = i.pos - 1; f > 0; f--, h--) {
    let m = i.node(f).type.spec;
    if (m.defining || m.definingAsContext || m.isolating)
      break;
    s.indexOf(f) > -1 ? l = f : i.before(f) == h && s.splice(1, 0, -f);
  }
  let a = s.indexOf(l), u = [], c = r.openStart;
  for (let f = r.content, h = 0; ; h++) {
    let m = f.firstChild;
    if (u.push(m), h == r.openStart)
      break;
    f = m.content;
  }
  for (let f = c - 1; f >= 0; f--) {
    let h = u[f], m = rf(h.type);
    if (m && !h.sameMarkup(i.node(Math.abs(l) - 1)))
      c = f;
    else if (m || !h.type.isTextblock)
      break;
  }
  for (let f = r.openStart; f >= 0; f--) {
    let h = (f + c + 1) % (r.openStart + 1), m = u[h];
    if (m)
      for (let g = 0; g < s.length; g++) {
        let v = s[(g + a) % s.length], y = !0;
        v < 0 && (y = !1, v = -v);
        let x = i.node(v - 1), C = i.index(v - 1);
        if (x.canReplaceWith(C, C, m.type, m.marks))
          return n.replace(i.before(v), y ? o.after(v) : t, new ye(ua(r.content, 0, r.openStart, h), h, r.openEnd));
      }
  }
  let d = n.steps.length;
  for (let f = s.length - 1; f >= 0 && (n.replace(e, t, r), !(n.steps.length > d)); f--) {
    let h = s[f];
    h < 0 || (e = i.before(h), t = o.after(h));
  }
}
function ua(n, e, t, r, i) {
  if (e < t) {
    let o = n.firstChild;
    n = n.replaceChild(0, o.copy(ua(o.content, e + 1, t, r, o)));
  }
  if (e > r) {
    let o = i.contentMatchAt(0), s = o.fillBefore(n).append(n);
    n = s.append(o.matchFragment(s).fillBefore(Z.empty, !0));
  }
  return n;
}
function sf(n, e, t, r) {
  if (!r.isInline && e == t && n.doc.resolve(e).parent.content.size) {
    let i = ef(n.doc, e, r.type);
    i != null && (e = t = i);
  }
  n.replaceRange(e, t, new ye(Z.from(r), 0, 0));
}
function lf(n, e, t) {
  let r = n.doc.resolve(e), i = n.doc.resolve(t);
  if (r.parent.isTextblock && i.parent.isTextblock && r.start() != i.start() && r.parentOffset == 0 && i.parentOffset == 0) {
    let s = r.sharedDepth(t), l = !1;
    for (let a = r.depth; a > s; a--)
      r.node(a).type.spec.isolating && (l = !0);
    for (let a = i.depth; a > s; a--)
      i.node(a).type.spec.isolating && (l = !0);
    if (!l) {
      for (let a = r.depth; a > 0 && e == r.start(a); a--)
        e = r.before(a);
      for (let a = i.depth; a > 0 && t == i.start(a); a--)
        t = i.before(a);
      r = n.doc.resolve(e), i = n.doc.resolve(t);
    }
  }
  let o = da(r, i);
  for (let s = 0; s < o.length; s++) {
    let l = o[s], a = s == o.length - 1;
    if (a && l == 0 || r.node(l).type.contentMatch.validEnd)
      return n.delete(r.start(l), i.end(l));
    if (l > 0 && (a || r.node(l - 1).canReplace(r.index(l - 1), i.indexAfter(l - 1))))
      return n.delete(r.before(l), i.after(l));
  }
  for (let s = 1; s <= r.depth && s <= i.depth; s++)
    if (e - r.start(s) == r.depth - s && t > r.end(s) && i.end(s) - t != i.depth - s && r.start(s - 1) == i.start(s - 1) && r.node(s - 1).canReplace(r.index(s - 1), i.index(s - 1)))
      return n.delete(r.before(s), t);
  n.delete(e, t);
}
function da(n, e) {
  let t = [], r = Math.min(n.depth, e.depth);
  for (let i = r; i >= 0; i--) {
    let o = n.start(i);
    if (o < n.pos - (n.depth - i) || e.end(i) > e.pos + (e.depth - i) || n.node(i).type.spec.isolating || e.node(i).type.spec.isolating)
      break;
    (o == e.start(i) || i == n.depth && i == e.depth && n.parent.inlineContent && e.parent.inlineContent && i && e.start(i - 1) == o - 1) && t.push(i);
  }
  return t;
}
class rr extends Ot {
  /**
  Construct an attribute step.
  */
  constructor(e, t, r) {
    super(), this.pos = e, this.attr = t, this.value = r;
  }
  apply(e) {
    let t = e.nodeAt(this.pos);
    if (!t)
      return Tt.fail("No node at attribute step's position");
    let r = /* @__PURE__ */ Object.create(null);
    for (let o in t.attrs)
      r[o] = t.attrs[o];
    r[this.attr] = this.value;
    let i = t.type.create(r, null, t.marks);
    return Tt.fromReplace(e, this.pos, this.pos + 1, new ye(Z.from(i), 0, t.isLeaf ? 0 : 1));
  }
  getMap() {
    return Gt.empty;
  }
  invert(e) {
    return new rr(this.pos, this.attr, e.nodeAt(this.pos).attrs[this.attr]);
  }
  map(e) {
    let t = e.mapResult(this.pos, 1);
    return t.deletedAfter ? null : new rr(t.pos, this.attr, this.value);
  }
  toJSON() {
    return { stepType: "attr", pos: this.pos, attr: this.attr, value: this.value };
  }
  static fromJSON(e, t) {
    if (typeof t.pos != "number" || typeof t.attr != "string")
      throw new RangeError("Invalid input for AttrStep.fromJSON");
    return new rr(t.pos, t.attr, t.value);
  }
}
Ot.jsonID("attr", rr);
class Pr extends Ot {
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
    return Tt.ok(r);
  }
  getMap() {
    return Gt.empty;
  }
  invert(e) {
    return new Pr(this.attr, e.attrs[this.attr]);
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
    return new Pr(t.attr, t.value);
  }
}
Ot.jsonID("docAttr", Pr);
let lr = class extends Error {
};
lr = function n(e) {
  let t = Error.call(this, e);
  return t.__proto__ = n.prototype, t;
};
lr.prototype = Object.create(Error.prototype);
lr.prototype.constructor = lr;
lr.prototype.name = "TransformError";
class af {
  /**
  Create a transform that starts with the given document.
  */
  constructor(e) {
    this.doc = e, this.steps = [], this.docs = [], this.mapping = new ki();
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
      throw new lr(t.failed);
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
      r && (e = i.map(e, 1), t = i.map(t, -1)), i.forEach((o, s, l, a) => {
        e = Math.min(e, l), t = Math.max(t, a);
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
  replace(e, t = e, r = ye.empty) {
    let i = Pi(this.doc, e, t, r);
    return i && this.step(i), this;
  }
  /**
  Replace the given range with the given content, which may be a
  fragment, node, or array of nodes.
  */
  replaceWith(e, t, r) {
    return this.replace(e, t, new ye(Z.from(r), 0, 0));
  }
  /**
  Delete the content between the given positions.
  */
  delete(e, t) {
    return this.replace(e, t, ye.empty);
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
    return of(this, e, t, r), this;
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
    return sf(this, e, t, r), this;
  }
  /**
  Delete the given range, expanding it to cover fully covered
  parent nodes until a valid replace is found.
  */
  deleteRange(e, t) {
    return lf(this, e, t), this;
  }
  /**
  Split the content in the given range off from its parent, if there
  is sibling content before or after it, and move it up the tree to
  the depth specified by `target`. You'll probably want to use
  [`liftTarget`](https://prosemirror.net/docs/ref/#transform.liftTarget) to compute `target`, to make
  sure the lift is valid.
  */
  lift(e, t) {
    return Wd(this, e, t), this;
  }
  /**
  Join the blocks around the given position. If depth is 2, their
  last and first siblings are also joined, and so on.
  */
  join(e, t = 1) {
    return Qd(this, e, t), this;
  }
  /**
  Wrap the given [range](https://prosemirror.net/docs/ref/#model.NodeRange) in the given set of wrappers.
  The wrappers are assumed to be valid in this position, and should
  probably be computed with [`findWrapping`](https://prosemirror.net/docs/ref/#transform.findWrapping).
  */
  wrap(e, t) {
    return Yd(this, e, t), this;
  }
  /**
  Set the type of all textblocks (partly) between `from` and `to` to
  the given node type with the given attributes.
  */
  setBlockType(e, t = e, r, i = null) {
    return Ud(this, e, t, r, i), this;
  }
  /**
  Change the type, attributes, and/or marks of the node at `pos`.
  When `type` isn't given, the existing node type is preserved,
  */
  setNodeMarkup(e, t, r = null, i) {
    return Gd(this, e, t, r, i), this;
  }
  /**
  Set a single attribute on a given node to a new value.
  The `pos` addresses the document content. Use `setDocAttribute`
  to set attributes on the document itself.
  */
  setNodeAttribute(e, t, r) {
    return this.step(new rr(e, t, r)), this;
  }
  /**
  Set a single attribute on the document to a new value.
  */
  setDocAttribute(e, t) {
    return this.step(new Pr(e, t)), this;
  }
  /**
  Add a mark to the node at position `pos`.
  */
  addNodeMark(e, t) {
    return this.step(new Tn(e, t)), this;
  }
  /**
  Remove a mark (or all marks of the given type) from the node at
  position `pos`.
  */
  removeNodeMark(e, t) {
    let r = this.doc.nodeAt(e);
    if (!r)
      throw new RangeError("No node at position " + e);
    if (t instanceof ut)
      t.isInSet(r.marks) && this.step(new _n(e, t));
    else {
      let i = r.marks, o, s = [];
      for (; o = t.isInSet(i); )
        s.push(new _n(e, o)), i = o.removeFromSet(i);
      for (let l = s.length - 1; l >= 0; l--)
        this.step(s[l]);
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
    return Xd(this, e, t, r), this;
  }
  /**
  Add the given mark to the inline content between `from` and `to`.
  */
  addMark(e, t, r) {
    return Hd(this, e, t, r), this;
  }
  /**
  Remove marks from inline nodes between `from` and `to`. When
  `mark` is a single mark, remove precisely that mark. When it is
  a mark type, remove all marks of that type. When it is null,
  remove all marks of any type.
  */
  removeMark(e, t, r) {
    return Kd(this, e, t, r), this;
  }
  /**
  Removes all marks and nodes from the content of the node at
  `pos` that don't match the given new parent node type. Accepts
  an optional starting [content match](https://prosemirror.net/docs/ref/#model.ContentMatch) as
  third argument.
  */
  clearIncompatible(e, t, r) {
    return $o(this, e, t, r), this;
  }
}
const Yi = /* @__PURE__ */ Object.create(null);
class gt {
  /**
  Initialize a selection with the head and anchor and ranges. If no
  ranges are given, constructs a single range across `$anchor` and
  `$head`.
  */
  constructor(e, t, r) {
    this.$anchor = e, this.$head = t, this.ranges = r || [new cf(e.min(t), e.max(t))];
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
  replace(e, t = ye.empty) {
    let r = t.content.lastChild, i = null;
    for (let l = 0; l < t.openEnd; l++)
      i = r, r = r.lastChild;
    let o = e.steps.length, s = this.ranges;
    for (let l = 0; l < s.length; l++) {
      let { $from: a, $to: u } = s[l], c = e.mapping.slice(o);
      e.replaceRange(c.map(a.pos), c.map(u.pos), l ? ye.empty : t), l == 0 && ks(e, o, (r ? r.isInline : i && i.isTextblock) ? -1 : 1);
    }
  }
  /**
  Replace the selection with the given node, appending the changes
  to the given transaction.
  */
  replaceWith(e, t) {
    let r = e.steps.length, i = this.ranges;
    for (let o = 0; o < i.length; o++) {
      let { $from: s, $to: l } = i[o], a = e.mapping.slice(r), u = a.map(s.pos), c = a.map(l.pos);
      o ? e.deleteRange(u, c) : (e.replaceRangeWith(u, c, t), ks(e, r, t.isInline ? -1 : 1));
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
    let i = e.parent.inlineContent ? new Wt(e) : Jn(e.node(0), e.parent, e.pos, e.index(), t, r);
    if (i)
      return i;
    for (let o = e.depth - 1; o >= 0; o--) {
      let s = t < 0 ? Jn(e.node(0), e.node(o), e.before(o + 1), e.index(o), t, r) : Jn(e.node(0), e.node(o), e.after(o + 1), e.index(o) + 1, t, r);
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
    return this.findFrom(e, t) || this.findFrom(e, -t) || new an(e.node(0));
  }
  /**
  Find the cursor or leaf node selection closest to the start of
  the given document. Will return an
  [`AllSelection`](https://prosemirror.net/docs/ref/#state.AllSelection) if no valid position
  exists.
  */
  static atStart(e) {
    return Jn(e, e, 0, 0, 1) || new an(e);
  }
  /**
  Find the cursor or leaf node selection closest to the end of the
  given document.
  */
  static atEnd(e) {
    return Jn(e, e, e.content.size, e.childCount, -1) || new an(e);
  }
  /**
  Deserialize the JSON representation of a selection. Must be
  implemented for custom classes (as a static class method).
  */
  static fromJSON(e, t) {
    if (!t || !t.type)
      throw new RangeError("Invalid input for Selection.fromJSON");
    let r = Yi[t.type];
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
    if (e in Yi)
      throw new RangeError("Duplicate use of selection JSON ID " + e);
    return Yi[e] = t, t.prototype.jsonID = e, t;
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
    return Wt.between(this.$anchor, this.$head).getBookmark();
  }
}
gt.prototype.visible = !0;
class cf {
  /**
  Create a range.
  */
  constructor(e, t) {
    this.$from = e, this.$to = t;
  }
}
let xs = !1;
function ws(n) {
  !xs && !n.parent.inlineContent && (xs = !0, console.warn("TextSelection endpoint not pointing into a node with inline content (" + n.parent.type.name + ")"));
}
class Wt extends gt {
  /**
  Construct a text selection between the given points.
  */
  constructor(e, t = e) {
    ws(e), ws(t), super(e, t);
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
      return gt.near(r);
    let i = e.resolve(t.map(this.anchor));
    return new Wt(i.parent.inlineContent ? i : r, r);
  }
  replace(e, t = ye.empty) {
    if (super.replace(e, t), t == ye.empty) {
      let r = this.$from.marksAcross(this.$to);
      r && e.ensureMarks(r);
    }
  }
  eq(e) {
    return e instanceof Wt && e.anchor == this.anchor && e.head == this.head;
  }
  getBookmark() {
    return new Oi(this.anchor, this.head);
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
    return new Wt(e.resolve(t.anchor), e.resolve(t.head));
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
      let o = gt.findFrom(t, r, !0) || gt.findFrom(t, -r, !0);
      if (o)
        t = o.$head;
      else
        return gt.near(t, r);
    }
    return e.parent.inlineContent || (i == 0 ? e = t : (e = (gt.findFrom(e, -r, !0) || gt.findFrom(e, r, !0)).$anchor, e.pos < t.pos != i < 0 && (e = t))), new Wt(e, t);
  }
}
gt.jsonID("text", Wt);
class Oi {
  constructor(e, t) {
    this.anchor = e, this.head = t;
  }
  map(e) {
    return new Oi(e.map(this.anchor), e.map(this.head));
  }
  resolve(e) {
    return Wt.between(e.resolve(this.anchor), e.resolve(this.head));
  }
}
class dt extends gt {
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
    return r ? gt.near(o) : new dt(o);
  }
  content() {
    return new ye(Z.from(this.node), 0, 0);
  }
  eq(e) {
    return e instanceof dt && e.anchor == this.anchor;
  }
  toJSON() {
    return { type: "node", anchor: this.anchor };
  }
  getBookmark() {
    return new Lo(this.anchor);
  }
  /**
  @internal
  */
  static fromJSON(e, t) {
    if (typeof t.anchor != "number")
      throw new RangeError("Invalid input for NodeSelection.fromJSON");
    return new dt(e.resolve(t.anchor));
  }
  /**
  Create a node selection from non-resolved positions.
  */
  static create(e, t) {
    return new dt(e.resolve(t));
  }
  /**
  Determines whether the given node may be selected as a node
  selection.
  */
  static isSelectable(e) {
    return !e.isText && e.type.spec.selectable !== !1;
  }
}
dt.prototype.visible = !1;
gt.jsonID("node", dt);
class Lo {
  constructor(e) {
    this.anchor = e;
  }
  map(e) {
    let { deleted: t, pos: r } = e.mapResult(this.anchor);
    return t ? new Oi(r, r) : new Lo(r);
  }
  resolve(e) {
    let t = e.resolve(this.anchor), r = t.nodeAfter;
    return r && dt.isSelectable(r) ? new dt(t) : gt.near(t);
  }
}
class an extends gt {
  /**
  Create an all-selection over the given document.
  */
  constructor(e) {
    super(e.resolve(0), e.resolve(e.content.size));
  }
  replace(e, t = ye.empty) {
    if (t == ye.empty) {
      e.delete(0, e.doc.content.size);
      let r = gt.atStart(e.doc);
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
    return new an(e);
  }
  map(e) {
    return new an(e);
  }
  eq(e) {
    return e instanceof an;
  }
  getBookmark() {
    return uf;
  }
}
gt.jsonID("all", an);
const uf = {
  map() {
    return this;
  },
  resolve(n) {
    return new an(n);
  }
};
function Jn(n, e, t, r, i, o = !1) {
  if (e.inlineContent)
    return Wt.create(n, t);
  for (let s = r - (i > 0 ? 0 : 1); i > 0 ? s < e.childCount : s >= 0; s += i) {
    let l = e.child(s);
    if (l.isAtom) {
      if (!o && dt.isSelectable(l))
        return dt.create(n, t - (i < 0 ? l.nodeSize : 0));
    } else {
      let a = Jn(n, l, t + i, i < 0 ? l.childCount : 0, i, o);
      if (a)
        return a;
    }
    t += l.nodeSize * i;
  }
  return null;
}
function ks(n, e, t) {
  let r = n.steps.length - 1;
  if (r < e)
    return;
  let i = n.steps[r];
  if (!(i instanceof Nt || i instanceof It))
    return;
  let o = n.mapping.maps[r], s;
  o.forEach((l, a, u, c) => {
    s == null && (s = c);
  }), n.setSelection(gt.near(n.doc.resolve(s), t));
}
function Ss(n, e) {
  return !e || !n ? n : n.bind(e);
}
class ni {
  constructor(e, t, r) {
    this.name = e, this.init = Ss(t.init, r), this.apply = Ss(t.apply, r);
  }
}
new ni("doc", {
  init(n) {
    return n.doc || n.schema.topNodeType.createAndFill();
  },
  apply(n) {
    return n.doc;
  }
}), new ni("selection", {
  init(n, e) {
    return n.selection || gt.atStart(e.doc);
  },
  apply(n) {
    return n.selection;
  }
}), new ni("storedMarks", {
  init(n) {
    return n.storedMarks || null;
  },
  apply(n, e, t, r) {
    return r.selection.$cursor ? n.storedMarks : null;
  }
}), new ni("scrollToSelection", {
  init() {
    return 0;
  },
  apply(n, e) {
    return n.scrolledIntoView ? e + 1 : e;
  }
});
const fa = (n, e) => n.selection.empty ? !1 : (e && e(n.tr.deleteSelection().scrollIntoView()), !0);
function ha(n, e) {
  let { $cursor: t } = n.selection;
  return !t || (e ? !e.endOfTextblock("backward", n) : t.parentOffset > 0) ? null : t;
}
const pa = (n, e, t) => {
  let r = ha(n, t);
  if (!r)
    return !1;
  let i = zo(r);
  if (!i) {
    let s = r.blockRange(), l = s && gr(s);
    return l == null ? !1 : (e && e(n.tr.lift(s, l).scrollIntoView()), !0);
  }
  let o = i.nodeBefore;
  if (Sa(n, i, e, -1))
    return !0;
  if (r.parent.content.size == 0 && (ar(o, "end") || dt.isSelectable(o)))
    for (let s = r.depth; ; s--) {
      let l = Pi(n.doc, r.before(s), r.after(s), ye.empty);
      if (l && l.slice.size < l.to - l.from) {
        if (e) {
          let a = n.tr.step(l);
          a.setSelection(ar(o, "end") ? gt.findFrom(a.doc.resolve(a.mapping.map(i.pos, -1)), -1) : dt.create(a.doc, i.pos - o.nodeSize)), e(a.scrollIntoView());
        }
        return !0;
      }
      if (s == 1 || r.node(s - 1).childCount > 1)
        break;
    }
  return o.isAtom && i.depth == r.depth - 1 ? (e && e(n.tr.delete(i.pos - o.nodeSize, i.pos).scrollIntoView()), !0) : !1;
}, df = (n, e, t) => {
  let r = ha(n, t);
  if (!r)
    return !1;
  let i = zo(r);
  return i ? ma(n, i, e) : !1;
}, ff = (n, e, t) => {
  let r = ya(n, t);
  if (!r)
    return !1;
  let i = Po(r);
  return i ? ma(n, i, e) : !1;
};
function ma(n, e, t) {
  let r = e.nodeBefore, i = r, o = e.pos - 1;
  for (; !i.isTextblock; o--) {
    if (i.type.spec.isolating)
      return !1;
    let c = i.lastChild;
    if (!c)
      return !1;
    i = c;
  }
  let s = e.nodeAfter, l = s, a = e.pos + 1;
  for (; !l.isTextblock; a++) {
    if (l.type.spec.isolating)
      return !1;
    let c = l.firstChild;
    if (!c)
      return !1;
    l = c;
  }
  let u = Pi(n.doc, o, a, ye.empty);
  if (!u || u.from != o || u instanceof Nt && u.slice.size >= a - o)
    return !1;
  if (t) {
    let c = n.tr.step(u);
    c.setSelection(Wt.create(c.doc, o)), t(c.scrollIntoView());
  }
  return !0;
}
function ar(n, e, t = !1) {
  for (let r = n; r; r = e == "start" ? r.firstChild : r.lastChild) {
    if (r.isTextblock)
      return !0;
    if (t && r.childCount != 1)
      return !1;
  }
  return !1;
}
const ga = (n, e, t) => {
  let { $head: r, empty: i } = n.selection, o = r;
  if (!i)
    return !1;
  if (r.parent.isTextblock) {
    if (t ? !t.endOfTextblock("backward", n) : r.parentOffset > 0)
      return !1;
    o = zo(r);
  }
  let s = o && o.nodeBefore;
  return !s || !dt.isSelectable(s) ? !1 : (e && e(n.tr.setSelection(dt.create(n.doc, o.pos - s.nodeSize)).scrollIntoView()), !0);
};
function zo(n) {
  if (!n.parent.type.spec.isolating)
    for (let e = n.depth - 1; e >= 0; e--) {
      if (n.index(e) > 0)
        return n.doc.resolve(n.before(e + 1));
      if (n.node(e).type.spec.isolating)
        break;
    }
  return null;
}
function ya(n, e) {
  let { $cursor: t } = n.selection;
  return !t || (e ? !e.endOfTextblock("forward", n) : t.parentOffset < t.parent.content.size) ? null : t;
}
const ba = (n, e, t) => {
  let r = ya(n, t);
  if (!r)
    return !1;
  let i = Po(r);
  if (!i)
    return !1;
  let o = i.nodeAfter;
  if (Sa(n, i, e, 1))
    return !0;
  if (r.parent.content.size == 0 && (ar(o, "start") || dt.isSelectable(o))) {
    let s = Pi(n.doc, r.before(), r.after(), ye.empty);
    if (s && s.slice.size < s.to - s.from) {
      if (e) {
        let l = n.tr.step(s);
        l.setSelection(ar(o, "start") ? gt.findFrom(l.doc.resolve(l.mapping.map(i.pos)), 1) : dt.create(l.doc, l.mapping.map(i.pos))), e(l.scrollIntoView());
      }
      return !0;
    }
  }
  return o.isAtom && i.depth == r.depth - 1 ? (e && e(n.tr.delete(i.pos, i.pos + o.nodeSize).scrollIntoView()), !0) : !1;
}, va = (n, e, t) => {
  let { $head: r, empty: i } = n.selection, o = r;
  if (!i)
    return !1;
  if (r.parent.isTextblock) {
    if (t ? !t.endOfTextblock("forward", n) : r.parentOffset < r.parent.content.size)
      return !1;
    o = Po(r);
  }
  let s = o && o.nodeAfter;
  return !s || !dt.isSelectable(s) ? !1 : (e && e(n.tr.setSelection(dt.create(n.doc, o.pos)).scrollIntoView()), !0);
};
function Po(n) {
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
const hf = (n, e) => {
  let t = n.selection, r = t instanceof dt, i;
  if (r) {
    if (t.node.isTextblock || !Kn(n.doc, t.from))
      return !1;
    i = t.from;
  } else if (i = zi(n.doc, t.from, -1), i == null)
    return !1;
  if (e) {
    let o = n.tr.join(i);
    r && o.setSelection(dt.create(o.doc, i - n.doc.resolve(i).nodeBefore.nodeSize)), e(o.scrollIntoView());
  }
  return !0;
}, pf = (n, e) => {
  let t = n.selection, r;
  if (t instanceof dt) {
    if (t.node.isTextblock || !Kn(n.doc, t.to))
      return !1;
    r = t.to;
  } else if (r = zi(n.doc, t.to, 1), r == null)
    return !1;
  return e && e(n.tr.join(r).scrollIntoView()), !0;
}, mf = (n, e) => {
  let { $from: t, $to: r } = n.selection, i = t.blockRange(r), o = i && gr(i);
  return o == null ? !1 : (e && e(n.tr.lift(i, o).scrollIntoView()), !0);
}, xa = (n, e) => {
  let { $head: t, $anchor: r } = n.selection;
  return !t.parent.type.spec.code || !t.sameParent(r) ? !1 : (e && e(n.tr.insertText(`
`).scrollIntoView()), !0);
};
function Oo(n) {
  for (let e = 0; e < n.edgeCount; e++) {
    let { type: t } = n.edge(e);
    if (t.isTextblock && !t.hasRequiredAttrs())
      return t;
  }
  return null;
}
const gf = (n, e) => {
  let { $head: t, $anchor: r } = n.selection;
  if (!t.parent.type.spec.code || !t.sameParent(r))
    return !1;
  let i = t.node(-1), o = t.indexAfter(-1), s = Oo(i.contentMatchAt(o));
  if (!s || !i.canReplaceWith(o, o, s))
    return !1;
  if (e) {
    let l = t.after(), a = n.tr.replaceWith(l, l, s.createAndFill());
    a.setSelection(gt.near(a.doc.resolve(l), 1)), e(a.scrollIntoView());
  }
  return !0;
}, wa = (n, e) => {
  let t = n.selection, { $from: r, $to: i } = t;
  if (t instanceof an || r.parent.inlineContent || i.parent.inlineContent)
    return !1;
  let o = Oo(i.parent.contentMatchAt(i.indexAfter()));
  if (!o || !o.isTextblock)
    return !1;
  if (e) {
    let s = (!r.parentOffset && i.index() < i.parent.childCount ? r : i).pos, l = n.tr.insert(s, o.createAndFill());
    l.setSelection(Wt.create(l.doc, s + 1)), e(l.scrollIntoView());
  }
  return !0;
}, ka = (n, e) => {
  let { $cursor: t } = n.selection;
  if (!t || t.parent.content.size)
    return !1;
  if (t.depth > 1 && t.after() != t.end(-1)) {
    let o = t.before();
    if (yn(n.doc, o))
      return e && e(n.tr.split(o).scrollIntoView()), !0;
  }
  let r = t.blockRange(), i = r && gr(r);
  return i == null ? !1 : (e && e(n.tr.lift(r, i).scrollIntoView()), !0);
};
function yf(n) {
  return (e, t) => {
    if (e.selection instanceof dt && e.selection.node.isBlock) {
      let { $from: h } = e.selection;
      return !h.parentOffset || !yn(e.doc, h.pos) ? !1 : (t && t(e.tr.split(h.pos).scrollIntoView()), !0);
    }
    if (!e.selection.$from.depth)
      return !1;
    let r = e.tr;
    !e.selection.empty && (e.selection instanceof Wt || e.selection instanceof an) && r.deleteSelection();
    let { $from: i } = r.selection, o = r.steps.length, s = [], l, a, u = !1, c = !1;
    for (let h = i.depth; ; h--)
      if (i.node(h).isBlock) {
        u = i.end(h) == i.pos + (i.depth - h), c = i.start(h) == i.pos - (i.depth - h), a = Oo(i.node(h - 1).contentMatchAt(i.indexAfter(h - 1))), s.unshift(u && a ? { type: a } : null), l = h;
        break;
      } else {
        if (h == 1)
          return !1;
        s.unshift(null);
      }
    let d = i.pos, f = yn(r.doc, d, s.length, s);
    if (f || (s[0] = a ? { type: a } : null, f = yn(r.doc, d, s.length, s)), !f)
      return !1;
    if (r.split(d, s.length, s), !u && c && i.node(l).type != a) {
      let h = r.mapping.slice(o), m = h.map(i.before(l)), g = r.doc.resolve(m);
      a && i.node(l - 1).canReplaceWith(g.index(), g.index() + 1, a) && r.setNodeMarkup(h.map(i.before(l)), a);
    }
    return t && t(r.scrollIntoView()), !0;
  };
}
const bf = yf(), vf = (n, e) => {
  let { $from: t, to: r } = n.selection, i, o = t.sharedDepth(r);
  return o == 0 ? !1 : (i = t.before(o), e && e(n.tr.setSelection(dt.create(n.doc, i))), !0);
};
function xf(n, e, t) {
  let r = e.nodeBefore, i = e.nodeAfter, o = e.index();
  return !r || !i || !r.type.compatibleContent(i.type) ? !1 : !r.content.size && e.parent.canReplace(o - 1, o) ? (t && t(n.tr.delete(e.pos - r.nodeSize, e.pos).scrollIntoView()), !0) : !e.parent.canReplace(o, o + 1) || !(i.isTextblock || Kn(n.doc, e.pos)) ? !1 : (t && t(n.tr.join(e.pos).scrollIntoView()), !0);
}
function Sa(n, e, t, r) {
  let i = e.nodeBefore, o = e.nodeAfter, s, l, a = i.type.spec.isolating || o.type.spec.isolating;
  if (!a && xf(n, e, t))
    return !0;
  let u = !a && e.parent.canReplace(e.index(), e.index() + 1);
  if (u && (s = (l = i.contentMatchAt(i.childCount)).findWrapping(o.type)) && l.matchType(s[0] || o.type).validEnd) {
    if (t) {
      let h = e.pos + o.nodeSize, m = Z.empty;
      for (let y = s.length - 1; y >= 0; y--)
        m = Z.from(s[y].create(null, m));
      m = Z.from(i.copy(m));
      let g = n.tr.step(new It(e.pos - 1, h, e.pos, h, new ye(m, 1, 0), s.length, !0)), v = g.doc.resolve(h + 2 * s.length);
      v.nodeAfter && v.nodeAfter.type == i.type && Kn(g.doc, v.pos) && g.join(v.pos), t(g.scrollIntoView());
    }
    return !0;
  }
  let c = o.type.spec.isolating || r > 0 && a ? null : gt.findFrom(e, 1), d = c && c.$from.blockRange(c.$to), f = d && gr(d);
  if (f != null && f >= e.depth)
    return t && t(n.tr.lift(d, f).scrollIntoView()), !0;
  if (u && ar(o, "start", !0) && ar(i, "end")) {
    let h = i, m = [];
    for (; m.push(h), !h.isTextblock; )
      h = h.lastChild;
    let g = o, v = 1;
    for (; !g.isTextblock; g = g.firstChild)
      v++;
    if (h.canReplace(h.childCount, h.childCount, g.content)) {
      if (t) {
        let y = Z.empty;
        for (let C = m.length - 1; C >= 0; C--)
          y = Z.from(m[C].copy(y));
        let x = n.tr.step(new It(e.pos - m.length, e.pos + o.nodeSize, e.pos + v, e.pos + o.nodeSize - v, new ye(y, m.length, 0), 0, !0));
        t(x.scrollIntoView());
      }
      return !0;
    }
  }
  return !1;
}
function Ca(n) {
  return function(e, t) {
    let r = e.selection, i = n < 0 ? r.$from : r.$to, o = i.depth;
    for (; i.node(o).isInline; ) {
      if (!o)
        return !1;
      o--;
    }
    return i.node(o).isTextblock ? (t && t(e.tr.setSelection(Wt.create(e.doc, n < 0 ? i.start(o) : i.end(o)))), !0) : !1;
  };
}
const wf = Ca(-1), kf = Ca(1);
function Sf(n, e = null) {
  return function(t, r) {
    let { $from: i, $to: o } = t.selection, s = i.blockRange(o), l = s && ia(s, n, e);
    return l ? (r && r(t.tr.wrap(s, l).scrollIntoView()), !0) : !1;
  };
}
function Cs(n, e = null) {
  return function(t, r) {
    let i = !1;
    for (let o = 0; o < t.selection.ranges.length && !i; o++) {
      let { $from: { pos: s }, $to: { pos: l } } = t.selection.ranges[o];
      t.doc.nodesBetween(s, l, (a, u) => {
        if (i)
          return !1;
        if (!(!a.isTextblock || a.hasMarkup(n, e)))
          if (a.type == n)
            i = !0;
          else {
            let c = t.doc.resolve(u), d = c.index();
            i = c.parent.canReplaceWith(d, d + 1, n);
          }
      });
    }
    if (!i)
      return !1;
    if (r) {
      let o = t.tr;
      for (let s = 0; s < t.selection.ranges.length; s++) {
        let { $from: { pos: l }, $to: { pos: a } } = t.selection.ranges[s];
        o.setBlockType(l, a, n, e);
      }
      r(o.scrollIntoView());
    }
    return !0;
  };
}
function Fo(...n) {
  return function(e, t, r) {
    for (let i = 0; i < n.length; i++)
      if (n[i](e, t, r))
        return !0;
    return !1;
  };
}
Fo(fa, pa, ga);
Fo(fa, ba, va);
Fo(xa, wa, ka, bf);
typeof navigator < "u" ? /Mac|iP(hone|[oa]d)/.test(navigator.platform) : typeof os < "u" && os.platform && os.platform() == "darwin";
function Cf(n, e = null) {
  return function(t, r) {
    let { $from: i, $to: o } = t.selection, s = i.blockRange(o);
    if (!s)
      return !1;
    let l = r ? t.tr : null;
    return Nf(l, s, n, e) ? (r && r(l.scrollIntoView()), !0) : !1;
  };
}
function Nf(n, e, t, r = null) {
  let i = !1, o = e, s = e.$from.doc;
  if (e.depth >= 2 && e.$from.node(e.depth - 1).type.compatibleContent(t) && e.startIndex == 0) {
    if (e.$from.index(e.depth - 1) == 0)
      return !1;
    let a = s.resolve(e.start - 2);
    o = new vi(a, a, e.depth), e.endIndex < e.parent.childCount && (e = new vi(e.$from, s.resolve(e.$to.end(e.depth)), e.depth)), i = !0;
  }
  let l = ia(o, t, r, e);
  return l ? (n && Tf(n, e, l, i, t), !0) : !1;
}
function Tf(n, e, t, r, i) {
  let o = Z.empty;
  for (let c = t.length - 1; c >= 0; c--)
    o = Z.from(t[c].type.create(t[c].attrs, o));
  n.step(new It(e.start - (r ? 2 : 0), e.end, e.start, e.end, new ye(o, 0, 0), t.length, !0));
  let s = 0;
  for (let c = 0; c < t.length; c++)
    t[c].type == i && (s = c + 1);
  let l = t.length - s, a = e.start + t.length - (r ? 2 : 0), u = e.parent;
  for (let c = e.startIndex, d = e.endIndex, f = !0; c < d; c++, f = !1)
    !f && yn(n.doc, a, l) && (n.split(a, l), a += 2 * l), a += u.child(c).nodeSize;
  return n;
}
function Ef(n) {
  return function(e, t) {
    let { $from: r, $to: i } = e.selection, o = r.blockRange(i, (s) => s.childCount > 0 && s.firstChild.type == n);
    return o ? t ? r.node(o.depth - 1).type == n ? Mf(e, t, n, o) : Rf(e, t, o) : !0 : !1;
  };
}
function Mf(n, e, t, r) {
  let i = n.tr, o = r.end, s = r.$to.end(r.depth);
  o < s && (i.step(new It(o - 1, s, o, s, new ye(Z.from(t.create(null, r.parent.copy())), 1, 0), 1, !0)), r = new vi(i.doc.resolve(r.$from.pos), i.doc.resolve(s), r.depth));
  const l = gr(r);
  if (l == null)
    return !1;
  i.lift(r, l);
  let a = i.doc.resolve(i.mapping.map(o, -1) - 1);
  return Kn(i.doc, a.pos) && a.nodeBefore.type == a.nodeAfter.type && i.join(a.pos), e(i.scrollIntoView()), !0;
}
function Rf(n, e, t) {
  let r = n.tr, i = t.parent;
  for (let h = t.end, m = t.endIndex - 1, g = t.startIndex; m > g; m--)
    h -= i.child(m).nodeSize, r.delete(h - 1, h + 1);
  let o = r.doc.resolve(t.start), s = o.nodeAfter;
  if (r.mapping.map(t.end) != t.start + o.nodeAfter.nodeSize)
    return !1;
  let l = t.startIndex == 0, a = t.endIndex == i.childCount, u = o.node(-1), c = o.index(-1);
  if (!u.canReplace(c + (l ? 0 : 1), c + 1, s.content.append(a ? Z.empty : Z.from(i))))
    return !1;
  let d = o.pos, f = d + s.nodeSize;
  return r.step(new It(d - (l ? 1 : 0), f + (a ? 1 : 0), d + 1, f - 1, new ye((l ? Z.empty : Z.from(i.copy(Z.empty))).append(a ? Z.empty : Z.from(i.copy(Z.empty))), l ? 0 : 1, a ? 0 : 1), l ? 0 : 1)), e(r.scrollIntoView()), !0;
}
function If(n) {
  return function(e, t) {
    let { $from: r, $to: i } = e.selection, o = r.blockRange(i, (u) => u.childCount > 0 && u.firstChild.type == n);
    if (!o)
      return !1;
    let s = o.startIndex;
    if (s == 0)
      return !1;
    let l = o.parent, a = l.child(s - 1);
    if (a.type != n)
      return !1;
    if (t) {
      let u = a.lastChild && a.lastChild.type == l.type, c = Z.from(u ? n.create() : null), d = new ye(Z.from(n.create(null, Z.from(l.type.create(null, c)))), u ? 3 : 1, 0), f = o.start, h = o.end;
      t(e.tr.step(new It(f - (u ? 3 : 1), h, f, h, d, 1, !0)).scrollIntoView());
    }
    return !0;
  };
}
function Na(n) {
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
var Af = class Ta {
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
    return Object.fromEntries(Object.entries(e).map(([l, a]) => [l, (...c) => {
      const d = a(...c)(s);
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
    const { rawCommands: r, editor: i, state: o } = this, { view: s } = i, l = [], a = !!e, u = e || o.tr, c = () => (!a && t && !u.getMeta("preventDispatch") && !this.hasCustomState && s.dispatch(u), l.every((f) => f === !0)), d = {
      ...Object.fromEntries(Object.entries(r).map(([f, h]) => [f, (...g) => {
        const v = this.buildProps(u, t), y = h(...g)(v);
        return l.push(y), d;
      }])),
      run: c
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
      ...Object.fromEntries(Object.entries(t).map(([l, a]) => [l, (...u) => a(...u)({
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
    const e = Ta.createFakeChain();
    return new Proxy({ chain: () => e }, { get: (t, r) => {
      if (r !== "then")
        return r === "chain" ? t.chain : () => !1;
    } });
  }
  buildProps(e, t = !0) {
    const { rawCommands: r, editor: i, state: o } = this, { view: s } = i, l = {
      tr: e,
      editor: i,
      view: s,
      state: Na({
        state: o,
        transaction: e
      }),
      dispatch: t ? () => {
      } : void 0,
      chain: () => this.createChain(e, t),
      can: () => this.createCan(e),
      get commands() {
        return Object.fromEntries(Object.entries(r).map(([a, u]) => [a, (...c) => u(...c)(l)]));
      }
    };
    return l;
  }
};
const Df = () => ({ editor: n, view: e }) => (requestAnimationFrame(() => {
  if (!n.isDestroyed) {
    var t;
    e.dom.blur(), (t = window) === null || t === void 0 || (t = t.getSelection()) === null || t === void 0 || t.removeAllRanges();
  }
}), !0), $f = (n = !0) => ({ commands: e }) => e.setContent("", { emitUpdate: n }), Lf = () => ({ state: n, tr: e, dispatch: t }) => {
  const { selection: r } = e, { ranges: i } = r;
  return t && i.forEach(({ $from: o, $to: s }) => {
    n.doc.nodesBetween(o.pos, s.pos, (l, a) => {
      if (l.type.isText) return;
      const { doc: u, mapping: c } = e, d = u.resolve(c.map(a)), f = u.resolve(c.map(a + l.nodeSize)), h = d.blockRange(f);
      if (!h) return;
      const m = gr(h);
      if (l.type.isTextblock) {
        const { defaultType: g } = d.parent.contentMatchAt(d.index());
        e.setNodeMarkup(h.start, g);
      }
      (m || m === 0) && e.lift(h, m);
    });
  }), !0;
}, zf = (n) => (e) => n(e), Pf = () => ({ state: n, dispatch: e }) => wa(n, e), Of = (n, e) => ({ editor: t, tr: r }) => {
  const { state: i } = t, o = i.doc.slice(n.from, n.to);
  r.deleteRange(n.from, n.to);
  const s = r.mapping.map(e);
  return r.insert(s, o.content), r.setSelection(new en(r.doc.resolve(Math.max(s - 1, 0)))), !0;
}, Ff = () => ({ tr: n, dispatch: e }) => {
  const { selection: t } = n, r = t.$anchor.node();
  if (r.content.size > 0) return !1;
  const i = n.selection.$anchor;
  for (let o = i.depth; o > 0; o -= 1) if (i.node(o).type === r.type) {
    if (e) {
      const s = i.before(o), l = i.after(o);
      n.delete(s, l).scrollIntoView();
    }
    return !0;
  }
  return !1;
};
function zt(n, e) {
  if (typeof n == "string") {
    if (!e.nodes[n]) throw Error(`There is no node type named '${n}'. Maybe you forgot to add the extension?`);
    return e.nodes[n];
  }
  return n;
}
const Bf = (n) => ({ tr: e, state: t, dispatch: r }) => {
  const i = zt(n, t.schema), o = e.selection.$anchor;
  for (let s = o.depth; s > 0; s -= 1) if (o.node(s).type === i) {
    if (r) {
      const l = o.before(s), a = o.after(s);
      e.delete(l, a).scrollIntoView();
    }
    return !0;
  }
  return !1;
}, _f = (n) => ({ tr: e, dispatch: t }) => {
  const { from: r, to: i } = n;
  return t && e.delete(r, i), !0;
}, Hf = (n) => n.content ? /^text(\*|\+)/.test(n.content) : !1, Ns = (n, e, t) => {
  if (!n.parent.isInline || t === "left" && n.pos > n.start() || t === "right" && n.pos < n.end()) return n.pos;
  const r = e.nodes[n.parent.type.name].spec;
  return Hf(r) ? t === "left" ? n.start() - 1 : n.end() + 1 : n.pos;
}, Kf = (n, e, t) => ({
  from: Ns(n, t, "left"),
  to: Ns(e, t, "right")
}), jf = () => ({ state: n, dispatch: e }) => {
  if (n.selection.empty) return !1;
  if (e) {
    const t = n.tr, { ranges: r } = n.selection, i = t.steps.length;
    r.forEach((o) => {
      const s = t.mapping.slice(i), l = t.doc.resolve(s.map(o.$from.pos)), a = t.doc.resolve(s.map(o.$to.pos)), { from: u, to: c } = Kf(l, a, n.schema);
      t.deleteRange(u, c);
    }), t.selection.empty || t.setSelection(en.near(t.doc.resolve(t.selection.from))), t.scrollIntoView(), e(t);
  }
  return !0;
}, Wf = () => ({ commands: n }) => n.keyboardShortcut("Enter"), qf = () => ({ state: n, dispatch: e }) => gf(n, e);
function Vf(n) {
  return Object.prototype.toString.call(n) === "[object RegExp]";
}
function Si(n, e, t = { strict: !0 }) {
  const r = Object.keys(e);
  return r.length ? r.every((i) => t.strict ? e[i] === n[i] : Vf(e[i]) ? e[i].test(n[i]) : e[i] === n[i]) : !0;
}
function Ea(n, e, t = {}) {
  return n.find((r) => r.type === e && Si(Object.fromEntries(Object.keys(t).map((i) => [i, r.attrs[i]])), t));
}
function Ts(n, e, t = {}) {
  return !!Ea(n, e, t);
}
function Ma(n, e, t) {
  if (!n || !e) return;
  let r = n.parent.childAfter(n.parentOffset);
  if ((!r.node || !r.node.marks.some((a) => a.type === e)) && (r = n.parent.childBefore(n.parentOffset)), !r.node || !r.node.marks.some((a) => a.type === e)) return;
  if (!t) {
    const a = r.node.marks.find((u) => u.type === e);
    a && (t = a.attrs);
  }
  if (!Ea([...r.node.marks], e, t)) return;
  let i = r.index, o = n.start() + r.offset, s = i + 1, l = o + r.node.nodeSize;
  for (; i > 0 && Ts([...n.parent.child(i - 1).marks], e, t); )
    i -= 1, o -= n.parent.child(i).nodeSize;
  for (; s < n.parent.childCount && Ts([...n.parent.child(s).marks], e, t); )
    l += n.parent.child(s).nodeSize, s += 1;
  return {
    from: o,
    to: l
  };
}
function In(n, e) {
  if (typeof n == "string") {
    if (!e.marks[n]) throw Error(`There is no mark type named '${n}'. Maybe you forgot to add the extension?`);
    return e.marks[n];
  }
  return n;
}
const Yf = (n, e) => ({ tr: t, state: r, dispatch: i }) => {
  const o = In(n, r.schema), { doc: s, selection: l } = t, { $from: a, from: u, to: c } = l;
  if (i) {
    const d = Ma(a, o, e);
    if (d && d.from <= u && d.to >= c) {
      const f = en.create(s, d.from, d.to);
      t.setSelection(f);
    }
  }
  return !0;
}, Uf = (n) => (e) => {
  const t = typeof n == "function" ? n(e) : n;
  for (let r = 0; r < t.length; r += 1) if (t[r](e)) return !0;
  return !1;
};
function Ra(n) {
  return n instanceof en;
}
function Pn(n = 0, e = 0, t = 0) {
  return Math.min(Math.max(n, e), t);
}
function Jf(n, e = null) {
  if (!e) return null;
  const t = Qn.atStart(n), r = Qn.atEnd(n);
  if (e === "start" || e === !0) return t;
  if (e === "end") return r;
  const i = t.from, o = r.to;
  return e === "all" ? en.create(n, Pn(0, i, o), Pn(n.content.size, i, o)) : en.create(n, Pn(e, i, o), Pn(e, i, o));
}
function Es() {
  return ["Android"].includes(navigator.platform) || /android/i.test(navigator.userAgent);
}
function Ci() {
  return [
    "iPad Simulator",
    "iPhone Simulator",
    "iPod Simulator",
    "iPad",
    "iPhone",
    "iPod"
  ].includes(navigator.platform) || navigator.userAgent.includes("Mac") && "ontouchend" in document;
}
function Gf() {
  return typeof navigator < "u" ? /^((?!chrome|android).)*safari/i.test(navigator.userAgent) : !1;
}
const Xf = (n = null, e = {}) => ({ editor: t, view: r, tr: i, dispatch: o }) => {
  e = {
    scrollIntoView: !0,
    ...e
  };
  const s = () => {
    (Ci() || Es()) && r.dom.focus(), Gf() && !Ci() && !Es() && r.dom.focus({ preventScroll: !0 }), requestAnimationFrame(() => {
      t.isDestroyed || (r.focus(), e != null && e.scrollIntoView && t.commands.scrollIntoView());
    });
  };
  try {
    if (r.hasFocus() && n === null || n === !1) return !0;
  } catch {
    return !1;
  }
  if (o && n === null && !Ra(t.state.selection))
    return s(), !0;
  const l = Jf(i.doc, n) || t.state.selection, a = t.state.selection.eq(l);
  return o && (a || i.setSelection(l), a && i.storedMarks && i.setStoredMarks(i.storedMarks), s()), !0;
}, Zf = (n, e) => (t) => n.every((r, i) => e(r, {
  ...t,
  index: i
})), Qf = (n, e) => ({ tr: t, commands: r }) => r.insertContentAt({
  from: t.selection.from,
  to: t.selection.to
}, n, e), Ia = (n) => {
  const e = n.childNodes;
  for (let t = e.length - 1; t >= 0; t -= 1) {
    const r = e[t];
    r.nodeType === 3 && r.nodeValue && /^(\n\s\s|\n)$/.test(r.nodeValue) ? n.removeChild(r) : r.nodeType === 1 && Ia(r);
  }
  return n;
};
function ri(n) {
  if (typeof window > "u") throw new Error("[tiptap error]: there is no window object available, so this function cannot be used");
  const e = `<body>${n}</body>`, t = new window.DOMParser().parseFromString(e, "text/html").body;
  return Ia(t);
}
function Aa(n) {
  return typeof (n == null ? void 0 : n.nodesBetween) == "function";
}
function cr(n, e, t) {
  if (Aa(n)) return n;
  const r = typeof n == "object" && n !== null;
  t = {
    slice: !0,
    parseOptions: {},
    ...t
  };
  const i = typeof n == "string";
  if (r) try {
    if (Array.isArray(n) && n.length > 0) return Z.fromArray(n.map((s) => e.nodeFromJSON(s)));
    const o = e.nodeFromJSON(n);
    return t.errorOnInvalidContent && o.check(), o;
  } catch (o) {
    if (t.errorOnInvalidContent) throw new Error("[tiptap error]: Invalid JSON content", { cause: o });
    return console.warn("[tiptap warn]: Invalid content.", "Passed value:", n, "Error:", o), cr("", e, t);
  }
  if (i) {
    if (t.errorOnInvalidContent) {
      let s = !1, l = "";
      const a = new $d({
        topNode: e.spec.topNode,
        marks: e.spec.marks,
        nodes: e.spec.nodes.append({ __tiptap__private__unknown__catch__all__node: {
          content: "inline*",
          group: "block",
          parseDOM: [{
            tag: "*",
            getAttrs: (u) => (s = !0, l = typeof u == "string" ? u : u.outerHTML, null)
          }]
        } })
      });
      if (t.slice ? nr.fromSchema(a).parseSlice(ri(n), t.parseOptions) : nr.fromSchema(a).parse(ri(n), t.parseOptions), t.errorOnInvalidContent && s) throw new Error("[tiptap error]: Invalid HTML content", { cause: /* @__PURE__ */ new Error(`Invalid element found: ${l}`) });
    }
    const o = nr.fromSchema(e);
    return t.slice ? o.parseSlice(ri(n), t.parseOptions).content : o.parse(ri(n), t.parseOptions);
  }
  return cr("", e, t);
}
function Da(n) {
  return !("type" in n);
}
function $a(n, e, t) {
  const r = n.steps.length - 1;
  if (r < e) return;
  const i = n.steps[r];
  if (!(i instanceof Nt || i instanceof It)) return;
  const o = n.mapping.maps[r];
  let s = 0;
  o.forEach((l, a, u, c) => {
    s === 0 && (s = c);
  }), n.setSelection(Qn.near(n.doc.resolve(s), t));
}
const eh = (n, e, t) => ({ tr: r, dispatch: i, editor: o }) => {
  if (i) {
    t = {
      parseOptions: o.options.parseOptions,
      updateSelection: !0,
      applyInputRules: !1,
      applyPasteRules: !1,
      ...t
    };
    let l;
    const a = (v) => {
      o.emit("contentError", {
        editor: o,
        error: v,
        disableCollaboration: () => {
          "collaboration" in o.storage && typeof o.storage.collaboration == "object" && o.storage.collaboration && (o.storage.collaboration.isDisabled = !0);
        }
      });
    }, u = {
      preserveWhitespace: "full",
      ...t.parseOptions
    };
    if (!t.errorOnInvalidContent && !o.options.enableContentCheck && o.options.emitContentError) try {
      cr(e, o.schema, {
        parseOptions: u,
        errorOnInvalidContent: !0
      });
    } catch (v) {
      a(v);
    }
    try {
      var s;
      l = cr(e, o.schema, {
        parseOptions: u,
        errorOnInvalidContent: (s = t.errorOnInvalidContent) !== null && s !== void 0 ? s : o.options.enableContentCheck
      });
    } catch (v) {
      return a(v), !1;
    }
    let { from: c, to: d } = typeof n == "number" ? {
      from: n,
      to: n
    } : {
      from: n.from,
      to: n.to
    }, f = !0, h = !0;
    const m = Da(l) ? l.content : [l];
    if (m.forEach((v) => {
      v.check(), f = f ? v.isText && v.marks.length === 0 : !1, h = h ? v.isBlock : !1;
    }), c === d && h) {
      const { parent: v } = r.doc.resolve(c);
      v.isTextblock && !v.type.spec.code && !v.childCount && (c -= 1, d += 1);
    }
    let g;
    if (f)
      Array.isArray(e) ? g = e.map((v) => v.text || "").join("") : Aa(e) ? g = m.map((v) => {
        var y;
        return (y = v.text) !== null && y !== void 0 ? y : "";
      }).join("") : typeof e == "object" && e && e.text ? g = e.text : g = e, r.insertText(g, c, d);
    else {
      g = Z.from(m);
      const v = r.doc.resolve(c), y = v.node(), x = v.parentOffset === 0, C = y.isText || y.isTextblock, k = y.content.size > 0;
      x && C && k && h && (c = Math.max(0, c - 1)), r.replaceWith(c, d, m);
    }
    t.updateSelection && $a(r, r.steps.length - 1, -1), t.applyInputRules && r.setMeta("applyInputRules", {
      from: c,
      text: g
    }), t.applyPasteRules && r.setMeta("applyPasteRules", {
      from: c,
      text: g
    });
  }
  return !0;
};
function La(n) {
  for (let e = 0; e < n.edgeCount; e += 1) {
    const { type: t } = n.edge(e);
    if (t.isTextblock && !t.hasRequiredAttrs()) return t;
  }
  return null;
}
const th = (n = {}) => ({ tr: e, dispatch: t, editor: r }) => {
  const { pos: i, attrs: o, content: s, updateSelection: l = !0 } = n;
  let a;
  typeof i == "number" ? a = e.doc.resolve(i) : i ? a = i : a = e.selection.$from;
  const u = La(a.parent.contentMatchAt(a.index()));
  if (!u) return !1;
  const c = Object.keys(u.spec.attrs || {}), d = o ? Object.fromEntries(Object.entries(o).filter(([h]) => c.includes(h))) : {};
  let f;
  if (s) {
    const h = cr(s, r.schema);
    f = u.createAndFill(d, h);
  } else f = u.createAndFill(d);
  return f ? (t && (e.insert(a.pos, f), l && $a(e, e.steps.length - 1, -1)), !0) : !1;
}, nh = () => ({ state: n, dispatch: e }) => hf(n, e), rh = () => ({ state: n, dispatch: e }) => pf(n, e), ih = () => ({ state: n, dispatch: e }) => pa(n, e), oh = () => ({ state: n, dispatch: e }) => ba(n, e), sh = () => ({ state: n, dispatch: e, tr: t }) => {
  try {
    const r = zi(n.doc, n.selection.$from.pos, -1);
    return r == null ? !1 : (t.join(r, 2), e && e(t), !0);
  } catch {
    return !1;
  }
}, lh = () => ({ state: n, dispatch: e, tr: t }) => {
  try {
    const r = zi(n.doc, n.selection.$from.pos, 1);
    return r == null ? !1 : (t.join(r, 2), e && e(t), !0);
  } catch {
    return !1;
  }
}, ah = () => ({ state: n, dispatch: e }) => df(n, e), ch = () => ({ state: n, dispatch: e }) => ff(n, e);
function za() {
  return typeof navigator < "u" ? /Mac/.test(navigator.platform) : !1;
}
function uh(n) {
  const e = n.split(/-(?!$)/);
  let t = e[e.length - 1];
  t === "Space" && (t = " ");
  let r, i, o, s;
  for (let l = 0; l < e.length - 1; l += 1) {
    const a = e[l];
    if (/^(cmd|meta|m)$/i.test(a)) s = !0;
    else if (/^a(lt)?$/i.test(a)) r = !0;
    else if (/^(c|ctrl|control)$/i.test(a)) i = !0;
    else if (/^s(hift)?$/i.test(a)) o = !0;
    else if (/^mod$/i.test(a))
      Ci() || za() ? s = !0 : i = !0;
    else throw new Error(`Unrecognized modifier name: ${a}`);
  }
  return r && (t = `Alt-${t}`), i && (t = `Ctrl-${t}`), s && (t = `Meta-${t}`), o && (t = `Shift-${t}`), t;
}
const dh = (n) => ({ editor: e, view: t, tr: r, dispatch: i }) => {
  const o = uh(n).split(/-(?!$)/), s = o.find((u) => ![
    "Alt",
    "Ctrl",
    "Meta",
    "Shift"
  ].includes(u)), l = new KeyboardEvent("keydown", {
    key: s === "Space" ? " " : s,
    altKey: o.includes("Alt"),
    ctrlKey: o.includes("Ctrl"),
    metaKey: o.includes("Meta"),
    shiftKey: o.includes("Shift"),
    bubbles: !0,
    cancelable: !0
  }), a = e.captureTransaction(() => {
    t.someProp("handleKeyDown", (u) => u(t, l));
  });
  return a == null || a.steps.forEach((u) => {
    const c = u.map(r.mapping);
    c && i && r.maybeStep(c);
  }), !0;
};
function Bo(n, e, t = {}) {
  const { from: r, to: i, empty: o } = n.selection, s = e ? zt(e, n.schema) : null, l = [];
  n.doc.nodesBetween(r, i, (c, d) => {
    if (c.isText) return;
    const f = Math.max(r, d), h = Math.min(i, d + c.nodeSize);
    l.push({
      node: c,
      from: f,
      to: h
    });
  });
  const a = i - r, u = l.filter((c) => s ? s.name === c.node.type.name : !0).filter((c) => Si(c.node.attrs, t, { strict: !1 }));
  return o ? !!u.length : u.reduce((c, d) => c + d.to - d.from, 0) >= a;
}
const fh = (n, e = {}) => ({ state: t, dispatch: r }) => Bo(t, zt(n, t.schema), e) ? mf(t, r) : !1, hh = () => ({ state: n, dispatch: e }) => ka(n, e), ph = (n) => ({ state: e, dispatch: t }) => {
  const r = zt(n, e.schema);
  return Ef(r)(e, t);
}, mh = () => ({ state: n, dispatch: e }) => xa(n, e);
function Pa(n, e) {
  return e.nodes[n] ? "node" : e.marks[n] ? "mark" : null;
}
function Ms(n, e) {
  const t = typeof e == "string" ? [e] : e;
  return Object.keys(n).reduce((r, i) => (t.includes(i) || (r[i] = n[i]), r), {});
}
const gh = (n, e) => ({ tr: t, state: r, dispatch: i }) => {
  let o = null, s = null;
  const l = Pa(typeof n == "string" ? n : n.name, r.schema);
  if (!l) return !1;
  l === "node" && (o = zt(n, r.schema)), l === "mark" && (s = In(n, r.schema));
  let a = !1;
  return t.selection.ranges.forEach((u) => {
    r.doc.nodesBetween(u.$from.pos, u.$to.pos, (c, d) => {
      o && o === c.type && (a = !0, i && t.setNodeMarkup(d, void 0, Ms(c.attrs, e))), s && c.marks.length && c.marks.forEach((f) => {
        s === f.type && (a = !0, i && t.addMark(d, d + c.nodeSize, s.create(Ms(f.attrs, e))));
      });
    });
  }), a;
}, yh = () => ({ tr: n, dispatch: e }) => (e && n.scrollIntoView(), !0), bh = () => ({ tr: n, dispatch: e }) => {
  if (e) {
    const t = new Mc(n.doc);
    n.setSelection(t);
  }
  return !0;
}, vh = () => ({ state: n, dispatch: e }) => ga(n, e), xh = () => ({ state: n, dispatch: e }) => va(n, e), wh = () => ({ state: n, dispatch: e }) => vf(n, e), kh = () => ({ state: n, dispatch: e }) => kf(n, e), Sh = () => ({ state: n, dispatch: e }) => wf(n, e);
function Ch(n, e, t = {}, r = {}) {
  return cr(n, e, {
    slice: !1,
    parseOptions: t,
    errorOnInvalidContent: r.errorOnInvalidContent
  });
}
const Nh = (n, { errorOnInvalidContent: e, emitUpdate: t = !0, parseOptions: r = {} } = {}) => ({ editor: i, tr: o, dispatch: s, commands: l }) => {
  const { doc: a } = o;
  if (r.preserveWhitespace !== "full") {
    const u = Ch(n, i.schema, r, { errorOnInvalidContent: e ?? i.options.enableContentCheck });
    if (s) {
      const c = Da(u) ? u.content : [u];
      o.replaceWith(0, a.content.size, c).setMeta("preventUpdate", !t);
    }
    return !0;
  }
  return s && o.setMeta("preventUpdate", !t), l.insertContentAt({
    from: 0,
    to: a.content.size
  }, n, {
    parseOptions: r,
    errorOnInvalidContent: e ?? i.options.enableContentCheck
  });
};
function Th(n, e) {
  const t = In(e, n.schema), { from: r, to: i, empty: o } = n.selection, s = [];
  o ? (n.storedMarks && s.push(...n.storedMarks), s.push(...n.selection.$head.marks())) : n.doc.nodesBetween(r, i, (a) => {
    s.push(...a.marks);
  });
  const l = s.find((a) => a.type.name === t.name);
  return l ? { ...l.attrs } : {};
}
function Eh(n, e) {
  const t = new af(n);
  return e.forEach((r) => {
    r.steps.forEach((i) => {
      t.step(i);
    });
  }), t;
}
function Mh(n, e) {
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
function _o(n) {
  return (e) => Mh(e.$from, n);
}
function Or(n, e, t) {
  return n.config[e] === void 0 && n.parent ? Or(n.parent, e, t) : typeof n.config[e] == "function" ? n.config[e].bind({
    ...t,
    parent: n.parent ? Or(n.parent, e, t) : null
  }) : n.config[e];
}
function Rh(n) {
  return typeof n == "function";
}
function co(n, e = void 0, ...t) {
  return Rh(n) ? e ? n.bind(e)(...t) : n(...t) : n;
}
function Oa(n) {
  return {
    baseExtensions: n.filter((e) => e.type === "extension"),
    nodeExtensions: n.filter((e) => e.type === "node"),
    markExtensions: n.filter((e) => e.type === "mark")
  };
}
function Ih(n, e, t) {
  const { from: r, to: i } = e, { blockSeparator: o = `

`, textSerializers: s = {} } = t || {};
  let l = "";
  return n.nodesBetween(r, i, (a, u, c, d) => {
    a.isBlock && u > r && (l += o);
    const f = s == null ? void 0 : s[a.type.name];
    if (f)
      return c && (l += f({
        node: a,
        pos: u,
        parent: c,
        index: d,
        range: e
      })), !1;
    if (a.isText) {
      var h;
      l += a == null || (h = a.text) === null || h === void 0 ? void 0 : h.slice(Math.max(r, u) - u, i - u);
    }
  }), l;
}
function Ah(n) {
  return Object.fromEntries(Object.entries(n.nodes).filter(([, e]) => e.spec.toText).map(([e, t]) => [e, t.spec.toText]));
}
function Dh(n, e = JSON.stringify) {
  const t = {};
  return n.filter((r) => {
    const i = e(r);
    return Object.prototype.hasOwnProperty.call(t, i) ? !1 : t[i] = !0;
  });
}
function $h(n) {
  const e = Dh(n);
  return e.length === 1 ? e : e.filter((t, r) => !e.filter((i, o) => o !== r).some((i) => t.oldRange.from >= i.oldRange.from && t.oldRange.to <= i.oldRange.to && t.newRange.from >= i.newRange.from && t.newRange.to <= i.newRange.to));
}
function Lh(n) {
  const { mapping: e, steps: t } = n, r = [];
  return e.maps.forEach((i, o) => {
    const s = [];
    if (i.ranges.length)
      i.forEach((l, a) => {
        s.push({
          from: l,
          to: a
        });
      });
    else {
      const { from: l, to: a } = t[o];
      if (l === void 0 || a === void 0) return;
      s.push({
        from: l,
        to: a
      });
    }
    s.forEach(({ from: l, to: a }) => {
      const u = e.slice(o).map(l, -1), c = e.slice(o).map(a), d = e.invert().map(u, -1), f = e.invert().map(c);
      r.push({
        oldRange: {
          from: d,
          to: f
        },
        newRange: {
          from: u,
          to: c
        }
      });
    });
  }), $h(r);
}
function ai(n, e, t) {
  return Object.fromEntries(Object.entries(t).filter(([r]) => {
    const i = n.find((o) => o.type === e && o.name === r);
    return i ? i.attribute.keepOnSplit : !1;
  }));
}
function zh(n, e, t = {}) {
  const { empty: r, ranges: i } = n.selection, o = e ? In(e, n.schema) : null;
  if (r) return !!(n.storedMarks || n.selection.$from.marks()).filter((c) => o ? o.name === c.type.name : !0).find((c) => Si(c.attrs, t, { strict: !1 }));
  let s = 0;
  const l = [];
  if (i.forEach(({ $from: c, $to: d }) => {
    const f = c.pos, h = d.pos;
    n.doc.nodesBetween(f, h, (m, g) => {
      if (o && m.inlineContent && !m.type.allowsMarkType(o)) return !1;
      if (!m.isText && !m.marks.length) return;
      const v = Math.max(f, g), y = Math.min(h, g + m.nodeSize), x = y - v;
      s += x, l.push(...m.marks.map((C) => ({
        mark: C,
        from: v,
        to: y
      })));
    });
  }), s === 0) return !1;
  const a = l.filter((c) => o ? o.name === c.mark.type.name : !0).filter((c) => Si(c.mark.attrs, t, { strict: !1 })).reduce((c, d) => c + d.to - d.from, 0), u = l.filter((c) => o ? c.mark.type !== o && c.mark.type.excludes(o) : !0).reduce((c, d) => c + d.to - d.from, 0);
  return (a > 0 ? a + u : a) >= s;
}
function Ui(n, e) {
  const { nodeExtensions: t } = Oa(e), r = t.find((o) => o.name === n);
  if (!r) return !1;
  const i = co(Or(r, "group", {
    name: r.name,
    options: r.options,
    storage: r.storage
  }));
  return typeof i != "string" ? !1 : i.split(" ").includes("list");
}
function Fa(n, { checkChildren: e = !0, ignoreWhitespace: t = !1 } = {}) {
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
      i !== !1 && (Fa(o, {
        ignoreWhitespace: t,
        checkChildren: e
      }) || (i = !1));
    }), i;
  }
  return !1;
}
function Ph(n, e, t) {
  const { selection: r } = e;
  let i = null;
  if (Ra(r) && (i = r.$cursor), i) {
    var o;
    const l = (o = n.storedMarks) !== null && o !== void 0 ? o : i.marks();
    return i.parent.type.allowsMarkType(t) && (!!t.isInSet(l) || !l.some((a) => a.type.excludes(t)));
  }
  const { ranges: s } = r;
  return s.some(({ $from: l, $to: a }) => {
    let u = l.depth === 0 ? n.doc.inlineContent && n.doc.type.allowsMarkType(t) : !1;
    return n.doc.nodesBetween(l.pos, a.pos, (c, d, f) => {
      if (u) return !1;
      if (c.isInline) {
        const h = !f || f.type.allowsMarkType(t), m = !!t.isInSet(c.marks) || !c.marks.some((g) => g.type.excludes(t));
        u = h && m;
      }
      return !u;
    }), u;
  });
}
const Oh = (n, e = {}) => ({ tr: t, state: r, dispatch: i }) => {
  const { selection: o } = t, { empty: s, ranges: l } = o, a = In(n, r.schema);
  if (i)
    if (s) {
      const u = Th(r, a);
      t.addStoredMark(a.create({
        ...u,
        ...e
      }));
    } else l.forEach((u) => {
      const c = u.$from.pos, d = u.$to.pos;
      r.doc.nodesBetween(c, d, (f, h) => {
        const m = Math.max(h, c), g = Math.min(h + f.nodeSize, d);
        f.marks.find((v) => v.type === a) ? f.marks.forEach((v) => {
          a === v.type && t.addMark(m, g, a.create({
            ...v.attrs,
            ...e
          }));
        }) : t.addMark(m, g, a.create(e));
      });
    });
  return Ph(r, t, a);
}, Fh = (n, e) => ({ tr: t }) => (t.setMeta(n, e), !0), Bh = (n, e = {}) => ({ state: t, dispatch: r, chain: i }) => {
  const o = zt(n, t.schema);
  let s;
  return t.selection.$anchor.sameParent(t.selection.$head) && (s = t.selection.$anchor.parent.attrs), o.isTextblock ? i().command(({ commands: l }) => Cs(o, {
    ...s,
    ...e
  })(t) ? !0 : l.clearNodes()).command(({ state: l }) => Cs(o, {
    ...s,
    ...e
  })(l, r)).run() : (console.warn('[tiptap warn]: Currently "setNode()" only supports text block nodes.'), !1);
}, _h = (n) => ({ tr: e, dispatch: t }) => {
  if (t) {
    const { doc: r } = e, i = Pn(n, 0, r.content.size), o = ir.create(r, i);
    e.setSelection(o);
  }
  return !0;
}, Hh = (n, e) => ({ tr: t, state: r, dispatch: i }) => {
  const { selection: o } = r;
  let s, l;
  return typeof e == "number" ? (s = e, l = e) : e && "from" in e && "to" in e ? (s = e.from, l = e.to) : (s = o.from, l = o.to), i && t.doc.nodesBetween(s, l, (a, u) => {
    a.isText || t.setNodeMarkup(u, void 0, {
      ...a.attrs,
      dir: n
    });
  }), !0;
}, Kh = (n) => ({ tr: e, dispatch: t }) => {
  if (t) {
    const { doc: r } = e, { from: i, to: o } = typeof n == "number" ? {
      from: n,
      to: n
    } : n, s = en.atStart(r).from, l = en.atEnd(r).to, a = Pn(i, s, l), u = Pn(o, s, l), c = en.create(r, a, u);
    e.setSelection(c);
  }
  return !0;
}, jh = (n) => ({ state: e, dispatch: t }) => {
  const r = zt(n, e.schema);
  return If(r)(e, t);
};
function Rs(n, e) {
  const t = n.storedMarks || n.selection.$to.parentOffset && n.selection.$from.marks();
  if (t) {
    const r = t.filter((i) => e == null ? void 0 : e.includes(i.type.name));
    n.tr.ensureMarks(r);
  }
}
const Wh = ({ keepMarks: n = !0 } = {}) => ({ tr: e, state: t, dispatch: r, editor: i }) => {
  const { selection: o, doc: s } = e, { $from: l, $to: a } = o, u = i.extensionManager.attributes, c = ai(u, l.node().type.name, l.node().attrs);
  if (o instanceof ir && o.node.isBlock)
    return !l.parentOffset || !yn(s, l.pos) ? !1 : (r && (n && Rs(t, i.extensionManager.splittableMarks), e.split(l.pos).scrollIntoView()), !0);
  if (!l.parent.isBlock) return !1;
  const d = a.parentOffset === a.parent.content.size, f = l.depth === 0 ? void 0 : La(l.node(-1).contentMatchAt(l.indexAfter(-1)));
  let h = d && f ? [{
    type: f,
    attrs: c
  }] : void 0, m = yn(e.doc, e.mapping.map(l.pos), 1, h);
  if (!h && !m && yn(e.doc, e.mapping.map(l.pos), 1, f ? [{ type: f }] : void 0) && (m = !0, h = f ? [{
    type: f,
    attrs: c
  }] : void 0), r) {
    if (m && (o instanceof en && e.deleteSelection(), e.split(e.mapping.map(l.pos), 1, h), f && !d && !l.parentOffset && l.parent.type !== f)) {
      const g = e.mapping.map(l.before()), v = e.doc.resolve(g);
      l.node(-1).canReplaceWith(v.index(), v.index() + 1, f) && e.setNodeMarkup(e.mapping.map(l.before()), f);
    }
    n && Rs(t, i.extensionManager.splittableMarks), e.scrollIntoView();
  }
  return m;
}, qh = (n, e = {}) => ({ tr: t, state: r, dispatch: i, editor: o }) => {
  const s = zt(n, r.schema), { $from: l, $to: a } = r.selection, u = r.selection.node;
  if (u && u.isBlock || l.depth < 2 || !l.sameParent(a)) return !1;
  const c = l.node(-1);
  if (c.type !== s) return !1;
  const d = o.extensionManager.attributes;
  if (l.parent.content.size === 0 && l.node(-1).childCount === l.indexAfter(-1)) {
    if (l.depth === 2 || l.node(-3).type !== s || l.index(-2) !== l.node(-2).childCount - 1) return !1;
    if (i) {
      var f;
      let y = Z.empty;
      const x = l.index(-1) ? 1 : l.index(-2) ? 2 : 3;
      for (let D = l.depth - x; D >= l.depth - 3; D -= 1) y = Z.from(l.node(D).copy(y));
      const C = l.indexAfter(-1) < l.node(-2).childCount ? 1 : l.indexAfter(-2) < l.node(-3).childCount ? 2 : 3, k = {
        ...ai(d, l.node().type.name, l.node().attrs),
        ...e
      }, N = ((f = s.contentMatch.defaultType) === null || f === void 0 ? void 0 : f.createAndFill(k)) || void 0;
      y = y.append(Z.from(s.createAndFill(null, N) || void 0));
      const T = l.before(l.depth - (x - 1));
      t.replace(T, l.after(-C), new ye(y, 4 - x, 0));
      let $ = -1;
      t.doc.nodesBetween(T, t.doc.content.size, (D, w) => {
        if ($ > -1) return !1;
        D.isTextblock && D.content.size === 0 && ($ = w + 1);
      }), $ > -1 && t.setSelection(en.near(t.doc.resolve($))), t.scrollIntoView();
    }
    return !0;
  }
  const h = a.pos === l.end() ? c.contentMatchAt(0).defaultType : null, m = {
    ...ai(d, c.type.name, c.attrs),
    ...e
  }, g = {
    ...ai(d, l.node().type.name, l.node().attrs),
    ...e
  };
  t.delete(l.pos, a.pos);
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
  if (!yn(t.doc, l.pos, 2)) return !1;
  if (i) {
    const { selection: y, storedMarks: x } = r, { splittableMarks: C } = o.extensionManager, k = x || y.$to.parentOffset && y.$from.marks();
    if (t.split(l.pos, 2, v).scrollIntoView(), !k || !i) return !0;
    const N = k.filter((T) => C.includes(T.type.name));
    t.ensureMarks(N);
  }
  return !0;
};
function Is(n) {
  return !n || n === "1" ? null : n;
}
function Ba(n, e) {
  return Is(n) === Is(e);
}
const Ji = (n, e) => {
  const t = _o((o) => o.type === e)(n.selection);
  if (!t) return !0;
  const r = n.doc.resolve(Math.max(0, t.pos - 1)).before(t.depth);
  if (r === void 0) return !0;
  const i = n.doc.nodeAt(r);
  return !(t.node.type === (i == null ? void 0 : i.type) && Kn(n.doc, t.pos)) || !Ba(t.node.attrs.type, i == null ? void 0 : i.attrs.type) || n.join(t.pos), !0;
}, Gi = (n, e) => {
  const t = _o((o) => o.type === e)(n.selection);
  if (!t) return !0;
  const r = n.doc.resolve(t.start).after(t.depth);
  if (r === void 0) return !0;
  const i = n.doc.nodeAt(r);
  return !(t.node.type === (i == null ? void 0 : i.type) && Kn(n.doc, r)) || !Ba(t.node.attrs.type, i == null ? void 0 : i.attrs.type) || n.join(r), !0;
};
function Vh(n) {
  const e = n.doc, t = e.firstChild;
  if (!t) return null;
  const r = e.resolve(1), i = e.resolve(t.nodeSize - 1);
  return en.between(r, i);
}
const Yh = (n, e, t, r = {}) => ({ editor: i, tr: o, state: s, dispatch: l, chain: a, commands: u, can: c }) => {
  const { extensions: d, splittableMarks: f } = i.extensionManager, h = zt(n, s.schema), m = zt(e, s.schema), { selection: g, storedMarks: v } = s, { $from: y, $to: x } = g, C = y.blockRange(x), k = v || g.$to.parentOffset && g.$from.marks();
  if (!C) return !1;
  const N = _o((j) => Ui(j.type.name, d))(g), T = g.from === 0 && g.to === s.doc.content.size, $ = s.doc.content.content, D = $.length === 1 ? $[0] : null, w = T && D && Ui(D.type.name, d) ? {
    node: D,
    pos: 0
  } : null, M = N ?? w, A = !!N && C.depth >= 1 && C.depth - N.depth <= 1, L = !!w;
  if ((A || L) && M) {
    if (M.node.type === h)
      return T && L ? a().command(({ tr: j, dispatch: W }) => {
        const le = Vh(j);
        return le ? (j.setSelection(le), W && W(j), !0) : !1;
      }).liftListItem(m).run() : u.liftListItem(m);
    if (Ui(M.node.type.name, d) && h.validContent(M.node.content)) return a().command(() => (o.setNodeMarkup(M.pos, h), !0)).command(() => Ji(o, h)).command(() => Gi(o, h)).run();
  }
  return !t || !k || !l ? a().command(() => c().wrapInList(h, r) ? !0 : u.clearNodes()).wrapInList(h, r).command(() => Ji(o, h)).command(() => Gi(o, h)).run() : a().command(() => {
    const j = c().wrapInList(h, r), W = k.filter((le) => f.includes(le.type.name));
    return o.ensureMarks(W), j ? !0 : u.clearNodes();
  }).wrapInList(h, r).command(() => Ji(o, h)).command(() => Gi(o, h)).run();
}, Uh = (n, e = {}, t = {}) => ({ state: r, commands: i }) => {
  const { extendEmptyMarkRange: o = !1 } = t, s = In(n, r.schema);
  return zh(r, s, e) ? i.unsetMark(s, { extendEmptyMarkRange: o }) : i.setMark(s, e);
}, Jh = (n, e, t = {}) => ({ state: r, commands: i }) => {
  const o = zt(n, r.schema), s = zt(e, r.schema), l = Bo(r, o, t);
  let a;
  return r.selection.$anchor.sameParent(r.selection.$head) && (a = r.selection.$anchor.parent.attrs), l ? i.setNode(s, a) : i.setNode(o, {
    ...a,
    ...t
  });
}, Gh = (n, e = {}) => ({ state: t, commands: r }) => {
  const i = zt(n, t.schema);
  return Bo(t, i, e) ? r.lift(i) : r.wrapIn(i, e);
}, Xh = () => ({ state: n, dispatch: e }) => {
  const t = n.plugins;
  for (let r = 0; r < t.length; r += 1) {
    const i = t[r];
    let o;
    if (i.spec.isInputRules && (o = i.getState(n))) {
      if (e) {
        const s = n.tr, l = o.transform;
        for (let a = l.steps.length - 1; a >= 0; a -= 1) s.step(l.steps[a].invert(l.docs[a]));
        if (o.text) {
          const a = s.doc.resolve(o.from).marks();
          s.replaceWith(o.from, o.to, n.schema.text(o.text, a));
        } else s.delete(o.from, o.to);
      }
      return !0;
    }
  }
  return !1;
}, Zh = (n = {}) => ({ tr: e, dispatch: t, editor: r }) => {
  const { ignoreClearable: i = !1 } = n, { selection: o } = e, { empty: s, ranges: l } = o;
  if (s) return !0;
  const { nonClearableMarks: a } = r.extensionManager;
  if (t) {
    const u = Object.values(r.schema.marks).filter((c) => i || !a.includes(c.name));
    l.forEach((c) => {
      for (const d of u) e.removeMark(c.$from.pos, c.$to.pos, d);
    });
  }
  return !0;
}, Qh = (n, e = {}) => ({ tr: t, state: r, dispatch: i }) => {
  const { extendEmptyMarkRange: o = !1 } = e, { selection: s } = t, l = In(n, r.schema), { $from: a, empty: u, ranges: c } = s;
  if (!i) return !0;
  if (u && o) {
    var d;
    let { from: f, to: h } = s;
    const m = Ma(a, l, (d = a.marks().find((g) => g.type === l)) === null || d === void 0 ? void 0 : d.attrs);
    m && (f = m.from, h = m.to), t.removeMark(f, h, l);
  } else c.forEach((f) => {
    t.removeMark(f.$from.pos, f.$to.pos, l);
  });
  return t.removeStoredMark(l), !0;
}, ep = (n) => ({ tr: e, state: t, dispatch: r }) => {
  const { selection: i } = t;
  let o, s;
  return typeof n == "number" ? (o = n, s = n) : n && "from" in n && "to" in n ? (o = n.from, s = n.to) : (o = i.from, s = i.to), r && e.doc.nodesBetween(o, s, (l, a) => {
    if (l.isText) return;
    const u = { ...l.attrs };
    delete u.dir, e.setNodeMarkup(a, void 0, u);
  }), !0;
}, tp = (n, e = {}) => ({ tr: t, state: r, dispatch: i }) => {
  let o = null, s = null;
  const l = Pa(typeof n == "string" ? n : n.name, r.schema);
  if (!l) return !1;
  l === "node" && (o = zt(n, r.schema)), l === "mark" && (s = In(n, r.schema));
  let a = !1;
  return t.selection.ranges.forEach((u) => {
    const c = u.$from.pos, d = u.$to.pos;
    let f, h, m, g;
    t.selection.empty ? r.doc.nodesBetween(c, d, (v, y) => {
      o && o === v.type && (a = !0, m = Math.max(y, c), g = Math.min(y + v.nodeSize, d), f = y, h = v);
    }) : r.doc.nodesBetween(c, d, (v, y) => {
      y < c && o && o === v.type && (a = !0, m = Math.max(y, c), g = Math.min(y + v.nodeSize, d), f = y, h = v), y >= c && y <= d && (o && o === v.type && (a = !0, i && t.setNodeMarkup(y, void 0, {
        ...v.attrs,
        ...e
      })), s && v.marks.length && v.marks.forEach((x) => {
        if (s === x.type && (a = !0, i)) {
          const C = Math.max(y, c), k = Math.min(y + v.nodeSize, d);
          t.addMark(C, k, s.create({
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
  }), a;
}, np = new un("__tiptap_decorations__"), rp = (n) => ({ tr: e, dispatch: t }) => (t && e.setMeta(np, {
  type: "force",
  name: n
}), !0), ip = (n, e = {}) => ({ state: t, dispatch: r }) => {
  const i = zt(n, t.schema);
  return Sf(i, e)(t, r);
}, op = (n, e = {}) => ({ state: t, dispatch: r }) => {
  const i = zt(n, t.schema);
  return Cf(i, e)(t, r);
};
var sp = /* @__PURE__ */ gd({
  blur: () => Df,
  clearContent: () => $f,
  clearNodes: () => Lf,
  command: () => zf,
  createParagraphNear: () => Pf,
  cut: () => Of,
  deleteCurrentNode: () => Ff,
  deleteNode: () => Bf,
  deleteRange: () => _f,
  deleteSelection: () => jf,
  enter: () => Wf,
  exitCode: () => qf,
  extendMarkRange: () => Yf,
  first: () => Uf,
  focus: () => Xf,
  forEach: () => Zf,
  insertContent: () => Qf,
  insertContentAt: () => eh,
  insertDefaultBlock: () => th,
  joinBackward: () => ih,
  joinDown: () => rh,
  joinForward: () => oh,
  joinItemBackward: () => sh,
  joinItemForward: () => lh,
  joinTextblockBackward: () => ah,
  joinTextblockForward: () => ch,
  joinUp: () => nh,
  keyboardShortcut: () => dh,
  lift: () => fh,
  liftEmptyBlock: () => hh,
  liftListItem: () => ph,
  newlineInCode: () => mh,
  resetAttributes: () => gh,
  scrollIntoView: () => yh,
  selectAll: () => bh,
  selectNodeBackward: () => vh,
  selectNodeForward: () => xh,
  selectParentNode: () => wh,
  selectTextblockEnd: () => kh,
  selectTextblockStart: () => Sh,
  setContent: () => Nh,
  setMark: () => Oh,
  setMeta: () => Fh,
  setNode: () => Bh,
  setNodeSelection: () => _h,
  setTextDirection: () => Hh,
  setTextSelection: () => Kh,
  sinkListItem: () => jh,
  splitBlock: () => Wh,
  splitListItem: () => qh,
  toggleList: () => Yh,
  toggleMark: () => Uh,
  toggleNode: () => Jh,
  toggleWrap: () => Gh,
  undoInputRule: () => Xh,
  unsetAllMarks: () => Zh,
  unsetMark: () => Qh,
  unsetTextDirection: () => ep,
  updateAttributes: () => tp,
  updateDecorations: () => rp,
  wrapIn: () => ip,
  wrapInList: () => op
});
typeof process < "u" && process.env.NODE_ENV;
function lp(n) {
  return Object.prototype.toString.call(n).slice(8, -1);
}
function ii(n) {
  return lp(n) !== "Object" ? !1 : n.constructor === Object && Object.getPrototypeOf(n) === Object.prototype;
}
function _a(n, e) {
  const t = { ...n };
  return ii(n) && ii(e) && Object.keys(e).forEach((r) => {
    ii(e[r]) && ii(n[r]) ? t[r] = _a(n[r], e[r]) : t[r] = e[r];
  }), t;
}
var Ha = class {
  constructor(n = {}) {
    this.type = "extendable", this.parent = null, this.child = null, this.name = "", this.config = { name: this.name }, this.config = {
      ...this.config,
      ...n
    }, this.name = this.config.name;
  }
  get options() {
    return { ...co(Or(this, "addOptions", { name: this.name })) };
  }
  get storage() {
    return { ...co(Or(this, "addStorage", {
      name: this.name,
      options: this.options
    })) };
  }
  configure(n = {}) {
    const e = this.extend({
      ...this.config,
      addOptions: () => _a(this.options, n)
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
}, ap = class Ka extends Ha {
  constructor(...e) {
    super(...e), this.type = "mark";
  }
  /**
  * Create a new Mark instance
  * @param config - Mark configuration object or a function that returns a configuration object
  */
  static create(e = {}) {
    const t = typeof e == "function" ? e() : e;
    return new Ka(t);
  }
  static handleExit({ editor: e, mark: t }) {
    const { tr: r } = e.state, i = e.state.selection.$from;
    if (i.pos === i.end()) {
      const o = i.marks();
      if (!o.find((l) => (l == null ? void 0 : l.type.name) === t.name)) return !1;
      const s = o.find((l) => (l == null ? void 0 : l.type.name) === t.name);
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
}, nn = class ja extends Ha {
  constructor(...e) {
    super(...e), this.type = "extension";
  }
  /**
  * Create a new Extension instance
  * @param config - Extension configuration object or a function that returns a configuration object
  */
  static create(e = {}) {
    const t = typeof e == "function" ? e() : e;
    return new ja(t);
  }
  configure(e) {
    return super.configure(e);
  }
  extend(e) {
    const t = typeof e == "function" ? e() : e;
    return super.extend(t);
  }
};
nn.create({
  name: "clipboardTextSerializer",
  addOptions() {
    return { blockSeparator: void 0 };
  },
  addProseMirrorPlugins() {
    return [new vn({
      key: new un("clipboardTextSerializer"),
      props: { clipboardTextSerializer: () => {
        const { editor: n } = this, { state: e, schema: t } = n, { doc: r, selection: i } = e, o = Ah(t), { blockSeparator: s } = this.options, l = {
          ...s !== void 0 ? { blockSeparator: s } : {},
          textSerializers: o
        };
        return [...i.ranges].sort((a, u) => a.$from.pos - u.$from.pos).map(({ $from: a, $to: u }) => Ih(r, {
          from: a.pos,
          to: u.pos
        }, l)).join(s ?? `

`);
      } }
    })];
  }
});
nn.create({
  name: "commands",
  addCommands() {
    return { ...sp };
  }
});
nn.create({
  name: "delete",
  onUpdate({ transaction: n, appendedTransactions: e }) {
    var t, r;
    const i = () => {
      var o, s, l;
      if ((o = (s = this.editor.options.coreExtensionOptions) === null || s === void 0 || (s = s.delete) === null || s === void 0 || (l = s.filterTransaction) === null || l === void 0 ? void 0 : l.call(s, n)) !== null && o !== void 0 ? o : n.getMeta("y-sync$")) return;
      const a = Eh(n.before, [n, ...e]);
      Lh(a).forEach((c) => {
        a.mapping.mapResult(c.oldRange.from).deletedAfter && a.mapping.mapResult(c.oldRange.to).deletedBefore && a.before.nodesBetween(c.oldRange.from, c.oldRange.to, (d, f) => {
          const h = f + d.nodeSize - 2, m = c.oldRange.from <= f && h <= c.oldRange.to;
          this.editor.emit("delete", {
            type: "node",
            node: d,
            from: f,
            to: h,
            newFrom: a.mapping.map(f),
            newTo: a.mapping.map(h),
            deletedRange: c.oldRange,
            newRange: c.newRange,
            partial: !m,
            editor: this.editor,
            transaction: n,
            combinedTransform: a
          });
        });
      });
      const u = a.mapping;
      a.steps.forEach((c, d) => {
        if (c instanceof sn) {
          var f, h;
          const m = u.slice(d).map(c.from, -1), g = u.slice(d).map(c.to), v = u.invert().map(m, -1), y = u.invert().map(g), x = m > 0 ? (f = a.doc.nodeAt(m - 1)) === null || f === void 0 ? void 0 : f.marks.some((k) => k.eq(c.mark)) : !1, C = (h = a.doc.nodeAt(g)) === null || h === void 0 ? void 0 : h.marks.some((k) => k.eq(c.mark));
          this.editor.emit("delete", {
            type: "mark",
            mark: c.mark,
            from: c.from,
            to: c.to,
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
            combinedTransform: a
          });
        }
      });
    };
    !((t = (r = this.editor.options.coreExtensionOptions) === null || r === void 0 || (r = r.delete) === null || r === void 0 ? void 0 : r.async) !== null && t !== void 0) || t ? setTimeout(i, 0) : i();
  }
});
nn.create({
  name: "drop",
  addProseMirrorPlugins() {
    return [new vn({
      key: new un("tiptapDrop"),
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
nn.create({
  name: "editable",
  addProseMirrorPlugins() {
    return [new vn({
      key: new un("editable"),
      props: { editable: () => this.editor.options.editable }
    })];
  }
});
const cp = new un("focusEvents");
nn.create({
  name: "focusEvents",
  addProseMirrorPlugins() {
    const { editor: n } = this;
    return [new vn({
      key: cp,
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
nn.create({
  name: "keymap",
  addKeyboardShortcuts() {
    const n = () => this.editor.commands.first(({ commands: s }) => [
      () => s.undoInputRule(),
      () => s.command(({ tr: l }) => {
        const { selection: a, doc: u } = l, { empty: c, $anchor: d } = a, { pos: f, parent: h } = d, m = d.parent.isTextblock && f > 0 ? l.doc.resolve(f - 1) : d, g = m.parent.type.spec.isolating, v = d.pos - d.parentOffset, y = g && m.parent.childCount === 1 ? v === d.pos : Qn.atStart(u).from === f;
        return !c || !h.type.isTextblock || h.textContent.length || !y || y && d.parent.type.name === "paragraph" ? !1 : s.clearNodes();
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
    return Ci() || za() ? o : i;
  },
  addProseMirrorPlugins() {
    return [new vn({
      key: new un("clearDocument"),
      appendTransaction: (n, e, t) => {
        if (n.some((h) => h.getMeta("composition"))) return;
        const r = n.some((h) => h.docChanged) && !e.doc.eq(t.doc), i = n.some((h) => h.getMeta("preventClearDocument"));
        if (!r || i) return;
        const { empty: o, from: s, to: l } = e.selection, a = Qn.atStart(e.doc).from, u = Qn.atEnd(e.doc).to;
        if (o || !(s === a && l === u) || !Fa(t.doc)) return;
        const c = t.tr, d = Na({
          state: t,
          transaction: c
        }), { commands: f } = new Af({
          editor: this.editor,
          state: d
        });
        if (f.clearNodes(), !!c.steps.length)
          return c;
      }
    })];
  }
});
nn.create({
  name: "paste",
  addProseMirrorPlugins() {
    return [new vn({
      key: new un("tiptapPaste"),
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
nn.create({
  name: "tabindex",
  addOptions() {
    return { value: void 0 };
  },
  addProseMirrorPlugins() {
    return [new vn({
      key: new un("tabindex"),
      props: { attributes: () => {
        var n;
        return !this.editor.isEditable && this.options.value === void 0 ? {} : { tabindex: (n = this.options.value) !== null && n !== void 0 ? n : "0" };
      } }
    })];
  }
});
nn.create({
  name: "textDirection",
  addOptions() {
    return { direction: void 0 };
  },
  addGlobalAttributes() {
    if (!this.options.direction) return [];
    const { nodeExtensions: n } = Oa(this.extensions);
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
    return [new vn({
      key: new un("textDirection"),
      props: { attributes: () => {
        const n = this.options.direction;
        return n ? { dir: n } : {};
      } }
    })];
  }
});
const up = /* @__PURE__ */ new Set(["b", "strong", "i", "em", "u", "s", "strike", "br", "div", "p", "span", "a"]), dp = /* @__PURE__ */ new Set([
  "font-family",
  "font-size",
  "font-weight",
  "font-style",
  "text-decoration",
  "text-align",
  "color"
]), fp = /^(https?:\/\/|mailto:)/i;
function hp(n) {
  if (!n) return "";
  const e = [];
  for (const t of n.split(";")) {
    const r = t.indexOf(":");
    if (r < 0) continue;
    const i = t.slice(0, r).trim().toLowerCase(), o = t.slice(r + 1).trim();
    dp.has(i) && o && e.push(`${i}: ${o}`);
  }
  return e.join("; ");
}
function uo(n) {
  if (n.nodeType === Node.TEXT_NODE) return n;
  if (n.nodeType !== Node.ELEMENT_NODE) return document.createTextNode("");
  const e = n, t = e.tagName.toLowerCase(), r = () => {
    const l = document.createDocumentFragment();
    for (const a of Array.from(e.childNodes)) l.appendChild(uo(a));
    return l;
  };
  if (!up.has(t)) return r();
  if (t === "a") {
    const l = e.getAttribute("href") || "";
    if (!fp.test(l)) return r();
  }
  const i = document.createElement(t), o = e.getAttribute("style"), s = hp(o || "");
  if (s && i.setAttribute("style", s), t === "span") {
    const l = e.getAttribute("data-text-style");
    l && i.setAttribute("data-text-style", l);
  }
  if (t === "a") {
    i.setAttribute("href", e.getAttribute("href"));
    const l = e.getAttribute("target"), a = e.getAttribute("rel");
    l && i.setAttribute("target", l), a && i.setAttribute("rel", a);
  }
  for (const l of Array.from(e.childNodes)) i.appendChild(uo(l));
  return i;
}
function Wa(n) {
  return n.replace(/&nbsp;/g, " ").replace(/\u00A0/g, " ");
}
function pp(n) {
  const e = Wa(n);
  if (!e || !e.includes("<")) return e;
  const t = document.createElement("template");
  t.innerHTML = e;
  const r = document.createDocumentFragment();
  for (const s of Array.from(t.content.childNodes)) r.appendChild(uo(s));
  const i = document.createElement("div");
  return i.appendChild(r), i.innerHTML.replace(/<strong(\s|>)/gi, "<b$1").replace(/<\/strong>/gi, "</b>").replace(/<em(\s|>)/gi, "<i$1").replace(/<\/em>/gi, "</i>").replace(/<p([^>]*)><\/p>/gi, "<p$1><br></p>");
}
function hg(n) {
  const e = Wa(n);
  if (!e || !e.includes("<")) return e;
  const t = document.createElement("template");
  return t.innerHTML = e, (t.content.textContent || "").replace(/\u00A0/g, " ").replace(/[ \t]+\n/g, `
`).replace(/\n{3,}/g, `

`).trim();
}
function pg(n) {
  return n.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
function mp(n) {
  return n.replace(/<span data-type="token"[^>]*>\{\{([^{}]+)\}\}<\/span>/g, "{{$1}}");
}
function As(n) {
  return n.replace(/\{\{([^{}]+)\}\}/g, (e, t) => `<span data-type="token" data-field="${t}">{{${t}}}</span>`);
}
const gp = { text: "#52525b" }, yp = ({ node: n, selected: e, extension: t, editor: r, view: i, getPos: o }) => {
  var f;
  const s = n.attrs.field ?? "", l = t.options, a = ((f = l.resolve) == null ? void 0 : f.call(l, s)) ?? null, u = (a == null ? void 0 : a.color) ?? gp, c = (a == null ? void 0 : a.label) ?? `{{${s}}}`, d = a == null ? void 0 : a.nested;
  return /* @__PURE__ */ p(
    Nc,
    {
      as: "span",
      "data-type": "token",
      className: `rt-token inline-block ${e ? "rt-token-selected" : ""}`,
      style: {
        background: u.text,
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
        v && ir.isSelectable(v) && i.dispatch(i.state.tr.setSelection(new ir(g))), (y = l.onTokenClick) == null || y.call(l, s, h.currentTarget.getBoundingClientRect(), m);
      },
      children: d ? /* @__PURE__ */ p("span", { className: "rt-token-nested", children: c }) : c
    }
  );
}, bp = Bc.extend({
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
    return Cc(yp);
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
    return ["span", Sc({ "data-type": "token" }, e), `{{${n.attrs.field ?? ""}}}`];
  },
  renderText({ node: n }) {
    return `{{${n.attrs.field ?? ""}}}`;
  }
}), vp = 240, xp = 280, wp = ({ props: n, onApi: e }) => {
  const t = Di(), r = S(e);
  r.current = e, ce(() => {
    r.current(t);
  }, [t]);
  const i = S(null);
  ce(() => {
    var s;
    t.pointerDriven || bn((s = i.current) == null ? void 0 : s.querySelector(".ui-item-highlighted"));
  }, [t.highlightedIndex, t.pointerDriven]), ce(() => {
    n.items.length > 0 && t.highlightedIndex === -1 && t.setHighlighted(0, "keyboard");
  }, [n.items.length, t.highlightedIndex, t]);
  const o = Hr();
  return /* @__PURE__ */ p(Kr.Provider, { value: t, children: /* @__PURE__ */ p(
    "div",
    {
      role: "listbox",
      "data-token-popup": !0,
      className: "ui-menu rounded-lg shadow-xl p-1 flex flex-col min-w-[220px] overflow-y-auto",
      style: { width: xp, maxHeight: vp },
      onMouseDown: (s) => s.preventDefault(),
      children: /* @__PURE__ */ p("div", { ref: i, children: n.items.map((s) => /* @__PURE__ */ p(
        kp,
        {
          item: s,
          d: o,
          command: () => n.command({ field: s.key })
        },
        s.key
      )) })
    }
  ) });
}, kp = ({ item: n, d: e, command: t }) => {
  const { myIndex: r, highlighted: i, setPointer: o } = El({
    label: () => n.label,
    activate: t
  }), s = nt(), l = { padding: `${q(8, 12, s)}px ${q(12, 16, s)}px`, fontSize: q(12, 14, s) };
  return /* @__PURE__ */ I(
    "div",
    {
      role: "option",
      "aria-selected": i,
      style: l,
      className: `w-full text-left rounded flex items-center gap-2 outline-none cursor-pointer select-none ${e.itemDefault} ${i ? "ui-item-highlighted" : ""}`,
      onPointerEnter: () => o(r),
      onClick: t,
      children: [
        /* @__PURE__ */ p("span", { className: `${e.icon} shrink-0 flex items-center`, children: /* @__PURE__ */ p("span", { className: "block w-2 h-2 rounded-full", style: { background: n.color.text } }) }),
        /* @__PURE__ */ p("span", { className: "flex-1 truncate", children: n.label }),
        n.group && /* @__PURE__ */ p("span", { className: "shrink-0 text-[9px] uppercase tracking-wider", style: { color: n.color.text }, children: n.group })
      ]
    }
  );
}, Ds = () => {
  let n = null;
  const e = (r) => {
    n && (n.props = r, n.holder.style.display = r.items.length > 0 ? "" : "none", n.root.render(
      /* @__PURE__ */ p(wp, { props: r, onApi: (i) => {
        n.api = i;
      } })
    ));
  }, t = () => {
    var r;
    n != null && n.props && ((r = n.unmount) == null || r.call(n), n.unmount = n.props.mount(n.holder, {
      // The plugin anchors to the `@`-decoration's start; the caret sits at
      // its END, so shift the popup right by the anchor width — matches the
      // pre-TipTap popup, which anchored exactly at the caret.
      onPosition: ({ x: i, y: o, placement: s, strategy: l }) => {
        var c, d;
        if (!n) return;
        const a = (d = (c = n.props) == null ? void 0 : c.clientRect) == null ? void 0 : d.call(c), u = a && !s.endsWith("-end") ? a.width : 0;
        n.holder.style.position = l, n.holder.style.left = `${i + u}px`, n.holder.style.top = `${o}px`;
      }
    }));
  };
  return {
    onStart(r) {
      const i = document.createElement("div");
      i.style.zIndex = "10002";
      const o = _c(i);
      n = { holder: i, root: o, unmount: null, props: r, api: null }, t(), e(r);
    },
    onUpdate(r) {
      n && (e(r), t());
    },
    onKeyDown({ event: r }) {
      if (!(n != null && n.props) || !n.api) return !1;
      const { items: i, command: o } = n.props;
      if (i.length === 0) return !1;
      const s = n.api, l = r.key;
      if (l === "ArrowDown" || l === "ArrowUp") {
        r.preventDefault();
        const a = s.highlightedIndex, u = l === "ArrowDown" ? 1 : -1;
        return s.setHighlighted((a + u + i.length) % i.length, "keyboard"), !0;
      }
      if (l === "Enter" || l === "Tab") {
        if (l === "Enter" && cn(r)) return !1;
        r.preventDefault();
        const a = s.highlightedIndex, u = a >= 0 ? a : 0, c = s.items[u];
        return c ? c.activate() : i[u] && o({ field: i[u].key }), !0;
      }
      return !1;
    },
    onExit() {
      var r;
      n && ((r = n.unmount) == null || r.call(n), n.root.unmount(), n.holder.remove(), n = null);
    }
  };
}, Sp = ap.create({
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
}), ci = new un("retainedSelectionHighlight"), Cp = nn.create({
  name: "retainedSelectionHighlight",
  addProseMirrorPlugins() {
    return [
      new vn({
        key: ci,
        state: {
          init: () => ({ held: !1, decorations: Yr.empty }),
          apply(n, e) {
            const t = n.getMeta(ci), r = t ? t.held : e.held;
            if (!r) return { held: !1, decorations: Yr.empty };
            const { from: i, to: o, empty: s } = n.selection;
            return {
              held: r,
              decorations: s ? Yr.empty : Yr.create(n.doc, [Rc.inline(i, o, { class: "rt-retained-selection" })])
            };
          }
        },
        props: {
          decorations(n) {
            var e;
            return (e = ci.getState(n)) == null ? void 0 : e.decorations;
          }
        }
      })
    ];
  }
}), mg = {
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
function qa(n, e) {
  const t = n.state.doc.resolve(e).nodeBefore;
  return t && t.type.name === "token" ? t.attrs.field ?? "" : null;
}
function Np(n) {
  const e = n.state.selection.$from, t = e.nodeBefore;
  if (!(t != null && t.isText)) return null;
  const r = t.text || "", i = r.lastIndexOf(".");
  if (i < 0) return null;
  const o = e.pos - r.length + i, s = qa(n, o);
  return s == null ? null : { chipKey: s, dotPos: o };
}
const Tp = rt.forwardRef(({
  value: n,
  onChange: e,
  placeholder: t,
  disabled: r,
  className: i,
  label: o,
  labelledBy: s,
  onStateChange: l,
  resolveToken: a,
  suggestionItems: u,
  attributeItems: c,
  onTokenClick: d,
  onSelectionChange: f
}, h) => {
  const m = Pt(), g = (m == null ? void 0 : m.mode) ?? "dark", v = (m == null ? void 0 : m.accent) ?? "zinc", y = S(a);
  y.current = a;
  const x = S(u);
  x.current = u;
  const C = S(c);
  C.current = c;
  const k = S(d);
  k.current = d;
  const N = S(f);
  N.current = f;
  const T = S(null), $ = S(null), D = S(e);
  D.current = e;
  const w = S(r);
  w.current = r;
  const M = S(l);
  M.current = l;
  const A = S(null), L = (P) => {
    var B;
    const F = P.getAttributes("textStyle"), pe = P.getAttributes("reportTextStyle"), { from: E, to: G, empty: me } = P.state.selection;
    let Te = !1, Re = !1, Be = !1;
    if (!me) {
      const te = /* @__PURE__ */ new Set(), U = /* @__PURE__ */ new Set(), be = /* @__PURE__ */ new Set();
      P.state.doc.nodesBetween(E, G, (xe) => {
        if (!xe.isText) return;
        const Me = xe.marks.find((Qe) => Qe.type.name === "textStyle");
        te.add((Me == null ? void 0 : Me.attrs.fontFamily) || ""), U.add((Me == null ? void 0 : Me.attrs.fontSize) || "");
        const ie = xe.marks.find((Qe) => Qe.type.name === "reportTextStyle");
        be.add((ie == null ? void 0 : ie.attrs.styleId) || "");
      }), Te = te.size > 1, Re = U.size > 1, Be = be.size > 1;
    }
    const Ae = {
      bold: P.isActive("bold"),
      italic: P.isActive("italic"),
      underline: P.isActive("underline"),
      strike: P.isActive("strike"),
      link: P.isActive("link"),
      color: F.color || "",
      fontFamily: F.fontFamily || "",
      fontSize: F.fontSize || "",
      textStyle: pe.styleId || "",
      hasSelection: !me,
      fontFamilyMixed: Te,
      fontSizeMixed: Re,
      textStyleMixed: Be
    }, ke = A.current;
    ke && ke.bold === Ae.bold && ke.italic === Ae.italic && ke.underline === Ae.underline && ke.strike === Ae.strike && ke.link === Ae.link && ke.color === Ae.color && ke.fontFamily === Ae.fontFamily && ke.fontSize === Ae.fontSize && ke.textStyle === Ae.textStyle && ke.hasSelection === Ae.hasSelection && ke.fontFamilyMixed === Ae.fontFamilyMixed && ke.fontSizeMixed === Ae.fontSizeMixed && ke.textStyleMixed === Ae.textStyleMixed || (A.current = Ae, (B = M.current) == null || B.call(M, Ae));
  }, j = (P) => {
    var me;
    const F = P.state.selection;
    let pe = null;
    F instanceof ir && F.node.type.name === "token" ? (pe = { key: F.node.attrs.field ?? "", pos: F.from }, T.current = F.from) : T.current != null && (T.current = P.state.tr.mapping.map(T.current));
    const E = $.current, G = E && pe && E.key === pe.key && E.pos === pe.pos;
    !E && !pe || G || ($.current = pe, (me = N.current) == null || me.call(N, pe));
  }, W = (P) => {
    const F = pp(mp(P));
    return /^(<p[^>]*>(?:<br\s*\/?>)?<\/p>)+$/.test(F) ? "" : F;
  }, le = rt.useMemo(() => {
    const P = {
      char: "@",
      // Any prefix — `@` fires mid-word too (emails aren't a concern in the
      // film-schedule text blocks); a space-only prefix made the popup feel
      // dead when typing after a letter.
      allowedPrefixes: null,
      items: ({ query: E }) => {
        var G;
        return ((G = x.current) == null ? void 0 : G.call(x, E)) ?? [];
      },
      command: ({ editor: E, range: G, props: me }) => {
        E.chain().focus().insertContentAt(G, { type: "token", attrs: { field: me.field } }).run();
      },
      render: Ds
    }, F = bp.configure({
      resolve: y.current ?? null,
      suggestion: P,
      onTokenClick: (E, G, me) => {
        var Te;
        T.current = me, (Te = k.current) == null || Te.call(k, E, G, me);
      }
    }), pe = nn.create({
      name: "tokenAttributeSuggestion",
      addProseMirrorPlugins() {
        return [
          Fc({
            pluginKey: new un("tokenAttributeSuggestion"),
            editor: this.editor,
            char: ".",
            // The gate is `shouldShow` (a chip must sit immediately before the
            // dot), not the prefix rule — the prefix here is an atom, not text.
            allowedPrefixes: null,
            decorationClass: "suggestion-attr",
            shouldShow: ({ editor: E, range: G }) => qa(E, G.from) != null,
            items: ({ editor: E, query: G }) => {
              var Te;
              const me = Np(E);
              return me ? ((Te = C.current) == null ? void 0 : Te.call(C, me.chipKey, G)) ?? [] : [];
            },
            command: ({ editor: E, range: G, props: me }) => {
              E.chain().focus().insertContentAt(G, { type: "token", attrs: { field: me.field } }).run();
            },
            render: Ds
          })
        ];
      }
    });
    return [F, pe];
  }, []), oe = rt.useMemo(() => {
    if (!(!o && !s))
      return {
        role: "textbox",
        "aria-multiline": "true",
        ...s ? { "aria-labelledby": s } : { "aria-label": o ?? "" }
      };
  }, [o, s]), ee = rt.useMemo(
    () => oe ? { attributes: oe } : void 0,
    [oe]
  ), _ = Tc({
    immediatelyRender: !1,
    /* TipTap owns the editable node; `editorProps.attributes` is its supported
       hook for ARIA. An unnamed rich-text region is announced as a bare
       "textbox" — consumers pass the block's name ("Notes", "Call sheet
       prose"). */
    ...ee ? { editorProps: ee } : {},
    extensions: [
      Ic,
      Ac.configure({ placeholder: t }),
      Dc,
      $c,
      Lc,
      Sp,
      Cp,
      zc,
      Oc,
      // Links: typed/pasted URLs auto-link; anchors open in a new tab and are
      // inert while editing (openOnClick false). Stored HTML keeps the <a>
      // (sanitizer whitelists it) so print/PDF anchors stay clickable.
      Pc.configure({
        openOnClick: !1,
        autolink: !0,
        linkOnPaste: !0,
        HTMLAttributes: { target: "_blank", rel: "noreferrer" }
      }),
      ...le
    ],
    content: As(n || ""),
    editable: !r,
    onUpdate: ({ editor: P }) => {
      D.current(W(P.getHTML()));
    },
    // Every transaction — including storedMarks-only toggles with a collapsed
    // caret, which never reach `update` (doc unchanged) yet DO change what
    // the next keystroke applies. reportState skips unchanged values.
    onTransaction: ({ editor: P }) => {
      L(P), j(P);
    }
  });
  return ce(() => {
    if (!_ || _.isFocused) return;
    W(_.getHTML()) !== n && (A.current = null, _.commands.setContent(As(n || ""), { emitUpdate: !1 }), L(_));
  }, [n, _]), ce(() => {
    _ && _.setEditable(!r);
  }, [r, _]), ce(() => {
    _ && (A.current = null, L(_), j(_));
  }, [_]), Vs(h, () => ({
    exec: (P, F, pe) => {
      if (!_ || w.current) return;
      const E = _.chain(), G = (pe == null ? void 0 : pe.focus) === !1 ? E : E.focus();
      switch (P) {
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
          F && G.setColor(F).run();
          break;
        case "unsetColor":
          G.unsetColor().run();
          break;
        case "fontFamily":
          F && G.setFontFamily(F).run();
          break;
        case "unsetFontFamily":
          G.unsetFontFamily().run();
          break;
        case "fontSize":
          F && G.setFontSize(F).run();
          break;
        case "unsetFontSize":
          G.unsetFontSize().run();
          break;
        // Linked named style: mark the run with the consumer's style id. Direct
        // font family/size on the range is cleared so the linked style's
        // typography takes effect (the object-level precedent); bold/italic
        // marks stay — direct character formatting still wins (Word).
        case "textStyle":
          F && G.setMark("reportTextStyle", { styleId: F }).unsetFontFamily().unsetFontSize().run();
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
          F && G.extendMarkRange("link").setLink({ href: F }).run();
          break;
        case "unlink":
          G.extendMarkRange("link").unsetLink().run();
          break;
      }
    },
    focus: (P) => _ == null ? void 0 : _.commands.focus(P),
    insertToken: (P) => {
      !_ || w.current || _.chain().focus().insertContent({ type: "token", attrs: { field: P } }).run();
    },
    replaceToken: (P) => {
      if (!_ || w.current) return;
      const F = T.current;
      F != null && _.commands.command(({ tr: pe }) => {
        const E = pe.doc.nodeAt(F);
        if (!E || E.type.name !== "token") return !1;
        pe.setNodeMarkup(F, void 0, { field: P });
        const G = pe.doc.resolve(F);
        return G.nodeAfter && G.nodeAfter.type.name === "token" && pe.setSelection(new ir(G)), !0;
      });
    },
    holdSelectionHighlight: (P) => {
      !_ || _.isDestroyed || _.view.dispatch(_.state.tr.setMeta(ci, { held: P }));
    }
  }), [_]), /* @__PURE__ */ p("div", { "data-mode": g, "data-accent": v, className: "contents", children: /* @__PURE__ */ p(Ec, { editor: _, className: `richtext-editor ${i || ""}` }) });
});
Tp.displayName = "RichTextEditor";
const Ep = ["Helvetica", "Arial", "Times New Roman", "Georgia", "Courier New"], Mp = ["#b91c1c", "#b45309", "#15803d", "#1d4ed8", "#7c3aed", "#6b7280"], $s = ({ className: n = "w-3 h-3" }) => /* @__PURE__ */ p("span", { className: `${n} rounded-full border border-[color:var(--ui-input-border)] relative inline-flex items-center justify-center shrink-0`, children: /* @__PURE__ */ p("span", { className: "absolute left-0 right-0 top-1/2 h-px bg-[var(--ui-text-muted)] -rotate-45" }) }), Rp = ({ value: n, disabled: e, onChange: t, mixed: r }) => {
  const [i, o] = re(!1), s = Pt();
  s == null || s.mode;
  const l = Ai(s);
  return /* @__PURE__ */ p(
    jr,
    {
      open: i,
      onOpenChange: o,
      theme: l,
      width: "w-44",
      trigger: /* @__PURE__ */ I("button", { type: "button", disabled: e, className: `${hd} w-28 justify-between`, children: [
        r ? /* @__PURE__ */ p("span", { className: "truncate italic text-[color:var(--ui-text-faint)]", children: "Mixed" }) : /* @__PURE__ */ p("span", { className: "truncate", style: { fontFamily: n || "Helvetica" }, children: n || "Helvetica" }),
        /* @__PURE__ */ p(ln, { className: "w-3 h-3 text-[color:var(--ui-text-faint)] shrink-0" })
      ] }),
      children: Ep.map((a) => /* @__PURE__ */ p(Xn, { onClick: () => {
        t(a), o(!1);
      }, icon: !r && a === n ? /* @__PURE__ */ p(hr, { className: "w-3.5 h-3.5" }) : void 0, children: /* @__PURE__ */ p("span", { style: { fontFamily: a }, children: a }) }, a))
    }
  );
}, Ip = ({ editorRef: n, disabled: e, active: t }) => {
  const [r, i] = re(!1), o = $i(), s = Pt(), l = (s == null ? void 0 : s.mode) ?? "dark", a = Ai(s), [u, c] = re(""), d = () => {
    var h;
    const f = u.trim();
    f && ((h = n.current) == null || h.exec("link", f), i(!1));
  };
  return /* @__PURE__ */ p(
    jr,
    {
      open: r,
      onOpenChange: i,
      theme: a,
      width: "w-64",
      trigger: /* @__PURE__ */ p(
        wt,
        {
          theme: l,
          active: t,
          disabled: e,
          onMouseDown: (f) => f.preventDefault(),
          style: { ...o.toggle, padding: 0 },
          className: "justify-center",
          title: "Link",
          "aria-label": "Link",
          children: /* @__PURE__ */ p(dc, { className: "w-3 h-3" })
        }
      ),
      children: /* @__PURE__ */ I("div", { className: "p-2 flex flex-col gap-2", children: [
        /* @__PURE__ */ p(
          "input",
          {
            value: u,
            onChange: (f) => c(f.target.value),
            placeholder: "https://…",
            autoFocus: !0,
            onKeyDown: (f) => {
              if (f.key === "Enter") {
                if (f.preventDefault(), cn(f)) return;
                d();
              }
            },
            style: o.input,
            className: dd + " w-full"
          }
        ),
        /* @__PURE__ */ I("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ p(wt, { theme: l, onClick: d, style: o.control, disabled: !u.trim(), children: "Apply" }),
          /* @__PURE__ */ p(
            wt,
            {
              theme: l,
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
}, gg = ({ editorRef: n, disabled: e, active: t, lockedFormatting: r, trailing: i, font: o, fontSizeSlot: s, showClearFormatting: l, dividers: a = !0 }) => {
  const [u, c] = re(!1), d = (C, k) => {
    var N;
    return (N = n.current) == null ? void 0 : N.exec(C, k);
  }, f = $i(), h = Pt(), m = (h == null ? void 0 : h.mode) ?? "dark", g = Ai(h), v = (C) => !!(r != null && r[C]), y = "flex items-center gap-1 shrink-0", x = a ? /* @__PURE__ */ p("div", { className: zl }) : null;
  return /* @__PURE__ */ I("div", { className: `flex flex-wrap items-center ${a ? "gap-x-1" : "gap-x-2"} gap-y-1.5`, children: [
    /* @__PURE__ */ I("div", { className: y, children: [
      /* @__PURE__ */ p(Un, { content: (r == null ? void 0 : r.bold) || "Bold", children: /* @__PURE__ */ p(wt, { theme: m, "aria-label": "Bold", active: ((t == null ? void 0 : t.bold) ?? !1) || v("bold"), disabled: e || v("bold"), onMouseDown: (C) => C.preventDefault(), onClick: () => d("bold"), style: { ...f.toggle, padding: 0 }, className: "justify-center font-bold", children: "B" }) }),
      /* @__PURE__ */ p(Un, { content: (r == null ? void 0 : r.italic) || "Italic", children: /* @__PURE__ */ p(wt, { theme: m, "aria-label": "Italic", active: ((t == null ? void 0 : t.italic) ?? !1) || v("italic"), disabled: e || v("italic"), onMouseDown: (C) => C.preventDefault(), onClick: () => d("italic"), style: { ...f.toggle, padding: 0 }, className: "justify-center italic", children: "I" }) }),
      /* @__PURE__ */ p(Un, { content: "Underline", children: /* @__PURE__ */ p(wt, { theme: m, "aria-label": "Underline", active: (t == null ? void 0 : t.underline) ?? !1, disabled: e, onMouseDown: (C) => C.preventDefault(), onClick: () => d("underline"), style: { ...f.toggle, padding: 0 }, className: "justify-center", children: /* @__PURE__ */ p(ac, { className: "w-3 h-3" }) }) }),
      /* @__PURE__ */ p(Un, { content: "Strikethrough", children: /* @__PURE__ */ p(wt, { theme: m, "aria-label": "Strikethrough", active: (t == null ? void 0 : t.strike) ?? !1, disabled: e, onMouseDown: (C) => C.preventDefault(), onClick: () => d("strikeThrough"), style: { ...f.toggle, padding: 0 }, className: "justify-center", children: /* @__PURE__ */ p(cc, { className: "w-3 h-3" }) }) })
    ] }),
    x,
    /* @__PURE__ */ p("div", { className: y, children: /* @__PURE__ */ p(Ip, { editorRef: n, disabled: e, active: (t == null ? void 0 : t.link) ?? !1 }) }),
    x,
    /* @__PURE__ */ p("div", { className: y, children: /* @__PURE__ */ p(
      jr,
      {
        open: u,
        onOpenChange: c,
        theme: g,
        width: "w-36",
        trigger: /* @__PURE__ */ I(wt, { theme: m, disabled: e, style: f.control, className: "justify-between min-w-0", title: "Text color", children: [
          t != null && t.color ? /* @__PURE__ */ p("span", { className: "w-3 h-3 rounded-full border border-[color:var(--ui-input-border)] shrink-0", style: { background: t.color } }) : /* @__PURE__ */ p($s, {}),
          /* @__PURE__ */ p(ln, { className: "w-3 h-3 text-[color:var(--ui-text-faint)]" })
        ] }),
        children: /* @__PURE__ */ I("div", { className: "grid grid-cols-4 gap-1 p-2", children: [
          /* @__PURE__ */ p(
            "button",
            {
              onClick: () => {
                d("unsetColor"), c(!1);
              },
              className: `w-7 h-7 rounded border border-[color:var(--ui-input-border)] hover:border-[var(--ui-input-focus-border)] transition-colors flex items-center justify-center ${t != null && t.color ? "" : "ring-2 ring-[var(--ui-check-ring)]"}`,
              title: "Default (black ink)",
              children: /* @__PURE__ */ p($s, { className: "w-3.5 h-3.5" })
            }
          ),
          Mp.map((C) => /* @__PURE__ */ p(
            "button",
            {
              onClick: () => {
                d("foreColor", C), c(!1);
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
    (o || s || l) && /* @__PURE__ */ I(pt, { children: [
      x,
      /* @__PURE__ */ I("div", { className: "flex min-w-0 flex-wrap items-center gap-1", children: [
        o && /* @__PURE__ */ p(Rp, { value: o.value || "Helvetica", mixed: o.mixed, disabled: e, onChange: o.onChange }),
        /* @__PURE__ */ I("div", { className: "flex shrink-0 items-center gap-1", children: [
          s,
          l && /* @__PURE__ */ p(Un, { content: "Clear formatting", children: /* @__PURE__ */ p(
            wt,
            {
              theme: m,
              "aria-label": "Clear formatting",
              disabled: e,
              onMouseDown: (C) => C.preventDefault(),
              onClick: () => d("clearFormatting"),
              style: { ...f.toggle, padding: 0 },
              className: "justify-center",
              children: /* @__PURE__ */ p(uc, { className: "w-3 h-3" })
            }
          ) })
        ] })
      ] })
    ] }),
    i && /* @__PURE__ */ I(pt, { children: [
      x,
      /* @__PURE__ */ p("div", { className: y, children: i })
    ] })
  ] });
};
function Ho(n, e, t) {
  return Math.max(e, Math.min(t, n));
}
function Ap(n, e, t, r, i) {
  return Ho(n + e * i, t, r);
}
const Dp = 2;
function $p(n, e, t, r, i) {
  return Ho(n + Math.trunc(e / Dp) * i, t, r);
}
const Lp = 3;
function yg({
  value: n,
  min: e,
  max: t,
  fallback: r,
  onCommit: i,
  step: o = 1,
  readOnly: s,
  disabled: l,
  ariaLabel: a,
  className: u,
  title: c,
  placeholder: d,
  theme: f
}) {
  const [h, m] = re(null), [g, v] = re(!1), y = S(!1), x = S(null), C = S(null), k = S(null), N = nt(), T = Al(), $ = u === void 0;
  ce(() => () => {
    var _;
    return (_ = x.current) == null ? void 0 : _.call(x);
  }, []), Ze(() => {
    const _ = k.current, P = C.current;
    !$ && _ && P && (P.style.color = getComputedStyle(_).color);
  }, [$, u]), ce(() => {
    y.current || m(null);
  }, [n]);
  const D = n ?? r, w = h !== null ? h : n != null ? String(n) : d ? "" : String(r), M = (_) => Ho(_, e, t), A = (_) => {
    const P = Ap(D, _, e, t, o);
    P !== D && (y.current && m(String(P)), i(P));
  }, L = (_) => {
    if (l || s || _.pointerType !== "mouse" || _.button !== 0) return;
    const P = _.currentTarget, F = _.clientY, pe = D;
    let E = pe, G = !1;
    const me = (Re) => {
      const Be = F - Re.clientY;
      if (!G) {
        if (Math.abs(Be) < Lp) return;
        G = !0, P.blur(), P.style.userSelect = "none";
      }
      const Ae = $p(pe, Be, e, t, o);
      Ae !== E && (E = Ae, i(Ae));
    }, Te = () => {
      x.current = null, window.removeEventListener("pointermove", me), window.removeEventListener("pointerup", Te), window.removeEventListener("pointercancel", Te), P.style.userSelect = "", G && P.blur();
    };
    x.current = Te, window.addEventListener("pointermove", me), window.addEventListener("pointerup", Te), window.addEventListener("pointercancel", Te);
  }, j = (_) => ({
    type: "button",
    tabIndex: -1,
    "aria-label": _ === 1 ? "Increase" : "Decrease",
    disabled: !!l || !!s || (_ === 1 ? D >= t : D <= e),
    /* Keep the input's focus (desktop) WITHOUT killing the tap: WebKit
       suppresses the click when a pointerdown's default is cancelled, so an
       iPhone/iPad stepper tap went dead. `mousedown` preserves the focus but
       does not cancel the click. */
    onMouseDown: (P) => P.preventDefault(),
    onClick: () => A(_)
  }), W = $ ? q(22, 30, N) : q(16, 22, N), le = $ ? q(14, 18, N) : q(11, 15, N), oe = Math.max(0, Math.ceil((24 - (W - 2)) / 2)), ee = Math.round(q(11, 5, N));
  return /* @__PURE__ */ I(
    "span",
    {
      ref: C,
      className: `ui-number ${$ ? "ui-number-box" : ""}`,
      ...f ? { "data-theme": f } : {},
      children: [
        /* @__PURE__ */ p(
          "input",
          {
            ref: k,
            type: "number",
            "aria-label": a,
            title: c,
            placeholder: d,
            value: w,
            readOnly: s,
            disabled: l,
            className: u ?? "ui-input w-20",
            style: {
              ...$ ? { ...T, minHeight: q(28, 36, N) } : {},
              paddingRight: W + 2,
              cursor: l || s ? void 0 : g ? "text" : "ns-resize"
            },
            onFocus: () => {
              y.current = !0, v(!0);
            },
            onChange: (_) => {
              const P = _.target.value;
              m(P);
              const F = parseInt(P, 10);
              P !== "" && !Number.isNaN(F) && i(M(F));
            },
            onBlur: () => {
              if (y.current = !1, v(!1), h === null) return;
              const _ = parseInt(h, 10);
              Number.isNaN(_) || i(M(_)), m(null);
            },
            onKeyDown: (_) => {
              if (_.key === "Enter") {
                if (cn(_)) return;
                _.target.blur();
              }
              _.key === "Escape" && (m(null), _.target.blur()), !s && !l && (_.key === "ArrowUp" || _.key === "ArrowDown") && (_.preventDefault(), A(_.key === "ArrowUp" ? 1 : -1));
            },
            onPointerDown: L
          }
        ),
        /* @__PURE__ */ I(
          "span",
          {
            className: "ui-number-steppers",
            style: {
              width: W,
              "--ui-number-step-hit-x": `${oe}px`,
              "--ui-number-step-overhang": `${ee}px`
            },
            children: [
              /* @__PURE__ */ p("button", { ...j(1), className: "ui-number-step", children: /* @__PURE__ */ p(fc, { style: { width: le, height: le } }) }),
              /* @__PURE__ */ p("button", { ...j(-1), className: "ui-number-step", children: /* @__PURE__ */ p(ln, { style: { width: le, height: le } }) })
            ]
          }
        )
      ]
    }
  );
}
function bg({ title: n, icon: e, count: t, tone: r = "default", collapsed: i, onToggle: o, trailing: s, bodyClass: l, className: a = "", dataProps: u, children: c }) {
  const d = nt(), f = En({ px: 12, py: 8, fs: 12 }, { px: 14, py: 12, fs: 14 }), h = q(14, 16, d), m = { width: h, height: h }, g = q(10, 12, d);
  return /* @__PURE__ */ I("div", { ...u, className: `ui-card ${r === "danger" ? "ui-card-danger" : ""} ${a}`, children: [
    /* @__PURE__ */ I("div", { className: "flex flex-wrap items-center gap-x-2 gap-y-1 bg-[var(--ui-card-header-bg)] text-[color:var(--ui-card-header-text)] hover:bg-[var(--ui-card-header-hover)] transition-colors", style: f, children: [
      /* @__PURE__ */ I(
        "button",
        {
          type: "button",
          onClick: o,
          className: "flex items-center gap-2 flex-1 min-w-0 text-left cursor-pointer",
          children: [
            i ? /* @__PURE__ */ p(ui, { className: "text-[color:var(--ui-card-header-muted)] shrink-0", style: m }) : /* @__PURE__ */ p(ln, { className: "text-[color:var(--ui-card-header-muted)] shrink-0", style: m }),
            e && /* @__PURE__ */ p("span", { className: "text-[color:var(--ui-card-header-icon)] shrink-0 inline-flex", children: e }),
            /* @__PURE__ */ p("span", { className: "font-semibold text-[color:var(--ui-card-header-text)] truncate", children: n }),
            t && /* @__PURE__ */ p("span", { className: "ui-card-count shrink-0", style: { fontSize: g }, children: t })
          ]
        }
      ),
      s && /* @__PURE__ */ p("div", { className: "shrink-0", children: s })
    ] }),
    !i && c && /* @__PURE__ */ p("div", { className: l || "ui-card-band border-t p-1.5 space-y-1", children: c })
  ] });
}
function zp({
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
      children: /* @__PURE__ */ p(hc, { className: "w-3.5 h-3.5", "aria-hidden": !0 })
    }
  );
}
const Va = 4;
function Pp(n, e, t = Va) {
  return Math.hypot(n, e) >= t;
}
function Ls(n, e, t) {
  const r = n.find((s) => s.key === e);
  if (!r || !r.draggable) return null;
  let i = null, o = 1 / 0;
  for (const s of n) {
    if (!s.draggable || s.zone !== r.zone) continue;
    const l = s.top + s.height / 2, a = Math.abs(l - t);
    a < o && (o = a, i = s.key);
  }
  return i;
}
function Op(n, e, t, r, i) {
  const o = /* @__PURE__ */ new Map(), s = n.find((c) => c.key === e);
  if (!s || !s.draggable) return o;
  o.set(e, { translateY: r, kind: "active" });
  const l = n.filter((c) => c.draggable && c.zone === s.zone).map((c) => c.key), a = l.indexOf(e), u = l.indexOf(t);
  if (a < 0 || u < 0 || a === u) return o;
  if (a < u)
    for (let c = a + 1; c <= u; c++) o.set(l[c], { translateY: -i, kind: "shifted" });
  else
    for (let c = u; c < a; c++) o.set(l[c], { translateY: i, kind: "shifted" });
  return o;
}
function Fp({
  rows: n,
  rowElement: e,
  onReorder: t
}) {
  const r = S(n);
  r.current = n;
  const i = S(e);
  i.current = e;
  const o = S(t);
  o.current = t;
  const s = S(null), [l, a] = re(null), u = ne((f) => {
    const h = f.grip.ownerDocument.defaultView ?? window;
    h.removeEventListener("pointermove", f.onMove, !0), h.removeEventListener("pointerup", f.onUp, !0), h.removeEventListener("pointercancel", f.onCancel, !0), h.removeEventListener("keydown", f.onKey, !0), f.grip.removeEventListener("lostpointercapture", f.onLost), f.activated && f.doc && (f.doc.body.style.userSelect = f.prevUserSelect);
    try {
      f.grip.hasPointerCapture(f.pointerId) && f.grip.releasePointerCapture(f.pointerId);
    } catch {
    }
    s.current === f && (s.current = null), a(null);
  }, []);
  ce(() => () => {
    const f = s.current;
    f && u(f);
  }, [u]);
  const c = ne((f) => ({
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
        const k = C.clientX - x.startX, N = C.clientY - x.startY;
        if (!x.activated) {
          if (!Pp(k, N, Va)) return;
          const M = x.rows.map((L) => {
            var le;
            if (!(L.draggable !== !1)) return { key: L.key, zone: L.zone, draggable: !1, top: 0, height: 0 };
            const W = (le = i.current(L.key)) == null ? void 0 : le.getBoundingClientRect();
            return {
              key: L.key,
              zone: L.zone,
              draggable: !0,
              top: (W == null ? void 0 : W.top) ?? 0,
              height: (W == null ? void 0 : W.height) ?? 0
            };
          }), A = M.find((L) => L.key === x.key);
          if (!A || A.height <= 0) {
            u(x);
            return;
          }
          x.activated = !0, x.geometry = M, x.doc = v, x.prevUserSelect = v.body.style.userSelect, v.body.style.userSelect = "none";
        }
        C.preventDefault();
        const T = x.geometry, $ = T.find((M) => M.key === x.key), D = $.top + $.height / 2 + (C.clientY - x.startY), w = Ls(T, x.key, D) ?? x.key;
        a({ key: x.key, overKey: w, deltaY: C.clientY - x.startY, geometry: T });
      }, x.onUp = (C) => {
        if (s.current !== x || C.pointerId !== x.pointerId) return;
        if (!x.activated) {
          u(x);
          return;
        }
        C.preventDefault();
        const k = x.geometry, N = k.find((D) => D.key === x.key), T = N ? Ls(k, x.key, N.top + N.height / 2 + (C.clientY - x.startY)) ?? x.key : x.key, $ = x.key;
        u(x), T !== $ && o.current($, T);
      }, x.onCancel = (C) => {
        s.current !== x || C.pointerId !== x.pointerId || u(x);
      }, x.onKey = (C) => {
        C.key !== "Escape" || s.current !== x || (C.preventDefault(), C.stopPropagation(), C.stopImmediatePropagation(), u(x));
      }, x.onLost = () => {
        s.current === x && u(x);
      }, s.current = x, y.addEventListener("pointermove", x.onMove, !0), y.addEventListener("pointerup", x.onUp, !0), y.addEventListener("pointercancel", x.onCancel, !0), y.addEventListener("keydown", x.onKey, !0), g.addEventListener("lostpointercapture", x.onLost);
      try {
        g.setPointerCapture(h.pointerId);
      } catch {
      }
    }
  }), [u]), d = ne((f) => {
    if (!l) return;
    const h = l.geometry.find((v) => v.key === l.key);
    if (!h) return;
    if (f === l.key)
      return {
        transform: `translateY(${Math.round(l.deltaY)}px)`,
        transition: "none",
        zIndex: 30,
        position: "relative"
      };
    const g = Op(
      l.geometry,
      l.key,
      l.overKey,
      l.deltaY,
      h.height
    ).get(f);
    if (!(!g || g.kind !== "shifted"))
      return {
        transform: `translateY(${Math.round(g.translateY)}px)`,
        transition: "transform 160ms ease",
        position: "relative",
        zIndex: 1
      };
  }, [l]);
  return {
    draggingKey: (l == null ? void 0 : l.key) ?? null,
    overKey: (l == null ? void 0 : l.overKey) ?? null,
    gripProps: c,
    rowStyle: d
  };
}
const Bp = "a[href], area[href], button, input, select, textarea, [tabindex]";
function zs(n) {
  const e = n.ownerDocument.defaultView;
  if (!e || !(n instanceof e.HTMLElement) || n.matches(":disabled") || n.getAttribute("aria-disabled") === "true" || n.closest("[inert]") || n.hidden) return !1;
  const t = n.getAttribute("tabindex");
  if (t !== null && Number(t) < 0) return !1;
  const r = e.getComputedStyle(n);
  return r.display === "none" || r.visibility === "hidden" ? !1 : n.getClientRects().length > 0;
}
function Ya(n) {
  if (!n) return !0;
  const e = n.ownerDocument, t = e.activeElement;
  return !t || t === e.body || t === e.documentElement ? !0 : n.contains(t);
}
function Ua(n, e) {
  if (e && zs(e)) {
    e.focus();
    return;
  }
  const t = n == null ? void 0 : n.firstElementChild;
  if (t) {
    for (const r of t.querySelectorAll(Bp))
      if (zs(r)) {
        r.focus();
        return;
      }
  }
}
function Ko({
  expanded: n,
  collapsedWidth: e,
  expandedWidth: t,
  trigger: r,
  field: i,
  rootRef: o,
  shrink: s = !1,
  stretch: l = !1,
  className: a = "",
  style: u,
  ...c
}) {
  const d = S(null), f = S(null), [h, m] = re(null), g = (T) => {
    d.current = T, typeof o == "function" ? o(T) : o && (o.current = T);
  };
  Ze(() => {
    if (n) return;
    const T = d.current;
    if (!T || (f.current = T.getBoundingClientRect().width, typeof ResizeObserver > "u")) return;
    const $ = new ResizeObserver(() => {
      f.current = T.getBoundingClientRect().width;
    });
    return $.observe(T), () => $.disconnect();
  }, [n]), Ze(() => {
    if (!n || e !== "auto") {
      m(null);
      return;
    }
    m(f.current);
    const T = requestAnimationFrame(() => m(null));
    return () => cancelAnimationFrame(T);
  }, [n, e]);
  const [v, y] = re(!1), [x, C] = re(null), k = S(!1);
  Ze(() => {
    if (n) {
      k.current = !0, y(!1), C(null);
      return;
    }
    if (!k.current || e !== "auto") return;
    k.current = !1, y(!0);
    let T = 0, $ = 0;
    return (() => {
      var A;
      const w = (A = d.current) == null ? void 0 : A.firstElementChild, M = (w == null ? void 0 : w.getBoundingClientRect().width) ?? 0;
      M > 0 ? (T = requestAnimationFrame(() => C(M)), $ = window.setTimeout(() => {
        y(!1), C(null);
      }, Lt + 30)) : y(!1);
    })(), () => {
      cancelAnimationFrame(T), window.clearTimeout($);
    };
  }, [n, e]);
  const N = n ? h ?? t : v ? x ?? t : e === "auto" ? "auto" : e;
  return /* @__PURE__ */ I(
    "div",
    {
      ...c,
      ref: g,
      className: `relative ${l ? "flex" : "inline-flex"} ${s ? "shrink-0" : ""} ${a}`,
      style: {
        ...u,
        width: l ? "100%" : N,
        transition: "width 220ms cubic-bezier(0.32, 0.72, 0, 1)"
      },
      children: [
        /* @__PURE__ */ p(
          "div",
          {
            className: `${l ? "w-full" : e === "auto" ? "w-auto" : "w-full"} origin-left ${n ? "opacity-0 pointer-events-none" : "opacity-100"} motion-reduce:transition-none`,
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
function _p({
  value: n,
  onChange: e,
  triggerLabel: t = "Filter",
  triggerIcon: r,
  placeholder: i = "Filter…",
  collapsedWidth: o = 88,
  expandedWidth: s = 200,
  variant: l = "subtle",
  triggerCollapse: a = !1,
  iconWithLabel: u = !0,
  triggerReveal: c = !1,
  theme: d,
  active: f = !1,
  autoFocus: h = !1,
  onExpandedChange: m,
  stretch: g = !1,
  actions: v,
  leadingIcon: y,
  showClear: x = !0,
  onSubmit: C,
  onCancel: k,
  cancelOnEscape: N = !1,
  cancelOnOutside: T = !1,
  className: $ = "",
  "aria-label": D
}) {
  const [w, M] = re(h), A = S(w);
  A.current = w;
  const L = S(null), j = S(null), W = S(null), le = el(), oe = nt(), ee = q(9, 13, oe), _ = ne((B) => {
    A.current !== B && (A.current = B, M(B), m == null || m(B));
  }, [m]), P = ne((B = !1) => {
    var te;
    _(!1), (te = j.current) == null || te.blur(), B && requestAnimationFrame(() => {
      var U;
      return (U = W.current) == null ? void 0 : U.focus();
    });
  }, [_]), F = ne(() => {
    const B = j.current;
    if (!B) return;
    B.focus({ preventScroll: !0 });
    const te = B.value.length;
    B.setSelectionRange(te, te);
  }, []), pe = ne(() => {
    A.current || kc(() => _(!0)), F();
  }, [_, F]);
  ce(() => {
    h && !A.current && _(!0);
  }, [h, _]), Ze(() => {
    h && w && F();
  }, [h, w, F]), ce(() => {
    var U;
    if (!w) return;
    const B = ((U = L.current) == null ? void 0 : U.ownerDocument) ?? document, te = (be) => {
      var Me;
      const xe = be.target;
      xe && ((Me = L.current) != null && Me.contains(xe) || (T && (k == null || k()), P()));
    };
    return B.addEventListener("pointerdown", te, !0), () => B.removeEventListener("pointerdown", te, !0);
  }, [w, P, T, k]);
  const E = ne((B) => {
    var U;
    if (!w) return;
    const te = B.relatedTarget;
    te && ((U = L.current) != null && U.contains(te)) || (T && (k == null || k()), P());
  }, [w, P, T, k]), G = ne((B) => {
    if (B.key === "Enter") {
      if (B.preventDefault(), cn(B)) return;
      C == null || C(n), P(!0);
      return;
    }
    B.key === "Escape" && (B.preventDefault(), B.stopPropagation(), N ? k == null || k() : e(""), P(!0));
  }, [e, P, N, k, C, n]), me = r === void 0 ? /* @__PURE__ */ p(Rr, { className: "w-3.5 h-3.5" }) : r, Te = y === void 0 ? me : y, Ae = 8 + (((v == null ? void 0 : v.length) || 0) + (x && n ? 1 : 0)) * (le.box + 2), ke = (B) => /* @__PURE__ */ p(
    "span",
    {
      style: { width: le.icon, height: le.icon },
      className: "flex items-center justify-center [&>svg]:w-full [&>svg]:h-full",
      children: B
    }
  );
  return /* @__PURE__ */ p(
    Ko,
    {
      expanded: w,
      collapsedWidth: o,
      expandedWidth: s,
      rootRef: L,
      shrink: !0,
      stretch: g,
      "data-morph-search": !0,
      "data-theme": d,
      "data-expanded": w ? "true" : "false",
      className: $,
      onBlur: E,
      trigger: /* @__PURE__ */ p(
        wt,
        {
          ref: W,
          type: "button",
          variant: l,
          size: "minimal",
          theme: d,
          icon: me,
          collapse: a,
          iconWithLabel: u,
          revealOnHover: c,
          active: f,
          keepLabelOnActive: !0,
          onClick: pe,
          className: `${a ? "w-auto" : "w-full"} ${g ? "justify-center" : "justify-start"} ${w ? "pointer-events-none" : ""}`,
          tabIndex: w ? -1 : 0,
          "aria-expanded": w,
          "aria-label": D || t,
          "data-morph-search-trigger": !0,
          children: /* @__PURE__ */ p("span", { className: `min-w-0 ${a ? "" : "truncate"}`, children: t })
        }
      ),
      field: /* @__PURE__ */ I(pt, { children: [
        Te && /* @__PURE__ */ p(
          "span",
          {
            className: "ui-icon absolute top-1/2 -translate-y-1/2 pointer-events-none",
            style: { left: ee, width: le.icon, height: le.icon },
            children: ke(Te)
          }
        ),
        /* @__PURE__ */ p(
          "input",
          {
            ref: j,
            value: n,
            onChange: (B) => e(B.target.value),
            onKeyDown: G,
            placeholder: i,
            "aria-label": D || i,
            tabIndex: w ? 0 : -1,
            "data-morph-search-input": !0,
            style: { paddingLeft: Te ? ee + le.icon + 6 : 10, paddingRight: Ae },
            className: `${Dr("sm")} w-full`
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
              onMouseDown: (te) => te.preventDefault(),
              onClick: () => {
                B.onClick(n, { close: () => P(!0) }), B.keepOpen || P(!0);
              },
              style: { width: le.box, height: le.box },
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
                e(""), (B = j.current) == null || B.focus({ preventScroll: !0 });
              },
              style: { width: le.box, height: le.box },
              className: "flex items-center justify-center rounded text-zinc-400 hover:text-zinc-700",
              "data-morph-search-clear": !0,
              children: /* @__PURE__ */ p(Hn, { size: le.icon })
            }
          )
        ] })
      ] })
    }
  );
}
function vg({
  triggerLabel: n,
  triggerIcon: e = /* @__PURE__ */ p(Ei, { className: "w-3.5 h-3.5" }),
  fieldIcon: t = null,
  actions: r = [],
  onSubmit: i,
  onCancel: o,
  clearOnSubmit: s = !0,
  clearOnCancel: l = !0,
  onChange: a,
  value: u,
  variant: c = "primary",
  triggerCollapse: d = !1,
  iconWithLabel: f = !0,
  ...h
}) {
  const m = (y) => {
    i == null || i(y), s && a("");
  }, g = () => {
    o == null || o(), l && a("");
  }, v = [
    ...r,
    ...i ? [{
      key: "submit",
      label: "Submit",
      icon: /* @__PURE__ */ p(hr, { className: "w-3.5 h-3.5" }),
      onClick: m
    }] : [],
    ...o ? [{
      key: "cancel",
      label: "Cancel",
      icon: /* @__PURE__ */ p(Hn, { className: "w-3.5 h-3.5" }),
      onClick: g
    }] : []
  ];
  return /* @__PURE__ */ p(
    _p,
    {
      ...h,
      value: u,
      onChange: a,
      triggerLabel: n,
      triggerIcon: e,
      triggerCollapse: d,
      iconWithLabel: f,
      leadingIcon: t,
      actions: v,
      showClear: !1,
      variant: c,
      onSubmit: i ? m : void 0,
      onCancel: o ? g : void 0,
      cancelOnEscape: !!o,
      cancelOnOutside: !!o
    }
  );
}
function Hp(n) {
  return n.split(",").map((e) => e.trim().toLowerCase()).filter(Boolean);
}
function Kp(n, e, t) {
  if (t.length === 0) return { matched: !1 };
  const r = n.label.toLowerCase(), i = (n.detail || "").toLowerCase(), o = ((e == null ? void 0 : e.label) || "").toLowerCase(), s = n.fields || [], l = [
    r,
    i,
    o,
    n.keywords || "",
    ...s.map((a) => a.value.toLowerCase())
  ].join(`
`);
  if (!t.every((a) => l.includes(a))) return { matched: !1 };
  if (t.every((a) => r.includes(a) || o.includes(a))) return { matched: !0 };
  for (const a of t) {
    const u = s.find((c) => c.value.toLowerCase().includes(a));
    if (u) {
      const c = u.value.trim();
      return { matched: !0, detail: `${u.label}: ${c.length > 48 ? `${c.slice(0, 47)}…` : c}` };
    }
    if (i.includes(a)) return { matched: !0, detail: n.detail };
  }
  return { matched: !0 };
}
function Ja(n, e, t) {
  const r = Hp(t), i = r.length > 0, o = new Map(e.map((u) => [u.key, u])), s = [];
  for (const u of n) {
    const { matched: c, detail: d } = Kp(u, u.group ? o.get(u.group) : void 0, r);
    c && s.push({ item: u, detail: d });
  }
  const l = new Set(s.map((u) => u.item.group).filter(Boolean)), a = i ? e.filter((u) => l.has(u.key) || u.label.toLowerCase().includes(t.trim().toLowerCase())) : e;
  return { hits: s, visibleGroups: a, hasQuery: i };
}
function jp(n) {
  var c;
  const { hits: e, visibleGroups: t, hasQuery: r } = Ja(n.items, n.groups, n.query), i = [];
  n.query.trim();
  const o = n.items.filter((d) => d.pinned), s = n.items.filter((d) => !d.pinned), l = e.filter((d) => d.item.pinned), a = e.filter((d) => !d.item.pinned);
  if (!r) {
    for (const d of o) i.push({ kind: "item", hit: { item: d } });
    if (n.browseAll) {
      for (const d of s) i.push({ kind: "item", hit: { item: d } });
      return i;
    }
    if (n.browseGroups !== !1)
      for (const d of t) {
        i.push({ kind: "group", group: d });
        const f = ((c = n.expandedGroups) == null ? void 0 : c.has(d.key)) ?? !1;
        if (n.includeGroupItems)
          for (const h of s)
            h.group === d.key && i.push({ kind: "item", hit: { item: h }, hidden: !f });
        else if (f)
          for (const h of s)
            h.group === d.key && i.push({ kind: "item", hit: { item: h } });
      }
    return i;
  }
  for (const d of l) i.push({ kind: "item", hit: d });
  const u = /* @__PURE__ */ new Set();
  for (const d of t) {
    i.push({ kind: "group", group: d }), u.add(d.key);
    for (const f of a)
      f.item.group === d.key && i.push({ kind: "item", hit: f });
  }
  for (const d of a)
    (!d.item.group || !u.has(d.item.group)) && i.push({ kind: "item", hit: d });
  return i.length === 0 && (i.push({ kind: "empty" }), (n.emptyActionLabels || []).forEach((d, f) => {
    i.push({ kind: "action", label: d, actionIndex: f });
  })), i;
}
function Wp({
  items: n,
  groups: e = [],
  mode: t = "expandable",
  triggerLabel: r = "Search",
  triggerIcon: i,
  leadingIcon: o,
  triggerVariant: s = "primary",
  triggerClassName: l,
  placeholder: a = "Search…",
  query: u,
  onQueryChange: c,
  onSelect: d,
  onSelectGroup: f,
  onClose: h,
  closeOnSelect: m = !0,
  openOnFocus: g = !0,
  expandableGroups: v = !1,
  browseExpanded: y = !1,
  groupExpandMode: x = "multiple",
  browseAll: C = !1,
  selectedId: k,
  autoFocus: N = !0,
  collapsedWidth: T = 128,
  expandedWidth: $ = 288,
  panelWidth: D,
  panelMinWidth: w,
  keepAllRows: M = !1,
  maxMenuHeight: A = 420,
  theme: L = "light",
  morph: j = !0,
  emptyTitle: W,
  emptyHint: le,
  renderEmpty: oe,
  emptyActions: ee,
  leadingActions: _,
  hideLeadingOnEmpty: P = !1,
  footerActions: F,
  fieldActions: pe,
  multiple: E,
  open: G,
  onOpenChange: me,
  hideTrigger: Te = !1,
  anchorRef: Re,
  portalTarget: Be,
  renderTrigger: Ae,
  renderItem: ke,
  highlightOnOpen: B = !0,
  ref: te
}) {
  const U = u !== void 0, be = Mr(), [xe, Me] = re(""), ie = U ? u : xe, Qe = ne((b) => {
    U || Me(b), c == null || c(b);
  }, [U, c]), De = G !== void 0, [z, X] = re(!1), J = De ? G : z, Ce = ne((b) => {
    De || X(b), me == null || me(b);
  }, [De, me]), [fe, de] = re(t === "inline"), Le = Ue(() => e.map((b) => b.key).join("\0"), [e]), Ke = Ue(() => new Set(Le ? Le.split("\0") : []), [Le]), [ze, it] = re(() => y ? Ke : /* @__PURE__ */ new Set()), [st, K] = re(!1), [Q, je] = re(0), Ne = S(!1), kt = S(null), yt = S(null), Ge = ne((b, H = "keyboard") => {
    Ne.current = H === "pointer", je(b);
  }, []), lt = S(null), Mt = S(null), Kt = S(null), et = S(null), jt = S(null), tt = S(0), At = mo(), Ft = pr(), bt = Hr(), Dt = To(), Bt = Mu(), O = Sl(), V = el(), _e = 8 + (((pe == null ? void 0 : pe.length) || 0) + (ie ? 1 : 0)) * (V.box + 2), [Pe, Et] = re({ top: 0, left: 0, maxH: 288, ready: !1 }), [at, mt] = re(0);
  al({
    anchorRef: Re ?? lt,
    panelRef: et,
    open: J,
    maxHeight: A,
    anchorRectRef: jt,
    onPosition: (b) => Et({ top: b.top, left: b.left, maxH: b.maxH, ready: b.ready })
  }), ce(() => {
    const b = (Re == null ? void 0 : Re.current) ?? lt.current;
    !J || !b || mt(b.getBoundingClientRect().width);
  }, [J, fe, Re]);
  const [ft, Vt] = re(!1);
  ce(() => {
    J && Vt(!0);
  }, [J]);
  const xn = Ii({
    visible: J,
    morph: j,
    anchor: () => {
      var b;
      return ((b = (Re == null ? void 0 : Re.current) ?? lt.current) == null ? void 0 : b.getBoundingClientRect()) ?? null;
    },
    ref: et,
    cloneOnUnmount: !0,
    onClosed: () => Vt(!1)
  });
  ce(() => {
    var H;
    if (!ft) return;
    const b = (H = et.current) == null ? void 0 : H.querySelector("[data-search-scroller]");
    if (b)
      return wo(b);
  }, [ft]);
  const wn = (ee || []).map(
    (b) => typeof b.label == "function" ? b.label(ie) : b.label
  ), We = Ue(
    () => jp({
      items: n,
      groups: e,
      /* show-all mode: the query only moves the highlight, every option stays
         in the list (the old I/E + D/N autocomplete contract). */
      query: M ? "" : ie,
      browseGroups: g || y || v,
      browseAll: C,
      expandedGroups: ze,
      emptyActionLabels: wn
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [n, e, ie, M, g, y, v, C, ze, wn.join("\0")]
  ), R = Ue(
    () => (_ || []).map((b, H) => ({
      kind: "action",
      label: typeof b.label == "function" ? b.label(ie) : b.label,
      actionIndex: H,
      source: "leading"
    })),
    [_, ie]
  ), ue = Ue(
    () => (F || []).map((b, H) => ({
      kind: "action",
      label: typeof b.label == "function" ? b.label(ie) : b.label,
      actionIndex: H,
      source: "footer"
    })),
    [F, ie]
  ), ge = We.some((b) => b.kind === "empty"), Oe = R.length > 0 && !(P && ge), we = Oe ? R.length : 0, Fe = Ue(
    () => [...Oe ? R : [], ...We, ...ue],
    [Oe, R, We, ue]
  ), qe = !!f || v && !ie.trim(), He = Ue(
    () => Fe.map((b, H) => ({ row: b, index: H })).filter((b) => !(b.row.kind === "empty" || b.row.kind === "item" && b.row.hidden || b.row.kind === "group" && !qe)),
    [Fe, qe]
  ), vt = (v || y) && !ie.trim(), Xt = J && Q >= 0 && He.some((b) => b.index === Q) ? `${be}-opt-${Q}` : void 0, Ve = !!E, kn = Ue(
    () => n.filter((b) => b.checkable !== !1).map((b) => b.id),
    [n]
  ), Yt = Ue(() => ie.trim() ? Ja(n, e, ie).hits.filter((b) => b.item.checkable !== !1).map((b) => b.item.id) : kn, [n, e, ie, kn]), Rt = Ue(() => new Set(Yt), [Yt]), Ee = yl({
    mode: (E == null ? void 0 : E.mode) ?? "draft",
    selectedIds: (E == null ? void 0 : E.selectedIds) ?? vl,
    itemIds: kn,
    visibleIds: Yt,
    max: E == null ? void 0 : E.max,
    disabledIds: E == null ? void 0 : E.disabledIds,
    indicator: E == null ? void 0 : E.indicator,
    onCommit: E == null ? void 0 : E.onCommit,
    onDraftChange: E == null ? void 0 : E.onDraftChange,
    onToggle: E == null ? void 0 : E.onToggle
  }), Ut = S(Ee.reset);
  Ut.current = Ee.reset;
  const An = typeof (E == null ? void 0 : E.commitLabel) == "function" ? E.commitLabel(Ee.count) : (E == null ? void 0 : E.commitLabel) ?? `Select ${Ee.count}`, ct = ne((b = !0) => {
    var H;
    Ce(!1), t === "expandable" && ((H = Mt.current) == null || H.blur(), de(!1), b && requestAnimationFrame(() => {
      Ya(lt.current) && Ua(lt.current, Kt.current);
    })), De || Qe(""), Ge(0), it(y ? Ke : /* @__PURE__ */ new Set()), h == null || h();
  }, [t, h, Qe, y, Ke, De, Ce]);
  ce(() => {
    if (ie.trim() || !y) {
      it((b) => b.size ? /* @__PURE__ */ new Set() : b);
      return;
    }
    it((b) => b.size === Ke.size && [...Ke].every((H) => b.has(H)) ? b : Ke);
  }, [ie, y, Ke]);
  const hn = S(!1), Jt = S(!1);
  Ze(() => {
    if (!J) {
      hn.current = !1, Jt.current = !1, K(!1), y || it((he) => he.size ? /* @__PURE__ */ new Set() : he);
      return;
    }
    if (hn.current || !v || ie.trim()) return;
    const b = k ? [k] : [...(E == null ? void 0 : E.selectedIds) ?? []], H = new Set(b), ae = H.size ? e.filter((he) => n.some(($e) => $e.group === he.key && H.has($e.id))).map((he) => he.key) : [];
    if (ae.length === 0) {
      hn.current = !0;
      return;
    }
    const se = x === "single" ? ae.slice(0, 1) : ae;
    if (!se.every((he) => ze.has(he))) {
      Jt.current = !0, K(!0), it(new Set(se));
      return;
    }
    if (B && k) {
      const he = Fe.findIndex(($e) => $e.kind === "item" && $e.hit.item.id === k);
      he >= 0 && Ge(he);
    }
    hn.current = !0;
  }, [J, v, ie, e, n, k, E == null ? void 0 : E.selectedIds, x, ze, Fe, B, Ge, y]);
  const pn = ne((b) => {
    it((H) => {
      const ae = new Set(H);
      return ae.has(b) ? ae.delete(b) : (x === "single" && ae.clear(), ae.add(b)), ae;
    });
  }, [x]), rn = ne(() => {
    var H;
    if (J) {
      (H = Mt.current) == null || H.focus();
      return;
    }
    if (Ut.current(), t === "expandable" && !fe) {
      const ae = lt.current;
      if (ae) {
        const se = ae.style.transition, he = ae.style.width;
        ae.style.transition = "none", ae.style.width = `${$}px`;
        const $e = ae.getBoundingClientRect();
        jt.current = { left: $e.left, top: $e.top, width: $e.width, height: $e.height }, ae.style.width = he, ae.offsetWidth, ae.style.transition = se, window.clearTimeout(tt.current), tt.current = window.setTimeout(() => {
          jt.current = null;
        }, Lt + 80);
      }
    }
    de(!0), Ce(!0);
    const b = k ? We.findIndex((ae) => ae.kind === "item" && ae.hit.item.id === k) : -1;
    Ge(b >= 0 ? we + b : B ? we : -1);
  }, [J, t, fe, $, we, We, k, B]);
  ce(() => () => {
    window.clearTimeout(tt.current), jt.current = null;
  }, []), ce(() => {
    J || (kt.current = null), yt.current = null;
  }, [J, ie]), Ze(() => {
    var b;
    t !== "expandable" || !fe || !J || !N || (b = Mt.current) == null || b.focus({ preventScroll: !0 });
  }, [t, fe, J, N]);
  const yr = S(ct);
  yr.current = ct;
  const br = J && !Te && (t === "inline" || fe);
  ce(() => {
    var se;
    if (!br) return;
    const b = ((se = lt.current) == null ? void 0 : se.ownerDocument) ?? document, H = b.defaultView;
    if (!H) return;
    const ae = (he) => {
      if (he.key !== "Escape" || he.defaultPrevented) return;
      const $e = he.target, xt = b.activeElement, Ct = (_t) => {
        var vr, xr;
        return !!_t && (((vr = lt.current) == null ? void 0 : vr.contains(_t)) || ((xr = et.current) == null ? void 0 : xr.contains(_t)));
      };
      !Ct(xt) && !Ct($e) || (he.preventDefault(), he.stopImmediatePropagation(), yr.current());
    };
    return H.addEventListener("keydown", ae, !0), () => H.removeEventListener("keydown", ae, !0);
  }, [br]), ce(() => {
    var ae;
    if (!J) return;
    const b = ((ae = lt.current) == null ? void 0 : ae.ownerDocument) ?? At;
    if (!b) return;
    const H = (se) => {
      var $e, xt, Ct, _t;
      const he = (($e = se.composedPath) == null ? void 0 : $e.call(se)[0]) ?? se.target;
      !he || typeof he.nodeType != "number" || (xt = lt.current) != null && xt.contains(he) || (Ct = et.current) != null && Ct.contains(he) || (_t = Re == null ? void 0 : Re.current) != null && _t.contains(he) || ct(!1);
    };
    return b.addEventListener("pointerdown", H, !0), () => b.removeEventListener("pointerdown", H, !0);
  }, [J, ct, At, Re]);
  const on = ne((b) => {
    var H;
    if (b.kind === "item" ? kt.current = b.hit.item.id : (b.kind === "group" || b.kind === "action") && (kt.current = null), b.kind === "group") {
      if (Ve) {
        const ae = (H = E == null ? void 0 : E.groupToken) == null ? void 0 : H.call(E, b.group.key);
        if (ae) {
          Ee.canToggle(ae) && Ee.toggle(ae);
          return;
        }
        const se = n.filter((he) => he.group === b.group.key && he.checkable !== !1 && Rt.has(he.id) && !Ee.isDisabled(he.id)).map((he) => he.id);
        se.length && Ee.toggleGroup(se);
        return;
      }
      f ? (f(b.group), m && ct()) : qe && pn(b.group.key);
      return;
    }
    if (b.kind === "item") {
      if (Ve) {
        if (Ee.canToggle(b.hit.item.id)) {
          const ae = He.findIndex((he) => he.row === b), se = (he) => {
            const $e = He[he];
            return ($e == null ? void 0 : $e.row.kind) === "item" ? $e.row.hit.item.id : null;
          };
          yt.current = ae < 0 ? null : { up: se(ae - 1), down: se(ae + 1) }, Ee.toggle(b.hit.item.id), Ge(-1, "keyboard");
        }
        return;
      }
      d(b.hit.item), m && ct();
      return;
    }
    if (b.kind === "action") {
      const ae = b.source === "leading" ? _ : b.source === "footer" ? F : ee, se = ae == null ? void 0 : ae[b.actionIndex];
      se && se.onClick(ie), m && ct();
    }
  }, [ct, m, ee, F, qe, n, _, E, Ve, He, d, f, ie, Ee, Ge, pn, Rt]), Y = (b) => {
    if (He.length === 0) return;
    const H = yt.current, ae = b === 1 ? H == null ? void 0 : H.down : H == null ? void 0 : H.up;
    if (ae != null) {
      const xt = He.find(
        (Ct) => Ct.row.kind === "item" && Ct.row.hit.item.id === ae
      );
      if (xt) {
        yt.current = null, Ge(xt.index);
        return;
      }
    }
    let se = Q;
    if (se < 0 && kt.current) {
      const xt = He.find(
        (Ct) => Ct.row.kind === "item" && Ct.row.hit.item.id === kt.current
      );
      xt && (se = xt.index);
    }
    const he = He.findIndex((xt) => xt.index === se), $e = he < 0 ? 0 : (he + b + He.length) % He.length;
    Ge(He[$e].index);
  };
  Vs(te, () => ({
    moveHighlight: Y,
    activateHighlighted: () => {
      if (Ne.current) return !1;
      const b = Q >= 0 ? Fe[Q] : void 0;
      return b ? (on(b), Ge(-1, "keyboard"), !0) : !1;
    },
    close: ct,
    selectAll: () => {
      Ve && Ee.setAll(!0);
    },
    setSelection: (b) => {
      Ee.reset(b);
    }
  }), [Fe, Q, on, ct, Ve, Ee]);
  const ve = (b) => {
    if (Ve && (b.metaKey || b.ctrlKey) && b.key.toLowerCase() === "a") {
      b.preventDefault(), b.stopPropagation(), Ee.setAll(!0);
      return;
    }
    if (b.key === "ArrowDown")
      b.preventDefault(), J ? Y(1) : rn();
    else if (b.key === "ArrowUp")
      b.preventDefault(), Y(-1);
    else if ((b.key === "ArrowRight" || b.key === "ArrowLeft") && v && J && !ie.trim()) {
      const H = Fe[Q];
      if ((H == null ? void 0 : H.kind) === "group") {
        const ae = ze.has(H.group.key);
        (b.key === "ArrowRight" || ae) && (b.preventDefault(), pn(H.group.key));
      } else if ((H == null ? void 0 : H.kind) === "item" && b.key === "ArrowLeft" && H.hit.item.group) {
        b.preventDefault();
        const ae = H.hit.item.group;
        ze.has(ae) && pn(ae);
        const se = Fe.findIndex((he) => he.kind === "group" && he.group.key === ae);
        se >= 0 && Ge(se);
      }
    } else if (b.key === "Enter") {
      if (b.preventDefault(), cn(b)) return;
      const H = Fe[Q] ?? Fe[0];
      H && on(H);
    } else b.key === "Escape" && (b.preventDefault(), ct());
  }, Ie = (b) => {
    t === "expandable" && !fe || (Qe(b), J || Ce(!0));
  };
  ce(() => {
    if (M) {
      const H = ie.trim().toLowerCase();
      if (!H) {
        const se = k ? We.findIndex((he) => he.kind === "item" && he.hit.item.id === k) : -1;
        Ge(se >= 0 ? we + se : -1);
        return;
      }
      const ae = We.findIndex((se) => se.kind === "item" && se.hit.item.label.toLowerCase().includes(H));
      Ge(ae >= 0 ? we + ae : -1);
      return;
    }
    if (De) {
      const H = ie.trim().toLowerCase();
      if (!!H && n.some((se) => se.id.toLowerCase() === H || se.label.toLowerCase() === H)) {
        Ge(-1);
        return;
      }
      if (!Ve) {
        const se = We.findIndex((he) => he.kind === "item" && he.hit.item.tone !== "create");
        if (se >= 0) {
          Ge(we + se);
          return;
        }
      }
    }
    const b = We.findIndex((H) => H.kind === "item");
    Ge(b >= 0 ? we + b : we);
  }, [ie]), ce(() => {
    if (!J || ie.trim()) return;
    const b = k ? We.findIndex((H) => H.kind === "item" && H.hit.item.id === k) : -1;
    Ge(b >= 0 ? we + b : B ? we : -1);
  }, [J]), Ze(() => {
    J && Ut.current();
  }, [J]);
  const St = (b) => /* @__PURE__ */ I("span", { className: "absolute right-1 top-1/2 -translate-y-1/2 flex items-center gap-0.5", children: [
    pe == null ? void 0 : pe.map((H) => /* @__PURE__ */ p(
      "button",
      {
        type: "button",
        "aria-label": H.label,
        title: H.label,
        tabIndex: fe ? 0 : -1,
        onMouseDown: (ae) => ae.preventDefault(),
        onClick: () => {
          H.onClick(ie, { close: ct }), H.keepOpen || ct();
        },
        style: { width: V.box, height: V.box },
        className: "flex items-center justify-center rounded text-zinc-400 hover:text-zinc-700",
        "data-search-field-action": H.key,
        children: /* @__PURE__ */ p(
          "span",
          {
            style: { width: V.icon, height: V.icon },
            className: "flex items-center justify-center [&>svg]:w-full [&>svg]:h-full",
            children: H.icon
          }
        )
      },
      H.key
    )),
    ie && /* @__PURE__ */ p(
      "button",
      {
        type: "button",
        "aria-label": "Clear search",
        tabIndex: fe ? 0 : -1,
        onMouseDown: (H) => H.preventDefault(),
        onClick: b,
        style: { width: V.box, height: V.box },
        className: "ui-icon-btn flex items-center justify-center rounded",
        children: /* @__PURE__ */ p(Hn, { size: V.icon })
      }
    )
  ] }), ot = i === void 0 ? /* @__PURE__ */ p(Rr, { className: "w-3.5 h-3.5" }) : i, mn = o === void 0 ? ot : o, Dn = mn ? /* @__PURE__ */ p(
    "span",
    {
      "data-search-field-icon": !0,
      className: "ui-icon absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none flex items-center justify-center [&>svg]:w-full [&>svg]:h-full",
      style: { width: V.icon, height: V.icon },
      children: mn
    }
  ) : null, Za = /* @__PURE__ */ I("div", { className: "relative w-full", children: [
    Dn,
    /* @__PURE__ */ p(
      "input",
      {
        ref: Mt,
        value: ie,
        "data-search-input": !0,
        role: "combobox",
        "aria-expanded": J,
        "aria-controls": `${be}-panel`,
        "aria-activedescendant": Xt,
        "aria-autocomplete": "list",
        onChange: (b) => Ie(b.target.value),
        onFocus: () => {
          g && rn();
        },
        onClick: () => {
          g && rn();
        },
        onKeyDown: ve,
        placeholder: a,
        style: { paddingRight: _e },
        className: `${Dr("sm")} w-full ${Dn ? "pl-8" : ""}`
      }
    ),
    St(() => {
      Qe(""), J || rn();
    })
  ] }), Qa = /* @__PURE__ */ I("div", { className: "absolute inset-0", children: [
    Dn,
    /* @__PURE__ */ p(
      "input",
      {
        ref: Mt,
        value: ie,
        "data-search-input": !0,
        role: "combobox",
        "aria-expanded": J,
        "aria-controls": `${be}-panel`,
        "aria-activedescendant": Xt,
        "aria-autocomplete": "list",
        onChange: (b) => Ie(b.target.value),
        onFocus: () => {
          g && fe && rn();
        },
        onClick: () => {
          g && fe && rn();
        },
        onKeyDown: ve,
        placeholder: a,
        tabIndex: fe ? 0 : -1,
        style: { paddingRight: _e },
        className: `${Dr("sm")} h-full w-full ${Dn ? "pl-8" : ""}`
      }
    ),
    St(() => {
      Qe(""), !J && fe && rn();
    })
  ] });
  ce(() => {
    if (!J || Ne.current) return;
    const b = et.current;
    bn(
      b == null ? void 0 : b.querySelector(`[data-search-row="${Q}"]`),
      "nearest",
      (b == null ? void 0 : b.querySelector("[data-search-scroller]")) ?? null
    );
  }, [J, Q]);
  const Fi = S(We);
  Fi.current = We;
  const qo = S(k);
  qo.current = k;
  const Vo = S(E == null ? void 0 : E.selectedIds);
  Vo.current = E == null ? void 0 : E.selectedIds, Ze(() => {
    if (!J || !Jt.current || !st) return;
    const b = et.current;
    if (!b) return;
    const H = k ? [k] : [...(E == null ? void 0 : E.selectedIds) ?? []];
    if (!H.length) {
      Jt.current = !1;
      return;
    }
    const ae = new Set(H), se = We.findIndex(($e) => $e.kind === "item" && ae.has($e.hit.item.id));
    if (se < 0) {
      Jt.current = !1;
      return;
    }
    const he = b.querySelector(`[data-search-row="${we + se}"]`);
    he && (bn(he, "center", b.querySelector("[data-search-scroller]") ?? null), Jt.current = !1);
  }, [J, ze, We, k, E == null ? void 0 : E.selectedIds, st, we]), Ze(() => {
    st && K(!1);
  }, [st]);
  const Yo = ml({
    open: J,
    block: "center",
    ready: Pe.ready,
    scroller: () => {
      var b;
      return ((b = et.current) == null ? void 0 : b.querySelector("[data-search-scroller]")) ?? null;
    },
    row: () => {
      var ae;
      let b = -1;
      const H = qo.current;
      if (H)
        b = Fi.current.findIndex((se) => se.kind === "item" && se.hit.item.id === H);
      else {
        const se = Vo.current;
        if (se && se.length) {
          const he = new Set(se);
          b = Fi.current.findIndex(($e) => $e.kind === "item" && he.has($e.hit.item.id));
        }
      }
      return b < 0 ? null : ((ae = et.current) == null ? void 0 : ae.querySelector(`[data-search-row="${b}"]`)) ?? null;
    }
  }), Bi = (b, H, ae = !1) => {
    const se = Q === H, he = !Ve && k !== void 0 && b.hit.item.id === k, $e = Ve ? Ee.isSelected(b.hit.item.id) : he, xt = !!b.hit.item.disabled || Ve && !Ee.canToggle(b.hit.item.id), Ct = b.hit.item.tone === "create" ? L === "light" ? { background: se ? "#d1fae5" : "#ecfdf5", color: se ? "#065f46" : "#047857" } : { background: se ? "rgba(6, 95, 70, 0.7)" : "rgba(6, 78, 59, 0.4)", color: se ? "#d1fae5" : "#6ee7b7" } : void 0;
    return /* @__PURE__ */ I(
      "button",
      {
        type: "button",
        role: "option",
        id: `${be}-opt-${H}`,
        "aria-selected": $e,
        tabIndex: -1,
        "data-search-item": b.hit.item.id,
        "data-search-row": H,
        "data-search-create": b.hit.item.tone === "create" ? "" : void 0,
        onMouseDown: (_t) => _t.preventDefault(),
        onMouseEnter: () => Ge(H, "pointer"),
        onClick: () => on(b),
        style: { ...Dt, ...ae ? Bt : null, ...b.hit.item.rowStyle, ...Ct },
        className: `w-full text-left rounded flex items-center gap-2 outline-none cursor-pointer select-none ${bt.itemDefault} ${b.hit.item.rowClassName ?? ""} ${he ? "ui-item-selected" : ""} ${se ? "ui-item-highlighted" : ""} ${xt ? "opacity-30 pointer-events-none" : ""}`,
        children: [
          Ve && b.hit.item.checkable !== !1 && /* @__PURE__ */ p(mi, { checked: $e, disabled: xt, indicator: E == null ? void 0 : E.indicator }),
          ke ? /* @__PURE__ */ p("span", { className: "flex min-w-0 flex-1 items-center gap-2", children: ke(b.hit.item, { checked: $e, disabled: xt }) }) : /* @__PURE__ */ I(pt, { children: [
            b.hit.item.icon && /* @__PURE__ */ p("span", { className: `${bt.icon} shrink-0`, children: b.hit.item.icon }),
            /* @__PURE__ */ p("span", { className: "flex-1 truncate", children: b.hit.item.label }),
            (b.hit.detail || b.hit.item.detail) && /* @__PURE__ */ p("span", { className: "shrink-0 max-w-[55%] truncate text-[10px] text-zinc-400", children: b.hit.detail || b.hit.item.detail }),
            he && /* @__PURE__ */ p(hr, { className: "ui-icon w-3.5 h-3.5 shrink-0", "aria-hidden": !0 })
          ] })
        ]
      },
      `item:${b.hit.item.id}`
    );
  }, ec = (b, H) => {
    var Go;
    const ae = ze.has(b.group.key), se = v && !ie.trim(), he = qe, $e = he && Q === H, xt = Ve ? n.filter((ht) => ht.group === b.group.key && Rt.has(ht.id) && ht.checkable !== !1) : [], Ct = xt.filter((ht) => !Ee.isDisabled(ht.id)).map((ht) => ht.id), _t = Ve ? (Go = E == null ? void 0 : E.groupToken) == null ? void 0 : Go.call(E, b.group.key) : void 0, vr = !!_t && Ee.isSelected(_t), xr = vr ? "all" : Ct.length > 0 ? Ee.groupState(Ct) : "none", nc = vr ? xt.length : xt.reduce((ht, rc) => ht + (Ee.isSelected(rc.id) ? 1 : 0), 0), Uo = Ve && /* @__PURE__ */ p(
      "button",
      {
        type: "button",
        tabIndex: -1,
        "aria-label": `Select all ${b.group.label}`,
        onMouseDown: (ht) => ht.preventDefault(),
        onClick: (ht) => {
          ht.stopPropagation(), _t ? Ee.toggle(_t) : Ct.length && Ee.toggleGroup(Ct);
        },
        className: `shrink-0 flex items-center justify-center rounded ${_t || Ct.length ? "cursor-pointer" : "cursor-not-allowed"}`,
        children: /* @__PURE__ */ p(
          mi,
          {
            checked: xr === "all",
            indeterminate: xr === "some",
            disabled: !_t && Ct.length === 0,
            indicator: E == null ? void 0 : E.indicator
          }
        )
      }
    ), Jo = Ve ? /* @__PURE__ */ I("span", { className: `shrink-0 tabular-nums text-[10px] ${he ? "text-[color:var(--ui-text-faint)]" : "opacity-70"}`, children: [
      nc,
      "/",
      xt.length
    ] }) : b.group.count !== void 0 && /* @__PURE__ */ p("span", { className: `shrink-0 tabular-nums ${he ? "text-[10px] text-[color:var(--ui-text-faint)]" : "opacity-70"}`, children: b.group.count });
    return he ? /* @__PURE__ */ p("div", { "data-sticky-header": !0, children: /* @__PURE__ */ I(
      "div",
      {
        role: "option",
        id: `${be}-opt-${H}`,
        "aria-selected": !1,
        "aria-expanded": se ? ae : void 0,
        "data-search-group": b.group.key,
        "data-search-row": H,
        onMouseDown: (ht) => ht.preventDefault(),
        onMouseEnter: () => Ge(H, "pointer"),
        onClick: () => {
          se && pn(b.group.key);
        },
        style: Dt,
        className: `w-full rounded flex items-center gap-1 outline-none select-none font-medium ${bt.itemDefault} ${$e ? "ui-item-highlighted" : ""}`,
        children: [
          Uo,
          /* @__PURE__ */ I(
            "button",
            {
              type: "button",
              tabIndex: -1,
              onMouseDown: (ht) => ht.preventDefault(),
              onClick: (ht) => {
                ht.stopPropagation(), on(b);
              },
              className: "flex w-auto min-w-0 max-w-full cursor-pointer items-center gap-2 text-left",
              children: [
                b.group.icon && /* @__PURE__ */ p("span", { className: `${bt.icon} shrink-0`, children: b.group.icon }),
                /* @__PURE__ */ p("span", { className: "truncate", children: b.group.label })
              ]
            }
          ),
          /* @__PURE__ */ p("span", { className: "min-w-0 flex-1" }),
          Jo,
          se && /* @__PURE__ */ p(
            "button",
            {
              type: "button",
              tabIndex: -1,
              "aria-label": `${ae ? "Collapse" : "Expand"} ${b.group.label}`,
              "aria-expanded": ae,
              onMouseDown: (ht) => ht.preventDefault(),
              onClick: (ht) => {
                ht.stopPropagation(), pn(b.group.key);
              },
              style: { width: V.box, height: V.box },
              className: "shrink-0 flex cursor-pointer items-center justify-center rounded text-[color:var(--ui-text-muted)] hover:text-[color:var(--ui-text)]",
              children: /* @__PURE__ */ p(
                ln,
                {
                  size: V.icon,
                  className: `transition-transform duration-200 ${ae ? "rotate-180" : ""}`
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
        "data-search-row": H,
        style: O,
        className: "w-full flex items-center gap-2 select-none font-semibold uppercase tracking-wider ui-label",
        children: [
          Uo,
          b.group.icon && /* @__PURE__ */ p("span", { className: `${bt.icon} shrink-0`, children: b.group.icon }),
          /* @__PURE__ */ p("span", { className: "flex-1 truncate", children: b.group.label }),
          Jo
        ]
      }
    ) }, `group:${b.group.key}`);
  }, _i = (b, H) => {
    var he;
    const ae = Q === H, se = b.source === "leading" ? _ : b.source === "footer" ? F : ee;
    return /* @__PURE__ */ I(
      "button",
      {
        type: "button",
        role: "option",
        id: `${be}-opt-${H}`,
        "aria-selected": !1,
        tabIndex: -1,
        "data-search-action": b.source || "empty",
        "data-search-row": H,
        onMouseDown: ($e) => $e.preventDefault(),
        onMouseEnter: () => Ge(H, "pointer"),
        onClick: () => on(b),
        style: Dt,
        className: `w-full text-left rounded flex items-center gap-2 outline-none cursor-pointer select-none ${bt.itemDefault} ${ae ? "ui-item-highlighted" : ""}`,
        children: [
          /* @__PURE__ */ p("span", { className: `${bt.icon} shrink-0`, children: ((he = se == null ? void 0 : se[b.actionIndex]) == null ? void 0 : he.icon) || /* @__PURE__ */ p(Ei, { className: "w-3.5 h-3.5" }) }),
          /* @__PURE__ */ p("span", { className: "flex-1 truncate", children: b.label })
        ]
      },
      `${b.source || "empty"}:${b.actionIndex}`
    );
  }, tc = () => /* @__PURE__ */ p("div", { className: "px-3 py-3 text-center", "data-search-empty": !0, children: oe ? oe({ query: ie, close: ct }) : /* @__PURE__ */ I(pt, { children: [
    /* @__PURE__ */ p("div", { className: "mx-auto mb-1.5 flex h-7 w-7 items-center justify-center rounded-full bg-zinc-100 text-zinc-400", children: /* @__PURE__ */ p(Rr, { className: "w-3.5 h-3.5" }) }),
    /* @__PURE__ */ p("div", { className: "text-xs font-medium text-zinc-500", children: W || `No matches for “${ie.trim()}”` }),
    /* @__PURE__ */ p("div", { className: "mt-0.5 text-[10px] text-zinc-400", children: le || "Try a name, phone number, board ID or category." })
  ] }) }, "__empty"), Vr = [];
  for (let b = 0; b < We.length; b++) {
    const H = We[b];
    if (H.kind === "group") {
      const ae = [];
      let se = b + 1;
      for (; se < We.length && We[se].kind === "item" && We[se].hit.item.group === H.group.key; )
        ae.push({ row: We[se], index: se }), se++;
      Vr.push({ group: H, index: b, items: ae }), b = se - 1;
    } else H.kind === "item" ? Vr.push({ row: H, index: b }) : Vr.push({ row: H, index: b });
  }
  const Hi = J || ft ? Mi(
    /* @__PURE__ */ I(
      "div",
      {
        ref: xn,
        id: `${be}-panel`,
        "data-search-panel": !0,
        "data-theme": L,
        role: "listbox",
        "aria-label": a,
        "aria-multiselectable": Ve ? !0 : void 0,
        onPointerEnter: Yo.engage,
        onPointerDown: (b) => {
          b.stopPropagation(), Yo.engage();
        },
        onMouseDown: (b) => b.stopPropagation(),
        onClick: (b) => b.stopPropagation(),
        onPointerLeave: () => {
          Ne.current && Ge(-1, "pointer");
        },
        className: "click-outside-ignore ui-menu rounded-lg shadow-xl z-[200] p-1 flex flex-col select-none min-w-0 overflow-hidden pointer-events-auto",
        style: {
          position: "fixed",
          left: Pe.left,
          top: Pe.top,
          width: D ?? (t === "expandable" ? $ : at || void 0),
          minWidth: w,
          maxHeight: Pe.maxH,
          visibility: Pe.ready ? "visible" : "hidden"
        },
        children: [
          Oe && /* @__PURE__ */ I("div", { className: "shrink-0 pb-1", children: [
            R.map((b, H) => _i(b, H)),
            We.length > 0 && /* @__PURE__ */ p("div", { className: bt.separator })
          ] }),
          /* @__PURE__ */ I("div", { "data-search-scroller": !0, className: "overflow-y-auto scrollbar-custom flex flex-col min-h-0", children: [
            We.length === 0 && /* @__PURE__ */ p("div", { className: "px-3 py-3 text-xs text-zinc-400", "data-search-empty": !0, children: oe ? oe({ query: ie, close: ct }) : /* @__PURE__ */ p(pt, { children: "Type to search…" }) }),
            Vr.map((b) => {
              if (b.group) {
                const se = ze.has(b.group.group.key), he = b.items || [];
                return /* @__PURE__ */ I(rt.Fragment, { children: [
                  ec(b.group, we + b.index),
                  vt && /* @__PURE__ */ p(
                    "div",
                    {
                      "data-search-group-items": b.group.group.key,
                      "aria-hidden": !se,
                      className: "motion-reduce:transition-none",
                      style: {
                        display: "grid",
                        gridTemplateRows: se ? "1fr" : "0fr",
                        opacity: se ? 1 : 0,
                        transition: st ? "none" : "grid-template-rows 220ms cubic-bezier(0.32, 0.72, 0, 1), opacity 150ms ease"
                      },
                      children: /* @__PURE__ */ p("div", { className: "overflow-hidden flex flex-col", children: he.map(($e) => Bi($e.row, we + $e.index, !0)) })
                    }
                  ),
                  !vt && he.map(($e) => Bi($e.row, we + $e.index, !0))
                ] }, `group:${b.group.group.key}`);
              }
              const H = b.row, ae = we + b.index;
              return H.kind === "empty" ? tc() : H.kind === "action" ? _i(H, ae) : H.kind === "item" ? Bi(H, ae) : null;
            })
          ] }),
          ue.length > 0 && /* @__PURE__ */ I("div", { className: "shrink-0", children: [
            /* @__PURE__ */ p("div", { className: bt.separator }),
            ue.map((b, H) => _i(b, we + We.length + H))
          ] }),
          Ve && (E == null ? void 0 : E.footer) !== !1 && /* @__PURE__ */ p(
            kl,
            {
              count: Ee.count,
              max: E == null ? void 0 : E.max,
              hiddenCount: (E == null ? void 0 : E.hiddenNote) === !1 ? 0 : Ee.hiddenCount,
              clear: (E == null ? void 0 : E.clear) !== !1,
              theme: L,
              onClear: Ee.clear,
              hero: (E == null ? void 0 : E.mode) === "live" ? void 0 : {
                label: An,
                onClick: () => {
                  Ee.commit(), ct();
                },
                disabled: Ee.count === 0
              }
            }
          )
        ]
      }
    ),
    Be ?? Ft ?? (At == null ? void 0 : At.body) ?? document.body
  ) : null;
  return Te ? /* @__PURE__ */ I(pt, { children: [
    /* @__PURE__ */ p("div", { ref: lt, "data-search-menu": !0, "data-mode": "hidden", className: "hidden", "aria-hidden": !0 }),
    Hi
  ] }) : t === "inline" ? /* @__PURE__ */ I("div", { ref: lt, "data-search-menu": !0, "data-mode": t, className: "relative inline-flex", style: { width: "100%" }, children: [
    Za,
    Hi
  ] }) : /* @__PURE__ */ p(
    Ko,
    {
      expanded: fe,
      collapsedWidth: T,
      expandedWidth: $,
      rootRef: lt,
      "data-search-menu": !0,
      "data-mode": t,
      trigger: Ae ? Ae({ open: J, expanded: fe, toggle: rn }) : /* @__PURE__ */ p(
        wt,
        {
          ref: Kt,
          type: "button",
          variant: s,
          size: "minimal",
          theme: L === "dark" ? "dark" : "light",
          icon: ot,
          onClick: rn,
          className: `w-full justify-start ${fe ? "pointer-events-none" : ""} ${l ?? ""}`,
          tabIndex: fe ? -1 : 0,
          "data-search-trigger": !0,
          children: /* @__PURE__ */ p("span", { className: "min-w-0 truncate", children: r })
        }
      ),
      field: /* @__PURE__ */ I(pt, { children: [
        Qa,
        Hi
      ] })
    }
  );
}
function Mn(n, e = "id") {
  return e === "label" ? n.label : n.id;
}
function Ga(n, e, t = "id") {
  const r = e.find((i) => Mn(i, t) === n);
  return (r == null ? void 0 : r.label) || n;
}
function qp(n) {
  return n.split(",").map((e) => e.trim()).filter(Boolean);
}
function Vp(n) {
  const e = n.split(",");
  return (e[e.length - 1] || "").trim();
}
function Ni(n, e, t = "id") {
  const r = n.trim();
  if (!r) return "";
  const i = e.find((l) => Mn(l, t) === r);
  if (i) return Mn(i, t);
  const o = r.toLowerCase(), s = e.find((l) => l.label.toLowerCase() === o);
  return s ? Mn(s, t) : r;
}
function Ps(n, e, t = "id") {
  const r = /* @__PURE__ */ new Set(), i = [];
  for (const o of qp(n)) {
    const s = Ni(o, e, t);
    !s || r.has(s) || (r.add(s), i.push(s));
  }
  return i;
}
function Yp(n, e, t, r, i) {
  if (i) return Ps(n, e, t);
  const o = new Set(e.map((l) => Mn(l, t))), s = Ps(n, e, t).filter((l) => o.has(l));
  return s.length === 0 && n.trim() !== "" ? [...r] : s;
}
function Up(n, e, t = "id") {
  const r = n.split(",").map((l) => l.trim()).filter(Boolean), i = n.trimEnd().endsWith(",") ? r : r.slice(0, -1), o = /* @__PURE__ */ new Set(), s = [];
  for (const l of i) {
    const a = Ni(l, e, t);
    !a || o.has(a) || (o.add(a), s.push(a));
  }
  return s;
}
function Jp(n, e, t = "id") {
  const r = n.trim();
  if (!r) return !0;
  const i = r.toLowerCase();
  return e.some((o) => Mn(o, t).toLowerCase() === i || o.label.toLowerCase() === i);
}
function Gp(n, e, t = "id") {
  const r = new Set(e.map((i) => Mn(i, t)));
  return n.filter((i) => !r.has(i));
}
function Os(n, e, t, r, i) {
  return i ? i([...n], [...e]) : r === "count" ? n.length ? `${n.length} selected` : "" : r === "chips" ? "" : n.map((o) => Ga(o, e, t)).join(", ");
}
const Xp = () => {
};
function xg({
  values: n,
  onChange: e,
  items: t,
  groups: r = [],
  resolveBy: i = "id",
  mode: o = "multiple",
  appearance: s = "inline",
  display: l = "names",
  formatDisplay: a,
  formatEditing: u,
  renderTrigger: c,
  renderItem: d,
  badge: f,
  trailing: h,
  anchoredKeys: m,
  anchoredLabel: g = "Element link anchor",
  placeholder: v = "Select…",
  readOnly: y = !1,
  inputReadOnly: x = !1,
  disabled: C = !1,
  autoFocus: k = !1,
  defaultOpen: N = !1,
  selectAllOnOpen: T = !0,
  uppercase: $ = !1,
  allowFreeText: D = !0,
  theme: w,
  className: M = "",
  style: A,
  panelWidth: L,
  panelMinWidth: j,
  initialQuery: W,
  keepAllRows: le = !1,
  maxMenuHeight: oe,
  portalTarget: ee,
  autoGrow: _ = !1,
  skipComma: P = !1,
  collapsedWidth: F = 140,
  expandedWidth: pe = 280,
  createLabel: E,
  onCreateItem: G,
  onExit: me,
  onEscape: Te,
  onTabExit: Re,
  loadItems: Be,
  emptyTitle: Ae,
  emptyHint: ke,
  sortItems: B,
  max: te,
  disabledIds: U,
  indicator: be,
  browse: xe,
  groupToken: Me
}) {
  const ie = Pt(), Qe = w ?? (ie == null ? void 0 : ie.mode) ?? "light", De = nt(), z = ne((Y) => Mn(Y, i), [i]), X = Ue(() => t.map(z), [t, z]), J = Ue(() => new Map(t.map((Y) => [z(Y), Y])), [t, z]), Ce = ne((Y) => Ga(Y, t, i), [t, i]), fe = Ue(() => new Set([...m ?? []].map((Y) => Y.toLowerCase())), [m]), [de, Le] = re(!1), [Ke, ze] = re(""), [it, st] = re(() => {
    const Y = W ?? "";
    return $ ? Y.toUpperCase() : Y;
  }), [K, Q] = re(it), [je, Ne] = re(() => [...n]), [kt, yt] = re(null), [Ge, lt] = re(!1), Mt = S(null), Kt = S(null), et = S(null), jt = S(null), tt = S(null), At = S(n.join("\0")), Ft = S(!1), bt = S(/* @__PURE__ */ new Set()), Dt = S(!1), Bt = S(!1), O = S(!1), V = S(!1), Se = S(0), _e = S(""), Pe = S([...n]), Et = n.join("\0"), at = Ue(
    () => Os(n, t, i, l, a),
    [n, t, i, l, a]
  ), mt = ne((Y) => {
    if (u) return u([...Y], t);
    if (o === "single") return Y[0] ? Ce(Y[0]) : "";
    const ve = Y.map(Ce).join(", ");
    return P ? ve : Y.length ? `${ve}, ` : "";
  }, [u, t, o, Ce, P]);
  ce(() => {
    de || (Ne([...n]), Pe.current = [...n], At.current = Et);
  }, [Et, de]);
  const ft = ne(() => {
    if (de || y || C) return;
    Ft.current = !1, Dt.current = !0;
    const Y = mt(n);
    _e.current = Y, Pe.current = [...n], Ne([...n]), ze(Y), Q(it), st(""), Le(!0);
  }, [de, y, C, n, mt, it]);
  Ze(() => {
    if (!de) return;
    const Y = Mt.current ?? Kt.current;
    Y && (Y.focus(), (Y instanceof HTMLInputElement || Y instanceof HTMLTextAreaElement) && (o === "single" && T ? Y.setSelectionRange(0, Y.value.length) : Y.setSelectionRange(Y.value.length, Y.value.length)));
  }, [de]), Ze(() => {
    if (!V.current) return;
    V.current = !1;
    const Y = Mt.current;
    Y && (Y.focus(), Y.setSelectionRange(Y.value.length, Y.value.length));
  }, [Ke]), Ze(() => {
    if (de) {
      O.current = !1;
      return;
    }
    O.current && (O.current = !1, s === "morph" && Ya(et.current) && Ua(et.current, Kt.current));
  }, [de, s]), ce(() => {
    (N || k) && ft();
  }, []);
  const Vt = o === "single" ? K : Vp(Ke), xn = Be ? kt ?? [] : t, wn = Ue(
    () => B ? B(xn, je) : xn,
    [xn, B, je]
  ), We = Vt.trim(), R = !!G && D && !Ge && !!We && !Jp(We, xn, i);
  ce(() => {
    if (!Be || !de) return;
    const Y = Vt.trim();
    if (!Y) {
      yt(null), lt(!1);
      return;
    }
    lt(!0);
    const ve = ++Se.current, Ie = setTimeout(() => {
      Be(Y).then((St) => {
        Se.current === ve && (yt(St), lt(!1));
      }).catch(() => {
        Se.current === ve && (yt([]), lt(!1));
      });
    }, 400);
    return () => clearTimeout(Ie);
  }, [Be, de, Vt]);
  const ue = Ue(() => {
    const Y = wn.filter((ve) => !ve.hidden).map((ve) => ({
      id: z(ve),
      label: ve.label,
      group: ve.group,
      detail: ve.detail,
      icon: ve.icon,
      disabled: !!ve.disabled || !!(U != null && U.includes(z(ve))),
      fields: ve.fields,
      keywords: ve.keywords,
      rowClassName: ve.rowClassName,
      rowStyle: ve.rowStyle
    }));
    return R && Y.unshift({
      id: We,
      label: E ? E(We) : `Add “${We}”…`,
      keywords: We,
      checkable: !1,
      tone: "create",
      pinned: !0
    }), Y;
  }, [wn, z, U, R, We, E]), ge = ne((Y) => {
    const ve = Y.join("\0");
    if (ve !== At.current) {
      if (zn(Y, n)) {
        At.current = ve;
        return;
      }
      if (At.current = ve, e(Y), G)
        for (const Ie of Gp(Y, t, i))
          bt.current.has(Ie) || (bt.current.add(Ie), G(Ie));
    }
  }, [n, e, G, t, i]), Oe = ne((Y, ve) => {
    !ve || !G || !D || t.some((Ie) => z(Ie) === Y) || bt.current.has(Y) || (bt.current.add(Y), G(Y));
  }, [G, D, t, z]), we = ne((Y = !0, ve = !1) => {
    if (!Dt.current || (ve && s === "morph" && (O.current = !0), Dt.current = !1, y || C)) return;
    if (Ft.current) {
      Ft.current = !1;
      return;
    }
    const Ie = _e.current, St = new Set(X), ot = o === "single" ? (() => {
      const mn = Ie.trim();
      if (!mn) return D ? [] : n;
      const Dn = Ni(mn, t, i);
      return !D && !St.has(Dn) ? n : [Dn];
    })() : Qt(
      Yp(Ie, t, i, n, D),
      X
    );
    Pe.current = ot, Ne(ot), Q(""), Le(!1), ge(ot), Y && !Bt.current && (me == null || me());
  }, [y, C, o, t, i, X, D, n, ge, me, s]), Fe = ne((Y) => {
    Le(Y), Y || we();
  }, [we]), qe = ne(() => {
    s === "morph" && de && (O.current = !0), Ft.current = !0, Dt.current = !1;
    const Y = mt(n);
    _e.current = Y, Pe.current = [...n], Ne([...n]), ze(Y), Q(""), Le(!1), Te == null || Te();
  }, [n, mt, Te, s, de]);
  ce(() => {
    var St;
    if (!de) return;
    const ve = (((St = et.current) == null ? void 0 : St.ownerDocument) ?? document).defaultView;
    if (!ve) return;
    const Ie = (ot) => {
      ot.key === "Escape" && (ot.preventDefault(), ot.stopImmediatePropagation(), qe());
    };
    return ve.addEventListener("keydown", Ie, !0), () => ve.removeEventListener("keydown", Ie, !0);
  }, [de, qe]);
  const He = ne((Y) => {
    const ve = Qt(Y, X), Ie = mt(ve);
    Pe.current = ve, _e.current = Ie, Ne(ve), V.current = !0, ze(Ie);
  }, [X, mt]), vt = ne((Y) => {
    const ve = Y.id;
    s === "morph" && (O.current = !0), Dt.current = !1;
    const Ie = Ce(ve);
    Pe.current = [ve], _e.current = Ie, Ne([ve]), ze(Ie), Q(""), Le(!1), ge([ve]), Bt.current || me == null || me();
  }, [Ce, ge, me, s]), Xt = (Y) => {
    var ve, Ie, St, ot;
    if (Y.key === "Escape") {
      Y.preventDefault(), qe();
      return;
    }
    if (Y.key === "Tab") {
      if (Re) {
        if (Y.preventDefault(), o === "single" && de) {
          Bt.current = !0;
          const mn = (ve = tt.current) == null ? void 0 : ve.activateHighlighted();
          if (Bt.current = !1, mn) {
            Re(Mt.current ?? void 0);
            return;
          }
        }
        de && we(!1, !0), Re(Mt.current ?? void 0);
        return;
      }
      if (o === "single" && de) {
        Bt.current = !0;
        const mn = (Ie = tt.current) == null ? void 0 : Ie.activateHighlighted();
        if (Bt.current = !1, mn) {
          me == null || me();
          return;
        }
      }
      de && we(!1, !0), me == null || me();
      return;
    }
    if (Y.key === "ArrowDown" || Y.key === "ArrowUp") {
      if (Y.preventDefault(), !de) {
        ft();
        return;
      }
      (St = tt.current) == null || St.moveHighlight(Y.key === "ArrowDown" ? 1 : -1);
      return;
    }
    if (Y.key === "Enter") {
      if (Y.preventDefault(), Y.stopPropagation(), cn(Y) || de && ((ot = tt.current) != null && ot.activateHighlighted())) return;
      we(!0, !0);
      return;
    }
  }, Ve = (Y) => {
    var Ie;
    const ve = $ ? Y.target.value.toUpperCase() : Y.target.value;
    if (_e.current = ve, ze(ve), o === "single" && Q(ve), de || (Dt.current = !0, Ft.current = !1, Le(!0)), o === "multiple") {
      const St = Qt(Up(ve, t, i), X);
      Pe.current = St, Ne(St), (Ie = tt.current) == null || Ie.setSelection(St);
    }
  }, kn = () => {
    if (Dt.current) {
      if (Ft.current) {
        Ft.current = !1;
        return;
      }
      we();
    }
  }, Yt = ne((Y, ve) => {
    const Ie = J.get(Y.id);
    if (!Ie)
      return /* @__PURE__ */ I(pt, { children: [
        /* @__PURE__ */ p(Ei, { className: "h-3.5 w-3.5 shrink-0" }),
        /* @__PURE__ */ p("span", { className: "flex-1 truncate", children: Y.label })
      ] });
    const St = !!m && (i === "label" ? fe.has(Ie.label.toLowerCase()) : m.has(z(Ie))), ot = (f == null ? void 0 : f(Ie)) ?? Ie.badge ?? null;
    return /* @__PURE__ */ I(pt, { children: [
      d ? d(Ie, ve.checked) : /* @__PURE__ */ I(pt, { children: [
        Ie.icon && /* @__PURE__ */ p("span", { className: "shrink-0 [&>svg]:h-3.5 [&>svg]:w-3.5", children: Ie.icon }),
        /* @__PURE__ */ p("span", { className: "flex-1 truncate", children: Ie.label }),
        ot && /* @__PURE__ */ p("span", { className: "shrink-0 text-[10px] text-[color:var(--ui-text-faint)]", children: ot }),
        h == null ? void 0 : h(Ie)
      ] }),
      St && /* @__PURE__ */ p("span", { className: "shrink-0 inline-flex", title: g, "aria-label": g, children: /* @__PURE__ */ p(pc, { className: "h-3.5 w-3.5 text-amber-500" }) })
    ] });
  }, [J, m, fe, i, z, f, d, h, g]), Rt = /* @__PURE__ */ p(
    Wp,
    {
      ref: tt,
      mode: "inline",
      hideTrigger: !0,
      open: de,
      onOpenChange: Fe,
      anchorRef: s === "morph" ? jt : et,
      items: ue,
      groups: r,
      query: Vt,
      onSelect: vt,
      closeOnSelect: o === "single",
      selectedId: o === "single" && je[0] !== void 0 ? Ni(je[0], t, i) : void 0,
      multiple: o === "multiple" ? {
        selectedIds: je,
        mode: "live",
        onDraftChange: He,
        onToggle: Oe,
        onCommit: Xp,
        max: te,
        disabledIds: U,
        indicator: be,
        groupToken: Me
      } : void 0,
      openOnFocus: !1,
      autoFocus: !1,
      highlightOnOpen: o === "single",
      browseAll: r.length === 0,
      browseExpanded: r.length > 0 && (xe ?? "open") === "open",
      expandableGroups: r.length > 0 && xe === "accordion",
      groupExpandMode: "single",
      renderItem: Yt,
      emptyTitle: Ge ? "Searching…" : Ae,
      emptyHint: Ge ? "Fetching matching records." : ke,
      theme: Qe,
      panelWidth: L,
      panelMinWidth: j,
      keepAllRows: le,
      maxMenuHeight: oe,
      portalTarget: ee
    }
  ), Ee = s === "chip", Ut = s === "wrap", An = !Ee && !Ut && _, ct = !de && !at, hn = de ? Ke : at, Jt = {
    ref: Mt,
    /* Chip: the INPUT holds the committed keys (cast reads "1") while the
       overlay renders the resolved face ("1. GEORGE") — the old
       EntityDropdown's transparent-input contract. */
    value: de ? Ke : Ee ? n.join(", ") : at,
    disabled: C,
    readOnly: x,
    placeholder: "",
    onFocus: ft,
    onClick: ft,
    onChange: Ve,
    onBlur: kn,
    onKeyDown: Xt,
    autoComplete: "off",
    spellCheck: !1
  }, pn = q(5, 7, De), rn = q(9, 12, De), yr = q(12, 14, De);
  if (s === "button") {
    const Y = (ot) => Xt(ot), ve = de ? je : n, Ie = Os(ve, t, i, l, a), St = !Ie;
    return /* @__PURE__ */ I(
      "div",
      {
        ref: et,
        "data-picker-field": !0,
        className: `relative ${M}`,
        style: A,
        onMouseDown: (ot) => ot.stopPropagation(),
        onContextMenu: (ot) => {
          ot.preventDefault(), ot.stopPropagation();
        },
        children: [
          c ? /* @__PURE__ */ p("span", { className: "pointer-events-none flex w-full min-w-0 items-center", children: c({ values: [...ve], items: t, display: Ie, open: de, toggle: ft }) }) : /* @__PURE__ */ I(
            wt,
            {
              ref: Kt,
              variant: "outline",
              theme: Qe === "dark" ? "dark" : "light",
              disabled: C,
              onClick: y ? void 0 : () => de ? we() : ft(),
              onKeyDown: Y,
              "data-state": de ? "open" : "closed",
              "aria-haspopup": "listbox",
              "aria-expanded": de,
              className: "w-full justify-between gap-2",
              children: [
                l === "chips" && ve.length > 0 ? /* @__PURE__ */ p("span", { className: "flex min-w-0 flex-1 flex-wrap items-center gap-1 overflow-hidden", children: ve.map((ot) => /* @__PURE__ */ p(
                  "span",
                  {
                    className: "inline-flex items-center rounded border border-[color:var(--ui-border)] bg-[var(--ui-card-bg)] px-1.5 py-0.5 text-[10px] text-[color:var(--ui-text)]",
                    children: Ce(ot)
                  },
                  ot
                )) }) : /* @__PURE__ */ p("span", { className: `min-w-0 flex-1 truncate text-left ${St ? "italic text-[color:var(--ui-text-faint)]" : ""}`, children: Ie || v }),
                /* @__PURE__ */ p(ln, { className: "h-3 w-3 shrink-0 text-[color:var(--ui-text-faint)]" })
              ]
            }
          ),
          Rt
        ]
      }
    );
  }
  if (s === "morph")
    return /* @__PURE__ */ p(
      Ko,
      {
        expanded: de,
        collapsedWidth: F,
        expandedWidth: pe,
        rootRef: et,
        "data-picker-field": !0,
        className: M,
        style: A,
        trigger: c ? c({ values: [...n], items: t, display: at, open: de, toggle: ft }) : (
          /* The collapsed face IS the chip: one trigger recipe for both
             faces, so a morph picker matches every other value field. */
          /* @__PURE__ */ I(
            "button",
            {
              type: "button",
              disabled: C,
              tabIndex: de ? -1 : 0,
              onClick: ft,
              className: "ui-press flex w-full cursor-pointer select-none items-center justify-between gap-2 rounded-[var(--ui-radius-btn)] border border-[color:var(--ui-border-strong)] bg-[var(--ui-panel-bg)] text-left outline-none transition-colors hover:border-[color:var(--ui-input-focus-border)] disabled:cursor-default disabled:opacity-50",
              style: { padding: `${pn}px ${rn}px`, fontSize: yr },
              children: [
                /* @__PURE__ */ p("span", { className: `min-w-0 flex-1 truncate ${ct ? "italic text-[color:var(--ui-text-muted)]" : ""}`, children: at || v }),
                /* @__PURE__ */ p(ln, { className: "pointer-events-none h-3 w-3 shrink-0 text-[color:var(--ui-text-faint)]" })
              ]
            }
          )
        ),
        field: /* @__PURE__ */ I("div", { ref: jt, className: "relative h-full", children: [
          /* @__PURE__ */ p(
            "input",
            {
              ...Jt,
              tabIndex: de ? 0 : -1,
              className: `${Dr("sm")} h-full w-full`
            }
          ),
          Rt
        ] })
      }
    );
  const br = Ee ? q(5, 7, De) : 0, on = Ee ? q(9, 12, De) : 0;
  return y ? /* @__PURE__ */ p(
    "div",
    {
      ref: et,
      "data-picker-field": !0,
      className: `relative ${Ee ? "flex w-full items-center gap-1.5 rounded border border-[color:var(--ui-border-strong)] bg-[var(--ui-panel-bg)] text-left" : Ut ? "min-h-[1lh] w-full pb-[1lh]" : "h-[1lh] w-full"} ${M}`,
      style: Ee ? { padding: `${br}px ${on}px`, fontSize: q(12, 14, De), ...A } : A,
      children: /* @__PURE__ */ p(
        "input",
        {
          readOnly: !0,
          tabIndex: -1,
          value: at,
          className: Ee ? "w-full min-w-0 bg-transparent outline-none" : "absolute inset-0 h-full w-full bg-transparent text-inherit outline-none",
          style: { color: "inherit", caretColor: "transparent" }
        }
      )
    }
  ) : /* @__PURE__ */ I(
    "div",
    {
      ref: et,
      "data-picker-field": !0,
      className: `relative ${Ee ? "ui-press flex w-full items-center gap-1.5 rounded-[var(--ui-radius-btn)] border border-[color:var(--ui-border-strong)] bg-[var(--ui-panel-bg)] text-left outline-none focus-within:border-[color:var(--ui-input-focus-border)]" : Ut ? "min-h-[1lh] w-full pb-[1lh]" : An ? "w-max max-w-[400px] min-w-[72px]" : "h-[1lh] w-full"} ${M}`,
      style: Ee ? { padding: `${br}px ${on}px`, fontSize: yr, ...A } : A,
      onMouseDown: (Y) => Y.stopPropagation(),
      onContextMenu: (Y) => {
        Y.preventDefault(), Y.stopPropagation();
      },
      onAuxClick: ft,
      children: [
        Ee && c ? /* @__PURE__ */ p("span", { className: "pointer-events-none flex min-w-0 flex-1 items-center", children: c({ values: [...n], items: t, display: at, open: de, toggle: ft }) }) : l === "chips" && !de ? /* @__PURE__ */ I("span", { className: "flex min-w-0 flex-1 flex-wrap items-center gap-1", children: [
          n.map((Y) => /* @__PURE__ */ p(
            "span",
            {
              className: "inline-flex items-center rounded border border-[color:var(--ui-border)] bg-[var(--ui-card-bg)] px-1.5 py-0.5 text-[10px] text-[color:var(--ui-text)]",
              children: Ce(Y)
            },
            Y
          )),
          n.length === 0 && /* @__PURE__ */ p("span", { className: "italic text-[color:var(--ui-text-muted)]", children: v })
        ] }) : /* @__PURE__ */ p(
          "span",
          {
            className: `pointer-events-none text-left ${Ee ? "min-w-0 flex-1 truncate" : Ut ? "block whitespace-pre-wrap break-words leading-relaxed" : "absolute inset-y-0 inset-x-0 flex items-center truncate whitespace-nowrap"} ${ct ? "italic text-[color:var(--ui-text-muted)]" : ""}`,
            children: hn || v
          }
        ),
        Ut ? /* @__PURE__ */ p(
          "textarea",
          {
            ...Jt,
            rows: 1,
            className: "absolute inset-0 h-full w-full resize-none overflow-hidden whitespace-pre-wrap break-words bg-transparent text-transparent outline-none",
            style: { caretColor: "#2563eb", color: "transparent" }
          }
        ) : /* @__PURE__ */ p(
          "input",
          {
            ...Jt,
            className: An ? "block w-full bg-transparent text-transparent outline-none" : "absolute inset-0 h-full w-full bg-transparent text-transparent outline-none",
            style: An ? { fieldSizing: "content", width: "auto", minWidth: 72, maxWidth: 400, caretColor: "#2563eb", color: "transparent" } : Ee ? { caretColor: "#2563eb", color: "transparent", paddingLeft: on, paddingRight: on + 16 } : { caretColor: "#2563eb", color: "transparent" }
          }
        ),
        Ee && /* @__PURE__ */ p(ln, { className: "pointer-events-none h-3 w-3 shrink-0 text-[color:var(--ui-text-faint)]" }),
        Rt
      ]
    }
  );
}
const Ht = "all", ur = "All columns", jo = 1, Zp = "glide-column-view:v1";
function Wo(n) {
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
function dr(n) {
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
function Ti(n) {
  return {
    mode: n.mode,
    order: [...n.order],
    visible: n.visible ? [...n.visible] : null,
    frozen: [...n.frozen],
    ...n.widths ? { widths: { ...n.widths } } : {}
  };
}
function Fs(n) {
  const e = Wo(n);
  if (!e.some((i) => i.defaultVisible === !1 && !i.locked))
    return { mode: "all", order: [], visible: null, frozen: [] };
  const r = e.filter((i) => i.locked || i.defaultVisible !== !1).map((i) => i.key);
  return r.length === 0 ? { mode: "all", order: [], visible: null, frozen: [] } : { mode: "custom", order: e.map((i) => i.key), visible: r, frozen: [] };
}
function tn(n, e, t) {
  const r = Wo(n), i = new Map(r.map((w) => [w.key, w])), o = r.map((w) => w.key), s = new Set(o), l = r.filter((w) => w.locked).map((w) => w.key), a = new Set(l), u = new Set(r.filter((w) => w.identity && !w.locked).map((w) => w.key)), c = e ?? (t == null ? void 0 : t.defaultLayout) ?? Fs(r), d = (w, M, A, L, j) => {
    const W = o.filter((P) => !a.has(P)), le = W.filter((P) => L.includes(P) && u.has(P)), oe = W.filter((P) => !le.includes(P)), ee = [...l, ...le, ...oe], _ = [...ee];
    return Bs(
      r,
      i,
      l,
      u,
      _,
      ee,
      le,
      { mode: w, order: [], visible: null, frozen: le, ...j ? { widths: j } : {} }
    );
  };
  if (!c || c.mode !== "custom") {
    const w = Array.isArray(c == null ? void 0 : c.frozen) ? c.frozen.filter((A) => typeof A == "string") : [], M = dr(c == null ? void 0 : c.widths);
    return d("all", [], null, w, M);
  }
  const f = Array.isArray(c.order) ? c.order.filter((w) => typeof w == "string") : [], h = Array.isArray(c.visible) ? c.visible.filter((w) => typeof w == "string") : [], m = Array.isArray(c.frozen) ? c.frozen.filter((w) => typeof w == "string") : [], g = dr(c.widths), v = /* @__PURE__ */ new Set([...f, ...h]), y = [], x = /* @__PURE__ */ new Set();
  for (const w of f)
    s.has(w) && !x.has(w) && (y.push(w), x.add(w));
  for (const w of h)
    s.has(w) && !x.has(w) && (y.push(w), x.add(w));
  for (const w of o)
    x.has(w) || (y.push(w), x.add(w), v.has(w) || v.add(w));
  const C = /* @__PURE__ */ new Set();
  for (const w of h) s.has(w) && C.add(w);
  for (const w of l) C.add(w);
  if (C.size === 0)
    return tn(r, Fs(r));
  const k = /* @__PURE__ */ new Set();
  for (const w of m)
    u.has(w) && C.has(w) && k.add(w);
  const N = Qp(y, l, C, k, u), T = N.filter((w) => C.has(w)), $ = N.filter((w) => k.has(w) && C.has(w) && !a.has(w)), D = N;
  return Bs(
    r,
    i,
    l,
    u,
    T,
    D,
    $,
    {
      mode: "custom",
      order: D,
      visible: T,
      frozen: $,
      ...g ? { widths: g } : {}
    }
  );
}
function Qp(n, e, t, r, i) {
  const o = e.filter((d) => t.has(d)), s = new Set(o), l = n.filter((d) => r.has(d) && i.has(d) && t.has(d) && !s.has(d)), a = new Set(l);
  for (const d of r)
    i.has(d) && t.has(d) && !s.has(d) && !a.has(d) && (l.push(d), a.add(d));
  const u = /* @__PURE__ */ new Set([...o, ...l]), c = n.filter((d) => !u.has(d));
  return [...o, ...l, ...c];
}
function Bs(n, e, t, r, i, o, s, l) {
  const a = new Set(i), u = new Set(s), c = new Set(t), d = o.map((y, x) => {
    const C = e.get(y);
    return C ? {
      spec: C,
      visible: a.has(y),
      frozen: u.has(y) && !c.has(y),
      orderIndex: x
    } : null;
  }).filter((y) => y != null), f = d.filter((y) => y.visible), h = d.filter((y) => !y.visible), m = t.filter((y) => a.has(y)), g = s.filter((y) => a.has(y)), v = [...m, ...g];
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
    layout: l
  };
}
function wg(n, e) {
  const t = dr(e);
  return {
    mode: "custom",
    order: n.layout.mode === "custom" && n.layout.order.length > 0 ? [...n.layout.order] : n.ordered.map((r) => r.spec.key),
    visible: [...n.visibleKeys],
    frozen: [...n.frozenKeys],
    ...t ? { widths: t } : {}
  };
}
function Wr(n, e, t, r, i) {
  return tn(n, {
    mode: "custom",
    order: e,
    visible: t,
    frozen: r,
    ...i ? { widths: i } : {}
  }).layout;
}
function qr(n) {
  return n.layout.mode === "custom" && n.layout.order.length > 0 ? [...n.layout.order] : n.ordered.map((e) => e.spec.key);
}
function kg(n, e, t, r) {
  const i = tn(e, n), o = i.ordered.find((c) => c.spec.key === t);
  if (!o) return i.layout;
  if (o.spec.locked && r !== !0) return n ?? i.layout;
  const s = r ?? !o.visible;
  if (s === o.visible || !s && i.visibleKeys.length <= 1) return n ?? i.layout;
  const l = new Set(i.visibleKeys);
  s ? l.add(t) : l.delete(t);
  const a = qr(i), u = a.filter((c) => l.has(c));
  return Wr(e, a, u, i.frozenKeys, n == null ? void 0 : n.widths);
}
function Sg(n, e, t) {
  const r = tn(e, n), i = new Set(t), o = new Set(r.visibleKeys);
  let s = !1;
  for (const u of r.ordered)
    u.spec.locked || !u.visible && i.has(u.spec.key) && (o.add(u.spec.key), s = !0);
  if (!s) return n ?? r.layout;
  const l = qr(r), a = l.filter((u) => o.has(u));
  return Wr(e, l, a, r.frozenKeys, n == null ? void 0 : n.widths);
}
function em(n, e) {
  const t = tn(e, n);
  return tn(e, {
    mode: "all",
    order: [],
    visible: null,
    frozen: [...t.frozenKeys],
    ...n != null && n.widths ? { widths: n.widths } : {}
  }).layout;
}
function tm(n) {
  const e = new Set(n.lockedKeys), t = new Set(n.frozenKeys), r = [], i = [], o = [];
  for (const l of n.ordered) {
    const a = l.spec.key;
    e.has(a) ? r.push(l) : t.has(a) ? i.push(l) : o.push(l);
  }
  const s = [];
  return r.length > 0 && s.push({ zone: "locked", label: "Always", columns: r }), i.length > 0 && s.push({ zone: "frozen", label: "Frozen", columns: i }), o.length > 0 && s.push({ zone: "rest", label: "Columns", columns: o }), s;
}
function Fr(n, e) {
  return n.ordered.find((r) => r.spec.key === e) ? n.lockedKeys.includes(e) ? "locked" : n.frozenKeys.includes(e) ? "frozen" : "rest" : null;
}
function fr(n, e) {
  const t = Fr(n, e);
  if (!t) return [];
  if (t === "locked") return [...n.lockedKeys];
  const r = new Set(n.lockedKeys), i = new Set(n.frozenKeys), o = qr(n);
  return t === "frozen" ? o.filter((s) => i.has(s)) : o.filter((s) => !r.has(s) && !i.has(s));
}
function nm(n, e, t) {
  if (!e || !t || e === t) return -1;
  const r = Fr(n, e), i = Fr(n, t);
  if (!r || r !== i || r === "locked") return -1;
  const o = fr(n, e), s = o.indexOf(e), l = o.indexOf(t);
  return s < 0 || l < 0 || s === l ? -1 : l;
}
function rm(n, e, t) {
  const r = fr(n, e), i = r.indexOf(e);
  return i < 0 || t < 0 || t >= r.length || i === t ? 0 : t > i ? 1 : -1;
}
function im(n, e, t, r) {
  const i = tn(e, n);
  if (!t || !r || t === r) return n ?? i.layout;
  const o = Fr(i, t), s = Fr(i, r);
  if (!o || o !== s || o === "locked") return n ?? i.layout;
  const l = fr(i, t), a = l.indexOf(t), u = l.indexOf(r);
  if (a < 0 || u < 0 || a === u) return n ?? i.layout;
  const c = [...l];
  c.splice(a, 1), c.splice(u, 0, t);
  const d = new Set(i.lockedKeys), f = new Set(i.frozenKeys);
  let h = 0;
  const m = qr(i).map((y) => (o === "frozen" ? f.has(y) : !d.has(y) && !f.has(y)) ? c[h++] : y), g = new Set(i.visibleKeys), v = m.filter((y) => g.has(y));
  return Wr(e, m, v, i.frozenKeys, n == null ? void 0 : n.widths);
}
function Cg(n, e, t, r) {
  const i = tn(e, n), o = i.ordered.find((u) => u.spec.key === t);
  if (!o || o.spec.locked) return n ?? i.layout;
  const s = fr(i, t), l = s.indexOf(t), a = l + r;
  return l < 0 || a < 0 || a >= s.length ? n ?? i.layout : im(n, e, t, s[a]);
}
function Ng(n, e, t, r) {
  const i = tn(e, n), o = i.ordered.find((a) => a.spec.key === t);
  if (!o || !o.spec.identity || o.spec.locked || !o.visible || o.frozen === r) return n ?? i.layout;
  const s = new Set(i.frozenKeys);
  r ? s.add(t) : s.delete(t);
  const l = qr(i);
  return Wr(e, l, i.visibleKeys, [...s], n == null ? void 0 : n.widths);
}
function Tg(n, e) {
  const t = tn(e, n), r = Wo(e).map((s) => s.key), i = new Set(t.visibleKeys), o = r.filter((s) => i.has(s));
  return Wr(e, r, o, t.frozenKeys, n == null ? void 0 : n.widths);
}
function om() {
  return {
    id: Ht,
    name: ur,
    builtin: !0,
    layout: { mode: "all", order: [], visible: null, frozen: [] }
  };
}
function sm(n) {
  return [om(), ...n.presets.map((e) => ({ ...e, layout: Ti(e.layout) }))];
}
function lm(n) {
  return sm({ presets: [...n] });
}
let _s = 0;
function am(n) {
  const e = new Set(n.presets.map((r) => r.id));
  let t;
  do
    _s += 1, t = `preset-${Date.now().toString(36)}-${_s.toString(36)}`;
  while (e.has(t));
  return t;
}
function cm(n, e, t = {}) {
  const r = n.trim();
  if (!r) return "Enter a preset name.";
  const i = r.toLowerCase();
  if (i === ur.toLowerCase())
    return `“${ur}” is reserved for the built-in view.`;
  if (!t.allowExistingUpdate) {
    const o = e.find((s) => s.id !== t.excludeId && s.name.trim().toLowerCase() === i);
    if (o) return `A preset named “${o.name}” already exists.`;
  }
  return null;
}
function Eg(n, e, t, r) {
  const i = e.trim();
  if (!i || i.toLowerCase() === ur.toLowerCase())
    return { store: n, preset: null };
  const o = i.toLowerCase(), s = n.presets.find((c) => c.name.trim().toLowerCase() === o), a = {
    id: (s == null ? void 0 : s.id) ?? (r && r !== Ht && !n.presets.some((c) => c.id === r) ? r : am(n)),
    name: i,
    layout: Ti(t)
  }, u = s ? n.presets.map((c) => c.id === s.id ? a : c) : [...n.presets, a];
  return { store: { ...n, presets: u }, preset: a };
}
function Mg(n, e, t) {
  const r = t.trim();
  if (!r || e === Ht || r.toLowerCase() === ur.toLowerCase()) return n;
  const i = n.presets.find((s) => s.id === e);
  if (!i) return n;
  const o = r.toLowerCase();
  return n.presets.some((s) => s.id !== e && s.name.trim().toLowerCase() === o) || i.name === r ? n : { ...n, presets: n.presets.map((s) => s.id === e ? { ...s, name: r } : s) };
}
function Rg(n, e) {
  return e === Ht || !n.presets.some((t) => t.id === e) ? n : {
    ...n,
    presets: n.presets.filter((t) => t.id !== e),
    activePresetId: n.activePresetId === e ? null : n.activePresetId
  };
}
function Ig(n, e, t) {
  if (e === Ht) {
    const o = em(n.layout, t);
    return { ...n, layout: Hs(o), activePresetId: Ht };
  }
  const r = n.presets.find((o) => o.id === e);
  if (!r) return n;
  const i = tn(t, r.layout).layout;
  return { ...n, layout: Hs(i), activePresetId: e };
}
function Hs(n) {
  const { widths: e, ...t } = n;
  return t;
}
function um(n) {
  if (!n || n.builtin) return;
  const e = dr(n.layout.widths);
  return e ? { ...e } : void 0;
}
function dm(n, e) {
  if (!n && !e) return !0;
  if (!n || !e) return !1;
  const t = Object.keys(n), r = Object.keys(e);
  if (t.length !== r.length) return !1;
  for (const i of t) if (n[i] !== e[i]) return !1;
  return !0;
}
function Ks(n) {
  return JSON.stringify({
    mode: n.mode,
    order: n.mode === "all" ? [] : n.order,
    visible: n.mode === "all" ? null : n.visible,
    frozen: n.frozen
  });
}
function Ag(n, e, t, r) {
  const i = n.layout;
  if (i.mode === "all") return Ht;
  const o = Ks(i), s = dr(r);
  for (const l of e) {
    if (l.builtin || l.id === Ht) continue;
    const a = tn(t, l.layout).layout;
    if (a.mode === "custom" && Ks(a) === o && dm(um(l), s))
      return l.id;
  }
  return null;
}
function fm(n, e) {
  const t = e.trim().toLowerCase();
  return t ? n.filter((r) => `${r.label} ${r.group ?? ""} ${r.key} ${r.description ?? ""}`.toLowerCase().includes(t)) : [...n];
}
function Dg(n) {
  var r;
  const e = [], t = /* @__PURE__ */ new Map();
  for (const i of n) {
    const o = ((r = i.group) == null ? void 0 : r.trim()) || "Columns";
    let s = t.get(o);
    s || (s = { group: o, columns: [] }, t.set(o, s), e.push(s)), s.columns.push(i);
  }
  return e;
}
const fo = () => ({
  version: jo,
  layout: null,
  activePresetId: null,
  presets: []
});
function $g() {
  return fo();
}
function js(n) {
  if (!n || typeof n != "object" || Array.isArray(n)) return null;
  const e = n, t = e.mode === "all" || e.mode === "custom" ? e.mode : null;
  if (!t) return null;
  const r = (a) => Array.isArray(a) ? a.filter((u) => typeof u == "string" && u.length > 0) : [], i = t === "all" ? [] : r(e.order), o = t === "all" ? null : r(e.visible), s = r(e.frozen), l = dr(e.widths);
  return t === "custom" && !Array.isArray(e.visible) ? null : {
    mode: t,
    order: i,
    visible: o,
    frozen: s,
    ...l ? { widths: l } : {}
  };
}
function Lg(n) {
  let e = n;
  if (typeof n == "string")
    try {
      e = JSON.parse(n);
    } catch {
      return fo();
    }
  if (!e || typeof e != "object" || Array.isArray(e)) return fo();
  const t = e, r = js(t.layout), i = [], o = /* @__PURE__ */ new Set([Ht]);
  if (Array.isArray(t.presets))
    for (const a of t.presets) {
      if (!a || typeof a != "object") continue;
      const u = a;
      if (typeof u.id != "string" || !u.id || o.has(u.id) || typeof u.name != "string" || !u.name.trim() || u.name.trim().toLowerCase() === ur.toLowerCase()) continue;
      const c = js(u.layout);
      c && (o.add(u.id), i.push({ id: u.id, name: u.name.trim(), layout: c }));
    }
  const s = t.activePresetId, l = typeof s == "string" && (s === Ht || i.some((a) => a.id === s)) ? s : null;
  return { version: jo, layout: r, activePresetId: l, presets: i };
}
function zg(n) {
  const e = {
    version: jo,
    layout: n.layout ? Ti(n.layout) : null,
    activePresetId: n.activePresetId ?? null,
    presets: n.presets.map((t) => ({ id: t.id, name: t.name, layout: Ti(t.layout) }))
  };
  return JSON.stringify(e);
}
function Pg(n) {
  var o, s;
  const e = (l) => encodeURIComponent(l || ""), t = e(((o = n.userId) == null ? void 0 : o.trim()) || "local"), r = e(((s = n.projectId) == null ? void 0 : s.trim()) || "none"), i = e(n.gridKey.trim());
  return `${Zp}:${t}:${r}:${i}`;
}
function Og(n, e, t) {
  if (!n || e.length === 0 || t.length === 0) return;
  const r = Math.max(0, Math.min(e.length - 1, Math.trunc(n[0]))), i = Math.max(0, Math.min(e.length - 1, Math.trunc(n[1]))), o = Math.min(r, i), s = Math.max(r, i), l = new Set(e.slice(o, s + 1)), a = [];
  if (t.forEach((d, f) => {
    l.has(d) && a.push(f);
  }), a.length === 0) return;
  const u = a[0], c = a[a.length - 1];
  if (c - u + 1 === a.length) {
    for (let d = u; d <= c; d++)
      if (!l.has(t[d])) return;
    return [u, c];
  }
}
function hm({
  model: n,
  query: e,
  onQueryChange: t
}) {
  const { resolved: r, moveColumn: i, reorderColumn: o } = n, s = S(null), l = Ue(() => new Set(r.lockedKeys), [r.lockedKeys]), a = Ue(() => new Set(r.frozenKeys), [r.frozenKeys]), u = r.visibleKeys.length, c = r.hiddenCount, d = Ue(() => tm(r), [r]), f = Ue(() => {
    if (!e.trim()) return d;
    const w = new Set(
      fm(r.ordered.map((M) => M.spec), e).map((M) => M.key)
    );
    return d.map((M) => ({ ...M, columns: M.columns.filter((A) => w.has(A.spec.key)) })).filter((M) => M.columns.length > 0);
  }, [d, r.ordered, e]), h = ne((D, w) => {
    if (l.has(D)) return !1;
    const M = fr(r, D), A = M.indexOf(D), L = A + w;
    return A >= 0 && L >= 0 && L < M.length;
  }, [l, r]), m = S(/* @__PURE__ */ new Map()), g = S(/* @__PURE__ */ new Map()), v = ne((D) => m.current.get(D) ?? null, []), [y, x] = re(null), C = ne((D, w) => {
    if (o) {
      o(D, w);
      return;
    }
    const M = nm(r, D, w);
    M < 0 || x({ key: D, targetIndex: M, lastLayout: null, lastIndex: null });
  }, [o, r]);
  ce(() => {
    if (!y || y.lastLayout === r.layout) return;
    const w = fr(r, y.key).indexOf(y.key);
    if (w < 0) {
      x(null);
      return;
    }
    if (y.lastIndex !== null && w === y.lastIndex) {
      x(null);
      return;
    }
    const M = rm(r, y.key, y.targetIndex);
    if (M === 0) {
      x(null);
      return;
    }
    x({ ...y, lastLayout: r.layout, lastIndex: w }), i(y.key, M);
  }, [y, r, i]);
  const [k, N] = re(null);
  ce(() => {
    if (!k) return;
    const D = g.current.get(k);
    if (!D) {
      N(null);
      return;
    }
    D.focus({ preventScroll: !0 }), N(null);
  }, [k, r.visibleKeys]);
  const T = Ue(() => f.flatMap(
    (D) => D.columns.map((w) => ({
      key: w.spec.key,
      zone: D.zone,
      draggable: !l.has(w.spec.key)
    }))
  ), [f, l]), $ = Fp({
    rows: T,
    rowElement: v,
    onReorder: C
  });
  return /* @__PURE__ */ I("div", { className: "space-y-3", "data-glide-column-panel": !0, children: [
    /* @__PURE__ */ I("div", { className: "flex flex-wrap items-center gap-2", children: [
      /* @__PURE__ */ I("div", { className: "relative min-w-[180px] flex-1", children: [
        /* @__PURE__ */ p(Rr, { className: "pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[color:var(--ui-text-faint)]", "aria-hidden": !0 }),
        /* @__PURE__ */ p(
          "input",
          {
            ref: s,
            type: "text",
            inputMode: "search",
            value: e,
            onChange: (D) => t(D.target.value),
            placeholder: "Search columns, groups…",
            "aria-label": "Search columns",
            className: `w-full pl-8 pr-8 ${Dr("sm")}`,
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
              var D;
              t(""), (D = s.current) == null || D.focus();
            },
            className: "absolute right-2 top-1/2 -translate-y-1/2 rounded p-0.5 text-[color:var(--ui-text-faint)] hover:text-[color:var(--ui-text-strong)] cursor-pointer",
            children: /* @__PURE__ */ p(Hn, { className: "w-3.5 h-3.5", "aria-hidden": !0 })
          }
        )
      ] }),
      /* @__PURE__ */ I("div", { className: "flex flex-wrap items-center gap-1", "data-glide-reset-actions": !0, children: [
        /* @__PURE__ */ p(
          wt,
          {
            variant: "subtle",
            size: "minimal",
            onClick: () => n.showAll(),
            disabled: c === 0 && r.layout.mode === "all",
            icon: /* @__PURE__ */ p(oi, { className: "w-3.5 h-3.5 shrink-0", "aria-hidden": !0 }),
            children: "Show all columns"
          }
        ),
        /* @__PURE__ */ p(
          wt,
          {
            variant: "subtle",
            size: "minimal",
            onClick: () => n.resetOrder(),
            icon: /* @__PURE__ */ p(Ir, { className: "w-3.5 h-3.5 shrink-0", "aria-hidden": !0 }),
            children: "Reset order"
          }
        ),
        n.canResetWidths && /* @__PURE__ */ p(
          wt,
          {
            variant: "subtle",
            size: "minimal",
            onClick: () => n.resetWidths(),
            icon: /* @__PURE__ */ p(Ir, { className: "w-3.5 h-3.5 shrink-0", "aria-hidden": !0 }),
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
        children: f.length === 0 ? /* @__PURE__ */ p("p", { className: "px-3 py-6 text-center text-xs text-[color:var(--ui-text-muted)]", "data-glide-column-search-empty": !0, children: e.trim() ? `No columns match “${e.trim()}”.` : "No columns." }) : f.map((D) => /* @__PURE__ */ I(rt.Fragment, { children: [
          /* @__PURE__ */ p(
            "div",
            {
              "data-glide-zone": D.zone,
              className: "bg-[var(--ui-card-band)] px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-[color:var(--ui-text-faint)]",
              children: D.label
            }
          ),
          D.columns.map((w) => {
            const M = w.spec.key, A = w.spec.label, L = w.visible, j = l.has(M), W = a.has(M), le = L && u <= 1, oe = $.draggingKey === M;
            return /* @__PURE__ */ I(
              "div",
              {
                ref: (ee) => {
                  ee ? m.current.set(M, ee) : m.current.delete(M);
                },
                "data-glide-order-row": M,
                "data-glide-column-row": M,
                "data-column-zone": D.zone,
                "data-column-visible": L ? "true" : "false",
                "data-dragging": oe ? "true" : void 0,
                "data-drop-target": $.draggingKey && $.overKey === M ? "true" : void 0,
                style: $.rowStyle(M),
                className: `flex items-center gap-2 px-2.5 py-1.5 text-xs hover:bg-[var(--ui-item-hover-bg)] ${oe ? "z-30 opacity-80 shadow-lg bg-[var(--ui-card-bg)]" : L ? "" : "opacity-60"}`,
                children: [
                  j ? /* @__PURE__ */ p("span", { className: "w-6 shrink-0", "aria-hidden": !0 }) : /* @__PURE__ */ p(
                    zp,
                    {
                      ref: (ee) => {
                        ee ? g.current.set(M, ee) : g.current.delete(M);
                      },
                      label: A,
                      ...$.gripProps(M),
                      onKeyDown: (ee) => {
                        if (ee.key !== "ArrowUp" && ee.key !== "ArrowDown") return;
                        ee.preventDefault(), ee.stopPropagation();
                        const _ = ee.key === "ArrowUp" ? -1 : 1;
                        h(M, _) && (i(M, _), N(M));
                      }
                    }
                  ),
                  j ? /* @__PURE__ */ I("span", { className: "flex min-w-0 flex-1 items-center gap-1.5 font-medium text-[color:var(--ui-text-strong)]", children: [
                    /* @__PURE__ */ p("span", { className: "truncate", title: A, children: A }),
                    w.spec.group && /* @__PURE__ */ p("span", { className: "shrink-0 text-[10px] font-normal text-[color:var(--ui-text-faint)]", children: w.spec.group })
                  ] }) : /* @__PURE__ */ p(
                    xl,
                    {
                      variant: "plain",
                      checked: L,
                      disabled: le,
                      onChange: (ee) => n.toggleColumn(M, ee),
                      label: /* @__PURE__ */ I("span", { className: "flex min-w-0 items-center gap-1.5", children: [
                        /* @__PURE__ */ p("span", { className: `truncate ${L ? "text-[color:var(--ui-text-strong)]" : "text-[color:var(--ui-text-muted)]"}`, title: A, children: A }),
                        w.spec.group && /* @__PURE__ */ p("span", { className: "shrink-0 text-[10px] font-normal text-[color:var(--ui-text-faint)]", children: w.spec.group }),
                        !L && /* @__PURE__ */ p("span", { className: "shrink-0 rounded border border-[color:var(--ui-border)] px-1 py-0.5 text-[9px] uppercase tracking-wide text-[color:var(--ui-text-faint)]", children: "Hidden" })
                      ] }),
                      labelClassName: "min-w-0 flex-1 text-left",
                      className: "min-w-0 flex-1"
                    }
                  ),
                  j ? /* @__PURE__ */ I("span", { className: "inline-flex shrink-0 items-center gap-1 text-[10px] text-[color:var(--ui-text-faint)]", children: [
                    /* @__PURE__ */ p(mc, { className: "w-3 h-3", "aria-hidden": !0 }),
                    " Pinned"
                  ] }) : w.spec.identity && /* @__PURE__ */ p(
                    wt,
                    {
                      variant: "subtle",
                      size: "minimal",
                      iconOnly: !0,
                      active: W,
                      disabled: !L,
                      onClick: () => n.setFrozen(M, !W),
                      "aria-label": W ? `Unfreeze ${A}` : `Freeze ${A}`,
                      title: W ? `Unfreeze ${A}` : `Freeze ${A}`,
                      children: W ? /* @__PURE__ */ p(gc, { className: "w-3.5 h-3.5", "aria-hidden": !0 }) : /* @__PURE__ */ p(yc, { className: "w-3.5 h-3.5", "aria-hidden": !0 })
                    }
                  )
                ]
              },
              M
            );
          })
        ] }, D.zone))
      }
    )
  ] });
}
function Xa(n) {
  const e = lm(n.presets), t = n.resolved.layout;
  let r = n.activePresetId ?? null;
  r === Ht && t.mode !== "all" && (r = null), r === null && t.mode === "all" && (r = Ht);
  const i = r ? e.find((o) => o.id === r) ?? null : null;
  return i ? { presets: e, activeId: i.id, label: i.name } : { presets: e, activeId: null, label: "Custom" };
}
function pm(n, e, t) {
  const r = n.trim(), i = r.toLowerCase(), o = e.find((s) => s.builtin && s.name.trim().toLowerCase() === i);
  return o && o.id !== Ht ? `“${o.name}” is reserved for the built-in view.` : cm(r, e, { excludeId: t });
}
function mm({ open: n, onClose: e, model: t, theme: r }) {
  const i = Pt(), o = r ?? (i == null ? void 0 : i.mode) ?? "dark", { specs: s, resolved: l, presets: a, activePresetId: u, canResetWidths: c } = t, [d, f] = re(""), [h, m] = re(!1), g = S(null), v = S(0), y = Ue(
    () => Xa(t),
    [t.resolved, t.presets, t.activePresetId]
  ), x = l.hiddenCount, C = l.visibleKeys.length, k = Ue(
    () => y.presets.map((L) => ({
      id: L.id,
      name: L.name,
      builtin: !!L.builtin
    })),
    [y.presets]
  );
  ce(() => {
    n && (f(""), m(!1), g.current = null);
  }, [n]);
  const N = ne((L) => {
    m(L), L || (g.current = null);
  }, []), T = ne((L) => {
    t.applyPreset(L);
  }, [t]), $ = ne(() => {
    v.current += 1;
    const L = `draft-view-${Date.now().toString(36)}-${v.current}`;
    return g.current = L, L;
  }, []), D = ne((L, j) => {
    const W = y.presets.find((ee) => ee.id === L);
    if (W && (W.builtin || W.id === Ht))
      return "Built-in views cannot be renamed.";
    const le = L === g.current && !W, oe = pm(j, y.presets, le ? null : L);
    if (oe) return oe;
    le ? (g.current = null, t.savePreset(j.trim())) : t.renamePreset(L, j.trim());
  }, [y.presets, t]), w = ne((L) => {
    const j = y.presets.find((W) => W.id === L);
    !j || j.builtin || L === Ht || t.deletePreset(L);
  }, [y.presets, t]), M = /* @__PURE__ */ I(Ou, { children: [
    /* @__PURE__ */ p(
      "span",
      {
        className: "mr-auto text-[11px] text-[color:var(--ui-text-muted)]",
        "data-glide-hidden-count": x,
        children: x > 0 ? `${x} hidden · ${C} of ${s.length} columns shown` : `${s.length} column${s.length === 1 ? "" : "s"} shown`
      }
    ),
    /* @__PURE__ */ p(kr, { variant: "hero", onClick: e, children: "Done" })
  ] }), A = /* @__PURE__ */ I(
    wt,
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
        /* @__PURE__ */ p(ln, { className: "w-3 h-3 shrink-0 text-[color:var(--ui-text-faint)]", "aria-hidden": !0 })
      ]
    }
  );
  return /* @__PURE__ */ p(
    Il,
    {
      open: n,
      onClose: e,
      title: "Columns",
      icon: /* @__PURE__ */ p(Js, { className: "w-4 h-4" }),
      width: "max-w-[640px]",
      theme: r,
      footer: M,
      children: /* @__PURE__ */ I("div", { className: "p-4 sm:p-5 space-y-3", "data-glide-column-manager": !0, children: [
        /* @__PURE__ */ I("div", { className: "flex flex-wrap items-center gap-2", "data-glide-manager-view": !0, children: [
          /* @__PURE__ */ p("span", { className: "text-xs font-medium text-[color:var(--ui-text-muted)]", children: "View" }),
          /* @__PURE__ */ p(
            zu,
            {
              open: h,
              onClose: N,
              items: k,
              activeId: y.activeId ?? "",
              onSelect: T,
              onRename: D,
              onDelete: w,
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
          hm,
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
function Ws() {
  const n = Hr(Co());
  return /* @__PURE__ */ p(Xe.Separator, { className: n.separator });
}
function Fg({
  model: n,
  extraItems: e,
  reveal: t = !1,
  compact: r = !1,
  theme: i,
  align: o = "left",
  presenceAnchor: s,
  className: l = "",
  label: a = "View columns",
  testId: u
}) {
  const c = Pt(), d = i ?? ((c == null ? void 0 : c.mode) === "dark" ? "dark" : "light"), f = d === "dark" ? "dark" : "light", [h, m] = re(!1), [g, v] = re(!1), y = S(null), { resolved: x, canResetWidths: C } = n, k = x.hiddenCount, N = Ue(
    () => Xa(n),
    [n.resolved, n.presets, n.activePresetId]
  ), T = N.presets, $ = N.activeId, D = k > 0 ? /* @__PURE__ */ p(
    "span",
    {
      "data-glide-hidden-count": !0,
      className: "ml-1 inline-flex min-w-4 items-center justify-center rounded-full bg-[var(--ui-item-active-bg)] px-1 text-[10px] font-semibold tabular-nums text-[color:var(--ui-text-strong)]",
      children: k
    }
  ) : null, w = k > 0 ? `${a} — ${k} hidden` : a, M = ne(() => {
    m(!1), v(!0);
  }, []), A = ne(() => {
    var W;
    const j = (W = y.current) == null ? void 0 : W.querySelector('button, [role="button"]');
    j == null || j.focus(), M();
  }, [M]), L = t ? /* @__PURE__ */ I(
    wt,
    {
      theme: f,
      variant: "subtle",
      title: w,
      "aria-label": w,
      icon: /* @__PURE__ */ p(oi, { className: "w-3.5 h-3.5 shrink-0" }),
      collapse: k === 0,
      revealOnHover: k === 0,
      ...s ? { "data-presence-anchor": s } : {},
      children: [
        "View",
        D,
        /* @__PURE__ */ p(ln, { className: "w-3 h-3 shrink-0 text-[color:var(--ui-text-faint)]" })
      ]
    }
  ) : /* @__PURE__ */ I(
    wt,
    {
      theme: f,
      variant: "subtle",
      size: "minimal",
      title: w,
      "aria-label": w,
      icon: /* @__PURE__ */ p(oi, { className: "w-3.5 h-3.5 shrink-0" }),
      ...s ? { "data-presence-anchor": s } : {},
      children: [
        "View",
        D,
        /* @__PURE__ */ p(ln, { className: "w-3 h-3 shrink-0 text-[color:var(--ui-text-faint)]" })
      ]
    }
  );
  return /* @__PURE__ */ I("span", { ref: y, className: `inline-flex ${l}`, "data-glide-view-menu": r ? "compact" : void 0, "data-testid": u, children: [
    /* @__PURE__ */ I(
      jr,
      {
        open: h,
        onOpenChange: m,
        width: "w-64",
        theme: d,
        align: o,
        trigger: L,
        children: [
          /* @__PURE__ */ p(
            Xn,
            {
              onClick: A,
              icon: /* @__PURE__ */ p(Js, { className: "w-3.5 h-3.5 shrink-0" }),
              trailing: k > 0 ? /* @__PURE__ */ I("span", { "data-glide-hidden-count": !0, className: "text-[10px] tabular-nums text-[color:var(--ui-text-faint)]", children: [
                k,
                " hidden"
              ] }) : void 0,
              children: "Manage columns…"
            }
          ),
          /* @__PURE__ */ p(
            Xn,
            {
              onClick: () => {
                n.showAll(), m(!1);
              },
              disabled: k === 0 && x.layout.mode === "all",
              icon: /* @__PURE__ */ p(oi, { className: "w-3.5 h-3.5 shrink-0" }),
              children: "Show all columns"
            }
          ),
          /* @__PURE__ */ p(
            Xn,
            {
              onClick: () => {
                n.resetOrder(), C && n.resetWidths(), m(!1);
              },
              icon: /* @__PURE__ */ p(Ir, { className: "w-3.5 h-3.5 shrink-0" }),
              children: C ? "Reset order & widths" : "Reset order"
            }
          ),
          /* @__PURE__ */ p(Ws, {}),
          /* @__PURE__ */ p(Ml, { id: "glide-column-views", label: "Column views", width: "w-64", children: T.map((j) => {
            const W = $ === j.id;
            return /* @__PURE__ */ p(
              Xn,
              {
                selected: W,
                onClick: () => {
                  n.applyPreset(j.id), m(!1);
                },
                trailing: W ? /* @__PURE__ */ p(hr, { className: "w-3.5 h-3.5 shrink-0" }) : void 0,
                children: j.name
              },
              j.id
            );
          }) }),
          e ? /* @__PURE__ */ I(pt, { children: [
            /* @__PURE__ */ p(Ws, {}),
            e
          ] }) : null
        ]
      }
    ),
    /* @__PURE__ */ p(
      mm,
      {
        open: g,
        onClose: () => v(!1),
        model: n,
        theme: f
      }
    )
  ] });
}
export {
  Ht as ALL_COLUMNS_PRESET_ID,
  ur as ALL_COLUMNS_PRESET_NAME,
  wt as Button,
  bg as CardSection,
  ko as CheckMark,
  xl as Checkbox,
  eg as Checklist,
  dg as ChromeHeader,
  ug as ContentRow,
  jm as ContextMenu,
  qm as ContextMenuDivider,
  Wm as ContextMenuItem,
  Vm as ContextMenuSub,
  Va as DRAG_ACTIVATION_DISTANCE,
  iu as DROPDOWN_MAX_HEIGHT,
  Qm as DatePicker,
  Um as DialogProvider,
  zp as DragGrip,
  Xn as DropdownItem,
  jr as DropdownMenu,
  Ml as DropdownSubmenu,
  So as DropdownThemeContext,
  Ep as FONTS,
  ng as FloatingChrome,
  Zm as FloatingToggle,
  Rp as FontMenu,
  gg as FormatToolbar,
  Zp as GLIDE_COLUMN_STORE_PREFIX,
  jo as GLIDE_COLUMN_STORE_VERSION,
  mm as GlideColumnManagerDialog,
  Fg as GlideViewMenu,
  Je as IS_COARSE,
  Qc as IS_TOUCH_CAPABLE,
  zu as ItemManagerDropdown,
  Gm as LongPressMenuProvider,
  Rn as MORPH_EASE,
  Lt as MORPH_MS,
  go as MORPH_OPACITY_MS,
  Kr as MenuHighlightContext,
  Nl as MenuSearchContext,
  Il as Modal,
  Ou as ModalFooter,
  kr as ModalFooterButton,
  vg as MorphActionField,
  _p as MorphSearchField,
  vl as NO_SELECTION_IDS,
  yg as NumberInput,
  xg as PickerField,
  $m as PopoutWindowContext,
  mg as RICH_TEXT_STATE_IDLE,
  tg as RadioList,
  Tp as RichTextEditor,
  Dp as SCRUB_PX_PER_STEP,
  Wp as SearchMenu,
  cg as SectionHeader,
  ag as Seg,
  mi as SelectionCheck,
  bl as SelectionContext,
  kl as SelectionFooter,
  fg as StructureControls,
  Eo as SubmenuContext,
  Km as TAB_PILL,
  cd as TB_BTN,
  Xr as TB_BTN_ICON,
  ud as TB_DANGER,
  zl as TB_DIVIDER,
  dd as TB_INPUT,
  lg as TB_NUM,
  hd as TB_PICKER,
  rg as TB_ROW_LABEL,
  fd as TB_SEG,
  ig as TB_TOGGLE,
  sg as TB_TOGGLE_OFF,
  og as TB_TOGGLE_ON,
  wl as TabFace,
  _m as ThemeProvider,
  Hm as ThemeScope,
  bp as Token,
  yp as TokenChipView,
  Zr as ToolButton,
  Un as Tooltip,
  yo as ZOOM_FROM,
  Ag as activeGlideColumnPresetId,
  Ig as applyGlideColumnPreset,
  jp as buildSearchMenuRows,
  om as builtInAllColumnsPreset,
  uu as buttonCloudOf,
  Ho as clampNumber,
  ru as cloneOverlayClose,
  q as coarsePx,
  bu as countHidden,
  Fs as defaultGlideColumnLayout,
  Rg as deleteGlideColumnPreset,
  $g as emptyGlideColumnStore,
  pg as escapeHtml,
  Os as formatPickerValues,
  Qs as getCoarseScale,
  Hr as getDropdownClasses,
  Fm as getHardwareKeyboard,
  Om as getLastPointerType,
  sm as glideColumnPresetList,
  nm as glideColumnReorderTargetIndex,
  Pg as glideColumnStoreKey,
  fr as glideColumnZoneKeys,
  Fr as glideColumnZoneOfKey,
  tm as glideColumnZones,
  cm as glidePresetNameError,
  um as glidePresetWidths,
  Dg as groupGlideColumns,
  Qo as groupSelectionState,
  Jp as hasPickerMatch,
  Dr as inputCls,
  Pp as isDragActivated,
  cn as isImeConfirm,
  Vu as isInteractiveElement,
  Lm as isPhoneViewport,
  eo as isTouchLike,
  Vp as lastPickerSegment,
  Kp as matchSearchItem,
  pl as menuAttributesOf,
  Ai as menuThemeOf,
  Cg as moveGlideColumn,
  Ls as nearestDragTarget,
  il as nearestOverlayOrigin,
  rm as nextGlideColumnMove,
  Wo as normalizeGlideColumnSpecs,
  Wa as normalizeSpaces,
  Qt as orderByCatalogue,
  er as overlayMorphEnabled,
  Lg as parseGlideColumnStore,
  Hp as parseSearchTags,
  Up as pickerCommittedKeys,
  Mn as pickerItemKey,
  Ga as pickerItemLabel,
  qp as pickerSegments,
  nu as playOverlayClose,
  tu as playOverlayOpen,
  As as preprocessTokenHtml,
  lm as presetListFor,
  Og as remapGlideSpan,
  Mg as renameGlideColumnPreset,
  im as reorderGlideColumn,
  Tg as resetGlideColumnOrder,
  tn as resolveGlideColumns,
  Ni as resolvePickerSegment,
  Ps as resolvePickerText,
  Sg as revealGlideColumns,
  bn as revealRowInScroller,
  ll as safeAreaInsets,
  zn as sameSelection,
  pp as sanitizeRichText,
  Eg as saveGlideColumnPreset,
  $p as scrubbedValue,
  fm as searchGlideColumns,
  Ja as searchMenuContent,
  cu as segModeOf,
  zg as serializeGlideColumnStore,
  zm as setCoarseScale,
  Ng as setGlideColumnFrozen,
  Zo as setSelected,
  em as showAllGlideColumns,
  wg as snapshotGlideColumnLayout,
  Ap as steppedValue,
  hg as stripRichText,
  mp as stripTokenWrappers,
  kg as toggleGlideColumn,
  yu as toggleSelected,
  Gp as unknownPickerValues,
  Pm as useCoarse,
  bo as useCoarseItemTap,
  nt as useCoarseScale,
  En as useCoarseSize,
  mo as useCurrentDocument,
  _r as useCurrentWindow,
  Ym as useDialog,
  al as useDropdownPosition,
  Co as useDropdownTheme,
  Bm as useHardwareKeyboard,
  Al as useInputSize,
  To as useItemSize,
  Pt as useKitTheme,
  eu as useLastPointerType,
  Jm as useLongPressOptOut,
  Mo as useMenuHighlight,
  Au as useMenuSearch,
  Ii as useOverlayMorph,
  po as usePopoutWindow,
  pr as usePortalTarget,
  ml as useRevealRowOnOpen,
  yl as useSelection,
  vu as useSelectionContext,
  ad as useSlidingPill,
  Xm as useTouchMode,
  Fp as useVerticalDragReorder,
  Op as verticalDragTransforms,
  sl as visualViewportBox
};
