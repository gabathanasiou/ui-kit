"use client";
import { jsx as f, jsxs as M, Fragment as ot } from "react/jsx-runtime";
import it, { useContext as un, createContext as dn, useState as ne, useEffect as me, useRef as S, useCallback as se, useLayoutEffect as Qe, useMemo as Ye, useId as sr, useImperativeHandle as qs } from "react";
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
  const [, n] = ne(0);
  return me(() => {
    const e = () => n((t) => t + 1);
    return Ir.add(e), () => {
      Ir.delete(e);
    };
  }, []), Ge && Ti > 0;
}
function Ze() {
  const [, n] = ne(0);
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
  const [, n] = ne(0), e = S(Qn);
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
  const [, n] = ne(0);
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
  const e = S(null), [t, r] = ne(!1), i = S(null), o = S(0), s = se((m) => {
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
  }, []), l = se(() => {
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
      const L = d.current, j = n.current, x = e.current;
      if (!L || !j || !x || !x.isConnected) return;
      const H = (r == null ? void 0 : r.current) ?? x, O = Qc(L), V = cl(L.document), G = {
        x: O.x + V.left,
        y: O.y + V.top,
        width: Math.max(0, O.width - V.left - V.right),
        height: Math.max(0, O.height - V.top - V.bottom)
      }, Y = l ?? ul, re = Math.min(a, Y), ae = Math.max(0, x.offsetHeight - H.offsetHeight), ce = Math.max(re, Math.ceil(H.scrollHeight + ae)), $ = Math.min(ce, Y);
      x.style.maxHeight = `${$}px`;
      let I = $;
      const F = i == null ? void 0 : i.current;
      fc(F ? {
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
      } : j, x, {
        strategy: "fixed",
        placement: "bottom-start",
        middleware: [
          Qs(o),
          Zs({ boundary: G, padding: s, fallbackStrategy: "bestFit" }),
          el({ boundary: G, padding: s, mainAxis: !1 }),
          hc({
            boundary: G,
            padding: s,
            apply({ availableHeight: E }) {
              I = Math.max(re, Math.floor(Math.min(Y, E))), x.style.maxHeight = `${I}px`;
            }
          })
        ]
      }).then(({ x: E, y: J, placement: pe }) => {
        m || !Number.isFinite(E) || !Number.isFinite(J) || h.current({
          top: Math.round(J),
          left: Math.round(E),
          maxH: I,
          side: pe.startsWith("top") ? "top" : "bottom",
          ready: !0
        });
      });
    };
    v();
    const b = d.current, C = (b == null ? void 0 : b.document) ?? null, T = (b == null ? void 0 : b.visualViewport) ?? null, w = () => g(), A = (L) => {
      var x, H;
      const j = L.target;
      j && ((x = e.current) != null && x.contains(j) || (H = r == null ? void 0 : r.current) != null && H.contains(j)) || g();
    };
    T == null || T.addEventListener("resize", w), T == null || T.addEventListener("scroll", w), b == null || b.addEventListener("resize", w), C == null || C.addEventListener("scroll", A, { capture: !0, passive: !0 });
    let N = null;
    return typeof ResizeObserver < "u" && (N = new ResizeObserver(w), n.current && N.observe(n.current), e.current && N.observe(e.current), r != null && r.current && N.observe(r.current)), () => {
      m = !0, p && cancelAnimationFrame(p), T == null || T.removeEventListener("resize", w), T == null || T.removeEventListener("scroll", w), b == null || b.removeEventListener("resize", w), C == null || C.removeEventListener("scroll", A, { capture: !0 }), N == null || N.disconnect();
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
  const u = se(() => {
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
  } = n, [h, p] = ne(() => Ut(t, r)), m = Ye(() => new Set(s ?? []), [s]), g = Ye(() => new Set(h), [h]), v = o !== void 0 && h.length >= o, b = !zn(h, t), C = se((H) => {
    if (m.has(H)) return;
    const O = g.has(H), V = su(h, H, r, { max: o, disabledIds: s });
    zn(V, h) || (p(V), d == null || d(V), c == null || c(H, !O));
  }, [h, g, m, r, o, s, c, d]), T = se((H) => {
    const O = H.filter((Y) => !m.has(Y)), V = Qo(h, O), G = Xo(h, O, V !== "all", r, { max: o, disabledIds: s });
    zn(G, h) || (p(G), d == null || d(G));
  }, [h, m, r, o, s, d]), w = se((H, O = i ?? r) => {
    const V = Xo(h, O, H, r, { max: o, disabledIds: s });
    zn(V, h) || (p(V), d == null || d(V));
  }, [h, i, r, o, s, d]), A = se(() => {
    h.length !== 0 && (p([]), d == null || d([]));
  }, [h, d]), N = se((H) => {
    p(Ut(H ?? t, r));
  }, [t, r]), L = se(() => !u || zn(h, t) ? !1 : (u(Ut(h, r)), !0), [u, h, t, r]), j = se(() => !a || zn(h, t) ? !1 : (a(Ut(h, r)), !0), [a, h, t, r]), x = se((H) => Qo(h, H), [h]);
  return {
    mode: e,
    indicator: l,
    draft: h,
    count: h.length,
    max: o,
    atMax: v,
    dirty: b,
    hiddenCount: lu(h, r, i),
    isSelected: (H) => g.has(H),
    isDisabled: (H) => m.has(H),
    canToggle: (H) => !m.has(H) && (g.has(H) || !v),
    toggle: C,
    toggleGroup: T,
    setAll: w,
    clear: A,
    reset: N,
    commit: L,
    flush: j,
    cancel: N,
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
      children: r ? /* @__PURE__ */ M("svg", { viewBox: "0 0 16 16", style: { width: e, height: e }, "aria-hidden": !0, children: [
        /* @__PURE__ */ f("rect", { x: "1", y: "1", width: "14", height: "14", rx: "3.5", fill: "currentColor", stroke: "var(--ui-check-ring)", strokeWidth: 1 }),
        /* @__PURE__ */ f("path", { d: "M4.5 8 H11.5", stroke: "var(--ui-check-check)", strokeWidth: 2, strokeLinecap: "round", fill: "none" })
      ] }) : n ? /* @__PURE__ */ M("svg", { viewBox: "0 0 16 16", style: { width: e, height: e }, "aria-hidden": !0, children: [
        /* @__PURE__ */ f("rect", { x: "1", y: "1", width: "14", height: "14", rx: "3.5", fill: "currentColor", stroke: "var(--ui-check-ring)", strokeWidth: 1 }),
        /* @__PURE__ */ f("path", { d: "M4.5 8.2 L7 10.7 L11.5 5.8", stroke: "var(--ui-check-check)", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round", fill: "none" })
      ] }) : /* @__PURE__ */ f("svg", { viewBox: "0 0 16 16", style: { width: e, height: e }, "aria-hidden": !0, children: /* @__PURE__ */ f("rect", { x: "1", y: "1", width: "14", height: "14", rx: "3.5", fill: "none", stroke: "currentColor", strokeWidth: 1.5 }) })
    }
  );
}
function kl({ checked: n, onChange: e, disabled: t = !1, label: r, id: i, className: o = "", labelClassName: s = "", theme: l, variant: a = "pill", tone: u = "accent", block: c = !1 }) {
  const d = a !== "plain", h = Ze(), p = K(16, 20, h), m = K(12, 14, h), g = K(12, 14, h), v = K(12, 16, h), b = K(10, 12, h), C = K(8, 10, h);
  return /* @__PURE__ */ M(
    "label",
    {
      className: `ui-press ui-checkbox ${d ? "ui-checkbox-pill rounded-lg" : ""} ${u === "danger" ? "ui-checkbox-tone-danger" : ""} ${t ? "ui-disabled" : ""} ${o}`,
      style: { display: c ? "flex" : "inline-flex", alignItems: "center", gap: C, padding: d ? `${b}px ${v}px` : void 0 },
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
  const u = !!n, c = l && Ge, d = c ? " delay-200" : "", h = c ? fu : cu, p = c ? hu : uu, m = c ? pu : du, g = u && !t, v = !!e, b = r || !v, C = !g || v && !r, T = mu(n), [w, A] = ne({ sig: T, node: n }), [N, L] = ne(null);
  T !== w.sig && (A({ sig: T, node: n }), L(w.node)), me(() => {
    if (N == null) return;
    const x = window.setTimeout(() => L(null), 200);
    return () => window.clearTimeout(x);
  }, [N]);
  const j = N == null ? n : /* @__PURE__ */ M("span", { className: "relative inline-flex items-center justify-center overflow-hidden", children: [
    /* @__PURE__ */ f("span", { "aria-hidden": !0, className: `ui-icon-roll-out${s === "down" ? "-down" : ""} absolute inset-0 inline-flex items-center justify-center`, children: N }, `out:${w.sig}`),
    /* @__PURE__ */ f("span", { className: `ui-icon-roll-in${s === "down" ? "-down" : ""} inline-flex items-center justify-center`, children: n }, `in:${T}`)
  ] });
  return u ? /* @__PURE__ */ M(ot, { children: [
    g ? /* @__PURE__ */ f("span", { "data-kit-icon": !0, className: `grid min-w-0 ${Zo}${d} ${C ? `grid-cols-[1fr] ${p}` : "grid-cols-[0fr]"}`, children: /* @__PURE__ */ f("span", { className: "inline-flex min-w-0 items-center overflow-hidden", children: j }) }) : /* @__PURE__ */ f("span", { "data-kit-icon": !0, className: "shrink-0 inline-flex items-center justify-center", children: j }),
    /* @__PURE__ */ f("span", { "data-kit-label": !0, className: `grid min-w-0 ${Zo}${d} ${b ? "grid-cols-[1fr]" : `grid-cols-[0fr] ${h}`}`, children: /* @__PURE__ */ f("span", { className: "min-w-0 overflow-hidden", children: /* @__PURE__ */ f(
      "span",
      {
        className: `flex min-w-0 items-center whitespace-nowrap transition-[opacity,padding-left] duration-100 group-hover:duration-150 motion-reduce:transition-none ${b ? "opacity-100" : `opacity-0 ${m}`} ${g ? `pl-[var(--kit-collapse-gap)] group-focus-visible:pl-0! group-data-[state=open]:pl-0! ${c ? "group-hover:pl-0! group-active:pl-0!" : "fine:group-hover:pl-0! fine:group-active:pl-0!"} ${b ? "pl-0!" : ""}` : ""}`,
        style: g ? { "--kit-collapse-gap": `${i}px` } : { paddingLeft: i },
        children: o ? /* @__PURE__ */ M("span", { className: "inline-grid min-w-0", children: [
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
  onClick: C,
  onPointerDown: T,
  onPointerUp: w,
  onPointerCancel: A,
  disabled: N,
  ...L
}) {
  const j = Ht(), x = e ?? (j == null ? void 0 : j.mode) ?? "light", H = t ?? ru(j), O = En({ px: 10, py: 6, fs: 12 }, { px: 14, py: 9, fs: 14 }), V = En({ px: 12, py: 6, fs: 12 }, { px: 16, py: 9, fs: 14 }), G = En({ px: 12, py: 6, fs: 12 }, { px: 16, py: 10, fs: 14 }), Y = "", re = "", ae = `${l ? "ui-reveal " : ""}ui-press inline-flex items-center font-semibold transition-colors cursor-pointer select-none whitespace-nowrap disabled:opacity-40 disabled:cursor-not-allowed`, ce = "rounded", $ = "rounded-[var(--ui-radius-btn)]", I = {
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
  }, fe = {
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
  }, J = { base: `${re} bg-[var(--ui-btn-solid-bg)] hover:bg-[var(--ui-btn-solid-hover-bg)] border border-[color:var(--ui-btn-solid-border)] hover:border-[color:var(--ui-btn-solid-hover-border)] text-[color:var(--ui-btn-solid-text)]`, open: "bg-[var(--ui-btn-solid-hover-bg)]!" }, pe = {
    light: {
      subtle: { base: `${Y} text-zinc-600 hover:bg-[var(--ui-btn-hover-bg)]`, open: "bg-[var(--ui-btn-hover-bg)]! text-zinc-900" },
      /* The primary fill is the identity header step, mode-independent (the
         app header is always dark chrome). Read from the `data-identity-accent`
         block the button carries, so a neutral modal keeps its project CTA. */
      primary: { base: `${re} bg-[var(--ui-btn-primary-bg)] hover:bg-[var(--ui-btn-primary-hover-bg)] text-white`, open: "bg-[var(--ui-btn-primary-hover-bg)]!" },
      solid: J,
      /* The outline is painted as an INSET SHADOW, not a border: the button
         keeps `subtle`'s exact box (same padding + height), so the two can sit
         side by side in a toolbar without a 2px step. */
      outline: {
        base: `${Y} text-zinc-700 shadow-[inset_0_0_0_1px_var(--ui-border-strong)] hover:bg-[var(--ui-btn-hover-bg)] hover:text-zinc-900`,
        open: "bg-[var(--ui-btn-hover-bg)]! text-zinc-900"
      },
      "danger-ghost": { base: `${Y} text-rose-600 hover:bg-rose-50`, open: "bg-rose-50!" }
    },
    dark: {
      subtle: { base: `${Y} text-zinc-400 hover:text-zinc-200 hover:bg-[var(--ui-btn-hover-bg)]`, open: "bg-[var(--ui-btn-hover-bg)]! text-zinc-200" },
      primary: { base: `${re} bg-[var(--ui-btn-primary-bg)] hover:bg-[var(--ui-btn-primary-hover-bg)] text-white`, open: "bg-[var(--ui-btn-primary-hover-bg)]!" },
      solid: J,
      outline: {
        base: `${Y} text-zinc-300 shadow-[inset_0_0_0_1px_var(--ui-border-strong)] hover:bg-[var(--ui-btn-hover-bg)] hover:text-zinc-100`,
        open: "bg-[var(--ui-btn-hover-bg)]! text-zinc-100"
      },
      "danger-ghost": { base: `${Y} text-red-400 hover:bg-rose-950/40`, open: "bg-rose-950/40!" }
    }
  }, Ae = L["data-state"] === "open", U = pe[x][n], Te = n === "primary" || n === "solid" ? V : n.startsWith("tab") ? G : O, ue = Ge ? { padding: "8px 12px", fontSize: "14px", lineHeight: "20px", border: "1px solid transparent" } : { padding: "6px 8px", fontSize: "12px", lineHeight: "16px", border: "1px solid transparent" }, te = K(6, 8, Ze()), k = K(28, 40, Ze()), Q = H === "emerald" ? "emerald" : H ? "blue" : null, q = t === "emerald" ? "emerald" : t ? "blue" : (j == null ? void 0 : j.identityAccent) ?? "zinc", be = "bg-[var(--ui-btn-active-bg)]! text-[color:var(--ui-btn-active-text)]!", Ne = {
    info: "bg-blue-600! hover:bg-blue-500! text-white!",
    success: "bg-emerald-600! hover:bg-emerald-500! text-white!",
    warning: "bg-amber-500! hover:bg-amber-400! text-zinc-950!",
    danger: "bg-rose-600! hover:bg-rose-500! text-white!"
  };
  let Ee;
  if (n === "tab") {
    const D = I[x];
    Ee = `${ce} ${r ? Q ? F[Q].active : D.active : Q ? F[Q][x === "light" ? "inactiveLight" : "inactiveDark"] : D.inactive}`;
  } else if (n === "tab-header") {
    const D = Q ? r ? E[Q].active : E[Q].inactive : r ? fe.active : fe.inactive;
    Ee = `${ce} ${D} ${Ae ? Q ? E[Q].open : fe.open : ""}`;
  } else
    Ee = `${$} ${U.base} ${Ae ? U.open : ""}`, r && (Ee = `${Ee} ${i === "neutral" ? be : Ne[i]}`);
  const ge = !!d && !o, Me = o ? { width: k, height: k, padding: 0, gap: 0 } : s === "minimal" ? { ...ue, gap: ge ? 0 : te } : { ...Te, gap: ge ? 0 : te }, P = mo(() => {
  }, N);
  return /* @__PURE__ */ f(
    "button",
    {
      type: v,
      "data-mode": x,
      "data-accent": j == null ? void 0 : j.accent,
      "data-surface": j == null ? void 0 : j.surface,
      "data-identity-accent": q,
      className: `${ae} ${o ? "justify-center" : ""} ${ge ? "group" : ""} ${Ee} ${g}`,
      "aria-pressed": r && !n.startsWith("tab") ? !0 : void 0,
      "data-active": r || void 0,
      style: Me,
      disabled: N,
      onPointerDown: (D) => {
        P.onPointerDown(D), T == null || T(D);
      },
      onPointerUp: (D) => {
        P.onPointerUp(D), w == null || w(D);
      },
      onPointerCancel: (D) => {
        P.onPointerCancel(), A == null || A(D);
      },
      onClick: (D) => C == null ? void 0 : C(D),
      ...L,
      children: o ? b : /* @__PURE__ */ f(
        Sl,
        {
          icon: d,
          collapse: h,
          iconWithLabel: p,
          coarseReveal: m,
          active: r && (n.startsWith("tab") || a),
          gap: te,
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
  return /* @__PURE__ */ M(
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
        /* @__PURE__ */ M(
          "span",
          {
            "data-selection-count": !0,
            className: "min-w-0 flex-1 truncate tabular-nums text-[color:var(--ui-text-muted)]",
            style: { fontSize: d },
            children: [
              m,
              t > 0 && /* @__PURE__ */ M("span", { className: "text-[color:var(--ui-text-faint)]", children: [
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
  const e = S([]), [t, r] = ne(-1), [i, o] = ne(!1), [s, l] = ne(0), a = se((h) => (e.current = [...e.current, h], l((p) => p + 1), () => {
    e.current = e.current.filter((p) => p !== h), l((p) => p + 1);
  }), []), u = se((h, p) => {
    r(h), o(p === "pointer");
  }, []), c = se(() => {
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
    var g, v, b, C, T, w;
    if (!s.current) return;
    const d = (g = l.current) == null ? void 0 : g.onSelectAll;
    if (d && (c.metaKey || c.ctrlKey) && c.key.toLowerCase() === "a") {
      c.preventDefault(), c.stopImmediatePropagation(), d();
      return;
    }
    const h = c.target;
    if (!!h && !!h.closest("input, textarea, [contenteditable]") && (c.key.length === 1 || c.key === "Enter" || c.key === "Escape")) {
      const A = (b = (v = l.current) == null ? void 0 : v.onFieldKey) == null ? void 0 : b.call(v, c);
      (!!((C = l.current) != null && C.onFieldKey) || o.current.items.length > 0) && (c.stopImmediatePropagation(), A && c.preventDefault());
      return;
    }
    const m = o.current.items;
    if (m.length !== 0) {
      if (c.key === "ArrowDown" || c.key === "ArrowUp") {
        c.preventDefault(), c.stopImmediatePropagation();
        const A = c.key === "ArrowDown" ? 1 : -1, N = (i.current + A + m.length) % m.length;
        o.current.setHighlighted(N, "keyboard");
      } else if (c.key === "ArrowRight") {
        c.preventDefault(), c.stopImmediatePropagation();
        const A = i.current;
        A >= 0 && A < m.length && m[A].submenu && m[A].activate();
      } else if (c.key === "ArrowLeft")
        c.preventDefault(), c.stopImmediatePropagation(), (w = (T = l.current) == null ? void 0 : T.onCloseSub) == null || w.call(T);
      else if (c.key === "Enter" || c.key === " ") {
        c.preventDefault(), c.stopImmediatePropagation();
        const A = i.current;
        A >= 0 && A < m.length && m[A].activate();
      } else if (c.key.length === 1 && !c.ctrlKey && !c.metaKey && !c.altKey) {
        c.preventDefault(), c.stopImmediatePropagation();
        const A = Date.now(), N = (A - a.current.time > 500 ? "" : a.current.text) + c.key.toLowerCase();
        if (a.current = { text: N, time: A }, !N) return;
        const L = i.current + 1;
        for (let j = 0; j < m.length; j++) {
          const x = (L + j) % m.length;
          if (m[x].label.toLowerCase().startsWith(N)) {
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
  multiple: C
}) {
  const T = Ht(), w = yl(s, T), A = w.theme, [N, L] = ne([]), [j, x] = ne(null), H = mr(), O = fo(), V = S(null), G = S(null), Y = S(n);
  Y.current = n;
  const [re, ae] = ne(n), [ce, $] = ne(""), I = h && v !== void 0, F = I ? v : ce, fe = I ? b ?? (() => {
  }) : $, E = S(v ?? "");
  me(() => {
    n || (E.current = v ?? "");
  }, [n, v]);
  const J = I && F === E.current ? "" : F, pe = sr(), Ae = S(null), U = Ze(), Te = {
    padding: `${K(8, 12, U)}px ${K(12, 16, U)}px`,
    fontSize: `${K(12, 14, U)}px`
  }, [ue, te] = ne(0), k = h && !I;
  me(() => {
    var Fe;
    if (!k || !n) return;
    const z = (Fe = G.current) == null ? void 0 : Fe.querySelector("[data-menu-items]");
    if (!z) return;
    const ee = () => te(z.offsetWidth - z.clientWidth);
    ee();
    const xe = new ResizeObserver(ee);
    return xe.observe(z), () => xe.disconnect();
  }, [n, k, F]);
  const Q = Ye(() => {
    if (!h) return;
    const z = J.trim().toLowerCase();
    return z ? (ee) => {
      var xe;
      return g ? g(z, ee.label, ee.group) : ee.label.toLowerCase().includes(z) || (((xe = ee.group) == null ? void 0 : xe.toLowerCase().includes(z)) ?? !1);
    } : ku;
  }, [J, h, g]), q = Ai(Q), be = h && J.trim() !== "" && q.items.length === 0, Ne = !!C, Ee = q.allItems.map((z) => z.itemId).filter((z) => !!z), ge = q.items.map((z) => z.itemId).filter((z) => !!z), Me = vl({
    mode: "draft",
    selectedIds: (C == null ? void 0 : C.selectedIds) ?? wl,
    itemIds: Ee,
    visibleIds: ge,
    max: C == null ? void 0 : C.max,
    disabledIds: C == null ? void 0 : C.disabledIds,
    indicator: C == null ? void 0 : C.indicator,
    onCommit: C == null ? void 0 : C.onCommit
  }), P = S(Me.reset);
  P.current = Me.reset;
  const D = typeof (C == null ? void 0 : C.commitLabel) == "function" ? C.commitLabel(Me.count) : (C == null ? void 0 : C.commitLabel) ?? `Select ${Me.count}`;
  me(() => {
    if (n)
      return ae(!0), I || $(""), q.setHighlighted(d ?? -1, "keyboard"), P.current(), ml(() => {
        t == null || t(!1), e == null || e();
      });
    L([]);
  }, [n, d, t, e]), me(() => {
    if (!n || !O) return;
    const z = (ee) => {
      if (ee.pointerType !== "touch") return;
      const xe = ee.target;
      xe && (G.current && G.current.contains(xe) || V.current && V.current.contains(xe) || xe instanceof Element && xe.closest('[role="menu"], [data-radix-menu-content], [data-radix-popper-content-wrapper]') || (t == null || t(!1), e == null || e()));
    };
    return O.addEventListener("pointerdown", z, { capture: !0 }), () => O.removeEventListener("pointerdown", z, { capture: !0 });
  }, [n, O, t, e]);
  const Se = se(() => {
    const z = V.current;
    if (!z) return null;
    const ee = z.getBoundingClientRect();
    return { left: ee.left, top: ee.top, width: ee.width, height: ee.height };
  }, []), ie = Ei({
    visible: n,
    morph: a,
    anchor: Se,
    onClosed: () => ae(!1)
  }), De = S(() => {
  }), Re = S(() => {
  }), ke = S(() => {
  }), st = se((z) => {
    if (z.key === "Enter") {
      if (sn(z)) return !0;
      const ee = q.highlightedIndex, xe = q.items[ee >= 0 ? ee : 0];
      return xe == null || xe.activate(), !0;
    }
    return z.key === "Escape" ? (t == null || t(!1), e == null || e(), !0) : !1;
  }, [q, t, e]);
  No(n && N.length === 0, q, De, {
    onFieldKey: st,
    onSelectAll: Ne ? () => Me.setAll(!0) : void 0
  }), Eo(n, Re), To(n, q, De, G, N.length > 0, ke, {
    ignoreFields: I,
    selectAll: Ne
  });
  const Ke = S(null), je = se((z) => {
    var ee;
    if (z) {
      z.addEventListener("keydown", De.current, { capture: !0 }), z.addEventListener("wheel", Re.current, { passive: !1 });
      const xe = z.ownerDocument;
      Ke.current = xe, xe.addEventListener("keydown", ke.current, { capture: !0 }), Ie(!0);
    } else
      (ee = Ke.current) == null || ee.removeEventListener("keydown", ke.current, { capture: !0 }), Ke.current = null, Ie(!1);
    G.current = z, ie(z);
  }, [ie]), [et, Rt] = ne({ top: 0, left: 0, maxH: ul, side: "bottom", ready: !1 }), [_, Z] = ne(0), [He, Ie] = ne(!1);
  me(() => {
    n && V.current && Z(V.current.getBoundingClientRect().width);
  }, [n]), dl({
    anchorRef: V,
    panelRef: G,
    open: n && He,
    maxHeight: c,
    onPosition: Rt
  }), me(() => {
    var z;
    if (et.ready && n) {
      if (h) {
        (z = Ae.current ?? V.current) == null || z.focus();
        return;
      }
      const ee = G.current;
      ee && ee.ownerDocument.activeElement !== ee && !ee.contains(ee.ownerDocument.activeElement) && ee.focus();
    }
  }, [et.ready, n, h]), me(() => {
    if (!n || !h) return;
    if (q.items.length === 0) {
      q.highlightedIndex !== -1 && q.setHighlighted(-1, "keyboard");
      return;
    }
    const z = q.highlightedIndex;
    (z < 0 || z >= q.items.length) && q.setHighlighted(0, "keyboard");
  }, [n, F, h, q.items.length]), Qe(() => {
    var ee;
    if (!n || q.highlightedIndex < 0 || q.pointerDriven) return;
    const z = (ee = G.current) == null ? void 0 : ee.querySelector(`[data-ei="${q.highlightedIndex}"]`);
    bn(z, "nearest");
  }, [n, q.highlightedIndex, q.pointerDriven]);
  const yt = se((z) => {
    if (!(!z && !Y.current)) {
      if (!z && We.current) {
        if (I) return;
        tt.current = !0;
      }
      t ? t(z) : z || e == null || e();
    }
  }, [t, e]), bt = S(re);
  bt.current = re;
  const We = S(!1), tt = S(!1), It = se(() => {
    if (!Y.current && bt.current) {
      if (tt.current) {
        tt.current = !1, We.current = !1;
        return;
      }
      t == null || t(!0);
    }
  }, [t]), ht = it.isValidElement(r) ? r : null, nt = S(!1), Pt = se(() => {
    const z = V.current;
    z && (nt.current = !0, z.focus(), setTimeout(() => {
      nt.current = !1;
    }, 0));
  }, []), Ct = ht ? it.cloneElement(ht, {
    ref: (z) => {
      V.current = z;
      const ee = ht.props.ref;
      typeof ee == "function" ? ee(z) : ee && (ee.current = z);
    },
    /* Radix's trigger primitive merges `type="button"` onto the child; a
       text field trigger-as-search must stay a text field. */
    ...I ? { type: ht.props.type ?? "text" } : {},
    ...I ? {
      /* A text field that opens a list IS a combobox, and the highlighted
         row must be announced — the field is outside the popup, so the
         only link screen readers get is `aria-activedescendant`. */
      role: "combobox",
      "aria-autocomplete": "list",
      "aria-controls": n ? `${pe}-content` : void 0,
      "aria-activedescendant": n && q.highlightedIndex >= 0 ? `${pe}-opt-${q.highlightedIndex}` : void 0
    } : {},
    onPointerDownCapture: (z) => {
      var ee, xe;
      (xe = (ee = ht.props).onPointerDownCapture) == null || xe.call(ee, z), We.current = !0, tt.current = !1, setTimeout(() => {
        We.current = !1;
      }, 0);
    },
    onPointerDown: (z) => {
      var ee, xe;
      if ((xe = (ee = ht.props).onPointerDown) == null || xe.call(ee, z), I) {
        z.preventDefault();
        const Fe = Y.current;
        Fe || t == null || t(!0);
        const dt = V.current;
        dt == null || dt.focus(), !Fe && dt instanceof HTMLInputElement && dt.select();
      } else !Y.current && bt.current && !tt.current && (t == null || t(!0));
    },
    /* Space is a printable search character, but Radix treats it as the
       trigger's open/close key. Keep it in the field. */
    onKeyDownCapture: (z) => {
      var ee, xe;
      (xe = (ee = ht.props).onKeyDownCapture) == null || xe.call(ee, z), I && z.key === " " && z.stopPropagation();
    },
    onClick: (z) => {
      var ee, xe;
      (xe = (ee = ht.props).onClick) == null || xe.call(ee, z), It();
    },
    /* A kit-driven focus restore is not a user focus (see above). */
    onFocus: (z) => {
      var ee, xe;
      if (nt.current) {
        nt.current = !1;
        return;
      }
      (xe = (ee = ht.props).onFocus) == null || xe.call(ee, z);
    },
    /* Focus leaving the field ends the search session: Tab (or any focus
       move that does not land in the panel) must close the list, not leave
       an orphan panel floating with the keyboard elsewhere. The panel's
       own focused row is legitimate — keep it open for the pending click. */
    onBlur: (z) => {
      var xe, Fe, dt, Et;
      if ((Fe = (xe = ht.props).onBlur) == null || Fe.call(xe, z), !I || !Y.current) return;
      const ee = z.relatedTarget;
      ee && ((dt = G.current) != null && dt.contains(ee) || (Et = V.current) != null && Et.contains(ee)) || setTimeout(() => {
        var $t;
        const vt = V.current;
        if (!vt || !Y.current) return;
        const Zt = vt.ownerDocument.activeElement;
        Zt && (vt.contains(Zt) || ($t = G.current) != null && $t.contains(Zt)) || (t == null || t(!1), e == null || e());
      }, 0);
    },
    /* Combobox mode (externalSearch): the trigger field IS the search box,
       so it also drives the menu's keyboard — arrows move the single
       highlight and Enter activates the highlighted (or first visible)
       row. Filtering itself follows the VALUE (see filterQuery), so no
       input method is special-cased here. */
    onKeyDown: (z) => {
      var ee, xe;
      if ((xe = (ee = ht.props).onKeyDown) == null || xe.call(ee, z), !(!I || !Y.current)) {
        if (z.key === "ArrowDown" || z.key === "ArrowUp") {
          z.preventDefault();
          const Fe = q.items;
          if (Fe.length === 0) return;
          const dt = z.key === "ArrowDown" ? 1 : -1, Et = (q.highlightedIndex + dt + Fe.length) % Fe.length;
          q.setHighlighted(Et, "keyboard");
        } else if (z.key === "Enter") {
          if (z.preventDefault(), sn(z)) return;
          const Fe = q.highlightedIndex, dt = q.items[Fe >= 0 ? Fe : 0];
          dt == null || dt.activate();
        }
      }
    }
  }) : r, zt = /* @__PURE__ */ M("div", { "data-menu-search-empty": !0, className: "px-3 py-3 text-center", children: [
    /* @__PURE__ */ M("div", { className: "text-xs font-medium text-[color:var(--ui-text-muted)]", children: [
      "No matches for “",
      J.trim(),
      "”"
    ] }),
    /* @__PURE__ */ f("div", { className: "mt-0.5 text-[10px] text-[color:var(--ui-text-faint)]", children: "Try a different search." })
  ] }), Ot = k || Ne, pt = `ui-menu rounded-lg shadow-xl z-[200] p-1 flex flex-col select-none max-h-[min(60vh,24rem)] min-w-0 ${Ot ? "overflow-hidden" : "overflow-y-auto scrollbar-custom"}`;
  return /* @__PURE__ */ M(Xe.Root, { open: n || re, onOpenChange: yt, modal: !1, children: [
    /* @__PURE__ */ f(Xe.Trigger, { asChild: !0, children: Ct }),
    /* @__PURE__ */ f(Xe.Portal, { container: H ?? void 0, children: /* @__PURE__ */ f(vo.Provider, { value: A, children: /* @__PURE__ */ f(wo.Provider, { value: w.attrs, children: /* @__PURE__ */ f(So.Provider, { value: { chain: N, setChain: L, morph: a, keyboardOpened: j, setKeyboardOpened: x }, children: /* @__PURE__ */ f(Hr.Provider, { value: q, children: /* @__PURE__ */ f(El.Provider, { value: { query: F, setQuery: fe }, children: /* @__PURE__ */ f(xl.Provider, { value: Ne ? Me : null, children: /* @__PURE__ */ f(Ml.Provider, { value: pe, children: /* @__PURE__ */ M(
      Xe.Content,
      {
        id: `${pe}-content`,
        ref: je,
        tabIndex: I ? void 0 : -1,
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
        onPointerLeave: q.pointerLeave,
        onPointerDownOutside: (z) => {
          const ee = z.target;
          ee != null && ee.closest('[role="menu"], [data-radix-menu-content]') && z.preventDefault(), ee && V.current && V.current.contains(ee) && z.preventDefault();
        },
        onInteractOutside: (z) => {
          z.type === "dismissableLayer.focusOutside" && N.length > 0 && z.preventDefault();
        },
        onFocusCapture: I ? (z) => {
          z.target === z.currentTarget && (z.stopPropagation(), Pt());
        } : void 0,
        onFocusOutside: I ? (z) => {
          var xe;
          const ee = z.target;
          ee && (ee === V.current || (xe = V.current) != null && xe.contains(ee)) && z.preventDefault();
        } : void 0,
        onCloseAutoFocus: I ? (z) => {
          z.preventDefault(), Pt();
        } : void 0,
        children: [
          k && /* @__PURE__ */ f("div", { className: "shrink-0 px-0 pt-1 pb-1", style: { paddingRight: ue }, children: /* @__PURE__ */ M("div", { "data-menu-search": !0, className: "ui-item ui-item-highlighted flex items-center gap-2 rounded", style: Te, children: [
            m !== null && /* @__PURE__ */ f("span", { "data-menu-search-icon": !0, className: "ui-icon w-3.5 h-3.5 shrink-0 flex items-center justify-center [&>svg]:w-full [&>svg]:h-full", children: m === void 0 ? /* @__PURE__ */ f(Ar, {}) : m }),
            /* @__PURE__ */ f(
              "input",
              {
                ref: Ae,
                value: F,
                onChange: (z) => fe(z.target.value),
                placeholder: p ?? "Search…",
                className: "flex-1 min-w-0 bg-transparent outline-none text-current placeholder:text-current placeholder:opacity-50 cursor-text"
              }
            ),
            F ? /* @__PURE__ */ f(
              "button",
              {
                type: "button",
                tabIndex: -1,
                "aria-label": "Clear search",
                className: "shrink-0 ui-icon-btn rounded flex items-center justify-center p-1 -m-1",
                onPointerDown: (z) => z.stopPropagation(),
                onClick: () => {
                  var z;
                  fe(""), (z = Ae.current) == null || z.focus();
                },
                children: /* @__PURE__ */ f(jn, { className: "w-3.5 h-3.5" })
              }
            ) : /* @__PURE__ */ f("span", { className: "w-3.5 h-3.5 shrink-0" })
          ] }) }),
          Ot ? /* @__PURE__ */ M("div", { "data-menu-items": !0, className: "flex-1 min-h-0 overflow-y-auto scrollbar-custom flex flex-col", children: [
            l,
            be && zt
          ] }) : /* @__PURE__ */ M(ot, { children: [
            l,
            be && zt
          ] }),
          Ne && (C == null ? void 0 : C.footer) !== !1 && /* @__PURE__ */ f(
            Cl,
            {
              count: Me.count,
              max: C == null ? void 0 : C.max,
              hiddenCount: (C == null ? void 0 : C.hiddenNote) === !1 ? 0 : Me.hiddenCount,
              clear: (C == null ? void 0 : C.clear) !== !1,
              theme: A,
              onClear: Me.clear,
              hero: {
                label: D,
                onClick: () => {
                  Me.commit(), yt(!1);
                },
                disabled: Me.count === 0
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
  header: C,
  itemLabel: T,
  trigger: w,
  minItems: A = 1,
  itemRender: N,
  morph: L = !0,
  contentClassName: j
}) {
  const x = Br(), H = ko(), [O, V] = ne(null), [G, Y] = ne(""), re = S(G);
  re.current = G;
  const ae = S(null), ce = S(null), [$, I] = ne(null), F = se((U) => {
    ce.current = U, I(U);
  }, []), fe = bl({
    open: n,
    scroller: () => ce.current,
    row: () => {
      var U;
      return ((U = ce.current) == null ? void 0 : U.querySelector('[data-active="1"]')) ?? null;
    }
  });
  me(() => {
    if (!n) return;
    const U = (ue) => {
      var Ee, ge;
      const te = ue.target;
      if (te && te.closest("input, textarea, [contenteditable]")) {
        if (O && te === ae.current)
          if (ue.key === "Enter") {
            if (ue.preventDefault(), ue.stopImmediatePropagation(), sn(ue)) return;
            J();
          } else ue.key === "Escape" && (ue.preventDefault(), ue.stopImmediatePropagation(), pe());
        return;
      }
      const k = (Ee = ce.current) == null ? void 0 : Ee.closest(".ui-menu");
      if (!k || !k.contains(ue.target)) return;
      const Q = k.ownerDocument, q = [...k.querySelectorAll('[data-im-row] > [role="menuitem"]:first-child')], be = [...k.querySelectorAll(':scope > div:last-child > [role="menuitem"]')], Ne = [...q, ...be];
      if (ue.key === "ArrowDown" || ue.key === "ArrowUp") {
        ue.preventDefault(), ue.stopImmediatePropagation();
        const Me = Q.activeElement;
        let P = Me ? Ne.indexOf(Me) : -1;
        if (P < 0 && Me) {
          const De = Me.closest("[data-im-row]"), Re = De == null ? void 0 : De.querySelector('[role="menuitem"]:first-child');
          Re && (P = q.indexOf(Re));
        }
        const D = ue.key === "ArrowDown" ? 1 : -1, Se = P < 0 ? D === 1 ? 0 : Ne.length - 1 : (P + D + Ne.length) % Ne.length, ie = Ne[Se];
        ie == null || ie.focus({ preventScroll: !0 }), bn((ie == null ? void 0 : ie.closest("[data-im-row]")) ?? ie, "nearest", ce.current);
        return;
      }
      if (ue.key === "ArrowLeft" || ue.key === "ArrowRight") {
        const Me = Q.activeElement, P = Me == null ? void 0 : Me.closest("[data-im-row]");
        if (!P) return;
        ue.preventDefault(), ue.stopImmediatePropagation();
        const D = [...P.querySelectorAll('[role="menuitem"]')].slice(1);
        if (D.length === 0) return;
        const Se = Me && P.contains(Me) ? D.indexOf(Me) : -1, ie = ue.key === "ArrowRight" ? 1 : -1, De = Se < 0 ? 0 : (Se + ie + D.length) % D.length;
        (ge = D[De]) == null || ge.focus({ preventScroll: !0 });
        return;
      }
    }, Te = ($ == null ? void 0 : $.ownerDocument) ?? null;
    return Te == null || Te.addEventListener("keydown", U, { capture: !0 }), () => Te == null ? void 0 : Te.removeEventListener("keydown", U, { capture: !0 });
  }, [n, O, $]), me(() => {
    if (!O) return;
    const U = t.find((k) => k.id === O);
    U && !G && Y(U.name);
    const Te = requestAnimationFrame(() => {
      const k = ae.current;
      k && (k.focus(), k.select());
    });
    let ue = 0;
    const te = window.setInterval(() => {
      const k = ae.current;
      if (ue++, !k || ue > 12) {
        clearInterval(te);
        return;
      }
      k.ownerDocument.activeElement !== k && (k.focus(), k.select());
    }, 50);
    return () => {
      cancelAnimationFrame(Te), clearInterval(te);
    };
  }, [O]), me(() => {
    if (O) {
      const U = t.find((Te) => Te.id === O);
      U && !G && Y(U.name);
    }
  }, [O, t]);
  const E = (U, Te) => {
    V(U), Y(Te);
  }, J = () => {
    O && re.current.trim() && o(O, re.current.trim()), V(null);
  }, pe = () => {
    V(null);
  }, Ae = T || C.replace(/S$/, "").replace(/s$/, "");
  return /* @__PURE__ */ M(_r, { open: n, onOpenChange: (U) => {
    U ? (V(null), Y("")) : (O && G.trim() && o(O, G.trim()), V(null), Y("")), (!U || !m) && e(U);
  }, width: "w-80", theme: g, align: v, trigger: w, morph: L, contentClassName: j, children: [
    /* @__PURE__ */ f("div", { className: `shrink-0 ${x.headerText}`, children: C }),
    /* @__PURE__ */ f("div", { ref: F, "data-im-list": !0, onPointerEnter: fe.engage, onPointerDown: fe.engage, className: "flex-1 min-h-0 overflow-y-auto scrollbar-custom flex flex-col", children: t.map((U) => {
      const Te = U.id === r, ue = O === U.id;
      return /* @__PURE__ */ f("div", { "data-im-row": U.id, "data-active": Te ? "1" : void 0, className: `scroll-my-4 flex items-center gap-1 rounded ${Te || ue ? x.rowActiveBg : x.rowHoverBg} ${O && !ue ? "opacity-40 pointer-events-none" : ""}`, children: ue ? /* @__PURE__ */ M(ot, { children: [
        /* @__PURE__ */ f("div", { className: "flex-1 min-w-0 flex items-center", children: /* @__PURE__ */ f(
          "input",
          {
            ref: ae,
            autoFocus: !0,
            value: G,
            onChange: (te) => Y(te.target.value),
            onKeyDown: (te) => {
              if (te.key === "Enter") {
                if (te.preventDefault(), te.stopPropagation(), sn(te)) return;
                J();
              }
              te.key === "Escape" && (te.preventDefault(), te.stopPropagation(), pe());
            },
            className: "w-full outline-none bg-transparent placeholder:text-current placeholder:opacity-50",
            style: H
          }
        ) }),
        /* @__PURE__ */ f(
          Xe.Item,
          {
            className: `shrink-0 ${x.btnSize} rounded flex items-center justify-center outline-none cursor-pointer ${x.editConfirm}`,
            onSelect: (te) => {
              te.preventDefault(), J();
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
            onSelect: (te) => {
              te.preventDefault(), pe();
            },
            onTouchStart: () => {
            },
            children: /* @__PURE__ */ f(jn, { className: x.btnIcon })
          }
        )
      ] }) : /* @__PURE__ */ M(ot, { children: [
        /* @__PURE__ */ f(
          Su,
          {
            item: U,
            isActive: Te,
            itemSize: H,
            itemRender: N,
            closeOnSelect: p,
            onSelect: i,
            d: x
          }
        ),
        /* @__PURE__ */ f(
          Xe.Item,
          {
            className: `shrink-0 ${x.btnSize} rounded flex items-center justify-center outline-none cursor-pointer ${Te ? x.btnActive : x.btnBase}`,
            onSelect: (te) => {
              te.preventDefault(), E(U.id, U.name);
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
            onSelect: (te) => {
              te.preventDefault();
              const k = s(U.id);
              k && E(k, `${U.name} Copy`);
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
            className: `shrink-0 ${x.btnSize} rounded flex items-center justify-center outline-none cursor-pointer mr-1 ${t.length <= A ? x.btnDisabled : Te ? x.btnDangerActive : x.btnDanger}`,
            onSelect: (te) => {
              te.preventDefault(), l(U.id);
            },
            onTouchStart: () => {
            },
            disabled: m || t.length <= A,
            children: /* @__PURE__ */ f(si, { className: x.btnIcon })
          }
        )
      ] }) }, U.id);
    }) }),
    /* @__PURE__ */ M("div", { className: `shrink-0 ${O ? "opacity-40 pointer-events-none" : ""}`, children: [
      d && /* @__PURE__ */ M(ot, { children: [
        /* @__PURE__ */ f(Xe.Separator, { className: x.separator }),
        /* @__PURE__ */ M(
          Xe.Item,
          {
            className: `w-full text-left ${x.itemPad} rounded flex items-center gap-2 transition-colors outline-none cursor-pointer select-none ${x.itemDefault} ui-row`,
            onSelect: (U) => {
              U.preventDefault(), d();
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
      a && /* @__PURE__ */ M(
        Xe.Item,
        {
          className: `w-full text-left ${x.itemPad} rounded flex items-center gap-2 transition-colors outline-none cursor-pointer select-none ${x.itemDefault} ui-row`,
          onSelect: (U) => {
            U.preventDefault();
            const Te = a();
            Te && E(Te, "");
          },
          onTouchStart: () => {
          },
          disabled: m,
          children: [
            /* @__PURE__ */ f(Ci, { className: `${x.btnIcon} ${x.icon}` }),
            "New ",
            Ae
          ]
        }
      ),
      u && /* @__PURE__ */ M(
        Xe.Item,
        {
          className: `w-full text-left ${x.itemPad} rounded flex items-center gap-2 transition-colors outline-none cursor-pointer select-none ${x.itemDefault} ui-row`,
          onSelect: (U) => {
            U.preventDefault(), u();
          },
          onTouchStart: () => {
          },
          disabled: m,
          children: [
            /* @__PURE__ */ M("svg", { className: `${x.btnIcon} ${x.icon}`, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", children: [
              /* @__PURE__ */ f("path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" }),
              /* @__PURE__ */ f("polyline", { points: "7 10 12 15 17 10" }),
              /* @__PURE__ */ f("line", { x1: "12", y1: "15", x2: "12", y2: "3" })
            ] }),
            "Import"
          ]
        }
      ),
      c && /* @__PURE__ */ M(
        Xe.Item,
        {
          className: `w-full text-left ${x.itemPad} rounded flex items-center gap-2 transition-colors outline-none cursor-pointer select-none ${x.itemDefault} ui-row`,
          onSelect: (U) => {
            U.preventDefault(), c();
          },
          onTouchStart: () => {
          },
          disabled: m,
          children: [
            /* @__PURE__ */ M("svg", { className: `${x.btnIcon} ${x.icon}`, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", children: [
              /* @__PURE__ */ f("path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" }),
              /* @__PURE__ */ f("polyline", { points: "17 8 12 3 7 8" }),
              /* @__PURE__ */ f("line", { x1: "12", y1: "3", x2: "12", y2: "15" })
            ] }),
            "Export"
          ]
        }
      ),
      h && /* @__PURE__ */ M(
        Xe.Item,
        {
          className: `w-full text-left ${x.itemPad} rounded flex items-center gap-2 transition-colors outline-none cursor-pointer select-none ${x.itemDefault} ui-row`,
          onSelect: (U) => {
            U.preventDefault(), h();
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
  var I;
  xo();
  const h = Br(), p = ko(), m = Nl(), g = S(!1), v = S(null), b = au(), C = !!b && d !== void 0, T = b && d !== void 0 ? b.isSelected(d) : l, w = t || (b && d !== void 0 ? !b.canToggle(d) : !1), A = () => {
    w || (b && d !== void 0 ? b.toggle(d) : n());
  }, N = mo(A, w), { myIndex: L, highlighted: j, setPointer: x, api: H } = Al({
    label: () => Tl(o),
    activate: A,
    disabled: w,
    group: c,
    itemId: d
  }), { query: O } = xu(), V = O.trim() !== "" && L < 0, G = wu(), Y = c == null ? void 0 : c.trim(), re = !!Y && L >= 0 && (L === 0 || ((I = H == null ? void 0 : H.items[L - 1]) == null ? void 0 : I.group) !== Y), ae = Y && b ? ((H == null ? void 0 : H.items) ?? []).filter((F) => F.group === Y && F.itemId).map((F) => F.itemId).filter((F) => !b.isDisabled(F)) : [], ce = b && ae.length > 0 ? b.groupState(ae) : "none", $ = r === "danger" ? h.itemDanger : h.itemDefault;
  return /* @__PURE__ */ M(ot, { children: [
    re && /* @__PURE__ */ f(
      "div",
      {
        "data-menu-group": Y,
        role: "presentation",
        className: `ui-label shrink-0 select-none font-semibold uppercase tracking-wider ${b && ae.length > 0 ? "" : "pointer-events-none"}`,
        style: m,
        children: b && ae.length > 0 ? /* @__PURE__ */ M("span", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ f(
            "button",
            {
              type: "button",
              tabIndex: -1,
              "aria-label": `Select all ${Y}`,
              onMouseDown: (F) => F.preventDefault(),
              onClick: () => b.toggleGroup(ae),
              className: "flex shrink-0 cursor-pointer items-center justify-center rounded pointer-events-auto",
              children: /* @__PURE__ */ f(
                fi,
                {
                  checked: ce === "all",
                  indeterminate: ce === "some",
                  indicator: b.indicator
                }
              )
            }
          ),
          /* @__PURE__ */ f("span", { className: "flex-1 truncate", children: Y })
        ] }) : Y
      }
    ),
    /* @__PURE__ */ M(
      Xe.Item,
      {
        ref: v,
        id: G && L >= 0 ? `${G}-opt-${L}` : void 0,
        "data-ei": L >= 0 ? L : void 0,
        ...C ? { role: "menuitemcheckbox", "aria-checked": T } : {},
        style: { ...p, display: V ? "none" : void 0 },
        className: `w-full text-left rounded flex items-center gap-2 outline-none cursor-pointer select-none ${$} ${C ? "" : l ? "ui-item-selected" : ""} ${j ? "ui-item-highlighted" : ""} ${w ? "opacity-30 pointer-events-none" : ""} ${i}`,
        onSelect: (F) => {
          if (g.current) {
            g.current = !1;
            return;
          }
          if (N.takeGhost()) {
            F.preventDefault();
            return;
          }
          if (N.suppressSelect()) {
            (s || C) && F.preventDefault();
            return;
          }
          if (C) {
            F.preventDefault(), b && d !== void 0 && b.toggle(d);
            return;
          }
          s && F.preventDefault(), n();
        },
        onClick: N.onClick,
        onPointerDown: N.onPointerDown,
        onPointerUp: N.onPointerUp,
        onPointerCancel: N.onPointerCancel,
        onPointerEnter: () => {
          x(L);
        },
        onTouchStart: () => {
        },
        disabled: w,
        children: [
          C && /* @__PURE__ */ f(fi, { checked: T, disabled: w, indicator: b.indicator }),
          e && /* @__PURE__ */ f("span", { className: `${h.icon} shrink-0`, children: e }),
          /* @__PURE__ */ f("span", { className: "flex-1 truncate", children: o }),
          u && /* @__PURE__ */ f("span", { className: "shrink-0 ml-1 flex items-center", children: u }),
          a && /* @__PURE__ */ f(
            "span",
            {
              className: `shrink-0 ml-1 p-0.5 rounded ${h.rightAction}`,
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
function Cu({ id: n, label: e, icon: t, width: r, side: i = "right", children: o, contentClassName: s, touchPresentation: l }) {
  const { chain: a, setChain: u, morph: c, keyboardOpened: d, setKeyboardOpened: h } = un(So), p = a.includes(n), m = l ?? "replace", g = Ge && m === "accordion", v = Ge && m === "replace", b = a[a.length - 1] === n;
  xo();
  const C = gu(), T = mr(), w = S(null), A = S(null), N = S(null), L = S(0), j = S(0), x = S(null), [H, O] = ne(p), [V, G] = ne(!1), Y = !p && H;
  me(() => {
    p && O(!0);
  }, [p]);
  const re = () => u((P) => {
    const D = P.indexOf(n);
    return D >= 0 ? P.slice(0, D) : P;
  }), ae = (P, D) => {
    var st;
    const Se = (st = w.current) == null ? void 0 : st.ownerDocument;
    if (!Se) return;
    let ie = 0;
    const De = () => {
      Se.removeEventListener("click", Re, !0), Se.removeEventListener("pointerdown", ke, !0), ie && window.clearTimeout(ie);
    }, Re = (Ke) => {
      if (Math.hypot(Ke.clientX - P, Ke.clientY - D) > 14) {
        De();
        return;
      }
      const je = Ke.target;
      if (je != null && je.closest('[role="menuitem"]')) {
        De();
        return;
      }
      Ke.preventDefault(), Ke.stopImmediatePropagation(), De();
    }, ke = () => De();
    Se.addEventListener("click", Re, !0), Se.addEventListener("pointerdown", ke, !0), ie = window.setTimeout(De, 600);
  }, ce = () => {
    if (v && nr(c)) {
      const P = A.current, D = N.current;
      if (P && D && P.isConnected && D.isConnected) {
        const Se = P.getBoundingClientRect();
        delete D.dataset.submenuOpen, delete D.dataset.submenuInert, P.style.visibility = "hidden", di(j, D, Se);
      }
    }
    re();
  }, $ = Ai(), I = Co(), F = S(I);
  F.current = I;
  const fe = S(null);
  me(() => {
    var D;
    const P = {
      label: e,
      activate: () => {
        h(n), u((Se) => Se.includes(n) ? Se : [...Se, n]);
      },
      submenu: !0
    };
    return fe.current = P, (D = F.current) == null ? void 0 : D.register(P);
  }, []);
  const E = I && fe.current ? I.items.indexOf(fe.current) : -1, J = E >= 0 && E === I.highlightedIndex, pe = se(() => {
    const P = w.current;
    if (!P) return null;
    const D = P.getBoundingClientRect();
    return { left: D.left, top: D.top, width: D.width, height: D.height };
  }, []), Ae = Ei({
    visible: p,
    /* Replace owns the transition (FLIP via playRectMorph on both edges);
       the generic scale/fade would fight it. Desktop side flyouts keep it. */
    morph: c && !v,
    anchor: pe,
    onClosed: () => O(!1)
  }), U = S(() => {
  }), Te = S(() => {
  }), ue = S(() => {
  });
  No(p && b, $, U, {
    onCloseSub: () => {
      ce(), I && E >= 0 && I.setHighlighted(E, "keyboard");
    }
  });
  const te = S(d);
  te.current = d, me(() => {
    p && (te.current === n ? ($.setHighlighted(0, "keyboard"), requestAnimationFrame(() => {
      var P;
      return (P = A.current) == null ? void 0 : P.focus();
    }), h(null)) : $.setHighlighted(-1, "keyboard"));
  }, [p]), Eo(p, Te), To(p, $, U, A, !b, ue), me(() => {
    if (!g || !p) return;
    const P = w.current, D = (P == null ? void 0 : P.closest("[data-submenu-panel]")) ?? (P == null ? void 0 : P.closest('[role="menu"]'));
    if (D)
      return D.dataset.submenuOpen = "accordion", () => {
        delete D.dataset.submenuOpen;
      };
  }, [g, p]);
  const [k, Q] = ne(null);
  Qe(() => {
    if (!p || !Ge || g) {
      Q(null);
      return;
    }
    const P = w.current, D = P == null ? void 0 : P.closest('[role="menu"]');
    if (!P || !D) return;
    N.current = D;
    const Se = P.getBoundingClientRect(), ie = D.getBoundingClientRect(), De = parseInt(getComputedStyle(D).zIndex, 10) || 0;
    Q({
      presentation: "replace",
      sideOffset: ie.left - Se.right,
      alignOffset: ie.top - Se.top,
      width: ie.width,
      childZ: De + 2
    }), D.dataset.submenuOpen = "replace", A.current && nr(c) && (A.current.style.visibility = "hidden");
    const Re = window.setTimeout(() => {
      D.isConnected && (D.dataset.submenuInert = "replace");
    }, 320);
    return () => {
      window.clearTimeout(Re), delete D.dataset.submenuOpen, delete D.dataset.submenuInert, N.current === D && (N.current = null);
    };
  }, [p, m]), Qe(() => {
    if (!p || !v || !k || !V || !nr(c)) return;
    const P = A.current, D = N.current;
    if (!P || !D) return;
    P.style.visibility = "hidden";
    let Se = 0, ie = 0;
    return Se = requestAnimationFrame(() => {
      ie = requestAnimationFrame(() => {
        if (!P.isConnected || !D.isConnected) return;
        const De = D.getBoundingClientRect();
        !De.width || !De.height || (P.style.visibility = "visible", di(L, P, De));
      });
    }), () => {
      cancelAnimationFrame(Se), cancelAnimationFrame(ie);
    };
  }, [p, v, k, V]), it.useLayoutEffect(() => {
    var D;
    if (!p || $.highlightedIndex < 0 || $.pointerDriven) return;
    const P = (D = A.current) == null ? void 0 : D.querySelector(`[data-ei="${$.highlightedIndex}"]`);
    bn(P, "nearest", A.current);
  }, [p, $.highlightedIndex, $.pointerDriven]);
  const q = S(null), be = se((P) => {
    var D;
    if (P) {
      P.addEventListener("keydown", U.current, { capture: !0 }), P.addEventListener("wheel", Te.current, { passive: !1 });
      const Se = P.ownerDocument;
      q.current = Se, Se.addEventListener("keydown", ue.current, { capture: !0 });
    } else
      (D = q.current) == null || D.removeEventListener("keydown", ue.current, { capture: !0 }), q.current = null;
    A.current = P, G(!!P), Ae(P);
  }, [Ae]), Ne = Ze(), Ee = { padding: `${K(8, 12, Ne)}px ${K(12, 16, Ne)}px`, fontSize: K(12, 14, Ne) }, ge = `w-full text-left rounded flex items-center gap-2 outline-none cursor-pointer select-none justify-between ui-item${J ? " ui-item-highlighted" : ""}${Y ? " ui-sub-closing" : ""}`, Me = `ui-menu rounded-lg shadow-xl z-[210] p-1 flex flex-col select-none max-h-[min(60vh,24rem)] overflow-y-auto min-w-0 scrollbar-custom ${r || "w-48"} ${s || ""}`;
  return /* @__PURE__ */ M(Xe.Sub, { open: p || H, onOpenChange: (P) => u((D) => {
    if (!P) {
      const Se = D.indexOf(n);
      return Se >= 0 ? D.slice(0, Se) : D;
    }
    return D.includes(n) ? D : [...D, n];
  }), children: [
    /* @__PURE__ */ M(
      Xe.SubTrigger,
      {
        ref: w,
        "data-ei": E >= 0 ? E : void 0,
        "data-submenu-header": Ge ? "true" : void 0,
        style: Ee,
        className: ge,
        onTouchStart: () => {
        },
        onPointerEnter: () => {
          I && E >= 0 && I.setHighlighted(E, "pointer");
        },
        onPointerDown: (P) => {
          P.pointerType === "pen" ? (P.preventDefault(), u((D) => p ? D.slice(0, D.indexOf(n)) : [...D, n])) : v && P.pointerType === "touch" && (x.current = { x: P.clientX, y: P.clientY });
        },
        onPointerUp: (P) => {
          if (!v || P.pointerType !== "touch") return;
          const D = x.current;
          x.current = null, !(!D || p) && (Math.hypot(P.clientX - D.x, P.clientY - D.y) > 8 || (h(null), ae(P.clientX, P.clientY), u((Se) => Se.includes(n) ? Se : [...Se, n])));
        },
        onPointerCancel: () => {
          x.current = null;
        },
        onClick: (P) => {
          if (hl(P.currentTarget, P)) {
            P.preventDefault();
            return;
          }
          !g || !p || (P.preventDefault(), P.stopPropagation(), ce());
        },
        children: [
          i === "left" && /* @__PURE__ */ f(li, { className: "w-3 h-3 ui-icon rotate-180 order-first" }),
          /* @__PURE__ */ M("span", { className: "flex items-center gap-2", children: [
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
    !g && /* @__PURE__ */ f(Xe.Portal, { container: T ?? void 0, children: /* @__PURE__ */ f(
      Xe.SubContent,
      {
        ref: be,
        ...C,
        "data-submenu-presentation": k == null ? void 0 : k.presentation,
        className: Me,
        align: k ? "start" : void 0,
        sideOffset: k ? k.sideOffset : 8,
        alignOffset: k ? k.alignOffset : -4,
        collisionPadding: 8,
        style: k ? { width: k.width, zIndex: k.childZ } : void 0,
        onPointerLeave: $.pointerLeave,
        onFocusOutside: (P) => {
          const D = P.target, Se = A.current;
          if (!D || !Se) return;
          const ie = D.closest('[role="menu"], [data-radix-menu-content], [data-radix-popper-content-wrapper]');
          if (!ie) return;
          if (Se.contains(D) || Se.contains(ie)) {
            P.preventDefault();
            return;
          }
          const De = ie.getAttribute("aria-labelledby"), Re = De ? D.ownerDocument.getElementById(De) : null;
          Re && Se.contains(Re) && P.preventDefault();
        },
        children: /* @__PURE__ */ M(Hr.Provider, { value: $, children: [
          k && /* Back is a NORMAL menu item (same row height/padding as every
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
                  onClick: ce,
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
  const u = Ht(), c = l ? { theme: l, attrs: { "data-theme": l } } : u ? yl(void 0, u) : { theme: "light", attrs: { "data-theme": "light" } }, { theme: d } = c, h = Ze(), p = K(12, 14, h), m = S(null), g = Fr(), [v, b] = ne(!1), [C, T] = ne([]), [w, A] = ne(null), N = Ai();
  me(() => {
    if (n)
      return N.setHighlighted(-1, "keyboard"), ml(r);
  }, [n, r]);
  const L = S({ left: e, top: t });
  n && (L.current = { left: e, top: t });
  const j = se(() => ({ left: L.current.left, top: L.current.top, width: 0, height: 0 }), []), x = Ei({
    visible: !0,
    morph: a,
    anchor: j,
    cloneOnUnmount: !0
  }), H = S(() => {
  }), O = S(() => {
  }), V = S(() => {
  });
  No(n, N, H), Qe(() => {
    if (!n || N.highlightedIndex < 0 || N.pointerDriven) return;
    const ce = m.current;
    bn(
      ce == null ? void 0 : ce.querySelector(`[data-ei="${N.highlightedIndex}"]`),
      "nearest",
      ce
    );
  }, [n, N.highlightedIndex, N.pointerDriven]), Eo(n, O), To(n, N, H, m, C.length > 0, V);
  const G = S(null), Y = se((ce) => {
    var $;
    if (ce) {
      ce.addEventListener("keydown", H.current, { capture: !0 }), ce.addEventListener("wheel", O.current, { passive: !1 });
      const I = ce.ownerDocument;
      G.current = I, I.addEventListener("keydown", V.current, { capture: !0 });
    } else
      ($ = G.current) == null || $.removeEventListener("keydown", V.current, { capture: !0 }), G.current = null;
    m.current = ce, b(!!ce), x(ce);
  }, [x]), [re, ae] = ne(null);
  return Qe(() => {
    var k;
    if (!n || !v || !m.current) return;
    const ce = m.current, $ = ce.offsetWidth, I = ce.offsetHeight, F = g ?? null, fe = F ? al(F) : { x: 0, y: 0, width: 0, height: 0 }, E = F ? cl(F.document) : { left: 0, right: 0, top: 0, bottom: 0 }, J = (k = o == null ? void 0 : o.current) == null ? void 0 : k.getBoundingClientRect(), pe = (J ? J.right : fe.x + fe.width) - E.right, Ae = (J ? J.bottom : fe.y + fe.height) - E.bottom, U = (J ? J.left : fe.x) + E.left, Te = (J ? J.top : fe.y) + E.top;
    let ue = Math.max(Te + Vn, L.current.top), te = Math.max(U + Vn, L.current.left);
    te + $ > pe && (te = Math.max(U + Vn, pe - $ - Vn)), ue + I > Ae && (ue = Math.max(Te + Vn, Ae - I - Vn)), ae({ left: te, top: ue });
  }, [n, v, e, t, o]), n ? /* @__PURE__ */ M(Xe.Root, { open: n, onOpenChange: (ce) => {
    ce || r();
  }, modal: !1, children: [
    /* @__PURE__ */ f(Xe.Trigger, { asChild: !0, children: /* @__PURE__ */ f("span", { style: { position: "fixed", inset: 0 }, "aria-hidden": "true" }) }),
    /* @__PURE__ */ f(Xe.Portal, { children: /* @__PURE__ */ f(vo.Provider, { value: d, children: /* @__PURE__ */ f(wo.Provider, { value: c.attrs, children: /* @__PURE__ */ f(So.Provider, { value: { chain: C, setChain: T, morph: a, keyboardOpened: w, setKeyboardOpened: A }, children: /* @__PURE__ */ f(Hr.Provider, { value: N, children: /* @__PURE__ */ f(
      Xe.Content,
      {
        ref: Y,
        ...c.attrs,
        "aria-label": s,
        "aria-labelledby": void 0,
        "data-ui-fixed": !0,
        className: "fixed ui-menu rounded-lg shadow-xl p-1 z-[9999] min-w-[180px] max-h-[85vh] overflow-y-auto scrollbar-custom",
        style: {
          fontSize: p,
          left: (re == null ? void 0 : re.left) ?? L.current.left,
          top: (re == null ? void 0 : re.top) ?? L.current.top,
          touchAction: "manipulation"
        },
        onPointerLeave: N.pointerLeave,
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
  return /* @__PURE__ */ M(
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
  ), b = v.mode, C = v.surface, T = v.accent, w = S(null), A = S(null), N = S(null), L = Ze(), j = K(20, 24, L), x = K(10, 12, L), H = K(12, 14, L), O = K(14, 16, L), V = K(20, 24, L), G = K(20, 24, L), Y = K(20, 24, L), re = K(14, 16, L), ae = K(16, 20, L), ce = K(36, 44, L), $ = -(ce - Math.round(H * 1.42)) / 2, I = -(ce - Math.round(O * 1.42)) / 2, F = -(ce - re) / 2, fe = -(ce - ae) / 2, E = K(10, 12, L), J = K(12, 14, L), pe = K(8, 10, L), Ae = K(4, 6, L), U = { padding: `${x}px ${j}px` }, Te = { fontSize: H }, ue = { padding: `${G}px ${V}px 16px ${V}px` }, te = { fontSize: O }, k = { padding: `0 ${V}px 16px` }, Q = { padding: `${Y}px ${V}px` }, q = { fontSize: E, padding: `${Ae}px ${pe}px` }, [be, Ne] = ne(!1), Ee = S(null), ge = se((R) => {
    w.current = R, R && (Ee.current = R), Ne(R !== null);
  }, []), Me = mr(), P = Fr(), D = S(P);
  D.current = P;
  const Se = S(null), ie = S(!1), [De, Re] = ne(null), ke = S(null), st = S(!1), Ke = S(!1), je = S(0), et = S({ w: 0, h: 0 }), Rt = S(!1), [_, Z] = ne(!1), [He, Ie] = ne(!1), yt = S(0), bt = S(!1), [We, tt] = ne(!1), It = S(a);
  It.current = a;
  const ht = S(!1), nt = S(!1), Pt = () => {
    nt.current = !0, Z(!0);
  }, Ct = () => {
    nt.current = !1, Z(!1);
  };
  me(() => {
    n || (Re(null), Rt.current = !1, st.current = !1, Ie(!1));
  }, [n]), Qe(() => {
    if (n && !ie.current) {
      const R = D.current ?? (typeof window < "u" ? window : null), de = (R == null ? void 0 : R.document) ?? (typeof document < "u" ? document : null);
      de && (Ee.current = null, Se.current = jc(de, w.current));
    }
    ie.current = n;
  }, [n]);
  const zt = se((R) => {
    R.preventDefault();
    const de = Se.current;
    if (!de) return;
    const ye = Ee.current;
    ye && (ye.isConnected || (Se.current = null, Wc(de, ye)));
  }, []);
  Qe(() => {
    if (!n || Rt.current || !be || !w.current) return;
    Rt.current = !0;
    const R = w.current.getBoundingClientRect(), de = D.current ?? null, ye = (de == null ? void 0 : de.innerWidth) ?? 0, ze = Sn(de);
    Re({
      left: Math.max(Ue, Math.min((ye - R.width) / 2, ye - R.width - Ue)),
      top: Math.max(ze.top + Ue, Math.min(ze.top + (ze.height - R.height) / 2, ze.bottom - R.height - Ue))
    });
  }, [n, be]), Qe(() => {
    if (!n || !be || !a || Jn() || !w.current) return;
    const R = w.current, de = Hi(R), ye = de[de.length - 1];
    Pt(), ye ? di(yt, R, ye.getBoundingClientRect(), Ct) : Nu(yt, R, Ct);
  }, [n, be]);
  const Ot = se(() => {
    if (!c || bt.current) return;
    const R = w.current, de = !!R && Hi(R).length > 0;
    if (!R || !a || Jn() || de) {
      e();
      return;
    }
    bt.current = !0, tt(!0), ht.current = !0, Pt(), ns(yt, R, () => {
      bt.current = !1, tt(!1), Ct(), e();
    });
  }, [a, e, c]), pt = se(() => {
    const R = w.current;
    if (!R || ht.current || !It.current || Jn() || Hi(R).length > 0) return;
    const de = R.ownerDocument, ye = R.cloneNode(!0);
    ye.removeAttribute("data-modal-stack"), ye.removeAttribute("data-state"), ye.removeAttribute("role"), ye.removeAttribute("data-aria-hidden"), ye.removeAttribute("tabindex"), ye.setAttribute("aria-hidden", "true"), ye.style.pointerEvents = "none", de.body.appendChild(ye), ns({ current: 0 }, ye, () => {
      ye.isConnected && ye.remove();
    });
  }, []);
  Qe(() => () => pt(), [pt]);
  const z = S(n);
  Qe(() => {
    const R = z.current;
    z.current = n, R && !n && pt();
  }, [n, be, pt]), me(() => {
    if (!n || !be || !a || !w.current) return;
    const R = w.current, de = R.parentNode;
    if (!de) return;
    let ye = 0, ze = null, Ce = !1;
    const Oe = () => {
      ye = 0;
      const Be = Vr(R);
      if (Be.length > 0)
        R.style.opacity = "", R.style.pointerEvents = "", ze = Be[Be.length - 1].getBoundingClientRect(), Ce = !0, ye = requestAnimationFrame(Oe);
      else if (Ce) {
        Ce = !1, ze && !Jn() && (Pt(), di(yt, R, ze, Ct)), ze = null;
        const mt = D.current ?? null;
        mt == null || mt.setTimeout(() => {
          !R || !R.isConnected || getComputedStyle(R).opacity !== "1" && (R.style.opacity = "1", R.style.pointerEvents = "");
        }, 240);
      }
    }, qe = new MutationObserver(() => {
      !ye && Vr(R).length > 0 && (ye = requestAnimationFrame(Oe));
    });
    return qe.observe(de, { childList: !0 }), () => {
      qe.disconnect(), ye && cancelAnimationFrame(ye);
    };
  }, [n, be]), me(() => {
    if (!be || !a || Jn() || !w.current) return;
    const R = w.current;
    let de = Math.round(R.getBoundingClientRect().height), ye = !1;
    const ze = new ResizeObserver(() => {
      if (!R.isConnected) return;
      const Ce = Math.round(R.getBoundingClientRect().height);
      if (!ye) {
        ye = !0, de = Ce;
        return;
      }
      if (Math.abs(Ce - de) < 1) return;
      if (ke.current || bt.current || Vr(R).length > 0) {
        de = Ce;
        return;
      }
      if (nt.current) return;
      const Oe = de;
      de = Ce, Pt();
      const qe = R.getBoundingClientRect(), Be = Sn(D.current ?? null), mt = !st.current && !Ke.current, Jt = mt ? Be.top + (Be.height - Oe) / 2 : qe.top, Ve = mt ? Be.top + (Be.height - Ce) / 2 : qe.top;
      R.style.transition = "none", R.style.height = `${Oe}px`, mt && (R.style.top = `${Jt}px`), A.current && (A.current.style.overflow = "hidden"), R.getBoundingClientRect(), requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          R.style.height === `${Oe}px` && (R.style.transition = `height ${At}ms ${Rn}${mt ? `, top ${At}ms ${Rn}` : ""}`, R.style.height = `${Ce}px`, mt && (R.style.top = `${Ve}px`), window.setTimeout(() => {
            R.style.height === `${Ce}px` && (R.style.transition = "", R.style.height = "", A.current && (A.current.style.overflow = ""), mt && Re({ left: qe.left, top: Ve }), Ct());
          }, At + 60));
        });
      });
    });
    return ze.observe(R), () => ze.disconnect();
  }, [be]), me(() => {
    if (!be || !w.current || a && !Jn()) return;
    const R = w.current, de = new ResizeObserver(() => {
      if (!R.isConnected || ke.current || bt.current || Ke.current || Vr(R).length > 0) return;
      const ye = D.current ?? null, ze = Sn(ye), Ce = (ye == null ? void 0 : ye.innerWidth) ?? 0, Oe = R.getBoundingClientRect(), qe = Math.max(ze.top + Ue, Math.min(Oe.top, ze.bottom - Oe.height - Ue)), Be = Math.max(Ue, Math.min(Oe.left, Ce - Oe.width - Ue));
      (Math.abs(qe - Oe.top) > 0.5 || Math.abs(Be - Oe.left) > 0.5) && Re({ left: Be, top: qe });
    });
    return de.observe(R), () => de.disconnect();
  }, [be, a]);
  const ee = se(() => {
    const R = w.current;
    if (!R) return null;
    const de = R.getBoundingClientRect();
    return { left: de.left, top: de.top, width: de.width, height: de.height };
  }, []), xe = se((R, de) => {
    const ye = D.current ?? null, ze = (ye == null ? void 0 : ye.innerWidth) ?? 0, Ce = Sn(ye), Oe = ee(), qe = Oe ? Oe.width : Math.min(ze - Ue * 2, 576), Be = Oe ? Oe.height : Math.min(Ce.height - Ue * 2, 400);
    return {
      left: Math.max(Ue, Math.min(R, ze - qe - Ue)),
      top: Math.max(Ce.top + Ue, Math.min(de, Ce.bottom - Be - Ue))
    };
  }, [ee]);
  me(() => {
    if (!n) return;
    const R = D.current ?? null, de = (R == null ? void 0 : R.visualViewport) ?? null;
    if (!R || !de) return;
    const ye = 120;
    Ke.current = !1, et.current = { w: R.innerWidth, h: R.innerHeight };
    let ze = 0;
    const Ce = () => {
      if (bt.current || ke.current) return;
      const qe = (R == null ? void 0 : R.innerHeight) ?? 0, Be = (R == null ? void 0 : R.innerWidth) ?? 0, Jt = Sn(R).height < qe - ye, Ve = qe < et.current.h - ye && Be === et.current.w;
      Jt || Ve ? (Ke.current = !0, je.current && (clearTimeout(je.current), je.current = 0)) : je.current || (je.current = (R == null ? void 0 : R.setTimeout(() => {
        Ke.current = !1, je.current = 0, Ie(!1);
      }, 600)) ?? 0), Ie(Ke.current), !ze && (ze = requestAnimationFrame(() => {
        var qt;
        ze = 0;
        const kn = w.current;
        if (!kn) return;
        const jt = Sn(D.current ?? null), Nt = kn.getBoundingClientRect(), $e = ((qt = D.current) == null ? void 0 : qt.innerWidth) ?? 0, Wt = (R == null ? void 0 : R.innerHeight) ?? 0, $n = jt.height < Wt - ye || Wt < et.current.h - ye && (R == null ? void 0 : R.innerWidth) === et.current.w;
        et.current = { w: (R == null ? void 0 : R.innerWidth) ?? 0, h: Wt };
        const lt = Nt.top >= jt.top + Ue && Nt.bottom <= jt.bottom - Ue, hn = () => {
          Re({
            left: Math.max(Ue, Math.min(($e - Nt.width) / 2, $e - Nt.width - Ue)),
            top: Math.max(jt.top + Ue, Math.min(jt.top + (jt.height - Nt.height) / 2, jt.bottom - Nt.height - Ue))
          });
        };
        if ($n && !Ge) {
          if (st.current) {
            lt || Re(xe(Nt.left, Nt.top));
            return;
          }
          if (lt) return;
          hn();
          return;
        }
        if (!Ke.current) {
          if (st.current) {
            lt || Re(xe(Nt.left, Nt.top));
            return;
          }
          lt || hn();
        }
      }));
    };
    de.addEventListener("resize", Ce), de.addEventListener("scroll", Ce);
    const Oe = () => {
      bt.current || ke.current || ze || (ze = requestAnimationFrame(() => {
        ze = 0;
        const qe = w.current;
        if (!qe) return;
        const Be = D.current ?? null, mt = Sn(Be), Jt = (Be == null ? void 0 : Be.innerWidth) ?? 0, Ve = qe.getBoundingClientRect();
        if (st.current) {
          Re(xe(Ve.left, Ve.top));
          return;
        }
        Re({
          left: Math.max(Ue, Math.min((Jt - Ve.width) / 2, Jt - Ve.width - Ue)),
          top: Math.max(mt.top + Ue, Math.min(mt.top + (mt.height - Ve.height) / 2, mt.bottom - Ve.height - Ue))
        });
      }));
    };
    return R.addEventListener("orientationchange", Oe), () => {
      de.removeEventListener("resize", Ce), de.removeEventListener("scroll", Ce), R.removeEventListener("orientationchange", Oe), ze && cancelAnimationFrame(ze), je.current && clearTimeout(je.current);
    };
  }, [n, xe]);
  const Fe = se((R) => {
    if (R.target.closest("button")) return;
    st.current = !0;
    const de = ee();
    de && (Re(xe(de.left, de.top)), ke.current = { startX: R.clientX, startY: R.clientY, posX: de.left, posY: de.top }, R.target.setPointerCapture(R.pointerId));
  }, [ee, xe]), dt = se((R) => {
    const de = ke.current;
    de && (R.preventDefault(), Re(xe(de.posX + R.clientX - de.startX, de.posY + R.clientY - de.startY)));
  }, [xe]), Et = se(() => {
    ke.current = null;
  }, []), vt = ke.current !== null, Zt = se(() => {
    st.current = !1;
    const R = D.current ?? null, de = Sn(R), ye = (R == null ? void 0 : R.innerWidth) ?? 0, ze = w.current, Ce = ze ? ze.getBoundingClientRect() : { width: 0, height: 0 };
    Re({
      left: Math.max(Ue, Math.min((ye - Ce.width) / 2, ye - Ce.width - Ue)),
      top: Math.max(de.top + Ue, Math.min(de.top + (de.height - Ce.height) / 2, de.bottom - Ce.height - Ue))
    });
  }, []), $t = S(0), en = se(() => {
    const R = Date.now();
    R - $t.current < 300 ? ($t.current = 0, Zt()) : $t.current = R;
  }, [Zt]), Ft = De !== null, fn = Ft ? "" : "left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2", xn = `${i ? `${i} w-full` : "max-w-xl w-full"}`, wn = {
    ...Ft ? { left: De.left, top: De.top } : {},
    width: `min(100%, calc(100dvw - ${Ue * 2}px))`,
    /* Keyboard up: drop the max-height clamp entirely so the modal can exit
       the visible viewport at its natural size instead of being compressed. */
    ...He ? {} : { maxHeight: `calc(100dvh - ${Ue * 2}px)` }
  }, _e = se((R) => {
    if (R.key !== "Enter" || R.shiftKey || R.metaKey || R.ctrlKey || R.altKey) return;
    const de = R.target, ye = N.current;
    if (!(!!de.closest("[data-modal-close]") || !!ye && ye.contains(de) && !!de.closest('button, a, [role="button"]')) && de.closest('input, textarea, select, button, a, [contenteditable], [role="button"], [role="menuitem"], [role="option"], [role="radio"], [role="checkbox"]') || document.querySelector('[data-radix-menu-content][data-state="open"], [data-radix-popper-content-wrapper][data-state="open"]') || !ye) return;
    const Ce = Array.from(ye.querySelectorAll("button[data-modal-confirm]")), Oe = Ce.length > 0 ? Ce : Array.from(ye.querySelectorAll("button")), qe = Oe[Oe.length - 1];
    !qe || qe.disabled || (R.preventDefault(), qe.click());
  }, []);
  return /* @__PURE__ */ f(yo, { theme: v, children: /* @__PURE__ */ f(Pn.Root, { open: n, onOpenChange: (R) => {
    R || Ot();
  }, children: /* @__PURE__ */ M(Pn.Portal, { container: Me ?? void 0, children: [
    /* @__PURE__ */ f(
      Pn.Overlay,
      {
        className: `ui-modal-overlay fixed inset-0 z-[9999]${We ? " ui-modal-overlay-closing" : ""}`,
        style: { touchAction: "manipulation" },
        onTouchEnd: (R) => {
          document.querySelector('[data-radix-menu-content][data-state="open"], [data-radix-popper-content-wrapper][data-state="open"]') || (R.preventDefault(), d && Ot());
        }
      }
    ),
    /* @__PURE__ */ M(
      Pn.Content,
      {
        ref: ge,
        "aria-modal": "true",
        onCloseAutoFocus: zt,
        onKeyDown: _e,
        onInteractOutside: (R) => {
          d || R.preventDefault();
        },
        "data-modal-stack": !0,
        "data-mode": b,
        "data-accent": T,
        "data-surface": C,
        className: `ui-modal fixed z-[10000] bg-[var(--ui-modal-bg)] border border-[color:var(--ui-modal-border)] rounded-lg shadow-xl overflow-hidden flex flex-col focus:outline-none ${fn} ${xn}`,
        style: { touchAction: "manipulation", colorScheme: b, ...Object.keys(wn).length > 0 ? wn : {} },
        children: [
          u ? /* @__PURE__ */ M(
            "div",
            {
              style: ue,
              className: `flex items-center justify-between ${vt ? "cursor-grabbing" : "cursor-grab"}`,
              "data-testid": "modal-header",
              onPointerDown: (R) => {
                _ || Fe(R);
              },
              onPointerMove: dt,
              onPointerUp: Et,
              onClick: en,
              children: [
                /* @__PURE__ */ f(Pn.Title, { style: te, className: "font-bold text-[color:var(--ui-modal-title)] truncate", children: t }),
                c && /* @__PURE__ */ f(
                  ts,
                  {
                    iconSize: ae,
                    boxSize: ce,
                    marginY: I,
                    marginRight: fe
                  }
                )
              ]
            }
          ) : /* @__PURE__ */ M(
            "div",
            {
              style: U,
              className: `ui-modal-header flex items-center justify-between border-b border-[color:var(--ui-modal-header-border)] shrink-0 bg-[var(--ui-modal-header-bg)] ${vt ? "cursor-grabbing" : "cursor-grab"}`,
              "data-testid": "modal-header",
              onPointerDown: (R) => {
                _ || Fe(R);
              },
              onPointerMove: dt,
              onPointerUp: Et,
              onClick: en,
              children: [
                /* @__PURE__ */ M("div", { className: "flex items-center gap-2 min-w-0", children: [
                  r && /* @__PURE__ */ f("span", { className: "text-[color:var(--ui-modal-icon)] shrink-0", children: r }),
                  /* @__PURE__ */ f(Pn.Title, { style: Te, className: "font-bold text-[color:var(--ui-modal-title)] truncate", children: t })
                ] }),
                /* @__PURE__ */ M("div", { className: "flex items-center gap-2", children: [
                  l && /* @__PURE__ */ M("button", { onClick: l, style: q, className: "cursor-pointer flex items-center gap-1 text-[color:var(--ui-modal-muted)] hover:text-[color:var(--ui-modal-muted-hover)] transition-colors bg-[var(--ui-modal-control-bg)] hover:bg-[var(--ui-modal-control-hover-bg)] rounded shrink-0", children: [
                    /* @__PURE__ */ f(Rr, { style: { width: J, height: J } }),
                    "Reset"
                  ] }),
                  c && /* @__PURE__ */ f(
                    ts,
                    {
                      iconSize: re,
                      boxSize: ce,
                      marginY: $,
                      marginRight: F
                    }
                  )
                ] })
              ]
            }
          ),
          /* @__PURE__ */ f("div", { ref: A, "data-testid": "modal-body", style: u ? k : void 0, className: "overflow-y-auto flex-1 bg-[var(--ui-modal-body-bg)] text-[color:var(--ui-modal-body-text)]", children: s }),
          o && /* @__PURE__ */ f("div", { ref: N, style: u ? Q : void 0, className: u ? "" : "shrink-0", children: u ? /* @__PURE__ */ f("div", { className: "flex items-center justify-end gap-2", children: o }) : o })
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
  const [i, o] = ne(null), [s, l] = ne(!1), a = S(null), u = Ze(), c = K(16, 20, u), d = K(12, 14, u), h = $l(), p = S(i);
  p.current = i;
  const m = se(() => {
    const A = p.current;
    A && (A.kind === "confirm" ? A.resolve(!1) : A.kind === "prompt" ? A.resolve(null) : A.resolve());
  }, []), g = se((A) => {
    if (A.suppressKey) {
      const N = localStorage.getItem(A.suppressKey);
      if (N && Date.now() < parseInt(N, 10))
        return Promise.resolve(!0);
    }
    return new Promise((N) => {
      m(), l(!1), o({ kind: "confirm", options: A, resolve: N });
    });
  }, [m]), v = se((A) => new Promise((N) => {
    m(), o({ kind: "prompt", options: A, resolve: N });
  }), [m]), b = se((A) => new Promise((N) => {
    m(), o({ kind: "alert", options: A, resolve: N });
  }), [m]);
  me(() => {
    if (i) {
      const A = setTimeout(() => {
        var N;
        return (N = a.current) == null ? void 0 : N.focus();
      }, 50);
      return () => clearTimeout(A);
    }
  }, [i]);
  const C = se(() => {
    var A, N;
    if (i) {
      if (i.kind === "confirm") {
        const L = i.options;
        L.suppressKey && s && localStorage.setItem(L.suppressKey, String(Date.now() + 864e5)), i.resolve(!0);
      } else i.kind === "prompt" ? i.resolve(((N = (A = a.current) == null ? void 0 : A.value) == null ? void 0 : N.trim()) || null) : i.resolve();
      o(null);
    }
  }, [i, s]), T = i !== null;
  me(() => {
    if (!T) return;
    const A = (N) => {
      N.key !== "Enter" || N.shiftKey || N.metaKey || N.ctrlKey || N.altKey || (N.preventDefault(), N.stopImmediatePropagation(), !sn(N) && C());
    };
    return document.addEventListener("keydown", A, !0), () => document.removeEventListener("keydown", A, !0);
  }, [T, C]);
  const w = se(() => {
    i && (i.kind === "confirm" ? i.resolve(!1) : i.kind === "prompt" ? i.resolve(null) : i.resolve(), o(null));
  }, [i]);
  return /* @__PURE__ */ M(Dl.Provider, { value: { confirm: g, prompt: v, alert: b }, children: [
    n,
    T && /* @__PURE__ */ f(
      Il,
      {
        open: !0,
        onClose: w,
        closable: (i == null ? void 0 : i.kind) !== "alert",
        dismissOnBackdrop: (i == null ? void 0 : i.kind) !== "alert",
        title: (i == null ? void 0 : i.options.title) ?? "",
        width: "max-w-sm",
        flat: !0,
        footer: i && /* @__PURE__ */ M(ot, { children: [
          i.kind !== "alert" && /* @__PURE__ */ f(Sr, { variant: "ghost", onClick: w, children: "Cancel" }),
          i.kind === "alert" ? /* @__PURE__ */ f(Sr, { onClick: C, children: "OK" }) : i.kind === "confirm" ? /* @__PURE__ */ f(
            Sr,
            {
              "data-modal-confirm": !0,
              variant: i.options.danger ? "danger-solid" : "hero",
              onClick: C,
              children: "Confirm"
            }
          ) : /* @__PURE__ */ f(Sr, { "data-modal-confirm": !0, onClick: C, children: "Save" })
        ] }),
        children: /* @__PURE__ */ M("div", { className: "flex flex-col", style: { gap: c }, children: [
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
        children: /* @__PURE__ */ M("svg", { ref: r, width: Yt, height: Yt, viewBox: `0 0 ${Yt} ${Yt}`, children: [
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
  const [s, l] = ne(null), a = fo(), u = S(null), c = S(null), d = S({ x: 0, y: 0, target: null }), h = S(!1), p = Math.min(Iu, t * 0.5), m = S(i);
  m.current = i;
  const g = S(o);
  return g.current = o, me(() => {
    if (!Ge || !a) return;
    const v = (w) => {
      if (!Xi(w.pointerType) || w.button !== 0) return;
      const A = w.target;
      if (!A.closest(r) || (m.current ? !m.current(A) : Pu(A))) return;
      const N = w.clientX, L = w.clientY;
      d.current = { x: N, y: L, target: w.target }, h.current = !0, e && (c.current = setTimeout(() => l({ x: N, y: L }), p)), u.current = setTimeout(() => {
        if (!h.current) return;
        c.current && (clearTimeout(c.current), c.current = null), l(null);
        const j = d.current.target;
        if (!j) return;
        const x = g.current;
        if (x) {
          x(j, N, L);
          return;
        }
        const H = new MouseEvent("contextmenu", {
          bubbles: !0,
          cancelable: !0,
          clientX: N,
          clientY: L,
          button: 2,
          view: window
        });
        j.dispatchEvent(H);
      }, t);
    }, b = (w) => {
      if (!h.current || u.current === null) return;
      const A = w.clientX - d.current.x, N = w.clientY - d.current.y;
      Math.sqrt(A * A + N * N) > $u && (clearTimeout(u.current), u.current = null, c.current && (clearTimeout(c.current), c.current = null), h.current = !1, l(null));
    }, C = () => {
      u.current !== null && (clearTimeout(u.current), u.current = null), c.current !== null && (clearTimeout(c.current), c.current = null), h.current = !1, l(null);
    }, T = (w) => {
      Xi(w.pointerType) && (u.current !== null && (clearTimeout(u.current), u.current = null), c.current !== null && (clearTimeout(c.current), c.current = null), h.current = !1, l(null));
    };
    return a == null || a.addEventListener("pointerdown", v), a.addEventListener("pointermove", b), a.addEventListener("pointerup", C), a.addEventListener("pointercancel", C), a.addEventListener("pointerleave", T), () => {
      a.removeEventListener("pointerdown", v), a.removeEventListener("pointermove", b), a.removeEventListener("pointerup", C), a == null || a.removeEventListener("pointercancel", C), a == null || a.removeEventListener("pointerleave", T), u.current !== null && clearTimeout(u.current), c.current !== null && clearTimeout(c.current);
    };
  }, [e, t, p, r]), /* @__PURE__ */ M(ot, { children: [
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
  })(), c = Cn(a.getFullYear(), a.getMonth(), a.getDate()), [d, h] = ne(u.getFullYear()), [p, m] = ne(u.getMonth()), [g, v] = ne("days"), [b, C] = ne(null), [T, w] = ne(() => Cn(u.getFullYear(), u.getMonth(), u.getDate())), A = S(/* @__PURE__ */ new Map()), N = S(/* @__PURE__ */ new Map()), L = S(/* @__PURE__ */ new Map()), j = S(null), x = S(null), H = S(null), O = Ye(() => new Set(n), [n]), V = (_) => {
    O.has(_) ? e(n.filter((Z) => Z !== _)) : e([...n, _]);
  }, G = (_) => {
    const Z = n.indexOf(_);
    H.current = { index: Math.max(Z, 0), removedKey: _ }, V(_);
  }, Y = Ye(() => {
    const _ = hi(d, p), Z = new Date(d, p, 1).getDay(), He = [];
    for (let Ie = 0; Ie < Z; Ie++) He.push({ key: `pad-${Ie}`, day: 0, empty: !0 });
    for (let Ie = 1; Ie <= _; Ie++) He.push({ key: Cn(d, p, Ie), day: Ie, empty: !1 });
    return He;
  }, [d, p]), re = `${d}-${String(p + 1).padStart(2, "0")}-`, ae = (_) => _.startsWith(re), ce = n.find(ae), $ = ae(T) ? T : ae(c) ? c : ce ?? Cn(d, p, 1), I = (_) => {
    const Z = A.current.get(_);
    return Z ? (Z.focus(), !0) : !1;
  };
  me(() => {
    if (g !== "days") return;
    const _ = j.current;
    if (!_) return;
    const Z = A.current.get(_);
    Z && (j.current = null, Z.focus());
  }, [g, d, p, Y]), me(() => {
    if (g !== "months") return;
    const _ = x.current;
    if (_ == null) return;
    const Z = N.current.get(_);
    Z && (x.current = null, Z.focus());
  }, [g, d, p]), me(() => {
    const _ = H.current;
    if (!_ || n.includes(_.removedKey)) return;
    H.current = null;
    const Z = n[Math.min(_.index, n.length - 1)], He = Z != null ? L.current.get(Z) : void 0;
    if (He) {
      He.focus();
      return;
    }
    if (g === "days") {
      const Ie = ae(_.removedKey) ? _.removedKey : $;
      Ie !== T && w(Ie);
      const yt = A.current.get(Ie);
      yt && yt.focus();
    } else {
      const Ie = N.current.get(p);
      Ie && Ie.focus();
    }
  }, [n, g, d, p, T, $]);
  const F = (_) => h((Z) => Math.max(ar, Math.min(cr, Z + _))), fe = (_) => {
    const Z = Ll(d, p, _);
    if (Z.year === d && Z.month === p) return;
    const He = Tr($), Ie = Math.min((He == null ? void 0 : He.day) ?? 1, hi(Z.year, Z.month));
    h(Z.year), m(Z.month), w(Cn(Z.year, Z.month, Ie));
  }, E = () => {
    if (b === null) return;
    const _ = parseInt(b, 10);
    !isNaN(_) && _ >= ar && _ <= cr && h(_), C(null);
  }, J = () => {
    x.current = p, v("months");
  }, pe = (_) => {
    m(_), v("days");
    const Z = `${d}-${String(_ + 1).padStart(2, "0")}-`;
    let Ie = n.find((yt) => yt.startsWith(Z)) ?? (d === a.getFullYear() && _ === a.getMonth() ? c : Cn(d, _, 1));
    Tr(Ie) || (Ie = Cn(d, _, 1)), w(Ie), j.current = Ie;
  }, Ae = () => {
    h(a.getFullYear()), m(a.getMonth()), v("days"), w(c), j.current = c;
  }, U = (_) => {
    const Z = Tr(_);
    Z && (w(_), Z.year !== d || Z.month !== p ? (j.current = _, h(Z.year), m(Z.month)) : I(_));
  }, Te = (_, Z) => {
    if (_.altKey || _.ctrlKey || _.metaKey || !Bu(_.key)) return;
    _.preventDefault();
    const He = Hu(Z, _.key, { shiftKey: _.shiftKey });
    He !== Z && U(He);
  }, ue = (_) => n.some((Z) => Z.startsWith(`${d}-${String(_ + 1).padStart(2, "0")}`)), te = Ze(), k = K(4, 8, te), Q = K(16, 20, te), q = K(10, 11, te), be = K(6, 8, te), Ne = K(12, 14, te), Ee = K(6, 10, te), ge = K(12, 14, te), Me = K(8, 12, te), P = K(10, 12, te), D = K(6, 10, te), Se = K(2, 6, te), ie = K(64, 80, te), De = { padding: k }, Re = { width: Q, height: Q }, ke = { fontSize: q, paddingTop: be, paddingBottom: be }, st = { fontSize: Ne, paddingTop: Ee, paddingBottom: Ee }, Ke = { fontSize: ge, paddingTop: Me, paddingBottom: Me }, je = { fontSize: P, padding: `${Se}px ${D}px` }, et = "bg-[var(--ui-date-selected-bg)] text-[color:var(--ui-date-selected-text)] hover:bg-[var(--ui-date-selected-hover-bg)]", Rt = "text-[color:var(--ui-text)] hover:bg-[var(--ui-card-hover)]";
  return /* @__PURE__ */ M("div", { "data-mode": l, "data-accent": s == null ? void 0 : s.accent, "data-surface": s == null ? void 0 : s.surface, className: `border rounded-lg overflow-hidden w-full border-[color:var(--ui-border-strong)] bg-[var(--ui-date-body-bg)] text-[color:var(--ui-text)] ${i}`, children: [
    /* @__PURE__ */ M("div", { className: "flex items-center justify-between px-3 py-2 border-b bg-[var(--ui-date-header-bg)] text-[color:var(--ui-date-header-text)] border-[color:var(--ui-border)]", children: [
      /* @__PURE__ */ f(
        "button",
        {
          type: "button",
          onClick: () => g === "months" ? F(-1) : fe(-1),
          style: De,
          className: "rounded transition-colors text-[color:var(--ui-date-header-muted)] hover:bg-[var(--ui-date-header-hover)] hover:text-[color:var(--ui-date-header-text)]",
          "aria-label": g === "months" ? "Previous year" : "Previous month",
          children: /* @__PURE__ */ f(Ys, { style: Re })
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
          onChange: (_) => C(_.target.value.replace(/\D/g, "").slice(0, 4)),
          onFocus: (_) => _.target.select(),
          onBlur: E,
          onKeyDown: (_) => {
            _.key === "Enter" && (_.preventDefault(), E()), _.key === "Escape" && C(null);
          },
          style: { width: ie },
          className: "text-sm text-center font-semibold rounded outline-none py-0.5 bg-[var(--ui-date-header-hover)] text-[color:var(--ui-date-header-text)]"
        }
      ),
      /* @__PURE__ */ f(
        "button",
        {
          type: "button",
          onClick: () => g === "months" ? F(1) : fe(1),
          style: De,
          className: "rounded transition-colors text-[color:var(--ui-date-header-muted)] hover:bg-[var(--ui-date-header-hover)] hover:text-[color:var(--ui-date-header-text)]",
          "aria-label": g === "months" ? "Next year" : "Next month",
          children: /* @__PURE__ */ f(li, { style: Re })
        }
      )
    ] }),
    /* @__PURE__ */ f("div", { role: "status", "aria-live": "polite", "aria-atomic": "true", className: "ui-visually-hidden", children: kr(d, p) }),
    g === "months" ? /* @__PURE__ */ M("div", { children: [
      /* @__PURE__ */ f("div", { role: "group", "aria-label": "Months", className: "grid grid-cols-3 text-center", children: Vu.map((_, Z) => /* @__PURE__ */ M(
        "button",
        {
          ref: (He) => {
            He ? N.current.set(Z, He) : N.current.delete(Z);
          },
          type: "button",
          onClick: () => pe(Z),
          "aria-label": kr(d, Z),
          "aria-current": Z === p ? "true" : void 0,
          style: Ke,
          className: `relative font-medium transition-colors border-b border-[color:var(--ui-border)] ${Z === p ? et : Rt}`,
          children: [
            _,
            ue(Z) && /* @__PURE__ */ f("span", { className: `absolute bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full ${Z === p ? "bg-[var(--ui-date-selected-text)]" : "bg-[var(--ui-accent-solid)]"}` })
          ]
        },
        _
      )) }),
      /* @__PURE__ */ f("div", { className: "text-center border-t border-[color:var(--ui-border)]", children: /* @__PURE__ */ f(
        "button",
        {
          type: "button",
          onClick: Ae,
          style: { paddingTop: Ee, paddingBottom: Ee, fontSize: Ne },
          className: "px-3 font-semibold rounded transition-colors text-[color:var(--ui-text-muted)] hover:text-[color:var(--ui-text-strong)] hover:bg-[var(--ui-card-hover)]",
          children: "Today"
        }
      ) })
    ] }) : /* @__PURE__ */ M(
      "div",
      {
        role: "group",
        "aria-label": kr(d, p),
        className: "grid grid-cols-7 text-center",
        children: [
          qu.map((_) => /* @__PURE__ */ f("div", { "aria-hidden": "true", style: ke, className: "font-semibold uppercase tracking-wider border-b text-[color:var(--ui-text-faint)] border-[color:var(--ui-border)]", children: _ }, _)),
          Y.map((_) => _.empty ? /* @__PURE__ */ f("div", {}, _.key) : /* @__PURE__ */ f(
            "button",
            {
              ref: (Z) => {
                Z ? A.current.set(_.key, Z) : A.current.delete(_.key);
              },
              type: "button",
              onClick: () => V(_.key),
              onFocus: () => w(_.key),
              onKeyDown: (Z) => Te(Z, _.key),
              tabIndex: _.key === $ ? 0 : -1,
              "aria-pressed": O.has(_.key),
              "aria-current": _.key === c ? "date" : void 0,
              "aria-label": Wu(d, p, _.day, { today: _.key === c }),
              style: st,
              className: `font-medium transition-colors border-b border-[color:var(--ui-border)] ${O.has(_.key) ? et : Rt}`,
              children: _.day
            },
            _.key
          ))
        ]
      }
    ),
    r && n.length > 0 && /* @__PURE__ */ M("div", { className: "px-3 py-2 border-t border-[color:var(--ui-border)] bg-[var(--ui-date-footer-bg)]", children: [
      /* @__PURE__ */ M("div", { className: "text-[10px] uppercase font-semibold tracking-wider mb-1.5 text-[color:var(--ui-text-muted)]", children: [
        n.length,
        " date",
        n.length !== 1 ? "s" : "",
        " selected"
      ] }),
      /* @__PURE__ */ f("div", { className: "flex flex-wrap gap-1", children: n.map((_) => {
        const Z = /* @__PURE__ */ new Date(_ + "T00:00:00"), He = Z.getFullYear() === a.getFullYear() ? Z.toLocaleString("default", { month: "short", day: "numeric" }) : Z.toLocaleString("default", { month: "short", day: "numeric", year: "numeric" });
        return /* @__PURE__ */ M(
          "button",
          {
            ref: (Ie) => {
              Ie ? L.current.set(_, Ie) : L.current.delete(_);
            },
            type: "button",
            onClick: () => G(_),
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
  const p = (w) => e instanceof Set ? e.has(w) : e.includes(w), m = Ze(), g = K(12, 16, m), v = K(8, 12, m), b = K(12, 14, m), C = K(16, 20, m), T = r != null || i != null;
  return /* @__PURE__ */ M("div", { className: h, ...d ? { "data-theme": d } : {}, children: [
    T && /* @__PURE__ */ M("div", { className: "flex items-center justify-between ui-checklist-header", children: [
      r != null && /* @__PURE__ */ f("span", { className: "ui-checklist-title", children: r }),
      i != null && /* @__PURE__ */ f("button", { type: "button", disabled: u, onClick: i, className: "ui-checklist-toggleall", children: s ?? (o ? "Deselect all" : "Select all") })
    ] }),
    /* @__PURE__ */ M(
      "div",
      {
        className: `ui-checklist scrollbar-custom ${u ? "ui-checklist-disabled" : ""}`,
        style: a ? { maxHeight: a, overflowY: "auto" } : void 0,
        children: [
          n.map((w) => {
            const A = p(w.id), N = /* @__PURE__ */ f(bo, { checked: A, size: C });
            return /* @__PURE__ */ M(
              "button",
              {
                type: "button",
                disabled: u,
                onClick: () => t(w.id),
                "aria-pressed": A,
                className: `ui-checklist-item ${A ? "ui-checklist-item-checked" : ""}`,
                style: { padding: `${v}px ${g}px`, fontSize: b },
                ...w.dataProps,
                children: [
                  c === "leading" && N,
                  w.leading != null && /* @__PURE__ */ f("span", { className: "ui-checklist-leading", children: w.leading }),
                  /* @__PURE__ */ f("span", { className: "ui-checklist-label", children: w.label }),
                  w.secondary != null && /* @__PURE__ */ f("span", { className: "ui-checklist-secondary", children: w.secondary }),
                  c === "trailing" && /* @__PURE__ */ f("span", { className: "ml-auto flex shrink-0", children: N })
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
  const h = Ze(), p = a ? 10 : K(12, 16, h), m = a ? 6 : K(8, 12, h), g = a ? 12 : K(12, 14, h), v = a ? 14 : K(16, 20, h), b = sr(), C = sr(), T = o ?? (r != null ? C : void 0);
  return /* @__PURE__ */ M("div", { className: d, ...c ? { "data-theme": c } : {}, children: [
    r != null && /* @__PURE__ */ f("div", { className: "flex items-center justify-between ui-checklist-header", children: /* @__PURE__ */ f("span", { id: C, className: "ui-checklist-title", children: r }) }),
    /* @__PURE__ */ M(
      "div",
      {
        role: "radiogroup",
        "aria-label": T ? void 0 : i,
        "aria-labelledby": T,
        className: `ui-checklist scrollbar-custom ${u ? "ui-checklist-disabled" : ""}`,
        style: l ? { maxHeight: l, overflowY: "auto" } : void 0,
        children: [
          n.map((w) => {
            const A = e === w.id;
            return /* @__PURE__ */ M(
              "label",
              {
                className: `ui-checklist-item ui-radio-item ${A ? "ui-checklist-item-checked" : ""}`,
                style: { padding: `${m}px ${p}px`, fontSize: g },
                children: [
                  /* @__PURE__ */ f(
                    "input",
                    {
                      type: "radio",
                      className: "ui-radio-input",
                      name: b,
                      value: String(w.id),
                      checked: A,
                      disabled: u,
                      onChange: () => t(w.id)
                    }
                  ),
                  /* @__PURE__ */ f("span", { className: "ui-radio-circle", style: { width: v, height: v }, "aria-hidden": !0, children: A && /* @__PURE__ */ f("span", { className: "ui-radio-dot" }) }),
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
          var C;
          if (i !== "visible") return {};
          const c = (C = u.elements.floating.ownerDocument) == null ? void 0 : C.defaultView;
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
  }, [t, l]), /* @__PURE__ */ M(ot, { children: [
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
  const t = Ht(), r = Ze(), i = K(10, 12, r), o = K(6, 6, r), s = K(10, 12, r), l = { padding: `${o}px ${i}px`, fontSize: s }, a = mr(), u = Fr(), c = sr(), [d, h] = ne(!1), [p, m] = ne({ x: 0, y: 0 }), [g, v] = ne(!1), b = S(null), C = S(null), T = S(null), w = S(!1), A = S(!1);
  me(() => {
    v(!0);
  }, []);
  const N = () => {
    if (!b.current) return;
    const ae = b.current.getBoundingClientRect();
    m({ x: ae.left + ae.width / 2, y: ae.top });
  }, L = () => {
    T.current && (clearTimeout(T.current), T.current = null);
  }, j = S(null);
  j.current || (j.current = () => {
    L(), w.current = !1, A.current = !1, h(!1), ss(j.current);
  });
  const x = j.current, H = () => {
    L(), N(), h(!0), Yu(x);
  }, O = () => {
    L(), T.current = setTimeout(() => {
      T.current = null, !w.current && !A.current && x();
    }, Ju);
  };
  me(() => () => {
    T.current && clearTimeout(T.current), ss(x);
  }, [x]), me(() => (d && u && (N(), u.addEventListener("scroll", N, !0)), () => u == null ? void 0 : u.removeEventListener("scroll", N, !0)), [d]), me(() => {
    var $;
    if (!d) return;
    const ae = (($ = b.current) == null ? void 0 : $.ownerDocument) ?? document, ce = (I) => {
      var fe, E;
      const F = I.target;
      F && ((fe = b.current) != null && fe.contains(F) || (E = C.current) != null && E.contains(F) || x());
    };
    return ae.addEventListener("pointerdown", ce, !0), () => ae.removeEventListener("pointerdown", ce, !0);
  }, [d, x]);
  const V = Uu(e, n), G = it.isValidElement(e) ? e.props : null, Y = n && Object.keys(V).length === 0 && !(G != null && G["aria-describedby"]) ? { "aria-describedby": c } : {}, re = it.isValidElement(e) ? it.cloneElement(e, { ...V, ...Y }) : e;
  return /* @__PURE__ */ M(
    "div",
    {
      ref: b,
      className: "inline-flex",
      onMouseEnter: () => {
        w.current = !0, H();
      },
      onMouseLeave: () => {
        w.current = !1, A.current = !1, O();
      },
      onFocusCapture: (ae) => {
        ae.target !== ae.currentTarget && (A.current = !0, H());
      },
      onBlurCapture: (ae) => {
        ae.relatedTarget && ae.currentTarget.contains(ae.relatedTarget) || (A.current = !1, O());
      },
      onKeyDown: (ae) => {
        ae.key !== "Escape" || ae.defaultPrevented || x();
      },
      children: [
        re,
        g && Ni(
          /* @__PURE__ */ M(
            "div",
            {
              ref: C,
              id: c,
              role: "tooltip",
              hidden: !d,
              "data-mode": t == null ? void 0 : t.mode,
              "data-accent": t == null ? void 0 : t.accent,
              className: "ui-tooltip fixed rounded shadow-xl whitespace-nowrap leading-relaxed max-w-xs border border-[color:var(--ui-tooltip-border)] bg-[var(--ui-tooltip-bg)] text-[color:var(--ui-tooltip-text)] pointer-events-none",
              style: { ...l, left: p.x, top: p.y - 4, transform: "translate(-50%, -100%)", zIndex: 99999 },
              children: [
                n.split(`
• `).map((ae, ce) => /* @__PURE__ */ f("div", { className: ce > 0 ? "mt-0.5 pt-0.5 border-t border-[color:var(--ui-tooltip-sep)]" : "", children: ae }, ce)),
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
  const p = Ht(), m = a ?? nu(p), g = a === "blue" || a === "emerald" ? a : (p == null ? void 0 : p.accent) ?? "zinc", v = { "data-mode": m === "dark" ? "dark" : "light", "data-accent": g }, b = Ri(), C = Ze(), T = s && !Ge ? 24 : b.control.height, w = En({ px: 12, py: 6, fs: 12 }, { px: 16, py: 10, fs: 14 }), A = Ge ? w : { padding: "0 12px", fontSize: 12, height: s ? 20 : 24 }, N = (O) => i ? i(O) : n === O, L = it.useRef(null), j = it.useRef([]), x = Math.max(0, e.findIndex((O) => N(O.v))), H = Xu(L, j, x);
  return l === "track" ? /* @__PURE__ */ M(
    "div",
    {
      ref: L,
      role: u ? "tablist" : "group",
      "aria-label": h,
      ...v,
      className: `relative inline-flex items-center rounded-[var(--ui-radius-btn)] border p-0.5 ${Ge ? "" : s ? "h-[26px]" : "h-[30px]"} ${o ? "w-full" : ""} ${Ur.wrap}`,
      children: [
        H.style && /* @__PURE__ */ f(
          "span",
          {
            "aria-hidden": !0,
            className: `absolute rounded-[var(--ui-radius-inset)] ${Ur.pill} ${H.motionClass}`,
            style: { ...H.style, top: 2, bottom: 2 }
          }
        ),
        e.map((O, V) => {
          const G = N(O.v), Y = c && !!O.icon;
          return /* @__PURE__ */ f(
            "button",
            {
              ref: (re) => {
                j.current[V] = re;
              },
              ...O.dataProps,
              type: "button",
              disabled: r,
              onClick: () => t(O.v),
              title: O.title,
              role: u ? "tab" : void 0,
              "aria-selected": u ? G : void 0,
              "aria-pressed": u ? void 0 : G,
              "aria-label": O.ariaLabel ?? (O.l ? void 0 : O.title),
              style: A,
              className: `relative z-10 inline-flex cursor-pointer select-none items-center justify-center whitespace-nowrap rounded-[var(--ui-radius-inset)] font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-30 ${Y ? "group gap-0" : "gap-1.5"} ${o ? "flex-1" : ""} ${G ? Ur.active : Ur.idle}`,
              children: /* @__PURE__ */ f(
                Sl,
                {
                  icon: O.icon,
                  collapse: Y,
                  iconWithLabel: d,
                  active: G,
                  gap: K(6, 8, C),
                  children: O.l
                }
              )
            },
            O.v
          );
        })
      ]
    }
  ) : (
    /* Self-scope the chrome track too (the track variant already does): a
       chrome Seg can live in a PORTAL (FloatingChrome), where the app's
       data-mode/data-accent ancestors do not exist — without these attrs the
       selected pill's accent tokens resolve to nothing. */
    /* @__PURE__ */ M("div", { ref: L, ...v, className: `relative ${td} bg-[var(--ui-seg-track-bg)]${o ? " w-full" : ""}`, children: [
      H.style && /* @__PURE__ */ f(
        "span",
        {
          "aria-hidden": !0,
          className: `absolute bg-[var(--ui-accent-pill-bg)] ${H.motionClass}`,
          style: { ...H.style, top: 0, bottom: 0 }
        }
      ),
      e.map((O, V) => {
        const G = N(O.v);
        return /* @__PURE__ */ M(
          "button",
          {
            ref: (Y) => {
              j.current[V] = Y;
            },
            ...O.dataProps,
            disabled: r,
            onClick: () => t(O.v),
            title: O.title,
            style: { ...b.control, height: T },
            className: `relative z-10 font-medium transition-colors disabled:opacity-30 ${o ? "flex-1" : ""} ${G ? "text-[color:var(--ui-accent-pill-text)]" : "text-[color:var(--ui-text-muted)] hover:bg-[var(--ui-accent-hover-bg)]"} ${O.v !== e[e.length - 1].v ? "border-r border-[var(--ui-border)]" : ""}`,
            children: [
              O.icon,
              O.l
            ]
          },
          O.v
        );
      })
    ] })
  );
}, Km = ({ children: n }) => /* @__PURE__ */ M("div", { className: "flex items-center gap-2 min-w-max", children: [
  /* @__PURE__ */ f("span", { className: Ge ? "text-xs font-semibold text-[color:var(--ui-label)] uppercase tracking-wider" : "text-[9px] font-semibold text-[color:var(--ui-label)] uppercase tracking-wider", children: n }),
  /* @__PURE__ */ f("div", { className: "h-px bg-[var(--ui-sep)]", style: { minWidth: 24, flex: 1 } })
] }), rd = "text-[10px] font-medium text-[color:var(--ui-label)] uppercase tracking-wider mb-1", id = "text-[10px] font-medium text-[color:var(--ui-label)] uppercase tracking-wider w-28 shrink-0", jm = ({ label: n, children: e, tall: t }) => /* @__PURE__ */ M("div", { className: t ? "flex flex-col gap-1 py-0.5" : "flex items-center gap-2 py-0.5", children: [
  n && /* @__PURE__ */ f("span", { className: t ? rd : id, children: n }),
  e
] }), Wm = ({ leading: n, trailing: e, className: t = "" }) => /* @__PURE__ */ M("div", { className: `flex flex-wrap items-center gap-1.5 px-2.5 py-1.5 rounded-md bg-[var(--ui-card-bg)] border border-[color:var(--ui-card-border)] min-w-0 ${t}`, children: [
  n,
  e && /* @__PURE__ */ f("div", { className: "ml-auto flex flex-wrap items-center justify-end gap-1", children: e })
] }), qm = ({ readOnly: n, onDuplicate: e, onRemove: t, onMove: r, compact: i }) => (
  // One unbreakable cluster: when a header's trailing wraps, the move pair and
  // the duplicate/delete pair stay together (no orphaned icons on a line).
  /* @__PURE__ */ M("div", { className: "flex items-center gap-1 shrink-0", children: [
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
class X {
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
    return new X(i, this.size + e.size);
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
    return new X(r, i);
  }
  /**
  @internal
  */
  cutByIndex(e, t) {
    return e == t ? X.empty : e == 0 && t == this.content.length ? this : new X(this.content.slice(e, t));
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
    return i[e] = t, new X(i, o);
  }
  /**
  Create a new fragment by prepending the given node to this
  fragment.
  */
  addToStart(e) {
    return new X([e].concat(this.content), this.size + e.nodeSize);
  }
  /**
  Create a new fragment by appending the given node to this
  fragment.
  */
  addToEnd(e) {
    return new X(this.content.concat(e), this.size + e.nodeSize);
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
      return X.empty;
    if (!Array.isArray(t))
      throw new RangeError("Invalid input for Fragment.fromJSON");
    return X.fromArray(t.map(e.nodeFromJSON));
  }
  /**
  Build a fragment from an array of nodes. Ensures that adjacent
  text nodes with the same marks are joined together.
  */
  static fromArray(e) {
    if (!e.length)
      return X.empty;
    let t, r = 0;
    for (let i = 0; i < e.length; i++) {
      let o = e[i];
      r += o.nodeSize, i && o.isText && e[i - 1].sameMarkup(o) ? (t || (t = e.slice(0, i)), t[t.length - 1] = o.withText(t[t.length - 1].text + o.text)) : t && t.push(o);
    }
    return new X(t || e, r);
  }
  /**
  Create a fragment from something that can be interpreted as a
  set of nodes. For `null`, it returns the empty fragment. For a
  fragment, the fragment itself. For a node or array of nodes, a
  fragment containing those nodes.
  */
  static from(e) {
    if (!e)
      return X.empty;
    if (e instanceof X)
      return e;
    if (Array.isArray(e))
      return this.fromArray(e);
    if (e.attrs)
      return new X([e], e.nodeSize);
    throw new RangeError("Can not convert " + e + " to a Fragment" + (e.nodesBetween ? " (looks like multiple versions of prosemirror-model were loaded)" : ""));
  }
}
X.empty = new X([], 0);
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
class ve {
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
    return r && new ve(r, this.openStart, this.openEnd);
  }
  /**
  @internal
  */
  removeBetween(e, t) {
    return new ve(_l(this.content, e + this.openStart, t + this.openStart), this.openStart, this.openEnd);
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
      return ve.empty;
    let r = t.openStart || 0, i = t.openEnd || 0;
    if (typeof r != "number" || typeof i != "number")
      throw new RangeError("Invalid input for Slice.fromJSON");
    return new ve(X.fromJSON(e, t.content), r, i);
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
    return new ve(e, r, i);
  }
}
ve.empty = new ve(X.empty, 0, 0);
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
  return Er(null, n, i, l), o && s && e.index(i) == t.index(i) ? (Wl(o, s), Bn(Hn(o, ql(n, e, t, r, i + 1)), l)) : (o && Bn(Hn(o, mi(n, e, i + 1)), l), Er(e, t, i, l), s && Bn(Hn(s, mi(t, r, i + 1)), l)), Er(r, null, i, l), new X(l);
}
function mi(n, e, t) {
  let r = [];
  if (Er(null, n, t, r), n.depth > t) {
    let i = to(n, e, t + 1);
    Bn(Hn(i, mi(n, e, t + 1)), r);
  }
  return Er(e, null, t, r), new X(r);
}
function ld(n, e) {
  let t = e.depth - n.openStart, i = e.node(t).copy(n.content);
  for (let o = t - 1; o >= 0; o--)
    i = e.node(o).copy(X.from(i));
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
    this.type = e, this.attrs = t, this.marks = i, this.content = r || X.empty;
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
      return ve.empty;
    let i = this.resolve(e), o = this.resolve(t), s = r ? 0 : i.sharedDepth(t), l = i.start(s), u = i.node(s).content.cut(i.pos - l, o.pos - l);
    return new ve(u, i.depth - s, o.depth - s);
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
  canReplace(e, t, r = X.empty, i = 0, o = r.childCount) {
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
    let i = X.fromJSON(e, t.content);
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
        return X.from(l.map((u) => u.createAndFill()));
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
    return new rr(this, this.computeAttrs(e), X.from(t), at.setFrom(r));
  }
  /**
  Like [`create`](https://prosemirror.net/docs/ref/#model.NodeType.create), but check the given content
  against the node type's content restrictions, and throw an error
  if it doesn't match.
  */
  createChecked(e = null, t, r) {
    return t = X.from(t), this.checkContent(t), new rr(this, this.computeAttrs(e), t, at.setFrom(r));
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
    if (e = this.computeAttrs(e), t = X.from(t), t.size) {
      let s = this.contentMatch.fillBefore(t);
      if (!s)
        return null;
      t = s.append(t);
    }
    let i = this.contentMatch.matchFragment(t), o = i && i.fillBefore(X.empty, !0);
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
    return r.addAll(e, at.none, t.from, t.to), ve.maxOpen(r.finish());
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
      let t = this.type.contentMatch.fillBefore(X.from(e));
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
    let t = X.from(this.content);
    return !e && this.match && (t = t.append(this.match.fillBefore(X.empty, !0))), this.type ? this.type.create(this.attrs, t, this.marks) : t;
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
  return X.fromArray(r);
}
class Nn extends Lt {
  /**
  Create a mark step.
  */
  constructor(e, t, r) {
    super(), this.from = e, this.to = t, this.mark = r;
  }
  apply(e) {
    let t = e.slice(this.from, this.to), r = e.resolve(this.from), i = r.node(r.sharedDepth(this.to)), o = new ve(Mo(t.content, (s, l) => !s.isAtom || !l.type.allowsMarkType(this.mark.type) ? s : s.mark(this.mark.addToSet(s.marks)), i), t.openStart, t.openEnd);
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
    let t = e.slice(this.from, this.to), r = new ve(Mo(t.content, (i) => i.mark(this.mark.removeFromSet(i.marks)), e), t.openStart, t.openEnd);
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
    return St.fromReplace(e, this.pos, this.pos + 1, new ve(X.from(r), 0, t.isLeaf ? 0 : 1));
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
    return St.fromReplace(e, this.pos, this.pos + 1, new ve(X.from(r), 0, t.isLeaf ? 0 : 1));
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
      let t = this.slice.size + e.slice.size == 0 ? ve.empty : new ve(this.slice.content.append(e.slice.content), this.slice.openStart, e.slice.openEnd);
      return new kt(this.from, this.to + (e.to - e.from), t, this.structure);
    } else if (e.to == this.from && !this.slice.openStart && !e.slice.openEnd) {
      let t = this.slice.size + e.slice.size == 0 ? ve.empty : new ve(e.slice.content.append(this.slice.content), e.slice.openStart, this.slice.openEnd);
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
    return new kt(t.from, t.to, ve.fromJSON(e, t.slice), !!t.structure);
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
    return new Tt(t.from, t.to, t.gapFrom, t.gapTo, ve.fromJSON(e, t.slice), t.insert, !!t.structure);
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
      s.push(new kt(l, c, ve.empty));
    else {
      r = d;
      for (let h = 0; h < u.marks.length; h++)
        t.allowsMarkType(u.marks[h].type) || n.step(new rn(l, c, u.marks[h]));
      if (i && u.isText && t.whitespace != "pre") {
        let h, p = /\r?\n|\r/g, m;
        for (; h = p.exec(u.text); )
          m || (m = new ve(X.from(t.schema.text(" ", t.allowedMarks(u.marks))), 0, 0)), s.push(new kt(l + h.index, l + h.index + h[0].length, m));
      }
    }
    l = c;
  }
  if (!r.validEnd) {
    let a = r.fillBefore(X.empty, !0);
    n.replace(l, l, new ve(a, 0, 0));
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
  let { $from: r, $to: i, depth: o } = e, s = r.before(o + 1), l = i.after(o + 1), a = s, u = l, c = X.empty, d = 0;
  for (let m = o, g = !1; m > t; m--)
    g || r.index(m) > 0 ? (g = !0, c = X.from(r.node(m).copy(c)), d++) : a--;
  let h = X.empty, p = 0;
  for (let m = o, g = !1; m > t; m--)
    g || i.after(m + 1) < i.end(m) ? (g = !0, h = X.from(i.node(m).copy(h)), p++) : u++;
  n.step(new Tt(a, u, s, l, new ve(c.append(h), d, p), c.size - d, !0));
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
  let r = X.empty;
  for (let s = t.length - 1; s >= 0; s--) {
    if (r.size) {
      let l = t[s].type.contentMatch.matchFragment(r);
      if (!l || !l.validEnd)
        throw new RangeError("Wrapper type given to Transform.wrap does not form valid content of its parent wrapper");
    }
    r = X.from(t[s].type.create(t[s].attrs, r));
  }
  let i = e.start, o = e.end;
  n.step(new Tt(i, o, i, o, new ve(r, 0, 0), t.length, !0));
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
      return n.step(new Tt(d, h, d + 1, h - 1, new ve(X.from(r.create(a, null, s.marks)), 0, 0), 1, !0)), u === !0 && sa(n, s, l, o), !1;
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
  n.step(new Tt(e, e + o.nodeSize, e + 1, e + o.nodeSize - 1, new ve(X.from(s), 0, 0), 1, !0));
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
  let i = n.doc.resolve(e), o = X.empty, s = X.empty;
  for (let l = i.depth, a = i.depth - t, u = t - 1; l > a; l--, u--) {
    o = X.from(i.node(l).copy(o));
    let c = r && r[u];
    s = X.from(c ? c.type.create(c.attrs, s) : i.node(l).copy(s));
  }
  n.step(new kt(e, e, new ve(o.append(s), t, t), !0));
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
  if (n.step(new kt(u, a.map(e + t, -1), ve.empty, !0)), r === !0) {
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
function Di(n, e, t = e, r = ve.empty) {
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
    this.$from = e, this.$to = t, this.unplaced = r, this.frontier = [], this.placed = X.empty;
    for (let i = 0; i <= e.depth; i++) {
      let o = e.node(i);
      this.frontier.push({
        type: o.type,
        match: o.contentMatchAt(e.indexAfter(i))
      });
    }
    for (let i = e.depth; i > 0; i--)
      this.placed = X.from(e.node(i).copy(this.placed));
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
    let a = new ve(o, s, l);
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
          if (t == 1 && (s ? u.matchType(s.type) || (d = u.fillBefore(X.from(s), !1)) : o && a.compatibleContent(o.type)))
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
    return !i.childCount || i.firstChild.isLeaf ? !1 : (this.unplaced = new ve(e, t + 1, Math.max(r, i.size + t >= e.size - r ? t + 1 : 0)), !0);
  }
  dropNode() {
    let { content: e, openStart: t, openEnd: r } = this.unplaced, i = ji(e, t);
    if (i.childCount <= 1 && t > 0) {
      let o = e.size - t <= t + i.size;
      this.unplaced = new ve(Cr(e, t - 1, 1), t - 1, o ? t - 1 : r);
    } else
      this.unplaced = new ve(Cr(e, t, 1), t, r);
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
    m || (p = -1), this.placed = Nr(this.placed, t, X.from(c)), this.frontier[t].match = d, m && p < 0 && r && r.type == this.frontier[this.depth].type && this.frontier.length > 1 && this.closeFrontierNode();
    for (let g = 0, v = l; g < p; g++) {
      let b = v.lastChild;
      this.frontier.push({ type: b.type, match: b.contentMatchAt(b.childCount) }), v = b.content;
    }
    this.unplaced = m ? e == 0 ? ve.empty : new ve(Cr(s.content, e - 1, 1), e - 1, p < 0 ? s.openEnd : e - 1) : new ve(Cr(s.content, e, u), s.openStart, s.openEnd);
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
    i.match = i.match.matchType(e), this.placed = Nr(this.placed, this.depth, X.from(e.create(t, r))), this.frontier.push({ type: e, match: e.contentMatch });
  }
  closeFrontierNode() {
    let t = this.frontier.pop().match.fillBefore(X.empty, !0);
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
  return e > 1 && (r = r.replaceChild(0, ua(r.firstChild, e - 1, r.childCount == 1 ? t - 1 : 0))), e > 0 && (r = n.type.contentMatch.fillBefore(r).append(r), t <= 0 && (r = r.append(n.type.contentMatch.matchFragment(r).fillBefore(X.empty, !0)))), n.copy(r);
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
        let C = i.node(v - 1), T = i.index(v - 1);
        if (C.canReplaceWith(T, T, m.type, m.marks))
          return n.replace(i.before(v), b ? o.after(v) : t, new ve(da(r.content, 0, r.openStart, p), p, r.openEnd));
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
    n = s.append(o.matchFragment(s).fillBefore(X.empty, !0));
  }
  return n;
}
function Yd(n, e, t, r) {
  if (!r.isInline && e == t && n.doc.resolve(e).parent.content.size) {
    let i = jd(n.doc, e, r.type);
    i != null && (e = t = i);
  }
  n.replaceRange(e, t, new ve(X.from(r), 0, 0));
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
    return St.fromReplace(e, this.pos, this.pos + 1, new ve(X.from(i), 0, t.isLeaf ? 0 : 1));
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
  replace(e, t = e, r = ve.empty) {
    let i = Di(this.doc, e, t, r);
    return i && this.step(i), this;
  }
  /**
  Replace the given range with the given content, which may be a
  fragment, node, or array of nodes.
  */
  replaceWith(e, t, r) {
    return this.replace(e, t, new ve(X.from(r), 0, 0));
  }
  /**
  Delete the content between the given positions.
  */
  delete(e, t) {
    return this.replace(e, t, ve.empty);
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
  replace(e, t = ve.empty) {
    let r = t.content.lastChild, i = null;
    for (let l = 0; l < t.openEnd; l++)
      i = r, r = r.lastChild;
    let o = e.steps.length, s = this.ranges;
    for (let l = 0; l < s.length; l++) {
      let { $from: a, $to: u } = s[l], c = e.mapping.slice(o);
      e.replaceRange(c.map(a.pos), c.map(u.pos), l ? ve.empty : t), l == 0 && ws(e, o, (r ? r.isInline : i && i.isTextblock) ? -1 : 1);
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
  replace(e, t = ve.empty) {
    if (super.replace(e, t), t == ve.empty) {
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
    return new ve(X.from(this.node), 0, 0);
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
  replace(e, t = ve.empty) {
    if (t == ve.empty) {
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
      let l = Di(n.doc, r.before(s), r.after(s), ve.empty);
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
  let u = Di(n.doc, o, a, ve.empty);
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
    let s = Di(n.doc, r.before(), r.after(), ve.empty);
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
      let p = e.pos + o.nodeSize, m = X.empty;
      for (let b = s.length - 1; b >= 0; b--)
        m = X.from(s[b].create(null, m));
      m = X.from(i.copy(m));
      let g = n.tr.step(new Tt(e.pos - 1, p, e.pos, p, new ve(m, 1, 0), s.length, !0)), v = g.doc.resolve(p + 2 * s.length);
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
        let b = X.empty;
        for (let T = m.length - 1; T >= 0; T--)
          b = X.from(m[T].copy(b));
        let C = n.tr.step(new Tt(e.pos - m.length, e.pos + o.nodeSize, e.pos + v, e.pos + o.nodeSize - v, new ve(b, m.length, 0), 0, !0));
        t(C.scrollIntoView());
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
  let o = X.empty;
  for (let c = t.length - 1; c >= 0; c--)
    o = X.from(t[c].type.create(t[c].attrs, o));
  n.step(new Tt(e.start - (r ? 2 : 0), e.end, e.start, e.end, new ve(o, 0, 0), t.length, !0));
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
  o < s && (i.step(new Tt(o - 1, s, o, s, new ve(X.from(t.create(null, r.parent.copy())), 1, 0), 1, !0)), r = new gi(i.doc.resolve(r.$from.pos), i.doc.resolve(s), r.depth));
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
  if (!u.canReplace(c + (l ? 0 : 1), c + 1, s.content.append(a ? X.empty : X.from(i))))
    return !1;
  let d = o.pos, h = d + s.nodeSize;
  return r.step(new Tt(d - (l ? 1 : 0), h + (a ? 1 : 0), d + 1, h - 1, new ve((l ? X.empty : X.from(i.copy(X.empty))).append(a ? X.empty : X.from(i.copy(X.empty))), l ? 0 : 1, a ? 0 : 1), l ? 0 : 1)), e(r.scrollIntoView()), !0;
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
      let u = a.lastChild && a.lastChild.type == l.type, c = X.from(u ? n.create() : null), d = new ve(X.from(n.create(null, X.from(l.type.create(null, c)))), u ? 3 : 1, 0), h = o.start, p = o.end;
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
    if (Array.isArray(n) && n.length > 0) return X.fromArray(n.map((s) => e.nodeFromJSON(s)));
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
      g = X.from(m);
      const v = r.doc.resolve(c), b = v.node(), C = v.parentOffset === 0, T = b.isText || b.isTextblock, w = b.content.size > 0;
      C && T && w && p && (c = Math.max(0, c - 1)), r.replaceWith(c, d, m);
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
      const v = Math.max(h, g), b = Math.min(p, g + m.nodeSize), C = b - v;
      s += C, l.push(...m.marks.map((T) => ({
        mark: T,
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
      let b = X.empty;
      const C = l.index(-1) ? 1 : l.index(-2) ? 2 : 3;
      for (let j = l.depth - C; j >= l.depth - 3; j -= 1) b = X.from(l.node(j).copy(b));
      const T = l.indexAfter(-1) < l.node(-2).childCount ? 1 : l.indexAfter(-2) < l.node(-3).childCount ? 2 : 3, w = {
        ...ii(d, l.node().type.name, l.node().attrs),
        ...e
      }, A = ((h = s.contentMatch.defaultType) === null || h === void 0 ? void 0 : h.createAndFill(w)) || void 0;
      b = b.append(X.from(s.createAndFill(null, A) || void 0));
      const N = l.before(l.depth - (C - 1));
      t.replace(N, l.after(-T), new ve(b, 4 - C, 0));
      let L = -1;
      t.doc.nodesBetween(N, t.doc.content.size, (j, x) => {
        if (L > -1) return !1;
        j.isTextblock && j.content.size === 0 && (L = x + 1);
      }), L > -1 && t.setSelection(Gt.near(t.doc.resolve(L))), t.scrollIntoView();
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
    const { selection: b, storedMarks: C } = r, { splittableMarks: T } = o.extensionManager, w = C || b.$to.parentOffset && b.$from.marks();
    if (t.split(l.pos, 2, v).scrollIntoView(), !w || !i) return !0;
    const A = w.filter((N) => T.includes(N.type.name));
    t.ensureMarks(A);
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
  const { extensions: d, splittableMarks: h } = i.extensionManager, p = Dt(n, s.schema), m = Dt(e, s.schema), { selection: g, storedMarks: v } = s, { $from: b, $to: C } = g, T = b.blockRange(C), w = v || g.$to.parentOffset && g.$from.marks();
  if (!T) return !1;
  const A = zo((G) => Vi(G.type.name, d))(g), N = g.from === 0 && g.to === s.doc.content.size, L = s.doc.content.content, j = L.length === 1 ? L[0] : null, x = N && j && Vi(j.type.name, d) ? {
    node: j,
    pos: 0
  } : null, H = A ?? x, O = !!A && T.depth >= 1 && T.depth - A.depth <= 1, V = !!x;
  if ((O || V) && H) {
    if (H.node.type === p)
      return N && V ? a().command(({ tr: G, dispatch: Y }) => {
        const re = Ph(G);
        return re ? (G.setSelection(re), Y && Y(G), !0) : !1;
      }).liftListItem(m).run() : u.liftListItem(m);
    if (Vi(H.node.type.name, d) && p.validContent(H.node.content)) return a().command(() => (o.setNodeMarkup(H.pos, p), !0)).command(() => Ji(o, p)).command(() => Yi(o, p)).run();
  }
  return !t || !w || !l ? a().command(() => c().wrapInList(p, r) ? !0 : u.clearNodes()).wrapInList(p, r).command(() => Ji(o, p)).command(() => Yi(o, p)).run() : a().command(() => {
    const G = c().wrapInList(p, r), Y = w.filter((re) => h.includes(re.type.name));
    return o.ensureMarks(Y), G ? !0 : u.clearNodes();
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
      })), s && v.marks.length && v.marks.forEach((C) => {
        if (s === C.type && (a = !0, i)) {
          const T = Math.max(b, c), w = Math.min(b + v.nodeSize, d);
          t.addMark(T, w, s.create({
            ...C.attrs,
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
          const m = u.slice(d).map(c.from, -1), g = u.slice(d).map(c.to), v = u.invert().map(m, -1), b = u.invert().map(g), C = m > 0 ? (h = a.doc.nodeAt(m - 1)) === null || h === void 0 ? void 0 : h.marks.some((w) => w.eq(c.mark)) : !1, T = (p = a.doc.nodeAt(g)) === null || p === void 0 ? void 0 : p.marks.some((w) => w.eq(c.mark));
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
            partial: !!(T || C),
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
  return /* @__PURE__ */ M(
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
  const C = S(u);
  C.current = u;
  const T = S(c);
  T.current = c;
  const w = S(d);
  w.current = d;
  const A = S(h);
  A.current = h;
  const N = S(null), L = S(null), j = S(e);
  j.current = e;
  const x = S(r);
  x.current = r;
  const H = S(l);
  H.current = l;
  const O = S(null), V = (I) => {
    var k;
    const F = I.getAttributes("textStyle"), fe = I.getAttributes("reportTextStyle"), { from: E, to: J, empty: pe } = I.state.selection;
    let Ae = !1, U = !1, Te = !1;
    if (!pe) {
      const Q = /* @__PURE__ */ new Set(), q = /* @__PURE__ */ new Set(), be = /* @__PURE__ */ new Set();
      I.state.doc.nodesBetween(E, J, (Ne) => {
        if (!Ne.isText) return;
        const Ee = Ne.marks.find((Me) => Me.type.name === "textStyle");
        Q.add((Ee == null ? void 0 : Ee.attrs.fontFamily) || ""), q.add((Ee == null ? void 0 : Ee.attrs.fontSize) || "");
        const ge = Ne.marks.find((Me) => Me.type.name === "reportTextStyle");
        be.add((ge == null ? void 0 : ge.attrs.styleId) || "");
      }), Ae = Q.size > 1, U = q.size > 1, Te = be.size > 1;
    }
    const ue = {
      bold: I.isActive("bold"),
      italic: I.isActive("italic"),
      underline: I.isActive("underline"),
      strike: I.isActive("strike"),
      link: I.isActive("link"),
      color: F.color || "",
      fontFamily: F.fontFamily || "",
      fontSize: F.fontSize || "",
      textStyle: fe.styleId || "",
      hasSelection: !pe,
      fontFamilyMixed: Ae,
      fontSizeMixed: U,
      textStyleMixed: Te
    }, te = O.current;
    te && te.bold === ue.bold && te.italic === ue.italic && te.underline === ue.underline && te.strike === ue.strike && te.link === ue.link && te.color === ue.color && te.fontFamily === ue.fontFamily && te.fontSize === ue.fontSize && te.textStyle === ue.textStyle && te.hasSelection === ue.hasSelection && te.fontFamilyMixed === ue.fontFamilyMixed && te.fontSizeMixed === ue.fontSizeMixed && te.textStyleMixed === ue.textStyleMixed || (O.current = ue, (k = H.current) == null || k.call(H, ue));
  }, G = (I) => {
    var pe;
    const F = I.state.selection;
    let fe = null;
    F instanceof lr && F.node.type.name === "token" ? (fe = { key: F.node.attrs.field ?? "", pos: F.from }, N.current = F.from) : N.current != null && (N.current = I.state.tr.mapping.map(N.current));
    const E = L.current, J = E && fe && E.key === fe.key && E.pos === fe.pos;
    !E && !fe || J || (L.current = fe, (pe = A.current) == null || pe.call(A, fe));
  }, Y = (I) => {
    const F = rp(ip(I));
    return /^(<p[^>]*>(?:<br\s*\/?>)?<\/p>)+$/.test(F) ? "" : F;
  }, re = it.useMemo(() => {
    const I = {
      char: "@",
      // Any prefix — `@` fires mid-word too (emails aren't a concern in the
      // film-schedule text blocks); a space-only prefix made the popup feel
      // dead when typing after a letter.
      allowedPrefixes: null,
      items: ({ query: E }) => {
        var J;
        return ((J = C.current) == null ? void 0 : J.call(C, E)) ?? [];
      },
      command: ({ editor: E, range: J, props: pe }) => {
        E.chain().focus().insertContentAt(J, { type: "token", attrs: { field: pe.field } }).run();
      },
      render: Is
    }, F = lp.configure({
      resolve: b.current ?? null,
      suggestion: I,
      onTokenClick: (E, J, pe) => {
        var Ae;
        N.current = pe, (Ae = w.current) == null || Ae.call(w, E, J, pe);
      }
    }), fe = Qt.create({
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
            shouldShow: ({ editor: E, range: J }) => Va(E, J.from) != null,
            items: ({ editor: E, query: J }) => {
              var Ae;
              const pe = pp(E);
              return pe ? ((Ae = T.current) == null ? void 0 : Ae.call(T, pe.chipKey, J)) ?? [] : [];
            },
            command: ({ editor: E, range: J, props: pe }) => {
              E.chain().focus().insertContentAt(J, { type: "token", attrs: { field: pe.field } }).run();
            },
            render: Is
          })
        ];
      }
    });
    return [F, fe];
  }, []), ae = it.useMemo(() => {
    if (!(!o && !s))
      return {
        role: "textbox",
        "aria-multiline": "true",
        ...s ? { "aria-labelledby": s } : { "aria-label": o ?? "" }
      };
  }, [o, s]), ce = it.useMemo(
    () => ae ? { attributes: ae } : void 0,
    [ae]
  ), $ = xc({
    immediatelyRender: !1,
    /* TipTap owns the editable node; `editorProps.attributes` is its supported
       hook for ARIA. An unnamed rich-text region is announced as a bare
       "textbox" — consumers pass the block's name ("Notes", "Call sheet
       prose"). */
    ...ce ? { editorProps: ce } : {},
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
    onUpdate: ({ editor: I }) => {
      j.current(Y(I.getHTML()));
    },
    // Every transaction — including storedMarks-only toggles with a collapsed
    // caret, which never reach `update` (doc unchanged) yet DO change what
    // the next keystroke applies. reportState skips unchanged values.
    onTransaction: ({ editor: I }) => {
      V(I), G(I);
    }
  });
  return me(() => {
    if (!$ || $.isFocused) return;
    Y($.getHTML()) !== n && (O.current = null, $.commands.setContent(Rs(n || ""), { emitUpdate: !1 }), V($));
  }, [n, $]), me(() => {
    $ && $.setEditable(!r);
  }, [r, $]), me(() => {
    $ && (O.current = null, V($), G($));
  }, [$]), qs(p, () => ({
    exec: (I, F, fe) => {
      if (!$ || x.current) return;
      const E = $.chain(), J = (fe == null ? void 0 : fe.focus) === !1 ? E : E.focus();
      switch (I) {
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
          F && J.setColor(F).run();
          break;
        case "unsetColor":
          J.unsetColor().run();
          break;
        case "fontFamily":
          F && J.setFontFamily(F).run();
          break;
        case "unsetFontFamily":
          J.unsetFontFamily().run();
          break;
        case "fontSize":
          F && J.setFontSize(F).run();
          break;
        case "unsetFontSize":
          J.unsetFontSize().run();
          break;
        // Linked named style: mark the run with the consumer's style id. Direct
        // font family/size on the range is cleared so the linked style's
        // typography takes effect (the object-level precedent); bold/italic
        // marks stay — direct character formatting still wins (Word).
        case "textStyle":
          F && J.setMark("reportTextStyle", { styleId: F }).unsetFontFamily().unsetFontSize().run();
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
          F && J.extendMarkRange("link").setLink({ href: F }).run();
          break;
        case "unlink":
          J.extendMarkRange("link").unsetLink().run();
          break;
      }
    },
    focus: (I) => $ == null ? void 0 : $.commands.focus(I),
    insertToken: (I) => {
      !$ || x.current || $.chain().focus().insertContent({ type: "token", attrs: { field: I } }).run();
    },
    replaceToken: (I) => {
      if (!$ || x.current) return;
      const F = N.current;
      F != null && $.commands.command(({ tr: fe }) => {
        const E = fe.doc.nodeAt(F);
        if (!E || E.type.name !== "token") return !1;
        fe.setNodeMarkup(F, void 0, { field: I });
        const J = fe.doc.resolve(F);
        return J.nodeAfter && J.nodeAfter.type.name === "token" && fe.setSelection(new lr(J)), !0;
      });
    },
    holdSelectionHighlight: (I) => {
      !$ || $.isDestroyed || $.view.dispatch($.state.tr.setMeta(oi, { held: I }));
    }
  }), [$]), /* @__PURE__ */ f("div", { "data-mode": g, "data-accent": v, className: "contents", children: /* @__PURE__ */ f(wc, { editor: $, className: `richtext-editor ${i || ""}` }) });
});
mp.displayName = "RichTextEditor";
const gp = ["Helvetica", "Arial", "Times New Roman", "Georgia", "Courier New"], yp = ["#b91c1c", "#b45309", "#15803d", "#1d4ed8", "#7c3aed", "#6b7280"], $s = ({ className: n = "w-3 h-3" }) => /* @__PURE__ */ f("span", { className: `${n} rounded-full border border-[color:var(--ui-input-border)] relative inline-flex items-center justify-center shrink-0`, children: /* @__PURE__ */ f("span", { className: "absolute left-0 right-0 top-1/2 h-px bg-[var(--ui-text-muted)] -rotate-45" }) }), bp = ({ value: n, disabled: e, onChange: t, mixed: r }) => {
  const [i, o] = ne(!1), s = Ht();
  s == null || s.mode;
  const l = Mi(s);
  return /* @__PURE__ */ f(
    _r,
    {
      open: i,
      onOpenChange: o,
      theme: l,
      width: "w-44",
      trigger: /* @__PURE__ */ M("button", { type: "button", disabled: e, className: `${nd} w-28 justify-between`, children: [
        r ? /* @__PURE__ */ f("span", { className: "truncate italic text-[color:var(--ui-text-faint)]", children: "Mixed" }) : /* @__PURE__ */ f("span", { className: "truncate", style: { fontFamily: n || "Helvetica" }, children: n || "Helvetica" }),
        /* @__PURE__ */ f(cn, { className: "w-3 h-3 text-[color:var(--ui-text-faint)] shrink-0" })
      ] }),
      children: gp.map((a) => /* @__PURE__ */ f(Zn, { onClick: () => {
        t(a), o(!1);
      }, icon: !r && a === n ? /* @__PURE__ */ f(An, { className: "w-3.5 h-3.5" }) : void 0, children: /* @__PURE__ */ f("span", { style: { fontFamily: a }, children: a }) }, a))
    }
  );
}, vp = ({ editorRef: n, disabled: e, active: t }) => {
  const [r, i] = ne(!1), o = Ri(), s = Ht(), l = (s == null ? void 0 : s.mode) ?? "dark", a = Mi(s), [u, c] = ne(""), d = () => {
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
      children: /* @__PURE__ */ M("div", { className: "p-2 flex flex-col gap-2", children: [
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
        /* @__PURE__ */ M("div", { className: "flex items-center gap-2", children: [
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
  const [u, c] = ne(!1), d = (T, w) => {
    var A;
    return (A = n.current) == null ? void 0 : A.exec(T, w);
  }, h = Ri(), p = Ht(), m = (p == null ? void 0 : p.mode) ?? "dark", g = Mi(p), v = (T) => !!(r != null && r[T]), b = "flex items-center gap-1 shrink-0", C = a ? /* @__PURE__ */ f("div", { className: zl }) : null;
  return /* @__PURE__ */ M("div", { className: `flex flex-wrap items-center ${a ? "gap-x-1" : "gap-x-2"} gap-y-1.5`, children: [
    /* @__PURE__ */ M("div", { className: b, children: [
      /* @__PURE__ */ f(Gn, { content: (r == null ? void 0 : r.bold) || "Bold", children: /* @__PURE__ */ f(Je, { theme: m, "aria-label": "Bold", active: ((t == null ? void 0 : t.bold) ?? !1) || v("bold"), disabled: e || v("bold"), onMouseDown: (T) => T.preventDefault(), onClick: () => d("bold"), style: { ...h.toggle, padding: 0 }, className: "justify-center font-bold", children: "B" }) }),
      /* @__PURE__ */ f(Gn, { content: (r == null ? void 0 : r.italic) || "Italic", children: /* @__PURE__ */ f(Je, { theme: m, "aria-label": "Italic", active: ((t == null ? void 0 : t.italic) ?? !1) || v("italic"), disabled: e || v("italic"), onMouseDown: (T) => T.preventDefault(), onClick: () => d("italic"), style: { ...h.toggle, padding: 0 }, className: "justify-center italic", children: "I" }) }),
      /* @__PURE__ */ f(Gn, { content: "Underline", children: /* @__PURE__ */ f(Je, { theme: m, "aria-label": "Underline", active: (t == null ? void 0 : t.underline) ?? !1, disabled: e, onMouseDown: (T) => T.preventDefault(), onClick: () => d("underline"), style: { ...h.toggle, padding: 0 }, className: "justify-center", children: /* @__PURE__ */ f(oc, { className: "w-3 h-3" }) }) }),
      /* @__PURE__ */ f(Gn, { content: "Strikethrough", children: /* @__PURE__ */ f(Je, { theme: m, "aria-label": "Strikethrough", active: (t == null ? void 0 : t.strike) ?? !1, disabled: e, onMouseDown: (T) => T.preventDefault(), onClick: () => d("strikeThrough"), style: { ...h.toggle, padding: 0 }, className: "justify-center", children: /* @__PURE__ */ f(sc, { className: "w-3 h-3" }) }) })
    ] }),
    C,
    /* @__PURE__ */ f("div", { className: b, children: /* @__PURE__ */ f(vp, { editorRef: n, disabled: e, active: (t == null ? void 0 : t.link) ?? !1 }) }),
    C,
    /* @__PURE__ */ f("div", { className: b, children: /* @__PURE__ */ f(
      _r,
      {
        open: u,
        onOpenChange: c,
        theme: g,
        width: "w-36",
        trigger: /* @__PURE__ */ M(Je, { theme: m, disabled: e, style: h.control, className: "justify-between min-w-0", title: "Text color", children: [
          t != null && t.color ? /* @__PURE__ */ f("span", { className: "w-3 h-3 rounded-full border border-[color:var(--ui-input-border)] shrink-0", style: { background: t.color } }) : /* @__PURE__ */ f($s, {}),
          /* @__PURE__ */ f(cn, { className: "w-3 h-3 text-[color:var(--ui-text-faint)]" })
        ] }),
        children: /* @__PURE__ */ M("div", { className: "grid grid-cols-4 gap-1 p-2", children: [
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
          yp.map((T) => /* @__PURE__ */ f(
            "button",
            {
              onClick: () => {
                d("foreColor", T), c(!1);
              },
              className: `w-7 h-7 rounded border border-[color:var(--ui-input-border)] hover:border-[var(--ui-input-focus-border)] transition-colors ${T === (t == null ? void 0 : t.color) ? "ring-2 ring-[var(--ui-check-ring)]" : ""}`,
              style: { background: T },
              title: T
            },
            T
          ))
        ] })
      }
    ) }),
    (o || s || l) && /* @__PURE__ */ M(ot, { children: [
      C,
      /* @__PURE__ */ M("div", { className: "flex min-w-0 flex-wrap items-center gap-1", children: [
        o && /* @__PURE__ */ f(bp, { value: o.value || "Helvetica", mixed: o.mixed, disabled: e, onChange: o.onChange }),
        /* @__PURE__ */ M("div", { className: "flex shrink-0 items-center gap-1", children: [
          s,
          l && /* @__PURE__ */ f(Gn, { content: "Clear formatting", children: /* @__PURE__ */ f(
            Je,
            {
              theme: m,
              "aria-label": "Clear formatting",
              disabled: e,
              onMouseDown: (T) => T.preventDefault(),
              onClick: () => d("clearFormatting"),
              style: { ...h.toggle, padding: 0 },
              className: "justify-center",
              children: /* @__PURE__ */ f(lc, { className: "w-3 h-3" })
            }
          ) })
        ] })
      ] })
    ] }),
    i && /* @__PURE__ */ M(ot, { children: [
      C,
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
  const [p, m] = ne(null), [g, v] = ne(!1), b = S(!1), C = S(null), T = S(null), w = S(null), A = Ze(), N = $l(), L = u === void 0;
  me(() => () => {
    var $;
    return ($ = C.current) == null ? void 0 : $.call(C);
  }, []), Qe(() => {
    const $ = w.current, I = T.current;
    !L && $ && I && (I.style.color = getComputedStyle($).color);
  }, [L, u]), me(() => {
    b.current || m(null);
  }, [n]);
  const j = n ?? r, x = p !== null ? p : n != null ? String(n) : d ? "" : String(r), H = ($) => Oo($, e, t), O = ($) => {
    const I = xp(j, $, e, t, o);
    I !== j && (b.current && m(String(I)), i(I));
  }, V = ($) => {
    if (l || s || $.pointerType !== "mouse" || $.button !== 0) return;
    const I = $.currentTarget, F = $.clientY, fe = j;
    let E = fe, J = !1;
    const pe = (U) => {
      const Te = F - U.clientY;
      if (!J) {
        if (Math.abs(Te) < Sp) return;
        J = !0, I.blur(), I.style.userSelect = "none";
      }
      const ue = kp(fe, Te, e, t, o);
      ue !== E && (E = ue, i(ue));
    }, Ae = () => {
      C.current = null, window.removeEventListener("pointermove", pe), window.removeEventListener("pointerup", Ae), window.removeEventListener("pointercancel", Ae), I.style.userSelect = "", J && I.blur();
    };
    C.current = Ae, window.addEventListener("pointermove", pe), window.addEventListener("pointerup", Ae), window.addEventListener("pointercancel", Ae);
  }, G = ($) => ({
    type: "button",
    tabIndex: -1,
    "aria-label": $ === 1 ? "Increase" : "Decrease",
    disabled: !!l || !!s || ($ === 1 ? j >= t : j <= e),
    /* Keep the input's focus (desktop) WITHOUT killing the tap: WebKit
       suppresses the click when a pointerdown's default is cancelled, so an
       iPhone/iPad stepper tap went dead. `mousedown` preserves the focus but
       does not cancel the click. */
    onMouseDown: (I) => I.preventDefault(),
    onClick: () => O($)
  }), Y = L ? K(22, 30, A) : K(16, 22, A), re = L ? K(14, 18, A) : K(11, 15, A), ae = Math.max(0, Math.ceil((24 - (Y - 2)) / 2)), ce = Math.round(K(11, 5, A));
  return /* @__PURE__ */ M(
    "span",
    {
      ref: T,
      className: `ui-number ${L ? "ui-number-box" : ""}`,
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
              ...L ? { ...N, minHeight: K(28, 36, A) } : {},
              paddingRight: Y + 2,
              cursor: l || s ? void 0 : g ? "text" : "ns-resize"
            },
            onFocus: () => {
              b.current = !0, v(!0);
            },
            onChange: ($) => {
              const I = $.target.value;
              m(I);
              const F = parseInt(I, 10);
              I !== "" && !Number.isNaN(F) && i(H(F));
            },
            onBlur: () => {
              if (b.current = !1, v(!1), p === null) return;
              const $ = parseInt(p, 10);
              Number.isNaN($) || i(H($)), m(null);
            },
            onKeyDown: ($) => {
              if ($.key === "Enter") {
                if (sn($)) return;
                $.target.blur();
              }
              $.key === "Escape" && (m(null), $.target.blur()), !s && !l && ($.key === "ArrowUp" || $.key === "ArrowDown") && ($.preventDefault(), O($.key === "ArrowUp" ? 1 : -1));
            },
            onPointerDown: V
          }
        ),
        /* @__PURE__ */ M(
          "span",
          {
            className: "ui-number-steppers",
            style: {
              width: Y,
              "--ui-number-step-hit-x": `${ae}px`,
              "--ui-number-step-overhang": `${ce}px`
            },
            children: [
              /* @__PURE__ */ f("button", { ...G(1), className: "ui-number-step", children: /* @__PURE__ */ f(cc, { style: { width: re, height: re } }) }),
              /* @__PURE__ */ f("button", { ...G(-1), className: "ui-number-step", children: /* @__PURE__ */ f(cn, { style: { width: re, height: re } }) })
            ]
          }
        )
      ]
    }
  );
}
function Xm({ title: n, icon: e, count: t, tone: r = "default", collapsed: i, onToggle: o, trailing: s, bodyClass: l, className: a = "", dataProps: u, children: c }) {
  const d = Ze(), h = En({ px: 12, py: 8, fs: 12 }, { px: 14, py: 12, fs: 14 }), p = K(14, 16, d), m = { width: p, height: p }, g = K(10, 12, d);
  return /* @__PURE__ */ M("div", { ...u, className: `ui-card ${r === "danger" ? "ui-card-danger" : ""} ${a}`, children: [
    /* @__PURE__ */ M("div", { className: "flex flex-wrap items-center gap-x-2 gap-y-1 bg-[var(--ui-card-header-bg)] text-[color:var(--ui-card-header-text)] hover:bg-[var(--ui-card-header-hover)] transition-colors", style: h, children: [
      /* @__PURE__ */ M(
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
  const d = S(null), h = S(null), [p, m] = ne(null), g = (N) => {
    d.current = N, typeof o == "function" ? o(N) : o && (o.current = N);
  };
  Qe(() => {
    if (n) return;
    const N = d.current;
    if (!N || (h.current = N.getBoundingClientRect().width, typeof ResizeObserver > "u")) return;
    const L = new ResizeObserver(() => {
      h.current = N.getBoundingClientRect().width;
    });
    return L.observe(N), () => L.disconnect();
  }, [n]), Qe(() => {
    if (!n || e !== "auto") {
      m(null);
      return;
    }
    m(h.current);
    const N = requestAnimationFrame(() => m(null));
    return () => cancelAnimationFrame(N);
  }, [n, e]);
  const [v, b] = ne(!1), [C, T] = ne(null), w = S(!1);
  Qe(() => {
    if (n) {
      w.current = !0, b(!1), T(null);
      return;
    }
    if (!w.current || e !== "auto") return;
    w.current = !1, b(!0);
    let N = 0, L = 0;
    return (() => {
      var O;
      const x = (O = d.current) == null ? void 0 : O.firstElementChild, H = (x == null ? void 0 : x.getBoundingClientRect().width) ?? 0;
      H > 0 ? (N = requestAnimationFrame(() => T(H)), L = window.setTimeout(() => {
        b(!1), T(null);
      }, At + 30)) : b(!1);
    })(), () => {
      cancelAnimationFrame(N), window.clearTimeout(L);
    };
  }, [n, e]);
  const A = n ? p ?? t : v ? C ?? t : e === "auto" ? "auto" : e;
  return /* @__PURE__ */ M(
    "div",
    {
      ...c,
      ref: g,
      className: `relative ${l ? "flex" : "inline-flex"} ${s ? "shrink-0" : ""} ${a}`,
      style: {
        ...u,
        width: l ? "100%" : A,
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
  showClear: C = !0,
  onSubmit: T,
  onCancel: w,
  cancelOnEscape: A = !1,
  cancelOnOutside: N = !1,
  className: L = "",
  "aria-label": j
}) {
  const [x, H] = ne(p), O = S(x);
  O.current = x;
  const V = S(null), G = S(null), Y = S(null), re = nl(), ae = Ze(), ce = K(9, 13, ae), $ = se((k) => {
    O.current !== k && (O.current = k, H(k), m == null || m(k));
  }, [m]), I = se((k = !1) => {
    var Q;
    $(!1), (Q = G.current) == null || Q.blur(), k && requestAnimationFrame(() => {
      var q;
      return (q = Y.current) == null ? void 0 : q.focus();
    });
  }, [$]), F = se(() => {
    const k = G.current;
    if (!k) return;
    k.focus({ preventScroll: !0 });
    const Q = k.value.length;
    k.setSelectionRange(Q, Q);
  }, []), fe = se(() => {
    O.current || gc(() => $(!0)), F();
  }, [$, F]);
  me(() => {
    p && !O.current && $(!0);
  }, [p, $]), Qe(() => {
    p && x && F();
  }, [p, x, F]), me(() => {
    var q;
    if (!x) return;
    const k = ((q = V.current) == null ? void 0 : q.ownerDocument) ?? document, Q = (be) => {
      var Ee;
      const Ne = be.target;
      Ne && ((Ee = V.current) != null && Ee.contains(Ne) || (N && (w == null || w()), I()));
    };
    return k.addEventListener("pointerdown", Q, !0), () => k.removeEventListener("pointerdown", Q, !0);
  }, [x, I, N, w]);
  const E = se((k) => {
    var q;
    if (!x) return;
    const Q = k.relatedTarget;
    Q && ((q = V.current) != null && q.contains(Q)) || (N && (w == null || w()), I());
  }, [x, I, N, w]), J = se((k) => {
    if (k.key === "Enter") {
      if (k.preventDefault(), sn(k)) return;
      T == null || T(n), I(!0);
      return;
    }
    k.key === "Escape" && (k.preventDefault(), k.stopPropagation(), A ? w == null || w() : e(""), I(!0));
  }, [e, I, A, w, T, n]), pe = r === void 0 ? /* @__PURE__ */ f(Ar, { className: "w-3.5 h-3.5" }) : r, Ae = b === void 0 ? pe : b, ue = 8 + (((v == null ? void 0 : v.length) || 0) + (C && n ? 1 : 0)) * (re.box + 2), te = (k) => /* @__PURE__ */ f(
    "span",
    {
      style: { width: re.icon, height: re.icon },
      className: "flex items-center justify-center [&>svg]:w-full [&>svg]:h-full",
      children: k
    }
  );
  return /* @__PURE__ */ f(
    Fo,
    {
      expanded: x,
      collapsedWidth: o,
      expandedWidth: s,
      rootRef: V,
      shrink: !0,
      stretch: g,
      "data-morph-search": !0,
      "data-theme": d,
      "data-expanded": x ? "true" : "false",
      className: L,
      onBlur: E,
      trigger: /* @__PURE__ */ f(
        Je,
        {
          ref: Y,
          type: "button",
          variant: l,
          size: "minimal",
          theme: d,
          icon: pe,
          collapse: a,
          iconWithLabel: u,
          revealOnHover: c,
          active: h,
          keepLabelOnActive: !0,
          onClick: fe,
          className: `${a ? "w-auto" : "w-full"} ${g ? "justify-center" : "justify-start"} ${x ? "pointer-events-none" : ""}`,
          tabIndex: x ? -1 : 0,
          "aria-expanded": x,
          "aria-label": j || t,
          "data-morph-search-trigger": !0,
          children: /* @__PURE__ */ f("span", { className: `min-w-0 ${a ? "" : "truncate"}`, children: t })
        }
      ),
      field: /* @__PURE__ */ M(ot, { children: [
        Ae && /* @__PURE__ */ f(
          "span",
          {
            className: "ui-icon absolute top-1/2 -translate-y-1/2 pointer-events-none",
            style: { left: ce, width: re.icon, height: re.icon },
            children: te(Ae)
          }
        ),
        /* @__PURE__ */ f(
          "input",
          {
            ref: G,
            value: n,
            onChange: (k) => e(k.target.value),
            onKeyDown: J,
            placeholder: i,
            "aria-label": j || i,
            tabIndex: x ? 0 : -1,
            "data-morph-search-input": !0,
            style: { paddingLeft: Ae ? ce + re.icon + 6 : 10, paddingRight: ue },
            className: `${Fn("sm")} w-full`
          }
        ),
        /* @__PURE__ */ M("span", { className: "absolute right-1 top-1/2 -translate-y-1/2 flex items-center gap-0.5", children: [
          v == null ? void 0 : v.map((k) => /* @__PURE__ */ f(
            "button",
            {
              type: "button",
              "aria-label": k.label,
              title: k.label,
              tabIndex: x ? 0 : -1,
              onMouseDown: (Q) => Q.preventDefault(),
              onClick: () => {
                k.onClick(n, { close: () => I(!0) }), k.keepOpen || I(!0);
              },
              style: { width: re.box, height: re.box },
              className: "flex items-center justify-center rounded text-zinc-400 hover:text-zinc-700",
              "data-morph-search-action": k.key,
              children: te(k.icon)
            },
            k.key
          )),
          C && n && /* @__PURE__ */ f(
            "button",
            {
              type: "button",
              "aria-label": "Clear",
              tabIndex: x ? 0 : -1,
              onClick: () => {
                var k;
                e(""), (k = G.current) == null || k.focus({ preventScroll: !0 });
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
  groupExpandMode: C = "multiple",
  browseAll: T = !1,
  selectedId: w,
  autoFocus: A = !0,
  collapsedWidth: N = 128,
  expandedWidth: L = 288,
  panelWidth: j,
  panelMinWidth: x,
  keepAllRows: H = !1,
  maxMenuHeight: O = 420,
  theme: V = "light",
  morph: G = !0,
  emptyTitle: Y,
  emptyHint: re,
  renderEmpty: ae,
  emptyActions: ce,
  leadingActions: $,
  hideLeadingOnEmpty: I = !1,
  footerActions: F,
  fieldActions: fe,
  multiple: E,
  open: J,
  onOpenChange: pe,
  hideTrigger: Ae = !1,
  anchorRef: U,
  portalTarget: Te,
  renderTrigger: ue,
  renderItem: te,
  highlightOnOpen: k = !0,
  ref: Q
}) {
  const q = u !== void 0, be = sr(), [Ne, Ee] = ne(""), ge = q ? u : Ne, Me = se((y) => {
    q || Ee(y), c == null || c(y);
  }, [q, c]), P = J !== void 0, [D, Se] = ne(!1), ie = P ? J : D, De = se((y) => {
    P || Se(y), pe == null || pe(y);
  }, [P, pe]), [Re, ke] = ne(t === "inline"), st = Ye(() => e.map((y) => y.key).join("\0"), [e]), Ke = Ye(() => new Set(st ? st.split("\0") : []), [st]), [je, et] = ne(() => b ? Ke : /* @__PURE__ */ new Set()), [Rt, _] = ne(!1), [Z, He] = ne(0), Ie = S(!1), yt = S(null), bt = S(null), We = se((y, B = "keyboard") => {
    Ie.current = B === "pointer", He(y);
  }, []), tt = S(null), It = S(null), ht = S(null), nt = S(null), Pt = S(null), Ct = S(0), zt = fo(), Ot = mr(), pt = Br(), z = ko(), ee = yu(), xe = Nl(), Fe = nl(), Et = 8 + (((fe == null ? void 0 : fe.length) || 0) + (ge ? 1 : 0)) * (Fe.box + 2), [vt, Zt] = ne({ top: 0, left: 0, maxH: 288, ready: !1 }), [$t, en] = ne(0);
  dl({
    anchorRef: U ?? tt,
    panelRef: nt,
    open: ie,
    maxHeight: O,
    anchorRectRef: Pt,
    onPosition: (y) => Zt({ top: y.top, left: y.left, maxH: y.maxH, ready: y.ready })
  }), me(() => {
    const y = (U == null ? void 0 : U.current) ?? tt.current;
    !ie || !y || en(y.getBoundingClientRect().width);
  }, [ie, Re, U]);
  const [Ft, fn] = ne(!1);
  me(() => {
    ie && fn(!0);
  }, [ie]);
  const xn = Ei({
    visible: ie,
    morph: G,
    anchor: () => {
      var y;
      return ((y = (U == null ? void 0 : U.current) ?? tt.current) == null ? void 0 : y.getBoundingClientRect()) ?? null;
    },
    ref: nt,
    cloneOnUnmount: !0,
    onClosed: () => fn(!1)
  }), wn = (ce || []).map(
    (y) => typeof y.label == "function" ? y.label(ge) : y.label
  ), _e = Ye(
    () => Mp({
      items: n,
      groups: e,
      /* show-all mode: the query only moves the highlight, every option stays
         in the list (the old I/E + D/N autocomplete contract). */
      query: H ? "" : ge,
      browseGroups: g || b || v,
      browseAll: T,
      expandedGroups: je,
      emptyActionLabels: wn
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [n, e, ge, H, g, b, v, T, je, wn.join("\0")]
  ), R = Ye(
    () => ($ || []).map((y, B) => ({
      kind: "action",
      label: typeof y.label == "function" ? y.label(ge) : y.label,
      actionIndex: B,
      source: "leading"
    })),
    [$, ge]
  ), de = Ye(
    () => (F || []).map((y, B) => ({
      kind: "action",
      label: typeof y.label == "function" ? y.label(ge) : y.label,
      actionIndex: B,
      source: "footer"
    })),
    [F, ge]
  ), ye = _e.some((y) => y.kind === "empty"), ze = R.length > 0 && !(I && ye), Ce = ze ? R.length : 0, Oe = Ye(
    () => [...ze ? R : [], ..._e, ...de],
    [ze, R, _e, de]
  ), qe = !!h || v && !ge.trim(), Be = Ye(
    () => Oe.map((y, B) => ({ row: y, index: B })).filter((y) => !(y.row.kind === "empty" || y.row.kind === "item" && y.row.hidden || y.row.kind === "group" && !qe)),
    [Oe, qe]
  ), mt = (v || b) && !ge.trim(), Jt = ie && Z >= 0 && Be.some((y) => y.index === Z) ? `${be}-opt-${Z}` : void 0, Ve = !!E, kn = Ye(
    () => n.filter((y) => y.checkable !== !1).map((y) => y.id),
    [n]
  ), jt = Ye(() => ge.trim() ? Ua(n, e, ge).hits.filter((y) => y.item.checkable !== !1).map((y) => y.item.id) : kn, [n, e, ge, kn]), Nt = Ye(() => new Set(jt), [jt]), $e = vl({
    mode: (E == null ? void 0 : E.mode) ?? "draft",
    selectedIds: (E == null ? void 0 : E.selectedIds) ?? wl,
    itemIds: kn,
    visibleIds: jt,
    max: E == null ? void 0 : E.max,
    disabledIds: E == null ? void 0 : E.disabledIds,
    indicator: E == null ? void 0 : E.indicator,
    onCommit: E == null ? void 0 : E.onCommit,
    onDraftChange: E == null ? void 0 : E.onDraftChange,
    onToggle: E == null ? void 0 : E.onToggle
  }), Wt = S($e.reset);
  Wt.current = $e.reset;
  const $n = typeof (E == null ? void 0 : E.commitLabel) == "function" ? E.commitLabel($e.count) : (E == null ? void 0 : E.commitLabel) ?? `Select ${$e.count}`, lt = se((y = !0) => {
    var B;
    De(!1), t === "expandable" && ((B = It.current) == null || B.blur(), ke(!1), y && requestAnimationFrame(() => {
      Ja(tt.current) && Ya(tt.current, ht.current);
    })), P || Me(""), We(0), et(b ? Ke : /* @__PURE__ */ new Set()), p == null || p();
  }, [t, p, Me, b, Ke, P, De]);
  me(() => {
    if (ge.trim() || !b) {
      et((y) => y.size ? /* @__PURE__ */ new Set() : y);
      return;
    }
    et((y) => y.size === Ke.size && [...Ke].every((B) => y.has(B)) ? y : Ke);
  }, [ge, b, Ke]);
  const hn = S(!1), qt = S(!1);
  Qe(() => {
    if (!ie) {
      hn.current = !1, qt.current = !1, _(!1), b || et((he) => he.size ? /* @__PURE__ */ new Set() : he);
      return;
    }
    if (hn.current || !v || ge.trim()) return;
    const y = w ? [w] : [...(E == null ? void 0 : E.selectedIds) ?? []], B = new Set(y), le = B.size ? e.filter((he) => n.some((Pe) => Pe.group === he.key && B.has(Pe.id))).map((he) => he.key) : [];
    if (le.length === 0) {
      hn.current = !0;
      return;
    }
    const oe = C === "single" ? le.slice(0, 1) : le;
    if (!oe.every((he) => je.has(he))) {
      qt.current = !0, _(!0), et(new Set(oe));
      return;
    }
    if (k && w) {
      const he = Oe.findIndex((Pe) => Pe.kind === "item" && Pe.hit.item.id === w);
      he >= 0 && We(he);
    }
    hn.current = !0;
  }, [ie, v, ge, e, n, w, E == null ? void 0 : E.selectedIds, C, je, Oe, k, We, b]);
  const pn = se((y) => {
    et((B) => {
      const le = new Set(B);
      return le.has(y) ? le.delete(y) : (C === "single" && le.clear(), le.add(y)), le;
    });
  }, [C]), tn = se(() => {
    var B;
    if (ie) {
      (B = It.current) == null || B.focus();
      return;
    }
    if (Wt.current(), t === "expandable" && !Re) {
      const le = tt.current;
      if (le) {
        const oe = le.style.transition, he = le.style.width;
        le.style.transition = "none", le.style.width = `${L}px`;
        const Pe = le.getBoundingClientRect();
        Pt.current = { left: Pe.left, top: Pe.top, width: Pe.width, height: Pe.height }, le.style.width = he, le.offsetWidth, le.style.transition = oe, window.clearTimeout(Ct.current), Ct.current = window.setTimeout(() => {
          Pt.current = null;
        }, At + 80);
      }
    }
    ke(!0), De(!0);
    const y = w ? _e.findIndex((le) => le.kind === "item" && le.hit.item.id === w) : -1;
    We(y >= 0 ? Ce + y : k ? Ce : -1);
  }, [ie, t, Re, L, Ce, _e, w, k]);
  me(() => () => {
    window.clearTimeout(Ct.current), Pt.current = null;
  }, []), me(() => {
    ie || (yt.current = null), bt.current = null;
  }, [ie, ge]), Qe(() => {
    var y;
    t !== "expandable" || !Re || !ie || !A || (y = It.current) == null || y.focus({ preventScroll: !0 });
  }, [t, Re, ie, A]);
  const br = S(lt);
  br.current = lt;
  const vr = ie && !Ae && (t === "inline" || Re);
  me(() => {
    var oe;
    if (!vr) return;
    const y = ((oe = tt.current) == null ? void 0 : oe.ownerDocument) ?? document, B = y.defaultView;
    if (!B) return;
    const le = (he) => {
      if (he.key !== "Escape" || he.defaultPrevented) return;
      const Pe = he.target, gt = y.activeElement, wt = (Bt) => {
        var xr, wr;
        return !!Bt && (((xr = tt.current) == null ? void 0 : xr.contains(Bt)) || ((wr = nt.current) == null ? void 0 : wr.contains(Bt)));
      };
      !wt(gt) && !wt(Pe) || (he.preventDefault(), he.stopImmediatePropagation(), br.current());
    };
    return B.addEventListener("keydown", le, !0), () => B.removeEventListener("keydown", le, !0);
  }, [vr]), me(() => {
    var le;
    if (!ie) return;
    const y = ((le = tt.current) == null ? void 0 : le.ownerDocument) ?? zt;
    if (!y) return;
    const B = (oe) => {
      var Pe, gt, wt, Bt;
      const he = ((Pe = oe.composedPath) == null ? void 0 : Pe.call(oe)[0]) ?? oe.target;
      !he || typeof he.nodeType != "number" || (gt = tt.current) != null && gt.contains(he) || (wt = nt.current) != null && wt.contains(he) || (Bt = U == null ? void 0 : U.current) != null && Bt.contains(he) || lt(!1);
    };
    return y.addEventListener("pointerdown", B, !0), () => y.removeEventListener("pointerdown", B, !0);
  }, [ie, lt, zt, U]);
  const nn = se((y) => {
    var B;
    if (y.kind === "item" ? yt.current = y.hit.item.id : (y.kind === "group" || y.kind === "action") && (yt.current = null), y.kind === "group") {
      if (Ve) {
        const le = (B = E == null ? void 0 : E.groupToken) == null ? void 0 : B.call(E, y.group.key);
        if (le) {
          $e.canToggle(le) && $e.toggle(le);
          return;
        }
        const oe = n.filter((he) => he.group === y.group.key && he.checkable !== !1 && Nt.has(he.id) && !$e.isDisabled(he.id)).map((he) => he.id);
        oe.length && $e.toggleGroup(oe);
        return;
      }
      h ? (h(y.group), m && lt()) : qe && pn(y.group.key);
      return;
    }
    if (y.kind === "item") {
      if (Ve) {
        if ($e.canToggle(y.hit.item.id)) {
          const le = Be.findIndex((he) => he.row === y), oe = (he) => {
            const Pe = Be[he];
            return (Pe == null ? void 0 : Pe.row.kind) === "item" ? Pe.row.hit.item.id : null;
          };
          bt.current = le < 0 ? null : { up: oe(le - 1), down: oe(le + 1) }, $e.toggle(y.hit.item.id), We(-1, "keyboard");
        }
        return;
      }
      d(y.hit.item), m && lt();
      return;
    }
    if (y.kind === "action") {
      const le = y.source === "leading" ? $ : y.source === "footer" ? F : ce, oe = le == null ? void 0 : le[y.actionIndex];
      oe && oe.onClick(ge), m && lt();
    }
  }, [lt, m, ce, F, qe, n, $, E, Ve, Be, d, h, ge, $e, We, pn, Nt]), W = (y) => {
    if (Be.length === 0) return;
    const B = bt.current, le = y === 1 ? B == null ? void 0 : B.down : B == null ? void 0 : B.up;
    if (le != null) {
      const gt = Be.find(
        (wt) => wt.row.kind === "item" && wt.row.hit.item.id === le
      );
      if (gt) {
        bt.current = null, We(gt.index);
        return;
      }
    }
    let oe = Z;
    if (oe < 0 && yt.current) {
      const gt = Be.find(
        (wt) => wt.row.kind === "item" && wt.row.hit.item.id === yt.current
      );
      gt && (oe = gt.index);
    }
    const he = Be.findIndex((gt) => gt.index === oe), Pe = he < 0 ? 0 : (he + y + Be.length) % Be.length;
    We(Be[Pe].index);
  };
  qs(Q, () => ({
    moveHighlight: W,
    activateHighlighted: () => {
      if (Ie.current) return !1;
      const y = Z >= 0 ? Oe[Z] : void 0;
      return y ? (nn(y), We(-1, "keyboard"), !0) : !1;
    },
    close: lt,
    selectAll: () => {
      Ve && $e.setAll(!0);
    },
    setSelection: (y) => {
      $e.reset(y);
    }
  }), [Oe, Z, nn, lt, Ve, $e]);
  const we = (y) => {
    if (Ve && (y.metaKey || y.ctrlKey) && y.key.toLowerCase() === "a") {
      y.preventDefault(), y.stopPropagation(), $e.setAll(!0);
      return;
    }
    if (y.key === "ArrowDown")
      y.preventDefault(), ie ? W(1) : tn();
    else if (y.key === "ArrowUp")
      y.preventDefault(), W(-1);
    else if ((y.key === "ArrowRight" || y.key === "ArrowLeft") && v && ie && !ge.trim()) {
      const B = Oe[Z];
      if ((B == null ? void 0 : B.kind) === "group") {
        const le = je.has(B.group.key);
        (y.key === "ArrowRight" || le) && (y.preventDefault(), pn(B.group.key));
      } else if ((B == null ? void 0 : B.kind) === "item" && y.key === "ArrowLeft" && B.hit.item.group) {
        y.preventDefault();
        const le = B.hit.item.group;
        je.has(le) && pn(le);
        const oe = Oe.findIndex((he) => he.kind === "group" && he.group.key === le);
        oe >= 0 && We(oe);
      }
    } else if (y.key === "Enter") {
      if (y.preventDefault(), sn(y)) return;
      const B = Oe[Z] ?? Oe[0];
      B && nn(B);
    } else y.key === "Escape" && (y.preventDefault(), lt());
  }, Le = (y) => {
    t === "expandable" && !Re || (Me(y), ie || De(!0));
  };
  me(() => {
    if (H) {
      const B = ge.trim().toLowerCase();
      if (!B) {
        const oe = w ? _e.findIndex((he) => he.kind === "item" && he.hit.item.id === w) : -1;
        We(oe >= 0 ? Ce + oe : -1);
        return;
      }
      const le = _e.findIndex((oe) => oe.kind === "item" && oe.hit.item.label.toLowerCase().includes(B));
      We(le >= 0 ? Ce + le : -1);
      return;
    }
    if (P) {
      const B = ge.trim().toLowerCase();
      if (!!B && n.some((oe) => oe.id.toLowerCase() === B || oe.label.toLowerCase() === B)) {
        We(-1);
        return;
      }
      if (!Ve) {
        const oe = _e.findIndex((he) => he.kind === "item" && he.hit.item.tone !== "create");
        if (oe >= 0) {
          We(Ce + oe);
          return;
        }
      }
    }
    const y = _e.findIndex((B) => B.kind === "item");
    We(y >= 0 ? Ce + y : Ce);
  }, [ge]), me(() => {
    if (!ie || ge.trim()) return;
    const y = w ? _e.findIndex((B) => B.kind === "item" && B.hit.item.id === w) : -1;
    We(y >= 0 ? Ce + y : k ? Ce : -1);
  }, [ie]), Qe(() => {
    ie && Wt.current();
  }, [ie]);
  const xt = (y) => /* @__PURE__ */ M("span", { className: "absolute right-1 top-1/2 -translate-y-1/2 flex items-center gap-0.5", children: [
    fe == null ? void 0 : fe.map((B) => /* @__PURE__ */ f(
      "button",
      {
        type: "button",
        "aria-label": B.label,
        title: B.label,
        tabIndex: Re ? 0 : -1,
        onMouseDown: (le) => le.preventDefault(),
        onClick: () => {
          B.onClick(ge, { close: lt }), B.keepOpen || lt();
        },
        style: { width: Fe.box, height: Fe.box },
        className: "flex items-center justify-center rounded text-zinc-400 hover:text-zinc-700",
        "data-search-field-action": B.key,
        children: /* @__PURE__ */ f(
          "span",
          {
            style: { width: Fe.icon, height: Fe.icon },
            className: "flex items-center justify-center [&>svg]:w-full [&>svg]:h-full",
            children: B.icon
          }
        )
      },
      B.key
    )),
    ge && /* @__PURE__ */ f(
      "button",
      {
        type: "button",
        "aria-label": "Clear search",
        tabIndex: Re ? 0 : -1,
        onMouseDown: (B) => B.preventDefault(),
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
  ) : null, Qa = /* @__PURE__ */ M("div", { className: "relative w-full", children: [
    Dn,
    /* @__PURE__ */ f(
      "input",
      {
        ref: It,
        value: ge,
        "data-search-input": !0,
        role: "combobox",
        "aria-expanded": ie,
        "aria-controls": `${be}-panel`,
        "aria-activedescendant": Jt,
        "aria-autocomplete": "list",
        onChange: (y) => Le(y.target.value),
        onFocus: () => {
          g && tn();
        },
        onClick: () => {
          g && tn();
        },
        onKeyDown: we,
        placeholder: a,
        style: { paddingRight: Et },
        className: `${Fn("sm")} w-full ${Dn ? "pl-8" : ""}`
      }
    ),
    xt(() => {
      Me(""), ie || tn();
    })
  ] }), Za = /* @__PURE__ */ M("div", { className: "absolute inset-0", children: [
    Dn,
    /* @__PURE__ */ f(
      "input",
      {
        ref: It,
        value: ge,
        "data-search-input": !0,
        role: "combobox",
        "aria-expanded": ie,
        "aria-controls": `${be}-panel`,
        "aria-activedescendant": Jt,
        "aria-autocomplete": "list",
        onChange: (y) => Le(y.target.value),
        onFocus: () => {
          g && Re && tn();
        },
        onClick: () => {
          g && Re && tn();
        },
        onKeyDown: we,
        placeholder: a,
        tabIndex: Re ? 0 : -1,
        style: { paddingRight: Et },
        className: `${Fn("sm")} h-full w-full ${Dn ? "pl-8" : ""}`
      }
    ),
    xt(() => {
      Me(""), !ie && Re && tn();
    })
  ] });
  me(() => {
    if (!ie || Ie.current) return;
    const y = nt.current;
    bn(
      y == null ? void 0 : y.querySelector(`[data-search-row="${Z}"]`),
      "nearest",
      (y == null ? void 0 : y.querySelector("[data-search-scroller]")) ?? null
    );
  }, [ie, Z]);
  const zi = S(_e);
  zi.current = _e;
  const _o = S(w);
  _o.current = w;
  const Ko = S(E == null ? void 0 : E.selectedIds);
  Ko.current = E == null ? void 0 : E.selectedIds, Qe(() => {
    if (!ie || !qt.current || !Rt) return;
    const y = nt.current;
    if (!y) return;
    const B = w ? [w] : [...(E == null ? void 0 : E.selectedIds) ?? []];
    if (!B.length) {
      qt.current = !1;
      return;
    }
    const le = new Set(B), oe = _e.findIndex((Pe) => Pe.kind === "item" && le.has(Pe.hit.item.id));
    if (oe < 0) {
      qt.current = !1;
      return;
    }
    const he = y.querySelector(`[data-search-row="${Ce + oe}"]`);
    he && (bn(he, "center", y.querySelector("[data-search-scroller]") ?? null), qt.current = !1);
  }, [ie, je, _e, w, E == null ? void 0 : E.selectedIds, Rt, Ce]), Qe(() => {
    Rt && _(!1);
  }, [Rt]);
  const jo = bl({
    open: ie,
    block: "center",
    ready: vt.ready,
    scroller: () => {
      var y;
      return ((y = nt.current) == null ? void 0 : y.querySelector("[data-search-scroller]")) ?? null;
    },
    row: () => {
      var le;
      let y = -1;
      const B = _o.current;
      if (B)
        y = zi.current.findIndex((oe) => oe.kind === "item" && oe.hit.item.id === B);
      else {
        const oe = Ko.current;
        if (oe && oe.length) {
          const he = new Set(oe);
          y = zi.current.findIndex((Pe) => Pe.kind === "item" && he.has(Pe.hit.item.id));
        }
      }
      return y < 0 ? null : ((le = nt.current) == null ? void 0 : le.querySelector(`[data-search-row="${y}"]`)) ?? null;
    }
  }), Oi = (y, B, le = !1) => {
    const oe = Z === B, he = !Ve && w !== void 0 && y.hit.item.id === w, Pe = Ve ? $e.isSelected(y.hit.item.id) : he, gt = !!y.hit.item.disabled || Ve && !$e.canToggle(y.hit.item.id), wt = y.hit.item.tone === "create" ? V === "light" ? { background: oe ? "#d1fae5" : "#ecfdf5", color: oe ? "#065f46" : "#047857" } : { background: oe ? "rgba(6, 95, 70, 0.7)" : "rgba(6, 78, 59, 0.4)", color: oe ? "#d1fae5" : "#6ee7b7" } : void 0;
    return /* @__PURE__ */ M(
      "button",
      {
        type: "button",
        role: "option",
        id: `${be}-opt-${B}`,
        "aria-selected": Pe,
        tabIndex: -1,
        "data-search-item": y.hit.item.id,
        "data-search-row": B,
        "data-search-create": y.hit.item.tone === "create" ? "" : void 0,
        onMouseDown: (Bt) => Bt.preventDefault(),
        onMouseEnter: () => We(B, "pointer"),
        onClick: () => nn(y),
        style: { ...z, ...le ? ee : null, ...y.hit.item.rowStyle, ...wt },
        className: `w-full text-left rounded flex items-center gap-2 outline-none cursor-pointer select-none ${pt.itemDefault} ${y.hit.item.rowClassName ?? ""} ${he ? "ui-item-selected" : ""} ${oe ? "ui-item-highlighted" : ""} ${gt ? "opacity-30 pointer-events-none" : ""}`,
        children: [
          Ve && y.hit.item.checkable !== !1 && /* @__PURE__ */ f(fi, { checked: Pe, disabled: gt, indicator: E == null ? void 0 : E.indicator }),
          te ? /* @__PURE__ */ f("span", { className: "flex min-w-0 flex-1 items-center gap-2", children: te(y.hit.item, { checked: Pe, disabled: gt }) }) : /* @__PURE__ */ M(ot, { children: [
            y.hit.item.icon && /* @__PURE__ */ f("span", { className: `${pt.icon} shrink-0`, children: y.hit.item.icon }),
            /* @__PURE__ */ f("span", { className: "flex-1 truncate", children: y.hit.item.label }),
            (y.hit.detail || y.hit.item.detail) && /* @__PURE__ */ f("span", { className: "shrink-0 max-w-[55%] truncate text-[10px] text-zinc-400", children: y.hit.detail || y.hit.item.detail }),
            he && /* @__PURE__ */ f(An, { className: "ui-icon w-3.5 h-3.5 shrink-0", "aria-hidden": !0 })
          ] })
        ]
      },
      `item:${y.hit.item.id}`
    );
  }, ec = (y, B) => {
    var Vo;
    const le = je.has(y.group.key), oe = v && !ge.trim(), he = qe, Pe = he && Z === B, gt = Ve ? n.filter((ut) => ut.group === y.group.key && Nt.has(ut.id) && ut.checkable !== !1) : [], wt = gt.filter((ut) => !$e.isDisabled(ut.id)).map((ut) => ut.id), Bt = Ve ? (Vo = E == null ? void 0 : E.groupToken) == null ? void 0 : Vo.call(E, y.group.key) : void 0, xr = !!Bt && $e.isSelected(Bt), wr = xr ? "all" : wt.length > 0 ? $e.groupState(wt) : "none", nc = xr ? gt.length : gt.reduce((ut, rc) => ut + ($e.isSelected(rc.id) ? 1 : 0), 0), Wo = Ve && /* @__PURE__ */ f(
      "button",
      {
        type: "button",
        tabIndex: -1,
        "aria-label": `Select all ${y.group.label}`,
        onMouseDown: (ut) => ut.preventDefault(),
        onClick: (ut) => {
          ut.stopPropagation(), Bt ? $e.toggle(Bt) : wt.length && $e.toggleGroup(wt);
        },
        className: `shrink-0 flex items-center justify-center rounded ${Bt || wt.length ? "cursor-pointer" : "cursor-not-allowed"}`,
        children: /* @__PURE__ */ f(
          fi,
          {
            checked: wr === "all",
            indeterminate: wr === "some",
            disabled: !Bt && wt.length === 0,
            indicator: E == null ? void 0 : E.indicator
          }
        )
      }
    ), qo = Ve ? /* @__PURE__ */ M("span", { className: `shrink-0 tabular-nums text-[10px] ${he ? "text-[color:var(--ui-text-faint)]" : "opacity-70"}`, children: [
      nc,
      "/",
      gt.length
    ] }) : y.group.count !== void 0 && /* @__PURE__ */ f("span", { className: `shrink-0 tabular-nums ${he ? "text-[10px] text-[color:var(--ui-text-faint)]" : "opacity-70"}`, children: y.group.count });
    return he ? /* @__PURE__ */ M(
      "div",
      {
        role: "option",
        id: `${be}-opt-${B}`,
        "aria-selected": !1,
        "aria-expanded": oe ? le : void 0,
        "data-search-group": y.group.key,
        onMouseDown: (ut) => ut.preventDefault(),
        onMouseEnter: () => We(B, "pointer"),
        onClick: () => {
          oe && pn(y.group.key);
        },
        style: z,
        className: `w-full rounded flex items-center gap-1 outline-none select-none font-medium ${pt.itemDefault} ${Pe ? "ui-item-highlighted" : ""}`,
        children: [
          Wo,
          /* @__PURE__ */ M(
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
          oe && /* @__PURE__ */ f(
            "button",
            {
              type: "button",
              tabIndex: -1,
              "aria-label": `${le ? "Collapse" : "Expand"} ${y.group.label}`,
              "aria-expanded": le,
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
                  className: `transition-transform duration-200 ${le ? "rotate-180" : ""}`
                }
              )
            }
          )
        ]
      },
      `group:${y.group.key}`
    ) : /* @__PURE__ */ M(
      "div",
      {
        role: "presentation",
        "data-search-group": y.group.key,
        "data-search-row": B,
        style: xe,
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
  }, Fi = (y, B) => {
    var he;
    const le = Z === B, oe = y.source === "leading" ? $ : y.source === "footer" ? F : ce;
    return /* @__PURE__ */ M(
      "button",
      {
        type: "button",
        role: "option",
        id: `${be}-opt-${B}`,
        "aria-selected": !1,
        tabIndex: -1,
        "data-search-action": y.source || "empty",
        "data-search-row": B,
        onMouseDown: (Pe) => Pe.preventDefault(),
        onMouseEnter: () => We(B, "pointer"),
        onClick: () => nn(y),
        style: z,
        className: `w-full text-left rounded flex items-center gap-2 outline-none cursor-pointer select-none ${pt.itemDefault} ${le ? "ui-item-highlighted" : ""}`,
        children: [
          /* @__PURE__ */ f("span", { className: `${pt.icon} shrink-0`, children: ((he = oe == null ? void 0 : oe[y.actionIndex]) == null ? void 0 : he.icon) || /* @__PURE__ */ f(Ci, { className: "w-3.5 h-3.5" }) }),
          /* @__PURE__ */ f("span", { className: "flex-1 truncate", children: y.label })
        ]
      },
      `${y.source || "empty"}:${y.actionIndex}`
    );
  }, tc = () => /* @__PURE__ */ f("div", { className: "px-3 py-3 text-center", "data-search-empty": !0, children: ae ? ae({ query: ge, close: lt }) : /* @__PURE__ */ M(ot, { children: [
    /* @__PURE__ */ f("div", { className: "mx-auto mb-1.5 flex h-7 w-7 items-center justify-center rounded-full bg-zinc-100 text-zinc-400", children: /* @__PURE__ */ f(Ar, { className: "w-3.5 h-3.5" }) }),
    /* @__PURE__ */ f("div", { className: "text-xs font-medium text-zinc-500", children: Y || `No matches for “${ge.trim()}”` }),
    /* @__PURE__ */ f("div", { className: "mt-0.5 text-[10px] text-zinc-400", children: re || "Try a name, phone number, board ID or category." })
  ] }) }, "__empty"), jr = [];
  for (let y = 0; y < _e.length; y++) {
    const B = _e[y];
    if (B.kind === "group") {
      const le = [];
      let oe = y + 1;
      for (; oe < _e.length && _e[oe].kind === "item" && _e[oe].hit.item.group === B.group.key; )
        le.push({ row: _e[oe], index: oe }), oe++;
      jr.push({ group: B, index: y, items: le }), y = oe - 1;
    } else B.kind === "item" ? jr.push({ row: B, index: y }) : jr.push({ row: B, index: y });
  }
  const Bi = ie || Ft ? Ni(
    /* @__PURE__ */ M(
      "div",
      {
        ref: xn,
        id: `${be}-panel`,
        "data-search-panel": !0,
        "data-theme": V,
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
          Ie.current && We(-1, "pointer");
        },
        className: "click-outside-ignore ui-menu rounded-lg shadow-xl z-[200] p-1 flex flex-col select-none min-w-0 overflow-hidden pointer-events-auto",
        style: {
          position: "fixed",
          left: vt.left,
          top: vt.top,
          width: j ?? (t === "expandable" ? L : $t || void 0),
          minWidth: x,
          maxHeight: vt.maxH,
          visibility: vt.ready ? "visible" : "hidden"
        },
        children: [
          ze && /* @__PURE__ */ M("div", { className: "shrink-0 pb-1", children: [
            R.map((y, B) => Fi(y, B)),
            _e.length > 0 && /* @__PURE__ */ f("div", { className: pt.separator })
          ] }),
          /* @__PURE__ */ M("div", { "data-search-scroller": !0, className: "overflow-y-auto scrollbar-custom flex flex-col min-h-0", children: [
            _e.length === 0 && /* @__PURE__ */ f("div", { className: "px-3 py-3 text-xs text-zinc-400", "data-search-empty": !0, children: ae ? ae({ query: ge, close: lt }) : /* @__PURE__ */ f(ot, { children: "Type to search…" }) }),
            jr.map((y) => {
              if (y.group) {
                const oe = je.has(y.group.group.key), he = y.items || [];
                return /* @__PURE__ */ M(it.Fragment, { children: [
                  ec(y.group, Ce + y.index),
                  mt && /* @__PURE__ */ f(
                    "div",
                    {
                      "data-search-group-items": y.group.group.key,
                      "aria-hidden": !oe,
                      className: "motion-reduce:transition-none",
                      style: {
                        display: "grid",
                        gridTemplateRows: oe ? "1fr" : "0fr",
                        opacity: oe ? 1 : 0,
                        transition: Rt ? "none" : "grid-template-rows 220ms cubic-bezier(0.32, 0.72, 0, 1), opacity 150ms ease"
                      },
                      children: /* @__PURE__ */ f("div", { className: "overflow-hidden flex flex-col", children: he.map((Pe) => Oi(Pe.row, Ce + Pe.index, !0)) })
                    }
                  ),
                  !mt && he.map((Pe) => Oi(Pe.row, Ce + Pe.index, !0))
                ] }, `group:${y.group.group.key}`);
              }
              const B = y.row, le = Ce + y.index;
              return B.kind === "empty" ? tc() : B.kind === "action" ? Fi(B, le) : B.kind === "item" ? Oi(B, le) : null;
            })
          ] }),
          de.length > 0 && /* @__PURE__ */ M("div", { className: "shrink-0", children: [
            /* @__PURE__ */ f("div", { className: pt.separator }),
            de.map((y, B) => Fi(y, Ce + _e.length + B))
          ] }),
          Ve && (E == null ? void 0 : E.footer) !== !1 && /* @__PURE__ */ f(
            Cl,
            {
              count: $e.count,
              max: E == null ? void 0 : E.max,
              hiddenCount: (E == null ? void 0 : E.hiddenNote) === !1 ? 0 : $e.hiddenCount,
              clear: (E == null ? void 0 : E.clear) !== !1,
              theme: V,
              onClear: $e.clear,
              hero: (E == null ? void 0 : E.mode) === "live" ? void 0 : {
                label: $n,
                onClick: () => {
                  $e.commit(), lt();
                },
                disabled: $e.count === 0
              }
            }
          )
        ]
      }
    ),
    Te ?? Ot ?? (zt == null ? void 0 : zt.body) ?? document.body
  ) : null;
  return Ae ? /* @__PURE__ */ M(ot, { children: [
    /* @__PURE__ */ f("div", { ref: tt, "data-search-menu": !0, "data-mode": "hidden", className: "hidden", "aria-hidden": !0 }),
    Bi
  ] }) : t === "inline" ? /* @__PURE__ */ M("div", { ref: tt, "data-search-menu": !0, "data-mode": t, className: "relative inline-flex", style: { width: "100%" }, children: [
    Qa,
    Bi
  ] }) : /* @__PURE__ */ f(
    Fo,
    {
      expanded: Re,
      collapsedWidth: N,
      expandedWidth: L,
      rootRef: tt,
      "data-search-menu": !0,
      "data-mode": t,
      trigger: ue ? ue({ open: ie, expanded: Re, toggle: tn }) : /* @__PURE__ */ f(
        Je,
        {
          ref: ht,
          type: "button",
          variant: s,
          size: "minimal",
          theme: V === "dark" ? "dark" : "light",
          icon: rt,
          onClick: tn,
          className: `w-full justify-start ${Re ? "pointer-events-none" : ""} ${l ?? ""}`,
          tabIndex: Re ? -1 : 0,
          "data-search-trigger": !0,
          children: /* @__PURE__ */ f("span", { className: "min-w-0 truncate", children: r })
        }
      ),
      field: /* @__PURE__ */ M(ot, { children: [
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
  inputReadOnly: C = !1,
  disabled: T = !1,
  autoFocus: w = !1,
  defaultOpen: A = !1,
  selectAllOnOpen: N = !0,
  uppercase: L = !1,
  allowFreeText: j = !0,
  theme: x,
  className: H = "",
  style: O,
  panelWidth: V,
  panelMinWidth: G,
  initialQuery: Y,
  keepAllRows: re = !1,
  maxMenuHeight: ae,
  portalTarget: ce,
  autoGrow: $ = !1,
  skipComma: I = !1,
  collapsedWidth: F = 140,
  expandedWidth: fe = 280,
  createLabel: E,
  onCreateItem: J,
  onExit: pe,
  onEscape: Ae,
  onTabExit: U,
  loadItems: Te,
  emptyTitle: ue,
  emptyHint: te,
  sortItems: k,
  max: Q,
  disabledIds: q,
  indicator: be,
  browse: Ne,
  groupToken: Ee
}) {
  const ge = Ht(), Me = x ?? (ge == null ? void 0 : ge.mode) ?? "light", P = Ze(), D = se((W) => Mn(W, i), [i]), Se = Ye(() => t.map(D), [t, D]), ie = Ye(() => new Map(t.map((W) => [D(W), W])), [t, D]), De = se((W) => Ga(W, t, i), [t, i]), Re = Ye(() => new Set([...m ?? []].map((W) => W.toLowerCase())), [m]), [ke, st] = ne(!1), [Ke, je] = ne(""), [et, Rt] = ne(() => {
    const W = Y ?? "";
    return L ? W.toUpperCase() : W;
  }), [_, Z] = ne(et), [He, Ie] = ne(() => [...n]), [yt, bt] = ne(null), [We, tt] = ne(!1), It = S(null), ht = S(null), nt = S(null), Pt = S(null), Ct = S(null), zt = S(n.join("\0")), Ot = S(!1), pt = S(/* @__PURE__ */ new Set()), z = S(!1), ee = S(!1), xe = S(!1), Fe = S(!1), dt = S(0), Et = S(""), vt = S([...n]), Zt = n.join("\0"), $t = Ye(
    () => Ps(n, t, i, l, a),
    [n, t, i, l, a]
  ), en = se((W) => {
    if (u) return u([...W], t);
    if (o === "single") return W[0] ? De(W[0]) : "";
    const we = W.map(De).join(", ");
    return I ? we : W.length ? `${we}, ` : "";
  }, [u, t, o, De, I]);
  me(() => {
    ke || (Ie([...n]), vt.current = [...n], zt.current = Zt);
  }, [Zt, ke]);
  const Ft = se(() => {
    if (ke || b || T) return;
    Ot.current = !1, z.current = !0;
    const W = en(n);
    Et.current = W, vt.current = [...n], Ie([...n]), je(W), Z(et), Rt(""), st(!0);
  }, [ke, b, T, n, en, et]);
  Qe(() => {
    if (!ke) return;
    const W = It.current ?? ht.current;
    W && (W.focus(), (W instanceof HTMLInputElement || W instanceof HTMLTextAreaElement) && (o === "single" && N ? W.setSelectionRange(0, W.value.length) : W.setSelectionRange(W.value.length, W.value.length)));
  }, [ke]), Qe(() => {
    if (!Fe.current) return;
    Fe.current = !1;
    const W = It.current;
    W && (W.focus(), W.setSelectionRange(W.value.length, W.value.length));
  }, [Ke]), Qe(() => {
    if (ke) {
      xe.current = !1;
      return;
    }
    xe.current && (xe.current = !1, s === "morph" && Ja(nt.current) && Ya(nt.current, ht.current));
  }, [ke, s]), me(() => {
    (A || w) && Ft();
  }, []);
  const fn = o === "single" ? _ : Ip(Ke), xn = Te ? yt ?? [] : t, wn = Ye(
    () => k ? k(xn, He) : xn,
    [xn, k, He]
  ), _e = fn.trim(), R = !!J && j && !We && !!_e && !Lp(_e, xn, i);
  me(() => {
    if (!Te || !ke) return;
    const W = fn.trim();
    if (!W) {
      bt(null), tt(!1);
      return;
    }
    tt(!0);
    const we = ++dt.current, Le = setTimeout(() => {
      Te(W).then((xt) => {
        dt.current === we && (bt(xt), tt(!1));
      }).catch(() => {
        dt.current === we && (bt([]), tt(!1));
      });
    }, 400);
    return () => clearTimeout(Le);
  }, [Te, ke, fn]);
  const de = Ye(() => {
    const W = wn.filter((we) => !we.hidden).map((we) => ({
      id: D(we),
      label: we.label,
      group: we.group,
      detail: we.detail,
      icon: we.icon,
      disabled: !!we.disabled || !!(q != null && q.includes(D(we))),
      fields: we.fields,
      keywords: we.keywords,
      rowClassName: we.rowClassName,
      rowStyle: we.rowStyle
    }));
    return R && W.unshift({
      id: _e,
      label: E ? E(_e) : `Add “${_e}”…`,
      keywords: _e,
      checkable: !1,
      tone: "create",
      pinned: !0
    }), W;
  }, [wn, D, q, R, _e, E]), ye = se((W) => {
    const we = W.join("\0");
    if (we !== zt.current) {
      if (zn(W, n)) {
        zt.current = we;
        return;
      }
      if (zt.current = we, e(W), J)
        for (const Le of Pp(W, t, i))
          pt.current.has(Le) || (pt.current.add(Le), J(Le));
    }
  }, [n, e, J, t, i]), ze = se((W, we) => {
    !we || !J || !j || t.some((Le) => D(Le) === W) || pt.current.has(W) || (pt.current.add(W), J(W));
  }, [J, j, t, D]), Ce = se((W = !0, we = !1) => {
    if (!z.current || (we && s === "morph" && (xe.current = !0), z.current = !1, b || T)) return;
    if (Ot.current) {
      Ot.current = !1;
      return;
    }
    const Le = Et.current, xt = new Set(Se), rt = o === "single" ? (() => {
      const mn = Le.trim();
      if (!mn) return j ? [] : n;
      const Dn = ki(mn, t, i);
      return !j && !xt.has(Dn) ? n : [Dn];
    })() : Ut(
      $p(Le, t, i, n, j),
      Se
    );
    vt.current = rt, Ie(rt), Z(""), st(!1), ye(rt), W && !ee.current && (pe == null || pe());
  }, [b, T, o, t, i, Se, j, n, ye, pe, s]), Oe = se((W) => {
    st(W), W || Ce();
  }, [Ce]), qe = se(() => {
    s === "morph" && ke && (xe.current = !0), Ot.current = !0, z.current = !1;
    const W = en(n);
    Et.current = W, vt.current = [...n], Ie([...n]), je(W), Z(""), st(!1), Ae == null || Ae();
  }, [n, en, Ae, s, ke]);
  me(() => {
    var xt;
    if (!ke) return;
    const we = (((xt = nt.current) == null ? void 0 : xt.ownerDocument) ?? document).defaultView;
    if (!we) return;
    const Le = (rt) => {
      rt.key === "Escape" && (rt.preventDefault(), rt.stopImmediatePropagation(), qe());
    };
    return we.addEventListener("keydown", Le, !0), () => we.removeEventListener("keydown", Le, !0);
  }, [ke, qe]);
  const Be = se((W) => {
    const we = Ut(W, Se), Le = en(we);
    vt.current = we, Et.current = Le, Ie(we), Fe.current = !0, je(Le);
  }, [Se, en]), mt = se((W) => {
    const we = W.id;
    s === "morph" && (xe.current = !0), z.current = !1;
    const Le = De(we);
    vt.current = [we], Et.current = Le, Ie([we]), je(Le), Z(""), st(!1), ye([we]), ee.current || pe == null || pe();
  }, [De, ye, pe, s]), Jt = (W) => {
    var we, Le, xt, rt;
    if (W.key === "Escape") {
      W.preventDefault(), qe();
      return;
    }
    if (W.key === "Tab") {
      if (U) {
        if (W.preventDefault(), o === "single" && ke) {
          ee.current = !0;
          const mn = (we = Ct.current) == null ? void 0 : we.activateHighlighted();
          if (ee.current = !1, mn) {
            U(It.current ?? void 0);
            return;
          }
        }
        ke && Ce(!1, !0), U(It.current ?? void 0);
        return;
      }
      if (o === "single" && ke) {
        ee.current = !0;
        const mn = (Le = Ct.current) == null ? void 0 : Le.activateHighlighted();
        if (ee.current = !1, mn) {
          pe == null || pe();
          return;
        }
      }
      ke && Ce(!1, !0), pe == null || pe();
      return;
    }
    if (W.key === "ArrowDown" || W.key === "ArrowUp") {
      if (W.preventDefault(), !ke) {
        Ft();
        return;
      }
      (xt = Ct.current) == null || xt.moveHighlight(W.key === "ArrowDown" ? 1 : -1);
      return;
    }
    if (W.key === "Enter") {
      if (W.preventDefault(), W.stopPropagation(), sn(W) || ke && ((rt = Ct.current) != null && rt.activateHighlighted())) return;
      Ce(!0, !0);
      return;
    }
  }, Ve = (W) => {
    var Le;
    const we = L ? W.target.value.toUpperCase() : W.target.value;
    if (Et.current = we, je(we), o === "single" && Z(we), ke || (z.current = !0, Ot.current = !1, st(!0)), o === "multiple") {
      const xt = Ut(Dp(we, t, i), Se);
      vt.current = xt, Ie(xt), (Le = Ct.current) == null || Le.setSelection(xt);
    }
  }, kn = () => {
    if (z.current) {
      if (Ot.current) {
        Ot.current = !1;
        return;
      }
      Ce();
    }
  }, jt = se((W, we) => {
    const Le = ie.get(W.id);
    if (!Le)
      return /* @__PURE__ */ M(ot, { children: [
        /* @__PURE__ */ f(Ci, { className: "h-3.5 w-3.5 shrink-0" }),
        /* @__PURE__ */ f("span", { className: "flex-1 truncate", children: W.label })
      ] });
    const xt = !!m && (i === "label" ? Re.has(Le.label.toLowerCase()) : m.has(D(Le))), rt = (h == null ? void 0 : h(Le)) ?? Le.badge ?? null;
    return /* @__PURE__ */ M(ot, { children: [
      d ? d(Le, we.checked) : /* @__PURE__ */ M(ot, { children: [
        Le.icon && /* @__PURE__ */ f("span", { className: "shrink-0 [&>svg]:h-3.5 [&>svg]:w-3.5", children: Le.icon }),
        /* @__PURE__ */ f("span", { className: "flex-1 truncate", children: Le.label }),
        rt && /* @__PURE__ */ f("span", { className: "shrink-0 text-[10px] text-[color:var(--ui-text-faint)]", children: rt }),
        p == null ? void 0 : p(Le)
      ] }),
      xt && /* @__PURE__ */ f("span", { className: "shrink-0 inline-flex", title: g, "aria-label": g, children: /* @__PURE__ */ f(uc, { className: "h-3.5 w-3.5 text-amber-500" }) })
    ] });
  }, [ie, m, Re, i, D, h, d, p, g]), Nt = /* @__PURE__ */ f(
    Ap,
    {
      ref: Ct,
      mode: "inline",
      hideTrigger: !0,
      open: ke,
      onOpenChange: Oe,
      anchorRef: s === "morph" ? Pt : nt,
      items: de,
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
        max: Q,
        disabledIds: q,
        indicator: be,
        groupToken: Ee
      } : void 0,
      openOnFocus: !1,
      autoFocus: !1,
      highlightOnOpen: o === "single",
      browseAll: r.length === 0,
      browseExpanded: r.length > 0 && (Ne ?? "open") === "open",
      expandableGroups: r.length > 0 && Ne === "accordion",
      groupExpandMode: "single",
      renderItem: jt,
      emptyTitle: We ? "Searching…" : ue,
      emptyHint: We ? "Fetching matching records." : te,
      theme: Me,
      panelWidth: V,
      panelMinWidth: G,
      keepAllRows: re,
      maxMenuHeight: ae,
      portalTarget: ce
    }
  ), $e = s === "chip", Wt = s === "wrap", $n = !$e && !Wt && $, lt = !ke && !$t, hn = ke ? Ke : $t, qt = {
    ref: It,
    /* Chip: the INPUT holds the committed keys (cast reads "1") while the
       overlay renders the resolved face ("1. GEORGE") — the old
       EntityDropdown's transparent-input contract. */
    value: ke ? Ke : $e ? n.join(", ") : $t,
    disabled: T,
    readOnly: C,
    placeholder: "",
    onFocus: Ft,
    onClick: Ft,
    onChange: Ve,
    onBlur: kn,
    onKeyDown: Jt,
    autoComplete: "off",
    spellCheck: !1
  }, pn = K(5, 7, P), tn = K(9, 12, P), br = K(12, 14, P);
  if (s === "button") {
    const W = (rt) => Jt(rt), we = ke ? He : n, Le = Ps(we, t, i, l, a), xt = !Le;
    return /* @__PURE__ */ M(
      "div",
      {
        ref: nt,
        "data-picker-field": !0,
        className: `relative ${H}`,
        style: O,
        onMouseDown: (rt) => rt.stopPropagation(),
        onContextMenu: (rt) => {
          rt.preventDefault(), rt.stopPropagation();
        },
        children: [
          c ? /* @__PURE__ */ f("span", { className: "pointer-events-none flex w-full min-w-0 items-center", children: c({ values: [...we], items: t, display: Le, open: ke, toggle: Ft }) }) : /* @__PURE__ */ M(
            Je,
            {
              ref: ht,
              variant: "outline",
              theme: Me === "dark" ? "dark" : "light",
              disabled: T,
              onClick: b ? void 0 : () => ke ? Ce() : Ft(),
              onKeyDown: W,
              "data-state": ke ? "open" : "closed",
              "aria-haspopup": "listbox",
              "aria-expanded": ke,
              className: "w-full justify-between gap-2",
              children: [
                l === "chips" && we.length > 0 ? /* @__PURE__ */ f("span", { className: "flex min-w-0 flex-1 flex-wrap items-center gap-1 overflow-hidden", children: we.map((rt) => /* @__PURE__ */ f(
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
        expanded: ke,
        collapsedWidth: F,
        expandedWidth: fe,
        rootRef: nt,
        "data-picker-field": !0,
        className: H,
        style: O,
        trigger: c ? c({ values: [...n], items: t, display: $t, open: ke, toggle: Ft }) : (
          /* The collapsed face IS the chip: one trigger recipe for both
             faces, so a morph picker matches every other value field. */
          /* @__PURE__ */ M(
            "button",
            {
              type: "button",
              disabled: T,
              tabIndex: ke ? -1 : 0,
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
        field: /* @__PURE__ */ M("div", { ref: Pt, className: "relative h-full", children: [
          /* @__PURE__ */ f(
            "input",
            {
              ...qt,
              tabIndex: ke ? 0 : -1,
              className: `${Fn("sm")} h-full w-full`
            }
          ),
          Nt
        ] })
      }
    );
  const vr = $e ? K(5, 7, P) : 0, nn = $e ? K(9, 12, P) : 0;
  return b ? /* @__PURE__ */ f(
    "div",
    {
      ref: nt,
      "data-picker-field": !0,
      className: `relative ${$e ? "flex w-full items-center gap-1.5 rounded border border-[color:var(--ui-border-strong)] bg-[var(--ui-panel-bg)] text-left" : Wt ? "min-h-[1lh] w-full pb-[1lh]" : "h-[1lh] w-full"} ${H}`,
      style: $e ? { padding: `${vr}px ${nn}px`, fontSize: K(12, 14, P), ...O } : O,
      children: /* @__PURE__ */ f(
        "input",
        {
          readOnly: !0,
          tabIndex: -1,
          value: $t,
          className: $e ? "w-full min-w-0 bg-transparent outline-none" : "absolute inset-0 h-full w-full bg-transparent text-inherit outline-none",
          style: { color: "inherit", caretColor: "transparent" }
        }
      )
    }
  ) : /* @__PURE__ */ M(
    "div",
    {
      ref: nt,
      "data-picker-field": !0,
      className: `relative ${$e ? "ui-press flex w-full items-center gap-1.5 rounded-[var(--ui-radius-btn)] border border-[color:var(--ui-border-strong)] bg-[var(--ui-panel-bg)] text-left outline-none focus-within:border-[color:var(--ui-input-focus-border)]" : Wt ? "min-h-[1lh] w-full pb-[1lh]" : $n ? "w-max max-w-[400px] min-w-[72px]" : "h-[1lh] w-full"} ${H}`,
      style: $e ? { padding: `${vr}px ${nn}px`, fontSize: br, ...O } : O,
      onMouseDown: (W) => W.stopPropagation(),
      onContextMenu: (W) => {
        W.preventDefault(), W.stopPropagation();
      },
      onAuxClick: Ft,
      children: [
        $e && c ? /* @__PURE__ */ f("span", { className: "pointer-events-none flex min-w-0 flex-1 items-center", children: c({ values: [...n], items: t, display: $t, open: ke, toggle: Ft }) }) : l === "chips" && !ke ? /* @__PURE__ */ M("span", { className: "flex min-w-0 flex-1 flex-wrap items-center gap-1", children: [
          n.map((W) => /* @__PURE__ */ f(
            "span",
            {
              className: "inline-flex items-center rounded border border-[color:var(--ui-border)] bg-[var(--ui-card-bg)] px-1.5 py-0.5 text-[10px] text-[color:var(--ui-text)]",
              children: De(W)
            },
            W
          )),
          n.length === 0 && /* @__PURE__ */ f("span", { className: "italic text-[color:var(--ui-text-muted)]", children: v })
        ] }) : /* @__PURE__ */ f(
          "span",
          {
            className: `pointer-events-none text-left ${$e ? "min-w-0 flex-1 truncate" : Wt ? "block whitespace-pre-wrap break-words leading-relaxed" : "absolute inset-y-0 inset-x-0 flex items-center truncate whitespace-nowrap"} ${lt ? "italic text-[color:var(--ui-text-muted)]" : ""}`,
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
            style: $n ? { fieldSizing: "content", width: "auto", minWidth: 72, maxWidth: 400, caretColor: "#2563eb", color: "transparent" } : $e ? { caretColor: "#2563eb", color: "transparent", paddingLeft: nn, paddingRight: nn + 16 } : { caretColor: "#2563eb", color: "transparent" }
          }
        ),
        $e && /* @__PURE__ */ f(cn, { className: "pointer-events-none h-3 w-3 shrink-0 text-[color:var(--ui-text-faint)]" }),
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
  const r = Ho(n), i = new Map(r.map((x) => [x.key, x])), o = r.map((x) => x.key), s = new Set(o), l = r.filter((x) => x.locked).map((x) => x.key), a = new Set(l), u = new Set(r.filter((x) => x.identity && !x.locked).map((x) => x.key)), c = e ?? (t == null ? void 0 : t.defaultLayout) ?? zs(r), d = (x, H, O, V, G) => {
    const Y = o.filter((I) => !a.has(I)), re = Y.filter((I) => V.includes(I) && u.has(I)), ae = Y.filter((I) => !re.includes(I)), ce = [...l, ...re, ...ae], $ = [...ce];
    return Os(
      r,
      i,
      l,
      u,
      $,
      ce,
      re,
      { mode: x, order: [], visible: null, frozen: re, ...G ? { widths: G } : {} }
    );
  };
  if (!c || c.mode !== "custom") {
    const x = Array.isArray(c == null ? void 0 : c.frozen) ? c.frozen.filter((O) => typeof O == "string") : [], H = pr(c == null ? void 0 : c.widths);
    return d("all", [], null, x, H);
  }
  const h = Array.isArray(c.order) ? c.order.filter((x) => typeof x == "string") : [], p = Array.isArray(c.visible) ? c.visible.filter((x) => typeof x == "string") : [], m = Array.isArray(c.frozen) ? c.frozen.filter((x) => typeof x == "string") : [], g = pr(c.widths), v = /* @__PURE__ */ new Set([...h, ...p]), b = [], C = /* @__PURE__ */ new Set();
  for (const x of h)
    s.has(x) && !C.has(x) && (b.push(x), C.add(x));
  for (const x of p)
    s.has(x) && !C.has(x) && (b.push(x), C.add(x));
  for (const x of o)
    C.has(x) || (b.push(x), C.add(x), v.has(x) || v.add(x));
  const T = /* @__PURE__ */ new Set();
  for (const x of p) s.has(x) && T.add(x);
  for (const x of l) T.add(x);
  if (T.size === 0)
    return ln(r, zs(r));
  const w = /* @__PURE__ */ new Set();
  for (const x of m)
    u.has(x) && T.has(x) && w.add(x);
  const A = Fp(b, l, T, w, u), N = A.filter((x) => T.has(x)), L = A.filter((x) => w.has(x) && T.has(x) && !a.has(x)), j = A;
  return Os(
    r,
    i,
    l,
    u,
    N,
    j,
    L,
    {
      mode: "custom",
      order: j,
      visible: N,
      frozen: L,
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
  const a = new Set(i), u = new Set(s), c = new Set(t), d = o.map((b, C) => {
    const T = e.get(b);
    return T ? {
      spec: T,
      visible: a.has(b),
      frozen: u.has(b) && !c.has(b),
      orderIndex: C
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
  const i = ln(e, n), o = i.ordered.find((C) => C.spec.key === t);
  if (!o || !o.visible || o.spec.locked) return n ?? i.layout;
  const s = new Set(i.frozenKeys), l = i.visibleKeys.filter((C) => !i.lockedKeys.includes(C) && s.has(C) === s.has(t)), a = l.indexOf(t), u = a + r;
  if (a < 0 || u < 0 || u >= l.length) return n ?? i.layout;
  const c = l[u], d = [...i.visibleKeys], h = d.indexOf(t), p = d.indexOf(c);
  if (h < 0 || p < 0) return n ?? i.layout;
  d[h] = c, d[p] = t;
  const m = Pi(i), g = new Set(i.visibleKeys);
  let v = 0;
  const b = m.map((C) => g.has(C) ? d[v++] : C);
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
function Jp({ open: n, onClose: e, model: t, theme: r }) {
  const { specs: i, resolved: o, presets: s, activePresetId: l, canResetWidths: a } = t, [u, c] = ne("columns"), [d, h] = ne(""), [p, m] = ne(""), [g, v] = ne(null), [b, C] = ne(null), [T, w] = ne(""), A = S({ columns: null, order: null, presets: null }), N = S(null), L = sr(), j = l ?? (o.layout.mode === "all" ? Xt : null), x = Ye(() => Xa(s), [s]);
  me(() => {
    n && (h(""), m(""), v(null), C(null), w(""));
  }, [n]);
  const H = Ye(() => {
    const k = o.ordered.map((Q) => Q.spec);
    return d.trim() ? qp(k, d) : k;
  }, [o.ordered, d]), O = Ye(() => Vp(H), [H]), V = Ye(() => new Set(o.visibleKeys), [o.visibleKeys]), G = Ye(
    () => H.filter((k) => !V.has(k.key)).map((k) => k.key),
    [H, V]
  ), Y = o.hiddenCount, re = o.visibleKeys.length, ae = [
    { id: "columns", label: `Columns (${i.length})` },
    { id: "order", label: "Order" },
    { id: "presets", label: "Presets" }
  ], ce = se((k, Q) => {
    var Ne;
    if (k.key !== "ArrowRight" && k.key !== "ArrowLeft" && k.key !== "Home" && k.key !== "End") return;
    k.preventDefault();
    let q = Q;
    k.key === "ArrowRight" ? q = (Q + 1) % ae.length : k.key === "ArrowLeft" ? q = (Q - 1 + ae.length) % ae.length : k.key === "Home" ? q = 0 : q = ae.length - 1;
    const be = ae[q].id;
    c(be), (Ne = A.current[be]) == null || Ne.focus();
  }, [ae.length]), $ = se(() => {
    G.length !== 0 && t.revealColumns(G);
  }, [G, t]), I = se(() => {
    const k = p.trim(), Q = Bs(k, s, { allowExistingUpdate: !0 });
    if (Q) {
      v(Q);
      return;
    }
    t.savePreset(k), v(null), m("");
  }, [t, p, s]), F = se((k) => {
    v(null), C(k.id), w(k.name);
  }, []), fe = se(() => {
    C(null), w(""), v(null);
  }, []), E = se(() => {
    if (!b) return;
    const k = Bs(T, s, { excludeId: b });
    if (k) {
      v(k);
      return;
    }
    t.renamePreset(b, T.trim()), v(null), C(null), w("");
  }, [t, s, T, b]), J = o.visible, pe = Ye(() => new Set(o.frozenKeys), [o.frozenKeys]), Ae = Ye(() => new Set(o.lockedKeys), [o.lockedKeys]), U = (k) => Ae.has(k.spec.key) ? "locked" : pe.has(k.spec.key) ? "frozen" : "rest", Te = Ye(() => {
    const k = { locked: 0, frozen: 0, rest: 0 };
    for (const Q of J) k[U(Q)] += 1;
    return k;
  }, [J, Ae, pe]), ue = (k, Q) => {
    if (Ae.has(k.spec.key)) return !1;
    const q = U(k), be = J.filter((ge) => U(ge) === q), Ee = be.findIndex((ge) => ge.spec.key === k.spec.key) + Q;
    return Ee >= 0 && Ee < be.length;
  }, te = /* @__PURE__ */ M(Tu, { children: [
    /* @__PURE__ */ f(
      "span",
      {
        className: "mr-auto text-[11px] text-[color:var(--ui-text-muted)]",
        "data-glide-hidden-count": Y,
        children: Y > 0 ? `${Y} hidden · ${re} of ${i.length} columns shown` : `${i.length} column${i.length === 1 ? "" : "s"} shown`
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
      theme: r,
      footer: te,
      children: /* @__PURE__ */ M("div", { className: "p-4 sm:p-5 space-y-3", "data-glide-column-manager": !0, "data-glide-manager-tab": u, children: [
        /* @__PURE__ */ M("div", { className: "flex flex-wrap items-center gap-2", children: [
          /* @__PURE__ */ f(
            Je,
            {
              variant: "outline",
              onClick: () => t.showAll(),
              disabled: Y === 0 && o.layout.mode === "all",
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
          a && /* @__PURE__ */ f(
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
            children: ae.map((k, Q) => {
              const q = u === k.id;
              return /* @__PURE__ */ f(
                "button",
                {
                  ref: (be) => {
                    A.current[k.id] = be;
                  },
                  type: "button",
                  role: "tab",
                  id: `${L}-tab-${k.id}`,
                  "aria-selected": q,
                  "aria-controls": `${L}-panel-${k.id}`,
                  tabIndex: q ? 0 : -1,
                  onClick: () => c(k.id),
                  onKeyDown: (be) => ce(be, Q),
                  className: `rounded-md px-2.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--ui-accent-focus)] ${q ? "bg-[var(--ui-item-active-bg)] text-[color:var(--ui-text-strong)]" : "text-[color:var(--ui-text-muted)] hover:bg-[var(--ui-item-hover-bg)] hover:text-[color:var(--ui-text-strong)]"}`,
                  children: k.label
                },
                k.id
              );
            })
          }
        ),
        u === "columns" && /* @__PURE__ */ M(
          "div",
          {
            role: "tabpanel",
            id: `${L}-panel-columns`,
            "aria-labelledby": `${L}-tab-columns`,
            className: "space-y-3",
            children: [
              /* @__PURE__ */ M("div", { className: "flex flex-wrap items-center gap-2", children: [
                /* @__PURE__ */ M("div", { className: "relative min-w-[180px] flex-1", children: [
                  /* @__PURE__ */ f(Ar, { className: "pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[color:var(--ui-text-faint)]", "aria-hidden": !0 }),
                  /* @__PURE__ */ f(
                    "input",
                    {
                      ref: N,
                      type: "text",
                      inputMode: "search",
                      value: d,
                      onChange: (k) => h(k.target.value),
                      placeholder: "Search columns, groups…",
                      "aria-label": "Search columns",
                      className: `w-full pl-8 pr-8 ${Fn("sm")}`,
                      "data-glide-column-search": !0
                    }
                  ),
                  d && /* @__PURE__ */ f(
                    "button",
                    {
                      type: "button",
                      "aria-label": "Clear column search",
                      title: "Clear search",
                      onClick: () => {
                        var k;
                        h(""), (k = N.current) == null || k.focus();
                      },
                      className: "absolute right-2 top-1/2 -translate-y-1/2 rounded p-0.5 text-[color:var(--ui-text-faint)] hover:text-[color:var(--ui-text-strong)] cursor-pointer",
                      children: /* @__PURE__ */ f(jn, { className: "w-3.5 h-3.5" })
                    }
                  )
                ] }),
                G.length > 0 && /* @__PURE__ */ M(
                  Je,
                  {
                    variant: "subtle",
                    size: "minimal",
                    onClick: $,
                    icon: /* @__PURE__ */ f(dc, { className: "w-3.5 h-3.5 shrink-0" }),
                    children: [
                      "Reveal ",
                      G.length,
                      " hidden match",
                      G.length === 1 ? "" : "es"
                    ]
                  }
                )
              ] }),
              /* @__PURE__ */ f("div", { className: "max-h-[min(48vh,460px)] overflow-y-auto rounded-md border border-[color:var(--ui-border)]", children: O.length === 0 ? /* @__PURE__ */ M("p", { className: "px-3 py-6 text-center text-xs text-[color:var(--ui-text-muted)]", "data-glide-column-search-empty": !0, children: [
                "No columns match “",
                d.trim(),
                "”."
              ] }) : O.map((k) => /* @__PURE__ */ M("div", { role: "group", "aria-label": k.group, "data-glide-column-group": k.group, children: [
                /* @__PURE__ */ M("div", { className: "sticky top-0 z-[1] border-b border-[color:var(--ui-border)] bg-[var(--ui-card-band)] px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-[color:var(--ui-text-faint)]", children: [
                  k.group,
                  /* @__PURE__ */ f("span", { className: "ml-1.5 font-normal normal-case tracking-normal text-[color:var(--ui-text-faint)]", children: k.columns.length })
                ] }),
                k.columns.map((Q) => {
                  const q = o.ordered.find((D) => D.spec.key === Q.key), be = !!(q != null && q.visible), Ne = !!Q.locked, Ee = !!(q != null && q.frozen), ge = be && re <= 1 && !Ne, Me = Ne || ge, P = !be && d.trim().length > 0;
                  return /* @__PURE__ */ M(
                    "div",
                    {
                      "data-glide-column-row": Q.key,
                      "data-column-visible": be ? "true" : "false",
                      style: P ? { boxShadow: "inset 2px 0 0 var(--ui-accent-solid)" } : void 0,
                      className: "flex items-center gap-2 px-2.5 py-1.5 text-xs hover:bg-[var(--ui-item-hover-bg)]",
                      children: [
                        /* @__PURE__ */ f(
                          kl,
                          {
                            variant: "plain",
                            checked: be,
                            disabled: Me,
                            onChange: (D) => t.toggleColumn(Q.key, D),
                            label: /* @__PURE__ */ f("span", { className: "truncate", title: Q.label, children: Q.label }),
                            className: "min-w-0 flex-1"
                          }
                        ),
                        !be && /* @__PURE__ */ f("span", { className: "shrink-0 rounded border border-[color:var(--ui-border)] px-1 py-0.5 text-[9px] uppercase tracking-wide text-[color:var(--ui-text-faint)]", children: "Hidden" }),
                        Ne && /* @__PURE__ */ M("span", { className: "inline-flex shrink-0 items-center gap-1 text-[10px] text-[color:var(--ui-text-faint)]", title: "Always shown", children: [
                          /* @__PURE__ */ f(Jo, { className: "w-3 h-3" }),
                          " Always shown"
                        ] }),
                        P && /* @__PURE__ */ f(
                          Je,
                          {
                            variant: "outline",
                            size: "minimal",
                            onClick: () => t.revealColumns([Q.key]),
                            "aria-label": `Reveal ${Q.label}`,
                            children: "Reveal"
                          }
                        ),
                        Q.identity && !Ne && /* @__PURE__ */ f(
                          Je,
                          {
                            variant: "subtle",
                            size: "minimal",
                            iconOnly: !0,
                            disabled: !be,
                            active: Ee,
                            onClick: () => t.setFrozen(Q.key, !Ee),
                            "aria-label": Ee ? `Unfreeze ${Q.label}` : `Freeze ${Q.label}`,
                            title: Ee ? `Unfreeze ${Q.label}` : `Freeze ${Q.label}`,
                            children: Ee ? /* @__PURE__ */ f(Yo, { className: "w-3.5 h-3.5" }) : /* @__PURE__ */ f(Uo, { className: "w-3.5 h-3.5" })
                          }
                        )
                      ]
                    },
                    Q.key
                  );
                })
              ] }, k.group)) }),
              d.trim() && /* @__PURE__ */ f("p", { className: "text-[11px] text-[color:var(--ui-text-muted)]", children: "Hidden fields are searched too — use Reveal to show a hidden match without moving the selected cell." })
            ]
          }
        ),
        u === "order" && /* @__PURE__ */ M(
          "div",
          {
            role: "tabpanel",
            id: `${L}-panel-order`,
            "aria-labelledby": `${L}-tab-order`,
            className: "space-y-3",
            children: [
              /* @__PURE__ */ f("p", { className: "text-[11px] text-[color:var(--ui-text-muted)]", children: "Reorder visible columns. Frozen identity columns stay pinned to the leading edge; use the pin to freeze or unfreeze." }),
              /* @__PURE__ */ f("div", { className: "max-h-[min(52vh,500px)] overflow-y-auto rounded-md border border-[color:var(--ui-border)] divide-y divide-[color:var(--ui-border)]", children: J.length === 0 ? /* @__PURE__ */ f("p", { className: "px-3 py-6 text-center text-xs text-[color:var(--ui-text-muted)]", children: "No visible columns." }) : J.map((k, Q) => {
                const q = U(k), be = Q > 0 ? J[Q - 1] : null, Ne = [];
                Q === 0 ? Ne.push({ key: "start", label: q === "locked" ? "Always shown" : q === "frozen" ? "Frozen columns" : "Columns" }) : be && U(be) !== q && Ne.push({ key: q, label: q === "frozen" ? "Frozen columns" : q === "rest" ? "Columns" : "Always shown" });
                const Ee = k.spec.key, ge = Ae.has(Ee), Me = pe.has(Ee), P = k.spec.label, D = ue(k, -1), Se = ue(k, 1);
                return /* @__PURE__ */ M(it.Fragment, { children: [
                  Ne.map((ie) => /* @__PURE__ */ M(
                    "div",
                    {
                      className: "bg-[var(--ui-card-band)] px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-[color:var(--ui-text-faint)]",
                      children: [
                        ie.label,
                        ie.key === "frozen" && Te.frozen > 0 ? ` (${Te.frozen})` : ""
                      ]
                    },
                    ie.key
                  )),
                  /* @__PURE__ */ M(
                    "div",
                    {
                      "data-glide-order-row": Ee,
                      "data-column-zone": q,
                      className: "flex items-center gap-2 px-2.5 py-1.5 text-xs hover:bg-[var(--ui-item-hover-bg)]",
                      children: [
                        /* @__PURE__ */ M("span", { className: "min-w-0 flex-1 truncate font-medium text-[color:var(--ui-text-strong)]", title: P, children: [
                          P,
                          k.spec.group && /* @__PURE__ */ f("span", { className: "ml-1.5 text-[10px] font-normal text-[color:var(--ui-text-faint)]", children: k.spec.group })
                        ] }),
                        ge ? /* @__PURE__ */ M("span", { className: "inline-flex shrink-0 items-center gap-1 text-[10px] text-[color:var(--ui-text-faint)]", children: [
                          /* @__PURE__ */ f(Jo, { className: "w-3 h-3" }),
                          " Pinned"
                        ] }) : /* @__PURE__ */ M(ot, { children: [
                          k.spec.identity && /* @__PURE__ */ f(
                            Je,
                            {
                              variant: "subtle",
                              size: "minimal",
                              iconOnly: !0,
                              active: Me,
                              onClick: () => t.setFrozen(Ee, !Me),
                              "aria-label": Me ? `Unfreeze ${P}` : `Freeze ${P}`,
                              title: Me ? `Unfreeze ${P}` : `Freeze ${P}`,
                              children: Me ? /* @__PURE__ */ f(Yo, { className: "w-3.5 h-3.5" }) : /* @__PURE__ */ f(Uo, { className: "w-3.5 h-3.5" })
                            }
                          ),
                          /* @__PURE__ */ f(
                            Je,
                            {
                              variant: "subtle",
                              size: "minimal",
                              iconOnly: !0,
                              disabled: !D,
                              onClick: () => t.moveColumn(Ee, -1),
                              "aria-label": `Move ${P} up`,
                              title: `Move ${P} up`,
                              children: /* @__PURE__ */ f(Us, { className: "w-3.5 h-3.5" })
                            }
                          ),
                          /* @__PURE__ */ f(
                            Je,
                            {
                              variant: "subtle",
                              size: "minimal",
                              iconOnly: !0,
                              disabled: !Se,
                              onClick: () => t.moveColumn(Ee, 1),
                              "aria-label": `Move ${P} down`,
                              title: `Move ${P} down`,
                              children: /* @__PURE__ */ f(Gs, { className: "w-3.5 h-3.5" })
                            }
                          )
                        ] })
                      ]
                    }
                  )
                ] }, Ee);
              }) })
            ]
          }
        ),
        u === "presets" && /* @__PURE__ */ M(
          "div",
          {
            role: "tabpanel",
            id: `${L}-panel-presets`,
            "aria-labelledby": `${L}-tab-presets`,
            className: "space-y-3",
            children: [
              /* @__PURE__ */ M("div", { className: "flex flex-wrap items-end gap-2", children: [
                /* @__PURE__ */ M("label", { className: "min-w-[180px] flex-1", children: [
                  /* @__PURE__ */ f("span", { className: "mb-1 block text-[10px] font-semibold uppercase tracking-wider text-[color:var(--ui-text-faint)]", children: "Save current layout as" }),
                  /* @__PURE__ */ f(
                    "input",
                    {
                      type: "text",
                      value: p,
                      onChange: (k) => {
                        m(k.target.value), g && v(null);
                      },
                      onKeyDown: (k) => {
                        k.key === "Enter" && (k.preventDefault(), I());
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
                    onClick: I,
                    disabled: !p.trim(),
                    icon: /* @__PURE__ */ f(An, { className: "w-3.5 h-3.5 shrink-0" }),
                    children: "Save preset"
                  }
                )
              ] }),
              g && /* @__PURE__ */ f(
                "p",
                {
                  role: "alert",
                  "data-glide-preset-error": !0,
                  className: "text-[11px] text-[color:var(--ui-danger-text)]",
                  children: g
                }
              ),
              /* @__PURE__ */ f("p", { className: "text-[11px] text-[color:var(--ui-text-muted)]", children: "Presets are personal to you and this grid (this project), stored locally — outside project history and sync. Saving with an existing preset name updates it. Widths are captured with the column layout." }),
              /* @__PURE__ */ f("div", { className: "rounded-md border border-[color:var(--ui-border)] divide-y divide-[color:var(--ui-border)]", children: x.map((k) => {
                const Q = j === k.id, q = b === k.id, be = !!k.builtin;
                return /* @__PURE__ */ f(
                  "div",
                  {
                    "data-glide-preset-row": k.id,
                    "data-preset-active": Q ? "true" : "false",
                    className: "flex flex-wrap items-center gap-2 px-3 py-2 text-xs",
                    children: q ? /* @__PURE__ */ M(ot, { children: [
                      /* @__PURE__ */ f(
                        "input",
                        {
                          type: "text",
                          value: T,
                          onChange: (Ne) => {
                            w(Ne.target.value), g && v(null);
                          },
                          onKeyDown: (Ne) => {
                            Ne.key === "Enter" && (Ne.preventDefault(), E()), Ne.key === "Escape" && (Ne.preventDefault(), Ne.stopPropagation(), fe());
                          },
                          "aria-label": `Rename ${k.name}`,
                          className: `min-w-[140px] flex-1 ${Fn("sm")}`,
                          autoFocus: !0
                        }
                      ),
                      /* @__PURE__ */ f(Je, { variant: "solid", size: "minimal", onClick: E, disabled: !T.trim(), children: "Save" }),
                      /* @__PURE__ */ f(Je, { variant: "subtle", size: "minimal", onClick: fe, children: "Cancel" })
                    ] }) : /* @__PURE__ */ M(ot, { children: [
                      /* @__PURE__ */ M("span", { className: "flex min-w-0 flex-1 items-center gap-1.5", children: [
                        /* @__PURE__ */ f("span", { className: "truncate font-medium text-[color:var(--ui-text-strong)]", children: k.name }),
                        be && /* @__PURE__ */ f("span", { className: "shrink-0 rounded border border-[color:var(--ui-border)] px-1 py-0.5 text-[9px] uppercase tracking-wide text-[color:var(--ui-text-faint)]", children: "Built-in" }),
                        Q && /* @__PURE__ */ f("span", { className: "shrink-0 rounded bg-[var(--ui-item-active-bg)] px-1 py-0.5 text-[9px] font-semibold uppercase tracking-wide text-[color:var(--ui-text-strong)]", children: "Active" })
                      ] }),
                      /* @__PURE__ */ f(
                        Je,
                        {
                          variant: Q ? "subtle" : "outline",
                          size: "minimal",
                          onClick: () => t.applyPreset(k.id),
                          disabled: Q,
                          icon: Q ? /* @__PURE__ */ f(An, { className: "w-3.5 h-3.5 shrink-0" }) : void 0,
                          children: Q ? "Applied" : "Apply"
                        }
                      ),
                      !be && /* @__PURE__ */ M(ot, { children: [
                        /* @__PURE__ */ f(
                          Je,
                          {
                            variant: "subtle",
                            size: "minimal",
                            iconOnly: !0,
                            onClick: () => F(k),
                            "aria-label": `Rename ${k.name}`,
                            title: `Rename ${k.name}`,
                            children: /* @__PURE__ */ f(Vs, { className: "w-3.5 h-3.5" })
                          }
                        ),
                        /* @__PURE__ */ f(
                          Je,
                          {
                            variant: "danger-ghost",
                            size: "minimal",
                            iconOnly: !0,
                            onClick: () => t.deletePreset(k.id),
                            "aria-label": `Delete ${k.name}`,
                            title: `Delete ${k.name}`,
                            children: /* @__PURE__ */ f(si, { className: "w-3.5 h-3.5" })
                          }
                        )
                      ] })
                    ] })
                  },
                  k.id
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
  const c = Ht(), d = i ?? ((c == null ? void 0 : c.mode) === "dark" ? "dark" : "light"), h = d === "dark" ? "dark" : "light", [p, m] = ne(!1), [g, v] = ne(!1), b = S(null), { resolved: C, presets: T, activePresetId: w, canResetWidths: A } = n, N = C.hiddenCount, L = Ye(() => Xa(T), [T]), j = w ?? (C.layout.mode === "all" ? Xt : null), x = N > 0 ? /* @__PURE__ */ f(
    "span",
    {
      "data-glide-hidden-count": !0,
      className: "ml-1 inline-flex min-w-4 items-center justify-center rounded-full bg-[var(--ui-item-active-bg)] px-1 text-[10px] font-semibold tabular-nums text-[color:var(--ui-text-strong)]",
      children: N
    }
  ) : null, H = N > 0 ? `${a} — ${N} hidden` : a, O = se(() => {
    m(!1), v(!0);
  }, []), V = se(() => {
    var re;
    const Y = (re = b.current) == null ? void 0 : re.querySelector('button, [role="button"]');
    Y == null || Y.focus(), O();
  }, [O]), G = t ? /* @__PURE__ */ M(
    Je,
    {
      theme: h,
      variant: "subtle",
      title: H,
      "aria-label": H,
      icon: /* @__PURE__ */ f(ti, { className: "w-3.5 h-3.5 shrink-0" }),
      collapse: N === 0,
      revealOnHover: N === 0,
      ...s ? { "data-presence-anchor": s } : {},
      children: [
        "View",
        x,
        /* @__PURE__ */ f(cn, { className: "w-3 h-3 shrink-0 text-[color:var(--ui-text-faint)]" })
      ]
    }
  ) : /* @__PURE__ */ M(
    Je,
    {
      theme: h,
      variant: "subtle",
      size: "minimal",
      title: H,
      "aria-label": H,
      icon: /* @__PURE__ */ f(ti, { className: "w-3.5 h-3.5 shrink-0" }),
      ...s ? { "data-presence-anchor": s } : {},
      children: [
        "View",
        x,
        /* @__PURE__ */ f(cn, { className: "w-3 h-3 shrink-0 text-[color:var(--ui-text-faint)]" })
      ]
    }
  );
  return /* @__PURE__ */ M("span", { ref: b, className: `inline-flex ${l}`, "data-glide-view-menu": r ? "compact" : void 0, "data-testid": u, children: [
    /* @__PURE__ */ M(
      _r,
      {
        open: p,
        onOpenChange: m,
        width: "w-64",
        theme: d,
        align: o,
        trigger: G,
        children: [
          /* @__PURE__ */ f(
            Zn,
            {
              onClick: V,
              icon: /* @__PURE__ */ f(Xs, { className: "w-3.5 h-3.5 shrink-0" }),
              trailing: N > 0 ? /* @__PURE__ */ M("span", { "data-glide-hidden-count": !0, className: "text-[10px] tabular-nums text-[color:var(--ui-text-faint)]", children: [
                N,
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
              disabled: N === 0 && C.layout.mode === "all",
              icon: /* @__PURE__ */ f(ti, { className: "w-3.5 h-3.5 shrink-0" }),
              children: "Show all columns"
            }
          ),
          /* @__PURE__ */ f(
            Zn,
            {
              onClick: () => {
                n.resetOrder(), A && n.resetWidths(), m(!1);
              },
              icon: /* @__PURE__ */ f(Rr, { className: "w-3.5 h-3.5 shrink-0" }),
              children: A ? "Reset order & widths" : "Reset order"
            }
          ),
          /* @__PURE__ */ f(js, {}),
          L.map((Y) => {
            const re = j === Y.id;
            return /* @__PURE__ */ f(
              Zn,
              {
                group: "Column views",
                selected: re,
                onClick: () => {
                  n.applyPreset(Y.id), m(!1);
                },
                trailing: re ? /* @__PURE__ */ f(An, { className: "w-3.5 h-3.5 shrink-0" }) : void 0,
                children: Y.name
              },
              Y.id
            );
          }),
          e ? /* @__PURE__ */ M(ot, { children: [
            /* @__PURE__ */ f(js, {}),
            e
          ] }) : null
        ]
      }
    ),
    /* @__PURE__ */ f(
      Jp,
      {
        open: g,
        onClose: () => v(!1),
        model: n,
        theme: h
      }
    )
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
