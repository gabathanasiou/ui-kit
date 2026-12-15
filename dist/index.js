"use client";
import { jsx as f, jsxs as A, Fragment as ot } from "react/jsx-runtime";
import it, { useContext as un, createContext as dn, useState as ee, useEffect as me, useRef as S, useCallback as oe, useLayoutEffect as Qe, useMemo as Ye, useId as sr, useImperativeHandle as qs } from "react";
import * as Xe from "@radix-ui/react-dropdown-menu";
import { Minus as ic, Check as An, Search as Ar, X as jn, Pencil as Vs, CopyPlus as Js, Trash2 as si, RotateCcw as Rr, Plus as Ci, ChevronRight as li, ChevronLeft as Ys, ArrowUp as Us, ArrowDown as Gs, ChevronDown as cn, Underline as oc, Strikethrough as sc, RemoveFormatting as lc, Link as ac, ChevronUp as cc, Anchor as uc, Eye as ti, EyeOff as dc, Lock as Jo, PinOff as Yo, Pin as Uo, Columns3 as Xs } from "lucide-react";
import { computePosition as fc, offset as Qs, flip as Zs, shift as el, size as hc, useFloating as pc, autoUpdate as mc } from "@floating-ui/react-dom";
import * as Pn from "@radix-ui/react-dialog";
import { createPortal as Ni, flushSync as gc } from "react-dom";
import { mergeAttributes as yc, ReactNodeViewRenderer as bc, NodeViewWrapper as vc, useEditor as xc, EditorContent as wc } from "@tiptap/react";
import { PluginKey as an, Plugin as vn, Selection as tr, TextSelection as Gt, NodeSelection as lr, AllSelection as kc } from "@tiptap/pm/state";
import { DecorationSet as Wr, Decoration as Sc } from "@tiptap/pm/view";
import Cc from "@tiptap/starter-kit";
import Nc from "@tiptap/extension-placeholder";
import { TextStyle as Tc, FontFamily as Ec, FontSize as Mc } from "@tiptap/extension-text-style";
import Ac from "@tiptap/extension-color";
import Rc from "@tiptap/extension-link";
import Ic from "@tiptap/extension-underline";
import $c from "@tiptap/suggestion";
import { Mention as Dc } from "@tiptap/extension-mention";
import { createRoot as Lc } from "react-dom/client";
const Pc = "[data-modal-stack]", zc = 'a[href], button, input, select, textarea, [tabindex], [contenteditable="true"], [role="button"], [role="link"], [role="menuitem"], [role="option"], [role="checkbox"], [role="radio"], [role="switch"], [role="tab"]', Ui = 'a[href], button:not(:disabled), input:not(:disabled), select:not(:disabled), textarea:not(:disabled), [tabindex]:not([tabindex="-1"]), [contenteditable="true"]', Oc = 2, Fc = 4, ai = /* @__PURE__ */ new WeakMap();
function ci(n) {
  if (!n || typeof n != "object") return !1;
  const e = n;
  return e.nodeType === 1 && typeof e.closest == "function" && typeof e.querySelectorAll == "function" && !!e.ownerDocument;
}
function Kt(n) {
  if (!ci(n)) return !1;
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
  if (!Kt(n) || !n.isConnected) return !1;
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
function Ln(n, e) {
  if (!gn(n)) return !1;
  try {
    n.focus();
  } catch {
    return !1;
  }
  return e.activeElement === n;
}
function Gi(n) {
  if (!Kt(n) || !n.isConnected) return { next: [], prev: [] };
  const e = n.ownerDocument, t = Array.from(e.querySelectorAll(Ui)).filter((o) => Kt(o) && o !== n && !n.contains(o) && gn(o)), r = [], i = [];
  for (const o of t) {
    const s = n.compareDocumentPosition(o);
    s & Fc ? r.push(o) : s & Oc && i.unshift(o);
  }
  return { next: r, prev: i };
}
function Bc(n) {
  let e = null;
  if (ci(n))
    e = n;
  else if (n && typeof n == "object") {
    const r = n.parentElement;
    ci(r) && (e = r);
  }
  if (!e) return null;
  const t = e.closest(zc);
  return Kt(t) ? t : Kt(e) ? e : null;
}
function Hc(n) {
  return ai.get(n);
}
function _c() {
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
function Or(n) {
  let e = n ? Hc(n) : void 0;
  if (e || (e = _c(), n && ai.set(n, e)), !n || typeof n.addEventListener != "function" || e.installed) return e;
  e.installed = !0;
  const t = (l) => ({
    el: l,
    seq: ++e.seq,
    ...Gi(l)
  }), r = (l) => {
    e.lastRestore = null;
    const a = Bc(l.target);
    e.pointer = a ? t(a) : null;
  }, i = (l) => {
    const a = l.target;
    Kt(a) && a !== n.body && (e.lastRestore = null, e.focused = t(a));
  }, o = () => Kc(n);
  n.addEventListener("pointerdown", r, !0), n.addEventListener("click", r, !0), n.addEventListener("focusin", i, !0);
  const s = n.defaultView;
  return s == null || s.addEventListener("pagehide", o), s == null || s.addEventListener("beforeunload", o), e.cleanup = () => {
    n.removeEventListener("pointerdown", r, !0), n.removeEventListener("click", r, !0), n.removeEventListener("focusin", i, !0), s == null || s.removeEventListener("pagehide", o), s == null || s.removeEventListener("beforeunload", o);
  }, e;
}
function Kc(n) {
  var t;
  if (!n) return;
  const e = ai.get(n);
  if (e)
    try {
      (t = e.cleanup) == null || t.call(e);
    } finally {
      e.cleanup = null, e.installed = !1, e.pointer = null, e.focused = null, e.lastRestore = null, ai.delete(n);
    }
}
typeof document < "u" && Or(document);
function jc(n, e) {
  var d, h;
  const t = Or(n), r = (p) => Kt(p) && Kt(e) && e.contains(p), i = Kt(n.activeElement) && !r(n.activeElement) ? n.activeElement : null, o = i && gn(i) ? i : null, s = i ? ((d = t.focused) == null ? void 0 : d.el) === i ? t.focused.seq : ((h = t.pointer) == null ? void 0 : h.el) === i ? t.pointer.seq : 0 : 0, l = [t.pointer, t.focused].filter((p) => !!p && !r(p.el)).sort((p, m) => m.seq - p.seq)[0];
  let a = null, u = [], c = [];
  return l && l.seq > s ? gn(l.el) ? (a = l.el, { next: u, prev: c } = Gi(a)) : (u = l.next, c = l.prev) : o ? (a = o, { next: u, prev: c } = Gi(a)) : l && (u = l.next, c = l.prev), { doc: n, opener: a, next: u, prev: c, openSeq: ++t.openSeq };
}
function Wc(n, e) {
  const t = n.doc, r = Or(t), i = Kt(t.activeElement) ? t.activeElement : null, o = !!i && ci(e) && e.contains(i), s = i && !o && gn(i) ? i : null;
  if (s) {
    const h = r.lastRestore;
    if (!(!!h && h.el === s && n.openSeq < h.openSeq)) return "kept";
  }
  const l = (h) => (r.lastRestore = { el: h, openSeq: n.openSeq }, "restored");
  if (Ln(n.opener, t)) return l(n.opener);
  for (const h of n.next)
    if (Ln(h, t)) return l(h);
  for (const h of n.prev)
    if (Ln(h, t)) return l(h);
  const a = Array.from(t.querySelectorAll(Pc)).filter((h) => Kt(h) && h.getAttribute("data-state") === "open" && !!h.ownerDocument && h.ownerDocument === t), u = a[a.length - 1] ?? null;
  if (u) {
    const h = Array.from(u.querySelectorAll(Ui)).find(gn) ?? null;
    if (Ln(h, t)) return l(h);
    if (gn(u) && Ln(u, t)) return l(u);
  }
  const c = t.querySelector('main, [role="main"]');
  if (Kt(c) && gn(c)) {
    if (Ln(c, t)) return l(c);
    const h = c.hasAttribute("tabindex");
    h || c.setAttribute("tabindex", "-1");
    let p = !1;
    try {
      c.focus(), p = t.activeElement === c;
    } catch {
      p = !1;
    }
    if (p)
      return h || c.addEventListener("blur", () => c.removeAttribute("tabindex"), { once: !0 }), l(c);
    h || c.removeAttribute("tabindex");
  }
  const d = Array.from(t.querySelectorAll(Ui)).find(gn) ?? null;
  return Ln(d, t) ? l(d) : "none";
}
const co = dn(null), qc = co.Provider;
function Vc({ value: n, children: e }) {
  return n != null && n.document && Or(n.document), /* @__PURE__ */ f(qc, { value: n, children: e });
}
const dm = Object.assign(co, {
  Provider: Vc
});
function uo() {
  const n = un(co);
  return n != null && n.document && Or(n.document), n;
}
function mr() {
  const n = uo();
  return n ? n.document.body : null;
}
function fo() {
  const n = uo();
  return n ? n.document : typeof document < "u" ? document : null;
}
function Fr() {
  return uo() ?? (typeof window < "u" ? window : null);
}
const gr = typeof window < "u", Ge = gr && window.matchMedia("(pointer: coarse)").matches, Jc = gr && (window.matchMedia("(any-pointer: coarse)").matches || navigator.maxTouchPoints > 0);
function fm() {
  return gr && window.matchMedia("(max-width: 600px)").matches;
}
let Ti = 0.5;
const Ir = /* @__PURE__ */ new Set();
function hm(n) {
  Ti = Math.max(0, Math.min(1, n)), Ir.forEach((e) => e());
}
function tl() {
  return Ti;
}
function pm() {
  const [, n] = ee(0);
  return me(() => {
    const e = () => n((t) => t + 1);
    return Ir.add(e), () => {
      Ir.delete(e);
    };
  }, []), Ge && Ti > 0;
}
function Ze() {
  const [, n] = ee(0);
  return me(() => {
    const e = () => n((t) => t + 1);
    return Ir.add(e), () => {
      Ir.delete(e);
    };
  }, []), Ti;
}
function K(n, e, t) {
  return Ge ? Math.round(n + (e - n) * t) : n;
}
function En(n, e) {
  const t = Ze();
  return Ge && t > 0 ? {
    padding: `${K(n.py, e.py, t)}px ${K(n.px, e.px, t)}px`,
    fontSize: `${K(n.fs, e.fs, t)}px`
  } : { padding: `${n.py}px ${n.px}px`, fontSize: `${n.fs}px` };
}
function nl() {
  const n = Ze(), e = Ge && n > 0;
  return {
    box: e ? K(28, 36, n) : 20,
    icon: e ? K(16, 20, n) : 14
  };
}
function Xi(n) {
  return n === "touch" || n === "pen";
}
let Qn = null;
const Qi = /* @__PURE__ */ new Set();
gr && window.addEventListener("pointerdown", (n) => {
  Qn = n.pointerType, Qi.forEach((e) => e());
}, !0);
function mm() {
  return Qn;
}
function Yc() {
  const [, n] = ee(0), e = S(Qn);
  return me(() => {
    const t = () => {
      e.current !== Qn && (e.current = Qn, n((r) => r + 1));
    };
    return Qi.add(t), () => {
      Qi.delete(t);
    };
  }, []), Qn;
}
const rl = ["(any-hover: hover)", "(any-pointer: fine)"];
function il() {
  return gr ? rl.some((n) => window.matchMedia(n).matches) : !1;
}
let ui = il();
const Zi = /* @__PURE__ */ new Set();
function Go(n) {
  ui !== n && (ui = n, Zi.forEach((e) => e()));
}
var Ws;
if (gr) {
  const n = () => Go(il());
  for (const s of rl) {
    const l = window.matchMedia(s);
    (Ws = l.addEventListener) == null || Ws.call(l, "change", n);
  }
  window.addEventListener("focus", n), document.addEventListener("visibilitychange", n);
  const e = window.setInterval(() => {
    document.visibilityState === "visible" && n();
  }, 2e3);
  window.addEventListener("pagehide", () => window.clearInterval(e)), window.addEventListener("keydown", (s) => {
    s.isComposing || s.keyCode !== 229 && (s.key === "Enter" || s.key === "Backspace" || s.key === "Process" || s.key === "Unidentified" || Go(!0));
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
function gm() {
  return ui;
}
function ym() {
  const [, n] = ee(0);
  return me(() => {
    const e = () => n((t) => t + 1);
    return Zi.add(e), () => {
      Zi.delete(e);
    };
  }, []), ui;
}
const At = 220, Rn = "cubic-bezier(0.32, 0.72, 0, 1)", ho = 170, po = 0.94;
function ol(n, e) {
  return `translate(${e.left - n.left}px, ${e.top - n.top}px) scale(${e.width / n.width}, ${e.height / n.height})`;
}
function nr(n) {
  return n === !1 || typeof window > "u" ? !1 : !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
function di(n, e, t, r) {
  const i = ++n.current, o = e.getBoundingClientRect();
  e.style.transition = "none", e.style.transform = ol(o, t), e.style.transformOrigin = "0 0", e.getBoundingClientRect(), requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      n.current === i && (e.style.transition = `transform ${At}ms ${Rn}, opacity 180ms ease`, e.style.transform = "none", window.setTimeout(() => {
        n.current === i && (e.style.transition = "", e.style.transform = "", e.style.transformOrigin = "", r == null || r());
      }, At + 80));
    });
  });
}
function sl(n, e) {
  const t = e.left + e.width / 2, r = e.top + e.height / 2;
  return {
    x: t < n.left ? 0 : t > n.left + n.width ? 1 : 0.5,
    y: r < n.top ? 0 : r > n.top + n.height ? 1 : 0.5
  };
}
function ll(n, e) {
  const t = (e == null ? void 0 : e()) ?? null;
  if (!t) return { x: 0.5, y: 0.5 };
  const r = n.getBoundingClientRect();
  return sl({ left: r.left, top: r.top, width: r.width, height: r.height }, t);
}
function Uc(n, e, t, r) {
  const i = ++n.current;
  e.style.visibility = "", e.style.pointerEvents = "", e.style.transition = "none", e.style.transformOrigin = "50% 50%", e.style.transform = `scale(${po})`, e.style.opacity = "0", e.getBoundingClientRect(), requestAnimationFrame(() => {
    n.current === i && requestAnimationFrame(() => {
      if (n.current !== i) return;
      const o = ll(e, t);
      e.style.transformOrigin = `${o.x * 100}% ${o.y * 100}%`, e.style.transition = `transform ${At}ms ${Rn}, opacity ${ho}ms ease`, e.style.transform = "none", e.style.opacity = "", window.setTimeout(() => {
        n.current === i && (e.style.transition = "", e.style.transform = "", e.style.transformOrigin = "", e.style.opacity = "", r == null || r());
      }, At + 60);
    });
  });
}
function Gc(n, e, t, r) {
  const i = ++n.current, o = { transition: e.style.transition, transform: e.style.transform, transformOrigin: e.style.transformOrigin, opacity: e.style.opacity, pointerEvents: e.style.pointerEvents, visibility: e.style.visibility }, s = ll(e, t);
  e.style.transition = `transform ${At}ms ${Rn}, opacity ${ho}ms ease`, e.style.transformOrigin = `${s.x * 100}% ${s.y * 100}%`, e.style.transform = `scale(${po})`, e.style.opacity = "0", e.style.pointerEvents = "none", window.setTimeout(() => {
    n.current === i && (e.style.visibility = "hidden", r == null || r(), requestAnimationFrame(() => {
      n.current !== i || e.isConnected || (e.style.transition = o.transition, e.style.transform = o.transform, e.style.transformOrigin = o.transformOrigin, e.style.opacity = o.opacity, e.style.pointerEvents = o.pointerEvents, e.style.visibility = o.visibility);
    }));
  }, At + 60);
}
function Xc(n, e, t) {
  const r = n.cloneNode(!0), i = n.getBoundingClientRect(), o = i.width > 0 || i.height > 0 ? i : t ?? i;
  r.setAttribute("data-morph-clone", ""), r.setAttribute("aria-hidden", "true"), r.style.pointerEvents = "none", r.style.position = "fixed", r.style.left = `${o.left}px`, r.style.top = `${o.top}px`, r.style.margin = "0", r.style.visibility = "visible", r.style.transition = "none";
  const s = (e == null ? void 0 : e()) ?? null, l = s ? sl({ left: o.left, top: o.top, width: o.width, height: o.height }, s) : { x: 0.5, y: 0.5 };
  r.style.transformOrigin = `${l.x * 100}% ${l.y * 100}%`, n.ownerDocument.body.appendChild(r), r.getBoundingClientRect(), requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      r.isConnected && (r.style.transition = `transform ${At}ms ${Rn}, opacity ${ho}ms ease`, r.style.transform = `scale(${po})`, r.style.opacity = "0", window.setTimeout(() => {
        r.isConnected && r.remove();
      }, At + 60));
    });
  });
}
function Ei(n) {
  const e = S(null), [t, r] = ee(!1), i = S(null), o = S(0), s = oe((m) => {
    if (n.ref && (n.ref.current = m), m) {
      o.current = 0, e.current = m;
      const b = m.getBoundingClientRect();
      (b.width > 0 || b.height > 0) && (i.current = { left: b.left, top: b.top, width: b.width, height: b.height }), r(!0);
      return;
    }
    const g = e.current, v = ++o.current;
    queueMicrotask(() => {
      v === o.current && e.current === g && (e.current = null, r(!1), !(!g || !n.cloneOnUnmount || !a.current) && g.style.visibility !== "hidden" && nr(h.current) && Xc(g, c.current, i.current));
    });
  }, []), l = oe(() => {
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
  const h = S(n.morph !== !1);
  h.current = n.morph !== !1;
  const p = S(0);
  return Qe(() => {
    if (!t || !a.current || !nr(h.current)) return;
    const m = e.current;
    m && Uc(p, m, c.current);
  }, [t, n.visible]), me(() => {
    if (!t || !a.current) return;
    let m = 0;
    const g = () => {
      m = 0, l(), m = requestAnimationFrame(g);
    };
    return m = requestAnimationFrame(g), () => {
      m && cancelAnimationFrame(m);
    };
  }, [t, l]), Qe(() => {
    var v;
    const m = u.current;
    if (u.current = n.visible, n.visible || !m) return;
    const g = e.current;
    if (!g || !nr(h.current)) {
      (v = d.current) == null || v.call(d);
      return;
    }
    Gc(p, g, c.current, () => {
      var b;
      return (b = d.current) == null ? void 0 : b.call(d);
    });
  }, [n.visible]), me(() => {
    if (!t || !a.current) return;
    const m = (g) => {
      const v = e.current;
      v && v.contains(g.target) && g.stopImmediatePropagation();
    };
    return document.addEventListener("wheel", m, { capture: !0 }), () => document.removeEventListener("wheel", m, { capture: !0 });
  }, [t]), me(() => {
    if (!t || !a.current) return;
    const m = (g) => {
      const v = e.current;
      v && v.contains(g.target) && g.stopImmediatePropagation();
    };
    return document.addEventListener("touchmove", m, { capture: !0 }), () => document.removeEventListener("touchmove", m, { capture: !0 });
  }, [t]), s;
}
function al(n) {
  const e = n.visualViewport;
  return e ? { x: e.offsetLeft, y: e.offsetTop, width: e.width, height: e.height } : { x: 0, y: 0, width: n.innerWidth, height: n.innerHeight };
}
function qr(n, e) {
  const t = getComputedStyle(n.documentElement).getPropertyValue(e).trim(), r = Number.parseFloat(t);
  return Number.isFinite(r) ? r : 0;
}
function cl(n) {
  return n ? {
    left: qr(n, "--ui-safe-area-left"),
    right: qr(n, "--ui-safe-area-right"),
    top: qr(n, "--ui-safe-area-top"),
    bottom: qr(n, "--ui-safe-area-bottom")
  } : { left: 0, right: 0, top: 0, bottom: 0 };
}
const ul = 384, Qc = al;
function dl({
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
  const c = Fr(), d = S(c);
  d.current = c;
  const h = S(u);
  h.current = u, Qe(() => {
    if (!t) return;
    let p = 0, m = !1;
    const g = () => {
      p || (p = requestAnimationFrame(v));
    }, v = () => {
      if (p = 0, m) return;
      const z = d.current, j = n.current, x = e.current;
      if (!z || !j || !x || !x.isConnected) return;
      const W = (r == null ? void 0 : r.current) ?? x, F = Qc(z), q = cl(z.document), U = {
        x: F.x + q.left,
        y: F.y + q.top,
        width: Math.max(0, F.width - q.left - q.right),
        height: Math.max(0, F.height - q.top - q.bottom)
      }, te = l ?? ul, re = Math.min(a, te), pe = Math.max(0, x.offsetHeight - W.offsetHeight), se = Math.max(re, Math.ceil(W.scrollHeight + pe)), $ = Math.min(se, te);
      x.style.maxHeight = `${$}px`;
      let D = $;
      const O = i == null ? void 0 : i.current;
      fc(O ? {
        getBoundingClientRect: () => ({
          left: O.left,
          top: O.top,
          width: O.width,
          height: O.height,
          right: O.left + O.width,
          bottom: O.top + O.height,
          x: O.left,
          y: O.top,
          toJSON: () => {
          }
        })
      } : j, x, {
        strategy: "fixed",
        placement: "bottom-start",
        middleware: [
          Qs(o),
          Zs({ boundary: U, padding: s, fallbackStrategy: "bestFit" }),
          el({ boundary: U, padding: s, mainAxis: !1 }),
          hc({
            boundary: U,
            padding: s,
            apply({ availableHeight: N }) {
              D = Math.max(re, Math.floor(Math.min(te, N))), x.style.maxHeight = `${D}px`;
            }
          })
        ]
      }).then(({ x: N, y: J, placement: fe }) => {
        m || !Number.isFinite(N) || !Number.isFinite(J) || h.current({
          top: Math.round(J),
          left: Math.round(N),
          maxH: D,
          side: fe.startsWith("top") ? "top" : "bottom",
          ready: !0
        });
      });
    };
    v();
    const b = d.current, k = (b == null ? void 0 : b.document) ?? null, E = (b == null ? void 0 : b.visualViewport) ?? null, w = () => g(), M = (z) => {
      var x, W;
      const j = z.target;
      j && ((x = e.current) != null && x.contains(j) || (W = r == null ? void 0 : r.current) != null && W.contains(j)) || g();
    };
    E == null || E.addEventListener("resize", w), E == null || E.addEventListener("scroll", w), b == null || b.addEventListener("resize", w), k == null || k.addEventListener("scroll", M, { capture: !0, passive: !0 });
    let C = null;
    return typeof ResizeObserver < "u" && (C = new ResizeObserver(w), n.current && C.observe(n.current), e.current && C.observe(e.current), r != null && r.current && C.observe(r.current)), () => {
      m = !0, p && cancelAnimationFrame(p), E == null || E.removeEventListener("resize", w), E == null || E.removeEventListener("scroll", w), b == null || b.removeEventListener("resize", w), k == null || k.removeEventListener("scroll", M, { capture: !0 }), C == null || C.disconnect();
    };
  }, [t, n, e, r, i, o, s, l, a]);
}
const Zc = 14, eu = 900, fl = 1e3;
let Un = { at: 0, target: null, x: 0, y: 0 };
typeof document < "u" && document.addEventListener("pointerdown", (n) => {
  Un = { at: Date.now(), target: n.target, x: n.clientX, y: n.clientY };
}, !0);
const tu = 12;
function hl(n, e) {
  const t = Date.now() - Un.at < fl, r = Math.hypot(e.clientX - Un.x, e.clientY - Un.y) <= tu, i = !!Un.target && n.contains(Un.target);
  return Ge && t && r && !i;
}
function pl() {
  const n = S(!1);
  return { onClick: (r) => {
    const i = r.currentTarget;
    n.current = !!i && hl(i, r);
  }, takeGhost: () => {
    const r = n.current;
    return n.current = !1, r;
  } };
}
function mo(n, e = !1) {
  const t = pl(), r = S(null), i = S(0), o = (c, d, h) => {
    let p = 0;
    const m = () => {
      c.removeEventListener("click", g, !0), c.removeEventListener("pointerdown", v, !0), p && window.clearTimeout(p);
    }, g = (b) => {
      if (Math.hypot(b.clientX - d, b.clientY - h) > 14) {
        m();
        return;
      }
      b.preventDefault(), b.stopImmediatePropagation(), m();
    }, v = () => m();
    c.addEventListener("click", g, !0), c.addEventListener("pointerdown", v, !0), p = window.setTimeout(m, 600);
  }, s = (c) => {
    !Ge || e || c.pointerType !== "touch" || (r.current = { x: c.clientX, y: c.clientY, t: Date.now(), doc: c.currentTarget.ownerDocument });
  }, l = (c) => {
    if (!Ge || e || c.pointerType !== "touch") return;
    const d = r.current;
    if (r.current = null, !d) return;
    if (Math.hypot(c.clientX - d.x, c.clientY - d.y) > Zc) {
      o(d.doc, c.clientX, c.clientY);
      return;
    }
    if (Date.now() - d.t > eu) return;
    i.current = Date.now();
    const h = c.currentTarget;
    n(), h.click(), o(d.doc, c.clientX, c.clientY);
  }, a = () => {
    r.current = null;
  }, u = () => Date.now() - i.current < fl;
  return {
    onPointerDown: s,
    onPointerUp: l,
    onPointerCancel: a,
    onClick: t.onClick,
    takeGhost: t.takeGhost,
    suppressSelect: u
  };
}
let qn = null;
function ml(n) {
  return qn == null || qn(), qn = n, () => {
    qn === n && (qn = null);
  };
}
const gl = dn(null);
function go(n, e) {
  const t = n.mode ?? (e == null ? void 0 : e.mode) ?? "dark", r = n.surface ?? (e == null ? void 0 : e.surface) ?? "neutral", i = n.context ?? (e == null ? void 0 : e.context) ?? "surface", o = n.accent ?? (e == null ? void 0 : e.identityAccent) ?? "zinc", s = n.accent !== void 0 && n.surface === void 0 && n.context === void 0;
  return { mode: t, accent: i === "chrome" || r === "accent" || s ? o : "zinc", identityAccent: o, surface: r, context: i };
}
function yo({ theme: n, children: e }) {
  return /* @__PURE__ */ f(gl.Provider, { value: n, children: e });
}
function bm({ mode: n, accent: e, surface: t, context: r, children: i }) {
  const o = Ht();
  return /* @__PURE__ */ f(yo, { theme: go({ mode: n, accent: e, surface: t, context: r }, o), children: i });
}
function vm({ mode: n, accent: e, surface: t, context: r, children: i, className: o, style: s }) {
  const l = Ht(), a = go({ mode: n, accent: e, surface: t, context: r }, l);
  return /* @__PURE__ */ f(yo, { theme: a, children: /* @__PURE__ */ f(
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
function Ht() {
  return un(gl);
}
function Mi(n, e = "dark") {
  return n ? n.context === "surface" ? n.mode : n.mode === "light" ? "light" : n.accent === "emerald" ? "emerald" : n.accent === "blue" ? "blue" : "dark" : e;
}
function yl(n, e) {
  if (n)
    return (n === "light" || n === "dark") && e ? {
      theme: n,
      attrs: { "data-theme": n, "data-mode": n, "data-accent": e.accent }
    } : { theme: n, attrs: { "data-theme": n } };
  if (!e) return { theme: "dark", attrs: { "data-theme": "dark" } };
  if (e.context === "chrome") {
    const t = Mi(e);
    return { theme: t, attrs: { "data-theme": t } };
  }
  return { theme: e.mode, attrs: { "data-mode": e.mode, "data-accent": e.accent } };
}
function nu(n, e = "light") {
  return (n == null ? void 0 : n.mode) ?? e;
}
function ru(n) {
  return !n || n.context !== "chrome" && n.surface !== "accent" ? !1 : n.accent === "emerald" ? "emerald" : n.accent === "blue";
}
function iu(n) {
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
  const r = t ?? iu(n);
  if (!r || !r.contains(n)) return;
  const i = n.getBoundingClientRect(), o = r.getBoundingClientRect();
  if (e === "center") {
    r.scrollTop += i.top + i.height / 2 - (o.top + o.height / 2);
    return;
  }
  const s = getComputedStyle(n), l = parseFloat(s.scrollMarginBlockStart || s.scrollMarginTop || "0") || 0, a = parseFloat(s.scrollMarginBlockEnd || s.scrollMarginBottom || "0") || 0;
  i.top - l < o.top ? r.scrollTop -= o.top - (i.top - l) : i.bottom + a > o.bottom && (r.scrollTop += i.bottom + a - o.bottom);
}
function bl({
  open: n,
  row: e,
  block: t = "nearest",
  scroller: r,
  ready: i
}) {
  const o = S(!1), s = S(!1), l = S(!1), a = S({ row: e, scroller: r, block: t });
  a.current = { row: e, scroller: r, block: t };
  const u = oe(() => {
    o.current = !0;
  }, []);
  return Qe(() => {
    if (!n) {
      s.current = !1, l.current = !1, o.current = !1;
      return;
    }
    if (s.current) return;
    s.current = !0;
    const { row: c, scroller: d, block: h } = a.current, p = c();
    p && (bn(p, h, (d == null ? void 0 : d()) ?? null), l.current = !0);
  }, [n]), me(() => {
    if (!n || i !== !0 || !l.current) return;
    const c = requestAnimationFrame(() => {
      if (!l.current || (l.current = !1, o.current)) return;
      const { row: d, scroller: h } = a.current;
      bn(d(), "nearest", (h == null ? void 0 : h()) ?? null);
    });
    return () => cancelAnimationFrame(c);
  }, [n, i]), { engagedRef: o, engage: u };
}
const ou = [];
function Ut(n, e) {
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
function su(n, e, t, r = {}) {
  var o;
  const i = Ut(n, t);
  return (o = r.disabledIds) != null && o.includes(e) ? i : i.includes(e) ? i.filter((s) => s !== e) : r.max !== void 0 && i.length >= r.max ? i : Ut([...i, e], t);
}
function Xo(n, e, t, r, i = {}) {
  const o = Ut(n, r), s = new Set(e);
  if (!t) return o.filter((d) => !s.has(d));
  const l = new Set(r), a = new Set(i.disabledIds ?? []), u = i.max === void 0 ? 1 / 0 : Math.max(0, i.max - o.length), c = Ut([...s], r).filter((d) => l.has(d) && !o.includes(d) && !a.has(d)).slice(0, u);
  return c.length === 0 ? o : Ut([...o, ...c], r);
}
function Qo(n, e) {
  if (e.length === 0) return "none";
  const t = new Set(n), r = e.reduce((i, o) => i + (t.has(o) ? 1 : 0), 0);
  return r === 0 ? "none" : r === e.length ? "all" : "some";
}
function lu(n, e, t) {
  if (!t) return 0;
  const r = new Set(e), i = new Set(t);
  return n.reduce((o, s) => o + (r.has(s) && !i.has(s) ? 1 : 0), 0);
}
function vl(n) {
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
  } = n, [h, p] = ee(() => Ut(t, r)), m = Ye(() => new Set(s ?? []), [s]), g = Ye(() => new Set(h), [h]), v = o !== void 0 && h.length >= o, b = !zn(h, t), k = oe((W) => {
    if (m.has(W)) return;
    const F = g.has(W), q = su(h, W, r, { max: o, disabledIds: s });
    zn(q, h) || (p(q), d == null || d(q), c == null || c(W, !F));
  }, [h, g, m, r, o, s, c, d]), E = oe((W) => {
    const F = W.filter((te) => !m.has(te)), q = Qo(h, F), U = Xo(h, F, q !== "all", r, { max: o, disabledIds: s });
    zn(U, h) || (p(U), d == null || d(U));
  }, [h, m, r, o, s, d]), w = oe((W, F = i ?? r) => {
    const q = Xo(h, F, W, r, { max: o, disabledIds: s });
    zn(q, h) || (p(q), d == null || d(q));
  }, [h, i, r, o, s, d]), M = oe(() => {
    h.length !== 0 && (p([]), d == null || d([]));
  }, [h, d]), C = oe((W) => {
    p(Ut(W ?? t, r));
  }, [t, r]), z = oe(() => !u || zn(h, t) ? !1 : (u(Ut(h, r)), !0), [u, h, t, r]), j = oe(() => !a || zn(h, t) ? !1 : (a(Ut(h, r)), !0), [a, h, t, r]), x = oe((W) => Qo(h, W), [h]);
  return {
    mode: e,
    indicator: l,
    draft: h,
    count: h.length,
    max: o,
    atMax: v,
    dirty: b,
    hiddenCount: lu(h, r, i),
    isSelected: (W) => g.has(W),
    isDisabled: (W) => m.has(W),
    canToggle: (W) => !m.has(W) && (g.has(W) || !v),
    toggle: k,
    toggleGroup: E,
    setAll: w,
    clear: M,
    reset: C,
    commit: z,
    flush: j,
    cancel: C,
    groupState: x
  };
}
const xl = dn(null), au = () => un(xl), wl = ou;
function bo({ checked: n, size: e, tone: t = "accent", indeterminate: r = !1 }) {
  return /* @__PURE__ */ f(
    "span",
    {
      className: `ui-check-indicator ${n || r ? "ui-check-indicator-checked" : ""} ${t === "danger" ? "ui-check-tone-danger" : ""}`,
      "aria-hidden": !0,
      children: r ? /* @__PURE__ */ A("svg", { viewBox: "0 0 16 16", style: { width: e, height: e }, "aria-hidden": !0, children: [
        /* @__PURE__ */ f("rect", { x: "1", y: "1", width: "14", height: "14", rx: "3.5", fill: "currentColor", stroke: "var(--ui-check-ring)", strokeWidth: 1 }),
        /* @__PURE__ */ f("path", { d: "M4.5 8 H11.5", stroke: "var(--ui-check-check)", strokeWidth: 2, strokeLinecap: "round", fill: "none" })
      ] }) : n ? /* @__PURE__ */ A("svg", { viewBox: "0 0 16 16", style: { width: e, height: e }, "aria-hidden": !0, children: [
        /* @__PURE__ */ f("rect", { x: "1", y: "1", width: "14", height: "14", rx: "3.5", fill: "currentColor", stroke: "var(--ui-check-ring)", strokeWidth: 1 }),
        /* @__PURE__ */ f("path", { d: "M4.5 8.2 L7 10.7 L11.5 5.8", stroke: "var(--ui-check-check)", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round", fill: "none" })
      ] }) : /* @__PURE__ */ f("svg", { viewBox: "0 0 16 16", style: { width: e, height: e }, "aria-hidden": !0, children: /* @__PURE__ */ f("rect", { x: "1", y: "1", width: "14", height: "14", rx: "3.5", fill: "none", stroke: "currentColor", strokeWidth: 1.5 }) })
    }
  );
}
function kl({ checked: n, onChange: e, disabled: t = !1, label: r, id: i, className: o = "", labelClassName: s = "", theme: l, variant: a = "pill", tone: u = "accent", block: c = !1 }) {
  const d = a !== "plain", h = Ze(), p = K(16, 20, h), m = K(12, 14, h), g = K(12, 14, h), v = K(12, 16, h), b = K(10, 12, h), k = K(8, 10, h);
  return /* @__PURE__ */ A(
    "label",
    {
      className: `ui-press ui-checkbox ${d ? "ui-checkbox-pill rounded-lg" : ""} ${u === "danger" ? "ui-checkbox-tone-danger" : ""} ${t ? "ui-disabled" : ""} ${o}`,
      style: { display: c ? "flex" : "inline-flex", alignItems: "center", gap: k, padding: d ? `${b}px ${v}px` : void 0 },
      onClick: (w) => w.stopPropagation(),
      ...l ? { "data-theme": l } : {},
      children: [
        /* @__PURE__ */ f(
          "input",
          {
            type: "checkbox",
            id: i,
            checked: n,
            disabled: t,
            onChange: (w) => e(w.target.checked),
            className: "sr-only"
          }
        ),
        d ? /* @__PURE__ */ f(bo, { checked: n, size: p, tone: u }) : /* @__PURE__ */ f("span", { className: "ui-checkbox-box", style: { width: p, height: p }, "aria-hidden": !0, children: n && /* @__PURE__ */ f("svg", { viewBox: "0 0 12 12", fill: "none", style: { width: m, height: m }, "aria-hidden": !0, children: /* @__PURE__ */ f("path", { d: "M2 6.5 L5 9.5 L10 3", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" }) }) }),
        r != null && /* @__PURE__ */ f("span", { className: `ui-checkbox-label ${s}`, style: { fontSize: g }, children: r })
      ]
    }
  );
}
const Zo = "transition-[grid-template-columns] ease-out duration-150 motion-reduce:transition-none", cu = "group-focus-visible:grid-cols-[1fr] group-data-[state=open]:grid-cols-[1fr] fine:group-hover:grid-cols-[1fr] fine:group-active:grid-cols-[1fr]", uu = "group-focus-visible:grid-cols-[0fr] group-data-[state=open]:grid-cols-[0fr] fine:group-hover:grid-cols-[0fr] fine:group-active:grid-cols-[0fr]", du = "group-focus-visible:opacity-100 group-data-[state=open]:opacity-100 fine:group-hover:opacity-100 fine:group-active:opacity-100", fu = "group-hover:grid-cols-[1fr] group-focus-visible:grid-cols-[1fr] group-active:grid-cols-[1fr] group-data-[state=open]:grid-cols-[1fr]", hu = "group-hover:grid-cols-[0fr] group-focus-visible:grid-cols-[0fr] group-active:grid-cols-[0fr] group-data-[state=open]:grid-cols-[0fr]", pu = "group-hover:opacity-100 group-focus-visible:opacity-100 group-active:opacity-100 group-data-[state=open]:opacity-100";
function mu(n) {
  if (!it.isValidElement(n)) return String(n ?? "");
  const e = n.type, t = typeof e == "string" ? e : e.displayName || e.name || "icon", r = n.props;
  return `${t}|${r.className ?? ""}|${r.size ?? ""}`;
}
function Sl({ icon: n, collapse: e = !1, iconWithLabel: t = !0, active: r = !1, gap: i = 6, reserve: o, roll: s = "up", coarseReveal: l = !1, children: a }) {
  const u = !!n, c = l && Ge, d = c ? " delay-200" : "", h = c ? fu : cu, p = c ? hu : uu, m = c ? pu : du, g = u && !t, v = !!e, b = r || !v, k = !g || v && !r, E = mu(n), [w, M] = ee({ sig: E, node: n }), [C, z] = ee(null);
  E !== w.sig && (M({ sig: E, node: n }), z(w.node)), me(() => {
    if (C == null) return;
    const x = window.setTimeout(() => z(null), 200);
    return () => window.clearTimeout(x);
  }, [C]);
  const j = C == null ? n : /* @__PURE__ */ A("span", { className: "relative inline-flex items-center justify-center overflow-hidden", children: [
    /* @__PURE__ */ f("span", { "aria-hidden": !0, className: `ui-icon-roll-out${s === "down" ? "-down" : ""} absolute inset-0 inline-flex items-center justify-center`, children: C }, `out:${w.sig}`),
    /* @__PURE__ */ f("span", { className: `ui-icon-roll-in${s === "down" ? "-down" : ""} inline-flex items-center justify-center`, children: n }, `in:${E}`)
  ] });
  return u ? /* @__PURE__ */ A(ot, { children: [
    g ? /* @__PURE__ */ f("span", { "data-kit-icon": !0, className: `grid min-w-0 ${Zo}${d} ${k ? `grid-cols-[1fr] ${p}` : "grid-cols-[0fr]"}`, children: /* @__PURE__ */ f("span", { className: "inline-flex min-w-0 items-center overflow-hidden", children: j }) }) : /* @__PURE__ */ f("span", { "data-kit-icon": !0, className: "shrink-0 inline-flex items-center justify-center", children: j }),
    /* @__PURE__ */ f("span", { "data-kit-label": !0, className: `grid min-w-0 ${Zo}${d} ${b ? "grid-cols-[1fr]" : `grid-cols-[0fr] ${h}`}`, children: /* @__PURE__ */ f("span", { className: "min-w-0 overflow-hidden", children: /* @__PURE__ */ f(
      "span",
      {
        className: `flex min-w-0 items-center whitespace-nowrap transition-[opacity,padding-left] duration-100 group-hover:duration-150 motion-reduce:transition-none ${b ? "opacity-100" : `opacity-0 ${m}`} ${g ? `pl-[var(--kit-collapse-gap)] group-focus-visible:pl-0! group-data-[state=open]:pl-0! ${c ? "group-hover:pl-0! group-active:pl-0!" : "fine:group-hover:pl-0! fine:group-active:pl-0!"} ${b ? "pl-0!" : ""}` : ""}`,
        style: g ? { "--kit-collapse-gap": `${i}px` } : { paddingLeft: i },
        children: o ? /* @__PURE__ */ A("span", { className: "inline-grid min-w-0", children: [
          /* @__PURE__ */ f("span", { "aria-hidden": !0, className: "invisible col-start-1 row-start-1 whitespace-nowrap", children: o }),
          /* @__PURE__ */ f("span", { className: "col-start-1 row-start-1", children: a })
        ] }) : a
      }
    ) }) })
  ] }) : /* @__PURE__ */ f(ot, { children: a });
}
const xm = {
  light: { plain: "bg-zinc-950", blue: "bg-[var(--ui-tab-pill-accent)]", emerald: "bg-[var(--ui-tab-pill-accent)]" },
  dark: { plain: "bg-white", blue: "bg-[var(--ui-tab-pill-accent)]", emerald: "bg-[var(--ui-tab-pill-accent)]" }
};
function Je({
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
  collapse: h = !1,
  iconWithLabel: p = !0,
  touchReveal: m = !0,
  className: g = "",
  type: v = "button",
  children: b,
  onClick: k,
  onPointerDown: E,
  onPointerUp: w,
  onPointerCancel: M,
  disabled: C,
  ...z
}) {
  const j = Ht(), x = e ?? (j == null ? void 0 : j.mode) ?? "light", W = t ?? ru(j), F = En({ px: 10, py: 6, fs: 12 }, { px: 14, py: 9, fs: 14 }), q = En({ px: 12, py: 6, fs: 12 }, { px: 16, py: 9, fs: 14 }), U = En({ px: 12, py: 6, fs: 12 }, { px: 16, py: 10, fs: 14 }), te = "", re = "", pe = `${l ? "ui-reveal " : ""}ui-press inline-flex items-center font-semibold transition-colors cursor-pointer select-none whitespace-nowrap disabled:opacity-40 disabled:cursor-not-allowed`, se = "rounded", $ = "rounded-[var(--ui-radius-btn)]", D = {
    light: {
      active: "text-white",
      inactive: "text-zinc-500 hover:text-zinc-900"
    },
    dark: {
      active: "text-zinc-900",
      inactive: "text-zinc-400 hover:text-zinc-200"
    }
  }, O = {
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
  }, de = {
    active: "text-zinc-900",
    inactive: "text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800",
    open: "bg-zinc-800! text-white"
  }, N = {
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
  }, J = { base: `${re} bg-[var(--ui-btn-solid-bg)] hover:bg-[var(--ui-btn-solid-hover-bg)] border border-[color:var(--ui-btn-solid-border)] hover:border-[color:var(--ui-btn-solid-hover-border)] text-[color:var(--ui-btn-solid-text)]`, open: "bg-[var(--ui-btn-solid-hover-bg)]!" }, fe = {
    light: {
      subtle: { base: `${te} text-zinc-600 hover:bg-[var(--ui-btn-hover-bg)]`, open: "bg-[var(--ui-btn-hover-bg)]! text-zinc-900" },
      /* The primary fill is the identity header step, mode-independent (the
         app header is always dark chrome). Read from the `data-identity-accent`
         block the button carries, so a neutral modal keeps its project CTA. */
      primary: { base: `${re} bg-[var(--ui-btn-primary-bg)] hover:bg-[var(--ui-btn-primary-hover-bg)] text-white`, open: "bg-[var(--ui-btn-primary-hover-bg)]!" },
      solid: J,
      /* The outline is painted as an INSET SHADOW, not a border: the button
         keeps `subtle`'s exact box (same padding + height), so the two can sit
         side by side in a toolbar without a 2px step. */
      outline: {
        base: `${te} text-zinc-700 shadow-[inset_0_0_0_1px_var(--ui-border-strong)] hover:bg-[var(--ui-btn-hover-bg)] hover:text-zinc-900`,
        open: "bg-[var(--ui-btn-hover-bg)]! text-zinc-900"
      },
      "danger-ghost": { base: `${te} text-rose-600 hover:bg-rose-50`, open: "bg-rose-50!" }
    },
    dark: {
      subtle: { base: `${te} text-zinc-400 hover:text-zinc-200 hover:bg-[var(--ui-btn-hover-bg)]`, open: "bg-[var(--ui-btn-hover-bg)]! text-zinc-200" },
      primary: { base: `${re} bg-[var(--ui-btn-primary-bg)] hover:bg-[var(--ui-btn-primary-hover-bg)] text-white`, open: "bg-[var(--ui-btn-primary-hover-bg)]!" },
      solid: J,
      outline: {
        base: `${te} text-zinc-300 shadow-[inset_0_0_0_1px_var(--ui-border-strong)] hover:bg-[var(--ui-btn-hover-bg)] hover:text-zinc-100`,
        open: "bg-[var(--ui-btn-hover-bg)]! text-zinc-100"
      },
      "danger-ghost": { base: `${te} text-red-400 hover:bg-rose-950/40`, open: "bg-rose-950/40!" }
    }
  }, Ee = z["data-state"] === "open", X = fe[x][n], Te = n === "primary" || n === "solid" ? q : n.startsWith("tab") ? U : F, ce = Ge ? { padding: "8px 12px", fontSize: "14px", lineHeight: "20px", border: "1px solid transparent" } : { padding: "6px 8px", fontSize: "12px", lineHeight: "16px", border: "1px solid transparent" }, T = K(6, 8, Ze()), R = K(28, 40, Ze()), le = W === "emerald" ? "emerald" : W ? "blue" : null, Y = t === "emerald" ? "emerald" : t ? "blue" : (j == null ? void 0 : j.identityAccent) ?? "zinc", xe = "bg-[var(--ui-btn-active-bg)]! text-[color:var(--ui-btn-active-text)]!", Me = {
    info: "bg-blue-600! hover:bg-blue-500! text-white!",
    success: "bg-emerald-600! hover:bg-emerald-500! text-white!",
    warning: "bg-amber-500! hover:bg-amber-400! text-zinc-950!",
    danger: "bg-rose-600! hover:bg-rose-500! text-white!"
  };
  let $e;
  if (n === "tab") {
    const L = D[x];
    $e = `${se} ${r ? le ? O[le].active : L.active : le ? O[le][x === "light" ? "inactiveLight" : "inactiveDark"] : L.inactive}`;
  } else if (n === "tab-header") {
    const L = le ? r ? N[le].active : N[le].inactive : r ? de.active : de.inactive;
    $e = `${se} ${L} ${Ee ? le ? N[le].open : de.open : ""}`;
  } else
    $e = `${$} ${X.base} ${Ee ? X.open : ""}`, r && ($e = `${$e} ${i === "neutral" ? xe : Me[i]}`);
  const ge = !!d && !o, we = o ? { width: R, height: R, padding: 0, gap: 0 } : s === "minimal" ? { ...ce, gap: ge ? 0 : T } : { ...Te, gap: ge ? 0 : T }, B = mo(() => {
  }, C);
  return /* @__PURE__ */ f(
    "button",
    {
      type: v,
      "data-mode": x,
      "data-accent": j == null ? void 0 : j.accent,
      "data-surface": j == null ? void 0 : j.surface,
      "data-identity-accent": Y,
      className: `${pe} ${o ? "justify-center" : ""} ${ge ? "group" : ""} ${$e} ${g}`,
      "aria-pressed": r && !n.startsWith("tab") ? !0 : void 0,
      "data-active": r || void 0,
      style: we,
      disabled: C,
      onPointerDown: (L) => {
        B.onPointerDown(L), E == null || E(L);
      },
      onPointerUp: (L) => {
        B.onPointerUp(L), w == null || w(L);
      },
      onPointerCancel: (L) => {
        B.onPointerCancel(), M == null || M(L);
      },
      onClick: (L) => k == null ? void 0 : k(L),
      ...z,
      children: o ? b : /* @__PURE__ */ f(
        Sl,
        {
          icon: d,
          collapse: h,
          iconWithLabel: p,
          coarseReveal: m,
          active: r && (n.startsWith("tab") || a),
          gap: T,
          reserve: u,
          roll: c,
          children: b
        }
      )
    }
  );
}
function fi({
  checked: n,
  indeterminate: e = !1,
  disabled: t = !1,
  indicator: r = "box",
  size: i,
  className: o = ""
}) {
  const s = Ze(), l = i ?? K(14, 18, s);
  return r === "check" ? /* @__PURE__ */ f(
    "span",
    {
      "data-selection-check": "check",
      className: `inline-flex shrink-0 items-center justify-center ${t ? "opacity-40" : ""} ${o}`,
      style: { width: l, height: l },
      "aria-hidden": !0,
      children: e ? /* @__PURE__ */ f(ic, { size: l, strokeWidth: 2.5, className: "text-[color:var(--ui-check-accent)]" }) : n ? /* @__PURE__ */ f(An, { size: l, strokeWidth: 2.5, className: "text-[color:var(--ui-check-accent)]" }) : null
    }
  ) : /* @__PURE__ */ f(
    "span",
    {
      "data-selection-check": "box",
      className: `inline-flex shrink-0 items-center justify-center ${t ? "opacity-40" : ""} ${o}`,
      "aria-hidden": !0,
      children: /* @__PURE__ */ f(bo, { checked: n, indeterminate: e, size: l })
    }
  );
}
function Cl({
  count: n,
  max: e,
  hiddenCount: t = 0,
  onClear: r,
  hero: i,
  clear: o = !0,
  theme: s,
  className: l = ""
}) {
  const a = Ze(), u = K(10, 14, a), c = K(6, 9, a), d = K(11, 13, a), h = s === "light" ? "light" : "dark", p = s === "emerald" ? "emerald" : s === "blue" ? !0 : void 0, m = e !== void 0 ? `${n} of ${e} selected` : `${n} selected`;
  return /* @__PURE__ */ A(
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
        o && /* @__PURE__ */ f(
          Je,
          {
            variant: "subtle",
            size: "minimal",
            theme: h,
            cloud: p,
            onMouseDown: (g) => g.preventDefault(),
            onClick: r,
            disabled: n === 0,
            "data-selection-clear": !0,
            children: "Clear"
          }
        ),
        i && /* @__PURE__ */ f(
          Je,
          {
            variant: "primary",
            size: "minimal",
            theme: h,
            cloud: p,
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
const vo = dn("dark"), xo = () => un(vo), wo = dn({ "data-theme": "dark" }), gu = () => un(wo);
function ko() {
  const n = Ze();
  return {
    padding: `${K(8, 12, n)}px ${K(12, 16, n)}px`,
    fontSize: `${K(12, 14, n)}px`,
    lineHeight: `${K(18, 22, n)}px`
  };
}
function yu() {
  const n = Ze();
  return {
    paddingLeft: `${K(12, 16, n) + K(10, 14, n)}px`
  };
}
function Nl() {
  const n = Ze();
  return {
    padding: `${K(6, 9, n)}px ${K(12, 16, n)}px ${K(2, 3, n)}px`,
    fontSize: `${K(10, 11, n)}px`,
    lineHeight: `${K(14, 16, n)}px`
  };
}
const bu = (n) => n ? "px-4 py-3 text-sm" : "px-3 py-2 text-xs", es = (n) => n ? "px-3 pt-3 pb-2" : "px-3 pt-2 pb-1", vu = (n) => n ? "text-xs" : "text-[10px]";
function Br(n) {
  const e = Ge && tl() > 0;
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
    headerPad: es(e),
    headerText: `${es(e)} font-semibold uppercase tracking-wider ${vu(e)} ui-label`,
    // Item padding
    itemPad: bu(e),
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
function Tl(n) {
  const e = [];
  return it.Children.forEach(n, (t) => {
    if (typeof t == "string" || typeof t == "number")
      e.push(String(t));
    else if (it.isValidElement(t)) {
      const r = t.props.children;
      (typeof r == "string" || typeof r == "number") && e.push(String(r));
    }
  }), e.join(" ").trim();
}
const So = dn({ chain: [], setChain: () => {
}, morph: !0, keyboardOpened: null, setKeyboardOpened: () => {
} }), Hr = dn(null), Co = () => un(Hr), El = dn({ query: "", setQuery: () => {
} }), xu = () => un(El), Ml = dn(null), wu = () => un(Ml), ku = () => !0;
function Ai(n) {
  const e = S([]), [t, r] = ee(-1), [i, o] = ee(!1), [s, l] = ee(0), a = oe((h) => (e.current = [...e.current, h], l((p) => p + 1), () => {
    e.current = e.current.filter((p) => p !== h), l((p) => p + 1);
  }), []), u = oe((h, p) => {
    r(h), o(p === "pointer");
  }, []), c = oe(() => {
    o((h) => h && (r(-1), !1));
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
    register: a,
    setHighlighted: u,
    pointerLeave: c
  }), [t, i, s, a, u, c, n]);
}
function Al(n) {
  const e = Co(), t = S(e);
  t.current = e;
  const r = S(null);
  me(() => {
    var a, u;
    const l = { label: n.label(), activate: n.activate, group: ((a = n.group) == null ? void 0 : a.trim()) || void 0, itemId: n.itemId };
    return r.current = l, (u = t.current) == null ? void 0 : u.register(l);
  }, []);
  const i = e && r.current ? e.items.indexOf(r.current) : -1, o = !!e && !n.disabled && i >= 0 && i === e.highlightedIndex;
  return { api: e, myIndex: i, highlighted: o, setPointer: (l) => {
    !n.disabled && e && l >= 0 && e.setHighlighted(l, "pointer");
  } };
}
function No(n, e, t, r) {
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
    var g, v, b, k, E, w;
    if (!s.current) return;
    const d = (g = l.current) == null ? void 0 : g.onSelectAll;
    if (d && (c.metaKey || c.ctrlKey) && c.key.toLowerCase() === "a") {
      c.preventDefault(), c.stopImmediatePropagation(), d();
      return;
    }
    const h = c.target;
    if (!!h && !!h.closest("input, textarea, [contenteditable]") && (c.key.length === 1 || c.key === "Enter" || c.key === "Escape")) {
      const M = (b = (v = l.current) == null ? void 0 : v.onFieldKey) == null ? void 0 : b.call(v, c);
      (!!((k = l.current) != null && k.onFieldKey) || o.current.items.length > 0) && (c.stopImmediatePropagation(), M && c.preventDefault());
      return;
    }
    const m = o.current.items;
    if (m.length !== 0) {
      if (c.key === "ArrowDown" || c.key === "ArrowUp") {
        c.preventDefault(), c.stopImmediatePropagation();
        const M = c.key === "ArrowDown" ? 1 : -1, C = (i.current + M + m.length) % m.length;
        o.current.setHighlighted(C, "keyboard");
      } else if (c.key === "ArrowRight") {
        c.preventDefault(), c.stopImmediatePropagation();
        const M = i.current;
        M >= 0 && M < m.length && m[M].submenu && m[M].activate();
      } else if (c.key === "ArrowLeft")
        c.preventDefault(), c.stopImmediatePropagation(), (w = (E = l.current) == null ? void 0 : E.onCloseSub) == null || w.call(E);
      else if (c.key === "Enter" || c.key === " ") {
        c.preventDefault(), c.stopImmediatePropagation();
        const M = i.current;
        M >= 0 && M < m.length && m[M].activate();
      } else if (c.key.length === 1 && !c.ctrlKey && !c.metaKey && !c.altKey) {
        c.preventDefault(), c.stopImmediatePropagation();
        const M = Date.now(), C = (M - a.current.time > 500 ? "" : a.current.text) + c.key.toLowerCase();
        if (a.current = { text: C, time: M }, !C) return;
        const z = i.current + 1;
        for (let j = 0; j < m.length; j++) {
          const x = (z + j) % m.length;
          if (m[x].label.toLowerCase().startsWith(C)) {
            o.current.setHighlighted(x, "keyboard");
            return;
          }
        }
      }
    }
  });
}
function To(n, e, t, r, i, o, s) {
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
  const h = S(!1);
  h.current || (h.current = !0, o.current = (p) => {
    if (!a.current || u.current) return;
    const m = r.current;
    if (m && m.contains(p.target)) return;
    if (d.current && (p.metaKey || p.ctrlKey) && p.key.toLowerCase() === "a") {
      p.preventDefault(), p.stopImmediatePropagation(), t.current(p);
      return;
    }
    if (c.current) {
      const v = p.target;
      if (v && v.closest("input, textarea, [contenteditable]")) return;
    }
    l.current.items.length === 0 || !(p.key === "ArrowDown" || p.key === "ArrowUp" || p.key === "ArrowLeft" || p.key === "ArrowRight" || p.key === "Enter" || p.key === " " || p.key.length === 1 && !p.ctrlKey && !p.metaKey && !p.altKey) || (p.preventDefault(), p.stopImmediatePropagation(), t.current(p));
  });
}
function Eo(n, e) {
  const t = S(n);
  t.current = n;
  const r = S(!1);
  r.current || (r.current = !0, e.current = (i) => {
    if (!t.current) return;
    const o = i.currentTarget, s = o.querySelector("[data-menu-items]") ?? o;
    s.scrollHeight > s.clientHeight && (i.preventDefault(), s.scrollTop += i.deltaY);
  });
}
function _r({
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
  searchable: h = !1,
  searchPlaceholder: p,
  searchIcon: m,
  searchFilter: g,
  searchValue: v,
  onSearchValueChange: b,
  multiple: k
}) {
  const E = Ht(), w = yl(s, E), M = w.theme, [C, z] = ee([]), [j, x] = ee(null), W = mr(), F = fo(), q = S(null), U = S(null), te = S(n);
  te.current = n;
  const [re, pe] = ee(n), [se, $] = ee(""), D = h && v !== void 0, O = D ? v : se, de = D ? b ?? (() => {
  }) : $, N = S(v ?? "");
  me(() => {
    n || (N.current = v ?? "");
  }, [n, v]);
  const J = D && O === N.current ? "" : O, fe = sr(), Ee = S(null), X = Ze(), Te = {
    padding: `${K(8, 12, X)}px ${K(12, 16, X)}px`,
    fontSize: `${K(12, 14, X)}px`
  }, [ce, T] = ee(0), R = h && !D;
  me(() => {
    var Fe;
    if (!R || !n) return;
    const P = (Fe = U.current) == null ? void 0 : Fe.querySelector("[data-menu-items]");
    if (!P) return;
    const Z = () => T(P.offsetWidth - P.clientWidth);
    Z();
    const ve = new ResizeObserver(Z);
    return ve.observe(P), () => ve.disconnect();
  }, [n, R, O]);
  const le = Ye(() => {
    if (!h) return;
    const P = J.trim().toLowerCase();
    return P ? (Z) => {
      var ve;
      return g ? g(P, Z.label, Z.group) : Z.label.toLowerCase().includes(P) || (((ve = Z.group) == null ? void 0 : ve.toLowerCase().includes(P)) ?? !1);
    } : ku;
  }, [J, h, g]), Y = Ai(le), xe = h && J.trim() !== "" && Y.items.length === 0, Me = !!k, $e = Y.allItems.map((P) => P.itemId).filter((P) => !!P), ge = Y.items.map((P) => P.itemId).filter((P) => !!P), we = vl({
    mode: "draft",
    selectedIds: (k == null ? void 0 : k.selectedIds) ?? wl,
    itemIds: $e,
    visibleIds: ge,
    max: k == null ? void 0 : k.max,
    disabledIds: k == null ? void 0 : k.disabledIds,
    indicator: k == null ? void 0 : k.indicator,
    onCommit: k == null ? void 0 : k.onCommit
  }), B = S(we.reset);
  B.current = we.reset;
  const L = typeof (k == null ? void 0 : k.commitLabel) == "function" ? k.commitLabel(we.count) : (k == null ? void 0 : k.commitLabel) ?? `Select ${we.count}`;
  me(() => {
    if (n)
      return pe(!0), D || $(""), Y.setHighlighted(d ?? -1, "keyboard"), B.current(), ml(() => {
        t == null || t(!1), e == null || e();
      });
    z([]);
  }, [n, d, t, e]), me(() => {
    if (!n || !F) return;
    const P = (Z) => {
      if (Z.pointerType !== "touch") return;
      const ve = Z.target;
      ve && (U.current && U.current.contains(ve) || q.current && q.current.contains(ve) || ve instanceof Element && ve.closest('[role="menu"], [data-radix-menu-content], [data-radix-popper-content-wrapper]') || (t == null || t(!1), e == null || e()));
    };
    return F.addEventListener("pointerdown", P, { capture: !0 }), () => F.removeEventListener("pointerdown", P, { capture: !0 });
  }, [n, F, t, e]);
  const ke = oe(() => {
    const P = q.current;
    if (!P) return null;
    const Z = P.getBoundingClientRect();
    return { left: Z.left, top: Z.top, width: Z.width, height: Z.height };
  }, []), ae = Ei({
    visible: n,
    morph: a,
    anchor: ke,
    onClosed: () => pe(!1)
  }), De = S(() => {
  }), Ae = S(() => {
  }), Ce = S(() => {
  }), st = oe((P) => {
    if (P.key === "Enter") {
      if (sn(P)) return !0;
      const Z = Y.highlightedIndex, ve = Y.items[Z >= 0 ? Z : 0];
      return ve == null || ve.activate(), !0;
    }
    return P.key === "Escape" ? (t == null || t(!1), e == null || e(), !0) : !1;
  }, [Y, t, e]);
  No(n && C.length === 0, Y, De, {
    onFieldKey: st,
    onSelectAll: Me ? () => we.setAll(!0) : void 0
  }), Eo(n, Ae), To(n, Y, De, U, C.length > 0, Ce, {
    ignoreFields: D,
    selectAll: Me
  });
  const Ke = S(null), je = oe((P) => {
    var Z;
    if (P) {
      P.addEventListener("keydown", De.current, { capture: !0 }), P.addEventListener("wheel", Ae.current, { passive: !1 });
      const ve = P.ownerDocument;
      Ke.current = ve, ve.addEventListener("keydown", Ce.current, { capture: !0 }), Re(!0);
    } else
      (Z = Ke.current) == null || Z.removeEventListener("keydown", Ce.current, { capture: !0 }), Ke.current = null, Re(!1);
    U.current = P, ae(P);
  }, [ae]), [et, Rt] = ee({ top: 0, left: 0, maxH: ul, side: "bottom", ready: !1 }), [_, Q] = ee(0), [He, Re] = ee(!1);
  me(() => {
    n && q.current && Q(q.current.getBoundingClientRect().width);
  }, [n]), dl({
    anchorRef: q,
    panelRef: U,
    open: n && He,
    maxHeight: c,
    onPosition: Rt
  }), me(() => {
    var P;
    if (et.ready && n) {
      if (h) {
        (P = Ee.current ?? q.current) == null || P.focus();
        return;
      }
      const Z = U.current;
      Z && Z.ownerDocument.activeElement !== Z && !Z.contains(Z.ownerDocument.activeElement) && Z.focus();
    }
  }, [et.ready, n, h]), me(() => {
    if (!n || !h) return;
    if (Y.items.length === 0) {
      Y.highlightedIndex !== -1 && Y.setHighlighted(-1, "keyboard");
      return;
    }
    const P = Y.highlightedIndex;
    (P < 0 || P >= Y.items.length) && Y.setHighlighted(0, "keyboard");
  }, [n, O, h, Y.items.length]), Qe(() => {
    var Z;
    if (!n || Y.highlightedIndex < 0 || Y.pointerDriven) return;
    const P = (Z = U.current) == null ? void 0 : Z.querySelector(`[data-ei="${Y.highlightedIndex}"]`);
    bn(P, "nearest");
  }, [n, Y.highlightedIndex, Y.pointerDriven]);
  const yt = oe((P) => {
    if (!(!P && !te.current)) {
      if (!P && We.current) {
        if (D) return;
        tt.current = !0;
      }
      t ? t(P) : P || e == null || e();
    }
  }, [t, e]), bt = S(re);
  bt.current = re;
  const We = S(!1), tt = S(!1), It = oe(() => {
    if (!te.current && bt.current) {
      if (tt.current) {
        tt.current = !1, We.current = !1;
        return;
      }
      t == null || t(!0);
    }
  }, [t]), ht = it.isValidElement(r) ? r : null, nt = S(!1), Pt = oe(() => {
    const P = q.current;
    P && (nt.current = !0, P.focus(), setTimeout(() => {
      nt.current = !1;
    }, 0));
  }, []), Ct = ht ? it.cloneElement(ht, {
    ref: (P) => {
      q.current = P;
      const Z = ht.props.ref;
      typeof Z == "function" ? Z(P) : Z && (Z.current = P);
    },
    /* Radix's trigger primitive merges `type="button"` onto the child; a
       text field trigger-as-search must stay a text field. */
    ...D ? { type: ht.props.type ?? "text" } : {},
    ...D ? {
      /* A text field that opens a list IS a combobox, and the highlighted
         row must be announced — the field is outside the popup, so the
         only link screen readers get is `aria-activedescendant`. */
      role: "combobox",
      "aria-autocomplete": "list",
      "aria-controls": n ? `${fe}-content` : void 0,
      "aria-activedescendant": n && Y.highlightedIndex >= 0 ? `${fe}-opt-${Y.highlightedIndex}` : void 0
    } : {},
    onPointerDownCapture: (P) => {
      var Z, ve;
      (ve = (Z = ht.props).onPointerDownCapture) == null || ve.call(Z, P), We.current = !0, tt.current = !1, setTimeout(() => {
        We.current = !1;
      }, 0);
    },
    onPointerDown: (P) => {
      var Z, ve;
      if ((ve = (Z = ht.props).onPointerDown) == null || ve.call(Z, P), D) {
        P.preventDefault();
        const Fe = te.current;
        Fe || t == null || t(!0);
        const dt = q.current;
        dt == null || dt.focus(), !Fe && dt instanceof HTMLInputElement && dt.select();
      } else !te.current && bt.current && !tt.current && (t == null || t(!0));
    },
    /* Space is a printable search character, but Radix treats it as the
       trigger's open/close key. Keep it in the field. */
    onKeyDownCapture: (P) => {
      var Z, ve;
      (ve = (Z = ht.props).onKeyDownCapture) == null || ve.call(Z, P), D && P.key === " " && P.stopPropagation();
    },
    onClick: (P) => {
      var Z, ve;
      (ve = (Z = ht.props).onClick) == null || ve.call(Z, P), It();
    },
    /* A kit-driven focus restore is not a user focus (see above). */
    onFocus: (P) => {
      var Z, ve;
      if (nt.current) {
        nt.current = !1;
        return;
      }
      (ve = (Z = ht.props).onFocus) == null || ve.call(Z, P);
    },
    /* Focus leaving the field ends the search session: Tab (or any focus
       move that does not land in the panel) must close the list, not leave
       an orphan panel floating with the keyboard elsewhere. The panel's
       own focused row is legitimate — keep it open for the pending click. */
    onBlur: (P) => {
      var ve, Fe, dt, Et;
      if ((Fe = (ve = ht.props).onBlur) == null || Fe.call(ve, P), !D || !te.current) return;
      const Z = P.relatedTarget;
      Z && ((dt = U.current) != null && dt.contains(Z) || (Et = q.current) != null && Et.contains(Z)) || setTimeout(() => {
        var $t;
        const vt = q.current;
        if (!vt || !te.current) return;
        const Zt = vt.ownerDocument.activeElement;
        Zt && (vt.contains(Zt) || ($t = U.current) != null && $t.contains(Zt)) || (t == null || t(!1), e == null || e());
      }, 0);
    },
    /* Combobox mode (externalSearch): the trigger field IS the search box,
       so it also drives the menu's keyboard — arrows move the single
       highlight and Enter activates the highlighted (or first visible)
       row. Filtering itself follows the VALUE (see filterQuery), so no
       input method is special-cased here. */
    onKeyDown: (P) => {
      var Z, ve;
      if ((ve = (Z = ht.props).onKeyDown) == null || ve.call(Z, P), !(!D || !te.current)) {
        if (P.key === "ArrowDown" || P.key === "ArrowUp") {
          P.preventDefault();
          const Fe = Y.items;
          if (Fe.length === 0) return;
          const dt = P.key === "ArrowDown" ? 1 : -1, Et = (Y.highlightedIndex + dt + Fe.length) % Fe.length;
          Y.setHighlighted(Et, "keyboard");
        } else if (P.key === "Enter") {
          if (P.preventDefault(), sn(P)) return;
          const Fe = Y.highlightedIndex, dt = Y.items[Fe >= 0 ? Fe : 0];
          dt == null || dt.activate();
        }
      }
    }
  }) : r, zt = /* @__PURE__ */ A("div", { "data-menu-search-empty": !0, className: "px-3 py-3 text-center", children: [
    /* @__PURE__ */ A("div", { className: "text-xs font-medium text-[color:var(--ui-text-muted)]", children: [
      "No matches for “",
      J.trim(),
      "”"
    ] }),
    /* @__PURE__ */ f("div", { className: "mt-0.5 text-[10px] text-[color:var(--ui-text-faint)]", children: "Try a different search." })
  ] }), Ot = R || Me, pt = `ui-menu rounded-lg shadow-xl z-[200] p-1 flex flex-col select-none max-h-[min(60vh,24rem)] min-w-0 ${Ot ? "overflow-hidden" : "overflow-y-auto scrollbar-custom"}`;
  return /* @__PURE__ */ A(Xe.Root, { open: n || re, onOpenChange: yt, modal: !1, children: [
    /* @__PURE__ */ f(Xe.Trigger, { asChild: !0, children: Ct }),
    /* @__PURE__ */ f(Xe.Portal, { container: W ?? void 0, children: /* @__PURE__ */ f(vo.Provider, { value: M, children: /* @__PURE__ */ f(wo.Provider, { value: w.attrs, children: /* @__PURE__ */ f(So.Provider, { value: { chain: C, setChain: z, morph: a, keyboardOpened: j, setKeyboardOpened: x }, children: /* @__PURE__ */ f(Hr.Provider, { value: Y, children: /* @__PURE__ */ f(El.Provider, { value: { query: O, setQuery: de }, children: /* @__PURE__ */ f(xl.Provider, { value: Me ? we : null, children: /* @__PURE__ */ f(Ml.Provider, { value: fe, children: /* @__PURE__ */ A(
      Xe.Content,
      {
        id: `${fe}-content`,
        ref: je,
        tabIndex: D ? void 0 : -1,
        ...w.attrs,
        "data-ui-fixed": !0,
        className: `${pt} ${o || ""} ${u || ""}`,
        style: {
          touchAction: "manipulation",
          position: "fixed",
          left: et.left,
          top: et.top,
          /* No width class: the menu sizes to its CONTENT (text must
             never clip) but never narrower than the trigger — the
             min-width floor keeps the trigger-matched look. */
          minWidth: o ? void 0 : _ || void 0,
          maxHeight: et.maxH,
          visibility: et.ready ? "visible" : "hidden"
        },
        onPointerLeave: Y.pointerLeave,
        onPointerDownOutside: (P) => {
          const Z = P.target;
          Z != null && Z.closest('[role="menu"], [data-radix-menu-content]') && P.preventDefault(), Z && q.current && q.current.contains(Z) && P.preventDefault();
        },
        onInteractOutside: (P) => {
          P.type === "dismissableLayer.focusOutside" && C.length > 0 && P.preventDefault();
        },
        onFocusCapture: D ? (P) => {
          P.target === P.currentTarget && (P.stopPropagation(), Pt());
        } : void 0,
        onFocusOutside: D ? (P) => {
          var ve;
          const Z = P.target;
          Z && (Z === q.current || (ve = q.current) != null && ve.contains(Z)) && P.preventDefault();
        } : void 0,
        onCloseAutoFocus: D ? (P) => {
          P.preventDefault(), Pt();
        } : void 0,
        children: [
          R && /* @__PURE__ */ f("div", { className: "shrink-0 px-0 pt-1 pb-1", style: { paddingRight: ce }, children: /* @__PURE__ */ A("div", { "data-menu-search": !0, className: "ui-item ui-item-highlighted flex items-center gap-2 rounded", style: Te, children: [
            m !== null && /* @__PURE__ */ f("span", { "data-menu-search-icon": !0, className: "ui-icon w-3.5 h-3.5 shrink-0 flex items-center justify-center [&>svg]:w-full [&>svg]:h-full", children: m === void 0 ? /* @__PURE__ */ f(Ar, {}) : m }),
            /* @__PURE__ */ f(
              "input",
              {
                ref: Ee,
                value: O,
                onChange: (P) => de(P.target.value),
                placeholder: p ?? "Search…",
                className: "flex-1 min-w-0 bg-transparent outline-none text-current placeholder:text-current placeholder:opacity-50 cursor-text"
              }
            ),
            O ? /* @__PURE__ */ f(
              "button",
              {
                type: "button",
                tabIndex: -1,
                "aria-label": "Clear search",
                className: "shrink-0 ui-icon-btn rounded flex items-center justify-center p-1 -m-1",
                onPointerDown: (P) => P.stopPropagation(),
                onClick: () => {
                  var P;
                  de(""), (P = Ee.current) == null || P.focus();
                },
                children: /* @__PURE__ */ f(jn, { className: "w-3.5 h-3.5" })
              }
            ) : /* @__PURE__ */ f("span", { className: "w-3.5 h-3.5 shrink-0" })
          ] }) }),
          Ot ? /* @__PURE__ */ A("div", { "data-menu-items": !0, className: "flex-1 min-h-0 overflow-y-auto scrollbar-custom flex flex-col", children: [
            l,
            xe && zt
          ] }) : /* @__PURE__ */ A(ot, { children: [
            l,
            xe && zt
          ] }),
          Me && (k == null ? void 0 : k.footer) !== !1 && /* @__PURE__ */ f(
            Cl,
            {
              count: we.count,
              max: k == null ? void 0 : k.max,
              hiddenCount: (k == null ? void 0 : k.hiddenNote) === !1 ? 0 : we.hiddenCount,
              clear: (k == null ? void 0 : k.clear) !== !1,
              theme: M,
              onClear: we.clear,
              hero: {
                label: L,
                onClick: () => {
                  we.commit(), yt(!1);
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
function Su({
  item: n,
  isActive: e,
  itemSize: t,
  itemRender: r,
  closeOnSelect: i,
  onSelect: o,
  d: s
}) {
  const l = mo(() => o(n.id));
  return /* @__PURE__ */ f(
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
      children: /* @__PURE__ */ f("span", { className: `truncate ${e ? s.rowActiveText : ""}`, children: r ? r(n) : n.name })
    }
  );
}
function wm({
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
  onTrash: h,
  closeOnSelect: p,
  readOnly: m = !1,
  theme: g,
  align: v,
  label: b,
  header: k,
  itemLabel: E,
  trigger: w,
  minItems: M = 1,
  itemRender: C,
  morph: z = !0,
  contentClassName: j
}) {
  const x = Br(), W = ko(), [F, q] = ee(null), [U, te] = ee(""), re = S(U);
  re.current = U;
  const pe = S(null), se = S(null), [$, D] = ee(null), O = oe((X) => {
    se.current = X, D(X);
  }, []), de = bl({
    open: n,
    scroller: () => se.current,
    row: () => {
      var X;
      return ((X = se.current) == null ? void 0 : X.querySelector('[data-active="1"]')) ?? null;
    }
  });
  me(() => {
    if (!n) return;
    const X = (ce) => {
      var $e, ge;
      const T = ce.target;
      if (T && T.closest("input, textarea, [contenteditable]")) {
        if (F && T === pe.current)
          if (ce.key === "Enter") {
            if (ce.preventDefault(), ce.stopImmediatePropagation(), sn(ce)) return;
            J();
          } else ce.key === "Escape" && (ce.preventDefault(), ce.stopImmediatePropagation(), fe());
        return;
      }
      const R = ($e = se.current) == null ? void 0 : $e.closest(".ui-menu");
      if (!R || !R.contains(ce.target)) return;
      const le = R.ownerDocument, Y = [...R.querySelectorAll('[data-im-row] > [role="menuitem"]:first-child')], xe = [...R.querySelectorAll(':scope > div:last-child > [role="menuitem"]')], Me = [...Y, ...xe];
      if (ce.key === "ArrowDown" || ce.key === "ArrowUp") {
        ce.preventDefault(), ce.stopImmediatePropagation();
        const we = le.activeElement;
        let B = we ? Me.indexOf(we) : -1;
        if (B < 0 && we) {
          const De = we.closest("[data-im-row]"), Ae = De == null ? void 0 : De.querySelector('[role="menuitem"]:first-child');
          Ae && (B = Y.indexOf(Ae));
        }
        const L = ce.key === "ArrowDown" ? 1 : -1, ke = B < 0 ? L === 1 ? 0 : Me.length - 1 : (B + L + Me.length) % Me.length, ae = Me[ke];
        ae == null || ae.focus({ preventScroll: !0 }), bn((ae == null ? void 0 : ae.closest("[data-im-row]")) ?? ae, "nearest", se.current);
        return;
      }
      if (ce.key === "ArrowLeft" || ce.key === "ArrowRight") {
        const we = le.activeElement, B = we == null ? void 0 : we.closest("[data-im-row]");
        if (!B) return;
        ce.preventDefault(), ce.stopImmediatePropagation();
        const L = [...B.querySelectorAll('[role="menuitem"]')].slice(1);
        if (L.length === 0) return;
        const ke = we && B.contains(we) ? L.indexOf(we) : -1, ae = ce.key === "ArrowRight" ? 1 : -1, De = ke < 0 ? 0 : (ke + ae + L.length) % L.length;
        (ge = L[De]) == null || ge.focus({ preventScroll: !0 });
        return;
      }
    }, Te = ($ == null ? void 0 : $.ownerDocument) ?? null;
    return Te == null || Te.addEventListener("keydown", X, { capture: !0 }), () => Te == null ? void 0 : Te.removeEventListener("keydown", X, { capture: !0 });
  }, [n, F, $]), me(() => {
    if (!F) return;
    const X = t.find((R) => R.id === F);
    X && !U && te(X.name);
    const Te = requestAnimationFrame(() => {
      const R = pe.current;
      R && (R.focus(), R.select());
    });
    let ce = 0;
    const T = window.setInterval(() => {
      const R = pe.current;
      if (ce++, !R || ce > 12) {
        clearInterval(T);
        return;
      }
      R.ownerDocument.activeElement !== R && (R.focus(), R.select());
    }, 50);
    return () => {
      cancelAnimationFrame(Te), clearInterval(T);
    };
  }, [F]), me(() => {
    if (F) {
      const X = t.find((Te) => Te.id === F);
      X && !U && te(X.name);
    }
  }, [F, t]);
  const N = (X, Te) => {
    q(X), te(Te);
  }, J = () => {
    F && re.current.trim() && o(F, re.current.trim()), q(null);
  }, fe = () => {
    q(null);
  }, Ee = E || k.replace(/S$/, "").replace(/s$/, "");
  return /* @__PURE__ */ A(_r, { open: n, onOpenChange: (X) => {
    X ? (q(null), te("")) : (F && U.trim() && o(F, U.trim()), q(null), te("")), (!X || !m) && e(X);
  }, width: "w-80", theme: g, align: v, trigger: w, morph: z, contentClassName: j, children: [
    /* @__PURE__ */ f("div", { className: `shrink-0 ${x.headerText}`, children: k }),
    /* @__PURE__ */ f("div", { ref: O, "data-im-list": !0, onPointerEnter: de.engage, onPointerDown: de.engage, className: "flex-1 min-h-0 overflow-y-auto scrollbar-custom flex flex-col", children: t.map((X) => {
      const Te = X.id === r, ce = F === X.id;
      return /* @__PURE__ */ f("div", { "data-im-row": X.id, "data-active": Te ? "1" : void 0, className: `scroll-my-4 flex items-center gap-1 rounded ${Te || ce ? x.rowActiveBg : x.rowHoverBg} ${F && !ce ? "opacity-40 pointer-events-none" : ""}`, children: ce ? /* @__PURE__ */ A(ot, { children: [
        /* @__PURE__ */ f("div", { className: "flex-1 min-w-0 flex items-center", children: /* @__PURE__ */ f(
          "input",
          {
            ref: pe,
            autoFocus: !0,
            value: U,
            onChange: (T) => te(T.target.value),
            onKeyDown: (T) => {
              if (T.key === "Enter") {
                if (T.preventDefault(), T.stopPropagation(), sn(T)) return;
                J();
              }
              T.key === "Escape" && (T.preventDefault(), T.stopPropagation(), fe());
            },
            className: "w-full outline-none bg-transparent placeholder:text-current placeholder:opacity-50",
            style: W
          }
        ) }),
        /* @__PURE__ */ f(
          Xe.Item,
          {
            className: `shrink-0 ${x.btnSize} rounded flex items-center justify-center outline-none cursor-pointer ${x.editConfirm}`,
            onSelect: (T) => {
              T.preventDefault(), J();
            },
            onTouchStart: () => {
            },
            children: /* @__PURE__ */ f(An, { className: x.btnIcon })
          }
        ),
        /* @__PURE__ */ f(
          Xe.Item,
          {
            className: `shrink-0 ${x.btnSize} rounded flex items-center justify-center outline-none cursor-pointer mr-1 ${x.editCancel}`,
            onSelect: (T) => {
              T.preventDefault(), fe();
            },
            onTouchStart: () => {
            },
            children: /* @__PURE__ */ f(jn, { className: x.btnIcon })
          }
        )
      ] }) : /* @__PURE__ */ A(ot, { children: [
        /* @__PURE__ */ f(
          Su,
          {
            item: X,
            isActive: Te,
            itemSize: W,
            itemRender: C,
            closeOnSelect: p,
            onSelect: i,
            d: x
          }
        ),
        /* @__PURE__ */ f(
          Xe.Item,
          {
            className: `shrink-0 ${x.btnSize} rounded flex items-center justify-center outline-none cursor-pointer ${Te ? x.btnActive : x.btnBase}`,
            onSelect: (T) => {
              T.preventDefault(), N(X.id, X.name);
            },
            onTouchStart: () => {
            },
            disabled: m,
            children: /* @__PURE__ */ f(Vs, { className: x.btnIcon })
          }
        ),
        /* @__PURE__ */ f(
          Xe.Item,
          {
            className: `shrink-0 ${x.btnSize} rounded flex items-center justify-center outline-none cursor-pointer ${Te ? x.btnActive : x.btnBase}`,
            onSelect: (T) => {
              T.preventDefault();
              const R = s(X.id);
              R && N(R, `${X.name} Copy`);
            },
            onTouchStart: () => {
            },
            disabled: m,
            children: /* @__PURE__ */ f(Js, { className: x.btnIcon })
          }
        ),
        /* @__PURE__ */ f(
          Xe.Item,
          {
            className: `shrink-0 ${x.btnSize} rounded flex items-center justify-center outline-none cursor-pointer mr-1 ${t.length <= M ? x.btnDisabled : Te ? x.btnDangerActive : x.btnDanger}`,
            onSelect: (T) => {
              T.preventDefault(), l(X.id);
            },
            onTouchStart: () => {
            },
            disabled: m || t.length <= M,
            children: /* @__PURE__ */ f(si, { className: x.btnIcon })
          }
        )
      ] }) }, X.id);
    }) }),
    /* @__PURE__ */ A("div", { className: `shrink-0 ${F ? "opacity-40 pointer-events-none" : ""}`, children: [
      d && /* @__PURE__ */ A(ot, { children: [
        /* @__PURE__ */ f(Xe.Separator, { className: x.separator }),
        /* @__PURE__ */ A(
          Xe.Item,
          {
            className: `w-full text-left ${x.itemPad} rounded flex items-center gap-2 transition-colors outline-none cursor-pointer select-none ${x.itemDefault} ui-row`,
            onSelect: (X) => {
              X.preventDefault(), d();
            },
            onTouchStart: () => {
            },
            disabled: m,
            children: [
              /* @__PURE__ */ f(Rr, { className: `${x.btnIcon} ${x.icon}` }),
              "Reset to Default"
            ]
          }
        )
      ] }),
      (a || u || c || h) && /* @__PURE__ */ f(Xe.Separator, { className: x.separator }),
      a && /* @__PURE__ */ A(
        Xe.Item,
        {
          className: `w-full text-left ${x.itemPad} rounded flex items-center gap-2 transition-colors outline-none cursor-pointer select-none ${x.itemDefault} ui-row`,
          onSelect: (X) => {
            X.preventDefault();
            const Te = a();
            Te && N(Te, "");
          },
          onTouchStart: () => {
          },
          disabled: m,
          children: [
            /* @__PURE__ */ f(Ci, { className: `${x.btnIcon} ${x.icon}` }),
            "New ",
            Ee
          ]
        }
      ),
      u && /* @__PURE__ */ A(
        Xe.Item,
        {
          className: `w-full text-left ${x.itemPad} rounded flex items-center gap-2 transition-colors outline-none cursor-pointer select-none ${x.itemDefault} ui-row`,
          onSelect: (X) => {
            X.preventDefault(), u();
          },
          onTouchStart: () => {
          },
          disabled: m,
          children: [
            /* @__PURE__ */ A("svg", { className: `${x.btnIcon} ${x.icon}`, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", children: [
              /* @__PURE__ */ f("path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" }),
              /* @__PURE__ */ f("polyline", { points: "7 10 12 15 17 10" }),
              /* @__PURE__ */ f("line", { x1: "12", y1: "15", x2: "12", y2: "3" })
            ] }),
            "Import"
          ]
        }
      ),
      c && /* @__PURE__ */ A(
        Xe.Item,
        {
          className: `w-full text-left ${x.itemPad} rounded flex items-center gap-2 transition-colors outline-none cursor-pointer select-none ${x.itemDefault} ui-row`,
          onSelect: (X) => {
            X.preventDefault(), c();
          },
          onTouchStart: () => {
          },
          disabled: m,
          children: [
            /* @__PURE__ */ A("svg", { className: `${x.btnIcon} ${x.icon}`, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", children: [
              /* @__PURE__ */ f("path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" }),
              /* @__PURE__ */ f("polyline", { points: "17 8 12 3 7 8" }),
              /* @__PURE__ */ f("line", { x1: "12", y1: "3", x2: "12", y2: "15" })
            ] }),
            "Export"
          ]
        }
      ),
      h && /* @__PURE__ */ A(
        Xe.Item,
        {
          className: `w-full text-left ${x.itemPad} rounded flex items-center gap-2 transition-colors outline-none cursor-pointer select-none ${x.itemDefault} ui-row`,
          onSelect: (X) => {
            X.preventDefault(), h();
          },
          onTouchStart: () => {
          },
          disabled: m,
          children: [
            /* @__PURE__ */ f(si, { className: `${x.btnIcon} ${x.icon}` }),
            "Trash"
          ]
        }
      )
    ] })
  ] });
}
function Zn({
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
  var D;
  xo();
  const h = Br(), p = ko(), m = Nl(), g = S(!1), v = S(null), b = au(), k = !!b && d !== void 0, E = b && d !== void 0 ? b.isSelected(d) : l, w = t || (b && d !== void 0 ? !b.canToggle(d) : !1), M = () => {
    w || (b && d !== void 0 ? b.toggle(d) : n());
  }, C = mo(M, w), { myIndex: z, highlighted: j, setPointer: x, api: W } = Al({
    label: () => Tl(o),
    activate: M,
    disabled: w,
    group: c,
    itemId: d
  }), { query: F } = xu(), q = F.trim() !== "" && z < 0, U = wu(), te = c == null ? void 0 : c.trim(), re = !!te && z >= 0 && (z === 0 || ((D = W == null ? void 0 : W.items[z - 1]) == null ? void 0 : D.group) !== te), pe = te && b ? ((W == null ? void 0 : W.items) ?? []).filter((O) => O.group === te && O.itemId).map((O) => O.itemId).filter((O) => !b.isDisabled(O)) : [], se = b && pe.length > 0 ? b.groupState(pe) : "none", $ = r === "danger" ? h.itemDanger : h.itemDefault;
  return /* @__PURE__ */ A(ot, { children: [
    re && /* @__PURE__ */ f(
      "div",
      {
        "data-menu-group": te,
        role: "presentation",
        className: `ui-label shrink-0 select-none font-semibold uppercase tracking-wider ${b && pe.length > 0 ? "" : "pointer-events-none"}`,
        style: m,
        children: b && pe.length > 0 ? /* @__PURE__ */ A("span", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ f(
            "button",
            {
              type: "button",
              tabIndex: -1,
              "aria-label": `Select all ${te}`,
              onMouseDown: (O) => O.preventDefault(),
              onClick: () => b.toggleGroup(pe),
              className: "flex shrink-0 cursor-pointer items-center justify-center rounded pointer-events-auto",
              children: /* @__PURE__ */ f(
                fi,
                {
                  checked: se === "all",
                  indeterminate: se === "some",
                  indicator: b.indicator
                }
              )
            }
          ),
          /* @__PURE__ */ f("span", { className: "flex-1 truncate", children: te })
        ] }) : te
      }
    ),
    /* @__PURE__ */ A(
      Xe.Item,
      {
        ref: v,
        id: U && z >= 0 ? `${U}-opt-${z}` : void 0,
        "data-ei": z >= 0 ? z : void 0,
        ...k ? { role: "menuitemcheckbox", "aria-checked": E } : {},
        style: { ...p, display: q ? "none" : void 0 },
        className: `w-full text-left rounded flex items-center gap-2 outline-none cursor-pointer select-none ${$} ${k ? "" : l ? "ui-item-selected" : ""} ${j ? "ui-item-highlighted" : ""} ${w ? "opacity-30 pointer-events-none" : ""} ${i}`,
        onSelect: (O) => {
          if (g.current) {
            g.current = !1;
            return;
          }
          if (C.takeGhost()) {
            O.preventDefault();
            return;
          }
          if (C.suppressSelect()) {
            (s || k) && O.preventDefault();
            return;
          }
          if (k) {
            O.preventDefault(), b && d !== void 0 && b.toggle(d);
            return;
          }
          s && O.preventDefault(), n();
        },
        onClick: C.onClick,
        onPointerDown: C.onPointerDown,
        onPointerUp: C.onPointerUp,
        onPointerCancel: C.onPointerCancel,
        onPointerEnter: () => {
          x(z);
        },
        onTouchStart: () => {
        },
        disabled: w,
        children: [
          k && /* @__PURE__ */ f(fi, { checked: E, disabled: w, indicator: b.indicator }),
          e && /* @__PURE__ */ f("span", { className: `${h.icon} shrink-0`, children: e }),
          /* @__PURE__ */ f("span", { className: "flex-1 truncate", children: o }),
          u && /* @__PURE__ */ f("span", { className: "shrink-0 ml-1 flex items-center", children: u }),
          a && /* @__PURE__ */ f(
            "span",
            {
              className: `shrink-0 ml-1 p-0.5 rounded ${h.rightAction}`,
              title: a.title,
              onPointerDown: (O) => {
                O.stopPropagation(), O.preventDefault(), g.current = !0, a.onClick();
              },
              onPointerUp: (O) => O.stopPropagation(),
              onClick: (O) => {
                O.stopPropagation(), O.preventDefault();
              },
              children: a.icon
            }
          )
        ]
      }
    )
  ] });
}
function Cu({ id: n, label: e, icon: t, width: r, side: i = "right", children: o, contentClassName: s, touchPresentation: l }) {
  const { chain: a, setChain: u, morph: c, keyboardOpened: d, setKeyboardOpened: h } = un(So), p = a.includes(n), m = l ?? "replace", g = Ge && m === "accordion", v = Ge && m === "replace", b = a[a.length - 1] === n;
  xo();
  const k = gu(), E = mr(), w = S(null), M = S(null), C = S(null), z = S(0), j = S(0), x = S(null), [W, F] = ee(p), [q, U] = ee(!1), te = !p && W;
  me(() => {
    p && F(!0);
  }, [p]);
  const re = () => u((B) => {
    const L = B.indexOf(n);
    return L >= 0 ? B.slice(0, L) : B;
  }), pe = (B, L) => {
    var st;
    const ke = (st = w.current) == null ? void 0 : st.ownerDocument;
    if (!ke) return;
    let ae = 0;
    const De = () => {
      ke.removeEventListener("click", Ae, !0), ke.removeEventListener("pointerdown", Ce, !0), ae && window.clearTimeout(ae);
    }, Ae = (Ke) => {
      if (Math.hypot(Ke.clientX - B, Ke.clientY - L) > 14) {
        De();
        return;
      }
      const je = Ke.target;
      if (je != null && je.closest('[role="menuitem"]')) {
        De();
        return;
      }
      Ke.preventDefault(), Ke.stopImmediatePropagation(), De();
    }, Ce = () => De();
    ke.addEventListener("click", Ae, !0), ke.addEventListener("pointerdown", Ce, !0), ae = window.setTimeout(De, 600);
  }, se = () => {
    if (v && nr(c)) {
      const B = M.current, L = C.current;
      if (B && L && B.isConnected && L.isConnected) {
        const ke = B.getBoundingClientRect();
        delete L.dataset.submenuOpen, delete L.dataset.submenuInert, B.style.visibility = "hidden", di(j, L, ke);
      }
    }
    re();
  }, $ = Ai(), D = Co(), O = S(D);
  O.current = D;
  const de = S(null);
  me(() => {
    var L;
    const B = {
      label: e,
      activate: () => {
        h(n), u((ke) => ke.includes(n) ? ke : [...ke, n]);
      },
      submenu: !0
    };
    return de.current = B, (L = O.current) == null ? void 0 : L.register(B);
  }, []);
  const N = D && de.current ? D.items.indexOf(de.current) : -1, J = N >= 0 && N === D.highlightedIndex, fe = oe(() => {
    const B = w.current;
    if (!B) return null;
    const L = B.getBoundingClientRect();
    return { left: L.left, top: L.top, width: L.width, height: L.height };
  }, []), Ee = Ei({
    visible: p,
    /* Replace owns the transition (FLIP via playRectMorph on both edges);
       the generic scale/fade would fight it. Desktop side flyouts keep it. */
    morph: c && !v,
    anchor: fe,
    onClosed: () => F(!1)
  }), X = S(() => {
  }), Te = S(() => {
  }), ce = S(() => {
  });
  No(p && b, $, X, {
    onCloseSub: () => {
      se(), D && N >= 0 && D.setHighlighted(N, "keyboard");
    }
  });
  const T = S(d);
  T.current = d, me(() => {
    p && (T.current === n ? ($.setHighlighted(0, "keyboard"), requestAnimationFrame(() => {
      var B;
      return (B = M.current) == null ? void 0 : B.focus();
    }), h(null)) : $.setHighlighted(-1, "keyboard"));
  }, [p]), Eo(p, Te), To(p, $, X, M, !b, ce), me(() => {
    if (!g || !p) return;
    const B = w.current, L = (B == null ? void 0 : B.closest("[data-submenu-panel]")) ?? (B == null ? void 0 : B.closest('[role="menu"]'));
    if (L)
      return L.dataset.submenuOpen = "accordion", () => {
        delete L.dataset.submenuOpen;
      };
  }, [g, p]);
  const [R, le] = ee(null);
  Qe(() => {
    if (!p || !Ge || g) {
      le(null);
      return;
    }
    const B = w.current, L = B == null ? void 0 : B.closest('[role="menu"]');
    if (!B || !L) return;
    C.current = L;
    const ke = B.getBoundingClientRect(), ae = L.getBoundingClientRect(), De = parseInt(getComputedStyle(L).zIndex, 10) || 0;
    le({
      presentation: "replace",
      sideOffset: ae.left - ke.right,
      alignOffset: ae.top - ke.top,
      width: ae.width,
      childZ: De + 2
    }), L.dataset.submenuOpen = "replace", M.current && nr(c) && (M.current.style.visibility = "hidden");
    const Ae = window.setTimeout(() => {
      L.isConnected && (L.dataset.submenuInert = "replace");
    }, 320);
    return () => {
      window.clearTimeout(Ae), delete L.dataset.submenuOpen, delete L.dataset.submenuInert, C.current === L && (C.current = null);
    };
  }, [p, m]), Qe(() => {
    if (!p || !v || !R || !q || !nr(c)) return;
    const B = M.current, L = C.current;
    if (!B || !L) return;
    B.style.visibility = "hidden";
    let ke = 0, ae = 0;
    return ke = requestAnimationFrame(() => {
      ae = requestAnimationFrame(() => {
        if (!B.isConnected || !L.isConnected) return;
        const De = L.getBoundingClientRect();
        !De.width || !De.height || (B.style.visibility = "visible", di(z, B, De));
      });
    }), () => {
      cancelAnimationFrame(ke), cancelAnimationFrame(ae);
    };
  }, [p, v, R, q]), it.useLayoutEffect(() => {
    var L;
    if (!p || $.highlightedIndex < 0 || $.pointerDriven) return;
    const B = (L = M.current) == null ? void 0 : L.querySelector(`[data-ei="${$.highlightedIndex}"]`);
    bn(B, "nearest", M.current);
  }, [p, $.highlightedIndex, $.pointerDriven]);
  const Y = S(null), xe = oe((B) => {
    var L;
    if (B) {
      B.addEventListener("keydown", X.current, { capture: !0 }), B.addEventListener("wheel", Te.current, { passive: !1 });
      const ke = B.ownerDocument;
      Y.current = ke, ke.addEventListener("keydown", ce.current, { capture: !0 });
    } else
      (L = Y.current) == null || L.removeEventListener("keydown", ce.current, { capture: !0 }), Y.current = null;
    M.current = B, U(!!B), Ee(B);
  }, [Ee]), Me = Ze(), $e = { padding: `${K(8, 12, Me)}px ${K(12, 16, Me)}px`, fontSize: K(12, 14, Me) }, ge = `w-full text-left rounded flex items-center gap-2 outline-none cursor-pointer select-none justify-between ui-item${J ? " ui-item-highlighted" : ""}${te ? " ui-sub-closing" : ""}`, we = `ui-menu rounded-lg shadow-xl z-[210] p-1 flex flex-col select-none max-h-[min(60vh,24rem)] overflow-y-auto min-w-0 scrollbar-custom ${r || "w-48"} ${s || ""}`;
  return /* @__PURE__ */ A(Xe.Sub, { open: p || W, onOpenChange: (B) => u((L) => {
    if (!B) {
      const ke = L.indexOf(n);
      return ke >= 0 ? L.slice(0, ke) : L;
    }
    return L.includes(n) ? L : [...L, n];
  }), children: [
    /* @__PURE__ */ A(
      Xe.SubTrigger,
      {
        ref: w,
        "data-ei": N >= 0 ? N : void 0,
        "data-submenu-header": Ge ? "true" : void 0,
        style: $e,
        className: ge,
        onTouchStart: () => {
        },
        onPointerEnter: () => {
          D && N >= 0 && D.setHighlighted(N, "pointer");
        },
        onPointerDown: (B) => {
          B.pointerType === "pen" ? (B.preventDefault(), u((L) => p ? L.slice(0, L.indexOf(n)) : [...L, n])) : v && B.pointerType === "touch" && (x.current = { x: B.clientX, y: B.clientY });
        },
        onPointerUp: (B) => {
          if (!v || B.pointerType !== "touch") return;
          const L = x.current;
          x.current = null, !(!L || p) && (Math.hypot(B.clientX - L.x, B.clientY - L.y) > 8 || (h(null), pe(B.clientX, B.clientY), u((ke) => ke.includes(n) ? ke : [...ke, n])));
        },
        onPointerCancel: () => {
          x.current = null;
        },
        onClick: (B) => {
          if (hl(B.currentTarget, B)) {
            B.preventDefault();
            return;
          }
          !g || !p || (B.preventDefault(), B.stopPropagation(), se());
        },
        children: [
          i === "left" && /* @__PURE__ */ f(li, { className: "w-3 h-3 ui-icon rotate-180 order-first" }),
          /* @__PURE__ */ A("span", { className: "flex items-center gap-2", children: [
            t && /* @__PURE__ */ f("span", { className: "ui-icon shrink-0", children: t }),
            e
          ] }),
          i === "right" && /* @__PURE__ */ f(li, { className: "w-3 h-3 ui-icon" })
        ]
      }
    ),
    g && p && /* The accordion body: rendered INLINE in the parent card, below the
    reordered header row. No portal, no positioning — the card simply
    grows and the panel fades/slides in. */
    /* @__PURE__ */ f("div", { "data-submenu-panel": !0, className: "ui-submenu-panel", children: o }),
    !g && /* @__PURE__ */ f(Xe.Portal, { container: E ?? void 0, children: /* @__PURE__ */ f(
      Xe.SubContent,
      {
        ref: xe,
        ...k,
        "data-submenu-presentation": R == null ? void 0 : R.presentation,
        className: we,
        align: R ? "start" : void 0,
        sideOffset: R ? R.sideOffset : 8,
        alignOffset: R ? R.alignOffset : -4,
        collisionPadding: 8,
        style: R ? { width: R.width, zIndex: R.childZ } : void 0,
        onPointerLeave: $.pointerLeave,
        onFocusOutside: (B) => {
          const L = B.target, ke = M.current;
          if (!L || !ke) return;
          const ae = L.closest('[role="menu"], [data-radix-menu-content], [data-radix-popper-content-wrapper]');
          if (!ae) return;
          if (ke.contains(L) || ke.contains(ae)) {
            B.preventDefault();
            return;
          }
          const De = ae.getAttribute("aria-labelledby"), Ae = De ? L.ownerDocument.getElementById(De) : null;
          Ae && ke.contains(Ae) && B.preventDefault();
        },
        children: /* @__PURE__ */ A(Hr.Provider, { value: $, children: [
          R && /* Back is a NORMAL menu item (same row height/padding as every
          other row), pinned above the scrolling list with the standard
          divider beneath it. It names the immediate parent. */
          /* @__PURE__ */ f(
            "div",
            {
              "data-submenu-back": !0,
              className: "sticky -top-1 z-10 -mx-1 -mt-1 mb-1 shrink-0 border-b border-[color:var(--ui-sep)] bg-[var(--ui-menu-bg)]",
              children: /* @__PURE__ */ f(
                Zn,
                {
                  keepOpen: !0,
                  onClick: se,
                  icon: /* @__PURE__ */ f(Ys, { className: "h-3.5 w-3.5 shrink-0" }),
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
const Vn = 8, km = ({ open: n, x: e, y: t, onClose: r, children: i, containerRef: o, label: s = "Context menu", theme: l, morph: a = !0 }) => {
  const u = Ht(), c = l ? { theme: l, attrs: { "data-theme": l } } : u ? yl(void 0, u) : { theme: "light", attrs: { "data-theme": "light" } }, { theme: d } = c, h = Ze(), p = K(12, 14, h), m = S(null), g = Fr(), [v, b] = ee(!1), [k, E] = ee([]), [w, M] = ee(null), C = Ai();
  me(() => {
    if (n)
      return C.setHighlighted(-1, "keyboard"), ml(r);
  }, [n, r]);
  const z = S({ left: e, top: t });
  n && (z.current = { left: e, top: t });
  const j = oe(() => ({ left: z.current.left, top: z.current.top, width: 0, height: 0 }), []), x = Ei({
    visible: !0,
    morph: a,
    anchor: j,
    cloneOnUnmount: !0
  }), W = S(() => {
  }), F = S(() => {
  }), q = S(() => {
  });
  No(n, C, W), Qe(() => {
    if (!n || C.highlightedIndex < 0 || C.pointerDriven) return;
    const se = m.current;
    bn(
      se == null ? void 0 : se.querySelector(`[data-ei="${C.highlightedIndex}"]`),
      "nearest",
      se
    );
  }, [n, C.highlightedIndex, C.pointerDriven]), Eo(n, F), To(n, C, W, m, k.length > 0, q);
  const U = S(null), te = oe((se) => {
    var $;
    if (se) {
      se.addEventListener("keydown", W.current, { capture: !0 }), se.addEventListener("wheel", F.current, { passive: !1 });
      const D = se.ownerDocument;
      U.current = D, D.addEventListener("keydown", q.current, { capture: !0 });
    } else
      ($ = U.current) == null || $.removeEventListener("keydown", q.current, { capture: !0 }), U.current = null;
    m.current = se, b(!!se), x(se);
  }, [x]), [re, pe] = ee(null);
  return Qe(() => {
    var R;
    if (!n || !v || !m.current) return;
    const se = m.current, $ = se.offsetWidth, D = se.offsetHeight, O = g ?? null, de = O ? al(O) : { x: 0, y: 0, width: 0, height: 0 }, N = O ? cl(O.document) : { left: 0, right: 0, top: 0, bottom: 0 }, J = (R = o == null ? void 0 : o.current) == null ? void 0 : R.getBoundingClientRect(), fe = (J ? J.right : de.x + de.width) - N.right, Ee = (J ? J.bottom : de.y + de.height) - N.bottom, X = (J ? J.left : de.x) + N.left, Te = (J ? J.top : de.y) + N.top;
    let ce = Math.max(Te + Vn, z.current.top), T = Math.max(X + Vn, z.current.left);
    T + $ > fe && (T = Math.max(X + Vn, fe - $ - Vn)), ce + D > Ee && (ce = Math.max(Te + Vn, Ee - D - Vn)), pe({ left: T, top: ce });
  }, [n, v, e, t, o]), n ? /* @__PURE__ */ A(Xe.Root, { open: n, onOpenChange: (se) => {
    se || r();
  }, modal: !1, children: [
    /* @__PURE__ */ f(Xe.Trigger, { asChild: !0, children: /* @__PURE__ */ f("span", { style: { position: "fixed", inset: 0 }, "aria-hidden": "true" }) }),
    /* @__PURE__ */ f(Xe.Portal, { children: /* @__PURE__ */ f(vo.Provider, { value: d, children: /* @__PURE__ */ f(wo.Provider, { value: c.attrs, children: /* @__PURE__ */ f(So.Provider, { value: { chain: k, setChain: E, morph: a, keyboardOpened: w, setKeyboardOpened: M }, children: /* @__PURE__ */ f(Hr.Provider, { value: C, children: /* @__PURE__ */ f(
      Xe.Content,
      {
        ref: te,
        ...c.attrs,
        "aria-label": s,
        "aria-labelledby": void 0,
        "data-ui-fixed": !0,
        className: "fixed ui-menu rounded-lg shadow-xl p-1 z-[9999] min-w-[180px] max-h-[85vh] overflow-y-auto scrollbar-custom",
        style: {
          fontSize: p,
          left: (re == null ? void 0 : re.left) ?? z.current.left,
          top: (re == null ? void 0 : re.top) ?? z.current.top,
          touchAction: "manipulation"
        },
        onPointerLeave: C.pointerLeave,
        children: i
      }
    ) }) }) }) }) })
  ] }) : null;
}, Sm = ({ onClick: n, variant: e = "default", icon: t, disabled: r = !1, selected: i = !1, trailing: o, children: s }) => {
  const l = Ze(), a = { padding: `${K(8, 12, l)}px ${K(12, 16, l)}px`, fontSize: K(12, 14, l) }, u = Co(), c = S(u);
  c.current = u;
  const d = S(null), h = pl();
  me(() => {
    var v;
    const g = { label: Tl(s), activate: () => {
      r || n();
    } };
    return d.current = g, (v = c.current) == null ? void 0 : v.register(g);
  }, []);
  const p = u && d.current ? u.items.indexOf(d.current) : -1, m = !r && p >= 0 && p === u.highlightedIndex;
  return /* @__PURE__ */ A(
    Xe.Item,
    {
      "data-ei": p >= 0 ? p : void 0,
      onClick: (g) => {
        if (!r) {
          if (h.takeGhost()) {
            g.preventDefault();
            return;
          }
          n();
        }
      },
      onPointerEnter: () => {
        !r && u && p >= 0 && u.setHighlighted(p, "pointer");
      },
      onTouchStart: () => {
      },
      disabled: r,
      style: a,
      className: `w-full text-left flex items-center gap-2 rounded cursor-pointer ${r ? "opacity-40 cursor-default" : e === "danger" ? "ui-item ui-item-danger" : "ui-item"} ${i ? "ui-item-selected" : ""} ${m ? "ui-item-highlighted" : ""}`,
      children: [
        t,
        /* @__PURE__ */ f("span", { className: "flex-1 truncate", children: s }),
        o && /* @__PURE__ */ f("span", { className: "shrink-0 ml-1 flex items-center", children: o })
      ]
    }
  );
}, Cm = () => /* @__PURE__ */ f(Xe.Separator, { className: "ui-sep my-1" }), Nm = (n) => /* @__PURE__ */ f(Cu, { ...n, width: n.width || "min-w-[180px]!", contentClassName: "z-[10000]" }), Ue = 8, Rl = "[data-modal-stack]", ni = 0.94;
function ts({
  iconSize: n,
  boxSize: e,
  marginY: t,
  marginRight: r
}) {
  return /* @__PURE__ */ f(
    Pn.Close,
    {
      "data-modal-close": !0,
      "aria-label": "Close",
      title: "Close",
      style: { width: e, height: e, marginTop: t, marginBottom: t, marginRight: r },
      className: "cursor-pointer inline-flex items-center justify-center shrink-0 rounded-md text-[color:var(--ui-modal-muted)] hover:text-[color:var(--ui-modal-title)] transition-colors",
      children: /* @__PURE__ */ f(jn, { "aria-hidden": "true", style: { width: n, height: n } })
    }
  );
}
function Jn() {
  return typeof window < "u" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
function Sn(n) {
  if (!n) return { top: 0, height: 0, bottom: 0 };
  const e = n.visualViewport, t = e ? e.offsetTop : 0, r = e ? e.height : n.innerHeight;
  return { top: t, height: r, bottom: t + r };
}
function Nu(n, e, t) {
  const r = ++n.current;
  e.style.transition = "none", e.style.transformOrigin = "center", e.style.transform = `scale(${ni})`, e.getBoundingClientRect(), requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      n.current === r && (e.style.transition = `transform ${At}ms ${Rn}`, e.style.transform = "none", window.setTimeout(() => {
        n.current === r && (e.style.transition = "", e.style.transform = "", e.style.transformOrigin = "", t());
      }, At + 60));
    });
  });
}
function ns(n, e, t) {
  const r = ++n.current, i = e.getBoundingClientRect(), o = 1 - ni, s = { left: i.left + i.width * o / 2, top: i.top + i.height * o / 2, width: i.width * ni, height: i.height * ni };
  e.style.transition = `transform ${At}ms ${Rn}, opacity 170ms ease`, e.style.transformOrigin = "0 0", e.style.transform = ol(i, s), e.style.opacity = "0", window.setTimeout(() => {
    n.current === r && (e.style.visibility = "hidden", t(), requestAnimationFrame(() => {
      n.current !== r || e.isConnected || (e.style.transition = "", e.style.transform = "", e.style.transformOrigin = "", e.style.opacity = "", e.style.visibility = "");
    }));
  }, At + 60);
}
function Hi(n) {
  const e = n.parentNode;
  return e ? Array.from(e.children).filter((t) => Kt(t) && t !== n && t.matches(Rl) && (t.compareDocumentPosition(n) & Node.DOCUMENT_POSITION_FOLLOWING) !== 0).filter((t) => t.getAttribute("data-state") === "open") : [];
}
function Vr(n) {
  const e = n.parentNode;
  return e ? Array.from(e.children).filter((t) => Kt(t) && t !== n && t.matches(Rl) && (t.compareDocumentPosition(n) & Node.DOCUMENT_POSITION_PRECEDING) !== 0).filter((t) => t.getAttribute("data-state") === "open") : [];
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
  theme: h,
  surface: p,
  accent: m
}) {
  const g = Ht(), v = go(
    { mode: h, accent: m, surface: p, context: "surface" },
    g
  ), b = v.mode, k = v.surface, E = v.accent, w = S(null), M = S(null), C = S(null), z = Ze(), j = K(20, 24, z), x = K(10, 12, z), W = K(12, 14, z), F = K(14, 16, z), q = K(20, 24, z), U = K(20, 24, z), te = K(20, 24, z), re = K(14, 16, z), pe = K(16, 20, z), se = K(36, 44, z), $ = -(se - Math.round(W * 1.42)) / 2, D = -(se - Math.round(F * 1.42)) / 2, O = -(se - re) / 2, de = -(se - pe) / 2, N = K(10, 12, z), J = K(12, 14, z), fe = K(8, 10, z), Ee = K(4, 6, z), X = { padding: `${x}px ${j}px` }, Te = { fontSize: W }, ce = { padding: `${U}px ${q}px 16px ${q}px` }, T = { fontSize: F }, R = { padding: `0 ${q}px 16px` }, le = { padding: `${te}px ${q}px` }, Y = { fontSize: N, padding: `${Ee}px ${fe}px` }, [xe, Me] = ee(!1), $e = S(null), ge = oe((I) => {
    w.current = I, I && ($e.current = I), Me(I !== null);
  }, []), we = mr(), B = Fr(), L = S(B);
  L.current = B;
  const ke = S(null), ae = S(!1), [De, Ae] = ee(null), Ce = S(null), st = S(!1), Ke = S(!1), je = S(0), et = S({ w: 0, h: 0 }), Rt = S(!1), [_, Q] = ee(!1), [He, Re] = ee(!1), yt = S(0), bt = S(!1), [We, tt] = ee(!1), It = S(a);
  It.current = a;
  const ht = S(!1), nt = S(!1), Pt = () => {
    nt.current = !0, Q(!0);
  }, Ct = () => {
    nt.current = !1, Q(!1);
  };
  me(() => {
    n || (Ae(null), Rt.current = !1, st.current = !1, Re(!1));
  }, [n]), Qe(() => {
    if (n && !ae.current) {
      const I = L.current ?? (typeof window < "u" ? window : null), ue = (I == null ? void 0 : I.document) ?? (typeof document < "u" ? document : null);
      ue && ($e.current = null, ke.current = jc(ue, w.current));
    }
    ae.current = n;
  }, [n]);
  const zt = oe((I) => {
    I.preventDefault();
    const ue = ke.current;
    if (!ue) return;
    const ye = $e.current;
    ye && (ye.isConnected || (ke.current = null, Wc(ue, ye)));
  }, []);
  Qe(() => {
    if (!n || Rt.current || !xe || !w.current) return;
    Rt.current = !0;
    const I = w.current.getBoundingClientRect(), ue = L.current ?? null, ye = (ue == null ? void 0 : ue.innerWidth) ?? 0, ze = Sn(ue);
    Ae({
      left: Math.max(Ue, Math.min((ye - I.width) / 2, ye - I.width - Ue)),
      top: Math.max(ze.top + Ue, Math.min(ze.top + (ze.height - I.height) / 2, ze.bottom - I.height - Ue))
    });
  }, [n, xe]), Qe(() => {
    if (!n || !xe || !a || Jn() || !w.current) return;
    const I = w.current, ue = Hi(I), ye = ue[ue.length - 1];
    Pt(), ye ? di(yt, I, ye.getBoundingClientRect(), Ct) : Nu(yt, I, Ct);
  }, [n, xe]);
  const Ot = oe(() => {
    if (!c || bt.current) return;
    const I = w.current, ue = !!I && Hi(I).length > 0;
    if (!I || !a || Jn() || ue) {
      e();
      return;
    }
    bt.current = !0, tt(!0), ht.current = !0, Pt(), ns(yt, I, () => {
      bt.current = !1, tt(!1), Ct(), e();
    });
  }, [a, e, c]), pt = oe(() => {
    const I = w.current;
    if (!I || ht.current || !It.current || Jn() || Hi(I).length > 0) return;
    const ue = I.ownerDocument, ye = I.cloneNode(!0);
    ye.removeAttribute("data-modal-stack"), ye.removeAttribute("data-state"), ye.removeAttribute("role"), ye.removeAttribute("data-aria-hidden"), ye.removeAttribute("tabindex"), ye.setAttribute("aria-hidden", "true"), ye.style.pointerEvents = "none", ue.body.appendChild(ye), ns({ current: 0 }, ye, () => {
      ye.isConnected && ye.remove();
    });
  }, []);
  Qe(() => () => pt(), [pt]);
  const P = S(n);
  Qe(() => {
    const I = P.current;
    P.current = n, I && !n && pt();
  }, [n, xe, pt]), me(() => {
    if (!n || !xe || !a || !w.current) return;
    const I = w.current, ue = I.parentNode;
    if (!ue) return;
    let ye = 0, ze = null, Ne = !1;
    const Oe = () => {
      ye = 0;
      const Be = Vr(I);
      if (Be.length > 0)
        I.style.opacity = "", I.style.pointerEvents = "", ze = Be[Be.length - 1].getBoundingClientRect(), Ne = !0, ye = requestAnimationFrame(Oe);
      else if (Ne) {
        Ne = !1, ze && !Jn() && (Pt(), di(yt, I, ze, Ct)), ze = null;
        const mt = L.current ?? null;
        mt == null || mt.setTimeout(() => {
          !I || !I.isConnected || getComputedStyle(I).opacity !== "1" && (I.style.opacity = "1", I.style.pointerEvents = "");
        }, 240);
      }
    }, qe = new MutationObserver(() => {
      !ye && Vr(I).length > 0 && (ye = requestAnimationFrame(Oe));
    });
    return qe.observe(ue, { childList: !0 }), () => {
      qe.disconnect(), ye && cancelAnimationFrame(ye);
    };
  }, [n, xe]), me(() => {
    if (!xe || !a || Jn() || !w.current) return;
    const I = w.current;
    let ue = Math.round(I.getBoundingClientRect().height), ye = !1;
    const ze = new ResizeObserver(() => {
      if (!I.isConnected) return;
      const Ne = Math.round(I.getBoundingClientRect().height);
      if (!ye) {
        ye = !0, ue = Ne;
        return;
      }
      if (Math.abs(Ne - ue) < 1) return;
      if (Ce.current || bt.current || Vr(I).length > 0) {
        ue = Ne;
        return;
      }
      if (nt.current) return;
      const Oe = ue;
      ue = Ne, Pt();
      const qe = I.getBoundingClientRect(), Be = Sn(L.current ?? null), mt = !st.current && !Ke.current, Jt = mt ? Be.top + (Be.height - Oe) / 2 : qe.top, Ve = mt ? Be.top + (Be.height - Ne) / 2 : qe.top;
      I.style.transition = "none", I.style.height = `${Oe}px`, mt && (I.style.top = `${Jt}px`), M.current && (M.current.style.overflow = "hidden"), I.getBoundingClientRect(), requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          I.style.height === `${Oe}px` && (I.style.transition = `height ${At}ms ${Rn}${mt ? `, top ${At}ms ${Rn}` : ""}`, I.style.height = `${Ne}px`, mt && (I.style.top = `${Ve}px`), window.setTimeout(() => {
            I.style.height === `${Ne}px` && (I.style.transition = "", I.style.height = "", M.current && (M.current.style.overflow = ""), mt && Ae({ left: qe.left, top: Ve }), Ct());
          }, At + 60));
        });
      });
    });
    return ze.observe(I), () => ze.disconnect();
  }, [xe]), me(() => {
    if (!xe || !w.current || a && !Jn()) return;
    const I = w.current, ue = new ResizeObserver(() => {
      if (!I.isConnected || Ce.current || bt.current || Ke.current || Vr(I).length > 0) return;
      const ye = L.current ?? null, ze = Sn(ye), Ne = (ye == null ? void 0 : ye.innerWidth) ?? 0, Oe = I.getBoundingClientRect(), qe = Math.max(ze.top + Ue, Math.min(Oe.top, ze.bottom - Oe.height - Ue)), Be = Math.max(Ue, Math.min(Oe.left, Ne - Oe.width - Ue));
      (Math.abs(qe - Oe.top) > 0.5 || Math.abs(Be - Oe.left) > 0.5) && Ae({ left: Be, top: qe });
    });
    return ue.observe(I), () => ue.disconnect();
  }, [xe, a]);
  const Z = oe(() => {
    const I = w.current;
    if (!I) return null;
    const ue = I.getBoundingClientRect();
    return { left: ue.left, top: ue.top, width: ue.width, height: ue.height };
  }, []), ve = oe((I, ue) => {
    const ye = L.current ?? null, ze = (ye == null ? void 0 : ye.innerWidth) ?? 0, Ne = Sn(ye), Oe = Z(), qe = Oe ? Oe.width : Math.min(ze - Ue * 2, 576), Be = Oe ? Oe.height : Math.min(Ne.height - Ue * 2, 400);
    return {
      left: Math.max(Ue, Math.min(I, ze - qe - Ue)),
      top: Math.max(Ne.top + Ue, Math.min(ue, Ne.bottom - Be - Ue))
    };
  }, [Z]);
  me(() => {
    if (!n) return;
    const I = L.current ?? null, ue = (I == null ? void 0 : I.visualViewport) ?? null;
    if (!I || !ue) return;
    const ye = 120;
    Ke.current = !1, et.current = { w: I.innerWidth, h: I.innerHeight };
    let ze = 0;
    const Ne = () => {
      if (bt.current || Ce.current) return;
      const qe = (I == null ? void 0 : I.innerHeight) ?? 0, Be = (I == null ? void 0 : I.innerWidth) ?? 0, Jt = Sn(I).height < qe - ye, Ve = qe < et.current.h - ye && Be === et.current.w;
      Jt || Ve ? (Ke.current = !0, je.current && (clearTimeout(je.current), je.current = 0)) : je.current || (je.current = (I == null ? void 0 : I.setTimeout(() => {
        Ke.current = !1, je.current = 0, Re(!1);
      }, 600)) ?? 0), Re(Ke.current), !ze && (ze = requestAnimationFrame(() => {
        var qt;
        ze = 0;
        const kn = w.current;
        if (!kn) return;
        const jt = Sn(L.current ?? null), Nt = kn.getBoundingClientRect(), Ie = ((qt = L.current) == null ? void 0 : qt.innerWidth) ?? 0, Wt = (I == null ? void 0 : I.innerHeight) ?? 0, $n = jt.height < Wt - ye || Wt < et.current.h - ye && (I == null ? void 0 : I.innerWidth) === et.current.w;
        et.current = { w: (I == null ? void 0 : I.innerWidth) ?? 0, h: Wt };
        const lt = Nt.top >= jt.top + Ue && Nt.bottom <= jt.bottom - Ue, hn = () => {
          Ae({
            left: Math.max(Ue, Math.min((Ie - Nt.width) / 2, Ie - Nt.width - Ue)),
            top: Math.max(jt.top + Ue, Math.min(jt.top + (jt.height - Nt.height) / 2, jt.bottom - Nt.height - Ue))
          });
        };
        if ($n && !Ge) {
          if (st.current) {
            lt || Ae(ve(Nt.left, Nt.top));
            return;
          }
          if (lt) return;
          hn();
          return;
        }
        if (!Ke.current) {
          if (st.current) {
            lt || Ae(ve(Nt.left, Nt.top));
            return;
          }
          lt || hn();
        }
      }));
    };
    ue.addEventListener("resize", Ne), ue.addEventListener("scroll", Ne);
    const Oe = () => {
      bt.current || Ce.current || ze || (ze = requestAnimationFrame(() => {
        ze = 0;
        const qe = w.current;
        if (!qe) return;
        const Be = L.current ?? null, mt = Sn(Be), Jt = (Be == null ? void 0 : Be.innerWidth) ?? 0, Ve = qe.getBoundingClientRect();
        if (st.current) {
          Ae(ve(Ve.left, Ve.top));
          return;
        }
        Ae({
          left: Math.max(Ue, Math.min((Jt - Ve.width) / 2, Jt - Ve.width - Ue)),
          top: Math.max(mt.top + Ue, Math.min(mt.top + (mt.height - Ve.height) / 2, mt.bottom - Ve.height - Ue))
        });
      }));
    };
    return I.addEventListener("orientationchange", Oe), () => {
      ue.removeEventListener("resize", Ne), ue.removeEventListener("scroll", Ne), I.removeEventListener("orientationchange", Oe), ze && cancelAnimationFrame(ze), je.current && clearTimeout(je.current);
    };
  }, [n, ve]);
  const Fe = oe((I) => {
    if (I.target.closest("button")) return;
    st.current = !0;
    const ue = Z();
    ue && (Ae(ve(ue.left, ue.top)), Ce.current = { startX: I.clientX, startY: I.clientY, posX: ue.left, posY: ue.top }, I.target.setPointerCapture(I.pointerId));
  }, [Z, ve]), dt = oe((I) => {
    const ue = Ce.current;
    ue && (I.preventDefault(), Ae(ve(ue.posX + I.clientX - ue.startX, ue.posY + I.clientY - ue.startY)));
  }, [ve]), Et = oe(() => {
    Ce.current = null;
  }, []), vt = Ce.current !== null, Zt = oe(() => {
    st.current = !1;
    const I = L.current ?? null, ue = Sn(I), ye = (I == null ? void 0 : I.innerWidth) ?? 0, ze = w.current, Ne = ze ? ze.getBoundingClientRect() : { width: 0, height: 0 };
    Ae({
      left: Math.max(Ue, Math.min((ye - Ne.width) / 2, ye - Ne.width - Ue)),
      top: Math.max(ue.top + Ue, Math.min(ue.top + (ue.height - Ne.height) / 2, ue.bottom - Ne.height - Ue))
    });
  }, []), $t = S(0), en = oe(() => {
    const I = Date.now();
    I - $t.current < 300 ? ($t.current = 0, Zt()) : $t.current = I;
  }, [Zt]), Ft = De !== null, fn = Ft ? "" : "left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2", xn = `${i ? `${i} w-full` : "max-w-xl w-full"}`, wn = {
    ...Ft ? { left: De.left, top: De.top } : {},
    width: `min(100%, calc(100dvw - ${Ue * 2}px))`,
    /* Keyboard up: drop the max-height clamp entirely so the modal can exit
       the visible viewport at its natural size instead of being compressed. */
    ...He ? {} : { maxHeight: `calc(100dvh - ${Ue * 2}px)` }
  }, _e = oe((I) => {
    if (I.key !== "Enter" || I.shiftKey || I.metaKey || I.ctrlKey || I.altKey) return;
    const ue = I.target, ye = C.current;
    if (!(!!ue.closest("[data-modal-close]") || !!ye && ye.contains(ue) && !!ue.closest('button, a, [role="button"]')) && ue.closest('input, textarea, select, button, a, [contenteditable], [role="button"], [role="menuitem"], [role="option"], [role="radio"], [role="checkbox"]') || document.querySelector('[data-radix-menu-content][data-state="open"], [data-radix-popper-content-wrapper][data-state="open"]') || !ye) return;
    const Ne = Array.from(ye.querySelectorAll("button[data-modal-confirm]")), Oe = Ne.length > 0 ? Ne : Array.from(ye.querySelectorAll("button")), qe = Oe[Oe.length - 1];
    !qe || qe.disabled || (I.preventDefault(), qe.click());
  }, []);
  return /* @__PURE__ */ f(yo, { theme: v, children: /* @__PURE__ */ f(Pn.Root, { open: n, onOpenChange: (I) => {
    I || Ot();
  }, children: /* @__PURE__ */ A(Pn.Portal, { container: we ?? void 0, children: [
    /* @__PURE__ */ f(
      Pn.Overlay,
      {
        className: `ui-modal-overlay fixed inset-0 z-[9999]${We ? " ui-modal-overlay-closing" : ""}`,
        style: { touchAction: "manipulation" },
        onTouchEnd: (I) => {
          document.querySelector('[data-radix-menu-content][data-state="open"], [data-radix-popper-content-wrapper][data-state="open"]') || (I.preventDefault(), d && Ot());
        }
      }
    ),
    /* @__PURE__ */ A(
      Pn.Content,
      {
        ref: ge,
        onCloseAutoFocus: zt,
        onKeyDown: _e,
        onInteractOutside: (I) => {
          d || I.preventDefault();
        },
        "data-modal-stack": !0,
        "data-mode": b,
        "data-accent": E,
        "data-surface": k,
        className: `ui-modal fixed z-[10000] bg-[var(--ui-modal-bg)] border border-[color:var(--ui-modal-border)] rounded-lg shadow-xl overflow-hidden flex flex-col focus:outline-none ${fn} ${xn}`,
        style: { touchAction: "manipulation", colorScheme: b, ...Object.keys(wn).length > 0 ? wn : {} },
        children: [
          u ? /* @__PURE__ */ A(
            "div",
            {
              style: ce,
              className: `flex items-center justify-between ${vt ? "cursor-grabbing" : "cursor-grab"}`,
              "data-testid": "modal-header",
              onPointerDown: (I) => {
                _ || Fe(I);
              },
              onPointerMove: dt,
              onPointerUp: Et,
              onClick: en,
              children: [
                /* @__PURE__ */ f(Pn.Title, { style: T, className: "font-bold text-[color:var(--ui-modal-title)] truncate", children: t }),
                c && /* @__PURE__ */ f(
                  ts,
                  {
                    iconSize: pe,
                    boxSize: se,
                    marginY: D,
                    marginRight: de
                  }
                )
              ]
            }
          ) : /* @__PURE__ */ A(
            "div",
            {
              style: X,
              className: `ui-modal-header flex items-center justify-between border-b border-[color:var(--ui-modal-header-border)] shrink-0 bg-[var(--ui-modal-header-bg)] ${vt ? "cursor-grabbing" : "cursor-grab"}`,
              "data-testid": "modal-header",
              onPointerDown: (I) => {
                _ || Fe(I);
              },
              onPointerMove: dt,
              onPointerUp: Et,
              onClick: en,
              children: [
                /* @__PURE__ */ A("div", { className: "flex items-center gap-2 min-w-0", children: [
                  r && /* @__PURE__ */ f("span", { className: "text-[color:var(--ui-modal-icon)] shrink-0", children: r }),
                  /* @__PURE__ */ f(Pn.Title, { style: Te, className: "font-bold text-[color:var(--ui-modal-title)] truncate", children: t })
                ] }),
                /* @__PURE__ */ A("div", { className: "flex items-center gap-2", children: [
                  l && /* @__PURE__ */ A("button", { onClick: l, style: Y, className: "cursor-pointer flex items-center gap-1 text-[color:var(--ui-modal-muted)] hover:text-[color:var(--ui-modal-muted-hover)] transition-colors bg-[var(--ui-modal-control-bg)] hover:bg-[var(--ui-modal-control-hover-bg)] rounded shrink-0", children: [
                    /* @__PURE__ */ f(Rr, { style: { width: J, height: J } }),
                    "Reset"
                  ] }),
                  c && /* @__PURE__ */ f(
                    ts,
                    {
                      iconSize: re,
                      boxSize: se,
                      marginY: $,
                      marginRight: O
                    }
                  )
                ] })
              ]
            }
          ),
          /* @__PURE__ */ f("div", { ref: M, "data-testid": "modal-body", style: u ? R : void 0, className: "overflow-y-auto flex-1 bg-[var(--ui-modal-body-bg)] text-[color:var(--ui-modal-body-text)]", children: s }),
          o && /* @__PURE__ */ f("div", { ref: C, style: u ? le : void 0, className: u ? "" : "shrink-0", children: u ? /* @__PURE__ */ f("div", { className: "flex items-center justify-end gap-2", children: o }) : o })
        ]
      }
    )
  ] }) }) });
}
function Tu({ children: n }) {
  const e = Ze(), t = K(20, 24, e), r = K(8, 12, e);
  return /* @__PURE__ */ f("div", { className: "flex items-center justify-end gap-3 border-t border-[color:var(--ui-modal-border)] bg-[var(--ui-modal-footer-bg)]", style: { padding: `${r}px ${t}px` }, children: n });
}
const Eu = "inline-flex items-center gap-2 rounded-lg text-xs transition cursor-pointer select-none whitespace-nowrap active:shadow-[inset_0_0_0_2px_var(--ui-panel-bg)]", Mu = {
  zinc: "bg-[var(--ui-btn-solid-bg)] text-[color:var(--ui-btn-solid-text)] font-semibold border border-[color:var(--ui-btn-solid-border)] hover:bg-[var(--ui-btn-solid-hover-bg)] hover:border-[color:var(--ui-btn-solid-hover-border)] disabled:opacity-40 disabled:cursor-not-allowed",
  accent: "bg-[var(--ui-accent-solid)] text-[color:var(--ui-accent-action-text)] font-semibold border border-transparent hover:bg-[var(--ui-accent-solid-hover)] disabled:opacity-40 disabled:cursor-not-allowed",
  danger: "bg-[var(--ui-danger-solid)] text-white font-semibold border border-[color:var(--ui-danger-solid)] hover:bg-[var(--ui-danger-solid-hover)] disabled:opacity-40 disabled:cursor-not-allowed"
}, Au = {
  /* Transparent border on every variant — auto-height buttons add the border
     to their height, so the bordered hero would otherwise be 2px taller. */
  ghost: "border border-transparent text-[color:var(--ui-text-muted)] font-medium hover:bg-[var(--ui-footer-ghost-hover-bg)] hover:text-[color:var(--ui-text-strong)] disabled:opacity-50",
  danger: "border border-transparent text-[color:var(--ui-danger-text)] font-medium hover:bg-[var(--ui-danger-hover-bg)] hover:text-[color:var(--ui-danger-hover-text)] disabled:opacity-50",
  "danger-solid": "border border-transparent bg-[var(--ui-danger-solid)] text-white font-semibold hover:bg-[var(--ui-danger-solid-hover)] disabled:opacity-40 disabled:cursor-not-allowed"
};
function Sr({
  variant: n = "hero",
  tone: e = "zinc",
  className: t = "",
  type: r = "button",
  ...i
}) {
  const o = En({ px: 24, py: 8, fs: 12 }, { px: 28, py: 10, fs: 14 });
  return /* @__PURE__ */ f(
    "button",
    {
      type: r,
      style: o,
      className: `${Eu} ${n === "hero" ? Mu[e] : Au[n]} ${t}`,
      ...i
    }
  );
}
function Fn(n = "md") {
  const e = Ge && tl() > 0;
  return n === "sm" ? `${e ? "px-3 py-2 text-sm" : "px-2 py-1.5 text-xs"} ui-input` : `${e ? "px-4 py-3 text-sm" : "px-3 py-1.5 text-xs"} ui-input`;
}
function $l(n = "md") {
  return n === "sm" ? En({ px: 8, py: 6, fs: 12 }, { px: 12, py: 8, fs: 14 }) : En({ px: 10, py: 5, fs: 12 }, { px: 14, py: 9, fs: 14 });
}
const Dl = dn(null);
function Tm() {
  const n = un(Dl);
  if (!n) throw new Error("useDialog must be used within DialogProvider");
  return n;
}
function Em({ children: n, theme: e, accent: t, surface: r }) {
  const [i, o] = ee(null), [s, l] = ee(!1), a = S(null), u = Ze(), c = K(16, 20, u), d = K(12, 14, u), h = $l(), p = S(i);
  p.current = i;
  const m = oe(() => {
    const M = p.current;
    M && (M.kind === "confirm" ? M.resolve(!1) : M.kind === "prompt" ? M.resolve(null) : M.resolve());
  }, []), g = oe((M) => {
    if (M.suppressKey) {
      const C = localStorage.getItem(M.suppressKey);
      if (C && Date.now() < parseInt(C, 10))
        return Promise.resolve(!0);
    }
    return new Promise((C) => {
      m(), l(!1), o({ kind: "confirm", options: M, resolve: C });
    });
  }, [m]), v = oe((M) => new Promise((C) => {
    m(), o({ kind: "prompt", options: M, resolve: C });
  }), [m]), b = oe((M) => new Promise((C) => {
    m(), o({ kind: "alert", options: M, resolve: C });
  }), [m]);
  me(() => {
    if (i) {
      const M = setTimeout(() => {
        var C;
        return (C = a.current) == null ? void 0 : C.focus();
      }, 50);
      return () => clearTimeout(M);
    }
  }, [i]);
  const k = oe(() => {
    var M, C;
    if (i) {
      if (i.kind === "confirm") {
        const z = i.options;
        z.suppressKey && s && localStorage.setItem(z.suppressKey, String(Date.now() + 864e5)), i.resolve(!0);
      } else i.kind === "prompt" ? i.resolve(((C = (M = a.current) == null ? void 0 : M.value) == null ? void 0 : C.trim()) || null) : i.resolve();
      o(null);
    }
  }, [i, s]), E = i !== null;
  me(() => {
    if (!E) return;
    const M = (C) => {
      C.key !== "Enter" || C.shiftKey || C.metaKey || C.ctrlKey || C.altKey || (C.preventDefault(), C.stopImmediatePropagation(), !sn(C) && k());
    };
    return document.addEventListener("keydown", M, !0), () => document.removeEventListener("keydown", M, !0);
  }, [E, k]);
  const w = oe(() => {
    i && (i.kind === "confirm" ? i.resolve(!1) : i.kind === "prompt" ? i.resolve(null) : i.resolve(), o(null));
  }, [i]);
  return /* @__PURE__ */ A(Dl.Provider, { value: { confirm: g, prompt: v, alert: b }, children: [
    n,
    E && /* @__PURE__ */ f(
      Il,
      {
        open: !0,
        onClose: w,
        closable: (i == null ? void 0 : i.kind) !== "alert",
        dismissOnBackdrop: (i == null ? void 0 : i.kind) !== "alert",
        title: (i == null ? void 0 : i.options.title) ?? "",
        width: "max-w-sm",
        flat: !0,
        footer: i && /* @__PURE__ */ A(ot, { children: [
          i.kind !== "alert" && /* @__PURE__ */ f(Sr, { variant: "ghost", onClick: w, children: "Cancel" }),
          i.kind === "alert" ? /* @__PURE__ */ f(Sr, { onClick: k, children: "OK" }) : i.kind === "confirm" ? /* @__PURE__ */ f(
            Sr,
            {
              "data-modal-confirm": !0,
              variant: i.options.danger ? "danger-solid" : "hero",
              onClick: k,
              children: "Confirm"
            }
          ) : /* @__PURE__ */ f(Sr, { "data-modal-confirm": !0, onClick: k, children: "Save" })
        ] }),
        children: /* @__PURE__ */ A("div", { className: "flex flex-col", style: { gap: c }, children: [
          (i == null ? void 0 : i.options.message) && /* @__PURE__ */ f("p", { style: { fontSize: d }, className: "text-[color:var(--ui-text-muted)] leading-relaxed", children: i.options.message }),
          (i == null ? void 0 : i.kind) === "confirm" && i.options.suppressKey && /* @__PURE__ */ f(
            kl,
            {
              block: !0,
              checked: s,
              onChange: l,
              tone: "danger",
              label: "Don't ask again (24 hours)"
            }
          ),
          (i == null ? void 0 : i.kind) === "prompt" && /* @__PURE__ */ f(
            "input",
            {
              ref: a,
              type: "text",
              defaultValue: i.options.defaultValue || "",
              placeholder: i.options.placeholder,
              style: h,
              className: "w-full ui-input"
            }
          )
        ] })
      }
    )
  ] });
}
const Ru = 500, Iu = 250, $u = 5, Yt = 88, rs = 4;
function Du(n, e) {
  const t = n.querySelectorAll("circle")[1], r = 2 * Math.PI * 40;
  t.style.strokeDasharray = String(r), t.style.strokeDashoffset = String(r);
  const i = performance.now(), o = (s) => {
    const l = s - i, a = Math.min(l / e, 1);
    t.style.strokeDashoffset = String(r * (1 - a)), a < 1 && requestAnimationFrame(o);
  };
  requestAnimationFrame(o);
}
function Lu({ x: n, y: e, ms: t }) {
  const r = S(null), i = mr();
  return me(() => {
    r.current && Du(r.current, t);
  }, [t]), Ni(
    /* @__PURE__ */ f(
      "div",
      {
        style: {
          position: "fixed",
          left: n - Yt / 2,
          top: e - Yt / 2,
          width: Yt,
          height: Yt,
          zIndex: 99999,
          pointerEvents: "none"
        },
        children: /* @__PURE__ */ A("svg", { ref: r, width: Yt, height: Yt, viewBox: `0 0 ${Yt} ${Yt}`, children: [
          /* @__PURE__ */ f(
            "circle",
            {
              cx: Yt / 2,
              cy: Yt / 2,
              r: 40,
              fill: "none",
              stroke: "rgba(0,0,0,0.45)",
              strokeWidth: rs + 2,
              strokeLinecap: "round"
            }
          ),
          /* @__PURE__ */ f(
            "circle",
            {
              cx: Yt / 2,
              cy: Yt / 2,
              r: 40,
              fill: "none",
              stroke: "rgba(255,255,255,0.85)",
              strokeWidth: rs,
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
function Mm() {
  return { "data-no-longpress": "true" };
}
function Pu(n) {
  const e = n.tagName;
  return !!(e === "INPUT" || e === "TEXTAREA" || e === "SELECT" || e === "BUTTON" || n.isContentEditable || n.closest("[data-no-longpress]") || n.closest("button, input, select, textarea"));
}
function Am({
  children: n,
  showRing: e = !0,
  longPressMs: t = Ru,
  targetSelector: r = "[data-context-menu]",
  shouldStartLongPress: i,
  onLongPress: o
}) {
  const [s, l] = ee(null), a = fo(), u = S(null), c = S(null), d = S({ x: 0, y: 0, target: null }), h = S(!1), p = Math.min(Iu, t * 0.5), m = S(i);
  m.current = i;
  const g = S(o);
  return g.current = o, me(() => {
    if (!Ge || !a) return;
    const v = (w) => {
      if (!Xi(w.pointerType) || w.button !== 0) return;
      const M = w.target;
      if (!M.closest(r) || (m.current ? !m.current(M) : Pu(M))) return;
      const C = w.clientX, z = w.clientY;
      d.current = { x: C, y: z, target: w.target }, h.current = !0, e && (c.current = setTimeout(() => l({ x: C, y: z }), p)), u.current = setTimeout(() => {
        if (!h.current) return;
        c.current && (clearTimeout(c.current), c.current = null), l(null);
        const j = d.current.target;
        if (!j) return;
        const x = g.current;
        if (x) {
          x(j, C, z);
          return;
        }
        const W = new MouseEvent("contextmenu", {
          bubbles: !0,
          cancelable: !0,
          clientX: C,
          clientY: z,
          button: 2,
          view: window
        });
        j.dispatchEvent(W);
      }, t);
    }, b = (w) => {
      if (!h.current || u.current === null) return;
      const M = w.clientX - d.current.x, C = w.clientY - d.current.y;
      Math.sqrt(M * M + C * C) > $u && (clearTimeout(u.current), u.current = null, c.current && (clearTimeout(c.current), c.current = null), h.current = !1, l(null));
    }, k = () => {
      u.current !== null && (clearTimeout(u.current), u.current = null), c.current !== null && (clearTimeout(c.current), c.current = null), h.current = !1, l(null);
    }, E = (w) => {
      Xi(w.pointerType) && (u.current !== null && (clearTimeout(u.current), u.current = null), c.current !== null && (clearTimeout(c.current), c.current = null), h.current = !1, l(null));
    };
    return a == null || a.addEventListener("pointerdown", v), a.addEventListener("pointermove", b), a.addEventListener("pointerup", k), a.addEventListener("pointercancel", k), a.addEventListener("pointerleave", E), () => {
      a.removeEventListener("pointerdown", v), a.removeEventListener("pointermove", b), a.removeEventListener("pointerup", k), a == null || a.removeEventListener("pointercancel", k), a == null || a.removeEventListener("pointerleave", E), u.current !== null && clearTimeout(u.current), c.current !== null && clearTimeout(c.current);
    };
  }, [e, t, p, r]), /* @__PURE__ */ A(ot, { children: [
    n,
    e && s && /* @__PURE__ */ f(Lu, { x: s.x, y: s.y, ms: t - p })
  ] });
}
function Rm() {
  const n = Yc();
  return Jc ? n === null || Xi(n) : !1;
}
const zu = {
  border: "1px solid #d4d4d8",
  background: "rgba(255,255,255,0.94)",
  color: "#52525b",
  boxShadow: "0 2px 8px rgba(0,0,0,0.14)"
}, Ou = {
  border: "2px solid #2563eb",
  background: "#2563eb",
  color: "#fff",
  boxShadow: "0 4px 16px rgba(37,99,235,0.4)"
}, Fu = {
  border: "1px solid #f59e0b",
  background: "rgba(255, 251, 235, 0.94)",
  color: "#b45309",
  boxShadow: "0 2px 8px rgba(0,0,0,0.14)"
};
function Im({
  active: n = !1,
  warn: e = !1,
  style: t,
  className: r = "",
  type: i = "button",
  children: o,
  ...s
}) {
  return /* @__PURE__ */ f(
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
        ...e ? Fu : n ? Ou : zu,
        ...t
      },
      ...s,
      children: o
    }
  );
}
const ar = 1900, cr = 2100;
function hi(n, e) {
  return new Date(n, e + 1, 0).getDate();
}
function Cn(n, e, t) {
  return `${n}-${String(e + 1).padStart(2, "0")}-${String(t).padStart(2, "0")}`;
}
function Tr(n) {
  const e = /^(\d{4})-(\d{2})-(\d{2})$/.exec(n);
  if (!e) return null;
  const t = Number(e[1]), r = Number(e[2]) - 1, i = Number(e[3]);
  return r < 0 || r > 11 || i < 1 || i > hi(t, r) ? null : { year: t, month: r, day: i };
}
function Ll(n, e, t) {
  const r = n * 12 + e + t;
  let i = Math.floor(r / 12), o = (r % 12 + 12) % 12;
  return i < ar && (i = ar, o = 0), i > cr && (i = cr, o = 11), { year: i, month: o };
}
function Yn(n, e) {
  const t = new Date(n.year, n.month, n.day + e), r = { year: t.getFullYear(), month: t.getMonth(), day: t.getDate() };
  return r.year < ar || r.year > cr ? null : r;
}
function is(n, e) {
  const t = Ll(n.year, n.month, e);
  if (t.year < ar || t.year > cr) return null;
  const r = Math.min(n.day, hi(t.year, t.month));
  return { year: t.year, month: t.month, day: r };
}
function Bu(n) {
  return n === "ArrowLeft" || n === "ArrowRight" || n === "ArrowUp" || n === "ArrowDown" || n === "Home" || n === "End" || n === "PageUp" || n === "PageDown";
}
function Hu(n, e, t = {}) {
  const r = Tr(n);
  if (!r) return n;
  let i = r;
  switch (e) {
    case "ArrowLeft":
      i = Yn(r, -1);
      break;
    case "ArrowRight":
      i = Yn(r, 1);
      break;
    case "ArrowUp":
      i = Yn(r, -7);
      break;
    case "ArrowDown":
      i = Yn(r, 7);
      break;
    case "Home":
      i = Yn(r, -new Date(r.year, r.month, r.day).getDay());
      break;
    case "End":
      i = Yn(r, 6 - new Date(r.year, r.month, r.day).getDay());
      break;
    case "PageUp":
      i = is(r, t.shiftKey ? -12 : -1);
      break;
    case "PageDown":
      i = is(r, t.shiftKey ? 12 : 1);
      break;
  }
  return i ? Cn(i.year, i.month, i.day) : n;
}
const _u = {
  weekday: "long",
  year: "numeric",
  month: "long",
  day: "numeric"
};
function Pl(n, e, t, r) {
  return new Date(n, e, t).toLocaleDateString(r, _u);
}
function Ku(n, e) {
  const t = Tr(n);
  return t ? Pl(t.year, t.month, t.day, e) : n;
}
function kr(n, e, t) {
  return new Date(n, e, 1).toLocaleDateString(t, { month: "long", year: "numeric" });
}
function ju(n) {
  try {
    return new Intl.RelativeTimeFormat(n, { numeric: "auto" }).format(0, "day");
  } catch {
    return "today";
  }
}
function Wu(n, e, t, r = {}) {
  const i = Pl(n, e, t, r.locale);
  return r.today ? `${i}, ${ju(r.locale)}` : i;
}
const qu = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"], Vu = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
function $m({ selected: n, onChange: e, theme: t, showChips: r = !0, className: i = "", initialView: o }) {
  const s = Ht(), l = t ?? (s == null ? void 0 : s.mode) ?? "light", a = /* @__PURE__ */ new Date(), u = (() => {
    if (!o) return a;
    const _ = /* @__PURE__ */ new Date(o + "T00:00:00");
    return isNaN(_.getTime()) ? a : _;
  })(), c = Cn(a.getFullYear(), a.getMonth(), a.getDate()), [d, h] = ee(u.getFullYear()), [p, m] = ee(u.getMonth()), [g, v] = ee("days"), [b, k] = ee(null), [E, w] = ee(() => Cn(u.getFullYear(), u.getMonth(), u.getDate())), M = S(/* @__PURE__ */ new Map()), C = S(/* @__PURE__ */ new Map()), z = S(/* @__PURE__ */ new Map()), j = S(null), x = S(null), W = S(null), F = Ye(() => new Set(n), [n]), q = (_) => {
    F.has(_) ? e(n.filter((Q) => Q !== _)) : e([...n, _]);
  }, U = (_) => {
    const Q = n.indexOf(_);
    W.current = { index: Math.max(Q, 0), removedKey: _ }, q(_);
  }, te = Ye(() => {
    const _ = hi(d, p), Q = new Date(d, p, 1).getDay(), He = [];
    for (let Re = 0; Re < Q; Re++) He.push({ key: `pad-${Re}`, day: 0, empty: !0 });
    for (let Re = 1; Re <= _; Re++) He.push({ key: Cn(d, p, Re), day: Re, empty: !1 });
    return He;
  }, [d, p]), re = `${d}-${String(p + 1).padStart(2, "0")}-`, pe = (_) => _.startsWith(re), se = n.find(pe), $ = pe(E) ? E : pe(c) ? c : se ?? Cn(d, p, 1), D = (_) => {
    const Q = M.current.get(_);
    return Q ? (Q.focus(), !0) : !1;
  };
  me(() => {
    if (g !== "days") return;
    const _ = j.current;
    if (!_) return;
    const Q = M.current.get(_);
    Q && (j.current = null, Q.focus());
  }, [g, d, p, te]), me(() => {
    if (g !== "months") return;
    const _ = x.current;
    if (_ == null) return;
    const Q = C.current.get(_);
    Q && (x.current = null, Q.focus());
  }, [g, d, p]), me(() => {
    const _ = W.current;
    if (!_ || n.includes(_.removedKey)) return;
    W.current = null;
    const Q = n[Math.min(_.index, n.length - 1)], He = Q != null ? z.current.get(Q) : void 0;
    if (He) {
      He.focus();
      return;
    }
    if (g === "days") {
      const Re = pe(_.removedKey) ? _.removedKey : $;
      Re !== E && w(Re);
      const yt = M.current.get(Re);
      yt && yt.focus();
    } else {
      const Re = C.current.get(p);
      Re && Re.focus();
    }
  }, [n, g, d, p, E, $]);
  const O = (_) => h((Q) => Math.max(ar, Math.min(cr, Q + _))), de = (_) => {
    const Q = Ll(d, p, _);
    if (Q.year === d && Q.month === p) return;
    const He = Tr($), Re = Math.min((He == null ? void 0 : He.day) ?? 1, hi(Q.year, Q.month));
    h(Q.year), m(Q.month), w(Cn(Q.year, Q.month, Re));
  }, N = () => {
    if (b === null) return;
    const _ = parseInt(b, 10);
    !isNaN(_) && _ >= ar && _ <= cr && h(_), k(null);
  }, J = () => {
    x.current = p, v("months");
  }, fe = (_) => {
    m(_), v("days");
    const Q = `${d}-${String(_ + 1).padStart(2, "0")}-`;
    let Re = n.find((yt) => yt.startsWith(Q)) ?? (d === a.getFullYear() && _ === a.getMonth() ? c : Cn(d, _, 1));
    Tr(Re) || (Re = Cn(d, _, 1)), w(Re), j.current = Re;
  }, Ee = () => {
    h(a.getFullYear()), m(a.getMonth()), v("days"), w(c), j.current = c;
  }, X = (_) => {
    const Q = Tr(_);
    Q && (w(_), Q.year !== d || Q.month !== p ? (j.current = _, h(Q.year), m(Q.month)) : D(_));
  }, Te = (_, Q) => {
    if (_.altKey || _.ctrlKey || _.metaKey || !Bu(_.key)) return;
    _.preventDefault();
    const He = Hu(Q, _.key, { shiftKey: _.shiftKey });
    He !== Q && X(He);
  }, ce = (_) => n.some((Q) => Q.startsWith(`${d}-${String(_ + 1).padStart(2, "0")}`)), T = Ze(), R = K(4, 8, T), le = K(16, 20, T), Y = K(10, 11, T), xe = K(6, 8, T), Me = K(12, 14, T), $e = K(6, 10, T), ge = K(12, 14, T), we = K(8, 12, T), B = K(10, 12, T), L = K(6, 10, T), ke = K(2, 6, T), ae = K(64, 80, T), De = { padding: R }, Ae = { width: le, height: le }, Ce = { fontSize: Y, paddingTop: xe, paddingBottom: xe }, st = { fontSize: Me, paddingTop: $e, paddingBottom: $e }, Ke = { fontSize: ge, paddingTop: we, paddingBottom: we }, je = { fontSize: B, padding: `${ke}px ${L}px` }, et = "bg-[var(--ui-date-selected-bg)] text-[color:var(--ui-date-selected-text)] hover:bg-[var(--ui-date-selected-hover-bg)]", Rt = "text-[color:var(--ui-text)] hover:bg-[var(--ui-card-hover)]";
  return /* @__PURE__ */ A("div", { "data-mode": l, "data-accent": s == null ? void 0 : s.accent, "data-surface": s == null ? void 0 : s.surface, className: `border rounded-lg overflow-hidden w-full border-[color:var(--ui-border-strong)] bg-[var(--ui-date-body-bg)] text-[color:var(--ui-text)] ${i}`, children: [
    /* @__PURE__ */ A("div", { className: "flex items-center justify-between px-3 py-2 border-b bg-[var(--ui-date-header-bg)] text-[color:var(--ui-date-header-text)] border-[color:var(--ui-border)]", children: [
      /* @__PURE__ */ f(
        "button",
        {
          type: "button",
          onClick: () => g === "months" ? O(-1) : de(-1),
          style: De,
          className: "rounded transition-colors text-[color:var(--ui-date-header-muted)] hover:bg-[var(--ui-date-header-hover)] hover:text-[color:var(--ui-date-header-text)]",
          "aria-label": g === "months" ? "Previous year" : "Previous month",
          children: /* @__PURE__ */ f(Ys, { style: Ae })
        }
      ),
      g === "days" ? /* @__PURE__ */ f(
        "button",
        {
          type: "button",
          onClick: J,
          "aria-label": `${kr(d, p)} — select year and month`,
          className: "text-sm font-semibold rounded px-2 py-0.5 transition-colors text-[color:var(--ui-date-header-text)] hover:bg-[var(--ui-date-header-hover)]",
          children: kr(d, p)
        }
      ) : /* @__PURE__ */ f(
        "input",
        {
          type: "text",
          inputMode: "numeric",
          "aria-label": "Year",
          value: b ?? String(d),
          onChange: (_) => k(_.target.value.replace(/\D/g, "").slice(0, 4)),
          onFocus: (_) => _.target.select(),
          onBlur: N,
          onKeyDown: (_) => {
            _.key === "Enter" && (_.preventDefault(), N()), _.key === "Escape" && k(null);
          },
          style: { width: ae },
          className: "text-sm text-center font-semibold rounded outline-none py-0.5 bg-[var(--ui-date-header-hover)] text-[color:var(--ui-date-header-text)]"
        }
      ),
      /* @__PURE__ */ f(
        "button",
        {
          type: "button",
          onClick: () => g === "months" ? O(1) : de(1),
          style: De,
          className: "rounded transition-colors text-[color:var(--ui-date-header-muted)] hover:bg-[var(--ui-date-header-hover)] hover:text-[color:var(--ui-date-header-text)]",
          "aria-label": g === "months" ? "Next year" : "Next month",
          children: /* @__PURE__ */ f(li, { style: Ae })
        }
      )
    ] }),
    /* @__PURE__ */ f("div", { role: "status", "aria-live": "polite", "aria-atomic": "true", className: "ui-visually-hidden", children: kr(d, p) }),
    g === "months" ? /* @__PURE__ */ A("div", { children: [
      /* @__PURE__ */ f("div", { role: "group", "aria-label": "Months", className: "grid grid-cols-3 text-center", children: Vu.map((_, Q) => /* @__PURE__ */ A(
        "button",
        {
          ref: (He) => {
            He ? C.current.set(Q, He) : C.current.delete(Q);
          },
          type: "button",
          onClick: () => fe(Q),
          "aria-label": kr(d, Q),
          "aria-current": Q === p ? "true" : void 0,
          style: Ke,
          className: `relative font-medium transition-colors border-b border-[color:var(--ui-border)] ${Q === p ? et : Rt}`,
          children: [
            _,
            ce(Q) && /* @__PURE__ */ f("span", { className: `absolute bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full ${Q === p ? "bg-[var(--ui-date-selected-text)]" : "bg-[var(--ui-accent-solid)]"}` })
          ]
        },
        _
      )) }),
      /* @__PURE__ */ f("div", { className: "text-center border-t border-[color:var(--ui-border)]", children: /* @__PURE__ */ f(
        "button",
        {
          type: "button",
          onClick: Ee,
          style: { paddingTop: $e, paddingBottom: $e, fontSize: Me },
          className: "px-3 font-semibold rounded transition-colors text-[color:var(--ui-text-muted)] hover:text-[color:var(--ui-text-strong)] hover:bg-[var(--ui-card-hover)]",
          children: "Today"
        }
      ) })
    ] }) : /* @__PURE__ */ A(
      "div",
      {
        role: "group",
        "aria-label": kr(d, p),
        className: "grid grid-cols-7 text-center",
        children: [
          qu.map((_) => /* @__PURE__ */ f("div", { "aria-hidden": "true", style: Ce, className: "font-semibold uppercase tracking-wider border-b text-[color:var(--ui-text-faint)] border-[color:var(--ui-border)]", children: _ }, _)),
          te.map((_) => _.empty ? /* @__PURE__ */ f("div", {}, _.key) : /* @__PURE__ */ f(
            "button",
            {
              ref: (Q) => {
                Q ? M.current.set(_.key, Q) : M.current.delete(_.key);
              },
              type: "button",
              onClick: () => q(_.key),
              onFocus: () => w(_.key),
              onKeyDown: (Q) => Te(Q, _.key),
              tabIndex: _.key === $ ? 0 : -1,
              "aria-pressed": F.has(_.key),
              "aria-current": _.key === c ? "date" : void 0,
              "aria-label": Wu(d, p, _.day, { today: _.key === c }),
              style: st,
              className: `font-medium transition-colors border-b border-[color:var(--ui-border)] ${F.has(_.key) ? et : Rt}`,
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
      /* @__PURE__ */ f("div", { className: "flex flex-wrap gap-1", children: n.map((_) => {
        const Q = /* @__PURE__ */ new Date(_ + "T00:00:00"), He = Q.getFullYear() === a.getFullYear() ? Q.toLocaleString("default", { month: "short", day: "numeric" }) : Q.toLocaleString("default", { month: "short", day: "numeric", year: "numeric" });
        return /* @__PURE__ */ A(
          "button",
          {
            ref: (Re) => {
              Re ? z.current.set(_, Re) : z.current.delete(_);
            },
            type: "button",
            onClick: () => U(_),
            "aria-label": `Remove ${He} — ${Ku(_)}`,
            style: je,
            className: "inline-flex items-center gap-1 rounded font-medium cursor-pointer transition-colors bg-[var(--ui-date-chip-bg)] text-[color:var(--ui-date-chip-text)] hover:bg-[var(--ui-date-chip-hover-bg)]",
            children: [
              He,
              /* @__PURE__ */ f("span", { className: "leading-none text-[color:var(--ui-text-muted)]", "aria-hidden": "true", children: "×" })
            ]
          },
          _
        );
      }) })
    ] })
  ] });
}
function Dm({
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
  className: h = ""
}) {
  const p = (w) => e instanceof Set ? e.has(w) : e.includes(w), m = Ze(), g = K(12, 16, m), v = K(8, 12, m), b = K(12, 14, m), k = K(16, 20, m), E = r != null || i != null;
  return /* @__PURE__ */ A("div", { className: h, ...d ? { "data-theme": d } : {}, children: [
    E && /* @__PURE__ */ A("div", { className: "flex items-center justify-between ui-checklist-header", children: [
      r != null && /* @__PURE__ */ f("span", { className: "ui-checklist-title", children: r }),
      i != null && /* @__PURE__ */ f("button", { type: "button", disabled: u, onClick: i, className: "ui-checklist-toggleall", children: s ?? (o ? "Deselect all" : "Select all") })
    ] }),
    /* @__PURE__ */ A(
      "div",
      {
        className: `ui-checklist scrollbar-custom ${u ? "ui-checklist-disabled" : ""}`,
        style: a ? { maxHeight: a, overflowY: "auto" } : void 0,
        children: [
          n.map((w) => {
            const M = p(w.id), C = /* @__PURE__ */ f(bo, { checked: M, size: k });
            return /* @__PURE__ */ A(
              "button",
              {
                type: "button",
                disabled: u,
                onClick: () => t(w.id),
                "aria-pressed": M,
                className: `ui-checklist-item ${M ? "ui-checklist-item-checked" : ""}`,
                style: { padding: `${v}px ${g}px`, fontSize: b },
                ...w.dataProps,
                children: [
                  c === "leading" && C,
                  w.leading != null && /* @__PURE__ */ f("span", { className: "ui-checklist-leading", children: w.leading }),
                  /* @__PURE__ */ f("span", { className: "ui-checklist-label", children: w.label }),
                  w.secondary != null && /* @__PURE__ */ f("span", { className: "ui-checklist-secondary", children: w.secondary }),
                  c === "trailing" && /* @__PURE__ */ f("span", { className: "ml-auto flex shrink-0", children: C })
                ]
              },
              w.id
            );
          }),
          n.length === 0 && /* @__PURE__ */ f("div", { className: "ui-checklist-empty", children: l })
        ]
      }
    )
  ] });
}
function Lm({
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
  const h = Ze(), p = a ? 10 : K(12, 16, h), m = a ? 6 : K(8, 12, h), g = a ? 12 : K(12, 14, h), v = a ? 14 : K(16, 20, h), b = sr(), k = sr(), E = o ?? (r != null ? k : void 0);
  return /* @__PURE__ */ A("div", { className: d, ...c ? { "data-theme": c } : {}, children: [
    r != null && /* @__PURE__ */ f("div", { className: "flex items-center justify-between ui-checklist-header", children: /* @__PURE__ */ f("span", { id: k, className: "ui-checklist-title", children: r }) }),
    /* @__PURE__ */ A(
      "div",
      {
        role: "radiogroup",
        "aria-label": E ? void 0 : i,
        "aria-labelledby": E,
        className: `ui-checklist scrollbar-custom ${u ? "ui-checklist-disabled" : ""}`,
        style: l ? { maxHeight: l, overflowY: "auto" } : void 0,
        children: [
          n.map((w) => {
            const M = e === w.id;
            return /* @__PURE__ */ A(
              "label",
              {
                className: `ui-checklist-item ui-radio-item ${M ? "ui-checklist-item-checked" : ""}`,
                style: { padding: `${m}px ${p}px`, fontSize: g },
                children: [
                  /* @__PURE__ */ f(
                    "input",
                    {
                      type: "radio",
                      className: "ui-radio-input",
                      name: b,
                      value: String(w.id),
                      checked: M,
                      disabled: u,
                      onChange: () => t(w.id)
                    }
                  ),
                  /* @__PURE__ */ f("span", { className: "ui-radio-circle", style: { width: v, height: v }, "aria-hidden": !0, children: M && /* @__PURE__ */ f("span", { className: "ui-radio-dot" }) }),
                  w.leading != null && /* @__PURE__ */ f("span", { className: "ui-checklist-leading", children: w.leading }),
                  /* @__PURE__ */ f("span", { className: "ui-checklist-label", children: w.label }),
                  w.secondary != null && /* @__PURE__ */ f("span", { className: "ui-checklist-secondary", children: w.secondary })
                ]
              },
              w.id
            );
          }),
          n.length === 0 && /* @__PURE__ */ f("div", { className: "ui-checklist-empty", children: s })
        ]
      }
    )
  ] });
}
const Pm = ({
  className: n,
  children: e,
  reference: t,
  placement: r = "top",
  anchorMode: i = "visible",
  offset: o = 8
}) => {
  const s = Fr(), { refs: l, floatingStyles: a } = pc({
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
          var k;
          if (i !== "visible") return {};
          const c = (k = u.elements.floating.ownerDocument) == null ? void 0 : k.defaultView;
          if (!c) return {};
          const d = u.rects.reference, h = Math.max(d.x, 0), p = Math.max(d.y, 0), m = Math.min(d.x + d.width, c.innerWidth), g = Math.min(d.y + d.height, c.innerHeight);
          if (m <= h || g <= p) return {};
          const v = r === "left" ? m - (d.x + d.width) : r === "right" ? h - d.x : 0, b = r === "top" ? p - d.y : r === "bottom" ? g - (d.y + d.height) : 0;
          return { x: u.x + v, y: u.y + b };
        }
      },
      Qs(o),
      Zs({ padding: 8 }),
      el({ padding: 8 }),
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
          const d = u.rects.floating.width, h = u.rects.floating.height, p = Math.max(8, Math.min(u.x, c.innerWidth - d - 8)), m = Math.max(8, Math.min(u.y, c.innerHeight - h - 8));
          return { x: p, y: m };
        }
      }
    ],
    whileElementsMounted: mc
  });
  return Qe(() => {
    t && l.setReference(t);
  }, [t, l]), /* @__PURE__ */ A(ot, { children: [
    !t && /* @__PURE__ */ f("div", { ref: l.setReference, className: "ui-chrome-anchor", "aria-hidden": !0 }),
    s && Ni(
      /* @__PURE__ */ f(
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
}, Ju = 100;
let er = null;
function Yu(n) {
  er && er !== n && er(), er = n;
}
function ss(n) {
  er === n && (er = null);
}
function Uu(n, e) {
  if (!e || !it.isValidElement(n)) return {};
  const t = n.props;
  if (t["aria-label"] || t.title) return {};
  const r = t.children;
  if (typeof r == "string" ? r.trim().length > 0 : Array.isArray(r) ? r.some((s) => typeof s == "string" && s.trim().length > 0) : !1) return {};
  const o = e.split(`
`)[0].replace(/^•\s*/, "").trim().slice(0, 80);
  return o ? { "aria-label": o } : {};
}
const Gn = ({ content: n, children: e }) => {
  const t = Ht(), r = Ze(), i = K(10, 12, r), o = K(6, 6, r), s = K(10, 12, r), l = { padding: `${o}px ${i}px`, fontSize: s }, a = mr(), u = Fr(), c = sr(), [d, h] = ee(!1), [p, m] = ee({ x: 0, y: 0 }), [g, v] = ee(!1), b = S(null), k = S(null), E = S(null), w = S(!1), M = S(!1);
  me(() => {
    v(!0);
  }, []);
  const C = () => {
    if (!b.current) return;
    const pe = b.current.getBoundingClientRect();
    m({ x: pe.left + pe.width / 2, y: pe.top });
  }, z = () => {
    E.current && (clearTimeout(E.current), E.current = null);
  }, j = S(null);
  j.current || (j.current = () => {
    z(), w.current = !1, M.current = !1, h(!1), ss(j.current);
  });
  const x = j.current, W = () => {
    z(), C(), h(!0), Yu(x);
  }, F = () => {
    z(), E.current = setTimeout(() => {
      E.current = null, !w.current && !M.current && x();
    }, Ju);
  };
  me(() => () => {
    E.current && clearTimeout(E.current), ss(x);
  }, [x]), me(() => (d && u && (C(), u.addEventListener("scroll", C, !0)), () => u == null ? void 0 : u.removeEventListener("scroll", C, !0)), [d]), me(() => {
    var $;
    if (!d) return;
    const pe = (($ = b.current) == null ? void 0 : $.ownerDocument) ?? document, se = (D) => {
      var de, N;
      const O = D.target;
      O && ((de = b.current) != null && de.contains(O) || (N = k.current) != null && N.contains(O) || x());
    };
    return pe.addEventListener("pointerdown", se, !0), () => pe.removeEventListener("pointerdown", se, !0);
  }, [d, x]);
  const q = Uu(e, n), U = it.isValidElement(e) ? e.props : null, te = n && Object.keys(q).length === 0 && !(U != null && U["aria-describedby"]) ? { "aria-describedby": c } : {}, re = it.isValidElement(e) ? it.cloneElement(e, { ...q, ...te }) : e;
  return /* @__PURE__ */ A(
    "div",
    {
      ref: b,
      className: "inline-flex",
      onMouseEnter: () => {
        w.current = !0, W();
      },
      onMouseLeave: () => {
        w.current = !1, M.current = !1, F();
      },
      onFocusCapture: (pe) => {
        pe.target !== pe.currentTarget && (M.current = !0, W());
      },
      onBlurCapture: (pe) => {
        pe.relatedTarget && pe.currentTarget.contains(pe.relatedTarget) || (M.current = !1, F());
      },
      onKeyDown: (pe) => {
        pe.key !== "Escape" || pe.defaultPrevented || x();
      },
      children: [
        re,
        g && Ni(
          /* @__PURE__ */ A(
            "div",
            {
              ref: k,
              id: c,
              role: "tooltip",
              hidden: !d,
              "data-mode": t == null ? void 0 : t.mode,
              "data-accent": t == null ? void 0 : t.accent,
              className: "ui-tooltip fixed rounded shadow-xl whitespace-nowrap leading-relaxed max-w-xs border border-[color:var(--ui-tooltip-border)] bg-[var(--ui-tooltip-bg)] text-[color:var(--ui-tooltip-text)] pointer-events-none",
              style: { ...l, left: p.x, top: p.y - 4, transform: "translate(-50%, -100%)", zIndex: 99999 },
              children: [
                n.split(`
• `).map((pe, se) => /* @__PURE__ */ f("div", { className: se > 0 ? "mt-0.5 pt-0.5 border-t border-[color:var(--ui-tooltip-sep)]" : "", children: pe }, se)),
                /* @__PURE__ */ f("div", { className: "absolute top-full left-1/2 -translate-x-1/2 -mt-px border-4 border-transparent border-t-[color:var(--ui-tooltip-bg)]" })
              ]
            }
          ),
          a ?? document.body
        )
      ]
    }
  );
}, Gu = 250;
function Xu(n, e, t) {
  const [r, i] = it.useState(null), [o, s] = it.useState(!1), l = it.useRef(null), a = it.useRef(t);
  a.current = t;
  const u = it.useCallback(() => {
    var h;
    const d = (h = e.current) == null ? void 0 : h[a.current];
    d && i({ left: d.offsetLeft, width: d.offsetWidth });
  }, [e]);
  it.useLayoutEffect(() => {
    u();
  }, [t, u]), it.useLayoutEffect(() => {
    const d = n.current;
    if (!d) return;
    const h = () => {
      s(!0), l.current && clearTimeout(l.current), l.current = setTimeout(() => s(!1), Gu), u();
    }, p = new ResizeObserver(h);
    p.observe(d);
    for (const m of e.current ?? []) m && p.observe(m);
    return () => {
      p.disconnect(), l.current && (clearTimeout(l.current), l.current = null);
    };
  }, [n, e, u]);
  const c = it.useMemo(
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
function Ri() {
  const n = Ze(), e = Ge, t = e ? K(28, 40, n) : 28, r = e ? K(28, 40, n) : 28, i = e ? K(10, 14, n) : 10, o = e ? K(10, 14, n) : 10, s = e ? K(8, 10, n) : 8;
  return {
    toggle: { width: t, height: t },
    control: { height: r, padding: `0 ${i}px`, fontSize: o },
    input: { height: r, padding: `0 ${s}px`, fontSize: o }
  };
}
const zm = Ge ? "text-xs font-semibold text-[color:var(--ui-label)] uppercase tracking-wider shrink-0 w-24" : "text-[9px] font-semibold text-[color:var(--ui-label)] uppercase tracking-wider shrink-0 w-16", Qu = Ge ? "h-10 px-3.5 text-sm font-medium rounded bg-[var(--ui-btn-bg)] border border-[color:var(--ui-input-border)] text-[color:var(--ui-text)] hover:bg-[var(--ui-item-hover-bg)] disabled:opacity-30 flex items-center gap-2 transition-colors" : "h-7 px-2.5 text-[10px] font-medium rounded bg-[var(--ui-btn-bg)] border border-[color:var(--ui-input-border)] text-[color:var(--ui-text)] hover:bg-[var(--ui-item-hover-bg)] disabled:opacity-30 flex items-center gap-1.5 transition-colors", Jr = Ge ? "h-10 px-3 text-sm font-medium rounded bg-[var(--ui-btn-bg)] border border-[color:var(--ui-input-border)] text-[color:var(--ui-text-muted)] hover:bg-[var(--ui-item-hover-bg)] disabled:opacity-25 flex items-center gap-1 transition-colors" : "h-7 px-2 text-[10px] font-medium rounded bg-[var(--ui-btn-bg)] border border-[color:var(--ui-input-border)] text-[color:var(--ui-text-muted)] hover:bg-[var(--ui-item-hover-bg)] disabled:opacity-25 flex items-center gap-0.5 transition-colors", Zu = "hover:bg-[var(--ui-danger-hover-bg)] hover:text-[color:var(--ui-danger-hover-text)]", Om = Ge ? "h-10 w-10 rounded border flex items-center justify-center disabled:opacity-25 transition-colors" : "h-7 w-7 rounded border flex items-center justify-center disabled:opacity-25 transition-colors", Fm = "bg-[var(--ui-accent-selected-bg)] border-[var(--ui-border-strong)] text-[color:var(--ui-accent-selected-text)]", Bm = "bg-[var(--ui-btn-bg)] border-[color:var(--ui-input-border)] text-[color:var(--ui-text-faint)] hover:bg-[var(--ui-item-hover-bg)]", ed = Ge ? "h-10 px-2.5 text-sm bg-[var(--ui-input-bg)] border border-[color:var(--ui-input-border)] rounded text-[color:var(--ui-input-text)] placeholder:text-[color:var(--ui-text-disabled)] outline-none focus:border-[var(--ui-input-focus-border)] disabled:opacity-30" : "h-7 px-2 text-[10px] bg-[var(--ui-input-bg)] border border-[color:var(--ui-input-border)] rounded text-[color:var(--ui-input-text)] placeholder:text-[color:var(--ui-text-disabled)] outline-none focus:border-[var(--ui-input-focus-border)] disabled:opacity-30", Hm = Ge ? "w-14 h-9 bg-[var(--ui-input-bg)] border border-[color:var(--ui-input-border)] rounded text-sm text-center text-[color:var(--ui-input-text)] outline-none focus:border-[var(--ui-input-focus-border)] shrink-0 read-only:opacity-50" : "w-10 h-6 bg-[var(--ui-input-bg)] border border-[color:var(--ui-input-border)] rounded text-[11px] text-center text-[color:var(--ui-input-text)] outline-none focus:border-[var(--ui-input-focus-border)] shrink-0 read-only:opacity-50", zl = Ge ? "w-px h-7 bg-[var(--ui-sep)] mx-1" : "w-px h-5 bg-[var(--ui-sep)] mx-0.5", td = "inline-flex rounded-[var(--ui-radius-btn)] overflow-hidden border border-[var(--ui-border-strong)]", nd = Ge ? "h-10 px-3 text-sm rounded bg-[var(--ui-input-bg)] border border-[color:var(--ui-input-border)] text-[color:var(--ui-input-text)] hover:border-[var(--ui-input-focus-border)] disabled:opacity-30 disabled:pointer-events-none flex items-center justify-between gap-1" : "h-7 px-2.5 text-[10px] rounded bg-[var(--ui-input-bg)] border border-[color:var(--ui-input-border)] text-[color:var(--ui-input-text)] hover:border-[var(--ui-input-focus-border)] disabled:opacity-30 disabled:pointer-events-none flex items-center justify-between gap-1", Yr = ({ onClick: n, disabled: e, title: t, className: r = Qu, children: i }) => {
  const o = Ri();
  return /* @__PURE__ */ f(Gn, { content: t, children: /* @__PURE__ */ f("button", { onClick: n, disabled: e, "aria-label": t, style: o.control, className: `${r} ${e ? "disabled:opacity-30 disabled:pointer-events-none" : ""}`, children: i }) });
}, Ur = {
  wrap: "border-[color:var(--ui-border-strong)] bg-[var(--ui-seg-track-bg)]",
  pill: "bg-[var(--ui-seg-pill)]",
  active: "text-[color:var(--ui-accent-pill-text)]",
  idle: "text-[color:var(--ui-text-muted)] hover:text-[color:var(--ui-text-strong)] hover:bg-[var(--ui-seg-hover)]"
}, _m = ({ value: n, options: e, onChange: t, disabled: r, active: i, stretch: o, dense: s, variant: l = "chrome", theme: a, tablist: u, iconCollapse: c = !1, iconWithLabel: d = !0, ariaLabel: h }) => {
  const p = Ht(), m = a ?? nu(p), g = a === "blue" || a === "emerald" ? a : (p == null ? void 0 : p.accent) ?? "zinc", v = { "data-mode": m === "dark" ? "dark" : "light", "data-accent": g }, b = Ri(), k = Ze(), E = s && !Ge ? 24 : b.control.height, w = En({ px: 12, py: 6, fs: 12 }, { px: 16, py: 10, fs: 14 }), M = Ge ? w : { padding: "0 12px", fontSize: 12, height: s ? 20 : 24 }, C = (F) => i ? i(F) : n === F, z = it.useRef(null), j = it.useRef([]), x = Math.max(0, e.findIndex((F) => C(F.v))), W = Xu(z, j, x);
  return l === "track" ? /* @__PURE__ */ A(
    "div",
    {
      ref: z,
      role: u ? "tablist" : "group",
      "aria-label": h,
      ...v,
      className: `relative inline-flex items-center rounded-[var(--ui-radius-btn)] border p-0.5 ${Ge ? "" : s ? "h-[26px]" : "h-[30px]"} ${o ? "w-full" : ""} ${Ur.wrap}`,
      children: [
        W.style && /* @__PURE__ */ f(
          "span",
          {
            "aria-hidden": !0,
            className: `absolute rounded-[var(--ui-radius-inset)] ${Ur.pill} ${W.motionClass}`,
            style: { ...W.style, top: 2, bottom: 2 }
          }
        ),
        e.map((F, q) => {
          const U = C(F.v), te = c && !!F.icon;
          return /* @__PURE__ */ f(
            "button",
            {
              ref: (re) => {
                j.current[q] = re;
              },
              ...F.dataProps,
              type: "button",
              disabled: r,
              onClick: () => t(F.v),
              title: F.title,
              role: u ? "tab" : void 0,
              "aria-selected": u ? U : void 0,
              "aria-pressed": u ? void 0 : U,
              "aria-label": F.ariaLabel ?? (F.l ? void 0 : F.title),
              style: M,
              className: `relative z-10 inline-flex cursor-pointer select-none items-center justify-center whitespace-nowrap rounded-[var(--ui-radius-inset)] font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-30 ${te ? "group gap-0" : "gap-1.5"} ${o ? "flex-1" : ""} ${U ? Ur.active : Ur.idle}`,
              children: /* @__PURE__ */ f(
                Sl,
                {
                  icon: F.icon,
                  collapse: te,
                  iconWithLabel: d,
                  active: U,
                  gap: K(6, 8, k),
                  children: F.l
                }
              )
            },
            F.v
          );
        })
      ]
    }
  ) : (
    /* Self-scope the chrome track too (the track variant already does): a
       chrome Seg can live in a PORTAL (FloatingChrome), where the app's
       data-mode/data-accent ancestors do not exist — without these attrs the
       selected pill's accent tokens resolve to nothing. */
    /* @__PURE__ */ A("div", { ref: z, ...v, className: `relative ${td} bg-[var(--ui-seg-track-bg)]${o ? " w-full" : ""}`, children: [
      W.style && /* @__PURE__ */ f(
        "span",
        {
          "aria-hidden": !0,
          className: `absolute bg-[var(--ui-accent-pill-bg)] ${W.motionClass}`,
          style: { ...W.style, top: 0, bottom: 0 }
        }
      ),
      e.map((F, q) => {
        const U = C(F.v);
        return /* @__PURE__ */ A(
          "button",
          {
            ref: (te) => {
              j.current[q] = te;
            },
            ...F.dataProps,
            disabled: r,
            onClick: () => t(F.v),
            title: F.title,
            style: { ...b.control, height: E },
            className: `relative z-10 font-medium transition-colors disabled:opacity-30 ${o ? "flex-1" : ""} ${U ? "text-[color:var(--ui-accent-pill-text)]" : "text-[color:var(--ui-text-muted)] hover:bg-[var(--ui-accent-hover-bg)]"} ${F.v !== e[e.length - 1].v ? "border-r border-[var(--ui-border)]" : ""}`,
            children: [
              F.icon,
              F.l
            ]
          },
          F.v
        );
      })
    ] })
  );
}, Km = ({ children: n }) => /* @__PURE__ */ A("div", { className: "flex items-center gap-2 min-w-max", children: [
  /* @__PURE__ */ f("span", { className: Ge ? "text-xs font-semibold text-[color:var(--ui-label)] uppercase tracking-wider" : "text-[9px] font-semibold text-[color:var(--ui-label)] uppercase tracking-wider", children: n }),
  /* @__PURE__ */ f("div", { className: "h-px bg-[var(--ui-sep)]", style: { minWidth: 24, flex: 1 } })
] }), rd = "text-[10px] font-medium text-[color:var(--ui-label)] uppercase tracking-wider mb-1", id = "text-[10px] font-medium text-[color:var(--ui-label)] uppercase tracking-wider w-28 shrink-0", jm = ({ label: n, children: e, tall: t }) => /* @__PURE__ */ A("div", { className: t ? "flex flex-col gap-1 py-0.5" : "flex items-center gap-2 py-0.5", children: [
  n && /* @__PURE__ */ f("span", { className: t ? rd : id, children: n }),
  e
] }), Wm = ({ leading: n, trailing: e, className: t = "" }) => /* @__PURE__ */ A("div", { className: `flex flex-wrap items-center gap-1.5 px-2.5 py-1.5 rounded-md bg-[var(--ui-card-bg)] border border-[color:var(--ui-card-border)] min-w-0 ${t}`, children: [
  n,
  e && /* @__PURE__ */ f("div", { className: "ml-auto flex flex-wrap items-center justify-end gap-1", children: e })
] }), qm = ({ readOnly: n, onDuplicate: e, onRemove: t, onMove: r, compact: i }) => (
  // One unbreakable cluster: when a header's trailing wraps, the move pair and
  // the duplicate/delete pair stay together (no orphaned icons on a line).
  /* @__PURE__ */ A("div", { className: "flex items-center gap-1 shrink-0", children: [
    /* @__PURE__ */ f(Yr, { onClick: () => r(-1), disabled: n, title: "Move up", className: Jr, children: /* @__PURE__ */ f(Us, { className: "w-2.5 h-2.5" }) }),
    /* @__PURE__ */ f(Yr, { onClick: () => r(1), disabled: n, title: "Move down", className: Jr, children: /* @__PURE__ */ f(Gs, { className: "w-2.5 h-2.5" }) }),
    /* @__PURE__ */ f(Yr, { onClick: e, disabled: n, title: "Duplicate", className: Jr, children: /* @__PURE__ */ f(Js, { className: "w-2.5 h-2.5" }) }),
    /* @__PURE__ */ f("div", { className: zl }),
    /* @__PURE__ */ f(Yr, { onClick: t, disabled: n, title: "Delete", className: `${Jr} ${Zu}`, children: /* @__PURE__ */ f(si, { className: "w-2.5 h-2.5" }) })
  ] })
);
var ls = Object.defineProperty, od = (n, e) => {
  let t = {};
  for (var r in n) ls(t, r, {
    get: n[r],
    enumerable: !0
  });
  return ls(t, Symbol.toStringTag, { value: "Module" }), t;
};
function Mt(n) {
  this.content = n;
}
Mt.prototype = {
  constructor: Mt,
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
    return i == -1 ? o.push(t || n, e) : (o[i + 1] = e, t && (o[i] = t)), new Mt(o);
  },
  // :: (string) → OrderedMap
  // Return a map with the given key removed, if it existed.
  remove: function(n) {
    var e = this.find(n);
    if (e == -1) return this;
    var t = this.content.slice();
    return t.splice(e, 2), new Mt(t);
  },
  // :: (string, any) → OrderedMap
  // Add a new key to the start of the map.
  addToStart: function(n, e) {
    return new Mt([n, e].concat(this.remove(n).content));
  },
  // :: (string, any) → OrderedMap
  // Add a new key to the end of the map.
  addToEnd: function(n, e) {
    var t = this.remove(n).content.slice();
    return t.push(n, e), new Mt(t);
  },
  // :: (string, string, any) → OrderedMap
  // Add a key after the given key. If `place` is not found, the new
  // key is added to the end.
  addBefore: function(n, e, t) {
    var r = this.remove(e), i = r.content.slice(), o = r.find(n);
    return i.splice(o == -1 ? i.length : o, 0, e, t), new Mt(i);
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
    return n = Mt.from(n), n.size ? new Mt(n.content.concat(this.subtract(n).content)) : this;
  },
  // :: (union<Object, OrderedMap>) → OrderedMap
  // Create a new map by appending the keys in this map that don't
  // appear in `map` after the keys in `map`.
  append: function(n) {
    return n = Mt.from(n), n.size ? new Mt(this.subtract(n).content.concat(n.content)) : this;
  },
  // :: (union<Object, OrderedMap>) → OrderedMap
  // Create a map containing all the keys in this map that don't
  // appear in `map`.
  subtract: function(n) {
    var e = this;
    n = Mt.from(n);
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
Mt.from = function(n) {
  if (n instanceof Mt) return n;
  var e = [];
  if (n) for (var t in n) e.push(t, n[t]);
  return new Mt(e);
};
function Ol(n, e, t) {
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
      return a && a < s.length && a < l.length && Hl(s.charCodeAt(a - 1)) && Bl(s.charCodeAt(a)) && t--, t;
    }
    if (i.content.size || o.content.size) {
      let s = Ol(i.content, o.content, t + 1);
      if (s != null)
        return s;
    }
    t += i.nodeSize;
  }
}
function Fl(n, e, t, r) {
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
      let u = s.text, c = l.text, d = u.length, h = c.length;
      for (; d > 0 && h > 0 && u[d - 1] == c[h - 1]; )
        d--, h--, t--, r--;
      return d && h && d < u.length && Hl(u.charCodeAt(d - 1)) && Bl(u.charCodeAt(d)) && (t++, r++), { a: t, b: r };
    }
    if (s.content.size || l.content.size) {
      let u = Fl(s.content, l.content, t - 1, r - 1);
      if (u)
        return u;
    }
    t -= a, r -= a;
  }
}
function Bl(n) {
  return n >= 56320 && n < 57344;
}
function Hl(n) {
  return n >= 55296 && n < 56320;
}
class G {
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
    return new G(i, this.size + e.size);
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
    return new G(r, i);
  }
  /**
  @internal
  */
  cutByIndex(e, t) {
    return e == t ? G.empty : e == 0 && t == this.content.length ? this : new G(this.content.slice(e, t));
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
    return i[e] = t, new G(i, o);
  }
  /**
  Create a new fragment by prepending the given node to this
  fragment.
  */
  addToStart(e) {
    return new G([e].concat(this.content), this.size + e.nodeSize);
  }
  /**
  Create a new fragment by appending the given node to this
  fragment.
  */
  addToEnd(e) {
    return new G(this.content.concat(e), this.size + e.nodeSize);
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
    return Ol(this, e, t);
  }
  /**
  Find the first position, searching from the end, at which this
  fragment and the given fragment differ, or `null` if they are
  the same. Since this position will not be the same in both
  nodes, an object with two separate positions is returned.
  */
  findDiffEnd(e, t = this.size, r = e.size) {
    return Fl(this, e, t, r);
  }
  /**
  Find the index and inner offset corresponding to a given relative
  position in this fragment. The result object will be reused
  (overwritten) the next time the function is called. @internal
  */
  findIndex(e) {
    if (e == 0)
      return Gr(0, e);
    if (e == this.size)
      return Gr(this.content.length, e);
    if (e > this.size || e < 0)
      throw new RangeError(`Position ${e} outside of fragment (${this})`);
    for (let t = 0, r = 0; ; t++) {
      let i = this.child(t), o = r + i.nodeSize;
      if (o >= e)
        return o == e ? Gr(t + 1, o) : Gr(t, r);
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
      return G.empty;
    if (!Array.isArray(t))
      throw new RangeError("Invalid input for Fragment.fromJSON");
    return G.fromArray(t.map(e.nodeFromJSON));
  }
  /**
  Build a fragment from an array of nodes. Ensures that adjacent
  text nodes with the same marks are joined together.
  */
  static fromArray(e) {
    if (!e.length)
      return G.empty;
    let t, r = 0;
    for (let i = 0; i < e.length; i++) {
      let o = e[i];
      r += o.nodeSize, i && o.isText && e[i - 1].sameMarkup(o) ? (t || (t = e.slice(0, i)), t[t.length - 1] = o.withText(t[t.length - 1].text + o.text)) : t && t.push(o);
    }
    return new G(t || e, r);
  }
  /**
  Create a fragment from something that can be interpreted as a
  set of nodes. For `null`, it returns the empty fragment. For a
  fragment, the fragment itself. For a node or array of nodes, a
  fragment containing those nodes.
  */
  static from(e) {
    if (!e)
      return G.empty;
    if (e instanceof G)
      return e;
    if (Array.isArray(e))
      return this.fromArray(e);
    if (e.attrs)
      return new G([e], e.nodeSize);
    throw new RangeError("Can not convert " + e + " to a Fragment" + (e.nodesBetween ? " (looks like multiple versions of prosemirror-model were loaded)" : ""));
  }
}
G.empty = new G([], 0);
const _i = { index: 0, offset: 0 };
function Gr(n, e) {
  return _i.index = n, _i.offset = e, _i;
}
function pi(n, e) {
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
      if (!pi(n[r], e[r]))
        return !1;
  } else {
    for (let r in n)
      if (!(r in e) || !pi(n[r], e[r]))
        return !1;
    for (let r in e)
      if (!(r in n))
        return !1;
  }
  return !0;
}
let at = class eo {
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
    return this == e || this.type == e.type && pi(this.attrs, e.attrs);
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
      return eo.none;
    if (e instanceof eo)
      return [e];
    let t = e.slice();
    return t.sort((r, i) => r.type.rank - i.type.rank), t;
  }
};
at.none = [];
class $r extends Error {
}
class be {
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
    let r = Kl(this.content, e + this.openStart, t, this.openStart + 1, this.openEnd + 1);
    return r && new be(r, this.openStart, this.openEnd);
  }
  /**
  @internal
  */
  removeBetween(e, t) {
    return new be(_l(this.content, e + this.openStart, t + this.openStart), this.openStart, this.openEnd);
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
      return be.empty;
    let r = t.openStart || 0, i = t.openEnd || 0;
    if (typeof r != "number" || typeof i != "number")
      throw new RangeError("Invalid input for Slice.fromJSON");
    return new be(G.fromJSON(e, t.content), r, i);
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
    return new be(e, r, i);
  }
}
be.empty = new be(G.empty, 0, 0);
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
function Kl(n, e, t, r, i, o) {
  let { index: s, offset: l } = n.findIndex(e), a = n.maybeChild(s);
  if (l == e || a.isText)
    return o && r <= 0 && i <= 0 && !o.canReplace(s, s, t) ? null : n.cut(0, e).append(t).append(n.cut(e));
  let u = Kl(a.content, e - l - 1, t, s == 0 ? r - 1 : 0, s == n.childCount - 1 ? i - 1 : 0, a);
  return u && n.replaceChild(s, a.copy(u));
}
function sd(n, e, t) {
  if (t.openStart > n.depth)
    throw new $r("Inserted content deeper than insertion position");
  if (n.depth - t.openStart != e.depth - t.openEnd)
    throw new $r("Inconsistent open depths");
  return jl(n, e, t, 0);
}
function jl(n, e, t, r) {
  let i = n.index(r), o = n.node(r);
  if (i == e.index(r) && r < n.depth - t.openStart) {
    let s = jl(n, e, t, r + 1);
    return o.copy(o.content.replaceChild(i, s));
  } else if (t.content.size)
    if (!t.openStart && !t.openEnd && n.depth == r && e.depth == r) {
      let s = n.parent, l = s.content;
      return Hn(s, l.cut(0, n.parentOffset).append(t.content).append(l.cut(e.parentOffset)));
    } else {
      let { start: s, end: l } = ld(t, n);
      return Hn(o, ql(n, s, l, e, r));
    }
  else return Hn(o, mi(n, e, r));
}
function Wl(n, e) {
  if (!e.type.compatibleContent(n.type))
    throw new $r("Cannot join " + e.type.name + " onto " + n.type.name);
}
function to(n, e, t) {
  let r = n.node(t);
  return Wl(r, e.node(t)), r;
}
function Bn(n, e) {
  let t = e.length - 1;
  t >= 0 && n.isText && n.sameMarkup(e[t]) ? e[t] = n.withText(e[t].text + n.text) : e.push(n);
}
function Er(n, e, t, r) {
  let i = (e || n).node(t), o = 0, s = e ? e.index(t) : i.childCount;
  n && (o = n.index(t), n.depth > t ? o++ : n.textOffset && (Bn(n.nodeAfter, r), o++));
  for (let l = o; l < s; l++)
    Bn(i.child(l), r);
  e && e.depth == t && e.textOffset && Bn(e.nodeBefore, r);
}
function Hn(n, e) {
  if (!n.type.validContent(e))
    throw new $r("Invalid content for node " + n.type.name);
  return n.copy(e);
}
function ql(n, e, t, r, i) {
  let o = n.depth > i && to(n, e, i + 1), s = r.depth > i && to(t, r, i + 1), l = [];
  return Er(null, n, i, l), o && s && e.index(i) == t.index(i) ? (Wl(o, s), Bn(Hn(o, ql(n, e, t, r, i + 1)), l)) : (o && Bn(Hn(o, mi(n, e, i + 1)), l), Er(e, t, i, l), s && Bn(Hn(s, mi(t, r, i + 1)), l)), Er(r, null, i, l), new G(l);
}
function mi(n, e, t) {
  let r = [];
  if (Er(null, n, t, r), n.depth > t) {
    let i = to(n, e, t + 1);
    Bn(Hn(i, mi(n, e, t + 1)), r);
  }
  return Er(e, null, t, r), new G(r);
}
function ld(n, e) {
  let t = e.depth - n.openStart, i = e.node(t).copy(n.content);
  for (let o = t - 1; o >= 0; o--)
    i = e.node(o).copy(G.from(i));
  return {
    start: i.resolveNoCache(n.openStart + t),
    end: i.resolveNoCache(i.content.size - n.openEnd - t)
  };
}
class Dr {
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
      return at.none;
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
        return new gi(this, e, r);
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
    return new Dr(t, r, o);
  }
  /**
  @internal
  */
  static resolveCached(e, t) {
    let r = as.get(e);
    if (r)
      for (let o = 0; o < r.elts.length; o++) {
        let s = r.elts[o];
        if (s.pos == t)
          return s;
      }
    else
      as.set(e, r = new ad());
    let i = r.elts[r.i] = Dr.resolve(e, t);
    return r.i = (r.i + 1) % cd, i;
  }
}
class ad {
  constructor() {
    this.elts = [], this.i = 0;
  }
}
const cd = 12, as = /* @__PURE__ */ new WeakMap();
class gi {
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
const ud = /* @__PURE__ */ Object.create(null);
let rr = class no {
  /**
  @internal
  */
  constructor(e, t, r, i = at.none) {
    this.type = e, this.attrs = t, this.marks = i, this.content = r || G.empty;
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
    return this.type == e && pi(this.attrs, t || e.defaultAttrs || ud) && at.sameSet(this.marks, r || at.none);
  }
  /**
  Create a new node with the same markup as this node, containing
  the given content (or empty, if no content is given).
  */
  copy(e = null) {
    return e == this.content ? this : new no(this.type, this.attrs, e, this.marks);
  }
  /**
  Create a copy of this node, with the given set of marks instead
  of the node's own marks.
  */
  mark(e) {
    return e == this.marks ? this : new no(this.type, this.attrs, this.content, e);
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
      return be.empty;
    let i = this.resolve(e), o = this.resolve(t), s = r ? 0 : i.sharedDepth(t), l = i.start(s), u = i.node(s).content.cut(i.pos - l, o.pos - l);
    return new be(u, i.depth - s, o.depth - s);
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
    return sd(this.resolve(e), this.resolve(t), r);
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
    return Dr.resolveCached(this, e);
  }
  /**
  @internal
  */
  resolveNoCache(e) {
    return Dr.resolve(this, e);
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
    return this.content.size && (e += "(" + this.content.toStringInner() + ")"), Vl(this.marks, e);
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
  canReplace(e, t, r = G.empty, i = 0, o = r.childCount) {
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
    this.type.checkContent(this.content), cs(this.type.attrs, this.attrs, "node", this.type.name);
    let e = at.none;
    for (let t = 0; t < this.marks.length; t++) {
      let r = this.marks[t];
      cs(r.type.attrs, r.attrs, "mark", r.type.name), e = r.addToSet(e);
    }
    if (!at.sameSet(e, this.marks))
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
    let i = G.fromJSON(e, t.content);
    return e.nodeType(t.type).create(t.attrs, i, r);
  }
};
rr.prototype.text = void 0;
class yi extends rr {
  /**
  @internal
  */
  constructor(e, t, r, i) {
    if (super(e, t, null, i), !r)
      throw new RangeError("Empty text nodes are not allowed");
    this.text = r;
  }
  toString() {
    return this.type.spec.toDebugString ? this.type.spec.toDebugString(this) : Vl(this.marks, JSON.stringify(this.text));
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
    return e == this.marks ? this : new yi(this.type, this.attrs, this.text, e);
  }
  withText(e) {
    return e == this.text ? this : new yi(this.type, this.attrs, e, this.marks);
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
function Vl(n, e) {
  for (let t = n.length - 1; t >= 0; t--)
    e = n[t].type.name + "(" + e + ")";
  return e;
}
function cs(n, e, t, r) {
  for (let i in e)
    if (!(i in n))
      throw new RangeError(`Unsupported attribute ${i} for ${t} of type ${r}`);
  for (let i in n)
    n[i].validate && n[i].validate(e[i]);
}
class _n {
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
    let r = new dd(e, t);
    if (r.next == null)
      return _n.empty;
    let i = Jl(r);
    r.next && r.err("Unexpected trailing text");
    let o = bd(yd(i));
    return vd(o, r), o;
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
        return G.from(l.map((u) => u.createAndFill()));
      for (let u = 0; u < s.next.length; u++) {
        let { type: c, next: d } = s.next[u];
        if (!(c.isText || c.hasRequiredAttrs()) && i.indexOf(d) == -1) {
          i.push(d);
          let h = o(d, l.concat(c));
          if (h)
            return h;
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
_n.empty = new _n(!0);
class dd {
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
function Jl(n) {
  let e = [];
  do
    e.push(fd(n));
  while (n.eat("|"));
  return e.length == 1 ? e[0] : { type: "choice", exprs: e };
}
function fd(n) {
  let e = [];
  do
    e.push(hd(n));
  while (n.next && n.next != ")" && n.next != "|");
  return e.length == 1 ? e[0] : { type: "seq", exprs: e };
}
function hd(n) {
  let e = gd(n);
  for (; ; )
    if (n.eat("+"))
      e = { type: "plus", expr: e };
    else if (n.eat("*"))
      e = { type: "star", expr: e };
    else if (n.eat("?"))
      e = { type: "opt", expr: e };
    else if (n.eat("{"))
      e = pd(n, e);
    else
      break;
  return e;
}
function us(n) {
  /\D/.test(n.next) && n.err("Expected number, got '" + n.next + "'");
  let e = Number(n.next);
  return n.pos++, e;
}
function pd(n, e) {
  let t = us(n), r = t;
  return n.eat(",") && (n.next != "}" ? r = us(n) : r = -1), n.eat("}") || n.err("Unclosed braced range"), { type: "range", min: t, max: r, expr: e };
}
function md(n, e) {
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
function gd(n) {
  if (n.eat("(")) {
    let e = Jl(n);
    return n.eat(")") || n.err("Missing closing paren"), e;
  } else if (/\W/.test(n.next))
    n.err("Unexpected token '" + n.next + "'");
  else {
    let e = md(n, n.next).map((t) => (n.inline == null ? n.inline = t.isInline : n.inline != t.isInline && n.err("Mixing inline and block content"), { type: "name", value: t }));
    return n.pos++, e.length == 1 ? e[0] : { type: "choice", exprs: e };
  }
}
function yd(n) {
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
function ds(n, e) {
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
function bd(n) {
  let e = /* @__PURE__ */ Object.create(null);
  return t(ds(n, 0));
  function t(r) {
    let i = [];
    r.forEach((s) => {
      n[s].forEach(({ term: l, to: a }) => {
        if (!l)
          return;
        let u;
        for (let c = 0; c < i.length; c++)
          i[c][0] == l && (u = i[c][1]);
        ds(n, a).forEach((c) => {
          u || i.push([l, u = []]), u.indexOf(c) == -1 && u.push(c);
        });
      });
    });
    let o = e[r.join(",")] = new _n(r.indexOf(n.length - 1) > -1);
    for (let s = 0; s < i.length; s++) {
      let l = i[s][1].sort(Yl);
      o.next.push({ type: i[s][0], next: e[l.join(",")] || t(l) });
    }
    return o;
  }
}
function vd(n, e) {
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
function Gl(n, e) {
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
function Xl(n, e) {
  let t = /* @__PURE__ */ Object.create(null);
  if (e)
    for (let r in e)
      t[r] = new wd(n, r, e[r]);
  return t;
}
class bi {
  /**
  @internal
  */
  constructor(e, t, r) {
    this.name = e, this.schema = t, this.spec = r, this.markSet = null, this.groups = r.group ? r.group.split(" ") : [], this.attrs = Xl(e, r.attrs), this.defaultAttrs = Ul(this.attrs), this.contentMatch = null, this.inlineContent = null, this.isBlock = !(r.inline || e == "text"), this.isText = e == "text";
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
    return this.contentMatch == _n.empty;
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
    return !e && this.defaultAttrs ? this.defaultAttrs : Gl(this.attrs, e);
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
    return new rr(this, this.computeAttrs(e), G.from(t), at.setFrom(r));
  }
  /**
  Like [`create`](https://prosemirror.net/docs/ref/#model.NodeType.create), but check the given content
  against the node type's content restrictions, and throw an error
  if it doesn't match.
  */
  createChecked(e = null, t, r) {
    return t = G.from(t), this.checkContent(t), new rr(this, this.computeAttrs(e), t, at.setFrom(r));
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
    if (e = this.computeAttrs(e), t = G.from(t), t.size) {
      let s = this.contentMatch.fillBefore(t);
      if (!s)
        return null;
      t = s.append(t);
    }
    let i = this.contentMatch.matchFragment(t), o = i && i.fillBefore(G.empty, !0);
    return o ? new rr(this, e, t.append(o), at.setFrom(r)) : null;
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
    return t ? t.length ? t : at.none : e;
  }
  /**
  @internal
  */
  static compile(e, t) {
    let r = /* @__PURE__ */ Object.create(null);
    e.forEach((o, s) => r[o] = new bi(o, t, s));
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
function xd(n, e, t) {
  let r = t.split("|");
  return (i) => {
    let o = i === null ? "null" : typeof i;
    if (r.indexOf(o) < 0)
      throw new RangeError(`Expected value of type ${r} for attribute ${e} on type ${n}, got ${o}`);
  };
}
class wd {
  constructor(e, t, r) {
    this.hasDefault = Object.prototype.hasOwnProperty.call(r, "default"), this.default = r.default, this.validate = typeof r.validate == "string" ? xd(e, t, r.validate) : r.validate;
  }
  get isRequired() {
    return !this.hasDefault;
  }
}
class Ii {
  /**
  @internal
  */
  constructor(e, t, r, i) {
    this.name = e, this.rank = t, this.schema = r, this.spec = i, this.attrs = Xl(e, i.attrs), this.excluded = null;
    let o = Ul(this.attrs);
    this.instance = o ? new at(this, o) : null;
  }
  /**
  Create a mark of this type. `attrs` may be `null` or an object
  containing only some of the mark's attributes. The others, if
  they have defaults, will be added.
  */
  create(e = null) {
    return !e && this.instance ? this.instance : new at(this, Gl(this.attrs, e));
  }
  /**
  @internal
  */
  static compile(e, t) {
    let r = /* @__PURE__ */ Object.create(null), i = 0;
    return e.forEach((o, s) => r[o] = new Ii(o, i++, t, s)), r;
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
class kd {
  /**
  Construct a schema from a schema [specification](https://prosemirror.net/docs/ref/#model.SchemaSpec).
  */
  constructor(e) {
    this.linebreakReplacement = null, this.cached = /* @__PURE__ */ Object.create(null);
    let t = this.spec = {};
    for (let i in e)
      t[i] = e[i];
    t.nodes = Mt.from(e.nodes), t.marks = Mt.from(e.marks || {}), this.nodes = bi.compile(this.spec.nodes, this), this.marks = Ii.compile(this.spec.marks, this);
    let r = /* @__PURE__ */ Object.create(null);
    for (let i in this.nodes) {
      if (i in this.marks)
        throw new RangeError(i + " can not be both a node and a mark");
      let o = this.nodes[i], s = o.spec.content || "", l = o.spec.marks;
      if (o.contentMatch = r[s] || (r[s] = _n.parse(s, this.nodes)), o.inlineContent = o.contentMatch.inlineContent, o.spec.linebreakReplacement) {
        if (this.linebreakReplacement)
          throw new RangeError("Multiple linebreak nodes defined");
        if (!o.isInline || !o.isLeaf)
          throw new RangeError("Linebreak replacement nodes must be inline leaf nodes");
        this.linebreakReplacement = o;
      }
      o.markSet = l == "_" ? null : l ? fs(this, l.split(" ")) : l == "" || !o.inlineContent ? [] : null;
    }
    for (let i in this.marks) {
      let o = this.marks[i], s = o.spec.excludes;
      o.excluded = s == null ? [o] : s == "" ? [] : fs(this, s.split(" "));
    }
    this.nodeFromJSON = (i) => rr.fromJSON(this, i), this.markFromJSON = (i) => at.fromJSON(this, i), this.topNodeType = this.nodes[this.spec.topNode || "doc"], this.cached.wrappings = /* @__PURE__ */ Object.create(null);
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
    else if (e instanceof bi) {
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
    return new yi(r, r.defaultAttrs, e, at.setFrom(t));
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
function fs(n, e) {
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
function Sd(n) {
  return n.tag != null;
}
function Cd(n) {
  return n.style != null;
}
class ir {
  /**
  Create a parser that targets the given schema, using the given
  parsing rules.
  */
  constructor(e, t) {
    this.schema = e, this.rules = t, this.tags = [], this.styles = [];
    let r = this.matchedStyles = [];
    t.forEach((i) => {
      if (Sd(i))
        this.tags.push(i);
      else if (Cd(i)) {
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
    let r = new ps(this, t, !1);
    return r.addAll(e, at.none, t.from, t.to), r.finish();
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
    let r = new ps(this, t, !0);
    return r.addAll(e, at.none, t.from, t.to), be.maxOpen(r.finish());
  }
  /**
  @internal
  */
  matchTag(e, t, r) {
    for (let i = r ? this.tags.indexOf(r) + 1 : 0; i < this.tags.length; i++) {
      let o = this.tags[i];
      if (Ed(e, o.tag) && (o.namespace === void 0 || e.namespaceURI == o.namespace) && (!o.context || t.matchesContext(o.context))) {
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
        r(s = ms(s)), s.mark || s.ignore || s.clearMark || (s.mark = i);
      });
    }
    for (let i in e.nodes) {
      let o = e.nodes[i].spec.parseDOM;
      o && o.forEach((s) => {
        r(s = ms(s)), s.node || s.ignore || s.mark || (s.node = i);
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
    return e.cached.domParser || (e.cached.domParser = new ir(e, ir.schemaRules(e)));
  }
}
const Ql = {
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
}, Nd = {
  head: !0,
  noscript: !0,
  object: !0,
  script: !0,
  style: !0,
  title: !0
}, Zl = { ol: !0, ul: !0 }, Lr = 1, ro = 2, Mr = 4;
function hs(n, e, t) {
  return e != null ? (e ? Lr : 0) | (e === "full" ? ro : 0) : n && n.whitespace == "pre" ? Lr | ro : t & ~Mr;
}
class Xr {
  constructor(e, t, r, i, o, s) {
    this.type = e, this.attrs = t, this.marks = r, this.solid = i, this.options = s, this.content = [], this.activeMarks = at.none, this.match = o || (s & Mr ? null : e.contentMatch);
  }
  findWrapping(e) {
    if (!this.match) {
      if (!this.type)
        return [];
      let t = this.type.contentMatch.fillBefore(G.from(e));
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
    if (!(this.options & Lr)) {
      let r = this.content[this.content.length - 1], i;
      if (r && r.isText && (i = /[ \t\r\n\u000c]+$/.exec(r.text))) {
        let o = r;
        r.text.length == i[0].length ? this.content.pop() : this.content[this.content.length - 1] = o.withText(o.text.slice(0, o.text.length - i[0].length));
      }
    }
    let t = G.from(this.content);
    return !e && this.match && (t = t.append(this.match.fillBefore(G.empty, !0))), this.type ? this.type.create(this.attrs, t, this.marks) : t;
  }
  inlineContext(e) {
    return this.type ? this.type.inlineContent : this.content.length ? this.content[0].isInline : e.parentNode && !Ql.hasOwnProperty(e.parentNode.nodeName.toLowerCase());
  }
}
class ps {
  constructor(e, t, r) {
    this.parser = e, this.options = t, this.isOpen = r, this.open = 0, this.localPreserveWS = !1;
    let i = t.topNode, o, s = hs(null, t.preserveWhitespace, 0) | (r ? Mr : 0);
    i ? o = new Xr(i.type, i.attrs, at.none, !0, t.topMatch || i.type.contentMatch, s) : r ? o = new Xr(null, null, at.none, !0, null, s) : o = new Xr(e.schema.topNodeType, null, at.none, !0, null, s), this.nodes = [o], this.find = t.findPositions, this.needsBlock = !1;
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
    let r = e.nodeValue, i = this.top, o = i.options & ro ? "full" : this.localPreserveWS || (i.options & Lr) > 0, { schema: s } = this.parser;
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
    Zl.hasOwnProperty(s) && this.parser.normalizeLists && Td(e);
    let a = this.options.ruleFromNode && this.options.ruleFromNode(e) || (l = this.parser.matchTag(e, this, r));
    e: if (a ? a.ignore : Nd.hasOwnProperty(s))
      this.findInside(e), this.ignoreFallback(e, t);
    else if (!a || a.skip || a.closeParent) {
      a && a.closeParent ? this.open = Math.max(0, this.open - 1) : a && a.skip.nodeType && (e = a.skip);
      let u, c = this.needsBlock;
      if (Ql.hasOwnProperty(s))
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
      let s = at.none;
      for (let l of i.concat(e.marks))
        (o.type ? o.type.allowsMarkType(l.type) : gs(l.type, e.type)) && (s = l.addToSet(s));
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
    let l = hs(e, o, s.options);
    s.options & Mr && s.content.length == 0 && (l |= Mr);
    let a = at.none;
    return r = r.filter((u) => (s.type ? s.type.allowsMarkType(u.type) : gs(u.type, e)) ? (a = u.addToSet(a), !1) : !0), this.nodes.push(new Xr(e, t, a, i, null, l)), this.open++, r;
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
      this.localPreserveWS && (this.nodes[t].options |= Lr);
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
function Td(n) {
  for (let e = n.firstChild, t = null; e; e = e.nextSibling) {
    let r = e.nodeType == 1 ? e.nodeName.toLowerCase() : null;
    r && Zl.hasOwnProperty(r) && t ? (t.appendChild(e), e = t) : r == "li" ? t = e : r && (t = null);
  }
}
function Ed(n, e) {
  return (n.matches || n.msMatchesSelector || n.webkitMatchesSelector || n.mozMatchesSelector).call(n, e);
}
function ms(n) {
  let e = {};
  for (let t in n)
    e[t] = n[t];
  return e;
}
function gs(n, e) {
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
const ea = 65535, ta = Math.pow(2, 16);
function Md(n, e) {
  return n + e * ta;
}
function ys(n) {
  return n & ea;
}
function Ad(n) {
  return (n - (n & ea)) / ta;
}
const na = 1, ra = 2, ri = 4, ia = 8;
class io {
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
    return (this.delInfo & ia) > 0;
  }
  /**
  Tells you whether the token before the mapped position was deleted.
  */
  get deletedBefore() {
    return (this.delInfo & (na | ri)) > 0;
  }
  /**
  True when the token after the mapped position was deleted.
  */
  get deletedAfter() {
    return (this.delInfo & (ra | ri)) > 0;
  }
  /**
  Tells whether any of the steps mapped through deletes across the
  position (including both the token before and after the
  position).
  */
  get deletedAcross() {
    return (this.delInfo & ri) > 0;
  }
}
class Vt {
  /**
  Create a position map. The modifications to the document are
  represented as an array of numbers, in which each group of three
  represents a modified chunk as `[start, oldSize, newSize]`.
  */
  constructor(e, t = !1) {
    if (this.ranges = e, this.inverted = t, !e.length && Vt.empty)
      return Vt.empty;
  }
  /**
  @internal
  */
  recover(e) {
    let t = 0, r = ys(e);
    if (!this.inverted)
      for (let i = 0; i < r; i++)
        t += this.ranges[i * 3 + 2] - this.ranges[i * 3 + 1];
    return this.ranges[r * 3] + t + Ad(e);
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
        let h = u ? e == a ? -1 : e == d ? 1 : t : t, p = a + i + (h < 0 ? 0 : c);
        if (r)
          return p;
        let m = e == (t < 0 ? a : d) ? null : Md(l / 3, e - a), g = e == a ? ra : e == d ? na : ri;
        return (t < 0 ? e != a : e != d) && (g |= ia), new io(p, g, m);
      }
      i += c - u;
    }
    return r ? e + i : new io(e + i, 0, null);
  }
  /**
  @internal
  */
  touches(e, t) {
    let r = 0, i = ys(t), o = this.inverted ? 2 : 1, s = this.inverted ? 1 : 2;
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
    return new Vt(this.ranges, !this.inverted);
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
    return e == 0 ? Vt.empty : new Vt(e < 0 ? [0, -e, 0] : [0, 0, e]);
  }
}
Vt.empty = new Vt([]);
class vi {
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
    return new vi(this._maps, this.mirror, e, t);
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
    let e = new vi();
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
    return r ? e : new io(e, i, null);
  }
}
const Ki = /* @__PURE__ */ Object.create(null);
class Lt {
  /**
  Get the step map that represents the changes made by this step,
  and which can be used to transform between positions in the old
  and the new document.
  */
  getMap() {
    return Vt.empty;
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
    let r = Ki[t.stepType];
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
    if (e in Ki)
      throw new RangeError("Duplicate use of step JSON ID " + e);
    return Ki[e] = t, t.prototype.jsonID = e, t;
  }
}
class St {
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
    return new St(e, null);
  }
  /**
  Create a failed step result.
  */
  static fail(e) {
    return new St(null, e);
  }
  /**
  Call [`Node.replace`](https://prosemirror.net/docs/ref/#model.Node.replace) with the given
  arguments. Create a successful result if it succeeds, and a
  failed one if it throws a `ReplaceError`.
  */
  static fromReplace(e, t, r, i) {
    try {
      return St.ok(e.replace(t, r, i));
    } catch (o) {
      if (o instanceof $r)
        return St.fail(o.message);
      throw o;
    }
  }
}
function Mo(n, e, t) {
  let r = [];
  for (let i = 0; i < n.childCount; i++) {
    let o = n.child(i);
    o.content.size && (o = o.copy(Mo(o.content, e, o))), o.isInline && (o = e(o, t, i)), r.push(o);
  }
  return G.fromArray(r);
}
class Nn extends Lt {
  /**
  Create a mark step.
  */
  constructor(e, t, r) {
    super(), this.from = e, this.to = t, this.mark = r;
  }
  apply(e) {
    let t = e.slice(this.from, this.to), r = e.resolve(this.from), i = r.node(r.sharedDepth(this.to)), o = new be(Mo(t.content, (s, l) => !s.isAtom || !l.type.allowsMarkType(this.mark.type) ? s : s.mark(this.mark.addToSet(s.marks)), i), t.openStart, t.openEnd);
    return St.fromReplace(e, this.from, this.to, o);
  }
  invert() {
    return new rn(this.from, this.to, this.mark);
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
Lt.jsonID("addMark", Nn);
class rn extends Lt {
  /**
  Create a mark-removing step.
  */
  constructor(e, t, r) {
    super(), this.from = e, this.to = t, this.mark = r;
  }
  apply(e) {
    let t = e.slice(this.from, this.to), r = new be(Mo(t.content, (i) => i.mark(this.mark.removeFromSet(i.marks)), e), t.openStart, t.openEnd);
    return St.fromReplace(e, this.from, this.to, r);
  }
  invert() {
    return new Nn(this.from, this.to, this.mark);
  }
  map(e) {
    let t = e.mapResult(this.from, 1), r = e.mapResult(this.to, -1);
    return t.deleted && r.deleted || t.pos >= r.pos ? null : new rn(t.pos, r.pos, this.mark);
  }
  merge(e) {
    return e instanceof rn && e.mark.eq(this.mark) && this.from <= e.to && this.to >= e.from ? new rn(Math.min(this.from, e.from), Math.max(this.to, e.to), this.mark) : null;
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
    return new rn(t.from, t.to, e.markFromJSON(t.mark));
  }
}
Lt.jsonID("removeMark", rn);
class Tn extends Lt {
  /**
  Create a node mark step.
  */
  constructor(e, t) {
    super(), this.pos = e, this.mark = t;
  }
  apply(e) {
    let t = e.nodeAt(this.pos);
    if (!t)
      return St.fail("No node at mark step's position");
    let r = t.type.create(t.attrs, null, this.mark.addToSet(t.marks));
    return St.fromReplace(e, this.pos, this.pos + 1, new be(G.from(r), 0, t.isLeaf ? 0 : 1));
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
    return new Kn(this.pos, this.mark);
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
Lt.jsonID("addNodeMark", Tn);
class Kn extends Lt {
  /**
  Create a mark-removing step.
  */
  constructor(e, t) {
    super(), this.pos = e, this.mark = t;
  }
  apply(e) {
    let t = e.nodeAt(this.pos);
    if (!t)
      return St.fail("No node at mark step's position");
    let r = t.type.create(t.attrs, null, this.mark.removeFromSet(t.marks));
    return St.fromReplace(e, this.pos, this.pos + 1, new be(G.from(r), 0, t.isLeaf ? 0 : 1));
  }
  invert(e) {
    let t = e.nodeAt(this.pos);
    return !t || !this.mark.isInSet(t.marks) ? this : new Tn(this.pos, this.mark);
  }
  map(e) {
    let t = e.mapResult(this.pos, 1);
    return t.deletedAfter ? null : new Kn(t.pos, this.mark);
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
    return new Kn(t.pos, e.markFromJSON(t.mark));
  }
}
Lt.jsonID("removeNodeMark", Kn);
class kt extends Lt {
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
    return this.structure && oo(e, this.from, this.to) ? St.fail("Structure replace would overwrite content") : St.fromReplace(e, this.from, this.to, this.slice);
  }
  getMap() {
    return new Vt([this.from, this.to - this.from, this.slice.size]);
  }
  invert(e) {
    return new kt(this.from, this.from + this.slice.size, e.slice(this.from, this.to));
  }
  map(e) {
    let t = e.mapResult(this.to, -1), r = this.from == this.to && kt.MAP_BIAS < 0 ? t : e.mapResult(this.from, 1);
    return r.deletedAcross && t.deletedAcross ? null : new kt(r.pos, Math.max(r.pos, t.pos), this.slice, this.structure);
  }
  merge(e) {
    if (!(e instanceof kt) || e.structure || this.structure)
      return null;
    if (this.from + this.slice.size == e.from && !this.slice.openEnd && !e.slice.openStart) {
      let t = this.slice.size + e.slice.size == 0 ? be.empty : new be(this.slice.content.append(e.slice.content), this.slice.openStart, e.slice.openEnd);
      return new kt(this.from, this.to + (e.to - e.from), t, this.structure);
    } else if (e.to == this.from && !this.slice.openStart && !e.slice.openEnd) {
      let t = this.slice.size + e.slice.size == 0 ? be.empty : new be(e.slice.content.append(this.slice.content), e.slice.openStart, this.slice.openEnd);
      return new kt(e.from, this.to, t, this.structure);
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
    return new kt(t.from, t.to, be.fromJSON(e, t.slice), !!t.structure);
  }
}
kt.MAP_BIAS = 1;
Lt.jsonID("replace", kt);
class Tt extends Lt {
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
    if (this.structure && (oo(e, this.from, this.gapFrom) || oo(e, this.gapTo, this.to)))
      return St.fail("Structure gap-replace would overwrite content");
    let t = e.slice(this.gapFrom, this.gapTo);
    if (t.openStart || t.openEnd)
      return St.fail("Gap is not a flat range");
    let r = this.slice.insertAt(this.insert, t.content);
    return r ? St.fromReplace(e, this.from, this.to, r) : St.fail("Content does not fit in gap");
  }
  getMap() {
    return new Vt([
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
    return new Tt(this.from, this.from + this.slice.size + t, this.from + this.insert, this.from + this.insert + t, e.slice(this.from, this.to).removeBetween(this.gapFrom - this.from, this.gapTo - this.from), this.gapFrom - this.from, this.structure);
  }
  map(e) {
    let t = e.mapResult(this.from, 1), r = e.mapResult(this.to, -1), i = this.from == this.gapFrom ? t.pos : e.map(this.gapFrom, -1), o = this.to == this.gapTo ? r.pos : e.map(this.gapTo, 1);
    return t.deletedAcross && r.deletedAcross || i < t.pos || o > r.pos ? null : new Tt(t.pos, r.pos, i, o, this.slice, this.insert, this.structure);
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
    return new Tt(t.from, t.to, t.gapFrom, t.gapTo, be.fromJSON(e, t.slice), t.insert, !!t.structure);
  }
}
Lt.jsonID("replaceAround", Tt);
function oo(n, e, t) {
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
function Rd(n, e, t, r) {
  let i = [], o = [], s, l;
  n.doc.nodesBetween(e, t, (a, u, c) => {
    if (!a.isInline)
      return;
    let d = a.marks;
    if (!r.isInSet(d) && c.type.allowsMarkType(r.type)) {
      let h = Math.max(u, e), p = Math.min(u + a.nodeSize, t), m = r.addToSet(d);
      for (let g = 0; g < d.length; g++)
        d[g].isInSet(m) || (s && s.to == h && s.mark.eq(d[g]) ? s.to = p : i.push(s = new rn(h, p, d[g])));
      l && l.to == h ? l.to = p : o.push(l = new Nn(h, p, r));
    }
  }), i.forEach((a) => n.step(a)), o.forEach((a) => n.step(a));
}
function Id(n, e, t, r) {
  let i = [], o = 0;
  n.doc.nodesBetween(e, t, (s, l) => {
    if (!s.isInline)
      return;
    o++;
    let a = null;
    if (r instanceof Ii) {
      let u = s.marks, c;
      for (; c = r.isInSet(u); )
        (a || (a = [])).push(c), u = c.removeFromSet(u);
    } else r ? r.isInSet(s.marks) && (a = [r]) : a = s.marks;
    if (a && a.length) {
      let u = Math.min(l + s.nodeSize, t);
      for (let c = 0; c < a.length; c++) {
        let d = a[c], h;
        for (let p = 0; p < i.length; p++) {
          let m = i[p];
          m.step == o - 1 && d.eq(i[p].style) && (h = m);
        }
        h ? (h.to = u, h.step = o) : i.push({ style: d, from: Math.max(l, e), to: u, step: o });
      }
    }
  }), i.forEach((s) => n.step(new rn(s.from, s.to, s.style)));
}
function Ao(n, e, t, r = t.contentMatch, i = !0) {
  let o = n.doc.nodeAt(e), s = [], l = e + 1;
  for (let a = 0; a < o.childCount; a++) {
    let u = o.child(a), c = l + u.nodeSize, d = r.matchType(u.type);
    if (!d)
      s.push(new kt(l, c, be.empty));
    else {
      r = d;
      for (let h = 0; h < u.marks.length; h++)
        t.allowsMarkType(u.marks[h].type) || n.step(new rn(l, c, u.marks[h]));
      if (i && u.isText && t.whitespace != "pre") {
        let h, p = /\r?\n|\r/g, m;
        for (; h = p.exec(u.text); )
          m || (m = new be(G.from(t.schema.text(" ", t.allowedMarks(u.marks))), 0, 0)), s.push(new kt(l + h.index, l + h.index + h[0].length, m));
      }
    }
    l = c;
  }
  if (!r.validEnd) {
    let a = r.fillBefore(G.empty, !0);
    n.replace(l, l, new be(a, 0, 0));
  }
  for (let a = s.length - 1; a >= 0; a--)
    n.step(s[a]);
}
function $d(n, e, t) {
  return (e == 0 || n.canReplace(e, n.childCount)) && (t == n.childCount || n.canReplace(0, t));
}
function yr(n) {
  let t = n.parent.content.cutByIndex(n.startIndex, n.endIndex);
  for (let r = n.depth, i = 0, o = 0; ; --r) {
    let s = n.$from.node(r), l = n.$from.index(r) + i, a = n.$to.indexAfter(r) - o;
    if (r < n.depth && s.canReplace(l, a, t))
      return r;
    if (r == 0 || s.type.spec.isolating || !$d(s, l, a))
      break;
    l && (i = 1), a < s.childCount && (o = 1);
  }
  return null;
}
function Dd(n, e, t) {
  let { $from: r, $to: i, depth: o } = e, s = r.before(o + 1), l = i.after(o + 1), a = s, u = l, c = G.empty, d = 0;
  for (let m = o, g = !1; m > t; m--)
    g || r.index(m) > 0 ? (g = !0, c = G.from(r.node(m).copy(c)), d++) : a--;
  let h = G.empty, p = 0;
  for (let m = o, g = !1; m > t; m--)
    g || i.after(m + 1) < i.end(m) ? (g = !0, h = G.from(i.node(m).copy(h)), p++) : u++;
  n.step(new Tt(a, u, s, l, new be(c.append(h), d, p), c.size - d, !0));
}
function oa(n, e, t = null, r = n) {
  let i = Ld(n, e), o = i && Pd(r, e);
  return o ? i.map(bs).concat({ type: e, attrs: t }).concat(o.map(bs)) : null;
}
function bs(n) {
  return { type: n, attrs: null };
}
function Ld(n, e) {
  let { parent: t, startIndex: r, endIndex: i } = n, o = t.contentMatchAt(r).findWrapping(e);
  if (!o)
    return null;
  let s = o.length ? o[0] : e;
  return t.canReplaceWith(r, i, s) ? o : null;
}
function Pd(n, e) {
  let { parent: t, startIndex: r, endIndex: i } = n, o = t.child(r), s = e.contentMatch.findWrapping(o.type);
  if (!s)
    return null;
  let a = (s.length ? s[s.length - 1] : e).contentMatch;
  for (let u = r; a && u < i; u++)
    a = a.matchType(t.child(u).type);
  return !a || !a.validEnd ? null : s;
}
function zd(n, e, t) {
  let r = G.empty;
  for (let s = t.length - 1; s >= 0; s--) {
    if (r.size) {
      let l = t[s].type.contentMatch.matchFragment(r);
      if (!l || !l.validEnd)
        throw new RangeError("Wrapper type given to Transform.wrap does not form valid content of its parent wrapper");
    }
    r = G.from(t[s].type.create(t[s].attrs, r));
  }
  let i = e.start, o = e.end;
  n.step(new Tt(i, o, i, o, new be(r, 0, 0), t.length, !0));
}
function Od(n, e, t, r, i) {
  if (!r.isTextblock)
    throw new RangeError("Type given to setBlockType should be a textblock");
  let o = n.steps.length;
  n.doc.nodesBetween(e, t, (s, l) => {
    let a = typeof i == "function" ? i(s) : i;
    if (s.isTextblock && !s.hasMarkup(r, a) && Fd(n.doc, n.mapping.slice(o).map(l), r)) {
      let u = null;
      if (r.schema.linebreakReplacement) {
        let p = r.whitespace == "pre", m = !!r.contentMatch.matchType(r.schema.linebreakReplacement);
        p && !m ? u = !1 : !p && m && (u = !0);
      }
      u === !1 && la(n, s, l, o), Ao(n, n.mapping.slice(o).map(l, 1), r, void 0, u === null);
      let c = n.mapping.slice(o), d = c.map(l, 1), h = c.map(l + s.nodeSize, 1);
      return n.step(new Tt(d, h, d + 1, h - 1, new be(G.from(r.create(a, null, s.marks)), 0, 0), 1, !0)), u === !0 && sa(n, s, l, o), !1;
    }
  });
}
function sa(n, e, t, r) {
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
function la(n, e, t, r) {
  e.forEach((i, o) => {
    if (i.type == i.type.schema.linebreakReplacement) {
      let s = n.mapping.slice(r).map(t + 1 + o);
      n.replaceWith(s, s + 1, e.type.schema.text(`
`));
    }
  });
}
function Fd(n, e, t) {
  let r = n.resolve(e), i = r.index();
  return r.parent.canReplaceWith(i, i + 1, t);
}
function Bd(n, e, t, r, i) {
  let o = n.doc.nodeAt(e);
  if (!o)
    throw new RangeError("No node at given position");
  t || (t = o.type);
  let s = t.create(r, null, i || o.marks);
  if (o.isLeaf)
    return n.replaceWith(e, e + o.nodeSize, s);
  if (!t.validContent(o.content))
    throw new RangeError("Invalid content for node type " + t.name);
  n.step(new Tt(e, e + o.nodeSize, e + 1, e + o.nodeSize - 1, new be(G.from(s), 0, 0), 1, !0));
}
function yn(n, e, t = 1, r) {
  let i = n.resolve(e), o = i.depth - t, s = r && r[r.length - 1] || i.parent;
  if (o < 0 || i.parent.type.spec.isolating || !i.parent.canReplace(i.index(), i.parent.childCount) || !s.type.validContent(i.parent.content.cutByIndex(i.index(), i.parent.childCount)))
    return !1;
  for (let u = i.depth - 1, c = t - 2; u > o; u--, c--) {
    let d = i.node(u), h = i.index(u);
    if (d.type.spec.isolating)
      return !1;
    let p = d.content.cutByIndex(h, d.childCount), m = r && r[c + 1];
    m && (p = p.replaceChild(0, m.type.create(m.attrs)));
    let g = r && r[c] || d;
    if (!d.canReplace(h + 1, d.childCount) || !g.type.validContent(p))
      return !1;
  }
  let l = i.indexAfter(o), a = r && r[0];
  return i.node(o).canReplaceWith(l, l, a ? a.type : i.node(o + 1).type);
}
function Hd(n, e, t = 1, r) {
  let i = n.doc.resolve(e), o = G.empty, s = G.empty;
  for (let l = i.depth, a = i.depth - t, u = t - 1; l > a; l--, u--) {
    o = G.from(i.node(l).copy(o));
    let c = r && r[u];
    s = G.from(c ? c.type.create(c.attrs, s) : i.node(l).copy(s));
  }
  n.step(new kt(e, e, new be(o.append(s), t, t), !0));
}
function Wn(n, e) {
  let t = n.resolve(e), r = t.index();
  return aa(t.nodeBefore, t.nodeAfter) && t.parent.canReplace(r, r + 1);
}
function _d(n, e) {
  e.content.size || n.type.compatibleContent(e.type);
  let t = n.contentMatchAt(n.childCount), { linebreakReplacement: r } = n.type.schema;
  for (let i = 0; i < e.childCount; i++) {
    let o = e.child(i), s = o.type == r ? n.type.schema.nodes.text : o.type;
    if (t = t.matchType(s), !t || !n.type.allowsMarks(o.marks))
      return !1;
  }
  return t.validEnd;
}
function aa(n, e) {
  return !!(n && e && !n.isLeaf && _d(n, e));
}
function $i(n, e, t = -1) {
  let r = n.resolve(e);
  for (let i = r.depth; ; i--) {
    let o, s, l = r.index(i);
    if (i == r.depth ? (o = r.nodeBefore, s = r.nodeAfter) : t > 0 ? (o = r.node(i + 1), l++, s = r.node(i).maybeChild(l)) : (o = r.node(i).maybeChild(l - 1), s = r.node(i + 1)), o && !o.isTextblock && aa(o, s) && r.node(i).canReplace(l, l + 1))
      return e;
    if (i == 0)
      break;
    e = t < 0 ? r.before(i) : r.after(i);
  }
}
function Kd(n, e, t) {
  let r = null, { linebreakReplacement: i } = n.doc.type.schema, o = n.doc.resolve(e - t), s = o.node().type;
  if (i && s.inlineContent) {
    let c = s.whitespace == "pre", d = !!s.contentMatch.matchType(i);
    c && !d ? r = !1 : !c && d && (r = !0);
  }
  let l = n.steps.length;
  if (r === !1) {
    let c = n.doc.resolve(e + t);
    la(n, c.node(), c.before(), l);
  }
  s.inlineContent && Ao(n, e + t - 1, s, o.node().contentMatchAt(o.index()), r == null);
  let a = n.mapping.slice(l), u = a.map(e - t);
  if (n.step(new kt(u, a.map(e + t, -1), be.empty, !0)), r === !0) {
    let c = n.doc.resolve(u);
    sa(n, c.node(), c.before(), n.steps.length);
  }
  return n;
}
function jd(n, e, t) {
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
function Di(n, e, t = e, r = be.empty) {
  if (e == t && !r.size)
    return null;
  let i = n.resolve(e), o = n.resolve(t);
  return ca(i, o, r) ? new kt(e, t, r) : new Wd(i, o, r).fit();
}
function ca(n, e, t) {
  return !t.openStart && !t.openEnd && n.start() == e.start() && n.parent.canReplace(n.index(), e.index(), t.content);
}
class Wd {
  constructor(e, t, r) {
    this.$from = e, this.$to = t, this.unplaced = r, this.frontier = [], this.placed = G.empty;
    for (let i = 0; i <= e.depth; i++) {
      let o = e.node(i);
      this.frontier.push({
        type: o.type,
        match: o.contentMatchAt(e.indexAfter(i))
      });
    }
    for (let i = e.depth; i > 0; i--)
      this.placed = G.from(e.node(i).copy(this.placed));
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
    let a = new be(o, s, l);
    return e > -1 ? new Tt(r.pos, e, this.$to.pos, this.$to.end(), a, t) : a.size || r.pos != this.$to.pos ? new kt(r.pos, i.pos, a) : null;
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
        r ? (o = ji(this.unplaced.content, r - 1).firstChild, i = o.content) : i = this.unplaced.content;
        let s = i.firstChild;
        for (let l = this.depth; l >= 0; l--) {
          let { type: a, match: u } = this.frontier[l], c, d = null;
          if (t == 1 && (s ? u.matchType(s.type) || (d = u.fillBefore(G.from(s), !1)) : o && a.compatibleContent(o.type)))
            return { sliceDepth: r, frontierDepth: l, parent: o, inject: d };
          if (t == 2 && s && (c = u.findWrapping(s.type)))
            return { sliceDepth: r, frontierDepth: l, parent: o, wrap: c };
          if (o && u.matchType(o.type))
            break;
        }
      }
  }
  openMore() {
    let { content: e, openStart: t, openEnd: r } = this.unplaced, i = ji(e, t);
    return !i.childCount || i.firstChild.isLeaf ? !1 : (this.unplaced = new be(e, t + 1, Math.max(r, i.size + t >= e.size - r ? t + 1 : 0)), !0);
  }
  dropNode() {
    let { content: e, openStart: t, openEnd: r } = this.unplaced, i = ji(e, t);
    if (i.childCount <= 1 && t > 0) {
      let o = e.size - t <= t + i.size;
      this.unplaced = new be(Cr(e, t - 1, 1), t - 1, o ? t - 1 : r);
    } else
      this.unplaced = new be(Cr(e, t, 1), t, r);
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
    let s = this.unplaced, l = r ? r.content : s.content, a = s.openStart - e, u = 0, c = [], { match: d, type: h } = this.frontier[t];
    if (i) {
      for (let g = 0; g < i.childCount; g++)
        c.push(i.child(g));
      d = d.matchFragment(i);
    }
    let p = l.size + e - (s.content.size - s.openEnd);
    for (; u < l.childCount; ) {
      let g = l.child(u), v = d.matchType(g.type);
      if (!v)
        break;
      u++, (u > 1 || a == 0 || g.content.size) && (d = v, c.push(ua(g.mark(h.allowedMarks(g.marks)), u == 1 ? a : 0, u == l.childCount ? p : -1)));
    }
    let m = u == l.childCount;
    m || (p = -1), this.placed = Nr(this.placed, t, G.from(c)), this.frontier[t].match = d, m && p < 0 && r && r.type == this.frontier[this.depth].type && this.frontier.length > 1 && this.closeFrontierNode();
    for (let g = 0, v = l; g < p; g++) {
      let b = v.lastChild;
      this.frontier.push({ type: b.type, match: b.contentMatchAt(b.childCount) }), v = b.content;
    }
    this.unplaced = m ? e == 0 ? be.empty : new be(Cr(s.content, e - 1, 1), e - 1, p < 0 ? s.openEnd : e - 1) : new be(Cr(s.content, e, u), s.openStart, s.openEnd);
  }
  mustMoveInline() {
    if (!this.$to.parent.isTextblock)
      return -1;
    let e = this.frontier[this.depth], t;
    if (!e.type.isTextblock || !Wi(this.$to, this.$to.depth, e.type, e.match, !1) || this.$to.depth == this.depth && (t = this.findCloseLevel(this.$to)) && t.depth == this.depth)
      return -1;
    let { depth: r } = this.$to, i = this.$to.after(r);
    for (; r > 1 && i == this.$to.end(--r); )
      ++i;
    return i;
  }
  findCloseLevel(e) {
    e: for (let t = Math.min(this.depth, e.depth); t >= 0; t--) {
      let { match: r, type: i } = this.frontier[t], o = t < e.depth && e.end(t + 1) == e.pos + (e.depth - (t + 1)), s = Wi(e, t, i, r, o);
      if (s) {
        for (let l = t - 1; l >= 0; l--) {
          let { match: a, type: u } = this.frontier[l], c = Wi(e, l, u, a, !0);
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
    t.fit.childCount && (this.placed = Nr(this.placed, t.depth, t.fit)), e = t.move;
    for (let r = t.depth + 1; r <= e.depth; r++) {
      let i = e.node(r), o = i.type.contentMatch.fillBefore(i.content, !0, e.index(r));
      this.openFrontierNode(i.type, i.attrs, o);
    }
    return e;
  }
  openFrontierNode(e, t = null, r) {
    let i = this.frontier[this.depth];
    i.match = i.match.matchType(e), this.placed = Nr(this.placed, this.depth, G.from(e.create(t, r))), this.frontier.push({ type: e, match: e.contentMatch });
  }
  closeFrontierNode() {
    let t = this.frontier.pop().match.fillBefore(G.empty, !0);
    t.childCount && (this.placed = Nr(this.placed, this.frontier.length, t));
  }
}
function Cr(n, e, t) {
  return e == 0 ? n.cutByIndex(t, n.childCount) : n.replaceChild(0, n.firstChild.copy(Cr(n.firstChild.content, e - 1, t)));
}
function Nr(n, e, t) {
  return e == 0 ? n.append(t) : n.replaceChild(n.childCount - 1, n.lastChild.copy(Nr(n.lastChild.content, e - 1, t)));
}
function ji(n, e) {
  for (let t = 0; t < e; t++)
    n = n.firstChild.content;
  return n;
}
function ua(n, e, t) {
  if (e <= 0)
    return n;
  let r = n.content;
  return e > 1 && (r = r.replaceChild(0, ua(r.firstChild, e - 1, r.childCount == 1 ? t - 1 : 0))), e > 0 && (r = n.type.contentMatch.fillBefore(r).append(r), t <= 0 && (r = r.append(n.type.contentMatch.matchFragment(r).fillBefore(G.empty, !0)))), n.copy(r);
}
function Wi(n, e, t, r, i) {
  let o = n.node(e), s = i ? n.indexAfter(e) : n.index(e);
  if (s == o.childCount && !t.compatibleContent(o.type))
    return null;
  let l = r.fillBefore(o.content, !0, s);
  return l && !qd(t, o.content, s) ? l : null;
}
function qd(n, e, t) {
  for (let r = t; r < e.childCount; r++)
    if (!n.allowsMarks(e.child(r).marks))
      return !0;
  return !1;
}
function Vd(n) {
  return n.spec.defining || n.spec.definingForContent;
}
function Jd(n, e, t, r) {
  if (!r.size)
    return n.deleteRange(e, t);
  let i = n.doc.resolve(e), o = n.doc.resolve(t);
  if (ca(i, o, r))
    return n.step(new kt(e, t, r));
  let s = fa(i, o);
  s[s.length - 1] == 0 && s.pop();
  let l = -(i.depth + 1);
  s.unshift(l);
  for (let h = i.depth, p = i.pos - 1; h > 0; h--, p--) {
    let m = i.node(h).type.spec;
    if (m.defining || m.definingAsContext || m.isolating)
      break;
    s.indexOf(h) > -1 ? l = h : i.before(h) == p && s.splice(1, 0, -h);
  }
  let a = s.indexOf(l), u = [], c = r.openStart;
  for (let h = r.content, p = 0; ; p++) {
    let m = h.firstChild;
    if (u.push(m), p == r.openStart)
      break;
    h = m.content;
  }
  for (let h = c - 1; h >= 0; h--) {
    let p = u[h], m = Vd(p.type);
    if (m && !p.sameMarkup(i.node(Math.abs(l) - 1)))
      c = h;
    else if (m || !p.type.isTextblock)
      break;
  }
  for (let h = r.openStart; h >= 0; h--) {
    let p = (h + c + 1) % (r.openStart + 1), m = u[p];
    if (m)
      for (let g = 0; g < s.length; g++) {
        let v = s[(g + a) % s.length], b = !0;
        v < 0 && (b = !1, v = -v);
        let k = i.node(v - 1), E = i.index(v - 1);
        if (k.canReplaceWith(E, E, m.type, m.marks))
          return n.replace(i.before(v), b ? o.after(v) : t, new be(da(r.content, 0, r.openStart, p), p, r.openEnd));
      }
  }
  let d = n.steps.length;
  for (let h = s.length - 1; h >= 0 && (n.replace(e, t, r), !(n.steps.length > d)); h--) {
    let p = s[h];
    p < 0 || (e = i.before(p), t = o.after(p));
  }
}
function da(n, e, t, r, i) {
  if (e < t) {
    let o = n.firstChild;
    n = n.replaceChild(0, o.copy(da(o.content, e + 1, t, r, o)));
  }
  if (e > r) {
    let o = i.contentMatchAt(0), s = o.fillBefore(n).append(n);
    n = s.append(o.matchFragment(s).fillBefore(G.empty, !0));
  }
  return n;
}
function Yd(n, e, t, r) {
  if (!r.isInline && e == t && n.doc.resolve(e).parent.content.size) {
    let i = jd(n.doc, e, r.type);
    i != null && (e = t = i);
  }
  n.replaceRange(e, t, new be(G.from(r), 0, 0));
}
function Ud(n, e, t) {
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
  let o = fa(r, i);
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
function fa(n, e) {
  let t = [], r = Math.min(n.depth, e.depth);
  for (let i = r; i >= 0; i--) {
    let o = n.start(i);
    if (o < n.pos - (n.depth - i) || e.end(i) > e.pos + (e.depth - i) || n.node(i).type.spec.isolating || e.node(i).type.spec.isolating)
      break;
    (o == e.start(i) || i == n.depth && i == e.depth && n.parent.inlineContent && e.parent.inlineContent && i && e.start(i - 1) == o - 1) && t.push(i);
  }
  return t;
}
class or extends Lt {
  /**
  Construct an attribute step.
  */
  constructor(e, t, r) {
    super(), this.pos = e, this.attr = t, this.value = r;
  }
  apply(e) {
    let t = e.nodeAt(this.pos);
    if (!t)
      return St.fail("No node at attribute step's position");
    let r = /* @__PURE__ */ Object.create(null);
    for (let o in t.attrs)
      r[o] = t.attrs[o];
    r[this.attr] = this.value;
    let i = t.type.create(r, null, t.marks);
    return St.fromReplace(e, this.pos, this.pos + 1, new be(G.from(i), 0, t.isLeaf ? 0 : 1));
  }
  getMap() {
    return Vt.empty;
  }
  invert(e) {
    return new or(this.pos, this.attr, e.nodeAt(this.pos).attrs[this.attr]);
  }
  map(e) {
    let t = e.mapResult(this.pos, 1);
    return t.deletedAfter ? null : new or(t.pos, this.attr, this.value);
  }
  toJSON() {
    return { stepType: "attr", pos: this.pos, attr: this.attr, value: this.value };
  }
  static fromJSON(e, t) {
    if (typeof t.pos != "number" || typeof t.attr != "string")
      throw new RangeError("Invalid input for AttrStep.fromJSON");
    return new or(t.pos, t.attr, t.value);
  }
}
Lt.jsonID("attr", or);
class Pr extends Lt {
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
    return St.ok(r);
  }
  getMap() {
    return Vt.empty;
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
Lt.jsonID("docAttr", Pr);
let ur = class extends Error {
};
ur = function n(e) {
  let t = Error.call(this, e);
  return t.__proto__ = n.prototype, t;
};
ur.prototype = Object.create(Error.prototype);
ur.prototype.constructor = ur;
ur.prototype.name = "TransformError";
class Gd {
  /**
  Create a transform that starts with the given document.
  */
  constructor(e) {
    this.doc = e, this.steps = [], this.docs = [], this.mapping = new vi();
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
      throw new ur(t.failed);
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
  replace(e, t = e, r = be.empty) {
    let i = Di(this.doc, e, t, r);
    return i && this.step(i), this;
  }
  /**
  Replace the given range with the given content, which may be a
  fragment, node, or array of nodes.
  */
  replaceWith(e, t, r) {
    return this.replace(e, t, new be(G.from(r), 0, 0));
  }
  /**
  Delete the content between the given positions.
  */
  delete(e, t) {
    return this.replace(e, t, be.empty);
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
    return Jd(this, e, t, r), this;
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
    return Yd(this, e, t, r), this;
  }
  /**
  Delete the given range, expanding it to cover fully covered
  parent nodes until a valid replace is found.
  */
  deleteRange(e, t) {
    return Ud(this, e, t), this;
  }
  /**
  Split the content in the given range off from its parent, if there
  is sibling content before or after it, and move it up the tree to
  the depth specified by `target`. You'll probably want to use
  [`liftTarget`](https://prosemirror.net/docs/ref/#transform.liftTarget) to compute `target`, to make
  sure the lift is valid.
  */
  lift(e, t) {
    return Dd(this, e, t), this;
  }
  /**
  Join the blocks around the given position. If depth is 2, their
  last and first siblings are also joined, and so on.
  */
  join(e, t = 1) {
    return Kd(this, e, t), this;
  }
  /**
  Wrap the given [range](https://prosemirror.net/docs/ref/#model.NodeRange) in the given set of wrappers.
  The wrappers are assumed to be valid in this position, and should
  probably be computed with [`findWrapping`](https://prosemirror.net/docs/ref/#transform.findWrapping).
  */
  wrap(e, t) {
    return zd(this, e, t), this;
  }
  /**
  Set the type of all textblocks (partly) between `from` and `to` to
  the given node type with the given attributes.
  */
  setBlockType(e, t = e, r, i = null) {
    return Od(this, e, t, r, i), this;
  }
  /**
  Change the type, attributes, and/or marks of the node at `pos`.
  When `type` isn't given, the existing node type is preserved,
  */
  setNodeMarkup(e, t, r = null, i) {
    return Bd(this, e, t, r, i), this;
  }
  /**
  Set a single attribute on a given node to a new value.
  The `pos` addresses the document content. Use `setDocAttribute`
  to set attributes on the document itself.
  */
  setNodeAttribute(e, t, r) {
    return this.step(new or(e, t, r)), this;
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
    if (t instanceof at)
      t.isInSet(r.marks) && this.step(new Kn(e, t));
    else {
      let i = r.marks, o, s = [];
      for (; o = t.isInSet(i); )
        s.push(new Kn(e, o)), i = o.removeFromSet(i);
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
    return Hd(this, e, t, r), this;
  }
  /**
  Add the given mark to the inline content between `from` and `to`.
  */
  addMark(e, t, r) {
    return Rd(this, e, t, r), this;
  }
  /**
  Remove marks from inline nodes between `from` and `to`. When
  `mark` is a single mark, remove precisely that mark. When it is
  a mark type, remove all marks of that type. When it is null,
  remove all marks of any type.
  */
  removeMark(e, t, r) {
    return Id(this, e, t, r), this;
  }
  /**
  Removes all marks and nodes from the content of the node at
  `pos` that don't match the given new parent node type. Accepts
  an optional starting [content match](https://prosemirror.net/docs/ref/#model.ContentMatch) as
  third argument.
  */
  clearIncompatible(e, t, r) {
    return Ao(this, e, t, r), this;
  }
}
const qi = /* @__PURE__ */ Object.create(null);
class ft {
  /**
  Initialize a selection with the head and anchor and ranges. If no
  ranges are given, constructs a single range across `$anchor` and
  `$head`.
  */
  constructor(e, t, r) {
    this.$anchor = e, this.$head = t, this.ranges = r || [new Xd(e.min(t), e.max(t))];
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
  replace(e, t = be.empty) {
    let r = t.content.lastChild, i = null;
    for (let l = 0; l < t.openEnd; l++)
      i = r, r = r.lastChild;
    let o = e.steps.length, s = this.ranges;
    for (let l = 0; l < s.length; l++) {
      let { $from: a, $to: u } = s[l], c = e.mapping.slice(o);
      e.replaceRange(c.map(a.pos), c.map(u.pos), l ? be.empty : t), l == 0 && ws(e, o, (r ? r.isInline : i && i.isTextblock) ? -1 : 1);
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
      o ? e.deleteRange(u, c) : (e.replaceRangeWith(u, c, t), ws(e, r, t.isInline ? -1 : 1));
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
    let i = e.parent.inlineContent ? new _t(e) : Xn(e.node(0), e.parent, e.pos, e.index(), t, r);
    if (i)
      return i;
    for (let o = e.depth - 1; o >= 0; o--) {
      let s = t < 0 ? Xn(e.node(0), e.node(o), e.before(o + 1), e.index(o), t, r) : Xn(e.node(0), e.node(o), e.after(o + 1), e.index(o) + 1, t, r);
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
    return this.findFrom(e, t) || this.findFrom(e, -t) || new on(e.node(0));
  }
  /**
  Find the cursor or leaf node selection closest to the start of
  the given document. Will return an
  [`AllSelection`](https://prosemirror.net/docs/ref/#state.AllSelection) if no valid position
  exists.
  */
  static atStart(e) {
    return Xn(e, e, 0, 0, 1) || new on(e);
  }
  /**
  Find the cursor or leaf node selection closest to the end of the
  given document.
  */
  static atEnd(e) {
    return Xn(e, e, e.content.size, e.childCount, -1) || new on(e);
  }
  /**
  Deserialize the JSON representation of a selection. Must be
  implemented for custom classes (as a static class method).
  */
  static fromJSON(e, t) {
    if (!t || !t.type)
      throw new RangeError("Invalid input for Selection.fromJSON");
    let r = qi[t.type];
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
    if (e in qi)
      throw new RangeError("Duplicate use of selection JSON ID " + e);
    return qi[e] = t, t.prototype.jsonID = e, t;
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
    return _t.between(this.$anchor, this.$head).getBookmark();
  }
}
ft.prototype.visible = !0;
class Xd {
  /**
  Create a range.
  */
  constructor(e, t) {
    this.$from = e, this.$to = t;
  }
}
let vs = !1;
function xs(n) {
  !vs && !n.parent.inlineContent && (vs = !0, console.warn("TextSelection endpoint not pointing into a node with inline content (" + n.parent.type.name + ")"));
}
class _t extends ft {
  /**
  Construct a text selection between the given points.
  */
  constructor(e, t = e) {
    xs(e), xs(t), super(e, t);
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
      return ft.near(r);
    let i = e.resolve(t.map(this.anchor));
    return new _t(i.parent.inlineContent ? i : r, r);
  }
  replace(e, t = be.empty) {
    if (super.replace(e, t), t == be.empty) {
      let r = this.$from.marksAcross(this.$to);
      r && e.ensureMarks(r);
    }
  }
  eq(e) {
    return e instanceof _t && e.anchor == this.anchor && e.head == this.head;
  }
  getBookmark() {
    return new Li(this.anchor, this.head);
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
    return new _t(e.resolve(t.anchor), e.resolve(t.head));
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
      let o = ft.findFrom(t, r, !0) || ft.findFrom(t, -r, !0);
      if (o)
        t = o.$head;
      else
        return ft.near(t, r);
    }
    return e.parent.inlineContent || (i == 0 ? e = t : (e = (ft.findFrom(e, -r, !0) || ft.findFrom(e, r, !0)).$anchor, e.pos < t.pos != i < 0 && (e = t))), new _t(e, t);
  }
}
ft.jsonID("text", _t);
class Li {
  constructor(e, t) {
    this.anchor = e, this.head = t;
  }
  map(e) {
    return new Li(e.map(this.anchor), e.map(this.head));
  }
  resolve(e) {
    return _t.between(e.resolve(this.anchor), e.resolve(this.head));
  }
}
class ct extends ft {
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
    return r ? ft.near(o) : new ct(o);
  }
  content() {
    return new be(G.from(this.node), 0, 0);
  }
  eq(e) {
    return e instanceof ct && e.anchor == this.anchor;
  }
  toJSON() {
    return { type: "node", anchor: this.anchor };
  }
  getBookmark() {
    return new Ro(this.anchor);
  }
  /**
  @internal
  */
  static fromJSON(e, t) {
    if (typeof t.anchor != "number")
      throw new RangeError("Invalid input for NodeSelection.fromJSON");
    return new ct(e.resolve(t.anchor));
  }
  /**
  Create a node selection from non-resolved positions.
  */
  static create(e, t) {
    return new ct(e.resolve(t));
  }
  /**
  Determines whether the given node may be selected as a node
  selection.
  */
  static isSelectable(e) {
    return !e.isText && e.type.spec.selectable !== !1;
  }
}
ct.prototype.visible = !1;
ft.jsonID("node", ct);
class Ro {
  constructor(e) {
    this.anchor = e;
  }
  map(e) {
    let { deleted: t, pos: r } = e.mapResult(this.anchor);
    return t ? new Li(r, r) : new Ro(r);
  }
  resolve(e) {
    let t = e.resolve(this.anchor), r = t.nodeAfter;
    return r && ct.isSelectable(r) ? new ct(t) : ft.near(t);
  }
}
class on extends ft {
  /**
  Create an all-selection over the given document.
  */
  constructor(e) {
    super(e.resolve(0), e.resolve(e.content.size));
  }
  replace(e, t = be.empty) {
    if (t == be.empty) {
      e.delete(0, e.doc.content.size);
      let r = ft.atStart(e.doc);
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
    return new on(e);
  }
  map(e) {
    return new on(e);
  }
  eq(e) {
    return e instanceof on;
  }
  getBookmark() {
    return Qd;
  }
}
ft.jsonID("all", on);
const Qd = {
  map() {
    return this;
  },
  resolve(n) {
    return new on(n);
  }
};
function Xn(n, e, t, r, i, o = !1) {
  if (e.inlineContent)
    return _t.create(n, t);
  for (let s = r - (i > 0 ? 0 : 1); i > 0 ? s < e.childCount : s >= 0; s += i) {
    let l = e.child(s);
    if (l.isAtom) {
      if (!o && ct.isSelectable(l))
        return ct.create(n, t - (i < 0 ? l.nodeSize : 0));
    } else {
      let a = Xn(n, l, t + i, i < 0 ? l.childCount : 0, i, o);
      if (a)
        return a;
    }
    t += l.nodeSize * i;
  }
  return null;
}
function ws(n, e, t) {
  let r = n.steps.length - 1;
  if (r < e)
    return;
  let i = n.steps[r];
  if (!(i instanceof kt || i instanceof Tt))
    return;
  let o = n.mapping.maps[r], s;
  o.forEach((l, a, u, c) => {
    s == null && (s = c);
  }), n.setSelection(ft.near(n.doc.resolve(s), t));
}
function ks(n, e) {
  return !e || !n ? n : n.bind(e);
}
class Qr {
  constructor(e, t, r) {
    this.name = e, this.init = ks(t.init, r), this.apply = ks(t.apply, r);
  }
}
new Qr("doc", {
  init(n) {
    return n.doc || n.schema.topNodeType.createAndFill();
  },
  apply(n) {
    return n.doc;
  }
}), new Qr("selection", {
  init(n, e) {
    return n.selection || ft.atStart(e.doc);
  },
  apply(n) {
    return n.selection;
  }
}), new Qr("storedMarks", {
  init(n) {
    return n.storedMarks || null;
  },
  apply(n, e, t, r) {
    return r.selection.$cursor ? n.storedMarks : null;
  }
}), new Qr("scrollToSelection", {
  init() {
    return 0;
  },
  apply(n, e) {
    return n.scrolledIntoView ? e + 1 : e;
  }
});
const ha = (n, e) => n.selection.empty ? !1 : (e && e(n.tr.deleteSelection().scrollIntoView()), !0);
function pa(n, e) {
  let { $cursor: t } = n.selection;
  return !t || (e ? !e.endOfTextblock("backward", n) : t.parentOffset > 0) ? null : t;
}
const ma = (n, e, t) => {
  let r = pa(n, t);
  if (!r)
    return !1;
  let i = Io(r);
  if (!i) {
    let s = r.blockRange(), l = s && yr(s);
    return l == null ? !1 : (e && e(n.tr.lift(s, l).scrollIntoView()), !0);
  }
  let o = i.nodeBefore;
  if (Ca(n, i, e, -1))
    return !0;
  if (r.parent.content.size == 0 && (dr(o, "end") || ct.isSelectable(o)))
    for (let s = r.depth; ; s--) {
      let l = Di(n.doc, r.before(s), r.after(s), be.empty);
      if (l && l.slice.size < l.to - l.from) {
        if (e) {
          let a = n.tr.step(l);
          a.setSelection(dr(o, "end") ? ft.findFrom(a.doc.resolve(a.mapping.map(i.pos, -1)), -1) : ct.create(a.doc, i.pos - o.nodeSize)), e(a.scrollIntoView());
        }
        return !0;
      }
      if (s == 1 || r.node(s - 1).childCount > 1)
        break;
    }
  return o.isAtom && i.depth == r.depth - 1 ? (e && e(n.tr.delete(i.pos - o.nodeSize, i.pos).scrollIntoView()), !0) : !1;
}, Zd = (n, e, t) => {
  let r = pa(n, t);
  if (!r)
    return !1;
  let i = Io(r);
  return i ? ga(n, i, e) : !1;
}, ef = (n, e, t) => {
  let r = ba(n, t);
  if (!r)
    return !1;
  let i = $o(r);
  return i ? ga(n, i, e) : !1;
};
function ga(n, e, t) {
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
  let u = Di(n.doc, o, a, be.empty);
  if (!u || u.from != o || u instanceof kt && u.slice.size >= a - o)
    return !1;
  if (t) {
    let c = n.tr.step(u);
    c.setSelection(_t.create(c.doc, o)), t(c.scrollIntoView());
  }
  return !0;
}
function dr(n, e, t = !1) {
  for (let r = n; r; r = e == "start" ? r.firstChild : r.lastChild) {
    if (r.isTextblock)
      return !0;
    if (t && r.childCount != 1)
      return !1;
  }
  return !1;
}
const ya = (n, e, t) => {
  let { $head: r, empty: i } = n.selection, o = r;
  if (!i)
    return !1;
  if (r.parent.isTextblock) {
    if (t ? !t.endOfTextblock("backward", n) : r.parentOffset > 0)
      return !1;
    o = Io(r);
  }
  let s = o && o.nodeBefore;
  return !s || !ct.isSelectable(s) ? !1 : (e && e(n.tr.setSelection(ct.create(n.doc, o.pos - s.nodeSize)).scrollIntoView()), !0);
};
function Io(n) {
  if (!n.parent.type.spec.isolating)
    for (let e = n.depth - 1; e >= 0; e--) {
      if (n.index(e) > 0)
        return n.doc.resolve(n.before(e + 1));
      if (n.node(e).type.spec.isolating)
        break;
    }
  return null;
}
function ba(n, e) {
  let { $cursor: t } = n.selection;
  return !t || (e ? !e.endOfTextblock("forward", n) : t.parentOffset < t.parent.content.size) ? null : t;
}
const va = (n, e, t) => {
  let r = ba(n, t);
  if (!r)
    return !1;
  let i = $o(r);
  if (!i)
    return !1;
  let o = i.nodeAfter;
  if (Ca(n, i, e, 1))
    return !0;
  if (r.parent.content.size == 0 && (dr(o, "start") || ct.isSelectable(o))) {
    let s = Di(n.doc, r.before(), r.after(), be.empty);
    if (s && s.slice.size < s.to - s.from) {
      if (e) {
        let l = n.tr.step(s);
        l.setSelection(dr(o, "start") ? ft.findFrom(l.doc.resolve(l.mapping.map(i.pos)), 1) : ct.create(l.doc, l.mapping.map(i.pos))), e(l.scrollIntoView());
      }
      return !0;
    }
  }
  return o.isAtom && i.depth == r.depth - 1 ? (e && e(n.tr.delete(i.pos, i.pos + o.nodeSize).scrollIntoView()), !0) : !1;
}, xa = (n, e, t) => {
  let { $head: r, empty: i } = n.selection, o = r;
  if (!i)
    return !1;
  if (r.parent.isTextblock) {
    if (t ? !t.endOfTextblock("forward", n) : r.parentOffset < r.parent.content.size)
      return !1;
    o = $o(r);
  }
  let s = o && o.nodeAfter;
  return !s || !ct.isSelectable(s) ? !1 : (e && e(n.tr.setSelection(ct.create(n.doc, o.pos)).scrollIntoView()), !0);
};
function $o(n) {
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
const tf = (n, e) => {
  let t = n.selection, r = t instanceof ct, i;
  if (r) {
    if (t.node.isTextblock || !Wn(n.doc, t.from))
      return !1;
    i = t.from;
  } else if (i = $i(n.doc, t.from, -1), i == null)
    return !1;
  if (e) {
    let o = n.tr.join(i);
    r && o.setSelection(ct.create(o.doc, i - n.doc.resolve(i).nodeBefore.nodeSize)), e(o.scrollIntoView());
  }
  return !0;
}, nf = (n, e) => {
  let t = n.selection, r;
  if (t instanceof ct) {
    if (t.node.isTextblock || !Wn(n.doc, t.to))
      return !1;
    r = t.to;
  } else if (r = $i(n.doc, t.to, 1), r == null)
    return !1;
  return e && e(n.tr.join(r).scrollIntoView()), !0;
}, rf = (n, e) => {
  let { $from: t, $to: r } = n.selection, i = t.blockRange(r), o = i && yr(i);
  return o == null ? !1 : (e && e(n.tr.lift(i, o).scrollIntoView()), !0);
}, wa = (n, e) => {
  let { $head: t, $anchor: r } = n.selection;
  return !t.parent.type.spec.code || !t.sameParent(r) ? !1 : (e && e(n.tr.insertText(`
`).scrollIntoView()), !0);
};
function Do(n) {
  for (let e = 0; e < n.edgeCount; e++) {
    let { type: t } = n.edge(e);
    if (t.isTextblock && !t.hasRequiredAttrs())
      return t;
  }
  return null;
}
const of = (n, e) => {
  let { $head: t, $anchor: r } = n.selection;
  if (!t.parent.type.spec.code || !t.sameParent(r))
    return !1;
  let i = t.node(-1), o = t.indexAfter(-1), s = Do(i.contentMatchAt(o));
  if (!s || !i.canReplaceWith(o, o, s))
    return !1;
  if (e) {
    let l = t.after(), a = n.tr.replaceWith(l, l, s.createAndFill());
    a.setSelection(ft.near(a.doc.resolve(l), 1)), e(a.scrollIntoView());
  }
  return !0;
}, ka = (n, e) => {
  let t = n.selection, { $from: r, $to: i } = t;
  if (t instanceof on || r.parent.inlineContent || i.parent.inlineContent)
    return !1;
  let o = Do(i.parent.contentMatchAt(i.indexAfter()));
  if (!o || !o.isTextblock)
    return !1;
  if (e) {
    let s = (!r.parentOffset && i.index() < i.parent.childCount ? r : i).pos, l = n.tr.insert(s, o.createAndFill());
    l.setSelection(_t.create(l.doc, s + 1)), e(l.scrollIntoView());
  }
  return !0;
}, Sa = (n, e) => {
  let { $cursor: t } = n.selection;
  if (!t || t.parent.content.size)
    return !1;
  if (t.depth > 1 && t.after() != t.end(-1)) {
    let o = t.before();
    if (yn(n.doc, o))
      return e && e(n.tr.split(o).scrollIntoView()), !0;
  }
  let r = t.blockRange(), i = r && yr(r);
  return i == null ? !1 : (e && e(n.tr.lift(r, i).scrollIntoView()), !0);
};
function sf(n) {
  return (e, t) => {
    if (e.selection instanceof ct && e.selection.node.isBlock) {
      let { $from: p } = e.selection;
      return !p.parentOffset || !yn(e.doc, p.pos) ? !1 : (t && t(e.tr.split(p.pos).scrollIntoView()), !0);
    }
    if (!e.selection.$from.depth)
      return !1;
    let r = e.tr;
    !e.selection.empty && (e.selection instanceof _t || e.selection instanceof on) && r.deleteSelection();
    let { $from: i } = r.selection, o = r.steps.length, s = [], l, a, u = !1, c = !1;
    for (let p = i.depth; ; p--)
      if (i.node(p).isBlock) {
        u = i.end(p) == i.pos + (i.depth - p), c = i.start(p) == i.pos - (i.depth - p), a = Do(i.node(p - 1).contentMatchAt(i.indexAfter(p - 1))), s.unshift(u && a ? { type: a } : null), l = p;
        break;
      } else {
        if (p == 1)
          return !1;
        s.unshift(null);
      }
    let d = i.pos, h = yn(r.doc, d, s.length, s);
    if (h || (s[0] = a ? { type: a } : null, h = yn(r.doc, d, s.length, s)), !h)
      return !1;
    if (r.split(d, s.length, s), !u && c && i.node(l).type != a) {
      let p = r.mapping.slice(o), m = p.map(i.before(l)), g = r.doc.resolve(m);
      a && i.node(l - 1).canReplaceWith(g.index(), g.index() + 1, a) && r.setNodeMarkup(p.map(i.before(l)), a);
    }
    return t && t(r.scrollIntoView()), !0;
  };
}
const lf = sf(), af = (n, e) => {
  let { $from: t, to: r } = n.selection, i, o = t.sharedDepth(r);
  return o == 0 ? !1 : (i = t.before(o), e && e(n.tr.setSelection(ct.create(n.doc, i))), !0);
};
function cf(n, e, t) {
  let r = e.nodeBefore, i = e.nodeAfter, o = e.index();
  return !r || !i || !r.type.compatibleContent(i.type) ? !1 : !r.content.size && e.parent.canReplace(o - 1, o) ? (t && t(n.tr.delete(e.pos - r.nodeSize, e.pos).scrollIntoView()), !0) : !e.parent.canReplace(o, o + 1) || !(i.isTextblock || Wn(n.doc, e.pos)) ? !1 : (t && t(n.tr.join(e.pos).scrollIntoView()), !0);
}
function Ca(n, e, t, r) {
  let i = e.nodeBefore, o = e.nodeAfter, s, l, a = i.type.spec.isolating || o.type.spec.isolating;
  if (!a && cf(n, e, t))
    return !0;
  let u = !a && e.parent.canReplace(e.index(), e.index() + 1);
  if (u && (s = (l = i.contentMatchAt(i.childCount)).findWrapping(o.type)) && l.matchType(s[0] || o.type).validEnd) {
    if (t) {
      let p = e.pos + o.nodeSize, m = G.empty;
      for (let b = s.length - 1; b >= 0; b--)
        m = G.from(s[b].create(null, m));
      m = G.from(i.copy(m));
      let g = n.tr.step(new Tt(e.pos - 1, p, e.pos, p, new be(m, 1, 0), s.length, !0)), v = g.doc.resolve(p + 2 * s.length);
      v.nodeAfter && v.nodeAfter.type == i.type && Wn(g.doc, v.pos) && g.join(v.pos), t(g.scrollIntoView());
    }
    return !0;
  }
  let c = o.type.spec.isolating || r > 0 && a ? null : ft.findFrom(e, 1), d = c && c.$from.blockRange(c.$to), h = d && yr(d);
  if (h != null && h >= e.depth)
    return t && t(n.tr.lift(d, h).scrollIntoView()), !0;
  if (u && dr(o, "start", !0) && dr(i, "end")) {
    let p = i, m = [];
    for (; m.push(p), !p.isTextblock; )
      p = p.lastChild;
    let g = o, v = 1;
    for (; !g.isTextblock; g = g.firstChild)
      v++;
    if (p.canReplace(p.childCount, p.childCount, g.content)) {
      if (t) {
        let b = G.empty;
        for (let E = m.length - 1; E >= 0; E--)
          b = G.from(m[E].copy(b));
        let k = n.tr.step(new Tt(e.pos - m.length, e.pos + o.nodeSize, e.pos + v, e.pos + o.nodeSize - v, new be(b, m.length, 0), 0, !0));
        t(k.scrollIntoView());
      }
      return !0;
    }
  }
  return !1;
}
function Na(n) {
  return function(e, t) {
    let r = e.selection, i = n < 0 ? r.$from : r.$to, o = i.depth;
    for (; i.node(o).isInline; ) {
      if (!o)
        return !1;
      o--;
    }
    return i.node(o).isTextblock ? (t && t(e.tr.setSelection(_t.create(e.doc, n < 0 ? i.start(o) : i.end(o)))), !0) : !1;
  };
}
const uf = Na(-1), df = Na(1);
function ff(n, e = null) {
  return function(t, r) {
    let { $from: i, $to: o } = t.selection, s = i.blockRange(o), l = s && oa(s, n, e);
    return l ? (r && r(t.tr.wrap(s, l).scrollIntoView()), !0) : !1;
  };
}
function Ss(n, e = null) {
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
function Lo(...n) {
  return function(e, t, r) {
    for (let i = 0; i < n.length; i++)
      if (n[i](e, t, r))
        return !0;
    return !1;
  };
}
Lo(ha, ma, ya);
Lo(ha, va, xa);
Lo(wa, ka, Sa, lf);
typeof navigator < "u" ? /Mac|iP(hone|[oa]d)/.test(navigator.platform) : typeof os < "u" && os.platform && os.platform() == "darwin";
function hf(n, e = null) {
  return function(t, r) {
    let { $from: i, $to: o } = t.selection, s = i.blockRange(o);
    if (!s)
      return !1;
    let l = r ? t.tr : null;
    return pf(l, s, n, e) ? (r && r(l.scrollIntoView()), !0) : !1;
  };
}
function pf(n, e, t, r = null) {
  let i = !1, o = e, s = e.$from.doc;
  if (e.depth >= 2 && e.$from.node(e.depth - 1).type.compatibleContent(t) && e.startIndex == 0) {
    if (e.$from.index(e.depth - 1) == 0)
      return !1;
    let a = s.resolve(e.start - 2);
    o = new gi(a, a, e.depth), e.endIndex < e.parent.childCount && (e = new gi(e.$from, s.resolve(e.$to.end(e.depth)), e.depth)), i = !0;
  }
  let l = oa(o, t, r, e);
  return l ? (n && mf(n, e, l, i, t), !0) : !1;
}
function mf(n, e, t, r, i) {
  let o = G.empty;
  for (let c = t.length - 1; c >= 0; c--)
    o = G.from(t[c].type.create(t[c].attrs, o));
  n.step(new Tt(e.start - (r ? 2 : 0), e.end, e.start, e.end, new be(o, 0, 0), t.length, !0));
  let s = 0;
  for (let c = 0; c < t.length; c++)
    t[c].type == i && (s = c + 1);
  let l = t.length - s, a = e.start + t.length - (r ? 2 : 0), u = e.parent;
  for (let c = e.startIndex, d = e.endIndex, h = !0; c < d; c++, h = !1)
    !h && yn(n.doc, a, l) && (n.split(a, l), a += 2 * l), a += u.child(c).nodeSize;
  return n;
}
function gf(n) {
  return function(e, t) {
    let { $from: r, $to: i } = e.selection, o = r.blockRange(i, (s) => s.childCount > 0 && s.firstChild.type == n);
    return o ? t ? r.node(o.depth - 1).type == n ? yf(e, t, n, o) : bf(e, t, o) : !0 : !1;
  };
}
function yf(n, e, t, r) {
  let i = n.tr, o = r.end, s = r.$to.end(r.depth);
  o < s && (i.step(new Tt(o - 1, s, o, s, new be(G.from(t.create(null, r.parent.copy())), 1, 0), 1, !0)), r = new gi(i.doc.resolve(r.$from.pos), i.doc.resolve(s), r.depth));
  const l = yr(r);
  if (l == null)
    return !1;
  i.lift(r, l);
  let a = i.doc.resolve(i.mapping.map(o, -1) - 1);
  return Wn(i.doc, a.pos) && a.nodeBefore.type == a.nodeAfter.type && i.join(a.pos), e(i.scrollIntoView()), !0;
}
function bf(n, e, t) {
  let r = n.tr, i = t.parent;
  for (let p = t.end, m = t.endIndex - 1, g = t.startIndex; m > g; m--)
    p -= i.child(m).nodeSize, r.delete(p - 1, p + 1);
  let o = r.doc.resolve(t.start), s = o.nodeAfter;
  if (r.mapping.map(t.end) != t.start + o.nodeAfter.nodeSize)
    return !1;
  let l = t.startIndex == 0, a = t.endIndex == i.childCount, u = o.node(-1), c = o.index(-1);
  if (!u.canReplace(c + (l ? 0 : 1), c + 1, s.content.append(a ? G.empty : G.from(i))))
    return !1;
  let d = o.pos, h = d + s.nodeSize;
  return r.step(new Tt(d - (l ? 1 : 0), h + (a ? 1 : 0), d + 1, h - 1, new be((l ? G.empty : G.from(i.copy(G.empty))).append(a ? G.empty : G.from(i.copy(G.empty))), l ? 0 : 1, a ? 0 : 1), l ? 0 : 1)), e(r.scrollIntoView()), !0;
}
function vf(n) {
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
      let u = a.lastChild && a.lastChild.type == l.type, c = G.from(u ? n.create() : null), d = new be(G.from(n.create(null, G.from(l.type.create(null, c)))), u ? 3 : 1, 0), h = o.start, p = o.end;
      t(e.tr.step(new Tt(h - (u ? 3 : 1), p, h, p, d, 1, !0)).scrollIntoView());
    }
    return !0;
  };
}
function Ta(n) {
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
var xf = class Ea {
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
    const { rawCommands: r, editor: i, state: o } = this, { view: s } = i, l = [], a = !!e, u = e || o.tr, c = () => (!a && t && !u.getMeta("preventDispatch") && !this.hasCustomState && s.dispatch(u), l.every((h) => h === !0)), d = {
      ...Object.fromEntries(Object.entries(r).map(([h, p]) => [h, (...g) => {
        const v = this.buildProps(u, t), b = p(...g)(v);
        return l.push(b), d;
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
    const e = Ea.createFakeChain();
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
      state: Ta({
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
const wf = () => ({ editor: n, view: e }) => (requestAnimationFrame(() => {
  if (!n.isDestroyed) {
    var t;
    e.dom.blur(), (t = window) === null || t === void 0 || (t = t.getSelection()) === null || t === void 0 || t.removeAllRanges();
  }
}), !0), kf = (n = !0) => ({ commands: e }) => e.setContent("", { emitUpdate: n }), Sf = () => ({ state: n, tr: e, dispatch: t }) => {
  const { selection: r } = e, { ranges: i } = r;
  return t && i.forEach(({ $from: o, $to: s }) => {
    n.doc.nodesBetween(o.pos, s.pos, (l, a) => {
      if (l.type.isText) return;
      const { doc: u, mapping: c } = e, d = u.resolve(c.map(a)), h = u.resolve(c.map(a + l.nodeSize)), p = d.blockRange(h);
      if (!p) return;
      const m = yr(p);
      if (l.type.isTextblock) {
        const { defaultType: g } = d.parent.contentMatchAt(d.index());
        e.setNodeMarkup(p.start, g);
      }
      (m || m === 0) && e.lift(p, m);
    });
  }), !0;
}, Cf = (n) => (e) => n(e), Nf = () => ({ state: n, dispatch: e }) => ka(n, e), Tf = (n, e) => ({ editor: t, tr: r }) => {
  const { state: i } = t, o = i.doc.slice(n.from, n.to);
  r.deleteRange(n.from, n.to);
  const s = r.mapping.map(e);
  return r.insert(s, o.content), r.setSelection(new Gt(r.doc.resolve(Math.max(s - 1, 0)))), !0;
}, Ef = () => ({ tr: n, dispatch: e }) => {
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
function Dt(n, e) {
  if (typeof n == "string") {
    if (!e.nodes[n]) throw Error(`There is no node type named '${n}'. Maybe you forgot to add the extension?`);
    return e.nodes[n];
  }
  return n;
}
const Mf = (n) => ({ tr: e, state: t, dispatch: r }) => {
  const i = Dt(n, t.schema), o = e.selection.$anchor;
  for (let s = o.depth; s > 0; s -= 1) if (o.node(s).type === i) {
    if (r) {
      const l = o.before(s), a = o.after(s);
      e.delete(l, a).scrollIntoView();
    }
    return !0;
  }
  return !1;
}, Af = (n) => ({ tr: e, dispatch: t }) => {
  const { from: r, to: i } = n;
  return t && e.delete(r, i), !0;
}, Rf = (n) => n.content ? /^text(\*|\+)/.test(n.content) : !1, Cs = (n, e, t) => {
  if (!n.parent.isInline || t === "left" && n.pos > n.start() || t === "right" && n.pos < n.end()) return n.pos;
  const r = e.nodes[n.parent.type.name].spec;
  return Rf(r) ? t === "left" ? n.start() - 1 : n.end() + 1 : n.pos;
}, If = (n, e, t) => ({
  from: Cs(n, t, "left"),
  to: Cs(e, t, "right")
}), $f = () => ({ state: n, dispatch: e }) => {
  if (n.selection.empty) return !1;
  if (e) {
    const t = n.tr, { ranges: r } = n.selection, i = t.steps.length;
    r.forEach((o) => {
      const s = t.mapping.slice(i), l = t.doc.resolve(s.map(o.$from.pos)), a = t.doc.resolve(s.map(o.$to.pos)), { from: u, to: c } = If(l, a, n.schema);
      t.deleteRange(u, c);
    }), t.selection.empty || t.setSelection(Gt.near(t.doc.resolve(t.selection.from))), t.scrollIntoView(), e(t);
  }
  return !0;
}, Df = () => ({ commands: n }) => n.keyboardShortcut("Enter"), Lf = () => ({ state: n, dispatch: e }) => of(n, e);
function Pf(n) {
  return Object.prototype.toString.call(n) === "[object RegExp]";
}
function xi(n, e, t = { strict: !0 }) {
  const r = Object.keys(e);
  return r.length ? r.every((i) => t.strict ? e[i] === n[i] : Pf(e[i]) ? e[i].test(n[i]) : e[i] === n[i]) : !0;
}
function Ma(n, e, t = {}) {
  return n.find((r) => r.type === e && xi(Object.fromEntries(Object.keys(t).map((i) => [i, r.attrs[i]])), t));
}
function Ns(n, e, t = {}) {
  return !!Ma(n, e, t);
}
function Aa(n, e, t) {
  if (!n || !e) return;
  let r = n.parent.childAfter(n.parentOffset);
  if ((!r.node || !r.node.marks.some((a) => a.type === e)) && (r = n.parent.childBefore(n.parentOffset)), !r.node || !r.node.marks.some((a) => a.type === e)) return;
  if (!t) {
    const a = r.node.marks.find((u) => u.type === e);
    a && (t = a.attrs);
  }
  if (!Ma([...r.node.marks], e, t)) return;
  let i = r.index, o = n.start() + r.offset, s = i + 1, l = o + r.node.nodeSize;
  for (; i > 0 && Ns([...n.parent.child(i - 1).marks], e, t); )
    i -= 1, o -= n.parent.child(i).nodeSize;
  for (; s < n.parent.childCount && Ns([...n.parent.child(s).marks], e, t); )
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
const zf = (n, e) => ({ tr: t, state: r, dispatch: i }) => {
  const o = In(n, r.schema), { doc: s, selection: l } = t, { $from: a, from: u, to: c } = l;
  if (i) {
    const d = Aa(a, o, e);
    if (d && d.from <= u && d.to >= c) {
      const h = Gt.create(s, d.from, d.to);
      t.setSelection(h);
    }
  }
  return !0;
}, Of = (n) => (e) => {
  const t = typeof n == "function" ? n(e) : n;
  for (let r = 0; r < t.length; r += 1) if (t[r](e)) return !0;
  return !1;
};
function Ra(n) {
  return n instanceof Gt;
}
function On(n = 0, e = 0, t = 0) {
  return Math.min(Math.max(n, e), t);
}
function Ff(n, e = null) {
  if (!e) return null;
  const t = tr.atStart(n), r = tr.atEnd(n);
  if (e === "start" || e === !0) return t;
  if (e === "end") return r;
  const i = t.from, o = r.to;
  return e === "all" ? Gt.create(n, On(0, i, o), On(n.content.size, i, o)) : Gt.create(n, On(e, i, o), On(e, i, o));
}
function Ts() {
  return ["Android"].includes(navigator.platform) || /android/i.test(navigator.userAgent);
}
function wi() {
  return [
    "iPad Simulator",
    "iPhone Simulator",
    "iPod Simulator",
    "iPad",
    "iPhone",
    "iPod"
  ].includes(navigator.platform) || navigator.userAgent.includes("Mac") && "ontouchend" in document;
}
function Bf() {
  return typeof navigator < "u" ? /^((?!chrome|android).)*safari/i.test(navigator.userAgent) : !1;
}
const Hf = (n = null, e = {}) => ({ editor: t, view: r, tr: i, dispatch: o }) => {
  e = {
    scrollIntoView: !0,
    ...e
  };
  const s = () => {
    (wi() || Ts()) && r.dom.focus(), Bf() && !wi() && !Ts() && r.dom.focus({ preventScroll: !0 }), requestAnimationFrame(() => {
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
  const l = Ff(i.doc, n) || t.state.selection, a = t.state.selection.eq(l);
  return o && (a || i.setSelection(l), a && i.storedMarks && i.setStoredMarks(i.storedMarks), s()), !0;
}, _f = (n, e) => (t) => n.every((r, i) => e(r, {
  ...t,
  index: i
})), Kf = (n, e) => ({ tr: t, commands: r }) => r.insertContentAt({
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
function Zr(n) {
  if (typeof window > "u") throw new Error("[tiptap error]: there is no window object available, so this function cannot be used");
  const e = `<body>${n}</body>`, t = new window.DOMParser().parseFromString(e, "text/html").body;
  return Ia(t);
}
function $a(n) {
  return typeof (n == null ? void 0 : n.nodesBetween) == "function";
}
function fr(n, e, t) {
  if ($a(n)) return n;
  const r = typeof n == "object" && n !== null;
  t = {
    slice: !0,
    parseOptions: {},
    ...t
  };
  const i = typeof n == "string";
  if (r) try {
    if (Array.isArray(n) && n.length > 0) return G.fromArray(n.map((s) => e.nodeFromJSON(s)));
    const o = e.nodeFromJSON(n);
    return t.errorOnInvalidContent && o.check(), o;
  } catch (o) {
    if (t.errorOnInvalidContent) throw new Error("[tiptap error]: Invalid JSON content", { cause: o });
    return console.warn("[tiptap warn]: Invalid content.", "Passed value:", n, "Error:", o), fr("", e, t);
  }
  if (i) {
    if (t.errorOnInvalidContent) {
      let s = !1, l = "";
      const a = new kd({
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
      if (t.slice ? ir.fromSchema(a).parseSlice(Zr(n), t.parseOptions) : ir.fromSchema(a).parse(Zr(n), t.parseOptions), t.errorOnInvalidContent && s) throw new Error("[tiptap error]: Invalid HTML content", { cause: /* @__PURE__ */ new Error(`Invalid element found: ${l}`) });
    }
    const o = ir.fromSchema(e);
    return t.slice ? o.parseSlice(Zr(n), t.parseOptions).content : o.parse(Zr(n), t.parseOptions);
  }
  return fr("", e, t);
}
function Da(n) {
  return !("type" in n);
}
function La(n, e, t) {
  const r = n.steps.length - 1;
  if (r < e) return;
  const i = n.steps[r];
  if (!(i instanceof kt || i instanceof Tt)) return;
  const o = n.mapping.maps[r];
  let s = 0;
  o.forEach((l, a, u, c) => {
    s === 0 && (s = c);
  }), n.setSelection(tr.near(n.doc.resolve(s), t));
}
const jf = (n, e, t) => ({ tr: r, dispatch: i, editor: o }) => {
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
      fr(e, o.schema, {
        parseOptions: u,
        errorOnInvalidContent: !0
      });
    } catch (v) {
      a(v);
    }
    try {
      var s;
      l = fr(e, o.schema, {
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
    }, h = !0, p = !0;
    const m = Da(l) ? l.content : [l];
    if (m.forEach((v) => {
      v.check(), h = h ? v.isText && v.marks.length === 0 : !1, p = p ? v.isBlock : !1;
    }), c === d && p) {
      const { parent: v } = r.doc.resolve(c);
      v.isTextblock && !v.type.spec.code && !v.childCount && (c -= 1, d += 1);
    }
    let g;
    if (h)
      Array.isArray(e) ? g = e.map((v) => v.text || "").join("") : $a(e) ? g = m.map((v) => {
        var b;
        return (b = v.text) !== null && b !== void 0 ? b : "";
      }).join("") : typeof e == "object" && e && e.text ? g = e.text : g = e, r.insertText(g, c, d);
    else {
      g = G.from(m);
      const v = r.doc.resolve(c), b = v.node(), k = v.parentOffset === 0, E = b.isText || b.isTextblock, w = b.content.size > 0;
      k && E && w && p && (c = Math.max(0, c - 1)), r.replaceWith(c, d, m);
    }
    t.updateSelection && La(r, r.steps.length - 1, -1), t.applyInputRules && r.setMeta("applyInputRules", {
      from: c,
      text: g
    }), t.applyPasteRules && r.setMeta("applyPasteRules", {
      from: c,
      text: g
    });
  }
  return !0;
};
function Pa(n) {
  for (let e = 0; e < n.edgeCount; e += 1) {
    const { type: t } = n.edge(e);
    if (t.isTextblock && !t.hasRequiredAttrs()) return t;
  }
  return null;
}
const Wf = (n = {}) => ({ tr: e, dispatch: t, editor: r }) => {
  const { pos: i, attrs: o, content: s, updateSelection: l = !0 } = n;
  let a;
  typeof i == "number" ? a = e.doc.resolve(i) : i ? a = i : a = e.selection.$from;
  const u = Pa(a.parent.contentMatchAt(a.index()));
  if (!u) return !1;
  const c = Object.keys(u.spec.attrs || {}), d = o ? Object.fromEntries(Object.entries(o).filter(([p]) => c.includes(p))) : {};
  let h;
  if (s) {
    const p = fr(s, r.schema);
    h = u.createAndFill(d, p);
  } else h = u.createAndFill(d);
  return h ? (t && (e.insert(a.pos, h), l && La(e, e.steps.length - 1, -1)), !0) : !1;
}, qf = () => ({ state: n, dispatch: e }) => tf(n, e), Vf = () => ({ state: n, dispatch: e }) => nf(n, e), Jf = () => ({ state: n, dispatch: e }) => ma(n, e), Yf = () => ({ state: n, dispatch: e }) => va(n, e), Uf = () => ({ state: n, dispatch: e, tr: t }) => {
  try {
    const r = $i(n.doc, n.selection.$from.pos, -1);
    return r == null ? !1 : (t.join(r, 2), e && e(t), !0);
  } catch {
    return !1;
  }
}, Gf = () => ({ state: n, dispatch: e, tr: t }) => {
  try {
    const r = $i(n.doc, n.selection.$from.pos, 1);
    return r == null ? !1 : (t.join(r, 2), e && e(t), !0);
  } catch {
    return !1;
  }
}, Xf = () => ({ state: n, dispatch: e }) => Zd(n, e), Qf = () => ({ state: n, dispatch: e }) => ef(n, e);
function za() {
  return typeof navigator < "u" ? /Mac/.test(navigator.platform) : !1;
}
function Zf(n) {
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
      wi() || za() ? s = !0 : i = !0;
    else throw new Error(`Unrecognized modifier name: ${a}`);
  }
  return r && (t = `Alt-${t}`), i && (t = `Ctrl-${t}`), s && (t = `Meta-${t}`), o && (t = `Shift-${t}`), t;
}
const eh = (n) => ({ editor: e, view: t, tr: r, dispatch: i }) => {
  const o = Zf(n).split(/-(?!$)/), s = o.find((u) => ![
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
function Po(n, e, t = {}) {
  const { from: r, to: i, empty: o } = n.selection, s = e ? Dt(e, n.schema) : null, l = [];
  n.doc.nodesBetween(r, i, (c, d) => {
    if (c.isText) return;
    const h = Math.max(r, d), p = Math.min(i, d + c.nodeSize);
    l.push({
      node: c,
      from: h,
      to: p
    });
  });
  const a = i - r, u = l.filter((c) => s ? s.name === c.node.type.name : !0).filter((c) => xi(c.node.attrs, t, { strict: !1 }));
  return o ? !!u.length : u.reduce((c, d) => c + d.to - d.from, 0) >= a;
}
const th = (n, e = {}) => ({ state: t, dispatch: r }) => Po(t, Dt(n, t.schema), e) ? rf(t, r) : !1, nh = () => ({ state: n, dispatch: e }) => Sa(n, e), rh = (n) => ({ state: e, dispatch: t }) => {
  const r = Dt(n, e.schema);
  return gf(r)(e, t);
}, ih = () => ({ state: n, dispatch: e }) => wa(n, e);
function Oa(n, e) {
  return e.nodes[n] ? "node" : e.marks[n] ? "mark" : null;
}
function Es(n, e) {
  const t = typeof e == "string" ? [e] : e;
  return Object.keys(n).reduce((r, i) => (t.includes(i) || (r[i] = n[i]), r), {});
}
const oh = (n, e) => ({ tr: t, state: r, dispatch: i }) => {
  let o = null, s = null;
  const l = Oa(typeof n == "string" ? n : n.name, r.schema);
  if (!l) return !1;
  l === "node" && (o = Dt(n, r.schema)), l === "mark" && (s = In(n, r.schema));
  let a = !1;
  return t.selection.ranges.forEach((u) => {
    r.doc.nodesBetween(u.$from.pos, u.$to.pos, (c, d) => {
      o && o === c.type && (a = !0, i && t.setNodeMarkup(d, void 0, Es(c.attrs, e))), s && c.marks.length && c.marks.forEach((h) => {
        s === h.type && (a = !0, i && t.addMark(d, d + c.nodeSize, s.create(Es(h.attrs, e))));
      });
    });
  }), a;
}, sh = () => ({ tr: n, dispatch: e }) => (e && n.scrollIntoView(), !0), lh = () => ({ tr: n, dispatch: e }) => {
  if (e) {
    const t = new kc(n.doc);
    n.setSelection(t);
  }
  return !0;
}, ah = () => ({ state: n, dispatch: e }) => ya(n, e), ch = () => ({ state: n, dispatch: e }) => xa(n, e), uh = () => ({ state: n, dispatch: e }) => af(n, e), dh = () => ({ state: n, dispatch: e }) => df(n, e), fh = () => ({ state: n, dispatch: e }) => uf(n, e);
function hh(n, e, t = {}, r = {}) {
  return fr(n, e, {
    slice: !1,
    parseOptions: t,
    errorOnInvalidContent: r.errorOnInvalidContent
  });
}
const ph = (n, { errorOnInvalidContent: e, emitUpdate: t = !0, parseOptions: r = {} } = {}) => ({ editor: i, tr: o, dispatch: s, commands: l }) => {
  const { doc: a } = o;
  if (r.preserveWhitespace !== "full") {
    const u = hh(n, i.schema, r, { errorOnInvalidContent: e ?? i.options.enableContentCheck });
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
function mh(n, e) {
  const t = In(e, n.schema), { from: r, to: i, empty: o } = n.selection, s = [];
  o ? (n.storedMarks && s.push(...n.storedMarks), s.push(...n.selection.$head.marks())) : n.doc.nodesBetween(r, i, (a) => {
    s.push(...a.marks);
  });
  const l = s.find((a) => a.type.name === t.name);
  return l ? { ...l.attrs } : {};
}
function gh(n, e) {
  const t = new Gd(n);
  return e.forEach((r) => {
    r.steps.forEach((i) => {
      t.step(i);
    });
  }), t;
}
function yh(n, e) {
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
function zo(n) {
  return (e) => yh(e.$from, n);
}
function zr(n, e, t) {
  return n.config[e] === void 0 && n.parent ? zr(n.parent, e, t) : typeof n.config[e] == "function" ? n.config[e].bind({
    ...t,
    parent: n.parent ? zr(n.parent, e, t) : null
  }) : n.config[e];
}
function bh(n) {
  return typeof n == "function";
}
function so(n, e = void 0, ...t) {
  return bh(n) ? e ? n.bind(e)(...t) : n(...t) : n;
}
function Fa(n) {
  return {
    baseExtensions: n.filter((e) => e.type === "extension"),
    nodeExtensions: n.filter((e) => e.type === "node"),
    markExtensions: n.filter((e) => e.type === "mark")
  };
}
function vh(n, e, t) {
  const { from: r, to: i } = e, { blockSeparator: o = `

`, textSerializers: s = {} } = t || {};
  let l = "";
  return n.nodesBetween(r, i, (a, u, c, d) => {
    a.isBlock && u > r && (l += o);
    const h = s == null ? void 0 : s[a.type.name];
    if (h)
      return c && (l += h({
        node: a,
        pos: u,
        parent: c,
        index: d,
        range: e
      })), !1;
    if (a.isText) {
      var p;
      l += a == null || (p = a.text) === null || p === void 0 ? void 0 : p.slice(Math.max(r, u) - u, i - u);
    }
  }), l;
}
function xh(n) {
  return Object.fromEntries(Object.entries(n.nodes).filter(([, e]) => e.spec.toText).map(([e, t]) => [e, t.spec.toText]));
}
function wh(n, e = JSON.stringify) {
  const t = {};
  return n.filter((r) => {
    const i = e(r);
    return Object.prototype.hasOwnProperty.call(t, i) ? !1 : t[i] = !0;
  });
}
function kh(n) {
  const e = wh(n);
  return e.length === 1 ? e : e.filter((t, r) => !e.filter((i, o) => o !== r).some((i) => t.oldRange.from >= i.oldRange.from && t.oldRange.to <= i.oldRange.to && t.newRange.from >= i.newRange.from && t.newRange.to <= i.newRange.to));
}
function Sh(n) {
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
      const u = e.slice(o).map(l, -1), c = e.slice(o).map(a), d = e.invert().map(u, -1), h = e.invert().map(c);
      r.push({
        oldRange: {
          from: d,
          to: h
        },
        newRange: {
          from: u,
          to: c
        }
      });
    });
  }), kh(r);
}
function ii(n, e, t) {
  return Object.fromEntries(Object.entries(t).filter(([r]) => {
    const i = n.find((o) => o.type === e && o.name === r);
    return i ? i.attribute.keepOnSplit : !1;
  }));
}
function Ch(n, e, t = {}) {
  const { empty: r, ranges: i } = n.selection, o = e ? In(e, n.schema) : null;
  if (r) return !!(n.storedMarks || n.selection.$from.marks()).filter((c) => o ? o.name === c.type.name : !0).find((c) => xi(c.attrs, t, { strict: !1 }));
  let s = 0;
  const l = [];
  if (i.forEach(({ $from: c, $to: d }) => {
    const h = c.pos, p = d.pos;
    n.doc.nodesBetween(h, p, (m, g) => {
      if (o && m.inlineContent && !m.type.allowsMarkType(o)) return !1;
      if (!m.isText && !m.marks.length) return;
      const v = Math.max(h, g), b = Math.min(p, g + m.nodeSize), k = b - v;
      s += k, l.push(...m.marks.map((E) => ({
        mark: E,
        from: v,
        to: b
      })));
    });
  }), s === 0) return !1;
  const a = l.filter((c) => o ? o.name === c.mark.type.name : !0).filter((c) => xi(c.mark.attrs, t, { strict: !1 })).reduce((c, d) => c + d.to - d.from, 0), u = l.filter((c) => o ? c.mark.type !== o && c.mark.type.excludes(o) : !0).reduce((c, d) => c + d.to - d.from, 0);
  return (a > 0 ? a + u : a) >= s;
}
function Vi(n, e) {
  const { nodeExtensions: t } = Fa(e), r = t.find((o) => o.name === n);
  if (!r) return !1;
  const i = so(zr(r, "group", {
    name: r.name,
    options: r.options,
    storage: r.storage
  }));
  return typeof i != "string" ? !1 : i.split(" ").includes("list");
}
function Ba(n, { checkChildren: e = !0, ignoreWhitespace: t = !1 } = {}) {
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
      i !== !1 && (Ba(o, {
        ignoreWhitespace: t,
        checkChildren: e
      }) || (i = !1));
    }), i;
  }
  return !1;
}
function Nh(n, e, t) {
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
    return n.doc.nodesBetween(l.pos, a.pos, (c, d, h) => {
      if (u) return !1;
      if (c.isInline) {
        const p = !h || h.type.allowsMarkType(t), m = !!t.isInSet(c.marks) || !c.marks.some((g) => g.type.excludes(t));
        u = p && m;
      }
      return !u;
    }), u;
  });
}
const Th = (n, e = {}) => ({ tr: t, state: r, dispatch: i }) => {
  const { selection: o } = t, { empty: s, ranges: l } = o, a = In(n, r.schema);
  if (i)
    if (s) {
      const u = mh(r, a);
      t.addStoredMark(a.create({
        ...u,
        ...e
      }));
    } else l.forEach((u) => {
      const c = u.$from.pos, d = u.$to.pos;
      r.doc.nodesBetween(c, d, (h, p) => {
        const m = Math.max(p, c), g = Math.min(p + h.nodeSize, d);
        h.marks.find((v) => v.type === a) ? h.marks.forEach((v) => {
          a === v.type && t.addMark(m, g, a.create({
            ...v.attrs,
            ...e
          }));
        }) : t.addMark(m, g, a.create(e));
      });
    });
  return Nh(r, t, a);
}, Eh = (n, e) => ({ tr: t }) => (t.setMeta(n, e), !0), Mh = (n, e = {}) => ({ state: t, dispatch: r, chain: i }) => {
  const o = Dt(n, t.schema);
  let s;
  return t.selection.$anchor.sameParent(t.selection.$head) && (s = t.selection.$anchor.parent.attrs), o.isTextblock ? i().command(({ commands: l }) => Ss(o, {
    ...s,
    ...e
  })(t) ? !0 : l.clearNodes()).command(({ state: l }) => Ss(o, {
    ...s,
    ...e
  })(l, r)).run() : (console.warn('[tiptap warn]: Currently "setNode()" only supports text block nodes.'), !1);
}, Ah = (n) => ({ tr: e, dispatch: t }) => {
  if (t) {
    const { doc: r } = e, i = On(n, 0, r.content.size), o = lr.create(r, i);
    e.setSelection(o);
  }
  return !0;
}, Rh = (n, e) => ({ tr: t, state: r, dispatch: i }) => {
  const { selection: o } = r;
  let s, l;
  return typeof e == "number" ? (s = e, l = e) : e && "from" in e && "to" in e ? (s = e.from, l = e.to) : (s = o.from, l = o.to), i && t.doc.nodesBetween(s, l, (a, u) => {
    a.isText || t.setNodeMarkup(u, void 0, {
      ...a.attrs,
      dir: n
    });
  }), !0;
}, Ih = (n) => ({ tr: e, dispatch: t }) => {
  if (t) {
    const { doc: r } = e, { from: i, to: o } = typeof n == "number" ? {
      from: n,
      to: n
    } : n, s = Gt.atStart(r).from, l = Gt.atEnd(r).to, a = On(i, s, l), u = On(o, s, l), c = Gt.create(r, a, u);
    e.setSelection(c);
  }
  return !0;
}, $h = (n) => ({ state: e, dispatch: t }) => {
  const r = Dt(n, e.schema);
  return vf(r)(e, t);
};
function Ms(n, e) {
  const t = n.storedMarks || n.selection.$to.parentOffset && n.selection.$from.marks();
  if (t) {
    const r = t.filter((i) => e == null ? void 0 : e.includes(i.type.name));
    n.tr.ensureMarks(r);
  }
}
const Dh = ({ keepMarks: n = !0 } = {}) => ({ tr: e, state: t, dispatch: r, editor: i }) => {
  const { selection: o, doc: s } = e, { $from: l, $to: a } = o, u = i.extensionManager.attributes, c = ii(u, l.node().type.name, l.node().attrs);
  if (o instanceof lr && o.node.isBlock)
    return !l.parentOffset || !yn(s, l.pos) ? !1 : (r && (n && Ms(t, i.extensionManager.splittableMarks), e.split(l.pos).scrollIntoView()), !0);
  if (!l.parent.isBlock) return !1;
  const d = a.parentOffset === a.parent.content.size, h = l.depth === 0 ? void 0 : Pa(l.node(-1).contentMatchAt(l.indexAfter(-1)));
  let p = d && h ? [{
    type: h,
    attrs: c
  }] : void 0, m = yn(e.doc, e.mapping.map(l.pos), 1, p);
  if (!p && !m && yn(e.doc, e.mapping.map(l.pos), 1, h ? [{ type: h }] : void 0) && (m = !0, p = h ? [{
    type: h,
    attrs: c
  }] : void 0), r) {
    if (m && (o instanceof Gt && e.deleteSelection(), e.split(e.mapping.map(l.pos), 1, p), h && !d && !l.parentOffset && l.parent.type !== h)) {
      const g = e.mapping.map(l.before()), v = e.doc.resolve(g);
      l.node(-1).canReplaceWith(v.index(), v.index() + 1, h) && e.setNodeMarkup(e.mapping.map(l.before()), h);
    }
    n && Ms(t, i.extensionManager.splittableMarks), e.scrollIntoView();
  }
  return m;
}, Lh = (n, e = {}) => ({ tr: t, state: r, dispatch: i, editor: o }) => {
  const s = Dt(n, r.schema), { $from: l, $to: a } = r.selection, u = r.selection.node;
  if (u && u.isBlock || l.depth < 2 || !l.sameParent(a)) return !1;
  const c = l.node(-1);
  if (c.type !== s) return !1;
  const d = o.extensionManager.attributes;
  if (l.parent.content.size === 0 && l.node(-1).childCount === l.indexAfter(-1)) {
    if (l.depth === 2 || l.node(-3).type !== s || l.index(-2) !== l.node(-2).childCount - 1) return !1;
    if (i) {
      var h;
      let b = G.empty;
      const k = l.index(-1) ? 1 : l.index(-2) ? 2 : 3;
      for (let j = l.depth - k; j >= l.depth - 3; j -= 1) b = G.from(l.node(j).copy(b));
      const E = l.indexAfter(-1) < l.node(-2).childCount ? 1 : l.indexAfter(-2) < l.node(-3).childCount ? 2 : 3, w = {
        ...ii(d, l.node().type.name, l.node().attrs),
        ...e
      }, M = ((h = s.contentMatch.defaultType) === null || h === void 0 ? void 0 : h.createAndFill(w)) || void 0;
      b = b.append(G.from(s.createAndFill(null, M) || void 0));
      const C = l.before(l.depth - (k - 1));
      t.replace(C, l.after(-E), new be(b, 4 - k, 0));
      let z = -1;
      t.doc.nodesBetween(C, t.doc.content.size, (j, x) => {
        if (z > -1) return !1;
        j.isTextblock && j.content.size === 0 && (z = x + 1);
      }), z > -1 && t.setSelection(Gt.near(t.doc.resolve(z))), t.scrollIntoView();
    }
    return !0;
  }
  const p = a.pos === l.end() ? c.contentMatchAt(0).defaultType : null, m = {
    ...ii(d, c.type.name, c.attrs),
    ...e
  }, g = {
    ...ii(d, l.node().type.name, l.node().attrs),
    ...e
  };
  t.delete(l.pos, a.pos);
  const v = p ? [{
    type: s,
    attrs: m
  }, {
    type: p,
    attrs: g
  }] : [{
    type: s,
    attrs: m
  }];
  if (!yn(t.doc, l.pos, 2)) return !1;
  if (i) {
    const { selection: b, storedMarks: k } = r, { splittableMarks: E } = o.extensionManager, w = k || b.$to.parentOffset && b.$from.marks();
    if (t.split(l.pos, 2, v).scrollIntoView(), !w || !i) return !0;
    const M = w.filter((C) => E.includes(C.type.name));
    t.ensureMarks(M);
  }
  return !0;
};
function As(n) {
  return !n || n === "1" ? null : n;
}
function Ha(n, e) {
  return As(n) === As(e);
}
const Ji = (n, e) => {
  const t = zo((o) => o.type === e)(n.selection);
  if (!t) return !0;
  const r = n.doc.resolve(Math.max(0, t.pos - 1)).before(t.depth);
  if (r === void 0) return !0;
  const i = n.doc.nodeAt(r);
  return !(t.node.type === (i == null ? void 0 : i.type) && Wn(n.doc, t.pos)) || !Ha(t.node.attrs.type, i == null ? void 0 : i.attrs.type) || n.join(t.pos), !0;
}, Yi = (n, e) => {
  const t = zo((o) => o.type === e)(n.selection);
  if (!t) return !0;
  const r = n.doc.resolve(t.start).after(t.depth);
  if (r === void 0) return !0;
  const i = n.doc.nodeAt(r);
  return !(t.node.type === (i == null ? void 0 : i.type) && Wn(n.doc, r)) || !Ha(t.node.attrs.type, i == null ? void 0 : i.attrs.type) || n.join(r), !0;
};
function Ph(n) {
  const e = n.doc, t = e.firstChild;
  if (!t) return null;
  const r = e.resolve(1), i = e.resolve(t.nodeSize - 1);
  return Gt.between(r, i);
}
const zh = (n, e, t, r = {}) => ({ editor: i, tr: o, state: s, dispatch: l, chain: a, commands: u, can: c }) => {
  const { extensions: d, splittableMarks: h } = i.extensionManager, p = Dt(n, s.schema), m = Dt(e, s.schema), { selection: g, storedMarks: v } = s, { $from: b, $to: k } = g, E = b.blockRange(k), w = v || g.$to.parentOffset && g.$from.marks();
  if (!E) return !1;
  const M = zo((U) => Vi(U.type.name, d))(g), C = g.from === 0 && g.to === s.doc.content.size, z = s.doc.content.content, j = z.length === 1 ? z[0] : null, x = C && j && Vi(j.type.name, d) ? {
    node: j,
    pos: 0
  } : null, W = M ?? x, F = !!M && E.depth >= 1 && E.depth - M.depth <= 1, q = !!x;
  if ((F || q) && W) {
    if (W.node.type === p)
      return C && q ? a().command(({ tr: U, dispatch: te }) => {
        const re = Ph(U);
        return re ? (U.setSelection(re), te && te(U), !0) : !1;
      }).liftListItem(m).run() : u.liftListItem(m);
    if (Vi(W.node.type.name, d) && p.validContent(W.node.content)) return a().command(() => (o.setNodeMarkup(W.pos, p), !0)).command(() => Ji(o, p)).command(() => Yi(o, p)).run();
  }
  return !t || !w || !l ? a().command(() => c().wrapInList(p, r) ? !0 : u.clearNodes()).wrapInList(p, r).command(() => Ji(o, p)).command(() => Yi(o, p)).run() : a().command(() => {
    const U = c().wrapInList(p, r), te = w.filter((re) => h.includes(re.type.name));
    return o.ensureMarks(te), U ? !0 : u.clearNodes();
  }).wrapInList(p, r).command(() => Ji(o, p)).command(() => Yi(o, p)).run();
}, Oh = (n, e = {}, t = {}) => ({ state: r, commands: i }) => {
  const { extendEmptyMarkRange: o = !1 } = t, s = In(n, r.schema);
  return Ch(r, s, e) ? i.unsetMark(s, { extendEmptyMarkRange: o }) : i.setMark(s, e);
}, Fh = (n, e, t = {}) => ({ state: r, commands: i }) => {
  const o = Dt(n, r.schema), s = Dt(e, r.schema), l = Po(r, o, t);
  let a;
  return r.selection.$anchor.sameParent(r.selection.$head) && (a = r.selection.$anchor.parent.attrs), l ? i.setNode(s, a) : i.setNode(o, {
    ...a,
    ...t
  });
}, Bh = (n, e = {}) => ({ state: t, commands: r }) => {
  const i = Dt(n, t.schema);
  return Po(t, i, e) ? r.lift(i) : r.wrapIn(i, e);
}, Hh = () => ({ state: n, dispatch: e }) => {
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
}, _h = (n = {}) => ({ tr: e, dispatch: t, editor: r }) => {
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
}, Kh = (n, e = {}) => ({ tr: t, state: r, dispatch: i }) => {
  const { extendEmptyMarkRange: o = !1 } = e, { selection: s } = t, l = In(n, r.schema), { $from: a, empty: u, ranges: c } = s;
  if (!i) return !0;
  if (u && o) {
    var d;
    let { from: h, to: p } = s;
    const m = Aa(a, l, (d = a.marks().find((g) => g.type === l)) === null || d === void 0 ? void 0 : d.attrs);
    m && (h = m.from, p = m.to), t.removeMark(h, p, l);
  } else c.forEach((h) => {
    t.removeMark(h.$from.pos, h.$to.pos, l);
  });
  return t.removeStoredMark(l), !0;
}, jh = (n) => ({ tr: e, state: t, dispatch: r }) => {
  const { selection: i } = t;
  let o, s;
  return typeof n == "number" ? (o = n, s = n) : n && "from" in n && "to" in n ? (o = n.from, s = n.to) : (o = i.from, s = i.to), r && e.doc.nodesBetween(o, s, (l, a) => {
    if (l.isText) return;
    const u = { ...l.attrs };
    delete u.dir, e.setNodeMarkup(a, void 0, u);
  }), !0;
}, Wh = (n, e = {}) => ({ tr: t, state: r, dispatch: i }) => {
  let o = null, s = null;
  const l = Oa(typeof n == "string" ? n : n.name, r.schema);
  if (!l) return !1;
  l === "node" && (o = Dt(n, r.schema)), l === "mark" && (s = In(n, r.schema));
  let a = !1;
  return t.selection.ranges.forEach((u) => {
    const c = u.$from.pos, d = u.$to.pos;
    let h, p, m, g;
    t.selection.empty ? r.doc.nodesBetween(c, d, (v, b) => {
      o && o === v.type && (a = !0, m = Math.max(b, c), g = Math.min(b + v.nodeSize, d), h = b, p = v);
    }) : r.doc.nodesBetween(c, d, (v, b) => {
      b < c && o && o === v.type && (a = !0, m = Math.max(b, c), g = Math.min(b + v.nodeSize, d), h = b, p = v), b >= c && b <= d && (o && o === v.type && (a = !0, i && t.setNodeMarkup(b, void 0, {
        ...v.attrs,
        ...e
      })), s && v.marks.length && v.marks.forEach((k) => {
        if (s === k.type && (a = !0, i)) {
          const E = Math.max(b, c), w = Math.min(b + v.nodeSize, d);
          t.addMark(E, w, s.create({
            ...k.attrs,
            ...e
          }));
        }
      }));
    }), p && (h !== void 0 && i && t.setNodeMarkup(h, void 0, {
      ...p.attrs,
      ...e
    }), s && p.marks.length && p.marks.forEach((v) => {
      s === v.type && i && t.addMark(m, g, s.create({
        ...v.attrs,
        ...e
      }));
    }));
  }), a;
}, qh = new an("__tiptap_decorations__"), Vh = (n) => ({ tr: e, dispatch: t }) => (t && e.setMeta(qh, {
  type: "force",
  name: n
}), !0), Jh = (n, e = {}) => ({ state: t, dispatch: r }) => {
  const i = Dt(n, t.schema);
  return ff(i, e)(t, r);
}, Yh = (n, e = {}) => ({ state: t, dispatch: r }) => {
  const i = Dt(n, t.schema);
  return hf(i, e)(t, r);
};
var Uh = /* @__PURE__ */ od({
  blur: () => wf,
  clearContent: () => kf,
  clearNodes: () => Sf,
  command: () => Cf,
  createParagraphNear: () => Nf,
  cut: () => Tf,
  deleteCurrentNode: () => Ef,
  deleteNode: () => Mf,
  deleteRange: () => Af,
  deleteSelection: () => $f,
  enter: () => Df,
  exitCode: () => Lf,
  extendMarkRange: () => zf,
  first: () => Of,
  focus: () => Hf,
  forEach: () => _f,
  insertContent: () => Kf,
  insertContentAt: () => jf,
  insertDefaultBlock: () => Wf,
  joinBackward: () => Jf,
  joinDown: () => Vf,
  joinForward: () => Yf,
  joinItemBackward: () => Uf,
  joinItemForward: () => Gf,
  joinTextblockBackward: () => Xf,
  joinTextblockForward: () => Qf,
  joinUp: () => qf,
  keyboardShortcut: () => eh,
  lift: () => th,
  liftEmptyBlock: () => nh,
  liftListItem: () => rh,
  newlineInCode: () => ih,
  resetAttributes: () => oh,
  scrollIntoView: () => sh,
  selectAll: () => lh,
  selectNodeBackward: () => ah,
  selectNodeForward: () => ch,
  selectParentNode: () => uh,
  selectTextblockEnd: () => dh,
  selectTextblockStart: () => fh,
  setContent: () => ph,
  setMark: () => Th,
  setMeta: () => Eh,
  setNode: () => Mh,
  setNodeSelection: () => Ah,
  setTextDirection: () => Rh,
  setTextSelection: () => Ih,
  sinkListItem: () => $h,
  splitBlock: () => Dh,
  splitListItem: () => Lh,
  toggleList: () => zh,
  toggleMark: () => Oh,
  toggleNode: () => Fh,
  toggleWrap: () => Bh,
  undoInputRule: () => Hh,
  unsetAllMarks: () => _h,
  unsetMark: () => Kh,
  unsetTextDirection: () => jh,
  updateAttributes: () => Wh,
  updateDecorations: () => Vh,
  wrapIn: () => Jh,
  wrapInList: () => Yh
});
typeof process < "u" && process.env.NODE_ENV;
function Gh(n) {
  return Object.prototype.toString.call(n).slice(8, -1);
}
function ei(n) {
  return Gh(n) !== "Object" ? !1 : n.constructor === Object && Object.getPrototypeOf(n) === Object.prototype;
}
function _a(n, e) {
  const t = { ...n };
  return ei(n) && ei(e) && Object.keys(e).forEach((r) => {
    ei(e[r]) && ei(n[r]) ? t[r] = _a(n[r], e[r]) : t[r] = e[r];
  }), t;
}
var Ka = class {
  constructor(n = {}) {
    this.type = "extendable", this.parent = null, this.child = null, this.name = "", this.config = { name: this.name }, this.config = {
      ...this.config,
      ...n
    }, this.name = this.config.name;
  }
  get options() {
    return { ...so(zr(this, "addOptions", { name: this.name })) };
  }
  get storage() {
    return { ...so(zr(this, "addStorage", {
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
}, Xh = class ja extends Ka {
  constructor(...e) {
    super(...e), this.type = "mark";
  }
  /**
  * Create a new Mark instance
  * @param config - Mark configuration object or a function that returns a configuration object
  */
  static create(e = {}) {
    const t = typeof e == "function" ? e() : e;
    return new ja(t);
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
}, Qt = class Wa extends Ka {
  constructor(...e) {
    super(...e), this.type = "extension";
  }
  /**
  * Create a new Extension instance
  * @param config - Extension configuration object or a function that returns a configuration object
  */
  static create(e = {}) {
    const t = typeof e == "function" ? e() : e;
    return new Wa(t);
  }
  configure(e) {
    return super.configure(e);
  }
  extend(e) {
    const t = typeof e == "function" ? e() : e;
    return super.extend(t);
  }
};
Qt.create({
  name: "clipboardTextSerializer",
  addOptions() {
    return { blockSeparator: void 0 };
  },
  addProseMirrorPlugins() {
    return [new vn({
      key: new an("clipboardTextSerializer"),
      props: { clipboardTextSerializer: () => {
        const { editor: n } = this, { state: e, schema: t } = n, { doc: r, selection: i } = e, o = xh(t), { blockSeparator: s } = this.options, l = {
          ...s !== void 0 ? { blockSeparator: s } : {},
          textSerializers: o
        };
        return [...i.ranges].sort((a, u) => a.$from.pos - u.$from.pos).map(({ $from: a, $to: u }) => vh(r, {
          from: a.pos,
          to: u.pos
        }, l)).join(s ?? `

`);
      } }
    })];
  }
});
Qt.create({
  name: "commands",
  addCommands() {
    return { ...Uh };
  }
});
Qt.create({
  name: "delete",
  onUpdate({ transaction: n, appendedTransactions: e }) {
    var t, r;
    const i = () => {
      var o, s, l;
      if ((o = (s = this.editor.options.coreExtensionOptions) === null || s === void 0 || (s = s.delete) === null || s === void 0 || (l = s.filterTransaction) === null || l === void 0 ? void 0 : l.call(s, n)) !== null && o !== void 0 ? o : n.getMeta("y-sync$")) return;
      const a = gh(n.before, [n, ...e]);
      Sh(a).forEach((c) => {
        a.mapping.mapResult(c.oldRange.from).deletedAfter && a.mapping.mapResult(c.oldRange.to).deletedBefore && a.before.nodesBetween(c.oldRange.from, c.oldRange.to, (d, h) => {
          const p = h + d.nodeSize - 2, m = c.oldRange.from <= h && p <= c.oldRange.to;
          this.editor.emit("delete", {
            type: "node",
            node: d,
            from: h,
            to: p,
            newFrom: a.mapping.map(h),
            newTo: a.mapping.map(p),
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
        if (c instanceof rn) {
          var h, p;
          const m = u.slice(d).map(c.from, -1), g = u.slice(d).map(c.to), v = u.invert().map(m, -1), b = u.invert().map(g), k = m > 0 ? (h = a.doc.nodeAt(m - 1)) === null || h === void 0 ? void 0 : h.marks.some((w) => w.eq(c.mark)) : !1, E = (p = a.doc.nodeAt(g)) === null || p === void 0 ? void 0 : p.marks.some((w) => w.eq(c.mark));
          this.editor.emit("delete", {
            type: "mark",
            mark: c.mark,
            from: c.from,
            to: c.to,
            deletedRange: {
              from: v,
              to: b
            },
            newRange: {
              from: m,
              to: g
            },
            partial: !!(E || k),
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
Qt.create({
  name: "drop",
  addProseMirrorPlugins() {
    return [new vn({
      key: new an("tiptapDrop"),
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
Qt.create({
  name: "editable",
  addProseMirrorPlugins() {
    return [new vn({
      key: new an("editable"),
      props: { editable: () => this.editor.options.editable }
    })];
  }
});
const Qh = new an("focusEvents");
Qt.create({
  name: "focusEvents",
  addProseMirrorPlugins() {
    const { editor: n } = this;
    return [new vn({
      key: Qh,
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
Qt.create({
  name: "keymap",
  addKeyboardShortcuts() {
    const n = () => this.editor.commands.first(({ commands: s }) => [
      () => s.undoInputRule(),
      () => s.command(({ tr: l }) => {
        const { selection: a, doc: u } = l, { empty: c, $anchor: d } = a, { pos: h, parent: p } = d, m = d.parent.isTextblock && h > 0 ? l.doc.resolve(h - 1) : d, g = m.parent.type.spec.isolating, v = d.pos - d.parentOffset, b = g && m.parent.childCount === 1 ? v === d.pos : tr.atStart(u).from === h;
        return !c || !p.type.isTextblock || p.textContent.length || !b || b && d.parent.type.name === "paragraph" ? !1 : s.clearNodes();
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
    return wi() || za() ? o : i;
  },
  addProseMirrorPlugins() {
    return [new vn({
      key: new an("clearDocument"),
      appendTransaction: (n, e, t) => {
        if (n.some((p) => p.getMeta("composition"))) return;
        const r = n.some((p) => p.docChanged) && !e.doc.eq(t.doc), i = n.some((p) => p.getMeta("preventClearDocument"));
        if (!r || i) return;
        const { empty: o, from: s, to: l } = e.selection, a = tr.atStart(e.doc).from, u = tr.atEnd(e.doc).to;
        if (o || !(s === a && l === u) || !Ba(t.doc)) return;
        const c = t.tr, d = Ta({
          state: t,
          transaction: c
        }), { commands: h } = new xf({
          editor: this.editor,
          state: d
        });
        if (h.clearNodes(), !!c.steps.length)
          return c;
      }
    })];
  }
});
Qt.create({
  name: "paste",
  addProseMirrorPlugins() {
    return [new vn({
      key: new an("tiptapPaste"),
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
Qt.create({
  name: "tabindex",
  addOptions() {
    return { value: void 0 };
  },
  addProseMirrorPlugins() {
    return [new vn({
      key: new an("tabindex"),
      props: { attributes: () => {
        var n;
        return !this.editor.isEditable && this.options.value === void 0 ? {} : { tabindex: (n = this.options.value) !== null && n !== void 0 ? n : "0" };
      } }
    })];
  }
});
Qt.create({
  name: "textDirection",
  addOptions() {
    return { direction: void 0 };
  },
  addGlobalAttributes() {
    if (!this.options.direction) return [];
    const { nodeExtensions: n } = Fa(this.extensions);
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
      key: new an("textDirection"),
      props: { attributes: () => {
        const n = this.options.direction;
        return n ? { dir: n } : {};
      } }
    })];
  }
});
const Zh = /* @__PURE__ */ new Set(["b", "strong", "i", "em", "u", "s", "strike", "br", "div", "p", "span", "a"]), ep = /* @__PURE__ */ new Set([
  "font-family",
  "font-size",
  "font-weight",
  "font-style",
  "text-decoration",
  "text-align",
  "color"
]), tp = /^(https?:\/\/|mailto:)/i;
function np(n) {
  if (!n) return "";
  const e = [];
  for (const t of n.split(";")) {
    const r = t.indexOf(":");
    if (r < 0) continue;
    const i = t.slice(0, r).trim().toLowerCase(), o = t.slice(r + 1).trim();
    ep.has(i) && o && e.push(`${i}: ${o}`);
  }
  return e.join("; ");
}
function lo(n) {
  if (n.nodeType === Node.TEXT_NODE) return n;
  if (n.nodeType !== Node.ELEMENT_NODE) return document.createTextNode("");
  const e = n, t = e.tagName.toLowerCase(), r = () => {
    const l = document.createDocumentFragment();
    for (const a of Array.from(e.childNodes)) l.appendChild(lo(a));
    return l;
  };
  if (!Zh.has(t)) return r();
  if (t === "a") {
    const l = e.getAttribute("href") || "";
    if (!tp.test(l)) return r();
  }
  const i = document.createElement(t), o = e.getAttribute("style"), s = np(o || "");
  if (s && i.setAttribute("style", s), t === "span") {
    const l = e.getAttribute("data-text-style");
    l && i.setAttribute("data-text-style", l);
  }
  if (t === "a") {
    i.setAttribute("href", e.getAttribute("href"));
    const l = e.getAttribute("target"), a = e.getAttribute("rel");
    l && i.setAttribute("target", l), a && i.setAttribute("rel", a);
  }
  for (const l of Array.from(e.childNodes)) i.appendChild(lo(l));
  return i;
}
function qa(n) {
  return n.replace(/&nbsp;/g, " ").replace(/\u00A0/g, " ");
}
function rp(n) {
  const e = qa(n);
  if (!e || !e.includes("<")) return e;
  const t = document.createElement("template");
  t.innerHTML = e;
  const r = document.createDocumentFragment();
  for (const s of Array.from(t.content.childNodes)) r.appendChild(lo(s));
  const i = document.createElement("div");
  return i.appendChild(r), i.innerHTML.replace(/<strong(\s|>)/gi, "<b$1").replace(/<\/strong>/gi, "</b>").replace(/<em(\s|>)/gi, "<i$1").replace(/<\/em>/gi, "</i>").replace(/<p([^>]*)><\/p>/gi, "<p$1><br></p>");
}
function Vm(n) {
  const e = qa(n);
  if (!e || !e.includes("<")) return e;
  const t = document.createElement("template");
  return t.innerHTML = e, (t.content.textContent || "").replace(/\u00A0/g, " ").replace(/[ \t]+\n/g, `
`).replace(/\n{3,}/g, `

`).trim();
}
function Jm(n) {
  return n.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
function ip(n) {
  return n.replace(/<span data-type="token"[^>]*>\{\{([^{}]+)\}\}<\/span>/g, "{{$1}}");
}
function Rs(n) {
  return n.replace(/\{\{([^{}]+)\}\}/g, (e, t) => `<span data-type="token" data-field="${t}">{{${t}}}</span>`);
}
const op = { text: "#52525b" }, sp = ({ node: n, selected: e, extension: t, editor: r, view: i, getPos: o }) => {
  var h;
  const s = n.attrs.field ?? "", l = t.options, a = ((h = l.resolve) == null ? void 0 : h.call(l, s)) ?? null, u = (a == null ? void 0 : a.color) ?? op, c = (a == null ? void 0 : a.label) ?? `{{${s}}}`, d = a == null ? void 0 : a.nested;
  return /* @__PURE__ */ f(
    vc,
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
      onMouseDown: (p) => {
        var b;
        if (p.button !== 0 || !r.isEditable) return;
        p.preventDefault(), r.isFocused || r.commands.focus();
        const m = typeof o == "function" ? o() : null;
        if (m == null) return;
        const g = i.state.doc.resolve(m), v = g.nodeAfter;
        v && lr.isSelectable(v) && i.dispatch(i.state.tr.setSelection(new lr(g))), (b = l.onTokenClick) == null || b.call(l, s, p.currentTarget.getBoundingClientRect(), m);
      },
      children: d ? /* @__PURE__ */ f("span", { className: "rt-token-nested", children: c }) : c
    }
  );
}, lp = Dc.extend({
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
    return bc(sp);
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
    return ["span", yc({ "data-type": "token" }, e), `{{${n.attrs.field ?? ""}}}`];
  },
  renderText({ node: n }) {
    return `{{${n.attrs.field ?? ""}}}`;
  }
}), ap = 240, cp = 280, up = ({ props: n, onApi: e }) => {
  const t = Ai(), r = S(e);
  r.current = e, me(() => {
    r.current(t);
  }, [t]);
  const i = S(null);
  me(() => {
    var s;
    t.pointerDriven || bn((s = i.current) == null ? void 0 : s.querySelector(".ui-item-highlighted"));
  }, [t.highlightedIndex, t.pointerDriven]), me(() => {
    n.items.length > 0 && t.highlightedIndex === -1 && t.setHighlighted(0, "keyboard");
  }, [n.items.length, t.highlightedIndex, t]);
  const o = Br();
  return /* @__PURE__ */ f(Hr.Provider, { value: t, children: /* @__PURE__ */ f(
    "div",
    {
      role: "listbox",
      "data-token-popup": !0,
      className: "ui-menu rounded-lg shadow-xl p-1 flex flex-col min-w-[220px] overflow-y-auto",
      style: { width: cp, maxHeight: ap },
      onMouseDown: (s) => s.preventDefault(),
      children: /* @__PURE__ */ f("div", { ref: i, children: n.items.map((s) => /* @__PURE__ */ f(
        dp,
        {
          item: s,
          d: o,
          command: () => n.command({ field: s.key })
        },
        s.key
      )) })
    }
  ) });
}, dp = ({ item: n, d: e, command: t }) => {
  const { myIndex: r, highlighted: i, setPointer: o } = Al({
    label: () => n.label,
    activate: t
  }), s = Ze(), l = { padding: `${K(8, 12, s)}px ${K(12, 16, s)}px`, fontSize: K(12, 14, s) };
  return /* @__PURE__ */ A(
    "div",
    {
      role: "option",
      "aria-selected": i,
      style: l,
      className: `w-full text-left rounded flex items-center gap-2 outline-none cursor-pointer select-none ${e.itemDefault} ${i ? "ui-item-highlighted" : ""}`,
      onPointerEnter: () => o(r),
      onClick: t,
      children: [
        /* @__PURE__ */ f("span", { className: `${e.icon} shrink-0 flex items-center`, children: /* @__PURE__ */ f("span", { className: "block w-2 h-2 rounded-full", style: { background: n.color.text } }) }),
        /* @__PURE__ */ f("span", { className: "flex-1 truncate", children: n.label }),
        n.group && /* @__PURE__ */ f("span", { className: "shrink-0 text-[9px] uppercase tracking-wider", style: { color: n.color.text }, children: n.group })
      ]
    }
  );
}, Is = () => {
  let n = null;
  const e = (r) => {
    n && (n.props = r, n.holder.style.display = r.items.length > 0 ? "" : "none", n.root.render(
      /* @__PURE__ */ f(up, { props: r, onApi: (i) => {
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
      const o = Lc(i);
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
        if (l === "Enter" && sn(r)) return !1;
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
}, fp = Xh.create({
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
}), oi = new an("retainedSelectionHighlight"), hp = Qt.create({
  name: "retainedSelectionHighlight",
  addProseMirrorPlugins() {
    return [
      new vn({
        key: oi,
        state: {
          init: () => ({ held: !1, decorations: Wr.empty }),
          apply(n, e) {
            const t = n.getMeta(oi), r = t ? t.held : e.held;
            if (!r) return { held: !1, decorations: Wr.empty };
            const { from: i, to: o, empty: s } = n.selection;
            return {
              held: r,
              decorations: s ? Wr.empty : Wr.create(n.doc, [Sc.inline(i, o, { class: "rt-retained-selection" })])
            };
          }
        },
        props: {
          decorations(n) {
            var e;
            return (e = oi.getState(n)) == null ? void 0 : e.decorations;
          }
        }
      })
    ];
  }
}), Ym = {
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
function Va(n, e) {
  const t = n.state.doc.resolve(e).nodeBefore;
  return t && t.type.name === "token" ? t.attrs.field ?? "" : null;
}
function pp(n) {
  const e = n.state.selection.$from, t = e.nodeBefore;
  if (!(t != null && t.isText)) return null;
  const r = t.text || "", i = r.lastIndexOf(".");
  if (i < 0) return null;
  const o = e.pos - r.length + i, s = Va(n, o);
  return s == null ? null : { chipKey: s, dotPos: o };
}
const mp = it.forwardRef(({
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
  onSelectionChange: h
}, p) => {
  const m = Ht(), g = (m == null ? void 0 : m.mode) ?? "dark", v = (m == null ? void 0 : m.accent) ?? "zinc", b = S(a);
  b.current = a;
  const k = S(u);
  k.current = u;
  const E = S(c);
  E.current = c;
  const w = S(d);
  w.current = d;
  const M = S(h);
  M.current = h;
  const C = S(null), z = S(null), j = S(e);
  j.current = e;
  const x = S(r);
  x.current = r;
  const W = S(l);
  W.current = l;
  const F = S(null), q = (D) => {
    var R;
    const O = D.getAttributes("textStyle"), de = D.getAttributes("reportTextStyle"), { from: N, to: J, empty: fe } = D.state.selection;
    let Ee = !1, X = !1, Te = !1;
    if (!fe) {
      const le = /* @__PURE__ */ new Set(), Y = /* @__PURE__ */ new Set(), xe = /* @__PURE__ */ new Set();
      D.state.doc.nodesBetween(N, J, (Me) => {
        if (!Me.isText) return;
        const $e = Me.marks.find((we) => we.type.name === "textStyle");
        le.add(($e == null ? void 0 : $e.attrs.fontFamily) || ""), Y.add(($e == null ? void 0 : $e.attrs.fontSize) || "");
        const ge = Me.marks.find((we) => we.type.name === "reportTextStyle");
        xe.add((ge == null ? void 0 : ge.attrs.styleId) || "");
      }), Ee = le.size > 1, X = Y.size > 1, Te = xe.size > 1;
    }
    const ce = {
      bold: D.isActive("bold"),
      italic: D.isActive("italic"),
      underline: D.isActive("underline"),
      strike: D.isActive("strike"),
      link: D.isActive("link"),
      color: O.color || "",
      fontFamily: O.fontFamily || "",
      fontSize: O.fontSize || "",
      textStyle: de.styleId || "",
      hasSelection: !fe,
      fontFamilyMixed: Ee,
      fontSizeMixed: X,
      textStyleMixed: Te
    }, T = F.current;
    T && T.bold === ce.bold && T.italic === ce.italic && T.underline === ce.underline && T.strike === ce.strike && T.link === ce.link && T.color === ce.color && T.fontFamily === ce.fontFamily && T.fontSize === ce.fontSize && T.textStyle === ce.textStyle && T.hasSelection === ce.hasSelection && T.fontFamilyMixed === ce.fontFamilyMixed && T.fontSizeMixed === ce.fontSizeMixed && T.textStyleMixed === ce.textStyleMixed || (F.current = ce, (R = W.current) == null || R.call(W, ce));
  }, U = (D) => {
    var fe;
    const O = D.state.selection;
    let de = null;
    O instanceof lr && O.node.type.name === "token" ? (de = { key: O.node.attrs.field ?? "", pos: O.from }, C.current = O.from) : C.current != null && (C.current = D.state.tr.mapping.map(C.current));
    const N = z.current, J = N && de && N.key === de.key && N.pos === de.pos;
    !N && !de || J || (z.current = de, (fe = M.current) == null || fe.call(M, de));
  }, te = (D) => {
    const O = rp(ip(D));
    return /^(<p[^>]*>(?:<br\s*\/?>)?<\/p>)+$/.test(O) ? "" : O;
  }, re = it.useMemo(() => {
    const D = {
      char: "@",
      // Any prefix — `@` fires mid-word too (emails aren't a concern in the
      // film-schedule text blocks); a space-only prefix made the popup feel
      // dead when typing after a letter.
      allowedPrefixes: null,
      items: ({ query: N }) => {
        var J;
        return ((J = k.current) == null ? void 0 : J.call(k, N)) ?? [];
      },
      command: ({ editor: N, range: J, props: fe }) => {
        N.chain().focus().insertContentAt(J, { type: "token", attrs: { field: fe.field } }).run();
      },
      render: Is
    }, O = lp.configure({
      resolve: b.current ?? null,
      suggestion: D,
      onTokenClick: (N, J, fe) => {
        var Ee;
        C.current = fe, (Ee = w.current) == null || Ee.call(w, N, J, fe);
      }
    }), de = Qt.create({
      name: "tokenAttributeSuggestion",
      addProseMirrorPlugins() {
        return [
          $c({
            pluginKey: new an("tokenAttributeSuggestion"),
            editor: this.editor,
            char: ".",
            // The gate is `shouldShow` (a chip must sit immediately before the
            // dot), not the prefix rule — the prefix here is an atom, not text.
            allowedPrefixes: null,
            decorationClass: "suggestion-attr",
            shouldShow: ({ editor: N, range: J }) => Va(N, J.from) != null,
            items: ({ editor: N, query: J }) => {
              var Ee;
              const fe = pp(N);
              return fe ? ((Ee = E.current) == null ? void 0 : Ee.call(E, fe.chipKey, J)) ?? [] : [];
            },
            command: ({ editor: N, range: J, props: fe }) => {
              N.chain().focus().insertContentAt(J, { type: "token", attrs: { field: fe.field } }).run();
            },
            render: Is
          })
        ];
      }
    });
    return [O, de];
  }, []), pe = it.useMemo(() => {
    if (!(!o && !s))
      return {
        role: "textbox",
        "aria-multiline": "true",
        ...s ? { "aria-labelledby": s } : { "aria-label": o ?? "" }
      };
  }, [o, s]), se = it.useMemo(
    () => pe ? { attributes: pe } : void 0,
    [pe]
  ), $ = xc({
    immediatelyRender: !1,
    /* TipTap owns the editable node; `editorProps.attributes` is its supported
       hook for ARIA. An unnamed rich-text region is announced as a bare
       "textbox" — consumers pass the block's name ("Notes", "Call sheet
       prose"). */
    ...se ? { editorProps: se } : {},
    extensions: [
      Cc,
      Nc.configure({ placeholder: t }),
      Tc,
      Ec,
      Mc,
      fp,
      hp,
      Ac,
      Ic,
      // Links: typed/pasted URLs auto-link; anchors open in a new tab and are
      // inert while editing (openOnClick false). Stored HTML keeps the <a>
      // (sanitizer whitelists it) so print/PDF anchors stay clickable.
      Rc.configure({
        openOnClick: !1,
        autolink: !0,
        linkOnPaste: !0,
        HTMLAttributes: { target: "_blank", rel: "noreferrer" }
      }),
      ...re
    ],
    content: Rs(n || ""),
    editable: !r,
    onUpdate: ({ editor: D }) => {
      j.current(te(D.getHTML()));
    },
    // Every transaction — including storedMarks-only toggles with a collapsed
    // caret, which never reach `update` (doc unchanged) yet DO change what
    // the next keystroke applies. reportState skips unchanged values.
    onTransaction: ({ editor: D }) => {
      q(D), U(D);
    }
  });
  return me(() => {
    if (!$ || $.isFocused) return;
    te($.getHTML()) !== n && (F.current = null, $.commands.setContent(Rs(n || ""), { emitUpdate: !1 }), q($));
  }, [n, $]), me(() => {
    $ && $.setEditable(!r);
  }, [r, $]), me(() => {
    $ && (F.current = null, q($), U($));
  }, [$]), qs(p, () => ({
    exec: (D, O, de) => {
      if (!$ || x.current) return;
      const N = $.chain(), J = (de == null ? void 0 : de.focus) === !1 ? N : N.focus();
      switch (D) {
        case "bold":
          J.toggleBold().run();
          break;
        case "italic":
          J.toggleItalic().run();
          break;
        case "underline":
          J.toggleUnderline().run();
          break;
        case "strikeThrough":
          J.toggleStrike().run();
          break;
        case "foreColor":
          O && J.setColor(O).run();
          break;
        case "unsetColor":
          J.unsetColor().run();
          break;
        case "fontFamily":
          O && J.setFontFamily(O).run();
          break;
        case "unsetFontFamily":
          J.unsetFontFamily().run();
          break;
        case "fontSize":
          O && J.setFontSize(O).run();
          break;
        case "unsetFontSize":
          J.unsetFontSize().run();
          break;
        // Linked named style: mark the run with the consumer's style id. Direct
        // font family/size on the range is cleared so the linked style's
        // typography takes effect (the object-level precedent); bold/italic
        // marks stay — direct character formatting still wins (Word).
        case "textStyle":
          O && J.setMark("reportTextStyle", { styleId: O }).unsetFontFamily().unsetFontSize().run();
          break;
        case "unsetTextStyle":
          J.unsetMark("reportTextStyle").run();
          break;
        // Clear every inline mark (bold/italic/underline/strike/color/font/
        // link) and normalize the block — the cell-chrome Reset path.
        case "clearFormatting":
          J.unsetAllMarks().clearNodes().run();
          break;
        case "link":
          O && J.extendMarkRange("link").setLink({ href: O }).run();
          break;
        case "unlink":
          J.extendMarkRange("link").unsetLink().run();
          break;
      }
    },
    focus: (D) => $ == null ? void 0 : $.commands.focus(D),
    insertToken: (D) => {
      !$ || x.current || $.chain().focus().insertContent({ type: "token", attrs: { field: D } }).run();
    },
    replaceToken: (D) => {
      if (!$ || x.current) return;
      const O = C.current;
      O != null && $.commands.command(({ tr: de }) => {
        const N = de.doc.nodeAt(O);
        if (!N || N.type.name !== "token") return !1;
        de.setNodeMarkup(O, void 0, { field: D });
        const J = de.doc.resolve(O);
        return J.nodeAfter && J.nodeAfter.type.name === "token" && de.setSelection(new lr(J)), !0;
      });
    },
    holdSelectionHighlight: (D) => {
      !$ || $.isDestroyed || $.view.dispatch($.state.tr.setMeta(oi, { held: D }));
    }
  }), [$]), /* @__PURE__ */ f("div", { "data-mode": g, "data-accent": v, className: "contents", children: /* @__PURE__ */ f(wc, { editor: $, className: `richtext-editor ${i || ""}` }) });
});
mp.displayName = "RichTextEditor";
const gp = ["Helvetica", "Arial", "Times New Roman", "Georgia", "Courier New"], yp = ["#b91c1c", "#b45309", "#15803d", "#1d4ed8", "#7c3aed", "#6b7280"], $s = ({ className: n = "w-3 h-3" }) => /* @__PURE__ */ f("span", { className: `${n} rounded-full border border-[color:var(--ui-input-border)] relative inline-flex items-center justify-center shrink-0`, children: /* @__PURE__ */ f("span", { className: "absolute left-0 right-0 top-1/2 h-px bg-[var(--ui-text-muted)] -rotate-45" }) }), bp = ({ value: n, disabled: e, onChange: t, mixed: r }) => {
  const [i, o] = ee(!1), s = Ht();
  s == null || s.mode;
  const l = Mi(s);
  return /* @__PURE__ */ f(
    _r,
    {
      open: i,
      onOpenChange: o,
      theme: l,
      width: "w-44",
      trigger: /* @__PURE__ */ A("button", { type: "button", disabled: e, className: `${nd} w-28 justify-between`, children: [
        r ? /* @__PURE__ */ f("span", { className: "truncate italic text-[color:var(--ui-text-faint)]", children: "Mixed" }) : /* @__PURE__ */ f("span", { className: "truncate", style: { fontFamily: n || "Helvetica" }, children: n || "Helvetica" }),
        /* @__PURE__ */ f(cn, { className: "w-3 h-3 text-[color:var(--ui-text-faint)] shrink-0" })
      ] }),
      children: gp.map((a) => /* @__PURE__ */ f(Zn, { onClick: () => {
        t(a), o(!1);
      }, icon: !r && a === n ? /* @__PURE__ */ f(An, { className: "w-3.5 h-3.5" }) : void 0, children: /* @__PURE__ */ f("span", { style: { fontFamily: a }, children: a }) }, a))
    }
  );
}, vp = ({ editorRef: n, disabled: e, active: t }) => {
  const [r, i] = ee(!1), o = Ri(), s = Ht(), l = (s == null ? void 0 : s.mode) ?? "dark", a = Mi(s), [u, c] = ee(""), d = () => {
    var p;
    const h = u.trim();
    h && ((p = n.current) == null || p.exec("link", h), i(!1));
  };
  return /* @__PURE__ */ f(
    _r,
    {
      open: r,
      onOpenChange: i,
      theme: a,
      width: "w-64",
      trigger: /* @__PURE__ */ f(
        Je,
        {
          theme: l,
          active: t,
          disabled: e,
          onMouseDown: (h) => h.preventDefault(),
          style: { ...o.toggle, padding: 0 },
          className: "justify-center",
          title: "Link",
          "aria-label": "Link",
          children: /* @__PURE__ */ f(ac, { className: "w-3 h-3" })
        }
      ),
      children: /* @__PURE__ */ A("div", { className: "p-2 flex flex-col gap-2", children: [
        /* @__PURE__ */ f(
          "input",
          {
            value: u,
            onChange: (h) => c(h.target.value),
            placeholder: "https://…",
            autoFocus: !0,
            onKeyDown: (h) => {
              if (h.key === "Enter") {
                if (h.preventDefault(), sn(h)) return;
                d();
              }
            },
            style: o.input,
            className: ed + " w-full"
          }
        ),
        /* @__PURE__ */ A("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ f(Je, { theme: l, onClick: d, style: o.control, disabled: !u.trim(), children: "Apply" }),
          /* @__PURE__ */ f(
            Je,
            {
              theme: l,
              onClick: () => {
                var h;
                (h = n.current) == null || h.exec("unlink"), i(!1);
              },
              style: o.control,
              children: "Remove"
            }
          )
        ] })
      ] })
    }
  );
}, Um = ({ editorRef: n, disabled: e, active: t, lockedFormatting: r, trailing: i, font: o, fontSizeSlot: s, showClearFormatting: l, dividers: a = !0 }) => {
  const [u, c] = ee(!1), d = (E, w) => {
    var M;
    return (M = n.current) == null ? void 0 : M.exec(E, w);
  }, h = Ri(), p = Ht(), m = (p == null ? void 0 : p.mode) ?? "dark", g = Mi(p), v = (E) => !!(r != null && r[E]), b = "flex items-center gap-1 shrink-0", k = a ? /* @__PURE__ */ f("div", { className: zl }) : null;
  return /* @__PURE__ */ A("div", { className: `flex flex-wrap items-center ${a ? "gap-x-1" : "gap-x-2"} gap-y-1.5`, children: [
    /* @__PURE__ */ A("div", { className: b, children: [
      /* @__PURE__ */ f(Gn, { content: (r == null ? void 0 : r.bold) || "Bold", children: /* @__PURE__ */ f(Je, { theme: m, "aria-label": "Bold", active: ((t == null ? void 0 : t.bold) ?? !1) || v("bold"), disabled: e || v("bold"), onMouseDown: (E) => E.preventDefault(), onClick: () => d("bold"), style: { ...h.toggle, padding: 0 }, className: "justify-center font-bold", children: "B" }) }),
      /* @__PURE__ */ f(Gn, { content: (r == null ? void 0 : r.italic) || "Italic", children: /* @__PURE__ */ f(Je, { theme: m, "aria-label": "Italic", active: ((t == null ? void 0 : t.italic) ?? !1) || v("italic"), disabled: e || v("italic"), onMouseDown: (E) => E.preventDefault(), onClick: () => d("italic"), style: { ...h.toggle, padding: 0 }, className: "justify-center italic", children: "I" }) }),
      /* @__PURE__ */ f(Gn, { content: "Underline", children: /* @__PURE__ */ f(Je, { theme: m, "aria-label": "Underline", active: (t == null ? void 0 : t.underline) ?? !1, disabled: e, onMouseDown: (E) => E.preventDefault(), onClick: () => d("underline"), style: { ...h.toggle, padding: 0 }, className: "justify-center", children: /* @__PURE__ */ f(oc, { className: "w-3 h-3" }) }) }),
      /* @__PURE__ */ f(Gn, { content: "Strikethrough", children: /* @__PURE__ */ f(Je, { theme: m, "aria-label": "Strikethrough", active: (t == null ? void 0 : t.strike) ?? !1, disabled: e, onMouseDown: (E) => E.preventDefault(), onClick: () => d("strikeThrough"), style: { ...h.toggle, padding: 0 }, className: "justify-center", children: /* @__PURE__ */ f(sc, { className: "w-3 h-3" }) }) })
    ] }),
    k,
    /* @__PURE__ */ f("div", { className: b, children: /* @__PURE__ */ f(vp, { editorRef: n, disabled: e, active: (t == null ? void 0 : t.link) ?? !1 }) }),
    k,
    /* @__PURE__ */ f("div", { className: b, children: /* @__PURE__ */ f(
      _r,
      {
        open: u,
        onOpenChange: c,
        theme: g,
        width: "w-36",
        trigger: /* @__PURE__ */ A(Je, { theme: m, disabled: e, style: h.control, className: "justify-between min-w-0", title: "Text color", children: [
          t != null && t.color ? /* @__PURE__ */ f("span", { className: "w-3 h-3 rounded-full border border-[color:var(--ui-input-border)] shrink-0", style: { background: t.color } }) : /* @__PURE__ */ f($s, {}),
          /* @__PURE__ */ f(cn, { className: "w-3 h-3 text-[color:var(--ui-text-faint)]" })
        ] }),
        children: /* @__PURE__ */ A("div", { className: "grid grid-cols-4 gap-1 p-2", children: [
          /* @__PURE__ */ f(
            "button",
            {
              onClick: () => {
                d("unsetColor"), c(!1);
              },
              className: `w-7 h-7 rounded border border-[color:var(--ui-input-border)] hover:border-[var(--ui-input-focus-border)] transition-colors flex items-center justify-center ${t != null && t.color ? "" : "ring-2 ring-[var(--ui-check-ring)]"}`,
              title: "Default (black ink)",
              children: /* @__PURE__ */ f($s, { className: "w-3.5 h-3.5" })
            }
          ),
          yp.map((E) => /* @__PURE__ */ f(
            "button",
            {
              onClick: () => {
                d("foreColor", E), c(!1);
              },
              className: `w-7 h-7 rounded border border-[color:var(--ui-input-border)] hover:border-[var(--ui-input-focus-border)] transition-colors ${E === (t == null ? void 0 : t.color) ? "ring-2 ring-[var(--ui-check-ring)]" : ""}`,
              style: { background: E },
              title: E
            },
            E
          ))
        ] })
      }
    ) }),
    (o || s || l) && /* @__PURE__ */ A(ot, { children: [
      k,
      /* @__PURE__ */ A("div", { className: "flex min-w-0 flex-wrap items-center gap-1", children: [
        o && /* @__PURE__ */ f(bp, { value: o.value || "Helvetica", mixed: o.mixed, disabled: e, onChange: o.onChange }),
        /* @__PURE__ */ A("div", { className: "flex shrink-0 items-center gap-1", children: [
          s,
          l && /* @__PURE__ */ f(Gn, { content: "Clear formatting", children: /* @__PURE__ */ f(
            Je,
            {
              theme: m,
              "aria-label": "Clear formatting",
              disabled: e,
              onMouseDown: (E) => E.preventDefault(),
              onClick: () => d("clearFormatting"),
              style: { ...h.toggle, padding: 0 },
              className: "justify-center",
              children: /* @__PURE__ */ f(lc, { className: "w-3 h-3" })
            }
          ) })
        ] })
      ] })
    ] }),
    i && /* @__PURE__ */ A(ot, { children: [
      k,
      /* @__PURE__ */ f("div", { className: b, children: i })
    ] })
  ] });
};
function Oo(n, e, t) {
  return Math.max(e, Math.min(t, n));
}
function xp(n, e, t, r, i) {
  return Oo(n + e * i, t, r);
}
const wp = 2;
function kp(n, e, t, r, i) {
  return Oo(n + Math.trunc(e / wp) * i, t, r);
}
const Sp = 3;
function Gm({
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
  theme: h
}) {
  const [p, m] = ee(null), [g, v] = ee(!1), b = S(!1), k = S(null), E = S(null), w = S(null), M = Ze(), C = $l(), z = u === void 0;
  me(() => () => {
    var $;
    return ($ = k.current) == null ? void 0 : $.call(k);
  }, []), Qe(() => {
    const $ = w.current, D = E.current;
    !z && $ && D && (D.style.color = getComputedStyle($).color);
  }, [z, u]), me(() => {
    b.current || m(null);
  }, [n]);
  const j = n ?? r, x = p !== null ? p : n != null ? String(n) : d ? "" : String(r), W = ($) => Oo($, e, t), F = ($) => {
    const D = xp(j, $, e, t, o);
    D !== j && (b.current && m(String(D)), i(D));
  }, q = ($) => {
    if (l || s || $.pointerType !== "mouse" || $.button !== 0) return;
    const D = $.currentTarget, O = $.clientY, de = j;
    let N = de, J = !1;
    const fe = (X) => {
      const Te = O - X.clientY;
      if (!J) {
        if (Math.abs(Te) < Sp) return;
        J = !0, D.blur(), D.style.userSelect = "none";
      }
      const ce = kp(de, Te, e, t, o);
      ce !== N && (N = ce, i(ce));
    }, Ee = () => {
      k.current = null, window.removeEventListener("pointermove", fe), window.removeEventListener("pointerup", Ee), window.removeEventListener("pointercancel", Ee), D.style.userSelect = "", J && D.blur();
    };
    k.current = Ee, window.addEventListener("pointermove", fe), window.addEventListener("pointerup", Ee), window.addEventListener("pointercancel", Ee);
  }, U = ($) => ({
    type: "button",
    tabIndex: -1,
    "aria-label": $ === 1 ? "Increase" : "Decrease",
    disabled: !!l || !!s || ($ === 1 ? j >= t : j <= e),
    /* Keep the input's focus (desktop) WITHOUT killing the tap: WebKit
       suppresses the click when a pointerdown's default is cancelled, so an
       iPhone/iPad stepper tap went dead. `mousedown` preserves the focus but
       does not cancel the click. */
    onMouseDown: (D) => D.preventDefault(),
    onClick: () => F($)
  }), te = z ? K(22, 30, M) : K(16, 22, M), re = z ? K(14, 18, M) : K(11, 15, M), pe = Math.max(0, Math.ceil((24 - (te - 2)) / 2)), se = Math.round(K(11, 5, M));
  return /* @__PURE__ */ A(
    "span",
    {
      ref: E,
      className: `ui-number ${z ? "ui-number-box" : ""}`,
      ...h ? { "data-theme": h } : {},
      children: [
        /* @__PURE__ */ f(
          "input",
          {
            ref: w,
            type: "number",
            "aria-label": a,
            title: c,
            placeholder: d,
            value: x,
            readOnly: s,
            disabled: l,
            className: u ?? "ui-input w-20",
            style: {
              ...z ? { ...C, minHeight: K(28, 36, M) } : {},
              paddingRight: te + 2,
              cursor: l || s ? void 0 : g ? "text" : "ns-resize"
            },
            onFocus: () => {
              b.current = !0, v(!0);
            },
            onChange: ($) => {
              const D = $.target.value;
              m(D);
              const O = parseInt(D, 10);
              D !== "" && !Number.isNaN(O) && i(W(O));
            },
            onBlur: () => {
              if (b.current = !1, v(!1), p === null) return;
              const $ = parseInt(p, 10);
              Number.isNaN($) || i(W($)), m(null);
            },
            onKeyDown: ($) => {
              if ($.key === "Enter") {
                if (sn($)) return;
                $.target.blur();
              }
              $.key === "Escape" && (m(null), $.target.blur()), !s && !l && ($.key === "ArrowUp" || $.key === "ArrowDown") && ($.preventDefault(), F($.key === "ArrowUp" ? 1 : -1));
            },
            onPointerDown: q
          }
        ),
        /* @__PURE__ */ A(
          "span",
          {
            className: "ui-number-steppers",
            style: {
              width: te,
              "--ui-number-step-hit-x": `${pe}px`,
              "--ui-number-step-overhang": `${se}px`
            },
            children: [
              /* @__PURE__ */ f("button", { ...U(1), className: "ui-number-step", children: /* @__PURE__ */ f(cc, { style: { width: re, height: re } }) }),
              /* @__PURE__ */ f("button", { ...U(-1), className: "ui-number-step", children: /* @__PURE__ */ f(cn, { style: { width: re, height: re } }) })
            ]
          }
        )
      ]
    }
  );
}
function Xm({ title: n, icon: e, count: t, tone: r = "default", collapsed: i, onToggle: o, trailing: s, bodyClass: l, className: a = "", dataProps: u, children: c }) {
  const d = Ze(), h = En({ px: 12, py: 8, fs: 12 }, { px: 14, py: 12, fs: 14 }), p = K(14, 16, d), m = { width: p, height: p }, g = K(10, 12, d);
  return /* @__PURE__ */ A("div", { ...u, className: `ui-card ${r === "danger" ? "ui-card-danger" : ""} ${a}`, children: [
    /* @__PURE__ */ A("div", { className: "flex flex-wrap items-center gap-x-2 gap-y-1 bg-[var(--ui-card-header-bg)] text-[color:var(--ui-card-header-text)] hover:bg-[var(--ui-card-header-hover)] transition-colors", style: h, children: [
      /* @__PURE__ */ A(
        "button",
        {
          type: "button",
          onClick: o,
          className: "flex items-center gap-2 flex-1 min-w-0 text-left cursor-pointer",
          children: [
            i ? /* @__PURE__ */ f(li, { className: "text-[color:var(--ui-card-header-muted)] shrink-0", style: m }) : /* @__PURE__ */ f(cn, { className: "text-[color:var(--ui-card-header-muted)] shrink-0", style: m }),
            e && /* @__PURE__ */ f("span", { className: "text-[color:var(--ui-card-header-icon)] shrink-0 inline-flex", children: e }),
            /* @__PURE__ */ f("span", { className: "font-semibold text-[color:var(--ui-card-header-text)] truncate", children: n }),
            t && /* @__PURE__ */ f("span", { className: "ui-card-count shrink-0", style: { fontSize: g }, children: t })
          ]
        }
      ),
      s && /* @__PURE__ */ f("div", { className: "shrink-0", children: s })
    ] }),
    !i && c && /* @__PURE__ */ f("div", { className: l || "ui-card-band border-t p-1.5 space-y-1", children: c })
  ] });
}
const Cp = "a[href], area[href], button, input, select, textarea, [tabindex]";
function Ds(n) {
  const e = n.ownerDocument.defaultView;
  if (!e || !(n instanceof e.HTMLElement) || n.matches(":disabled") || n.getAttribute("aria-disabled") === "true" || n.closest("[inert]") || n.hidden) return !1;
  const t = n.getAttribute("tabindex");
  if (t !== null && Number(t) < 0) return !1;
  const r = e.getComputedStyle(n);
  return r.display === "none" || r.visibility === "hidden" ? !1 : n.getClientRects().length > 0;
}
function Ja(n) {
  if (!n) return !0;
  const e = n.ownerDocument, t = e.activeElement;
  return !t || t === e.body || t === e.documentElement ? !0 : n.contains(t);
}
function Ya(n, e) {
  if (e && Ds(e)) {
    e.focus();
    return;
  }
  const t = n == null ? void 0 : n.firstElementChild;
  if (t) {
    for (const r of t.querySelectorAll(Cp))
      if (Ds(r)) {
        r.focus();
        return;
      }
  }
}
function Fo({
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
  const d = S(null), h = S(null), [p, m] = ee(null), g = (C) => {
    d.current = C, typeof o == "function" ? o(C) : o && (o.current = C);
  };
  Qe(() => {
    if (n) return;
    const C = d.current;
    if (!C || (h.current = C.getBoundingClientRect().width, typeof ResizeObserver > "u")) return;
    const z = new ResizeObserver(() => {
      h.current = C.getBoundingClientRect().width;
    });
    return z.observe(C), () => z.disconnect();
  }, [n]), Qe(() => {
    if (!n || e !== "auto") {
      m(null);
      return;
    }
    m(h.current);
    const C = requestAnimationFrame(() => m(null));
    return () => cancelAnimationFrame(C);
  }, [n, e]);
  const [v, b] = ee(!1), [k, E] = ee(null), w = S(!1);
  Qe(() => {
    if (n) {
      w.current = !0, b(!1), E(null);
      return;
    }
    if (!w.current || e !== "auto") return;
    w.current = !1, b(!0);
    let C = 0, z = 0;
    return (() => {
      var F;
      const x = (F = d.current) == null ? void 0 : F.firstElementChild, W = (x == null ? void 0 : x.getBoundingClientRect().width) ?? 0;
      W > 0 ? (C = requestAnimationFrame(() => E(W)), z = window.setTimeout(() => {
        b(!1), E(null);
      }, At + 30)) : b(!1);
    })(), () => {
      cancelAnimationFrame(C), window.clearTimeout(z);
    };
  }, [n, e]);
  const M = n ? p ?? t : v ? k ?? t : e === "auto" ? "auto" : e;
  return /* @__PURE__ */ A(
    "div",
    {
      ...c,
      ref: g,
      className: `relative ${l ? "flex" : "inline-flex"} ${s ? "shrink-0" : ""} ${a}`,
      style: {
        ...u,
        width: l ? "100%" : M,
        transition: "width 220ms cubic-bezier(0.32, 0.72, 0, 1)"
      },
      children: [
        /* @__PURE__ */ f(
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
        /* @__PURE__ */ f(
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
function Np({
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
  active: h = !1,
  autoFocus: p = !1,
  onExpandedChange: m,
  stretch: g = !1,
  actions: v,
  leadingIcon: b,
  showClear: k = !0,
  onSubmit: E,
  onCancel: w,
  cancelOnEscape: M = !1,
  cancelOnOutside: C = !1,
  className: z = "",
  "aria-label": j
}) {
  const [x, W] = ee(p), F = S(x);
  F.current = x;
  const q = S(null), U = S(null), te = S(null), re = nl(), pe = Ze(), se = K(9, 13, pe), $ = oe((R) => {
    F.current !== R && (F.current = R, W(R), m == null || m(R));
  }, [m]), D = oe((R = !1) => {
    var le;
    $(!1), (le = U.current) == null || le.blur(), R && requestAnimationFrame(() => {
      var Y;
      return (Y = te.current) == null ? void 0 : Y.focus();
    });
  }, [$]), O = oe(() => {
    const R = U.current;
    if (!R) return;
    R.focus({ preventScroll: !0 });
    const le = R.value.length;
    R.setSelectionRange(le, le);
  }, []), de = oe(() => {
    F.current || gc(() => $(!0)), O();
  }, [$, O]);
  me(() => {
    p && !F.current && $(!0);
  }, [p, $]), Qe(() => {
    p && x && O();
  }, [p, x, O]), me(() => {
    var Y;
    if (!x) return;
    const R = ((Y = q.current) == null ? void 0 : Y.ownerDocument) ?? document, le = (xe) => {
      var $e;
      const Me = xe.target;
      Me && (($e = q.current) != null && $e.contains(Me) || (C && (w == null || w()), D()));
    };
    return R.addEventListener("pointerdown", le, !0), () => R.removeEventListener("pointerdown", le, !0);
  }, [x, D, C, w]);
  const N = oe((R) => {
    var Y;
    if (!x) return;
    const le = R.relatedTarget;
    le && ((Y = q.current) != null && Y.contains(le)) || (C && (w == null || w()), D());
  }, [x, D, C, w]), J = oe((R) => {
    if (R.key === "Enter") {
      if (R.preventDefault(), sn(R)) return;
      E == null || E(n), D(!0);
      return;
    }
    R.key === "Escape" && (R.preventDefault(), R.stopPropagation(), M ? w == null || w() : e(""), D(!0));
  }, [e, D, M, w, E, n]), fe = r === void 0 ? /* @__PURE__ */ f(Ar, { className: "w-3.5 h-3.5" }) : r, Ee = b === void 0 ? fe : b, ce = 8 + (((v == null ? void 0 : v.length) || 0) + (k && n ? 1 : 0)) * (re.box + 2), T = (R) => /* @__PURE__ */ f(
    "span",
    {
      style: { width: re.icon, height: re.icon },
      className: "flex items-center justify-center [&>svg]:w-full [&>svg]:h-full",
      children: R
    }
  );
  return /* @__PURE__ */ f(
    Fo,
    {
      expanded: x,
      collapsedWidth: o,
      expandedWidth: s,
      rootRef: q,
      shrink: !0,
      stretch: g,
      "data-morph-search": !0,
      "data-theme": d,
      "data-expanded": x ? "true" : "false",
      className: z,
      onBlur: N,
      trigger: /* @__PURE__ */ f(
        Je,
        {
          ref: te,
          type: "button",
          variant: l,
          size: "minimal",
          theme: d,
          icon: fe,
          collapse: a,
          iconWithLabel: u,
          revealOnHover: c,
          active: h,
          keepLabelOnActive: !0,
          onClick: de,
          className: `${a ? "w-auto" : "w-full"} ${g ? "justify-center" : "justify-start"} ${x ? "pointer-events-none" : ""}`,
          tabIndex: x ? -1 : 0,
          "aria-expanded": x,
          "aria-label": j || t,
          "data-morph-search-trigger": !0,
          children: /* @__PURE__ */ f("span", { className: `min-w-0 ${a ? "" : "truncate"}`, children: t })
        }
      ),
      field: /* @__PURE__ */ A(ot, { children: [
        Ee && /* @__PURE__ */ f(
          "span",
          {
            className: "ui-icon absolute top-1/2 -translate-y-1/2 pointer-events-none",
            style: { left: se, width: re.icon, height: re.icon },
            children: T(Ee)
          }
        ),
        /* @__PURE__ */ f(
          "input",
          {
            ref: U,
            value: n,
            onChange: (R) => e(R.target.value),
            onKeyDown: J,
            placeholder: i,
            "aria-label": j || i,
            tabIndex: x ? 0 : -1,
            "data-morph-search-input": !0,
            style: { paddingLeft: Ee ? se + re.icon + 6 : 10, paddingRight: ce },
            className: `${Fn("sm")} w-full`
          }
        ),
        /* @__PURE__ */ A("span", { className: "absolute right-1 top-1/2 -translate-y-1/2 flex items-center gap-0.5", children: [
          v == null ? void 0 : v.map((R) => /* @__PURE__ */ f(
            "button",
            {
              type: "button",
              "aria-label": R.label,
              title: R.label,
              tabIndex: x ? 0 : -1,
              onMouseDown: (le) => le.preventDefault(),
              onClick: () => {
                R.onClick(n, { close: () => D(!0) }), R.keepOpen || D(!0);
              },
              style: { width: re.box, height: re.box },
              className: "flex items-center justify-center rounded text-zinc-400 hover:text-zinc-700",
              "data-morph-search-action": R.key,
              children: T(R.icon)
            },
            R.key
          )),
          k && n && /* @__PURE__ */ f(
            "button",
            {
              type: "button",
              "aria-label": "Clear",
              tabIndex: x ? 0 : -1,
              onClick: () => {
                var R;
                e(""), (R = U.current) == null || R.focus({ preventScroll: !0 });
              },
              style: { width: re.box, height: re.box },
              className: "flex items-center justify-center rounded text-zinc-400 hover:text-zinc-700",
              "data-morph-search-clear": !0,
              children: /* @__PURE__ */ f(jn, { size: re.icon })
            }
          )
        ] })
      ] })
    }
  );
}
function Qm({
  triggerLabel: n,
  triggerIcon: e = /* @__PURE__ */ f(Ci, { className: "w-3.5 h-3.5" }),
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
  iconWithLabel: h = !0,
  ...p
}) {
  const m = (b) => {
    i == null || i(b), s && a("");
  }, g = () => {
    o == null || o(), l && a("");
  }, v = [
    ...r,
    ...i ? [{
      key: "submit",
      label: "Submit",
      icon: /* @__PURE__ */ f(An, { className: "w-3.5 h-3.5" }),
      onClick: m
    }] : [],
    ...o ? [{
      key: "cancel",
      label: "Cancel",
      icon: /* @__PURE__ */ f(jn, { className: "w-3.5 h-3.5" }),
      onClick: g
    }] : []
  ];
  return /* @__PURE__ */ f(
    Np,
    {
      ...p,
      value: u,
      onChange: a,
      triggerLabel: n,
      triggerIcon: e,
      triggerCollapse: d,
      iconWithLabel: h,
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
function Tp(n) {
  return n.split(",").map((e) => e.trim().toLowerCase()).filter(Boolean);
}
function Ep(n, e, t) {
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
function Ua(n, e, t) {
  const r = Tp(t), i = r.length > 0, o = new Map(e.map((u) => [u.key, u])), s = [];
  for (const u of n) {
    const { matched: c, detail: d } = Ep(u, u.group ? o.get(u.group) : void 0, r);
    c && s.push({ item: u, detail: d });
  }
  const l = new Set(s.map((u) => u.item.group).filter(Boolean)), a = i ? e.filter((u) => l.has(u.key) || u.label.toLowerCase().includes(t.trim().toLowerCase())) : e;
  return { hits: s, visibleGroups: a, hasQuery: i };
}
function Mp(n) {
  var c;
  const { hits: e, visibleGroups: t, hasQuery: r } = Ua(n.items, n.groups, n.query), i = [];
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
        const h = ((c = n.expandedGroups) == null ? void 0 : c.has(d.key)) ?? !1;
        if (n.includeGroupItems)
          for (const p of s)
            p.group === d.key && i.push({ kind: "item", hit: { item: p }, hidden: !h });
        else if (h)
          for (const p of s)
            p.group === d.key && i.push({ kind: "item", hit: { item: p } });
      }
    return i;
  }
  for (const d of l) i.push({ kind: "item", hit: d });
  const u = /* @__PURE__ */ new Set();
  for (const d of t) {
    i.push({ kind: "group", group: d }), u.add(d.key);
    for (const h of a)
      h.item.group === d.key && i.push({ kind: "item", hit: h });
  }
  for (const d of a)
    (!d.item.group || !u.has(d.item.group)) && i.push({ kind: "item", hit: d });
  return i.length === 0 && (i.push({ kind: "empty" }), (n.emptyActionLabels || []).forEach((d, h) => {
    i.push({ kind: "action", label: d, actionIndex: h });
  })), i;
}
function Ap({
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
  onSelectGroup: h,
  onClose: p,
  closeOnSelect: m = !0,
  openOnFocus: g = !0,
  expandableGroups: v = !1,
  browseExpanded: b = !1,
  groupExpandMode: k = "multiple",
  browseAll: E = !1,
  selectedId: w,
  autoFocus: M = !0,
  collapsedWidth: C = 128,
  expandedWidth: z = 288,
  panelWidth: j,
  panelMinWidth: x,
  keepAllRows: W = !1,
  maxMenuHeight: F = 420,
  theme: q = "light",
  morph: U = !0,
  emptyTitle: te,
  emptyHint: re,
  renderEmpty: pe,
  emptyActions: se,
  leadingActions: $,
  hideLeadingOnEmpty: D = !1,
  footerActions: O,
  fieldActions: de,
  multiple: N,
  open: J,
  onOpenChange: fe,
  hideTrigger: Ee = !1,
  anchorRef: X,
  portalTarget: Te,
  renderTrigger: ce,
  renderItem: T,
  highlightOnOpen: R = !0,
  ref: le
}) {
  const Y = u !== void 0, xe = sr(), [Me, $e] = ee(""), ge = Y ? u : Me, we = oe((y) => {
    Y || $e(y), c == null || c(y);
  }, [Y, c]), B = J !== void 0, [L, ke] = ee(!1), ae = B ? J : L, De = oe((y) => {
    B || ke(y), fe == null || fe(y);
  }, [B, fe]), [Ae, Ce] = ee(t === "inline"), st = Ye(() => e.map((y) => y.key).join("\0"), [e]), Ke = Ye(() => new Set(st ? st.split("\0") : []), [st]), [je, et] = ee(() => b ? Ke : /* @__PURE__ */ new Set()), [Rt, _] = ee(!1), [Q, He] = ee(0), Re = S(!1), yt = S(null), bt = S(null), We = oe((y, H = "keyboard") => {
    Re.current = H === "pointer", He(y);
  }, []), tt = S(null), It = S(null), ht = S(null), nt = S(null), Pt = S(null), Ct = S(0), zt = fo(), Ot = mr(), pt = Br(), P = ko(), Z = yu(), ve = Nl(), Fe = nl(), Et = 8 + (((de == null ? void 0 : de.length) || 0) + (ge ? 1 : 0)) * (Fe.box + 2), [vt, Zt] = ee({ top: 0, left: 0, maxH: 288, ready: !1 }), [$t, en] = ee(0);
  dl({
    anchorRef: X ?? tt,
    panelRef: nt,
    open: ae,
    maxHeight: F,
    anchorRectRef: Pt,
    onPosition: (y) => Zt({ top: y.top, left: y.left, maxH: y.maxH, ready: y.ready })
  }), me(() => {
    const y = (X == null ? void 0 : X.current) ?? tt.current;
    !ae || !y || en(y.getBoundingClientRect().width);
  }, [ae, Ae, X]);
  const [Ft, fn] = ee(!1);
  me(() => {
    ae && fn(!0);
  }, [ae]);
  const xn = Ei({
    visible: ae,
    morph: U,
    anchor: () => {
      var y;
      return ((y = (X == null ? void 0 : X.current) ?? tt.current) == null ? void 0 : y.getBoundingClientRect()) ?? null;
    },
    ref: nt,
    cloneOnUnmount: !0,
    onClosed: () => fn(!1)
  }), wn = (se || []).map(
    (y) => typeof y.label == "function" ? y.label(ge) : y.label
  ), _e = Ye(
    () => Mp({
      items: n,
      groups: e,
      /* show-all mode: the query only moves the highlight, every option stays
         in the list (the old I/E + D/N autocomplete contract). */
      query: W ? "" : ge,
      browseGroups: g || b || v,
      browseAll: E,
      expandedGroups: je,
      emptyActionLabels: wn
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [n, e, ge, W, g, b, v, E, je, wn.join("\0")]
  ), I = Ye(
    () => ($ || []).map((y, H) => ({
      kind: "action",
      label: typeof y.label == "function" ? y.label(ge) : y.label,
      actionIndex: H,
      source: "leading"
    })),
    [$, ge]
  ), ue = Ye(
    () => (O || []).map((y, H) => ({
      kind: "action",
      label: typeof y.label == "function" ? y.label(ge) : y.label,
      actionIndex: H,
      source: "footer"
    })),
    [O, ge]
  ), ye = _e.some((y) => y.kind === "empty"), ze = I.length > 0 && !(D && ye), Ne = ze ? I.length : 0, Oe = Ye(
    () => [...ze ? I : [], ..._e, ...ue],
    [ze, I, _e, ue]
  ), qe = !!h || v && !ge.trim(), Be = Ye(
    () => Oe.map((y, H) => ({ row: y, index: H })).filter((y) => !(y.row.kind === "empty" || y.row.kind === "item" && y.row.hidden || y.row.kind === "group" && !qe)),
    [Oe, qe]
  ), mt = (v || b) && !ge.trim(), Jt = ae && Q >= 0 && Be.some((y) => y.index === Q) ? `${xe}-opt-${Q}` : void 0, Ve = !!N, kn = Ye(
    () => n.filter((y) => y.checkable !== !1).map((y) => y.id),
    [n]
  ), jt = Ye(() => ge.trim() ? Ua(n, e, ge).hits.filter((y) => y.item.checkable !== !1).map((y) => y.item.id) : kn, [n, e, ge, kn]), Nt = Ye(() => new Set(jt), [jt]), Ie = vl({
    mode: (N == null ? void 0 : N.mode) ?? "draft",
    selectedIds: (N == null ? void 0 : N.selectedIds) ?? wl,
    itemIds: kn,
    visibleIds: jt,
    max: N == null ? void 0 : N.max,
    disabledIds: N == null ? void 0 : N.disabledIds,
    indicator: N == null ? void 0 : N.indicator,
    onCommit: N == null ? void 0 : N.onCommit,
    onDraftChange: N == null ? void 0 : N.onDraftChange,
    onToggle: N == null ? void 0 : N.onToggle
  }), Wt = S(Ie.reset);
  Wt.current = Ie.reset;
  const $n = typeof (N == null ? void 0 : N.commitLabel) == "function" ? N.commitLabel(Ie.count) : (N == null ? void 0 : N.commitLabel) ?? `Select ${Ie.count}`, lt = oe((y = !0) => {
    var H;
    De(!1), t === "expandable" && ((H = It.current) == null || H.blur(), Ce(!1), y && requestAnimationFrame(() => {
      Ja(tt.current) && Ya(tt.current, ht.current);
    })), B || we(""), We(0), et(b ? Ke : /* @__PURE__ */ new Set()), p == null || p();
  }, [t, p, we, b, Ke, B, De]);
  me(() => {
    if (ge.trim() || !b) {
      et((y) => y.size ? /* @__PURE__ */ new Set() : y);
      return;
    }
    et((y) => y.size === Ke.size && [...Ke].every((H) => y.has(H)) ? y : Ke);
  }, [ge, b, Ke]);
  const hn = S(!1), qt = S(!1);
  Qe(() => {
    if (!ae) {
      hn.current = !1, qt.current = !1, _(!1), b || et((he) => he.size ? /* @__PURE__ */ new Set() : he);
      return;
    }
    if (hn.current || !v || ge.trim()) return;
    const y = w ? [w] : [...(N == null ? void 0 : N.selectedIds) ?? []], H = new Set(y), ie = H.size ? e.filter((he) => n.some((Pe) => Pe.group === he.key && H.has(Pe.id))).map((he) => he.key) : [];
    if (ie.length === 0) {
      hn.current = !0;
      return;
    }
    const ne = k === "single" ? ie.slice(0, 1) : ie;
    if (!ne.every((he) => je.has(he))) {
      qt.current = !0, _(!0), et(new Set(ne));
      return;
    }
    if (R && w) {
      const he = Oe.findIndex((Pe) => Pe.kind === "item" && Pe.hit.item.id === w);
      he >= 0 && We(he);
    }
    hn.current = !0;
  }, [ae, v, ge, e, n, w, N == null ? void 0 : N.selectedIds, k, je, Oe, R, We, b]);
  const pn = oe((y) => {
    et((H) => {
      const ie = new Set(H);
      return ie.has(y) ? ie.delete(y) : (k === "single" && ie.clear(), ie.add(y)), ie;
    });
  }, [k]), tn = oe(() => {
    var H;
    if (ae) {
      (H = It.current) == null || H.focus();
      return;
    }
    if (Wt.current(), t === "expandable" && !Ae) {
      const ie = tt.current;
      if (ie) {
        const ne = ie.style.transition, he = ie.style.width;
        ie.style.transition = "none", ie.style.width = `${z}px`;
        const Pe = ie.getBoundingClientRect();
        Pt.current = { left: Pe.left, top: Pe.top, width: Pe.width, height: Pe.height }, ie.style.width = he, ie.offsetWidth, ie.style.transition = ne, window.clearTimeout(Ct.current), Ct.current = window.setTimeout(() => {
          Pt.current = null;
        }, At + 80);
      }
    }
    Ce(!0), De(!0);
    const y = w ? _e.findIndex((ie) => ie.kind === "item" && ie.hit.item.id === w) : -1;
    We(y >= 0 ? Ne + y : R ? Ne : -1);
  }, [ae, t, Ae, z, Ne, _e, w, R]);
  me(() => () => {
    window.clearTimeout(Ct.current), Pt.current = null;
  }, []), me(() => {
    ae || (yt.current = null), bt.current = null;
  }, [ae, ge]), Qe(() => {
    var y;
    t !== "expandable" || !Ae || !ae || !M || (y = It.current) == null || y.focus({ preventScroll: !0 });
  }, [t, Ae, ae, M]);
  const br = S(lt);
  br.current = lt;
  const vr = ae && !Ee && (t === "inline" || Ae);
  me(() => {
    var ne;
    if (!vr) return;
    const y = ((ne = tt.current) == null ? void 0 : ne.ownerDocument) ?? document, H = y.defaultView;
    if (!H) return;
    const ie = (he) => {
      if (he.key !== "Escape" || he.defaultPrevented) return;
      const Pe = he.target, gt = y.activeElement, wt = (Bt) => {
        var xr, wr;
        return !!Bt && (((xr = tt.current) == null ? void 0 : xr.contains(Bt)) || ((wr = nt.current) == null ? void 0 : wr.contains(Bt)));
      };
      !wt(gt) && !wt(Pe) || (he.preventDefault(), he.stopImmediatePropagation(), br.current());
    };
    return H.addEventListener("keydown", ie, !0), () => H.removeEventListener("keydown", ie, !0);
  }, [vr]), me(() => {
    var ie;
    if (!ae) return;
    const y = ((ie = tt.current) == null ? void 0 : ie.ownerDocument) ?? zt;
    if (!y) return;
    const H = (ne) => {
      var Pe, gt, wt, Bt;
      const he = ((Pe = ne.composedPath) == null ? void 0 : Pe.call(ne)[0]) ?? ne.target;
      !he || typeof he.nodeType != "number" || (gt = tt.current) != null && gt.contains(he) || (wt = nt.current) != null && wt.contains(he) || (Bt = X == null ? void 0 : X.current) != null && Bt.contains(he) || lt(!1);
    };
    return y.addEventListener("pointerdown", H, !0), () => y.removeEventListener("pointerdown", H, !0);
  }, [ae, lt, zt, X]);
  const nn = oe((y) => {
    var H;
    if (y.kind === "item" ? yt.current = y.hit.item.id : (y.kind === "group" || y.kind === "action") && (yt.current = null), y.kind === "group") {
      if (Ve) {
        const ie = (H = N == null ? void 0 : N.groupToken) == null ? void 0 : H.call(N, y.group.key);
        if (ie) {
          Ie.canToggle(ie) && Ie.toggle(ie);
          return;
        }
        const ne = n.filter((he) => he.group === y.group.key && he.checkable !== !1 && Nt.has(he.id) && !Ie.isDisabled(he.id)).map((he) => he.id);
        ne.length && Ie.toggleGroup(ne);
        return;
      }
      h ? (h(y.group), m && lt()) : qe && pn(y.group.key);
      return;
    }
    if (y.kind === "item") {
      if (Ve) {
        if (Ie.canToggle(y.hit.item.id)) {
          const ie = Be.findIndex((he) => he.row === y), ne = (he) => {
            const Pe = Be[he];
            return (Pe == null ? void 0 : Pe.row.kind) === "item" ? Pe.row.hit.item.id : null;
          };
          bt.current = ie < 0 ? null : { up: ne(ie - 1), down: ne(ie + 1) }, Ie.toggle(y.hit.item.id), We(-1, "keyboard");
        }
        return;
      }
      d(y.hit.item), m && lt();
      return;
    }
    if (y.kind === "action") {
      const ie = y.source === "leading" ? $ : y.source === "footer" ? O : se, ne = ie == null ? void 0 : ie[y.actionIndex];
      ne && ne.onClick(ge), m && lt();
    }
  }, [lt, m, se, O, qe, n, $, N, Ve, Be, d, h, ge, Ie, We, pn, Nt]), V = (y) => {
    if (Be.length === 0) return;
    const H = bt.current, ie = y === 1 ? H == null ? void 0 : H.down : H == null ? void 0 : H.up;
    if (ie != null) {
      const gt = Be.find(
        (wt) => wt.row.kind === "item" && wt.row.hit.item.id === ie
      );
      if (gt) {
        bt.current = null, We(gt.index);
        return;
      }
    }
    let ne = Q;
    if (ne < 0 && yt.current) {
      const gt = Be.find(
        (wt) => wt.row.kind === "item" && wt.row.hit.item.id === yt.current
      );
      gt && (ne = gt.index);
    }
    const he = Be.findIndex((gt) => gt.index === ne), Pe = he < 0 ? 0 : (he + y + Be.length) % Be.length;
    We(Be[Pe].index);
  };
  qs(le, () => ({
    moveHighlight: V,
    activateHighlighted: () => {
      if (Re.current) return !1;
      const y = Q >= 0 ? Oe[Q] : void 0;
      return y ? (nn(y), We(-1, "keyboard"), !0) : !1;
    },
    close: lt,
    selectAll: () => {
      Ve && Ie.setAll(!0);
    },
    setSelection: (y) => {
      Ie.reset(y);
    }
  }), [Oe, Q, nn, lt, Ve, Ie]);
  const Se = (y) => {
    if (Ve && (y.metaKey || y.ctrlKey) && y.key.toLowerCase() === "a") {
      y.preventDefault(), y.stopPropagation(), Ie.setAll(!0);
      return;
    }
    if (y.key === "ArrowDown")
      y.preventDefault(), ae ? V(1) : tn();
    else if (y.key === "ArrowUp")
      y.preventDefault(), V(-1);
    else if ((y.key === "ArrowRight" || y.key === "ArrowLeft") && v && ae && !ge.trim()) {
      const H = Oe[Q];
      if ((H == null ? void 0 : H.kind) === "group") {
        const ie = je.has(H.group.key);
        (y.key === "ArrowRight" || ie) && (y.preventDefault(), pn(H.group.key));
      } else if ((H == null ? void 0 : H.kind) === "item" && y.key === "ArrowLeft" && H.hit.item.group) {
        y.preventDefault();
        const ie = H.hit.item.group;
        je.has(ie) && pn(ie);
        const ne = Oe.findIndex((he) => he.kind === "group" && he.group.key === ie);
        ne >= 0 && We(ne);
      }
    } else if (y.key === "Enter") {
      if (y.preventDefault(), sn(y)) return;
      const H = Oe[Q] ?? Oe[0];
      H && nn(H);
    } else y.key === "Escape" && (y.preventDefault(), lt());
  }, Le = (y) => {
    t === "expandable" && !Ae || (we(y), ae || De(!0));
  };
  me(() => {
    if (W) {
      const H = ge.trim().toLowerCase();
      if (!H) {
        const ne = w ? _e.findIndex((he) => he.kind === "item" && he.hit.item.id === w) : -1;
        We(ne >= 0 ? Ne + ne : -1);
        return;
      }
      const ie = _e.findIndex((ne) => ne.kind === "item" && ne.hit.item.label.toLowerCase().includes(H));
      We(ie >= 0 ? Ne + ie : -1);
      return;
    }
    if (B) {
      const H = ge.trim().toLowerCase();
      if (!!H && n.some((ne) => ne.id.toLowerCase() === H || ne.label.toLowerCase() === H)) {
        We(-1);
        return;
      }
      if (!Ve) {
        const ne = _e.findIndex((he) => he.kind === "item" && he.hit.item.tone !== "create");
        if (ne >= 0) {
          We(Ne + ne);
          return;
        }
      }
    }
    const y = _e.findIndex((H) => H.kind === "item");
    We(y >= 0 ? Ne + y : Ne);
  }, [ge]), me(() => {
    if (!ae || ge.trim()) return;
    const y = w ? _e.findIndex((H) => H.kind === "item" && H.hit.item.id === w) : -1;
    We(y >= 0 ? Ne + y : R ? Ne : -1);
  }, [ae]), Qe(() => {
    ae && Wt.current();
  }, [ae]);
  const xt = (y) => /* @__PURE__ */ A("span", { className: "absolute right-1 top-1/2 -translate-y-1/2 flex items-center gap-0.5", children: [
    de == null ? void 0 : de.map((H) => /* @__PURE__ */ f(
      "button",
      {
        type: "button",
        "aria-label": H.label,
        title: H.label,
        tabIndex: Ae ? 0 : -1,
        onMouseDown: (ie) => ie.preventDefault(),
        onClick: () => {
          H.onClick(ge, { close: lt }), H.keepOpen || lt();
        },
        style: { width: Fe.box, height: Fe.box },
        className: "flex items-center justify-center rounded text-zinc-400 hover:text-zinc-700",
        "data-search-field-action": H.key,
        children: /* @__PURE__ */ f(
          "span",
          {
            style: { width: Fe.icon, height: Fe.icon },
            className: "flex items-center justify-center [&>svg]:w-full [&>svg]:h-full",
            children: H.icon
          }
        )
      },
      H.key
    )),
    ge && /* @__PURE__ */ f(
      "button",
      {
        type: "button",
        "aria-label": "Clear search",
        tabIndex: Ae ? 0 : -1,
        onMouseDown: (H) => H.preventDefault(),
        onClick: y,
        style: { width: Fe.box, height: Fe.box },
        className: "ui-icon-btn flex items-center justify-center rounded",
        children: /* @__PURE__ */ f(jn, { size: Fe.icon })
      }
    )
  ] }), rt = i === void 0 ? /* @__PURE__ */ f(Ar, { className: "w-3.5 h-3.5" }) : i, mn = o === void 0 ? rt : o, Dn = mn ? /* @__PURE__ */ f(
    "span",
    {
      "data-search-field-icon": !0,
      className: "ui-icon absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none flex items-center justify-center [&>svg]:w-full [&>svg]:h-full",
      style: { width: Fe.icon, height: Fe.icon },
      children: mn
    }
  ) : null, Qa = /* @__PURE__ */ A("div", { className: "relative w-full", children: [
    Dn,
    /* @__PURE__ */ f(
      "input",
      {
        ref: It,
        value: ge,
        "data-search-input": !0,
        role: "combobox",
        "aria-expanded": ae,
        "aria-controls": `${xe}-panel`,
        "aria-activedescendant": Jt,
        "aria-autocomplete": "list",
        onChange: (y) => Le(y.target.value),
        onFocus: () => {
          g && tn();
        },
        onClick: () => {
          g && tn();
        },
        onKeyDown: Se,
        placeholder: a,
        style: { paddingRight: Et },
        className: `${Fn("sm")} w-full ${Dn ? "pl-8" : ""}`
      }
    ),
    xt(() => {
      we(""), ae || tn();
    })
  ] }), Za = /* @__PURE__ */ A("div", { className: "absolute inset-0", children: [
    Dn,
    /* @__PURE__ */ f(
      "input",
      {
        ref: It,
        value: ge,
        "data-search-input": !0,
        role: "combobox",
        "aria-expanded": ae,
        "aria-controls": `${xe}-panel`,
        "aria-activedescendant": Jt,
        "aria-autocomplete": "list",
        onChange: (y) => Le(y.target.value),
        onFocus: () => {
          g && Ae && tn();
        },
        onClick: () => {
          g && Ae && tn();
        },
        onKeyDown: Se,
        placeholder: a,
        tabIndex: Ae ? 0 : -1,
        style: { paddingRight: Et },
        className: `${Fn("sm")} h-full w-full ${Dn ? "pl-8" : ""}`
      }
    ),
    xt(() => {
      we(""), !ae && Ae && tn();
    })
  ] });
  me(() => {
    if (!ae || Re.current) return;
    const y = nt.current;
    bn(
      y == null ? void 0 : y.querySelector(`[data-search-row="${Q}"]`),
      "nearest",
      (y == null ? void 0 : y.querySelector("[data-search-scroller]")) ?? null
    );
  }, [ae, Q]);
  const zi = S(_e);
  zi.current = _e;
  const _o = S(w);
  _o.current = w;
  const Ko = S(N == null ? void 0 : N.selectedIds);
  Ko.current = N == null ? void 0 : N.selectedIds, Qe(() => {
    if (!ae || !qt.current || !Rt) return;
    const y = nt.current;
    if (!y) return;
    const H = w ? [w] : [...(N == null ? void 0 : N.selectedIds) ?? []];
    if (!H.length) {
      qt.current = !1;
      return;
    }
    const ie = new Set(H), ne = _e.findIndex((Pe) => Pe.kind === "item" && ie.has(Pe.hit.item.id));
    if (ne < 0) {
      qt.current = !1;
      return;
    }
    const he = y.querySelector(`[data-search-row="${Ne + ne}"]`);
    he && (bn(he, "center", y.querySelector("[data-search-scroller]") ?? null), qt.current = !1);
  }, [ae, je, _e, w, N == null ? void 0 : N.selectedIds, Rt, Ne]), Qe(() => {
    Rt && _(!1);
  }, [Rt]);
  const jo = bl({
    open: ae,
    block: "center",
    ready: vt.ready,
    scroller: () => {
      var y;
      return ((y = nt.current) == null ? void 0 : y.querySelector("[data-search-scroller]")) ?? null;
    },
    row: () => {
      var ie;
      let y = -1;
      const H = _o.current;
      if (H)
        y = zi.current.findIndex((ne) => ne.kind === "item" && ne.hit.item.id === H);
      else {
        const ne = Ko.current;
        if (ne && ne.length) {
          const he = new Set(ne);
          y = zi.current.findIndex((Pe) => Pe.kind === "item" && he.has(Pe.hit.item.id));
        }
      }
      return y < 0 ? null : ((ie = nt.current) == null ? void 0 : ie.querySelector(`[data-search-row="${y}"]`)) ?? null;
    }
  }), Oi = (y, H, ie = !1) => {
    const ne = Q === H, he = !Ve && w !== void 0 && y.hit.item.id === w, Pe = Ve ? Ie.isSelected(y.hit.item.id) : he, gt = !!y.hit.item.disabled || Ve && !Ie.canToggle(y.hit.item.id), wt = y.hit.item.tone === "create" ? q === "light" ? { background: ne ? "#d1fae5" : "#ecfdf5", color: ne ? "#065f46" : "#047857" } : { background: ne ? "rgba(6, 95, 70, 0.7)" : "rgba(6, 78, 59, 0.4)", color: ne ? "#d1fae5" : "#6ee7b7" } : void 0;
    return /* @__PURE__ */ A(
      "button",
      {
        type: "button",
        role: "option",
        id: `${xe}-opt-${H}`,
        "aria-selected": Pe,
        tabIndex: -1,
        "data-search-item": y.hit.item.id,
        "data-search-row": H,
        "data-search-create": y.hit.item.tone === "create" ? "" : void 0,
        onMouseDown: (Bt) => Bt.preventDefault(),
        onMouseEnter: () => We(H, "pointer"),
        onClick: () => nn(y),
        style: { ...P, ...ie ? Z : null, ...y.hit.item.rowStyle, ...wt },
        className: `w-full text-left rounded flex items-center gap-2 outline-none cursor-pointer select-none ${pt.itemDefault} ${y.hit.item.rowClassName ?? ""} ${he ? "ui-item-selected" : ""} ${ne ? "ui-item-highlighted" : ""} ${gt ? "opacity-30 pointer-events-none" : ""}`,
        children: [
          Ve && y.hit.item.checkable !== !1 && /* @__PURE__ */ f(fi, { checked: Pe, disabled: gt, indicator: N == null ? void 0 : N.indicator }),
          T ? /* @__PURE__ */ f("span", { className: "flex min-w-0 flex-1 items-center gap-2", children: T(y.hit.item, { checked: Pe, disabled: gt }) }) : /* @__PURE__ */ A(ot, { children: [
            y.hit.item.icon && /* @__PURE__ */ f("span", { className: `${pt.icon} shrink-0`, children: y.hit.item.icon }),
            /* @__PURE__ */ f("span", { className: "flex-1 truncate", children: y.hit.item.label }),
            (y.hit.detail || y.hit.item.detail) && /* @__PURE__ */ f("span", { className: "shrink-0 max-w-[55%] truncate text-[10px] text-zinc-400", children: y.hit.detail || y.hit.item.detail }),
            he && /* @__PURE__ */ f(An, { className: "ui-icon w-3.5 h-3.5 shrink-0", "aria-hidden": !0 })
          ] })
        ]
      },
      `item:${y.hit.item.id}`
    );
  }, ec = (y, H) => {
    var Vo;
    const ie = je.has(y.group.key), ne = v && !ge.trim(), he = qe, Pe = he && Q === H, gt = Ve ? n.filter((ut) => ut.group === y.group.key && Nt.has(ut.id) && ut.checkable !== !1) : [], wt = gt.filter((ut) => !Ie.isDisabled(ut.id)).map((ut) => ut.id), Bt = Ve ? (Vo = N == null ? void 0 : N.groupToken) == null ? void 0 : Vo.call(N, y.group.key) : void 0, xr = !!Bt && Ie.isSelected(Bt), wr = xr ? "all" : wt.length > 0 ? Ie.groupState(wt) : "none", nc = xr ? gt.length : gt.reduce((ut, rc) => ut + (Ie.isSelected(rc.id) ? 1 : 0), 0), Wo = Ve && /* @__PURE__ */ f(
      "button",
      {
        type: "button",
        tabIndex: -1,
        "aria-label": `Select all ${y.group.label}`,
        onMouseDown: (ut) => ut.preventDefault(),
        onClick: (ut) => {
          ut.stopPropagation(), Bt ? Ie.toggle(Bt) : wt.length && Ie.toggleGroup(wt);
        },
        className: `shrink-0 flex items-center justify-center rounded ${Bt || wt.length ? "cursor-pointer" : "cursor-not-allowed"}`,
        children: /* @__PURE__ */ f(
          fi,
          {
            checked: wr === "all",
            indeterminate: wr === "some",
            disabled: !Bt && wt.length === 0,
            indicator: N == null ? void 0 : N.indicator
          }
        )
      }
    ), qo = Ve ? /* @__PURE__ */ A("span", { className: `shrink-0 tabular-nums text-[10px] ${he ? "text-[color:var(--ui-text-faint)]" : "opacity-70"}`, children: [
      nc,
      "/",
      gt.length
    ] }) : y.group.count !== void 0 && /* @__PURE__ */ f("span", { className: `shrink-0 tabular-nums ${he ? "text-[10px] text-[color:var(--ui-text-faint)]" : "opacity-70"}`, children: y.group.count });
    return he ? /* @__PURE__ */ A(
      "div",
      {
        role: "option",
        id: `${xe}-opt-${H}`,
        "aria-selected": !1,
        "aria-expanded": ne ? ie : void 0,
        "data-search-group": y.group.key,
        onMouseDown: (ut) => ut.preventDefault(),
        onMouseEnter: () => We(H, "pointer"),
        onClick: () => {
          ne && pn(y.group.key);
        },
        style: P,
        className: `w-full rounded flex items-center gap-1 outline-none select-none font-medium ${pt.itemDefault} ${Pe ? "ui-item-highlighted" : ""}`,
        children: [
          Wo,
          /* @__PURE__ */ A(
            "button",
            {
              type: "button",
              tabIndex: -1,
              onMouseDown: (ut) => ut.preventDefault(),
              onClick: (ut) => {
                ut.stopPropagation(), nn(y);
              },
              className: "flex w-auto min-w-0 max-w-full cursor-pointer items-center gap-2 text-left",
              children: [
                y.group.icon && /* @__PURE__ */ f("span", { className: `${pt.icon} shrink-0`, children: y.group.icon }),
                /* @__PURE__ */ f("span", { className: "truncate", children: y.group.label })
              ]
            }
          ),
          /* @__PURE__ */ f("span", { className: "min-w-0 flex-1" }),
          qo,
          ne && /* @__PURE__ */ f(
            "button",
            {
              type: "button",
              tabIndex: -1,
              "aria-label": `${ie ? "Collapse" : "Expand"} ${y.group.label}`,
              "aria-expanded": ie,
              onMouseDown: (ut) => ut.preventDefault(),
              onClick: (ut) => {
                ut.stopPropagation(), pn(y.group.key);
              },
              style: { width: Fe.box, height: Fe.box },
              className: "shrink-0 flex cursor-pointer items-center justify-center rounded text-[color:var(--ui-text-muted)] hover:text-[color:var(--ui-text)]",
              children: /* @__PURE__ */ f(
                cn,
                {
                  size: Fe.icon,
                  className: `transition-transform duration-200 ${ie ? "rotate-180" : ""}`
                }
              )
            }
          )
        ]
      },
      `group:${y.group.key}`
    ) : /* @__PURE__ */ A(
      "div",
      {
        role: "presentation",
        "data-search-group": y.group.key,
        "data-search-row": H,
        style: ve,
        className: "w-full flex items-center gap-2 select-none font-semibold uppercase tracking-wider ui-label",
        children: [
          Wo,
          y.group.icon && /* @__PURE__ */ f("span", { className: `${pt.icon} shrink-0`, children: y.group.icon }),
          /* @__PURE__ */ f("span", { className: "flex-1 truncate", children: y.group.label }),
          qo
        ]
      },
      `group:${y.group.key}`
    );
  }, Fi = (y, H) => {
    var he;
    const ie = Q === H, ne = y.source === "leading" ? $ : y.source === "footer" ? O : se;
    return /* @__PURE__ */ A(
      "button",
      {
        type: "button",
        role: "option",
        id: `${xe}-opt-${H}`,
        "aria-selected": !1,
        tabIndex: -1,
        "data-search-action": y.source || "empty",
        "data-search-row": H,
        onMouseDown: (Pe) => Pe.preventDefault(),
        onMouseEnter: () => We(H, "pointer"),
        onClick: () => nn(y),
        style: P,
        className: `w-full text-left rounded flex items-center gap-2 outline-none cursor-pointer select-none ${pt.itemDefault} ${ie ? "ui-item-highlighted" : ""}`,
        children: [
          /* @__PURE__ */ f("span", { className: `${pt.icon} shrink-0`, children: ((he = ne == null ? void 0 : ne[y.actionIndex]) == null ? void 0 : he.icon) || /* @__PURE__ */ f(Ci, { className: "w-3.5 h-3.5" }) }),
          /* @__PURE__ */ f("span", { className: "flex-1 truncate", children: y.label })
        ]
      },
      `${y.source || "empty"}:${y.actionIndex}`
    );
  }, tc = () => /* @__PURE__ */ f("div", { className: "px-3 py-3 text-center", "data-search-empty": !0, children: pe ? pe({ query: ge, close: lt }) : /* @__PURE__ */ A(ot, { children: [
    /* @__PURE__ */ f("div", { className: "mx-auto mb-1.5 flex h-7 w-7 items-center justify-center rounded-full bg-zinc-100 text-zinc-400", children: /* @__PURE__ */ f(Ar, { className: "w-3.5 h-3.5" }) }),
    /* @__PURE__ */ f("div", { className: "text-xs font-medium text-zinc-500", children: te || `No matches for “${ge.trim()}”` }),
    /* @__PURE__ */ f("div", { className: "mt-0.5 text-[10px] text-zinc-400", children: re || "Try a name, phone number, board ID or category." })
  ] }) }, "__empty"), jr = [];
  for (let y = 0; y < _e.length; y++) {
    const H = _e[y];
    if (H.kind === "group") {
      const ie = [];
      let ne = y + 1;
      for (; ne < _e.length && _e[ne].kind === "item" && _e[ne].hit.item.group === H.group.key; )
        ie.push({ row: _e[ne], index: ne }), ne++;
      jr.push({ group: H, index: y, items: ie }), y = ne - 1;
    } else H.kind === "item" ? jr.push({ row: H, index: y }) : jr.push({ row: H, index: y });
  }
  const Bi = ae || Ft ? Ni(
    /* @__PURE__ */ A(
      "div",
      {
        ref: xn,
        id: `${xe}-panel`,
        "data-search-panel": !0,
        "data-theme": q,
        role: "listbox",
        "aria-label": a,
        "aria-multiselectable": Ve ? !0 : void 0,
        onPointerEnter: jo.engage,
        onPointerDown: (y) => {
          y.stopPropagation(), jo.engage();
        },
        onMouseDown: (y) => y.stopPropagation(),
        onClick: (y) => y.stopPropagation(),
        onPointerLeave: () => {
          Re.current && We(-1, "pointer");
        },
        className: "click-outside-ignore ui-menu rounded-lg shadow-xl z-[200] p-1 flex flex-col select-none min-w-0 overflow-hidden pointer-events-auto",
        style: {
          position: "fixed",
          left: vt.left,
          top: vt.top,
          width: j ?? (t === "expandable" ? z : $t || void 0),
          minWidth: x,
          maxHeight: vt.maxH,
          visibility: vt.ready ? "visible" : "hidden"
        },
        children: [
          ze && /* @__PURE__ */ A("div", { className: "shrink-0 pb-1", children: [
            I.map((y, H) => Fi(y, H)),
            _e.length > 0 && /* @__PURE__ */ f("div", { className: pt.separator })
          ] }),
          /* @__PURE__ */ A("div", { "data-search-scroller": !0, className: "overflow-y-auto scrollbar-custom flex flex-col min-h-0", children: [
            _e.length === 0 && /* @__PURE__ */ f("div", { className: "px-3 py-3 text-xs text-zinc-400", "data-search-empty": !0, children: pe ? pe({ query: ge, close: lt }) : /* @__PURE__ */ f(ot, { children: "Type to search…" }) }),
            jr.map((y) => {
              if (y.group) {
                const ne = je.has(y.group.group.key), he = y.items || [];
                return /* @__PURE__ */ A(it.Fragment, { children: [
                  ec(y.group, Ne + y.index),
                  mt && /* @__PURE__ */ f(
                    "div",
                    {
                      "data-search-group-items": y.group.group.key,
                      "aria-hidden": !ne,
                      className: "motion-reduce:transition-none",
                      style: {
                        display: "grid",
                        gridTemplateRows: ne ? "1fr" : "0fr",
                        opacity: ne ? 1 : 0,
                        transition: Rt ? "none" : "grid-template-rows 220ms cubic-bezier(0.32, 0.72, 0, 1), opacity 150ms ease"
                      },
                      children: /* @__PURE__ */ f("div", { className: "overflow-hidden flex flex-col", children: he.map((Pe) => Oi(Pe.row, Ne + Pe.index, !0)) })
                    }
                  ),
                  !mt && he.map((Pe) => Oi(Pe.row, Ne + Pe.index, !0))
                ] }, `group:${y.group.group.key}`);
              }
              const H = y.row, ie = Ne + y.index;
              return H.kind === "empty" ? tc() : H.kind === "action" ? Fi(H, ie) : H.kind === "item" ? Oi(H, ie) : null;
            })
          ] }),
          ue.length > 0 && /* @__PURE__ */ A("div", { className: "shrink-0", children: [
            /* @__PURE__ */ f("div", { className: pt.separator }),
            ue.map((y, H) => Fi(y, Ne + _e.length + H))
          ] }),
          Ve && (N == null ? void 0 : N.footer) !== !1 && /* @__PURE__ */ f(
            Cl,
            {
              count: Ie.count,
              max: N == null ? void 0 : N.max,
              hiddenCount: (N == null ? void 0 : N.hiddenNote) === !1 ? 0 : Ie.hiddenCount,
              clear: (N == null ? void 0 : N.clear) !== !1,
              theme: q,
              onClear: Ie.clear,
              hero: (N == null ? void 0 : N.mode) === "live" ? void 0 : {
                label: $n,
                onClick: () => {
                  Ie.commit(), lt();
                },
                disabled: Ie.count === 0
              }
            }
          )
        ]
      }
    ),
    Te ?? Ot ?? (zt == null ? void 0 : zt.body) ?? document.body
  ) : null;
  return Ee ? /* @__PURE__ */ A(ot, { children: [
    /* @__PURE__ */ f("div", { ref: tt, "data-search-menu": !0, "data-mode": "hidden", className: "hidden", "aria-hidden": !0 }),
    Bi
  ] }) : t === "inline" ? /* @__PURE__ */ A("div", { ref: tt, "data-search-menu": !0, "data-mode": t, className: "relative inline-flex", style: { width: "100%" }, children: [
    Qa,
    Bi
  ] }) : /* @__PURE__ */ f(
    Fo,
    {
      expanded: Ae,
      collapsedWidth: C,
      expandedWidth: z,
      rootRef: tt,
      "data-search-menu": !0,
      "data-mode": t,
      trigger: ce ? ce({ open: ae, expanded: Ae, toggle: tn }) : /* @__PURE__ */ f(
        Je,
        {
          ref: ht,
          type: "button",
          variant: s,
          size: "minimal",
          theme: q === "dark" ? "dark" : "light",
          icon: rt,
          onClick: tn,
          className: `w-full justify-start ${Ae ? "pointer-events-none" : ""} ${l ?? ""}`,
          tabIndex: Ae ? -1 : 0,
          "data-search-trigger": !0,
          children: /* @__PURE__ */ f("span", { className: "min-w-0 truncate", children: r })
        }
      ),
      field: /* @__PURE__ */ A(ot, { children: [
        Za,
        Bi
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
function Rp(n) {
  return n.split(",").map((e) => e.trim()).filter(Boolean);
}
function Ip(n) {
  const e = n.split(",");
  return (e[e.length - 1] || "").trim();
}
function ki(n, e, t = "id") {
  const r = n.trim();
  if (!r) return "";
  const i = e.find((l) => Mn(l, t) === r);
  if (i) return Mn(i, t);
  const o = r.toLowerCase(), s = e.find((l) => l.label.toLowerCase() === o);
  return s ? Mn(s, t) : r;
}
function Ls(n, e, t = "id") {
  const r = /* @__PURE__ */ new Set(), i = [];
  for (const o of Rp(n)) {
    const s = ki(o, e, t);
    !s || r.has(s) || (r.add(s), i.push(s));
  }
  return i;
}
function $p(n, e, t, r, i) {
  if (i) return Ls(n, e, t);
  const o = new Set(e.map((l) => Mn(l, t))), s = Ls(n, e, t).filter((l) => o.has(l));
  return s.length === 0 && n.trim() !== "" ? [...r] : s;
}
function Dp(n, e, t = "id") {
  const r = n.split(",").map((l) => l.trim()).filter(Boolean), i = n.trimEnd().endsWith(",") ? r : r.slice(0, -1), o = /* @__PURE__ */ new Set(), s = [];
  for (const l of i) {
    const a = ki(l, e, t);
    !a || o.has(a) || (o.add(a), s.push(a));
  }
  return s;
}
function Lp(n, e, t = "id") {
  const r = n.trim();
  if (!r) return !0;
  const i = r.toLowerCase();
  return e.some((o) => Mn(o, t).toLowerCase() === i || o.label.toLowerCase() === i);
}
function Pp(n, e, t = "id") {
  const r = new Set(e.map((i) => Mn(i, t)));
  return n.filter((i) => !r.has(i));
}
function Ps(n, e, t, r, i) {
  return i ? i([...n], [...e]) : r === "count" ? n.length ? `${n.length} selected` : "" : r === "chips" ? "" : n.map((o) => Ga(o, e, t)).join(", ");
}
const zp = () => {
};
function Zm({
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
  badge: h,
  trailing: p,
  anchoredKeys: m,
  anchoredLabel: g = "Element link anchor",
  placeholder: v = "Select…",
  readOnly: b = !1,
  inputReadOnly: k = !1,
  disabled: E = !1,
  autoFocus: w = !1,
  defaultOpen: M = !1,
  selectAllOnOpen: C = !0,
  uppercase: z = !1,
  allowFreeText: j = !0,
  theme: x,
  className: W = "",
  style: F,
  panelWidth: q,
  panelMinWidth: U,
  initialQuery: te,
  keepAllRows: re = !1,
  maxMenuHeight: pe,
  portalTarget: se,
  autoGrow: $ = !1,
  skipComma: D = !1,
  collapsedWidth: O = 140,
  expandedWidth: de = 280,
  createLabel: N,
  onCreateItem: J,
  onExit: fe,
  onEscape: Ee,
  onTabExit: X,
  loadItems: Te,
  emptyTitle: ce,
  emptyHint: T,
  sortItems: R,
  max: le,
  disabledIds: Y,
  indicator: xe,
  browse: Me,
  groupToken: $e
}) {
  const ge = Ht(), we = x ?? (ge == null ? void 0 : ge.mode) ?? "light", B = Ze(), L = oe((V) => Mn(V, i), [i]), ke = Ye(() => t.map(L), [t, L]), ae = Ye(() => new Map(t.map((V) => [L(V), V])), [t, L]), De = oe((V) => Ga(V, t, i), [t, i]), Ae = Ye(() => new Set([...m ?? []].map((V) => V.toLowerCase())), [m]), [Ce, st] = ee(!1), [Ke, je] = ee(""), [et, Rt] = ee(() => {
    const V = te ?? "";
    return z ? V.toUpperCase() : V;
  }), [_, Q] = ee(et), [He, Re] = ee(() => [...n]), [yt, bt] = ee(null), [We, tt] = ee(!1), It = S(null), ht = S(null), nt = S(null), Pt = S(null), Ct = S(null), zt = S(n.join("\0")), Ot = S(!1), pt = S(/* @__PURE__ */ new Set()), P = S(!1), Z = S(!1), ve = S(!1), Fe = S(!1), dt = S(0), Et = S(""), vt = S([...n]), Zt = n.join("\0"), $t = Ye(
    () => Ps(n, t, i, l, a),
    [n, t, i, l, a]
  ), en = oe((V) => {
    if (u) return u([...V], t);
    if (o === "single") return V[0] ? De(V[0]) : "";
    const Se = V.map(De).join(", ");
    return D ? Se : V.length ? `${Se}, ` : "";
  }, [u, t, o, De, D]);
  me(() => {
    Ce || (Re([...n]), vt.current = [...n], zt.current = Zt);
  }, [Zt, Ce]);
  const Ft = oe(() => {
    if (Ce || b || E) return;
    Ot.current = !1, P.current = !0;
    const V = en(n);
    Et.current = V, vt.current = [...n], Re([...n]), je(V), Q(et), Rt(""), st(!0);
  }, [Ce, b, E, n, en, et]);
  Qe(() => {
    if (!Ce) return;
    const V = It.current ?? ht.current;
    V && (V.focus(), (V instanceof HTMLInputElement || V instanceof HTMLTextAreaElement) && (o === "single" && C ? V.setSelectionRange(0, V.value.length) : V.setSelectionRange(V.value.length, V.value.length)));
  }, [Ce]), Qe(() => {
    if (!Fe.current) return;
    Fe.current = !1;
    const V = It.current;
    V && (V.focus(), V.setSelectionRange(V.value.length, V.value.length));
  }, [Ke]), Qe(() => {
    if (Ce) {
      ve.current = !1;
      return;
    }
    ve.current && (ve.current = !1, s === "morph" && Ja(nt.current) && Ya(nt.current, ht.current));
  }, [Ce, s]), me(() => {
    (M || w) && Ft();
  }, []);
  const fn = o === "single" ? _ : Ip(Ke), xn = Te ? yt ?? [] : t, wn = Ye(
    () => R ? R(xn, He) : xn,
    [xn, R, He]
  ), _e = fn.trim(), I = !!J && j && !We && !!_e && !Lp(_e, xn, i);
  me(() => {
    if (!Te || !Ce) return;
    const V = fn.trim();
    if (!V) {
      bt(null), tt(!1);
      return;
    }
    tt(!0);
    const Se = ++dt.current, Le = setTimeout(() => {
      Te(V).then((xt) => {
        dt.current === Se && (bt(xt), tt(!1));
      }).catch(() => {
        dt.current === Se && (bt([]), tt(!1));
      });
    }, 400);
    return () => clearTimeout(Le);
  }, [Te, Ce, fn]);
  const ue = Ye(() => {
    const V = wn.filter((Se) => !Se.hidden).map((Se) => ({
      id: L(Se),
      label: Se.label,
      group: Se.group,
      detail: Se.detail,
      icon: Se.icon,
      disabled: !!Se.disabled || !!(Y != null && Y.includes(L(Se))),
      fields: Se.fields,
      keywords: Se.keywords,
      rowClassName: Se.rowClassName,
      rowStyle: Se.rowStyle
    }));
    return I && V.unshift({
      id: _e,
      label: N ? N(_e) : `Add “${_e}”…`,
      keywords: _e,
      checkable: !1,
      tone: "create",
      pinned: !0
    }), V;
  }, [wn, L, Y, I, _e, N]), ye = oe((V) => {
    const Se = V.join("\0");
    if (Se !== zt.current) {
      if (zn(V, n)) {
        zt.current = Se;
        return;
      }
      if (zt.current = Se, e(V), J)
        for (const Le of Pp(V, t, i))
          pt.current.has(Le) || (pt.current.add(Le), J(Le));
    }
  }, [n, e, J, t, i]), ze = oe((V, Se) => {
    !Se || !J || !j || t.some((Le) => L(Le) === V) || pt.current.has(V) || (pt.current.add(V), J(V));
  }, [J, j, t, L]), Ne = oe((V = !0, Se = !1) => {
    if (!P.current || (Se && s === "morph" && (ve.current = !0), P.current = !1, b || E)) return;
    if (Ot.current) {
      Ot.current = !1;
      return;
    }
    const Le = Et.current, xt = new Set(ke), rt = o === "single" ? (() => {
      const mn = Le.trim();
      if (!mn) return j ? [] : n;
      const Dn = ki(mn, t, i);
      return !j && !xt.has(Dn) ? n : [Dn];
    })() : Ut(
      $p(Le, t, i, n, j),
      ke
    );
    vt.current = rt, Re(rt), Q(""), st(!1), ye(rt), V && !Z.current && (fe == null || fe());
  }, [b, E, o, t, i, ke, j, n, ye, fe, s]), Oe = oe((V) => {
    st(V), V || Ne();
  }, [Ne]), qe = oe(() => {
    s === "morph" && Ce && (ve.current = !0), Ot.current = !0, P.current = !1;
    const V = en(n);
    Et.current = V, vt.current = [...n], Re([...n]), je(V), Q(""), st(!1), Ee == null || Ee();
  }, [n, en, Ee, s, Ce]);
  me(() => {
    var xt;
    if (!Ce) return;
    const Se = (((xt = nt.current) == null ? void 0 : xt.ownerDocument) ?? document).defaultView;
    if (!Se) return;
    const Le = (rt) => {
      rt.key === "Escape" && (rt.preventDefault(), rt.stopImmediatePropagation(), qe());
    };
    return Se.addEventListener("keydown", Le, !0), () => Se.removeEventListener("keydown", Le, !0);
  }, [Ce, qe]);
  const Be = oe((V) => {
    const Se = Ut(V, ke), Le = en(Se);
    vt.current = Se, Et.current = Le, Re(Se), Fe.current = !0, je(Le);
  }, [ke, en]), mt = oe((V) => {
    const Se = V.id;
    s === "morph" && (ve.current = !0), P.current = !1;
    const Le = De(Se);
    vt.current = [Se], Et.current = Le, Re([Se]), je(Le), Q(""), st(!1), ye([Se]), Z.current || fe == null || fe();
  }, [De, ye, fe, s]), Jt = (V) => {
    var Se, Le, xt, rt;
    if (V.key === "Escape") {
      V.preventDefault(), qe();
      return;
    }
    if (V.key === "Tab") {
      if (X) {
        if (V.preventDefault(), o === "single" && Ce) {
          Z.current = !0;
          const mn = (Se = Ct.current) == null ? void 0 : Se.activateHighlighted();
          if (Z.current = !1, mn) {
            X(It.current ?? void 0);
            return;
          }
        }
        Ce && Ne(!1, !0), X(It.current ?? void 0);
        return;
      }
      if (o === "single" && Ce) {
        Z.current = !0;
        const mn = (Le = Ct.current) == null ? void 0 : Le.activateHighlighted();
        if (Z.current = !1, mn) {
          fe == null || fe();
          return;
        }
      }
      Ce && Ne(!1, !0), fe == null || fe();
      return;
    }
    if (V.key === "ArrowDown" || V.key === "ArrowUp") {
      if (V.preventDefault(), !Ce) {
        Ft();
        return;
      }
      (xt = Ct.current) == null || xt.moveHighlight(V.key === "ArrowDown" ? 1 : -1);
      return;
    }
    if (V.key === "Enter") {
      if (V.preventDefault(), V.stopPropagation(), sn(V) || Ce && ((rt = Ct.current) != null && rt.activateHighlighted())) return;
      Ne(!0, !0);
      return;
    }
  }, Ve = (V) => {
    var Le;
    const Se = z ? V.target.value.toUpperCase() : V.target.value;
    if (Et.current = Se, je(Se), o === "single" && Q(Se), Ce || (P.current = !0, Ot.current = !1, st(!0)), o === "multiple") {
      const xt = Ut(Dp(Se, t, i), ke);
      vt.current = xt, Re(xt), (Le = Ct.current) == null || Le.setSelection(xt);
    }
  }, kn = () => {
    if (P.current) {
      if (Ot.current) {
        Ot.current = !1;
        return;
      }
      Ne();
    }
  }, jt = oe((V, Se) => {
    const Le = ae.get(V.id);
    if (!Le)
      return /* @__PURE__ */ A(ot, { children: [
        /* @__PURE__ */ f(Ci, { className: "h-3.5 w-3.5 shrink-0" }),
        /* @__PURE__ */ f("span", { className: "flex-1 truncate", children: V.label })
      ] });
    const xt = !!m && (i === "label" ? Ae.has(Le.label.toLowerCase()) : m.has(L(Le))), rt = (h == null ? void 0 : h(Le)) ?? Le.badge ?? null;
    return /* @__PURE__ */ A(ot, { children: [
      d ? d(Le, Se.checked) : /* @__PURE__ */ A(ot, { children: [
        Le.icon && /* @__PURE__ */ f("span", { className: "shrink-0 [&>svg]:h-3.5 [&>svg]:w-3.5", children: Le.icon }),
        /* @__PURE__ */ f("span", { className: "flex-1 truncate", children: Le.label }),
        rt && /* @__PURE__ */ f("span", { className: "shrink-0 text-[10px] text-[color:var(--ui-text-faint)]", children: rt }),
        p == null ? void 0 : p(Le)
      ] }),
      xt && /* @__PURE__ */ f("span", { className: "shrink-0 inline-flex", title: g, "aria-label": g, children: /* @__PURE__ */ f(uc, { className: "h-3.5 w-3.5 text-amber-500" }) })
    ] });
  }, [ae, m, Ae, i, L, h, d, p, g]), Nt = /* @__PURE__ */ f(
    Ap,
    {
      ref: Ct,
      mode: "inline",
      hideTrigger: !0,
      open: Ce,
      onOpenChange: Oe,
      anchorRef: s === "morph" ? Pt : nt,
      items: ue,
      groups: r,
      query: fn,
      onSelect: mt,
      closeOnSelect: o === "single",
      selectedId: o === "single" && He[0] !== void 0 ? ki(He[0], t, i) : void 0,
      multiple: o === "multiple" ? {
        selectedIds: He,
        mode: "live",
        onDraftChange: Be,
        onToggle: ze,
        onCommit: zp,
        max: le,
        disabledIds: Y,
        indicator: xe,
        groupToken: $e
      } : void 0,
      openOnFocus: !1,
      autoFocus: !1,
      highlightOnOpen: o === "single",
      browseAll: r.length === 0,
      browseExpanded: r.length > 0 && (Me ?? "open") === "open",
      expandableGroups: r.length > 0 && Me === "accordion",
      groupExpandMode: "single",
      renderItem: jt,
      emptyTitle: We ? "Searching…" : ce,
      emptyHint: We ? "Fetching matching records." : T,
      theme: we,
      panelWidth: q,
      panelMinWidth: U,
      keepAllRows: re,
      maxMenuHeight: pe,
      portalTarget: se
    }
  ), Ie = s === "chip", Wt = s === "wrap", $n = !Ie && !Wt && $, lt = !Ce && !$t, hn = Ce ? Ke : $t, qt = {
    ref: It,
    /* Chip: the INPUT holds the committed keys (cast reads "1") while the
       overlay renders the resolved face ("1. GEORGE") — the old
       EntityDropdown's transparent-input contract. */
    value: Ce ? Ke : Ie ? n.join(", ") : $t,
    disabled: E,
    readOnly: k,
    placeholder: "",
    onFocus: Ft,
    onClick: Ft,
    onChange: Ve,
    onBlur: kn,
    onKeyDown: Jt,
    autoComplete: "off",
    spellCheck: !1
  }, pn = K(5, 7, B), tn = K(9, 12, B), br = K(12, 14, B);
  if (s === "button") {
    const V = (rt) => Jt(rt), Se = Ce ? He : n, Le = Ps(Se, t, i, l, a), xt = !Le;
    return /* @__PURE__ */ A(
      "div",
      {
        ref: nt,
        "data-picker-field": !0,
        className: `relative ${W}`,
        style: F,
        onMouseDown: (rt) => rt.stopPropagation(),
        onContextMenu: (rt) => {
          rt.preventDefault(), rt.stopPropagation();
        },
        children: [
          c ? /* @__PURE__ */ f("span", { className: "pointer-events-none flex w-full min-w-0 items-center", children: c({ values: [...Se], items: t, display: Le, open: Ce, toggle: Ft }) }) : /* @__PURE__ */ A(
            Je,
            {
              ref: ht,
              variant: "outline",
              theme: we === "dark" ? "dark" : "light",
              disabled: E,
              onClick: b ? void 0 : () => Ce ? Ne() : Ft(),
              onKeyDown: V,
              "data-state": Ce ? "open" : "closed",
              "aria-haspopup": "listbox",
              "aria-expanded": Ce,
              className: "w-full justify-between gap-2",
              children: [
                l === "chips" && Se.length > 0 ? /* @__PURE__ */ f("span", { className: "flex min-w-0 flex-1 flex-wrap items-center gap-1 overflow-hidden", children: Se.map((rt) => /* @__PURE__ */ f(
                  "span",
                  {
                    className: "inline-flex items-center rounded border border-[color:var(--ui-border)] bg-[var(--ui-card-bg)] px-1.5 py-0.5 text-[10px] text-[color:var(--ui-text)]",
                    children: De(rt)
                  },
                  rt
                )) }) : /* @__PURE__ */ f("span", { className: `min-w-0 flex-1 truncate text-left ${xt ? "italic text-[color:var(--ui-text-faint)]" : ""}`, children: Le || v }),
                /* @__PURE__ */ f(cn, { className: "h-3 w-3 shrink-0 text-[color:var(--ui-text-faint)]" })
              ]
            }
          ),
          Nt
        ]
      }
    );
  }
  if (s === "morph")
    return /* @__PURE__ */ f(
      Fo,
      {
        expanded: Ce,
        collapsedWidth: O,
        expandedWidth: de,
        rootRef: nt,
        "data-picker-field": !0,
        className: W,
        style: F,
        trigger: c ? c({ values: [...n], items: t, display: $t, open: Ce, toggle: Ft }) : (
          /* The collapsed face IS the chip: one trigger recipe for both
             faces, so a morph picker matches every other value field. */
          /* @__PURE__ */ A(
            "button",
            {
              type: "button",
              disabled: E,
              tabIndex: Ce ? -1 : 0,
              onClick: Ft,
              className: "ui-press flex w-full cursor-pointer select-none items-center justify-between gap-2 rounded-[var(--ui-radius-btn)] border border-[color:var(--ui-border-strong)] bg-[var(--ui-panel-bg)] text-left outline-none transition-colors hover:border-[color:var(--ui-input-focus-border)] disabled:cursor-default disabled:opacity-50",
              style: { padding: `${pn}px ${tn}px`, fontSize: br },
              children: [
                /* @__PURE__ */ f("span", { className: `min-w-0 flex-1 truncate ${lt ? "italic text-[color:var(--ui-text-muted)]" : ""}`, children: $t || v }),
                /* @__PURE__ */ f(cn, { className: "pointer-events-none h-3 w-3 shrink-0 text-[color:var(--ui-text-faint)]" })
              ]
            }
          )
        ),
        field: /* @__PURE__ */ A("div", { ref: Pt, className: "relative h-full", children: [
          /* @__PURE__ */ f(
            "input",
            {
              ...qt,
              tabIndex: Ce ? 0 : -1,
              className: `${Fn("sm")} h-full w-full`
            }
          ),
          Nt
        ] })
      }
    );
  const vr = Ie ? K(5, 7, B) : 0, nn = Ie ? K(9, 12, B) : 0;
  return b ? /* @__PURE__ */ f(
    "div",
    {
      ref: nt,
      "data-picker-field": !0,
      className: `relative ${Ie ? "flex w-full items-center gap-1.5 rounded border border-[color:var(--ui-border-strong)] bg-[var(--ui-panel-bg)] text-left" : Wt ? "min-h-[1lh] w-full pb-[1lh]" : "h-[1lh] w-full"} ${W}`,
      style: Ie ? { padding: `${vr}px ${nn}px`, fontSize: K(12, 14, B), ...F } : F,
      children: /* @__PURE__ */ f(
        "input",
        {
          readOnly: !0,
          tabIndex: -1,
          value: $t,
          className: Ie ? "w-full min-w-0 bg-transparent outline-none" : "absolute inset-0 h-full w-full bg-transparent text-inherit outline-none",
          style: { color: "inherit", caretColor: "transparent" }
        }
      )
    }
  ) : /* @__PURE__ */ A(
    "div",
    {
      ref: nt,
      "data-picker-field": !0,
      className: `relative ${Ie ? "ui-press flex w-full items-center gap-1.5 rounded-[var(--ui-radius-btn)] border border-[color:var(--ui-border-strong)] bg-[var(--ui-panel-bg)] text-left outline-none focus-within:border-[color:var(--ui-input-focus-border)]" : Wt ? "min-h-[1lh] w-full pb-[1lh]" : $n ? "w-max max-w-[400px] min-w-[72px]" : "h-[1lh] w-full"} ${W}`,
      style: Ie ? { padding: `${vr}px ${nn}px`, fontSize: br, ...F } : F,
      onMouseDown: (V) => V.stopPropagation(),
      onContextMenu: (V) => {
        V.preventDefault(), V.stopPropagation();
      },
      onAuxClick: Ft,
      children: [
        Ie && c ? /* @__PURE__ */ f("span", { className: "pointer-events-none flex min-w-0 flex-1 items-center", children: c({ values: [...n], items: t, display: $t, open: Ce, toggle: Ft }) }) : l === "chips" && !Ce ? /* @__PURE__ */ A("span", { className: "flex min-w-0 flex-1 flex-wrap items-center gap-1", children: [
          n.map((V) => /* @__PURE__ */ f(
            "span",
            {
              className: "inline-flex items-center rounded border border-[color:var(--ui-border)] bg-[var(--ui-card-bg)] px-1.5 py-0.5 text-[10px] text-[color:var(--ui-text)]",
              children: De(V)
            },
            V
          )),
          n.length === 0 && /* @__PURE__ */ f("span", { className: "italic text-[color:var(--ui-text-muted)]", children: v })
        ] }) : /* @__PURE__ */ f(
          "span",
          {
            className: `pointer-events-none text-left ${Ie ? "min-w-0 flex-1 truncate" : Wt ? "block whitespace-pre-wrap break-words leading-relaxed" : "absolute inset-y-0 inset-x-0 flex items-center truncate whitespace-nowrap"} ${lt ? "italic text-[color:var(--ui-text-muted)]" : ""}`,
            children: hn || v
          }
        ),
        Wt ? /* @__PURE__ */ f(
          "textarea",
          {
            ...qt,
            rows: 1,
            className: "absolute inset-0 h-full w-full resize-none overflow-hidden whitespace-pre-wrap break-words bg-transparent text-transparent outline-none",
            style: { caretColor: "#2563eb", color: "transparent" }
          }
        ) : /* @__PURE__ */ f(
          "input",
          {
            ...qt,
            className: $n ? "block w-full bg-transparent text-transparent outline-none" : "absolute inset-0 h-full w-full bg-transparent text-transparent outline-none",
            style: $n ? { fieldSizing: "content", width: "auto", minWidth: 72, maxWidth: 400, caretColor: "#2563eb", color: "transparent" } : Ie ? { caretColor: "#2563eb", color: "transparent", paddingLeft: nn, paddingRight: nn + 16 } : { caretColor: "#2563eb", color: "transparent" }
          }
        ),
        Ie && /* @__PURE__ */ f(cn, { className: "pointer-events-none h-3 w-3 shrink-0 text-[color:var(--ui-text-faint)]" }),
        Nt
      ]
    }
  );
}
const Xt = "all", hr = "All columns", Bo = 1, Op = "glide-column-view:v1";
function Ho(n) {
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
function pr(n) {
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
function Si(n) {
  return {
    mode: n.mode,
    order: [...n.order],
    visible: n.visible ? [...n.visible] : null,
    frozen: [...n.frozen],
    ...n.widths ? { widths: { ...n.widths } } : {}
  };
}
function zs(n) {
  const e = Ho(n);
  if (!e.some((i) => i.defaultVisible === !1 && !i.locked))
    return { mode: "all", order: [], visible: null, frozen: [] };
  const r = e.filter((i) => i.locked || i.defaultVisible !== !1).map((i) => i.key);
  return r.length === 0 ? { mode: "all", order: [], visible: null, frozen: [] } : { mode: "custom", order: e.map((i) => i.key), visible: r, frozen: [] };
}
function ln(n, e, t) {
  const r = Ho(n), i = new Map(r.map((x) => [x.key, x])), o = r.map((x) => x.key), s = new Set(o), l = r.filter((x) => x.locked).map((x) => x.key), a = new Set(l), u = new Set(r.filter((x) => x.identity && !x.locked).map((x) => x.key)), c = e ?? (t == null ? void 0 : t.defaultLayout) ?? zs(r), d = (x, W, F, q, U) => {
    const te = o.filter((D) => !a.has(D)), re = te.filter((D) => q.includes(D) && u.has(D)), pe = te.filter((D) => !re.includes(D)), se = [...l, ...re, ...pe], $ = [...se];
    return Os(
      r,
      i,
      l,
      u,
      $,
      se,
      re,
      { mode: x, order: [], visible: null, frozen: re, ...U ? { widths: U } : {} }
    );
  };
  if (!c || c.mode !== "custom") {
    const x = Array.isArray(c == null ? void 0 : c.frozen) ? c.frozen.filter((F) => typeof F == "string") : [], W = pr(c == null ? void 0 : c.widths);
    return d("all", [], null, x, W);
  }
  const h = Array.isArray(c.order) ? c.order.filter((x) => typeof x == "string") : [], p = Array.isArray(c.visible) ? c.visible.filter((x) => typeof x == "string") : [], m = Array.isArray(c.frozen) ? c.frozen.filter((x) => typeof x == "string") : [], g = pr(c.widths), v = /* @__PURE__ */ new Set([...h, ...p]), b = [], k = /* @__PURE__ */ new Set();
  for (const x of h)
    s.has(x) && !k.has(x) && (b.push(x), k.add(x));
  for (const x of p)
    s.has(x) && !k.has(x) && (b.push(x), k.add(x));
  for (const x of o)
    k.has(x) || (b.push(x), k.add(x), v.has(x) || v.add(x));
  const E = /* @__PURE__ */ new Set();
  for (const x of p) s.has(x) && E.add(x);
  for (const x of l) E.add(x);
  if (E.size === 0)
    return ln(r, zs(r));
  const w = /* @__PURE__ */ new Set();
  for (const x of m)
    u.has(x) && E.has(x) && w.add(x);
  const M = Fp(b, l, E, w, u), C = M.filter((x) => E.has(x)), z = M.filter((x) => w.has(x) && E.has(x) && !a.has(x)), j = M;
  return Os(
    r,
    i,
    l,
    u,
    C,
    j,
    z,
    {
      mode: "custom",
      order: j,
      visible: C,
      frozen: z,
      ...g ? { widths: g } : {}
    }
  );
}
function Fp(n, e, t, r, i) {
  const o = e.filter((d) => t.has(d)), s = new Set(o), l = n.filter((d) => r.has(d) && i.has(d) && t.has(d) && !s.has(d)), a = new Set(l);
  for (const d of r)
    i.has(d) && t.has(d) && !s.has(d) && !a.has(d) && (l.push(d), a.add(d));
  const u = /* @__PURE__ */ new Set([...o, ...l]), c = n.filter((d) => !u.has(d));
  return [...o, ...l, ...c];
}
function Os(n, e, t, r, i, o, s, l) {
  const a = new Set(i), u = new Set(s), c = new Set(t), d = o.map((b, k) => {
    const E = e.get(b);
    return E ? {
      spec: E,
      visible: a.has(b),
      frozen: u.has(b) && !c.has(b),
      orderIndex: k
    } : null;
  }).filter((b) => b != null), h = d.filter((b) => b.visible), p = d.filter((b) => !b.visible), m = t.filter((b) => a.has(b)), g = s.filter((b) => a.has(b)), v = [...m, ...g];
  return {
    specs: n,
    ordered: d,
    visible: h,
    visibleKeys: h.map((b) => b.spec.key),
    hidden: p,
    hiddenKeys: p.map((b) => b.spec.key),
    hiddenCount: p.length,
    lockedKeys: m,
    frozenKeys: g,
    pinnedKeys: v,
    pinnedCount: v.length,
    layout: l
  };
}
function eg(n, e) {
  const t = pr(e);
  return {
    mode: "custom",
    order: n.layout.mode === "custom" && n.layout.order.length > 0 ? [...n.layout.order] : n.ordered.map((r) => r.spec.key),
    visible: [...n.visibleKeys],
    frozen: [...n.frozenKeys],
    ...t ? { widths: t } : {}
  };
}
function Kr(n, e, t, r, i) {
  return ln(n, {
    mode: "custom",
    order: e,
    visible: t,
    frozen: r,
    ...i ? { widths: i } : {}
  }).layout;
}
function Pi(n) {
  return n.layout.mode === "custom" && n.layout.order.length > 0 ? [...n.layout.order] : n.ordered.map((e) => e.spec.key);
}
function tg(n, e, t, r) {
  const i = ln(e, n), o = i.ordered.find((c) => c.spec.key === t);
  if (!o) return i.layout;
  if (o.spec.locked && r !== !0) return n ?? i.layout;
  const s = r ?? !o.visible;
  if (s === o.visible || !s && i.visibleKeys.length <= 1) return n ?? i.layout;
  const l = new Set(i.visibleKeys);
  s ? l.add(t) : l.delete(t);
  const a = Pi(i), u = a.filter((c) => l.has(c));
  return Kr(e, a, u, i.frozenKeys, n == null ? void 0 : n.widths);
}
function ng(n, e, t) {
  const r = ln(e, n), i = new Set(t), o = new Set(r.visibleKeys);
  let s = !1;
  for (const u of r.ordered)
    u.spec.locked || !u.visible && i.has(u.spec.key) && (o.add(u.spec.key), s = !0);
  if (!s) return n ?? r.layout;
  const l = Pi(r), a = l.filter((u) => o.has(u));
  return Kr(e, l, a, r.frozenKeys, n == null ? void 0 : n.widths);
}
function Bp(n, e) {
  const t = ln(e, n);
  return ln(e, {
    mode: "all",
    order: [],
    visible: null,
    frozen: [...t.frozenKeys],
    ...n != null && n.widths ? { widths: n.widths } : {}
  }).layout;
}
function rg(n, e, t, r) {
  const i = ln(e, n), o = i.ordered.find((k) => k.spec.key === t);
  if (!o || !o.visible || o.spec.locked) return n ?? i.layout;
  const s = new Set(i.frozenKeys), l = i.visibleKeys.filter((k) => !i.lockedKeys.includes(k) && s.has(k) === s.has(t)), a = l.indexOf(t), u = a + r;
  if (a < 0 || u < 0 || u >= l.length) return n ?? i.layout;
  const c = l[u], d = [...i.visibleKeys], h = d.indexOf(t), p = d.indexOf(c);
  if (h < 0 || p < 0) return n ?? i.layout;
  d[h] = c, d[p] = t;
  const m = Pi(i), g = new Set(i.visibleKeys);
  let v = 0;
  const b = m.map((k) => g.has(k) ? d[v++] : k);
  return Kr(e, b, d, i.frozenKeys, n == null ? void 0 : n.widths);
}
function ig(n, e, t, r) {
  const i = ln(e, n), o = i.ordered.find((a) => a.spec.key === t);
  if (!o || !o.spec.identity || o.spec.locked || !o.visible || o.frozen === r) return n ?? i.layout;
  const s = new Set(i.frozenKeys);
  r ? s.add(t) : s.delete(t);
  const l = Pi(i);
  return Kr(e, l, i.visibleKeys, [...s], n == null ? void 0 : n.widths);
}
function og(n, e) {
  const t = ln(e, n), r = Ho(e).map((s) => s.key), i = new Set(t.visibleKeys), o = r.filter((s) => i.has(s));
  return Kr(e, r, o, t.frozenKeys, n == null ? void 0 : n.widths);
}
function Hp() {
  return {
    id: Xt,
    name: hr,
    builtin: !0,
    layout: { mode: "all", order: [], visible: null, frozen: [] }
  };
}
function _p(n) {
  return [Hp(), ...n.presets.map((e) => ({ ...e, layout: Si(e.layout) }))];
}
function Xa(n) {
  return _p({ presets: [...n] });
}
let Fs = 0;
function Kp(n) {
  const e = new Set(n.presets.map((r) => r.id));
  let t;
  do
    Fs += 1, t = `preset-${Date.now().toString(36)}-${Fs.toString(36)}`;
  while (e.has(t));
  return t;
}
function Bs(n, e, t = {}) {
  const r = n.trim();
  if (!r) return "Enter a preset name.";
  const i = r.toLowerCase();
  if (i === hr.toLowerCase())
    return `“${hr}” is reserved for the built-in view.`;
  if (!t.allowExistingUpdate) {
    const o = e.find((s) => s.id !== t.excludeId && s.name.trim().toLowerCase() === i);
    if (o) return `A preset named “${o.name}” already exists.`;
  }
  return null;
}
function sg(n, e, t, r) {
  const i = e.trim();
  if (!i || i.toLowerCase() === hr.toLowerCase())
    return { store: n, preset: null };
  const o = i.toLowerCase(), s = n.presets.find((c) => c.name.trim().toLowerCase() === o), a = {
    id: (s == null ? void 0 : s.id) ?? (r && r !== Xt && !n.presets.some((c) => c.id === r) ? r : Kp(n)),
    name: i,
    layout: Si(t)
  }, u = s ? n.presets.map((c) => c.id === s.id ? a : c) : [...n.presets, a];
  return { store: { ...n, presets: u }, preset: a };
}
function lg(n, e, t) {
  const r = t.trim();
  if (!r || e === Xt || r.toLowerCase() === hr.toLowerCase()) return n;
  const i = n.presets.find((s) => s.id === e);
  if (!i) return n;
  const o = r.toLowerCase();
  return n.presets.some((s) => s.id !== e && s.name.trim().toLowerCase() === o) || i.name === r ? n : { ...n, presets: n.presets.map((s) => s.id === e ? { ...s, name: r } : s) };
}
function ag(n, e) {
  return e === Xt || !n.presets.some((t) => t.id === e) ? n : {
    ...n,
    presets: n.presets.filter((t) => t.id !== e),
    activePresetId: n.activePresetId === e ? null : n.activePresetId
  };
}
function cg(n, e, t) {
  if (e === Xt) {
    const o = Bp(n.layout, t);
    return { ...n, layout: Hs(o), activePresetId: Xt };
  }
  const r = n.presets.find((o) => o.id === e);
  if (!r) return n;
  const i = ln(t, r.layout).layout;
  return { ...n, layout: Hs(i), activePresetId: e };
}
function Hs(n) {
  const { widths: e, ...t } = n;
  return t;
}
function jp(n) {
  if (!n || n.builtin) return;
  const e = pr(n.layout.widths);
  return e ? { ...e } : void 0;
}
function Wp(n, e) {
  if (!n && !e) return !0;
  if (!n || !e) return !1;
  const t = Object.keys(n), r = Object.keys(e);
  if (t.length !== r.length) return !1;
  for (const i of t) if (n[i] !== e[i]) return !1;
  return !0;
}
function _s(n) {
  return JSON.stringify({
    mode: n.mode,
    order: n.mode === "all" ? [] : n.order,
    visible: n.mode === "all" ? null : n.visible,
    frozen: n.frozen
  });
}
function ug(n, e, t, r) {
  const i = n.layout;
  if (i.mode === "all") return Xt;
  const o = _s(i), s = pr(r);
  for (const l of e) {
    if (l.builtin || l.id === Xt) continue;
    const a = ln(t, l.layout).layout;
    if (a.mode === "custom" && _s(a) === o && Wp(jp(l), s))
      return l.id;
  }
  return null;
}
function qp(n, e) {
  const t = e.trim().toLowerCase();
  return t ? n.filter((r) => `${r.label} ${r.group ?? ""} ${r.key} ${r.description ?? ""}`.toLowerCase().includes(t)) : [...n];
}
function Vp(n) {
  var r;
  const e = [], t = /* @__PURE__ */ new Map();
  for (const i of n) {
    const o = ((r = i.group) == null ? void 0 : r.trim()) || "Columns";
    let s = t.get(o);
    s || (s = { group: o, columns: [] }, t.set(o, s), e.push(s)), s.columns.push(i);
  }
  return e;
}
const ao = () => ({
  version: Bo,
  layout: null,
  activePresetId: null,
  presets: []
});
function dg() {
  return ao();
}
function Ks(n) {
  if (!n || typeof n != "object" || Array.isArray(n)) return null;
  const e = n, t = e.mode === "all" || e.mode === "custom" ? e.mode : null;
  if (!t) return null;
  const r = (a) => Array.isArray(a) ? a.filter((u) => typeof u == "string" && u.length > 0) : [], i = t === "all" ? [] : r(e.order), o = t === "all" ? null : r(e.visible), s = r(e.frozen), l = pr(e.widths);
  return t === "custom" && !Array.isArray(e.visible) ? null : {
    mode: t,
    order: i,
    visible: o,
    frozen: s,
    ...l ? { widths: l } : {}
  };
}
function fg(n) {
  let e = n;
  if (typeof n == "string")
    try {
      e = JSON.parse(n);
    } catch {
      return ao();
    }
  if (!e || typeof e != "object" || Array.isArray(e)) return ao();
  const t = e, r = Ks(t.layout), i = [], o = /* @__PURE__ */ new Set([Xt]);
  if (Array.isArray(t.presets))
    for (const a of t.presets) {
      if (!a || typeof a != "object") continue;
      const u = a;
      if (typeof u.id != "string" || !u.id || o.has(u.id) || typeof u.name != "string" || !u.name.trim() || u.name.trim().toLowerCase() === hr.toLowerCase()) continue;
      const c = Ks(u.layout);
      c && (o.add(u.id), i.push({ id: u.id, name: u.name.trim(), layout: c }));
    }
  const s = t.activePresetId, l = typeof s == "string" && (s === Xt || i.some((a) => a.id === s)) ? s : null;
  return { version: Bo, layout: r, activePresetId: l, presets: i };
}
function hg(n) {
  const e = {
    version: Bo,
    layout: n.layout ? Si(n.layout) : null,
    activePresetId: n.activePresetId ?? null,
    presets: n.presets.map((t) => ({ id: t.id, name: t.name, layout: Si(t.layout) }))
  };
  return JSON.stringify(e);
}
function pg(n) {
  var o, s;
  const e = (l) => encodeURIComponent(l || ""), t = e(((o = n.userId) == null ? void 0 : o.trim()) || "local"), r = e(((s = n.projectId) == null ? void 0 : s.trim()) || "none"), i = e(n.gridKey.trim());
  return `${Op}:${t}:${r}:${i}`;
}
function mg(n, e, t) {
  if (!n || e.length === 0 || t.length === 0) return;
  const r = Math.max(0, Math.min(e.length - 1, Math.trunc(n[0]))), i = Math.max(0, Math.min(e.length - 1, Math.trunc(n[1]))), o = Math.min(r, i), s = Math.max(r, i), l = new Set(e.slice(o, s + 1)), a = [];
  if (t.forEach((d, h) => {
    l.has(d) && a.push(h);
  }), a.length === 0) return;
  const u = a[0], c = a[a.length - 1];
  if (c - u + 1 === a.length) {
    for (let d = u; d <= c; d++)
      if (!l.has(t[d])) return;
    return [u, c];
  }
}
function Jp({ open: n, onClose: e, model: t }) {
  const { specs: r, resolved: i, presets: o, activePresetId: s, canResetWidths: l } = t, [a, u] = ee("columns"), [c, d] = ee(""), [h, p] = ee(""), [m, g] = ee(null), [v, b] = ee(null), [k, E] = ee(""), w = S({ columns: null, order: null, presets: null }), M = S(null), C = sr(), z = s ?? (i.layout.mode === "all" ? Xt : null), j = Ye(() => Xa(o), [o]);
  me(() => {
    n && (d(""), p(""), g(null), b(null), E(""));
  }, [n]);
  const x = Ye(() => {
    const T = i.ordered.map((R) => R.spec);
    return c.trim() ? qp(T, c) : T;
  }, [i.ordered, c]), W = Ye(() => Vp(x), [x]), F = Ye(() => new Set(i.visibleKeys), [i.visibleKeys]), q = Ye(
    () => x.filter((T) => !F.has(T.key)).map((T) => T.key),
    [x, F]
  ), U = i.hiddenCount, te = i.visibleKeys.length, re = [
    { id: "columns", label: `Columns (${r.length})` },
    { id: "order", label: "Order" },
    { id: "presets", label: "Presets" }
  ], pe = oe((T, R) => {
    var xe;
    if (T.key !== "ArrowRight" && T.key !== "ArrowLeft" && T.key !== "Home" && T.key !== "End") return;
    T.preventDefault();
    let le = R;
    T.key === "ArrowRight" ? le = (R + 1) % re.length : T.key === "ArrowLeft" ? le = (R - 1 + re.length) % re.length : T.key === "Home" ? le = 0 : le = re.length - 1;
    const Y = re[le].id;
    u(Y), (xe = w.current[Y]) == null || xe.focus();
  }, [re.length]), se = oe(() => {
    q.length !== 0 && t.revealColumns(q);
  }, [q, t]), $ = oe(() => {
    const T = h.trim(), R = Bs(T, o, { allowExistingUpdate: !0 });
    if (R) {
      g(R);
      return;
    }
    t.savePreset(T), g(null), p("");
  }, [t, h, o]), D = oe((T) => {
    g(null), b(T.id), E(T.name);
  }, []), O = oe(() => {
    b(null), E(""), g(null);
  }, []), de = oe(() => {
    if (!v) return;
    const T = Bs(k, o, { excludeId: v });
    if (T) {
      g(T);
      return;
    }
    t.renamePreset(v, k.trim()), g(null), b(null), E("");
  }, [t, o, k, v]), N = i.visible, J = Ye(() => new Set(i.frozenKeys), [i.frozenKeys]), fe = Ye(() => new Set(i.lockedKeys), [i.lockedKeys]), Ee = (T) => fe.has(T.spec.key) ? "locked" : J.has(T.spec.key) ? "frozen" : "rest", X = Ye(() => {
    const T = { locked: 0, frozen: 0, rest: 0 };
    for (const R of N) T[Ee(R)] += 1;
    return T;
  }, [N, fe, J]), Te = (T, R) => {
    if (fe.has(T.spec.key)) return !1;
    const le = Ee(T), Y = N.filter(($e) => Ee($e) === le), Me = Y.findIndex(($e) => $e.spec.key === T.spec.key) + R;
    return Me >= 0 && Me < Y.length;
  }, ce = /* @__PURE__ */ A(Tu, { children: [
    /* @__PURE__ */ f(
      "span",
      {
        className: "mr-auto text-[11px] text-[color:var(--ui-text-muted)]",
        "data-glide-hidden-count": U,
        children: U > 0 ? `${U} hidden · ${te} of ${r.length} columns shown` : `${r.length} column${r.length === 1 ? "" : "s"} shown`
      }
    ),
    /* @__PURE__ */ f(Sr, { variant: "hero", onClick: e, children: "Done" })
  ] });
  return /* @__PURE__ */ f(
    Il,
    {
      open: n,
      onClose: e,
      title: "Manage columns",
      icon: /* @__PURE__ */ f(Xs, { className: "w-4 h-4" }),
      width: "max-w-[720px]",
      footer: ce,
      children: /* @__PURE__ */ A("div", { className: "p-4 sm:p-5 space-y-3", "data-glide-column-manager": !0, "data-glide-manager-tab": a, children: [
        /* @__PURE__ */ A("div", { className: "flex flex-wrap items-center gap-2", children: [
          /* @__PURE__ */ f(
            Je,
            {
              variant: "outline",
              onClick: () => t.showAll(),
              disabled: U === 0 && i.layout.mode === "all",
              icon: /* @__PURE__ */ f(ti, { className: "w-3.5 h-3.5 shrink-0" }),
              children: "Show all"
            }
          ),
          /* @__PURE__ */ f(
            Je,
            {
              variant: "outline",
              onClick: () => t.resetOrder(),
              icon: /* @__PURE__ */ f(Rr, { className: "w-3.5 h-3.5 shrink-0" }),
              children: "Reset order"
            }
          ),
          l && /* @__PURE__ */ f(
            Je,
            {
              variant: "outline",
              onClick: () => t.resetWidths(),
              icon: /* @__PURE__ */ f(Rr, { className: "w-3.5 h-3.5 shrink-0" }),
              children: "Reset widths"
            }
          )
        ] }),
        /* @__PURE__ */ f(
          "div",
          {
            role: "tablist",
            "aria-label": "Column settings",
            className: "flex items-center gap-1 border-b border-[color:var(--ui-border)] pb-1",
            children: re.map((T, R) => {
              const le = a === T.id;
              return /* @__PURE__ */ f(
                "button",
                {
                  ref: (Y) => {
                    w.current[T.id] = Y;
                  },
                  type: "button",
                  role: "tab",
                  id: `${C}-tab-${T.id}`,
                  "aria-selected": le,
                  "aria-controls": `${C}-panel-${T.id}`,
                  tabIndex: le ? 0 : -1,
                  onClick: () => u(T.id),
                  onKeyDown: (Y) => pe(Y, R),
                  className: `rounded-md px-2.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--ui-accent-focus)] ${le ? "bg-[var(--ui-item-active-bg)] text-[color:var(--ui-text-strong)]" : "text-[color:var(--ui-text-muted)] hover:bg-[var(--ui-item-hover-bg)] hover:text-[color:var(--ui-text-strong)]"}`,
                  children: T.label
                },
                T.id
              );
            })
          }
        ),
        a === "columns" && /* @__PURE__ */ A(
          "div",
          {
            role: "tabpanel",
            id: `${C}-panel-columns`,
            "aria-labelledby": `${C}-tab-columns`,
            className: "space-y-3",
            children: [
              /* @__PURE__ */ A("div", { className: "flex flex-wrap items-center gap-2", children: [
                /* @__PURE__ */ A("div", { className: "relative min-w-[180px] flex-1", children: [
                  /* @__PURE__ */ f(Ar, { className: "pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[color:var(--ui-text-faint)]", "aria-hidden": !0 }),
                  /* @__PURE__ */ f(
                    "input",
                    {
                      ref: M,
                      type: "text",
                      inputMode: "search",
                      value: c,
                      onChange: (T) => d(T.target.value),
                      placeholder: "Search columns, groups…",
                      "aria-label": "Search columns",
                      className: `w-full pl-8 pr-8 ${Fn("sm")}`,
                      "data-glide-column-search": !0
                    }
                  ),
                  c && /* @__PURE__ */ f(
                    "button",
                    {
                      type: "button",
                      "aria-label": "Clear column search",
                      title: "Clear search",
                      onClick: () => {
                        var T;
                        d(""), (T = M.current) == null || T.focus();
                      },
                      className: "absolute right-2 top-1/2 -translate-y-1/2 rounded p-0.5 text-[color:var(--ui-text-faint)] hover:text-[color:var(--ui-text-strong)] cursor-pointer",
                      children: /* @__PURE__ */ f(jn, { className: "w-3.5 h-3.5" })
                    }
                  )
                ] }),
                q.length > 0 && /* @__PURE__ */ A(
                  Je,
                  {
                    variant: "subtle",
                    size: "minimal",
                    onClick: se,
                    icon: /* @__PURE__ */ f(dc, { className: "w-3.5 h-3.5 shrink-0" }),
                    children: [
                      "Reveal ",
                      q.length,
                      " hidden match",
                      q.length === 1 ? "" : "es"
                    ]
                  }
                )
              ] }),
              /* @__PURE__ */ f("div", { className: "max-h-[min(48vh,460px)] overflow-y-auto rounded-md border border-[color:var(--ui-border)]", children: W.length === 0 ? /* @__PURE__ */ A("p", { className: "px-3 py-6 text-center text-xs text-[color:var(--ui-text-muted)]", "data-glide-column-search-empty": !0, children: [
                "No columns match “",
                c.trim(),
                "”."
              ] }) : W.map((T) => /* @__PURE__ */ A("div", { role: "group", "aria-label": T.group, "data-glide-column-group": T.group, children: [
                /* @__PURE__ */ A("div", { className: "sticky top-0 z-[1] border-b border-[color:var(--ui-border)] bg-[var(--ui-card-band)] px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-[color:var(--ui-text-faint)]", children: [
                  T.group,
                  /* @__PURE__ */ f("span", { className: "ml-1.5 font-normal normal-case tracking-normal text-[color:var(--ui-text-faint)]", children: T.columns.length })
                ] }),
                T.columns.map((R) => {
                  const le = i.ordered.find((B) => B.spec.key === R.key), Y = !!(le != null && le.visible), xe = !!R.locked, Me = !!(le != null && le.frozen), $e = Y && te <= 1 && !xe, ge = xe || $e, we = !Y && c.trim().length > 0;
                  return /* @__PURE__ */ A(
                    "div",
                    {
                      "data-glide-column-row": R.key,
                      "data-column-visible": Y ? "true" : "false",
                      style: we ? { boxShadow: "inset 2px 0 0 var(--ui-accent-solid)" } : void 0,
                      className: "flex items-center gap-2 px-2.5 py-1.5 text-xs hover:bg-[var(--ui-item-hover-bg)]",
                      children: [
                        /* @__PURE__ */ f(
                          kl,
                          {
                            variant: "plain",
                            checked: Y,
                            disabled: ge,
                            onChange: (B) => t.toggleColumn(R.key, B),
                            label: /* @__PURE__ */ f("span", { className: "truncate", title: R.label, children: R.label }),
                            className: "min-w-0 flex-1"
                          }
                        ),
                        !Y && /* @__PURE__ */ f("span", { className: "shrink-0 rounded border border-[color:var(--ui-border)] px-1 py-0.5 text-[9px] uppercase tracking-wide text-[color:var(--ui-text-faint)]", children: "Hidden" }),
                        xe && /* @__PURE__ */ A("span", { className: "inline-flex shrink-0 items-center gap-1 text-[10px] text-[color:var(--ui-text-faint)]", title: "Always shown", children: [
                          /* @__PURE__ */ f(Jo, { className: "w-3 h-3" }),
                          " Always shown"
                        ] }),
                        we && /* @__PURE__ */ f(
                          Je,
                          {
                            variant: "outline",
                            size: "minimal",
                            onClick: () => t.revealColumns([R.key]),
                            "aria-label": `Reveal ${R.label}`,
                            children: "Reveal"
                          }
                        ),
                        R.identity && !xe && /* @__PURE__ */ f(
                          Je,
                          {
                            variant: "subtle",
                            size: "minimal",
                            iconOnly: !0,
                            disabled: !Y,
                            active: Me,
                            onClick: () => t.setFrozen(R.key, !Me),
                            "aria-label": Me ? `Unfreeze ${R.label}` : `Freeze ${R.label}`,
                            title: Me ? `Unfreeze ${R.label}` : `Freeze ${R.label}`,
                            children: Me ? /* @__PURE__ */ f(Yo, { className: "w-3.5 h-3.5" }) : /* @__PURE__ */ f(Uo, { className: "w-3.5 h-3.5" })
                          }
                        )
                      ]
                    },
                    R.key
                  );
                })
              ] }, T.group)) }),
              c.trim() && /* @__PURE__ */ f("p", { className: "text-[11px] text-[color:var(--ui-text-muted)]", children: "Hidden fields are searched too — use Reveal to show a hidden match without moving the selected cell." })
            ]
          }
        ),
        a === "order" && /* @__PURE__ */ A(
          "div",
          {
            role: "tabpanel",
            id: `${C}-panel-order`,
            "aria-labelledby": `${C}-tab-order`,
            className: "space-y-3",
            children: [
              /* @__PURE__ */ f("p", { className: "text-[11px] text-[color:var(--ui-text-muted)]", children: "Reorder visible columns. Frozen identity columns stay pinned to the leading edge; use the pin to freeze or unfreeze." }),
              /* @__PURE__ */ f("div", { className: "max-h-[min(52vh,500px)] overflow-y-auto rounded-md border border-[color:var(--ui-border)] divide-y divide-[color:var(--ui-border)]", children: N.length === 0 ? /* @__PURE__ */ f("p", { className: "px-3 py-6 text-center text-xs text-[color:var(--ui-text-muted)]", children: "No visible columns." }) : N.map((T, R) => {
                const le = Ee(T), Y = R > 0 ? N[R - 1] : null, xe = [];
                R === 0 ? xe.push({ key: "start", label: le === "locked" ? "Always shown" : le === "frozen" ? "Frozen columns" : "Columns" }) : Y && Ee(Y) !== le && xe.push({ key: le, label: le === "frozen" ? "Frozen columns" : le === "rest" ? "Columns" : "Always shown" });
                const Me = T.spec.key, $e = fe.has(Me), ge = J.has(Me), we = T.spec.label, B = Te(T, -1), L = Te(T, 1);
                return /* @__PURE__ */ A(it.Fragment, { children: [
                  xe.map((ke) => /* @__PURE__ */ A(
                    "div",
                    {
                      className: "bg-[var(--ui-card-band)] px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-[color:var(--ui-text-faint)]",
                      children: [
                        ke.label,
                        ke.key === "frozen" && X.frozen > 0 ? ` (${X.frozen})` : ""
                      ]
                    },
                    ke.key
                  )),
                  /* @__PURE__ */ A(
                    "div",
                    {
                      "data-glide-order-row": Me,
                      "data-column-zone": le,
                      className: "flex items-center gap-2 px-2.5 py-1.5 text-xs hover:bg-[var(--ui-item-hover-bg)]",
                      children: [
                        /* @__PURE__ */ A("span", { className: "min-w-0 flex-1 truncate font-medium text-[color:var(--ui-text-strong)]", title: we, children: [
                          we,
                          T.spec.group && /* @__PURE__ */ f("span", { className: "ml-1.5 text-[10px] font-normal text-[color:var(--ui-text-faint)]", children: T.spec.group })
                        ] }),
                        $e ? /* @__PURE__ */ A("span", { className: "inline-flex shrink-0 items-center gap-1 text-[10px] text-[color:var(--ui-text-faint)]", children: [
                          /* @__PURE__ */ f(Jo, { className: "w-3 h-3" }),
                          " Pinned"
                        ] }) : /* @__PURE__ */ A(ot, { children: [
                          T.spec.identity && /* @__PURE__ */ f(
                            Je,
                            {
                              variant: "subtle",
                              size: "minimal",
                              iconOnly: !0,
                              active: ge,
                              onClick: () => t.setFrozen(Me, !ge),
                              "aria-label": ge ? `Unfreeze ${we}` : `Freeze ${we}`,
                              title: ge ? `Unfreeze ${we}` : `Freeze ${we}`,
                              children: ge ? /* @__PURE__ */ f(Yo, { className: "w-3.5 h-3.5" }) : /* @__PURE__ */ f(Uo, { className: "w-3.5 h-3.5" })
                            }
                          ),
                          /* @__PURE__ */ f(
                            Je,
                            {
                              variant: "subtle",
                              size: "minimal",
                              iconOnly: !0,
                              disabled: !B,
                              onClick: () => t.moveColumn(Me, -1),
                              "aria-label": `Move ${we} up`,
                              title: `Move ${we} up`,
                              children: /* @__PURE__ */ f(Us, { className: "w-3.5 h-3.5" })
                            }
                          ),
                          /* @__PURE__ */ f(
                            Je,
                            {
                              variant: "subtle",
                              size: "minimal",
                              iconOnly: !0,
                              disabled: !L,
                              onClick: () => t.moveColumn(Me, 1),
                              "aria-label": `Move ${we} down`,
                              title: `Move ${we} down`,
                              children: /* @__PURE__ */ f(Gs, { className: "w-3.5 h-3.5" })
                            }
                          )
                        ] })
                      ]
                    }
                  )
                ] }, Me);
              }) })
            ]
          }
        ),
        a === "presets" && /* @__PURE__ */ A(
          "div",
          {
            role: "tabpanel",
            id: `${C}-panel-presets`,
            "aria-labelledby": `${C}-tab-presets`,
            className: "space-y-3",
            children: [
              /* @__PURE__ */ A("div", { className: "flex flex-wrap items-end gap-2", children: [
                /* @__PURE__ */ A("label", { className: "min-w-[180px] flex-1", children: [
                  /* @__PURE__ */ f("span", { className: "mb-1 block text-[10px] font-semibold uppercase tracking-wider text-[color:var(--ui-text-faint)]", children: "Save current layout as" }),
                  /* @__PURE__ */ f(
                    "input",
                    {
                      type: "text",
                      value: h,
                      onChange: (T) => {
                        p(T.target.value), m && g(null);
                      },
                      onKeyDown: (T) => {
                        T.key === "Enter" && (T.preventDefault(), $());
                      },
                      placeholder: "e.g. Essential columns",
                      "aria-label": "Preset name",
                      className: `w-full ${Fn("sm")}`,
                      "data-glide-preset-name": !0
                    }
                  )
                ] }),
                /* @__PURE__ */ f(
                  Je,
                  {
                    variant: "solid",
                    onClick: $,
                    disabled: !h.trim(),
                    icon: /* @__PURE__ */ f(An, { className: "w-3.5 h-3.5 shrink-0" }),
                    children: "Save preset"
                  }
                )
              ] }),
              m && /* @__PURE__ */ f(
                "p",
                {
                  role: "alert",
                  "data-glide-preset-error": !0,
                  className: "text-[11px] text-[color:var(--ui-danger-text)]",
                  children: m
                }
              ),
              /* @__PURE__ */ f("p", { className: "text-[11px] text-[color:var(--ui-text-muted)]", children: "Presets are personal to you and this grid (this project), stored locally — outside project history and sync. Saving with an existing preset name updates it. Widths are captured with the column layout." }),
              /* @__PURE__ */ f("div", { className: "rounded-md border border-[color:var(--ui-border)] divide-y divide-[color:var(--ui-border)]", children: j.map((T) => {
                const R = z === T.id, le = v === T.id, Y = !!T.builtin;
                return /* @__PURE__ */ f(
                  "div",
                  {
                    "data-glide-preset-row": T.id,
                    "data-preset-active": R ? "true" : "false",
                    className: "flex flex-wrap items-center gap-2 px-3 py-2 text-xs",
                    children: le ? /* @__PURE__ */ A(ot, { children: [
                      /* @__PURE__ */ f(
                        "input",
                        {
                          type: "text",
                          value: k,
                          onChange: (xe) => {
                            E(xe.target.value), m && g(null);
                          },
                          onKeyDown: (xe) => {
                            xe.key === "Enter" && (xe.preventDefault(), de()), xe.key === "Escape" && (xe.preventDefault(), xe.stopPropagation(), O());
                          },
                          "aria-label": `Rename ${T.name}`,
                          className: `min-w-[140px] flex-1 ${Fn("sm")}`,
                          autoFocus: !0
                        }
                      ),
                      /* @__PURE__ */ f(Je, { variant: "solid", size: "minimal", onClick: de, disabled: !k.trim(), children: "Save" }),
                      /* @__PURE__ */ f(Je, { variant: "subtle", size: "minimal", onClick: O, children: "Cancel" })
                    ] }) : /* @__PURE__ */ A(ot, { children: [
                      /* @__PURE__ */ A("span", { className: "flex min-w-0 flex-1 items-center gap-1.5", children: [
                        /* @__PURE__ */ f("span", { className: "truncate font-medium text-[color:var(--ui-text-strong)]", children: T.name }),
                        Y && /* @__PURE__ */ f("span", { className: "shrink-0 rounded border border-[color:var(--ui-border)] px-1 py-0.5 text-[9px] uppercase tracking-wide text-[color:var(--ui-text-faint)]", children: "Built-in" }),
                        R && /* @__PURE__ */ f("span", { className: "shrink-0 rounded bg-[var(--ui-item-active-bg)] px-1 py-0.5 text-[9px] font-semibold uppercase tracking-wide text-[color:var(--ui-text-strong)]", children: "Active" })
                      ] }),
                      /* @__PURE__ */ f(
                        Je,
                        {
                          variant: R ? "subtle" : "outline",
                          size: "minimal",
                          onClick: () => t.applyPreset(T.id),
                          disabled: R,
                          icon: R ? /* @__PURE__ */ f(An, { className: "w-3.5 h-3.5 shrink-0" }) : void 0,
                          children: R ? "Applied" : "Apply"
                        }
                      ),
                      !Y && /* @__PURE__ */ A(ot, { children: [
                        /* @__PURE__ */ f(
                          Je,
                          {
                            variant: "subtle",
                            size: "minimal",
                            iconOnly: !0,
                            onClick: () => D(T),
                            "aria-label": `Rename ${T.name}`,
                            title: `Rename ${T.name}`,
                            children: /* @__PURE__ */ f(Vs, { className: "w-3.5 h-3.5" })
                          }
                        ),
                        /* @__PURE__ */ f(
                          Je,
                          {
                            variant: "danger-ghost",
                            size: "minimal",
                            iconOnly: !0,
                            onClick: () => t.deletePreset(T.id),
                            "aria-label": `Delete ${T.name}`,
                            title: `Delete ${T.name}`,
                            children: /* @__PURE__ */ f(si, { className: "w-3.5 h-3.5" })
                          }
                        )
                      ] })
                    ] })
                  },
                  T.id
                );
              }) })
            ]
          }
        )
      ] })
    }
  );
}
function js() {
  const n = Br(xo());
  return /* @__PURE__ */ f(Xe.Separator, { className: n.separator });
}
function gg({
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
  const c = Ht(), d = i ?? ((c == null ? void 0 : c.mode) === "dark" ? "dark" : "light"), h = d === "dark" ? "dark" : "light", [p, m] = ee(!1), [g, v] = ee(!1), { resolved: b, presets: k, activePresetId: E, canResetWidths: w } = n, M = b.hiddenCount, C = Ye(() => Xa(k), [k]), z = E ?? (b.layout.mode === "all" ? Xt : null), j = M > 0 ? /* @__PURE__ */ f(
    "span",
    {
      "data-glide-hidden-count": !0,
      className: "ml-1 inline-flex min-w-4 items-center justify-center rounded-full bg-[var(--ui-item-active-bg)] px-1 text-[10px] font-semibold tabular-nums text-[color:var(--ui-text-strong)]",
      children: M
    }
  ) : null, x = M > 0 ? `${a} — ${M} hidden` : a, W = oe(() => {
    m(!1), v(!0);
  }, []), F = t ? /* @__PURE__ */ A(
    Je,
    {
      theme: h,
      variant: "subtle",
      title: x,
      "aria-label": x,
      icon: /* @__PURE__ */ f(ti, { className: "w-3.5 h-3.5 shrink-0" }),
      collapse: M === 0,
      revealOnHover: M === 0,
      ...s ? { "data-presence-anchor": s } : {},
      children: [
        "View",
        j,
        /* @__PURE__ */ f(cn, { className: "w-3 h-3 shrink-0 text-[color:var(--ui-text-faint)]" })
      ]
    }
  ) : /* @__PURE__ */ A(
    Je,
    {
      theme: h,
      variant: "subtle",
      size: "minimal",
      title: x,
      "aria-label": x,
      icon: /* @__PURE__ */ f(ti, { className: "w-3.5 h-3.5 shrink-0" }),
      ...s ? { "data-presence-anchor": s } : {},
      children: [
        "View",
        j,
        /* @__PURE__ */ f(cn, { className: "w-3 h-3 shrink-0 text-[color:var(--ui-text-faint)]" })
      ]
    }
  );
  return /* @__PURE__ */ A("span", { className: `inline-flex ${l}`, "data-glide-view-menu": r ? "compact" : void 0, "data-testid": u, children: [
    /* @__PURE__ */ A(
      _r,
      {
        open: p,
        onOpenChange: m,
        width: "w-64",
        theme: d,
        align: o,
        trigger: F,
        children: [
          /* @__PURE__ */ f(
            Zn,
            {
              onClick: W,
              icon: /* @__PURE__ */ f(Xs, { className: "w-3.5 h-3.5 shrink-0" }),
              trailing: M > 0 ? /* @__PURE__ */ A("span", { "data-glide-hidden-count": !0, className: "text-[10px] tabular-nums text-[color:var(--ui-text-faint)]", children: [
                M,
                " hidden"
              ] }) : void 0,
              children: "Manage columns…"
            }
          ),
          /* @__PURE__ */ f(
            Zn,
            {
              onClick: () => {
                n.showAll(), m(!1);
              },
              disabled: M === 0 && b.layout.mode === "all",
              icon: /* @__PURE__ */ f(ti, { className: "w-3.5 h-3.5 shrink-0" }),
              children: "Show all columns"
            }
          ),
          /* @__PURE__ */ f(
            Zn,
            {
              onClick: () => {
                n.resetOrder(), w && n.resetWidths(), m(!1);
              },
              icon: /* @__PURE__ */ f(Rr, { className: "w-3.5 h-3.5 shrink-0" }),
              children: w ? "Reset order & widths" : "Reset order"
            }
          ),
          /* @__PURE__ */ f(js, {}),
          C.map((q) => {
            const U = z === q.id;
            return /* @__PURE__ */ f(
              Zn,
              {
                group: "Column views",
                selected: U,
                onClick: () => {
                  n.applyPreset(q.id), m(!1);
                },
                trailing: U ? /* @__PURE__ */ f(An, { className: "w-3.5 h-3.5 shrink-0" }) : void 0,
                children: q.name
              },
              q.id
            );
          }),
          e ? /* @__PURE__ */ A(ot, { children: [
            /* @__PURE__ */ f(js, {}),
            e
          ] }) : null
        ]
      }
    ),
    /* @__PURE__ */ f(Jp, { open: g, onClose: () => v(!1), model: n })
  ] });
}
export {
  Xt as ALL_COLUMNS_PRESET_ID,
  hr as ALL_COLUMNS_PRESET_NAME,
  Je as Button,
  Xm as CardSection,
  bo as CheckMark,
  kl as Checkbox,
  Dm as Checklist,
  Wm as ChromeHeader,
  jm as ContentRow,
  km as ContextMenu,
  Cm as ContextMenuDivider,
  Sm as ContextMenuItem,
  Nm as ContextMenuSub,
  ul as DROPDOWN_MAX_HEIGHT,
  $m as DatePicker,
  Em as DialogProvider,
  Zn as DropdownItem,
  _r as DropdownMenu,
  Cu as DropdownSubmenu,
  vo as DropdownThemeContext,
  gp as FONTS,
  Pm as FloatingChrome,
  Im as FloatingToggle,
  bp as FontMenu,
  Um as FormatToolbar,
  Op as GLIDE_COLUMN_STORE_PREFIX,
  Bo as GLIDE_COLUMN_STORE_VERSION,
  Jp as GlideColumnManagerDialog,
  gg as GlideViewMenu,
  Ge as IS_COARSE,
  Jc as IS_TOUCH_CAPABLE,
  wm as ItemManagerDropdown,
  Am as LongPressMenuProvider,
  Rn as MORPH_EASE,
  At as MORPH_MS,
  ho as MORPH_OPACITY_MS,
  Hr as MenuHighlightContext,
  El as MenuSearchContext,
  Il as Modal,
  Tu as ModalFooter,
  Sr as ModalFooterButton,
  Qm as MorphActionField,
  Np as MorphSearchField,
  wl as NO_SELECTION_IDS,
  Gm as NumberInput,
  Zm as PickerField,
  dm as PopoutWindowContext,
  Ym as RICH_TEXT_STATE_IDLE,
  Lm as RadioList,
  mp as RichTextEditor,
  wp as SCRUB_PX_PER_STEP,
  Ap as SearchMenu,
  Km as SectionHeader,
  _m as Seg,
  fi as SelectionCheck,
  xl as SelectionContext,
  Cl as SelectionFooter,
  qm as StructureControls,
  So as SubmenuContext,
  xm as TAB_PILL,
  Qu as TB_BTN,
  Jr as TB_BTN_ICON,
  Zu as TB_DANGER,
  zl as TB_DIVIDER,
  ed as TB_INPUT,
  Hm as TB_NUM,
  nd as TB_PICKER,
  zm as TB_ROW_LABEL,
  td as TB_SEG,
  Om as TB_TOGGLE,
  Bm as TB_TOGGLE_OFF,
  Fm as TB_TOGGLE_ON,
  Sl as TabFace,
  bm as ThemeProvider,
  vm as ThemeScope,
  lp as Token,
  sp as TokenChipView,
  Yr as ToolButton,
  Gn as Tooltip,
  po as ZOOM_FROM,
  ug as activeGlideColumnPresetId,
  cg as applyGlideColumnPreset,
  Mp as buildSearchMenuRows,
  Hp as builtInAllColumnsPreset,
  ru as buttonCloudOf,
  Oo as clampNumber,
  Xc as cloneOverlayClose,
  K as coarsePx,
  lu as countHidden,
  zs as defaultGlideColumnLayout,
  ag as deleteGlideColumnPreset,
  dg as emptyGlideColumnStore,
  Jm as escapeHtml,
  Ps as formatPickerValues,
  tl as getCoarseScale,
  Br as getDropdownClasses,
  gm as getHardwareKeyboard,
  mm as getLastPointerType,
  _p as glideColumnPresetList,
  pg as glideColumnStoreKey,
  Bs as glidePresetNameError,
  jp as glidePresetWidths,
  Vp as groupGlideColumns,
  Qo as groupSelectionState,
  Lp as hasPickerMatch,
  Fn as inputCls,
  sn as isImeConfirm,
  Pu as isInteractiveElement,
  fm as isPhoneViewport,
  Xi as isTouchLike,
  Ip as lastPickerSegment,
  Ep as matchSearchItem,
  yl as menuAttributesOf,
  Mi as menuThemeOf,
  rg as moveGlideColumn,
  sl as nearestOverlayOrigin,
  Ho as normalizeGlideColumnSpecs,
  qa as normalizeSpaces,
  Ut as orderByCatalogue,
  nr as overlayMorphEnabled,
  fg as parseGlideColumnStore,
  Tp as parseSearchTags,
  Dp as pickerCommittedKeys,
  Mn as pickerItemKey,
  Ga as pickerItemLabel,
  Rp as pickerSegments,
  Gc as playOverlayClose,
  Uc as playOverlayOpen,
  Rs as preprocessTokenHtml,
  Xa as presetListFor,
  mg as remapGlideSpan,
  lg as renameGlideColumnPreset,
  og as resetGlideColumnOrder,
  ln as resolveGlideColumns,
  ki as resolvePickerSegment,
  Ls as resolvePickerText,
  ng as revealGlideColumns,
  bn as revealRowInScroller,
  cl as safeAreaInsets,
  zn as sameSelection,
  rp as sanitizeRichText,
  sg as saveGlideColumnPreset,
  kp as scrubbedValue,
  qp as searchGlideColumns,
  Ua as searchMenuContent,
  nu as segModeOf,
  hg as serializeGlideColumnStore,
  hm as setCoarseScale,
  ig as setGlideColumnFrozen,
  Xo as setSelected,
  Bp as showAllGlideColumns,
  eg as snapshotGlideColumnLayout,
  xp as steppedValue,
  Vm as stripRichText,
  ip as stripTokenWrappers,
  tg as toggleGlideColumn,
  su as toggleSelected,
  Pp as unknownPickerValues,
  pm as useCoarse,
  mo as useCoarseItemTap,
  Ze as useCoarseScale,
  En as useCoarseSize,
  fo as useCurrentDocument,
  Fr as useCurrentWindow,
  Tm as useDialog,
  dl as useDropdownPosition,
  xo as useDropdownTheme,
  ym as useHardwareKeyboard,
  $l as useInputSize,
  ko as useItemSize,
  Ht as useKitTheme,
  Yc as useLastPointerType,
  Mm as useLongPressOptOut,
  Co as useMenuHighlight,
  xu as useMenuSearch,
  Ei as useOverlayMorph,
  uo as usePopoutWindow,
  mr as usePortalTarget,
  bl as useRevealRowOnOpen,
  vl as useSelection,
  au as useSelectionContext,
  Xu as useSlidingPill,
  Rm as useTouchMode,
  al as visualViewportBox
};
