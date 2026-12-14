"use client";
import { jsx as p, jsxs as A, Fragment as mt } from "react/jsx-runtime";
import rt, { useContext as ln, createContext as an, useState as ie, useEffect as ce, useRef as w, useCallback as le, useLayoutEffect as Ge, useMemo as ct, useId as vr, useImperativeHandle as vs } from "react";
import * as Ue from "@radix-ui/react-dropdown-menu";
import { Minus as Aa, Check as Er, Search as Yr, X as sr, Pencil as Ra, CopyPlus as ws, Trash2 as Fi, RotateCcw as ks, Plus as fi, ChevronRight as Ur, ChevronLeft as Ss, ArrowUp as Ia, ArrowDown as Da, ChevronDown as Nn, Underline as $a, Strikethrough as La, RemoveFormatting as Pa, Link as Oa, ChevronUp as za, Anchor as Fa } from "lucide-react";
import { computePosition as Ba, offset as Ns, flip as Cs, shift as Ts, size as Ha, useFloating as _a, autoUpdate as ja } from "@floating-ui/react-dom";
import * as Dn from "@radix-ui/react-dialog";
import { createPortal as hi, flushSync as Wa } from "react-dom";
import { mergeAttributes as qa, ReactNodeViewRenderer as Ka, NodeViewWrapper as Va, useEditor as Ja, EditorContent as Ya } from "@tiptap/react";
import { PluginKey as sn, Plugin as gn, Selection as Un, TextSelection as Gt, NodeSelection as er, AllSelection as Ua } from "@tiptap/pm/state";
import { DecorationSet as Dr, Decoration as Ga } from "@tiptap/pm/view";
import Xa from "@tiptap/starter-kit";
import Qa from "@tiptap/extension-placeholder";
import { TextStyle as Za, FontFamily as ec, FontSize as tc } from "@tiptap/extension-text-style";
import nc from "@tiptap/extension-color";
import rc from "@tiptap/extension-link";
import ic from "@tiptap/extension-underline";
import oc from "@tiptap/suggestion";
import { Mention as sc } from "@tiptap/extension-mention";
import { createRoot as lc } from "react-dom/client";
const ac = "[data-modal-stack]", cc = 'a[href], button, input, select, textarea, [tabindex], [contenteditable="true"], [role="button"], [role="link"], [role="menuitem"], [role="option"], [role="checkbox"], [role="radio"], [role="switch"], [role="tab"]', Bi = 'a[href], button:not(:disabled), input:not(:disabled), select:not(:disabled), textarea:not(:disabled), [tabindex]:not([tabindex="-1"]), [contenteditable="true"]', uc = 2, dc = 4, Gr = /* @__PURE__ */ new WeakMap();
function Xr(n) {
  if (!n || typeof n != "object") return !1;
  const e = n;
  return e.nodeType === 1 && typeof e.closest == "function" && typeof e.querySelectorAll == "function" && !!e.ownerDocument;
}
function _t(n) {
  if (!Xr(n)) return !1;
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
function hn(n) {
  var r;
  if (!_t(n) || !n.isConnected) return !1;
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
function In(n, e) {
  if (!hn(n)) return !1;
  try {
    n.focus();
  } catch {
    return !1;
  }
  return e.activeElement === n;
}
function Hi(n) {
  if (!_t(n) || !n.isConnected) return { next: [], prev: [] };
  const e = n.ownerDocument, t = Array.from(e.querySelectorAll(Bi)).filter((o) => _t(o) && o !== n && !n.contains(o) && hn(o)), r = [], i = [];
  for (const o of t) {
    const s = n.compareDocumentPosition(o);
    s & dc ? r.push(o) : s & uc && i.unshift(o);
  }
  return { next: r, prev: i };
}
function fc(n) {
  let e = null;
  if (Xr(n))
    e = n;
  else if (n && typeof n == "object") {
    const r = n.parentElement;
    Xr(r) && (e = r);
  }
  if (!e) return null;
  const t = e.closest(cc);
  return _t(t) ? t : _t(e) ? e : null;
}
function hc(n) {
  return Gr.get(n);
}
function pc() {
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
function Mr(n) {
  let e = n ? hc(n) : void 0;
  if (e || (e = pc(), n && Gr.set(n, e)), !n || typeof n.addEventListener != "function" || e.installed) return e;
  e.installed = !0;
  const t = (l) => ({
    el: l,
    seq: ++e.seq,
    ...Hi(l)
  }), r = (l) => {
    e.lastRestore = null;
    const a = fc(l.target);
    e.pointer = a ? t(a) : null;
  }, i = (l) => {
    const a = l.target;
    _t(a) && a !== n.body && (e.lastRestore = null, e.focused = t(a));
  }, o = () => mc(n);
  n.addEventListener("pointerdown", r, !0), n.addEventListener("click", r, !0), n.addEventListener("focusin", i, !0);
  const s = n.defaultView;
  return s == null || s.addEventListener("pagehide", o), s == null || s.addEventListener("beforeunload", o), e.cleanup = () => {
    n.removeEventListener("pointerdown", r, !0), n.removeEventListener("click", r, !0), n.removeEventListener("focusin", i, !0), s == null || s.removeEventListener("pagehide", o), s == null || s.removeEventListener("beforeunload", o);
  }, e;
}
function mc(n) {
  var t;
  if (!n) return;
  const e = Gr.get(n);
  if (e)
    try {
      (t = e.cleanup) == null || t.call(e);
    } finally {
      e.cleanup = null, e.installed = !1, e.pointer = null, e.focused = null, e.lastRestore = null, Gr.delete(n);
    }
}
typeof document < "u" && Mr(document);
function gc(n, e) {
  var d, f;
  const t = Mr(n), r = (h) => _t(h) && _t(e) && e.contains(h), i = _t(n.activeElement) && !r(n.activeElement) ? n.activeElement : null, o = i && hn(i) ? i : null, s = i ? ((d = t.focused) == null ? void 0 : d.el) === i ? t.focused.seq : ((f = t.pointer) == null ? void 0 : f.el) === i ? t.pointer.seq : 0 : 0, l = [t.pointer, t.focused].filter((h) => !!h && !r(h.el)).sort((h, m) => m.seq - h.seq)[0];
  let a = null, u = [], c = [];
  return l && l.seq > s ? hn(l.el) ? (a = l.el, { next: u, prev: c } = Hi(a)) : (u = l.next, c = l.prev) : o ? (a = o, { next: u, prev: c } = Hi(a)) : l && (u = l.next, c = l.prev), { doc: n, opener: a, next: u, prev: c, openSeq: ++t.openSeq };
}
function yc(n, e) {
  const t = n.doc, r = Mr(t), i = _t(t.activeElement) ? t.activeElement : null, o = !!i && Xr(e) && e.contains(i), s = i && !o && hn(i) ? i : null;
  if (s) {
    const f = r.lastRestore;
    if (!(!!f && f.el === s && n.openSeq < f.openSeq)) return "kept";
  }
  const l = (f) => (r.lastRestore = { el: f, openSeq: n.openSeq }, "restored");
  if (In(n.opener, t)) return l(n.opener);
  for (const f of n.next)
    if (In(f, t)) return l(f);
  for (const f of n.prev)
    if (In(f, t)) return l(f);
  const a = Array.from(t.querySelectorAll(ac)).filter((f) => _t(f) && f.getAttribute("data-state") === "open" && !!f.ownerDocument && f.ownerDocument === t), u = a[a.length - 1] ?? null;
  if (u) {
    const f = Array.from(u.querySelectorAll(Bi)).find(hn) ?? null;
    if (In(f, t)) return l(f);
    if (hn(u) && In(u, t)) return l(u);
  }
  const c = t.querySelector('main, [role="main"]');
  if (_t(c) && hn(c)) {
    if (In(c, t)) return l(c);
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
  const d = Array.from(t.querySelectorAll(Bi)).find(hn) ?? null;
  return In(d, t) ? l(d) : "none";
}
const Qi = an(null), bc = Qi.Provider;
function xc({ value: n, children: e }) {
  return n != null && n.document && Mr(n.document), /* @__PURE__ */ p(bc, { value: n, children: e });
}
const Mp = Object.assign(Qi, {
  Provider: xc
});
function Zi() {
  const n = ln(Qi);
  return n != null && n.document && Mr(n.document), n;
}
function lr() {
  const n = Zi();
  return n ? n.document.body : null;
}
function eo() {
  const n = Zi();
  return n ? n.document : typeof document < "u" ? document : null;
}
function Ar() {
  return Zi() ?? (typeof window < "u" ? window : null);
}
const ar = typeof window < "u", Ye = ar && window.matchMedia("(pointer: coarse)").matches, vc = ar && (window.matchMedia("(any-pointer: coarse)").matches || navigator.maxTouchPoints > 0);
function Ap() {
  return ar && window.matchMedia("(max-width: 600px)").matches;
}
let pi = 0.5;
const wr = /* @__PURE__ */ new Set();
function Rp(n) {
  pi = Math.max(0, Math.min(1, n)), wr.forEach((e) => e());
}
function Es() {
  return pi;
}
function Ip() {
  const [, n] = ie(0);
  return ce(() => {
    const e = () => n((t) => t + 1);
    return wr.add(e), () => {
      wr.delete(e);
    };
  }, []), Ye && pi > 0;
}
function Xe() {
  const [, n] = ie(0);
  return ce(() => {
    const e = () => n((t) => t + 1);
    return wr.add(e), () => {
      wr.delete(e);
    };
  }, []), pi;
}
function H(n, e, t) {
  return Ye ? Math.round(n + (e - n) * t) : n;
}
function Cn(n, e) {
  const t = Xe();
  return Ye && t > 0 ? {
    padding: `${H(n.py, e.py, t)}px ${H(n.px, e.px, t)}px`,
    fontSize: `${H(n.fs, e.fs, t)}px`
  } : { padding: `${n.py}px ${n.px}px`, fontSize: `${n.fs}px` };
}
function Ms() {
  const n = Xe(), e = Ye && n > 0;
  return {
    box: e ? H(28, 36, n) : 20,
    icon: e ? H(16, 20, n) : 14
  };
}
function _i(n) {
  return n === "touch" || n === "pen";
}
let Jn = null;
const ji = /* @__PURE__ */ new Set();
ar && window.addEventListener("pointerdown", (n) => {
  Jn = n.pointerType, ji.forEach((e) => e());
}, !0);
function Dp() {
  return Jn;
}
function wc() {
  const [, n] = ie(0), e = w(Jn);
  return ce(() => {
    const t = () => {
      e.current !== Jn && (e.current = Jn, n((r) => r + 1));
    };
    return ji.add(t), () => {
      ji.delete(t);
    };
  }, []), Jn;
}
const As = ["(any-hover: hover)", "(any-pointer: fine)"];
function Rs() {
  return ar ? As.some((n) => window.matchMedia(n).matches) : !1;
}
let Qr = Rs();
const Wi = /* @__PURE__ */ new Set();
function $o(n) {
  Qr !== n && (Qr = n, Wi.forEach((e) => e()));
}
var xs;
if (ar) {
  const n = () => $o(Rs());
  for (const s of As) {
    const l = window.matchMedia(s);
    (xs = l.addEventListener) == null || xs.call(l, "change", n);
  }
  window.addEventListener("focus", n), document.addEventListener("visibilitychange", n);
  const e = window.setInterval(() => {
    document.visibilityState === "visible" && n();
  }, 2e3);
  window.addEventListener("pagehide", () => window.clearInterval(e)), window.addEventListener("keydown", (s) => {
    s.isComposing || s.keyCode !== 229 && (s.key === "Enter" || s.key === "Backspace" || s.key === "Process" || s.key === "Unidentified" || $o(!0));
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
function $p() {
  return Qr;
}
function Lp() {
  const [, n] = ie(0);
  return ce(() => {
    const e = () => n((t) => t + 1);
    return Wi.add(e), () => {
      Wi.delete(e);
    };
  }, []), Qr;
}
const Mt = 220, En = "cubic-bezier(0.32, 0.72, 0, 1)", to = 170, no = 0.94;
function Is(n, e) {
  return `translate(${e.left - n.left}px, ${e.top - n.top}px) scale(${e.width / n.width}, ${e.height / n.height})`;
}
function Gn(n) {
  return n === !1 || typeof window > "u" ? !1 : !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
function Zr(n, e, t, r) {
  const i = ++n.current, o = e.getBoundingClientRect();
  e.style.transition = "none", e.style.transform = Is(o, t), e.style.transformOrigin = "0 0", e.getBoundingClientRect(), requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      n.current === i && (e.style.transition = `transform ${Mt}ms ${En}, opacity 180ms ease`, e.style.transform = "none", window.setTimeout(() => {
        n.current === i && (e.style.transition = "", e.style.transform = "", e.style.transformOrigin = "", r == null || r());
      }, Mt + 80));
    });
  });
}
function Ds(n, e) {
  const t = e.left + e.width / 2, r = e.top + e.height / 2;
  return {
    x: t < n.left ? 0 : t > n.left + n.width ? 1 : 0.5,
    y: r < n.top ? 0 : r > n.top + n.height ? 1 : 0.5
  };
}
function $s(n, e) {
  const t = (e == null ? void 0 : e()) ?? null;
  if (!t) return { x: 0.5, y: 0.5 };
  const r = n.getBoundingClientRect();
  return Ds({ left: r.left, top: r.top, width: r.width, height: r.height }, t);
}
function kc(n, e, t, r) {
  const i = ++n.current;
  e.style.visibility = "", e.style.pointerEvents = "", e.style.transition = "none", e.style.transformOrigin = "50% 50%", e.style.transform = `scale(${no})`, e.style.opacity = "0", e.getBoundingClientRect(), requestAnimationFrame(() => {
    n.current === i && requestAnimationFrame(() => {
      if (n.current !== i) return;
      const o = $s(e, t);
      e.style.transformOrigin = `${o.x * 100}% ${o.y * 100}%`, e.style.transition = `transform ${Mt}ms ${En}, opacity ${to}ms ease`, e.style.transform = "none", e.style.opacity = "", window.setTimeout(() => {
        n.current === i && (e.style.transition = "", e.style.transform = "", e.style.transformOrigin = "", e.style.opacity = "", r == null || r());
      }, Mt + 60);
    });
  });
}
function Sc(n, e, t, r) {
  const i = ++n.current, o = { transition: e.style.transition, transform: e.style.transform, transformOrigin: e.style.transformOrigin, opacity: e.style.opacity, pointerEvents: e.style.pointerEvents, visibility: e.style.visibility }, s = $s(e, t);
  e.style.transition = `transform ${Mt}ms ${En}, opacity ${to}ms ease`, e.style.transformOrigin = `${s.x * 100}% ${s.y * 100}%`, e.style.transform = `scale(${no})`, e.style.opacity = "0", e.style.pointerEvents = "none", window.setTimeout(() => {
    n.current === i && (e.style.visibility = "hidden", r == null || r(), requestAnimationFrame(() => {
      n.current !== i || e.isConnected || (e.style.transition = o.transition, e.style.transform = o.transform, e.style.transformOrigin = o.transformOrigin, e.style.opacity = o.opacity, e.style.pointerEvents = o.pointerEvents, e.style.visibility = o.visibility);
    }));
  }, Mt + 60);
}
function Nc(n, e, t) {
  const r = n.cloneNode(!0), i = n.getBoundingClientRect(), o = i.width > 0 || i.height > 0 ? i : t ?? i;
  r.setAttribute("data-morph-clone", ""), r.setAttribute("aria-hidden", "true"), r.style.pointerEvents = "none", r.style.position = "fixed", r.style.left = `${o.left}px`, r.style.top = `${o.top}px`, r.style.margin = "0", r.style.visibility = "visible", r.style.transition = "none";
  const s = (e == null ? void 0 : e()) ?? null, l = s ? Ds({ left: o.left, top: o.top, width: o.width, height: o.height }, s) : { x: 0.5, y: 0.5 };
  r.style.transformOrigin = `${l.x * 100}% ${l.y * 100}%`, n.ownerDocument.body.appendChild(r), r.getBoundingClientRect(), requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      r.isConnected && (r.style.transition = `transform ${Mt}ms ${En}, opacity ${to}ms ease`, r.style.transform = `scale(${no})`, r.style.opacity = "0", window.setTimeout(() => {
        r.isConnected && r.remove();
      }, Mt + 60));
    });
  });
}
function mi(n) {
  const e = w(null), [t, r] = ie(!1), i = w(null), o = w(0), s = le((m) => {
    if (n.ref && (n.ref.current = m), m) {
      o.current = 0, e.current = m;
      const x = m.getBoundingClientRect();
      (x.width > 0 || x.height > 0) && (i.current = { left: x.left, top: x.top, width: x.width, height: x.height }), r(!0);
      return;
    }
    const y = e.current, b = ++o.current;
    queueMicrotask(() => {
      b === o.current && e.current === y && (e.current = null, r(!1), !(!y || !n.cloneOnUnmount || !a.current) && y.style.visibility !== "hidden" && Gn(f.current) && Nc(y, c.current, i.current));
    });
  }, []), l = le(() => {
    const m = e.current;
    if (!m || getComputedStyle(m).transform !== "none") return;
    const y = m.getBoundingClientRect();
    (y.width > 0 || y.height > 0) && (i.current = { left: y.left, top: y.top, width: y.width, height: y.height });
  }, []), a = w(n.visible);
  a.current = n.visible;
  const u = w(n.visible), c = w(n.anchor ?? null);
  c.current = n.anchor ?? null;
  const d = w(n.onClosed);
  d.current = n.onClosed;
  const f = w(n.morph !== !1);
  f.current = n.morph !== !1;
  const h = w(0);
  return Ge(() => {
    if (!t || !a.current || !Gn(f.current)) return;
    const m = e.current;
    m && kc(h, m, c.current);
  }, [t, n.visible]), ce(() => {
    if (!t || !a.current) return;
    let m = 0;
    const y = () => {
      m = 0, l(), m = requestAnimationFrame(y);
    };
    return m = requestAnimationFrame(y), () => {
      m && cancelAnimationFrame(m);
    };
  }, [t, l]), Ge(() => {
    var b;
    const m = u.current;
    if (u.current = n.visible, n.visible || !m) return;
    const y = e.current;
    if (!y || !Gn(f.current)) {
      (b = d.current) == null || b.call(d);
      return;
    }
    Sc(h, y, c.current, () => {
      var x;
      return (x = d.current) == null ? void 0 : x.call(d);
    });
  }, [n.visible]), ce(() => {
    if (!t || !a.current) return;
    const m = (y) => {
      const b = e.current;
      b && b.contains(y.target) && y.stopImmediatePropagation();
    };
    return document.addEventListener("wheel", m, { capture: !0 }), () => document.removeEventListener("wheel", m, { capture: !0 });
  }, [t]), ce(() => {
    if (!t || !a.current) return;
    const m = (y) => {
      const b = e.current;
      b && b.contains(y.target) && y.stopImmediatePropagation();
    };
    return document.addEventListener("touchmove", m, { capture: !0 }), () => document.removeEventListener("touchmove", m, { capture: !0 });
  }, [t]), s;
}
function Ls(n) {
  const e = n.visualViewport;
  return e ? { x: e.offsetLeft, y: e.offsetTop, width: e.width, height: e.height } : { x: 0, y: 0, width: n.innerWidth, height: n.innerHeight };
}
function $r(n, e) {
  const t = getComputedStyle(n.documentElement).getPropertyValue(e).trim(), r = Number.parseFloat(t);
  return Number.isFinite(r) ? r : 0;
}
function Ps(n) {
  return n ? {
    left: $r(n, "--ui-safe-area-left"),
    right: $r(n, "--ui-safe-area-right"),
    top: $r(n, "--ui-safe-area-top"),
    bottom: $r(n, "--ui-safe-area-bottom")
  } : { left: 0, right: 0, top: 0, bottom: 0 };
}
const Os = 384, Cc = Ls;
function zs({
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
  const c = Ar(), d = w(c);
  d.current = c;
  const f = w(u);
  f.current = u, Ge(() => {
    if (!t) return;
    let h = 0, m = !1;
    const y = () => {
      h || (h = requestAnimationFrame(b));
    }, b = () => {
      if (h = 0, m) return;
      const O = d.current, W = n.current, M = e.current;
      if (!O || !W || !M || !M.isConnected) return;
      const q = (r == null ? void 0 : r.current) ?? M, F = Cc(O), K = Ps(O.document), Z = {
        x: F.x + K.left,
        y: F.y + K.top,
        width: Math.max(0, F.width - K.left - K.right),
        height: Math.max(0, F.height - K.top - K.bottom)
      }, te = l ?? Os, pe = Math.min(a, te), fe = Math.max(0, M.offsetHeight - q.offsetHeight), ae = Math.max(pe, Math.ceil(q.scrollHeight + fe)), R = Math.min(ae, te);
      M.style.maxHeight = `${R}px`;
      let $ = R;
      const L = i == null ? void 0 : i.current;
      Ba(L ? {
        getBoundingClientRect: () => ({
          left: L.left,
          top: L.top,
          width: L.width,
          height: L.height,
          right: L.left + L.width,
          bottom: L.top + L.height,
          x: L.left,
          y: L.top,
          toJSON: () => {
          }
        })
      } : W, M, {
        strategy: "fixed",
        placement: "bottom-start",
        middleware: [
          Ns(o),
          Cs({ boundary: Z, padding: s, fallbackStrategy: "bestFit" }),
          Ts({ boundary: Z, padding: s, mainAxis: !1 }),
          Ha({
            boundary: Z,
            padding: s,
            apply({ availableHeight: k }) {
              $ = Math.max(pe, Math.floor(Math.min(te, k))), M.style.maxHeight = `${$}px`;
            }
          })
        ]
      }).then(({ x: k, y: Y, placement: he }) => {
        m || !Number.isFinite(k) || !Number.isFinite(Y) || f.current({
          top: Math.round(Y),
          left: Math.round(k),
          maxH: $,
          side: he.startsWith("top") ? "top" : "bottom",
          ready: !0
        });
      });
    };
    b();
    const x = d.current, S = (x == null ? void 0 : x.document) ?? null, E = (x == null ? void 0 : x.visualViewport) ?? null, v = () => y(), T = (O) => {
      var M, q;
      const W = O.target;
      W && ((M = e.current) != null && M.contains(W) || (q = r == null ? void 0 : r.current) != null && q.contains(W)) || y();
    };
    E == null || E.addEventListener("resize", v), E == null || E.addEventListener("scroll", v), x == null || x.addEventListener("resize", v), S == null || S.addEventListener("scroll", T, { capture: !0, passive: !0 });
    let N = null;
    return typeof ResizeObserver < "u" && (N = new ResizeObserver(v), n.current && N.observe(n.current), e.current && N.observe(e.current), r != null && r.current && N.observe(r.current)), () => {
      m = !0, h && cancelAnimationFrame(h), E == null || E.removeEventListener("resize", v), E == null || E.removeEventListener("scroll", v), x == null || x.removeEventListener("resize", v), S == null || S.removeEventListener("scroll", T, { capture: !0 }), N == null || N.disconnect();
    };
  }, [t, n, e, r, i, o, s, l, a]);
}
const Tc = 14, Ec = 900, Fs = 1e3;
let qn = { at: 0, target: null, x: 0, y: 0 };
typeof document < "u" && document.addEventListener("pointerdown", (n) => {
  qn = { at: Date.now(), target: n.target, x: n.clientX, y: n.clientY };
}, !0);
const Mc = 12;
function Bs(n, e) {
  const t = Date.now() - qn.at < Fs, r = Math.hypot(e.clientX - qn.x, e.clientY - qn.y) <= Mc, i = !!qn.target && n.contains(qn.target);
  return Ye && t && r && !i;
}
function Hs() {
  const n = w(!1);
  return { onClick: (r) => {
    const i = r.currentTarget;
    n.current = !!i && Bs(i, r);
  }, takeGhost: () => {
    const r = n.current;
    return n.current = !1, r;
  } };
}
function ro(n, e = !1) {
  const t = Hs(), r = w(null), i = w(0), o = (c, d, f) => {
    let h = 0;
    const m = () => {
      c.removeEventListener("click", y, !0), c.removeEventListener("pointerdown", b, !0), h && window.clearTimeout(h);
    }, y = (x) => {
      if (Math.hypot(x.clientX - d, x.clientY - f) > 14) {
        m();
        return;
      }
      x.preventDefault(), x.stopImmediatePropagation(), m();
    }, b = () => m();
    c.addEventListener("click", y, !0), c.addEventListener("pointerdown", b, !0), h = window.setTimeout(m, 600);
  }, s = (c) => {
    !Ye || e || c.pointerType !== "touch" || (r.current = { x: c.clientX, y: c.clientY, t: Date.now(), doc: c.currentTarget.ownerDocument });
  }, l = (c) => {
    if (!Ye || e || c.pointerType !== "touch") return;
    const d = r.current;
    if (r.current = null, !d) return;
    if (Math.hypot(c.clientX - d.x, c.clientY - d.y) > Tc) {
      o(d.doc, c.clientX, c.clientY);
      return;
    }
    if (Date.now() - d.t > Ec) return;
    i.current = Date.now();
    const f = c.currentTarget;
    n(), f.click(), o(d.doc, c.clientX, c.clientY);
  }, a = () => {
    r.current = null;
  }, u = () => Date.now() - i.current < Fs;
  return {
    onPointerDown: s,
    onPointerUp: l,
    onPointerCancel: a,
    onClick: t.onClick,
    takeGhost: t.takeGhost,
    suppressSelect: u
  };
}
let Hn = null;
function _s(n) {
  return Hn == null || Hn(), Hn = n, () => {
    Hn === n && (Hn = null);
  };
}
const js = an(null);
function io(n, e) {
  const t = n.mode ?? (e == null ? void 0 : e.mode) ?? "dark", r = n.surface ?? (e == null ? void 0 : e.surface) ?? "neutral", i = n.context ?? (e == null ? void 0 : e.context) ?? "surface", o = n.accent ?? (e == null ? void 0 : e.identityAccent) ?? "zinc", s = n.accent !== void 0 && n.surface === void 0 && n.context === void 0;
  return { mode: t, accent: i === "chrome" || r === "accent" || s ? o : "zinc", identityAccent: o, surface: r, context: i };
}
function oo({ theme: n, children: e }) {
  return /* @__PURE__ */ p(js.Provider, { value: n, children: e });
}
function Pp({ mode: n, accent: e, surface: t, context: r, children: i }) {
  const o = jt();
  return /* @__PURE__ */ p(oo, { theme: io({ mode: n, accent: e, surface: t, context: r }, o), children: i });
}
function Op({ mode: n, accent: e, surface: t, context: r, children: i, className: o, style: s }) {
  const l = jt(), a = io({ mode: n, accent: e, surface: t, context: r }, l);
  return /* @__PURE__ */ p(oo, { theme: a, children: /* @__PURE__ */ p(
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
function jt() {
  return ln(js);
}
function gi(n, e = "dark") {
  return n ? n.context === "surface" ? n.mode : n.mode === "light" ? "light" : n.accent === "emerald" ? "emerald" : n.accent === "blue" ? "blue" : "dark" : e;
}
function Ws(n, e) {
  if (n)
    return (n === "light" || n === "dark") && e ? {
      theme: n,
      attrs: { "data-theme": n, "data-mode": n, "data-accent": e.accent }
    } : { theme: n, attrs: { "data-theme": n } };
  if (!e) return { theme: "dark", attrs: { "data-theme": "dark" } };
  if (e.context === "chrome") {
    const t = gi(e);
    return { theme: t, attrs: { "data-theme": t } };
  }
  return { theme: e.mode, attrs: { "data-mode": e.mode, "data-accent": e.accent } };
}
function Ac(n, e = "light") {
  return (n == null ? void 0 : n.mode) ?? e;
}
function Rc(n) {
  return !n || n.context !== "chrome" && n.surface !== "accent" ? !1 : n.accent === "emerald" ? "emerald" : n.accent === "blue";
}
function Ic(n) {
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
function mn(n, e = "nearest", t) {
  if (!n) return;
  const r = t ?? Ic(n);
  if (!r || !r.contains(n)) return;
  const i = n.getBoundingClientRect(), o = r.getBoundingClientRect();
  if (e === "center") {
    r.scrollTop += i.top + i.height / 2 - (o.top + o.height / 2);
    return;
  }
  const s = getComputedStyle(n), l = parseFloat(s.scrollMarginBlockStart || s.scrollMarginTop || "0") || 0, a = parseFloat(s.scrollMarginBlockEnd || s.scrollMarginBottom || "0") || 0;
  i.top - l < o.top ? r.scrollTop -= o.top - (i.top - l) : i.bottom + a > o.bottom && (r.scrollTop += i.bottom + a - o.bottom);
}
function qs({
  open: n,
  row: e,
  block: t = "nearest",
  scroller: r,
  ready: i
}) {
  const o = w(!1), s = w(!1), l = w(!1), a = w({ row: e, scroller: r, block: t });
  a.current = { row: e, scroller: r, block: t };
  const u = le(() => {
    o.current = !0;
  }, []);
  return Ge(() => {
    if (!n) {
      s.current = !1, l.current = !1, o.current = !1;
      return;
    }
    if (s.current) return;
    s.current = !0;
    const { row: c, scroller: d, block: f } = a.current, h = c();
    h && (mn(h, f, (d == null ? void 0 : d()) ?? null), l.current = !0);
  }, [n]), ce(() => {
    if (!n || i !== !0 || !l.current) return;
    const c = requestAnimationFrame(() => {
      if (!l.current || (l.current = !1, o.current)) return;
      const { row: d, scroller: f } = a.current;
      mn(d(), "nearest", (f == null ? void 0 : f()) ?? null);
    });
    return () => cancelAnimationFrame(c);
  }, [n, i]), { engagedRef: o, engage: u };
}
const Dc = [];
function Ut(n, e) {
  const t = /* @__PURE__ */ new Map();
  e.forEach((s, l) => t.set(s, l));
  const r = [], i = [], o = /* @__PURE__ */ new Set();
  for (const s of n)
    o.has(s) || (o.add(s), t.has(s) ? r.push(s) : i.push(s));
  return r.sort((s, l) => t.get(s) - t.get(l)), [...r, ...i];
}
function $n(n, e) {
  if (n.length !== e.length) return !1;
  const t = new Set(n);
  return e.every((r) => t.has(r));
}
function $c(n, e, t, r = {}) {
  var o;
  const i = Ut(n, t);
  return (o = r.disabledIds) != null && o.includes(e) ? i : i.includes(e) ? i.filter((s) => s !== e) : r.max !== void 0 && i.length >= r.max ? i : Ut([...i, e], t);
}
function Lo(n, e, t, r, i = {}) {
  const o = Ut(n, r), s = new Set(e);
  if (!t) return o.filter((d) => !s.has(d));
  const l = new Set(r), a = new Set(i.disabledIds ?? []), u = i.max === void 0 ? 1 / 0 : Math.max(0, i.max - o.length), c = Ut([...s], r).filter((d) => l.has(d) && !o.includes(d) && !a.has(d)).slice(0, u);
  return c.length === 0 ? o : Ut([...o, ...c], r);
}
function Po(n, e) {
  if (e.length === 0) return "none";
  const t = new Set(n), r = e.reduce((i, o) => i + (t.has(o) ? 1 : 0), 0);
  return r === 0 ? "none" : r === e.length ? "all" : "some";
}
function Lc(n, e, t) {
  if (!t) return 0;
  const r = new Set(e), i = new Set(t);
  return n.reduce((o, s) => o + (r.has(s) && !i.has(s) ? 1 : 0), 0);
}
function Ks(n) {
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
  } = n, [f, h] = ie(() => Ut(t, r)), m = ct(() => new Set(s ?? []), [s]), y = ct(() => new Set(f), [f]), b = o !== void 0 && f.length >= o, x = !$n(f, t), S = le((q) => {
    if (m.has(q)) return;
    const F = y.has(q), K = $c(f, q, r, { max: o, disabledIds: s });
    $n(K, f) || (h(K), d == null || d(K), c == null || c(q, !F));
  }, [f, y, m, r, o, s, c, d]), E = le((q) => {
    const F = q.filter((te) => !m.has(te)), K = Po(f, F), Z = Lo(f, F, K !== "all", r, { max: o, disabledIds: s });
    $n(Z, f) || (h(Z), d == null || d(Z));
  }, [f, m, r, o, s, d]), v = le((q, F = i ?? r) => {
    const K = Lo(f, F, q, r, { max: o, disabledIds: s });
    $n(K, f) || (h(K), d == null || d(K));
  }, [f, i, r, o, s, d]), T = le(() => {
    f.length !== 0 && (h([]), d == null || d([]));
  }, [f, d]), N = le((q) => {
    h(Ut(q ?? t, r));
  }, [t, r]), O = le(() => !u || $n(f, t) ? !1 : (u(Ut(f, r)), !0), [u, f, t, r]), W = le(() => !a || $n(f, t) ? !1 : (a(Ut(f, r)), !0), [a, f, t, r]), M = le((q) => Po(f, q), [f]);
  return {
    mode: e,
    indicator: l,
    draft: f,
    count: f.length,
    max: o,
    atMax: b,
    dirty: x,
    hiddenCount: Lc(f, r, i),
    isSelected: (q) => y.has(q),
    isDisabled: (q) => m.has(q),
    canToggle: (q) => !m.has(q) && (y.has(q) || !b),
    toggle: S,
    toggleGroup: E,
    setAll: v,
    clear: T,
    reset: N,
    commit: O,
    flush: W,
    cancel: N,
    groupState: M
  };
}
const Vs = an(null), Pc = () => ln(Vs), Js = Dc;
function so({ checked: n, size: e, tone: t = "accent", indeterminate: r = !1 }) {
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
function Oc({ checked: n, onChange: e, disabled: t = !1, label: r, id: i, className: o = "", labelClassName: s = "", theme: l, variant: a = "pill", tone: u = "accent", block: c = !1 }) {
  const d = a !== "plain", f = Xe(), h = H(16, 20, f), m = H(12, 14, f), y = H(12, 14, f), b = H(12, 16, f), x = H(10, 12, f), S = H(8, 10, f);
  return /* @__PURE__ */ A(
    "label",
    {
      className: `ui-press ui-checkbox ${d ? "ui-checkbox-pill rounded-lg" : ""} ${u === "danger" ? "ui-checkbox-tone-danger" : ""} ${t ? "ui-disabled" : ""} ${o}`,
      style: { display: c ? "flex" : "inline-flex", alignItems: "center", gap: S, padding: d ? `${x}px ${b}px` : void 0 },
      onClick: (v) => v.stopPropagation(),
      ...l ? { "data-theme": l } : {},
      children: [
        /* @__PURE__ */ p(
          "input",
          {
            type: "checkbox",
            id: i,
            checked: n,
            disabled: t,
            onChange: (v) => e(v.target.checked),
            className: "sr-only"
          }
        ),
        d ? /* @__PURE__ */ p(so, { checked: n, size: h, tone: u }) : /* @__PURE__ */ p("span", { className: "ui-checkbox-box", style: { width: h, height: h }, "aria-hidden": !0, children: n && /* @__PURE__ */ p("svg", { viewBox: "0 0 12 12", fill: "none", style: { width: m, height: m }, "aria-hidden": !0, children: /* @__PURE__ */ p("path", { d: "M2 6.5 L5 9.5 L10 3", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" }) }) }),
        r != null && /* @__PURE__ */ p("span", { className: `ui-checkbox-label ${s}`, style: { fontSize: y }, children: r })
      ]
    }
  );
}
const Oo = "transition-[grid-template-columns] ease-out duration-150 motion-reduce:transition-none", zc = "group-focus-visible:grid-cols-[1fr] group-data-[state=open]:grid-cols-[1fr] fine:group-hover:grid-cols-[1fr] fine:group-active:grid-cols-[1fr]", Fc = "group-focus-visible:grid-cols-[0fr] group-data-[state=open]:grid-cols-[0fr] fine:group-hover:grid-cols-[0fr] fine:group-active:grid-cols-[0fr]", Bc = "group-focus-visible:opacity-100 group-data-[state=open]:opacity-100 fine:group-hover:opacity-100 fine:group-active:opacity-100", Hc = "group-hover:grid-cols-[1fr] group-focus-visible:grid-cols-[1fr] group-active:grid-cols-[1fr] group-data-[state=open]:grid-cols-[1fr]", _c = "group-hover:grid-cols-[0fr] group-focus-visible:grid-cols-[0fr] group-active:grid-cols-[0fr] group-data-[state=open]:grid-cols-[0fr]", jc = "group-hover:opacity-100 group-focus-visible:opacity-100 group-active:opacity-100 group-data-[state=open]:opacity-100";
function Wc(n) {
  if (!rt.isValidElement(n)) return String(n ?? "");
  const e = n.type, t = typeof e == "string" ? e : e.displayName || e.name || "icon", r = n.props;
  return `${t}|${r.className ?? ""}|${r.size ?? ""}`;
}
function Ys({ icon: n, collapse: e = !1, iconWithLabel: t = !0, active: r = !1, gap: i = 6, reserve: o, roll: s = "up", coarseReveal: l = !1, children: a }) {
  const u = !!n, c = l && Ye, d = c ? " delay-200" : "", f = c ? Hc : zc, h = c ? _c : Fc, m = c ? jc : Bc, y = u && !t, b = !!e, x = r || !b, S = !y || b && !r, E = Wc(n), [v, T] = ie({ sig: E, node: n }), [N, O] = ie(null);
  E !== v.sig && (T({ sig: E, node: n }), O(v.node)), ce(() => {
    if (N == null) return;
    const M = window.setTimeout(() => O(null), 200);
    return () => window.clearTimeout(M);
  }, [N]);
  const W = N == null ? n : /* @__PURE__ */ A("span", { className: "relative inline-flex items-center justify-center overflow-hidden", children: [
    /* @__PURE__ */ p("span", { "aria-hidden": !0, className: `ui-icon-roll-out${s === "down" ? "-down" : ""} absolute inset-0 inline-flex items-center justify-center`, children: N }, `out:${v.sig}`),
    /* @__PURE__ */ p("span", { className: `ui-icon-roll-in${s === "down" ? "-down" : ""} inline-flex items-center justify-center`, children: n }, `in:${E}`)
  ] });
  return u ? /* @__PURE__ */ A(mt, { children: [
    y ? /* @__PURE__ */ p("span", { "data-kit-icon": !0, className: `grid min-w-0 ${Oo}${d} ${S ? `grid-cols-[1fr] ${h}` : "grid-cols-[0fr]"}`, children: /* @__PURE__ */ p("span", { className: "inline-flex min-w-0 items-center overflow-hidden", children: W }) }) : /* @__PURE__ */ p("span", { "data-kit-icon": !0, className: "shrink-0 inline-flex items-center justify-center", children: W }),
    /* @__PURE__ */ p("span", { "data-kit-label": !0, className: `grid min-w-0 ${Oo}${d} ${x ? "grid-cols-[1fr]" : `grid-cols-[0fr] ${f}`}`, children: /* @__PURE__ */ p("span", { className: "min-w-0 overflow-hidden", children: /* @__PURE__ */ p(
      "span",
      {
        className: `flex min-w-0 items-center whitespace-nowrap transition-[opacity,padding-left] duration-100 group-hover:duration-150 motion-reduce:transition-none ${x ? "opacity-100" : `opacity-0 ${m}`} ${y ? `pl-[var(--kit-collapse-gap)] group-focus-visible:pl-0! group-data-[state=open]:pl-0! ${c ? "group-hover:pl-0! group-active:pl-0!" : "fine:group-hover:pl-0! fine:group-active:pl-0!"} ${x ? "pl-0!" : ""}` : ""}`,
        style: y ? { "--kit-collapse-gap": `${i}px` } : { paddingLeft: i },
        children: o ? /* @__PURE__ */ A("span", { className: "inline-grid min-w-0", children: [
          /* @__PURE__ */ p("span", { "aria-hidden": !0, className: "invisible col-start-1 row-start-1 whitespace-nowrap", children: o }),
          /* @__PURE__ */ p("span", { className: "col-start-1 row-start-1", children: a })
        ] }) : a
      }
    ) }) })
  ] }) : /* @__PURE__ */ p(mt, { children: a });
}
const zp = {
  light: { plain: "bg-zinc-950", blue: "bg-[var(--ui-tab-pill-accent)]", emerald: "bg-[var(--ui-tab-pill-accent)]" },
  dark: { plain: "bg-white", blue: "bg-[var(--ui-tab-pill-accent)]", emerald: "bg-[var(--ui-tab-pill-accent)]" }
};
function Bt({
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
  type: b = "button",
  children: x,
  onClick: S,
  onPointerDown: E,
  onPointerUp: v,
  onPointerCancel: T,
  disabled: N,
  ...O
}) {
  const W = jt(), M = e ?? (W == null ? void 0 : W.mode) ?? "light", q = t ?? Rc(W), F = Cn({ px: 10, py: 6, fs: 12 }, { px: 14, py: 9, fs: 14 }), K = Cn({ px: 12, py: 6, fs: 12 }, { px: 16, py: 9, fs: 14 }), Z = Cn({ px: 12, py: 6, fs: 12 }, { px: 16, py: 10, fs: 14 }), te = "", pe = "", fe = `${l ? "ui-reveal " : ""}ui-press inline-flex items-center font-semibold transition-colors cursor-pointer select-none whitespace-nowrap disabled:opacity-40 disabled:cursor-not-allowed`, ae = "rounded", R = "rounded-[var(--ui-radius-btn)]", $ = {
    light: {
      active: "text-white",
      inactive: "text-zinc-500 hover:text-zinc-900"
    },
    dark: {
      active: "text-zinc-900",
      inactive: "text-zinc-400 hover:text-zinc-200"
    }
  }, L = {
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
  }, ue = {
    active: "text-zinc-900",
    inactive: "text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800",
    open: "bg-zinc-800! text-white"
  }, k = {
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
  }, Y = { base: `${pe} bg-[var(--ui-btn-solid-bg)] hover:bg-[var(--ui-btn-solid-hover-bg)] border border-[color:var(--ui-btn-solid-border)] hover:border-[color:var(--ui-btn-solid-hover-border)] text-[color:var(--ui-btn-solid-text)]`, open: "bg-[var(--ui-btn-solid-hover-bg)]!" }, he = {
    light: {
      subtle: { base: `${te} text-zinc-600 hover:bg-[var(--ui-btn-hover-bg)]`, open: "bg-[var(--ui-btn-hover-bg)]! text-zinc-900" },
      /* The primary fill is the identity header step, mode-independent (the
         app header is always dark chrome). Read from the `data-identity-accent`
         block the button carries, so a neutral modal keeps its project CTA. */
      primary: { base: `${pe} bg-[var(--ui-btn-primary-bg)] hover:bg-[var(--ui-btn-primary-hover-bg)] text-white`, open: "bg-[var(--ui-btn-primary-hover-bg)]!" },
      solid: Y,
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
      primary: { base: `${pe} bg-[var(--ui-btn-primary-bg)] hover:bg-[var(--ui-btn-primary-hover-bg)] text-white`, open: "bg-[var(--ui-btn-primary-hover-bg)]!" },
      solid: Y,
      outline: {
        base: `${te} text-zinc-300 shadow-[inset_0_0_0_1px_var(--ui-border-strong)] hover:bg-[var(--ui-btn-hover-bg)] hover:text-zinc-100`,
        open: "bg-[var(--ui-btn-hover-bg)]! text-zinc-100"
      },
      "danger-ghost": { base: `${te} text-red-400 hover:bg-rose-950/40`, open: "bg-rose-950/40!" }
    }
  }, Ce = O["data-state"] === "open", U = he[M][n], Se = n === "primary" || n === "solid" ? K : n.startsWith("tab") ? Z : F, oe = Ye ? { padding: "8px 12px", fontSize: "14px", lineHeight: "20px", border: "1px solid transparent" } : { padding: "6px 8px", fontSize: "12px", lineHeight: "16px", border: "1px solid transparent" }, X = H(6, 8, Xe()), _ = H(28, 40, Xe()), Re = q === "emerald" ? "emerald" : q ? "blue" : null, de = t === "emerald" ? "emerald" : t ? "blue" : (W == null ? void 0 : W.identityAccent) ?? "zinc", $e = "bg-[var(--ui-btn-active-bg)]! text-[color:var(--ui-btn-active-text)]!", Fe = {
    info: "bg-blue-600! hover:bg-blue-500! text-white!",
    success: "bg-emerald-600! hover:bg-emerald-500! text-white!",
    warning: "bg-amber-500! hover:bg-amber-400! text-zinc-950!",
    danger: "bg-rose-600! hover:bg-rose-500! text-white!"
  };
  let Oe;
  if (n === "tab") {
    const I = $[M];
    Oe = `${ae} ${r ? Re ? L[Re].active : I.active : Re ? L[Re][M === "light" ? "inactiveLight" : "inactiveDark"] : I.inactive}`;
  } else if (n === "tab-header") {
    const I = Re ? r ? k[Re].active : k[Re].inactive : r ? ue.active : ue.inactive;
    Oe = `${ae} ${I} ${Ce ? Re ? k[Re].open : ue.open : ""}`;
  } else
    Oe = `${R} ${U.base} ${Ce ? U.open : ""}`, r && (Oe = `${Oe} ${i === "neutral" ? $e : Fe[i]}`);
  const ve = !!d && !o, Te = o ? { width: _, height: _, padding: 0, gap: 0 } : s === "minimal" ? { ...oe, gap: ve ? 0 : X } : { ...Se, gap: ve ? 0 : X }, z = ro(() => {
  }, N);
  return /* @__PURE__ */ p(
    "button",
    {
      type: b,
      "data-mode": M,
      "data-accent": W == null ? void 0 : W.accent,
      "data-surface": W == null ? void 0 : W.surface,
      "data-identity-accent": de,
      className: `${fe} ${o ? "justify-center" : ""} ${ve ? "group" : ""} ${Oe} ${y}`,
      "aria-pressed": r && !n.startsWith("tab") ? !0 : void 0,
      "data-active": r || void 0,
      style: Te,
      disabled: N,
      onPointerDown: (I) => {
        z.onPointerDown(I), E == null || E(I);
      },
      onPointerUp: (I) => {
        z.onPointerUp(I), v == null || v(I);
      },
      onPointerCancel: (I) => {
        z.onPointerCancel(), T == null || T(I);
      },
      onClick: (I) => S == null ? void 0 : S(I),
      ...O,
      children: o ? x : /* @__PURE__ */ p(
        Ys,
        {
          icon: d,
          collapse: f,
          iconWithLabel: h,
          coarseReveal: m,
          active: r && (n.startsWith("tab") || a),
          gap: X,
          reserve: u,
          roll: c,
          children: x
        }
      )
    }
  );
}
function ei({
  checked: n,
  indeterminate: e = !1,
  disabled: t = !1,
  indicator: r = "box",
  size: i,
  className: o = ""
}) {
  const s = Xe(), l = i ?? H(14, 18, s);
  return r === "check" ? /* @__PURE__ */ p(
    "span",
    {
      "data-selection-check": "check",
      className: `inline-flex shrink-0 items-center justify-center ${t ? "opacity-40" : ""} ${o}`,
      style: { width: l, height: l },
      "aria-hidden": !0,
      children: e ? /* @__PURE__ */ p(Aa, { size: l, strokeWidth: 2.5, className: "text-[color:var(--ui-check-accent)]" }) : n ? /* @__PURE__ */ p(Er, { size: l, strokeWidth: 2.5, className: "text-[color:var(--ui-check-accent)]" }) : null
    }
  ) : /* @__PURE__ */ p(
    "span",
    {
      "data-selection-check": "box",
      className: `inline-flex shrink-0 items-center justify-center ${t ? "opacity-40" : ""} ${o}`,
      "aria-hidden": !0,
      children: /* @__PURE__ */ p(so, { checked: n, indeterminate: e, size: l })
    }
  );
}
function Us({
  count: n,
  max: e,
  hiddenCount: t = 0,
  onClear: r,
  hero: i,
  clear: o = !0,
  theme: s,
  className: l = ""
}) {
  const a = Xe(), u = H(10, 14, a), c = H(6, 9, a), d = H(11, 13, a), f = s === "light" ? "light" : "dark", h = s === "emerald" ? "emerald" : s === "blue" ? !0 : void 0, m = e !== void 0 ? `${n} of ${e} selected` : `${n} selected`;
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
        o && /* @__PURE__ */ p(
          Bt,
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
          Bt,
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
function on(n) {
  return !!n.isComposing || n.keyCode === 229;
}
const lo = an("dark"), Gs = () => ln(lo), ao = an({ "data-theme": "dark" }), qc = () => ln(ao);
function co() {
  const n = Xe();
  return {
    padding: `${H(8, 12, n)}px ${H(12, 16, n)}px`,
    fontSize: `${H(12, 14, n)}px`,
    lineHeight: `${H(18, 22, n)}px`
  };
}
function Kc() {
  const n = Xe();
  return {
    paddingLeft: `${H(12, 16, n) + H(10, 14, n)}px`
  };
}
function Xs() {
  const n = Xe();
  return {
    padding: `${H(6, 9, n)}px ${H(12, 16, n)}px ${H(2, 3, n)}px`,
    fontSize: `${H(10, 11, n)}px`,
    lineHeight: `${H(14, 16, n)}px`
  };
}
const Vc = (n) => n ? "px-4 py-3 text-sm" : "px-3 py-2 text-xs", zo = (n) => n ? "px-3 pt-3 pb-2" : "px-3 pt-2 pb-1", Jc = (n) => n ? "text-xs" : "text-[10px]";
function yi(n) {
  const e = Ye && Es() > 0;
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
    headerPad: zo(e),
    headerText: `${zo(e)} font-semibold uppercase tracking-wider ${Jc(e)} ui-label`,
    // Item padding
    itemPad: Vc(e),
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
function Qs(n) {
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
const uo = an({ chain: [], setChain: () => {
}, morph: !0, keyboardOpened: null, setKeyboardOpened: () => {
} }), Rr = an(null), fo = () => ln(Rr), Zs = an({ query: "", setQuery: () => {
} }), Yc = () => ln(Zs), el = an(null), Uc = () => ln(el), Gc = () => !0;
function bi(n) {
  const e = w([]), [t, r] = ie(-1), [i, o] = ie(!1), [s, l] = ie(0), a = le((f) => (e.current = [...e.current, f], l((h) => h + 1), () => {
    e.current = e.current.filter((h) => h !== f), l((h) => h + 1);
  }), []), u = le((f, h) => {
    r(f), o(h === "pointer");
  }, []), c = le(() => {
    o((f) => f && (r(-1), !1));
  }, []);
  return ct(() => ({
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
function tl(n) {
  const e = fo(), t = w(e);
  t.current = e;
  const r = w(null);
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
function ho(n, e, t, r) {
  const i = w(-1);
  i.current = e.highlightedIndex;
  const o = w(e);
  o.current = e;
  const s = w(n);
  s.current = n;
  const l = w(r);
  l.current = r;
  const a = w({ text: "", time: 0 }), u = w(!1);
  u.current || (u.current = !0, t.current = (c) => {
    var y, b, x, S, E, v;
    if (!s.current) return;
    const d = (y = l.current) == null ? void 0 : y.onSelectAll;
    if (d && (c.metaKey || c.ctrlKey) && c.key.toLowerCase() === "a") {
      c.preventDefault(), c.stopImmediatePropagation(), d();
      return;
    }
    const f = c.target;
    if (!!f && !!f.closest("input, textarea, [contenteditable]") && (c.key.length === 1 || c.key === "Enter" || c.key === "Escape")) {
      const T = (x = (b = l.current) == null ? void 0 : b.onFieldKey) == null ? void 0 : x.call(b, c);
      (!!((S = l.current) != null && S.onFieldKey) || o.current.items.length > 0) && (c.stopImmediatePropagation(), T && c.preventDefault());
      return;
    }
    const m = o.current.items;
    if (m.length !== 0) {
      if (c.key === "ArrowDown" || c.key === "ArrowUp") {
        c.preventDefault(), c.stopImmediatePropagation();
        const T = c.key === "ArrowDown" ? 1 : -1, N = (i.current + T + m.length) % m.length;
        o.current.setHighlighted(N, "keyboard");
      } else if (c.key === "ArrowRight") {
        c.preventDefault(), c.stopImmediatePropagation();
        const T = i.current;
        T >= 0 && T < m.length && m[T].submenu && m[T].activate();
      } else if (c.key === "ArrowLeft")
        c.preventDefault(), c.stopImmediatePropagation(), (v = (E = l.current) == null ? void 0 : E.onCloseSub) == null || v.call(E);
      else if (c.key === "Enter" || c.key === " ") {
        c.preventDefault(), c.stopImmediatePropagation();
        const T = i.current;
        T >= 0 && T < m.length && m[T].activate();
      } else if (c.key.length === 1 && !c.ctrlKey && !c.metaKey && !c.altKey) {
        c.preventDefault(), c.stopImmediatePropagation();
        const T = Date.now(), N = (T - a.current.time > 500 ? "" : a.current.text) + c.key.toLowerCase();
        if (a.current = { text: N, time: T }, !N) return;
        const O = i.current + 1;
        for (let W = 0; W < m.length; W++) {
          const M = (O + W) % m.length;
          if (m[M].label.toLowerCase().startsWith(N)) {
            o.current.setHighlighted(M, "keyboard");
            return;
          }
        }
      }
    }
  });
}
function po(n, e, t, r, i, o, s) {
  const l = w(e);
  l.current = e;
  const a = w(n);
  a.current = n;
  const u = w(i);
  u.current = i;
  const c = w(s == null ? void 0 : s.ignoreFields);
  c.current = s == null ? void 0 : s.ignoreFields;
  const d = w(s == null ? void 0 : s.selectAll);
  d.current = s == null ? void 0 : s.selectAll;
  const f = w(!1);
  f.current || (f.current = !0, o.current = (h) => {
    if (!a.current || u.current) return;
    const m = r.current;
    if (m && m.contains(h.target)) return;
    if (d.current && (h.metaKey || h.ctrlKey) && h.key.toLowerCase() === "a") {
      h.preventDefault(), h.stopImmediatePropagation(), t.current(h);
      return;
    }
    if (c.current) {
      const b = h.target;
      if (b && b.closest("input, textarea, [contenteditable]")) return;
    }
    l.current.items.length === 0 || !(h.key === "ArrowDown" || h.key === "ArrowUp" || h.key === "ArrowLeft" || h.key === "ArrowRight" || h.key === "Enter" || h.key === " " || h.key.length === 1 && !h.ctrlKey && !h.metaKey && !h.altKey) || (h.preventDefault(), h.stopImmediatePropagation(), t.current(h));
  });
}
function mo(n, e) {
  const t = w(n);
  t.current = n;
  const r = w(!1);
  r.current || (r.current = !0, e.current = (i) => {
    if (!t.current) return;
    const o = i.currentTarget, s = o.querySelector("[data-menu-items]") ?? o;
    s.scrollHeight > s.clientHeight && (i.preventDefault(), s.scrollTop += i.deltaY);
  });
}
function xi({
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
  searchValue: b,
  onSearchValueChange: x,
  multiple: S
}) {
  const E = jt(), v = Ws(s, E), T = v.theme, [N, O] = ie([]), [W, M] = ie(null), q = lr(), F = eo(), K = w(null), Z = w(null), te = w(n);
  te.current = n;
  const [pe, fe] = ie(n), [ae, R] = ie(""), $ = f && b !== void 0, L = $ ? b : ae, ue = $ ? x ?? (() => {
  }) : R, k = w(b ?? "");
  ce(() => {
    n || (k.current = b ?? "");
  }, [n, b]);
  const Y = $ && L === k.current ? "" : L, he = vr(), Ce = w(null), U = Xe(), Se = {
    padding: `${H(8, 12, U)}px ${H(12, 16, U)}px`,
    fontSize: `${H(12, 14, U)}px`
  }, [oe, X] = ie(0), _ = f && !$;
  ce(() => {
    var ze;
    if (!_ || !n) return;
    const D = (ze = Z.current) == null ? void 0 : ze.querySelector("[data-menu-items]");
    if (!D) return;
    const G = () => X(D.offsetWidth - D.clientWidth);
    G();
    const ye = new ResizeObserver(G);
    return ye.observe(D), () => ye.disconnect();
  }, [n, _, L]);
  const Re = ct(() => {
    if (!f) return;
    const D = Y.trim().toLowerCase();
    return D ? (G) => {
      var ye;
      return y ? y(D, G.label, G.group) : G.label.toLowerCase().includes(D) || (((ye = G.group) == null ? void 0 : ye.toLowerCase().includes(D)) ?? !1);
    } : Gc;
  }, [Y, f, y]), de = bi(Re), $e = f && Y.trim() !== "" && de.items.length === 0, Fe = !!S, Oe = de.allItems.map((D) => D.itemId).filter((D) => !!D), ve = de.items.map((D) => D.itemId).filter((D) => !!D), Te = Ks({
    mode: "draft",
    selectedIds: (S == null ? void 0 : S.selectedIds) ?? Js,
    itemIds: Oe,
    visibleIds: ve,
    max: S == null ? void 0 : S.max,
    disabledIds: S == null ? void 0 : S.disabledIds,
    indicator: S == null ? void 0 : S.indicator,
    onCommit: S == null ? void 0 : S.onCommit
  }), z = w(Te.reset);
  z.current = Te.reset;
  const I = typeof (S == null ? void 0 : S.commitLabel) == "function" ? S.commitLabel(Te.count) : (S == null ? void 0 : S.commitLabel) ?? `Select ${Te.count}`;
  ce(() => {
    if (n)
      return fe(!0), $ || R(""), de.setHighlighted(d ?? -1, "keyboard"), z.current(), _s(() => {
        t == null || t(!1), e == null || e();
      });
    O([]);
  }, [n, d, t, e]), ce(() => {
    if (!n || !F) return;
    const D = (G) => {
      if (G.pointerType !== "touch") return;
      const ye = G.target;
      ye && (Z.current && Z.current.contains(ye) || K.current && K.current.contains(ye) || ye instanceof Element && ye.closest('[role="menu"], [data-radix-menu-content], [data-radix-popper-content-wrapper]') || (t == null || t(!1), e == null || e()));
    };
    return F.addEventListener("pointerdown", D, { capture: !0 }), () => F.removeEventListener("pointerdown", D, { capture: !0 });
  }, [n, F, t, e]);
  const ke = le(() => {
    const D = K.current;
    if (!D) return null;
    const G = D.getBoundingClientRect();
    return { left: G.left, top: G.top, width: G.width, height: G.height };
  }, []), ne = mi({
    visible: n,
    morph: a,
    anchor: ke,
    onClosed: () => fe(!1)
  }), Ae = w(() => {
  }), Ne = w(() => {
  }), xe = w(() => {
  }), nt = le((D) => {
    if (D.key === "Enter") {
      if (on(D)) return !0;
      const G = de.highlightedIndex, ye = de.items[G >= 0 ? G : 0];
      return ye == null || ye.activate(), !0;
    }
    return D.key === "Escape" ? (t == null || t(!1), e == null || e(), !0) : !1;
  }, [de, t, e]);
  ho(n && N.length === 0, de, Ae, {
    onFieldKey: nt,
    onSelectAll: Fe ? () => Te.setAll(!0) : void 0
  }), mo(n, Ne), po(n, de, Ae, Z, N.length > 0, xe, {
    ignoreFields: $,
    selectAll: Fe
  });
  const je = w(null), We = le((D) => {
    var G;
    if (D) {
      D.addEventListener("keydown", Ae.current, { capture: !0 }), D.addEventListener("wheel", Ne.current, { passive: !1 });
      const ye = D.ownerDocument;
      je.current = ye, ye.addEventListener("keydown", xe.current, { capture: !0 }), Ee(!0);
    } else
      (G = je.current) == null || G.removeEventListener("keydown", xe.current, { capture: !0 }), je.current = null, Ee(!1);
    Z.current = D, ne(D);
  }, [ne]), [Qe, At] = ie({ top: 0, left: 0, maxH: Os, side: "bottom", ready: !1 }), [B, J] = ie(0), [He, Ee] = ie(!1);
  ce(() => {
    n && K.current && J(K.current.getBoundingClientRect().width);
  }, [n]), zs({
    anchorRef: K,
    panelRef: Z,
    open: n && He,
    maxHeight: c,
    onPosition: At
  }), ce(() => {
    var D;
    if (Qe.ready && n) {
      if (f) {
        (D = Ce.current ?? K.current) == null || D.focus();
        return;
      }
      const G = Z.current;
      G && G.ownerDocument.activeElement !== G && !G.contains(G.ownerDocument.activeElement) && G.focus();
    }
  }, [Qe.ready, n, f]), ce(() => {
    if (!n || !f) return;
    if (de.items.length === 0) {
      de.highlightedIndex !== -1 && de.setHighlighted(-1, "keyboard");
      return;
    }
    const D = de.highlightedIndex;
    (D < 0 || D >= de.items.length) && de.setHighlighted(0, "keyboard");
  }, [n, L, f, de.items.length]), Ge(() => {
    var G;
    if (!n || de.highlightedIndex < 0 || de.pointerDriven) return;
    const D = (G = Z.current) == null ? void 0 : G.querySelector(`[data-ei="${de.highlightedIndex}"]`);
    mn(D, "nearest");
  }, [n, de.highlightedIndex, de.pointerDriven]);
  const gt = le((D) => {
    if (!(!D && !te.current)) {
      if (!D && qe.current) {
        if ($) return;
        Ze.current = !0;
      }
      t ? t(D) : D || e == null || e();
    }
  }, [t, e]), yt = w(pe);
  yt.current = pe;
  const qe = w(!1), Ze = w(!1), Rt = le(() => {
    if (!te.current && yt.current) {
      if (Ze.current) {
        Ze.current = !1, qe.current = !1;
        return;
      }
      t == null || t(!0);
    }
  }, [t]), dt = rt.isValidElement(r) ? r : null, et = w(!1), Lt = le(() => {
    const D = K.current;
    D && (et.current = !0, D.focus(), setTimeout(() => {
      et.current = !1;
    }, 0));
  }, []), St = dt ? rt.cloneElement(dt, {
    ref: (D) => {
      K.current = D;
      const G = dt.props.ref;
      typeof G == "function" ? G(D) : G && (G.current = D);
    },
    /* Radix's trigger primitive merges `type="button"` onto the child; a
       text field trigger-as-search must stay a text field. */
    ...$ ? { type: dt.props.type ?? "text" } : {},
    ...$ ? {
      /* A text field that opens a list IS a combobox, and the highlighted
         row must be announced — the field is outside the popup, so the
         only link screen readers get is `aria-activedescendant`. */
      role: "combobox",
      "aria-autocomplete": "list",
      "aria-controls": n ? `${he}-content` : void 0,
      "aria-activedescendant": n && de.highlightedIndex >= 0 ? `${he}-opt-${de.highlightedIndex}` : void 0
    } : {},
    onPointerDownCapture: (D) => {
      var G, ye;
      (ye = (G = dt.props).onPointerDownCapture) == null || ye.call(G, D), qe.current = !0, Ze.current = !1, setTimeout(() => {
        qe.current = !1;
      }, 0);
    },
    onPointerDown: (D) => {
      var G, ye;
      if ((ye = (G = dt.props).onPointerDown) == null || ye.call(G, D), $) {
        D.preventDefault();
        const ze = te.current;
        ze || t == null || t(!0);
        const at = K.current;
        at == null || at.focus(), !ze && at instanceof HTMLInputElement && at.select();
      } else !te.current && yt.current && !Ze.current && (t == null || t(!0));
    },
    /* Space is a printable search character, but Radix treats it as the
       trigger's open/close key. Keep it in the field. */
    onKeyDownCapture: (D) => {
      var G, ye;
      (ye = (G = dt.props).onKeyDownCapture) == null || ye.call(G, D), $ && D.key === " " && D.stopPropagation();
    },
    onClick: (D) => {
      var G, ye;
      (ye = (G = dt.props).onClick) == null || ye.call(G, D), Rt();
    },
    /* A kit-driven focus restore is not a user focus (see above). */
    onFocus: (D) => {
      var G, ye;
      if (et.current) {
        et.current = !1;
        return;
      }
      (ye = (G = dt.props).onFocus) == null || ye.call(G, D);
    },
    /* Focus leaving the field ends the search session: Tab (or any focus
       move that does not land in the panel) must close the list, not leave
       an orphan panel floating with the keyboard elsewhere. The panel's
       own focused row is legitimate — keep it open for the pending click. */
    onBlur: (D) => {
      var ye, ze, at, Tt;
      if ((ze = (ye = dt.props).onBlur) == null || ze.call(ye, D), !$ || !te.current) return;
      const G = D.relatedTarget;
      G && ((at = Z.current) != null && at.contains(G) || (Tt = K.current) != null && Tt.contains(G)) || setTimeout(() => {
        var It;
        const bt = K.current;
        if (!bt || !te.current) return;
        const Qt = bt.ownerDocument.activeElement;
        Qt && (bt.contains(Qt) || (It = Z.current) != null && It.contains(Qt)) || (t == null || t(!1), e == null || e());
      }, 0);
    },
    /* Combobox mode (externalSearch): the trigger field IS the search box,
       so it also drives the menu's keyboard — arrows move the single
       highlight and Enter activates the highlighted (or first visible)
       row. Filtering itself follows the VALUE (see filterQuery), so no
       input method is special-cased here. */
    onKeyDown: (D) => {
      var G, ye;
      if ((ye = (G = dt.props).onKeyDown) == null || ye.call(G, D), !(!$ || !te.current)) {
        if (D.key === "ArrowDown" || D.key === "ArrowUp") {
          D.preventDefault();
          const ze = de.items;
          if (ze.length === 0) return;
          const at = D.key === "ArrowDown" ? 1 : -1, Tt = (de.highlightedIndex + at + ze.length) % ze.length;
          de.setHighlighted(Tt, "keyboard");
        } else if (D.key === "Enter") {
          if (D.preventDefault(), on(D)) return;
          const ze = de.highlightedIndex, at = de.items[ze >= 0 ? ze : 0];
          at == null || at.activate();
        }
      }
    }
  }) : r, Pt = /* @__PURE__ */ A("div", { "data-menu-search-empty": !0, className: "px-3 py-3 text-center", children: [
    /* @__PURE__ */ A("div", { className: "text-xs font-medium text-[color:var(--ui-text-muted)]", children: [
      "No matches for “",
      Y.trim(),
      "”"
    ] }),
    /* @__PURE__ */ p("div", { className: "mt-0.5 text-[10px] text-[color:var(--ui-text-faint)]", children: "Try a different search." })
  ] }), Ot = _ || Fe, ft = `ui-menu rounded-lg shadow-xl z-[200] p-1 flex flex-col select-none max-h-[min(60vh,24rem)] min-w-0 ${Ot ? "overflow-hidden" : "overflow-y-auto scrollbar-custom"}`;
  return /* @__PURE__ */ A(Ue.Root, { open: n || pe, onOpenChange: gt, modal: !1, children: [
    /* @__PURE__ */ p(Ue.Trigger, { asChild: !0, children: St }),
    /* @__PURE__ */ p(Ue.Portal, { container: q ?? void 0, children: /* @__PURE__ */ p(lo.Provider, { value: T, children: /* @__PURE__ */ p(ao.Provider, { value: v.attrs, children: /* @__PURE__ */ p(uo.Provider, { value: { chain: N, setChain: O, morph: a, keyboardOpened: W, setKeyboardOpened: M }, children: /* @__PURE__ */ p(Rr.Provider, { value: de, children: /* @__PURE__ */ p(Zs.Provider, { value: { query: L, setQuery: ue }, children: /* @__PURE__ */ p(Vs.Provider, { value: Fe ? Te : null, children: /* @__PURE__ */ p(el.Provider, { value: he, children: /* @__PURE__ */ A(
      Ue.Content,
      {
        id: `${he}-content`,
        ref: We,
        tabIndex: $ ? void 0 : -1,
        ...v.attrs,
        "data-ui-fixed": !0,
        className: `${ft} ${o || ""} ${u || ""}`,
        style: {
          touchAction: "manipulation",
          position: "fixed",
          left: Qe.left,
          top: Qe.top,
          /* No width class: the menu sizes to its CONTENT (text must
             never clip) but never narrower than the trigger — the
             min-width floor keeps the trigger-matched look. */
          minWidth: o ? void 0 : B || void 0,
          maxHeight: Qe.maxH,
          visibility: Qe.ready ? "visible" : "hidden"
        },
        onPointerLeave: de.pointerLeave,
        onPointerDownOutside: (D) => {
          const G = D.target;
          G != null && G.closest('[role="menu"], [data-radix-menu-content]') && D.preventDefault(), G && K.current && K.current.contains(G) && D.preventDefault();
        },
        onInteractOutside: (D) => {
          D.type === "dismissableLayer.focusOutside" && N.length > 0 && D.preventDefault();
        },
        onFocusCapture: $ ? (D) => {
          D.target === D.currentTarget && (D.stopPropagation(), Lt());
        } : void 0,
        onFocusOutside: $ ? (D) => {
          var ye;
          const G = D.target;
          G && (G === K.current || (ye = K.current) != null && ye.contains(G)) && D.preventDefault();
        } : void 0,
        onCloseAutoFocus: $ ? (D) => {
          D.preventDefault(), Lt();
        } : void 0,
        children: [
          _ && /* @__PURE__ */ p("div", { className: "shrink-0 px-0 pt-1 pb-1", style: { paddingRight: oe }, children: /* @__PURE__ */ A("div", { "data-menu-search": !0, className: "ui-item ui-item-highlighted flex items-center gap-2 rounded", style: Se, children: [
            m !== null && /* @__PURE__ */ p("span", { "data-menu-search-icon": !0, className: "ui-icon w-3.5 h-3.5 shrink-0 flex items-center justify-center [&>svg]:w-full [&>svg]:h-full", children: m === void 0 ? /* @__PURE__ */ p(Yr, {}) : m }),
            /* @__PURE__ */ p(
              "input",
              {
                ref: Ce,
                value: L,
                onChange: (D) => ue(D.target.value),
                placeholder: h ?? "Search…",
                className: "flex-1 min-w-0 bg-transparent outline-none text-current placeholder:text-current placeholder:opacity-50 cursor-text"
              }
            ),
            L ? /* @__PURE__ */ p(
              "button",
              {
                type: "button",
                tabIndex: -1,
                "aria-label": "Clear search",
                className: "shrink-0 ui-icon-btn rounded flex items-center justify-center p-1 -m-1",
                onPointerDown: (D) => D.stopPropagation(),
                onClick: () => {
                  var D;
                  ue(""), (D = Ce.current) == null || D.focus();
                },
                children: /* @__PURE__ */ p(sr, { className: "w-3.5 h-3.5" })
              }
            ) : /* @__PURE__ */ p("span", { className: "w-3.5 h-3.5 shrink-0" })
          ] }) }),
          Ot ? /* @__PURE__ */ A("div", { "data-menu-items": !0, className: "flex-1 min-h-0 overflow-y-auto scrollbar-custom flex flex-col", children: [
            l,
            $e && Pt
          ] }) : /* @__PURE__ */ A(mt, { children: [
            l,
            $e && Pt
          ] }),
          Fe && (S == null ? void 0 : S.footer) !== !1 && /* @__PURE__ */ p(
            Us,
            {
              count: Te.count,
              max: S == null ? void 0 : S.max,
              hiddenCount: (S == null ? void 0 : S.hiddenNote) === !1 ? 0 : Te.hiddenCount,
              clear: (S == null ? void 0 : S.clear) !== !1,
              theme: T,
              onClear: Te.clear,
              hero: {
                label: I,
                onClick: () => {
                  Te.commit(), gt(!1);
                },
                disabled: Te.count === 0
              }
            }
          )
        ]
      }
    ) }) }) }) }) }) }) }) })
  ] });
}
function Xc({
  item: n,
  isActive: e,
  itemSize: t,
  itemRender: r,
  closeOnSelect: i,
  onSelect: o,
  d: s
}) {
  const l = ro(() => o(n.id));
  return /* @__PURE__ */ p(
    Ue.Item,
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
function Fp({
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
  align: b,
  label: x,
  header: S,
  itemLabel: E,
  trigger: v,
  minItems: T = 1,
  itemRender: N,
  morph: O = !0,
  contentClassName: W
}) {
  const M = yi(), q = co(), [F, K] = ie(null), [Z, te] = ie(""), pe = w(Z);
  pe.current = Z;
  const fe = w(null), ae = w(null), [R, $] = ie(null), L = le((U) => {
    ae.current = U, $(U);
  }, []), ue = qs({
    open: n,
    scroller: () => ae.current,
    row: () => {
      var U;
      return ((U = ae.current) == null ? void 0 : U.querySelector('[data-active="1"]')) ?? null;
    }
  });
  ce(() => {
    if (!n) return;
    const U = (oe) => {
      var Oe, ve;
      const X = oe.target;
      if (X && X.closest("input, textarea, [contenteditable]")) {
        if (F && X === fe.current)
          if (oe.key === "Enter") {
            if (oe.preventDefault(), oe.stopImmediatePropagation(), on(oe)) return;
            Y();
          } else oe.key === "Escape" && (oe.preventDefault(), oe.stopImmediatePropagation(), he());
        return;
      }
      const _ = (Oe = ae.current) == null ? void 0 : Oe.closest(".ui-menu");
      if (!_ || !_.contains(oe.target)) return;
      const Re = _.ownerDocument, de = [..._.querySelectorAll('[data-im-row] > [role="menuitem"]:first-child')], $e = [..._.querySelectorAll(':scope > div:last-child > [role="menuitem"]')], Fe = [...de, ...$e];
      if (oe.key === "ArrowDown" || oe.key === "ArrowUp") {
        oe.preventDefault(), oe.stopImmediatePropagation();
        const Te = Re.activeElement;
        let z = Te ? Fe.indexOf(Te) : -1;
        if (z < 0 && Te) {
          const Ae = Te.closest("[data-im-row]"), Ne = Ae == null ? void 0 : Ae.querySelector('[role="menuitem"]:first-child');
          Ne && (z = de.indexOf(Ne));
        }
        const I = oe.key === "ArrowDown" ? 1 : -1, ke = z < 0 ? I === 1 ? 0 : Fe.length - 1 : (z + I + Fe.length) % Fe.length, ne = Fe[ke];
        ne == null || ne.focus({ preventScroll: !0 }), mn((ne == null ? void 0 : ne.closest("[data-im-row]")) ?? ne, "nearest", ae.current);
        return;
      }
      if (oe.key === "ArrowLeft" || oe.key === "ArrowRight") {
        const Te = Re.activeElement, z = Te == null ? void 0 : Te.closest("[data-im-row]");
        if (!z) return;
        oe.preventDefault(), oe.stopImmediatePropagation();
        const I = [...z.querySelectorAll('[role="menuitem"]')].slice(1);
        if (I.length === 0) return;
        const ke = Te && z.contains(Te) ? I.indexOf(Te) : -1, ne = oe.key === "ArrowRight" ? 1 : -1, Ae = ke < 0 ? 0 : (ke + ne + I.length) % I.length;
        (ve = I[Ae]) == null || ve.focus({ preventScroll: !0 });
        return;
      }
    }, Se = (R == null ? void 0 : R.ownerDocument) ?? null;
    return Se == null || Se.addEventListener("keydown", U, { capture: !0 }), () => Se == null ? void 0 : Se.removeEventListener("keydown", U, { capture: !0 });
  }, [n, F, R]), ce(() => {
    if (!F) return;
    const U = t.find((_) => _.id === F);
    U && !Z && te(U.name);
    const Se = requestAnimationFrame(() => {
      const _ = fe.current;
      _ && (_.focus(), _.select());
    });
    let oe = 0;
    const X = window.setInterval(() => {
      const _ = fe.current;
      if (oe++, !_ || oe > 12) {
        clearInterval(X);
        return;
      }
      _.ownerDocument.activeElement !== _ && (_.focus(), _.select());
    }, 50);
    return () => {
      cancelAnimationFrame(Se), clearInterval(X);
    };
  }, [F]), ce(() => {
    if (F) {
      const U = t.find((Se) => Se.id === F);
      U && !Z && te(U.name);
    }
  }, [F, t]);
  const k = (U, Se) => {
    K(U), te(Se);
  }, Y = () => {
    F && pe.current.trim() && o(F, pe.current.trim()), K(null);
  }, he = () => {
    K(null);
  }, Ce = E || S.replace(/S$/, "").replace(/s$/, "");
  return /* @__PURE__ */ A(xi, { open: n, onOpenChange: (U) => {
    U ? (K(null), te("")) : (F && Z.trim() && o(F, Z.trim()), K(null), te("")), (!U || !m) && e(U);
  }, width: "w-80", theme: y, align: b, trigger: v, morph: O, contentClassName: W, children: [
    /* @__PURE__ */ p("div", { className: `shrink-0 ${M.headerText}`, children: S }),
    /* @__PURE__ */ p("div", { ref: L, "data-im-list": !0, onPointerEnter: ue.engage, onPointerDown: ue.engage, className: "flex-1 min-h-0 overflow-y-auto scrollbar-custom flex flex-col", children: t.map((U) => {
      const Se = U.id === r, oe = F === U.id;
      return /* @__PURE__ */ p("div", { "data-im-row": U.id, "data-active": Se ? "1" : void 0, className: `scroll-my-4 flex items-center gap-1 rounded ${Se || oe ? M.rowActiveBg : M.rowHoverBg} ${F && !oe ? "opacity-40 pointer-events-none" : ""}`, children: oe ? /* @__PURE__ */ A(mt, { children: [
        /* @__PURE__ */ p("div", { className: "flex-1 min-w-0 flex items-center", children: /* @__PURE__ */ p(
          "input",
          {
            ref: fe,
            autoFocus: !0,
            value: Z,
            onChange: (X) => te(X.target.value),
            onKeyDown: (X) => {
              if (X.key === "Enter") {
                if (X.preventDefault(), X.stopPropagation(), on(X)) return;
                Y();
              }
              X.key === "Escape" && (X.preventDefault(), X.stopPropagation(), he());
            },
            className: "w-full outline-none bg-transparent placeholder:text-current placeholder:opacity-50",
            style: q
          }
        ) }),
        /* @__PURE__ */ p(
          Ue.Item,
          {
            className: `shrink-0 ${M.btnSize} rounded flex items-center justify-center outline-none cursor-pointer ${M.editConfirm}`,
            onSelect: (X) => {
              X.preventDefault(), Y();
            },
            onTouchStart: () => {
            },
            children: /* @__PURE__ */ p(Er, { className: M.btnIcon })
          }
        ),
        /* @__PURE__ */ p(
          Ue.Item,
          {
            className: `shrink-0 ${M.btnSize} rounded flex items-center justify-center outline-none cursor-pointer mr-1 ${M.editCancel}`,
            onSelect: (X) => {
              X.preventDefault(), he();
            },
            onTouchStart: () => {
            },
            children: /* @__PURE__ */ p(sr, { className: M.btnIcon })
          }
        )
      ] }) : /* @__PURE__ */ A(mt, { children: [
        /* @__PURE__ */ p(
          Xc,
          {
            item: U,
            isActive: Se,
            itemSize: q,
            itemRender: N,
            closeOnSelect: h,
            onSelect: i,
            d: M
          }
        ),
        /* @__PURE__ */ p(
          Ue.Item,
          {
            className: `shrink-0 ${M.btnSize} rounded flex items-center justify-center outline-none cursor-pointer ${Se ? M.btnActive : M.btnBase}`,
            onSelect: (X) => {
              X.preventDefault(), k(U.id, U.name);
            },
            onTouchStart: () => {
            },
            disabled: m,
            children: /* @__PURE__ */ p(Ra, { className: M.btnIcon })
          }
        ),
        /* @__PURE__ */ p(
          Ue.Item,
          {
            className: `shrink-0 ${M.btnSize} rounded flex items-center justify-center outline-none cursor-pointer ${Se ? M.btnActive : M.btnBase}`,
            onSelect: (X) => {
              X.preventDefault();
              const _ = s(U.id);
              _ && k(_, `${U.name} Copy`);
            },
            onTouchStart: () => {
            },
            disabled: m,
            children: /* @__PURE__ */ p(ws, { className: M.btnIcon })
          }
        ),
        /* @__PURE__ */ p(
          Ue.Item,
          {
            className: `shrink-0 ${M.btnSize} rounded flex items-center justify-center outline-none cursor-pointer mr-1 ${t.length <= T ? M.btnDisabled : Se ? M.btnDangerActive : M.btnDanger}`,
            onSelect: (X) => {
              X.preventDefault(), l(U.id);
            },
            onTouchStart: () => {
            },
            disabled: m || t.length <= T,
            children: /* @__PURE__ */ p(Fi, { className: M.btnIcon })
          }
        )
      ] }) }, U.id);
    }) }),
    /* @__PURE__ */ A("div", { className: `shrink-0 ${F ? "opacity-40 pointer-events-none" : ""}`, children: [
      d && /* @__PURE__ */ A(mt, { children: [
        /* @__PURE__ */ p(Ue.Separator, { className: M.separator }),
        /* @__PURE__ */ A(
          Ue.Item,
          {
            className: `w-full text-left ${M.itemPad} rounded flex items-center gap-2 transition-colors outline-none cursor-pointer select-none ${M.itemDefault} ui-row`,
            onSelect: (U) => {
              U.preventDefault(), d();
            },
            onTouchStart: () => {
            },
            disabled: m,
            children: [
              /* @__PURE__ */ p(ks, { className: `${M.btnIcon} ${M.icon}` }),
              "Reset to Default"
            ]
          }
        )
      ] }),
      (a || u || c || f) && /* @__PURE__ */ p(Ue.Separator, { className: M.separator }),
      a && /* @__PURE__ */ A(
        Ue.Item,
        {
          className: `w-full text-left ${M.itemPad} rounded flex items-center gap-2 transition-colors outline-none cursor-pointer select-none ${M.itemDefault} ui-row`,
          onSelect: (U) => {
            U.preventDefault();
            const Se = a();
            Se && k(Se, "");
          },
          onTouchStart: () => {
          },
          disabled: m,
          children: [
            /* @__PURE__ */ p(fi, { className: `${M.btnIcon} ${M.icon}` }),
            "New ",
            Ce
          ]
        }
      ),
      u && /* @__PURE__ */ A(
        Ue.Item,
        {
          className: `w-full text-left ${M.itemPad} rounded flex items-center gap-2 transition-colors outline-none cursor-pointer select-none ${M.itemDefault} ui-row`,
          onSelect: (U) => {
            U.preventDefault(), u();
          },
          onTouchStart: () => {
          },
          disabled: m,
          children: [
            /* @__PURE__ */ A("svg", { className: `${M.btnIcon} ${M.icon}`, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", children: [
              /* @__PURE__ */ p("path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" }),
              /* @__PURE__ */ p("polyline", { points: "7 10 12 15 17 10" }),
              /* @__PURE__ */ p("line", { x1: "12", y1: "15", x2: "12", y2: "3" })
            ] }),
            "Import"
          ]
        }
      ),
      c && /* @__PURE__ */ A(
        Ue.Item,
        {
          className: `w-full text-left ${M.itemPad} rounded flex items-center gap-2 transition-colors outline-none cursor-pointer select-none ${M.itemDefault} ui-row`,
          onSelect: (U) => {
            U.preventDefault(), c();
          },
          onTouchStart: () => {
          },
          disabled: m,
          children: [
            /* @__PURE__ */ A("svg", { className: `${M.btnIcon} ${M.icon}`, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", children: [
              /* @__PURE__ */ p("path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" }),
              /* @__PURE__ */ p("polyline", { points: "17 8 12 3 7 8" }),
              /* @__PURE__ */ p("line", { x1: "12", y1: "3", x2: "12", y2: "15" })
            ] }),
            "Export"
          ]
        }
      ),
      f && /* @__PURE__ */ A(
        Ue.Item,
        {
          className: `w-full text-left ${M.itemPad} rounded flex items-center gap-2 transition-colors outline-none cursor-pointer select-none ${M.itemDefault} ui-row`,
          onSelect: (U) => {
            U.preventDefault(), f();
          },
          onTouchStart: () => {
          },
          disabled: m,
          children: [
            /* @__PURE__ */ p(Fi, { className: `${M.btnIcon} ${M.icon}` }),
            "Trash"
          ]
        }
      )
    ] })
  ] });
}
function nl({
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
  var $;
  Gs();
  const f = yi(), h = co(), m = Xs(), y = w(!1), b = w(null), x = Pc(), S = !!x && d !== void 0, E = x && d !== void 0 ? x.isSelected(d) : l, v = t || (x && d !== void 0 ? !x.canToggle(d) : !1), T = () => {
    v || (x && d !== void 0 ? x.toggle(d) : n());
  }, N = ro(T, v), { myIndex: O, highlighted: W, setPointer: M, api: q } = tl({
    label: () => Qs(o),
    activate: T,
    disabled: v,
    group: c,
    itemId: d
  }), { query: F } = Yc(), K = F.trim() !== "" && O < 0, Z = Uc(), te = c == null ? void 0 : c.trim(), pe = !!te && O >= 0 && (O === 0 || (($ = q == null ? void 0 : q.items[O - 1]) == null ? void 0 : $.group) !== te), fe = te && x ? ((q == null ? void 0 : q.items) ?? []).filter((L) => L.group === te && L.itemId).map((L) => L.itemId).filter((L) => !x.isDisabled(L)) : [], ae = x && fe.length > 0 ? x.groupState(fe) : "none", R = r === "danger" ? f.itemDanger : f.itemDefault;
  return /* @__PURE__ */ A(mt, { children: [
    pe && /* @__PURE__ */ p(
      "div",
      {
        "data-menu-group": te,
        role: "presentation",
        className: `ui-label shrink-0 select-none font-semibold uppercase tracking-wider ${x && fe.length > 0 ? "" : "pointer-events-none"}`,
        style: m,
        children: x && fe.length > 0 ? /* @__PURE__ */ A("span", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ p(
            "button",
            {
              type: "button",
              tabIndex: -1,
              "aria-label": `Select all ${te}`,
              onMouseDown: (L) => L.preventDefault(),
              onClick: () => x.toggleGroup(fe),
              className: "flex shrink-0 cursor-pointer items-center justify-center rounded pointer-events-auto",
              children: /* @__PURE__ */ p(
                ei,
                {
                  checked: ae === "all",
                  indeterminate: ae === "some",
                  indicator: x.indicator
                }
              )
            }
          ),
          /* @__PURE__ */ p("span", { className: "flex-1 truncate", children: te })
        ] }) : te
      }
    ),
    /* @__PURE__ */ A(
      Ue.Item,
      {
        ref: b,
        id: Z && O >= 0 ? `${Z}-opt-${O}` : void 0,
        "data-ei": O >= 0 ? O : void 0,
        ...S ? { role: "menuitemcheckbox", "aria-checked": E } : {},
        style: { ...h, display: K ? "none" : void 0 },
        className: `w-full text-left rounded flex items-center gap-2 outline-none cursor-pointer select-none ${R} ${S ? "" : l ? "ui-item-selected" : ""} ${W ? "ui-item-highlighted" : ""} ${v ? "opacity-30 pointer-events-none" : ""} ${i}`,
        onSelect: (L) => {
          if (y.current) {
            y.current = !1;
            return;
          }
          if (N.takeGhost()) {
            L.preventDefault();
            return;
          }
          if (N.suppressSelect()) {
            (s || S) && L.preventDefault();
            return;
          }
          if (S) {
            L.preventDefault(), x && d !== void 0 && x.toggle(d);
            return;
          }
          s && L.preventDefault(), n();
        },
        onClick: N.onClick,
        onPointerDown: N.onPointerDown,
        onPointerUp: N.onPointerUp,
        onPointerCancel: N.onPointerCancel,
        onPointerEnter: () => {
          M(O);
        },
        onTouchStart: () => {
        },
        disabled: v,
        children: [
          S && /* @__PURE__ */ p(ei, { checked: E, disabled: v, indicator: x.indicator }),
          e && /* @__PURE__ */ p("span", { className: `${f.icon} shrink-0`, children: e }),
          /* @__PURE__ */ p("span", { className: "flex-1 truncate", children: o }),
          u && /* @__PURE__ */ p("span", { className: "shrink-0 ml-1 flex items-center", children: u }),
          a && /* @__PURE__ */ p(
            "span",
            {
              className: `shrink-0 ml-1 p-0.5 rounded ${f.rightAction}`,
              title: a.title,
              onPointerDown: (L) => {
                L.stopPropagation(), L.preventDefault(), y.current = !0, a.onClick();
              },
              onPointerUp: (L) => L.stopPropagation(),
              onClick: (L) => {
                L.stopPropagation(), L.preventDefault();
              },
              children: a.icon
            }
          )
        ]
      }
    )
  ] });
}
function Qc({ id: n, label: e, icon: t, width: r, side: i = "right", children: o, contentClassName: s, touchPresentation: l }) {
  const { chain: a, setChain: u, morph: c, keyboardOpened: d, setKeyboardOpened: f } = ln(uo), h = a.includes(n), m = l ?? "replace", y = Ye && m === "accordion", b = Ye && m === "replace", x = a[a.length - 1] === n;
  Gs();
  const S = qc(), E = lr(), v = w(null), T = w(null), N = w(null), O = w(0), W = w(0), M = w(null), [q, F] = ie(h), [K, Z] = ie(!1), te = !h && q;
  ce(() => {
    h && F(!0);
  }, [h]);
  const pe = () => u((z) => {
    const I = z.indexOf(n);
    return I >= 0 ? z.slice(0, I) : z;
  }), fe = (z, I) => {
    var nt;
    const ke = (nt = v.current) == null ? void 0 : nt.ownerDocument;
    if (!ke) return;
    let ne = 0;
    const Ae = () => {
      ke.removeEventListener("click", Ne, !0), ke.removeEventListener("pointerdown", xe, !0), ne && window.clearTimeout(ne);
    }, Ne = (je) => {
      if (Math.hypot(je.clientX - z, je.clientY - I) > 14) {
        Ae();
        return;
      }
      const We = je.target;
      if (We != null && We.closest('[role="menuitem"]')) {
        Ae();
        return;
      }
      je.preventDefault(), je.stopImmediatePropagation(), Ae();
    }, xe = () => Ae();
    ke.addEventListener("click", Ne, !0), ke.addEventListener("pointerdown", xe, !0), ne = window.setTimeout(Ae, 600);
  }, ae = () => {
    if (b && Gn(c)) {
      const z = T.current, I = N.current;
      if (z && I && z.isConnected && I.isConnected) {
        const ke = z.getBoundingClientRect();
        delete I.dataset.submenuOpen, delete I.dataset.submenuInert, z.style.visibility = "hidden", Zr(W, I, ke);
      }
    }
    pe();
  }, R = bi(), $ = fo(), L = w($);
  L.current = $;
  const ue = w(null);
  ce(() => {
    var I;
    const z = {
      label: e,
      activate: () => {
        f(n), u((ke) => ke.includes(n) ? ke : [...ke, n]);
      },
      submenu: !0
    };
    return ue.current = z, (I = L.current) == null ? void 0 : I.register(z);
  }, []);
  const k = $ && ue.current ? $.items.indexOf(ue.current) : -1, Y = k >= 0 && k === $.highlightedIndex, he = le(() => {
    const z = v.current;
    if (!z) return null;
    const I = z.getBoundingClientRect();
    return { left: I.left, top: I.top, width: I.width, height: I.height };
  }, []), Ce = mi({
    visible: h,
    /* Replace owns the transition (FLIP via playRectMorph on both edges);
       the generic scale/fade would fight it. Desktop side flyouts keep it. */
    morph: c && !b,
    anchor: he,
    onClosed: () => F(!1)
  }), U = w(() => {
  }), Se = w(() => {
  }), oe = w(() => {
  });
  ho(h && x, R, U, {
    onCloseSub: () => {
      ae(), $ && k >= 0 && $.setHighlighted(k, "keyboard");
    }
  });
  const X = w(d);
  X.current = d, ce(() => {
    h && (X.current === n ? (R.setHighlighted(0, "keyboard"), requestAnimationFrame(() => {
      var z;
      return (z = T.current) == null ? void 0 : z.focus();
    }), f(null)) : R.setHighlighted(-1, "keyboard"));
  }, [h]), mo(h, Se), po(h, R, U, T, !x, oe), ce(() => {
    if (!y || !h) return;
    const z = v.current, I = (z == null ? void 0 : z.closest("[data-submenu-panel]")) ?? (z == null ? void 0 : z.closest('[role="menu"]'));
    if (I)
      return I.dataset.submenuOpen = "accordion", () => {
        delete I.dataset.submenuOpen;
      };
  }, [y, h]);
  const [_, Re] = ie(null);
  Ge(() => {
    if (!h || !Ye || y) {
      Re(null);
      return;
    }
    const z = v.current, I = z == null ? void 0 : z.closest('[role="menu"]');
    if (!z || !I) return;
    N.current = I;
    const ke = z.getBoundingClientRect(), ne = I.getBoundingClientRect(), Ae = parseInt(getComputedStyle(I).zIndex, 10) || 0;
    Re({
      presentation: "replace",
      sideOffset: ne.left - ke.right,
      alignOffset: ne.top - ke.top,
      width: ne.width,
      childZ: Ae + 2
    }), I.dataset.submenuOpen = "replace", T.current && Gn(c) && (T.current.style.visibility = "hidden");
    const Ne = window.setTimeout(() => {
      I.isConnected && (I.dataset.submenuInert = "replace");
    }, 320);
    return () => {
      window.clearTimeout(Ne), delete I.dataset.submenuOpen, delete I.dataset.submenuInert, N.current === I && (N.current = null);
    };
  }, [h, m]), Ge(() => {
    if (!h || !b || !_ || !K || !Gn(c)) return;
    const z = T.current, I = N.current;
    if (!z || !I) return;
    z.style.visibility = "hidden";
    let ke = 0, ne = 0;
    return ke = requestAnimationFrame(() => {
      ne = requestAnimationFrame(() => {
        if (!z.isConnected || !I.isConnected) return;
        const Ae = I.getBoundingClientRect();
        !Ae.width || !Ae.height || (z.style.visibility = "visible", Zr(O, z, Ae));
      });
    }), () => {
      cancelAnimationFrame(ke), cancelAnimationFrame(ne);
    };
  }, [h, b, _, K]), rt.useLayoutEffect(() => {
    var I;
    if (!h || R.highlightedIndex < 0 || R.pointerDriven) return;
    const z = (I = T.current) == null ? void 0 : I.querySelector(`[data-ei="${R.highlightedIndex}"]`);
    mn(z, "nearest", T.current);
  }, [h, R.highlightedIndex, R.pointerDriven]);
  const de = w(null), $e = le((z) => {
    var I;
    if (z) {
      z.addEventListener("keydown", U.current, { capture: !0 }), z.addEventListener("wheel", Se.current, { passive: !1 });
      const ke = z.ownerDocument;
      de.current = ke, ke.addEventListener("keydown", oe.current, { capture: !0 });
    } else
      (I = de.current) == null || I.removeEventListener("keydown", oe.current, { capture: !0 }), de.current = null;
    T.current = z, Z(!!z), Ce(z);
  }, [Ce]), Fe = Xe(), Oe = { padding: `${H(8, 12, Fe)}px ${H(12, 16, Fe)}px`, fontSize: H(12, 14, Fe) }, ve = `w-full text-left rounded flex items-center gap-2 outline-none cursor-pointer select-none justify-between ui-item${Y ? " ui-item-highlighted" : ""}${te ? " ui-sub-closing" : ""}`, Te = `ui-menu rounded-lg shadow-xl z-[210] p-1 flex flex-col select-none max-h-[min(60vh,24rem)] overflow-y-auto min-w-0 scrollbar-custom ${r || "w-48"} ${s || ""}`;
  return /* @__PURE__ */ A(Ue.Sub, { open: h || q, onOpenChange: (z) => u((I) => {
    if (!z) {
      const ke = I.indexOf(n);
      return ke >= 0 ? I.slice(0, ke) : I;
    }
    return I.includes(n) ? I : [...I, n];
  }), children: [
    /* @__PURE__ */ A(
      Ue.SubTrigger,
      {
        ref: v,
        "data-ei": k >= 0 ? k : void 0,
        "data-submenu-header": Ye ? "true" : void 0,
        style: Oe,
        className: ve,
        onTouchStart: () => {
        },
        onPointerEnter: () => {
          $ && k >= 0 && $.setHighlighted(k, "pointer");
        },
        onPointerDown: (z) => {
          z.pointerType === "pen" ? (z.preventDefault(), u((I) => h ? I.slice(0, I.indexOf(n)) : [...I, n])) : b && z.pointerType === "touch" && (M.current = { x: z.clientX, y: z.clientY });
        },
        onPointerUp: (z) => {
          if (!b || z.pointerType !== "touch") return;
          const I = M.current;
          M.current = null, !(!I || h) && (Math.hypot(z.clientX - I.x, z.clientY - I.y) > 8 || (f(null), fe(z.clientX, z.clientY), u((ke) => ke.includes(n) ? ke : [...ke, n])));
        },
        onPointerCancel: () => {
          M.current = null;
        },
        onClick: (z) => {
          if (Bs(z.currentTarget, z)) {
            z.preventDefault();
            return;
          }
          !y || !h || (z.preventDefault(), z.stopPropagation(), ae());
        },
        children: [
          i === "left" && /* @__PURE__ */ p(Ur, { className: "w-3 h-3 ui-icon rotate-180 order-first" }),
          /* @__PURE__ */ A("span", { className: "flex items-center gap-2", children: [
            t && /* @__PURE__ */ p("span", { className: "ui-icon shrink-0", children: t }),
            e
          ] }),
          i === "right" && /* @__PURE__ */ p(Ur, { className: "w-3 h-3 ui-icon" })
        ]
      }
    ),
    y && h && /* The accordion body: rendered INLINE in the parent card, below the
    reordered header row. No portal, no positioning — the card simply
    grows and the panel fades/slides in. */
    /* @__PURE__ */ p("div", { "data-submenu-panel": !0, className: "ui-submenu-panel", children: o }),
    !y && /* @__PURE__ */ p(Ue.Portal, { container: E ?? void 0, children: /* @__PURE__ */ p(
      Ue.SubContent,
      {
        ref: $e,
        ...S,
        "data-submenu-presentation": _ == null ? void 0 : _.presentation,
        className: Te,
        align: _ ? "start" : void 0,
        sideOffset: _ ? _.sideOffset : 8,
        alignOffset: _ ? _.alignOffset : -4,
        collisionPadding: 8,
        style: _ ? { width: _.width, zIndex: _.childZ } : void 0,
        onPointerLeave: R.pointerLeave,
        onFocusOutside: (z) => {
          const I = z.target, ke = T.current;
          if (!I || !ke) return;
          const ne = I.closest('[role="menu"], [data-radix-menu-content], [data-radix-popper-content-wrapper]');
          if (!ne) return;
          if (ke.contains(I) || ke.contains(ne)) {
            z.preventDefault();
            return;
          }
          const Ae = ne.getAttribute("aria-labelledby"), Ne = Ae ? I.ownerDocument.getElementById(Ae) : null;
          Ne && ke.contains(Ne) && z.preventDefault();
        },
        children: /* @__PURE__ */ A(Rr.Provider, { value: R, children: [
          _ && /* Back is a NORMAL menu item (same row height/padding as every
          other row), pinned above the scrolling list with the standard
          divider beneath it. It names the immediate parent. */
          /* @__PURE__ */ p(
            "div",
            {
              "data-submenu-back": !0,
              className: "sticky -top-1 z-10 -mx-1 -mt-1 mb-1 shrink-0 border-b border-[color:var(--ui-sep)] bg-[var(--ui-menu-bg)]",
              children: /* @__PURE__ */ p(
                nl,
                {
                  keepOpen: !0,
                  onClick: ae,
                  icon: /* @__PURE__ */ p(Ss, { className: "h-3.5 w-3.5 shrink-0" }),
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
const _n = 8, Bp = ({ open: n, x: e, y: t, onClose: r, children: i, containerRef: o, label: s = "Context menu", theme: l, morph: a = !0 }) => {
  const u = jt(), c = l ? { theme: l, attrs: { "data-theme": l } } : u ? Ws(void 0, u) : { theme: "light", attrs: { "data-theme": "light" } }, { theme: d } = c, f = Xe(), h = H(12, 14, f), m = w(null), y = Ar(), [b, x] = ie(!1), [S, E] = ie([]), [v, T] = ie(null), N = bi();
  ce(() => {
    if (n)
      return N.setHighlighted(-1, "keyboard"), _s(r);
  }, [n, r]);
  const O = w({ left: e, top: t });
  n && (O.current = { left: e, top: t });
  const W = le(() => ({ left: O.current.left, top: O.current.top, width: 0, height: 0 }), []), M = mi({
    visible: !0,
    morph: a,
    anchor: W,
    cloneOnUnmount: !0
  }), q = w(() => {
  }), F = w(() => {
  }), K = w(() => {
  });
  ho(n, N, q), Ge(() => {
    if (!n || N.highlightedIndex < 0 || N.pointerDriven) return;
    const ae = m.current;
    mn(
      ae == null ? void 0 : ae.querySelector(`[data-ei="${N.highlightedIndex}"]`),
      "nearest",
      ae
    );
  }, [n, N.highlightedIndex, N.pointerDriven]), mo(n, F), po(n, N, q, m, S.length > 0, K);
  const Z = w(null), te = le((ae) => {
    var R;
    if (ae) {
      ae.addEventListener("keydown", q.current, { capture: !0 }), ae.addEventListener("wheel", F.current, { passive: !1 });
      const $ = ae.ownerDocument;
      Z.current = $, $.addEventListener("keydown", K.current, { capture: !0 });
    } else
      (R = Z.current) == null || R.removeEventListener("keydown", K.current, { capture: !0 }), Z.current = null;
    m.current = ae, x(!!ae), M(ae);
  }, [M]), [pe, fe] = ie(null);
  return Ge(() => {
    var _;
    if (!n || !b || !m.current) return;
    const ae = m.current, R = ae.offsetWidth, $ = ae.offsetHeight, L = y ?? null, ue = L ? Ls(L) : { x: 0, y: 0, width: 0, height: 0 }, k = L ? Ps(L.document) : { left: 0, right: 0, top: 0, bottom: 0 }, Y = (_ = o == null ? void 0 : o.current) == null ? void 0 : _.getBoundingClientRect(), he = (Y ? Y.right : ue.x + ue.width) - k.right, Ce = (Y ? Y.bottom : ue.y + ue.height) - k.bottom, U = (Y ? Y.left : ue.x) + k.left, Se = (Y ? Y.top : ue.y) + k.top;
    let oe = Math.max(Se + _n, O.current.top), X = Math.max(U + _n, O.current.left);
    X + R > he && (X = Math.max(U + _n, he - R - _n)), oe + $ > Ce && (oe = Math.max(Se + _n, Ce - $ - _n)), fe({ left: X, top: oe });
  }, [n, b, e, t, o]), n ? /* @__PURE__ */ A(Ue.Root, { open: n, onOpenChange: (ae) => {
    ae || r();
  }, modal: !1, children: [
    /* @__PURE__ */ p(Ue.Trigger, { asChild: !0, children: /* @__PURE__ */ p("span", { style: { position: "fixed", inset: 0 }, "aria-hidden": "true" }) }),
    /* @__PURE__ */ p(Ue.Portal, { children: /* @__PURE__ */ p(lo.Provider, { value: d, children: /* @__PURE__ */ p(ao.Provider, { value: c.attrs, children: /* @__PURE__ */ p(uo.Provider, { value: { chain: S, setChain: E, morph: a, keyboardOpened: v, setKeyboardOpened: T }, children: /* @__PURE__ */ p(Rr.Provider, { value: N, children: /* @__PURE__ */ p(
      Ue.Content,
      {
        ref: te,
        ...c.attrs,
        "aria-label": s,
        "aria-labelledby": void 0,
        "data-ui-fixed": !0,
        className: "fixed ui-menu rounded-lg shadow-xl p-1 z-[9999] min-w-[180px] max-h-[85vh] overflow-y-auto scrollbar-custom",
        style: {
          fontSize: h,
          left: (pe == null ? void 0 : pe.left) ?? O.current.left,
          top: (pe == null ? void 0 : pe.top) ?? O.current.top,
          touchAction: "manipulation"
        },
        onPointerLeave: N.pointerLeave,
        children: i
      }
    ) }) }) }) }) })
  ] }) : null;
}, Hp = ({ onClick: n, variant: e = "default", icon: t, disabled: r = !1, selected: i = !1, trailing: o, children: s }) => {
  const l = Xe(), a = { padding: `${H(8, 12, l)}px ${H(12, 16, l)}px`, fontSize: H(12, 14, l) }, u = fo(), c = w(u);
  c.current = u;
  const d = w(null), f = Hs();
  ce(() => {
    var b;
    const y = { label: Qs(s), activate: () => {
      r || n();
    } };
    return d.current = y, (b = c.current) == null ? void 0 : b.register(y);
  }, []);
  const h = u && d.current ? u.items.indexOf(d.current) : -1, m = !r && h >= 0 && h === u.highlightedIndex;
  return /* @__PURE__ */ A(
    Ue.Item,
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
}, _p = () => /* @__PURE__ */ p(Ue.Separator, { className: "ui-sep my-1" }), jp = (n) => /* @__PURE__ */ p(Qc, { ...n, width: n.width || "min-w-[180px]!", contentClassName: "z-[10000]" }), Je = 8, rl = "[data-modal-stack]", qr = 0.94;
function Fo({
  iconSize: n,
  boxSize: e,
  marginY: t,
  marginRight: r
}) {
  return /* @__PURE__ */ p(
    Dn.Close,
    {
      "data-modal-close": !0,
      "aria-label": "Close",
      title: "Close",
      style: { width: e, height: e, marginTop: t, marginBottom: t, marginRight: r },
      className: "cursor-pointer inline-flex items-center justify-center shrink-0 rounded-md text-[color:var(--ui-modal-muted)] hover:text-[color:var(--ui-modal-title)] transition-colors",
      children: /* @__PURE__ */ p(sr, { "aria-hidden": "true", style: { width: n, height: n } })
    }
  );
}
function jn() {
  return typeof window < "u" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
function vn(n) {
  if (!n) return { top: 0, height: 0, bottom: 0 };
  const e = n.visualViewport, t = e ? e.offsetTop : 0, r = e ? e.height : n.innerHeight;
  return { top: t, height: r, bottom: t + r };
}
function Zc(n, e, t) {
  const r = ++n.current;
  e.style.transition = "none", e.style.transformOrigin = "center", e.style.transform = `scale(${qr})`, e.getBoundingClientRect(), requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      n.current === r && (e.style.transition = `transform ${Mt}ms ${En}`, e.style.transform = "none", window.setTimeout(() => {
        n.current === r && (e.style.transition = "", e.style.transform = "", e.style.transformOrigin = "", t());
      }, Mt + 60));
    });
  });
}
function Bo(n, e, t) {
  const r = ++n.current, i = e.getBoundingClientRect(), o = 1 - qr, s = { left: i.left + i.width * o / 2, top: i.top + i.height * o / 2, width: i.width * qr, height: i.height * qr };
  e.style.transition = `transform ${Mt}ms ${En}, opacity 170ms ease`, e.style.transformOrigin = "0 0", e.style.transform = Is(i, s), e.style.opacity = "0", window.setTimeout(() => {
    n.current === r && (e.style.visibility = "hidden", t(), requestAnimationFrame(() => {
      n.current !== r || e.isConnected || (e.style.transition = "", e.style.transform = "", e.style.transformOrigin = "", e.style.opacity = "", e.style.visibility = "");
    }));
  }, Mt + 60);
}
function Ai(n) {
  const e = n.parentNode;
  return e ? Array.from(e.children).filter((t) => _t(t) && t !== n && t.matches(rl) && (t.compareDocumentPosition(n) & Node.DOCUMENT_POSITION_FOLLOWING) !== 0).filter((t) => t.getAttribute("data-state") === "open") : [];
}
function Lr(n) {
  const e = n.parentNode;
  return e ? Array.from(e.children).filter((t) => _t(t) && t !== n && t.matches(rl) && (t.compareDocumentPosition(n) & Node.DOCUMENT_POSITION_PRECEDING) !== 0).filter((t) => t.getAttribute("data-state") === "open") : [];
}
function eu({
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
  const y = jt(), b = io(
    { mode: f, accent: m, surface: h, context: "surface" },
    y
  ), x = b.mode, S = b.surface, E = b.accent, v = w(null), T = w(null), N = w(null), O = Xe(), W = H(20, 24, O), M = H(10, 12, O), q = H(12, 14, O), F = H(14, 16, O), K = H(20, 24, O), Z = H(20, 24, O), te = H(20, 24, O), pe = H(14, 16, O), fe = H(16, 20, O), ae = H(36, 44, O), R = -(ae - Math.round(q * 1.42)) / 2, $ = -(ae - Math.round(F * 1.42)) / 2, L = -(ae - pe) / 2, ue = -(ae - fe) / 2, k = H(10, 12, O), Y = H(12, 14, O), he = H(8, 10, O), Ce = H(4, 6, O), U = { padding: `${M}px ${W}px` }, Se = { fontSize: q }, oe = { padding: `${Z}px ${K}px 16px ${K}px` }, X = { fontSize: F }, _ = { padding: `0 ${K}px 16px` }, Re = { padding: `${te}px ${K}px` }, de = { fontSize: k, padding: `${Ce}px ${he}px` }, [$e, Fe] = ie(!1), Oe = w(null), ve = le((C) => {
    v.current = C, C && (Oe.current = C), Fe(C !== null);
  }, []), Te = lr(), z = Ar(), I = w(z);
  I.current = z;
  const ke = w(null), ne = w(!1), [Ae, Ne] = ie(null), xe = w(null), nt = w(!1), je = w(!1), We = w(0), Qe = w({ w: 0, h: 0 }), At = w(!1), [B, J] = ie(!1), [He, Ee] = ie(!1), gt = w(0), yt = w(!1), [qe, Ze] = ie(!1), Rt = w(a);
  Rt.current = a;
  const dt = w(!1), et = w(!1), Lt = () => {
    et.current = !0, J(!0);
  }, St = () => {
    et.current = !1, J(!1);
  };
  ce(() => {
    n || (Ne(null), At.current = !1, nt.current = !1, Ee(!1));
  }, [n]), Ge(() => {
    if (n && !ne.current) {
      const C = I.current ?? (typeof window < "u" ? window : null), re = (C == null ? void 0 : C.document) ?? (typeof document < "u" ? document : null);
      re && (Oe.current = null, ke.current = gc(re, v.current));
    }
    ne.current = n;
  }, [n]);
  const Pt = le((C) => {
    C.preventDefault();
    const re = ke.current;
    if (!re) return;
    const me = Oe.current;
    me && (me.isConnected || (ke.current = null, yc(re, me)));
  }, []);
  Ge(() => {
    if (!n || At.current || !$e || !v.current) return;
    At.current = !0;
    const C = v.current.getBoundingClientRect(), re = I.current ?? null, me = (re == null ? void 0 : re.innerWidth) ?? 0, Le = vn(re);
    Ne({
      left: Math.max(Je, Math.min((me - C.width) / 2, me - C.width - Je)),
      top: Math.max(Le.top + Je, Math.min(Le.top + (Le.height - C.height) / 2, Le.bottom - C.height - Je))
    });
  }, [n, $e]), Ge(() => {
    if (!n || !$e || !a || jn() || !v.current) return;
    const C = v.current, re = Ai(C), me = re[re.length - 1];
    Lt(), me ? Zr(gt, C, me.getBoundingClientRect(), St) : Zc(gt, C, St);
  }, [n, $e]);
  const Ot = le(() => {
    if (!c || yt.current) return;
    const C = v.current, re = !!C && Ai(C).length > 0;
    if (!C || !a || jn() || re) {
      e();
      return;
    }
    yt.current = !0, Ze(!0), dt.current = !0, Lt(), Bo(gt, C, () => {
      yt.current = !1, Ze(!1), St(), e();
    });
  }, [a, e, c]), ft = le(() => {
    const C = v.current;
    if (!C || dt.current || !Rt.current || jn() || Ai(C).length > 0) return;
    const re = C.ownerDocument, me = C.cloneNode(!0);
    me.removeAttribute("data-modal-stack"), me.removeAttribute("data-state"), me.removeAttribute("role"), me.removeAttribute("data-aria-hidden"), me.removeAttribute("tabindex"), me.setAttribute("aria-hidden", "true"), me.style.pointerEvents = "none", re.body.appendChild(me), Bo({ current: 0 }, me, () => {
      me.isConnected && me.remove();
    });
  }, []);
  Ge(() => () => ft(), [ft]);
  const D = w(n);
  Ge(() => {
    const C = D.current;
    D.current = n, C && !n && ft();
  }, [n, $e, ft]), ce(() => {
    if (!n || !$e || !a || !v.current) return;
    const C = v.current, re = C.parentNode;
    if (!re) return;
    let me = 0, Le = null, we = !1;
    const Pe = () => {
      me = 0;
      const Be = Lr(C);
      if (Be.length > 0)
        C.style.opacity = "", C.style.pointerEvents = "", Le = Be[Be.length - 1].getBoundingClientRect(), we = !0, me = requestAnimationFrame(Pe);
      else if (we) {
        we = !1, Le && !jn() && (Lt(), Zr(gt, C, Le, St)), Le = null;
        const ht = I.current ?? null;
        ht == null || ht.setTimeout(() => {
          !C || !C.isConnected || getComputedStyle(C).opacity !== "1" && (C.style.opacity = "1", C.style.pointerEvents = "");
        }, 240);
      }
    }, Ke = new MutationObserver(() => {
      !me && Lr(C).length > 0 && (me = requestAnimationFrame(Pe));
    });
    return Ke.observe(re, { childList: !0 }), () => {
      Ke.disconnect(), me && cancelAnimationFrame(me);
    };
  }, [n, $e]), ce(() => {
    if (!$e || !a || jn() || !v.current) return;
    const C = v.current;
    let re = Math.round(C.getBoundingClientRect().height), me = !1;
    const Le = new ResizeObserver(() => {
      if (!C.isConnected) return;
      const we = Math.round(C.getBoundingClientRect().height);
      if (!me) {
        me = !0, re = we;
        return;
      }
      if (Math.abs(we - re) < 1) return;
      if (xe.current || yt.current || Lr(C).length > 0) {
        re = we;
        return;
      }
      if (et.current) return;
      const Pe = re;
      re = we, Lt();
      const Ke = C.getBoundingClientRect(), Be = vn(I.current ?? null), ht = !nt.current && !je.current, Jt = ht ? Be.top + (Be.height - Pe) / 2 : Ke.top, Ve = ht ? Be.top + (Be.height - we) / 2 : Ke.top;
      C.style.transition = "none", C.style.height = `${Pe}px`, ht && (C.style.top = `${Jt}px`), T.current && (T.current.style.overflow = "hidden"), C.getBoundingClientRect(), requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          C.style.height === `${Pe}px` && (C.style.transition = `height ${Mt}ms ${En}${ht ? `, top ${Mt}ms ${En}` : ""}`, C.style.height = `${we}px`, ht && (C.style.top = `${Ve}px`), window.setTimeout(() => {
            C.style.height === `${we}px` && (C.style.transition = "", C.style.height = "", T.current && (T.current.style.overflow = ""), ht && Ne({ left: Ke.left, top: Ve }), St());
          }, Mt + 60));
        });
      });
    });
    return Le.observe(C), () => Le.disconnect();
  }, [$e]), ce(() => {
    if (!$e || !v.current || a && !jn()) return;
    const C = v.current, re = new ResizeObserver(() => {
      if (!C.isConnected || xe.current || yt.current || je.current || Lr(C).length > 0) return;
      const me = I.current ?? null, Le = vn(me), we = (me == null ? void 0 : me.innerWidth) ?? 0, Pe = C.getBoundingClientRect(), Ke = Math.max(Le.top + Je, Math.min(Pe.top, Le.bottom - Pe.height - Je)), Be = Math.max(Je, Math.min(Pe.left, we - Pe.width - Je));
      (Math.abs(Ke - Pe.top) > 0.5 || Math.abs(Be - Pe.left) > 0.5) && Ne({ left: Be, top: Ke });
    });
    return re.observe(C), () => re.disconnect();
  }, [$e, a]);
  const G = le(() => {
    const C = v.current;
    if (!C) return null;
    const re = C.getBoundingClientRect();
    return { left: re.left, top: re.top, width: re.width, height: re.height };
  }, []), ye = le((C, re) => {
    const me = I.current ?? null, Le = (me == null ? void 0 : me.innerWidth) ?? 0, we = vn(me), Pe = G(), Ke = Pe ? Pe.width : Math.min(Le - Je * 2, 576), Be = Pe ? Pe.height : Math.min(we.height - Je * 2, 400);
    return {
      left: Math.max(Je, Math.min(C, Le - Ke - Je)),
      top: Math.max(we.top + Je, Math.min(re, we.bottom - Be - Je))
    };
  }, [G]);
  ce(() => {
    if (!n) return;
    const C = I.current ?? null, re = (C == null ? void 0 : C.visualViewport) ?? null;
    if (!C || !re) return;
    const me = 120;
    je.current = !1, Qe.current = { w: C.innerWidth, h: C.innerHeight };
    let Le = 0;
    const we = () => {
      if (yt.current || xe.current) return;
      const Ke = (C == null ? void 0 : C.innerHeight) ?? 0, Be = (C == null ? void 0 : C.innerWidth) ?? 0, Jt = vn(C).height < Ke - me, Ve = Ke < Qe.current.h - me && Be === Qe.current.w;
      Jt || Ve ? (je.current = !0, We.current && (clearTimeout(We.current), We.current = 0)) : We.current || (We.current = (C == null ? void 0 : C.setTimeout(() => {
        je.current = !1, We.current = 0, Ee(!1);
      }, 600)) ?? 0), Ee(je.current), !Le && (Le = requestAnimationFrame(() => {
        var Kt;
        Le = 0;
        const xn = v.current;
        if (!xn) return;
        const Wt = vn(I.current ?? null), Nt = xn.getBoundingClientRect(), Me = ((Kt = I.current) == null ? void 0 : Kt.innerWidth) ?? 0, qt = (C == null ? void 0 : C.innerHeight) ?? 0, An = Wt.height < qt - me || qt < Qe.current.h - me && (C == null ? void 0 : C.innerWidth) === Qe.current.w;
        Qe.current = { w: (C == null ? void 0 : C.innerWidth) ?? 0, h: qt };
        const it = Nt.top >= Wt.top + Je && Nt.bottom <= Wt.bottom - Je, un = () => {
          Ne({
            left: Math.max(Je, Math.min((Me - Nt.width) / 2, Me - Nt.width - Je)),
            top: Math.max(Wt.top + Je, Math.min(Wt.top + (Wt.height - Nt.height) / 2, Wt.bottom - Nt.height - Je))
          });
        };
        if (An && !Ye) {
          if (nt.current) {
            it || Ne(ye(Nt.left, Nt.top));
            return;
          }
          if (it) return;
          un();
          return;
        }
        if (!je.current) {
          if (nt.current) {
            it || Ne(ye(Nt.left, Nt.top));
            return;
          }
          it || un();
        }
      }));
    };
    re.addEventListener("resize", we), re.addEventListener("scroll", we);
    const Pe = () => {
      yt.current || xe.current || Le || (Le = requestAnimationFrame(() => {
        Le = 0;
        const Ke = v.current;
        if (!Ke) return;
        const Be = I.current ?? null, ht = vn(Be), Jt = (Be == null ? void 0 : Be.innerWidth) ?? 0, Ve = Ke.getBoundingClientRect();
        if (nt.current) {
          Ne(ye(Ve.left, Ve.top));
          return;
        }
        Ne({
          left: Math.max(Je, Math.min((Jt - Ve.width) / 2, Jt - Ve.width - Je)),
          top: Math.max(ht.top + Je, Math.min(ht.top + (ht.height - Ve.height) / 2, ht.bottom - Ve.height - Je))
        });
      }));
    };
    return C.addEventListener("orientationchange", Pe), () => {
      re.removeEventListener("resize", we), re.removeEventListener("scroll", we), C.removeEventListener("orientationchange", Pe), Le && cancelAnimationFrame(Le), We.current && clearTimeout(We.current);
    };
  }, [n, ye]);
  const ze = le((C) => {
    if (C.target.closest("button")) return;
    nt.current = !0;
    const re = G();
    re && (Ne(ye(re.left, re.top)), xe.current = { startX: C.clientX, startY: C.clientY, posX: re.left, posY: re.top }, C.target.setPointerCapture(C.pointerId));
  }, [G, ye]), at = le((C) => {
    const re = xe.current;
    re && (C.preventDefault(), Ne(ye(re.posX + C.clientX - re.startX, re.posY + C.clientY - re.startY)));
  }, [ye]), Tt = le(() => {
    xe.current = null;
  }, []), bt = xe.current !== null, Qt = le(() => {
    nt.current = !1;
    const C = I.current ?? null, re = vn(C), me = (C == null ? void 0 : C.innerWidth) ?? 0, Le = v.current, we = Le ? Le.getBoundingClientRect() : { width: 0, height: 0 };
    Ne({
      left: Math.max(Je, Math.min((me - we.width) / 2, me - we.width - Je)),
      top: Math.max(re.top + Je, Math.min(re.top + (re.height - we.height) / 2, re.bottom - we.height - Je))
    });
  }, []), It = w(0), Zt = le(() => {
    const C = Date.now();
    C - It.current < 300 ? (It.current = 0, Qt()) : It.current = C;
  }, [Qt]), zt = Ae !== null, cn = zt ? "" : "left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2", yn = `${i ? `${i} w-full` : "max-w-xl w-full"}`, bn = {
    ...zt ? { left: Ae.left, top: Ae.top } : {},
    width: `min(100%, calc(100dvw - ${Je * 2}px))`,
    /* Keyboard up: drop the max-height clamp entirely so the modal can exit
       the visible viewport at its natural size instead of being compressed. */
    ...He ? {} : { maxHeight: `calc(100dvh - ${Je * 2}px)` }
  }, _e = le((C) => {
    if (C.key !== "Enter" || C.shiftKey || C.metaKey || C.ctrlKey || C.altKey) return;
    const re = C.target, me = N.current;
    if (!(!!re.closest("[data-modal-close]") || !!me && me.contains(re) && !!re.closest('button, a, [role="button"]')) && re.closest('input, textarea, select, button, a, [contenteditable], [role="button"], [role="menuitem"], [role="option"], [role="radio"], [role="checkbox"]') || document.querySelector('[data-radix-menu-content][data-state="open"], [data-radix-popper-content-wrapper][data-state="open"]') || !me) return;
    const we = Array.from(me.querySelectorAll("button[data-modal-confirm]")), Pe = we.length > 0 ? we : Array.from(me.querySelectorAll("button")), Ke = Pe[Pe.length - 1];
    !Ke || Ke.disabled || (C.preventDefault(), Ke.click());
  }, []);
  return /* @__PURE__ */ p(oo, { theme: b, children: /* @__PURE__ */ p(Dn.Root, { open: n, onOpenChange: (C) => {
    C || Ot();
  }, children: /* @__PURE__ */ A(Dn.Portal, { container: Te ?? void 0, children: [
    /* @__PURE__ */ p(
      Dn.Overlay,
      {
        className: `ui-modal-overlay fixed inset-0 z-[9999]${qe ? " ui-modal-overlay-closing" : ""}`,
        style: { touchAction: "manipulation" },
        onTouchEnd: (C) => {
          document.querySelector('[data-radix-menu-content][data-state="open"], [data-radix-popper-content-wrapper][data-state="open"]') || (C.preventDefault(), d && Ot());
        }
      }
    ),
    /* @__PURE__ */ A(
      Dn.Content,
      {
        ref: ve,
        onCloseAutoFocus: Pt,
        onKeyDown: _e,
        onInteractOutside: (C) => {
          d || C.preventDefault();
        },
        "data-modal-stack": !0,
        "data-mode": x,
        "data-accent": E,
        "data-surface": S,
        className: `ui-modal fixed z-[10000] bg-[var(--ui-modal-bg)] border border-[color:var(--ui-modal-border)] rounded-lg shadow-xl overflow-hidden flex flex-col focus:outline-none ${cn} ${yn}`,
        style: { touchAction: "manipulation", colorScheme: x, ...Object.keys(bn).length > 0 ? bn : {} },
        children: [
          u ? /* @__PURE__ */ A(
            "div",
            {
              style: oe,
              className: `flex items-center justify-between ${bt ? "cursor-grabbing" : "cursor-grab"}`,
              "data-testid": "modal-header",
              onPointerDown: (C) => {
                B || ze(C);
              },
              onPointerMove: at,
              onPointerUp: Tt,
              onClick: Zt,
              children: [
                /* @__PURE__ */ p(Dn.Title, { style: X, className: "font-bold text-[color:var(--ui-modal-title)] truncate", children: t }),
                c && /* @__PURE__ */ p(
                  Fo,
                  {
                    iconSize: fe,
                    boxSize: ae,
                    marginY: $,
                    marginRight: ue
                  }
                )
              ]
            }
          ) : /* @__PURE__ */ A(
            "div",
            {
              style: U,
              className: `ui-modal-header flex items-center justify-between border-b border-[color:var(--ui-modal-header-border)] shrink-0 bg-[var(--ui-modal-header-bg)] ${bt ? "cursor-grabbing" : "cursor-grab"}`,
              "data-testid": "modal-header",
              onPointerDown: (C) => {
                B || ze(C);
              },
              onPointerMove: at,
              onPointerUp: Tt,
              onClick: Zt,
              children: [
                /* @__PURE__ */ A("div", { className: "flex items-center gap-2 min-w-0", children: [
                  r && /* @__PURE__ */ p("span", { className: "text-[color:var(--ui-modal-icon)] shrink-0", children: r }),
                  /* @__PURE__ */ p(Dn.Title, { style: Se, className: "font-bold text-[color:var(--ui-modal-title)] truncate", children: t })
                ] }),
                /* @__PURE__ */ A("div", { className: "flex items-center gap-2", children: [
                  l && /* @__PURE__ */ A("button", { onClick: l, style: de, className: "cursor-pointer flex items-center gap-1 text-[color:var(--ui-modal-muted)] hover:text-[color:var(--ui-modal-muted-hover)] transition-colors bg-[var(--ui-modal-control-bg)] hover:bg-[var(--ui-modal-control-hover-bg)] rounded shrink-0", children: [
                    /* @__PURE__ */ p(ks, { style: { width: Y, height: Y } }),
                    "Reset"
                  ] }),
                  c && /* @__PURE__ */ p(
                    Fo,
                    {
                      iconSize: pe,
                      boxSize: ae,
                      marginY: R,
                      marginRight: L
                    }
                  )
                ] })
              ]
            }
          ),
          /* @__PURE__ */ p("div", { ref: T, "data-testid": "modal-body", style: u ? _ : void 0, className: "overflow-y-auto flex-1 bg-[var(--ui-modal-body-bg)] text-[color:var(--ui-modal-body-text)]", children: s }),
          o && /* @__PURE__ */ p("div", { ref: N, style: u ? Re : void 0, className: u ? "" : "shrink-0", children: u ? /* @__PURE__ */ p("div", { className: "flex items-center justify-end gap-2", children: o }) : o })
        ]
      }
    )
  ] }) }) });
}
function Wp({ children: n }) {
  const e = Xe(), t = H(20, 24, e), r = H(8, 12, e);
  return /* @__PURE__ */ p("div", { className: "flex items-center justify-end gap-3 border-t border-[color:var(--ui-modal-border)] bg-[var(--ui-modal-footer-bg)]", style: { padding: `${r}px ${t}px` }, children: n });
}
const tu = "inline-flex items-center gap-2 rounded-lg text-xs transition cursor-pointer select-none whitespace-nowrap active:shadow-[inset_0_0_0_2px_var(--ui-panel-bg)]", nu = {
  zinc: "bg-[var(--ui-btn-solid-bg)] text-[color:var(--ui-btn-solid-text)] font-semibold border border-[color:var(--ui-btn-solid-border)] hover:bg-[var(--ui-btn-solid-hover-bg)] hover:border-[color:var(--ui-btn-solid-hover-border)] disabled:opacity-40 disabled:cursor-not-allowed",
  accent: "bg-[var(--ui-accent-solid)] text-[color:var(--ui-accent-action-text)] font-semibold border border-transparent hover:bg-[var(--ui-accent-solid-hover)] disabled:opacity-40 disabled:cursor-not-allowed",
  danger: "bg-[var(--ui-danger-solid)] text-white font-semibold border border-[color:var(--ui-danger-solid)] hover:bg-[var(--ui-danger-solid-hover)] disabled:opacity-40 disabled:cursor-not-allowed"
}, ru = {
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
  const o = Cn({ px: 24, py: 8, fs: 12 }, { px: 28, py: 10, fs: 14 });
  return /* @__PURE__ */ p(
    "button",
    {
      type: r,
      style: o,
      className: `${tu} ${n === "hero" ? nu[e] : ru[n]} ${t}`,
      ...i
    }
  );
}
function ti(n = "md") {
  const e = Ye && Es() > 0;
  return n === "sm" ? `${e ? "px-3 py-2 text-sm" : "px-2 py-1.5 text-xs"} ui-input` : `${e ? "px-4 py-3 text-sm" : "px-3 py-1.5 text-xs"} ui-input`;
}
function il(n = "md") {
  return n === "sm" ? Cn({ px: 8, py: 6, fs: 12 }, { px: 12, py: 8, fs: 14 }) : Cn({ px: 10, py: 5, fs: 12 }, { px: 14, py: 9, fs: 14 });
}
const ol = an(null);
function qp() {
  const n = ln(ol);
  if (!n) throw new Error("useDialog must be used within DialogProvider");
  return n;
}
function Kp({ children: n, theme: e, accent: t, surface: r }) {
  const [i, o] = ie(null), [s, l] = ie(!1), a = w(null), u = Xe(), c = H(16, 20, u), d = H(12, 14, u), f = il(), h = w(i);
  h.current = i;
  const m = le(() => {
    const T = h.current;
    T && (T.kind === "confirm" ? T.resolve(!1) : T.kind === "prompt" ? T.resolve(null) : T.resolve());
  }, []), y = le((T) => {
    if (T.suppressKey) {
      const N = localStorage.getItem(T.suppressKey);
      if (N && Date.now() < parseInt(N, 10))
        return Promise.resolve(!0);
    }
    return new Promise((N) => {
      m(), l(!1), o({ kind: "confirm", options: T, resolve: N });
    });
  }, [m]), b = le((T) => new Promise((N) => {
    m(), o({ kind: "prompt", options: T, resolve: N });
  }), [m]), x = le((T) => new Promise((N) => {
    m(), o({ kind: "alert", options: T, resolve: N });
  }), [m]);
  ce(() => {
    if (i) {
      const T = setTimeout(() => {
        var N;
        return (N = a.current) == null ? void 0 : N.focus();
      }, 50);
      return () => clearTimeout(T);
    }
  }, [i]);
  const S = le(() => {
    var T, N;
    if (i) {
      if (i.kind === "confirm") {
        const O = i.options;
        O.suppressKey && s && localStorage.setItem(O.suppressKey, String(Date.now() + 864e5)), i.resolve(!0);
      } else i.kind === "prompt" ? i.resolve(((N = (T = a.current) == null ? void 0 : T.value) == null ? void 0 : N.trim()) || null) : i.resolve();
      o(null);
    }
  }, [i, s]), E = i !== null;
  ce(() => {
    if (!E) return;
    const T = (N) => {
      N.key !== "Enter" || N.shiftKey || N.metaKey || N.ctrlKey || N.altKey || (N.preventDefault(), N.stopImmediatePropagation(), !on(N) && S());
    };
    return document.addEventListener("keydown", T, !0), () => document.removeEventListener("keydown", T, !0);
  }, [E, S]);
  const v = le(() => {
    i && (i.kind === "confirm" ? i.resolve(!1) : i.kind === "prompt" ? i.resolve(null) : i.resolve(), o(null));
  }, [i]);
  return /* @__PURE__ */ A(ol.Provider, { value: { confirm: y, prompt: b, alert: x }, children: [
    n,
    E && /* @__PURE__ */ p(
      eu,
      {
        open: !0,
        onClose: v,
        closable: (i == null ? void 0 : i.kind) !== "alert",
        dismissOnBackdrop: (i == null ? void 0 : i.kind) !== "alert",
        title: (i == null ? void 0 : i.options.title) ?? "",
        width: "max-w-sm",
        flat: !0,
        footer: i && /* @__PURE__ */ A(mt, { children: [
          i.kind !== "alert" && /* @__PURE__ */ p(Pr, { variant: "ghost", onClick: v, children: "Cancel" }),
          i.kind === "alert" ? /* @__PURE__ */ p(Pr, { onClick: S, children: "OK" }) : i.kind === "confirm" ? /* @__PURE__ */ p(
            Pr,
            {
              "data-modal-confirm": !0,
              variant: i.options.danger ? "danger-solid" : "hero",
              onClick: S,
              children: "Confirm"
            }
          ) : /* @__PURE__ */ p(Pr, { "data-modal-confirm": !0, onClick: S, children: "Save" })
        ] }),
        children: /* @__PURE__ */ A("div", { className: "flex flex-col", style: { gap: c }, children: [
          (i == null ? void 0 : i.options.message) && /* @__PURE__ */ p("p", { style: { fontSize: d }, className: "text-[color:var(--ui-text-muted)] leading-relaxed", children: i.options.message }),
          (i == null ? void 0 : i.kind) === "confirm" && i.options.suppressKey && /* @__PURE__ */ p(
            Oc,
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
const iu = 500, ou = 250, su = 5, Yt = 88, Ho = 4;
function lu(n, e) {
  const t = n.querySelectorAll("circle")[1], r = 2 * Math.PI * 40;
  t.style.strokeDasharray = String(r), t.style.strokeDashoffset = String(r);
  const i = performance.now(), o = (s) => {
    const l = s - i, a = Math.min(l / e, 1);
    t.style.strokeDashoffset = String(r * (1 - a)), a < 1 && requestAnimationFrame(o);
  };
  requestAnimationFrame(o);
}
function au({ x: n, y: e, ms: t }) {
  const r = w(null), i = lr();
  return ce(() => {
    r.current && lu(r.current, t);
  }, [t]), hi(
    /* @__PURE__ */ p(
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
          /* @__PURE__ */ p(
            "circle",
            {
              cx: Yt / 2,
              cy: Yt / 2,
              r: 40,
              fill: "none",
              stroke: "rgba(0,0,0,0.45)",
              strokeWidth: Ho + 2,
              strokeLinecap: "round"
            }
          ),
          /* @__PURE__ */ p(
            "circle",
            {
              cx: Yt / 2,
              cy: Yt / 2,
              r: 40,
              fill: "none",
              stroke: "rgba(255,255,255,0.85)",
              strokeWidth: Ho,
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
function Vp() {
  return { "data-no-longpress": "true" };
}
function cu(n) {
  const e = n.tagName;
  return !!(e === "INPUT" || e === "TEXTAREA" || e === "SELECT" || e === "BUTTON" || n.isContentEditable || n.closest("[data-no-longpress]") || n.closest("button, input, select, textarea"));
}
function Jp({
  children: n,
  showRing: e = !0,
  longPressMs: t = iu,
  targetSelector: r = "[data-context-menu]",
  shouldStartLongPress: i,
  onLongPress: o
}) {
  const [s, l] = ie(null), a = eo(), u = w(null), c = w(null), d = w({ x: 0, y: 0, target: null }), f = w(!1), h = Math.min(ou, t * 0.5), m = w(i);
  m.current = i;
  const y = w(o);
  return y.current = o, ce(() => {
    if (!Ye || !a) return;
    const b = (v) => {
      if (!_i(v.pointerType) || v.button !== 0) return;
      const T = v.target;
      if (!T.closest(r) || (m.current ? !m.current(T) : cu(T))) return;
      const N = v.clientX, O = v.clientY;
      d.current = { x: N, y: O, target: v.target }, f.current = !0, e && (c.current = setTimeout(() => l({ x: N, y: O }), h)), u.current = setTimeout(() => {
        if (!f.current) return;
        c.current && (clearTimeout(c.current), c.current = null), l(null);
        const W = d.current.target;
        if (!W) return;
        const M = y.current;
        if (M) {
          M(W, N, O);
          return;
        }
        const q = new MouseEvent("contextmenu", {
          bubbles: !0,
          cancelable: !0,
          clientX: N,
          clientY: O,
          button: 2,
          view: window
        });
        W.dispatchEvent(q);
      }, t);
    }, x = (v) => {
      if (!f.current || u.current === null) return;
      const T = v.clientX - d.current.x, N = v.clientY - d.current.y;
      Math.sqrt(T * T + N * N) > su && (clearTimeout(u.current), u.current = null, c.current && (clearTimeout(c.current), c.current = null), f.current = !1, l(null));
    }, S = () => {
      u.current !== null && (clearTimeout(u.current), u.current = null), c.current !== null && (clearTimeout(c.current), c.current = null), f.current = !1, l(null);
    }, E = (v) => {
      _i(v.pointerType) && (u.current !== null && (clearTimeout(u.current), u.current = null), c.current !== null && (clearTimeout(c.current), c.current = null), f.current = !1, l(null));
    };
    return a == null || a.addEventListener("pointerdown", b), a.addEventListener("pointermove", x), a.addEventListener("pointerup", S), a.addEventListener("pointercancel", S), a.addEventListener("pointerleave", E), () => {
      a.removeEventListener("pointerdown", b), a.removeEventListener("pointermove", x), a.removeEventListener("pointerup", S), a == null || a.removeEventListener("pointercancel", S), a == null || a.removeEventListener("pointerleave", E), u.current !== null && clearTimeout(u.current), c.current !== null && clearTimeout(c.current);
    };
  }, [e, t, h, r]), /* @__PURE__ */ A(mt, { children: [
    n,
    e && s && /* @__PURE__ */ p(au, { x: s.x, y: s.y, ms: t - h })
  ] });
}
function Yp() {
  const n = wc();
  return vc ? n === null || _i(n) : !1;
}
const uu = {
  border: "1px solid #d4d4d8",
  background: "rgba(255,255,255,0.94)",
  color: "#52525b",
  boxShadow: "0 2px 8px rgba(0,0,0,0.14)"
}, du = {
  border: "2px solid #2563eb",
  background: "#2563eb",
  color: "#fff",
  boxShadow: "0 4px 16px rgba(37,99,235,0.4)"
}, fu = {
  border: "1px solid #f59e0b",
  background: "rgba(255, 251, 235, 0.94)",
  color: "#b45309",
  boxShadow: "0 2px 8px rgba(0,0,0,0.14)"
};
function Up({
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
        ...e ? fu : n ? du : uu,
        ...t
      },
      ...s,
      children: o
    }
  );
}
const tr = 1900, nr = 2100;
function ni(n, e) {
  return new Date(n, e + 1, 0).getDate();
}
function wn(n, e, t) {
  return `${n}-${String(e + 1).padStart(2, "0")}-${String(t).padStart(2, "0")}`;
}
function yr(n) {
  const e = /^(\d{4})-(\d{2})-(\d{2})$/.exec(n);
  if (!e) return null;
  const t = Number(e[1]), r = Number(e[2]) - 1, i = Number(e[3]);
  return r < 0 || r > 11 || i < 1 || i > ni(t, r) ? null : { year: t, month: r, day: i };
}
function sl(n, e, t) {
  const r = n * 12 + e + t;
  let i = Math.floor(r / 12), o = (r % 12 + 12) % 12;
  return i < tr && (i = tr, o = 0), i > nr && (i = nr, o = 11), { year: i, month: o };
}
function Wn(n, e) {
  const t = new Date(n.year, n.month, n.day + e), r = { year: t.getFullYear(), month: t.getMonth(), day: t.getDate() };
  return r.year < tr || r.year > nr ? null : r;
}
function _o(n, e) {
  const t = sl(n.year, n.month, e);
  if (t.year < tr || t.year > nr) return null;
  const r = Math.min(n.day, ni(t.year, t.month));
  return { year: t.year, month: t.month, day: r };
}
function hu(n) {
  return n === "ArrowLeft" || n === "ArrowRight" || n === "ArrowUp" || n === "ArrowDown" || n === "Home" || n === "End" || n === "PageUp" || n === "PageDown";
}
function pu(n, e, t = {}) {
  const r = yr(n);
  if (!r) return n;
  let i = r;
  switch (e) {
    case "ArrowLeft":
      i = Wn(r, -1);
      break;
    case "ArrowRight":
      i = Wn(r, 1);
      break;
    case "ArrowUp":
      i = Wn(r, -7);
      break;
    case "ArrowDown":
      i = Wn(r, 7);
      break;
    case "Home":
      i = Wn(r, -new Date(r.year, r.month, r.day).getDay());
      break;
    case "End":
      i = Wn(r, 6 - new Date(r.year, r.month, r.day).getDay());
      break;
    case "PageUp":
      i = _o(r, t.shiftKey ? -12 : -1);
      break;
    case "PageDown":
      i = _o(r, t.shiftKey ? 12 : 1);
      break;
  }
  return i ? wn(i.year, i.month, i.day) : n;
}
const mu = {
  weekday: "long",
  year: "numeric",
  month: "long",
  day: "numeric"
};
function ll(n, e, t, r) {
  return new Date(n, e, t).toLocaleDateString(r, mu);
}
function gu(n, e) {
  const t = yr(n);
  return t ? ll(t.year, t.month, t.day, e) : n;
}
function pr(n, e, t) {
  return new Date(n, e, 1).toLocaleDateString(t, { month: "long", year: "numeric" });
}
function yu(n) {
  try {
    return new Intl.RelativeTimeFormat(n, { numeric: "auto" }).format(0, "day");
  } catch {
    return "today";
  }
}
function bu(n, e, t, r = {}) {
  const i = ll(n, e, t, r.locale);
  return r.today ? `${i}, ${yu(r.locale)}` : i;
}
const xu = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"], vu = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
function Gp({ selected: n, onChange: e, theme: t, showChips: r = !0, className: i = "", initialView: o }) {
  const s = jt(), l = t ?? (s == null ? void 0 : s.mode) ?? "light", a = /* @__PURE__ */ new Date(), u = (() => {
    if (!o) return a;
    const B = /* @__PURE__ */ new Date(o + "T00:00:00");
    return isNaN(B.getTime()) ? a : B;
  })(), c = wn(a.getFullYear(), a.getMonth(), a.getDate()), [d, f] = ie(u.getFullYear()), [h, m] = ie(u.getMonth()), [y, b] = ie("days"), [x, S] = ie(null), [E, v] = ie(() => wn(u.getFullYear(), u.getMonth(), u.getDate())), T = w(/* @__PURE__ */ new Map()), N = w(/* @__PURE__ */ new Map()), O = w(/* @__PURE__ */ new Map()), W = w(null), M = w(null), q = w(null), F = ct(() => new Set(n), [n]), K = (B) => {
    F.has(B) ? e(n.filter((J) => J !== B)) : e([...n, B]);
  }, Z = (B) => {
    const J = n.indexOf(B);
    q.current = { index: Math.max(J, 0), removedKey: B }, K(B);
  }, te = ct(() => {
    const B = ni(d, h), J = new Date(d, h, 1).getDay(), He = [];
    for (let Ee = 0; Ee < J; Ee++) He.push({ key: `pad-${Ee}`, day: 0, empty: !0 });
    for (let Ee = 1; Ee <= B; Ee++) He.push({ key: wn(d, h, Ee), day: Ee, empty: !1 });
    return He;
  }, [d, h]), pe = `${d}-${String(h + 1).padStart(2, "0")}-`, fe = (B) => B.startsWith(pe), ae = n.find(fe), R = fe(E) ? E : fe(c) ? c : ae ?? wn(d, h, 1), $ = (B) => {
    const J = T.current.get(B);
    return J ? (J.focus(), !0) : !1;
  };
  ce(() => {
    if (y !== "days") return;
    const B = W.current;
    if (!B) return;
    const J = T.current.get(B);
    J && (W.current = null, J.focus());
  }, [y, d, h, te]), ce(() => {
    if (y !== "months") return;
    const B = M.current;
    if (B == null) return;
    const J = N.current.get(B);
    J && (M.current = null, J.focus());
  }, [y, d, h]), ce(() => {
    const B = q.current;
    if (!B || n.includes(B.removedKey)) return;
    q.current = null;
    const J = n[Math.min(B.index, n.length - 1)], He = J != null ? O.current.get(J) : void 0;
    if (He) {
      He.focus();
      return;
    }
    if (y === "days") {
      const Ee = fe(B.removedKey) ? B.removedKey : R;
      Ee !== E && v(Ee);
      const gt = T.current.get(Ee);
      gt && gt.focus();
    } else {
      const Ee = N.current.get(h);
      Ee && Ee.focus();
    }
  }, [n, y, d, h, E, R]);
  const L = (B) => f((J) => Math.max(tr, Math.min(nr, J + B))), ue = (B) => {
    const J = sl(d, h, B);
    if (J.year === d && J.month === h) return;
    const He = yr(R), Ee = Math.min((He == null ? void 0 : He.day) ?? 1, ni(J.year, J.month));
    f(J.year), m(J.month), v(wn(J.year, J.month, Ee));
  }, k = () => {
    if (x === null) return;
    const B = parseInt(x, 10);
    !isNaN(B) && B >= tr && B <= nr && f(B), S(null);
  }, Y = () => {
    M.current = h, b("months");
  }, he = (B) => {
    m(B), b("days");
    const J = `${d}-${String(B + 1).padStart(2, "0")}-`;
    let Ee = n.find((gt) => gt.startsWith(J)) ?? (d === a.getFullYear() && B === a.getMonth() ? c : wn(d, B, 1));
    yr(Ee) || (Ee = wn(d, B, 1)), v(Ee), W.current = Ee;
  }, Ce = () => {
    f(a.getFullYear()), m(a.getMonth()), b("days"), v(c), W.current = c;
  }, U = (B) => {
    const J = yr(B);
    J && (v(B), J.year !== d || J.month !== h ? (W.current = B, f(J.year), m(J.month)) : $(B));
  }, Se = (B, J) => {
    if (B.altKey || B.ctrlKey || B.metaKey || !hu(B.key)) return;
    B.preventDefault();
    const He = pu(J, B.key, { shiftKey: B.shiftKey });
    He !== J && U(He);
  }, oe = (B) => n.some((J) => J.startsWith(`${d}-${String(B + 1).padStart(2, "0")}`)), X = Xe(), _ = H(4, 8, X), Re = H(16, 20, X), de = H(10, 11, X), $e = H(6, 8, X), Fe = H(12, 14, X), Oe = H(6, 10, X), ve = H(12, 14, X), Te = H(8, 12, X), z = H(10, 12, X), I = H(6, 10, X), ke = H(2, 6, X), ne = H(64, 80, X), Ae = { padding: _ }, Ne = { width: Re, height: Re }, xe = { fontSize: de, paddingTop: $e, paddingBottom: $e }, nt = { fontSize: Fe, paddingTop: Oe, paddingBottom: Oe }, je = { fontSize: ve, paddingTop: Te, paddingBottom: Te }, We = { fontSize: z, padding: `${ke}px ${I}px` }, Qe = "bg-[var(--ui-date-selected-bg)] text-[color:var(--ui-date-selected-text)] hover:bg-[var(--ui-date-selected-hover-bg)]", At = "text-[color:var(--ui-text)] hover:bg-[var(--ui-card-hover)]";
  return /* @__PURE__ */ A("div", { "data-mode": l, "data-accent": s == null ? void 0 : s.accent, "data-surface": s == null ? void 0 : s.surface, className: `border rounded-lg overflow-hidden w-full border-[color:var(--ui-border-strong)] bg-[var(--ui-date-body-bg)] text-[color:var(--ui-text)] ${i}`, children: [
    /* @__PURE__ */ A("div", { className: "flex items-center justify-between px-3 py-2 border-b bg-[var(--ui-date-header-bg)] text-[color:var(--ui-date-header-text)] border-[color:var(--ui-border)]", children: [
      /* @__PURE__ */ p(
        "button",
        {
          type: "button",
          onClick: () => y === "months" ? L(-1) : ue(-1),
          style: Ae,
          className: "rounded transition-colors text-[color:var(--ui-date-header-muted)] hover:bg-[var(--ui-date-header-hover)] hover:text-[color:var(--ui-date-header-text)]",
          "aria-label": y === "months" ? "Previous year" : "Previous month",
          children: /* @__PURE__ */ p(Ss, { style: Ne })
        }
      ),
      y === "days" ? /* @__PURE__ */ p(
        "button",
        {
          type: "button",
          onClick: Y,
          "aria-label": `${pr(d, h)} — select year and month`,
          className: "text-sm font-semibold rounded px-2 py-0.5 transition-colors text-[color:var(--ui-date-header-text)] hover:bg-[var(--ui-date-header-hover)]",
          children: pr(d, h)
        }
      ) : /* @__PURE__ */ p(
        "input",
        {
          type: "text",
          inputMode: "numeric",
          "aria-label": "Year",
          value: x ?? String(d),
          onChange: (B) => S(B.target.value.replace(/\D/g, "").slice(0, 4)),
          onFocus: (B) => B.target.select(),
          onBlur: k,
          onKeyDown: (B) => {
            B.key === "Enter" && (B.preventDefault(), k()), B.key === "Escape" && S(null);
          },
          style: { width: ne },
          className: "text-sm text-center font-semibold rounded outline-none py-0.5 bg-[var(--ui-date-header-hover)] text-[color:var(--ui-date-header-text)]"
        }
      ),
      /* @__PURE__ */ p(
        "button",
        {
          type: "button",
          onClick: () => y === "months" ? L(1) : ue(1),
          style: Ae,
          className: "rounded transition-colors text-[color:var(--ui-date-header-muted)] hover:bg-[var(--ui-date-header-hover)] hover:text-[color:var(--ui-date-header-text)]",
          "aria-label": y === "months" ? "Next year" : "Next month",
          children: /* @__PURE__ */ p(Ur, { style: Ne })
        }
      )
    ] }),
    /* @__PURE__ */ p("div", { role: "status", "aria-live": "polite", "aria-atomic": "true", className: "ui-visually-hidden", children: pr(d, h) }),
    y === "months" ? /* @__PURE__ */ A("div", { children: [
      /* @__PURE__ */ p("div", { role: "group", "aria-label": "Months", className: "grid grid-cols-3 text-center", children: vu.map((B, J) => /* @__PURE__ */ A(
        "button",
        {
          ref: (He) => {
            He ? N.current.set(J, He) : N.current.delete(J);
          },
          type: "button",
          onClick: () => he(J),
          "aria-label": pr(d, J),
          "aria-current": J === h ? "true" : void 0,
          style: je,
          className: `relative font-medium transition-colors border-b border-[color:var(--ui-border)] ${J === h ? Qe : At}`,
          children: [
            B,
            oe(J) && /* @__PURE__ */ p("span", { className: `absolute bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full ${J === h ? "bg-[var(--ui-date-selected-text)]" : "bg-[var(--ui-accent-solid)]"}` })
          ]
        },
        B
      )) }),
      /* @__PURE__ */ p("div", { className: "text-center border-t border-[color:var(--ui-border)]", children: /* @__PURE__ */ p(
        "button",
        {
          type: "button",
          onClick: Ce,
          style: { paddingTop: Oe, paddingBottom: Oe, fontSize: Fe },
          className: "px-3 font-semibold rounded transition-colors text-[color:var(--ui-text-muted)] hover:text-[color:var(--ui-text-strong)] hover:bg-[var(--ui-card-hover)]",
          children: "Today"
        }
      ) })
    ] }) : /* @__PURE__ */ A(
      "div",
      {
        role: "group",
        "aria-label": pr(d, h),
        className: "grid grid-cols-7 text-center",
        children: [
          xu.map((B) => /* @__PURE__ */ p("div", { "aria-hidden": "true", style: xe, className: "font-semibold uppercase tracking-wider border-b text-[color:var(--ui-text-faint)] border-[color:var(--ui-border)]", children: B }, B)),
          te.map((B) => B.empty ? /* @__PURE__ */ p("div", {}, B.key) : /* @__PURE__ */ p(
            "button",
            {
              ref: (J) => {
                J ? T.current.set(B.key, J) : T.current.delete(B.key);
              },
              type: "button",
              onClick: () => K(B.key),
              onFocus: () => v(B.key),
              onKeyDown: (J) => Se(J, B.key),
              tabIndex: B.key === R ? 0 : -1,
              "aria-pressed": F.has(B.key),
              "aria-current": B.key === c ? "date" : void 0,
              "aria-label": bu(d, h, B.day, { today: B.key === c }),
              style: nt,
              className: `font-medium transition-colors border-b border-[color:var(--ui-border)] ${F.has(B.key) ? Qe : At}`,
              children: B.day
            },
            B.key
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
      /* @__PURE__ */ p("div", { className: "flex flex-wrap gap-1", children: n.map((B) => {
        const J = /* @__PURE__ */ new Date(B + "T00:00:00"), He = J.getFullYear() === a.getFullYear() ? J.toLocaleString("default", { month: "short", day: "numeric" }) : J.toLocaleString("default", { month: "short", day: "numeric", year: "numeric" });
        return /* @__PURE__ */ A(
          "button",
          {
            ref: (Ee) => {
              Ee ? O.current.set(B, Ee) : O.current.delete(B);
            },
            type: "button",
            onClick: () => Z(B),
            "aria-label": `Remove ${He} — ${gu(B)}`,
            style: We,
            className: "inline-flex items-center gap-1 rounded font-medium cursor-pointer transition-colors bg-[var(--ui-date-chip-bg)] text-[color:var(--ui-date-chip-text)] hover:bg-[var(--ui-date-chip-hover-bg)]",
            children: [
              He,
              /* @__PURE__ */ p("span", { className: "leading-none text-[color:var(--ui-text-muted)]", "aria-hidden": "true", children: "×" })
            ]
          },
          B
        );
      }) })
    ] })
  ] });
}
function Xp({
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
  const h = (v) => e instanceof Set ? e.has(v) : e.includes(v), m = Xe(), y = H(12, 16, m), b = H(8, 12, m), x = H(12, 14, m), S = H(16, 20, m), E = r != null || i != null;
  return /* @__PURE__ */ A("div", { className: f, ...d ? { "data-theme": d } : {}, children: [
    E && /* @__PURE__ */ A("div", { className: "flex items-center justify-between ui-checklist-header", children: [
      r != null && /* @__PURE__ */ p("span", { className: "ui-checklist-title", children: r }),
      i != null && /* @__PURE__ */ p("button", { type: "button", disabled: u, onClick: i, className: "ui-checklist-toggleall", children: s ?? (o ? "Deselect all" : "Select all") })
    ] }),
    /* @__PURE__ */ A(
      "div",
      {
        className: `ui-checklist scrollbar-custom ${u ? "ui-checklist-disabled" : ""}`,
        style: a ? { maxHeight: a, overflowY: "auto" } : void 0,
        children: [
          n.map((v) => {
            const T = h(v.id), N = /* @__PURE__ */ p(so, { checked: T, size: S });
            return /* @__PURE__ */ A(
              "button",
              {
                type: "button",
                disabled: u,
                onClick: () => t(v.id),
                "aria-pressed": T,
                className: `ui-checklist-item ${T ? "ui-checklist-item-checked" : ""}`,
                style: { padding: `${b}px ${y}px`, fontSize: x },
                ...v.dataProps,
                children: [
                  c === "leading" && N,
                  v.leading != null && /* @__PURE__ */ p("span", { className: "ui-checklist-leading", children: v.leading }),
                  /* @__PURE__ */ p("span", { className: "ui-checklist-label", children: v.label }),
                  v.secondary != null && /* @__PURE__ */ p("span", { className: "ui-checklist-secondary", children: v.secondary }),
                  c === "trailing" && /* @__PURE__ */ p("span", { className: "ml-auto flex shrink-0", children: N })
                ]
              },
              v.id
            );
          }),
          n.length === 0 && /* @__PURE__ */ p("div", { className: "ui-checklist-empty", children: l })
        ]
      }
    )
  ] });
}
function Qp({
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
  const f = Xe(), h = a ? 10 : H(12, 16, f), m = a ? 6 : H(8, 12, f), y = a ? 12 : H(12, 14, f), b = a ? 14 : H(16, 20, f), x = vr(), S = vr(), E = o ?? (r != null ? S : void 0);
  return /* @__PURE__ */ A("div", { className: d, ...c ? { "data-theme": c } : {}, children: [
    r != null && /* @__PURE__ */ p("div", { className: "flex items-center justify-between ui-checklist-header", children: /* @__PURE__ */ p("span", { id: S, className: "ui-checklist-title", children: r }) }),
    /* @__PURE__ */ A(
      "div",
      {
        role: "radiogroup",
        "aria-label": E ? void 0 : i,
        "aria-labelledby": E,
        className: `ui-checklist scrollbar-custom ${u ? "ui-checklist-disabled" : ""}`,
        style: l ? { maxHeight: l, overflowY: "auto" } : void 0,
        children: [
          n.map((v) => {
            const T = e === v.id;
            return /* @__PURE__ */ A(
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
                      name: x,
                      value: String(v.id),
                      checked: T,
                      disabled: u,
                      onChange: () => t(v.id)
                    }
                  ),
                  /* @__PURE__ */ p("span", { className: "ui-radio-circle", style: { width: b, height: b }, "aria-hidden": !0, children: T && /* @__PURE__ */ p("span", { className: "ui-radio-dot" }) }),
                  v.leading != null && /* @__PURE__ */ p("span", { className: "ui-checklist-leading", children: v.leading }),
                  /* @__PURE__ */ p("span", { className: "ui-checklist-label", children: v.label }),
                  v.secondary != null && /* @__PURE__ */ p("span", { className: "ui-checklist-secondary", children: v.secondary })
                ]
              },
              v.id
            );
          }),
          n.length === 0 && /* @__PURE__ */ p("div", { className: "ui-checklist-empty", children: s })
        ]
      }
    )
  ] });
}
const Zp = ({
  className: n,
  children: e,
  reference: t,
  placement: r = "top",
  anchorMode: i = "visible",
  offset: o = 8
}) => {
  const s = Ar(), { refs: l, floatingStyles: a } = _a({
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
          var S;
          if (i !== "visible") return {};
          const c = (S = u.elements.floating.ownerDocument) == null ? void 0 : S.defaultView;
          if (!c) return {};
          const d = u.rects.reference, f = Math.max(d.x, 0), h = Math.max(d.y, 0), m = Math.min(d.x + d.width, c.innerWidth), y = Math.min(d.y + d.height, c.innerHeight);
          if (m <= f || y <= h) return {};
          const b = r === "left" ? m - (d.x + d.width) : r === "right" ? f - d.x : 0, x = r === "top" ? h - d.y : r === "bottom" ? y - (d.y + d.height) : 0;
          return { x: u.x + b, y: u.y + x };
        }
      },
      Ns(o),
      Cs({ padding: 8 }),
      Ts({ padding: 8 }),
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
    whileElementsMounted: ja
  });
  return Ge(() => {
    t && l.setReference(t);
  }, [t, l]), /* @__PURE__ */ A(mt, { children: [
    !t && /* @__PURE__ */ p("div", { ref: l.setReference, className: "ui-chrome-anchor", "aria-hidden": !0 }),
    s && hi(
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
}, wu = 100;
let Yn = null;
function ku(n) {
  Yn && Yn !== n && Yn(), Yn = n;
}
function jo(n) {
  Yn === n && (Yn = null);
}
function Su(n, e) {
  if (!e || !rt.isValidElement(n)) return {};
  const t = n.props;
  if (t["aria-label"] || t.title) return {};
  const r = t.children;
  if (typeof r == "string" ? r.trim().length > 0 : Array.isArray(r) ? r.some((s) => typeof s == "string" && s.trim().length > 0) : !1) return {};
  const o = e.split(`
`)[0].replace(/^•\s*/, "").trim().slice(0, 80);
  return o ? { "aria-label": o } : {};
}
const Kn = ({ content: n, children: e }) => {
  const t = jt(), r = Xe(), i = H(10, 12, r), o = H(6, 6, r), s = H(10, 12, r), l = { padding: `${o}px ${i}px`, fontSize: s }, a = lr(), u = Ar(), c = vr(), [d, f] = ie(!1), [h, m] = ie({ x: 0, y: 0 }), [y, b] = ie(!1), x = w(null), S = w(null), E = w(null), v = w(!1), T = w(!1);
  ce(() => {
    b(!0);
  }, []);
  const N = () => {
    if (!x.current) return;
    const fe = x.current.getBoundingClientRect();
    m({ x: fe.left + fe.width / 2, y: fe.top });
  }, O = () => {
    E.current && (clearTimeout(E.current), E.current = null);
  }, W = w(null);
  W.current || (W.current = () => {
    O(), v.current = !1, T.current = !1, f(!1), jo(W.current);
  });
  const M = W.current, q = () => {
    O(), N(), f(!0), ku(M);
  }, F = () => {
    O(), E.current = setTimeout(() => {
      E.current = null, !v.current && !T.current && M();
    }, wu);
  };
  ce(() => () => {
    E.current && clearTimeout(E.current), jo(M);
  }, [M]), ce(() => (d && u && (N(), u.addEventListener("scroll", N, !0)), () => u == null ? void 0 : u.removeEventListener("scroll", N, !0)), [d]), ce(() => {
    var R;
    if (!d) return;
    const fe = ((R = x.current) == null ? void 0 : R.ownerDocument) ?? document, ae = ($) => {
      var ue, k;
      const L = $.target;
      L && ((ue = x.current) != null && ue.contains(L) || (k = S.current) != null && k.contains(L) || M());
    };
    return fe.addEventListener("pointerdown", ae, !0), () => fe.removeEventListener("pointerdown", ae, !0);
  }, [d, M]);
  const K = Su(e, n), Z = rt.isValidElement(e) ? e.props : null, te = n && Object.keys(K).length === 0 && !(Z != null && Z["aria-describedby"]) ? { "aria-describedby": c } : {}, pe = rt.isValidElement(e) ? rt.cloneElement(e, { ...K, ...te }) : e;
  return /* @__PURE__ */ A(
    "div",
    {
      ref: x,
      className: "inline-flex",
      onMouseEnter: () => {
        v.current = !0, q();
      },
      onMouseLeave: () => {
        v.current = !1, T.current = !1, F();
      },
      onFocusCapture: (fe) => {
        fe.target !== fe.currentTarget && (T.current = !0, q());
      },
      onBlurCapture: (fe) => {
        fe.relatedTarget && fe.currentTarget.contains(fe.relatedTarget) || (T.current = !1, F());
      },
      onKeyDown: (fe) => {
        fe.key !== "Escape" || fe.defaultPrevented || M();
      },
      children: [
        pe,
        y && hi(
          /* @__PURE__ */ A(
            "div",
            {
              ref: S,
              id: c,
              role: "tooltip",
              hidden: !d,
              "data-mode": t == null ? void 0 : t.mode,
              "data-accent": t == null ? void 0 : t.accent,
              className: "ui-tooltip fixed rounded shadow-xl whitespace-nowrap leading-relaxed max-w-xs border border-[color:var(--ui-tooltip-border)] bg-[var(--ui-tooltip-bg)] text-[color:var(--ui-tooltip-text)] pointer-events-none",
              style: { ...l, left: h.x, top: h.y - 4, transform: "translate(-50%, -100%)", zIndex: 99999 },
              children: [
                n.split(`
• `).map((fe, ae) => /* @__PURE__ */ p("div", { className: ae > 0 ? "mt-0.5 pt-0.5 border-t border-[color:var(--ui-tooltip-sep)]" : "", children: fe }, ae)),
                /* @__PURE__ */ p("div", { className: "absolute top-full left-1/2 -translate-x-1/2 -mt-px border-4 border-transparent border-t-[color:var(--ui-tooltip-bg)]" })
              ]
            }
          ),
          a ?? document.body
        )
      ]
    }
  );
}, Nu = 250;
function Cu(n, e, t) {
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
      s(!0), l.current && clearTimeout(l.current), l.current = setTimeout(() => s(!1), Nu), u();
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
function vi() {
  const n = Xe(), e = Ye, t = e ? H(28, 40, n) : 28, r = e ? H(28, 40, n) : 28, i = e ? H(10, 14, n) : 10, o = e ? H(10, 14, n) : 10, s = e ? H(8, 10, n) : 8;
  return {
    toggle: { width: t, height: t },
    control: { height: r, padding: `0 ${i}px`, fontSize: o },
    input: { height: r, padding: `0 ${s}px`, fontSize: o }
  };
}
const em = Ye ? "text-xs font-semibold text-[color:var(--ui-label)] uppercase tracking-wider shrink-0 w-24" : "text-[9px] font-semibold text-[color:var(--ui-label)] uppercase tracking-wider shrink-0 w-16", Tu = Ye ? "h-10 px-3.5 text-sm font-medium rounded bg-[var(--ui-btn-bg)] border border-[color:var(--ui-input-border)] text-[color:var(--ui-text)] hover:bg-[var(--ui-item-hover-bg)] disabled:opacity-30 flex items-center gap-2 transition-colors" : "h-7 px-2.5 text-[10px] font-medium rounded bg-[var(--ui-btn-bg)] border border-[color:var(--ui-input-border)] text-[color:var(--ui-text)] hover:bg-[var(--ui-item-hover-bg)] disabled:opacity-30 flex items-center gap-1.5 transition-colors", Or = Ye ? "h-10 px-3 text-sm font-medium rounded bg-[var(--ui-btn-bg)] border border-[color:var(--ui-input-border)] text-[color:var(--ui-text-muted)] hover:bg-[var(--ui-item-hover-bg)] disabled:opacity-25 flex items-center gap-1 transition-colors" : "h-7 px-2 text-[10px] font-medium rounded bg-[var(--ui-btn-bg)] border border-[color:var(--ui-input-border)] text-[color:var(--ui-text-muted)] hover:bg-[var(--ui-item-hover-bg)] disabled:opacity-25 flex items-center gap-0.5 transition-colors", Eu = "hover:bg-[var(--ui-danger-hover-bg)] hover:text-[color:var(--ui-danger-hover-text)]", tm = Ye ? "h-10 w-10 rounded border flex items-center justify-center disabled:opacity-25 transition-colors" : "h-7 w-7 rounded border flex items-center justify-center disabled:opacity-25 transition-colors", nm = "bg-[var(--ui-accent-selected-bg)] border-[var(--ui-border-strong)] text-[color:var(--ui-accent-selected-text)]", rm = "bg-[var(--ui-btn-bg)] border-[color:var(--ui-input-border)] text-[color:var(--ui-text-faint)] hover:bg-[var(--ui-item-hover-bg)]", Mu = Ye ? "h-10 px-2.5 text-sm bg-[var(--ui-input-bg)] border border-[color:var(--ui-input-border)] rounded text-[color:var(--ui-input-text)] placeholder:text-[color:var(--ui-text-disabled)] outline-none focus:border-[var(--ui-input-focus-border)] disabled:opacity-30" : "h-7 px-2 text-[10px] bg-[var(--ui-input-bg)] border border-[color:var(--ui-input-border)] rounded text-[color:var(--ui-input-text)] placeholder:text-[color:var(--ui-text-disabled)] outline-none focus:border-[var(--ui-input-focus-border)] disabled:opacity-30", im = Ye ? "w-14 h-9 bg-[var(--ui-input-bg)] border border-[color:var(--ui-input-border)] rounded text-sm text-center text-[color:var(--ui-input-text)] outline-none focus:border-[var(--ui-input-focus-border)] shrink-0 read-only:opacity-50" : "w-10 h-6 bg-[var(--ui-input-bg)] border border-[color:var(--ui-input-border)] rounded text-[11px] text-center text-[color:var(--ui-input-text)] outline-none focus:border-[var(--ui-input-focus-border)] shrink-0 read-only:opacity-50", al = Ye ? "w-px h-7 bg-[var(--ui-sep)] mx-1" : "w-px h-5 bg-[var(--ui-sep)] mx-0.5", Au = "inline-flex rounded-[var(--ui-radius-btn)] overflow-hidden border border-[var(--ui-border-strong)]", Ru = Ye ? "h-10 px-3 text-sm rounded bg-[var(--ui-input-bg)] border border-[color:var(--ui-input-border)] text-[color:var(--ui-input-text)] hover:border-[var(--ui-input-focus-border)] disabled:opacity-30 disabled:pointer-events-none flex items-center justify-between gap-1" : "h-7 px-2.5 text-[10px] rounded bg-[var(--ui-input-bg)] border border-[color:var(--ui-input-border)] text-[color:var(--ui-input-text)] hover:border-[var(--ui-input-focus-border)] disabled:opacity-30 disabled:pointer-events-none flex items-center justify-between gap-1", zr = ({ onClick: n, disabled: e, title: t, className: r = Tu, children: i }) => {
  const o = vi();
  return /* @__PURE__ */ p(Kn, { content: t, children: /* @__PURE__ */ p("button", { onClick: n, disabled: e, "aria-label": t, style: o.control, className: `${r} ${e ? "disabled:opacity-30 disabled:pointer-events-none" : ""}`, children: i }) });
}, Fr = {
  wrap: "border-[color:var(--ui-border-strong)] bg-[var(--ui-seg-track-bg)]",
  pill: "bg-[var(--ui-seg-pill)]",
  active: "text-[color:var(--ui-accent-pill-text)]",
  idle: "text-[color:var(--ui-text-muted)] hover:text-[color:var(--ui-text-strong)] hover:bg-[var(--ui-seg-hover)]"
}, om = ({ value: n, options: e, onChange: t, disabled: r, active: i, stretch: o, dense: s, variant: l = "chrome", theme: a, tablist: u, iconCollapse: c = !1, iconWithLabel: d = !0, ariaLabel: f }) => {
  const h = jt(), m = a ?? Ac(h), y = a === "blue" || a === "emerald" ? a : (h == null ? void 0 : h.accent) ?? "zinc", b = { "data-mode": m === "dark" ? "dark" : "light", "data-accent": y }, x = vi(), S = Xe(), E = s && !Ye ? 24 : x.control.height, v = Cn({ px: 12, py: 6, fs: 12 }, { px: 16, py: 10, fs: 14 }), T = Ye ? v : { padding: "0 12px", fontSize: 12, height: s ? 20 : 24 }, N = (F) => i ? i(F) : n === F, O = rt.useRef(null), W = rt.useRef([]), M = Math.max(0, e.findIndex((F) => N(F.v))), q = Cu(O, W, M);
  return l === "track" ? /* @__PURE__ */ A(
    "div",
    {
      ref: O,
      role: u ? "tablist" : "group",
      "aria-label": f,
      ...b,
      className: `relative inline-flex items-center rounded-[var(--ui-radius-btn)] border p-0.5 ${Ye ? "" : s ? "h-[26px]" : "h-[30px]"} ${o ? "w-full" : ""} ${Fr.wrap}`,
      children: [
        q.style && /* @__PURE__ */ p(
          "span",
          {
            "aria-hidden": !0,
            className: `absolute rounded-[var(--ui-radius-inset)] ${Fr.pill} ${q.motionClass}`,
            style: { ...q.style, top: 2, bottom: 2 }
          }
        ),
        e.map((F, K) => {
          const Z = N(F.v), te = c && !!F.icon;
          return /* @__PURE__ */ p(
            "button",
            {
              ref: (pe) => {
                W.current[K] = pe;
              },
              ...F.dataProps,
              type: "button",
              disabled: r,
              onClick: () => t(F.v),
              title: F.title,
              role: u ? "tab" : void 0,
              "aria-selected": u ? Z : void 0,
              "aria-pressed": u ? void 0 : Z,
              "aria-label": F.ariaLabel ?? (F.l ? void 0 : F.title),
              style: T,
              className: `relative z-10 inline-flex cursor-pointer select-none items-center justify-center whitespace-nowrap rounded-[var(--ui-radius-inset)] font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-30 ${te ? "group gap-0" : "gap-1.5"} ${o ? "flex-1" : ""} ${Z ? Fr.active : Fr.idle}`,
              children: /* @__PURE__ */ p(
                Ys,
                {
                  icon: F.icon,
                  collapse: te,
                  iconWithLabel: d,
                  active: Z,
                  gap: H(6, 8, S),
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
    /* @__PURE__ */ A("div", { ref: O, ...b, className: `relative ${Au} bg-[var(--ui-seg-track-bg)]${o ? " w-full" : ""}`, children: [
      q.style && /* @__PURE__ */ p(
        "span",
        {
          "aria-hidden": !0,
          className: `absolute bg-[var(--ui-accent-pill-bg)] ${q.motionClass}`,
          style: { ...q.style, top: 0, bottom: 0 }
        }
      ),
      e.map((F, K) => {
        const Z = N(F.v);
        return /* @__PURE__ */ A(
          "button",
          {
            ref: (te) => {
              W.current[K] = te;
            },
            ...F.dataProps,
            disabled: r,
            onClick: () => t(F.v),
            title: F.title,
            style: { ...x.control, height: E },
            className: `relative z-10 font-medium transition-colors disabled:opacity-30 ${o ? "flex-1" : ""} ${Z ? "text-[color:var(--ui-accent-pill-text)]" : "text-[color:var(--ui-text-muted)] hover:bg-[var(--ui-accent-hover-bg)]"} ${F.v !== e[e.length - 1].v ? "border-r border-[var(--ui-border)]" : ""}`,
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
}, sm = ({ children: n }) => /* @__PURE__ */ A("div", { className: "flex items-center gap-2 min-w-max", children: [
  /* @__PURE__ */ p("span", { className: Ye ? "text-xs font-semibold text-[color:var(--ui-label)] uppercase tracking-wider" : "text-[9px] font-semibold text-[color:var(--ui-label)] uppercase tracking-wider", children: n }),
  /* @__PURE__ */ p("div", { className: "h-px bg-[var(--ui-sep)]", style: { minWidth: 24, flex: 1 } })
] }), Iu = "text-[10px] font-medium text-[color:var(--ui-label)] uppercase tracking-wider mb-1", Du = "text-[10px] font-medium text-[color:var(--ui-label)] uppercase tracking-wider w-28 shrink-0", lm = ({ label: n, children: e, tall: t }) => /* @__PURE__ */ A("div", { className: t ? "flex flex-col gap-1 py-0.5" : "flex items-center gap-2 py-0.5", children: [
  n && /* @__PURE__ */ p("span", { className: t ? Iu : Du, children: n }),
  e
] }), am = ({ leading: n, trailing: e, className: t = "" }) => /* @__PURE__ */ A("div", { className: `flex flex-wrap items-center gap-1.5 px-2.5 py-1.5 rounded-md bg-[var(--ui-card-bg)] border border-[color:var(--ui-card-border)] min-w-0 ${t}`, children: [
  n,
  e && /* @__PURE__ */ p("div", { className: "ml-auto flex flex-wrap items-center justify-end gap-1", children: e })
] }), cm = ({ readOnly: n, onDuplicate: e, onRemove: t, onMove: r, compact: i }) => (
  // One unbreakable cluster: when a header's trailing wraps, the move pair and
  // the duplicate/delete pair stay together (no orphaned icons on a line).
  /* @__PURE__ */ A("div", { className: "flex items-center gap-1 shrink-0", children: [
    /* @__PURE__ */ p(zr, { onClick: () => r(-1), disabled: n, title: "Move up", className: Or, children: /* @__PURE__ */ p(Ia, { className: "w-2.5 h-2.5" }) }),
    /* @__PURE__ */ p(zr, { onClick: () => r(1), disabled: n, title: "Move down", className: Or, children: /* @__PURE__ */ p(Da, { className: "w-2.5 h-2.5" }) }),
    /* @__PURE__ */ p(zr, { onClick: e, disabled: n, title: "Duplicate", className: Or, children: /* @__PURE__ */ p(ws, { className: "w-2.5 h-2.5" }) }),
    /* @__PURE__ */ p("div", { className: al }),
    /* @__PURE__ */ p(zr, { onClick: t, disabled: n, title: "Delete", className: `${Or} ${Eu}`, children: /* @__PURE__ */ p(Fi, { className: "w-2.5 h-2.5" }) })
  ] })
);
var Wo = Object.defineProperty, $u = (n, e) => {
  let t = {};
  for (var r in n) Wo(t, r, {
    get: n[r],
    enumerable: !0
  });
  return Wo(t, Symbol.toStringTag, { value: "Module" }), t;
};
function Et(n) {
  this.content = n;
}
Et.prototype = {
  constructor: Et,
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
    return i == -1 ? o.push(t || n, e) : (o[i + 1] = e, t && (o[i] = t)), new Et(o);
  },
  // :: (string) → OrderedMap
  // Return a map with the given key removed, if it existed.
  remove: function(n) {
    var e = this.find(n);
    if (e == -1) return this;
    var t = this.content.slice();
    return t.splice(e, 2), new Et(t);
  },
  // :: (string, any) → OrderedMap
  // Add a new key to the start of the map.
  addToStart: function(n, e) {
    return new Et([n, e].concat(this.remove(n).content));
  },
  // :: (string, any) → OrderedMap
  // Add a new key to the end of the map.
  addToEnd: function(n, e) {
    var t = this.remove(n).content.slice();
    return t.push(n, e), new Et(t);
  },
  // :: (string, string, any) → OrderedMap
  // Add a key after the given key. If `place` is not found, the new
  // key is added to the end.
  addBefore: function(n, e, t) {
    var r = this.remove(e), i = r.content.slice(), o = r.find(n);
    return i.splice(o == -1 ? i.length : o, 0, e, t), new Et(i);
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
    return n = Et.from(n), n.size ? new Et(n.content.concat(this.subtract(n).content)) : this;
  },
  // :: (union<Object, OrderedMap>) → OrderedMap
  // Create a new map by appending the keys in this map that don't
  // appear in `map` after the keys in `map`.
  append: function(n) {
    return n = Et.from(n), n.size ? new Et(this.subtract(n).content.concat(n.content)) : this;
  },
  // :: (union<Object, OrderedMap>) → OrderedMap
  // Create a map containing all the keys in this map that don't
  // appear in `map`.
  subtract: function(n) {
    var e = this;
    n = Et.from(n);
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
Et.from = function(n) {
  if (n instanceof Et) return n;
  var e = [];
  if (n) for (var t in n) e.push(t, n[t]);
  return new Et(e);
};
function cl(n, e, t) {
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
      return a && a < s.length && a < l.length && fl(s.charCodeAt(a - 1)) && dl(s.charCodeAt(a)) && t--, t;
    }
    if (i.content.size || o.content.size) {
      let s = cl(i.content, o.content, t + 1);
      if (s != null)
        return s;
    }
    t += i.nodeSize;
  }
}
function ul(n, e, t, r) {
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
      return d && f && d < u.length && fl(u.charCodeAt(d - 1)) && dl(u.charCodeAt(d)) && (t++, r++), { a: t, b: r };
    }
    if (s.content.size || l.content.size) {
      let u = ul(s.content, l.content, t - 1, r - 1);
      if (u)
        return u;
    }
    t -= a, r -= a;
  }
}
function dl(n) {
  return n >= 56320 && n < 57344;
}
function fl(n) {
  return n >= 55296 && n < 56320;
}
class V {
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
    return new V(i, this.size + e.size);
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
    return new V(r, i);
  }
  /**
  @internal
  */
  cutByIndex(e, t) {
    return e == t ? V.empty : e == 0 && t == this.content.length ? this : new V(this.content.slice(e, t));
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
    return i[e] = t, new V(i, o);
  }
  /**
  Create a new fragment by prepending the given node to this
  fragment.
  */
  addToStart(e) {
    return new V([e].concat(this.content), this.size + e.nodeSize);
  }
  /**
  Create a new fragment by appending the given node to this
  fragment.
  */
  addToEnd(e) {
    return new V(this.content.concat(e), this.size + e.nodeSize);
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
    return cl(this, e, t);
  }
  /**
  Find the first position, searching from the end, at which this
  fragment and the given fragment differ, or `null` if they are
  the same. Since this position will not be the same in both
  nodes, an object with two separate positions is returned.
  */
  findDiffEnd(e, t = this.size, r = e.size) {
    return ul(this, e, t, r);
  }
  /**
  Find the index and inner offset corresponding to a given relative
  position in this fragment. The result object will be reused
  (overwritten) the next time the function is called. @internal
  */
  findIndex(e) {
    if (e == 0)
      return Br(0, e);
    if (e == this.size)
      return Br(this.content.length, e);
    if (e > this.size || e < 0)
      throw new RangeError(`Position ${e} outside of fragment (${this})`);
    for (let t = 0, r = 0; ; t++) {
      let i = this.child(t), o = r + i.nodeSize;
      if (o >= e)
        return o == e ? Br(t + 1, o) : Br(t, r);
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
      return V.empty;
    if (!Array.isArray(t))
      throw new RangeError("Invalid input for Fragment.fromJSON");
    return V.fromArray(t.map(e.nodeFromJSON));
  }
  /**
  Build a fragment from an array of nodes. Ensures that adjacent
  text nodes with the same marks are joined together.
  */
  static fromArray(e) {
    if (!e.length)
      return V.empty;
    let t, r = 0;
    for (let i = 0; i < e.length; i++) {
      let o = e[i];
      r += o.nodeSize, i && o.isText && e[i - 1].sameMarkup(o) ? (t || (t = e.slice(0, i)), t[t.length - 1] = o.withText(t[t.length - 1].text + o.text)) : t && t.push(o);
    }
    return new V(t || e, r);
  }
  /**
  Create a fragment from something that can be interpreted as a
  set of nodes. For `null`, it returns the empty fragment. For a
  fragment, the fragment itself. For a node or array of nodes, a
  fragment containing those nodes.
  */
  static from(e) {
    if (!e)
      return V.empty;
    if (e instanceof V)
      return e;
    if (Array.isArray(e))
      return this.fromArray(e);
    if (e.attrs)
      return new V([e], e.nodeSize);
    throw new RangeError("Can not convert " + e + " to a Fragment" + (e.nodesBetween ? " (looks like multiple versions of prosemirror-model were loaded)" : ""));
  }
}
V.empty = new V([], 0);
const Ri = { index: 0, offset: 0 };
function Br(n, e) {
  return Ri.index = n, Ri.offset = e, Ri;
}
function ri(n, e) {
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
      if (!ri(n[r], e[r]))
        return !1;
  } else {
    for (let r in n)
      if (!(r in e) || !ri(n[r], e[r]))
        return !1;
    for (let r in e)
      if (!(r in n))
        return !1;
  }
  return !0;
}
let ot = class qi {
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
    return this == e || this.type == e.type && ri(this.attrs, e.attrs);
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
      return qi.none;
    if (e instanceof qi)
      return [e];
    let t = e.slice();
    return t.sort((r, i) => r.type.rank - i.type.rank), t;
  }
};
ot.none = [];
class kr extends Error {
}
class ge {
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
    let r = pl(this.content, e + this.openStart, t, this.openStart + 1, this.openEnd + 1);
    return r && new ge(r, this.openStart, this.openEnd);
  }
  /**
  @internal
  */
  removeBetween(e, t) {
    return new ge(hl(this.content, e + this.openStart, t + this.openStart), this.openStart, this.openEnd);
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
      return ge.empty;
    let r = t.openStart || 0, i = t.openEnd || 0;
    if (typeof r != "number" || typeof i != "number")
      throw new RangeError("Invalid input for Slice.fromJSON");
    return new ge(V.fromJSON(e, t.content), r, i);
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
    return new ge(e, r, i);
  }
}
ge.empty = new ge(V.empty, 0, 0);
function hl(n, e, t) {
  let { index: r, offset: i } = n.findIndex(e), o = n.maybeChild(r), { index: s, offset: l } = n.findIndex(t);
  if (i == e || o.isText) {
    if (l != t && !n.child(s).isText)
      throw new RangeError("Removing non-flat range");
    return n.cut(0, e).append(n.cut(t));
  }
  if (r != s)
    throw new RangeError("Removing non-flat range");
  return n.replaceChild(r, o.copy(hl(o.content, e - i - 1, t - i - 1)));
}
function pl(n, e, t, r, i, o) {
  let { index: s, offset: l } = n.findIndex(e), a = n.maybeChild(s);
  if (l == e || a.isText)
    return o && r <= 0 && i <= 0 && !o.canReplace(s, s, t) ? null : n.cut(0, e).append(t).append(n.cut(e));
  let u = pl(a.content, e - l - 1, t, s == 0 ? r - 1 : 0, s == n.childCount - 1 ? i - 1 : 0, a);
  return u && n.replaceChild(s, a.copy(u));
}
function Lu(n, e, t) {
  if (t.openStart > n.depth)
    throw new kr("Inserted content deeper than insertion position");
  if (n.depth - t.openStart != e.depth - t.openEnd)
    throw new kr("Inconsistent open depths");
  return ml(n, e, t, 0);
}
function ml(n, e, t, r) {
  let i = n.index(r), o = n.node(r);
  if (i == e.index(r) && r < n.depth - t.openStart) {
    let s = ml(n, e, t, r + 1);
    return o.copy(o.content.replaceChild(i, s));
  } else if (t.content.size)
    if (!t.openStart && !t.openEnd && n.depth == r && e.depth == r) {
      let s = n.parent, l = s.content;
      return On(s, l.cut(0, n.parentOffset).append(t.content).append(l.cut(e.parentOffset)));
    } else {
      let { start: s, end: l } = Pu(t, n);
      return On(o, yl(n, s, l, e, r));
    }
  else return On(o, ii(n, e, r));
}
function gl(n, e) {
  if (!e.type.compatibleContent(n.type))
    throw new kr("Cannot join " + e.type.name + " onto " + n.type.name);
}
function Ki(n, e, t) {
  let r = n.node(t);
  return gl(r, e.node(t)), r;
}
function Pn(n, e) {
  let t = e.length - 1;
  t >= 0 && n.isText && n.sameMarkup(e[t]) ? e[t] = n.withText(e[t].text + n.text) : e.push(n);
}
function br(n, e, t, r) {
  let i = (e || n).node(t), o = 0, s = e ? e.index(t) : i.childCount;
  n && (o = n.index(t), n.depth > t ? o++ : n.textOffset && (Pn(n.nodeAfter, r), o++));
  for (let l = o; l < s; l++)
    Pn(i.child(l), r);
  e && e.depth == t && e.textOffset && Pn(e.nodeBefore, r);
}
function On(n, e) {
  if (!n.type.validContent(e))
    throw new kr("Invalid content for node " + n.type.name);
  return n.copy(e);
}
function yl(n, e, t, r, i) {
  let o = n.depth > i && Ki(n, e, i + 1), s = r.depth > i && Ki(t, r, i + 1), l = [];
  return br(null, n, i, l), o && s && e.index(i) == t.index(i) ? (gl(o, s), Pn(On(o, yl(n, e, t, r, i + 1)), l)) : (o && Pn(On(o, ii(n, e, i + 1)), l), br(e, t, i, l), s && Pn(On(s, ii(t, r, i + 1)), l)), br(r, null, i, l), new V(l);
}
function ii(n, e, t) {
  let r = [];
  if (br(null, n, t, r), n.depth > t) {
    let i = Ki(n, e, t + 1);
    Pn(On(i, ii(n, e, t + 1)), r);
  }
  return br(e, null, t, r), new V(r);
}
function Pu(n, e) {
  let t = e.depth - n.openStart, i = e.node(t).copy(n.content);
  for (let o = t - 1; o >= 0; o--)
    i = e.node(o).copy(V.from(i));
  return {
    start: i.resolveNoCache(n.openStart + t),
    end: i.resolveNoCache(i.content.size - n.openEnd - t)
  };
}
class Sr {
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
      return ot.none;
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
        return new oi(this, e, r);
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
    return new Sr(t, r, o);
  }
  /**
  @internal
  */
  static resolveCached(e, t) {
    let r = qo.get(e);
    if (r)
      for (let o = 0; o < r.elts.length; o++) {
        let s = r.elts[o];
        if (s.pos == t)
          return s;
      }
    else
      qo.set(e, r = new Ou());
    let i = r.elts[r.i] = Sr.resolve(e, t);
    return r.i = (r.i + 1) % zu, i;
  }
}
class Ou {
  constructor() {
    this.elts = [], this.i = 0;
  }
}
const zu = 12, qo = /* @__PURE__ */ new WeakMap();
class oi {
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
const Fu = /* @__PURE__ */ Object.create(null);
let Xn = class Vi {
  /**
  @internal
  */
  constructor(e, t, r, i = ot.none) {
    this.type = e, this.attrs = t, this.marks = i, this.content = r || V.empty;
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
    return this.type == e && ri(this.attrs, t || e.defaultAttrs || Fu) && ot.sameSet(this.marks, r || ot.none);
  }
  /**
  Create a new node with the same markup as this node, containing
  the given content (or empty, if no content is given).
  */
  copy(e = null) {
    return e == this.content ? this : new Vi(this.type, this.attrs, e, this.marks);
  }
  /**
  Create a copy of this node, with the given set of marks instead
  of the node's own marks.
  */
  mark(e) {
    return e == this.marks ? this : new Vi(this.type, this.attrs, this.content, e);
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
      return ge.empty;
    let i = this.resolve(e), o = this.resolve(t), s = r ? 0 : i.sharedDepth(t), l = i.start(s), u = i.node(s).content.cut(i.pos - l, o.pos - l);
    return new ge(u, i.depth - s, o.depth - s);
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
    return Lu(this.resolve(e), this.resolve(t), r);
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
    return Sr.resolveCached(this, e);
  }
  /**
  @internal
  */
  resolveNoCache(e) {
    return Sr.resolve(this, e);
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
    return this.content.size && (e += "(" + this.content.toStringInner() + ")"), bl(this.marks, e);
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
  canReplace(e, t, r = V.empty, i = 0, o = r.childCount) {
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
    this.type.checkContent(this.content), Ko(this.type.attrs, this.attrs, "node", this.type.name);
    let e = ot.none;
    for (let t = 0; t < this.marks.length; t++) {
      let r = this.marks[t];
      Ko(r.type.attrs, r.attrs, "mark", r.type.name), e = r.addToSet(e);
    }
    if (!ot.sameSet(e, this.marks))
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
    let i = V.fromJSON(e, t.content);
    return e.nodeType(t.type).create(t.attrs, i, r);
  }
};
Xn.prototype.text = void 0;
class si extends Xn {
  /**
  @internal
  */
  constructor(e, t, r, i) {
    if (super(e, t, null, i), !r)
      throw new RangeError("Empty text nodes are not allowed");
    this.text = r;
  }
  toString() {
    return this.type.spec.toDebugString ? this.type.spec.toDebugString(this) : bl(this.marks, JSON.stringify(this.text));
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
    return e == this.marks ? this : new si(this.type, this.attrs, this.text, e);
  }
  withText(e) {
    return e == this.text ? this : new si(this.type, this.attrs, e, this.marks);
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
function bl(n, e) {
  for (let t = n.length - 1; t >= 0; t--)
    e = n[t].type.name + "(" + e + ")";
  return e;
}
function Ko(n, e, t, r) {
  for (let i in e)
    if (!(i in n))
      throw new RangeError(`Unsupported attribute ${i} for ${t} of type ${r}`);
  for (let i in n)
    n[i].validate && n[i].validate(e[i]);
}
class zn {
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
    let r = new Bu(e, t);
    if (r.next == null)
      return zn.empty;
    let i = xl(r);
    r.next && r.err("Unexpected trailing text");
    let o = Vu(Ku(i));
    return Ju(o, r), o;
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
        return V.from(l.map((u) => u.createAndFill()));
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
zn.empty = new zn(!0);
class Bu {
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
function xl(n) {
  let e = [];
  do
    e.push(Hu(n));
  while (n.eat("|"));
  return e.length == 1 ? e[0] : { type: "choice", exprs: e };
}
function Hu(n) {
  let e = [];
  do
    e.push(_u(n));
  while (n.next && n.next != ")" && n.next != "|");
  return e.length == 1 ? e[0] : { type: "seq", exprs: e };
}
function _u(n) {
  let e = qu(n);
  for (; ; )
    if (n.eat("+"))
      e = { type: "plus", expr: e };
    else if (n.eat("*"))
      e = { type: "star", expr: e };
    else if (n.eat("?"))
      e = { type: "opt", expr: e };
    else if (n.eat("{"))
      e = ju(n, e);
    else
      break;
  return e;
}
function Vo(n) {
  /\D/.test(n.next) && n.err("Expected number, got '" + n.next + "'");
  let e = Number(n.next);
  return n.pos++, e;
}
function ju(n, e) {
  let t = Vo(n), r = t;
  return n.eat(",") && (n.next != "}" ? r = Vo(n) : r = -1), n.eat("}") || n.err("Unclosed braced range"), { type: "range", min: t, max: r, expr: e };
}
function Wu(n, e) {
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
function qu(n) {
  if (n.eat("(")) {
    let e = xl(n);
    return n.eat(")") || n.err("Missing closing paren"), e;
  } else if (/\W/.test(n.next))
    n.err("Unexpected token '" + n.next + "'");
  else {
    let e = Wu(n, n.next).map((t) => (n.inline == null ? n.inline = t.isInline : n.inline != t.isInline && n.err("Mixing inline and block content"), { type: "name", value: t }));
    return n.pos++, e.length == 1 ? e[0] : { type: "choice", exprs: e };
  }
}
function Ku(n) {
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
function vl(n, e) {
  return e - n;
}
function Jo(n, e) {
  let t = [];
  return r(e), t.sort(vl);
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
function Vu(n) {
  let e = /* @__PURE__ */ Object.create(null);
  return t(Jo(n, 0));
  function t(r) {
    let i = [];
    r.forEach((s) => {
      n[s].forEach(({ term: l, to: a }) => {
        if (!l)
          return;
        let u;
        for (let c = 0; c < i.length; c++)
          i[c][0] == l && (u = i[c][1]);
        Jo(n, a).forEach((c) => {
          u || i.push([l, u = []]), u.indexOf(c) == -1 && u.push(c);
        });
      });
    });
    let o = e[r.join(",")] = new zn(r.indexOf(n.length - 1) > -1);
    for (let s = 0; s < i.length; s++) {
      let l = i[s][1].sort(vl);
      o.next.push({ type: i[s][0], next: e[l.join(",")] || t(l) });
    }
    return o;
  }
}
function Ju(n, e) {
  for (let t = 0, r = [n]; t < r.length; t++) {
    let i = r[t], o = !i.validEnd, s = [];
    for (let l = 0; l < i.next.length; l++) {
      let { type: a, next: u } = i.next[l];
      s.push(a.name), o && !(a.isText || a.hasRequiredAttrs()) && (o = !1), r.indexOf(u) == -1 && r.push(u);
    }
    o && e.err("Only non-generatable nodes (" + s.join(", ") + ") in a required position (see https://prosemirror.net/docs/guide/#generatable)");
  }
}
function wl(n) {
  let e = /* @__PURE__ */ Object.create(null);
  for (let t in n) {
    let r = n[t];
    if (!r.hasDefault)
      return null;
    e[t] = r.default;
  }
  return e;
}
function kl(n, e) {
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
function Sl(n, e) {
  let t = /* @__PURE__ */ Object.create(null);
  if (e)
    for (let r in e)
      t[r] = new Uu(n, r, e[r]);
  return t;
}
class li {
  /**
  @internal
  */
  constructor(e, t, r) {
    this.name = e, this.schema = t, this.spec = r, this.markSet = null, this.groups = r.group ? r.group.split(" ") : [], this.attrs = Sl(e, r.attrs), this.defaultAttrs = wl(this.attrs), this.contentMatch = null, this.inlineContent = null, this.isBlock = !(r.inline || e == "text"), this.isText = e == "text";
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
    return this.contentMatch == zn.empty;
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
    return !e && this.defaultAttrs ? this.defaultAttrs : kl(this.attrs, e);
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
    return new Xn(this, this.computeAttrs(e), V.from(t), ot.setFrom(r));
  }
  /**
  Like [`create`](https://prosemirror.net/docs/ref/#model.NodeType.create), but check the given content
  against the node type's content restrictions, and throw an error
  if it doesn't match.
  */
  createChecked(e = null, t, r) {
    return t = V.from(t), this.checkContent(t), new Xn(this, this.computeAttrs(e), t, ot.setFrom(r));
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
    if (e = this.computeAttrs(e), t = V.from(t), t.size) {
      let s = this.contentMatch.fillBefore(t);
      if (!s)
        return null;
      t = s.append(t);
    }
    let i = this.contentMatch.matchFragment(t), o = i && i.fillBefore(V.empty, !0);
    return o ? new Xn(this, e, t.append(o), ot.setFrom(r)) : null;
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
    return t ? t.length ? t : ot.none : e;
  }
  /**
  @internal
  */
  static compile(e, t) {
    let r = /* @__PURE__ */ Object.create(null);
    e.forEach((o, s) => r[o] = new li(o, t, s));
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
function Yu(n, e, t) {
  let r = t.split("|");
  return (i) => {
    let o = i === null ? "null" : typeof i;
    if (r.indexOf(o) < 0)
      throw new RangeError(`Expected value of type ${r} for attribute ${e} on type ${n}, got ${o}`);
  };
}
class Uu {
  constructor(e, t, r) {
    this.hasDefault = Object.prototype.hasOwnProperty.call(r, "default"), this.default = r.default, this.validate = typeof r.validate == "string" ? Yu(e, t, r.validate) : r.validate;
  }
  get isRequired() {
    return !this.hasDefault;
  }
}
class wi {
  /**
  @internal
  */
  constructor(e, t, r, i) {
    this.name = e, this.rank = t, this.schema = r, this.spec = i, this.attrs = Sl(e, i.attrs), this.excluded = null;
    let o = wl(this.attrs);
    this.instance = o ? new ot(this, o) : null;
  }
  /**
  Create a mark of this type. `attrs` may be `null` or an object
  containing only some of the mark's attributes. The others, if
  they have defaults, will be added.
  */
  create(e = null) {
    return !e && this.instance ? this.instance : new ot(this, kl(this.attrs, e));
  }
  /**
  @internal
  */
  static compile(e, t) {
    let r = /* @__PURE__ */ Object.create(null), i = 0;
    return e.forEach((o, s) => r[o] = new wi(o, i++, t, s)), r;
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
class Gu {
  /**
  Construct a schema from a schema [specification](https://prosemirror.net/docs/ref/#model.SchemaSpec).
  */
  constructor(e) {
    this.linebreakReplacement = null, this.cached = /* @__PURE__ */ Object.create(null);
    let t = this.spec = {};
    for (let i in e)
      t[i] = e[i];
    t.nodes = Et.from(e.nodes), t.marks = Et.from(e.marks || {}), this.nodes = li.compile(this.spec.nodes, this), this.marks = wi.compile(this.spec.marks, this);
    let r = /* @__PURE__ */ Object.create(null);
    for (let i in this.nodes) {
      if (i in this.marks)
        throw new RangeError(i + " can not be both a node and a mark");
      let o = this.nodes[i], s = o.spec.content || "", l = o.spec.marks;
      if (o.contentMatch = r[s] || (r[s] = zn.parse(s, this.nodes)), o.inlineContent = o.contentMatch.inlineContent, o.spec.linebreakReplacement) {
        if (this.linebreakReplacement)
          throw new RangeError("Multiple linebreak nodes defined");
        if (!o.isInline || !o.isLeaf)
          throw new RangeError("Linebreak replacement nodes must be inline leaf nodes");
        this.linebreakReplacement = o;
      }
      o.markSet = l == "_" ? null : l ? Yo(this, l.split(" ")) : l == "" || !o.inlineContent ? [] : null;
    }
    for (let i in this.marks) {
      let o = this.marks[i], s = o.spec.excludes;
      o.excluded = s == null ? [o] : s == "" ? [] : Yo(this, s.split(" "));
    }
    this.nodeFromJSON = (i) => Xn.fromJSON(this, i), this.markFromJSON = (i) => ot.fromJSON(this, i), this.topNodeType = this.nodes[this.spec.topNode || "doc"], this.cached.wrappings = /* @__PURE__ */ Object.create(null);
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
    else if (e instanceof li) {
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
    return new si(r, r.defaultAttrs, e, ot.setFrom(t));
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
function Yo(n, e) {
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
function Xu(n) {
  return n.tag != null;
}
function Qu(n) {
  return n.style != null;
}
class Qn {
  /**
  Create a parser that targets the given schema, using the given
  parsing rules.
  */
  constructor(e, t) {
    this.schema = e, this.rules = t, this.tags = [], this.styles = [];
    let r = this.matchedStyles = [];
    t.forEach((i) => {
      if (Xu(i))
        this.tags.push(i);
      else if (Qu(i)) {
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
    let r = new Go(this, t, !1);
    return r.addAll(e, ot.none, t.from, t.to), r.finish();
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
    let r = new Go(this, t, !0);
    return r.addAll(e, ot.none, t.from, t.to), ge.maxOpen(r.finish());
  }
  /**
  @internal
  */
  matchTag(e, t, r) {
    for (let i = r ? this.tags.indexOf(r) + 1 : 0; i < this.tags.length; i++) {
      let o = this.tags[i];
      if (td(e, o.tag) && (o.namespace === void 0 || e.namespaceURI == o.namespace) && (!o.context || t.matchesContext(o.context))) {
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
        r(s = Xo(s)), s.mark || s.ignore || s.clearMark || (s.mark = i);
      });
    }
    for (let i in e.nodes) {
      let o = e.nodes[i].spec.parseDOM;
      o && o.forEach((s) => {
        r(s = Xo(s)), s.node || s.ignore || s.mark || (s.node = i);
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
    return e.cached.domParser || (e.cached.domParser = new Qn(e, Qn.schemaRules(e)));
  }
}
const Nl = {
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
}, Zu = {
  head: !0,
  noscript: !0,
  object: !0,
  script: !0,
  style: !0,
  title: !0
}, Cl = { ol: !0, ul: !0 }, Nr = 1, Ji = 2, xr = 4;
function Uo(n, e, t) {
  return e != null ? (e ? Nr : 0) | (e === "full" ? Ji : 0) : n && n.whitespace == "pre" ? Nr | Ji : t & ~xr;
}
class Hr {
  constructor(e, t, r, i, o, s) {
    this.type = e, this.attrs = t, this.marks = r, this.solid = i, this.options = s, this.content = [], this.activeMarks = ot.none, this.match = o || (s & xr ? null : e.contentMatch);
  }
  findWrapping(e) {
    if (!this.match) {
      if (!this.type)
        return [];
      let t = this.type.contentMatch.fillBefore(V.from(e));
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
    if (!(this.options & Nr)) {
      let r = this.content[this.content.length - 1], i;
      if (r && r.isText && (i = /[ \t\r\n\u000c]+$/.exec(r.text))) {
        let o = r;
        r.text.length == i[0].length ? this.content.pop() : this.content[this.content.length - 1] = o.withText(o.text.slice(0, o.text.length - i[0].length));
      }
    }
    let t = V.from(this.content);
    return !e && this.match && (t = t.append(this.match.fillBefore(V.empty, !0))), this.type ? this.type.create(this.attrs, t, this.marks) : t;
  }
  inlineContext(e) {
    return this.type ? this.type.inlineContent : this.content.length ? this.content[0].isInline : e.parentNode && !Nl.hasOwnProperty(e.parentNode.nodeName.toLowerCase());
  }
}
class Go {
  constructor(e, t, r) {
    this.parser = e, this.options = t, this.isOpen = r, this.open = 0, this.localPreserveWS = !1;
    let i = t.topNode, o, s = Uo(null, t.preserveWhitespace, 0) | (r ? xr : 0);
    i ? o = new Hr(i.type, i.attrs, ot.none, !0, t.topMatch || i.type.contentMatch, s) : r ? o = new Hr(null, null, ot.none, !0, null, s) : o = new Hr(e.schema.topNodeType, null, ot.none, !0, null, s), this.nodes = [o], this.find = t.findPositions, this.needsBlock = !1;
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
    let r = e.nodeValue, i = this.top, o = i.options & Ji ? "full" : this.localPreserveWS || (i.options & Nr) > 0, { schema: s } = this.parser;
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
    Cl.hasOwnProperty(s) && this.parser.normalizeLists && ed(e);
    let a = this.options.ruleFromNode && this.options.ruleFromNode(e) || (l = this.parser.matchTag(e, this, r));
    e: if (a ? a.ignore : Zu.hasOwnProperty(s))
      this.findInside(e), this.ignoreFallback(e, t);
    else if (!a || a.skip || a.closeParent) {
      a && a.closeParent ? this.open = Math.max(0, this.open - 1) : a && a.skip.nodeType && (e = a.skip);
      let u, c = this.needsBlock;
      if (Nl.hasOwnProperty(s))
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
      let s = ot.none;
      for (let l of i.concat(e.marks))
        (o.type ? o.type.allowsMarkType(l.type) : Qo(l.type, e.type)) && (s = l.addToSet(s));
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
    let l = Uo(e, o, s.options);
    s.options & xr && s.content.length == 0 && (l |= xr);
    let a = ot.none;
    return r = r.filter((u) => (s.type ? s.type.allowsMarkType(u.type) : Qo(u.type, e)) ? (a = u.addToSet(a), !1) : !0), this.nodes.push(new Hr(e, t, a, i, null, l)), this.open++, r;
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
      this.localPreserveWS && (this.nodes[t].options |= Nr);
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
function ed(n) {
  for (let e = n.firstChild, t = null; e; e = e.nextSibling) {
    let r = e.nodeType == 1 ? e.nodeName.toLowerCase() : null;
    r && Cl.hasOwnProperty(r) && t ? (t.appendChild(e), e = t) : r == "li" ? t = e : r && (t = null);
  }
}
function td(n, e) {
  return (n.matches || n.msMatchesSelector || n.webkitMatchesSelector || n.mozMatchesSelector).call(n, e);
}
function Xo(n) {
  let e = {};
  for (let t in n)
    e[t] = n[t];
  return e;
}
function Qo(n, e) {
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
const Tl = 65535, El = Math.pow(2, 16);
function nd(n, e) {
  return n + e * El;
}
function Zo(n) {
  return n & Tl;
}
function rd(n) {
  return (n - (n & Tl)) / El;
}
const Ml = 1, Al = 2, Kr = 4, Rl = 8;
class Yi {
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
    return (this.delInfo & Rl) > 0;
  }
  /**
  Tells you whether the token before the mapped position was deleted.
  */
  get deletedBefore() {
    return (this.delInfo & (Ml | Kr)) > 0;
  }
  /**
  True when the token after the mapped position was deleted.
  */
  get deletedAfter() {
    return (this.delInfo & (Al | Kr)) > 0;
  }
  /**
  Tells whether any of the steps mapped through deletes across the
  position (including both the token before and after the
  position).
  */
  get deletedAcross() {
    return (this.delInfo & Kr) > 0;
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
    let t = 0, r = Zo(e);
    if (!this.inverted)
      for (let i = 0; i < r; i++)
        t += this.ranges[i * 3 + 2] - this.ranges[i * 3 + 1];
    return this.ranges[r * 3] + t + rd(e);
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
        let m = e == (t < 0 ? a : d) ? null : nd(l / 3, e - a), y = e == a ? Al : e == d ? Ml : Kr;
        return (t < 0 ? e != a : e != d) && (y |= Rl), new Yi(h, y, m);
      }
      i += c - u;
    }
    return r ? e + i : new Yi(e + i, 0, null);
  }
  /**
  @internal
  */
  touches(e, t) {
    let r = 0, i = Zo(t), o = this.inverted ? 2 : 1, s = this.inverted ? 1 : 2;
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
class ai {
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
    return new ai(this._maps, this.mirror, e, t);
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
    let e = new ai();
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
    return r ? e : new Yi(e, i, null);
  }
}
const Ii = /* @__PURE__ */ Object.create(null);
class $t {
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
    let r = Ii[t.stepType];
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
    if (e in Ii)
      throw new RangeError("Duplicate use of step JSON ID " + e);
    return Ii[e] = t, t.prototype.jsonID = e, t;
  }
}
class kt {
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
    return new kt(e, null);
  }
  /**
  Create a failed step result.
  */
  static fail(e) {
    return new kt(null, e);
  }
  /**
  Call [`Node.replace`](https://prosemirror.net/docs/ref/#model.Node.replace) with the given
  arguments. Create a successful result if it succeeds, and a
  failed one if it throws a `ReplaceError`.
  */
  static fromReplace(e, t, r, i) {
    try {
      return kt.ok(e.replace(t, r, i));
    } catch (o) {
      if (o instanceof kr)
        return kt.fail(o.message);
      throw o;
    }
  }
}
function go(n, e, t) {
  let r = [];
  for (let i = 0; i < n.childCount; i++) {
    let o = n.child(i);
    o.content.size && (o = o.copy(go(o.content, e, o))), o.isInline && (o = e(o, t, i)), r.push(o);
  }
  return V.fromArray(r);
}
class kn extends $t {
  /**
  Create a mark step.
  */
  constructor(e, t, r) {
    super(), this.from = e, this.to = t, this.mark = r;
  }
  apply(e) {
    let t = e.slice(this.from, this.to), r = e.resolve(this.from), i = r.node(r.sharedDepth(this.to)), o = new ge(go(t.content, (s, l) => !s.isAtom || !l.type.allowsMarkType(this.mark.type) ? s : s.mark(this.mark.addToSet(s.marks)), i), t.openStart, t.openEnd);
    return kt.fromReplace(e, this.from, this.to, o);
  }
  invert() {
    return new nn(this.from, this.to, this.mark);
  }
  map(e) {
    let t = e.mapResult(this.from, 1), r = e.mapResult(this.to, -1);
    return t.deleted && r.deleted || t.pos >= r.pos ? null : new kn(t.pos, r.pos, this.mark);
  }
  merge(e) {
    return e instanceof kn && e.mark.eq(this.mark) && this.from <= e.to && this.to >= e.from ? new kn(Math.min(this.from, e.from), Math.max(this.to, e.to), this.mark) : null;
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
    return new kn(t.from, t.to, e.markFromJSON(t.mark));
  }
}
$t.jsonID("addMark", kn);
class nn extends $t {
  /**
  Create a mark-removing step.
  */
  constructor(e, t, r) {
    super(), this.from = e, this.to = t, this.mark = r;
  }
  apply(e) {
    let t = e.slice(this.from, this.to), r = new ge(go(t.content, (i) => i.mark(this.mark.removeFromSet(i.marks)), e), t.openStart, t.openEnd);
    return kt.fromReplace(e, this.from, this.to, r);
  }
  invert() {
    return new kn(this.from, this.to, this.mark);
  }
  map(e) {
    let t = e.mapResult(this.from, 1), r = e.mapResult(this.to, -1);
    return t.deleted && r.deleted || t.pos >= r.pos ? null : new nn(t.pos, r.pos, this.mark);
  }
  merge(e) {
    return e instanceof nn && e.mark.eq(this.mark) && this.from <= e.to && this.to >= e.from ? new nn(Math.min(this.from, e.from), Math.max(this.to, e.to), this.mark) : null;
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
    return new nn(t.from, t.to, e.markFromJSON(t.mark));
  }
}
$t.jsonID("removeMark", nn);
class Sn extends $t {
  /**
  Create a node mark step.
  */
  constructor(e, t) {
    super(), this.pos = e, this.mark = t;
  }
  apply(e) {
    let t = e.nodeAt(this.pos);
    if (!t)
      return kt.fail("No node at mark step's position");
    let r = t.type.create(t.attrs, null, this.mark.addToSet(t.marks));
    return kt.fromReplace(e, this.pos, this.pos + 1, new ge(V.from(r), 0, t.isLeaf ? 0 : 1));
  }
  invert(e) {
    let t = e.nodeAt(this.pos);
    if (t) {
      let r = this.mark.addToSet(t.marks);
      if (r.length == t.marks.length) {
        for (let i = 0; i < t.marks.length; i++)
          if (!t.marks[i].isInSet(r))
            return new Sn(this.pos, t.marks[i]);
        return new Sn(this.pos, this.mark);
      }
    }
    return new Fn(this.pos, this.mark);
  }
  map(e) {
    let t = e.mapResult(this.pos, 1);
    return t.deletedAfter ? null : new Sn(t.pos, this.mark);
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
    return new Sn(t.pos, e.markFromJSON(t.mark));
  }
}
$t.jsonID("addNodeMark", Sn);
class Fn extends $t {
  /**
  Create a mark-removing step.
  */
  constructor(e, t) {
    super(), this.pos = e, this.mark = t;
  }
  apply(e) {
    let t = e.nodeAt(this.pos);
    if (!t)
      return kt.fail("No node at mark step's position");
    let r = t.type.create(t.attrs, null, this.mark.removeFromSet(t.marks));
    return kt.fromReplace(e, this.pos, this.pos + 1, new ge(V.from(r), 0, t.isLeaf ? 0 : 1));
  }
  invert(e) {
    let t = e.nodeAt(this.pos);
    return !t || !this.mark.isInSet(t.marks) ? this : new Sn(this.pos, this.mark);
  }
  map(e) {
    let t = e.mapResult(this.pos, 1);
    return t.deletedAfter ? null : new Fn(t.pos, this.mark);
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
    return new Fn(t.pos, e.markFromJSON(t.mark));
  }
}
$t.jsonID("removeNodeMark", Fn);
class wt extends $t {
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
    return this.structure && Ui(e, this.from, this.to) ? kt.fail("Structure replace would overwrite content") : kt.fromReplace(e, this.from, this.to, this.slice);
  }
  getMap() {
    return new Vt([this.from, this.to - this.from, this.slice.size]);
  }
  invert(e) {
    return new wt(this.from, this.from + this.slice.size, e.slice(this.from, this.to));
  }
  map(e) {
    let t = e.mapResult(this.to, -1), r = this.from == this.to && wt.MAP_BIAS < 0 ? t : e.mapResult(this.from, 1);
    return r.deletedAcross && t.deletedAcross ? null : new wt(r.pos, Math.max(r.pos, t.pos), this.slice, this.structure);
  }
  merge(e) {
    if (!(e instanceof wt) || e.structure || this.structure)
      return null;
    if (this.from + this.slice.size == e.from && !this.slice.openEnd && !e.slice.openStart) {
      let t = this.slice.size + e.slice.size == 0 ? ge.empty : new ge(this.slice.content.append(e.slice.content), this.slice.openStart, e.slice.openEnd);
      return new wt(this.from, this.to + (e.to - e.from), t, this.structure);
    } else if (e.to == this.from && !this.slice.openStart && !e.slice.openEnd) {
      let t = this.slice.size + e.slice.size == 0 ? ge.empty : new ge(e.slice.content.append(this.slice.content), e.slice.openStart, this.slice.openEnd);
      return new wt(e.from, this.to, t, this.structure);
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
    return new wt(t.from, t.to, ge.fromJSON(e, t.slice), !!t.structure);
  }
}
wt.MAP_BIAS = 1;
$t.jsonID("replace", wt);
class Ct extends $t {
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
    if (this.structure && (Ui(e, this.from, this.gapFrom) || Ui(e, this.gapTo, this.to)))
      return kt.fail("Structure gap-replace would overwrite content");
    let t = e.slice(this.gapFrom, this.gapTo);
    if (t.openStart || t.openEnd)
      return kt.fail("Gap is not a flat range");
    let r = this.slice.insertAt(this.insert, t.content);
    return r ? kt.fromReplace(e, this.from, this.to, r) : kt.fail("Content does not fit in gap");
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
    return new Ct(this.from, this.from + this.slice.size + t, this.from + this.insert, this.from + this.insert + t, e.slice(this.from, this.to).removeBetween(this.gapFrom - this.from, this.gapTo - this.from), this.gapFrom - this.from, this.structure);
  }
  map(e) {
    let t = e.mapResult(this.from, 1), r = e.mapResult(this.to, -1), i = this.from == this.gapFrom ? t.pos : e.map(this.gapFrom, -1), o = this.to == this.gapTo ? r.pos : e.map(this.gapTo, 1);
    return t.deletedAcross && r.deletedAcross || i < t.pos || o > r.pos ? null : new Ct(t.pos, r.pos, i, o, this.slice, this.insert, this.structure);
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
    return new Ct(t.from, t.to, t.gapFrom, t.gapTo, ge.fromJSON(e, t.slice), t.insert, !!t.structure);
  }
}
$t.jsonID("replaceAround", Ct);
function Ui(n, e, t) {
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
function id(n, e, t, r) {
  let i = [], o = [], s, l;
  n.doc.nodesBetween(e, t, (a, u, c) => {
    if (!a.isInline)
      return;
    let d = a.marks;
    if (!r.isInSet(d) && c.type.allowsMarkType(r.type)) {
      let f = Math.max(u, e), h = Math.min(u + a.nodeSize, t), m = r.addToSet(d);
      for (let y = 0; y < d.length; y++)
        d[y].isInSet(m) || (s && s.to == f && s.mark.eq(d[y]) ? s.to = h : i.push(s = new nn(f, h, d[y])));
      l && l.to == f ? l.to = h : o.push(l = new kn(f, h, r));
    }
  }), i.forEach((a) => n.step(a)), o.forEach((a) => n.step(a));
}
function od(n, e, t, r) {
  let i = [], o = 0;
  n.doc.nodesBetween(e, t, (s, l) => {
    if (!s.isInline)
      return;
    o++;
    let a = null;
    if (r instanceof wi) {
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
  }), i.forEach((s) => n.step(new nn(s.from, s.to, s.style)));
}
function yo(n, e, t, r = t.contentMatch, i = !0) {
  let o = n.doc.nodeAt(e), s = [], l = e + 1;
  for (let a = 0; a < o.childCount; a++) {
    let u = o.child(a), c = l + u.nodeSize, d = r.matchType(u.type);
    if (!d)
      s.push(new wt(l, c, ge.empty));
    else {
      r = d;
      for (let f = 0; f < u.marks.length; f++)
        t.allowsMarkType(u.marks[f].type) || n.step(new nn(l, c, u.marks[f]));
      if (i && u.isText && t.whitespace != "pre") {
        let f, h = /\r?\n|\r/g, m;
        for (; f = h.exec(u.text); )
          m || (m = new ge(V.from(t.schema.text(" ", t.allowedMarks(u.marks))), 0, 0)), s.push(new wt(l + f.index, l + f.index + f[0].length, m));
      }
    }
    l = c;
  }
  if (!r.validEnd) {
    let a = r.fillBefore(V.empty, !0);
    n.replace(l, l, new ge(a, 0, 0));
  }
  for (let a = s.length - 1; a >= 0; a--)
    n.step(s[a]);
}
function sd(n, e, t) {
  return (e == 0 || n.canReplace(e, n.childCount)) && (t == n.childCount || n.canReplace(0, t));
}
function cr(n) {
  let t = n.parent.content.cutByIndex(n.startIndex, n.endIndex);
  for (let r = n.depth, i = 0, o = 0; ; --r) {
    let s = n.$from.node(r), l = n.$from.index(r) + i, a = n.$to.indexAfter(r) - o;
    if (r < n.depth && s.canReplace(l, a, t))
      return r;
    if (r == 0 || s.type.spec.isolating || !sd(s, l, a))
      break;
    l && (i = 1), a < s.childCount && (o = 1);
  }
  return null;
}
function ld(n, e, t) {
  let { $from: r, $to: i, depth: o } = e, s = r.before(o + 1), l = i.after(o + 1), a = s, u = l, c = V.empty, d = 0;
  for (let m = o, y = !1; m > t; m--)
    y || r.index(m) > 0 ? (y = !0, c = V.from(r.node(m).copy(c)), d++) : a--;
  let f = V.empty, h = 0;
  for (let m = o, y = !1; m > t; m--)
    y || i.after(m + 1) < i.end(m) ? (y = !0, f = V.from(i.node(m).copy(f)), h++) : u++;
  n.step(new Ct(a, u, s, l, new ge(c.append(f), d, h), c.size - d, !0));
}
function Il(n, e, t = null, r = n) {
  let i = ad(n, e), o = i && cd(r, e);
  return o ? i.map(es).concat({ type: e, attrs: t }).concat(o.map(es)) : null;
}
function es(n) {
  return { type: n, attrs: null };
}
function ad(n, e) {
  let { parent: t, startIndex: r, endIndex: i } = n, o = t.contentMatchAt(r).findWrapping(e);
  if (!o)
    return null;
  let s = o.length ? o[0] : e;
  return t.canReplaceWith(r, i, s) ? o : null;
}
function cd(n, e) {
  let { parent: t, startIndex: r, endIndex: i } = n, o = t.child(r), s = e.contentMatch.findWrapping(o.type);
  if (!s)
    return null;
  let a = (s.length ? s[s.length - 1] : e).contentMatch;
  for (let u = r; a && u < i; u++)
    a = a.matchType(t.child(u).type);
  return !a || !a.validEnd ? null : s;
}
function ud(n, e, t) {
  let r = V.empty;
  for (let s = t.length - 1; s >= 0; s--) {
    if (r.size) {
      let l = t[s].type.contentMatch.matchFragment(r);
      if (!l || !l.validEnd)
        throw new RangeError("Wrapper type given to Transform.wrap does not form valid content of its parent wrapper");
    }
    r = V.from(t[s].type.create(t[s].attrs, r));
  }
  let i = e.start, o = e.end;
  n.step(new Ct(i, o, i, o, new ge(r, 0, 0), t.length, !0));
}
function dd(n, e, t, r, i) {
  if (!r.isTextblock)
    throw new RangeError("Type given to setBlockType should be a textblock");
  let o = n.steps.length;
  n.doc.nodesBetween(e, t, (s, l) => {
    let a = typeof i == "function" ? i(s) : i;
    if (s.isTextblock && !s.hasMarkup(r, a) && fd(n.doc, n.mapping.slice(o).map(l), r)) {
      let u = null;
      if (r.schema.linebreakReplacement) {
        let h = r.whitespace == "pre", m = !!r.contentMatch.matchType(r.schema.linebreakReplacement);
        h && !m ? u = !1 : !h && m && (u = !0);
      }
      u === !1 && $l(n, s, l, o), yo(n, n.mapping.slice(o).map(l, 1), r, void 0, u === null);
      let c = n.mapping.slice(o), d = c.map(l, 1), f = c.map(l + s.nodeSize, 1);
      return n.step(new Ct(d, f, d + 1, f - 1, new ge(V.from(r.create(a, null, s.marks)), 0, 0), 1, !0)), u === !0 && Dl(n, s, l, o), !1;
    }
  });
}
function Dl(n, e, t, r) {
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
function $l(n, e, t, r) {
  e.forEach((i, o) => {
    if (i.type == i.type.schema.linebreakReplacement) {
      let s = n.mapping.slice(r).map(t + 1 + o);
      n.replaceWith(s, s + 1, e.type.schema.text(`
`));
    }
  });
}
function fd(n, e, t) {
  let r = n.resolve(e), i = r.index();
  return r.parent.canReplaceWith(i, i + 1, t);
}
function hd(n, e, t, r, i) {
  let o = n.doc.nodeAt(e);
  if (!o)
    throw new RangeError("No node at given position");
  t || (t = o.type);
  let s = t.create(r, null, i || o.marks);
  if (o.isLeaf)
    return n.replaceWith(e, e + o.nodeSize, s);
  if (!t.validContent(o.content))
    throw new RangeError("Invalid content for node type " + t.name);
  n.step(new Ct(e, e + o.nodeSize, e + 1, e + o.nodeSize - 1, new ge(V.from(s), 0, 0), 1, !0));
}
function pn(n, e, t = 1, r) {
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
function pd(n, e, t = 1, r) {
  let i = n.doc.resolve(e), o = V.empty, s = V.empty;
  for (let l = i.depth, a = i.depth - t, u = t - 1; l > a; l--, u--) {
    o = V.from(i.node(l).copy(o));
    let c = r && r[u];
    s = V.from(c ? c.type.create(c.attrs, s) : i.node(l).copy(s));
  }
  n.step(new wt(e, e, new ge(o.append(s), t, t), !0));
}
function Bn(n, e) {
  let t = n.resolve(e), r = t.index();
  return Ll(t.nodeBefore, t.nodeAfter) && t.parent.canReplace(r, r + 1);
}
function md(n, e) {
  e.content.size || n.type.compatibleContent(e.type);
  let t = n.contentMatchAt(n.childCount), { linebreakReplacement: r } = n.type.schema;
  for (let i = 0; i < e.childCount; i++) {
    let o = e.child(i), s = o.type == r ? n.type.schema.nodes.text : o.type;
    if (t = t.matchType(s), !t || !n.type.allowsMarks(o.marks))
      return !1;
  }
  return t.validEnd;
}
function Ll(n, e) {
  return !!(n && e && !n.isLeaf && md(n, e));
}
function ki(n, e, t = -1) {
  let r = n.resolve(e);
  for (let i = r.depth; ; i--) {
    let o, s, l = r.index(i);
    if (i == r.depth ? (o = r.nodeBefore, s = r.nodeAfter) : t > 0 ? (o = r.node(i + 1), l++, s = r.node(i).maybeChild(l)) : (o = r.node(i).maybeChild(l - 1), s = r.node(i + 1)), o && !o.isTextblock && Ll(o, s) && r.node(i).canReplace(l, l + 1))
      return e;
    if (i == 0)
      break;
    e = t < 0 ? r.before(i) : r.after(i);
  }
}
function gd(n, e, t) {
  let r = null, { linebreakReplacement: i } = n.doc.type.schema, o = n.doc.resolve(e - t), s = o.node().type;
  if (i && s.inlineContent) {
    let c = s.whitespace == "pre", d = !!s.contentMatch.matchType(i);
    c && !d ? r = !1 : !c && d && (r = !0);
  }
  let l = n.steps.length;
  if (r === !1) {
    let c = n.doc.resolve(e + t);
    $l(n, c.node(), c.before(), l);
  }
  s.inlineContent && yo(n, e + t - 1, s, o.node().contentMatchAt(o.index()), r == null);
  let a = n.mapping.slice(l), u = a.map(e - t);
  if (n.step(new wt(u, a.map(e + t, -1), ge.empty, !0)), r === !0) {
    let c = n.doc.resolve(u);
    Dl(n, c.node(), c.before(), n.steps.length);
  }
  return n;
}
function yd(n, e, t) {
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
function Si(n, e, t = e, r = ge.empty) {
  if (e == t && !r.size)
    return null;
  let i = n.resolve(e), o = n.resolve(t);
  return Pl(i, o, r) ? new wt(e, t, r) : new bd(i, o, r).fit();
}
function Pl(n, e, t) {
  return !t.openStart && !t.openEnd && n.start() == e.start() && n.parent.canReplace(n.index(), e.index(), t.content);
}
class bd {
  constructor(e, t, r) {
    this.$from = e, this.$to = t, this.unplaced = r, this.frontier = [], this.placed = V.empty;
    for (let i = 0; i <= e.depth; i++) {
      let o = e.node(i);
      this.frontier.push({
        type: o.type,
        match: o.contentMatchAt(e.indexAfter(i))
      });
    }
    for (let i = e.depth; i > 0; i--)
      this.placed = V.from(e.node(i).copy(this.placed));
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
    let a = new ge(o, s, l);
    return e > -1 ? new Ct(r.pos, e, this.$to.pos, this.$to.end(), a, t) : a.size || r.pos != this.$to.pos ? new wt(r.pos, i.pos, a) : null;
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
        r ? (o = Di(this.unplaced.content, r - 1).firstChild, i = o.content) : i = this.unplaced.content;
        let s = i.firstChild;
        for (let l = this.depth; l >= 0; l--) {
          let { type: a, match: u } = this.frontier[l], c, d = null;
          if (t == 1 && (s ? u.matchType(s.type) || (d = u.fillBefore(V.from(s), !1)) : o && a.compatibleContent(o.type)))
            return { sliceDepth: r, frontierDepth: l, parent: o, inject: d };
          if (t == 2 && s && (c = u.findWrapping(s.type)))
            return { sliceDepth: r, frontierDepth: l, parent: o, wrap: c };
          if (o && u.matchType(o.type))
            break;
        }
      }
  }
  openMore() {
    let { content: e, openStart: t, openEnd: r } = this.unplaced, i = Di(e, t);
    return !i.childCount || i.firstChild.isLeaf ? !1 : (this.unplaced = new ge(e, t + 1, Math.max(r, i.size + t >= e.size - r ? t + 1 : 0)), !0);
  }
  dropNode() {
    let { content: e, openStart: t, openEnd: r } = this.unplaced, i = Di(e, t);
    if (i.childCount <= 1 && t > 0) {
      let o = e.size - t <= t + i.size;
      this.unplaced = new ge(mr(e, t - 1, 1), t - 1, o ? t - 1 : r);
    } else
      this.unplaced = new ge(mr(e, t, 1), t, r);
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
      let y = l.child(u), b = d.matchType(y.type);
      if (!b)
        break;
      u++, (u > 1 || a == 0 || y.content.size) && (d = b, c.push(Ol(y.mark(f.allowedMarks(y.marks)), u == 1 ? a : 0, u == l.childCount ? h : -1)));
    }
    let m = u == l.childCount;
    m || (h = -1), this.placed = gr(this.placed, t, V.from(c)), this.frontier[t].match = d, m && h < 0 && r && r.type == this.frontier[this.depth].type && this.frontier.length > 1 && this.closeFrontierNode();
    for (let y = 0, b = l; y < h; y++) {
      let x = b.lastChild;
      this.frontier.push({ type: x.type, match: x.contentMatchAt(x.childCount) }), b = x.content;
    }
    this.unplaced = m ? e == 0 ? ge.empty : new ge(mr(s.content, e - 1, 1), e - 1, h < 0 ? s.openEnd : e - 1) : new ge(mr(s.content, e, u), s.openStart, s.openEnd);
  }
  mustMoveInline() {
    if (!this.$to.parent.isTextblock)
      return -1;
    let e = this.frontier[this.depth], t;
    if (!e.type.isTextblock || !$i(this.$to, this.$to.depth, e.type, e.match, !1) || this.$to.depth == this.depth && (t = this.findCloseLevel(this.$to)) && t.depth == this.depth)
      return -1;
    let { depth: r } = this.$to, i = this.$to.after(r);
    for (; r > 1 && i == this.$to.end(--r); )
      ++i;
    return i;
  }
  findCloseLevel(e) {
    e: for (let t = Math.min(this.depth, e.depth); t >= 0; t--) {
      let { match: r, type: i } = this.frontier[t], o = t < e.depth && e.end(t + 1) == e.pos + (e.depth - (t + 1)), s = $i(e, t, i, r, o);
      if (s) {
        for (let l = t - 1; l >= 0; l--) {
          let { match: a, type: u } = this.frontier[l], c = $i(e, l, u, a, !0);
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
    t.fit.childCount && (this.placed = gr(this.placed, t.depth, t.fit)), e = t.move;
    for (let r = t.depth + 1; r <= e.depth; r++) {
      let i = e.node(r), o = i.type.contentMatch.fillBefore(i.content, !0, e.index(r));
      this.openFrontierNode(i.type, i.attrs, o);
    }
    return e;
  }
  openFrontierNode(e, t = null, r) {
    let i = this.frontier[this.depth];
    i.match = i.match.matchType(e), this.placed = gr(this.placed, this.depth, V.from(e.create(t, r))), this.frontier.push({ type: e, match: e.contentMatch });
  }
  closeFrontierNode() {
    let t = this.frontier.pop().match.fillBefore(V.empty, !0);
    t.childCount && (this.placed = gr(this.placed, this.frontier.length, t));
  }
}
function mr(n, e, t) {
  return e == 0 ? n.cutByIndex(t, n.childCount) : n.replaceChild(0, n.firstChild.copy(mr(n.firstChild.content, e - 1, t)));
}
function gr(n, e, t) {
  return e == 0 ? n.append(t) : n.replaceChild(n.childCount - 1, n.lastChild.copy(gr(n.lastChild.content, e - 1, t)));
}
function Di(n, e) {
  for (let t = 0; t < e; t++)
    n = n.firstChild.content;
  return n;
}
function Ol(n, e, t) {
  if (e <= 0)
    return n;
  let r = n.content;
  return e > 1 && (r = r.replaceChild(0, Ol(r.firstChild, e - 1, r.childCount == 1 ? t - 1 : 0))), e > 0 && (r = n.type.contentMatch.fillBefore(r).append(r), t <= 0 && (r = r.append(n.type.contentMatch.matchFragment(r).fillBefore(V.empty, !0)))), n.copy(r);
}
function $i(n, e, t, r, i) {
  let o = n.node(e), s = i ? n.indexAfter(e) : n.index(e);
  if (s == o.childCount && !t.compatibleContent(o.type))
    return null;
  let l = r.fillBefore(o.content, !0, s);
  return l && !xd(t, o.content, s) ? l : null;
}
function xd(n, e, t) {
  for (let r = t; r < e.childCount; r++)
    if (!n.allowsMarks(e.child(r).marks))
      return !0;
  return !1;
}
function vd(n) {
  return n.spec.defining || n.spec.definingForContent;
}
function wd(n, e, t, r) {
  if (!r.size)
    return n.deleteRange(e, t);
  let i = n.doc.resolve(e), o = n.doc.resolve(t);
  if (Pl(i, o, r))
    return n.step(new wt(e, t, r));
  let s = Fl(i, o);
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
    let h = u[f], m = vd(h.type);
    if (m && !h.sameMarkup(i.node(Math.abs(l) - 1)))
      c = f;
    else if (m || !h.type.isTextblock)
      break;
  }
  for (let f = r.openStart; f >= 0; f--) {
    let h = (f + c + 1) % (r.openStart + 1), m = u[h];
    if (m)
      for (let y = 0; y < s.length; y++) {
        let b = s[(y + a) % s.length], x = !0;
        b < 0 && (x = !1, b = -b);
        let S = i.node(b - 1), E = i.index(b - 1);
        if (S.canReplaceWith(E, E, m.type, m.marks))
          return n.replace(i.before(b), x ? o.after(b) : t, new ge(zl(r.content, 0, r.openStart, h), h, r.openEnd));
      }
  }
  let d = n.steps.length;
  for (let f = s.length - 1; f >= 0 && (n.replace(e, t, r), !(n.steps.length > d)); f--) {
    let h = s[f];
    h < 0 || (e = i.before(h), t = o.after(h));
  }
}
function zl(n, e, t, r, i) {
  if (e < t) {
    let o = n.firstChild;
    n = n.replaceChild(0, o.copy(zl(o.content, e + 1, t, r, o)));
  }
  if (e > r) {
    let o = i.contentMatchAt(0), s = o.fillBefore(n).append(n);
    n = s.append(o.matchFragment(s).fillBefore(V.empty, !0));
  }
  return n;
}
function kd(n, e, t, r) {
  if (!r.isInline && e == t && n.doc.resolve(e).parent.content.size) {
    let i = yd(n.doc, e, r.type);
    i != null && (e = t = i);
  }
  n.replaceRange(e, t, new ge(V.from(r), 0, 0));
}
function Sd(n, e, t) {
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
  let o = Fl(r, i);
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
function Fl(n, e) {
  let t = [], r = Math.min(n.depth, e.depth);
  for (let i = r; i >= 0; i--) {
    let o = n.start(i);
    if (o < n.pos - (n.depth - i) || e.end(i) > e.pos + (e.depth - i) || n.node(i).type.spec.isolating || e.node(i).type.spec.isolating)
      break;
    (o == e.start(i) || i == n.depth && i == e.depth && n.parent.inlineContent && e.parent.inlineContent && i && e.start(i - 1) == o - 1) && t.push(i);
  }
  return t;
}
class Zn extends $t {
  /**
  Construct an attribute step.
  */
  constructor(e, t, r) {
    super(), this.pos = e, this.attr = t, this.value = r;
  }
  apply(e) {
    let t = e.nodeAt(this.pos);
    if (!t)
      return kt.fail("No node at attribute step's position");
    let r = /* @__PURE__ */ Object.create(null);
    for (let o in t.attrs)
      r[o] = t.attrs[o];
    r[this.attr] = this.value;
    let i = t.type.create(r, null, t.marks);
    return kt.fromReplace(e, this.pos, this.pos + 1, new ge(V.from(i), 0, t.isLeaf ? 0 : 1));
  }
  getMap() {
    return Vt.empty;
  }
  invert(e) {
    return new Zn(this.pos, this.attr, e.nodeAt(this.pos).attrs[this.attr]);
  }
  map(e) {
    let t = e.mapResult(this.pos, 1);
    return t.deletedAfter ? null : new Zn(t.pos, this.attr, this.value);
  }
  toJSON() {
    return { stepType: "attr", pos: this.pos, attr: this.attr, value: this.value };
  }
  static fromJSON(e, t) {
    if (typeof t.pos != "number" || typeof t.attr != "string")
      throw new RangeError("Invalid input for AttrStep.fromJSON");
    return new Zn(t.pos, t.attr, t.value);
  }
}
$t.jsonID("attr", Zn);
class Cr extends $t {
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
    return kt.ok(r);
  }
  getMap() {
    return Vt.empty;
  }
  invert(e) {
    return new Cr(this.attr, e.attrs[this.attr]);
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
    return new Cr(t.attr, t.value);
  }
}
$t.jsonID("docAttr", Cr);
let rr = class extends Error {
};
rr = function n(e) {
  let t = Error.call(this, e);
  return t.__proto__ = n.prototype, t;
};
rr.prototype = Object.create(Error.prototype);
rr.prototype.constructor = rr;
rr.prototype.name = "TransformError";
class Nd {
  /**
  Create a transform that starts with the given document.
  */
  constructor(e) {
    this.doc = e, this.steps = [], this.docs = [], this.mapping = new ai();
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
      throw new rr(t.failed);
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
  replace(e, t = e, r = ge.empty) {
    let i = Si(this.doc, e, t, r);
    return i && this.step(i), this;
  }
  /**
  Replace the given range with the given content, which may be a
  fragment, node, or array of nodes.
  */
  replaceWith(e, t, r) {
    return this.replace(e, t, new ge(V.from(r), 0, 0));
  }
  /**
  Delete the content between the given positions.
  */
  delete(e, t) {
    return this.replace(e, t, ge.empty);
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
    return wd(this, e, t, r), this;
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
    return kd(this, e, t, r), this;
  }
  /**
  Delete the given range, expanding it to cover fully covered
  parent nodes until a valid replace is found.
  */
  deleteRange(e, t) {
    return Sd(this, e, t), this;
  }
  /**
  Split the content in the given range off from its parent, if there
  is sibling content before or after it, and move it up the tree to
  the depth specified by `target`. You'll probably want to use
  [`liftTarget`](https://prosemirror.net/docs/ref/#transform.liftTarget) to compute `target`, to make
  sure the lift is valid.
  */
  lift(e, t) {
    return ld(this, e, t), this;
  }
  /**
  Join the blocks around the given position. If depth is 2, their
  last and first siblings are also joined, and so on.
  */
  join(e, t = 1) {
    return gd(this, e, t), this;
  }
  /**
  Wrap the given [range](https://prosemirror.net/docs/ref/#model.NodeRange) in the given set of wrappers.
  The wrappers are assumed to be valid in this position, and should
  probably be computed with [`findWrapping`](https://prosemirror.net/docs/ref/#transform.findWrapping).
  */
  wrap(e, t) {
    return ud(this, e, t), this;
  }
  /**
  Set the type of all textblocks (partly) between `from` and `to` to
  the given node type with the given attributes.
  */
  setBlockType(e, t = e, r, i = null) {
    return dd(this, e, t, r, i), this;
  }
  /**
  Change the type, attributes, and/or marks of the node at `pos`.
  When `type` isn't given, the existing node type is preserved,
  */
  setNodeMarkup(e, t, r = null, i) {
    return hd(this, e, t, r, i), this;
  }
  /**
  Set a single attribute on a given node to a new value.
  The `pos` addresses the document content. Use `setDocAttribute`
  to set attributes on the document itself.
  */
  setNodeAttribute(e, t, r) {
    return this.step(new Zn(e, t, r)), this;
  }
  /**
  Set a single attribute on the document to a new value.
  */
  setDocAttribute(e, t) {
    return this.step(new Cr(e, t)), this;
  }
  /**
  Add a mark to the node at position `pos`.
  */
  addNodeMark(e, t) {
    return this.step(new Sn(e, t)), this;
  }
  /**
  Remove a mark (or all marks of the given type) from the node at
  position `pos`.
  */
  removeNodeMark(e, t) {
    let r = this.doc.nodeAt(e);
    if (!r)
      throw new RangeError("No node at position " + e);
    if (t instanceof ot)
      t.isInSet(r.marks) && this.step(new Fn(e, t));
    else {
      let i = r.marks, o, s = [];
      for (; o = t.isInSet(i); )
        s.push(new Fn(e, o)), i = o.removeFromSet(i);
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
    return pd(this, e, t, r), this;
  }
  /**
  Add the given mark to the inline content between `from` and `to`.
  */
  addMark(e, t, r) {
    return id(this, e, t, r), this;
  }
  /**
  Remove marks from inline nodes between `from` and `to`. When
  `mark` is a single mark, remove precisely that mark. When it is
  a mark type, remove all marks of that type. When it is null,
  remove all marks of any type.
  */
  removeMark(e, t, r) {
    return od(this, e, t, r), this;
  }
  /**
  Removes all marks and nodes from the content of the node at
  `pos` that don't match the given new parent node type. Accepts
  an optional starting [content match](https://prosemirror.net/docs/ref/#model.ContentMatch) as
  third argument.
  */
  clearIncompatible(e, t, r) {
    return yo(this, e, t, r), this;
  }
}
const Li = /* @__PURE__ */ Object.create(null);
class ut {
  /**
  Initialize a selection with the head and anchor and ranges. If no
  ranges are given, constructs a single range across `$anchor` and
  `$head`.
  */
  constructor(e, t, r) {
    this.$anchor = e, this.$head = t, this.ranges = r || [new Cd(e.min(t), e.max(t))];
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
  replace(e, t = ge.empty) {
    let r = t.content.lastChild, i = null;
    for (let l = 0; l < t.openEnd; l++)
      i = r, r = r.lastChild;
    let o = e.steps.length, s = this.ranges;
    for (let l = 0; l < s.length; l++) {
      let { $from: a, $to: u } = s[l], c = e.mapping.slice(o);
      e.replaceRange(c.map(a.pos), c.map(u.pos), l ? ge.empty : t), l == 0 && rs(e, o, (r ? r.isInline : i && i.isTextblock) ? -1 : 1);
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
      o ? e.deleteRange(u, c) : (e.replaceRangeWith(u, c, t), rs(e, r, t.isInline ? -1 : 1));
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
    let i = e.parent.inlineContent ? new Ht(e) : Vn(e.node(0), e.parent, e.pos, e.index(), t, r);
    if (i)
      return i;
    for (let o = e.depth - 1; o >= 0; o--) {
      let s = t < 0 ? Vn(e.node(0), e.node(o), e.before(o + 1), e.index(o), t, r) : Vn(e.node(0), e.node(o), e.after(o + 1), e.index(o) + 1, t, r);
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
    return this.findFrom(e, t) || this.findFrom(e, -t) || new rn(e.node(0));
  }
  /**
  Find the cursor or leaf node selection closest to the start of
  the given document. Will return an
  [`AllSelection`](https://prosemirror.net/docs/ref/#state.AllSelection) if no valid position
  exists.
  */
  static atStart(e) {
    return Vn(e, e, 0, 0, 1) || new rn(e);
  }
  /**
  Find the cursor or leaf node selection closest to the end of the
  given document.
  */
  static atEnd(e) {
    return Vn(e, e, e.content.size, e.childCount, -1) || new rn(e);
  }
  /**
  Deserialize the JSON representation of a selection. Must be
  implemented for custom classes (as a static class method).
  */
  static fromJSON(e, t) {
    if (!t || !t.type)
      throw new RangeError("Invalid input for Selection.fromJSON");
    let r = Li[t.type];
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
    if (e in Li)
      throw new RangeError("Duplicate use of selection JSON ID " + e);
    return Li[e] = t, t.prototype.jsonID = e, t;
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
    return Ht.between(this.$anchor, this.$head).getBookmark();
  }
}
ut.prototype.visible = !0;
class Cd {
  /**
  Create a range.
  */
  constructor(e, t) {
    this.$from = e, this.$to = t;
  }
}
let ts = !1;
function ns(n) {
  !ts && !n.parent.inlineContent && (ts = !0, console.warn("TextSelection endpoint not pointing into a node with inline content (" + n.parent.type.name + ")"));
}
class Ht extends ut {
  /**
  Construct a text selection between the given points.
  */
  constructor(e, t = e) {
    ns(e), ns(t), super(e, t);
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
      return ut.near(r);
    let i = e.resolve(t.map(this.anchor));
    return new Ht(i.parent.inlineContent ? i : r, r);
  }
  replace(e, t = ge.empty) {
    if (super.replace(e, t), t == ge.empty) {
      let r = this.$from.marksAcross(this.$to);
      r && e.ensureMarks(r);
    }
  }
  eq(e) {
    return e instanceof Ht && e.anchor == this.anchor && e.head == this.head;
  }
  getBookmark() {
    return new Ni(this.anchor, this.head);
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
    return new Ht(e.resolve(t.anchor), e.resolve(t.head));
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
      let o = ut.findFrom(t, r, !0) || ut.findFrom(t, -r, !0);
      if (o)
        t = o.$head;
      else
        return ut.near(t, r);
    }
    return e.parent.inlineContent || (i == 0 ? e = t : (e = (ut.findFrom(e, -r, !0) || ut.findFrom(e, r, !0)).$anchor, e.pos < t.pos != i < 0 && (e = t))), new Ht(e, t);
  }
}
ut.jsonID("text", Ht);
class Ni {
  constructor(e, t) {
    this.anchor = e, this.head = t;
  }
  map(e) {
    return new Ni(e.map(this.anchor), e.map(this.head));
  }
  resolve(e) {
    return Ht.between(e.resolve(this.anchor), e.resolve(this.head));
  }
}
class st extends ut {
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
    return r ? ut.near(o) : new st(o);
  }
  content() {
    return new ge(V.from(this.node), 0, 0);
  }
  eq(e) {
    return e instanceof st && e.anchor == this.anchor;
  }
  toJSON() {
    return { type: "node", anchor: this.anchor };
  }
  getBookmark() {
    return new bo(this.anchor);
  }
  /**
  @internal
  */
  static fromJSON(e, t) {
    if (typeof t.anchor != "number")
      throw new RangeError("Invalid input for NodeSelection.fromJSON");
    return new st(e.resolve(t.anchor));
  }
  /**
  Create a node selection from non-resolved positions.
  */
  static create(e, t) {
    return new st(e.resolve(t));
  }
  /**
  Determines whether the given node may be selected as a node
  selection.
  */
  static isSelectable(e) {
    return !e.isText && e.type.spec.selectable !== !1;
  }
}
st.prototype.visible = !1;
ut.jsonID("node", st);
class bo {
  constructor(e) {
    this.anchor = e;
  }
  map(e) {
    let { deleted: t, pos: r } = e.mapResult(this.anchor);
    return t ? new Ni(r, r) : new bo(r);
  }
  resolve(e) {
    let t = e.resolve(this.anchor), r = t.nodeAfter;
    return r && st.isSelectable(r) ? new st(t) : ut.near(t);
  }
}
class rn extends ut {
  /**
  Create an all-selection over the given document.
  */
  constructor(e) {
    super(e.resolve(0), e.resolve(e.content.size));
  }
  replace(e, t = ge.empty) {
    if (t == ge.empty) {
      e.delete(0, e.doc.content.size);
      let r = ut.atStart(e.doc);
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
    return new rn(e);
  }
  map(e) {
    return new rn(e);
  }
  eq(e) {
    return e instanceof rn;
  }
  getBookmark() {
    return Td;
  }
}
ut.jsonID("all", rn);
const Td = {
  map() {
    return this;
  },
  resolve(n) {
    return new rn(n);
  }
};
function Vn(n, e, t, r, i, o = !1) {
  if (e.inlineContent)
    return Ht.create(n, t);
  for (let s = r - (i > 0 ? 0 : 1); i > 0 ? s < e.childCount : s >= 0; s += i) {
    let l = e.child(s);
    if (l.isAtom) {
      if (!o && st.isSelectable(l))
        return st.create(n, t - (i < 0 ? l.nodeSize : 0));
    } else {
      let a = Vn(n, l, t + i, i < 0 ? l.childCount : 0, i, o);
      if (a)
        return a;
    }
    t += l.nodeSize * i;
  }
  return null;
}
function rs(n, e, t) {
  let r = n.steps.length - 1;
  if (r < e)
    return;
  let i = n.steps[r];
  if (!(i instanceof wt || i instanceof Ct))
    return;
  let o = n.mapping.maps[r], s;
  o.forEach((l, a, u, c) => {
    s == null && (s = c);
  }), n.setSelection(ut.near(n.doc.resolve(s), t));
}
function is(n, e) {
  return !e || !n ? n : n.bind(e);
}
class _r {
  constructor(e, t, r) {
    this.name = e, this.init = is(t.init, r), this.apply = is(t.apply, r);
  }
}
new _r("doc", {
  init(n) {
    return n.doc || n.schema.topNodeType.createAndFill();
  },
  apply(n) {
    return n.doc;
  }
}), new _r("selection", {
  init(n, e) {
    return n.selection || ut.atStart(e.doc);
  },
  apply(n) {
    return n.selection;
  }
}), new _r("storedMarks", {
  init(n) {
    return n.storedMarks || null;
  },
  apply(n, e, t, r) {
    return r.selection.$cursor ? n.storedMarks : null;
  }
}), new _r("scrollToSelection", {
  init() {
    return 0;
  },
  apply(n, e) {
    return n.scrolledIntoView ? e + 1 : e;
  }
});
const Bl = (n, e) => n.selection.empty ? !1 : (e && e(n.tr.deleteSelection().scrollIntoView()), !0);
function Hl(n, e) {
  let { $cursor: t } = n.selection;
  return !t || (e ? !e.endOfTextblock("backward", n) : t.parentOffset > 0) ? null : t;
}
const _l = (n, e, t) => {
  let r = Hl(n, t);
  if (!r)
    return !1;
  let i = xo(r);
  if (!i) {
    let s = r.blockRange(), l = s && cr(s);
    return l == null ? !1 : (e && e(n.tr.lift(s, l).scrollIntoView()), !0);
  }
  let o = i.nodeBefore;
  if (Gl(n, i, e, -1))
    return !0;
  if (r.parent.content.size == 0 && (ir(o, "end") || st.isSelectable(o)))
    for (let s = r.depth; ; s--) {
      let l = Si(n.doc, r.before(s), r.after(s), ge.empty);
      if (l && l.slice.size < l.to - l.from) {
        if (e) {
          let a = n.tr.step(l);
          a.setSelection(ir(o, "end") ? ut.findFrom(a.doc.resolve(a.mapping.map(i.pos, -1)), -1) : st.create(a.doc, i.pos - o.nodeSize)), e(a.scrollIntoView());
        }
        return !0;
      }
      if (s == 1 || r.node(s - 1).childCount > 1)
        break;
    }
  return o.isAtom && i.depth == r.depth - 1 ? (e && e(n.tr.delete(i.pos - o.nodeSize, i.pos).scrollIntoView()), !0) : !1;
}, Ed = (n, e, t) => {
  let r = Hl(n, t);
  if (!r)
    return !1;
  let i = xo(r);
  return i ? jl(n, i, e) : !1;
}, Md = (n, e, t) => {
  let r = ql(n, t);
  if (!r)
    return !1;
  let i = vo(r);
  return i ? jl(n, i, e) : !1;
};
function jl(n, e, t) {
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
  let u = Si(n.doc, o, a, ge.empty);
  if (!u || u.from != o || u instanceof wt && u.slice.size >= a - o)
    return !1;
  if (t) {
    let c = n.tr.step(u);
    c.setSelection(Ht.create(c.doc, o)), t(c.scrollIntoView());
  }
  return !0;
}
function ir(n, e, t = !1) {
  for (let r = n; r; r = e == "start" ? r.firstChild : r.lastChild) {
    if (r.isTextblock)
      return !0;
    if (t && r.childCount != 1)
      return !1;
  }
  return !1;
}
const Wl = (n, e, t) => {
  let { $head: r, empty: i } = n.selection, o = r;
  if (!i)
    return !1;
  if (r.parent.isTextblock) {
    if (t ? !t.endOfTextblock("backward", n) : r.parentOffset > 0)
      return !1;
    o = xo(r);
  }
  let s = o && o.nodeBefore;
  return !s || !st.isSelectable(s) ? !1 : (e && e(n.tr.setSelection(st.create(n.doc, o.pos - s.nodeSize)).scrollIntoView()), !0);
};
function xo(n) {
  if (!n.parent.type.spec.isolating)
    for (let e = n.depth - 1; e >= 0; e--) {
      if (n.index(e) > 0)
        return n.doc.resolve(n.before(e + 1));
      if (n.node(e).type.spec.isolating)
        break;
    }
  return null;
}
function ql(n, e) {
  let { $cursor: t } = n.selection;
  return !t || (e ? !e.endOfTextblock("forward", n) : t.parentOffset < t.parent.content.size) ? null : t;
}
const Kl = (n, e, t) => {
  let r = ql(n, t);
  if (!r)
    return !1;
  let i = vo(r);
  if (!i)
    return !1;
  let o = i.nodeAfter;
  if (Gl(n, i, e, 1))
    return !0;
  if (r.parent.content.size == 0 && (ir(o, "start") || st.isSelectable(o))) {
    let s = Si(n.doc, r.before(), r.after(), ge.empty);
    if (s && s.slice.size < s.to - s.from) {
      if (e) {
        let l = n.tr.step(s);
        l.setSelection(ir(o, "start") ? ut.findFrom(l.doc.resolve(l.mapping.map(i.pos)), 1) : st.create(l.doc, l.mapping.map(i.pos))), e(l.scrollIntoView());
      }
      return !0;
    }
  }
  return o.isAtom && i.depth == r.depth - 1 ? (e && e(n.tr.delete(i.pos, i.pos + o.nodeSize).scrollIntoView()), !0) : !1;
}, Vl = (n, e, t) => {
  let { $head: r, empty: i } = n.selection, o = r;
  if (!i)
    return !1;
  if (r.parent.isTextblock) {
    if (t ? !t.endOfTextblock("forward", n) : r.parentOffset < r.parent.content.size)
      return !1;
    o = vo(r);
  }
  let s = o && o.nodeAfter;
  return !s || !st.isSelectable(s) ? !1 : (e && e(n.tr.setSelection(st.create(n.doc, o.pos)).scrollIntoView()), !0);
};
function vo(n) {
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
const Ad = (n, e) => {
  let t = n.selection, r = t instanceof st, i;
  if (r) {
    if (t.node.isTextblock || !Bn(n.doc, t.from))
      return !1;
    i = t.from;
  } else if (i = ki(n.doc, t.from, -1), i == null)
    return !1;
  if (e) {
    let o = n.tr.join(i);
    r && o.setSelection(st.create(o.doc, i - n.doc.resolve(i).nodeBefore.nodeSize)), e(o.scrollIntoView());
  }
  return !0;
}, Rd = (n, e) => {
  let t = n.selection, r;
  if (t instanceof st) {
    if (t.node.isTextblock || !Bn(n.doc, t.to))
      return !1;
    r = t.to;
  } else if (r = ki(n.doc, t.to, 1), r == null)
    return !1;
  return e && e(n.tr.join(r).scrollIntoView()), !0;
}, Id = (n, e) => {
  let { $from: t, $to: r } = n.selection, i = t.blockRange(r), o = i && cr(i);
  return o == null ? !1 : (e && e(n.tr.lift(i, o).scrollIntoView()), !0);
}, Jl = (n, e) => {
  let { $head: t, $anchor: r } = n.selection;
  return !t.parent.type.spec.code || !t.sameParent(r) ? !1 : (e && e(n.tr.insertText(`
`).scrollIntoView()), !0);
};
function wo(n) {
  for (let e = 0; e < n.edgeCount; e++) {
    let { type: t } = n.edge(e);
    if (t.isTextblock && !t.hasRequiredAttrs())
      return t;
  }
  return null;
}
const Dd = (n, e) => {
  let { $head: t, $anchor: r } = n.selection;
  if (!t.parent.type.spec.code || !t.sameParent(r))
    return !1;
  let i = t.node(-1), o = t.indexAfter(-1), s = wo(i.contentMatchAt(o));
  if (!s || !i.canReplaceWith(o, o, s))
    return !1;
  if (e) {
    let l = t.after(), a = n.tr.replaceWith(l, l, s.createAndFill());
    a.setSelection(ut.near(a.doc.resolve(l), 1)), e(a.scrollIntoView());
  }
  return !0;
}, Yl = (n, e) => {
  let t = n.selection, { $from: r, $to: i } = t;
  if (t instanceof rn || r.parent.inlineContent || i.parent.inlineContent)
    return !1;
  let o = wo(i.parent.contentMatchAt(i.indexAfter()));
  if (!o || !o.isTextblock)
    return !1;
  if (e) {
    let s = (!r.parentOffset && i.index() < i.parent.childCount ? r : i).pos, l = n.tr.insert(s, o.createAndFill());
    l.setSelection(Ht.create(l.doc, s + 1)), e(l.scrollIntoView());
  }
  return !0;
}, Ul = (n, e) => {
  let { $cursor: t } = n.selection;
  if (!t || t.parent.content.size)
    return !1;
  if (t.depth > 1 && t.after() != t.end(-1)) {
    let o = t.before();
    if (pn(n.doc, o))
      return e && e(n.tr.split(o).scrollIntoView()), !0;
  }
  let r = t.blockRange(), i = r && cr(r);
  return i == null ? !1 : (e && e(n.tr.lift(r, i).scrollIntoView()), !0);
};
function $d(n) {
  return (e, t) => {
    if (e.selection instanceof st && e.selection.node.isBlock) {
      let { $from: h } = e.selection;
      return !h.parentOffset || !pn(e.doc, h.pos) ? !1 : (t && t(e.tr.split(h.pos).scrollIntoView()), !0);
    }
    if (!e.selection.$from.depth)
      return !1;
    let r = e.tr;
    !e.selection.empty && (e.selection instanceof Ht || e.selection instanceof rn) && r.deleteSelection();
    let { $from: i } = r.selection, o = r.steps.length, s = [], l, a, u = !1, c = !1;
    for (let h = i.depth; ; h--)
      if (i.node(h).isBlock) {
        u = i.end(h) == i.pos + (i.depth - h), c = i.start(h) == i.pos - (i.depth - h), a = wo(i.node(h - 1).contentMatchAt(i.indexAfter(h - 1))), s.unshift(u && a ? { type: a } : null), l = h;
        break;
      } else {
        if (h == 1)
          return !1;
        s.unshift(null);
      }
    let d = i.pos, f = pn(r.doc, d, s.length, s);
    if (f || (s[0] = a ? { type: a } : null, f = pn(r.doc, d, s.length, s)), !f)
      return !1;
    if (r.split(d, s.length, s), !u && c && i.node(l).type != a) {
      let h = r.mapping.slice(o), m = h.map(i.before(l)), y = r.doc.resolve(m);
      a && i.node(l - 1).canReplaceWith(y.index(), y.index() + 1, a) && r.setNodeMarkup(h.map(i.before(l)), a);
    }
    return t && t(r.scrollIntoView()), !0;
  };
}
const Ld = $d(), Pd = (n, e) => {
  let { $from: t, to: r } = n.selection, i, o = t.sharedDepth(r);
  return o == 0 ? !1 : (i = t.before(o), e && e(n.tr.setSelection(st.create(n.doc, i))), !0);
};
function Od(n, e, t) {
  let r = e.nodeBefore, i = e.nodeAfter, o = e.index();
  return !r || !i || !r.type.compatibleContent(i.type) ? !1 : !r.content.size && e.parent.canReplace(o - 1, o) ? (t && t(n.tr.delete(e.pos - r.nodeSize, e.pos).scrollIntoView()), !0) : !e.parent.canReplace(o, o + 1) || !(i.isTextblock || Bn(n.doc, e.pos)) ? !1 : (t && t(n.tr.join(e.pos).scrollIntoView()), !0);
}
function Gl(n, e, t, r) {
  let i = e.nodeBefore, o = e.nodeAfter, s, l, a = i.type.spec.isolating || o.type.spec.isolating;
  if (!a && Od(n, e, t))
    return !0;
  let u = !a && e.parent.canReplace(e.index(), e.index() + 1);
  if (u && (s = (l = i.contentMatchAt(i.childCount)).findWrapping(o.type)) && l.matchType(s[0] || o.type).validEnd) {
    if (t) {
      let h = e.pos + o.nodeSize, m = V.empty;
      for (let x = s.length - 1; x >= 0; x--)
        m = V.from(s[x].create(null, m));
      m = V.from(i.copy(m));
      let y = n.tr.step(new Ct(e.pos - 1, h, e.pos, h, new ge(m, 1, 0), s.length, !0)), b = y.doc.resolve(h + 2 * s.length);
      b.nodeAfter && b.nodeAfter.type == i.type && Bn(y.doc, b.pos) && y.join(b.pos), t(y.scrollIntoView());
    }
    return !0;
  }
  let c = o.type.spec.isolating || r > 0 && a ? null : ut.findFrom(e, 1), d = c && c.$from.blockRange(c.$to), f = d && cr(d);
  if (f != null && f >= e.depth)
    return t && t(n.tr.lift(d, f).scrollIntoView()), !0;
  if (u && ir(o, "start", !0) && ir(i, "end")) {
    let h = i, m = [];
    for (; m.push(h), !h.isTextblock; )
      h = h.lastChild;
    let y = o, b = 1;
    for (; !y.isTextblock; y = y.firstChild)
      b++;
    if (h.canReplace(h.childCount, h.childCount, y.content)) {
      if (t) {
        let x = V.empty;
        for (let E = m.length - 1; E >= 0; E--)
          x = V.from(m[E].copy(x));
        let S = n.tr.step(new Ct(e.pos - m.length, e.pos + o.nodeSize, e.pos + b, e.pos + o.nodeSize - b, new ge(x, m.length, 0), 0, !0));
        t(S.scrollIntoView());
      }
      return !0;
    }
  }
  return !1;
}
function Xl(n) {
  return function(e, t) {
    let r = e.selection, i = n < 0 ? r.$from : r.$to, o = i.depth;
    for (; i.node(o).isInline; ) {
      if (!o)
        return !1;
      o--;
    }
    return i.node(o).isTextblock ? (t && t(e.tr.setSelection(Ht.create(e.doc, n < 0 ? i.start(o) : i.end(o)))), !0) : !1;
  };
}
const zd = Xl(-1), Fd = Xl(1);
function Bd(n, e = null) {
  return function(t, r) {
    let { $from: i, $to: o } = t.selection, s = i.blockRange(o), l = s && Il(s, n, e);
    return l ? (r && r(t.tr.wrap(s, l).scrollIntoView()), !0) : !1;
  };
}
function ss(n, e = null) {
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
function ko(...n) {
  return function(e, t, r) {
    for (let i = 0; i < n.length; i++)
      if (n[i](e, t, r))
        return !0;
    return !1;
  };
}
ko(Bl, _l, Wl);
ko(Bl, Kl, Vl);
ko(Jl, Yl, Ul, Ld);
typeof navigator < "u" ? /Mac|iP(hone|[oa]d)/.test(navigator.platform) : typeof os < "u" && os.platform && os.platform() == "darwin";
function Hd(n, e = null) {
  return function(t, r) {
    let { $from: i, $to: o } = t.selection, s = i.blockRange(o);
    if (!s)
      return !1;
    let l = r ? t.tr : null;
    return _d(l, s, n, e) ? (r && r(l.scrollIntoView()), !0) : !1;
  };
}
function _d(n, e, t, r = null) {
  let i = !1, o = e, s = e.$from.doc;
  if (e.depth >= 2 && e.$from.node(e.depth - 1).type.compatibleContent(t) && e.startIndex == 0) {
    if (e.$from.index(e.depth - 1) == 0)
      return !1;
    let a = s.resolve(e.start - 2);
    o = new oi(a, a, e.depth), e.endIndex < e.parent.childCount && (e = new oi(e.$from, s.resolve(e.$to.end(e.depth)), e.depth)), i = !0;
  }
  let l = Il(o, t, r, e);
  return l ? (n && jd(n, e, l, i, t), !0) : !1;
}
function jd(n, e, t, r, i) {
  let o = V.empty;
  for (let c = t.length - 1; c >= 0; c--)
    o = V.from(t[c].type.create(t[c].attrs, o));
  n.step(new Ct(e.start - (r ? 2 : 0), e.end, e.start, e.end, new ge(o, 0, 0), t.length, !0));
  let s = 0;
  for (let c = 0; c < t.length; c++)
    t[c].type == i && (s = c + 1);
  let l = t.length - s, a = e.start + t.length - (r ? 2 : 0), u = e.parent;
  for (let c = e.startIndex, d = e.endIndex, f = !0; c < d; c++, f = !1)
    !f && pn(n.doc, a, l) && (n.split(a, l), a += 2 * l), a += u.child(c).nodeSize;
  return n;
}
function Wd(n) {
  return function(e, t) {
    let { $from: r, $to: i } = e.selection, o = r.blockRange(i, (s) => s.childCount > 0 && s.firstChild.type == n);
    return o ? t ? r.node(o.depth - 1).type == n ? qd(e, t, n, o) : Kd(e, t, o) : !0 : !1;
  };
}
function qd(n, e, t, r) {
  let i = n.tr, o = r.end, s = r.$to.end(r.depth);
  o < s && (i.step(new Ct(o - 1, s, o, s, new ge(V.from(t.create(null, r.parent.copy())), 1, 0), 1, !0)), r = new oi(i.doc.resolve(r.$from.pos), i.doc.resolve(s), r.depth));
  const l = cr(r);
  if (l == null)
    return !1;
  i.lift(r, l);
  let a = i.doc.resolve(i.mapping.map(o, -1) - 1);
  return Bn(i.doc, a.pos) && a.nodeBefore.type == a.nodeAfter.type && i.join(a.pos), e(i.scrollIntoView()), !0;
}
function Kd(n, e, t) {
  let r = n.tr, i = t.parent;
  for (let h = t.end, m = t.endIndex - 1, y = t.startIndex; m > y; m--)
    h -= i.child(m).nodeSize, r.delete(h - 1, h + 1);
  let o = r.doc.resolve(t.start), s = o.nodeAfter;
  if (r.mapping.map(t.end) != t.start + o.nodeAfter.nodeSize)
    return !1;
  let l = t.startIndex == 0, a = t.endIndex == i.childCount, u = o.node(-1), c = o.index(-1);
  if (!u.canReplace(c + (l ? 0 : 1), c + 1, s.content.append(a ? V.empty : V.from(i))))
    return !1;
  let d = o.pos, f = d + s.nodeSize;
  return r.step(new Ct(d - (l ? 1 : 0), f + (a ? 1 : 0), d + 1, f - 1, new ge((l ? V.empty : V.from(i.copy(V.empty))).append(a ? V.empty : V.from(i.copy(V.empty))), l ? 0 : 1, a ? 0 : 1), l ? 0 : 1)), e(r.scrollIntoView()), !0;
}
function Vd(n) {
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
      let u = a.lastChild && a.lastChild.type == l.type, c = V.from(u ? n.create() : null), d = new ge(V.from(n.create(null, V.from(l.type.create(null, c)))), u ? 3 : 1, 0), f = o.start, h = o.end;
      t(e.tr.step(new Ct(f - (u ? 3 : 1), h, f, h, d, 1, !0)).scrollIntoView());
    }
    return !0;
  };
}
function Ql(n) {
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
var Jd = class Zl {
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
        const b = this.buildProps(u, t), x = h(...y)(b);
        return l.push(x), d;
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
    const e = Zl.createFakeChain();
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
      state: Ql({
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
const Yd = () => ({ editor: n, view: e }) => (requestAnimationFrame(() => {
  if (!n.isDestroyed) {
    var t;
    e.dom.blur(), (t = window) === null || t === void 0 || (t = t.getSelection()) === null || t === void 0 || t.removeAllRanges();
  }
}), !0), Ud = (n = !0) => ({ commands: e }) => e.setContent("", { emitUpdate: n }), Gd = () => ({ state: n, tr: e, dispatch: t }) => {
  const { selection: r } = e, { ranges: i } = r;
  return t && i.forEach(({ $from: o, $to: s }) => {
    n.doc.nodesBetween(o.pos, s.pos, (l, a) => {
      if (l.type.isText) return;
      const { doc: u, mapping: c } = e, d = u.resolve(c.map(a)), f = u.resolve(c.map(a + l.nodeSize)), h = d.blockRange(f);
      if (!h) return;
      const m = cr(h);
      if (l.type.isTextblock) {
        const { defaultType: y } = d.parent.contentMatchAt(d.index());
        e.setNodeMarkup(h.start, y);
      }
      (m || m === 0) && e.lift(h, m);
    });
  }), !0;
}, Xd = (n) => (e) => n(e), Qd = () => ({ state: n, dispatch: e }) => Yl(n, e), Zd = (n, e) => ({ editor: t, tr: r }) => {
  const { state: i } = t, o = i.doc.slice(n.from, n.to);
  r.deleteRange(n.from, n.to);
  const s = r.mapping.map(e);
  return r.insert(s, o.content), r.setSelection(new Gt(r.doc.resolve(Math.max(s - 1, 0)))), !0;
}, ef = () => ({ tr: n, dispatch: e }) => {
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
const tf = (n) => ({ tr: e, state: t, dispatch: r }) => {
  const i = Dt(n, t.schema), o = e.selection.$anchor;
  for (let s = o.depth; s > 0; s -= 1) if (o.node(s).type === i) {
    if (r) {
      const l = o.before(s), a = o.after(s);
      e.delete(l, a).scrollIntoView();
    }
    return !0;
  }
  return !1;
}, nf = (n) => ({ tr: e, dispatch: t }) => {
  const { from: r, to: i } = n;
  return t && e.delete(r, i), !0;
}, rf = (n) => n.content ? /^text(\*|\+)/.test(n.content) : !1, ls = (n, e, t) => {
  if (!n.parent.isInline || t === "left" && n.pos > n.start() || t === "right" && n.pos < n.end()) return n.pos;
  const r = e.nodes[n.parent.type.name].spec;
  return rf(r) ? t === "left" ? n.start() - 1 : n.end() + 1 : n.pos;
}, of = (n, e, t) => ({
  from: ls(n, t, "left"),
  to: ls(e, t, "right")
}), sf = () => ({ state: n, dispatch: e }) => {
  if (n.selection.empty) return !1;
  if (e) {
    const t = n.tr, { ranges: r } = n.selection, i = t.steps.length;
    r.forEach((o) => {
      const s = t.mapping.slice(i), l = t.doc.resolve(s.map(o.$from.pos)), a = t.doc.resolve(s.map(o.$to.pos)), { from: u, to: c } = of(l, a, n.schema);
      t.deleteRange(u, c);
    }), t.selection.empty || t.setSelection(Gt.near(t.doc.resolve(t.selection.from))), t.scrollIntoView(), e(t);
  }
  return !0;
}, lf = () => ({ commands: n }) => n.keyboardShortcut("Enter"), af = () => ({ state: n, dispatch: e }) => Dd(n, e);
function cf(n) {
  return Object.prototype.toString.call(n) === "[object RegExp]";
}
function ci(n, e, t = { strict: !0 }) {
  const r = Object.keys(e);
  return r.length ? r.every((i) => t.strict ? e[i] === n[i] : cf(e[i]) ? e[i].test(n[i]) : e[i] === n[i]) : !0;
}
function ea(n, e, t = {}) {
  return n.find((r) => r.type === e && ci(Object.fromEntries(Object.keys(t).map((i) => [i, r.attrs[i]])), t));
}
function as(n, e, t = {}) {
  return !!ea(n, e, t);
}
function ta(n, e, t) {
  if (!n || !e) return;
  let r = n.parent.childAfter(n.parentOffset);
  if ((!r.node || !r.node.marks.some((a) => a.type === e)) && (r = n.parent.childBefore(n.parentOffset)), !r.node || !r.node.marks.some((a) => a.type === e)) return;
  if (!t) {
    const a = r.node.marks.find((u) => u.type === e);
    a && (t = a.attrs);
  }
  if (!ea([...r.node.marks], e, t)) return;
  let i = r.index, o = n.start() + r.offset, s = i + 1, l = o + r.node.nodeSize;
  for (; i > 0 && as([...n.parent.child(i - 1).marks], e, t); )
    i -= 1, o -= n.parent.child(i).nodeSize;
  for (; s < n.parent.childCount && as([...n.parent.child(s).marks], e, t); )
    l += n.parent.child(s).nodeSize, s += 1;
  return {
    from: o,
    to: l
  };
}
function Mn(n, e) {
  if (typeof n == "string") {
    if (!e.marks[n]) throw Error(`There is no mark type named '${n}'. Maybe you forgot to add the extension?`);
    return e.marks[n];
  }
  return n;
}
const uf = (n, e) => ({ tr: t, state: r, dispatch: i }) => {
  const o = Mn(n, r.schema), { doc: s, selection: l } = t, { $from: a, from: u, to: c } = l;
  if (i) {
    const d = ta(a, o, e);
    if (d && d.from <= u && d.to >= c) {
      const f = Gt.create(s, d.from, d.to);
      t.setSelection(f);
    }
  }
  return !0;
}, df = (n) => (e) => {
  const t = typeof n == "function" ? n(e) : n;
  for (let r = 0; r < t.length; r += 1) if (t[r](e)) return !0;
  return !1;
};
function na(n) {
  return n instanceof Gt;
}
function Ln(n = 0, e = 0, t = 0) {
  return Math.min(Math.max(n, e), t);
}
function ff(n, e = null) {
  if (!e) return null;
  const t = Un.atStart(n), r = Un.atEnd(n);
  if (e === "start" || e === !0) return t;
  if (e === "end") return r;
  const i = t.from, o = r.to;
  return e === "all" ? Gt.create(n, Ln(0, i, o), Ln(n.content.size, i, o)) : Gt.create(n, Ln(e, i, o), Ln(e, i, o));
}
function cs() {
  return ["Android"].includes(navigator.platform) || /android/i.test(navigator.userAgent);
}
function ui() {
  return [
    "iPad Simulator",
    "iPhone Simulator",
    "iPod Simulator",
    "iPad",
    "iPhone",
    "iPod"
  ].includes(navigator.platform) || navigator.userAgent.includes("Mac") && "ontouchend" in document;
}
function hf() {
  return typeof navigator < "u" ? /^((?!chrome|android).)*safari/i.test(navigator.userAgent) : !1;
}
const pf = (n = null, e = {}) => ({ editor: t, view: r, tr: i, dispatch: o }) => {
  e = {
    scrollIntoView: !0,
    ...e
  };
  const s = () => {
    (ui() || cs()) && r.dom.focus(), hf() && !ui() && !cs() && r.dom.focus({ preventScroll: !0 }), requestAnimationFrame(() => {
      t.isDestroyed || (r.focus(), e != null && e.scrollIntoView && t.commands.scrollIntoView());
    });
  };
  try {
    if (r.hasFocus() && n === null || n === !1) return !0;
  } catch {
    return !1;
  }
  if (o && n === null && !na(t.state.selection))
    return s(), !0;
  const l = ff(i.doc, n) || t.state.selection, a = t.state.selection.eq(l);
  return o && (a || i.setSelection(l), a && i.storedMarks && i.setStoredMarks(i.storedMarks), s()), !0;
}, mf = (n, e) => (t) => n.every((r, i) => e(r, {
  ...t,
  index: i
})), gf = (n, e) => ({ tr: t, commands: r }) => r.insertContentAt({
  from: t.selection.from,
  to: t.selection.to
}, n, e), ra = (n) => {
  const e = n.childNodes;
  for (let t = e.length - 1; t >= 0; t -= 1) {
    const r = e[t];
    r.nodeType === 3 && r.nodeValue && /^(\n\s\s|\n)$/.test(r.nodeValue) ? n.removeChild(r) : r.nodeType === 1 && ra(r);
  }
  return n;
};
function jr(n) {
  if (typeof window > "u") throw new Error("[tiptap error]: there is no window object available, so this function cannot be used");
  const e = `<body>${n}</body>`, t = new window.DOMParser().parseFromString(e, "text/html").body;
  return ra(t);
}
function ia(n) {
  return typeof (n == null ? void 0 : n.nodesBetween) == "function";
}
function or(n, e, t) {
  if (ia(n)) return n;
  const r = typeof n == "object" && n !== null;
  t = {
    slice: !0,
    parseOptions: {},
    ...t
  };
  const i = typeof n == "string";
  if (r) try {
    if (Array.isArray(n) && n.length > 0) return V.fromArray(n.map((s) => e.nodeFromJSON(s)));
    const o = e.nodeFromJSON(n);
    return t.errorOnInvalidContent && o.check(), o;
  } catch (o) {
    if (t.errorOnInvalidContent) throw new Error("[tiptap error]: Invalid JSON content", { cause: o });
    return console.warn("[tiptap warn]: Invalid content.", "Passed value:", n, "Error:", o), or("", e, t);
  }
  if (i) {
    if (t.errorOnInvalidContent) {
      let s = !1, l = "";
      const a = new Gu({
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
      if (t.slice ? Qn.fromSchema(a).parseSlice(jr(n), t.parseOptions) : Qn.fromSchema(a).parse(jr(n), t.parseOptions), t.errorOnInvalidContent && s) throw new Error("[tiptap error]: Invalid HTML content", { cause: /* @__PURE__ */ new Error(`Invalid element found: ${l}`) });
    }
    const o = Qn.fromSchema(e);
    return t.slice ? o.parseSlice(jr(n), t.parseOptions).content : o.parse(jr(n), t.parseOptions);
  }
  return or("", e, t);
}
function oa(n) {
  return !("type" in n);
}
function sa(n, e, t) {
  const r = n.steps.length - 1;
  if (r < e) return;
  const i = n.steps[r];
  if (!(i instanceof wt || i instanceof Ct)) return;
  const o = n.mapping.maps[r];
  let s = 0;
  o.forEach((l, a, u, c) => {
    s === 0 && (s = c);
  }), n.setSelection(Un.near(n.doc.resolve(s), t));
}
const yf = (n, e, t) => ({ tr: r, dispatch: i, editor: o }) => {
  if (i) {
    t = {
      parseOptions: o.options.parseOptions,
      updateSelection: !0,
      applyInputRules: !1,
      applyPasteRules: !1,
      ...t
    };
    let l;
    const a = (b) => {
      o.emit("contentError", {
        editor: o,
        error: b,
        disableCollaboration: () => {
          "collaboration" in o.storage && typeof o.storage.collaboration == "object" && o.storage.collaboration && (o.storage.collaboration.isDisabled = !0);
        }
      });
    }, u = {
      preserveWhitespace: "full",
      ...t.parseOptions
    };
    if (!t.errorOnInvalidContent && !o.options.enableContentCheck && o.options.emitContentError) try {
      or(e, o.schema, {
        parseOptions: u,
        errorOnInvalidContent: !0
      });
    } catch (b) {
      a(b);
    }
    try {
      var s;
      l = or(e, o.schema, {
        parseOptions: u,
        errorOnInvalidContent: (s = t.errorOnInvalidContent) !== null && s !== void 0 ? s : o.options.enableContentCheck
      });
    } catch (b) {
      return a(b), !1;
    }
    let { from: c, to: d } = typeof n == "number" ? {
      from: n,
      to: n
    } : {
      from: n.from,
      to: n.to
    }, f = !0, h = !0;
    const m = oa(l) ? l.content : [l];
    if (m.forEach((b) => {
      b.check(), f = f ? b.isText && b.marks.length === 0 : !1, h = h ? b.isBlock : !1;
    }), c === d && h) {
      const { parent: b } = r.doc.resolve(c);
      b.isTextblock && !b.type.spec.code && !b.childCount && (c -= 1, d += 1);
    }
    let y;
    if (f)
      Array.isArray(e) ? y = e.map((b) => b.text || "").join("") : ia(e) ? y = m.map((b) => {
        var x;
        return (x = b.text) !== null && x !== void 0 ? x : "";
      }).join("") : typeof e == "object" && e && e.text ? y = e.text : y = e, r.insertText(y, c, d);
    else {
      y = V.from(m);
      const b = r.doc.resolve(c), x = b.node(), S = b.parentOffset === 0, E = x.isText || x.isTextblock, v = x.content.size > 0;
      S && E && v && h && (c = Math.max(0, c - 1)), r.replaceWith(c, d, m);
    }
    t.updateSelection && sa(r, r.steps.length - 1, -1), t.applyInputRules && r.setMeta("applyInputRules", {
      from: c,
      text: y
    }), t.applyPasteRules && r.setMeta("applyPasteRules", {
      from: c,
      text: y
    });
  }
  return !0;
};
function la(n) {
  for (let e = 0; e < n.edgeCount; e += 1) {
    const { type: t } = n.edge(e);
    if (t.isTextblock && !t.hasRequiredAttrs()) return t;
  }
  return null;
}
const bf = (n = {}) => ({ tr: e, dispatch: t, editor: r }) => {
  const { pos: i, attrs: o, content: s, updateSelection: l = !0 } = n;
  let a;
  typeof i == "number" ? a = e.doc.resolve(i) : i ? a = i : a = e.selection.$from;
  const u = la(a.parent.contentMatchAt(a.index()));
  if (!u) return !1;
  const c = Object.keys(u.spec.attrs || {}), d = o ? Object.fromEntries(Object.entries(o).filter(([h]) => c.includes(h))) : {};
  let f;
  if (s) {
    const h = or(s, r.schema);
    f = u.createAndFill(d, h);
  } else f = u.createAndFill(d);
  return f ? (t && (e.insert(a.pos, f), l && sa(e, e.steps.length - 1, -1)), !0) : !1;
}, xf = () => ({ state: n, dispatch: e }) => Ad(n, e), vf = () => ({ state: n, dispatch: e }) => Rd(n, e), wf = () => ({ state: n, dispatch: e }) => _l(n, e), kf = () => ({ state: n, dispatch: e }) => Kl(n, e), Sf = () => ({ state: n, dispatch: e, tr: t }) => {
  try {
    const r = ki(n.doc, n.selection.$from.pos, -1);
    return r == null ? !1 : (t.join(r, 2), e && e(t), !0);
  } catch {
    return !1;
  }
}, Nf = () => ({ state: n, dispatch: e, tr: t }) => {
  try {
    const r = ki(n.doc, n.selection.$from.pos, 1);
    return r == null ? !1 : (t.join(r, 2), e && e(t), !0);
  } catch {
    return !1;
  }
}, Cf = () => ({ state: n, dispatch: e }) => Ed(n, e), Tf = () => ({ state: n, dispatch: e }) => Md(n, e);
function aa() {
  return typeof navigator < "u" ? /Mac/.test(navigator.platform) : !1;
}
function Ef(n) {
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
      ui() || aa() ? s = !0 : i = !0;
    else throw new Error(`Unrecognized modifier name: ${a}`);
  }
  return r && (t = `Alt-${t}`), i && (t = `Ctrl-${t}`), s && (t = `Meta-${t}`), o && (t = `Shift-${t}`), t;
}
const Mf = (n) => ({ editor: e, view: t, tr: r, dispatch: i }) => {
  const o = Ef(n).split(/-(?!$)/), s = o.find((u) => ![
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
function So(n, e, t = {}) {
  const { from: r, to: i, empty: o } = n.selection, s = e ? Dt(e, n.schema) : null, l = [];
  n.doc.nodesBetween(r, i, (c, d) => {
    if (c.isText) return;
    const f = Math.max(r, d), h = Math.min(i, d + c.nodeSize);
    l.push({
      node: c,
      from: f,
      to: h
    });
  });
  const a = i - r, u = l.filter((c) => s ? s.name === c.node.type.name : !0).filter((c) => ci(c.node.attrs, t, { strict: !1 }));
  return o ? !!u.length : u.reduce((c, d) => c + d.to - d.from, 0) >= a;
}
const Af = (n, e = {}) => ({ state: t, dispatch: r }) => So(t, Dt(n, t.schema), e) ? Id(t, r) : !1, Rf = () => ({ state: n, dispatch: e }) => Ul(n, e), If = (n) => ({ state: e, dispatch: t }) => {
  const r = Dt(n, e.schema);
  return Wd(r)(e, t);
}, Df = () => ({ state: n, dispatch: e }) => Jl(n, e);
function ca(n, e) {
  return e.nodes[n] ? "node" : e.marks[n] ? "mark" : null;
}
function us(n, e) {
  const t = typeof e == "string" ? [e] : e;
  return Object.keys(n).reduce((r, i) => (t.includes(i) || (r[i] = n[i]), r), {});
}
const $f = (n, e) => ({ tr: t, state: r, dispatch: i }) => {
  let o = null, s = null;
  const l = ca(typeof n == "string" ? n : n.name, r.schema);
  if (!l) return !1;
  l === "node" && (o = Dt(n, r.schema)), l === "mark" && (s = Mn(n, r.schema));
  let a = !1;
  return t.selection.ranges.forEach((u) => {
    r.doc.nodesBetween(u.$from.pos, u.$to.pos, (c, d) => {
      o && o === c.type && (a = !0, i && t.setNodeMarkup(d, void 0, us(c.attrs, e))), s && c.marks.length && c.marks.forEach((f) => {
        s === f.type && (a = !0, i && t.addMark(d, d + c.nodeSize, s.create(us(f.attrs, e))));
      });
    });
  }), a;
}, Lf = () => ({ tr: n, dispatch: e }) => (e && n.scrollIntoView(), !0), Pf = () => ({ tr: n, dispatch: e }) => {
  if (e) {
    const t = new Ua(n.doc);
    n.setSelection(t);
  }
  return !0;
}, Of = () => ({ state: n, dispatch: e }) => Wl(n, e), zf = () => ({ state: n, dispatch: e }) => Vl(n, e), Ff = () => ({ state: n, dispatch: e }) => Pd(n, e), Bf = () => ({ state: n, dispatch: e }) => Fd(n, e), Hf = () => ({ state: n, dispatch: e }) => zd(n, e);
function _f(n, e, t = {}, r = {}) {
  return or(n, e, {
    slice: !1,
    parseOptions: t,
    errorOnInvalidContent: r.errorOnInvalidContent
  });
}
const jf = (n, { errorOnInvalidContent: e, emitUpdate: t = !0, parseOptions: r = {} } = {}) => ({ editor: i, tr: o, dispatch: s, commands: l }) => {
  const { doc: a } = o;
  if (r.preserveWhitespace !== "full") {
    const u = _f(n, i.schema, r, { errorOnInvalidContent: e ?? i.options.enableContentCheck });
    if (s) {
      const c = oa(u) ? u.content : [u];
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
function Wf(n, e) {
  const t = Mn(e, n.schema), { from: r, to: i, empty: o } = n.selection, s = [];
  o ? (n.storedMarks && s.push(...n.storedMarks), s.push(...n.selection.$head.marks())) : n.doc.nodesBetween(r, i, (a) => {
    s.push(...a.marks);
  });
  const l = s.find((a) => a.type.name === t.name);
  return l ? { ...l.attrs } : {};
}
function qf(n, e) {
  const t = new Nd(n);
  return e.forEach((r) => {
    r.steps.forEach((i) => {
      t.step(i);
    });
  }), t;
}
function Kf(n, e) {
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
function No(n) {
  return (e) => Kf(e.$from, n);
}
function Tr(n, e, t) {
  return n.config[e] === void 0 && n.parent ? Tr(n.parent, e, t) : typeof n.config[e] == "function" ? n.config[e].bind({
    ...t,
    parent: n.parent ? Tr(n.parent, e, t) : null
  }) : n.config[e];
}
function Vf(n) {
  return typeof n == "function";
}
function Gi(n, e = void 0, ...t) {
  return Vf(n) ? e ? n.bind(e)(...t) : n(...t) : n;
}
function ua(n) {
  return {
    baseExtensions: n.filter((e) => e.type === "extension"),
    nodeExtensions: n.filter((e) => e.type === "node"),
    markExtensions: n.filter((e) => e.type === "mark")
  };
}
function Jf(n, e, t) {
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
function Yf(n) {
  return Object.fromEntries(Object.entries(n.nodes).filter(([, e]) => e.spec.toText).map(([e, t]) => [e, t.spec.toText]));
}
function Uf(n, e = JSON.stringify) {
  const t = {};
  return n.filter((r) => {
    const i = e(r);
    return Object.prototype.hasOwnProperty.call(t, i) ? !1 : t[i] = !0;
  });
}
function Gf(n) {
  const e = Uf(n);
  return e.length === 1 ? e : e.filter((t, r) => !e.filter((i, o) => o !== r).some((i) => t.oldRange.from >= i.oldRange.from && t.oldRange.to <= i.oldRange.to && t.newRange.from >= i.newRange.from && t.newRange.to <= i.newRange.to));
}
function Xf(n) {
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
  }), Gf(r);
}
function Vr(n, e, t) {
  return Object.fromEntries(Object.entries(t).filter(([r]) => {
    const i = n.find((o) => o.type === e && o.name === r);
    return i ? i.attribute.keepOnSplit : !1;
  }));
}
function Qf(n, e, t = {}) {
  const { empty: r, ranges: i } = n.selection, o = e ? Mn(e, n.schema) : null;
  if (r) return !!(n.storedMarks || n.selection.$from.marks()).filter((c) => o ? o.name === c.type.name : !0).find((c) => ci(c.attrs, t, { strict: !1 }));
  let s = 0;
  const l = [];
  if (i.forEach(({ $from: c, $to: d }) => {
    const f = c.pos, h = d.pos;
    n.doc.nodesBetween(f, h, (m, y) => {
      if (o && m.inlineContent && !m.type.allowsMarkType(o)) return !1;
      if (!m.isText && !m.marks.length) return;
      const b = Math.max(f, y), x = Math.min(h, y + m.nodeSize), S = x - b;
      s += S, l.push(...m.marks.map((E) => ({
        mark: E,
        from: b,
        to: x
      })));
    });
  }), s === 0) return !1;
  const a = l.filter((c) => o ? o.name === c.mark.type.name : !0).filter((c) => ci(c.mark.attrs, t, { strict: !1 })).reduce((c, d) => c + d.to - d.from, 0), u = l.filter((c) => o ? c.mark.type !== o && c.mark.type.excludes(o) : !0).reduce((c, d) => c + d.to - d.from, 0);
  return (a > 0 ? a + u : a) >= s;
}
function Pi(n, e) {
  const { nodeExtensions: t } = ua(e), r = t.find((o) => o.name === n);
  if (!r) return !1;
  const i = Gi(Tr(r, "group", {
    name: r.name,
    options: r.options,
    storage: r.storage
  }));
  return typeof i != "string" ? !1 : i.split(" ").includes("list");
}
function da(n, { checkChildren: e = !0, ignoreWhitespace: t = !1 } = {}) {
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
      i !== !1 && (da(o, {
        ignoreWhitespace: t,
        checkChildren: e
      }) || (i = !1));
    }), i;
  }
  return !1;
}
function Zf(n, e, t) {
  const { selection: r } = e;
  let i = null;
  if (na(r) && (i = r.$cursor), i) {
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
const eh = (n, e = {}) => ({ tr: t, state: r, dispatch: i }) => {
  const { selection: o } = t, { empty: s, ranges: l } = o, a = Mn(n, r.schema);
  if (i)
    if (s) {
      const u = Wf(r, a);
      t.addStoredMark(a.create({
        ...u,
        ...e
      }));
    } else l.forEach((u) => {
      const c = u.$from.pos, d = u.$to.pos;
      r.doc.nodesBetween(c, d, (f, h) => {
        const m = Math.max(h, c), y = Math.min(h + f.nodeSize, d);
        f.marks.find((b) => b.type === a) ? f.marks.forEach((b) => {
          a === b.type && t.addMark(m, y, a.create({
            ...b.attrs,
            ...e
          }));
        }) : t.addMark(m, y, a.create(e));
      });
    });
  return Zf(r, t, a);
}, th = (n, e) => ({ tr: t }) => (t.setMeta(n, e), !0), nh = (n, e = {}) => ({ state: t, dispatch: r, chain: i }) => {
  const o = Dt(n, t.schema);
  let s;
  return t.selection.$anchor.sameParent(t.selection.$head) && (s = t.selection.$anchor.parent.attrs), o.isTextblock ? i().command(({ commands: l }) => ss(o, {
    ...s,
    ...e
  })(t) ? !0 : l.clearNodes()).command(({ state: l }) => ss(o, {
    ...s,
    ...e
  })(l, r)).run() : (console.warn('[tiptap warn]: Currently "setNode()" only supports text block nodes.'), !1);
}, rh = (n) => ({ tr: e, dispatch: t }) => {
  if (t) {
    const { doc: r } = e, i = Ln(n, 0, r.content.size), o = er.create(r, i);
    e.setSelection(o);
  }
  return !0;
}, ih = (n, e) => ({ tr: t, state: r, dispatch: i }) => {
  const { selection: o } = r;
  let s, l;
  return typeof e == "number" ? (s = e, l = e) : e && "from" in e && "to" in e ? (s = e.from, l = e.to) : (s = o.from, l = o.to), i && t.doc.nodesBetween(s, l, (a, u) => {
    a.isText || t.setNodeMarkup(u, void 0, {
      ...a.attrs,
      dir: n
    });
  }), !0;
}, oh = (n) => ({ tr: e, dispatch: t }) => {
  if (t) {
    const { doc: r } = e, { from: i, to: o } = typeof n == "number" ? {
      from: n,
      to: n
    } : n, s = Gt.atStart(r).from, l = Gt.atEnd(r).to, a = Ln(i, s, l), u = Ln(o, s, l), c = Gt.create(r, a, u);
    e.setSelection(c);
  }
  return !0;
}, sh = (n) => ({ state: e, dispatch: t }) => {
  const r = Dt(n, e.schema);
  return Vd(r)(e, t);
};
function ds(n, e) {
  const t = n.storedMarks || n.selection.$to.parentOffset && n.selection.$from.marks();
  if (t) {
    const r = t.filter((i) => e == null ? void 0 : e.includes(i.type.name));
    n.tr.ensureMarks(r);
  }
}
const lh = ({ keepMarks: n = !0 } = {}) => ({ tr: e, state: t, dispatch: r, editor: i }) => {
  const { selection: o, doc: s } = e, { $from: l, $to: a } = o, u = i.extensionManager.attributes, c = Vr(u, l.node().type.name, l.node().attrs);
  if (o instanceof er && o.node.isBlock)
    return !l.parentOffset || !pn(s, l.pos) ? !1 : (r && (n && ds(t, i.extensionManager.splittableMarks), e.split(l.pos).scrollIntoView()), !0);
  if (!l.parent.isBlock) return !1;
  const d = a.parentOffset === a.parent.content.size, f = l.depth === 0 ? void 0 : la(l.node(-1).contentMatchAt(l.indexAfter(-1)));
  let h = d && f ? [{
    type: f,
    attrs: c
  }] : void 0, m = pn(e.doc, e.mapping.map(l.pos), 1, h);
  if (!h && !m && pn(e.doc, e.mapping.map(l.pos), 1, f ? [{ type: f }] : void 0) && (m = !0, h = f ? [{
    type: f,
    attrs: c
  }] : void 0), r) {
    if (m && (o instanceof Gt && e.deleteSelection(), e.split(e.mapping.map(l.pos), 1, h), f && !d && !l.parentOffset && l.parent.type !== f)) {
      const y = e.mapping.map(l.before()), b = e.doc.resolve(y);
      l.node(-1).canReplaceWith(b.index(), b.index() + 1, f) && e.setNodeMarkup(e.mapping.map(l.before()), f);
    }
    n && ds(t, i.extensionManager.splittableMarks), e.scrollIntoView();
  }
  return m;
}, ah = (n, e = {}) => ({ tr: t, state: r, dispatch: i, editor: o }) => {
  const s = Dt(n, r.schema), { $from: l, $to: a } = r.selection, u = r.selection.node;
  if (u && u.isBlock || l.depth < 2 || !l.sameParent(a)) return !1;
  const c = l.node(-1);
  if (c.type !== s) return !1;
  const d = o.extensionManager.attributes;
  if (l.parent.content.size === 0 && l.node(-1).childCount === l.indexAfter(-1)) {
    if (l.depth === 2 || l.node(-3).type !== s || l.index(-2) !== l.node(-2).childCount - 1) return !1;
    if (i) {
      var f;
      let x = V.empty;
      const S = l.index(-1) ? 1 : l.index(-2) ? 2 : 3;
      for (let W = l.depth - S; W >= l.depth - 3; W -= 1) x = V.from(l.node(W).copy(x));
      const E = l.indexAfter(-1) < l.node(-2).childCount ? 1 : l.indexAfter(-2) < l.node(-3).childCount ? 2 : 3, v = {
        ...Vr(d, l.node().type.name, l.node().attrs),
        ...e
      }, T = ((f = s.contentMatch.defaultType) === null || f === void 0 ? void 0 : f.createAndFill(v)) || void 0;
      x = x.append(V.from(s.createAndFill(null, T) || void 0));
      const N = l.before(l.depth - (S - 1));
      t.replace(N, l.after(-E), new ge(x, 4 - S, 0));
      let O = -1;
      t.doc.nodesBetween(N, t.doc.content.size, (W, M) => {
        if (O > -1) return !1;
        W.isTextblock && W.content.size === 0 && (O = M + 1);
      }), O > -1 && t.setSelection(Gt.near(t.doc.resolve(O))), t.scrollIntoView();
    }
    return !0;
  }
  const h = a.pos === l.end() ? c.contentMatchAt(0).defaultType : null, m = {
    ...Vr(d, c.type.name, c.attrs),
    ...e
  }, y = {
    ...Vr(d, l.node().type.name, l.node().attrs),
    ...e
  };
  t.delete(l.pos, a.pos);
  const b = h ? [{
    type: s,
    attrs: m
  }, {
    type: h,
    attrs: y
  }] : [{
    type: s,
    attrs: m
  }];
  if (!pn(t.doc, l.pos, 2)) return !1;
  if (i) {
    const { selection: x, storedMarks: S } = r, { splittableMarks: E } = o.extensionManager, v = S || x.$to.parentOffset && x.$from.marks();
    if (t.split(l.pos, 2, b).scrollIntoView(), !v || !i) return !0;
    const T = v.filter((N) => E.includes(N.type.name));
    t.ensureMarks(T);
  }
  return !0;
};
function fs(n) {
  return !n || n === "1" ? null : n;
}
function fa(n, e) {
  return fs(n) === fs(e);
}
const Oi = (n, e) => {
  const t = No((o) => o.type === e)(n.selection);
  if (!t) return !0;
  const r = n.doc.resolve(Math.max(0, t.pos - 1)).before(t.depth);
  if (r === void 0) return !0;
  const i = n.doc.nodeAt(r);
  return !(t.node.type === (i == null ? void 0 : i.type) && Bn(n.doc, t.pos)) || !fa(t.node.attrs.type, i == null ? void 0 : i.attrs.type) || n.join(t.pos), !0;
}, zi = (n, e) => {
  const t = No((o) => o.type === e)(n.selection);
  if (!t) return !0;
  const r = n.doc.resolve(t.start).after(t.depth);
  if (r === void 0) return !0;
  const i = n.doc.nodeAt(r);
  return !(t.node.type === (i == null ? void 0 : i.type) && Bn(n.doc, r)) || !fa(t.node.attrs.type, i == null ? void 0 : i.attrs.type) || n.join(r), !0;
};
function ch(n) {
  const e = n.doc, t = e.firstChild;
  if (!t) return null;
  const r = e.resolve(1), i = e.resolve(t.nodeSize - 1);
  return Gt.between(r, i);
}
const uh = (n, e, t, r = {}) => ({ editor: i, tr: o, state: s, dispatch: l, chain: a, commands: u, can: c }) => {
  const { extensions: d, splittableMarks: f } = i.extensionManager, h = Dt(n, s.schema), m = Dt(e, s.schema), { selection: y, storedMarks: b } = s, { $from: x, $to: S } = y, E = x.blockRange(S), v = b || y.$to.parentOffset && y.$from.marks();
  if (!E) return !1;
  const T = No((Z) => Pi(Z.type.name, d))(y), N = y.from === 0 && y.to === s.doc.content.size, O = s.doc.content.content, W = O.length === 1 ? O[0] : null, M = N && W && Pi(W.type.name, d) ? {
    node: W,
    pos: 0
  } : null, q = T ?? M, F = !!T && E.depth >= 1 && E.depth - T.depth <= 1, K = !!M;
  if ((F || K) && q) {
    if (q.node.type === h)
      return N && K ? a().command(({ tr: Z, dispatch: te }) => {
        const pe = ch(Z);
        return pe ? (Z.setSelection(pe), te && te(Z), !0) : !1;
      }).liftListItem(m).run() : u.liftListItem(m);
    if (Pi(q.node.type.name, d) && h.validContent(q.node.content)) return a().command(() => (o.setNodeMarkup(q.pos, h), !0)).command(() => Oi(o, h)).command(() => zi(o, h)).run();
  }
  return !t || !v || !l ? a().command(() => c().wrapInList(h, r) ? !0 : u.clearNodes()).wrapInList(h, r).command(() => Oi(o, h)).command(() => zi(o, h)).run() : a().command(() => {
    const Z = c().wrapInList(h, r), te = v.filter((pe) => f.includes(pe.type.name));
    return o.ensureMarks(te), Z ? !0 : u.clearNodes();
  }).wrapInList(h, r).command(() => Oi(o, h)).command(() => zi(o, h)).run();
}, dh = (n, e = {}, t = {}) => ({ state: r, commands: i }) => {
  const { extendEmptyMarkRange: o = !1 } = t, s = Mn(n, r.schema);
  return Qf(r, s, e) ? i.unsetMark(s, { extendEmptyMarkRange: o }) : i.setMark(s, e);
}, fh = (n, e, t = {}) => ({ state: r, commands: i }) => {
  const o = Dt(n, r.schema), s = Dt(e, r.schema), l = So(r, o, t);
  let a;
  return r.selection.$anchor.sameParent(r.selection.$head) && (a = r.selection.$anchor.parent.attrs), l ? i.setNode(s, a) : i.setNode(o, {
    ...a,
    ...t
  });
}, hh = (n, e = {}) => ({ state: t, commands: r }) => {
  const i = Dt(n, t.schema);
  return So(t, i, e) ? r.lift(i) : r.wrapIn(i, e);
}, ph = () => ({ state: n, dispatch: e }) => {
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
}, mh = (n = {}) => ({ tr: e, dispatch: t, editor: r }) => {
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
}, gh = (n, e = {}) => ({ tr: t, state: r, dispatch: i }) => {
  const { extendEmptyMarkRange: o = !1 } = e, { selection: s } = t, l = Mn(n, r.schema), { $from: a, empty: u, ranges: c } = s;
  if (!i) return !0;
  if (u && o) {
    var d;
    let { from: f, to: h } = s;
    const m = ta(a, l, (d = a.marks().find((y) => y.type === l)) === null || d === void 0 ? void 0 : d.attrs);
    m && (f = m.from, h = m.to), t.removeMark(f, h, l);
  } else c.forEach((f) => {
    t.removeMark(f.$from.pos, f.$to.pos, l);
  });
  return t.removeStoredMark(l), !0;
}, yh = (n) => ({ tr: e, state: t, dispatch: r }) => {
  const { selection: i } = t;
  let o, s;
  return typeof n == "number" ? (o = n, s = n) : n && "from" in n && "to" in n ? (o = n.from, s = n.to) : (o = i.from, s = i.to), r && e.doc.nodesBetween(o, s, (l, a) => {
    if (l.isText) return;
    const u = { ...l.attrs };
    delete u.dir, e.setNodeMarkup(a, void 0, u);
  }), !0;
}, bh = (n, e = {}) => ({ tr: t, state: r, dispatch: i }) => {
  let o = null, s = null;
  const l = ca(typeof n == "string" ? n : n.name, r.schema);
  if (!l) return !1;
  l === "node" && (o = Dt(n, r.schema)), l === "mark" && (s = Mn(n, r.schema));
  let a = !1;
  return t.selection.ranges.forEach((u) => {
    const c = u.$from.pos, d = u.$to.pos;
    let f, h, m, y;
    t.selection.empty ? r.doc.nodesBetween(c, d, (b, x) => {
      o && o === b.type && (a = !0, m = Math.max(x, c), y = Math.min(x + b.nodeSize, d), f = x, h = b);
    }) : r.doc.nodesBetween(c, d, (b, x) => {
      x < c && o && o === b.type && (a = !0, m = Math.max(x, c), y = Math.min(x + b.nodeSize, d), f = x, h = b), x >= c && x <= d && (o && o === b.type && (a = !0, i && t.setNodeMarkup(x, void 0, {
        ...b.attrs,
        ...e
      })), s && b.marks.length && b.marks.forEach((S) => {
        if (s === S.type && (a = !0, i)) {
          const E = Math.max(x, c), v = Math.min(x + b.nodeSize, d);
          t.addMark(E, v, s.create({
            ...S.attrs,
            ...e
          }));
        }
      }));
    }), h && (f !== void 0 && i && t.setNodeMarkup(f, void 0, {
      ...h.attrs,
      ...e
    }), s && h.marks.length && h.marks.forEach((b) => {
      s === b.type && i && t.addMark(m, y, s.create({
        ...b.attrs,
        ...e
      }));
    }));
  }), a;
}, xh = new sn("__tiptap_decorations__"), vh = (n) => ({ tr: e, dispatch: t }) => (t && e.setMeta(xh, {
  type: "force",
  name: n
}), !0), wh = (n, e = {}) => ({ state: t, dispatch: r }) => {
  const i = Dt(n, t.schema);
  return Bd(i, e)(t, r);
}, kh = (n, e = {}) => ({ state: t, dispatch: r }) => {
  const i = Dt(n, t.schema);
  return Hd(i, e)(t, r);
};
var Sh = /* @__PURE__ */ $u({
  blur: () => Yd,
  clearContent: () => Ud,
  clearNodes: () => Gd,
  command: () => Xd,
  createParagraphNear: () => Qd,
  cut: () => Zd,
  deleteCurrentNode: () => ef,
  deleteNode: () => tf,
  deleteRange: () => nf,
  deleteSelection: () => sf,
  enter: () => lf,
  exitCode: () => af,
  extendMarkRange: () => uf,
  first: () => df,
  focus: () => pf,
  forEach: () => mf,
  insertContent: () => gf,
  insertContentAt: () => yf,
  insertDefaultBlock: () => bf,
  joinBackward: () => wf,
  joinDown: () => vf,
  joinForward: () => kf,
  joinItemBackward: () => Sf,
  joinItemForward: () => Nf,
  joinTextblockBackward: () => Cf,
  joinTextblockForward: () => Tf,
  joinUp: () => xf,
  keyboardShortcut: () => Mf,
  lift: () => Af,
  liftEmptyBlock: () => Rf,
  liftListItem: () => If,
  newlineInCode: () => Df,
  resetAttributes: () => $f,
  scrollIntoView: () => Lf,
  selectAll: () => Pf,
  selectNodeBackward: () => Of,
  selectNodeForward: () => zf,
  selectParentNode: () => Ff,
  selectTextblockEnd: () => Bf,
  selectTextblockStart: () => Hf,
  setContent: () => jf,
  setMark: () => eh,
  setMeta: () => th,
  setNode: () => nh,
  setNodeSelection: () => rh,
  setTextDirection: () => ih,
  setTextSelection: () => oh,
  sinkListItem: () => sh,
  splitBlock: () => lh,
  splitListItem: () => ah,
  toggleList: () => uh,
  toggleMark: () => dh,
  toggleNode: () => fh,
  toggleWrap: () => hh,
  undoInputRule: () => ph,
  unsetAllMarks: () => mh,
  unsetMark: () => gh,
  unsetTextDirection: () => yh,
  updateAttributes: () => bh,
  updateDecorations: () => vh,
  wrapIn: () => wh,
  wrapInList: () => kh
});
typeof process < "u" && process.env.NODE_ENV;
function Nh(n) {
  return Object.prototype.toString.call(n).slice(8, -1);
}
function Wr(n) {
  return Nh(n) !== "Object" ? !1 : n.constructor === Object && Object.getPrototypeOf(n) === Object.prototype;
}
function ha(n, e) {
  const t = { ...n };
  return Wr(n) && Wr(e) && Object.keys(e).forEach((r) => {
    Wr(e[r]) && Wr(n[r]) ? t[r] = ha(n[r], e[r]) : t[r] = e[r];
  }), t;
}
var pa = class {
  constructor(n = {}) {
    this.type = "extendable", this.parent = null, this.child = null, this.name = "", this.config = { name: this.name }, this.config = {
      ...this.config,
      ...n
    }, this.name = this.config.name;
  }
  get options() {
    return { ...Gi(Tr(this, "addOptions", { name: this.name })) };
  }
  get storage() {
    return { ...Gi(Tr(this, "addStorage", {
      name: this.name,
      options: this.options
    })) };
  }
  configure(n = {}) {
    const e = this.extend({
      ...this.config,
      addOptions: () => ha(this.options, n)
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
}, Ch = class ma extends pa {
  constructor(...e) {
    super(...e), this.type = "mark";
  }
  /**
  * Create a new Mark instance
  * @param config - Mark configuration object or a function that returns a configuration object
  */
  static create(e = {}) {
    const t = typeof e == "function" ? e() : e;
    return new ma(t);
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
}, Xt = class ga extends pa {
  constructor(...e) {
    super(...e), this.type = "extension";
  }
  /**
  * Create a new Extension instance
  * @param config - Extension configuration object or a function that returns a configuration object
  */
  static create(e = {}) {
    const t = typeof e == "function" ? e() : e;
    return new ga(t);
  }
  configure(e) {
    return super.configure(e);
  }
  extend(e) {
    const t = typeof e == "function" ? e() : e;
    return super.extend(t);
  }
};
Xt.create({
  name: "clipboardTextSerializer",
  addOptions() {
    return { blockSeparator: void 0 };
  },
  addProseMirrorPlugins() {
    return [new gn({
      key: new sn("clipboardTextSerializer"),
      props: { clipboardTextSerializer: () => {
        const { editor: n } = this, { state: e, schema: t } = n, { doc: r, selection: i } = e, o = Yf(t), { blockSeparator: s } = this.options, l = {
          ...s !== void 0 ? { blockSeparator: s } : {},
          textSerializers: o
        };
        return [...i.ranges].sort((a, u) => a.$from.pos - u.$from.pos).map(({ $from: a, $to: u }) => Jf(r, {
          from: a.pos,
          to: u.pos
        }, l)).join(s ?? `

`);
      } }
    })];
  }
});
Xt.create({
  name: "commands",
  addCommands() {
    return { ...Sh };
  }
});
Xt.create({
  name: "delete",
  onUpdate({ transaction: n, appendedTransactions: e }) {
    var t, r;
    const i = () => {
      var o, s, l;
      if ((o = (s = this.editor.options.coreExtensionOptions) === null || s === void 0 || (s = s.delete) === null || s === void 0 || (l = s.filterTransaction) === null || l === void 0 ? void 0 : l.call(s, n)) !== null && o !== void 0 ? o : n.getMeta("y-sync$")) return;
      const a = qf(n.before, [n, ...e]);
      Xf(a).forEach((c) => {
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
        if (c instanceof nn) {
          var f, h;
          const m = u.slice(d).map(c.from, -1), y = u.slice(d).map(c.to), b = u.invert().map(m, -1), x = u.invert().map(y), S = m > 0 ? (f = a.doc.nodeAt(m - 1)) === null || f === void 0 ? void 0 : f.marks.some((v) => v.eq(c.mark)) : !1, E = (h = a.doc.nodeAt(y)) === null || h === void 0 ? void 0 : h.marks.some((v) => v.eq(c.mark));
          this.editor.emit("delete", {
            type: "mark",
            mark: c.mark,
            from: c.from,
            to: c.to,
            deletedRange: {
              from: b,
              to: x
            },
            newRange: {
              from: m,
              to: y
            },
            partial: !!(E || S),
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
Xt.create({
  name: "drop",
  addProseMirrorPlugins() {
    return [new gn({
      key: new sn("tiptapDrop"),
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
Xt.create({
  name: "editable",
  addProseMirrorPlugins() {
    return [new gn({
      key: new sn("editable"),
      props: { editable: () => this.editor.options.editable }
    })];
  }
});
const Th = new sn("focusEvents");
Xt.create({
  name: "focusEvents",
  addProseMirrorPlugins() {
    const { editor: n } = this;
    return [new gn({
      key: Th,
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
Xt.create({
  name: "keymap",
  addKeyboardShortcuts() {
    const n = () => this.editor.commands.first(({ commands: s }) => [
      () => s.undoInputRule(),
      () => s.command(({ tr: l }) => {
        const { selection: a, doc: u } = l, { empty: c, $anchor: d } = a, { pos: f, parent: h } = d, m = d.parent.isTextblock && f > 0 ? l.doc.resolve(f - 1) : d, y = m.parent.type.spec.isolating, b = d.pos - d.parentOffset, x = y && m.parent.childCount === 1 ? b === d.pos : Un.atStart(u).from === f;
        return !c || !h.type.isTextblock || h.textContent.length || !x || x && d.parent.type.name === "paragraph" ? !1 : s.clearNodes();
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
    return ui() || aa() ? o : i;
  },
  addProseMirrorPlugins() {
    return [new gn({
      key: new sn("clearDocument"),
      appendTransaction: (n, e, t) => {
        if (n.some((h) => h.getMeta("composition"))) return;
        const r = n.some((h) => h.docChanged) && !e.doc.eq(t.doc), i = n.some((h) => h.getMeta("preventClearDocument"));
        if (!r || i) return;
        const { empty: o, from: s, to: l } = e.selection, a = Un.atStart(e.doc).from, u = Un.atEnd(e.doc).to;
        if (o || !(s === a && l === u) || !da(t.doc)) return;
        const c = t.tr, d = Ql({
          state: t,
          transaction: c
        }), { commands: f } = new Jd({
          editor: this.editor,
          state: d
        });
        if (f.clearNodes(), !!c.steps.length)
          return c;
      }
    })];
  }
});
Xt.create({
  name: "paste",
  addProseMirrorPlugins() {
    return [new gn({
      key: new sn("tiptapPaste"),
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
Xt.create({
  name: "tabindex",
  addOptions() {
    return { value: void 0 };
  },
  addProseMirrorPlugins() {
    return [new gn({
      key: new sn("tabindex"),
      props: { attributes: () => {
        var n;
        return !this.editor.isEditable && this.options.value === void 0 ? {} : { tabindex: (n = this.options.value) !== null && n !== void 0 ? n : "0" };
      } }
    })];
  }
});
Xt.create({
  name: "textDirection",
  addOptions() {
    return { direction: void 0 };
  },
  addGlobalAttributes() {
    if (!this.options.direction) return [];
    const { nodeExtensions: n } = ua(this.extensions);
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
    return [new gn({
      key: new sn("textDirection"),
      props: { attributes: () => {
        const n = this.options.direction;
        return n ? { dir: n } : {};
      } }
    })];
  }
});
const Eh = /* @__PURE__ */ new Set(["b", "strong", "i", "em", "u", "s", "strike", "br", "div", "p", "span", "a"]), Mh = /* @__PURE__ */ new Set([
  "font-family",
  "font-size",
  "font-weight",
  "font-style",
  "text-decoration",
  "text-align",
  "color"
]), Ah = /^(https?:\/\/|mailto:)/i;
function Rh(n) {
  if (!n) return "";
  const e = [];
  for (const t of n.split(";")) {
    const r = t.indexOf(":");
    if (r < 0) continue;
    const i = t.slice(0, r).trim().toLowerCase(), o = t.slice(r + 1).trim();
    Mh.has(i) && o && e.push(`${i}: ${o}`);
  }
  return e.join("; ");
}
function Xi(n) {
  if (n.nodeType === Node.TEXT_NODE) return n;
  if (n.nodeType !== Node.ELEMENT_NODE) return document.createTextNode("");
  const e = n, t = e.tagName.toLowerCase(), r = () => {
    const l = document.createDocumentFragment();
    for (const a of Array.from(e.childNodes)) l.appendChild(Xi(a));
    return l;
  };
  if (!Eh.has(t)) return r();
  if (t === "a") {
    const l = e.getAttribute("href") || "";
    if (!Ah.test(l)) return r();
  }
  const i = document.createElement(t), o = e.getAttribute("style"), s = Rh(o || "");
  if (s && i.setAttribute("style", s), t === "span") {
    const l = e.getAttribute("data-text-style");
    l && i.setAttribute("data-text-style", l);
  }
  if (t === "a") {
    i.setAttribute("href", e.getAttribute("href"));
    const l = e.getAttribute("target"), a = e.getAttribute("rel");
    l && i.setAttribute("target", l), a && i.setAttribute("rel", a);
  }
  for (const l of Array.from(e.childNodes)) i.appendChild(Xi(l));
  return i;
}
function ya(n) {
  return n.replace(/&nbsp;/g, " ").replace(/\u00A0/g, " ");
}
function Ih(n) {
  const e = ya(n);
  if (!e || !e.includes("<")) return e;
  const t = document.createElement("template");
  t.innerHTML = e;
  const r = document.createDocumentFragment();
  for (const s of Array.from(t.content.childNodes)) r.appendChild(Xi(s));
  const i = document.createElement("div");
  return i.appendChild(r), i.innerHTML.replace(/<strong(\s|>)/gi, "<b$1").replace(/<\/strong>/gi, "</b>").replace(/<em(\s|>)/gi, "<i$1").replace(/<\/em>/gi, "</i>").replace(/<p([^>]*)><\/p>/gi, "<p$1><br></p>");
}
function um(n) {
  const e = ya(n);
  if (!e || !e.includes("<")) return e;
  const t = document.createElement("template");
  return t.innerHTML = e, (t.content.textContent || "").replace(/\u00A0/g, " ").replace(/[ \t]+\n/g, `
`).replace(/\n{3,}/g, `

`).trim();
}
function dm(n) {
  return n.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
function Dh(n) {
  return n.replace(/<span data-type="token"[^>]*>\{\{([^{}]+)\}\}<\/span>/g, "{{$1}}");
}
function hs(n) {
  return n.replace(/\{\{([^{}]+)\}\}/g, (e, t) => `<span data-type="token" data-field="${t}">{{${t}}}</span>`);
}
const $h = { text: "#52525b" }, Lh = ({ node: n, selected: e, extension: t, editor: r, view: i, getPos: o }) => {
  var f;
  const s = n.attrs.field ?? "", l = t.options, a = ((f = l.resolve) == null ? void 0 : f.call(l, s)) ?? null, u = (a == null ? void 0 : a.color) ?? $h, c = (a == null ? void 0 : a.label) ?? `{{${s}}}`, d = a == null ? void 0 : a.nested;
  return /* @__PURE__ */ p(
    Va,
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
        var x;
        if (h.button !== 0 || !r.isEditable) return;
        h.preventDefault(), r.isFocused || r.commands.focus();
        const m = typeof o == "function" ? o() : null;
        if (m == null) return;
        const y = i.state.doc.resolve(m), b = y.nodeAfter;
        b && er.isSelectable(b) && i.dispatch(i.state.tr.setSelection(new er(y))), (x = l.onTokenClick) == null || x.call(l, s, h.currentTarget.getBoundingClientRect(), m);
      },
      children: d ? /* @__PURE__ */ p("span", { className: "rt-token-nested", children: c }) : c
    }
  );
}, Ph = sc.extend({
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
    return Ka(Lh);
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
    return ["span", qa({ "data-type": "token" }, e), `{{${n.attrs.field ?? ""}}}`];
  },
  renderText({ node: n }) {
    return `{{${n.attrs.field ?? ""}}}`;
  }
}), Oh = 240, zh = 280, Fh = ({ props: n, onApi: e }) => {
  const t = bi(), r = w(e);
  r.current = e, ce(() => {
    r.current(t);
  }, [t]);
  const i = w(null);
  ce(() => {
    var s;
    t.pointerDriven || mn((s = i.current) == null ? void 0 : s.querySelector(".ui-item-highlighted"));
  }, [t.highlightedIndex, t.pointerDriven]), ce(() => {
    n.items.length > 0 && t.highlightedIndex === -1 && t.setHighlighted(0, "keyboard");
  }, [n.items.length, t.highlightedIndex, t]);
  const o = yi();
  return /* @__PURE__ */ p(Rr.Provider, { value: t, children: /* @__PURE__ */ p(
    "div",
    {
      role: "listbox",
      "data-token-popup": !0,
      className: "ui-menu rounded-lg shadow-xl p-1 flex flex-col min-w-[220px] overflow-y-auto",
      style: { width: zh, maxHeight: Oh },
      onMouseDown: (s) => s.preventDefault(),
      children: /* @__PURE__ */ p("div", { ref: i, children: n.items.map((s) => /* @__PURE__ */ p(
        Bh,
        {
          item: s,
          d: o,
          command: () => n.command({ field: s.key })
        },
        s.key
      )) })
    }
  ) });
}, Bh = ({ item: n, d: e, command: t }) => {
  const { myIndex: r, highlighted: i, setPointer: o } = tl({
    label: () => n.label,
    activate: t
  }), s = Xe(), l = { padding: `${H(8, 12, s)}px ${H(12, 16, s)}px`, fontSize: H(12, 14, s) };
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
        /* @__PURE__ */ p("span", { className: `${e.icon} shrink-0 flex items-center`, children: /* @__PURE__ */ p("span", { className: "block w-2 h-2 rounded-full", style: { background: n.color.text } }) }),
        /* @__PURE__ */ p("span", { className: "flex-1 truncate", children: n.label }),
        n.group && /* @__PURE__ */ p("span", { className: "shrink-0 text-[9px] uppercase tracking-wider", style: { color: n.color.text }, children: n.group })
      ]
    }
  );
}, ps = () => {
  let n = null;
  const e = (r) => {
    n && (n.props = r, n.holder.style.display = r.items.length > 0 ? "" : "none", n.root.render(
      /* @__PURE__ */ p(Fh, { props: r, onApi: (i) => {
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
      const o = lc(i);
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
        if (l === "Enter" && on(r)) return !1;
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
}, Hh = Ch.create({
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
}), Jr = new sn("retainedSelectionHighlight"), _h = Xt.create({
  name: "retainedSelectionHighlight",
  addProseMirrorPlugins() {
    return [
      new gn({
        key: Jr,
        state: {
          init: () => ({ held: !1, decorations: Dr.empty }),
          apply(n, e) {
            const t = n.getMeta(Jr), r = t ? t.held : e.held;
            if (!r) return { held: !1, decorations: Dr.empty };
            const { from: i, to: o, empty: s } = n.selection;
            return {
              held: r,
              decorations: s ? Dr.empty : Dr.create(n.doc, [Ga.inline(i, o, { class: "rt-retained-selection" })])
            };
          }
        },
        props: {
          decorations(n) {
            var e;
            return (e = Jr.getState(n)) == null ? void 0 : e.decorations;
          }
        }
      })
    ];
  }
}), fm = {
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
function ba(n, e) {
  const t = n.state.doc.resolve(e).nodeBefore;
  return t && t.type.name === "token" ? t.attrs.field ?? "" : null;
}
function jh(n) {
  const e = n.state.selection.$from, t = e.nodeBefore;
  if (!(t != null && t.isText)) return null;
  const r = t.text || "", i = r.lastIndexOf(".");
  if (i < 0) return null;
  const o = e.pos - r.length + i, s = ba(n, o);
  return s == null ? null : { chipKey: s, dotPos: o };
}
const Wh = rt.forwardRef(({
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
  const m = jt(), y = (m == null ? void 0 : m.mode) ?? "dark", b = (m == null ? void 0 : m.accent) ?? "zinc", x = w(a);
  x.current = a;
  const S = w(u);
  S.current = u;
  const E = w(c);
  E.current = c;
  const v = w(d);
  v.current = d;
  const T = w(f);
  T.current = f;
  const N = w(null), O = w(null), W = w(e);
  W.current = e;
  const M = w(r);
  M.current = r;
  const q = w(l);
  q.current = l;
  const F = w(null), K = ($) => {
    var _;
    const L = $.getAttributes("textStyle"), ue = $.getAttributes("reportTextStyle"), { from: k, to: Y, empty: he } = $.state.selection;
    let Ce = !1, U = !1, Se = !1;
    if (!he) {
      const Re = /* @__PURE__ */ new Set(), de = /* @__PURE__ */ new Set(), $e = /* @__PURE__ */ new Set();
      $.state.doc.nodesBetween(k, Y, (Fe) => {
        if (!Fe.isText) return;
        const Oe = Fe.marks.find((Te) => Te.type.name === "textStyle");
        Re.add((Oe == null ? void 0 : Oe.attrs.fontFamily) || ""), de.add((Oe == null ? void 0 : Oe.attrs.fontSize) || "");
        const ve = Fe.marks.find((Te) => Te.type.name === "reportTextStyle");
        $e.add((ve == null ? void 0 : ve.attrs.styleId) || "");
      }), Ce = Re.size > 1, U = de.size > 1, Se = $e.size > 1;
    }
    const oe = {
      bold: $.isActive("bold"),
      italic: $.isActive("italic"),
      underline: $.isActive("underline"),
      strike: $.isActive("strike"),
      link: $.isActive("link"),
      color: L.color || "",
      fontFamily: L.fontFamily || "",
      fontSize: L.fontSize || "",
      textStyle: ue.styleId || "",
      hasSelection: !he,
      fontFamilyMixed: Ce,
      fontSizeMixed: U,
      textStyleMixed: Se
    }, X = F.current;
    X && X.bold === oe.bold && X.italic === oe.italic && X.underline === oe.underline && X.strike === oe.strike && X.link === oe.link && X.color === oe.color && X.fontFamily === oe.fontFamily && X.fontSize === oe.fontSize && X.textStyle === oe.textStyle && X.hasSelection === oe.hasSelection && X.fontFamilyMixed === oe.fontFamilyMixed && X.fontSizeMixed === oe.fontSizeMixed && X.textStyleMixed === oe.textStyleMixed || (F.current = oe, (_ = q.current) == null || _.call(q, oe));
  }, Z = ($) => {
    var he;
    const L = $.state.selection;
    let ue = null;
    L instanceof er && L.node.type.name === "token" ? (ue = { key: L.node.attrs.field ?? "", pos: L.from }, N.current = L.from) : N.current != null && (N.current = $.state.tr.mapping.map(N.current));
    const k = O.current, Y = k && ue && k.key === ue.key && k.pos === ue.pos;
    !k && !ue || Y || (O.current = ue, (he = T.current) == null || he.call(T, ue));
  }, te = ($) => {
    const L = Ih(Dh($));
    return /^(<p[^>]*>(?:<br\s*\/?>)?<\/p>)+$/.test(L) ? "" : L;
  }, pe = rt.useMemo(() => {
    const $ = {
      char: "@",
      // Any prefix — `@` fires mid-word too (emails aren't a concern in the
      // film-schedule text blocks); a space-only prefix made the popup feel
      // dead when typing after a letter.
      allowedPrefixes: null,
      items: ({ query: k }) => {
        var Y;
        return ((Y = S.current) == null ? void 0 : Y.call(S, k)) ?? [];
      },
      command: ({ editor: k, range: Y, props: he }) => {
        k.chain().focus().insertContentAt(Y, { type: "token", attrs: { field: he.field } }).run();
      },
      render: ps
    }, L = Ph.configure({
      resolve: x.current ?? null,
      suggestion: $,
      onTokenClick: (k, Y, he) => {
        var Ce;
        N.current = he, (Ce = v.current) == null || Ce.call(v, k, Y, he);
      }
    }), ue = Xt.create({
      name: "tokenAttributeSuggestion",
      addProseMirrorPlugins() {
        return [
          oc({
            pluginKey: new sn("tokenAttributeSuggestion"),
            editor: this.editor,
            char: ".",
            // The gate is `shouldShow` (a chip must sit immediately before the
            // dot), not the prefix rule — the prefix here is an atom, not text.
            allowedPrefixes: null,
            decorationClass: "suggestion-attr",
            shouldShow: ({ editor: k, range: Y }) => ba(k, Y.from) != null,
            items: ({ editor: k, query: Y }) => {
              var Ce;
              const he = jh(k);
              return he ? ((Ce = E.current) == null ? void 0 : Ce.call(E, he.chipKey, Y)) ?? [] : [];
            },
            command: ({ editor: k, range: Y, props: he }) => {
              k.chain().focus().insertContentAt(Y, { type: "token", attrs: { field: he.field } }).run();
            },
            render: ps
          })
        ];
      }
    });
    return [L, ue];
  }, []), fe = rt.useMemo(() => {
    if (!(!o && !s))
      return {
        role: "textbox",
        "aria-multiline": "true",
        ...s ? { "aria-labelledby": s } : { "aria-label": o ?? "" }
      };
  }, [o, s]), ae = rt.useMemo(
    () => fe ? { attributes: fe } : void 0,
    [fe]
  ), R = Ja({
    immediatelyRender: !1,
    /* TipTap owns the editable node; `editorProps.attributes` is its supported
       hook for ARIA. An unnamed rich-text region is announced as a bare
       "textbox" — consumers pass the block's name ("Notes", "Call sheet
       prose"). */
    ...ae ? { editorProps: ae } : {},
    extensions: [
      Xa,
      Qa.configure({ placeholder: t }),
      Za,
      ec,
      tc,
      Hh,
      _h,
      nc,
      ic,
      // Links: typed/pasted URLs auto-link; anchors open in a new tab and are
      // inert while editing (openOnClick false). Stored HTML keeps the <a>
      // (sanitizer whitelists it) so print/PDF anchors stay clickable.
      rc.configure({
        openOnClick: !1,
        autolink: !0,
        linkOnPaste: !0,
        HTMLAttributes: { target: "_blank", rel: "noreferrer" }
      }),
      ...pe
    ],
    content: hs(n || ""),
    editable: !r,
    onUpdate: ({ editor: $ }) => {
      W.current(te($.getHTML()));
    },
    // Every transaction — including storedMarks-only toggles with a collapsed
    // caret, which never reach `update` (doc unchanged) yet DO change what
    // the next keystroke applies. reportState skips unchanged values.
    onTransaction: ({ editor: $ }) => {
      K($), Z($);
    }
  });
  return ce(() => {
    if (!R || R.isFocused) return;
    te(R.getHTML()) !== n && (F.current = null, R.commands.setContent(hs(n || ""), { emitUpdate: !1 }), K(R));
  }, [n, R]), ce(() => {
    R && R.setEditable(!r);
  }, [r, R]), ce(() => {
    R && (F.current = null, K(R), Z(R));
  }, [R]), vs(h, () => ({
    exec: ($, L, ue) => {
      if (!R || M.current) return;
      const k = R.chain(), Y = (ue == null ? void 0 : ue.focus) === !1 ? k : k.focus();
      switch ($) {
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
          L && Y.setColor(L).run();
          break;
        case "unsetColor":
          Y.unsetColor().run();
          break;
        case "fontFamily":
          L && Y.setFontFamily(L).run();
          break;
        case "unsetFontFamily":
          Y.unsetFontFamily().run();
          break;
        case "fontSize":
          L && Y.setFontSize(L).run();
          break;
        case "unsetFontSize":
          Y.unsetFontSize().run();
          break;
        // Linked named style: mark the run with the consumer's style id. Direct
        // font family/size on the range is cleared so the linked style's
        // typography takes effect (the object-level precedent); bold/italic
        // marks stay — direct character formatting still wins (Word).
        case "textStyle":
          L && Y.setMark("reportTextStyle", { styleId: L }).unsetFontFamily().unsetFontSize().run();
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
          L && Y.extendMarkRange("link").setLink({ href: L }).run();
          break;
        case "unlink":
          Y.extendMarkRange("link").unsetLink().run();
          break;
      }
    },
    focus: ($) => R == null ? void 0 : R.commands.focus($),
    insertToken: ($) => {
      !R || M.current || R.chain().focus().insertContent({ type: "token", attrs: { field: $ } }).run();
    },
    replaceToken: ($) => {
      if (!R || M.current) return;
      const L = N.current;
      L != null && R.commands.command(({ tr: ue }) => {
        const k = ue.doc.nodeAt(L);
        if (!k || k.type.name !== "token") return !1;
        ue.setNodeMarkup(L, void 0, { field: $ });
        const Y = ue.doc.resolve(L);
        return Y.nodeAfter && Y.nodeAfter.type.name === "token" && ue.setSelection(new er(Y)), !0;
      });
    },
    holdSelectionHighlight: ($) => {
      !R || R.isDestroyed || R.view.dispatch(R.state.tr.setMeta(Jr, { held: $ }));
    }
  }), [R]), /* @__PURE__ */ p("div", { "data-mode": y, "data-accent": b, className: "contents", children: /* @__PURE__ */ p(Ya, { editor: R, className: `richtext-editor ${i || ""}` }) });
});
Wh.displayName = "RichTextEditor";
const qh = ["Helvetica", "Arial", "Times New Roman", "Georgia", "Courier New"], Kh = ["#b91c1c", "#b45309", "#15803d", "#1d4ed8", "#7c3aed", "#6b7280"], ms = ({ className: n = "w-3 h-3" }) => /* @__PURE__ */ p("span", { className: `${n} rounded-full border border-[color:var(--ui-input-border)] relative inline-flex items-center justify-center shrink-0`, children: /* @__PURE__ */ p("span", { className: "absolute left-0 right-0 top-1/2 h-px bg-[var(--ui-text-muted)] -rotate-45" }) }), Vh = ({ value: n, disabled: e, onChange: t, mixed: r }) => {
  const [i, o] = ie(!1), s = jt();
  s == null || s.mode;
  const l = gi(s);
  return /* @__PURE__ */ p(
    xi,
    {
      open: i,
      onOpenChange: o,
      theme: l,
      width: "w-44",
      trigger: /* @__PURE__ */ A("button", { type: "button", disabled: e, className: `${Ru} w-28 justify-between`, children: [
        r ? /* @__PURE__ */ p("span", { className: "truncate italic text-[color:var(--ui-text-faint)]", children: "Mixed" }) : /* @__PURE__ */ p("span", { className: "truncate", style: { fontFamily: n || "Helvetica" }, children: n || "Helvetica" }),
        /* @__PURE__ */ p(Nn, { className: "w-3 h-3 text-[color:var(--ui-text-faint)] shrink-0" })
      ] }),
      children: qh.map((a) => /* @__PURE__ */ p(nl, { onClick: () => {
        t(a), o(!1);
      }, icon: !r && a === n ? /* @__PURE__ */ p(Er, { className: "w-3.5 h-3.5" }) : void 0, children: /* @__PURE__ */ p("span", { style: { fontFamily: a }, children: a }) }, a))
    }
  );
}, Jh = ({ editorRef: n, disabled: e, active: t }) => {
  const [r, i] = ie(!1), o = vi(), s = jt(), l = (s == null ? void 0 : s.mode) ?? "dark", a = gi(s), [u, c] = ie(""), d = () => {
    var h;
    const f = u.trim();
    f && ((h = n.current) == null || h.exec("link", f), i(!1));
  };
  return /* @__PURE__ */ p(
    xi,
    {
      open: r,
      onOpenChange: i,
      theme: a,
      width: "w-64",
      trigger: /* @__PURE__ */ p(
        Bt,
        {
          theme: l,
          active: t,
          disabled: e,
          onMouseDown: (f) => f.preventDefault(),
          style: { ...o.toggle, padding: 0 },
          className: "justify-center",
          title: "Link",
          "aria-label": "Link",
          children: /* @__PURE__ */ p(Oa, { className: "w-3 h-3" })
        }
      ),
      children: /* @__PURE__ */ A("div", { className: "p-2 flex flex-col gap-2", children: [
        /* @__PURE__ */ p(
          "input",
          {
            value: u,
            onChange: (f) => c(f.target.value),
            placeholder: "https://…",
            autoFocus: !0,
            onKeyDown: (f) => {
              if (f.key === "Enter") {
                if (f.preventDefault(), on(f)) return;
                d();
              }
            },
            style: o.input,
            className: Mu + " w-full"
          }
        ),
        /* @__PURE__ */ A("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ p(Bt, { theme: l, onClick: d, style: o.control, disabled: !u.trim(), children: "Apply" }),
          /* @__PURE__ */ p(
            Bt,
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
}, hm = ({ editorRef: n, disabled: e, active: t, lockedFormatting: r, trailing: i, font: o, fontSizeSlot: s, showClearFormatting: l, dividers: a = !0 }) => {
  const [u, c] = ie(!1), d = (E, v) => {
    var T;
    return (T = n.current) == null ? void 0 : T.exec(E, v);
  }, f = vi(), h = jt(), m = (h == null ? void 0 : h.mode) ?? "dark", y = gi(h), b = (E) => !!(r != null && r[E]), x = "flex items-center gap-1 shrink-0", S = a ? /* @__PURE__ */ p("div", { className: al }) : null;
  return /* @__PURE__ */ A("div", { className: `flex flex-wrap items-center ${a ? "gap-x-1" : "gap-x-2"} gap-y-1.5`, children: [
    /* @__PURE__ */ A("div", { className: x, children: [
      /* @__PURE__ */ p(Kn, { content: (r == null ? void 0 : r.bold) || "Bold", children: /* @__PURE__ */ p(Bt, { theme: m, "aria-label": "Bold", active: ((t == null ? void 0 : t.bold) ?? !1) || b("bold"), disabled: e || b("bold"), onMouseDown: (E) => E.preventDefault(), onClick: () => d("bold"), style: { ...f.toggle, padding: 0 }, className: "justify-center font-bold", children: "B" }) }),
      /* @__PURE__ */ p(Kn, { content: (r == null ? void 0 : r.italic) || "Italic", children: /* @__PURE__ */ p(Bt, { theme: m, "aria-label": "Italic", active: ((t == null ? void 0 : t.italic) ?? !1) || b("italic"), disabled: e || b("italic"), onMouseDown: (E) => E.preventDefault(), onClick: () => d("italic"), style: { ...f.toggle, padding: 0 }, className: "justify-center italic", children: "I" }) }),
      /* @__PURE__ */ p(Kn, { content: "Underline", children: /* @__PURE__ */ p(Bt, { theme: m, "aria-label": "Underline", active: (t == null ? void 0 : t.underline) ?? !1, disabled: e, onMouseDown: (E) => E.preventDefault(), onClick: () => d("underline"), style: { ...f.toggle, padding: 0 }, className: "justify-center", children: /* @__PURE__ */ p($a, { className: "w-3 h-3" }) }) }),
      /* @__PURE__ */ p(Kn, { content: "Strikethrough", children: /* @__PURE__ */ p(Bt, { theme: m, "aria-label": "Strikethrough", active: (t == null ? void 0 : t.strike) ?? !1, disabled: e, onMouseDown: (E) => E.preventDefault(), onClick: () => d("strikeThrough"), style: { ...f.toggle, padding: 0 }, className: "justify-center", children: /* @__PURE__ */ p(La, { className: "w-3 h-3" }) }) })
    ] }),
    S,
    /* @__PURE__ */ p("div", { className: x, children: /* @__PURE__ */ p(Jh, { editorRef: n, disabled: e, active: (t == null ? void 0 : t.link) ?? !1 }) }),
    S,
    /* @__PURE__ */ p("div", { className: x, children: /* @__PURE__ */ p(
      xi,
      {
        open: u,
        onOpenChange: c,
        theme: y,
        width: "w-36",
        trigger: /* @__PURE__ */ A(Bt, { theme: m, disabled: e, style: f.control, className: "justify-between min-w-0", title: "Text color", children: [
          t != null && t.color ? /* @__PURE__ */ p("span", { className: "w-3 h-3 rounded-full border border-[color:var(--ui-input-border)] shrink-0", style: { background: t.color } }) : /* @__PURE__ */ p(ms, {}),
          /* @__PURE__ */ p(Nn, { className: "w-3 h-3 text-[color:var(--ui-text-faint)]" })
        ] }),
        children: /* @__PURE__ */ A("div", { className: "grid grid-cols-4 gap-1 p-2", children: [
          /* @__PURE__ */ p(
            "button",
            {
              onClick: () => {
                d("unsetColor"), c(!1);
              },
              className: `w-7 h-7 rounded border border-[color:var(--ui-input-border)] hover:border-[var(--ui-input-focus-border)] transition-colors flex items-center justify-center ${t != null && t.color ? "" : "ring-2 ring-[var(--ui-check-ring)]"}`,
              title: "Default (black ink)",
              children: /* @__PURE__ */ p(ms, { className: "w-3.5 h-3.5" })
            }
          ),
          Kh.map((E) => /* @__PURE__ */ p(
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
    (o || s || l) && /* @__PURE__ */ A(mt, { children: [
      S,
      /* @__PURE__ */ A("div", { className: "flex min-w-0 flex-wrap items-center gap-1", children: [
        o && /* @__PURE__ */ p(Vh, { value: o.value || "Helvetica", mixed: o.mixed, disabled: e, onChange: o.onChange }),
        /* @__PURE__ */ A("div", { className: "flex shrink-0 items-center gap-1", children: [
          s,
          l && /* @__PURE__ */ p(Kn, { content: "Clear formatting", children: /* @__PURE__ */ p(
            Bt,
            {
              theme: m,
              "aria-label": "Clear formatting",
              disabled: e,
              onMouseDown: (E) => E.preventDefault(),
              onClick: () => d("clearFormatting"),
              style: { ...f.toggle, padding: 0 },
              className: "justify-center",
              children: /* @__PURE__ */ p(Pa, { className: "w-3 h-3" })
            }
          ) })
        ] })
      ] })
    ] }),
    i && /* @__PURE__ */ A(mt, { children: [
      S,
      /* @__PURE__ */ p("div", { className: x, children: i })
    ] })
  ] });
};
function Co(n, e, t) {
  return Math.max(e, Math.min(t, n));
}
function Yh(n, e, t, r, i) {
  return Co(n + e * i, t, r);
}
const Uh = 2;
function Gh(n, e, t, r, i) {
  return Co(n + Math.trunc(e / Uh) * i, t, r);
}
const Xh = 3;
function pm({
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
  const [h, m] = ie(null), [y, b] = ie(!1), x = w(!1), S = w(null), E = w(null), v = w(null), T = Xe(), N = il(), O = u === void 0;
  ce(() => () => {
    var R;
    return (R = S.current) == null ? void 0 : R.call(S);
  }, []), Ge(() => {
    const R = v.current, $ = E.current;
    !O && R && $ && ($.style.color = getComputedStyle(R).color);
  }, [O, u]), ce(() => {
    x.current || m(null);
  }, [n]);
  const W = n ?? r, M = h !== null ? h : n != null ? String(n) : d ? "" : String(r), q = (R) => Co(R, e, t), F = (R) => {
    const $ = Yh(W, R, e, t, o);
    $ !== W && (x.current && m(String($)), i($));
  }, K = (R) => {
    if (l || s || R.pointerType !== "mouse" || R.button !== 0) return;
    const $ = R.currentTarget, L = R.clientY, ue = W;
    let k = ue, Y = !1;
    const he = (U) => {
      const Se = L - U.clientY;
      if (!Y) {
        if (Math.abs(Se) < Xh) return;
        Y = !0, $.blur(), $.style.userSelect = "none";
      }
      const oe = Gh(ue, Se, e, t, o);
      oe !== k && (k = oe, i(oe));
    }, Ce = () => {
      S.current = null, window.removeEventListener("pointermove", he), window.removeEventListener("pointerup", Ce), window.removeEventListener("pointercancel", Ce), $.style.userSelect = "", Y && $.blur();
    };
    S.current = Ce, window.addEventListener("pointermove", he), window.addEventListener("pointerup", Ce), window.addEventListener("pointercancel", Ce);
  }, Z = (R) => ({
    type: "button",
    tabIndex: -1,
    "aria-label": R === 1 ? "Increase" : "Decrease",
    disabled: !!l || !!s || (R === 1 ? W >= t : W <= e),
    /* Keep the input's focus (desktop) WITHOUT killing the tap: WebKit
       suppresses the click when a pointerdown's default is cancelled, so an
       iPhone/iPad stepper tap went dead. `mousedown` preserves the focus but
       does not cancel the click. */
    onMouseDown: ($) => $.preventDefault(),
    onClick: () => F(R)
  }), te = O ? H(22, 30, T) : H(16, 22, T), pe = O ? H(14, 18, T) : H(11, 15, T), fe = Math.max(0, Math.ceil((24 - (te - 2)) / 2)), ae = Math.round(H(11, 5, T));
  return /* @__PURE__ */ A(
    "span",
    {
      ref: E,
      className: `ui-number ${O ? "ui-number-box" : ""}`,
      ...f ? { "data-theme": f } : {},
      children: [
        /* @__PURE__ */ p(
          "input",
          {
            ref: v,
            type: "number",
            "aria-label": a,
            title: c,
            placeholder: d,
            value: M,
            readOnly: s,
            disabled: l,
            className: u ?? "ui-input w-20",
            style: {
              ...O ? { ...N, minHeight: H(28, 36, T) } : {},
              paddingRight: te + 2,
              cursor: l || s ? void 0 : y ? "text" : "ns-resize"
            },
            onFocus: () => {
              x.current = !0, b(!0);
            },
            onChange: (R) => {
              const $ = R.target.value;
              m($);
              const L = parseInt($, 10);
              $ !== "" && !Number.isNaN(L) && i(q(L));
            },
            onBlur: () => {
              if (x.current = !1, b(!1), h === null) return;
              const R = parseInt(h, 10);
              Number.isNaN(R) || i(q(R)), m(null);
            },
            onKeyDown: (R) => {
              if (R.key === "Enter") {
                if (on(R)) return;
                R.target.blur();
              }
              R.key === "Escape" && (m(null), R.target.blur()), !s && !l && (R.key === "ArrowUp" || R.key === "ArrowDown") && (R.preventDefault(), F(R.key === "ArrowUp" ? 1 : -1));
            },
            onPointerDown: K
          }
        ),
        /* @__PURE__ */ A(
          "span",
          {
            className: "ui-number-steppers",
            style: {
              width: te,
              "--ui-number-step-hit-x": `${fe}px`,
              "--ui-number-step-overhang": `${ae}px`
            },
            children: [
              /* @__PURE__ */ p("button", { ...Z(1), className: "ui-number-step", children: /* @__PURE__ */ p(za, { style: { width: pe, height: pe } }) }),
              /* @__PURE__ */ p("button", { ...Z(-1), className: "ui-number-step", children: /* @__PURE__ */ p(Nn, { style: { width: pe, height: pe } }) })
            ]
          }
        )
      ]
    }
  );
}
function mm({ title: n, icon: e, count: t, tone: r = "default", collapsed: i, onToggle: o, trailing: s, bodyClass: l, className: a = "", dataProps: u, children: c }) {
  const d = Xe(), f = Cn({ px: 12, py: 8, fs: 12 }, { px: 14, py: 12, fs: 14 }), h = H(14, 16, d), m = { width: h, height: h }, y = H(10, 12, d);
  return /* @__PURE__ */ A("div", { ...u, className: `ui-card ${r === "danger" ? "ui-card-danger" : ""} ${a}`, children: [
    /* @__PURE__ */ A("div", { className: "flex flex-wrap items-center gap-x-2 gap-y-1 bg-[var(--ui-card-header-bg)] text-[color:var(--ui-card-header-text)] hover:bg-[var(--ui-card-header-hover)] transition-colors", style: f, children: [
      /* @__PURE__ */ A(
        "button",
        {
          type: "button",
          onClick: o,
          className: "flex items-center gap-2 flex-1 min-w-0 text-left cursor-pointer",
          children: [
            i ? /* @__PURE__ */ p(Ur, { className: "text-[color:var(--ui-card-header-muted)] shrink-0", style: m }) : /* @__PURE__ */ p(Nn, { className: "text-[color:var(--ui-card-header-muted)] shrink-0", style: m }),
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
const Qh = "a[href], area[href], button, input, select, textarea, [tabindex]";
function gs(n) {
  const e = n.ownerDocument.defaultView;
  if (!e || !(n instanceof e.HTMLElement) || n.matches(":disabled") || n.getAttribute("aria-disabled") === "true" || n.closest("[inert]") || n.hidden) return !1;
  const t = n.getAttribute("tabindex");
  if (t !== null && Number(t) < 0) return !1;
  const r = e.getComputedStyle(n);
  return r.display === "none" || r.visibility === "hidden" ? !1 : n.getClientRects().length > 0;
}
function xa(n) {
  if (!n) return !0;
  const e = n.ownerDocument, t = e.activeElement;
  return !t || t === e.body || t === e.documentElement ? !0 : n.contains(t);
}
function va(n, e) {
  if (e && gs(e)) {
    e.focus();
    return;
  }
  const t = n == null ? void 0 : n.firstElementChild;
  if (t) {
    for (const r of t.querySelectorAll(Qh))
      if (gs(r)) {
        r.focus();
        return;
      }
  }
}
function To({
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
  const d = w(null), f = w(null), [h, m] = ie(null), y = (N) => {
    d.current = N, typeof o == "function" ? o(N) : o && (o.current = N);
  };
  Ge(() => {
    if (n) return;
    const N = d.current;
    if (!N || (f.current = N.getBoundingClientRect().width, typeof ResizeObserver > "u")) return;
    const O = new ResizeObserver(() => {
      f.current = N.getBoundingClientRect().width;
    });
    return O.observe(N), () => O.disconnect();
  }, [n]), Ge(() => {
    if (!n || e !== "auto") {
      m(null);
      return;
    }
    m(f.current);
    const N = requestAnimationFrame(() => m(null));
    return () => cancelAnimationFrame(N);
  }, [n, e]);
  const [b, x] = ie(!1), [S, E] = ie(null), v = w(!1);
  Ge(() => {
    if (n) {
      v.current = !0, x(!1), E(null);
      return;
    }
    if (!v.current || e !== "auto") return;
    v.current = !1, x(!0);
    let N = 0, O = 0;
    return (() => {
      var F;
      const M = (F = d.current) == null ? void 0 : F.firstElementChild, q = (M == null ? void 0 : M.getBoundingClientRect().width) ?? 0;
      q > 0 ? (N = requestAnimationFrame(() => E(q)), O = window.setTimeout(() => {
        x(!1), E(null);
      }, Mt + 30)) : x(!1);
    })(), () => {
      cancelAnimationFrame(N), window.clearTimeout(O);
    };
  }, [n, e]);
  const T = n ? h ?? t : b ? S ?? t : e === "auto" ? "auto" : e;
  return /* @__PURE__ */ A(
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
function Zh({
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
  actions: b,
  leadingIcon: x,
  showClear: S = !0,
  onSubmit: E,
  onCancel: v,
  cancelOnEscape: T = !1,
  cancelOnOutside: N = !1,
  className: O = "",
  "aria-label": W
}) {
  const [M, q] = ie(h), F = w(M);
  F.current = M;
  const K = w(null), Z = w(null), te = w(null), pe = Ms(), fe = Xe(), ae = H(9, 13, fe), R = le((_) => {
    F.current !== _ && (F.current = _, q(_), m == null || m(_));
  }, [m]), $ = le((_ = !1) => {
    var Re;
    R(!1), (Re = Z.current) == null || Re.blur(), _ && requestAnimationFrame(() => {
      var de;
      return (de = te.current) == null ? void 0 : de.focus();
    });
  }, [R]), L = le(() => {
    const _ = Z.current;
    if (!_) return;
    _.focus({ preventScroll: !0 });
    const Re = _.value.length;
    _.setSelectionRange(Re, Re);
  }, []), ue = le(() => {
    F.current || Wa(() => R(!0)), L();
  }, [R, L]);
  ce(() => {
    h && !F.current && R(!0);
  }, [h, R]), Ge(() => {
    h && M && L();
  }, [h, M, L]), ce(() => {
    var de;
    if (!M) return;
    const _ = ((de = K.current) == null ? void 0 : de.ownerDocument) ?? document, Re = ($e) => {
      var Oe;
      const Fe = $e.target;
      Fe && ((Oe = K.current) != null && Oe.contains(Fe) || (N && (v == null || v()), $()));
    };
    return _.addEventListener("pointerdown", Re, !0), () => _.removeEventListener("pointerdown", Re, !0);
  }, [M, $, N, v]);
  const k = le((_) => {
    var de;
    if (!M) return;
    const Re = _.relatedTarget;
    Re && ((de = K.current) != null && de.contains(Re)) || (N && (v == null || v()), $());
  }, [M, $, N, v]), Y = le((_) => {
    if (_.key === "Enter") {
      if (_.preventDefault(), on(_)) return;
      E == null || E(n), $(!0);
      return;
    }
    _.key === "Escape" && (_.preventDefault(), _.stopPropagation(), T ? v == null || v() : e(""), $(!0));
  }, [e, $, T, v, E, n]), he = r === void 0 ? /* @__PURE__ */ p(Yr, { className: "w-3.5 h-3.5" }) : r, Ce = x === void 0 ? he : x, oe = 8 + (((b == null ? void 0 : b.length) || 0) + (S && n ? 1 : 0)) * (pe.box + 2), X = (_) => /* @__PURE__ */ p(
    "span",
    {
      style: { width: pe.icon, height: pe.icon },
      className: "flex items-center justify-center [&>svg]:w-full [&>svg]:h-full",
      children: _
    }
  );
  return /* @__PURE__ */ p(
    To,
    {
      expanded: M,
      collapsedWidth: o,
      expandedWidth: s,
      rootRef: K,
      shrink: !0,
      stretch: y,
      "data-morph-search": !0,
      "data-theme": d,
      "data-expanded": M ? "true" : "false",
      className: O,
      onBlur: k,
      trigger: /* @__PURE__ */ p(
        Bt,
        {
          ref: te,
          type: "button",
          variant: l,
          size: "minimal",
          theme: d,
          icon: he,
          collapse: a,
          iconWithLabel: u,
          revealOnHover: c,
          active: f,
          keepLabelOnActive: !0,
          onClick: ue,
          className: `${a ? "w-auto" : "w-full"} ${y ? "justify-center" : "justify-start"} ${M ? "pointer-events-none" : ""}`,
          tabIndex: M ? -1 : 0,
          "aria-expanded": M,
          "aria-label": W || t,
          "data-morph-search-trigger": !0,
          children: /* @__PURE__ */ p("span", { className: `min-w-0 ${a ? "" : "truncate"}`, children: t })
        }
      ),
      field: /* @__PURE__ */ A(mt, { children: [
        Ce && /* @__PURE__ */ p(
          "span",
          {
            className: "ui-icon absolute top-1/2 -translate-y-1/2 pointer-events-none",
            style: { left: ae, width: pe.icon, height: pe.icon },
            children: X(Ce)
          }
        ),
        /* @__PURE__ */ p(
          "input",
          {
            ref: Z,
            value: n,
            onChange: (_) => e(_.target.value),
            onKeyDown: Y,
            placeholder: i,
            "aria-label": W || i,
            tabIndex: M ? 0 : -1,
            "data-morph-search-input": !0,
            style: { paddingLeft: Ce ? ae + pe.icon + 6 : 10, paddingRight: oe },
            className: `${ti("sm")} w-full`
          }
        ),
        /* @__PURE__ */ A("span", { className: "absolute right-1 top-1/2 -translate-y-1/2 flex items-center gap-0.5", children: [
          b == null ? void 0 : b.map((_) => /* @__PURE__ */ p(
            "button",
            {
              type: "button",
              "aria-label": _.label,
              title: _.label,
              tabIndex: M ? 0 : -1,
              onMouseDown: (Re) => Re.preventDefault(),
              onClick: () => {
                _.onClick(n, { close: () => $(!0) }), _.keepOpen || $(!0);
              },
              style: { width: pe.box, height: pe.box },
              className: "flex items-center justify-center rounded text-zinc-400 hover:text-zinc-700",
              "data-morph-search-action": _.key,
              children: X(_.icon)
            },
            _.key
          )),
          S && n && /* @__PURE__ */ p(
            "button",
            {
              type: "button",
              "aria-label": "Clear",
              tabIndex: M ? 0 : -1,
              onClick: () => {
                var _;
                e(""), (_ = Z.current) == null || _.focus({ preventScroll: !0 });
              },
              style: { width: pe.box, height: pe.box },
              className: "flex items-center justify-center rounded text-zinc-400 hover:text-zinc-700",
              "data-morph-search-clear": !0,
              children: /* @__PURE__ */ p(sr, { size: pe.icon })
            }
          )
        ] })
      ] })
    }
  );
}
function gm({
  triggerLabel: n,
  triggerIcon: e = /* @__PURE__ */ p(fi, { className: "w-3.5 h-3.5" }),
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
  const m = (x) => {
    i == null || i(x), s && a("");
  }, y = () => {
    o == null || o(), l && a("");
  }, b = [
    ...r,
    ...i ? [{
      key: "submit",
      label: "Submit",
      icon: /* @__PURE__ */ p(Er, { className: "w-3.5 h-3.5" }),
      onClick: m
    }] : [],
    ...o ? [{
      key: "cancel",
      label: "Cancel",
      icon: /* @__PURE__ */ p(sr, { className: "w-3.5 h-3.5" }),
      onClick: y
    }] : []
  ];
  return /* @__PURE__ */ p(
    Zh,
    {
      ...h,
      value: u,
      onChange: a,
      triggerLabel: n,
      triggerIcon: e,
      triggerCollapse: d,
      iconWithLabel: f,
      leadingIcon: t,
      actions: b,
      showClear: !1,
      variant: c,
      onSubmit: i ? m : void 0,
      onCancel: o ? y : void 0,
      cancelOnEscape: !!o,
      cancelOnOutside: !!o
    }
  );
}
function ep(n) {
  return n.split(",").map((e) => e.trim().toLowerCase()).filter(Boolean);
}
function tp(n, e, t) {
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
function wa(n, e, t) {
  const r = ep(t), i = r.length > 0, o = new Map(e.map((u) => [u.key, u])), s = [];
  for (const u of n) {
    const { matched: c, detail: d } = tp(u, u.group ? o.get(u.group) : void 0, r);
    c && s.push({ item: u, detail: d });
  }
  const l = new Set(s.map((u) => u.item.group).filter(Boolean)), a = i ? e.filter((u) => l.has(u.key) || u.label.toLowerCase().includes(t.trim().toLowerCase())) : e;
  return { hits: s, visibleGroups: a, hasQuery: i };
}
function np(n) {
  var c;
  const { hits: e, visibleGroups: t, hasQuery: r } = wa(n.items, n.groups, n.query), i = [];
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
function rp({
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
  expandableGroups: b = !1,
  browseExpanded: x = !1,
  groupExpandMode: S = "multiple",
  browseAll: E = !1,
  selectedId: v,
  autoFocus: T = !0,
  collapsedWidth: N = 128,
  expandedWidth: O = 288,
  panelWidth: W,
  panelMinWidth: M,
  keepAllRows: q = !1,
  maxMenuHeight: F = 420,
  theme: K = "light",
  morph: Z = !0,
  emptyTitle: te,
  emptyHint: pe,
  renderEmpty: fe,
  emptyActions: ae,
  leadingActions: R,
  hideLeadingOnEmpty: $ = !1,
  footerActions: L,
  fieldActions: ue,
  multiple: k,
  open: Y,
  onOpenChange: he,
  hideTrigger: Ce = !1,
  anchorRef: U,
  portalTarget: Se,
  renderTrigger: oe,
  renderItem: X,
  highlightOnOpen: _ = !0,
  ref: Re
}) {
  const de = u !== void 0, $e = vr(), [Fe, Oe] = ie(""), ve = de ? u : Fe, Te = le((g) => {
    de || Oe(g), c == null || c(g);
  }, [de, c]), z = Y !== void 0, [I, ke] = ie(!1), ne = z ? Y : I, Ae = le((g) => {
    z || ke(g), he == null || he(g);
  }, [z, he]), [Ne, xe] = ie(t === "inline"), nt = ct(() => e.map((g) => g.key).join("\0"), [e]), je = ct(() => new Set(nt ? nt.split("\0") : []), [nt]), [We, Qe] = ie(() => x ? je : /* @__PURE__ */ new Set()), [At, B] = ie(!1), [J, He] = ie(0), Ee = w(!1), gt = w(null), yt = w(null), qe = le((g, P = "keyboard") => {
    Ee.current = P === "pointer", He(g);
  }, []), Ze = w(null), Rt = w(null), dt = w(null), et = w(null), Lt = w(null), St = w(0), Pt = eo(), Ot = lr(), ft = yi(), D = co(), G = Kc(), ye = Xs(), ze = Ms(), Tt = 8 + (((ue == null ? void 0 : ue.length) || 0) + (ve ? 1 : 0)) * (ze.box + 2), [bt, Qt] = ie({ top: 0, left: 0, maxH: 288, ready: !1 }), [It, Zt] = ie(0);
  zs({
    anchorRef: U ?? Ze,
    panelRef: et,
    open: ne,
    maxHeight: F,
    anchorRectRef: Lt,
    onPosition: (g) => Qt({ top: g.top, left: g.left, maxH: g.maxH, ready: g.ready })
  }), ce(() => {
    const g = (U == null ? void 0 : U.current) ?? Ze.current;
    !ne || !g || Zt(g.getBoundingClientRect().width);
  }, [ne, Ne, U]);
  const [zt, cn] = ie(!1);
  ce(() => {
    ne && cn(!0);
  }, [ne]);
  const yn = mi({
    visible: ne,
    morph: Z,
    anchor: () => {
      var g;
      return ((g = (U == null ? void 0 : U.current) ?? Ze.current) == null ? void 0 : g.getBoundingClientRect()) ?? null;
    },
    ref: et,
    cloneOnUnmount: !0,
    onClosed: () => cn(!1)
  }), bn = (ae || []).map(
    (g) => typeof g.label == "function" ? g.label(ve) : g.label
  ), _e = ct(
    () => np({
      items: n,
      groups: e,
      /* show-all mode: the query only moves the highlight, every option stays
         in the list (the old I/E + D/N autocomplete contract). */
      query: q ? "" : ve,
      browseGroups: y || x || b,
      browseAll: E,
      expandedGroups: We,
      emptyActionLabels: bn
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [n, e, ve, q, y, x, b, E, We, bn.join("\0")]
  ), C = ct(
    () => (R || []).map((g, P) => ({
      kind: "action",
      label: typeof g.label == "function" ? g.label(ve) : g.label,
      actionIndex: P,
      source: "leading"
    })),
    [R, ve]
  ), re = ct(
    () => (L || []).map((g, P) => ({
      kind: "action",
      label: typeof g.label == "function" ? g.label(ve) : g.label,
      actionIndex: P,
      source: "footer"
    })),
    [L, ve]
  ), me = _e.some((g) => g.kind === "empty"), Le = C.length > 0 && !($ && me), we = Le ? C.length : 0, Pe = ct(
    () => [...Le ? C : [], ..._e, ...re],
    [Le, C, _e, re]
  ), Ke = !!f || b && !ve.trim(), Be = ct(
    () => Pe.map((g, P) => ({ row: g, index: P })).filter((g) => !(g.row.kind === "empty" || g.row.kind === "item" && g.row.hidden || g.row.kind === "group" && !Ke)),
    [Pe, Ke]
  ), ht = (b || x) && !ve.trim(), Jt = ne && J >= 0 && Be.some((g) => g.index === J) ? `${$e}-opt-${J}` : void 0, Ve = !!k, xn = ct(
    () => n.filter((g) => g.checkable !== !1).map((g) => g.id),
    [n]
  ), Wt = ct(() => ve.trim() ? wa(n, e, ve).hits.filter((g) => g.item.checkable !== !1).map((g) => g.item.id) : xn, [n, e, ve, xn]), Nt = ct(() => new Set(Wt), [Wt]), Me = Ks({
    mode: (k == null ? void 0 : k.mode) ?? "draft",
    selectedIds: (k == null ? void 0 : k.selectedIds) ?? Js,
    itemIds: xn,
    visibleIds: Wt,
    max: k == null ? void 0 : k.max,
    disabledIds: k == null ? void 0 : k.disabledIds,
    indicator: k == null ? void 0 : k.indicator,
    onCommit: k == null ? void 0 : k.onCommit,
    onDraftChange: k == null ? void 0 : k.onDraftChange,
    onToggle: k == null ? void 0 : k.onToggle
  }), qt = w(Me.reset);
  qt.current = Me.reset;
  const An = typeof (k == null ? void 0 : k.commitLabel) == "function" ? k.commitLabel(Me.count) : (k == null ? void 0 : k.commitLabel) ?? `Select ${Me.count}`, it = le((g = !0) => {
    var P;
    Ae(!1), t === "expandable" && ((P = Rt.current) == null || P.blur(), xe(!1), g && requestAnimationFrame(() => {
      xa(Ze.current) && va(Ze.current, dt.current);
    })), z || Te(""), qe(0), Qe(x ? je : /* @__PURE__ */ new Set()), h == null || h();
  }, [t, h, Te, x, je, z, Ae]);
  ce(() => {
    if (ve.trim() || !x) {
      Qe((g) => g.size ? /* @__PURE__ */ new Set() : g);
      return;
    }
    Qe((g) => g.size === je.size && [...je].every((P) => g.has(P)) ? g : je);
  }, [ve, x, je]);
  const un = w(!1), Kt = w(!1);
  Ge(() => {
    if (!ne) {
      un.current = !1, Kt.current = !1, B(!1), x || Qe((se) => se.size ? /* @__PURE__ */ new Set() : se);
      return;
    }
    if (un.current || !b || ve.trim()) return;
    const g = v ? [v] : [...(k == null ? void 0 : k.selectedIds) ?? []], P = new Set(g), ee = P.size ? e.filter((se) => n.some((De) => De.group === se.key && P.has(De.id))).map((se) => se.key) : [];
    if (ee.length === 0) {
      un.current = !0;
      return;
    }
    const Q = S === "single" ? ee.slice(0, 1) : ee;
    if (!Q.every((se) => We.has(se))) {
      Kt.current = !0, B(!0), Qe(new Set(Q));
      return;
    }
    if (_ && v) {
      const se = Pe.findIndex((De) => De.kind === "item" && De.hit.item.id === v);
      se >= 0 && qe(se);
    }
    un.current = !0;
  }, [ne, b, ve, e, n, v, k == null ? void 0 : k.selectedIds, S, We, Pe, _, qe, x]);
  const dn = le((g) => {
    Qe((P) => {
      const ee = new Set(P);
      return ee.has(g) ? ee.delete(g) : (S === "single" && ee.clear(), ee.add(g)), ee;
    });
  }, [S]), en = le(() => {
    var P;
    if (ne) {
      (P = Rt.current) == null || P.focus();
      return;
    }
    if (qt.current(), t === "expandable" && !Ne) {
      const ee = Ze.current;
      if (ee) {
        const Q = ee.style.transition, se = ee.style.width;
        ee.style.transition = "none", ee.style.width = `${O}px`;
        const De = ee.getBoundingClientRect();
        Lt.current = { left: De.left, top: De.top, width: De.width, height: De.height }, ee.style.width = se, ee.offsetWidth, ee.style.transition = Q, window.clearTimeout(St.current), St.current = window.setTimeout(() => {
          Lt.current = null;
        }, Mt + 80);
      }
    }
    xe(!0), Ae(!0);
    const g = v ? _e.findIndex((ee) => ee.kind === "item" && ee.hit.item.id === v) : -1;
    qe(g >= 0 ? we + g : _ ? we : -1);
  }, [ne, t, Ne, O, we, _e, v, _]);
  ce(() => () => {
    window.clearTimeout(St.current), Lt.current = null;
  }, []), ce(() => {
    ne || (gt.current = null), yt.current = null;
  }, [ne, ve]), Ge(() => {
    var g;
    t !== "expandable" || !Ne || !ne || !T || (g = Rt.current) == null || g.focus({ preventScroll: !0 });
  }, [t, Ne, ne, T]);
  const ur = w(it);
  ur.current = it;
  const dr = ne && !Ce && (t === "inline" || Ne);
  ce(() => {
    var Q;
    if (!dr) return;
    const g = ((Q = Ze.current) == null ? void 0 : Q.ownerDocument) ?? document, P = g.defaultView;
    if (!P) return;
    const ee = (se) => {
      if (se.key !== "Escape" || se.defaultPrevented) return;
      const De = se.target, pt = g.activeElement, vt = (Ft) => {
        var fr, hr;
        return !!Ft && (((fr = Ze.current) == null ? void 0 : fr.contains(Ft)) || ((hr = et.current) == null ? void 0 : hr.contains(Ft)));
      };
      !vt(pt) && !vt(De) || (se.preventDefault(), se.stopImmediatePropagation(), ur.current());
    };
    return P.addEventListener("keydown", ee, !0), () => P.removeEventListener("keydown", ee, !0);
  }, [dr]), ce(() => {
    var ee;
    if (!ne) return;
    const g = ((ee = Ze.current) == null ? void 0 : ee.ownerDocument) ?? Pt;
    if (!g) return;
    const P = (Q) => {
      var De, pt, vt, Ft;
      const se = ((De = Q.composedPath) == null ? void 0 : De.call(Q)[0]) ?? Q.target;
      !se || typeof se.nodeType != "number" || (pt = Ze.current) != null && pt.contains(se) || (vt = et.current) != null && vt.contains(se) || (Ft = U == null ? void 0 : U.current) != null && Ft.contains(se) || it(!1);
    };
    return g.addEventListener("pointerdown", P, !0), () => g.removeEventListener("pointerdown", P, !0);
  }, [ne, it, Pt, U]);
  const tn = le((g) => {
    var P;
    if (g.kind === "item" ? gt.current = g.hit.item.id : (g.kind === "group" || g.kind === "action") && (gt.current = null), g.kind === "group") {
      if (Ve) {
        const ee = (P = k == null ? void 0 : k.groupToken) == null ? void 0 : P.call(k, g.group.key);
        if (ee) {
          Me.canToggle(ee) && Me.toggle(ee);
          return;
        }
        const Q = n.filter((se) => se.group === g.group.key && se.checkable !== !1 && Nt.has(se.id) && !Me.isDisabled(se.id)).map((se) => se.id);
        Q.length && Me.toggleGroup(Q);
        return;
      }
      f ? (f(g.group), m && it()) : Ke && dn(g.group.key);
      return;
    }
    if (g.kind === "item") {
      if (Ve) {
        if (Me.canToggle(g.hit.item.id)) {
          const ee = Be.findIndex((se) => se.row === g), Q = (se) => {
            const De = Be[se];
            return (De == null ? void 0 : De.row.kind) === "item" ? De.row.hit.item.id : null;
          };
          yt.current = ee < 0 ? null : { up: Q(ee - 1), down: Q(ee + 1) }, Me.toggle(g.hit.item.id), qe(-1, "keyboard");
        }
        return;
      }
      d(g.hit.item), m && it();
      return;
    }
    if (g.kind === "action") {
      const ee = g.source === "leading" ? R : g.source === "footer" ? L : ae, Q = ee == null ? void 0 : ee[g.actionIndex];
      Q && Q.onClick(ve), m && it();
    }
  }, [it, m, ae, L, Ke, n, R, k, Ve, Be, d, f, ve, Me, qe, dn, Nt]), j = (g) => {
    if (Be.length === 0) return;
    const P = yt.current, ee = g === 1 ? P == null ? void 0 : P.down : P == null ? void 0 : P.up;
    if (ee != null) {
      const pt = Be.find(
        (vt) => vt.row.kind === "item" && vt.row.hit.item.id === ee
      );
      if (pt) {
        yt.current = null, qe(pt.index);
        return;
      }
    }
    let Q = J;
    if (Q < 0 && gt.current) {
      const pt = Be.find(
        (vt) => vt.row.kind === "item" && vt.row.hit.item.id === gt.current
      );
      pt && (Q = pt.index);
    }
    const se = Be.findIndex((pt) => pt.index === Q), De = se < 0 ? 0 : (se + g + Be.length) % Be.length;
    qe(Be[De].index);
  };
  vs(Re, () => ({
    moveHighlight: j,
    activateHighlighted: () => {
      if (Ee.current) return !1;
      const g = J >= 0 ? Pe[J] : void 0;
      return g ? (tn(g), qe(-1, "keyboard"), !0) : !1;
    },
    close: it,
    selectAll: () => {
      Ve && Me.setAll(!0);
    },
    setSelection: (g) => {
      Me.reset(g);
    }
  }), [Pe, J, tn, it, Ve, Me]);
  const be = (g) => {
    if (Ve && (g.metaKey || g.ctrlKey) && g.key.toLowerCase() === "a") {
      g.preventDefault(), g.stopPropagation(), Me.setAll(!0);
      return;
    }
    if (g.key === "ArrowDown")
      g.preventDefault(), ne ? j(1) : en();
    else if (g.key === "ArrowUp")
      g.preventDefault(), j(-1);
    else if ((g.key === "ArrowRight" || g.key === "ArrowLeft") && b && ne && !ve.trim()) {
      const P = Pe[J];
      if ((P == null ? void 0 : P.kind) === "group") {
        const ee = We.has(P.group.key);
        (g.key === "ArrowRight" || ee) && (g.preventDefault(), dn(P.group.key));
      } else if ((P == null ? void 0 : P.kind) === "item" && g.key === "ArrowLeft" && P.hit.item.group) {
        g.preventDefault();
        const ee = P.hit.item.group;
        We.has(ee) && dn(ee);
        const Q = Pe.findIndex((se) => se.kind === "group" && se.group.key === ee);
        Q >= 0 && qe(Q);
      }
    } else if (g.key === "Enter") {
      if (g.preventDefault(), on(g)) return;
      const P = Pe[J] ?? Pe[0];
      P && tn(P);
    } else g.key === "Escape" && (g.preventDefault(), it());
  }, Ie = (g) => {
    t === "expandable" && !Ne || (Te(g), ne || Ae(!0));
  };
  ce(() => {
    if (q) {
      const P = ve.trim().toLowerCase();
      if (!P) {
        const Q = v ? _e.findIndex((se) => se.kind === "item" && se.hit.item.id === v) : -1;
        qe(Q >= 0 ? we + Q : -1);
        return;
      }
      const ee = _e.findIndex((Q) => Q.kind === "item" && Q.hit.item.label.toLowerCase().includes(P));
      qe(ee >= 0 ? we + ee : -1);
      return;
    }
    if (z) {
      const P = ve.trim().toLowerCase();
      if (!!P && n.some((Q) => Q.id.toLowerCase() === P || Q.label.toLowerCase() === P)) {
        qe(-1);
        return;
      }
      if (!Ve) {
        const Q = _e.findIndex((se) => se.kind === "item" && se.hit.item.tone !== "create");
        if (Q >= 0) {
          qe(we + Q);
          return;
        }
      }
    }
    const g = _e.findIndex((P) => P.kind === "item");
    qe(g >= 0 ? we + g : we);
  }, [ve]), ce(() => {
    if (!ne || ve.trim()) return;
    const g = v ? _e.findIndex((P) => P.kind === "item" && P.hit.item.id === v) : -1;
    qe(g >= 0 ? we + g : _ ? we : -1);
  }, [ne]), Ge(() => {
    ne && qt.current();
  }, [ne]);
  const xt = (g) => /* @__PURE__ */ A("span", { className: "absolute right-1 top-1/2 -translate-y-1/2 flex items-center gap-0.5", children: [
    ue == null ? void 0 : ue.map((P) => /* @__PURE__ */ p(
      "button",
      {
        type: "button",
        "aria-label": P.label,
        title: P.label,
        tabIndex: Ne ? 0 : -1,
        onMouseDown: (ee) => ee.preventDefault(),
        onClick: () => {
          P.onClick(ve, { close: it }), P.keepOpen || it();
        },
        style: { width: ze.box, height: ze.box },
        className: "flex items-center justify-center rounded text-zinc-400 hover:text-zinc-700",
        "data-search-field-action": P.key,
        children: /* @__PURE__ */ p(
          "span",
          {
            style: { width: ze.icon, height: ze.icon },
            className: "flex items-center justify-center [&>svg]:w-full [&>svg]:h-full",
            children: P.icon
          }
        )
      },
      P.key
    )),
    ve && /* @__PURE__ */ p(
      "button",
      {
        type: "button",
        "aria-label": "Clear search",
        tabIndex: Ne ? 0 : -1,
        onMouseDown: (P) => P.preventDefault(),
        onClick: g,
        style: { width: ze.box, height: ze.box },
        className: "ui-icon-btn flex items-center justify-center rounded",
        children: /* @__PURE__ */ p(sr, { size: ze.icon })
      }
    )
  ] }), tt = i === void 0 ? /* @__PURE__ */ p(Yr, { className: "w-3.5 h-3.5" }) : i, fn = o === void 0 ? tt : o, Rn = fn ? /* @__PURE__ */ p(
    "span",
    {
      "data-search-field-icon": !0,
      className: "ui-icon absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none flex items-center justify-center [&>svg]:w-full [&>svg]:h-full",
      style: { width: ze.icon, height: ze.icon },
      children: fn
    }
  ) : null, Sa = /* @__PURE__ */ A("div", { className: "relative w-full", children: [
    Rn,
    /* @__PURE__ */ p(
      "input",
      {
        ref: Rt,
        value: ve,
        "data-search-input": !0,
        role: "combobox",
        "aria-expanded": ne,
        "aria-controls": `${$e}-panel`,
        "aria-activedescendant": Jt,
        "aria-autocomplete": "list",
        onChange: (g) => Ie(g.target.value),
        onFocus: () => {
          y && en();
        },
        onClick: () => {
          y && en();
        },
        onKeyDown: be,
        placeholder: a,
        style: { paddingRight: Tt },
        className: `${ti("sm")} w-full ${Rn ? "pl-8" : ""}`
      }
    ),
    xt(() => {
      Te(""), ne || en();
    })
  ] }), Na = /* @__PURE__ */ A("div", { className: "absolute inset-0", children: [
    Rn,
    /* @__PURE__ */ p(
      "input",
      {
        ref: Rt,
        value: ve,
        "data-search-input": !0,
        role: "combobox",
        "aria-expanded": ne,
        "aria-controls": `${$e}-panel`,
        "aria-activedescendant": Jt,
        "aria-autocomplete": "list",
        onChange: (g) => Ie(g.target.value),
        onFocus: () => {
          y && Ne && en();
        },
        onClick: () => {
          y && Ne && en();
        },
        onKeyDown: be,
        placeholder: a,
        tabIndex: Ne ? 0 : -1,
        style: { paddingRight: Tt },
        className: `${ti("sm")} h-full w-full ${Rn ? "pl-8" : ""}`
      }
    ),
    xt(() => {
      Te(""), !ne && Ne && en();
    })
  ] });
  ce(() => {
    if (!ne || Ee.current) return;
    const g = et.current;
    mn(
      g == null ? void 0 : g.querySelector(`[data-search-row="${J}"]`),
      "nearest",
      (g == null ? void 0 : g.querySelector("[data-search-scroller]")) ?? null
    );
  }, [ne, J]);
  const Ci = w(_e);
  Ci.current = _e;
  const Eo = w(v);
  Eo.current = v;
  const Mo = w(k == null ? void 0 : k.selectedIds);
  Mo.current = k == null ? void 0 : k.selectedIds, Ge(() => {
    if (!ne || !Kt.current || !At) return;
    const g = et.current;
    if (!g) return;
    const P = v ? [v] : [...(k == null ? void 0 : k.selectedIds) ?? []];
    if (!P.length) {
      Kt.current = !1;
      return;
    }
    const ee = new Set(P), Q = _e.findIndex((De) => De.kind === "item" && ee.has(De.hit.item.id));
    if (Q < 0) {
      Kt.current = !1;
      return;
    }
    const se = g.querySelector(`[data-search-row="${we + Q}"]`);
    se && (mn(se, "center", g.querySelector("[data-search-scroller]") ?? null), Kt.current = !1);
  }, [ne, We, _e, v, k == null ? void 0 : k.selectedIds, At, we]), Ge(() => {
    At && B(!1);
  }, [At]);
  const Ao = qs({
    open: ne,
    block: "center",
    ready: bt.ready,
    scroller: () => {
      var g;
      return ((g = et.current) == null ? void 0 : g.querySelector("[data-search-scroller]")) ?? null;
    },
    row: () => {
      var ee;
      let g = -1;
      const P = Eo.current;
      if (P)
        g = Ci.current.findIndex((Q) => Q.kind === "item" && Q.hit.item.id === P);
      else {
        const Q = Mo.current;
        if (Q && Q.length) {
          const se = new Set(Q);
          g = Ci.current.findIndex((De) => De.kind === "item" && se.has(De.hit.item.id));
        }
      }
      return g < 0 ? null : ((ee = et.current) == null ? void 0 : ee.querySelector(`[data-search-row="${g}"]`)) ?? null;
    }
  }), Ti = (g, P, ee = !1) => {
    const Q = J === P, se = !Ve && v !== void 0 && g.hit.item.id === v, De = Ve ? Me.isSelected(g.hit.item.id) : se, pt = !!g.hit.item.disabled || Ve && !Me.canToggle(g.hit.item.id), vt = g.hit.item.tone === "create" ? K === "light" ? { background: Q ? "#d1fae5" : "#ecfdf5", color: Q ? "#065f46" : "#047857" } : { background: Q ? "rgba(6, 95, 70, 0.7)" : "rgba(6, 78, 59, 0.4)", color: Q ? "#d1fae5" : "#6ee7b7" } : void 0;
    return /* @__PURE__ */ A(
      "button",
      {
        type: "button",
        role: "option",
        id: `${$e}-opt-${P}`,
        "aria-selected": De,
        tabIndex: -1,
        "data-search-item": g.hit.item.id,
        "data-search-row": P,
        "data-search-create": g.hit.item.tone === "create" ? "" : void 0,
        onMouseDown: (Ft) => Ft.preventDefault(),
        onMouseEnter: () => qe(P, "pointer"),
        onClick: () => tn(g),
        style: { ...D, ...ee ? G : null, ...g.hit.item.rowStyle, ...vt },
        className: `w-full text-left rounded flex items-center gap-2 outline-none cursor-pointer select-none ${ft.itemDefault} ${g.hit.item.rowClassName ?? ""} ${se ? "ui-item-selected" : ""} ${Q ? "ui-item-highlighted" : ""} ${pt ? "opacity-30 pointer-events-none" : ""}`,
        children: [
          Ve && g.hit.item.checkable !== !1 && /* @__PURE__ */ p(ei, { checked: De, disabled: pt, indicator: k == null ? void 0 : k.indicator }),
          X ? /* @__PURE__ */ p("span", { className: "flex min-w-0 flex-1 items-center gap-2", children: X(g.hit.item, { checked: De, disabled: pt }) }) : /* @__PURE__ */ A(mt, { children: [
            g.hit.item.icon && /* @__PURE__ */ p("span", { className: `${ft.icon} shrink-0`, children: g.hit.item.icon }),
            /* @__PURE__ */ p("span", { className: "flex-1 truncate", children: g.hit.item.label }),
            (g.hit.detail || g.hit.item.detail) && /* @__PURE__ */ p("span", { className: "shrink-0 max-w-[55%] truncate text-[10px] text-zinc-400", children: g.hit.detail || g.hit.item.detail }),
            se && /* @__PURE__ */ p(Er, { className: "ui-icon w-3.5 h-3.5 shrink-0", "aria-hidden": !0 })
          ] })
        ]
      },
      `item:${g.hit.item.id}`
    );
  }, Ca = (g, P) => {
    var Do;
    const ee = We.has(g.group.key), Q = b && !ve.trim(), se = Ke, De = se && J === P, pt = Ve ? n.filter((lt) => lt.group === g.group.key && Nt.has(lt.id) && lt.checkable !== !1) : [], vt = pt.filter((lt) => !Me.isDisabled(lt.id)).map((lt) => lt.id), Ft = Ve ? (Do = k == null ? void 0 : k.groupToken) == null ? void 0 : Do.call(k, g.group.key) : void 0, fr = !!Ft && Me.isSelected(Ft), hr = fr ? "all" : vt.length > 0 ? Me.groupState(vt) : "none", Ea = fr ? pt.length : pt.reduce((lt, Ma) => lt + (Me.isSelected(Ma.id) ? 1 : 0), 0), Ro = Ve && /* @__PURE__ */ p(
      "button",
      {
        type: "button",
        tabIndex: -1,
        "aria-label": `Select all ${g.group.label}`,
        onMouseDown: (lt) => lt.preventDefault(),
        onClick: (lt) => {
          lt.stopPropagation(), Ft ? Me.toggle(Ft) : vt.length && Me.toggleGroup(vt);
        },
        className: `shrink-0 flex items-center justify-center rounded ${Ft || vt.length ? "cursor-pointer" : "cursor-not-allowed"}`,
        children: /* @__PURE__ */ p(
          ei,
          {
            checked: hr === "all",
            indeterminate: hr === "some",
            disabled: !Ft && vt.length === 0,
            indicator: k == null ? void 0 : k.indicator
          }
        )
      }
    ), Io = Ve ? /* @__PURE__ */ A("span", { className: `shrink-0 tabular-nums text-[10px] ${se ? "text-[color:var(--ui-text-faint)]" : "opacity-70"}`, children: [
      Ea,
      "/",
      pt.length
    ] }) : g.group.count !== void 0 && /* @__PURE__ */ p("span", { className: `shrink-0 tabular-nums ${se ? "text-[10px] text-[color:var(--ui-text-faint)]" : "opacity-70"}`, children: g.group.count });
    return se ? /* @__PURE__ */ A(
      "div",
      {
        role: "option",
        id: `${$e}-opt-${P}`,
        "aria-selected": !1,
        "aria-expanded": Q ? ee : void 0,
        "data-search-group": g.group.key,
        onMouseDown: (lt) => lt.preventDefault(),
        onMouseEnter: () => qe(P, "pointer"),
        onClick: () => {
          Q && dn(g.group.key);
        },
        style: D,
        className: `w-full rounded flex items-center gap-1 outline-none select-none font-medium ${ft.itemDefault} ${De ? "ui-item-highlighted" : ""}`,
        children: [
          Ro,
          /* @__PURE__ */ A(
            "button",
            {
              type: "button",
              tabIndex: -1,
              onMouseDown: (lt) => lt.preventDefault(),
              onClick: (lt) => {
                lt.stopPropagation(), tn(g);
              },
              className: "flex w-auto min-w-0 max-w-full cursor-pointer items-center gap-2 text-left",
              children: [
                g.group.icon && /* @__PURE__ */ p("span", { className: `${ft.icon} shrink-0`, children: g.group.icon }),
                /* @__PURE__ */ p("span", { className: "truncate", children: g.group.label })
              ]
            }
          ),
          /* @__PURE__ */ p("span", { className: "min-w-0 flex-1" }),
          Io,
          Q && /* @__PURE__ */ p(
            "button",
            {
              type: "button",
              tabIndex: -1,
              "aria-label": `${ee ? "Collapse" : "Expand"} ${g.group.label}`,
              "aria-expanded": ee,
              onMouseDown: (lt) => lt.preventDefault(),
              onClick: (lt) => {
                lt.stopPropagation(), dn(g.group.key);
              },
              style: { width: ze.box, height: ze.box },
              className: "shrink-0 flex cursor-pointer items-center justify-center rounded text-[color:var(--ui-text-muted)] hover:text-[color:var(--ui-text)]",
              children: /* @__PURE__ */ p(
                Nn,
                {
                  size: ze.icon,
                  className: `transition-transform duration-200 ${ee ? "rotate-180" : ""}`
                }
              )
            }
          )
        ]
      },
      `group:${g.group.key}`
    ) : /* @__PURE__ */ A(
      "div",
      {
        role: "presentation",
        "data-search-group": g.group.key,
        "data-search-row": P,
        style: ye,
        className: "w-full flex items-center gap-2 select-none font-semibold uppercase tracking-wider ui-label",
        children: [
          Ro,
          g.group.icon && /* @__PURE__ */ p("span", { className: `${ft.icon} shrink-0`, children: g.group.icon }),
          /* @__PURE__ */ p("span", { className: "flex-1 truncate", children: g.group.label }),
          Io
        ]
      },
      `group:${g.group.key}`
    );
  }, Ei = (g, P) => {
    var se;
    const ee = J === P, Q = g.source === "leading" ? R : g.source === "footer" ? L : ae;
    return /* @__PURE__ */ A(
      "button",
      {
        type: "button",
        role: "option",
        id: `${$e}-opt-${P}`,
        "aria-selected": !1,
        tabIndex: -1,
        "data-search-action": g.source || "empty",
        "data-search-row": P,
        onMouseDown: (De) => De.preventDefault(),
        onMouseEnter: () => qe(P, "pointer"),
        onClick: () => tn(g),
        style: D,
        className: `w-full text-left rounded flex items-center gap-2 outline-none cursor-pointer select-none ${ft.itemDefault} ${ee ? "ui-item-highlighted" : ""}`,
        children: [
          /* @__PURE__ */ p("span", { className: `${ft.icon} shrink-0`, children: ((se = Q == null ? void 0 : Q[g.actionIndex]) == null ? void 0 : se.icon) || /* @__PURE__ */ p(fi, { className: "w-3.5 h-3.5" }) }),
          /* @__PURE__ */ p("span", { className: "flex-1 truncate", children: g.label })
        ]
      },
      `${g.source || "empty"}:${g.actionIndex}`
    );
  }, Ta = () => /* @__PURE__ */ p("div", { className: "px-3 py-3 text-center", "data-search-empty": !0, children: fe ? fe({ query: ve, close: it }) : /* @__PURE__ */ A(mt, { children: [
    /* @__PURE__ */ p("div", { className: "mx-auto mb-1.5 flex h-7 w-7 items-center justify-center rounded-full bg-zinc-100 text-zinc-400", children: /* @__PURE__ */ p(Yr, { className: "w-3.5 h-3.5" }) }),
    /* @__PURE__ */ p("div", { className: "text-xs font-medium text-zinc-500", children: te || `No matches for “${ve.trim()}”` }),
    /* @__PURE__ */ p("div", { className: "mt-0.5 text-[10px] text-zinc-400", children: pe || "Try a name, phone number, board ID or category." })
  ] }) }, "__empty"), Ir = [];
  for (let g = 0; g < _e.length; g++) {
    const P = _e[g];
    if (P.kind === "group") {
      const ee = [];
      let Q = g + 1;
      for (; Q < _e.length && _e[Q].kind === "item" && _e[Q].hit.item.group === P.group.key; )
        ee.push({ row: _e[Q], index: Q }), Q++;
      Ir.push({ group: P, index: g, items: ee }), g = Q - 1;
    } else P.kind === "item" ? Ir.push({ row: P, index: g }) : Ir.push({ row: P, index: g });
  }
  const Mi = ne || zt ? hi(
    /* @__PURE__ */ A(
      "div",
      {
        ref: yn,
        id: `${$e}-panel`,
        "data-search-panel": !0,
        "data-theme": K,
        role: "listbox",
        "aria-label": a,
        "aria-multiselectable": Ve ? !0 : void 0,
        onPointerEnter: Ao.engage,
        onPointerDown: (g) => {
          g.stopPropagation(), Ao.engage();
        },
        onMouseDown: (g) => g.stopPropagation(),
        onClick: (g) => g.stopPropagation(),
        onPointerLeave: () => {
          Ee.current && qe(-1, "pointer");
        },
        className: "click-outside-ignore ui-menu rounded-lg shadow-xl z-[200] p-1 flex flex-col select-none min-w-0 overflow-hidden pointer-events-auto",
        style: {
          position: "fixed",
          left: bt.left,
          top: bt.top,
          width: W ?? (t === "expandable" ? O : It || void 0),
          minWidth: M,
          maxHeight: bt.maxH,
          visibility: bt.ready ? "visible" : "hidden"
        },
        children: [
          Le && /* @__PURE__ */ A("div", { className: "shrink-0 pb-1", children: [
            C.map((g, P) => Ei(g, P)),
            _e.length > 0 && /* @__PURE__ */ p("div", { className: ft.separator })
          ] }),
          /* @__PURE__ */ A("div", { "data-search-scroller": !0, className: "overflow-y-auto scrollbar-custom flex flex-col min-h-0", children: [
            _e.length === 0 && /* @__PURE__ */ p("div", { className: "px-3 py-3 text-xs text-zinc-400", "data-search-empty": !0, children: fe ? fe({ query: ve, close: it }) : /* @__PURE__ */ p(mt, { children: "Type to search…" }) }),
            Ir.map((g) => {
              if (g.group) {
                const Q = We.has(g.group.group.key), se = g.items || [];
                return /* @__PURE__ */ A(rt.Fragment, { children: [
                  Ca(g.group, we + g.index),
                  ht && /* @__PURE__ */ p(
                    "div",
                    {
                      "data-search-group-items": g.group.group.key,
                      "aria-hidden": !Q,
                      className: "motion-reduce:transition-none",
                      style: {
                        display: "grid",
                        gridTemplateRows: Q ? "1fr" : "0fr",
                        opacity: Q ? 1 : 0,
                        transition: At ? "none" : "grid-template-rows 220ms cubic-bezier(0.32, 0.72, 0, 1), opacity 150ms ease"
                      },
                      children: /* @__PURE__ */ p("div", { className: "overflow-hidden flex flex-col", children: se.map((De) => Ti(De.row, we + De.index, !0)) })
                    }
                  ),
                  !ht && se.map((De) => Ti(De.row, we + De.index, !0))
                ] }, `group:${g.group.group.key}`);
              }
              const P = g.row, ee = we + g.index;
              return P.kind === "empty" ? Ta() : P.kind === "action" ? Ei(P, ee) : P.kind === "item" ? Ti(P, ee) : null;
            })
          ] }),
          re.length > 0 && /* @__PURE__ */ A("div", { className: "shrink-0", children: [
            /* @__PURE__ */ p("div", { className: ft.separator }),
            re.map((g, P) => Ei(g, we + _e.length + P))
          ] }),
          Ve && (k == null ? void 0 : k.footer) !== !1 && /* @__PURE__ */ p(
            Us,
            {
              count: Me.count,
              max: k == null ? void 0 : k.max,
              hiddenCount: (k == null ? void 0 : k.hiddenNote) === !1 ? 0 : Me.hiddenCount,
              clear: (k == null ? void 0 : k.clear) !== !1,
              theme: K,
              onClear: Me.clear,
              hero: (k == null ? void 0 : k.mode) === "live" ? void 0 : {
                label: An,
                onClick: () => {
                  Me.commit(), it();
                },
                disabled: Me.count === 0
              }
            }
          )
        ]
      }
    ),
    Se ?? Ot ?? (Pt == null ? void 0 : Pt.body) ?? document.body
  ) : null;
  return Ce ? /* @__PURE__ */ A(mt, { children: [
    /* @__PURE__ */ p("div", { ref: Ze, "data-search-menu": !0, "data-mode": "hidden", className: "hidden", "aria-hidden": !0 }),
    Mi
  ] }) : t === "inline" ? /* @__PURE__ */ A("div", { ref: Ze, "data-search-menu": !0, "data-mode": t, className: "relative inline-flex", style: { width: "100%" }, children: [
    Sa,
    Mi
  ] }) : /* @__PURE__ */ p(
    To,
    {
      expanded: Ne,
      collapsedWidth: N,
      expandedWidth: O,
      rootRef: Ze,
      "data-search-menu": !0,
      "data-mode": t,
      trigger: oe ? oe({ open: ne, expanded: Ne, toggle: en }) : /* @__PURE__ */ p(
        Bt,
        {
          ref: dt,
          type: "button",
          variant: s,
          size: "minimal",
          theme: K === "dark" ? "dark" : "light",
          icon: tt,
          onClick: en,
          className: `w-full justify-start ${Ne ? "pointer-events-none" : ""} ${l ?? ""}`,
          tabIndex: Ne ? -1 : 0,
          "data-search-trigger": !0,
          children: /* @__PURE__ */ p("span", { className: "min-w-0 truncate", children: r })
        }
      ),
      field: /* @__PURE__ */ A(mt, { children: [
        Na,
        Mi
      ] })
    }
  );
}
function Tn(n, e = "id") {
  return e === "label" ? n.label : n.id;
}
function ka(n, e, t = "id") {
  const r = e.find((i) => Tn(i, t) === n);
  return (r == null ? void 0 : r.label) || n;
}
function ip(n) {
  return n.split(",").map((e) => e.trim()).filter(Boolean);
}
function op(n) {
  const e = n.split(",");
  return (e[e.length - 1] || "").trim();
}
function di(n, e, t = "id") {
  const r = n.trim();
  if (!r) return "";
  const i = e.find((l) => Tn(l, t) === r);
  if (i) return Tn(i, t);
  const o = r.toLowerCase(), s = e.find((l) => l.label.toLowerCase() === o);
  return s ? Tn(s, t) : r;
}
function ys(n, e, t = "id") {
  const r = /* @__PURE__ */ new Set(), i = [];
  for (const o of ip(n)) {
    const s = di(o, e, t);
    !s || r.has(s) || (r.add(s), i.push(s));
  }
  return i;
}
function sp(n, e, t, r, i) {
  if (i) return ys(n, e, t);
  const o = new Set(e.map((l) => Tn(l, t))), s = ys(n, e, t).filter((l) => o.has(l));
  return s.length === 0 && n.trim() !== "" ? [...r] : s;
}
function lp(n, e, t = "id") {
  const r = n.split(",").map((l) => l.trim()).filter(Boolean), i = n.trimEnd().endsWith(",") ? r : r.slice(0, -1), o = /* @__PURE__ */ new Set(), s = [];
  for (const l of i) {
    const a = di(l, e, t);
    !a || o.has(a) || (o.add(a), s.push(a));
  }
  return s;
}
function ap(n, e, t = "id") {
  const r = n.trim();
  if (!r) return !0;
  const i = r.toLowerCase();
  return e.some((o) => Tn(o, t).toLowerCase() === i || o.label.toLowerCase() === i);
}
function cp(n, e, t = "id") {
  const r = new Set(e.map((i) => Tn(i, t)));
  return n.filter((i) => !r.has(i));
}
function bs(n, e, t, r, i) {
  return i ? i([...n], [...e]) : r === "count" ? n.length ? `${n.length} selected` : "" : r === "chips" ? "" : n.map((o) => ka(o, e, t)).join(", ");
}
const up = () => {
};
function ym({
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
  anchoredLabel: y = "Element link anchor",
  placeholder: b = "Select…",
  readOnly: x = !1,
  inputReadOnly: S = !1,
  disabled: E = !1,
  autoFocus: v = !1,
  defaultOpen: T = !1,
  selectAllOnOpen: N = !0,
  uppercase: O = !1,
  allowFreeText: W = !0,
  theme: M,
  className: q = "",
  style: F,
  panelWidth: K,
  panelMinWidth: Z,
  initialQuery: te,
  keepAllRows: pe = !1,
  maxMenuHeight: fe,
  portalTarget: ae,
  autoGrow: R = !1,
  skipComma: $ = !1,
  collapsedWidth: L = 140,
  expandedWidth: ue = 280,
  createLabel: k,
  onCreateItem: Y,
  onExit: he,
  onEscape: Ce,
  onTabExit: U,
  loadItems: Se,
  emptyTitle: oe,
  emptyHint: X,
  sortItems: _,
  max: Re,
  disabledIds: de,
  indicator: $e,
  browse: Fe,
  groupToken: Oe
}) {
  const ve = jt(), Te = M ?? (ve == null ? void 0 : ve.mode) ?? "light", z = Xe(), I = le((j) => Tn(j, i), [i]), ke = ct(() => t.map(I), [t, I]), ne = ct(() => new Map(t.map((j) => [I(j), j])), [t, I]), Ae = le((j) => ka(j, t, i), [t, i]), Ne = ct(() => new Set([...m ?? []].map((j) => j.toLowerCase())), [m]), [xe, nt] = ie(!1), [je, We] = ie(""), [Qe, At] = ie(() => {
    const j = te ?? "";
    return O ? j.toUpperCase() : j;
  }), [B, J] = ie(Qe), [He, Ee] = ie(() => [...n]), [gt, yt] = ie(null), [qe, Ze] = ie(!1), Rt = w(null), dt = w(null), et = w(null), Lt = w(null), St = w(null), Pt = w(n.join("\0")), Ot = w(!1), ft = w(/* @__PURE__ */ new Set()), D = w(!1), G = w(!1), ye = w(!1), ze = w(!1), at = w(0), Tt = w(""), bt = w([...n]), Qt = n.join("\0"), It = ct(
    () => bs(n, t, i, l, a),
    [n, t, i, l, a]
  ), Zt = le((j) => {
    if (u) return u([...j], t);
    if (o === "single") return j[0] ? Ae(j[0]) : "";
    const be = j.map(Ae).join(", ");
    return $ ? be : j.length ? `${be}, ` : "";
  }, [u, t, o, Ae, $]);
  ce(() => {
    xe || (Ee([...n]), bt.current = [...n], Pt.current = Qt);
  }, [Qt, xe]);
  const zt = le(() => {
    if (xe || x || E) return;
    Ot.current = !1, D.current = !0;
    const j = Zt(n);
    Tt.current = j, bt.current = [...n], Ee([...n]), We(j), J(Qe), At(""), nt(!0);
  }, [xe, x, E, n, Zt, Qe]);
  Ge(() => {
    if (!xe) return;
    const j = Rt.current ?? dt.current;
    j && (j.focus(), (j instanceof HTMLInputElement || j instanceof HTMLTextAreaElement) && (o === "single" && N ? j.setSelectionRange(0, j.value.length) : j.setSelectionRange(j.value.length, j.value.length)));
  }, [xe]), Ge(() => {
    if (!ze.current) return;
    ze.current = !1;
    const j = Rt.current;
    j && (j.focus(), j.setSelectionRange(j.value.length, j.value.length));
  }, [je]), Ge(() => {
    if (xe) {
      ye.current = !1;
      return;
    }
    ye.current && (ye.current = !1, s === "morph" && xa(et.current) && va(et.current, dt.current));
  }, [xe, s]), ce(() => {
    (T || v) && zt();
  }, []);
  const cn = o === "single" ? B : op(je), yn = Se ? gt ?? [] : t, bn = ct(
    () => _ ? _(yn, He) : yn,
    [yn, _, He]
  ), _e = cn.trim(), C = !!Y && W && !qe && !!_e && !ap(_e, yn, i);
  ce(() => {
    if (!Se || !xe) return;
    const j = cn.trim();
    if (!j) {
      yt(null), Ze(!1);
      return;
    }
    Ze(!0);
    const be = ++at.current, Ie = setTimeout(() => {
      Se(j).then((xt) => {
        at.current === be && (yt(xt), Ze(!1));
      }).catch(() => {
        at.current === be && (yt([]), Ze(!1));
      });
    }, 400);
    return () => clearTimeout(Ie);
  }, [Se, xe, cn]);
  const re = ct(() => {
    const j = bn.filter((be) => !be.hidden).map((be) => ({
      id: I(be),
      label: be.label,
      group: be.group,
      detail: be.detail,
      icon: be.icon,
      disabled: !!be.disabled || !!(de != null && de.includes(I(be))),
      fields: be.fields,
      keywords: be.keywords,
      rowClassName: be.rowClassName,
      rowStyle: be.rowStyle
    }));
    return C && j.unshift({
      id: _e,
      label: k ? k(_e) : `Add “${_e}”…`,
      keywords: _e,
      checkable: !1,
      tone: "create",
      pinned: !0
    }), j;
  }, [bn, I, de, C, _e, k]), me = le((j) => {
    const be = j.join("\0");
    if (be !== Pt.current) {
      if ($n(j, n)) {
        Pt.current = be;
        return;
      }
      if (Pt.current = be, e(j), Y)
        for (const Ie of cp(j, t, i))
          ft.current.has(Ie) || (ft.current.add(Ie), Y(Ie));
    }
  }, [n, e, Y, t, i]), Le = le((j, be) => {
    !be || !Y || !W || t.some((Ie) => I(Ie) === j) || ft.current.has(j) || (ft.current.add(j), Y(j));
  }, [Y, W, t, I]), we = le((j = !0, be = !1) => {
    if (!D.current || (be && s === "morph" && (ye.current = !0), D.current = !1, x || E)) return;
    if (Ot.current) {
      Ot.current = !1;
      return;
    }
    const Ie = Tt.current, xt = new Set(ke), tt = o === "single" ? (() => {
      const fn = Ie.trim();
      if (!fn) return W ? [] : n;
      const Rn = di(fn, t, i);
      return !W && !xt.has(Rn) ? n : [Rn];
    })() : Ut(
      sp(Ie, t, i, n, W),
      ke
    );
    bt.current = tt, Ee(tt), J(""), nt(!1), me(tt), j && !G.current && (he == null || he());
  }, [x, E, o, t, i, ke, W, n, me, he, s]), Pe = le((j) => {
    nt(j), j || we();
  }, [we]), Ke = le(() => {
    s === "morph" && xe && (ye.current = !0), Ot.current = !0, D.current = !1;
    const j = Zt(n);
    Tt.current = j, bt.current = [...n], Ee([...n]), We(j), J(""), nt(!1), Ce == null || Ce();
  }, [n, Zt, Ce, s, xe]);
  ce(() => {
    var xt;
    if (!xe) return;
    const be = (((xt = et.current) == null ? void 0 : xt.ownerDocument) ?? document).defaultView;
    if (!be) return;
    const Ie = (tt) => {
      tt.key === "Escape" && (tt.preventDefault(), tt.stopImmediatePropagation(), Ke());
    };
    return be.addEventListener("keydown", Ie, !0), () => be.removeEventListener("keydown", Ie, !0);
  }, [xe, Ke]);
  const Be = le((j) => {
    const be = Ut(j, ke), Ie = Zt(be);
    bt.current = be, Tt.current = Ie, Ee(be), ze.current = !0, We(Ie);
  }, [ke, Zt]), ht = le((j) => {
    const be = j.id;
    s === "morph" && (ye.current = !0), D.current = !1;
    const Ie = Ae(be);
    bt.current = [be], Tt.current = Ie, Ee([be]), We(Ie), J(""), nt(!1), me([be]), G.current || he == null || he();
  }, [Ae, me, he, s]), Jt = (j) => {
    var be, Ie, xt, tt;
    if (j.key === "Escape") {
      j.preventDefault(), Ke();
      return;
    }
    if (j.key === "Tab") {
      if (U) {
        if (j.preventDefault(), o === "single" && xe) {
          G.current = !0;
          const fn = (be = St.current) == null ? void 0 : be.activateHighlighted();
          if (G.current = !1, fn) {
            U(Rt.current ?? void 0);
            return;
          }
        }
        xe && we(!1, !0), U(Rt.current ?? void 0);
        return;
      }
      if (o === "single" && xe) {
        G.current = !0;
        const fn = (Ie = St.current) == null ? void 0 : Ie.activateHighlighted();
        if (G.current = !1, fn) {
          he == null || he();
          return;
        }
      }
      xe && we(!1, !0), he == null || he();
      return;
    }
    if (j.key === "ArrowDown" || j.key === "ArrowUp") {
      if (j.preventDefault(), !xe) {
        zt();
        return;
      }
      (xt = St.current) == null || xt.moveHighlight(j.key === "ArrowDown" ? 1 : -1);
      return;
    }
    if (j.key === "Enter") {
      if (j.preventDefault(), j.stopPropagation(), on(j) || xe && ((tt = St.current) != null && tt.activateHighlighted())) return;
      we(!0, !0);
      return;
    }
  }, Ve = (j) => {
    var Ie;
    const be = O ? j.target.value.toUpperCase() : j.target.value;
    if (Tt.current = be, We(be), o === "single" && J(be), xe || (D.current = !0, Ot.current = !1, nt(!0)), o === "multiple") {
      const xt = Ut(lp(be, t, i), ke);
      bt.current = xt, Ee(xt), (Ie = St.current) == null || Ie.setSelection(xt);
    }
  }, xn = () => {
    if (D.current) {
      if (Ot.current) {
        Ot.current = !1;
        return;
      }
      we();
    }
  }, Wt = le((j, be) => {
    const Ie = ne.get(j.id);
    if (!Ie)
      return /* @__PURE__ */ A(mt, { children: [
        /* @__PURE__ */ p(fi, { className: "h-3.5 w-3.5 shrink-0" }),
        /* @__PURE__ */ p("span", { className: "flex-1 truncate", children: j.label })
      ] });
    const xt = !!m && (i === "label" ? Ne.has(Ie.label.toLowerCase()) : m.has(I(Ie))), tt = (f == null ? void 0 : f(Ie)) ?? Ie.badge ?? null;
    return /* @__PURE__ */ A(mt, { children: [
      d ? d(Ie, be.checked) : /* @__PURE__ */ A(mt, { children: [
        Ie.icon && /* @__PURE__ */ p("span", { className: "shrink-0 [&>svg]:h-3.5 [&>svg]:w-3.5", children: Ie.icon }),
        /* @__PURE__ */ p("span", { className: "flex-1 truncate", children: Ie.label }),
        tt && /* @__PURE__ */ p("span", { className: "shrink-0 text-[10px] text-[color:var(--ui-text-faint)]", children: tt }),
        h == null ? void 0 : h(Ie)
      ] }),
      xt && /* @__PURE__ */ p("span", { className: "shrink-0 inline-flex", title: y, "aria-label": y, children: /* @__PURE__ */ p(Fa, { className: "h-3.5 w-3.5 text-amber-500" }) })
    ] });
  }, [ne, m, Ne, i, I, f, d, h, y]), Nt = /* @__PURE__ */ p(
    rp,
    {
      ref: St,
      mode: "inline",
      hideTrigger: !0,
      open: xe,
      onOpenChange: Pe,
      anchorRef: s === "morph" ? Lt : et,
      items: re,
      groups: r,
      query: cn,
      onSelect: ht,
      closeOnSelect: o === "single",
      selectedId: o === "single" && He[0] !== void 0 ? di(He[0], t, i) : void 0,
      multiple: o === "multiple" ? {
        selectedIds: He,
        mode: "live",
        onDraftChange: Be,
        onToggle: Le,
        onCommit: up,
        max: Re,
        disabledIds: de,
        indicator: $e,
        groupToken: Oe
      } : void 0,
      openOnFocus: !1,
      autoFocus: !1,
      highlightOnOpen: o === "single",
      browseAll: r.length === 0,
      browseExpanded: r.length > 0 && (Fe ?? "open") === "open",
      expandableGroups: r.length > 0 && Fe === "accordion",
      groupExpandMode: "single",
      renderItem: Wt,
      emptyTitle: qe ? "Searching…" : oe,
      emptyHint: qe ? "Fetching matching records." : X,
      theme: Te,
      panelWidth: K,
      panelMinWidth: Z,
      keepAllRows: pe,
      maxMenuHeight: fe,
      portalTarget: ae
    }
  ), Me = s === "chip", qt = s === "wrap", An = !Me && !qt && R, it = !xe && !It, un = xe ? je : It, Kt = {
    ref: Rt,
    /* Chip: the INPUT holds the committed keys (cast reads "1") while the
       overlay renders the resolved face ("1. GEORGE") — the old
       EntityDropdown's transparent-input contract. */
    value: xe ? je : Me ? n.join(", ") : It,
    disabled: E,
    readOnly: S,
    placeholder: "",
    onFocus: zt,
    onClick: zt,
    onChange: Ve,
    onBlur: xn,
    onKeyDown: Jt,
    autoComplete: "off",
    spellCheck: !1
  }, dn = H(5, 7, z), en = H(9, 12, z), ur = H(12, 14, z);
  if (s === "button") {
    const j = (tt) => Jt(tt), be = xe ? He : n, Ie = bs(be, t, i, l, a), xt = !Ie;
    return /* @__PURE__ */ A(
      "div",
      {
        ref: et,
        "data-picker-field": !0,
        className: `relative ${q}`,
        style: F,
        onMouseDown: (tt) => tt.stopPropagation(),
        onContextMenu: (tt) => {
          tt.preventDefault(), tt.stopPropagation();
        },
        children: [
          c ? /* @__PURE__ */ p("span", { className: "pointer-events-none flex w-full min-w-0 items-center", children: c({ values: [...be], items: t, display: Ie, open: xe, toggle: zt }) }) : /* @__PURE__ */ A(
            Bt,
            {
              ref: dt,
              variant: "outline",
              theme: Te === "dark" ? "dark" : "light",
              disabled: E,
              onClick: x ? void 0 : () => xe ? we() : zt(),
              onKeyDown: j,
              "data-state": xe ? "open" : "closed",
              "aria-haspopup": "listbox",
              "aria-expanded": xe,
              className: "w-full justify-between gap-2",
              children: [
                l === "chips" && be.length > 0 ? /* @__PURE__ */ p("span", { className: "flex min-w-0 flex-1 flex-wrap items-center gap-1 overflow-hidden", children: be.map((tt) => /* @__PURE__ */ p(
                  "span",
                  {
                    className: "inline-flex items-center rounded border border-[color:var(--ui-border)] bg-[var(--ui-card-bg)] px-1.5 py-0.5 text-[10px] text-[color:var(--ui-text)]",
                    children: Ae(tt)
                  },
                  tt
                )) }) : /* @__PURE__ */ p("span", { className: `min-w-0 flex-1 truncate text-left ${xt ? "italic text-[color:var(--ui-text-faint)]" : ""}`, children: Ie || b }),
                /* @__PURE__ */ p(Nn, { className: "h-3 w-3 shrink-0 text-[color:var(--ui-text-faint)]" })
              ]
            }
          ),
          Nt
        ]
      }
    );
  }
  if (s === "morph")
    return /* @__PURE__ */ p(
      To,
      {
        expanded: xe,
        collapsedWidth: L,
        expandedWidth: ue,
        rootRef: et,
        "data-picker-field": !0,
        className: q,
        style: F,
        trigger: c ? c({ values: [...n], items: t, display: It, open: xe, toggle: zt }) : (
          /* The collapsed face IS the chip: one trigger recipe for both
             faces, so a morph picker matches every other value field. */
          /* @__PURE__ */ A(
            "button",
            {
              type: "button",
              disabled: E,
              tabIndex: xe ? -1 : 0,
              onClick: zt,
              className: "ui-press flex w-full cursor-pointer select-none items-center justify-between gap-2 rounded-[var(--ui-radius-btn)] border border-[color:var(--ui-border-strong)] bg-[var(--ui-panel-bg)] text-left outline-none transition-colors hover:border-[color:var(--ui-input-focus-border)] disabled:cursor-default disabled:opacity-50",
              style: { padding: `${dn}px ${en}px`, fontSize: ur },
              children: [
                /* @__PURE__ */ p("span", { className: `min-w-0 flex-1 truncate ${it ? "italic text-[color:var(--ui-text-muted)]" : ""}`, children: It || b }),
                /* @__PURE__ */ p(Nn, { className: "pointer-events-none h-3 w-3 shrink-0 text-[color:var(--ui-text-faint)]" })
              ]
            }
          )
        ),
        field: /* @__PURE__ */ A("div", { ref: Lt, className: "relative h-full", children: [
          /* @__PURE__ */ p(
            "input",
            {
              ...Kt,
              tabIndex: xe ? 0 : -1,
              className: `${ti("sm")} h-full w-full`
            }
          ),
          Nt
        ] })
      }
    );
  const dr = Me ? H(5, 7, z) : 0, tn = Me ? H(9, 12, z) : 0;
  return x ? /* @__PURE__ */ p(
    "div",
    {
      ref: et,
      "data-picker-field": !0,
      className: `relative ${Me ? "flex w-full items-center gap-1.5 rounded border border-[color:var(--ui-border-strong)] bg-[var(--ui-panel-bg)] text-left" : qt ? "min-h-[1lh] w-full pb-[1lh]" : "h-[1lh] w-full"} ${q}`,
      style: Me ? { padding: `${dr}px ${tn}px`, fontSize: H(12, 14, z), ...F } : F,
      children: /* @__PURE__ */ p(
        "input",
        {
          readOnly: !0,
          tabIndex: -1,
          value: It,
          className: Me ? "w-full min-w-0 bg-transparent outline-none" : "absolute inset-0 h-full w-full bg-transparent text-inherit outline-none",
          style: { color: "inherit", caretColor: "transparent" }
        }
      )
    }
  ) : /* @__PURE__ */ A(
    "div",
    {
      ref: et,
      "data-picker-field": !0,
      className: `relative ${Me ? "ui-press flex w-full items-center gap-1.5 rounded-[var(--ui-radius-btn)] border border-[color:var(--ui-border-strong)] bg-[var(--ui-panel-bg)] text-left outline-none focus-within:border-[color:var(--ui-input-focus-border)]" : qt ? "min-h-[1lh] w-full pb-[1lh]" : An ? "w-max max-w-[400px] min-w-[72px]" : "h-[1lh] w-full"} ${q}`,
      style: Me ? { padding: `${dr}px ${tn}px`, fontSize: ur, ...F } : F,
      onMouseDown: (j) => j.stopPropagation(),
      onContextMenu: (j) => {
        j.preventDefault(), j.stopPropagation();
      },
      onAuxClick: zt,
      children: [
        Me && c ? /* @__PURE__ */ p("span", { className: "pointer-events-none flex min-w-0 flex-1 items-center", children: c({ values: [...n], items: t, display: It, open: xe, toggle: zt }) }) : l === "chips" && !xe ? /* @__PURE__ */ A("span", { className: "flex min-w-0 flex-1 flex-wrap items-center gap-1", children: [
          n.map((j) => /* @__PURE__ */ p(
            "span",
            {
              className: "inline-flex items-center rounded border border-[color:var(--ui-border)] bg-[var(--ui-card-bg)] px-1.5 py-0.5 text-[10px] text-[color:var(--ui-text)]",
              children: Ae(j)
            },
            j
          )),
          n.length === 0 && /* @__PURE__ */ p("span", { className: "italic text-[color:var(--ui-text-muted)]", children: b })
        ] }) : /* @__PURE__ */ p(
          "span",
          {
            className: `pointer-events-none text-left ${Me ? "min-w-0 flex-1 truncate" : qt ? "block whitespace-pre-wrap break-words leading-relaxed" : "absolute inset-y-0 inset-x-0 flex items-center truncate whitespace-nowrap"} ${it ? "italic text-[color:var(--ui-text-muted)]" : ""}`,
            children: un || b
          }
        ),
        qt ? /* @__PURE__ */ p(
          "textarea",
          {
            ...Kt,
            rows: 1,
            className: "absolute inset-0 h-full w-full resize-none overflow-hidden whitespace-pre-wrap break-words bg-transparent text-transparent outline-none",
            style: { caretColor: "#2563eb", color: "transparent" }
          }
        ) : /* @__PURE__ */ p(
          "input",
          {
            ...Kt,
            className: An ? "block w-full bg-transparent text-transparent outline-none" : "absolute inset-0 h-full w-full bg-transparent text-transparent outline-none",
            style: An ? { fieldSizing: "content", width: "auto", minWidth: 72, maxWidth: 400, caretColor: "#2563eb", color: "transparent" } : Me ? { caretColor: "#2563eb", color: "transparent", paddingLeft: tn, paddingRight: tn + 16 } : { caretColor: "#2563eb", color: "transparent" }
          }
        ),
        Me && /* @__PURE__ */ p(Nn, { className: "pointer-events-none h-3 w-3 shrink-0 text-[color:var(--ui-text-faint)]" }),
        Nt
      ]
    }
  );
}
export {
  Bt as Button,
  mm as CardSection,
  so as CheckMark,
  Oc as Checkbox,
  Xp as Checklist,
  am as ChromeHeader,
  lm as ContentRow,
  Bp as ContextMenu,
  _p as ContextMenuDivider,
  Hp as ContextMenuItem,
  jp as ContextMenuSub,
  Os as DROPDOWN_MAX_HEIGHT,
  Gp as DatePicker,
  Kp as DialogProvider,
  nl as DropdownItem,
  xi as DropdownMenu,
  Qc as DropdownSubmenu,
  lo as DropdownThemeContext,
  qh as FONTS,
  Zp as FloatingChrome,
  Up as FloatingToggle,
  Vh as FontMenu,
  hm as FormatToolbar,
  Ye as IS_COARSE,
  vc as IS_TOUCH_CAPABLE,
  Fp as ItemManagerDropdown,
  Jp as LongPressMenuProvider,
  En as MORPH_EASE,
  Mt as MORPH_MS,
  to as MORPH_OPACITY_MS,
  Rr as MenuHighlightContext,
  Zs as MenuSearchContext,
  eu as Modal,
  Wp as ModalFooter,
  Pr as ModalFooterButton,
  gm as MorphActionField,
  Zh as MorphSearchField,
  Js as NO_SELECTION_IDS,
  pm as NumberInput,
  ym as PickerField,
  Mp as PopoutWindowContext,
  fm as RICH_TEXT_STATE_IDLE,
  Qp as RadioList,
  Wh as RichTextEditor,
  Uh as SCRUB_PX_PER_STEP,
  rp as SearchMenu,
  sm as SectionHeader,
  om as Seg,
  ei as SelectionCheck,
  Vs as SelectionContext,
  Us as SelectionFooter,
  cm as StructureControls,
  uo as SubmenuContext,
  zp as TAB_PILL,
  Tu as TB_BTN,
  Or as TB_BTN_ICON,
  Eu as TB_DANGER,
  al as TB_DIVIDER,
  Mu as TB_INPUT,
  im as TB_NUM,
  Ru as TB_PICKER,
  em as TB_ROW_LABEL,
  Au as TB_SEG,
  tm as TB_TOGGLE,
  rm as TB_TOGGLE_OFF,
  nm as TB_TOGGLE_ON,
  Ys as TabFace,
  Pp as ThemeProvider,
  Op as ThemeScope,
  Ph as Token,
  Lh as TokenChipView,
  zr as ToolButton,
  Kn as Tooltip,
  no as ZOOM_FROM,
  np as buildSearchMenuRows,
  Rc as buttonCloudOf,
  Co as clampNumber,
  Nc as cloneOverlayClose,
  H as coarsePx,
  Lc as countHidden,
  dm as escapeHtml,
  bs as formatPickerValues,
  Es as getCoarseScale,
  yi as getDropdownClasses,
  $p as getHardwareKeyboard,
  Dp as getLastPointerType,
  Po as groupSelectionState,
  ap as hasPickerMatch,
  ti as inputCls,
  on as isImeConfirm,
  cu as isInteractiveElement,
  Ap as isPhoneViewport,
  _i as isTouchLike,
  op as lastPickerSegment,
  tp as matchSearchItem,
  Ws as menuAttributesOf,
  gi as menuThemeOf,
  Ds as nearestOverlayOrigin,
  ya as normalizeSpaces,
  Ut as orderByCatalogue,
  Gn as overlayMorphEnabled,
  ep as parseSearchTags,
  lp as pickerCommittedKeys,
  Tn as pickerItemKey,
  ka as pickerItemLabel,
  ip as pickerSegments,
  Sc as playOverlayClose,
  kc as playOverlayOpen,
  hs as preprocessTokenHtml,
  di as resolvePickerSegment,
  ys as resolvePickerText,
  mn as revealRowInScroller,
  Ps as safeAreaInsets,
  $n as sameSelection,
  Ih as sanitizeRichText,
  Gh as scrubbedValue,
  wa as searchMenuContent,
  Ac as segModeOf,
  Rp as setCoarseScale,
  Lo as setSelected,
  Yh as steppedValue,
  um as stripRichText,
  Dh as stripTokenWrappers,
  $c as toggleSelected,
  cp as unknownPickerValues,
  Ip as useCoarse,
  ro as useCoarseItemTap,
  Xe as useCoarseScale,
  Cn as useCoarseSize,
  eo as useCurrentDocument,
  Ar as useCurrentWindow,
  qp as useDialog,
  zs as useDropdownPosition,
  Gs as useDropdownTheme,
  Lp as useHardwareKeyboard,
  il as useInputSize,
  co as useItemSize,
  jt as useKitTheme,
  wc as useLastPointerType,
  Vp as useLongPressOptOut,
  fo as useMenuHighlight,
  Yc as useMenuSearch,
  mi as useOverlayMorph,
  Zi as usePopoutWindow,
  lr as usePortalTarget,
  qs as useRevealRowOnOpen,
  Ks as useSelection,
  Pc as useSelectionContext,
  Cu as useSlidingPill,
  Yp as useTouchMode,
  Ls as visualViewportBox
};
