"use client";
import { jsx as p, jsxs as I, Fragment as vt } from "react/jsx-runtime";
import ht, { useContext as Tn, createContext as En, useState as ne, useEffect as ce, useRef as S, useCallback as Q, useLayoutEffect as st, useMemo as Ye, useId as Gr, useImperativeHandle as Cc } from "react";
import * as at from "@radix-ui/react-dropdown-menu";
import { Minus as Pa, Check as Lr, Search as Xr, X as ir, Pencil as za, CopyPlus as Nc, Trash2 as Mo, RotateCcw as Qr, Plus as Zi, ChevronRight as Oi, ChevronLeft as Tc, ArrowUp as Oa, ArrowDown as Fa, ChevronDown as Sn, Underline as Ba, Strikethrough as Ha, RemoveFormatting as Ka, Link as _a, ChevronUp as ja, GripVertical as Wa, Info as qa, Anchor as Va, Eye as Di, Lock as Ya, PinOff as Ja, Pin as Ua, Columns3 as Ec } from "lucide-react";
import { computePosition as Ga, offset as Mc, flip as Ac, shift as Ic, size as Xa, useFloating as Qa, autoUpdate as Za } from "@floating-ui/react-dom";
import * as Xn from "@radix-ui/react-dialog";
import { createPortal as eo, flushSync as eu } from "react-dom";
import { mergeAttributes as tu, ReactNodeViewRenderer as nu, NodeViewWrapper as ru, useEditor as iu, EditorContent as ou } from "@tiptap/react";
import { PluginKey as Nn, Plugin as Pn, Selection as xr, TextSelection as bn, NodeSelection as Nr, AllSelection as su } from "@tiptap/pm/state";
import { DecorationSet as xi, Decoration as cu } from "@tiptap/pm/view";
import lu from "@tiptap/starter-kit";
import au from "@tiptap/extension-placeholder";
import { TextStyle as uu, FontFamily as du, FontSize as fu } from "@tiptap/extension-text-style";
import hu from "@tiptap/extension-color";
import pu from "@tiptap/extension-link";
import mu from "@tiptap/extension-underline";
import gu from "@tiptap/suggestion";
import { Mention as yu } from "@tiptap/extension-mention";
import { createRoot as bu } from "react-dom/client";
const vu = "[data-modal-stack]", xu = 'a[href], button, input, select, textarea, [tabindex], [contenteditable="true"], [role="button"], [role="link"], [role="menuitem"], [role="option"], [role="checkbox"], [role="radio"], [role="switch"], [role="tab"]', Ao = 'a[href], button:not(:disabled), input:not(:disabled), select:not(:disabled), textarea:not(:disabled), [tabindex]:not([tabindex="-1"]), [contenteditable="true"]', wu = 2, ku = 4, Fi = /* @__PURE__ */ new WeakMap();
function Bi(n) {
  if (!n || typeof n != "object") return !1;
  const e = n;
  return e.nodeType === 1 && typeof e.closest == "function" && typeof e.querySelectorAll == "function" && !!e.ownerDocument;
}
function ln(n) {
  if (!Bi(n)) return !1;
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
function Dn(n) {
  var r;
  if (!ln(n) || !n.isConnected) return !1;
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
  if (!Dn(n)) return !1;
  try {
    n.focus();
  } catch {
    return !1;
  }
  return e.activeElement === n;
}
function Zr(n) {
  if (!ln(n) || !n.isConnected) return { next: [], prev: [] };
  const e = n.ownerDocument, t = Array.from(e.querySelectorAll(Ao)).filter((o) => ln(o) && o !== n && !n.contains(o) && Dn(o)), r = [], i = [];
  for (const o of t) {
    const s = n.compareDocumentPosition(o);
    s & ku ? r.push(o) : s & wu && i.unshift(o);
  }
  return { next: r, prev: i };
}
function Su(n) {
  let e = null;
  if (Bi(n))
    e = n;
  else if (n && typeof n == "object") {
    const r = n.parentElement;
    Bi(r) && (e = r);
  }
  if (!e) return null;
  const t = e.closest(xu);
  return ln(t) ? t : ln(e) ? e : null;
}
function Cu(n) {
  return Fi.get(n);
}
function Nu() {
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
  let e = n ? Cu(n) : void 0;
  if (e || (e = Nu(), n && Fi.set(n, e)), !n || typeof n.addEventListener != "function" || e.installed) return e;
  e.installed = !0;
  const t = (c) => ({
    el: c,
    seq: ++e.seq,
    ...Zr(c)
  }), r = (c) => {
    e.lastRestore = null;
    const l = Su(c.target);
    e.pointer = l ? t(l) : null;
  }, i = (c) => {
    const l = c.target;
    ln(l) && l !== n.body && (e.lastRestore = null, e.focused = t(l));
  }, o = () => Tu(n);
  n.addEventListener("pointerdown", r, !0), n.addEventListener("click", r, !0), n.addEventListener("focusin", i, !0);
  const s = n.defaultView;
  return s == null || s.addEventListener("pagehide", o), s == null || s.addEventListener("beforeunload", o), e.cleanup = () => {
    n.removeEventListener("pointerdown", r, !0), n.removeEventListener("click", r, !0), n.removeEventListener("focusin", i, !0), s == null || s.removeEventListener("pagehide", o), s == null || s.removeEventListener("beforeunload", o);
  }, e;
}
function Tu(n) {
  var t;
  if (!n) return;
  const e = Fi.get(n);
  if (e)
    try {
      (t = e.cleanup) == null || t.call(e);
    } finally {
      e.cleanup = null, e.installed = !1, e.pointer = null, e.focused = null, e.lastRestore = null, Fi.delete(n);
    }
}
typeof document < "u" && li(document);
function Eu(n, e) {
  var d, f;
  const t = li(n), r = (h) => ln(h) && ln(e) && e.contains(h), i = ln(n.activeElement) && !r(n.activeElement) ? n.activeElement : null, o = i && Dn(i) ? i : null, s = i ? ((d = t.focused) == null ? void 0 : d.el) === i ? t.focused.seq : ((f = t.pointer) == null ? void 0 : f.el) === i ? t.pointer.seq : 0 : 0, c = [t.pointer, t.focused].filter((h) => !!h && !r(h.el)).sort((h, m) => m.seq - h.seq)[0];
  let l = null, u = [], a = [];
  return c && c.seq > s ? Dn(c.el) ? (l = c.el, { next: u, prev: a } = Zr(l)) : (u = c.next, a = c.prev) : o ? (l = o, { next: u, prev: a } = Zr(l)) : c && (u = c.next, a = c.prev), { doc: n, opener: l, next: u, prev: a, openSeq: ++t.openSeq };
}
function Mu(n, e) {
  const t = n.doc, r = li(t), i = ln(t.activeElement) ? t.activeElement : null, o = !!i && Bi(e) && e.contains(i), s = i && !o && Dn(i) ? i : null;
  if (s) {
    const f = r.lastRestore;
    if (!(!!f && f.el === s && n.openSeq < f.openSeq)) return "kept";
  }
  const c = (f) => (r.lastRestore = { el: f, openSeq: n.openSeq }, "restored");
  if (Gn(n.opener, t)) return c(n.opener);
  for (const f of n.next)
    if (Gn(f, t)) return c(f);
  for (const f of n.prev)
    if (Gn(f, t)) return c(f);
  const l = Array.from(t.querySelectorAll(vu)).filter((f) => ln(f) && f.getAttribute("data-state") === "open" && !!f.ownerDocument && f.ownerDocument === t), u = l[l.length - 1] ?? null;
  if (u) {
    const f = Array.from(u.querySelectorAll(Ao)).find(Dn) ?? null;
    if (Gn(f, t)) return c(f);
    if (Dn(u) && Gn(u, t)) return c(u);
  }
  const a = t.querySelector('main, [role="main"]');
  if (ln(a) && Dn(a)) {
    if (Gn(a, t)) return c(a);
    const f = a.hasAttribute("tabindex");
    f || a.setAttribute("tabindex", "-1");
    let h = !1;
    try {
      a.focus(), h = t.activeElement === a;
    } catch {
      h = !1;
    }
    if (h)
      return f || a.addEventListener("blur", () => a.removeAttribute("tabindex"), { once: !0 }), c(a);
    f || a.removeAttribute("tabindex");
  }
  const d = Array.from(t.querySelectorAll(Ao)).find(Dn) ?? null;
  return Gn(d, t) ? c(d) : "none";
}
const _o = En(null), Au = _o.Provider;
function Iu({ value: n, children: e }) {
  return n != null && n.document && li(n.document), /* @__PURE__ */ p(Au, { value: n, children: e });
}
const pg = Object.assign(_o, {
  Provider: Iu
});
function jo() {
  const n = Tn(_o);
  return n != null && n.document && li(n.document), n;
}
function Pr() {
  const n = jo();
  return n ? n.document.body : null;
}
function Wo() {
  const n = jo();
  return n ? n.document : typeof document < "u" ? document : null;
}
function ai() {
  return jo() ?? (typeof window < "u" ? window : null);
}
const zr = typeof window < "u", Je = zr && window.matchMedia("(pointer: coarse)").matches, Ru = zr && (window.matchMedia("(any-pointer: coarse)").matches || navigator.maxTouchPoints > 0);
function mg() {
  return zr && window.matchMedia("(max-width: 600px)").matches;
}
let to = 0.5;
const ei = /* @__PURE__ */ new Set();
function gg(n) {
  to = Math.max(0, Math.min(1, n)), ei.forEach((e) => e());
}
function Rc() {
  return to;
}
function yg() {
  const [, n] = ne(0);
  return ce(() => {
    const e = () => n((t) => t + 1);
    return ei.add(e), () => {
      ei.delete(e);
    };
  }, []), Je && to > 0;
}
function ut() {
  const [, n] = ne(0);
  return ce(() => {
    const e = () => n((t) => t + 1);
    return ei.add(e), () => {
      ei.delete(e);
    };
  }, []), to;
}
function Y(n, e, t) {
  return Je ? Math.round(n + (e - n) * t) : n;
}
function jn(n, e) {
  const t = ut();
  return Je && t > 0 ? {
    padding: `${Y(n.py, e.py, t)}px ${Y(n.px, e.px, t)}px`,
    fontSize: `${Y(n.fs, e.fs, t)}px`
  } : { padding: `${n.py}px ${n.px}px`, fontSize: `${n.fs}px` };
}
function Dc() {
  const n = ut(), e = Je && n > 0;
  return {
    box: e ? Y(28, 36, n) : 20,
    icon: e ? Y(16, 20, n) : 14
  };
}
function Io(n) {
  return n === "touch" || n === "pen";
}
let gr = null;
const Ro = /* @__PURE__ */ new Set();
zr && window.addEventListener("pointerdown", (n) => {
  gr = n.pointerType, Ro.forEach((e) => e());
}, !0);
function bg() {
  return gr;
}
function Du() {
  const [, n] = ne(0), e = S(gr);
  return ce(() => {
    const t = () => {
      e.current !== gr && (e.current = gr, n((r) => r + 1));
    };
    return Ro.add(t), () => {
      Ro.delete(t);
    };
  }, []), gr;
}
const $c = ["(any-hover: hover)", "(any-pointer: fine)"];
function Lc() {
  return zr ? $c.some((n) => window.matchMedia(n).matches) : !1;
}
let Hi = Lc();
const Do = /* @__PURE__ */ new Set();
function Is(n) {
  Hi !== n && (Hi = n, Do.forEach((e) => e()));
}
var Sc;
if (zr) {
  const n = () => Is(Lc());
  for (const s of $c) {
    const c = window.matchMedia(s);
    (Sc = c.addEventListener) == null || Sc.call(c, "change", n);
  }
  window.addEventListener("focus", n), document.addEventListener("visibilitychange", n);
  const e = window.setInterval(() => {
    document.visibilityState === "visible" && n();
  }, 2e3);
  window.addEventListener("pagehide", () => window.clearInterval(e)), window.addEventListener("keydown", (s) => {
    s.isComposing || s.keyCode !== 229 && (s.key === "Enter" || s.key === "Backspace" || s.key === "Process" || s.key === "Unidentified" || Is(!0));
  });
  let t = null, r = null;
  const i = "__penClick", o = /* @__PURE__ */ new Set(["color", "file", "date", "datetime-local", "month", "time", "week"]);
  window.addEventListener("pointerdown", (s) => {
    s.pointerType !== "pen" || s.button !== 0 || (t = { x: s.clientX, y: s.clientY });
  }, !0), window.addEventListener("pointerup", (s) => {
    if (s.pointerType !== "pen") return;
    const c = t;
    if (t = null, !c || Math.hypot(s.clientX - c.x, s.clientY - c.y) > 8) return;
    const l = s.target;
    if (!l || !l.isConnected) return;
    if (l instanceof HTMLInputElement && o.has(l.type)) {
      try {
        l.showPicker();
      } catch {
      }
      return;
    }
    const u = new MouseEvent("click", { bubbles: !0, cancelable: !0, view: window });
    u[i] = !0, r = { x: s.clientX, y: s.clientY, time: Date.now() }, l.dispatchEvent(u);
  }, !0), window.addEventListener("click", (s) => {
    s[i] || r && Date.now() - r.time < 1e3 && Math.hypot(s.clientX - r.x, s.clientY - r.y) < 12 && (s.preventDefault(), s.stopPropagation());
  }, !0);
}
function vg() {
  return Hi;
}
function xg() {
  const [, n] = ne(0);
  return ce(() => {
    const e = () => n((t) => t + 1);
    return Do.add(e), () => {
      Do.delete(e);
    };
  }, []), Hi;
}
const Vt = 220, qn = "cubic-bezier(0.32, 0.72, 0, 1)", qo = 170, Vo = 0.94;
function Pc(n, e) {
  return `translate(${e.left - n.left}px, ${e.top - n.top}px) scale(${e.width / n.width}, ${e.height / n.height})`;
}
function wr(n) {
  return n === !1 || typeof window > "u" ? !1 : !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
function Ki(n, e, t, r) {
  const i = ++n.current, o = e.getBoundingClientRect();
  e.style.transition = "none", e.style.transform = Pc(o, t), e.style.transformOrigin = "0 0", e.getBoundingClientRect(), requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      n.current === i && (e.style.transition = `transform ${Vt}ms ${qn}, opacity 180ms ease`, e.style.transform = "none", window.setTimeout(() => {
        n.current === i && (e.style.transition = "", e.style.transform = "", e.style.transformOrigin = "", r == null || r());
      }, Vt + 80));
    });
  });
}
function zc(n, e) {
  const t = e.left + e.width / 2, r = e.top + e.height / 2;
  return {
    x: t < n.left ? 0 : t > n.left + n.width ? 1 : 0.5,
    y: r < n.top ? 0 : r > n.top + n.height ? 1 : 0.5
  };
}
function Oc(n, e) {
  const t = (e == null ? void 0 : e()) ?? null;
  if (!t) return { x: 0.5, y: 0.5 };
  const r = n.getBoundingClientRect();
  return zc({ left: r.left, top: r.top, width: r.width, height: r.height }, t);
}
function $u(n, e, t, r) {
  const i = ++n.current;
  e.style.visibility = "", e.style.pointerEvents = "", e.style.transition = "none", e.style.transformOrigin = "50% 50%", e.style.transform = `scale(${Vo})`, e.style.opacity = "0", e.getBoundingClientRect(), requestAnimationFrame(() => {
    n.current === i && requestAnimationFrame(() => {
      if (n.current !== i) return;
      const o = Oc(e, t);
      e.style.transformOrigin = `${o.x * 100}% ${o.y * 100}%`, e.style.transition = `transform ${Vt}ms ${qn}, opacity ${qo}ms ease`, e.style.transform = "none", e.style.opacity = "", window.setTimeout(() => {
        n.current === i && (e.style.transition = "", e.style.transform = "", e.style.transformOrigin = "", e.style.opacity = "", r == null || r());
      }, Vt + 60);
    });
  });
}
function Lu(n, e, t, r) {
  const i = ++n.current, o = { transition: e.style.transition, transform: e.style.transform, transformOrigin: e.style.transformOrigin, opacity: e.style.opacity, pointerEvents: e.style.pointerEvents, visibility: e.style.visibility }, s = Oc(e, t);
  e.style.transition = `transform ${Vt}ms ${qn}, opacity ${qo}ms ease`, e.style.transformOrigin = `${s.x * 100}% ${s.y * 100}%`, e.style.transform = `scale(${Vo})`, e.style.opacity = "0", e.style.pointerEvents = "none", window.setTimeout(() => {
    n.current === i && (e.style.visibility = "hidden", r == null || r(), requestAnimationFrame(() => {
      n.current !== i || e.isConnected || (e.style.transition = o.transition, e.style.transform = o.transform, e.style.transformOrigin = o.transformOrigin, e.style.opacity = o.opacity, e.style.pointerEvents = o.pointerEvents, e.style.visibility = o.visibility);
    }));
  }, Vt + 60);
}
function Pu(n, e, t) {
  const r = n.cloneNode(!0), i = n.getBoundingClientRect(), o = i.width > 0 || i.height > 0 ? i : t ?? i;
  r.setAttribute("data-morph-clone", ""), r.setAttribute("aria-hidden", "true"), r.style.pointerEvents = "none", r.style.position = "fixed", r.style.left = `${o.left}px`, r.style.top = `${o.top}px`, r.style.margin = "0", r.style.visibility = "visible", r.style.transition = "none";
  const s = (e == null ? void 0 : e()) ?? null, c = s ? zc({ left: o.left, top: o.top, width: o.width, height: o.height }, s) : { x: 0.5, y: 0.5 };
  r.style.transformOrigin = `${c.x * 100}% ${c.y * 100}%`, n.ownerDocument.body.appendChild(r), r.getBoundingClientRect(), requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      r.isConnected && (r.style.transition = `transform ${Vt}ms ${qn}, opacity ${qo}ms ease`, r.style.transform = `scale(${Vo})`, r.style.opacity = "0", window.setTimeout(() => {
        r.isConnected && r.remove();
      }, Vt + 60));
    });
  });
}
function no(n) {
  const e = S(null), [t, r] = ne(!1), i = S(null), o = S(0), s = Q((m) => {
    if (n.ref && (n.ref.current = m), m) {
      o.current = 0, e.current = m;
      const b = m.getBoundingClientRect();
      (b.width > 0 || b.height > 0) && (i.current = { left: b.left, top: b.top, width: b.width, height: b.height }), r(!0);
      return;
    }
    const y = e.current, v = ++o.current;
    queueMicrotask(() => {
      v === o.current && e.current === y && (e.current = null, r(!1), !(!y || !n.cloneOnUnmount || !l.current) && y.style.visibility !== "hidden" && wr(f.current) && Pu(y, a.current, i.current));
    });
  }, []), c = Q(() => {
    const m = e.current;
    if (!m || getComputedStyle(m).transform !== "none") return;
    const y = m.getBoundingClientRect();
    (y.width > 0 || y.height > 0) && (i.current = { left: y.left, top: y.top, width: y.width, height: y.height });
  }, []), l = S(n.visible);
  l.current = n.visible;
  const u = S(n.visible), a = S(n.anchor ?? null);
  a.current = n.anchor ?? null;
  const d = S(n.onClosed);
  d.current = n.onClosed;
  const f = S(n.morph !== !1);
  f.current = n.morph !== !1;
  const h = S(0);
  return st(() => {
    if (!t || !l.current || !wr(f.current)) return;
    const m = e.current;
    m && $u(h, m, a.current);
  }, [t, n.visible]), ce(() => {
    if (!t || !l.current) return;
    let m = 0;
    const y = () => {
      m = 0, c(), m = requestAnimationFrame(y);
    };
    return m = requestAnimationFrame(y), () => {
      m && cancelAnimationFrame(m);
    };
  }, [t, c]), st(() => {
    var v;
    const m = u.current;
    if (u.current = n.visible, n.visible || !m) return;
    const y = e.current;
    if (!y || !wr(f.current)) {
      (v = d.current) == null || v.call(d);
      return;
    }
    Lu(h, y, a.current, () => {
      var b;
      return (b = d.current) == null ? void 0 : b.call(d);
    });
  }, [n.visible]), ce(() => {
    if (!t || !l.current) return;
    const m = (y) => {
      const v = e.current;
      v && v.contains(y.target) && y.stopImmediatePropagation();
    };
    return document.addEventListener("wheel", m, { capture: !0 }), () => document.removeEventListener("wheel", m, { capture: !0 });
  }, [t]), ce(() => {
    if (!t || !l.current) return;
    const m = (y) => {
      const v = e.current;
      v && v.contains(y.target) && y.stopImmediatePropagation();
    };
    return document.addEventListener("touchmove", m, { capture: !0 }), () => document.removeEventListener("touchmove", m, { capture: !0 });
  }, [t]), s;
}
function Fc(n) {
  const e = n.visualViewport;
  return e ? { x: e.offsetLeft, y: e.offsetTop, width: e.width, height: e.height } : { x: 0, y: 0, width: n.innerWidth, height: n.innerHeight };
}
function wi(n, e) {
  const t = getComputedStyle(n.documentElement).getPropertyValue(e).trim(), r = Number.parseFloat(t);
  return Number.isFinite(r) ? r : 0;
}
function Bc(n) {
  return n ? {
    left: wi(n, "--ui-safe-area-left"),
    right: wi(n, "--ui-safe-area-right"),
    top: wi(n, "--ui-safe-area-top"),
    bottom: wi(n, "--ui-safe-area-bottom")
  } : { left: 0, right: 0, top: 0, bottom: 0 };
}
const zu = 384, Ou = Fc;
function Hc({
  anchorRef: n,
  panelRef: e,
  open: t,
  contentRef: r,
  anchorRectRef: i,
  gap: o = 4,
  padding: s = 8,
  maxHeight: c,
  minHeight: l = 32,
  onPosition: u
}) {
  const a = ai(), d = S(a);
  d.current = a;
  const f = S(u);
  f.current = u, st(() => {
    if (!t) return;
    let h = 0, m = !1;
    const y = () => {
      h || (h = requestAnimationFrame(v));
    }, v = () => {
      if (h = 0, m) return;
      const O = d.current, F = n.current, w = e.current;
      if (!O || !F || !w || !w.isConnected) return;
      const R = (r == null ? void 0 : r.current) ?? w, L = Ou(O), P = Bc(O.document), V = {
        x: L.x + P.left,
        y: L.y + P.top,
        width: Math.max(0, L.width - P.left - P.right),
        height: Math.max(0, L.height - P.top - P.bottom)
      }, J = c ?? Number.POSITIVE_INFINITY, ae = Math.min(l, J), le = Math.max(0, w.offsetHeight - R.offsetHeight), ie = Math.max(ae, Math.ceil(R.scrollHeight + le)), _ = Math.min(ie, J);
      w.style.maxHeight = `${_}px`;
      let B = _;
      const K = i == null ? void 0 : i.current;
      Ga(K ? {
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
          Mc(o),
          Ac({ boundary: V, padding: s, fallbackStrategy: "bestFit" }),
          Ic({ boundary: V, padding: s, mainAxis: !1 }),
          Xa({
            boundary: V,
            padding: s,
            apply({ availableHeight: A }) {
              B = Math.max(ae, Math.floor(Math.min(J, A))), w.style.maxHeight = `${B}px`;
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
  }, [t, n, e, r, i, o, s, c, l]);
}
const Fu = 14, Bu = 900, Kc = 1e3;
let hr = { at: 0, target: null, x: 0, y: 0 };
typeof document < "u" && document.addEventListener("pointerdown", (n) => {
  hr = { at: Date.now(), target: n.target, x: n.clientX, y: n.clientY };
}, !0);
const Hu = 12;
function _c(n, e) {
  const t = Date.now() - hr.at < Kc, r = Math.hypot(e.clientX - hr.x, e.clientY - hr.y) <= Hu, i = !!hr.target && n.contains(hr.target);
  return Je && t && r && !i;
}
function jc() {
  const n = S(!1);
  return { onClick: (r) => {
    const i = r.currentTarget;
    n.current = !!i && _c(i, r);
  }, takeGhost: () => {
    const r = n.current;
    return n.current = !1, r;
  } };
}
function ro(n, e = !1) {
  const t = jc(), r = S(null), i = S(0), o = (a, d, f) => {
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
    !Je || e || a.pointerType !== "touch" || (r.current = { x: a.clientX, y: a.clientY, t: Date.now(), doc: a.currentTarget.ownerDocument });
  }, c = (a) => {
    if (!Je || e || a.pointerType !== "touch") return;
    const d = r.current;
    if (r.current = null, !d) return;
    if (Math.hypot(a.clientX - d.x, a.clientY - d.y) > Fu) {
      o(d.doc, a.clientX, a.clientY);
      return;
    }
    if (Date.now() - d.t > Bu) return;
    i.current = Date.now();
    const f = a.currentTarget;
    n(), f.click(), o(d.doc, a.clientX, a.clientY);
  }, l = () => {
    r.current = null;
  }, u = () => Date.now() - i.current < Kc;
  return {
    onPointerDown: s,
    onPointerUp: c,
    onPointerCancel: l,
    onClick: t.onClick,
    takeGhost: t.takeGhost,
    suppressSelect: u
  };
}
let ar = null;
function Wc(n) {
  return ar == null || ar(), ar = n, () => {
    ar === n && (ar = null);
  };
}
const qc = En(null);
function Yo(n, e) {
  const t = n.mode ?? (e == null ? void 0 : e.mode) ?? "dark", r = n.surface ?? (e == null ? void 0 : e.surface) ?? "neutral", i = n.context ?? (e == null ? void 0 : e.context) ?? "surface", o = n.accent ?? (e == null ? void 0 : e.identityAccent) ?? "zinc", s = n.accent !== void 0 && n.surface === void 0 && n.context === void 0;
  return { mode: t, accent: i === "chrome" || r === "accent" || s ? o : "zinc", identityAccent: o, surface: r, context: i };
}
function Jo({ theme: n, children: e }) {
  return /* @__PURE__ */ p(qc.Provider, { value: n, children: e });
}
function wg({ mode: n, accent: e, surface: t, context: r, children: i }) {
  const o = Xt();
  return /* @__PURE__ */ p(Jo, { theme: Yo({ mode: n, accent: e, surface: t, context: r }, o), children: i });
}
function kg({ mode: n, accent: e, surface: t, context: r, children: i, className: o, style: s }) {
  const c = Xt(), l = Yo({ mode: n, accent: e, surface: t, context: r }, c);
  return /* @__PURE__ */ p(Jo, { theme: l, children: /* @__PURE__ */ p(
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
function Xt() {
  return Tn(qc);
}
function io(n, e = "dark") {
  return n ? n.context === "surface" ? n.mode : n.mode === "light" ? "light" : n.accent === "emerald" ? "emerald" : n.accent === "blue" ? "blue" : "dark" : e;
}
function Vc(n, e) {
  if (n)
    return (n === "light" || n === "dark") && e ? {
      theme: n,
      attrs: { "data-theme": n, "data-mode": n, "data-accent": e.accent }
    } : { theme: n, attrs: { "data-theme": n } };
  if (!e) return { theme: "dark", attrs: { "data-theme": "dark" } };
  if (e.context === "chrome") {
    const t = io(e);
    return { theme: t, attrs: { "data-theme": t } };
  }
  return { theme: e.mode, attrs: { "data-mode": e.mode, "data-accent": e.accent } };
}
function Ku(n, e = "light") {
  return (n == null ? void 0 : n.mode) ?? e;
}
function _u(n) {
  return !n || n.context !== "chrome" && n.surface !== "accent" ? !1 : n.accent === "emerald" ? "emerald" : n.accent === "blue";
}
function ju(n) {
  const t = n.getBoundingClientRect().top + n.clientTop;
  return { top: t, bottom: t + n.clientHeight };
}
function Wu(n, e, t, r) {
  let i = e;
  const o = n.querySelectorAll("[data-sticky-header], [data-submenu-back]");
  for (const s of o) {
    if (s === r || s.contains(r) || r.contains(s) || getComputedStyle(s).position !== "sticky") continue;
    const c = s.getBoundingClientRect();
    c.width <= 0 || c.height <= 0 || c.top <= e + 1 && c.bottom > e && (i = Math.max(i, Math.min(c.bottom, t)));
  }
  return i;
}
function qu(n, e) {
  const t = n.closest("[data-sticky-header]");
  return !t || !e.contains(t) ? null : getComputedStyle(t).position === "sticky" ? t : null;
}
function Vu(n) {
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
function Ln(n, e = "nearest", t) {
  if (!n) return;
  const r = t ?? Vu(n);
  if (!r || !r.contains(n)) return;
  const i = ju(r), o = qu(n, r), s = () => o ? i.top : Wu(r, i.top, i.bottom, n);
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
  const c = getComputedStyle(n), l = parseFloat(c.scrollMarginBlockStart || c.scrollMarginTop || "0") || 0, u = parseFloat(c.scrollMarginBlockEnd || c.scrollMarginBottom || "0") || 0, a = () => ({ r: n.getBoundingClientRect(), occluded: s() }), { r: d, occluded: f } = a(), h = !!o && d.top <= i.top + 1 && d.bottom > i.top;
  let m = 0;
  if (!h && d.top - l < f)
    m = d.top - (f + l);
  else if (d.bottom + u > i.bottom) {
    m = d.bottom + u - i.bottom;
    const y = d.height + l + u <= i.bottom - f, v = f + (y ? l : 0);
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
function Yc({
  open: n,
  row: e,
  block: t = "nearest",
  scroller: r,
  ready: i
}) {
  const o = S(!1), s = S(!1), c = S(!1), l = S({ row: e, scroller: r, block: t });
  l.current = { row: e, scroller: r, block: t };
  const u = Q(() => {
    o.current = !0;
  }, []);
  return st(() => {
    if (!n) {
      s.current = !1, c.current = !1, o.current = !1;
      return;
    }
    if (s.current) return;
    s.current = !0;
    const { row: a, scroller: d, block: f } = l.current, h = a();
    h && (Ln(h, f, (d == null ? void 0 : d()) ?? null), c.current = !0);
  }, [n]), ce(() => {
    if (!n || i !== !0 || !c.current) return;
    const a = requestAnimationFrame(() => {
      if (!c.current || (c.current = !1, o.current)) return;
      const { row: d, scroller: f } = l.current;
      Ln(d(), "nearest", (f == null ? void 0 : f()) ?? null);
    });
    return () => cancelAnimationFrame(a);
  }, [n, i]), { engagedRef: o, engage: u };
}
const Jc = "[data-sticky-header]";
function Yu(n) {
  const e = n.querySelectorAll(Jc);
  if (e.length === 0) return;
  const t = getComputedStyle(n), r = n.getBoundingClientRect().top + n.clientTop + (parseFloat(t.paddingTop) || 0), i = n.scrollTop > 0;
  let o = null;
  for (const s of e) {
    const c = getComputedStyle(s), l = r + (parseFloat(c.top) || 0), u = s.getBoundingClientRect();
    i && c.position === "sticky" && u.width > 0 && u.height > 0 && u.top <= l + 1 ? (o && o.removeAttribute("data-stuck"), o = s) : s.removeAttribute("data-stuck");
  }
  o && o.setAttribute("data-stuck", "");
}
function Uo(n) {
  const e = () => Yu(n);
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
    for (const s of n.querySelectorAll(`${Jc}[data-stuck]`))
      s.removeAttribute("data-stuck");
  };
}
const Ju = [];
function sn(n, e) {
  const t = /* @__PURE__ */ new Map();
  e.forEach((s, c) => t.set(s, c));
  const r = [], i = [], o = /* @__PURE__ */ new Set();
  for (const s of n)
    o.has(s) || (o.add(s), t.has(s) ? r.push(s) : i.push(s));
  return r.sort((s, c) => t.get(s) - t.get(c)), [...r, ...i];
}
function Qn(n, e) {
  if (n.length !== e.length) return !1;
  const t = new Set(n);
  return e.every((r) => t.has(r));
}
function Uu(n, e, t, r = {}) {
  var o;
  const i = sn(n, t);
  return (o = r.disabledIds) != null && o.includes(e) ? i : i.includes(e) ? i.filter((s) => s !== e) : r.max !== void 0 && i.length >= r.max ? i : sn([...i, e], t);
}
function Rs(n, e, t, r, i = {}) {
  const o = sn(n, r), s = new Set(e);
  if (!t) return o.filter((d) => !s.has(d));
  const c = new Set(r), l = new Set(i.disabledIds ?? []), u = i.max === void 0 ? 1 / 0 : Math.max(0, i.max - o.length), a = sn([...s], r).filter((d) => c.has(d) && !o.includes(d) && !l.has(d)).slice(0, u);
  return a.length === 0 ? o : sn([...o, ...a], r);
}
function Ds(n, e) {
  if (e.length === 0) return "none";
  const t = new Set(n), r = e.reduce((i, o) => i + (t.has(o) ? 1 : 0), 0);
  return r === 0 ? "none" : r === e.length ? "all" : "some";
}
function Gu(n, e, t) {
  if (!t) return 0;
  const r = new Set(e), i = new Set(t);
  return n.reduce((o, s) => o + (r.has(s) && !i.has(s) ? 1 : 0), 0);
}
function Uc(n) {
  const {
    mode: e = "draft",
    selectedIds: t,
    itemIds: r,
    visibleIds: i,
    max: o,
    disabledIds: s,
    indicator: c = "box",
    onChange: l,
    onCommit: u,
    onToggle: a,
    onDraftChange: d
  } = n, [f, h] = ne(() => sn(t, r)), m = Ye(() => new Set(s ?? []), [s]), y = Ye(() => new Set(f), [f]), v = o !== void 0 && f.length >= o, b = !Qn(f, t), x = Q((R) => {
    if (m.has(R)) return;
    const L = y.has(R), P = Uu(f, R, r, { max: o, disabledIds: s });
    Qn(P, f) || (h(P), d == null || d(P), a == null || a(R, !L));
  }, [f, y, m, r, o, s, a, d]), C = Q((R) => {
    const L = R.filter((J) => !m.has(J)), P = Ds(f, L), V = Rs(f, L, P !== "all", r, { max: o, disabledIds: s });
    Qn(V, f) || (h(V), d == null || d(V));
  }, [f, m, r, o, s, d]), k = Q((R, L = i ?? r) => {
    const P = Rs(f, L, R, r, { max: o, disabledIds: s });
    Qn(P, f) || (h(P), d == null || d(P));
  }, [f, i, r, o, s, d]), N = Q(() => {
    f.length !== 0 && (h([]), d == null || d([]));
  }, [f, d]), T = Q((R) => {
    h(sn(R ?? t, r));
  }, [t, r]), O = Q(() => !u || Qn(f, t) ? !1 : (u(sn(f, r)), !0), [u, f, t, r]), F = Q(() => !l || Qn(f, t) ? !1 : (l(sn(f, r)), !0), [l, f, t, r]), w = Q((R) => Ds(f, R), [f]);
  return {
    mode: e,
    indicator: c,
    draft: f,
    count: f.length,
    max: o,
    atMax: v,
    dirty: b,
    hiddenCount: Gu(f, r, i),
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
const Gc = En(null), Xu = () => Tn(Gc), Xc = Ju;
function Go({ checked: n, size: e, tone: t = "accent", indeterminate: r = !1 }) {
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
function Qc({ checked: n, onChange: e, disabled: t = !1, label: r, id: i, className: o = "", labelClassName: s = "", theme: c, variant: l = "pill", tone: u = "accent", block: a = !1 }) {
  const d = l !== "plain", f = ut(), h = Y(16, 20, f), m = Y(12, 14, f), y = Y(12, 14, f), v = Y(12, 16, f), b = Y(10, 12, f), x = Y(8, 10, f);
  return /* @__PURE__ */ I(
    "label",
    {
      className: `ui-press ui-checkbox ${d ? "ui-checkbox-pill rounded-lg" : ""} ${u === "danger" ? "ui-checkbox-tone-danger" : ""} ${t ? "ui-disabled" : ""} ${o}`,
      style: { display: a ? "flex" : "inline-flex", alignItems: "center", gap: x, padding: d ? `${b}px ${v}px` : void 0 },
      onClick: (k) => k.stopPropagation(),
      ...c ? { "data-theme": c } : {},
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
        d ? /* @__PURE__ */ p(Go, { checked: n, size: h, tone: u }) : /* @__PURE__ */ p("span", { className: "ui-checkbox-box", style: { width: h, height: h }, "aria-hidden": !0, children: n && /* @__PURE__ */ p("svg", { viewBox: "0 0 12 12", fill: "none", style: { width: m, height: m }, "aria-hidden": !0, children: /* @__PURE__ */ p("path", { d: "M2 6.5 L5 9.5 L10 3", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" }) }) }),
        r != null && /* @__PURE__ */ p("span", { className: `ui-checkbox-label ${s}`, style: { fontSize: y }, children: r })
      ]
    }
  );
}
const $s = "transition-[grid-template-columns] ease-out duration-150 motion-reduce:transition-none", Qu = "group-focus-visible:grid-cols-[1fr] group-data-[state=open]:grid-cols-[1fr] fine:group-hover:grid-cols-[1fr] fine:group-active:grid-cols-[1fr]", Zu = "group-focus-visible:grid-cols-[0fr] group-data-[state=open]:grid-cols-[0fr] fine:group-hover:grid-cols-[0fr] fine:group-active:grid-cols-[0fr]", ed = "group-focus-visible:opacity-100 group-data-[state=open]:opacity-100 fine:group-hover:opacity-100 fine:group-active:opacity-100", td = "group-hover:grid-cols-[1fr] group-focus-visible:grid-cols-[1fr] group-active:grid-cols-[1fr] group-data-[state=open]:grid-cols-[1fr]", nd = "group-hover:grid-cols-[0fr] group-focus-visible:grid-cols-[0fr] group-active:grid-cols-[0fr] group-data-[state=open]:grid-cols-[0fr]", rd = "group-hover:opacity-100 group-focus-visible:opacity-100 group-active:opacity-100 group-data-[state=open]:opacity-100";
function id(n) {
  if (!ht.isValidElement(n)) return String(n ?? "");
  const e = n.type, t = typeof e == "string" ? e : e.displayName || e.name || "icon", r = n.props;
  return `${t}|${r.className ?? ""}|${r.size ?? ""}`;
}
function Zc({ icon: n, collapse: e = !1, iconWithLabel: t = !0, active: r = !1, gap: i = 6, reserve: o, roll: s = "up", coarseReveal: c = !1, children: l }) {
  const u = !!n, a = c && Je, d = a ? " delay-200" : "", f = a ? td : Qu, h = a ? nd : Zu, m = a ? rd : ed, y = u && !t, v = !!e, b = r || !v, x = !y || v && !r, C = id(n), [k, N] = ne({ sig: C, node: n }), [T, O] = ne(null);
  C !== k.sig && (N({ sig: C, node: n }), O(k.node)), ce(() => {
    if (T == null) return;
    const w = window.setTimeout(() => O(null), 200);
    return () => window.clearTimeout(w);
  }, [T]);
  const F = T == null ? n : /* @__PURE__ */ I("span", { className: "relative inline-flex items-center justify-center overflow-hidden", children: [
    /* @__PURE__ */ p("span", { "aria-hidden": !0, className: `ui-icon-roll-out${s === "down" ? "-down" : ""} absolute inset-0 inline-flex items-center justify-center`, children: T }, `out:${k.sig}`),
    /* @__PURE__ */ p("span", { className: `ui-icon-roll-in${s === "down" ? "-down" : ""} inline-flex items-center justify-center`, children: n }, `in:${C}`)
  ] });
  return u ? /* @__PURE__ */ I(vt, { children: [
    y ? /* @__PURE__ */ p("span", { "data-kit-icon": !0, className: `grid min-w-0 ${$s}${d} ${x ? `grid-cols-[1fr] ${h}` : "grid-cols-[0fr]"}`, children: /* @__PURE__ */ p("span", { className: "inline-flex min-w-0 items-center overflow-hidden", children: F }) }) : /* @__PURE__ */ p("span", { "data-kit-icon": !0, className: "shrink-0 inline-flex items-center justify-center", children: F }),
    /* @__PURE__ */ p("span", { "data-kit-label": !0, className: `grid min-w-0 ${$s}${d} ${b ? "grid-cols-[1fr]" : `grid-cols-[0fr] ${f}`}`, children: /* @__PURE__ */ p("span", { className: "min-w-0 overflow-hidden", children: /* @__PURE__ */ p(
      "span",
      {
        className: `flex min-w-0 items-center whitespace-nowrap transition-[opacity,padding-left] duration-100 group-hover:duration-150 motion-reduce:transition-none ${b ? "opacity-100" : `opacity-0 ${m}`} ${y ? `pl-[var(--kit-collapse-gap)] group-focus-visible:pl-0! group-data-[state=open]:pl-0! ${a ? "group-hover:pl-0! group-active:pl-0!" : "fine:group-hover:pl-0! fine:group-active:pl-0!"} ${b ? "pl-0!" : ""}` : ""}`,
        style: y ? { "--kit-collapse-gap": `${i}px` } : { paddingLeft: i },
        children: o ? /* @__PURE__ */ I("span", { className: "inline-grid min-w-0", children: [
          /* @__PURE__ */ p("span", { "aria-hidden": !0, className: "invisible col-start-1 row-start-1 whitespace-nowrap", children: o }),
          /* @__PURE__ */ p("span", { className: "col-start-1 row-start-1", children: l })
        ] }) : l
      }
    ) }) })
  ] }) : /* @__PURE__ */ p(vt, { children: l });
}
const Sg = {
  light: { plain: "bg-zinc-950", blue: "bg-[var(--ui-tab-pill-accent)]", emerald: "bg-[var(--ui-tab-pill-accent)]" },
  dark: { plain: "bg-white", blue: "bg-[var(--ui-tab-pill-accent)]", emerald: "bg-[var(--ui-tab-pill-accent)]" }
};
function Rt({
  variant: n = "subtle",
  theme: e,
  cloud: t,
  active: r = !1,
  activeTone: i = "neutral",
  iconOnly: o = !1,
  size: s = "default",
  revealOnHover: c = !1,
  keepLabelOnActive: l = !1,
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
  const F = Xt(), w = e ?? (F == null ? void 0 : F.mode) ?? "light", R = t ?? _u(F), L = jn({ px: 10, py: 6, fs: 12 }, { px: 14, py: 9, fs: 14 }), P = jn({ px: 12, py: 6, fs: 12 }, { px: 16, py: 9, fs: 14 }), V = jn({ px: 12, py: 6, fs: 12 }, { px: 16, py: 10, fs: 14 }), J = "", ae = "", le = `${c ? "ui-reveal " : ""}ui-press inline-flex items-center font-semibold transition-colors cursor-pointer select-none whitespace-nowrap disabled:opacity-40 disabled:cursor-not-allowed`, ie = "rounded", _ = "rounded-[var(--ui-radius-btn)]", B = {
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
      subtle: { base: `${J} text-zinc-600 hover:bg-[var(--ui-btn-hover-bg)]`, open: "bg-[var(--ui-btn-hover-bg)]! text-zinc-900" },
      /* The primary fill is the identity header step, mode-independent (the
         app header is always dark chrome). Read from the `data-identity-accent`
         block the button carries, so a neutral modal keeps its project CTA. */
      primary: { base: `${ae} bg-[var(--ui-btn-primary-bg)] hover:bg-[var(--ui-btn-primary-hover-bg)] text-white`, open: "bg-[var(--ui-btn-primary-hover-bg)]!" },
      solid: ee,
      /* The outline is painted as an INSET SHADOW, not a border: the button
         keeps `subtle`'s exact box (same padding + height), so the two can sit
         side by side in a toolbar without a 2px step. */
      outline: {
        base: `${J} text-zinc-700 shadow-[inset_0_0_0_1px_var(--ui-border-strong)] hover:bg-[var(--ui-btn-hover-bg)] hover:text-zinc-900`,
        open: "bg-[var(--ui-btn-hover-bg)]! text-zinc-900"
      },
      "danger-ghost": { base: `${J} text-rose-600 hover:bg-rose-50`, open: "bg-rose-50!" }
    },
    dark: {
      subtle: { base: `${J} text-zinc-400 hover:text-zinc-200 hover:bg-[var(--ui-btn-hover-bg)]`, open: "bg-[var(--ui-btn-hover-bg)]! text-zinc-200" },
      primary: { base: `${ae} bg-[var(--ui-btn-primary-bg)] hover:bg-[var(--ui-btn-primary-hover-bg)] text-white`, open: "bg-[var(--ui-btn-primary-hover-bg)]!" },
      solid: ee,
      outline: {
        base: `${J} text-zinc-300 shadow-[inset_0_0_0_1px_var(--ui-border-strong)] hover:bg-[var(--ui-btn-hover-bg)] hover:text-zinc-100`,
        open: "bg-[var(--ui-btn-hover-bg)]! text-zinc-100"
      },
      "danger-ghost": { base: `${J} text-red-400 hover:bg-rose-950/40`, open: "bg-rose-950/40!" }
    }
  }, ge = O["data-state"] === "open", Me = ke[w][n], Be = n === "primary" || n === "solid" ? P : n.startsWith("tab") ? V : L, Le = Je ? { padding: "8px 12px", fontSize: "14px", lineHeight: "20px", border: "1px solid transparent" } : { padding: "6px 8px", fontSize: "12px", lineHeight: "16px", border: "1px solid transparent" }, Ne = Y(6, 8, ut()), H = Y(28, 40, ut()), re = R === "emerald" ? "emerald" : R ? "blue" : null, Z = t === "emerald" ? "emerald" : t ? "blue" : (F == null ? void 0 : F.identityAccent) ?? "zinc", ve = "bg-[var(--ui-btn-active-bg)]! text-[color:var(--ui-btn-active-text)]!", Se = {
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
    Ie = `${_} ${Me.base} ${ge ? Me.open : ""}`, r && (Ie = `${Ie} ${i === "neutral" ? ve : Se[i]}`);
  const Ae = !!d && !o, gt = o ? { width: H, height: H, padding: 0, gap: 0 } : s === "minimal" ? { ...Le, gap: Ae ? 0 : Ne } : { ...Be, gap: Ae ? 0 : Ne }, Ue = ro(() => {
  }, T);
  return /* @__PURE__ */ p(
    "button",
    {
      type: v,
      "data-mode": w,
      "data-accent": F == null ? void 0 : F.accent,
      "data-surface": F == null ? void 0 : F.surface,
      "data-identity-accent": Z,
      className: `${le} ${o ? "justify-center" : ""} ${Ae ? "group" : ""} ${Ie} ${y}`,
      "aria-pressed": r && !n.startsWith("tab") ? !0 : void 0,
      "data-active": r || void 0,
      style: gt,
      disabled: T,
      onPointerDown: (E) => {
        Ue.onPointerDown(E), C == null || C(E);
      },
      onPointerUp: (E) => {
        Ue.onPointerUp(E), k == null || k(E);
      },
      onPointerCancel: (E) => {
        Ue.onPointerCancel(), N == null || N(E);
      },
      onClick: (E) => x == null ? void 0 : x(E),
      ...O,
      children: o ? b : /* @__PURE__ */ p(
        Zc,
        {
          icon: d,
          collapse: f,
          iconWithLabel: h,
          coarseReveal: m,
          active: r && (n.startsWith("tab") || l),
          gap: Ne,
          reserve: u,
          roll: a,
          children: b
        }
      )
    }
  );
}
function _i({
  checked: n,
  indeterminate: e = !1,
  disabled: t = !1,
  indicator: r = "box",
  size: i,
  className: o = ""
}) {
  const s = ut(), c = i ?? Y(14, 18, s);
  return r === "check" ? /* @__PURE__ */ p(
    "span",
    {
      "data-selection-check": "check",
      className: `inline-flex shrink-0 items-center justify-center ${t ? "opacity-40" : ""} ${o}`,
      style: { width: c, height: c },
      "aria-hidden": !0,
      children: e ? /* @__PURE__ */ p(Pa, { size: c, strokeWidth: 2.5, className: "text-[color:var(--ui-check-accent)]" }) : n ? /* @__PURE__ */ p(Lr, { size: c, strokeWidth: 2.5, className: "text-[color:var(--ui-check-accent)]" }) : null
    }
  ) : /* @__PURE__ */ p(
    "span",
    {
      "data-selection-check": "box",
      className: `inline-flex shrink-0 items-center justify-center ${t ? "opacity-40" : ""} ${o}`,
      "aria-hidden": !0,
      children: /* @__PURE__ */ p(Go, { checked: n, indeterminate: e, size: c })
    }
  );
}
function el({
  count: n,
  max: e,
  hiddenCount: t = 0,
  onClear: r,
  hero: i,
  clear: o = !0,
  theme: s,
  className: c = ""
}) {
  const l = ut(), u = Y(10, 14, l), a = Y(6, 9, l), d = Y(11, 13, l), f = s === "light" ? "light" : "dark", h = s === "emerald" ? "emerald" : s === "blue" ? !0 : void 0, m = e !== void 0 ? `${n} of ${e} selected` : `${n} selected`;
  return /* @__PURE__ */ I(
    "div",
    {
      "data-selection-footer": !0,
      className: `shrink-0 flex items-center gap-2 border-t border-[color:var(--ui-menu-border)] ${c}`,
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
          Rt,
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
          Rt,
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
function an(n) {
  return !!n.isComposing || n.keyCode === 229;
}
const Xo = En("dark"), Qo = () => Tn(Xo), Zo = En({ "data-theme": "dark" }), od = () => Tn(Zo);
function es() {
  const n = ut();
  return {
    padding: `${Y(8, 12, n)}px ${Y(12, 16, n)}px`,
    fontSize: `${Y(12, 14, n)}px`,
    lineHeight: `${Y(18, 22, n)}px`
  };
}
function sd() {
  const n = ut();
  return {
    paddingLeft: `${Y(12, 16, n) + Y(10, 14, n)}px`
  };
}
function tl() {
  const n = ut();
  return {
    padding: `${Y(6, 9, n)}px ${Y(12, 16, n)}px ${Y(2, 3, n)}px`,
    fontSize: `${Y(10, 11, n)}px`,
    lineHeight: `${Y(14, 16, n)}px`
  };
}
const cd = (n) => n ? "px-4 py-3 text-sm" : "px-3 py-2 text-xs", Ls = (n) => n ? "px-3 pt-3 pb-2" : "px-3 pt-2 pb-1", ld = (n) => n ? "text-xs" : "text-[10px]";
function ui(n) {
  const e = Je && Rc() > 0;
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
    headerPad: Ls(e),
    headerText: `${Ls(e)} font-semibold uppercase tracking-wider ${ld(e)} ui-label`,
    // Item padding
    itemPad: cd(e),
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
function nl(n) {
  const e = [];
  return ht.Children.forEach(n, (t) => {
    if (typeof t == "string" || typeof t == "number")
      e.push(String(t));
    else if (ht.isValidElement(t)) {
      const r = t.props.children;
      (typeof r == "string" || typeof r == "number") && e.push(String(r));
    }
  }), e.join(" ").trim();
}
const ts = En({ chain: [], setChain: () => {
}, morph: !0, keyboardOpened: null, setKeyboardOpened: () => {
} }), di = En(null), ns = () => Tn(di), rl = En({ query: "", setQuery: () => {
} }), ad = () => Tn(rl), il = En(null), ud = () => Tn(il), dd = () => !0;
function oo(n) {
  const e = S([]), [t, r] = ne(-1), [i, o] = ne(!1), [s, c] = ne(0), l = Q((f) => (e.current = [...e.current, f], c((h) => h + 1), () => {
    e.current = e.current.filter((h) => h !== f), c((h) => h + 1);
  }), []), u = Q((f, h) => {
    r(f), o(h === "pointer");
  }, []), a = Q(() => {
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
    register: l,
    setHighlighted: u,
    pointerLeave: a
  }), [t, i, s, l, u, a, n]);
}
function ol(n) {
  const e = ns(), t = S(e);
  t.current = e;
  const r = S(null);
  ce(() => {
    var l, u;
    const c = { label: n.label(), activate: n.activate, group: ((l = n.group) == null ? void 0 : l.trim()) || void 0, itemId: n.itemId };
    return r.current = c, (u = t.current) == null ? void 0 : u.register(c);
  }, []);
  const i = e && r.current ? e.items.indexOf(r.current) : -1, o = !!e && !n.disabled && i >= 0 && i === e.highlightedIndex;
  return { api: e, myIndex: i, highlighted: o, setPointer: (c) => {
    !n.disabled && e && c >= 0 && e.setHighlighted(c, "pointer");
  } };
}
function rs(n, e, t, r) {
  const i = S(-1);
  i.current = e.highlightedIndex;
  const o = S(e);
  o.current = e;
  const s = S(n);
  s.current = n;
  const c = S(r);
  c.current = r;
  const l = S({ text: "", time: 0 }), u = S(!1);
  u.current || (u.current = !0, t.current = (a) => {
    var y, v, b, x, C, k;
    if (!s.current) return;
    const d = (y = c.current) == null ? void 0 : y.onSelectAll;
    if (d && (a.metaKey || a.ctrlKey) && a.key.toLowerCase() === "a") {
      a.preventDefault(), a.stopImmediatePropagation(), d();
      return;
    }
    const f = a.target;
    if (!!f && !!f.closest("input, textarea, [contenteditable]") && (a.key.length === 1 || a.key === "Enter" || a.key === "Escape")) {
      const N = (b = (v = c.current) == null ? void 0 : v.onFieldKey) == null ? void 0 : b.call(v, a);
      (!!((x = c.current) != null && x.onFieldKey) || o.current.items.length > 0) && (a.stopImmediatePropagation(), N && a.preventDefault());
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
        a.preventDefault(), a.stopImmediatePropagation(), (k = (C = c.current) == null ? void 0 : C.onCloseSub) == null || k.call(C);
      else if (a.key === "Enter" || a.key === " ") {
        a.preventDefault(), a.stopImmediatePropagation();
        const N = i.current;
        N >= 0 && N < m.length && m[N].activate();
      } else if (a.key.length === 1 && !a.ctrlKey && !a.metaKey && !a.altKey) {
        a.preventDefault(), a.stopImmediatePropagation();
        const N = Date.now(), T = (N - l.current.time > 500 ? "" : l.current.text) + a.key.toLowerCase();
        if (l.current = { text: T, time: N }, !T) return;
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
function is(n, e, t, r, i, o, s) {
  const c = S(e);
  c.current = e;
  const l = S(n);
  l.current = n;
  const u = S(i);
  u.current = i;
  const a = S(s == null ? void 0 : s.ignoreFields);
  a.current = s == null ? void 0 : s.ignoreFields;
  const d = S(s == null ? void 0 : s.selectAll);
  d.current = s == null ? void 0 : s.selectAll;
  const f = S(!1);
  f.current || (f.current = !0, o.current = (h) => {
    if (!l.current || u.current) return;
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
    c.current.items.length === 0 || !(h.key === "ArrowDown" || h.key === "ArrowUp" || h.key === "ArrowLeft" || h.key === "ArrowRight" || h.key === "Enter" || h.key === " " || h.key.length === 1 && !h.ctrlKey && !h.metaKey && !h.altKey) || (h.preventDefault(), h.stopImmediatePropagation(), t.current(h));
  });
}
function ss(n, e) {
  const t = S(n);
  t.current = n;
  const r = S(!1);
  r.current || (r.current = !0, e.current = (i) => {
    if (!t.current) return;
    const o = i.currentTarget, s = o.querySelector("[data-menu-items]") ?? o;
    s.scrollHeight > s.clientHeight && (i.preventDefault(), s.scrollTop += i.deltaY);
  });
}
function ki({ edge: n, show: e }) {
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
function fi({
  open: n,
  onClose: e,
  onOpenChange: t,
  trigger: r,
  align: i = "left",
  width: o,
  theme: s,
  children: c,
  morph: l = !0,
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
  const C = Xt(), k = Vc(s, C), N = k.theme, [T, O] = ne([]), [F, w] = ne(null), R = Pr(), L = Wo(), P = S(null), V = S(null), J = S(n);
  J.current = n;
  const [ae, le] = ne(n), [ie, _] = ne(""), B = f && v !== void 0, K = B ? v : ie, me = B ? b ?? (() => {
  }) : _, A = S(v ?? "");
  ce(() => {
    n || (A.current = v ?? "");
  }, [n, v]);
  const ee = B && K === A.current ? "" : K, ke = Gr(), ge = S(null), Me = ut(), Be = {
    padding: `${Y(8, 12, Me)}px ${Y(12, 16, Me)}px`,
    fontSize: `${Y(12, 14, Me)}px`
  }, [Le, Ne] = ne(0), H = f && !B;
  ce(() => {
    var Xe;
    if (!H || !n) return;
    const $ = (Xe = V.current) == null ? void 0 : Xe.querySelector("[data-menu-items]");
    if (!$) return;
    const X = () => Ne($.offsetWidth - $.clientWidth);
    X();
    const Te = new ResizeObserver(X);
    return Te.observe($), () => Te.disconnect();
  }, [n, H, K]);
  const re = Ye(() => {
    if (!f) return;
    const $ = ee.trim().toLowerCase();
    return $ ? (X) => {
      var Te;
      return y ? y($, X.label, X.group) : X.label.toLowerCase().includes($) || (((Te = X.group) == null ? void 0 : Te.toLowerCase().includes($)) ?? !1);
    } : dd;
  }, [ee, f, y]), Z = oo(re), ve = f && ee.trim() !== "" && Z.items.length === 0, Se = !!x, Ie = H || Se, Ae = Z.allItems.map(($) => $.itemId).filter(($) => !!$), gt = Z.items.map(($) => $.itemId).filter(($) => !!$), Ue = Uc({
    mode: "draft",
    selectedIds: (x == null ? void 0 : x.selectedIds) ?? Xc,
    itemIds: Ae,
    visibleIds: gt,
    max: x == null ? void 0 : x.max,
    disabledIds: x == null ? void 0 : x.disabledIds,
    indicator: x == null ? void 0 : x.indicator,
    onCommit: x == null ? void 0 : x.onCommit
  }), E = S(Ue.reset);
  E.current = Ue.reset;
  const G = typeof (x == null ? void 0 : x.commitLabel) == "function" ? x.commitLabel(Ue.count) : (x == null ? void 0 : x.commitLabel) ?? `Select ${Ue.count}`;
  ce(() => {
    if (n)
      return le(!0), B || _(""), Z.setHighlighted(d ?? -1, "keyboard"), E.current(), Wc(() => {
        t == null || t(!1), e == null || e();
      });
    O([]);
  }, [n, d, t, e]), ce(() => {
    if (!n || !L) return;
    const $ = (X) => {
      if (X.pointerType !== "touch") return;
      const Te = X.target;
      Te && (V.current && V.current.contains(Te) || P.current && P.current.contains(Te) || Te instanceof Element && Te.closest('[role="menu"], [data-radix-menu-content], [data-radix-popper-content-wrapper]') || (t == null || t(!1), e == null || e()));
    };
    return L.addEventListener("pointerdown", $, { capture: !0 }), () => L.removeEventListener("pointerdown", $, { capture: !0 });
  }, [n, L, t, e]);
  const fe = Q(() => {
    const $ = P.current;
    if (!$) return null;
    const X = $.getBoundingClientRect();
    return { left: X.left, top: X.top, width: X.width, height: X.height };
  }, []), Pe = no({
    visible: n,
    morph: l,
    anchor: fe,
    onClosed: () => le(!1)
  }), we = S(() => {
  }), ue = S(() => {
  }), se = S(() => {
  }), Re = Q(($) => {
    if ($.key === "Enter") {
      if (an($)) return !0;
      const X = Z.highlightedIndex, Te = Z.items[X >= 0 ? X : 0];
      return Te == null || Te.activate(), !0;
    }
    return $.key === "Escape" ? (t == null || t(!1), e == null || e(), !0) : !1;
  }, [Z, t, e]);
  rs(n && T.length === 0, Z, we, {
    onFieldKey: Re,
    onSelectAll: Se ? () => Ue.setAll(!0) : void 0
  }), ss(n, ue), is(n, Z, we, V, T.length > 0, se, {
    ignoreFields: B,
    selectAll: Se
  });
  const Qe = S(null), dt = Q(($) => {
    var X;
    if ($) {
      $.addEventListener("keydown", we.current, { capture: !0 }), $.addEventListener("wheel", ue.current, { passive: !1 });
      const Te = $.ownerDocument;
      Qe.current = Te, Te.addEventListener("keydown", se.current, { capture: !0 }), $e(!0);
    } else
      (X = Qe.current) == null || X.removeEventListener("keydown", se.current, { capture: !0 }), Qe.current = null, $e(!1);
    V.current = $, Pe($);
  }, [Pe]), [ct, j] = ne({ top: 0, left: 0, maxH: zu, side: "bottom", ready: !1 }), [de, He] = ne(0), [De, $e] = ne(!1);
  ce(() => {
    n && P.current && He(P.current.getBoundingClientRect().width);
  }, [n]), Hc({
    anchorRef: P,
    panelRef: V,
    open: n && De,
    maxHeight: a,
    onPosition: j
  });
  const [Yt, un] = ne({ top: !1, bottom: !1 });
  ce(() => {
    if (!n || !De) {
      un((pt) => pt.top || pt.bottom ? { top: !1, bottom: !1 } : pt);
      return;
    }
    const $ = V.current;
    if (!$) return;
    const X = Ie ? $.querySelector("[data-menu-items]") : $;
    if (!X) return;
    const Te = (pt, Dt) => {
      un((At) => At.top === pt && At.bottom === Dt ? At : { top: pt, bottom: Dt });
    }, Xe = () => {
      Te(
        X.scrollTop > 1,
        X.scrollTop + X.clientHeight < X.scrollHeight - 1
      );
    };
    Xe(), X.addEventListener("scroll", Xe, { passive: !0 });
    const Ce = typeof ResizeObserver < "u" ? new ResizeObserver(Xe) : null;
    Ce == null || Ce.observe(X);
    const nt = typeof MutationObserver < "u" ? new MutationObserver(Xe) : null;
    nt == null || nt.observe(X, { childList: !0, subtree: !0, attributes: !0, attributeFilter: ["style", "hidden"] });
    const Ze = X.ownerDocument.defaultView;
    return Ze == null || Ze.addEventListener("resize", Xe), () => {
      X.removeEventListener("scroll", Xe), Ce == null || Ce.disconnect(), nt == null || nt.disconnect(), Ze == null || Ze.removeEventListener("resize", Xe);
    };
  }, [n, De, Ie, ct.maxH, ct.ready, ct.top, ct.left, ie]), ce(() => {
    var $;
    if (ct.ready && n) {
      if (f) {
        ($ = ge.current ?? P.current) == null || $.focus();
        return;
      }
      const X = V.current;
      X && X.ownerDocument.activeElement !== X && !X.contains(X.ownerDocument.activeElement) && X.focus();
    }
  }, [ct.ready, n, f]), ce(() => {
    if (!n || !f) return;
    if (Z.items.length === 0) {
      Z.highlightedIndex !== -1 && Z.setHighlighted(-1, "keyboard");
      return;
    }
    const $ = Z.highlightedIndex;
    ($ < 0 || $ >= Z.items.length) && Z.setHighlighted(0, "keyboard");
  }, [n, K, f, Z.items.length]), st(() => {
    var X;
    if (!n || Z.highlightedIndex < 0 || Z.pointerDriven) return;
    const $ = (X = V.current) == null ? void 0 : X.querySelector(`[data-ei="${Z.highlightedIndex}"]`);
    Ln($, "nearest");
  }, [n, Z.highlightedIndex, Z.pointerDriven]);
  const Zt = Q(($) => {
    if (!(!$ && !J.current)) {
      if (!$ && We.current) {
        if (B) return;
        tt.current = !0;
      }
      t ? t($) : $ || e == null || e();
    }
  }, [t, e]), Jt = S(ae);
  Jt.current = ae;
  const We = S(!1), tt = S(!1), kt = Q(() => {
    if (!J.current && Jt.current) {
      if (tt.current) {
        tt.current = !1, We.current = !1;
        return;
      }
      t == null || t(!0);
    }
  }, [t]), St = ht.isValidElement(r) ? r : null, lt = S(!1), en = Q(() => {
    const $ = P.current;
    $ && (lt.current = !0, $.focus(), setTimeout(() => {
      lt.current = !1;
    }, 0));
  }, []), zt = St ? ht.cloneElement(St, {
    ref: ($) => {
      P.current = $;
      const X = St.props.ref;
      typeof X == "function" ? X($) : X && (X.current = $);
    },
    /* Radix's trigger primitive merges `type="button"` onto the child; a
       text field trigger-as-search must stay a text field. */
    ...B ? { type: St.props.type ?? "text" } : {},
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
      var X, Te;
      (Te = (X = St.props).onPointerDownCapture) == null || Te.call(X, $), We.current = !0, tt.current = !1, setTimeout(() => {
        We.current = !1;
      }, 0);
    },
    onPointerDown: ($) => {
      var X, Te;
      if ((Te = (X = St.props).onPointerDown) == null || Te.call(X, $), B) {
        $.preventDefault();
        const Xe = J.current;
        Xe || t == null || t(!0);
        const Ce = P.current;
        Ce == null || Ce.focus(), !Xe && Ce instanceof HTMLInputElement && Ce.select();
      } else !J.current && Jt.current && !tt.current && (t == null || t(!0));
    },
    /* Space is a printable search character, but Radix treats it as the
       trigger's open/close key. Keep it in the field. */
    onKeyDownCapture: ($) => {
      var X, Te;
      (Te = (X = St.props).onKeyDownCapture) == null || Te.call(X, $), B && $.key === " " && $.stopPropagation();
    },
    onClick: ($) => {
      var X, Te;
      (Te = (X = St.props).onClick) == null || Te.call(X, $), kt();
    },
    /* A kit-driven focus restore is not a user focus (see above). */
    onFocus: ($) => {
      var X, Te;
      if (lt.current) {
        lt.current = !1;
        return;
      }
      (Te = (X = St.props).onFocus) == null || Te.call(X, $);
    },
    /* Focus leaving the field ends the search session: Tab (or any focus
       move that does not land in the panel) must close the list, not leave
       an orphan panel floating with the keyboard elsewhere. The panel's
       own focused row is legitimate — keep it open for the pending click. */
    onBlur: ($) => {
      var Te, Xe, Ce, nt;
      if ((Xe = (Te = St.props).onBlur) == null || Xe.call(Te, $), !B || !J.current) return;
      const X = $.relatedTarget;
      X && ((Ce = V.current) != null && Ce.contains(X) || (nt = P.current) != null && nt.contains(X)) || setTimeout(() => {
        var Dt;
        const Ze = P.current;
        if (!Ze || !J.current) return;
        const pt = Ze.ownerDocument.activeElement;
        pt && (Ze.contains(pt) || (Dt = V.current) != null && Dt.contains(pt)) || (t == null || t(!1), e == null || e());
      }, 0);
    },
    /* Combobox mode (externalSearch): the trigger field IS the search box,
       so it also drives the menu's keyboard — arrows move the single
       highlight and Enter activates the highlighted (or first visible)
       row. Filtering itself follows the VALUE (see filterQuery), so no
       input method is special-cased here. */
    onKeyDown: ($) => {
      var X, Te;
      if ((Te = (X = St.props).onKeyDown) == null || Te.call(X, $), !(!B || !J.current)) {
        if ($.key === "ArrowDown" || $.key === "ArrowUp") {
          $.preventDefault();
          const Xe = Z.items;
          if (Xe.length === 0) return;
          const Ce = $.key === "ArrowDown" ? 1 : -1, nt = (Z.highlightedIndex + Ce + Xe.length) % Xe.length;
          Z.setHighlighted(nt, "keyboard");
        } else if ($.key === "Enter") {
          if ($.preventDefault(), an($)) return;
          const Xe = Z.highlightedIndex, Ce = Z.items[Xe >= 0 ? Xe : 0];
          Ce == null || Ce.activate();
        }
      }
    }
  }) : r, Ut = /* @__PURE__ */ I("div", { "data-menu-search-empty": !0, className: "px-3 py-3 text-center", children: [
    /* @__PURE__ */ I("div", { className: "text-xs font-medium text-[color:var(--ui-text-muted)]", children: [
      "No matches for “",
      ee.trim(),
      "”"
    ] }),
    /* @__PURE__ */ p("div", { className: "mt-0.5 text-[10px] text-[color:var(--ui-text-faint)]", children: "Try a different search." })
  ] }), Kt = `ui-menu rounded-lg shadow-xl z-[200] p-1 flex flex-col select-none max-h-[calc(100dvh-16px)] min-w-0 ${Ie ? "overflow-hidden" : "overflow-y-auto scrollbar-custom"}`;
  return ce(() => {
    if (!n || !De) return;
    const $ = V.current;
    if (!$) return;
    const X = $.querySelector("[data-menu-items]") ?? $;
    return Uo(X);
  }, [n, De, Ie]), /* @__PURE__ */ I(at.Root, { open: n || ae, onOpenChange: Zt, modal: !1, children: [
    /* @__PURE__ */ p(at.Trigger, { asChild: !0, children: zt }),
    /* @__PURE__ */ p(at.Portal, { container: R ?? void 0, children: /* @__PURE__ */ p(Xo.Provider, { value: N, children: /* @__PURE__ */ p(Zo.Provider, { value: k.attrs, children: /* @__PURE__ */ p(ts.Provider, { value: { chain: T, setChain: O, morph: l, keyboardOpened: F, setKeyboardOpened: w }, children: /* @__PURE__ */ p(di.Provider, { value: Z, children: /* @__PURE__ */ p(rl.Provider, { value: { query: K, setQuery: me }, children: /* @__PURE__ */ p(Gc.Provider, { value: Se ? Ue : null, children: /* @__PURE__ */ p(il.Provider, { value: ke, children: /* @__PURE__ */ I(
      at.Content,
      {
        id: `${ke}-content`,
        ref: dt,
        tabIndex: B ? void 0 : -1,
        ...k.attrs,
        "data-ui-fixed": !0,
        className: `${Kt} ${o || ""} ${u || ""}`,
        style: {
          touchAction: "manipulation",
          position: "fixed",
          left: ct.left,
          top: ct.top,
          /* No width class: the menu sizes to its CONTENT (text must
             never clip) but never narrower than the trigger — the
             min-width floor keeps the trigger-matched look. */
          minWidth: o ? void 0 : de || void 0,
          maxHeight: ct.maxH,
          visibility: ct.ready ? "visible" : "hidden"
        },
        onPointerLeave: Z.pointerLeave,
        onPointerDownOutside: ($) => {
          const X = $.target;
          X != null && X.closest('[role="menu"], [data-radix-menu-content]') && $.preventDefault(), X && P.current && P.current.contains(X) && $.preventDefault();
        },
        onInteractOutside: ($) => {
          $.type === "dismissableLayer.focusOutside" && T.length > 0 && $.preventDefault();
        },
        onFocusCapture: B ? ($) => {
          $.target === $.currentTarget && ($.stopPropagation(), en());
        } : void 0,
        onFocusOutside: B ? ($) => {
          var Te;
          const X = $.target;
          X && (X === P.current || (Te = P.current) != null && Te.contains(X)) && $.preventDefault();
        } : void 0,
        onCloseAutoFocus: B ? ($) => {
          $.preventDefault(), en();
        } : void 0,
        children: [
          H && /* @__PURE__ */ p("div", { className: "shrink-0 px-0 pt-1 pb-1", style: { paddingRight: Le }, children: /* @__PURE__ */ I("div", { "data-menu-search": !0, className: "ui-item ui-item-highlighted flex items-center gap-2 rounded", style: Be, children: [
            m !== null && /* @__PURE__ */ p("span", { "data-menu-search-icon": !0, className: "ui-icon w-3.5 h-3.5 shrink-0 flex items-center justify-center [&>svg]:w-full [&>svg]:h-full", children: m === void 0 ? /* @__PURE__ */ p(Xr, {}) : m }),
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
            /* @__PURE__ */ p(ki, { edge: "top", show: Yt.top }),
            c,
            ve && Ut,
            /* @__PURE__ */ p(ki, { edge: "bottom", show: Yt.bottom })
          ] }) : /* @__PURE__ */ I(vt, { children: [
            /* @__PURE__ */ p(ki, { edge: "top", show: Yt.top }),
            c,
            ve && Ut,
            /* @__PURE__ */ p(ki, { edge: "bottom", show: Yt.bottom })
          ] }),
          Se && (x == null ? void 0 : x.footer) !== !1 && /* @__PURE__ */ p(
            el,
            {
              count: Ue.count,
              max: x == null ? void 0 : x.max,
              hiddenCount: (x == null ? void 0 : x.hiddenNote) === !1 ? 0 : Ue.hiddenCount,
              clear: (x == null ? void 0 : x.clear) !== !1,
              theme: N,
              onClear: Ue.clear,
              hero: {
                label: G,
                onClick: () => {
                  Ue.commit(), Zt(!1);
                },
                disabled: Ue.count === 0
              }
            }
          )
        ]
      }
    ) }) }) }) }) }) }) }) })
  ] });
}
function fd({
  item: n,
  isActive: e,
  itemSize: t,
  itemRender: r,
  closeOnSelect: i,
  onSelect: o,
  d: s
}) {
  const c = ro(() => o(n.id));
  return /* @__PURE__ */ p(
    at.Item,
    {
      style: t,
      className: `flex-1 min-w-0 rounded outline-none cursor-pointer flex items-center ${s.rowText} ${e ? "" : s.rowTextHover}`,
      onSelect: (l) => {
        if (c.takeGhost()) {
          l.preventDefault();
          return;
        }
        if (c.suppressSelect()) {
          i || l.preventDefault();
          return;
        }
        i || l.preventDefault(), o(n.id);
      },
      onClick: c.onClick,
      onPointerDown: c.onPointerDown,
      onPointerUp: c.onPointerUp,
      onPointerCancel: c.onPointerCancel,
      onTouchStart: () => {
      },
      children: /* @__PURE__ */ p("span", { className: `truncate ${e ? s.rowActiveText : ""}`, children: r ? r(n) : n.name })
    }
  );
}
function hd({
  open: n,
  onClose: e,
  items: t,
  activeId: r,
  onSelect: i,
  onRename: o,
  onDuplicate: s,
  onDelete: c,
  onCreate: l,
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
  const w = ui(), R = es(), [L, P] = ne(null), [V, J] = ne(""), [ae, le] = ne(null), ie = S(V);
  ie.current = V;
  const _ = S(null), B = S(null), [K, me] = ne(null), A = Q((H) => {
    B.current = H, me(H);
  }, []), ee = Yc({
    open: n,
    scroller: () => B.current,
    row: () => {
      var H;
      return ((H = B.current) == null ? void 0 : H.querySelector('[data-active="1"]')) ?? null;
    }
  });
  ce(() => {
    if (!n) return;
    const H = (Z) => {
      var E, G;
      const ve = Z.target;
      if (ve && ve.closest("input, textarea, [contenteditable]")) {
        if (L && ve === _.current)
          if (Z.key === "Enter") {
            if (Z.preventDefault(), Z.stopImmediatePropagation(), an(Z)) return;
            ge();
          } else Z.key === "Escape" && (Z.preventDefault(), Z.stopImmediatePropagation(), Me());
        return;
      }
      const Se = (E = B.current) == null ? void 0 : E.closest(".ui-menu");
      if (!Se || !Se.contains(Z.target)) return;
      const Ie = Se.ownerDocument, Ae = [...Se.querySelectorAll('[data-im-row] > [role="menuitem"]:first-child')], gt = [...Se.querySelectorAll(':scope > div:last-child > [role="menuitem"]')], Ue = [...Ae, ...gt];
      if (Z.key === "ArrowDown" || Z.key === "ArrowUp") {
        Z.preventDefault(), Z.stopImmediatePropagation();
        const fe = Ie.activeElement;
        let Pe = fe ? Ue.indexOf(fe) : -1;
        if (Pe < 0 && fe) {
          const Re = fe.closest("[data-im-row]"), Qe = Re == null ? void 0 : Re.querySelector('[role="menuitem"]:first-child');
          Qe && (Pe = Ae.indexOf(Qe));
        }
        const we = Z.key === "ArrowDown" ? 1 : -1, ue = Pe < 0 ? we === 1 ? 0 : Ue.length - 1 : (Pe + we + Ue.length) % Ue.length, se = Ue[ue];
        se == null || se.focus({ preventScroll: !0 }), Ln((se == null ? void 0 : se.closest("[data-im-row]")) ?? se, "nearest", B.current);
        return;
      }
      if (Z.key === "ArrowLeft" || Z.key === "ArrowRight") {
        const fe = Ie.activeElement, Pe = fe == null ? void 0 : fe.closest("[data-im-row]");
        if (!Pe) return;
        Z.preventDefault(), Z.stopImmediatePropagation();
        const we = [...Pe.querySelectorAll('[role="menuitem"]')].slice(1);
        if (we.length === 0) return;
        const ue = fe && Pe.contains(fe) ? we.indexOf(fe) : -1, se = Z.key === "ArrowRight" ? 1 : -1, Re = ue < 0 ? 0 : (ue + se + we.length) % we.length;
        (G = we[Re]) == null || G.focus({ preventScroll: !0 });
        return;
      }
    }, re = (K == null ? void 0 : K.ownerDocument) ?? null;
    return re == null || re.addEventListener("keydown", H, { capture: !0 }), () => re == null ? void 0 : re.removeEventListener("keydown", H, { capture: !0 });
  }, [n, L, K]), ce(() => {
    if (!L) return;
    const H = t.find((Se) => Se.id === L);
    H && !V && J(H.name);
    const re = requestAnimationFrame(() => {
      const Se = _.current;
      Se && (Se.focus(), Se.select());
    });
    let Z = 0;
    const ve = window.setInterval(() => {
      const Se = _.current;
      if (Z++, !Se || Z > 12) {
        clearInterval(ve);
        return;
      }
      Se.ownerDocument.activeElement !== Se && (Se.focus(), Se.select());
    }, 50);
    return () => {
      cancelAnimationFrame(re), clearInterval(ve);
    };
  }, [L]), ce(() => {
    if (L) {
      const H = t.find((re) => re.id === L);
      H && !V && J(H.name);
    }
  }, [L, t]);
  const ke = (H, re) => {
    le(null), P(H), J(re);
  }, ge = () => {
    if (!L) return;
    const H = ie.current.trim(), re = t.some((ve) => ve.id === L);
    if (!H) {
      if (!re) {
        const ve = o(L, H);
        if (typeof ve == "string" && ve) {
          le(ve);
          return;
        }
      }
      P(null), J(""), le(null);
      return;
    }
    const Z = o(L, H);
    if (typeof Z == "string" && Z) {
      le(Z);
      return;
    }
    le(null), P(null), J("");
  }, Me = () => {
    P(null), J(""), le(null);
  }, Be = C || x.replace(/S$/, "").replace(/s$/, ""), Ne = !!L && !t.some((H) => H.id === L) && L ? [...t, { id: L, name: "" }] : t;
  return /* @__PURE__ */ I(fi, { open: n, onOpenChange: (H) => {
    if (H)
      P(null), J(""), le(null);
    else {
      const re = !!L && t.some((Z) => Z.id === L);
      L && re && V.trim() && o(L, V.trim()), P(null), J(""), le(null);
    }
    (!H || !m) && e(H);
  }, width: "w-80", theme: y, align: v, trigger: k, morph: O, contentClassName: F, children: [
    /* @__PURE__ */ p("div", { className: `shrink-0 ${w.headerText}`, children: x }),
    /* @__PURE__ */ p("div", { ref: A, "data-im-list": !0, onPointerEnter: ee.engage, onPointerDown: ee.engage, className: "flex-1 min-h-0 overflow-y-auto scrollbar-custom flex flex-col", children: Ne.map((H) => {
      const re = H.id === r, Z = L === H.id, ve = Z && !t.some((Ae) => Ae.id === H.id), Se = H.name.trim() || (ve ? `new ${Be}` : "item"), Ie = !!H.builtin;
      return /* @__PURE__ */ I(ht.Fragment, { children: [
        /* @__PURE__ */ p("div", { "data-im-row": H.id, "data-active": re ? "1" : void 0, className: `scroll-my-4 flex items-center gap-1 rounded ${re || Z ? w.rowActiveBg : w.rowHoverBg} ${L && !Z ? "opacity-40 pointer-events-none" : ""}`, children: Z ? /* @__PURE__ */ I(vt, { children: [
          /* @__PURE__ */ p("div", { className: "flex-1 min-w-0 flex items-center", children: /* @__PURE__ */ p(
            "input",
            {
              ref: _,
              autoFocus: !0,
              value: V,
              "aria-label": ve ? `Name new ${Be}` : `Rename ${Se}`,
              onChange: (Ae) => {
                J(Ae.target.value), ae && le(null);
              },
              onKeyDown: (Ae) => {
                if (Ae.key === "Enter") {
                  if (Ae.preventDefault(), Ae.stopPropagation(), an(Ae)) return;
                  ge();
                }
                Ae.key === "Escape" && (Ae.preventDefault(), Ae.stopPropagation(), Me());
              },
              className: "w-full outline-none bg-transparent placeholder:text-current placeholder:opacity-50",
              style: R
            }
          ) }),
          /* @__PURE__ */ p(
            at.Item,
            {
              "aria-label": ve ? `Create ${Be}` : `Confirm rename ${Se}`,
              title: ve ? `Create ${Be}` : `Confirm rename ${Se}`,
              className: `shrink-0 ${w.btnSize} rounded flex items-center justify-center outline-none cursor-pointer ${w.editConfirm}`,
              onSelect: (Ae) => {
                Ae.preventDefault(), ge();
              },
              onTouchStart: () => {
              },
              children: /* @__PURE__ */ p(Lr, { className: w.btnIcon, "aria-hidden": !0 })
            }
          ),
          /* @__PURE__ */ p(
            at.Item,
            {
              "aria-label": ve ? `Cancel new ${Be}` : `Cancel rename ${Se}`,
              title: ve ? `Cancel new ${Be}` : `Cancel rename ${Se}`,
              className: `shrink-0 ${w.btnSize} rounded flex items-center justify-center outline-none cursor-pointer mr-1 ${w.editCancel}`,
              onSelect: (Ae) => {
                Ae.preventDefault(), Me();
              },
              onTouchStart: () => {
              },
              children: /* @__PURE__ */ p(ir, { className: w.btnIcon, "aria-hidden": !0 })
            }
          )
        ] }) : /* @__PURE__ */ I(vt, { children: [
          /* @__PURE__ */ p(
            fd,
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
          !Ie && /* @__PURE__ */ I(vt, { children: [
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
                children: /* @__PURE__ */ p(za, { className: w.btnIcon, "aria-hidden": !0 })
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
                children: /* @__PURE__ */ p(Nc, { className: w.btnIcon, "aria-hidden": !0 })
              }
            ),
            /* @__PURE__ */ p(
              at.Item,
              {
                "aria-label": `Delete ${Se}`,
                title: `Delete ${Se}`,
                className: `shrink-0 ${w.btnSize} rounded flex items-center justify-center outline-none cursor-pointer mr-1 ${t.length <= N ? w.btnDisabled : re ? w.btnDangerActive : w.btnDanger}`,
                onSelect: (Ae) => {
                  Ae.preventDefault(), c(H.id);
                },
                onTouchStart: () => {
                },
                disabled: m || t.length <= N,
                children: /* @__PURE__ */ p(Mo, { className: w.btnIcon, "aria-hidden": !0 })
              }
            )
          ] })
        ] }) }),
        Z && ae && /* @__PURE__ */ p(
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
      d && /* @__PURE__ */ I(vt, { children: [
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
              /* @__PURE__ */ p(Qr, { className: `${w.btnIcon} ${w.icon}` }),
              "Reset to Default"
            ]
          }
        )
      ] }),
      (l || u || a || f) && /* @__PURE__ */ p(at.Separator, { className: w.separator }),
      l && /* @__PURE__ */ I(
        at.Item,
        {
          className: `w-full text-left ${w.itemPad} rounded flex items-center gap-2 transition-colors outline-none cursor-pointer select-none ${w.itemDefault} ui-row`,
          onSelect: (H) => {
            H.preventDefault();
            const re = l();
            re && ke(re, "");
          },
          onTouchStart: () => {
          },
          disabled: m,
          children: [
            /* @__PURE__ */ p(Zi, { className: `${w.btnIcon} ${w.icon}` }),
            "New ",
            Be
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
            /* @__PURE__ */ p(Mo, { className: `${w.btnIcon} ${w.icon}` }),
            "Trash"
          ]
        }
      )
    ] })
  ] });
}
function yr({
  onClick: n,
  icon: e,
  disabled: t = !1,
  variant: r = "default",
  className: i = "",
  children: o,
  keepOpen: s = !1,
  selected: c = !1,
  rightAction: l,
  trailing: u,
  group: a,
  itemId: d
}) {
  var B;
  Qo();
  const f = ui(), h = es(), m = tl(), y = S(!1), v = S(null), b = Xu(), x = !!b && d !== void 0, C = b && d !== void 0 ? b.isSelected(d) : c, k = t || (b && d !== void 0 ? !b.canToggle(d) : !1), N = () => {
    k || (b && d !== void 0 ? b.toggle(d) : n());
  }, T = ro(N, k), { myIndex: O, highlighted: F, setPointer: w, api: R } = ol({
    label: () => nl(o),
    activate: N,
    disabled: k,
    group: a,
    itemId: d
  }), { query: L } = ad(), P = L.trim() !== "" && O < 0, V = ud(), J = a == null ? void 0 : a.trim(), ae = !!J && O >= 0 && (O === 0 || ((B = R == null ? void 0 : R.items[O - 1]) == null ? void 0 : B.group) !== J), le = J && b ? ((R == null ? void 0 : R.items) ?? []).filter((K) => K.group === J && K.itemId).map((K) => K.itemId).filter((K) => !b.isDisabled(K)) : [], ie = b && le.length > 0 ? b.groupState(le) : "none", _ = r === "danger" ? f.itemDanger : f.itemDefault;
  return /* @__PURE__ */ I(vt, { children: [
    ae && /* Sticky wrapper: visual only — header keeps its exact look/hover and
    the Radix Item stays its sibling (keyboard order untouched). */
    /* @__PURE__ */ p("div", { "data-sticky-header": !0, children: /* @__PURE__ */ p(
      "div",
      {
        "data-menu-group": J,
        role: "presentation",
        className: `ui-label shrink-0 select-none font-semibold uppercase tracking-wider ${b && le.length > 0 ? "" : "pointer-events-none"}`,
        style: m,
        children: b && le.length > 0 ? /* @__PURE__ */ I("span", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ p(
            "button",
            {
              type: "button",
              tabIndex: -1,
              "aria-label": `Select all ${J}`,
              onMouseDown: (K) => K.preventDefault(),
              onClick: () => b.toggleGroup(le),
              className: "flex shrink-0 cursor-pointer items-center justify-center rounded pointer-events-auto",
              children: /* @__PURE__ */ p(
                _i,
                {
                  checked: ie === "all",
                  indeterminate: ie === "some",
                  indicator: b.indicator
                }
              )
            }
          ),
          /* @__PURE__ */ p("span", { className: "flex-1 truncate", children: J })
        ] }) : J
      }
    ) }),
    /* @__PURE__ */ I(
      at.Item,
      {
        ref: v,
        id: V && O >= 0 ? `${V}-opt-${O}` : void 0,
        "data-ei": O >= 0 ? O : void 0,
        ...x ? { role: "menuitemcheckbox", "aria-checked": C } : {},
        style: { ...h, display: P ? "none" : void 0 },
        className: `w-full text-left rounded flex items-center gap-2 outline-none cursor-pointer select-none ${_} ${x ? "" : c ? "ui-item-selected" : ""} ${F ? "ui-item-highlighted" : ""} ${k ? "opacity-30 pointer-events-none" : ""} ${i}`,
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
          x && /* @__PURE__ */ p(_i, { checked: C, disabled: k, indicator: b.indicator }),
          e && /* @__PURE__ */ p("span", { className: `${f.icon} shrink-0`, children: e }),
          /* @__PURE__ */ p("span", { className: "flex-1 truncate", children: o }),
          u && /* @__PURE__ */ p("span", { className: "shrink-0 ml-1 flex items-center", children: u }),
          l && /* @__PURE__ */ p(
            "span",
            {
              className: `shrink-0 ml-1 p-0.5 rounded ${f.rightAction}`,
              title: l.title,
              onPointerDown: (K) => {
                K.stopPropagation(), K.preventDefault(), y.current = !0, l.onClick();
              },
              onPointerUp: (K) => K.stopPropagation(),
              onClick: (K) => {
                K.stopPropagation(), K.preventDefault();
              },
              children: l.icon
            }
          )
        ]
      }
    )
  ] });
}
function sl({ id: n, label: e, icon: t, width: r, side: i = "right", children: o, contentClassName: s, touchPresentation: c }) {
  const { chain: l, setChain: u, morph: a, keyboardOpened: d, setKeyboardOpened: f } = Tn(ts), h = l.includes(n), m = c ?? "replace", y = Je && m === "accordion", v = Je && m === "replace", b = l[l.length - 1] === n;
  Qo();
  const x = od(), C = Pr(), k = S(null), N = S(null), T = S(null), O = S(null), F = S(0), w = S(0), R = S(null), [L, P] = ne(h), [V, J] = ne(!1), ae = !h && L;
  ce(() => {
    h && P(!0);
  }, [h]);
  const le = () => u((E) => {
    const G = E.indexOf(n);
    return G >= 0 ? E.slice(0, G) : E;
  }), ie = (E, G) => {
    var Re;
    const fe = (Re = k.current) == null ? void 0 : Re.ownerDocument;
    if (!fe) return;
    let Pe = 0;
    const we = () => {
      fe.removeEventListener("click", ue, !0), fe.removeEventListener("pointerdown", se, !0), Pe && window.clearTimeout(Pe);
    }, ue = (Qe) => {
      if (Math.hypot(Qe.clientX - E, Qe.clientY - G) > 14) {
        we();
        return;
      }
      const dt = Qe.target;
      if (dt != null && dt.closest('[role="menuitem"]')) {
        we();
        return;
      }
      Qe.preventDefault(), Qe.stopImmediatePropagation(), we();
    }, se = () => we();
    fe.addEventListener("click", ue, !0), fe.addEventListener("pointerdown", se, !0), Pe = window.setTimeout(we, 600);
  }, _ = () => {
    if (v && wr(a)) {
      const E = N.current, G = O.current;
      if (E && G && E.isConnected && G.isConnected) {
        const fe = E.getBoundingClientRect();
        delete G.dataset.submenuOpen, delete G.dataset.submenuInert, E.style.visibility = "hidden", Ki(w, G, fe);
      }
    }
    le();
  }, B = oo(), K = ns(), me = S(K);
  me.current = K;
  const A = S(null);
  ce(() => {
    var G;
    const E = {
      label: e,
      activate: () => {
        f(n), u((fe) => fe.includes(n) ? fe : [...fe, n]);
      },
      submenu: !0
    };
    return A.current = E, (G = me.current) == null ? void 0 : G.register(E);
  }, []);
  const ee = K && A.current ? K.items.indexOf(A.current) : -1, ke = ee >= 0 && ee === K.highlightedIndex, ge = Q(() => {
    const E = k.current;
    if (!E) return null;
    const G = E.getBoundingClientRect();
    return { left: G.left, top: G.top, width: G.width, height: G.height };
  }, []), Me = no({
    visible: h,
    /* Replace owns the transition (FLIP via playRectMorph on both edges);
       the generic scale/fade would fight it. Desktop side flyouts keep it. */
    morph: a && !v,
    anchor: ge,
    onClosed: () => P(!1)
  }), Be = S(() => {
  }), Le = S(() => {
  }), Ne = S(() => {
  });
  rs(h && b, B, Be, {
    onCloseSub: () => {
      _(), K && ee >= 0 && K.setHighlighted(ee, "keyboard");
    }
  });
  const H = S(d);
  H.current = d, ce(() => {
    h && (H.current === n ? (B.setHighlighted(0, "keyboard"), requestAnimationFrame(() => {
      var E;
      return (E = N.current) == null ? void 0 : E.focus();
    }), f(null)) : B.setHighlighted(-1, "keyboard"));
  }, [h]), ss(h, Le), is(h, B, Be, N, !b, Ne), ce(() => {
    if (!y || !h) return;
    const E = k.current, G = (E == null ? void 0 : E.closest("[data-submenu-panel]")) ?? (E == null ? void 0 : E.closest('[role="menu"]'));
    if (G)
      return G.dataset.submenuOpen = "accordion", () => {
        delete G.dataset.submenuOpen;
      };
  }, [y, h]);
  const [re, Z] = ne(null);
  st(() => {
    const E = N.current;
    if (!E) return;
    const G = () => {
      const we = T.current;
      if (!we) {
        E.style.removeProperty("--ui-submenu-sticky-top");
        return;
      }
      const ue = getComputedStyle(we), se = (parseFloat(ue.top) || 0) + we.getBoundingClientRect().height + (parseFloat(ue.marginBottom) || 0);
      E.style.setProperty("--ui-submenu-sticky-top", `${Math.max(0, se)}px`);
    };
    G();
    const fe = T.current;
    if (!fe) return () => {
      E.style.removeProperty("--ui-submenu-sticky-top");
    };
    const Pe = new ResizeObserver(G);
    return Pe.observe(fe), () => {
      Pe.disconnect(), E.style.removeProperty("--ui-submenu-sticky-top");
    };
  }, [h, re, V]), ce(() => {
    if (!h || !V) return;
    const E = N.current;
    if (E)
      return Uo(E);
  }, [h, V, re]), st(() => {
    if (!h || !Je || y) {
      Z(null);
      return;
    }
    const E = k.current, G = E == null ? void 0 : E.closest('[role="menu"]');
    if (!E || !G) return;
    O.current = G;
    const fe = E.getBoundingClientRect(), Pe = G.getBoundingClientRect(), we = parseInt(getComputedStyle(G).zIndex, 10) || 0;
    Z({
      presentation: "replace",
      sideOffset: Pe.left - fe.right,
      alignOffset: Pe.top - fe.top,
      width: Pe.width,
      childZ: we + 2
    }), G.dataset.submenuOpen = "replace", N.current && wr(a) && (N.current.style.visibility = "hidden");
    const ue = window.setTimeout(() => {
      G.isConnected && (G.dataset.submenuInert = "replace");
    }, 320);
    return () => {
      window.clearTimeout(ue), delete G.dataset.submenuOpen, delete G.dataset.submenuInert, O.current === G && (O.current = null);
    };
  }, [h, m]), st(() => {
    if (!h || !v || !re || !V || !wr(a)) return;
    const E = N.current, G = O.current;
    if (!E || !G) return;
    E.style.visibility = "hidden";
    let fe = 0, Pe = 0;
    return fe = requestAnimationFrame(() => {
      Pe = requestAnimationFrame(() => {
        if (!E.isConnected || !G.isConnected) return;
        const we = G.getBoundingClientRect();
        !we.width || !we.height || (E.style.visibility = "visible", Ki(F, E, we));
      });
    }), () => {
      cancelAnimationFrame(fe), cancelAnimationFrame(Pe);
    };
  }, [h, v, re, V]), ht.useLayoutEffect(() => {
    var G;
    if (!h || B.highlightedIndex < 0 || B.pointerDriven) return;
    const E = (G = N.current) == null ? void 0 : G.querySelector(`[data-ei="${B.highlightedIndex}"]`);
    Ln(E, "nearest", N.current);
  }, [h, B.highlightedIndex, B.pointerDriven]);
  const ve = S(null), Se = Q((E) => {
    var G;
    if (E) {
      E.addEventListener("keydown", Be.current, { capture: !0 }), E.addEventListener("wheel", Le.current, { passive: !1 });
      const fe = E.ownerDocument;
      ve.current = fe, fe.addEventListener("keydown", Ne.current, { capture: !0 });
    } else
      (G = ve.current) == null || G.removeEventListener("keydown", Ne.current, { capture: !0 }), ve.current = null;
    N.current = E, J(!!E), Me(E);
  }, [Me]), Ie = ut(), Ae = { padding: `${Y(8, 12, Ie)}px ${Y(12, 16, Ie)}px`, fontSize: Y(12, 14, Ie) }, gt = `w-full text-left rounded flex items-center gap-2 outline-none cursor-pointer select-none justify-between ui-item${ke ? " ui-item-highlighted" : ""}${ae ? " ui-sub-closing" : ""}`, Ue = `ui-menu rounded-lg shadow-xl z-[210] p-1 flex flex-col select-none max-h-[min(85vh,calc(100dvh-16px))] overflow-y-auto min-w-0 scrollbar-custom ${r || "w-48"} ${s || ""}`;
  return /* @__PURE__ */ I(at.Sub, { open: h || L, onOpenChange: (E) => u((G) => {
    if (!E) {
      const fe = G.indexOf(n);
      return fe >= 0 ? G.slice(0, fe) : G;
    }
    return G.includes(n) ? G : [...G, n];
  }), children: [
    /* @__PURE__ */ I(
      at.SubTrigger,
      {
        ref: k,
        "data-ei": ee >= 0 ? ee : void 0,
        "data-submenu-header": Je ? "true" : void 0,
        style: Ae,
        className: gt,
        onTouchStart: () => {
        },
        onPointerEnter: () => {
          K && ee >= 0 && K.setHighlighted(ee, "pointer");
        },
        onPointerDown: (E) => {
          E.pointerType === "pen" ? (E.preventDefault(), u((G) => h ? G.slice(0, G.indexOf(n)) : [...G, n])) : v && E.pointerType === "touch" && (R.current = { x: E.clientX, y: E.clientY });
        },
        onPointerUp: (E) => {
          if (!v || E.pointerType !== "touch") return;
          const G = R.current;
          R.current = null, !(!G || h) && (Math.hypot(E.clientX - G.x, E.clientY - G.y) > 8 || (f(null), ie(E.clientX, E.clientY), u((fe) => fe.includes(n) ? fe : [...fe, n])));
        },
        onPointerCancel: () => {
          R.current = null;
        },
        onClick: (E) => {
          if (_c(E.currentTarget, E)) {
            E.preventDefault();
            return;
          }
          !y || !h || (E.preventDefault(), E.stopPropagation(), _());
        },
        children: [
          i === "left" && /* @__PURE__ */ p(Oi, { className: "w-3 h-3 ui-icon rotate-180 order-first" }),
          /* @__PURE__ */ I("span", { className: "flex items-center gap-2", children: [
            t && /* @__PURE__ */ p("span", { className: "ui-icon shrink-0", children: t }),
            e
          ] }),
          i === "right" && /* @__PURE__ */ p(Oi, { className: "w-3 h-3 ui-icon" })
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
        className: Ue,
        align: re ? "start" : void 0,
        sideOffset: re ? re.sideOffset : 8,
        alignOffset: re ? re.alignOffset : -4,
        collisionPadding: 8,
        style: re ? { width: re.width, zIndex: re.childZ } : void 0,
        onPointerLeave: B.pointerLeave,
        onFocusOutside: (E) => {
          const G = E.target, fe = N.current;
          if (!G || !fe) return;
          const Pe = G.closest('[role="menu"], [data-radix-menu-content], [data-radix-popper-content-wrapper]');
          if (!Pe) return;
          if (fe.contains(G) || fe.contains(Pe)) {
            E.preventDefault();
            return;
          }
          const we = Pe.getAttribute("aria-labelledby"), ue = we ? G.ownerDocument.getElementById(we) : null;
          ue && fe.contains(ue) && E.preventDefault();
        },
        children: /* @__PURE__ */ I(di.Provider, { value: B, children: [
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
                yr,
                {
                  keepOpen: !0,
                  onClick: _,
                  icon: /* @__PURE__ */ p(Tc, { className: "h-3.5 w-3.5 shrink-0" }),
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
const ur = 8, Cg = ({ open: n, x: e, y: t, onClose: r, children: i, containerRef: o, label: s = "Context menu", theme: c, morph: l = !0 }) => {
  const u = Xt(), a = c ? { theme: c, attrs: { "data-theme": c } } : u ? Vc(void 0, u) : { theme: "light", attrs: { "data-theme": "light" } }, { theme: d } = a, f = ut(), h = Y(12, 14, f), m = S(null), y = ai(), [v, b] = ne(!1), [x, C] = ne([]), [k, N] = ne(null), T = oo();
  ce(() => {
    if (n)
      return T.setHighlighted(-1, "keyboard"), Wc(r);
  }, [n, r]);
  const O = S({ left: e, top: t });
  n && (O.current = { left: e, top: t });
  const F = Q(() => ({ left: O.current.left, top: O.current.top, width: 0, height: 0 }), []), w = no({
    visible: !0,
    morph: l,
    anchor: F,
    cloneOnUnmount: !0
  }), R = S(() => {
  }), L = S(() => {
  }), P = S(() => {
  });
  rs(n, T, R), st(() => {
    if (!n || T.highlightedIndex < 0 || T.pointerDriven) return;
    const ie = m.current;
    Ln(
      ie == null ? void 0 : ie.querySelector(`[data-ei="${T.highlightedIndex}"]`),
      "nearest",
      ie
    );
  }, [n, T.highlightedIndex, T.pointerDriven]), ss(n, L), is(n, T, R, m, x.length > 0, P);
  const V = S(null), J = Q((ie) => {
    var _;
    if (ie) {
      ie.addEventListener("keydown", R.current, { capture: !0 }), ie.addEventListener("wheel", L.current, { passive: !1 });
      const B = ie.ownerDocument;
      V.current = B, B.addEventListener("keydown", P.current, { capture: !0 });
    } else
      (_ = V.current) == null || _.removeEventListener("keydown", P.current, { capture: !0 }), V.current = null;
    m.current = ie, b(!!ie), w(ie);
  }, [w]), [ae, le] = ne(null);
  return st(() => {
    var H;
    if (!n || !v || !m.current) return;
    const ie = m.current, _ = ie.offsetWidth, B = ie.offsetHeight, K = y ?? null, me = K ? Fc(K) : { x: 0, y: 0, width: 0, height: 0 }, A = K ? Bc(K.document) : { left: 0, right: 0, top: 0, bottom: 0 }, ee = (H = o == null ? void 0 : o.current) == null ? void 0 : H.getBoundingClientRect(), ke = (ee ? ee.right : me.x + me.width) - A.right, ge = (ee ? ee.bottom : me.y + me.height) - A.bottom, Me = (ee ? ee.left : me.x) + A.left, Be = (ee ? ee.top : me.y) + A.top;
    let Le = Math.max(Be + ur, O.current.top), Ne = Math.max(Me + ur, O.current.left);
    Ne + _ > ke && (Ne = Math.max(Me + ur, ke - _ - ur)), Le + B > ge && (Le = Math.max(Be + ur, ge - B - ur)), le({ left: Ne, top: Le });
  }, [n, v, e, t, o]), n ? /* @__PURE__ */ I(at.Root, { open: n, onOpenChange: (ie) => {
    ie || r();
  }, modal: !1, children: [
    /* @__PURE__ */ p(at.Trigger, { asChild: !0, children: /* @__PURE__ */ p("span", { style: { position: "fixed", inset: 0 }, "aria-hidden": "true" }) }),
    /* @__PURE__ */ p(at.Portal, { children: /* @__PURE__ */ p(Xo.Provider, { value: d, children: /* @__PURE__ */ p(Zo.Provider, { value: a.attrs, children: /* @__PURE__ */ p(ts.Provider, { value: { chain: x, setChain: C, morph: l, keyboardOpened: k, setKeyboardOpened: N }, children: /* @__PURE__ */ p(di.Provider, { value: T, children: /* @__PURE__ */ p(
      at.Content,
      {
        ref: J,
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
}, Ng = ({ onClick: n, variant: e = "default", icon: t, disabled: r = !1, selected: i = !1, trailing: o, children: s }) => {
  const c = ut(), l = { padding: `${Y(8, 12, c)}px ${Y(12, 16, c)}px`, fontSize: Y(12, 14, c) }, u = ns(), a = S(u);
  a.current = u;
  const d = S(null), f = jc();
  ce(() => {
    var v;
    const y = { label: nl(s), activate: () => {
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
      style: l,
      className: `w-full text-left flex items-center gap-2 rounded cursor-pointer ${r ? "opacity-40 cursor-default" : e === "danger" ? "ui-item ui-item-danger" : "ui-item"} ${i ? "ui-item-selected" : ""} ${m ? "ui-item-highlighted" : ""}`,
      children: [
        t,
        /* @__PURE__ */ p("span", { className: "flex-1 truncate", children: s }),
        o && /* @__PURE__ */ p("span", { className: "shrink-0 ml-1 flex items-center", children: o })
      ]
    }
  );
}, Tg = () => /* @__PURE__ */ p(at.Separator, { className: "ui-sep my-1" }), Eg = (n) => /* @__PURE__ */ p(sl, { ...n, width: n.width || "min-w-[180px]!", contentClassName: "z-[10000]" }), ot = 8, cl = "[data-modal-stack]", $i = 0.94;
function Ps({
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
function dr() {
  return typeof window < "u" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
function Bn(n) {
  if (!n) return { top: 0, height: 0, bottom: 0 };
  const e = n.visualViewport, t = e ? e.offsetTop : 0, r = e ? e.height : n.innerHeight;
  return { top: t, height: r, bottom: t + r };
}
function pd(n, e, t) {
  const r = ++n.current;
  e.style.transition = "none", e.style.transformOrigin = "center", e.style.transform = `scale(${$i})`, e.getBoundingClientRect(), requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      n.current === r && (e.style.transition = `transform ${Vt}ms ${qn}`, e.style.transform = "none", window.setTimeout(() => {
        n.current === r && (e.style.transition = "", e.style.transform = "", e.style.transformOrigin = "", t());
      }, Vt + 60));
    });
  });
}
function zs(n, e, t) {
  const r = ++n.current, i = e.getBoundingClientRect(), o = 1 - $i, s = { left: i.left + i.width * o / 2, top: i.top + i.height * o / 2, width: i.width * $i, height: i.height * $i };
  e.style.transition = `transform ${Vt}ms ${qn}, opacity 170ms ease`, e.style.transformOrigin = "0 0", e.style.transform = Pc(i, s), e.style.opacity = "0", window.setTimeout(() => {
    n.current === r && (e.style.visibility = "hidden", t(), requestAnimationFrame(() => {
      n.current !== r || e.isConnected || (e.style.transition = "", e.style.transform = "", e.style.transformOrigin = "", e.style.opacity = "", e.style.visibility = "");
    }));
  }, Vt + 60);
}
function bo(n) {
  const e = n.parentNode;
  return e ? Array.from(e.children).filter((t) => ln(t) && t !== n && t.matches(cl) && (t.compareDocumentPosition(n) & Node.DOCUMENT_POSITION_FOLLOWING) !== 0).filter((t) => t.getAttribute("data-state") === "open") : [];
}
function Si(n) {
  const e = n.parentNode;
  return e ? Array.from(e.children).filter((t) => ln(t) && t !== n && t.matches(cl) && (t.compareDocumentPosition(n) & Node.DOCUMENT_POSITION_PRECEDING) !== 0).filter((t) => t.getAttribute("data-state") === "open") : [];
}
function ll({
  open: n,
  onClose: e,
  title: t,
  icon: r,
  width: i,
  footer: o,
  children: s,
  onReset: c,
  morph: l = !0,
  flat: u = !1,
  closable: a = !0,
  dismissOnBackdrop: d = !0,
  theme: f,
  surface: h,
  accent: m
}) {
  const y = Xt(), v = Yo(
    { mode: f, accent: m, surface: h, context: "surface" },
    y
  ), b = v.mode, x = v.surface, C = v.accent, k = S(null), N = S(null), T = S(null), O = ut(), F = Y(20, 24, O), w = Y(10, 12, O), R = Y(12, 14, O), L = Y(14, 16, O), P = Y(20, 24, O), V = Y(20, 24, O), J = Y(20, 24, O), ae = Y(14, 16, O), le = Y(16, 20, O), ie = Y(36, 44, O), _ = -(ie - Math.round(R * 1.42)) / 2, B = -(ie - Math.round(L * 1.42)) / 2, K = -(ie - ae) / 2, me = -(ie - le) / 2, A = Y(10, 12, O), ee = Y(12, 14, O), ke = Y(8, 10, O), ge = Y(4, 6, O), Me = { padding: `${w}px ${F}px` }, Be = { fontSize: R }, Le = { padding: `${V}px ${P}px 16px ${P}px` }, Ne = { fontSize: L }, H = { padding: `0 ${P}px 16px` }, re = { padding: `${J}px ${P}px` }, Z = { fontSize: A, padding: `${ge}px ${ke}px` }, [ve, Se] = ne(!1), Ie = S(null), Ae = Q((D) => {
    k.current = D, D && (Ie.current = D), Se(D !== null);
  }, []), gt = Pr(), Ue = ai(), E = S(Ue);
  E.current = Ue;
  const G = S(null), fe = S(!1), [Pe, we] = ne(null), ue = S(null), se = S(!1), Re = S(!1), Qe = S(0), dt = S({ w: 0, h: 0 }), ct = S(!1), [j, de] = ne(!1), [He, De] = ne(!1), $e = S(0), Yt = S(!1), [un, Zt] = ne(!1), Jt = S(l);
  Jt.current = l;
  const We = S(!1), tt = S(!1), kt = () => {
    tt.current = !0, de(!0);
  }, St = () => {
    tt.current = !1, de(!1);
  };
  ce(() => {
    n || (we(null), ct.current = !1, se.current = !1, De(!1));
  }, [n]), st(() => {
    if (n && !fe.current) {
      const D = E.current ?? (typeof window < "u" ? window : null), he = (D == null ? void 0 : D.document) ?? (typeof document < "u" ? document : null);
      he && (Ie.current = null, G.current = Eu(he, k.current));
    }
    fe.current = n;
  }, [n]);
  const lt = Q((D) => {
    D.preventDefault();
    const he = G.current;
    if (!he) return;
    const ye = Ie.current;
    ye && (ye.isConnected || (G.current = null, Mu(he, ye)));
  }, []);
  st(() => {
    if (!n || ct.current || !ve || !k.current) return;
    ct.current = !0;
    const D = k.current.getBoundingClientRect(), he = E.current ?? null, ye = (he == null ? void 0 : he.innerWidth) ?? 0, _e = Bn(he);
    we({
      left: Math.max(ot, Math.min((ye - D.width) / 2, ye - D.width - ot)),
      top: Math.max(_e.top + ot, Math.min(_e.top + (_e.height - D.height) / 2, _e.bottom - D.height - ot))
    });
  }, [n, ve]), st(() => {
    if (!n || !ve || !l || dr() || !k.current) return;
    const D = k.current, he = bo(D), ye = he[he.length - 1];
    kt(), ye ? Ki($e, D, ye.getBoundingClientRect(), St) : pd($e, D, St);
  }, [n, ve]);
  const en = Q(() => {
    if (!a || Yt.current) return;
    const D = k.current, he = !!D && bo(D).length > 0;
    if (!D || !l || dr() || he) {
      e();
      return;
    }
    Yt.current = !0, Zt(!0), We.current = !0, kt(), zs($e, D, () => {
      Yt.current = !1, Zt(!1), St(), e();
    });
  }, [l, e, a]), zt = Q(() => {
    const D = k.current;
    if (!D || We.current || !Jt.current || dr() || bo(D).length > 0) return;
    const he = D.ownerDocument, ye = D.cloneNode(!0);
    ye.removeAttribute("data-modal-stack"), ye.removeAttribute("data-state"), ye.removeAttribute("role"), ye.removeAttribute("data-aria-hidden"), ye.removeAttribute("tabindex"), ye.setAttribute("aria-hidden", "true"), ye.style.pointerEvents = "none", he.body.appendChild(ye), zs({ current: 0 }, ye, () => {
      ye.isConnected && ye.remove();
    });
  }, []);
  st(() => () => zt(), [zt]);
  const Ut = S(n);
  st(() => {
    const D = Ut.current;
    Ut.current = n, D && !n && zt();
  }, [n, ve, zt]), ce(() => {
    if (!n || !ve || !l || !k.current) return;
    const D = k.current, he = D.parentNode;
    if (!he) return;
    let ye = 0, _e = null, je = !1;
    const xe = () => {
      ye = 0;
      const Ke = Si(D);
      if (Ke.length > 0)
        D.style.opacity = "", D.style.pointerEvents = "", _e = Ke[Ke.length - 1].getBoundingClientRect(), je = !0, ye = requestAnimationFrame(xe);
      else if (je) {
        je = !1, _e && !dr() && (kt(), Ki($e, D, _e, St)), _e = null;
        const $t = E.current ?? null;
        $t == null || $t.setTimeout(() => {
          !D || !D.isConnected || getComputedStyle(D).opacity !== "1" && (D.style.opacity = "1", D.style.pointerEvents = "");
        }, 240);
      }
    }, qe = new MutationObserver(() => {
      !ye && Si(D).length > 0 && (ye = requestAnimationFrame(xe));
    });
    return qe.observe(he, { childList: !0 }), () => {
      qe.disconnect(), ye && cancelAnimationFrame(ye);
    };
  }, [n, ve]), ce(() => {
    if (!ve || !l || dr() || !k.current) return;
    const D = k.current;
    let he = Math.round(D.getBoundingClientRect().height), ye = !1;
    const _e = new ResizeObserver(() => {
      if (!D.isConnected) return;
      const je = Math.round(D.getBoundingClientRect().height);
      if (!ye) {
        ye = !0, he = je;
        return;
      }
      if (Math.abs(je - he) < 1) return;
      if (ue.current || Yt.current || Si(D).length > 0) {
        he = je;
        return;
      }
      if (tt.current) return;
      const xe = he;
      he = je, kt();
      const qe = D.getBoundingClientRect(), Ke = Bn(E.current ?? null), $t = !se.current && !Re.current, dn = $t ? Ke.top + (Ke.height - xe) / 2 : qe.top, ze = $t ? Ke.top + (Ke.height - je) / 2 : qe.top;
      D.style.transition = "none", D.style.height = `${xe}px`, $t && (D.style.top = `${dn}px`), N.current && (N.current.style.overflow = "hidden"), D.getBoundingClientRect(), requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          D.style.height === `${xe}px` && (D.style.transition = `height ${Vt}ms ${qn}${$t ? `, top ${Vt}ms ${qn}` : ""}`, D.style.height = `${je}px`, $t && (D.style.top = `${ze}px`), window.setTimeout(() => {
            D.style.height === `${je}px` && (D.style.transition = "", D.style.height = "", N.current && (N.current.style.overflow = ""), $t && we({ left: qe.left, top: ze }), St());
          }, Vt + 60));
        });
      });
    });
    return _e.observe(D), () => _e.disconnect();
  }, [ve]), ce(() => {
    if (!ve || !k.current || l && !dr()) return;
    const D = k.current, he = new ResizeObserver(() => {
      if (!D.isConnected || ue.current || Yt.current || Re.current || Si(D).length > 0) return;
      const ye = E.current ?? null, _e = Bn(ye), je = (ye == null ? void 0 : ye.innerWidth) ?? 0, xe = D.getBoundingClientRect(), qe = Math.max(_e.top + ot, Math.min(xe.top, _e.bottom - xe.height - ot)), Ke = Math.max(ot, Math.min(xe.left, je - xe.width - ot));
      (Math.abs(qe - xe.top) > 0.5 || Math.abs(Ke - xe.left) > 0.5) && we({ left: Ke, top: qe });
    });
    return he.observe(D), () => he.disconnect();
  }, [ve, l]);
  const Kt = Q(() => {
    const D = k.current;
    if (!D) return null;
    const he = D.getBoundingClientRect();
    return { left: he.left, top: he.top, width: he.width, height: he.height };
  }, []), $ = Q((D, he) => {
    const ye = E.current ?? null, _e = (ye == null ? void 0 : ye.innerWidth) ?? 0, je = Bn(ye), xe = Kt(), qe = xe ? xe.width : Math.min(_e - ot * 2, 576), Ke = xe ? xe.height : Math.min(je.height - ot * 2, 400);
    return {
      left: Math.max(ot, Math.min(D, _e - qe - ot)),
      top: Math.max(je.top + ot, Math.min(he, je.bottom - Ke - ot))
    };
  }, [Kt]);
  ce(() => {
    if (!n) return;
    const D = E.current ?? null, he = (D == null ? void 0 : D.visualViewport) ?? null;
    if (!D || !he) return;
    const ye = 120;
    Re.current = !1, dt.current = { w: D.innerWidth, h: D.innerHeight };
    let _e = 0;
    const je = () => {
      if (Yt.current || ue.current) return;
      const qe = (D == null ? void 0 : D.innerHeight) ?? 0, Ke = (D == null ? void 0 : D.innerWidth) ?? 0, dn = Bn(D).height < qe - ye, ze = qe < dt.current.h - ye && Ke === dt.current.w;
      dn || ze ? (Re.current = !0, Qe.current && (clearTimeout(Qe.current), Qe.current = 0)) : Qe.current || (Qe.current = (D == null ? void 0 : D.setTimeout(() => {
        Re.current = !1, Qe.current = 0, De(!1);
      }, 600)) ?? 0), De(Re.current), !_e && (_e = requestAnimationFrame(() => {
        var jt;
        _e = 0;
        const Nt = k.current;
        if (!Nt) return;
        const Ot = Bn(E.current ?? null), yt = Nt.getBoundingClientRect(), fn = ((jt = E.current) == null ? void 0 : jt.innerWidth) ?? 0, Mn = (D == null ? void 0 : D.innerHeight) ?? 0, Tt = Ot.height < Mn - ye || Mn < dt.current.h - ye && (D == null ? void 0 : D.innerWidth) === dt.current.w;
        dt.current = { w: (D == null ? void 0 : D.innerWidth) ?? 0, h: Mn };
        const hn = yt.top >= Ot.top + ot && yt.bottom <= Ot.bottom - ot, zn = () => {
          we({
            left: Math.max(ot, Math.min((fn - yt.width) / 2, fn - yt.width - ot)),
            top: Math.max(Ot.top + ot, Math.min(Ot.top + (Ot.height - yt.height) / 2, Ot.bottom - yt.height - ot))
          });
        };
        if (Tt && !Je) {
          if (se.current) {
            hn || we($(yt.left, yt.top));
            return;
          }
          if (hn) return;
          zn();
          return;
        }
        if (!Re.current) {
          if (se.current) {
            hn || we($(yt.left, yt.top));
            return;
          }
          hn || zn();
        }
      }));
    };
    he.addEventListener("resize", je), he.addEventListener("scroll", je);
    const xe = () => {
      Yt.current || ue.current || _e || (_e = requestAnimationFrame(() => {
        _e = 0;
        const qe = k.current;
        if (!qe) return;
        const Ke = E.current ?? null, $t = Bn(Ke), dn = (Ke == null ? void 0 : Ke.innerWidth) ?? 0, ze = qe.getBoundingClientRect();
        if (se.current) {
          we($(ze.left, ze.top));
          return;
        }
        we({
          left: Math.max(ot, Math.min((dn - ze.width) / 2, dn - ze.width - ot)),
          top: Math.max($t.top + ot, Math.min($t.top + ($t.height - ze.height) / 2, $t.bottom - ze.height - ot))
        });
      }));
    };
    return D.addEventListener("orientationchange", xe), () => {
      he.removeEventListener("resize", je), he.removeEventListener("scroll", je), D.removeEventListener("orientationchange", xe), _e && cancelAnimationFrame(_e), Qe.current && clearTimeout(Qe.current);
    };
  }, [n, $]);
  const X = Q((D) => {
    if (D.target.closest("button")) return;
    se.current = !0;
    const he = Kt();
    he && (we($(he.left, he.top)), ue.current = { startX: D.clientX, startY: D.clientY, posX: he.left, posY: he.top }, D.target.setPointerCapture(D.pointerId));
  }, [Kt, $]), Te = Q((D) => {
    const he = ue.current;
    he && (D.preventDefault(), we($(he.posX + D.clientX - he.startX, he.posY + D.clientY - he.startY)));
  }, [$]), Xe = Q(() => {
    ue.current = null;
  }, []), Ce = ue.current !== null, nt = Q(() => {
    se.current = !1;
    const D = E.current ?? null, he = Bn(D), ye = (D == null ? void 0 : D.innerWidth) ?? 0, _e = k.current, je = _e ? _e.getBoundingClientRect() : { width: 0, height: 0 };
    we({
      left: Math.max(ot, Math.min((ye - je.width) / 2, ye - je.width - ot)),
      top: Math.max(he.top + ot, Math.min(he.top + (he.height - je.height) / 2, he.bottom - je.height - ot))
    });
  }, []), Ze = S(0), pt = Q(() => {
    const D = Date.now();
    D - Ze.current < 300 ? (Ze.current = 0, nt()) : Ze.current = D;
  }, [nt]), Dt = Pe !== null, At = Dt ? "" : "left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2", mt = `${i ? `${i} w-full` : "max-w-xl w-full"}`, _t = {
    ...Dt ? { left: Pe.left, top: Pe.top } : {},
    width: `min(100%, calc(100dvw - ${ot * 2}px))`,
    /* Keyboard up: drop the max-height clamp entirely so the modal can exit
       the visible viewport at its natural size instead of being compressed. */
    ...He ? {} : { maxHeight: `calc(100dvh - ${ot * 2}px)` }
  }, Fr = Q((D) => {
    if (D.key !== "Enter" || D.shiftKey || D.metaKey || D.ctrlKey || D.altKey) return;
    const he = D.target, ye = T.current;
    if (!(!!he.closest("[data-modal-close]") || !!ye && ye.contains(he) && !!he.closest('button, a, [role="button"]')) && he.closest('input, textarea, select, button, a, [contenteditable], [role="button"], [role="menuitem"], [role="option"], [role="radio"], [role="checkbox"]') || document.querySelector('[data-radix-menu-content][data-state="open"], [data-radix-popper-content-wrapper][data-state="open"]') || !ye) return;
    const je = Array.from(ye.querySelectorAll("button[data-modal-confirm]")), xe = je.length > 0 ? je : Array.from(ye.querySelectorAll("button")), qe = xe[xe.length - 1];
    !qe || qe.disabled || (D.preventDefault(), qe.click());
  }, []);
  return /* @__PURE__ */ p(Jo, { theme: v, children: /* @__PURE__ */ p(Xn.Root, { open: n, onOpenChange: (D) => {
    D || en();
  }, children: /* @__PURE__ */ I(Xn.Portal, { container: gt ?? void 0, children: [
    /* @__PURE__ */ p(
      Xn.Overlay,
      {
        className: `ui-modal-overlay fixed inset-0 z-[9999]${un ? " ui-modal-overlay-closing" : ""}`,
        style: { touchAction: "manipulation" },
        onTouchEnd: (D) => {
          document.querySelector('[data-radix-menu-content][data-state="open"], [data-radix-popper-content-wrapper][data-state="open"]') || (D.preventDefault(), d && en());
        }
      }
    ),
    /* @__PURE__ */ I(
      Xn.Content,
      {
        ref: Ae,
        "aria-modal": "true",
        onCloseAutoFocus: lt,
        onKeyDown: Fr,
        onInteractOutside: (D) => {
          d || D.preventDefault();
        },
        "data-modal-stack": !0,
        "data-mode": b,
        "data-accent": C,
        "data-surface": x,
        className: `ui-modal fixed z-[10000] bg-[var(--ui-modal-bg)] border border-[color:var(--ui-modal-border)] rounded-lg shadow-xl overflow-hidden flex flex-col focus:outline-none ${At} ${mt}`,
        style: { touchAction: "manipulation", colorScheme: b, ...Object.keys(_t).length > 0 ? _t : {} },
        children: [
          u ? /* @__PURE__ */ I(
            "div",
            {
              style: Le,
              className: `flex items-center justify-between ${Ce ? "cursor-grabbing" : "cursor-grab"}`,
              "data-testid": "modal-header",
              onPointerDown: (D) => {
                j || X(D);
              },
              onPointerMove: Te,
              onPointerUp: Xe,
              onClick: pt,
              children: [
                /* @__PURE__ */ p(Xn.Title, { style: Ne, className: "font-bold text-[color:var(--ui-modal-title)] truncate", children: t }),
                a && /* @__PURE__ */ p(
                  Ps,
                  {
                    iconSize: le,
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
              style: Me,
              className: `ui-modal-header flex items-center justify-between border-b border-[color:var(--ui-modal-header-border)] shrink-0 bg-[var(--ui-modal-header-bg)] ${Ce ? "cursor-grabbing" : "cursor-grab"}`,
              "data-testid": "modal-header",
              onPointerDown: (D) => {
                j || X(D);
              },
              onPointerMove: Te,
              onPointerUp: Xe,
              onClick: pt,
              children: [
                /* @__PURE__ */ I("div", { className: "flex items-center gap-2 min-w-0", children: [
                  r && /* @__PURE__ */ p("span", { className: "text-[color:var(--ui-modal-icon)] shrink-0", children: r }),
                  /* @__PURE__ */ p(Xn.Title, { style: Be, className: "font-bold text-[color:var(--ui-modal-title)] truncate", children: t })
                ] }),
                /* @__PURE__ */ I("div", { className: "flex items-center gap-2", children: [
                  c && /* @__PURE__ */ I("button", { onClick: c, style: Z, className: "cursor-pointer flex items-center gap-1 text-[color:var(--ui-modal-muted)] hover:text-[color:var(--ui-modal-muted-hover)] transition-colors bg-[var(--ui-modal-control-bg)] hover:bg-[var(--ui-modal-control-hover-bg)] rounded shrink-0", children: [
                    /* @__PURE__ */ p(Qr, { style: { width: ee, height: ee } }),
                    "Reset"
                  ] }),
                  a && /* @__PURE__ */ p(
                    Ps,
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
function md({ children: n }) {
  const e = ut(), t = Y(20, 24, e), r = Y(8, 12, e);
  return /* @__PURE__ */ p("div", { className: "flex items-center justify-end gap-3 border-t border-[color:var(--ui-modal-border)] bg-[var(--ui-modal-footer-bg)]", style: { padding: `${r}px ${t}px` }, children: n });
}
const gd = "inline-flex items-center gap-2 rounded-lg text-xs transition cursor-pointer select-none whitespace-nowrap active:shadow-[inset_0_0_0_2px_var(--ui-panel-bg)]", yd = {
  zinc: "bg-[var(--ui-btn-solid-bg)] text-[color:var(--ui-btn-solid-text)] font-semibold border border-[color:var(--ui-btn-solid-border)] hover:bg-[var(--ui-btn-solid-hover-bg)] hover:border-[color:var(--ui-btn-solid-hover-border)] disabled:opacity-40 disabled:cursor-not-allowed",
  accent: "bg-[var(--ui-accent-solid)] text-[color:var(--ui-accent-action-text)] font-semibold border border-transparent hover:bg-[var(--ui-accent-solid-hover)] disabled:opacity-40 disabled:cursor-not-allowed",
  danger: "bg-[var(--ui-danger-solid)] text-white font-semibold border border-[color:var(--ui-danger-solid)] hover:bg-[var(--ui-danger-solid-hover)] disabled:opacity-40 disabled:cursor-not-allowed"
}, bd = {
  /* Transparent border on every variant — auto-height buttons add the border
     to their height, so the bordered hero would otherwise be 2px taller. */
  ghost: "border border-transparent text-[color:var(--ui-text-muted)] font-medium hover:bg-[var(--ui-footer-ghost-hover-bg)] hover:text-[color:var(--ui-text-strong)] disabled:opacity-50",
  danger: "border border-transparent text-[color:var(--ui-danger-text)] font-medium hover:bg-[var(--ui-danger-hover-bg)] hover:text-[color:var(--ui-danger-hover-text)] disabled:opacity-50",
  "danger-solid": "border border-transparent bg-[var(--ui-danger-solid)] text-white font-semibold hover:bg-[var(--ui-danger-solid-hover)] disabled:opacity-40 disabled:cursor-not-allowed"
};
function Wr({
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
      className: `${gd} ${n === "hero" ? yd[e] : bd[n]} ${t}`,
      ...i
    }
  );
}
function ti(n = "md") {
  const e = Je && Rc() > 0;
  return n === "sm" ? `${e ? "px-3 py-2 text-sm" : "px-2 py-1.5 text-xs"} ui-input` : `${e ? "px-4 py-3 text-sm" : "px-3 py-1.5 text-xs"} ui-input`;
}
function al(n = "md") {
  return n === "sm" ? jn({ px: 8, py: 6, fs: 12 }, { px: 12, py: 8, fs: 14 }) : jn({ px: 10, py: 5, fs: 12 }, { px: 14, py: 9, fs: 14 });
}
const ul = En(null);
function Mg() {
  const n = Tn(ul);
  if (!n) throw new Error("useDialog must be used within DialogProvider");
  return n;
}
function Ag({ children: n, theme: e, accent: t, surface: r }) {
  const [i, o] = ne(null), [s, c] = ne(!1), l = S(null), u = ut(), a = Y(16, 20, u), d = Y(12, 14, u), f = al(), h = S(i);
  h.current = i;
  const m = Q(() => {
    const N = h.current;
    N && (N.kind === "confirm" ? N.resolve(!1) : N.kind === "prompt" ? N.resolve(null) : N.resolve());
  }, []), y = Q((N) => {
    if (N.suppressKey) {
      const T = localStorage.getItem(N.suppressKey);
      if (T && Date.now() < parseInt(T, 10))
        return Promise.resolve(!0);
    }
    return new Promise((T) => {
      m(), c(!1), o({ kind: "confirm", options: N, resolve: T });
    });
  }, [m]), v = Q((N) => new Promise((T) => {
    m(), o({ kind: "prompt", options: N, resolve: T });
  }), [m]), b = Q((N) => new Promise((T) => {
    m(), o({ kind: "alert", options: N, resolve: T });
  }), [m]);
  ce(() => {
    if (i) {
      const N = setTimeout(() => {
        var T;
        return (T = l.current) == null ? void 0 : T.focus();
      }, 50);
      return () => clearTimeout(N);
    }
  }, [i]);
  const x = Q(() => {
    var N, T;
    if (i) {
      if (i.kind === "confirm") {
        const O = i.options;
        O.suppressKey && s && localStorage.setItem(O.suppressKey, String(Date.now() + 864e5)), i.resolve(!0);
      } else i.kind === "prompt" ? i.resolve(((T = (N = l.current) == null ? void 0 : N.value) == null ? void 0 : T.trim()) || null) : i.resolve();
      o(null);
    }
  }, [i, s]), C = i !== null;
  ce(() => {
    if (!C) return;
    const N = (T) => {
      T.key !== "Enter" || T.shiftKey || T.metaKey || T.ctrlKey || T.altKey || (T.preventDefault(), T.stopImmediatePropagation(), !an(T) && x());
    };
    return document.addEventListener("keydown", N, !0), () => document.removeEventListener("keydown", N, !0);
  }, [C, x]);
  const k = Q(() => {
    i && (i.kind === "confirm" ? i.resolve(!1) : i.kind === "prompt" ? i.resolve(null) : i.resolve(), o(null));
  }, [i]);
  return /* @__PURE__ */ I(ul.Provider, { value: { confirm: y, prompt: v, alert: b }, children: [
    n,
    C && /* @__PURE__ */ p(
      ll,
      {
        open: !0,
        onClose: k,
        closable: (i == null ? void 0 : i.kind) !== "alert",
        dismissOnBackdrop: (i == null ? void 0 : i.kind) !== "alert",
        title: (i == null ? void 0 : i.options.title) ?? "",
        width: "max-w-sm",
        flat: !0,
        footer: i && /* @__PURE__ */ I(vt, { children: [
          i.kind !== "alert" && /* @__PURE__ */ p(Wr, { variant: "ghost", onClick: k, children: "Cancel" }),
          i.kind === "alert" ? /* @__PURE__ */ p(Wr, { onClick: x, children: "OK" }) : i.kind === "confirm" ? /* @__PURE__ */ p(
            Wr,
            {
              "data-modal-confirm": !0,
              variant: i.options.danger ? "danger-solid" : "hero",
              onClick: x,
              children: "Confirm"
            }
          ) : /* @__PURE__ */ p(Wr, { "data-modal-confirm": !0, onClick: x, children: "Save" })
        ] }),
        children: /* @__PURE__ */ I("div", { className: "flex flex-col", style: { gap: a }, children: [
          (i == null ? void 0 : i.options.message) && /* @__PURE__ */ p("p", { style: { fontSize: d }, className: "text-[color:var(--ui-text-muted)] leading-relaxed", children: i.options.message }),
          (i == null ? void 0 : i.kind) === "confirm" && i.options.suppressKey && /* @__PURE__ */ p(
            Qc,
            {
              block: !0,
              checked: s,
              onChange: c,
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
const vd = 500, xd = 250, wd = 5, yn = 88, Os = 4;
function kd(n, e) {
  const t = n.querySelectorAll("circle")[1], r = 2 * Math.PI * 40;
  t.style.strokeDasharray = String(r), t.style.strokeDashoffset = String(r);
  const i = performance.now(), o = (s) => {
    const c = s - i, l = Math.min(c / e, 1);
    t.style.strokeDashoffset = String(r * (1 - l)), l < 1 && requestAnimationFrame(o);
  };
  requestAnimationFrame(o);
}
function Sd({ x: n, y: e, ms: t }) {
  const r = S(null), i = Pr();
  return ce(() => {
    r.current && kd(r.current, t);
  }, [t]), eo(
    /* @__PURE__ */ p(
      "div",
      {
        style: {
          position: "fixed",
          left: n - yn / 2,
          top: e - yn / 2,
          width: yn,
          height: yn,
          zIndex: 99999,
          pointerEvents: "none"
        },
        children: /* @__PURE__ */ I("svg", { ref: r, width: yn, height: yn, viewBox: `0 0 ${yn} ${yn}`, children: [
          /* @__PURE__ */ p(
            "circle",
            {
              cx: yn / 2,
              cy: yn / 2,
              r: 40,
              fill: "none",
              stroke: "rgba(0,0,0,0.45)",
              strokeWidth: Os + 2,
              strokeLinecap: "round"
            }
          ),
          /* @__PURE__ */ p(
            "circle",
            {
              cx: yn / 2,
              cy: yn / 2,
              r: 40,
              fill: "none",
              stroke: "rgba(255,255,255,0.85)",
              strokeWidth: Os,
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
function Ig() {
  return { "data-no-longpress": "true" };
}
function Cd(n) {
  const e = n.tagName;
  return !!(e === "INPUT" || e === "TEXTAREA" || e === "SELECT" || e === "BUTTON" || n.isContentEditable || n.closest("[data-no-longpress]") || n.closest("button, input, select, textarea"));
}
function Rg({
  children: n,
  showRing: e = !0,
  longPressMs: t = vd,
  targetSelector: r = "[data-context-menu]",
  shouldStartLongPress: i,
  onLongPress: o
}) {
  const [s, c] = ne(null), l = Wo(), u = S(null), a = S(null), d = S({ x: 0, y: 0, target: null }), f = S(!1), h = Math.min(xd, t * 0.5), m = S(i);
  m.current = i;
  const y = S(o);
  return y.current = o, ce(() => {
    if (!Je || !l) return;
    const v = (k) => {
      if (!Io(k.pointerType) || k.button !== 0) return;
      const N = k.target;
      if (!N.closest(r) || (m.current ? !m.current(N) : Cd(N))) return;
      const T = k.clientX, O = k.clientY;
      d.current = { x: T, y: O, target: k.target }, f.current = !0, e && (a.current = setTimeout(() => c({ x: T, y: O }), h)), u.current = setTimeout(() => {
        if (!f.current) return;
        a.current && (clearTimeout(a.current), a.current = null), c(null);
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
      Math.sqrt(N * N + T * T) > wd && (clearTimeout(u.current), u.current = null, a.current && (clearTimeout(a.current), a.current = null), f.current = !1, c(null));
    }, x = () => {
      u.current !== null && (clearTimeout(u.current), u.current = null), a.current !== null && (clearTimeout(a.current), a.current = null), f.current = !1, c(null);
    }, C = (k) => {
      Io(k.pointerType) && (u.current !== null && (clearTimeout(u.current), u.current = null), a.current !== null && (clearTimeout(a.current), a.current = null), f.current = !1, c(null));
    };
    return l == null || l.addEventListener("pointerdown", v), l.addEventListener("pointermove", b), l.addEventListener("pointerup", x), l.addEventListener("pointercancel", x), l.addEventListener("pointerleave", C), () => {
      l.removeEventListener("pointerdown", v), l.removeEventListener("pointermove", b), l.removeEventListener("pointerup", x), l == null || l.removeEventListener("pointercancel", x), l == null || l.removeEventListener("pointerleave", C), u.current !== null && clearTimeout(u.current), a.current !== null && clearTimeout(a.current);
    };
  }, [e, t, h, r]), /* @__PURE__ */ I(vt, { children: [
    n,
    e && s && /* @__PURE__ */ p(Sd, { x: s.x, y: s.y, ms: t - h })
  ] });
}
function Dg() {
  const n = Du();
  return Ru ? n === null || Io(n) : !1;
}
const Nd = {
  border: "1px solid #d4d4d8",
  background: "rgba(255,255,255,0.94)",
  color: "#52525b",
  boxShadow: "0 2px 8px rgba(0,0,0,0.14)"
}, Td = {
  border: "2px solid #2563eb",
  background: "#2563eb",
  color: "#fff",
  boxShadow: "0 4px 16px rgba(37,99,235,0.4)"
}, Ed = {
  border: "1px solid #f59e0b",
  background: "rgba(255, 251, 235, 0.94)",
  color: "#b45309",
  boxShadow: "0 2px 8px rgba(0,0,0,0.14)"
};
function $g({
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
        ...e ? Ed : n ? Td : Nd,
        ...t
      },
      ...s,
      children: o
    }
  );
}
const Tr = 1900, Er = 2100;
function ji(n, e) {
  return new Date(n, e + 1, 0).getDate();
}
function Hn(n, e, t) {
  return `${n}-${String(e + 1).padStart(2, "0")}-${String(t).padStart(2, "0")}`;
}
function Yr(n) {
  const e = /^(\d{4})-(\d{2})-(\d{2})$/.exec(n);
  if (!e) return null;
  const t = Number(e[1]), r = Number(e[2]) - 1, i = Number(e[3]);
  return r < 0 || r > 11 || i < 1 || i > ji(t, r) ? null : { year: t, month: r, day: i };
}
function dl(n, e, t) {
  const r = n * 12 + e + t;
  let i = Math.floor(r / 12), o = (r % 12 + 12) % 12;
  return i < Tr && (i = Tr, o = 0), i > Er && (i = Er, o = 11), { year: i, month: o };
}
function fr(n, e) {
  const t = new Date(n.year, n.month, n.day + e), r = { year: t.getFullYear(), month: t.getMonth(), day: t.getDate() };
  return r.year < Tr || r.year > Er ? null : r;
}
function Fs(n, e) {
  const t = dl(n.year, n.month, e);
  if (t.year < Tr || t.year > Er) return null;
  const r = Math.min(n.day, ji(t.year, t.month));
  return { year: t.year, month: t.month, day: r };
}
function Md(n) {
  return n === "ArrowLeft" || n === "ArrowRight" || n === "ArrowUp" || n === "ArrowDown" || n === "Home" || n === "End" || n === "PageUp" || n === "PageDown";
}
function Ad(n, e, t = {}) {
  const r = Yr(n);
  if (!r) return n;
  let i = r;
  switch (e) {
    case "ArrowLeft":
      i = fr(r, -1);
      break;
    case "ArrowRight":
      i = fr(r, 1);
      break;
    case "ArrowUp":
      i = fr(r, -7);
      break;
    case "ArrowDown":
      i = fr(r, 7);
      break;
    case "Home":
      i = fr(r, -new Date(r.year, r.month, r.day).getDay());
      break;
    case "End":
      i = fr(r, 6 - new Date(r.year, r.month, r.day).getDay());
      break;
    case "PageUp":
      i = Fs(r, t.shiftKey ? -12 : -1);
      break;
    case "PageDown":
      i = Fs(r, t.shiftKey ? 12 : 1);
      break;
  }
  return i ? Hn(i.year, i.month, i.day) : n;
}
const Id = {
  weekday: "long",
  year: "numeric",
  month: "long",
  day: "numeric"
};
function fl(n, e, t, r) {
  return new Date(n, e, t).toLocaleDateString(r, Id);
}
function Rd(n, e) {
  const t = Yr(n);
  return t ? fl(t.year, t.month, t.day, e) : n;
}
function jr(n, e, t) {
  return new Date(n, e, 1).toLocaleDateString(t, { month: "long", year: "numeric" });
}
function Dd(n) {
  try {
    return new Intl.RelativeTimeFormat(n, { numeric: "auto" }).format(0, "day");
  } catch {
    return "today";
  }
}
function $d(n, e, t, r = {}) {
  const i = fl(n, e, t, r.locale);
  return r.today ? `${i}, ${Dd(r.locale)}` : i;
}
const Ld = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"], Pd = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
function Lg({ selected: n, onChange: e, theme: t, showChips: r = !0, className: i = "", initialView: o }) {
  const s = Xt(), c = t ?? (s == null ? void 0 : s.mode) ?? "light", l = /* @__PURE__ */ new Date(), u = (() => {
    if (!o) return l;
    const j = /* @__PURE__ */ new Date(o + "T00:00:00");
    return isNaN(j.getTime()) ? l : j;
  })(), a = Hn(l.getFullYear(), l.getMonth(), l.getDate()), [d, f] = ne(u.getFullYear()), [h, m] = ne(u.getMonth()), [y, v] = ne("days"), [b, x] = ne(null), [C, k] = ne(() => Hn(u.getFullYear(), u.getMonth(), u.getDate())), N = S(/* @__PURE__ */ new Map()), T = S(/* @__PURE__ */ new Map()), O = S(/* @__PURE__ */ new Map()), F = S(null), w = S(null), R = S(null), L = Ye(() => new Set(n), [n]), P = (j) => {
    L.has(j) ? e(n.filter((de) => de !== j)) : e([...n, j]);
  }, V = (j) => {
    const de = n.indexOf(j);
    R.current = { index: Math.max(de, 0), removedKey: j }, P(j);
  }, J = Ye(() => {
    const j = ji(d, h), de = new Date(d, h, 1).getDay(), He = [];
    for (let De = 0; De < de; De++) He.push({ key: `pad-${De}`, day: 0, empty: !0 });
    for (let De = 1; De <= j; De++) He.push({ key: Hn(d, h, De), day: De, empty: !1 });
    return He;
  }, [d, h]), ae = `${d}-${String(h + 1).padStart(2, "0")}-`, le = (j) => j.startsWith(ae), ie = n.find(le), _ = le(C) ? C : le(a) ? a : ie ?? Hn(d, h, 1), B = (j) => {
    const de = N.current.get(j);
    return de ? (de.focus(), !0) : !1;
  };
  ce(() => {
    if (y !== "days") return;
    const j = F.current;
    if (!j) return;
    const de = N.current.get(j);
    de && (F.current = null, de.focus());
  }, [y, d, h, J]), ce(() => {
    if (y !== "months") return;
    const j = w.current;
    if (j == null) return;
    const de = T.current.get(j);
    de && (w.current = null, de.focus());
  }, [y, d, h]), ce(() => {
    const j = R.current;
    if (!j || n.includes(j.removedKey)) return;
    R.current = null;
    const de = n[Math.min(j.index, n.length - 1)], He = de != null ? O.current.get(de) : void 0;
    if (He) {
      He.focus();
      return;
    }
    if (y === "days") {
      const De = le(j.removedKey) ? j.removedKey : _;
      De !== C && k(De);
      const $e = N.current.get(De);
      $e && $e.focus();
    } else {
      const De = T.current.get(h);
      De && De.focus();
    }
  }, [n, y, d, h, C, _]);
  const K = (j) => f((de) => Math.max(Tr, Math.min(Er, de + j))), me = (j) => {
    const de = dl(d, h, j);
    if (de.year === d && de.month === h) return;
    const He = Yr(_), De = Math.min((He == null ? void 0 : He.day) ?? 1, ji(de.year, de.month));
    f(de.year), m(de.month), k(Hn(de.year, de.month, De));
  }, A = () => {
    if (b === null) return;
    const j = parseInt(b, 10);
    !isNaN(j) && j >= Tr && j <= Er && f(j), x(null);
  }, ee = () => {
    w.current = h, v("months");
  }, ke = (j) => {
    m(j), v("days");
    const de = `${d}-${String(j + 1).padStart(2, "0")}-`;
    let De = n.find(($e) => $e.startsWith(de)) ?? (d === l.getFullYear() && j === l.getMonth() ? a : Hn(d, j, 1));
    Yr(De) || (De = Hn(d, j, 1)), k(De), F.current = De;
  }, ge = () => {
    f(l.getFullYear()), m(l.getMonth()), v("days"), k(a), F.current = a;
  }, Me = (j) => {
    const de = Yr(j);
    de && (k(j), de.year !== d || de.month !== h ? (F.current = j, f(de.year), m(de.month)) : B(j));
  }, Be = (j, de) => {
    if (j.altKey || j.ctrlKey || j.metaKey || !Md(j.key)) return;
    j.preventDefault();
    const He = Ad(de, j.key, { shiftKey: j.shiftKey });
    He !== de && Me(He);
  }, Le = (j) => n.some((de) => de.startsWith(`${d}-${String(j + 1).padStart(2, "0")}`)), Ne = ut(), H = Y(4, 8, Ne), re = Y(16, 20, Ne), Z = Y(10, 11, Ne), ve = Y(6, 8, Ne), Se = Y(12, 14, Ne), Ie = Y(6, 10, Ne), Ae = Y(12, 14, Ne), gt = Y(8, 12, Ne), Ue = Y(10, 12, Ne), E = Y(6, 10, Ne), G = Y(2, 6, Ne), fe = Y(64, 80, Ne), Pe = { padding: H }, we = { width: re, height: re }, ue = { fontSize: Z, paddingTop: ve, paddingBottom: ve }, se = { fontSize: Se, paddingTop: Ie, paddingBottom: Ie }, Re = { fontSize: Ae, paddingTop: gt, paddingBottom: gt }, Qe = { fontSize: Ue, padding: `${G}px ${E}px` }, dt = "bg-[var(--ui-date-selected-bg)] text-[color:var(--ui-date-selected-text)] hover:bg-[var(--ui-date-selected-hover-bg)]", ct = "text-[color:var(--ui-text)] hover:bg-[var(--ui-card-hover)]";
  return /* @__PURE__ */ I("div", { "data-mode": c, "data-accent": s == null ? void 0 : s.accent, "data-surface": s == null ? void 0 : s.surface, className: `border rounded-lg overflow-hidden w-full border-[color:var(--ui-border-strong)] bg-[var(--ui-date-body-bg)] text-[color:var(--ui-text)] ${i}`, children: [
    /* @__PURE__ */ I("div", { className: "flex items-center justify-between px-3 py-2 border-b bg-[var(--ui-date-header-bg)] text-[color:var(--ui-date-header-text)] border-[color:var(--ui-border)]", children: [
      /* @__PURE__ */ p(
        "button",
        {
          type: "button",
          onClick: () => y === "months" ? K(-1) : me(-1),
          style: Pe,
          className: "rounded transition-colors text-[color:var(--ui-date-header-muted)] hover:bg-[var(--ui-date-header-hover)] hover:text-[color:var(--ui-date-header-text)]",
          "aria-label": y === "months" ? "Previous year" : "Previous month",
          children: /* @__PURE__ */ p(Tc, { style: we })
        }
      ),
      y === "days" ? /* @__PURE__ */ p(
        "button",
        {
          type: "button",
          onClick: ee,
          "aria-label": `${jr(d, h)} — select year and month`,
          className: "text-sm font-semibold rounded px-2 py-0.5 transition-colors text-[color:var(--ui-date-header-text)] hover:bg-[var(--ui-date-header-hover)]",
          children: jr(d, h)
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
          style: Pe,
          className: "rounded transition-colors text-[color:var(--ui-date-header-muted)] hover:bg-[var(--ui-date-header-hover)] hover:text-[color:var(--ui-date-header-text)]",
          "aria-label": y === "months" ? "Next year" : "Next month",
          children: /* @__PURE__ */ p(Oi, { style: we })
        }
      )
    ] }),
    /* @__PURE__ */ p("div", { role: "status", "aria-live": "polite", "aria-atomic": "true", className: "ui-visually-hidden", children: jr(d, h) }),
    y === "months" ? /* @__PURE__ */ I("div", { children: [
      /* @__PURE__ */ p("div", { role: "group", "aria-label": "Months", className: "grid grid-cols-3 text-center", children: Pd.map((j, de) => /* @__PURE__ */ I(
        "button",
        {
          ref: (He) => {
            He ? T.current.set(de, He) : T.current.delete(de);
          },
          type: "button",
          onClick: () => ke(de),
          "aria-label": jr(d, de),
          "aria-current": de === h ? "true" : void 0,
          style: Re,
          className: `relative font-medium transition-colors border-b border-[color:var(--ui-border)] ${de === h ? dt : ct}`,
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
        "aria-label": jr(d, h),
        className: "grid grid-cols-7 text-center",
        children: [
          Ld.map((j) => /* @__PURE__ */ p("div", { "aria-hidden": "true", style: ue, className: "font-semibold uppercase tracking-wider border-b text-[color:var(--ui-text-faint)] border-[color:var(--ui-border)]", children: j }, j)),
          J.map((j) => j.empty ? /* @__PURE__ */ p("div", {}, j.key) : /* @__PURE__ */ p(
            "button",
            {
              ref: (de) => {
                de ? N.current.set(j.key, de) : N.current.delete(j.key);
              },
              type: "button",
              onClick: () => P(j.key),
              onFocus: () => k(j.key),
              onKeyDown: (de) => Be(de, j.key),
              tabIndex: j.key === _ ? 0 : -1,
              "aria-pressed": L.has(j.key),
              "aria-current": j.key === a ? "date" : void 0,
              "aria-label": $d(d, h, j.day, { today: j.key === a }),
              style: se,
              className: `font-medium transition-colors border-b border-[color:var(--ui-border)] ${L.has(j.key) ? dt : ct}`,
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
        const de = /* @__PURE__ */ new Date(j + "T00:00:00"), He = de.getFullYear() === l.getFullYear() ? de.toLocaleString("default", { month: "short", day: "numeric" }) : de.toLocaleString("default", { month: "short", day: "numeric", year: "numeric" });
        return /* @__PURE__ */ I(
          "button",
          {
            ref: (De) => {
              De ? O.current.set(j, De) : O.current.delete(j);
            },
            type: "button",
            onClick: () => V(j),
            "aria-label": `Remove ${He} — ${Rd(j)}`,
            style: Qe,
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
function Pg({
  items: n,
  selected: e,
  onToggle: t,
  title: r,
  onToggleAll: i,
  allSelected: o = !1,
  toggleAllLabel: s,
  emptyHint: c = "Nothing here",
  maxHeight: l,
  disabled: u = !1,
  checkPosition: a = "leading",
  theme: d,
  className: f = ""
}) {
  const h = (k) => e instanceof Set ? e.has(k) : e.includes(k), m = ut(), y = Y(12, 16, m), v = Y(8, 12, m), b = Y(12, 14, m), x = Y(16, 20, m), C = r != null || i != null;
  return /* @__PURE__ */ I("div", { className: f, ...d ? { "data-theme": d } : {}, children: [
    C && /* @__PURE__ */ I("div", { className: "flex items-center justify-between ui-checklist-header", children: [
      r != null && /* @__PURE__ */ p("span", { className: "ui-checklist-title", children: r }),
      i != null && /* @__PURE__ */ p("button", { type: "button", disabled: u, onClick: i, className: "ui-checklist-toggleall", children: s ?? (o ? "Deselect all" : "Select all") })
    ] }),
    /* @__PURE__ */ I(
      "div",
      {
        className: `ui-checklist scrollbar-custom ${u ? "ui-checklist-disabled" : ""}`,
        style: l ? { maxHeight: l, overflowY: "auto" } : void 0,
        children: [
          n.map((k) => {
            const N = h(k.id), T = /* @__PURE__ */ p(Go, { checked: N, size: x });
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
          n.length === 0 && /* @__PURE__ */ p("div", { className: "ui-checklist-empty", children: c })
        ]
      }
    )
  ] });
}
function zg({
  items: n,
  value: e,
  onChange: t,
  title: r,
  "aria-label": i,
  "aria-labelledby": o,
  emptyHint: s = "Nothing here",
  maxHeight: c,
  compact: l = !1,
  disabled: u = !1,
  theme: a,
  className: d = ""
}) {
  const f = ut(), h = l ? 10 : Y(12, 16, f), m = l ? 6 : Y(8, 12, f), y = l ? 12 : Y(12, 14, f), v = l ? 14 : Y(16, 20, f), b = Gr(), x = Gr(), C = o ?? (r != null ? x : void 0);
  return /* @__PURE__ */ I("div", { className: d, ...a ? { "data-theme": a } : {}, children: [
    r != null && /* @__PURE__ */ p("div", { className: "flex items-center justify-between ui-checklist-header", children: /* @__PURE__ */ p("span", { id: x, className: "ui-checklist-title", children: r }) }),
    /* @__PURE__ */ I(
      "div",
      {
        role: "radiogroup",
        "aria-label": C ? void 0 : i,
        "aria-labelledby": C,
        className: `ui-checklist scrollbar-custom ${u ? "ui-checklist-disabled" : ""}`,
        style: c ? { maxHeight: c, overflowY: "auto" } : void 0,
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
const Og = ({
  className: n,
  children: e,
  reference: t,
  placement: r = "top",
  anchorMode: i = "visible",
  offset: o = 8
}) => {
  const s = ai(), { refs: c, floatingStyles: l } = Qa({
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
      Mc(o),
      Ac({ padding: 8 }),
      Ic({ padding: 8 }),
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
    whileElementsMounted: Za
  });
  return st(() => {
    t && c.setReference(t);
  }, [t, c]), /* @__PURE__ */ I(vt, { children: [
    !t && /* @__PURE__ */ p("div", { ref: c.setReference, className: "ui-chrome-anchor", "aria-hidden": !0 }),
    s && eo(
      /* @__PURE__ */ p(
        "div",
        {
          ref: c.setFloating,
          className: `ui-chrome ${n}`,
          style: l,
          onMouseDown: (u) => u.stopPropagation(),
          onClick: (u) => u.stopPropagation(),
          onDragStart: (u) => u.preventDefault(),
          children: e
        }
      ),
      s.document.body
    )
  ] });
}, zd = 100;
let br = null;
function Od(n) {
  br && br !== n && br(), br = n;
}
function Bs(n) {
  br === n && (br = null);
}
function Fd(n, e) {
  if (!e || !ht.isValidElement(n)) return {};
  const t = n.props;
  if (t["aria-label"] || t.title) return {};
  const r = t.children;
  if (typeof r == "string" ? r.trim().length > 0 : Array.isArray(r) ? r.some((s) => typeof s == "string" && s.trim().length > 0) : !1) return {};
  const o = e.split(`
`)[0].replace(/^•\s*/, "").trim().slice(0, 80);
  return o ? { "aria-label": o } : {};
}
const pr = ({ content: n, children: e }) => {
  const t = Xt(), r = ut(), i = Y(10, 12, r), o = Y(6, 6, r), s = Y(10, 12, r), c = { padding: `${o}px ${i}px`, fontSize: s }, l = Pr(), u = ai(), a = Gr(), [d, f] = ne(!1), [h, m] = ne({ x: 0, y: 0 }), [y, v] = ne(!1), b = S(null), x = S(null), C = S(null), k = S(!1), N = S(!1);
  ce(() => {
    v(!0);
  }, []);
  const T = () => {
    if (!b.current) return;
    const le = b.current.getBoundingClientRect();
    m({ x: le.left + le.width / 2, y: le.top });
  }, O = () => {
    C.current && (clearTimeout(C.current), C.current = null);
  }, F = S(null);
  F.current || (F.current = () => {
    O(), k.current = !1, N.current = !1, f(!1), Bs(F.current);
  });
  const w = F.current, R = () => {
    O(), T(), f(!0), Od(w);
  }, L = () => {
    O(), C.current = setTimeout(() => {
      C.current = null, !k.current && !N.current && w();
    }, zd);
  };
  ce(() => () => {
    C.current && clearTimeout(C.current), Bs(w);
  }, [w]), ce(() => (d && u && (T(), u.addEventListener("scroll", T, !0)), () => u == null ? void 0 : u.removeEventListener("scroll", T, !0)), [d]), ce(() => {
    var _;
    if (!d) return;
    const le = ((_ = b.current) == null ? void 0 : _.ownerDocument) ?? document, ie = (B) => {
      var me, A;
      const K = B.target;
      K && ((me = b.current) != null && me.contains(K) || (A = x.current) != null && A.contains(K) || w());
    };
    return le.addEventListener("pointerdown", ie, !0), () => le.removeEventListener("pointerdown", ie, !0);
  }, [d, w]);
  const P = Fd(e, n), V = ht.isValidElement(e) ? e.props : null, J = n && Object.keys(P).length === 0 && !(V != null && V["aria-describedby"]) ? { "aria-describedby": a } : {}, ae = ht.isValidElement(e) ? ht.cloneElement(e, { ...P, ...J }) : e;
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
      onFocusCapture: (le) => {
        le.target !== le.currentTarget && (N.current = !0, R());
      },
      onBlurCapture: (le) => {
        le.relatedTarget && le.currentTarget.contains(le.relatedTarget) || (N.current = !1, L());
      },
      onKeyDown: (le) => {
        le.key !== "Escape" || le.defaultPrevented || w();
      },
      children: [
        ae,
        y && eo(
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
              style: { ...c, left: h.x, top: h.y - 4, transform: "translate(-50%, -100%)", zIndex: 99999 },
              children: [
                n.split(`
• `).map((le, ie) => /* @__PURE__ */ p("div", { className: ie > 0 ? "mt-0.5 pt-0.5 border-t border-[color:var(--ui-tooltip-sep)]" : "", children: le }, ie)),
                /* @__PURE__ */ p("div", { className: "absolute top-full left-1/2 -translate-x-1/2 -mt-px border-4 border-transparent border-t-[color:var(--ui-tooltip-bg)]" })
              ]
            }
          ),
          l ?? document.body
        )
      ]
    }
  );
}, Bd = 250;
function Hd(n, e, t) {
  const [r, i] = ht.useState(null), [o, s] = ht.useState(!1), c = ht.useRef(null), l = ht.useRef(t);
  l.current = t;
  const u = ht.useCallback(() => {
    var f;
    const d = (f = e.current) == null ? void 0 : f[l.current];
    d && i({ left: d.offsetLeft, width: d.offsetWidth });
  }, [e]);
  ht.useLayoutEffect(() => {
    u();
  }, [t, u]), ht.useLayoutEffect(() => {
    const d = n.current;
    if (!d) return;
    const f = () => {
      s(!0), c.current && clearTimeout(c.current), c.current = setTimeout(() => s(!1), Bd), u();
    }, h = new ResizeObserver(f);
    h.observe(d);
    for (const m of e.current ?? []) m && h.observe(m);
    return () => {
      h.disconnect(), c.current && (clearTimeout(c.current), c.current = null);
    };
  }, [n, e, u]);
  const a = ht.useMemo(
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
function so() {
  const n = ut(), e = Je, t = e ? Y(28, 40, n) : 28, r = e ? Y(28, 40, n) : 28, i = e ? Y(10, 14, n) : 10, o = e ? Y(10, 14, n) : 10, s = e ? Y(8, 10, n) : 8;
  return {
    toggle: { width: t, height: t },
    control: { height: r, padding: `0 ${i}px`, fontSize: o },
    input: { height: r, padding: `0 ${s}px`, fontSize: o }
  };
}
const Fg = Je ? "text-xs font-semibold text-[color:var(--ui-label)] uppercase tracking-wider shrink-0 w-24" : "text-[9px] font-semibold text-[color:var(--ui-label)] uppercase tracking-wider shrink-0 w-16", Kd = Je ? "h-10 px-3.5 text-sm font-medium rounded bg-[var(--ui-btn-bg)] border border-[color:var(--ui-input-border)] text-[color:var(--ui-text)] hover:bg-[var(--ui-item-hover-bg)] disabled:opacity-30 flex items-center gap-2 transition-colors" : "h-7 px-2.5 text-[10px] font-medium rounded bg-[var(--ui-btn-bg)] border border-[color:var(--ui-input-border)] text-[color:var(--ui-text)] hover:bg-[var(--ui-item-hover-bg)] disabled:opacity-30 flex items-center gap-1.5 transition-colors", Ci = Je ? "h-10 px-3 text-sm font-medium rounded bg-[var(--ui-btn-bg)] border border-[color:var(--ui-input-border)] text-[color:var(--ui-text-muted)] hover:bg-[var(--ui-item-hover-bg)] disabled:opacity-25 flex items-center gap-1 transition-colors" : "h-7 px-2 text-[10px] font-medium rounded bg-[var(--ui-btn-bg)] border border-[color:var(--ui-input-border)] text-[color:var(--ui-text-muted)] hover:bg-[var(--ui-item-hover-bg)] disabled:opacity-25 flex items-center gap-0.5 transition-colors", _d = "hover:bg-[var(--ui-danger-hover-bg)] hover:text-[color:var(--ui-danger-hover-text)]", Bg = Je ? "h-10 w-10 rounded border flex items-center justify-center disabled:opacity-25 transition-colors" : "h-7 w-7 rounded border flex items-center justify-center disabled:opacity-25 transition-colors", Hg = "bg-[var(--ui-accent-selected-bg)] border-[var(--ui-border-strong)] text-[color:var(--ui-accent-selected-text)]", Kg = "bg-[var(--ui-btn-bg)] border-[color:var(--ui-input-border)] text-[color:var(--ui-text-faint)] hover:bg-[var(--ui-item-hover-bg)]", jd = Je ? "h-10 px-2.5 text-sm bg-[var(--ui-input-bg)] border border-[color:var(--ui-input-border)] rounded text-[color:var(--ui-input-text)] placeholder:text-[color:var(--ui-text-disabled)] outline-none focus:border-[var(--ui-input-focus-border)] disabled:opacity-30" : "h-7 px-2 text-[10px] bg-[var(--ui-input-bg)] border border-[color:var(--ui-input-border)] rounded text-[color:var(--ui-input-text)] placeholder:text-[color:var(--ui-text-disabled)] outline-none focus:border-[var(--ui-input-focus-border)] disabled:opacity-30", _g = Je ? "w-14 h-9 bg-[var(--ui-input-bg)] border border-[color:var(--ui-input-border)] rounded text-sm text-center text-[color:var(--ui-input-text)] outline-none focus:border-[var(--ui-input-focus-border)] shrink-0 read-only:opacity-50" : "w-10 h-6 bg-[var(--ui-input-bg)] border border-[color:var(--ui-input-border)] rounded text-[11px] text-center text-[color:var(--ui-input-text)] outline-none focus:border-[var(--ui-input-focus-border)] shrink-0 read-only:opacity-50", hl = Je ? "w-px h-7 bg-[var(--ui-sep)] mx-1" : "w-px h-5 bg-[var(--ui-sep)] mx-0.5", Wd = "inline-flex rounded-[var(--ui-radius-btn)] overflow-hidden border border-[var(--ui-border-strong)]", qd = Je ? "h-10 px-3 text-sm rounded bg-[var(--ui-input-bg)] border border-[color:var(--ui-input-border)] text-[color:var(--ui-input-text)] hover:border-[var(--ui-input-focus-border)] disabled:opacity-30 disabled:pointer-events-none flex items-center justify-between gap-1" : "h-7 px-2.5 text-[10px] rounded bg-[var(--ui-input-bg)] border border-[color:var(--ui-input-border)] text-[color:var(--ui-input-text)] hover:border-[var(--ui-input-focus-border)] disabled:opacity-30 disabled:pointer-events-none flex items-center justify-between gap-1", Ni = ({ onClick: n, disabled: e, title: t, className: r = Kd, children: i }) => {
  const o = so();
  return /* @__PURE__ */ p(pr, { content: t, children: /* @__PURE__ */ p("button", { onClick: n, disabled: e, "aria-label": t, style: o.control, className: `${r} ${e ? "disabled:opacity-30 disabled:pointer-events-none" : ""}`, children: i }) });
}, Ti = {
  wrap: "border-[color:var(--ui-border-strong)] bg-[var(--ui-seg-track-bg)]",
  pill: "bg-[var(--ui-seg-pill)]",
  active: "text-[color:var(--ui-accent-pill-text)]",
  idle: "text-[color:var(--ui-text-muted)] hover:text-[color:var(--ui-text-strong)] hover:bg-[var(--ui-seg-hover)]"
}, jg = ({ value: n, options: e, onChange: t, disabled: r, active: i, stretch: o, dense: s, variant: c = "chrome", theme: l, tablist: u, iconCollapse: a = !1, iconWithLabel: d = !0, ariaLabel: f }) => {
  const h = Xt(), m = l ?? Ku(h), y = l === "blue" || l === "emerald" ? l : (h == null ? void 0 : h.accent) ?? "zinc", v = { "data-mode": m === "dark" ? "dark" : "light", "data-accent": y }, b = so(), x = ut(), C = s && !Je ? 24 : b.control.height, k = jn({ px: 12, py: 6, fs: 12 }, { px: 16, py: 10, fs: 14 }), N = Je ? k : { padding: "0 12px", fontSize: 12, height: s ? 20 : 24 }, T = (L) => i ? i(L) : n === L, O = ht.useRef(null), F = ht.useRef([]), w = Math.max(0, e.findIndex((L) => T(L.v))), R = Hd(O, F, w);
  return c === "track" ? /* @__PURE__ */ I(
    "div",
    {
      ref: O,
      role: u ? "tablist" : "group",
      "aria-label": f,
      ...v,
      className: `relative inline-flex items-center rounded-[var(--ui-radius-btn)] border p-0.5 ${Je ? "" : s ? "h-[26px]" : "h-[30px]"} ${o ? "w-full" : ""} ${Ti.wrap}`,
      children: [
        R.style && /* @__PURE__ */ p(
          "span",
          {
            "aria-hidden": !0,
            className: `absolute rounded-[var(--ui-radius-inset)] ${Ti.pill} ${R.motionClass}`,
            style: { ...R.style, top: 2, bottom: 2 }
          }
        ),
        e.map((L, P) => {
          const V = T(L.v), J = a && !!L.icon;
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
              "aria-selected": u ? V : void 0,
              "aria-pressed": u ? void 0 : V,
              "aria-label": L.ariaLabel ?? (L.l ? void 0 : L.title),
              style: N,
              className: `relative z-10 inline-flex cursor-pointer select-none items-center justify-center whitespace-nowrap rounded-[var(--ui-radius-inset)] font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-30 ${J ? "group gap-0" : "gap-1.5"} ${o ? "flex-1" : ""} ${V ? Ti.active : Ti.idle}`,
              children: /* @__PURE__ */ p(
                Zc,
                {
                  icon: L.icon,
                  collapse: J,
                  iconWithLabel: d,
                  active: V,
                  gap: Y(6, 8, x),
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
    /* @__PURE__ */ I("div", { ref: O, ...v, className: `relative ${Wd} bg-[var(--ui-seg-track-bg)]${o ? " w-full" : ""}`, children: [
      R.style && /* @__PURE__ */ p(
        "span",
        {
          "aria-hidden": !0,
          className: `absolute bg-[var(--ui-accent-pill-bg)] ${R.motionClass}`,
          style: { ...R.style, top: 0, bottom: 0 }
        }
      ),
      e.map((L, P) => {
        const V = T(L.v);
        return /* @__PURE__ */ I(
          "button",
          {
            ref: (J) => {
              F.current[P] = J;
            },
            ...L.dataProps,
            disabled: r,
            onClick: () => t(L.v),
            title: L.title,
            style: { ...b.control, height: C },
            className: `relative z-10 font-medium transition-colors disabled:opacity-30 ${o ? "flex-1" : ""} ${V ? "text-[color:var(--ui-accent-pill-text)]" : "text-[color:var(--ui-text-muted)] hover:bg-[var(--ui-accent-hover-bg)]"} ${L.v !== e[e.length - 1].v ? "border-r border-[var(--ui-border)]" : ""}`,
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
}, Wg = ({ children: n }) => /* @__PURE__ */ I("div", { className: "flex items-center gap-2 min-w-max", children: [
  /* @__PURE__ */ p("span", { className: Je ? "text-xs font-semibold text-[color:var(--ui-label)] uppercase tracking-wider" : "text-[9px] font-semibold text-[color:var(--ui-label)] uppercase tracking-wider", children: n }),
  /* @__PURE__ */ p("div", { className: "h-px bg-[var(--ui-sep)]", style: { minWidth: 24, flex: 1 } })
] }), Vd = "text-[10px] font-medium text-[color:var(--ui-label)] uppercase tracking-wider mb-1", Yd = "text-[10px] font-medium text-[color:var(--ui-label)] uppercase tracking-wider w-28 shrink-0", qg = ({ label: n, children: e, tall: t }) => /* @__PURE__ */ I("div", { className: t ? "flex flex-col gap-1 py-0.5" : "flex items-center gap-2 py-0.5", children: [
  n && /* @__PURE__ */ p("span", { className: t ? Vd : Yd, children: n }),
  e
] }), Vg = ({ leading: n, trailing: e, className: t = "" }) => /* @__PURE__ */ I("div", { className: `flex flex-wrap items-center gap-1.5 px-2.5 py-1.5 rounded-md bg-[var(--ui-card-bg)] border border-[color:var(--ui-card-border)] min-w-0 ${t}`, children: [
  n,
  e && /* @__PURE__ */ p("div", { className: "ml-auto flex flex-wrap items-center justify-end gap-1", children: e })
] }), Yg = ({ readOnly: n, onDuplicate: e, onRemove: t, onMove: r, compact: i }) => (
  // One unbreakable cluster: when a header's trailing wraps, the move pair and
  // the duplicate/delete pair stay together (no orphaned icons on a line).
  /* @__PURE__ */ I("div", { className: "flex items-center gap-1 shrink-0", children: [
    /* @__PURE__ */ p(Ni, { onClick: () => r(-1), disabled: n, title: "Move up", className: Ci, children: /* @__PURE__ */ p(Oa, { className: "w-2.5 h-2.5" }) }),
    /* @__PURE__ */ p(Ni, { onClick: () => r(1), disabled: n, title: "Move down", className: Ci, children: /* @__PURE__ */ p(Fa, { className: "w-2.5 h-2.5" }) }),
    /* @__PURE__ */ p(Ni, { onClick: e, disabled: n, title: "Duplicate", className: Ci, children: /* @__PURE__ */ p(Nc, { className: "w-2.5 h-2.5" }) }),
    /* @__PURE__ */ p("div", { className: hl }),
    /* @__PURE__ */ p(Ni, { onClick: t, disabled: n, title: "Delete", className: `${Ci} ${_d}`, children: /* @__PURE__ */ p(Mo, { className: "w-2.5 h-2.5" }) })
  ] })
);
var Hs = Object.defineProperty, Jd = (n, e) => {
  let t = {};
  for (var r in n) Hs(t, r, {
    get: n[r],
    enumerable: !0
  });
  return Hs(t, Symbol.toStringTag, { value: "Module" }), t;
};
function qt(n) {
  this.content = n;
}
qt.prototype = {
  constructor: qt,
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
    return i == -1 ? o.push(t || n, e) : (o[i + 1] = e, t && (o[i] = t)), new qt(o);
  },
  // :: (string) → OrderedMap
  // Return a map with the given key removed, if it existed.
  remove: function(n) {
    var e = this.find(n);
    if (e == -1) return this;
    var t = this.content.slice();
    return t.splice(e, 2), new qt(t);
  },
  // :: (string, any) → OrderedMap
  // Add a new key to the start of the map.
  addToStart: function(n, e) {
    return new qt([n, e].concat(this.remove(n).content));
  },
  // :: (string, any) → OrderedMap
  // Add a new key to the end of the map.
  addToEnd: function(n, e) {
    var t = this.remove(n).content.slice();
    return t.push(n, e), new qt(t);
  },
  // :: (string, string, any) → OrderedMap
  // Add a key after the given key. If `place` is not found, the new
  // key is added to the end.
  addBefore: function(n, e, t) {
    var r = this.remove(e), i = r.content.slice(), o = r.find(n);
    return i.splice(o == -1 ? i.length : o, 0, e, t), new qt(i);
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
    return n = qt.from(n), n.size ? new qt(n.content.concat(this.subtract(n).content)) : this;
  },
  // :: (union<Object, OrderedMap>) → OrderedMap
  // Create a new map by appending the keys in this map that don't
  // appear in `map` after the keys in `map`.
  append: function(n) {
    return n = qt.from(n), n.size ? new qt(this.subtract(n).content.concat(n.content)) : this;
  },
  // :: (union<Object, OrderedMap>) → OrderedMap
  // Create a map containing all the keys in this map that don't
  // appear in `map`.
  subtract: function(n) {
    var e = this;
    n = qt.from(n);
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
qt.from = function(n) {
  if (n instanceof qt) return n;
  var e = [];
  if (n) for (var t in n) e.push(t, n[t]);
  return new qt(e);
};
function pl(n, e, t) {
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
      let s = i.text, c = o.text, l = 0;
      for (; s[l] == c[l]; l++)
        t++;
      return l && l < s.length && l < c.length && yl(s.charCodeAt(l - 1)) && gl(s.charCodeAt(l)) && t--, t;
    }
    if (i.content.size || o.content.size) {
      let s = pl(i.content, o.content, t + 1);
      if (s != null)
        return s;
    }
    t += i.nodeSize;
  }
}
function ml(n, e, t, r) {
  for (let i = n.childCount, o = e.childCount; ; ) {
    if (i == 0 || o == 0)
      return i == o ? null : { a: t, b: r };
    let s = n.child(--i), c = e.child(--o), l = s.nodeSize;
    if (s == c) {
      t -= l, r -= l;
      continue;
    }
    if (!s.sameMarkup(c))
      return { a: t, b: r };
    if (s.isText && s.text != c.text) {
      let u = s.text, a = c.text, d = u.length, f = a.length;
      for (; d > 0 && f > 0 && u[d - 1] == a[f - 1]; )
        d--, f--, t--, r--;
      return d && f && d < u.length && yl(u.charCodeAt(d - 1)) && gl(u.charCodeAt(d)) && (t++, r++), { a: t, b: r };
    }
    if (s.content.size || c.content.size) {
      let u = ml(s.content, c.content, t - 1, r - 1);
      if (u)
        return u;
    }
    t -= l, r -= l;
  }
}
function gl(n) {
  return n >= 56320 && n < 57344;
}
function yl(n) {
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
    for (let s = 0, c = 0; c < t; s++) {
      let l = this.content[s], u = c + l.nodeSize;
      if (u > e && r(l, i + c, o || null, s) !== !1 && l.content.size) {
        let a = c + 1;
        l.nodesBetween(Math.max(0, e - a), Math.min(l.content.size, t - a), r, i + a);
      }
      c = u;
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
    return this.nodesBetween(e, t, (c, l) => {
      let u = c.isText ? c.text.slice(Math.max(e, l) - l, t - l) : c.isLeaf ? i ? typeof i == "function" ? i(c) : i : c.type.spec.leafText ? c.type.spec.leafText(c) : "" : "";
      c.isBlock && (c.isLeaf && u || c.isTextblock) && r && (s ? s = !1 : o += r), o += u;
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
        let c = this.content[o], l = s + c.nodeSize;
        l > e && ((s < e || l > t) && (c.isText ? c = c.cut(Math.max(0, e - s), Math.min(c.text.length, t - s)) : c = c.cut(Math.max(0, e - s - 1), Math.min(c.content.size, t - s - 1))), r.push(c), i += c.nodeSize), s = l;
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
    return pl(this, e, t);
  }
  /**
  Find the first position, searching from the end, at which this
  fragment and the given fragment differ, or `null` if they are
  the same. Since this position will not be the same in both
  nodes, an object with two separate positions is returned.
  */
  findDiffEnd(e, t = this.size, r = e.size) {
    return ml(this, e, t, r);
  }
  /**
  Find the index and inner offset corresponding to a given relative
  position in this fragment. The result object will be reused
  (overwritten) the next time the function is called. @internal
  */
  findIndex(e) {
    if (e == 0)
      return Ei(0, e);
    if (e == this.size)
      return Ei(this.content.length, e);
    if (e > this.size || e < 0)
      throw new RangeError(`Position ${e} outside of fragment (${this})`);
    for (let t = 0, r = 0; ; t++) {
      let i = this.child(t), o = r + i.nodeSize;
      if (o >= e)
        return o == e ? Ei(t + 1, o) : Ei(t, r);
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
const vo = { index: 0, offset: 0 };
function Ei(n, e) {
  return vo.index = n, vo.offset = e, vo;
}
function Wi(n, e) {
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
      if (!Wi(n[r], e[r]))
        return !1;
  } else {
    for (let r in n)
      if (!(r in e) || !Wi(n[r], e[r]))
        return !1;
    for (let r in e)
      if (!(r in n))
        return !1;
  }
  return !0;
}
let xt = class $o {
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
    return this == e || this.type == e.type && Wi(this.attrs, e.attrs);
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
      return $o.none;
    if (e instanceof $o)
      return [e];
    let t = e.slice();
    return t.sort((r, i) => r.type.rank - i.type.rank), t;
  }
};
xt.none = [];
class ni extends Error {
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
    let r = vl(this.content, e + this.openStart, t, this.openStart + 1, this.openEnd + 1);
    return r && new be(r, this.openStart, this.openEnd);
  }
  /**
  @internal
  */
  removeBetween(e, t) {
    return new be(bl(this.content, e + this.openStart, t + this.openStart), this.openStart, this.openEnd);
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
    return new be(te.fromJSON(e, t.content), r, i);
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
be.empty = new be(te.empty, 0, 0);
function bl(n, e, t) {
  let { index: r, offset: i } = n.findIndex(e), o = n.maybeChild(r), { index: s, offset: c } = n.findIndex(t);
  if (i == e || o.isText) {
    if (c != t && !n.child(s).isText)
      throw new RangeError("Removing non-flat range");
    return n.cut(0, e).append(n.cut(t));
  }
  if (r != s)
    throw new RangeError("Removing non-flat range");
  return n.replaceChild(r, o.copy(bl(o.content, e - i - 1, t - i - 1)));
}
function vl(n, e, t, r, i, o) {
  let { index: s, offset: c } = n.findIndex(e), l = n.maybeChild(s);
  if (c == e || l.isText)
    return o && r <= 0 && i <= 0 && !o.canReplace(s, s, t) ? null : n.cut(0, e).append(t).append(n.cut(e));
  let u = vl(l.content, e - c - 1, t, s == 0 ? r - 1 : 0, s == n.childCount - 1 ? i - 1 : 0, l);
  return u && n.replaceChild(s, l.copy(u));
}
function Ud(n, e, t) {
  if (t.openStart > n.depth)
    throw new ni("Inserted content deeper than insertion position");
  if (n.depth - t.openStart != e.depth - t.openEnd)
    throw new ni("Inconsistent open depths");
  return xl(n, e, t, 0);
}
function xl(n, e, t, r) {
  let i = n.index(r), o = n.node(r);
  if (i == e.index(r) && r < n.depth - t.openStart) {
    let s = xl(n, e, t, r + 1);
    return o.copy(o.content.replaceChild(i, s));
  } else if (t.content.size)
    if (!t.openStart && !t.openEnd && n.depth == r && e.depth == r) {
      let s = n.parent, c = s.content;
      return tr(s, c.cut(0, n.parentOffset).append(t.content).append(c.cut(e.parentOffset)));
    } else {
      let { start: s, end: c } = Gd(t, n);
      return tr(o, kl(n, s, c, e, r));
    }
  else return tr(o, qi(n, e, r));
}
function wl(n, e) {
  if (!e.type.compatibleContent(n.type))
    throw new ni("Cannot join " + e.type.name + " onto " + n.type.name);
}
function Lo(n, e, t) {
  let r = n.node(t);
  return wl(r, e.node(t)), r;
}
function er(n, e) {
  let t = e.length - 1;
  t >= 0 && n.isText && n.sameMarkup(e[t]) ? e[t] = n.withText(e[t].text + n.text) : e.push(n);
}
function Jr(n, e, t, r) {
  let i = (e || n).node(t), o = 0, s = e ? e.index(t) : i.childCount;
  n && (o = n.index(t), n.depth > t ? o++ : n.textOffset && (er(n.nodeAfter, r), o++));
  for (let c = o; c < s; c++)
    er(i.child(c), r);
  e && e.depth == t && e.textOffset && er(e.nodeBefore, r);
}
function tr(n, e) {
  if (!n.type.validContent(e))
    throw new ni("Invalid content for node " + n.type.name);
  return n.copy(e);
}
function kl(n, e, t, r, i) {
  let o = n.depth > i && Lo(n, e, i + 1), s = r.depth > i && Lo(t, r, i + 1), c = [];
  return Jr(null, n, i, c), o && s && e.index(i) == t.index(i) ? (wl(o, s), er(tr(o, kl(n, e, t, r, i + 1)), c)) : (o && er(tr(o, qi(n, e, i + 1)), c), Jr(e, t, i, c), s && er(tr(s, qi(t, r, i + 1)), c)), Jr(r, null, i, c), new te(c);
}
function qi(n, e, t) {
  let r = [];
  if (Jr(null, n, t, r), n.depth > t) {
    let i = Lo(n, e, t + 1);
    er(tr(i, qi(n, e, t + 1)), r);
  }
  return Jr(e, null, t, r), new te(r);
}
function Gd(n, e) {
  let t = e.depth - n.openStart, i = e.node(t).copy(n.content);
  for (let o = t - 1; o >= 0; o--)
    i = e.node(o).copy(te.from(i));
  return {
    start: i.resolveNoCache(n.openStart + t),
    end: i.resolveNoCache(i.content.size - n.openEnd - t)
  };
}
class ri {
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
      return xt.none;
    if (this.textOffset)
      return e.child(t).marks;
    let r = e.maybeChild(t - 1), i = e.maybeChild(t);
    if (!r) {
      let c = r;
      r = i, i = c;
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
        return new Vi(this, e, r);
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
      let { index: c, offset: l } = s.content.findIndex(o), u = o - l;
      if (r.push(s, c, i + l), !u || (s = s.child(c), s.isText))
        break;
      o = u - 1, i += l + 1;
    }
    return new ri(t, r, o);
  }
  /**
  @internal
  */
  static resolveCached(e, t) {
    let r = Ks.get(e);
    if (r)
      for (let o = 0; o < r.elts.length; o++) {
        let s = r.elts[o];
        if (s.pos == t)
          return s;
      }
    else
      Ks.set(e, r = new Xd());
    let i = r.elts[r.i] = ri.resolve(e, t);
    return r.i = (r.i + 1) % Qd, i;
  }
}
class Xd {
  constructor() {
    this.elts = [], this.i = 0;
  }
}
const Qd = 12, Ks = /* @__PURE__ */ new WeakMap();
class Vi {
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
const Zd = /* @__PURE__ */ Object.create(null);
let kr = class Po {
  /**
  @internal
  */
  constructor(e, t, r, i = xt.none) {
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
    return this.type == e && Wi(this.attrs, t || e.defaultAttrs || Zd) && xt.sameSet(this.marks, r || xt.none);
  }
  /**
  Create a new node with the same markup as this node, containing
  the given content (or empty, if no content is given).
  */
  copy(e = null) {
    return e == this.content ? this : new Po(this.type, this.attrs, e, this.marks);
  }
  /**
  Create a copy of this node, with the given set of marks instead
  of the node's own marks.
  */
  mark(e) {
    return e == this.marks ? this : new Po(this.type, this.attrs, this.content, e);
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
    let i = this.resolve(e), o = this.resolve(t), s = r ? 0 : i.sharedDepth(t), c = i.start(s), u = i.node(s).content.cut(i.pos - c, o.pos - c);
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
    return Ud(this.resolve(e), this.resolve(t), r);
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
    return ri.resolveCached(this, e);
  }
  /**
  @internal
  */
  resolveNoCache(e) {
    return ri.resolve(this, e);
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
    return this.content.size && (e += "(" + this.content.toStringInner() + ")"), Sl(this.marks, e);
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
    let s = this.contentMatchAt(e).matchFragment(r, i, o), c = s && s.matchFragment(this.content, t);
    if (!c || !c.validEnd)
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
    this.type.checkContent(this.content), _s(this.type.attrs, this.attrs, "node", this.type.name);
    let e = xt.none;
    for (let t = 0; t < this.marks.length; t++) {
      let r = this.marks[t];
      _s(r.type.attrs, r.attrs, "mark", r.type.name), e = r.addToSet(e);
    }
    if (!xt.sameSet(e, this.marks))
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
kr.prototype.text = void 0;
class Yi extends kr {
  /**
  @internal
  */
  constructor(e, t, r, i) {
    if (super(e, t, null, i), !r)
      throw new RangeError("Empty text nodes are not allowed");
    this.text = r;
  }
  toString() {
    return this.type.spec.toDebugString ? this.type.spec.toDebugString(this) : Sl(this.marks, JSON.stringify(this.text));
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
    return e == this.marks ? this : new Yi(this.type, this.attrs, this.text, e);
  }
  withText(e) {
    return e == this.text ? this : new Yi(this.type, this.attrs, e, this.marks);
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
function Sl(n, e) {
  for (let t = n.length - 1; t >= 0; t--)
    e = n[t].type.name + "(" + e + ")";
  return e;
}
function _s(n, e, t, r) {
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
    let r = new ef(e, t);
    if (r.next == null)
      return nr.empty;
    let i = Cl(r);
    r.next && r.err("Unexpected trailing text");
    let o = lf(cf(i));
    return af(o, r), o;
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
    function o(s, c) {
      let l = s.matchFragment(e, r);
      if (l && (!t || l.validEnd))
        return te.from(c.map((u) => u.createAndFill()));
      for (let u = 0; u < s.next.length; u++) {
        let { type: a, next: d } = s.next[u];
        if (!(a.isText || a.hasRequiredAttrs()) && i.indexOf(d) == -1) {
          i.push(d);
          let f = o(d, c.concat(a));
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
        for (let c = i; c.type; c = c.via)
          s.push(c.type);
        return s.reverse();
      }
      for (let s = 0; s < o.next.length; s++) {
        let { type: c, next: l } = o.next[s];
        !c.isLeaf && !c.hasRequiredAttrs() && !(c.name in t) && (!i.type || l.validEnd) && (r.push({ match: c.contentMatch, type: c, via: i }), t[c.name] = !0);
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
class ef {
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
function Cl(n) {
  let e = [];
  do
    e.push(tf(n));
  while (n.eat("|"));
  return e.length == 1 ? e[0] : { type: "choice", exprs: e };
}
function tf(n) {
  let e = [];
  do
    e.push(nf(n));
  while (n.next && n.next != ")" && n.next != "|");
  return e.length == 1 ? e[0] : { type: "seq", exprs: e };
}
function nf(n) {
  let e = sf(n);
  for (; ; )
    if (n.eat("+"))
      e = { type: "plus", expr: e };
    else if (n.eat("*"))
      e = { type: "star", expr: e };
    else if (n.eat("?"))
      e = { type: "opt", expr: e };
    else if (n.eat("{"))
      e = rf(n, e);
    else
      break;
  return e;
}
function js(n) {
  /\D/.test(n.next) && n.err("Expected number, got '" + n.next + "'");
  let e = Number(n.next);
  return n.pos++, e;
}
function rf(n, e) {
  let t = js(n), r = t;
  return n.eat(",") && (n.next != "}" ? r = js(n) : r = -1), n.eat("}") || n.err("Unclosed braced range"), { type: "range", min: t, max: r, expr: e };
}
function of(n, e) {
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
function sf(n) {
  if (n.eat("(")) {
    let e = Cl(n);
    return n.eat(")") || n.err("Missing closing paren"), e;
  } else if (/\W/.test(n.next))
    n.err("Unexpected token '" + n.next + "'");
  else {
    let e = of(n, n.next).map((t) => (n.inline == null ? n.inline = t.isInline : n.inline != t.isInline && n.err("Mixing inline and block content"), { type: "name", value: t }));
    return n.pos++, e.length == 1 ? e[0] : { type: "choice", exprs: e };
  }
}
function cf(n) {
  let e = [[]];
  return i(o(n, 0), t()), e;
  function t() {
    return e.push([]) - 1;
  }
  function r(s, c, l) {
    let u = { term: l, to: c };
    return e[s].push(u), u;
  }
  function i(s, c) {
    s.forEach((l) => l.to = c);
  }
  function o(s, c) {
    if (s.type == "choice")
      return s.exprs.reduce((l, u) => l.concat(o(u, c)), []);
    if (s.type == "seq")
      for (let l = 0; ; l++) {
        let u = o(s.exprs[l], c);
        if (l == s.exprs.length - 1)
          return u;
        i(u, c = t());
      }
    else if (s.type == "star") {
      let l = t();
      return r(c, l), i(o(s.expr, l), l), [r(l)];
    } else if (s.type == "plus") {
      let l = t();
      return i(o(s.expr, c), l), i(o(s.expr, l), l), [r(l)];
    } else {
      if (s.type == "opt")
        return [r(c)].concat(o(s.expr, c));
      if (s.type == "range") {
        let l = c;
        for (let u = 0; u < s.min; u++) {
          let a = t();
          i(o(s.expr, l), a), l = a;
        }
        if (s.max == -1)
          i(o(s.expr, l), l);
        else
          for (let u = s.min; u < s.max; u++) {
            let a = t();
            r(l, a), i(o(s.expr, l), a), l = a;
          }
        return [r(l)];
      } else {
        if (s.type == "name")
          return [r(c, void 0, s.value)];
        throw new Error("Unknown expr type");
      }
    }
  }
}
function Nl(n, e) {
  return e - n;
}
function Ws(n, e) {
  let t = [];
  return r(e), t.sort(Nl);
  function r(i) {
    let o = n[i];
    if (o.length == 1 && !o[0].term)
      return r(o[0].to);
    t.push(i);
    for (let s = 0; s < o.length; s++) {
      let { term: c, to: l } = o[s];
      !c && t.indexOf(l) == -1 && r(l);
    }
  }
}
function lf(n) {
  let e = /* @__PURE__ */ Object.create(null);
  return t(Ws(n, 0));
  function t(r) {
    let i = [];
    r.forEach((s) => {
      n[s].forEach(({ term: c, to: l }) => {
        if (!c)
          return;
        let u;
        for (let a = 0; a < i.length; a++)
          i[a][0] == c && (u = i[a][1]);
        Ws(n, l).forEach((a) => {
          u || i.push([c, u = []]), u.indexOf(a) == -1 && u.push(a);
        });
      });
    });
    let o = e[r.join(",")] = new nr(r.indexOf(n.length - 1) > -1);
    for (let s = 0; s < i.length; s++) {
      let c = i[s][1].sort(Nl);
      o.next.push({ type: i[s][0], next: e[c.join(",")] || t(c) });
    }
    return o;
  }
}
function af(n, e) {
  for (let t = 0, r = [n]; t < r.length; t++) {
    let i = r[t], o = !i.validEnd, s = [];
    for (let c = 0; c < i.next.length; c++) {
      let { type: l, next: u } = i.next[c];
      s.push(l.name), o && !(l.isText || l.hasRequiredAttrs()) && (o = !1), r.indexOf(u) == -1 && r.push(u);
    }
    o && e.err("Only non-generatable nodes (" + s.join(", ") + ") in a required position (see https://prosemirror.net/docs/guide/#generatable)");
  }
}
function Tl(n) {
  let e = /* @__PURE__ */ Object.create(null);
  for (let t in n) {
    let r = n[t];
    if (!r.hasDefault)
      return null;
    e[t] = r.default;
  }
  return e;
}
function El(n, e) {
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
function Ml(n, e) {
  let t = /* @__PURE__ */ Object.create(null);
  if (e)
    for (let r in e)
      t[r] = new df(n, r, e[r]);
  return t;
}
class Ji {
  /**
  @internal
  */
  constructor(e, t, r) {
    this.name = e, this.schema = t, this.spec = r, this.markSet = null, this.groups = r.group ? r.group.split(" ") : [], this.attrs = Ml(e, r.attrs), this.defaultAttrs = Tl(this.attrs), this.contentMatch = null, this.inlineContent = null, this.isBlock = !(r.inline || e == "text"), this.isText = e == "text";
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
    return !e && this.defaultAttrs ? this.defaultAttrs : El(this.attrs, e);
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
    return new kr(this, this.computeAttrs(e), te.from(t), xt.setFrom(r));
  }
  /**
  Like [`create`](https://prosemirror.net/docs/ref/#model.NodeType.create), but check the given content
  against the node type's content restrictions, and throw an error
  if it doesn't match.
  */
  createChecked(e = null, t, r) {
    return t = te.from(t), this.checkContent(t), new kr(this, this.computeAttrs(e), t, xt.setFrom(r));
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
    return o ? new kr(this, e, t.append(o), xt.setFrom(r)) : null;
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
    return t ? t.length ? t : xt.none : e;
  }
  /**
  @internal
  */
  static compile(e, t) {
    let r = /* @__PURE__ */ Object.create(null);
    e.forEach((o, s) => r[o] = new Ji(o, t, s));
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
function uf(n, e, t) {
  let r = t.split("|");
  return (i) => {
    let o = i === null ? "null" : typeof i;
    if (r.indexOf(o) < 0)
      throw new RangeError(`Expected value of type ${r} for attribute ${e} on type ${n}, got ${o}`);
  };
}
class df {
  constructor(e, t, r) {
    this.hasDefault = Object.prototype.hasOwnProperty.call(r, "default"), this.default = r.default, this.validate = typeof r.validate == "string" ? uf(e, t, r.validate) : r.validate;
  }
  get isRequired() {
    return !this.hasDefault;
  }
}
class co {
  /**
  @internal
  */
  constructor(e, t, r, i) {
    this.name = e, this.rank = t, this.schema = r, this.spec = i, this.attrs = Ml(e, i.attrs), this.excluded = null;
    let o = Tl(this.attrs);
    this.instance = o ? new xt(this, o) : null;
  }
  /**
  Create a mark of this type. `attrs` may be `null` or an object
  containing only some of the mark's attributes. The others, if
  they have defaults, will be added.
  */
  create(e = null) {
    return !e && this.instance ? this.instance : new xt(this, El(this.attrs, e));
  }
  /**
  @internal
  */
  static compile(e, t) {
    let r = /* @__PURE__ */ Object.create(null), i = 0;
    return e.forEach((o, s) => r[o] = new co(o, i++, t, s)), r;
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
class ff {
  /**
  Construct a schema from a schema [specification](https://prosemirror.net/docs/ref/#model.SchemaSpec).
  */
  constructor(e) {
    this.linebreakReplacement = null, this.cached = /* @__PURE__ */ Object.create(null);
    let t = this.spec = {};
    for (let i in e)
      t[i] = e[i];
    t.nodes = qt.from(e.nodes), t.marks = qt.from(e.marks || {}), this.nodes = Ji.compile(this.spec.nodes, this), this.marks = co.compile(this.spec.marks, this);
    let r = /* @__PURE__ */ Object.create(null);
    for (let i in this.nodes) {
      if (i in this.marks)
        throw new RangeError(i + " can not be both a node and a mark");
      let o = this.nodes[i], s = o.spec.content || "", c = o.spec.marks;
      if (o.contentMatch = r[s] || (r[s] = nr.parse(s, this.nodes)), o.inlineContent = o.contentMatch.inlineContent, o.spec.linebreakReplacement) {
        if (this.linebreakReplacement)
          throw new RangeError("Multiple linebreak nodes defined");
        if (!o.isInline || !o.isLeaf)
          throw new RangeError("Linebreak replacement nodes must be inline leaf nodes");
        this.linebreakReplacement = o;
      }
      o.markSet = c == "_" ? null : c ? qs(this, c.split(" ")) : c == "" || !o.inlineContent ? [] : null;
    }
    for (let i in this.marks) {
      let o = this.marks[i], s = o.spec.excludes;
      o.excluded = s == null ? [o] : s == "" ? [] : qs(this, s.split(" "));
    }
    this.nodeFromJSON = (i) => kr.fromJSON(this, i), this.markFromJSON = (i) => xt.fromJSON(this, i), this.topNodeType = this.nodes[this.spec.topNode || "doc"], this.cached.wrappings = /* @__PURE__ */ Object.create(null);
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
    else if (e instanceof Ji) {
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
    return new Yi(r, r.defaultAttrs, e, xt.setFrom(t));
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
function qs(n, e) {
  let t = [];
  for (let r = 0; r < e.length; r++) {
    let i = e[r], o = n.marks[i], s = o;
    if (o)
      t.push(o);
    else
      for (let c in n.marks) {
        let l = n.marks[c];
        (i == "_" || l.spec.group && l.spec.group.split(" ").indexOf(i) > -1) && t.push(s = l);
      }
    if (!s)
      throw new SyntaxError("Unknown mark type: '" + e[r] + "'");
  }
  return t;
}
function hf(n) {
  return n.tag != null;
}
function pf(n) {
  return n.style != null;
}
class Sr {
  /**
  Create a parser that targets the given schema, using the given
  parsing rules.
  */
  constructor(e, t) {
    this.schema = e, this.rules = t, this.tags = [], this.styles = [];
    let r = this.matchedStyles = [];
    t.forEach((i) => {
      if (hf(i))
        this.tags.push(i);
      else if (pf(i)) {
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
    let r = new Ys(this, t, !1);
    return r.addAll(e, xt.none, t.from, t.to), r.finish();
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
    let r = new Ys(this, t, !0);
    return r.addAll(e, xt.none, t.from, t.to), be.maxOpen(r.finish());
  }
  /**
  @internal
  */
  matchTag(e, t, r) {
    for (let i = r ? this.tags.indexOf(r) + 1 : 0; i < this.tags.length; i++) {
      let o = this.tags[i];
      if (yf(e, o.tag) && (o.namespace === void 0 || e.namespaceURI == o.namespace) && (!o.context || t.matchesContext(o.context))) {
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
      let s = this.styles[o], c = s.style;
      if (!(c.indexOf(e) != 0 || s.context && !r.matchesContext(s.context) || // Test that the style string either precisely matches the prop,
      // or has an '=' sign after the prop, followed by the given
      // value.
      c.length > e.length && (c.charCodeAt(e.length) != 61 || c.slice(e.length + 1) != t))) {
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
        let c = t[s];
        if ((c.priority == null ? 50 : c.priority) < o)
          break;
      }
      t.splice(s, 0, i);
    }
    for (let i in e.marks) {
      let o = e.marks[i].spec.parseDOM;
      o && o.forEach((s) => {
        r(s = Js(s)), s.mark || s.ignore || s.clearMark || (s.mark = i);
      });
    }
    for (let i in e.nodes) {
      let o = e.nodes[i].spec.parseDOM;
      o && o.forEach((s) => {
        r(s = Js(s)), s.node || s.ignore || s.mark || (s.node = i);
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
    return e.cached.domParser || (e.cached.domParser = new Sr(e, Sr.schemaRules(e)));
  }
}
const Al = {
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
}, mf = {
  head: !0,
  noscript: !0,
  object: !0,
  script: !0,
  style: !0,
  title: !0
}, Il = { ol: !0, ul: !0 }, ii = 1, zo = 2, Ur = 4;
function Vs(n, e, t) {
  return e != null ? (e ? ii : 0) | (e === "full" ? zo : 0) : n && n.whitespace == "pre" ? ii | zo : t & ~Ur;
}
class Mi {
  constructor(e, t, r, i, o, s) {
    this.type = e, this.attrs = t, this.marks = r, this.solid = i, this.options = s, this.content = [], this.activeMarks = xt.none, this.match = o || (s & Ur ? null : e.contentMatch);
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
    if (!(this.options & ii)) {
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
    return this.type ? this.type.inlineContent : this.content.length ? this.content[0].isInline : e.parentNode && !Al.hasOwnProperty(e.parentNode.nodeName.toLowerCase());
  }
}
class Ys {
  constructor(e, t, r) {
    this.parser = e, this.options = t, this.isOpen = r, this.open = 0, this.localPreserveWS = !1;
    let i = t.topNode, o, s = Vs(null, t.preserveWhitespace, 0) | (r ? Ur : 0);
    i ? o = new Mi(i.type, i.attrs, xt.none, !0, t.topMatch || i.type.contentMatch, s) : r ? o = new Mi(null, null, xt.none, !0, null, s) : o = new Mi(e.schema.topNodeType, null, xt.none, !0, null, s), this.nodes = [o], this.find = t.findPositions, this.needsBlock = !1;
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
    let r = e.nodeValue, i = this.top, o = i.options & zo ? "full" : this.localPreserveWS || (i.options & ii) > 0, { schema: s } = this.parser;
    if (o === "full" || i.inlineContext(e) || /[^ \t\r\n\u000c]/.test(r)) {
      if (o)
        if (o === "full")
          r = r.replace(/\r\n?/g, `
`);
        else if (s.linebreakReplacement && /[\r\n]/.test(r) && this.top.findWrapping(s.linebreakReplacement.create())) {
          let c = r.split(/\r?\n|\r/);
          for (let l = 0; l < c.length; l++)
            l && this.insertNode(s.linebreakReplacement.create(), t, !0), c[l] && this.insertNode(s.text(c[l]), t, !/\S/.test(c[l]));
          r = "";
        } else
          r = r.replace(/\r?\n|\r/g, " ");
      else if (r = r.replace(/[ \t\r\n\u000c]+/g, " "), /^[ \t\r\n\u000c]/.test(r) && this.open == this.nodes.length - 1) {
        let c = i.content[i.content.length - 1], l = e.previousSibling;
        (!c || l && l.nodeName == "BR" || c.isText && /[ \t\r\n\u000c]$/.test(c.text)) && (r = r.slice(1));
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
    let s = e.nodeName.toLowerCase(), c;
    Il.hasOwnProperty(s) && this.parser.normalizeLists && gf(e);
    let l = this.options.ruleFromNode && this.options.ruleFromNode(e) || (c = this.parser.matchTag(e, this, r));
    e: if (l ? l.ignore : mf.hasOwnProperty(s))
      this.findInside(e), this.ignoreFallback(e, t);
    else if (!l || l.skip || l.closeParent) {
      l && l.closeParent ? this.open = Math.max(0, this.open - 1) : l && l.skip.nodeType && (e = l.skip);
      let u, a = this.needsBlock;
      if (Al.hasOwnProperty(s))
        o.content.length && o.content[0].isInline && this.open && (this.open--, o = this.top), u = !0, o.type || (this.needsBlock = !0);
      else if (!e.firstChild) {
        this.leafFallback(e, t);
        break e;
      }
      let d = l && l.skip ? t : this.readStyles(e, t);
      d && this.addAll(e, d), u && this.sync(o), this.needsBlock = a;
    } else {
      let u = this.readStyles(e, t);
      u && this.addElementByRule(e, l, u, l.consuming === !1 ? c : void 0);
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
          for (let c = void 0; ; ) {
            let l = this.parser.matchStyle(o, s, this, c);
            if (!l)
              break;
            if (l.ignore)
              return null;
            if (l.clearMark ? t = t.filter((u) => !l.clearMark(u)) : t = t.concat(this.parser.schema.marks[l.mark].create(l.attrs)), l.consuming === !1)
              c = l;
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
    let c = this.top;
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
    o && this.sync(c) && this.open--;
  }
  // Add all child nodes between `startIndex` and `endIndex` (or the
  // whole node, if not given). If `sync` is passed, use it to
  // synchronize after every block element.
  addAll(e, t, r, i) {
    let o = r || 0;
    for (let s = r ? e.childNodes[r] : e.firstChild, c = i == null ? null : e.childNodes[i]; s != c; s = s.nextSibling, ++o)
      this.findAtPoint(e, o), this.addDOM(s, t);
    this.findAtPoint(e, o);
  }
  // Try to find a way to fit the given node type into the current
  // context. May add intermediate wrappers and/or leave non-solid
  // nodes that we're in.
  findPlace(e, t, r) {
    let i, o;
    for (let s = this.open, c = 0; s >= 0; s--) {
      let l = this.nodes[s], u = l.findWrapping(e);
      if (u && (!i || i.length > u.length + c) && (i = u, o = l, !u.length))
        break;
      if (l.solid) {
        if (r)
          break;
        c += 2;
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
      let s = xt.none;
      for (let c of i.concat(e.marks))
        (o.type ? o.type.allowsMarkType(c.type) : Us(c.type, e.type)) && (s = c.addToSet(s));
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
    let c = Vs(e, o, s.options);
    s.options & Ur && s.content.length == 0 && (c |= Ur);
    let l = xt.none;
    return r = r.filter((u) => (s.type ? s.type.allowsMarkType(u.type) : Us(u.type, e)) ? (l = u.addToSet(l), !1) : !0), this.nodes.push(new Mi(e, t, l, i, null, c)), this.open++, r;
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
      this.localPreserveWS && (this.nodes[t].options |= ii);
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
    let t = e.split("/"), r = this.options.context, i = !this.isOpen && (!r || r.parent.type == this.nodes[0].type), o = -(r ? r.depth + 1 : 0) + (i ? 0 : 1), s = (c, l) => {
      for (; c >= 0; c--) {
        let u = t[c];
        if (u == "") {
          if (c == t.length - 1 || c == 0)
            continue;
          for (; l >= o; l--)
            if (s(c - 1, l))
              return !0;
          return !1;
        } else {
          let a = l > 0 || l == 0 && i ? this.nodes[l].type : r && l >= o ? r.node(l - o).type : null;
          if (!a || a.name != u && !a.isInGroup(u))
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
function gf(n) {
  for (let e = n.firstChild, t = null; e; e = e.nextSibling) {
    let r = e.nodeType == 1 ? e.nodeName.toLowerCase() : null;
    r && Il.hasOwnProperty(r) && t ? (t.appendChild(e), e = t) : r == "li" ? t = e : r && (t = null);
  }
}
function yf(n, e) {
  return (n.matches || n.msMatchesSelector || n.webkitMatchesSelector || n.mozMatchesSelector).call(n, e);
}
function Js(n) {
  let e = {};
  for (let t in n)
    e[t] = n[t];
  return e;
}
function Us(n, e) {
  let t = e.schema.nodes;
  for (let r in t) {
    let i = t[r];
    if (!i.allowsMarkType(n))
      continue;
    let o = [], s = (c) => {
      o.push(c);
      for (let l = 0; l < c.edgeCount; l++) {
        let { type: u, next: a } = c.edge(l);
        if (u == e || o.indexOf(a) < 0 && s(a))
          return !0;
      }
    };
    if (s(i.contentMatch))
      return !0;
  }
}
const Rl = 65535, Dl = Math.pow(2, 16);
function bf(n, e) {
  return n + e * Dl;
}
function Gs(n) {
  return n & Rl;
}
function vf(n) {
  return (n - (n & Rl)) / Dl;
}
const $l = 1, Ll = 2, Li = 4, Pl = 8;
class Oo {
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
    return (this.delInfo & Pl) > 0;
  }
  /**
  Tells you whether the token before the mapped position was deleted.
  */
  get deletedBefore() {
    return (this.delInfo & ($l | Li)) > 0;
  }
  /**
  True when the token after the mapped position was deleted.
  */
  get deletedAfter() {
    return (this.delInfo & (Ll | Li)) > 0;
  }
  /**
  Tells whether any of the steps mapped through deletes across the
  position (including both the token before and after the
  position).
  */
  get deletedAcross() {
    return (this.delInfo & Li) > 0;
  }
}
class pn {
  /**
  Create a position map. The modifications to the document are
  represented as an array of numbers, in which each group of three
  represents a modified chunk as `[start, oldSize, newSize]`.
  */
  constructor(e, t = !1) {
    if (this.ranges = e, this.inverted = t, !e.length && pn.empty)
      return pn.empty;
  }
  /**
  @internal
  */
  recover(e) {
    let t = 0, r = Gs(e);
    if (!this.inverted)
      for (let i = 0; i < r; i++)
        t += this.ranges[i * 3 + 2] - this.ranges[i * 3 + 1];
    return this.ranges[r * 3] + t + vf(e);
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
    for (let c = 0; c < this.ranges.length; c += 3) {
      let l = this.ranges[c] - (this.inverted ? i : 0);
      if (l > e)
        break;
      let u = this.ranges[c + o], a = this.ranges[c + s], d = l + u;
      if (e <= d) {
        let f = u ? e == l ? -1 : e == d ? 1 : t : t, h = l + i + (f < 0 ? 0 : a);
        if (r)
          return h;
        let m = e == (t < 0 ? l : d) ? null : bf(c / 3, e - l), y = e == l ? Ll : e == d ? $l : Li;
        return (t < 0 ? e != l : e != d) && (y |= Pl), new Oo(h, y, m);
      }
      i += a - u;
    }
    return r ? e + i : new Oo(e + i, 0, null);
  }
  /**
  @internal
  */
  touches(e, t) {
    let r = 0, i = Gs(t), o = this.inverted ? 2 : 1, s = this.inverted ? 1 : 2;
    for (let c = 0; c < this.ranges.length; c += 3) {
      let l = this.ranges[c] - (this.inverted ? r : 0);
      if (l > e)
        break;
      let u = this.ranges[c + o], a = l + u;
      if (e <= a && c == i * 3)
        return !0;
      r += this.ranges[c + s] - u;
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
      let s = this.ranges[i], c = s - (this.inverted ? o : 0), l = s + (this.inverted ? 0 : o), u = this.ranges[i + t], a = this.ranges[i + r];
      e(c, c + u, l, l + a), o += a - u;
    }
  }
  /**
  Create an inverted version of this map. The result can be used to
  map positions in the post-step document to the pre-step document.
  */
  invert() {
    return new pn(this.ranges, !this.inverted);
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
    return e == 0 ? pn.empty : new pn(e < 0 ? [0, -e, 0] : [0, 0, e]);
  }
}
pn.empty = new pn([]);
class Ui {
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
    return new Ui(this._maps, this.mirror, e, t);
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
    let e = new Ui();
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
      let s = this._maps[o], c = s.mapResult(e, t);
      if (c.recover != null) {
        let l = this.getMirror(o);
        if (l != null && l > o && l < this.to) {
          o = l, e = this._maps[l].recover(c.recover);
          continue;
        }
      }
      i |= c.delInfo, e = c.pos;
    }
    return r ? e : new Oo(e, i, null);
  }
}
const xo = /* @__PURE__ */ Object.create(null);
class Qt {
  /**
  Get the step map that represents the changes made by this step,
  and which can be used to transform between positions in the old
  and the new document.
  */
  getMap() {
    return pn.empty;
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
    let r = xo[t.stepType];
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
    if (e in xo)
      throw new RangeError("Duplicate use of step JSON ID " + e);
    return xo[e] = t, t.prototype.jsonID = e, t;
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
      if (o instanceof ni)
        return Pt.fail(o.message);
      throw o;
    }
  }
}
function cs(n, e, t) {
  let r = [];
  for (let i = 0; i < n.childCount; i++) {
    let o = n.child(i);
    o.content.size && (o = o.copy(cs(o.content, e, o))), o.isInline && (o = e(o, t, i)), r.push(o);
  }
  return te.fromArray(r);
}
class Kn extends Qt {
  /**
  Create a mark step.
  */
  constructor(e, t, r) {
    super(), this.from = e, this.to = t, this.mark = r;
  }
  apply(e) {
    let t = e.slice(this.from, this.to), r = e.resolve(this.from), i = r.node(r.sharedDepth(this.to)), o = new be(cs(t.content, (s, c) => !s.isAtom || !c.type.allowsMarkType(this.mark.type) ? s : s.mark(this.mark.addToSet(s.marks)), i), t.openStart, t.openEnd);
    return Pt.fromReplace(e, this.from, this.to, o);
  }
  invert() {
    return new kn(this.from, this.to, this.mark);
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
Qt.jsonID("addMark", Kn);
class kn extends Qt {
  /**
  Create a mark-removing step.
  */
  constructor(e, t, r) {
    super(), this.from = e, this.to = t, this.mark = r;
  }
  apply(e) {
    let t = e.slice(this.from, this.to), r = new be(cs(t.content, (i) => i.mark(this.mark.removeFromSet(i.marks)), e), t.openStart, t.openEnd);
    return Pt.fromReplace(e, this.from, this.to, r);
  }
  invert() {
    return new Kn(this.from, this.to, this.mark);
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
    return new kn(t.from, t.to, e.markFromJSON(t.mark));
  }
}
Qt.jsonID("removeMark", kn);
class _n extends Qt {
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
    return Pt.fromReplace(e, this.pos, this.pos + 1, new be(te.from(r), 0, t.isLeaf ? 0 : 1));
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
Qt.jsonID("addNodeMark", _n);
class rr extends Qt {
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
    return Pt.fromReplace(e, this.pos, this.pos + 1, new be(te.from(r), 0, t.isLeaf ? 0 : 1));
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
Qt.jsonID("removeNodeMark", rr);
class Lt extends Qt {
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
    return this.structure && Fo(e, this.from, this.to) ? Pt.fail("Structure replace would overwrite content") : Pt.fromReplace(e, this.from, this.to, this.slice);
  }
  getMap() {
    return new pn([this.from, this.to - this.from, this.slice.size]);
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
      let t = this.slice.size + e.slice.size == 0 ? be.empty : new be(this.slice.content.append(e.slice.content), this.slice.openStart, e.slice.openEnd);
      return new Lt(this.from, this.to + (e.to - e.from), t, this.structure);
    } else if (e.to == this.from && !this.slice.openStart && !e.slice.openEnd) {
      let t = this.slice.size + e.slice.size == 0 ? be.empty : new be(e.slice.content.append(this.slice.content), e.slice.openStart, this.slice.openEnd);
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
    return new Lt(t.from, t.to, be.fromJSON(e, t.slice), !!t.structure);
  }
}
Lt.MAP_BIAS = 1;
Qt.jsonID("replace", Lt);
class Ht extends Qt {
  /**
  Create a replace-around step with the given range and gap.
  `insert` should be the point in the slice into which the content
  of the gap should be moved. `structure` has the same meaning as
  it has in the [`ReplaceStep`](https://prosemirror.net/docs/ref/#transform.ReplaceStep) class.
  */
  constructor(e, t, r, i, o, s, c = !1) {
    super(), this.from = e, this.to = t, this.gapFrom = r, this.gapTo = i, this.slice = o, this.insert = s, this.structure = c;
  }
  apply(e) {
    if (this.structure && (Fo(e, this.from, this.gapFrom) || Fo(e, this.gapTo, this.to)))
      return Pt.fail("Structure gap-replace would overwrite content");
    let t = e.slice(this.gapFrom, this.gapTo);
    if (t.openStart || t.openEnd)
      return Pt.fail("Gap is not a flat range");
    let r = this.slice.insertAt(this.insert, t.content);
    return r ? Pt.fromReplace(e, this.from, this.to, r) : Pt.fail("Content does not fit in gap");
  }
  getMap() {
    return new pn([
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
    return new Ht(t.from, t.to, t.gapFrom, t.gapTo, be.fromJSON(e, t.slice), t.insert, !!t.structure);
  }
}
Qt.jsonID("replaceAround", Ht);
function Fo(n, e, t) {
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
function xf(n, e, t, r) {
  let i = [], o = [], s, c;
  n.doc.nodesBetween(e, t, (l, u, a) => {
    if (!l.isInline)
      return;
    let d = l.marks;
    if (!r.isInSet(d) && a.type.allowsMarkType(r.type)) {
      let f = Math.max(u, e), h = Math.min(u + l.nodeSize, t), m = r.addToSet(d);
      for (let y = 0; y < d.length; y++)
        d[y].isInSet(m) || (s && s.to == f && s.mark.eq(d[y]) ? s.to = h : i.push(s = new kn(f, h, d[y])));
      c && c.to == f ? c.to = h : o.push(c = new Kn(f, h, r));
    }
  }), i.forEach((l) => n.step(l)), o.forEach((l) => n.step(l));
}
function wf(n, e, t, r) {
  let i = [], o = 0;
  n.doc.nodesBetween(e, t, (s, c) => {
    if (!s.isInline)
      return;
    o++;
    let l = null;
    if (r instanceof co) {
      let u = s.marks, a;
      for (; a = r.isInSet(u); )
        (l || (l = [])).push(a), u = a.removeFromSet(u);
    } else r ? r.isInSet(s.marks) && (l = [r]) : l = s.marks;
    if (l && l.length) {
      let u = Math.min(c + s.nodeSize, t);
      for (let a = 0; a < l.length; a++) {
        let d = l[a], f;
        for (let h = 0; h < i.length; h++) {
          let m = i[h];
          m.step == o - 1 && d.eq(i[h].style) && (f = m);
        }
        f ? (f.to = u, f.step = o) : i.push({ style: d, from: Math.max(c, e), to: u, step: o });
      }
    }
  }), i.forEach((s) => n.step(new kn(s.from, s.to, s.style)));
}
function ls(n, e, t, r = t.contentMatch, i = !0) {
  let o = n.doc.nodeAt(e), s = [], c = e + 1;
  for (let l = 0; l < o.childCount; l++) {
    let u = o.child(l), a = c + u.nodeSize, d = r.matchType(u.type);
    if (!d)
      s.push(new Lt(c, a, be.empty));
    else {
      r = d;
      for (let f = 0; f < u.marks.length; f++)
        t.allowsMarkType(u.marks[f].type) || n.step(new kn(c, a, u.marks[f]));
      if (i && u.isText && t.whitespace != "pre") {
        let f, h = /\r?\n|\r/g, m;
        for (; f = h.exec(u.text); )
          m || (m = new be(te.from(t.schema.text(" ", t.allowedMarks(u.marks))), 0, 0)), s.push(new Lt(c + f.index, c + f.index + f[0].length, m));
      }
    }
    c = a;
  }
  if (!r.validEnd) {
    let l = r.fillBefore(te.empty, !0);
    n.replace(c, c, new be(l, 0, 0));
  }
  for (let l = s.length - 1; l >= 0; l--)
    n.step(s[l]);
}
function kf(n, e, t) {
  return (e == 0 || n.canReplace(e, n.childCount)) && (t == n.childCount || n.canReplace(0, t));
}
function Or(n) {
  let t = n.parent.content.cutByIndex(n.startIndex, n.endIndex);
  for (let r = n.depth, i = 0, o = 0; ; --r) {
    let s = n.$from.node(r), c = n.$from.index(r) + i, l = n.$to.indexAfter(r) - o;
    if (r < n.depth && s.canReplace(c, l, t))
      return r;
    if (r == 0 || s.type.spec.isolating || !kf(s, c, l))
      break;
    c && (i = 1), l < s.childCount && (o = 1);
  }
  return null;
}
function Sf(n, e, t) {
  let { $from: r, $to: i, depth: o } = e, s = r.before(o + 1), c = i.after(o + 1), l = s, u = c, a = te.empty, d = 0;
  for (let m = o, y = !1; m > t; m--)
    y || r.index(m) > 0 ? (y = !0, a = te.from(r.node(m).copy(a)), d++) : l--;
  let f = te.empty, h = 0;
  for (let m = o, y = !1; m > t; m--)
    y || i.after(m + 1) < i.end(m) ? (y = !0, f = te.from(i.node(m).copy(f)), h++) : u++;
  n.step(new Ht(l, u, s, c, new be(a.append(f), d, h), a.size - d, !0));
}
function zl(n, e, t = null, r = n) {
  let i = Cf(n, e), o = i && Nf(r, e);
  return o ? i.map(Xs).concat({ type: e, attrs: t }).concat(o.map(Xs)) : null;
}
function Xs(n) {
  return { type: n, attrs: null };
}
function Cf(n, e) {
  let { parent: t, startIndex: r, endIndex: i } = n, o = t.contentMatchAt(r).findWrapping(e);
  if (!o)
    return null;
  let s = o.length ? o[0] : e;
  return t.canReplaceWith(r, i, s) ? o : null;
}
function Nf(n, e) {
  let { parent: t, startIndex: r, endIndex: i } = n, o = t.child(r), s = e.contentMatch.findWrapping(o.type);
  if (!s)
    return null;
  let l = (s.length ? s[s.length - 1] : e).contentMatch;
  for (let u = r; l && u < i; u++)
    l = l.matchType(t.child(u).type);
  return !l || !l.validEnd ? null : s;
}
function Tf(n, e, t) {
  let r = te.empty;
  for (let s = t.length - 1; s >= 0; s--) {
    if (r.size) {
      let c = t[s].type.contentMatch.matchFragment(r);
      if (!c || !c.validEnd)
        throw new RangeError("Wrapper type given to Transform.wrap does not form valid content of its parent wrapper");
    }
    r = te.from(t[s].type.create(t[s].attrs, r));
  }
  let i = e.start, o = e.end;
  n.step(new Ht(i, o, i, o, new be(r, 0, 0), t.length, !0));
}
function Ef(n, e, t, r, i) {
  if (!r.isTextblock)
    throw new RangeError("Type given to setBlockType should be a textblock");
  let o = n.steps.length;
  n.doc.nodesBetween(e, t, (s, c) => {
    let l = typeof i == "function" ? i(s) : i;
    if (s.isTextblock && !s.hasMarkup(r, l) && Mf(n.doc, n.mapping.slice(o).map(c), r)) {
      let u = null;
      if (r.schema.linebreakReplacement) {
        let h = r.whitespace == "pre", m = !!r.contentMatch.matchType(r.schema.linebreakReplacement);
        h && !m ? u = !1 : !h && m && (u = !0);
      }
      u === !1 && Fl(n, s, c, o), ls(n, n.mapping.slice(o).map(c, 1), r, void 0, u === null);
      let a = n.mapping.slice(o), d = a.map(c, 1), f = a.map(c + s.nodeSize, 1);
      return n.step(new Ht(d, f, d + 1, f - 1, new be(te.from(r.create(l, null, s.marks)), 0, 0), 1, !0)), u === !0 && Ol(n, s, c, o), !1;
    }
  });
}
function Ol(n, e, t, r) {
  e.forEach((i, o) => {
    if (i.isText) {
      let s, c = /\r?\n|\r/g;
      for (; s = c.exec(i.text); ) {
        let l = n.mapping.slice(r).map(t + 1 + o + s.index);
        n.replaceWith(l, l + 1, e.type.schema.linebreakReplacement.create());
      }
    }
  });
}
function Fl(n, e, t, r) {
  e.forEach((i, o) => {
    if (i.type == i.type.schema.linebreakReplacement) {
      let s = n.mapping.slice(r).map(t + 1 + o);
      n.replaceWith(s, s + 1, e.type.schema.text(`
`));
    }
  });
}
function Mf(n, e, t) {
  let r = n.resolve(e), i = r.index();
  return r.parent.canReplaceWith(i, i + 1, t);
}
function Af(n, e, t, r, i) {
  let o = n.doc.nodeAt(e);
  if (!o)
    throw new RangeError("No node at given position");
  t || (t = o.type);
  let s = t.create(r, null, i || o.marks);
  if (o.isLeaf)
    return n.replaceWith(e, e + o.nodeSize, s);
  if (!t.validContent(o.content))
    throw new RangeError("Invalid content for node type " + t.name);
  n.step(new Ht(e, e + o.nodeSize, e + 1, e + o.nodeSize - 1, new be(te.from(s), 0, 0), 1, !0));
}
function $n(n, e, t = 1, r) {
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
  let c = i.indexAfter(o), l = r && r[0];
  return i.node(o).canReplaceWith(c, c, l ? l.type : i.node(o + 1).type);
}
function If(n, e, t = 1, r) {
  let i = n.doc.resolve(e), o = te.empty, s = te.empty;
  for (let c = i.depth, l = i.depth - t, u = t - 1; c > l; c--, u--) {
    o = te.from(i.node(c).copy(o));
    let a = r && r[u];
    s = te.from(a ? a.type.create(a.attrs, s) : i.node(c).copy(s));
  }
  n.step(new Lt(e, e, new be(o.append(s), t, t), !0));
}
function or(n, e) {
  let t = n.resolve(e), r = t.index();
  return Bl(t.nodeBefore, t.nodeAfter) && t.parent.canReplace(r, r + 1);
}
function Rf(n, e) {
  e.content.size || n.type.compatibleContent(e.type);
  let t = n.contentMatchAt(n.childCount), { linebreakReplacement: r } = n.type.schema;
  for (let i = 0; i < e.childCount; i++) {
    let o = e.child(i), s = o.type == r ? n.type.schema.nodes.text : o.type;
    if (t = t.matchType(s), !t || !n.type.allowsMarks(o.marks))
      return !1;
  }
  return t.validEnd;
}
function Bl(n, e) {
  return !!(n && e && !n.isLeaf && Rf(n, e));
}
function lo(n, e, t = -1) {
  let r = n.resolve(e);
  for (let i = r.depth; ; i--) {
    let o, s, c = r.index(i);
    if (i == r.depth ? (o = r.nodeBefore, s = r.nodeAfter) : t > 0 ? (o = r.node(i + 1), c++, s = r.node(i).maybeChild(c)) : (o = r.node(i).maybeChild(c - 1), s = r.node(i + 1)), o && !o.isTextblock && Bl(o, s) && r.node(i).canReplace(c, c + 1))
      return e;
    if (i == 0)
      break;
    e = t < 0 ? r.before(i) : r.after(i);
  }
}
function Df(n, e, t) {
  let r = null, { linebreakReplacement: i } = n.doc.type.schema, o = n.doc.resolve(e - t), s = o.node().type;
  if (i && s.inlineContent) {
    let a = s.whitespace == "pre", d = !!s.contentMatch.matchType(i);
    a && !d ? r = !1 : !a && d && (r = !0);
  }
  let c = n.steps.length;
  if (r === !1) {
    let a = n.doc.resolve(e + t);
    Fl(n, a.node(), a.before(), c);
  }
  s.inlineContent && ls(n, e + t - 1, s, o.node().contentMatchAt(o.index()), r == null);
  let l = n.mapping.slice(c), u = l.map(e - t);
  if (n.step(new Lt(u, l.map(e + t, -1), be.empty, !0)), r === !0) {
    let a = n.doc.resolve(u);
    Ol(n, a.node(), a.before(), n.steps.length);
  }
  return n;
}
function $f(n, e, t) {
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
function ao(n, e, t = e, r = be.empty) {
  if (e == t && !r.size)
    return null;
  let i = n.resolve(e), o = n.resolve(t);
  return Hl(i, o, r) ? new Lt(e, t, r) : new Lf(i, o, r).fit();
}
function Hl(n, e, t) {
  return !t.openStart && !t.openEnd && n.start() == e.start() && n.parent.canReplace(n.index(), e.index(), t.content);
}
class Lf {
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
    let o = this.placed, s = r.depth, c = i.depth;
    for (; s && c && o.childCount == 1; )
      o = o.firstChild.content, s--, c--;
    let l = new be(o, s, c);
    return e > -1 ? new Ht(r.pos, e, this.$to.pos, this.$to.end(), l, t) : l.size || r.pos != this.$to.pos ? new Lt(r.pos, i.pos, l) : null;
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
        r ? (o = wo(this.unplaced.content, r - 1).firstChild, i = o.content) : i = this.unplaced.content;
        let s = i.firstChild;
        for (let c = this.depth; c >= 0; c--) {
          let { type: l, match: u } = this.frontier[c], a, d = null;
          if (t == 1 && (s ? u.matchType(s.type) || (d = u.fillBefore(te.from(s), !1)) : o && l.compatibleContent(o.type)))
            return { sliceDepth: r, frontierDepth: c, parent: o, inject: d };
          if (t == 2 && s && (a = u.findWrapping(s.type)))
            return { sliceDepth: r, frontierDepth: c, parent: o, wrap: a };
          if (o && u.matchType(o.type))
            break;
        }
      }
  }
  openMore() {
    let { content: e, openStart: t, openEnd: r } = this.unplaced, i = wo(e, t);
    return !i.childCount || i.firstChild.isLeaf ? !1 : (this.unplaced = new be(e, t + 1, Math.max(r, i.size + t >= e.size - r ? t + 1 : 0)), !0);
  }
  dropNode() {
    let { content: e, openStart: t, openEnd: r } = this.unplaced, i = wo(e, t);
    if (i.childCount <= 1 && t > 0) {
      let o = e.size - t <= t + i.size;
      this.unplaced = new be(qr(e, t - 1, 1), t - 1, o ? t - 1 : r);
    } else
      this.unplaced = new be(qr(e, t, 1), t, r);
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
    let s = this.unplaced, c = r ? r.content : s.content, l = s.openStart - e, u = 0, a = [], { match: d, type: f } = this.frontier[t];
    if (i) {
      for (let y = 0; y < i.childCount; y++)
        a.push(i.child(y));
      d = d.matchFragment(i);
    }
    let h = c.size + e - (s.content.size - s.openEnd);
    for (; u < c.childCount; ) {
      let y = c.child(u), v = d.matchType(y.type);
      if (!v)
        break;
      u++, (u > 1 || l == 0 || y.content.size) && (d = v, a.push(Kl(y.mark(f.allowedMarks(y.marks)), u == 1 ? l : 0, u == c.childCount ? h : -1)));
    }
    let m = u == c.childCount;
    m || (h = -1), this.placed = Vr(this.placed, t, te.from(a)), this.frontier[t].match = d, m && h < 0 && r && r.type == this.frontier[this.depth].type && this.frontier.length > 1 && this.closeFrontierNode();
    for (let y = 0, v = c; y < h; y++) {
      let b = v.lastChild;
      this.frontier.push({ type: b.type, match: b.contentMatchAt(b.childCount) }), v = b.content;
    }
    this.unplaced = m ? e == 0 ? be.empty : new be(qr(s.content, e - 1, 1), e - 1, h < 0 ? s.openEnd : e - 1) : new be(qr(s.content, e, u), s.openStart, s.openEnd);
  }
  mustMoveInline() {
    if (!this.$to.parent.isTextblock)
      return -1;
    let e = this.frontier[this.depth], t;
    if (!e.type.isTextblock || !ko(this.$to, this.$to.depth, e.type, e.match, !1) || this.$to.depth == this.depth && (t = this.findCloseLevel(this.$to)) && t.depth == this.depth)
      return -1;
    let { depth: r } = this.$to, i = this.$to.after(r);
    for (; r > 1 && i == this.$to.end(--r); )
      ++i;
    return i;
  }
  findCloseLevel(e) {
    e: for (let t = Math.min(this.depth, e.depth); t >= 0; t--) {
      let { match: r, type: i } = this.frontier[t], o = t < e.depth && e.end(t + 1) == e.pos + (e.depth - (t + 1)), s = ko(e, t, i, r, o);
      if (s) {
        for (let c = t - 1; c >= 0; c--) {
          let { match: l, type: u } = this.frontier[c], a = ko(e, c, u, l, !0);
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
    t.fit.childCount && (this.placed = Vr(this.placed, t.depth, t.fit)), e = t.move;
    for (let r = t.depth + 1; r <= e.depth; r++) {
      let i = e.node(r), o = i.type.contentMatch.fillBefore(i.content, !0, e.index(r));
      this.openFrontierNode(i.type, i.attrs, o);
    }
    return e;
  }
  openFrontierNode(e, t = null, r) {
    let i = this.frontier[this.depth];
    i.match = i.match.matchType(e), this.placed = Vr(this.placed, this.depth, te.from(e.create(t, r))), this.frontier.push({ type: e, match: e.contentMatch });
  }
  closeFrontierNode() {
    let t = this.frontier.pop().match.fillBefore(te.empty, !0);
    t.childCount && (this.placed = Vr(this.placed, this.frontier.length, t));
  }
}
function qr(n, e, t) {
  return e == 0 ? n.cutByIndex(t, n.childCount) : n.replaceChild(0, n.firstChild.copy(qr(n.firstChild.content, e - 1, t)));
}
function Vr(n, e, t) {
  return e == 0 ? n.append(t) : n.replaceChild(n.childCount - 1, n.lastChild.copy(Vr(n.lastChild.content, e - 1, t)));
}
function wo(n, e) {
  for (let t = 0; t < e; t++)
    n = n.firstChild.content;
  return n;
}
function Kl(n, e, t) {
  if (e <= 0)
    return n;
  let r = n.content;
  return e > 1 && (r = r.replaceChild(0, Kl(r.firstChild, e - 1, r.childCount == 1 ? t - 1 : 0))), e > 0 && (r = n.type.contentMatch.fillBefore(r).append(r), t <= 0 && (r = r.append(n.type.contentMatch.matchFragment(r).fillBefore(te.empty, !0)))), n.copy(r);
}
function ko(n, e, t, r, i) {
  let o = n.node(e), s = i ? n.indexAfter(e) : n.index(e);
  if (s == o.childCount && !t.compatibleContent(o.type))
    return null;
  let c = r.fillBefore(o.content, !0, s);
  return c && !Pf(t, o.content, s) ? c : null;
}
function Pf(n, e, t) {
  for (let r = t; r < e.childCount; r++)
    if (!n.allowsMarks(e.child(r).marks))
      return !0;
  return !1;
}
function zf(n) {
  return n.spec.defining || n.spec.definingForContent;
}
function Of(n, e, t, r) {
  if (!r.size)
    return n.deleteRange(e, t);
  let i = n.doc.resolve(e), o = n.doc.resolve(t);
  if (Hl(i, o, r))
    return n.step(new Lt(e, t, r));
  let s = jl(i, o);
  s[s.length - 1] == 0 && s.pop();
  let c = -(i.depth + 1);
  s.unshift(c);
  for (let f = i.depth, h = i.pos - 1; f > 0; f--, h--) {
    let m = i.node(f).type.spec;
    if (m.defining || m.definingAsContext || m.isolating)
      break;
    s.indexOf(f) > -1 ? c = f : i.before(f) == h && s.splice(1, 0, -f);
  }
  let l = s.indexOf(c), u = [], a = r.openStart;
  for (let f = r.content, h = 0; ; h++) {
    let m = f.firstChild;
    if (u.push(m), h == r.openStart)
      break;
    f = m.content;
  }
  for (let f = a - 1; f >= 0; f--) {
    let h = u[f], m = zf(h.type);
    if (m && !h.sameMarkup(i.node(Math.abs(c) - 1)))
      a = f;
    else if (m || !h.type.isTextblock)
      break;
  }
  for (let f = r.openStart; f >= 0; f--) {
    let h = (f + a + 1) % (r.openStart + 1), m = u[h];
    if (m)
      for (let y = 0; y < s.length; y++) {
        let v = s[(y + l) % s.length], b = !0;
        v < 0 && (b = !1, v = -v);
        let x = i.node(v - 1), C = i.index(v - 1);
        if (x.canReplaceWith(C, C, m.type, m.marks))
          return n.replace(i.before(v), b ? o.after(v) : t, new be(_l(r.content, 0, r.openStart, h), h, r.openEnd));
      }
  }
  let d = n.steps.length;
  for (let f = s.length - 1; f >= 0 && (n.replace(e, t, r), !(n.steps.length > d)); f--) {
    let h = s[f];
    h < 0 || (e = i.before(h), t = o.after(h));
  }
}
function _l(n, e, t, r, i) {
  if (e < t) {
    let o = n.firstChild;
    n = n.replaceChild(0, o.copy(_l(o.content, e + 1, t, r, o)));
  }
  if (e > r) {
    let o = i.contentMatchAt(0), s = o.fillBefore(n).append(n);
    n = s.append(o.matchFragment(s).fillBefore(te.empty, !0));
  }
  return n;
}
function Ff(n, e, t, r) {
  if (!r.isInline && e == t && n.doc.resolve(e).parent.content.size) {
    let i = $f(n.doc, e, r.type);
    i != null && (e = t = i);
  }
  n.replaceRange(e, t, new be(te.from(r), 0, 0));
}
function Bf(n, e, t) {
  let r = n.doc.resolve(e), i = n.doc.resolve(t);
  if (r.parent.isTextblock && i.parent.isTextblock && r.start() != i.start() && r.parentOffset == 0 && i.parentOffset == 0) {
    let s = r.sharedDepth(t), c = !1;
    for (let l = r.depth; l > s; l--)
      r.node(l).type.spec.isolating && (c = !0);
    for (let l = i.depth; l > s; l--)
      i.node(l).type.spec.isolating && (c = !0);
    if (!c) {
      for (let l = r.depth; l > 0 && e == r.start(l); l--)
        e = r.before(l);
      for (let l = i.depth; l > 0 && t == i.start(l); l--)
        t = i.before(l);
      r = n.doc.resolve(e), i = n.doc.resolve(t);
    }
  }
  let o = jl(r, i);
  for (let s = 0; s < o.length; s++) {
    let c = o[s], l = s == o.length - 1;
    if (l && c == 0 || r.node(c).type.contentMatch.validEnd)
      return n.delete(r.start(c), i.end(c));
    if (c > 0 && (l || r.node(c - 1).canReplace(r.index(c - 1), i.indexAfter(c - 1))))
      return n.delete(r.before(c), i.after(c));
  }
  for (let s = 1; s <= r.depth && s <= i.depth; s++)
    if (e - r.start(s) == r.depth - s && t > r.end(s) && i.end(s) - t != i.depth - s && r.start(s - 1) == i.start(s - 1) && r.node(s - 1).canReplace(r.index(s - 1), i.index(s - 1)))
      return n.delete(r.before(s), t);
  n.delete(e, t);
}
function jl(n, e) {
  let t = [], r = Math.min(n.depth, e.depth);
  for (let i = r; i >= 0; i--) {
    let o = n.start(i);
    if (o < n.pos - (n.depth - i) || e.end(i) > e.pos + (e.depth - i) || n.node(i).type.spec.isolating || e.node(i).type.spec.isolating)
      break;
    (o == e.start(i) || i == n.depth && i == e.depth && n.parent.inlineContent && e.parent.inlineContent && i && e.start(i - 1) == o - 1) && t.push(i);
  }
  return t;
}
class Cr extends Qt {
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
    return Pt.fromReplace(e, this.pos, this.pos + 1, new be(te.from(i), 0, t.isLeaf ? 0 : 1));
  }
  getMap() {
    return pn.empty;
  }
  invert(e) {
    return new Cr(this.pos, this.attr, e.nodeAt(this.pos).attrs[this.attr]);
  }
  map(e) {
    let t = e.mapResult(this.pos, 1);
    return t.deletedAfter ? null : new Cr(t.pos, this.attr, this.value);
  }
  toJSON() {
    return { stepType: "attr", pos: this.pos, attr: this.attr, value: this.value };
  }
  static fromJSON(e, t) {
    if (typeof t.pos != "number" || typeof t.attr != "string")
      throw new RangeError("Invalid input for AttrStep.fromJSON");
    return new Cr(t.pos, t.attr, t.value);
  }
}
Qt.jsonID("attr", Cr);
class oi extends Qt {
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
    return pn.empty;
  }
  invert(e) {
    return new oi(this.attr, e.attrs[this.attr]);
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
    return new oi(t.attr, t.value);
  }
}
Qt.jsonID("docAttr", oi);
let Mr = class extends Error {
};
Mr = function n(e) {
  let t = Error.call(this, e);
  return t.__proto__ = n.prototype, t;
};
Mr.prototype = Object.create(Error.prototype);
Mr.prototype.constructor = Mr;
Mr.prototype.name = "TransformError";
class Hf {
  /**
  Create a transform that starts with the given document.
  */
  constructor(e) {
    this.doc = e, this.steps = [], this.docs = [], this.mapping = new Ui();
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
      throw new Mr(t.failed);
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
      r && (e = i.map(e, 1), t = i.map(t, -1)), i.forEach((o, s, c, l) => {
        e = Math.min(e, c), t = Math.max(t, l);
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
    let i = ao(this.doc, e, t, r);
    return i && this.step(i), this;
  }
  /**
  Replace the given range with the given content, which may be a
  fragment, node, or array of nodes.
  */
  replaceWith(e, t, r) {
    return this.replace(e, t, new be(te.from(r), 0, 0));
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
    return Of(this, e, t, r), this;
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
    return Ff(this, e, t, r), this;
  }
  /**
  Delete the given range, expanding it to cover fully covered
  parent nodes until a valid replace is found.
  */
  deleteRange(e, t) {
    return Bf(this, e, t), this;
  }
  /**
  Split the content in the given range off from its parent, if there
  is sibling content before or after it, and move it up the tree to
  the depth specified by `target`. You'll probably want to use
  [`liftTarget`](https://prosemirror.net/docs/ref/#transform.liftTarget) to compute `target`, to make
  sure the lift is valid.
  */
  lift(e, t) {
    return Sf(this, e, t), this;
  }
  /**
  Join the blocks around the given position. If depth is 2, their
  last and first siblings are also joined, and so on.
  */
  join(e, t = 1) {
    return Df(this, e, t), this;
  }
  /**
  Wrap the given [range](https://prosemirror.net/docs/ref/#model.NodeRange) in the given set of wrappers.
  The wrappers are assumed to be valid in this position, and should
  probably be computed with [`findWrapping`](https://prosemirror.net/docs/ref/#transform.findWrapping).
  */
  wrap(e, t) {
    return Tf(this, e, t), this;
  }
  /**
  Set the type of all textblocks (partly) between `from` and `to` to
  the given node type with the given attributes.
  */
  setBlockType(e, t = e, r, i = null) {
    return Ef(this, e, t, r, i), this;
  }
  /**
  Change the type, attributes, and/or marks of the node at `pos`.
  When `type` isn't given, the existing node type is preserved,
  */
  setNodeMarkup(e, t, r = null, i) {
    return Af(this, e, t, r, i), this;
  }
  /**
  Set a single attribute on a given node to a new value.
  The `pos` addresses the document content. Use `setDocAttribute`
  to set attributes on the document itself.
  */
  setNodeAttribute(e, t, r) {
    return this.step(new Cr(e, t, r)), this;
  }
  /**
  Set a single attribute on the document to a new value.
  */
  setDocAttribute(e, t) {
    return this.step(new oi(e, t)), this;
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
    if (t instanceof xt)
      t.isInSet(r.marks) && this.step(new rr(e, t));
    else {
      let i = r.marks, o, s = [];
      for (; o = t.isInSet(i); )
        s.push(new rr(e, o)), i = o.removeFromSet(i);
      for (let c = s.length - 1; c >= 0; c--)
        this.step(s[c]);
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
    return If(this, e, t, r), this;
  }
  /**
  Add the given mark to the inline content between `from` and `to`.
  */
  addMark(e, t, r) {
    return xf(this, e, t, r), this;
  }
  /**
  Remove marks from inline nodes between `from` and `to`. When
  `mark` is a single mark, remove precisely that mark. When it is
  a mark type, remove all marks of that type. When it is null,
  remove all marks of any type.
  */
  removeMark(e, t, r) {
    return wf(this, e, t, r), this;
  }
  /**
  Removes all marks and nodes from the content of the node at
  `pos` that don't match the given new parent node type. Accepts
  an optional starting [content match](https://prosemirror.net/docs/ref/#model.ContentMatch) as
  third argument.
  */
  clearIncompatible(e, t, r) {
    return ls(this, e, t, r), this;
  }
}
const So = /* @__PURE__ */ Object.create(null);
class Mt {
  /**
  Initialize a selection with the head and anchor and ranges. If no
  ranges are given, constructs a single range across `$anchor` and
  `$head`.
  */
  constructor(e, t, r) {
    this.$anchor = e, this.$head = t, this.ranges = r || [new Kf(e.min(t), e.max(t))];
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
    for (let c = 0; c < t.openEnd; c++)
      i = r, r = r.lastChild;
    let o = e.steps.length, s = this.ranges;
    for (let c = 0; c < s.length; c++) {
      let { $from: l, $to: u } = s[c], a = e.mapping.slice(o);
      e.replaceRange(a.map(l.pos), a.map(u.pos), c ? be.empty : t), c == 0 && ec(e, o, (r ? r.isInline : i && i.isTextblock) ? -1 : 1);
    }
  }
  /**
  Replace the selection with the given node, appending the changes
  to the given transaction.
  */
  replaceWith(e, t) {
    let r = e.steps.length, i = this.ranges;
    for (let o = 0; o < i.length; o++) {
      let { $from: s, $to: c } = i[o], l = e.mapping.slice(r), u = l.map(s.pos), a = l.map(c.pos);
      o ? e.deleteRange(u, a) : (e.replaceRangeWith(u, a, t), ec(e, r, t.isInline ? -1 : 1));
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
    let i = e.parent.inlineContent ? new cn(e) : mr(e.node(0), e.parent, e.pos, e.index(), t, r);
    if (i)
      return i;
    for (let o = e.depth - 1; o >= 0; o--) {
      let s = t < 0 ? mr(e.node(0), e.node(o), e.before(o + 1), e.index(o), t, r) : mr(e.node(0), e.node(o), e.after(o + 1), e.index(o) + 1, t, r);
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
    return this.findFrom(e, t) || this.findFrom(e, -t) || new Cn(e.node(0));
  }
  /**
  Find the cursor or leaf node selection closest to the start of
  the given document. Will return an
  [`AllSelection`](https://prosemirror.net/docs/ref/#state.AllSelection) if no valid position
  exists.
  */
  static atStart(e) {
    return mr(e, e, 0, 0, 1) || new Cn(e);
  }
  /**
  Find the cursor or leaf node selection closest to the end of the
  given document.
  */
  static atEnd(e) {
    return mr(e, e, e.content.size, e.childCount, -1) || new Cn(e);
  }
  /**
  Deserialize the JSON representation of a selection. Must be
  implemented for custom classes (as a static class method).
  */
  static fromJSON(e, t) {
    if (!t || !t.type)
      throw new RangeError("Invalid input for Selection.fromJSON");
    let r = So[t.type];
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
    if (e in So)
      throw new RangeError("Duplicate use of selection JSON ID " + e);
    return So[e] = t, t.prototype.jsonID = e, t;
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
    return cn.between(this.$anchor, this.$head).getBookmark();
  }
}
Mt.prototype.visible = !0;
class Kf {
  /**
  Create a range.
  */
  constructor(e, t) {
    this.$from = e, this.$to = t;
  }
}
let Qs = !1;
function Zs(n) {
  !Qs && !n.parent.inlineContent && (Qs = !0, console.warn("TextSelection endpoint not pointing into a node with inline content (" + n.parent.type.name + ")"));
}
class cn extends Mt {
  /**
  Construct a text selection between the given points.
  */
  constructor(e, t = e) {
    Zs(e), Zs(t), super(e, t);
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
      return Mt.near(r);
    let i = e.resolve(t.map(this.anchor));
    return new cn(i.parent.inlineContent ? i : r, r);
  }
  replace(e, t = be.empty) {
    if (super.replace(e, t), t == be.empty) {
      let r = this.$from.marksAcross(this.$to);
      r && e.ensureMarks(r);
    }
  }
  eq(e) {
    return e instanceof cn && e.anchor == this.anchor && e.head == this.head;
  }
  getBookmark() {
    return new uo(this.anchor, this.head);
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
    return new cn(e.resolve(t.anchor), e.resolve(t.head));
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
      let o = Mt.findFrom(t, r, !0) || Mt.findFrom(t, -r, !0);
      if (o)
        t = o.$head;
      else
        return Mt.near(t, r);
    }
    return e.parent.inlineContent || (i == 0 ? e = t : (e = (Mt.findFrom(e, -r, !0) || Mt.findFrom(e, r, !0)).$anchor, e.pos < t.pos != i < 0 && (e = t))), new cn(e, t);
  }
}
Mt.jsonID("text", cn);
class uo {
  constructor(e, t) {
    this.anchor = e, this.head = t;
  }
  map(e) {
    return new uo(e.map(this.anchor), e.map(this.head));
  }
  resolve(e) {
    return cn.between(e.resolve(this.anchor), e.resolve(this.head));
  }
}
class wt extends Mt {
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
    return r ? Mt.near(o) : new wt(o);
  }
  content() {
    return new be(te.from(this.node), 0, 0);
  }
  eq(e) {
    return e instanceof wt && e.anchor == this.anchor;
  }
  toJSON() {
    return { type: "node", anchor: this.anchor };
  }
  getBookmark() {
    return new as(this.anchor);
  }
  /**
  @internal
  */
  static fromJSON(e, t) {
    if (typeof t.anchor != "number")
      throw new RangeError("Invalid input for NodeSelection.fromJSON");
    return new wt(e.resolve(t.anchor));
  }
  /**
  Create a node selection from non-resolved positions.
  */
  static create(e, t) {
    return new wt(e.resolve(t));
  }
  /**
  Determines whether the given node may be selected as a node
  selection.
  */
  static isSelectable(e) {
    return !e.isText && e.type.spec.selectable !== !1;
  }
}
wt.prototype.visible = !1;
Mt.jsonID("node", wt);
class as {
  constructor(e) {
    this.anchor = e;
  }
  map(e) {
    let { deleted: t, pos: r } = e.mapResult(this.anchor);
    return t ? new uo(r, r) : new as(r);
  }
  resolve(e) {
    let t = e.resolve(this.anchor), r = t.nodeAfter;
    return r && wt.isSelectable(r) ? new wt(t) : Mt.near(t);
  }
}
class Cn extends Mt {
  /**
  Create an all-selection over the given document.
  */
  constructor(e) {
    super(e.resolve(0), e.resolve(e.content.size));
  }
  replace(e, t = be.empty) {
    if (t == be.empty) {
      e.delete(0, e.doc.content.size);
      let r = Mt.atStart(e.doc);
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
    return new Cn(e);
  }
  map(e) {
    return new Cn(e);
  }
  eq(e) {
    return e instanceof Cn;
  }
  getBookmark() {
    return _f;
  }
}
Mt.jsonID("all", Cn);
const _f = {
  map() {
    return this;
  },
  resolve(n) {
    return new Cn(n);
  }
};
function mr(n, e, t, r, i, o = !1) {
  if (e.inlineContent)
    return cn.create(n, t);
  for (let s = r - (i > 0 ? 0 : 1); i > 0 ? s < e.childCount : s >= 0; s += i) {
    let c = e.child(s);
    if (c.isAtom) {
      if (!o && wt.isSelectable(c))
        return wt.create(n, t - (i < 0 ? c.nodeSize : 0));
    } else {
      let l = mr(n, c, t + i, i < 0 ? c.childCount : 0, i, o);
      if (l)
        return l;
    }
    t += c.nodeSize * i;
  }
  return null;
}
function ec(n, e, t) {
  let r = n.steps.length - 1;
  if (r < e)
    return;
  let i = n.steps[r];
  if (!(i instanceof Lt || i instanceof Ht))
    return;
  let o = n.mapping.maps[r], s;
  o.forEach((c, l, u, a) => {
    s == null && (s = a);
  }), n.setSelection(Mt.near(n.doc.resolve(s), t));
}
function tc(n, e) {
  return !e || !n ? n : n.bind(e);
}
class Ai {
  constructor(e, t, r) {
    this.name = e, this.init = tc(t.init, r), this.apply = tc(t.apply, r);
  }
}
new Ai("doc", {
  init(n) {
    return n.doc || n.schema.topNodeType.createAndFill();
  },
  apply(n) {
    return n.doc;
  }
}), new Ai("selection", {
  init(n, e) {
    return n.selection || Mt.atStart(e.doc);
  },
  apply(n) {
    return n.selection;
  }
}), new Ai("storedMarks", {
  init(n) {
    return n.storedMarks || null;
  },
  apply(n, e, t, r) {
    return r.selection.$cursor ? n.storedMarks : null;
  }
}), new Ai("scrollToSelection", {
  init() {
    return 0;
  },
  apply(n, e) {
    return n.scrolledIntoView ? e + 1 : e;
  }
});
const Wl = (n, e) => n.selection.empty ? !1 : (e && e(n.tr.deleteSelection().scrollIntoView()), !0);
function ql(n, e) {
  let { $cursor: t } = n.selection;
  return !t || (e ? !e.endOfTextblock("backward", n) : t.parentOffset > 0) ? null : t;
}
const Vl = (n, e, t) => {
  let r = ql(n, t);
  if (!r)
    return !1;
  let i = us(r);
  if (!i) {
    let s = r.blockRange(), c = s && Or(s);
    return c == null ? !1 : (e && e(n.tr.lift(s, c).scrollIntoView()), !0);
  }
  let o = i.nodeBefore;
  if (ta(n, i, e, -1))
    return !0;
  if (r.parent.content.size == 0 && (Ar(o, "end") || wt.isSelectable(o)))
    for (let s = r.depth; ; s--) {
      let c = ao(n.doc, r.before(s), r.after(s), be.empty);
      if (c && c.slice.size < c.to - c.from) {
        if (e) {
          let l = n.tr.step(c);
          l.setSelection(Ar(o, "end") ? Mt.findFrom(l.doc.resolve(l.mapping.map(i.pos, -1)), -1) : wt.create(l.doc, i.pos - o.nodeSize)), e(l.scrollIntoView());
        }
        return !0;
      }
      if (s == 1 || r.node(s - 1).childCount > 1)
        break;
    }
  return o.isAtom && i.depth == r.depth - 1 ? (e && e(n.tr.delete(i.pos - o.nodeSize, i.pos).scrollIntoView()), !0) : !1;
}, jf = (n, e, t) => {
  let r = ql(n, t);
  if (!r)
    return !1;
  let i = us(r);
  return i ? Yl(n, i, e) : !1;
}, Wf = (n, e, t) => {
  let r = Ul(n, t);
  if (!r)
    return !1;
  let i = ds(r);
  return i ? Yl(n, i, e) : !1;
};
function Yl(n, e, t) {
  let r = e.nodeBefore, i = r, o = e.pos - 1;
  for (; !i.isTextblock; o--) {
    if (i.type.spec.isolating)
      return !1;
    let a = i.lastChild;
    if (!a)
      return !1;
    i = a;
  }
  let s = e.nodeAfter, c = s, l = e.pos + 1;
  for (; !c.isTextblock; l++) {
    if (c.type.spec.isolating)
      return !1;
    let a = c.firstChild;
    if (!a)
      return !1;
    c = a;
  }
  let u = ao(n.doc, o, l, be.empty);
  if (!u || u.from != o || u instanceof Lt && u.slice.size >= l - o)
    return !1;
  if (t) {
    let a = n.tr.step(u);
    a.setSelection(cn.create(a.doc, o)), t(a.scrollIntoView());
  }
  return !0;
}
function Ar(n, e, t = !1) {
  for (let r = n; r; r = e == "start" ? r.firstChild : r.lastChild) {
    if (r.isTextblock)
      return !0;
    if (t && r.childCount != 1)
      return !1;
  }
  return !1;
}
const Jl = (n, e, t) => {
  let { $head: r, empty: i } = n.selection, o = r;
  if (!i)
    return !1;
  if (r.parent.isTextblock) {
    if (t ? !t.endOfTextblock("backward", n) : r.parentOffset > 0)
      return !1;
    o = us(r);
  }
  let s = o && o.nodeBefore;
  return !s || !wt.isSelectable(s) ? !1 : (e && e(n.tr.setSelection(wt.create(n.doc, o.pos - s.nodeSize)).scrollIntoView()), !0);
};
function us(n) {
  if (!n.parent.type.spec.isolating)
    for (let e = n.depth - 1; e >= 0; e--) {
      if (n.index(e) > 0)
        return n.doc.resolve(n.before(e + 1));
      if (n.node(e).type.spec.isolating)
        break;
    }
  return null;
}
function Ul(n, e) {
  let { $cursor: t } = n.selection;
  return !t || (e ? !e.endOfTextblock("forward", n) : t.parentOffset < t.parent.content.size) ? null : t;
}
const Gl = (n, e, t) => {
  let r = Ul(n, t);
  if (!r)
    return !1;
  let i = ds(r);
  if (!i)
    return !1;
  let o = i.nodeAfter;
  if (ta(n, i, e, 1))
    return !0;
  if (r.parent.content.size == 0 && (Ar(o, "start") || wt.isSelectable(o))) {
    let s = ao(n.doc, r.before(), r.after(), be.empty);
    if (s && s.slice.size < s.to - s.from) {
      if (e) {
        let c = n.tr.step(s);
        c.setSelection(Ar(o, "start") ? Mt.findFrom(c.doc.resolve(c.mapping.map(i.pos)), 1) : wt.create(c.doc, c.mapping.map(i.pos))), e(c.scrollIntoView());
      }
      return !0;
    }
  }
  return o.isAtom && i.depth == r.depth - 1 ? (e && e(n.tr.delete(i.pos, i.pos + o.nodeSize).scrollIntoView()), !0) : !1;
}, Xl = (n, e, t) => {
  let { $head: r, empty: i } = n.selection, o = r;
  if (!i)
    return !1;
  if (r.parent.isTextblock) {
    if (t ? !t.endOfTextblock("forward", n) : r.parentOffset < r.parent.content.size)
      return !1;
    o = ds(r);
  }
  let s = o && o.nodeAfter;
  return !s || !wt.isSelectable(s) ? !1 : (e && e(n.tr.setSelection(wt.create(n.doc, o.pos)).scrollIntoView()), !0);
};
function ds(n) {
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
const qf = (n, e) => {
  let t = n.selection, r = t instanceof wt, i;
  if (r) {
    if (t.node.isTextblock || !or(n.doc, t.from))
      return !1;
    i = t.from;
  } else if (i = lo(n.doc, t.from, -1), i == null)
    return !1;
  if (e) {
    let o = n.tr.join(i);
    r && o.setSelection(wt.create(o.doc, i - n.doc.resolve(i).nodeBefore.nodeSize)), e(o.scrollIntoView());
  }
  return !0;
}, Vf = (n, e) => {
  let t = n.selection, r;
  if (t instanceof wt) {
    if (t.node.isTextblock || !or(n.doc, t.to))
      return !1;
    r = t.to;
  } else if (r = lo(n.doc, t.to, 1), r == null)
    return !1;
  return e && e(n.tr.join(r).scrollIntoView()), !0;
}, Yf = (n, e) => {
  let { $from: t, $to: r } = n.selection, i = t.blockRange(r), o = i && Or(i);
  return o == null ? !1 : (e && e(n.tr.lift(i, o).scrollIntoView()), !0);
}, Ql = (n, e) => {
  let { $head: t, $anchor: r } = n.selection;
  return !t.parent.type.spec.code || !t.sameParent(r) ? !1 : (e && e(n.tr.insertText(`
`).scrollIntoView()), !0);
};
function fs(n) {
  for (let e = 0; e < n.edgeCount; e++) {
    let { type: t } = n.edge(e);
    if (t.isTextblock && !t.hasRequiredAttrs())
      return t;
  }
  return null;
}
const Jf = (n, e) => {
  let { $head: t, $anchor: r } = n.selection;
  if (!t.parent.type.spec.code || !t.sameParent(r))
    return !1;
  let i = t.node(-1), o = t.indexAfter(-1), s = fs(i.contentMatchAt(o));
  if (!s || !i.canReplaceWith(o, o, s))
    return !1;
  if (e) {
    let c = t.after(), l = n.tr.replaceWith(c, c, s.createAndFill());
    l.setSelection(Mt.near(l.doc.resolve(c), 1)), e(l.scrollIntoView());
  }
  return !0;
}, Zl = (n, e) => {
  let t = n.selection, { $from: r, $to: i } = t;
  if (t instanceof Cn || r.parent.inlineContent || i.parent.inlineContent)
    return !1;
  let o = fs(i.parent.contentMatchAt(i.indexAfter()));
  if (!o || !o.isTextblock)
    return !1;
  if (e) {
    let s = (!r.parentOffset && i.index() < i.parent.childCount ? r : i).pos, c = n.tr.insert(s, o.createAndFill());
    c.setSelection(cn.create(c.doc, s + 1)), e(c.scrollIntoView());
  }
  return !0;
}, ea = (n, e) => {
  let { $cursor: t } = n.selection;
  if (!t || t.parent.content.size)
    return !1;
  if (t.depth > 1 && t.after() != t.end(-1)) {
    let o = t.before();
    if ($n(n.doc, o))
      return e && e(n.tr.split(o).scrollIntoView()), !0;
  }
  let r = t.blockRange(), i = r && Or(r);
  return i == null ? !1 : (e && e(n.tr.lift(r, i).scrollIntoView()), !0);
};
function Uf(n) {
  return (e, t) => {
    if (e.selection instanceof wt && e.selection.node.isBlock) {
      let { $from: h } = e.selection;
      return !h.parentOffset || !$n(e.doc, h.pos) ? !1 : (t && t(e.tr.split(h.pos).scrollIntoView()), !0);
    }
    if (!e.selection.$from.depth)
      return !1;
    let r = e.tr;
    !e.selection.empty && (e.selection instanceof cn || e.selection instanceof Cn) && r.deleteSelection();
    let { $from: i } = r.selection, o = r.steps.length, s = [], c, l, u = !1, a = !1;
    for (let h = i.depth; ; h--)
      if (i.node(h).isBlock) {
        u = i.end(h) == i.pos + (i.depth - h), a = i.start(h) == i.pos - (i.depth - h), l = fs(i.node(h - 1).contentMatchAt(i.indexAfter(h - 1))), s.unshift(u && l ? { type: l } : null), c = h;
        break;
      } else {
        if (h == 1)
          return !1;
        s.unshift(null);
      }
    let d = i.pos, f = $n(r.doc, d, s.length, s);
    if (f || (s[0] = l ? { type: l } : null, f = $n(r.doc, d, s.length, s)), !f)
      return !1;
    if (r.split(d, s.length, s), !u && a && i.node(c).type != l) {
      let h = r.mapping.slice(o), m = h.map(i.before(c)), y = r.doc.resolve(m);
      l && i.node(c - 1).canReplaceWith(y.index(), y.index() + 1, l) && r.setNodeMarkup(h.map(i.before(c)), l);
    }
    return t && t(r.scrollIntoView()), !0;
  };
}
const Gf = Uf(), Xf = (n, e) => {
  let { $from: t, to: r } = n.selection, i, o = t.sharedDepth(r);
  return o == 0 ? !1 : (i = t.before(o), e && e(n.tr.setSelection(wt.create(n.doc, i))), !0);
};
function Qf(n, e, t) {
  let r = e.nodeBefore, i = e.nodeAfter, o = e.index();
  return !r || !i || !r.type.compatibleContent(i.type) ? !1 : !r.content.size && e.parent.canReplace(o - 1, o) ? (t && t(n.tr.delete(e.pos - r.nodeSize, e.pos).scrollIntoView()), !0) : !e.parent.canReplace(o, o + 1) || !(i.isTextblock || or(n.doc, e.pos)) ? !1 : (t && t(n.tr.join(e.pos).scrollIntoView()), !0);
}
function ta(n, e, t, r) {
  let i = e.nodeBefore, o = e.nodeAfter, s, c, l = i.type.spec.isolating || o.type.spec.isolating;
  if (!l && Qf(n, e, t))
    return !0;
  let u = !l && e.parent.canReplace(e.index(), e.index() + 1);
  if (u && (s = (c = i.contentMatchAt(i.childCount)).findWrapping(o.type)) && c.matchType(s[0] || o.type).validEnd) {
    if (t) {
      let h = e.pos + o.nodeSize, m = te.empty;
      for (let b = s.length - 1; b >= 0; b--)
        m = te.from(s[b].create(null, m));
      m = te.from(i.copy(m));
      let y = n.tr.step(new Ht(e.pos - 1, h, e.pos, h, new be(m, 1, 0), s.length, !0)), v = y.doc.resolve(h + 2 * s.length);
      v.nodeAfter && v.nodeAfter.type == i.type && or(y.doc, v.pos) && y.join(v.pos), t(y.scrollIntoView());
    }
    return !0;
  }
  let a = o.type.spec.isolating || r > 0 && l ? null : Mt.findFrom(e, 1), d = a && a.$from.blockRange(a.$to), f = d && Or(d);
  if (f != null && f >= e.depth)
    return t && t(n.tr.lift(d, f).scrollIntoView()), !0;
  if (u && Ar(o, "start", !0) && Ar(i, "end")) {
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
        let x = n.tr.step(new Ht(e.pos - m.length, e.pos + o.nodeSize, e.pos + v, e.pos + o.nodeSize - v, new be(b, m.length, 0), 0, !0));
        t(x.scrollIntoView());
      }
      return !0;
    }
  }
  return !1;
}
function na(n) {
  return function(e, t) {
    let r = e.selection, i = n < 0 ? r.$from : r.$to, o = i.depth;
    for (; i.node(o).isInline; ) {
      if (!o)
        return !1;
      o--;
    }
    return i.node(o).isTextblock ? (t && t(e.tr.setSelection(cn.create(e.doc, n < 0 ? i.start(o) : i.end(o)))), !0) : !1;
  };
}
const Zf = na(-1), eh = na(1);
function th(n, e = null) {
  return function(t, r) {
    let { $from: i, $to: o } = t.selection, s = i.blockRange(o), c = s && zl(s, n, e);
    return c ? (r && r(t.tr.wrap(s, c).scrollIntoView()), !0) : !1;
  };
}
function nc(n, e = null) {
  return function(t, r) {
    let i = !1;
    for (let o = 0; o < t.selection.ranges.length && !i; o++) {
      let { $from: { pos: s }, $to: { pos: c } } = t.selection.ranges[o];
      t.doc.nodesBetween(s, c, (l, u) => {
        if (i)
          return !1;
        if (!(!l.isTextblock || l.hasMarkup(n, e)))
          if (l.type == n)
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
        let { $from: { pos: c }, $to: { pos: l } } = t.selection.ranges[s];
        o.setBlockType(c, l, n, e);
      }
      r(o.scrollIntoView());
    }
    return !0;
  };
}
function hs(...n) {
  return function(e, t, r) {
    for (let i = 0; i < n.length; i++)
      if (n[i](e, t, r))
        return !0;
    return !1;
  };
}
hs(Wl, Vl, Jl);
hs(Wl, Gl, Xl);
hs(Ql, Zl, ea, Gf);
typeof navigator < "u" ? /Mac|iP(hone|[oa]d)/.test(navigator.platform) : typeof os < "u" && os.platform && os.platform() == "darwin";
function nh(n, e = null) {
  return function(t, r) {
    let { $from: i, $to: o } = t.selection, s = i.blockRange(o);
    if (!s)
      return !1;
    let c = r ? t.tr : null;
    return rh(c, s, n, e) ? (r && r(c.scrollIntoView()), !0) : !1;
  };
}
function rh(n, e, t, r = null) {
  let i = !1, o = e, s = e.$from.doc;
  if (e.depth >= 2 && e.$from.node(e.depth - 1).type.compatibleContent(t) && e.startIndex == 0) {
    if (e.$from.index(e.depth - 1) == 0)
      return !1;
    let l = s.resolve(e.start - 2);
    o = new Vi(l, l, e.depth), e.endIndex < e.parent.childCount && (e = new Vi(e.$from, s.resolve(e.$to.end(e.depth)), e.depth)), i = !0;
  }
  let c = zl(o, t, r, e);
  return c ? (n && ih(n, e, c, i, t), !0) : !1;
}
function ih(n, e, t, r, i) {
  let o = te.empty;
  for (let a = t.length - 1; a >= 0; a--)
    o = te.from(t[a].type.create(t[a].attrs, o));
  n.step(new Ht(e.start - (r ? 2 : 0), e.end, e.start, e.end, new be(o, 0, 0), t.length, !0));
  let s = 0;
  for (let a = 0; a < t.length; a++)
    t[a].type == i && (s = a + 1);
  let c = t.length - s, l = e.start + t.length - (r ? 2 : 0), u = e.parent;
  for (let a = e.startIndex, d = e.endIndex, f = !0; a < d; a++, f = !1)
    !f && $n(n.doc, l, c) && (n.split(l, c), l += 2 * c), l += u.child(a).nodeSize;
  return n;
}
function oh(n) {
  return function(e, t) {
    let { $from: r, $to: i } = e.selection, o = r.blockRange(i, (s) => s.childCount > 0 && s.firstChild.type == n);
    return o ? t ? r.node(o.depth - 1).type == n ? sh(e, t, n, o) : ch(e, t, o) : !0 : !1;
  };
}
function sh(n, e, t, r) {
  let i = n.tr, o = r.end, s = r.$to.end(r.depth);
  o < s && (i.step(new Ht(o - 1, s, o, s, new be(te.from(t.create(null, r.parent.copy())), 1, 0), 1, !0)), r = new Vi(i.doc.resolve(r.$from.pos), i.doc.resolve(s), r.depth));
  const c = Or(r);
  if (c == null)
    return !1;
  i.lift(r, c);
  let l = i.doc.resolve(i.mapping.map(o, -1) - 1);
  return or(i.doc, l.pos) && l.nodeBefore.type == l.nodeAfter.type && i.join(l.pos), e(i.scrollIntoView()), !0;
}
function ch(n, e, t) {
  let r = n.tr, i = t.parent;
  for (let h = t.end, m = t.endIndex - 1, y = t.startIndex; m > y; m--)
    h -= i.child(m).nodeSize, r.delete(h - 1, h + 1);
  let o = r.doc.resolve(t.start), s = o.nodeAfter;
  if (r.mapping.map(t.end) != t.start + o.nodeAfter.nodeSize)
    return !1;
  let c = t.startIndex == 0, l = t.endIndex == i.childCount, u = o.node(-1), a = o.index(-1);
  if (!u.canReplace(a + (c ? 0 : 1), a + 1, s.content.append(l ? te.empty : te.from(i))))
    return !1;
  let d = o.pos, f = d + s.nodeSize;
  return r.step(new Ht(d - (c ? 1 : 0), f + (l ? 1 : 0), d + 1, f - 1, new be((c ? te.empty : te.from(i.copy(te.empty))).append(l ? te.empty : te.from(i.copy(te.empty))), c ? 0 : 1, l ? 0 : 1), c ? 0 : 1)), e(r.scrollIntoView()), !0;
}
function lh(n) {
  return function(e, t) {
    let { $from: r, $to: i } = e.selection, o = r.blockRange(i, (u) => u.childCount > 0 && u.firstChild.type == n);
    if (!o)
      return !1;
    let s = o.startIndex;
    if (s == 0)
      return !1;
    let c = o.parent, l = c.child(s - 1);
    if (l.type != n)
      return !1;
    if (t) {
      let u = l.lastChild && l.lastChild.type == c.type, a = te.from(u ? n.create() : null), d = new be(te.from(n.create(null, te.from(c.type.create(null, a)))), u ? 3 : 1, 0), f = o.start, h = o.end;
      t(e.tr.step(new Ht(f - (u ? 3 : 1), h, f, h, d, 1, !0)).scrollIntoView());
    }
    return !0;
  };
}
function ra(n) {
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
var ah = class ia {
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
    return Object.fromEntries(Object.entries(e).map(([c, l]) => [c, (...a) => {
      const d = l(...a)(s);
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
    const { rawCommands: r, editor: i, state: o } = this, { view: s } = i, c = [], l = !!e, u = e || o.tr, a = () => (!l && t && !u.getMeta("preventDispatch") && !this.hasCustomState && s.dispatch(u), c.every((f) => f === !0)), d = {
      ...Object.fromEntries(Object.entries(r).map(([f, h]) => [f, (...y) => {
        const v = this.buildProps(u, t), b = h(...y)(v);
        return c.push(b), d;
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
      ...Object.fromEntries(Object.entries(t).map(([c, l]) => [c, (...u) => l(...u)({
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
    const e = ia.createFakeChain();
    return new Proxy({ chain: () => e }, { get: (t, r) => {
      if (r !== "then")
        return r === "chain" ? t.chain : () => !1;
    } });
  }
  buildProps(e, t = !0) {
    const { rawCommands: r, editor: i, state: o } = this, { view: s } = i, c = {
      tr: e,
      editor: i,
      view: s,
      state: ra({
        state: o,
        transaction: e
      }),
      dispatch: t ? () => {
      } : void 0,
      chain: () => this.createChain(e, t),
      can: () => this.createCan(e),
      get commands() {
        return Object.fromEntries(Object.entries(r).map(([l, u]) => [l, (...a) => u(...a)(c)]));
      }
    };
    return c;
  }
};
const uh = () => ({ editor: n, view: e }) => (requestAnimationFrame(() => {
  if (!n.isDestroyed) {
    var t;
    e.dom.blur(), (t = window) === null || t === void 0 || (t = t.getSelection()) === null || t === void 0 || t.removeAllRanges();
  }
}), !0), dh = (n = !0) => ({ commands: e }) => e.setContent("", { emitUpdate: n }), fh = () => ({ state: n, tr: e, dispatch: t }) => {
  const { selection: r } = e, { ranges: i } = r;
  return t && i.forEach(({ $from: o, $to: s }) => {
    n.doc.nodesBetween(o.pos, s.pos, (c, l) => {
      if (c.type.isText) return;
      const { doc: u, mapping: a } = e, d = u.resolve(a.map(l)), f = u.resolve(a.map(l + c.nodeSize)), h = d.blockRange(f);
      if (!h) return;
      const m = Or(h);
      if (c.type.isTextblock) {
        const { defaultType: y } = d.parent.contentMatchAt(d.index());
        e.setNodeMarkup(h.start, y);
      }
      (m || m === 0) && e.lift(h, m);
    });
  }), !0;
}, hh = (n) => (e) => n(e), ph = () => ({ state: n, dispatch: e }) => Zl(n, e), mh = (n, e) => ({ editor: t, tr: r }) => {
  const { state: i } = t, o = i.doc.slice(n.from, n.to);
  r.deleteRange(n.from, n.to);
  const s = r.mapping.map(e);
  return r.insert(s, o.content), r.setSelection(new bn(r.doc.resolve(Math.max(s - 1, 0)))), !0;
}, gh = () => ({ tr: n, dispatch: e }) => {
  const { selection: t } = n, r = t.$anchor.node();
  if (r.content.size > 0) return !1;
  const i = n.selection.$anchor;
  for (let o = i.depth; o > 0; o -= 1) if (i.node(o).type === r.type) {
    if (e) {
      const s = i.before(o), c = i.after(o);
      n.delete(s, c).scrollIntoView();
    }
    return !0;
  }
  return !1;
};
function Gt(n, e) {
  if (typeof n == "string") {
    if (!e.nodes[n]) throw Error(`There is no node type named '${n}'. Maybe you forgot to add the extension?`);
    return e.nodes[n];
  }
  return n;
}
const yh = (n) => ({ tr: e, state: t, dispatch: r }) => {
  const i = Gt(n, t.schema), o = e.selection.$anchor;
  for (let s = o.depth; s > 0; s -= 1) if (o.node(s).type === i) {
    if (r) {
      const c = o.before(s), l = o.after(s);
      e.delete(c, l).scrollIntoView();
    }
    return !0;
  }
  return !1;
}, bh = (n) => ({ tr: e, dispatch: t }) => {
  const { from: r, to: i } = n;
  return t && e.delete(r, i), !0;
}, vh = (n) => n.content ? /^text(\*|\+)/.test(n.content) : !1, rc = (n, e, t) => {
  if (!n.parent.isInline || t === "left" && n.pos > n.start() || t === "right" && n.pos < n.end()) return n.pos;
  const r = e.nodes[n.parent.type.name].spec;
  return vh(r) ? t === "left" ? n.start() - 1 : n.end() + 1 : n.pos;
}, xh = (n, e, t) => ({
  from: rc(n, t, "left"),
  to: rc(e, t, "right")
}), wh = () => ({ state: n, dispatch: e }) => {
  if (n.selection.empty) return !1;
  if (e) {
    const t = n.tr, { ranges: r } = n.selection, i = t.steps.length;
    r.forEach((o) => {
      const s = t.mapping.slice(i), c = t.doc.resolve(s.map(o.$from.pos)), l = t.doc.resolve(s.map(o.$to.pos)), { from: u, to: a } = xh(c, l, n.schema);
      t.deleteRange(u, a);
    }), t.selection.empty || t.setSelection(bn.near(t.doc.resolve(t.selection.from))), t.scrollIntoView(), e(t);
  }
  return !0;
}, kh = () => ({ commands: n }) => n.keyboardShortcut("Enter"), Sh = () => ({ state: n, dispatch: e }) => Jf(n, e);
function Ch(n) {
  return Object.prototype.toString.call(n) === "[object RegExp]";
}
function Gi(n, e, t = { strict: !0 }) {
  const r = Object.keys(e);
  return r.length ? r.every((i) => t.strict ? e[i] === n[i] : Ch(e[i]) ? e[i].test(n[i]) : e[i] === n[i]) : !0;
}
function oa(n, e, t = {}) {
  return n.find((r) => r.type === e && Gi(Object.fromEntries(Object.keys(t).map((i) => [i, r.attrs[i]])), t));
}
function ic(n, e, t = {}) {
  return !!oa(n, e, t);
}
function sa(n, e, t) {
  if (!n || !e) return;
  let r = n.parent.childAfter(n.parentOffset);
  if ((!r.node || !r.node.marks.some((l) => l.type === e)) && (r = n.parent.childBefore(n.parentOffset)), !r.node || !r.node.marks.some((l) => l.type === e)) return;
  if (!t) {
    const l = r.node.marks.find((u) => u.type === e);
    l && (t = l.attrs);
  }
  if (!oa([...r.node.marks], e, t)) return;
  let i = r.index, o = n.start() + r.offset, s = i + 1, c = o + r.node.nodeSize;
  for (; i > 0 && ic([...n.parent.child(i - 1).marks], e, t); )
    i -= 1, o -= n.parent.child(i).nodeSize;
  for (; s < n.parent.childCount && ic([...n.parent.child(s).marks], e, t); )
    c += n.parent.child(s).nodeSize, s += 1;
  return {
    from: o,
    to: c
  };
}
function Vn(n, e) {
  if (typeof n == "string") {
    if (!e.marks[n]) throw Error(`There is no mark type named '${n}'. Maybe you forgot to add the extension?`);
    return e.marks[n];
  }
  return n;
}
const Nh = (n, e) => ({ tr: t, state: r, dispatch: i }) => {
  const o = Vn(n, r.schema), { doc: s, selection: c } = t, { $from: l, from: u, to: a } = c;
  if (i) {
    const d = sa(l, o, e);
    if (d && d.from <= u && d.to >= a) {
      const f = bn.create(s, d.from, d.to);
      t.setSelection(f);
    }
  }
  return !0;
}, Th = (n) => (e) => {
  const t = typeof n == "function" ? n(e) : n;
  for (let r = 0; r < t.length; r += 1) if (t[r](e)) return !0;
  return !1;
};
function ca(n) {
  return n instanceof bn;
}
function Zn(n = 0, e = 0, t = 0) {
  return Math.min(Math.max(n, e), t);
}
function Eh(n, e = null) {
  if (!e) return null;
  const t = xr.atStart(n), r = xr.atEnd(n);
  if (e === "start" || e === !0) return t;
  if (e === "end") return r;
  const i = t.from, o = r.to;
  return e === "all" ? bn.create(n, Zn(0, i, o), Zn(n.content.size, i, o)) : bn.create(n, Zn(e, i, o), Zn(e, i, o));
}
function oc() {
  return ["Android"].includes(navigator.platform) || /android/i.test(navigator.userAgent);
}
function Xi() {
  return [
    "iPad Simulator",
    "iPhone Simulator",
    "iPod Simulator",
    "iPad",
    "iPhone",
    "iPod"
  ].includes(navigator.platform) || navigator.userAgent.includes("Mac") && "ontouchend" in document;
}
function Mh() {
  return typeof navigator < "u" ? /^((?!chrome|android).)*safari/i.test(navigator.userAgent) : !1;
}
const Ah = (n = null, e = {}) => ({ editor: t, view: r, tr: i, dispatch: o }) => {
  e = {
    scrollIntoView: !0,
    ...e
  };
  const s = () => {
    (Xi() || oc()) && r.dom.focus(), Mh() && !Xi() && !oc() && r.dom.focus({ preventScroll: !0 }), requestAnimationFrame(() => {
      t.isDestroyed || (r.focus(), e != null && e.scrollIntoView && t.commands.scrollIntoView());
    });
  };
  try {
    if (r.hasFocus() && n === null || n === !1) return !0;
  } catch {
    return !1;
  }
  if (o && n === null && !ca(t.state.selection))
    return s(), !0;
  const c = Eh(i.doc, n) || t.state.selection, l = t.state.selection.eq(c);
  return o && (l || i.setSelection(c), l && i.storedMarks && i.setStoredMarks(i.storedMarks), s()), !0;
}, Ih = (n, e) => (t) => n.every((r, i) => e(r, {
  ...t,
  index: i
})), Rh = (n, e) => ({ tr: t, commands: r }) => r.insertContentAt({
  from: t.selection.from,
  to: t.selection.to
}, n, e), la = (n) => {
  const e = n.childNodes;
  for (let t = e.length - 1; t >= 0; t -= 1) {
    const r = e[t];
    r.nodeType === 3 && r.nodeValue && /^(\n\s\s|\n)$/.test(r.nodeValue) ? n.removeChild(r) : r.nodeType === 1 && la(r);
  }
  return n;
};
function Ii(n) {
  if (typeof window > "u") throw new Error("[tiptap error]: there is no window object available, so this function cannot be used");
  const e = `<body>${n}</body>`, t = new window.DOMParser().parseFromString(e, "text/html").body;
  return la(t);
}
function aa(n) {
  return typeof (n == null ? void 0 : n.nodesBetween) == "function";
}
function Ir(n, e, t) {
  if (aa(n)) return n;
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
    return console.warn("[tiptap warn]: Invalid content.", "Passed value:", n, "Error:", o), Ir("", e, t);
  }
  if (i) {
    if (t.errorOnInvalidContent) {
      let s = !1, c = "";
      const l = new ff({
        topNode: e.spec.topNode,
        marks: e.spec.marks,
        nodes: e.spec.nodes.append({ __tiptap__private__unknown__catch__all__node: {
          content: "inline*",
          group: "block",
          parseDOM: [{
            tag: "*",
            getAttrs: (u) => (s = !0, c = typeof u == "string" ? u : u.outerHTML, null)
          }]
        } })
      });
      if (t.slice ? Sr.fromSchema(l).parseSlice(Ii(n), t.parseOptions) : Sr.fromSchema(l).parse(Ii(n), t.parseOptions), t.errorOnInvalidContent && s) throw new Error("[tiptap error]: Invalid HTML content", { cause: /* @__PURE__ */ new Error(`Invalid element found: ${c}`) });
    }
    const o = Sr.fromSchema(e);
    return t.slice ? o.parseSlice(Ii(n), t.parseOptions).content : o.parse(Ii(n), t.parseOptions);
  }
  return Ir("", e, t);
}
function ua(n) {
  return !("type" in n);
}
function da(n, e, t) {
  const r = n.steps.length - 1;
  if (r < e) return;
  const i = n.steps[r];
  if (!(i instanceof Lt || i instanceof Ht)) return;
  const o = n.mapping.maps[r];
  let s = 0;
  o.forEach((c, l, u, a) => {
    s === 0 && (s = a);
  }), n.setSelection(xr.near(n.doc.resolve(s), t));
}
const Dh = (n, e, t) => ({ tr: r, dispatch: i, editor: o }) => {
  if (i) {
    t = {
      parseOptions: o.options.parseOptions,
      updateSelection: !0,
      applyInputRules: !1,
      applyPasteRules: !1,
      ...t
    };
    let c;
    const l = (v) => {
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
      Ir(e, o.schema, {
        parseOptions: u,
        errorOnInvalidContent: !0
      });
    } catch (v) {
      l(v);
    }
    try {
      var s;
      c = Ir(e, o.schema, {
        parseOptions: u,
        errorOnInvalidContent: (s = t.errorOnInvalidContent) !== null && s !== void 0 ? s : o.options.enableContentCheck
      });
    } catch (v) {
      return l(v), !1;
    }
    let { from: a, to: d } = typeof n == "number" ? {
      from: n,
      to: n
    } : {
      from: n.from,
      to: n.to
    }, f = !0, h = !0;
    const m = ua(c) ? c.content : [c];
    if (m.forEach((v) => {
      v.check(), f = f ? v.isText && v.marks.length === 0 : !1, h = h ? v.isBlock : !1;
    }), a === d && h) {
      const { parent: v } = r.doc.resolve(a);
      v.isTextblock && !v.type.spec.code && !v.childCount && (a -= 1, d += 1);
    }
    let y;
    if (f)
      Array.isArray(e) ? y = e.map((v) => v.text || "").join("") : aa(e) ? y = m.map((v) => {
        var b;
        return (b = v.text) !== null && b !== void 0 ? b : "";
      }).join("") : typeof e == "object" && e && e.text ? y = e.text : y = e, r.insertText(y, a, d);
    else {
      y = te.from(m);
      const v = r.doc.resolve(a), b = v.node(), x = v.parentOffset === 0, C = b.isText || b.isTextblock, k = b.content.size > 0;
      x && C && k && h && (a = Math.max(0, a - 1)), r.replaceWith(a, d, m);
    }
    t.updateSelection && da(r, r.steps.length - 1, -1), t.applyInputRules && r.setMeta("applyInputRules", {
      from: a,
      text: y
    }), t.applyPasteRules && r.setMeta("applyPasteRules", {
      from: a,
      text: y
    });
  }
  return !0;
};
function fa(n) {
  for (let e = 0; e < n.edgeCount; e += 1) {
    const { type: t } = n.edge(e);
    if (t.isTextblock && !t.hasRequiredAttrs()) return t;
  }
  return null;
}
const $h = (n = {}) => ({ tr: e, dispatch: t, editor: r }) => {
  const { pos: i, attrs: o, content: s, updateSelection: c = !0 } = n;
  let l;
  typeof i == "number" ? l = e.doc.resolve(i) : i ? l = i : l = e.selection.$from;
  const u = fa(l.parent.contentMatchAt(l.index()));
  if (!u) return !1;
  const a = Object.keys(u.spec.attrs || {}), d = o ? Object.fromEntries(Object.entries(o).filter(([h]) => a.includes(h))) : {};
  let f;
  if (s) {
    const h = Ir(s, r.schema);
    f = u.createAndFill(d, h);
  } else f = u.createAndFill(d);
  return f ? (t && (e.insert(l.pos, f), c && da(e, e.steps.length - 1, -1)), !0) : !1;
}, Lh = () => ({ state: n, dispatch: e }) => qf(n, e), Ph = () => ({ state: n, dispatch: e }) => Vf(n, e), zh = () => ({ state: n, dispatch: e }) => Vl(n, e), Oh = () => ({ state: n, dispatch: e }) => Gl(n, e), Fh = () => ({ state: n, dispatch: e, tr: t }) => {
  try {
    const r = lo(n.doc, n.selection.$from.pos, -1);
    return r == null ? !1 : (t.join(r, 2), e && e(t), !0);
  } catch {
    return !1;
  }
}, Bh = () => ({ state: n, dispatch: e, tr: t }) => {
  try {
    const r = lo(n.doc, n.selection.$from.pos, 1);
    return r == null ? !1 : (t.join(r, 2), e && e(t), !0);
  } catch {
    return !1;
  }
}, Hh = () => ({ state: n, dispatch: e }) => jf(n, e), Kh = () => ({ state: n, dispatch: e }) => Wf(n, e);
function ha() {
  return typeof navigator < "u" ? /Mac/.test(navigator.platform) : !1;
}
function _h(n) {
  const e = n.split(/-(?!$)/);
  let t = e[e.length - 1];
  t === "Space" && (t = " ");
  let r, i, o, s;
  for (let c = 0; c < e.length - 1; c += 1) {
    const l = e[c];
    if (/^(cmd|meta|m)$/i.test(l)) s = !0;
    else if (/^a(lt)?$/i.test(l)) r = !0;
    else if (/^(c|ctrl|control)$/i.test(l)) i = !0;
    else if (/^s(hift)?$/i.test(l)) o = !0;
    else if (/^mod$/i.test(l))
      Xi() || ha() ? s = !0 : i = !0;
    else throw new Error(`Unrecognized modifier name: ${l}`);
  }
  return r && (t = `Alt-${t}`), i && (t = `Ctrl-${t}`), s && (t = `Meta-${t}`), o && (t = `Shift-${t}`), t;
}
const jh = (n) => ({ editor: e, view: t, tr: r, dispatch: i }) => {
  const o = _h(n).split(/-(?!$)/), s = o.find((u) => ![
    "Alt",
    "Ctrl",
    "Meta",
    "Shift"
  ].includes(u)), c = new KeyboardEvent("keydown", {
    key: s === "Space" ? " " : s,
    altKey: o.includes("Alt"),
    ctrlKey: o.includes("Ctrl"),
    metaKey: o.includes("Meta"),
    shiftKey: o.includes("Shift"),
    bubbles: !0,
    cancelable: !0
  }), l = e.captureTransaction(() => {
    t.someProp("handleKeyDown", (u) => u(t, c));
  });
  return l == null || l.steps.forEach((u) => {
    const a = u.map(r.mapping);
    a && i && r.maybeStep(a);
  }), !0;
};
function ps(n, e, t = {}) {
  const { from: r, to: i, empty: o } = n.selection, s = e ? Gt(e, n.schema) : null, c = [];
  n.doc.nodesBetween(r, i, (a, d) => {
    if (a.isText) return;
    const f = Math.max(r, d), h = Math.min(i, d + a.nodeSize);
    c.push({
      node: a,
      from: f,
      to: h
    });
  });
  const l = i - r, u = c.filter((a) => s ? s.name === a.node.type.name : !0).filter((a) => Gi(a.node.attrs, t, { strict: !1 }));
  return o ? !!u.length : u.reduce((a, d) => a + d.to - d.from, 0) >= l;
}
const Wh = (n, e = {}) => ({ state: t, dispatch: r }) => ps(t, Gt(n, t.schema), e) ? Yf(t, r) : !1, qh = () => ({ state: n, dispatch: e }) => ea(n, e), Vh = (n) => ({ state: e, dispatch: t }) => {
  const r = Gt(n, e.schema);
  return oh(r)(e, t);
}, Yh = () => ({ state: n, dispatch: e }) => Ql(n, e);
function pa(n, e) {
  return e.nodes[n] ? "node" : e.marks[n] ? "mark" : null;
}
function sc(n, e) {
  const t = typeof e == "string" ? [e] : e;
  return Object.keys(n).reduce((r, i) => (t.includes(i) || (r[i] = n[i]), r), {});
}
const Jh = (n, e) => ({ tr: t, state: r, dispatch: i }) => {
  let o = null, s = null;
  const c = pa(typeof n == "string" ? n : n.name, r.schema);
  if (!c) return !1;
  c === "node" && (o = Gt(n, r.schema)), c === "mark" && (s = Vn(n, r.schema));
  let l = !1;
  return t.selection.ranges.forEach((u) => {
    r.doc.nodesBetween(u.$from.pos, u.$to.pos, (a, d) => {
      o && o === a.type && (l = !0, i && t.setNodeMarkup(d, void 0, sc(a.attrs, e))), s && a.marks.length && a.marks.forEach((f) => {
        s === f.type && (l = !0, i && t.addMark(d, d + a.nodeSize, s.create(sc(f.attrs, e))));
      });
    });
  }), l;
}, Uh = () => ({ tr: n, dispatch: e }) => (e && n.scrollIntoView(), !0), Gh = () => ({ tr: n, dispatch: e }) => {
  if (e) {
    const t = new su(n.doc);
    n.setSelection(t);
  }
  return !0;
}, Xh = () => ({ state: n, dispatch: e }) => Jl(n, e), Qh = () => ({ state: n, dispatch: e }) => Xl(n, e), Zh = () => ({ state: n, dispatch: e }) => Xf(n, e), ep = () => ({ state: n, dispatch: e }) => eh(n, e), tp = () => ({ state: n, dispatch: e }) => Zf(n, e);
function np(n, e, t = {}, r = {}) {
  return Ir(n, e, {
    slice: !1,
    parseOptions: t,
    errorOnInvalidContent: r.errorOnInvalidContent
  });
}
const rp = (n, { errorOnInvalidContent: e, emitUpdate: t = !0, parseOptions: r = {} } = {}) => ({ editor: i, tr: o, dispatch: s, commands: c }) => {
  const { doc: l } = o;
  if (r.preserveWhitespace !== "full") {
    const u = np(n, i.schema, r, { errorOnInvalidContent: e ?? i.options.enableContentCheck });
    if (s) {
      const a = ua(u) ? u.content : [u];
      o.replaceWith(0, l.content.size, a).setMeta("preventUpdate", !t);
    }
    return !0;
  }
  return s && o.setMeta("preventUpdate", !t), c.insertContentAt({
    from: 0,
    to: l.content.size
  }, n, {
    parseOptions: r,
    errorOnInvalidContent: e ?? i.options.enableContentCheck
  });
};
function ip(n, e) {
  const t = Vn(e, n.schema), { from: r, to: i, empty: o } = n.selection, s = [];
  o ? (n.storedMarks && s.push(...n.storedMarks), s.push(...n.selection.$head.marks())) : n.doc.nodesBetween(r, i, (l) => {
    s.push(...l.marks);
  });
  const c = s.find((l) => l.type.name === t.name);
  return c ? { ...c.attrs } : {};
}
function op(n, e) {
  const t = new Hf(n);
  return e.forEach((r) => {
    r.steps.forEach((i) => {
      t.step(i);
    });
  }), t;
}
function sp(n, e) {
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
function ms(n) {
  return (e) => sp(e.$from, n);
}
function si(n, e, t) {
  return n.config[e] === void 0 && n.parent ? si(n.parent, e, t) : typeof n.config[e] == "function" ? n.config[e].bind({
    ...t,
    parent: n.parent ? si(n.parent, e, t) : null
  }) : n.config[e];
}
function cp(n) {
  return typeof n == "function";
}
function Bo(n, e = void 0, ...t) {
  return cp(n) ? e ? n.bind(e)(...t) : n(...t) : n;
}
function ma(n) {
  return {
    baseExtensions: n.filter((e) => e.type === "extension"),
    nodeExtensions: n.filter((e) => e.type === "node"),
    markExtensions: n.filter((e) => e.type === "mark")
  };
}
function lp(n, e, t) {
  const { from: r, to: i } = e, { blockSeparator: o = `

`, textSerializers: s = {} } = t || {};
  let c = "";
  return n.nodesBetween(r, i, (l, u, a, d) => {
    l.isBlock && u > r && (c += o);
    const f = s == null ? void 0 : s[l.type.name];
    if (f)
      return a && (c += f({
        node: l,
        pos: u,
        parent: a,
        index: d,
        range: e
      })), !1;
    if (l.isText) {
      var h;
      c += l == null || (h = l.text) === null || h === void 0 ? void 0 : h.slice(Math.max(r, u) - u, i - u);
    }
  }), c;
}
function ap(n) {
  return Object.fromEntries(Object.entries(n.nodes).filter(([, e]) => e.spec.toText).map(([e, t]) => [e, t.spec.toText]));
}
function up(n, e = JSON.stringify) {
  const t = {};
  return n.filter((r) => {
    const i = e(r);
    return Object.prototype.hasOwnProperty.call(t, i) ? !1 : t[i] = !0;
  });
}
function dp(n) {
  const e = up(n);
  return e.length === 1 ? e : e.filter((t, r) => !e.filter((i, o) => o !== r).some((i) => t.oldRange.from >= i.oldRange.from && t.oldRange.to <= i.oldRange.to && t.newRange.from >= i.newRange.from && t.newRange.to <= i.newRange.to));
}
function fp(n) {
  const { mapping: e, steps: t } = n, r = [];
  return e.maps.forEach((i, o) => {
    const s = [];
    if (i.ranges.length)
      i.forEach((c, l) => {
        s.push({
          from: c,
          to: l
        });
      });
    else {
      const { from: c, to: l } = t[o];
      if (c === void 0 || l === void 0) return;
      s.push({
        from: c,
        to: l
      });
    }
    s.forEach(({ from: c, to: l }) => {
      const u = e.slice(o).map(c, -1), a = e.slice(o).map(l), d = e.invert().map(u, -1), f = e.invert().map(a);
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
  }), dp(r);
}
function Pi(n, e, t) {
  return Object.fromEntries(Object.entries(t).filter(([r]) => {
    const i = n.find((o) => o.type === e && o.name === r);
    return i ? i.attribute.keepOnSplit : !1;
  }));
}
function hp(n, e, t = {}) {
  const { empty: r, ranges: i } = n.selection, o = e ? Vn(e, n.schema) : null;
  if (r) return !!(n.storedMarks || n.selection.$from.marks()).filter((a) => o ? o.name === a.type.name : !0).find((a) => Gi(a.attrs, t, { strict: !1 }));
  let s = 0;
  const c = [];
  if (i.forEach(({ $from: a, $to: d }) => {
    const f = a.pos, h = d.pos;
    n.doc.nodesBetween(f, h, (m, y) => {
      if (o && m.inlineContent && !m.type.allowsMarkType(o)) return !1;
      if (!m.isText && !m.marks.length) return;
      const v = Math.max(f, y), b = Math.min(h, y + m.nodeSize), x = b - v;
      s += x, c.push(...m.marks.map((C) => ({
        mark: C,
        from: v,
        to: b
      })));
    });
  }), s === 0) return !1;
  const l = c.filter((a) => o ? o.name === a.mark.type.name : !0).filter((a) => Gi(a.mark.attrs, t, { strict: !1 })).reduce((a, d) => a + d.to - d.from, 0), u = c.filter((a) => o ? a.mark.type !== o && a.mark.type.excludes(o) : !0).reduce((a, d) => a + d.to - d.from, 0);
  return (l > 0 ? l + u : l) >= s;
}
function Co(n, e) {
  const { nodeExtensions: t } = ma(e), r = t.find((o) => o.name === n);
  if (!r) return !1;
  const i = Bo(si(r, "group", {
    name: r.name,
    options: r.options,
    storage: r.storage
  }));
  return typeof i != "string" ? !1 : i.split(" ").includes("list");
}
function ga(n, { checkChildren: e = !0, ignoreWhitespace: t = !1 } = {}) {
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
      i !== !1 && (ga(o, {
        ignoreWhitespace: t,
        checkChildren: e
      }) || (i = !1));
    }), i;
  }
  return !1;
}
function pp(n, e, t) {
  const { selection: r } = e;
  let i = null;
  if (ca(r) && (i = r.$cursor), i) {
    var o;
    const c = (o = n.storedMarks) !== null && o !== void 0 ? o : i.marks();
    return i.parent.type.allowsMarkType(t) && (!!t.isInSet(c) || !c.some((l) => l.type.excludes(t)));
  }
  const { ranges: s } = r;
  return s.some(({ $from: c, $to: l }) => {
    let u = c.depth === 0 ? n.doc.inlineContent && n.doc.type.allowsMarkType(t) : !1;
    return n.doc.nodesBetween(c.pos, l.pos, (a, d, f) => {
      if (u) return !1;
      if (a.isInline) {
        const h = !f || f.type.allowsMarkType(t), m = !!t.isInSet(a.marks) || !a.marks.some((y) => y.type.excludes(t));
        u = h && m;
      }
      return !u;
    }), u;
  });
}
const mp = (n, e = {}) => ({ tr: t, state: r, dispatch: i }) => {
  const { selection: o } = t, { empty: s, ranges: c } = o, l = Vn(n, r.schema);
  if (i)
    if (s) {
      const u = ip(r, l);
      t.addStoredMark(l.create({
        ...u,
        ...e
      }));
    } else c.forEach((u) => {
      const a = u.$from.pos, d = u.$to.pos;
      r.doc.nodesBetween(a, d, (f, h) => {
        const m = Math.max(h, a), y = Math.min(h + f.nodeSize, d);
        f.marks.find((v) => v.type === l) ? f.marks.forEach((v) => {
          l === v.type && t.addMark(m, y, l.create({
            ...v.attrs,
            ...e
          }));
        }) : t.addMark(m, y, l.create(e));
      });
    });
  return pp(r, t, l);
}, gp = (n, e) => ({ tr: t }) => (t.setMeta(n, e), !0), yp = (n, e = {}) => ({ state: t, dispatch: r, chain: i }) => {
  const o = Gt(n, t.schema);
  let s;
  return t.selection.$anchor.sameParent(t.selection.$head) && (s = t.selection.$anchor.parent.attrs), o.isTextblock ? i().command(({ commands: c }) => nc(o, {
    ...s,
    ...e
  })(t) ? !0 : c.clearNodes()).command(({ state: c }) => nc(o, {
    ...s,
    ...e
  })(c, r)).run() : (console.warn('[tiptap warn]: Currently "setNode()" only supports text block nodes.'), !1);
}, bp = (n) => ({ tr: e, dispatch: t }) => {
  if (t) {
    const { doc: r } = e, i = Zn(n, 0, r.content.size), o = Nr.create(r, i);
    e.setSelection(o);
  }
  return !0;
}, vp = (n, e) => ({ tr: t, state: r, dispatch: i }) => {
  const { selection: o } = r;
  let s, c;
  return typeof e == "number" ? (s = e, c = e) : e && "from" in e && "to" in e ? (s = e.from, c = e.to) : (s = o.from, c = o.to), i && t.doc.nodesBetween(s, c, (l, u) => {
    l.isText || t.setNodeMarkup(u, void 0, {
      ...l.attrs,
      dir: n
    });
  }), !0;
}, xp = (n) => ({ tr: e, dispatch: t }) => {
  if (t) {
    const { doc: r } = e, { from: i, to: o } = typeof n == "number" ? {
      from: n,
      to: n
    } : n, s = bn.atStart(r).from, c = bn.atEnd(r).to, l = Zn(i, s, c), u = Zn(o, s, c), a = bn.create(r, l, u);
    e.setSelection(a);
  }
  return !0;
}, wp = (n) => ({ state: e, dispatch: t }) => {
  const r = Gt(n, e.schema);
  return lh(r)(e, t);
};
function cc(n, e) {
  const t = n.storedMarks || n.selection.$to.parentOffset && n.selection.$from.marks();
  if (t) {
    const r = t.filter((i) => e == null ? void 0 : e.includes(i.type.name));
    n.tr.ensureMarks(r);
  }
}
const kp = ({ keepMarks: n = !0 } = {}) => ({ tr: e, state: t, dispatch: r, editor: i }) => {
  const { selection: o, doc: s } = e, { $from: c, $to: l } = o, u = i.extensionManager.attributes, a = Pi(u, c.node().type.name, c.node().attrs);
  if (o instanceof Nr && o.node.isBlock)
    return !c.parentOffset || !$n(s, c.pos) ? !1 : (r && (n && cc(t, i.extensionManager.splittableMarks), e.split(c.pos).scrollIntoView()), !0);
  if (!c.parent.isBlock) return !1;
  const d = l.parentOffset === l.parent.content.size, f = c.depth === 0 ? void 0 : fa(c.node(-1).contentMatchAt(c.indexAfter(-1)));
  let h = d && f ? [{
    type: f,
    attrs: a
  }] : void 0, m = $n(e.doc, e.mapping.map(c.pos), 1, h);
  if (!h && !m && $n(e.doc, e.mapping.map(c.pos), 1, f ? [{ type: f }] : void 0) && (m = !0, h = f ? [{
    type: f,
    attrs: a
  }] : void 0), r) {
    if (m && (o instanceof bn && e.deleteSelection(), e.split(e.mapping.map(c.pos), 1, h), f && !d && !c.parentOffset && c.parent.type !== f)) {
      const y = e.mapping.map(c.before()), v = e.doc.resolve(y);
      c.node(-1).canReplaceWith(v.index(), v.index() + 1, f) && e.setNodeMarkup(e.mapping.map(c.before()), f);
    }
    n && cc(t, i.extensionManager.splittableMarks), e.scrollIntoView();
  }
  return m;
}, Sp = (n, e = {}) => ({ tr: t, state: r, dispatch: i, editor: o }) => {
  const s = Gt(n, r.schema), { $from: c, $to: l } = r.selection, u = r.selection.node;
  if (u && u.isBlock || c.depth < 2 || !c.sameParent(l)) return !1;
  const a = c.node(-1);
  if (a.type !== s) return !1;
  const d = o.extensionManager.attributes;
  if (c.parent.content.size === 0 && c.node(-1).childCount === c.indexAfter(-1)) {
    if (c.depth === 2 || c.node(-3).type !== s || c.index(-2) !== c.node(-2).childCount - 1) return !1;
    if (i) {
      var f;
      let b = te.empty;
      const x = c.index(-1) ? 1 : c.index(-2) ? 2 : 3;
      for (let F = c.depth - x; F >= c.depth - 3; F -= 1) b = te.from(c.node(F).copy(b));
      const C = c.indexAfter(-1) < c.node(-2).childCount ? 1 : c.indexAfter(-2) < c.node(-3).childCount ? 2 : 3, k = {
        ...Pi(d, c.node().type.name, c.node().attrs),
        ...e
      }, N = ((f = s.contentMatch.defaultType) === null || f === void 0 ? void 0 : f.createAndFill(k)) || void 0;
      b = b.append(te.from(s.createAndFill(null, N) || void 0));
      const T = c.before(c.depth - (x - 1));
      t.replace(T, c.after(-C), new be(b, 4 - x, 0));
      let O = -1;
      t.doc.nodesBetween(T, t.doc.content.size, (F, w) => {
        if (O > -1) return !1;
        F.isTextblock && F.content.size === 0 && (O = w + 1);
      }), O > -1 && t.setSelection(bn.near(t.doc.resolve(O))), t.scrollIntoView();
    }
    return !0;
  }
  const h = l.pos === c.end() ? a.contentMatchAt(0).defaultType : null, m = {
    ...Pi(d, a.type.name, a.attrs),
    ...e
  }, y = {
    ...Pi(d, c.node().type.name, c.node().attrs),
    ...e
  };
  t.delete(c.pos, l.pos);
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
  if (!$n(t.doc, c.pos, 2)) return !1;
  if (i) {
    const { selection: b, storedMarks: x } = r, { splittableMarks: C } = o.extensionManager, k = x || b.$to.parentOffset && b.$from.marks();
    if (t.split(c.pos, 2, v).scrollIntoView(), !k || !i) return !0;
    const N = k.filter((T) => C.includes(T.type.name));
    t.ensureMarks(N);
  }
  return !0;
};
function lc(n) {
  return !n || n === "1" ? null : n;
}
function ya(n, e) {
  return lc(n) === lc(e);
}
const No = (n, e) => {
  const t = ms((o) => o.type === e)(n.selection);
  if (!t) return !0;
  const r = n.doc.resolve(Math.max(0, t.pos - 1)).before(t.depth);
  if (r === void 0) return !0;
  const i = n.doc.nodeAt(r);
  return !(t.node.type === (i == null ? void 0 : i.type) && or(n.doc, t.pos)) || !ya(t.node.attrs.type, i == null ? void 0 : i.attrs.type) || n.join(t.pos), !0;
}, To = (n, e) => {
  const t = ms((o) => o.type === e)(n.selection);
  if (!t) return !0;
  const r = n.doc.resolve(t.start).after(t.depth);
  if (r === void 0) return !0;
  const i = n.doc.nodeAt(r);
  return !(t.node.type === (i == null ? void 0 : i.type) && or(n.doc, r)) || !ya(t.node.attrs.type, i == null ? void 0 : i.attrs.type) || n.join(r), !0;
};
function Cp(n) {
  const e = n.doc, t = e.firstChild;
  if (!t) return null;
  const r = e.resolve(1), i = e.resolve(t.nodeSize - 1);
  return bn.between(r, i);
}
const Np = (n, e, t, r = {}) => ({ editor: i, tr: o, state: s, dispatch: c, chain: l, commands: u, can: a }) => {
  const { extensions: d, splittableMarks: f } = i.extensionManager, h = Gt(n, s.schema), m = Gt(e, s.schema), { selection: y, storedMarks: v } = s, { $from: b, $to: x } = y, C = b.blockRange(x), k = v || y.$to.parentOffset && y.$from.marks();
  if (!C) return !1;
  const N = ms((V) => Co(V.type.name, d))(y), T = y.from === 0 && y.to === s.doc.content.size, O = s.doc.content.content, F = O.length === 1 ? O[0] : null, w = T && F && Co(F.type.name, d) ? {
    node: F,
    pos: 0
  } : null, R = N ?? w, L = !!N && C.depth >= 1 && C.depth - N.depth <= 1, P = !!w;
  if ((L || P) && R) {
    if (R.node.type === h)
      return T && P ? l().command(({ tr: V, dispatch: J }) => {
        const ae = Cp(V);
        return ae ? (V.setSelection(ae), J && J(V), !0) : !1;
      }).liftListItem(m).run() : u.liftListItem(m);
    if (Co(R.node.type.name, d) && h.validContent(R.node.content)) return l().command(() => (o.setNodeMarkup(R.pos, h), !0)).command(() => No(o, h)).command(() => To(o, h)).run();
  }
  return !t || !k || !c ? l().command(() => a().wrapInList(h, r) ? !0 : u.clearNodes()).wrapInList(h, r).command(() => No(o, h)).command(() => To(o, h)).run() : l().command(() => {
    const V = a().wrapInList(h, r), J = k.filter((ae) => f.includes(ae.type.name));
    return o.ensureMarks(J), V ? !0 : u.clearNodes();
  }).wrapInList(h, r).command(() => No(o, h)).command(() => To(o, h)).run();
}, Tp = (n, e = {}, t = {}) => ({ state: r, commands: i }) => {
  const { extendEmptyMarkRange: o = !1 } = t, s = Vn(n, r.schema);
  return hp(r, s, e) ? i.unsetMark(s, { extendEmptyMarkRange: o }) : i.setMark(s, e);
}, Ep = (n, e, t = {}) => ({ state: r, commands: i }) => {
  const o = Gt(n, r.schema), s = Gt(e, r.schema), c = ps(r, o, t);
  let l;
  return r.selection.$anchor.sameParent(r.selection.$head) && (l = r.selection.$anchor.parent.attrs), c ? i.setNode(s, l) : i.setNode(o, {
    ...l,
    ...t
  });
}, Mp = (n, e = {}) => ({ state: t, commands: r }) => {
  const i = Gt(n, t.schema);
  return ps(t, i, e) ? r.lift(i) : r.wrapIn(i, e);
}, Ap = () => ({ state: n, dispatch: e }) => {
  const t = n.plugins;
  for (let r = 0; r < t.length; r += 1) {
    const i = t[r];
    let o;
    if (i.spec.isInputRules && (o = i.getState(n))) {
      if (e) {
        const s = n.tr, c = o.transform;
        for (let l = c.steps.length - 1; l >= 0; l -= 1) s.step(c.steps[l].invert(c.docs[l]));
        if (o.text) {
          const l = s.doc.resolve(o.from).marks();
          s.replaceWith(o.from, o.to, n.schema.text(o.text, l));
        } else s.delete(o.from, o.to);
      }
      return !0;
    }
  }
  return !1;
}, Ip = (n = {}) => ({ tr: e, dispatch: t, editor: r }) => {
  const { ignoreClearable: i = !1 } = n, { selection: o } = e, { empty: s, ranges: c } = o;
  if (s) return !0;
  const { nonClearableMarks: l } = r.extensionManager;
  if (t) {
    const u = Object.values(r.schema.marks).filter((a) => i || !l.includes(a.name));
    c.forEach((a) => {
      for (const d of u) e.removeMark(a.$from.pos, a.$to.pos, d);
    });
  }
  return !0;
}, Rp = (n, e = {}) => ({ tr: t, state: r, dispatch: i }) => {
  const { extendEmptyMarkRange: o = !1 } = e, { selection: s } = t, c = Vn(n, r.schema), { $from: l, empty: u, ranges: a } = s;
  if (!i) return !0;
  if (u && o) {
    var d;
    let { from: f, to: h } = s;
    const m = sa(l, c, (d = l.marks().find((y) => y.type === c)) === null || d === void 0 ? void 0 : d.attrs);
    m && (f = m.from, h = m.to), t.removeMark(f, h, c);
  } else a.forEach((f) => {
    t.removeMark(f.$from.pos, f.$to.pos, c);
  });
  return t.removeStoredMark(c), !0;
}, Dp = (n) => ({ tr: e, state: t, dispatch: r }) => {
  const { selection: i } = t;
  let o, s;
  return typeof n == "number" ? (o = n, s = n) : n && "from" in n && "to" in n ? (o = n.from, s = n.to) : (o = i.from, s = i.to), r && e.doc.nodesBetween(o, s, (c, l) => {
    if (c.isText) return;
    const u = { ...c.attrs };
    delete u.dir, e.setNodeMarkup(l, void 0, u);
  }), !0;
}, $p = (n, e = {}) => ({ tr: t, state: r, dispatch: i }) => {
  let o = null, s = null;
  const c = pa(typeof n == "string" ? n : n.name, r.schema);
  if (!c) return !1;
  c === "node" && (o = Gt(n, r.schema)), c === "mark" && (s = Vn(n, r.schema));
  let l = !1;
  return t.selection.ranges.forEach((u) => {
    const a = u.$from.pos, d = u.$to.pos;
    let f, h, m, y;
    t.selection.empty ? r.doc.nodesBetween(a, d, (v, b) => {
      o && o === v.type && (l = !0, m = Math.max(b, a), y = Math.min(b + v.nodeSize, d), f = b, h = v);
    }) : r.doc.nodesBetween(a, d, (v, b) => {
      b < a && o && o === v.type && (l = !0, m = Math.max(b, a), y = Math.min(b + v.nodeSize, d), f = b, h = v), b >= a && b <= d && (o && o === v.type && (l = !0, i && t.setNodeMarkup(b, void 0, {
        ...v.attrs,
        ...e
      })), s && v.marks.length && v.marks.forEach((x) => {
        if (s === x.type && (l = !0, i)) {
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
  }), l;
}, Lp = new Nn("__tiptap_decorations__"), Pp = (n) => ({ tr: e, dispatch: t }) => (t && e.setMeta(Lp, {
  type: "force",
  name: n
}), !0), zp = (n, e = {}) => ({ state: t, dispatch: r }) => {
  const i = Gt(n, t.schema);
  return th(i, e)(t, r);
}, Op = (n, e = {}) => ({ state: t, dispatch: r }) => {
  const i = Gt(n, t.schema);
  return nh(i, e)(t, r);
};
var Fp = /* @__PURE__ */ Jd({
  blur: () => uh,
  clearContent: () => dh,
  clearNodes: () => fh,
  command: () => hh,
  createParagraphNear: () => ph,
  cut: () => mh,
  deleteCurrentNode: () => gh,
  deleteNode: () => yh,
  deleteRange: () => bh,
  deleteSelection: () => wh,
  enter: () => kh,
  exitCode: () => Sh,
  extendMarkRange: () => Nh,
  first: () => Th,
  focus: () => Ah,
  forEach: () => Ih,
  insertContent: () => Rh,
  insertContentAt: () => Dh,
  insertDefaultBlock: () => $h,
  joinBackward: () => zh,
  joinDown: () => Ph,
  joinForward: () => Oh,
  joinItemBackward: () => Fh,
  joinItemForward: () => Bh,
  joinTextblockBackward: () => Hh,
  joinTextblockForward: () => Kh,
  joinUp: () => Lh,
  keyboardShortcut: () => jh,
  lift: () => Wh,
  liftEmptyBlock: () => qh,
  liftListItem: () => Vh,
  newlineInCode: () => Yh,
  resetAttributes: () => Jh,
  scrollIntoView: () => Uh,
  selectAll: () => Gh,
  selectNodeBackward: () => Xh,
  selectNodeForward: () => Qh,
  selectParentNode: () => Zh,
  selectTextblockEnd: () => ep,
  selectTextblockStart: () => tp,
  setContent: () => rp,
  setMark: () => mp,
  setMeta: () => gp,
  setNode: () => yp,
  setNodeSelection: () => bp,
  setTextDirection: () => vp,
  setTextSelection: () => xp,
  sinkListItem: () => wp,
  splitBlock: () => kp,
  splitListItem: () => Sp,
  toggleList: () => Np,
  toggleMark: () => Tp,
  toggleNode: () => Ep,
  toggleWrap: () => Mp,
  undoInputRule: () => Ap,
  unsetAllMarks: () => Ip,
  unsetMark: () => Rp,
  unsetTextDirection: () => Dp,
  updateAttributes: () => $p,
  updateDecorations: () => Pp,
  wrapIn: () => zp,
  wrapInList: () => Op
});
typeof process < "u" && process.env.NODE_ENV;
function Bp(n) {
  return Object.prototype.toString.call(n).slice(8, -1);
}
function Ri(n) {
  return Bp(n) !== "Object" ? !1 : n.constructor === Object && Object.getPrototypeOf(n) === Object.prototype;
}
function ba(n, e) {
  const t = { ...n };
  return Ri(n) && Ri(e) && Object.keys(e).forEach((r) => {
    Ri(e[r]) && Ri(n[r]) ? t[r] = ba(n[r], e[r]) : t[r] = e[r];
  }), t;
}
var va = class {
  constructor(n = {}) {
    this.type = "extendable", this.parent = null, this.child = null, this.name = "", this.config = { name: this.name }, this.config = {
      ...this.config,
      ...n
    }, this.name = this.config.name;
  }
  get options() {
    return { ...Bo(si(this, "addOptions", { name: this.name })) };
  }
  get storage() {
    return { ...Bo(si(this, "addStorage", {
      name: this.name,
      options: this.options
    })) };
  }
  configure(n = {}) {
    const e = this.extend({
      ...this.config,
      addOptions: () => ba(this.options, n)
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
}, Hp = class xa extends va {
  constructor(...e) {
    super(...e), this.type = "mark";
  }
  /**
  * Create a new Mark instance
  * @param config - Mark configuration object or a function that returns a configuration object
  */
  static create(e = {}) {
    const t = typeof e == "function" ? e() : e;
    return new xa(t);
  }
  static handleExit({ editor: e, mark: t }) {
    const { tr: r } = e.state, i = e.state.selection.$from;
    if (i.pos === i.end()) {
      const o = i.marks();
      if (!o.find((c) => (c == null ? void 0 : c.type.name) === t.name)) return !1;
      const s = o.find((c) => (c == null ? void 0 : c.type.name) === t.name);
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
}, xn = class wa extends va {
  constructor(...e) {
    super(...e), this.type = "extension";
  }
  /**
  * Create a new Extension instance
  * @param config - Extension configuration object or a function that returns a configuration object
  */
  static create(e = {}) {
    const t = typeof e == "function" ? e() : e;
    return new wa(t);
  }
  configure(e) {
    return super.configure(e);
  }
  extend(e) {
    const t = typeof e == "function" ? e() : e;
    return super.extend(t);
  }
};
xn.create({
  name: "clipboardTextSerializer",
  addOptions() {
    return { blockSeparator: void 0 };
  },
  addProseMirrorPlugins() {
    return [new Pn({
      key: new Nn("clipboardTextSerializer"),
      props: { clipboardTextSerializer: () => {
        const { editor: n } = this, { state: e, schema: t } = n, { doc: r, selection: i } = e, o = ap(t), { blockSeparator: s } = this.options, c = {
          ...s !== void 0 ? { blockSeparator: s } : {},
          textSerializers: o
        };
        return [...i.ranges].sort((l, u) => l.$from.pos - u.$from.pos).map(({ $from: l, $to: u }) => lp(r, {
          from: l.pos,
          to: u.pos
        }, c)).join(s ?? `

`);
      } }
    })];
  }
});
xn.create({
  name: "commands",
  addCommands() {
    return { ...Fp };
  }
});
xn.create({
  name: "delete",
  onUpdate({ transaction: n, appendedTransactions: e }) {
    var t, r;
    const i = () => {
      var o, s, c;
      if ((o = (s = this.editor.options.coreExtensionOptions) === null || s === void 0 || (s = s.delete) === null || s === void 0 || (c = s.filterTransaction) === null || c === void 0 ? void 0 : c.call(s, n)) !== null && o !== void 0 ? o : n.getMeta("y-sync$")) return;
      const l = op(n.before, [n, ...e]);
      fp(l).forEach((a) => {
        l.mapping.mapResult(a.oldRange.from).deletedAfter && l.mapping.mapResult(a.oldRange.to).deletedBefore && l.before.nodesBetween(a.oldRange.from, a.oldRange.to, (d, f) => {
          const h = f + d.nodeSize - 2, m = a.oldRange.from <= f && h <= a.oldRange.to;
          this.editor.emit("delete", {
            type: "node",
            node: d,
            from: f,
            to: h,
            newFrom: l.mapping.map(f),
            newTo: l.mapping.map(h),
            deletedRange: a.oldRange,
            newRange: a.newRange,
            partial: !m,
            editor: this.editor,
            transaction: n,
            combinedTransform: l
          });
        });
      });
      const u = l.mapping;
      l.steps.forEach((a, d) => {
        if (a instanceof kn) {
          var f, h;
          const m = u.slice(d).map(a.from, -1), y = u.slice(d).map(a.to), v = u.invert().map(m, -1), b = u.invert().map(y), x = m > 0 ? (f = l.doc.nodeAt(m - 1)) === null || f === void 0 ? void 0 : f.marks.some((k) => k.eq(a.mark)) : !1, C = (h = l.doc.nodeAt(y)) === null || h === void 0 ? void 0 : h.marks.some((k) => k.eq(a.mark));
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
            combinedTransform: l
          });
        }
      });
    };
    !((t = (r = this.editor.options.coreExtensionOptions) === null || r === void 0 || (r = r.delete) === null || r === void 0 ? void 0 : r.async) !== null && t !== void 0) || t ? setTimeout(i, 0) : i();
  }
});
xn.create({
  name: "drop",
  addProseMirrorPlugins() {
    return [new Pn({
      key: new Nn("tiptapDrop"),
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
xn.create({
  name: "editable",
  addProseMirrorPlugins() {
    return [new Pn({
      key: new Nn("editable"),
      props: { editable: () => this.editor.options.editable }
    })];
  }
});
const Kp = new Nn("focusEvents");
xn.create({
  name: "focusEvents",
  addProseMirrorPlugins() {
    const { editor: n } = this;
    return [new Pn({
      key: Kp,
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
xn.create({
  name: "keymap",
  addKeyboardShortcuts() {
    const n = () => this.editor.commands.first(({ commands: s }) => [
      () => s.undoInputRule(),
      () => s.command(({ tr: c }) => {
        const { selection: l, doc: u } = c, { empty: a, $anchor: d } = l, { pos: f, parent: h } = d, m = d.parent.isTextblock && f > 0 ? c.doc.resolve(f - 1) : d, y = m.parent.type.spec.isolating, v = d.pos - d.parentOffset, b = y && m.parent.childCount === 1 ? v === d.pos : xr.atStart(u).from === f;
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
    return Xi() || ha() ? o : i;
  },
  addProseMirrorPlugins() {
    return [new Pn({
      key: new Nn("clearDocument"),
      appendTransaction: (n, e, t) => {
        if (n.some((h) => h.getMeta("composition"))) return;
        const r = n.some((h) => h.docChanged) && !e.doc.eq(t.doc), i = n.some((h) => h.getMeta("preventClearDocument"));
        if (!r || i) return;
        const { empty: o, from: s, to: c } = e.selection, l = xr.atStart(e.doc).from, u = xr.atEnd(e.doc).to;
        if (o || !(s === l && c === u) || !ga(t.doc)) return;
        const a = t.tr, d = ra({
          state: t,
          transaction: a
        }), { commands: f } = new ah({
          editor: this.editor,
          state: d
        });
        if (f.clearNodes(), !!a.steps.length)
          return a;
      }
    })];
  }
});
xn.create({
  name: "paste",
  addProseMirrorPlugins() {
    return [new Pn({
      key: new Nn("tiptapPaste"),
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
xn.create({
  name: "tabindex",
  addOptions() {
    return { value: void 0 };
  },
  addProseMirrorPlugins() {
    return [new Pn({
      key: new Nn("tabindex"),
      props: { attributes: () => {
        var n;
        return !this.editor.isEditable && this.options.value === void 0 ? {} : { tabindex: (n = this.options.value) !== null && n !== void 0 ? n : "0" };
      } }
    })];
  }
});
xn.create({
  name: "textDirection",
  addOptions() {
    return { direction: void 0 };
  },
  addGlobalAttributes() {
    if (!this.options.direction) return [];
    const { nodeExtensions: n } = ma(this.extensions);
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
      key: new Nn("textDirection"),
      props: { attributes: () => {
        const n = this.options.direction;
        return n ? { dir: n } : {};
      } }
    })];
  }
});
const _p = /* @__PURE__ */ new Set(["b", "strong", "i", "em", "u", "s", "strike", "br", "div", "p", "span", "a"]), jp = /* @__PURE__ */ new Set([
  "font-family",
  "font-size",
  "font-weight",
  "font-style",
  "text-decoration",
  "text-align",
  "color"
]), Wp = /^(https?:\/\/|mailto:)/i;
function qp(n) {
  if (!n) return "";
  const e = [];
  for (const t of n.split(";")) {
    const r = t.indexOf(":");
    if (r < 0) continue;
    const i = t.slice(0, r).trim().toLowerCase(), o = t.slice(r + 1).trim();
    jp.has(i) && o && e.push(`${i}: ${o}`);
  }
  return e.join("; ");
}
function Ho(n) {
  if (n.nodeType === Node.TEXT_NODE) return n;
  if (n.nodeType !== Node.ELEMENT_NODE) return document.createTextNode("");
  const e = n, t = e.tagName.toLowerCase(), r = () => {
    const c = document.createDocumentFragment();
    for (const l of Array.from(e.childNodes)) c.appendChild(Ho(l));
    return c;
  };
  if (!_p.has(t)) return r();
  if (t === "a") {
    const c = e.getAttribute("href") || "";
    if (!Wp.test(c)) return r();
  }
  const i = document.createElement(t), o = e.getAttribute("style"), s = qp(o || "");
  if (s && i.setAttribute("style", s), t === "span") {
    const c = e.getAttribute("data-text-style");
    c && i.setAttribute("data-text-style", c);
  }
  if (t === "a") {
    i.setAttribute("href", e.getAttribute("href"));
    const c = e.getAttribute("target"), l = e.getAttribute("rel");
    c && i.setAttribute("target", c), l && i.setAttribute("rel", l);
  }
  for (const c of Array.from(e.childNodes)) i.appendChild(Ho(c));
  return i;
}
function ka(n) {
  return n.replace(/&nbsp;/g, " ").replace(/\u00A0/g, " ");
}
function Vp(n) {
  const e = ka(n);
  if (!e || !e.includes("<")) return e;
  const t = document.createElement("template");
  t.innerHTML = e;
  const r = document.createDocumentFragment();
  for (const s of Array.from(t.content.childNodes)) r.appendChild(Ho(s));
  const i = document.createElement("div");
  return i.appendChild(r), i.innerHTML.replace(/<strong(\s|>)/gi, "<b$1").replace(/<\/strong>/gi, "</b>").replace(/<em(\s|>)/gi, "<i$1").replace(/<\/em>/gi, "</i>").replace(/<p([^>]*)><\/p>/gi, "<p$1><br></p>");
}
function Jg(n) {
  const e = ka(n);
  if (!e || !e.includes("<")) return e;
  const t = document.createElement("template");
  return t.innerHTML = e, (t.content.textContent || "").replace(/\u00A0/g, " ").replace(/[ \t]+\n/g, `
`).replace(/\n{3,}/g, `

`).trim();
}
function Ug(n) {
  return n.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
function Yp(n) {
  return n.replace(/<span data-type="token"[^>]*>\{\{([^{}]+)\}\}<\/span>/g, "{{$1}}");
}
function ac(n) {
  return n.replace(/\{\{([^{}]+)\}\}/g, (e, t) => `<span data-type="token" data-field="${t}">{{${t}}}</span>`);
}
const Jp = { text: "#52525b" }, Up = ({ node: n, selected: e, extension: t, editor: r, view: i, getPos: o }) => {
  var f;
  const s = n.attrs.field ?? "", c = t.options, l = ((f = c.resolve) == null ? void 0 : f.call(c, s)) ?? null, u = (l == null ? void 0 : l.color) ?? Jp, a = (l == null ? void 0 : l.label) ?? `{{${s}}}`, d = l == null ? void 0 : l.nested;
  return /* @__PURE__ */ p(
    ru,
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
        v && Nr.isSelectable(v) && i.dispatch(i.state.tr.setSelection(new Nr(y))), (b = c.onTokenClick) == null || b.call(c, s, h.currentTarget.getBoundingClientRect(), m);
      },
      children: d ? /* @__PURE__ */ p("span", { className: "rt-token-nested", children: a }) : a
    }
  );
}, Gp = yu.extend({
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
    return nu(Up);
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
    return ["span", tu({ "data-type": "token" }, e), `{{${n.attrs.field ?? ""}}}`];
  },
  renderText({ node: n }) {
    return `{{${n.attrs.field ?? ""}}}`;
  }
}), Xp = 240, Qp = 280, Zp = ({ props: n, onApi: e }) => {
  const t = oo(), r = S(e);
  r.current = e, ce(() => {
    r.current(t);
  }, [t]);
  const i = S(null);
  ce(() => {
    var s;
    t.pointerDriven || Ln((s = i.current) == null ? void 0 : s.querySelector(".ui-item-highlighted"));
  }, [t.highlightedIndex, t.pointerDriven]), ce(() => {
    n.items.length > 0 && t.highlightedIndex === -1 && t.setHighlighted(0, "keyboard");
  }, [n.items.length, t.highlightedIndex, t]);
  const o = ui();
  return /* @__PURE__ */ p(di.Provider, { value: t, children: /* @__PURE__ */ p(
    "div",
    {
      role: "listbox",
      "data-token-popup": !0,
      className: "ui-menu rounded-lg shadow-xl p-1 flex flex-col min-w-[220px] overflow-y-auto",
      style: { width: Qp, maxHeight: Xp },
      onMouseDown: (s) => s.preventDefault(),
      children: /* @__PURE__ */ p("div", { ref: i, children: n.items.map((s) => /* @__PURE__ */ p(
        em,
        {
          item: s,
          d: o,
          command: () => n.command({ field: s.key })
        },
        s.key
      )) })
    }
  ) });
}, em = ({ item: n, d: e, command: t }) => {
  const { myIndex: r, highlighted: i, setPointer: o } = ol({
    label: () => n.label,
    activate: t
  }), s = ut(), c = { padding: `${Y(8, 12, s)}px ${Y(12, 16, s)}px`, fontSize: Y(12, 14, s) };
  return /* @__PURE__ */ I(
    "div",
    {
      role: "option",
      "aria-selected": i,
      style: c,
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
}, uc = () => {
  let n = null;
  const e = (r) => {
    n && (n.props = r, n.holder.style.display = r.items.length > 0 ? "" : "none", n.root.render(
      /* @__PURE__ */ p(Zp, { props: r, onApi: (i) => {
        n.api = i;
      } })
    ));
  }, t = () => {
    var r;
    n != null && n.props && ((r = n.unmount) == null || r.call(n), n.unmount = n.props.mount(n.holder, {
      // The plugin anchors to the `@`-decoration's start; the caret sits at
      // its END, so shift the popup right by the anchor width — matches the
      // pre-TipTap popup, which anchored exactly at the caret.
      onPosition: ({ x: i, y: o, placement: s, strategy: c }) => {
        var a, d;
        if (!n) return;
        const l = (d = (a = n.props) == null ? void 0 : a.clientRect) == null ? void 0 : d.call(a), u = l && !s.endsWith("-end") ? l.width : 0;
        n.holder.style.position = c, n.holder.style.left = `${i + u}px`, n.holder.style.top = `${o}px`;
      }
    }));
  };
  return {
    onStart(r) {
      const i = document.createElement("div");
      i.style.zIndex = "10002";
      const o = bu(i);
      n = { holder: i, root: o, unmount: null, props: r, api: null }, t(), e(r);
    },
    onUpdate(r) {
      n && (e(r), t());
    },
    onKeyDown({ event: r }) {
      if (!(n != null && n.props) || !n.api) return !1;
      const { items: i, command: o } = n.props;
      if (i.length === 0) return !1;
      const s = n.api, c = r.key;
      if (c === "ArrowDown" || c === "ArrowUp") {
        r.preventDefault();
        const l = s.highlightedIndex, u = c === "ArrowDown" ? 1 : -1;
        return s.setHighlighted((l + u + i.length) % i.length, "keyboard"), !0;
      }
      if (c === "Enter" || c === "Tab") {
        if (c === "Enter" && an(r)) return !1;
        r.preventDefault();
        const l = s.highlightedIndex, u = l >= 0 ? l : 0, a = s.items[u];
        return a ? a.activate() : i[u] && o({ field: i[u].key }), !0;
      }
      return !1;
    },
    onExit() {
      var r;
      n && ((r = n.unmount) == null || r.call(n), n.root.unmount(), n.holder.remove(), n = null);
    }
  };
}, tm = Hp.create({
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
}), zi = new Nn("retainedSelectionHighlight"), nm = xn.create({
  name: "retainedSelectionHighlight",
  addProseMirrorPlugins() {
    return [
      new Pn({
        key: zi,
        state: {
          init: () => ({ held: !1, decorations: xi.empty }),
          apply(n, e) {
            const t = n.getMeta(zi), r = t ? t.held : e.held;
            if (!r) return { held: !1, decorations: xi.empty };
            const { from: i, to: o, empty: s } = n.selection;
            return {
              held: r,
              decorations: s ? xi.empty : xi.create(n.doc, [cu.inline(i, o, { class: "rt-retained-selection" })])
            };
          }
        },
        props: {
          decorations(n) {
            var e;
            return (e = zi.getState(n)) == null ? void 0 : e.decorations;
          }
        }
      })
    ];
  }
}), Gg = {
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
function Sa(n, e) {
  const t = n.state.doc.resolve(e).nodeBefore;
  return t && t.type.name === "token" ? t.attrs.field ?? "" : null;
}
function rm(n) {
  const e = n.state.selection.$from, t = e.nodeBefore;
  if (!(t != null && t.isText)) return null;
  const r = t.text || "", i = r.lastIndexOf(".");
  if (i < 0) return null;
  const o = e.pos - r.length + i, s = Sa(n, o);
  return s == null ? null : { chipKey: s, dotPos: o };
}
const im = ht.forwardRef(({
  value: n,
  onChange: e,
  placeholder: t,
  disabled: r,
  className: i,
  label: o,
  labelledBy: s,
  onStateChange: c,
  resolveToken: l,
  suggestionItems: u,
  attributeItems: a,
  onTokenClick: d,
  onSelectionChange: f
}, h) => {
  const m = Xt(), y = (m == null ? void 0 : m.mode) ?? "dark", v = (m == null ? void 0 : m.accent) ?? "zinc", b = S(l);
  b.current = l;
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
  const R = S(c);
  R.current = c;
  const L = S(null), P = (B) => {
    var H;
    const K = B.getAttributes("textStyle"), me = B.getAttributes("reportTextStyle"), { from: A, to: ee, empty: ke } = B.state.selection;
    let ge = !1, Me = !1, Be = !1;
    if (!ke) {
      const re = /* @__PURE__ */ new Set(), Z = /* @__PURE__ */ new Set(), ve = /* @__PURE__ */ new Set();
      B.state.doc.nodesBetween(A, ee, (Se) => {
        if (!Se.isText) return;
        const Ie = Se.marks.find((gt) => gt.type.name === "textStyle");
        re.add((Ie == null ? void 0 : Ie.attrs.fontFamily) || ""), Z.add((Ie == null ? void 0 : Ie.attrs.fontSize) || "");
        const Ae = Se.marks.find((gt) => gt.type.name === "reportTextStyle");
        ve.add((Ae == null ? void 0 : Ae.attrs.styleId) || "");
      }), ge = re.size > 1, Me = Z.size > 1, Be = ve.size > 1;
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
      fontSizeMixed: Me,
      textStyleMixed: Be
    }, Ne = L.current;
    Ne && Ne.bold === Le.bold && Ne.italic === Le.italic && Ne.underline === Le.underline && Ne.strike === Le.strike && Ne.link === Le.link && Ne.color === Le.color && Ne.fontFamily === Le.fontFamily && Ne.fontSize === Le.fontSize && Ne.textStyle === Le.textStyle && Ne.hasSelection === Le.hasSelection && Ne.fontFamilyMixed === Le.fontFamilyMixed && Ne.fontSizeMixed === Le.fontSizeMixed && Ne.textStyleMixed === Le.textStyleMixed || (L.current = Le, (H = R.current) == null || H.call(R, Le));
  }, V = (B) => {
    var ke;
    const K = B.state.selection;
    let me = null;
    K instanceof Nr && K.node.type.name === "token" ? (me = { key: K.node.attrs.field ?? "", pos: K.from }, T.current = K.from) : T.current != null && (T.current = B.state.tr.mapping.map(T.current));
    const A = O.current, ee = A && me && A.key === me.key && A.pos === me.pos;
    !A && !me || ee || (O.current = me, (ke = N.current) == null || ke.call(N, me));
  }, J = (B) => {
    const K = Vp(Yp(B));
    return /^(<p[^>]*>(?:<br\s*\/?>)?<\/p>)+$/.test(K) ? "" : K;
  }, ae = ht.useMemo(() => {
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
      render: uc
    }, K = Gp.configure({
      resolve: b.current ?? null,
      suggestion: B,
      onTokenClick: (A, ee, ke) => {
        var ge;
        T.current = ke, (ge = k.current) == null || ge.call(k, A, ee, ke);
      }
    }), me = xn.create({
      name: "tokenAttributeSuggestion",
      addProseMirrorPlugins() {
        return [
          gu({
            pluginKey: new Nn("tokenAttributeSuggestion"),
            editor: this.editor,
            char: ".",
            // The gate is `shouldShow` (a chip must sit immediately before the
            // dot), not the prefix rule — the prefix here is an atom, not text.
            allowedPrefixes: null,
            decorationClass: "suggestion-attr",
            shouldShow: ({ editor: A, range: ee }) => Sa(A, ee.from) != null,
            items: ({ editor: A, query: ee }) => {
              var ge;
              const ke = rm(A);
              return ke ? ((ge = C.current) == null ? void 0 : ge.call(C, ke.chipKey, ee)) ?? [] : [];
            },
            command: ({ editor: A, range: ee, props: ke }) => {
              A.chain().focus().insertContentAt(ee, { type: "token", attrs: { field: ke.field } }).run();
            },
            render: uc
          })
        ];
      }
    });
    return [K, me];
  }, []), le = ht.useMemo(() => {
    if (!(!o && !s))
      return {
        role: "textbox",
        "aria-multiline": "true",
        ...s ? { "aria-labelledby": s } : { "aria-label": o ?? "" }
      };
  }, [o, s]), ie = ht.useMemo(
    () => le ? { attributes: le } : void 0,
    [le]
  ), _ = iu({
    immediatelyRender: !1,
    /* TipTap owns the editable node; `editorProps.attributes` is its supported
       hook for ARIA. An unnamed rich-text region is announced as a bare
       "textbox" — consumers pass the block's name ("Notes", "Call sheet
       prose"). */
    ...ie ? { editorProps: ie } : {},
    extensions: [
      lu,
      au.configure({ placeholder: t }),
      uu,
      du,
      fu,
      tm,
      nm,
      hu,
      mu,
      // Links: typed/pasted URLs auto-link; anchors open in a new tab and are
      // inert while editing (openOnClick false). Stored HTML keeps the <a>
      // (sanitizer whitelists it) so print/PDF anchors stay clickable.
      pu.configure({
        openOnClick: !1,
        autolink: !0,
        linkOnPaste: !0,
        HTMLAttributes: { target: "_blank", rel: "noreferrer" }
      }),
      ...ae
    ],
    content: ac(n || ""),
    editable: !r,
    onUpdate: ({ editor: B }) => {
      F.current(J(B.getHTML()));
    },
    // Every transaction — including storedMarks-only toggles with a collapsed
    // caret, which never reach `update` (doc unchanged) yet DO change what
    // the next keystroke applies. reportState skips unchanged values.
    onTransaction: ({ editor: B }) => {
      P(B), V(B);
    }
  });
  return ce(() => {
    if (!_ || _.isFocused) return;
    J(_.getHTML()) !== n && (L.current = null, _.commands.setContent(ac(n || ""), { emitUpdate: !1 }), P(_));
  }, [n, _]), ce(() => {
    _ && _.setEditable(!r);
  }, [r, _]), ce(() => {
    _ && (L.current = null, P(_), V(_));
  }, [_]), Cc(h, () => ({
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
        return ee.nodeAfter && ee.nodeAfter.type.name === "token" && me.setSelection(new Nr(ee)), !0;
      });
    },
    holdSelectionHighlight: (B) => {
      !_ || _.isDestroyed || _.view.dispatch(_.state.tr.setMeta(zi, { held: B }));
    }
  }), [_]), /* @__PURE__ */ p("div", { "data-mode": y, "data-accent": v, className: "contents", children: /* @__PURE__ */ p(ou, { editor: _, className: `richtext-editor ${i || ""}` }) });
});
im.displayName = "RichTextEditor";
const om = ["Helvetica", "Arial", "Times New Roman", "Georgia", "Courier New"], sm = ["#b91c1c", "#b45309", "#15803d", "#1d4ed8", "#7c3aed", "#6b7280"], dc = ({ className: n = "w-3 h-3" }) => /* @__PURE__ */ p("span", { className: `${n} rounded-full border border-[color:var(--ui-input-border)] relative inline-flex items-center justify-center shrink-0`, children: /* @__PURE__ */ p("span", { className: "absolute left-0 right-0 top-1/2 h-px bg-[var(--ui-text-muted)] -rotate-45" }) }), cm = ({ value: n, disabled: e, onChange: t, mixed: r }) => {
  const [i, o] = ne(!1), s = Xt();
  s == null || s.mode;
  const c = io(s);
  return /* @__PURE__ */ p(
    fi,
    {
      open: i,
      onOpenChange: o,
      theme: c,
      width: "w-44",
      trigger: /* @__PURE__ */ I("button", { type: "button", disabled: e, className: `${qd} w-28 justify-between`, children: [
        r ? /* @__PURE__ */ p("span", { className: "truncate italic text-[color:var(--ui-text-faint)]", children: "Mixed" }) : /* @__PURE__ */ p("span", { className: "truncate", style: { fontFamily: n || "Helvetica" }, children: n || "Helvetica" }),
        /* @__PURE__ */ p(Sn, { className: "w-3 h-3 text-[color:var(--ui-text-faint)] shrink-0" })
      ] }),
      children: om.map((l) => /* @__PURE__ */ p(yr, { onClick: () => {
        t(l), o(!1);
      }, icon: !r && l === n ? /* @__PURE__ */ p(Lr, { className: "w-3.5 h-3.5" }) : void 0, children: /* @__PURE__ */ p("span", { style: { fontFamily: l }, children: l }) }, l))
    }
  );
}, lm = ({ editorRef: n, disabled: e, active: t }) => {
  const [r, i] = ne(!1), o = so(), s = Xt(), c = (s == null ? void 0 : s.mode) ?? "dark", l = io(s), [u, a] = ne(""), d = () => {
    var h;
    const f = u.trim();
    f && ((h = n.current) == null || h.exec("link", f), i(!1));
  };
  return /* @__PURE__ */ p(
    fi,
    {
      open: r,
      onOpenChange: i,
      theme: l,
      width: "w-64",
      trigger: /* @__PURE__ */ p(
        Rt,
        {
          theme: c,
          active: t,
          disabled: e,
          onMouseDown: (f) => f.preventDefault(),
          style: { ...o.toggle, padding: 0 },
          className: "justify-center",
          title: "Link",
          "aria-label": "Link",
          children: /* @__PURE__ */ p(_a, { className: "w-3 h-3" })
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
                if (f.preventDefault(), an(f)) return;
                d();
              }
            },
            style: o.input,
            className: jd + " w-full"
          }
        ),
        /* @__PURE__ */ I("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ p(Rt, { theme: c, onClick: d, style: o.control, disabled: !u.trim(), children: "Apply" }),
          /* @__PURE__ */ p(
            Rt,
            {
              theme: c,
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
}, Xg = ({ editorRef: n, disabled: e, active: t, lockedFormatting: r, trailing: i, font: o, fontSizeSlot: s, showClearFormatting: c, dividers: l = !0 }) => {
  const [u, a] = ne(!1), d = (C, k) => {
    var N;
    return (N = n.current) == null ? void 0 : N.exec(C, k);
  }, f = so(), h = Xt(), m = (h == null ? void 0 : h.mode) ?? "dark", y = io(h), v = (C) => !!(r != null && r[C]), b = "flex items-center gap-1 shrink-0", x = l ? /* @__PURE__ */ p("div", { className: hl }) : null;
  return /* @__PURE__ */ I("div", { className: `flex flex-wrap items-center ${l ? "gap-x-1" : "gap-x-2"} gap-y-1.5`, children: [
    /* @__PURE__ */ I("div", { className: b, children: [
      /* @__PURE__ */ p(pr, { content: (r == null ? void 0 : r.bold) || "Bold", children: /* @__PURE__ */ p(Rt, { theme: m, "aria-label": "Bold", active: ((t == null ? void 0 : t.bold) ?? !1) || v("bold"), disabled: e || v("bold"), onMouseDown: (C) => C.preventDefault(), onClick: () => d("bold"), style: { ...f.toggle, padding: 0 }, className: "justify-center font-bold", children: "B" }) }),
      /* @__PURE__ */ p(pr, { content: (r == null ? void 0 : r.italic) || "Italic", children: /* @__PURE__ */ p(Rt, { theme: m, "aria-label": "Italic", active: ((t == null ? void 0 : t.italic) ?? !1) || v("italic"), disabled: e || v("italic"), onMouseDown: (C) => C.preventDefault(), onClick: () => d("italic"), style: { ...f.toggle, padding: 0 }, className: "justify-center italic", children: "I" }) }),
      /* @__PURE__ */ p(pr, { content: "Underline", children: /* @__PURE__ */ p(Rt, { theme: m, "aria-label": "Underline", active: (t == null ? void 0 : t.underline) ?? !1, disabled: e, onMouseDown: (C) => C.preventDefault(), onClick: () => d("underline"), style: { ...f.toggle, padding: 0 }, className: "justify-center", children: /* @__PURE__ */ p(Ba, { className: "w-3 h-3" }) }) }),
      /* @__PURE__ */ p(pr, { content: "Strikethrough", children: /* @__PURE__ */ p(Rt, { theme: m, "aria-label": "Strikethrough", active: (t == null ? void 0 : t.strike) ?? !1, disabled: e, onMouseDown: (C) => C.preventDefault(), onClick: () => d("strikeThrough"), style: { ...f.toggle, padding: 0 }, className: "justify-center", children: /* @__PURE__ */ p(Ha, { className: "w-3 h-3" }) }) })
    ] }),
    x,
    /* @__PURE__ */ p("div", { className: b, children: /* @__PURE__ */ p(lm, { editorRef: n, disabled: e, active: (t == null ? void 0 : t.link) ?? !1 }) }),
    x,
    /* @__PURE__ */ p("div", { className: b, children: /* @__PURE__ */ p(
      fi,
      {
        open: u,
        onOpenChange: a,
        theme: y,
        width: "w-36",
        trigger: /* @__PURE__ */ I(Rt, { theme: m, disabled: e, style: f.control, className: "justify-between min-w-0", title: "Text color", children: [
          t != null && t.color ? /* @__PURE__ */ p("span", { className: "w-3 h-3 rounded-full border border-[color:var(--ui-input-border)] shrink-0", style: { background: t.color } }) : /* @__PURE__ */ p(dc, {}),
          /* @__PURE__ */ p(Sn, { className: "w-3 h-3 text-[color:var(--ui-text-faint)]" })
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
              children: /* @__PURE__ */ p(dc, { className: "w-3.5 h-3.5" })
            }
          ),
          sm.map((C) => /* @__PURE__ */ p(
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
    (o || s || c) && /* @__PURE__ */ I(vt, { children: [
      x,
      /* @__PURE__ */ I("div", { className: "flex min-w-0 flex-wrap items-center gap-1", children: [
        o && /* @__PURE__ */ p(cm, { value: o.value || "Helvetica", mixed: o.mixed, disabled: e, onChange: o.onChange }),
        /* @__PURE__ */ I("div", { className: "flex shrink-0 items-center gap-1", children: [
          s,
          c && /* @__PURE__ */ p(pr, { content: "Clear formatting", children: /* @__PURE__ */ p(
            Rt,
            {
              theme: m,
              "aria-label": "Clear formatting",
              disabled: e,
              onMouseDown: (C) => C.preventDefault(),
              onClick: () => d("clearFormatting"),
              style: { ...f.toggle, padding: 0 },
              className: "justify-center",
              children: /* @__PURE__ */ p(Ka, { className: "w-3 h-3" })
            }
          ) })
        ] })
      ] })
    ] }),
    i && /* @__PURE__ */ I(vt, { children: [
      x,
      /* @__PURE__ */ p("div", { className: b, children: i })
    ] })
  ] });
};
function gs(n, e, t) {
  return Math.max(e, Math.min(t, n));
}
function am(n, e, t, r, i) {
  return gs(n + e * i, t, r);
}
const um = 2;
function dm(n, e, t, r, i) {
  return gs(n + Math.trunc(e / um) * i, t, r);
}
const fm = 3;
function Qg({
  value: n,
  min: e,
  max: t,
  fallback: r,
  onCommit: i,
  step: o = 1,
  readOnly: s,
  disabled: c,
  ariaLabel: l,
  className: u,
  title: a,
  placeholder: d,
  theme: f
}) {
  const [h, m] = ne(null), [y, v] = ne(!1), b = S(!1), x = S(null), C = S(null), k = S(null), N = ut(), T = al(), O = u === void 0;
  ce(() => () => {
    var _;
    return (_ = x.current) == null ? void 0 : _.call(x);
  }, []), st(() => {
    const _ = k.current, B = C.current;
    !O && _ && B && (B.style.color = getComputedStyle(_).color);
  }, [O, u]), ce(() => {
    b.current || m(null);
  }, [n]);
  const F = n ?? r, w = h !== null ? h : n != null ? String(n) : d ? "" : String(r), R = (_) => gs(_, e, t), L = (_) => {
    const B = am(F, _, e, t, o);
    B !== F && (b.current && m(String(B)), i(B));
  }, P = (_) => {
    if (c || s || _.pointerType !== "mouse" || _.button !== 0) return;
    const B = _.currentTarget, K = _.clientY, me = F;
    let A = me, ee = !1;
    const ke = (Me) => {
      const Be = K - Me.clientY;
      if (!ee) {
        if (Math.abs(Be) < fm) return;
        ee = !0, B.blur(), B.style.userSelect = "none";
      }
      const Le = dm(me, Be, e, t, o);
      Le !== A && (A = Le, i(Le));
    }, ge = () => {
      x.current = null, window.removeEventListener("pointermove", ke), window.removeEventListener("pointerup", ge), window.removeEventListener("pointercancel", ge), B.style.userSelect = "", ee && B.blur();
    };
    x.current = ge, window.addEventListener("pointermove", ke), window.addEventListener("pointerup", ge), window.addEventListener("pointercancel", ge);
  }, V = (_) => ({
    type: "button",
    tabIndex: -1,
    "aria-label": _ === 1 ? "Increase" : "Decrease",
    disabled: !!c || !!s || (_ === 1 ? F >= t : F <= e),
    /* Keep the input's focus (desktop) WITHOUT killing the tap: WebKit
       suppresses the click when a pointerdown's default is cancelled, so an
       iPhone/iPad stepper tap went dead. `mousedown` preserves the focus but
       does not cancel the click. */
    onMouseDown: (B) => B.preventDefault(),
    onClick: () => L(_)
  }), J = O ? Y(22, 30, N) : Y(16, 22, N), ae = O ? Y(14, 18, N) : Y(11, 15, N), le = Math.max(0, Math.ceil((24 - (J - 2)) / 2)), ie = Math.round(Y(11, 5, N));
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
            "aria-label": l,
            title: a,
            placeholder: d,
            value: w,
            readOnly: s,
            disabled: c,
            className: u ?? "ui-input w-20",
            style: {
              ...O ? { ...T, minHeight: Y(28, 36, N) } : {},
              paddingRight: J + 2,
              cursor: c || s ? void 0 : y ? "text" : "ns-resize"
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
                if (an(_)) return;
                _.target.blur();
              }
              _.key === "Escape" && (m(null), _.target.blur()), !s && !c && (_.key === "ArrowUp" || _.key === "ArrowDown") && (_.preventDefault(), L(_.key === "ArrowUp" ? 1 : -1));
            },
            onPointerDown: P
          }
        ),
        /* @__PURE__ */ I(
          "span",
          {
            className: "ui-number-steppers",
            style: {
              width: J,
              "--ui-number-step-hit-x": `${le}px`,
              "--ui-number-step-overhang": `${ie}px`
            },
            children: [
              /* @__PURE__ */ p("button", { ...V(1), className: "ui-number-step", children: /* @__PURE__ */ p(ja, { style: { width: ae, height: ae } }) }),
              /* @__PURE__ */ p("button", { ...V(-1), className: "ui-number-step", children: /* @__PURE__ */ p(Sn, { style: { width: ae, height: ae } }) })
            ]
          }
        )
      ]
    }
  );
}
function Zg({ title: n, icon: e, count: t, tone: r = "default", collapsed: i, onToggle: o, trailing: s, bodyClass: c, className: l = "", dataProps: u, children: a }) {
  const d = ut(), f = jn({ px: 12, py: 8, fs: 12 }, { px: 14, py: 12, fs: 14 }), h = Y(14, 16, d), m = { width: h, height: h }, y = Y(10, 12, d);
  return /* @__PURE__ */ I("div", { ...u, className: `ui-card ${r === "danger" ? "ui-card-danger" : ""} ${l}`, children: [
    /* @__PURE__ */ I("div", { className: "flex flex-wrap items-center gap-x-2 gap-y-1 bg-[var(--ui-card-header-bg)] text-[color:var(--ui-card-header-text)] hover:bg-[var(--ui-card-header-hover)] transition-colors", style: f, children: [
      /* @__PURE__ */ I(
        "button",
        {
          type: "button",
          onClick: o,
          className: "flex items-center gap-2 flex-1 min-w-0 text-left cursor-pointer",
          children: [
            i ? /* @__PURE__ */ p(Oi, { className: "text-[color:var(--ui-card-header-muted)] shrink-0", style: m }) : /* @__PURE__ */ p(Sn, { className: "text-[color:var(--ui-card-header-muted)] shrink-0", style: m }),
            e && /* @__PURE__ */ p("span", { className: "text-[color:var(--ui-card-header-icon)] shrink-0 inline-flex", children: e }),
            /* @__PURE__ */ p("span", { className: "font-semibold text-[color:var(--ui-card-header-text)] truncate", children: n }),
            t && /* @__PURE__ */ p("span", { className: "ui-card-count shrink-0", style: { fontSize: y }, children: t })
          ]
        }
      ),
      s && /* @__PURE__ */ p("div", { className: "shrink-0", children: s })
    ] }),
    !i && a && /* @__PURE__ */ p("div", { className: c || "ui-card-band border-t p-1.5 space-y-1", children: a })
  ] });
}
function hm({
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
      children: /* @__PURE__ */ p(Wa, { className: "w-3.5 h-3.5", "aria-hidden": !0 })
    }
  );
}
const Ca = 4;
function pm(n, e, t = Ca) {
  return Math.hypot(n, e) >= t;
}
function fc(n, e, t) {
  const r = n.find((s) => s.key === e);
  if (!r || !r.draggable) return null;
  let i = null, o = 1 / 0;
  for (const s of n) {
    if (!s.draggable || s.zone !== r.zone) continue;
    const c = s.top + s.height / 2, l = Math.abs(c - t);
    l < o && (o = l, i = s.key);
  }
  return i;
}
function mm(n, e, t, r, i) {
  const o = /* @__PURE__ */ new Map(), s = n.find((a) => a.key === e);
  if (!s || !s.draggable) return o;
  o.set(e, { translateY: r, kind: "active" });
  const c = n.filter((a) => a.draggable && a.zone === s.zone).map((a) => a.key), l = c.indexOf(e), u = c.indexOf(t);
  if (l < 0 || u < 0 || l === u) return o;
  if (l < u)
    for (let a = l + 1; a <= u; a++) o.set(c[a], { translateY: -i, kind: "shifted" });
  else
    for (let a = u; a < l; a++) o.set(c[a], { translateY: i, kind: "shifted" });
  return o;
}
function gm({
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
  const s = S(null), [c, l] = ne(null), u = Q((f) => {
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
    f && u(f);
  }, [u]);
  const a = Q((f) => ({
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
          if (!pm(k, N, Ca)) return;
          const R = x.rows.map((P) => {
            var ae;
            if (!(P.draggable !== !1)) return { key: P.key, zone: P.zone, draggable: !1, top: 0, height: 0 };
            const J = (ae = i.current(P.key)) == null ? void 0 : ae.getBoundingClientRect();
            return {
              key: P.key,
              zone: P.zone,
              draggable: !0,
              top: (J == null ? void 0 : J.top) ?? 0,
              height: (J == null ? void 0 : J.height) ?? 0
            };
          }), L = R.find((P) => P.key === x.key);
          if (!L || L.height <= 0) {
            u(x);
            return;
          }
          x.activated = !0, x.geometry = R, x.doc = v, x.prevUserSelect = v.body.style.userSelect, v.body.style.userSelect = "none";
        }
        C.preventDefault();
        const T = x.geometry, O = T.find((R) => R.key === x.key), F = O.top + O.height / 2 + (C.clientY - x.startY), w = fc(T, x.key, F) ?? x.key;
        l({ key: x.key, overKey: w, deltaY: C.clientY - x.startY, geometry: T });
      }, x.onUp = (C) => {
        if (s.current !== x || C.pointerId !== x.pointerId) return;
        if (!x.activated) {
          u(x);
          return;
        }
        C.preventDefault();
        const k = x.geometry, N = k.find((F) => F.key === x.key), T = N ? fc(k, x.key, N.top + N.height / 2 + (C.clientY - x.startY)) ?? x.key : x.key, O = x.key;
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
  }), [u]), d = Q((f) => {
    if (!c) return;
    const h = c.geometry.find((v) => v.key === c.key);
    if (!h) return;
    if (f === c.key)
      return {
        transform: `translateY(${Math.round(c.deltaY)}px)`,
        transition: "none",
        zIndex: 30,
        position: "relative"
      };
    const y = mm(
      c.geometry,
      c.key,
      c.overKey,
      c.deltaY,
      h.height
    ).get(f);
    if (!(!y || y.kind !== "shifted"))
      return {
        transform: `translateY(${Math.round(y.translateY)}px)`,
        transition: "transform 160ms ease",
        position: "relative",
        zIndex: 1
      };
  }, [c]);
  return {
    draggingKey: (c == null ? void 0 : c.key) ?? null,
    overKey: (c == null ? void 0 : c.overKey) ?? null,
    gripProps: a,
    rowStyle: d
  };
}
const ym = "a[href], area[href], button, input, select, textarea, [tabindex]";
function hc(n) {
  const e = n.ownerDocument.defaultView;
  if (!e || !(n instanceof e.HTMLElement) || n.matches(":disabled") || n.getAttribute("aria-disabled") === "true" || n.closest("[inert]") || n.hidden) return !1;
  const t = n.getAttribute("tabindex");
  if (t !== null && Number(t) < 0) return !1;
  const r = e.getComputedStyle(n);
  return r.display === "none" || r.visibility === "hidden" ? !1 : n.getClientRects().length > 0;
}
function Na(n) {
  if (!n) return !0;
  const e = n.ownerDocument, t = e.activeElement;
  return !t || t === e.body || t === e.documentElement ? !0 : n.contains(t);
}
function Ta(n, e) {
  if (e && hc(e)) {
    e.focus();
    return;
  }
  const t = n == null ? void 0 : n.firstElementChild;
  if (t) {
    for (const r of t.querySelectorAll(ym))
      if (hc(r)) {
        r.focus();
        return;
      }
  }
}
function ys({
  expanded: n,
  collapsedWidth: e,
  expandedWidth: t,
  trigger: r,
  field: i,
  rootRef: o,
  shrink: s = !1,
  stretch: c = !1,
  className: l = "",
  style: u,
  ...a
}) {
  const d = S(null), f = S(null), [h, m] = ne(null), y = (T) => {
    d.current = T, typeof o == "function" ? o(T) : o && (o.current = T);
  };
  st(() => {
    if (n) return;
    const T = d.current;
    if (!T || (f.current = T.getBoundingClientRect().width, typeof ResizeObserver > "u")) return;
    const O = new ResizeObserver(() => {
      f.current = T.getBoundingClientRect().width;
    });
    return O.observe(T), () => O.disconnect();
  }, [n]), st(() => {
    if (!n || e !== "auto") {
      m(null);
      return;
    }
    m(f.current);
    const T = requestAnimationFrame(() => m(null));
    return () => cancelAnimationFrame(T);
  }, [n, e]);
  const [v, b] = ne(!1), [x, C] = ne(null), k = S(!1);
  st(() => {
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
      }, Vt + 30)) : b(!1);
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
      className: `relative ${c ? "flex" : "inline-flex"} ${s ? "shrink-0" : ""} ${l}`,
      style: {
        ...u,
        width: c ? "100%" : N,
        transition: "width 220ms cubic-bezier(0.32, 0.72, 0, 1)"
      },
      children: [
        /* @__PURE__ */ p(
          "div",
          {
            className: `${c ? "w-full" : e === "auto" ? "w-auto" : "w-full"} origin-left ${n ? "opacity-0 pointer-events-none" : "opacity-100"} motion-reduce:transition-none`,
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
function bm({
  value: n,
  onChange: e,
  triggerLabel: t = "Filter",
  triggerIcon: r,
  placeholder: i = "Filter…",
  collapsedWidth: o = 88,
  expandedWidth: s = 200,
  variant: c = "subtle",
  triggerCollapse: l = !1,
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
  const P = S(null), V = S(null), J = S(null), ae = Dc(), le = ut(), ie = Y(9, 13, le), _ = Q((H) => {
    L.current !== H && (L.current = H, R(H), m == null || m(H));
  }, [m]), B = Q((H = !1) => {
    var re;
    _(!1), (re = V.current) == null || re.blur(), H && requestAnimationFrame(() => {
      var Z;
      return (Z = J.current) == null ? void 0 : Z.focus();
    });
  }, [_]), K = Q(() => {
    const H = V.current;
    if (!H) return;
    H.focus({ preventScroll: !0 });
    const re = H.value.length;
    H.setSelectionRange(re, re);
  }, []), me = Q(() => {
    L.current || eu(() => _(!0)), K();
  }, [_, K]);
  ce(() => {
    h && !L.current && _(!0);
  }, [h, _]), st(() => {
    h && w && K();
  }, [h, w, K]), ce(() => {
    var Z;
    if (!w) return;
    const H = ((Z = P.current) == null ? void 0 : Z.ownerDocument) ?? document, re = (ve) => {
      var Ie;
      const Se = ve.target;
      Se && ((Ie = P.current) != null && Ie.contains(Se) || (T && (k == null || k()), B()));
    };
    return H.addEventListener("pointerdown", re, !0), () => H.removeEventListener("pointerdown", re, !0);
  }, [w, B, T, k]);
  const A = Q((H) => {
    var Z;
    if (!w) return;
    const re = H.relatedTarget;
    re && ((Z = P.current) != null && Z.contains(re)) || (T && (k == null || k()), B());
  }, [w, B, T, k]), ee = Q((H) => {
    if (H.key === "Enter") {
      if (H.preventDefault(), an(H)) return;
      C == null || C(n), B(!0);
      return;
    }
    H.key === "Escape" && (H.preventDefault(), H.stopPropagation(), N ? k == null || k() : e(""), B(!0));
  }, [e, B, N, k, C, n]), ke = r === void 0 ? /* @__PURE__ */ p(Xr, { className: "w-3.5 h-3.5" }) : r, ge = b === void 0 ? ke : b, Le = 8 + (((v == null ? void 0 : v.length) || 0) + (x && n ? 1 : 0)) * (ae.box + 2), Ne = (H) => /* @__PURE__ */ p(
    "span",
    {
      style: { width: ae.icon, height: ae.icon },
      className: "flex items-center justify-center [&>svg]:w-full [&>svg]:h-full",
      children: H
    }
  );
  return /* @__PURE__ */ p(
    ys,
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
        Rt,
        {
          ref: J,
          type: "button",
          variant: c,
          size: "minimal",
          theme: d,
          icon: ke,
          collapse: l,
          iconWithLabel: u,
          revealOnHover: a,
          active: f,
          keepLabelOnActive: !0,
          onClick: me,
          className: `${l ? "w-auto" : "w-full"} ${y ? "justify-center" : "justify-start"} ${w ? "pointer-events-none" : ""}`,
          tabIndex: w ? -1 : 0,
          "aria-expanded": w,
          "aria-label": F || t,
          "data-morph-search-trigger": !0,
          children: /* @__PURE__ */ p("span", { className: `min-w-0 ${l ? "" : "truncate"}`, children: t })
        }
      ),
      field: /* @__PURE__ */ I(vt, { children: [
        ge && /* @__PURE__ */ p(
          "span",
          {
            className: "ui-icon absolute top-1/2 -translate-y-1/2 pointer-events-none",
            style: { left: ie, width: ae.icon, height: ae.icon },
            children: Ne(ge)
          }
        ),
        /* @__PURE__ */ p(
          "input",
          {
            ref: V,
            value: n,
            onChange: (H) => e(H.target.value),
            onKeyDown: ee,
            placeholder: i,
            "aria-label": F || i,
            tabIndex: w ? 0 : -1,
            "data-morph-search-input": !0,
            style: { paddingLeft: ge ? ie + ae.icon + 6 : 10, paddingRight: Le },
            className: `${ti("sm")} w-full`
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
              children: Ne(H.icon)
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
                e(""), (H = V.current) == null || H.focus({ preventScroll: !0 });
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
function ey({
  triggerLabel: n,
  triggerIcon: e = /* @__PURE__ */ p(Zi, { className: "w-3.5 h-3.5" }),
  fieldIcon: t = null,
  actions: r = [],
  onSubmit: i,
  onCancel: o,
  clearOnSubmit: s = !0,
  clearOnCancel: c = !0,
  onChange: l,
  value: u,
  variant: a = "primary",
  triggerCollapse: d = !1,
  iconWithLabel: f = !0,
  ...h
}) {
  const m = (b) => {
    i == null || i(b), s && l("");
  }, y = () => {
    o == null || o(), c && l("");
  }, v = [
    ...r,
    ...i ? [{
      key: "submit",
      label: "Submit",
      icon: /* @__PURE__ */ p(Lr, { className: "w-3.5 h-3.5" }),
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
    bm,
    {
      ...h,
      value: u,
      onChange: l,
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
function vm(n) {
  return !(n.disabled || n.tone === "create" || n.checkable === !1);
}
function xm(n, e) {
  if (e)
    try {
      const t = e(n);
      return !t || typeof t.label != "string" || !t.label.trim() || typeof t.open != "function" ? void 0 : t;
    } catch {
      return;
    }
}
function wm(n, e, t = !1) {
  const r = e.trim();
  return r ? n ? n.endsWith(", ") ? `${n}${r}` : n.endsWith(",") ? `${n} ${r}` : `${n}${t ? ", " : ""}${r}` : r : n;
}
function km(n) {
  return n.split(",").map((e) => e.trim().toLowerCase()).filter(Boolean);
}
function Sm(n, e, t) {
  if (t.length === 0) return { matched: !1 };
  const r = n.label.toLowerCase(), i = (n.detail || "").toLowerCase(), o = ((e == null ? void 0 : e.label) || "").toLowerCase(), s = n.fields || [], c = [
    r,
    i,
    o,
    n.keywords || "",
    ...s.map((l) => l.value.toLowerCase())
  ].join(`
`);
  if (!t.every((l) => c.includes(l))) return { matched: !1 };
  if (t.every((l) => r.includes(l) || o.includes(l))) return { matched: !0 };
  for (const l of t) {
    const u = s.find((a) => a.value.toLowerCase().includes(l));
    if (u) {
      const a = u.value.trim();
      return { matched: !0, detail: `${u.label}: ${a.length > 48 ? `${a.slice(0, 47)}…` : a}` };
    }
    if (i.includes(l)) return { matched: !0, detail: n.detail };
  }
  return { matched: !0 };
}
function Ea(n, e, t) {
  const r = km(t), i = r.length > 0, o = new Map(e.map((u) => [u.key, u])), s = [];
  for (const u of n) {
    const { matched: a, detail: d } = Sm(u, u.group ? o.get(u.group) : void 0, r);
    a && s.push({ item: u, detail: d });
  }
  const c = new Set(s.map((u) => u.item.group).filter(Boolean)), l = i ? e.filter((u) => c.has(u.key) || u.label.toLowerCase().includes(t.trim().toLowerCase())) : e;
  return { hits: s, visibleGroups: l, hasQuery: i };
}
function Cm(n) {
  var a;
  const { hits: e, visibleGroups: t, hasQuery: r } = Ea(n.items, n.groups, n.query), i = [];
  n.query.trim();
  const o = n.items.filter((d) => d.pinned), s = n.items.filter((d) => !d.pinned), c = e.filter((d) => d.item.pinned), l = e.filter((d) => !d.item.pinned);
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
  for (const d of c) i.push({ kind: "item", hit: d });
  const u = /* @__PURE__ */ new Set();
  for (const d of t) {
    i.push({ kind: "group", group: d }), u.add(d.key);
    for (const f of l)
      f.item.group === d.key && i.push({ kind: "item", hit: f });
  }
  for (const d of l)
    (!d.item.group || !u.has(d.item.group)) && i.push({ kind: "item", hit: d });
  return i.length === 0 && (i.push({ kind: "empty" }), (n.emptyActionLabels || []).forEach((d, f) => {
    i.push({ kind: "action", label: d, actionIndex: f });
  })), i;
}
const Nm = ht.forwardRef(function({ itemId: e, label: t, box: r, iconSize: i, tabIndex: o, style: s, buttonRef: c, onActivate: l, onEscape: u, onTab: a }, d) {
  const f = ro(() => {
  }, !1), h = Q((m) => {
    c == null || c(m), typeof d == "function" ? d(m) : d && (d.current = m);
  }, [c, d]);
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
        m.key === "Escape" ? (m.preventDefault(), m.stopPropagation(), u()) : m.key === "Tab" && (m.preventDefault(), m.stopPropagation(), a(m.shiftKey));
      },
      children: /* @__PURE__ */ p(qa, { size: i, "aria-hidden": "true" })
    }
  );
});
function Tm({
  items: n,
  groups: e = [],
  mode: t = "expandable",
  triggerLabel: r = "Search",
  triggerIcon: i,
  leadingIcon: o,
  triggerVariant: s = "primary",
  triggerClassName: c,
  placeholder: l = "Search…",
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
  morph: V = !0,
  emptyTitle: J,
  emptyHint: ae,
  renderEmpty: le,
  emptyActions: ie,
  leadingActions: _,
  hideLeadingOnEmpty: B = !1,
  footerActions: K,
  fieldActions: me,
  multiple: A,
  open: ee,
  onOpenChange: ke,
  hideTrigger: ge = !1,
  anchorRef: Me,
  portalTarget: Be,
  renderTrigger: Le,
  renderItem: Ne,
  editRecord: H,
  onEditPendingChange: re,
  onEditExitTab: Z,
  highlightOnOpen: ve = !0,
  ref: Se
}) {
  const Ie = u !== void 0, Ae = Gr(), [gt, Ue] = ne(""), E = Ie ? u : gt, G = Q((g) => {
    Ie || Ue(g), a == null || a(g);
  }, [Ie, a]), fe = ee !== void 0, [Pe, we] = ne(!1), ue = fe ? ee : Pe, se = Q((g) => {
    fe || we(g), ke == null || ke(g);
  }, [fe, ke]), [Re, Qe] = ne(t === "inline"), dt = Ye(() => e.map((g) => g.key).join("\0"), [e]), ct = Ye(() => new Set(dt ? dt.split("\0") : []), [dt]), [j, de] = ne(() => b ? ct : /* @__PURE__ */ new Set()), [He, De] = ne(!1), [$e, Yt] = ne(0), un = S(!1), Zt = S(null), Jt = S(null), We = Q((g, M = "keyboard") => {
    un.current = M === "pointer", Yt(g);
  }, []), tt = S(null), kt = S(null), St = S(null), lt = S(null), en = S(null), zt = S(0), Ut = Wo(), Kt = Pr(), $ = ui(), X = es(), Te = sd(), Xe = tl(), Ce = Dc(), nt = ut(), Ze = Je ? Math.max(32, Y(32, 44, nt)) : 20, pt = Je ? Math.max(16, Y(16, 20, nt)) : 14, At = 8 + (((me == null ? void 0 : me.length) || 0) + (E ? 1 : 0)) * (Ce.box + 2), [mt, _t] = ne({ top: 0, left: 0, maxH: 288, ready: !1 }), [Fr, D] = ne(0);
  Hc({
    anchorRef: Me ?? tt,
    panelRef: lt,
    open: ue,
    maxHeight: L,
    anchorRectRef: en,
    onPosition: (g) => _t({ top: g.top, left: g.left, maxH: g.maxH, ready: g.ready })
  }), ce(() => {
    const g = (Me == null ? void 0 : Me.current) ?? tt.current;
    !ue || !g || D(g.getBoundingClientRect().width);
  }, [ue, Re, Me]);
  const [he, ye] = ne(!1);
  ce(() => {
    ue && ye(!0);
  }, [ue]);
  const _e = no({
    visible: ue,
    morph: V,
    anchor: () => {
      var g;
      return ((g = (Me == null ? void 0 : Me.current) ?? tt.current) == null ? void 0 : g.getBoundingClientRect()) ?? null;
    },
    ref: lt,
    cloneOnUnmount: !0,
    onClosed: () => ye(!1)
  });
  ce(() => {
    var M;
    if (!he) return;
    const g = (M = lt.current) == null ? void 0 : M.querySelector("[data-search-scroller]");
    if (g)
      return Uo(g);
  }, [he]);
  const je = (ie || []).map(
    (g) => typeof g.label == "function" ? g.label(E) : g.label
  ), xe = Ye(
    () => Cm({
      items: n,
      groups: e,
      /* show-all mode: the query only moves the highlight, every option stays
         in the list (the old I/E + D/N autocomplete contract). */
      query: R ? "" : E,
      browseGroups: y || b || v,
      browseAll: C,
      expandedGroups: j,
      emptyActionLabels: je
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [n, e, E, R, y, b, v, C, j, je.join("\0")]
  ), qe = Ye(
    () => (_ || []).map((g, M) => ({
      kind: "action",
      label: typeof g.label == "function" ? g.label(E) : g.label,
      actionIndex: M,
      source: "leading"
    })),
    [_, E]
  ), Ke = Ye(
    () => (K || []).map((g, M) => ({
      kind: "action",
      label: typeof g.label == "function" ? g.label(E) : g.label,
      actionIndex: M,
      source: "footer"
    })),
    [K, E]
  ), $t = xe.some((g) => g.kind === "empty"), dn = qe.length > 0 && !(B && $t), ze = dn ? qe.length : 0, Nt = Ye(
    () => [...dn ? qe : [], ...xe, ...Ke],
    [dn, qe, xe, Ke]
  ), Ot = !!f || v && !E.trim(), yt = Ye(
    () => Nt.map((g, M) => ({ row: g, index: M })).filter((g) => !(g.row.kind === "empty" || g.row.kind === "item" && g.row.hidden || g.row.kind === "group" && !Ot)),
    [Nt, Ot]
  ), fn = (v || b) && !E.trim(), Mn = ue && $e >= 0 && yt.some((g) => g.index === $e) ? `${Ae}-opt-${$e}` : void 0, Tt = !!A, hn = Ye(
    () => n.filter((g) => g.checkable !== !1).map((g) => g.id),
    [n]
  ), zn = Ye(() => E.trim() ? Ea(n, e, E).hits.filter((g) => g.item.checkable !== !1).map((g) => g.item.id) : hn, [n, e, E, hn]), jt = Ye(() => new Set(zn), [zn]), rt = Uc({
    mode: (A == null ? void 0 : A.mode) ?? "draft",
    selectedIds: (A == null ? void 0 : A.selectedIds) ?? Xc,
    itemIds: hn,
    visibleIds: zn,
    max: A == null ? void 0 : A.max,
    disabledIds: A == null ? void 0 : A.disabledIds,
    indicator: A == null ? void 0 : A.indicator,
    onCommit: A == null ? void 0 : A.onCommit,
    onDraftChange: A == null ? void 0 : A.onDraftChange,
    onToggle: A == null ? void 0 : A.onToggle
  }), Yn = S(rt.reset);
  Yn.current = rt.reset;
  const fo = typeof (A == null ? void 0 : A.commitLabel) == "function" ? A.commitLabel(rt.count) : (A == null ? void 0 : A.commitLabel) ?? `Select ${rt.count}`, [Wt, Br] = ne(null), tn = S(null), Hr = S(!0), mn = S(re);
  mn.current = re, ce(() => (Hr.current = !0, () => {
    var g;
    Hr.current = !1, tn.current && (tn.current = null, (g = mn.current) == null || g.call(mn, !1));
  }), []);
  const Kr = S(/* @__PURE__ */ new Map()), sr = S(null), [nn, Jn] = ne({}), [An, mi] = ne(null), gi = Ye(
    () => new Set((A == null ? void 0 : A.disabledIds) ?? []),
    [A == null ? void 0 : A.disabledIds]
  ), Un = Q((g) => !!g.disabled || Tt && gi.has(g.id), [Tt, gi]), wn = Q((g) => {
    if (!g || g.kind !== "item" || g.hidden) return null;
    const M = g.hit.item;
    if (!vm(M) || Un(M)) return null;
    const W = xm(M, H);
    return W ? { item: M, action: W } : null;
  }, [H, Un]), On = Ye(() => {
    if (!H || Wt) return [];
    const g = [];
    return xe.forEach((M, W) => {
      const q = wn(M);
      q && g.push({ item: q.item, rowIndex: ze + W, action: q.action });
    }), g;
  }, [H, Wt, xe, ze, wn]), cr = Ye(
    () => Je ? On : On.filter((g) => g.rowIndex === $e),
    [On, $e]
  ), Fn = Q(() => {
    const g = lt.current;
    if (!g) return;
    const M = g.getBoundingClientRect(), W = g.querySelector("[data-search-scroller]"), q = (W == null ? void 0 : W.getBoundingClientRect()) ?? M;
    let oe = q.top;
    for (const et of g.querySelectorAll("[data-sticky-header]"))
      for (const ft of Array.from(et.children)) {
        const It = ft.getBoundingClientRect();
        It.height > 0 && It.top <= q.top + 1 && It.bottom > oe && It.bottom < q.bottom && (oe = Math.min(It.bottom, q.bottom));
      }
    const Ee = {
      top: Math.round(Math.max(0, oe - M.top)),
      right: Math.round(Math.max(0, M.right - q.right)),
      bottom: Math.round(Math.max(0, M.bottom - q.bottom)),
      left: Math.round(Math.max(0, q.left - M.left))
    };
    mi((et) => JSON.stringify(et) === JSON.stringify(Ee) ? et : Ee);
    const it = new Set(cr.map((et) => et.item.id)), Ve = {};
    for (const et of On) {
      if (!it.has(et.item.id)) continue;
      const ft = g.querySelector(`[data-search-row="${et.rowIndex}"]`);
      if (!ft) continue;
      const It = ft.querySelector("[data-search-edit-slot]"), Bt = ft.getBoundingClientRect(), Rn = It ? It.getBoundingClientRect() : null, gn = Rn ?? {
        top: Bt.top + (Bt.height - Ze) / 2,
        bottom: Bt.top + (Bt.height + Ze) / 2,
        left: Bt.right - Ze - 4,
        width: Ze,
        height: Ze
      };
      gn.bottom <= oe || gn.top >= q.bottom || (Ve[et.item.id] = {
        top: Math.round(gn.top - M.top),
        left: Math.round(gn.left - M.left),
        width: Math.round(Rn ? gn.width : Ze),
        height: Math.round(Rn ? gn.height : Ze)
      });
    }
    Jn((et) => JSON.stringify(et) === JSON.stringify(Ve) ? et : Ve);
  }, [On, cr, Ze]);
  st(() => {
    !ue || Wt || !H || Fn();
  }, [ue, Wt, H, Fn, xe, j, $e, E, mt.ready, mt.left, mt.top, n, rt.count]), ce(() => {
    var oe, Ee;
    if (!ue || Wt || !H) return;
    const g = (oe = lt.current) == null ? void 0 : oe.querySelector("[data-search-scroller]");
    if (!g) return;
    let M = 0;
    const W = () => {
      M || (M = requestAnimationFrame(() => {
        M = 0, Fn();
      }));
    };
    g.addEventListener("scroll", W, { passive: !0 }), window.addEventListener("resize", W);
    let q = null;
    if (typeof ResizeObserver < "u") {
      q = new ResizeObserver(W), q.observe(g);
      for (const it of ((Ee = lt.current) == null ? void 0 : Ee.querySelectorAll("[data-search-group-items]")) ?? [])
        q.observe(it);
    }
    return () => {
      g.removeEventListener("scroll", W), window.removeEventListener("resize", W), q == null || q.disconnect(), M && cancelAnimationFrame(M);
    };
  }, [ue, Wt, H, Fn, j]);
  const In = Q(() => {
    const g = (Me == null ? void 0 : Me.current) ?? tt.current;
    if (!g) return null;
    const M = [];
    kt.current && M.push(kt.current), M.push(...Array.from(g.querySelectorAll("[data-search-input], input, textarea, [data-search-trigger]")));
    for (const W of M) {
      if (!W.isConnected || W.getAttribute("tabindex") === "-1" || W.closest('[inert], [hidden], [aria-hidden="true"]')) continue;
      const q = W.ownerDocument.defaultView;
      if (q) {
        const oe = q.getComputedStyle(W);
        if (oe.display === "none" || oe.visibility === "hidden") continue;
      }
      return W;
    }
    return null;
  }, [Me]), z = Q(() => {
    var g;
    (g = In()) == null || g.focus({ preventScroll: !0 });
  }, [In]), U = Q((g) => {
    var it;
    if (tn.current) return;
    const M = xe.find((Ve) => Ve.kind === "item" && !Ve.hidden && Ve.hit.item.id === g), W = wn(M);
    if (!W) return;
    const { item: q, action: oe } = W;
    tn.current = g, Br(g), (it = mn.current) == null || it.call(mn, !0);
    let Ee;
    try {
      Ee = Promise.resolve(oe.open());
    } catch {
      Ee = Promise.resolve("unavailable");
    }
    Ee.catch(() => "unavailable").then(() => {
      var Bt, Rn, gn;
      if (!Hr.current) return;
      tn.current = null, Br(null), (Bt = mn.current) == null || Bt.call(mn, !1);
      const Ve = ((Rn = (Me == null ? void 0 : Me.current) ?? tt.current) == null ? void 0 : Rn.ownerDocument) ?? document, et = Ve.activeElement, ft = et instanceof Element ? et : null;
      (!ft || ft === Ve.body || ft === Ve.documentElement || !!((gn = ft.closest) != null && gn.call(ft, '[role="dialog"], [data-search-panel], [data-search-edit-layer]'))) && z();
    });
  }, [xe, wn, z, Me]), pe = Q((g) => {
    const M = Kr.current.get(g);
    return !M || !M.isConnected ? !1 : (M.focus({ preventScroll: !0 }), !0);
  }, []), Oe = Q(() => {
    z();
  }, [z]), Ge = Q((g) => {
    if (Z) {
      Z(g);
      return;
    }
    const M = In();
    if (M) {
      const W = Zr(M), q = g ? W.prev[0] : W.next[0];
      q ? q.focus() : M.blur();
    }
  }, [Z, In]), Fe = Q((g = !0) => {
    var M;
    tn.current || (se(!1), t === "expandable" && ((M = kt.current) == null || M.blur(), Qe(!1), g && requestAnimationFrame(() => {
      Na(tt.current) && Ta(tt.current, St.current);
    })), fe || G(""), We(0), de(b ? ct : /* @__PURE__ */ new Set()), h == null || h());
  }, [t, h, G, b, ct, fe, se]);
  ce(() => {
    if (E.trim() || !b) {
      de((g) => g.size ? /* @__PURE__ */ new Set() : g);
      return;
    }
    de((g) => g.size === ct.size && [...ct].every((M) => g.has(M)) ? g : ct);
  }, [E, b, ct]);
  const bt = S(!1), Et = S(!1);
  st(() => {
    if (!ue) {
      bt.current = !1, Et.current = !1, De(!1), b || de((oe) => oe.size ? /* @__PURE__ */ new Set() : oe);
      return;
    }
    if (bt.current || !v || E.trim()) return;
    const g = k ? [k] : [...(A == null ? void 0 : A.selectedIds) ?? []], M = new Set(g), W = M.size ? e.filter((oe) => n.some((Ee) => Ee.group === oe.key && M.has(Ee.id))).map((oe) => oe.key) : [];
    if (W.length === 0) {
      bt.current = !0;
      return;
    }
    const q = x === "single" ? W.slice(0, 1) : W;
    if (!q.every((oe) => j.has(oe))) {
      Et.current = !0, De(!0), de(new Set(q));
      return;
    }
    if (ve && k) {
      const oe = Nt.findIndex((Ee) => Ee.kind === "item" && Ee.hit.item.id === k);
      oe >= 0 && We(oe);
    }
    bt.current = !0;
  }, [ue, v, E, e, n, k, A == null ? void 0 : A.selectedIds, x, j, Nt, ve, We, b]);
  const Ft = Q((g) => {
    de((M) => {
      const W = new Set(M);
      return W.has(g) ? W.delete(g) : (x === "single" && W.clear(), W.add(g)), W;
    });
  }, [x]), rn = Q(() => {
    var M;
    if (ue) {
      (M = kt.current) == null || M.focus();
      return;
    }
    if (Yn.current(), t === "expandable" && !Re) {
      const W = tt.current;
      if (W) {
        const q = W.style.transition, oe = W.style.width;
        W.style.transition = "none", W.style.width = `${O}px`;
        const Ee = W.getBoundingClientRect();
        en.current = { left: Ee.left, top: Ee.top, width: Ee.width, height: Ee.height }, W.style.width = oe, W.offsetWidth, W.style.transition = q, window.clearTimeout(zt.current), zt.current = window.setTimeout(() => {
          en.current = null;
        }, Vt + 80);
      }
    }
    Qe(!0), se(!0);
    const g = k ? xe.findIndex((W) => W.kind === "item" && W.hit.item.id === k) : -1;
    We(g >= 0 ? ze + g : ve ? ze : -1);
  }, [ue, t, Re, O, ze, xe, k, ve]);
  ce(() => () => {
    window.clearTimeout(zt.current), en.current = null;
  }, []), ce(() => {
    ue || (Zt.current = null), Jt.current = null;
  }, [ue, E]), st(() => {
    var g;
    t !== "expandable" || !Re || !ue || !N || (g = kt.current) == null || g.focus({ preventScroll: !0 });
  }, [t, Re, ue, N]);
  const _r = S(Fe);
  _r.current = Fe;
  const yi = ue && !ge && (t === "inline" || Re);
  ce(() => {
    var q;
    if (!yi) return;
    const g = ((q = tt.current) == null ? void 0 : q.ownerDocument) ?? document, M = g.defaultView;
    if (!M) return;
    const W = (oe) => {
      if (oe.key !== "Escape" || oe.defaultPrevented || tn.current) return;
      const Ee = oe.target, it = g.activeElement, Ve = (ft) => {
        var It, Bt;
        return !!ft && (ft instanceof Element || ft.nodeType === 1) && (((It = ft.closest) == null ? void 0 : It.call(ft, "[data-search-edit]")) || ((Bt = sr.current) == null ? void 0 : Bt.contains(ft)));
      };
      if (Ve(it) || Ve(Ee)) return;
      const et = (ft) => {
        var It, Bt;
        return !!ft && (((It = tt.current) == null ? void 0 : It.contains(ft)) || ((Bt = lt.current) == null ? void 0 : Bt.contains(ft)));
      };
      !et(it) && !et(Ee) || (oe.preventDefault(), oe.stopImmediatePropagation(), _r.current());
    };
    return M.addEventListener("keydown", W, !0), () => M.removeEventListener("keydown", W, !0);
  }, [yi]), ce(() => {
    var W;
    if (!ue) return;
    const g = ((W = tt.current) == null ? void 0 : W.ownerDocument) ?? Ut;
    if (!g) return;
    const M = (q) => {
      var Ee, it, Ve, et;
      if (tn.current) return;
      const oe = ((Ee = q.composedPath) == null ? void 0 : Ee.call(q)[0]) ?? q.target;
      !oe || typeof oe.nodeType != "number" || (it = tt.current) != null && it.contains(oe) || (Ve = lt.current) != null && Ve.contains(oe) || (et = Me == null ? void 0 : Me.current) != null && et.contains(oe) || Fe(!1);
    };
    return g.addEventListener("pointerdown", M, !0), () => g.removeEventListener("pointerdown", M, !0);
  }, [ue, Fe, Ut, Me]);
  const lr = Q((g) => {
    var M;
    if (!tn.current) {
      if (g.kind === "item" ? Zt.current = g.hit.item.id : (g.kind === "group" || g.kind === "action") && (Zt.current = null), g.kind === "group") {
        if (Tt) {
          const W = (M = A == null ? void 0 : A.groupToken) == null ? void 0 : M.call(A, g.group.key);
          if (W) {
            rt.canToggle(W) && rt.toggle(W);
            return;
          }
          const q = n.filter((oe) => oe.group === g.group.key && oe.checkable !== !1 && jt.has(oe.id) && !rt.isDisabled(oe.id)).map((oe) => oe.id);
          q.length && rt.toggleGroup(q);
          return;
        }
        f ? (f(g.group), m && Fe()) : Ot && Ft(g.group.key);
        return;
      }
      if (g.kind === "item") {
        if (Tt) {
          if (rt.canToggle(g.hit.item.id)) {
            const W = yt.findIndex((oe) => oe.row === g), q = (oe) => {
              const Ee = yt[oe];
              return (Ee == null ? void 0 : Ee.row.kind) === "item" ? Ee.row.hit.item.id : null;
            };
            Jt.current = W < 0 ? null : { up: q(W - 1), down: q(W + 1) }, rt.toggle(g.hit.item.id), We(-1, "keyboard");
          }
          return;
        }
        d(g.hit.item), m && Fe();
        return;
      }
      if (g.kind === "action") {
        const W = g.source === "leading" ? _ : g.source === "footer" ? K : ie, q = W == null ? void 0 : W[g.actionIndex];
        q && q.onClick(E), m && Fe();
      }
    }
  }, [Fe, m, ie, K, Ot, n, _, A, Tt, yt, d, f, E, rt, We, Ft, jt]), ho = (g) => {
    if (yt.length === 0) return;
    const M = Jt.current, W = g === 1 ? M == null ? void 0 : M.down : M == null ? void 0 : M.up;
    if (W != null) {
      const it = yt.find(
        (Ve) => Ve.row.kind === "item" && Ve.row.hit.item.id === W
      );
      if (it) {
        Jt.current = null, We(it.index);
        return;
      }
    }
    let q = $e;
    if (q < 0 && Zt.current) {
      const it = yt.find(
        (Ve) => Ve.row.kind === "item" && Ve.row.hit.item.id === Zt.current
      );
      it && (q = it.index);
    }
    const oe = yt.findIndex((it) => it.index === q), Ee = oe < 0 ? 0 : (oe + g + yt.length) % yt.length;
    We(yt[Ee].index);
  };
  Cc(Se, () => ({
    moveHighlight: ho,
    activateHighlighted: () => {
      if (un.current) return !1;
      const g = $e >= 0 ? Nt[$e] : void 0;
      return g ? (lr(g), We(-1, "keyboard"), !0) : !1;
    },
    close: Fe,
    selectAll: () => {
      Tt && rt.setAll(!0);
    },
    setSelection: (g) => {
      rt.reset(g);
    },
    editHighlighted: () => {
      if (tn.current) return !1;
      const g = wn($e >= 0 ? Nt[$e] : void 0);
      return g ? (U(g.item.id), !0) : !1;
    },
    focusEditHighlighted: () => {
      const g = wn($e >= 0 ? Nt[$e] : void 0);
      return g ? pe(g.item.id) : !1;
    },
    isEditing: () => !!tn.current
  }), [Nt, $e, lr, Fe, wn, U, pe]);
  const xs = (g) => {
    if (!tn.current) {
      if (H && g.key === "F2" && ue) {
        if (an(g)) return;
        g.preventDefault(), g.stopPropagation();
        const M = wn($e >= 0 ? Nt[$e] : void 0);
        M && pe(M.item.id);
        return;
      }
      if (H && g.key === "Enter" && g.altKey && ue) {
        if (an(g)) return;
        g.preventDefault(), g.stopPropagation();
        const M = wn($e >= 0 ? Nt[$e] : void 0);
        M && U(M.item.id);
        return;
      }
      if (Tt && (g.metaKey || g.ctrlKey) && g.key.toLowerCase() === "a") {
        g.preventDefault(), g.stopPropagation(), rt.setAll(!0);
        return;
      }
      if (g.key === "ArrowDown")
        g.preventDefault(), ue ? ho(1) : rn();
      else if (g.key === "ArrowUp")
        g.preventDefault(), ho(-1);
      else if ((g.key === "ArrowRight" || g.key === "ArrowLeft") && v && ue && !E.trim()) {
        const M = Nt[$e];
        if ((M == null ? void 0 : M.kind) === "group") {
          const W = j.has(M.group.key);
          (g.key === "ArrowRight" || W) && (g.preventDefault(), Ft(M.group.key));
        } else if ((M == null ? void 0 : M.kind) === "item" && g.key === "ArrowLeft" && M.hit.item.group) {
          g.preventDefault();
          const W = M.hit.item.group;
          j.has(W) && Ft(W);
          const q = Nt.findIndex((oe) => oe.kind === "group" && oe.group.key === W);
          q >= 0 && We(q);
        }
      } else if (g.key === "Enter") {
        if (g.preventDefault(), an(g)) return;
        const M = Nt[$e] ?? Nt[0];
        M && lr(M);
      } else g.key === "Escape" && (g.preventDefault(), Fe());
    }
  }, ws = (g) => {
    tn.current || t === "expandable" && !Re || (G(g), ue || se(!0));
  };
  ce(() => {
    if (R) {
      const M = E.trim().toLowerCase();
      if (!M) {
        const q = k ? xe.findIndex((oe) => oe.kind === "item" && oe.hit.item.id === k) : -1;
        We(q >= 0 ? ze + q : -1);
        return;
      }
      const W = xe.findIndex((q) => q.kind === "item" && q.hit.item.label.toLowerCase().includes(M));
      We(W >= 0 ? ze + W : -1);
      return;
    }
    if (fe) {
      const M = E.trim().toLowerCase();
      if (!!M && n.some((q) => q.id.toLowerCase() === M || q.label.toLowerCase() === M)) {
        We(-1);
        return;
      }
      if (!Tt) {
        const q = xe.findIndex((oe) => oe.kind === "item" && oe.hit.item.tone !== "create");
        if (q >= 0) {
          We(ze + q);
          return;
        }
      }
    }
    const g = xe.findIndex((M) => M.kind === "item");
    We(g >= 0 ? ze + g : ze);
  }, [E]), ce(() => {
    if (!ue || E.trim()) return;
    const g = k ? xe.findIndex((M) => M.kind === "item" && M.hit.item.id === k) : -1;
    We(g >= 0 ? ze + g : ve ? ze : -1);
  }, [ue]), st(() => {
    ue && Yn.current();
  }, [ue]);
  const ks = (g) => /* @__PURE__ */ I("span", { className: "absolute right-1 top-1/2 -translate-y-1/2 flex items-center gap-0.5", children: [
    me == null ? void 0 : me.map((M) => /* @__PURE__ */ p(
      "button",
      {
        type: "button",
        "aria-label": M.label,
        title: M.label,
        tabIndex: Re ? 0 : -1,
        onMouseDown: (W) => W.preventDefault(),
        onClick: () => {
          M.onClick(E, { close: Fe }), M.keepOpen || Fe();
        },
        style: { width: Ce.box, height: Ce.box },
        className: "flex items-center justify-center rounded text-zinc-400 hover:text-zinc-700",
        "data-search-field-action": M.key,
        children: /* @__PURE__ */ p(
          "span",
          {
            style: { width: Ce.icon, height: Ce.icon },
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
        tabIndex: Re ? 0 : -1,
        onMouseDown: (M) => M.preventDefault(),
        onClick: g,
        style: { width: Ce.box, height: Ce.box },
        className: "ui-icon-btn flex items-center justify-center rounded",
        children: /* @__PURE__ */ p(ir, { size: Ce.icon })
      }
    )
  ] }), Ss = i === void 0 ? /* @__PURE__ */ p(Xr, { className: "w-3.5 h-3.5" }) : i, Cs = o === void 0 ? Ss : o, bi = Cs ? /* @__PURE__ */ p(
    "span",
    {
      "data-search-field-icon": !0,
      className: "ui-icon absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none flex items-center justify-center [&>svg]:w-full [&>svg]:h-full",
      style: { width: Ce.icon, height: Ce.icon },
      children: Cs
    }
  ) : null, Ia = /* @__PURE__ */ I("div", { className: "relative w-full", children: [
    bi,
    /* @__PURE__ */ p(
      "input",
      {
        ref: kt,
        value: E,
        "data-search-input": !0,
        role: "combobox",
        "aria-expanded": ue && !Wt,
        "aria-controls": `${Ae}-listbox`,
        "aria-activedescendant": Wt ? void 0 : Mn,
        "aria-autocomplete": "list",
        "aria-keyshortcuts": H ? "Alt+Enter F2" : void 0,
        onChange: (g) => ws(g.target.value),
        onFocus: () => {
          y && rn();
        },
        onClick: () => {
          y && rn();
        },
        onKeyDown: xs,
        placeholder: l,
        style: { paddingRight: At },
        className: `${ti("sm")} w-full ${bi ? "pl-8" : ""}`
      }
    ),
    ks(() => {
      G(""), ue || rn();
    })
  ] }), Ra = /* @__PURE__ */ I("div", { className: "absolute inset-0", children: [
    bi,
    /* @__PURE__ */ p(
      "input",
      {
        ref: kt,
        value: E,
        "data-search-input": !0,
        role: "combobox",
        "aria-expanded": ue && !Wt,
        "aria-controls": `${Ae}-listbox`,
        "aria-activedescendant": Wt ? void 0 : Mn,
        "aria-autocomplete": "list",
        "aria-keyshortcuts": H ? "Alt+Enter F2" : void 0,
        onChange: (g) => ws(g.target.value),
        onFocus: () => {
          y && Re && rn();
        },
        onClick: () => {
          y && Re && rn();
        },
        onKeyDown: xs,
        placeholder: l,
        tabIndex: Re ? 0 : -1,
        style: { paddingRight: At },
        className: `${ti("sm")} h-full w-full ${bi ? "pl-8" : ""}`
      }
    ),
    ks(() => {
      G(""), !ue && Re && rn();
    })
  ] });
  ce(() => {
    if (!ue || un.current) return;
    const g = lt.current;
    Ln(
      g == null ? void 0 : g.querySelector(`[data-search-row="${$e}"]`),
      "nearest",
      (g == null ? void 0 : g.querySelector("[data-search-scroller]")) ?? null
    );
  }, [ue, $e]);
  const po = S(xe);
  po.current = xe;
  const Ns = S(k);
  Ns.current = k;
  const Ts = S(A == null ? void 0 : A.selectedIds);
  Ts.current = A == null ? void 0 : A.selectedIds, st(() => {
    if (!ue || !Et.current || !He) return;
    const g = lt.current;
    if (!g) return;
    const M = k ? [k] : [...(A == null ? void 0 : A.selectedIds) ?? []];
    if (!M.length) {
      Et.current = !1;
      return;
    }
    const W = new Set(M), q = xe.findIndex((Ee) => Ee.kind === "item" && W.has(Ee.hit.item.id));
    if (q < 0) {
      Et.current = !1;
      return;
    }
    const oe = g.querySelector(`[data-search-row="${ze + q}"]`);
    oe && (Ln(oe, "center", g.querySelector("[data-search-scroller]") ?? null), Et.current = !1);
  }, [ue, j, xe, k, A == null ? void 0 : A.selectedIds, He, ze]), st(() => {
    He && De(!1);
  }, [He]);
  const Es = Yc({
    open: ue,
    block: "center",
    ready: mt.ready,
    scroller: () => {
      var g;
      return ((g = lt.current) == null ? void 0 : g.querySelector("[data-search-scroller]")) ?? null;
    },
    row: () => {
      var W;
      let g = -1;
      const M = Ns.current;
      if (M)
        g = po.current.findIndex((q) => q.kind === "item" && q.hit.item.id === M);
      else {
        const q = Ts.current;
        if (q && q.length) {
          const oe = new Set(q);
          g = po.current.findIndex((Ee) => Ee.kind === "item" && oe.has(Ee.hit.item.id));
        }
      }
      return g < 0 ? null : ((W = lt.current) == null ? void 0 : W.querySelector(`[data-search-row="${g}"]`)) ?? null;
    }
  }), mo = (g, M, W = !1) => {
    const q = $e === M, oe = !Tt && k !== void 0 && g.hit.item.id === k, Ee = Tt ? rt.isSelected(g.hit.item.id) : oe, it = Un(g.hit.item), Ve = Tt && !rt.canToggle(g.hit.item.id), et = g.hit.item.tone === "create" ? P === "light" ? { background: q ? "#d1fae5" : "#ecfdf5", color: q ? "#065f46" : "#047857" } : { background: q ? "rgba(6, 95, 70, 0.7)" : "rgba(6, 78, 59, 0.4)", color: q ? "#d1fae5" : "#6ee7b7" } : void 0, It = !!H && g.hit.item.tone !== "create" && g.hit.item.checkable !== !1 && !it ? /* @__PURE__ */ p(
      "span",
      {
        "data-search-edit-slot": !0,
        "aria-hidden": "true",
        className: "pointer-events-none inline-flex shrink-0",
        style: { width: Ze, height: Ze }
      }
    ) : void 0;
    return /* @__PURE__ */ I(
      "button",
      {
        type: "button",
        role: "option",
        id: `${Ae}-opt-${M}`,
        "aria-selected": Ee,
        "aria-disabled": Ve ? !0 : void 0,
        tabIndex: -1,
        "data-search-item": g.hit.item.id,
        "data-search-row": M,
        "data-search-create": g.hit.item.tone === "create" ? "" : void 0,
        onMouseDown: (Bt) => Bt.preventDefault(),
        onMouseEnter: () => We(M, "pointer"),
        onClick: () => lr(g),
        style: { ...X, ...W ? Te : null, ...g.hit.item.rowStyle, ...et },
        className: `w-full text-left rounded flex items-center gap-2 outline-none cursor-pointer select-none ${$.itemDefault} ${g.hit.item.rowClassName ?? ""} ${oe ? "ui-item-selected" : ""} ${q ? "ui-item-highlighted" : ""} ${it ? "opacity-30 pointer-events-none" : Ve ? "opacity-50" : ""}`,
        children: [
          Tt && g.hit.item.checkable !== !1 && /* @__PURE__ */ p(_i, { checked: Ee, disabled: it || Ve, indicator: A == null ? void 0 : A.indicator }),
          Ne ? /* @__PURE__ */ I(vt, { children: [
            /* @__PURE__ */ p("span", { className: "flex min-w-0 flex-1 items-center gap-2", children: Ne(g.hit.item, { checked: Ee, disabled: it }) }),
            It
          ] }) : /* @__PURE__ */ I(vt, { children: [
            g.hit.item.icon && /* @__PURE__ */ p("span", { className: `${$.icon} shrink-0`, children: g.hit.item.icon }),
            /* @__PURE__ */ p("span", { className: "flex-1 truncate", children: g.hit.item.label }),
            It,
            (g.hit.detail || g.hit.item.detail) && /* @__PURE__ */ p("span", { className: "shrink-0 max-w-[55%] truncate text-[10px] text-zinc-400", children: g.hit.detail || g.hit.item.detail }),
            oe && /* @__PURE__ */ p(Lr, { className: "ui-icon w-3.5 h-3.5 shrink-0", "aria-hidden": !0 })
          ] })
        ]
      },
      `item:${g.hit.item.id}`
    );
  }, Da = (g, M) => {
    var As;
    const W = j.has(g.group.key), q = v && !E.trim(), oe = Ot, Ee = oe && $e === M, it = Tt ? n.filter((Ct) => Ct.group === g.group.key && jt.has(Ct.id) && Ct.checkable !== !1) : [], Ve = it.filter((Ct) => !rt.isDisabled(Ct.id)).map((Ct) => Ct.id), et = Tt ? (As = A == null ? void 0 : A.groupToken) == null ? void 0 : As.call(A, g.group.key) : void 0, ft = !!et && rt.isSelected(et), It = ft ? "all" : Ve.length > 0 ? rt.groupState(Ve) : "none", Bt = ft ? it.length : it.reduce((Ct, La) => Ct + (rt.isSelected(La.id) ? 1 : 0), 0), Rn = Tt && /* @__PURE__ */ p(
      "button",
      {
        type: "button",
        tabIndex: -1,
        "aria-label": `Select all ${g.group.label}`,
        onMouseDown: (Ct) => Ct.preventDefault(),
        onClick: (Ct) => {
          Ct.stopPropagation(), et ? rt.toggle(et) : Ve.length && rt.toggleGroup(Ve);
        },
        className: `shrink-0 flex items-center justify-center rounded ${et || Ve.length ? "cursor-pointer" : "cursor-not-allowed"}`,
        children: /* @__PURE__ */ p(
          _i,
          {
            checked: It === "all",
            indeterminate: It === "some",
            disabled: !et && Ve.length === 0,
            indicator: A == null ? void 0 : A.indicator
          }
        )
      }
    ), gn = Tt ? /* @__PURE__ */ I("span", { className: `shrink-0 tabular-nums text-[10px] ${oe ? "text-[color:var(--ui-text-faint)]" : "opacity-70"}`, children: [
      Bt,
      "/",
      it.length
    ] }) : g.group.count !== void 0 && /* @__PURE__ */ p("span", { className: `shrink-0 tabular-nums ${oe ? "text-[10px] text-[color:var(--ui-text-faint)]" : "opacity-70"}`, children: g.group.count });
    return oe ? /* @__PURE__ */ p("div", { "data-sticky-header": !0, children: /* @__PURE__ */ I(
      "div",
      {
        role: "option",
        id: `${Ae}-opt-${M}`,
        "aria-selected": !1,
        "aria-expanded": q ? W : void 0,
        "data-search-group": g.group.key,
        "data-search-row": M,
        onMouseDown: (Ct) => Ct.preventDefault(),
        onMouseEnter: () => We(M, "pointer"),
        onClick: () => {
          q && Ft(g.group.key);
        },
        style: X,
        className: `w-full rounded flex items-center gap-1 outline-none select-none font-medium ${$.itemDefault} ${Ee ? "ui-item-highlighted" : ""}`,
        children: [
          Rn,
          /* @__PURE__ */ I(
            "button",
            {
              type: "button",
              tabIndex: -1,
              onMouseDown: (Ct) => Ct.preventDefault(),
              onClick: (Ct) => {
                Ct.stopPropagation(), lr(g);
              },
              className: "flex w-auto min-w-0 max-w-full cursor-pointer items-center gap-2 text-left",
              children: [
                g.group.icon && /* @__PURE__ */ p("span", { className: `${$.icon} shrink-0`, children: g.group.icon }),
                /* @__PURE__ */ p("span", { className: "truncate", children: g.group.label })
              ]
            }
          ),
          /* @__PURE__ */ p("span", { className: "min-w-0 flex-1" }),
          gn,
          q && /* @__PURE__ */ p(
            "button",
            {
              type: "button",
              tabIndex: -1,
              "aria-label": `${W ? "Collapse" : "Expand"} ${g.group.label}`,
              "aria-expanded": W,
              onMouseDown: (Ct) => Ct.preventDefault(),
              onClick: (Ct) => {
                Ct.stopPropagation(), Ft(g.group.key);
              },
              style: { width: Ce.box, height: Ce.box },
              className: "shrink-0 flex cursor-pointer items-center justify-center rounded text-[color:var(--ui-text-muted)] hover:text-[color:var(--ui-text)]",
              children: /* @__PURE__ */ p(
                Sn,
                {
                  size: Ce.icon,
                  className: `transition-transform duration-200 ${W ? "rotate-180" : ""}`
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
        style: Xe,
        className: "w-full flex items-center gap-2 select-none font-semibold uppercase tracking-wider ui-label",
        children: [
          Rn,
          g.group.icon && /* @__PURE__ */ p("span", { className: `${$.icon} shrink-0`, children: g.group.icon }),
          /* @__PURE__ */ p("span", { className: "flex-1 truncate", children: g.group.label }),
          gn
        ]
      }
    ) }, `group:${g.group.key}`);
  }, go = (g, M) => {
    var oe;
    const W = $e === M, q = g.source === "leading" ? _ : g.source === "footer" ? K : ie;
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
        onMouseDown: (Ee) => Ee.preventDefault(),
        onMouseEnter: () => We(M, "pointer"),
        onClick: () => lr(g),
        style: X,
        className: `w-full text-left rounded flex items-center gap-2 outline-none cursor-pointer select-none ${$.itemDefault} ${W ? "ui-item-highlighted" : ""}`,
        children: [
          /* @__PURE__ */ p("span", { className: `${$.icon} shrink-0`, children: ((oe = q == null ? void 0 : q[g.actionIndex]) == null ? void 0 : oe.icon) || /* @__PURE__ */ p(Zi, { className: "w-3.5 h-3.5" }) }),
          /* @__PURE__ */ p("span", { className: "flex-1 truncate", children: g.label })
        ]
      },
      `${g.source || "empty"}:${g.actionIndex}`
    );
  }, $a = () => /* @__PURE__ */ p("div", { className: "px-3 py-3 text-center", "data-search-empty": !0, children: le ? le({ query: E, close: Fe }) : /* @__PURE__ */ I(vt, { children: [
    /* @__PURE__ */ p("div", { className: "mx-auto mb-1.5 flex h-7 w-7 items-center justify-center rounded-full bg-zinc-100 text-zinc-400", children: /* @__PURE__ */ p(Xr, { className: "w-3.5 h-3.5" }) }),
    /* @__PURE__ */ p("div", { className: "text-xs font-medium text-zinc-500", children: J || `No matches for “${E.trim()}”` }),
    /* @__PURE__ */ p("div", { className: "mt-0.5 text-[10px] text-zinc-400", children: ae || "Try a name, phone number, board ID or category." })
  ] }) }, "__empty"), vi = [];
  for (let g = 0; g < xe.length; g++) {
    const M = xe[g];
    if (M.kind === "group") {
      const W = [];
      let q = g + 1;
      for (; q < xe.length && xe[q].kind === "item" && xe[q].hit.item.group === M.group.key; )
        W.push({ row: xe[q], index: q }), q++;
      vi.push({ group: M, index: g, items: W }), g = q - 1;
    } else M.kind === "item" ? vi.push({ row: M, index: g }) : vi.push({ row: M, index: g });
  }
  const Ms = H && !Wt && On.length > 0, yo = ue || he ? eo(
    /* @__PURE__ */ I(
      "div",
      {
        ref: _e,
        id: `${Ae}-panel`,
        "data-search-panel": !0,
        "data-theme": P,
        "data-search-editing": Wt ? "" : void 0,
        "aria-hidden": Wt ? !0 : void 0,
        inert: Wt ? !0 : void 0,
        onPointerEnter: Es.engage,
        onPointerDown: (g) => {
          g.stopPropagation(), Es.engage();
        },
        onMouseDown: (g) => g.stopPropagation(),
        onClick: (g) => g.stopPropagation(),
        onTransitionEnd: (g) => {
          g.target instanceof Element && g.target.matches("[data-search-group-items]") && Fn();
        },
        onPointerLeave: () => {
          un.current && We(-1, "pointer");
        },
        className: "click-outside-ignore ui-menu rounded-lg shadow-xl z-[200] p-1 flex flex-col select-none min-w-0 overflow-hidden pointer-events-auto",
        style: {
          position: "fixed",
          left: mt.left,
          top: mt.top,
          width: F ?? (t === "expandable" ? O : Fr || void 0),
          minWidth: w,
          maxHeight: mt.maxH,
          visibility: mt.ready && !Wt ? "visible" : "hidden"
        },
        children: [
          /* @__PURE__ */ I(
            "div",
            {
              id: `${Ae}-listbox`,
              role: "listbox",
              "aria-label": l,
              "aria-multiselectable": Tt ? !0 : void 0,
              className: "flex min-h-0 flex-1 flex-col overflow-hidden",
              children: [
                dn && /* @__PURE__ */ I("div", { className: "shrink-0 pb-1", children: [
                  qe.map((g, M) => go(g, M)),
                  xe.length > 0 && /* @__PURE__ */ p("div", { className: $.separator })
                ] }),
                /* @__PURE__ */ I("div", { "data-search-scroller": !0, className: "overflow-y-auto scrollbar-custom flex flex-col min-h-0", children: [
                  xe.length === 0 && /* @__PURE__ */ p("div", { className: "px-3 py-3 text-xs text-zinc-400", "data-search-empty": !0, children: le ? le({ query: E, close: Fe }) : /* @__PURE__ */ p(vt, { children: "Type to search…" }) }),
                  vi.map((g) => {
                    if (g.group) {
                      const q = j.has(g.group.group.key), oe = g.items || [];
                      return /* @__PURE__ */ I(ht.Fragment, { children: [
                        Da(g.group, ze + g.index),
                        fn && /* @__PURE__ */ p(
                          "div",
                          {
                            "data-search-group-items": g.group.group.key,
                            "aria-hidden": !q,
                            className: "motion-reduce:transition-none",
                            style: {
                              display: "grid",
                              gridTemplateRows: q ? "1fr" : "0fr",
                              opacity: q ? 1 : 0,
                              transition: He ? "none" : "grid-template-rows 220ms cubic-bezier(0.32, 0.72, 0, 1), opacity 150ms ease"
                            },
                            children: /* @__PURE__ */ p("div", { className: "overflow-hidden flex flex-col", children: oe.map((Ee) => mo(Ee.row, ze + Ee.index, !0)) })
                          }
                        ),
                        !fn && oe.map((Ee) => mo(Ee.row, ze + Ee.index, !0))
                      ] }, `group:${g.group.group.key}`);
                    }
                    const M = g.row, W = ze + g.index;
                    return M.kind === "empty" ? $a() : M.kind === "action" ? go(M, W) : M.kind === "item" ? mo(M, W) : null;
                  })
                ] }),
                Ke.length > 0 && /* @__PURE__ */ I("div", { className: "shrink-0", children: [
                  /* @__PURE__ */ p("div", { className: $.separator }),
                  Ke.map((g, M) => go(g, ze + xe.length + M))
                ] }),
                Tt && (A == null ? void 0 : A.footer) !== !1 && /* @__PURE__ */ p(
                  el,
                  {
                    count: rt.count,
                    max: A == null ? void 0 : A.max,
                    hiddenCount: (A == null ? void 0 : A.hiddenNote) === !1 ? 0 : rt.hiddenCount,
                    clear: (A == null ? void 0 : A.clear) !== !1,
                    theme: P,
                    onClear: rt.clear,
                    hero: (A == null ? void 0 : A.mode) === "live" ? void 0 : {
                      label: fo,
                      onClick: () => {
                        rt.commit(), Fe();
                      },
                      disabled: rt.count === 0
                    }
                  }
                )
              ]
            }
          ),
          Ms && /* @__PURE__ */ p(
            "div",
            {
              "data-search-edit-hint": !0,
              className: "shrink-0 border-t border-[color:var(--ui-border)] px-2 pt-1 pb-0.5 text-[10px] text-[color:var(--ui-text-muted)]",
              children: "Alt+Enter edit · F2 actions"
            }
          ),
          Ms && /* @__PURE__ */ p(
            "div",
            {
              ref: sr,
              "data-search-edit-layer": !0,
              className: "pointer-events-none absolute inset-0 z-10",
              style: An ? { clipPath: `inset(${An.top}px ${An.right}px ${An.bottom}px ${An.left}px)` } : void 0,
              children: cr.map(({ item: g, action: M }) => {
                const W = nn[g.id];
                return W ? /* @__PURE__ */ p(
                  Nm,
                  {
                    itemId: g.id,
                    label: M.label,
                    box: Ze,
                    iconSize: pt,
                    tabIndex: Je ? 0 : -1,
                    buttonRef: (q) => {
                      q ? Kr.current.set(g.id, q) : Kr.current.delete(g.id);
                    },
                    style: { position: "absolute", top: W.top, left: W.left, width: Math.max(W.width, Ze), height: Math.max(W.height, Ze) },
                    onActivate: () => U(g.id),
                    onEscape: Oe,
                    onTab: Ge
                  },
                  g.id
                ) : null;
              })
            }
          )
        ]
      }
    ),
    Be ?? Kt ?? (Ut == null ? void 0 : Ut.body) ?? document.body
  ) : null;
  return ge ? /* @__PURE__ */ I(vt, { children: [
    /* @__PURE__ */ p("div", { ref: tt, "data-search-menu": !0, "data-mode": "hidden", className: "hidden", "aria-hidden": !0 }),
    yo
  ] }) : t === "inline" ? /* @__PURE__ */ I("div", { ref: tt, "data-search-menu": !0, "data-mode": t, className: "relative inline-flex", style: { width: "100%" }, children: [
    Ia,
    yo
  ] }) : /* @__PURE__ */ p(
    ys,
    {
      expanded: Re,
      collapsedWidth: T,
      expandedWidth: O,
      rootRef: tt,
      "data-search-menu": !0,
      "data-mode": t,
      trigger: Le ? Le({ open: ue, expanded: Re, toggle: rn }) : /* @__PURE__ */ p(
        Rt,
        {
          ref: St,
          type: "button",
          variant: s,
          size: "minimal",
          theme: P === "dark" ? "dark" : "light",
          icon: Ss,
          onClick: rn,
          className: `w-full justify-start ${Re ? "pointer-events-none" : ""} ${c ?? ""}`,
          tabIndex: Re ? -1 : 0,
          "data-search-trigger": !0,
          children: /* @__PURE__ */ p("span", { className: "min-w-0 truncate", children: r })
        }
      ),
      field: /* @__PURE__ */ I(vt, { children: [
        Ra,
        yo
      ] })
    }
  );
}
function Wn(n, e = "id") {
  return e === "label" ? n.label : n.id;
}
function Ma(n, e, t = "id") {
  const r = e.find((i) => Wn(i, t) === n);
  return (r == null ? void 0 : r.label) || n;
}
function Em(n) {
  return n.split(",").map((e) => e.trim()).filter(Boolean);
}
function Eo(n) {
  const e = n.split(",");
  return (e[e.length - 1] || "").trim();
}
function vr(n, e, t = "id") {
  const r = n.trim();
  if (!r) return "";
  const i = e.find((c) => Wn(c, t) === r);
  if (i) return Wn(i, t);
  const o = r.toLowerCase(), s = e.find((c) => c.label.toLowerCase() === o);
  return s ? Wn(s, t) : r;
}
function pc(n, e, t = "id") {
  const r = /* @__PURE__ */ new Set(), i = [];
  for (const o of Em(n)) {
    const s = vr(o, e, t);
    !s || r.has(s) || (r.add(s), i.push(s));
  }
  return i;
}
function Mm(n, e, t, r, i) {
  if (i) return pc(n, e, t);
  const o = new Set(e.map((c) => Wn(c, t))), s = pc(n, e, t).filter((c) => o.has(c));
  return s.length === 0 && n.trim() !== "" ? [...r] : s;
}
function Am(n, e, t = "id") {
  const r = n.split(",").map((c) => c.trim()).filter(Boolean), i = n.trimEnd().endsWith(",") ? r : r.slice(0, -1), o = /* @__PURE__ */ new Set(), s = [];
  for (const c of i) {
    const l = vr(c, e, t);
    !l || o.has(l) || (o.add(l), s.push(l));
  }
  return s;
}
function Im(n, e, t = "id") {
  const r = n.trim();
  if (!r) return !0;
  const i = r.toLowerCase();
  return e.some((o) => Wn(o, t).toLowerCase() === i || o.label.toLowerCase() === i);
}
function Rm(n, e, t = "id") {
  const r = new Set(e.map((i) => Wn(i, t)));
  return n.filter((i) => !r.has(i));
}
function mc(n, e, t, r, i) {
  return i ? i([...n], [...e]) : r === "count" ? n.length ? `${n.length} selected` : "" : r === "chips" ? "" : n.map((o) => Ma(o, e, t)).join(", ");
}
const Dm = () => {
};
function ty({
  values: n,
  onChange: e,
  items: t,
  groups: r = [],
  resolveBy: i = "id",
  mode: o = "multiple",
  appearance: s = "inline",
  display: c = "names",
  formatDisplay: l,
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
  panelWidth: V,
  panelMinWidth: J,
  initialQuery: ae,
  keepAllRows: le = !1,
  maxMenuHeight: ie,
  portalTarget: _,
  autoGrow: B = !1,
  skipComma: K = !1,
  collapsedWidth: me = 140,
  expandedWidth: A = 280,
  createLabel: ee,
  onCreateItem: ke,
  onExit: ge,
  onEscape: Me,
  onTabExit: Be,
  loadItems: Le,
  emptyTitle: Ne,
  emptyHint: H,
  sortItems: re,
  max: Z,
  disabledIds: ve,
  indicator: Se,
  browse: Ie,
  groupToken: Ae
}) {
  const gt = Xt(), Ue = R ?? (gt == null ? void 0 : gt.mode) ?? "light", E = ut(), G = Q((z) => Wn(z, i), [i]), fe = Ye(() => t.map(G), [t, G]), Pe = Ye(() => new Map(t.map((z) => [G(z), z])), [t, G]), we = Q((z) => Ma(z, t, i), [t, i]), ue = Ye(() => new Set([...y ?? []].map((z) => z.toLowerCase())), [y]), [se, Re] = ne(!1), [Qe, dt] = ne(""), [ct, j] = ne(() => {
    const z = ae ?? "";
    return F ? z.toUpperCase() : z;
  }), [de, He] = ne(ct), [De, $e] = ne(() => [...n]), [Yt, un] = ne(null), [Zt, Jt] = ne(!1), We = S(null), tt = S(null), kt = S(null), St = S(null), lt = S(null), en = S(n.join("\0")), zt = S(!1), Ut = S(/* @__PURE__ */ new Set()), Kt = S(!1), $ = S(!1), X = S(!1), Te = S(!1), Xe = S(0), Ce = S(""), nt = S([...n]), Ze = n.join("\0"), pt = S(!1), Dt = S(null), At = S(null), mt = S(null), _t = S(""), [Fr, D] = ne(0), [he, ye] = ne(!1), _e = S(t);
  _e.current = t;
  const je = S(de);
  je.current = de;
  const xe = !!f && i === "id", qe = Ye(
    () => mc(n, t, i, c, l),
    [n, t, i, c, l]
  ), Ke = Q((z) => {
    if (u) return u([...z], t);
    if (o === "single") return z[0] ? we(z[0]) : "";
    const U = z.map(we).join(", ");
    return K ? U : z.length ? `${U}, ` : "";
  }, [u, t, o, we, K]), $t = Q((z) => {
    if (z) {
      pt.current = !0;
      const U = Ce.current;
      let pe = "";
      if (o === "multiple") {
        if (At.current === U && mt.current)
          pe = _t.current.trim();
        else if (U.trim() && !U.trimEnd().endsWith(",")) {
          const Ge = Eo(U), Fe = vr(Ge, _e.current, i);
          nt.current.includes(Fe) || (pe = Ge);
        }
      }
      const Oe = o === "single" && nt.current[0] ? Ke([nt.current[0]]) : null;
      Dt.current = {
        liveQuery: pe,
        previousText: U,
        previousSingleDisplay: Oe,
        previousSingleQuery: o === "single" ? je.current : ""
      };
    } else
      pt.current = !1, ye(!1), D((U) => U + 1);
    z && ye(!0);
  }, [o, i, Ke]), dn = Ye(
    () => t.map((z) => `${G(z)}${z.label}`).join("\0"),
    [t, G]
  );
  ce(() => {
    const z = Dt.current;
    if (!(!z || pt.current || !se))
      if (o === "multiple") {
        const U = sn(nt.current, fe), pe = U.length ? Ke(U) : "", Oe = wm(pe, z.liveQuery, K);
        Oe !== Ce.current && (Ce.current = Oe, dt(Oe)), Oe === Ce.current && (At.current = Oe, mt.current = U, _t.current = z.liveQuery), Oe !== z.previousText && (Dt.current = null);
      } else {
        const U = nt.current[0];
        if (!U || z.previousSingleDisplay === null) return;
        const pe = Ke([U]);
        Ce.current === z.previousSingleDisplay && (pe !== Ce.current && (Ce.current = pe, dt(pe), z.previousSingleQuery.trim() && He(pe), Dt.current = null), At.current = pe, mt.current = [U], _t.current = "");
      }
  }, [dn, Fr, se, o, fe, Ke, K]), ce(() => {
    se || ($e([...n]), nt.current = [...n], en.current = Ze);
  }, [Ze, se]);
  const ze = Q(() => {
    if (se || x || k) return;
    zt.current = !1, Dt.current = null, Kt.current = !0;
    const z = Ke(n);
    Ce.current = z, nt.current = [...n], $e([...n]), dt(z), At.current = z, mt.current = [...n], _t.current = "", He(ct), j(""), Re(!0);
  }, [se, x, k, n, Ke, ct]);
  st(() => {
    if (!se) return;
    const z = We.current ?? tt.current;
    z && (z.focus(), (z instanceof HTMLInputElement || z instanceof HTMLTextAreaElement) && (o === "single" && O ? z.setSelectionRange(0, z.value.length) : z.setSelectionRange(z.value.length, z.value.length)));
  }, [se]), st(() => {
    if (!Te.current) return;
    Te.current = !1;
    const z = We.current;
    z && (z.focus(), z.setSelectionRange(z.value.length, z.value.length));
  }, [Qe]), st(() => {
    if (se) {
      X.current = !1;
      return;
    }
    X.current && (X.current = !1, s === "morph" && Na(kt.current) && Ta(kt.current, tt.current));
  }, [se, s]), ce(() => {
    (T || N) && ze();
  }, []);
  const Nt = o === "single" ? de : Eo(Qe), Ot = Le ? Yt ?? [] : t, yt = Ye(
    () => re ? re(Ot, De) : Ot,
    [Ot, re, De]
  ), fn = Nt.trim(), Mn = !!ke && w && !Zt && !!fn && !Im(fn, Ot, i);
  ce(() => {
    if (!Le || !se) return;
    const z = Nt.trim();
    if (!z) {
      un(null), Jt(!1);
      return;
    }
    Jt(!0);
    const U = ++Xe.current, pe = setTimeout(() => {
      Le(z).then((Oe) => {
        Xe.current === U && (un(Oe), Jt(!1));
      }).catch(() => {
        Xe.current === U && (un([]), Jt(!1));
      });
    }, 400);
    return () => clearTimeout(pe);
  }, [Le, se, Nt]);
  const Tt = Ye(() => {
    const z = yt.filter((U) => !U.hidden).map((U) => ({
      id: G(U),
      label: U.label,
      group: U.group,
      detail: U.detail,
      icon: U.icon,
      disabled: !!U.disabled || !!(ve != null && ve.includes(G(U))),
      fields: U.fields,
      keywords: U.keywords,
      rowClassName: U.rowClassName,
      rowStyle: U.rowStyle
    }));
    return Mn && z.unshift({
      id: fn,
      label: ee ? ee(fn) : `Add “${fn}”…`,
      keywords: fn,
      checkable: !1,
      tone: "create",
      pinned: !0
    }), z;
  }, [yt, G, ve, Mn, fn, ee]), hn = Q((z) => {
    const U = z.join("\0");
    if (U !== en.current) {
      if (Qn(z, n)) {
        en.current = U;
        return;
      }
      if (en.current = U, e(z), ke)
        for (const pe of Rm(z, t, i))
          Ut.current.has(pe) || (Ut.current.add(pe), ke(pe));
    }
  }, [n, e, ke, t, i]), zn = Q((z, U) => {
    !U || !ke || !w || t.some((pe) => G(pe) === z) || Ut.current.has(z) || (Ut.current.add(z), ke(z));
  }, [ke, w, t, G]), jt = Q((z = !0, U = !1) => {
    if (pt.current || !Kt.current || (Dt.current = null, U && s === "morph" && (X.current = !0), Kt.current = !1, x || k)) return;
    if (zt.current) {
      zt.current = !1;
      return;
    }
    const pe = Ce.current, Oe = new Set(fe), Ge = At.current === pe && !!mt.current, Fe = o === "single" ? (() => {
      if (Ge && mt.current) {
        const Ft = mt.current[0] ?? "";
        return Ft ? !w && !Oe.has(Ft) ? n : [Ft] : w ? [] : n;
      }
      const bt = pe.trim();
      if (!bt) return w ? [] : n;
      const Et = vr(bt, t, i);
      return !w && !Oe.has(Et) ? n : [Et];
    })() : (() => {
      if (Ge && mt.current) {
        const bt = [...mt.current], Et = _t.current.trim();
        Et && bt.push(vr(Et, t, i));
        const Ft = Array.from(new Set(bt.filter(Boolean)));
        let rn = sn(Ft, fe);
        if (!w) {
          const _r = rn.filter((yi) => Oe.has(yi));
          rn = _r.length === 0 && pe.trim() !== "" && Ft.length > 0 ? [...n] : _r;
        }
        return rn;
      }
      return sn(
        Mm(pe, t, i, n, w),
        fe
      );
    })();
    At.current = null, mt.current = null, _t.current = "", nt.current = Fe, $e(Fe), He(""), Re(!1), hn(Fe), z && !$.current && (ge == null || ge());
  }, [x, k, o, t, i, fe, w, n, hn, ge, s]), rt = Q((z) => {
    pt.current || (Re(z), z || jt());
  }, [jt]), Yn = Q(() => {
    if (pt.current) return;
    Dt.current = null, s === "morph" && se && (X.current = !0), zt.current = !0, Kt.current = !1;
    const z = Ke(n);
    Ce.current = z, nt.current = [...n], $e([...n]), dt(z), At.current = z, mt.current = [...n], _t.current = "", He(""), Re(!1), Me == null || Me();
  }, [n, Ke, Me, s, se]);
  ce(() => {
    var Oe;
    if (!se) return;
    const z = ((Oe = kt.current) == null ? void 0 : Oe.ownerDocument) ?? document, U = z.defaultView;
    if (!U) return;
    const pe = (Ge) => {
      var Et, Ft;
      if (Ge.key !== "Escape" || pt.current) return;
      const Fe = z.activeElement, bt = Ge.target;
      (Et = Fe == null ? void 0 : Fe.closest) != null && Et.call(Fe, "[data-search-edit]") || (Ft = bt == null ? void 0 : bt.closest) != null && Ft.call(bt, "[data-search-edit]") || (Ge.preventDefault(), Ge.stopImmediatePropagation(), Yn());
    };
    return U.addEventListener("keydown", pe, !0), () => U.removeEventListener("keydown", pe, !0);
  }, [se, Yn]);
  const fo = Q((z) => {
    Dt.current = null;
    const U = sn(z, fe), pe = Ke(U);
    nt.current = U, Ce.current = pe, At.current = pe, mt.current = U, _t.current = "", $e(U), Te.current = !0, dt(pe);
  }, [fe, Ke]), Wt = Q((z) => {
    if (pt.current) return;
    Dt.current = null;
    const U = z.id;
    s === "morph" && (X.current = !0), Kt.current = !1;
    const pe = we(U);
    nt.current = [U], Ce.current = pe, At.current = pe, mt.current = [U], _t.current = "", $e([U]), dt(pe), He(""), Re(!1), hn([U]), $.current || ge == null || ge();
  }, [we, hn, ge, s]), Br = (z) => {
    var U, pe, Oe, Ge, Fe, bt;
    if (!pt.current) {
      if (z.key === "Escape") {
        z.preventDefault(), Yn();
        return;
      }
      if (z.key === "Tab") {
        if (Be) {
          if (z.preventDefault(), o === "single" && se) {
            $.current = !0;
            const Et = (U = lt.current) == null ? void 0 : U.activateHighlighted();
            if ($.current = !1, Et) {
              Be(We.current ?? void 0);
              return;
            }
          }
          se && jt(!1, !0), Be(We.current ?? void 0);
          return;
        }
        if (o === "single" && se) {
          $.current = !0;
          const Et = (pe = lt.current) == null ? void 0 : pe.activateHighlighted();
          if ($.current = !1, Et) {
            ge == null || ge();
            return;
          }
        }
        se && jt(!1, !0), ge == null || ge();
        return;
      }
      if (xe && z.key === "F2" && se) {
        z.preventDefault(), z.stopPropagation(), (Oe = lt.current) == null || Oe.focusEditHighlighted();
        return;
      }
      if (xe && z.key === "Enter" && z.altKey) {
        if (an(z)) {
          z.preventDefault();
          return;
        }
        if (se) {
          z.preventDefault(), z.stopPropagation(), (Ge = lt.current) == null || Ge.editHighlighted();
          return;
        }
      }
      if (z.key === "ArrowDown" || z.key === "ArrowUp") {
        if (z.preventDefault(), !se) {
          ze();
          return;
        }
        (Fe = lt.current) == null || Fe.moveHighlight(z.key === "ArrowDown" ? 1 : -1);
        return;
      }
      if (z.key === "Enter") {
        if (z.preventDefault(), z.stopPropagation(), an(z) || se && ((bt = lt.current) != null && bt.activateHighlighted())) return;
        jt(!0, !0);
        return;
      }
    }
  }, tn = (z) => {
    var pe;
    if (pt.current) return;
    Dt.current = null;
    const U = F ? z.target.value.toUpperCase() : z.target.value;
    if (o === "multiple") {
      const Oe = Ce.current, Fe = _t.current.trim() !== "" || Oe.trimEnd().endsWith(","), bt = Oe.lastIndexOf(","), Et = U.lastIndexOf(",");
      if (Fe && bt >= 0 && bt === Et && Oe.slice(0, bt + 1) === U.slice(0, Et + 1) && mt.current && At.current === Oe) {
        const rn = Eo(U);
        mt.current, Ce.current = U, dt(U), At.current = U, _t.current = rn, se || (Kt.current = !0, zt.current = !1, Re(!0));
        return;
      }
    }
    if (At.current = null, mt.current = null, _t.current = "", Ce.current = U, dt(U), o === "single" && He(U), se || (Kt.current = !0, zt.current = !1, Re(!0)), o === "multiple") {
      const Oe = sn(Am(U, t, i), fe);
      nt.current = Oe, $e(Oe), (pe = lt.current) == null || pe.setSelection(Oe);
    }
  }, Hr = (z) => {
    var pe, Oe;
    if (pt.current) return;
    const U = z == null ? void 0 : z.relatedTarget;
    if (!((pe = U == null ? void 0 : U.closest) != null && pe.call(U, "[data-search-edit]") || (Oe = U == null ? void 0 : U.closest) != null && Oe.call(U, "[data-search-edit-layer]")) && Kt.current) {
      if (zt.current) {
        zt.current = !1;
        return;
      }
      jt();
    }
  }, mn = Q((z) => {
    const U = We.current ?? tt.current, pe = U ? Zr(U) : { next: [], prev: [] }, Oe = () => {
      var Fe;
      if (o === "single" && se) {
        $.current = !0;
        const bt = (Fe = lt.current) == null ? void 0 : Fe.activateHighlighted();
        return $.current = !1, !!bt;
      }
      return !1;
    };
    if (Be) {
      if (Oe()) {
        Be(U ?? void 0);
        return;
      }
      se && jt(!1, !0), Be(U ?? void 0);
      return;
    }
    if (Oe()) {
      ge == null || ge();
      const Fe = z ? pe.prev[0] : pe.next[0];
      Fe == null || Fe.focus();
      return;
    }
    se && jt(!1, !0), ge == null || ge();
    const Ge = z ? pe.prev[0] : pe.next[0];
    Ge == null || Ge.focus();
  }, [o, se, Be, jt, ge]), Kr = Q((z, U) => {
    const pe = Pe.get(z.id);
    if (!pe)
      return /* @__PURE__ */ I(vt, { children: [
        /* @__PURE__ */ p(Zi, { className: "h-3.5 w-3.5 shrink-0" }),
        /* @__PURE__ */ p("span", { className: "flex-1 truncate", children: z.label })
      ] });
    const Oe = !!y && (i === "label" ? ue.has(pe.label.toLowerCase()) : y.has(G(pe))), Ge = (h == null ? void 0 : h(pe)) ?? pe.badge ?? null;
    return /* @__PURE__ */ I(vt, { children: [
      d ? /* @__PURE__ */ p(vt, { children: d(pe, U.checked) }) : /* @__PURE__ */ I(vt, { children: [
        pe.icon && /* @__PURE__ */ p("span", { className: "shrink-0 [&>svg]:h-3.5 [&>svg]:w-3.5", children: pe.icon }),
        /* @__PURE__ */ p("span", { className: "flex-1 truncate", children: pe.label }),
        Ge && /* @__PURE__ */ p("span", { className: "shrink-0 text-[10px] text-[color:var(--ui-text-faint)]", children: Ge }),
        m == null ? void 0 : m(pe)
      ] }),
      Oe && /* @__PURE__ */ p("span", { className: "shrink-0 inline-flex", title: v, "aria-label": v, children: /* @__PURE__ */ p(Va, { className: "h-3.5 w-3.5 text-amber-500" }) })
    ] });
  }, [Pe, y, ue, i, G, h, d, m, v]), sr = /* @__PURE__ */ p(
    Tm,
    {
      ref: lt,
      mode: "inline",
      hideTrigger: !0,
      open: se,
      onOpenChange: rt,
      anchorRef: s === "morph" ? St : kt,
      items: Tt,
      groups: r,
      query: Nt,
      onSelect: Wt,
      closeOnSelect: o === "single",
      selectedId: o === "single" && De[0] !== void 0 ? vr(De[0], t, i) : void 0,
      multiple: o === "multiple" ? {
        selectedIds: De,
        mode: "live",
        onDraftChange: fo,
        onToggle: zn,
        onCommit: Dm,
        max: Z,
        disabledIds: ve,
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
      renderItem: Kr,
      editRecord: xe ? (z) => {
        const U = Pe.get(z.id);
        return U ? f(U) : void 0;
      } : void 0,
      onEditPendingChange: $t,
      onEditExitTab: mn,
      emptyTitle: Zt ? "Searching…" : Ne,
      emptyHint: Zt ? "Fetching matching records." : H,
      theme: Ue,
      panelWidth: V,
      panelMinWidth: J,
      keepAllRows: le,
      maxMenuHeight: ie,
      portalTarget: _
    }
  ), nn = s === "chip", Jn = s === "wrap", An = !nn && !Jn && B, mi = !se && !qe, gi = se ? Qe : qe, Un = {
    ref: We,
    /* Chip: the INPUT holds the committed keys (cast reads "1") while the
       overlay renders the resolved face ("1. GEORGE") — the old
       EntityDropdown's transparent-input contract. */
    value: se ? Qe : nn ? n.join(", ") : qe,
    disabled: k,
    readOnly: C,
    placeholder: "",
    onFocus: ze,
    onClick: ze,
    onChange: tn,
    onBlur: Hr,
    onKeyDown: Br,
    autoComplete: "off",
    spellCheck: !1,
    ...xe ? { "aria-keyshortcuts": "Alt+Enter F2" } : {}
  }, wn = Y(5, 7, E), On = Y(9, 12, E), cr = Y(12, 14, E);
  if (s === "button") {
    const z = (Ge) => Br(Ge), U = se ? De : n, pe = mc(U, t, i, c, l), Oe = !pe;
    return /* @__PURE__ */ I(
      "div",
      {
        ref: kt,
        "data-picker-field": !0,
        className: `relative ${L}`,
        style: P,
        onMouseDown: (Ge) => Ge.stopPropagation(),
        onContextMenu: (Ge) => {
          Ge.preventDefault(), Ge.stopPropagation();
        },
        children: [
          a ? /* @__PURE__ */ p("span", { className: "pointer-events-none flex w-full min-w-0 items-center", children: a({ values: [...U], items: t, display: pe, open: se, toggle: ze }) }) : /* @__PURE__ */ I(
            Rt,
            {
              ref: tt,
              variant: "outline",
              theme: Ue === "dark" ? "dark" : "light",
              disabled: k,
              onClick: x ? void 0 : () => se ? jt() : ze(),
              onKeyDown: z,
              "data-search-trigger": !0,
              "data-state": se ? "open" : "closed",
              "aria-haspopup": "listbox",
              "aria-expanded": se && !he,
              className: "w-full justify-between gap-2",
              children: [
                c === "chips" && U.length > 0 ? /* @__PURE__ */ p("span", { className: "flex min-w-0 flex-1 flex-wrap items-center gap-1 overflow-hidden", children: U.map((Ge) => /* @__PURE__ */ p(
                  "span",
                  {
                    className: "inline-flex items-center rounded border border-[color:var(--ui-border)] bg-[var(--ui-card-bg)] px-1.5 py-0.5 text-[10px] text-[color:var(--ui-text)]",
                    children: we(Ge)
                  },
                  Ge
                )) }) : /* @__PURE__ */ p("span", { className: `min-w-0 flex-1 truncate text-left ${Oe ? "italic text-[color:var(--ui-text-faint)]" : ""}`, children: pe || b }),
                /* @__PURE__ */ p(Sn, { className: "h-3 w-3 shrink-0 text-[color:var(--ui-text-faint)]" })
              ]
            }
          ),
          sr
        ]
      }
    );
  }
  if (s === "morph")
    return /* @__PURE__ */ p(
      ys,
      {
        expanded: se,
        collapsedWidth: me,
        expandedWidth: A,
        rootRef: kt,
        "data-picker-field": !0,
        className: L,
        style: P,
        trigger: a ? a({ values: [...n], items: t, display: qe, open: se, toggle: ze }) : (
          /* The collapsed face IS the chip: one trigger recipe for both
             faces, so a morph picker matches every other value field. */
          /* @__PURE__ */ I(
            "button",
            {
              type: "button",
              disabled: k,
              tabIndex: se ? -1 : 0,
              onClick: ze,
              className: "ui-press flex w-full cursor-pointer select-none items-center justify-between gap-2 rounded-[var(--ui-radius-btn)] border border-[color:var(--ui-border-strong)] bg-[var(--ui-panel-bg)] text-left outline-none transition-colors hover:border-[color:var(--ui-input-focus-border)] disabled:cursor-default disabled:opacity-50",
              style: { padding: `${wn}px ${On}px`, fontSize: cr },
              children: [
                /* @__PURE__ */ p("span", { className: `min-w-0 flex-1 truncate ${mi ? "italic text-[color:var(--ui-text-muted)]" : ""}`, children: qe || b }),
                /* @__PURE__ */ p(Sn, { className: "pointer-events-none h-3 w-3 shrink-0 text-[color:var(--ui-text-faint)]" })
              ]
            }
          )
        ),
        field: /* @__PURE__ */ I("div", { ref: St, className: "relative h-full", children: [
          /* @__PURE__ */ p(
            "input",
            {
              ...Un,
              tabIndex: se ? 0 : -1,
              className: `${ti("sm")} h-full w-full`
            }
          ),
          sr
        ] })
      }
    );
  const Fn = nn ? Y(5, 7, E) : 0, In = nn ? Y(9, 12, E) : 0;
  return x ? /* @__PURE__ */ p(
    "div",
    {
      ref: kt,
      "data-picker-field": !0,
      className: `relative ${nn ? "flex w-full items-center gap-1.5 rounded border border-[color:var(--ui-border-strong)] bg-[var(--ui-panel-bg)] text-left" : Jn ? "min-h-[1lh] w-full pb-[1lh]" : "h-[1lh] w-full"} ${L}`,
      style: nn ? { padding: `${Fn}px ${In}px`, fontSize: Y(12, 14, E), ...P } : P,
      children: /* @__PURE__ */ p(
        "input",
        {
          readOnly: !0,
          tabIndex: -1,
          value: qe,
          className: nn ? "w-full min-w-0 bg-transparent outline-none" : "absolute inset-0 h-full w-full bg-transparent text-inherit outline-none",
          style: { color: "inherit", caretColor: "transparent" }
        }
      )
    }
  ) : /* @__PURE__ */ I(
    "div",
    {
      ref: kt,
      "data-picker-field": !0,
      className: `relative ${nn ? "ui-press flex w-full items-center gap-1.5 rounded-[var(--ui-radius-btn)] border border-[color:var(--ui-border-strong)] bg-[var(--ui-panel-bg)] text-left outline-none focus-within:border-[color:var(--ui-input-focus-border)]" : Jn ? "min-h-[1lh] w-full pb-[1lh]" : An ? "w-max max-w-[400px] min-w-[72px]" : "h-[1lh] w-full"} ${L}`,
      style: nn ? { padding: `${Fn}px ${In}px`, fontSize: cr, ...P } : P,
      onMouseDown: (z) => z.stopPropagation(),
      onContextMenu: (z) => {
        z.preventDefault(), z.stopPropagation();
      },
      onAuxClick: ze,
      children: [
        nn && a ? /* @__PURE__ */ p("span", { className: "pointer-events-none flex min-w-0 flex-1 items-center", children: a({ values: [...n], items: t, display: qe, open: se, toggle: ze }) }) : c === "chips" && !se ? /* @__PURE__ */ I("span", { className: "flex min-w-0 flex-1 flex-wrap items-center gap-1", children: [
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
            className: `pointer-events-none text-left ${nn ? "min-w-0 flex-1 truncate" : Jn ? "block whitespace-pre-wrap break-words leading-relaxed" : "absolute inset-y-0 inset-x-0 flex items-center truncate whitespace-nowrap"} ${mi ? "italic text-[color:var(--ui-text-muted)]" : ""}`,
            children: gi || b
          }
        ),
        Jn ? /* @__PURE__ */ p(
          "textarea",
          {
            ...Un,
            rows: 1,
            className: "absolute inset-0 h-full w-full resize-none overflow-hidden whitespace-pre-wrap break-words bg-transparent text-transparent outline-none",
            style: { caretColor: "#2563eb", color: "transparent" }
          }
        ) : /* @__PURE__ */ p(
          "input",
          {
            ...Un,
            className: An ? "block w-full bg-transparent text-transparent outline-none" : "absolute inset-0 h-full w-full bg-transparent text-transparent outline-none",
            style: An ? { fieldSizing: "content", width: "auto", minWidth: 72, maxWidth: 400, caretColor: "#2563eb", color: "transparent" } : nn ? { caretColor: "#2563eb", color: "transparent", paddingLeft: In, paddingRight: In + 16 } : { caretColor: "#2563eb", color: "transparent" }
          }
        ),
        nn && /* @__PURE__ */ p(Sn, { className: "pointer-events-none h-3 w-3 shrink-0 text-[color:var(--ui-text-faint)]" }),
        sr
      ]
    }
  );
}
const on = "all", Rr = "All columns", bs = 1, $m = "glide-column-view:v1";
function vs(n) {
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
function Dr(n) {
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
function Qi(n) {
  return {
    mode: n.mode,
    order: [...n.order],
    visible: n.visible ? [...n.visible] : null,
    frozen: [...n.frozen],
    ...n.widths ? { widths: { ...n.widths } } : {}
  };
}
function gc(n) {
  const e = vs(n);
  if (!e.some((i) => i.defaultVisible === !1 && !i.locked))
    return { mode: "all", order: [], visible: null, frozen: [] };
  const r = e.filter((i) => i.locked || i.defaultVisible !== !1).map((i) => i.key);
  return r.length === 0 ? { mode: "all", order: [], visible: null, frozen: [] } : { mode: "custom", order: e.map((i) => i.key), visible: r, frozen: [] };
}
function vn(n, e, t) {
  const r = vs(n), i = new Map(r.map((w) => [w.key, w])), o = r.map((w) => w.key), s = new Set(o), c = r.filter((w) => w.locked).map((w) => w.key), l = new Set(c), u = new Set(r.filter((w) => w.identity && !w.locked).map((w) => w.key)), a = e ?? (t == null ? void 0 : t.defaultLayout) ?? gc(r), d = (w, R, L, P, V) => {
    const J = o.filter((B) => !l.has(B)), ae = J.filter((B) => P.includes(B) && u.has(B)), le = J.filter((B) => !ae.includes(B)), ie = [...c, ...ae, ...le], _ = [...ie];
    return yc(
      r,
      i,
      c,
      u,
      _,
      ie,
      ae,
      { mode: w, order: [], visible: null, frozen: ae, ...V ? { widths: V } : {} }
    );
  };
  if (!a || a.mode !== "custom") {
    const w = Array.isArray(a == null ? void 0 : a.frozen) ? a.frozen.filter((L) => typeof L == "string") : [], R = Dr(a == null ? void 0 : a.widths);
    return d("all", [], null, w, R);
  }
  const f = Array.isArray(a.order) ? a.order.filter((w) => typeof w == "string") : [], h = Array.isArray(a.visible) ? a.visible.filter((w) => typeof w == "string") : [], m = Array.isArray(a.frozen) ? a.frozen.filter((w) => typeof w == "string") : [], y = Dr(a.widths), v = /* @__PURE__ */ new Set([...f, ...h]), b = [], x = /* @__PURE__ */ new Set();
  for (const w of f)
    s.has(w) && !x.has(w) && (b.push(w), x.add(w));
  for (const w of h)
    s.has(w) && !x.has(w) && (b.push(w), x.add(w));
  for (const w of o)
    x.has(w) || (b.push(w), x.add(w), v.has(w) || v.add(w));
  const C = /* @__PURE__ */ new Set();
  for (const w of h) s.has(w) && C.add(w);
  for (const w of c) C.add(w);
  if (C.size === 0)
    return vn(r, gc(r));
  const k = /* @__PURE__ */ new Set();
  for (const w of m)
    u.has(w) && C.has(w) && k.add(w);
  const N = Lm(b, c, C, k, u), T = N.filter((w) => C.has(w)), O = N.filter((w) => k.has(w) && C.has(w) && !l.has(w)), F = N;
  return yc(
    r,
    i,
    c,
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
function Lm(n, e, t, r, i) {
  const o = e.filter((d) => t.has(d)), s = new Set(o), c = n.filter((d) => r.has(d) && i.has(d) && t.has(d) && !s.has(d)), l = new Set(c);
  for (const d of r)
    i.has(d) && t.has(d) && !s.has(d) && !l.has(d) && (c.push(d), l.add(d));
  const u = /* @__PURE__ */ new Set([...o, ...c]), a = n.filter((d) => !u.has(d));
  return [...o, ...c, ...a];
}
function yc(n, e, t, r, i, o, s, c) {
  const l = new Set(i), u = new Set(s), a = new Set(t), d = o.map((b, x) => {
    const C = e.get(b);
    return C ? {
      spec: C,
      visible: l.has(b),
      frozen: u.has(b) && !a.has(b),
      orderIndex: x
    } : null;
  }).filter((b) => b != null), f = d.filter((b) => b.visible), h = d.filter((b) => !b.visible), m = t.filter((b) => l.has(b)), y = s.filter((b) => l.has(b)), v = [...m, ...y];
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
    layout: c
  };
}
function ny(n, e) {
  const t = Dr(e);
  return {
    mode: "custom",
    order: n.layout.mode === "custom" && n.layout.order.length > 0 ? [...n.layout.order] : n.ordered.map((r) => r.spec.key),
    visible: [...n.visibleKeys],
    frozen: [...n.frozenKeys],
    ...t ? { widths: t } : {}
  };
}
function hi(n, e, t, r, i) {
  return vn(n, {
    mode: "custom",
    order: e,
    visible: t,
    frozen: r,
    ...i ? { widths: i } : {}
  }).layout;
}
function pi(n) {
  return n.layout.mode === "custom" && n.layout.order.length > 0 ? [...n.layout.order] : n.ordered.map((e) => e.spec.key);
}
function ry(n, e, t, r) {
  const i = vn(e, n), o = i.ordered.find((a) => a.spec.key === t);
  if (!o) return i.layout;
  if (o.spec.locked && r !== !0) return n ?? i.layout;
  const s = r ?? !o.visible;
  if (s === o.visible || !s && i.visibleKeys.length <= 1) return n ?? i.layout;
  const c = new Set(i.visibleKeys);
  s ? c.add(t) : c.delete(t);
  const l = pi(i), u = l.filter((a) => c.has(a));
  return hi(e, l, u, i.frozenKeys, n == null ? void 0 : n.widths);
}
function iy(n, e, t) {
  const r = vn(e, n), i = new Set(t), o = new Set(r.visibleKeys);
  let s = !1;
  for (const u of r.ordered)
    u.spec.locked || !u.visible && i.has(u.spec.key) && (o.add(u.spec.key), s = !0);
  if (!s) return n ?? r.layout;
  const c = pi(r), l = c.filter((u) => o.has(u));
  return hi(e, c, l, r.frozenKeys, n == null ? void 0 : n.widths);
}
function Pm(n, e) {
  const t = vn(e, n);
  return vn(e, {
    mode: "all",
    order: [],
    visible: null,
    frozen: [...t.frozenKeys],
    ...n != null && n.widths ? { widths: n.widths } : {}
  }).layout;
}
function zm(n) {
  const e = new Set(n.lockedKeys), t = new Set(n.frozenKeys), r = [], i = [], o = [];
  for (const c of n.ordered) {
    const l = c.spec.key;
    e.has(l) ? r.push(c) : t.has(l) ? i.push(c) : o.push(c);
  }
  const s = [];
  return r.length > 0 && s.push({ zone: "locked", label: "Always", columns: r }), i.length > 0 && s.push({ zone: "frozen", label: "Frozen", columns: i }), o.length > 0 && s.push({ zone: "rest", label: "Columns", columns: o }), s;
}
function ci(n, e) {
  return n.ordered.find((r) => r.spec.key === e) ? n.lockedKeys.includes(e) ? "locked" : n.frozenKeys.includes(e) ? "frozen" : "rest" : null;
}
function $r(n, e) {
  const t = ci(n, e);
  if (!t) return [];
  if (t === "locked") return [...n.lockedKeys];
  const r = new Set(n.lockedKeys), i = new Set(n.frozenKeys), o = pi(n);
  return t === "frozen" ? o.filter((s) => i.has(s)) : o.filter((s) => !r.has(s) && !i.has(s));
}
function Om(n, e, t) {
  if (!e || !t || e === t) return -1;
  const r = ci(n, e), i = ci(n, t);
  if (!r || r !== i || r === "locked") return -1;
  const o = $r(n, e), s = o.indexOf(e), c = o.indexOf(t);
  return s < 0 || c < 0 || s === c ? -1 : c;
}
function Fm(n, e, t) {
  const r = $r(n, e), i = r.indexOf(e);
  return i < 0 || t < 0 || t >= r.length || i === t ? 0 : t > i ? 1 : -1;
}
function Bm(n, e, t, r) {
  const i = vn(e, n);
  if (!t || !r || t === r) return n ?? i.layout;
  const o = ci(i, t), s = ci(i, r);
  if (!o || o !== s || o === "locked") return n ?? i.layout;
  const c = $r(i, t), l = c.indexOf(t), u = c.indexOf(r);
  if (l < 0 || u < 0 || l === u) return n ?? i.layout;
  const a = [...c];
  a.splice(l, 1), a.splice(u, 0, t);
  const d = new Set(i.lockedKeys), f = new Set(i.frozenKeys);
  let h = 0;
  const m = pi(i).map((b) => (o === "frozen" ? f.has(b) : !d.has(b) && !f.has(b)) ? a[h++] : b), y = new Set(i.visibleKeys), v = m.filter((b) => y.has(b));
  return hi(e, m, v, i.frozenKeys, n == null ? void 0 : n.widths);
}
function oy(n, e, t, r) {
  const i = vn(e, n), o = i.ordered.find((u) => u.spec.key === t);
  if (!o || o.spec.locked) return n ?? i.layout;
  const s = $r(i, t), c = s.indexOf(t), l = c + r;
  return c < 0 || l < 0 || l >= s.length ? n ?? i.layout : Bm(n, e, t, s[l]);
}
function sy(n, e, t, r) {
  const i = vn(e, n), o = i.ordered.find((l) => l.spec.key === t);
  if (!o || !o.spec.identity || o.spec.locked || !o.visible || o.frozen === r) return n ?? i.layout;
  const s = new Set(i.frozenKeys);
  r ? s.add(t) : s.delete(t);
  const c = pi(i);
  return hi(e, c, i.visibleKeys, [...s], n == null ? void 0 : n.widths);
}
function cy(n, e) {
  const t = vn(e, n), r = vs(e).map((s) => s.key), i = new Set(t.visibleKeys), o = r.filter((s) => i.has(s));
  return hi(e, r, o, t.frozenKeys, n == null ? void 0 : n.widths);
}
function Hm() {
  return {
    id: on,
    name: Rr,
    builtin: !0,
    layout: { mode: "all", order: [], visible: null, frozen: [] }
  };
}
function Km(n) {
  return [Hm(), ...n.presets.map((e) => ({ ...e, layout: Qi(e.layout) }))];
}
function _m(n) {
  return Km({ presets: [...n] });
}
let bc = 0;
function jm(n) {
  const e = new Set(n.presets.map((r) => r.id));
  let t;
  do
    bc += 1, t = `preset-${Date.now().toString(36)}-${bc.toString(36)}`;
  while (e.has(t));
  return t;
}
function Wm(n, e, t = {}) {
  const r = n.trim();
  if (!r) return "Enter a preset name.";
  const i = r.toLowerCase();
  if (i === Rr.toLowerCase())
    return `“${Rr}” is reserved for the built-in view.`;
  if (!t.allowExistingUpdate) {
    const o = e.find((s) => s.id !== t.excludeId && s.name.trim().toLowerCase() === i);
    if (o) return `A preset named “${o.name}” already exists.`;
  }
  return null;
}
function ly(n, e, t, r) {
  const i = e.trim();
  if (!i || i.toLowerCase() === Rr.toLowerCase())
    return { store: n, preset: null };
  const o = i.toLowerCase(), s = n.presets.find((a) => a.name.trim().toLowerCase() === o), l = {
    id: (s == null ? void 0 : s.id) ?? (r && r !== on && !n.presets.some((a) => a.id === r) ? r : jm(n)),
    name: i,
    layout: Qi(t)
  }, u = s ? n.presets.map((a) => a.id === s.id ? l : a) : [...n.presets, l];
  return { store: { ...n, presets: u }, preset: l };
}
function ay(n, e, t) {
  const r = t.trim();
  if (!r || e === on || r.toLowerCase() === Rr.toLowerCase()) return n;
  const i = n.presets.find((s) => s.id === e);
  if (!i) return n;
  const o = r.toLowerCase();
  return n.presets.some((s) => s.id !== e && s.name.trim().toLowerCase() === o) || i.name === r ? n : { ...n, presets: n.presets.map((s) => s.id === e ? { ...s, name: r } : s) };
}
function uy(n, e) {
  return e === on || !n.presets.some((t) => t.id === e) ? n : {
    ...n,
    presets: n.presets.filter((t) => t.id !== e),
    activePresetId: n.activePresetId === e ? null : n.activePresetId
  };
}
function dy(n, e, t) {
  if (e === on) {
    const o = Pm(n.layout, t);
    return { ...n, layout: vc(o), activePresetId: on };
  }
  const r = n.presets.find((o) => o.id === e);
  if (!r) return n;
  const i = vn(t, r.layout).layout;
  return { ...n, layout: vc(i), activePresetId: e };
}
function vc(n) {
  const { widths: e, ...t } = n;
  return t;
}
function qm(n) {
  if (!n || n.builtin) return;
  const e = Dr(n.layout.widths);
  return e ? { ...e } : void 0;
}
function Vm(n, e) {
  if (!n && !e) return !0;
  if (!n || !e) return !1;
  const t = Object.keys(n), r = Object.keys(e);
  if (t.length !== r.length) return !1;
  for (const i of t) if (n[i] !== e[i]) return !1;
  return !0;
}
function xc(n) {
  return JSON.stringify({
    mode: n.mode,
    order: n.mode === "all" ? [] : n.order,
    visible: n.mode === "all" ? null : n.visible,
    frozen: n.frozen
  });
}
function fy(n, e, t, r) {
  const i = n.layout;
  if (i.mode === "all") return on;
  const o = xc(i), s = Dr(r);
  for (const c of e) {
    if (c.builtin || c.id === on) continue;
    const l = vn(t, c.layout).layout;
    if (l.mode === "custom" && xc(l) === o && Vm(qm(c), s))
      return c.id;
  }
  return null;
}
function Ym(n, e) {
  const t = e.trim().toLowerCase();
  return t ? n.filter((r) => `${r.label} ${r.group ?? ""} ${r.key} ${r.description ?? ""}`.toLowerCase().includes(t)) : [...n];
}
function hy(n) {
  var r;
  const e = [], t = /* @__PURE__ */ new Map();
  for (const i of n) {
    const o = ((r = i.group) == null ? void 0 : r.trim()) || "Columns";
    let s = t.get(o);
    s || (s = { group: o, columns: [] }, t.set(o, s), e.push(s)), s.columns.push(i);
  }
  return e;
}
const Ko = () => ({
  version: bs,
  layout: null,
  activePresetId: null,
  presets: []
});
function py() {
  return Ko();
}
function wc(n) {
  if (!n || typeof n != "object" || Array.isArray(n)) return null;
  const e = n, t = e.mode === "all" || e.mode === "custom" ? e.mode : null;
  if (!t) return null;
  const r = (l) => Array.isArray(l) ? l.filter((u) => typeof u == "string" && u.length > 0) : [], i = t === "all" ? [] : r(e.order), o = t === "all" ? null : r(e.visible), s = r(e.frozen), c = Dr(e.widths);
  return t === "custom" && !Array.isArray(e.visible) ? null : {
    mode: t,
    order: i,
    visible: o,
    frozen: s,
    ...c ? { widths: c } : {}
  };
}
function my(n) {
  let e = n;
  if (typeof n == "string")
    try {
      e = JSON.parse(n);
    } catch {
      return Ko();
    }
  if (!e || typeof e != "object" || Array.isArray(e)) return Ko();
  const t = e, r = wc(t.layout), i = [], o = /* @__PURE__ */ new Set([on]);
  if (Array.isArray(t.presets))
    for (const l of t.presets) {
      if (!l || typeof l != "object") continue;
      const u = l;
      if (typeof u.id != "string" || !u.id || o.has(u.id) || typeof u.name != "string" || !u.name.trim() || u.name.trim().toLowerCase() === Rr.toLowerCase()) continue;
      const a = wc(u.layout);
      a && (o.add(u.id), i.push({ id: u.id, name: u.name.trim(), layout: a }));
    }
  const s = t.activePresetId, c = typeof s == "string" && (s === on || i.some((l) => l.id === s)) ? s : null;
  return { version: bs, layout: r, activePresetId: c, presets: i };
}
function gy(n) {
  const e = {
    version: bs,
    layout: n.layout ? Qi(n.layout) : null,
    activePresetId: n.activePresetId ?? null,
    presets: n.presets.map((t) => ({ id: t.id, name: t.name, layout: Qi(t.layout) }))
  };
  return JSON.stringify(e);
}
function yy(n) {
  var o, s;
  const e = (c) => encodeURIComponent(c || ""), t = e(((o = n.userId) == null ? void 0 : o.trim()) || "local"), r = e(((s = n.projectId) == null ? void 0 : s.trim()) || "none"), i = e(n.gridKey.trim());
  return `${$m}:${t}:${r}:${i}`;
}
function by(n, e, t) {
  if (!n || e.length === 0 || t.length === 0) return;
  const r = Math.max(0, Math.min(e.length - 1, Math.trunc(n[0]))), i = Math.max(0, Math.min(e.length - 1, Math.trunc(n[1]))), o = Math.min(r, i), s = Math.max(r, i), c = new Set(e.slice(o, s + 1)), l = [];
  if (t.forEach((d, f) => {
    c.has(d) && l.push(f);
  }), l.length === 0) return;
  const u = l[0], a = l[l.length - 1];
  if (a - u + 1 === l.length) {
    for (let d = u; d <= a; d++)
      if (!c.has(t[d])) return;
    return [u, a];
  }
}
function Jm({
  model: n,
  query: e,
  onQueryChange: t
}) {
  const { resolved: r, moveColumn: i, reorderColumn: o } = n, s = S(null), c = Ye(() => new Set(r.lockedKeys), [r.lockedKeys]), l = Ye(() => new Set(r.frozenKeys), [r.frozenKeys]), u = r.visibleKeys.length, a = r.hiddenCount, d = Ye(() => zm(r), [r]), f = Ye(() => {
    if (!e.trim()) return d;
    const w = new Set(
      Ym(r.ordered.map((R) => R.spec), e).map((R) => R.key)
    );
    return d.map((R) => ({ ...R, columns: R.columns.filter((L) => w.has(L.spec.key)) })).filter((R) => R.columns.length > 0);
  }, [d, r.ordered, e]), h = Q((F, w) => {
    if (c.has(F)) return !1;
    const R = $r(r, F), L = R.indexOf(F), P = L + w;
    return L >= 0 && P >= 0 && P < R.length;
  }, [c, r]), m = S(/* @__PURE__ */ new Map()), y = S(/* @__PURE__ */ new Map()), v = Q((F) => m.current.get(F) ?? null, []), [b, x] = ne(null), C = Q((F, w) => {
    if (o) {
      o(F, w);
      return;
    }
    const R = Om(r, F, w);
    R < 0 || x({ key: F, targetIndex: R, lastLayout: null, lastIndex: null });
  }, [o, r]);
  ce(() => {
    if (!b || b.lastLayout === r.layout) return;
    const w = $r(r, b.key).indexOf(b.key);
    if (w < 0) {
      x(null);
      return;
    }
    if (b.lastIndex !== null && w === b.lastIndex) {
      x(null);
      return;
    }
    const R = Fm(r, b.key, b.targetIndex);
    if (R === 0) {
      x(null);
      return;
    }
    x({ ...b, lastLayout: r.layout, lastIndex: w }), i(b.key, R);
  }, [b, r, i]);
  const [k, N] = ne(null);
  ce(() => {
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
      draggable: !c.has(w.spec.key)
    }))
  ), [f, c]), O = gm({
    rows: T,
    rowElement: v,
    onReorder: C
  });
  return /* @__PURE__ */ I("div", { className: "space-y-3", "data-glide-column-panel": !0, children: [
    /* @__PURE__ */ I("div", { className: "flex flex-wrap items-center gap-2", children: [
      /* @__PURE__ */ I("div", { className: "relative min-w-[180px] flex-1", children: [
        /* @__PURE__ */ p(Xr, { className: "pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[color:var(--ui-text-faint)]", "aria-hidden": !0 }),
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
            className: `w-full pl-8 pr-8 ${ti("sm")}`,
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
          Rt,
          {
            variant: "subtle",
            size: "minimal",
            onClick: () => n.showAll(),
            disabled: a === 0 && r.layout.mode === "all",
            icon: /* @__PURE__ */ p(Di, { className: "w-3.5 h-3.5 shrink-0", "aria-hidden": !0 }),
            children: "Show all columns"
          }
        ),
        /* @__PURE__ */ p(
          Rt,
          {
            variant: "subtle",
            size: "minimal",
            onClick: () => n.resetOrder(),
            icon: /* @__PURE__ */ p(Qr, { className: "w-3.5 h-3.5 shrink-0", "aria-hidden": !0 }),
            children: "Reset order"
          }
        ),
        n.canResetWidths && /* @__PURE__ */ p(
          Rt,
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
        children: f.length === 0 ? /* @__PURE__ */ p("p", { className: "px-3 py-6 text-center text-xs text-[color:var(--ui-text-muted)]", "data-glide-column-search-empty": !0, children: e.trim() ? `No columns match “${e.trim()}”.` : "No columns." }) : f.map((F) => /* @__PURE__ */ I(ht.Fragment, { children: [
          /* @__PURE__ */ p(
            "div",
            {
              "data-glide-zone": F.zone,
              className: "bg-[var(--ui-card-band)] px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-[color:var(--ui-text-faint)]",
              children: F.label
            }
          ),
          F.columns.map((w) => {
            const R = w.spec.key, L = w.spec.label, P = w.visible, V = c.has(R), J = l.has(R), ae = P && u <= 1, le = O.draggingKey === R;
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
                "data-dragging": le ? "true" : void 0,
                "data-drop-target": O.draggingKey && O.overKey === R ? "true" : void 0,
                style: O.rowStyle(R),
                className: `flex items-center gap-2 px-2.5 py-1.5 text-xs hover:bg-[var(--ui-item-hover-bg)] ${le ? "z-30 opacity-80 shadow-lg bg-[var(--ui-card-bg)]" : P ? "" : "opacity-60"}`,
                children: [
                  V ? /* @__PURE__ */ p("span", { className: "w-6 shrink-0", "aria-hidden": !0 }) : /* @__PURE__ */ p(
                    hm,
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
                  V ? /* @__PURE__ */ I("span", { className: "flex min-w-0 flex-1 items-center gap-1.5 font-medium text-[color:var(--ui-text-strong)]", children: [
                    /* @__PURE__ */ p("span", { className: "truncate", title: L, children: L }),
                    w.spec.group && /* @__PURE__ */ p("span", { className: "shrink-0 text-[10px] font-normal text-[color:var(--ui-text-faint)]", children: w.spec.group })
                  ] }) : /* @__PURE__ */ p(
                    Qc,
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
                  V ? /* @__PURE__ */ I("span", { className: "inline-flex shrink-0 items-center gap-1 text-[10px] text-[color:var(--ui-text-faint)]", children: [
                    /* @__PURE__ */ p(Ya, { className: "w-3 h-3", "aria-hidden": !0 }),
                    " Pinned"
                  ] }) : w.spec.identity && /* @__PURE__ */ p(
                    Rt,
                    {
                      variant: "subtle",
                      size: "minimal",
                      iconOnly: !0,
                      active: J,
                      disabled: !P,
                      onClick: () => n.setFrozen(R, !J),
                      "aria-label": J ? `Unfreeze ${L}` : `Freeze ${L}`,
                      title: J ? `Unfreeze ${L}` : `Freeze ${L}`,
                      children: J ? /* @__PURE__ */ p(Ja, { className: "w-3.5 h-3.5", "aria-hidden": !0 }) : /* @__PURE__ */ p(Ua, { className: "w-3.5 h-3.5", "aria-hidden": !0 })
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
function Aa(n) {
  const e = _m(n.presets), t = n.resolved.layout;
  let r = n.activePresetId ?? null;
  r === on && t.mode !== "all" && (r = null), r === null && t.mode === "all" && (r = on);
  const i = r ? e.find((o) => o.id === r) ?? null : null;
  return i ? { presets: e, activeId: i.id, label: i.name } : { presets: e, activeId: null, label: "Custom" };
}
function Um(n, e, t) {
  const r = n.trim(), i = r.toLowerCase(), o = e.find((s) => s.builtin && s.name.trim().toLowerCase() === i);
  return o && o.id !== on ? `“${o.name}” is reserved for the built-in view.` : Wm(r, e, { excludeId: t });
}
function Gm({ open: n, onClose: e, model: t, theme: r }) {
  const i = Xt(), o = r ?? (i == null ? void 0 : i.mode) ?? "dark", { specs: s, resolved: c, presets: l, activePresetId: u, canResetWidths: a } = t, [d, f] = ne(""), [h, m] = ne(!1), y = S(null), v = S(0), b = Ye(
    () => Aa(t),
    [t.resolved, t.presets, t.activePresetId]
  ), x = c.hiddenCount, C = c.visibleKeys.length, k = Ye(
    () => b.presets.map((P) => ({
      id: P.id,
      name: P.name,
      builtin: !!P.builtin
    })),
    [b.presets]
  );
  ce(() => {
    n && (f(""), m(!1), y.current = null);
  }, [n]);
  const N = Q((P) => {
    m(P), P || (y.current = null);
  }, []), T = Q((P) => {
    t.applyPreset(P);
  }, [t]), O = Q(() => {
    v.current += 1;
    const P = `draft-view-${Date.now().toString(36)}-${v.current}`;
    return y.current = P, P;
  }, []), F = Q((P, V) => {
    const J = b.presets.find((ie) => ie.id === P);
    if (J && (J.builtin || J.id === on))
      return "Built-in views cannot be renamed.";
    const ae = P === y.current && !J, le = Um(V, b.presets, ae ? null : P);
    if (le) return le;
    ae ? (y.current = null, t.savePreset(V.trim())) : t.renamePreset(P, V.trim());
  }, [b.presets, t]), w = Q((P) => {
    const V = b.presets.find((J) => J.id === P);
    !V || V.builtin || P === on || t.deletePreset(P);
  }, [b.presets, t]), R = /* @__PURE__ */ I(md, { children: [
    /* @__PURE__ */ p(
      "span",
      {
        className: "mr-auto text-[11px] text-[color:var(--ui-text-muted)]",
        "data-glide-hidden-count": x,
        children: x > 0 ? `${x} hidden · ${C} of ${s.length} columns shown` : `${s.length} column${s.length === 1 ? "" : "s"} shown`
      }
    ),
    /* @__PURE__ */ p(Wr, { variant: "hero", onClick: e, children: "Done" })
  ] }), L = /* @__PURE__ */ I(
    Rt,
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
        /* @__PURE__ */ p(Sn, { className: "w-3 h-3 shrink-0 text-[color:var(--ui-text-faint)]", "aria-hidden": !0 })
      ]
    }
  );
  return /* @__PURE__ */ p(
    ll,
    {
      open: n,
      onClose: e,
      title: "Columns",
      icon: /* @__PURE__ */ p(Ec, { className: "w-4 h-4" }),
      width: "max-w-[640px]",
      theme: r,
      footer: R,
      children: /* @__PURE__ */ I("div", { className: "p-4 sm:p-5 space-y-3", "data-glide-column-manager": !0, children: [
        /* @__PURE__ */ I("div", { className: "flex flex-wrap items-center gap-2", "data-glide-manager-view": !0, children: [
          /* @__PURE__ */ p("span", { className: "text-xs font-medium text-[color:var(--ui-text-muted)]", children: "View" }),
          /* @__PURE__ */ p(
            hd,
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
          Jm,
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
function kc() {
  const n = ui(Qo());
  return /* @__PURE__ */ p(at.Separator, { className: n.separator });
}
function vy({
  model: n,
  extraItems: e,
  reveal: t = !1,
  compact: r = !1,
  theme: i,
  align: o = "left",
  presenceAnchor: s,
  className: c = "",
  label: l = "View columns",
  testId: u
}) {
  const a = Xt(), d = i ?? ((a == null ? void 0 : a.mode) === "dark" ? "dark" : "light"), f = d === "dark" ? "dark" : "light", [h, m] = ne(!1), [y, v] = ne(!1), b = S(null), { resolved: x, canResetWidths: C } = n, k = x.hiddenCount, N = Ye(
    () => Aa(n),
    [n.resolved, n.presets, n.activePresetId]
  ), T = N.presets, O = N.activeId, F = k > 0 ? /* @__PURE__ */ p(
    "span",
    {
      "data-glide-hidden-count": !0,
      className: "ml-1 inline-flex min-w-4 items-center justify-center rounded-full bg-[var(--ui-item-active-bg)] px-1 text-[10px] font-semibold tabular-nums text-[color:var(--ui-text-strong)]",
      children: k
    }
  ) : null, w = k > 0 ? `${l} — ${k} hidden` : l, R = Q(() => {
    m(!1), v(!0);
  }, []), L = Q(() => {
    var J;
    const V = (J = b.current) == null ? void 0 : J.querySelector('button, [role="button"]');
    V == null || V.focus(), R();
  }, [R]), P = t ? /* @__PURE__ */ I(
    Rt,
    {
      theme: f,
      variant: "subtle",
      title: w,
      "aria-label": w,
      icon: /* @__PURE__ */ p(Di, { className: "w-3.5 h-3.5 shrink-0" }),
      collapse: k === 0,
      revealOnHover: k === 0,
      ...s ? { "data-presence-anchor": s } : {},
      children: [
        "View",
        F,
        /* @__PURE__ */ p(Sn, { className: "w-3 h-3 shrink-0 text-[color:var(--ui-text-faint)]" })
      ]
    }
  ) : /* @__PURE__ */ I(
    Rt,
    {
      theme: f,
      variant: "subtle",
      size: "minimal",
      title: w,
      "aria-label": w,
      icon: /* @__PURE__ */ p(Di, { className: "w-3.5 h-3.5 shrink-0" }),
      ...s ? { "data-presence-anchor": s } : {},
      children: [
        "View",
        F,
        /* @__PURE__ */ p(Sn, { className: "w-3 h-3 shrink-0 text-[color:var(--ui-text-faint)]" })
      ]
    }
  );
  return /* @__PURE__ */ I("span", { ref: b, className: `inline-flex ${c}`, "data-glide-view-menu": r ? "compact" : void 0, "data-testid": u, children: [
    /* @__PURE__ */ I(
      fi,
      {
        open: h,
        onOpenChange: m,
        width: "w-64",
        theme: d,
        align: o,
        trigger: P,
        children: [
          /* @__PURE__ */ p(
            yr,
            {
              onClick: L,
              icon: /* @__PURE__ */ p(Ec, { className: "w-3.5 h-3.5 shrink-0" }),
              trailing: k > 0 ? /* @__PURE__ */ I("span", { "data-glide-hidden-count": !0, className: "text-[10px] tabular-nums text-[color:var(--ui-text-faint)]", children: [
                k,
                " hidden"
              ] }) : void 0,
              children: "Manage columns…"
            }
          ),
          /* @__PURE__ */ p(
            yr,
            {
              onClick: () => {
                n.showAll(), m(!1);
              },
              disabled: k === 0 && x.layout.mode === "all",
              icon: /* @__PURE__ */ p(Di, { className: "w-3.5 h-3.5 shrink-0" }),
              children: "Show all columns"
            }
          ),
          /* @__PURE__ */ p(
            yr,
            {
              onClick: () => {
                n.resetOrder(), C && n.resetWidths(), m(!1);
              },
              icon: /* @__PURE__ */ p(Qr, { className: "w-3.5 h-3.5 shrink-0" }),
              children: C ? "Reset order & widths" : "Reset order"
            }
          ),
          /* @__PURE__ */ p(kc, {}),
          /* @__PURE__ */ p(sl, { id: "glide-column-views", label: "Column views", width: "w-64", children: T.map((V) => {
            const J = O === V.id;
            return /* @__PURE__ */ p(
              yr,
              {
                selected: J,
                onClick: () => {
                  n.applyPreset(V.id), m(!1);
                },
                trailing: J ? /* @__PURE__ */ p(Lr, { className: "w-3.5 h-3.5 shrink-0" }) : void 0,
                children: V.name
              },
              V.id
            );
          }) }),
          e ? /* @__PURE__ */ I(vt, { children: [
            /* @__PURE__ */ p(kc, {}),
            e
          ] }) : null
        ]
      }
    ),
    /* @__PURE__ */ p(
      Gm,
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
  on as ALL_COLUMNS_PRESET_ID,
  Rr as ALL_COLUMNS_PRESET_NAME,
  Rt as Button,
  Zg as CardSection,
  Go as CheckMark,
  Qc as Checkbox,
  Pg as Checklist,
  Vg as ChromeHeader,
  qg as ContentRow,
  Cg as ContextMenu,
  Tg as ContextMenuDivider,
  Ng as ContextMenuItem,
  Eg as ContextMenuSub,
  Ca as DRAG_ACTIVATION_DISTANCE,
  zu as DROPDOWN_MAX_HEIGHT,
  Lg as DatePicker,
  Ag as DialogProvider,
  hm as DragGrip,
  yr as DropdownItem,
  fi as DropdownMenu,
  sl as DropdownSubmenu,
  Xo as DropdownThemeContext,
  om as FONTS,
  Og as FloatingChrome,
  $g as FloatingToggle,
  cm as FontMenu,
  Xg as FormatToolbar,
  $m as GLIDE_COLUMN_STORE_PREFIX,
  bs as GLIDE_COLUMN_STORE_VERSION,
  Gm as GlideColumnManagerDialog,
  vy as GlideViewMenu,
  Je as IS_COARSE,
  Ru as IS_TOUCH_CAPABLE,
  hd as ItemManagerDropdown,
  Rg as LongPressMenuProvider,
  qn as MORPH_EASE,
  Vt as MORPH_MS,
  qo as MORPH_OPACITY_MS,
  di as MenuHighlightContext,
  rl as MenuSearchContext,
  ll as Modal,
  md as ModalFooter,
  Wr as ModalFooterButton,
  ey as MorphActionField,
  bm as MorphSearchField,
  Xc as NO_SELECTION_IDS,
  Qg as NumberInput,
  ty as PickerField,
  pg as PopoutWindowContext,
  Gg as RICH_TEXT_STATE_IDLE,
  zg as RadioList,
  im as RichTextEditor,
  um as SCRUB_PX_PER_STEP,
  Tm as SearchMenu,
  Wg as SectionHeader,
  jg as Seg,
  _i as SelectionCheck,
  Gc as SelectionContext,
  el as SelectionFooter,
  Yg as StructureControls,
  ts as SubmenuContext,
  Sg as TAB_PILL,
  Kd as TB_BTN,
  Ci as TB_BTN_ICON,
  _d as TB_DANGER,
  hl as TB_DIVIDER,
  jd as TB_INPUT,
  _g as TB_NUM,
  qd as TB_PICKER,
  Fg as TB_ROW_LABEL,
  Wd as TB_SEG,
  Bg as TB_TOGGLE,
  Kg as TB_TOGGLE_OFF,
  Hg as TB_TOGGLE_ON,
  Zc as TabFace,
  wg as ThemeProvider,
  kg as ThemeScope,
  Gp as Token,
  Up as TokenChipView,
  Ni as ToolButton,
  pr as Tooltip,
  Vo as ZOOM_FROM,
  fy as activeGlideColumnPresetId,
  dy as applyGlideColumnPreset,
  Cm as buildSearchMenuRows,
  Hm as builtInAllColumnsPreset,
  _u as buttonCloudOf,
  vm as canEditRecordItem,
  gs as clampNumber,
  Pu as cloneOverlayClose,
  Y as coarsePx,
  wm as composeEditedMultiText,
  Gu as countHidden,
  gc as defaultGlideColumnLayout,
  uy as deleteGlideColumnPreset,
  py as emptyGlideColumnStore,
  Ug as escapeHtml,
  mc as formatPickerValues,
  Rc as getCoarseScale,
  ui as getDropdownClasses,
  vg as getHardwareKeyboard,
  bg as getLastPointerType,
  Km as glideColumnPresetList,
  Om as glideColumnReorderTargetIndex,
  yy as glideColumnStoreKey,
  $r as glideColumnZoneKeys,
  ci as glideColumnZoneOfKey,
  zm as glideColumnZones,
  Wm as glidePresetNameError,
  qm as glidePresetWidths,
  hy as groupGlideColumns,
  Ds as groupSelectionState,
  Im as hasPickerMatch,
  ti as inputCls,
  pm as isDragActivated,
  an as isImeConfirm,
  Cd as isInteractiveElement,
  mg as isPhoneViewport,
  Io as isTouchLike,
  Eo as lastPickerSegment,
  Sm as matchSearchItem,
  Vc as menuAttributesOf,
  io as menuThemeOf,
  oy as moveGlideColumn,
  fc as nearestDragTarget,
  zc as nearestOverlayOrigin,
  Fm as nextGlideColumnMove,
  vs as normalizeGlideColumnSpecs,
  ka as normalizeSpaces,
  sn as orderByCatalogue,
  wr as overlayMorphEnabled,
  my as parseGlideColumnStore,
  km as parseSearchTags,
  Am as pickerCommittedKeys,
  Wn as pickerItemKey,
  Ma as pickerItemLabel,
  Em as pickerSegments,
  Lu as playOverlayClose,
  $u as playOverlayOpen,
  ac as preprocessTokenHtml,
  _m as presetListFor,
  by as remapGlideSpan,
  ay as renameGlideColumnPreset,
  Bm as reorderGlideColumn,
  cy as resetGlideColumnOrder,
  vn as resolveGlideColumns,
  vr as resolvePickerSegment,
  pc as resolvePickerText,
  xm as resolveRecordEdit,
  iy as revealGlideColumns,
  Ln as revealRowInScroller,
  Bc as safeAreaInsets,
  Qn as sameSelection,
  Vp as sanitizeRichText,
  ly as saveGlideColumnPreset,
  dm as scrubbedValue,
  Ym as searchGlideColumns,
  Ea as searchMenuContent,
  Ku as segModeOf,
  gy as serializeGlideColumnStore,
  gg as setCoarseScale,
  sy as setGlideColumnFrozen,
  Rs as setSelected,
  Pm as showAllGlideColumns,
  ny as snapshotGlideColumnLayout,
  am as steppedValue,
  Jg as stripRichText,
  Yp as stripTokenWrappers,
  ry as toggleGlideColumn,
  Uu as toggleSelected,
  Rm as unknownPickerValues,
  yg as useCoarse,
  ro as useCoarseItemTap,
  ut as useCoarseScale,
  jn as useCoarseSize,
  Wo as useCurrentDocument,
  ai as useCurrentWindow,
  Mg as useDialog,
  Hc as useDropdownPosition,
  Qo as useDropdownTheme,
  xg as useHardwareKeyboard,
  al as useInputSize,
  es as useItemSize,
  Xt as useKitTheme,
  Du as useLastPointerType,
  Ig as useLongPressOptOut,
  ns as useMenuHighlight,
  ad as useMenuSearch,
  no as useOverlayMorph,
  jo as usePopoutWindow,
  Pr as usePortalTarget,
  Yc as useRevealRowOnOpen,
  Uc as useSelection,
  Xu as useSelectionContext,
  Hd as useSlidingPill,
  Dg as useTouchMode,
  gm as useVerticalDragReorder,
  mm as verticalDragTransforms,
  Fc as visualViewportBox
};
