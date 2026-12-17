"use client";
import { jsx as p, jsxs as I, Fragment as bt } from "react/jsx-runtime";
import at, { useContext as bn, createContext as vn, useState as ie, useEffect as le, useRef as S, useCallback as Q, useLayoutEffect as tt, useMemo as Ue, useId as Kr, useImperativeHandle as xl } from "react";
import * as rt from "@radix-ui/react-dropdown-menu";
import { Minus as Rc, Check as Mr, Search as _r, X as Qn, Pencil as Dc, CopyPlus as wl, Trash2 as vo, RotateCcw as jr, Plus as Wi, ChevronRight as Ti, ChevronLeft as kl, ArrowUp as $c, ArrowDown as Lc, ChevronDown as hn, Underline as Pc, Strikethrough as zc, RemoveFormatting as Oc, Link as Fc, ChevronUp as Bc, GripVertical as Hc, Info as Kc, Anchor as _c, Eye as wi, Lock as jc, PinOff as Wc, Pin as qc, Columns3 as Sl } from "lucide-react";
import { computePosition as Vc, offset as Cl, flip as Nl, shift as Tl, size as Yc, useFloating as Uc, autoUpdate as Jc } from "@floating-ui/react-dom";
import * as Vn from "@radix-ui/react-dialog";
import { createPortal as qi, flushSync as Gc } from "react-dom";
import { mergeAttributes as Xc, ReactNodeViewRenderer as Zc, NodeViewWrapper as Qc, useEditor as eu, EditorContent as tu } from "@tiptap/react";
import { PluginKey as mn, Plugin as En, Selection as pr, TextSelection as sn, NodeSelection as vr, AllSelection as nu } from "@tiptap/pm/state";
import { DecorationSet as ci, Decoration as ru } from "@tiptap/pm/view";
import iu from "@tiptap/starter-kit";
import ou from "@tiptap/extension-placeholder";
import { TextStyle as su, FontFamily as lu, FontSize as au } from "@tiptap/extension-text-style";
import cu from "@tiptap/extension-color";
import uu from "@tiptap/extension-link";
import du from "@tiptap/extension-underline";
import fu from "@tiptap/suggestion";
import { Mention as hu } from "@tiptap/extension-mention";
import { createRoot as pu } from "react-dom/client";
const mu = "[data-modal-stack]", gu = 'a[href], button, input, select, textarea, [tabindex], [contenteditable="true"], [role="button"], [role="link"], [role="menuitem"], [role="option"], [role="checkbox"], [role="radio"], [role="switch"], [role="tab"]', xo = 'a[href], button:not(:disabled), input:not(:disabled), select:not(:disabled), textarea:not(:disabled), [tabindex]:not([tabindex="-1"]), [contenteditable="true"]', yu = 2, bu = 4, Ei = /* @__PURE__ */ new WeakMap();
function Mi(n) {
  if (!n || typeof n != "object") return !1;
  const e = n;
  return e.nodeType === 1 && typeof e.closest == "function" && typeof e.querySelectorAll == "function" && !!e.ownerDocument;
}
function Gt(n) {
  if (!Mi(n)) return !1;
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
function Cn(n) {
  var r;
  if (!Gt(n) || !n.isConnected) return !1;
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
function qn(n, e) {
  if (!Cn(n)) return !1;
  try {
    n.focus();
  } catch {
    return !1;
  }
  return e.activeElement === n;
}
function Ai(n) {
  if (!Gt(n) || !n.isConnected) return { next: [], prev: [] };
  const e = n.ownerDocument, t = Array.from(e.querySelectorAll(xo)).filter((o) => Gt(o) && o !== n && !n.contains(o) && Cn(o)), r = [], i = [];
  for (const o of t) {
    const s = n.compareDocumentPosition(o);
    s & bu ? r.push(o) : s & yu && i.unshift(o);
  }
  return { next: r, prev: i };
}
function vu(n) {
  let e = null;
  if (Mi(n))
    e = n;
  else if (n && typeof n == "object") {
    const r = n.parentElement;
    Mi(r) && (e = r);
  }
  if (!e) return null;
  const t = e.closest(gu);
  return Gt(t) ? t : Gt(e) ? e : null;
}
function xu(n) {
  return Ei.get(n);
}
function wu() {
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
function Zr(n) {
  let e = n ? xu(n) : void 0;
  if (e || (e = wu(), n && Ei.set(n, e)), !n || typeof n.addEventListener != "function" || e.installed) return e;
  e.installed = !0;
  const t = (l) => ({
    el: l,
    seq: ++e.seq,
    ...Ai(l)
  }), r = (l) => {
    e.lastRestore = null;
    const a = vu(l.target);
    e.pointer = a ? t(a) : null;
  }, i = (l) => {
    const a = l.target;
    Gt(a) && a !== n.body && (e.lastRestore = null, e.focused = t(a));
  }, o = () => ku(n);
  n.addEventListener("pointerdown", r, !0), n.addEventListener("click", r, !0), n.addEventListener("focusin", i, !0);
  const s = n.defaultView;
  return s == null || s.addEventListener("pagehide", o), s == null || s.addEventListener("beforeunload", o), e.cleanup = () => {
    n.removeEventListener("pointerdown", r, !0), n.removeEventListener("click", r, !0), n.removeEventListener("focusin", i, !0), s == null || s.removeEventListener("pagehide", o), s == null || s.removeEventListener("beforeunload", o);
  }, e;
}
function ku(n) {
  var t;
  if (!n) return;
  const e = Ei.get(n);
  if (e)
    try {
      (t = e.cleanup) == null || t.call(e);
    } finally {
      e.cleanup = null, e.installed = !1, e.pointer = null, e.focused = null, e.lastRestore = null, Ei.delete(n);
    }
}
typeof document < "u" && Zr(document);
function Su(n, e) {
  var d, f;
  const t = Zr(n), r = (h) => Gt(h) && Gt(e) && e.contains(h), i = Gt(n.activeElement) && !r(n.activeElement) ? n.activeElement : null, o = i && Cn(i) ? i : null, s = i ? ((d = t.focused) == null ? void 0 : d.el) === i ? t.focused.seq : ((f = t.pointer) == null ? void 0 : f.el) === i ? t.pointer.seq : 0 : 0, l = [t.pointer, t.focused].filter((h) => !!h && !r(h.el)).sort((h, m) => m.seq - h.seq)[0];
  let a = null, u = [], c = [];
  return l && l.seq > s ? Cn(l.el) ? (a = l.el, { next: u, prev: c } = Ai(a)) : (u = l.next, c = l.prev) : o ? (a = o, { next: u, prev: c } = Ai(a)) : l && (u = l.next, c = l.prev), { doc: n, opener: a, next: u, prev: c, openSeq: ++t.openSeq };
}
function Cu(n, e) {
  const t = n.doc, r = Zr(t), i = Gt(t.activeElement) ? t.activeElement : null, o = !!i && Mi(e) && e.contains(i), s = i && !o && Cn(i) ? i : null;
  if (s) {
    const f = r.lastRestore;
    if (!(!!f && f.el === s && n.openSeq < f.openSeq)) return "kept";
  }
  const l = (f) => (r.lastRestore = { el: f, openSeq: n.openSeq }, "restored");
  if (qn(n.opener, t)) return l(n.opener);
  for (const f of n.next)
    if (qn(f, t)) return l(f);
  for (const f of n.prev)
    if (qn(f, t)) return l(f);
  const a = Array.from(t.querySelectorAll(mu)).filter((f) => Gt(f) && f.getAttribute("data-state") === "open" && !!f.ownerDocument && f.ownerDocument === t), u = a[a.length - 1] ?? null;
  if (u) {
    const f = Array.from(u.querySelectorAll(xo)).find(Cn) ?? null;
    if (qn(f, t)) return l(f);
    if (Cn(u) && qn(u, t)) return l(u);
  }
  const c = t.querySelector('main, [role="main"]');
  if (Gt(c) && Cn(c)) {
    if (qn(c, t)) return l(c);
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
  const d = Array.from(t.querySelectorAll(xo)).find(Cn) ?? null;
  return qn(d, t) ? l(d) : "none";
}
const $o = vn(null), Nu = $o.Provider;
function Tu({ value: n, children: e }) {
  return n != null && n.document && Zr(n.document), /* @__PURE__ */ p(Nu, { value: n, children: e });
}
const ag = Object.assign($o, {
  Provider: Tu
});
function Lo() {
  const n = bn($o);
  return n != null && n.document && Zr(n.document), n;
}
function Ar() {
  const n = Lo();
  return n ? n.document.body : null;
}
function Po() {
  const n = Lo();
  return n ? n.document : typeof document < "u" ? document : null;
}
function Qr() {
  return Lo() ?? (typeof window < "u" ? window : null);
}
const Ir = typeof window < "u", qe = Ir && window.matchMedia("(pointer: coarse)").matches, Eu = Ir && (window.matchMedia("(any-pointer: coarse)").matches || navigator.maxTouchPoints > 0);
function cg() {
  return Ir && window.matchMedia("(max-width: 600px)").matches;
}
let Vi = 0.5;
const Wr = /* @__PURE__ */ new Set();
function ug(n) {
  Vi = Math.max(0, Math.min(1, n)), Wr.forEach((e) => e());
}
function El() {
  return Vi;
}
function dg() {
  const [, n] = ie(0);
  return le(() => {
    const e = () => n((t) => t + 1);
    return Wr.add(e), () => {
      Wr.delete(e);
    };
  }, []), qe && Vi > 0;
}
function it() {
  const [, n] = ie(0);
  return le(() => {
    const e = () => n((t) => t + 1);
    return Wr.add(e), () => {
      Wr.delete(e);
    };
  }, []), Vi;
}
function q(n, e, t) {
  return qe ? Math.round(n + (e - n) * t) : n;
}
function On(n, e) {
  const t = it();
  return qe && t > 0 ? {
    padding: `${q(n.py, e.py, t)}px ${q(n.px, e.px, t)}px`,
    fontSize: `${q(n.fs, e.fs, t)}px`
  } : { padding: `${n.py}px ${n.px}px`, fontSize: `${n.fs}px` };
}
function Ml() {
  const n = it(), e = qe && n > 0;
  return {
    box: e ? q(28, 36, n) : 20,
    icon: e ? q(16, 20, n) : 14
  };
}
function wo(n) {
  return n === "touch" || n === "pen";
}
let dr = null;
const ko = /* @__PURE__ */ new Set();
Ir && window.addEventListener("pointerdown", (n) => {
  dr = n.pointerType, ko.forEach((e) => e());
}, !0);
function fg() {
  return dr;
}
function Mu() {
  const [, n] = ie(0), e = S(dr);
  return le(() => {
    const t = () => {
      e.current !== dr && (e.current = dr, n((r) => r + 1));
    };
    return ko.add(t), () => {
      ko.delete(t);
    };
  }, []), dr;
}
const Al = ["(any-hover: hover)", "(any-pointer: fine)"];
function Il() {
  return Ir ? Al.some((n) => window.matchMedia(n).matches) : !1;
}
let Ii = Il();
const So = /* @__PURE__ */ new Set();
function Ns(n) {
  Ii !== n && (Ii = n, So.forEach((e) => e()));
}
var vl;
if (Ir) {
  const n = () => Ns(Il());
  for (const s of Al) {
    const l = window.matchMedia(s);
    (vl = l.addEventListener) == null || vl.call(l, "change", n);
  }
  window.addEventListener("focus", n), document.addEventListener("visibilitychange", n);
  const e = window.setInterval(() => {
    document.visibilityState === "visible" && n();
  }, 2e3);
  window.addEventListener("pagehide", () => window.clearInterval(e)), window.addEventListener("keydown", (s) => {
    s.isComposing || s.keyCode !== 229 && (s.key === "Enter" || s.key === "Backspace" || s.key === "Process" || s.key === "Unidentified" || Ns(!0));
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
function hg() {
  return Ii;
}
function pg() {
  const [, n] = ie(0);
  return le(() => {
    const e = () => n((t) => t + 1);
    return So.add(e), () => {
      So.delete(e);
    };
  }, []), Ii;
}
const Ft = 220, Bn = "cubic-bezier(0.32, 0.72, 0, 1)", zo = 170, Oo = 0.94;
function Rl(n, e) {
  return `translate(${e.left - n.left}px, ${e.top - n.top}px) scale(${e.width / n.width}, ${e.height / n.height})`;
}
function mr(n) {
  return n === !1 || typeof window > "u" ? !1 : !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
function Ri(n, e, t, r) {
  const i = ++n.current, o = e.getBoundingClientRect();
  e.style.transition = "none", e.style.transform = Rl(o, t), e.style.transformOrigin = "0 0", e.getBoundingClientRect(), requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      n.current === i && (e.style.transition = `transform ${Ft}ms ${Bn}, opacity 180ms ease`, e.style.transform = "none", window.setTimeout(() => {
        n.current === i && (e.style.transition = "", e.style.transform = "", e.style.transformOrigin = "", r == null || r());
      }, Ft + 80));
    });
  });
}
function Dl(n, e) {
  const t = e.left + e.width / 2, r = e.top + e.height / 2;
  return {
    x: t < n.left ? 0 : t > n.left + n.width ? 1 : 0.5,
    y: r < n.top ? 0 : r > n.top + n.height ? 1 : 0.5
  };
}
function $l(n, e) {
  const t = (e == null ? void 0 : e()) ?? null;
  if (!t) return { x: 0.5, y: 0.5 };
  const r = n.getBoundingClientRect();
  return Dl({ left: r.left, top: r.top, width: r.width, height: r.height }, t);
}
function Au(n, e, t, r) {
  const i = ++n.current;
  e.style.visibility = "", e.style.pointerEvents = "", e.style.transition = "none", e.style.transformOrigin = "50% 50%", e.style.transform = `scale(${Oo})`, e.style.opacity = "0", e.getBoundingClientRect(), requestAnimationFrame(() => {
    n.current === i && requestAnimationFrame(() => {
      if (n.current !== i) return;
      const o = $l(e, t);
      e.style.transformOrigin = `${o.x * 100}% ${o.y * 100}%`, e.style.transition = `transform ${Ft}ms ${Bn}, opacity ${zo}ms ease`, e.style.transform = "none", e.style.opacity = "", window.setTimeout(() => {
        n.current === i && (e.style.transition = "", e.style.transform = "", e.style.transformOrigin = "", e.style.opacity = "", r == null || r());
      }, Ft + 60);
    });
  });
}
function Iu(n, e, t, r) {
  const i = ++n.current, o = { transition: e.style.transition, transform: e.style.transform, transformOrigin: e.style.transformOrigin, opacity: e.style.opacity, pointerEvents: e.style.pointerEvents, visibility: e.style.visibility }, s = $l(e, t);
  e.style.transition = `transform ${Ft}ms ${Bn}, opacity ${zo}ms ease`, e.style.transformOrigin = `${s.x * 100}% ${s.y * 100}%`, e.style.transform = `scale(${Oo})`, e.style.opacity = "0", e.style.pointerEvents = "none", window.setTimeout(() => {
    n.current === i && (e.style.visibility = "hidden", r == null || r(), requestAnimationFrame(() => {
      n.current !== i || e.isConnected || (e.style.transition = o.transition, e.style.transform = o.transform, e.style.transformOrigin = o.transformOrigin, e.style.opacity = o.opacity, e.style.pointerEvents = o.pointerEvents, e.style.visibility = o.visibility);
    }));
  }, Ft + 60);
}
function Ru(n, e, t) {
  const r = n.cloneNode(!0), i = n.getBoundingClientRect(), o = i.width > 0 || i.height > 0 ? i : t ?? i;
  r.setAttribute("data-morph-clone", ""), r.setAttribute("aria-hidden", "true"), r.style.pointerEvents = "none", r.style.position = "fixed", r.style.left = `${o.left}px`, r.style.top = `${o.top}px`, r.style.margin = "0", r.style.visibility = "visible", r.style.transition = "none";
  const s = (e == null ? void 0 : e()) ?? null, l = s ? Dl({ left: o.left, top: o.top, width: o.width, height: o.height }, s) : { x: 0.5, y: 0.5 };
  r.style.transformOrigin = `${l.x * 100}% ${l.y * 100}%`, n.ownerDocument.body.appendChild(r), r.getBoundingClientRect(), requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      r.isConnected && (r.style.transition = `transform ${Ft}ms ${Bn}, opacity ${zo}ms ease`, r.style.transform = `scale(${Oo})`, r.style.opacity = "0", window.setTimeout(() => {
        r.isConnected && r.remove();
      }, Ft + 60));
    });
  });
}
function Yi(n) {
  const e = S(null), [t, r] = ie(!1), i = S(null), o = S(0), s = Q((m) => {
    if (n.ref && (n.ref.current = m), m) {
      o.current = 0, e.current = m;
      const b = m.getBoundingClientRect();
      (b.width > 0 || b.height > 0) && (i.current = { left: b.left, top: b.top, width: b.width, height: b.height }), r(!0);
      return;
    }
    const y = e.current, v = ++o.current;
    queueMicrotask(() => {
      v === o.current && e.current === y && (e.current = null, r(!1), !(!y || !n.cloneOnUnmount || !a.current) && y.style.visibility !== "hidden" && mr(f.current) && Ru(y, c.current, i.current));
    });
  }, []), l = Q(() => {
    const m = e.current;
    if (!m || getComputedStyle(m).transform !== "none") return;
    const y = m.getBoundingClientRect();
    (y.width > 0 || y.height > 0) && (i.current = { left: y.left, top: y.top, width: y.width, height: y.height });
  }, []), a = S(n.visible);
  a.current = n.visible;
  const u = S(n.visible), c = S(n.anchor ?? null);
  c.current = n.anchor ?? null;
  const d = S(n.onClosed);
  d.current = n.onClosed;
  const f = S(n.morph !== !1);
  f.current = n.morph !== !1;
  const h = S(0);
  return tt(() => {
    if (!t || !a.current || !mr(f.current)) return;
    const m = e.current;
    m && Au(h, m, c.current);
  }, [t, n.visible]), le(() => {
    if (!t || !a.current) return;
    let m = 0;
    const y = () => {
      m = 0, l(), m = requestAnimationFrame(y);
    };
    return m = requestAnimationFrame(y), () => {
      m && cancelAnimationFrame(m);
    };
  }, [t, l]), tt(() => {
    var v;
    const m = u.current;
    if (u.current = n.visible, n.visible || !m) return;
    const y = e.current;
    if (!y || !mr(f.current)) {
      (v = d.current) == null || v.call(d);
      return;
    }
    Iu(h, y, c.current, () => {
      var b;
      return (b = d.current) == null ? void 0 : b.call(d);
    });
  }, [n.visible]), le(() => {
    if (!t || !a.current) return;
    const m = (y) => {
      const v = e.current;
      v && v.contains(y.target) && y.stopImmediatePropagation();
    };
    return document.addEventListener("wheel", m, { capture: !0 }), () => document.removeEventListener("wheel", m, { capture: !0 });
  }, [t]), le(() => {
    if (!t || !a.current) return;
    const m = (y) => {
      const v = e.current;
      v && v.contains(y.target) && y.stopImmediatePropagation();
    };
    return document.addEventListener("touchmove", m, { capture: !0 }), () => document.removeEventListener("touchmove", m, { capture: !0 });
  }, [t]), s;
}
function Ll(n) {
  const e = n.visualViewport;
  return e ? { x: e.offsetLeft, y: e.offsetTop, width: e.width, height: e.height } : { x: 0, y: 0, width: n.innerWidth, height: n.innerHeight };
}
function ui(n, e) {
  const t = getComputedStyle(n.documentElement).getPropertyValue(e).trim(), r = Number.parseFloat(t);
  return Number.isFinite(r) ? r : 0;
}
function Pl(n) {
  return n ? {
    left: ui(n, "--ui-safe-area-left"),
    right: ui(n, "--ui-safe-area-right"),
    top: ui(n, "--ui-safe-area-top"),
    bottom: ui(n, "--ui-safe-area-bottom")
  } : { left: 0, right: 0, top: 0, bottom: 0 };
}
const Du = 384, $u = Ll;
function zl({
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
  const c = Qr(), d = S(c);
  d.current = c;
  const f = S(u);
  f.current = u, tt(() => {
    if (!t) return;
    let h = 0, m = !1;
    const y = () => {
      h || (h = requestAnimationFrame(v));
    }, v = () => {
      if (h = 0, m) return;
      const O = d.current, F = n.current, w = e.current;
      if (!O || !F || !w || !w.isConnected) return;
      const D = (r == null ? void 0 : r.current) ?? w, L = $u(O), P = Pl(O.document), W = {
        x: L.x + P.left,
        y: L.y + P.top,
        width: Math.max(0, L.width - P.left - P.right),
        height: Math.max(0, L.height - P.top - P.bottom)
      }, V = l ?? Number.POSITIVE_INFINITY, ce = Math.min(a, V), ae = Math.max(0, w.offsetHeight - D.offsetHeight), oe = Math.max(ce, Math.ceil(D.scrollHeight + ae)), _ = Math.min(oe, V);
      w.style.maxHeight = `${_}px`;
      let B = _;
      const K = i == null ? void 0 : i.current;
      Vc(K ? {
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
      } : F, w, {
        strategy: "fixed",
        placement: "bottom-start",
        middleware: [
          Cl(o),
          Nl({ boundary: W, padding: s, fallbackStrategy: "bestFit" }),
          Tl({ boundary: W, padding: s, mainAxis: !1 }),
          Yc({
            boundary: W,
            padding: s,
            apply({ availableHeight: A }) {
              B = Math.max(ce, Math.floor(Math.min(V, A))), w.style.maxHeight = `${B}px`;
            }
          })
        ]
      }).then(({ x: A, y: ee, placement: ke }) => {
        m || !Number.isFinite(A) || !Number.isFinite(ee) || f.current({
          top: Math.round(ee),
          left: Math.round(A),
          maxH: B,
          side: ke.startsWith("top") ? "top" : "bottom",
          ready: !0
        });
      });
    };
    v();
    const b = d.current, x = (b == null ? void 0 : b.document) ?? null, C = (b == null ? void 0 : b.visualViewport) ?? null, k = () => y(), T = (O) => {
      var w, D;
      const F = O.target;
      F && ((w = e.current) != null && w.contains(F) || (D = r == null ? void 0 : r.current) != null && D.contains(F)) || y();
    };
    C == null || C.addEventListener("resize", k), C == null || C.addEventListener("scroll", k), b == null || b.addEventListener("resize", k), x == null || x.addEventListener("scroll", T, { capture: !0, passive: !0 });
    let E = null;
    return typeof ResizeObserver < "u" && (E = new ResizeObserver(k), n.current && E.observe(n.current), e.current && E.observe(e.current), r != null && r.current && E.observe(r.current)), () => {
      m = !0, h && cancelAnimationFrame(h), C == null || C.removeEventListener("resize", k), C == null || C.removeEventListener("scroll", k), b == null || b.removeEventListener("resize", k), x == null || x.removeEventListener("scroll", T, { capture: !0 }), E == null || E.disconnect();
    };
  }, [t, n, e, r, i, o, s, l, a]);
}
const Lu = 14, Pu = 900, Ol = 1e3;
let ar = { at: 0, target: null, x: 0, y: 0 };
typeof document < "u" && document.addEventListener("pointerdown", (n) => {
  ar = { at: Date.now(), target: n.target, x: n.clientX, y: n.clientY };
}, !0);
const zu = 12;
function Fl(n, e) {
  const t = Date.now() - ar.at < Ol, r = Math.hypot(e.clientX - ar.x, e.clientY - ar.y) <= zu, i = !!ar.target && n.contains(ar.target);
  return qe && t && r && !i;
}
function Bl() {
  const n = S(!1);
  return { onClick: (r) => {
    const i = r.currentTarget;
    n.current = !!i && Fl(i, r);
  }, takeGhost: () => {
    const r = n.current;
    return n.current = !1, r;
  } };
}
function Ui(n, e = !1) {
  const t = Bl(), r = S(null), i = S(0), o = (c, d, f) => {
    let h = 0;
    const m = () => {
      c.removeEventListener("click", y, !0), c.removeEventListener("pointerdown", v, !0), h && window.clearTimeout(h);
    }, y = (b) => {
      if (Math.hypot(b.clientX - d, b.clientY - f) > 14) {
        m();
        return;
      }
      b.preventDefault(), b.stopImmediatePropagation(), m();
    }, v = () => m();
    c.addEventListener("click", y, !0), c.addEventListener("pointerdown", v, !0), h = window.setTimeout(m, 600);
  }, s = (c) => {
    !qe || e || c.pointerType !== "touch" || (r.current = { x: c.clientX, y: c.clientY, t: Date.now(), doc: c.currentTarget.ownerDocument });
  }, l = (c) => {
    if (!qe || e || c.pointerType !== "touch") return;
    const d = r.current;
    if (r.current = null, !d) return;
    if (Math.hypot(c.clientX - d.x, c.clientY - d.y) > Lu) {
      o(d.doc, c.clientX, c.clientY);
      return;
    }
    if (Date.now() - d.t > Pu) return;
    i.current = Date.now();
    const f = c.currentTarget;
    n(), f.click(), o(d.doc, c.clientX, c.clientY);
  }, a = () => {
    r.current = null;
  }, u = () => Date.now() - i.current < Ol;
  return {
    onPointerDown: s,
    onPointerUp: l,
    onPointerCancel: a,
    onClick: t.onClick,
    takeGhost: t.takeGhost,
    suppressSelect: u
  };
}
let rr = null;
function Hl(n) {
  return rr == null || rr(), rr = n, () => {
    rr === n && (rr = null);
  };
}
const Kl = vn(null);
function Fo(n, e) {
  const t = n.mode ?? (e == null ? void 0 : e.mode) ?? "dark", r = n.surface ?? (e == null ? void 0 : e.surface) ?? "neutral", i = n.context ?? (e == null ? void 0 : e.context) ?? "surface", o = n.accent ?? (e == null ? void 0 : e.identityAccent) ?? "zinc", s = n.accent !== void 0 && n.surface === void 0 && n.context === void 0;
  return { mode: t, accent: i === "chrome" || r === "accent" || s ? o : "zinc", identityAccent: o, surface: r, context: i };
}
function Bo({ theme: n, children: e }) {
  return /* @__PURE__ */ p(Kl.Provider, { value: n, children: e });
}
function mg({ mode: n, accent: e, surface: t, context: r, children: i }) {
  const o = Wt();
  return /* @__PURE__ */ p(Bo, { theme: Fo({ mode: n, accent: e, surface: t, context: r }, o), children: i });
}
function gg({ mode: n, accent: e, surface: t, context: r, children: i, className: o, style: s }) {
  const l = Wt(), a = Fo({ mode: n, accent: e, surface: t, context: r }, l);
  return /* @__PURE__ */ p(Bo, { theme: a, children: /* @__PURE__ */ p(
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
function Wt() {
  return bn(Kl);
}
function Ji(n, e = "dark") {
  return n ? n.context === "surface" ? n.mode : n.mode === "light" ? "light" : n.accent === "emerald" ? "emerald" : n.accent === "blue" ? "blue" : "dark" : e;
}
function _l(n, e) {
  if (n)
    return (n === "light" || n === "dark") && e ? {
      theme: n,
      attrs: { "data-theme": n, "data-mode": n, "data-accent": e.accent }
    } : { theme: n, attrs: { "data-theme": n } };
  if (!e) return { theme: "dark", attrs: { "data-theme": "dark" } };
  if (e.context === "chrome") {
    const t = Ji(e);
    return { theme: t, attrs: { "data-theme": t } };
  }
  return { theme: e.mode, attrs: { "data-mode": e.mode, "data-accent": e.accent } };
}
function Ou(n, e = "light") {
  return (n == null ? void 0 : n.mode) ?? e;
}
function Fu(n) {
  return !n || n.context !== "chrome" && n.surface !== "accent" ? !1 : n.accent === "emerald" ? "emerald" : n.accent === "blue";
}
function Bu(n) {
  const t = n.getBoundingClientRect().top + n.clientTop;
  return { top: t, bottom: t + n.clientHeight };
}
function Hu(n, e, t, r) {
  let i = e;
  const o = n.querySelectorAll("[data-sticky-header], [data-submenu-back]");
  for (const s of o) {
    if (s === r || s.contains(r) || r.contains(s) || getComputedStyle(s).position !== "sticky") continue;
    const l = s.getBoundingClientRect();
    l.width <= 0 || l.height <= 0 || l.top <= e + 1 && l.bottom > e && (i = Math.max(i, Math.min(l.bottom, t)));
  }
  return i;
}
function Ku(n, e) {
  const t = n.closest("[data-sticky-header]");
  return !t || !e.contains(t) ? null : getComputedStyle(t).position === "sticky" ? t : null;
}
function _u(n) {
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
function Tn(n, e = "nearest", t) {
  if (!n) return;
  const r = t ?? _u(n);
  if (!r || !r.contains(n)) return;
  const i = Bu(r), o = Ku(n, r), s = () => o ? i.top : Hu(r, i.top, i.bottom, n);
  if (e === "center") {
    const y = n.getBoundingClientRect();
    r.scrollTop += y.top + y.height / 2 - (i.top + (i.bottom - i.top) / 2);
    for (let v = 0; v < 3; v++) {
      const b = n.getBoundingClientRect(), x = s();
      if (b.top < x - 0.5) r.scrollTop -= x - b.top;
      else if (b.bottom > i.bottom + 0.5) r.scrollTop += b.bottom - i.bottom;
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
    const y = d.height + a + u <= i.bottom - f, v = f + (y ? a : 0);
    d.top - m < v && (m = d.top - v);
  }
  if (m !== 0) {
    r.scrollTop += m;
    for (let y = 0; y < 2; y++) {
      const v = c();
      if (!(!!o && v.r.top <= i.top + 1 && v.r.bottom > i.top) && v.r.top < v.occluded - 0.5)
        r.scrollTop += v.r.top - v.occluded;
      else break;
    }
  }
}
function jl({
  open: n,
  row: e,
  block: t = "nearest",
  scroller: r,
  ready: i
}) {
  const o = S(!1), s = S(!1), l = S(!1), a = S({ row: e, scroller: r, block: t });
  a.current = { row: e, scroller: r, block: t };
  const u = Q(() => {
    o.current = !0;
  }, []);
  return tt(() => {
    if (!n) {
      s.current = !1, l.current = !1, o.current = !1;
      return;
    }
    if (s.current) return;
    s.current = !0;
    const { row: c, scroller: d, block: f } = a.current, h = c();
    h && (Tn(h, f, (d == null ? void 0 : d()) ?? null), l.current = !0);
  }, [n]), le(() => {
    if (!n || i !== !0 || !l.current) return;
    const c = requestAnimationFrame(() => {
      if (!l.current || (l.current = !1, o.current)) return;
      const { row: d, scroller: f } = a.current;
      Tn(d(), "nearest", (f == null ? void 0 : f()) ?? null);
    });
    return () => cancelAnimationFrame(c);
  }, [n, i]), { engagedRef: o, engage: u };
}
const Wl = "[data-sticky-header]";
function ju(n) {
  const e = n.querySelectorAll(Wl);
  if (e.length === 0) return;
  const t = getComputedStyle(n), r = n.getBoundingClientRect().top + n.clientTop + (parseFloat(t.paddingTop) || 0), i = n.scrollTop > 0;
  let o = null;
  for (const s of e) {
    const l = getComputedStyle(s), a = r + (parseFloat(l.top) || 0), u = s.getBoundingClientRect();
    i && l.position === "sticky" && u.width > 0 && u.height > 0 && u.top <= a + 1 ? (o && o.removeAttribute("data-stuck"), o = s) : s.removeAttribute("data-stuck");
  }
  o && o.setAttribute("data-stuck", "");
}
function Ho(n) {
  const e = () => ju(n);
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
    for (const s of n.querySelectorAll(`${Wl}[data-stuck]`))
      s.removeAttribute("data-stuck");
  };
}
const Wu = [];
function en(n, e) {
  const t = /* @__PURE__ */ new Map();
  e.forEach((s, l) => t.set(s, l));
  const r = [], i = [], o = /* @__PURE__ */ new Set();
  for (const s of n)
    o.has(s) || (o.add(s), t.has(s) ? r.push(s) : i.push(s));
  return r.sort((s, l) => t.get(s) - t.get(l)), [...r, ...i];
}
function Yn(n, e) {
  if (n.length !== e.length) return !1;
  const t = new Set(n);
  return e.every((r) => t.has(r));
}
function qu(n, e, t, r = {}) {
  var o;
  const i = en(n, t);
  return (o = r.disabledIds) != null && o.includes(e) ? i : i.includes(e) ? i.filter((s) => s !== e) : r.max !== void 0 && i.length >= r.max ? i : en([...i, e], t);
}
function Ts(n, e, t, r, i = {}) {
  const o = en(n, r), s = new Set(e);
  if (!t) return o.filter((d) => !s.has(d));
  const l = new Set(r), a = new Set(i.disabledIds ?? []), u = i.max === void 0 ? 1 / 0 : Math.max(0, i.max - o.length), c = en([...s], r).filter((d) => l.has(d) && !o.includes(d) && !a.has(d)).slice(0, u);
  return c.length === 0 ? o : en([...o, ...c], r);
}
function Es(n, e) {
  if (e.length === 0) return "none";
  const t = new Set(n), r = e.reduce((i, o) => i + (t.has(o) ? 1 : 0), 0);
  return r === 0 ? "none" : r === e.length ? "all" : "some";
}
function Vu(n, e, t) {
  if (!t) return 0;
  const r = new Set(e), i = new Set(t);
  return n.reduce((o, s) => o + (r.has(s) && !i.has(s) ? 1 : 0), 0);
}
function ql(n) {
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
  } = n, [f, h] = ie(() => en(t, r)), m = Ue(() => new Set(s ?? []), [s]), y = Ue(() => new Set(f), [f]), v = o !== void 0 && f.length >= o, b = !Yn(f, t), x = Q((D) => {
    if (m.has(D)) return;
    const L = y.has(D), P = qu(f, D, r, { max: o, disabledIds: s });
    Yn(P, f) || (h(P), d == null || d(P), c == null || c(D, !L));
  }, [f, y, m, r, o, s, c, d]), C = Q((D) => {
    const L = D.filter((V) => !m.has(V)), P = Es(f, L), W = Ts(f, L, P !== "all", r, { max: o, disabledIds: s });
    Yn(W, f) || (h(W), d == null || d(W));
  }, [f, m, r, o, s, d]), k = Q((D, L = i ?? r) => {
    const P = Ts(f, L, D, r, { max: o, disabledIds: s });
    Yn(P, f) || (h(P), d == null || d(P));
  }, [f, i, r, o, s, d]), T = Q(() => {
    f.length !== 0 && (h([]), d == null || d([]));
  }, [f, d]), E = Q((D) => {
    h(en(D ?? t, r));
  }, [t, r]), O = Q(() => !u || Yn(f, t) ? !1 : (u(en(f, r)), !0), [u, f, t, r]), F = Q(() => !a || Yn(f, t) ? !1 : (a(en(f, r)), !0), [a, f, t, r]), w = Q((D) => Es(f, D), [f]);
  return {
    mode: e,
    indicator: l,
    draft: f,
    count: f.length,
    max: o,
    atMax: v,
    dirty: b,
    hiddenCount: Vu(f, r, i),
    isSelected: (D) => y.has(D),
    isDisabled: (D) => m.has(D),
    canToggle: (D) => !m.has(D) && (y.has(D) || !v),
    toggle: x,
    toggleGroup: C,
    setAll: k,
    clear: T,
    reset: E,
    commit: O,
    flush: F,
    cancel: E,
    groupState: w
  };
}
const Vl = vn(null), Yu = () => bn(Vl), Yl = Wu;
function Ko({ checked: n, size: e, tone: t = "accent", indeterminate: r = !1 }) {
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
function Ul({ checked: n, onChange: e, disabled: t = !1, label: r, id: i, className: o = "", labelClassName: s = "", theme: l, variant: a = "pill", tone: u = "accent", block: c = !1 }) {
  const d = a !== "plain", f = it(), h = q(16, 20, f), m = q(12, 14, f), y = q(12, 14, f), v = q(12, 16, f), b = q(10, 12, f), x = q(8, 10, f);
  return /* @__PURE__ */ I(
    "label",
    {
      className: `ui-press ui-checkbox ${d ? "ui-checkbox-pill rounded-lg" : ""} ${u === "danger" ? "ui-checkbox-tone-danger" : ""} ${t ? "ui-disabled" : ""} ${o}`,
      style: { display: c ? "flex" : "inline-flex", alignItems: "center", gap: x, padding: d ? `${b}px ${v}px` : void 0 },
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
        d ? /* @__PURE__ */ p(Ko, { checked: n, size: h, tone: u }) : /* @__PURE__ */ p("span", { className: "ui-checkbox-box", style: { width: h, height: h }, "aria-hidden": !0, children: n && /* @__PURE__ */ p("svg", { viewBox: "0 0 12 12", fill: "none", style: { width: m, height: m }, "aria-hidden": !0, children: /* @__PURE__ */ p("path", { d: "M2 6.5 L5 9.5 L10 3", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" }) }) }),
        r != null && /* @__PURE__ */ p("span", { className: `ui-checkbox-label ${s}`, style: { fontSize: y }, children: r })
      ]
    }
  );
}
const Ms = "transition-[grid-template-columns] ease-out duration-150 motion-reduce:transition-none", Uu = "group-focus-visible:grid-cols-[1fr] group-data-[state=open]:grid-cols-[1fr] fine:group-hover:grid-cols-[1fr] fine:group-active:grid-cols-[1fr]", Ju = "group-focus-visible:grid-cols-[0fr] group-data-[state=open]:grid-cols-[0fr] fine:group-hover:grid-cols-[0fr] fine:group-active:grid-cols-[0fr]", Gu = "group-focus-visible:opacity-100 group-data-[state=open]:opacity-100 fine:group-hover:opacity-100 fine:group-active:opacity-100", Xu = "group-hover:grid-cols-[1fr] group-focus-visible:grid-cols-[1fr] group-active:grid-cols-[1fr] group-data-[state=open]:grid-cols-[1fr]", Zu = "group-hover:grid-cols-[0fr] group-focus-visible:grid-cols-[0fr] group-active:grid-cols-[0fr] group-data-[state=open]:grid-cols-[0fr]", Qu = "group-hover:opacity-100 group-focus-visible:opacity-100 group-active:opacity-100 group-data-[state=open]:opacity-100";
function ed(n) {
  if (!at.isValidElement(n)) return String(n ?? "");
  const e = n.type, t = typeof e == "string" ? e : e.displayName || e.name || "icon", r = n.props;
  return `${t}|${r.className ?? ""}|${r.size ?? ""}`;
}
function Jl({ icon: n, collapse: e = !1, iconWithLabel: t = !0, active: r = !1, gap: i = 6, reserve: o, roll: s = "up", coarseReveal: l = !1, children: a }) {
  const u = !!n, c = l && qe, d = c ? " delay-200" : "", f = c ? Xu : Uu, h = c ? Zu : Ju, m = c ? Qu : Gu, y = u && !t, v = !!e, b = r || !v, x = !y || v && !r, C = ed(n), [k, T] = ie({ sig: C, node: n }), [E, O] = ie(null);
  C !== k.sig && (T({ sig: C, node: n }), O(k.node)), le(() => {
    if (E == null) return;
    const w = window.setTimeout(() => O(null), 200);
    return () => window.clearTimeout(w);
  }, [E]);
  const F = E == null ? n : /* @__PURE__ */ I("span", { className: "relative inline-flex items-center justify-center overflow-hidden", children: [
    /* @__PURE__ */ p("span", { "aria-hidden": !0, className: `ui-icon-roll-out${s === "down" ? "-down" : ""} absolute inset-0 inline-flex items-center justify-center`, children: E }, `out:${k.sig}`),
    /* @__PURE__ */ p("span", { className: `ui-icon-roll-in${s === "down" ? "-down" : ""} inline-flex items-center justify-center`, children: n }, `in:${C}`)
  ] });
  return u ? /* @__PURE__ */ I(bt, { children: [
    y ? /* @__PURE__ */ p("span", { "data-kit-icon": !0, className: `grid min-w-0 ${Ms}${d} ${x ? `grid-cols-[1fr] ${h}` : "grid-cols-[0fr]"}`, children: /* @__PURE__ */ p("span", { className: "inline-flex min-w-0 items-center overflow-hidden", children: F }) }) : /* @__PURE__ */ p("span", { "data-kit-icon": !0, className: "shrink-0 inline-flex items-center justify-center", children: F }),
    /* @__PURE__ */ p("span", { "data-kit-label": !0, className: `grid min-w-0 ${Ms}${d} ${b ? "grid-cols-[1fr]" : `grid-cols-[0fr] ${f}`}`, children: /* @__PURE__ */ p("span", { className: "min-w-0 overflow-hidden", children: /* @__PURE__ */ p(
      "span",
      {
        className: `flex min-w-0 items-center whitespace-nowrap transition-[opacity,padding-left] duration-100 group-hover:duration-150 motion-reduce:transition-none ${b ? "opacity-100" : `opacity-0 ${m}`} ${y ? `pl-[var(--kit-collapse-gap)] group-focus-visible:pl-0! group-data-[state=open]:pl-0! ${c ? "group-hover:pl-0! group-active:pl-0!" : "fine:group-hover:pl-0! fine:group-active:pl-0!"} ${b ? "pl-0!" : ""}` : ""}`,
        style: y ? { "--kit-collapse-gap": `${i}px` } : { paddingLeft: i },
        children: o ? /* @__PURE__ */ I("span", { className: "inline-grid min-w-0", children: [
          /* @__PURE__ */ p("span", { "aria-hidden": !0, className: "invisible col-start-1 row-start-1 whitespace-nowrap", children: o }),
          /* @__PURE__ */ p("span", { className: "col-start-1 row-start-1", children: a })
        ] }) : a
      }
    ) }) })
  ] }) : /* @__PURE__ */ p(bt, { children: a });
}
const yg = {
  light: { plain: "bg-zinc-950", blue: "bg-[var(--ui-tab-pill-accent)]", emerald: "bg-[var(--ui-tab-pill-accent)]" },
  dark: { plain: "bg-white", blue: "bg-[var(--ui-tab-pill-accent)]", emerald: "bg-[var(--ui-tab-pill-accent)]" }
};
function Tt({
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
  className: y = "",
  type: v = "button",
  children: b,
  onClick: x,
  onPointerDown: C,
  onPointerUp: k,
  onPointerCancel: T,
  disabled: E,
  ...O
}) {
  const F = Wt(), w = e ?? (F == null ? void 0 : F.mode) ?? "light", D = t ?? Fu(F), L = On({ px: 10, py: 6, fs: 12 }, { px: 14, py: 9, fs: 14 }), P = On({ px: 12, py: 6, fs: 12 }, { px: 16, py: 9, fs: 14 }), W = On({ px: 12, py: 6, fs: 12 }, { px: 16, py: 10, fs: 14 }), V = "", ce = "", ae = `${l ? "ui-reveal " : ""}ui-press inline-flex items-center font-semibold transition-colors cursor-pointer select-none whitespace-nowrap disabled:opacity-40 disabled:cursor-not-allowed`, oe = "rounded", _ = "rounded-[var(--ui-radius-btn)]", B = {
    light: {
      active: "text-white",
      inactive: "text-zinc-500 hover:text-zinc-900"
    },
    dark: {
      active: "text-zinc-900",
      inactive: "text-zinc-400 hover:text-zinc-200"
    }
  }, K = {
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
  }, A = {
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
  }, ee = { base: `${ce} bg-[var(--ui-btn-solid-bg)] hover:bg-[var(--ui-btn-solid-hover-bg)] border border-[color:var(--ui-btn-solid-border)] hover:border-[color:var(--ui-btn-solid-hover-border)] text-[color:var(--ui-btn-solid-text)]`, open: "bg-[var(--ui-btn-solid-hover-bg)]!" }, ke = {
    light: {
      subtle: { base: `${V} text-zinc-600 hover:bg-[var(--ui-btn-hover-bg)]`, open: "bg-[var(--ui-btn-hover-bg)]! text-zinc-900" },
      /* The primary fill is the identity header step, mode-independent (the
         app header is always dark chrome). Read from the `data-identity-accent`
         block the button carries, so a neutral modal keeps its project CTA. */
      primary: { base: `${ce} bg-[var(--ui-btn-primary-bg)] hover:bg-[var(--ui-btn-primary-hover-bg)] text-white`, open: "bg-[var(--ui-btn-primary-hover-bg)]!" },
      solid: ee,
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
      primary: { base: `${ce} bg-[var(--ui-btn-primary-bg)] hover:bg-[var(--ui-btn-primary-hover-bg)] text-white`, open: "bg-[var(--ui-btn-primary-hover-bg)]!" },
      solid: ee,
      outline: {
        base: `${V} text-zinc-300 shadow-[inset_0_0_0_1px_var(--ui-border-strong)] hover:bg-[var(--ui-btn-hover-bg)] hover:text-zinc-100`,
        open: "bg-[var(--ui-btn-hover-bg)]! text-zinc-100"
      },
      "danger-ghost": { base: `${V} text-red-400 hover:bg-rose-950/40`, open: "bg-rose-950/40!" }
    }
  }, me = O["data-state"] === "open", Ae = ke[w][n], Oe = n === "primary" || n === "solid" ? P : n.startsWith("tab") ? W : L, $e = qe ? { padding: "8px 12px", fontSize: "14px", lineHeight: "20px", border: "1px solid transparent" } : { padding: "6px 8px", fontSize: "12px", lineHeight: "16px", border: "1px solid transparent" }, Ce = q(6, 8, it()), z = q(28, 40, it()), ne = D === "emerald" ? "emerald" : D ? "blue" : null, Z = t === "emerald" ? "emerald" : t ? "blue" : (F == null ? void 0 : F.identityAccent) ?? "zinc", be = "bg-[var(--ui-btn-active-bg)]! text-[color:var(--ui-btn-active-text)]!", Se = {
    info: "bg-blue-600! hover:bg-blue-500! text-white!",
    success: "bg-emerald-600! hover:bg-emerald-500! text-white!",
    warning: "bg-amber-500! hover:bg-amber-400! text-zinc-950!",
    danger: "bg-rose-600! hover:bg-rose-500! text-white!"
  };
  let Ie;
  if (n === "tab") {
    const M = B[w];
    Ie = `${oe} ${r ? ne ? K[ne].active : M.active : ne ? K[ne][w === "light" ? "inactiveLight" : "inactiveDark"] : M.inactive}`;
  } else if (n === "tab-header") {
    const M = ne ? r ? A[ne].active : A[ne].inactive : r ? pe.active : pe.inactive;
    Ie = `${oe} ${M} ${me ? ne ? A[ne].open : pe.open : ""}`;
  } else
    Ie = `${_} ${Ae.base} ${me ? Ae.open : ""}`, r && (Ie = `${Ie} ${i === "neutral" ? be : Se[i]}`);
  const Te = !!d && !o, ht = o ? { width: z, height: z, padding: 0, gap: 0 } : s === "minimal" ? { ...$e, gap: Te ? 0 : Ce } : { ...Oe, gap: Te ? 0 : Ce }, Ve = Ui(() => {
  }, E);
  return /* @__PURE__ */ p(
    "button",
    {
      type: v,
      "data-mode": w,
      "data-accent": F == null ? void 0 : F.accent,
      "data-surface": F == null ? void 0 : F.surface,
      "data-identity-accent": Z,
      className: `${ae} ${o ? "justify-center" : ""} ${Te ? "group" : ""} ${Ie} ${y}`,
      "aria-pressed": r && !n.startsWith("tab") ? !0 : void 0,
      "data-active": r || void 0,
      style: ht,
      disabled: E,
      onPointerDown: (M) => {
        Ve.onPointerDown(M), C == null || C(M);
      },
      onPointerUp: (M) => {
        Ve.onPointerUp(M), k == null || k(M);
      },
      onPointerCancel: (M) => {
        Ve.onPointerCancel(), T == null || T(M);
      },
      onClick: (M) => x == null ? void 0 : x(M),
      ...O,
      children: o ? b : /* @__PURE__ */ p(
        Jl,
        {
          icon: d,
          collapse: f,
          iconWithLabel: h,
          coarseReveal: m,
          active: r && (n.startsWith("tab") || a),
          gap: Ce,
          reserve: u,
          roll: c,
          children: b
        }
      )
    }
  );
}
function Di({
  checked: n,
  indeterminate: e = !1,
  disabled: t = !1,
  indicator: r = "box",
  size: i,
  className: o = ""
}) {
  const s = it(), l = i ?? q(14, 18, s);
  return r === "check" ? /* @__PURE__ */ p(
    "span",
    {
      "data-selection-check": "check",
      className: `inline-flex shrink-0 items-center justify-center ${t ? "opacity-40" : ""} ${o}`,
      style: { width: l, height: l },
      "aria-hidden": !0,
      children: e ? /* @__PURE__ */ p(Rc, { size: l, strokeWidth: 2.5, className: "text-[color:var(--ui-check-accent)]" }) : n ? /* @__PURE__ */ p(Mr, { size: l, strokeWidth: 2.5, className: "text-[color:var(--ui-check-accent)]" }) : null
    }
  ) : /* @__PURE__ */ p(
    "span",
    {
      "data-selection-check": "box",
      className: `inline-flex shrink-0 items-center justify-center ${t ? "opacity-40" : ""} ${o}`,
      "aria-hidden": !0,
      children: /* @__PURE__ */ p(Ko, { checked: n, indeterminate: e, size: l })
    }
  );
}
function Gl({
  count: n,
  max: e,
  hiddenCount: t = 0,
  onClear: r,
  hero: i,
  clear: o = !0,
  theme: s,
  className: l = ""
}) {
  const a = it(), u = q(10, 14, a), c = q(6, 9, a), d = q(11, 13, a), f = s === "light" ? "light" : "dark", h = s === "emerald" ? "emerald" : s === "blue" ? !0 : void 0, m = e !== void 0 ? `${n} of ${e} selected` : `${n} selected`;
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
          Tt,
          {
            variant: "subtle",
            size: "minimal",
            theme: f,
            cloud: h,
            onMouseDown: (y) => y.preventDefault(),
            onClick: r,
            disabled: n === 0,
            "data-selection-clear": !0,
            children: "Clear"
          }
        ),
        i && /* @__PURE__ */ p(
          Tt,
          {
            variant: "primary",
            size: "minimal",
            theme: f,
            cloud: h,
            onMouseDown: (y) => y.preventDefault(),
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
const _o = vn("dark"), jo = () => bn(_o), Wo = vn({ "data-theme": "dark" }), td = () => bn(Wo);
function qo() {
  const n = it();
  return {
    padding: `${q(8, 12, n)}px ${q(12, 16, n)}px`,
    fontSize: `${q(12, 14, n)}px`,
    lineHeight: `${q(18, 22, n)}px`
  };
}
function nd() {
  const n = it();
  return {
    paddingLeft: `${q(12, 16, n) + q(10, 14, n)}px`
  };
}
function Xl() {
  const n = it();
  return {
    padding: `${q(6, 9, n)}px ${q(12, 16, n)}px ${q(2, 3, n)}px`,
    fontSize: `${q(10, 11, n)}px`,
    lineHeight: `${q(14, 16, n)}px`
  };
}
const rd = (n) => n ? "px-4 py-3 text-sm" : "px-3 py-2 text-xs", As = (n) => n ? "px-3 pt-3 pb-2" : "px-3 pt-2 pb-1", id = (n) => n ? "text-xs" : "text-[10px]";
function ei(n) {
  const e = qe && El() > 0;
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
    headerPad: As(e),
    headerText: `${As(e)} font-semibold uppercase tracking-wider ${id(e)} ui-label`,
    // Item padding
    itemPad: rd(e),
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
function Zl(n) {
  const e = [];
  return at.Children.forEach(n, (t) => {
    if (typeof t == "string" || typeof t == "number")
      e.push(String(t));
    else if (at.isValidElement(t)) {
      const r = t.props.children;
      (typeof r == "string" || typeof r == "number") && e.push(String(r));
    }
  }), e.join(" ").trim();
}
const Vo = vn({ chain: [], setChain: () => {
}, morph: !0, keyboardOpened: null, setKeyboardOpened: () => {
} }), ti = vn(null), Yo = () => bn(ti), Ql = vn({ query: "", setQuery: () => {
} }), od = () => bn(Ql), ea = vn(null), sd = () => bn(ea), ld = () => !0;
function Gi(n) {
  const e = S([]), [t, r] = ie(-1), [i, o] = ie(!1), [s, l] = ie(0), a = Q((f) => (e.current = [...e.current, f], l((h) => h + 1), () => {
    e.current = e.current.filter((h) => h !== f), l((h) => h + 1);
  }), []), u = Q((f, h) => {
    r(f), o(h === "pointer");
  }, []), c = Q(() => {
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
function ta(n) {
  const e = Yo(), t = S(e);
  t.current = e;
  const r = S(null);
  le(() => {
    var a, u;
    const l = { label: n.label(), activate: n.activate, group: ((a = n.group) == null ? void 0 : a.trim()) || void 0, itemId: n.itemId };
    return r.current = l, (u = t.current) == null ? void 0 : u.register(l);
  }, []);
  const i = e && r.current ? e.items.indexOf(r.current) : -1, o = !!e && !n.disabled && i >= 0 && i === e.highlightedIndex;
  return { api: e, myIndex: i, highlighted: o, setPointer: (l) => {
    !n.disabled && e && l >= 0 && e.setHighlighted(l, "pointer");
  } };
}
function Uo(n, e, t, r) {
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
    var y, v, b, x, C, k;
    if (!s.current) return;
    const d = (y = l.current) == null ? void 0 : y.onSelectAll;
    if (d && (c.metaKey || c.ctrlKey) && c.key.toLowerCase() === "a") {
      c.preventDefault(), c.stopImmediatePropagation(), d();
      return;
    }
    const f = c.target;
    if (!!f && !!f.closest("input, textarea, [contenteditable]") && (c.key.length === 1 || c.key === "Enter" || c.key === "Escape")) {
      const T = (b = (v = l.current) == null ? void 0 : v.onFieldKey) == null ? void 0 : b.call(v, c);
      (!!((x = l.current) != null && x.onFieldKey) || o.current.items.length > 0) && (c.stopImmediatePropagation(), T && c.preventDefault());
      return;
    }
    const m = o.current.items;
    if (m.length !== 0) {
      if (c.key === "ArrowDown" || c.key === "ArrowUp") {
        c.preventDefault(), c.stopImmediatePropagation();
        const T = c.key === "ArrowDown" ? 1 : -1, E = (i.current + T + m.length) % m.length;
        o.current.setHighlighted(E, "keyboard");
      } else if (c.key === "ArrowRight") {
        c.preventDefault(), c.stopImmediatePropagation();
        const T = i.current;
        T >= 0 && T < m.length && m[T].submenu && m[T].activate();
      } else if (c.key === "ArrowLeft")
        c.preventDefault(), c.stopImmediatePropagation(), (k = (C = l.current) == null ? void 0 : C.onCloseSub) == null || k.call(C);
      else if (c.key === "Enter" || c.key === " ") {
        c.preventDefault(), c.stopImmediatePropagation();
        const T = i.current;
        T >= 0 && T < m.length && m[T].activate();
      } else if (c.key.length === 1 && !c.ctrlKey && !c.metaKey && !c.altKey) {
        c.preventDefault(), c.stopImmediatePropagation();
        const T = Date.now(), E = (T - a.current.time > 500 ? "" : a.current.text) + c.key.toLowerCase();
        if (a.current = { text: E, time: T }, !E) return;
        const O = i.current + 1;
        for (let F = 0; F < m.length; F++) {
          const w = (O + F) % m.length;
          if (m[w].label.toLowerCase().startsWith(E)) {
            o.current.setHighlighted(w, "keyboard");
            return;
          }
        }
      }
    }
  });
}
function Jo(n, e, t, r, i, o, s) {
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
function Go(n, e) {
  const t = S(n);
  t.current = n;
  const r = S(!1);
  r.current || (r.current = !0, e.current = (i) => {
    if (!t.current) return;
    const o = i.currentTarget, s = o.querySelector("[data-menu-items]") ?? o;
    s.scrollHeight > s.clientHeight && (i.preventDefault(), s.scrollTop += i.deltaY);
  });
}
function di({ edge: n, show: e }) {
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
function ni({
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
  searchFilter: y,
  searchValue: v,
  onSearchValueChange: b,
  multiple: x
}) {
  const C = Wt(), k = _l(s, C), T = k.theme, [E, O] = ie([]), [F, w] = ie(null), D = Ar(), L = Po(), P = S(null), W = S(null), V = S(n);
  V.current = n;
  const [ce, ae] = ie(n), [oe, _] = ie(""), B = f && v !== void 0, K = B ? v : oe, pe = B ? b ?? (() => {
  }) : _, A = S(v ?? "");
  le(() => {
    n || (A.current = v ?? "");
  }, [n, v]);
  const ee = B && K === A.current ? "" : K, ke = Kr(), me = S(null), Ae = it(), Oe = {
    padding: `${q(8, 12, Ae)}px ${q(12, 16, Ae)}px`,
    fontSize: `${q(12, 14, Ae)}px`
  }, [$e, Ce] = ie(0), z = f && !B;
  le(() => {
    var Je;
    if (!z || !n) return;
    const $ = (Je = W.current) == null ? void 0 : Je.querySelector("[data-menu-items]");
    if (!$) return;
    const J = () => Ce($.offsetWidth - $.clientWidth);
    J();
    const Ne = new ResizeObserver(J);
    return Ne.observe($), () => Ne.disconnect();
  }, [n, z, K]);
  const ne = Ue(() => {
    if (!f) return;
    const $ = ee.trim().toLowerCase();
    return $ ? (J) => {
      var Ne;
      return y ? y($, J.label, J.group) : J.label.toLowerCase().includes($) || (((Ne = J.group) == null ? void 0 : Ne.toLowerCase().includes($)) ?? !1);
    } : ld;
  }, [ee, f, y]), Z = Gi(ne), be = f && ee.trim() !== "" && Z.items.length === 0, Se = !!x, Ie = z || Se, Te = Z.allItems.map(($) => $.itemId).filter(($) => !!$), ht = Z.items.map(($) => $.itemId).filter(($) => !!$), Ve = ql({
    mode: "draft",
    selectedIds: (x == null ? void 0 : x.selectedIds) ?? Yl,
    itemIds: Te,
    visibleIds: ht,
    max: x == null ? void 0 : x.max,
    disabledIds: x == null ? void 0 : x.disabledIds,
    indicator: x == null ? void 0 : x.indicator,
    onCommit: x == null ? void 0 : x.onCommit
  }), M = S(Ve.reset);
  M.current = Ve.reset;
  const Y = typeof (x == null ? void 0 : x.commitLabel) == "function" ? x.commitLabel(Ve.count) : (x == null ? void 0 : x.commitLabel) ?? `Select ${Ve.count}`;
  le(() => {
    if (n)
      return ae(!0), B || _(""), Z.setHighlighted(d ?? -1, "keyboard"), M.current(), Hl(() => {
        t == null || t(!1), e == null || e();
      });
    O([]);
  }, [n, d, t, e]), le(() => {
    if (!n || !L) return;
    const $ = (J) => {
      if (J.pointerType !== "touch") return;
      const Ne = J.target;
      Ne && (W.current && W.current.contains(Ne) || P.current && P.current.contains(Ne) || Ne instanceof Element && Ne.closest('[role="menu"], [data-radix-menu-content], [data-radix-popper-content-wrapper]') || (t == null || t(!1), e == null || e()));
    };
    return L.addEventListener("pointerdown", $, { capture: !0 }), () => L.removeEventListener("pointerdown", $, { capture: !0 });
  }, [n, L, t, e]);
  const fe = Q(() => {
    const $ = P.current;
    if (!$) return null;
    const J = $.getBoundingClientRect();
    return { left: J.left, top: J.top, width: J.width, height: J.height };
  }, []), ze = Yi({
    visible: n,
    morph: a,
    anchor: fe,
    onClosed: () => ae(!1)
  }), ve = S(() => {
  }), ue = S(() => {
  }), se = S(() => {
  }), Le = Q(($) => {
    if ($.key === "Enter") {
      if (tn($)) return !0;
      const J = Z.highlightedIndex, Ne = Z.items[J >= 0 ? J : 0];
      return Ne == null || Ne.activate(), !0;
    }
    return $.key === "Escape" ? (t == null || t(!1), e == null || e(), !0) : !1;
  }, [Z, t, e]);
  Uo(n && E.length === 0, Z, ve, {
    onFieldKey: Le,
    onSelectAll: Se ? () => Ve.setAll(!0) : void 0
  }), Go(n, ue), Jo(n, Z, ve, W, E.length > 0, se, {
    ignoreFields: B,
    selectAll: Se
  });
  const Xe = S(null), ct = Q(($) => {
    var J;
    if ($) {
      $.addEventListener("keydown", ve.current, { capture: !0 }), $.addEventListener("wheel", ue.current, { passive: !1 });
      const Ne = $.ownerDocument;
      Xe.current = Ne, Ne.addEventListener("keydown", se.current, { capture: !0 }), De(!0);
    } else
      (J = Xe.current) == null || J.removeEventListener("keydown", se.current, { capture: !0 }), Xe.current = null, De(!1);
    W.current = $, ze($);
  }, [ze]), [nt, j] = ie({ top: 0, left: 0, maxH: Du, side: "bottom", ready: !1 }), [de, He] = ie(0), [Re, De] = ie(!1);
  le(() => {
    n && P.current && He(P.current.getBoundingClientRect().width);
  }, [n]), zl({
    anchorRef: P,
    panelRef: W,
    open: n && Re,
    maxHeight: c,
    onPosition: j
  });
  const [Bt, Xt] = ie({ top: !1, bottom: !1 });
  le(() => {
    if (!n || !Re) {
      Xt((dt) => dt.top || dt.bottom ? { top: !1, bottom: !1 } : dt);
      return;
    }
    const $ = W.current;
    if (!$) return;
    const J = Ie ? $.querySelector("[data-menu-items]") : $;
    if (!J) return;
    const Ne = (dt, $t) => {
      Xt((gn) => gn.top === dt && gn.bottom === $t ? gn : { top: dt, bottom: $t });
    }, Je = () => {
      Ne(
        J.scrollTop > 1,
        J.scrollTop + J.clientHeight < J.scrollHeight - 1
      );
    };
    Je(), J.addEventListener("scroll", Je, { passive: !0 });
    const Ee = typeof ResizeObserver < "u" ? new ResizeObserver(Je) : null;
    Ee == null || Ee.observe(J);
    const ut = typeof MutationObserver < "u" ? new MutationObserver(Je) : null;
    ut == null || ut.observe(J, { childList: !0, subtree: !0, attributes: !0, attributeFilter: ["style", "hidden"] });
    const lt = J.ownerDocument.defaultView;
    return lt == null || lt.addEventListener("resize", Je), () => {
      J.removeEventListener("scroll", Je), Ee == null || Ee.disconnect(), ut == null || ut.disconnect(), lt == null || lt.removeEventListener("resize", Je);
    };
  }, [n, Re, Ie, nt.maxH, nt.ready, nt.top, nt.left, oe]), le(() => {
    var $;
    if (nt.ready && n) {
      if (f) {
        ($ = me.current ?? P.current) == null || $.focus();
        return;
      }
      const J = W.current;
      J && J.ownerDocument.activeElement !== J && !J.contains(J.ownerDocument.activeElement) && J.focus();
    }
  }, [nt.ready, n, f]), le(() => {
    if (!n || !f) return;
    if (Z.items.length === 0) {
      Z.highlightedIndex !== -1 && Z.setHighlighted(-1, "keyboard");
      return;
    }
    const $ = Z.highlightedIndex;
    ($ < 0 || $ >= Z.items.length) && Z.setHighlighted(0, "keyboard");
  }, [n, K, f, Z.items.length]), tt(() => {
    var J;
    if (!n || Z.highlightedIndex < 0 || Z.pointerDriven) return;
    const $ = (J = W.current) == null ? void 0 : J.querySelector(`[data-ei="${Z.highlightedIndex}"]`);
    Tn($, "nearest");
  }, [n, Z.highlightedIndex, Z.pointerDriven]);
  const Vt = Q(($) => {
    if (!(!$ && !V.current)) {
      if (!$ && je.current) {
        if (B) return;
        ot.current = !0;
      }
      t ? t($) : $ || e == null || e();
    }
  }, [t, e]), Ht = S(ce);
  Ht.current = ce;
  const je = S(!1), ot = S(!1), Ct = Q(() => {
    if (!V.current && Ht.current) {
      if (ot.current) {
        ot.current = !1, je.current = !1;
        return;
      }
      t == null || t(!0);
    }
  }, [t]), wt = at.isValidElement(r) ? r : null, st = S(!1), Yt = Q(() => {
    const $ = P.current;
    $ && (st.current = !0, $.focus(), setTimeout(() => {
      st.current = !1;
    }, 0));
  }, []), Dt = wt ? at.cloneElement(wt, {
    ref: ($) => {
      P.current = $;
      const J = wt.props.ref;
      typeof J == "function" ? J($) : J && (J.current = $);
    },
    /* Radix's trigger primitive merges `type="button"` onto the child; a
       text field trigger-as-search must stay a text field. */
    ...B ? { type: wt.props.type ?? "text" } : {},
    ...B ? {
      /* A text field that opens a list IS a combobox, and the highlighted
         row must be announced — the field is outside the popup, so the
         only link screen readers get is `aria-activedescendant`. */
      role: "combobox",
      "aria-autocomplete": "list",
      "aria-controls": n ? `${ke}-content` : void 0,
      "aria-activedescendant": n && Z.highlightedIndex >= 0 ? `${ke}-opt-${Z.highlightedIndex}` : void 0
    } : {},
    onPointerDownCapture: ($) => {
      var J, Ne;
      (Ne = (J = wt.props).onPointerDownCapture) == null || Ne.call(J, $), je.current = !0, ot.current = !1, setTimeout(() => {
        je.current = !1;
      }, 0);
    },
    onPointerDown: ($) => {
      var J, Ne;
      if ((Ne = (J = wt.props).onPointerDown) == null || Ne.call(J, $), B) {
        $.preventDefault();
        const Je = V.current;
        Je || t == null || t(!0);
        const Ee = P.current;
        Ee == null || Ee.focus(), !Je && Ee instanceof HTMLInputElement && Ee.select();
      } else !V.current && Ht.current && !ot.current && (t == null || t(!0));
    },
    /* Space is a printable search character, but Radix treats it as the
       trigger's open/close key. Keep it in the field. */
    onKeyDownCapture: ($) => {
      var J, Ne;
      (Ne = (J = wt.props).onKeyDownCapture) == null || Ne.call(J, $), B && $.key === " " && $.stopPropagation();
    },
    onClick: ($) => {
      var J, Ne;
      (Ne = (J = wt.props).onClick) == null || Ne.call(J, $), Ct();
    },
    /* A kit-driven focus restore is not a user focus (see above). */
    onFocus: ($) => {
      var J, Ne;
      if (st.current) {
        st.current = !1;
        return;
      }
      (Ne = (J = wt.props).onFocus) == null || Ne.call(J, $);
    },
    /* Focus leaving the field ends the search session: Tab (or any focus
       move that does not land in the panel) must close the list, not leave
       an orphan panel floating with the keyboard elsewhere. The panel's
       own focused row is legitimate — keep it open for the pending click. */
    onBlur: ($) => {
      var Ne, Je, Ee, ut;
      if ((Je = (Ne = wt.props).onBlur) == null || Je.call(Ne, $), !B || !V.current) return;
      const J = $.relatedTarget;
      J && ((Ee = W.current) != null && Ee.contains(J) || (ut = P.current) != null && ut.contains(J)) || setTimeout(() => {
        var $t;
        const lt = P.current;
        if (!lt || !V.current) return;
        const dt = lt.ownerDocument.activeElement;
        dt && (lt.contains(dt) || ($t = W.current) != null && $t.contains(dt)) || (t == null || t(!1), e == null || e());
      }, 0);
    },
    /* Combobox mode (externalSearch): the trigger field IS the search box,
       so it also drives the menu's keyboard — arrows move the single
       highlight and Enter activates the highlighted (or first visible)
       row. Filtering itself follows the VALUE (see filterQuery), so no
       input method is special-cased here. */
    onKeyDown: ($) => {
      var J, Ne;
      if ((Ne = (J = wt.props).onKeyDown) == null || Ne.call(J, $), !(!B || !V.current)) {
        if ($.key === "ArrowDown" || $.key === "ArrowUp") {
          $.preventDefault();
          const Je = Z.items;
          if (Je.length === 0) return;
          const Ee = $.key === "ArrowDown" ? 1 : -1, ut = (Z.highlightedIndex + Ee + Je.length) % Je.length;
          Z.setHighlighted(ut, "keyboard");
        } else if ($.key === "Enter") {
          if ($.preventDefault(), tn($)) return;
          const Je = Z.highlightedIndex, Ee = Z.items[Je >= 0 ? Je : 0];
          Ee == null || Ee.activate();
        }
      }
    }
  }) : r, Kt = /* @__PURE__ */ I("div", { "data-menu-search-empty": !0, className: "px-3 py-3 text-center", children: [
    /* @__PURE__ */ I("div", { className: "text-xs font-medium text-[color:var(--ui-text-muted)]", children: [
      "No matches for “",
      ee.trim(),
      "”"
    ] }),
    /* @__PURE__ */ p("div", { className: "mt-0.5 text-[10px] text-[color:var(--ui-text-faint)]", children: "Try a different search." })
  ] }), _t = `ui-menu rounded-lg shadow-xl z-[200] p-1 flex flex-col select-none max-h-[calc(100dvh-16px)] min-w-0 ${Ie ? "overflow-hidden" : "overflow-y-auto scrollbar-custom"}`;
  return le(() => {
    if (!n || !Re) return;
    const $ = W.current;
    if (!$) return;
    const J = $.querySelector("[data-menu-items]") ?? $;
    return Ho(J);
  }, [n, Re, Ie]), /* @__PURE__ */ I(rt.Root, { open: n || ce, onOpenChange: Vt, modal: !1, children: [
    /* @__PURE__ */ p(rt.Trigger, { asChild: !0, children: Dt }),
    /* @__PURE__ */ p(rt.Portal, { container: D ?? void 0, children: /* @__PURE__ */ p(_o.Provider, { value: T, children: /* @__PURE__ */ p(Wo.Provider, { value: k.attrs, children: /* @__PURE__ */ p(Vo.Provider, { value: { chain: E, setChain: O, morph: a, keyboardOpened: F, setKeyboardOpened: w }, children: /* @__PURE__ */ p(ti.Provider, { value: Z, children: /* @__PURE__ */ p(Ql.Provider, { value: { query: K, setQuery: pe }, children: /* @__PURE__ */ p(Vl.Provider, { value: Se ? Ve : null, children: /* @__PURE__ */ p(ea.Provider, { value: ke, children: /* @__PURE__ */ I(
      rt.Content,
      {
        id: `${ke}-content`,
        ref: ct,
        tabIndex: B ? void 0 : -1,
        ...k.attrs,
        "data-ui-fixed": !0,
        className: `${_t} ${o || ""} ${u || ""}`,
        style: {
          touchAction: "manipulation",
          position: "fixed",
          left: nt.left,
          top: nt.top,
          /* No width class: the menu sizes to its CONTENT (text must
             never clip) but never narrower than the trigger — the
             min-width floor keeps the trigger-matched look. */
          minWidth: o ? void 0 : de || void 0,
          maxHeight: nt.maxH,
          visibility: nt.ready ? "visible" : "hidden"
        },
        onPointerLeave: Z.pointerLeave,
        onPointerDownOutside: ($) => {
          const J = $.target;
          J != null && J.closest('[role="menu"], [data-radix-menu-content]') && $.preventDefault(), J && P.current && P.current.contains(J) && $.preventDefault();
        },
        onInteractOutside: ($) => {
          $.type === "dismissableLayer.focusOutside" && E.length > 0 && $.preventDefault();
        },
        onFocusCapture: B ? ($) => {
          $.target === $.currentTarget && ($.stopPropagation(), Yt());
        } : void 0,
        onFocusOutside: B ? ($) => {
          var Ne;
          const J = $.target;
          J && (J === P.current || (Ne = P.current) != null && Ne.contains(J)) && $.preventDefault();
        } : void 0,
        onCloseAutoFocus: B ? ($) => {
          $.preventDefault(), Yt();
        } : void 0,
        children: [
          z && /* @__PURE__ */ p("div", { className: "shrink-0 px-0 pt-1 pb-1", style: { paddingRight: $e }, children: /* @__PURE__ */ I("div", { "data-menu-search": !0, className: "ui-item ui-item-highlighted flex items-center gap-2 rounded", style: Oe, children: [
            m !== null && /* @__PURE__ */ p("span", { "data-menu-search-icon": !0, className: "ui-icon w-3.5 h-3.5 shrink-0 flex items-center justify-center [&>svg]:w-full [&>svg]:h-full", children: m === void 0 ? /* @__PURE__ */ p(_r, {}) : m }),
            /* @__PURE__ */ p(
              "input",
              {
                ref: me,
                value: K,
                onChange: ($) => pe($.target.value),
                placeholder: h ?? "Search…",
                className: "flex-1 min-w-0 bg-transparent outline-none text-current placeholder:text-current placeholder:opacity-50 cursor-text"
              }
            ),
            K ? /* @__PURE__ */ p(
              "button",
              {
                type: "button",
                tabIndex: -1,
                "aria-label": "Clear search",
                className: "shrink-0 ui-icon-btn rounded flex items-center justify-center p-1 -m-1",
                onPointerDown: ($) => $.stopPropagation(),
                onClick: () => {
                  var $;
                  pe(""), ($ = me.current) == null || $.focus();
                },
                children: /* @__PURE__ */ p(Qn, { className: "w-3.5 h-3.5" })
              }
            ) : /* @__PURE__ */ p("span", { className: "w-3.5 h-3.5 shrink-0" })
          ] }) }),
          Ie ? /* @__PURE__ */ I("div", { "data-menu-items": !0, className: "flex-1 min-h-0 overflow-y-auto scrollbar-custom flex flex-col", children: [
            /* @__PURE__ */ p(di, { edge: "top", show: Bt.top }),
            l,
            be && Kt,
            /* @__PURE__ */ p(di, { edge: "bottom", show: Bt.bottom })
          ] }) : /* @__PURE__ */ I(bt, { children: [
            /* @__PURE__ */ p(di, { edge: "top", show: Bt.top }),
            l,
            be && Kt,
            /* @__PURE__ */ p(di, { edge: "bottom", show: Bt.bottom })
          ] }),
          Se && (x == null ? void 0 : x.footer) !== !1 && /* @__PURE__ */ p(
            Gl,
            {
              count: Ve.count,
              max: x == null ? void 0 : x.max,
              hiddenCount: (x == null ? void 0 : x.hiddenNote) === !1 ? 0 : Ve.hiddenCount,
              clear: (x == null ? void 0 : x.clear) !== !1,
              theme: T,
              onClear: Ve.clear,
              hero: {
                label: Y,
                onClick: () => {
                  Ve.commit(), Vt(!1);
                },
                disabled: Ve.count === 0
              }
            }
          )
        ]
      }
    ) }) }) }) }) }) }) }) })
  ] });
}
function ad({
  item: n,
  isActive: e,
  itemSize: t,
  itemRender: r,
  closeOnSelect: i,
  onSelect: o,
  d: s
}) {
  const l = Ui(() => o(n.id));
  return /* @__PURE__ */ p(
    rt.Item,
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
function cd({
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
  theme: y,
  align: v,
  label: b,
  header: x,
  itemLabel: C,
  trigger: k,
  minItems: T = 1,
  itemRender: E,
  morph: O = !0,
  contentClassName: F
}) {
  const w = ei(), D = qo(), [L, P] = ie(null), [W, V] = ie(""), [ce, ae] = ie(null), oe = S(W);
  oe.current = W;
  const _ = S(null), B = S(null), [K, pe] = ie(null), A = Q((z) => {
    B.current = z, pe(z);
  }, []), ee = jl({
    open: n,
    scroller: () => B.current,
    row: () => {
      var z;
      return ((z = B.current) == null ? void 0 : z.querySelector('[data-active="1"]')) ?? null;
    }
  });
  le(() => {
    if (!n) return;
    const z = (Z) => {
      var M, Y;
      const be = Z.target;
      if (be && be.closest("input, textarea, [contenteditable]")) {
        if (L && be === _.current)
          if (Z.key === "Enter") {
            if (Z.preventDefault(), Z.stopImmediatePropagation(), tn(Z)) return;
            me();
          } else Z.key === "Escape" && (Z.preventDefault(), Z.stopImmediatePropagation(), Ae());
        return;
      }
      const Se = (M = B.current) == null ? void 0 : M.closest(".ui-menu");
      if (!Se || !Se.contains(Z.target)) return;
      const Ie = Se.ownerDocument, Te = [...Se.querySelectorAll('[data-im-row] > [role="menuitem"]:first-child')], ht = [...Se.querySelectorAll(':scope > div:last-child > [role="menuitem"]')], Ve = [...Te, ...ht];
      if (Z.key === "ArrowDown" || Z.key === "ArrowUp") {
        Z.preventDefault(), Z.stopImmediatePropagation();
        const fe = Ie.activeElement;
        let ze = fe ? Ve.indexOf(fe) : -1;
        if (ze < 0 && fe) {
          const Le = fe.closest("[data-im-row]"), Xe = Le == null ? void 0 : Le.querySelector('[role="menuitem"]:first-child');
          Xe && (ze = Te.indexOf(Xe));
        }
        const ve = Z.key === "ArrowDown" ? 1 : -1, ue = ze < 0 ? ve === 1 ? 0 : Ve.length - 1 : (ze + ve + Ve.length) % Ve.length, se = Ve[ue];
        se == null || se.focus({ preventScroll: !0 }), Tn((se == null ? void 0 : se.closest("[data-im-row]")) ?? se, "nearest", B.current);
        return;
      }
      if (Z.key === "ArrowLeft" || Z.key === "ArrowRight") {
        const fe = Ie.activeElement, ze = fe == null ? void 0 : fe.closest("[data-im-row]");
        if (!ze) return;
        Z.preventDefault(), Z.stopImmediatePropagation();
        const ve = [...ze.querySelectorAll('[role="menuitem"]')].slice(1);
        if (ve.length === 0) return;
        const ue = fe && ze.contains(fe) ? ve.indexOf(fe) : -1, se = Z.key === "ArrowRight" ? 1 : -1, Le = ue < 0 ? 0 : (ue + se + ve.length) % ve.length;
        (Y = ve[Le]) == null || Y.focus({ preventScroll: !0 });
        return;
      }
    }, ne = (K == null ? void 0 : K.ownerDocument) ?? null;
    return ne == null || ne.addEventListener("keydown", z, { capture: !0 }), () => ne == null ? void 0 : ne.removeEventListener("keydown", z, { capture: !0 });
  }, [n, L, K]), le(() => {
    if (!L) return;
    const z = t.find((Se) => Se.id === L);
    z && !W && V(z.name);
    const ne = requestAnimationFrame(() => {
      const Se = _.current;
      Se && (Se.focus(), Se.select());
    });
    let Z = 0;
    const be = window.setInterval(() => {
      const Se = _.current;
      if (Z++, !Se || Z > 12) {
        clearInterval(be);
        return;
      }
      Se.ownerDocument.activeElement !== Se && (Se.focus(), Se.select());
    }, 50);
    return () => {
      cancelAnimationFrame(ne), clearInterval(be);
    };
  }, [L]), le(() => {
    if (L) {
      const z = t.find((ne) => ne.id === L);
      z && !W && V(z.name);
    }
  }, [L, t]);
  const ke = (z, ne) => {
    ae(null), P(z), V(ne);
  }, me = () => {
    if (!L) return;
    const z = oe.current.trim(), ne = t.some((be) => be.id === L);
    if (!z) {
      if (!ne) {
        const be = o(L, z);
        if (typeof be == "string" && be) {
          ae(be);
          return;
        }
      }
      P(null), V(""), ae(null);
      return;
    }
    const Z = o(L, z);
    if (typeof Z == "string" && Z) {
      ae(Z);
      return;
    }
    ae(null), P(null), V("");
  }, Ae = () => {
    P(null), V(""), ae(null);
  }, Oe = C || x.replace(/S$/, "").replace(/s$/, ""), Ce = !!L && !t.some((z) => z.id === L) && L ? [...t, { id: L, name: "" }] : t;
  return /* @__PURE__ */ I(ni, { open: n, onOpenChange: (z) => {
    if (z)
      P(null), V(""), ae(null);
    else {
      const ne = !!L && t.some((Z) => Z.id === L);
      L && ne && W.trim() && o(L, W.trim()), P(null), V(""), ae(null);
    }
    (!z || !m) && e(z);
  }, width: "w-80", theme: y, align: v, trigger: k, morph: O, contentClassName: F, children: [
    /* @__PURE__ */ p("div", { className: `shrink-0 ${w.headerText}`, children: x }),
    /* @__PURE__ */ p("div", { ref: A, "data-im-list": !0, onPointerEnter: ee.engage, onPointerDown: ee.engage, className: "flex-1 min-h-0 overflow-y-auto scrollbar-custom flex flex-col", children: Ce.map((z) => {
      const ne = z.id === r, Z = L === z.id, be = Z && !t.some((Te) => Te.id === z.id), Se = z.name.trim() || (be ? `new ${Oe}` : "item"), Ie = !!z.builtin;
      return /* @__PURE__ */ I(at.Fragment, { children: [
        /* @__PURE__ */ p("div", { "data-im-row": z.id, "data-active": ne ? "1" : void 0, className: `scroll-my-4 flex items-center gap-1 rounded ${ne || Z ? w.rowActiveBg : w.rowHoverBg} ${L && !Z ? "opacity-40 pointer-events-none" : ""}`, children: Z ? /* @__PURE__ */ I(bt, { children: [
          /* @__PURE__ */ p("div", { className: "flex-1 min-w-0 flex items-center", children: /* @__PURE__ */ p(
            "input",
            {
              ref: _,
              autoFocus: !0,
              value: W,
              "aria-label": be ? `Name new ${Oe}` : `Rename ${Se}`,
              onChange: (Te) => {
                V(Te.target.value), ce && ae(null);
              },
              onKeyDown: (Te) => {
                if (Te.key === "Enter") {
                  if (Te.preventDefault(), Te.stopPropagation(), tn(Te)) return;
                  me();
                }
                Te.key === "Escape" && (Te.preventDefault(), Te.stopPropagation(), Ae());
              },
              className: "w-full outline-none bg-transparent placeholder:text-current placeholder:opacity-50",
              style: D
            }
          ) }),
          /* @__PURE__ */ p(
            rt.Item,
            {
              "aria-label": be ? `Create ${Oe}` : `Confirm rename ${Se}`,
              title: be ? `Create ${Oe}` : `Confirm rename ${Se}`,
              className: `shrink-0 ${w.btnSize} rounded flex items-center justify-center outline-none cursor-pointer ${w.editConfirm}`,
              onSelect: (Te) => {
                Te.preventDefault(), me();
              },
              onTouchStart: () => {
              },
              children: /* @__PURE__ */ p(Mr, { className: w.btnIcon, "aria-hidden": !0 })
            }
          ),
          /* @__PURE__ */ p(
            rt.Item,
            {
              "aria-label": be ? `Cancel new ${Oe}` : `Cancel rename ${Se}`,
              title: be ? `Cancel new ${Oe}` : `Cancel rename ${Se}`,
              className: `shrink-0 ${w.btnSize} rounded flex items-center justify-center outline-none cursor-pointer mr-1 ${w.editCancel}`,
              onSelect: (Te) => {
                Te.preventDefault(), Ae();
              },
              onTouchStart: () => {
              },
              children: /* @__PURE__ */ p(Qn, { className: w.btnIcon, "aria-hidden": !0 })
            }
          )
        ] }) : /* @__PURE__ */ I(bt, { children: [
          /* @__PURE__ */ p(
            ad,
            {
              item: z,
              isActive: ne,
              itemSize: D,
              itemRender: E,
              closeOnSelect: h,
              onSelect: i,
              d: w
            }
          ),
          !Ie && /* @__PURE__ */ I(bt, { children: [
            /* @__PURE__ */ p(
              rt.Item,
              {
                "aria-label": `Rename ${Se}`,
                title: `Rename ${Se}`,
                className: `shrink-0 ${w.btnSize} rounded flex items-center justify-center outline-none cursor-pointer ${ne ? w.btnActive : w.btnBase}`,
                onSelect: (Te) => {
                  Te.preventDefault(), ke(z.id, z.name);
                },
                onTouchStart: () => {
                },
                disabled: m,
                children: /* @__PURE__ */ p(Dc, { className: w.btnIcon, "aria-hidden": !0 })
              }
            ),
            s && /* @__PURE__ */ p(
              rt.Item,
              {
                "aria-label": `Duplicate ${Se}`,
                title: `Duplicate ${Se}`,
                className: `shrink-0 ${w.btnSize} rounded flex items-center justify-center outline-none cursor-pointer ${ne ? w.btnActive : w.btnBase}`,
                onSelect: (Te) => {
                  Te.preventDefault();
                  const ht = s(z.id);
                  ht && ke(ht, `${z.name} Copy`);
                },
                onTouchStart: () => {
                },
                disabled: m,
                children: /* @__PURE__ */ p(wl, { className: w.btnIcon, "aria-hidden": !0 })
              }
            ),
            /* @__PURE__ */ p(
              rt.Item,
              {
                "aria-label": `Delete ${Se}`,
                title: `Delete ${Se}`,
                className: `shrink-0 ${w.btnSize} rounded flex items-center justify-center outline-none cursor-pointer mr-1 ${t.length <= T ? w.btnDisabled : ne ? w.btnDangerActive : w.btnDanger}`,
                onSelect: (Te) => {
                  Te.preventDefault(), l(z.id);
                },
                onTouchStart: () => {
                },
                disabled: m || t.length <= T,
                children: /* @__PURE__ */ p(vo, { className: w.btnIcon, "aria-hidden": !0 })
              }
            )
          ] })
        ] }) }),
        Z && ce && /* @__PURE__ */ p(
          "p",
          {
            role: "alert",
            "data-im-error": !0,
            className: "px-3 pb-1 text-[10px] leading-tight text-[color:var(--ui-danger-text)]",
            children: ce
          }
        )
      ] }, z.id);
    }) }),
    /* @__PURE__ */ I("div", { className: `shrink-0 ${L ? "opacity-40 pointer-events-none" : ""}`, children: [
      d && /* @__PURE__ */ I(bt, { children: [
        /* @__PURE__ */ p(rt.Separator, { className: w.separator }),
        /* @__PURE__ */ I(
          rt.Item,
          {
            className: `w-full text-left ${w.itemPad} rounded flex items-center gap-2 transition-colors outline-none cursor-pointer select-none ${w.itemDefault} ui-row`,
            onSelect: (z) => {
              z.preventDefault(), d();
            },
            onTouchStart: () => {
            },
            disabled: m,
            children: [
              /* @__PURE__ */ p(jr, { className: `${w.btnIcon} ${w.icon}` }),
              "Reset to Default"
            ]
          }
        )
      ] }),
      (a || u || c || f) && /* @__PURE__ */ p(rt.Separator, { className: w.separator }),
      a && /* @__PURE__ */ I(
        rt.Item,
        {
          className: `w-full text-left ${w.itemPad} rounded flex items-center gap-2 transition-colors outline-none cursor-pointer select-none ${w.itemDefault} ui-row`,
          onSelect: (z) => {
            z.preventDefault();
            const ne = a();
            ne && ke(ne, "");
          },
          onTouchStart: () => {
          },
          disabled: m,
          children: [
            /* @__PURE__ */ p(Wi, { className: `${w.btnIcon} ${w.icon}` }),
            "New ",
            Oe
          ]
        }
      ),
      u && /* @__PURE__ */ I(
        rt.Item,
        {
          className: `w-full text-left ${w.itemPad} rounded flex items-center gap-2 transition-colors outline-none cursor-pointer select-none ${w.itemDefault} ui-row`,
          onSelect: (z) => {
            z.preventDefault(), u();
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
        rt.Item,
        {
          className: `w-full text-left ${w.itemPad} rounded flex items-center gap-2 transition-colors outline-none cursor-pointer select-none ${w.itemDefault} ui-row`,
          onSelect: (z) => {
            z.preventDefault(), c();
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
        rt.Item,
        {
          className: `w-full text-left ${w.itemPad} rounded flex items-center gap-2 transition-colors outline-none cursor-pointer select-none ${w.itemDefault} ui-row`,
          onSelect: (z) => {
            z.preventDefault(), f();
          },
          onTouchStart: () => {
          },
          disabled: m,
          children: [
            /* @__PURE__ */ p(vo, { className: `${w.btnIcon} ${w.icon}` }),
            "Trash"
          ]
        }
      )
    ] })
  ] });
}
function fr({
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
  var B;
  jo();
  const f = ei(), h = qo(), m = Xl(), y = S(!1), v = S(null), b = Yu(), x = !!b && d !== void 0, C = b && d !== void 0 ? b.isSelected(d) : l, k = t || (b && d !== void 0 ? !b.canToggle(d) : !1), T = () => {
    k || (b && d !== void 0 ? b.toggle(d) : n());
  }, E = Ui(T, k), { myIndex: O, highlighted: F, setPointer: w, api: D } = ta({
    label: () => Zl(o),
    activate: T,
    disabled: k,
    group: c,
    itemId: d
  }), { query: L } = od(), P = L.trim() !== "" && O < 0, W = sd(), V = c == null ? void 0 : c.trim(), ce = !!V && O >= 0 && (O === 0 || ((B = D == null ? void 0 : D.items[O - 1]) == null ? void 0 : B.group) !== V), ae = V && b ? ((D == null ? void 0 : D.items) ?? []).filter((K) => K.group === V && K.itemId).map((K) => K.itemId).filter((K) => !b.isDisabled(K)) : [], oe = b && ae.length > 0 ? b.groupState(ae) : "none", _ = r === "danger" ? f.itemDanger : f.itemDefault;
  return /* @__PURE__ */ I(bt, { children: [
    ce && /* Sticky wrapper: visual only — header keeps its exact look/hover and
    the Radix Item stays its sibling (keyboard order untouched). */
    /* @__PURE__ */ p("div", { "data-sticky-header": !0, children: /* @__PURE__ */ p(
      "div",
      {
        "data-menu-group": V,
        role: "presentation",
        className: `ui-label shrink-0 select-none font-semibold uppercase tracking-wider ${b && ae.length > 0 ? "" : "pointer-events-none"}`,
        style: m,
        children: b && ae.length > 0 ? /* @__PURE__ */ I("span", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ p(
            "button",
            {
              type: "button",
              tabIndex: -1,
              "aria-label": `Select all ${V}`,
              onMouseDown: (K) => K.preventDefault(),
              onClick: () => b.toggleGroup(ae),
              className: "flex shrink-0 cursor-pointer items-center justify-center rounded pointer-events-auto",
              children: /* @__PURE__ */ p(
                Di,
                {
                  checked: oe === "all",
                  indeterminate: oe === "some",
                  indicator: b.indicator
                }
              )
            }
          ),
          /* @__PURE__ */ p("span", { className: "flex-1 truncate", children: V })
        ] }) : V
      }
    ) }),
    /* @__PURE__ */ I(
      rt.Item,
      {
        ref: v,
        id: W && O >= 0 ? `${W}-opt-${O}` : void 0,
        "data-ei": O >= 0 ? O : void 0,
        ...x ? { role: "menuitemcheckbox", "aria-checked": C } : {},
        style: { ...h, display: P ? "none" : void 0 },
        className: `w-full text-left rounded flex items-center gap-2 outline-none cursor-pointer select-none ${_} ${x ? "" : l ? "ui-item-selected" : ""} ${F ? "ui-item-highlighted" : ""} ${k ? "opacity-30 pointer-events-none" : ""} ${i}`,
        onSelect: (K) => {
          if (y.current) {
            y.current = !1;
            return;
          }
          if (E.takeGhost()) {
            K.preventDefault();
            return;
          }
          if (E.suppressSelect()) {
            (s || x) && K.preventDefault();
            return;
          }
          if (x) {
            K.preventDefault(), b && d !== void 0 && b.toggle(d);
            return;
          }
          s && K.preventDefault(), n();
        },
        onClick: E.onClick,
        onPointerDown: E.onPointerDown,
        onPointerUp: E.onPointerUp,
        onPointerCancel: E.onPointerCancel,
        onPointerEnter: () => {
          w(O);
        },
        onTouchStart: () => {
        },
        disabled: k,
        children: [
          x && /* @__PURE__ */ p(Di, { checked: C, disabled: k, indicator: b.indicator }),
          e && /* @__PURE__ */ p("span", { className: `${f.icon} shrink-0`, children: e }),
          /* @__PURE__ */ p("span", { className: "flex-1 truncate", children: o }),
          u && /* @__PURE__ */ p("span", { className: "shrink-0 ml-1 flex items-center", children: u }),
          a && /* @__PURE__ */ p(
            "span",
            {
              className: `shrink-0 ml-1 p-0.5 rounded ${f.rightAction}`,
              title: a.title,
              onPointerDown: (K) => {
                K.stopPropagation(), K.preventDefault(), y.current = !0, a.onClick();
              },
              onPointerUp: (K) => K.stopPropagation(),
              onClick: (K) => {
                K.stopPropagation(), K.preventDefault();
              },
              children: a.icon
            }
          )
        ]
      }
    )
  ] });
}
function na({ id: n, label: e, icon: t, width: r, side: i = "right", children: o, contentClassName: s, touchPresentation: l }) {
  const { chain: a, setChain: u, morph: c, keyboardOpened: d, setKeyboardOpened: f } = bn(Vo), h = a.includes(n), m = l ?? "replace", y = qe && m === "accordion", v = qe && m === "replace", b = a[a.length - 1] === n;
  jo();
  const x = td(), C = Ar(), k = S(null), T = S(null), E = S(null), O = S(null), F = S(0), w = S(0), D = S(null), [L, P] = ie(h), [W, V] = ie(!1), ce = !h && L;
  le(() => {
    h && P(!0);
  }, [h]);
  const ae = () => u((M) => {
    const Y = M.indexOf(n);
    return Y >= 0 ? M.slice(0, Y) : M;
  }), oe = (M, Y) => {
    var Le;
    const fe = (Le = k.current) == null ? void 0 : Le.ownerDocument;
    if (!fe) return;
    let ze = 0;
    const ve = () => {
      fe.removeEventListener("click", ue, !0), fe.removeEventListener("pointerdown", se, !0), ze && window.clearTimeout(ze);
    }, ue = (Xe) => {
      if (Math.hypot(Xe.clientX - M, Xe.clientY - Y) > 14) {
        ve();
        return;
      }
      const ct = Xe.target;
      if (ct != null && ct.closest('[role="menuitem"]')) {
        ve();
        return;
      }
      Xe.preventDefault(), Xe.stopImmediatePropagation(), ve();
    }, se = () => ve();
    fe.addEventListener("click", ue, !0), fe.addEventListener("pointerdown", se, !0), ze = window.setTimeout(ve, 600);
  }, _ = () => {
    if (v && mr(c)) {
      const M = T.current, Y = O.current;
      if (M && Y && M.isConnected && Y.isConnected) {
        const fe = M.getBoundingClientRect();
        delete Y.dataset.submenuOpen, delete Y.dataset.submenuInert, M.style.visibility = "hidden", Ri(w, Y, fe);
      }
    }
    ae();
  }, B = Gi(), K = Yo(), pe = S(K);
  pe.current = K;
  const A = S(null);
  le(() => {
    var Y;
    const M = {
      label: e,
      activate: () => {
        f(n), u((fe) => fe.includes(n) ? fe : [...fe, n]);
      },
      submenu: !0
    };
    return A.current = M, (Y = pe.current) == null ? void 0 : Y.register(M);
  }, []);
  const ee = K && A.current ? K.items.indexOf(A.current) : -1, ke = ee >= 0 && ee === K.highlightedIndex, me = Q(() => {
    const M = k.current;
    if (!M) return null;
    const Y = M.getBoundingClientRect();
    return { left: Y.left, top: Y.top, width: Y.width, height: Y.height };
  }, []), Ae = Yi({
    visible: h,
    /* Replace owns the transition (FLIP via playRectMorph on both edges);
       the generic scale/fade would fight it. Desktop side flyouts keep it. */
    morph: c && !v,
    anchor: me,
    onClosed: () => P(!1)
  }), Oe = S(() => {
  }), $e = S(() => {
  }), Ce = S(() => {
  });
  Uo(h && b, B, Oe, {
    onCloseSub: () => {
      _(), K && ee >= 0 && K.setHighlighted(ee, "keyboard");
    }
  });
  const z = S(d);
  z.current = d, le(() => {
    h && (z.current === n ? (B.setHighlighted(0, "keyboard"), requestAnimationFrame(() => {
      var M;
      return (M = T.current) == null ? void 0 : M.focus();
    }), f(null)) : B.setHighlighted(-1, "keyboard"));
  }, [h]), Go(h, $e), Jo(h, B, Oe, T, !b, Ce), le(() => {
    if (!y || !h) return;
    const M = k.current, Y = (M == null ? void 0 : M.closest("[data-submenu-panel]")) ?? (M == null ? void 0 : M.closest('[role="menu"]'));
    if (Y)
      return Y.dataset.submenuOpen = "accordion", () => {
        delete Y.dataset.submenuOpen;
      };
  }, [y, h]);
  const [ne, Z] = ie(null);
  tt(() => {
    const M = T.current;
    if (!M) return;
    const Y = () => {
      const ve = E.current;
      if (!ve) {
        M.style.removeProperty("--ui-submenu-sticky-top");
        return;
      }
      const ue = getComputedStyle(ve), se = (parseFloat(ue.top) || 0) + ve.getBoundingClientRect().height + (parseFloat(ue.marginBottom) || 0);
      M.style.setProperty("--ui-submenu-sticky-top", `${Math.max(0, se)}px`);
    };
    Y();
    const fe = E.current;
    if (!fe) return () => {
      M.style.removeProperty("--ui-submenu-sticky-top");
    };
    const ze = new ResizeObserver(Y);
    return ze.observe(fe), () => {
      ze.disconnect(), M.style.removeProperty("--ui-submenu-sticky-top");
    };
  }, [h, ne, W]), le(() => {
    if (!h || !W) return;
    const M = T.current;
    if (M)
      return Ho(M);
  }, [h, W, ne]), tt(() => {
    if (!h || !qe || y) {
      Z(null);
      return;
    }
    const M = k.current, Y = M == null ? void 0 : M.closest('[role="menu"]');
    if (!M || !Y) return;
    O.current = Y;
    const fe = M.getBoundingClientRect(), ze = Y.getBoundingClientRect(), ve = parseInt(getComputedStyle(Y).zIndex, 10) || 0;
    Z({
      presentation: "replace",
      sideOffset: ze.left - fe.right,
      alignOffset: ze.top - fe.top,
      width: ze.width,
      childZ: ve + 2
    }), Y.dataset.submenuOpen = "replace", T.current && mr(c) && (T.current.style.visibility = "hidden");
    const ue = window.setTimeout(() => {
      Y.isConnected && (Y.dataset.submenuInert = "replace");
    }, 320);
    return () => {
      window.clearTimeout(ue), delete Y.dataset.submenuOpen, delete Y.dataset.submenuInert, O.current === Y && (O.current = null);
    };
  }, [h, m]), tt(() => {
    if (!h || !v || !ne || !W || !mr(c)) return;
    const M = T.current, Y = O.current;
    if (!M || !Y) return;
    M.style.visibility = "hidden";
    let fe = 0, ze = 0;
    return fe = requestAnimationFrame(() => {
      ze = requestAnimationFrame(() => {
        if (!M.isConnected || !Y.isConnected) return;
        const ve = Y.getBoundingClientRect();
        !ve.width || !ve.height || (M.style.visibility = "visible", Ri(F, M, ve));
      });
    }), () => {
      cancelAnimationFrame(fe), cancelAnimationFrame(ze);
    };
  }, [h, v, ne, W]), at.useLayoutEffect(() => {
    var Y;
    if (!h || B.highlightedIndex < 0 || B.pointerDriven) return;
    const M = (Y = T.current) == null ? void 0 : Y.querySelector(`[data-ei="${B.highlightedIndex}"]`);
    Tn(M, "nearest", T.current);
  }, [h, B.highlightedIndex, B.pointerDriven]);
  const be = S(null), Se = Q((M) => {
    var Y;
    if (M) {
      M.addEventListener("keydown", Oe.current, { capture: !0 }), M.addEventListener("wheel", $e.current, { passive: !1 });
      const fe = M.ownerDocument;
      be.current = fe, fe.addEventListener("keydown", Ce.current, { capture: !0 });
    } else
      (Y = be.current) == null || Y.removeEventListener("keydown", Ce.current, { capture: !0 }), be.current = null;
    T.current = M, V(!!M), Ae(M);
  }, [Ae]), Ie = it(), Te = { padding: `${q(8, 12, Ie)}px ${q(12, 16, Ie)}px`, fontSize: q(12, 14, Ie) }, ht = `w-full text-left rounded flex items-center gap-2 outline-none cursor-pointer select-none justify-between ui-item${ke ? " ui-item-highlighted" : ""}${ce ? " ui-sub-closing" : ""}`, Ve = `ui-menu rounded-lg shadow-xl z-[210] p-1 flex flex-col select-none max-h-[min(85vh,calc(100dvh-16px))] overflow-y-auto min-w-0 scrollbar-custom ${r || "w-48"} ${s || ""}`;
  return /* @__PURE__ */ I(rt.Sub, { open: h || L, onOpenChange: (M) => u((Y) => {
    if (!M) {
      const fe = Y.indexOf(n);
      return fe >= 0 ? Y.slice(0, fe) : Y;
    }
    return Y.includes(n) ? Y : [...Y, n];
  }), children: [
    /* @__PURE__ */ I(
      rt.SubTrigger,
      {
        ref: k,
        "data-ei": ee >= 0 ? ee : void 0,
        "data-submenu-header": qe ? "true" : void 0,
        style: Te,
        className: ht,
        onTouchStart: () => {
        },
        onPointerEnter: () => {
          K && ee >= 0 && K.setHighlighted(ee, "pointer");
        },
        onPointerDown: (M) => {
          M.pointerType === "pen" ? (M.preventDefault(), u((Y) => h ? Y.slice(0, Y.indexOf(n)) : [...Y, n])) : v && M.pointerType === "touch" && (D.current = { x: M.clientX, y: M.clientY });
        },
        onPointerUp: (M) => {
          if (!v || M.pointerType !== "touch") return;
          const Y = D.current;
          D.current = null, !(!Y || h) && (Math.hypot(M.clientX - Y.x, M.clientY - Y.y) > 8 || (f(null), oe(M.clientX, M.clientY), u((fe) => fe.includes(n) ? fe : [...fe, n])));
        },
        onPointerCancel: () => {
          D.current = null;
        },
        onClick: (M) => {
          if (Fl(M.currentTarget, M)) {
            M.preventDefault();
            return;
          }
          !y || !h || (M.preventDefault(), M.stopPropagation(), _());
        },
        children: [
          i === "left" && /* @__PURE__ */ p(Ti, { className: "w-3 h-3 ui-icon rotate-180 order-first" }),
          /* @__PURE__ */ I("span", { className: "flex items-center gap-2", children: [
            t && /* @__PURE__ */ p("span", { className: "ui-icon shrink-0", children: t }),
            e
          ] }),
          i === "right" && /* @__PURE__ */ p(Ti, { className: "w-3 h-3 ui-icon" })
        ]
      }
    ),
    y && h && /* The accordion body: rendered INLINE in the parent card, below the
    reordered header row. No portal, no positioning — the card simply
    grows and the panel fades/slides in. */
    /* @__PURE__ */ p("div", { "data-submenu-panel": !0, className: "ui-submenu-panel", children: o }),
    !y && /* @__PURE__ */ p(rt.Portal, { container: C ?? void 0, children: /* @__PURE__ */ p(
      rt.SubContent,
      {
        ref: Se,
        ...x,
        "data-submenu-content": !0,
        "data-submenu-presentation": ne == null ? void 0 : ne.presentation,
        className: Ve,
        align: ne ? "start" : void 0,
        sideOffset: ne ? ne.sideOffset : 8,
        alignOffset: ne ? ne.alignOffset : -4,
        collisionPadding: 8,
        style: ne ? { width: ne.width, zIndex: ne.childZ } : void 0,
        onPointerLeave: B.pointerLeave,
        onFocusOutside: (M) => {
          const Y = M.target, fe = T.current;
          if (!Y || !fe) return;
          const ze = Y.closest('[role="menu"], [data-radix-menu-content], [data-radix-popper-content-wrapper]');
          if (!ze) return;
          if (fe.contains(Y) || fe.contains(ze)) {
            M.preventDefault();
            return;
          }
          const ve = ze.getAttribute("aria-labelledby"), ue = ve ? Y.ownerDocument.getElementById(ve) : null;
          ue && fe.contains(ue) && M.preventDefault();
        },
        children: /* @__PURE__ */ I(ti.Provider, { value: B, children: [
          ne && /* Back is a NORMAL menu item (same row height/padding as every
          other row), pinned above the scrolling list with the standard
          divider beneath it. It names the immediate parent. */
          /* @__PURE__ */ p(
            "div",
            {
              ref: E,
              "data-submenu-back": !0,
              className: "sticky -top-1 z-10 -mx-1 -mt-1 mb-1 shrink-0 border-b border-[color:var(--ui-sep)] bg-[var(--ui-menu-bg)]",
              children: /* @__PURE__ */ p(
                fr,
                {
                  keepOpen: !0,
                  onClick: _,
                  icon: /* @__PURE__ */ p(kl, { className: "h-3.5 w-3.5 shrink-0" }),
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
const ir = 8, bg = ({ open: n, x: e, y: t, onClose: r, children: i, containerRef: o, label: s = "Context menu", theme: l, morph: a = !0 }) => {
  const u = Wt(), c = l ? { theme: l, attrs: { "data-theme": l } } : u ? _l(void 0, u) : { theme: "light", attrs: { "data-theme": "light" } }, { theme: d } = c, f = it(), h = q(12, 14, f), m = S(null), y = Qr(), [v, b] = ie(!1), [x, C] = ie([]), [k, T] = ie(null), E = Gi();
  le(() => {
    if (n)
      return E.setHighlighted(-1, "keyboard"), Hl(r);
  }, [n, r]);
  const O = S({ left: e, top: t });
  n && (O.current = { left: e, top: t });
  const F = Q(() => ({ left: O.current.left, top: O.current.top, width: 0, height: 0 }), []), w = Yi({
    visible: !0,
    morph: a,
    anchor: F,
    cloneOnUnmount: !0
  }), D = S(() => {
  }), L = S(() => {
  }), P = S(() => {
  });
  Uo(n, E, D), tt(() => {
    if (!n || E.highlightedIndex < 0 || E.pointerDriven) return;
    const oe = m.current;
    Tn(
      oe == null ? void 0 : oe.querySelector(`[data-ei="${E.highlightedIndex}"]`),
      "nearest",
      oe
    );
  }, [n, E.highlightedIndex, E.pointerDriven]), Go(n, L), Jo(n, E, D, m, x.length > 0, P);
  const W = S(null), V = Q((oe) => {
    var _;
    if (oe) {
      oe.addEventListener("keydown", D.current, { capture: !0 }), oe.addEventListener("wheel", L.current, { passive: !1 });
      const B = oe.ownerDocument;
      W.current = B, B.addEventListener("keydown", P.current, { capture: !0 });
    } else
      (_ = W.current) == null || _.removeEventListener("keydown", P.current, { capture: !0 }), W.current = null;
    m.current = oe, b(!!oe), w(oe);
  }, [w]), [ce, ae] = ie(null);
  return tt(() => {
    var z;
    if (!n || !v || !m.current) return;
    const oe = m.current, _ = oe.offsetWidth, B = oe.offsetHeight, K = y ?? null, pe = K ? Ll(K) : { x: 0, y: 0, width: 0, height: 0 }, A = K ? Pl(K.document) : { left: 0, right: 0, top: 0, bottom: 0 }, ee = (z = o == null ? void 0 : o.current) == null ? void 0 : z.getBoundingClientRect(), ke = (ee ? ee.right : pe.x + pe.width) - A.right, me = (ee ? ee.bottom : pe.y + pe.height) - A.bottom, Ae = (ee ? ee.left : pe.x) + A.left, Oe = (ee ? ee.top : pe.y) + A.top;
    let $e = Math.max(Oe + ir, O.current.top), Ce = Math.max(Ae + ir, O.current.left);
    Ce + _ > ke && (Ce = Math.max(Ae + ir, ke - _ - ir)), $e + B > me && ($e = Math.max(Oe + ir, me - B - ir)), ae({ left: Ce, top: $e });
  }, [n, v, e, t, o]), n ? /* @__PURE__ */ I(rt.Root, { open: n, onOpenChange: (oe) => {
    oe || r();
  }, modal: !1, children: [
    /* @__PURE__ */ p(rt.Trigger, { asChild: !0, children: /* @__PURE__ */ p("span", { style: { position: "fixed", inset: 0 }, "aria-hidden": "true" }) }),
    /* @__PURE__ */ p(rt.Portal, { children: /* @__PURE__ */ p(_o.Provider, { value: d, children: /* @__PURE__ */ p(Wo.Provider, { value: c.attrs, children: /* @__PURE__ */ p(Vo.Provider, { value: { chain: x, setChain: C, morph: a, keyboardOpened: k, setKeyboardOpened: T }, children: /* @__PURE__ */ p(ti.Provider, { value: E, children: /* @__PURE__ */ p(
      rt.Content,
      {
        ref: V,
        ...c.attrs,
        "aria-label": s,
        "aria-labelledby": void 0,
        "data-ui-fixed": !0,
        className: "fixed ui-menu rounded-lg shadow-xl p-1 z-[9999] min-w-[180px] max-h-[85vh] overflow-y-auto scrollbar-custom",
        style: {
          fontSize: h,
          left: (ce == null ? void 0 : ce.left) ?? O.current.left,
          top: (ce == null ? void 0 : ce.top) ?? O.current.top,
          touchAction: "manipulation"
        },
        onPointerLeave: E.pointerLeave,
        children: i
      }
    ) }) }) }) }) })
  ] }) : null;
}, vg = ({ onClick: n, variant: e = "default", icon: t, disabled: r = !1, selected: i = !1, trailing: o, children: s }) => {
  const l = it(), a = { padding: `${q(8, 12, l)}px ${q(12, 16, l)}px`, fontSize: q(12, 14, l) }, u = Yo(), c = S(u);
  c.current = u;
  const d = S(null), f = Bl();
  le(() => {
    var v;
    const y = { label: Zl(s), activate: () => {
      r || n();
    } };
    return d.current = y, (v = c.current) == null ? void 0 : v.register(y);
  }, []);
  const h = u && d.current ? u.items.indexOf(d.current) : -1, m = !r && h >= 0 && h === u.highlightedIndex;
  return /* @__PURE__ */ I(
    rt.Item,
    {
      "data-ei": h >= 0 ? h : void 0,
      onClick: (y) => {
        if (!r) {
          if (f.takeGhost()) {
            y.preventDefault();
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
}, xg = () => /* @__PURE__ */ p(rt.Separator, { className: "ui-sep my-1" }), wg = (n) => /* @__PURE__ */ p(na, { ...n, width: n.width || "min-w-[180px]!", contentClassName: "z-[10000]" }), et = 8, ra = "[data-modal-stack]", ki = 0.94;
function Is({
  iconSize: n,
  boxSize: e,
  marginY: t,
  marginRight: r
}) {
  return /* @__PURE__ */ p(
    Vn.Close,
    {
      "data-modal-close": !0,
      "aria-label": "Close",
      title: "Close",
      style: { width: e, height: e, marginTop: t, marginBottom: t, marginRight: r },
      className: "cursor-pointer inline-flex items-center justify-center shrink-0 rounded-md text-[color:var(--ui-modal-muted)] hover:text-[color:var(--ui-modal-title)] transition-colors",
      children: /* @__PURE__ */ p(Qn, { "aria-hidden": "true", style: { width: n, height: n } })
    }
  );
}
function or() {
  return typeof window < "u" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
function $n(n) {
  if (!n) return { top: 0, height: 0, bottom: 0 };
  const e = n.visualViewport, t = e ? e.offsetTop : 0, r = e ? e.height : n.innerHeight;
  return { top: t, height: r, bottom: t + r };
}
function ud(n, e, t) {
  const r = ++n.current;
  e.style.transition = "none", e.style.transformOrigin = "center", e.style.transform = `scale(${ki})`, e.getBoundingClientRect(), requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      n.current === r && (e.style.transition = `transform ${Ft}ms ${Bn}`, e.style.transform = "none", window.setTimeout(() => {
        n.current === r && (e.style.transition = "", e.style.transform = "", e.style.transformOrigin = "", t());
      }, Ft + 60));
    });
  });
}
function Rs(n, e, t) {
  const r = ++n.current, i = e.getBoundingClientRect(), o = 1 - ki, s = { left: i.left + i.width * o / 2, top: i.top + i.height * o / 2, width: i.width * ki, height: i.height * ki };
  e.style.transition = `transform ${Ft}ms ${Bn}, opacity 170ms ease`, e.style.transformOrigin = "0 0", e.style.transform = Rl(i, s), e.style.opacity = "0", window.setTimeout(() => {
    n.current === r && (e.style.visibility = "hidden", t(), requestAnimationFrame(() => {
      n.current !== r || e.isConnected || (e.style.transition = "", e.style.transform = "", e.style.transformOrigin = "", e.style.opacity = "", e.style.visibility = "");
    }));
  }, Ft + 60);
}
function ao(n) {
  const e = n.parentNode;
  return e ? Array.from(e.children).filter((t) => Gt(t) && t !== n && t.matches(ra) && (t.compareDocumentPosition(n) & Node.DOCUMENT_POSITION_FOLLOWING) !== 0).filter((t) => t.getAttribute("data-state") === "open") : [];
}
function fi(n) {
  const e = n.parentNode;
  return e ? Array.from(e.children).filter((t) => Gt(t) && t !== n && t.matches(ra) && (t.compareDocumentPosition(n) & Node.DOCUMENT_POSITION_PRECEDING) !== 0).filter((t) => t.getAttribute("data-state") === "open") : [];
}
function ia({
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
  const y = Wt(), v = Fo(
    { mode: f, accent: m, surface: h, context: "surface" },
    y
  ), b = v.mode, x = v.surface, C = v.accent, k = S(null), T = S(null), E = S(null), O = it(), F = q(20, 24, O), w = q(10, 12, O), D = q(12, 14, O), L = q(14, 16, O), P = q(20, 24, O), W = q(20, 24, O), V = q(20, 24, O), ce = q(14, 16, O), ae = q(16, 20, O), oe = q(36, 44, O), _ = -(oe - Math.round(D * 1.42)) / 2, B = -(oe - Math.round(L * 1.42)) / 2, K = -(oe - ce) / 2, pe = -(oe - ae) / 2, A = q(10, 12, O), ee = q(12, 14, O), ke = q(8, 10, O), me = q(4, 6, O), Ae = { padding: `${w}px ${F}px` }, Oe = { fontSize: D }, $e = { padding: `${W}px ${P}px 16px ${P}px` }, Ce = { fontSize: L }, z = { padding: `0 ${P}px 16px` }, ne = { padding: `${V}px ${P}px` }, Z = { fontSize: A, padding: `${me}px ${ke}px` }, [be, Se] = ie(!1), Ie = S(null), Te = Q((R) => {
    k.current = R, R && (Ie.current = R), Se(R !== null);
  }, []), ht = Ar(), Ve = Qr(), M = S(Ve);
  M.current = Ve;
  const Y = S(null), fe = S(!1), [ze, ve] = ie(null), ue = S(null), se = S(!1), Le = S(!1), Xe = S(0), ct = S({ w: 0, h: 0 }), nt = S(!1), [j, de] = ie(!1), [He, Re] = ie(!1), De = S(0), Bt = S(!1), [Xt, Vt] = ie(!1), Ht = S(a);
  Ht.current = a;
  const je = S(!1), ot = S(!1), Ct = () => {
    ot.current = !0, de(!0);
  }, wt = () => {
    ot.current = !1, de(!1);
  };
  le(() => {
    n || (ve(null), nt.current = !1, se.current = !1, Re(!1));
  }, [n]), tt(() => {
    if (n && !fe.current) {
      const R = M.current ?? (typeof window < "u" ? window : null), he = (R == null ? void 0 : R.document) ?? (typeof document < "u" ? document : null);
      he && (Ie.current = null, Y.current = Su(he, k.current));
    }
    fe.current = n;
  }, [n]);
  const st = Q((R) => {
    R.preventDefault();
    const he = Y.current;
    if (!he) return;
    const xe = Ie.current;
    xe && (xe.isConnected || (Y.current = null, Cu(he, xe)));
  }, []);
  tt(() => {
    if (!n || nt.current || !be || !k.current) return;
    nt.current = !0;
    const R = k.current.getBoundingClientRect(), he = M.current ?? null, xe = (he == null ? void 0 : he.innerWidth) ?? 0, Pe = $n(he);
    ve({
      left: Math.max(et, Math.min((xe - R.width) / 2, xe - R.width - et)),
      top: Math.max(Pe.top + et, Math.min(Pe.top + (Pe.height - R.height) / 2, Pe.bottom - R.height - et))
    });
  }, [n, be]), tt(() => {
    if (!n || !be || !a || or() || !k.current) return;
    const R = k.current, he = ao(R), xe = he[he.length - 1];
    Ct(), xe ? Ri(De, R, xe.getBoundingClientRect(), wt) : ud(De, R, wt);
  }, [n, be]);
  const Yt = Q(() => {
    if (!c || Bt.current) return;
    const R = k.current, he = !!R && ao(R).length > 0;
    if (!R || !a || or() || he) {
      e();
      return;
    }
    Bt.current = !0, Vt(!0), je.current = !0, Ct(), Rs(De, R, () => {
      Bt.current = !1, Vt(!1), wt(), e();
    });
  }, [a, e, c]), Dt = Q(() => {
    const R = k.current;
    if (!R || je.current || !Ht.current || or() || ao(R).length > 0) return;
    const he = R.ownerDocument, xe = R.cloneNode(!0);
    xe.removeAttribute("data-modal-stack"), xe.removeAttribute("data-state"), xe.removeAttribute("role"), xe.removeAttribute("data-aria-hidden"), xe.removeAttribute("tabindex"), xe.setAttribute("aria-hidden", "true"), xe.style.pointerEvents = "none", he.body.appendChild(xe), Rs({ current: 0 }, xe, () => {
      xe.isConnected && xe.remove();
    });
  }, []);
  tt(() => () => Dt(), [Dt]);
  const Kt = S(n);
  tt(() => {
    const R = Kt.current;
    Kt.current = n, R && !n && Dt();
  }, [n, be, Dt]), le(() => {
    if (!n || !be || !a || !k.current) return;
    const R = k.current, he = R.parentNode;
    if (!he) return;
    let xe = 0, Pe = null, Fe = !1;
    const we = () => {
      xe = 0;
      const Ye = fi(R);
      if (Ye.length > 0)
        R.style.opacity = "", R.style.pointerEvents = "", Pe = Ye[Ye.length - 1].getBoundingClientRect(), Fe = !0, xe = requestAnimationFrame(we);
      else if (Fe) {
        Fe = !1, Pe && !or() && (Ct(), Ri(De, R, Pe, wt)), Pe = null;
        const Nt = M.current ?? null;
        Nt == null || Nt.setTimeout(() => {
          !R || !R.isConnected || getComputedStyle(R).opacity !== "1" && (R.style.opacity = "1", R.style.pointerEvents = "");
        }, 240);
      }
    }, Ze = new MutationObserver(() => {
      !xe && fi(R).length > 0 && (xe = requestAnimationFrame(we));
    });
    return Ze.observe(he, { childList: !0 }), () => {
      Ze.disconnect(), xe && cancelAnimationFrame(xe);
    };
  }, [n, be]), le(() => {
    if (!be || !a || or() || !k.current) return;
    const R = k.current;
    let he = Math.round(R.getBoundingClientRect().height), xe = !1;
    const Pe = new ResizeObserver(() => {
      if (!R.isConnected) return;
      const Fe = Math.round(R.getBoundingClientRect().height);
      if (!xe) {
        xe = !0, he = Fe;
        return;
      }
      if (Math.abs(Fe - he) < 1) return;
      if (ue.current || Bt.current || fi(R).length > 0) {
        he = Fe;
        return;
      }
      if (ot.current) return;
      const we = he;
      he = Fe, Ct();
      const Ze = R.getBoundingClientRect(), Ye = $n(M.current ?? null), Nt = !se.current && !Le.current, Zt = Nt ? Ye.top + (Ye.height - we) / 2 : Ze.top, Ke = Nt ? Ye.top + (Ye.height - Fe) / 2 : Ze.top;
      R.style.transition = "none", R.style.height = `${we}px`, Nt && (R.style.top = `${Zt}px`), T.current && (T.current.style.overflow = "hidden"), R.getBoundingClientRect(), requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          R.style.height === `${we}px` && (R.style.transition = `height ${Ft}ms ${Bn}${Nt ? `, top ${Ft}ms ${Bn}` : ""}`, R.style.height = `${Fe}px`, Nt && (R.style.top = `${Ke}px`), window.setTimeout(() => {
            R.style.height === `${Fe}px` && (R.style.transition = "", R.style.height = "", T.current && (T.current.style.overflow = ""), Nt && ve({ left: Ze.left, top: Ke }), wt());
          }, Ft + 60));
        });
      });
    });
    return Pe.observe(R), () => Pe.disconnect();
  }, [be]), le(() => {
    if (!be || !k.current || a && !or()) return;
    const R = k.current, he = new ResizeObserver(() => {
      if (!R.isConnected || ue.current || Bt.current || Le.current || fi(R).length > 0) return;
      const xe = M.current ?? null, Pe = $n(xe), Fe = (xe == null ? void 0 : xe.innerWidth) ?? 0, we = R.getBoundingClientRect(), Ze = Math.max(Pe.top + et, Math.min(we.top, Pe.bottom - we.height - et)), Ye = Math.max(et, Math.min(we.left, Fe - we.width - et));
      (Math.abs(Ze - we.top) > 0.5 || Math.abs(Ye - we.left) > 0.5) && ve({ left: Ye, top: Ze });
    });
    return he.observe(R), () => he.disconnect();
  }, [be, a]);
  const _t = Q(() => {
    const R = k.current;
    if (!R) return null;
    const he = R.getBoundingClientRect();
    return { left: he.left, top: he.top, width: he.width, height: he.height };
  }, []), $ = Q((R, he) => {
    const xe = M.current ?? null, Pe = (xe == null ? void 0 : xe.innerWidth) ?? 0, Fe = $n(xe), we = _t(), Ze = we ? we.width : Math.min(Pe - et * 2, 576), Ye = we ? we.height : Math.min(Fe.height - et * 2, 400);
    return {
      left: Math.max(et, Math.min(R, Pe - Ze - et)),
      top: Math.max(Fe.top + et, Math.min(he, Fe.bottom - Ye - et))
    };
  }, [_t]);
  le(() => {
    if (!n) return;
    const R = M.current ?? null, he = (R == null ? void 0 : R.visualViewport) ?? null;
    if (!R || !he) return;
    const xe = 120;
    Le.current = !1, ct.current = { w: R.innerWidth, h: R.innerHeight };
    let Pe = 0;
    const Fe = () => {
      if (Bt.current || ue.current) return;
      const Ze = (R == null ? void 0 : R.innerHeight) ?? 0, Ye = (R == null ? void 0 : R.innerWidth) ?? 0, Zt = $n(R).height < Ze - xe, Ke = Ze < ct.current.h - xe && Ye === ct.current.w;
      Zt || Ke ? (Le.current = !0, Xe.current && (clearTimeout(Xe.current), Xe.current = 0)) : Xe.current || (Xe.current = (R == null ? void 0 : R.setTimeout(() => {
        Le.current = !1, Xe.current = 0, Re(!1);
      }, 600)) ?? 0), Re(Le.current), !Pe && (Pe = requestAnimationFrame(() => {
        var In;
        Pe = 0;
        const It = k.current;
        if (!It) return;
        const mt = $n(M.current ?? null), gt = It.getBoundingClientRect(), xn = ((In = M.current) == null ? void 0 : In.innerWidth) ?? 0, Mn = (R == null ? void 0 : R.innerHeight) ?? 0, ft = mt.height < Mn - xe || Mn < ct.current.h - xe && (R == null ? void 0 : R.innerWidth) === ct.current.w;
        ct.current = { w: (R == null ? void 0 : R.innerWidth) ?? 0, h: Mn };
        const un = gt.top >= mt.top + et && gt.bottom <= mt.bottom - et, An = () => {
          ve({
            left: Math.max(et, Math.min((xn - gt.width) / 2, xn - gt.width - et)),
            top: Math.max(mt.top + et, Math.min(mt.top + (mt.height - gt.height) / 2, mt.bottom - gt.height - et))
          });
        };
        if (ft && !qe) {
          if (se.current) {
            un || ve($(gt.left, gt.top));
            return;
          }
          if (un) return;
          An();
          return;
        }
        if (!Le.current) {
          if (se.current) {
            un || ve($(gt.left, gt.top));
            return;
          }
          un || An();
        }
      }));
    };
    he.addEventListener("resize", Fe), he.addEventListener("scroll", Fe);
    const we = () => {
      Bt.current || ue.current || Pe || (Pe = requestAnimationFrame(() => {
        Pe = 0;
        const Ze = k.current;
        if (!Ze) return;
        const Ye = M.current ?? null, Nt = $n(Ye), Zt = (Ye == null ? void 0 : Ye.innerWidth) ?? 0, Ke = Ze.getBoundingClientRect();
        if (se.current) {
          ve($(Ke.left, Ke.top));
          return;
        }
        ve({
          left: Math.max(et, Math.min((Zt - Ke.width) / 2, Zt - Ke.width - et)),
          top: Math.max(Nt.top + et, Math.min(Nt.top + (Nt.height - Ke.height) / 2, Nt.bottom - Ke.height - et))
        });
      }));
    };
    return R.addEventListener("orientationchange", we), () => {
      he.removeEventListener("resize", Fe), he.removeEventListener("scroll", Fe), R.removeEventListener("orientationchange", we), Pe && cancelAnimationFrame(Pe), Xe.current && clearTimeout(Xe.current);
    };
  }, [n, $]);
  const J = Q((R) => {
    if (R.target.closest("button")) return;
    se.current = !0;
    const he = _t();
    he && (ve($(he.left, he.top)), ue.current = { startX: R.clientX, startY: R.clientY, posX: he.left, posY: he.top }, R.target.setPointerCapture(R.pointerId));
  }, [_t, $]), Ne = Q((R) => {
    const he = ue.current;
    he && (R.preventDefault(), ve($(he.posX + R.clientX - he.startX, he.posY + R.clientY - he.startY)));
  }, [$]), Je = Q(() => {
    ue.current = null;
  }, []), Ee = ue.current !== null, ut = Q(() => {
    se.current = !1;
    const R = M.current ?? null, he = $n(R), xe = (R == null ? void 0 : R.innerWidth) ?? 0, Pe = k.current, Fe = Pe ? Pe.getBoundingClientRect() : { width: 0, height: 0 };
    ve({
      left: Math.max(et, Math.min((xe - Fe.width) / 2, xe - Fe.width - et)),
      top: Math.max(he.top + et, Math.min(he.top + (he.height - Fe.height) / 2, he.bottom - Fe.height - et))
    });
  }, []), lt = S(0), dt = Q(() => {
    const R = Date.now();
    R - lt.current < 300 ? (lt.current = 0, ut()) : lt.current = R;
  }, [ut]), $t = ze !== null, gn = $t ? "" : "left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2", nn = `${i ? `${i} w-full` : "max-w-xl w-full"}`, Kn = {
    ...$t ? { left: ze.left, top: ze.top } : {},
    width: `min(100%, calc(100dvw - ${et * 2}px))`,
    /* Keyboard up: drop the max-height clamp entirely so the modal can exit
       the visible viewport at its natural size instead of being compressed. */
    ...He ? {} : { maxHeight: `calc(100dvh - ${et * 2}px)` }
  }, cn = Q((R) => {
    if (R.key !== "Enter" || R.shiftKey || R.metaKey || R.ctrlKey || R.altKey) return;
    const he = R.target, xe = E.current;
    if (!(!!he.closest("[data-modal-close]") || !!xe && xe.contains(he) && !!he.closest('button, a, [role="button"]')) && he.closest('input, textarea, select, button, a, [contenteditable], [role="button"], [role="menuitem"], [role="option"], [role="radio"], [role="checkbox"]') || document.querySelector('[data-radix-menu-content][data-state="open"], [data-radix-popper-content-wrapper][data-state="open"]') || !xe) return;
    const Fe = Array.from(xe.querySelectorAll("button[data-modal-confirm]")), we = Fe.length > 0 ? Fe : Array.from(xe.querySelectorAll("button")), Ze = we[we.length - 1];
    !Ze || Ze.disabled || (R.preventDefault(), Ze.click());
  }, []);
  return /* @__PURE__ */ p(Bo, { theme: v, children: /* @__PURE__ */ p(Vn.Root, { open: n, onOpenChange: (R) => {
    R || Yt();
  }, children: /* @__PURE__ */ I(Vn.Portal, { container: ht ?? void 0, children: [
    /* @__PURE__ */ p(
      Vn.Overlay,
      {
        className: `ui-modal-overlay fixed inset-0 z-[9999]${Xt ? " ui-modal-overlay-closing" : ""}`,
        style: { touchAction: "manipulation" },
        onTouchEnd: (R) => {
          document.querySelector('[data-radix-menu-content][data-state="open"], [data-radix-popper-content-wrapper][data-state="open"]') || (R.preventDefault(), d && Yt());
        }
      }
    ),
    /* @__PURE__ */ I(
      Vn.Content,
      {
        ref: Te,
        "aria-modal": "true",
        onCloseAutoFocus: st,
        onKeyDown: cn,
        onInteractOutside: (R) => {
          d || R.preventDefault();
        },
        "data-modal-stack": !0,
        "data-mode": b,
        "data-accent": C,
        "data-surface": x,
        className: `ui-modal fixed z-[10000] bg-[var(--ui-modal-bg)] border border-[color:var(--ui-modal-border)] rounded-lg shadow-xl overflow-hidden flex flex-col focus:outline-none ${gn} ${nn}`,
        style: { touchAction: "manipulation", colorScheme: b, ...Object.keys(Kn).length > 0 ? Kn : {} },
        children: [
          u ? /* @__PURE__ */ I(
            "div",
            {
              style: $e,
              className: `flex items-center justify-between ${Ee ? "cursor-grabbing" : "cursor-grab"}`,
              "data-testid": "modal-header",
              onPointerDown: (R) => {
                j || J(R);
              },
              onPointerMove: Ne,
              onPointerUp: Je,
              onClick: dt,
              children: [
                /* @__PURE__ */ p(Vn.Title, { style: Ce, className: "font-bold text-[color:var(--ui-modal-title)] truncate", children: t }),
                c && /* @__PURE__ */ p(
                  Is,
                  {
                    iconSize: ae,
                    boxSize: oe,
                    marginY: B,
                    marginRight: pe
                  }
                )
              ]
            }
          ) : /* @__PURE__ */ I(
            "div",
            {
              style: Ae,
              className: `ui-modal-header flex items-center justify-between border-b border-[color:var(--ui-modal-header-border)] shrink-0 bg-[var(--ui-modal-header-bg)] ${Ee ? "cursor-grabbing" : "cursor-grab"}`,
              "data-testid": "modal-header",
              onPointerDown: (R) => {
                j || J(R);
              },
              onPointerMove: Ne,
              onPointerUp: Je,
              onClick: dt,
              children: [
                /* @__PURE__ */ I("div", { className: "flex items-center gap-2 min-w-0", children: [
                  r && /* @__PURE__ */ p("span", { className: "text-[color:var(--ui-modal-icon)] shrink-0", children: r }),
                  /* @__PURE__ */ p(Vn.Title, { style: Oe, className: "font-bold text-[color:var(--ui-modal-title)] truncate", children: t })
                ] }),
                /* @__PURE__ */ I("div", { className: "flex items-center gap-2", children: [
                  l && /* @__PURE__ */ I("button", { onClick: l, style: Z, className: "cursor-pointer flex items-center gap-1 text-[color:var(--ui-modal-muted)] hover:text-[color:var(--ui-modal-muted-hover)] transition-colors bg-[var(--ui-modal-control-bg)] hover:bg-[var(--ui-modal-control-hover-bg)] rounded shrink-0", children: [
                    /* @__PURE__ */ p(jr, { style: { width: ee, height: ee } }),
                    "Reset"
                  ] }),
                  c && /* @__PURE__ */ p(
                    Is,
                    {
                      iconSize: ce,
                      boxSize: oe,
                      marginY: _,
                      marginRight: K
                    }
                  )
                ] })
              ]
            }
          ),
          /* @__PURE__ */ p("div", { ref: T, "data-testid": "modal-body", style: u ? z : void 0, className: "overflow-y-auto flex-1 bg-[var(--ui-modal-body-bg)] text-[color:var(--ui-modal-body-text)]", children: s }),
          o && /* @__PURE__ */ p("div", { ref: E, style: u ? ne : void 0, className: u ? "" : "shrink-0", children: u ? /* @__PURE__ */ p("div", { className: "flex items-center justify-end gap-2", children: o }) : o })
        ]
      }
    )
  ] }) }) });
}
function dd({ children: n }) {
  const e = it(), t = q(20, 24, e), r = q(8, 12, e);
  return /* @__PURE__ */ p("div", { className: "flex items-center justify-end gap-3 border-t border-[color:var(--ui-modal-border)] bg-[var(--ui-modal-footer-bg)]", style: { padding: `${r}px ${t}px` }, children: n });
}
const fd = "inline-flex items-center gap-2 rounded-lg text-xs transition cursor-pointer select-none whitespace-nowrap active:shadow-[inset_0_0_0_2px_var(--ui-panel-bg)]", hd = {
  zinc: "bg-[var(--ui-btn-solid-bg)] text-[color:var(--ui-btn-solid-text)] font-semibold border border-[color:var(--ui-btn-solid-border)] hover:bg-[var(--ui-btn-solid-hover-bg)] hover:border-[color:var(--ui-btn-solid-hover-border)] disabled:opacity-40 disabled:cursor-not-allowed",
  accent: "bg-[var(--ui-accent-solid)] text-[color:var(--ui-accent-action-text)] font-semibold border border-transparent hover:bg-[var(--ui-accent-solid-hover)] disabled:opacity-40 disabled:cursor-not-allowed",
  danger: "bg-[var(--ui-danger-solid)] text-white font-semibold border border-[color:var(--ui-danger-solid)] hover:bg-[var(--ui-danger-solid-hover)] disabled:opacity-40 disabled:cursor-not-allowed"
}, pd = {
  /* Transparent border on every variant — auto-height buttons add the border
     to their height, so the bordered hero would otherwise be 2px taller. */
  ghost: "border border-transparent text-[color:var(--ui-text-muted)] font-medium hover:bg-[var(--ui-footer-ghost-hover-bg)] hover:text-[color:var(--ui-text-strong)] disabled:opacity-50",
  danger: "border border-transparent text-[color:var(--ui-danger-text)] font-medium hover:bg-[var(--ui-danger-hover-bg)] hover:text-[color:var(--ui-danger-hover-text)] disabled:opacity-50",
  "danger-solid": "border border-transparent bg-[var(--ui-danger-solid)] text-white font-semibold hover:bg-[var(--ui-danger-solid-hover)] disabled:opacity-40 disabled:cursor-not-allowed"
};
function Pr({
  variant: n = "hero",
  tone: e = "zinc",
  className: t = "",
  type: r = "button",
  ...i
}) {
  const o = On({ px: 24, py: 8, fs: 12 }, { px: 28, py: 10, fs: 14 });
  return /* @__PURE__ */ p(
    "button",
    {
      type: r,
      style: o,
      className: `${fd} ${n === "hero" ? hd[e] : pd[n]} ${t}`,
      ...i
    }
  );
}
function qr(n = "md") {
  const e = qe && El() > 0;
  return n === "sm" ? `${e ? "px-3 py-2 text-sm" : "px-2 py-1.5 text-xs"} ui-input` : `${e ? "px-4 py-3 text-sm" : "px-3 py-1.5 text-xs"} ui-input`;
}
function oa(n = "md") {
  return n === "sm" ? On({ px: 8, py: 6, fs: 12 }, { px: 12, py: 8, fs: 14 }) : On({ px: 10, py: 5, fs: 12 }, { px: 14, py: 9, fs: 14 });
}
const sa = vn(null);
function kg() {
  const n = bn(sa);
  if (!n) throw new Error("useDialog must be used within DialogProvider");
  return n;
}
function Sg({ children: n, theme: e, accent: t, surface: r }) {
  const [i, o] = ie(null), [s, l] = ie(!1), a = S(null), u = it(), c = q(16, 20, u), d = q(12, 14, u), f = oa(), h = S(i);
  h.current = i;
  const m = Q(() => {
    const T = h.current;
    T && (T.kind === "confirm" ? T.resolve(!1) : T.kind === "prompt" ? T.resolve(null) : T.resolve());
  }, []), y = Q((T) => {
    if (T.suppressKey) {
      const E = localStorage.getItem(T.suppressKey);
      if (E && Date.now() < parseInt(E, 10))
        return Promise.resolve(!0);
    }
    return new Promise((E) => {
      m(), l(!1), o({ kind: "confirm", options: T, resolve: E });
    });
  }, [m]), v = Q((T) => new Promise((E) => {
    m(), o({ kind: "prompt", options: T, resolve: E });
  }), [m]), b = Q((T) => new Promise((E) => {
    m(), o({ kind: "alert", options: T, resolve: E });
  }), [m]);
  le(() => {
    if (i) {
      const T = setTimeout(() => {
        var E;
        return (E = a.current) == null ? void 0 : E.focus();
      }, 50);
      return () => clearTimeout(T);
    }
  }, [i]);
  const x = Q(() => {
    var T, E;
    if (i) {
      if (i.kind === "confirm") {
        const O = i.options;
        O.suppressKey && s && localStorage.setItem(O.suppressKey, String(Date.now() + 864e5)), i.resolve(!0);
      } else i.kind === "prompt" ? i.resolve(((E = (T = a.current) == null ? void 0 : T.value) == null ? void 0 : E.trim()) || null) : i.resolve();
      o(null);
    }
  }, [i, s]), C = i !== null;
  le(() => {
    if (!C) return;
    const T = (E) => {
      E.key !== "Enter" || E.shiftKey || E.metaKey || E.ctrlKey || E.altKey || (E.preventDefault(), E.stopImmediatePropagation(), !tn(E) && x());
    };
    return document.addEventListener("keydown", T, !0), () => document.removeEventListener("keydown", T, !0);
  }, [C, x]);
  const k = Q(() => {
    i && (i.kind === "confirm" ? i.resolve(!1) : i.kind === "prompt" ? i.resolve(null) : i.resolve(), o(null));
  }, [i]);
  return /* @__PURE__ */ I(sa.Provider, { value: { confirm: y, prompt: v, alert: b }, children: [
    n,
    C && /* @__PURE__ */ p(
      ia,
      {
        open: !0,
        onClose: k,
        closable: (i == null ? void 0 : i.kind) !== "alert",
        dismissOnBackdrop: (i == null ? void 0 : i.kind) !== "alert",
        title: (i == null ? void 0 : i.options.title) ?? "",
        width: "max-w-sm",
        flat: !0,
        footer: i && /* @__PURE__ */ I(bt, { children: [
          i.kind !== "alert" && /* @__PURE__ */ p(Pr, { variant: "ghost", onClick: k, children: "Cancel" }),
          i.kind === "alert" ? /* @__PURE__ */ p(Pr, { onClick: x, children: "OK" }) : i.kind === "confirm" ? /* @__PURE__ */ p(
            Pr,
            {
              "data-modal-confirm": !0,
              variant: i.options.danger ? "danger-solid" : "hero",
              onClick: x,
              children: "Confirm"
            }
          ) : /* @__PURE__ */ p(Pr, { "data-modal-confirm": !0, onClick: x, children: "Save" })
        ] }),
        children: /* @__PURE__ */ I("div", { className: "flex flex-col", style: { gap: c }, children: [
          (i == null ? void 0 : i.options.message) && /* @__PURE__ */ p("p", { style: { fontSize: d }, className: "text-[color:var(--ui-text-muted)] leading-relaxed", children: i.options.message }),
          (i == null ? void 0 : i.kind) === "confirm" && i.options.suppressKey && /* @__PURE__ */ p(
            Ul,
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
const md = 500, gd = 250, yd = 5, on = 88, Ds = 4;
function bd(n, e) {
  const t = n.querySelectorAll("circle")[1], r = 2 * Math.PI * 40;
  t.style.strokeDasharray = String(r), t.style.strokeDashoffset = String(r);
  const i = performance.now(), o = (s) => {
    const l = s - i, a = Math.min(l / e, 1);
    t.style.strokeDashoffset = String(r * (1 - a)), a < 1 && requestAnimationFrame(o);
  };
  requestAnimationFrame(o);
}
function vd({ x: n, y: e, ms: t }) {
  const r = S(null), i = Ar();
  return le(() => {
    r.current && bd(r.current, t);
  }, [t]), qi(
    /* @__PURE__ */ p(
      "div",
      {
        style: {
          position: "fixed",
          left: n - on / 2,
          top: e - on / 2,
          width: on,
          height: on,
          zIndex: 99999,
          pointerEvents: "none"
        },
        children: /* @__PURE__ */ I("svg", { ref: r, width: on, height: on, viewBox: `0 0 ${on} ${on}`, children: [
          /* @__PURE__ */ p(
            "circle",
            {
              cx: on / 2,
              cy: on / 2,
              r: 40,
              fill: "none",
              stroke: "rgba(0,0,0,0.45)",
              strokeWidth: Ds + 2,
              strokeLinecap: "round"
            }
          ),
          /* @__PURE__ */ p(
            "circle",
            {
              cx: on / 2,
              cy: on / 2,
              r: 40,
              fill: "none",
              stroke: "rgba(255,255,255,0.85)",
              strokeWidth: Ds,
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
function Cg() {
  return { "data-no-longpress": "true" };
}
function xd(n) {
  const e = n.tagName;
  return !!(e === "INPUT" || e === "TEXTAREA" || e === "SELECT" || e === "BUTTON" || n.isContentEditable || n.closest("[data-no-longpress]") || n.closest("button, input, select, textarea"));
}
function Ng({
  children: n,
  showRing: e = !0,
  longPressMs: t = md,
  targetSelector: r = "[data-context-menu]",
  shouldStartLongPress: i,
  onLongPress: o
}) {
  const [s, l] = ie(null), a = Po(), u = S(null), c = S(null), d = S({ x: 0, y: 0, target: null }), f = S(!1), h = Math.min(gd, t * 0.5), m = S(i);
  m.current = i;
  const y = S(o);
  return y.current = o, le(() => {
    if (!qe || !a) return;
    const v = (k) => {
      if (!wo(k.pointerType) || k.button !== 0) return;
      const T = k.target;
      if (!T.closest(r) || (m.current ? !m.current(T) : xd(T))) return;
      const E = k.clientX, O = k.clientY;
      d.current = { x: E, y: O, target: k.target }, f.current = !0, e && (c.current = setTimeout(() => l({ x: E, y: O }), h)), u.current = setTimeout(() => {
        if (!f.current) return;
        c.current && (clearTimeout(c.current), c.current = null), l(null);
        const F = d.current.target;
        if (!F) return;
        const w = y.current;
        if (w) {
          w(F, E, O);
          return;
        }
        const D = new MouseEvent("contextmenu", {
          bubbles: !0,
          cancelable: !0,
          clientX: E,
          clientY: O,
          button: 2,
          view: window
        });
        F.dispatchEvent(D);
      }, t);
    }, b = (k) => {
      if (!f.current || u.current === null) return;
      const T = k.clientX - d.current.x, E = k.clientY - d.current.y;
      Math.sqrt(T * T + E * E) > yd && (clearTimeout(u.current), u.current = null, c.current && (clearTimeout(c.current), c.current = null), f.current = !1, l(null));
    }, x = () => {
      u.current !== null && (clearTimeout(u.current), u.current = null), c.current !== null && (clearTimeout(c.current), c.current = null), f.current = !1, l(null);
    }, C = (k) => {
      wo(k.pointerType) && (u.current !== null && (clearTimeout(u.current), u.current = null), c.current !== null && (clearTimeout(c.current), c.current = null), f.current = !1, l(null));
    };
    return a == null || a.addEventListener("pointerdown", v), a.addEventListener("pointermove", b), a.addEventListener("pointerup", x), a.addEventListener("pointercancel", x), a.addEventListener("pointerleave", C), () => {
      a.removeEventListener("pointerdown", v), a.removeEventListener("pointermove", b), a.removeEventListener("pointerup", x), a == null || a.removeEventListener("pointercancel", x), a == null || a.removeEventListener("pointerleave", C), u.current !== null && clearTimeout(u.current), c.current !== null && clearTimeout(c.current);
    };
  }, [e, t, h, r]), /* @__PURE__ */ I(bt, { children: [
    n,
    e && s && /* @__PURE__ */ p(vd, { x: s.x, y: s.y, ms: t - h })
  ] });
}
function Tg() {
  const n = Mu();
  return Eu ? n === null || wo(n) : !1;
}
const wd = {
  border: "1px solid #d4d4d8",
  background: "rgba(255,255,255,0.94)",
  color: "#52525b",
  boxShadow: "0 2px 8px rgba(0,0,0,0.14)"
}, kd = {
  border: "2px solid #2563eb",
  background: "#2563eb",
  color: "#fff",
  boxShadow: "0 4px 16px rgba(37,99,235,0.4)"
}, Sd = {
  border: "1px solid #f59e0b",
  background: "rgba(255, 251, 235, 0.94)",
  color: "#b45309",
  boxShadow: "0 2px 8px rgba(0,0,0,0.14)"
};
function Eg({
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
        ...e ? Sd : n ? kd : wd,
        ...t
      },
      ...s,
      children: o
    }
  );
}
const xr = 1900, wr = 2100;
function $i(n, e) {
  return new Date(n, e + 1, 0).getDate();
}
function Ln(n, e, t) {
  return `${n}-${String(e + 1).padStart(2, "0")}-${String(t).padStart(2, "0")}`;
}
function Fr(n) {
  const e = /^(\d{4})-(\d{2})-(\d{2})$/.exec(n);
  if (!e) return null;
  const t = Number(e[1]), r = Number(e[2]) - 1, i = Number(e[3]);
  return r < 0 || r > 11 || i < 1 || i > $i(t, r) ? null : { year: t, month: r, day: i };
}
function la(n, e, t) {
  const r = n * 12 + e + t;
  let i = Math.floor(r / 12), o = (r % 12 + 12) % 12;
  return i < xr && (i = xr, o = 0), i > wr && (i = wr, o = 11), { year: i, month: o };
}
function sr(n, e) {
  const t = new Date(n.year, n.month, n.day + e), r = { year: t.getFullYear(), month: t.getMonth(), day: t.getDate() };
  return r.year < xr || r.year > wr ? null : r;
}
function $s(n, e) {
  const t = la(n.year, n.month, e);
  if (t.year < xr || t.year > wr) return null;
  const r = Math.min(n.day, $i(t.year, t.month));
  return { year: t.year, month: t.month, day: r };
}
function Cd(n) {
  return n === "ArrowLeft" || n === "ArrowRight" || n === "ArrowUp" || n === "ArrowDown" || n === "Home" || n === "End" || n === "PageUp" || n === "PageDown";
}
function Nd(n, e, t = {}) {
  const r = Fr(n);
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
      i = $s(r, t.shiftKey ? -12 : -1);
      break;
    case "PageDown":
      i = $s(r, t.shiftKey ? 12 : 1);
      break;
  }
  return i ? Ln(i.year, i.month, i.day) : n;
}
const Td = {
  weekday: "long",
  year: "numeric",
  month: "long",
  day: "numeric"
};
function aa(n, e, t, r) {
  return new Date(n, e, t).toLocaleDateString(r, Td);
}
function Ed(n, e) {
  const t = Fr(n);
  return t ? aa(t.year, t.month, t.day, e) : n;
}
function Lr(n, e, t) {
  return new Date(n, e, 1).toLocaleDateString(t, { month: "long", year: "numeric" });
}
function Md(n) {
  try {
    return new Intl.RelativeTimeFormat(n, { numeric: "auto" }).format(0, "day");
  } catch {
    return "today";
  }
}
function Ad(n, e, t, r = {}) {
  const i = aa(n, e, t, r.locale);
  return r.today ? `${i}, ${Md(r.locale)}` : i;
}
const Id = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"], Rd = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
function Mg({ selected: n, onChange: e, theme: t, showChips: r = !0, className: i = "", initialView: o }) {
  const s = Wt(), l = t ?? (s == null ? void 0 : s.mode) ?? "light", a = /* @__PURE__ */ new Date(), u = (() => {
    if (!o) return a;
    const j = /* @__PURE__ */ new Date(o + "T00:00:00");
    return isNaN(j.getTime()) ? a : j;
  })(), c = Ln(a.getFullYear(), a.getMonth(), a.getDate()), [d, f] = ie(u.getFullYear()), [h, m] = ie(u.getMonth()), [y, v] = ie("days"), [b, x] = ie(null), [C, k] = ie(() => Ln(u.getFullYear(), u.getMonth(), u.getDate())), T = S(/* @__PURE__ */ new Map()), E = S(/* @__PURE__ */ new Map()), O = S(/* @__PURE__ */ new Map()), F = S(null), w = S(null), D = S(null), L = Ue(() => new Set(n), [n]), P = (j) => {
    L.has(j) ? e(n.filter((de) => de !== j)) : e([...n, j]);
  }, W = (j) => {
    const de = n.indexOf(j);
    D.current = { index: Math.max(de, 0), removedKey: j }, P(j);
  }, V = Ue(() => {
    const j = $i(d, h), de = new Date(d, h, 1).getDay(), He = [];
    for (let Re = 0; Re < de; Re++) He.push({ key: `pad-${Re}`, day: 0, empty: !0 });
    for (let Re = 1; Re <= j; Re++) He.push({ key: Ln(d, h, Re), day: Re, empty: !1 });
    return He;
  }, [d, h]), ce = `${d}-${String(h + 1).padStart(2, "0")}-`, ae = (j) => j.startsWith(ce), oe = n.find(ae), _ = ae(C) ? C : ae(c) ? c : oe ?? Ln(d, h, 1), B = (j) => {
    const de = T.current.get(j);
    return de ? (de.focus(), !0) : !1;
  };
  le(() => {
    if (y !== "days") return;
    const j = F.current;
    if (!j) return;
    const de = T.current.get(j);
    de && (F.current = null, de.focus());
  }, [y, d, h, V]), le(() => {
    if (y !== "months") return;
    const j = w.current;
    if (j == null) return;
    const de = E.current.get(j);
    de && (w.current = null, de.focus());
  }, [y, d, h]), le(() => {
    const j = D.current;
    if (!j || n.includes(j.removedKey)) return;
    D.current = null;
    const de = n[Math.min(j.index, n.length - 1)], He = de != null ? O.current.get(de) : void 0;
    if (He) {
      He.focus();
      return;
    }
    if (y === "days") {
      const Re = ae(j.removedKey) ? j.removedKey : _;
      Re !== C && k(Re);
      const De = T.current.get(Re);
      De && De.focus();
    } else {
      const Re = E.current.get(h);
      Re && Re.focus();
    }
  }, [n, y, d, h, C, _]);
  const K = (j) => f((de) => Math.max(xr, Math.min(wr, de + j))), pe = (j) => {
    const de = la(d, h, j);
    if (de.year === d && de.month === h) return;
    const He = Fr(_), Re = Math.min((He == null ? void 0 : He.day) ?? 1, $i(de.year, de.month));
    f(de.year), m(de.month), k(Ln(de.year, de.month, Re));
  }, A = () => {
    if (b === null) return;
    const j = parseInt(b, 10);
    !isNaN(j) && j >= xr && j <= wr && f(j), x(null);
  }, ee = () => {
    w.current = h, v("months");
  }, ke = (j) => {
    m(j), v("days");
    const de = `${d}-${String(j + 1).padStart(2, "0")}-`;
    let Re = n.find((De) => De.startsWith(de)) ?? (d === a.getFullYear() && j === a.getMonth() ? c : Ln(d, j, 1));
    Fr(Re) || (Re = Ln(d, j, 1)), k(Re), F.current = Re;
  }, me = () => {
    f(a.getFullYear()), m(a.getMonth()), v("days"), k(c), F.current = c;
  }, Ae = (j) => {
    const de = Fr(j);
    de && (k(j), de.year !== d || de.month !== h ? (F.current = j, f(de.year), m(de.month)) : B(j));
  }, Oe = (j, de) => {
    if (j.altKey || j.ctrlKey || j.metaKey || !Cd(j.key)) return;
    j.preventDefault();
    const He = Nd(de, j.key, { shiftKey: j.shiftKey });
    He !== de && Ae(He);
  }, $e = (j) => n.some((de) => de.startsWith(`${d}-${String(j + 1).padStart(2, "0")}`)), Ce = it(), z = q(4, 8, Ce), ne = q(16, 20, Ce), Z = q(10, 11, Ce), be = q(6, 8, Ce), Se = q(12, 14, Ce), Ie = q(6, 10, Ce), Te = q(12, 14, Ce), ht = q(8, 12, Ce), Ve = q(10, 12, Ce), M = q(6, 10, Ce), Y = q(2, 6, Ce), fe = q(64, 80, Ce), ze = { padding: z }, ve = { width: ne, height: ne }, ue = { fontSize: Z, paddingTop: be, paddingBottom: be }, se = { fontSize: Se, paddingTop: Ie, paddingBottom: Ie }, Le = { fontSize: Te, paddingTop: ht, paddingBottom: ht }, Xe = { fontSize: Ve, padding: `${Y}px ${M}px` }, ct = "bg-[var(--ui-date-selected-bg)] text-[color:var(--ui-date-selected-text)] hover:bg-[var(--ui-date-selected-hover-bg)]", nt = "text-[color:var(--ui-text)] hover:bg-[var(--ui-card-hover)]";
  return /* @__PURE__ */ I("div", { "data-mode": l, "data-accent": s == null ? void 0 : s.accent, "data-surface": s == null ? void 0 : s.surface, className: `border rounded-lg overflow-hidden w-full border-[color:var(--ui-border-strong)] bg-[var(--ui-date-body-bg)] text-[color:var(--ui-text)] ${i}`, children: [
    /* @__PURE__ */ I("div", { className: "flex items-center justify-between px-3 py-2 border-b bg-[var(--ui-date-header-bg)] text-[color:var(--ui-date-header-text)] border-[color:var(--ui-border)]", children: [
      /* @__PURE__ */ p(
        "button",
        {
          type: "button",
          onClick: () => y === "months" ? K(-1) : pe(-1),
          style: ze,
          className: "rounded transition-colors text-[color:var(--ui-date-header-muted)] hover:bg-[var(--ui-date-header-hover)] hover:text-[color:var(--ui-date-header-text)]",
          "aria-label": y === "months" ? "Previous year" : "Previous month",
          children: /* @__PURE__ */ p(kl, { style: ve })
        }
      ),
      y === "days" ? /* @__PURE__ */ p(
        "button",
        {
          type: "button",
          onClick: ee,
          "aria-label": `${Lr(d, h)} — select year and month`,
          className: "text-sm font-semibold rounded px-2 py-0.5 transition-colors text-[color:var(--ui-date-header-text)] hover:bg-[var(--ui-date-header-hover)]",
          children: Lr(d, h)
        }
      ) : /* @__PURE__ */ p(
        "input",
        {
          type: "text",
          inputMode: "numeric",
          "aria-label": "Year",
          value: b ?? String(d),
          onChange: (j) => x(j.target.value.replace(/\D/g, "").slice(0, 4)),
          onFocus: (j) => j.target.select(),
          onBlur: A,
          onKeyDown: (j) => {
            j.key === "Enter" && (j.preventDefault(), A()), j.key === "Escape" && x(null);
          },
          style: { width: fe },
          className: "text-sm text-center font-semibold rounded outline-none py-0.5 bg-[var(--ui-date-header-hover)] text-[color:var(--ui-date-header-text)]"
        }
      ),
      /* @__PURE__ */ p(
        "button",
        {
          type: "button",
          onClick: () => y === "months" ? K(1) : pe(1),
          style: ze,
          className: "rounded transition-colors text-[color:var(--ui-date-header-muted)] hover:bg-[var(--ui-date-header-hover)] hover:text-[color:var(--ui-date-header-text)]",
          "aria-label": y === "months" ? "Next year" : "Next month",
          children: /* @__PURE__ */ p(Ti, { style: ve })
        }
      )
    ] }),
    /* @__PURE__ */ p("div", { role: "status", "aria-live": "polite", "aria-atomic": "true", className: "ui-visually-hidden", children: Lr(d, h) }),
    y === "months" ? /* @__PURE__ */ I("div", { children: [
      /* @__PURE__ */ p("div", { role: "group", "aria-label": "Months", className: "grid grid-cols-3 text-center", children: Rd.map((j, de) => /* @__PURE__ */ I(
        "button",
        {
          ref: (He) => {
            He ? E.current.set(de, He) : E.current.delete(de);
          },
          type: "button",
          onClick: () => ke(de),
          "aria-label": Lr(d, de),
          "aria-current": de === h ? "true" : void 0,
          style: Le,
          className: `relative font-medium transition-colors border-b border-[color:var(--ui-border)] ${de === h ? ct : nt}`,
          children: [
            j,
            $e(de) && /* @__PURE__ */ p("span", { className: `absolute bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full ${de === h ? "bg-[var(--ui-date-selected-text)]" : "bg-[var(--ui-accent-solid)]"}` })
          ]
        },
        j
      )) }),
      /* @__PURE__ */ p("div", { className: "text-center border-t border-[color:var(--ui-border)]", children: /* @__PURE__ */ p(
        "button",
        {
          type: "button",
          onClick: me,
          style: { paddingTop: Ie, paddingBottom: Ie, fontSize: Se },
          className: "px-3 font-semibold rounded transition-colors text-[color:var(--ui-text-muted)] hover:text-[color:var(--ui-text-strong)] hover:bg-[var(--ui-card-hover)]",
          children: "Today"
        }
      ) })
    ] }) : /* @__PURE__ */ I(
      "div",
      {
        role: "group",
        "aria-label": Lr(d, h),
        className: "grid grid-cols-7 text-center",
        children: [
          Id.map((j) => /* @__PURE__ */ p("div", { "aria-hidden": "true", style: ue, className: "font-semibold uppercase tracking-wider border-b text-[color:var(--ui-text-faint)] border-[color:var(--ui-border)]", children: j }, j)),
          V.map((j) => j.empty ? /* @__PURE__ */ p("div", {}, j.key) : /* @__PURE__ */ p(
            "button",
            {
              ref: (de) => {
                de ? T.current.set(j.key, de) : T.current.delete(j.key);
              },
              type: "button",
              onClick: () => P(j.key),
              onFocus: () => k(j.key),
              onKeyDown: (de) => Oe(de, j.key),
              tabIndex: j.key === _ ? 0 : -1,
              "aria-pressed": L.has(j.key),
              "aria-current": j.key === c ? "date" : void 0,
              "aria-label": Ad(d, h, j.day, { today: j.key === c }),
              style: se,
              className: `font-medium transition-colors border-b border-[color:var(--ui-border)] ${L.has(j.key) ? ct : nt}`,
              children: j.day
            },
            j.key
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
      /* @__PURE__ */ p("div", { className: "flex flex-wrap gap-1", children: n.map((j) => {
        const de = /* @__PURE__ */ new Date(j + "T00:00:00"), He = de.getFullYear() === a.getFullYear() ? de.toLocaleString("default", { month: "short", day: "numeric" }) : de.toLocaleString("default", { month: "short", day: "numeric", year: "numeric" });
        return /* @__PURE__ */ I(
          "button",
          {
            ref: (Re) => {
              Re ? O.current.set(j, Re) : O.current.delete(j);
            },
            type: "button",
            onClick: () => W(j),
            "aria-label": `Remove ${He} — ${Ed(j)}`,
            style: Xe,
            className: "inline-flex items-center gap-1 rounded font-medium cursor-pointer transition-colors bg-[var(--ui-date-chip-bg)] text-[color:var(--ui-date-chip-text)] hover:bg-[var(--ui-date-chip-hover-bg)]",
            children: [
              He,
              /* @__PURE__ */ p("span", { className: "leading-none text-[color:var(--ui-text-muted)]", "aria-hidden": "true", children: "×" })
            ]
          },
          j
        );
      }) })
    ] })
  ] });
}
function Ag({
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
  const h = (k) => e instanceof Set ? e.has(k) : e.includes(k), m = it(), y = q(12, 16, m), v = q(8, 12, m), b = q(12, 14, m), x = q(16, 20, m), C = r != null || i != null;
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
            const T = h(k.id), E = /* @__PURE__ */ p(Ko, { checked: T, size: x });
            return /* @__PURE__ */ I(
              "button",
              {
                type: "button",
                disabled: u,
                onClick: () => t(k.id),
                "aria-pressed": T,
                className: `ui-checklist-item ${T ? "ui-checklist-item-checked" : ""}`,
                style: { padding: `${v}px ${y}px`, fontSize: b },
                ...k.dataProps,
                children: [
                  c === "leading" && E,
                  k.leading != null && /* @__PURE__ */ p("span", { className: "ui-checklist-leading", children: k.leading }),
                  /* @__PURE__ */ p("span", { className: "ui-checklist-label", children: k.label }),
                  k.secondary != null && /* @__PURE__ */ p("span", { className: "ui-checklist-secondary", children: k.secondary }),
                  c === "trailing" && /* @__PURE__ */ p("span", { className: "ml-auto flex shrink-0", children: E })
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
function Ig({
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
  const f = it(), h = a ? 10 : q(12, 16, f), m = a ? 6 : q(8, 12, f), y = a ? 12 : q(12, 14, f), v = a ? 14 : q(16, 20, f), b = Kr(), x = Kr(), C = o ?? (r != null ? x : void 0);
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
            const T = e === k.id;
            return /* @__PURE__ */ I(
              "label",
              {
                className: `ui-checklist-item ui-radio-item ${T ? "ui-checklist-item-checked" : ""}`,
                style: { padding: `${m}px ${h}px`, fontSize: y },
                children: [
                  /* @__PURE__ */ p(
                    "input",
                    {
                      type: "radio",
                      className: "ui-radio-input",
                      name: b,
                      value: String(k.id),
                      checked: T,
                      disabled: u,
                      onChange: () => t(k.id)
                    }
                  ),
                  /* @__PURE__ */ p("span", { className: "ui-radio-circle", style: { width: v, height: v }, "aria-hidden": !0, children: T && /* @__PURE__ */ p("span", { className: "ui-radio-dot" }) }),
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
const Rg = ({
  className: n,
  children: e,
  reference: t,
  placement: r = "top",
  anchorMode: i = "visible",
  offset: o = 8
}) => {
  const s = Qr(), { refs: l, floatingStyles: a } = Uc({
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
          const d = u.rects.reference, f = Math.max(d.x, 0), h = Math.max(d.y, 0), m = Math.min(d.x + d.width, c.innerWidth), y = Math.min(d.y + d.height, c.innerHeight);
          if (m <= f || y <= h) return {};
          const v = r === "left" ? m - (d.x + d.width) : r === "right" ? f - d.x : 0, b = r === "top" ? h - d.y : r === "bottom" ? y - (d.y + d.height) : 0;
          return { x: u.x + v, y: u.y + b };
        }
      },
      Cl(o),
      Nl({ padding: 8 }),
      Tl({ padding: 8 }),
      // Final hard clamp into the viewport. Floating UI's shift measures the
      // panel's *current* DOM rect (one update behind), so a large scroll jump
      // can leave it off-screen next to a scrolled-out reference — this clamp
      // uses the freshly computed coords + measured size and always wins.
      {
        name: "viewportClamp",
        fn: (u) => {
          var y;
          const c = (y = u.elements.floating.ownerDocument) == null ? void 0 : y.defaultView;
          if (!c) return {};
          const d = u.rects.floating.width, f = u.rects.floating.height, h = Math.max(8, Math.min(u.x, c.innerWidth - d - 8)), m = Math.max(8, Math.min(u.y, c.innerHeight - f - 8));
          return { x: h, y: m };
        }
      }
    ],
    whileElementsMounted: Jc
  });
  return tt(() => {
    t && l.setReference(t);
  }, [t, l]), /* @__PURE__ */ I(bt, { children: [
    !t && /* @__PURE__ */ p("div", { ref: l.setReference, className: "ui-chrome-anchor", "aria-hidden": !0 }),
    s && qi(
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
}, Dd = 100;
let hr = null;
function $d(n) {
  hr && hr !== n && hr(), hr = n;
}
function Ls(n) {
  hr === n && (hr = null);
}
function Ld(n, e) {
  if (!e || !at.isValidElement(n)) return {};
  const t = n.props;
  if (t["aria-label"] || t.title) return {};
  const r = t.children;
  if (typeof r == "string" ? r.trim().length > 0 : Array.isArray(r) ? r.some((s) => typeof s == "string" && s.trim().length > 0) : !1) return {};
  const o = e.split(`
`)[0].replace(/^•\s*/, "").trim().slice(0, 80);
  return o ? { "aria-label": o } : {};
}
const cr = ({ content: n, children: e }) => {
  const t = Wt(), r = it(), i = q(10, 12, r), o = q(6, 6, r), s = q(10, 12, r), l = { padding: `${o}px ${i}px`, fontSize: s }, a = Ar(), u = Qr(), c = Kr(), [d, f] = ie(!1), [h, m] = ie({ x: 0, y: 0 }), [y, v] = ie(!1), b = S(null), x = S(null), C = S(null), k = S(!1), T = S(!1);
  le(() => {
    v(!0);
  }, []);
  const E = () => {
    if (!b.current) return;
    const ae = b.current.getBoundingClientRect();
    m({ x: ae.left + ae.width / 2, y: ae.top });
  }, O = () => {
    C.current && (clearTimeout(C.current), C.current = null);
  }, F = S(null);
  F.current || (F.current = () => {
    O(), k.current = !1, T.current = !1, f(!1), Ls(F.current);
  });
  const w = F.current, D = () => {
    O(), E(), f(!0), $d(w);
  }, L = () => {
    O(), C.current = setTimeout(() => {
      C.current = null, !k.current && !T.current && w();
    }, Dd);
  };
  le(() => () => {
    C.current && clearTimeout(C.current), Ls(w);
  }, [w]), le(() => (d && u && (E(), u.addEventListener("scroll", E, !0)), () => u == null ? void 0 : u.removeEventListener("scroll", E, !0)), [d]), le(() => {
    var _;
    if (!d) return;
    const ae = ((_ = b.current) == null ? void 0 : _.ownerDocument) ?? document, oe = (B) => {
      var pe, A;
      const K = B.target;
      K && ((pe = b.current) != null && pe.contains(K) || (A = x.current) != null && A.contains(K) || w());
    };
    return ae.addEventListener("pointerdown", oe, !0), () => ae.removeEventListener("pointerdown", oe, !0);
  }, [d, w]);
  const P = Ld(e, n), W = at.isValidElement(e) ? e.props : null, V = n && Object.keys(P).length === 0 && !(W != null && W["aria-describedby"]) ? { "aria-describedby": c } : {}, ce = at.isValidElement(e) ? at.cloneElement(e, { ...P, ...V }) : e;
  return /* @__PURE__ */ I(
    "div",
    {
      ref: b,
      className: "inline-flex",
      onMouseEnter: () => {
        k.current = !0, D();
      },
      onMouseLeave: () => {
        k.current = !1, T.current = !1, L();
      },
      onFocusCapture: (ae) => {
        ae.target !== ae.currentTarget && (T.current = !0, D());
      },
      onBlurCapture: (ae) => {
        ae.relatedTarget && ae.currentTarget.contains(ae.relatedTarget) || (T.current = !1, L());
      },
      onKeyDown: (ae) => {
        ae.key !== "Escape" || ae.defaultPrevented || w();
      },
      children: [
        ce,
        y && qi(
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
• `).map((ae, oe) => /* @__PURE__ */ p("div", { className: oe > 0 ? "mt-0.5 pt-0.5 border-t border-[color:var(--ui-tooltip-sep)]" : "", children: ae }, oe)),
                /* @__PURE__ */ p("div", { className: "absolute top-full left-1/2 -translate-x-1/2 -mt-px border-4 border-transparent border-t-[color:var(--ui-tooltip-bg)]" })
              ]
            }
          ),
          a ?? document.body
        )
      ]
    }
  );
}, Pd = 250;
function zd(n, e, t) {
  const [r, i] = at.useState(null), [o, s] = at.useState(!1), l = at.useRef(null), a = at.useRef(t);
  a.current = t;
  const u = at.useCallback(() => {
    var f;
    const d = (f = e.current) == null ? void 0 : f[a.current];
    d && i({ left: d.offsetLeft, width: d.offsetWidth });
  }, [e]);
  at.useLayoutEffect(() => {
    u();
  }, [t, u]), at.useLayoutEffect(() => {
    const d = n.current;
    if (!d) return;
    const f = () => {
      s(!0), l.current && clearTimeout(l.current), l.current = setTimeout(() => s(!1), Pd), u();
    }, h = new ResizeObserver(f);
    h.observe(d);
    for (const m of e.current ?? []) m && h.observe(m);
    return () => {
      h.disconnect(), l.current && (clearTimeout(l.current), l.current = null);
    };
  }, [n, e, u]);
  const c = at.useMemo(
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
function Xi() {
  const n = it(), e = qe, t = e ? q(28, 40, n) : 28, r = e ? q(28, 40, n) : 28, i = e ? q(10, 14, n) : 10, o = e ? q(10, 14, n) : 10, s = e ? q(8, 10, n) : 8;
  return {
    toggle: { width: t, height: t },
    control: { height: r, padding: `0 ${i}px`, fontSize: o },
    input: { height: r, padding: `0 ${s}px`, fontSize: o }
  };
}
const Dg = qe ? "text-xs font-semibold text-[color:var(--ui-label)] uppercase tracking-wider shrink-0 w-24" : "text-[9px] font-semibold text-[color:var(--ui-label)] uppercase tracking-wider shrink-0 w-16", Od = qe ? "h-10 px-3.5 text-sm font-medium rounded bg-[var(--ui-btn-bg)] border border-[color:var(--ui-input-border)] text-[color:var(--ui-text)] hover:bg-[var(--ui-item-hover-bg)] disabled:opacity-30 flex items-center gap-2 transition-colors" : "h-7 px-2.5 text-[10px] font-medium rounded bg-[var(--ui-btn-bg)] border border-[color:var(--ui-input-border)] text-[color:var(--ui-text)] hover:bg-[var(--ui-item-hover-bg)] disabled:opacity-30 flex items-center gap-1.5 transition-colors", hi = qe ? "h-10 px-3 text-sm font-medium rounded bg-[var(--ui-btn-bg)] border border-[color:var(--ui-input-border)] text-[color:var(--ui-text-muted)] hover:bg-[var(--ui-item-hover-bg)] disabled:opacity-25 flex items-center gap-1 transition-colors" : "h-7 px-2 text-[10px] font-medium rounded bg-[var(--ui-btn-bg)] border border-[color:var(--ui-input-border)] text-[color:var(--ui-text-muted)] hover:bg-[var(--ui-item-hover-bg)] disabled:opacity-25 flex items-center gap-0.5 transition-colors", Fd = "hover:bg-[var(--ui-danger-hover-bg)] hover:text-[color:var(--ui-danger-hover-text)]", $g = qe ? "h-10 w-10 rounded border flex items-center justify-center disabled:opacity-25 transition-colors" : "h-7 w-7 rounded border flex items-center justify-center disabled:opacity-25 transition-colors", Lg = "bg-[var(--ui-accent-selected-bg)] border-[var(--ui-border-strong)] text-[color:var(--ui-accent-selected-text)]", Pg = "bg-[var(--ui-btn-bg)] border-[color:var(--ui-input-border)] text-[color:var(--ui-text-faint)] hover:bg-[var(--ui-item-hover-bg)]", Bd = qe ? "h-10 px-2.5 text-sm bg-[var(--ui-input-bg)] border border-[color:var(--ui-input-border)] rounded text-[color:var(--ui-input-text)] placeholder:text-[color:var(--ui-text-disabled)] outline-none focus:border-[var(--ui-input-focus-border)] disabled:opacity-30" : "h-7 px-2 text-[10px] bg-[var(--ui-input-bg)] border border-[color:var(--ui-input-border)] rounded text-[color:var(--ui-input-text)] placeholder:text-[color:var(--ui-text-disabled)] outline-none focus:border-[var(--ui-input-focus-border)] disabled:opacity-30", zg = qe ? "w-14 h-9 bg-[var(--ui-input-bg)] border border-[color:var(--ui-input-border)] rounded text-sm text-center text-[color:var(--ui-input-text)] outline-none focus:border-[var(--ui-input-focus-border)] shrink-0 read-only:opacity-50" : "w-10 h-6 bg-[var(--ui-input-bg)] border border-[color:var(--ui-input-border)] rounded text-[11px] text-center text-[color:var(--ui-input-text)] outline-none focus:border-[var(--ui-input-focus-border)] shrink-0 read-only:opacity-50", ca = qe ? "w-px h-7 bg-[var(--ui-sep)] mx-1" : "w-px h-5 bg-[var(--ui-sep)] mx-0.5", Hd = "inline-flex rounded-[var(--ui-radius-btn)] overflow-hidden border border-[var(--ui-border-strong)]", Kd = qe ? "h-10 px-3 text-sm rounded bg-[var(--ui-input-bg)] border border-[color:var(--ui-input-border)] text-[color:var(--ui-input-text)] hover:border-[var(--ui-input-focus-border)] disabled:opacity-30 disabled:pointer-events-none flex items-center justify-between gap-1" : "h-7 px-2.5 text-[10px] rounded bg-[var(--ui-input-bg)] border border-[color:var(--ui-input-border)] text-[color:var(--ui-input-text)] hover:border-[var(--ui-input-focus-border)] disabled:opacity-30 disabled:pointer-events-none flex items-center justify-between gap-1", pi = ({ onClick: n, disabled: e, title: t, className: r = Od, children: i }) => {
  const o = Xi();
  return /* @__PURE__ */ p(cr, { content: t, children: /* @__PURE__ */ p("button", { onClick: n, disabled: e, "aria-label": t, style: o.control, className: `${r} ${e ? "disabled:opacity-30 disabled:pointer-events-none" : ""}`, children: i }) });
}, mi = {
  wrap: "border-[color:var(--ui-border-strong)] bg-[var(--ui-seg-track-bg)]",
  pill: "bg-[var(--ui-seg-pill)]",
  active: "text-[color:var(--ui-accent-pill-text)]",
  idle: "text-[color:var(--ui-text-muted)] hover:text-[color:var(--ui-text-strong)] hover:bg-[var(--ui-seg-hover)]"
}, Og = ({ value: n, options: e, onChange: t, disabled: r, active: i, stretch: o, dense: s, variant: l = "chrome", theme: a, tablist: u, iconCollapse: c = !1, iconWithLabel: d = !0, ariaLabel: f }) => {
  const h = Wt(), m = a ?? Ou(h), y = a === "blue" || a === "emerald" ? a : (h == null ? void 0 : h.accent) ?? "zinc", v = { "data-mode": m === "dark" ? "dark" : "light", "data-accent": y }, b = Xi(), x = it(), C = s && !qe ? 24 : b.control.height, k = On({ px: 12, py: 6, fs: 12 }, { px: 16, py: 10, fs: 14 }), T = qe ? k : { padding: "0 12px", fontSize: 12, height: s ? 20 : 24 }, E = (L) => i ? i(L) : n === L, O = at.useRef(null), F = at.useRef([]), w = Math.max(0, e.findIndex((L) => E(L.v))), D = zd(O, F, w);
  return l === "track" ? /* @__PURE__ */ I(
    "div",
    {
      ref: O,
      role: u ? "tablist" : "group",
      "aria-label": f,
      ...v,
      className: `relative inline-flex items-center rounded-[var(--ui-radius-btn)] border p-0.5 ${qe ? "" : s ? "h-[26px]" : "h-[30px]"} ${o ? "w-full" : ""} ${mi.wrap}`,
      children: [
        D.style && /* @__PURE__ */ p(
          "span",
          {
            "aria-hidden": !0,
            className: `absolute rounded-[var(--ui-radius-inset)] ${mi.pill} ${D.motionClass}`,
            style: { ...D.style, top: 2, bottom: 2 }
          }
        ),
        e.map((L, P) => {
          const W = E(L.v), V = c && !!L.icon;
          return /* @__PURE__ */ p(
            "button",
            {
              ref: (ce) => {
                F.current[P] = ce;
              },
              ...L.dataProps,
              type: "button",
              disabled: r,
              onClick: () => t(L.v),
              title: L.title,
              role: u ? "tab" : void 0,
              "aria-selected": u ? W : void 0,
              "aria-pressed": u ? void 0 : W,
              "aria-label": L.ariaLabel ?? (L.l ? void 0 : L.title),
              style: T,
              className: `relative z-10 inline-flex cursor-pointer select-none items-center justify-center whitespace-nowrap rounded-[var(--ui-radius-inset)] font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-30 ${V ? "group gap-0" : "gap-1.5"} ${o ? "flex-1" : ""} ${W ? mi.active : mi.idle}`,
              children: /* @__PURE__ */ p(
                Jl,
                {
                  icon: L.icon,
                  collapse: V,
                  iconWithLabel: d,
                  active: W,
                  gap: q(6, 8, x),
                  children: L.l
                }
              )
            },
            L.v
          );
        })
      ]
    }
  ) : (
    /* Self-scope the chrome track too (the track variant already does): a
       chrome Seg can live in a PORTAL (FloatingChrome), where the app's
       data-mode/data-accent ancestors do not exist — without these attrs the
       selected pill's accent tokens resolve to nothing. */
    /* @__PURE__ */ I("div", { ref: O, ...v, className: `relative ${Hd} bg-[var(--ui-seg-track-bg)]${o ? " w-full" : ""}`, children: [
      D.style && /* @__PURE__ */ p(
        "span",
        {
          "aria-hidden": !0,
          className: `absolute bg-[var(--ui-accent-pill-bg)] ${D.motionClass}`,
          style: { ...D.style, top: 0, bottom: 0 }
        }
      ),
      e.map((L, P) => {
        const W = E(L.v);
        return /* @__PURE__ */ I(
          "button",
          {
            ref: (V) => {
              F.current[P] = V;
            },
            ...L.dataProps,
            disabled: r,
            onClick: () => t(L.v),
            title: L.title,
            style: { ...b.control, height: C },
            className: `relative z-10 font-medium transition-colors disabled:opacity-30 ${o ? "flex-1" : ""} ${W ? "text-[color:var(--ui-accent-pill-text)]" : "text-[color:var(--ui-text-muted)] hover:bg-[var(--ui-accent-hover-bg)]"} ${L.v !== e[e.length - 1].v ? "border-r border-[var(--ui-border)]" : ""}`,
            children: [
              L.icon,
              L.l
            ]
          },
          L.v
        );
      })
    ] })
  );
}, Fg = ({ children: n }) => /* @__PURE__ */ I("div", { className: "flex items-center gap-2 min-w-max", children: [
  /* @__PURE__ */ p("span", { className: qe ? "text-xs font-semibold text-[color:var(--ui-label)] uppercase tracking-wider" : "text-[9px] font-semibold text-[color:var(--ui-label)] uppercase tracking-wider", children: n }),
  /* @__PURE__ */ p("div", { className: "h-px bg-[var(--ui-sep)]", style: { minWidth: 24, flex: 1 } })
] }), _d = "text-[10px] font-medium text-[color:var(--ui-label)] uppercase tracking-wider mb-1", jd = "text-[10px] font-medium text-[color:var(--ui-label)] uppercase tracking-wider w-28 shrink-0", Bg = ({ label: n, children: e, tall: t }) => /* @__PURE__ */ I("div", { className: t ? "flex flex-col gap-1 py-0.5" : "flex items-center gap-2 py-0.5", children: [
  n && /* @__PURE__ */ p("span", { className: t ? _d : jd, children: n }),
  e
] }), Hg = ({ leading: n, trailing: e, className: t = "" }) => /* @__PURE__ */ I("div", { className: `flex flex-wrap items-center gap-1.5 px-2.5 py-1.5 rounded-md bg-[var(--ui-card-bg)] border border-[color:var(--ui-card-border)] min-w-0 ${t}`, children: [
  n,
  e && /* @__PURE__ */ p("div", { className: "ml-auto flex flex-wrap items-center justify-end gap-1", children: e })
] }), Kg = ({ readOnly: n, onDuplicate: e, onRemove: t, onMove: r, compact: i }) => (
  // One unbreakable cluster: when a header's trailing wraps, the move pair and
  // the duplicate/delete pair stay together (no orphaned icons on a line).
  /* @__PURE__ */ I("div", { className: "flex items-center gap-1 shrink-0", children: [
    /* @__PURE__ */ p(pi, { onClick: () => r(-1), disabled: n, title: "Move up", className: hi, children: /* @__PURE__ */ p($c, { className: "w-2.5 h-2.5" }) }),
    /* @__PURE__ */ p(pi, { onClick: () => r(1), disabled: n, title: "Move down", className: hi, children: /* @__PURE__ */ p(Lc, { className: "w-2.5 h-2.5" }) }),
    /* @__PURE__ */ p(pi, { onClick: e, disabled: n, title: "Duplicate", className: hi, children: /* @__PURE__ */ p(wl, { className: "w-2.5 h-2.5" }) }),
    /* @__PURE__ */ p("div", { className: ca }),
    /* @__PURE__ */ p(pi, { onClick: t, disabled: n, title: "Delete", className: `${hi} ${Fd}`, children: /* @__PURE__ */ p(vo, { className: "w-2.5 h-2.5" }) })
  ] })
);
var Ps = Object.defineProperty, Wd = (n, e) => {
  let t = {};
  for (var r in n) Ps(t, r, {
    get: n[r],
    enumerable: !0
  });
  return Ps(t, Symbol.toStringTag, { value: "Module" }), t;
};
function Ot(n) {
  this.content = n;
}
Ot.prototype = {
  constructor: Ot,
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
    return i == -1 ? o.push(t || n, e) : (o[i + 1] = e, t && (o[i] = t)), new Ot(o);
  },
  // :: (string) → OrderedMap
  // Return a map with the given key removed, if it existed.
  remove: function(n) {
    var e = this.find(n);
    if (e == -1) return this;
    var t = this.content.slice();
    return t.splice(e, 2), new Ot(t);
  },
  // :: (string, any) → OrderedMap
  // Add a new key to the start of the map.
  addToStart: function(n, e) {
    return new Ot([n, e].concat(this.remove(n).content));
  },
  // :: (string, any) → OrderedMap
  // Add a new key to the end of the map.
  addToEnd: function(n, e) {
    var t = this.remove(n).content.slice();
    return t.push(n, e), new Ot(t);
  },
  // :: (string, string, any) → OrderedMap
  // Add a key after the given key. If `place` is not found, the new
  // key is added to the end.
  addBefore: function(n, e, t) {
    var r = this.remove(e), i = r.content.slice(), o = r.find(n);
    return i.splice(o == -1 ? i.length : o, 0, e, t), new Ot(i);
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
    return n = Ot.from(n), n.size ? new Ot(n.content.concat(this.subtract(n).content)) : this;
  },
  // :: (union<Object, OrderedMap>) → OrderedMap
  // Create a new map by appending the keys in this map that don't
  // appear in `map` after the keys in `map`.
  append: function(n) {
    return n = Ot.from(n), n.size ? new Ot(this.subtract(n).content.concat(n.content)) : this;
  },
  // :: (union<Object, OrderedMap>) → OrderedMap
  // Create a map containing all the keys in this map that don't
  // appear in `map`.
  subtract: function(n) {
    var e = this;
    n = Ot.from(n);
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
Ot.from = function(n) {
  if (n instanceof Ot) return n;
  var e = [];
  if (n) for (var t in n) e.push(t, n[t]);
  return new Ot(e);
};
function ua(n, e, t) {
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
      return a && a < s.length && a < l.length && ha(s.charCodeAt(a - 1)) && fa(s.charCodeAt(a)) && t--, t;
    }
    if (i.content.size || o.content.size) {
      let s = ua(i.content, o.content, t + 1);
      if (s != null)
        return s;
    }
    t += i.nodeSize;
  }
}
function da(n, e, t, r) {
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
      return d && f && d < u.length && ha(u.charCodeAt(d - 1)) && fa(u.charCodeAt(d)) && (t++, r++), { a: t, b: r };
    }
    if (s.content.size || l.content.size) {
      let u = da(s.content, l.content, t - 1, r - 1);
      if (u)
        return u;
    }
    t -= a, r -= a;
  }
}
function fa(n) {
  return n >= 56320 && n < 57344;
}
function ha(n) {
  return n >= 55296 && n < 56320;
}
class te {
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
    return new te(i, this.size + e.size);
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
    return new te(r, i);
  }
  /**
  @internal
  */
  cutByIndex(e, t) {
    return e == t ? te.empty : e == 0 && t == this.content.length ? this : new te(this.content.slice(e, t));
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
    return i[e] = t, new te(i, o);
  }
  /**
  Create a new fragment by prepending the given node to this
  fragment.
  */
  addToStart(e) {
    return new te([e].concat(this.content), this.size + e.nodeSize);
  }
  /**
  Create a new fragment by appending the given node to this
  fragment.
  */
  addToEnd(e) {
    return new te(this.content.concat(e), this.size + e.nodeSize);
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
    return ua(this, e, t);
  }
  /**
  Find the first position, searching from the end, at which this
  fragment and the given fragment differ, or `null` if they are
  the same. Since this position will not be the same in both
  nodes, an object with two separate positions is returned.
  */
  findDiffEnd(e, t = this.size, r = e.size) {
    return da(this, e, t, r);
  }
  /**
  Find the index and inner offset corresponding to a given relative
  position in this fragment. The result object will be reused
  (overwritten) the next time the function is called. @internal
  */
  findIndex(e) {
    if (e == 0)
      return gi(0, e);
    if (e == this.size)
      return gi(this.content.length, e);
    if (e > this.size || e < 0)
      throw new RangeError(`Position ${e} outside of fragment (${this})`);
    for (let t = 0, r = 0; ; t++) {
      let i = this.child(t), o = r + i.nodeSize;
      if (o >= e)
        return o == e ? gi(t + 1, o) : gi(t, r);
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
      return te.empty;
    if (!Array.isArray(t))
      throw new RangeError("Invalid input for Fragment.fromJSON");
    return te.fromArray(t.map(e.nodeFromJSON));
  }
  /**
  Build a fragment from an array of nodes. Ensures that adjacent
  text nodes with the same marks are joined together.
  */
  static fromArray(e) {
    if (!e.length)
      return te.empty;
    let t, r = 0;
    for (let i = 0; i < e.length; i++) {
      let o = e[i];
      r += o.nodeSize, i && o.isText && e[i - 1].sameMarkup(o) ? (t || (t = e.slice(0, i)), t[t.length - 1] = o.withText(t[t.length - 1].text + o.text)) : t && t.push(o);
    }
    return new te(t || e, r);
  }
  /**
  Create a fragment from something that can be interpreted as a
  set of nodes. For `null`, it returns the empty fragment. For a
  fragment, the fragment itself. For a node or array of nodes, a
  fragment containing those nodes.
  */
  static from(e) {
    if (!e)
      return te.empty;
    if (e instanceof te)
      return e;
    if (Array.isArray(e))
      return this.fromArray(e);
    if (e.attrs)
      return new te([e], e.nodeSize);
    throw new RangeError("Can not convert " + e + " to a Fragment" + (e.nodesBetween ? " (looks like multiple versions of prosemirror-model were loaded)" : ""));
  }
}
te.empty = new te([], 0);
const co = { index: 0, offset: 0 };
function gi(n, e) {
  return co.index = n, co.offset = e, co;
}
function Li(n, e) {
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
      if (!Li(n[r], e[r]))
        return !1;
  } else {
    for (let r in n)
      if (!(r in e) || !Li(n[r], e[r]))
        return !1;
    for (let r in e)
      if (!(r in n))
        return !1;
  }
  return !0;
}
let vt = class Co {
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
    return this == e || this.type == e.type && Li(this.attrs, e.attrs);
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
      return Co.none;
    if (e instanceof Co)
      return [e];
    let t = e.slice();
    return t.sort((r, i) => r.type.rank - i.type.rank), t;
  }
};
vt.none = [];
class Vr extends Error {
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
    let r = ma(this.content, e + this.openStart, t, this.openStart + 1, this.openEnd + 1);
    return r && new ye(r, this.openStart, this.openEnd);
  }
  /**
  @internal
  */
  removeBetween(e, t) {
    return new ye(pa(this.content, e + this.openStart, t + this.openStart), this.openStart, this.openEnd);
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
    return new ye(te.fromJSON(e, t.content), r, i);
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
ye.empty = new ye(te.empty, 0, 0);
function pa(n, e, t) {
  let { index: r, offset: i } = n.findIndex(e), o = n.maybeChild(r), { index: s, offset: l } = n.findIndex(t);
  if (i == e || o.isText) {
    if (l != t && !n.child(s).isText)
      throw new RangeError("Removing non-flat range");
    return n.cut(0, e).append(n.cut(t));
  }
  if (r != s)
    throw new RangeError("Removing non-flat range");
  return n.replaceChild(r, o.copy(pa(o.content, e - i - 1, t - i - 1)));
}
function ma(n, e, t, r, i, o) {
  let { index: s, offset: l } = n.findIndex(e), a = n.maybeChild(s);
  if (l == e || a.isText)
    return o && r <= 0 && i <= 0 && !o.canReplace(s, s, t) ? null : n.cut(0, e).append(t).append(n.cut(e));
  let u = ma(a.content, e - l - 1, t, s == 0 ? r - 1 : 0, s == n.childCount - 1 ? i - 1 : 0, a);
  return u && n.replaceChild(s, a.copy(u));
}
function qd(n, e, t) {
  if (t.openStart > n.depth)
    throw new Vr("Inserted content deeper than insertion position");
  if (n.depth - t.openStart != e.depth - t.openEnd)
    throw new Vr("Inconsistent open depths");
  return ga(n, e, t, 0);
}
function ga(n, e, t, r) {
  let i = n.index(r), o = n.node(r);
  if (i == e.index(r) && r < n.depth - t.openStart) {
    let s = ga(n, e, t, r + 1);
    return o.copy(o.content.replaceChild(i, s));
  } else if (t.content.size)
    if (!t.openStart && !t.openEnd && n.depth == r && e.depth == r) {
      let s = n.parent, l = s.content;
      return Gn(s, l.cut(0, n.parentOffset).append(t.content).append(l.cut(e.parentOffset)));
    } else {
      let { start: s, end: l } = Vd(t, n);
      return Gn(o, ba(n, s, l, e, r));
    }
  else return Gn(o, Pi(n, e, r));
}
function ya(n, e) {
  if (!e.type.compatibleContent(n.type))
    throw new Vr("Cannot join " + e.type.name + " onto " + n.type.name);
}
function No(n, e, t) {
  let r = n.node(t);
  return ya(r, e.node(t)), r;
}
function Jn(n, e) {
  let t = e.length - 1;
  t >= 0 && n.isText && n.sameMarkup(e[t]) ? e[t] = n.withText(e[t].text + n.text) : e.push(n);
}
function Br(n, e, t, r) {
  let i = (e || n).node(t), o = 0, s = e ? e.index(t) : i.childCount;
  n && (o = n.index(t), n.depth > t ? o++ : n.textOffset && (Jn(n.nodeAfter, r), o++));
  for (let l = o; l < s; l++)
    Jn(i.child(l), r);
  e && e.depth == t && e.textOffset && Jn(e.nodeBefore, r);
}
function Gn(n, e) {
  if (!n.type.validContent(e))
    throw new Vr("Invalid content for node " + n.type.name);
  return n.copy(e);
}
function ba(n, e, t, r, i) {
  let o = n.depth > i && No(n, e, i + 1), s = r.depth > i && No(t, r, i + 1), l = [];
  return Br(null, n, i, l), o && s && e.index(i) == t.index(i) ? (ya(o, s), Jn(Gn(o, ba(n, e, t, r, i + 1)), l)) : (o && Jn(Gn(o, Pi(n, e, i + 1)), l), Br(e, t, i, l), s && Jn(Gn(s, Pi(t, r, i + 1)), l)), Br(r, null, i, l), new te(l);
}
function Pi(n, e, t) {
  let r = [];
  if (Br(null, n, t, r), n.depth > t) {
    let i = No(n, e, t + 1);
    Jn(Gn(i, Pi(n, e, t + 1)), r);
  }
  return Br(e, null, t, r), new te(r);
}
function Vd(n, e) {
  let t = e.depth - n.openStart, i = e.node(t).copy(n.content);
  for (let o = t - 1; o >= 0; o--)
    i = e.node(o).copy(te.from(i));
  return {
    start: i.resolveNoCache(n.openStart + t),
    end: i.resolveNoCache(i.content.size - n.openEnd - t)
  };
}
class Yr {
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
      return vt.none;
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
        return new zi(this, e, r);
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
    return new Yr(t, r, o);
  }
  /**
  @internal
  */
  static resolveCached(e, t) {
    let r = zs.get(e);
    if (r)
      for (let o = 0; o < r.elts.length; o++) {
        let s = r.elts[o];
        if (s.pos == t)
          return s;
      }
    else
      zs.set(e, r = new Yd());
    let i = r.elts[r.i] = Yr.resolve(e, t);
    return r.i = (r.i + 1) % Ud, i;
  }
}
class Yd {
  constructor() {
    this.elts = [], this.i = 0;
  }
}
const Ud = 12, zs = /* @__PURE__ */ new WeakMap();
class zi {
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
const Jd = /* @__PURE__ */ Object.create(null);
let gr = class To {
  /**
  @internal
  */
  constructor(e, t, r, i = vt.none) {
    this.type = e, this.attrs = t, this.marks = i, this.content = r || te.empty;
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
    return this.type == e && Li(this.attrs, t || e.defaultAttrs || Jd) && vt.sameSet(this.marks, r || vt.none);
  }
  /**
  Create a new node with the same markup as this node, containing
  the given content (or empty, if no content is given).
  */
  copy(e = null) {
    return e == this.content ? this : new To(this.type, this.attrs, e, this.marks);
  }
  /**
  Create a copy of this node, with the given set of marks instead
  of the node's own marks.
  */
  mark(e) {
    return e == this.marks ? this : new To(this.type, this.attrs, this.content, e);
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
    return qd(this.resolve(e), this.resolve(t), r);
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
    return Yr.resolveCached(this, e);
  }
  /**
  @internal
  */
  resolveNoCache(e) {
    return Yr.resolve(this, e);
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
    return this.content.size && (e += "(" + this.content.toStringInner() + ")"), va(this.marks, e);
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
  canReplace(e, t, r = te.empty, i = 0, o = r.childCount) {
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
    this.type.checkContent(this.content), Os(this.type.attrs, this.attrs, "node", this.type.name);
    let e = vt.none;
    for (let t = 0; t < this.marks.length; t++) {
      let r = this.marks[t];
      Os(r.type.attrs, r.attrs, "mark", r.type.name), e = r.addToSet(e);
    }
    if (!vt.sameSet(e, this.marks))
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
    let i = te.fromJSON(e, t.content);
    return e.nodeType(t.type).create(t.attrs, i, r);
  }
};
gr.prototype.text = void 0;
class Oi extends gr {
  /**
  @internal
  */
  constructor(e, t, r, i) {
    if (super(e, t, null, i), !r)
      throw new RangeError("Empty text nodes are not allowed");
    this.text = r;
  }
  toString() {
    return this.type.spec.toDebugString ? this.type.spec.toDebugString(this) : va(this.marks, JSON.stringify(this.text));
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
    return e == this.marks ? this : new Oi(this.type, this.attrs, this.text, e);
  }
  withText(e) {
    return e == this.text ? this : new Oi(this.type, this.attrs, e, this.marks);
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
function va(n, e) {
  for (let t = n.length - 1; t >= 0; t--)
    e = n[t].type.name + "(" + e + ")";
  return e;
}
function Os(n, e, t, r) {
  for (let i in e)
    if (!(i in n))
      throw new RangeError(`Unsupported attribute ${i} for ${t} of type ${r}`);
  for (let i in n)
    n[i].validate && n[i].validate(e[i]);
}
class Xn {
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
    let r = new Gd(e, t);
    if (r.next == null)
      return Xn.empty;
    let i = xa(r);
    r.next && r.err("Unexpected trailing text");
    let o = rf(nf(i));
    return of(o, r), o;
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
        return te.from(l.map((u) => u.createAndFill()));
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
Xn.empty = new Xn(!0);
class Gd {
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
function xa(n) {
  let e = [];
  do
    e.push(Xd(n));
  while (n.eat("|"));
  return e.length == 1 ? e[0] : { type: "choice", exprs: e };
}
function Xd(n) {
  let e = [];
  do
    e.push(Zd(n));
  while (n.next && n.next != ")" && n.next != "|");
  return e.length == 1 ? e[0] : { type: "seq", exprs: e };
}
function Zd(n) {
  let e = tf(n);
  for (; ; )
    if (n.eat("+"))
      e = { type: "plus", expr: e };
    else if (n.eat("*"))
      e = { type: "star", expr: e };
    else if (n.eat("?"))
      e = { type: "opt", expr: e };
    else if (n.eat("{"))
      e = Qd(n, e);
    else
      break;
  return e;
}
function Fs(n) {
  /\D/.test(n.next) && n.err("Expected number, got '" + n.next + "'");
  let e = Number(n.next);
  return n.pos++, e;
}
function Qd(n, e) {
  let t = Fs(n), r = t;
  return n.eat(",") && (n.next != "}" ? r = Fs(n) : r = -1), n.eat("}") || n.err("Unclosed braced range"), { type: "range", min: t, max: r, expr: e };
}
function ef(n, e) {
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
function tf(n) {
  if (n.eat("(")) {
    let e = xa(n);
    return n.eat(")") || n.err("Missing closing paren"), e;
  } else if (/\W/.test(n.next))
    n.err("Unexpected token '" + n.next + "'");
  else {
    let e = ef(n, n.next).map((t) => (n.inline == null ? n.inline = t.isInline : n.inline != t.isInline && n.err("Mixing inline and block content"), { type: "name", value: t }));
    return n.pos++, e.length == 1 ? e[0] : { type: "choice", exprs: e };
  }
}
function nf(n) {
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
function wa(n, e) {
  return e - n;
}
function Bs(n, e) {
  let t = [];
  return r(e), t.sort(wa);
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
function rf(n) {
  let e = /* @__PURE__ */ Object.create(null);
  return t(Bs(n, 0));
  function t(r) {
    let i = [];
    r.forEach((s) => {
      n[s].forEach(({ term: l, to: a }) => {
        if (!l)
          return;
        let u;
        for (let c = 0; c < i.length; c++)
          i[c][0] == l && (u = i[c][1]);
        Bs(n, a).forEach((c) => {
          u || i.push([l, u = []]), u.indexOf(c) == -1 && u.push(c);
        });
      });
    });
    let o = e[r.join(",")] = new Xn(r.indexOf(n.length - 1) > -1);
    for (let s = 0; s < i.length; s++) {
      let l = i[s][1].sort(wa);
      o.next.push({ type: i[s][0], next: e[l.join(",")] || t(l) });
    }
    return o;
  }
}
function of(n, e) {
  for (let t = 0, r = [n]; t < r.length; t++) {
    let i = r[t], o = !i.validEnd, s = [];
    for (let l = 0; l < i.next.length; l++) {
      let { type: a, next: u } = i.next[l];
      s.push(a.name), o && !(a.isText || a.hasRequiredAttrs()) && (o = !1), r.indexOf(u) == -1 && r.push(u);
    }
    o && e.err("Only non-generatable nodes (" + s.join(", ") + ") in a required position (see https://prosemirror.net/docs/guide/#generatable)");
  }
}
function ka(n) {
  let e = /* @__PURE__ */ Object.create(null);
  for (let t in n) {
    let r = n[t];
    if (!r.hasDefault)
      return null;
    e[t] = r.default;
  }
  return e;
}
function Sa(n, e) {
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
function Ca(n, e) {
  let t = /* @__PURE__ */ Object.create(null);
  if (e)
    for (let r in e)
      t[r] = new lf(n, r, e[r]);
  return t;
}
class Fi {
  /**
  @internal
  */
  constructor(e, t, r) {
    this.name = e, this.schema = t, this.spec = r, this.markSet = null, this.groups = r.group ? r.group.split(" ") : [], this.attrs = Ca(e, r.attrs), this.defaultAttrs = ka(this.attrs), this.contentMatch = null, this.inlineContent = null, this.isBlock = !(r.inline || e == "text"), this.isText = e == "text";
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
    return this.contentMatch == Xn.empty;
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
    return !e && this.defaultAttrs ? this.defaultAttrs : Sa(this.attrs, e);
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
    return new gr(this, this.computeAttrs(e), te.from(t), vt.setFrom(r));
  }
  /**
  Like [`create`](https://prosemirror.net/docs/ref/#model.NodeType.create), but check the given content
  against the node type's content restrictions, and throw an error
  if it doesn't match.
  */
  createChecked(e = null, t, r) {
    return t = te.from(t), this.checkContent(t), new gr(this, this.computeAttrs(e), t, vt.setFrom(r));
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
    if (e = this.computeAttrs(e), t = te.from(t), t.size) {
      let s = this.contentMatch.fillBefore(t);
      if (!s)
        return null;
      t = s.append(t);
    }
    let i = this.contentMatch.matchFragment(t), o = i && i.fillBefore(te.empty, !0);
    return o ? new gr(this, e, t.append(o), vt.setFrom(r)) : null;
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
    return t ? t.length ? t : vt.none : e;
  }
  /**
  @internal
  */
  static compile(e, t) {
    let r = /* @__PURE__ */ Object.create(null);
    e.forEach((o, s) => r[o] = new Fi(o, t, s));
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
function sf(n, e, t) {
  let r = t.split("|");
  return (i) => {
    let o = i === null ? "null" : typeof i;
    if (r.indexOf(o) < 0)
      throw new RangeError(`Expected value of type ${r} for attribute ${e} on type ${n}, got ${o}`);
  };
}
class lf {
  constructor(e, t, r) {
    this.hasDefault = Object.prototype.hasOwnProperty.call(r, "default"), this.default = r.default, this.validate = typeof r.validate == "string" ? sf(e, t, r.validate) : r.validate;
  }
  get isRequired() {
    return !this.hasDefault;
  }
}
class Zi {
  /**
  @internal
  */
  constructor(e, t, r, i) {
    this.name = e, this.rank = t, this.schema = r, this.spec = i, this.attrs = Ca(e, i.attrs), this.excluded = null;
    let o = ka(this.attrs);
    this.instance = o ? new vt(this, o) : null;
  }
  /**
  Create a mark of this type. `attrs` may be `null` or an object
  containing only some of the mark's attributes. The others, if
  they have defaults, will be added.
  */
  create(e = null) {
    return !e && this.instance ? this.instance : new vt(this, Sa(this.attrs, e));
  }
  /**
  @internal
  */
  static compile(e, t) {
    let r = /* @__PURE__ */ Object.create(null), i = 0;
    return e.forEach((o, s) => r[o] = new Zi(o, i++, t, s)), r;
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
class af {
  /**
  Construct a schema from a schema [specification](https://prosemirror.net/docs/ref/#model.SchemaSpec).
  */
  constructor(e) {
    this.linebreakReplacement = null, this.cached = /* @__PURE__ */ Object.create(null);
    let t = this.spec = {};
    for (let i in e)
      t[i] = e[i];
    t.nodes = Ot.from(e.nodes), t.marks = Ot.from(e.marks || {}), this.nodes = Fi.compile(this.spec.nodes, this), this.marks = Zi.compile(this.spec.marks, this);
    let r = /* @__PURE__ */ Object.create(null);
    for (let i in this.nodes) {
      if (i in this.marks)
        throw new RangeError(i + " can not be both a node and a mark");
      let o = this.nodes[i], s = o.spec.content || "", l = o.spec.marks;
      if (o.contentMatch = r[s] || (r[s] = Xn.parse(s, this.nodes)), o.inlineContent = o.contentMatch.inlineContent, o.spec.linebreakReplacement) {
        if (this.linebreakReplacement)
          throw new RangeError("Multiple linebreak nodes defined");
        if (!o.isInline || !o.isLeaf)
          throw new RangeError("Linebreak replacement nodes must be inline leaf nodes");
        this.linebreakReplacement = o;
      }
      o.markSet = l == "_" ? null : l ? Hs(this, l.split(" ")) : l == "" || !o.inlineContent ? [] : null;
    }
    for (let i in this.marks) {
      let o = this.marks[i], s = o.spec.excludes;
      o.excluded = s == null ? [o] : s == "" ? [] : Hs(this, s.split(" "));
    }
    this.nodeFromJSON = (i) => gr.fromJSON(this, i), this.markFromJSON = (i) => vt.fromJSON(this, i), this.topNodeType = this.nodes[this.spec.topNode || "doc"], this.cached.wrappings = /* @__PURE__ */ Object.create(null);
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
    else if (e instanceof Fi) {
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
    return new Oi(r, r.defaultAttrs, e, vt.setFrom(t));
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
function Hs(n, e) {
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
function cf(n) {
  return n.tag != null;
}
function uf(n) {
  return n.style != null;
}
class yr {
  /**
  Create a parser that targets the given schema, using the given
  parsing rules.
  */
  constructor(e, t) {
    this.schema = e, this.rules = t, this.tags = [], this.styles = [];
    let r = this.matchedStyles = [];
    t.forEach((i) => {
      if (cf(i))
        this.tags.push(i);
      else if (uf(i)) {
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
    let r = new _s(this, t, !1);
    return r.addAll(e, vt.none, t.from, t.to), r.finish();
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
    let r = new _s(this, t, !0);
    return r.addAll(e, vt.none, t.from, t.to), ye.maxOpen(r.finish());
  }
  /**
  @internal
  */
  matchTag(e, t, r) {
    for (let i = r ? this.tags.indexOf(r) + 1 : 0; i < this.tags.length; i++) {
      let o = this.tags[i];
      if (hf(e, o.tag) && (o.namespace === void 0 || e.namespaceURI == o.namespace) && (!o.context || t.matchesContext(o.context))) {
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
        r(s = js(s)), s.mark || s.ignore || s.clearMark || (s.mark = i);
      });
    }
    for (let i in e.nodes) {
      let o = e.nodes[i].spec.parseDOM;
      o && o.forEach((s) => {
        r(s = js(s)), s.node || s.ignore || s.mark || (s.node = i);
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
    return e.cached.domParser || (e.cached.domParser = new yr(e, yr.schemaRules(e)));
  }
}
const Na = {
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
}, df = {
  head: !0,
  noscript: !0,
  object: !0,
  script: !0,
  style: !0,
  title: !0
}, Ta = { ol: !0, ul: !0 }, Ur = 1, Eo = 2, Hr = 4;
function Ks(n, e, t) {
  return e != null ? (e ? Ur : 0) | (e === "full" ? Eo : 0) : n && n.whitespace == "pre" ? Ur | Eo : t & ~Hr;
}
class yi {
  constructor(e, t, r, i, o, s) {
    this.type = e, this.attrs = t, this.marks = r, this.solid = i, this.options = s, this.content = [], this.activeMarks = vt.none, this.match = o || (s & Hr ? null : e.contentMatch);
  }
  findWrapping(e) {
    if (!this.match) {
      if (!this.type)
        return [];
      let t = this.type.contentMatch.fillBefore(te.from(e));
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
    if (!(this.options & Ur)) {
      let r = this.content[this.content.length - 1], i;
      if (r && r.isText && (i = /[ \t\r\n\u000c]+$/.exec(r.text))) {
        let o = r;
        r.text.length == i[0].length ? this.content.pop() : this.content[this.content.length - 1] = o.withText(o.text.slice(0, o.text.length - i[0].length));
      }
    }
    let t = te.from(this.content);
    return !e && this.match && (t = t.append(this.match.fillBefore(te.empty, !0))), this.type ? this.type.create(this.attrs, t, this.marks) : t;
  }
  inlineContext(e) {
    return this.type ? this.type.inlineContent : this.content.length ? this.content[0].isInline : e.parentNode && !Na.hasOwnProperty(e.parentNode.nodeName.toLowerCase());
  }
}
class _s {
  constructor(e, t, r) {
    this.parser = e, this.options = t, this.isOpen = r, this.open = 0, this.localPreserveWS = !1;
    let i = t.topNode, o, s = Ks(null, t.preserveWhitespace, 0) | (r ? Hr : 0);
    i ? o = new yi(i.type, i.attrs, vt.none, !0, t.topMatch || i.type.contentMatch, s) : r ? o = new yi(null, null, vt.none, !0, null, s) : o = new yi(e.schema.topNodeType, null, vt.none, !0, null, s), this.nodes = [o], this.find = t.findPositions, this.needsBlock = !1;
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
    let r = e.nodeValue, i = this.top, o = i.options & Eo ? "full" : this.localPreserveWS || (i.options & Ur) > 0, { schema: s } = this.parser;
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
    Ta.hasOwnProperty(s) && this.parser.normalizeLists && ff(e);
    let a = this.options.ruleFromNode && this.options.ruleFromNode(e) || (l = this.parser.matchTag(e, this, r));
    e: if (a ? a.ignore : df.hasOwnProperty(s))
      this.findInside(e), this.ignoreFallback(e, t);
    else if (!a || a.skip || a.closeParent) {
      a && a.closeParent ? this.open = Math.max(0, this.open - 1) : a && a.skip.nodeType && (e = a.skip);
      let u, c = this.needsBlock;
      if (Na.hasOwnProperty(s))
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
      let s = vt.none;
      for (let l of i.concat(e.marks))
        (o.type ? o.type.allowsMarkType(l.type) : Ws(l.type, e.type)) && (s = l.addToSet(s));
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
    let l = Ks(e, o, s.options);
    s.options & Hr && s.content.length == 0 && (l |= Hr);
    let a = vt.none;
    return r = r.filter((u) => (s.type ? s.type.allowsMarkType(u.type) : Ws(u.type, e)) ? (a = u.addToSet(a), !1) : !0), this.nodes.push(new yi(e, t, a, i, null, l)), this.open++, r;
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
      this.localPreserveWS && (this.nodes[t].options |= Ur);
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
function ff(n) {
  for (let e = n.firstChild, t = null; e; e = e.nextSibling) {
    let r = e.nodeType == 1 ? e.nodeName.toLowerCase() : null;
    r && Ta.hasOwnProperty(r) && t ? (t.appendChild(e), e = t) : r == "li" ? t = e : r && (t = null);
  }
}
function hf(n, e) {
  return (n.matches || n.msMatchesSelector || n.webkitMatchesSelector || n.mozMatchesSelector).call(n, e);
}
function js(n) {
  let e = {};
  for (let t in n)
    e[t] = n[t];
  return e;
}
function Ws(n, e) {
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
const Ea = 65535, Ma = Math.pow(2, 16);
function pf(n, e) {
  return n + e * Ma;
}
function qs(n) {
  return n & Ea;
}
function mf(n) {
  return (n - (n & Ea)) / Ma;
}
const Aa = 1, Ia = 2, Si = 4, Ra = 8;
class Mo {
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
    return (this.delInfo & Ra) > 0;
  }
  /**
  Tells you whether the token before the mapped position was deleted.
  */
  get deletedBefore() {
    return (this.delInfo & (Aa | Si)) > 0;
  }
  /**
  True when the token after the mapped position was deleted.
  */
  get deletedAfter() {
    return (this.delInfo & (Ia | Si)) > 0;
  }
  /**
  Tells whether any of the steps mapped through deletes across the
  position (including both the token before and after the
  position).
  */
  get deletedAcross() {
    return (this.delInfo & Si) > 0;
  }
}
class Qt {
  /**
  Create a position map. The modifications to the document are
  represented as an array of numbers, in which each group of three
  represents a modified chunk as `[start, oldSize, newSize]`.
  */
  constructor(e, t = !1) {
    if (this.ranges = e, this.inverted = t, !e.length && Qt.empty)
      return Qt.empty;
  }
  /**
  @internal
  */
  recover(e) {
    let t = 0, r = qs(e);
    if (!this.inverted)
      for (let i = 0; i < r; i++)
        t += this.ranges[i * 3 + 2] - this.ranges[i * 3 + 1];
    return this.ranges[r * 3] + t + mf(e);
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
        let m = e == (t < 0 ? a : d) ? null : pf(l / 3, e - a), y = e == a ? Ia : e == d ? Aa : Si;
        return (t < 0 ? e != a : e != d) && (y |= Ra), new Mo(h, y, m);
      }
      i += c - u;
    }
    return r ? e + i : new Mo(e + i, 0, null);
  }
  /**
  @internal
  */
  touches(e, t) {
    let r = 0, i = qs(t), o = this.inverted ? 2 : 1, s = this.inverted ? 1 : 2;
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
    return new Qt(this.ranges, !this.inverted);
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
    return e == 0 ? Qt.empty : new Qt(e < 0 ? [0, -e, 0] : [0, 0, e]);
  }
}
Qt.empty = new Qt([]);
class Bi {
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
    return new Bi(this._maps, this.mirror, e, t);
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
    let e = new Bi();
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
    return r ? e : new Mo(e, i, null);
  }
}
const uo = /* @__PURE__ */ Object.create(null);
class qt {
  /**
  Get the step map that represents the changes made by this step,
  and which can be used to transform between positions in the old
  and the new document.
  */
  getMap() {
    return Qt.empty;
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
    let r = uo[t.stepType];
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
    if (e in uo)
      throw new RangeError("Duplicate use of step JSON ID " + e);
    return uo[e] = t, t.prototype.jsonID = e, t;
  }
}
class At {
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
    return new At(e, null);
  }
  /**
  Create a failed step result.
  */
  static fail(e) {
    return new At(null, e);
  }
  /**
  Call [`Node.replace`](https://prosemirror.net/docs/ref/#model.Node.replace) with the given
  arguments. Create a successful result if it succeeds, and a
  failed one if it throws a `ReplaceError`.
  */
  static fromReplace(e, t, r, i) {
    try {
      return At.ok(e.replace(t, r, i));
    } catch (o) {
      if (o instanceof Vr)
        return At.fail(o.message);
      throw o;
    }
  }
}
function Xo(n, e, t) {
  let r = [];
  for (let i = 0; i < n.childCount; i++) {
    let o = n.child(i);
    o.content.size && (o = o.copy(Xo(o.content, e, o))), o.isInline && (o = e(o, t, i)), r.push(o);
  }
  return te.fromArray(r);
}
class Pn extends qt {
  /**
  Create a mark step.
  */
  constructor(e, t, r) {
    super(), this.from = e, this.to = t, this.mark = r;
  }
  apply(e) {
    let t = e.slice(this.from, this.to), r = e.resolve(this.from), i = r.node(r.sharedDepth(this.to)), o = new ye(Xo(t.content, (s, l) => !s.isAtom || !l.type.allowsMarkType(this.mark.type) ? s : s.mark(this.mark.addToSet(s.marks)), i), t.openStart, t.openEnd);
    return At.fromReplace(e, this.from, this.to, o);
  }
  invert() {
    return new fn(this.from, this.to, this.mark);
  }
  map(e) {
    let t = e.mapResult(this.from, 1), r = e.mapResult(this.to, -1);
    return t.deleted && r.deleted || t.pos >= r.pos ? null : new Pn(t.pos, r.pos, this.mark);
  }
  merge(e) {
    return e instanceof Pn && e.mark.eq(this.mark) && this.from <= e.to && this.to >= e.from ? new Pn(Math.min(this.from, e.from), Math.max(this.to, e.to), this.mark) : null;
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
    return new Pn(t.from, t.to, e.markFromJSON(t.mark));
  }
}
qt.jsonID("addMark", Pn);
class fn extends qt {
  /**
  Create a mark-removing step.
  */
  constructor(e, t, r) {
    super(), this.from = e, this.to = t, this.mark = r;
  }
  apply(e) {
    let t = e.slice(this.from, this.to), r = new ye(Xo(t.content, (i) => i.mark(this.mark.removeFromSet(i.marks)), e), t.openStart, t.openEnd);
    return At.fromReplace(e, this.from, this.to, r);
  }
  invert() {
    return new Pn(this.from, this.to, this.mark);
  }
  map(e) {
    let t = e.mapResult(this.from, 1), r = e.mapResult(this.to, -1);
    return t.deleted && r.deleted || t.pos >= r.pos ? null : new fn(t.pos, r.pos, this.mark);
  }
  merge(e) {
    return e instanceof fn && e.mark.eq(this.mark) && this.from <= e.to && this.to >= e.from ? new fn(Math.min(this.from, e.from), Math.max(this.to, e.to), this.mark) : null;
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
    return new fn(t.from, t.to, e.markFromJSON(t.mark));
  }
}
qt.jsonID("removeMark", fn);
class zn extends qt {
  /**
  Create a node mark step.
  */
  constructor(e, t) {
    super(), this.pos = e, this.mark = t;
  }
  apply(e) {
    let t = e.nodeAt(this.pos);
    if (!t)
      return At.fail("No node at mark step's position");
    let r = t.type.create(t.attrs, null, this.mark.addToSet(t.marks));
    return At.fromReplace(e, this.pos, this.pos + 1, new ye(te.from(r), 0, t.isLeaf ? 0 : 1));
  }
  invert(e) {
    let t = e.nodeAt(this.pos);
    if (t) {
      let r = this.mark.addToSet(t.marks);
      if (r.length == t.marks.length) {
        for (let i = 0; i < t.marks.length; i++)
          if (!t.marks[i].isInSet(r))
            return new zn(this.pos, t.marks[i]);
        return new zn(this.pos, this.mark);
      }
    }
    return new Zn(this.pos, this.mark);
  }
  map(e) {
    let t = e.mapResult(this.pos, 1);
    return t.deletedAfter ? null : new zn(t.pos, this.mark);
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
    return new zn(t.pos, e.markFromJSON(t.mark));
  }
}
qt.jsonID("addNodeMark", zn);
class Zn extends qt {
  /**
  Create a mark-removing step.
  */
  constructor(e, t) {
    super(), this.pos = e, this.mark = t;
  }
  apply(e) {
    let t = e.nodeAt(this.pos);
    if (!t)
      return At.fail("No node at mark step's position");
    let r = t.type.create(t.attrs, null, this.mark.removeFromSet(t.marks));
    return At.fromReplace(e, this.pos, this.pos + 1, new ye(te.from(r), 0, t.isLeaf ? 0 : 1));
  }
  invert(e) {
    let t = e.nodeAt(this.pos);
    return !t || !this.mark.isInSet(t.marks) ? this : new zn(this.pos, this.mark);
  }
  map(e) {
    let t = e.mapResult(this.pos, 1);
    return t.deletedAfter ? null : new Zn(t.pos, this.mark);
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
    return new Zn(t.pos, e.markFromJSON(t.mark));
  }
}
qt.jsonID("removeNodeMark", Zn);
class Mt extends qt {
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
    return this.structure && Ao(e, this.from, this.to) ? At.fail("Structure replace would overwrite content") : At.fromReplace(e, this.from, this.to, this.slice);
  }
  getMap() {
    return new Qt([this.from, this.to - this.from, this.slice.size]);
  }
  invert(e) {
    return new Mt(this.from, this.from + this.slice.size, e.slice(this.from, this.to));
  }
  map(e) {
    let t = e.mapResult(this.to, -1), r = this.from == this.to && Mt.MAP_BIAS < 0 ? t : e.mapResult(this.from, 1);
    return r.deletedAcross && t.deletedAcross ? null : new Mt(r.pos, Math.max(r.pos, t.pos), this.slice, this.structure);
  }
  merge(e) {
    if (!(e instanceof Mt) || e.structure || this.structure)
      return null;
    if (this.from + this.slice.size == e.from && !this.slice.openEnd && !e.slice.openStart) {
      let t = this.slice.size + e.slice.size == 0 ? ye.empty : new ye(this.slice.content.append(e.slice.content), this.slice.openStart, e.slice.openEnd);
      return new Mt(this.from, this.to + (e.to - e.from), t, this.structure);
    } else if (e.to == this.from && !this.slice.openStart && !e.slice.openEnd) {
      let t = this.slice.size + e.slice.size == 0 ? ye.empty : new ye(e.slice.content.append(this.slice.content), e.slice.openStart, this.slice.openEnd);
      return new Mt(e.from, this.to, t, this.structure);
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
    return new Mt(t.from, t.to, ye.fromJSON(e, t.slice), !!t.structure);
  }
}
Mt.MAP_BIAS = 1;
qt.jsonID("replace", Mt);
class Lt extends qt {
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
    if (this.structure && (Ao(e, this.from, this.gapFrom) || Ao(e, this.gapTo, this.to)))
      return At.fail("Structure gap-replace would overwrite content");
    let t = e.slice(this.gapFrom, this.gapTo);
    if (t.openStart || t.openEnd)
      return At.fail("Gap is not a flat range");
    let r = this.slice.insertAt(this.insert, t.content);
    return r ? At.fromReplace(e, this.from, this.to, r) : At.fail("Content does not fit in gap");
  }
  getMap() {
    return new Qt([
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
    return new Lt(this.from, this.from + this.slice.size + t, this.from + this.insert, this.from + this.insert + t, e.slice(this.from, this.to).removeBetween(this.gapFrom - this.from, this.gapTo - this.from), this.gapFrom - this.from, this.structure);
  }
  map(e) {
    let t = e.mapResult(this.from, 1), r = e.mapResult(this.to, -1), i = this.from == this.gapFrom ? t.pos : e.map(this.gapFrom, -1), o = this.to == this.gapTo ? r.pos : e.map(this.gapTo, 1);
    return t.deletedAcross && r.deletedAcross || i < t.pos || o > r.pos ? null : new Lt(t.pos, r.pos, i, o, this.slice, this.insert, this.structure);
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
    return new Lt(t.from, t.to, t.gapFrom, t.gapTo, ye.fromJSON(e, t.slice), t.insert, !!t.structure);
  }
}
qt.jsonID("replaceAround", Lt);
function Ao(n, e, t) {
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
function gf(n, e, t, r) {
  let i = [], o = [], s, l;
  n.doc.nodesBetween(e, t, (a, u, c) => {
    if (!a.isInline)
      return;
    let d = a.marks;
    if (!r.isInSet(d) && c.type.allowsMarkType(r.type)) {
      let f = Math.max(u, e), h = Math.min(u + a.nodeSize, t), m = r.addToSet(d);
      for (let y = 0; y < d.length; y++)
        d[y].isInSet(m) || (s && s.to == f && s.mark.eq(d[y]) ? s.to = h : i.push(s = new fn(f, h, d[y])));
      l && l.to == f ? l.to = h : o.push(l = new Pn(f, h, r));
    }
  }), i.forEach((a) => n.step(a)), o.forEach((a) => n.step(a));
}
function yf(n, e, t, r) {
  let i = [], o = 0;
  n.doc.nodesBetween(e, t, (s, l) => {
    if (!s.isInline)
      return;
    o++;
    let a = null;
    if (r instanceof Zi) {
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
  }), i.forEach((s) => n.step(new fn(s.from, s.to, s.style)));
}
function Zo(n, e, t, r = t.contentMatch, i = !0) {
  let o = n.doc.nodeAt(e), s = [], l = e + 1;
  for (let a = 0; a < o.childCount; a++) {
    let u = o.child(a), c = l + u.nodeSize, d = r.matchType(u.type);
    if (!d)
      s.push(new Mt(l, c, ye.empty));
    else {
      r = d;
      for (let f = 0; f < u.marks.length; f++)
        t.allowsMarkType(u.marks[f].type) || n.step(new fn(l, c, u.marks[f]));
      if (i && u.isText && t.whitespace != "pre") {
        let f, h = /\r?\n|\r/g, m;
        for (; f = h.exec(u.text); )
          m || (m = new ye(te.from(t.schema.text(" ", t.allowedMarks(u.marks))), 0, 0)), s.push(new Mt(l + f.index, l + f.index + f[0].length, m));
      }
    }
    l = c;
  }
  if (!r.validEnd) {
    let a = r.fillBefore(te.empty, !0);
    n.replace(l, l, new ye(a, 0, 0));
  }
  for (let a = s.length - 1; a >= 0; a--)
    n.step(s[a]);
}
function bf(n, e, t) {
  return (e == 0 || n.canReplace(e, n.childCount)) && (t == n.childCount || n.canReplace(0, t));
}
function Rr(n) {
  let t = n.parent.content.cutByIndex(n.startIndex, n.endIndex);
  for (let r = n.depth, i = 0, o = 0; ; --r) {
    let s = n.$from.node(r), l = n.$from.index(r) + i, a = n.$to.indexAfter(r) - o;
    if (r < n.depth && s.canReplace(l, a, t))
      return r;
    if (r == 0 || s.type.spec.isolating || !bf(s, l, a))
      break;
    l && (i = 1), a < s.childCount && (o = 1);
  }
  return null;
}
function vf(n, e, t) {
  let { $from: r, $to: i, depth: o } = e, s = r.before(o + 1), l = i.after(o + 1), a = s, u = l, c = te.empty, d = 0;
  for (let m = o, y = !1; m > t; m--)
    y || r.index(m) > 0 ? (y = !0, c = te.from(r.node(m).copy(c)), d++) : a--;
  let f = te.empty, h = 0;
  for (let m = o, y = !1; m > t; m--)
    y || i.after(m + 1) < i.end(m) ? (y = !0, f = te.from(i.node(m).copy(f)), h++) : u++;
  n.step(new Lt(a, u, s, l, new ye(c.append(f), d, h), c.size - d, !0));
}
function Da(n, e, t = null, r = n) {
  let i = xf(n, e), o = i && wf(r, e);
  return o ? i.map(Vs).concat({ type: e, attrs: t }).concat(o.map(Vs)) : null;
}
function Vs(n) {
  return { type: n, attrs: null };
}
function xf(n, e) {
  let { parent: t, startIndex: r, endIndex: i } = n, o = t.contentMatchAt(r).findWrapping(e);
  if (!o)
    return null;
  let s = o.length ? o[0] : e;
  return t.canReplaceWith(r, i, s) ? o : null;
}
function wf(n, e) {
  let { parent: t, startIndex: r, endIndex: i } = n, o = t.child(r), s = e.contentMatch.findWrapping(o.type);
  if (!s)
    return null;
  let a = (s.length ? s[s.length - 1] : e).contentMatch;
  for (let u = r; a && u < i; u++)
    a = a.matchType(t.child(u).type);
  return !a || !a.validEnd ? null : s;
}
function kf(n, e, t) {
  let r = te.empty;
  for (let s = t.length - 1; s >= 0; s--) {
    if (r.size) {
      let l = t[s].type.contentMatch.matchFragment(r);
      if (!l || !l.validEnd)
        throw new RangeError("Wrapper type given to Transform.wrap does not form valid content of its parent wrapper");
    }
    r = te.from(t[s].type.create(t[s].attrs, r));
  }
  let i = e.start, o = e.end;
  n.step(new Lt(i, o, i, o, new ye(r, 0, 0), t.length, !0));
}
function Sf(n, e, t, r, i) {
  if (!r.isTextblock)
    throw new RangeError("Type given to setBlockType should be a textblock");
  let o = n.steps.length;
  n.doc.nodesBetween(e, t, (s, l) => {
    let a = typeof i == "function" ? i(s) : i;
    if (s.isTextblock && !s.hasMarkup(r, a) && Cf(n.doc, n.mapping.slice(o).map(l), r)) {
      let u = null;
      if (r.schema.linebreakReplacement) {
        let h = r.whitespace == "pre", m = !!r.contentMatch.matchType(r.schema.linebreakReplacement);
        h && !m ? u = !1 : !h && m && (u = !0);
      }
      u === !1 && La(n, s, l, o), Zo(n, n.mapping.slice(o).map(l, 1), r, void 0, u === null);
      let c = n.mapping.slice(o), d = c.map(l, 1), f = c.map(l + s.nodeSize, 1);
      return n.step(new Lt(d, f, d + 1, f - 1, new ye(te.from(r.create(a, null, s.marks)), 0, 0), 1, !0)), u === !0 && $a(n, s, l, o), !1;
    }
  });
}
function $a(n, e, t, r) {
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
function La(n, e, t, r) {
  e.forEach((i, o) => {
    if (i.type == i.type.schema.linebreakReplacement) {
      let s = n.mapping.slice(r).map(t + 1 + o);
      n.replaceWith(s, s + 1, e.type.schema.text(`
`));
    }
  });
}
function Cf(n, e, t) {
  let r = n.resolve(e), i = r.index();
  return r.parent.canReplaceWith(i, i + 1, t);
}
function Nf(n, e, t, r, i) {
  let o = n.doc.nodeAt(e);
  if (!o)
    throw new RangeError("No node at given position");
  t || (t = o.type);
  let s = t.create(r, null, i || o.marks);
  if (o.isLeaf)
    return n.replaceWith(e, e + o.nodeSize, s);
  if (!t.validContent(o.content))
    throw new RangeError("Invalid content for node type " + t.name);
  n.step(new Lt(e, e + o.nodeSize, e + 1, e + o.nodeSize - 1, new ye(te.from(s), 0, 0), 1, !0));
}
function Nn(n, e, t = 1, r) {
  let i = n.resolve(e), o = i.depth - t, s = r && r[r.length - 1] || i.parent;
  if (o < 0 || i.parent.type.spec.isolating || !i.parent.canReplace(i.index(), i.parent.childCount) || !s.type.validContent(i.parent.content.cutByIndex(i.index(), i.parent.childCount)))
    return !1;
  for (let u = i.depth - 1, c = t - 2; u > o; u--, c--) {
    let d = i.node(u), f = i.index(u);
    if (d.type.spec.isolating)
      return !1;
    let h = d.content.cutByIndex(f, d.childCount), m = r && r[c + 1];
    m && (h = h.replaceChild(0, m.type.create(m.attrs)));
    let y = r && r[c] || d;
    if (!d.canReplace(f + 1, d.childCount) || !y.type.validContent(h))
      return !1;
  }
  let l = i.indexAfter(o), a = r && r[0];
  return i.node(o).canReplaceWith(l, l, a ? a.type : i.node(o + 1).type);
}
function Tf(n, e, t = 1, r) {
  let i = n.doc.resolve(e), o = te.empty, s = te.empty;
  for (let l = i.depth, a = i.depth - t, u = t - 1; l > a; l--, u--) {
    o = te.from(i.node(l).copy(o));
    let c = r && r[u];
    s = te.from(c ? c.type.create(c.attrs, s) : i.node(l).copy(s));
  }
  n.step(new Mt(e, e, new ye(o.append(s), t, t), !0));
}
function er(n, e) {
  let t = n.resolve(e), r = t.index();
  return Pa(t.nodeBefore, t.nodeAfter) && t.parent.canReplace(r, r + 1);
}
function Ef(n, e) {
  e.content.size || n.type.compatibleContent(e.type);
  let t = n.contentMatchAt(n.childCount), { linebreakReplacement: r } = n.type.schema;
  for (let i = 0; i < e.childCount; i++) {
    let o = e.child(i), s = o.type == r ? n.type.schema.nodes.text : o.type;
    if (t = t.matchType(s), !t || !n.type.allowsMarks(o.marks))
      return !1;
  }
  return t.validEnd;
}
function Pa(n, e) {
  return !!(n && e && !n.isLeaf && Ef(n, e));
}
function Qi(n, e, t = -1) {
  let r = n.resolve(e);
  for (let i = r.depth; ; i--) {
    let o, s, l = r.index(i);
    if (i == r.depth ? (o = r.nodeBefore, s = r.nodeAfter) : t > 0 ? (o = r.node(i + 1), l++, s = r.node(i).maybeChild(l)) : (o = r.node(i).maybeChild(l - 1), s = r.node(i + 1)), o && !o.isTextblock && Pa(o, s) && r.node(i).canReplace(l, l + 1))
      return e;
    if (i == 0)
      break;
    e = t < 0 ? r.before(i) : r.after(i);
  }
}
function Mf(n, e, t) {
  let r = null, { linebreakReplacement: i } = n.doc.type.schema, o = n.doc.resolve(e - t), s = o.node().type;
  if (i && s.inlineContent) {
    let c = s.whitespace == "pre", d = !!s.contentMatch.matchType(i);
    c && !d ? r = !1 : !c && d && (r = !0);
  }
  let l = n.steps.length;
  if (r === !1) {
    let c = n.doc.resolve(e + t);
    La(n, c.node(), c.before(), l);
  }
  s.inlineContent && Zo(n, e + t - 1, s, o.node().contentMatchAt(o.index()), r == null);
  let a = n.mapping.slice(l), u = a.map(e - t);
  if (n.step(new Mt(u, a.map(e + t, -1), ye.empty, !0)), r === !0) {
    let c = n.doc.resolve(u);
    $a(n, c.node(), c.before(), n.steps.length);
  }
  return n;
}
function Af(n, e, t) {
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
function eo(n, e, t = e, r = ye.empty) {
  if (e == t && !r.size)
    return null;
  let i = n.resolve(e), o = n.resolve(t);
  return za(i, o, r) ? new Mt(e, t, r) : new If(i, o, r).fit();
}
function za(n, e, t) {
  return !t.openStart && !t.openEnd && n.start() == e.start() && n.parent.canReplace(n.index(), e.index(), t.content);
}
class If {
  constructor(e, t, r) {
    this.$from = e, this.$to = t, this.unplaced = r, this.frontier = [], this.placed = te.empty;
    for (let i = 0; i <= e.depth; i++) {
      let o = e.node(i);
      this.frontier.push({
        type: o.type,
        match: o.contentMatchAt(e.indexAfter(i))
      });
    }
    for (let i = e.depth; i > 0; i--)
      this.placed = te.from(e.node(i).copy(this.placed));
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
    return e > -1 ? new Lt(r.pos, e, this.$to.pos, this.$to.end(), a, t) : a.size || r.pos != this.$to.pos ? new Mt(r.pos, i.pos, a) : null;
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
        r ? (o = fo(this.unplaced.content, r - 1).firstChild, i = o.content) : i = this.unplaced.content;
        let s = i.firstChild;
        for (let l = this.depth; l >= 0; l--) {
          let { type: a, match: u } = this.frontier[l], c, d = null;
          if (t == 1 && (s ? u.matchType(s.type) || (d = u.fillBefore(te.from(s), !1)) : o && a.compatibleContent(o.type)))
            return { sliceDepth: r, frontierDepth: l, parent: o, inject: d };
          if (t == 2 && s && (c = u.findWrapping(s.type)))
            return { sliceDepth: r, frontierDepth: l, parent: o, wrap: c };
          if (o && u.matchType(o.type))
            break;
        }
      }
  }
  openMore() {
    let { content: e, openStart: t, openEnd: r } = this.unplaced, i = fo(e, t);
    return !i.childCount || i.firstChild.isLeaf ? !1 : (this.unplaced = new ye(e, t + 1, Math.max(r, i.size + t >= e.size - r ? t + 1 : 0)), !0);
  }
  dropNode() {
    let { content: e, openStart: t, openEnd: r } = this.unplaced, i = fo(e, t);
    if (i.childCount <= 1 && t > 0) {
      let o = e.size - t <= t + i.size;
      this.unplaced = new ye(zr(e, t - 1, 1), t - 1, o ? t - 1 : r);
    } else
      this.unplaced = new ye(zr(e, t, 1), t, r);
  }
  // Move content from the unplaced slice at `sliceDepth` to the
  // frontier node at `frontierDepth`. Close that frontier node when
  // applicable.
  placeNodes({ sliceDepth: e, frontierDepth: t, parent: r, inject: i, wrap: o }) {
    for (; this.depth > t; )
      this.closeFrontierNode();
    if (o)
      for (let y = 0; y < o.length; y++)
        this.openFrontierNode(o[y]);
    let s = this.unplaced, l = r ? r.content : s.content, a = s.openStart - e, u = 0, c = [], { match: d, type: f } = this.frontier[t];
    if (i) {
      for (let y = 0; y < i.childCount; y++)
        c.push(i.child(y));
      d = d.matchFragment(i);
    }
    let h = l.size + e - (s.content.size - s.openEnd);
    for (; u < l.childCount; ) {
      let y = l.child(u), v = d.matchType(y.type);
      if (!v)
        break;
      u++, (u > 1 || a == 0 || y.content.size) && (d = v, c.push(Oa(y.mark(f.allowedMarks(y.marks)), u == 1 ? a : 0, u == l.childCount ? h : -1)));
    }
    let m = u == l.childCount;
    m || (h = -1), this.placed = Or(this.placed, t, te.from(c)), this.frontier[t].match = d, m && h < 0 && r && r.type == this.frontier[this.depth].type && this.frontier.length > 1 && this.closeFrontierNode();
    for (let y = 0, v = l; y < h; y++) {
      let b = v.lastChild;
      this.frontier.push({ type: b.type, match: b.contentMatchAt(b.childCount) }), v = b.content;
    }
    this.unplaced = m ? e == 0 ? ye.empty : new ye(zr(s.content, e - 1, 1), e - 1, h < 0 ? s.openEnd : e - 1) : new ye(zr(s.content, e, u), s.openStart, s.openEnd);
  }
  mustMoveInline() {
    if (!this.$to.parent.isTextblock)
      return -1;
    let e = this.frontier[this.depth], t;
    if (!e.type.isTextblock || !ho(this.$to, this.$to.depth, e.type, e.match, !1) || this.$to.depth == this.depth && (t = this.findCloseLevel(this.$to)) && t.depth == this.depth)
      return -1;
    let { depth: r } = this.$to, i = this.$to.after(r);
    for (; r > 1 && i == this.$to.end(--r); )
      ++i;
    return i;
  }
  findCloseLevel(e) {
    e: for (let t = Math.min(this.depth, e.depth); t >= 0; t--) {
      let { match: r, type: i } = this.frontier[t], o = t < e.depth && e.end(t + 1) == e.pos + (e.depth - (t + 1)), s = ho(e, t, i, r, o);
      if (s) {
        for (let l = t - 1; l >= 0; l--) {
          let { match: a, type: u } = this.frontier[l], c = ho(e, l, u, a, !0);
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
    t.fit.childCount && (this.placed = Or(this.placed, t.depth, t.fit)), e = t.move;
    for (let r = t.depth + 1; r <= e.depth; r++) {
      let i = e.node(r), o = i.type.contentMatch.fillBefore(i.content, !0, e.index(r));
      this.openFrontierNode(i.type, i.attrs, o);
    }
    return e;
  }
  openFrontierNode(e, t = null, r) {
    let i = this.frontier[this.depth];
    i.match = i.match.matchType(e), this.placed = Or(this.placed, this.depth, te.from(e.create(t, r))), this.frontier.push({ type: e, match: e.contentMatch });
  }
  closeFrontierNode() {
    let t = this.frontier.pop().match.fillBefore(te.empty, !0);
    t.childCount && (this.placed = Or(this.placed, this.frontier.length, t));
  }
}
function zr(n, e, t) {
  return e == 0 ? n.cutByIndex(t, n.childCount) : n.replaceChild(0, n.firstChild.copy(zr(n.firstChild.content, e - 1, t)));
}
function Or(n, e, t) {
  return e == 0 ? n.append(t) : n.replaceChild(n.childCount - 1, n.lastChild.copy(Or(n.lastChild.content, e - 1, t)));
}
function fo(n, e) {
  for (let t = 0; t < e; t++)
    n = n.firstChild.content;
  return n;
}
function Oa(n, e, t) {
  if (e <= 0)
    return n;
  let r = n.content;
  return e > 1 && (r = r.replaceChild(0, Oa(r.firstChild, e - 1, r.childCount == 1 ? t - 1 : 0))), e > 0 && (r = n.type.contentMatch.fillBefore(r).append(r), t <= 0 && (r = r.append(n.type.contentMatch.matchFragment(r).fillBefore(te.empty, !0)))), n.copy(r);
}
function ho(n, e, t, r, i) {
  let o = n.node(e), s = i ? n.indexAfter(e) : n.index(e);
  if (s == o.childCount && !t.compatibleContent(o.type))
    return null;
  let l = r.fillBefore(o.content, !0, s);
  return l && !Rf(t, o.content, s) ? l : null;
}
function Rf(n, e, t) {
  for (let r = t; r < e.childCount; r++)
    if (!n.allowsMarks(e.child(r).marks))
      return !0;
  return !1;
}
function Df(n) {
  return n.spec.defining || n.spec.definingForContent;
}
function $f(n, e, t, r) {
  if (!r.size)
    return n.deleteRange(e, t);
  let i = n.doc.resolve(e), o = n.doc.resolve(t);
  if (za(i, o, r))
    return n.step(new Mt(e, t, r));
  let s = Ba(i, o);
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
    let h = u[f], m = Df(h.type);
    if (m && !h.sameMarkup(i.node(Math.abs(l) - 1)))
      c = f;
    else if (m || !h.type.isTextblock)
      break;
  }
  for (let f = r.openStart; f >= 0; f--) {
    let h = (f + c + 1) % (r.openStart + 1), m = u[h];
    if (m)
      for (let y = 0; y < s.length; y++) {
        let v = s[(y + a) % s.length], b = !0;
        v < 0 && (b = !1, v = -v);
        let x = i.node(v - 1), C = i.index(v - 1);
        if (x.canReplaceWith(C, C, m.type, m.marks))
          return n.replace(i.before(v), b ? o.after(v) : t, new ye(Fa(r.content, 0, r.openStart, h), h, r.openEnd));
      }
  }
  let d = n.steps.length;
  for (let f = s.length - 1; f >= 0 && (n.replace(e, t, r), !(n.steps.length > d)); f--) {
    let h = s[f];
    h < 0 || (e = i.before(h), t = o.after(h));
  }
}
function Fa(n, e, t, r, i) {
  if (e < t) {
    let o = n.firstChild;
    n = n.replaceChild(0, o.copy(Fa(o.content, e + 1, t, r, o)));
  }
  if (e > r) {
    let o = i.contentMatchAt(0), s = o.fillBefore(n).append(n);
    n = s.append(o.matchFragment(s).fillBefore(te.empty, !0));
  }
  return n;
}
function Lf(n, e, t, r) {
  if (!r.isInline && e == t && n.doc.resolve(e).parent.content.size) {
    let i = Af(n.doc, e, r.type);
    i != null && (e = t = i);
  }
  n.replaceRange(e, t, new ye(te.from(r), 0, 0));
}
function Pf(n, e, t) {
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
  let o = Ba(r, i);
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
function Ba(n, e) {
  let t = [], r = Math.min(n.depth, e.depth);
  for (let i = r; i >= 0; i--) {
    let o = n.start(i);
    if (o < n.pos - (n.depth - i) || e.end(i) > e.pos + (e.depth - i) || n.node(i).type.spec.isolating || e.node(i).type.spec.isolating)
      break;
    (o == e.start(i) || i == n.depth && i == e.depth && n.parent.inlineContent && e.parent.inlineContent && i && e.start(i - 1) == o - 1) && t.push(i);
  }
  return t;
}
class br extends qt {
  /**
  Construct an attribute step.
  */
  constructor(e, t, r) {
    super(), this.pos = e, this.attr = t, this.value = r;
  }
  apply(e) {
    let t = e.nodeAt(this.pos);
    if (!t)
      return At.fail("No node at attribute step's position");
    let r = /* @__PURE__ */ Object.create(null);
    for (let o in t.attrs)
      r[o] = t.attrs[o];
    r[this.attr] = this.value;
    let i = t.type.create(r, null, t.marks);
    return At.fromReplace(e, this.pos, this.pos + 1, new ye(te.from(i), 0, t.isLeaf ? 0 : 1));
  }
  getMap() {
    return Qt.empty;
  }
  invert(e) {
    return new br(this.pos, this.attr, e.nodeAt(this.pos).attrs[this.attr]);
  }
  map(e) {
    let t = e.mapResult(this.pos, 1);
    return t.deletedAfter ? null : new br(t.pos, this.attr, this.value);
  }
  toJSON() {
    return { stepType: "attr", pos: this.pos, attr: this.attr, value: this.value };
  }
  static fromJSON(e, t) {
    if (typeof t.pos != "number" || typeof t.attr != "string")
      throw new RangeError("Invalid input for AttrStep.fromJSON");
    return new br(t.pos, t.attr, t.value);
  }
}
qt.jsonID("attr", br);
class Jr extends qt {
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
    return At.ok(r);
  }
  getMap() {
    return Qt.empty;
  }
  invert(e) {
    return new Jr(this.attr, e.attrs[this.attr]);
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
    return new Jr(t.attr, t.value);
  }
}
qt.jsonID("docAttr", Jr);
let kr = class extends Error {
};
kr = function n(e) {
  let t = Error.call(this, e);
  return t.__proto__ = n.prototype, t;
};
kr.prototype = Object.create(Error.prototype);
kr.prototype.constructor = kr;
kr.prototype.name = "TransformError";
class zf {
  /**
  Create a transform that starts with the given document.
  */
  constructor(e) {
    this.doc = e, this.steps = [], this.docs = [], this.mapping = new Bi();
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
      throw new kr(t.failed);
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
    let i = eo(this.doc, e, t, r);
    return i && this.step(i), this;
  }
  /**
  Replace the given range with the given content, which may be a
  fragment, node, or array of nodes.
  */
  replaceWith(e, t, r) {
    return this.replace(e, t, new ye(te.from(r), 0, 0));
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
    return $f(this, e, t, r), this;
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
    return Lf(this, e, t, r), this;
  }
  /**
  Delete the given range, expanding it to cover fully covered
  parent nodes until a valid replace is found.
  */
  deleteRange(e, t) {
    return Pf(this, e, t), this;
  }
  /**
  Split the content in the given range off from its parent, if there
  is sibling content before or after it, and move it up the tree to
  the depth specified by `target`. You'll probably want to use
  [`liftTarget`](https://prosemirror.net/docs/ref/#transform.liftTarget) to compute `target`, to make
  sure the lift is valid.
  */
  lift(e, t) {
    return vf(this, e, t), this;
  }
  /**
  Join the blocks around the given position. If depth is 2, their
  last and first siblings are also joined, and so on.
  */
  join(e, t = 1) {
    return Mf(this, e, t), this;
  }
  /**
  Wrap the given [range](https://prosemirror.net/docs/ref/#model.NodeRange) in the given set of wrappers.
  The wrappers are assumed to be valid in this position, and should
  probably be computed with [`findWrapping`](https://prosemirror.net/docs/ref/#transform.findWrapping).
  */
  wrap(e, t) {
    return kf(this, e, t), this;
  }
  /**
  Set the type of all textblocks (partly) between `from` and `to` to
  the given node type with the given attributes.
  */
  setBlockType(e, t = e, r, i = null) {
    return Sf(this, e, t, r, i), this;
  }
  /**
  Change the type, attributes, and/or marks of the node at `pos`.
  When `type` isn't given, the existing node type is preserved,
  */
  setNodeMarkup(e, t, r = null, i) {
    return Nf(this, e, t, r, i), this;
  }
  /**
  Set a single attribute on a given node to a new value.
  The `pos` addresses the document content. Use `setDocAttribute`
  to set attributes on the document itself.
  */
  setNodeAttribute(e, t, r) {
    return this.step(new br(e, t, r)), this;
  }
  /**
  Set a single attribute on the document to a new value.
  */
  setDocAttribute(e, t) {
    return this.step(new Jr(e, t)), this;
  }
  /**
  Add a mark to the node at position `pos`.
  */
  addNodeMark(e, t) {
    return this.step(new zn(e, t)), this;
  }
  /**
  Remove a mark (or all marks of the given type) from the node at
  position `pos`.
  */
  removeNodeMark(e, t) {
    let r = this.doc.nodeAt(e);
    if (!r)
      throw new RangeError("No node at position " + e);
    if (t instanceof vt)
      t.isInSet(r.marks) && this.step(new Zn(e, t));
    else {
      let i = r.marks, o, s = [];
      for (; o = t.isInSet(i); )
        s.push(new Zn(e, o)), i = o.removeFromSet(i);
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
    return Tf(this, e, t, r), this;
  }
  /**
  Add the given mark to the inline content between `from` and `to`.
  */
  addMark(e, t, r) {
    return gf(this, e, t, r), this;
  }
  /**
  Remove marks from inline nodes between `from` and `to`. When
  `mark` is a single mark, remove precisely that mark. When it is
  a mark type, remove all marks of that type. When it is null,
  remove all marks of any type.
  */
  removeMark(e, t, r) {
    return yf(this, e, t, r), this;
  }
  /**
  Removes all marks and nodes from the content of the node at
  `pos` that don't match the given new parent node type. Accepts
  an optional starting [content match](https://prosemirror.net/docs/ref/#model.ContentMatch) as
  third argument.
  */
  clearIncompatible(e, t, r) {
    return Zo(this, e, t, r), this;
  }
}
const po = /* @__PURE__ */ Object.create(null);
class St {
  /**
  Initialize a selection with the head and anchor and ranges. If no
  ranges are given, constructs a single range across `$anchor` and
  `$head`.
  */
  constructor(e, t, r) {
    this.$anchor = e, this.$head = t, this.ranges = r || [new Of(e.min(t), e.max(t))];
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
      e.replaceRange(c.map(a.pos), c.map(u.pos), l ? ye.empty : t), l == 0 && Js(e, o, (r ? r.isInline : i && i.isTextblock) ? -1 : 1);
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
      o ? e.deleteRange(u, c) : (e.replaceRangeWith(u, c, t), Js(e, r, t.isInline ? -1 : 1));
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
    let i = e.parent.inlineContent ? new Jt(e) : ur(e.node(0), e.parent, e.pos, e.index(), t, r);
    if (i)
      return i;
    for (let o = e.depth - 1; o >= 0; o--) {
      let s = t < 0 ? ur(e.node(0), e.node(o), e.before(o + 1), e.index(o), t, r) : ur(e.node(0), e.node(o), e.after(o + 1), e.index(o) + 1, t, r);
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
    return this.findFrom(e, t) || this.findFrom(e, -t) || new pn(e.node(0));
  }
  /**
  Find the cursor or leaf node selection closest to the start of
  the given document. Will return an
  [`AllSelection`](https://prosemirror.net/docs/ref/#state.AllSelection) if no valid position
  exists.
  */
  static atStart(e) {
    return ur(e, e, 0, 0, 1) || new pn(e);
  }
  /**
  Find the cursor or leaf node selection closest to the end of the
  given document.
  */
  static atEnd(e) {
    return ur(e, e, e.content.size, e.childCount, -1) || new pn(e);
  }
  /**
  Deserialize the JSON representation of a selection. Must be
  implemented for custom classes (as a static class method).
  */
  static fromJSON(e, t) {
    if (!t || !t.type)
      throw new RangeError("Invalid input for Selection.fromJSON");
    let r = po[t.type];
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
    if (e in po)
      throw new RangeError("Duplicate use of selection JSON ID " + e);
    return po[e] = t, t.prototype.jsonID = e, t;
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
    return Jt.between(this.$anchor, this.$head).getBookmark();
  }
}
St.prototype.visible = !0;
class Of {
  /**
  Create a range.
  */
  constructor(e, t) {
    this.$from = e, this.$to = t;
  }
}
let Ys = !1;
function Us(n) {
  !Ys && !n.parent.inlineContent && (Ys = !0, console.warn("TextSelection endpoint not pointing into a node with inline content (" + n.parent.type.name + ")"));
}
class Jt extends St {
  /**
  Construct a text selection between the given points.
  */
  constructor(e, t = e) {
    Us(e), Us(t), super(e, t);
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
      return St.near(r);
    let i = e.resolve(t.map(this.anchor));
    return new Jt(i.parent.inlineContent ? i : r, r);
  }
  replace(e, t = ye.empty) {
    if (super.replace(e, t), t == ye.empty) {
      let r = this.$from.marksAcross(this.$to);
      r && e.ensureMarks(r);
    }
  }
  eq(e) {
    return e instanceof Jt && e.anchor == this.anchor && e.head == this.head;
  }
  getBookmark() {
    return new to(this.anchor, this.head);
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
    return new Jt(e.resolve(t.anchor), e.resolve(t.head));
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
      let o = St.findFrom(t, r, !0) || St.findFrom(t, -r, !0);
      if (o)
        t = o.$head;
      else
        return St.near(t, r);
    }
    return e.parent.inlineContent || (i == 0 ? e = t : (e = (St.findFrom(e, -r, !0) || St.findFrom(e, r, !0)).$anchor, e.pos < t.pos != i < 0 && (e = t))), new Jt(e, t);
  }
}
St.jsonID("text", Jt);
class to {
  constructor(e, t) {
    this.anchor = e, this.head = t;
  }
  map(e) {
    return new to(e.map(this.anchor), e.map(this.head));
  }
  resolve(e) {
    return Jt.between(e.resolve(this.anchor), e.resolve(this.head));
  }
}
class xt extends St {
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
    return r ? St.near(o) : new xt(o);
  }
  content() {
    return new ye(te.from(this.node), 0, 0);
  }
  eq(e) {
    return e instanceof xt && e.anchor == this.anchor;
  }
  toJSON() {
    return { type: "node", anchor: this.anchor };
  }
  getBookmark() {
    return new Qo(this.anchor);
  }
  /**
  @internal
  */
  static fromJSON(e, t) {
    if (typeof t.anchor != "number")
      throw new RangeError("Invalid input for NodeSelection.fromJSON");
    return new xt(e.resolve(t.anchor));
  }
  /**
  Create a node selection from non-resolved positions.
  */
  static create(e, t) {
    return new xt(e.resolve(t));
  }
  /**
  Determines whether the given node may be selected as a node
  selection.
  */
  static isSelectable(e) {
    return !e.isText && e.type.spec.selectable !== !1;
  }
}
xt.prototype.visible = !1;
St.jsonID("node", xt);
class Qo {
  constructor(e) {
    this.anchor = e;
  }
  map(e) {
    let { deleted: t, pos: r } = e.mapResult(this.anchor);
    return t ? new to(r, r) : new Qo(r);
  }
  resolve(e) {
    let t = e.resolve(this.anchor), r = t.nodeAfter;
    return r && xt.isSelectable(r) ? new xt(t) : St.near(t);
  }
}
class pn extends St {
  /**
  Create an all-selection over the given document.
  */
  constructor(e) {
    super(e.resolve(0), e.resolve(e.content.size));
  }
  replace(e, t = ye.empty) {
    if (t == ye.empty) {
      e.delete(0, e.doc.content.size);
      let r = St.atStart(e.doc);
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
    return new pn(e);
  }
  map(e) {
    return new pn(e);
  }
  eq(e) {
    return e instanceof pn;
  }
  getBookmark() {
    return Ff;
  }
}
St.jsonID("all", pn);
const Ff = {
  map() {
    return this;
  },
  resolve(n) {
    return new pn(n);
  }
};
function ur(n, e, t, r, i, o = !1) {
  if (e.inlineContent)
    return Jt.create(n, t);
  for (let s = r - (i > 0 ? 0 : 1); i > 0 ? s < e.childCount : s >= 0; s += i) {
    let l = e.child(s);
    if (l.isAtom) {
      if (!o && xt.isSelectable(l))
        return xt.create(n, t - (i < 0 ? l.nodeSize : 0));
    } else {
      let a = ur(n, l, t + i, i < 0 ? l.childCount : 0, i, o);
      if (a)
        return a;
    }
    t += l.nodeSize * i;
  }
  return null;
}
function Js(n, e, t) {
  let r = n.steps.length - 1;
  if (r < e)
    return;
  let i = n.steps[r];
  if (!(i instanceof Mt || i instanceof Lt))
    return;
  let o = n.mapping.maps[r], s;
  o.forEach((l, a, u, c) => {
    s == null && (s = c);
  }), n.setSelection(St.near(n.doc.resolve(s), t));
}
function Gs(n, e) {
  return !e || !n ? n : n.bind(e);
}
class bi {
  constructor(e, t, r) {
    this.name = e, this.init = Gs(t.init, r), this.apply = Gs(t.apply, r);
  }
}
new bi("doc", {
  init(n) {
    return n.doc || n.schema.topNodeType.createAndFill();
  },
  apply(n) {
    return n.doc;
  }
}), new bi("selection", {
  init(n, e) {
    return n.selection || St.atStart(e.doc);
  },
  apply(n) {
    return n.selection;
  }
}), new bi("storedMarks", {
  init(n) {
    return n.storedMarks || null;
  },
  apply(n, e, t, r) {
    return r.selection.$cursor ? n.storedMarks : null;
  }
}), new bi("scrollToSelection", {
  init() {
    return 0;
  },
  apply(n, e) {
    return n.scrolledIntoView ? e + 1 : e;
  }
});
const Ha = (n, e) => n.selection.empty ? !1 : (e && e(n.tr.deleteSelection().scrollIntoView()), !0);
function Ka(n, e) {
  let { $cursor: t } = n.selection;
  return !t || (e ? !e.endOfTextblock("backward", n) : t.parentOffset > 0) ? null : t;
}
const _a = (n, e, t) => {
  let r = Ka(n, t);
  if (!r)
    return !1;
  let i = es(r);
  if (!i) {
    let s = r.blockRange(), l = s && Rr(s);
    return l == null ? !1 : (e && e(n.tr.lift(s, l).scrollIntoView()), !0);
  }
  let o = i.nodeBefore;
  if (Xa(n, i, e, -1))
    return !0;
  if (r.parent.content.size == 0 && (Sr(o, "end") || xt.isSelectable(o)))
    for (let s = r.depth; ; s--) {
      let l = eo(n.doc, r.before(s), r.after(s), ye.empty);
      if (l && l.slice.size < l.to - l.from) {
        if (e) {
          let a = n.tr.step(l);
          a.setSelection(Sr(o, "end") ? St.findFrom(a.doc.resolve(a.mapping.map(i.pos, -1)), -1) : xt.create(a.doc, i.pos - o.nodeSize)), e(a.scrollIntoView());
        }
        return !0;
      }
      if (s == 1 || r.node(s - 1).childCount > 1)
        break;
    }
  return o.isAtom && i.depth == r.depth - 1 ? (e && e(n.tr.delete(i.pos - o.nodeSize, i.pos).scrollIntoView()), !0) : !1;
}, Bf = (n, e, t) => {
  let r = Ka(n, t);
  if (!r)
    return !1;
  let i = es(r);
  return i ? ja(n, i, e) : !1;
}, Hf = (n, e, t) => {
  let r = qa(n, t);
  if (!r)
    return !1;
  let i = ts(r);
  return i ? ja(n, i, e) : !1;
};
function ja(n, e, t) {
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
  let u = eo(n.doc, o, a, ye.empty);
  if (!u || u.from != o || u instanceof Mt && u.slice.size >= a - o)
    return !1;
  if (t) {
    let c = n.tr.step(u);
    c.setSelection(Jt.create(c.doc, o)), t(c.scrollIntoView());
  }
  return !0;
}
function Sr(n, e, t = !1) {
  for (let r = n; r; r = e == "start" ? r.firstChild : r.lastChild) {
    if (r.isTextblock)
      return !0;
    if (t && r.childCount != 1)
      return !1;
  }
  return !1;
}
const Wa = (n, e, t) => {
  let { $head: r, empty: i } = n.selection, o = r;
  if (!i)
    return !1;
  if (r.parent.isTextblock) {
    if (t ? !t.endOfTextblock("backward", n) : r.parentOffset > 0)
      return !1;
    o = es(r);
  }
  let s = o && o.nodeBefore;
  return !s || !xt.isSelectable(s) ? !1 : (e && e(n.tr.setSelection(xt.create(n.doc, o.pos - s.nodeSize)).scrollIntoView()), !0);
};
function es(n) {
  if (!n.parent.type.spec.isolating)
    for (let e = n.depth - 1; e >= 0; e--) {
      if (n.index(e) > 0)
        return n.doc.resolve(n.before(e + 1));
      if (n.node(e).type.spec.isolating)
        break;
    }
  return null;
}
function qa(n, e) {
  let { $cursor: t } = n.selection;
  return !t || (e ? !e.endOfTextblock("forward", n) : t.parentOffset < t.parent.content.size) ? null : t;
}
const Va = (n, e, t) => {
  let r = qa(n, t);
  if (!r)
    return !1;
  let i = ts(r);
  if (!i)
    return !1;
  let o = i.nodeAfter;
  if (Xa(n, i, e, 1))
    return !0;
  if (r.parent.content.size == 0 && (Sr(o, "start") || xt.isSelectable(o))) {
    let s = eo(n.doc, r.before(), r.after(), ye.empty);
    if (s && s.slice.size < s.to - s.from) {
      if (e) {
        let l = n.tr.step(s);
        l.setSelection(Sr(o, "start") ? St.findFrom(l.doc.resolve(l.mapping.map(i.pos)), 1) : xt.create(l.doc, l.mapping.map(i.pos))), e(l.scrollIntoView());
      }
      return !0;
    }
  }
  return o.isAtom && i.depth == r.depth - 1 ? (e && e(n.tr.delete(i.pos, i.pos + o.nodeSize).scrollIntoView()), !0) : !1;
}, Ya = (n, e, t) => {
  let { $head: r, empty: i } = n.selection, o = r;
  if (!i)
    return !1;
  if (r.parent.isTextblock) {
    if (t ? !t.endOfTextblock("forward", n) : r.parentOffset < r.parent.content.size)
      return !1;
    o = ts(r);
  }
  let s = o && o.nodeAfter;
  return !s || !xt.isSelectable(s) ? !1 : (e && e(n.tr.setSelection(xt.create(n.doc, o.pos)).scrollIntoView()), !0);
};
function ts(n) {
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
const Kf = (n, e) => {
  let t = n.selection, r = t instanceof xt, i;
  if (r) {
    if (t.node.isTextblock || !er(n.doc, t.from))
      return !1;
    i = t.from;
  } else if (i = Qi(n.doc, t.from, -1), i == null)
    return !1;
  if (e) {
    let o = n.tr.join(i);
    r && o.setSelection(xt.create(o.doc, i - n.doc.resolve(i).nodeBefore.nodeSize)), e(o.scrollIntoView());
  }
  return !0;
}, _f = (n, e) => {
  let t = n.selection, r;
  if (t instanceof xt) {
    if (t.node.isTextblock || !er(n.doc, t.to))
      return !1;
    r = t.to;
  } else if (r = Qi(n.doc, t.to, 1), r == null)
    return !1;
  return e && e(n.tr.join(r).scrollIntoView()), !0;
}, jf = (n, e) => {
  let { $from: t, $to: r } = n.selection, i = t.blockRange(r), o = i && Rr(i);
  return o == null ? !1 : (e && e(n.tr.lift(i, o).scrollIntoView()), !0);
}, Ua = (n, e) => {
  let { $head: t, $anchor: r } = n.selection;
  return !t.parent.type.spec.code || !t.sameParent(r) ? !1 : (e && e(n.tr.insertText(`
`).scrollIntoView()), !0);
};
function ns(n) {
  for (let e = 0; e < n.edgeCount; e++) {
    let { type: t } = n.edge(e);
    if (t.isTextblock && !t.hasRequiredAttrs())
      return t;
  }
  return null;
}
const Wf = (n, e) => {
  let { $head: t, $anchor: r } = n.selection;
  if (!t.parent.type.spec.code || !t.sameParent(r))
    return !1;
  let i = t.node(-1), o = t.indexAfter(-1), s = ns(i.contentMatchAt(o));
  if (!s || !i.canReplaceWith(o, o, s))
    return !1;
  if (e) {
    let l = t.after(), a = n.tr.replaceWith(l, l, s.createAndFill());
    a.setSelection(St.near(a.doc.resolve(l), 1)), e(a.scrollIntoView());
  }
  return !0;
}, Ja = (n, e) => {
  let t = n.selection, { $from: r, $to: i } = t;
  if (t instanceof pn || r.parent.inlineContent || i.parent.inlineContent)
    return !1;
  let o = ns(i.parent.contentMatchAt(i.indexAfter()));
  if (!o || !o.isTextblock)
    return !1;
  if (e) {
    let s = (!r.parentOffset && i.index() < i.parent.childCount ? r : i).pos, l = n.tr.insert(s, o.createAndFill());
    l.setSelection(Jt.create(l.doc, s + 1)), e(l.scrollIntoView());
  }
  return !0;
}, Ga = (n, e) => {
  let { $cursor: t } = n.selection;
  if (!t || t.parent.content.size)
    return !1;
  if (t.depth > 1 && t.after() != t.end(-1)) {
    let o = t.before();
    if (Nn(n.doc, o))
      return e && e(n.tr.split(o).scrollIntoView()), !0;
  }
  let r = t.blockRange(), i = r && Rr(r);
  return i == null ? !1 : (e && e(n.tr.lift(r, i).scrollIntoView()), !0);
};
function qf(n) {
  return (e, t) => {
    if (e.selection instanceof xt && e.selection.node.isBlock) {
      let { $from: h } = e.selection;
      return !h.parentOffset || !Nn(e.doc, h.pos) ? !1 : (t && t(e.tr.split(h.pos).scrollIntoView()), !0);
    }
    if (!e.selection.$from.depth)
      return !1;
    let r = e.tr;
    !e.selection.empty && (e.selection instanceof Jt || e.selection instanceof pn) && r.deleteSelection();
    let { $from: i } = r.selection, o = r.steps.length, s = [], l, a, u = !1, c = !1;
    for (let h = i.depth; ; h--)
      if (i.node(h).isBlock) {
        u = i.end(h) == i.pos + (i.depth - h), c = i.start(h) == i.pos - (i.depth - h), a = ns(i.node(h - 1).contentMatchAt(i.indexAfter(h - 1))), s.unshift(u && a ? { type: a } : null), l = h;
        break;
      } else {
        if (h == 1)
          return !1;
        s.unshift(null);
      }
    let d = i.pos, f = Nn(r.doc, d, s.length, s);
    if (f || (s[0] = a ? { type: a } : null, f = Nn(r.doc, d, s.length, s)), !f)
      return !1;
    if (r.split(d, s.length, s), !u && c && i.node(l).type != a) {
      let h = r.mapping.slice(o), m = h.map(i.before(l)), y = r.doc.resolve(m);
      a && i.node(l - 1).canReplaceWith(y.index(), y.index() + 1, a) && r.setNodeMarkup(h.map(i.before(l)), a);
    }
    return t && t(r.scrollIntoView()), !0;
  };
}
const Vf = qf(), Yf = (n, e) => {
  let { $from: t, to: r } = n.selection, i, o = t.sharedDepth(r);
  return o == 0 ? !1 : (i = t.before(o), e && e(n.tr.setSelection(xt.create(n.doc, i))), !0);
};
function Uf(n, e, t) {
  let r = e.nodeBefore, i = e.nodeAfter, o = e.index();
  return !r || !i || !r.type.compatibleContent(i.type) ? !1 : !r.content.size && e.parent.canReplace(o - 1, o) ? (t && t(n.tr.delete(e.pos - r.nodeSize, e.pos).scrollIntoView()), !0) : !e.parent.canReplace(o, o + 1) || !(i.isTextblock || er(n.doc, e.pos)) ? !1 : (t && t(n.tr.join(e.pos).scrollIntoView()), !0);
}
function Xa(n, e, t, r) {
  let i = e.nodeBefore, o = e.nodeAfter, s, l, a = i.type.spec.isolating || o.type.spec.isolating;
  if (!a && Uf(n, e, t))
    return !0;
  let u = !a && e.parent.canReplace(e.index(), e.index() + 1);
  if (u && (s = (l = i.contentMatchAt(i.childCount)).findWrapping(o.type)) && l.matchType(s[0] || o.type).validEnd) {
    if (t) {
      let h = e.pos + o.nodeSize, m = te.empty;
      for (let b = s.length - 1; b >= 0; b--)
        m = te.from(s[b].create(null, m));
      m = te.from(i.copy(m));
      let y = n.tr.step(new Lt(e.pos - 1, h, e.pos, h, new ye(m, 1, 0), s.length, !0)), v = y.doc.resolve(h + 2 * s.length);
      v.nodeAfter && v.nodeAfter.type == i.type && er(y.doc, v.pos) && y.join(v.pos), t(y.scrollIntoView());
    }
    return !0;
  }
  let c = o.type.spec.isolating || r > 0 && a ? null : St.findFrom(e, 1), d = c && c.$from.blockRange(c.$to), f = d && Rr(d);
  if (f != null && f >= e.depth)
    return t && t(n.tr.lift(d, f).scrollIntoView()), !0;
  if (u && Sr(o, "start", !0) && Sr(i, "end")) {
    let h = i, m = [];
    for (; m.push(h), !h.isTextblock; )
      h = h.lastChild;
    let y = o, v = 1;
    for (; !y.isTextblock; y = y.firstChild)
      v++;
    if (h.canReplace(h.childCount, h.childCount, y.content)) {
      if (t) {
        let b = te.empty;
        for (let C = m.length - 1; C >= 0; C--)
          b = te.from(m[C].copy(b));
        let x = n.tr.step(new Lt(e.pos - m.length, e.pos + o.nodeSize, e.pos + v, e.pos + o.nodeSize - v, new ye(b, m.length, 0), 0, !0));
        t(x.scrollIntoView());
      }
      return !0;
    }
  }
  return !1;
}
function Za(n) {
  return function(e, t) {
    let r = e.selection, i = n < 0 ? r.$from : r.$to, o = i.depth;
    for (; i.node(o).isInline; ) {
      if (!o)
        return !1;
      o--;
    }
    return i.node(o).isTextblock ? (t && t(e.tr.setSelection(Jt.create(e.doc, n < 0 ? i.start(o) : i.end(o)))), !0) : !1;
  };
}
const Jf = Za(-1), Gf = Za(1);
function Xf(n, e = null) {
  return function(t, r) {
    let { $from: i, $to: o } = t.selection, s = i.blockRange(o), l = s && Da(s, n, e);
    return l ? (r && r(t.tr.wrap(s, l).scrollIntoView()), !0) : !1;
  };
}
function Xs(n, e = null) {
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
function rs(...n) {
  return function(e, t, r) {
    for (let i = 0; i < n.length; i++)
      if (n[i](e, t, r))
        return !0;
    return !1;
  };
}
rs(Ha, _a, Wa);
rs(Ha, Va, Ya);
rs(Ua, Ja, Ga, Vf);
typeof navigator < "u" ? /Mac|iP(hone|[oa]d)/.test(navigator.platform) : typeof os < "u" && os.platform && os.platform() == "darwin";
function Zf(n, e = null) {
  return function(t, r) {
    let { $from: i, $to: o } = t.selection, s = i.blockRange(o);
    if (!s)
      return !1;
    let l = r ? t.tr : null;
    return Qf(l, s, n, e) ? (r && r(l.scrollIntoView()), !0) : !1;
  };
}
function Qf(n, e, t, r = null) {
  let i = !1, o = e, s = e.$from.doc;
  if (e.depth >= 2 && e.$from.node(e.depth - 1).type.compatibleContent(t) && e.startIndex == 0) {
    if (e.$from.index(e.depth - 1) == 0)
      return !1;
    let a = s.resolve(e.start - 2);
    o = new zi(a, a, e.depth), e.endIndex < e.parent.childCount && (e = new zi(e.$from, s.resolve(e.$to.end(e.depth)), e.depth)), i = !0;
  }
  let l = Da(o, t, r, e);
  return l ? (n && eh(n, e, l, i, t), !0) : !1;
}
function eh(n, e, t, r, i) {
  let o = te.empty;
  for (let c = t.length - 1; c >= 0; c--)
    o = te.from(t[c].type.create(t[c].attrs, o));
  n.step(new Lt(e.start - (r ? 2 : 0), e.end, e.start, e.end, new ye(o, 0, 0), t.length, !0));
  let s = 0;
  for (let c = 0; c < t.length; c++)
    t[c].type == i && (s = c + 1);
  let l = t.length - s, a = e.start + t.length - (r ? 2 : 0), u = e.parent;
  for (let c = e.startIndex, d = e.endIndex, f = !0; c < d; c++, f = !1)
    !f && Nn(n.doc, a, l) && (n.split(a, l), a += 2 * l), a += u.child(c).nodeSize;
  return n;
}
function th(n) {
  return function(e, t) {
    let { $from: r, $to: i } = e.selection, o = r.blockRange(i, (s) => s.childCount > 0 && s.firstChild.type == n);
    return o ? t ? r.node(o.depth - 1).type == n ? nh(e, t, n, o) : rh(e, t, o) : !0 : !1;
  };
}
function nh(n, e, t, r) {
  let i = n.tr, o = r.end, s = r.$to.end(r.depth);
  o < s && (i.step(new Lt(o - 1, s, o, s, new ye(te.from(t.create(null, r.parent.copy())), 1, 0), 1, !0)), r = new zi(i.doc.resolve(r.$from.pos), i.doc.resolve(s), r.depth));
  const l = Rr(r);
  if (l == null)
    return !1;
  i.lift(r, l);
  let a = i.doc.resolve(i.mapping.map(o, -1) - 1);
  return er(i.doc, a.pos) && a.nodeBefore.type == a.nodeAfter.type && i.join(a.pos), e(i.scrollIntoView()), !0;
}
function rh(n, e, t) {
  let r = n.tr, i = t.parent;
  for (let h = t.end, m = t.endIndex - 1, y = t.startIndex; m > y; m--)
    h -= i.child(m).nodeSize, r.delete(h - 1, h + 1);
  let o = r.doc.resolve(t.start), s = o.nodeAfter;
  if (r.mapping.map(t.end) != t.start + o.nodeAfter.nodeSize)
    return !1;
  let l = t.startIndex == 0, a = t.endIndex == i.childCount, u = o.node(-1), c = o.index(-1);
  if (!u.canReplace(c + (l ? 0 : 1), c + 1, s.content.append(a ? te.empty : te.from(i))))
    return !1;
  let d = o.pos, f = d + s.nodeSize;
  return r.step(new Lt(d - (l ? 1 : 0), f + (a ? 1 : 0), d + 1, f - 1, new ye((l ? te.empty : te.from(i.copy(te.empty))).append(a ? te.empty : te.from(i.copy(te.empty))), l ? 0 : 1, a ? 0 : 1), l ? 0 : 1)), e(r.scrollIntoView()), !0;
}
function ih(n) {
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
      let u = a.lastChild && a.lastChild.type == l.type, c = te.from(u ? n.create() : null), d = new ye(te.from(n.create(null, te.from(l.type.create(null, c)))), u ? 3 : 1, 0), f = o.start, h = o.end;
      t(e.tr.step(new Lt(f - (u ? 3 : 1), h, f, h, d, 1, !0)).scrollIntoView());
    }
    return !0;
  };
}
function Qa(n) {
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
var oh = class ec {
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
      ...Object.fromEntries(Object.entries(r).map(([f, h]) => [f, (...y) => {
        const v = this.buildProps(u, t), b = h(...y)(v);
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
    const e = ec.createFakeChain();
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
      state: Qa({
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
const sh = () => ({ editor: n, view: e }) => (requestAnimationFrame(() => {
  if (!n.isDestroyed) {
    var t;
    e.dom.blur(), (t = window) === null || t === void 0 || (t = t.getSelection()) === null || t === void 0 || t.removeAllRanges();
  }
}), !0), lh = (n = !0) => ({ commands: e }) => e.setContent("", { emitUpdate: n }), ah = () => ({ state: n, tr: e, dispatch: t }) => {
  const { selection: r } = e, { ranges: i } = r;
  return t && i.forEach(({ $from: o, $to: s }) => {
    n.doc.nodesBetween(o.pos, s.pos, (l, a) => {
      if (l.type.isText) return;
      const { doc: u, mapping: c } = e, d = u.resolve(c.map(a)), f = u.resolve(c.map(a + l.nodeSize)), h = d.blockRange(f);
      if (!h) return;
      const m = Rr(h);
      if (l.type.isTextblock) {
        const { defaultType: y } = d.parent.contentMatchAt(d.index());
        e.setNodeMarkup(h.start, y);
      }
      (m || m === 0) && e.lift(h, m);
    });
  }), !0;
}, ch = (n) => (e) => n(e), uh = () => ({ state: n, dispatch: e }) => Ja(n, e), dh = (n, e) => ({ editor: t, tr: r }) => {
  const { state: i } = t, o = i.doc.slice(n.from, n.to);
  r.deleteRange(n.from, n.to);
  const s = r.mapping.map(e);
  return r.insert(s, o.content), r.setSelection(new sn(r.doc.resolve(Math.max(s - 1, 0)))), !0;
}, fh = () => ({ tr: n, dispatch: e }) => {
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
function jt(n, e) {
  if (typeof n == "string") {
    if (!e.nodes[n]) throw Error(`There is no node type named '${n}'. Maybe you forgot to add the extension?`);
    return e.nodes[n];
  }
  return n;
}
const hh = (n) => ({ tr: e, state: t, dispatch: r }) => {
  const i = jt(n, t.schema), o = e.selection.$anchor;
  for (let s = o.depth; s > 0; s -= 1) if (o.node(s).type === i) {
    if (r) {
      const l = o.before(s), a = o.after(s);
      e.delete(l, a).scrollIntoView();
    }
    return !0;
  }
  return !1;
}, ph = (n) => ({ tr: e, dispatch: t }) => {
  const { from: r, to: i } = n;
  return t && e.delete(r, i), !0;
}, mh = (n) => n.content ? /^text(\*|\+)/.test(n.content) : !1, Zs = (n, e, t) => {
  if (!n.parent.isInline || t === "left" && n.pos > n.start() || t === "right" && n.pos < n.end()) return n.pos;
  const r = e.nodes[n.parent.type.name].spec;
  return mh(r) ? t === "left" ? n.start() - 1 : n.end() + 1 : n.pos;
}, gh = (n, e, t) => ({
  from: Zs(n, t, "left"),
  to: Zs(e, t, "right")
}), yh = () => ({ state: n, dispatch: e }) => {
  if (n.selection.empty) return !1;
  if (e) {
    const t = n.tr, { ranges: r } = n.selection, i = t.steps.length;
    r.forEach((o) => {
      const s = t.mapping.slice(i), l = t.doc.resolve(s.map(o.$from.pos)), a = t.doc.resolve(s.map(o.$to.pos)), { from: u, to: c } = gh(l, a, n.schema);
      t.deleteRange(u, c);
    }), t.selection.empty || t.setSelection(sn.near(t.doc.resolve(t.selection.from))), t.scrollIntoView(), e(t);
  }
  return !0;
}, bh = () => ({ commands: n }) => n.keyboardShortcut("Enter"), vh = () => ({ state: n, dispatch: e }) => Wf(n, e);
function xh(n) {
  return Object.prototype.toString.call(n) === "[object RegExp]";
}
function Hi(n, e, t = { strict: !0 }) {
  const r = Object.keys(e);
  return r.length ? r.every((i) => t.strict ? e[i] === n[i] : xh(e[i]) ? e[i].test(n[i]) : e[i] === n[i]) : !0;
}
function tc(n, e, t = {}) {
  return n.find((r) => r.type === e && Hi(Object.fromEntries(Object.keys(t).map((i) => [i, r.attrs[i]])), t));
}
function Qs(n, e, t = {}) {
  return !!tc(n, e, t);
}
function nc(n, e, t) {
  if (!n || !e) return;
  let r = n.parent.childAfter(n.parentOffset);
  if ((!r.node || !r.node.marks.some((a) => a.type === e)) && (r = n.parent.childBefore(n.parentOffset)), !r.node || !r.node.marks.some((a) => a.type === e)) return;
  if (!t) {
    const a = r.node.marks.find((u) => u.type === e);
    a && (t = a.attrs);
  }
  if (!tc([...r.node.marks], e, t)) return;
  let i = r.index, o = n.start() + r.offset, s = i + 1, l = o + r.node.nodeSize;
  for (; i > 0 && Qs([...n.parent.child(i - 1).marks], e, t); )
    i -= 1, o -= n.parent.child(i).nodeSize;
  for (; s < n.parent.childCount && Qs([...n.parent.child(s).marks], e, t); )
    l += n.parent.child(s).nodeSize, s += 1;
  return {
    from: o,
    to: l
  };
}
function Hn(n, e) {
  if (typeof n == "string") {
    if (!e.marks[n]) throw Error(`There is no mark type named '${n}'. Maybe you forgot to add the extension?`);
    return e.marks[n];
  }
  return n;
}
const wh = (n, e) => ({ tr: t, state: r, dispatch: i }) => {
  const o = Hn(n, r.schema), { doc: s, selection: l } = t, { $from: a, from: u, to: c } = l;
  if (i) {
    const d = nc(a, o, e);
    if (d && d.from <= u && d.to >= c) {
      const f = sn.create(s, d.from, d.to);
      t.setSelection(f);
    }
  }
  return !0;
}, kh = (n) => (e) => {
  const t = typeof n == "function" ? n(e) : n;
  for (let r = 0; r < t.length; r += 1) if (t[r](e)) return !0;
  return !1;
};
function rc(n) {
  return n instanceof sn;
}
function Un(n = 0, e = 0, t = 0) {
  return Math.min(Math.max(n, e), t);
}
function Sh(n, e = null) {
  if (!e) return null;
  const t = pr.atStart(n), r = pr.atEnd(n);
  if (e === "start" || e === !0) return t;
  if (e === "end") return r;
  const i = t.from, o = r.to;
  return e === "all" ? sn.create(n, Un(0, i, o), Un(n.content.size, i, o)) : sn.create(n, Un(e, i, o), Un(e, i, o));
}
function el() {
  return ["Android"].includes(navigator.platform) || /android/i.test(navigator.userAgent);
}
function Ki() {
  return [
    "iPad Simulator",
    "iPhone Simulator",
    "iPod Simulator",
    "iPad",
    "iPhone",
    "iPod"
  ].includes(navigator.platform) || navigator.userAgent.includes("Mac") && "ontouchend" in document;
}
function Ch() {
  return typeof navigator < "u" ? /^((?!chrome|android).)*safari/i.test(navigator.userAgent) : !1;
}
const Nh = (n = null, e = {}) => ({ editor: t, view: r, tr: i, dispatch: o }) => {
  e = {
    scrollIntoView: !0,
    ...e
  };
  const s = () => {
    (Ki() || el()) && r.dom.focus(), Ch() && !Ki() && !el() && r.dom.focus({ preventScroll: !0 }), requestAnimationFrame(() => {
      t.isDestroyed || (r.focus(), e != null && e.scrollIntoView && t.commands.scrollIntoView());
    });
  };
  try {
    if (r.hasFocus() && n === null || n === !1) return !0;
  } catch {
    return !1;
  }
  if (o && n === null && !rc(t.state.selection))
    return s(), !0;
  const l = Sh(i.doc, n) || t.state.selection, a = t.state.selection.eq(l);
  return o && (a || i.setSelection(l), a && i.storedMarks && i.setStoredMarks(i.storedMarks), s()), !0;
}, Th = (n, e) => (t) => n.every((r, i) => e(r, {
  ...t,
  index: i
})), Eh = (n, e) => ({ tr: t, commands: r }) => r.insertContentAt({
  from: t.selection.from,
  to: t.selection.to
}, n, e), ic = (n) => {
  const e = n.childNodes;
  for (let t = e.length - 1; t >= 0; t -= 1) {
    const r = e[t];
    r.nodeType === 3 && r.nodeValue && /^(\n\s\s|\n)$/.test(r.nodeValue) ? n.removeChild(r) : r.nodeType === 1 && ic(r);
  }
  return n;
};
function vi(n) {
  if (typeof window > "u") throw new Error("[tiptap error]: there is no window object available, so this function cannot be used");
  const e = `<body>${n}</body>`, t = new window.DOMParser().parseFromString(e, "text/html").body;
  return ic(t);
}
function oc(n) {
  return typeof (n == null ? void 0 : n.nodesBetween) == "function";
}
function Cr(n, e, t) {
  if (oc(n)) return n;
  const r = typeof n == "object" && n !== null;
  t = {
    slice: !0,
    parseOptions: {},
    ...t
  };
  const i = typeof n == "string";
  if (r) try {
    if (Array.isArray(n) && n.length > 0) return te.fromArray(n.map((s) => e.nodeFromJSON(s)));
    const o = e.nodeFromJSON(n);
    return t.errorOnInvalidContent && o.check(), o;
  } catch (o) {
    if (t.errorOnInvalidContent) throw new Error("[tiptap error]: Invalid JSON content", { cause: o });
    return console.warn("[tiptap warn]: Invalid content.", "Passed value:", n, "Error:", o), Cr("", e, t);
  }
  if (i) {
    if (t.errorOnInvalidContent) {
      let s = !1, l = "";
      const a = new af({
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
      if (t.slice ? yr.fromSchema(a).parseSlice(vi(n), t.parseOptions) : yr.fromSchema(a).parse(vi(n), t.parseOptions), t.errorOnInvalidContent && s) throw new Error("[tiptap error]: Invalid HTML content", { cause: /* @__PURE__ */ new Error(`Invalid element found: ${l}`) });
    }
    const o = yr.fromSchema(e);
    return t.slice ? o.parseSlice(vi(n), t.parseOptions).content : o.parse(vi(n), t.parseOptions);
  }
  return Cr("", e, t);
}
function sc(n) {
  return !("type" in n);
}
function lc(n, e, t) {
  const r = n.steps.length - 1;
  if (r < e) return;
  const i = n.steps[r];
  if (!(i instanceof Mt || i instanceof Lt)) return;
  const o = n.mapping.maps[r];
  let s = 0;
  o.forEach((l, a, u, c) => {
    s === 0 && (s = c);
  }), n.setSelection(pr.near(n.doc.resolve(s), t));
}
const Mh = (n, e, t) => ({ tr: r, dispatch: i, editor: o }) => {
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
      Cr(e, o.schema, {
        parseOptions: u,
        errorOnInvalidContent: !0
      });
    } catch (v) {
      a(v);
    }
    try {
      var s;
      l = Cr(e, o.schema, {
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
    const m = sc(l) ? l.content : [l];
    if (m.forEach((v) => {
      v.check(), f = f ? v.isText && v.marks.length === 0 : !1, h = h ? v.isBlock : !1;
    }), c === d && h) {
      const { parent: v } = r.doc.resolve(c);
      v.isTextblock && !v.type.spec.code && !v.childCount && (c -= 1, d += 1);
    }
    let y;
    if (f)
      Array.isArray(e) ? y = e.map((v) => v.text || "").join("") : oc(e) ? y = m.map((v) => {
        var b;
        return (b = v.text) !== null && b !== void 0 ? b : "";
      }).join("") : typeof e == "object" && e && e.text ? y = e.text : y = e, r.insertText(y, c, d);
    else {
      y = te.from(m);
      const v = r.doc.resolve(c), b = v.node(), x = v.parentOffset === 0, C = b.isText || b.isTextblock, k = b.content.size > 0;
      x && C && k && h && (c = Math.max(0, c - 1)), r.replaceWith(c, d, m);
    }
    t.updateSelection && lc(r, r.steps.length - 1, -1), t.applyInputRules && r.setMeta("applyInputRules", {
      from: c,
      text: y
    }), t.applyPasteRules && r.setMeta("applyPasteRules", {
      from: c,
      text: y
    });
  }
  return !0;
};
function ac(n) {
  for (let e = 0; e < n.edgeCount; e += 1) {
    const { type: t } = n.edge(e);
    if (t.isTextblock && !t.hasRequiredAttrs()) return t;
  }
  return null;
}
const Ah = (n = {}) => ({ tr: e, dispatch: t, editor: r }) => {
  const { pos: i, attrs: o, content: s, updateSelection: l = !0 } = n;
  let a;
  typeof i == "number" ? a = e.doc.resolve(i) : i ? a = i : a = e.selection.$from;
  const u = ac(a.parent.contentMatchAt(a.index()));
  if (!u) return !1;
  const c = Object.keys(u.spec.attrs || {}), d = o ? Object.fromEntries(Object.entries(o).filter(([h]) => c.includes(h))) : {};
  let f;
  if (s) {
    const h = Cr(s, r.schema);
    f = u.createAndFill(d, h);
  } else f = u.createAndFill(d);
  return f ? (t && (e.insert(a.pos, f), l && lc(e, e.steps.length - 1, -1)), !0) : !1;
}, Ih = () => ({ state: n, dispatch: e }) => Kf(n, e), Rh = () => ({ state: n, dispatch: e }) => _f(n, e), Dh = () => ({ state: n, dispatch: e }) => _a(n, e), $h = () => ({ state: n, dispatch: e }) => Va(n, e), Lh = () => ({ state: n, dispatch: e, tr: t }) => {
  try {
    const r = Qi(n.doc, n.selection.$from.pos, -1);
    return r == null ? !1 : (t.join(r, 2), e && e(t), !0);
  } catch {
    return !1;
  }
}, Ph = () => ({ state: n, dispatch: e, tr: t }) => {
  try {
    const r = Qi(n.doc, n.selection.$from.pos, 1);
    return r == null ? !1 : (t.join(r, 2), e && e(t), !0);
  } catch {
    return !1;
  }
}, zh = () => ({ state: n, dispatch: e }) => Bf(n, e), Oh = () => ({ state: n, dispatch: e }) => Hf(n, e);
function cc() {
  return typeof navigator < "u" ? /Mac/.test(navigator.platform) : !1;
}
function Fh(n) {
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
      Ki() || cc() ? s = !0 : i = !0;
    else throw new Error(`Unrecognized modifier name: ${a}`);
  }
  return r && (t = `Alt-${t}`), i && (t = `Ctrl-${t}`), s && (t = `Meta-${t}`), o && (t = `Shift-${t}`), t;
}
const Bh = (n) => ({ editor: e, view: t, tr: r, dispatch: i }) => {
  const o = Fh(n).split(/-(?!$)/), s = o.find((u) => ![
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
function is(n, e, t = {}) {
  const { from: r, to: i, empty: o } = n.selection, s = e ? jt(e, n.schema) : null, l = [];
  n.doc.nodesBetween(r, i, (c, d) => {
    if (c.isText) return;
    const f = Math.max(r, d), h = Math.min(i, d + c.nodeSize);
    l.push({
      node: c,
      from: f,
      to: h
    });
  });
  const a = i - r, u = l.filter((c) => s ? s.name === c.node.type.name : !0).filter((c) => Hi(c.node.attrs, t, { strict: !1 }));
  return o ? !!u.length : u.reduce((c, d) => c + d.to - d.from, 0) >= a;
}
const Hh = (n, e = {}) => ({ state: t, dispatch: r }) => is(t, jt(n, t.schema), e) ? jf(t, r) : !1, Kh = () => ({ state: n, dispatch: e }) => Ga(n, e), _h = (n) => ({ state: e, dispatch: t }) => {
  const r = jt(n, e.schema);
  return th(r)(e, t);
}, jh = () => ({ state: n, dispatch: e }) => Ua(n, e);
function uc(n, e) {
  return e.nodes[n] ? "node" : e.marks[n] ? "mark" : null;
}
function tl(n, e) {
  const t = typeof e == "string" ? [e] : e;
  return Object.keys(n).reduce((r, i) => (t.includes(i) || (r[i] = n[i]), r), {});
}
const Wh = (n, e) => ({ tr: t, state: r, dispatch: i }) => {
  let o = null, s = null;
  const l = uc(typeof n == "string" ? n : n.name, r.schema);
  if (!l) return !1;
  l === "node" && (o = jt(n, r.schema)), l === "mark" && (s = Hn(n, r.schema));
  let a = !1;
  return t.selection.ranges.forEach((u) => {
    r.doc.nodesBetween(u.$from.pos, u.$to.pos, (c, d) => {
      o && o === c.type && (a = !0, i && t.setNodeMarkup(d, void 0, tl(c.attrs, e))), s && c.marks.length && c.marks.forEach((f) => {
        s === f.type && (a = !0, i && t.addMark(d, d + c.nodeSize, s.create(tl(f.attrs, e))));
      });
    });
  }), a;
}, qh = () => ({ tr: n, dispatch: e }) => (e && n.scrollIntoView(), !0), Vh = () => ({ tr: n, dispatch: e }) => {
  if (e) {
    const t = new nu(n.doc);
    n.setSelection(t);
  }
  return !0;
}, Yh = () => ({ state: n, dispatch: e }) => Wa(n, e), Uh = () => ({ state: n, dispatch: e }) => Ya(n, e), Jh = () => ({ state: n, dispatch: e }) => Yf(n, e), Gh = () => ({ state: n, dispatch: e }) => Gf(n, e), Xh = () => ({ state: n, dispatch: e }) => Jf(n, e);
function Zh(n, e, t = {}, r = {}) {
  return Cr(n, e, {
    slice: !1,
    parseOptions: t,
    errorOnInvalidContent: r.errorOnInvalidContent
  });
}
const Qh = (n, { errorOnInvalidContent: e, emitUpdate: t = !0, parseOptions: r = {} } = {}) => ({ editor: i, tr: o, dispatch: s, commands: l }) => {
  const { doc: a } = o;
  if (r.preserveWhitespace !== "full") {
    const u = Zh(n, i.schema, r, { errorOnInvalidContent: e ?? i.options.enableContentCheck });
    if (s) {
      const c = sc(u) ? u.content : [u];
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
function ep(n, e) {
  const t = Hn(e, n.schema), { from: r, to: i, empty: o } = n.selection, s = [];
  o ? (n.storedMarks && s.push(...n.storedMarks), s.push(...n.selection.$head.marks())) : n.doc.nodesBetween(r, i, (a) => {
    s.push(...a.marks);
  });
  const l = s.find((a) => a.type.name === t.name);
  return l ? { ...l.attrs } : {};
}
function tp(n, e) {
  const t = new zf(n);
  return e.forEach((r) => {
    r.steps.forEach((i) => {
      t.step(i);
    });
  }), t;
}
function np(n, e) {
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
function ss(n) {
  return (e) => np(e.$from, n);
}
function Gr(n, e, t) {
  return n.config[e] === void 0 && n.parent ? Gr(n.parent, e, t) : typeof n.config[e] == "function" ? n.config[e].bind({
    ...t,
    parent: n.parent ? Gr(n.parent, e, t) : null
  }) : n.config[e];
}
function rp(n) {
  return typeof n == "function";
}
function Io(n, e = void 0, ...t) {
  return rp(n) ? e ? n.bind(e)(...t) : n(...t) : n;
}
function dc(n) {
  return {
    baseExtensions: n.filter((e) => e.type === "extension"),
    nodeExtensions: n.filter((e) => e.type === "node"),
    markExtensions: n.filter((e) => e.type === "mark")
  };
}
function ip(n, e, t) {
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
function op(n) {
  return Object.fromEntries(Object.entries(n.nodes).filter(([, e]) => e.spec.toText).map(([e, t]) => [e, t.spec.toText]));
}
function sp(n, e = JSON.stringify) {
  const t = {};
  return n.filter((r) => {
    const i = e(r);
    return Object.prototype.hasOwnProperty.call(t, i) ? !1 : t[i] = !0;
  });
}
function lp(n) {
  const e = sp(n);
  return e.length === 1 ? e : e.filter((t, r) => !e.filter((i, o) => o !== r).some((i) => t.oldRange.from >= i.oldRange.from && t.oldRange.to <= i.oldRange.to && t.newRange.from >= i.newRange.from && t.newRange.to <= i.newRange.to));
}
function ap(n) {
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
  }), lp(r);
}
function Ci(n, e, t) {
  return Object.fromEntries(Object.entries(t).filter(([r]) => {
    const i = n.find((o) => o.type === e && o.name === r);
    return i ? i.attribute.keepOnSplit : !1;
  }));
}
function cp(n, e, t = {}) {
  const { empty: r, ranges: i } = n.selection, o = e ? Hn(e, n.schema) : null;
  if (r) return !!(n.storedMarks || n.selection.$from.marks()).filter((c) => o ? o.name === c.type.name : !0).find((c) => Hi(c.attrs, t, { strict: !1 }));
  let s = 0;
  const l = [];
  if (i.forEach(({ $from: c, $to: d }) => {
    const f = c.pos, h = d.pos;
    n.doc.nodesBetween(f, h, (m, y) => {
      if (o && m.inlineContent && !m.type.allowsMarkType(o)) return !1;
      if (!m.isText && !m.marks.length) return;
      const v = Math.max(f, y), b = Math.min(h, y + m.nodeSize), x = b - v;
      s += x, l.push(...m.marks.map((C) => ({
        mark: C,
        from: v,
        to: b
      })));
    });
  }), s === 0) return !1;
  const a = l.filter((c) => o ? o.name === c.mark.type.name : !0).filter((c) => Hi(c.mark.attrs, t, { strict: !1 })).reduce((c, d) => c + d.to - d.from, 0), u = l.filter((c) => o ? c.mark.type !== o && c.mark.type.excludes(o) : !0).reduce((c, d) => c + d.to - d.from, 0);
  return (a > 0 ? a + u : a) >= s;
}
function mo(n, e) {
  const { nodeExtensions: t } = dc(e), r = t.find((o) => o.name === n);
  if (!r) return !1;
  const i = Io(Gr(r, "group", {
    name: r.name,
    options: r.options,
    storage: r.storage
  }));
  return typeof i != "string" ? !1 : i.split(" ").includes("list");
}
function fc(n, { checkChildren: e = !0, ignoreWhitespace: t = !1 } = {}) {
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
      i !== !1 && (fc(o, {
        ignoreWhitespace: t,
        checkChildren: e
      }) || (i = !1));
    }), i;
  }
  return !1;
}
function up(n, e, t) {
  const { selection: r } = e;
  let i = null;
  if (rc(r) && (i = r.$cursor), i) {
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
        const h = !f || f.type.allowsMarkType(t), m = !!t.isInSet(c.marks) || !c.marks.some((y) => y.type.excludes(t));
        u = h && m;
      }
      return !u;
    }), u;
  });
}
const dp = (n, e = {}) => ({ tr: t, state: r, dispatch: i }) => {
  const { selection: o } = t, { empty: s, ranges: l } = o, a = Hn(n, r.schema);
  if (i)
    if (s) {
      const u = ep(r, a);
      t.addStoredMark(a.create({
        ...u,
        ...e
      }));
    } else l.forEach((u) => {
      const c = u.$from.pos, d = u.$to.pos;
      r.doc.nodesBetween(c, d, (f, h) => {
        const m = Math.max(h, c), y = Math.min(h + f.nodeSize, d);
        f.marks.find((v) => v.type === a) ? f.marks.forEach((v) => {
          a === v.type && t.addMark(m, y, a.create({
            ...v.attrs,
            ...e
          }));
        }) : t.addMark(m, y, a.create(e));
      });
    });
  return up(r, t, a);
}, fp = (n, e) => ({ tr: t }) => (t.setMeta(n, e), !0), hp = (n, e = {}) => ({ state: t, dispatch: r, chain: i }) => {
  const o = jt(n, t.schema);
  let s;
  return t.selection.$anchor.sameParent(t.selection.$head) && (s = t.selection.$anchor.parent.attrs), o.isTextblock ? i().command(({ commands: l }) => Xs(o, {
    ...s,
    ...e
  })(t) ? !0 : l.clearNodes()).command(({ state: l }) => Xs(o, {
    ...s,
    ...e
  })(l, r)).run() : (console.warn('[tiptap warn]: Currently "setNode()" only supports text block nodes.'), !1);
}, pp = (n) => ({ tr: e, dispatch: t }) => {
  if (t) {
    const { doc: r } = e, i = Un(n, 0, r.content.size), o = vr.create(r, i);
    e.setSelection(o);
  }
  return !0;
}, mp = (n, e) => ({ tr: t, state: r, dispatch: i }) => {
  const { selection: o } = r;
  let s, l;
  return typeof e == "number" ? (s = e, l = e) : e && "from" in e && "to" in e ? (s = e.from, l = e.to) : (s = o.from, l = o.to), i && t.doc.nodesBetween(s, l, (a, u) => {
    a.isText || t.setNodeMarkup(u, void 0, {
      ...a.attrs,
      dir: n
    });
  }), !0;
}, gp = (n) => ({ tr: e, dispatch: t }) => {
  if (t) {
    const { doc: r } = e, { from: i, to: o } = typeof n == "number" ? {
      from: n,
      to: n
    } : n, s = sn.atStart(r).from, l = sn.atEnd(r).to, a = Un(i, s, l), u = Un(o, s, l), c = sn.create(r, a, u);
    e.setSelection(c);
  }
  return !0;
}, yp = (n) => ({ state: e, dispatch: t }) => {
  const r = jt(n, e.schema);
  return ih(r)(e, t);
};
function nl(n, e) {
  const t = n.storedMarks || n.selection.$to.parentOffset && n.selection.$from.marks();
  if (t) {
    const r = t.filter((i) => e == null ? void 0 : e.includes(i.type.name));
    n.tr.ensureMarks(r);
  }
}
const bp = ({ keepMarks: n = !0 } = {}) => ({ tr: e, state: t, dispatch: r, editor: i }) => {
  const { selection: o, doc: s } = e, { $from: l, $to: a } = o, u = i.extensionManager.attributes, c = Ci(u, l.node().type.name, l.node().attrs);
  if (o instanceof vr && o.node.isBlock)
    return !l.parentOffset || !Nn(s, l.pos) ? !1 : (r && (n && nl(t, i.extensionManager.splittableMarks), e.split(l.pos).scrollIntoView()), !0);
  if (!l.parent.isBlock) return !1;
  const d = a.parentOffset === a.parent.content.size, f = l.depth === 0 ? void 0 : ac(l.node(-1).contentMatchAt(l.indexAfter(-1)));
  let h = d && f ? [{
    type: f,
    attrs: c
  }] : void 0, m = Nn(e.doc, e.mapping.map(l.pos), 1, h);
  if (!h && !m && Nn(e.doc, e.mapping.map(l.pos), 1, f ? [{ type: f }] : void 0) && (m = !0, h = f ? [{
    type: f,
    attrs: c
  }] : void 0), r) {
    if (m && (o instanceof sn && e.deleteSelection(), e.split(e.mapping.map(l.pos), 1, h), f && !d && !l.parentOffset && l.parent.type !== f)) {
      const y = e.mapping.map(l.before()), v = e.doc.resolve(y);
      l.node(-1).canReplaceWith(v.index(), v.index() + 1, f) && e.setNodeMarkup(e.mapping.map(l.before()), f);
    }
    n && nl(t, i.extensionManager.splittableMarks), e.scrollIntoView();
  }
  return m;
}, vp = (n, e = {}) => ({ tr: t, state: r, dispatch: i, editor: o }) => {
  const s = jt(n, r.schema), { $from: l, $to: a } = r.selection, u = r.selection.node;
  if (u && u.isBlock || l.depth < 2 || !l.sameParent(a)) return !1;
  const c = l.node(-1);
  if (c.type !== s) return !1;
  const d = o.extensionManager.attributes;
  if (l.parent.content.size === 0 && l.node(-1).childCount === l.indexAfter(-1)) {
    if (l.depth === 2 || l.node(-3).type !== s || l.index(-2) !== l.node(-2).childCount - 1) return !1;
    if (i) {
      var f;
      let b = te.empty;
      const x = l.index(-1) ? 1 : l.index(-2) ? 2 : 3;
      for (let F = l.depth - x; F >= l.depth - 3; F -= 1) b = te.from(l.node(F).copy(b));
      const C = l.indexAfter(-1) < l.node(-2).childCount ? 1 : l.indexAfter(-2) < l.node(-3).childCount ? 2 : 3, k = {
        ...Ci(d, l.node().type.name, l.node().attrs),
        ...e
      }, T = ((f = s.contentMatch.defaultType) === null || f === void 0 ? void 0 : f.createAndFill(k)) || void 0;
      b = b.append(te.from(s.createAndFill(null, T) || void 0));
      const E = l.before(l.depth - (x - 1));
      t.replace(E, l.after(-C), new ye(b, 4 - x, 0));
      let O = -1;
      t.doc.nodesBetween(E, t.doc.content.size, (F, w) => {
        if (O > -1) return !1;
        F.isTextblock && F.content.size === 0 && (O = w + 1);
      }), O > -1 && t.setSelection(sn.near(t.doc.resolve(O))), t.scrollIntoView();
    }
    return !0;
  }
  const h = a.pos === l.end() ? c.contentMatchAt(0).defaultType : null, m = {
    ...Ci(d, c.type.name, c.attrs),
    ...e
  }, y = {
    ...Ci(d, l.node().type.name, l.node().attrs),
    ...e
  };
  t.delete(l.pos, a.pos);
  const v = h ? [{
    type: s,
    attrs: m
  }, {
    type: h,
    attrs: y
  }] : [{
    type: s,
    attrs: m
  }];
  if (!Nn(t.doc, l.pos, 2)) return !1;
  if (i) {
    const { selection: b, storedMarks: x } = r, { splittableMarks: C } = o.extensionManager, k = x || b.$to.parentOffset && b.$from.marks();
    if (t.split(l.pos, 2, v).scrollIntoView(), !k || !i) return !0;
    const T = k.filter((E) => C.includes(E.type.name));
    t.ensureMarks(T);
  }
  return !0;
};
function rl(n) {
  return !n || n === "1" ? null : n;
}
function hc(n, e) {
  return rl(n) === rl(e);
}
const go = (n, e) => {
  const t = ss((o) => o.type === e)(n.selection);
  if (!t) return !0;
  const r = n.doc.resolve(Math.max(0, t.pos - 1)).before(t.depth);
  if (r === void 0) return !0;
  const i = n.doc.nodeAt(r);
  return !(t.node.type === (i == null ? void 0 : i.type) && er(n.doc, t.pos)) || !hc(t.node.attrs.type, i == null ? void 0 : i.attrs.type) || n.join(t.pos), !0;
}, yo = (n, e) => {
  const t = ss((o) => o.type === e)(n.selection);
  if (!t) return !0;
  const r = n.doc.resolve(t.start).after(t.depth);
  if (r === void 0) return !0;
  const i = n.doc.nodeAt(r);
  return !(t.node.type === (i == null ? void 0 : i.type) && er(n.doc, r)) || !hc(t.node.attrs.type, i == null ? void 0 : i.attrs.type) || n.join(r), !0;
};
function xp(n) {
  const e = n.doc, t = e.firstChild;
  if (!t) return null;
  const r = e.resolve(1), i = e.resolve(t.nodeSize - 1);
  return sn.between(r, i);
}
const wp = (n, e, t, r = {}) => ({ editor: i, tr: o, state: s, dispatch: l, chain: a, commands: u, can: c }) => {
  const { extensions: d, splittableMarks: f } = i.extensionManager, h = jt(n, s.schema), m = jt(e, s.schema), { selection: y, storedMarks: v } = s, { $from: b, $to: x } = y, C = b.blockRange(x), k = v || y.$to.parentOffset && y.$from.marks();
  if (!C) return !1;
  const T = ss((W) => mo(W.type.name, d))(y), E = y.from === 0 && y.to === s.doc.content.size, O = s.doc.content.content, F = O.length === 1 ? O[0] : null, w = E && F && mo(F.type.name, d) ? {
    node: F,
    pos: 0
  } : null, D = T ?? w, L = !!T && C.depth >= 1 && C.depth - T.depth <= 1, P = !!w;
  if ((L || P) && D) {
    if (D.node.type === h)
      return E && P ? a().command(({ tr: W, dispatch: V }) => {
        const ce = xp(W);
        return ce ? (W.setSelection(ce), V && V(W), !0) : !1;
      }).liftListItem(m).run() : u.liftListItem(m);
    if (mo(D.node.type.name, d) && h.validContent(D.node.content)) return a().command(() => (o.setNodeMarkup(D.pos, h), !0)).command(() => go(o, h)).command(() => yo(o, h)).run();
  }
  return !t || !k || !l ? a().command(() => c().wrapInList(h, r) ? !0 : u.clearNodes()).wrapInList(h, r).command(() => go(o, h)).command(() => yo(o, h)).run() : a().command(() => {
    const W = c().wrapInList(h, r), V = k.filter((ce) => f.includes(ce.type.name));
    return o.ensureMarks(V), W ? !0 : u.clearNodes();
  }).wrapInList(h, r).command(() => go(o, h)).command(() => yo(o, h)).run();
}, kp = (n, e = {}, t = {}) => ({ state: r, commands: i }) => {
  const { extendEmptyMarkRange: o = !1 } = t, s = Hn(n, r.schema);
  return cp(r, s, e) ? i.unsetMark(s, { extendEmptyMarkRange: o }) : i.setMark(s, e);
}, Sp = (n, e, t = {}) => ({ state: r, commands: i }) => {
  const o = jt(n, r.schema), s = jt(e, r.schema), l = is(r, o, t);
  let a;
  return r.selection.$anchor.sameParent(r.selection.$head) && (a = r.selection.$anchor.parent.attrs), l ? i.setNode(s, a) : i.setNode(o, {
    ...a,
    ...t
  });
}, Cp = (n, e = {}) => ({ state: t, commands: r }) => {
  const i = jt(n, t.schema);
  return is(t, i, e) ? r.lift(i) : r.wrapIn(i, e);
}, Np = () => ({ state: n, dispatch: e }) => {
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
}, Tp = (n = {}) => ({ tr: e, dispatch: t, editor: r }) => {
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
}, Ep = (n, e = {}) => ({ tr: t, state: r, dispatch: i }) => {
  const { extendEmptyMarkRange: o = !1 } = e, { selection: s } = t, l = Hn(n, r.schema), { $from: a, empty: u, ranges: c } = s;
  if (!i) return !0;
  if (u && o) {
    var d;
    let { from: f, to: h } = s;
    const m = nc(a, l, (d = a.marks().find((y) => y.type === l)) === null || d === void 0 ? void 0 : d.attrs);
    m && (f = m.from, h = m.to), t.removeMark(f, h, l);
  } else c.forEach((f) => {
    t.removeMark(f.$from.pos, f.$to.pos, l);
  });
  return t.removeStoredMark(l), !0;
}, Mp = (n) => ({ tr: e, state: t, dispatch: r }) => {
  const { selection: i } = t;
  let o, s;
  return typeof n == "number" ? (o = n, s = n) : n && "from" in n && "to" in n ? (o = n.from, s = n.to) : (o = i.from, s = i.to), r && e.doc.nodesBetween(o, s, (l, a) => {
    if (l.isText) return;
    const u = { ...l.attrs };
    delete u.dir, e.setNodeMarkup(a, void 0, u);
  }), !0;
}, Ap = (n, e = {}) => ({ tr: t, state: r, dispatch: i }) => {
  let o = null, s = null;
  const l = uc(typeof n == "string" ? n : n.name, r.schema);
  if (!l) return !1;
  l === "node" && (o = jt(n, r.schema)), l === "mark" && (s = Hn(n, r.schema));
  let a = !1;
  return t.selection.ranges.forEach((u) => {
    const c = u.$from.pos, d = u.$to.pos;
    let f, h, m, y;
    t.selection.empty ? r.doc.nodesBetween(c, d, (v, b) => {
      o && o === v.type && (a = !0, m = Math.max(b, c), y = Math.min(b + v.nodeSize, d), f = b, h = v);
    }) : r.doc.nodesBetween(c, d, (v, b) => {
      b < c && o && o === v.type && (a = !0, m = Math.max(b, c), y = Math.min(b + v.nodeSize, d), f = b, h = v), b >= c && b <= d && (o && o === v.type && (a = !0, i && t.setNodeMarkup(b, void 0, {
        ...v.attrs,
        ...e
      })), s && v.marks.length && v.marks.forEach((x) => {
        if (s === x.type && (a = !0, i)) {
          const C = Math.max(b, c), k = Math.min(b + v.nodeSize, d);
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
      s === v.type && i && t.addMark(m, y, s.create({
        ...v.attrs,
        ...e
      }));
    }));
  }), a;
}, Ip = new mn("__tiptap_decorations__"), Rp = (n) => ({ tr: e, dispatch: t }) => (t && e.setMeta(Ip, {
  type: "force",
  name: n
}), !0), Dp = (n, e = {}) => ({ state: t, dispatch: r }) => {
  const i = jt(n, t.schema);
  return Xf(i, e)(t, r);
}, $p = (n, e = {}) => ({ state: t, dispatch: r }) => {
  const i = jt(n, t.schema);
  return Zf(i, e)(t, r);
};
var Lp = /* @__PURE__ */ Wd({
  blur: () => sh,
  clearContent: () => lh,
  clearNodes: () => ah,
  command: () => ch,
  createParagraphNear: () => uh,
  cut: () => dh,
  deleteCurrentNode: () => fh,
  deleteNode: () => hh,
  deleteRange: () => ph,
  deleteSelection: () => yh,
  enter: () => bh,
  exitCode: () => vh,
  extendMarkRange: () => wh,
  first: () => kh,
  focus: () => Nh,
  forEach: () => Th,
  insertContent: () => Eh,
  insertContentAt: () => Mh,
  insertDefaultBlock: () => Ah,
  joinBackward: () => Dh,
  joinDown: () => Rh,
  joinForward: () => $h,
  joinItemBackward: () => Lh,
  joinItemForward: () => Ph,
  joinTextblockBackward: () => zh,
  joinTextblockForward: () => Oh,
  joinUp: () => Ih,
  keyboardShortcut: () => Bh,
  lift: () => Hh,
  liftEmptyBlock: () => Kh,
  liftListItem: () => _h,
  newlineInCode: () => jh,
  resetAttributes: () => Wh,
  scrollIntoView: () => qh,
  selectAll: () => Vh,
  selectNodeBackward: () => Yh,
  selectNodeForward: () => Uh,
  selectParentNode: () => Jh,
  selectTextblockEnd: () => Gh,
  selectTextblockStart: () => Xh,
  setContent: () => Qh,
  setMark: () => dp,
  setMeta: () => fp,
  setNode: () => hp,
  setNodeSelection: () => pp,
  setTextDirection: () => mp,
  setTextSelection: () => gp,
  sinkListItem: () => yp,
  splitBlock: () => bp,
  splitListItem: () => vp,
  toggleList: () => wp,
  toggleMark: () => kp,
  toggleNode: () => Sp,
  toggleWrap: () => Cp,
  undoInputRule: () => Np,
  unsetAllMarks: () => Tp,
  unsetMark: () => Ep,
  unsetTextDirection: () => Mp,
  updateAttributes: () => Ap,
  updateDecorations: () => Rp,
  wrapIn: () => Dp,
  wrapInList: () => $p
});
typeof process < "u" && process.env.NODE_ENV;
function Pp(n) {
  return Object.prototype.toString.call(n).slice(8, -1);
}
function xi(n) {
  return Pp(n) !== "Object" ? !1 : n.constructor === Object && Object.getPrototypeOf(n) === Object.prototype;
}
function pc(n, e) {
  const t = { ...n };
  return xi(n) && xi(e) && Object.keys(e).forEach((r) => {
    xi(e[r]) && xi(n[r]) ? t[r] = pc(n[r], e[r]) : t[r] = e[r];
  }), t;
}
var mc = class {
  constructor(n = {}) {
    this.type = "extendable", this.parent = null, this.child = null, this.name = "", this.config = { name: this.name }, this.config = {
      ...this.config,
      ...n
    }, this.name = this.config.name;
  }
  get options() {
    return { ...Io(Gr(this, "addOptions", { name: this.name })) };
  }
  get storage() {
    return { ...Io(Gr(this, "addStorage", {
      name: this.name,
      options: this.options
    })) };
  }
  configure(n = {}) {
    const e = this.extend({
      ...this.config,
      addOptions: () => pc(this.options, n)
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
}, zp = class gc extends mc {
  constructor(...e) {
    super(...e), this.type = "mark";
  }
  /**
  * Create a new Mark instance
  * @param config - Mark configuration object or a function that returns a configuration object
  */
  static create(e = {}) {
    const t = typeof e == "function" ? e() : e;
    return new gc(t);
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
}, an = class yc extends mc {
  constructor(...e) {
    super(...e), this.type = "extension";
  }
  /**
  * Create a new Extension instance
  * @param config - Extension configuration object or a function that returns a configuration object
  */
  static create(e = {}) {
    const t = typeof e == "function" ? e() : e;
    return new yc(t);
  }
  configure(e) {
    return super.configure(e);
  }
  extend(e) {
    const t = typeof e == "function" ? e() : e;
    return super.extend(t);
  }
};
an.create({
  name: "clipboardTextSerializer",
  addOptions() {
    return { blockSeparator: void 0 };
  },
  addProseMirrorPlugins() {
    return [new En({
      key: new mn("clipboardTextSerializer"),
      props: { clipboardTextSerializer: () => {
        const { editor: n } = this, { state: e, schema: t } = n, { doc: r, selection: i } = e, o = op(t), { blockSeparator: s } = this.options, l = {
          ...s !== void 0 ? { blockSeparator: s } : {},
          textSerializers: o
        };
        return [...i.ranges].sort((a, u) => a.$from.pos - u.$from.pos).map(({ $from: a, $to: u }) => ip(r, {
          from: a.pos,
          to: u.pos
        }, l)).join(s ?? `

`);
      } }
    })];
  }
});
an.create({
  name: "commands",
  addCommands() {
    return { ...Lp };
  }
});
an.create({
  name: "delete",
  onUpdate({ transaction: n, appendedTransactions: e }) {
    var t, r;
    const i = () => {
      var o, s, l;
      if ((o = (s = this.editor.options.coreExtensionOptions) === null || s === void 0 || (s = s.delete) === null || s === void 0 || (l = s.filterTransaction) === null || l === void 0 ? void 0 : l.call(s, n)) !== null && o !== void 0 ? o : n.getMeta("y-sync$")) return;
      const a = tp(n.before, [n, ...e]);
      ap(a).forEach((c) => {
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
        if (c instanceof fn) {
          var f, h;
          const m = u.slice(d).map(c.from, -1), y = u.slice(d).map(c.to), v = u.invert().map(m, -1), b = u.invert().map(y), x = m > 0 ? (f = a.doc.nodeAt(m - 1)) === null || f === void 0 ? void 0 : f.marks.some((k) => k.eq(c.mark)) : !1, C = (h = a.doc.nodeAt(y)) === null || h === void 0 ? void 0 : h.marks.some((k) => k.eq(c.mark));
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
              to: y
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
an.create({
  name: "drop",
  addProseMirrorPlugins() {
    return [new En({
      key: new mn("tiptapDrop"),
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
an.create({
  name: "editable",
  addProseMirrorPlugins() {
    return [new En({
      key: new mn("editable"),
      props: { editable: () => this.editor.options.editable }
    })];
  }
});
const Op = new mn("focusEvents");
an.create({
  name: "focusEvents",
  addProseMirrorPlugins() {
    const { editor: n } = this;
    return [new En({
      key: Op,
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
an.create({
  name: "keymap",
  addKeyboardShortcuts() {
    const n = () => this.editor.commands.first(({ commands: s }) => [
      () => s.undoInputRule(),
      () => s.command(({ tr: l }) => {
        const { selection: a, doc: u } = l, { empty: c, $anchor: d } = a, { pos: f, parent: h } = d, m = d.parent.isTextblock && f > 0 ? l.doc.resolve(f - 1) : d, y = m.parent.type.spec.isolating, v = d.pos - d.parentOffset, b = y && m.parent.childCount === 1 ? v === d.pos : pr.atStart(u).from === f;
        return !c || !h.type.isTextblock || h.textContent.length || !b || b && d.parent.type.name === "paragraph" ? !1 : s.clearNodes();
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
    return Ki() || cc() ? o : i;
  },
  addProseMirrorPlugins() {
    return [new En({
      key: new mn("clearDocument"),
      appendTransaction: (n, e, t) => {
        if (n.some((h) => h.getMeta("composition"))) return;
        const r = n.some((h) => h.docChanged) && !e.doc.eq(t.doc), i = n.some((h) => h.getMeta("preventClearDocument"));
        if (!r || i) return;
        const { empty: o, from: s, to: l } = e.selection, a = pr.atStart(e.doc).from, u = pr.atEnd(e.doc).to;
        if (o || !(s === a && l === u) || !fc(t.doc)) return;
        const c = t.tr, d = Qa({
          state: t,
          transaction: c
        }), { commands: f } = new oh({
          editor: this.editor,
          state: d
        });
        if (f.clearNodes(), !!c.steps.length)
          return c;
      }
    })];
  }
});
an.create({
  name: "paste",
  addProseMirrorPlugins() {
    return [new En({
      key: new mn("tiptapPaste"),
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
an.create({
  name: "tabindex",
  addOptions() {
    return { value: void 0 };
  },
  addProseMirrorPlugins() {
    return [new En({
      key: new mn("tabindex"),
      props: { attributes: () => {
        var n;
        return !this.editor.isEditable && this.options.value === void 0 ? {} : { tabindex: (n = this.options.value) !== null && n !== void 0 ? n : "0" };
      } }
    })];
  }
});
an.create({
  name: "textDirection",
  addOptions() {
    return { direction: void 0 };
  },
  addGlobalAttributes() {
    if (!this.options.direction) return [];
    const { nodeExtensions: n } = dc(this.extensions);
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
    return [new En({
      key: new mn("textDirection"),
      props: { attributes: () => {
        const n = this.options.direction;
        return n ? { dir: n } : {};
      } }
    })];
  }
});
const Fp = /* @__PURE__ */ new Set(["b", "strong", "i", "em", "u", "s", "strike", "br", "div", "p", "span", "a"]), Bp = /* @__PURE__ */ new Set([
  "font-family",
  "font-size",
  "font-weight",
  "font-style",
  "text-decoration",
  "text-align",
  "color"
]), Hp = /^(https?:\/\/|mailto:)/i;
function Kp(n) {
  if (!n) return "";
  const e = [];
  for (const t of n.split(";")) {
    const r = t.indexOf(":");
    if (r < 0) continue;
    const i = t.slice(0, r).trim().toLowerCase(), o = t.slice(r + 1).trim();
    Bp.has(i) && o && e.push(`${i}: ${o}`);
  }
  return e.join("; ");
}
function Ro(n) {
  if (n.nodeType === Node.TEXT_NODE) return n;
  if (n.nodeType !== Node.ELEMENT_NODE) return document.createTextNode("");
  const e = n, t = e.tagName.toLowerCase(), r = () => {
    const l = document.createDocumentFragment();
    for (const a of Array.from(e.childNodes)) l.appendChild(Ro(a));
    return l;
  };
  if (!Fp.has(t)) return r();
  if (t === "a") {
    const l = e.getAttribute("href") || "";
    if (!Hp.test(l)) return r();
  }
  const i = document.createElement(t), o = e.getAttribute("style"), s = Kp(o || "");
  if (s && i.setAttribute("style", s), t === "span") {
    const l = e.getAttribute("data-text-style");
    l && i.setAttribute("data-text-style", l);
  }
  if (t === "a") {
    i.setAttribute("href", e.getAttribute("href"));
    const l = e.getAttribute("target"), a = e.getAttribute("rel");
    l && i.setAttribute("target", l), a && i.setAttribute("rel", a);
  }
  for (const l of Array.from(e.childNodes)) i.appendChild(Ro(l));
  return i;
}
function bc(n) {
  return n.replace(/&nbsp;/g, " ").replace(/\u00A0/g, " ");
}
function _p(n) {
  const e = bc(n);
  if (!e || !e.includes("<")) return e;
  const t = document.createElement("template");
  t.innerHTML = e;
  const r = document.createDocumentFragment();
  for (const s of Array.from(t.content.childNodes)) r.appendChild(Ro(s));
  const i = document.createElement("div");
  return i.appendChild(r), i.innerHTML.replace(/<strong(\s|>)/gi, "<b$1").replace(/<\/strong>/gi, "</b>").replace(/<em(\s|>)/gi, "<i$1").replace(/<\/em>/gi, "</i>").replace(/<p([^>]*)><\/p>/gi, "<p$1><br></p>");
}
function _g(n) {
  const e = bc(n);
  if (!e || !e.includes("<")) return e;
  const t = document.createElement("template");
  return t.innerHTML = e, (t.content.textContent || "").replace(/\u00A0/g, " ").replace(/[ \t]+\n/g, `
`).replace(/\n{3,}/g, `

`).trim();
}
function jg(n) {
  return n.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
function jp(n) {
  return n.replace(/<span data-type="token"[^>]*>\{\{([^{}]+)\}\}<\/span>/g, "{{$1}}");
}
function il(n) {
  return n.replace(/\{\{([^{}]+)\}\}/g, (e, t) => `<span data-type="token" data-field="${t}">{{${t}}}</span>`);
}
const Wp = { text: "#52525b" }, qp = ({ node: n, selected: e, extension: t, editor: r, view: i, getPos: o }) => {
  var f;
  const s = n.attrs.field ?? "", l = t.options, a = ((f = l.resolve) == null ? void 0 : f.call(l, s)) ?? null, u = (a == null ? void 0 : a.color) ?? Wp, c = (a == null ? void 0 : a.label) ?? `{{${s}}}`, d = a == null ? void 0 : a.nested;
  return /* @__PURE__ */ p(
    Qc,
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
        var b;
        if (h.button !== 0 || !r.isEditable) return;
        h.preventDefault(), r.isFocused || r.commands.focus();
        const m = typeof o == "function" ? o() : null;
        if (m == null) return;
        const y = i.state.doc.resolve(m), v = y.nodeAfter;
        v && vr.isSelectable(v) && i.dispatch(i.state.tr.setSelection(new vr(y))), (b = l.onTokenClick) == null || b.call(l, s, h.currentTarget.getBoundingClientRect(), m);
      },
      children: d ? /* @__PURE__ */ p("span", { className: "rt-token-nested", children: c }) : c
    }
  );
}, Vp = hu.extend({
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
    return Zc(qp);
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
    return ["span", Xc({ "data-type": "token" }, e), `{{${n.attrs.field ?? ""}}}`];
  },
  renderText({ node: n }) {
    return `{{${n.attrs.field ?? ""}}}`;
  }
}), Yp = 240, Up = 280, Jp = ({ props: n, onApi: e }) => {
  const t = Gi(), r = S(e);
  r.current = e, le(() => {
    r.current(t);
  }, [t]);
  const i = S(null);
  le(() => {
    var s;
    t.pointerDriven || Tn((s = i.current) == null ? void 0 : s.querySelector(".ui-item-highlighted"));
  }, [t.highlightedIndex, t.pointerDriven]), le(() => {
    n.items.length > 0 && t.highlightedIndex === -1 && t.setHighlighted(0, "keyboard");
  }, [n.items.length, t.highlightedIndex, t]);
  const o = ei();
  return /* @__PURE__ */ p(ti.Provider, { value: t, children: /* @__PURE__ */ p(
    "div",
    {
      role: "listbox",
      "data-token-popup": !0,
      className: "ui-menu rounded-lg shadow-xl p-1 flex flex-col min-w-[220px] overflow-y-auto",
      style: { width: Up, maxHeight: Yp },
      onMouseDown: (s) => s.preventDefault(),
      children: /* @__PURE__ */ p("div", { ref: i, children: n.items.map((s) => /* @__PURE__ */ p(
        Gp,
        {
          item: s,
          d: o,
          command: () => n.command({ field: s.key })
        },
        s.key
      )) })
    }
  ) });
}, Gp = ({ item: n, d: e, command: t }) => {
  const { myIndex: r, highlighted: i, setPointer: o } = ta({
    label: () => n.label,
    activate: t
  }), s = it(), l = { padding: `${q(8, 12, s)}px ${q(12, 16, s)}px`, fontSize: q(12, 14, s) };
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
}, ol = () => {
  let n = null;
  const e = (r) => {
    n && (n.props = r, n.holder.style.display = r.items.length > 0 ? "" : "none", n.root.render(
      /* @__PURE__ */ p(Jp, { props: r, onApi: (i) => {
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
      const o = pu(i);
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
        if (l === "Enter" && tn(r)) return !1;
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
}, Xp = zp.create({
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
}), Ni = new mn("retainedSelectionHighlight"), Zp = an.create({
  name: "retainedSelectionHighlight",
  addProseMirrorPlugins() {
    return [
      new En({
        key: Ni,
        state: {
          init: () => ({ held: !1, decorations: ci.empty }),
          apply(n, e) {
            const t = n.getMeta(Ni), r = t ? t.held : e.held;
            if (!r) return { held: !1, decorations: ci.empty };
            const { from: i, to: o, empty: s } = n.selection;
            return {
              held: r,
              decorations: s ? ci.empty : ci.create(n.doc, [ru.inline(i, o, { class: "rt-retained-selection" })])
            };
          }
        },
        props: {
          decorations(n) {
            var e;
            return (e = Ni.getState(n)) == null ? void 0 : e.decorations;
          }
        }
      })
    ];
  }
}), Wg = {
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
function vc(n, e) {
  const t = n.state.doc.resolve(e).nodeBefore;
  return t && t.type.name === "token" ? t.attrs.field ?? "" : null;
}
function Qp(n) {
  const e = n.state.selection.$from, t = e.nodeBefore;
  if (!(t != null && t.isText)) return null;
  const r = t.text || "", i = r.lastIndexOf(".");
  if (i < 0) return null;
  const o = e.pos - r.length + i, s = vc(n, o);
  return s == null ? null : { chipKey: s, dotPos: o };
}
const em = at.forwardRef(({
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
  const m = Wt(), y = (m == null ? void 0 : m.mode) ?? "dark", v = (m == null ? void 0 : m.accent) ?? "zinc", b = S(a);
  b.current = a;
  const x = S(u);
  x.current = u;
  const C = S(c);
  C.current = c;
  const k = S(d);
  k.current = d;
  const T = S(f);
  T.current = f;
  const E = S(null), O = S(null), F = S(e);
  F.current = e;
  const w = S(r);
  w.current = r;
  const D = S(l);
  D.current = l;
  const L = S(null), P = (B) => {
    var z;
    const K = B.getAttributes("textStyle"), pe = B.getAttributes("reportTextStyle"), { from: A, to: ee, empty: ke } = B.state.selection;
    let me = !1, Ae = !1, Oe = !1;
    if (!ke) {
      const ne = /* @__PURE__ */ new Set(), Z = /* @__PURE__ */ new Set(), be = /* @__PURE__ */ new Set();
      B.state.doc.nodesBetween(A, ee, (Se) => {
        if (!Se.isText) return;
        const Ie = Se.marks.find((ht) => ht.type.name === "textStyle");
        ne.add((Ie == null ? void 0 : Ie.attrs.fontFamily) || ""), Z.add((Ie == null ? void 0 : Ie.attrs.fontSize) || "");
        const Te = Se.marks.find((ht) => ht.type.name === "reportTextStyle");
        be.add((Te == null ? void 0 : Te.attrs.styleId) || "");
      }), me = ne.size > 1, Ae = Z.size > 1, Oe = be.size > 1;
    }
    const $e = {
      bold: B.isActive("bold"),
      italic: B.isActive("italic"),
      underline: B.isActive("underline"),
      strike: B.isActive("strike"),
      link: B.isActive("link"),
      color: K.color || "",
      fontFamily: K.fontFamily || "",
      fontSize: K.fontSize || "",
      textStyle: pe.styleId || "",
      hasSelection: !ke,
      fontFamilyMixed: me,
      fontSizeMixed: Ae,
      textStyleMixed: Oe
    }, Ce = L.current;
    Ce && Ce.bold === $e.bold && Ce.italic === $e.italic && Ce.underline === $e.underline && Ce.strike === $e.strike && Ce.link === $e.link && Ce.color === $e.color && Ce.fontFamily === $e.fontFamily && Ce.fontSize === $e.fontSize && Ce.textStyle === $e.textStyle && Ce.hasSelection === $e.hasSelection && Ce.fontFamilyMixed === $e.fontFamilyMixed && Ce.fontSizeMixed === $e.fontSizeMixed && Ce.textStyleMixed === $e.textStyleMixed || (L.current = $e, (z = D.current) == null || z.call(D, $e));
  }, W = (B) => {
    var ke;
    const K = B.state.selection;
    let pe = null;
    K instanceof vr && K.node.type.name === "token" ? (pe = { key: K.node.attrs.field ?? "", pos: K.from }, E.current = K.from) : E.current != null && (E.current = B.state.tr.mapping.map(E.current));
    const A = O.current, ee = A && pe && A.key === pe.key && A.pos === pe.pos;
    !A && !pe || ee || (O.current = pe, (ke = T.current) == null || ke.call(T, pe));
  }, V = (B) => {
    const K = _p(jp(B));
    return /^(<p[^>]*>(?:<br\s*\/?>)?<\/p>)+$/.test(K) ? "" : K;
  }, ce = at.useMemo(() => {
    const B = {
      char: "@",
      // Any prefix — `@` fires mid-word too (emails aren't a concern in the
      // film-schedule text blocks); a space-only prefix made the popup feel
      // dead when typing after a letter.
      allowedPrefixes: null,
      items: ({ query: A }) => {
        var ee;
        return ((ee = x.current) == null ? void 0 : ee.call(x, A)) ?? [];
      },
      command: ({ editor: A, range: ee, props: ke }) => {
        A.chain().focus().insertContentAt(ee, { type: "token", attrs: { field: ke.field } }).run();
      },
      render: ol
    }, K = Vp.configure({
      resolve: b.current ?? null,
      suggestion: B,
      onTokenClick: (A, ee, ke) => {
        var me;
        E.current = ke, (me = k.current) == null || me.call(k, A, ee, ke);
      }
    }), pe = an.create({
      name: "tokenAttributeSuggestion",
      addProseMirrorPlugins() {
        return [
          fu({
            pluginKey: new mn("tokenAttributeSuggestion"),
            editor: this.editor,
            char: ".",
            // The gate is `shouldShow` (a chip must sit immediately before the
            // dot), not the prefix rule — the prefix here is an atom, not text.
            allowedPrefixes: null,
            decorationClass: "suggestion-attr",
            shouldShow: ({ editor: A, range: ee }) => vc(A, ee.from) != null,
            items: ({ editor: A, query: ee }) => {
              var me;
              const ke = Qp(A);
              return ke ? ((me = C.current) == null ? void 0 : me.call(C, ke.chipKey, ee)) ?? [] : [];
            },
            command: ({ editor: A, range: ee, props: ke }) => {
              A.chain().focus().insertContentAt(ee, { type: "token", attrs: { field: ke.field } }).run();
            },
            render: ol
          })
        ];
      }
    });
    return [K, pe];
  }, []), ae = at.useMemo(() => {
    if (!(!o && !s))
      return {
        role: "textbox",
        "aria-multiline": "true",
        ...s ? { "aria-labelledby": s } : { "aria-label": o ?? "" }
      };
  }, [o, s]), oe = at.useMemo(
    () => ae ? { attributes: ae } : void 0,
    [ae]
  ), _ = eu({
    immediatelyRender: !1,
    /* TipTap owns the editable node; `editorProps.attributes` is its supported
       hook for ARIA. An unnamed rich-text region is announced as a bare
       "textbox" — consumers pass the block's name ("Notes", "Call sheet
       prose"). */
    ...oe ? { editorProps: oe } : {},
    extensions: [
      iu,
      ou.configure({ placeholder: t }),
      su,
      lu,
      au,
      Xp,
      Zp,
      cu,
      du,
      // Links: typed/pasted URLs auto-link; anchors open in a new tab and are
      // inert while editing (openOnClick false). Stored HTML keeps the <a>
      // (sanitizer whitelists it) so print/PDF anchors stay clickable.
      uu.configure({
        openOnClick: !1,
        autolink: !0,
        linkOnPaste: !0,
        HTMLAttributes: { target: "_blank", rel: "noreferrer" }
      }),
      ...ce
    ],
    content: il(n || ""),
    editable: !r,
    onUpdate: ({ editor: B }) => {
      F.current(V(B.getHTML()));
    },
    // Every transaction — including storedMarks-only toggles with a collapsed
    // caret, which never reach `update` (doc unchanged) yet DO change what
    // the next keystroke applies. reportState skips unchanged values.
    onTransaction: ({ editor: B }) => {
      P(B), W(B);
    }
  });
  return le(() => {
    if (!_ || _.isFocused) return;
    V(_.getHTML()) !== n && (L.current = null, _.commands.setContent(il(n || ""), { emitUpdate: !1 }), P(_));
  }, [n, _]), le(() => {
    _ && _.setEditable(!r);
  }, [r, _]), le(() => {
    _ && (L.current = null, P(_), W(_));
  }, [_]), xl(h, () => ({
    exec: (B, K, pe) => {
      if (!_ || w.current) return;
      const A = _.chain(), ee = (pe == null ? void 0 : pe.focus) === !1 ? A : A.focus();
      switch (B) {
        case "bold":
          ee.toggleBold().run();
          break;
        case "italic":
          ee.toggleItalic().run();
          break;
        case "underline":
          ee.toggleUnderline().run();
          break;
        case "strikeThrough":
          ee.toggleStrike().run();
          break;
        case "foreColor":
          K && ee.setColor(K).run();
          break;
        case "unsetColor":
          ee.unsetColor().run();
          break;
        case "fontFamily":
          K && ee.setFontFamily(K).run();
          break;
        case "unsetFontFamily":
          ee.unsetFontFamily().run();
          break;
        case "fontSize":
          K && ee.setFontSize(K).run();
          break;
        case "unsetFontSize":
          ee.unsetFontSize().run();
          break;
        // Linked named style: mark the run with the consumer's style id. Direct
        // font family/size on the range is cleared so the linked style's
        // typography takes effect (the object-level precedent); bold/italic
        // marks stay — direct character formatting still wins (Word).
        case "textStyle":
          K && ee.setMark("reportTextStyle", { styleId: K }).unsetFontFamily().unsetFontSize().run();
          break;
        case "unsetTextStyle":
          ee.unsetMark("reportTextStyle").run();
          break;
        // Clear every inline mark (bold/italic/underline/strike/color/font/
        // link) and normalize the block — the cell-chrome Reset path.
        case "clearFormatting":
          ee.unsetAllMarks().clearNodes().run();
          break;
        case "link":
          K && ee.extendMarkRange("link").setLink({ href: K }).run();
          break;
        case "unlink":
          ee.extendMarkRange("link").unsetLink().run();
          break;
      }
    },
    focus: (B) => _ == null ? void 0 : _.commands.focus(B),
    insertToken: (B) => {
      !_ || w.current || _.chain().focus().insertContent({ type: "token", attrs: { field: B } }).run();
    },
    replaceToken: (B) => {
      if (!_ || w.current) return;
      const K = E.current;
      K != null && _.commands.command(({ tr: pe }) => {
        const A = pe.doc.nodeAt(K);
        if (!A || A.type.name !== "token") return !1;
        pe.setNodeMarkup(K, void 0, { field: B });
        const ee = pe.doc.resolve(K);
        return ee.nodeAfter && ee.nodeAfter.type.name === "token" && pe.setSelection(new vr(ee)), !0;
      });
    },
    holdSelectionHighlight: (B) => {
      !_ || _.isDestroyed || _.view.dispatch(_.state.tr.setMeta(Ni, { held: B }));
    }
  }), [_]), /* @__PURE__ */ p("div", { "data-mode": y, "data-accent": v, className: "contents", children: /* @__PURE__ */ p(tu, { editor: _, className: `richtext-editor ${i || ""}` }) });
});
em.displayName = "RichTextEditor";
const tm = ["Helvetica", "Arial", "Times New Roman", "Georgia", "Courier New"], nm = ["#b91c1c", "#b45309", "#15803d", "#1d4ed8", "#7c3aed", "#6b7280"], sl = ({ className: n = "w-3 h-3" }) => /* @__PURE__ */ p("span", { className: `${n} rounded-full border border-[color:var(--ui-input-border)] relative inline-flex items-center justify-center shrink-0`, children: /* @__PURE__ */ p("span", { className: "absolute left-0 right-0 top-1/2 h-px bg-[var(--ui-text-muted)] -rotate-45" }) }), rm = ({ value: n, disabled: e, onChange: t, mixed: r }) => {
  const [i, o] = ie(!1), s = Wt();
  s == null || s.mode;
  const l = Ji(s);
  return /* @__PURE__ */ p(
    ni,
    {
      open: i,
      onOpenChange: o,
      theme: l,
      width: "w-44",
      trigger: /* @__PURE__ */ I("button", { type: "button", disabled: e, className: `${Kd} w-28 justify-between`, children: [
        r ? /* @__PURE__ */ p("span", { className: "truncate italic text-[color:var(--ui-text-faint)]", children: "Mixed" }) : /* @__PURE__ */ p("span", { className: "truncate", style: { fontFamily: n || "Helvetica" }, children: n || "Helvetica" }),
        /* @__PURE__ */ p(hn, { className: "w-3 h-3 text-[color:var(--ui-text-faint)] shrink-0" })
      ] }),
      children: tm.map((a) => /* @__PURE__ */ p(fr, { onClick: () => {
        t(a), o(!1);
      }, icon: !r && a === n ? /* @__PURE__ */ p(Mr, { className: "w-3.5 h-3.5" }) : void 0, children: /* @__PURE__ */ p("span", { style: { fontFamily: a }, children: a }) }, a))
    }
  );
}, im = ({ editorRef: n, disabled: e, active: t }) => {
  const [r, i] = ie(!1), o = Xi(), s = Wt(), l = (s == null ? void 0 : s.mode) ?? "dark", a = Ji(s), [u, c] = ie(""), d = () => {
    var h;
    const f = u.trim();
    f && ((h = n.current) == null || h.exec("link", f), i(!1));
  };
  return /* @__PURE__ */ p(
    ni,
    {
      open: r,
      onOpenChange: i,
      theme: a,
      width: "w-64",
      trigger: /* @__PURE__ */ p(
        Tt,
        {
          theme: l,
          active: t,
          disabled: e,
          onMouseDown: (f) => f.preventDefault(),
          style: { ...o.toggle, padding: 0 },
          className: "justify-center",
          title: "Link",
          "aria-label": "Link",
          children: /* @__PURE__ */ p(Fc, { className: "w-3 h-3" })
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
                if (f.preventDefault(), tn(f)) return;
                d();
              }
            },
            style: o.input,
            className: Bd + " w-full"
          }
        ),
        /* @__PURE__ */ I("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ p(Tt, { theme: l, onClick: d, style: o.control, disabled: !u.trim(), children: "Apply" }),
          /* @__PURE__ */ p(
            Tt,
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
}, qg = ({ editorRef: n, disabled: e, active: t, lockedFormatting: r, trailing: i, font: o, fontSizeSlot: s, showClearFormatting: l, dividers: a = !0 }) => {
  const [u, c] = ie(!1), d = (C, k) => {
    var T;
    return (T = n.current) == null ? void 0 : T.exec(C, k);
  }, f = Xi(), h = Wt(), m = (h == null ? void 0 : h.mode) ?? "dark", y = Ji(h), v = (C) => !!(r != null && r[C]), b = "flex items-center gap-1 shrink-0", x = a ? /* @__PURE__ */ p("div", { className: ca }) : null;
  return /* @__PURE__ */ I("div", { className: `flex flex-wrap items-center ${a ? "gap-x-1" : "gap-x-2"} gap-y-1.5`, children: [
    /* @__PURE__ */ I("div", { className: b, children: [
      /* @__PURE__ */ p(cr, { content: (r == null ? void 0 : r.bold) || "Bold", children: /* @__PURE__ */ p(Tt, { theme: m, "aria-label": "Bold", active: ((t == null ? void 0 : t.bold) ?? !1) || v("bold"), disabled: e || v("bold"), onMouseDown: (C) => C.preventDefault(), onClick: () => d("bold"), style: { ...f.toggle, padding: 0 }, className: "justify-center font-bold", children: "B" }) }),
      /* @__PURE__ */ p(cr, { content: (r == null ? void 0 : r.italic) || "Italic", children: /* @__PURE__ */ p(Tt, { theme: m, "aria-label": "Italic", active: ((t == null ? void 0 : t.italic) ?? !1) || v("italic"), disabled: e || v("italic"), onMouseDown: (C) => C.preventDefault(), onClick: () => d("italic"), style: { ...f.toggle, padding: 0 }, className: "justify-center italic", children: "I" }) }),
      /* @__PURE__ */ p(cr, { content: "Underline", children: /* @__PURE__ */ p(Tt, { theme: m, "aria-label": "Underline", active: (t == null ? void 0 : t.underline) ?? !1, disabled: e, onMouseDown: (C) => C.preventDefault(), onClick: () => d("underline"), style: { ...f.toggle, padding: 0 }, className: "justify-center", children: /* @__PURE__ */ p(Pc, { className: "w-3 h-3" }) }) }),
      /* @__PURE__ */ p(cr, { content: "Strikethrough", children: /* @__PURE__ */ p(Tt, { theme: m, "aria-label": "Strikethrough", active: (t == null ? void 0 : t.strike) ?? !1, disabled: e, onMouseDown: (C) => C.preventDefault(), onClick: () => d("strikeThrough"), style: { ...f.toggle, padding: 0 }, className: "justify-center", children: /* @__PURE__ */ p(zc, { className: "w-3 h-3" }) }) })
    ] }),
    x,
    /* @__PURE__ */ p("div", { className: b, children: /* @__PURE__ */ p(im, { editorRef: n, disabled: e, active: (t == null ? void 0 : t.link) ?? !1 }) }),
    x,
    /* @__PURE__ */ p("div", { className: b, children: /* @__PURE__ */ p(
      ni,
      {
        open: u,
        onOpenChange: c,
        theme: y,
        width: "w-36",
        trigger: /* @__PURE__ */ I(Tt, { theme: m, disabled: e, style: f.control, className: "justify-between min-w-0", title: "Text color", children: [
          t != null && t.color ? /* @__PURE__ */ p("span", { className: "w-3 h-3 rounded-full border border-[color:var(--ui-input-border)] shrink-0", style: { background: t.color } }) : /* @__PURE__ */ p(sl, {}),
          /* @__PURE__ */ p(hn, { className: "w-3 h-3 text-[color:var(--ui-text-faint)]" })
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
              children: /* @__PURE__ */ p(sl, { className: "w-3.5 h-3.5" })
            }
          ),
          nm.map((C) => /* @__PURE__ */ p(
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
    (o || s || l) && /* @__PURE__ */ I(bt, { children: [
      x,
      /* @__PURE__ */ I("div", { className: "flex min-w-0 flex-wrap items-center gap-1", children: [
        o && /* @__PURE__ */ p(rm, { value: o.value || "Helvetica", mixed: o.mixed, disabled: e, onChange: o.onChange }),
        /* @__PURE__ */ I("div", { className: "flex shrink-0 items-center gap-1", children: [
          s,
          l && /* @__PURE__ */ p(cr, { content: "Clear formatting", children: /* @__PURE__ */ p(
            Tt,
            {
              theme: m,
              "aria-label": "Clear formatting",
              disabled: e,
              onMouseDown: (C) => C.preventDefault(),
              onClick: () => d("clearFormatting"),
              style: { ...f.toggle, padding: 0 },
              className: "justify-center",
              children: /* @__PURE__ */ p(Oc, { className: "w-3 h-3" })
            }
          ) })
        ] })
      ] })
    ] }),
    i && /* @__PURE__ */ I(bt, { children: [
      x,
      /* @__PURE__ */ p("div", { className: b, children: i })
    ] })
  ] });
};
function ls(n, e, t) {
  return Math.max(e, Math.min(t, n));
}
function om(n, e, t, r, i) {
  return ls(n + e * i, t, r);
}
const sm = 2;
function lm(n, e, t, r, i) {
  return ls(n + Math.trunc(e / sm) * i, t, r);
}
const am = 3;
function Vg({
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
  const [h, m] = ie(null), [y, v] = ie(!1), b = S(!1), x = S(null), C = S(null), k = S(null), T = it(), E = oa(), O = u === void 0;
  le(() => () => {
    var _;
    return (_ = x.current) == null ? void 0 : _.call(x);
  }, []), tt(() => {
    const _ = k.current, B = C.current;
    !O && _ && B && (B.style.color = getComputedStyle(_).color);
  }, [O, u]), le(() => {
    b.current || m(null);
  }, [n]);
  const F = n ?? r, w = h !== null ? h : n != null ? String(n) : d ? "" : String(r), D = (_) => ls(_, e, t), L = (_) => {
    const B = om(F, _, e, t, o);
    B !== F && (b.current && m(String(B)), i(B));
  }, P = (_) => {
    if (l || s || _.pointerType !== "mouse" || _.button !== 0) return;
    const B = _.currentTarget, K = _.clientY, pe = F;
    let A = pe, ee = !1;
    const ke = (Ae) => {
      const Oe = K - Ae.clientY;
      if (!ee) {
        if (Math.abs(Oe) < am) return;
        ee = !0, B.blur(), B.style.userSelect = "none";
      }
      const $e = lm(pe, Oe, e, t, o);
      $e !== A && (A = $e, i($e));
    }, me = () => {
      x.current = null, window.removeEventListener("pointermove", ke), window.removeEventListener("pointerup", me), window.removeEventListener("pointercancel", me), B.style.userSelect = "", ee && B.blur();
    };
    x.current = me, window.addEventListener("pointermove", ke), window.addEventListener("pointerup", me), window.addEventListener("pointercancel", me);
  }, W = (_) => ({
    type: "button",
    tabIndex: -1,
    "aria-label": _ === 1 ? "Increase" : "Decrease",
    disabled: !!l || !!s || (_ === 1 ? F >= t : F <= e),
    /* Keep the input's focus (desktop) WITHOUT killing the tap: WebKit
       suppresses the click when a pointerdown's default is cancelled, so an
       iPhone/iPad stepper tap went dead. `mousedown` preserves the focus but
       does not cancel the click. */
    onMouseDown: (B) => B.preventDefault(),
    onClick: () => L(_)
  }), V = O ? q(22, 30, T) : q(16, 22, T), ce = O ? q(14, 18, T) : q(11, 15, T), ae = Math.max(0, Math.ceil((24 - (V - 2)) / 2)), oe = Math.round(q(11, 5, T));
  return /* @__PURE__ */ I(
    "span",
    {
      ref: C,
      className: `ui-number ${O ? "ui-number-box" : ""}`,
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
              ...O ? { ...E, minHeight: q(28, 36, T) } : {},
              paddingRight: V + 2,
              cursor: l || s ? void 0 : y ? "text" : "ns-resize"
            },
            onFocus: () => {
              b.current = !0, v(!0);
            },
            onChange: (_) => {
              const B = _.target.value;
              m(B);
              const K = parseInt(B, 10);
              B !== "" && !Number.isNaN(K) && i(D(K));
            },
            onBlur: () => {
              if (b.current = !1, v(!1), h === null) return;
              const _ = parseInt(h, 10);
              Number.isNaN(_) || i(D(_)), m(null);
            },
            onKeyDown: (_) => {
              if (_.key === "Enter") {
                if (tn(_)) return;
                _.target.blur();
              }
              _.key === "Escape" && (m(null), _.target.blur()), !s && !l && (_.key === "ArrowUp" || _.key === "ArrowDown") && (_.preventDefault(), L(_.key === "ArrowUp" ? 1 : -1));
            },
            onPointerDown: P
          }
        ),
        /* @__PURE__ */ I(
          "span",
          {
            className: "ui-number-steppers",
            style: {
              width: V,
              "--ui-number-step-hit-x": `${ae}px`,
              "--ui-number-step-overhang": `${oe}px`
            },
            children: [
              /* @__PURE__ */ p("button", { ...W(1), className: "ui-number-step", children: /* @__PURE__ */ p(Bc, { style: { width: ce, height: ce } }) }),
              /* @__PURE__ */ p("button", { ...W(-1), className: "ui-number-step", children: /* @__PURE__ */ p(hn, { style: { width: ce, height: ce } }) })
            ]
          }
        )
      ]
    }
  );
}
function Yg({ title: n, icon: e, count: t, tone: r = "default", collapsed: i, onToggle: o, trailing: s, bodyClass: l, className: a = "", dataProps: u, children: c }) {
  const d = it(), f = On({ px: 12, py: 8, fs: 12 }, { px: 14, py: 12, fs: 14 }), h = q(14, 16, d), m = { width: h, height: h }, y = q(10, 12, d);
  return /* @__PURE__ */ I("div", { ...u, className: `ui-card ${r === "danger" ? "ui-card-danger" : ""} ${a}`, children: [
    /* @__PURE__ */ I("div", { className: "flex flex-wrap items-center gap-x-2 gap-y-1 bg-[var(--ui-card-header-bg)] text-[color:var(--ui-card-header-text)] hover:bg-[var(--ui-card-header-hover)] transition-colors", style: f, children: [
      /* @__PURE__ */ I(
        "button",
        {
          type: "button",
          onClick: o,
          className: "flex items-center gap-2 flex-1 min-w-0 text-left cursor-pointer",
          children: [
            i ? /* @__PURE__ */ p(Ti, { className: "text-[color:var(--ui-card-header-muted)] shrink-0", style: m }) : /* @__PURE__ */ p(hn, { className: "text-[color:var(--ui-card-header-muted)] shrink-0", style: m }),
            e && /* @__PURE__ */ p("span", { className: "text-[color:var(--ui-card-header-icon)] shrink-0 inline-flex", children: e }),
            /* @__PURE__ */ p("span", { className: "font-semibold text-[color:var(--ui-card-header-text)] truncate", children: n }),
            t && /* @__PURE__ */ p("span", { className: "ui-card-count shrink-0", style: { fontSize: y }, children: t })
          ]
        }
      ),
      s && /* @__PURE__ */ p("div", { className: "shrink-0", children: s })
    ] }),
    !i && c && /* @__PURE__ */ p("div", { className: l || "ui-card-band border-t p-1.5 space-y-1", children: c })
  ] });
}
function cm({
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
      children: /* @__PURE__ */ p(Hc, { className: "w-3.5 h-3.5", "aria-hidden": !0 })
    }
  );
}
const xc = 4;
function um(n, e, t = xc) {
  return Math.hypot(n, e) >= t;
}
function ll(n, e, t) {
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
function dm(n, e, t, r, i) {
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
function fm({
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
  const s = S(null), [l, a] = ie(null), u = Q((f) => {
    const h = f.grip.ownerDocument.defaultView ?? window;
    h.removeEventListener("pointermove", f.onMove, !0), h.removeEventListener("pointerup", f.onUp, !0), h.removeEventListener("pointercancel", f.onCancel, !0), h.removeEventListener("keydown", f.onKey, !0), f.grip.removeEventListener("lostpointercapture", f.onLost), f.activated && f.doc && (f.doc.body.style.userSelect = f.prevUserSelect);
    try {
      f.grip.hasPointerCapture(f.pointerId) && f.grip.releasePointerCapture(f.pointerId);
    } catch {
    }
    s.current === f && (s.current = null), a(null);
  }, []);
  le(() => () => {
    const f = s.current;
    f && u(f);
  }, [u]);
  const c = Q((f) => ({
    onPointerDown: (h) => {
      if (s.current || !h.isPrimary || h.pointerType === "mouse" && h.button !== 0) return;
      const m = r.current.find((C) => C.key === f);
      if (!m || m.draggable === !1) return;
      const y = h.currentTarget, v = y.ownerDocument, b = v.defaultView ?? window;
      try {
        y.focus({ preventScroll: !0 });
      } catch {
      }
      const x = {
        pointerId: h.pointerId,
        key: f,
        grip: y,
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
        const k = C.clientX - x.startX, T = C.clientY - x.startY;
        if (!x.activated) {
          if (!um(k, T, xc)) return;
          const D = x.rows.map((P) => {
            var ce;
            if (!(P.draggable !== !1)) return { key: P.key, zone: P.zone, draggable: !1, top: 0, height: 0 };
            const V = (ce = i.current(P.key)) == null ? void 0 : ce.getBoundingClientRect();
            return {
              key: P.key,
              zone: P.zone,
              draggable: !0,
              top: (V == null ? void 0 : V.top) ?? 0,
              height: (V == null ? void 0 : V.height) ?? 0
            };
          }), L = D.find((P) => P.key === x.key);
          if (!L || L.height <= 0) {
            u(x);
            return;
          }
          x.activated = !0, x.geometry = D, x.doc = v, x.prevUserSelect = v.body.style.userSelect, v.body.style.userSelect = "none";
        }
        C.preventDefault();
        const E = x.geometry, O = E.find((D) => D.key === x.key), F = O.top + O.height / 2 + (C.clientY - x.startY), w = ll(E, x.key, F) ?? x.key;
        a({ key: x.key, overKey: w, deltaY: C.clientY - x.startY, geometry: E });
      }, x.onUp = (C) => {
        if (s.current !== x || C.pointerId !== x.pointerId) return;
        if (!x.activated) {
          u(x);
          return;
        }
        C.preventDefault();
        const k = x.geometry, T = k.find((F) => F.key === x.key), E = T ? ll(k, x.key, T.top + T.height / 2 + (C.clientY - x.startY)) ?? x.key : x.key, O = x.key;
        u(x), E !== O && o.current(O, E);
      }, x.onCancel = (C) => {
        s.current !== x || C.pointerId !== x.pointerId || u(x);
      }, x.onKey = (C) => {
        C.key !== "Escape" || s.current !== x || (C.preventDefault(), C.stopPropagation(), C.stopImmediatePropagation(), u(x));
      }, x.onLost = () => {
        s.current === x && u(x);
      }, s.current = x, b.addEventListener("pointermove", x.onMove, !0), b.addEventListener("pointerup", x.onUp, !0), b.addEventListener("pointercancel", x.onCancel, !0), b.addEventListener("keydown", x.onKey, !0), y.addEventListener("lostpointercapture", x.onLost);
      try {
        y.setPointerCapture(h.pointerId);
      } catch {
      }
    }
  }), [u]), d = Q((f) => {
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
    const y = dm(
      l.geometry,
      l.key,
      l.overKey,
      l.deltaY,
      h.height
    ).get(f);
    if (!(!y || y.kind !== "shifted"))
      return {
        transform: `translateY(${Math.round(y.translateY)}px)`,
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
const hm = "a[href], area[href], button, input, select, textarea, [tabindex]";
function al(n) {
  const e = n.ownerDocument.defaultView;
  if (!e || !(n instanceof e.HTMLElement) || n.matches(":disabled") || n.getAttribute("aria-disabled") === "true" || n.closest("[inert]") || n.hidden) return !1;
  const t = n.getAttribute("tabindex");
  if (t !== null && Number(t) < 0) return !1;
  const r = e.getComputedStyle(n);
  return r.display === "none" || r.visibility === "hidden" ? !1 : n.getClientRects().length > 0;
}
function wc(n) {
  if (!n) return !0;
  const e = n.ownerDocument, t = e.activeElement;
  return !t || t === e.body || t === e.documentElement ? !0 : n.contains(t);
}
function kc(n, e) {
  if (e && al(e)) {
    e.focus();
    return;
  }
  const t = n == null ? void 0 : n.firstElementChild;
  if (t) {
    for (const r of t.querySelectorAll(hm))
      if (al(r)) {
        r.focus();
        return;
      }
  }
}
function as({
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
  const d = S(null), f = S(null), [h, m] = ie(null), y = (E) => {
    d.current = E, typeof o == "function" ? o(E) : o && (o.current = E);
  };
  tt(() => {
    if (n) return;
    const E = d.current;
    if (!E || (f.current = E.getBoundingClientRect().width, typeof ResizeObserver > "u")) return;
    const O = new ResizeObserver(() => {
      f.current = E.getBoundingClientRect().width;
    });
    return O.observe(E), () => O.disconnect();
  }, [n]), tt(() => {
    if (!n || e !== "auto") {
      m(null);
      return;
    }
    m(f.current);
    const E = requestAnimationFrame(() => m(null));
    return () => cancelAnimationFrame(E);
  }, [n, e]);
  const [v, b] = ie(!1), [x, C] = ie(null), k = S(!1);
  tt(() => {
    if (n) {
      k.current = !0, b(!1), C(null);
      return;
    }
    if (!k.current || e !== "auto") return;
    k.current = !1, b(!0);
    let E = 0, O = 0;
    return (() => {
      var L;
      const w = (L = d.current) == null ? void 0 : L.firstElementChild, D = (w == null ? void 0 : w.getBoundingClientRect().width) ?? 0;
      D > 0 ? (E = requestAnimationFrame(() => C(D)), O = window.setTimeout(() => {
        b(!1), C(null);
      }, Ft + 30)) : b(!1);
    })(), () => {
      cancelAnimationFrame(E), window.clearTimeout(O);
    };
  }, [n, e]);
  const T = n ? h ?? t : v ? x ?? t : e === "auto" ? "auto" : e;
  return /* @__PURE__ */ I(
    "div",
    {
      ...c,
      ref: y,
      className: `relative ${l ? "flex" : "inline-flex"} ${s ? "shrink-0" : ""} ${a}`,
      style: {
        ...u,
        width: l ? "100%" : T,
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
function pm({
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
  stretch: y = !1,
  actions: v,
  leadingIcon: b,
  showClear: x = !0,
  onSubmit: C,
  onCancel: k,
  cancelOnEscape: T = !1,
  cancelOnOutside: E = !1,
  className: O = "",
  "aria-label": F
}) {
  const [w, D] = ie(h), L = S(w);
  L.current = w;
  const P = S(null), W = S(null), V = S(null), ce = Ml(), ae = it(), oe = q(9, 13, ae), _ = Q((z) => {
    L.current !== z && (L.current = z, D(z), m == null || m(z));
  }, [m]), B = Q((z = !1) => {
    var ne;
    _(!1), (ne = W.current) == null || ne.blur(), z && requestAnimationFrame(() => {
      var Z;
      return (Z = V.current) == null ? void 0 : Z.focus();
    });
  }, [_]), K = Q(() => {
    const z = W.current;
    if (!z) return;
    z.focus({ preventScroll: !0 });
    const ne = z.value.length;
    z.setSelectionRange(ne, ne);
  }, []), pe = Q(() => {
    L.current || Gc(() => _(!0)), K();
  }, [_, K]);
  le(() => {
    h && !L.current && _(!0);
  }, [h, _]), tt(() => {
    h && w && K();
  }, [h, w, K]), le(() => {
    var Z;
    if (!w) return;
    const z = ((Z = P.current) == null ? void 0 : Z.ownerDocument) ?? document, ne = (be) => {
      var Ie;
      const Se = be.target;
      Se && ((Ie = P.current) != null && Ie.contains(Se) || (E && (k == null || k()), B()));
    };
    return z.addEventListener("pointerdown", ne, !0), () => z.removeEventListener("pointerdown", ne, !0);
  }, [w, B, E, k]);
  const A = Q((z) => {
    var Z;
    if (!w) return;
    const ne = z.relatedTarget;
    ne && ((Z = P.current) != null && Z.contains(ne)) || (E && (k == null || k()), B());
  }, [w, B, E, k]), ee = Q((z) => {
    if (z.key === "Enter") {
      if (z.preventDefault(), tn(z)) return;
      C == null || C(n), B(!0);
      return;
    }
    z.key === "Escape" && (z.preventDefault(), z.stopPropagation(), T ? k == null || k() : e(""), B(!0));
  }, [e, B, T, k, C, n]), ke = r === void 0 ? /* @__PURE__ */ p(_r, { className: "w-3.5 h-3.5" }) : r, me = b === void 0 ? ke : b, $e = 8 + (((v == null ? void 0 : v.length) || 0) + (x && n ? 1 : 0)) * (ce.box + 2), Ce = (z) => /* @__PURE__ */ p(
    "span",
    {
      style: { width: ce.icon, height: ce.icon },
      className: "flex items-center justify-center [&>svg]:w-full [&>svg]:h-full",
      children: z
    }
  );
  return /* @__PURE__ */ p(
    as,
    {
      expanded: w,
      collapsedWidth: o,
      expandedWidth: s,
      rootRef: P,
      shrink: !0,
      stretch: y,
      "data-morph-search": !0,
      "data-theme": d,
      "data-expanded": w ? "true" : "false",
      className: O,
      onBlur: A,
      trigger: /* @__PURE__ */ p(
        Tt,
        {
          ref: V,
          type: "button",
          variant: l,
          size: "minimal",
          theme: d,
          icon: ke,
          collapse: a,
          iconWithLabel: u,
          revealOnHover: c,
          active: f,
          keepLabelOnActive: !0,
          onClick: pe,
          className: `${a ? "w-auto" : "w-full"} ${y ? "justify-center" : "justify-start"} ${w ? "pointer-events-none" : ""}`,
          tabIndex: w ? -1 : 0,
          "aria-expanded": w,
          "aria-label": F || t,
          "data-morph-search-trigger": !0,
          children: /* @__PURE__ */ p("span", { className: `min-w-0 ${a ? "" : "truncate"}`, children: t })
        }
      ),
      field: /* @__PURE__ */ I(bt, { children: [
        me && /* @__PURE__ */ p(
          "span",
          {
            className: "ui-icon absolute top-1/2 -translate-y-1/2 pointer-events-none",
            style: { left: oe, width: ce.icon, height: ce.icon },
            children: Ce(me)
          }
        ),
        /* @__PURE__ */ p(
          "input",
          {
            ref: W,
            value: n,
            onChange: (z) => e(z.target.value),
            onKeyDown: ee,
            placeholder: i,
            "aria-label": F || i,
            tabIndex: w ? 0 : -1,
            "data-morph-search-input": !0,
            style: { paddingLeft: me ? oe + ce.icon + 6 : 10, paddingRight: $e },
            className: `${qr("sm")} w-full`
          }
        ),
        /* @__PURE__ */ I("span", { className: "absolute right-1 top-1/2 -translate-y-1/2 flex items-center gap-0.5", children: [
          v == null ? void 0 : v.map((z) => /* @__PURE__ */ p(
            "button",
            {
              type: "button",
              "aria-label": z.label,
              title: z.label,
              tabIndex: w ? 0 : -1,
              onMouseDown: (ne) => ne.preventDefault(),
              onClick: () => {
                z.onClick(n, { close: () => B(!0) }), z.keepOpen || B(!0);
              },
              style: { width: ce.box, height: ce.box },
              className: "flex items-center justify-center rounded text-zinc-400 hover:text-zinc-700",
              "data-morph-search-action": z.key,
              children: Ce(z.icon)
            },
            z.key
          )),
          x && n && /* @__PURE__ */ p(
            "button",
            {
              type: "button",
              "aria-label": "Clear",
              tabIndex: w ? 0 : -1,
              onClick: () => {
                var z;
                e(""), (z = W.current) == null || z.focus({ preventScroll: !0 });
              },
              style: { width: ce.box, height: ce.box },
              className: "flex items-center justify-center rounded text-zinc-400 hover:text-zinc-700",
              "data-morph-search-clear": !0,
              children: /* @__PURE__ */ p(Qn, { size: ce.icon })
            }
          )
        ] })
      ] })
    }
  );
}
function Ug({
  triggerLabel: n,
  triggerIcon: e = /* @__PURE__ */ p(Wi, { className: "w-3.5 h-3.5" }),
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
  const m = (b) => {
    i == null || i(b), s && a("");
  }, y = () => {
    o == null || o(), l && a("");
  }, v = [
    ...r,
    ...i ? [{
      key: "submit",
      label: "Submit",
      icon: /* @__PURE__ */ p(Mr, { className: "w-3.5 h-3.5" }),
      onClick: m
    }] : [],
    ...o ? [{
      key: "cancel",
      label: "Cancel",
      icon: /* @__PURE__ */ p(Qn, { className: "w-3.5 h-3.5" }),
      onClick: y
    }] : []
  ];
  return /* @__PURE__ */ p(
    pm,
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
      onCancel: o ? y : void 0,
      cancelOnEscape: !!o,
      cancelOnOutside: !!o
    }
  );
}
function bo(n) {
  return !(n.disabled || n.tone === "create" || n.checkable === !1);
}
function lr(n, e) {
  if (e)
    try {
      const t = e(n);
      return !t || typeof t.label != "string" || !t.label.trim() || typeof t.open != "function" ? void 0 : t;
    } catch {
      return;
    }
}
function mm(n, e, t = !1) {
  const r = e.trim();
  return r ? n ? n.endsWith(", ") ? `${n}${r}` : n.endsWith(",") ? `${n} ${r}` : `${n}${t ? ", " : ""}${r}` : r : n;
}
function gm(n) {
  return n.split(",").map((e) => e.trim().toLowerCase()).filter(Boolean);
}
function ym(n, e, t) {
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
function Sc(n, e, t) {
  const r = gm(t), i = r.length > 0, o = new Map(e.map((u) => [u.key, u])), s = [];
  for (const u of n) {
    const { matched: c, detail: d } = ym(u, u.group ? o.get(u.group) : void 0, r);
    c && s.push({ item: u, detail: d });
  }
  const l = new Set(s.map((u) => u.item.group).filter(Boolean)), a = i ? e.filter((u) => l.has(u.key) || u.label.toLowerCase().includes(t.trim().toLowerCase())) : e;
  return { hits: s, visibleGroups: a, hasQuery: i };
}
function bm(n) {
  var c;
  const { hits: e, visibleGroups: t, hasQuery: r } = Sc(n.items, n.groups, n.query), i = [];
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
const vm = at.forwardRef(function({ itemId: e, label: t, box: r, iconSize: i, tabIndex: o, style: s, buttonRef: l, onActivate: a, onEscape: u, onTab: c }, d) {
  const f = Ui(() => {
  }, !1), h = Q((m) => {
    l == null || l(m), typeof d == "function" ? d(m) : d && (d.current = m);
  }, [l, d]);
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
        m.preventDefault(), m.stopPropagation(), f.onClick(m), !f.takeGhost() && a();
      },
      onKeyDown: (m) => {
        m.key === "Escape" ? (m.preventDefault(), m.stopPropagation(), u()) : m.key === "Tab" && (m.preventDefault(), m.stopPropagation(), c(m.shiftKey));
      },
      children: /* @__PURE__ */ p(Kc, { size: i, "aria-hidden": "true" })
    }
  );
});
function xm({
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
  openOnFocus: y = !0,
  expandableGroups: v = !1,
  browseExpanded: b = !1,
  groupExpandMode: x = "multiple",
  browseAll: C = !1,
  selectedId: k,
  autoFocus: T = !0,
  collapsedWidth: E = 128,
  expandedWidth: O = 288,
  panelWidth: F,
  panelMinWidth: w,
  keepAllRows: D = !1,
  maxMenuHeight: L = 420,
  theme: P = "light",
  morph: W = !0,
  emptyTitle: V,
  emptyHint: ce,
  renderEmpty: ae,
  emptyActions: oe,
  leadingActions: _,
  hideLeadingOnEmpty: B = !1,
  footerActions: K,
  fieldActions: pe,
  multiple: A,
  open: ee,
  onOpenChange: ke,
  hideTrigger: me = !1,
  anchorRef: Ae,
  portalTarget: Oe,
  renderTrigger: $e,
  renderItem: Ce,
  editRecord: z,
  onEditPendingChange: ne,
  onEditExitTab: Z,
  highlightOnOpen: be = !0,
  ref: Se
}) {
  const Ie = u !== void 0, Te = Kr(), [ht, Ve] = ie(""), M = Ie ? u : ht, Y = Q((g) => {
    Ie || Ve(g), c == null || c(g);
  }, [Ie, c]), fe = ee !== void 0, [ze, ve] = ie(!1), ue = fe ? ee : ze, se = Q((g) => {
    fe || ve(g), ke == null || ke(g);
  }, [fe, ke]), [Le, Xe] = ie(t === "inline"), ct = Ue(() => e.map((g) => g.key).join("\0"), [e]), nt = Ue(() => new Set(ct ? ct.split("\0") : []), [ct]), [j, de] = ie(() => b ? nt : /* @__PURE__ */ new Set()), [He, Re] = ie(!1), [De, Bt] = ie(0), Xt = S(!1), Vt = S(null), Ht = S(null), je = Q((g, N = "keyboard") => {
    Xt.current = N === "pointer", Bt(g);
  }, []), ot = S(null), Ct = S(null), wt = S(null), st = S(null), Yt = S(null), Dt = S(0), Kt = Po(), _t = Ar(), $ = ei(), J = qo(), Ne = nd(), Je = Xl(), Ee = Ml(), ut = it(), lt = qe ? Math.max(32, q(32, 44, ut)) : 20, dt = qe ? Math.max(16, q(16, 20, ut)) : 14, gn = 8 + (((pe == null ? void 0 : pe.length) || 0) + (M ? 1 : 0)) * (Ee.box + 2), [nn, Kn] = ie({ top: 0, left: 0, maxH: 288, ready: !1 }), [cn, R] = ie(0);
  zl({
    anchorRef: Ae ?? ot,
    panelRef: st,
    open: ue,
    maxHeight: L,
    anchorRectRef: Yt,
    onPosition: (g) => Kn({ top: g.top, left: g.left, maxH: g.maxH, ready: g.ready })
  }), le(() => {
    const g = (Ae == null ? void 0 : Ae.current) ?? ot.current;
    !ue || !g || R(g.getBoundingClientRect().width);
  }, [ue, Le, Ae]);
  const [he, xe] = ie(!1);
  le(() => {
    ue && xe(!0);
  }, [ue]);
  const Pe = Yi({
    visible: ue,
    morph: W,
    anchor: () => {
      var g;
      return ((g = (Ae == null ? void 0 : Ae.current) ?? ot.current) == null ? void 0 : g.getBoundingClientRect()) ?? null;
    },
    ref: st,
    cloneOnUnmount: !0,
    onClosed: () => xe(!1)
  });
  le(() => {
    var N;
    if (!he) return;
    const g = (N = st.current) == null ? void 0 : N.querySelector("[data-search-scroller]");
    if (g)
      return Ho(g);
  }, [he]);
  const Fe = (oe || []).map(
    (g) => typeof g.label == "function" ? g.label(M) : g.label
  ), we = Ue(
    () => bm({
      items: n,
      groups: e,
      /* show-all mode: the query only moves the highlight, every option stays
         in the list (the old I/E + D/N autocomplete contract). */
      query: D ? "" : M,
      browseGroups: y || b || v,
      browseAll: C,
      expandedGroups: j,
      emptyActionLabels: Fe
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [n, e, M, D, y, b, v, C, j, Fe.join("\0")]
  ), Ze = Ue(
    () => (_ || []).map((g, N) => ({
      kind: "action",
      label: typeof g.label == "function" ? g.label(M) : g.label,
      actionIndex: N,
      source: "leading"
    })),
    [_, M]
  ), Ye = Ue(
    () => (K || []).map((g, N) => ({
      kind: "action",
      label: typeof g.label == "function" ? g.label(M) : g.label,
      actionIndex: N,
      source: "footer"
    })),
    [K, M]
  ), Nt = we.some((g) => g.kind === "empty"), Zt = Ze.length > 0 && !(B && Nt), Ke = Zt ? Ze.length : 0, It = Ue(
    () => [...Zt ? Ze : [], ...we, ...Ye],
    [Zt, Ze, we, Ye]
  ), mt = !!f || v && !M.trim(), gt = Ue(
    () => It.map((g, N) => ({ row: g, index: N })).filter((g) => !(g.row.kind === "empty" || g.row.kind === "item" && g.row.hidden || g.row.kind === "group" && !mt)),
    [It, mt]
  ), xn = (v || b) && !M.trim(), Mn = ue && De >= 0 && gt.some((g) => g.index === De) ? `${Te}-opt-${De}` : void 0, ft = !!A, un = Ue(
    () => n.filter((g) => g.checkable !== !1).map((g) => g.id),
    [n]
  ), An = Ue(() => M.trim() ? Sc(n, e, M).hits.filter((g) => g.item.checkable !== !1).map((g) => g.item.id) : un, [n, e, M, un]), In = Ue(() => new Set(An), [An]), _e = ql({
    mode: (A == null ? void 0 : A.mode) ?? "draft",
    selectedIds: (A == null ? void 0 : A.selectedIds) ?? Yl,
    itemIds: un,
    visibleIds: An,
    max: A == null ? void 0 : A.max,
    disabledIds: A == null ? void 0 : A.disabledIds,
    indicator: A == null ? void 0 : A.indicator,
    onCommit: A == null ? void 0 : A.onCommit,
    onDraftChange: A == null ? void 0 : A.onDraftChange,
    onToggle: A == null ? void 0 : A.onToggle
  }), Dr = S(_e.reset);
  Dr.current = _e.reset;
  const $r = typeof (A == null ? void 0 : A.commitLabel) == "function" ? A.commitLabel(_e.count) : (A == null ? void 0 : A.commitLabel) ?? `Select ${_e.count}`, [pt, Rn] = ie(null), Pt = S(null), tr = S(!0), rn = S(ne);
  rn.current = ne, le(() => (tr.current = !0, () => {
    var g;
    tr.current = !1, Pt.current && (Pt.current = null, (g = rn.current) == null || g.call(rn, !1));
  }), []);
  const _n = S(/* @__PURE__ */ new Map()), oi = S(null), [no, si] = ie({}), wn = Ue(() => {
    if (!z || pt) return [];
    const g = [];
    return we.forEach((N, G) => {
      if (N.kind !== "item" || N.hidden) return;
      const X = N.hit.item;
      if (!bo(X) || ft && !_e.canToggle(X.id)) return;
      const re = lr(X, z);
      re && g.push({ item: X, rowIndex: Ke + G, action: re });
    }), g;
  }, [z, pt, we, Ke, ft, _e]), Dn = Ue(
    () => qe ? wn : wn.filter((g) => g.rowIndex === De),
    [wn, De]
  ), H = Q(() => {
    const g = st.current;
    if (!g) return;
    const N = g.getBoundingClientRect(), G = new Set(Dn.map((re) => re.item.id)), X = {};
    for (const re of wn) {
      if (!G.has(re.item.id)) continue;
      const Me = g.querySelector(`[data-search-row="${re.rowIndex}"]`);
      if (!Me) continue;
      const Ge = Me.querySelector("[data-search-edit-slot]"), yt = Me.getBoundingClientRect(), Rt = Ge ? Ge.getBoundingClientRect() : null;
      X[re.item.id] = Rt ? {
        top: Math.round(Rt.top - N.top),
        left: Math.round(Rt.left - N.left),
        width: Math.round(Rt.width),
        height: Math.round(Rt.height)
      } : {
        top: Math.round(yt.top - N.top + (yt.height - lt) / 2),
        left: Math.round(yt.right - N.left - lt - 4),
        width: lt,
        height: lt
      };
    }
    si((re) => JSON.stringify(re) === JSON.stringify(X) ? re : X);
  }, [wn, Dn, lt]);
  tt(() => {
    !ue || pt || !z || H();
  }, [ue, pt, z, H, we, j, De, M, nn.ready, nn.left, nn.top, n, _e.count]), le(() => {
    var X;
    if (!ue || pt || !z) return;
    const g = (X = st.current) == null ? void 0 : X.querySelector("[data-search-scroller]");
    if (!g) return;
    let N = 0;
    const G = () => {
      N || (N = requestAnimationFrame(() => {
        N = 0, H();
      }));
    };
    return g.addEventListener("scroll", G, { passive: !0 }), window.addEventListener("resize", G), () => {
      g.removeEventListener("scroll", G), window.removeEventListener("resize", G), N && cancelAnimationFrame(N);
    };
  }, [ue, pt, z, H]);
  const U = Q(() => {
    const g = (Ae == null ? void 0 : Ae.current) ?? ot.current;
    if (!g) return;
    const N = g.querySelector("[data-search-input], input, textarea, [data-search-trigger]");
    N && N.isConnected && N.getAttribute("tabindex") !== "-1" && N.focus({ preventScroll: !0 });
  }, [Ae]), ge = Q((g) => {
    var Me;
    if (Pt.current) return;
    const N = we.find((Ge) => Ge.kind === "item" && !Ge.hidden && Ge.hit.item.id === g);
    if (!N || N.kind !== "item") return;
    const G = N.hit.item;
    if (!bo(G) || ft && !_e.canToggle(G.id)) return;
    const X = lr(G, z);
    if (!X) return;
    Pt.current = g, Rn(g), (Me = rn.current) == null || Me.call(rn, !0);
    let re;
    try {
      re = Promise.resolve(X.open());
    } catch {
      re = Promise.resolve("unavailable");
    }
    re.catch(() => "unavailable").then(() => {
      var Ge;
      tr.current && (Pt.current = null, Rn(null), (Ge = rn.current) == null || Ge.call(rn, !1), U());
    });
  }, [we, ft, _e, z, U]), Be = Q((g) => {
    const N = _n.current.get(g);
    return !N || !N.isConnected ? !1 : (N.focus({ preventScroll: !0 }), !0);
  }, []), We = Q(() => {
    U();
  }, [U]), Et = Q((g) => {
    if (Z) {
      Z(g);
      return;
    }
    U();
  }, [Z, U]), Qe = Q((g = !0) => {
    var N;
    Pt.current || (se(!1), t === "expandable" && ((N = Ct.current) == null || N.blur(), Xe(!1), g && requestAnimationFrame(() => {
      wc(ot.current) && kc(ot.current, wt.current);
    })), fe || Y(""), je(0), de(b ? nt : /* @__PURE__ */ new Set()), h == null || h());
  }, [t, h, Y, b, nt, fe, se]);
  le(() => {
    if (M.trim() || !b) {
      de((g) => g.size ? /* @__PURE__ */ new Set() : g);
      return;
    }
    de((g) => g.size === nt.size && [...nt].every((N) => g.has(N)) ? g : nt);
  }, [M, b, nt]);
  const dn = S(!1), kn = S(!1);
  tt(() => {
    if (!ue) {
      dn.current = !1, kn.current = !1, Re(!1), b || de((re) => re.size ? /* @__PURE__ */ new Set() : re);
      return;
    }
    if (dn.current || !v || M.trim()) return;
    const g = k ? [k] : [...(A == null ? void 0 : A.selectedIds) ?? []], N = new Set(g), G = N.size ? e.filter((re) => n.some((Me) => Me.group === re.key && N.has(Me.id))).map((re) => re.key) : [];
    if (G.length === 0) {
      dn.current = !0;
      return;
    }
    const X = x === "single" ? G.slice(0, 1) : G;
    if (!X.every((re) => j.has(re))) {
      kn.current = !0, Re(!0), de(new Set(X));
      return;
    }
    if (be && k) {
      const re = It.findIndex((Me) => Me.kind === "item" && Me.hit.item.id === k);
      re >= 0 && je(re);
    }
    dn.current = !0;
  }, [ue, v, M, e, n, k, A == null ? void 0 : A.selectedIds, x, j, It, be, je, b]);
  const jn = Q((g) => {
    de((N) => {
      const G = new Set(N);
      return G.has(g) ? G.delete(g) : (x === "single" && G.clear(), G.add(g)), G;
    });
  }, [x]), Sn = Q(() => {
    var N;
    if (ue) {
      (N = Ct.current) == null || N.focus();
      return;
    }
    if (Dr.current(), t === "expandable" && !Le) {
      const G = ot.current;
      if (G) {
        const X = G.style.transition, re = G.style.width;
        G.style.transition = "none", G.style.width = `${O}px`;
        const Me = G.getBoundingClientRect();
        Yt.current = { left: Me.left, top: Me.top, width: Me.width, height: Me.height }, G.style.width = re, G.offsetWidth, G.style.transition = X, window.clearTimeout(Dt.current), Dt.current = window.setTimeout(() => {
          Yt.current = null;
        }, Ft + 80);
      }
    }
    Xe(!0), se(!0);
    const g = k ? we.findIndex((G) => G.kind === "item" && G.hit.item.id === k) : -1;
    je(g >= 0 ? Ke + g : be ? Ke : -1);
  }, [ue, t, Le, O, Ke, we, k, be]);
  le(() => () => {
    window.clearTimeout(Dt.current), Yt.current = null;
  }, []), le(() => {
    ue || (Vt.current = null), Ht.current = null;
  }, [ue, M]), tt(() => {
    var g;
    t !== "expandable" || !Le || !ue || !T || (g = Ct.current) == null || g.focus({ preventScroll: !0 });
  }, [t, Le, ue, T]);
  const ds = S(Qe);
  ds.current = Qe;
  const fs = ue && !me && (t === "inline" || Le);
  le(() => {
    var X;
    if (!fs) return;
    const g = ((X = ot.current) == null ? void 0 : X.ownerDocument) ?? document, N = g.defaultView;
    if (!N) return;
    const G = (re) => {
      if (re.key !== "Escape" || re.defaultPrevented || Pt.current) return;
      const Me = re.target, Ge = g.activeElement, yt = (zt) => {
        var yn, Wn;
        return !!zt && (zt instanceof Element || zt.nodeType === 1) && (((yn = zt.closest) == null ? void 0 : yn.call(zt, "[data-search-edit]")) || ((Wn = oi.current) == null ? void 0 : Wn.contains(zt)));
      };
      if (yt(Ge) || yt(Me)) return;
      const Rt = (zt) => {
        var yn, Wn;
        return !!zt && (((yn = ot.current) == null ? void 0 : yn.contains(zt)) || ((Wn = st.current) == null ? void 0 : Wn.contains(zt)));
      };
      !Rt(Ge) && !Rt(Me) || (re.preventDefault(), re.stopImmediatePropagation(), ds.current());
    };
    return N.addEventListener("keydown", G, !0), () => N.removeEventListener("keydown", G, !0);
  }, [fs]), le(() => {
    var G;
    if (!ue) return;
    const g = ((G = ot.current) == null ? void 0 : G.ownerDocument) ?? Kt;
    if (!g) return;
    const N = (X) => {
      var Me, Ge, yt, Rt;
      if (Pt.current) return;
      const re = ((Me = X.composedPath) == null ? void 0 : Me.call(X)[0]) ?? X.target;
      !re || typeof re.nodeType != "number" || (Ge = ot.current) != null && Ge.contains(re) || (yt = st.current) != null && yt.contains(re) || (Rt = Ae == null ? void 0 : Ae.current) != null && Rt.contains(re) || Qe(!1);
    };
    return g.addEventListener("pointerdown", N, !0), () => g.removeEventListener("pointerdown", N, !0);
  }, [ue, Qe, Kt, Ae]);
  const nr = Q((g) => {
    var N;
    if (!Pt.current) {
      if (g.kind === "item" ? Vt.current = g.hit.item.id : (g.kind === "group" || g.kind === "action") && (Vt.current = null), g.kind === "group") {
        if (ft) {
          const G = (N = A == null ? void 0 : A.groupToken) == null ? void 0 : N.call(A, g.group.key);
          if (G) {
            _e.canToggle(G) && _e.toggle(G);
            return;
          }
          const X = n.filter((re) => re.group === g.group.key && re.checkable !== !1 && In.has(re.id) && !_e.isDisabled(re.id)).map((re) => re.id);
          X.length && _e.toggleGroup(X);
          return;
        }
        f ? (f(g.group), m && Qe()) : mt && jn(g.group.key);
        return;
      }
      if (g.kind === "item") {
        if (ft) {
          if (_e.canToggle(g.hit.item.id)) {
            const G = gt.findIndex((re) => re.row === g), X = (re) => {
              const Me = gt[re];
              return (Me == null ? void 0 : Me.row.kind) === "item" ? Me.row.hit.item.id : null;
            };
            Ht.current = G < 0 ? null : { up: X(G - 1), down: X(G + 1) }, _e.toggle(g.hit.item.id), je(-1, "keyboard");
          }
          return;
        }
        d(g.hit.item), m && Qe();
        return;
      }
      if (g.kind === "action") {
        const G = g.source === "leading" ? _ : g.source === "footer" ? K : oe, X = G == null ? void 0 : G[g.actionIndex];
        X && X.onClick(M), m && Qe();
      }
    }
  }, [Qe, m, oe, K, mt, n, _, A, ft, gt, d, f, M, _e, je, jn, In]), ro = (g) => {
    if (gt.length === 0) return;
    const N = Ht.current, G = g === 1 ? N == null ? void 0 : N.down : N == null ? void 0 : N.up;
    if (G != null) {
      const Ge = gt.find(
        (yt) => yt.row.kind === "item" && yt.row.hit.item.id === G
      );
      if (Ge) {
        Ht.current = null, je(Ge.index);
        return;
      }
    }
    let X = De;
    if (X < 0 && Vt.current) {
      const Ge = gt.find(
        (yt) => yt.row.kind === "item" && yt.row.hit.item.id === Vt.current
      );
      Ge && (X = Ge.index);
    }
    const re = gt.findIndex((Ge) => Ge.index === X), Me = re < 0 ? 0 : (re + g + gt.length) % gt.length;
    je(gt[Me].index);
  };
  xl(Se, () => ({
    moveHighlight: ro,
    activateHighlighted: () => {
      if (Xt.current) return !1;
      const g = De >= 0 ? It[De] : void 0;
      return g ? (nr(g), je(-1, "keyboard"), !0) : !1;
    },
    close: Qe,
    selectAll: () => {
      ft && _e.setAll(!0);
    },
    setSelection: (g) => {
      _e.reset(g);
    },
    editHighlighted: () => {
      if (Pt.current) return !1;
      const g = De >= 0 ? It[De] : void 0;
      if (!g || g.kind !== "item" || g.hidden) return !1;
      const N = g.hit.item;
      return !bo(N) || ft && !_e.canToggle(N.id) || !lr(N, z) ? !1 : (ge(N.id), !0);
    },
    focusEditHighlighted: () => {
      const g = De >= 0 ? It[De] : void 0;
      return !g || g.kind !== "item" || g.hidden || !lr(g.hit.item, z) ? !1 : Be(g.hit.item.id);
    },
    isEditing: () => !!Pt.current
  }), [It, De, nr, Qe, ft, _e, z, ge, Be]);
  const hs = (g) => {
    if (!Pt.current) {
      if (z && g.key === "F2" && ue) {
        const N = De >= 0 ? It[De] : void 0;
        if ((N == null ? void 0 : N.kind) === "item" && !N.hidden && lr(N.hit.item, z)) {
          g.preventDefault(), g.stopPropagation(), Be(N.hit.item.id);
          return;
        }
      }
      if (z && g.key === "Enter" && g.altKey && ue) {
        if (tn(g)) return;
        const N = De >= 0 ? It[De] : void 0;
        if ((N == null ? void 0 : N.kind) === "item" && !N.hidden && lr(N.hit.item, z)) {
          g.preventDefault(), g.stopPropagation(), ge(N.hit.item.id);
          return;
        }
      }
      if (ft && (g.metaKey || g.ctrlKey) && g.key.toLowerCase() === "a") {
        g.preventDefault(), g.stopPropagation(), _e.setAll(!0);
        return;
      }
      if (g.key === "ArrowDown")
        g.preventDefault(), ue ? ro(1) : Sn();
      else if (g.key === "ArrowUp")
        g.preventDefault(), ro(-1);
      else if ((g.key === "ArrowRight" || g.key === "ArrowLeft") && v && ue && !M.trim()) {
        const N = It[De];
        if ((N == null ? void 0 : N.kind) === "group") {
          const G = j.has(N.group.key);
          (g.key === "ArrowRight" || G) && (g.preventDefault(), jn(N.group.key));
        } else if ((N == null ? void 0 : N.kind) === "item" && g.key === "ArrowLeft" && N.hit.item.group) {
          g.preventDefault();
          const G = N.hit.item.group;
          j.has(G) && jn(G);
          const X = It.findIndex((re) => re.kind === "group" && re.group.key === G);
          X >= 0 && je(X);
        }
      } else if (g.key === "Enter") {
        if (g.preventDefault(), tn(g)) return;
        const N = It[De] ?? It[0];
        N && nr(N);
      } else g.key === "Escape" && (g.preventDefault(), Qe());
    }
  }, ps = (g) => {
    Pt.current || t === "expandable" && !Le || (Y(g), ue || se(!0));
  };
  le(() => {
    if (D) {
      const N = M.trim().toLowerCase();
      if (!N) {
        const X = k ? we.findIndex((re) => re.kind === "item" && re.hit.item.id === k) : -1;
        je(X >= 0 ? Ke + X : -1);
        return;
      }
      const G = we.findIndex((X) => X.kind === "item" && X.hit.item.label.toLowerCase().includes(N));
      je(G >= 0 ? Ke + G : -1);
      return;
    }
    if (fe) {
      const N = M.trim().toLowerCase();
      if (!!N && n.some((X) => X.id.toLowerCase() === N || X.label.toLowerCase() === N)) {
        je(-1);
        return;
      }
      if (!ft) {
        const X = we.findIndex((re) => re.kind === "item" && re.hit.item.tone !== "create");
        if (X >= 0) {
          je(Ke + X);
          return;
        }
      }
    }
    const g = we.findIndex((N) => N.kind === "item");
    je(g >= 0 ? Ke + g : Ke);
  }, [M]), le(() => {
    if (!ue || M.trim()) return;
    const g = k ? we.findIndex((N) => N.kind === "item" && N.hit.item.id === k) : -1;
    je(g >= 0 ? Ke + g : be ? Ke : -1);
  }, [ue]), tt(() => {
    ue && Dr.current();
  }, [ue]);
  const ms = (g) => /* @__PURE__ */ I("span", { className: "absolute right-1 top-1/2 -translate-y-1/2 flex items-center gap-0.5", children: [
    pe == null ? void 0 : pe.map((N) => /* @__PURE__ */ p(
      "button",
      {
        type: "button",
        "aria-label": N.label,
        title: N.label,
        tabIndex: Le ? 0 : -1,
        onMouseDown: (G) => G.preventDefault(),
        onClick: () => {
          N.onClick(M, { close: Qe }), N.keepOpen || Qe();
        },
        style: { width: Ee.box, height: Ee.box },
        className: "flex items-center justify-center rounded text-zinc-400 hover:text-zinc-700",
        "data-search-field-action": N.key,
        children: /* @__PURE__ */ p(
          "span",
          {
            style: { width: Ee.icon, height: Ee.icon },
            className: "flex items-center justify-center [&>svg]:w-full [&>svg]:h-full",
            children: N.icon
          }
        )
      },
      N.key
    )),
    M && /* @__PURE__ */ p(
      "button",
      {
        type: "button",
        "aria-label": "Clear search",
        tabIndex: Le ? 0 : -1,
        onMouseDown: (N) => N.preventDefault(),
        onClick: g,
        style: { width: Ee.box, height: Ee.box },
        className: "ui-icon-btn flex items-center justify-center rounded",
        children: /* @__PURE__ */ p(Qn, { size: Ee.icon })
      }
    )
  ] }), gs = i === void 0 ? /* @__PURE__ */ p(_r, { className: "w-3.5 h-3.5" }) : i, ys = o === void 0 ? gs : o, li = ys ? /* @__PURE__ */ p(
    "span",
    {
      "data-search-field-icon": !0,
      className: "ui-icon absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none flex items-center justify-center [&>svg]:w-full [&>svg]:h-full",
      style: { width: Ee.icon, height: Ee.icon },
      children: ys
    }
  ) : null, Tc = /* @__PURE__ */ I("div", { className: "relative w-full", children: [
    li,
    /* @__PURE__ */ p(
      "input",
      {
        ref: Ct,
        value: M,
        "data-search-input": !0,
        role: "combobox",
        "aria-expanded": ue,
        "aria-controls": `${Te}-listbox`,
        "aria-activedescendant": Mn,
        "aria-autocomplete": "list",
        "aria-keyshortcuts": z ? "Alt+Enter" : void 0,
        onChange: (g) => ps(g.target.value),
        onFocus: () => {
          y && Sn();
        },
        onClick: () => {
          y && Sn();
        },
        onKeyDown: hs,
        placeholder: a,
        style: { paddingRight: gn },
        className: `${qr("sm")} w-full ${li ? "pl-8" : ""}`
      }
    ),
    ms(() => {
      Y(""), ue || Sn();
    })
  ] }), Ec = /* @__PURE__ */ I("div", { className: "absolute inset-0", children: [
    li,
    /* @__PURE__ */ p(
      "input",
      {
        ref: Ct,
        value: M,
        "data-search-input": !0,
        role: "combobox",
        "aria-expanded": ue,
        "aria-controls": `${Te}-listbox`,
        "aria-activedescendant": Mn,
        "aria-autocomplete": "list",
        "aria-keyshortcuts": z ? "Alt+Enter" : void 0,
        onChange: (g) => ps(g.target.value),
        onFocus: () => {
          y && Le && Sn();
        },
        onClick: () => {
          y && Le && Sn();
        },
        onKeyDown: hs,
        placeholder: a,
        tabIndex: Le ? 0 : -1,
        style: { paddingRight: gn },
        className: `${qr("sm")} h-full w-full ${li ? "pl-8" : ""}`
      }
    ),
    ms(() => {
      Y(""), !ue && Le && Sn();
    })
  ] });
  le(() => {
    if (!ue || Xt.current) return;
    const g = st.current;
    Tn(
      g == null ? void 0 : g.querySelector(`[data-search-row="${De}"]`),
      "nearest",
      (g == null ? void 0 : g.querySelector("[data-search-scroller]")) ?? null
    );
  }, [ue, De]);
  const io = S(we);
  io.current = we;
  const bs = S(k);
  bs.current = k;
  const vs = S(A == null ? void 0 : A.selectedIds);
  vs.current = A == null ? void 0 : A.selectedIds, tt(() => {
    if (!ue || !kn.current || !He) return;
    const g = st.current;
    if (!g) return;
    const N = k ? [k] : [...(A == null ? void 0 : A.selectedIds) ?? []];
    if (!N.length) {
      kn.current = !1;
      return;
    }
    const G = new Set(N), X = we.findIndex((Me) => Me.kind === "item" && G.has(Me.hit.item.id));
    if (X < 0) {
      kn.current = !1;
      return;
    }
    const re = g.querySelector(`[data-search-row="${Ke + X}"]`);
    re && (Tn(re, "center", g.querySelector("[data-search-scroller]") ?? null), kn.current = !1);
  }, [ue, j, we, k, A == null ? void 0 : A.selectedIds, He, Ke]), tt(() => {
    He && Re(!1);
  }, [He]);
  const xs = jl({
    open: ue,
    block: "center",
    ready: nn.ready,
    scroller: () => {
      var g;
      return ((g = st.current) == null ? void 0 : g.querySelector("[data-search-scroller]")) ?? null;
    },
    row: () => {
      var G;
      let g = -1;
      const N = bs.current;
      if (N)
        g = io.current.findIndex((X) => X.kind === "item" && X.hit.item.id === N);
      else {
        const X = vs.current;
        if (X && X.length) {
          const re = new Set(X);
          g = io.current.findIndex((Me) => Me.kind === "item" && re.has(Me.hit.item.id));
        }
      }
      return g < 0 ? null : ((G = st.current) == null ? void 0 : G.querySelector(`[data-search-row="${g}"]`)) ?? null;
    }
  }), oo = (g, N, G = !1) => {
    const X = De === N, re = !ft && k !== void 0 && g.hit.item.id === k, Me = ft ? _e.isSelected(g.hit.item.id) : re, Ge = !!g.hit.item.disabled || ft && !_e.canToggle(g.hit.item.id), yt = g.hit.item.tone === "create" ? P === "light" ? { background: X ? "#d1fae5" : "#ecfdf5", color: X ? "#065f46" : "#047857" } : { background: X ? "rgba(6, 95, 70, 0.7)" : "rgba(6, 78, 59, 0.4)", color: X ? "#d1fae5" : "#6ee7b7" } : void 0, zt = !!z && g.hit.item.tone !== "create" && g.hit.item.checkable !== !1 ? /* @__PURE__ */ p(
      "span",
      {
        "data-search-edit-slot": !0,
        "aria-hidden": "true",
        className: "pointer-events-none inline-flex shrink-0",
        style: { width: lt, height: lt }
      }
    ) : void 0;
    return /* @__PURE__ */ I(
      "button",
      {
        type: "button",
        role: "option",
        id: `${Te}-opt-${N}`,
        "aria-selected": Me,
        tabIndex: -1,
        "data-search-item": g.hit.item.id,
        "data-search-row": N,
        "data-search-create": g.hit.item.tone === "create" ? "" : void 0,
        onMouseDown: (yn) => yn.preventDefault(),
        onMouseEnter: () => je(N, "pointer"),
        onClick: () => nr(g),
        style: { ...J, ...G ? Ne : null, ...g.hit.item.rowStyle, ...yt },
        className: `w-full text-left rounded flex items-center gap-2 outline-none cursor-pointer select-none ${$.itemDefault} ${g.hit.item.rowClassName ?? ""} ${re ? "ui-item-selected" : ""} ${X ? "ui-item-highlighted" : ""} ${Ge ? "opacity-30 pointer-events-none" : ""}`,
        children: [
          ft && g.hit.item.checkable !== !1 && /* @__PURE__ */ p(Di, { checked: Me, disabled: Ge, indicator: A == null ? void 0 : A.indicator }),
          Ce ? /* @__PURE__ */ p("span", { className: "flex min-w-0 flex-1 items-center gap-2", children: Ce(g.hit.item, { checked: Me, disabled: Ge, editSlot: zt }) }) : /* @__PURE__ */ I(bt, { children: [
            g.hit.item.icon && /* @__PURE__ */ p("span", { className: `${$.icon} shrink-0`, children: g.hit.item.icon }),
            /* @__PURE__ */ p("span", { className: "flex-1 truncate", children: g.hit.item.label }),
            zt,
            (g.hit.detail || g.hit.item.detail) && /* @__PURE__ */ p("span", { className: "shrink-0 max-w-[55%] truncate text-[10px] text-zinc-400", children: g.hit.detail || g.hit.item.detail }),
            re && /* @__PURE__ */ p(Mr, { className: "ui-icon w-3.5 h-3.5 shrink-0", "aria-hidden": !0 })
          ] })
        ]
      },
      `item:${g.hit.item.id}`
    );
  }, Mc = (g, N) => {
    var Cs;
    const G = j.has(g.group.key), X = v && !M.trim(), re = mt, Me = re && De === N, Ge = ft ? n.filter((kt) => kt.group === g.group.key && In.has(kt.id) && kt.checkable !== !1) : [], yt = Ge.filter((kt) => !_e.isDisabled(kt.id)).map((kt) => kt.id), Rt = ft ? (Cs = A == null ? void 0 : A.groupToken) == null ? void 0 : Cs.call(A, g.group.key) : void 0, zt = !!Rt && _e.isSelected(Rt), yn = zt ? "all" : yt.length > 0 ? _e.groupState(yt) : "none", Wn = zt ? Ge.length : Ge.reduce((kt, Ic) => kt + (_e.isSelected(Ic.id) ? 1 : 0), 0), ks = ft && /* @__PURE__ */ p(
      "button",
      {
        type: "button",
        tabIndex: -1,
        "aria-label": `Select all ${g.group.label}`,
        onMouseDown: (kt) => kt.preventDefault(),
        onClick: (kt) => {
          kt.stopPropagation(), Rt ? _e.toggle(Rt) : yt.length && _e.toggleGroup(yt);
        },
        className: `shrink-0 flex items-center justify-center rounded ${Rt || yt.length ? "cursor-pointer" : "cursor-not-allowed"}`,
        children: /* @__PURE__ */ p(
          Di,
          {
            checked: yn === "all",
            indeterminate: yn === "some",
            disabled: !Rt && yt.length === 0,
            indicator: A == null ? void 0 : A.indicator
          }
        )
      }
    ), Ss = ft ? /* @__PURE__ */ I("span", { className: `shrink-0 tabular-nums text-[10px] ${re ? "text-[color:var(--ui-text-faint)]" : "opacity-70"}`, children: [
      Wn,
      "/",
      Ge.length
    ] }) : g.group.count !== void 0 && /* @__PURE__ */ p("span", { className: `shrink-0 tabular-nums ${re ? "text-[10px] text-[color:var(--ui-text-faint)]" : "opacity-70"}`, children: g.group.count });
    return re ? /* @__PURE__ */ p("div", { "data-sticky-header": !0, children: /* @__PURE__ */ I(
      "div",
      {
        role: "option",
        id: `${Te}-opt-${N}`,
        "aria-selected": !1,
        "aria-expanded": X ? G : void 0,
        "data-search-group": g.group.key,
        "data-search-row": N,
        onMouseDown: (kt) => kt.preventDefault(),
        onMouseEnter: () => je(N, "pointer"),
        onClick: () => {
          X && jn(g.group.key);
        },
        style: J,
        className: `w-full rounded flex items-center gap-1 outline-none select-none font-medium ${$.itemDefault} ${Me ? "ui-item-highlighted" : ""}`,
        children: [
          ks,
          /* @__PURE__ */ I(
            "button",
            {
              type: "button",
              tabIndex: -1,
              onMouseDown: (kt) => kt.preventDefault(),
              onClick: (kt) => {
                kt.stopPropagation(), nr(g);
              },
              className: "flex w-auto min-w-0 max-w-full cursor-pointer items-center gap-2 text-left",
              children: [
                g.group.icon && /* @__PURE__ */ p("span", { className: `${$.icon} shrink-0`, children: g.group.icon }),
                /* @__PURE__ */ p("span", { className: "truncate", children: g.group.label })
              ]
            }
          ),
          /* @__PURE__ */ p("span", { className: "min-w-0 flex-1" }),
          Ss,
          X && /* @__PURE__ */ p(
            "button",
            {
              type: "button",
              tabIndex: -1,
              "aria-label": `${G ? "Collapse" : "Expand"} ${g.group.label}`,
              "aria-expanded": G,
              onMouseDown: (kt) => kt.preventDefault(),
              onClick: (kt) => {
                kt.stopPropagation(), jn(g.group.key);
              },
              style: { width: Ee.box, height: Ee.box },
              className: "shrink-0 flex cursor-pointer items-center justify-center rounded text-[color:var(--ui-text-muted)] hover:text-[color:var(--ui-text)]",
              children: /* @__PURE__ */ p(
                hn,
                {
                  size: Ee.icon,
                  className: `transition-transform duration-200 ${G ? "rotate-180" : ""}`
                }
              )
            }
          )
        ]
      }
    ) }, `group:${g.group.key}`) : /* @__PURE__ */ p("div", { "data-sticky-header": !0, children: /* @__PURE__ */ I(
      "div",
      {
        role: "presentation",
        "data-search-group": g.group.key,
        "data-search-row": N,
        style: Je,
        className: "w-full flex items-center gap-2 select-none font-semibold uppercase tracking-wider ui-label",
        children: [
          ks,
          g.group.icon && /* @__PURE__ */ p("span", { className: `${$.icon} shrink-0`, children: g.group.icon }),
          /* @__PURE__ */ p("span", { className: "flex-1 truncate", children: g.group.label }),
          Ss
        ]
      }
    ) }, `group:${g.group.key}`);
  }, so = (g, N) => {
    var re;
    const G = De === N, X = g.source === "leading" ? _ : g.source === "footer" ? K : oe;
    return /* @__PURE__ */ I(
      "button",
      {
        type: "button",
        role: "option",
        id: `${Te}-opt-${N}`,
        "aria-selected": !1,
        tabIndex: -1,
        "data-search-action": g.source || "empty",
        "data-search-row": N,
        onMouseDown: (Me) => Me.preventDefault(),
        onMouseEnter: () => je(N, "pointer"),
        onClick: () => nr(g),
        style: J,
        className: `w-full text-left rounded flex items-center gap-2 outline-none cursor-pointer select-none ${$.itemDefault} ${G ? "ui-item-highlighted" : ""}`,
        children: [
          /* @__PURE__ */ p("span", { className: `${$.icon} shrink-0`, children: ((re = X == null ? void 0 : X[g.actionIndex]) == null ? void 0 : re.icon) || /* @__PURE__ */ p(Wi, { className: "w-3.5 h-3.5" }) }),
          /* @__PURE__ */ p("span", { className: "flex-1 truncate", children: g.label })
        ]
      },
      `${g.source || "empty"}:${g.actionIndex}`
    );
  }, Ac = () => /* @__PURE__ */ p("div", { className: "px-3 py-3 text-center", "data-search-empty": !0, children: ae ? ae({ query: M, close: Qe }) : /* @__PURE__ */ I(bt, { children: [
    /* @__PURE__ */ p("div", { className: "mx-auto mb-1.5 flex h-7 w-7 items-center justify-center rounded-full bg-zinc-100 text-zinc-400", children: /* @__PURE__ */ p(_r, { className: "w-3.5 h-3.5" }) }),
    /* @__PURE__ */ p("div", { className: "text-xs font-medium text-zinc-500", children: V || `No matches for “${M.trim()}”` }),
    /* @__PURE__ */ p("div", { className: "mt-0.5 text-[10px] text-zinc-400", children: ce || "Try a name, phone number, board ID or category." })
  ] }) }, "__empty"), ai = [];
  for (let g = 0; g < we.length; g++) {
    const N = we[g];
    if (N.kind === "group") {
      const G = [];
      let X = g + 1;
      for (; X < we.length && we[X].kind === "item" && we[X].hit.item.group === N.group.key; )
        G.push({ row: we[X], index: X }), X++;
      ai.push({ group: N, index: g, items: G }), g = X - 1;
    } else N.kind === "item" ? ai.push({ row: N, index: g }) : ai.push({ row: N, index: g });
  }
  const ws = z && !pt && wn.length > 0, lo = ue || he ? qi(
    /* @__PURE__ */ I(
      "div",
      {
        ref: Pe,
        id: `${Te}-panel`,
        "data-search-panel": !0,
        "data-theme": P,
        "data-search-editing": pt ? "" : void 0,
        "aria-hidden": pt ? !0 : void 0,
        inert: pt ? !0 : void 0,
        onPointerEnter: xs.engage,
        onPointerDown: (g) => {
          g.stopPropagation(), xs.engage();
        },
        onMouseDown: (g) => g.stopPropagation(),
        onClick: (g) => g.stopPropagation(),
        onPointerLeave: () => {
          Xt.current && je(-1, "pointer");
        },
        className: "click-outside-ignore ui-menu rounded-lg shadow-xl z-[200] p-1 flex flex-col select-none min-w-0 overflow-hidden pointer-events-auto",
        style: {
          position: "fixed",
          left: nn.left,
          top: nn.top,
          width: F ?? (t === "expandable" ? O : cn || void 0),
          minWidth: w,
          maxHeight: nn.maxH,
          visibility: nn.ready && !pt ? "visible" : "hidden"
        },
        children: [
          /* @__PURE__ */ I(
            "div",
            {
              id: `${Te}-listbox`,
              role: "listbox",
              "aria-label": a,
              "aria-multiselectable": ft ? !0 : void 0,
              className: "flex min-h-0 flex-1 flex-col overflow-hidden",
              children: [
                Zt && /* @__PURE__ */ I("div", { className: "shrink-0 pb-1", children: [
                  Ze.map((g, N) => so(g, N)),
                  we.length > 0 && /* @__PURE__ */ p("div", { className: $.separator })
                ] }),
                /* @__PURE__ */ I("div", { "data-search-scroller": !0, className: "overflow-y-auto scrollbar-custom flex flex-col min-h-0", children: [
                  we.length === 0 && /* @__PURE__ */ p("div", { className: "px-3 py-3 text-xs text-zinc-400", "data-search-empty": !0, children: ae ? ae({ query: M, close: Qe }) : /* @__PURE__ */ p(bt, { children: "Type to search…" }) }),
                  ai.map((g) => {
                    if (g.group) {
                      const X = j.has(g.group.group.key), re = g.items || [];
                      return /* @__PURE__ */ I(at.Fragment, { children: [
                        Mc(g.group, Ke + g.index),
                        xn && /* @__PURE__ */ p(
                          "div",
                          {
                            "data-search-group-items": g.group.group.key,
                            "aria-hidden": !X,
                            className: "motion-reduce:transition-none",
                            style: {
                              display: "grid",
                              gridTemplateRows: X ? "1fr" : "0fr",
                              opacity: X ? 1 : 0,
                              transition: He ? "none" : "grid-template-rows 220ms cubic-bezier(0.32, 0.72, 0, 1), opacity 150ms ease"
                            },
                            children: /* @__PURE__ */ p("div", { className: "overflow-hidden flex flex-col", children: re.map((Me) => oo(Me.row, Ke + Me.index, !0)) })
                          }
                        ),
                        !xn && re.map((Me) => oo(Me.row, Ke + Me.index, !0))
                      ] }, `group:${g.group.group.key}`);
                    }
                    const N = g.row, G = Ke + g.index;
                    return N.kind === "empty" ? Ac() : N.kind === "action" ? so(N, G) : N.kind === "item" ? oo(N, G) : null;
                  })
                ] }),
                Ye.length > 0 && /* @__PURE__ */ I("div", { className: "shrink-0", children: [
                  /* @__PURE__ */ p("div", { className: $.separator }),
                  Ye.map((g, N) => so(g, Ke + we.length + N))
                ] }),
                ft && (A == null ? void 0 : A.footer) !== !1 && /* @__PURE__ */ p(
                  Gl,
                  {
                    count: _e.count,
                    max: A == null ? void 0 : A.max,
                    hiddenCount: (A == null ? void 0 : A.hiddenNote) === !1 ? 0 : _e.hiddenCount,
                    clear: (A == null ? void 0 : A.clear) !== !1,
                    theme: P,
                    onClear: _e.clear,
                    hero: (A == null ? void 0 : A.mode) === "live" ? void 0 : {
                      label: $r,
                      onClick: () => {
                        _e.commit(), Qe();
                      },
                      disabled: _e.count === 0
                    }
                  }
                )
              ]
            }
          ),
          ws && /* @__PURE__ */ p(
            "div",
            {
              "data-search-edit-hint": !0,
              className: "shrink-0 border-t border-[color:var(--ui-border)] px-2 pt-1 pb-0.5 text-[10px] text-[color:var(--ui-text-muted)]",
              children: "Alt+Enter edit · F2 actions"
            }
          ),
          ws && /* @__PURE__ */ p("div", { ref: oi, "data-search-edit-layer": !0, className: "pointer-events-none absolute inset-0 z-10", children: Dn.map(({ item: g, action: N }) => {
            const G = no[g.id];
            return G ? /* @__PURE__ */ p(
              vm,
              {
                itemId: g.id,
                label: N.label,
                box: lt,
                iconSize: dt,
                tabIndex: qe ? 0 : -1,
                buttonRef: (X) => {
                  X ? _n.current.set(g.id, X) : _n.current.delete(g.id);
                },
                style: { position: "absolute", top: G.top, left: G.left, width: Math.max(G.width, lt), height: Math.max(G.height, lt) },
                onActivate: () => ge(g.id),
                onEscape: We,
                onTab: Et
              },
              g.id
            ) : null;
          }) })
        ]
      }
    ),
    Oe ?? _t ?? (Kt == null ? void 0 : Kt.body) ?? document.body
  ) : null;
  return me ? /* @__PURE__ */ I(bt, { children: [
    /* @__PURE__ */ p("div", { ref: ot, "data-search-menu": !0, "data-mode": "hidden", className: "hidden", "aria-hidden": !0 }),
    lo
  ] }) : t === "inline" ? /* @__PURE__ */ I("div", { ref: ot, "data-search-menu": !0, "data-mode": t, className: "relative inline-flex", style: { width: "100%" }, children: [
    Tc,
    lo
  ] }) : /* @__PURE__ */ p(
    as,
    {
      expanded: Le,
      collapsedWidth: E,
      expandedWidth: O,
      rootRef: ot,
      "data-search-menu": !0,
      "data-mode": t,
      trigger: $e ? $e({ open: ue, expanded: Le, toggle: Sn }) : /* @__PURE__ */ p(
        Tt,
        {
          ref: wt,
          type: "button",
          variant: s,
          size: "minimal",
          theme: P === "dark" ? "dark" : "light",
          icon: gs,
          onClick: Sn,
          className: `w-full justify-start ${Le ? "pointer-events-none" : ""} ${l ?? ""}`,
          tabIndex: Le ? -1 : 0,
          "data-search-trigger": !0,
          children: /* @__PURE__ */ p("span", { className: "min-w-0 truncate", children: r })
        }
      ),
      field: /* @__PURE__ */ I(bt, { children: [
        Ec,
        lo
      ] })
    }
  );
}
function Fn(n, e = "id") {
  return e === "label" ? n.label : n.id;
}
function Cc(n, e, t = "id") {
  const r = e.find((i) => Fn(i, t) === n);
  return (r == null ? void 0 : r.label) || n;
}
function wm(n) {
  return n.split(",").map((e) => e.trim()).filter(Boolean);
}
function cl(n) {
  const e = n.split(",");
  return (e[e.length - 1] || "").trim();
}
function _i(n, e, t = "id") {
  const r = n.trim();
  if (!r) return "";
  const i = e.find((l) => Fn(l, t) === r);
  if (i) return Fn(i, t);
  const o = r.toLowerCase(), s = e.find((l) => l.label.toLowerCase() === o);
  return s ? Fn(s, t) : r;
}
function ul(n, e, t = "id") {
  const r = /* @__PURE__ */ new Set(), i = [];
  for (const o of wm(n)) {
    const s = _i(o, e, t);
    !s || r.has(s) || (r.add(s), i.push(s));
  }
  return i;
}
function km(n, e, t, r, i) {
  if (i) return ul(n, e, t);
  const o = new Set(e.map((l) => Fn(l, t))), s = ul(n, e, t).filter((l) => o.has(l));
  return s.length === 0 && n.trim() !== "" ? [...r] : s;
}
function Sm(n, e, t = "id") {
  const r = n.split(",").map((l) => l.trim()).filter(Boolean), i = n.trimEnd().endsWith(",") ? r : r.slice(0, -1), o = /* @__PURE__ */ new Set(), s = [];
  for (const l of i) {
    const a = _i(l, e, t);
    !a || o.has(a) || (o.add(a), s.push(a));
  }
  return s;
}
function Cm(n, e, t = "id") {
  const r = n.trim();
  if (!r) return !0;
  const i = r.toLowerCase();
  return e.some((o) => Fn(o, t).toLowerCase() === i || o.label.toLowerCase() === i);
}
function Nm(n, e, t = "id") {
  const r = new Set(e.map((i) => Fn(i, t)));
  return n.filter((i) => !r.has(i));
}
function dl(n, e, t, r, i) {
  return i ? i([...n], [...e]) : r === "count" ? n.length ? `${n.length} selected` : "" : r === "chips" ? "" : n.map((o) => Cc(o, e, t)).join(", ");
}
const Tm = () => {
};
function Jg({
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
  editRecord: f,
  badge: h,
  trailing: m,
  anchoredKeys: y,
  anchoredLabel: v = "Element link anchor",
  placeholder: b = "Select…",
  readOnly: x = !1,
  inputReadOnly: C = !1,
  disabled: k = !1,
  autoFocus: T = !1,
  defaultOpen: E = !1,
  selectAllOnOpen: O = !0,
  uppercase: F = !1,
  allowFreeText: w = !0,
  theme: D,
  className: L = "",
  style: P,
  panelWidth: W,
  panelMinWidth: V,
  initialQuery: ce,
  keepAllRows: ae = !1,
  maxMenuHeight: oe,
  portalTarget: _,
  autoGrow: B = !1,
  skipComma: K = !1,
  collapsedWidth: pe = 140,
  expandedWidth: A = 280,
  createLabel: ee,
  onCreateItem: ke,
  onExit: me,
  onEscape: Ae,
  onTabExit: Oe,
  loadItems: $e,
  emptyTitle: Ce,
  emptyHint: z,
  sortItems: ne,
  max: Z,
  disabledIds: be,
  indicator: Se,
  browse: Ie,
  groupToken: Te
}) {
  const ht = Wt(), Ve = D ?? (ht == null ? void 0 : ht.mode) ?? "light", M = it(), Y = Q((H) => Fn(H, i), [i]), fe = Ue(() => t.map(Y), [t, Y]), ze = Ue(() => new Map(t.map((H) => [Y(H), H])), [t, Y]), ve = Q((H) => Cc(H, t, i), [t, i]), ue = Ue(() => new Set([...y ?? []].map((H) => H.toLowerCase())), [y]), [se, Le] = ie(!1), [Xe, ct] = ie(""), [nt, j] = ie(() => {
    const H = ce ?? "";
    return F ? H.toUpperCase() : H;
  }), [de, He] = ie(nt), [Re, De] = ie(() => [...n]), [Bt, Xt] = ie(null), [Vt, Ht] = ie(!1), je = S(null), ot = S(null), Ct = S(null), wt = S(null), st = S(null), Yt = S(n.join("\0")), Dt = S(!1), Kt = S(/* @__PURE__ */ new Set()), _t = S(!1), $ = S(!1), J = S(!1), Ne = S(!1), Je = S(0), Ee = S(""), ut = S([...n]), lt = n.join("\0"), dt = S(!1), $t = S(null), [gn, nn] = ie(0), Kn = S(t);
  Kn.current = t;
  const cn = Ue(
    () => dl(n, t, i, l, a),
    [n, t, i, l, a]
  ), R = Q((H) => {
    if (u) return u([...H], t);
    if (o === "single") return H[0] ? ve(H[0]) : "";
    const U = H.map(ve).join(", ");
    return K ? U : H.length ? `${U}, ` : "";
  }, [u, t, o, ve, K]), he = Q((H) => {
    if (H) {
      dt.current = !0;
      const U = Ee.current, ge = o === "multiple" && U.trim() && !U.trimEnd().endsWith(",") ? cl(U) : "", Be = /* @__PURE__ */ new Map();
      for (const We of Kn.current) Be.set(Y(We), We.label);
      $t.current = { liveQuery: ge, previousLabels: Be, previousText: U };
    } else
      dt.current = !1, nn((U) => U + 1);
  }, [o, Y]), xe = Ue(
    () => t.map((H) => `${Y(H)}${H.label}`).join("\0"),
    [t, Y]
  );
  le(() => {
    const H = $t.current;
    if (!(!H || dt.current || !se))
      if (o === "multiple") {
        const U = en(ut.current, fe), ge = U.length ? `${U.map((We) => ve(We)).join(", ")}${K ? "" : ", "}` : "", Be = mm(ge, H.liveQuery, K);
        Be !== Ee.current && (Ee.current = Be, ct(Be));
      } else {
        const U = ut.current[0];
        if (U) {
          const ge = H.previousLabels.get(U), Be = ve(U);
          ge !== void 0 && Ee.current === ge && Be !== ge && (Ee.current = Be, ct(Be));
        }
      }
  }, [xe, gn, se, o, fe, ve, K]), le(() => {
    se || (De([...n]), ut.current = [...n], Yt.current = lt);
  }, [lt, se]);
  const Pe = Q(() => {
    if (se || x || k) return;
    Dt.current = !1, $t.current = null, _t.current = !0;
    const H = R(n);
    Ee.current = H, ut.current = [...n], De([...n]), ct(H), He(nt), j(""), Le(!0);
  }, [se, x, k, n, R, nt]);
  tt(() => {
    if (!se) return;
    const H = je.current ?? ot.current;
    H && (H.focus(), (H instanceof HTMLInputElement || H instanceof HTMLTextAreaElement) && (o === "single" && O ? H.setSelectionRange(0, H.value.length) : H.setSelectionRange(H.value.length, H.value.length)));
  }, [se]), tt(() => {
    if (!Ne.current) return;
    Ne.current = !1;
    const H = je.current;
    H && (H.focus(), H.setSelectionRange(H.value.length, H.value.length));
  }, [Xe]), tt(() => {
    if (se) {
      J.current = !1;
      return;
    }
    J.current && (J.current = !1, s === "morph" && wc(Ct.current) && kc(Ct.current, ot.current));
  }, [se, s]), le(() => {
    (E || T) && Pe();
  }, []);
  const Fe = o === "single" ? de : cl(Xe), we = $e ? Bt ?? [] : t, Ze = Ue(
    () => ne ? ne(we, Re) : we,
    [we, ne, Re]
  ), Ye = Fe.trim(), Nt = !!ke && w && !Vt && !!Ye && !Cm(Ye, we, i);
  le(() => {
    if (!$e || !se) return;
    const H = Fe.trim();
    if (!H) {
      Xt(null), Ht(!1);
      return;
    }
    Ht(!0);
    const U = ++Je.current, ge = setTimeout(() => {
      $e(H).then((Be) => {
        Je.current === U && (Xt(Be), Ht(!1));
      }).catch(() => {
        Je.current === U && (Xt([]), Ht(!1));
      });
    }, 400);
    return () => clearTimeout(ge);
  }, [$e, se, Fe]);
  const Zt = Ue(() => {
    const H = Ze.filter((U) => !U.hidden).map((U) => ({
      id: Y(U),
      label: U.label,
      group: U.group,
      detail: U.detail,
      icon: U.icon,
      disabled: !!U.disabled || !!(be != null && be.includes(Y(U))),
      fields: U.fields,
      keywords: U.keywords,
      rowClassName: U.rowClassName,
      rowStyle: U.rowStyle
    }));
    return Nt && H.unshift({
      id: Ye,
      label: ee ? ee(Ye) : `Add “${Ye}”…`,
      keywords: Ye,
      checkable: !1,
      tone: "create",
      pinned: !0
    }), H;
  }, [Ze, Y, be, Nt, Ye, ee]), Ke = Q((H) => {
    const U = H.join("\0");
    if (U !== Yt.current) {
      if (Yn(H, n)) {
        Yt.current = U;
        return;
      }
      if (Yt.current = U, e(H), ke)
        for (const ge of Nm(H, t, i))
          Kt.current.has(ge) || (Kt.current.add(ge), ke(ge));
    }
  }, [n, e, ke, t, i]), It = Q((H, U) => {
    !U || !ke || !w || t.some((ge) => Y(ge) === H) || Kt.current.has(H) || (Kt.current.add(H), ke(H));
  }, [ke, w, t, Y]), mt = Q((H = !0, U = !1) => {
    if (dt.current || !_t.current || ($t.current = null, U && s === "morph" && (J.current = !0), _t.current = !1, x || k)) return;
    if (Dt.current) {
      Dt.current = !1;
      return;
    }
    const ge = Ee.current, Be = new Set(fe), We = o === "single" ? (() => {
      const Et = ge.trim();
      if (!Et) return w ? [] : n;
      const Qe = _i(Et, t, i);
      return !w && !Be.has(Qe) ? n : [Qe];
    })() : en(
      km(ge, t, i, n, w),
      fe
    );
    ut.current = We, De(We), He(""), Le(!1), Ke(We), H && !$.current && (me == null || me());
  }, [x, k, o, t, i, fe, w, n, Ke, me, s]), gt = Q((H) => {
    dt.current || (Le(H), H || mt());
  }, [mt]), xn = Q(() => {
    if (dt.current) return;
    $t.current = null, s === "morph" && se && (J.current = !0), Dt.current = !0, _t.current = !1;
    const H = R(n);
    Ee.current = H, ut.current = [...n], De([...n]), ct(H), He(""), Le(!1), Ae == null || Ae();
  }, [n, R, Ae, s, se]);
  le(() => {
    var Be;
    if (!se) return;
    const H = ((Be = Ct.current) == null ? void 0 : Be.ownerDocument) ?? document, U = H.defaultView;
    if (!U) return;
    const ge = (We) => {
      var dn, kn;
      if (We.key !== "Escape" || dt.current) return;
      const Et = H.activeElement, Qe = We.target;
      (dn = Et == null ? void 0 : Et.closest) != null && dn.call(Et, "[data-search-edit]") || (kn = Qe == null ? void 0 : Qe.closest) != null && kn.call(Qe, "[data-search-edit]") || (We.preventDefault(), We.stopImmediatePropagation(), xn());
    };
    return U.addEventListener("keydown", ge, !0), () => U.removeEventListener("keydown", ge, !0);
  }, [se, xn]);
  const Mn = Q((H) => {
    $t.current = null;
    const U = en(H, fe), ge = R(U);
    ut.current = U, Ee.current = ge, De(U), Ne.current = !0, ct(ge);
  }, [fe, R]), ft = Q((H) => {
    if (dt.current) return;
    $t.current = null;
    const U = H.id;
    s === "morph" && (J.current = !0), _t.current = !1;
    const ge = ve(U);
    ut.current = [U], Ee.current = ge, De([U]), ct(ge), He(""), Le(!1), Ke([U]), $.current || me == null || me();
  }, [ve, Ke, me, s]), un = (H) => {
    var U, ge, Be, We, Et, Qe;
    if (!dt.current) {
      if (H.key === "Escape") {
        H.preventDefault(), xn();
        return;
      }
      if (H.key === "Tab") {
        if (Oe) {
          if (H.preventDefault(), o === "single" && se) {
            $.current = !0;
            const dn = (U = st.current) == null ? void 0 : U.activateHighlighted();
            if ($.current = !1, dn) {
              Oe(je.current ?? void 0);
              return;
            }
          }
          se && mt(!1, !0), Oe(je.current ?? void 0);
          return;
        }
        if (o === "single" && se) {
          $.current = !0;
          const dn = (ge = st.current) == null ? void 0 : ge.activateHighlighted();
          if ($.current = !1, dn) {
            me == null || me();
            return;
          }
        }
        se && mt(!1, !0), me == null || me();
        return;
      }
      if (f && H.key === "F2") {
        H.preventDefault(), H.stopPropagation(), se && ((Be = st.current) == null || Be.focusEditHighlighted());
        return;
      }
      if (f && H.key === "Enter" && H.altKey) {
        if (tn(H)) {
          H.preventDefault();
          return;
        }
        if (se && ((We = st.current) != null && We.editHighlighted())) {
          H.preventDefault(), H.stopPropagation();
          return;
        }
      }
      if (H.key === "ArrowDown" || H.key === "ArrowUp") {
        if (H.preventDefault(), !se) {
          Pe();
          return;
        }
        (Et = st.current) == null || Et.moveHighlight(H.key === "ArrowDown" ? 1 : -1);
        return;
      }
      if (H.key === "Enter") {
        if (H.preventDefault(), H.stopPropagation(), tn(H) || se && ((Qe = st.current) != null && Qe.activateHighlighted())) return;
        mt(!0, !0);
        return;
      }
    }
  }, An = (H) => {
    var ge;
    if (dt.current) return;
    $t.current = null;
    const U = F ? H.target.value.toUpperCase() : H.target.value;
    if (Ee.current = U, ct(U), o === "single" && He(U), se || (_t.current = !0, Dt.current = !1, Le(!0)), o === "multiple") {
      const Be = en(Sm(U, t, i), fe);
      ut.current = Be, De(Be), (ge = st.current) == null || ge.setSelection(Be);
    }
  }, In = (H) => {
    var ge, Be;
    if (dt.current) return;
    const U = H == null ? void 0 : H.relatedTarget;
    if (!((ge = U == null ? void 0 : U.closest) != null && ge.call(U, "[data-search-edit]") || (Be = U == null ? void 0 : U.closest) != null && Be.call(U, "[data-search-edit-layer]")) && _t.current) {
      if (Dt.current) {
        Dt.current = !1;
        return;
      }
      mt();
    }
  }, _e = Q((H) => {
    const U = je.current, ge = U ? Ai(U) : { next: [], prev: [] }, Be = () => {
      var Et;
      if (o === "single" && se) {
        $.current = !0;
        const Qe = (Et = st.current) == null ? void 0 : Et.activateHighlighted();
        return $.current = !1, !!Qe;
      }
      return !1;
    };
    if (Oe) {
      if (Be()) {
        Oe(U ?? void 0);
        return;
      }
      se && mt(!1, !0), Oe(U ?? void 0);
      return;
    }
    if (Be()) {
      me == null || me();
      const Et = H ? ge.prev[0] : ge.next[0];
      Et == null || Et.focus();
      return;
    }
    se && mt(!1, !0), me == null || me();
    const We = H ? ge.prev[0] : ge.next[0];
    We == null || We.focus();
  }, [o, se, Oe, mt, me]), Dr = Q((H, U) => {
    const ge = ze.get(H.id);
    if (!ge)
      return /* @__PURE__ */ I(bt, { children: [
        /* @__PURE__ */ p(Wi, { className: "h-3.5 w-3.5 shrink-0" }),
        /* @__PURE__ */ p("span", { className: "flex-1 truncate", children: H.label })
      ] });
    const Be = !!y && (i === "label" ? ue.has(ge.label.toLowerCase()) : y.has(Y(ge))), We = (h == null ? void 0 : h(ge)) ?? ge.badge ?? null;
    return /* @__PURE__ */ I(bt, { children: [
      d ? /* @__PURE__ */ I(bt, { children: [
        d(ge, U.checked),
        U.editSlot
      ] }) : /* @__PURE__ */ I(bt, { children: [
        ge.icon && /* @__PURE__ */ p("span", { className: "shrink-0 [&>svg]:h-3.5 [&>svg]:w-3.5", children: ge.icon }),
        /* @__PURE__ */ p("span", { className: "flex-1 truncate", children: ge.label }),
        U.editSlot,
        We && /* @__PURE__ */ p("span", { className: "shrink-0 text-[10px] text-[color:var(--ui-text-faint)]", children: We }),
        m == null ? void 0 : m(ge)
      ] }),
      Be && /* @__PURE__ */ p("span", { className: "shrink-0 inline-flex", title: v, "aria-label": v, children: /* @__PURE__ */ p(_c, { className: "h-3.5 w-3.5 text-amber-500" }) })
    ] });
  }, [ze, y, ue, i, Y, h, d, m, v]), $r = /* @__PURE__ */ p(
    xm,
    {
      ref: st,
      mode: "inline",
      hideTrigger: !0,
      open: se,
      onOpenChange: gt,
      anchorRef: s === "morph" ? wt : Ct,
      items: Zt,
      groups: r,
      query: Fe,
      onSelect: ft,
      closeOnSelect: o === "single",
      selectedId: o === "single" && Re[0] !== void 0 ? _i(Re[0], t, i) : void 0,
      multiple: o === "multiple" ? {
        selectedIds: Re,
        mode: "live",
        onDraftChange: Mn,
        onToggle: It,
        onCommit: Tm,
        max: Z,
        disabledIds: be,
        indicator: Se,
        groupToken: Te
      } : void 0,
      openOnFocus: !1,
      autoFocus: !1,
      highlightOnOpen: o === "single",
      browseAll: r.length === 0,
      browseExpanded: r.length > 0 && (Ie ?? "open") === "open",
      expandableGroups: r.length > 0 && Ie === "accordion",
      groupExpandMode: "single",
      renderItem: Dr,
      editRecord: f ? (H) => {
        const U = ze.get(H.id);
        return U ? f(U) : void 0;
      } : void 0,
      onEditPendingChange: he,
      onEditExitTab: _e,
      emptyTitle: Vt ? "Searching…" : Ce,
      emptyHint: Vt ? "Fetching matching records." : z,
      theme: Ve,
      panelWidth: W,
      panelMinWidth: V,
      keepAllRows: ae,
      maxMenuHeight: oe,
      portalTarget: _
    }
  ), pt = s === "chip", Rn = s === "wrap", Pt = !pt && !Rn && B, tr = !se && !cn, rn = se ? Xe : cn, _n = {
    ref: je,
    /* Chip: the INPUT holds the committed keys (cast reads "1") while the
       overlay renders the resolved face ("1. GEORGE") — the old
       EntityDropdown's transparent-input contract. */
    value: se ? Xe : pt ? n.join(", ") : cn,
    disabled: k,
    readOnly: C,
    placeholder: "",
    onFocus: Pe,
    onClick: Pe,
    onChange: An,
    onBlur: In,
    onKeyDown: un,
    autoComplete: "off",
    spellCheck: !1,
    ...f ? { "aria-keyshortcuts": "Alt+Enter F2" } : {}
  }, oi = q(5, 7, M), no = q(9, 12, M), si = q(12, 14, M);
  if (s === "button") {
    const H = (We) => un(We), U = se ? Re : n, ge = dl(U, t, i, l, a), Be = !ge;
    return /* @__PURE__ */ I(
      "div",
      {
        ref: Ct,
        "data-picker-field": !0,
        className: `relative ${L}`,
        style: P,
        onMouseDown: (We) => We.stopPropagation(),
        onContextMenu: (We) => {
          We.preventDefault(), We.stopPropagation();
        },
        children: [
          c ? /* @__PURE__ */ p("span", { className: "pointer-events-none flex w-full min-w-0 items-center", children: c({ values: [...U], items: t, display: ge, open: se, toggle: Pe }) }) : /* @__PURE__ */ I(
            Tt,
            {
              ref: ot,
              variant: "outline",
              theme: Ve === "dark" ? "dark" : "light",
              disabled: k,
              onClick: x ? void 0 : () => se ? mt() : Pe(),
              onKeyDown: H,
              "data-state": se ? "open" : "closed",
              "aria-haspopup": "listbox",
              "aria-expanded": se,
              className: "w-full justify-between gap-2",
              children: [
                l === "chips" && U.length > 0 ? /* @__PURE__ */ p("span", { className: "flex min-w-0 flex-1 flex-wrap items-center gap-1 overflow-hidden", children: U.map((We) => /* @__PURE__ */ p(
                  "span",
                  {
                    className: "inline-flex items-center rounded border border-[color:var(--ui-border)] bg-[var(--ui-card-bg)] px-1.5 py-0.5 text-[10px] text-[color:var(--ui-text)]",
                    children: ve(We)
                  },
                  We
                )) }) : /* @__PURE__ */ p("span", { className: `min-w-0 flex-1 truncate text-left ${Be ? "italic text-[color:var(--ui-text-faint)]" : ""}`, children: ge || b }),
                /* @__PURE__ */ p(hn, { className: "h-3 w-3 shrink-0 text-[color:var(--ui-text-faint)]" })
              ]
            }
          ),
          $r
        ]
      }
    );
  }
  if (s === "morph")
    return /* @__PURE__ */ p(
      as,
      {
        expanded: se,
        collapsedWidth: pe,
        expandedWidth: A,
        rootRef: Ct,
        "data-picker-field": !0,
        className: L,
        style: P,
        trigger: c ? c({ values: [...n], items: t, display: cn, open: se, toggle: Pe }) : (
          /* The collapsed face IS the chip: one trigger recipe for both
             faces, so a morph picker matches every other value field. */
          /* @__PURE__ */ I(
            "button",
            {
              type: "button",
              disabled: k,
              tabIndex: se ? -1 : 0,
              onClick: Pe,
              className: "ui-press flex w-full cursor-pointer select-none items-center justify-between gap-2 rounded-[var(--ui-radius-btn)] border border-[color:var(--ui-border-strong)] bg-[var(--ui-panel-bg)] text-left outline-none transition-colors hover:border-[color:var(--ui-input-focus-border)] disabled:cursor-default disabled:opacity-50",
              style: { padding: `${oi}px ${no}px`, fontSize: si },
              children: [
                /* @__PURE__ */ p("span", { className: `min-w-0 flex-1 truncate ${tr ? "italic text-[color:var(--ui-text-muted)]" : ""}`, children: cn || b }),
                /* @__PURE__ */ p(hn, { className: "pointer-events-none h-3 w-3 shrink-0 text-[color:var(--ui-text-faint)]" })
              ]
            }
          )
        ),
        field: /* @__PURE__ */ I("div", { ref: wt, className: "relative h-full", children: [
          /* @__PURE__ */ p(
            "input",
            {
              ..._n,
              tabIndex: se ? 0 : -1,
              className: `${qr("sm")} h-full w-full`
            }
          ),
          $r
        ] })
      }
    );
  const wn = pt ? q(5, 7, M) : 0, Dn = pt ? q(9, 12, M) : 0;
  return x ? /* @__PURE__ */ p(
    "div",
    {
      ref: Ct,
      "data-picker-field": !0,
      className: `relative ${pt ? "flex w-full items-center gap-1.5 rounded border border-[color:var(--ui-border-strong)] bg-[var(--ui-panel-bg)] text-left" : Rn ? "min-h-[1lh] w-full pb-[1lh]" : "h-[1lh] w-full"} ${L}`,
      style: pt ? { padding: `${wn}px ${Dn}px`, fontSize: q(12, 14, M), ...P } : P,
      children: /* @__PURE__ */ p(
        "input",
        {
          readOnly: !0,
          tabIndex: -1,
          value: cn,
          className: pt ? "w-full min-w-0 bg-transparent outline-none" : "absolute inset-0 h-full w-full bg-transparent text-inherit outline-none",
          style: { color: "inherit", caretColor: "transparent" }
        }
      )
    }
  ) : /* @__PURE__ */ I(
    "div",
    {
      ref: Ct,
      "data-picker-field": !0,
      className: `relative ${pt ? "ui-press flex w-full items-center gap-1.5 rounded-[var(--ui-radius-btn)] border border-[color:var(--ui-border-strong)] bg-[var(--ui-panel-bg)] text-left outline-none focus-within:border-[color:var(--ui-input-focus-border)]" : Rn ? "min-h-[1lh] w-full pb-[1lh]" : Pt ? "w-max max-w-[400px] min-w-[72px]" : "h-[1lh] w-full"} ${L}`,
      style: pt ? { padding: `${wn}px ${Dn}px`, fontSize: si, ...P } : P,
      onMouseDown: (H) => H.stopPropagation(),
      onContextMenu: (H) => {
        H.preventDefault(), H.stopPropagation();
      },
      onAuxClick: Pe,
      children: [
        pt && c ? /* @__PURE__ */ p("span", { className: "pointer-events-none flex min-w-0 flex-1 items-center", children: c({ values: [...n], items: t, display: cn, open: se, toggle: Pe }) }) : l === "chips" && !se ? /* @__PURE__ */ I("span", { className: "flex min-w-0 flex-1 flex-wrap items-center gap-1", children: [
          n.map((H) => /* @__PURE__ */ p(
            "span",
            {
              className: "inline-flex items-center rounded border border-[color:var(--ui-border)] bg-[var(--ui-card-bg)] px-1.5 py-0.5 text-[10px] text-[color:var(--ui-text)]",
              children: ve(H)
            },
            H
          )),
          n.length === 0 && /* @__PURE__ */ p("span", { className: "italic text-[color:var(--ui-text-muted)]", children: b })
        ] }) : /* @__PURE__ */ p(
          "span",
          {
            className: `pointer-events-none text-left ${pt ? "min-w-0 flex-1 truncate" : Rn ? "block whitespace-pre-wrap break-words leading-relaxed" : "absolute inset-y-0 inset-x-0 flex items-center truncate whitespace-nowrap"} ${tr ? "italic text-[color:var(--ui-text-muted)]" : ""}`,
            children: rn || b
          }
        ),
        Rn ? /* @__PURE__ */ p(
          "textarea",
          {
            ..._n,
            rows: 1,
            className: "absolute inset-0 h-full w-full resize-none overflow-hidden whitespace-pre-wrap break-words bg-transparent text-transparent outline-none",
            style: { caretColor: "#2563eb", color: "transparent" }
          }
        ) : /* @__PURE__ */ p(
          "input",
          {
            ..._n,
            className: Pt ? "block w-full bg-transparent text-transparent outline-none" : "absolute inset-0 h-full w-full bg-transparent text-transparent outline-none",
            style: Pt ? { fieldSizing: "content", width: "auto", minWidth: 72, maxWidth: 400, caretColor: "#2563eb", color: "transparent" } : pt ? { caretColor: "#2563eb", color: "transparent", paddingLeft: Dn, paddingRight: Dn + 16 } : { caretColor: "#2563eb", color: "transparent" }
          }
        ),
        pt && /* @__PURE__ */ p(hn, { className: "pointer-events-none h-3 w-3 shrink-0 text-[color:var(--ui-text-faint)]" }),
        $r
      ]
    }
  );
}
const Ut = "all", Nr = "All columns", cs = 1, Em = "glide-column-view:v1";
function us(n) {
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
function Tr(n) {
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
function ji(n) {
  return {
    mode: n.mode,
    order: [...n.order],
    visible: n.visible ? [...n.visible] : null,
    frozen: [...n.frozen],
    ...n.widths ? { widths: { ...n.widths } } : {}
  };
}
function fl(n) {
  const e = us(n);
  if (!e.some((i) => i.defaultVisible === !1 && !i.locked))
    return { mode: "all", order: [], visible: null, frozen: [] };
  const r = e.filter((i) => i.locked || i.defaultVisible !== !1).map((i) => i.key);
  return r.length === 0 ? { mode: "all", order: [], visible: null, frozen: [] } : { mode: "custom", order: e.map((i) => i.key), visible: r, frozen: [] };
}
function ln(n, e, t) {
  const r = us(n), i = new Map(r.map((w) => [w.key, w])), o = r.map((w) => w.key), s = new Set(o), l = r.filter((w) => w.locked).map((w) => w.key), a = new Set(l), u = new Set(r.filter((w) => w.identity && !w.locked).map((w) => w.key)), c = e ?? (t == null ? void 0 : t.defaultLayout) ?? fl(r), d = (w, D, L, P, W) => {
    const V = o.filter((B) => !a.has(B)), ce = V.filter((B) => P.includes(B) && u.has(B)), ae = V.filter((B) => !ce.includes(B)), oe = [...l, ...ce, ...ae], _ = [...oe];
    return hl(
      r,
      i,
      l,
      u,
      _,
      oe,
      ce,
      { mode: w, order: [], visible: null, frozen: ce, ...W ? { widths: W } : {} }
    );
  };
  if (!c || c.mode !== "custom") {
    const w = Array.isArray(c == null ? void 0 : c.frozen) ? c.frozen.filter((L) => typeof L == "string") : [], D = Tr(c == null ? void 0 : c.widths);
    return d("all", [], null, w, D);
  }
  const f = Array.isArray(c.order) ? c.order.filter((w) => typeof w == "string") : [], h = Array.isArray(c.visible) ? c.visible.filter((w) => typeof w == "string") : [], m = Array.isArray(c.frozen) ? c.frozen.filter((w) => typeof w == "string") : [], y = Tr(c.widths), v = /* @__PURE__ */ new Set([...f, ...h]), b = [], x = /* @__PURE__ */ new Set();
  for (const w of f)
    s.has(w) && !x.has(w) && (b.push(w), x.add(w));
  for (const w of h)
    s.has(w) && !x.has(w) && (b.push(w), x.add(w));
  for (const w of o)
    x.has(w) || (b.push(w), x.add(w), v.has(w) || v.add(w));
  const C = /* @__PURE__ */ new Set();
  for (const w of h) s.has(w) && C.add(w);
  for (const w of l) C.add(w);
  if (C.size === 0)
    return ln(r, fl(r));
  const k = /* @__PURE__ */ new Set();
  for (const w of m)
    u.has(w) && C.has(w) && k.add(w);
  const T = Mm(b, l, C, k, u), E = T.filter((w) => C.has(w)), O = T.filter((w) => k.has(w) && C.has(w) && !a.has(w)), F = T;
  return hl(
    r,
    i,
    l,
    u,
    E,
    F,
    O,
    {
      mode: "custom",
      order: F,
      visible: E,
      frozen: O,
      ...y ? { widths: y } : {}
    }
  );
}
function Mm(n, e, t, r, i) {
  const o = e.filter((d) => t.has(d)), s = new Set(o), l = n.filter((d) => r.has(d) && i.has(d) && t.has(d) && !s.has(d)), a = new Set(l);
  for (const d of r)
    i.has(d) && t.has(d) && !s.has(d) && !a.has(d) && (l.push(d), a.add(d));
  const u = /* @__PURE__ */ new Set([...o, ...l]), c = n.filter((d) => !u.has(d));
  return [...o, ...l, ...c];
}
function hl(n, e, t, r, i, o, s, l) {
  const a = new Set(i), u = new Set(s), c = new Set(t), d = o.map((b, x) => {
    const C = e.get(b);
    return C ? {
      spec: C,
      visible: a.has(b),
      frozen: u.has(b) && !c.has(b),
      orderIndex: x
    } : null;
  }).filter((b) => b != null), f = d.filter((b) => b.visible), h = d.filter((b) => !b.visible), m = t.filter((b) => a.has(b)), y = s.filter((b) => a.has(b)), v = [...m, ...y];
  return {
    specs: n,
    ordered: d,
    visible: f,
    visibleKeys: f.map((b) => b.spec.key),
    hidden: h,
    hiddenKeys: h.map((b) => b.spec.key),
    hiddenCount: h.length,
    lockedKeys: m,
    frozenKeys: y,
    pinnedKeys: v,
    pinnedCount: v.length,
    layout: l
  };
}
function Gg(n, e) {
  const t = Tr(e);
  return {
    mode: "custom",
    order: n.layout.mode === "custom" && n.layout.order.length > 0 ? [...n.layout.order] : n.ordered.map((r) => r.spec.key),
    visible: [...n.visibleKeys],
    frozen: [...n.frozenKeys],
    ...t ? { widths: t } : {}
  };
}
function ri(n, e, t, r, i) {
  return ln(n, {
    mode: "custom",
    order: e,
    visible: t,
    frozen: r,
    ...i ? { widths: i } : {}
  }).layout;
}
function ii(n) {
  return n.layout.mode === "custom" && n.layout.order.length > 0 ? [...n.layout.order] : n.ordered.map((e) => e.spec.key);
}
function Xg(n, e, t, r) {
  const i = ln(e, n), o = i.ordered.find((c) => c.spec.key === t);
  if (!o) return i.layout;
  if (o.spec.locked && r !== !0) return n ?? i.layout;
  const s = r ?? !o.visible;
  if (s === o.visible || !s && i.visibleKeys.length <= 1) return n ?? i.layout;
  const l = new Set(i.visibleKeys);
  s ? l.add(t) : l.delete(t);
  const a = ii(i), u = a.filter((c) => l.has(c));
  return ri(e, a, u, i.frozenKeys, n == null ? void 0 : n.widths);
}
function Zg(n, e, t) {
  const r = ln(e, n), i = new Set(t), o = new Set(r.visibleKeys);
  let s = !1;
  for (const u of r.ordered)
    u.spec.locked || !u.visible && i.has(u.spec.key) && (o.add(u.spec.key), s = !0);
  if (!s) return n ?? r.layout;
  const l = ii(r), a = l.filter((u) => o.has(u));
  return ri(e, l, a, r.frozenKeys, n == null ? void 0 : n.widths);
}
function Am(n, e) {
  const t = ln(e, n);
  return ln(e, {
    mode: "all",
    order: [],
    visible: null,
    frozen: [...t.frozenKeys],
    ...n != null && n.widths ? { widths: n.widths } : {}
  }).layout;
}
function Im(n) {
  const e = new Set(n.lockedKeys), t = new Set(n.frozenKeys), r = [], i = [], o = [];
  for (const l of n.ordered) {
    const a = l.spec.key;
    e.has(a) ? r.push(l) : t.has(a) ? i.push(l) : o.push(l);
  }
  const s = [];
  return r.length > 0 && s.push({ zone: "locked", label: "Always", columns: r }), i.length > 0 && s.push({ zone: "frozen", label: "Frozen", columns: i }), o.length > 0 && s.push({ zone: "rest", label: "Columns", columns: o }), s;
}
function Xr(n, e) {
  return n.ordered.find((r) => r.spec.key === e) ? n.lockedKeys.includes(e) ? "locked" : n.frozenKeys.includes(e) ? "frozen" : "rest" : null;
}
function Er(n, e) {
  const t = Xr(n, e);
  if (!t) return [];
  if (t === "locked") return [...n.lockedKeys];
  const r = new Set(n.lockedKeys), i = new Set(n.frozenKeys), o = ii(n);
  return t === "frozen" ? o.filter((s) => i.has(s)) : o.filter((s) => !r.has(s) && !i.has(s));
}
function Rm(n, e, t) {
  if (!e || !t || e === t) return -1;
  const r = Xr(n, e), i = Xr(n, t);
  if (!r || r !== i || r === "locked") return -1;
  const o = Er(n, e), s = o.indexOf(e), l = o.indexOf(t);
  return s < 0 || l < 0 || s === l ? -1 : l;
}
function Dm(n, e, t) {
  const r = Er(n, e), i = r.indexOf(e);
  return i < 0 || t < 0 || t >= r.length || i === t ? 0 : t > i ? 1 : -1;
}
function $m(n, e, t, r) {
  const i = ln(e, n);
  if (!t || !r || t === r) return n ?? i.layout;
  const o = Xr(i, t), s = Xr(i, r);
  if (!o || o !== s || o === "locked") return n ?? i.layout;
  const l = Er(i, t), a = l.indexOf(t), u = l.indexOf(r);
  if (a < 0 || u < 0 || a === u) return n ?? i.layout;
  const c = [...l];
  c.splice(a, 1), c.splice(u, 0, t);
  const d = new Set(i.lockedKeys), f = new Set(i.frozenKeys);
  let h = 0;
  const m = ii(i).map((b) => (o === "frozen" ? f.has(b) : !d.has(b) && !f.has(b)) ? c[h++] : b), y = new Set(i.visibleKeys), v = m.filter((b) => y.has(b));
  return ri(e, m, v, i.frozenKeys, n == null ? void 0 : n.widths);
}
function Qg(n, e, t, r) {
  const i = ln(e, n), o = i.ordered.find((u) => u.spec.key === t);
  if (!o || o.spec.locked) return n ?? i.layout;
  const s = Er(i, t), l = s.indexOf(t), a = l + r;
  return l < 0 || a < 0 || a >= s.length ? n ?? i.layout : $m(n, e, t, s[a]);
}
function ey(n, e, t, r) {
  const i = ln(e, n), o = i.ordered.find((a) => a.spec.key === t);
  if (!o || !o.spec.identity || o.spec.locked || !o.visible || o.frozen === r) return n ?? i.layout;
  const s = new Set(i.frozenKeys);
  r ? s.add(t) : s.delete(t);
  const l = ii(i);
  return ri(e, l, i.visibleKeys, [...s], n == null ? void 0 : n.widths);
}
function ty(n, e) {
  const t = ln(e, n), r = us(e).map((s) => s.key), i = new Set(t.visibleKeys), o = r.filter((s) => i.has(s));
  return ri(e, r, o, t.frozenKeys, n == null ? void 0 : n.widths);
}
function Lm() {
  return {
    id: Ut,
    name: Nr,
    builtin: !0,
    layout: { mode: "all", order: [], visible: null, frozen: [] }
  };
}
function Pm(n) {
  return [Lm(), ...n.presets.map((e) => ({ ...e, layout: ji(e.layout) }))];
}
function zm(n) {
  return Pm({ presets: [...n] });
}
let pl = 0;
function Om(n) {
  const e = new Set(n.presets.map((r) => r.id));
  let t;
  do
    pl += 1, t = `preset-${Date.now().toString(36)}-${pl.toString(36)}`;
  while (e.has(t));
  return t;
}
function Fm(n, e, t = {}) {
  const r = n.trim();
  if (!r) return "Enter a preset name.";
  const i = r.toLowerCase();
  if (i === Nr.toLowerCase())
    return `“${Nr}” is reserved for the built-in view.`;
  if (!t.allowExistingUpdate) {
    const o = e.find((s) => s.id !== t.excludeId && s.name.trim().toLowerCase() === i);
    if (o) return `A preset named “${o.name}” already exists.`;
  }
  return null;
}
function ny(n, e, t, r) {
  const i = e.trim();
  if (!i || i.toLowerCase() === Nr.toLowerCase())
    return { store: n, preset: null };
  const o = i.toLowerCase(), s = n.presets.find((c) => c.name.trim().toLowerCase() === o), a = {
    id: (s == null ? void 0 : s.id) ?? (r && r !== Ut && !n.presets.some((c) => c.id === r) ? r : Om(n)),
    name: i,
    layout: ji(t)
  }, u = s ? n.presets.map((c) => c.id === s.id ? a : c) : [...n.presets, a];
  return { store: { ...n, presets: u }, preset: a };
}
function ry(n, e, t) {
  const r = t.trim();
  if (!r || e === Ut || r.toLowerCase() === Nr.toLowerCase()) return n;
  const i = n.presets.find((s) => s.id === e);
  if (!i) return n;
  const o = r.toLowerCase();
  return n.presets.some((s) => s.id !== e && s.name.trim().toLowerCase() === o) || i.name === r ? n : { ...n, presets: n.presets.map((s) => s.id === e ? { ...s, name: r } : s) };
}
function iy(n, e) {
  return e === Ut || !n.presets.some((t) => t.id === e) ? n : {
    ...n,
    presets: n.presets.filter((t) => t.id !== e),
    activePresetId: n.activePresetId === e ? null : n.activePresetId
  };
}
function oy(n, e, t) {
  if (e === Ut) {
    const o = Am(n.layout, t);
    return { ...n, layout: ml(o), activePresetId: Ut };
  }
  const r = n.presets.find((o) => o.id === e);
  if (!r) return n;
  const i = ln(t, r.layout).layout;
  return { ...n, layout: ml(i), activePresetId: e };
}
function ml(n) {
  const { widths: e, ...t } = n;
  return t;
}
function Bm(n) {
  if (!n || n.builtin) return;
  const e = Tr(n.layout.widths);
  return e ? { ...e } : void 0;
}
function Hm(n, e) {
  if (!n && !e) return !0;
  if (!n || !e) return !1;
  const t = Object.keys(n), r = Object.keys(e);
  if (t.length !== r.length) return !1;
  for (const i of t) if (n[i] !== e[i]) return !1;
  return !0;
}
function gl(n) {
  return JSON.stringify({
    mode: n.mode,
    order: n.mode === "all" ? [] : n.order,
    visible: n.mode === "all" ? null : n.visible,
    frozen: n.frozen
  });
}
function sy(n, e, t, r) {
  const i = n.layout;
  if (i.mode === "all") return Ut;
  const o = gl(i), s = Tr(r);
  for (const l of e) {
    if (l.builtin || l.id === Ut) continue;
    const a = ln(t, l.layout).layout;
    if (a.mode === "custom" && gl(a) === o && Hm(Bm(l), s))
      return l.id;
  }
  return null;
}
function Km(n, e) {
  const t = e.trim().toLowerCase();
  return t ? n.filter((r) => `${r.label} ${r.group ?? ""} ${r.key} ${r.description ?? ""}`.toLowerCase().includes(t)) : [...n];
}
function ly(n) {
  var r;
  const e = [], t = /* @__PURE__ */ new Map();
  for (const i of n) {
    const o = ((r = i.group) == null ? void 0 : r.trim()) || "Columns";
    let s = t.get(o);
    s || (s = { group: o, columns: [] }, t.set(o, s), e.push(s)), s.columns.push(i);
  }
  return e;
}
const Do = () => ({
  version: cs,
  layout: null,
  activePresetId: null,
  presets: []
});
function ay() {
  return Do();
}
function yl(n) {
  if (!n || typeof n != "object" || Array.isArray(n)) return null;
  const e = n, t = e.mode === "all" || e.mode === "custom" ? e.mode : null;
  if (!t) return null;
  const r = (a) => Array.isArray(a) ? a.filter((u) => typeof u == "string" && u.length > 0) : [], i = t === "all" ? [] : r(e.order), o = t === "all" ? null : r(e.visible), s = r(e.frozen), l = Tr(e.widths);
  return t === "custom" && !Array.isArray(e.visible) ? null : {
    mode: t,
    order: i,
    visible: o,
    frozen: s,
    ...l ? { widths: l } : {}
  };
}
function cy(n) {
  let e = n;
  if (typeof n == "string")
    try {
      e = JSON.parse(n);
    } catch {
      return Do();
    }
  if (!e || typeof e != "object" || Array.isArray(e)) return Do();
  const t = e, r = yl(t.layout), i = [], o = /* @__PURE__ */ new Set([Ut]);
  if (Array.isArray(t.presets))
    for (const a of t.presets) {
      if (!a || typeof a != "object") continue;
      const u = a;
      if (typeof u.id != "string" || !u.id || o.has(u.id) || typeof u.name != "string" || !u.name.trim() || u.name.trim().toLowerCase() === Nr.toLowerCase()) continue;
      const c = yl(u.layout);
      c && (o.add(u.id), i.push({ id: u.id, name: u.name.trim(), layout: c }));
    }
  const s = t.activePresetId, l = typeof s == "string" && (s === Ut || i.some((a) => a.id === s)) ? s : null;
  return { version: cs, layout: r, activePresetId: l, presets: i };
}
function uy(n) {
  const e = {
    version: cs,
    layout: n.layout ? ji(n.layout) : null,
    activePresetId: n.activePresetId ?? null,
    presets: n.presets.map((t) => ({ id: t.id, name: t.name, layout: ji(t.layout) }))
  };
  return JSON.stringify(e);
}
function dy(n) {
  var o, s;
  const e = (l) => encodeURIComponent(l || ""), t = e(((o = n.userId) == null ? void 0 : o.trim()) || "local"), r = e(((s = n.projectId) == null ? void 0 : s.trim()) || "none"), i = e(n.gridKey.trim());
  return `${Em}:${t}:${r}:${i}`;
}
function fy(n, e, t) {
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
function _m({
  model: n,
  query: e,
  onQueryChange: t
}) {
  const { resolved: r, moveColumn: i, reorderColumn: o } = n, s = S(null), l = Ue(() => new Set(r.lockedKeys), [r.lockedKeys]), a = Ue(() => new Set(r.frozenKeys), [r.frozenKeys]), u = r.visibleKeys.length, c = r.hiddenCount, d = Ue(() => Im(r), [r]), f = Ue(() => {
    if (!e.trim()) return d;
    const w = new Set(
      Km(r.ordered.map((D) => D.spec), e).map((D) => D.key)
    );
    return d.map((D) => ({ ...D, columns: D.columns.filter((L) => w.has(L.spec.key)) })).filter((D) => D.columns.length > 0);
  }, [d, r.ordered, e]), h = Q((F, w) => {
    if (l.has(F)) return !1;
    const D = Er(r, F), L = D.indexOf(F), P = L + w;
    return L >= 0 && P >= 0 && P < D.length;
  }, [l, r]), m = S(/* @__PURE__ */ new Map()), y = S(/* @__PURE__ */ new Map()), v = Q((F) => m.current.get(F) ?? null, []), [b, x] = ie(null), C = Q((F, w) => {
    if (o) {
      o(F, w);
      return;
    }
    const D = Rm(r, F, w);
    D < 0 || x({ key: F, targetIndex: D, lastLayout: null, lastIndex: null });
  }, [o, r]);
  le(() => {
    if (!b || b.lastLayout === r.layout) return;
    const w = Er(r, b.key).indexOf(b.key);
    if (w < 0) {
      x(null);
      return;
    }
    if (b.lastIndex !== null && w === b.lastIndex) {
      x(null);
      return;
    }
    const D = Dm(r, b.key, b.targetIndex);
    if (D === 0) {
      x(null);
      return;
    }
    x({ ...b, lastLayout: r.layout, lastIndex: w }), i(b.key, D);
  }, [b, r, i]);
  const [k, T] = ie(null);
  le(() => {
    if (!k) return;
    const F = y.current.get(k);
    if (!F) {
      T(null);
      return;
    }
    F.focus({ preventScroll: !0 }), T(null);
  }, [k, r.visibleKeys]);
  const E = Ue(() => f.flatMap(
    (F) => F.columns.map((w) => ({
      key: w.spec.key,
      zone: F.zone,
      draggable: !l.has(w.spec.key)
    }))
  ), [f, l]), O = fm({
    rows: E,
    rowElement: v,
    onReorder: C
  });
  return /* @__PURE__ */ I("div", { className: "space-y-3", "data-glide-column-panel": !0, children: [
    /* @__PURE__ */ I("div", { className: "flex flex-wrap items-center gap-2", children: [
      /* @__PURE__ */ I("div", { className: "relative min-w-[180px] flex-1", children: [
        /* @__PURE__ */ p(_r, { className: "pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[color:var(--ui-text-faint)]", "aria-hidden": !0 }),
        /* @__PURE__ */ p(
          "input",
          {
            ref: s,
            type: "text",
            inputMode: "search",
            value: e,
            onChange: (F) => t(F.target.value),
            placeholder: "Search columns, groups…",
            "aria-label": "Search columns",
            className: `w-full pl-8 pr-8 ${qr("sm")}`,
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
              var F;
              t(""), (F = s.current) == null || F.focus();
            },
            className: "absolute right-2 top-1/2 -translate-y-1/2 rounded p-0.5 text-[color:var(--ui-text-faint)] hover:text-[color:var(--ui-text-strong)] cursor-pointer",
            children: /* @__PURE__ */ p(Qn, { className: "w-3.5 h-3.5", "aria-hidden": !0 })
          }
        )
      ] }),
      /* @__PURE__ */ I("div", { className: "flex flex-wrap items-center gap-1", "data-glide-reset-actions": !0, children: [
        /* @__PURE__ */ p(
          Tt,
          {
            variant: "subtle",
            size: "minimal",
            onClick: () => n.showAll(),
            disabled: c === 0 && r.layout.mode === "all",
            icon: /* @__PURE__ */ p(wi, { className: "w-3.5 h-3.5 shrink-0", "aria-hidden": !0 }),
            children: "Show all columns"
          }
        ),
        /* @__PURE__ */ p(
          Tt,
          {
            variant: "subtle",
            size: "minimal",
            onClick: () => n.resetOrder(),
            icon: /* @__PURE__ */ p(jr, { className: "w-3.5 h-3.5 shrink-0", "aria-hidden": !0 }),
            children: "Reset order"
          }
        ),
        n.canResetWidths && /* @__PURE__ */ p(
          Tt,
          {
            variant: "subtle",
            size: "minimal",
            onClick: () => n.resetWidths(),
            icon: /* @__PURE__ */ p(jr, { className: "w-3.5 h-3.5 shrink-0", "aria-hidden": !0 }),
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
        children: f.length === 0 ? /* @__PURE__ */ p("p", { className: "px-3 py-6 text-center text-xs text-[color:var(--ui-text-muted)]", "data-glide-column-search-empty": !0, children: e.trim() ? `No columns match “${e.trim()}”.` : "No columns." }) : f.map((F) => /* @__PURE__ */ I(at.Fragment, { children: [
          /* @__PURE__ */ p(
            "div",
            {
              "data-glide-zone": F.zone,
              className: "bg-[var(--ui-card-band)] px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-[color:var(--ui-text-faint)]",
              children: F.label
            }
          ),
          F.columns.map((w) => {
            const D = w.spec.key, L = w.spec.label, P = w.visible, W = l.has(D), V = a.has(D), ce = P && u <= 1, ae = O.draggingKey === D;
            return /* @__PURE__ */ I(
              "div",
              {
                ref: (oe) => {
                  oe ? m.current.set(D, oe) : m.current.delete(D);
                },
                "data-glide-order-row": D,
                "data-glide-column-row": D,
                "data-column-zone": F.zone,
                "data-column-visible": P ? "true" : "false",
                "data-dragging": ae ? "true" : void 0,
                "data-drop-target": O.draggingKey && O.overKey === D ? "true" : void 0,
                style: O.rowStyle(D),
                className: `flex items-center gap-2 px-2.5 py-1.5 text-xs hover:bg-[var(--ui-item-hover-bg)] ${ae ? "z-30 opacity-80 shadow-lg bg-[var(--ui-card-bg)]" : P ? "" : "opacity-60"}`,
                children: [
                  W ? /* @__PURE__ */ p("span", { className: "w-6 shrink-0", "aria-hidden": !0 }) : /* @__PURE__ */ p(
                    cm,
                    {
                      ref: (oe) => {
                        oe ? y.current.set(D, oe) : y.current.delete(D);
                      },
                      label: L,
                      ...O.gripProps(D),
                      onKeyDown: (oe) => {
                        if (oe.key !== "ArrowUp" && oe.key !== "ArrowDown") return;
                        oe.preventDefault(), oe.stopPropagation();
                        const _ = oe.key === "ArrowUp" ? -1 : 1;
                        h(D, _) && (i(D, _), T(D));
                      }
                    }
                  ),
                  W ? /* @__PURE__ */ I("span", { className: "flex min-w-0 flex-1 items-center gap-1.5 font-medium text-[color:var(--ui-text-strong)]", children: [
                    /* @__PURE__ */ p("span", { className: "truncate", title: L, children: L }),
                    w.spec.group && /* @__PURE__ */ p("span", { className: "shrink-0 text-[10px] font-normal text-[color:var(--ui-text-faint)]", children: w.spec.group })
                  ] }) : /* @__PURE__ */ p(
                    Ul,
                    {
                      variant: "plain",
                      checked: P,
                      disabled: ce,
                      onChange: (oe) => n.toggleColumn(D, oe),
                      label: /* @__PURE__ */ I("span", { className: "flex min-w-0 items-center gap-1.5", children: [
                        /* @__PURE__ */ p("span", { className: `truncate ${P ? "text-[color:var(--ui-text-strong)]" : "text-[color:var(--ui-text-muted)]"}`, title: L, children: L }),
                        w.spec.group && /* @__PURE__ */ p("span", { className: "shrink-0 text-[10px] font-normal text-[color:var(--ui-text-faint)]", children: w.spec.group }),
                        !P && /* @__PURE__ */ p("span", { className: "shrink-0 rounded border border-[color:var(--ui-border)] px-1 py-0.5 text-[9px] uppercase tracking-wide text-[color:var(--ui-text-faint)]", children: "Hidden" })
                      ] }),
                      labelClassName: "min-w-0 flex-1 text-left",
                      className: "min-w-0 flex-1"
                    }
                  ),
                  W ? /* @__PURE__ */ I("span", { className: "inline-flex shrink-0 items-center gap-1 text-[10px] text-[color:var(--ui-text-faint)]", children: [
                    /* @__PURE__ */ p(jc, { className: "w-3 h-3", "aria-hidden": !0 }),
                    " Pinned"
                  ] }) : w.spec.identity && /* @__PURE__ */ p(
                    Tt,
                    {
                      variant: "subtle",
                      size: "minimal",
                      iconOnly: !0,
                      active: V,
                      disabled: !P,
                      onClick: () => n.setFrozen(D, !V),
                      "aria-label": V ? `Unfreeze ${L}` : `Freeze ${L}`,
                      title: V ? `Unfreeze ${L}` : `Freeze ${L}`,
                      children: V ? /* @__PURE__ */ p(Wc, { className: "w-3.5 h-3.5", "aria-hidden": !0 }) : /* @__PURE__ */ p(qc, { className: "w-3.5 h-3.5", "aria-hidden": !0 })
                    }
                  )
                ]
              },
              D
            );
          })
        ] }, F.zone))
      }
    )
  ] });
}
function Nc(n) {
  const e = zm(n.presets), t = n.resolved.layout;
  let r = n.activePresetId ?? null;
  r === Ut && t.mode !== "all" && (r = null), r === null && t.mode === "all" && (r = Ut);
  const i = r ? e.find((o) => o.id === r) ?? null : null;
  return i ? { presets: e, activeId: i.id, label: i.name } : { presets: e, activeId: null, label: "Custom" };
}
function jm(n, e, t) {
  const r = n.trim(), i = r.toLowerCase(), o = e.find((s) => s.builtin && s.name.trim().toLowerCase() === i);
  return o && o.id !== Ut ? `“${o.name}” is reserved for the built-in view.` : Fm(r, e, { excludeId: t });
}
function Wm({ open: n, onClose: e, model: t, theme: r }) {
  const i = Wt(), o = r ?? (i == null ? void 0 : i.mode) ?? "dark", { specs: s, resolved: l, presets: a, activePresetId: u, canResetWidths: c } = t, [d, f] = ie(""), [h, m] = ie(!1), y = S(null), v = S(0), b = Ue(
    () => Nc(t),
    [t.resolved, t.presets, t.activePresetId]
  ), x = l.hiddenCount, C = l.visibleKeys.length, k = Ue(
    () => b.presets.map((P) => ({
      id: P.id,
      name: P.name,
      builtin: !!P.builtin
    })),
    [b.presets]
  );
  le(() => {
    n && (f(""), m(!1), y.current = null);
  }, [n]);
  const T = Q((P) => {
    m(P), P || (y.current = null);
  }, []), E = Q((P) => {
    t.applyPreset(P);
  }, [t]), O = Q(() => {
    v.current += 1;
    const P = `draft-view-${Date.now().toString(36)}-${v.current}`;
    return y.current = P, P;
  }, []), F = Q((P, W) => {
    const V = b.presets.find((oe) => oe.id === P);
    if (V && (V.builtin || V.id === Ut))
      return "Built-in views cannot be renamed.";
    const ce = P === y.current && !V, ae = jm(W, b.presets, ce ? null : P);
    if (ae) return ae;
    ce ? (y.current = null, t.savePreset(W.trim())) : t.renamePreset(P, W.trim());
  }, [b.presets, t]), w = Q((P) => {
    const W = b.presets.find((V) => V.id === P);
    !W || W.builtin || P === Ut || t.deletePreset(P);
  }, [b.presets, t]), D = /* @__PURE__ */ I(dd, { children: [
    /* @__PURE__ */ p(
      "span",
      {
        className: "mr-auto text-[11px] text-[color:var(--ui-text-muted)]",
        "data-glide-hidden-count": x,
        children: x > 0 ? `${x} hidden · ${C} of ${s.length} columns shown` : `${s.length} column${s.length === 1 ? "" : "s"} shown`
      }
    ),
    /* @__PURE__ */ p(Pr, { variant: "hero", onClick: e, children: "Done" })
  ] }), L = /* @__PURE__ */ I(
    Tt,
    {
      variant: "subtle",
      size: "minimal",
      theme: o,
      "data-glide-current-view-trigger": !0,
      "data-glide-current-view": b.activeId ?? "custom",
      "aria-label": `Current view: ${b.label}`,
      title: "Column views",
      children: [
        /* @__PURE__ */ p("span", { className: "max-w-[220px] truncate", children: b.label }),
        /* @__PURE__ */ p(hn, { className: "w-3 h-3 shrink-0 text-[color:var(--ui-text-faint)]", "aria-hidden": !0 })
      ]
    }
  );
  return /* @__PURE__ */ p(
    ia,
    {
      open: n,
      onClose: e,
      title: "Columns",
      icon: /* @__PURE__ */ p(Sl, { className: "w-4 h-4" }),
      width: "max-w-[640px]",
      theme: r,
      footer: D,
      children: /* @__PURE__ */ I("div", { className: "p-4 sm:p-5 space-y-3", "data-glide-column-manager": !0, children: [
        /* @__PURE__ */ I("div", { className: "flex flex-wrap items-center gap-2", "data-glide-manager-view": !0, children: [
          /* @__PURE__ */ p("span", { className: "text-xs font-medium text-[color:var(--ui-text-muted)]", children: "View" }),
          /* @__PURE__ */ p(
            cd,
            {
              open: h,
              onClose: T,
              items: k,
              activeId: b.activeId ?? "",
              onSelect: E,
              onRename: F,
              onDelete: w,
              onCreate: O,
              closeOnSelect: !0,
              theme: o,
              label: "view",
              header: "Column views",
              itemLabel: "view",
              trigger: L
            }
          )
        ] }),
        /* @__PURE__ */ p(
          _m,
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
function bl() {
  const n = ei(jo());
  return /* @__PURE__ */ p(rt.Separator, { className: n.separator });
}
function hy({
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
  const c = Wt(), d = i ?? ((c == null ? void 0 : c.mode) === "dark" ? "dark" : "light"), f = d === "dark" ? "dark" : "light", [h, m] = ie(!1), [y, v] = ie(!1), b = S(null), { resolved: x, canResetWidths: C } = n, k = x.hiddenCount, T = Ue(
    () => Nc(n),
    [n.resolved, n.presets, n.activePresetId]
  ), E = T.presets, O = T.activeId, F = k > 0 ? /* @__PURE__ */ p(
    "span",
    {
      "data-glide-hidden-count": !0,
      className: "ml-1 inline-flex min-w-4 items-center justify-center rounded-full bg-[var(--ui-item-active-bg)] px-1 text-[10px] font-semibold tabular-nums text-[color:var(--ui-text-strong)]",
      children: k
    }
  ) : null, w = k > 0 ? `${a} — ${k} hidden` : a, D = Q(() => {
    m(!1), v(!0);
  }, []), L = Q(() => {
    var V;
    const W = (V = b.current) == null ? void 0 : V.querySelector('button, [role="button"]');
    W == null || W.focus(), D();
  }, [D]), P = t ? /* @__PURE__ */ I(
    Tt,
    {
      theme: f,
      variant: "subtle",
      title: w,
      "aria-label": w,
      icon: /* @__PURE__ */ p(wi, { className: "w-3.5 h-3.5 shrink-0" }),
      collapse: k === 0,
      revealOnHover: k === 0,
      ...s ? { "data-presence-anchor": s } : {},
      children: [
        "View",
        F,
        /* @__PURE__ */ p(hn, { className: "w-3 h-3 shrink-0 text-[color:var(--ui-text-faint)]" })
      ]
    }
  ) : /* @__PURE__ */ I(
    Tt,
    {
      theme: f,
      variant: "subtle",
      size: "minimal",
      title: w,
      "aria-label": w,
      icon: /* @__PURE__ */ p(wi, { className: "w-3.5 h-3.5 shrink-0" }),
      ...s ? { "data-presence-anchor": s } : {},
      children: [
        "View",
        F,
        /* @__PURE__ */ p(hn, { className: "w-3 h-3 shrink-0 text-[color:var(--ui-text-faint)]" })
      ]
    }
  );
  return /* @__PURE__ */ I("span", { ref: b, className: `inline-flex ${l}`, "data-glide-view-menu": r ? "compact" : void 0, "data-testid": u, children: [
    /* @__PURE__ */ I(
      ni,
      {
        open: h,
        onOpenChange: m,
        width: "w-64",
        theme: d,
        align: o,
        trigger: P,
        children: [
          /* @__PURE__ */ p(
            fr,
            {
              onClick: L,
              icon: /* @__PURE__ */ p(Sl, { className: "w-3.5 h-3.5 shrink-0" }),
              trailing: k > 0 ? /* @__PURE__ */ I("span", { "data-glide-hidden-count": !0, className: "text-[10px] tabular-nums text-[color:var(--ui-text-faint)]", children: [
                k,
                " hidden"
              ] }) : void 0,
              children: "Manage columns…"
            }
          ),
          /* @__PURE__ */ p(
            fr,
            {
              onClick: () => {
                n.showAll(), m(!1);
              },
              disabled: k === 0 && x.layout.mode === "all",
              icon: /* @__PURE__ */ p(wi, { className: "w-3.5 h-3.5 shrink-0" }),
              children: "Show all columns"
            }
          ),
          /* @__PURE__ */ p(
            fr,
            {
              onClick: () => {
                n.resetOrder(), C && n.resetWidths(), m(!1);
              },
              icon: /* @__PURE__ */ p(jr, { className: "w-3.5 h-3.5 shrink-0" }),
              children: C ? "Reset order & widths" : "Reset order"
            }
          ),
          /* @__PURE__ */ p(bl, {}),
          /* @__PURE__ */ p(na, { id: "glide-column-views", label: "Column views", width: "w-64", children: E.map((W) => {
            const V = O === W.id;
            return /* @__PURE__ */ p(
              fr,
              {
                selected: V,
                onClick: () => {
                  n.applyPreset(W.id), m(!1);
                },
                trailing: V ? /* @__PURE__ */ p(Mr, { className: "w-3.5 h-3.5 shrink-0" }) : void 0,
                children: W.name
              },
              W.id
            );
          }) }),
          e ? /* @__PURE__ */ I(bt, { children: [
            /* @__PURE__ */ p(bl, {}),
            e
          ] }) : null
        ]
      }
    ),
    /* @__PURE__ */ p(
      Wm,
      {
        open: y,
        onClose: () => v(!1),
        model: n,
        theme: f
      }
    )
  ] });
}
export {
  Ut as ALL_COLUMNS_PRESET_ID,
  Nr as ALL_COLUMNS_PRESET_NAME,
  Tt as Button,
  Yg as CardSection,
  Ko as CheckMark,
  Ul as Checkbox,
  Ag as Checklist,
  Hg as ChromeHeader,
  Bg as ContentRow,
  bg as ContextMenu,
  xg as ContextMenuDivider,
  vg as ContextMenuItem,
  wg as ContextMenuSub,
  xc as DRAG_ACTIVATION_DISTANCE,
  Du as DROPDOWN_MAX_HEIGHT,
  Mg as DatePicker,
  Sg as DialogProvider,
  cm as DragGrip,
  fr as DropdownItem,
  ni as DropdownMenu,
  na as DropdownSubmenu,
  _o as DropdownThemeContext,
  tm as FONTS,
  Rg as FloatingChrome,
  Eg as FloatingToggle,
  rm as FontMenu,
  qg as FormatToolbar,
  Em as GLIDE_COLUMN_STORE_PREFIX,
  cs as GLIDE_COLUMN_STORE_VERSION,
  Wm as GlideColumnManagerDialog,
  hy as GlideViewMenu,
  qe as IS_COARSE,
  Eu as IS_TOUCH_CAPABLE,
  cd as ItemManagerDropdown,
  Ng as LongPressMenuProvider,
  Bn as MORPH_EASE,
  Ft as MORPH_MS,
  zo as MORPH_OPACITY_MS,
  ti as MenuHighlightContext,
  Ql as MenuSearchContext,
  ia as Modal,
  dd as ModalFooter,
  Pr as ModalFooterButton,
  Ug as MorphActionField,
  pm as MorphSearchField,
  Yl as NO_SELECTION_IDS,
  Vg as NumberInput,
  Jg as PickerField,
  ag as PopoutWindowContext,
  Wg as RICH_TEXT_STATE_IDLE,
  Ig as RadioList,
  em as RichTextEditor,
  sm as SCRUB_PX_PER_STEP,
  xm as SearchMenu,
  Fg as SectionHeader,
  Og as Seg,
  Di as SelectionCheck,
  Vl as SelectionContext,
  Gl as SelectionFooter,
  Kg as StructureControls,
  Vo as SubmenuContext,
  yg as TAB_PILL,
  Od as TB_BTN,
  hi as TB_BTN_ICON,
  Fd as TB_DANGER,
  ca as TB_DIVIDER,
  Bd as TB_INPUT,
  zg as TB_NUM,
  Kd as TB_PICKER,
  Dg as TB_ROW_LABEL,
  Hd as TB_SEG,
  $g as TB_TOGGLE,
  Pg as TB_TOGGLE_OFF,
  Lg as TB_TOGGLE_ON,
  Jl as TabFace,
  mg as ThemeProvider,
  gg as ThemeScope,
  Vp as Token,
  qp as TokenChipView,
  pi as ToolButton,
  cr as Tooltip,
  Oo as ZOOM_FROM,
  sy as activeGlideColumnPresetId,
  oy as applyGlideColumnPreset,
  bm as buildSearchMenuRows,
  Lm as builtInAllColumnsPreset,
  Fu as buttonCloudOf,
  bo as canEditRecordItem,
  ls as clampNumber,
  Ru as cloneOverlayClose,
  q as coarsePx,
  mm as composeEditedMultiText,
  Vu as countHidden,
  fl as defaultGlideColumnLayout,
  iy as deleteGlideColumnPreset,
  ay as emptyGlideColumnStore,
  jg as escapeHtml,
  dl as formatPickerValues,
  El as getCoarseScale,
  ei as getDropdownClasses,
  hg as getHardwareKeyboard,
  fg as getLastPointerType,
  Pm as glideColumnPresetList,
  Rm as glideColumnReorderTargetIndex,
  dy as glideColumnStoreKey,
  Er as glideColumnZoneKeys,
  Xr as glideColumnZoneOfKey,
  Im as glideColumnZones,
  Fm as glidePresetNameError,
  Bm as glidePresetWidths,
  ly as groupGlideColumns,
  Es as groupSelectionState,
  Cm as hasPickerMatch,
  qr as inputCls,
  um as isDragActivated,
  tn as isImeConfirm,
  xd as isInteractiveElement,
  cg as isPhoneViewport,
  wo as isTouchLike,
  cl as lastPickerSegment,
  ym as matchSearchItem,
  _l as menuAttributesOf,
  Ji as menuThemeOf,
  Qg as moveGlideColumn,
  ll as nearestDragTarget,
  Dl as nearestOverlayOrigin,
  Dm as nextGlideColumnMove,
  us as normalizeGlideColumnSpecs,
  bc as normalizeSpaces,
  en as orderByCatalogue,
  mr as overlayMorphEnabled,
  cy as parseGlideColumnStore,
  gm as parseSearchTags,
  Sm as pickerCommittedKeys,
  Fn as pickerItemKey,
  Cc as pickerItemLabel,
  wm as pickerSegments,
  Iu as playOverlayClose,
  Au as playOverlayOpen,
  il as preprocessTokenHtml,
  zm as presetListFor,
  fy as remapGlideSpan,
  ry as renameGlideColumnPreset,
  $m as reorderGlideColumn,
  ty as resetGlideColumnOrder,
  ln as resolveGlideColumns,
  _i as resolvePickerSegment,
  ul as resolvePickerText,
  lr as resolveRecordEdit,
  Zg as revealGlideColumns,
  Tn as revealRowInScroller,
  Pl as safeAreaInsets,
  Yn as sameSelection,
  _p as sanitizeRichText,
  ny as saveGlideColumnPreset,
  lm as scrubbedValue,
  Km as searchGlideColumns,
  Sc as searchMenuContent,
  Ou as segModeOf,
  uy as serializeGlideColumnStore,
  ug as setCoarseScale,
  ey as setGlideColumnFrozen,
  Ts as setSelected,
  Am as showAllGlideColumns,
  Gg as snapshotGlideColumnLayout,
  om as steppedValue,
  _g as stripRichText,
  jp as stripTokenWrappers,
  Xg as toggleGlideColumn,
  qu as toggleSelected,
  Nm as unknownPickerValues,
  dg as useCoarse,
  Ui as useCoarseItemTap,
  it as useCoarseScale,
  On as useCoarseSize,
  Po as useCurrentDocument,
  Qr as useCurrentWindow,
  kg as useDialog,
  zl as useDropdownPosition,
  jo as useDropdownTheme,
  pg as useHardwareKeyboard,
  oa as useInputSize,
  qo as useItemSize,
  Wt as useKitTheme,
  Mu as useLastPointerType,
  Cg as useLongPressOptOut,
  Yo as useMenuHighlight,
  od as useMenuSearch,
  Yi as useOverlayMorph,
  Lo as usePopoutWindow,
  Ar as usePortalTarget,
  jl as useRevealRowOnOpen,
  ql as useSelection,
  Yu as useSelectionContext,
  zd as useSlidingPill,
  Tg as useTouchMode,
  fm as useVerticalDragReorder,
  dm as verticalDragTransforms,
  Ll as visualViewportBox
};
