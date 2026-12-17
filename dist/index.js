"use client";
import { jsx as p, jsxs as I, Fragment as bt } from "react/jsx-runtime";
import dt, { useContext as Cn, createContext as Nn, useState as ne, useEffect as le, useRef as S, useCallback as Z, useLayoutEffect as ot, useMemo as Ye, useId as Ur, useImperativeHandle as kl } from "react";
import * as at from "@radix-ui/react-dropdown-menu";
import { Minus as $a, Check as Dr, Search as Gr, X as ir, Pencil as La, CopyPlus as Sl, Trash2 as No, RotateCcw as Xr, Plus as Gi, ChevronRight as Li, ChevronLeft as Cl, ArrowUp as Pa, ArrowDown as za, ChevronDown as xn, Underline as Oa, Strikethrough as Fa, RemoveFormatting as Ba, Link as Ha, ChevronUp as Ka, GripVertical as _a, Info as ja, Anchor as Wa, Eye as Ai, Lock as qa, PinOff as Va, Pin as Ya, Columns3 as Nl } from "lucide-react";
import { computePosition as Ja, offset as Tl, flip as El, shift as Ml, size as Ua, useFloating as Ga, autoUpdate as Xa } from "@floating-ui/react-dom";
import * as Xn from "@radix-ui/react-dialog";
import { createPortal as Xi, flushSync as Qa } from "react-dom";
import { mergeAttributes as Za, ReactNodeViewRenderer as eu, NodeViewWrapper as tu, useEditor as nu, EditorContent as ru } from "@tiptap/react";
import { PluginKey as kn, Plugin as Rn, Selection as br, TextSelection as gn, NodeSelection as Sr, AllSelection as iu } from "@tiptap/pm/state";
import { DecorationSet as yi, Decoration as ou } from "@tiptap/pm/view";
import su from "@tiptap/starter-kit";
import lu from "@tiptap/extension-placeholder";
import { TextStyle as cu, FontFamily as au, FontSize as uu } from "@tiptap/extension-text-style";
import du from "@tiptap/extension-color";
import fu from "@tiptap/extension-link";
import hu from "@tiptap/extension-underline";
import pu from "@tiptap/suggestion";
import { Mention as mu } from "@tiptap/extension-mention";
import { createRoot as gu } from "react-dom/client";
const yu = "[data-modal-stack]", bu = 'a[href], button, input, select, textarea, [tabindex], [contenteditable="true"], [role="button"], [role="link"], [role="menuitem"], [role="option"], [role="checkbox"], [role="radio"], [role="switch"], [role="tab"]', To = 'a[href], button:not(:disabled), input:not(:disabled), select:not(:disabled), textarea:not(:disabled), [tabindex]:not([tabindex="-1"]), [contenteditable="true"]', vu = 2, xu = 4, Pi = /* @__PURE__ */ new WeakMap();
function zi(n) {
  if (!n || typeof n != "object") return !1;
  const e = n;
  return e.nodeType === 1 && typeof e.closest == "function" && typeof e.querySelectorAll == "function" && !!e.ownerDocument;
}
function cn(n) {
  if (!zi(n)) return !1;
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
function Mn(n) {
  var r;
  if (!cn(n) || !n.isConnected) return !1;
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
function Gn(n, e) {
  if (!Mn(n)) return !1;
  try {
    n.focus();
  } catch {
    return !1;
  }
  return e.activeElement === n;
}
function Qr(n) {
  if (!cn(n) || !n.isConnected) return { next: [], prev: [] };
  const e = n.ownerDocument, t = Array.from(e.querySelectorAll(To)).filter((o) => cn(o) && o !== n && !n.contains(o) && Mn(o)), r = [], i = [];
  for (const o of t) {
    const s = n.compareDocumentPosition(o);
    s & xu ? r.push(o) : s & vu && i.unshift(o);
  }
  return { next: r, prev: i };
}
function wu(n) {
  let e = null;
  if (zi(n))
    e = n;
  else if (n && typeof n == "object") {
    const r = n.parentElement;
    zi(r) && (e = r);
  }
  if (!e) return null;
  const t = e.closest(bu);
  return cn(t) ? t : cn(e) ? e : null;
}
function ku(n) {
  return Pi.get(n);
}
function Su() {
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
function li(n) {
  let e = n ? ku(n) : void 0;
  if (e || (e = Su(), n && Pi.set(n, e)), !n || typeof n.addEventListener != "function" || e.installed) return e;
  e.installed = !0;
  const t = (l) => ({
    el: l,
    seq: ++e.seq,
    ...Qr(l)
  }), r = (l) => {
    e.lastRestore = null;
    const c = wu(l.target);
    e.pointer = c ? t(c) : null;
  }, i = (l) => {
    const c = l.target;
    cn(c) && c !== n.body && (e.lastRestore = null, e.focused = t(c));
  }, o = () => Cu(n);
  n.addEventListener("pointerdown", r, !0), n.addEventListener("click", r, !0), n.addEventListener("focusin", i, !0);
  const s = n.defaultView;
  return s == null || s.addEventListener("pagehide", o), s == null || s.addEventListener("beforeunload", o), e.cleanup = () => {
    n.removeEventListener("pointerdown", r, !0), n.removeEventListener("click", r, !0), n.removeEventListener("focusin", i, !0), s == null || s.removeEventListener("pagehide", o), s == null || s.removeEventListener("beforeunload", o);
  }, e;
}
function Cu(n) {
  var t;
  if (!n) return;
  const e = Pi.get(n);
  if (e)
    try {
      (t = e.cleanup) == null || t.call(e);
    } finally {
      e.cleanup = null, e.installed = !1, e.pointer = null, e.focused = null, e.lastRestore = null, Pi.delete(n);
    }
}
typeof document < "u" && li(document);
function Nu(n, e) {
  var d, f;
  const t = li(n), r = (h) => cn(h) && cn(e) && e.contains(h), i = cn(n.activeElement) && !r(n.activeElement) ? n.activeElement : null, o = i && Mn(i) ? i : null, s = i ? ((d = t.focused) == null ? void 0 : d.el) === i ? t.focused.seq : ((f = t.pointer) == null ? void 0 : f.el) === i ? t.pointer.seq : 0 : 0, l = [t.pointer, t.focused].filter((h) => !!h && !r(h.el)).sort((h, m) => m.seq - h.seq)[0];
  let c = null, u = [], a = [];
  return l && l.seq > s ? Mn(l.el) ? (c = l.el, { next: u, prev: a } = Qr(c)) : (u = l.next, a = l.prev) : o ? (c = o, { next: u, prev: a } = Qr(c)) : l && (u = l.next, a = l.prev), { doc: n, opener: c, next: u, prev: a, openSeq: ++t.openSeq };
}
function Tu(n, e) {
  const t = n.doc, r = li(t), i = cn(t.activeElement) ? t.activeElement : null, o = !!i && zi(e) && e.contains(i), s = i && !o && Mn(i) ? i : null;
  if (s) {
    const f = r.lastRestore;
    if (!(!!f && f.el === s && n.openSeq < f.openSeq)) return "kept";
  }
  const l = (f) => (r.lastRestore = { el: f, openSeq: n.openSeq }, "restored");
  if (Gn(n.opener, t)) return l(n.opener);
  for (const f of n.next)
    if (Gn(f, t)) return l(f);
  for (const f of n.prev)
    if (Gn(f, t)) return l(f);
  const c = Array.from(t.querySelectorAll(yu)).filter((f) => cn(f) && f.getAttribute("data-state") === "open" && !!f.ownerDocument && f.ownerDocument === t), u = c[c.length - 1] ?? null;
  if (u) {
    const f = Array.from(u.querySelectorAll(To)).find(Mn) ?? null;
    if (Gn(f, t)) return l(f);
    if (Mn(u) && Gn(u, t)) return l(u);
  }
  const a = t.querySelector('main, [role="main"]');
  if (cn(a) && Mn(a)) {
    if (Gn(a, t)) return l(a);
    const f = a.hasAttribute("tabindex");
    f || a.setAttribute("tabindex", "-1");
    let h = !1;
    try {
      a.focus(), h = t.activeElement === a;
    } catch {
      h = !1;
    }
    if (h)
      return f || a.addEventListener("blur", () => a.removeAttribute("tabindex"), { once: !0 }), l(a);
    f || a.removeAttribute("tabindex");
  }
  const d = Array.from(t.querySelectorAll(To)).find(Mn) ?? null;
  return Gn(d, t) ? l(d) : "none";
}
const Bo = Nn(null), Eu = Bo.Provider;
function Mu({ value: n, children: e }) {
  return n != null && n.document && li(n.document), /* @__PURE__ */ p(Eu, { value: n, children: e });
}
const fg = Object.assign(Bo, {
  Provider: Mu
});
function Ho() {
  const n = Cn(Bo);
  return n != null && n.document && li(n.document), n;
}
function $r() {
  const n = Ho();
  return n ? n.document.body : null;
}
function Ko() {
  const n = Ho();
  return n ? n.document : typeof document < "u" ? document : null;
}
function ci() {
  return Ho() ?? (typeof window < "u" ? window : null);
}
const Lr = typeof window < "u", qe = Lr && window.matchMedia("(pointer: coarse)").matches, Au = Lr && (window.matchMedia("(any-pointer: coarse)").matches || navigator.maxTouchPoints > 0);
function hg() {
  return Lr && window.matchMedia("(max-width: 600px)").matches;
}
let Qi = 0.5;
const Zr = /* @__PURE__ */ new Set();
function pg(n) {
  Qi = Math.max(0, Math.min(1, n)), Zr.forEach((e) => e());
}
function Al() {
  return Qi;
}
function mg() {
  const [, n] = ne(0);
  return le(() => {
    const e = () => n((t) => t + 1);
    return Zr.add(e), () => {
      Zr.delete(e);
    };
  }, []), qe && Qi > 0;
}
function ut() {
  const [, n] = ne(0);
  return le(() => {
    const e = () => n((t) => t + 1);
    return Zr.add(e), () => {
      Zr.delete(e);
    };
  }, []), Qi;
}
function q(n, e, t) {
  return qe ? Math.round(n + (e - n) * t) : n;
}
function jn(n, e) {
  const t = ut();
  return qe && t > 0 ? {
    padding: `${q(n.py, e.py, t)}px ${q(n.px, e.px, t)}px`,
    fontSize: `${q(n.fs, e.fs, t)}px`
  } : { padding: `${n.py}px ${n.px}px`, fontSize: `${n.fs}px` };
}
function Il() {
  const n = ut(), e = qe && n > 0;
  return {
    box: e ? q(28, 36, n) : 20,
    icon: e ? q(16, 20, n) : 14
  };
}
function Eo(n) {
  return n === "touch" || n === "pen";
}
let pr = null;
const Mo = /* @__PURE__ */ new Set();
Lr && window.addEventListener("pointerdown", (n) => {
  pr = n.pointerType, Mo.forEach((e) => e());
}, !0);
function gg() {
  return pr;
}
function Iu() {
  const [, n] = ne(0), e = S(pr);
  return le(() => {
    const t = () => {
      e.current !== pr && (e.current = pr, n((r) => r + 1));
    };
    return Mo.add(t), () => {
      Mo.delete(t);
    };
  }, []), pr;
}
const Rl = ["(any-hover: hover)", "(any-pointer: fine)"];
function Dl() {
  return Lr ? Rl.some((n) => window.matchMedia(n).matches) : !1;
}
let Oi = Dl();
const Ao = /* @__PURE__ */ new Set();
function Es(n) {
  Oi !== n && (Oi = n, Ao.forEach((e) => e()));
}
var wl;
if (Lr) {
  const n = () => Es(Dl());
  for (const s of Rl) {
    const l = window.matchMedia(s);
    (wl = l.addEventListener) == null || wl.call(l, "change", n);
  }
  window.addEventListener("focus", n), document.addEventListener("visibilitychange", n);
  const e = window.setInterval(() => {
    document.visibilityState === "visible" && n();
  }, 2e3);
  window.addEventListener("pagehide", () => window.clearInterval(e)), window.addEventListener("keydown", (s) => {
    s.isComposing || s.keyCode !== 229 && (s.key === "Enter" || s.key === "Backspace" || s.key === "Process" || s.key === "Unidentified" || Es(!0));
  });
  let t = null, r = null;
  const i = "__penClick", o = /* @__PURE__ */ new Set(["color", "file", "date", "datetime-local", "month", "time", "week"]);
  window.addEventListener("pointerdown", (s) => {
    s.pointerType !== "pen" || s.button !== 0 || (t = { x: s.clientX, y: s.clientY });
  }, !0), window.addEventListener("pointerup", (s) => {
    if (s.pointerType !== "pen") return;
    const l = t;
    if (t = null, !l || Math.hypot(s.clientX - l.x, s.clientY - l.y) > 8) return;
    const c = s.target;
    if (!c || !c.isConnected) return;
    if (c instanceof HTMLInputElement && o.has(c.type)) {
      try {
        c.showPicker();
      } catch {
      }
      return;
    }
    const u = new MouseEvent("click", { bubbles: !0, cancelable: !0, view: window });
    u[i] = !0, r = { x: s.clientX, y: s.clientY, time: Date.now() }, c.dispatchEvent(u);
  }, !0), window.addEventListener("click", (s) => {
    s[i] || r && Date.now() - r.time < 1e3 && Math.hypot(s.clientX - r.x, s.clientY - r.y) < 12 && (s.preventDefault(), s.stopPropagation());
  }, !0);
}
function yg() {
  return Oi;
}
function bg() {
  const [, n] = ne(0);
  return le(() => {
    const e = () => n((t) => t + 1);
    return Ao.add(e), () => {
      Ao.delete(e);
    };
  }, []), Oi;
}
const jt = 220, qn = "cubic-bezier(0.32, 0.72, 0, 1)", _o = 170, jo = 0.94;
function $l(n, e) {
  return `translate(${e.left - n.left}px, ${e.top - n.top}px) scale(${e.width / n.width}, ${e.height / n.height})`;
}
function vr(n) {
  return n === !1 || typeof window > "u" ? !1 : !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
function Fi(n, e, t, r) {
  const i = ++n.current, o = e.getBoundingClientRect();
  e.style.transition = "none", e.style.transform = $l(o, t), e.style.transformOrigin = "0 0", e.getBoundingClientRect(), requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      n.current === i && (e.style.transition = `transform ${jt}ms ${qn}, opacity 180ms ease`, e.style.transform = "none", window.setTimeout(() => {
        n.current === i && (e.style.transition = "", e.style.transform = "", e.style.transformOrigin = "", r == null || r());
      }, jt + 80));
    });
  });
}
function Ll(n, e) {
  const t = e.left + e.width / 2, r = e.top + e.height / 2;
  return {
    x: t < n.left ? 0 : t > n.left + n.width ? 1 : 0.5,
    y: r < n.top ? 0 : r > n.top + n.height ? 1 : 0.5
  };
}
function Pl(n, e) {
  const t = (e == null ? void 0 : e()) ?? null;
  if (!t) return { x: 0.5, y: 0.5 };
  const r = n.getBoundingClientRect();
  return Ll({ left: r.left, top: r.top, width: r.width, height: r.height }, t);
}
function Ru(n, e, t, r) {
  const i = ++n.current;
  e.style.visibility = "", e.style.pointerEvents = "", e.style.transition = "none", e.style.transformOrigin = "50% 50%", e.style.transform = `scale(${jo})`, e.style.opacity = "0", e.getBoundingClientRect(), requestAnimationFrame(() => {
    n.current === i && requestAnimationFrame(() => {
      if (n.current !== i) return;
      const o = Pl(e, t);
      e.style.transformOrigin = `${o.x * 100}% ${o.y * 100}%`, e.style.transition = `transform ${jt}ms ${qn}, opacity ${_o}ms ease`, e.style.transform = "none", e.style.opacity = "", window.setTimeout(() => {
        n.current === i && (e.style.transition = "", e.style.transform = "", e.style.transformOrigin = "", e.style.opacity = "", r == null || r());
      }, jt + 60);
    });
  });
}
function Du(n, e, t, r) {
  const i = ++n.current, o = { transition: e.style.transition, transform: e.style.transform, transformOrigin: e.style.transformOrigin, opacity: e.style.opacity, pointerEvents: e.style.pointerEvents, visibility: e.style.visibility }, s = Pl(e, t);
  e.style.transition = `transform ${jt}ms ${qn}, opacity ${_o}ms ease`, e.style.transformOrigin = `${s.x * 100}% ${s.y * 100}%`, e.style.transform = `scale(${jo})`, e.style.opacity = "0", e.style.pointerEvents = "none", window.setTimeout(() => {
    n.current === i && (e.style.visibility = "hidden", r == null || r(), requestAnimationFrame(() => {
      n.current !== i || e.isConnected || (e.style.transition = o.transition, e.style.transform = o.transform, e.style.transformOrigin = o.transformOrigin, e.style.opacity = o.opacity, e.style.pointerEvents = o.pointerEvents, e.style.visibility = o.visibility);
    }));
  }, jt + 60);
}
function $u(n, e, t) {
  const r = n.cloneNode(!0), i = n.getBoundingClientRect(), o = i.width > 0 || i.height > 0 ? i : t ?? i;
  r.setAttribute("data-morph-clone", ""), r.setAttribute("aria-hidden", "true"), r.style.pointerEvents = "none", r.style.position = "fixed", r.style.left = `${o.left}px`, r.style.top = `${o.top}px`, r.style.margin = "0", r.style.visibility = "visible", r.style.transition = "none";
  const s = (e == null ? void 0 : e()) ?? null, l = s ? Ll({ left: o.left, top: o.top, width: o.width, height: o.height }, s) : { x: 0.5, y: 0.5 };
  r.style.transformOrigin = `${l.x * 100}% ${l.y * 100}%`, n.ownerDocument.body.appendChild(r), r.getBoundingClientRect(), requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      r.isConnected && (r.style.transition = `transform ${jt}ms ${qn}, opacity ${_o}ms ease`, r.style.transform = `scale(${jo})`, r.style.opacity = "0", window.setTimeout(() => {
        r.isConnected && r.remove();
      }, jt + 60));
    });
  });
}
function Zi(n) {
  const e = S(null), [t, r] = ne(!1), i = S(null), o = S(0), s = Z((m) => {
    if (n.ref && (n.ref.current = m), m) {
      o.current = 0, e.current = m;
      const b = m.getBoundingClientRect();
      (b.width > 0 || b.height > 0) && (i.current = { left: b.left, top: b.top, width: b.width, height: b.height }), r(!0);
      return;
    }
    const y = e.current, v = ++o.current;
    queueMicrotask(() => {
      v === o.current && e.current === y && (e.current = null, r(!1), !(!y || !n.cloneOnUnmount || !c.current) && y.style.visibility !== "hidden" && vr(f.current) && $u(y, a.current, i.current));
    });
  }, []), l = Z(() => {
    const m = e.current;
    if (!m || getComputedStyle(m).transform !== "none") return;
    const y = m.getBoundingClientRect();
    (y.width > 0 || y.height > 0) && (i.current = { left: y.left, top: y.top, width: y.width, height: y.height });
  }, []), c = S(n.visible);
  c.current = n.visible;
  const u = S(n.visible), a = S(n.anchor ?? null);
  a.current = n.anchor ?? null;
  const d = S(n.onClosed);
  d.current = n.onClosed;
  const f = S(n.morph !== !1);
  f.current = n.morph !== !1;
  const h = S(0);
  return ot(() => {
    if (!t || !c.current || !vr(f.current)) return;
    const m = e.current;
    m && Ru(h, m, a.current);
  }, [t, n.visible]), le(() => {
    if (!t || !c.current) return;
    let m = 0;
    const y = () => {
      m = 0, l(), m = requestAnimationFrame(y);
    };
    return m = requestAnimationFrame(y), () => {
      m && cancelAnimationFrame(m);
    };
  }, [t, l]), ot(() => {
    var v;
    const m = u.current;
    if (u.current = n.visible, n.visible || !m) return;
    const y = e.current;
    if (!y || !vr(f.current)) {
      (v = d.current) == null || v.call(d);
      return;
    }
    Du(h, y, a.current, () => {
      var b;
      return (b = d.current) == null ? void 0 : b.call(d);
    });
  }, [n.visible]), le(() => {
    if (!t || !c.current) return;
    const m = (y) => {
      const v = e.current;
      v && v.contains(y.target) && y.stopImmediatePropagation();
    };
    return document.addEventListener("wheel", m, { capture: !0 }), () => document.removeEventListener("wheel", m, { capture: !0 });
  }, [t]), le(() => {
    if (!t || !c.current) return;
    const m = (y) => {
      const v = e.current;
      v && v.contains(y.target) && y.stopImmediatePropagation();
    };
    return document.addEventListener("touchmove", m, { capture: !0 }), () => document.removeEventListener("touchmove", m, { capture: !0 });
  }, [t]), s;
}
function zl(n) {
  const e = n.visualViewport;
  return e ? { x: e.offsetLeft, y: e.offsetTop, width: e.width, height: e.height } : { x: 0, y: 0, width: n.innerWidth, height: n.innerHeight };
}
function bi(n, e) {
  const t = getComputedStyle(n.documentElement).getPropertyValue(e).trim(), r = Number.parseFloat(t);
  return Number.isFinite(r) ? r : 0;
}
function Ol(n) {
  return n ? {
    left: bi(n, "--ui-safe-area-left"),
    right: bi(n, "--ui-safe-area-right"),
    top: bi(n, "--ui-safe-area-top"),
    bottom: bi(n, "--ui-safe-area-bottom")
  } : { left: 0, right: 0, top: 0, bottom: 0 };
}
const Lu = 384, Pu = zl;
function Fl({
  anchorRef: n,
  panelRef: e,
  open: t,
  contentRef: r,
  anchorRectRef: i,
  gap: o = 4,
  padding: s = 8,
  maxHeight: l,
  minHeight: c = 32,
  onPosition: u
}) {
  const a = ci(), d = S(a);
  d.current = a;
  const f = S(u);
  f.current = u, ot(() => {
    if (!t) return;
    let h = 0, m = !1;
    const y = () => {
      h || (h = requestAnimationFrame(v));
    }, v = () => {
      if (h = 0, m) return;
      const O = d.current, F = n.current, w = e.current;
      if (!O || !F || !w || !w.isConnected) return;
      const R = (r == null ? void 0 : r.current) ?? w, L = Pu(O), P = Ol(O.document), W = {
        x: L.x + P.left,
        y: L.y + P.top,
        width: Math.max(0, L.width - P.left - P.right),
        height: Math.max(0, L.height - P.top - P.bottom)
      }, V = l ?? Number.POSITIVE_INFINITY, ae = Math.min(c, V), ce = Math.max(0, w.offsetHeight - R.offsetHeight), ie = Math.max(ae, Math.ceil(R.scrollHeight + ce)), _ = Math.min(ie, V);
      w.style.maxHeight = `${_}px`;
      let B = _;
      const K = i == null ? void 0 : i.current;
      Ja(K ? {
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
          Tl(o),
          El({ boundary: W, padding: s, fallbackStrategy: "bestFit" }),
          Ml({ boundary: W, padding: s, mainAxis: !1 }),
          Ua({
            boundary: W,
            padding: s,
            apply({ availableHeight: A }) {
              B = Math.max(ae, Math.floor(Math.min(V, A))), w.style.maxHeight = `${B}px`;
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
    const b = d.current, x = (b == null ? void 0 : b.document) ?? null, C = (b == null ? void 0 : b.visualViewport) ?? null, k = () => y(), N = (O) => {
      var w, R;
      const F = O.target;
      F && ((w = e.current) != null && w.contains(F) || (R = r == null ? void 0 : r.current) != null && R.contains(F)) || y();
    };
    C == null || C.addEventListener("resize", k), C == null || C.addEventListener("scroll", k), b == null || b.addEventListener("resize", k), x == null || x.addEventListener("scroll", N, { capture: !0, passive: !0 });
    let T = null;
    return typeof ResizeObserver < "u" && (T = new ResizeObserver(k), n.current && T.observe(n.current), e.current && T.observe(e.current), r != null && r.current && T.observe(r.current)), () => {
      m = !0, h && cancelAnimationFrame(h), C == null || C.removeEventListener("resize", k), C == null || C.removeEventListener("scroll", k), b == null || b.removeEventListener("resize", k), x == null || x.removeEventListener("scroll", N, { capture: !0 }), T == null || T.disconnect();
    };
  }, [t, n, e, r, i, o, s, l, c]);
}
const zu = 14, Ou = 900, Bl = 1e3;
let dr = { at: 0, target: null, x: 0, y: 0 };
typeof document < "u" && document.addEventListener("pointerdown", (n) => {
  dr = { at: Date.now(), target: n.target, x: n.clientX, y: n.clientY };
}, !0);
const Fu = 12;
function Hl(n, e) {
  const t = Date.now() - dr.at < Bl, r = Math.hypot(e.clientX - dr.x, e.clientY - dr.y) <= Fu, i = !!dr.target && n.contains(dr.target);
  return qe && t && r && !i;
}
function Kl() {
  const n = S(!1);
  return { onClick: (r) => {
    const i = r.currentTarget;
    n.current = !!i && Hl(i, r);
  }, takeGhost: () => {
    const r = n.current;
    return n.current = !1, r;
  } };
}
function eo(n, e = !1) {
  const t = Kl(), r = S(null), i = S(0), o = (a, d, f) => {
    let h = 0;
    const m = () => {
      a.removeEventListener("click", y, !0), a.removeEventListener("pointerdown", v, !0), h && window.clearTimeout(h);
    }, y = (b) => {
      if (Math.hypot(b.clientX - d, b.clientY - f) > 14) {
        m();
        return;
      }
      b.preventDefault(), b.stopImmediatePropagation(), m();
    }, v = () => m();
    a.addEventListener("click", y, !0), a.addEventListener("pointerdown", v, !0), h = window.setTimeout(m, 600);
  }, s = (a) => {
    !qe || e || a.pointerType !== "touch" || (r.current = { x: a.clientX, y: a.clientY, t: Date.now(), doc: a.currentTarget.ownerDocument });
  }, l = (a) => {
    if (!qe || e || a.pointerType !== "touch") return;
    const d = r.current;
    if (r.current = null, !d) return;
    if (Math.hypot(a.clientX - d.x, a.clientY - d.y) > zu) {
      o(d.doc, a.clientX, a.clientY);
      return;
    }
    if (Date.now() - d.t > Ou) return;
    i.current = Date.now();
    const f = a.currentTarget;
    n(), f.click(), o(d.doc, a.clientX, a.clientY);
  }, c = () => {
    r.current = null;
  }, u = () => Date.now() - i.current < Bl;
  return {
    onPointerDown: s,
    onPointerUp: l,
    onPointerCancel: c,
    onClick: t.onClick,
    takeGhost: t.takeGhost,
    suppressSelect: u
  };
}
let lr = null;
function _l(n) {
  return lr == null || lr(), lr = n, () => {
    lr === n && (lr = null);
  };
}
const jl = Nn(null);
function Wo(n, e) {
  const t = n.mode ?? (e == null ? void 0 : e.mode) ?? "dark", r = n.surface ?? (e == null ? void 0 : e.surface) ?? "neutral", i = n.context ?? (e == null ? void 0 : e.context) ?? "surface", o = n.accent ?? (e == null ? void 0 : e.identityAccent) ?? "zinc", s = n.accent !== void 0 && n.surface === void 0 && n.context === void 0;
  return { mode: t, accent: i === "chrome" || r === "accent" || s ? o : "zinc", identityAccent: o, surface: r, context: i };
}
function qo({ theme: n, children: e }) {
  return /* @__PURE__ */ p(jl.Provider, { value: n, children: e });
}
function vg({ mode: n, accent: e, surface: t, context: r, children: i }) {
  const o = Qt();
  return /* @__PURE__ */ p(qo, { theme: Wo({ mode: n, accent: e, surface: t, context: r }, o), children: i });
}
function xg({ mode: n, accent: e, surface: t, context: r, children: i, className: o, style: s }) {
  const l = Qt(), c = Wo({ mode: n, accent: e, surface: t, context: r }, l);
  return /* @__PURE__ */ p(qo, { theme: c, children: /* @__PURE__ */ p(
    "div",
    {
      "data-mode": c.mode,
      "data-accent": c.accent,
      "data-surface": c.surface,
      "data-context": c.context,
      className: o,
      style: s,
      children: i
    }
  ) });
}
function Qt() {
  return Cn(jl);
}
function to(n, e = "dark") {
  return n ? n.context === "surface" ? n.mode : n.mode === "light" ? "light" : n.accent === "emerald" ? "emerald" : n.accent === "blue" ? "blue" : "dark" : e;
}
function Wl(n, e) {
  if (n)
    return (n === "light" || n === "dark") && e ? {
      theme: n,
      attrs: { "data-theme": n, "data-mode": n, "data-accent": e.accent }
    } : { theme: n, attrs: { "data-theme": n } };
  if (!e) return { theme: "dark", attrs: { "data-theme": "dark" } };
  if (e.context === "chrome") {
    const t = to(e);
    return { theme: t, attrs: { "data-theme": t } };
  }
  return { theme: e.mode, attrs: { "data-mode": e.mode, "data-accent": e.accent } };
}
function Bu(n, e = "light") {
  return (n == null ? void 0 : n.mode) ?? e;
}
function Hu(n) {
  return !n || n.context !== "chrome" && n.surface !== "accent" ? !1 : n.accent === "emerald" ? "emerald" : n.accent === "blue";
}
function Ku(n) {
  const t = n.getBoundingClientRect().top + n.clientTop;
  return { top: t, bottom: t + n.clientHeight };
}
function _u(n, e, t, r) {
  let i = e;
  const o = n.querySelectorAll("[data-sticky-header], [data-submenu-back]");
  for (const s of o) {
    if (s === r || s.contains(r) || r.contains(s) || getComputedStyle(s).position !== "sticky") continue;
    const l = s.getBoundingClientRect();
    l.width <= 0 || l.height <= 0 || l.top <= e + 1 && l.bottom > e && (i = Math.max(i, Math.min(l.bottom, t)));
  }
  return i;
}
function ju(n, e) {
  const t = n.closest("[data-sticky-header]");
  return !t || !e.contains(t) ? null : getComputedStyle(t).position === "sticky" ? t : null;
}
function Wu(n) {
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
function In(n, e = "nearest", t) {
  if (!n) return;
  const r = t ?? Wu(n);
  if (!r || !r.contains(n)) return;
  const i = Ku(r), o = ju(n, r), s = () => o ? i.top : _u(r, i.top, i.bottom, n);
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
  const l = getComputedStyle(n), c = parseFloat(l.scrollMarginBlockStart || l.scrollMarginTop || "0") || 0, u = parseFloat(l.scrollMarginBlockEnd || l.scrollMarginBottom || "0") || 0, a = () => ({ r: n.getBoundingClientRect(), occluded: s() }), { r: d, occluded: f } = a(), h = !!o && d.top <= i.top + 1 && d.bottom > i.top;
  let m = 0;
  if (!h && d.top - c < f)
    m = d.top - (f + c);
  else if (d.bottom + u > i.bottom) {
    m = d.bottom + u - i.bottom;
    const y = d.height + c + u <= i.bottom - f, v = f + (y ? c : 0);
    d.top - m < v && (m = d.top - v);
  }
  if (m !== 0) {
    r.scrollTop += m;
    for (let y = 0; y < 2; y++) {
      const v = a();
      if (!(!!o && v.r.top <= i.top + 1 && v.r.bottom > i.top) && v.r.top < v.occluded - 0.5)
        r.scrollTop += v.r.top - v.occluded;
      else break;
    }
  }
}
function ql({
  open: n,
  row: e,
  block: t = "nearest",
  scroller: r,
  ready: i
}) {
  const o = S(!1), s = S(!1), l = S(!1), c = S({ row: e, scroller: r, block: t });
  c.current = { row: e, scroller: r, block: t };
  const u = Z(() => {
    o.current = !0;
  }, []);
  return ot(() => {
    if (!n) {
      s.current = !1, l.current = !1, o.current = !1;
      return;
    }
    if (s.current) return;
    s.current = !0;
    const { row: a, scroller: d, block: f } = c.current, h = a();
    h && (In(h, f, (d == null ? void 0 : d()) ?? null), l.current = !0);
  }, [n]), le(() => {
    if (!n || i !== !0 || !l.current) return;
    const a = requestAnimationFrame(() => {
      if (!l.current || (l.current = !1, o.current)) return;
      const { row: d, scroller: f } = c.current;
      In(d(), "nearest", (f == null ? void 0 : f()) ?? null);
    });
    return () => cancelAnimationFrame(a);
  }, [n, i]), { engagedRef: o, engage: u };
}
const Vl = "[data-sticky-header]";
function qu(n) {
  const e = n.querySelectorAll(Vl);
  if (e.length === 0) return;
  const t = getComputedStyle(n), r = n.getBoundingClientRect().top + n.clientTop + (parseFloat(t.paddingTop) || 0), i = n.scrollTop > 0;
  let o = null;
  for (const s of e) {
    const l = getComputedStyle(s), c = r + (parseFloat(l.top) || 0), u = s.getBoundingClientRect();
    i && l.position === "sticky" && u.width > 0 && u.height > 0 && u.top <= c + 1 ? (o && o.removeAttribute("data-stuck"), o = s) : s.removeAttribute("data-stuck");
  }
  o && o.setAttribute("data-stuck", "");
}
function Vo(n) {
  const e = () => qu(n);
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
    for (const s of n.querySelectorAll(`${Vl}[data-stuck]`))
      s.removeAttribute("data-stuck");
  };
}
const Vu = [];
function sn(n, e) {
  const t = /* @__PURE__ */ new Map();
  e.forEach((s, l) => t.set(s, l));
  const r = [], i = [], o = /* @__PURE__ */ new Set();
  for (const s of n)
    o.has(s) || (o.add(s), t.has(s) ? r.push(s) : i.push(s));
  return r.sort((s, l) => t.get(s) - t.get(l)), [...r, ...i];
}
function Qn(n, e) {
  if (n.length !== e.length) return !1;
  const t = new Set(n);
  return e.every((r) => t.has(r));
}
function Yu(n, e, t, r = {}) {
  var o;
  const i = sn(n, t);
  return (o = r.disabledIds) != null && o.includes(e) ? i : i.includes(e) ? i.filter((s) => s !== e) : r.max !== void 0 && i.length >= r.max ? i : sn([...i, e], t);
}
function Ms(n, e, t, r, i = {}) {
  const o = sn(n, r), s = new Set(e);
  if (!t) return o.filter((d) => !s.has(d));
  const l = new Set(r), c = new Set(i.disabledIds ?? []), u = i.max === void 0 ? 1 / 0 : Math.max(0, i.max - o.length), a = sn([...s], r).filter((d) => l.has(d) && !o.includes(d) && !c.has(d)).slice(0, u);
  return a.length === 0 ? o : sn([...o, ...a], r);
}
function As(n, e) {
  if (e.length === 0) return "none";
  const t = new Set(n), r = e.reduce((i, o) => i + (t.has(o) ? 1 : 0), 0);
  return r === 0 ? "none" : r === e.length ? "all" : "some";
}
function Ju(n, e, t) {
  if (!t) return 0;
  const r = new Set(e), i = new Set(t);
  return n.reduce((o, s) => o + (r.has(s) && !i.has(s) ? 1 : 0), 0);
}
function Yl(n) {
  const {
    mode: e = "draft",
    selectedIds: t,
    itemIds: r,
    visibleIds: i,
    max: o,
    disabledIds: s,
    indicator: l = "box",
    onChange: c,
    onCommit: u,
    onToggle: a,
    onDraftChange: d
  } = n, [f, h] = ne(() => sn(t, r)), m = Ye(() => new Set(s ?? []), [s]), y = Ye(() => new Set(f), [f]), v = o !== void 0 && f.length >= o, b = !Qn(f, t), x = Z((R) => {
    if (m.has(R)) return;
    const L = y.has(R), P = Yu(f, R, r, { max: o, disabledIds: s });
    Qn(P, f) || (h(P), d == null || d(P), a == null || a(R, !L));
  }, [f, y, m, r, o, s, a, d]), C = Z((R) => {
    const L = R.filter((V) => !m.has(V)), P = As(f, L), W = Ms(f, L, P !== "all", r, { max: o, disabledIds: s });
    Qn(W, f) || (h(W), d == null || d(W));
  }, [f, m, r, o, s, d]), k = Z((R, L = i ?? r) => {
    const P = Ms(f, L, R, r, { max: o, disabledIds: s });
    Qn(P, f) || (h(P), d == null || d(P));
  }, [f, i, r, o, s, d]), N = Z(() => {
    f.length !== 0 && (h([]), d == null || d([]));
  }, [f, d]), T = Z((R) => {
    h(sn(R ?? t, r));
  }, [t, r]), O = Z(() => !u || Qn(f, t) ? !1 : (u(sn(f, r)), !0), [u, f, t, r]), F = Z(() => !c || Qn(f, t) ? !1 : (c(sn(f, r)), !0), [c, f, t, r]), w = Z((R) => As(f, R), [f]);
  return {
    mode: e,
    indicator: l,
    draft: f,
    count: f.length,
    max: o,
    atMax: v,
    dirty: b,
    hiddenCount: Ju(f, r, i),
    isSelected: (R) => y.has(R),
    isDisabled: (R) => m.has(R),
    canToggle: (R) => !m.has(R) && (y.has(R) || !v),
    toggle: x,
    toggleGroup: C,
    setAll: k,
    clear: N,
    reset: T,
    commit: O,
    flush: F,
    cancel: T,
    groupState: w
  };
}
const Jl = Nn(null), Uu = () => Cn(Jl), Ul = Vu;
function Yo({ checked: n, size: e, tone: t = "accent", indeterminate: r = !1 }) {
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
function Gl({ checked: n, onChange: e, disabled: t = !1, label: r, id: i, className: o = "", labelClassName: s = "", theme: l, variant: c = "pill", tone: u = "accent", block: a = !1 }) {
  const d = c !== "plain", f = ut(), h = q(16, 20, f), m = q(12, 14, f), y = q(12, 14, f), v = q(12, 16, f), b = q(10, 12, f), x = q(8, 10, f);
  return /* @__PURE__ */ I(
    "label",
    {
      className: `ui-press ui-checkbox ${d ? "ui-checkbox-pill rounded-lg" : ""} ${u === "danger" ? "ui-checkbox-tone-danger" : ""} ${t ? "ui-disabled" : ""} ${o}`,
      style: { display: a ? "flex" : "inline-flex", alignItems: "center", gap: x, padding: d ? `${b}px ${v}px` : void 0 },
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
        d ? /* @__PURE__ */ p(Yo, { checked: n, size: h, tone: u }) : /* @__PURE__ */ p("span", { className: "ui-checkbox-box", style: { width: h, height: h }, "aria-hidden": !0, children: n && /* @__PURE__ */ p("svg", { viewBox: "0 0 12 12", fill: "none", style: { width: m, height: m }, "aria-hidden": !0, children: /* @__PURE__ */ p("path", { d: "M2 6.5 L5 9.5 L10 3", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" }) }) }),
        r != null && /* @__PURE__ */ p("span", { className: `ui-checkbox-label ${s}`, style: { fontSize: y }, children: r })
      ]
    }
  );
}
const Is = "transition-[grid-template-columns] ease-out duration-150 motion-reduce:transition-none", Gu = "group-focus-visible:grid-cols-[1fr] group-data-[state=open]:grid-cols-[1fr] fine:group-hover:grid-cols-[1fr] fine:group-active:grid-cols-[1fr]", Xu = "group-focus-visible:grid-cols-[0fr] group-data-[state=open]:grid-cols-[0fr] fine:group-hover:grid-cols-[0fr] fine:group-active:grid-cols-[0fr]", Qu = "group-focus-visible:opacity-100 group-data-[state=open]:opacity-100 fine:group-hover:opacity-100 fine:group-active:opacity-100", Zu = "group-hover:grid-cols-[1fr] group-focus-visible:grid-cols-[1fr] group-active:grid-cols-[1fr] group-data-[state=open]:grid-cols-[1fr]", ed = "group-hover:grid-cols-[0fr] group-focus-visible:grid-cols-[0fr] group-active:grid-cols-[0fr] group-data-[state=open]:grid-cols-[0fr]", td = "group-hover:opacity-100 group-focus-visible:opacity-100 group-active:opacity-100 group-data-[state=open]:opacity-100";
function nd(n) {
  if (!dt.isValidElement(n)) return String(n ?? "");
  const e = n.type, t = typeof e == "string" ? e : e.displayName || e.name || "icon", r = n.props;
  return `${t}|${r.className ?? ""}|${r.size ?? ""}`;
}
function Xl({ icon: n, collapse: e = !1, iconWithLabel: t = !0, active: r = !1, gap: i = 6, reserve: o, roll: s = "up", coarseReveal: l = !1, children: c }) {
  const u = !!n, a = l && qe, d = a ? " delay-200" : "", f = a ? Zu : Gu, h = a ? ed : Xu, m = a ? td : Qu, y = u && !t, v = !!e, b = r || !v, x = !y || v && !r, C = nd(n), [k, N] = ne({ sig: C, node: n }), [T, O] = ne(null);
  C !== k.sig && (N({ sig: C, node: n }), O(k.node)), le(() => {
    if (T == null) return;
    const w = window.setTimeout(() => O(null), 200);
    return () => window.clearTimeout(w);
  }, [T]);
  const F = T == null ? n : /* @__PURE__ */ I("span", { className: "relative inline-flex items-center justify-center overflow-hidden", children: [
    /* @__PURE__ */ p("span", { "aria-hidden": !0, className: `ui-icon-roll-out${s === "down" ? "-down" : ""} absolute inset-0 inline-flex items-center justify-center`, children: T }, `out:${k.sig}`),
    /* @__PURE__ */ p("span", { className: `ui-icon-roll-in${s === "down" ? "-down" : ""} inline-flex items-center justify-center`, children: n }, `in:${C}`)
  ] });
  return u ? /* @__PURE__ */ I(bt, { children: [
    y ? /* @__PURE__ */ p("span", { "data-kit-icon": !0, className: `grid min-w-0 ${Is}${d} ${x ? `grid-cols-[1fr] ${h}` : "grid-cols-[0fr]"}`, children: /* @__PURE__ */ p("span", { className: "inline-flex min-w-0 items-center overflow-hidden", children: F }) }) : /* @__PURE__ */ p("span", { "data-kit-icon": !0, className: "shrink-0 inline-flex items-center justify-center", children: F }),
    /* @__PURE__ */ p("span", { "data-kit-label": !0, className: `grid min-w-0 ${Is}${d} ${b ? "grid-cols-[1fr]" : `grid-cols-[0fr] ${f}`}`, children: /* @__PURE__ */ p("span", { className: "min-w-0 overflow-hidden", children: /* @__PURE__ */ p(
      "span",
      {
        className: `flex min-w-0 items-center whitespace-nowrap transition-[opacity,padding-left] duration-100 group-hover:duration-150 motion-reduce:transition-none ${b ? "opacity-100" : `opacity-0 ${m}`} ${y ? `pl-[var(--kit-collapse-gap)] group-focus-visible:pl-0! group-data-[state=open]:pl-0! ${a ? "group-hover:pl-0! group-active:pl-0!" : "fine:group-hover:pl-0! fine:group-active:pl-0!"} ${b ? "pl-0!" : ""}` : ""}`,
        style: y ? { "--kit-collapse-gap": `${i}px` } : { paddingLeft: i },
        children: o ? /* @__PURE__ */ I("span", { className: "inline-grid min-w-0", children: [
          /* @__PURE__ */ p("span", { "aria-hidden": !0, className: "invisible col-start-1 row-start-1 whitespace-nowrap", children: o }),
          /* @__PURE__ */ p("span", { className: "col-start-1 row-start-1", children: c })
        ] }) : c
      }
    ) }) })
  ] }) : /* @__PURE__ */ p(bt, { children: c });
}
const wg = {
  light: { plain: "bg-zinc-950", blue: "bg-[var(--ui-tab-pill-accent)]", emerald: "bg-[var(--ui-tab-pill-accent)]" },
  dark: { plain: "bg-white", blue: "bg-[var(--ui-tab-pill-accent)]", emerald: "bg-[var(--ui-tab-pill-accent)]" }
};
function At({
  variant: n = "subtle",
  theme: e,
  cloud: t,
  active: r = !1,
  activeTone: i = "neutral",
  iconOnly: o = !1,
  size: s = "default",
  revealOnHover: l = !1,
  keepLabelOnActive: c = !1,
  reserveLabel: u,
  iconRoll: a = "up",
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
  onPointerCancel: N,
  disabled: T,
  ...O
}) {
  const F = Qt(), w = e ?? (F == null ? void 0 : F.mode) ?? "light", R = t ?? Hu(F), L = jn({ px: 10, py: 6, fs: 12 }, { px: 14, py: 9, fs: 14 }), P = jn({ px: 12, py: 6, fs: 12 }, { px: 16, py: 9, fs: 14 }), W = jn({ px: 12, py: 6, fs: 12 }, { px: 16, py: 10, fs: 14 }), V = "", ae = "", ce = `${l ? "ui-reveal " : ""}ui-press inline-flex items-center font-semibold transition-colors cursor-pointer select-none whitespace-nowrap disabled:opacity-40 disabled:cursor-not-allowed`, ie = "rounded", _ = "rounded-[var(--ui-radius-btn)]", B = {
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
  }, me = {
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
  }, ee = { base: `${ae} bg-[var(--ui-btn-solid-bg)] hover:bg-[var(--ui-btn-solid-hover-bg)] border border-[color:var(--ui-btn-solid-border)] hover:border-[color:var(--ui-btn-solid-hover-border)] text-[color:var(--ui-btn-solid-text)]`, open: "bg-[var(--ui-btn-solid-hover-bg)]!" }, ke = {
    light: {
      subtle: { base: `${V} text-zinc-600 hover:bg-[var(--ui-btn-hover-bg)]`, open: "bg-[var(--ui-btn-hover-bg)]! text-zinc-900" },
      /* The primary fill is the identity header step, mode-independent (the
         app header is always dark chrome). Read from the `data-identity-accent`
         block the button carries, so a neutral modal keeps its project CTA. */
      primary: { base: `${ae} bg-[var(--ui-btn-primary-bg)] hover:bg-[var(--ui-btn-primary-hover-bg)] text-white`, open: "bg-[var(--ui-btn-primary-hover-bg)]!" },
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
      primary: { base: `${ae} bg-[var(--ui-btn-primary-bg)] hover:bg-[var(--ui-btn-primary-hover-bg)] text-white`, open: "bg-[var(--ui-btn-primary-hover-bg)]!" },
      solid: ee,
      outline: {
        base: `${V} text-zinc-300 shadow-[inset_0_0_0_1px_var(--ui-border-strong)] hover:bg-[var(--ui-btn-hover-bg)] hover:text-zinc-100`,
        open: "bg-[var(--ui-btn-hover-bg)]! text-zinc-100"
      },
      "danger-ghost": { base: `${V} text-red-400 hover:bg-rose-950/40`, open: "bg-rose-950/40!" }
    }
  }, ge = O["data-state"] === "open", Ee = ke[w][n], Oe = n === "primary" || n === "solid" ? P : n.startsWith("tab") ? W : L, Le = qe ? { padding: "8px 12px", fontSize: "14px", lineHeight: "20px", border: "1px solid transparent" } : { padding: "6px 8px", fontSize: "12px", lineHeight: "16px", border: "1px solid transparent" }, Ce = q(6, 8, ut()), H = q(28, 40, ut()), re = R === "emerald" ? "emerald" : R ? "blue" : null, Q = t === "emerald" ? "emerald" : t ? "blue" : (F == null ? void 0 : F.identityAccent) ?? "zinc", xe = "bg-[var(--ui-btn-active-bg)]! text-[color:var(--ui-btn-active-text)]!", Se = {
    info: "bg-blue-600! hover:bg-blue-500! text-white!",
    success: "bg-emerald-600! hover:bg-emerald-500! text-white!",
    warning: "bg-amber-500! hover:bg-amber-400! text-zinc-950!",
    danger: "bg-rose-600! hover:bg-rose-500! text-white!"
  };
  let Ie;
  if (n === "tab") {
    const E = B[w];
    Ie = `${ie} ${r ? re ? K[re].active : E.active : re ? K[re][w === "light" ? "inactiveLight" : "inactiveDark"] : E.inactive}`;
  } else if (n === "tab-header") {
    const E = re ? r ? A[re].active : A[re].inactive : r ? me.active : me.inactive;
    Ie = `${ie} ${E} ${ge ? re ? A[re].open : me.open : ""}`;
  } else
    Ie = `${_} ${Ee.base} ${ge ? Ee.open : ""}`, r && (Ie = `${Ie} ${i === "neutral" ? xe : Se[i]}`);
  const Ae = !!d && !o, gt = o ? { width: H, height: H, padding: 0, gap: 0 } : s === "minimal" ? { ...Le, gap: Ae ? 0 : Ce } : { ...Oe, gap: Ae ? 0 : Ce }, Ve = eo(() => {
  }, T);
  return /* @__PURE__ */ p(
    "button",
    {
      type: v,
      "data-mode": w,
      "data-accent": F == null ? void 0 : F.accent,
      "data-surface": F == null ? void 0 : F.surface,
      "data-identity-accent": Q,
      className: `${ce} ${o ? "justify-center" : ""} ${Ae ? "group" : ""} ${Ie} ${y}`,
      "aria-pressed": r && !n.startsWith("tab") ? !0 : void 0,
      "data-active": r || void 0,
      style: gt,
      disabled: T,
      onPointerDown: (E) => {
        Ve.onPointerDown(E), C == null || C(E);
      },
      onPointerUp: (E) => {
        Ve.onPointerUp(E), k == null || k(E);
      },
      onPointerCancel: (E) => {
        Ve.onPointerCancel(), N == null || N(E);
      },
      onClick: (E) => x == null ? void 0 : x(E),
      ...O,
      children: o ? b : /* @__PURE__ */ p(
        Xl,
        {
          icon: d,
          collapse: f,
          iconWithLabel: h,
          coarseReveal: m,
          active: r && (n.startsWith("tab") || c),
          gap: Ce,
          reserve: u,
          roll: a,
          children: b
        }
      )
    }
  );
}
function Bi({
  checked: n,
  indeterminate: e = !1,
  disabled: t = !1,
  indicator: r = "box",
  size: i,
  className: o = ""
}) {
  const s = ut(), l = i ?? q(14, 18, s);
  return r === "check" ? /* @__PURE__ */ p(
    "span",
    {
      "data-selection-check": "check",
      className: `inline-flex shrink-0 items-center justify-center ${t ? "opacity-40" : ""} ${o}`,
      style: { width: l, height: l },
      "aria-hidden": !0,
      children: e ? /* @__PURE__ */ p($a, { size: l, strokeWidth: 2.5, className: "text-[color:var(--ui-check-accent)]" }) : n ? /* @__PURE__ */ p(Dr, { size: l, strokeWidth: 2.5, className: "text-[color:var(--ui-check-accent)]" }) : null
    }
  ) : /* @__PURE__ */ p(
    "span",
    {
      "data-selection-check": "box",
      className: `inline-flex shrink-0 items-center justify-center ${t ? "opacity-40" : ""} ${o}`,
      "aria-hidden": !0,
      children: /* @__PURE__ */ p(Yo, { checked: n, indeterminate: e, size: l })
    }
  );
}
function Ql({
  count: n,
  max: e,
  hiddenCount: t = 0,
  onClear: r,
  hero: i,
  clear: o = !0,
  theme: s,
  className: l = ""
}) {
  const c = ut(), u = q(10, 14, c), a = q(6, 9, c), d = q(11, 13, c), f = s === "light" ? "light" : "dark", h = s === "emerald" ? "emerald" : s === "blue" ? !0 : void 0, m = e !== void 0 ? `${n} of ${e} selected` : `${n} selected`;
  return /* @__PURE__ */ I(
    "div",
    {
      "data-selection-footer": !0,
      className: `shrink-0 flex items-center gap-2 border-t border-[color:var(--ui-menu-border)] ${l}`,
      style: {
        padding: `${a}px ${u}px`,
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
          At,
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
          At,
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
function fn(n) {
  return !!n.isComposing || n.keyCode === 229;
}
const Jo = Nn("dark"), Uo = () => Cn(Jo), Go = Nn({ "data-theme": "dark" }), rd = () => Cn(Go);
function Xo() {
  const n = ut();
  return {
    padding: `${q(8, 12, n)}px ${q(12, 16, n)}px`,
    fontSize: `${q(12, 14, n)}px`,
    lineHeight: `${q(18, 22, n)}px`
  };
}
function id() {
  const n = ut();
  return {
    paddingLeft: `${q(12, 16, n) + q(10, 14, n)}px`
  };
}
function Zl() {
  const n = ut();
  return {
    padding: `${q(6, 9, n)}px ${q(12, 16, n)}px ${q(2, 3, n)}px`,
    fontSize: `${q(10, 11, n)}px`,
    lineHeight: `${q(14, 16, n)}px`
  };
}
const od = (n) => n ? "px-4 py-3 text-sm" : "px-3 py-2 text-xs", Rs = (n) => n ? "px-3 pt-3 pb-2" : "px-3 pt-2 pb-1", sd = (n) => n ? "text-xs" : "text-[10px]";
function ai(n) {
  const e = qe && Al() > 0;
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
    headerPad: Rs(e),
    headerText: `${Rs(e)} font-semibold uppercase tracking-wider ${sd(e)} ui-label`,
    // Item padding
    itemPad: od(e),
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
function ec(n) {
  const e = [];
  return dt.Children.forEach(n, (t) => {
    if (typeof t == "string" || typeof t == "number")
      e.push(String(t));
    else if (dt.isValidElement(t)) {
      const r = t.props.children;
      (typeof r == "string" || typeof r == "number") && e.push(String(r));
    }
  }), e.join(" ").trim();
}
const Qo = Nn({ chain: [], setChain: () => {
}, morph: !0, keyboardOpened: null, setKeyboardOpened: () => {
} }), ui = Nn(null), Zo = () => Cn(ui), tc = Nn({ query: "", setQuery: () => {
} }), ld = () => Cn(tc), nc = Nn(null), cd = () => Cn(nc), ad = () => !0;
function no(n) {
  const e = S([]), [t, r] = ne(-1), [i, o] = ne(!1), [s, l] = ne(0), c = Z((f) => (e.current = [...e.current, f], l((h) => h + 1), () => {
    e.current = e.current.filter((h) => h !== f), l((h) => h + 1);
  }), []), u = Z((f, h) => {
    r(f), o(h === "pointer");
  }, []), a = Z(() => {
    o((f) => f && (r(-1), !1));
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
    register: c,
    setHighlighted: u,
    pointerLeave: a
  }), [t, i, s, c, u, a, n]);
}
function rc(n) {
  const e = Zo(), t = S(e);
  t.current = e;
  const r = S(null);
  le(() => {
    var c, u;
    const l = { label: n.label(), activate: n.activate, group: ((c = n.group) == null ? void 0 : c.trim()) || void 0, itemId: n.itemId };
    return r.current = l, (u = t.current) == null ? void 0 : u.register(l);
  }, []);
  const i = e && r.current ? e.items.indexOf(r.current) : -1, o = !!e && !n.disabled && i >= 0 && i === e.highlightedIndex;
  return { api: e, myIndex: i, highlighted: o, setPointer: (l) => {
    !n.disabled && e && l >= 0 && e.setHighlighted(l, "pointer");
  } };
}
function es(n, e, t, r) {
  const i = S(-1);
  i.current = e.highlightedIndex;
  const o = S(e);
  o.current = e;
  const s = S(n);
  s.current = n;
  const l = S(r);
  l.current = r;
  const c = S({ text: "", time: 0 }), u = S(!1);
  u.current || (u.current = !0, t.current = (a) => {
    var y, v, b, x, C, k;
    if (!s.current) return;
    const d = (y = l.current) == null ? void 0 : y.onSelectAll;
    if (d && (a.metaKey || a.ctrlKey) && a.key.toLowerCase() === "a") {
      a.preventDefault(), a.stopImmediatePropagation(), d();
      return;
    }
    const f = a.target;
    if (!!f && !!f.closest("input, textarea, [contenteditable]") && (a.key.length === 1 || a.key === "Enter" || a.key === "Escape")) {
      const N = (b = (v = l.current) == null ? void 0 : v.onFieldKey) == null ? void 0 : b.call(v, a);
      (!!((x = l.current) != null && x.onFieldKey) || o.current.items.length > 0) && (a.stopImmediatePropagation(), N && a.preventDefault());
      return;
    }
    const m = o.current.items;
    if (m.length !== 0) {
      if (a.key === "ArrowDown" || a.key === "ArrowUp") {
        a.preventDefault(), a.stopImmediatePropagation();
        const N = a.key === "ArrowDown" ? 1 : -1, T = (i.current + N + m.length) % m.length;
        o.current.setHighlighted(T, "keyboard");
      } else if (a.key === "ArrowRight") {
        a.preventDefault(), a.stopImmediatePropagation();
        const N = i.current;
        N >= 0 && N < m.length && m[N].submenu && m[N].activate();
      } else if (a.key === "ArrowLeft")
        a.preventDefault(), a.stopImmediatePropagation(), (k = (C = l.current) == null ? void 0 : C.onCloseSub) == null || k.call(C);
      else if (a.key === "Enter" || a.key === " ") {
        a.preventDefault(), a.stopImmediatePropagation();
        const N = i.current;
        N >= 0 && N < m.length && m[N].activate();
      } else if (a.key.length === 1 && !a.ctrlKey && !a.metaKey && !a.altKey) {
        a.preventDefault(), a.stopImmediatePropagation();
        const N = Date.now(), T = (N - c.current.time > 500 ? "" : c.current.text) + a.key.toLowerCase();
        if (c.current = { text: T, time: N }, !T) return;
        const O = i.current + 1;
        for (let F = 0; F < m.length; F++) {
          const w = (O + F) % m.length;
          if (m[w].label.toLowerCase().startsWith(T)) {
            o.current.setHighlighted(w, "keyboard");
            return;
          }
        }
      }
    }
  });
}
function ts(n, e, t, r, i, o, s) {
  const l = S(e);
  l.current = e;
  const c = S(n);
  c.current = n;
  const u = S(i);
  u.current = i;
  const a = S(s == null ? void 0 : s.ignoreFields);
  a.current = s == null ? void 0 : s.ignoreFields;
  const d = S(s == null ? void 0 : s.selectAll);
  d.current = s == null ? void 0 : s.selectAll;
  const f = S(!1);
  f.current || (f.current = !0, o.current = (h) => {
    if (!c.current || u.current) return;
    const m = r.current;
    if (m && m.contains(h.target)) return;
    if (d.current && (h.metaKey || h.ctrlKey) && h.key.toLowerCase() === "a") {
      h.preventDefault(), h.stopImmediatePropagation(), t.current(h);
      return;
    }
    if (a.current) {
      const v = h.target;
      if (v && v.closest("input, textarea, [contenteditable]")) return;
    }
    l.current.items.length === 0 || !(h.key === "ArrowDown" || h.key === "ArrowUp" || h.key === "ArrowLeft" || h.key === "ArrowRight" || h.key === "Enter" || h.key === " " || h.key.length === 1 && !h.ctrlKey && !h.metaKey && !h.altKey) || (h.preventDefault(), h.stopImmediatePropagation(), t.current(h));
  });
}
function ns(n, e) {
  const t = S(n);
  t.current = n;
  const r = S(!1);
  r.current || (r.current = !0, e.current = (i) => {
    if (!t.current) return;
    const o = i.currentTarget, s = o.querySelector("[data-menu-items]") ?? o;
    s.scrollHeight > s.clientHeight && (i.preventDefault(), s.scrollTop += i.deltaY);
  });
}
function vi({ edge: n, show: e }) {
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
function di({
  open: n,
  onClose: e,
  onOpenChange: t,
  trigger: r,
  align: i = "left",
  width: o,
  theme: s,
  children: l,
  morph: c = !0,
  contentClassName: u,
  maxMenuHeight: a,
  initialHighlightIndex: d,
  searchable: f = !1,
  searchPlaceholder: h,
  searchIcon: m,
  searchFilter: y,
  searchValue: v,
  onSearchValueChange: b,
  multiple: x
}) {
  const C = Qt(), k = Wl(s, C), N = k.theme, [T, O] = ne([]), [F, w] = ne(null), R = $r(), L = Ko(), P = S(null), W = S(null), V = S(n);
  V.current = n;
  const [ae, ce] = ne(n), [ie, _] = ne(""), B = f && v !== void 0, K = B ? v : ie, me = B ? b ?? (() => {
  }) : _, A = S(v ?? "");
  le(() => {
    n || (A.current = v ?? "");
  }, [n, v]);
  const ee = B && K === A.current ? "" : K, ke = Ur(), ge = S(null), Ee = ut(), Oe = {
    padding: `${q(8, 12, Ee)}px ${q(12, 16, Ee)}px`,
    fontSize: `${q(12, 14, Ee)}px`
  }, [Le, Ce] = ne(0), H = f && !B;
  le(() => {
    var Je;
    if (!H || !n) return;
    const $ = (Je = W.current) == null ? void 0 : Je.querySelector("[data-menu-items]");
    if (!$) return;
    const X = () => Ce($.offsetWidth - $.clientWidth);
    X();
    const Ne = new ResizeObserver(X);
    return Ne.observe($), () => Ne.disconnect();
  }, [n, H, K]);
  const re = Ye(() => {
    if (!f) return;
    const $ = ee.trim().toLowerCase();
    return $ ? (X) => {
      var Ne;
      return y ? y($, X.label, X.group) : X.label.toLowerCase().includes($) || (((Ne = X.group) == null ? void 0 : Ne.toLowerCase().includes($)) ?? !1);
    } : ad;
  }, [ee, f, y]), Q = no(re), xe = f && ee.trim() !== "" && Q.items.length === 0, Se = !!x, Ie = H || Se, Ae = Q.allItems.map(($) => $.itemId).filter(($) => !!$), gt = Q.items.map(($) => $.itemId).filter(($) => !!$), Ve = Yl({
    mode: "draft",
    selectedIds: (x == null ? void 0 : x.selectedIds) ?? Ul,
    itemIds: Ae,
    visibleIds: gt,
    max: x == null ? void 0 : x.max,
    disabledIds: x == null ? void 0 : x.disabledIds,
    indicator: x == null ? void 0 : x.indicator,
    onCommit: x == null ? void 0 : x.onCommit
  }), E = S(Ve.reset);
  E.current = Ve.reset;
  const U = typeof (x == null ? void 0 : x.commitLabel) == "function" ? x.commitLabel(Ve.count) : (x == null ? void 0 : x.commitLabel) ?? `Select ${Ve.count}`;
  le(() => {
    if (n)
      return ce(!0), B || _(""), Q.setHighlighted(d ?? -1, "keyboard"), E.current(), _l(() => {
        t == null || t(!1), e == null || e();
      });
    O([]);
  }, [n, d, t, e]), le(() => {
    if (!n || !L) return;
    const $ = (X) => {
      if (X.pointerType !== "touch") return;
      const Ne = X.target;
      Ne && (W.current && W.current.contains(Ne) || P.current && P.current.contains(Ne) || Ne instanceof Element && Ne.closest('[role="menu"], [data-radix-menu-content], [data-radix-popper-content-wrapper]') || (t == null || t(!1), e == null || e()));
    };
    return L.addEventListener("pointerdown", $, { capture: !0 }), () => L.removeEventListener("pointerdown", $, { capture: !0 });
  }, [n, L, t, e]);
  const fe = Z(() => {
    const $ = P.current;
    if (!$) return null;
    const X = $.getBoundingClientRect();
    return { left: X.left, top: X.top, width: X.width, height: X.height };
  }, []), ze = Zi({
    visible: n,
    morph: c,
    anchor: fe,
    onClosed: () => ce(!1)
  }), we = S(() => {
  }), ue = S(() => {
  }), oe = S(() => {
  }), Pe = Z(($) => {
    if ($.key === "Enter") {
      if (fn($)) return !0;
      const X = Q.highlightedIndex, Ne = Q.items[X >= 0 ? X : 0];
      return Ne == null || Ne.activate(), !0;
    }
    return $.key === "Escape" ? (t == null || t(!1), e == null || e(), !0) : !1;
  }, [Q, t, e]);
  es(n && T.length === 0, Q, we, {
    onFieldKey: Pe,
    onSelectAll: Se ? () => Ve.setAll(!0) : void 0
  }), ns(n, ue), ts(n, Q, we, W, T.length > 0, oe, {
    ignoreFields: B,
    selectAll: Se
  });
  const Xe = S(null), ft = Z(($) => {
    var X;
    if ($) {
      $.addEventListener("keydown", we.current, { capture: !0 }), $.addEventListener("wheel", ue.current, { passive: !1 });
      const Ne = $.ownerDocument;
      Xe.current = Ne, Ne.addEventListener("keydown", oe.current, { capture: !0 }), $e(!0);
    } else
      (X = Xe.current) == null || X.removeEventListener("keydown", oe.current, { capture: !0 }), Xe.current = null, $e(!1);
    W.current = $, ze($);
  }, [ze]), [st, j] = ne({ top: 0, left: 0, maxH: Lu, side: "bottom", ready: !1 }), [de, Be] = ne(0), [De, $e] = ne(!1);
  le(() => {
    n && P.current && Be(P.current.getBoundingClientRect().width);
  }, [n]), Fl({
    anchorRef: P,
    panelRef: W,
    open: n && De,
    maxHeight: a,
    onPosition: j
  });
  const [Wt, an] = ne({ top: !1, bottom: !1 });
  le(() => {
    if (!n || !De) {
      an((ht) => ht.top || ht.bottom ? { top: !1, bottom: !1 } : ht);
      return;
    }
    const $ = W.current;
    if (!$) return;
    const X = Ie ? $.querySelector("[data-menu-items]") : $;
    if (!X) return;
    const Ne = (ht, It) => {
      an((Ft) => Ft.top === ht && Ft.bottom === It ? Ft : { top: ht, bottom: It });
    }, Je = () => {
      Ne(
        X.scrollTop > 1,
        X.scrollTop + X.clientHeight < X.scrollHeight - 1
      );
    };
    Je(), X.addEventListener("scroll", Je, { passive: !0 });
    const Me = typeof ResizeObserver < "u" ? new ResizeObserver(Je) : null;
    Me == null || Me.observe(X);
    const et = typeof MutationObserver < "u" ? new MutationObserver(Je) : null;
    et == null || et.observe(X, { childList: !0, subtree: !0, attributes: !0, attributeFilter: ["style", "hidden"] });
    const Qe = X.ownerDocument.defaultView;
    return Qe == null || Qe.addEventListener("resize", Je), () => {
      X.removeEventListener("scroll", Je), Me == null || Me.disconnect(), et == null || et.disconnect(), Qe == null || Qe.removeEventListener("resize", Je);
    };
  }, [n, De, Ie, st.maxH, st.ready, st.top, st.left, ie]), le(() => {
    var $;
    if (st.ready && n) {
      if (f) {
        ($ = ge.current ?? P.current) == null || $.focus();
        return;
      }
      const X = W.current;
      X && X.ownerDocument.activeElement !== X && !X.contains(X.ownerDocument.activeElement) && X.focus();
    }
  }, [st.ready, n, f]), le(() => {
    if (!n || !f) return;
    if (Q.items.length === 0) {
      Q.highlightedIndex !== -1 && Q.setHighlighted(-1, "keyboard");
      return;
    }
    const $ = Q.highlightedIndex;
    ($ < 0 || $ >= Q.items.length) && Q.setHighlighted(0, "keyboard");
  }, [n, K, f, Q.items.length]), ot(() => {
    var X;
    if (!n || Q.highlightedIndex < 0 || Q.pointerDriven) return;
    const $ = (X = W.current) == null ? void 0 : X.querySelector(`[data-ei="${Q.highlightedIndex}"]`);
    In($, "nearest");
  }, [n, Q.highlightedIndex, Q.pointerDriven]);
  const en = Z(($) => {
    if (!(!$ && !V.current)) {
      if (!$ && We.current) {
        if (B) return;
        Ze.current = !0;
      }
      t ? t($) : $ || e == null || e();
    }
  }, [t, e]), qt = S(ae);
  qt.current = ae;
  const We = S(!1), Ze = S(!1), Mt = Z(() => {
    if (!V.current && qt.current) {
      if (Ze.current) {
        Ze.current = !1, We.current = !1;
        return;
      }
      t == null || t(!0);
    }
  }, [t]), wt = dt.isValidElement(r) ? r : null, lt = S(!1), tn = Z(() => {
    const $ = P.current;
    $ && (lt.current = !0, $.focus(), setTimeout(() => {
      lt.current = !1;
    }, 0));
  }, []), Ot = wt ? dt.cloneElement(wt, {
    ref: ($) => {
      P.current = $;
      const X = wt.props.ref;
      typeof X == "function" ? X($) : X && (X.current = $);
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
      "aria-activedescendant": n && Q.highlightedIndex >= 0 ? `${ke}-opt-${Q.highlightedIndex}` : void 0
    } : {},
    onPointerDownCapture: ($) => {
      var X, Ne;
      (Ne = (X = wt.props).onPointerDownCapture) == null || Ne.call(X, $), We.current = !0, Ze.current = !1, setTimeout(() => {
        We.current = !1;
      }, 0);
    },
    onPointerDown: ($) => {
      var X, Ne;
      if ((Ne = (X = wt.props).onPointerDown) == null || Ne.call(X, $), B) {
        $.preventDefault();
        const Je = V.current;
        Je || t == null || t(!0);
        const Me = P.current;
        Me == null || Me.focus(), !Je && Me instanceof HTMLInputElement && Me.select();
      } else !V.current && qt.current && !Ze.current && (t == null || t(!0));
    },
    /* Space is a printable search character, but Radix treats it as the
       trigger's open/close key. Keep it in the field. */
    onKeyDownCapture: ($) => {
      var X, Ne;
      (Ne = (X = wt.props).onKeyDownCapture) == null || Ne.call(X, $), B && $.key === " " && $.stopPropagation();
    },
    onClick: ($) => {
      var X, Ne;
      (Ne = (X = wt.props).onClick) == null || Ne.call(X, $), Mt();
    },
    /* A kit-driven focus restore is not a user focus (see above). */
    onFocus: ($) => {
      var X, Ne;
      if (lt.current) {
        lt.current = !1;
        return;
      }
      (Ne = (X = wt.props).onFocus) == null || Ne.call(X, $);
    },
    /* Focus leaving the field ends the search session: Tab (or any focus
       move that does not land in the panel) must close the list, not leave
       an orphan panel floating with the keyboard elsewhere. The panel's
       own focused row is legitimate — keep it open for the pending click. */
    onBlur: ($) => {
      var Ne, Je, Me, et;
      if ((Je = (Ne = wt.props).onBlur) == null || Je.call(Ne, $), !B || !V.current) return;
      const X = $.relatedTarget;
      X && ((Me = W.current) != null && Me.contains(X) || (et = P.current) != null && et.contains(X)) || setTimeout(() => {
        var It;
        const Qe = P.current;
        if (!Qe || !V.current) return;
        const ht = Qe.ownerDocument.activeElement;
        ht && (Qe.contains(ht) || (It = W.current) != null && It.contains(ht)) || (t == null || t(!1), e == null || e());
      }, 0);
    },
    /* Combobox mode (externalSearch): the trigger field IS the search box,
       so it also drives the menu's keyboard — arrows move the single
       highlight and Enter activates the highlighted (or first visible)
       row. Filtering itself follows the VALUE (see filterQuery), so no
       input method is special-cased here. */
    onKeyDown: ($) => {
      var X, Ne;
      if ((Ne = (X = wt.props).onKeyDown) == null || Ne.call(X, $), !(!B || !V.current)) {
        if ($.key === "ArrowDown" || $.key === "ArrowUp") {
          $.preventDefault();
          const Je = Q.items;
          if (Je.length === 0) return;
          const Me = $.key === "ArrowDown" ? 1 : -1, et = (Q.highlightedIndex + Me + Je.length) % Je.length;
          Q.setHighlighted(et, "keyboard");
        } else if ($.key === "Enter") {
          if ($.preventDefault(), fn($)) return;
          const Je = Q.highlightedIndex, Me = Q.items[Je >= 0 ? Je : 0];
          Me == null || Me.activate();
        }
      }
    }
  }) : r, Vt = /* @__PURE__ */ I("div", { "data-menu-search-empty": !0, className: "px-3 py-3 text-center", children: [
    /* @__PURE__ */ I("div", { className: "text-xs font-medium text-[color:var(--ui-text-muted)]", children: [
      "No matches for “",
      ee.trim(),
      "”"
    ] }),
    /* @__PURE__ */ p("div", { className: "mt-0.5 text-[10px] text-[color:var(--ui-text-faint)]", children: "Try a different search." })
  ] }), Yt = `ui-menu rounded-lg shadow-xl z-[200] p-1 flex flex-col select-none max-h-[calc(100dvh-16px)] min-w-0 ${Ie ? "overflow-hidden" : "overflow-y-auto scrollbar-custom"}`;
  return le(() => {
    if (!n || !De) return;
    const $ = W.current;
    if (!$) return;
    const X = $.querySelector("[data-menu-items]") ?? $;
    return Vo(X);
  }, [n, De, Ie]), /* @__PURE__ */ I(at.Root, { open: n || ae, onOpenChange: en, modal: !1, children: [
    /* @__PURE__ */ p(at.Trigger, { asChild: !0, children: Ot }),
    /* @__PURE__ */ p(at.Portal, { container: R ?? void 0, children: /* @__PURE__ */ p(Jo.Provider, { value: N, children: /* @__PURE__ */ p(Go.Provider, { value: k.attrs, children: /* @__PURE__ */ p(Qo.Provider, { value: { chain: T, setChain: O, morph: c, keyboardOpened: F, setKeyboardOpened: w }, children: /* @__PURE__ */ p(ui.Provider, { value: Q, children: /* @__PURE__ */ p(tc.Provider, { value: { query: K, setQuery: me }, children: /* @__PURE__ */ p(Jl.Provider, { value: Se ? Ve : null, children: /* @__PURE__ */ p(nc.Provider, { value: ke, children: /* @__PURE__ */ I(
      at.Content,
      {
        id: `${ke}-content`,
        ref: ft,
        tabIndex: B ? void 0 : -1,
        ...k.attrs,
        "data-ui-fixed": !0,
        className: `${Yt} ${o || ""} ${u || ""}`,
        style: {
          touchAction: "manipulation",
          position: "fixed",
          left: st.left,
          top: st.top,
          /* No width class: the menu sizes to its CONTENT (text must
             never clip) but never narrower than the trigger — the
             min-width floor keeps the trigger-matched look. */
          minWidth: o ? void 0 : de || void 0,
          maxHeight: st.maxH,
          visibility: st.ready ? "visible" : "hidden"
        },
        onPointerLeave: Q.pointerLeave,
        onPointerDownOutside: ($) => {
          const X = $.target;
          X != null && X.closest('[role="menu"], [data-radix-menu-content]') && $.preventDefault(), X && P.current && P.current.contains(X) && $.preventDefault();
        },
        onInteractOutside: ($) => {
          $.type === "dismissableLayer.focusOutside" && T.length > 0 && $.preventDefault();
        },
        onFocusCapture: B ? ($) => {
          $.target === $.currentTarget && ($.stopPropagation(), tn());
        } : void 0,
        onFocusOutside: B ? ($) => {
          var Ne;
          const X = $.target;
          X && (X === P.current || (Ne = P.current) != null && Ne.contains(X)) && $.preventDefault();
        } : void 0,
        onCloseAutoFocus: B ? ($) => {
          $.preventDefault(), tn();
        } : void 0,
        children: [
          H && /* @__PURE__ */ p("div", { className: "shrink-0 px-0 pt-1 pb-1", style: { paddingRight: Le }, children: /* @__PURE__ */ I("div", { "data-menu-search": !0, className: "ui-item ui-item-highlighted flex items-center gap-2 rounded", style: Oe, children: [
            m !== null && /* @__PURE__ */ p("span", { "data-menu-search-icon": !0, className: "ui-icon w-3.5 h-3.5 shrink-0 flex items-center justify-center [&>svg]:w-full [&>svg]:h-full", children: m === void 0 ? /* @__PURE__ */ p(Gr, {}) : m }),
            /* @__PURE__ */ p(
              "input",
              {
                ref: ge,
                value: K,
                onChange: ($) => me($.target.value),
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
                  me(""), ($ = ge.current) == null || $.focus();
                },
                children: /* @__PURE__ */ p(ir, { className: "w-3.5 h-3.5" })
              }
            ) : /* @__PURE__ */ p("span", { className: "w-3.5 h-3.5 shrink-0" })
          ] }) }),
          Ie ? /* @__PURE__ */ I("div", { "data-menu-items": !0, className: "flex-1 min-h-0 overflow-y-auto scrollbar-custom flex flex-col", children: [
            /* @__PURE__ */ p(vi, { edge: "top", show: Wt.top }),
            l,
            xe && Vt,
            /* @__PURE__ */ p(vi, { edge: "bottom", show: Wt.bottom })
          ] }) : /* @__PURE__ */ I(bt, { children: [
            /* @__PURE__ */ p(vi, { edge: "top", show: Wt.top }),
            l,
            xe && Vt,
            /* @__PURE__ */ p(vi, { edge: "bottom", show: Wt.bottom })
          ] }),
          Se && (x == null ? void 0 : x.footer) !== !1 && /* @__PURE__ */ p(
            Ql,
            {
              count: Ve.count,
              max: x == null ? void 0 : x.max,
              hiddenCount: (x == null ? void 0 : x.hiddenNote) === !1 ? 0 : Ve.hiddenCount,
              clear: (x == null ? void 0 : x.clear) !== !1,
              theme: N,
              onClear: Ve.clear,
              hero: {
                label: U,
                onClick: () => {
                  Ve.commit(), en(!1);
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
function ud({
  item: n,
  isActive: e,
  itemSize: t,
  itemRender: r,
  closeOnSelect: i,
  onSelect: o,
  d: s
}) {
  const l = eo(() => o(n.id));
  return /* @__PURE__ */ p(
    at.Item,
    {
      style: t,
      className: `flex-1 min-w-0 rounded outline-none cursor-pointer flex items-center ${s.rowText} ${e ? "" : s.rowTextHover}`,
      onSelect: (c) => {
        if (l.takeGhost()) {
          c.preventDefault();
          return;
        }
        if (l.suppressSelect()) {
          i || c.preventDefault();
          return;
        }
        i || c.preventDefault(), o(n.id);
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
function dd({
  open: n,
  onClose: e,
  items: t,
  activeId: r,
  onSelect: i,
  onRename: o,
  onDuplicate: s,
  onDelete: l,
  onCreate: c,
  onImport: u,
  onExport: a,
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
  minItems: N = 1,
  itemRender: T,
  morph: O = !0,
  contentClassName: F
}) {
  const w = ai(), R = Xo(), [L, P] = ne(null), [W, V] = ne(""), [ae, ce] = ne(null), ie = S(W);
  ie.current = W;
  const _ = S(null), B = S(null), [K, me] = ne(null), A = Z((H) => {
    B.current = H, me(H);
  }, []), ee = ql({
    open: n,
    scroller: () => B.current,
    row: () => {
      var H;
      return ((H = B.current) == null ? void 0 : H.querySelector('[data-active="1"]')) ?? null;
    }
  });
  le(() => {
    if (!n) return;
    const H = (Q) => {
      var E, U;
      const xe = Q.target;
      if (xe && xe.closest("input, textarea, [contenteditable]")) {
        if (L && xe === _.current)
          if (Q.key === "Enter") {
            if (Q.preventDefault(), Q.stopImmediatePropagation(), fn(Q)) return;
            ge();
          } else Q.key === "Escape" && (Q.preventDefault(), Q.stopImmediatePropagation(), Ee());
        return;
      }
      const Se = (E = B.current) == null ? void 0 : E.closest(".ui-menu");
      if (!Se || !Se.contains(Q.target)) return;
      const Ie = Se.ownerDocument, Ae = [...Se.querySelectorAll('[data-im-row] > [role="menuitem"]:first-child')], gt = [...Se.querySelectorAll(':scope > div:last-child > [role="menuitem"]')], Ve = [...Ae, ...gt];
      if (Q.key === "ArrowDown" || Q.key === "ArrowUp") {
        Q.preventDefault(), Q.stopImmediatePropagation();
        const fe = Ie.activeElement;
        let ze = fe ? Ve.indexOf(fe) : -1;
        if (ze < 0 && fe) {
          const Pe = fe.closest("[data-im-row]"), Xe = Pe == null ? void 0 : Pe.querySelector('[role="menuitem"]:first-child');
          Xe && (ze = Ae.indexOf(Xe));
        }
        const we = Q.key === "ArrowDown" ? 1 : -1, ue = ze < 0 ? we === 1 ? 0 : Ve.length - 1 : (ze + we + Ve.length) % Ve.length, oe = Ve[ue];
        oe == null || oe.focus({ preventScroll: !0 }), In((oe == null ? void 0 : oe.closest("[data-im-row]")) ?? oe, "nearest", B.current);
        return;
      }
      if (Q.key === "ArrowLeft" || Q.key === "ArrowRight") {
        const fe = Ie.activeElement, ze = fe == null ? void 0 : fe.closest("[data-im-row]");
        if (!ze) return;
        Q.preventDefault(), Q.stopImmediatePropagation();
        const we = [...ze.querySelectorAll('[role="menuitem"]')].slice(1);
        if (we.length === 0) return;
        const ue = fe && ze.contains(fe) ? we.indexOf(fe) : -1, oe = Q.key === "ArrowRight" ? 1 : -1, Pe = ue < 0 ? 0 : (ue + oe + we.length) % we.length;
        (U = we[Pe]) == null || U.focus({ preventScroll: !0 });
        return;
      }
    }, re = (K == null ? void 0 : K.ownerDocument) ?? null;
    return re == null || re.addEventListener("keydown", H, { capture: !0 }), () => re == null ? void 0 : re.removeEventListener("keydown", H, { capture: !0 });
  }, [n, L, K]), le(() => {
    if (!L) return;
    const H = t.find((Se) => Se.id === L);
    H && !W && V(H.name);
    const re = requestAnimationFrame(() => {
      const Se = _.current;
      Se && (Se.focus(), Se.select());
    });
    let Q = 0;
    const xe = window.setInterval(() => {
      const Se = _.current;
      if (Q++, !Se || Q > 12) {
        clearInterval(xe);
        return;
      }
      Se.ownerDocument.activeElement !== Se && (Se.focus(), Se.select());
    }, 50);
    return () => {
      cancelAnimationFrame(re), clearInterval(xe);
    };
  }, [L]), le(() => {
    if (L) {
      const H = t.find((re) => re.id === L);
      H && !W && V(H.name);
    }
  }, [L, t]);
  const ke = (H, re) => {
    ce(null), P(H), V(re);
  }, ge = () => {
    if (!L) return;
    const H = ie.current.trim(), re = t.some((xe) => xe.id === L);
    if (!H) {
      if (!re) {
        const xe = o(L, H);
        if (typeof xe == "string" && xe) {
          ce(xe);
          return;
        }
      }
      P(null), V(""), ce(null);
      return;
    }
    const Q = o(L, H);
    if (typeof Q == "string" && Q) {
      ce(Q);
      return;
    }
    ce(null), P(null), V("");
  }, Ee = () => {
    P(null), V(""), ce(null);
  }, Oe = C || x.replace(/S$/, "").replace(/s$/, ""), Ce = !!L && !t.some((H) => H.id === L) && L ? [...t, { id: L, name: "" }] : t;
  return /* @__PURE__ */ I(di, { open: n, onOpenChange: (H) => {
    if (H)
      P(null), V(""), ce(null);
    else {
      const re = !!L && t.some((Q) => Q.id === L);
      L && re && W.trim() && o(L, W.trim()), P(null), V(""), ce(null);
    }
    (!H || !m) && e(H);
  }, width: "w-80", theme: y, align: v, trigger: k, morph: O, contentClassName: F, children: [
    /* @__PURE__ */ p("div", { className: `shrink-0 ${w.headerText}`, children: x }),
    /* @__PURE__ */ p("div", { ref: A, "data-im-list": !0, onPointerEnter: ee.engage, onPointerDown: ee.engage, className: "flex-1 min-h-0 overflow-y-auto scrollbar-custom flex flex-col", children: Ce.map((H) => {
      const re = H.id === r, Q = L === H.id, xe = Q && !t.some((Ae) => Ae.id === H.id), Se = H.name.trim() || (xe ? `new ${Oe}` : "item"), Ie = !!H.builtin;
      return /* @__PURE__ */ I(dt.Fragment, { children: [
        /* @__PURE__ */ p("div", { "data-im-row": H.id, "data-active": re ? "1" : void 0, className: `scroll-my-4 flex items-center gap-1 rounded ${re || Q ? w.rowActiveBg : w.rowHoverBg} ${L && !Q ? "opacity-40 pointer-events-none" : ""}`, children: Q ? /* @__PURE__ */ I(bt, { children: [
          /* @__PURE__ */ p("div", { className: "flex-1 min-w-0 flex items-center", children: /* @__PURE__ */ p(
            "input",
            {
              ref: _,
              autoFocus: !0,
              value: W,
              "aria-label": xe ? `Name new ${Oe}` : `Rename ${Se}`,
              onChange: (Ae) => {
                V(Ae.target.value), ae && ce(null);
              },
              onKeyDown: (Ae) => {
                if (Ae.key === "Enter") {
                  if (Ae.preventDefault(), Ae.stopPropagation(), fn(Ae)) return;
                  ge();
                }
                Ae.key === "Escape" && (Ae.preventDefault(), Ae.stopPropagation(), Ee());
              },
              className: "w-full outline-none bg-transparent placeholder:text-current placeholder:opacity-50",
              style: R
            }
          ) }),
          /* @__PURE__ */ p(
            at.Item,
            {
              "aria-label": xe ? `Create ${Oe}` : `Confirm rename ${Se}`,
              title: xe ? `Create ${Oe}` : `Confirm rename ${Se}`,
              className: `shrink-0 ${w.btnSize} rounded flex items-center justify-center outline-none cursor-pointer ${w.editConfirm}`,
              onSelect: (Ae) => {
                Ae.preventDefault(), ge();
              },
              onTouchStart: () => {
              },
              children: /* @__PURE__ */ p(Dr, { className: w.btnIcon, "aria-hidden": !0 })
            }
          ),
          /* @__PURE__ */ p(
            at.Item,
            {
              "aria-label": xe ? `Cancel new ${Oe}` : `Cancel rename ${Se}`,
              title: xe ? `Cancel new ${Oe}` : `Cancel rename ${Se}`,
              className: `shrink-0 ${w.btnSize} rounded flex items-center justify-center outline-none cursor-pointer mr-1 ${w.editCancel}`,
              onSelect: (Ae) => {
                Ae.preventDefault(), Ee();
              },
              onTouchStart: () => {
              },
              children: /* @__PURE__ */ p(ir, { className: w.btnIcon, "aria-hidden": !0 })
            }
          )
        ] }) : /* @__PURE__ */ I(bt, { children: [
          /* @__PURE__ */ p(
            ud,
            {
              item: H,
              isActive: re,
              itemSize: R,
              itemRender: T,
              closeOnSelect: h,
              onSelect: i,
              d: w
            }
          ),
          !Ie && /* @__PURE__ */ I(bt, { children: [
            /* @__PURE__ */ p(
              at.Item,
              {
                "aria-label": `Rename ${Se}`,
                title: `Rename ${Se}`,
                className: `shrink-0 ${w.btnSize} rounded flex items-center justify-center outline-none cursor-pointer ${re ? w.btnActive : w.btnBase}`,
                onSelect: (Ae) => {
                  Ae.preventDefault(), ke(H.id, H.name);
                },
                onTouchStart: () => {
                },
                disabled: m,
                children: /* @__PURE__ */ p(La, { className: w.btnIcon, "aria-hidden": !0 })
              }
            ),
            s && /* @__PURE__ */ p(
              at.Item,
              {
                "aria-label": `Duplicate ${Se}`,
                title: `Duplicate ${Se}`,
                className: `shrink-0 ${w.btnSize} rounded flex items-center justify-center outline-none cursor-pointer ${re ? w.btnActive : w.btnBase}`,
                onSelect: (Ae) => {
                  Ae.preventDefault();
                  const gt = s(H.id);
                  gt && ke(gt, `${H.name} Copy`);
                },
                onTouchStart: () => {
                },
                disabled: m,
                children: /* @__PURE__ */ p(Sl, { className: w.btnIcon, "aria-hidden": !0 })
              }
            ),
            /* @__PURE__ */ p(
              at.Item,
              {
                "aria-label": `Delete ${Se}`,
                title: `Delete ${Se}`,
                className: `shrink-0 ${w.btnSize} rounded flex items-center justify-center outline-none cursor-pointer mr-1 ${t.length <= N ? w.btnDisabled : re ? w.btnDangerActive : w.btnDanger}`,
                onSelect: (Ae) => {
                  Ae.preventDefault(), l(H.id);
                },
                onTouchStart: () => {
                },
                disabled: m || t.length <= N,
                children: /* @__PURE__ */ p(No, { className: w.btnIcon, "aria-hidden": !0 })
              }
            )
          ] })
        ] }) }),
        Q && ae && /* @__PURE__ */ p(
          "p",
          {
            role: "alert",
            "data-im-error": !0,
            className: "px-3 pb-1 text-[10px] leading-tight text-[color:var(--ui-danger-text)]",
            children: ae
          }
        )
      ] }, H.id);
    }) }),
    /* @__PURE__ */ I("div", { className: `shrink-0 ${L ? "opacity-40 pointer-events-none" : ""}`, children: [
      d && /* @__PURE__ */ I(bt, { children: [
        /* @__PURE__ */ p(at.Separator, { className: w.separator }),
        /* @__PURE__ */ I(
          at.Item,
          {
            className: `w-full text-left ${w.itemPad} rounded flex items-center gap-2 transition-colors outline-none cursor-pointer select-none ${w.itemDefault} ui-row`,
            onSelect: (H) => {
              H.preventDefault(), d();
            },
            onTouchStart: () => {
            },
            disabled: m,
            children: [
              /* @__PURE__ */ p(Xr, { className: `${w.btnIcon} ${w.icon}` }),
              "Reset to Default"
            ]
          }
        )
      ] }),
      (c || u || a || f) && /* @__PURE__ */ p(at.Separator, { className: w.separator }),
      c && /* @__PURE__ */ I(
        at.Item,
        {
          className: `w-full text-left ${w.itemPad} rounded flex items-center gap-2 transition-colors outline-none cursor-pointer select-none ${w.itemDefault} ui-row`,
          onSelect: (H) => {
            H.preventDefault();
            const re = c();
            re && ke(re, "");
          },
          onTouchStart: () => {
          },
          disabled: m,
          children: [
            /* @__PURE__ */ p(Gi, { className: `${w.btnIcon} ${w.icon}` }),
            "New ",
            Oe
          ]
        }
      ),
      u && /* @__PURE__ */ I(
        at.Item,
        {
          className: `w-full text-left ${w.itemPad} rounded flex items-center gap-2 transition-colors outline-none cursor-pointer select-none ${w.itemDefault} ui-row`,
          onSelect: (H) => {
            H.preventDefault(), u();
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
      a && /* @__PURE__ */ I(
        at.Item,
        {
          className: `w-full text-left ${w.itemPad} rounded flex items-center gap-2 transition-colors outline-none cursor-pointer select-none ${w.itemDefault} ui-row`,
          onSelect: (H) => {
            H.preventDefault(), a();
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
        at.Item,
        {
          className: `w-full text-left ${w.itemPad} rounded flex items-center gap-2 transition-colors outline-none cursor-pointer select-none ${w.itemDefault} ui-row`,
          onSelect: (H) => {
            H.preventDefault(), f();
          },
          onTouchStart: () => {
          },
          disabled: m,
          children: [
            /* @__PURE__ */ p(No, { className: `${w.btnIcon} ${w.icon}` }),
            "Trash"
          ]
        }
      )
    ] })
  ] });
}
function mr({
  onClick: n,
  icon: e,
  disabled: t = !1,
  variant: r = "default",
  className: i = "",
  children: o,
  keepOpen: s = !1,
  selected: l = !1,
  rightAction: c,
  trailing: u,
  group: a,
  itemId: d
}) {
  var B;
  Uo();
  const f = ai(), h = Xo(), m = Zl(), y = S(!1), v = S(null), b = Uu(), x = !!b && d !== void 0, C = b && d !== void 0 ? b.isSelected(d) : l, k = t || (b && d !== void 0 ? !b.canToggle(d) : !1), N = () => {
    k || (b && d !== void 0 ? b.toggle(d) : n());
  }, T = eo(N, k), { myIndex: O, highlighted: F, setPointer: w, api: R } = rc({
    label: () => ec(o),
    activate: N,
    disabled: k,
    group: a,
    itemId: d
  }), { query: L } = ld(), P = L.trim() !== "" && O < 0, W = cd(), V = a == null ? void 0 : a.trim(), ae = !!V && O >= 0 && (O === 0 || ((B = R == null ? void 0 : R.items[O - 1]) == null ? void 0 : B.group) !== V), ce = V && b ? ((R == null ? void 0 : R.items) ?? []).filter((K) => K.group === V && K.itemId).map((K) => K.itemId).filter((K) => !b.isDisabled(K)) : [], ie = b && ce.length > 0 ? b.groupState(ce) : "none", _ = r === "danger" ? f.itemDanger : f.itemDefault;
  return /* @__PURE__ */ I(bt, { children: [
    ae && /* Sticky wrapper: visual only — header keeps its exact look/hover and
    the Radix Item stays its sibling (keyboard order untouched). */
    /* @__PURE__ */ p("div", { "data-sticky-header": !0, children: /* @__PURE__ */ p(
      "div",
      {
        "data-menu-group": V,
        role: "presentation",
        className: `ui-label shrink-0 select-none font-semibold uppercase tracking-wider ${b && ce.length > 0 ? "" : "pointer-events-none"}`,
        style: m,
        children: b && ce.length > 0 ? /* @__PURE__ */ I("span", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ p(
            "button",
            {
              type: "button",
              tabIndex: -1,
              "aria-label": `Select all ${V}`,
              onMouseDown: (K) => K.preventDefault(),
              onClick: () => b.toggleGroup(ce),
              className: "flex shrink-0 cursor-pointer items-center justify-center rounded pointer-events-auto",
              children: /* @__PURE__ */ p(
                Bi,
                {
                  checked: ie === "all",
                  indeterminate: ie === "some",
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
      at.Item,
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
          if (T.takeGhost()) {
            K.preventDefault();
            return;
          }
          if (T.suppressSelect()) {
            (s || x) && K.preventDefault();
            return;
          }
          if (x) {
            K.preventDefault(), b && d !== void 0 && b.toggle(d);
            return;
          }
          s && K.preventDefault(), n();
        },
        onClick: T.onClick,
        onPointerDown: T.onPointerDown,
        onPointerUp: T.onPointerUp,
        onPointerCancel: T.onPointerCancel,
        onPointerEnter: () => {
          w(O);
        },
        onTouchStart: () => {
        },
        disabled: k,
        children: [
          x && /* @__PURE__ */ p(Bi, { checked: C, disabled: k, indicator: b.indicator }),
          e && /* @__PURE__ */ p("span", { className: `${f.icon} shrink-0`, children: e }),
          /* @__PURE__ */ p("span", { className: "flex-1 truncate", children: o }),
          u && /* @__PURE__ */ p("span", { className: "shrink-0 ml-1 flex items-center", children: u }),
          c && /* @__PURE__ */ p(
            "span",
            {
              className: `shrink-0 ml-1 p-0.5 rounded ${f.rightAction}`,
              title: c.title,
              onPointerDown: (K) => {
                K.stopPropagation(), K.preventDefault(), y.current = !0, c.onClick();
              },
              onPointerUp: (K) => K.stopPropagation(),
              onClick: (K) => {
                K.stopPropagation(), K.preventDefault();
              },
              children: c.icon
            }
          )
        ]
      }
    )
  ] });
}
function ic({ id: n, label: e, icon: t, width: r, side: i = "right", children: o, contentClassName: s, touchPresentation: l }) {
  const { chain: c, setChain: u, morph: a, keyboardOpened: d, setKeyboardOpened: f } = Cn(Qo), h = c.includes(n), m = l ?? "replace", y = qe && m === "accordion", v = qe && m === "replace", b = c[c.length - 1] === n;
  Uo();
  const x = rd(), C = $r(), k = S(null), N = S(null), T = S(null), O = S(null), F = S(0), w = S(0), R = S(null), [L, P] = ne(h), [W, V] = ne(!1), ae = !h && L;
  le(() => {
    h && P(!0);
  }, [h]);
  const ce = () => u((E) => {
    const U = E.indexOf(n);
    return U >= 0 ? E.slice(0, U) : E;
  }), ie = (E, U) => {
    var Pe;
    const fe = (Pe = k.current) == null ? void 0 : Pe.ownerDocument;
    if (!fe) return;
    let ze = 0;
    const we = () => {
      fe.removeEventListener("click", ue, !0), fe.removeEventListener("pointerdown", oe, !0), ze && window.clearTimeout(ze);
    }, ue = (Xe) => {
      if (Math.hypot(Xe.clientX - E, Xe.clientY - U) > 14) {
        we();
        return;
      }
      const ft = Xe.target;
      if (ft != null && ft.closest('[role="menuitem"]')) {
        we();
        return;
      }
      Xe.preventDefault(), Xe.stopImmediatePropagation(), we();
    }, oe = () => we();
    fe.addEventListener("click", ue, !0), fe.addEventListener("pointerdown", oe, !0), ze = window.setTimeout(we, 600);
  }, _ = () => {
    if (v && vr(a)) {
      const E = N.current, U = O.current;
      if (E && U && E.isConnected && U.isConnected) {
        const fe = E.getBoundingClientRect();
        delete U.dataset.submenuOpen, delete U.dataset.submenuInert, E.style.visibility = "hidden", Fi(w, U, fe);
      }
    }
    ce();
  }, B = no(), K = Zo(), me = S(K);
  me.current = K;
  const A = S(null);
  le(() => {
    var U;
    const E = {
      label: e,
      activate: () => {
        f(n), u((fe) => fe.includes(n) ? fe : [...fe, n]);
      },
      submenu: !0
    };
    return A.current = E, (U = me.current) == null ? void 0 : U.register(E);
  }, []);
  const ee = K && A.current ? K.items.indexOf(A.current) : -1, ke = ee >= 0 && ee === K.highlightedIndex, ge = Z(() => {
    const E = k.current;
    if (!E) return null;
    const U = E.getBoundingClientRect();
    return { left: U.left, top: U.top, width: U.width, height: U.height };
  }, []), Ee = Zi({
    visible: h,
    /* Replace owns the transition (FLIP via playRectMorph on both edges);
       the generic scale/fade would fight it. Desktop side flyouts keep it. */
    morph: a && !v,
    anchor: ge,
    onClosed: () => P(!1)
  }), Oe = S(() => {
  }), Le = S(() => {
  }), Ce = S(() => {
  });
  es(h && b, B, Oe, {
    onCloseSub: () => {
      _(), K && ee >= 0 && K.setHighlighted(ee, "keyboard");
    }
  });
  const H = S(d);
  H.current = d, le(() => {
    h && (H.current === n ? (B.setHighlighted(0, "keyboard"), requestAnimationFrame(() => {
      var E;
      return (E = N.current) == null ? void 0 : E.focus();
    }), f(null)) : B.setHighlighted(-1, "keyboard"));
  }, [h]), ns(h, Le), ts(h, B, Oe, N, !b, Ce), le(() => {
    if (!y || !h) return;
    const E = k.current, U = (E == null ? void 0 : E.closest("[data-submenu-panel]")) ?? (E == null ? void 0 : E.closest('[role="menu"]'));
    if (U)
      return U.dataset.submenuOpen = "accordion", () => {
        delete U.dataset.submenuOpen;
      };
  }, [y, h]);
  const [re, Q] = ne(null);
  ot(() => {
    const E = N.current;
    if (!E) return;
    const U = () => {
      const we = T.current;
      if (!we) {
        E.style.removeProperty("--ui-submenu-sticky-top");
        return;
      }
      const ue = getComputedStyle(we), oe = (parseFloat(ue.top) || 0) + we.getBoundingClientRect().height + (parseFloat(ue.marginBottom) || 0);
      E.style.setProperty("--ui-submenu-sticky-top", `${Math.max(0, oe)}px`);
    };
    U();
    const fe = T.current;
    if (!fe) return () => {
      E.style.removeProperty("--ui-submenu-sticky-top");
    };
    const ze = new ResizeObserver(U);
    return ze.observe(fe), () => {
      ze.disconnect(), E.style.removeProperty("--ui-submenu-sticky-top");
    };
  }, [h, re, W]), le(() => {
    if (!h || !W) return;
    const E = N.current;
    if (E)
      return Vo(E);
  }, [h, W, re]), ot(() => {
    if (!h || !qe || y) {
      Q(null);
      return;
    }
    const E = k.current, U = E == null ? void 0 : E.closest('[role="menu"]');
    if (!E || !U) return;
    O.current = U;
    const fe = E.getBoundingClientRect(), ze = U.getBoundingClientRect(), we = parseInt(getComputedStyle(U).zIndex, 10) || 0;
    Q({
      presentation: "replace",
      sideOffset: ze.left - fe.right,
      alignOffset: ze.top - fe.top,
      width: ze.width,
      childZ: we + 2
    }), U.dataset.submenuOpen = "replace", N.current && vr(a) && (N.current.style.visibility = "hidden");
    const ue = window.setTimeout(() => {
      U.isConnected && (U.dataset.submenuInert = "replace");
    }, 320);
    return () => {
      window.clearTimeout(ue), delete U.dataset.submenuOpen, delete U.dataset.submenuInert, O.current === U && (O.current = null);
    };
  }, [h, m]), ot(() => {
    if (!h || !v || !re || !W || !vr(a)) return;
    const E = N.current, U = O.current;
    if (!E || !U) return;
    E.style.visibility = "hidden";
    let fe = 0, ze = 0;
    return fe = requestAnimationFrame(() => {
      ze = requestAnimationFrame(() => {
        if (!E.isConnected || !U.isConnected) return;
        const we = U.getBoundingClientRect();
        !we.width || !we.height || (E.style.visibility = "visible", Fi(F, E, we));
      });
    }), () => {
      cancelAnimationFrame(fe), cancelAnimationFrame(ze);
    };
  }, [h, v, re, W]), dt.useLayoutEffect(() => {
    var U;
    if (!h || B.highlightedIndex < 0 || B.pointerDriven) return;
    const E = (U = N.current) == null ? void 0 : U.querySelector(`[data-ei="${B.highlightedIndex}"]`);
    In(E, "nearest", N.current);
  }, [h, B.highlightedIndex, B.pointerDriven]);
  const xe = S(null), Se = Z((E) => {
    var U;
    if (E) {
      E.addEventListener("keydown", Oe.current, { capture: !0 }), E.addEventListener("wheel", Le.current, { passive: !1 });
      const fe = E.ownerDocument;
      xe.current = fe, fe.addEventListener("keydown", Ce.current, { capture: !0 });
    } else
      (U = xe.current) == null || U.removeEventListener("keydown", Ce.current, { capture: !0 }), xe.current = null;
    N.current = E, V(!!E), Ee(E);
  }, [Ee]), Ie = ut(), Ae = { padding: `${q(8, 12, Ie)}px ${q(12, 16, Ie)}px`, fontSize: q(12, 14, Ie) }, gt = `w-full text-left rounded flex items-center gap-2 outline-none cursor-pointer select-none justify-between ui-item${ke ? " ui-item-highlighted" : ""}${ae ? " ui-sub-closing" : ""}`, Ve = `ui-menu rounded-lg shadow-xl z-[210] p-1 flex flex-col select-none max-h-[min(85vh,calc(100dvh-16px))] overflow-y-auto min-w-0 scrollbar-custom ${r || "w-48"} ${s || ""}`;
  return /* @__PURE__ */ I(at.Sub, { open: h || L, onOpenChange: (E) => u((U) => {
    if (!E) {
      const fe = U.indexOf(n);
      return fe >= 0 ? U.slice(0, fe) : U;
    }
    return U.includes(n) ? U : [...U, n];
  }), children: [
    /* @__PURE__ */ I(
      at.SubTrigger,
      {
        ref: k,
        "data-ei": ee >= 0 ? ee : void 0,
        "data-submenu-header": qe ? "true" : void 0,
        style: Ae,
        className: gt,
        onTouchStart: () => {
        },
        onPointerEnter: () => {
          K && ee >= 0 && K.setHighlighted(ee, "pointer");
        },
        onPointerDown: (E) => {
          E.pointerType === "pen" ? (E.preventDefault(), u((U) => h ? U.slice(0, U.indexOf(n)) : [...U, n])) : v && E.pointerType === "touch" && (R.current = { x: E.clientX, y: E.clientY });
        },
        onPointerUp: (E) => {
          if (!v || E.pointerType !== "touch") return;
          const U = R.current;
          R.current = null, !(!U || h) && (Math.hypot(E.clientX - U.x, E.clientY - U.y) > 8 || (f(null), ie(E.clientX, E.clientY), u((fe) => fe.includes(n) ? fe : [...fe, n])));
        },
        onPointerCancel: () => {
          R.current = null;
        },
        onClick: (E) => {
          if (Hl(E.currentTarget, E)) {
            E.preventDefault();
            return;
          }
          !y || !h || (E.preventDefault(), E.stopPropagation(), _());
        },
        children: [
          i === "left" && /* @__PURE__ */ p(Li, { className: "w-3 h-3 ui-icon rotate-180 order-first" }),
          /* @__PURE__ */ I("span", { className: "flex items-center gap-2", children: [
            t && /* @__PURE__ */ p("span", { className: "ui-icon shrink-0", children: t }),
            e
          ] }),
          i === "right" && /* @__PURE__ */ p(Li, { className: "w-3 h-3 ui-icon" })
        ]
      }
    ),
    y && h && /* The accordion body: rendered INLINE in the parent card, below the
    reordered header row. No portal, no positioning — the card simply
    grows and the panel fades/slides in. */
    /* @__PURE__ */ p("div", { "data-submenu-panel": !0, className: "ui-submenu-panel", children: o }),
    !y && /* @__PURE__ */ p(at.Portal, { container: C ?? void 0, children: /* @__PURE__ */ p(
      at.SubContent,
      {
        ref: Se,
        ...x,
        "data-submenu-content": !0,
        "data-submenu-presentation": re == null ? void 0 : re.presentation,
        className: Ve,
        align: re ? "start" : void 0,
        sideOffset: re ? re.sideOffset : 8,
        alignOffset: re ? re.alignOffset : -4,
        collisionPadding: 8,
        style: re ? { width: re.width, zIndex: re.childZ } : void 0,
        onPointerLeave: B.pointerLeave,
        onFocusOutside: (E) => {
          const U = E.target, fe = N.current;
          if (!U || !fe) return;
          const ze = U.closest('[role="menu"], [data-radix-menu-content], [data-radix-popper-content-wrapper]');
          if (!ze) return;
          if (fe.contains(U) || fe.contains(ze)) {
            E.preventDefault();
            return;
          }
          const we = ze.getAttribute("aria-labelledby"), ue = we ? U.ownerDocument.getElementById(we) : null;
          ue && fe.contains(ue) && E.preventDefault();
        },
        children: /* @__PURE__ */ I(ui.Provider, { value: B, children: [
          re && /* Back is a NORMAL menu item (same row height/padding as every
          other row), pinned above the scrolling list with the standard
          divider beneath it. It names the immediate parent. */
          /* @__PURE__ */ p(
            "div",
            {
              ref: T,
              "data-submenu-back": !0,
              className: "sticky -top-1 z-10 -mx-1 -mt-1 mb-1 shrink-0 border-b border-[color:var(--ui-sep)] bg-[var(--ui-menu-bg)]",
              children: /* @__PURE__ */ p(
                mr,
                {
                  keepOpen: !0,
                  onClick: _,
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
const cr = 8, kg = ({ open: n, x: e, y: t, onClose: r, children: i, containerRef: o, label: s = "Context menu", theme: l, morph: c = !0 }) => {
  const u = Qt(), a = l ? { theme: l, attrs: { "data-theme": l } } : u ? Wl(void 0, u) : { theme: "light", attrs: { "data-theme": "light" } }, { theme: d } = a, f = ut(), h = q(12, 14, f), m = S(null), y = ci(), [v, b] = ne(!1), [x, C] = ne([]), [k, N] = ne(null), T = no();
  le(() => {
    if (n)
      return T.setHighlighted(-1, "keyboard"), _l(r);
  }, [n, r]);
  const O = S({ left: e, top: t });
  n && (O.current = { left: e, top: t });
  const F = Z(() => ({ left: O.current.left, top: O.current.top, width: 0, height: 0 }), []), w = Zi({
    visible: !0,
    morph: c,
    anchor: F,
    cloneOnUnmount: !0
  }), R = S(() => {
  }), L = S(() => {
  }), P = S(() => {
  });
  es(n, T, R), ot(() => {
    if (!n || T.highlightedIndex < 0 || T.pointerDriven) return;
    const ie = m.current;
    In(
      ie == null ? void 0 : ie.querySelector(`[data-ei="${T.highlightedIndex}"]`),
      "nearest",
      ie
    );
  }, [n, T.highlightedIndex, T.pointerDriven]), ns(n, L), ts(n, T, R, m, x.length > 0, P);
  const W = S(null), V = Z((ie) => {
    var _;
    if (ie) {
      ie.addEventListener("keydown", R.current, { capture: !0 }), ie.addEventListener("wheel", L.current, { passive: !1 });
      const B = ie.ownerDocument;
      W.current = B, B.addEventListener("keydown", P.current, { capture: !0 });
    } else
      (_ = W.current) == null || _.removeEventListener("keydown", P.current, { capture: !0 }), W.current = null;
    m.current = ie, b(!!ie), w(ie);
  }, [w]), [ae, ce] = ne(null);
  return ot(() => {
    var H;
    if (!n || !v || !m.current) return;
    const ie = m.current, _ = ie.offsetWidth, B = ie.offsetHeight, K = y ?? null, me = K ? zl(K) : { x: 0, y: 0, width: 0, height: 0 }, A = K ? Ol(K.document) : { left: 0, right: 0, top: 0, bottom: 0 }, ee = (H = o == null ? void 0 : o.current) == null ? void 0 : H.getBoundingClientRect(), ke = (ee ? ee.right : me.x + me.width) - A.right, ge = (ee ? ee.bottom : me.y + me.height) - A.bottom, Ee = (ee ? ee.left : me.x) + A.left, Oe = (ee ? ee.top : me.y) + A.top;
    let Le = Math.max(Oe + cr, O.current.top), Ce = Math.max(Ee + cr, O.current.left);
    Ce + _ > ke && (Ce = Math.max(Ee + cr, ke - _ - cr)), Le + B > ge && (Le = Math.max(Oe + cr, ge - B - cr)), ce({ left: Ce, top: Le });
  }, [n, v, e, t, o]), n ? /* @__PURE__ */ I(at.Root, { open: n, onOpenChange: (ie) => {
    ie || r();
  }, modal: !1, children: [
    /* @__PURE__ */ p(at.Trigger, { asChild: !0, children: /* @__PURE__ */ p("span", { style: { position: "fixed", inset: 0 }, "aria-hidden": "true" }) }),
    /* @__PURE__ */ p(at.Portal, { children: /* @__PURE__ */ p(Jo.Provider, { value: d, children: /* @__PURE__ */ p(Go.Provider, { value: a.attrs, children: /* @__PURE__ */ p(Qo.Provider, { value: { chain: x, setChain: C, morph: c, keyboardOpened: k, setKeyboardOpened: N }, children: /* @__PURE__ */ p(ui.Provider, { value: T, children: /* @__PURE__ */ p(
      at.Content,
      {
        ref: V,
        ...a.attrs,
        "aria-label": s,
        "aria-labelledby": void 0,
        "data-ui-fixed": !0,
        className: "fixed ui-menu rounded-lg shadow-xl p-1 z-[9999] min-w-[180px] max-h-[85vh] overflow-y-auto scrollbar-custom",
        style: {
          fontSize: h,
          left: (ae == null ? void 0 : ae.left) ?? O.current.left,
          top: (ae == null ? void 0 : ae.top) ?? O.current.top,
          touchAction: "manipulation"
        },
        onPointerLeave: T.pointerLeave,
        children: i
      }
    ) }) }) }) }) })
  ] }) : null;
}, Sg = ({ onClick: n, variant: e = "default", icon: t, disabled: r = !1, selected: i = !1, trailing: o, children: s }) => {
  const l = ut(), c = { padding: `${q(8, 12, l)}px ${q(12, 16, l)}px`, fontSize: q(12, 14, l) }, u = Zo(), a = S(u);
  a.current = u;
  const d = S(null), f = Kl();
  le(() => {
    var v;
    const y = { label: ec(s), activate: () => {
      r || n();
    } };
    return d.current = y, (v = a.current) == null ? void 0 : v.register(y);
  }, []);
  const h = u && d.current ? u.items.indexOf(d.current) : -1, m = !r && h >= 0 && h === u.highlightedIndex;
  return /* @__PURE__ */ I(
    at.Item,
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
      style: c,
      className: `w-full text-left flex items-center gap-2 rounded cursor-pointer ${r ? "opacity-40 cursor-default" : e === "danger" ? "ui-item ui-item-danger" : "ui-item"} ${i ? "ui-item-selected" : ""} ${m ? "ui-item-highlighted" : ""}`,
      children: [
        t,
        /* @__PURE__ */ p("span", { className: "flex-1 truncate", children: s }),
        o && /* @__PURE__ */ p("span", { className: "shrink-0 ml-1 flex items-center", children: o })
      ]
    }
  );
}, Cg = () => /* @__PURE__ */ p(at.Separator, { className: "ui-sep my-1" }), Ng = (n) => /* @__PURE__ */ p(ic, { ...n, width: n.width || "min-w-[180px]!", contentClassName: "z-[10000]" }), it = 8, oc = "[data-modal-stack]", Ii = 0.94;
function Ds({
  iconSize: n,
  boxSize: e,
  marginY: t,
  marginRight: r
}) {
  return /* @__PURE__ */ p(
    Xn.Close,
    {
      "data-modal-close": !0,
      "aria-label": "Close",
      title: "Close",
      style: { width: e, height: e, marginTop: t, marginBottom: t, marginRight: r },
      className: "cursor-pointer inline-flex items-center justify-center shrink-0 rounded-md text-[color:var(--ui-modal-muted)] hover:text-[color:var(--ui-modal-title)] transition-colors",
      children: /* @__PURE__ */ p(ir, { "aria-hidden": "true", style: { width: n, height: n } })
    }
  );
}
function ar() {
  return typeof window < "u" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
function Bn(n) {
  if (!n) return { top: 0, height: 0, bottom: 0 };
  const e = n.visualViewport, t = e ? e.offsetTop : 0, r = e ? e.height : n.innerHeight;
  return { top: t, height: r, bottom: t + r };
}
function fd(n, e, t) {
  const r = ++n.current;
  e.style.transition = "none", e.style.transformOrigin = "center", e.style.transform = `scale(${Ii})`, e.getBoundingClientRect(), requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      n.current === r && (e.style.transition = `transform ${jt}ms ${qn}`, e.style.transform = "none", window.setTimeout(() => {
        n.current === r && (e.style.transition = "", e.style.transform = "", e.style.transformOrigin = "", t());
      }, jt + 60));
    });
  });
}
function $s(n, e, t) {
  const r = ++n.current, i = e.getBoundingClientRect(), o = 1 - Ii, s = { left: i.left + i.width * o / 2, top: i.top + i.height * o / 2, width: i.width * Ii, height: i.height * Ii };
  e.style.transition = `transform ${jt}ms ${qn}, opacity 170ms ease`, e.style.transformOrigin = "0 0", e.style.transform = $l(i, s), e.style.opacity = "0", window.setTimeout(() => {
    n.current === r && (e.style.visibility = "hidden", t(), requestAnimationFrame(() => {
      n.current !== r || e.isConnected || (e.style.transition = "", e.style.transform = "", e.style.transformOrigin = "", e.style.opacity = "", e.style.visibility = "");
    }));
  }, jt + 60);
}
function go(n) {
  const e = n.parentNode;
  return e ? Array.from(e.children).filter((t) => cn(t) && t !== n && t.matches(oc) && (t.compareDocumentPosition(n) & Node.DOCUMENT_POSITION_FOLLOWING) !== 0).filter((t) => t.getAttribute("data-state") === "open") : [];
}
function xi(n) {
  const e = n.parentNode;
  return e ? Array.from(e.children).filter((t) => cn(t) && t !== n && t.matches(oc) && (t.compareDocumentPosition(n) & Node.DOCUMENT_POSITION_PRECEDING) !== 0).filter((t) => t.getAttribute("data-state") === "open") : [];
}
function sc({
  open: n,
  onClose: e,
  title: t,
  icon: r,
  width: i,
  footer: o,
  children: s,
  onReset: l,
  morph: c = !0,
  flat: u = !1,
  closable: a = !0,
  dismissOnBackdrop: d = !0,
  theme: f,
  surface: h,
  accent: m
}) {
  const y = Qt(), v = Wo(
    { mode: f, accent: m, surface: h, context: "surface" },
    y
  ), b = v.mode, x = v.surface, C = v.accent, k = S(null), N = S(null), T = S(null), O = ut(), F = q(20, 24, O), w = q(10, 12, O), R = q(12, 14, O), L = q(14, 16, O), P = q(20, 24, O), W = q(20, 24, O), V = q(20, 24, O), ae = q(14, 16, O), ce = q(16, 20, O), ie = q(36, 44, O), _ = -(ie - Math.round(R * 1.42)) / 2, B = -(ie - Math.round(L * 1.42)) / 2, K = -(ie - ae) / 2, me = -(ie - ce) / 2, A = q(10, 12, O), ee = q(12, 14, O), ke = q(8, 10, O), ge = q(4, 6, O), Ee = { padding: `${w}px ${F}px` }, Oe = { fontSize: R }, Le = { padding: `${W}px ${P}px 16px ${P}px` }, Ce = { fontSize: L }, H = { padding: `0 ${P}px 16px` }, re = { padding: `${V}px ${P}px` }, Q = { fontSize: A, padding: `${ge}px ${ke}px` }, [xe, Se] = ne(!1), Ie = S(null), Ae = Z((D) => {
    k.current = D, D && (Ie.current = D), Se(D !== null);
  }, []), gt = $r(), Ve = ci(), E = S(Ve);
  E.current = Ve;
  const U = S(null), fe = S(!1), [ze, we] = ne(null), ue = S(null), oe = S(!1), Pe = S(!1), Xe = S(0), ft = S({ w: 0, h: 0 }), st = S(!1), [j, de] = ne(!1), [Be, De] = ne(!1), $e = S(0), Wt = S(!1), [an, en] = ne(!1), qt = S(c);
  qt.current = c;
  const We = S(!1), Ze = S(!1), Mt = () => {
    Ze.current = !0, de(!0);
  }, wt = () => {
    Ze.current = !1, de(!1);
  };
  le(() => {
    n || (we(null), st.current = !1, oe.current = !1, De(!1));
  }, [n]), ot(() => {
    if (n && !fe.current) {
      const D = E.current ?? (typeof window < "u" ? window : null), he = (D == null ? void 0 : D.document) ?? (typeof document < "u" ? document : null);
      he && (Ie.current = null, U.current = Nu(he, k.current));
    }
    fe.current = n;
  }, [n]);
  const lt = Z((D) => {
    D.preventDefault();
    const he = U.current;
    if (!he) return;
    const ye = Ie.current;
    ye && (ye.isConnected || (U.current = null, Tu(he, ye)));
  }, []);
  ot(() => {
    if (!n || st.current || !xe || !k.current) return;
    st.current = !0;
    const D = k.current.getBoundingClientRect(), he = E.current ?? null, ye = (he == null ? void 0 : he.innerWidth) ?? 0, He = Bn(he);
    we({
      left: Math.max(it, Math.min((ye - D.width) / 2, ye - D.width - it)),
      top: Math.max(He.top + it, Math.min(He.top + (He.height - D.height) / 2, He.bottom - D.height - it))
    });
  }, [n, xe]), ot(() => {
    if (!n || !xe || !c || ar() || !k.current) return;
    const D = k.current, he = go(D), ye = he[he.length - 1];
    Mt(), ye ? Fi($e, D, ye.getBoundingClientRect(), wt) : fd($e, D, wt);
  }, [n, xe]);
  const tn = Z(() => {
    if (!a || Wt.current) return;
    const D = k.current, he = !!D && go(D).length > 0;
    if (!D || !c || ar() || he) {
      e();
      return;
    }
    Wt.current = !0, en(!0), We.current = !0, Mt(), $s($e, D, () => {
      Wt.current = !1, en(!1), wt(), e();
    });
  }, [c, e, a]), Ot = Z(() => {
    const D = k.current;
    if (!D || We.current || !qt.current || ar() || go(D).length > 0) return;
    const he = D.ownerDocument, ye = D.cloneNode(!0);
    ye.removeAttribute("data-modal-stack"), ye.removeAttribute("data-state"), ye.removeAttribute("role"), ye.removeAttribute("data-aria-hidden"), ye.removeAttribute("tabindex"), ye.setAttribute("aria-hidden", "true"), ye.style.pointerEvents = "none", he.body.appendChild(ye), $s({ current: 0 }, ye, () => {
      ye.isConnected && ye.remove();
    });
  }, []);
  ot(() => () => Ot(), [Ot]);
  const Vt = S(n);
  ot(() => {
    const D = Vt.current;
    Vt.current = n, D && !n && Ot();
  }, [n, xe, Ot]), le(() => {
    if (!n || !xe || !c || !k.current) return;
    const D = k.current, he = D.parentNode;
    if (!he) return;
    let ye = 0, He = null, Ke = !1;
    const be = () => {
      ye = 0;
      const pt = xi(D);
      if (pt.length > 0)
        D.style.opacity = "", D.style.pointerEvents = "", He = pt[pt.length - 1].getBoundingClientRect(), Ke = !0, ye = requestAnimationFrame(be);
      else if (Ke) {
        Ke = !1, He && !ar() && (Mt(), Fi($e, D, He, wt)), He = null;
        const Rt = E.current ?? null;
        Rt == null || Rt.setTimeout(() => {
          !D || !D.isConnected || getComputedStyle(D).opacity !== "1" && (D.style.opacity = "1", D.style.pointerEvents = "");
        }, 240);
      }
    }, Fe = new MutationObserver(() => {
      !ye && xi(D).length > 0 && (ye = requestAnimationFrame(be));
    });
    return Fe.observe(he, { childList: !0 }), () => {
      Fe.disconnect(), ye && cancelAnimationFrame(ye);
    };
  }, [n, xe]), le(() => {
    if (!xe || !c || ar() || !k.current) return;
    const D = k.current;
    let he = Math.round(D.getBoundingClientRect().height), ye = !1;
    const He = new ResizeObserver(() => {
      if (!D.isConnected) return;
      const Ke = Math.round(D.getBoundingClientRect().height);
      if (!ye) {
        ye = !0, he = Ke;
        return;
      }
      if (Math.abs(Ke - he) < 1) return;
      if (ue.current || Wt.current || xi(D).length > 0) {
        he = Ke;
        return;
      }
      if (Ze.current) return;
      const be = he;
      he = Ke, Mt();
      const Fe = D.getBoundingClientRect(), pt = Bn(E.current ?? null), Rt = !oe.current && !Pe.current, Nt = Rt ? pt.top + (pt.height - be) / 2 : Fe.top, _e = Rt ? pt.top + (pt.height - Ke) / 2 : Fe.top;
      D.style.transition = "none", D.style.height = `${be}px`, Rt && (D.style.top = `${Nt}px`), N.current && (N.current.style.overflow = "hidden"), D.getBoundingClientRect(), requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          D.style.height === `${be}px` && (D.style.transition = `height ${jt}ms ${qn}${Rt ? `, top ${jt}ms ${qn}` : ""}`, D.style.height = `${Ke}px`, Rt && (D.style.top = `${_e}px`), window.setTimeout(() => {
            D.style.height === `${Ke}px` && (D.style.transition = "", D.style.height = "", N.current && (N.current.style.overflow = ""), Rt && we({ left: Fe.left, top: _e }), wt());
          }, jt + 60));
        });
      });
    });
    return He.observe(D), () => He.disconnect();
  }, [xe]), le(() => {
    if (!xe || !k.current || c && !ar()) return;
    const D = k.current, he = new ResizeObserver(() => {
      if (!D.isConnected || ue.current || Wt.current || Pe.current || xi(D).length > 0) return;
      const ye = E.current ?? null, He = Bn(ye), Ke = (ye == null ? void 0 : ye.innerWidth) ?? 0, be = D.getBoundingClientRect(), Fe = Math.max(He.top + it, Math.min(be.top, He.bottom - be.height - it)), pt = Math.max(it, Math.min(be.left, Ke - be.width - it));
      (Math.abs(Fe - be.top) > 0.5 || Math.abs(pt - be.left) > 0.5) && we({ left: pt, top: Fe });
    });
    return he.observe(D), () => he.disconnect();
  }, [xe, c]);
  const Yt = Z(() => {
    const D = k.current;
    if (!D) return null;
    const he = D.getBoundingClientRect();
    return { left: he.left, top: he.top, width: he.width, height: he.height };
  }, []), $ = Z((D, he) => {
    const ye = E.current ?? null, He = (ye == null ? void 0 : ye.innerWidth) ?? 0, Ke = Bn(ye), be = Yt(), Fe = be ? be.width : Math.min(He - it * 2, 576), pt = be ? be.height : Math.min(Ke.height - it * 2, 400);
    return {
      left: Math.max(it, Math.min(D, He - Fe - it)),
      top: Math.max(Ke.top + it, Math.min(he, Ke.bottom - pt - it))
    };
  }, [Yt]);
  le(() => {
    if (!n) return;
    const D = E.current ?? null, he = (D == null ? void 0 : D.visualViewport) ?? null;
    if (!D || !he) return;
    const ye = 120;
    Pe.current = !1, ft.current = { w: D.innerWidth, h: D.innerHeight };
    let He = 0;
    const Ke = () => {
      if (Wt.current || ue.current) return;
      const Fe = (D == null ? void 0 : D.innerHeight) ?? 0, pt = (D == null ? void 0 : D.innerWidth) ?? 0, Nt = Bn(D).height < Fe - ye, _e = Fe < ft.current.h - ye && pt === ft.current.w;
      Nt || _e ? (Pe.current = !0, Xe.current && (clearTimeout(Xe.current), Xe.current = 0)) : Xe.current || (Xe.current = (D == null ? void 0 : D.setTimeout(() => {
        Pe.current = !1, Xe.current = 0, De(!1);
      }, 600)) ?? 0), De(Pe.current), !He && (He = requestAnimationFrame(() => {
        var Ln;
        He = 0;
        const Tt = k.current;
        if (!Tt) return;
        const Jt = Bn(E.current ?? null), tt = Tt.getBoundingClientRect(), Dn = ((Ln = E.current) == null ? void 0 : Ln.innerWidth) ?? 0, $n = (D == null ? void 0 : D.innerHeight) ?? 0, kt = Jt.height < $n - ye || $n < ft.current.h - ye && (D == null ? void 0 : D.innerWidth) === ft.current.w;
        ft.current = { w: (D == null ? void 0 : D.innerWidth) ?? 0, h: $n };
        const Sn = tt.top >= Jt.top + it && tt.bottom <= Jt.bottom - it, Kt = () => {
          we({
            left: Math.max(it, Math.min((Dn - tt.width) / 2, Dn - tt.width - it)),
            top: Math.max(Jt.top + it, Math.min(Jt.top + (Jt.height - tt.height) / 2, Jt.bottom - tt.height - it))
          });
        };
        if (kt && !qe) {
          if (oe.current) {
            Sn || we($(tt.left, tt.top));
            return;
          }
          if (Sn) return;
          Kt();
          return;
        }
        if (!Pe.current) {
          if (oe.current) {
            Sn || we($(tt.left, tt.top));
            return;
          }
          Sn || Kt();
        }
      }));
    };
    he.addEventListener("resize", Ke), he.addEventListener("scroll", Ke);
    const be = () => {
      Wt.current || ue.current || He || (He = requestAnimationFrame(() => {
        He = 0;
        const Fe = k.current;
        if (!Fe) return;
        const pt = E.current ?? null, Rt = Bn(pt), Nt = (pt == null ? void 0 : pt.innerWidth) ?? 0, _e = Fe.getBoundingClientRect();
        if (oe.current) {
          we($(_e.left, _e.top));
          return;
        }
        we({
          left: Math.max(it, Math.min((Nt - _e.width) / 2, Nt - _e.width - it)),
          top: Math.max(Rt.top + it, Math.min(Rt.top + (Rt.height - _e.height) / 2, Rt.bottom - _e.height - it))
        });
      }));
    };
    return D.addEventListener("orientationchange", be), () => {
      he.removeEventListener("resize", Ke), he.removeEventListener("scroll", Ke), D.removeEventListener("orientationchange", be), He && cancelAnimationFrame(He), Xe.current && clearTimeout(Xe.current);
    };
  }, [n, $]);
  const X = Z((D) => {
    if (D.target.closest("button")) return;
    oe.current = !0;
    const he = Yt();
    he && (we($(he.left, he.top)), ue.current = { startX: D.clientX, startY: D.clientY, posX: he.left, posY: he.top }, D.target.setPointerCapture(D.pointerId));
  }, [Yt, $]), Ne = Z((D) => {
    const he = ue.current;
    he && (D.preventDefault(), we($(he.posX + D.clientX - he.startX, he.posY + D.clientY - he.startY)));
  }, [$]), Je = Z(() => {
    ue.current = null;
  }, []), Me = ue.current !== null, et = Z(() => {
    oe.current = !1;
    const D = E.current ?? null, he = Bn(D), ye = (D == null ? void 0 : D.innerWidth) ?? 0, He = k.current, Ke = He ? He.getBoundingClientRect() : { width: 0, height: 0 };
    we({
      left: Math.max(it, Math.min((ye - Ke.width) / 2, ye - Ke.width - it)),
      top: Math.max(he.top + it, Math.min(he.top + (he.height - Ke.height) / 2, he.bottom - Ke.height - it))
    });
  }, []), Qe = S(0), ht = Z(() => {
    const D = Date.now();
    D - Qe.current < 300 ? (Qe.current = 0, et()) : Qe.current = D;
  }, [et]), It = ze !== null, Ft = It ? "" : "left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2", yt = `${i ? `${i} w-full` : "max-w-xl w-full"}`, on = {
    ...It ? { left: ze.left, top: ze.top } : {},
    width: `min(100%, calc(100dvw - ${it * 2}px))`,
    /* Keyboard up: drop the max-height clamp entirely so the modal can exit
       the visible viewport at its natural size instead of being compressed. */
    ...Be ? {} : { maxHeight: `calc(100dvh - ${it * 2}px)` }
  }, zr = Z((D) => {
    if (D.key !== "Enter" || D.shiftKey || D.metaKey || D.ctrlKey || D.altKey) return;
    const he = D.target, ye = T.current;
    if (!(!!he.closest("[data-modal-close]") || !!ye && ye.contains(he) && !!he.closest('button, a, [role="button"]')) && he.closest('input, textarea, select, button, a, [contenteditable], [role="button"], [role="menuitem"], [role="option"], [role="radio"], [role="checkbox"]') || document.querySelector('[data-radix-menu-content][data-state="open"], [data-radix-popper-content-wrapper][data-state="open"]') || !ye) return;
    const Ke = Array.from(ye.querySelectorAll("button[data-modal-confirm]")), be = Ke.length > 0 ? Ke : Array.from(ye.querySelectorAll("button")), Fe = be[be.length - 1];
    !Fe || Fe.disabled || (D.preventDefault(), Fe.click());
  }, []);
  return /* @__PURE__ */ p(qo, { theme: v, children: /* @__PURE__ */ p(Xn.Root, { open: n, onOpenChange: (D) => {
    D || tn();
  }, children: /* @__PURE__ */ I(Xn.Portal, { container: gt ?? void 0, children: [
    /* @__PURE__ */ p(
      Xn.Overlay,
      {
        className: `ui-modal-overlay fixed inset-0 z-[9999]${an ? " ui-modal-overlay-closing" : ""}`,
        style: { touchAction: "manipulation" },
        onTouchEnd: (D) => {
          document.querySelector('[data-radix-menu-content][data-state="open"], [data-radix-popper-content-wrapper][data-state="open"]') || (D.preventDefault(), d && tn());
        }
      }
    ),
    /* @__PURE__ */ I(
      Xn.Content,
      {
        ref: Ae,
        "aria-modal": "true",
        onCloseAutoFocus: lt,
        onKeyDown: zr,
        onInteractOutside: (D) => {
          d || D.preventDefault();
        },
        "data-modal-stack": !0,
        "data-mode": b,
        "data-accent": C,
        "data-surface": x,
        className: `ui-modal fixed z-[10000] bg-[var(--ui-modal-bg)] border border-[color:var(--ui-modal-border)] rounded-lg shadow-xl overflow-hidden flex flex-col focus:outline-none ${Ft} ${yt}`,
        style: { touchAction: "manipulation", colorScheme: b, ...Object.keys(on).length > 0 ? on : {} },
        children: [
          u ? /* @__PURE__ */ I(
            "div",
            {
              style: Le,
              className: `flex items-center justify-between ${Me ? "cursor-grabbing" : "cursor-grab"}`,
              "data-testid": "modal-header",
              onPointerDown: (D) => {
                j || X(D);
              },
              onPointerMove: Ne,
              onPointerUp: Je,
              onClick: ht,
              children: [
                /* @__PURE__ */ p(Xn.Title, { style: Ce, className: "font-bold text-[color:var(--ui-modal-title)] truncate", children: t }),
                a && /* @__PURE__ */ p(
                  Ds,
                  {
                    iconSize: ce,
                    boxSize: ie,
                    marginY: B,
                    marginRight: me
                  }
                )
              ]
            }
          ) : /* @__PURE__ */ I(
            "div",
            {
              style: Ee,
              className: `ui-modal-header flex items-center justify-between border-b border-[color:var(--ui-modal-header-border)] shrink-0 bg-[var(--ui-modal-header-bg)] ${Me ? "cursor-grabbing" : "cursor-grab"}`,
              "data-testid": "modal-header",
              onPointerDown: (D) => {
                j || X(D);
              },
              onPointerMove: Ne,
              onPointerUp: Je,
              onClick: ht,
              children: [
                /* @__PURE__ */ I("div", { className: "flex items-center gap-2 min-w-0", children: [
                  r && /* @__PURE__ */ p("span", { className: "text-[color:var(--ui-modal-icon)] shrink-0", children: r }),
                  /* @__PURE__ */ p(Xn.Title, { style: Oe, className: "font-bold text-[color:var(--ui-modal-title)] truncate", children: t })
                ] }),
                /* @__PURE__ */ I("div", { className: "flex items-center gap-2", children: [
                  l && /* @__PURE__ */ I("button", { onClick: l, style: Q, className: "cursor-pointer flex items-center gap-1 text-[color:var(--ui-modal-muted)] hover:text-[color:var(--ui-modal-muted-hover)] transition-colors bg-[var(--ui-modal-control-bg)] hover:bg-[var(--ui-modal-control-hover-bg)] rounded shrink-0", children: [
                    /* @__PURE__ */ p(Xr, { style: { width: ee, height: ee } }),
                    "Reset"
                  ] }),
                  a && /* @__PURE__ */ p(
                    Ds,
                    {
                      iconSize: ae,
                      boxSize: ie,
                      marginY: _,
                      marginRight: K
                    }
                  )
                ] })
              ]
            }
          ),
          /* @__PURE__ */ p("div", { ref: N, "data-testid": "modal-body", style: u ? H : void 0, className: "overflow-y-auto flex-1 bg-[var(--ui-modal-body-bg)] text-[color:var(--ui-modal-body-text)]", children: s }),
          o && /* @__PURE__ */ p("div", { ref: T, style: u ? re : void 0, className: u ? "" : "shrink-0", children: u ? /* @__PURE__ */ p("div", { className: "flex items-center justify-end gap-2", children: o }) : o })
        ]
      }
    )
  ] }) }) });
}
function hd({ children: n }) {
  const e = ut(), t = q(20, 24, e), r = q(8, 12, e);
  return /* @__PURE__ */ p("div", { className: "flex items-center justify-end gap-3 border-t border-[color:var(--ui-modal-border)] bg-[var(--ui-modal-footer-bg)]", style: { padding: `${r}px ${t}px` }, children: n });
}
const pd = "inline-flex items-center gap-2 rounded-lg text-xs transition cursor-pointer select-none whitespace-nowrap active:shadow-[inset_0_0_0_2px_var(--ui-panel-bg)]", md = {
  zinc: "bg-[var(--ui-btn-solid-bg)] text-[color:var(--ui-btn-solid-text)] font-semibold border border-[color:var(--ui-btn-solid-border)] hover:bg-[var(--ui-btn-solid-hover-bg)] hover:border-[color:var(--ui-btn-solid-hover-border)] disabled:opacity-40 disabled:cursor-not-allowed",
  accent: "bg-[var(--ui-accent-solid)] text-[color:var(--ui-accent-action-text)] font-semibold border border-transparent hover:bg-[var(--ui-accent-solid-hover)] disabled:opacity-40 disabled:cursor-not-allowed",
  danger: "bg-[var(--ui-danger-solid)] text-white font-semibold border border-[color:var(--ui-danger-solid)] hover:bg-[var(--ui-danger-solid-hover)] disabled:opacity-40 disabled:cursor-not-allowed"
}, gd = {
  /* Transparent border on every variant — auto-height buttons add the border
     to their height, so the bordered hero would otherwise be 2px taller. */
  ghost: "border border-transparent text-[color:var(--ui-text-muted)] font-medium hover:bg-[var(--ui-footer-ghost-hover-bg)] hover:text-[color:var(--ui-text-strong)] disabled:opacity-50",
  danger: "border border-transparent text-[color:var(--ui-danger-text)] font-medium hover:bg-[var(--ui-danger-hover-bg)] hover:text-[color:var(--ui-danger-hover-text)] disabled:opacity-50",
  "danger-solid": "border border-transparent bg-[var(--ui-danger-solid)] text-white font-semibold hover:bg-[var(--ui-danger-solid-hover)] disabled:opacity-40 disabled:cursor-not-allowed"
};
function jr({
  variant: n = "hero",
  tone: e = "zinc",
  className: t = "",
  type: r = "button",
  ...i
}) {
  const o = jn({ px: 24, py: 8, fs: 12 }, { px: 28, py: 10, fs: 14 });
  return /* @__PURE__ */ p(
    "button",
    {
      type: r,
      style: o,
      className: `${pd} ${n === "hero" ? md[e] : gd[n]} ${t}`,
      ...i
    }
  );
}
function ei(n = "md") {
  const e = qe && Al() > 0;
  return n === "sm" ? `${e ? "px-3 py-2 text-sm" : "px-2 py-1.5 text-xs"} ui-input` : `${e ? "px-4 py-3 text-sm" : "px-3 py-1.5 text-xs"} ui-input`;
}
function lc(n = "md") {
  return n === "sm" ? jn({ px: 8, py: 6, fs: 12 }, { px: 12, py: 8, fs: 14 }) : jn({ px: 10, py: 5, fs: 12 }, { px: 14, py: 9, fs: 14 });
}
const cc = Nn(null);
function Tg() {
  const n = Cn(cc);
  if (!n) throw new Error("useDialog must be used within DialogProvider");
  return n;
}
function Eg({ children: n, theme: e, accent: t, surface: r }) {
  const [i, o] = ne(null), [s, l] = ne(!1), c = S(null), u = ut(), a = q(16, 20, u), d = q(12, 14, u), f = lc(), h = S(i);
  h.current = i;
  const m = Z(() => {
    const N = h.current;
    N && (N.kind === "confirm" ? N.resolve(!1) : N.kind === "prompt" ? N.resolve(null) : N.resolve());
  }, []), y = Z((N) => {
    if (N.suppressKey) {
      const T = localStorage.getItem(N.suppressKey);
      if (T && Date.now() < parseInt(T, 10))
        return Promise.resolve(!0);
    }
    return new Promise((T) => {
      m(), l(!1), o({ kind: "confirm", options: N, resolve: T });
    });
  }, [m]), v = Z((N) => new Promise((T) => {
    m(), o({ kind: "prompt", options: N, resolve: T });
  }), [m]), b = Z((N) => new Promise((T) => {
    m(), o({ kind: "alert", options: N, resolve: T });
  }), [m]);
  le(() => {
    if (i) {
      const N = setTimeout(() => {
        var T;
        return (T = c.current) == null ? void 0 : T.focus();
      }, 50);
      return () => clearTimeout(N);
    }
  }, [i]);
  const x = Z(() => {
    var N, T;
    if (i) {
      if (i.kind === "confirm") {
        const O = i.options;
        O.suppressKey && s && localStorage.setItem(O.suppressKey, String(Date.now() + 864e5)), i.resolve(!0);
      } else i.kind === "prompt" ? i.resolve(((T = (N = c.current) == null ? void 0 : N.value) == null ? void 0 : T.trim()) || null) : i.resolve();
      o(null);
    }
  }, [i, s]), C = i !== null;
  le(() => {
    if (!C) return;
    const N = (T) => {
      T.key !== "Enter" || T.shiftKey || T.metaKey || T.ctrlKey || T.altKey || (T.preventDefault(), T.stopImmediatePropagation(), !fn(T) && x());
    };
    return document.addEventListener("keydown", N, !0), () => document.removeEventListener("keydown", N, !0);
  }, [C, x]);
  const k = Z(() => {
    i && (i.kind === "confirm" ? i.resolve(!1) : i.kind === "prompt" ? i.resolve(null) : i.resolve(), o(null));
  }, [i]);
  return /* @__PURE__ */ I(cc.Provider, { value: { confirm: y, prompt: v, alert: b }, children: [
    n,
    C && /* @__PURE__ */ p(
      sc,
      {
        open: !0,
        onClose: k,
        closable: (i == null ? void 0 : i.kind) !== "alert",
        dismissOnBackdrop: (i == null ? void 0 : i.kind) !== "alert",
        title: (i == null ? void 0 : i.options.title) ?? "",
        width: "max-w-sm",
        flat: !0,
        footer: i && /* @__PURE__ */ I(bt, { children: [
          i.kind !== "alert" && /* @__PURE__ */ p(jr, { variant: "ghost", onClick: k, children: "Cancel" }),
          i.kind === "alert" ? /* @__PURE__ */ p(jr, { onClick: x, children: "OK" }) : i.kind === "confirm" ? /* @__PURE__ */ p(
            jr,
            {
              "data-modal-confirm": !0,
              variant: i.options.danger ? "danger-solid" : "hero",
              onClick: x,
              children: "Confirm"
            }
          ) : /* @__PURE__ */ p(jr, { "data-modal-confirm": !0, onClick: x, children: "Save" })
        ] }),
        children: /* @__PURE__ */ I("div", { className: "flex flex-col", style: { gap: a }, children: [
          (i == null ? void 0 : i.options.message) && /* @__PURE__ */ p("p", { style: { fontSize: d }, className: "text-[color:var(--ui-text-muted)] leading-relaxed", children: i.options.message }),
          (i == null ? void 0 : i.kind) === "confirm" && i.options.suppressKey && /* @__PURE__ */ p(
            Gl,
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
              ref: c,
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
const yd = 500, bd = 250, vd = 5, mn = 88, Ls = 4;
function xd(n, e) {
  const t = n.querySelectorAll("circle")[1], r = 2 * Math.PI * 40;
  t.style.strokeDasharray = String(r), t.style.strokeDashoffset = String(r);
  const i = performance.now(), o = (s) => {
    const l = s - i, c = Math.min(l / e, 1);
    t.style.strokeDashoffset = String(r * (1 - c)), c < 1 && requestAnimationFrame(o);
  };
  requestAnimationFrame(o);
}
function wd({ x: n, y: e, ms: t }) {
  const r = S(null), i = $r();
  return le(() => {
    r.current && xd(r.current, t);
  }, [t]), Xi(
    /* @__PURE__ */ p(
      "div",
      {
        style: {
          position: "fixed",
          left: n - mn / 2,
          top: e - mn / 2,
          width: mn,
          height: mn,
          zIndex: 99999,
          pointerEvents: "none"
        },
        children: /* @__PURE__ */ I("svg", { ref: r, width: mn, height: mn, viewBox: `0 0 ${mn} ${mn}`, children: [
          /* @__PURE__ */ p(
            "circle",
            {
              cx: mn / 2,
              cy: mn / 2,
              r: 40,
              fill: "none",
              stroke: "rgba(0,0,0,0.45)",
              strokeWidth: Ls + 2,
              strokeLinecap: "round"
            }
          ),
          /* @__PURE__ */ p(
            "circle",
            {
              cx: mn / 2,
              cy: mn / 2,
              r: 40,
              fill: "none",
              stroke: "rgba(255,255,255,0.85)",
              strokeWidth: Ls,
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
function Mg() {
  return { "data-no-longpress": "true" };
}
function kd(n) {
  const e = n.tagName;
  return !!(e === "INPUT" || e === "TEXTAREA" || e === "SELECT" || e === "BUTTON" || n.isContentEditable || n.closest("[data-no-longpress]") || n.closest("button, input, select, textarea"));
}
function Ag({
  children: n,
  showRing: e = !0,
  longPressMs: t = yd,
  targetSelector: r = "[data-context-menu]",
  shouldStartLongPress: i,
  onLongPress: o
}) {
  const [s, l] = ne(null), c = Ko(), u = S(null), a = S(null), d = S({ x: 0, y: 0, target: null }), f = S(!1), h = Math.min(bd, t * 0.5), m = S(i);
  m.current = i;
  const y = S(o);
  return y.current = o, le(() => {
    if (!qe || !c) return;
    const v = (k) => {
      if (!Eo(k.pointerType) || k.button !== 0) return;
      const N = k.target;
      if (!N.closest(r) || (m.current ? !m.current(N) : kd(N))) return;
      const T = k.clientX, O = k.clientY;
      d.current = { x: T, y: O, target: k.target }, f.current = !0, e && (a.current = setTimeout(() => l({ x: T, y: O }), h)), u.current = setTimeout(() => {
        if (!f.current) return;
        a.current && (clearTimeout(a.current), a.current = null), l(null);
        const F = d.current.target;
        if (!F) return;
        const w = y.current;
        if (w) {
          w(F, T, O);
          return;
        }
        const R = new MouseEvent("contextmenu", {
          bubbles: !0,
          cancelable: !0,
          clientX: T,
          clientY: O,
          button: 2,
          view: window
        });
        F.dispatchEvent(R);
      }, t);
    }, b = (k) => {
      if (!f.current || u.current === null) return;
      const N = k.clientX - d.current.x, T = k.clientY - d.current.y;
      Math.sqrt(N * N + T * T) > vd && (clearTimeout(u.current), u.current = null, a.current && (clearTimeout(a.current), a.current = null), f.current = !1, l(null));
    }, x = () => {
      u.current !== null && (clearTimeout(u.current), u.current = null), a.current !== null && (clearTimeout(a.current), a.current = null), f.current = !1, l(null);
    }, C = (k) => {
      Eo(k.pointerType) && (u.current !== null && (clearTimeout(u.current), u.current = null), a.current !== null && (clearTimeout(a.current), a.current = null), f.current = !1, l(null));
    };
    return c == null || c.addEventListener("pointerdown", v), c.addEventListener("pointermove", b), c.addEventListener("pointerup", x), c.addEventListener("pointercancel", x), c.addEventListener("pointerleave", C), () => {
      c.removeEventListener("pointerdown", v), c.removeEventListener("pointermove", b), c.removeEventListener("pointerup", x), c == null || c.removeEventListener("pointercancel", x), c == null || c.removeEventListener("pointerleave", C), u.current !== null && clearTimeout(u.current), a.current !== null && clearTimeout(a.current);
    };
  }, [e, t, h, r]), /* @__PURE__ */ I(bt, { children: [
    n,
    e && s && /* @__PURE__ */ p(wd, { x: s.x, y: s.y, ms: t - h })
  ] });
}
function Ig() {
  const n = Iu();
  return Au ? n === null || Eo(n) : !1;
}
const Sd = {
  border: "1px solid #d4d4d8",
  background: "rgba(255,255,255,0.94)",
  color: "#52525b",
  boxShadow: "0 2px 8px rgba(0,0,0,0.14)"
}, Cd = {
  border: "2px solid #2563eb",
  background: "#2563eb",
  color: "#fff",
  boxShadow: "0 4px 16px rgba(37,99,235,0.4)"
}, Nd = {
  border: "1px solid #f59e0b",
  background: "rgba(255, 251, 235, 0.94)",
  color: "#b45309",
  boxShadow: "0 2px 8px rgba(0,0,0,0.14)"
};
function Rg({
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
        ...e ? Nd : n ? Cd : Sd,
        ...t
      },
      ...s,
      children: o
    }
  );
}
const Cr = 1900, Nr = 2100;
function Hi(n, e) {
  return new Date(n, e + 1, 0).getDate();
}
function Hn(n, e, t) {
  return `${n}-${String(e + 1).padStart(2, "0")}-${String(t).padStart(2, "0")}`;
}
function Vr(n) {
  const e = /^(\d{4})-(\d{2})-(\d{2})$/.exec(n);
  if (!e) return null;
  const t = Number(e[1]), r = Number(e[2]) - 1, i = Number(e[3]);
  return r < 0 || r > 11 || i < 1 || i > Hi(t, r) ? null : { year: t, month: r, day: i };
}
function ac(n, e, t) {
  const r = n * 12 + e + t;
  let i = Math.floor(r / 12), o = (r % 12 + 12) % 12;
  return i < Cr && (i = Cr, o = 0), i > Nr && (i = Nr, o = 11), { year: i, month: o };
}
function ur(n, e) {
  const t = new Date(n.year, n.month, n.day + e), r = { year: t.getFullYear(), month: t.getMonth(), day: t.getDate() };
  return r.year < Cr || r.year > Nr ? null : r;
}
function Ps(n, e) {
  const t = ac(n.year, n.month, e);
  if (t.year < Cr || t.year > Nr) return null;
  const r = Math.min(n.day, Hi(t.year, t.month));
  return { year: t.year, month: t.month, day: r };
}
function Td(n) {
  return n === "ArrowLeft" || n === "ArrowRight" || n === "ArrowUp" || n === "ArrowDown" || n === "Home" || n === "End" || n === "PageUp" || n === "PageDown";
}
function Ed(n, e, t = {}) {
  const r = Vr(n);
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
      i = Ps(r, t.shiftKey ? -12 : -1);
      break;
    case "PageDown":
      i = Ps(r, t.shiftKey ? 12 : 1);
      break;
  }
  return i ? Hn(i.year, i.month, i.day) : n;
}
const Md = {
  weekday: "long",
  year: "numeric",
  month: "long",
  day: "numeric"
};
function uc(n, e, t, r) {
  return new Date(n, e, t).toLocaleDateString(r, Md);
}
function Ad(n, e) {
  const t = Vr(n);
  return t ? uc(t.year, t.month, t.day, e) : n;
}
function _r(n, e, t) {
  return new Date(n, e, 1).toLocaleDateString(t, { month: "long", year: "numeric" });
}
function Id(n) {
  try {
    return new Intl.RelativeTimeFormat(n, { numeric: "auto" }).format(0, "day");
  } catch {
    return "today";
  }
}
function Rd(n, e, t, r = {}) {
  const i = uc(n, e, t, r.locale);
  return r.today ? `${i}, ${Id(r.locale)}` : i;
}
const Dd = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"], $d = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
function Dg({ selected: n, onChange: e, theme: t, showChips: r = !0, className: i = "", initialView: o }) {
  const s = Qt(), l = t ?? (s == null ? void 0 : s.mode) ?? "light", c = /* @__PURE__ */ new Date(), u = (() => {
    if (!o) return c;
    const j = /* @__PURE__ */ new Date(o + "T00:00:00");
    return isNaN(j.getTime()) ? c : j;
  })(), a = Hn(c.getFullYear(), c.getMonth(), c.getDate()), [d, f] = ne(u.getFullYear()), [h, m] = ne(u.getMonth()), [y, v] = ne("days"), [b, x] = ne(null), [C, k] = ne(() => Hn(u.getFullYear(), u.getMonth(), u.getDate())), N = S(/* @__PURE__ */ new Map()), T = S(/* @__PURE__ */ new Map()), O = S(/* @__PURE__ */ new Map()), F = S(null), w = S(null), R = S(null), L = Ye(() => new Set(n), [n]), P = (j) => {
    L.has(j) ? e(n.filter((de) => de !== j)) : e([...n, j]);
  }, W = (j) => {
    const de = n.indexOf(j);
    R.current = { index: Math.max(de, 0), removedKey: j }, P(j);
  }, V = Ye(() => {
    const j = Hi(d, h), de = new Date(d, h, 1).getDay(), Be = [];
    for (let De = 0; De < de; De++) Be.push({ key: `pad-${De}`, day: 0, empty: !0 });
    for (let De = 1; De <= j; De++) Be.push({ key: Hn(d, h, De), day: De, empty: !1 });
    return Be;
  }, [d, h]), ae = `${d}-${String(h + 1).padStart(2, "0")}-`, ce = (j) => j.startsWith(ae), ie = n.find(ce), _ = ce(C) ? C : ce(a) ? a : ie ?? Hn(d, h, 1), B = (j) => {
    const de = N.current.get(j);
    return de ? (de.focus(), !0) : !1;
  };
  le(() => {
    if (y !== "days") return;
    const j = F.current;
    if (!j) return;
    const de = N.current.get(j);
    de && (F.current = null, de.focus());
  }, [y, d, h, V]), le(() => {
    if (y !== "months") return;
    const j = w.current;
    if (j == null) return;
    const de = T.current.get(j);
    de && (w.current = null, de.focus());
  }, [y, d, h]), le(() => {
    const j = R.current;
    if (!j || n.includes(j.removedKey)) return;
    R.current = null;
    const de = n[Math.min(j.index, n.length - 1)], Be = de != null ? O.current.get(de) : void 0;
    if (Be) {
      Be.focus();
      return;
    }
    if (y === "days") {
      const De = ce(j.removedKey) ? j.removedKey : _;
      De !== C && k(De);
      const $e = N.current.get(De);
      $e && $e.focus();
    } else {
      const De = T.current.get(h);
      De && De.focus();
    }
  }, [n, y, d, h, C, _]);
  const K = (j) => f((de) => Math.max(Cr, Math.min(Nr, de + j))), me = (j) => {
    const de = ac(d, h, j);
    if (de.year === d && de.month === h) return;
    const Be = Vr(_), De = Math.min((Be == null ? void 0 : Be.day) ?? 1, Hi(de.year, de.month));
    f(de.year), m(de.month), k(Hn(de.year, de.month, De));
  }, A = () => {
    if (b === null) return;
    const j = parseInt(b, 10);
    !isNaN(j) && j >= Cr && j <= Nr && f(j), x(null);
  }, ee = () => {
    w.current = h, v("months");
  }, ke = (j) => {
    m(j), v("days");
    const de = `${d}-${String(j + 1).padStart(2, "0")}-`;
    let De = n.find(($e) => $e.startsWith(de)) ?? (d === c.getFullYear() && j === c.getMonth() ? a : Hn(d, j, 1));
    Vr(De) || (De = Hn(d, j, 1)), k(De), F.current = De;
  }, ge = () => {
    f(c.getFullYear()), m(c.getMonth()), v("days"), k(a), F.current = a;
  }, Ee = (j) => {
    const de = Vr(j);
    de && (k(j), de.year !== d || de.month !== h ? (F.current = j, f(de.year), m(de.month)) : B(j));
  }, Oe = (j, de) => {
    if (j.altKey || j.ctrlKey || j.metaKey || !Td(j.key)) return;
    j.preventDefault();
    const Be = Ed(de, j.key, { shiftKey: j.shiftKey });
    Be !== de && Ee(Be);
  }, Le = (j) => n.some((de) => de.startsWith(`${d}-${String(j + 1).padStart(2, "0")}`)), Ce = ut(), H = q(4, 8, Ce), re = q(16, 20, Ce), Q = q(10, 11, Ce), xe = q(6, 8, Ce), Se = q(12, 14, Ce), Ie = q(6, 10, Ce), Ae = q(12, 14, Ce), gt = q(8, 12, Ce), Ve = q(10, 12, Ce), E = q(6, 10, Ce), U = q(2, 6, Ce), fe = q(64, 80, Ce), ze = { padding: H }, we = { width: re, height: re }, ue = { fontSize: Q, paddingTop: xe, paddingBottom: xe }, oe = { fontSize: Se, paddingTop: Ie, paddingBottom: Ie }, Pe = { fontSize: Ae, paddingTop: gt, paddingBottom: gt }, Xe = { fontSize: Ve, padding: `${U}px ${E}px` }, ft = "bg-[var(--ui-date-selected-bg)] text-[color:var(--ui-date-selected-text)] hover:bg-[var(--ui-date-selected-hover-bg)]", st = "text-[color:var(--ui-text)] hover:bg-[var(--ui-card-hover)]";
  return /* @__PURE__ */ I("div", { "data-mode": l, "data-accent": s == null ? void 0 : s.accent, "data-surface": s == null ? void 0 : s.surface, className: `border rounded-lg overflow-hidden w-full border-[color:var(--ui-border-strong)] bg-[var(--ui-date-body-bg)] text-[color:var(--ui-text)] ${i}`, children: [
    /* @__PURE__ */ I("div", { className: "flex items-center justify-between px-3 py-2 border-b bg-[var(--ui-date-header-bg)] text-[color:var(--ui-date-header-text)] border-[color:var(--ui-border)]", children: [
      /* @__PURE__ */ p(
        "button",
        {
          type: "button",
          onClick: () => y === "months" ? K(-1) : me(-1),
          style: ze,
          className: "rounded transition-colors text-[color:var(--ui-date-header-muted)] hover:bg-[var(--ui-date-header-hover)] hover:text-[color:var(--ui-date-header-text)]",
          "aria-label": y === "months" ? "Previous year" : "Previous month",
          children: /* @__PURE__ */ p(Cl, { style: we })
        }
      ),
      y === "days" ? /* @__PURE__ */ p(
        "button",
        {
          type: "button",
          onClick: ee,
          "aria-label": `${_r(d, h)} — select year and month`,
          className: "text-sm font-semibold rounded px-2 py-0.5 transition-colors text-[color:var(--ui-date-header-text)] hover:bg-[var(--ui-date-header-hover)]",
          children: _r(d, h)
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
          onClick: () => y === "months" ? K(1) : me(1),
          style: ze,
          className: "rounded transition-colors text-[color:var(--ui-date-header-muted)] hover:bg-[var(--ui-date-header-hover)] hover:text-[color:var(--ui-date-header-text)]",
          "aria-label": y === "months" ? "Next year" : "Next month",
          children: /* @__PURE__ */ p(Li, { style: we })
        }
      )
    ] }),
    /* @__PURE__ */ p("div", { role: "status", "aria-live": "polite", "aria-atomic": "true", className: "ui-visually-hidden", children: _r(d, h) }),
    y === "months" ? /* @__PURE__ */ I("div", { children: [
      /* @__PURE__ */ p("div", { role: "group", "aria-label": "Months", className: "grid grid-cols-3 text-center", children: $d.map((j, de) => /* @__PURE__ */ I(
        "button",
        {
          ref: (Be) => {
            Be ? T.current.set(de, Be) : T.current.delete(de);
          },
          type: "button",
          onClick: () => ke(de),
          "aria-label": _r(d, de),
          "aria-current": de === h ? "true" : void 0,
          style: Pe,
          className: `relative font-medium transition-colors border-b border-[color:var(--ui-border)] ${de === h ? ft : st}`,
          children: [
            j,
            Le(de) && /* @__PURE__ */ p("span", { className: `absolute bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full ${de === h ? "bg-[var(--ui-date-selected-text)]" : "bg-[var(--ui-accent-solid)]"}` })
          ]
        },
        j
      )) }),
      /* @__PURE__ */ p("div", { className: "text-center border-t border-[color:var(--ui-border)]", children: /* @__PURE__ */ p(
        "button",
        {
          type: "button",
          onClick: ge,
          style: { paddingTop: Ie, paddingBottom: Ie, fontSize: Se },
          className: "px-3 font-semibold rounded transition-colors text-[color:var(--ui-text-muted)] hover:text-[color:var(--ui-text-strong)] hover:bg-[var(--ui-card-hover)]",
          children: "Today"
        }
      ) })
    ] }) : /* @__PURE__ */ I(
      "div",
      {
        role: "group",
        "aria-label": _r(d, h),
        className: "grid grid-cols-7 text-center",
        children: [
          Dd.map((j) => /* @__PURE__ */ p("div", { "aria-hidden": "true", style: ue, className: "font-semibold uppercase tracking-wider border-b text-[color:var(--ui-text-faint)] border-[color:var(--ui-border)]", children: j }, j)),
          V.map((j) => j.empty ? /* @__PURE__ */ p("div", {}, j.key) : /* @__PURE__ */ p(
            "button",
            {
              ref: (de) => {
                de ? N.current.set(j.key, de) : N.current.delete(j.key);
              },
              type: "button",
              onClick: () => P(j.key),
              onFocus: () => k(j.key),
              onKeyDown: (de) => Oe(de, j.key),
              tabIndex: j.key === _ ? 0 : -1,
              "aria-pressed": L.has(j.key),
              "aria-current": j.key === a ? "date" : void 0,
              "aria-label": Rd(d, h, j.day, { today: j.key === a }),
              style: oe,
              className: `font-medium transition-colors border-b border-[color:var(--ui-border)] ${L.has(j.key) ? ft : st}`,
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
        const de = /* @__PURE__ */ new Date(j + "T00:00:00"), Be = de.getFullYear() === c.getFullYear() ? de.toLocaleString("default", { month: "short", day: "numeric" }) : de.toLocaleString("default", { month: "short", day: "numeric", year: "numeric" });
        return /* @__PURE__ */ I(
          "button",
          {
            ref: (De) => {
              De ? O.current.set(j, De) : O.current.delete(j);
            },
            type: "button",
            onClick: () => W(j),
            "aria-label": `Remove ${Be} — ${Ad(j)}`,
            style: Xe,
            className: "inline-flex items-center gap-1 rounded font-medium cursor-pointer transition-colors bg-[var(--ui-date-chip-bg)] text-[color:var(--ui-date-chip-text)] hover:bg-[var(--ui-date-chip-hover-bg)]",
            children: [
              Be,
              /* @__PURE__ */ p("span", { className: "leading-none text-[color:var(--ui-text-muted)]", "aria-hidden": "true", children: "×" })
            ]
          },
          j
        );
      }) })
    ] })
  ] });
}
function $g({
  items: n,
  selected: e,
  onToggle: t,
  title: r,
  onToggleAll: i,
  allSelected: o = !1,
  toggleAllLabel: s,
  emptyHint: l = "Nothing here",
  maxHeight: c,
  disabled: u = !1,
  checkPosition: a = "leading",
  theme: d,
  className: f = ""
}) {
  const h = (k) => e instanceof Set ? e.has(k) : e.includes(k), m = ut(), y = q(12, 16, m), v = q(8, 12, m), b = q(12, 14, m), x = q(16, 20, m), C = r != null || i != null;
  return /* @__PURE__ */ I("div", { className: f, ...d ? { "data-theme": d } : {}, children: [
    C && /* @__PURE__ */ I("div", { className: "flex items-center justify-between ui-checklist-header", children: [
      r != null && /* @__PURE__ */ p("span", { className: "ui-checklist-title", children: r }),
      i != null && /* @__PURE__ */ p("button", { type: "button", disabled: u, onClick: i, className: "ui-checklist-toggleall", children: s ?? (o ? "Deselect all" : "Select all") })
    ] }),
    /* @__PURE__ */ I(
      "div",
      {
        className: `ui-checklist scrollbar-custom ${u ? "ui-checklist-disabled" : ""}`,
        style: c ? { maxHeight: c, overflowY: "auto" } : void 0,
        children: [
          n.map((k) => {
            const N = h(k.id), T = /* @__PURE__ */ p(Yo, { checked: N, size: x });
            return /* @__PURE__ */ I(
              "button",
              {
                type: "button",
                disabled: u,
                onClick: () => t(k.id),
                "aria-pressed": N,
                className: `ui-checklist-item ${N ? "ui-checklist-item-checked" : ""}`,
                style: { padding: `${v}px ${y}px`, fontSize: b },
                ...k.dataProps,
                children: [
                  a === "leading" && T,
                  k.leading != null && /* @__PURE__ */ p("span", { className: "ui-checklist-leading", children: k.leading }),
                  /* @__PURE__ */ p("span", { className: "ui-checklist-label", children: k.label }),
                  k.secondary != null && /* @__PURE__ */ p("span", { className: "ui-checklist-secondary", children: k.secondary }),
                  a === "trailing" && /* @__PURE__ */ p("span", { className: "ml-auto flex shrink-0", children: T })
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
function Lg({
  items: n,
  value: e,
  onChange: t,
  title: r,
  "aria-label": i,
  "aria-labelledby": o,
  emptyHint: s = "Nothing here",
  maxHeight: l,
  compact: c = !1,
  disabled: u = !1,
  theme: a,
  className: d = ""
}) {
  const f = ut(), h = c ? 10 : q(12, 16, f), m = c ? 6 : q(8, 12, f), y = c ? 12 : q(12, 14, f), v = c ? 14 : q(16, 20, f), b = Ur(), x = Ur(), C = o ?? (r != null ? x : void 0);
  return /* @__PURE__ */ I("div", { className: d, ...a ? { "data-theme": a } : {}, children: [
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
                style: { padding: `${m}px ${h}px`, fontSize: y },
                children: [
                  /* @__PURE__ */ p(
                    "input",
                    {
                      type: "radio",
                      className: "ui-radio-input",
                      name: b,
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
const Pg = ({
  className: n,
  children: e,
  reference: t,
  placement: r = "top",
  anchorMode: i = "visible",
  offset: o = 8
}) => {
  const s = ci(), { refs: l, floatingStyles: c } = Ga({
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
          const a = (x = u.elements.floating.ownerDocument) == null ? void 0 : x.defaultView;
          if (!a) return {};
          const d = u.rects.reference, f = Math.max(d.x, 0), h = Math.max(d.y, 0), m = Math.min(d.x + d.width, a.innerWidth), y = Math.min(d.y + d.height, a.innerHeight);
          if (m <= f || y <= h) return {};
          const v = r === "left" ? m - (d.x + d.width) : r === "right" ? f - d.x : 0, b = r === "top" ? h - d.y : r === "bottom" ? y - (d.y + d.height) : 0;
          return { x: u.x + v, y: u.y + b };
        }
      },
      Tl(o),
      El({ padding: 8 }),
      Ml({ padding: 8 }),
      // Final hard clamp into the viewport. Floating UI's shift measures the
      // panel's *current* DOM rect (one update behind), so a large scroll jump
      // can leave it off-screen next to a scrolled-out reference — this clamp
      // uses the freshly computed coords + measured size and always wins.
      {
        name: "viewportClamp",
        fn: (u) => {
          var y;
          const a = (y = u.elements.floating.ownerDocument) == null ? void 0 : y.defaultView;
          if (!a) return {};
          const d = u.rects.floating.width, f = u.rects.floating.height, h = Math.max(8, Math.min(u.x, a.innerWidth - d - 8)), m = Math.max(8, Math.min(u.y, a.innerHeight - f - 8));
          return { x: h, y: m };
        }
      }
    ],
    whileElementsMounted: Xa
  });
  return ot(() => {
    t && l.setReference(t);
  }, [t, l]), /* @__PURE__ */ I(bt, { children: [
    !t && /* @__PURE__ */ p("div", { ref: l.setReference, className: "ui-chrome-anchor", "aria-hidden": !0 }),
    s && Xi(
      /* @__PURE__ */ p(
        "div",
        {
          ref: l.setFloating,
          className: `ui-chrome ${n}`,
          style: c,
          onMouseDown: (u) => u.stopPropagation(),
          onClick: (u) => u.stopPropagation(),
          onDragStart: (u) => u.preventDefault(),
          children: e
        }
      ),
      s.document.body
    )
  ] });
}, Ld = 100;
let gr = null;
function Pd(n) {
  gr && gr !== n && gr(), gr = n;
}
function zs(n) {
  gr === n && (gr = null);
}
function zd(n, e) {
  if (!e || !dt.isValidElement(n)) return {};
  const t = n.props;
  if (t["aria-label"] || t.title) return {};
  const r = t.children;
  if (typeof r == "string" ? r.trim().length > 0 : Array.isArray(r) ? r.some((s) => typeof s == "string" && s.trim().length > 0) : !1) return {};
  const o = e.split(`
`)[0].replace(/^•\s*/, "").trim().slice(0, 80);
  return o ? { "aria-label": o } : {};
}
const fr = ({ content: n, children: e }) => {
  const t = Qt(), r = ut(), i = q(10, 12, r), o = q(6, 6, r), s = q(10, 12, r), l = { padding: `${o}px ${i}px`, fontSize: s }, c = $r(), u = ci(), a = Ur(), [d, f] = ne(!1), [h, m] = ne({ x: 0, y: 0 }), [y, v] = ne(!1), b = S(null), x = S(null), C = S(null), k = S(!1), N = S(!1);
  le(() => {
    v(!0);
  }, []);
  const T = () => {
    if (!b.current) return;
    const ce = b.current.getBoundingClientRect();
    m({ x: ce.left + ce.width / 2, y: ce.top });
  }, O = () => {
    C.current && (clearTimeout(C.current), C.current = null);
  }, F = S(null);
  F.current || (F.current = () => {
    O(), k.current = !1, N.current = !1, f(!1), zs(F.current);
  });
  const w = F.current, R = () => {
    O(), T(), f(!0), Pd(w);
  }, L = () => {
    O(), C.current = setTimeout(() => {
      C.current = null, !k.current && !N.current && w();
    }, Ld);
  };
  le(() => () => {
    C.current && clearTimeout(C.current), zs(w);
  }, [w]), le(() => (d && u && (T(), u.addEventListener("scroll", T, !0)), () => u == null ? void 0 : u.removeEventListener("scroll", T, !0)), [d]), le(() => {
    var _;
    if (!d) return;
    const ce = ((_ = b.current) == null ? void 0 : _.ownerDocument) ?? document, ie = (B) => {
      var me, A;
      const K = B.target;
      K && ((me = b.current) != null && me.contains(K) || (A = x.current) != null && A.contains(K) || w());
    };
    return ce.addEventListener("pointerdown", ie, !0), () => ce.removeEventListener("pointerdown", ie, !0);
  }, [d, w]);
  const P = zd(e, n), W = dt.isValidElement(e) ? e.props : null, V = n && Object.keys(P).length === 0 && !(W != null && W["aria-describedby"]) ? { "aria-describedby": a } : {}, ae = dt.isValidElement(e) ? dt.cloneElement(e, { ...P, ...V }) : e;
  return /* @__PURE__ */ I(
    "div",
    {
      ref: b,
      className: "inline-flex",
      onMouseEnter: () => {
        k.current = !0, R();
      },
      onMouseLeave: () => {
        k.current = !1, N.current = !1, L();
      },
      onFocusCapture: (ce) => {
        ce.target !== ce.currentTarget && (N.current = !0, R());
      },
      onBlurCapture: (ce) => {
        ce.relatedTarget && ce.currentTarget.contains(ce.relatedTarget) || (N.current = !1, L());
      },
      onKeyDown: (ce) => {
        ce.key !== "Escape" || ce.defaultPrevented || w();
      },
      children: [
        ae,
        y && Xi(
          /* @__PURE__ */ I(
            "div",
            {
              ref: x,
              id: a,
              role: "tooltip",
              hidden: !d,
              "data-mode": t == null ? void 0 : t.mode,
              "data-accent": t == null ? void 0 : t.accent,
              className: "ui-tooltip fixed rounded shadow-xl whitespace-nowrap leading-relaxed max-w-xs border border-[color:var(--ui-tooltip-border)] bg-[var(--ui-tooltip-bg)] text-[color:var(--ui-tooltip-text)] pointer-events-none",
              style: { ...l, left: h.x, top: h.y - 4, transform: "translate(-50%, -100%)", zIndex: 99999 },
              children: [
                n.split(`
• `).map((ce, ie) => /* @__PURE__ */ p("div", { className: ie > 0 ? "mt-0.5 pt-0.5 border-t border-[color:var(--ui-tooltip-sep)]" : "", children: ce }, ie)),
                /* @__PURE__ */ p("div", { className: "absolute top-full left-1/2 -translate-x-1/2 -mt-px border-4 border-transparent border-t-[color:var(--ui-tooltip-bg)]" })
              ]
            }
          ),
          c ?? document.body
        )
      ]
    }
  );
}, Od = 250;
function Fd(n, e, t) {
  const [r, i] = dt.useState(null), [o, s] = dt.useState(!1), l = dt.useRef(null), c = dt.useRef(t);
  c.current = t;
  const u = dt.useCallback(() => {
    var f;
    const d = (f = e.current) == null ? void 0 : f[c.current];
    d && i({ left: d.offsetLeft, width: d.offsetWidth });
  }, [e]);
  dt.useLayoutEffect(() => {
    u();
  }, [t, u]), dt.useLayoutEffect(() => {
    const d = n.current;
    if (!d) return;
    const f = () => {
      s(!0), l.current && clearTimeout(l.current), l.current = setTimeout(() => s(!1), Od), u();
    }, h = new ResizeObserver(f);
    h.observe(d);
    for (const m of e.current ?? []) m && h.observe(m);
    return () => {
      h.disconnect(), l.current && (clearTimeout(l.current), l.current = null);
    };
  }, [n, e, u]);
  const a = dt.useMemo(
    () => {
      var d;
      return typeof window < "u" && !!((d = window.matchMedia) != null && d.call(window, "(prefers-reduced-motion: reduce)").matches);
    },
    []
  );
  return {
    style: r ? { left: 0, width: r.width, transform: `translateX(${r.left}px)` } : null,
    motionClass: a || o ? "" : "transition-[transform,width] duration-200 ease-out"
  };
}
function ro() {
  const n = ut(), e = qe, t = e ? q(28, 40, n) : 28, r = e ? q(28, 40, n) : 28, i = e ? q(10, 14, n) : 10, o = e ? q(10, 14, n) : 10, s = e ? q(8, 10, n) : 8;
  return {
    toggle: { width: t, height: t },
    control: { height: r, padding: `0 ${i}px`, fontSize: o },
    input: { height: r, padding: `0 ${s}px`, fontSize: o }
  };
}
const zg = qe ? "text-xs font-semibold text-[color:var(--ui-label)] uppercase tracking-wider shrink-0 w-24" : "text-[9px] font-semibold text-[color:var(--ui-label)] uppercase tracking-wider shrink-0 w-16", Bd = qe ? "h-10 px-3.5 text-sm font-medium rounded bg-[var(--ui-btn-bg)] border border-[color:var(--ui-input-border)] text-[color:var(--ui-text)] hover:bg-[var(--ui-item-hover-bg)] disabled:opacity-30 flex items-center gap-2 transition-colors" : "h-7 px-2.5 text-[10px] font-medium rounded bg-[var(--ui-btn-bg)] border border-[color:var(--ui-input-border)] text-[color:var(--ui-text)] hover:bg-[var(--ui-item-hover-bg)] disabled:opacity-30 flex items-center gap-1.5 transition-colors", wi = qe ? "h-10 px-3 text-sm font-medium rounded bg-[var(--ui-btn-bg)] border border-[color:var(--ui-input-border)] text-[color:var(--ui-text-muted)] hover:bg-[var(--ui-item-hover-bg)] disabled:opacity-25 flex items-center gap-1 transition-colors" : "h-7 px-2 text-[10px] font-medium rounded bg-[var(--ui-btn-bg)] border border-[color:var(--ui-input-border)] text-[color:var(--ui-text-muted)] hover:bg-[var(--ui-item-hover-bg)] disabled:opacity-25 flex items-center gap-0.5 transition-colors", Hd = "hover:bg-[var(--ui-danger-hover-bg)] hover:text-[color:var(--ui-danger-hover-text)]", Og = qe ? "h-10 w-10 rounded border flex items-center justify-center disabled:opacity-25 transition-colors" : "h-7 w-7 rounded border flex items-center justify-center disabled:opacity-25 transition-colors", Fg = "bg-[var(--ui-accent-selected-bg)] border-[var(--ui-border-strong)] text-[color:var(--ui-accent-selected-text)]", Bg = "bg-[var(--ui-btn-bg)] border-[color:var(--ui-input-border)] text-[color:var(--ui-text-faint)] hover:bg-[var(--ui-item-hover-bg)]", Kd = qe ? "h-10 px-2.5 text-sm bg-[var(--ui-input-bg)] border border-[color:var(--ui-input-border)] rounded text-[color:var(--ui-input-text)] placeholder:text-[color:var(--ui-text-disabled)] outline-none focus:border-[var(--ui-input-focus-border)] disabled:opacity-30" : "h-7 px-2 text-[10px] bg-[var(--ui-input-bg)] border border-[color:var(--ui-input-border)] rounded text-[color:var(--ui-input-text)] placeholder:text-[color:var(--ui-text-disabled)] outline-none focus:border-[var(--ui-input-focus-border)] disabled:opacity-30", Hg = qe ? "w-14 h-9 bg-[var(--ui-input-bg)] border border-[color:var(--ui-input-border)] rounded text-sm text-center text-[color:var(--ui-input-text)] outline-none focus:border-[var(--ui-input-focus-border)] shrink-0 read-only:opacity-50" : "w-10 h-6 bg-[var(--ui-input-bg)] border border-[color:var(--ui-input-border)] rounded text-[11px] text-center text-[color:var(--ui-input-text)] outline-none focus:border-[var(--ui-input-focus-border)] shrink-0 read-only:opacity-50", dc = qe ? "w-px h-7 bg-[var(--ui-sep)] mx-1" : "w-px h-5 bg-[var(--ui-sep)] mx-0.5", _d = "inline-flex rounded-[var(--ui-radius-btn)] overflow-hidden border border-[var(--ui-border-strong)]", jd = qe ? "h-10 px-3 text-sm rounded bg-[var(--ui-input-bg)] border border-[color:var(--ui-input-border)] text-[color:var(--ui-input-text)] hover:border-[var(--ui-input-focus-border)] disabled:opacity-30 disabled:pointer-events-none flex items-center justify-between gap-1" : "h-7 px-2.5 text-[10px] rounded bg-[var(--ui-input-bg)] border border-[color:var(--ui-input-border)] text-[color:var(--ui-input-text)] hover:border-[var(--ui-input-focus-border)] disabled:opacity-30 disabled:pointer-events-none flex items-center justify-between gap-1", ki = ({ onClick: n, disabled: e, title: t, className: r = Bd, children: i }) => {
  const o = ro();
  return /* @__PURE__ */ p(fr, { content: t, children: /* @__PURE__ */ p("button", { onClick: n, disabled: e, "aria-label": t, style: o.control, className: `${r} ${e ? "disabled:opacity-30 disabled:pointer-events-none" : ""}`, children: i }) });
}, Si = {
  wrap: "border-[color:var(--ui-border-strong)] bg-[var(--ui-seg-track-bg)]",
  pill: "bg-[var(--ui-seg-pill)]",
  active: "text-[color:var(--ui-accent-pill-text)]",
  idle: "text-[color:var(--ui-text-muted)] hover:text-[color:var(--ui-text-strong)] hover:bg-[var(--ui-seg-hover)]"
}, Kg = ({ value: n, options: e, onChange: t, disabled: r, active: i, stretch: o, dense: s, variant: l = "chrome", theme: c, tablist: u, iconCollapse: a = !1, iconWithLabel: d = !0, ariaLabel: f }) => {
  const h = Qt(), m = c ?? Bu(h), y = c === "blue" || c === "emerald" ? c : (h == null ? void 0 : h.accent) ?? "zinc", v = { "data-mode": m === "dark" ? "dark" : "light", "data-accent": y }, b = ro(), x = ut(), C = s && !qe ? 24 : b.control.height, k = jn({ px: 12, py: 6, fs: 12 }, { px: 16, py: 10, fs: 14 }), N = qe ? k : { padding: "0 12px", fontSize: 12, height: s ? 20 : 24 }, T = (L) => i ? i(L) : n === L, O = dt.useRef(null), F = dt.useRef([]), w = Math.max(0, e.findIndex((L) => T(L.v))), R = Fd(O, F, w);
  return l === "track" ? /* @__PURE__ */ I(
    "div",
    {
      ref: O,
      role: u ? "tablist" : "group",
      "aria-label": f,
      ...v,
      className: `relative inline-flex items-center rounded-[var(--ui-radius-btn)] border p-0.5 ${qe ? "" : s ? "h-[26px]" : "h-[30px]"} ${o ? "w-full" : ""} ${Si.wrap}`,
      children: [
        R.style && /* @__PURE__ */ p(
          "span",
          {
            "aria-hidden": !0,
            className: `absolute rounded-[var(--ui-radius-inset)] ${Si.pill} ${R.motionClass}`,
            style: { ...R.style, top: 2, bottom: 2 }
          }
        ),
        e.map((L, P) => {
          const W = T(L.v), V = a && !!L.icon;
          return /* @__PURE__ */ p(
            "button",
            {
              ref: (ae) => {
                F.current[P] = ae;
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
              style: N,
              className: `relative z-10 inline-flex cursor-pointer select-none items-center justify-center whitespace-nowrap rounded-[var(--ui-radius-inset)] font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-30 ${V ? "group gap-0" : "gap-1.5"} ${o ? "flex-1" : ""} ${W ? Si.active : Si.idle}`,
              children: /* @__PURE__ */ p(
                Xl,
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
    /* @__PURE__ */ I("div", { ref: O, ...v, className: `relative ${_d} bg-[var(--ui-seg-track-bg)]${o ? " w-full" : ""}`, children: [
      R.style && /* @__PURE__ */ p(
        "span",
        {
          "aria-hidden": !0,
          className: `absolute bg-[var(--ui-accent-pill-bg)] ${R.motionClass}`,
          style: { ...R.style, top: 0, bottom: 0 }
        }
      ),
      e.map((L, P) => {
        const W = T(L.v);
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
}, _g = ({ children: n }) => /* @__PURE__ */ I("div", { className: "flex items-center gap-2 min-w-max", children: [
  /* @__PURE__ */ p("span", { className: qe ? "text-xs font-semibold text-[color:var(--ui-label)] uppercase tracking-wider" : "text-[9px] font-semibold text-[color:var(--ui-label)] uppercase tracking-wider", children: n }),
  /* @__PURE__ */ p("div", { className: "h-px bg-[var(--ui-sep)]", style: { minWidth: 24, flex: 1 } })
] }), Wd = "text-[10px] font-medium text-[color:var(--ui-label)] uppercase tracking-wider mb-1", qd = "text-[10px] font-medium text-[color:var(--ui-label)] uppercase tracking-wider w-28 shrink-0", jg = ({ label: n, children: e, tall: t }) => /* @__PURE__ */ I("div", { className: t ? "flex flex-col gap-1 py-0.5" : "flex items-center gap-2 py-0.5", children: [
  n && /* @__PURE__ */ p("span", { className: t ? Wd : qd, children: n }),
  e
] }), Wg = ({ leading: n, trailing: e, className: t = "" }) => /* @__PURE__ */ I("div", { className: `flex flex-wrap items-center gap-1.5 px-2.5 py-1.5 rounded-md bg-[var(--ui-card-bg)] border border-[color:var(--ui-card-border)] min-w-0 ${t}`, children: [
  n,
  e && /* @__PURE__ */ p("div", { className: "ml-auto flex flex-wrap items-center justify-end gap-1", children: e })
] }), qg = ({ readOnly: n, onDuplicate: e, onRemove: t, onMove: r, compact: i }) => (
  // One unbreakable cluster: when a header's trailing wraps, the move pair and
  // the duplicate/delete pair stay together (no orphaned icons on a line).
  /* @__PURE__ */ I("div", { className: "flex items-center gap-1 shrink-0", children: [
    /* @__PURE__ */ p(ki, { onClick: () => r(-1), disabled: n, title: "Move up", className: wi, children: /* @__PURE__ */ p(Pa, { className: "w-2.5 h-2.5" }) }),
    /* @__PURE__ */ p(ki, { onClick: () => r(1), disabled: n, title: "Move down", className: wi, children: /* @__PURE__ */ p(za, { className: "w-2.5 h-2.5" }) }),
    /* @__PURE__ */ p(ki, { onClick: e, disabled: n, title: "Duplicate", className: wi, children: /* @__PURE__ */ p(Sl, { className: "w-2.5 h-2.5" }) }),
    /* @__PURE__ */ p("div", { className: dc }),
    /* @__PURE__ */ p(ki, { onClick: t, disabled: n, title: "Delete", className: `${wi} ${Hd}`, children: /* @__PURE__ */ p(No, { className: "w-2.5 h-2.5" }) })
  ] })
);
var Os = Object.defineProperty, Vd = (n, e) => {
  let t = {};
  for (var r in n) Os(t, r, {
    get: n[r],
    enumerable: !0
  });
  return Os(t, Symbol.toStringTag, { value: "Module" }), t;
};
function _t(n) {
  this.content = n;
}
_t.prototype = {
  constructor: _t,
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
    return i == -1 ? o.push(t || n, e) : (o[i + 1] = e, t && (o[i] = t)), new _t(o);
  },
  // :: (string) → OrderedMap
  // Return a map with the given key removed, if it existed.
  remove: function(n) {
    var e = this.find(n);
    if (e == -1) return this;
    var t = this.content.slice();
    return t.splice(e, 2), new _t(t);
  },
  // :: (string, any) → OrderedMap
  // Add a new key to the start of the map.
  addToStart: function(n, e) {
    return new _t([n, e].concat(this.remove(n).content));
  },
  // :: (string, any) → OrderedMap
  // Add a new key to the end of the map.
  addToEnd: function(n, e) {
    var t = this.remove(n).content.slice();
    return t.push(n, e), new _t(t);
  },
  // :: (string, string, any) → OrderedMap
  // Add a key after the given key. If `place` is not found, the new
  // key is added to the end.
  addBefore: function(n, e, t) {
    var r = this.remove(e), i = r.content.slice(), o = r.find(n);
    return i.splice(o == -1 ? i.length : o, 0, e, t), new _t(i);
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
    return n = _t.from(n), n.size ? new _t(n.content.concat(this.subtract(n).content)) : this;
  },
  // :: (union<Object, OrderedMap>) → OrderedMap
  // Create a new map by appending the keys in this map that don't
  // appear in `map` after the keys in `map`.
  append: function(n) {
    return n = _t.from(n), n.size ? new _t(this.subtract(n).content.concat(n.content)) : this;
  },
  // :: (union<Object, OrderedMap>) → OrderedMap
  // Create a map containing all the keys in this map that don't
  // appear in `map`.
  subtract: function(n) {
    var e = this;
    n = _t.from(n);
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
_t.from = function(n) {
  if (n instanceof _t) return n;
  var e = [];
  if (n) for (var t in n) e.push(t, n[t]);
  return new _t(e);
};
function fc(n, e, t) {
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
      let s = i.text, l = o.text, c = 0;
      for (; s[c] == l[c]; c++)
        t++;
      return c && c < s.length && c < l.length && mc(s.charCodeAt(c - 1)) && pc(s.charCodeAt(c)) && t--, t;
    }
    if (i.content.size || o.content.size) {
      let s = fc(i.content, o.content, t + 1);
      if (s != null)
        return s;
    }
    t += i.nodeSize;
  }
}
function hc(n, e, t, r) {
  for (let i = n.childCount, o = e.childCount; ; ) {
    if (i == 0 || o == 0)
      return i == o ? null : { a: t, b: r };
    let s = n.child(--i), l = e.child(--o), c = s.nodeSize;
    if (s == l) {
      t -= c, r -= c;
      continue;
    }
    if (!s.sameMarkup(l))
      return { a: t, b: r };
    if (s.isText && s.text != l.text) {
      let u = s.text, a = l.text, d = u.length, f = a.length;
      for (; d > 0 && f > 0 && u[d - 1] == a[f - 1]; )
        d--, f--, t--, r--;
      return d && f && d < u.length && mc(u.charCodeAt(d - 1)) && pc(u.charCodeAt(d)) && (t++, r++), { a: t, b: r };
    }
    if (s.content.size || l.content.size) {
      let u = hc(s.content, l.content, t - 1, r - 1);
      if (u)
        return u;
    }
    t -= c, r -= c;
  }
}
function pc(n) {
  return n >= 56320 && n < 57344;
}
function mc(n) {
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
      let c = this.content[s], u = l + c.nodeSize;
      if (u > e && r(c, i + l, o || null, s) !== !1 && c.content.size) {
        let a = l + 1;
        c.nodesBetween(Math.max(0, e - a), Math.min(c.content.size, t - a), r, i + a);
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
    return this.nodesBetween(e, t, (l, c) => {
      let u = l.isText ? l.text.slice(Math.max(e, c) - c, t - c) : l.isLeaf ? i ? typeof i == "function" ? i(l) : i : l.type.spec.leafText ? l.type.spec.leafText(l) : "" : "";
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
        let l = this.content[o], c = s + l.nodeSize;
        c > e && ((s < e || c > t) && (l.isText ? l = l.cut(Math.max(0, e - s), Math.min(l.text.length, t - s)) : l = l.cut(Math.max(0, e - s - 1), Math.min(l.content.size, t - s - 1))), r.push(l), i += l.nodeSize), s = c;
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
    return fc(this, e, t);
  }
  /**
  Find the first position, searching from the end, at which this
  fragment and the given fragment differ, or `null` if they are
  the same. Since this position will not be the same in both
  nodes, an object with two separate positions is returned.
  */
  findDiffEnd(e, t = this.size, r = e.size) {
    return hc(this, e, t, r);
  }
  /**
  Find the index and inner offset corresponding to a given relative
  position in this fragment. The result object will be reused
  (overwritten) the next time the function is called. @internal
  */
  findIndex(e) {
    if (e == 0)
      return Ci(0, e);
    if (e == this.size)
      return Ci(this.content.length, e);
    if (e > this.size || e < 0)
      throw new RangeError(`Position ${e} outside of fragment (${this})`);
    for (let t = 0, r = 0; ; t++) {
      let i = this.child(t), o = r + i.nodeSize;
      if (o >= e)
        return o == e ? Ci(t + 1, o) : Ci(t, r);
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
const yo = { index: 0, offset: 0 };
function Ci(n, e) {
  return yo.index = n, yo.offset = e, yo;
}
function Ki(n, e) {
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
      if (!Ki(n[r], e[r]))
        return !1;
  } else {
    for (let r in n)
      if (!(r in e) || !Ki(n[r], e[r]))
        return !1;
    for (let r in e)
      if (!(r in n))
        return !1;
  }
  return !0;
}
let vt = class Io {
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
    return this == e || this.type == e.type && Ki(this.attrs, e.attrs);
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
      return Io.none;
    if (e instanceof Io)
      return [e];
    let t = e.slice();
    return t.sort((r, i) => r.type.rank - i.type.rank), t;
  }
};
vt.none = [];
class ti extends Error {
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
    let r = yc(this.content, e + this.openStart, t, this.openStart + 1, this.openEnd + 1);
    return r && new ve(r, this.openStart, this.openEnd);
  }
  /**
  @internal
  */
  removeBetween(e, t) {
    return new ve(gc(this.content, e + this.openStart, t + this.openStart), this.openStart, this.openEnd);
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
    return new ve(te.fromJSON(e, t.content), r, i);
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
ve.empty = new ve(te.empty, 0, 0);
function gc(n, e, t) {
  let { index: r, offset: i } = n.findIndex(e), o = n.maybeChild(r), { index: s, offset: l } = n.findIndex(t);
  if (i == e || o.isText) {
    if (l != t && !n.child(s).isText)
      throw new RangeError("Removing non-flat range");
    return n.cut(0, e).append(n.cut(t));
  }
  if (r != s)
    throw new RangeError("Removing non-flat range");
  return n.replaceChild(r, o.copy(gc(o.content, e - i - 1, t - i - 1)));
}
function yc(n, e, t, r, i, o) {
  let { index: s, offset: l } = n.findIndex(e), c = n.maybeChild(s);
  if (l == e || c.isText)
    return o && r <= 0 && i <= 0 && !o.canReplace(s, s, t) ? null : n.cut(0, e).append(t).append(n.cut(e));
  let u = yc(c.content, e - l - 1, t, s == 0 ? r - 1 : 0, s == n.childCount - 1 ? i - 1 : 0, c);
  return u && n.replaceChild(s, c.copy(u));
}
function Yd(n, e, t) {
  if (t.openStart > n.depth)
    throw new ti("Inserted content deeper than insertion position");
  if (n.depth - t.openStart != e.depth - t.openEnd)
    throw new ti("Inconsistent open depths");
  return bc(n, e, t, 0);
}
function bc(n, e, t, r) {
  let i = n.index(r), o = n.node(r);
  if (i == e.index(r) && r < n.depth - t.openStart) {
    let s = bc(n, e, t, r + 1);
    return o.copy(o.content.replaceChild(i, s));
  } else if (t.content.size)
    if (!t.openStart && !t.openEnd && n.depth == r && e.depth == r) {
      let s = n.parent, l = s.content;
      return tr(s, l.cut(0, n.parentOffset).append(t.content).append(l.cut(e.parentOffset)));
    } else {
      let { start: s, end: l } = Jd(t, n);
      return tr(o, xc(n, s, l, e, r));
    }
  else return tr(o, _i(n, e, r));
}
function vc(n, e) {
  if (!e.type.compatibleContent(n.type))
    throw new ti("Cannot join " + e.type.name + " onto " + n.type.name);
}
function Ro(n, e, t) {
  let r = n.node(t);
  return vc(r, e.node(t)), r;
}
function er(n, e) {
  let t = e.length - 1;
  t >= 0 && n.isText && n.sameMarkup(e[t]) ? e[t] = n.withText(e[t].text + n.text) : e.push(n);
}
function Yr(n, e, t, r) {
  let i = (e || n).node(t), o = 0, s = e ? e.index(t) : i.childCount;
  n && (o = n.index(t), n.depth > t ? o++ : n.textOffset && (er(n.nodeAfter, r), o++));
  for (let l = o; l < s; l++)
    er(i.child(l), r);
  e && e.depth == t && e.textOffset && er(e.nodeBefore, r);
}
function tr(n, e) {
  if (!n.type.validContent(e))
    throw new ti("Invalid content for node " + n.type.name);
  return n.copy(e);
}
function xc(n, e, t, r, i) {
  let o = n.depth > i && Ro(n, e, i + 1), s = r.depth > i && Ro(t, r, i + 1), l = [];
  return Yr(null, n, i, l), o && s && e.index(i) == t.index(i) ? (vc(o, s), er(tr(o, xc(n, e, t, r, i + 1)), l)) : (o && er(tr(o, _i(n, e, i + 1)), l), Yr(e, t, i, l), s && er(tr(s, _i(t, r, i + 1)), l)), Yr(r, null, i, l), new te(l);
}
function _i(n, e, t) {
  let r = [];
  if (Yr(null, n, t, r), n.depth > t) {
    let i = Ro(n, e, t + 1);
    er(tr(i, _i(n, e, t + 1)), r);
  }
  return Yr(e, null, t, r), new te(r);
}
function Jd(n, e) {
  let t = e.depth - n.openStart, i = e.node(t).copy(n.content);
  for (let o = t - 1; o >= 0; o--)
    i = e.node(o).copy(te.from(i));
  return {
    start: i.resolveNoCache(n.openStart + t),
    end: i.resolveNoCache(i.content.size - n.openEnd - t)
  };
}
class ni {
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
        return new ji(this, e, r);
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
      let { index: l, offset: c } = s.content.findIndex(o), u = o - c;
      if (r.push(s, l, i + c), !u || (s = s.child(l), s.isText))
        break;
      o = u - 1, i += c + 1;
    }
    return new ni(t, r, o);
  }
  /**
  @internal
  */
  static resolveCached(e, t) {
    let r = Fs.get(e);
    if (r)
      for (let o = 0; o < r.elts.length; o++) {
        let s = r.elts[o];
        if (s.pos == t)
          return s;
      }
    else
      Fs.set(e, r = new Ud());
    let i = r.elts[r.i] = ni.resolve(e, t);
    return r.i = (r.i + 1) % Gd, i;
  }
}
class Ud {
  constructor() {
    this.elts = [], this.i = 0;
  }
}
const Gd = 12, Fs = /* @__PURE__ */ new WeakMap();
class ji {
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
const Xd = /* @__PURE__ */ Object.create(null);
let xr = class Do {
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
    return this.type == e && Ki(this.attrs, t || e.defaultAttrs || Xd) && vt.sameSet(this.marks, r || vt.none);
  }
  /**
  Create a new node with the same markup as this node, containing
  the given content (or empty, if no content is given).
  */
  copy(e = null) {
    return e == this.content ? this : new Do(this.type, this.attrs, e, this.marks);
  }
  /**
  Create a copy of this node, with the given set of marks instead
  of the node's own marks.
  */
  mark(e) {
    return e == this.marks ? this : new Do(this.type, this.attrs, this.content, e);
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
    return Yd(this.resolve(e), this.resolve(t), r);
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
    return ni.resolveCached(this, e);
  }
  /**
  @internal
  */
  resolveNoCache(e) {
    return ni.resolve(this, e);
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
    return this.content.size && (e += "(" + this.content.toStringInner() + ")"), wc(this.marks, e);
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
    for (let c = i; c < o; c++)
      if (!this.type.allowsMarks(r.child(c).marks))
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
    this.type.checkContent(this.content), Bs(this.type.attrs, this.attrs, "node", this.type.name);
    let e = vt.none;
    for (let t = 0; t < this.marks.length; t++) {
      let r = this.marks[t];
      Bs(r.type.attrs, r.attrs, "mark", r.type.name), e = r.addToSet(e);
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
xr.prototype.text = void 0;
class Wi extends xr {
  /**
  @internal
  */
  constructor(e, t, r, i) {
    if (super(e, t, null, i), !r)
      throw new RangeError("Empty text nodes are not allowed");
    this.text = r;
  }
  toString() {
    return this.type.spec.toDebugString ? this.type.spec.toDebugString(this) : wc(this.marks, JSON.stringify(this.text));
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
    return e == this.marks ? this : new Wi(this.type, this.attrs, this.text, e);
  }
  withText(e) {
    return e == this.text ? this : new Wi(this.type, this.attrs, e, this.marks);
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
function wc(n, e) {
  for (let t = n.length - 1; t >= 0; t--)
    e = n[t].type.name + "(" + e + ")";
  return e;
}
function Bs(n, e, t, r) {
  for (let i in e)
    if (!(i in n))
      throw new RangeError(`Unsupported attribute ${i} for ${t} of type ${r}`);
  for (let i in n)
    n[i].validate && n[i].validate(e[i]);
}
class nr {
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
    let r = new Qd(e, t);
    if (r.next == null)
      return nr.empty;
    let i = kc(r);
    r.next && r.err("Unexpected trailing text");
    let o = sf(of(i));
    return lf(o, r), o;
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
      let c = s.matchFragment(e, r);
      if (c && (!t || c.validEnd))
        return te.from(l.map((u) => u.createAndFill()));
      for (let u = 0; u < s.next.length; u++) {
        let { type: a, next: d } = s.next[u];
        if (!(a.isText || a.hasRequiredAttrs()) && i.indexOf(d) == -1) {
          i.push(d);
          let f = o(d, l.concat(a));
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
        let { type: l, next: c } = o.next[s];
        !l.isLeaf && !l.hasRequiredAttrs() && !(l.name in t) && (!i.type || c.validEnd) && (r.push({ match: l.contentMatch, type: l, via: i }), t[l.name] = !0);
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
nr.empty = new nr(!0);
class Qd {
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
function kc(n) {
  let e = [];
  do
    e.push(Zd(n));
  while (n.eat("|"));
  return e.length == 1 ? e[0] : { type: "choice", exprs: e };
}
function Zd(n) {
  let e = [];
  do
    e.push(ef(n));
  while (n.next && n.next != ")" && n.next != "|");
  return e.length == 1 ? e[0] : { type: "seq", exprs: e };
}
function ef(n) {
  let e = rf(n);
  for (; ; )
    if (n.eat("+"))
      e = { type: "plus", expr: e };
    else if (n.eat("*"))
      e = { type: "star", expr: e };
    else if (n.eat("?"))
      e = { type: "opt", expr: e };
    else if (n.eat("{"))
      e = tf(n, e);
    else
      break;
  return e;
}
function Hs(n) {
  /\D/.test(n.next) && n.err("Expected number, got '" + n.next + "'");
  let e = Number(n.next);
  return n.pos++, e;
}
function tf(n, e) {
  let t = Hs(n), r = t;
  return n.eat(",") && (n.next != "}" ? r = Hs(n) : r = -1), n.eat("}") || n.err("Unclosed braced range"), { type: "range", min: t, max: r, expr: e };
}
function nf(n, e) {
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
function rf(n) {
  if (n.eat("(")) {
    let e = kc(n);
    return n.eat(")") || n.err("Missing closing paren"), e;
  } else if (/\W/.test(n.next))
    n.err("Unexpected token '" + n.next + "'");
  else {
    let e = nf(n, n.next).map((t) => (n.inline == null ? n.inline = t.isInline : n.inline != t.isInline && n.err("Mixing inline and block content"), { type: "name", value: t }));
    return n.pos++, e.length == 1 ? e[0] : { type: "choice", exprs: e };
  }
}
function of(n) {
  let e = [[]];
  return i(o(n, 0), t()), e;
  function t() {
    return e.push([]) - 1;
  }
  function r(s, l, c) {
    let u = { term: c, to: l };
    return e[s].push(u), u;
  }
  function i(s, l) {
    s.forEach((c) => c.to = l);
  }
  function o(s, l) {
    if (s.type == "choice")
      return s.exprs.reduce((c, u) => c.concat(o(u, l)), []);
    if (s.type == "seq")
      for (let c = 0; ; c++) {
        let u = o(s.exprs[c], l);
        if (c == s.exprs.length - 1)
          return u;
        i(u, l = t());
      }
    else if (s.type == "star") {
      let c = t();
      return r(l, c), i(o(s.expr, c), c), [r(c)];
    } else if (s.type == "plus") {
      let c = t();
      return i(o(s.expr, l), c), i(o(s.expr, c), c), [r(c)];
    } else {
      if (s.type == "opt")
        return [r(l)].concat(o(s.expr, l));
      if (s.type == "range") {
        let c = l;
        for (let u = 0; u < s.min; u++) {
          let a = t();
          i(o(s.expr, c), a), c = a;
        }
        if (s.max == -1)
          i(o(s.expr, c), c);
        else
          for (let u = s.min; u < s.max; u++) {
            let a = t();
            r(c, a), i(o(s.expr, c), a), c = a;
          }
        return [r(c)];
      } else {
        if (s.type == "name")
          return [r(l, void 0, s.value)];
        throw new Error("Unknown expr type");
      }
    }
  }
}
function Sc(n, e) {
  return e - n;
}
function Ks(n, e) {
  let t = [];
  return r(e), t.sort(Sc);
  function r(i) {
    let o = n[i];
    if (o.length == 1 && !o[0].term)
      return r(o[0].to);
    t.push(i);
    for (let s = 0; s < o.length; s++) {
      let { term: l, to: c } = o[s];
      !l && t.indexOf(c) == -1 && r(c);
    }
  }
}
function sf(n) {
  let e = /* @__PURE__ */ Object.create(null);
  return t(Ks(n, 0));
  function t(r) {
    let i = [];
    r.forEach((s) => {
      n[s].forEach(({ term: l, to: c }) => {
        if (!l)
          return;
        let u;
        for (let a = 0; a < i.length; a++)
          i[a][0] == l && (u = i[a][1]);
        Ks(n, c).forEach((a) => {
          u || i.push([l, u = []]), u.indexOf(a) == -1 && u.push(a);
        });
      });
    });
    let o = e[r.join(",")] = new nr(r.indexOf(n.length - 1) > -1);
    for (let s = 0; s < i.length; s++) {
      let l = i[s][1].sort(Sc);
      o.next.push({ type: i[s][0], next: e[l.join(",")] || t(l) });
    }
    return o;
  }
}
function lf(n, e) {
  for (let t = 0, r = [n]; t < r.length; t++) {
    let i = r[t], o = !i.validEnd, s = [];
    for (let l = 0; l < i.next.length; l++) {
      let { type: c, next: u } = i.next[l];
      s.push(c.name), o && !(c.isText || c.hasRequiredAttrs()) && (o = !1), r.indexOf(u) == -1 && r.push(u);
    }
    o && e.err("Only non-generatable nodes (" + s.join(", ") + ") in a required position (see https://prosemirror.net/docs/guide/#generatable)");
  }
}
function Cc(n) {
  let e = /* @__PURE__ */ Object.create(null);
  for (let t in n) {
    let r = n[t];
    if (!r.hasDefault)
      return null;
    e[t] = r.default;
  }
  return e;
}
function Nc(n, e) {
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
function Tc(n, e) {
  let t = /* @__PURE__ */ Object.create(null);
  if (e)
    for (let r in e)
      t[r] = new af(n, r, e[r]);
  return t;
}
class qi {
  /**
  @internal
  */
  constructor(e, t, r) {
    this.name = e, this.schema = t, this.spec = r, this.markSet = null, this.groups = r.group ? r.group.split(" ") : [], this.attrs = Tc(e, r.attrs), this.defaultAttrs = Cc(this.attrs), this.contentMatch = null, this.inlineContent = null, this.isBlock = !(r.inline || e == "text"), this.isText = e == "text";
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
    return this.contentMatch == nr.empty;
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
    return !e && this.defaultAttrs ? this.defaultAttrs : Nc(this.attrs, e);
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
    return new xr(this, this.computeAttrs(e), te.from(t), vt.setFrom(r));
  }
  /**
  Like [`create`](https://prosemirror.net/docs/ref/#model.NodeType.create), but check the given content
  against the node type's content restrictions, and throw an error
  if it doesn't match.
  */
  createChecked(e = null, t, r) {
    return t = te.from(t), this.checkContent(t), new xr(this, this.computeAttrs(e), t, vt.setFrom(r));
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
    return o ? new xr(this, e, t.append(o), vt.setFrom(r)) : null;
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
    e.forEach((o, s) => r[o] = new qi(o, t, s));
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
function cf(n, e, t) {
  let r = t.split("|");
  return (i) => {
    let o = i === null ? "null" : typeof i;
    if (r.indexOf(o) < 0)
      throw new RangeError(`Expected value of type ${r} for attribute ${e} on type ${n}, got ${o}`);
  };
}
class af {
  constructor(e, t, r) {
    this.hasDefault = Object.prototype.hasOwnProperty.call(r, "default"), this.default = r.default, this.validate = typeof r.validate == "string" ? cf(e, t, r.validate) : r.validate;
  }
  get isRequired() {
    return !this.hasDefault;
  }
}
class io {
  /**
  @internal
  */
  constructor(e, t, r, i) {
    this.name = e, this.rank = t, this.schema = r, this.spec = i, this.attrs = Tc(e, i.attrs), this.excluded = null;
    let o = Cc(this.attrs);
    this.instance = o ? new vt(this, o) : null;
  }
  /**
  Create a mark of this type. `attrs` may be `null` or an object
  containing only some of the mark's attributes. The others, if
  they have defaults, will be added.
  */
  create(e = null) {
    return !e && this.instance ? this.instance : new vt(this, Nc(this.attrs, e));
  }
  /**
  @internal
  */
  static compile(e, t) {
    let r = /* @__PURE__ */ Object.create(null), i = 0;
    return e.forEach((o, s) => r[o] = new io(o, i++, t, s)), r;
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
class uf {
  /**
  Construct a schema from a schema [specification](https://prosemirror.net/docs/ref/#model.SchemaSpec).
  */
  constructor(e) {
    this.linebreakReplacement = null, this.cached = /* @__PURE__ */ Object.create(null);
    let t = this.spec = {};
    for (let i in e)
      t[i] = e[i];
    t.nodes = _t.from(e.nodes), t.marks = _t.from(e.marks || {}), this.nodes = qi.compile(this.spec.nodes, this), this.marks = io.compile(this.spec.marks, this);
    let r = /* @__PURE__ */ Object.create(null);
    for (let i in this.nodes) {
      if (i in this.marks)
        throw new RangeError(i + " can not be both a node and a mark");
      let o = this.nodes[i], s = o.spec.content || "", l = o.spec.marks;
      if (o.contentMatch = r[s] || (r[s] = nr.parse(s, this.nodes)), o.inlineContent = o.contentMatch.inlineContent, o.spec.linebreakReplacement) {
        if (this.linebreakReplacement)
          throw new RangeError("Multiple linebreak nodes defined");
        if (!o.isInline || !o.isLeaf)
          throw new RangeError("Linebreak replacement nodes must be inline leaf nodes");
        this.linebreakReplacement = o;
      }
      o.markSet = l == "_" ? null : l ? _s(this, l.split(" ")) : l == "" || !o.inlineContent ? [] : null;
    }
    for (let i in this.marks) {
      let o = this.marks[i], s = o.spec.excludes;
      o.excluded = s == null ? [o] : s == "" ? [] : _s(this, s.split(" "));
    }
    this.nodeFromJSON = (i) => xr.fromJSON(this, i), this.markFromJSON = (i) => vt.fromJSON(this, i), this.topNodeType = this.nodes[this.spec.topNode || "doc"], this.cached.wrappings = /* @__PURE__ */ Object.create(null);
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
    else if (e instanceof qi) {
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
    return new Wi(r, r.defaultAttrs, e, vt.setFrom(t));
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
function _s(n, e) {
  let t = [];
  for (let r = 0; r < e.length; r++) {
    let i = e[r], o = n.marks[i], s = o;
    if (o)
      t.push(o);
    else
      for (let l in n.marks) {
        let c = n.marks[l];
        (i == "_" || c.spec.group && c.spec.group.split(" ").indexOf(i) > -1) && t.push(s = c);
      }
    if (!s)
      throw new SyntaxError("Unknown mark type: '" + e[r] + "'");
  }
  return t;
}
function df(n) {
  return n.tag != null;
}
function ff(n) {
  return n.style != null;
}
class wr {
  /**
  Create a parser that targets the given schema, using the given
  parsing rules.
  */
  constructor(e, t) {
    this.schema = e, this.rules = t, this.tags = [], this.styles = [];
    let r = this.matchedStyles = [];
    t.forEach((i) => {
      if (df(i))
        this.tags.push(i);
      else if (ff(i)) {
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
    let r = new Ws(this, t, !1);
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
    let r = new Ws(this, t, !0);
    return r.addAll(e, vt.none, t.from, t.to), ve.maxOpen(r.finish());
  }
  /**
  @internal
  */
  matchTag(e, t, r) {
    for (let i = r ? this.tags.indexOf(r) + 1 : 0; i < this.tags.length; i++) {
      let o = this.tags[i];
      if (mf(e, o.tag) && (o.namespace === void 0 || e.namespaceURI == o.namespace) && (!o.context || t.matchesContext(o.context))) {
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
          let c = s.getAttrs(t);
          if (c === !1)
            continue;
          s.attrs = c || void 0;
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
        r(s = qs(s)), s.mark || s.ignore || s.clearMark || (s.mark = i);
      });
    }
    for (let i in e.nodes) {
      let o = e.nodes[i].spec.parseDOM;
      o && o.forEach((s) => {
        r(s = qs(s)), s.node || s.ignore || s.mark || (s.node = i);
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
    return e.cached.domParser || (e.cached.domParser = new wr(e, wr.schemaRules(e)));
  }
}
const Ec = {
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
}, hf = {
  head: !0,
  noscript: !0,
  object: !0,
  script: !0,
  style: !0,
  title: !0
}, Mc = { ol: !0, ul: !0 }, ri = 1, $o = 2, Jr = 4;
function js(n, e, t) {
  return e != null ? (e ? ri : 0) | (e === "full" ? $o : 0) : n && n.whitespace == "pre" ? ri | $o : t & ~Jr;
}
class Ni {
  constructor(e, t, r, i, o, s) {
    this.type = e, this.attrs = t, this.marks = r, this.solid = i, this.options = s, this.content = [], this.activeMarks = vt.none, this.match = o || (s & Jr ? null : e.contentMatch);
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
    if (!(this.options & ri)) {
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
    return this.type ? this.type.inlineContent : this.content.length ? this.content[0].isInline : e.parentNode && !Ec.hasOwnProperty(e.parentNode.nodeName.toLowerCase());
  }
}
class Ws {
  constructor(e, t, r) {
    this.parser = e, this.options = t, this.isOpen = r, this.open = 0, this.localPreserveWS = !1;
    let i = t.topNode, o, s = js(null, t.preserveWhitespace, 0) | (r ? Jr : 0);
    i ? o = new Ni(i.type, i.attrs, vt.none, !0, t.topMatch || i.type.contentMatch, s) : r ? o = new Ni(null, null, vt.none, !0, null, s) : o = new Ni(e.schema.topNodeType, null, vt.none, !0, null, s), this.nodes = [o], this.find = t.findPositions, this.needsBlock = !1;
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
    let r = e.nodeValue, i = this.top, o = i.options & $o ? "full" : this.localPreserveWS || (i.options & ri) > 0, { schema: s } = this.parser;
    if (o === "full" || i.inlineContext(e) || /[^ \t\r\n\u000c]/.test(r)) {
      if (o)
        if (o === "full")
          r = r.replace(/\r\n?/g, `
`);
        else if (s.linebreakReplacement && /[\r\n]/.test(r) && this.top.findWrapping(s.linebreakReplacement.create())) {
          let l = r.split(/\r?\n|\r/);
          for (let c = 0; c < l.length; c++)
            c && this.insertNode(s.linebreakReplacement.create(), t, !0), l[c] && this.insertNode(s.text(l[c]), t, !/\S/.test(l[c]));
          r = "";
        } else
          r = r.replace(/\r?\n|\r/g, " ");
      else if (r = r.replace(/[ \t\r\n\u000c]+/g, " "), /^[ \t\r\n\u000c]/.test(r) && this.open == this.nodes.length - 1) {
        let l = i.content[i.content.length - 1], c = e.previousSibling;
        (!l || c && c.nodeName == "BR" || l.isText && /[ \t\r\n\u000c]$/.test(l.text)) && (r = r.slice(1));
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
    Mc.hasOwnProperty(s) && this.parser.normalizeLists && pf(e);
    let c = this.options.ruleFromNode && this.options.ruleFromNode(e) || (l = this.parser.matchTag(e, this, r));
    e: if (c ? c.ignore : hf.hasOwnProperty(s))
      this.findInside(e), this.ignoreFallback(e, t);
    else if (!c || c.skip || c.closeParent) {
      c && c.closeParent ? this.open = Math.max(0, this.open - 1) : c && c.skip.nodeType && (e = c.skip);
      let u, a = this.needsBlock;
      if (Ec.hasOwnProperty(s))
        o.content.length && o.content[0].isInline && this.open && (this.open--, o = this.top), u = !0, o.type || (this.needsBlock = !0);
      else if (!e.firstChild) {
        this.leafFallback(e, t);
        break e;
      }
      let d = c && c.skip ? t : this.readStyles(e, t);
      d && this.addAll(e, d), u && this.sync(o), this.needsBlock = a;
    } else {
      let u = this.readStyles(e, t);
      u && this.addElementByRule(e, c, u, c.consuming === !1 ? l : void 0);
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
            let c = this.parser.matchStyle(o, s, this, l);
            if (!c)
              break;
            if (c.ignore)
              return null;
            if (c.clearMark ? t = t.filter((u) => !c.clearMark(u)) : t = t.concat(this.parser.schema.marks[c.mark].create(c.attrs)), c.consuming === !1)
              l = c;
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
        let c = this.enter(s, t.attrs || null, r, t.preserveWhitespace);
        c && (o = !0, r = c);
      }
    else {
      let c = this.parser.schema.marks[t.mark];
      r = r.concat(c.create(t.attrs));
    }
    let l = this.top;
    if (s && s.isLeaf)
      this.findInside(e);
    else if (i)
      this.addElement(e, r, i);
    else if (t.getContent)
      this.findInside(e), t.getContent(e, this.parser.schema).forEach((c) => this.insertNode(c, r, !1));
    else {
      let c = e;
      typeof t.contentElement == "string" ? c = e.querySelector(t.contentElement) : typeof t.contentElement == "function" ? c = t.contentElement(e) : t.contentElement && (c = t.contentElement), this.findAround(e, c, !0), this.addAll(c, r), this.findAround(e, c, !1);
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
      let c = this.nodes[s], u = c.findWrapping(e);
      if (u && (!i || i.length > u.length + l) && (i = u, o = c, !u.length))
        break;
      if (c.solid) {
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
        (o.type ? o.type.allowsMarkType(l.type) : Vs(l.type, e.type)) && (s = l.addToSet(s));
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
    let l = js(e, o, s.options);
    s.options & Jr && s.content.length == 0 && (l |= Jr);
    let c = vt.none;
    return r = r.filter((u) => (s.type ? s.type.allowsMarkType(u.type) : Vs(u.type, e)) ? (c = u.addToSet(c), !1) : !0), this.nodes.push(new Ni(e, t, c, i, null, l)), this.open++, r;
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
      this.localPreserveWS && (this.nodes[t].options |= ri);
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
    let t = e.split("/"), r = this.options.context, i = !this.isOpen && (!r || r.parent.type == this.nodes[0].type), o = -(r ? r.depth + 1 : 0) + (i ? 0 : 1), s = (l, c) => {
      for (; l >= 0; l--) {
        let u = t[l];
        if (u == "") {
          if (l == t.length - 1 || l == 0)
            continue;
          for (; c >= o; c--)
            if (s(l - 1, c))
              return !0;
          return !1;
        } else {
          let a = c > 0 || c == 0 && i ? this.nodes[c].type : r && c >= o ? r.node(c - o).type : null;
          if (!a || a.name != u && !a.isInGroup(u))
            return !1;
          c--;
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
function pf(n) {
  for (let e = n.firstChild, t = null; e; e = e.nextSibling) {
    let r = e.nodeType == 1 ? e.nodeName.toLowerCase() : null;
    r && Mc.hasOwnProperty(r) && t ? (t.appendChild(e), e = t) : r == "li" ? t = e : r && (t = null);
  }
}
function mf(n, e) {
  return (n.matches || n.msMatchesSelector || n.webkitMatchesSelector || n.mozMatchesSelector).call(n, e);
}
function qs(n) {
  let e = {};
  for (let t in n)
    e[t] = n[t];
  return e;
}
function Vs(n, e) {
  let t = e.schema.nodes;
  for (let r in t) {
    let i = t[r];
    if (!i.allowsMarkType(n))
      continue;
    let o = [], s = (l) => {
      o.push(l);
      for (let c = 0; c < l.edgeCount; c++) {
        let { type: u, next: a } = l.edge(c);
        if (u == e || o.indexOf(a) < 0 && s(a))
          return !0;
      }
    };
    if (s(i.contentMatch))
      return !0;
  }
}
const Ac = 65535, Ic = Math.pow(2, 16);
function gf(n, e) {
  return n + e * Ic;
}
function Ys(n) {
  return n & Ac;
}
function yf(n) {
  return (n - (n & Ac)) / Ic;
}
const Rc = 1, Dc = 2, Ri = 4, $c = 8;
class Lo {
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
    return (this.delInfo & $c) > 0;
  }
  /**
  Tells you whether the token before the mapped position was deleted.
  */
  get deletedBefore() {
    return (this.delInfo & (Rc | Ri)) > 0;
  }
  /**
  True when the token after the mapped position was deleted.
  */
  get deletedAfter() {
    return (this.delInfo & (Dc | Ri)) > 0;
  }
  /**
  Tells whether any of the steps mapped through deletes across the
  position (including both the token before and after the
  position).
  */
  get deletedAcross() {
    return (this.delInfo & Ri) > 0;
  }
}
class dn {
  /**
  Create a position map. The modifications to the document are
  represented as an array of numbers, in which each group of three
  represents a modified chunk as `[start, oldSize, newSize]`.
  */
  constructor(e, t = !1) {
    if (this.ranges = e, this.inverted = t, !e.length && dn.empty)
      return dn.empty;
  }
  /**
  @internal
  */
  recover(e) {
    let t = 0, r = Ys(e);
    if (!this.inverted)
      for (let i = 0; i < r; i++)
        t += this.ranges[i * 3 + 2] - this.ranges[i * 3 + 1];
    return this.ranges[r * 3] + t + yf(e);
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
      let c = this.ranges[l] - (this.inverted ? i : 0);
      if (c > e)
        break;
      let u = this.ranges[l + o], a = this.ranges[l + s], d = c + u;
      if (e <= d) {
        let f = u ? e == c ? -1 : e == d ? 1 : t : t, h = c + i + (f < 0 ? 0 : a);
        if (r)
          return h;
        let m = e == (t < 0 ? c : d) ? null : gf(l / 3, e - c), y = e == c ? Dc : e == d ? Rc : Ri;
        return (t < 0 ? e != c : e != d) && (y |= $c), new Lo(h, y, m);
      }
      i += a - u;
    }
    return r ? e + i : new Lo(e + i, 0, null);
  }
  /**
  @internal
  */
  touches(e, t) {
    let r = 0, i = Ys(t), o = this.inverted ? 2 : 1, s = this.inverted ? 1 : 2;
    for (let l = 0; l < this.ranges.length; l += 3) {
      let c = this.ranges[l] - (this.inverted ? r : 0);
      if (c > e)
        break;
      let u = this.ranges[l + o], a = c + u;
      if (e <= a && l == i * 3)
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
      let s = this.ranges[i], l = s - (this.inverted ? o : 0), c = s + (this.inverted ? 0 : o), u = this.ranges[i + t], a = this.ranges[i + r];
      e(l, l + u, c, c + a), o += a - u;
    }
  }
  /**
  Create an inverted version of this map. The result can be used to
  map positions in the post-step document to the pre-step document.
  */
  invert() {
    return new dn(this.ranges, !this.inverted);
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
    return e == 0 ? dn.empty : new dn(e < 0 ? [0, -e, 0] : [0, 0, e]);
  }
}
dn.empty = new dn([]);
class Vi {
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
    return new Vi(this._maps, this.mirror, e, t);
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
    let e = new Vi();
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
        let c = this.getMirror(o);
        if (c != null && c > o && c < this.to) {
          o = c, e = this._maps[c].recover(l.recover);
          continue;
        }
      }
      i |= l.delInfo, e = l.pos;
    }
    return r ? e : new Lo(e, i, null);
  }
}
const bo = /* @__PURE__ */ Object.create(null);
class Zt {
  /**
  Get the step map that represents the changes made by this step,
  and which can be used to transform between positions in the old
  and the new document.
  */
  getMap() {
    return dn.empty;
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
    let r = bo[t.stepType];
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
    if (e in bo)
      throw new RangeError("Duplicate use of step JSON ID " + e);
    return bo[e] = t, t.prototype.jsonID = e, t;
  }
}
class Pt {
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
    return new Pt(e, null);
  }
  /**
  Create a failed step result.
  */
  static fail(e) {
    return new Pt(null, e);
  }
  /**
  Call [`Node.replace`](https://prosemirror.net/docs/ref/#model.Node.replace) with the given
  arguments. Create a successful result if it succeeds, and a
  failed one if it throws a `ReplaceError`.
  */
  static fromReplace(e, t, r, i) {
    try {
      return Pt.ok(e.replace(t, r, i));
    } catch (o) {
      if (o instanceof ti)
        return Pt.fail(o.message);
      throw o;
    }
  }
}
function rs(n, e, t) {
  let r = [];
  for (let i = 0; i < n.childCount; i++) {
    let o = n.child(i);
    o.content.size && (o = o.copy(rs(o.content, e, o))), o.isInline && (o = e(o, t, i)), r.push(o);
  }
  return te.fromArray(r);
}
class Kn extends Zt {
  /**
  Create a mark step.
  */
  constructor(e, t, r) {
    super(), this.from = e, this.to = t, this.mark = r;
  }
  apply(e) {
    let t = e.slice(this.from, this.to), r = e.resolve(this.from), i = r.node(r.sharedDepth(this.to)), o = new ve(rs(t.content, (s, l) => !s.isAtom || !l.type.allowsMarkType(this.mark.type) ? s : s.mark(this.mark.addToSet(s.marks)), i), t.openStart, t.openEnd);
    return Pt.fromReplace(e, this.from, this.to, o);
  }
  invert() {
    return new vn(this.from, this.to, this.mark);
  }
  map(e) {
    let t = e.mapResult(this.from, 1), r = e.mapResult(this.to, -1);
    return t.deleted && r.deleted || t.pos >= r.pos ? null : new Kn(t.pos, r.pos, this.mark);
  }
  merge(e) {
    return e instanceof Kn && e.mark.eq(this.mark) && this.from <= e.to && this.to >= e.from ? new Kn(Math.min(this.from, e.from), Math.max(this.to, e.to), this.mark) : null;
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
    return new Kn(t.from, t.to, e.markFromJSON(t.mark));
  }
}
Zt.jsonID("addMark", Kn);
class vn extends Zt {
  /**
  Create a mark-removing step.
  */
  constructor(e, t, r) {
    super(), this.from = e, this.to = t, this.mark = r;
  }
  apply(e) {
    let t = e.slice(this.from, this.to), r = new ve(rs(t.content, (i) => i.mark(this.mark.removeFromSet(i.marks)), e), t.openStart, t.openEnd);
    return Pt.fromReplace(e, this.from, this.to, r);
  }
  invert() {
    return new Kn(this.from, this.to, this.mark);
  }
  map(e) {
    let t = e.mapResult(this.from, 1), r = e.mapResult(this.to, -1);
    return t.deleted && r.deleted || t.pos >= r.pos ? null : new vn(t.pos, r.pos, this.mark);
  }
  merge(e) {
    return e instanceof vn && e.mark.eq(this.mark) && this.from <= e.to && this.to >= e.from ? new vn(Math.min(this.from, e.from), Math.max(this.to, e.to), this.mark) : null;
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
    return new vn(t.from, t.to, e.markFromJSON(t.mark));
  }
}
Zt.jsonID("removeMark", vn);
class _n extends Zt {
  /**
  Create a node mark step.
  */
  constructor(e, t) {
    super(), this.pos = e, this.mark = t;
  }
  apply(e) {
    let t = e.nodeAt(this.pos);
    if (!t)
      return Pt.fail("No node at mark step's position");
    let r = t.type.create(t.attrs, null, this.mark.addToSet(t.marks));
    return Pt.fromReplace(e, this.pos, this.pos + 1, new ve(te.from(r), 0, t.isLeaf ? 0 : 1));
  }
  invert(e) {
    let t = e.nodeAt(this.pos);
    if (t) {
      let r = this.mark.addToSet(t.marks);
      if (r.length == t.marks.length) {
        for (let i = 0; i < t.marks.length; i++)
          if (!t.marks[i].isInSet(r))
            return new _n(this.pos, t.marks[i]);
        return new _n(this.pos, this.mark);
      }
    }
    return new rr(this.pos, this.mark);
  }
  map(e) {
    let t = e.mapResult(this.pos, 1);
    return t.deletedAfter ? null : new _n(t.pos, this.mark);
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
    return new _n(t.pos, e.markFromJSON(t.mark));
  }
}
Zt.jsonID("addNodeMark", _n);
class rr extends Zt {
  /**
  Create a mark-removing step.
  */
  constructor(e, t) {
    super(), this.pos = e, this.mark = t;
  }
  apply(e) {
    let t = e.nodeAt(this.pos);
    if (!t)
      return Pt.fail("No node at mark step's position");
    let r = t.type.create(t.attrs, null, this.mark.removeFromSet(t.marks));
    return Pt.fromReplace(e, this.pos, this.pos + 1, new ve(te.from(r), 0, t.isLeaf ? 0 : 1));
  }
  invert(e) {
    let t = e.nodeAt(this.pos);
    return !t || !this.mark.isInSet(t.marks) ? this : new _n(this.pos, this.mark);
  }
  map(e) {
    let t = e.mapResult(this.pos, 1);
    return t.deletedAfter ? null : new rr(t.pos, this.mark);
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
    return new rr(t.pos, e.markFromJSON(t.mark));
  }
}
Zt.jsonID("removeNodeMark", rr);
class Lt extends Zt {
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
    return this.structure && Po(e, this.from, this.to) ? Pt.fail("Structure replace would overwrite content") : Pt.fromReplace(e, this.from, this.to, this.slice);
  }
  getMap() {
    return new dn([this.from, this.to - this.from, this.slice.size]);
  }
  invert(e) {
    return new Lt(this.from, this.from + this.slice.size, e.slice(this.from, this.to));
  }
  map(e) {
    let t = e.mapResult(this.to, -1), r = this.from == this.to && Lt.MAP_BIAS < 0 ? t : e.mapResult(this.from, 1);
    return r.deletedAcross && t.deletedAcross ? null : new Lt(r.pos, Math.max(r.pos, t.pos), this.slice, this.structure);
  }
  merge(e) {
    if (!(e instanceof Lt) || e.structure || this.structure)
      return null;
    if (this.from + this.slice.size == e.from && !this.slice.openEnd && !e.slice.openStart) {
      let t = this.slice.size + e.slice.size == 0 ? ve.empty : new ve(this.slice.content.append(e.slice.content), this.slice.openStart, e.slice.openEnd);
      return new Lt(this.from, this.to + (e.to - e.from), t, this.structure);
    } else if (e.to == this.from && !this.slice.openStart && !e.slice.openEnd) {
      let t = this.slice.size + e.slice.size == 0 ? ve.empty : new ve(e.slice.content.append(this.slice.content), e.slice.openStart, this.slice.openEnd);
      return new Lt(e.from, this.to, t, this.structure);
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
    return new Lt(t.from, t.to, ve.fromJSON(e, t.slice), !!t.structure);
  }
}
Lt.MAP_BIAS = 1;
Zt.jsonID("replace", Lt);
class Ht extends Zt {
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
    if (this.structure && (Po(e, this.from, this.gapFrom) || Po(e, this.gapTo, this.to)))
      return Pt.fail("Structure gap-replace would overwrite content");
    let t = e.slice(this.gapFrom, this.gapTo);
    if (t.openStart || t.openEnd)
      return Pt.fail("Gap is not a flat range");
    let r = this.slice.insertAt(this.insert, t.content);
    return r ? Pt.fromReplace(e, this.from, this.to, r) : Pt.fail("Content does not fit in gap");
  }
  getMap() {
    return new dn([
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
    return new Ht(this.from, this.from + this.slice.size + t, this.from + this.insert, this.from + this.insert + t, e.slice(this.from, this.to).removeBetween(this.gapFrom - this.from, this.gapTo - this.from), this.gapFrom - this.from, this.structure);
  }
  map(e) {
    let t = e.mapResult(this.from, 1), r = e.mapResult(this.to, -1), i = this.from == this.gapFrom ? t.pos : e.map(this.gapFrom, -1), o = this.to == this.gapTo ? r.pos : e.map(this.gapTo, 1);
    return t.deletedAcross && r.deletedAcross || i < t.pos || o > r.pos ? null : new Ht(t.pos, r.pos, i, o, this.slice, this.insert, this.structure);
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
    return new Ht(t.from, t.to, t.gapFrom, t.gapTo, ve.fromJSON(e, t.slice), t.insert, !!t.structure);
  }
}
Zt.jsonID("replaceAround", Ht);
function Po(n, e, t) {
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
function bf(n, e, t, r) {
  let i = [], o = [], s, l;
  n.doc.nodesBetween(e, t, (c, u, a) => {
    if (!c.isInline)
      return;
    let d = c.marks;
    if (!r.isInSet(d) && a.type.allowsMarkType(r.type)) {
      let f = Math.max(u, e), h = Math.min(u + c.nodeSize, t), m = r.addToSet(d);
      for (let y = 0; y < d.length; y++)
        d[y].isInSet(m) || (s && s.to == f && s.mark.eq(d[y]) ? s.to = h : i.push(s = new vn(f, h, d[y])));
      l && l.to == f ? l.to = h : o.push(l = new Kn(f, h, r));
    }
  }), i.forEach((c) => n.step(c)), o.forEach((c) => n.step(c));
}
function vf(n, e, t, r) {
  let i = [], o = 0;
  n.doc.nodesBetween(e, t, (s, l) => {
    if (!s.isInline)
      return;
    o++;
    let c = null;
    if (r instanceof io) {
      let u = s.marks, a;
      for (; a = r.isInSet(u); )
        (c || (c = [])).push(a), u = a.removeFromSet(u);
    } else r ? r.isInSet(s.marks) && (c = [r]) : c = s.marks;
    if (c && c.length) {
      let u = Math.min(l + s.nodeSize, t);
      for (let a = 0; a < c.length; a++) {
        let d = c[a], f;
        for (let h = 0; h < i.length; h++) {
          let m = i[h];
          m.step == o - 1 && d.eq(i[h].style) && (f = m);
        }
        f ? (f.to = u, f.step = o) : i.push({ style: d, from: Math.max(l, e), to: u, step: o });
      }
    }
  }), i.forEach((s) => n.step(new vn(s.from, s.to, s.style)));
}
function is(n, e, t, r = t.contentMatch, i = !0) {
  let o = n.doc.nodeAt(e), s = [], l = e + 1;
  for (let c = 0; c < o.childCount; c++) {
    let u = o.child(c), a = l + u.nodeSize, d = r.matchType(u.type);
    if (!d)
      s.push(new Lt(l, a, ve.empty));
    else {
      r = d;
      for (let f = 0; f < u.marks.length; f++)
        t.allowsMarkType(u.marks[f].type) || n.step(new vn(l, a, u.marks[f]));
      if (i && u.isText && t.whitespace != "pre") {
        let f, h = /\r?\n|\r/g, m;
        for (; f = h.exec(u.text); )
          m || (m = new ve(te.from(t.schema.text(" ", t.allowedMarks(u.marks))), 0, 0)), s.push(new Lt(l + f.index, l + f.index + f[0].length, m));
      }
    }
    l = a;
  }
  if (!r.validEnd) {
    let c = r.fillBefore(te.empty, !0);
    n.replace(l, l, new ve(c, 0, 0));
  }
  for (let c = s.length - 1; c >= 0; c--)
    n.step(s[c]);
}
function xf(n, e, t) {
  return (e == 0 || n.canReplace(e, n.childCount)) && (t == n.childCount || n.canReplace(0, t));
}
function Pr(n) {
  let t = n.parent.content.cutByIndex(n.startIndex, n.endIndex);
  for (let r = n.depth, i = 0, o = 0; ; --r) {
    let s = n.$from.node(r), l = n.$from.index(r) + i, c = n.$to.indexAfter(r) - o;
    if (r < n.depth && s.canReplace(l, c, t))
      return r;
    if (r == 0 || s.type.spec.isolating || !xf(s, l, c))
      break;
    l && (i = 1), c < s.childCount && (o = 1);
  }
  return null;
}
function wf(n, e, t) {
  let { $from: r, $to: i, depth: o } = e, s = r.before(o + 1), l = i.after(o + 1), c = s, u = l, a = te.empty, d = 0;
  for (let m = o, y = !1; m > t; m--)
    y || r.index(m) > 0 ? (y = !0, a = te.from(r.node(m).copy(a)), d++) : c--;
  let f = te.empty, h = 0;
  for (let m = o, y = !1; m > t; m--)
    y || i.after(m + 1) < i.end(m) ? (y = !0, f = te.from(i.node(m).copy(f)), h++) : u++;
  n.step(new Ht(c, u, s, l, new ve(a.append(f), d, h), a.size - d, !0));
}
function Lc(n, e, t = null, r = n) {
  let i = kf(n, e), o = i && Sf(r, e);
  return o ? i.map(Js).concat({ type: e, attrs: t }).concat(o.map(Js)) : null;
}
function Js(n) {
  return { type: n, attrs: null };
}
function kf(n, e) {
  let { parent: t, startIndex: r, endIndex: i } = n, o = t.contentMatchAt(r).findWrapping(e);
  if (!o)
    return null;
  let s = o.length ? o[0] : e;
  return t.canReplaceWith(r, i, s) ? o : null;
}
function Sf(n, e) {
  let { parent: t, startIndex: r, endIndex: i } = n, o = t.child(r), s = e.contentMatch.findWrapping(o.type);
  if (!s)
    return null;
  let c = (s.length ? s[s.length - 1] : e).contentMatch;
  for (let u = r; c && u < i; u++)
    c = c.matchType(t.child(u).type);
  return !c || !c.validEnd ? null : s;
}
function Cf(n, e, t) {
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
  n.step(new Ht(i, o, i, o, new ve(r, 0, 0), t.length, !0));
}
function Nf(n, e, t, r, i) {
  if (!r.isTextblock)
    throw new RangeError("Type given to setBlockType should be a textblock");
  let o = n.steps.length;
  n.doc.nodesBetween(e, t, (s, l) => {
    let c = typeof i == "function" ? i(s) : i;
    if (s.isTextblock && !s.hasMarkup(r, c) && Tf(n.doc, n.mapping.slice(o).map(l), r)) {
      let u = null;
      if (r.schema.linebreakReplacement) {
        let h = r.whitespace == "pre", m = !!r.contentMatch.matchType(r.schema.linebreakReplacement);
        h && !m ? u = !1 : !h && m && (u = !0);
      }
      u === !1 && zc(n, s, l, o), is(n, n.mapping.slice(o).map(l, 1), r, void 0, u === null);
      let a = n.mapping.slice(o), d = a.map(l, 1), f = a.map(l + s.nodeSize, 1);
      return n.step(new Ht(d, f, d + 1, f - 1, new ve(te.from(r.create(c, null, s.marks)), 0, 0), 1, !0)), u === !0 && Pc(n, s, l, o), !1;
    }
  });
}
function Pc(n, e, t, r) {
  e.forEach((i, o) => {
    if (i.isText) {
      let s, l = /\r?\n|\r/g;
      for (; s = l.exec(i.text); ) {
        let c = n.mapping.slice(r).map(t + 1 + o + s.index);
        n.replaceWith(c, c + 1, e.type.schema.linebreakReplacement.create());
      }
    }
  });
}
function zc(n, e, t, r) {
  e.forEach((i, o) => {
    if (i.type == i.type.schema.linebreakReplacement) {
      let s = n.mapping.slice(r).map(t + 1 + o);
      n.replaceWith(s, s + 1, e.type.schema.text(`
`));
    }
  });
}
function Tf(n, e, t) {
  let r = n.resolve(e), i = r.index();
  return r.parent.canReplaceWith(i, i + 1, t);
}
function Ef(n, e, t, r, i) {
  let o = n.doc.nodeAt(e);
  if (!o)
    throw new RangeError("No node at given position");
  t || (t = o.type);
  let s = t.create(r, null, i || o.marks);
  if (o.isLeaf)
    return n.replaceWith(e, e + o.nodeSize, s);
  if (!t.validContent(o.content))
    throw new RangeError("Invalid content for node type " + t.name);
  n.step(new Ht(e, e + o.nodeSize, e + 1, e + o.nodeSize - 1, new ve(te.from(s), 0, 0), 1, !0));
}
function An(n, e, t = 1, r) {
  let i = n.resolve(e), o = i.depth - t, s = r && r[r.length - 1] || i.parent;
  if (o < 0 || i.parent.type.spec.isolating || !i.parent.canReplace(i.index(), i.parent.childCount) || !s.type.validContent(i.parent.content.cutByIndex(i.index(), i.parent.childCount)))
    return !1;
  for (let u = i.depth - 1, a = t - 2; u > o; u--, a--) {
    let d = i.node(u), f = i.index(u);
    if (d.type.spec.isolating)
      return !1;
    let h = d.content.cutByIndex(f, d.childCount), m = r && r[a + 1];
    m && (h = h.replaceChild(0, m.type.create(m.attrs)));
    let y = r && r[a] || d;
    if (!d.canReplace(f + 1, d.childCount) || !y.type.validContent(h))
      return !1;
  }
  let l = i.indexAfter(o), c = r && r[0];
  return i.node(o).canReplaceWith(l, l, c ? c.type : i.node(o + 1).type);
}
function Mf(n, e, t = 1, r) {
  let i = n.doc.resolve(e), o = te.empty, s = te.empty;
  for (let l = i.depth, c = i.depth - t, u = t - 1; l > c; l--, u--) {
    o = te.from(i.node(l).copy(o));
    let a = r && r[u];
    s = te.from(a ? a.type.create(a.attrs, s) : i.node(l).copy(s));
  }
  n.step(new Lt(e, e, new ve(o.append(s), t, t), !0));
}
function or(n, e) {
  let t = n.resolve(e), r = t.index();
  return Oc(t.nodeBefore, t.nodeAfter) && t.parent.canReplace(r, r + 1);
}
function Af(n, e) {
  e.content.size || n.type.compatibleContent(e.type);
  let t = n.contentMatchAt(n.childCount), { linebreakReplacement: r } = n.type.schema;
  for (let i = 0; i < e.childCount; i++) {
    let o = e.child(i), s = o.type == r ? n.type.schema.nodes.text : o.type;
    if (t = t.matchType(s), !t || !n.type.allowsMarks(o.marks))
      return !1;
  }
  return t.validEnd;
}
function Oc(n, e) {
  return !!(n && e && !n.isLeaf && Af(n, e));
}
function oo(n, e, t = -1) {
  let r = n.resolve(e);
  for (let i = r.depth; ; i--) {
    let o, s, l = r.index(i);
    if (i == r.depth ? (o = r.nodeBefore, s = r.nodeAfter) : t > 0 ? (o = r.node(i + 1), l++, s = r.node(i).maybeChild(l)) : (o = r.node(i).maybeChild(l - 1), s = r.node(i + 1)), o && !o.isTextblock && Oc(o, s) && r.node(i).canReplace(l, l + 1))
      return e;
    if (i == 0)
      break;
    e = t < 0 ? r.before(i) : r.after(i);
  }
}
function If(n, e, t) {
  let r = null, { linebreakReplacement: i } = n.doc.type.schema, o = n.doc.resolve(e - t), s = o.node().type;
  if (i && s.inlineContent) {
    let a = s.whitespace == "pre", d = !!s.contentMatch.matchType(i);
    a && !d ? r = !1 : !a && d && (r = !0);
  }
  let l = n.steps.length;
  if (r === !1) {
    let a = n.doc.resolve(e + t);
    zc(n, a.node(), a.before(), l);
  }
  s.inlineContent && is(n, e + t - 1, s, o.node().contentMatchAt(o.index()), r == null);
  let c = n.mapping.slice(l), u = c.map(e - t);
  if (n.step(new Lt(u, c.map(e + t, -1), ve.empty, !0)), r === !0) {
    let a = n.doc.resolve(u);
    Pc(n, a.node(), a.before(), n.steps.length);
  }
  return n;
}
function Rf(n, e, t) {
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
function so(n, e, t = e, r = ve.empty) {
  if (e == t && !r.size)
    return null;
  let i = n.resolve(e), o = n.resolve(t);
  return Fc(i, o, r) ? new Lt(e, t, r) : new Df(i, o, r).fit();
}
function Fc(n, e, t) {
  return !t.openStart && !t.openEnd && n.start() == e.start() && n.parent.canReplace(n.index(), e.index(), t.content);
}
class Df {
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
    let c = new ve(o, s, l);
    return e > -1 ? new Ht(r.pos, e, this.$to.pos, this.$to.end(), c, t) : c.size || r.pos != this.$to.pos ? new Lt(r.pos, i.pos, c) : null;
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
        r ? (o = vo(this.unplaced.content, r - 1).firstChild, i = o.content) : i = this.unplaced.content;
        let s = i.firstChild;
        for (let l = this.depth; l >= 0; l--) {
          let { type: c, match: u } = this.frontier[l], a, d = null;
          if (t == 1 && (s ? u.matchType(s.type) || (d = u.fillBefore(te.from(s), !1)) : o && c.compatibleContent(o.type)))
            return { sliceDepth: r, frontierDepth: l, parent: o, inject: d };
          if (t == 2 && s && (a = u.findWrapping(s.type)))
            return { sliceDepth: r, frontierDepth: l, parent: o, wrap: a };
          if (o && u.matchType(o.type))
            break;
        }
      }
  }
  openMore() {
    let { content: e, openStart: t, openEnd: r } = this.unplaced, i = vo(e, t);
    return !i.childCount || i.firstChild.isLeaf ? !1 : (this.unplaced = new ve(e, t + 1, Math.max(r, i.size + t >= e.size - r ? t + 1 : 0)), !0);
  }
  dropNode() {
    let { content: e, openStart: t, openEnd: r } = this.unplaced, i = vo(e, t);
    if (i.childCount <= 1 && t > 0) {
      let o = e.size - t <= t + i.size;
      this.unplaced = new ve(Wr(e, t - 1, 1), t - 1, o ? t - 1 : r);
    } else
      this.unplaced = new ve(Wr(e, t, 1), t, r);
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
    let s = this.unplaced, l = r ? r.content : s.content, c = s.openStart - e, u = 0, a = [], { match: d, type: f } = this.frontier[t];
    if (i) {
      for (let y = 0; y < i.childCount; y++)
        a.push(i.child(y));
      d = d.matchFragment(i);
    }
    let h = l.size + e - (s.content.size - s.openEnd);
    for (; u < l.childCount; ) {
      let y = l.child(u), v = d.matchType(y.type);
      if (!v)
        break;
      u++, (u > 1 || c == 0 || y.content.size) && (d = v, a.push(Bc(y.mark(f.allowedMarks(y.marks)), u == 1 ? c : 0, u == l.childCount ? h : -1)));
    }
    let m = u == l.childCount;
    m || (h = -1), this.placed = qr(this.placed, t, te.from(a)), this.frontier[t].match = d, m && h < 0 && r && r.type == this.frontier[this.depth].type && this.frontier.length > 1 && this.closeFrontierNode();
    for (let y = 0, v = l; y < h; y++) {
      let b = v.lastChild;
      this.frontier.push({ type: b.type, match: b.contentMatchAt(b.childCount) }), v = b.content;
    }
    this.unplaced = m ? e == 0 ? ve.empty : new ve(Wr(s.content, e - 1, 1), e - 1, h < 0 ? s.openEnd : e - 1) : new ve(Wr(s.content, e, u), s.openStart, s.openEnd);
  }
  mustMoveInline() {
    if (!this.$to.parent.isTextblock)
      return -1;
    let e = this.frontier[this.depth], t;
    if (!e.type.isTextblock || !xo(this.$to, this.$to.depth, e.type, e.match, !1) || this.$to.depth == this.depth && (t = this.findCloseLevel(this.$to)) && t.depth == this.depth)
      return -1;
    let { depth: r } = this.$to, i = this.$to.after(r);
    for (; r > 1 && i == this.$to.end(--r); )
      ++i;
    return i;
  }
  findCloseLevel(e) {
    e: for (let t = Math.min(this.depth, e.depth); t >= 0; t--) {
      let { match: r, type: i } = this.frontier[t], o = t < e.depth && e.end(t + 1) == e.pos + (e.depth - (t + 1)), s = xo(e, t, i, r, o);
      if (s) {
        for (let l = t - 1; l >= 0; l--) {
          let { match: c, type: u } = this.frontier[l], a = xo(e, l, u, c, !0);
          if (!a || a.childCount)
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
    t.fit.childCount && (this.placed = qr(this.placed, t.depth, t.fit)), e = t.move;
    for (let r = t.depth + 1; r <= e.depth; r++) {
      let i = e.node(r), o = i.type.contentMatch.fillBefore(i.content, !0, e.index(r));
      this.openFrontierNode(i.type, i.attrs, o);
    }
    return e;
  }
  openFrontierNode(e, t = null, r) {
    let i = this.frontier[this.depth];
    i.match = i.match.matchType(e), this.placed = qr(this.placed, this.depth, te.from(e.create(t, r))), this.frontier.push({ type: e, match: e.contentMatch });
  }
  closeFrontierNode() {
    let t = this.frontier.pop().match.fillBefore(te.empty, !0);
    t.childCount && (this.placed = qr(this.placed, this.frontier.length, t));
  }
}
function Wr(n, e, t) {
  return e == 0 ? n.cutByIndex(t, n.childCount) : n.replaceChild(0, n.firstChild.copy(Wr(n.firstChild.content, e - 1, t)));
}
function qr(n, e, t) {
  return e == 0 ? n.append(t) : n.replaceChild(n.childCount - 1, n.lastChild.copy(qr(n.lastChild.content, e - 1, t)));
}
function vo(n, e) {
  for (let t = 0; t < e; t++)
    n = n.firstChild.content;
  return n;
}
function Bc(n, e, t) {
  if (e <= 0)
    return n;
  let r = n.content;
  return e > 1 && (r = r.replaceChild(0, Bc(r.firstChild, e - 1, r.childCount == 1 ? t - 1 : 0))), e > 0 && (r = n.type.contentMatch.fillBefore(r).append(r), t <= 0 && (r = r.append(n.type.contentMatch.matchFragment(r).fillBefore(te.empty, !0)))), n.copy(r);
}
function xo(n, e, t, r, i) {
  let o = n.node(e), s = i ? n.indexAfter(e) : n.index(e);
  if (s == o.childCount && !t.compatibleContent(o.type))
    return null;
  let l = r.fillBefore(o.content, !0, s);
  return l && !$f(t, o.content, s) ? l : null;
}
function $f(n, e, t) {
  for (let r = t; r < e.childCount; r++)
    if (!n.allowsMarks(e.child(r).marks))
      return !0;
  return !1;
}
function Lf(n) {
  return n.spec.defining || n.spec.definingForContent;
}
function Pf(n, e, t, r) {
  if (!r.size)
    return n.deleteRange(e, t);
  let i = n.doc.resolve(e), o = n.doc.resolve(t);
  if (Fc(i, o, r))
    return n.step(new Lt(e, t, r));
  let s = Kc(i, o);
  s[s.length - 1] == 0 && s.pop();
  let l = -(i.depth + 1);
  s.unshift(l);
  for (let f = i.depth, h = i.pos - 1; f > 0; f--, h--) {
    let m = i.node(f).type.spec;
    if (m.defining || m.definingAsContext || m.isolating)
      break;
    s.indexOf(f) > -1 ? l = f : i.before(f) == h && s.splice(1, 0, -f);
  }
  let c = s.indexOf(l), u = [], a = r.openStart;
  for (let f = r.content, h = 0; ; h++) {
    let m = f.firstChild;
    if (u.push(m), h == r.openStart)
      break;
    f = m.content;
  }
  for (let f = a - 1; f >= 0; f--) {
    let h = u[f], m = Lf(h.type);
    if (m && !h.sameMarkup(i.node(Math.abs(l) - 1)))
      a = f;
    else if (m || !h.type.isTextblock)
      break;
  }
  for (let f = r.openStart; f >= 0; f--) {
    let h = (f + a + 1) % (r.openStart + 1), m = u[h];
    if (m)
      for (let y = 0; y < s.length; y++) {
        let v = s[(y + c) % s.length], b = !0;
        v < 0 && (b = !1, v = -v);
        let x = i.node(v - 1), C = i.index(v - 1);
        if (x.canReplaceWith(C, C, m.type, m.marks))
          return n.replace(i.before(v), b ? o.after(v) : t, new ve(Hc(r.content, 0, r.openStart, h), h, r.openEnd));
      }
  }
  let d = n.steps.length;
  for (let f = s.length - 1; f >= 0 && (n.replace(e, t, r), !(n.steps.length > d)); f--) {
    let h = s[f];
    h < 0 || (e = i.before(h), t = o.after(h));
  }
}
function Hc(n, e, t, r, i) {
  if (e < t) {
    let o = n.firstChild;
    n = n.replaceChild(0, o.copy(Hc(o.content, e + 1, t, r, o)));
  }
  if (e > r) {
    let o = i.contentMatchAt(0), s = o.fillBefore(n).append(n);
    n = s.append(o.matchFragment(s).fillBefore(te.empty, !0));
  }
  return n;
}
function zf(n, e, t, r) {
  if (!r.isInline && e == t && n.doc.resolve(e).parent.content.size) {
    let i = Rf(n.doc, e, r.type);
    i != null && (e = t = i);
  }
  n.replaceRange(e, t, new ve(te.from(r), 0, 0));
}
function Of(n, e, t) {
  let r = n.doc.resolve(e), i = n.doc.resolve(t);
  if (r.parent.isTextblock && i.parent.isTextblock && r.start() != i.start() && r.parentOffset == 0 && i.parentOffset == 0) {
    let s = r.sharedDepth(t), l = !1;
    for (let c = r.depth; c > s; c--)
      r.node(c).type.spec.isolating && (l = !0);
    for (let c = i.depth; c > s; c--)
      i.node(c).type.spec.isolating && (l = !0);
    if (!l) {
      for (let c = r.depth; c > 0 && e == r.start(c); c--)
        e = r.before(c);
      for (let c = i.depth; c > 0 && t == i.start(c); c--)
        t = i.before(c);
      r = n.doc.resolve(e), i = n.doc.resolve(t);
    }
  }
  let o = Kc(r, i);
  for (let s = 0; s < o.length; s++) {
    let l = o[s], c = s == o.length - 1;
    if (c && l == 0 || r.node(l).type.contentMatch.validEnd)
      return n.delete(r.start(l), i.end(l));
    if (l > 0 && (c || r.node(l - 1).canReplace(r.index(l - 1), i.indexAfter(l - 1))))
      return n.delete(r.before(l), i.after(l));
  }
  for (let s = 1; s <= r.depth && s <= i.depth; s++)
    if (e - r.start(s) == r.depth - s && t > r.end(s) && i.end(s) - t != i.depth - s && r.start(s - 1) == i.start(s - 1) && r.node(s - 1).canReplace(r.index(s - 1), i.index(s - 1)))
      return n.delete(r.before(s), t);
  n.delete(e, t);
}
function Kc(n, e) {
  let t = [], r = Math.min(n.depth, e.depth);
  for (let i = r; i >= 0; i--) {
    let o = n.start(i);
    if (o < n.pos - (n.depth - i) || e.end(i) > e.pos + (e.depth - i) || n.node(i).type.spec.isolating || e.node(i).type.spec.isolating)
      break;
    (o == e.start(i) || i == n.depth && i == e.depth && n.parent.inlineContent && e.parent.inlineContent && i && e.start(i - 1) == o - 1) && t.push(i);
  }
  return t;
}
class kr extends Zt {
  /**
  Construct an attribute step.
  */
  constructor(e, t, r) {
    super(), this.pos = e, this.attr = t, this.value = r;
  }
  apply(e) {
    let t = e.nodeAt(this.pos);
    if (!t)
      return Pt.fail("No node at attribute step's position");
    let r = /* @__PURE__ */ Object.create(null);
    for (let o in t.attrs)
      r[o] = t.attrs[o];
    r[this.attr] = this.value;
    let i = t.type.create(r, null, t.marks);
    return Pt.fromReplace(e, this.pos, this.pos + 1, new ve(te.from(i), 0, t.isLeaf ? 0 : 1));
  }
  getMap() {
    return dn.empty;
  }
  invert(e) {
    return new kr(this.pos, this.attr, e.nodeAt(this.pos).attrs[this.attr]);
  }
  map(e) {
    let t = e.mapResult(this.pos, 1);
    return t.deletedAfter ? null : new kr(t.pos, this.attr, this.value);
  }
  toJSON() {
    return { stepType: "attr", pos: this.pos, attr: this.attr, value: this.value };
  }
  static fromJSON(e, t) {
    if (typeof t.pos != "number" || typeof t.attr != "string")
      throw new RangeError("Invalid input for AttrStep.fromJSON");
    return new kr(t.pos, t.attr, t.value);
  }
}
Zt.jsonID("attr", kr);
class ii extends Zt {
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
    return Pt.ok(r);
  }
  getMap() {
    return dn.empty;
  }
  invert(e) {
    return new ii(this.attr, e.attrs[this.attr]);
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
    return new ii(t.attr, t.value);
  }
}
Zt.jsonID("docAttr", ii);
let Tr = class extends Error {
};
Tr = function n(e) {
  let t = Error.call(this, e);
  return t.__proto__ = n.prototype, t;
};
Tr.prototype = Object.create(Error.prototype);
Tr.prototype.constructor = Tr;
Tr.prototype.name = "TransformError";
class Ff {
  /**
  Create a transform that starts with the given document.
  */
  constructor(e) {
    this.doc = e, this.steps = [], this.docs = [], this.mapping = new Vi();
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
      throw new Tr(t.failed);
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
      r && (e = i.map(e, 1), t = i.map(t, -1)), i.forEach((o, s, l, c) => {
        e = Math.min(e, l), t = Math.max(t, c);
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
    let i = so(this.doc, e, t, r);
    return i && this.step(i), this;
  }
  /**
  Replace the given range with the given content, which may be a
  fragment, node, or array of nodes.
  */
  replaceWith(e, t, r) {
    return this.replace(e, t, new ve(te.from(r), 0, 0));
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
    return Pf(this, e, t, r), this;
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
    return zf(this, e, t, r), this;
  }
  /**
  Delete the given range, expanding it to cover fully covered
  parent nodes until a valid replace is found.
  */
  deleteRange(e, t) {
    return Of(this, e, t), this;
  }
  /**
  Split the content in the given range off from its parent, if there
  is sibling content before or after it, and move it up the tree to
  the depth specified by `target`. You'll probably want to use
  [`liftTarget`](https://prosemirror.net/docs/ref/#transform.liftTarget) to compute `target`, to make
  sure the lift is valid.
  */
  lift(e, t) {
    return wf(this, e, t), this;
  }
  /**
  Join the blocks around the given position. If depth is 2, their
  last and first siblings are also joined, and so on.
  */
  join(e, t = 1) {
    return If(this, e, t), this;
  }
  /**
  Wrap the given [range](https://prosemirror.net/docs/ref/#model.NodeRange) in the given set of wrappers.
  The wrappers are assumed to be valid in this position, and should
  probably be computed with [`findWrapping`](https://prosemirror.net/docs/ref/#transform.findWrapping).
  */
  wrap(e, t) {
    return Cf(this, e, t), this;
  }
  /**
  Set the type of all textblocks (partly) between `from` and `to` to
  the given node type with the given attributes.
  */
  setBlockType(e, t = e, r, i = null) {
    return Nf(this, e, t, r, i), this;
  }
  /**
  Change the type, attributes, and/or marks of the node at `pos`.
  When `type` isn't given, the existing node type is preserved,
  */
  setNodeMarkup(e, t, r = null, i) {
    return Ef(this, e, t, r, i), this;
  }
  /**
  Set a single attribute on a given node to a new value.
  The `pos` addresses the document content. Use `setDocAttribute`
  to set attributes on the document itself.
  */
  setNodeAttribute(e, t, r) {
    return this.step(new kr(e, t, r)), this;
  }
  /**
  Set a single attribute on the document to a new value.
  */
  setDocAttribute(e, t) {
    return this.step(new ii(e, t)), this;
  }
  /**
  Add a mark to the node at position `pos`.
  */
  addNodeMark(e, t) {
    return this.step(new _n(e, t)), this;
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
      t.isInSet(r.marks) && this.step(new rr(e, t));
    else {
      let i = r.marks, o, s = [];
      for (; o = t.isInSet(i); )
        s.push(new rr(e, o)), i = o.removeFromSet(i);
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
    return Mf(this, e, t, r), this;
  }
  /**
  Add the given mark to the inline content between `from` and `to`.
  */
  addMark(e, t, r) {
    return bf(this, e, t, r), this;
  }
  /**
  Remove marks from inline nodes between `from` and `to`. When
  `mark` is a single mark, remove precisely that mark. When it is
  a mark type, remove all marks of that type. When it is null,
  remove all marks of any type.
  */
  removeMark(e, t, r) {
    return vf(this, e, t, r), this;
  }
  /**
  Removes all marks and nodes from the content of the node at
  `pos` that don't match the given new parent node type. Accepts
  an optional starting [content match](https://prosemirror.net/docs/ref/#model.ContentMatch) as
  third argument.
  */
  clearIncompatible(e, t, r) {
    return is(this, e, t, r), this;
  }
}
const wo = /* @__PURE__ */ Object.create(null);
class Et {
  /**
  Initialize a selection with the head and anchor and ranges. If no
  ranges are given, constructs a single range across `$anchor` and
  `$head`.
  */
  constructor(e, t, r) {
    this.$anchor = e, this.$head = t, this.ranges = r || [new Bf(e.min(t), e.max(t))];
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
      let { $from: c, $to: u } = s[l], a = e.mapping.slice(o);
      e.replaceRange(a.map(c.pos), a.map(u.pos), l ? ve.empty : t), l == 0 && Xs(e, o, (r ? r.isInline : i && i.isTextblock) ? -1 : 1);
    }
  }
  /**
  Replace the selection with the given node, appending the changes
  to the given transaction.
  */
  replaceWith(e, t) {
    let r = e.steps.length, i = this.ranges;
    for (let o = 0; o < i.length; o++) {
      let { $from: s, $to: l } = i[o], c = e.mapping.slice(r), u = c.map(s.pos), a = c.map(l.pos);
      o ? e.deleteRange(u, a) : (e.replaceRangeWith(u, a, t), Xs(e, r, t.isInline ? -1 : 1));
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
    let i = e.parent.inlineContent ? new ln(e) : hr(e.node(0), e.parent, e.pos, e.index(), t, r);
    if (i)
      return i;
    for (let o = e.depth - 1; o >= 0; o--) {
      let s = t < 0 ? hr(e.node(0), e.node(o), e.before(o + 1), e.index(o), t, r) : hr(e.node(0), e.node(o), e.after(o + 1), e.index(o) + 1, t, r);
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
    return this.findFrom(e, t) || this.findFrom(e, -t) || new wn(e.node(0));
  }
  /**
  Find the cursor or leaf node selection closest to the start of
  the given document. Will return an
  [`AllSelection`](https://prosemirror.net/docs/ref/#state.AllSelection) if no valid position
  exists.
  */
  static atStart(e) {
    return hr(e, e, 0, 0, 1) || new wn(e);
  }
  /**
  Find the cursor or leaf node selection closest to the end of the
  given document.
  */
  static atEnd(e) {
    return hr(e, e, e.content.size, e.childCount, -1) || new wn(e);
  }
  /**
  Deserialize the JSON representation of a selection. Must be
  implemented for custom classes (as a static class method).
  */
  static fromJSON(e, t) {
    if (!t || !t.type)
      throw new RangeError("Invalid input for Selection.fromJSON");
    let r = wo[t.type];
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
    if (e in wo)
      throw new RangeError("Duplicate use of selection JSON ID " + e);
    return wo[e] = t, t.prototype.jsonID = e, t;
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
    return ln.between(this.$anchor, this.$head).getBookmark();
  }
}
Et.prototype.visible = !0;
class Bf {
  /**
  Create a range.
  */
  constructor(e, t) {
    this.$from = e, this.$to = t;
  }
}
let Us = !1;
function Gs(n) {
  !Us && !n.parent.inlineContent && (Us = !0, console.warn("TextSelection endpoint not pointing into a node with inline content (" + n.parent.type.name + ")"));
}
class ln extends Et {
  /**
  Construct a text selection between the given points.
  */
  constructor(e, t = e) {
    Gs(e), Gs(t), super(e, t);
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
      return Et.near(r);
    let i = e.resolve(t.map(this.anchor));
    return new ln(i.parent.inlineContent ? i : r, r);
  }
  replace(e, t = ve.empty) {
    if (super.replace(e, t), t == ve.empty) {
      let r = this.$from.marksAcross(this.$to);
      r && e.ensureMarks(r);
    }
  }
  eq(e) {
    return e instanceof ln && e.anchor == this.anchor && e.head == this.head;
  }
  getBookmark() {
    return new lo(this.anchor, this.head);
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
    return new ln(e.resolve(t.anchor), e.resolve(t.head));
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
      let o = Et.findFrom(t, r, !0) || Et.findFrom(t, -r, !0);
      if (o)
        t = o.$head;
      else
        return Et.near(t, r);
    }
    return e.parent.inlineContent || (i == 0 ? e = t : (e = (Et.findFrom(e, -r, !0) || Et.findFrom(e, r, !0)).$anchor, e.pos < t.pos != i < 0 && (e = t))), new ln(e, t);
  }
}
Et.jsonID("text", ln);
class lo {
  constructor(e, t) {
    this.anchor = e, this.head = t;
  }
  map(e) {
    return new lo(e.map(this.anchor), e.map(this.head));
  }
  resolve(e) {
    return ln.between(e.resolve(this.anchor), e.resolve(this.head));
  }
}
class xt extends Et {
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
    return r ? Et.near(o) : new xt(o);
  }
  content() {
    return new ve(te.from(this.node), 0, 0);
  }
  eq(e) {
    return e instanceof xt && e.anchor == this.anchor;
  }
  toJSON() {
    return { type: "node", anchor: this.anchor };
  }
  getBookmark() {
    return new ss(this.anchor);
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
Et.jsonID("node", xt);
class ss {
  constructor(e) {
    this.anchor = e;
  }
  map(e) {
    let { deleted: t, pos: r } = e.mapResult(this.anchor);
    return t ? new lo(r, r) : new ss(r);
  }
  resolve(e) {
    let t = e.resolve(this.anchor), r = t.nodeAfter;
    return r && xt.isSelectable(r) ? new xt(t) : Et.near(t);
  }
}
class wn extends Et {
  /**
  Create an all-selection over the given document.
  */
  constructor(e) {
    super(e.resolve(0), e.resolve(e.content.size));
  }
  replace(e, t = ve.empty) {
    if (t == ve.empty) {
      e.delete(0, e.doc.content.size);
      let r = Et.atStart(e.doc);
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
    return new wn(e);
  }
  map(e) {
    return new wn(e);
  }
  eq(e) {
    return e instanceof wn;
  }
  getBookmark() {
    return Hf;
  }
}
Et.jsonID("all", wn);
const Hf = {
  map() {
    return this;
  },
  resolve(n) {
    return new wn(n);
  }
};
function hr(n, e, t, r, i, o = !1) {
  if (e.inlineContent)
    return ln.create(n, t);
  for (let s = r - (i > 0 ? 0 : 1); i > 0 ? s < e.childCount : s >= 0; s += i) {
    let l = e.child(s);
    if (l.isAtom) {
      if (!o && xt.isSelectable(l))
        return xt.create(n, t - (i < 0 ? l.nodeSize : 0));
    } else {
      let c = hr(n, l, t + i, i < 0 ? l.childCount : 0, i, o);
      if (c)
        return c;
    }
    t += l.nodeSize * i;
  }
  return null;
}
function Xs(n, e, t) {
  let r = n.steps.length - 1;
  if (r < e)
    return;
  let i = n.steps[r];
  if (!(i instanceof Lt || i instanceof Ht))
    return;
  let o = n.mapping.maps[r], s;
  o.forEach((l, c, u, a) => {
    s == null && (s = a);
  }), n.setSelection(Et.near(n.doc.resolve(s), t));
}
function Qs(n, e) {
  return !e || !n ? n : n.bind(e);
}
class Ti {
  constructor(e, t, r) {
    this.name = e, this.init = Qs(t.init, r), this.apply = Qs(t.apply, r);
  }
}
new Ti("doc", {
  init(n) {
    return n.doc || n.schema.topNodeType.createAndFill();
  },
  apply(n) {
    return n.doc;
  }
}), new Ti("selection", {
  init(n, e) {
    return n.selection || Et.atStart(e.doc);
  },
  apply(n) {
    return n.selection;
  }
}), new Ti("storedMarks", {
  init(n) {
    return n.storedMarks || null;
  },
  apply(n, e, t, r) {
    return r.selection.$cursor ? n.storedMarks : null;
  }
}), new Ti("scrollToSelection", {
  init() {
    return 0;
  },
  apply(n, e) {
    return n.scrolledIntoView ? e + 1 : e;
  }
});
const _c = (n, e) => n.selection.empty ? !1 : (e && e(n.tr.deleteSelection().scrollIntoView()), !0);
function jc(n, e) {
  let { $cursor: t } = n.selection;
  return !t || (e ? !e.endOfTextblock("backward", n) : t.parentOffset > 0) ? null : t;
}
const Wc = (n, e, t) => {
  let r = jc(n, t);
  if (!r)
    return !1;
  let i = ls(r);
  if (!i) {
    let s = r.blockRange(), l = s && Pr(s);
    return l == null ? !1 : (e && e(n.tr.lift(s, l).scrollIntoView()), !0);
  }
  let o = i.nodeBefore;
  if (Zc(n, i, e, -1))
    return !0;
  if (r.parent.content.size == 0 && (Er(o, "end") || xt.isSelectable(o)))
    for (let s = r.depth; ; s--) {
      let l = so(n.doc, r.before(s), r.after(s), ve.empty);
      if (l && l.slice.size < l.to - l.from) {
        if (e) {
          let c = n.tr.step(l);
          c.setSelection(Er(o, "end") ? Et.findFrom(c.doc.resolve(c.mapping.map(i.pos, -1)), -1) : xt.create(c.doc, i.pos - o.nodeSize)), e(c.scrollIntoView());
        }
        return !0;
      }
      if (s == 1 || r.node(s - 1).childCount > 1)
        break;
    }
  return o.isAtom && i.depth == r.depth - 1 ? (e && e(n.tr.delete(i.pos - o.nodeSize, i.pos).scrollIntoView()), !0) : !1;
}, Kf = (n, e, t) => {
  let r = jc(n, t);
  if (!r)
    return !1;
  let i = ls(r);
  return i ? qc(n, i, e) : !1;
}, _f = (n, e, t) => {
  let r = Yc(n, t);
  if (!r)
    return !1;
  let i = cs(r);
  return i ? qc(n, i, e) : !1;
};
function qc(n, e, t) {
  let r = e.nodeBefore, i = r, o = e.pos - 1;
  for (; !i.isTextblock; o--) {
    if (i.type.spec.isolating)
      return !1;
    let a = i.lastChild;
    if (!a)
      return !1;
    i = a;
  }
  let s = e.nodeAfter, l = s, c = e.pos + 1;
  for (; !l.isTextblock; c++) {
    if (l.type.spec.isolating)
      return !1;
    let a = l.firstChild;
    if (!a)
      return !1;
    l = a;
  }
  let u = so(n.doc, o, c, ve.empty);
  if (!u || u.from != o || u instanceof Lt && u.slice.size >= c - o)
    return !1;
  if (t) {
    let a = n.tr.step(u);
    a.setSelection(ln.create(a.doc, o)), t(a.scrollIntoView());
  }
  return !0;
}
function Er(n, e, t = !1) {
  for (let r = n; r; r = e == "start" ? r.firstChild : r.lastChild) {
    if (r.isTextblock)
      return !0;
    if (t && r.childCount != 1)
      return !1;
  }
  return !1;
}
const Vc = (n, e, t) => {
  let { $head: r, empty: i } = n.selection, o = r;
  if (!i)
    return !1;
  if (r.parent.isTextblock) {
    if (t ? !t.endOfTextblock("backward", n) : r.parentOffset > 0)
      return !1;
    o = ls(r);
  }
  let s = o && o.nodeBefore;
  return !s || !xt.isSelectable(s) ? !1 : (e && e(n.tr.setSelection(xt.create(n.doc, o.pos - s.nodeSize)).scrollIntoView()), !0);
};
function ls(n) {
  if (!n.parent.type.spec.isolating)
    for (let e = n.depth - 1; e >= 0; e--) {
      if (n.index(e) > 0)
        return n.doc.resolve(n.before(e + 1));
      if (n.node(e).type.spec.isolating)
        break;
    }
  return null;
}
function Yc(n, e) {
  let { $cursor: t } = n.selection;
  return !t || (e ? !e.endOfTextblock("forward", n) : t.parentOffset < t.parent.content.size) ? null : t;
}
const Jc = (n, e, t) => {
  let r = Yc(n, t);
  if (!r)
    return !1;
  let i = cs(r);
  if (!i)
    return !1;
  let o = i.nodeAfter;
  if (Zc(n, i, e, 1))
    return !0;
  if (r.parent.content.size == 0 && (Er(o, "start") || xt.isSelectable(o))) {
    let s = so(n.doc, r.before(), r.after(), ve.empty);
    if (s && s.slice.size < s.to - s.from) {
      if (e) {
        let l = n.tr.step(s);
        l.setSelection(Er(o, "start") ? Et.findFrom(l.doc.resolve(l.mapping.map(i.pos)), 1) : xt.create(l.doc, l.mapping.map(i.pos))), e(l.scrollIntoView());
      }
      return !0;
    }
  }
  return o.isAtom && i.depth == r.depth - 1 ? (e && e(n.tr.delete(i.pos, i.pos + o.nodeSize).scrollIntoView()), !0) : !1;
}, Uc = (n, e, t) => {
  let { $head: r, empty: i } = n.selection, o = r;
  if (!i)
    return !1;
  if (r.parent.isTextblock) {
    if (t ? !t.endOfTextblock("forward", n) : r.parentOffset < r.parent.content.size)
      return !1;
    o = cs(r);
  }
  let s = o && o.nodeAfter;
  return !s || !xt.isSelectable(s) ? !1 : (e && e(n.tr.setSelection(xt.create(n.doc, o.pos)).scrollIntoView()), !0);
};
function cs(n) {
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
const jf = (n, e) => {
  let t = n.selection, r = t instanceof xt, i;
  if (r) {
    if (t.node.isTextblock || !or(n.doc, t.from))
      return !1;
    i = t.from;
  } else if (i = oo(n.doc, t.from, -1), i == null)
    return !1;
  if (e) {
    let o = n.tr.join(i);
    r && o.setSelection(xt.create(o.doc, i - n.doc.resolve(i).nodeBefore.nodeSize)), e(o.scrollIntoView());
  }
  return !0;
}, Wf = (n, e) => {
  let t = n.selection, r;
  if (t instanceof xt) {
    if (t.node.isTextblock || !or(n.doc, t.to))
      return !1;
    r = t.to;
  } else if (r = oo(n.doc, t.to, 1), r == null)
    return !1;
  return e && e(n.tr.join(r).scrollIntoView()), !0;
}, qf = (n, e) => {
  let { $from: t, $to: r } = n.selection, i = t.blockRange(r), o = i && Pr(i);
  return o == null ? !1 : (e && e(n.tr.lift(i, o).scrollIntoView()), !0);
}, Gc = (n, e) => {
  let { $head: t, $anchor: r } = n.selection;
  return !t.parent.type.spec.code || !t.sameParent(r) ? !1 : (e && e(n.tr.insertText(`
`).scrollIntoView()), !0);
};
function as(n) {
  for (let e = 0; e < n.edgeCount; e++) {
    let { type: t } = n.edge(e);
    if (t.isTextblock && !t.hasRequiredAttrs())
      return t;
  }
  return null;
}
const Vf = (n, e) => {
  let { $head: t, $anchor: r } = n.selection;
  if (!t.parent.type.spec.code || !t.sameParent(r))
    return !1;
  let i = t.node(-1), o = t.indexAfter(-1), s = as(i.contentMatchAt(o));
  if (!s || !i.canReplaceWith(o, o, s))
    return !1;
  if (e) {
    let l = t.after(), c = n.tr.replaceWith(l, l, s.createAndFill());
    c.setSelection(Et.near(c.doc.resolve(l), 1)), e(c.scrollIntoView());
  }
  return !0;
}, Xc = (n, e) => {
  let t = n.selection, { $from: r, $to: i } = t;
  if (t instanceof wn || r.parent.inlineContent || i.parent.inlineContent)
    return !1;
  let o = as(i.parent.contentMatchAt(i.indexAfter()));
  if (!o || !o.isTextblock)
    return !1;
  if (e) {
    let s = (!r.parentOffset && i.index() < i.parent.childCount ? r : i).pos, l = n.tr.insert(s, o.createAndFill());
    l.setSelection(ln.create(l.doc, s + 1)), e(l.scrollIntoView());
  }
  return !0;
}, Qc = (n, e) => {
  let { $cursor: t } = n.selection;
  if (!t || t.parent.content.size)
    return !1;
  if (t.depth > 1 && t.after() != t.end(-1)) {
    let o = t.before();
    if (An(n.doc, o))
      return e && e(n.tr.split(o).scrollIntoView()), !0;
  }
  let r = t.blockRange(), i = r && Pr(r);
  return i == null ? !1 : (e && e(n.tr.lift(r, i).scrollIntoView()), !0);
};
function Yf(n) {
  return (e, t) => {
    if (e.selection instanceof xt && e.selection.node.isBlock) {
      let { $from: h } = e.selection;
      return !h.parentOffset || !An(e.doc, h.pos) ? !1 : (t && t(e.tr.split(h.pos).scrollIntoView()), !0);
    }
    if (!e.selection.$from.depth)
      return !1;
    let r = e.tr;
    !e.selection.empty && (e.selection instanceof ln || e.selection instanceof wn) && r.deleteSelection();
    let { $from: i } = r.selection, o = r.steps.length, s = [], l, c, u = !1, a = !1;
    for (let h = i.depth; ; h--)
      if (i.node(h).isBlock) {
        u = i.end(h) == i.pos + (i.depth - h), a = i.start(h) == i.pos - (i.depth - h), c = as(i.node(h - 1).contentMatchAt(i.indexAfter(h - 1))), s.unshift(u && c ? { type: c } : null), l = h;
        break;
      } else {
        if (h == 1)
          return !1;
        s.unshift(null);
      }
    let d = i.pos, f = An(r.doc, d, s.length, s);
    if (f || (s[0] = c ? { type: c } : null, f = An(r.doc, d, s.length, s)), !f)
      return !1;
    if (r.split(d, s.length, s), !u && a && i.node(l).type != c) {
      let h = r.mapping.slice(o), m = h.map(i.before(l)), y = r.doc.resolve(m);
      c && i.node(l - 1).canReplaceWith(y.index(), y.index() + 1, c) && r.setNodeMarkup(h.map(i.before(l)), c);
    }
    return t && t(r.scrollIntoView()), !0;
  };
}
const Jf = Yf(), Uf = (n, e) => {
  let { $from: t, to: r } = n.selection, i, o = t.sharedDepth(r);
  return o == 0 ? !1 : (i = t.before(o), e && e(n.tr.setSelection(xt.create(n.doc, i))), !0);
};
function Gf(n, e, t) {
  let r = e.nodeBefore, i = e.nodeAfter, o = e.index();
  return !r || !i || !r.type.compatibleContent(i.type) ? !1 : !r.content.size && e.parent.canReplace(o - 1, o) ? (t && t(n.tr.delete(e.pos - r.nodeSize, e.pos).scrollIntoView()), !0) : !e.parent.canReplace(o, o + 1) || !(i.isTextblock || or(n.doc, e.pos)) ? !1 : (t && t(n.tr.join(e.pos).scrollIntoView()), !0);
}
function Zc(n, e, t, r) {
  let i = e.nodeBefore, o = e.nodeAfter, s, l, c = i.type.spec.isolating || o.type.spec.isolating;
  if (!c && Gf(n, e, t))
    return !0;
  let u = !c && e.parent.canReplace(e.index(), e.index() + 1);
  if (u && (s = (l = i.contentMatchAt(i.childCount)).findWrapping(o.type)) && l.matchType(s[0] || o.type).validEnd) {
    if (t) {
      let h = e.pos + o.nodeSize, m = te.empty;
      for (let b = s.length - 1; b >= 0; b--)
        m = te.from(s[b].create(null, m));
      m = te.from(i.copy(m));
      let y = n.tr.step(new Ht(e.pos - 1, h, e.pos, h, new ve(m, 1, 0), s.length, !0)), v = y.doc.resolve(h + 2 * s.length);
      v.nodeAfter && v.nodeAfter.type == i.type && or(y.doc, v.pos) && y.join(v.pos), t(y.scrollIntoView());
    }
    return !0;
  }
  let a = o.type.spec.isolating || r > 0 && c ? null : Et.findFrom(e, 1), d = a && a.$from.blockRange(a.$to), f = d && Pr(d);
  if (f != null && f >= e.depth)
    return t && t(n.tr.lift(d, f).scrollIntoView()), !0;
  if (u && Er(o, "start", !0) && Er(i, "end")) {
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
        let x = n.tr.step(new Ht(e.pos - m.length, e.pos + o.nodeSize, e.pos + v, e.pos + o.nodeSize - v, new ve(b, m.length, 0), 0, !0));
        t(x.scrollIntoView());
      }
      return !0;
    }
  }
  return !1;
}
function ea(n) {
  return function(e, t) {
    let r = e.selection, i = n < 0 ? r.$from : r.$to, o = i.depth;
    for (; i.node(o).isInline; ) {
      if (!o)
        return !1;
      o--;
    }
    return i.node(o).isTextblock ? (t && t(e.tr.setSelection(ln.create(e.doc, n < 0 ? i.start(o) : i.end(o)))), !0) : !1;
  };
}
const Xf = ea(-1), Qf = ea(1);
function Zf(n, e = null) {
  return function(t, r) {
    let { $from: i, $to: o } = t.selection, s = i.blockRange(o), l = s && Lc(s, n, e);
    return l ? (r && r(t.tr.wrap(s, l).scrollIntoView()), !0) : !1;
  };
}
function Zs(n, e = null) {
  return function(t, r) {
    let i = !1;
    for (let o = 0; o < t.selection.ranges.length && !i; o++) {
      let { $from: { pos: s }, $to: { pos: l } } = t.selection.ranges[o];
      t.doc.nodesBetween(s, l, (c, u) => {
        if (i)
          return !1;
        if (!(!c.isTextblock || c.hasMarkup(n, e)))
          if (c.type == n)
            i = !0;
          else {
            let a = t.doc.resolve(u), d = a.index();
            i = a.parent.canReplaceWith(d, d + 1, n);
          }
      });
    }
    if (!i)
      return !1;
    if (r) {
      let o = t.tr;
      for (let s = 0; s < t.selection.ranges.length; s++) {
        let { $from: { pos: l }, $to: { pos: c } } = t.selection.ranges[s];
        o.setBlockType(l, c, n, e);
      }
      r(o.scrollIntoView());
    }
    return !0;
  };
}
function us(...n) {
  return function(e, t, r) {
    for (let i = 0; i < n.length; i++)
      if (n[i](e, t, r))
        return !0;
    return !1;
  };
}
us(_c, Wc, Vc);
us(_c, Jc, Uc);
us(Gc, Xc, Qc, Jf);
typeof navigator < "u" ? /Mac|iP(hone|[oa]d)/.test(navigator.platform) : typeof os < "u" && os.platform && os.platform() == "darwin";
function eh(n, e = null) {
  return function(t, r) {
    let { $from: i, $to: o } = t.selection, s = i.blockRange(o);
    if (!s)
      return !1;
    let l = r ? t.tr : null;
    return th(l, s, n, e) ? (r && r(l.scrollIntoView()), !0) : !1;
  };
}
function th(n, e, t, r = null) {
  let i = !1, o = e, s = e.$from.doc;
  if (e.depth >= 2 && e.$from.node(e.depth - 1).type.compatibleContent(t) && e.startIndex == 0) {
    if (e.$from.index(e.depth - 1) == 0)
      return !1;
    let c = s.resolve(e.start - 2);
    o = new ji(c, c, e.depth), e.endIndex < e.parent.childCount && (e = new ji(e.$from, s.resolve(e.$to.end(e.depth)), e.depth)), i = !0;
  }
  let l = Lc(o, t, r, e);
  return l ? (n && nh(n, e, l, i, t), !0) : !1;
}
function nh(n, e, t, r, i) {
  let o = te.empty;
  for (let a = t.length - 1; a >= 0; a--)
    o = te.from(t[a].type.create(t[a].attrs, o));
  n.step(new Ht(e.start - (r ? 2 : 0), e.end, e.start, e.end, new ve(o, 0, 0), t.length, !0));
  let s = 0;
  for (let a = 0; a < t.length; a++)
    t[a].type == i && (s = a + 1);
  let l = t.length - s, c = e.start + t.length - (r ? 2 : 0), u = e.parent;
  for (let a = e.startIndex, d = e.endIndex, f = !0; a < d; a++, f = !1)
    !f && An(n.doc, c, l) && (n.split(c, l), c += 2 * l), c += u.child(a).nodeSize;
  return n;
}
function rh(n) {
  return function(e, t) {
    let { $from: r, $to: i } = e.selection, o = r.blockRange(i, (s) => s.childCount > 0 && s.firstChild.type == n);
    return o ? t ? r.node(o.depth - 1).type == n ? ih(e, t, n, o) : oh(e, t, o) : !0 : !1;
  };
}
function ih(n, e, t, r) {
  let i = n.tr, o = r.end, s = r.$to.end(r.depth);
  o < s && (i.step(new Ht(o - 1, s, o, s, new ve(te.from(t.create(null, r.parent.copy())), 1, 0), 1, !0)), r = new ji(i.doc.resolve(r.$from.pos), i.doc.resolve(s), r.depth));
  const l = Pr(r);
  if (l == null)
    return !1;
  i.lift(r, l);
  let c = i.doc.resolve(i.mapping.map(o, -1) - 1);
  return or(i.doc, c.pos) && c.nodeBefore.type == c.nodeAfter.type && i.join(c.pos), e(i.scrollIntoView()), !0;
}
function oh(n, e, t) {
  let r = n.tr, i = t.parent;
  for (let h = t.end, m = t.endIndex - 1, y = t.startIndex; m > y; m--)
    h -= i.child(m).nodeSize, r.delete(h - 1, h + 1);
  let o = r.doc.resolve(t.start), s = o.nodeAfter;
  if (r.mapping.map(t.end) != t.start + o.nodeAfter.nodeSize)
    return !1;
  let l = t.startIndex == 0, c = t.endIndex == i.childCount, u = o.node(-1), a = o.index(-1);
  if (!u.canReplace(a + (l ? 0 : 1), a + 1, s.content.append(c ? te.empty : te.from(i))))
    return !1;
  let d = o.pos, f = d + s.nodeSize;
  return r.step(new Ht(d - (l ? 1 : 0), f + (c ? 1 : 0), d + 1, f - 1, new ve((l ? te.empty : te.from(i.copy(te.empty))).append(c ? te.empty : te.from(i.copy(te.empty))), l ? 0 : 1, c ? 0 : 1), l ? 0 : 1)), e(r.scrollIntoView()), !0;
}
function sh(n) {
  return function(e, t) {
    let { $from: r, $to: i } = e.selection, o = r.blockRange(i, (u) => u.childCount > 0 && u.firstChild.type == n);
    if (!o)
      return !1;
    let s = o.startIndex;
    if (s == 0)
      return !1;
    let l = o.parent, c = l.child(s - 1);
    if (c.type != n)
      return !1;
    if (t) {
      let u = c.lastChild && c.lastChild.type == l.type, a = te.from(u ? n.create() : null), d = new ve(te.from(n.create(null, te.from(l.type.create(null, a)))), u ? 3 : 1, 0), f = o.start, h = o.end;
      t(e.tr.step(new Ht(f - (u ? 3 : 1), h, f, h, d, 1, !0)).scrollIntoView());
    }
    return !0;
  };
}
function ta(n) {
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
var lh = class na {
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
    return Object.fromEntries(Object.entries(e).map(([l, c]) => [l, (...a) => {
      const d = c(...a)(s);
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
    const { rawCommands: r, editor: i, state: o } = this, { view: s } = i, l = [], c = !!e, u = e || o.tr, a = () => (!c && t && !u.getMeta("preventDispatch") && !this.hasCustomState && s.dispatch(u), l.every((f) => f === !0)), d = {
      ...Object.fromEntries(Object.entries(r).map(([f, h]) => [f, (...y) => {
        const v = this.buildProps(u, t), b = h(...y)(v);
        return l.push(b), d;
      }])),
      run: a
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
      ...Object.fromEntries(Object.entries(t).map(([l, c]) => [l, (...u) => c(...u)({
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
    const e = na.createFakeChain();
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
      state: ta({
        state: o,
        transaction: e
      }),
      dispatch: t ? () => {
      } : void 0,
      chain: () => this.createChain(e, t),
      can: () => this.createCan(e),
      get commands() {
        return Object.fromEntries(Object.entries(r).map(([c, u]) => [c, (...a) => u(...a)(l)]));
      }
    };
    return l;
  }
};
const ch = () => ({ editor: n, view: e }) => (requestAnimationFrame(() => {
  if (!n.isDestroyed) {
    var t;
    e.dom.blur(), (t = window) === null || t === void 0 || (t = t.getSelection()) === null || t === void 0 || t.removeAllRanges();
  }
}), !0), ah = (n = !0) => ({ commands: e }) => e.setContent("", { emitUpdate: n }), uh = () => ({ state: n, tr: e, dispatch: t }) => {
  const { selection: r } = e, { ranges: i } = r;
  return t && i.forEach(({ $from: o, $to: s }) => {
    n.doc.nodesBetween(o.pos, s.pos, (l, c) => {
      if (l.type.isText) return;
      const { doc: u, mapping: a } = e, d = u.resolve(a.map(c)), f = u.resolve(a.map(c + l.nodeSize)), h = d.blockRange(f);
      if (!h) return;
      const m = Pr(h);
      if (l.type.isTextblock) {
        const { defaultType: y } = d.parent.contentMatchAt(d.index());
        e.setNodeMarkup(h.start, y);
      }
      (m || m === 0) && e.lift(h, m);
    });
  }), !0;
}, dh = (n) => (e) => n(e), fh = () => ({ state: n, dispatch: e }) => Xc(n, e), hh = (n, e) => ({ editor: t, tr: r }) => {
  const { state: i } = t, o = i.doc.slice(n.from, n.to);
  r.deleteRange(n.from, n.to);
  const s = r.mapping.map(e);
  return r.insert(s, o.content), r.setSelection(new gn(r.doc.resolve(Math.max(s - 1, 0)))), !0;
}, ph = () => ({ tr: n, dispatch: e }) => {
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
function Xt(n, e) {
  if (typeof n == "string") {
    if (!e.nodes[n]) throw Error(`There is no node type named '${n}'. Maybe you forgot to add the extension?`);
    return e.nodes[n];
  }
  return n;
}
const mh = (n) => ({ tr: e, state: t, dispatch: r }) => {
  const i = Xt(n, t.schema), o = e.selection.$anchor;
  for (let s = o.depth; s > 0; s -= 1) if (o.node(s).type === i) {
    if (r) {
      const l = o.before(s), c = o.after(s);
      e.delete(l, c).scrollIntoView();
    }
    return !0;
  }
  return !1;
}, gh = (n) => ({ tr: e, dispatch: t }) => {
  const { from: r, to: i } = n;
  return t && e.delete(r, i), !0;
}, yh = (n) => n.content ? /^text(\*|\+)/.test(n.content) : !1, el = (n, e, t) => {
  if (!n.parent.isInline || t === "left" && n.pos > n.start() || t === "right" && n.pos < n.end()) return n.pos;
  const r = e.nodes[n.parent.type.name].spec;
  return yh(r) ? t === "left" ? n.start() - 1 : n.end() + 1 : n.pos;
}, bh = (n, e, t) => ({
  from: el(n, t, "left"),
  to: el(e, t, "right")
}), vh = () => ({ state: n, dispatch: e }) => {
  if (n.selection.empty) return !1;
  if (e) {
    const t = n.tr, { ranges: r } = n.selection, i = t.steps.length;
    r.forEach((o) => {
      const s = t.mapping.slice(i), l = t.doc.resolve(s.map(o.$from.pos)), c = t.doc.resolve(s.map(o.$to.pos)), { from: u, to: a } = bh(l, c, n.schema);
      t.deleteRange(u, a);
    }), t.selection.empty || t.setSelection(gn.near(t.doc.resolve(t.selection.from))), t.scrollIntoView(), e(t);
  }
  return !0;
}, xh = () => ({ commands: n }) => n.keyboardShortcut("Enter"), wh = () => ({ state: n, dispatch: e }) => Vf(n, e);
function kh(n) {
  return Object.prototype.toString.call(n) === "[object RegExp]";
}
function Yi(n, e, t = { strict: !0 }) {
  const r = Object.keys(e);
  return r.length ? r.every((i) => t.strict ? e[i] === n[i] : kh(e[i]) ? e[i].test(n[i]) : e[i] === n[i]) : !0;
}
function ra(n, e, t = {}) {
  return n.find((r) => r.type === e && Yi(Object.fromEntries(Object.keys(t).map((i) => [i, r.attrs[i]])), t));
}
function tl(n, e, t = {}) {
  return !!ra(n, e, t);
}
function ia(n, e, t) {
  if (!n || !e) return;
  let r = n.parent.childAfter(n.parentOffset);
  if ((!r.node || !r.node.marks.some((c) => c.type === e)) && (r = n.parent.childBefore(n.parentOffset)), !r.node || !r.node.marks.some((c) => c.type === e)) return;
  if (!t) {
    const c = r.node.marks.find((u) => u.type === e);
    c && (t = c.attrs);
  }
  if (!ra([...r.node.marks], e, t)) return;
  let i = r.index, o = n.start() + r.offset, s = i + 1, l = o + r.node.nodeSize;
  for (; i > 0 && tl([...n.parent.child(i - 1).marks], e, t); )
    i -= 1, o -= n.parent.child(i).nodeSize;
  for (; s < n.parent.childCount && tl([...n.parent.child(s).marks], e, t); )
    l += n.parent.child(s).nodeSize, s += 1;
  return {
    from: o,
    to: l
  };
}
function Vn(n, e) {
  if (typeof n == "string") {
    if (!e.marks[n]) throw Error(`There is no mark type named '${n}'. Maybe you forgot to add the extension?`);
    return e.marks[n];
  }
  return n;
}
const Sh = (n, e) => ({ tr: t, state: r, dispatch: i }) => {
  const o = Vn(n, r.schema), { doc: s, selection: l } = t, { $from: c, from: u, to: a } = l;
  if (i) {
    const d = ia(c, o, e);
    if (d && d.from <= u && d.to >= a) {
      const f = gn.create(s, d.from, d.to);
      t.setSelection(f);
    }
  }
  return !0;
}, Ch = (n) => (e) => {
  const t = typeof n == "function" ? n(e) : n;
  for (let r = 0; r < t.length; r += 1) if (t[r](e)) return !0;
  return !1;
};
function oa(n) {
  return n instanceof gn;
}
function Zn(n = 0, e = 0, t = 0) {
  return Math.min(Math.max(n, e), t);
}
function Nh(n, e = null) {
  if (!e) return null;
  const t = br.atStart(n), r = br.atEnd(n);
  if (e === "start" || e === !0) return t;
  if (e === "end") return r;
  const i = t.from, o = r.to;
  return e === "all" ? gn.create(n, Zn(0, i, o), Zn(n.content.size, i, o)) : gn.create(n, Zn(e, i, o), Zn(e, i, o));
}
function nl() {
  return ["Android"].includes(navigator.platform) || /android/i.test(navigator.userAgent);
}
function Ji() {
  return [
    "iPad Simulator",
    "iPhone Simulator",
    "iPod Simulator",
    "iPad",
    "iPhone",
    "iPod"
  ].includes(navigator.platform) || navigator.userAgent.includes("Mac") && "ontouchend" in document;
}
function Th() {
  return typeof navigator < "u" ? /^((?!chrome|android).)*safari/i.test(navigator.userAgent) : !1;
}
const Eh = (n = null, e = {}) => ({ editor: t, view: r, tr: i, dispatch: o }) => {
  e = {
    scrollIntoView: !0,
    ...e
  };
  const s = () => {
    (Ji() || nl()) && r.dom.focus(), Th() && !Ji() && !nl() && r.dom.focus({ preventScroll: !0 }), requestAnimationFrame(() => {
      t.isDestroyed || (r.focus(), e != null && e.scrollIntoView && t.commands.scrollIntoView());
    });
  };
  try {
    if (r.hasFocus() && n === null || n === !1) return !0;
  } catch {
    return !1;
  }
  if (o && n === null && !oa(t.state.selection))
    return s(), !0;
  const l = Nh(i.doc, n) || t.state.selection, c = t.state.selection.eq(l);
  return o && (c || i.setSelection(l), c && i.storedMarks && i.setStoredMarks(i.storedMarks), s()), !0;
}, Mh = (n, e) => (t) => n.every((r, i) => e(r, {
  ...t,
  index: i
})), Ah = (n, e) => ({ tr: t, commands: r }) => r.insertContentAt({
  from: t.selection.from,
  to: t.selection.to
}, n, e), sa = (n) => {
  const e = n.childNodes;
  for (let t = e.length - 1; t >= 0; t -= 1) {
    const r = e[t];
    r.nodeType === 3 && r.nodeValue && /^(\n\s\s|\n)$/.test(r.nodeValue) ? n.removeChild(r) : r.nodeType === 1 && sa(r);
  }
  return n;
};
function Ei(n) {
  if (typeof window > "u") throw new Error("[tiptap error]: there is no window object available, so this function cannot be used");
  const e = `<body>${n}</body>`, t = new window.DOMParser().parseFromString(e, "text/html").body;
  return sa(t);
}
function la(n) {
  return typeof (n == null ? void 0 : n.nodesBetween) == "function";
}
function Mr(n, e, t) {
  if (la(n)) return n;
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
    return console.warn("[tiptap warn]: Invalid content.", "Passed value:", n, "Error:", o), Mr("", e, t);
  }
  if (i) {
    if (t.errorOnInvalidContent) {
      let s = !1, l = "";
      const c = new uf({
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
      if (t.slice ? wr.fromSchema(c).parseSlice(Ei(n), t.parseOptions) : wr.fromSchema(c).parse(Ei(n), t.parseOptions), t.errorOnInvalidContent && s) throw new Error("[tiptap error]: Invalid HTML content", { cause: /* @__PURE__ */ new Error(`Invalid element found: ${l}`) });
    }
    const o = wr.fromSchema(e);
    return t.slice ? o.parseSlice(Ei(n), t.parseOptions).content : o.parse(Ei(n), t.parseOptions);
  }
  return Mr("", e, t);
}
function ca(n) {
  return !("type" in n);
}
function aa(n, e, t) {
  const r = n.steps.length - 1;
  if (r < e) return;
  const i = n.steps[r];
  if (!(i instanceof Lt || i instanceof Ht)) return;
  const o = n.mapping.maps[r];
  let s = 0;
  o.forEach((l, c, u, a) => {
    s === 0 && (s = a);
  }), n.setSelection(br.near(n.doc.resolve(s), t));
}
const Ih = (n, e, t) => ({ tr: r, dispatch: i, editor: o }) => {
  if (i) {
    t = {
      parseOptions: o.options.parseOptions,
      updateSelection: !0,
      applyInputRules: !1,
      applyPasteRules: !1,
      ...t
    };
    let l;
    const c = (v) => {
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
      Mr(e, o.schema, {
        parseOptions: u,
        errorOnInvalidContent: !0
      });
    } catch (v) {
      c(v);
    }
    try {
      var s;
      l = Mr(e, o.schema, {
        parseOptions: u,
        errorOnInvalidContent: (s = t.errorOnInvalidContent) !== null && s !== void 0 ? s : o.options.enableContentCheck
      });
    } catch (v) {
      return c(v), !1;
    }
    let { from: a, to: d } = typeof n == "number" ? {
      from: n,
      to: n
    } : {
      from: n.from,
      to: n.to
    }, f = !0, h = !0;
    const m = ca(l) ? l.content : [l];
    if (m.forEach((v) => {
      v.check(), f = f ? v.isText && v.marks.length === 0 : !1, h = h ? v.isBlock : !1;
    }), a === d && h) {
      const { parent: v } = r.doc.resolve(a);
      v.isTextblock && !v.type.spec.code && !v.childCount && (a -= 1, d += 1);
    }
    let y;
    if (f)
      Array.isArray(e) ? y = e.map((v) => v.text || "").join("") : la(e) ? y = m.map((v) => {
        var b;
        return (b = v.text) !== null && b !== void 0 ? b : "";
      }).join("") : typeof e == "object" && e && e.text ? y = e.text : y = e, r.insertText(y, a, d);
    else {
      y = te.from(m);
      const v = r.doc.resolve(a), b = v.node(), x = v.parentOffset === 0, C = b.isText || b.isTextblock, k = b.content.size > 0;
      x && C && k && h && (a = Math.max(0, a - 1)), r.replaceWith(a, d, m);
    }
    t.updateSelection && aa(r, r.steps.length - 1, -1), t.applyInputRules && r.setMeta("applyInputRules", {
      from: a,
      text: y
    }), t.applyPasteRules && r.setMeta("applyPasteRules", {
      from: a,
      text: y
    });
  }
  return !0;
};
function ua(n) {
  for (let e = 0; e < n.edgeCount; e += 1) {
    const { type: t } = n.edge(e);
    if (t.isTextblock && !t.hasRequiredAttrs()) return t;
  }
  return null;
}
const Rh = (n = {}) => ({ tr: e, dispatch: t, editor: r }) => {
  const { pos: i, attrs: o, content: s, updateSelection: l = !0 } = n;
  let c;
  typeof i == "number" ? c = e.doc.resolve(i) : i ? c = i : c = e.selection.$from;
  const u = ua(c.parent.contentMatchAt(c.index()));
  if (!u) return !1;
  const a = Object.keys(u.spec.attrs || {}), d = o ? Object.fromEntries(Object.entries(o).filter(([h]) => a.includes(h))) : {};
  let f;
  if (s) {
    const h = Mr(s, r.schema);
    f = u.createAndFill(d, h);
  } else f = u.createAndFill(d);
  return f ? (t && (e.insert(c.pos, f), l && aa(e, e.steps.length - 1, -1)), !0) : !1;
}, Dh = () => ({ state: n, dispatch: e }) => jf(n, e), $h = () => ({ state: n, dispatch: e }) => Wf(n, e), Lh = () => ({ state: n, dispatch: e }) => Wc(n, e), Ph = () => ({ state: n, dispatch: e }) => Jc(n, e), zh = () => ({ state: n, dispatch: e, tr: t }) => {
  try {
    const r = oo(n.doc, n.selection.$from.pos, -1);
    return r == null ? !1 : (t.join(r, 2), e && e(t), !0);
  } catch {
    return !1;
  }
}, Oh = () => ({ state: n, dispatch: e, tr: t }) => {
  try {
    const r = oo(n.doc, n.selection.$from.pos, 1);
    return r == null ? !1 : (t.join(r, 2), e && e(t), !0);
  } catch {
    return !1;
  }
}, Fh = () => ({ state: n, dispatch: e }) => Kf(n, e), Bh = () => ({ state: n, dispatch: e }) => _f(n, e);
function da() {
  return typeof navigator < "u" ? /Mac/.test(navigator.platform) : !1;
}
function Hh(n) {
  const e = n.split(/-(?!$)/);
  let t = e[e.length - 1];
  t === "Space" && (t = " ");
  let r, i, o, s;
  for (let l = 0; l < e.length - 1; l += 1) {
    const c = e[l];
    if (/^(cmd|meta|m)$/i.test(c)) s = !0;
    else if (/^a(lt)?$/i.test(c)) r = !0;
    else if (/^(c|ctrl|control)$/i.test(c)) i = !0;
    else if (/^s(hift)?$/i.test(c)) o = !0;
    else if (/^mod$/i.test(c))
      Ji() || da() ? s = !0 : i = !0;
    else throw new Error(`Unrecognized modifier name: ${c}`);
  }
  return r && (t = `Alt-${t}`), i && (t = `Ctrl-${t}`), s && (t = `Meta-${t}`), o && (t = `Shift-${t}`), t;
}
const Kh = (n) => ({ editor: e, view: t, tr: r, dispatch: i }) => {
  const o = Hh(n).split(/-(?!$)/), s = o.find((u) => ![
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
  }), c = e.captureTransaction(() => {
    t.someProp("handleKeyDown", (u) => u(t, l));
  });
  return c == null || c.steps.forEach((u) => {
    const a = u.map(r.mapping);
    a && i && r.maybeStep(a);
  }), !0;
};
function ds(n, e, t = {}) {
  const { from: r, to: i, empty: o } = n.selection, s = e ? Xt(e, n.schema) : null, l = [];
  n.doc.nodesBetween(r, i, (a, d) => {
    if (a.isText) return;
    const f = Math.max(r, d), h = Math.min(i, d + a.nodeSize);
    l.push({
      node: a,
      from: f,
      to: h
    });
  });
  const c = i - r, u = l.filter((a) => s ? s.name === a.node.type.name : !0).filter((a) => Yi(a.node.attrs, t, { strict: !1 }));
  return o ? !!u.length : u.reduce((a, d) => a + d.to - d.from, 0) >= c;
}
const _h = (n, e = {}) => ({ state: t, dispatch: r }) => ds(t, Xt(n, t.schema), e) ? qf(t, r) : !1, jh = () => ({ state: n, dispatch: e }) => Qc(n, e), Wh = (n) => ({ state: e, dispatch: t }) => {
  const r = Xt(n, e.schema);
  return rh(r)(e, t);
}, qh = () => ({ state: n, dispatch: e }) => Gc(n, e);
function fa(n, e) {
  return e.nodes[n] ? "node" : e.marks[n] ? "mark" : null;
}
function rl(n, e) {
  const t = typeof e == "string" ? [e] : e;
  return Object.keys(n).reduce((r, i) => (t.includes(i) || (r[i] = n[i]), r), {});
}
const Vh = (n, e) => ({ tr: t, state: r, dispatch: i }) => {
  let o = null, s = null;
  const l = fa(typeof n == "string" ? n : n.name, r.schema);
  if (!l) return !1;
  l === "node" && (o = Xt(n, r.schema)), l === "mark" && (s = Vn(n, r.schema));
  let c = !1;
  return t.selection.ranges.forEach((u) => {
    r.doc.nodesBetween(u.$from.pos, u.$to.pos, (a, d) => {
      o && o === a.type && (c = !0, i && t.setNodeMarkup(d, void 0, rl(a.attrs, e))), s && a.marks.length && a.marks.forEach((f) => {
        s === f.type && (c = !0, i && t.addMark(d, d + a.nodeSize, s.create(rl(f.attrs, e))));
      });
    });
  }), c;
}, Yh = () => ({ tr: n, dispatch: e }) => (e && n.scrollIntoView(), !0), Jh = () => ({ tr: n, dispatch: e }) => {
  if (e) {
    const t = new iu(n.doc);
    n.setSelection(t);
  }
  return !0;
}, Uh = () => ({ state: n, dispatch: e }) => Vc(n, e), Gh = () => ({ state: n, dispatch: e }) => Uc(n, e), Xh = () => ({ state: n, dispatch: e }) => Uf(n, e), Qh = () => ({ state: n, dispatch: e }) => Qf(n, e), Zh = () => ({ state: n, dispatch: e }) => Xf(n, e);
function ep(n, e, t = {}, r = {}) {
  return Mr(n, e, {
    slice: !1,
    parseOptions: t,
    errorOnInvalidContent: r.errorOnInvalidContent
  });
}
const tp = (n, { errorOnInvalidContent: e, emitUpdate: t = !0, parseOptions: r = {} } = {}) => ({ editor: i, tr: o, dispatch: s, commands: l }) => {
  const { doc: c } = o;
  if (r.preserveWhitespace !== "full") {
    const u = ep(n, i.schema, r, { errorOnInvalidContent: e ?? i.options.enableContentCheck });
    if (s) {
      const a = ca(u) ? u.content : [u];
      o.replaceWith(0, c.content.size, a).setMeta("preventUpdate", !t);
    }
    return !0;
  }
  return s && o.setMeta("preventUpdate", !t), l.insertContentAt({
    from: 0,
    to: c.content.size
  }, n, {
    parseOptions: r,
    errorOnInvalidContent: e ?? i.options.enableContentCheck
  });
};
function np(n, e) {
  const t = Vn(e, n.schema), { from: r, to: i, empty: o } = n.selection, s = [];
  o ? (n.storedMarks && s.push(...n.storedMarks), s.push(...n.selection.$head.marks())) : n.doc.nodesBetween(r, i, (c) => {
    s.push(...c.marks);
  });
  const l = s.find((c) => c.type.name === t.name);
  return l ? { ...l.attrs } : {};
}
function rp(n, e) {
  const t = new Ff(n);
  return e.forEach((r) => {
    r.steps.forEach((i) => {
      t.step(i);
    });
  }), t;
}
function ip(n, e) {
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
function fs(n) {
  return (e) => ip(e.$from, n);
}
function oi(n, e, t) {
  return n.config[e] === void 0 && n.parent ? oi(n.parent, e, t) : typeof n.config[e] == "function" ? n.config[e].bind({
    ...t,
    parent: n.parent ? oi(n.parent, e, t) : null
  }) : n.config[e];
}
function op(n) {
  return typeof n == "function";
}
function zo(n, e = void 0, ...t) {
  return op(n) ? e ? n.bind(e)(...t) : n(...t) : n;
}
function ha(n) {
  return {
    baseExtensions: n.filter((e) => e.type === "extension"),
    nodeExtensions: n.filter((e) => e.type === "node"),
    markExtensions: n.filter((e) => e.type === "mark")
  };
}
function sp(n, e, t) {
  const { from: r, to: i } = e, { blockSeparator: o = `

`, textSerializers: s = {} } = t || {};
  let l = "";
  return n.nodesBetween(r, i, (c, u, a, d) => {
    c.isBlock && u > r && (l += o);
    const f = s == null ? void 0 : s[c.type.name];
    if (f)
      return a && (l += f({
        node: c,
        pos: u,
        parent: a,
        index: d,
        range: e
      })), !1;
    if (c.isText) {
      var h;
      l += c == null || (h = c.text) === null || h === void 0 ? void 0 : h.slice(Math.max(r, u) - u, i - u);
    }
  }), l;
}
function lp(n) {
  return Object.fromEntries(Object.entries(n.nodes).filter(([, e]) => e.spec.toText).map(([e, t]) => [e, t.spec.toText]));
}
function cp(n, e = JSON.stringify) {
  const t = {};
  return n.filter((r) => {
    const i = e(r);
    return Object.prototype.hasOwnProperty.call(t, i) ? !1 : t[i] = !0;
  });
}
function ap(n) {
  const e = cp(n);
  return e.length === 1 ? e : e.filter((t, r) => !e.filter((i, o) => o !== r).some((i) => t.oldRange.from >= i.oldRange.from && t.oldRange.to <= i.oldRange.to && t.newRange.from >= i.newRange.from && t.newRange.to <= i.newRange.to));
}
function up(n) {
  const { mapping: e, steps: t } = n, r = [];
  return e.maps.forEach((i, o) => {
    const s = [];
    if (i.ranges.length)
      i.forEach((l, c) => {
        s.push({
          from: l,
          to: c
        });
      });
    else {
      const { from: l, to: c } = t[o];
      if (l === void 0 || c === void 0) return;
      s.push({
        from: l,
        to: c
      });
    }
    s.forEach(({ from: l, to: c }) => {
      const u = e.slice(o).map(l, -1), a = e.slice(o).map(c), d = e.invert().map(u, -1), f = e.invert().map(a);
      r.push({
        oldRange: {
          from: d,
          to: f
        },
        newRange: {
          from: u,
          to: a
        }
      });
    });
  }), ap(r);
}
function Di(n, e, t) {
  return Object.fromEntries(Object.entries(t).filter(([r]) => {
    const i = n.find((o) => o.type === e && o.name === r);
    return i ? i.attribute.keepOnSplit : !1;
  }));
}
function dp(n, e, t = {}) {
  const { empty: r, ranges: i } = n.selection, o = e ? Vn(e, n.schema) : null;
  if (r) return !!(n.storedMarks || n.selection.$from.marks()).filter((a) => o ? o.name === a.type.name : !0).find((a) => Yi(a.attrs, t, { strict: !1 }));
  let s = 0;
  const l = [];
  if (i.forEach(({ $from: a, $to: d }) => {
    const f = a.pos, h = d.pos;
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
  const c = l.filter((a) => o ? o.name === a.mark.type.name : !0).filter((a) => Yi(a.mark.attrs, t, { strict: !1 })).reduce((a, d) => a + d.to - d.from, 0), u = l.filter((a) => o ? a.mark.type !== o && a.mark.type.excludes(o) : !0).reduce((a, d) => a + d.to - d.from, 0);
  return (c > 0 ? c + u : c) >= s;
}
function ko(n, e) {
  const { nodeExtensions: t } = ha(e), r = t.find((o) => o.name === n);
  if (!r) return !1;
  const i = zo(oi(r, "group", {
    name: r.name,
    options: r.options,
    storage: r.storage
  }));
  return typeof i != "string" ? !1 : i.split(" ").includes("list");
}
function pa(n, { checkChildren: e = !0, ignoreWhitespace: t = !1 } = {}) {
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
      i !== !1 && (pa(o, {
        ignoreWhitespace: t,
        checkChildren: e
      }) || (i = !1));
    }), i;
  }
  return !1;
}
function fp(n, e, t) {
  const { selection: r } = e;
  let i = null;
  if (oa(r) && (i = r.$cursor), i) {
    var o;
    const l = (o = n.storedMarks) !== null && o !== void 0 ? o : i.marks();
    return i.parent.type.allowsMarkType(t) && (!!t.isInSet(l) || !l.some((c) => c.type.excludes(t)));
  }
  const { ranges: s } = r;
  return s.some(({ $from: l, $to: c }) => {
    let u = l.depth === 0 ? n.doc.inlineContent && n.doc.type.allowsMarkType(t) : !1;
    return n.doc.nodesBetween(l.pos, c.pos, (a, d, f) => {
      if (u) return !1;
      if (a.isInline) {
        const h = !f || f.type.allowsMarkType(t), m = !!t.isInSet(a.marks) || !a.marks.some((y) => y.type.excludes(t));
        u = h && m;
      }
      return !u;
    }), u;
  });
}
const hp = (n, e = {}) => ({ tr: t, state: r, dispatch: i }) => {
  const { selection: o } = t, { empty: s, ranges: l } = o, c = Vn(n, r.schema);
  if (i)
    if (s) {
      const u = np(r, c);
      t.addStoredMark(c.create({
        ...u,
        ...e
      }));
    } else l.forEach((u) => {
      const a = u.$from.pos, d = u.$to.pos;
      r.doc.nodesBetween(a, d, (f, h) => {
        const m = Math.max(h, a), y = Math.min(h + f.nodeSize, d);
        f.marks.find((v) => v.type === c) ? f.marks.forEach((v) => {
          c === v.type && t.addMark(m, y, c.create({
            ...v.attrs,
            ...e
          }));
        }) : t.addMark(m, y, c.create(e));
      });
    });
  return fp(r, t, c);
}, pp = (n, e) => ({ tr: t }) => (t.setMeta(n, e), !0), mp = (n, e = {}) => ({ state: t, dispatch: r, chain: i }) => {
  const o = Xt(n, t.schema);
  let s;
  return t.selection.$anchor.sameParent(t.selection.$head) && (s = t.selection.$anchor.parent.attrs), o.isTextblock ? i().command(({ commands: l }) => Zs(o, {
    ...s,
    ...e
  })(t) ? !0 : l.clearNodes()).command(({ state: l }) => Zs(o, {
    ...s,
    ...e
  })(l, r)).run() : (console.warn('[tiptap warn]: Currently "setNode()" only supports text block nodes.'), !1);
}, gp = (n) => ({ tr: e, dispatch: t }) => {
  if (t) {
    const { doc: r } = e, i = Zn(n, 0, r.content.size), o = Sr.create(r, i);
    e.setSelection(o);
  }
  return !0;
}, yp = (n, e) => ({ tr: t, state: r, dispatch: i }) => {
  const { selection: o } = r;
  let s, l;
  return typeof e == "number" ? (s = e, l = e) : e && "from" in e && "to" in e ? (s = e.from, l = e.to) : (s = o.from, l = o.to), i && t.doc.nodesBetween(s, l, (c, u) => {
    c.isText || t.setNodeMarkup(u, void 0, {
      ...c.attrs,
      dir: n
    });
  }), !0;
}, bp = (n) => ({ tr: e, dispatch: t }) => {
  if (t) {
    const { doc: r } = e, { from: i, to: o } = typeof n == "number" ? {
      from: n,
      to: n
    } : n, s = gn.atStart(r).from, l = gn.atEnd(r).to, c = Zn(i, s, l), u = Zn(o, s, l), a = gn.create(r, c, u);
    e.setSelection(a);
  }
  return !0;
}, vp = (n) => ({ state: e, dispatch: t }) => {
  const r = Xt(n, e.schema);
  return sh(r)(e, t);
};
function il(n, e) {
  const t = n.storedMarks || n.selection.$to.parentOffset && n.selection.$from.marks();
  if (t) {
    const r = t.filter((i) => e == null ? void 0 : e.includes(i.type.name));
    n.tr.ensureMarks(r);
  }
}
const xp = ({ keepMarks: n = !0 } = {}) => ({ tr: e, state: t, dispatch: r, editor: i }) => {
  const { selection: o, doc: s } = e, { $from: l, $to: c } = o, u = i.extensionManager.attributes, a = Di(u, l.node().type.name, l.node().attrs);
  if (o instanceof Sr && o.node.isBlock)
    return !l.parentOffset || !An(s, l.pos) ? !1 : (r && (n && il(t, i.extensionManager.splittableMarks), e.split(l.pos).scrollIntoView()), !0);
  if (!l.parent.isBlock) return !1;
  const d = c.parentOffset === c.parent.content.size, f = l.depth === 0 ? void 0 : ua(l.node(-1).contentMatchAt(l.indexAfter(-1)));
  let h = d && f ? [{
    type: f,
    attrs: a
  }] : void 0, m = An(e.doc, e.mapping.map(l.pos), 1, h);
  if (!h && !m && An(e.doc, e.mapping.map(l.pos), 1, f ? [{ type: f }] : void 0) && (m = !0, h = f ? [{
    type: f,
    attrs: a
  }] : void 0), r) {
    if (m && (o instanceof gn && e.deleteSelection(), e.split(e.mapping.map(l.pos), 1, h), f && !d && !l.parentOffset && l.parent.type !== f)) {
      const y = e.mapping.map(l.before()), v = e.doc.resolve(y);
      l.node(-1).canReplaceWith(v.index(), v.index() + 1, f) && e.setNodeMarkup(e.mapping.map(l.before()), f);
    }
    n && il(t, i.extensionManager.splittableMarks), e.scrollIntoView();
  }
  return m;
}, wp = (n, e = {}) => ({ tr: t, state: r, dispatch: i, editor: o }) => {
  const s = Xt(n, r.schema), { $from: l, $to: c } = r.selection, u = r.selection.node;
  if (u && u.isBlock || l.depth < 2 || !l.sameParent(c)) return !1;
  const a = l.node(-1);
  if (a.type !== s) return !1;
  const d = o.extensionManager.attributes;
  if (l.parent.content.size === 0 && l.node(-1).childCount === l.indexAfter(-1)) {
    if (l.depth === 2 || l.node(-3).type !== s || l.index(-2) !== l.node(-2).childCount - 1) return !1;
    if (i) {
      var f;
      let b = te.empty;
      const x = l.index(-1) ? 1 : l.index(-2) ? 2 : 3;
      for (let F = l.depth - x; F >= l.depth - 3; F -= 1) b = te.from(l.node(F).copy(b));
      const C = l.indexAfter(-1) < l.node(-2).childCount ? 1 : l.indexAfter(-2) < l.node(-3).childCount ? 2 : 3, k = {
        ...Di(d, l.node().type.name, l.node().attrs),
        ...e
      }, N = ((f = s.contentMatch.defaultType) === null || f === void 0 ? void 0 : f.createAndFill(k)) || void 0;
      b = b.append(te.from(s.createAndFill(null, N) || void 0));
      const T = l.before(l.depth - (x - 1));
      t.replace(T, l.after(-C), new ve(b, 4 - x, 0));
      let O = -1;
      t.doc.nodesBetween(T, t.doc.content.size, (F, w) => {
        if (O > -1) return !1;
        F.isTextblock && F.content.size === 0 && (O = w + 1);
      }), O > -1 && t.setSelection(gn.near(t.doc.resolve(O))), t.scrollIntoView();
    }
    return !0;
  }
  const h = c.pos === l.end() ? a.contentMatchAt(0).defaultType : null, m = {
    ...Di(d, a.type.name, a.attrs),
    ...e
  }, y = {
    ...Di(d, l.node().type.name, l.node().attrs),
    ...e
  };
  t.delete(l.pos, c.pos);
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
  if (!An(t.doc, l.pos, 2)) return !1;
  if (i) {
    const { selection: b, storedMarks: x } = r, { splittableMarks: C } = o.extensionManager, k = x || b.$to.parentOffset && b.$from.marks();
    if (t.split(l.pos, 2, v).scrollIntoView(), !k || !i) return !0;
    const N = k.filter((T) => C.includes(T.type.name));
    t.ensureMarks(N);
  }
  return !0;
};
function ol(n) {
  return !n || n === "1" ? null : n;
}
function ma(n, e) {
  return ol(n) === ol(e);
}
const So = (n, e) => {
  const t = fs((o) => o.type === e)(n.selection);
  if (!t) return !0;
  const r = n.doc.resolve(Math.max(0, t.pos - 1)).before(t.depth);
  if (r === void 0) return !0;
  const i = n.doc.nodeAt(r);
  return !(t.node.type === (i == null ? void 0 : i.type) && or(n.doc, t.pos)) || !ma(t.node.attrs.type, i == null ? void 0 : i.attrs.type) || n.join(t.pos), !0;
}, Co = (n, e) => {
  const t = fs((o) => o.type === e)(n.selection);
  if (!t) return !0;
  const r = n.doc.resolve(t.start).after(t.depth);
  if (r === void 0) return !0;
  const i = n.doc.nodeAt(r);
  return !(t.node.type === (i == null ? void 0 : i.type) && or(n.doc, r)) || !ma(t.node.attrs.type, i == null ? void 0 : i.attrs.type) || n.join(r), !0;
};
function kp(n) {
  const e = n.doc, t = e.firstChild;
  if (!t) return null;
  const r = e.resolve(1), i = e.resolve(t.nodeSize - 1);
  return gn.between(r, i);
}
const Sp = (n, e, t, r = {}) => ({ editor: i, tr: o, state: s, dispatch: l, chain: c, commands: u, can: a }) => {
  const { extensions: d, splittableMarks: f } = i.extensionManager, h = Xt(n, s.schema), m = Xt(e, s.schema), { selection: y, storedMarks: v } = s, { $from: b, $to: x } = y, C = b.blockRange(x), k = v || y.$to.parentOffset && y.$from.marks();
  if (!C) return !1;
  const N = fs((W) => ko(W.type.name, d))(y), T = y.from === 0 && y.to === s.doc.content.size, O = s.doc.content.content, F = O.length === 1 ? O[0] : null, w = T && F && ko(F.type.name, d) ? {
    node: F,
    pos: 0
  } : null, R = N ?? w, L = !!N && C.depth >= 1 && C.depth - N.depth <= 1, P = !!w;
  if ((L || P) && R) {
    if (R.node.type === h)
      return T && P ? c().command(({ tr: W, dispatch: V }) => {
        const ae = kp(W);
        return ae ? (W.setSelection(ae), V && V(W), !0) : !1;
      }).liftListItem(m).run() : u.liftListItem(m);
    if (ko(R.node.type.name, d) && h.validContent(R.node.content)) return c().command(() => (o.setNodeMarkup(R.pos, h), !0)).command(() => So(o, h)).command(() => Co(o, h)).run();
  }
  return !t || !k || !l ? c().command(() => a().wrapInList(h, r) ? !0 : u.clearNodes()).wrapInList(h, r).command(() => So(o, h)).command(() => Co(o, h)).run() : c().command(() => {
    const W = a().wrapInList(h, r), V = k.filter((ae) => f.includes(ae.type.name));
    return o.ensureMarks(V), W ? !0 : u.clearNodes();
  }).wrapInList(h, r).command(() => So(o, h)).command(() => Co(o, h)).run();
}, Cp = (n, e = {}, t = {}) => ({ state: r, commands: i }) => {
  const { extendEmptyMarkRange: o = !1 } = t, s = Vn(n, r.schema);
  return dp(r, s, e) ? i.unsetMark(s, { extendEmptyMarkRange: o }) : i.setMark(s, e);
}, Np = (n, e, t = {}) => ({ state: r, commands: i }) => {
  const o = Xt(n, r.schema), s = Xt(e, r.schema), l = ds(r, o, t);
  let c;
  return r.selection.$anchor.sameParent(r.selection.$head) && (c = r.selection.$anchor.parent.attrs), l ? i.setNode(s, c) : i.setNode(o, {
    ...c,
    ...t
  });
}, Tp = (n, e = {}) => ({ state: t, commands: r }) => {
  const i = Xt(n, t.schema);
  return ds(t, i, e) ? r.lift(i) : r.wrapIn(i, e);
}, Ep = () => ({ state: n, dispatch: e }) => {
  const t = n.plugins;
  for (let r = 0; r < t.length; r += 1) {
    const i = t[r];
    let o;
    if (i.spec.isInputRules && (o = i.getState(n))) {
      if (e) {
        const s = n.tr, l = o.transform;
        for (let c = l.steps.length - 1; c >= 0; c -= 1) s.step(l.steps[c].invert(l.docs[c]));
        if (o.text) {
          const c = s.doc.resolve(o.from).marks();
          s.replaceWith(o.from, o.to, n.schema.text(o.text, c));
        } else s.delete(o.from, o.to);
      }
      return !0;
    }
  }
  return !1;
}, Mp = (n = {}) => ({ tr: e, dispatch: t, editor: r }) => {
  const { ignoreClearable: i = !1 } = n, { selection: o } = e, { empty: s, ranges: l } = o;
  if (s) return !0;
  const { nonClearableMarks: c } = r.extensionManager;
  if (t) {
    const u = Object.values(r.schema.marks).filter((a) => i || !c.includes(a.name));
    l.forEach((a) => {
      for (const d of u) e.removeMark(a.$from.pos, a.$to.pos, d);
    });
  }
  return !0;
}, Ap = (n, e = {}) => ({ tr: t, state: r, dispatch: i }) => {
  const { extendEmptyMarkRange: o = !1 } = e, { selection: s } = t, l = Vn(n, r.schema), { $from: c, empty: u, ranges: a } = s;
  if (!i) return !0;
  if (u && o) {
    var d;
    let { from: f, to: h } = s;
    const m = ia(c, l, (d = c.marks().find((y) => y.type === l)) === null || d === void 0 ? void 0 : d.attrs);
    m && (f = m.from, h = m.to), t.removeMark(f, h, l);
  } else a.forEach((f) => {
    t.removeMark(f.$from.pos, f.$to.pos, l);
  });
  return t.removeStoredMark(l), !0;
}, Ip = (n) => ({ tr: e, state: t, dispatch: r }) => {
  const { selection: i } = t;
  let o, s;
  return typeof n == "number" ? (o = n, s = n) : n && "from" in n && "to" in n ? (o = n.from, s = n.to) : (o = i.from, s = i.to), r && e.doc.nodesBetween(o, s, (l, c) => {
    if (l.isText) return;
    const u = { ...l.attrs };
    delete u.dir, e.setNodeMarkup(c, void 0, u);
  }), !0;
}, Rp = (n, e = {}) => ({ tr: t, state: r, dispatch: i }) => {
  let o = null, s = null;
  const l = fa(typeof n == "string" ? n : n.name, r.schema);
  if (!l) return !1;
  l === "node" && (o = Xt(n, r.schema)), l === "mark" && (s = Vn(n, r.schema));
  let c = !1;
  return t.selection.ranges.forEach((u) => {
    const a = u.$from.pos, d = u.$to.pos;
    let f, h, m, y;
    t.selection.empty ? r.doc.nodesBetween(a, d, (v, b) => {
      o && o === v.type && (c = !0, m = Math.max(b, a), y = Math.min(b + v.nodeSize, d), f = b, h = v);
    }) : r.doc.nodesBetween(a, d, (v, b) => {
      b < a && o && o === v.type && (c = !0, m = Math.max(b, a), y = Math.min(b + v.nodeSize, d), f = b, h = v), b >= a && b <= d && (o && o === v.type && (c = !0, i && t.setNodeMarkup(b, void 0, {
        ...v.attrs,
        ...e
      })), s && v.marks.length && v.marks.forEach((x) => {
        if (s === x.type && (c = !0, i)) {
          const C = Math.max(b, a), k = Math.min(b + v.nodeSize, d);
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
  }), c;
}, Dp = new kn("__tiptap_decorations__"), $p = (n) => ({ tr: e, dispatch: t }) => (t && e.setMeta(Dp, {
  type: "force",
  name: n
}), !0), Lp = (n, e = {}) => ({ state: t, dispatch: r }) => {
  const i = Xt(n, t.schema);
  return Zf(i, e)(t, r);
}, Pp = (n, e = {}) => ({ state: t, dispatch: r }) => {
  const i = Xt(n, t.schema);
  return eh(i, e)(t, r);
};
var zp = /* @__PURE__ */ Vd({
  blur: () => ch,
  clearContent: () => ah,
  clearNodes: () => uh,
  command: () => dh,
  createParagraphNear: () => fh,
  cut: () => hh,
  deleteCurrentNode: () => ph,
  deleteNode: () => mh,
  deleteRange: () => gh,
  deleteSelection: () => vh,
  enter: () => xh,
  exitCode: () => wh,
  extendMarkRange: () => Sh,
  first: () => Ch,
  focus: () => Eh,
  forEach: () => Mh,
  insertContent: () => Ah,
  insertContentAt: () => Ih,
  insertDefaultBlock: () => Rh,
  joinBackward: () => Lh,
  joinDown: () => $h,
  joinForward: () => Ph,
  joinItemBackward: () => zh,
  joinItemForward: () => Oh,
  joinTextblockBackward: () => Fh,
  joinTextblockForward: () => Bh,
  joinUp: () => Dh,
  keyboardShortcut: () => Kh,
  lift: () => _h,
  liftEmptyBlock: () => jh,
  liftListItem: () => Wh,
  newlineInCode: () => qh,
  resetAttributes: () => Vh,
  scrollIntoView: () => Yh,
  selectAll: () => Jh,
  selectNodeBackward: () => Uh,
  selectNodeForward: () => Gh,
  selectParentNode: () => Xh,
  selectTextblockEnd: () => Qh,
  selectTextblockStart: () => Zh,
  setContent: () => tp,
  setMark: () => hp,
  setMeta: () => pp,
  setNode: () => mp,
  setNodeSelection: () => gp,
  setTextDirection: () => yp,
  setTextSelection: () => bp,
  sinkListItem: () => vp,
  splitBlock: () => xp,
  splitListItem: () => wp,
  toggleList: () => Sp,
  toggleMark: () => Cp,
  toggleNode: () => Np,
  toggleWrap: () => Tp,
  undoInputRule: () => Ep,
  unsetAllMarks: () => Mp,
  unsetMark: () => Ap,
  unsetTextDirection: () => Ip,
  updateAttributes: () => Rp,
  updateDecorations: () => $p,
  wrapIn: () => Lp,
  wrapInList: () => Pp
});
typeof process < "u" && process.env.NODE_ENV;
function Op(n) {
  return Object.prototype.toString.call(n).slice(8, -1);
}
function Mi(n) {
  return Op(n) !== "Object" ? !1 : n.constructor === Object && Object.getPrototypeOf(n) === Object.prototype;
}
function ga(n, e) {
  const t = { ...n };
  return Mi(n) && Mi(e) && Object.keys(e).forEach((r) => {
    Mi(e[r]) && Mi(n[r]) ? t[r] = ga(n[r], e[r]) : t[r] = e[r];
  }), t;
}
var ya = class {
  constructor(n = {}) {
    this.type = "extendable", this.parent = null, this.child = null, this.name = "", this.config = { name: this.name }, this.config = {
      ...this.config,
      ...n
    }, this.name = this.config.name;
  }
  get options() {
    return { ...zo(oi(this, "addOptions", { name: this.name })) };
  }
  get storage() {
    return { ...zo(oi(this, "addStorage", {
      name: this.name,
      options: this.options
    })) };
  }
  configure(n = {}) {
    const e = this.extend({
      ...this.config,
      addOptions: () => ga(this.options, n)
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
}, Fp = class ba extends ya {
  constructor(...e) {
    super(...e), this.type = "mark";
  }
  /**
  * Create a new Mark instance
  * @param config - Mark configuration object or a function that returns a configuration object
  */
  static create(e = {}) {
    const t = typeof e == "function" ? e() : e;
    return new ba(t);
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
}, bn = class va extends ya {
  constructor(...e) {
    super(...e), this.type = "extension";
  }
  /**
  * Create a new Extension instance
  * @param config - Extension configuration object or a function that returns a configuration object
  */
  static create(e = {}) {
    const t = typeof e == "function" ? e() : e;
    return new va(t);
  }
  configure(e) {
    return super.configure(e);
  }
  extend(e) {
    const t = typeof e == "function" ? e() : e;
    return super.extend(t);
  }
};
bn.create({
  name: "clipboardTextSerializer",
  addOptions() {
    return { blockSeparator: void 0 };
  },
  addProseMirrorPlugins() {
    return [new Rn({
      key: new kn("clipboardTextSerializer"),
      props: { clipboardTextSerializer: () => {
        const { editor: n } = this, { state: e, schema: t } = n, { doc: r, selection: i } = e, o = lp(t), { blockSeparator: s } = this.options, l = {
          ...s !== void 0 ? { blockSeparator: s } : {},
          textSerializers: o
        };
        return [...i.ranges].sort((c, u) => c.$from.pos - u.$from.pos).map(({ $from: c, $to: u }) => sp(r, {
          from: c.pos,
          to: u.pos
        }, l)).join(s ?? `

`);
      } }
    })];
  }
});
bn.create({
  name: "commands",
  addCommands() {
    return { ...zp };
  }
});
bn.create({
  name: "delete",
  onUpdate({ transaction: n, appendedTransactions: e }) {
    var t, r;
    const i = () => {
      var o, s, l;
      if ((o = (s = this.editor.options.coreExtensionOptions) === null || s === void 0 || (s = s.delete) === null || s === void 0 || (l = s.filterTransaction) === null || l === void 0 ? void 0 : l.call(s, n)) !== null && o !== void 0 ? o : n.getMeta("y-sync$")) return;
      const c = rp(n.before, [n, ...e]);
      up(c).forEach((a) => {
        c.mapping.mapResult(a.oldRange.from).deletedAfter && c.mapping.mapResult(a.oldRange.to).deletedBefore && c.before.nodesBetween(a.oldRange.from, a.oldRange.to, (d, f) => {
          const h = f + d.nodeSize - 2, m = a.oldRange.from <= f && h <= a.oldRange.to;
          this.editor.emit("delete", {
            type: "node",
            node: d,
            from: f,
            to: h,
            newFrom: c.mapping.map(f),
            newTo: c.mapping.map(h),
            deletedRange: a.oldRange,
            newRange: a.newRange,
            partial: !m,
            editor: this.editor,
            transaction: n,
            combinedTransform: c
          });
        });
      });
      const u = c.mapping;
      c.steps.forEach((a, d) => {
        if (a instanceof vn) {
          var f, h;
          const m = u.slice(d).map(a.from, -1), y = u.slice(d).map(a.to), v = u.invert().map(m, -1), b = u.invert().map(y), x = m > 0 ? (f = c.doc.nodeAt(m - 1)) === null || f === void 0 ? void 0 : f.marks.some((k) => k.eq(a.mark)) : !1, C = (h = c.doc.nodeAt(y)) === null || h === void 0 ? void 0 : h.marks.some((k) => k.eq(a.mark));
          this.editor.emit("delete", {
            type: "mark",
            mark: a.mark,
            from: a.from,
            to: a.to,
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
            combinedTransform: c
          });
        }
      });
    };
    !((t = (r = this.editor.options.coreExtensionOptions) === null || r === void 0 || (r = r.delete) === null || r === void 0 ? void 0 : r.async) !== null && t !== void 0) || t ? setTimeout(i, 0) : i();
  }
});
bn.create({
  name: "drop",
  addProseMirrorPlugins() {
    return [new Rn({
      key: new kn("tiptapDrop"),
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
bn.create({
  name: "editable",
  addProseMirrorPlugins() {
    return [new Rn({
      key: new kn("editable"),
      props: { editable: () => this.editor.options.editable }
    })];
  }
});
const Bp = new kn("focusEvents");
bn.create({
  name: "focusEvents",
  addProseMirrorPlugins() {
    const { editor: n } = this;
    return [new Rn({
      key: Bp,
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
bn.create({
  name: "keymap",
  addKeyboardShortcuts() {
    const n = () => this.editor.commands.first(({ commands: s }) => [
      () => s.undoInputRule(),
      () => s.command(({ tr: l }) => {
        const { selection: c, doc: u } = l, { empty: a, $anchor: d } = c, { pos: f, parent: h } = d, m = d.parent.isTextblock && f > 0 ? l.doc.resolve(f - 1) : d, y = m.parent.type.spec.isolating, v = d.pos - d.parentOffset, b = y && m.parent.childCount === 1 ? v === d.pos : br.atStart(u).from === f;
        return !a || !h.type.isTextblock || h.textContent.length || !b || b && d.parent.type.name === "paragraph" ? !1 : s.clearNodes();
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
    return Ji() || da() ? o : i;
  },
  addProseMirrorPlugins() {
    return [new Rn({
      key: new kn("clearDocument"),
      appendTransaction: (n, e, t) => {
        if (n.some((h) => h.getMeta("composition"))) return;
        const r = n.some((h) => h.docChanged) && !e.doc.eq(t.doc), i = n.some((h) => h.getMeta("preventClearDocument"));
        if (!r || i) return;
        const { empty: o, from: s, to: l } = e.selection, c = br.atStart(e.doc).from, u = br.atEnd(e.doc).to;
        if (o || !(s === c && l === u) || !pa(t.doc)) return;
        const a = t.tr, d = ta({
          state: t,
          transaction: a
        }), { commands: f } = new lh({
          editor: this.editor,
          state: d
        });
        if (f.clearNodes(), !!a.steps.length)
          return a;
      }
    })];
  }
});
bn.create({
  name: "paste",
  addProseMirrorPlugins() {
    return [new Rn({
      key: new kn("tiptapPaste"),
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
bn.create({
  name: "tabindex",
  addOptions() {
    return { value: void 0 };
  },
  addProseMirrorPlugins() {
    return [new Rn({
      key: new kn("tabindex"),
      props: { attributes: () => {
        var n;
        return !this.editor.isEditable && this.options.value === void 0 ? {} : { tabindex: (n = this.options.value) !== null && n !== void 0 ? n : "0" };
      } }
    })];
  }
});
bn.create({
  name: "textDirection",
  addOptions() {
    return { direction: void 0 };
  },
  addGlobalAttributes() {
    if (!this.options.direction) return [];
    const { nodeExtensions: n } = ha(this.extensions);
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
    return [new Rn({
      key: new kn("textDirection"),
      props: { attributes: () => {
        const n = this.options.direction;
        return n ? { dir: n } : {};
      } }
    })];
  }
});
const Hp = /* @__PURE__ */ new Set(["b", "strong", "i", "em", "u", "s", "strike", "br", "div", "p", "span", "a"]), Kp = /* @__PURE__ */ new Set([
  "font-family",
  "font-size",
  "font-weight",
  "font-style",
  "text-decoration",
  "text-align",
  "color"
]), _p = /^(https?:\/\/|mailto:)/i;
function jp(n) {
  if (!n) return "";
  const e = [];
  for (const t of n.split(";")) {
    const r = t.indexOf(":");
    if (r < 0) continue;
    const i = t.slice(0, r).trim().toLowerCase(), o = t.slice(r + 1).trim();
    Kp.has(i) && o && e.push(`${i}: ${o}`);
  }
  return e.join("; ");
}
function Oo(n) {
  if (n.nodeType === Node.TEXT_NODE) return n;
  if (n.nodeType !== Node.ELEMENT_NODE) return document.createTextNode("");
  const e = n, t = e.tagName.toLowerCase(), r = () => {
    const l = document.createDocumentFragment();
    for (const c of Array.from(e.childNodes)) l.appendChild(Oo(c));
    return l;
  };
  if (!Hp.has(t)) return r();
  if (t === "a") {
    const l = e.getAttribute("href") || "";
    if (!_p.test(l)) return r();
  }
  const i = document.createElement(t), o = e.getAttribute("style"), s = jp(o || "");
  if (s && i.setAttribute("style", s), t === "span") {
    const l = e.getAttribute("data-text-style");
    l && i.setAttribute("data-text-style", l);
  }
  if (t === "a") {
    i.setAttribute("href", e.getAttribute("href"));
    const l = e.getAttribute("target"), c = e.getAttribute("rel");
    l && i.setAttribute("target", l), c && i.setAttribute("rel", c);
  }
  for (const l of Array.from(e.childNodes)) i.appendChild(Oo(l));
  return i;
}
function xa(n) {
  return n.replace(/&nbsp;/g, " ").replace(/\u00A0/g, " ");
}
function Wp(n) {
  const e = xa(n);
  if (!e || !e.includes("<")) return e;
  const t = document.createElement("template");
  t.innerHTML = e;
  const r = document.createDocumentFragment();
  for (const s of Array.from(t.content.childNodes)) r.appendChild(Oo(s));
  const i = document.createElement("div");
  return i.appendChild(r), i.innerHTML.replace(/<strong(\s|>)/gi, "<b$1").replace(/<\/strong>/gi, "</b>").replace(/<em(\s|>)/gi, "<i$1").replace(/<\/em>/gi, "</i>").replace(/<p([^>]*)><\/p>/gi, "<p$1><br></p>");
}
function Vg(n) {
  const e = xa(n);
  if (!e || !e.includes("<")) return e;
  const t = document.createElement("template");
  return t.innerHTML = e, (t.content.textContent || "").replace(/\u00A0/g, " ").replace(/[ \t]+\n/g, `
`).replace(/\n{3,}/g, `

`).trim();
}
function Yg(n) {
  return n.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
function qp(n) {
  return n.replace(/<span data-type="token"[^>]*>\{\{([^{}]+)\}\}<\/span>/g, "{{$1}}");
}
function sl(n) {
  return n.replace(/\{\{([^{}]+)\}\}/g, (e, t) => `<span data-type="token" data-field="${t}">{{${t}}}</span>`);
}
const Vp = { text: "#52525b" }, Yp = ({ node: n, selected: e, extension: t, editor: r, view: i, getPos: o }) => {
  var f;
  const s = n.attrs.field ?? "", l = t.options, c = ((f = l.resolve) == null ? void 0 : f.call(l, s)) ?? null, u = (c == null ? void 0 : c.color) ?? Vp, a = (c == null ? void 0 : c.label) ?? `{{${s}}}`, d = c == null ? void 0 : c.nested;
  return /* @__PURE__ */ p(
    tu,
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
        v && Sr.isSelectable(v) && i.dispatch(i.state.tr.setSelection(new Sr(y))), (b = l.onTokenClick) == null || b.call(l, s, h.currentTarget.getBoundingClientRect(), m);
      },
      children: d ? /* @__PURE__ */ p("span", { className: "rt-token-nested", children: a }) : a
    }
  );
}, Jp = mu.extend({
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
    return eu(Yp);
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
    return ["span", Za({ "data-type": "token" }, e), `{{${n.attrs.field ?? ""}}}`];
  },
  renderText({ node: n }) {
    return `{{${n.attrs.field ?? ""}}}`;
  }
}), Up = 240, Gp = 280, Xp = ({ props: n, onApi: e }) => {
  const t = no(), r = S(e);
  r.current = e, le(() => {
    r.current(t);
  }, [t]);
  const i = S(null);
  le(() => {
    var s;
    t.pointerDriven || In((s = i.current) == null ? void 0 : s.querySelector(".ui-item-highlighted"));
  }, [t.highlightedIndex, t.pointerDriven]), le(() => {
    n.items.length > 0 && t.highlightedIndex === -1 && t.setHighlighted(0, "keyboard");
  }, [n.items.length, t.highlightedIndex, t]);
  const o = ai();
  return /* @__PURE__ */ p(ui.Provider, { value: t, children: /* @__PURE__ */ p(
    "div",
    {
      role: "listbox",
      "data-token-popup": !0,
      className: "ui-menu rounded-lg shadow-xl p-1 flex flex-col min-w-[220px] overflow-y-auto",
      style: { width: Gp, maxHeight: Up },
      onMouseDown: (s) => s.preventDefault(),
      children: /* @__PURE__ */ p("div", { ref: i, children: n.items.map((s) => /* @__PURE__ */ p(
        Qp,
        {
          item: s,
          d: o,
          command: () => n.command({ field: s.key })
        },
        s.key
      )) })
    }
  ) });
}, Qp = ({ item: n, d: e, command: t }) => {
  const { myIndex: r, highlighted: i, setPointer: o } = rc({
    label: () => n.label,
    activate: t
  }), s = ut(), l = { padding: `${q(8, 12, s)}px ${q(12, 16, s)}px`, fontSize: q(12, 14, s) };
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
}, ll = () => {
  let n = null;
  const e = (r) => {
    n && (n.props = r, n.holder.style.display = r.items.length > 0 ? "" : "none", n.root.render(
      /* @__PURE__ */ p(Xp, { props: r, onApi: (i) => {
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
        var a, d;
        if (!n) return;
        const c = (d = (a = n.props) == null ? void 0 : a.clientRect) == null ? void 0 : d.call(a), u = c && !s.endsWith("-end") ? c.width : 0;
        n.holder.style.position = l, n.holder.style.left = `${i + u}px`, n.holder.style.top = `${o}px`;
      }
    }));
  };
  return {
    onStart(r) {
      const i = document.createElement("div");
      i.style.zIndex = "10002";
      const o = gu(i);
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
        const c = s.highlightedIndex, u = l === "ArrowDown" ? 1 : -1;
        return s.setHighlighted((c + u + i.length) % i.length, "keyboard"), !0;
      }
      if (l === "Enter" || l === "Tab") {
        if (l === "Enter" && fn(r)) return !1;
        r.preventDefault();
        const c = s.highlightedIndex, u = c >= 0 ? c : 0, a = s.items[u];
        return a ? a.activate() : i[u] && o({ field: i[u].key }), !0;
      }
      return !1;
    },
    onExit() {
      var r;
      n && ((r = n.unmount) == null || r.call(n), n.root.unmount(), n.holder.remove(), n = null);
    }
  };
}, Zp = Fp.create({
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
}), $i = new kn("retainedSelectionHighlight"), em = bn.create({
  name: "retainedSelectionHighlight",
  addProseMirrorPlugins() {
    return [
      new Rn({
        key: $i,
        state: {
          init: () => ({ held: !1, decorations: yi.empty }),
          apply(n, e) {
            const t = n.getMeta($i), r = t ? t.held : e.held;
            if (!r) return { held: !1, decorations: yi.empty };
            const { from: i, to: o, empty: s } = n.selection;
            return {
              held: r,
              decorations: s ? yi.empty : yi.create(n.doc, [ou.inline(i, o, { class: "rt-retained-selection" })])
            };
          }
        },
        props: {
          decorations(n) {
            var e;
            return (e = $i.getState(n)) == null ? void 0 : e.decorations;
          }
        }
      })
    ];
  }
}), Jg = {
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
function wa(n, e) {
  const t = n.state.doc.resolve(e).nodeBefore;
  return t && t.type.name === "token" ? t.attrs.field ?? "" : null;
}
function tm(n) {
  const e = n.state.selection.$from, t = e.nodeBefore;
  if (!(t != null && t.isText)) return null;
  const r = t.text || "", i = r.lastIndexOf(".");
  if (i < 0) return null;
  const o = e.pos - r.length + i, s = wa(n, o);
  return s == null ? null : { chipKey: s, dotPos: o };
}
const nm = dt.forwardRef(({
  value: n,
  onChange: e,
  placeholder: t,
  disabled: r,
  className: i,
  label: o,
  labelledBy: s,
  onStateChange: l,
  resolveToken: c,
  suggestionItems: u,
  attributeItems: a,
  onTokenClick: d,
  onSelectionChange: f
}, h) => {
  const m = Qt(), y = (m == null ? void 0 : m.mode) ?? "dark", v = (m == null ? void 0 : m.accent) ?? "zinc", b = S(c);
  b.current = c;
  const x = S(u);
  x.current = u;
  const C = S(a);
  C.current = a;
  const k = S(d);
  k.current = d;
  const N = S(f);
  N.current = f;
  const T = S(null), O = S(null), F = S(e);
  F.current = e;
  const w = S(r);
  w.current = r;
  const R = S(l);
  R.current = l;
  const L = S(null), P = (B) => {
    var H;
    const K = B.getAttributes("textStyle"), me = B.getAttributes("reportTextStyle"), { from: A, to: ee, empty: ke } = B.state.selection;
    let ge = !1, Ee = !1, Oe = !1;
    if (!ke) {
      const re = /* @__PURE__ */ new Set(), Q = /* @__PURE__ */ new Set(), xe = /* @__PURE__ */ new Set();
      B.state.doc.nodesBetween(A, ee, (Se) => {
        if (!Se.isText) return;
        const Ie = Se.marks.find((gt) => gt.type.name === "textStyle");
        re.add((Ie == null ? void 0 : Ie.attrs.fontFamily) || ""), Q.add((Ie == null ? void 0 : Ie.attrs.fontSize) || "");
        const Ae = Se.marks.find((gt) => gt.type.name === "reportTextStyle");
        xe.add((Ae == null ? void 0 : Ae.attrs.styleId) || "");
      }), ge = re.size > 1, Ee = Q.size > 1, Oe = xe.size > 1;
    }
    const Le = {
      bold: B.isActive("bold"),
      italic: B.isActive("italic"),
      underline: B.isActive("underline"),
      strike: B.isActive("strike"),
      link: B.isActive("link"),
      color: K.color || "",
      fontFamily: K.fontFamily || "",
      fontSize: K.fontSize || "",
      textStyle: me.styleId || "",
      hasSelection: !ke,
      fontFamilyMixed: ge,
      fontSizeMixed: Ee,
      textStyleMixed: Oe
    }, Ce = L.current;
    Ce && Ce.bold === Le.bold && Ce.italic === Le.italic && Ce.underline === Le.underline && Ce.strike === Le.strike && Ce.link === Le.link && Ce.color === Le.color && Ce.fontFamily === Le.fontFamily && Ce.fontSize === Le.fontSize && Ce.textStyle === Le.textStyle && Ce.hasSelection === Le.hasSelection && Ce.fontFamilyMixed === Le.fontFamilyMixed && Ce.fontSizeMixed === Le.fontSizeMixed && Ce.textStyleMixed === Le.textStyleMixed || (L.current = Le, (H = R.current) == null || H.call(R, Le));
  }, W = (B) => {
    var ke;
    const K = B.state.selection;
    let me = null;
    K instanceof Sr && K.node.type.name === "token" ? (me = { key: K.node.attrs.field ?? "", pos: K.from }, T.current = K.from) : T.current != null && (T.current = B.state.tr.mapping.map(T.current));
    const A = O.current, ee = A && me && A.key === me.key && A.pos === me.pos;
    !A && !me || ee || (O.current = me, (ke = N.current) == null || ke.call(N, me));
  }, V = (B) => {
    const K = Wp(qp(B));
    return /^(<p[^>]*>(?:<br\s*\/?>)?<\/p>)+$/.test(K) ? "" : K;
  }, ae = dt.useMemo(() => {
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
      render: ll
    }, K = Jp.configure({
      resolve: b.current ?? null,
      suggestion: B,
      onTokenClick: (A, ee, ke) => {
        var ge;
        T.current = ke, (ge = k.current) == null || ge.call(k, A, ee, ke);
      }
    }), me = bn.create({
      name: "tokenAttributeSuggestion",
      addProseMirrorPlugins() {
        return [
          pu({
            pluginKey: new kn("tokenAttributeSuggestion"),
            editor: this.editor,
            char: ".",
            // The gate is `shouldShow` (a chip must sit immediately before the
            // dot), not the prefix rule — the prefix here is an atom, not text.
            allowedPrefixes: null,
            decorationClass: "suggestion-attr",
            shouldShow: ({ editor: A, range: ee }) => wa(A, ee.from) != null,
            items: ({ editor: A, query: ee }) => {
              var ge;
              const ke = tm(A);
              return ke ? ((ge = C.current) == null ? void 0 : ge.call(C, ke.chipKey, ee)) ?? [] : [];
            },
            command: ({ editor: A, range: ee, props: ke }) => {
              A.chain().focus().insertContentAt(ee, { type: "token", attrs: { field: ke.field } }).run();
            },
            render: ll
          })
        ];
      }
    });
    return [K, me];
  }, []), ce = dt.useMemo(() => {
    if (!(!o && !s))
      return {
        role: "textbox",
        "aria-multiline": "true",
        ...s ? { "aria-labelledby": s } : { "aria-label": o ?? "" }
      };
  }, [o, s]), ie = dt.useMemo(
    () => ce ? { attributes: ce } : void 0,
    [ce]
  ), _ = nu({
    immediatelyRender: !1,
    /* TipTap owns the editable node; `editorProps.attributes` is its supported
       hook for ARIA. An unnamed rich-text region is announced as a bare
       "textbox" — consumers pass the block's name ("Notes", "Call sheet
       prose"). */
    ...ie ? { editorProps: ie } : {},
    extensions: [
      su,
      lu.configure({ placeholder: t }),
      cu,
      au,
      uu,
      Zp,
      em,
      du,
      hu,
      // Links: typed/pasted URLs auto-link; anchors open in a new tab and are
      // inert while editing (openOnClick false). Stored HTML keeps the <a>
      // (sanitizer whitelists it) so print/PDF anchors stay clickable.
      fu.configure({
        openOnClick: !1,
        autolink: !0,
        linkOnPaste: !0,
        HTMLAttributes: { target: "_blank", rel: "noreferrer" }
      }),
      ...ae
    ],
    content: sl(n || ""),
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
    V(_.getHTML()) !== n && (L.current = null, _.commands.setContent(sl(n || ""), { emitUpdate: !1 }), P(_));
  }, [n, _]), le(() => {
    _ && _.setEditable(!r);
  }, [r, _]), le(() => {
    _ && (L.current = null, P(_), W(_));
  }, [_]), kl(h, () => ({
    exec: (B, K, me) => {
      if (!_ || w.current) return;
      const A = _.chain(), ee = (me == null ? void 0 : me.focus) === !1 ? A : A.focus();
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
      const K = T.current;
      K != null && _.commands.command(({ tr: me }) => {
        const A = me.doc.nodeAt(K);
        if (!A || A.type.name !== "token") return !1;
        me.setNodeMarkup(K, void 0, { field: B });
        const ee = me.doc.resolve(K);
        return ee.nodeAfter && ee.nodeAfter.type.name === "token" && me.setSelection(new Sr(ee)), !0;
      });
    },
    holdSelectionHighlight: (B) => {
      !_ || _.isDestroyed || _.view.dispatch(_.state.tr.setMeta($i, { held: B }));
    }
  }), [_]), /* @__PURE__ */ p("div", { "data-mode": y, "data-accent": v, className: "contents", children: /* @__PURE__ */ p(ru, { editor: _, className: `richtext-editor ${i || ""}` }) });
});
nm.displayName = "RichTextEditor";
const rm = ["Helvetica", "Arial", "Times New Roman", "Georgia", "Courier New"], im = ["#b91c1c", "#b45309", "#15803d", "#1d4ed8", "#7c3aed", "#6b7280"], cl = ({ className: n = "w-3 h-3" }) => /* @__PURE__ */ p("span", { className: `${n} rounded-full border border-[color:var(--ui-input-border)] relative inline-flex items-center justify-center shrink-0`, children: /* @__PURE__ */ p("span", { className: "absolute left-0 right-0 top-1/2 h-px bg-[var(--ui-text-muted)] -rotate-45" }) }), om = ({ value: n, disabled: e, onChange: t, mixed: r }) => {
  const [i, o] = ne(!1), s = Qt();
  s == null || s.mode;
  const l = to(s);
  return /* @__PURE__ */ p(
    di,
    {
      open: i,
      onOpenChange: o,
      theme: l,
      width: "w-44",
      trigger: /* @__PURE__ */ I("button", { type: "button", disabled: e, className: `${jd} w-28 justify-between`, children: [
        r ? /* @__PURE__ */ p("span", { className: "truncate italic text-[color:var(--ui-text-faint)]", children: "Mixed" }) : /* @__PURE__ */ p("span", { className: "truncate", style: { fontFamily: n || "Helvetica" }, children: n || "Helvetica" }),
        /* @__PURE__ */ p(xn, { className: "w-3 h-3 text-[color:var(--ui-text-faint)] shrink-0" })
      ] }),
      children: rm.map((c) => /* @__PURE__ */ p(mr, { onClick: () => {
        t(c), o(!1);
      }, icon: !r && c === n ? /* @__PURE__ */ p(Dr, { className: "w-3.5 h-3.5" }) : void 0, children: /* @__PURE__ */ p("span", { style: { fontFamily: c }, children: c }) }, c))
    }
  );
}, sm = ({ editorRef: n, disabled: e, active: t }) => {
  const [r, i] = ne(!1), o = ro(), s = Qt(), l = (s == null ? void 0 : s.mode) ?? "dark", c = to(s), [u, a] = ne(""), d = () => {
    var h;
    const f = u.trim();
    f && ((h = n.current) == null || h.exec("link", f), i(!1));
  };
  return /* @__PURE__ */ p(
    di,
    {
      open: r,
      onOpenChange: i,
      theme: c,
      width: "w-64",
      trigger: /* @__PURE__ */ p(
        At,
        {
          theme: l,
          active: t,
          disabled: e,
          onMouseDown: (f) => f.preventDefault(),
          style: { ...o.toggle, padding: 0 },
          className: "justify-center",
          title: "Link",
          "aria-label": "Link",
          children: /* @__PURE__ */ p(Ha, { className: "w-3 h-3" })
        }
      ),
      children: /* @__PURE__ */ I("div", { className: "p-2 flex flex-col gap-2", children: [
        /* @__PURE__ */ p(
          "input",
          {
            value: u,
            onChange: (f) => a(f.target.value),
            placeholder: "https://…",
            autoFocus: !0,
            onKeyDown: (f) => {
              if (f.key === "Enter") {
                if (f.preventDefault(), fn(f)) return;
                d();
              }
            },
            style: o.input,
            className: Kd + " w-full"
          }
        ),
        /* @__PURE__ */ I("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ p(At, { theme: l, onClick: d, style: o.control, disabled: !u.trim(), children: "Apply" }),
          /* @__PURE__ */ p(
            At,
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
}, Ug = ({ editorRef: n, disabled: e, active: t, lockedFormatting: r, trailing: i, font: o, fontSizeSlot: s, showClearFormatting: l, dividers: c = !0 }) => {
  const [u, a] = ne(!1), d = (C, k) => {
    var N;
    return (N = n.current) == null ? void 0 : N.exec(C, k);
  }, f = ro(), h = Qt(), m = (h == null ? void 0 : h.mode) ?? "dark", y = to(h), v = (C) => !!(r != null && r[C]), b = "flex items-center gap-1 shrink-0", x = c ? /* @__PURE__ */ p("div", { className: dc }) : null;
  return /* @__PURE__ */ I("div", { className: `flex flex-wrap items-center ${c ? "gap-x-1" : "gap-x-2"} gap-y-1.5`, children: [
    /* @__PURE__ */ I("div", { className: b, children: [
      /* @__PURE__ */ p(fr, { content: (r == null ? void 0 : r.bold) || "Bold", children: /* @__PURE__ */ p(At, { theme: m, "aria-label": "Bold", active: ((t == null ? void 0 : t.bold) ?? !1) || v("bold"), disabled: e || v("bold"), onMouseDown: (C) => C.preventDefault(), onClick: () => d("bold"), style: { ...f.toggle, padding: 0 }, className: "justify-center font-bold", children: "B" }) }),
      /* @__PURE__ */ p(fr, { content: (r == null ? void 0 : r.italic) || "Italic", children: /* @__PURE__ */ p(At, { theme: m, "aria-label": "Italic", active: ((t == null ? void 0 : t.italic) ?? !1) || v("italic"), disabled: e || v("italic"), onMouseDown: (C) => C.preventDefault(), onClick: () => d("italic"), style: { ...f.toggle, padding: 0 }, className: "justify-center italic", children: "I" }) }),
      /* @__PURE__ */ p(fr, { content: "Underline", children: /* @__PURE__ */ p(At, { theme: m, "aria-label": "Underline", active: (t == null ? void 0 : t.underline) ?? !1, disabled: e, onMouseDown: (C) => C.preventDefault(), onClick: () => d("underline"), style: { ...f.toggle, padding: 0 }, className: "justify-center", children: /* @__PURE__ */ p(Oa, { className: "w-3 h-3" }) }) }),
      /* @__PURE__ */ p(fr, { content: "Strikethrough", children: /* @__PURE__ */ p(At, { theme: m, "aria-label": "Strikethrough", active: (t == null ? void 0 : t.strike) ?? !1, disabled: e, onMouseDown: (C) => C.preventDefault(), onClick: () => d("strikeThrough"), style: { ...f.toggle, padding: 0 }, className: "justify-center", children: /* @__PURE__ */ p(Fa, { className: "w-3 h-3" }) }) })
    ] }),
    x,
    /* @__PURE__ */ p("div", { className: b, children: /* @__PURE__ */ p(sm, { editorRef: n, disabled: e, active: (t == null ? void 0 : t.link) ?? !1 }) }),
    x,
    /* @__PURE__ */ p("div", { className: b, children: /* @__PURE__ */ p(
      di,
      {
        open: u,
        onOpenChange: a,
        theme: y,
        width: "w-36",
        trigger: /* @__PURE__ */ I(At, { theme: m, disabled: e, style: f.control, className: "justify-between min-w-0", title: "Text color", children: [
          t != null && t.color ? /* @__PURE__ */ p("span", { className: "w-3 h-3 rounded-full border border-[color:var(--ui-input-border)] shrink-0", style: { background: t.color } }) : /* @__PURE__ */ p(cl, {}),
          /* @__PURE__ */ p(xn, { className: "w-3 h-3 text-[color:var(--ui-text-faint)]" })
        ] }),
        children: /* @__PURE__ */ I("div", { className: "grid grid-cols-4 gap-1 p-2", children: [
          /* @__PURE__ */ p(
            "button",
            {
              onClick: () => {
                d("unsetColor"), a(!1);
              },
              className: `w-7 h-7 rounded border border-[color:var(--ui-input-border)] hover:border-[var(--ui-input-focus-border)] transition-colors flex items-center justify-center ${t != null && t.color ? "" : "ring-2 ring-[var(--ui-check-ring)]"}`,
              title: "Default (black ink)",
              children: /* @__PURE__ */ p(cl, { className: "w-3.5 h-3.5" })
            }
          ),
          im.map((C) => /* @__PURE__ */ p(
            "button",
            {
              onClick: () => {
                d("foreColor", C), a(!1);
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
        o && /* @__PURE__ */ p(om, { value: o.value || "Helvetica", mixed: o.mixed, disabled: e, onChange: o.onChange }),
        /* @__PURE__ */ I("div", { className: "flex shrink-0 items-center gap-1", children: [
          s,
          l && /* @__PURE__ */ p(fr, { content: "Clear formatting", children: /* @__PURE__ */ p(
            At,
            {
              theme: m,
              "aria-label": "Clear formatting",
              disabled: e,
              onMouseDown: (C) => C.preventDefault(),
              onClick: () => d("clearFormatting"),
              style: { ...f.toggle, padding: 0 },
              className: "justify-center",
              children: /* @__PURE__ */ p(Ba, { className: "w-3 h-3" })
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
function hs(n, e, t) {
  return Math.max(e, Math.min(t, n));
}
function lm(n, e, t, r, i) {
  return hs(n + e * i, t, r);
}
const cm = 2;
function am(n, e, t, r, i) {
  return hs(n + Math.trunc(e / cm) * i, t, r);
}
const um = 3;
function Gg({
  value: n,
  min: e,
  max: t,
  fallback: r,
  onCommit: i,
  step: o = 1,
  readOnly: s,
  disabled: l,
  ariaLabel: c,
  className: u,
  title: a,
  placeholder: d,
  theme: f
}) {
  const [h, m] = ne(null), [y, v] = ne(!1), b = S(!1), x = S(null), C = S(null), k = S(null), N = ut(), T = lc(), O = u === void 0;
  le(() => () => {
    var _;
    return (_ = x.current) == null ? void 0 : _.call(x);
  }, []), ot(() => {
    const _ = k.current, B = C.current;
    !O && _ && B && (B.style.color = getComputedStyle(_).color);
  }, [O, u]), le(() => {
    b.current || m(null);
  }, [n]);
  const F = n ?? r, w = h !== null ? h : n != null ? String(n) : d ? "" : String(r), R = (_) => hs(_, e, t), L = (_) => {
    const B = lm(F, _, e, t, o);
    B !== F && (b.current && m(String(B)), i(B));
  }, P = (_) => {
    if (l || s || _.pointerType !== "mouse" || _.button !== 0) return;
    const B = _.currentTarget, K = _.clientY, me = F;
    let A = me, ee = !1;
    const ke = (Ee) => {
      const Oe = K - Ee.clientY;
      if (!ee) {
        if (Math.abs(Oe) < um) return;
        ee = !0, B.blur(), B.style.userSelect = "none";
      }
      const Le = am(me, Oe, e, t, o);
      Le !== A && (A = Le, i(Le));
    }, ge = () => {
      x.current = null, window.removeEventListener("pointermove", ke), window.removeEventListener("pointerup", ge), window.removeEventListener("pointercancel", ge), B.style.userSelect = "", ee && B.blur();
    };
    x.current = ge, window.addEventListener("pointermove", ke), window.addEventListener("pointerup", ge), window.addEventListener("pointercancel", ge);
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
  }), V = O ? q(22, 30, N) : q(16, 22, N), ae = O ? q(14, 18, N) : q(11, 15, N), ce = Math.max(0, Math.ceil((24 - (V - 2)) / 2)), ie = Math.round(q(11, 5, N));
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
            "aria-label": c,
            title: a,
            placeholder: d,
            value: w,
            readOnly: s,
            disabled: l,
            className: u ?? "ui-input w-20",
            style: {
              ...O ? { ...T, minHeight: q(28, 36, N) } : {},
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
              B !== "" && !Number.isNaN(K) && i(R(K));
            },
            onBlur: () => {
              if (b.current = !1, v(!1), h === null) return;
              const _ = parseInt(h, 10);
              Number.isNaN(_) || i(R(_)), m(null);
            },
            onKeyDown: (_) => {
              if (_.key === "Enter") {
                if (fn(_)) return;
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
              "--ui-number-step-hit-x": `${ce}px`,
              "--ui-number-step-overhang": `${ie}px`
            },
            children: [
              /* @__PURE__ */ p("button", { ...W(1), className: "ui-number-step", children: /* @__PURE__ */ p(Ka, { style: { width: ae, height: ae } }) }),
              /* @__PURE__ */ p("button", { ...W(-1), className: "ui-number-step", children: /* @__PURE__ */ p(xn, { style: { width: ae, height: ae } }) })
            ]
          }
        )
      ]
    }
  );
}
function Xg({ title: n, icon: e, count: t, tone: r = "default", collapsed: i, onToggle: o, trailing: s, bodyClass: l, className: c = "", dataProps: u, children: a }) {
  const d = ut(), f = jn({ px: 12, py: 8, fs: 12 }, { px: 14, py: 12, fs: 14 }), h = q(14, 16, d), m = { width: h, height: h }, y = q(10, 12, d);
  return /* @__PURE__ */ I("div", { ...u, className: `ui-card ${r === "danger" ? "ui-card-danger" : ""} ${c}`, children: [
    /* @__PURE__ */ I("div", { className: "flex flex-wrap items-center gap-x-2 gap-y-1 bg-[var(--ui-card-header-bg)] text-[color:var(--ui-card-header-text)] hover:bg-[var(--ui-card-header-hover)] transition-colors", style: f, children: [
      /* @__PURE__ */ I(
        "button",
        {
          type: "button",
          onClick: o,
          className: "flex items-center gap-2 flex-1 min-w-0 text-left cursor-pointer",
          children: [
            i ? /* @__PURE__ */ p(Li, { className: "text-[color:var(--ui-card-header-muted)] shrink-0", style: m }) : /* @__PURE__ */ p(xn, { className: "text-[color:var(--ui-card-header-muted)] shrink-0", style: m }),
            e && /* @__PURE__ */ p("span", { className: "text-[color:var(--ui-card-header-icon)] shrink-0 inline-flex", children: e }),
            /* @__PURE__ */ p("span", { className: "font-semibold text-[color:var(--ui-card-header-text)] truncate", children: n }),
            t && /* @__PURE__ */ p("span", { className: "ui-card-count shrink-0", style: { fontSize: y }, children: t })
          ]
        }
      ),
      s && /* @__PURE__ */ p("div", { className: "shrink-0", children: s })
    ] }),
    !i && a && /* @__PURE__ */ p("div", { className: l || "ui-card-band border-t p-1.5 space-y-1", children: a })
  ] });
}
function dm({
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
      children: /* @__PURE__ */ p(_a, { className: "w-3.5 h-3.5", "aria-hidden": !0 })
    }
  );
}
const ka = 4;
function fm(n, e, t = ka) {
  return Math.hypot(n, e) >= t;
}
function al(n, e, t) {
  const r = n.find((s) => s.key === e);
  if (!r || !r.draggable) return null;
  let i = null, o = 1 / 0;
  for (const s of n) {
    if (!s.draggable || s.zone !== r.zone) continue;
    const l = s.top + s.height / 2, c = Math.abs(l - t);
    c < o && (o = c, i = s.key);
  }
  return i;
}
function hm(n, e, t, r, i) {
  const o = /* @__PURE__ */ new Map(), s = n.find((a) => a.key === e);
  if (!s || !s.draggable) return o;
  o.set(e, { translateY: r, kind: "active" });
  const l = n.filter((a) => a.draggable && a.zone === s.zone).map((a) => a.key), c = l.indexOf(e), u = l.indexOf(t);
  if (c < 0 || u < 0 || c === u) return o;
  if (c < u)
    for (let a = c + 1; a <= u; a++) o.set(l[a], { translateY: -i, kind: "shifted" });
  else
    for (let a = u; a < c; a++) o.set(l[a], { translateY: i, kind: "shifted" });
  return o;
}
function pm({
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
  const s = S(null), [l, c] = ne(null), u = Z((f) => {
    const h = f.grip.ownerDocument.defaultView ?? window;
    h.removeEventListener("pointermove", f.onMove, !0), h.removeEventListener("pointerup", f.onUp, !0), h.removeEventListener("pointercancel", f.onCancel, !0), h.removeEventListener("keydown", f.onKey, !0), f.grip.removeEventListener("lostpointercapture", f.onLost), f.activated && f.doc && (f.doc.body.style.userSelect = f.prevUserSelect);
    try {
      f.grip.hasPointerCapture(f.pointerId) && f.grip.releasePointerCapture(f.pointerId);
    } catch {
    }
    s.current === f && (s.current = null), c(null);
  }, []);
  le(() => () => {
    const f = s.current;
    f && u(f);
  }, [u]);
  const a = Z((f) => ({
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
        const k = C.clientX - x.startX, N = C.clientY - x.startY;
        if (!x.activated) {
          if (!fm(k, N, ka)) return;
          const R = x.rows.map((P) => {
            var ae;
            if (!(P.draggable !== !1)) return { key: P.key, zone: P.zone, draggable: !1, top: 0, height: 0 };
            const V = (ae = i.current(P.key)) == null ? void 0 : ae.getBoundingClientRect();
            return {
              key: P.key,
              zone: P.zone,
              draggable: !0,
              top: (V == null ? void 0 : V.top) ?? 0,
              height: (V == null ? void 0 : V.height) ?? 0
            };
          }), L = R.find((P) => P.key === x.key);
          if (!L || L.height <= 0) {
            u(x);
            return;
          }
          x.activated = !0, x.geometry = R, x.doc = v, x.prevUserSelect = v.body.style.userSelect, v.body.style.userSelect = "none";
        }
        C.preventDefault();
        const T = x.geometry, O = T.find((R) => R.key === x.key), F = O.top + O.height / 2 + (C.clientY - x.startY), w = al(T, x.key, F) ?? x.key;
        c({ key: x.key, overKey: w, deltaY: C.clientY - x.startY, geometry: T });
      }, x.onUp = (C) => {
        if (s.current !== x || C.pointerId !== x.pointerId) return;
        if (!x.activated) {
          u(x);
          return;
        }
        C.preventDefault();
        const k = x.geometry, N = k.find((F) => F.key === x.key), T = N ? al(k, x.key, N.top + N.height / 2 + (C.clientY - x.startY)) ?? x.key : x.key, O = x.key;
        u(x), T !== O && o.current(O, T);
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
  }), [u]), d = Z((f) => {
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
    const y = hm(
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
    gripProps: a,
    rowStyle: d
  };
}
const mm = "a[href], area[href], button, input, select, textarea, [tabindex]";
function ul(n) {
  const e = n.ownerDocument.defaultView;
  if (!e || !(n instanceof e.HTMLElement) || n.matches(":disabled") || n.getAttribute("aria-disabled") === "true" || n.closest("[inert]") || n.hidden) return !1;
  const t = n.getAttribute("tabindex");
  if (t !== null && Number(t) < 0) return !1;
  const r = e.getComputedStyle(n);
  return r.display === "none" || r.visibility === "hidden" ? !1 : n.getClientRects().length > 0;
}
function Sa(n) {
  if (!n) return !0;
  const e = n.ownerDocument, t = e.activeElement;
  return !t || t === e.body || t === e.documentElement ? !0 : n.contains(t);
}
function Ca(n, e) {
  if (e && ul(e)) {
    e.focus();
    return;
  }
  const t = n == null ? void 0 : n.firstElementChild;
  if (t) {
    for (const r of t.querySelectorAll(mm))
      if (ul(r)) {
        r.focus();
        return;
      }
  }
}
function ps({
  expanded: n,
  collapsedWidth: e,
  expandedWidth: t,
  trigger: r,
  field: i,
  rootRef: o,
  shrink: s = !1,
  stretch: l = !1,
  className: c = "",
  style: u,
  ...a
}) {
  const d = S(null), f = S(null), [h, m] = ne(null), y = (T) => {
    d.current = T, typeof o == "function" ? o(T) : o && (o.current = T);
  };
  ot(() => {
    if (n) return;
    const T = d.current;
    if (!T || (f.current = T.getBoundingClientRect().width, typeof ResizeObserver > "u")) return;
    const O = new ResizeObserver(() => {
      f.current = T.getBoundingClientRect().width;
    });
    return O.observe(T), () => O.disconnect();
  }, [n]), ot(() => {
    if (!n || e !== "auto") {
      m(null);
      return;
    }
    m(f.current);
    const T = requestAnimationFrame(() => m(null));
    return () => cancelAnimationFrame(T);
  }, [n, e]);
  const [v, b] = ne(!1), [x, C] = ne(null), k = S(!1);
  ot(() => {
    if (n) {
      k.current = !0, b(!1), C(null);
      return;
    }
    if (!k.current || e !== "auto") return;
    k.current = !1, b(!0);
    let T = 0, O = 0;
    return (() => {
      var L;
      const w = (L = d.current) == null ? void 0 : L.firstElementChild, R = (w == null ? void 0 : w.getBoundingClientRect().width) ?? 0;
      R > 0 ? (T = requestAnimationFrame(() => C(R)), O = window.setTimeout(() => {
        b(!1), C(null);
      }, jt + 30)) : b(!1);
    })(), () => {
      cancelAnimationFrame(T), window.clearTimeout(O);
    };
  }, [n, e]);
  const N = n ? h ?? t : v ? x ?? t : e === "auto" ? "auto" : e;
  return /* @__PURE__ */ I(
    "div",
    {
      ...a,
      ref: y,
      className: `relative ${l ? "flex" : "inline-flex"} ${s ? "shrink-0" : ""} ${c}`,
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
function gm({
  value: n,
  onChange: e,
  triggerLabel: t = "Filter",
  triggerIcon: r,
  placeholder: i = "Filter…",
  collapsedWidth: o = 88,
  expandedWidth: s = 200,
  variant: l = "subtle",
  triggerCollapse: c = !1,
  iconWithLabel: u = !0,
  triggerReveal: a = !1,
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
  cancelOnEscape: N = !1,
  cancelOnOutside: T = !1,
  className: O = "",
  "aria-label": F
}) {
  const [w, R] = ne(h), L = S(w);
  L.current = w;
  const P = S(null), W = S(null), V = S(null), ae = Il(), ce = ut(), ie = q(9, 13, ce), _ = Z((H) => {
    L.current !== H && (L.current = H, R(H), m == null || m(H));
  }, [m]), B = Z((H = !1) => {
    var re;
    _(!1), (re = W.current) == null || re.blur(), H && requestAnimationFrame(() => {
      var Q;
      return (Q = V.current) == null ? void 0 : Q.focus();
    });
  }, [_]), K = Z(() => {
    const H = W.current;
    if (!H) return;
    H.focus({ preventScroll: !0 });
    const re = H.value.length;
    H.setSelectionRange(re, re);
  }, []), me = Z(() => {
    L.current || Qa(() => _(!0)), K();
  }, [_, K]);
  le(() => {
    h && !L.current && _(!0);
  }, [h, _]), ot(() => {
    h && w && K();
  }, [h, w, K]), le(() => {
    var Q;
    if (!w) return;
    const H = ((Q = P.current) == null ? void 0 : Q.ownerDocument) ?? document, re = (xe) => {
      var Ie;
      const Se = xe.target;
      Se && ((Ie = P.current) != null && Ie.contains(Se) || (T && (k == null || k()), B()));
    };
    return H.addEventListener("pointerdown", re, !0), () => H.removeEventListener("pointerdown", re, !0);
  }, [w, B, T, k]);
  const A = Z((H) => {
    var Q;
    if (!w) return;
    const re = H.relatedTarget;
    re && ((Q = P.current) != null && Q.contains(re)) || (T && (k == null || k()), B());
  }, [w, B, T, k]), ee = Z((H) => {
    if (H.key === "Enter") {
      if (H.preventDefault(), fn(H)) return;
      C == null || C(n), B(!0);
      return;
    }
    H.key === "Escape" && (H.preventDefault(), H.stopPropagation(), N ? k == null || k() : e(""), B(!0));
  }, [e, B, N, k, C, n]), ke = r === void 0 ? /* @__PURE__ */ p(Gr, { className: "w-3.5 h-3.5" }) : r, ge = b === void 0 ? ke : b, Le = 8 + (((v == null ? void 0 : v.length) || 0) + (x && n ? 1 : 0)) * (ae.box + 2), Ce = (H) => /* @__PURE__ */ p(
    "span",
    {
      style: { width: ae.icon, height: ae.icon },
      className: "flex items-center justify-center [&>svg]:w-full [&>svg]:h-full",
      children: H
    }
  );
  return /* @__PURE__ */ p(
    ps,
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
        At,
        {
          ref: V,
          type: "button",
          variant: l,
          size: "minimal",
          theme: d,
          icon: ke,
          collapse: c,
          iconWithLabel: u,
          revealOnHover: a,
          active: f,
          keepLabelOnActive: !0,
          onClick: me,
          className: `${c ? "w-auto" : "w-full"} ${y ? "justify-center" : "justify-start"} ${w ? "pointer-events-none" : ""}`,
          tabIndex: w ? -1 : 0,
          "aria-expanded": w,
          "aria-label": F || t,
          "data-morph-search-trigger": !0,
          children: /* @__PURE__ */ p("span", { className: `min-w-0 ${c ? "" : "truncate"}`, children: t })
        }
      ),
      field: /* @__PURE__ */ I(bt, { children: [
        ge && /* @__PURE__ */ p(
          "span",
          {
            className: "ui-icon absolute top-1/2 -translate-y-1/2 pointer-events-none",
            style: { left: ie, width: ae.icon, height: ae.icon },
            children: Ce(ge)
          }
        ),
        /* @__PURE__ */ p(
          "input",
          {
            ref: W,
            value: n,
            onChange: (H) => e(H.target.value),
            onKeyDown: ee,
            placeholder: i,
            "aria-label": F || i,
            tabIndex: w ? 0 : -1,
            "data-morph-search-input": !0,
            style: { paddingLeft: ge ? ie + ae.icon + 6 : 10, paddingRight: Le },
            className: `${ei("sm")} w-full`
          }
        ),
        /* @__PURE__ */ I("span", { className: "absolute right-1 top-1/2 -translate-y-1/2 flex items-center gap-0.5", children: [
          v == null ? void 0 : v.map((H) => /* @__PURE__ */ p(
            "button",
            {
              type: "button",
              "aria-label": H.label,
              title: H.label,
              tabIndex: w ? 0 : -1,
              onMouseDown: (re) => re.preventDefault(),
              onClick: () => {
                H.onClick(n, { close: () => B(!0) }), H.keepOpen || B(!0);
              },
              style: { width: ae.box, height: ae.box },
              className: "flex items-center justify-center rounded text-zinc-400 hover:text-zinc-700",
              "data-morph-search-action": H.key,
              children: Ce(H.icon)
            },
            H.key
          )),
          x && n && /* @__PURE__ */ p(
            "button",
            {
              type: "button",
              "aria-label": "Clear",
              tabIndex: w ? 0 : -1,
              onClick: () => {
                var H;
                e(""), (H = W.current) == null || H.focus({ preventScroll: !0 });
              },
              style: { width: ae.box, height: ae.box },
              className: "flex items-center justify-center rounded text-zinc-400 hover:text-zinc-700",
              "data-morph-search-clear": !0,
              children: /* @__PURE__ */ p(ir, { size: ae.icon })
            }
          )
        ] })
      ] })
    }
  );
}
function Qg({
  triggerLabel: n,
  triggerIcon: e = /* @__PURE__ */ p(Gi, { className: "w-3.5 h-3.5" }),
  fieldIcon: t = null,
  actions: r = [],
  onSubmit: i,
  onCancel: o,
  clearOnSubmit: s = !0,
  clearOnCancel: l = !0,
  onChange: c,
  value: u,
  variant: a = "primary",
  triggerCollapse: d = !1,
  iconWithLabel: f = !0,
  ...h
}) {
  const m = (b) => {
    i == null || i(b), s && c("");
  }, y = () => {
    o == null || o(), l && c("");
  }, v = [
    ...r,
    ...i ? [{
      key: "submit",
      label: "Submit",
      icon: /* @__PURE__ */ p(Dr, { className: "w-3.5 h-3.5" }),
      onClick: m
    }] : [],
    ...o ? [{
      key: "cancel",
      label: "Cancel",
      icon: /* @__PURE__ */ p(ir, { className: "w-3.5 h-3.5" }),
      onClick: y
    }] : []
  ];
  return /* @__PURE__ */ p(
    gm,
    {
      ...h,
      value: u,
      onChange: c,
      triggerLabel: n,
      triggerIcon: e,
      triggerCollapse: d,
      iconWithLabel: f,
      leadingIcon: t,
      actions: v,
      showClear: !1,
      variant: a,
      onSubmit: i ? m : void 0,
      onCancel: o ? y : void 0,
      cancelOnEscape: !!o,
      cancelOnOutside: !!o
    }
  );
}
function ym(n) {
  return !(n.disabled || n.tone === "create" || n.checkable === !1);
}
function bm(n, e) {
  if (e)
    try {
      const t = e(n);
      return !t || typeof t.label != "string" || !t.label.trim() || typeof t.open != "function" ? void 0 : t;
    } catch {
      return;
    }
}
function vm(n, e, t = !1) {
  const r = e.trim();
  return r ? n ? n.endsWith(", ") ? `${n}${r}` : n.endsWith(",") ? `${n} ${r}` : `${n}${t ? ", " : ""}${r}` : r : n;
}
function xm(n) {
  return n.split(",").map((e) => e.trim().toLowerCase()).filter(Boolean);
}
function wm(n, e, t) {
  if (t.length === 0) return { matched: !1 };
  const r = n.label.toLowerCase(), i = (n.detail || "").toLowerCase(), o = ((e == null ? void 0 : e.label) || "").toLowerCase(), s = n.fields || [], l = [
    r,
    i,
    o,
    n.keywords || "",
    ...s.map((c) => c.value.toLowerCase())
  ].join(`
`);
  if (!t.every((c) => l.includes(c))) return { matched: !1 };
  if (t.every((c) => r.includes(c) || o.includes(c))) return { matched: !0 };
  for (const c of t) {
    const u = s.find((a) => a.value.toLowerCase().includes(c));
    if (u) {
      const a = u.value.trim();
      return { matched: !0, detail: `${u.label}: ${a.length > 48 ? `${a.slice(0, 47)}…` : a}` };
    }
    if (i.includes(c)) return { matched: !0, detail: n.detail };
  }
  return { matched: !0 };
}
function Na(n, e, t) {
  const r = xm(t), i = r.length > 0, o = new Map(e.map((u) => [u.key, u])), s = [];
  for (const u of n) {
    const { matched: a, detail: d } = wm(u, u.group ? o.get(u.group) : void 0, r);
    a && s.push({ item: u, detail: d });
  }
  const l = new Set(s.map((u) => u.item.group).filter(Boolean)), c = i ? e.filter((u) => l.has(u.key) || u.label.toLowerCase().includes(t.trim().toLowerCase())) : e;
  return { hits: s, visibleGroups: c, hasQuery: i };
}
function km(n) {
  var a;
  const { hits: e, visibleGroups: t, hasQuery: r } = Na(n.items, n.groups, n.query), i = [];
  n.query.trim();
  const o = n.items.filter((d) => d.pinned), s = n.items.filter((d) => !d.pinned), l = e.filter((d) => d.item.pinned), c = e.filter((d) => !d.item.pinned);
  if (!r) {
    for (const d of o) i.push({ kind: "item", hit: { item: d } });
    if (n.browseAll) {
      for (const d of s) i.push({ kind: "item", hit: { item: d } });
      return i;
    }
    if (n.browseGroups !== !1)
      for (const d of t) {
        i.push({ kind: "group", group: d });
        const f = ((a = n.expandedGroups) == null ? void 0 : a.has(d.key)) ?? !1;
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
    for (const f of c)
      f.item.group === d.key && i.push({ kind: "item", hit: f });
  }
  for (const d of c)
    (!d.item.group || !u.has(d.item.group)) && i.push({ kind: "item", hit: d });
  return i.length === 0 && (i.push({ kind: "empty" }), (n.emptyActionLabels || []).forEach((d, f) => {
    i.push({ kind: "action", label: d, actionIndex: f });
  })), i;
}
const Sm = dt.forwardRef(function({ itemId: e, label: t, box: r, iconSize: i, tabIndex: o, style: s, buttonRef: l, onActivate: c, onEscape: u, onTab: a }, d) {
  const f = eo(() => {
  }, !1), h = Z((m) => {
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
        m.preventDefault(), m.stopPropagation(), f.onClick(m), !f.takeGhost() && c();
      },
      onKeyDown: (m) => {
        m.key === "Escape" ? (m.preventDefault(), m.stopPropagation(), u()) : m.key === "Tab" && (m.preventDefault(), m.stopPropagation(), a(m.shiftKey));
      },
      children: /* @__PURE__ */ p(ja, { size: i, "aria-hidden": "true" })
    }
  );
});
function Cm({
  items: n,
  groups: e = [],
  mode: t = "expandable",
  triggerLabel: r = "Search",
  triggerIcon: i,
  leadingIcon: o,
  triggerVariant: s = "primary",
  triggerClassName: l,
  placeholder: c = "Search…",
  query: u,
  onQueryChange: a,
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
  autoFocus: N = !0,
  collapsedWidth: T = 128,
  expandedWidth: O = 288,
  panelWidth: F,
  panelMinWidth: w,
  keepAllRows: R = !1,
  maxMenuHeight: L = 420,
  theme: P = "light",
  morph: W = !0,
  emptyTitle: V,
  emptyHint: ae,
  renderEmpty: ce,
  emptyActions: ie,
  leadingActions: _,
  hideLeadingOnEmpty: B = !1,
  footerActions: K,
  fieldActions: me,
  multiple: A,
  open: ee,
  onOpenChange: ke,
  hideTrigger: ge = !1,
  anchorRef: Ee,
  portalTarget: Oe,
  renderTrigger: Le,
  renderItem: Ce,
  editRecord: H,
  onEditPendingChange: re,
  onEditExitTab: Q,
  highlightOnOpen: xe = !0,
  ref: Se
}) {
  const Ie = u !== void 0, Ae = Ur(), [gt, Ve] = ne(""), E = Ie ? u : gt, U = Z((g) => {
    Ie || Ve(g), a == null || a(g);
  }, [Ie, a]), fe = ee !== void 0, [ze, we] = ne(!1), ue = fe ? ee : ze, oe = Z((g) => {
    fe || we(g), ke == null || ke(g);
  }, [fe, ke]), [Pe, Xe] = ne(t === "inline"), ft = Ye(() => e.map((g) => g.key).join("\0"), [e]), st = Ye(() => new Set(ft ? ft.split("\0") : []), [ft]), [j, de] = ne(() => b ? st : /* @__PURE__ */ new Set()), [Be, De] = ne(!1), [$e, Wt] = ne(0), an = S(!1), en = S(null), qt = S(null), We = Z((g, M = "keyboard") => {
    an.current = M === "pointer", Wt(g);
  }, []), Ze = S(null), Mt = S(null), wt = S(null), lt = S(null), tn = S(null), Ot = S(0), Vt = Ko(), Yt = $r(), $ = ai(), X = Xo(), Ne = id(), Je = Zl(), Me = Il(), et = ut(), Qe = qe ? Math.max(32, q(32, 44, et)) : 20, ht = qe ? Math.max(16, q(16, 20, et)) : 14, Ft = 8 + (((me == null ? void 0 : me.length) || 0) + (E ? 1 : 0)) * (Me.box + 2), [yt, on] = ne({ top: 0, left: 0, maxH: 288, ready: !1 }), [zr, D] = ne(0);
  Fl({
    anchorRef: Ee ?? Ze,
    panelRef: lt,
    open: ue,
    maxHeight: L,
    anchorRectRef: tn,
    onPosition: (g) => on({ top: g.top, left: g.left, maxH: g.maxH, ready: g.ready })
  }), le(() => {
    const g = (Ee == null ? void 0 : Ee.current) ?? Ze.current;
    !ue || !g || D(g.getBoundingClientRect().width);
  }, [ue, Pe, Ee]);
  const [he, ye] = ne(!1);
  le(() => {
    ue && ye(!0);
  }, [ue]);
  const He = Zi({
    visible: ue,
    morph: W,
    anchor: () => {
      var g;
      return ((g = (Ee == null ? void 0 : Ee.current) ?? Ze.current) == null ? void 0 : g.getBoundingClientRect()) ?? null;
    },
    ref: lt,
    cloneOnUnmount: !0,
    onClosed: () => ye(!1)
  });
  le(() => {
    var M;
    if (!he) return;
    const g = (M = lt.current) == null ? void 0 : M.querySelector("[data-search-scroller]");
    if (g)
      return Vo(g);
  }, [he]);
  const Ke = (ie || []).map(
    (g) => typeof g.label == "function" ? g.label(E) : g.label
  ), be = Ye(
    () => km({
      items: n,
      groups: e,
      /* show-all mode: the query only moves the highlight, every option stays
         in the list (the old I/E + D/N autocomplete contract). */
      query: R ? "" : E,
      browseGroups: y || b || v,
      browseAll: C,
      expandedGroups: j,
      emptyActionLabels: Ke
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [n, e, E, R, y, b, v, C, j, Ke.join("\0")]
  ), Fe = Ye(
    () => (_ || []).map((g, M) => ({
      kind: "action",
      label: typeof g.label == "function" ? g.label(E) : g.label,
      actionIndex: M,
      source: "leading"
    })),
    [_, E]
  ), pt = Ye(
    () => (K || []).map((g, M) => ({
      kind: "action",
      label: typeof g.label == "function" ? g.label(E) : g.label,
      actionIndex: M,
      source: "footer"
    })),
    [K, E]
  ), Rt = be.some((g) => g.kind === "empty"), Nt = Fe.length > 0 && !(B && Rt), _e = Nt ? Fe.length : 0, Tt = Ye(
    () => [...Nt ? Fe : [], ...be, ...pt],
    [Nt, Fe, be, pt]
  ), Jt = !!f || v && !E.trim(), tt = Ye(
    () => Tt.map((g, M) => ({ row: g, index: M })).filter((g) => !(g.row.kind === "empty" || g.row.kind === "item" && g.row.hidden || g.row.kind === "group" && !Jt)),
    [Tt, Jt]
  ), Dn = (v || b) && !E.trim(), $n = ue && $e >= 0 && tt.some((g) => g.index === $e) ? `${Ae}-opt-${$e}` : void 0, kt = !!A, Sn = Ye(
    () => n.filter((g) => g.checkable !== !1).map((g) => g.id),
    [n]
  ), Kt = Ye(() => E.trim() ? Na(n, e, E).hits.filter((g) => g.item.checkable !== !1).map((g) => g.item.id) : Sn, [n, e, E, Sn]), Ln = Ye(() => new Set(Kt), [Kt]), Ue = Yl({
    mode: (A == null ? void 0 : A.mode) ?? "draft",
    selectedIds: (A == null ? void 0 : A.selectedIds) ?? Ul,
    itemIds: Sn,
    visibleIds: Kt,
    max: A == null ? void 0 : A.max,
    disabledIds: A == null ? void 0 : A.disabledIds,
    indicator: A == null ? void 0 : A.indicator,
    onCommit: A == null ? void 0 : A.onCommit,
    onDraftChange: A == null ? void 0 : A.onDraftChange,
    onToggle: A == null ? void 0 : A.onToggle
  }), Or = S(Ue.reset);
  Or.current = Ue.reset;
  const co = typeof (A == null ? void 0 : A.commitLabel) == "function" ? A.commitLabel(Ue.count) : (A == null ? void 0 : A.commitLabel) ?? `Select ${Ue.count}`, [Bt, pi] = ne(null), nn = S(null), Fr = S(!0), hn = S(re);
  hn.current = re, le(() => (Fr.current = !0, () => {
    var g;
    Fr.current = !1, nn.current && (nn.current = null, (g = hn.current) == null || g.call(hn, !1));
  }), []);
  const Yn = S(/* @__PURE__ */ new Map()), Ut = S(null), [Jn, Br] = ne({}), [Pn, ao] = ne(null), un = Z((g) => {
    if (!g || g.kind !== "item" || g.hidden) return null;
    const M = g.hit.item;
    if (!ym(M)) return null;
    const J = bm(M, H);
    return J ? { item: M, action: J } : null;
  }, [H]), zn = Ye(() => {
    if (!H || Bt) return [];
    const g = [];
    return be.forEach((M, J) => {
      const Y = un(M);
      Y && g.push({ item: Y.item, rowIndex: _e + J, action: Y.action });
    }), g;
  }, [H, Bt, be, _e, un]), Hr = Ye(
    () => qe ? zn : zn.filter((g) => g.rowIndex === $e),
    [zn, $e]
  ), On = Z(() => {
    const g = lt.current;
    if (!g) return;
    const M = g.getBoundingClientRect(), J = g.querySelector("[data-search-scroller]"), Y = (J == null ? void 0 : J.getBoundingClientRect()) ?? M;
    let se = Y.top;
    for (const nt of g.querySelectorAll("[data-sticky-header]"))
      for (const rt of Array.from(nt.children)) {
        const $t = rt.getBoundingClientRect();
        $t.height > 0 && $t.top <= Y.top + 1 && $t.bottom > se && $t.bottom < Y.bottom && (se = Math.min($t.bottom, Y.bottom));
      }
    const Te = {
      top: Math.round(Math.max(0, se - M.top)),
      right: Math.round(Math.max(0, M.right - Y.right)),
      bottom: Math.round(Math.max(0, M.bottom - Y.bottom)),
      left: Math.round(Math.max(0, Y.left - M.left))
    };
    ao((nt) => JSON.stringify(nt) === JSON.stringify(Te) ? nt : Te);
    const ct = new Set(Hr.map((nt) => nt.item.id)), Ge = {};
    for (const nt of zn) {
      if (!ct.has(nt.item.id)) continue;
      const rt = g.querySelector(`[data-search-row="${nt.rowIndex}"]`);
      if (!rt) continue;
      const $t = rt.querySelector("[data-search-edit-slot]"), Gt = rt.getBoundingClientRect(), En = $t ? $t.getBoundingClientRect() : null, pn = En ?? {
        top: Gt.top + (Gt.height - Qe) / 2,
        bottom: Gt.top + (Gt.height + Qe) / 2,
        left: Gt.right - Qe - 4,
        width: Qe,
        height: Qe
      };
      pn.bottom <= se || pn.top >= Y.bottom || (Ge[nt.item.id] = {
        top: Math.round(pn.top - M.top),
        left: Math.round(pn.left - M.left),
        width: Math.round(En ? pn.width : Qe),
        height: Math.round(En ? pn.height : Qe)
      });
    }
    Br((nt) => JSON.stringify(nt) === JSON.stringify(Ge) ? nt : Ge);
  }, [zn, Hr, Qe]);
  ot(() => {
    !ue || Bt || !H || On();
  }, [ue, Bt, H, On, be, j, $e, E, yt.ready, yt.left, yt.top, n, Ue.count]), le(() => {
    var se, Te;
    if (!ue || Bt || !H) return;
    const g = (se = lt.current) == null ? void 0 : se.querySelector("[data-search-scroller]");
    if (!g) return;
    let M = 0;
    const J = () => {
      M || (M = requestAnimationFrame(() => {
        M = 0, On();
      }));
    };
    g.addEventListener("scroll", J, { passive: !0 }), window.addEventListener("resize", J);
    let Y = null;
    if (typeof ResizeObserver < "u") {
      Y = new ResizeObserver(J), Y.observe(g);
      for (const ct of ((Te = lt.current) == null ? void 0 : Te.querySelectorAll("[data-search-group-items]")) ?? [])
        Y.observe(ct);
    }
    return () => {
      g.removeEventListener("scroll", J), window.removeEventListener("resize", J), Y == null || Y.disconnect(), M && cancelAnimationFrame(M);
    };
  }, [ue, Bt, H, On, j]);
  const Un = Z(() => {
    const g = (Ee == null ? void 0 : Ee.current) ?? Ze.current;
    if (!g) return null;
    const M = g.querySelector("[data-search-input], input, textarea, [data-search-trigger]");
    return M && M.isConnected && M.getAttribute("tabindex") !== "-1" ? M : null;
  }, [Ee]), Tn = Z(() => {
    var g;
    (g = Un()) == null || g.focus({ preventScroll: !0 });
  }, [Un]), z = Z((g) => {
    var ct;
    if (nn.current) return;
    const M = be.find((Ge) => Ge.kind === "item" && !Ge.hidden && Ge.hit.item.id === g), J = un(M);
    if (!J) return;
    const { item: Y, action: se } = J;
    nn.current = g, pi(g), (ct = hn.current) == null || ct.call(hn, !0);
    let Te;
    try {
      Te = Promise.resolve(se.open());
    } catch {
      Te = Promise.resolve("unavailable");
    }
    Te.catch(() => "unavailable").then(() => {
      var Gt, En, pn;
      if (!Fr.current) return;
      nn.current = null, pi(null), (Gt = hn.current) == null || Gt.call(hn, !1);
      const Ge = ((En = (Ee == null ? void 0 : Ee.current) ?? Ze.current) == null ? void 0 : En.ownerDocument) ?? document, nt = Ge.activeElement, rt = nt instanceof Element ? nt : null;
      (!rt || rt === Ge.body || rt === Ge.documentElement || !!((pn = rt.closest) != null && pn.call(rt, '[role="dialog"], [data-search-panel], [data-search-edit-layer]'))) && Tn();
    });
  }, [be, un, Tn, Ee]), G = Z((g) => {
    const M = Yn.current.get(g);
    return !M || !M.isConnected ? !1 : (M.focus({ preventScroll: !0 }), !0);
  }, []), pe = Z(() => {
    Tn();
  }, [Tn]), je = Z((g) => {
    if (Q) {
      Q(g);
      return;
    }
    const M = Un();
    if (M) {
      const J = Qr(M), Y = g ? J.prev[0] : J.next[0];
      Y ? Y.focus() : M.blur();
    }
  }, [Q, Un]), Re = Z((g = !0) => {
    var M;
    nn.current || (oe(!1), t === "expandable" && ((M = Mt.current) == null || M.blur(), Xe(!1), g && requestAnimationFrame(() => {
      Sa(Ze.current) && Ca(Ze.current, wt.current);
    })), fe || U(""), We(0), de(b ? st : /* @__PURE__ */ new Set()), h == null || h());
  }, [t, h, U, b, st, fe, oe]);
  le(() => {
    if (E.trim() || !b) {
      de((g) => g.size ? /* @__PURE__ */ new Set() : g);
      return;
    }
    de((g) => g.size === st.size && [...st].every((M) => g.has(M)) ? g : st);
  }, [E, b, st]);
  const mt = S(!1), St = S(!1);
  ot(() => {
    if (!ue) {
      mt.current = !1, St.current = !1, De(!1), b || de((se) => se.size ? /* @__PURE__ */ new Set() : se);
      return;
    }
    if (mt.current || !v || E.trim()) return;
    const g = k ? [k] : [...(A == null ? void 0 : A.selectedIds) ?? []], M = new Set(g), J = M.size ? e.filter((se) => n.some((Te) => Te.group === se.key && M.has(Te.id))).map((se) => se.key) : [];
    if (J.length === 0) {
      mt.current = !0;
      return;
    }
    const Y = x === "single" ? J.slice(0, 1) : J;
    if (!Y.every((se) => j.has(se))) {
      St.current = !0, De(!0), de(new Set(Y));
      return;
    }
    if (xe && k) {
      const se = Tt.findIndex((Te) => Te.kind === "item" && Te.hit.item.id === k);
      se >= 0 && We(se);
    }
    mt.current = !0;
  }, [ue, v, E, e, n, k, A == null ? void 0 : A.selectedIds, x, j, Tt, xe, We, b]);
  const Dt = Z((g) => {
    de((M) => {
      const J = new Set(M);
      return J.has(g) ? J.delete(g) : (x === "single" && J.clear(), J.add(g)), J;
    });
  }, [x]), zt = Z(() => {
    var M;
    if (ue) {
      (M = Mt.current) == null || M.focus();
      return;
    }
    if (Or.current(), t === "expandable" && !Pe) {
      const J = Ze.current;
      if (J) {
        const Y = J.style.transition, se = J.style.width;
        J.style.transition = "none", J.style.width = `${O}px`;
        const Te = J.getBoundingClientRect();
        tn.current = { left: Te.left, top: Te.top, width: Te.width, height: Te.height }, J.style.width = se, J.offsetWidth, J.style.transition = Y, window.clearTimeout(Ot.current), Ot.current = window.setTimeout(() => {
          tn.current = null;
        }, jt + 80);
      }
    }
    Xe(!0), oe(!0);
    const g = k ? be.findIndex((J) => J.kind === "item" && J.hit.item.id === k) : -1;
    We(g >= 0 ? _e + g : xe ? _e : -1);
  }, [ue, t, Pe, O, _e, be, k, xe]);
  le(() => () => {
    window.clearTimeout(Ot.current), tn.current = null;
  }, []), le(() => {
    ue || (en.current = null), qt.current = null;
  }, [ue, E]), ot(() => {
    var g;
    t !== "expandable" || !Pe || !ue || !N || (g = Mt.current) == null || g.focus({ preventScroll: !0 });
  }, [t, Pe, ue, N]);
  const sr = S(Re);
  sr.current = Re;
  const Kr = ue && !ge && (t === "inline" || Pe);
  le(() => {
    var Y;
    if (!Kr) return;
    const g = ((Y = Ze.current) == null ? void 0 : Y.ownerDocument) ?? document, M = g.defaultView;
    if (!M) return;
    const J = (se) => {
      if (se.key !== "Escape" || se.defaultPrevented || nn.current) return;
      const Te = se.target, ct = g.activeElement, Ge = (rt) => {
        var $t, Gt;
        return !!rt && (rt instanceof Element || rt.nodeType === 1) && ((($t = rt.closest) == null ? void 0 : $t.call(rt, "[data-search-edit]")) || ((Gt = Ut.current) == null ? void 0 : Gt.contains(rt)));
      };
      if (Ge(ct) || Ge(Te)) return;
      const nt = (rt) => {
        var $t, Gt;
        return !!rt && ((($t = Ze.current) == null ? void 0 : $t.contains(rt)) || ((Gt = lt.current) == null ? void 0 : Gt.contains(rt)));
      };
      !nt(ct) && !nt(Te) || (se.preventDefault(), se.stopImmediatePropagation(), sr.current());
    };
    return M.addEventListener("keydown", J, !0), () => M.removeEventListener("keydown", J, !0);
  }, [Kr]), le(() => {
    var J;
    if (!ue) return;
    const g = ((J = Ze.current) == null ? void 0 : J.ownerDocument) ?? Vt;
    if (!g) return;
    const M = (Y) => {
      var Te, ct, Ge, nt;
      if (nn.current) return;
      const se = ((Te = Y.composedPath) == null ? void 0 : Te.call(Y)[0]) ?? Y.target;
      !se || typeof se.nodeType != "number" || (ct = Ze.current) != null && ct.contains(se) || (Ge = lt.current) != null && Ge.contains(se) || (nt = Ee == null ? void 0 : Ee.current) != null && nt.contains(se) || Re(!1);
    };
    return g.addEventListener("pointerdown", M, !0), () => g.removeEventListener("pointerdown", M, !0);
  }, [ue, Re, Vt, Ee]);
  const Fn = Z((g) => {
    var M;
    if (!nn.current) {
      if (g.kind === "item" ? en.current = g.hit.item.id : (g.kind === "group" || g.kind === "action") && (en.current = null), g.kind === "group") {
        if (kt) {
          const J = (M = A == null ? void 0 : A.groupToken) == null ? void 0 : M.call(A, g.group.key);
          if (J) {
            Ue.canToggle(J) && Ue.toggle(J);
            return;
          }
          const Y = n.filter((se) => se.group === g.group.key && se.checkable !== !1 && Ln.has(se.id) && !Ue.isDisabled(se.id)).map((se) => se.id);
          Y.length && Ue.toggleGroup(Y);
          return;
        }
        f ? (f(g.group), m && Re()) : Jt && Dt(g.group.key);
        return;
      }
      if (g.kind === "item") {
        if (kt) {
          if (Ue.canToggle(g.hit.item.id)) {
            const J = tt.findIndex((se) => se.row === g), Y = (se) => {
              const Te = tt[se];
              return (Te == null ? void 0 : Te.row.kind) === "item" ? Te.row.hit.item.id : null;
            };
            qt.current = J < 0 ? null : { up: Y(J - 1), down: Y(J + 1) }, Ue.toggle(g.hit.item.id), We(-1, "keyboard");
          }
          return;
        }
        d(g.hit.item), m && Re();
        return;
      }
      if (g.kind === "action") {
        const J = g.source === "leading" ? _ : g.source === "footer" ? K : ie, Y = J == null ? void 0 : J[g.actionIndex];
        Y && Y.onClick(E), m && Re();
      }
    }
  }, [Re, m, ie, K, Jt, n, _, A, kt, tt, d, f, E, Ue, We, Dt, Ln]), uo = (g) => {
    if (tt.length === 0) return;
    const M = qt.current, J = g === 1 ? M == null ? void 0 : M.down : M == null ? void 0 : M.up;
    if (J != null) {
      const ct = tt.find(
        (Ge) => Ge.row.kind === "item" && Ge.row.hit.item.id === J
      );
      if (ct) {
        qt.current = null, We(ct.index);
        return;
      }
    }
    let Y = $e;
    if (Y < 0 && en.current) {
      const ct = tt.find(
        (Ge) => Ge.row.kind === "item" && Ge.row.hit.item.id === en.current
      );
      ct && (Y = ct.index);
    }
    const se = tt.findIndex((ct) => ct.index === Y), Te = se < 0 ? 0 : (se + g + tt.length) % tt.length;
    We(tt[Te].index);
  };
  kl(Se, () => ({
    moveHighlight: uo,
    activateHighlighted: () => {
      if (an.current) return !1;
      const g = $e >= 0 ? Tt[$e] : void 0;
      return g ? (Fn(g), We(-1, "keyboard"), !0) : !1;
    },
    close: Re,
    selectAll: () => {
      kt && Ue.setAll(!0);
    },
    setSelection: (g) => {
      Ue.reset(g);
    },
    editHighlighted: () => {
      if (nn.current) return !1;
      const g = un($e >= 0 ? Tt[$e] : void 0);
      return g ? (z(g.item.id), !0) : !1;
    },
    focusEditHighlighted: () => {
      const g = un($e >= 0 ? Tt[$e] : void 0);
      return g ? G(g.item.id) : !1;
    },
    isEditing: () => !!nn.current
  }), [Tt, $e, Fn, Re, un, z, G]);
  const ys = (g) => {
    if (!nn.current) {
      if (H && g.key === "F2" && ue) {
        const M = un($e >= 0 ? Tt[$e] : void 0);
        if (M) {
          g.preventDefault(), g.stopPropagation(), G(M.item.id);
          return;
        }
      }
      if (H && g.key === "Enter" && g.altKey && ue) {
        if (fn(g)) return;
        const M = un($e >= 0 ? Tt[$e] : void 0);
        if (M) {
          g.preventDefault(), g.stopPropagation(), z(M.item.id);
          return;
        }
      }
      if (kt && (g.metaKey || g.ctrlKey) && g.key.toLowerCase() === "a") {
        g.preventDefault(), g.stopPropagation(), Ue.setAll(!0);
        return;
      }
      if (g.key === "ArrowDown")
        g.preventDefault(), ue ? uo(1) : zt();
      else if (g.key === "ArrowUp")
        g.preventDefault(), uo(-1);
      else if ((g.key === "ArrowRight" || g.key === "ArrowLeft") && v && ue && !E.trim()) {
        const M = Tt[$e];
        if ((M == null ? void 0 : M.kind) === "group") {
          const J = j.has(M.group.key);
          (g.key === "ArrowRight" || J) && (g.preventDefault(), Dt(M.group.key));
        } else if ((M == null ? void 0 : M.kind) === "item" && g.key === "ArrowLeft" && M.hit.item.group) {
          g.preventDefault();
          const J = M.hit.item.group;
          j.has(J) && Dt(J);
          const Y = Tt.findIndex((se) => se.kind === "group" && se.group.key === J);
          Y >= 0 && We(Y);
        }
      } else if (g.key === "Enter") {
        if (g.preventDefault(), fn(g)) return;
        const M = Tt[$e] ?? Tt[0];
        M && Fn(M);
      } else g.key === "Escape" && (g.preventDefault(), Re());
    }
  }, bs = (g) => {
    nn.current || t === "expandable" && !Pe || (U(g), ue || oe(!0));
  };
  le(() => {
    if (R) {
      const M = E.trim().toLowerCase();
      if (!M) {
        const Y = k ? be.findIndex((se) => se.kind === "item" && se.hit.item.id === k) : -1;
        We(Y >= 0 ? _e + Y : -1);
        return;
      }
      const J = be.findIndex((Y) => Y.kind === "item" && Y.hit.item.label.toLowerCase().includes(M));
      We(J >= 0 ? _e + J : -1);
      return;
    }
    if (fe) {
      const M = E.trim().toLowerCase();
      if (!!M && n.some((Y) => Y.id.toLowerCase() === M || Y.label.toLowerCase() === M)) {
        We(-1);
        return;
      }
      if (!kt) {
        const Y = be.findIndex((se) => se.kind === "item" && se.hit.item.tone !== "create");
        if (Y >= 0) {
          We(_e + Y);
          return;
        }
      }
    }
    const g = be.findIndex((M) => M.kind === "item");
    We(g >= 0 ? _e + g : _e);
  }, [E]), le(() => {
    if (!ue || E.trim()) return;
    const g = k ? be.findIndex((M) => M.kind === "item" && M.hit.item.id === k) : -1;
    We(g >= 0 ? _e + g : xe ? _e : -1);
  }, [ue]), ot(() => {
    ue && Or.current();
  }, [ue]);
  const vs = (g) => /* @__PURE__ */ I("span", { className: "absolute right-1 top-1/2 -translate-y-1/2 flex items-center gap-0.5", children: [
    me == null ? void 0 : me.map((M) => /* @__PURE__ */ p(
      "button",
      {
        type: "button",
        "aria-label": M.label,
        title: M.label,
        tabIndex: Pe ? 0 : -1,
        onMouseDown: (J) => J.preventDefault(),
        onClick: () => {
          M.onClick(E, { close: Re }), M.keepOpen || Re();
        },
        style: { width: Me.box, height: Me.box },
        className: "flex items-center justify-center rounded text-zinc-400 hover:text-zinc-700",
        "data-search-field-action": M.key,
        children: /* @__PURE__ */ p(
          "span",
          {
            style: { width: Me.icon, height: Me.icon },
            className: "flex items-center justify-center [&>svg]:w-full [&>svg]:h-full",
            children: M.icon
          }
        )
      },
      M.key
    )),
    E && /* @__PURE__ */ p(
      "button",
      {
        type: "button",
        "aria-label": "Clear search",
        tabIndex: Pe ? 0 : -1,
        onMouseDown: (M) => M.preventDefault(),
        onClick: g,
        style: { width: Me.box, height: Me.box },
        className: "ui-icon-btn flex items-center justify-center rounded",
        children: /* @__PURE__ */ p(ir, { size: Me.icon })
      }
    )
  ] }), xs = i === void 0 ? /* @__PURE__ */ p(Gr, { className: "w-3.5 h-3.5" }) : i, ws = o === void 0 ? xs : o, mi = ws ? /* @__PURE__ */ p(
    "span",
    {
      "data-search-field-icon": !0,
      className: "ui-icon absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none flex items-center justify-center [&>svg]:w-full [&>svg]:h-full",
      style: { width: Me.icon, height: Me.icon },
      children: ws
    }
  ) : null, Ma = /* @__PURE__ */ I("div", { className: "relative w-full", children: [
    mi,
    /* @__PURE__ */ p(
      "input",
      {
        ref: Mt,
        value: E,
        "data-search-input": !0,
        role: "combobox",
        "aria-expanded": ue && !Bt,
        "aria-controls": `${Ae}-listbox`,
        "aria-activedescendant": Bt ? void 0 : $n,
        "aria-autocomplete": "list",
        "aria-keyshortcuts": H ? "Alt+Enter" : void 0,
        onChange: (g) => bs(g.target.value),
        onFocus: () => {
          y && zt();
        },
        onClick: () => {
          y && zt();
        },
        onKeyDown: ys,
        placeholder: c,
        style: { paddingRight: Ft },
        className: `${ei("sm")} w-full ${mi ? "pl-8" : ""}`
      }
    ),
    vs(() => {
      U(""), ue || zt();
    })
  ] }), Aa = /* @__PURE__ */ I("div", { className: "absolute inset-0", children: [
    mi,
    /* @__PURE__ */ p(
      "input",
      {
        ref: Mt,
        value: E,
        "data-search-input": !0,
        role: "combobox",
        "aria-expanded": ue && !Bt,
        "aria-controls": `${Ae}-listbox`,
        "aria-activedescendant": Bt ? void 0 : $n,
        "aria-autocomplete": "list",
        "aria-keyshortcuts": H ? "Alt+Enter" : void 0,
        onChange: (g) => bs(g.target.value),
        onFocus: () => {
          y && Pe && zt();
        },
        onClick: () => {
          y && Pe && zt();
        },
        onKeyDown: ys,
        placeholder: c,
        tabIndex: Pe ? 0 : -1,
        style: { paddingRight: Ft },
        className: `${ei("sm")} h-full w-full ${mi ? "pl-8" : ""}`
      }
    ),
    vs(() => {
      U(""), !ue && Pe && zt();
    })
  ] });
  le(() => {
    if (!ue || an.current) return;
    const g = lt.current;
    In(
      g == null ? void 0 : g.querySelector(`[data-search-row="${$e}"]`),
      "nearest",
      (g == null ? void 0 : g.querySelector("[data-search-scroller]")) ?? null
    );
  }, [ue, $e]);
  const fo = S(be);
  fo.current = be;
  const ks = S(k);
  ks.current = k;
  const Ss = S(A == null ? void 0 : A.selectedIds);
  Ss.current = A == null ? void 0 : A.selectedIds, ot(() => {
    if (!ue || !St.current || !Be) return;
    const g = lt.current;
    if (!g) return;
    const M = k ? [k] : [...(A == null ? void 0 : A.selectedIds) ?? []];
    if (!M.length) {
      St.current = !1;
      return;
    }
    const J = new Set(M), Y = be.findIndex((Te) => Te.kind === "item" && J.has(Te.hit.item.id));
    if (Y < 0) {
      St.current = !1;
      return;
    }
    const se = g.querySelector(`[data-search-row="${_e + Y}"]`);
    se && (In(se, "center", g.querySelector("[data-search-scroller]") ?? null), St.current = !1);
  }, [ue, j, be, k, A == null ? void 0 : A.selectedIds, Be, _e]), ot(() => {
    Be && De(!1);
  }, [Be]);
  const Cs = ql({
    open: ue,
    block: "center",
    ready: yt.ready,
    scroller: () => {
      var g;
      return ((g = lt.current) == null ? void 0 : g.querySelector("[data-search-scroller]")) ?? null;
    },
    row: () => {
      var J;
      let g = -1;
      const M = ks.current;
      if (M)
        g = fo.current.findIndex((Y) => Y.kind === "item" && Y.hit.item.id === M);
      else {
        const Y = Ss.current;
        if (Y && Y.length) {
          const se = new Set(Y);
          g = fo.current.findIndex((Te) => Te.kind === "item" && se.has(Te.hit.item.id));
        }
      }
      return g < 0 ? null : ((J = lt.current) == null ? void 0 : J.querySelector(`[data-search-row="${g}"]`)) ?? null;
    }
  }), ho = (g, M, J = !1) => {
    const Y = $e === M, se = !kt && k !== void 0 && g.hit.item.id === k, Te = kt ? Ue.isSelected(g.hit.item.id) : se, ct = !!g.hit.item.disabled || kt && !Ue.canToggle(g.hit.item.id), Ge = g.hit.item.tone === "create" ? P === "light" ? { background: Y ? "#d1fae5" : "#ecfdf5", color: Y ? "#065f46" : "#047857" } : { background: Y ? "rgba(6, 95, 70, 0.7)" : "rgba(6, 78, 59, 0.4)", color: Y ? "#d1fae5" : "#6ee7b7" } : void 0, rt = !!H && g.hit.item.tone !== "create" && g.hit.item.checkable !== !1 ? /* @__PURE__ */ p(
      "span",
      {
        "data-search-edit-slot": !0,
        "aria-hidden": "true",
        className: "pointer-events-none inline-flex shrink-0",
        style: { width: Qe, height: Qe }
      }
    ) : void 0;
    return /* @__PURE__ */ I(
      "button",
      {
        type: "button",
        role: "option",
        id: `${Ae}-opt-${M}`,
        "aria-selected": Te,
        tabIndex: -1,
        "data-search-item": g.hit.item.id,
        "data-search-row": M,
        "data-search-create": g.hit.item.tone === "create" ? "" : void 0,
        onMouseDown: ($t) => $t.preventDefault(),
        onMouseEnter: () => We(M, "pointer"),
        onClick: () => Fn(g),
        style: { ...X, ...J ? Ne : null, ...g.hit.item.rowStyle, ...Ge },
        className: `w-full text-left rounded flex items-center gap-2 outline-none cursor-pointer select-none ${$.itemDefault} ${g.hit.item.rowClassName ?? ""} ${se ? "ui-item-selected" : ""} ${Y ? "ui-item-highlighted" : ""} ${ct ? "opacity-30 pointer-events-none" : ""}`,
        children: [
          kt && g.hit.item.checkable !== !1 && /* @__PURE__ */ p(Bi, { checked: Te, disabled: ct, indicator: A == null ? void 0 : A.indicator }),
          Ce ? /* @__PURE__ */ p("span", { className: "flex min-w-0 flex-1 items-center gap-2", children: Ce(g.hit.item, { checked: Te, disabled: ct, editSlot: rt }) }) : /* @__PURE__ */ I(bt, { children: [
            g.hit.item.icon && /* @__PURE__ */ p("span", { className: `${$.icon} shrink-0`, children: g.hit.item.icon }),
            /* @__PURE__ */ p("span", { className: "flex-1 truncate", children: g.hit.item.label }),
            rt,
            (g.hit.detail || g.hit.item.detail) && /* @__PURE__ */ p("span", { className: "shrink-0 max-w-[55%] truncate text-[10px] text-zinc-400", children: g.hit.detail || g.hit.item.detail }),
            se && /* @__PURE__ */ p(Dr, { className: "ui-icon w-3.5 h-3.5 shrink-0", "aria-hidden": !0 })
          ] })
        ]
      },
      `item:${g.hit.item.id}`
    );
  }, Ia = (g, M) => {
    var Ts;
    const J = j.has(g.group.key), Y = v && !E.trim(), se = Jt, Te = se && $e === M, ct = kt ? n.filter((Ct) => Ct.group === g.group.key && Ln.has(Ct.id) && Ct.checkable !== !1) : [], Ge = ct.filter((Ct) => !Ue.isDisabled(Ct.id)).map((Ct) => Ct.id), nt = kt ? (Ts = A == null ? void 0 : A.groupToken) == null ? void 0 : Ts.call(A, g.group.key) : void 0, rt = !!nt && Ue.isSelected(nt), $t = rt ? "all" : Ge.length > 0 ? Ue.groupState(Ge) : "none", Gt = rt ? ct.length : ct.reduce((Ct, Da) => Ct + (Ue.isSelected(Da.id) ? 1 : 0), 0), En = kt && /* @__PURE__ */ p(
      "button",
      {
        type: "button",
        tabIndex: -1,
        "aria-label": `Select all ${g.group.label}`,
        onMouseDown: (Ct) => Ct.preventDefault(),
        onClick: (Ct) => {
          Ct.stopPropagation(), nt ? Ue.toggle(nt) : Ge.length && Ue.toggleGroup(Ge);
        },
        className: `shrink-0 flex items-center justify-center rounded ${nt || Ge.length ? "cursor-pointer" : "cursor-not-allowed"}`,
        children: /* @__PURE__ */ p(
          Bi,
          {
            checked: $t === "all",
            indeterminate: $t === "some",
            disabled: !nt && Ge.length === 0,
            indicator: A == null ? void 0 : A.indicator
          }
        )
      }
    ), pn = kt ? /* @__PURE__ */ I("span", { className: `shrink-0 tabular-nums text-[10px] ${se ? "text-[color:var(--ui-text-faint)]" : "opacity-70"}`, children: [
      Gt,
      "/",
      ct.length
    ] }) : g.group.count !== void 0 && /* @__PURE__ */ p("span", { className: `shrink-0 tabular-nums ${se ? "text-[10px] text-[color:var(--ui-text-faint)]" : "opacity-70"}`, children: g.group.count });
    return se ? /* @__PURE__ */ p("div", { "data-sticky-header": !0, children: /* @__PURE__ */ I(
      "div",
      {
        role: "option",
        id: `${Ae}-opt-${M}`,
        "aria-selected": !1,
        "aria-expanded": Y ? J : void 0,
        "data-search-group": g.group.key,
        "data-search-row": M,
        onMouseDown: (Ct) => Ct.preventDefault(),
        onMouseEnter: () => We(M, "pointer"),
        onClick: () => {
          Y && Dt(g.group.key);
        },
        style: X,
        className: `w-full rounded flex items-center gap-1 outline-none select-none font-medium ${$.itemDefault} ${Te ? "ui-item-highlighted" : ""}`,
        children: [
          En,
          /* @__PURE__ */ I(
            "button",
            {
              type: "button",
              tabIndex: -1,
              onMouseDown: (Ct) => Ct.preventDefault(),
              onClick: (Ct) => {
                Ct.stopPropagation(), Fn(g);
              },
              className: "flex w-auto min-w-0 max-w-full cursor-pointer items-center gap-2 text-left",
              children: [
                g.group.icon && /* @__PURE__ */ p("span", { className: `${$.icon} shrink-0`, children: g.group.icon }),
                /* @__PURE__ */ p("span", { className: "truncate", children: g.group.label })
              ]
            }
          ),
          /* @__PURE__ */ p("span", { className: "min-w-0 flex-1" }),
          pn,
          Y && /* @__PURE__ */ p(
            "button",
            {
              type: "button",
              tabIndex: -1,
              "aria-label": `${J ? "Collapse" : "Expand"} ${g.group.label}`,
              "aria-expanded": J,
              onMouseDown: (Ct) => Ct.preventDefault(),
              onClick: (Ct) => {
                Ct.stopPropagation(), Dt(g.group.key);
              },
              style: { width: Me.box, height: Me.box },
              className: "shrink-0 flex cursor-pointer items-center justify-center rounded text-[color:var(--ui-text-muted)] hover:text-[color:var(--ui-text)]",
              children: /* @__PURE__ */ p(
                xn,
                {
                  size: Me.icon,
                  className: `transition-transform duration-200 ${J ? "rotate-180" : ""}`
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
        "data-search-row": M,
        style: Je,
        className: "w-full flex items-center gap-2 select-none font-semibold uppercase tracking-wider ui-label",
        children: [
          En,
          g.group.icon && /* @__PURE__ */ p("span", { className: `${$.icon} shrink-0`, children: g.group.icon }),
          /* @__PURE__ */ p("span", { className: "flex-1 truncate", children: g.group.label }),
          pn
        ]
      }
    ) }, `group:${g.group.key}`);
  }, po = (g, M) => {
    var se;
    const J = $e === M, Y = g.source === "leading" ? _ : g.source === "footer" ? K : ie;
    return /* @__PURE__ */ I(
      "button",
      {
        type: "button",
        role: "option",
        id: `${Ae}-opt-${M}`,
        "aria-selected": !1,
        tabIndex: -1,
        "data-search-action": g.source || "empty",
        "data-search-row": M,
        onMouseDown: (Te) => Te.preventDefault(),
        onMouseEnter: () => We(M, "pointer"),
        onClick: () => Fn(g),
        style: X,
        className: `w-full text-left rounded flex items-center gap-2 outline-none cursor-pointer select-none ${$.itemDefault} ${J ? "ui-item-highlighted" : ""}`,
        children: [
          /* @__PURE__ */ p("span", { className: `${$.icon} shrink-0`, children: ((se = Y == null ? void 0 : Y[g.actionIndex]) == null ? void 0 : se.icon) || /* @__PURE__ */ p(Gi, { className: "w-3.5 h-3.5" }) }),
          /* @__PURE__ */ p("span", { className: "flex-1 truncate", children: g.label })
        ]
      },
      `${g.source || "empty"}:${g.actionIndex}`
    );
  }, Ra = () => /* @__PURE__ */ p("div", { className: "px-3 py-3 text-center", "data-search-empty": !0, children: ce ? ce({ query: E, close: Re }) : /* @__PURE__ */ I(bt, { children: [
    /* @__PURE__ */ p("div", { className: "mx-auto mb-1.5 flex h-7 w-7 items-center justify-center rounded-full bg-zinc-100 text-zinc-400", children: /* @__PURE__ */ p(Gr, { className: "w-3.5 h-3.5" }) }),
    /* @__PURE__ */ p("div", { className: "text-xs font-medium text-zinc-500", children: V || `No matches for “${E.trim()}”` }),
    /* @__PURE__ */ p("div", { className: "mt-0.5 text-[10px] text-zinc-400", children: ae || "Try a name, phone number, board ID or category." })
  ] }) }, "__empty"), gi = [];
  for (let g = 0; g < be.length; g++) {
    const M = be[g];
    if (M.kind === "group") {
      const J = [];
      let Y = g + 1;
      for (; Y < be.length && be[Y].kind === "item" && be[Y].hit.item.group === M.group.key; )
        J.push({ row: be[Y], index: Y }), Y++;
      gi.push({ group: M, index: g, items: J }), g = Y - 1;
    } else M.kind === "item" ? gi.push({ row: M, index: g }) : gi.push({ row: M, index: g });
  }
  const Ns = H && !Bt && zn.length > 0, mo = ue || he ? Xi(
    /* @__PURE__ */ I(
      "div",
      {
        ref: He,
        id: `${Ae}-panel`,
        "data-search-panel": !0,
        "data-theme": P,
        "data-search-editing": Bt ? "" : void 0,
        "aria-hidden": Bt ? !0 : void 0,
        inert: Bt ? !0 : void 0,
        onPointerEnter: Cs.engage,
        onPointerDown: (g) => {
          g.stopPropagation(), Cs.engage();
        },
        onMouseDown: (g) => g.stopPropagation(),
        onClick: (g) => g.stopPropagation(),
        onTransitionEnd: (g) => {
          g.target instanceof Element && g.target.matches("[data-search-group-items]") && On();
        },
        onPointerLeave: () => {
          an.current && We(-1, "pointer");
        },
        className: "click-outside-ignore ui-menu rounded-lg shadow-xl z-[200] p-1 flex flex-col select-none min-w-0 overflow-hidden pointer-events-auto",
        style: {
          position: "fixed",
          left: yt.left,
          top: yt.top,
          width: F ?? (t === "expandable" ? O : zr || void 0),
          minWidth: w,
          maxHeight: yt.maxH,
          visibility: yt.ready && !Bt ? "visible" : "hidden"
        },
        children: [
          /* @__PURE__ */ I(
            "div",
            {
              id: `${Ae}-listbox`,
              role: "listbox",
              "aria-label": c,
              "aria-multiselectable": kt ? !0 : void 0,
              className: "flex min-h-0 flex-1 flex-col overflow-hidden",
              children: [
                Nt && /* @__PURE__ */ I("div", { className: "shrink-0 pb-1", children: [
                  Fe.map((g, M) => po(g, M)),
                  be.length > 0 && /* @__PURE__ */ p("div", { className: $.separator })
                ] }),
                /* @__PURE__ */ I("div", { "data-search-scroller": !0, className: "overflow-y-auto scrollbar-custom flex flex-col min-h-0", children: [
                  be.length === 0 && /* @__PURE__ */ p("div", { className: "px-3 py-3 text-xs text-zinc-400", "data-search-empty": !0, children: ce ? ce({ query: E, close: Re }) : /* @__PURE__ */ p(bt, { children: "Type to search…" }) }),
                  gi.map((g) => {
                    if (g.group) {
                      const Y = j.has(g.group.group.key), se = g.items || [];
                      return /* @__PURE__ */ I(dt.Fragment, { children: [
                        Ia(g.group, _e + g.index),
                        Dn && /* @__PURE__ */ p(
                          "div",
                          {
                            "data-search-group-items": g.group.group.key,
                            "aria-hidden": !Y,
                            className: "motion-reduce:transition-none",
                            style: {
                              display: "grid",
                              gridTemplateRows: Y ? "1fr" : "0fr",
                              opacity: Y ? 1 : 0,
                              transition: Be ? "none" : "grid-template-rows 220ms cubic-bezier(0.32, 0.72, 0, 1), opacity 150ms ease"
                            },
                            children: /* @__PURE__ */ p("div", { className: "overflow-hidden flex flex-col", children: se.map((Te) => ho(Te.row, _e + Te.index, !0)) })
                          }
                        ),
                        !Dn && se.map((Te) => ho(Te.row, _e + Te.index, !0))
                      ] }, `group:${g.group.group.key}`);
                    }
                    const M = g.row, J = _e + g.index;
                    return M.kind === "empty" ? Ra() : M.kind === "action" ? po(M, J) : M.kind === "item" ? ho(M, J) : null;
                  })
                ] }),
                pt.length > 0 && /* @__PURE__ */ I("div", { className: "shrink-0", children: [
                  /* @__PURE__ */ p("div", { className: $.separator }),
                  pt.map((g, M) => po(g, _e + be.length + M))
                ] }),
                kt && (A == null ? void 0 : A.footer) !== !1 && /* @__PURE__ */ p(
                  Ql,
                  {
                    count: Ue.count,
                    max: A == null ? void 0 : A.max,
                    hiddenCount: (A == null ? void 0 : A.hiddenNote) === !1 ? 0 : Ue.hiddenCount,
                    clear: (A == null ? void 0 : A.clear) !== !1,
                    theme: P,
                    onClear: Ue.clear,
                    hero: (A == null ? void 0 : A.mode) === "live" ? void 0 : {
                      label: co,
                      onClick: () => {
                        Ue.commit(), Re();
                      },
                      disabled: Ue.count === 0
                    }
                  }
                )
              ]
            }
          ),
          Ns && /* @__PURE__ */ p(
            "div",
            {
              "data-search-edit-hint": !0,
              className: "shrink-0 border-t border-[color:var(--ui-border)] px-2 pt-1 pb-0.5 text-[10px] text-[color:var(--ui-text-muted)]",
              children: "Alt+Enter edit · F2 actions"
            }
          ),
          Ns && /* @__PURE__ */ p(
            "div",
            {
              ref: Ut,
              "data-search-edit-layer": !0,
              className: "pointer-events-none absolute inset-0 z-10",
              style: Pn ? { clipPath: `inset(${Pn.top}px ${Pn.right}px ${Pn.bottom}px ${Pn.left}px)` } : void 0,
              children: Hr.map(({ item: g, action: M }) => {
                const J = Jn[g.id];
                return J ? /* @__PURE__ */ p(
                  Sm,
                  {
                    itemId: g.id,
                    label: M.label,
                    box: Qe,
                    iconSize: ht,
                    tabIndex: qe ? 0 : -1,
                    buttonRef: (Y) => {
                      Y ? Yn.current.set(g.id, Y) : Yn.current.delete(g.id);
                    },
                    style: { position: "absolute", top: J.top, left: J.left, width: Math.max(J.width, Qe), height: Math.max(J.height, Qe) },
                    onActivate: () => z(g.id),
                    onEscape: pe,
                    onTab: je
                  },
                  g.id
                ) : null;
              })
            }
          )
        ]
      }
    ),
    Oe ?? Yt ?? (Vt == null ? void 0 : Vt.body) ?? document.body
  ) : null;
  return ge ? /* @__PURE__ */ I(bt, { children: [
    /* @__PURE__ */ p("div", { ref: Ze, "data-search-menu": !0, "data-mode": "hidden", className: "hidden", "aria-hidden": !0 }),
    mo
  ] }) : t === "inline" ? /* @__PURE__ */ I("div", { ref: Ze, "data-search-menu": !0, "data-mode": t, className: "relative inline-flex", style: { width: "100%" }, children: [
    Ma,
    mo
  ] }) : /* @__PURE__ */ p(
    ps,
    {
      expanded: Pe,
      collapsedWidth: T,
      expandedWidth: O,
      rootRef: Ze,
      "data-search-menu": !0,
      "data-mode": t,
      trigger: Le ? Le({ open: ue, expanded: Pe, toggle: zt }) : /* @__PURE__ */ p(
        At,
        {
          ref: wt,
          type: "button",
          variant: s,
          size: "minimal",
          theme: P === "dark" ? "dark" : "light",
          icon: xs,
          onClick: zt,
          className: `w-full justify-start ${Pe ? "pointer-events-none" : ""} ${l ?? ""}`,
          tabIndex: Pe ? -1 : 0,
          "data-search-trigger": !0,
          children: /* @__PURE__ */ p("span", { className: "min-w-0 truncate", children: r })
        }
      ),
      field: /* @__PURE__ */ I(bt, { children: [
        Aa,
        mo
      ] })
    }
  );
}
function Wn(n, e = "id") {
  return e === "label" ? n.label : n.id;
}
function Ta(n, e, t = "id") {
  const r = e.find((i) => Wn(i, t) === n);
  return (r == null ? void 0 : r.label) || n;
}
function Nm(n) {
  return n.split(",").map((e) => e.trim()).filter(Boolean);
}
function dl(n) {
  const e = n.split(",");
  return (e[e.length - 1] || "").trim();
}
function yr(n, e, t = "id") {
  const r = n.trim();
  if (!r) return "";
  const i = e.find((l) => Wn(l, t) === r);
  if (i) return Wn(i, t);
  const o = r.toLowerCase(), s = e.find((l) => l.label.toLowerCase() === o);
  return s ? Wn(s, t) : r;
}
function fl(n, e, t = "id") {
  const r = /* @__PURE__ */ new Set(), i = [];
  for (const o of Nm(n)) {
    const s = yr(o, e, t);
    !s || r.has(s) || (r.add(s), i.push(s));
  }
  return i;
}
function Tm(n, e, t, r, i) {
  if (i) return fl(n, e, t);
  const o = new Set(e.map((l) => Wn(l, t))), s = fl(n, e, t).filter((l) => o.has(l));
  return s.length === 0 && n.trim() !== "" ? [...r] : s;
}
function Em(n, e, t = "id") {
  const r = n.split(",").map((l) => l.trim()).filter(Boolean), i = n.trimEnd().endsWith(",") ? r : r.slice(0, -1), o = /* @__PURE__ */ new Set(), s = [];
  for (const l of i) {
    const c = yr(l, e, t);
    !c || o.has(c) || (o.add(c), s.push(c));
  }
  return s;
}
function Mm(n, e, t = "id") {
  const r = n.trim();
  if (!r) return !0;
  const i = r.toLowerCase();
  return e.some((o) => Wn(o, t).toLowerCase() === i || o.label.toLowerCase() === i);
}
function Am(n, e, t = "id") {
  const r = new Set(e.map((i) => Wn(i, t)));
  return n.filter((i) => !r.has(i));
}
function hl(n, e, t, r, i) {
  return i ? i([...n], [...e]) : r === "count" ? n.length ? `${n.length} selected` : "" : r === "chips" ? "" : n.map((o) => Ta(o, e, t)).join(", ");
}
const Im = () => {
};
function Zg({
  values: n,
  onChange: e,
  items: t,
  groups: r = [],
  resolveBy: i = "id",
  mode: o = "multiple",
  appearance: s = "inline",
  display: l = "names",
  formatDisplay: c,
  formatEditing: u,
  renderTrigger: a,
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
  autoFocus: N = !1,
  defaultOpen: T = !1,
  selectAllOnOpen: O = !0,
  uppercase: F = !1,
  allowFreeText: w = !0,
  theme: R,
  className: L = "",
  style: P,
  panelWidth: W,
  panelMinWidth: V,
  initialQuery: ae,
  keepAllRows: ce = !1,
  maxMenuHeight: ie,
  portalTarget: _,
  autoGrow: B = !1,
  skipComma: K = !1,
  collapsedWidth: me = 140,
  expandedWidth: A = 280,
  createLabel: ee,
  onCreateItem: ke,
  onExit: ge,
  onEscape: Ee,
  onTabExit: Oe,
  loadItems: Le,
  emptyTitle: Ce,
  emptyHint: H,
  sortItems: re,
  max: Q,
  disabledIds: xe,
  indicator: Se,
  browse: Ie,
  groupToken: Ae
}) {
  const gt = Qt(), Ve = R ?? (gt == null ? void 0 : gt.mode) ?? "light", E = ut(), U = Z((z) => Wn(z, i), [i]), fe = Ye(() => t.map(U), [t, U]), ze = Ye(() => new Map(t.map((z) => [U(z), z])), [t, U]), we = Z((z) => Ta(z, t, i), [t, i]), ue = Ye(() => new Set([...y ?? []].map((z) => z.toLowerCase())), [y]), [oe, Pe] = ne(!1), [Xe, ft] = ne(""), [st, j] = ne(() => {
    const z = ae ?? "";
    return F ? z.toUpperCase() : z;
  }), [de, Be] = ne(st), [De, $e] = ne(() => [...n]), [Wt, an] = ne(null), [en, qt] = ne(!1), We = S(null), Ze = S(null), Mt = S(null), wt = S(null), lt = S(null), tn = S(n.join("\0")), Ot = S(!1), Vt = S(/* @__PURE__ */ new Set()), Yt = S(!1), $ = S(!1), X = S(!1), Ne = S(!1), Je = S(0), Me = S(""), et = S([...n]), Qe = n.join("\0"), ht = S(!1), It = S(null), Ft = S(null), yt = S(null), on = S(""), [zr, D] = ne(0), [he, ye] = ne(!1), He = S(t);
  He.current = t;
  const Ke = S(de);
  Ke.current = de;
  const be = Ye(
    () => hl(n, t, i, l, c),
    [n, t, i, l, c]
  ), Fe = Z((z) => {
    if (u) return u([...z], t);
    if (o === "single") return z[0] ? we(z[0]) : "";
    const G = z.map(we).join(", ");
    return K ? G : z.length ? `${G}, ` : "";
  }, [u, t, o, we, K]), pt = Z((z) => {
    if (z) {
      ht.current = !0;
      const G = Me.current;
      let pe = "";
      if (o === "multiple" && G.trim() && !G.trimEnd().endsWith(",")) {
        const Re = dl(G), mt = yr(Re, He.current, i);
        et.current.includes(mt) || (pe = Re);
      }
      const je = o === "single" && et.current[0] ? Fe([et.current[0]]) : null;
      It.current = {
        liveQuery: pe,
        previousText: G,
        previousSingleDisplay: je,
        previousSingleQuery: o === "single" ? Ke.current : ""
      };
    } else
      ht.current = !1, ye(!1), D((G) => G + 1);
    z && ye(!0);
  }, [o, i, Fe]), Rt = Ye(
    () => t.map((z) => `${U(z)}${z.label}`).join("\0"),
    [t, U]
  );
  le(() => {
    const z = It.current;
    if (!(!z || ht.current || !oe))
      if (o === "multiple") {
        const G = sn(et.current, fe), pe = G.length ? Fe(G) : "", je = vm(pe, z.liveQuery, K);
        je !== Me.current && (Me.current = je, ft(je)), je === Me.current && (Ft.current = je, yt.current = G, on.current = z.liveQuery), je !== z.previousText && (It.current = null);
      } else {
        const G = et.current[0];
        if (!G || z.previousSingleDisplay === null) return;
        const pe = Fe([G]);
        Me.current === z.previousSingleDisplay && (pe !== Me.current && (Me.current = pe, ft(pe), z.previousSingleQuery.trim() && Be(pe), It.current = null), Ft.current = pe, yt.current = [G], on.current = "");
      }
  }, [Rt, zr, oe, o, fe, Fe, K]), le(() => {
    oe || ($e([...n]), et.current = [...n], tn.current = Qe);
  }, [Qe, oe]);
  const Nt = Z(() => {
    if (oe || x || k) return;
    Ot.current = !1, It.current = null, Yt.current = !0;
    const z = Fe(n);
    Me.current = z, et.current = [...n], $e([...n]), ft(z), Ft.current = z, yt.current = [...n], on.current = "", Be(st), j(""), Pe(!0);
  }, [oe, x, k, n, Fe, st]);
  ot(() => {
    if (!oe) return;
    const z = We.current ?? Ze.current;
    z && (z.focus(), (z instanceof HTMLInputElement || z instanceof HTMLTextAreaElement) && (o === "single" && O ? z.setSelectionRange(0, z.value.length) : z.setSelectionRange(z.value.length, z.value.length)));
  }, [oe]), ot(() => {
    if (!Ne.current) return;
    Ne.current = !1;
    const z = We.current;
    z && (z.focus(), z.setSelectionRange(z.value.length, z.value.length));
  }, [Xe]), ot(() => {
    if (oe) {
      X.current = !1;
      return;
    }
    X.current && (X.current = !1, s === "morph" && Sa(Mt.current) && Ca(Mt.current, Ze.current));
  }, [oe, s]), le(() => {
    (T || N) && Nt();
  }, []);
  const _e = o === "single" ? de : dl(Xe), Tt = Le ? Wt ?? [] : t, Jt = Ye(
    () => re ? re(Tt, De) : Tt,
    [Tt, re, De]
  ), tt = _e.trim(), Dn = !!ke && w && !en && !!tt && !Mm(tt, Tt, i);
  le(() => {
    if (!Le || !oe) return;
    const z = _e.trim();
    if (!z) {
      an(null), qt(!1);
      return;
    }
    qt(!0);
    const G = ++Je.current, pe = setTimeout(() => {
      Le(z).then((je) => {
        Je.current === G && (an(je), qt(!1));
      }).catch(() => {
        Je.current === G && (an([]), qt(!1));
      });
    }, 400);
    return () => clearTimeout(pe);
  }, [Le, oe, _e]);
  const $n = Ye(() => {
    const z = Jt.filter((G) => !G.hidden).map((G) => ({
      id: U(G),
      label: G.label,
      group: G.group,
      detail: G.detail,
      icon: G.icon,
      disabled: !!G.disabled || !!(xe != null && xe.includes(U(G))),
      fields: G.fields,
      keywords: G.keywords,
      rowClassName: G.rowClassName,
      rowStyle: G.rowStyle
    }));
    return Dn && z.unshift({
      id: tt,
      label: ee ? ee(tt) : `Add “${tt}”…`,
      keywords: tt,
      checkable: !1,
      tone: "create",
      pinned: !0
    }), z;
  }, [Jt, U, xe, Dn, tt, ee]), kt = Z((z) => {
    const G = z.join("\0");
    if (G !== tn.current) {
      if (Qn(z, n)) {
        tn.current = G;
        return;
      }
      if (tn.current = G, e(z), ke)
        for (const pe of Am(z, t, i))
          Vt.current.has(pe) || (Vt.current.add(pe), ke(pe));
    }
  }, [n, e, ke, t, i]), Sn = Z((z, G) => {
    !G || !ke || !w || t.some((pe) => U(pe) === z) || Vt.current.has(z) || (Vt.current.add(z), ke(z));
  }, [ke, w, t, U]), Kt = Z((z = !0, G = !1) => {
    if (ht.current || !Yt.current || (It.current = null, G && s === "morph" && (X.current = !0), Yt.current = !1, x || k)) return;
    if (Ot.current) {
      Ot.current = !1;
      return;
    }
    const pe = Me.current, je = new Set(fe), Re = Ft.current === pe && !!yt.current, mt = o === "single" ? (() => {
      if (Re && yt.current) {
        const zt = yt.current[0] ?? "";
        return zt ? !w && !je.has(zt) ? n : [zt] : w ? [] : n;
      }
      const St = pe.trim();
      if (!St) return w ? [] : n;
      const Dt = yr(St, t, i);
      return !w && !je.has(Dt) ? n : [Dt];
    })() : (() => {
      if (Re && yt.current) {
        const St = [...yt.current], Dt = on.current.trim();
        Dt && St.push(yr(Dt, t, i));
        const zt = Array.from(new Set(St.filter(Boolean)));
        let sr = sn(zt, fe);
        if (!w) {
          const Kr = sr.filter((Fn) => je.has(Fn));
          sr = Kr.length === 0 && pe.trim() !== "" && zt.length > 0 ? [...n] : Kr;
        }
        return sr;
      }
      return sn(
        Tm(pe, t, i, n, w),
        fe
      );
    })();
    Ft.current = null, yt.current = null, on.current = "", et.current = mt, $e(mt), Be(""), Pe(!1), kt(mt), z && !$.current && (ge == null || ge());
  }, [x, k, o, t, i, fe, w, n, kt, ge, s]), Ln = Z((z) => {
    ht.current || (Pe(z), z || Kt());
  }, [Kt]), Ue = Z(() => {
    if (ht.current) return;
    It.current = null, s === "morph" && oe && (X.current = !0), Ot.current = !0, Yt.current = !1;
    const z = Fe(n);
    Me.current = z, et.current = [...n], $e([...n]), ft(z), Ft.current = z, yt.current = [...n], on.current = "", Be(""), Pe(!1), Ee == null || Ee();
  }, [n, Fe, Ee, s, oe]);
  le(() => {
    var je;
    if (!oe) return;
    const z = ((je = Mt.current) == null ? void 0 : je.ownerDocument) ?? document, G = z.defaultView;
    if (!G) return;
    const pe = (Re) => {
      var Dt, zt;
      if (Re.key !== "Escape" || ht.current) return;
      const mt = z.activeElement, St = Re.target;
      (Dt = mt == null ? void 0 : mt.closest) != null && Dt.call(mt, "[data-search-edit]") || (zt = St == null ? void 0 : St.closest) != null && zt.call(St, "[data-search-edit]") || (Re.preventDefault(), Re.stopImmediatePropagation(), Ue());
    };
    return G.addEventListener("keydown", pe, !0), () => G.removeEventListener("keydown", pe, !0);
  }, [oe, Ue]);
  const Or = Z((z) => {
    It.current = null;
    const G = sn(z, fe), pe = Fe(G);
    et.current = G, Me.current = pe, Ft.current = pe, yt.current = G, on.current = "", $e(G), Ne.current = !0, ft(pe);
  }, [fe, Fe]), co = Z((z) => {
    if (ht.current) return;
    It.current = null;
    const G = z.id;
    s === "morph" && (X.current = !0), Yt.current = !1;
    const pe = we(G);
    et.current = [G], Me.current = pe, Ft.current = pe, yt.current = [G], on.current = "", $e([G]), ft(pe), Be(""), Pe(!1), kt([G]), $.current || ge == null || ge();
  }, [we, kt, ge, s]), Bt = (z) => {
    var G, pe, je, Re, mt, St;
    if (!ht.current) {
      if (z.key === "Escape") {
        z.preventDefault(), Ue();
        return;
      }
      if (z.key === "Tab") {
        if (Oe) {
          if (z.preventDefault(), o === "single" && oe) {
            $.current = !0;
            const Dt = (G = lt.current) == null ? void 0 : G.activateHighlighted();
            if ($.current = !1, Dt) {
              Oe(We.current ?? void 0);
              return;
            }
          }
          oe && Kt(!1, !0), Oe(We.current ?? void 0);
          return;
        }
        if (o === "single" && oe) {
          $.current = !0;
          const Dt = (pe = lt.current) == null ? void 0 : pe.activateHighlighted();
          if ($.current = !1, Dt) {
            ge == null || ge();
            return;
          }
        }
        oe && Kt(!1, !0), ge == null || ge();
        return;
      }
      if (f && z.key === "F2" && oe) {
        z.preventDefault(), z.stopPropagation(), (je = lt.current) == null || je.focusEditHighlighted();
        return;
      }
      if (f && z.key === "Enter" && z.altKey) {
        if (fn(z)) {
          z.preventDefault();
          return;
        }
        if (oe && ((Re = lt.current) != null && Re.editHighlighted())) {
          z.preventDefault(), z.stopPropagation();
          return;
        }
      }
      if (z.key === "ArrowDown" || z.key === "ArrowUp") {
        if (z.preventDefault(), !oe) {
          Nt();
          return;
        }
        (mt = lt.current) == null || mt.moveHighlight(z.key === "ArrowDown" ? 1 : -1);
        return;
      }
      if (z.key === "Enter") {
        if (z.preventDefault(), z.stopPropagation(), fn(z) || oe && ((St = lt.current) != null && St.activateHighlighted())) return;
        Kt(!0, !0);
        return;
      }
    }
  }, pi = (z) => {
    var pe;
    if (ht.current) return;
    It.current = null, Ft.current = null, yt.current = null, on.current = "";
    const G = F ? z.target.value.toUpperCase() : z.target.value;
    if (Me.current = G, ft(G), o === "single" && Be(G), oe || (Yt.current = !0, Ot.current = !1, Pe(!0)), o === "multiple") {
      const je = sn(Em(G, t, i), fe);
      et.current = je, $e(je), (pe = lt.current) == null || pe.setSelection(je);
    }
  }, nn = (z) => {
    var pe, je;
    if (ht.current) return;
    const G = z == null ? void 0 : z.relatedTarget;
    if (!((pe = G == null ? void 0 : G.closest) != null && pe.call(G, "[data-search-edit]") || (je = G == null ? void 0 : G.closest) != null && je.call(G, "[data-search-edit-layer]")) && Yt.current) {
      if (Ot.current) {
        Ot.current = !1;
        return;
      }
      Kt();
    }
  }, Fr = Z((z) => {
    const G = We.current ?? Ze.current, pe = G ? Qr(G) : { next: [], prev: [] }, je = () => {
      var mt;
      if (o === "single" && oe) {
        $.current = !0;
        const St = (mt = lt.current) == null ? void 0 : mt.activateHighlighted();
        return $.current = !1, !!St;
      }
      return !1;
    };
    if (Oe) {
      if (je()) {
        Oe(G ?? void 0);
        return;
      }
      oe && Kt(!1, !0), Oe(G ?? void 0);
      return;
    }
    if (je()) {
      ge == null || ge();
      const mt = z ? pe.prev[0] : pe.next[0];
      mt == null || mt.focus();
      return;
    }
    oe && Kt(!1, !0), ge == null || ge();
    const Re = z ? pe.prev[0] : pe.next[0];
    Re == null || Re.focus();
  }, [o, oe, Oe, Kt, ge]), hn = Z((z, G) => {
    const pe = ze.get(z.id);
    if (!pe)
      return /* @__PURE__ */ I(bt, { children: [
        /* @__PURE__ */ p(Gi, { className: "h-3.5 w-3.5 shrink-0" }),
        /* @__PURE__ */ p("span", { className: "flex-1 truncate", children: z.label })
      ] });
    const je = !!y && (i === "label" ? ue.has(pe.label.toLowerCase()) : y.has(U(pe))), Re = (h == null ? void 0 : h(pe)) ?? pe.badge ?? null;
    return /* @__PURE__ */ I(bt, { children: [
      d ? /* @__PURE__ */ I(bt, { children: [
        d(pe, G.checked),
        G.editSlot
      ] }) : /* @__PURE__ */ I(bt, { children: [
        pe.icon && /* @__PURE__ */ p("span", { className: "shrink-0 [&>svg]:h-3.5 [&>svg]:w-3.5", children: pe.icon }),
        /* @__PURE__ */ p("span", { className: "flex-1 truncate", children: pe.label }),
        G.editSlot,
        Re && /* @__PURE__ */ p("span", { className: "shrink-0 text-[10px] text-[color:var(--ui-text-faint)]", children: Re }),
        m == null ? void 0 : m(pe)
      ] }),
      je && /* @__PURE__ */ p("span", { className: "shrink-0 inline-flex", title: v, "aria-label": v, children: /* @__PURE__ */ p(Wa, { className: "h-3.5 w-3.5 text-amber-500" }) })
    ] });
  }, [ze, y, ue, i, U, h, d, m, v]), Yn = /* @__PURE__ */ p(
    Cm,
    {
      ref: lt,
      mode: "inline",
      hideTrigger: !0,
      open: oe,
      onOpenChange: Ln,
      anchorRef: s === "morph" ? wt : Mt,
      items: $n,
      groups: r,
      query: _e,
      onSelect: co,
      closeOnSelect: o === "single",
      selectedId: o === "single" && De[0] !== void 0 ? yr(De[0], t, i) : void 0,
      multiple: o === "multiple" ? {
        selectedIds: De,
        mode: "live",
        onDraftChange: Or,
        onToggle: Sn,
        onCommit: Im,
        max: Q,
        disabledIds: xe,
        indicator: Se,
        groupToken: Ae
      } : void 0,
      openOnFocus: !1,
      autoFocus: !1,
      highlightOnOpen: o === "single",
      browseAll: r.length === 0,
      browseExpanded: r.length > 0 && (Ie ?? "open") === "open",
      expandableGroups: r.length > 0 && Ie === "accordion",
      groupExpandMode: "single",
      renderItem: hn,
      editRecord: f && i === "id" ? (z) => {
        const G = ze.get(z.id);
        return G ? f(G) : void 0;
      } : void 0,
      onEditPendingChange: pt,
      onEditExitTab: Fr,
      emptyTitle: en ? "Searching…" : Ce,
      emptyHint: en ? "Fetching matching records." : H,
      theme: Ve,
      panelWidth: W,
      panelMinWidth: V,
      keepAllRows: ce,
      maxMenuHeight: ie,
      portalTarget: _
    }
  ), Ut = s === "chip", Jn = s === "wrap", Br = !Ut && !Jn && B, Pn = !oe && !be, ao = oe ? Xe : be, un = {
    ref: We,
    /* Chip: the INPUT holds the committed keys (cast reads "1") while the
       overlay renders the resolved face ("1. GEORGE") — the old
       EntityDropdown's transparent-input contract. */
    value: oe ? Xe : Ut ? n.join(", ") : be,
    disabled: k,
    readOnly: C,
    placeholder: "",
    onFocus: Nt,
    onClick: Nt,
    onChange: pi,
    onBlur: nn,
    onKeyDown: Bt,
    autoComplete: "off",
    spellCheck: !1,
    ...f ? { "aria-keyshortcuts": "Alt+Enter F2" } : {}
  }, zn = q(5, 7, E), Hr = q(9, 12, E), On = q(12, 14, E);
  if (s === "button") {
    const z = (Re) => Bt(Re), G = oe ? De : n, pe = hl(G, t, i, l, c), je = !pe;
    return /* @__PURE__ */ I(
      "div",
      {
        ref: Mt,
        "data-picker-field": !0,
        className: `relative ${L}`,
        style: P,
        onMouseDown: (Re) => Re.stopPropagation(),
        onContextMenu: (Re) => {
          Re.preventDefault(), Re.stopPropagation();
        },
        children: [
          a ? /* @__PURE__ */ p("span", { className: "pointer-events-none flex w-full min-w-0 items-center", children: a({ values: [...G], items: t, display: pe, open: oe, toggle: Nt }) }) : /* @__PURE__ */ I(
            At,
            {
              ref: Ze,
              variant: "outline",
              theme: Ve === "dark" ? "dark" : "light",
              disabled: k,
              onClick: x ? void 0 : () => oe ? Kt() : Nt(),
              onKeyDown: z,
              "data-search-trigger": !0,
              "data-state": oe ? "open" : "closed",
              "aria-haspopup": "listbox",
              "aria-expanded": oe && !he,
              className: "w-full justify-between gap-2",
              children: [
                l === "chips" && G.length > 0 ? /* @__PURE__ */ p("span", { className: "flex min-w-0 flex-1 flex-wrap items-center gap-1 overflow-hidden", children: G.map((Re) => /* @__PURE__ */ p(
                  "span",
                  {
                    className: "inline-flex items-center rounded border border-[color:var(--ui-border)] bg-[var(--ui-card-bg)] px-1.5 py-0.5 text-[10px] text-[color:var(--ui-text)]",
                    children: we(Re)
                  },
                  Re
                )) }) : /* @__PURE__ */ p("span", { className: `min-w-0 flex-1 truncate text-left ${je ? "italic text-[color:var(--ui-text-faint)]" : ""}`, children: pe || b }),
                /* @__PURE__ */ p(xn, { className: "h-3 w-3 shrink-0 text-[color:var(--ui-text-faint)]" })
              ]
            }
          ),
          Yn
        ]
      }
    );
  }
  if (s === "morph")
    return /* @__PURE__ */ p(
      ps,
      {
        expanded: oe,
        collapsedWidth: me,
        expandedWidth: A,
        rootRef: Mt,
        "data-picker-field": !0,
        className: L,
        style: P,
        trigger: a ? a({ values: [...n], items: t, display: be, open: oe, toggle: Nt }) : (
          /* The collapsed face IS the chip: one trigger recipe for both
             faces, so a morph picker matches every other value field. */
          /* @__PURE__ */ I(
            "button",
            {
              type: "button",
              disabled: k,
              tabIndex: oe ? -1 : 0,
              onClick: Nt,
              className: "ui-press flex w-full cursor-pointer select-none items-center justify-between gap-2 rounded-[var(--ui-radius-btn)] border border-[color:var(--ui-border-strong)] bg-[var(--ui-panel-bg)] text-left outline-none transition-colors hover:border-[color:var(--ui-input-focus-border)] disabled:cursor-default disabled:opacity-50",
              style: { padding: `${zn}px ${Hr}px`, fontSize: On },
              children: [
                /* @__PURE__ */ p("span", { className: `min-w-0 flex-1 truncate ${Pn ? "italic text-[color:var(--ui-text-muted)]" : ""}`, children: be || b }),
                /* @__PURE__ */ p(xn, { className: "pointer-events-none h-3 w-3 shrink-0 text-[color:var(--ui-text-faint)]" })
              ]
            }
          )
        ),
        field: /* @__PURE__ */ I("div", { ref: wt, className: "relative h-full", children: [
          /* @__PURE__ */ p(
            "input",
            {
              ...un,
              tabIndex: oe ? 0 : -1,
              className: `${ei("sm")} h-full w-full`
            }
          ),
          Yn
        ] })
      }
    );
  const Un = Ut ? q(5, 7, E) : 0, Tn = Ut ? q(9, 12, E) : 0;
  return x ? /* @__PURE__ */ p(
    "div",
    {
      ref: Mt,
      "data-picker-field": !0,
      className: `relative ${Ut ? "flex w-full items-center gap-1.5 rounded border border-[color:var(--ui-border-strong)] bg-[var(--ui-panel-bg)] text-left" : Jn ? "min-h-[1lh] w-full pb-[1lh]" : "h-[1lh] w-full"} ${L}`,
      style: Ut ? { padding: `${Un}px ${Tn}px`, fontSize: q(12, 14, E), ...P } : P,
      children: /* @__PURE__ */ p(
        "input",
        {
          readOnly: !0,
          tabIndex: -1,
          value: be,
          className: Ut ? "w-full min-w-0 bg-transparent outline-none" : "absolute inset-0 h-full w-full bg-transparent text-inherit outline-none",
          style: { color: "inherit", caretColor: "transparent" }
        }
      )
    }
  ) : /* @__PURE__ */ I(
    "div",
    {
      ref: Mt,
      "data-picker-field": !0,
      className: `relative ${Ut ? "ui-press flex w-full items-center gap-1.5 rounded-[var(--ui-radius-btn)] border border-[color:var(--ui-border-strong)] bg-[var(--ui-panel-bg)] text-left outline-none focus-within:border-[color:var(--ui-input-focus-border)]" : Jn ? "min-h-[1lh] w-full pb-[1lh]" : Br ? "w-max max-w-[400px] min-w-[72px]" : "h-[1lh] w-full"} ${L}`,
      style: Ut ? { padding: `${Un}px ${Tn}px`, fontSize: On, ...P } : P,
      onMouseDown: (z) => z.stopPropagation(),
      onContextMenu: (z) => {
        z.preventDefault(), z.stopPropagation();
      },
      onAuxClick: Nt,
      children: [
        Ut && a ? /* @__PURE__ */ p("span", { className: "pointer-events-none flex min-w-0 flex-1 items-center", children: a({ values: [...n], items: t, display: be, open: oe, toggle: Nt }) }) : l === "chips" && !oe ? /* @__PURE__ */ I("span", { className: "flex min-w-0 flex-1 flex-wrap items-center gap-1", children: [
          n.map((z) => /* @__PURE__ */ p(
            "span",
            {
              className: "inline-flex items-center rounded border border-[color:var(--ui-border)] bg-[var(--ui-card-bg)] px-1.5 py-0.5 text-[10px] text-[color:var(--ui-text)]",
              children: we(z)
            },
            z
          )),
          n.length === 0 && /* @__PURE__ */ p("span", { className: "italic text-[color:var(--ui-text-muted)]", children: b })
        ] }) : /* @__PURE__ */ p(
          "span",
          {
            className: `pointer-events-none text-left ${Ut ? "min-w-0 flex-1 truncate" : Jn ? "block whitespace-pre-wrap break-words leading-relaxed" : "absolute inset-y-0 inset-x-0 flex items-center truncate whitespace-nowrap"} ${Pn ? "italic text-[color:var(--ui-text-muted)]" : ""}`,
            children: ao || b
          }
        ),
        Jn ? /* @__PURE__ */ p(
          "textarea",
          {
            ...un,
            rows: 1,
            className: "absolute inset-0 h-full w-full resize-none overflow-hidden whitespace-pre-wrap break-words bg-transparent text-transparent outline-none",
            style: { caretColor: "#2563eb", color: "transparent" }
          }
        ) : /* @__PURE__ */ p(
          "input",
          {
            ...un,
            className: Br ? "block w-full bg-transparent text-transparent outline-none" : "absolute inset-0 h-full w-full bg-transparent text-transparent outline-none",
            style: Br ? { fieldSizing: "content", width: "auto", minWidth: 72, maxWidth: 400, caretColor: "#2563eb", color: "transparent" } : Ut ? { caretColor: "#2563eb", color: "transparent", paddingLeft: Tn, paddingRight: Tn + 16 } : { caretColor: "#2563eb", color: "transparent" }
          }
        ),
        Ut && /* @__PURE__ */ p(xn, { className: "pointer-events-none h-3 w-3 shrink-0 text-[color:var(--ui-text-faint)]" }),
        Yn
      ]
    }
  );
}
const rn = "all", Ar = "All columns", ms = 1, Rm = "glide-column-view:v1";
function gs(n) {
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
function Ir(n) {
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
function Ui(n) {
  return {
    mode: n.mode,
    order: [...n.order],
    visible: n.visible ? [...n.visible] : null,
    frozen: [...n.frozen],
    ...n.widths ? { widths: { ...n.widths } } : {}
  };
}
function pl(n) {
  const e = gs(n);
  if (!e.some((i) => i.defaultVisible === !1 && !i.locked))
    return { mode: "all", order: [], visible: null, frozen: [] };
  const r = e.filter((i) => i.locked || i.defaultVisible !== !1).map((i) => i.key);
  return r.length === 0 ? { mode: "all", order: [], visible: null, frozen: [] } : { mode: "custom", order: e.map((i) => i.key), visible: r, frozen: [] };
}
function yn(n, e, t) {
  const r = gs(n), i = new Map(r.map((w) => [w.key, w])), o = r.map((w) => w.key), s = new Set(o), l = r.filter((w) => w.locked).map((w) => w.key), c = new Set(l), u = new Set(r.filter((w) => w.identity && !w.locked).map((w) => w.key)), a = e ?? (t == null ? void 0 : t.defaultLayout) ?? pl(r), d = (w, R, L, P, W) => {
    const V = o.filter((B) => !c.has(B)), ae = V.filter((B) => P.includes(B) && u.has(B)), ce = V.filter((B) => !ae.includes(B)), ie = [...l, ...ae, ...ce], _ = [...ie];
    return ml(
      r,
      i,
      l,
      u,
      _,
      ie,
      ae,
      { mode: w, order: [], visible: null, frozen: ae, ...W ? { widths: W } : {} }
    );
  };
  if (!a || a.mode !== "custom") {
    const w = Array.isArray(a == null ? void 0 : a.frozen) ? a.frozen.filter((L) => typeof L == "string") : [], R = Ir(a == null ? void 0 : a.widths);
    return d("all", [], null, w, R);
  }
  const f = Array.isArray(a.order) ? a.order.filter((w) => typeof w == "string") : [], h = Array.isArray(a.visible) ? a.visible.filter((w) => typeof w == "string") : [], m = Array.isArray(a.frozen) ? a.frozen.filter((w) => typeof w == "string") : [], y = Ir(a.widths), v = /* @__PURE__ */ new Set([...f, ...h]), b = [], x = /* @__PURE__ */ new Set();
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
    return yn(r, pl(r));
  const k = /* @__PURE__ */ new Set();
  for (const w of m)
    u.has(w) && C.has(w) && k.add(w);
  const N = Dm(b, l, C, k, u), T = N.filter((w) => C.has(w)), O = N.filter((w) => k.has(w) && C.has(w) && !c.has(w)), F = N;
  return ml(
    r,
    i,
    l,
    u,
    T,
    F,
    O,
    {
      mode: "custom",
      order: F,
      visible: T,
      frozen: O,
      ...y ? { widths: y } : {}
    }
  );
}
function Dm(n, e, t, r, i) {
  const o = e.filter((d) => t.has(d)), s = new Set(o), l = n.filter((d) => r.has(d) && i.has(d) && t.has(d) && !s.has(d)), c = new Set(l);
  for (const d of r)
    i.has(d) && t.has(d) && !s.has(d) && !c.has(d) && (l.push(d), c.add(d));
  const u = /* @__PURE__ */ new Set([...o, ...l]), a = n.filter((d) => !u.has(d));
  return [...o, ...l, ...a];
}
function ml(n, e, t, r, i, o, s, l) {
  const c = new Set(i), u = new Set(s), a = new Set(t), d = o.map((b, x) => {
    const C = e.get(b);
    return C ? {
      spec: C,
      visible: c.has(b),
      frozen: u.has(b) && !a.has(b),
      orderIndex: x
    } : null;
  }).filter((b) => b != null), f = d.filter((b) => b.visible), h = d.filter((b) => !b.visible), m = t.filter((b) => c.has(b)), y = s.filter((b) => c.has(b)), v = [...m, ...y];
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
function ey(n, e) {
  const t = Ir(e);
  return {
    mode: "custom",
    order: n.layout.mode === "custom" && n.layout.order.length > 0 ? [...n.layout.order] : n.ordered.map((r) => r.spec.key),
    visible: [...n.visibleKeys],
    frozen: [...n.frozenKeys],
    ...t ? { widths: t } : {}
  };
}
function fi(n, e, t, r, i) {
  return yn(n, {
    mode: "custom",
    order: e,
    visible: t,
    frozen: r,
    ...i ? { widths: i } : {}
  }).layout;
}
function hi(n) {
  return n.layout.mode === "custom" && n.layout.order.length > 0 ? [...n.layout.order] : n.ordered.map((e) => e.spec.key);
}
function ty(n, e, t, r) {
  const i = yn(e, n), o = i.ordered.find((a) => a.spec.key === t);
  if (!o) return i.layout;
  if (o.spec.locked && r !== !0) return n ?? i.layout;
  const s = r ?? !o.visible;
  if (s === o.visible || !s && i.visibleKeys.length <= 1) return n ?? i.layout;
  const l = new Set(i.visibleKeys);
  s ? l.add(t) : l.delete(t);
  const c = hi(i), u = c.filter((a) => l.has(a));
  return fi(e, c, u, i.frozenKeys, n == null ? void 0 : n.widths);
}
function ny(n, e, t) {
  const r = yn(e, n), i = new Set(t), o = new Set(r.visibleKeys);
  let s = !1;
  for (const u of r.ordered)
    u.spec.locked || !u.visible && i.has(u.spec.key) && (o.add(u.spec.key), s = !0);
  if (!s) return n ?? r.layout;
  const l = hi(r), c = l.filter((u) => o.has(u));
  return fi(e, l, c, r.frozenKeys, n == null ? void 0 : n.widths);
}
function $m(n, e) {
  const t = yn(e, n);
  return yn(e, {
    mode: "all",
    order: [],
    visible: null,
    frozen: [...t.frozenKeys],
    ...n != null && n.widths ? { widths: n.widths } : {}
  }).layout;
}
function Lm(n) {
  const e = new Set(n.lockedKeys), t = new Set(n.frozenKeys), r = [], i = [], o = [];
  for (const l of n.ordered) {
    const c = l.spec.key;
    e.has(c) ? r.push(l) : t.has(c) ? i.push(l) : o.push(l);
  }
  const s = [];
  return r.length > 0 && s.push({ zone: "locked", label: "Always", columns: r }), i.length > 0 && s.push({ zone: "frozen", label: "Frozen", columns: i }), o.length > 0 && s.push({ zone: "rest", label: "Columns", columns: o }), s;
}
function si(n, e) {
  return n.ordered.find((r) => r.spec.key === e) ? n.lockedKeys.includes(e) ? "locked" : n.frozenKeys.includes(e) ? "frozen" : "rest" : null;
}
function Rr(n, e) {
  const t = si(n, e);
  if (!t) return [];
  if (t === "locked") return [...n.lockedKeys];
  const r = new Set(n.lockedKeys), i = new Set(n.frozenKeys), o = hi(n);
  return t === "frozen" ? o.filter((s) => i.has(s)) : o.filter((s) => !r.has(s) && !i.has(s));
}
function Pm(n, e, t) {
  if (!e || !t || e === t) return -1;
  const r = si(n, e), i = si(n, t);
  if (!r || r !== i || r === "locked") return -1;
  const o = Rr(n, e), s = o.indexOf(e), l = o.indexOf(t);
  return s < 0 || l < 0 || s === l ? -1 : l;
}
function zm(n, e, t) {
  const r = Rr(n, e), i = r.indexOf(e);
  return i < 0 || t < 0 || t >= r.length || i === t ? 0 : t > i ? 1 : -1;
}
function Om(n, e, t, r) {
  const i = yn(e, n);
  if (!t || !r || t === r) return n ?? i.layout;
  const o = si(i, t), s = si(i, r);
  if (!o || o !== s || o === "locked") return n ?? i.layout;
  const l = Rr(i, t), c = l.indexOf(t), u = l.indexOf(r);
  if (c < 0 || u < 0 || c === u) return n ?? i.layout;
  const a = [...l];
  a.splice(c, 1), a.splice(u, 0, t);
  const d = new Set(i.lockedKeys), f = new Set(i.frozenKeys);
  let h = 0;
  const m = hi(i).map((b) => (o === "frozen" ? f.has(b) : !d.has(b) && !f.has(b)) ? a[h++] : b), y = new Set(i.visibleKeys), v = m.filter((b) => y.has(b));
  return fi(e, m, v, i.frozenKeys, n == null ? void 0 : n.widths);
}
function ry(n, e, t, r) {
  const i = yn(e, n), o = i.ordered.find((u) => u.spec.key === t);
  if (!o || o.spec.locked) return n ?? i.layout;
  const s = Rr(i, t), l = s.indexOf(t), c = l + r;
  return l < 0 || c < 0 || c >= s.length ? n ?? i.layout : Om(n, e, t, s[c]);
}
function iy(n, e, t, r) {
  const i = yn(e, n), o = i.ordered.find((c) => c.spec.key === t);
  if (!o || !o.spec.identity || o.spec.locked || !o.visible || o.frozen === r) return n ?? i.layout;
  const s = new Set(i.frozenKeys);
  r ? s.add(t) : s.delete(t);
  const l = hi(i);
  return fi(e, l, i.visibleKeys, [...s], n == null ? void 0 : n.widths);
}
function oy(n, e) {
  const t = yn(e, n), r = gs(e).map((s) => s.key), i = new Set(t.visibleKeys), o = r.filter((s) => i.has(s));
  return fi(e, r, o, t.frozenKeys, n == null ? void 0 : n.widths);
}
function Fm() {
  return {
    id: rn,
    name: Ar,
    builtin: !0,
    layout: { mode: "all", order: [], visible: null, frozen: [] }
  };
}
function Bm(n) {
  return [Fm(), ...n.presets.map((e) => ({ ...e, layout: Ui(e.layout) }))];
}
function Hm(n) {
  return Bm({ presets: [...n] });
}
let gl = 0;
function Km(n) {
  const e = new Set(n.presets.map((r) => r.id));
  let t;
  do
    gl += 1, t = `preset-${Date.now().toString(36)}-${gl.toString(36)}`;
  while (e.has(t));
  return t;
}
function _m(n, e, t = {}) {
  const r = n.trim();
  if (!r) return "Enter a preset name.";
  const i = r.toLowerCase();
  if (i === Ar.toLowerCase())
    return `“${Ar}” is reserved for the built-in view.`;
  if (!t.allowExistingUpdate) {
    const o = e.find((s) => s.id !== t.excludeId && s.name.trim().toLowerCase() === i);
    if (o) return `A preset named “${o.name}” already exists.`;
  }
  return null;
}
function sy(n, e, t, r) {
  const i = e.trim();
  if (!i || i.toLowerCase() === Ar.toLowerCase())
    return { store: n, preset: null };
  const o = i.toLowerCase(), s = n.presets.find((a) => a.name.trim().toLowerCase() === o), c = {
    id: (s == null ? void 0 : s.id) ?? (r && r !== rn && !n.presets.some((a) => a.id === r) ? r : Km(n)),
    name: i,
    layout: Ui(t)
  }, u = s ? n.presets.map((a) => a.id === s.id ? c : a) : [...n.presets, c];
  return { store: { ...n, presets: u }, preset: c };
}
function ly(n, e, t) {
  const r = t.trim();
  if (!r || e === rn || r.toLowerCase() === Ar.toLowerCase()) return n;
  const i = n.presets.find((s) => s.id === e);
  if (!i) return n;
  const o = r.toLowerCase();
  return n.presets.some((s) => s.id !== e && s.name.trim().toLowerCase() === o) || i.name === r ? n : { ...n, presets: n.presets.map((s) => s.id === e ? { ...s, name: r } : s) };
}
function cy(n, e) {
  return e === rn || !n.presets.some((t) => t.id === e) ? n : {
    ...n,
    presets: n.presets.filter((t) => t.id !== e),
    activePresetId: n.activePresetId === e ? null : n.activePresetId
  };
}
function ay(n, e, t) {
  if (e === rn) {
    const o = $m(n.layout, t);
    return { ...n, layout: yl(o), activePresetId: rn };
  }
  const r = n.presets.find((o) => o.id === e);
  if (!r) return n;
  const i = yn(t, r.layout).layout;
  return { ...n, layout: yl(i), activePresetId: e };
}
function yl(n) {
  const { widths: e, ...t } = n;
  return t;
}
function jm(n) {
  if (!n || n.builtin) return;
  const e = Ir(n.layout.widths);
  return e ? { ...e } : void 0;
}
function Wm(n, e) {
  if (!n && !e) return !0;
  if (!n || !e) return !1;
  const t = Object.keys(n), r = Object.keys(e);
  if (t.length !== r.length) return !1;
  for (const i of t) if (n[i] !== e[i]) return !1;
  return !0;
}
function bl(n) {
  return JSON.stringify({
    mode: n.mode,
    order: n.mode === "all" ? [] : n.order,
    visible: n.mode === "all" ? null : n.visible,
    frozen: n.frozen
  });
}
function uy(n, e, t, r) {
  const i = n.layout;
  if (i.mode === "all") return rn;
  const o = bl(i), s = Ir(r);
  for (const l of e) {
    if (l.builtin || l.id === rn) continue;
    const c = yn(t, l.layout).layout;
    if (c.mode === "custom" && bl(c) === o && Wm(jm(l), s))
      return l.id;
  }
  return null;
}
function qm(n, e) {
  const t = e.trim().toLowerCase();
  return t ? n.filter((r) => `${r.label} ${r.group ?? ""} ${r.key} ${r.description ?? ""}`.toLowerCase().includes(t)) : [...n];
}
function dy(n) {
  var r;
  const e = [], t = /* @__PURE__ */ new Map();
  for (const i of n) {
    const o = ((r = i.group) == null ? void 0 : r.trim()) || "Columns";
    let s = t.get(o);
    s || (s = { group: o, columns: [] }, t.set(o, s), e.push(s)), s.columns.push(i);
  }
  return e;
}
const Fo = () => ({
  version: ms,
  layout: null,
  activePresetId: null,
  presets: []
});
function fy() {
  return Fo();
}
function vl(n) {
  if (!n || typeof n != "object" || Array.isArray(n)) return null;
  const e = n, t = e.mode === "all" || e.mode === "custom" ? e.mode : null;
  if (!t) return null;
  const r = (c) => Array.isArray(c) ? c.filter((u) => typeof u == "string" && u.length > 0) : [], i = t === "all" ? [] : r(e.order), o = t === "all" ? null : r(e.visible), s = r(e.frozen), l = Ir(e.widths);
  return t === "custom" && !Array.isArray(e.visible) ? null : {
    mode: t,
    order: i,
    visible: o,
    frozen: s,
    ...l ? { widths: l } : {}
  };
}
function hy(n) {
  let e = n;
  if (typeof n == "string")
    try {
      e = JSON.parse(n);
    } catch {
      return Fo();
    }
  if (!e || typeof e != "object" || Array.isArray(e)) return Fo();
  const t = e, r = vl(t.layout), i = [], o = /* @__PURE__ */ new Set([rn]);
  if (Array.isArray(t.presets))
    for (const c of t.presets) {
      if (!c || typeof c != "object") continue;
      const u = c;
      if (typeof u.id != "string" || !u.id || o.has(u.id) || typeof u.name != "string" || !u.name.trim() || u.name.trim().toLowerCase() === Ar.toLowerCase()) continue;
      const a = vl(u.layout);
      a && (o.add(u.id), i.push({ id: u.id, name: u.name.trim(), layout: a }));
    }
  const s = t.activePresetId, l = typeof s == "string" && (s === rn || i.some((c) => c.id === s)) ? s : null;
  return { version: ms, layout: r, activePresetId: l, presets: i };
}
function py(n) {
  const e = {
    version: ms,
    layout: n.layout ? Ui(n.layout) : null,
    activePresetId: n.activePresetId ?? null,
    presets: n.presets.map((t) => ({ id: t.id, name: t.name, layout: Ui(t.layout) }))
  };
  return JSON.stringify(e);
}
function my(n) {
  var o, s;
  const e = (l) => encodeURIComponent(l || ""), t = e(((o = n.userId) == null ? void 0 : o.trim()) || "local"), r = e(((s = n.projectId) == null ? void 0 : s.trim()) || "none"), i = e(n.gridKey.trim());
  return `${Rm}:${t}:${r}:${i}`;
}
function gy(n, e, t) {
  if (!n || e.length === 0 || t.length === 0) return;
  const r = Math.max(0, Math.min(e.length - 1, Math.trunc(n[0]))), i = Math.max(0, Math.min(e.length - 1, Math.trunc(n[1]))), o = Math.min(r, i), s = Math.max(r, i), l = new Set(e.slice(o, s + 1)), c = [];
  if (t.forEach((d, f) => {
    l.has(d) && c.push(f);
  }), c.length === 0) return;
  const u = c[0], a = c[c.length - 1];
  if (a - u + 1 === c.length) {
    for (let d = u; d <= a; d++)
      if (!l.has(t[d])) return;
    return [u, a];
  }
}
function Vm({
  model: n,
  query: e,
  onQueryChange: t
}) {
  const { resolved: r, moveColumn: i, reorderColumn: o } = n, s = S(null), l = Ye(() => new Set(r.lockedKeys), [r.lockedKeys]), c = Ye(() => new Set(r.frozenKeys), [r.frozenKeys]), u = r.visibleKeys.length, a = r.hiddenCount, d = Ye(() => Lm(r), [r]), f = Ye(() => {
    if (!e.trim()) return d;
    const w = new Set(
      qm(r.ordered.map((R) => R.spec), e).map((R) => R.key)
    );
    return d.map((R) => ({ ...R, columns: R.columns.filter((L) => w.has(L.spec.key)) })).filter((R) => R.columns.length > 0);
  }, [d, r.ordered, e]), h = Z((F, w) => {
    if (l.has(F)) return !1;
    const R = Rr(r, F), L = R.indexOf(F), P = L + w;
    return L >= 0 && P >= 0 && P < R.length;
  }, [l, r]), m = S(/* @__PURE__ */ new Map()), y = S(/* @__PURE__ */ new Map()), v = Z((F) => m.current.get(F) ?? null, []), [b, x] = ne(null), C = Z((F, w) => {
    if (o) {
      o(F, w);
      return;
    }
    const R = Pm(r, F, w);
    R < 0 || x({ key: F, targetIndex: R, lastLayout: null, lastIndex: null });
  }, [o, r]);
  le(() => {
    if (!b || b.lastLayout === r.layout) return;
    const w = Rr(r, b.key).indexOf(b.key);
    if (w < 0) {
      x(null);
      return;
    }
    if (b.lastIndex !== null && w === b.lastIndex) {
      x(null);
      return;
    }
    const R = zm(r, b.key, b.targetIndex);
    if (R === 0) {
      x(null);
      return;
    }
    x({ ...b, lastLayout: r.layout, lastIndex: w }), i(b.key, R);
  }, [b, r, i]);
  const [k, N] = ne(null);
  le(() => {
    if (!k) return;
    const F = y.current.get(k);
    if (!F) {
      N(null);
      return;
    }
    F.focus({ preventScroll: !0 }), N(null);
  }, [k, r.visibleKeys]);
  const T = Ye(() => f.flatMap(
    (F) => F.columns.map((w) => ({
      key: w.spec.key,
      zone: F.zone,
      draggable: !l.has(w.spec.key)
    }))
  ), [f, l]), O = pm({
    rows: T,
    rowElement: v,
    onReorder: C
  });
  return /* @__PURE__ */ I("div", { className: "space-y-3", "data-glide-column-panel": !0, children: [
    /* @__PURE__ */ I("div", { className: "flex flex-wrap items-center gap-2", children: [
      /* @__PURE__ */ I("div", { className: "relative min-w-[180px] flex-1", children: [
        /* @__PURE__ */ p(Gr, { className: "pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[color:var(--ui-text-faint)]", "aria-hidden": !0 }),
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
            className: `w-full pl-8 pr-8 ${ei("sm")}`,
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
            children: /* @__PURE__ */ p(ir, { className: "w-3.5 h-3.5", "aria-hidden": !0 })
          }
        )
      ] }),
      /* @__PURE__ */ I("div", { className: "flex flex-wrap items-center gap-1", "data-glide-reset-actions": !0, children: [
        /* @__PURE__ */ p(
          At,
          {
            variant: "subtle",
            size: "minimal",
            onClick: () => n.showAll(),
            disabled: a === 0 && r.layout.mode === "all",
            icon: /* @__PURE__ */ p(Ai, { className: "w-3.5 h-3.5 shrink-0", "aria-hidden": !0 }),
            children: "Show all columns"
          }
        ),
        /* @__PURE__ */ p(
          At,
          {
            variant: "subtle",
            size: "minimal",
            onClick: () => n.resetOrder(),
            icon: /* @__PURE__ */ p(Xr, { className: "w-3.5 h-3.5 shrink-0", "aria-hidden": !0 }),
            children: "Reset order"
          }
        ),
        n.canResetWidths && /* @__PURE__ */ p(
          At,
          {
            variant: "subtle",
            size: "minimal",
            onClick: () => n.resetWidths(),
            icon: /* @__PURE__ */ p(Xr, { className: "w-3.5 h-3.5 shrink-0", "aria-hidden": !0 }),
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
        children: f.length === 0 ? /* @__PURE__ */ p("p", { className: "px-3 py-6 text-center text-xs text-[color:var(--ui-text-muted)]", "data-glide-column-search-empty": !0, children: e.trim() ? `No columns match “${e.trim()}”.` : "No columns." }) : f.map((F) => /* @__PURE__ */ I(dt.Fragment, { children: [
          /* @__PURE__ */ p(
            "div",
            {
              "data-glide-zone": F.zone,
              className: "bg-[var(--ui-card-band)] px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-[color:var(--ui-text-faint)]",
              children: F.label
            }
          ),
          F.columns.map((w) => {
            const R = w.spec.key, L = w.spec.label, P = w.visible, W = l.has(R), V = c.has(R), ae = P && u <= 1, ce = O.draggingKey === R;
            return /* @__PURE__ */ I(
              "div",
              {
                ref: (ie) => {
                  ie ? m.current.set(R, ie) : m.current.delete(R);
                },
                "data-glide-order-row": R,
                "data-glide-column-row": R,
                "data-column-zone": F.zone,
                "data-column-visible": P ? "true" : "false",
                "data-dragging": ce ? "true" : void 0,
                "data-drop-target": O.draggingKey && O.overKey === R ? "true" : void 0,
                style: O.rowStyle(R),
                className: `flex items-center gap-2 px-2.5 py-1.5 text-xs hover:bg-[var(--ui-item-hover-bg)] ${ce ? "z-30 opacity-80 shadow-lg bg-[var(--ui-card-bg)]" : P ? "" : "opacity-60"}`,
                children: [
                  W ? /* @__PURE__ */ p("span", { className: "w-6 shrink-0", "aria-hidden": !0 }) : /* @__PURE__ */ p(
                    dm,
                    {
                      ref: (ie) => {
                        ie ? y.current.set(R, ie) : y.current.delete(R);
                      },
                      label: L,
                      ...O.gripProps(R),
                      onKeyDown: (ie) => {
                        if (ie.key !== "ArrowUp" && ie.key !== "ArrowDown") return;
                        ie.preventDefault(), ie.stopPropagation();
                        const _ = ie.key === "ArrowUp" ? -1 : 1;
                        h(R, _) && (i(R, _), N(R));
                      }
                    }
                  ),
                  W ? /* @__PURE__ */ I("span", { className: "flex min-w-0 flex-1 items-center gap-1.5 font-medium text-[color:var(--ui-text-strong)]", children: [
                    /* @__PURE__ */ p("span", { className: "truncate", title: L, children: L }),
                    w.spec.group && /* @__PURE__ */ p("span", { className: "shrink-0 text-[10px] font-normal text-[color:var(--ui-text-faint)]", children: w.spec.group })
                  ] }) : /* @__PURE__ */ p(
                    Gl,
                    {
                      variant: "plain",
                      checked: P,
                      disabled: ae,
                      onChange: (ie) => n.toggleColumn(R, ie),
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
                    /* @__PURE__ */ p(qa, { className: "w-3 h-3", "aria-hidden": !0 }),
                    " Pinned"
                  ] }) : w.spec.identity && /* @__PURE__ */ p(
                    At,
                    {
                      variant: "subtle",
                      size: "minimal",
                      iconOnly: !0,
                      active: V,
                      disabled: !P,
                      onClick: () => n.setFrozen(R, !V),
                      "aria-label": V ? `Unfreeze ${L}` : `Freeze ${L}`,
                      title: V ? `Unfreeze ${L}` : `Freeze ${L}`,
                      children: V ? /* @__PURE__ */ p(Va, { className: "w-3.5 h-3.5", "aria-hidden": !0 }) : /* @__PURE__ */ p(Ya, { className: "w-3.5 h-3.5", "aria-hidden": !0 })
                    }
                  )
                ]
              },
              R
            );
          })
        ] }, F.zone))
      }
    )
  ] });
}
function Ea(n) {
  const e = Hm(n.presets), t = n.resolved.layout;
  let r = n.activePresetId ?? null;
  r === rn && t.mode !== "all" && (r = null), r === null && t.mode === "all" && (r = rn);
  const i = r ? e.find((o) => o.id === r) ?? null : null;
  return i ? { presets: e, activeId: i.id, label: i.name } : { presets: e, activeId: null, label: "Custom" };
}
function Ym(n, e, t) {
  const r = n.trim(), i = r.toLowerCase(), o = e.find((s) => s.builtin && s.name.trim().toLowerCase() === i);
  return o && o.id !== rn ? `“${o.name}” is reserved for the built-in view.` : _m(r, e, { excludeId: t });
}
function Jm({ open: n, onClose: e, model: t, theme: r }) {
  const i = Qt(), o = r ?? (i == null ? void 0 : i.mode) ?? "dark", { specs: s, resolved: l, presets: c, activePresetId: u, canResetWidths: a } = t, [d, f] = ne(""), [h, m] = ne(!1), y = S(null), v = S(0), b = Ye(
    () => Ea(t),
    [t.resolved, t.presets, t.activePresetId]
  ), x = l.hiddenCount, C = l.visibleKeys.length, k = Ye(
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
  const N = Z((P) => {
    m(P), P || (y.current = null);
  }, []), T = Z((P) => {
    t.applyPreset(P);
  }, [t]), O = Z(() => {
    v.current += 1;
    const P = `draft-view-${Date.now().toString(36)}-${v.current}`;
    return y.current = P, P;
  }, []), F = Z((P, W) => {
    const V = b.presets.find((ie) => ie.id === P);
    if (V && (V.builtin || V.id === rn))
      return "Built-in views cannot be renamed.";
    const ae = P === y.current && !V, ce = Ym(W, b.presets, ae ? null : P);
    if (ce) return ce;
    ae ? (y.current = null, t.savePreset(W.trim())) : t.renamePreset(P, W.trim());
  }, [b.presets, t]), w = Z((P) => {
    const W = b.presets.find((V) => V.id === P);
    !W || W.builtin || P === rn || t.deletePreset(P);
  }, [b.presets, t]), R = /* @__PURE__ */ I(hd, { children: [
    /* @__PURE__ */ p(
      "span",
      {
        className: "mr-auto text-[11px] text-[color:var(--ui-text-muted)]",
        "data-glide-hidden-count": x,
        children: x > 0 ? `${x} hidden · ${C} of ${s.length} columns shown` : `${s.length} column${s.length === 1 ? "" : "s"} shown`
      }
    ),
    /* @__PURE__ */ p(jr, { variant: "hero", onClick: e, children: "Done" })
  ] }), L = /* @__PURE__ */ I(
    At,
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
        /* @__PURE__ */ p(xn, { className: "w-3 h-3 shrink-0 text-[color:var(--ui-text-faint)]", "aria-hidden": !0 })
      ]
    }
  );
  return /* @__PURE__ */ p(
    sc,
    {
      open: n,
      onClose: e,
      title: "Columns",
      icon: /* @__PURE__ */ p(Nl, { className: "w-4 h-4" }),
      width: "max-w-[640px]",
      theme: r,
      footer: R,
      children: /* @__PURE__ */ I("div", { className: "p-4 sm:p-5 space-y-3", "data-glide-column-manager": !0, children: [
        /* @__PURE__ */ I("div", { className: "flex flex-wrap items-center gap-2", "data-glide-manager-view": !0, children: [
          /* @__PURE__ */ p("span", { className: "text-xs font-medium text-[color:var(--ui-text-muted)]", children: "View" }),
          /* @__PURE__ */ p(
            dd,
            {
              open: h,
              onClose: N,
              items: k,
              activeId: b.activeId ?? "",
              onSelect: T,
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
          Vm,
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
function xl() {
  const n = ai(Uo());
  return /* @__PURE__ */ p(at.Separator, { className: n.separator });
}
function yy({
  model: n,
  extraItems: e,
  reveal: t = !1,
  compact: r = !1,
  theme: i,
  align: o = "left",
  presenceAnchor: s,
  className: l = "",
  label: c = "View columns",
  testId: u
}) {
  const a = Qt(), d = i ?? ((a == null ? void 0 : a.mode) === "dark" ? "dark" : "light"), f = d === "dark" ? "dark" : "light", [h, m] = ne(!1), [y, v] = ne(!1), b = S(null), { resolved: x, canResetWidths: C } = n, k = x.hiddenCount, N = Ye(
    () => Ea(n),
    [n.resolved, n.presets, n.activePresetId]
  ), T = N.presets, O = N.activeId, F = k > 0 ? /* @__PURE__ */ p(
    "span",
    {
      "data-glide-hidden-count": !0,
      className: "ml-1 inline-flex min-w-4 items-center justify-center rounded-full bg-[var(--ui-item-active-bg)] px-1 text-[10px] font-semibold tabular-nums text-[color:var(--ui-text-strong)]",
      children: k
    }
  ) : null, w = k > 0 ? `${c} — ${k} hidden` : c, R = Z(() => {
    m(!1), v(!0);
  }, []), L = Z(() => {
    var V;
    const W = (V = b.current) == null ? void 0 : V.querySelector('button, [role="button"]');
    W == null || W.focus(), R();
  }, [R]), P = t ? /* @__PURE__ */ I(
    At,
    {
      theme: f,
      variant: "subtle",
      title: w,
      "aria-label": w,
      icon: /* @__PURE__ */ p(Ai, { className: "w-3.5 h-3.5 shrink-0" }),
      collapse: k === 0,
      revealOnHover: k === 0,
      ...s ? { "data-presence-anchor": s } : {},
      children: [
        "View",
        F,
        /* @__PURE__ */ p(xn, { className: "w-3 h-3 shrink-0 text-[color:var(--ui-text-faint)]" })
      ]
    }
  ) : /* @__PURE__ */ I(
    At,
    {
      theme: f,
      variant: "subtle",
      size: "minimal",
      title: w,
      "aria-label": w,
      icon: /* @__PURE__ */ p(Ai, { className: "w-3.5 h-3.5 shrink-0" }),
      ...s ? { "data-presence-anchor": s } : {},
      children: [
        "View",
        F,
        /* @__PURE__ */ p(xn, { className: "w-3 h-3 shrink-0 text-[color:var(--ui-text-faint)]" })
      ]
    }
  );
  return /* @__PURE__ */ I("span", { ref: b, className: `inline-flex ${l}`, "data-glide-view-menu": r ? "compact" : void 0, "data-testid": u, children: [
    /* @__PURE__ */ I(
      di,
      {
        open: h,
        onOpenChange: m,
        width: "w-64",
        theme: d,
        align: o,
        trigger: P,
        children: [
          /* @__PURE__ */ p(
            mr,
            {
              onClick: L,
              icon: /* @__PURE__ */ p(Nl, { className: "w-3.5 h-3.5 shrink-0" }),
              trailing: k > 0 ? /* @__PURE__ */ I("span", { "data-glide-hidden-count": !0, className: "text-[10px] tabular-nums text-[color:var(--ui-text-faint)]", children: [
                k,
                " hidden"
              ] }) : void 0,
              children: "Manage columns…"
            }
          ),
          /* @__PURE__ */ p(
            mr,
            {
              onClick: () => {
                n.showAll(), m(!1);
              },
              disabled: k === 0 && x.layout.mode === "all",
              icon: /* @__PURE__ */ p(Ai, { className: "w-3.5 h-3.5 shrink-0" }),
              children: "Show all columns"
            }
          ),
          /* @__PURE__ */ p(
            mr,
            {
              onClick: () => {
                n.resetOrder(), C && n.resetWidths(), m(!1);
              },
              icon: /* @__PURE__ */ p(Xr, { className: "w-3.5 h-3.5 shrink-0" }),
              children: C ? "Reset order & widths" : "Reset order"
            }
          ),
          /* @__PURE__ */ p(xl, {}),
          /* @__PURE__ */ p(ic, { id: "glide-column-views", label: "Column views", width: "w-64", children: T.map((W) => {
            const V = O === W.id;
            return /* @__PURE__ */ p(
              mr,
              {
                selected: V,
                onClick: () => {
                  n.applyPreset(W.id), m(!1);
                },
                trailing: V ? /* @__PURE__ */ p(Dr, { className: "w-3.5 h-3.5 shrink-0" }) : void 0,
                children: W.name
              },
              W.id
            );
          }) }),
          e ? /* @__PURE__ */ I(bt, { children: [
            /* @__PURE__ */ p(xl, {}),
            e
          ] }) : null
        ]
      }
    ),
    /* @__PURE__ */ p(
      Jm,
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
  rn as ALL_COLUMNS_PRESET_ID,
  Ar as ALL_COLUMNS_PRESET_NAME,
  At as Button,
  Xg as CardSection,
  Yo as CheckMark,
  Gl as Checkbox,
  $g as Checklist,
  Wg as ChromeHeader,
  jg as ContentRow,
  kg as ContextMenu,
  Cg as ContextMenuDivider,
  Sg as ContextMenuItem,
  Ng as ContextMenuSub,
  ka as DRAG_ACTIVATION_DISTANCE,
  Lu as DROPDOWN_MAX_HEIGHT,
  Dg as DatePicker,
  Eg as DialogProvider,
  dm as DragGrip,
  mr as DropdownItem,
  di as DropdownMenu,
  ic as DropdownSubmenu,
  Jo as DropdownThemeContext,
  rm as FONTS,
  Pg as FloatingChrome,
  Rg as FloatingToggle,
  om as FontMenu,
  Ug as FormatToolbar,
  Rm as GLIDE_COLUMN_STORE_PREFIX,
  ms as GLIDE_COLUMN_STORE_VERSION,
  Jm as GlideColumnManagerDialog,
  yy as GlideViewMenu,
  qe as IS_COARSE,
  Au as IS_TOUCH_CAPABLE,
  dd as ItemManagerDropdown,
  Ag as LongPressMenuProvider,
  qn as MORPH_EASE,
  jt as MORPH_MS,
  _o as MORPH_OPACITY_MS,
  ui as MenuHighlightContext,
  tc as MenuSearchContext,
  sc as Modal,
  hd as ModalFooter,
  jr as ModalFooterButton,
  Qg as MorphActionField,
  gm as MorphSearchField,
  Ul as NO_SELECTION_IDS,
  Gg as NumberInput,
  Zg as PickerField,
  fg as PopoutWindowContext,
  Jg as RICH_TEXT_STATE_IDLE,
  Lg as RadioList,
  nm as RichTextEditor,
  cm as SCRUB_PX_PER_STEP,
  Cm as SearchMenu,
  _g as SectionHeader,
  Kg as Seg,
  Bi as SelectionCheck,
  Jl as SelectionContext,
  Ql as SelectionFooter,
  qg as StructureControls,
  Qo as SubmenuContext,
  wg as TAB_PILL,
  Bd as TB_BTN,
  wi as TB_BTN_ICON,
  Hd as TB_DANGER,
  dc as TB_DIVIDER,
  Kd as TB_INPUT,
  Hg as TB_NUM,
  jd as TB_PICKER,
  zg as TB_ROW_LABEL,
  _d as TB_SEG,
  Og as TB_TOGGLE,
  Bg as TB_TOGGLE_OFF,
  Fg as TB_TOGGLE_ON,
  Xl as TabFace,
  vg as ThemeProvider,
  xg as ThemeScope,
  Jp as Token,
  Yp as TokenChipView,
  ki as ToolButton,
  fr as Tooltip,
  jo as ZOOM_FROM,
  uy as activeGlideColumnPresetId,
  ay as applyGlideColumnPreset,
  km as buildSearchMenuRows,
  Fm as builtInAllColumnsPreset,
  Hu as buttonCloudOf,
  ym as canEditRecordItem,
  hs as clampNumber,
  $u as cloneOverlayClose,
  q as coarsePx,
  vm as composeEditedMultiText,
  Ju as countHidden,
  pl as defaultGlideColumnLayout,
  cy as deleteGlideColumnPreset,
  fy as emptyGlideColumnStore,
  Yg as escapeHtml,
  hl as formatPickerValues,
  Al as getCoarseScale,
  ai as getDropdownClasses,
  yg as getHardwareKeyboard,
  gg as getLastPointerType,
  Bm as glideColumnPresetList,
  Pm as glideColumnReorderTargetIndex,
  my as glideColumnStoreKey,
  Rr as glideColumnZoneKeys,
  si as glideColumnZoneOfKey,
  Lm as glideColumnZones,
  _m as glidePresetNameError,
  jm as glidePresetWidths,
  dy as groupGlideColumns,
  As as groupSelectionState,
  Mm as hasPickerMatch,
  ei as inputCls,
  fm as isDragActivated,
  fn as isImeConfirm,
  kd as isInteractiveElement,
  hg as isPhoneViewport,
  Eo as isTouchLike,
  dl as lastPickerSegment,
  wm as matchSearchItem,
  Wl as menuAttributesOf,
  to as menuThemeOf,
  ry as moveGlideColumn,
  al as nearestDragTarget,
  Ll as nearestOverlayOrigin,
  zm as nextGlideColumnMove,
  gs as normalizeGlideColumnSpecs,
  xa as normalizeSpaces,
  sn as orderByCatalogue,
  vr as overlayMorphEnabled,
  hy as parseGlideColumnStore,
  xm as parseSearchTags,
  Em as pickerCommittedKeys,
  Wn as pickerItemKey,
  Ta as pickerItemLabel,
  Nm as pickerSegments,
  Du as playOverlayClose,
  Ru as playOverlayOpen,
  sl as preprocessTokenHtml,
  Hm as presetListFor,
  gy as remapGlideSpan,
  ly as renameGlideColumnPreset,
  Om as reorderGlideColumn,
  oy as resetGlideColumnOrder,
  yn as resolveGlideColumns,
  yr as resolvePickerSegment,
  fl as resolvePickerText,
  bm as resolveRecordEdit,
  ny as revealGlideColumns,
  In as revealRowInScroller,
  Ol as safeAreaInsets,
  Qn as sameSelection,
  Wp as sanitizeRichText,
  sy as saveGlideColumnPreset,
  am as scrubbedValue,
  qm as searchGlideColumns,
  Na as searchMenuContent,
  Bu as segModeOf,
  py as serializeGlideColumnStore,
  pg as setCoarseScale,
  iy as setGlideColumnFrozen,
  Ms as setSelected,
  $m as showAllGlideColumns,
  ey as snapshotGlideColumnLayout,
  lm as steppedValue,
  Vg as stripRichText,
  qp as stripTokenWrappers,
  ty as toggleGlideColumn,
  Yu as toggleSelected,
  Am as unknownPickerValues,
  mg as useCoarse,
  eo as useCoarseItemTap,
  ut as useCoarseScale,
  jn as useCoarseSize,
  Ko as useCurrentDocument,
  ci as useCurrentWindow,
  Tg as useDialog,
  Fl as useDropdownPosition,
  Uo as useDropdownTheme,
  bg as useHardwareKeyboard,
  lc as useInputSize,
  Xo as useItemSize,
  Qt as useKitTheme,
  Iu as useLastPointerType,
  Mg as useLongPressOptOut,
  Zo as useMenuHighlight,
  ld as useMenuSearch,
  Zi as useOverlayMorph,
  Ho as usePopoutWindow,
  $r as usePortalTarget,
  ql as useRevealRowOnOpen,
  Yl as useSelection,
  Uu as useSelectionContext,
  Fd as useSlidingPill,
  Ig as useTouchMode,
  pm as useVerticalDragReorder,
  hm as verticalDragTransforms,
  zl as visualViewportBox
};
